"""本城的建筑/植被规则 (都柏林)。换城市时只改这个文件和 city.json, bake.py 不动。
约定: 颜色为 sRGB 0..255; 墙材质用 mat 返回: 0 抹灰/粉刷 1 砖 2 石 3 玻璃幕墙
"""
from city import P
import numpy as np
from shapely.geometry import Polygon
# 高程抽查点 (名称, 经度, 纬度)
CHECK = [('GPO', -6.2609, 53.3494), ('Trinity', -6.2573, 53.3440), ('Christ Church', -6.2711, 53.3435), ('Wellington', -6.3030, 53.3486), ('Croke', -6.2513, 53.3607), ('Guinness', -6.2867, 53.3419), ('Poolbeg', -6.1885, 53.3404), ('UCD', -6.2232, 53.3066), ('Sandyford', -6.2170, 53.2775), ('Stepaside', -6.2135, 53.2530), ('Foxrock', -6.1744, 53.2667), ('Three Rock', -6.2386, 53.2450)]
# 层数推算 (没有高度也没有层数的建筑)
FLOOR_CLIP = (1.6, 6.5); FLOOR_NOISE = .35; FLOOR_H = lambda fl: 3.0 if fl <= 2 else 3.35
# 手工建模、需从数据里剔除的建筑: (名称, 经度, 纬度, 半径 m, 高于多少米才剔除)
DROP = [('spire', -6.26029, 53.34979, 6, 60), ('poolbeg', -6.18873, 53.34025, 22, 60), ('poolbeg2', -6.18995, 53.34025, 22, 60),
        ('croke', -6.25145, 53.36085, 60, 0), ('aviva', -6.22825, 53.33505, 60, 0)]
# 老城 (乔治亚/维多利亚, 砖为主) 范围: 两条运河之间
CORE = Polygon([P(-6.293, 53.3335), P(-6.262, 53.3295), P(-6.243, 53.3345), P(-6.2345, 53.3425), P(-6.2465, 53.3495), P(-6.246, 53.3565), P(-6.262, 53.3625), P(-6.283, 53.3555), P(-6.294, 53.3475)])
DOCK = Polygon([P(-6.2485, 53.3512), P(-6.2255, 53.3508), P(-6.2255, 53.3378), P(-6.2420, 53.3385), P(-6.2480, 53.3440)])   # 码头区: 玻璃办公楼
BRICK = [[142, 98, 84], [130, 88, 76], [150, 108, 92], [124, 86, 76], [146, 102, 88], [118, 84, 76], [158, 116, 98], [138, 96, 84], [164, 126, 106], [126, 92, 82]]   # 红砖/褐砖
STOCK = [[176, 158, 130], [168, 150, 122], [186, 166, 134], [160, 146, 126]]                     # 黄灰砖
RENDER = [[226, 222, 210], [234, 230, 220], [214, 206, 188], [222, 212, 186], [204, 200, 192], [230, 218, 190], [196, 192, 184], [216, 200, 176], [236, 232, 226], [206, 212, 210], [222, 206, 190]]   # 砂浆/卵石粉刷
SHOP = [[96, 108, 102], [126, 72, 68], [84, 94, 112], [214, 202, 168], [146, 88, 74], [196, 184, 160], [98, 96, 92], [204, 170, 112], [130, 144, 138], [214, 206, 192]]
MODERN = [[188, 194, 198], [170, 176, 180], [206, 204, 198], [150, 156, 160], [214, 206, 190], [176, 150, 128]]
CONCRETE = [[186, 182, 172], [172, 168, 160], [198, 194, 186], [160, 156, 150], [208, 204, 196]]   # UCD 六七十年代的混凝土楼
GRANITE = [[176, 172, 162], [184, 178, 166], [166, 164, 158], [190, 184, 170]]
SLATE = [[84, 88, 96], [92, 94, 100], [76, 82, 90], [98, 96, 98], [88, 84, 86]]
TILE = [[112, 92, 82], [98, 86, 80], [124, 98, 84], [90, 86, 84], [134, 100, 84], [104, 100, 98]]       # 郊区混凝土瓦
def jitter(c, rs, a=8): return [int(np.clip(v+rs.randint(-a, a+1), 0, 255)) for v in c]
def pick(L, rs, a=8): return jitter(L[rs.randint(len(L))], rs, a)
SPLIT = lambda c, a, fl: fl <= 5 and 28 < a < 420 and c not in ('church', 'chapel', 'shed', 'garage', 'roof', 'industrial')   # 拆成主体+附屋的建筑
MIN_AREA = 12
def floors(c, a, est, rs):
    e = est
    if a < 22 or c in ('shed', 'roof', 'carport', 'garage', 'garages', 'greenhouse', 'outbuilding', 'shelter', 'service'): return 1
    if a < 34: e = min(e, 1.4)
    if c in ('house', 'semidetached_house', 'detached', 'terrace', 'residential'): e = min(max(e, 1.7), 4) if a < 260 else min(e, 3)
    if c == 'bungalow': return 1
    if a > 1500: e = min(max(e, 2), 5)
    if c in ('hotel', 'hospital', 'office') and a > 500: e = max(e, 4)
    if c == 'apartments': e = max(e, 3.6)
    if c in ('school', 'kindergarten', 'college'): e = min(e, 2.4)
    if c in ('industrial', 'hangar', 'warehouse'): e = min(e, 2)
    return e
def roof(c, a, fl, solid, red, rs):   # -> 0 平 1 四坡 2 双坡
    if c in ('roof', 'carport', 'greenhouse', 'parking') or fl > 5: return 0
    if a < 22: return 2 if rs.rand() < .35 else 0
    if c in ('church', 'chapel'): return 2
    if c in ('house', 'semidetached_house', 'detached', 'terrace', 'bungalow', 'residential') and solid > .74: return 2 if rs.rand() < .86 else 1
    if c in ('industrial', 'warehouse') and solid > .9: return 2 if rs.rand() < .5 else 0
    if a < 420 and solid > .82: return 2 if rs.rand() < .72 else 1 if rs.rand() < .4 else 0
    if a < 1200 and solid > .9 and fl <= 4: return 1 if rs.rand() < .5 else 0
    return 0
def look(p, c, a, fl, roof_, sat, rs):   # -> 墙色, 屋顶色, 墙材质
    core, dock = CORE.contains(p), DOCK.contains(p)
    m = 0; r = rs.rand()
    if not core and not dock and (c in ('university', 'college', 'library', 'office', 'commercial', 'hotel', 'hospital', 'retail', 'supermarket') and a > 300 or c in (None, '', 'apartments', 'dormitory') and a > 700):   # 环线外的现代楼群: UCD 混凝土与玻璃教学楼, Sandyford 商务区, 购物中心
        gl = {'office': .62, 'commercial': .45, 'university': .34, 'library': .2, 'hotel': .35, 'apartments': .12, 'dormitory': .06}.get(c, .2)*(1 if fl > 2 else .5); br = .30 if c in ('apartments', 'dormitory') else .16
        if r < gl: wc, m = pick(MODERN, rs), 3
        elif r < gl+br: wc, m = pick(BRICK, rs), 1
        else: wc = pick(CONCRETE if c in ('university', 'college', 'library') else MODERN+RENDER[:4], rs)
    elif c in ('church', 'chapel', 'train_station', 'library', 'civic', 'public', 'cathedral', 'government'): wc, m = pick(GRANITE, rs), 2
    elif c in ('industrial', 'warehouse', 'hangar', 'storage_tank'): wc = pick(MODERN, rs) if r < .75 else pick(BRICK, rs); m = 0 if r < .75 else 1
    elif c in ('office', 'commercial', 'hotel', 'hospital') and a > 420 and fl > 3: wc = pick(MODERN, rs); m = 3 if r < (.72 if dock else .4) else 1 if r < .7 else 0
    elif c in ('house', 'semidetached_house', 'detached', 'terrace', 'bungalow', 'residential') and not core:
        if r < .40: wc, m = pick(BRICK, rs), 1
        elif r < .47: wc, m = pick(STOCK, rs), 1
        else: wc = pick(RENDER, rs)
    elif core:
        if r < .70: wc, m = pick(BRICK, rs), 1
        elif r < .80: wc, m = pick(STOCK, rs), 1
        elif r < .93 or fl > 5: wc = pick(RENDER, rs)
        else: wc = pick(SHOP, rs)
    elif a > 420 and fl > 3: wc = pick(MODERN, rs); m = 3 if (dock and r < .55) else 1 if r < .68 else 0
    else: wc = pick(RENDER, rs) if r < .55 else pick(BRICK, rs); m = 0 if r < .55 else 1
    if roof_: rc = pick(SLATE, rs, 6) if (core or m == 2 or rs.rand() < .45) else pick(TILE, rs, 7)
    else: v = int(np.clip(sum(sat)/3*.8+50, 88, 190)); rc = [v, int(v*.985), int(v*.96)]
    return wc, rc, m
# 历史石构 (名称关键词): 强制石墙
HIST = ('custom house', 'four courts', 'general post', 'bank of ireland', 'leinster house', 'city hall', 'museum', 'national gallery', 'national library', 'king\'s inns', 'kilmainham', 'collins barracks', 'rotunda', 'hugh lane', 'old library', 'chapel', 'áras an uachtaráin', 'royal hospital', 'castle', 'heuston', 'church', 'cathedral')
NOTHIST = ('hotel', 'apartments', 'castleview', 'castleforbes', 'castle house', 'square', 'primary', 'school', 'court ', 'way', 'churchtown', 'barracks sports')
PART_WALL, PART_ROOF = [180, 175, 164], [92, 98, 106]
def tree(lu, u): return 1 if (lu == 3 and u < .22) or u < .015 else 2 if u > (.90 if lu == 2 else .965) else 0   # 0 阔叶 1 柏/紫杉 2 松
def tree_p(lu, v):   # 按地类与 NDVI 给出每 5.5m 格点长树的概率; 爱尔兰草地 NDVI 也很高, 不能只看 NDVI
    if lu in (4, 5, 6, 8, 9): return .03 if v > .45 else 0
    if lu == 2: return float(np.clip((v-.3)*1.1, 0, .42))          # 林地 (每 30 m² 一个候选点, .42 已能连成树冠)
    if lu == 3: return float(np.clip((v-.42)*.5, 0, .16))          # 墓园
    if lu == 1: return float(np.clip((v-.66)*.4, 0, .045))          # 公园草坪
    return float(np.clip((v-.42)*.42, 0, .11))                       # 庭院花园
