#!/usr/bin/env python3
"""查原始数据: 地标坐标、立面朝向、桥的两岸端点、有哪些部件。输出都是世界米。
python3 probe.py 城市目录 原始数据目录 name 'Custom House'      名称含该词的建筑/用地/部件
python3 probe.py 城市目录 原始数据目录 at 400 -154 60            该点 60 m 内的大建筑和部件 (高度/屋顶/颜色)
python3 probe.py 城市目录 原始数据目录 bridges                   有名字的桥: 端点、宽度
python3 probe.py 城市目录 原始数据目录 big                       最大/最高的有名建筑, 用来列地标清单"""
import sys, os, math
sys.path.insert(0, os.path.join(sys.argv[1], 'tools'))
from city import *
import duckdb, shapely, numpy as np
from shapely import wkb
R, cmd, A = sys.argv[2], sys.argv[3], sys.argv[4:]; c = duckdb.connect(); W = shapely.box(X0, Z0, X1, Z1)
def T(w): return shapely.transform(wkb.loads(bytes(w)), lambda q: np.c_[(q[:, 0]-LON0)*ML, -(q[:, 1]-LAT0)*MB])
def rows(t, cols, wh='true', a=()): return [(T(r[0]),)+r[1:] for r in c.execute(f"select wkb,{cols} from '{R}/{t}.parquet' where {wh}", list(a)).fetchall()]
def box(g): m = g.minimum_rotated_rectangle; q = np.array(m.exterior.coords); e = np.diff(q, axis=0)[:2]; L = np.hypot(*e.T); k = int(L.argmax()); return q[:4].mean(0).round(1).tolist(), L.round(1).tolist(), round(math.atan2(e[k][1], e[k][0]), 3)
if cmd == 'name':
    for t, k in (('buildings', 'height,num_floors,class'), ('parts', 'height,min_height,roof_shape'), ('landuse', 'subtype,class')):
        for r in sorted(rows(t, 'name,'+k, 'name ilike ?', ['%'+A[0]+'%']), key=lambda r: -r[0].area)[:8]:
            if r[0].geom_type.endswith('Polygon') and r[0].intersects(W): b = box(r[0]); print(t, r[1:], '面积', round(r[0].area), '中心', b[0], '长宽', b[1], '长轴角', b[2])
if cmd == 'at':
    p = shapely.Point(float(A[0]), float(A[1])); d = float(A[2])
    for t in ('buildings', 'parts'):
        for r in rows(t, 'name,height,num_floors,min_height,roof_shape,roof_height,roof_color,facade_color,facade_material'):
            if r[0].distance(p) < d and r[0].area > (150 if t == 'buildings' else 20): print(t, r[1:], '面积', round(r[0].area), '范围', np.round(r[0].bounds).tolist())
if cmd == 'bridges':
    for g, n, k, fl, w in rows('segments', 'name,class,flags,width', "flags like '%is_bridge%' and name is not null and subtype='road'"):
        if g.length > 15 and g.intersects(W): q = np.round(np.array(g.coords)); print(n, k, '长', round(g.length), '端点', q[0].tolist(), q[-1].tolist(), w or '')
if cmd == 'big':
    L = [r for r in rows('buildings', 'name,height,num_floors,class', 'name is not null') if r[0].centroid.within(W)]
    for t, k in (('最高', lambda r: -(r[2] or 0)), ('最大', lambda r: -r[0].area)):
        print('##', t); [print(r[1], '高', r[2], '层', r[3], r[4], '面积', round(r[0].area), '中心', np.round([r[0].centroid.x, r[0].centroid.y]).tolist()) for r in sorted(L, key=k)[:30]]
