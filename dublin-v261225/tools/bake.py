#!/usr/bin/env python3
"""开放数据 -> public/data/*  (1:1 米制城市)
坐标: 原点见 city.json; x 向东, z 向南, y 向上, 单位米。城市风格规则在 style.py。
用法: python3 tools/bake.py RAW_DIR OUT_DIR
"""
import sys, json, gzip, math, struct, time, random
import numpy as np, duckdb, shapely
from shapely import wkb, STRtree
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw
RAW, OUT = sys.argv[1], sys.argv[2]
from city import *
import style as ST
random.seed(7); rs = np.random.RandomState(7)
T0 = time.time()
def log(*a): print(f'[{time.time()-T0:5.0f}s]', *a, flush=True)
def proj(g): return shapely.transform(g, lambda c: np.c_[(c[:,0]-LON0)*ML, -(c[:,1]-LAT0)*MB])
def load(name, cols):
    r = duckdb.connect().execute(f"select wkb,{cols} from '{RAW}/{name}.parquet'").fetchall()
    return [(proj(wkb.loads(bytes(x[0]))),)+tuple(x[1:]) for x in r]
def save(name, b):
    with open(f'{OUT}/{name}.gz', 'wb') as f:
        f.write(gzip.compress(b, 9, mtime=0))
    log(name, len(b)//1024, 'KB ->', len(gzip.compress(b, 9))//1024, 'KB')
WORLD = box(X0, Z0, X1, Z1); BIG = box(X0-300, Z0-300, X1+300, Z1+300)
QX = (X1-X0)/65535; QZ = (Z1-Z0)/65535      # 点数据 (树/店铺) 的 u16 量化步长
def q16(x, z): return np.clip(np.round((np.asarray(x)-X0)/QX), 0, 65535).astype('<u2'), np.clip(np.round((np.asarray(z)-Z0)/QZ), 0, 65535).astype('<u2')
def polys(g):
    if g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    if hasattr(g, 'geoms'): return [p for q in g.geoms for p in polys(q)]
    return []
def lines(g):
    if g.is_empty: return []
    if g.geom_type in ('LineString', 'LinearRing'): return [g]
    if hasattr(g, 'geoms'): return [p for q in g.geoms for p in lines(q)]
    return []
def raster(shapes, res, vals=None, dtype=np.uint8):
    W, H = int((X1-X0)/res)+1, int((Z1-Z0)/res)+1
    im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im)
    for i, p in enumerate(shapes):
        v = 255 if vals is None else vals[i]
        d.polygon([((x-X0)/res, (z-Z0)/res) for x, z in p.exterior.coords], fill=v)
        for h in p.interiors:
            d.polygon([((x-X0)/res, (z-Z0)/res) for x, z in h.coords], fill=0)
    return np.asarray(im)

# ---------------- 水域 ----------------
QUAY = C.get('quay', 1.7)                 # 岸线最低地面高 (驳岸顶)
dem = np.load(f'{RAW}/dem.npy'); bl = P(*BBOX[:2]); tr = P(*BBOX[2:])   # 范围 = city.BBOX
def lowAt(p):   # 水面附近的低分位高程, 用来区分潮汐水域与高处的运河/溪流
    q = p.representative_point(); i, j = int((q.x-bl[0])/(tr[0]-bl[0])*dem.shape[1]), int((q.y-tr[1])/(bl[1]-tr[1])*dem.shape[0]); a = dem[max(j-2, 0):j+3, max(i-2, 0):i+3]
    return float(np.percentile(a, 15)) if a.size else 99
wat = load('water', 'subtype,class,name')
def tidal(p, s_, c, n):
    if s_ in ('ocean', 'physical') or 'dock' in (n or '').lower() or c == 'dock': return True
    if s_ == 'river': return lowAt(p) < C.get('tidalMax', 4.2)
    if s_ == 'canal': return lowAt(p) < 2.2
    return s_ == 'water' and p.area > 60000 and lowAt(p) < C.get('tidalMax', 4.2)
wp = [(q, s_, c, n) for g, s_, c, n in wat for q in polys(shapely.make_valid(g)) if q.intersects(BIG)]
sea = unary_union([q for q, s_, c, n in wp if tidal(q, s_, c, n)])
sea = sea.intersection(BIG).buffer(0)
sea = unary_union([p for p in polys(sea) if p.area > 3000])
ponds = [q.intersection(BIG) for q, s_, c, n in wp if 30 < q.area and c != 'swimming_pool' and not tidal(q, s_, c, n)]
ponds = [q for p in polys(unary_union(ponds).buffer(.05).difference(sea)) for q in polys(p) if q.area > 30]   # 贴地形的水面: 运河/溪流/池塘
log('sea km2', sea.area/1e6, 'ponds', len(ponds))
R = 4
m = raster(polys(sea), R/2) > 127       # 2m 超采样
dl = ndi.distance_transform_edt(~m)*R/2; dw = ndi.distance_transform_edt(m)*R/2
sd = np.where(m, -(dw-R/4), dl-R/4)      # >0 陆地
sd4 = ndi.uniform_filter(sd, 2)[::2, ::2]
enc = np.clip(np.round(np.sign(sd4)*np.minimum(np.abs(sd4)*2, 63+np.maximum(0, np.abs(sd4)-31.5)*0.25)+128), 0, 255).astype(np.uint8)
# 编码: |d|<=31.5m 精度 0.5m, 以远 4m/级
save('sdf.bin', np.diff(enc, axis=1, prepend=0).astype(np.uint8).tobytes())
SH = sd4.shape
def sdf(x, z):
    i = np.clip(((np.asarray(x)-X0)/R).round().astype(int), 0, SH[1]-1); j = np.clip(((np.asarray(z)-Z0)/R).round().astype(int), 0, SH[0]-1)
    return sd4[j, i]
coast = []
for p in polys(sea.intersection(box(X0-20, Z0-20, X1+20, Z1+20))):
    for r in [p.exterior]+list(p.interiors):
        r = LineString(r.coords).simplify(0.6)
        if Polygon(r).area < 60: continue
        # 只保留世界内、非裁剪边界的段
        for l in lines(r.intersection(box(X0-15, Z0-15, X1+15, Z1+15))):
            if l.length > 4: coast.append(l)
log('coast', len(coast), sum(l.length for l in coast)/1000, 'km')

# ---------------- 地形 ----------------
gx = np.arange(X0, X1+1, 10); gz = np.arange(Z0, Z1+1, 10)
XX, ZZ = np.meshgrid(gx, gz)
def demAt(a, XX, ZZ, b0, b1, order=1):
    H, W = a.shape
    u = (XX-b0[0])/(b1[0]-b0[0])*W-.5; v = (ZZ-b1[1])/(b0[1]-b1[1])*H-.5
    return ndi.map_coordinates(a, [v, u], order=order, mode='nearest')
raw = demAt(dem, XX, ZZ, bl, tr)
land10 = sdf(XX, ZZ) > 0
w = land10.astype('f4')
hi = np.where(land10, np.maximum(raw, 0), 999)
lo = ndi.percentile_filter(hi, 22, size=11)               # DSM -> 近似地面: 110m 窗低分位
lo = np.where(lo > 900, ndi.minimum_filter(hi, 25), lo); lo = np.where(lo > 900, 1.5, lo)
lo2 = ndi.percentile_filter(lo, 78, size=9)               # 开运算补回山脊
g = lambda a, s: ndi.gaussian_filter(a*w, s)/np.maximum(ndi.gaussian_filter(w, s), 1e-3)
ground = g(lo2, 2.6)
s = np.clip(sdf(XX, ZZ)/45, 0, 1); s = s*s*(3-2*s)
ground = QUAY+(np.maximum(ground, QUAY)-QUAY)*s
ground[~land10] = QUAY
pm = raster(ponds, 10) > 0; pm |= ndi.binary_dilation(raster([p.buffer(6) for p in ponds], 10) > 0)      # 水面与两岸找平到局部低点
lowg = ndi.gaussian_filter(ndi.minimum_filter(ground, 5), 1.6); wgt_ = np.clip(ndi.gaussian_filter(pm.astype('f4'), 1.0)*1.6, 0, 1); ground = ground*(1-wgt_)+np.minimum(lowg, ground)*wgt_
for n, lo_, la_ in ST.CHECK:
    x, z = P(lo_, la_); print('   ', n, round(float(ground[int((z-Z0)/10), int((x-X0)/10)]), 1), end='')
print()

# ---------------- 建筑 ----------------
B = load('buildings', 'id,name,height,num_floors,min_height,class,subtype,has_parts,roof_shape,roof_height,roof_color,facade_color,facade_material')
PA = load('parts', 'id,building_id,name,height,num_floors,min_height,min_floor,roof_shape,roof_height,roof_color,facade_color,facade_material')
def big(g):
    ps = polys(shapely.make_valid(g)); return max(ps, key=lambda p: p.area) if ps else None
bl_ = []
for r in B:
    p = big(r[0])
    if p is None or p.area < ST.MIN_AREA or not p.centroid.within(WORLD): continue
    bl_.append((p,)+r[1:])
B = bl_
names = [b[2] or '' for b in B]
log('buildings', len(B))
tci = np.load(f'{RAW}/tci.npy').astype('f4')
def satAt(x, z, a):
    i = int((x-bl[0])/(tr[0]-bl[0])*a.shape[-1]); j = int((z-tr[1])/(bl[1]-tr[1])*a.shape[-2])
    return a[..., min(max(j, 0), a.shape[-2]-1), min(max(i, 0), a.shape[-1]-1)]
cen = np.array([[b[0].centroid.x, b[0].centroid.y] for b in B]); area = np.array([b[0].area for b in B])
# 楼层: OSM 已知层数 KNN 插值 + 面积修正
kf = [(i, b[4]) for i, b in enumerate(B) if b[4] and b[4] < 40]
kt = cKDTree(cen[[i for i, _ in kf]]); kv = np.array([v for _, v in kf], 'f4')
dd, ii = kt.query(cen, k=9)
wgt = 1/(dd+60); est = (kv[ii]*wgt).sum(1)/wgt.sum(1); est = np.clip(est, *ST.FLOOR_CLIP)
def floors(i):
    b = B[i]; 
    if b[4]: return int(b[4])
    if b[3]: return max(1, round(b[3]/3.1))
    e = ST.floors(b[6], area[i], est[i]+rs.normal(0, ST.FLOOR_NOISE), rs)
    return int(max(1, round(e)))
# 大型地标脚下找平
flat = ground.copy()
for i in np.where(area > 1800)[0]:
    p = B[i][0].buffer(6); x0, z0, x1, z1 = p.bounds
    a, b_, c, d = int((x0-X0)//10), int((x1-X0)//10)+2, int((z0-Z0)//10), int((z1-Z0)//10)+2
    a, c = max(a, 0), max(c, 0); pts = shapely.points(XX[c:d, a:b_], ZZ[c:d, a:b_]); mk = shapely.contains(p, pts)
    if mk.sum() > 3 and np.ptp(ground[c:d, a:b_][mk]) < 14: flat[c:d, a:b_][mk] = np.median(ground[c:d, a:b_][mk])
ground = np.where(land10, ndi.gaussian_filter(flat, .7), QUAY)
q = np.round(ground*20).astype(np.int16)
save('terrain.bin', np.diff(q, axis=1, prepend=0).astype(np.int16).tobytes())
def hAt(x, z): return ndi.map_coordinates(ground, [(np.asarray(z)-Z0)/10, (np.asarray(x)-X0)/10], order=1, mode='nearest')

# ---------------- 道路 ----------------
WID = {'motorway': 15, 'trunk': 13, 'primary': 10.5, 'secondary': 8.5, 'tertiary': 7, 'residential': 5, 'unclassified': 5, 'living_street': 4.5, 'service': 3.6, 'unknown': 3, 'pedestrian': 7, 'footway': 2.2, 'path': 1.6, 'steps': 2.6, 'cycleway': 2.4, 'track': 3}
CLS = {'motorway': 0, 'trunk': 1, 'primary': 2, 'secondary': 3, 'tertiary': 4, 'residential': 5, 'unclassified': 5, 'living_street': 6, 'service': 7, 'unknown': 7, 'pedestrian': 8, 'footway': 9, 'path': 9, 'steps': 10, 'cycleway': 9, 'track': 9}
S = load('segments', 'subtype,class,subclass,name,surface,flags,rflags,levels,width,conn')
def spans(j):   # [(kind,a,b)]
    o = []
    for f in json.loads(j) if j else []:
        for v in f.get('values') or []: 
            bt = f.get('between') or [0, 1]; o.append((v, bt[0], bt[1]))
    return o
nameIdx = {}; roads = []; rails = []; ferries = []
def nid(n):
    if not n: return -1
    return nameIdx.setdefault(n, len(nameIdx))
from shapely.ops import substring
for g, st, c, sc, nm, surf, fl, rf, lv, wd, cn in S:
    if g.geom_type != 'LineString' or not g.intersects(BIG): continue
    sp = spans(fl if st == 'road' else rf); lvl = json.loads(lv) if lv else []
    tun = lambda t: any(k in ('is_tunnel', 'is_indoor', 'is_under_construction', 'is_abandoned', 'is_disused') and a <= t <= b for k, a, b in sp)
    bri = lambda t: any(k == 'is_bridge' and a <= t <= b for k, a, b in sp)
    def lev(t):
        for l in lvl:
            bt = l.get('between') or [0, 1]
            if bt[0] <= t <= bt[1]: return l['value']
        return 0
    if st == 'water':
        ferries.append((nm, g.simplify(8))); continue
    cuts = {0., 1.}
    for k, a, b in sp: cuts |= {a, b}
    if st == 'road':
        if c not in WID: continue
        for q_ in json.loads(cn): cuts.add(q_['at'])
    cuts = sorted(cuts); L = g.length
    w_ = WID.get(c, 0); 
    if wd:
        try: w_ = min(max(json.loads(wd)[0]['value'], 1.5), 24)
        except Exception: pass
    if sc == 'link': w_ = min(w_, 6)
    if sc == 'crosswalk' or sc == 'sidewalk': w_ = 2.4
    pav = 1 if (surf and 'paving' in surf) else 2 if surf and ('unpaved' in surf or 'dirt' in surf or 'gravel' in surf) else 0
    for a, b in zip(cuts, cuts[1:]):
        if (b-a)*L < .3: continue
        t = (a+b)/2
        if tun(t) or lev(t) < 0: continue
        seg = substring(g, a, b, normalized=True)
        if seg.geom_type != 'LineString': continue
        seg = seg.simplify(.25)
        if not seg.intersects(WORLD): continue
        if st == 'rail': rails.append((c, nm, seg, 1 if bri(t) else 0)); continue
        fg = (1 if bri(t) else 0) | (pav << 1) | (8 if sc == 'crosswalk' else 0) | (16 if sc == 'sidewalk' else 0)
        roads.append([CLS[c], round(w_*10), fg, nid(nm), seg])
log('roads', len(roads), 'rails', len(rails), 'ferries', len(ferries), 'names', len(nameIdx))

# 临街/共墙判定
bp = [b[0] for b in B]; tree = STRtree(bp)
rl = [r[4] for r in roads if r[0] <= 8]; rtree = STRtree(rl); rcls = [r[0] for r in roads if r[0] <= 8]
places = load('places', 'name,cat,confidence')
CAT = {}
def catOf(c):
    c = c or ''
    for k, v in [('restaurant', 1), ('eatery', 1), ('cafe', 2), ('coffee', 2), ('dessert', 3), ('baker', 3), ('bar', 4), ('pub', 4), ('hotel', 5), ('hostel', 5), ('accommod', 5), ('muslim', 6), ('christian', 7), ('jew', 7), ('fashion', 8), ('jewel', 9), ('book', 10), ('music', 10), ('art_gal', 11), ('museum', 11), ('historic', 12), ('school', 13), ('university', 13), ('college', 13), ('pharmac', 14), ('hospital', 14), ('clinic', 14), ('flower', 15), ('grocer', 16), ('food_and_bev', 16), ('market', 16), ('barber', 17), ('beauty', 17), ('hardware', 18), ('gym', 19), ('store', 20), ('shop', 20), ('pet', 21), ('park', 22)]:
        if k in c: return v
    return 0
pl = [(g.x, g.y, catOf(c), n) for g, n, c, cf in places if cf and cf > .35 and WORLD.contains(g)]
plx = np.array([[p[0], p[1]] for p in pl]); plc = np.array([p[2] for p in pl]); ptree = cKDTree(plx)
shopT = cKDTree(plx[(plc > 0) & (plc != 6) & (plc != 12) & (plc != 22)])
k = plc > 0
px_, pz_ = q16(plx[k, 0], plx[k, 1]); save('places.bin', px_.tobytes()+pz_.tobytes()+plc[k].astype('u1').tobytes())
log('places', len(pl), k.sum())

COL = {'red': '#b5472f', 'brown': '#8a5a3c', 'white': '#eeeeea', 'gray': '#9a9a96', 'grey': '#9a9a96', 'black': '#333333', 'yellow': '#e3c65e', 'green': '#5f8f7a', 'blue': '#6d87a8', 'silver': '#b8bcc0', 'maroon': '#7a2f2a', 'orange': '#d08a4a', 'beige': '#e2d6bb', 'gold': '#d4af37'}
def mute(c, sat=.30, lo=42, hi=236):   # OSM 颜色常是纯色 (red/yellow): 压饱和度与亮度到真实材料范围
    if not c: return None
    m = sum(c)/3; d = (max(c)-min(c))/max(max(c), 1); k = min(1, sat/d) if d > 0 else 1
    return [int(min(max(m+(v-m)*k, lo), hi)) for v in c]
def rgb(c):
    if not c: return None
    c = COL.get(c.lower().strip(), c)
    try: 
        c = c.lstrip('#'); c = ''.join(x*2 for x in c) if len(c) == 3 else c; return mute([int(c[i:i+2], 16) for i in (0, 2, 4)])
    except Exception: return None
RS = {None: 0, 'flat': 0, 'hipped': 1, 'gabled': 2, 'dome': 3, 'pyramidal': 4, 'skillion': 0, 'onion': 5, 'mansard': 1, 'round': 2, 'half_hipped': 1, 'gambrel': 2, 'saltbox': 2}
partsBy = {}
for r in PA: partsBy.setdefault(r[2], []).append(r)
# 手工建模、需剔除的数据建筑 (名称 -> 自定义模型)
CUSTOM = []
for n_, lo_, la_, r_, h_ in ST.DROP: x, z = P(lo_, la_); CUSTOM.append((n_, x, z, r_, h_))
minarets = [(g.centroid.x, g.centroid.y) for g, s_, c, n, h in load('infra', 'subtype,class,name,height') if c == 'minaret']
mtree = cKDTree(np.array(minarets).reshape(-1, 2)) if minarets else None
from shapely.ops import split as shsplit
def carve(p, depth=0):
    '''L/T 形房屋沿凹角延长线切开 -> [主体, 附屋...]; 切不出规整主体时返回 [p]'''
    p = p.simplify(.45); 
    if p.geom_type != 'Polygon' or p.interiors or depth > 2: return [p]
    c = list(shapely.geometry.polygon.orient(p, 1).exterior.coords)[:-1]; n = len(c)
    if n < 5 or n > 16 or p.area/p.convex_hull.area > .965: return [p]
    best = None
    for i in range(n):
        a, b, d = c[i-1], c[i], c[(i+1) % n]
        if (b[0]-a[0])*(d[1]-b[1])-(b[1]-a[1])*(d[0]-b[0]) > -.3: continue     # 只看凹角
        for q in (a, d):
            dx, dz = b[0]-q[0], b[1]-q[1]; L = math.hypot(dx, dz)
            if L < .4: continue
            try: ps = [x for x in shsplit(p, LineString([(b[0]-dx/L*.01, b[1]-dz/L*.01), (b[0]+dx/L*60, b[1]+dz/L*60)])).geoms if x.area > .5]
            except Exception: continue
            if len(ps) < 2: continue
            ps.sort(key=lambda x: -x.area); sc = ps[0].area/p.area*(ps[0].area/ps[0].convex_hull.area)**3
            if best is None or sc > best[0]: best = (sc, ps)
    if best is None or best[0] < .42: return [p]
    o = []
    for x in best[1]: o += carve(x, depth+1)
    return sorted(o, key=lambda x: -x.area)
tiles = [[] for _ in range(NTX*NTZ)]; mosques = []; stat = {}; emitted = []
def emit(p, kind, fl, h, minh, roof, roofh, rc, wc, cls, seed, base=None, mat=0):
    tol = .35 if p.area < 400 else .6
    p = p.simplify(tol)
    if p.geom_type != 'Polygon' or p.area < 5: return
    p = shapely.geometry.polygon.orient(p, 1)
    ho = [r for r in p.interiors if Polygon(r).area > 14][:6]
    rings = [list(p.exterior.coords)[:-1]]+[list(r.coords)[:-1] for r in ho]
    if len(rings[0]) > 250 or len(rings[0]) < 3: p = p.simplify(1.5); rings = [list(p.exterior.coords)[:-1]]
    if len(rings[0]) > 250: return
    rings = [r[:250] for r in rings]
    cx, cz = p.centroid.x, p.centroid.y
    tx, tz = int((cx-X0)//TILE), int((cz-Z0)//TILE)
    if not (0 <= tx < NTX and 0 <= tz < NTZ): return
    ox, oz = X0+(tx+.5)*TILE, Z0+(tz+.5)*TILE
    xs = np.array([q for r in rings for q in r]); hs = hAt(xs[:, 0], xs[:, 1])
    if base is None: base = float(hs.min())
    top = float(hs.max())
    if kind == 0 and top-base > 3: h += min(top-base, 9)*.55   # 坡地: 上坡侧补高
    # 边标志
    flags = []
    for r in rings:
        n = len(r)
        for i in range(n):
            a, b = r[i], r[(i+1) % n]; f = 0
            dx, dz = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dz)
            if L > .5 and kind == 0:
                nx, nz = dz/L, -dx/L; mx, mz = (a[0]+b[0])/2, (a[1]+b[1])/2
                q = Point(mx+nx*.9, mz+nz*.9)
                for j in tree.query(q):
                    if bp[j].contains(q) and not bp[j].equals(p): f |= 1; break
                if not f and L > 2.2:
                    for j in rtree.query(Point(mx+nx*5, mz+nz*5).buffer(6)):
                        if rl[j].distance(Point(mx+nx*4, mz+nz*4)) < 7:
                            f |= 2
                            if rcls[j] in (2, 3, 4, 6, 8): f |= 4
                            break
                    if not f and L > 4:   # 宽人行道/前院: 再往外看一段, 中间没有别的房子才算临街
                        far = Point(mx+nx*12, mz+nz*12); seg_ = LineString([(mx+nx*.6, mz+nz*.6), (mx+nx*12, mz+nz*12)])
                        if any(rcls[j] < 7 and rl[j].distance(far) < 7 for j in rtree.query(far.buffer(7))) and not any(bp[j].intersects(seg_) for j in tree.query(seg_)): f |= 2
            flags.append(f)
    head = struct.pack('<BBBBHHhBBBBBBBBBBB', kind, len(rings), min(fl, 255), roof, min(int(h*10), 65535), int(minh*10), int(base*20), min(int(roofh*4), 255), *rc, *wc, cls, seed, 1 if top-base > 2 else 0, mat)
    body = b''.join(struct.pack('<B', len(r)) for r in rings)
    pts = b''.join(struct.pack('<hh', int(max(-32767, min(32767, (x-ox)*50))), int(max(-32767, min(32767, (z-oz)*50)))) for r in rings for x, z in r)
    tiles[tz*NTX+tx].append((p.area, head+body+pts+bytes(flags)))
    stat[kind] = stat.get(kind, 0)+1; emitted.append(p)
CMAP = {'apartments': 1, 'residential': 1, 'dormitory': 1, 'house': 2, 'detached': 2, 'semidetached_house': 2, 'terrace': 2, 'bungalow': 2, 'commercial': 3, 'retail': 3, 'office': 4, 'hotel': 5, 'hospital': 6, 'school': 7, 'university': 7, 'industrial': 8, 'warehouse': 8, 'college': 7, 'kindergarten': 7, 'church': 9, 'cathedral': 9, 'chapel': 9, 'civic': 13, 'shed': 10, 'outbuilding': 10, 'greenhouse': 10, 'service': 10, 'shelter': 11, 'roof': 11, 'carport': 11, 'garage': 10, 'mosque': 12, 'government': 13, 'train_station': 13, 'library': 13, 'public': 13}
for i, b in enumerate(B):
    p, bid, nm, hgt, nfl, minh, cls, sub, hp, rsh, rh, rcol, fcol, fmat = b
    cx, cz = cen[i]
    if any(math.hypot(cx-c[1], cz-c[2]) < c[3] and (hgt or 0) >= c[4] for c in CUSTOM): continue
    if sdf(cx, cz) < -6 and area[i] > 250 and cls is None: pass
    if bid in partsBy and any(q[4] for q in partsBy[bid]):
        ga = [g_ for g_ in (big(q[0]) for q in partsBy[bid]) if g_ is not None]; low = [big(q[0]) for q in partsBy[bid] if not q[6] and big(q[0]) is not None]
        modern = cls in ('commercial', 'office', 'apartments', 'residential', 'hotel', 'retail') and not any(k in (nm or '').lower() for k in ST.HIST)
        wc_, rc_, m_ = ST.look(p.centroid, cls, area[i], nfl or 5, 0, satAt(cx, cz, tci), rs) if modern else (ST.PART_WALL, ST.PART_ROOF, 2)
        bs = float(np.median(hAt(*np.array(p.exterior.coords).T)))
        for q in partsBy[bid]:
            g_ = big(q[0])
            if g_ is None: continue
            _, pid, _, pn, ph, pf, pmh, pmf, prs, prh, prc, pfc, pfm = q
            if ph is None: ph = (pf or min(nfl or 3, 3))*3.6
            rf_ = RS.get(prs, 0); prh = prh or (0 if rf_ == 0 else min(ph-(pmh or 0), math.sqrt(g_.area/math.pi)*(1.0 if rf_ in (3, 5) else .7)))
            if modern and rf_ == 0: emit(g_, 0, pf or max(1, round(ph/3.6)), ph, pmh or 0, 0, 0, rgb(prc) or rc_, rgb(pfc) or wc_, CMAP.get(cls, 3), i & 255, base=bs, mat=m_)
            else: emit(g_, 1, 1, ph, pmh or 0, rf_, prh, rgb(prc) or ST.PART_ROOF, (rgb(pfc) if pfc and rgb(pfc) and rgb(pfc)[2] <= rgb(pfc)[0] else None) or ST.PART_WALL, 9 if cls in ('church', 'cathedral') else 12, i & 255, base=bs)
        if unary_union(low).area > .55*area[i] if low else False: continue
        hgt = min(hgt, 24) if hgt and nfl is None else hgt    # 部件只覆盖塔楼/穹顶: 主体仍按整体轮廓拉起
    isM = (cls == 'mosque' or (nm and any(k in nm.lower() for k in (' camii', ' cami', 'camisi', 'mescid')))) and C.get('mosques', False)
    if isM and area[i] > 60:
        ps = big(p.buffer(0)); mr = ps.minimum_rotated_rectangle; 
        ms = [minarets[j] for j in (mtree.query_ball_point([cx, cz], math.sqrt(area[i])*1.1) if mtree else [])]
        mosques.append(dict(i=len(mosques), n=nm or '', x=round(cx, 1), z=round(cz, 1), a=round(area[i]), r=[[round(x, 1), round(z, 1)] for x, z in list(mr.exterior.coords)[:4]], f=[[round(x, 1), round(z, 1)] for x, z in list(ps.simplify(1).exterior.coords)[:-1]], m=[[round(a, 1), round(b_, 1)] for a, b_ in ms], h=hgt or 0))
        emitted.append(p); continue
    r_, g__, b_ = satAt(cx, cz, tci); red = r_/(r_+g__+b_+1)
    fl = floors(i); 
    solid = p.area/max(p.convex_hull.area, 1); 
    roof = RS.get(rsh, 0) if rsh else ST.roof(cls, area[i], fl, solid, red, rs)
    wc, rc, mat = ST.look(p.centroid, cls, area[i], fl, roof, (r_, g__, b_), rs)
    rc = rgb(rcol) or rc; wc = rgb(fcol) or wc
    if fmat in ('brick',): mat = 1; wc = rgb(fcol) or ST.pick(ST.BRICK, rs)
    if fmat in ('stone', 'marble', 'granite', 'limestone', 'sandstone'): mat = 2; fc_ = rgb(fcol); wc = fc_ if fc_ and fc_[2] <= fc_[0] else ST.pick(ST.GRANITE, rs)   # slategray 之类的蓝灰不可信
    if fmat in ('glass',): mat = 3
    h = hgt if hgt and hgt > 2.2 else fl*ST.FLOOR_H(fl)+.5
    if hgt and hgt > 2.2 and not nfl: fl = max(1, round(h/3.3))
    c = CMAP.get(cls, 0)
    if c == 11: minh = max(0, h-.4)
    # 历史石构: 宫殿/学校(medrese)/车站/澡堂
    ln = (nm or '').lower()
    if cls in ('church', 'cathedral', 'chapel') or (any(k in ln for k in ST.HIST) and not any(k in ln for k in ST.NOTHIST) and mat != 3 and area[i] > 150):
        c = 9 if cls in ('church', 'cathedral', 'chapel') else 14; mat = 2; fc_ = rgb(fcol); wc = fc_ if fc_ and fc_[2] <= fc_[0] else ST.pick(ST.GRANITE, rs)
        if not hgt and not nfl: h = 9 if c == 9 else 12; fl = 2 if c == 9 else 3
        if c == 9 and not rsh: roof = 2
        if roof: rc = rgb(rcol) or ST.pick(ST.SLATE, rs)
    sd_ = int(rs.randint(256))
    if roof and c < 9 and ST.SPLIT(cls, area[i], fl):
        W_ = carve(p); emit(W_[0], 0, fl, h, minh or 0, roof, rh or 0, rc, wc, c, sd_, mat=mat)
        for w_ in W_[1:]:
            if w_.area < 3: continue
            f2 = fl if w_.area > .42*W_[0].area else max(1, fl-1); emit(w_, 0, f2, h if f2 == fl else h*f2/fl*.96, minh or 0, roof if w_.area > 9 else 0, 0, rc, wc, c, sd_, mat=mat)
    else: emit(p, 0, fl, h, minh or 0, roof, rh or 0, rc, wc, c, sd_, mat=mat)
    if i % 20000 == 0: log('bld', i)
SEC = C.get('sector', 8); NSX, NSZ = -(-NTX//SEC), -(-NTZ//SEC)      # 每 SEC×SEC 块瓦片一个文件: [每瓦片 偏移,栋数] u32 + 记录
for sz in range(NSZ):
    for sx in range(NSX):
        idx = []; off = 0; chunks = []
        for tz in range(sz*SEC, sz*SEC+SEC):
            for tx in range(sx*SEC, sx*SEC+SEC):
                t = tiles[tz*NTX+tx] if tx < NTX and tz < NTZ else []; t.sort(key=lambda a: -a[0]); d = b''.join(x[1] for x in t); idx += [off, len(t)]; chunks.append(d); off += len(d)
        save(f'b{sx}_{sz}.bin', struct.pack(f'<{len(idx)}I', *idx)+b''.join(chunks))
log('kinds', stat, 'mosques', len(mosques))

# ---------------- 地面覆盖 ----------------
LU = {'park': 1, 'garden': 1, 'grass': 1, 'meadow': 1, 'recreation_ground': 1, 'dog_park': 1, 'flowerbed': 1, 'grassland': 1, 'plant_nursery': 1, 'orchard': 2, 'allotments': 1, 'forest': 2, 'wood': 2, 'scrub': 2, 'cemetery': 3, 'grave_yard': 3, 'pitch': 4, 'track': 5, 'playground': 5, 'plaza': 6, 'pedestrian': 6, 'schoolyard': 6, 'construction': 7, 'brownfield': 7, 'sand': 7, 'bare_rock': 7, 'railway': 8, 'garages': 6, 'parking': 9, 'pier': 6, 'platform': 6, 'heath': 1, 'wetland': 1, 'farmland': 1, 'farmyard': 1, 'golf_course': 1, 'fairway': 1, 'green': 1, 'driving_range': 1, 'greenfield': 1, 'bunker': 7, 'beach': 7}
infra = load('infra', 'subtype,class,name,height')
area_f = []
for src in (load('landuse', 'subtype,class,name'), load('land', 'subtype,class,name'), infra):
    for r in src:
        g_, c, n = r[0], r[2], r[3]
        if c not in LU or r[1] == 'protected': continue
        for p in polys(g_):
            if p.area > 12 and p.intersects(WORLD): area_f.append((LU[c], p.simplify(.4), n))
piers = [p for c, p, n in area_f if any(True for _ in [0]) and c == 6 and p.intersects(sea)]
orderA = {7: 0, 8: 1, 2: 2, 1: 3, 3: 4, 9: 5, 6: 6, 5: 7, 4: 8}
area_f.sort(key=lambda a: (orderA[a[0]], -a[1].area))
ic = lambda cs: [int(round(v*10)) for x, z in cs for v in (x, z)]
def enc_line(cs):   # delta dm
    o = []; px = pz = 0
    for x, z in cs:
        x, z = int(round(x*10)), int(round(z*10)); o += [x-px, z-pz]; px, pz = x, z
    return o
wall = [(c, l.simplify(.4)) for g_, s_, c, n, h in infra if c in ('wall', 'fence', 'city_wall', 'retaining_wall', 'hedge') for l in (lines(g_) or [LineString(p.exterior.coords) for p in polys(g_)]) if l.length > 3 and l.intersects(WORLD)]
ground_js = dict(
    names=[k for k, _ in sorted(nameIdx.items(), key=lambda a: a[1])],
    roads=[[r[0], r[1], r[2], r[3], enc_line(r[4].coords)] for r in sorted(roads, key=lambda r: -r[0])],
    rails=[[{'tram': 0, 'funicular': 1, 'standard_gauge': 2, 'subway': 3}.get(c, 4), br, n or '', enc_line(l.coords)] for c, n, l, br in rails if c in ('tram', 'standard_gauge', 'funicular', 'subway', 'narrow_gauge')],
    areas=[[c, enc_line(p.exterior.coords)]+[enc_line(h.coords) for h in p.interiors if Polygon(h).area > 20] for c, p, n in area_f],
    ponds=[[enc_line(p.simplify(.3).exterior.coords)]+[enc_line(h.coords) for h in p.interiors if Polygon(h).area > 20] for p in ponds],
    coast=[enc_line(l.coords) for l in coast],
    walls=[[{'wall': 0, 'fence': 1, 'city_wall': 2, 'retaining_wall': 3, 'hedge': 4}[c], enc_line(l.coords)] for c, l in wall],
    ferries=[[n or '', enc_line(l.coords)] for n, l in ferries if n])
save('ground.json', json.dumps(ground_js, separators=(',', ':'), ensure_ascii=False).encode())

# ---------------- 树 ----------------
nir = np.load(f'{RAW}/nir.npy')[0].astype('f4'); redb = np.load(f'{RAW}/red.npy')[0].astype('f4')
ndvi = (nir-redb)/(nir+redb+1)
Rb = 1
bm = (raster([p.buffer(1.6) for p in emitted if p.geom_type == 'Polygon'], Rb) > 0) | (raster([q for p in ponds for q in polys(p.buffer(1.2))], Rb) > 0)
rim = Image.new('L', (int((X1-X0)/Rb)+1, int((Z1-Z0)/Rb)+1), 0); dr = ImageDraw.Draw(rim)
for r in roads: dr.line([((x-X0)/Rb, (z-Z0)/Rb) for x, z in r[4].coords], fill=255, width=max(1, round((r[1]/10+(1.2 if r[0] <= 8 else .4))/Rb)))
for r in rails:
    if r[0] in ('tram', 'standard_gauge'): dr.line([((x-X0)/Rb, (z-Z0)/Rb) for x, z in r[2].coords], fill=255, width=round(5/Rb))
for c, p, n in area_f:
    if c in (4, 5): dr.polygon([((x-X0)/Rb, (z-Z0)/Rb) for x, z in p.exterior.coords], fill=255)
rm = np.asarray(rim) > 0; blocked = bm | rm
luR = raster([p for c, p, n in area_f], Rb, [c*20 for c, p, n in area_f])
trees = []
for g_, s_, c, n in load('land', 'subtype,class,name'):
    if c == 'tree' and g_.geom_type == 'Point': trees.append((g_.x, g_.y, 0, rs.uniform(.8, 1.2)))
    if c == 'tree_row':
        for l in lines(g_):
            for d in np.arange(0, l.length, 8): q = l.interpolate(d); trees.append((q.x, q.y, 0, rs.uniform(.8, 1.1)))
step = 5.5      # 每 5.5 m 一个候选点, 按地类 + NDVI 的概率长树 (向量化)
gx_, gz_ = np.meshgrid(np.arange(X0+3, X1, step), np.arange(Z0+3, Z1, step)); px = (gx_+rs.uniform(-2.4, 2.4, gx_.shape)).ravel(); pz = (gz_+rs.uniform(-2.4, 2.4, gx_.shape)).ravel(); del gx_, gz_
ii = np.clip(((px-X0)/Rb).astype(int), 0, blocked.shape[1]-1); jj = np.clip(((pz-Z0)/Rb).astype(int), 0, blocked.shape[0]-1); ok = ~blocked[jj, ii]; px, pz, ii, jj = px[ok], pz[ok], ii[ok], jj[ok]; ok = sdf(px, pz) >= 4; px, pz, ii, jj = px[ok], pz[ok], ii[ok], jj[ok]
lu = luR[jj, ii]//20; nv = ndvi[np.clip(((pz-tr[1])/(bl[1]-tr[1])*ndvi.shape[0]).astype(int), 0, ndvi.shape[0]-1), np.clip(((px-bl[0])/(tr[0]-bl[0])*ndvi.shape[1]).astype(int), 0, ndvi.shape[1]-1)]
tab = np.array([[ST.tree_p(c, v/255) for v in range(256)] for c in range(14)]); ok = rs.rand(len(px)) < tab[lu, np.clip(nv*255, 0, 255).astype(int)]
for x_, z_, c in zip(px[ok], pz[ok], lu[ok]): trees.append((x_, z_, ST.tree(c, rs.rand()), rs.uniform(.65, 1.25)*(1.1 if c in (1, 2) else .85)))
trees = [t for t in trees if X0 < t[0] < X1 and Z0 < t[1] < Z1 and sdf(t[0], t[1]) > 1.5]
log('trees', len(trees))
ta = np.array(trees); order = np.lexsort((ta[:, 0]//TILE, ta[:, 1]//TILE)); ta = ta[order]
tx_, tz_ = q16(ta[:, 0], ta[:, 1]); save('trees.bin', tx_.tobytes()+tz_.tobytes()+ta[:, 2].astype('u1').tobytes()+np.round(ta[:, 3]*100).astype('u1').tobytes())

# ---------------- 街道设施 / 元数据 ----------------
PK = ['bus_stop', 'bench', 'crossing', 'traffic_signals', 'fountain', 'drinking_water', 'street_lamp', 'waste_basket', 'recycling', 'bicycle_rental', 'ferry_terminal', 'subway_station', 'viewpoint', 'artwork', 'defensive', 'bollard', 'toilets', 'stop_position', 'railway_station', 'atm']
props = {k: [] for k in PK}
for g_, s_, c, n, h in infra:
    if c in props:
        q = g_.centroid
        if WORLD.contains(q): props[c].append([round(q.x, 1), round(q.y, 1)]+([n] if n and c in ('bus_stop', 'ferry_terminal', 'subway_station', 'viewpoint', 'railway_station', 'stop_position', 'artwork') else []))
bigp = [dict(n=n, x=round(p.centroid.x, 1), z=round(p.centroid.y, 1), a=round(p.area)) for c, p, n in area_f if n and c in (1, 3) and p.area > 6000]
nb = [dict(n=b[2], x=round(cen[i][0], 1), z=round(cen[i][1], 1), a=round(area[i]), c=b[6]) for i, b in enumerate(B) if b[2] and area[i] > 700]
save('props.json', json.dumps(dict(props=props, parks=bigp, named=nb, mosques=mosques), separators=(',', ':'), ensure_ascii=False).encode())

# ---------------- 外围远景 ----------------
do = np.load(f'{RAW}/dem_outer.npy'); a0, a1 = P(*OUTER[:2]), P(*OUTER[2:])
ox = np.linspace(a0[0], a1[0], 241); oz = np.linspace(a1[1], a0[1], 241); OX, OZ = np.meshgrid(ox, oz)
oh = np.maximum(demAt(ndi.gaussian_filter(do, .6), OX, OZ, a0, a1), 0)
save('outer.bin', struct.pack('<4f', a0[0], a1[1], a1[0], a0[1])+np.round(oh*10).astype('<i2').tobytes())
im = Image.open(f'{RAW}/sat_outer.jpg'); im.save(f'{OUT}/outer.webp', quality=78)
# 核心区卫星底色 (仅用于远处地面着色)
def crop():
    from rasterio.transform import from_bounds
    W, H = round((X1-X0)/8), round((Z1-Z0)/8); X, Z = np.meshgrid(np.linspace(X0, X1, W), np.linspace(Z0, Z1, H))
    u = (X-bl[0])/(tr[0]-bl[0])*tci.shape[2]-.5; v = (Z-tr[1])/(bl[1]-tr[1])*tci.shape[1]-.5
    a = np.stack([ndi.map_coordinates(tci[k], [v, u], order=1, mode='nearest') for k in range(3)], -1)
    Image.fromarray(np.clip(a, 0, 255).astype('u1')).save(f'{OUT}/sat.webp', quality=82)
crop()
json.dump(dict(lon0=LON0, lat0=LAT0, ml=ML, mb=MB, bounds=[X0, Z0, X1, Z1], tile=TILE, ntx=NTX, ntz=NTZ, sec=SEC, qx=QX, qz=QZ, sdfRes=R, release=C['release'], quay=QUAY, solarNoon=C.get('solarNoon', 13), drive=C.get('drive', 'right'), cloud=C.get('cloud', .36),
     core=[[round(x), round(z)] for x, z in list(ST.CORE.exterior.coords)[:-1]] if getattr(ST, 'CORE', None) is not None else None), open(f'{OUT}/meta.json', 'w'))
log('done')
