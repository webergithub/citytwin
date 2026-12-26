#!/usr/bin/env python3
"""真实店铺 (Overture places) -> public/data/shops.json: 把每家店放到它最近的临街外墙上, 给出门面的起点/宽度/类别/店名
用法: python3 tools/bake_shops.py RAW_DIR DATA_DIR      (DATA_DIR 里要已有 bake.py 的建筑输出)
输出 {n:[店名], t:{瓦片号:[建筑序号, 边序号, 起点(5cm), 宽(25cm), 类别, 店名号(-1 无), 种子, ...每 7 个一组]}}
"""
import sys, json, gzip, struct, re, math, zlib, unicodedata
import numpy as np, duckdb
from scipy.spatial import cKDTree
RAW, OUT = sys.argv[1], sys.argv[2]
M = json.load(open(f'{OUT}/meta.json')); X0, Z0, X1, Z1 = M['bounds']; NTX, NTZ, TILE = M['ntx'], M['ntz'], M['tile']
rd = lambda n: gzip.open(f'{OUT}/{n}.gz').read()
# 类别: 顺序就是优先级, 关键词匹配 Overture taxonomy; 只收临街的店, 不收楼上的事务所
CLS = [('pub', 3), ('sports_bar', 3), ('wine_bar', 3), ('cocktail', 3), ('beer', 3), ('lounge', 3), ('night_club', 3), ('nightclub', 3), ('bar_and_grill', 2), ('barber', 13), ('barbecue', 2), ('smoothie', 1), ('bubble_tea', 1), ('tea_room', 1), ('internet_cafe', 14), ('cafe', 1), ('coffee', 1), ('turkish_delight', 23), ('candy', 23), ('chocolat', 23), ('baklava', 23), ('dessert', 4), ('ice_cream', 4), ('baker', 4), ('patisserie', 4), ('bagel', 4), ('donut', 4), ('doner', 5), ('kebab', 5), ('fast_food', 5), ('fish_and_chips', 5), ('burger', 5), ('pizza', 5), ('sandwich', 5), ('deli', 5), ('chicken', 5), ('food_truck', 0), ('restaurant', 2), ('eatery', 2), ('bistro', 2), ('diner', 2), ('steakhouse', 2),
       ('butcher', 7), ('seafood_market', 7), ('fishmonger', 7), ('meat', 7), ('spice', 24), ('herb', 24), ('nut', 24), ('dried_fruit', 24), ('grocer', 6), ('convenience', 6), ('supermarket', 6), ('food_and_bev', 6), ('organic', 6), ('health_food', 6), ('liquor', 27), ('wine', 27), ('off_licence', 27), ('fruit', 6), ('farmers_market', 0), ('market', 6), ('newsagent', 28), ('tobacco', 28), ('cigar', 28), ('vape', 28),
       ('shoe', 9), ('handbag', 9), ('luggage', 9), ('leather', 9), ('jewel', 10), ('watch', 10), ('gold', 10), ('carpet', 25), ('rug', 25), ('fabric', 25), ('textile', 25), ('curtain', 25), ('lighting', 26), ('lamp', 26), ('ceramic', 26), ('pottery', 26), ('antique', 26), ('charity_shop', 21), ('thrift', 21), ('second_hand', 21), ('vintage', 21), ('cloth', 8), ('fashion', 8), ('bridal', 8), ('lingerie', 8), ('sportswear', 8), ('sporting_goods', 8), ('tailor', 8), ('department_store', 8), ('dry_clean', 13), ('laundr', 13),
       ('book', 11), ('stationery', 11), ('comic', 11), ('newspaper', 11), ('record', 11), ('music_store', 11), ('musical_instrument', 11), ('optic', 12), ('eyewear', 12), ('pharmac', 12), ('drugstore', 12), ('cosmetic', 12), ('perfume', 12), ('hair', 13), ('nail', 13), ('beauty', 13), ('tattoo', 13), ('spa', 13), ('mobile_phone', 14), ('computer', 14), ('electronic', 14), ('video_game', 14), ('appliance', 14), ('camera', 14), ('photo', 14),
       ('hardware', 15), ('home_improvement', 15), ('paint', 15), ('furniture', 15), ('mattress', 15), ('kitchen', 15), ('home_goods', 15), ('home_decor', 15), ('florist', 16), ('flower', 16), ('gift', 16), ('souvenir', 16), ('toy', 16), ('hobby', 16), ('craft', 16), ('pet_store', 16), ('garden', 16), ('art_gallery', 16), ('betting', 18), ('casino', 18), ('amusement', 18), ('bank', 17), ('credit_union', 17), ('real_estate_agent', 17), ('travel_agen', 17), ('travel_service', 17), ('currency_exchange', 17), ('post_office', 17), ('dental', 17), ('doctors_office', 17), ('veterinar', 17), ('bicycle', 22), ('bike', 22), ('motorcycle', 22), ('auto_parts', 22), ('tire', 22), ('tyre', 22), ('auto_dealer', 22), ('car_dealer', 22), ('gym', 19), ('yoga', 19), ('hotel', 20), ('hostel', 20), ('shopping', 8), ('store', 16), ('shop', 16)]
NO = ('attorney', 'manufactur', 'wholesal', 'contractor', 'consult', 'supplier', 'distribut', 'warehouse', 'space', 'shopping_mall', 'shopping_center', 'publisher', 'barrister', 'republic', 'public', 'transport', 'food_bank', 'workshop')
def cls(c):
    c = c or ''
    if any(k in c for k in NO): return None
    for k, v in CLS:
        if k in c: return v or None
    return None
# 店名比分类更可靠: Overture 的分类常常偏 (Boots 记成美容, 水管店记成服装), 名字里有明确行当词的以名字为准
BYNAME = [(re.compile(p, re.I), v) for p, v in [(r'\b(dr|doç|prof|av|avukat|uzm|psk|psikolog|dt|op|hukuk|noter\w*|mimar\w*|müşavir\w*|dernek|derneği|vakfı|sendika\w*|okulu|lisesi|cami\w*|hastane\w*|servis\w*)\b|luggage storage|solicitor|accountan|architect|consult|\bsupplements\b|hospice|plumb|electrical contr|towbar|holding|recruit', None), (r'\bboots\b|pharma|chemist|eczane|optic|vision', 12), (r'butcher|kasap', 7), (r'barber|\bhair|salon|\bnails?\b|\bbrows?\b|lashes|kuaf', 13), (r'florist|flowers?\b|blooms?\b|çiçek', 16),
    (r'book ?shop|\bbooks\b|kitabevi|\bHMV\b', 11), (r'\bvap(e|ing)\b|cigar', 28), (r'off.?licen[cs]e|\bwines?\b', 27), (r'bathroom|\btiles?\b|hardware|\bDIY\b|flooring|furniture|kitchens', 15), (r'dental|dentist|medical|clinic|credit union|\bbank\b|post office|\ban post\b', 17), (r'patagonia|sports\b|outfitter|clothing|menswear|boutique', 8), (r'bookmaker|casino|ladbrokes|paddy power|boylesports', 18), (r'\bcaf[eé]\b|coffee|kahve', 1), (r'\beczane|\boptik\b|gözlük', 12), (r'\bberber|kuaför|kuafor|güzellik', 13), (r'\bmanav\b|\bbakkal|\bmarket\b|şarküteri|migros|\bbim\b|\bşok\b|a101|carrefour', 6), (r'börek|\bfırın|pastane|simit|unlu mam|baklava|tatlı|muhallebi', 4), (r'döner|dürüm|lahmacun|\bpide|çiğ ?köfte|kokoreç|midye|büfe\b', 5), (r'lokanta|restoran|restaurant|köfte|kebap|kebab|ocakbaşı|balık ?ev', 2), (r'meyhane', 3), (r'kuyumcu|sarraf|jewel|\baltın', 10),
    (r'\bhalı|kilim|carpet|\brugs?\b|perde|kumaş', 25), (r'baharat|kuruyemiş|aktar\b|spice', 24), (r'lokum|şekerleme|şekerci|çikolata|turkish delight', 23), (r'kitabevi|sahaf|kırtasiye|plak\b|müzik ?ev', 11), (r'ayakkabı|\bçanta|\bderi\b|leather|shoes', 9), (r'giyim|tekstil|\bmoda\b|butik|triko|gelinlik|konfeksiyon', 8), (r'\bgsm\b|telefon|bilgisayar|elektronik|teknosa|turkcell|vodafone', 14), (r'hırdavat|nalbur|mobilya|züccaciye|yapı market', 15), (r'emlak|sigorta|döviz|\bptt\b|bankası?\b|exchange', 17), (r'aydınlatma|avize|çini\b|seramik|antik', 26), (r'\btekel\b', 27), (r'tütün', 28), (r'\botel\b|\bhotel\b|hostel|\bsuites?\b', 20), (r'\boto\b|lastik|otomotiv|motosiklet', 22), (r'\b(centra|spar|londis|mace|lidl|aldi|tesco|dealz|supervalu)\b', 6)]]
def cls2(n, c):
    k = cls(c)
    if k is None: return None
    for p, v in BYNAME:
        if p.search(n): return 3 if k == 3 and v in (15, 27) else v   # 兼卖五金的酒馆还是酒馆
    return k
WID = {1: 6, 2: 7, 3: 9, 4: 5.5, 5: 5.5, 6: 9, 7: 5.5, 8: 8, 9: 6, 10: 5, 11: 6.5, 12: 7, 13: 5, 14: 6, 15: 8, 16: 5.5, 17: 6.5, 18: 6.5, 19: 8, 20: 9, 21: 6, 22: 9, 23: 5, 24: 4.5, 25: 5.5, 26: 5, 27: 6, 28: 5}
CITYWORDS = re.compile(r"\b(dublin|baile atha cliath|istanbul|ireland|türkiye|turkey)\b.*$", re.I)
def clean(n):
    """店招上会写的短名: 去掉分店/地名后缀, 去掉网址和奇怪字符"""
    n = unicodedata.normalize('NFC', n).replace('’', "'").replace('`', "'").strip()
    if len(re.sub(r'\D', '', n)) > 6: return None      # 名字里带电话号码的不用
    n = re.sub(r'(?i)\s+(sanayi|san\.?|ticaret|tic\.?|ithalat|ihracat|pazarlama|paz\.)(\s|$).*', '', n)
    if n == n.lower() and ' ' in n: n = ' '.join((w[0].replace('i', 'İ') if 'ı' in n or 'ş' in n or 'ğ' in n else w[0]).upper()+w[1:] for w in n.split())
    if re.search(r'@|www|\.(com|ie|net|org|tr)\b|http|#|\bltd\b.*\bltd\b', n, re.I): n = re.sub(r'(?i)^www\.|\.(com|ie|net|org)(\.tr)?.*$', '', n)
    n = re.split(r'\s+[-–—|:•/]\s*|\s*[,(\[]|\s{2,}|\s@', n)[0]; n = re.sub(r'(?i)\b(ltd|limited|teoranta|t/a.*|a\.ş\.?|tic\.?|san\.?|şti\.?)\b\.?', '', n).strip(' .-&')
    m = CITYWORDS.search(n); n = n[:m.start()].strip(' -&') if m and m.start() > 5 else n
    if len(n) > 26:
        w = n.split(); o = ''
        for x in w:
            if len(o)+len(x) > 24: break
            o += (' ' if o else '')+x
        n = re.sub(r"(?i)\s+(and|the|of|&|at|ve|in|for)$", '', o)
    if not 2 <= len(n) <= 26 or not all(ord(c) < 0x250 for c in n) or not re.search(r'[A-Za-zÀ-ž]', n): return None
    return n
ML, MB = M['ml'], M['mb']; con = duckdb.connect(); con.execute('install spatial; load spatial')
q = con.execute(f"select name, cat, confidence, ST_X(ST_GeomFromWKB(wkb)) lon, ST_Y(ST_GeomFromWKB(wkb)) lat from '{RAW}/places.parquet' where name is not null and confidence > .4").fetchall()
P = []; seen = {}
for n, c, cf, lo, la in sorted(q, key=lambda r: -r[2]):
    k = cls2(n, c); x, z = (lo-M['lon0'])*ML, -(la-M['lat0'])*MB
    if k is None or not (X0 < x < X1 and Z0 < z < Z1): continue
    s = clean(n)
    if not s: continue
    key = re.sub(r'\W', '', s.lower())[:10]
    if any(math.hypot(x-a, z-b) < 60 for a, b in seen.get(key, [])): continue
    seen.setdefault(key, []).append((x, z)); P.append((x, z, k, s, cf))
print('店铺', len(P), '/', len(q))
# ---- 临街外墙 ----
def tiles():
    if 'sec' in M:
        S = M['sec']
        for sz in range(-(-NTZ//S)):
            for sx in range(-(-NTX//S)):
                b = rd(f'b{sx}_{sz}.bin'); ix = struct.unpack_from(f'<{S*S*2}I', b)
                for j in range(S):
                    for i in range(S):
                        if sx*S+i < NTX and sz*S+j < NTZ: yield (sz*S+j)*NTX+sx*S+i, b, S*S*8+ix[(j*S+i)*2], ix[(j*S+i)*2+1]
    else:
        b = rd('buildings.bin'); ix = struct.unpack_from(f'<{NTX*NTZ*2}I', b)
        for t in range(NTX*NTZ): yield t, b, NTX*NTZ*8+ix[t*2], ix[t*2+1]
REC = 21 if M.get('rec', 21) == 21 else 20
E = []   # tile, bi, ei, ax, az, ux, uz, L, main, cls
for t, b, o, n in tiles():
    ox, oz = X0+(t % NTX+.5)*TILE, Z0+(t//NTX+.5)*TILE
    for bi in range(n):
        kind, nr, fl = b[o], b[o+1], b[o+2]; h, minh = struct.unpack_from('<HH', b, o+4); cl = b[o+17]; o += REC; ns = b[o:o+nr]; o += nr; tot = sum(ns); pts = np.frombuffer(b, '<i2', tot*2, o).reshape(-1, 2)/50.; o += tot*4; f = b[o:o+tot]; o += tot
        if kind or cl in (6, 7, 9, 10, 11, 12) or minh > 5 or h < 26: continue
        m = ns[0]
        for i in range(m):
            if not f[i] & 2 or f[i] & 1: continue
            a, c = pts[i], pts[(i+1) % m]; d = c-a; L = math.hypot(*d)
            if L < 3.2: continue
            E.append((t, bi, i, a[0]+ox, a[1]+oz, d[0]/L, d[1]/L, L, 1 if f[i] & 4 else 0, cl))
print('临街外墙', len(E)); A = np.array([e[3:8] for e in E]); sp = []; si = []
for k, (ax, az, ux, uz, L) in enumerate(A):
    m = max(1, int(L//3)); s = (np.arange(m)+.5)/m*L; sp.append(np.c_[ax+ux*s, az+uz*s]); si += [k]*m
T = cKDTree(np.concatenate(sp)); si = np.array(si); on = {}
for x, z, k, s, cf in P:
    d, i = T.query([x, z], k=40, distance_upper_bound=32); c = {}
    for dd, ii in zip(d, i):
        if ii < len(si): c.setdefault(si[ii], dd)
    best = None
    for e, dd in c.items():
        e_ = E[e]; ax, az, ux, uz, L = A[e]; inside = (z-az)*ux-(x-ax)*uz      # 店点在墙内侧更可信
        if e_[9] == 2 and (k in (0, 17, 18, 19, 20, 22) or cf < .6): continue
        if len(on.get(e, [])) >= max(1, int(L/3.7)): continue
        sc = dd-(5 if e_[8] else 0)-(3 if inside > 0 else 0)+(4 if L < 4 else 0)
        if best is None or sc < best[0]: best = (sc, e, (x-ax)*ux+(z-az)*uz)
    if best: on.setdefault(best[1], []).append((best[2], k, s, cf))
names = {}; out = {}; n0 = n1 = 0; used = {}
def put(e, a, w, k, s):
    t, bi, ei = E[e][:3]; w = math.floor(w*4)/4
    if w < 2.75: return False
    ni = names.setdefault(s, len(names)) if s else -1; sd = zlib.crc32(f'{s}|{t}|{bi}|{ei}|{round(a)}'.encode()) & 255
    out.setdefault(t, []).extend([bi, ei, round(a*20), round(w*4), k, ni, sd]); used.setdefault(e, []).append((a, a+w)); return True
for e, S in on.items():
    L = A[e][4]; S.sort(); nat = [max(3.2, min(WID.get(k, 6), L-.3)) for _, k, _, _ in S]; tot = sum(nat); m = len(S)
    if L < 13 and m == 1 or tot > L-.6 or (m > 1 and L/m < 8.5):       # 铺满整面
        g = (L-.3)/tot; u = .15
        for (p, k, s, _), w in zip(S, nat): n0 += put(e, u, w*g, k, s); u += w*g
    else:                                                               # 按真实投影位置摆, 不重叠
        pos = [min(max(p-w/2, .15), L-w-.15) for (p, *_), w in zip(S, nat)]
        for i in range(1, m): pos[i] = max(pos[i], pos[i-1]+nat[i-1])
        lim = L-.15
        for i in range(m-1, -1, -1): pos[i] = min(pos[i], lim-nat[i]); lim = pos[i]
        for (p, k, s, _), w, a in zip(S, nat, pos): n0 += put(e, max(a, 0), w, k, s)
# 商业街上没有数据的空档: 没有招牌字的普通门面 (空置/办公/卷帘), 不编造店名
C = np.array([[A[e][0]+A[e][2]*(a+b)/2, A[e][1]+A[e][3]*(a+b)/2] for e, S in used.items() for a, b in S]); CT = cKDTree(C); rs = np.random.RandomState(11)
for e in range(len(E)):
    if not E[e][8] or E[e][9] == 2: continue
    L = A[e][4]; mid = [A[e][0]+A[e][2]*L/2, A[e][1]+A[e][3]*L/2]; near = len(CT.query_ball_point(mid, 42+L/2))
    if near < 4: continue
    u = .15
    for a, b in sorted(used.get(e, []))+[(L-.15, L)]:
        gap = a-u
        while gap > 3.6:
            w = min(gap, rs.uniform(4.4, 7)); w = gap if gap-w < 3.2 else w
            if rs.rand() < min(.86, .25+near*.05): n1 += put(e, u, w, 17 if rs.rand() < .55 else 0, None)
            u += w; gap -= w
        u = b
js = json.dumps(dict(n=list(names), t=out), ensure_ascii=False, separators=(',', ':')).encode(); z = gzip.compress(js, 9, mtime=0); open(f'{OUT}/shops.json.gz', 'wb').write(z); print('有店名的门面', n0, '无名门面', n1, '店名', len(names), len(js)//1024, 'KB ->', len(z)//1024, 'KB')
from collections import Counter; print(Counter(v[i] for v in out.values() for i in range(4, len(v), 7)).most_common())
print(sorted(names, key=lambda s: zlib.crc32(s.encode()))[:70])
