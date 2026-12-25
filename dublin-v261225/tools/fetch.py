#!/usr/bin/env python3
"""抓取一座城市的全部开放数据到 RAW_DIR。用法: python3 tools/fetch.py RAW_DIR [步骤 ...]
步骤: buildings parts segments water landuse land infra places dem outer sat (默认全部, 可拆开并行跑)
来源: Overture Maps (S3 parquet) / Copernicus GLO-30 (S3 COG) / Sentinel-2 L2A (earth-search STAC + S3 COG)。都不需要密钥。"""
import sys, os, math, time, json, urllib.request
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from city import *
RAW = sys.argv[1]; os.makedirs(RAW, exist_ok=True)
for k in ('AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'AWS_SESSION_TOKEN'): os.environ.pop(k, None)   # 公开桶, 匿名读
os.environ.setdefault('AWS_NO_SIGN_REQUEST', 'YES'); os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
G = 'ST_AsWKB(geometry) as wkb'; N = 'names.primary as name'; R3 = 'roof_shape,roof_height,roof_color,roof_material,facade_color,facade_material'
OV = dict(
    buildings=('buildings', 'building', f'id,{G},{N},height,num_floors,min_height,class,subtype,has_parts,{R3}'),
    parts=('buildings', 'building_part', f'id,building_id,{G},{N},height,num_floors,min_height,min_floor,{R3}'),
    segments=('transportation', 'segment', f'id,{G},{N},subtype,class,subclass,to_json(road_surface) as surface,to_json(road_flags) as flags,to_json(rail_flags) as rflags,to_json(level_rules) as levels,to_json(width_rules) as width,to_json(connectors) as conn,to_json(access_restrictions) as access'),
    water=('base', 'water', f'id,{G},{N},subtype,class,is_salt'), landuse=('base', 'land_use', f'id,{G},{N},subtype,class'), land=('base', 'land', f'id,{G},{N},subtype,class'),
    infra=('base', 'infrastructure', f'id,{G},{N},subtype,class,height,surface'), places=('places', 'place', f'id,{G},{N},taxonomy.primary as cat,confidence'))
def overture(name):
    import duckdb
    th, ty, cols = OV[name]; w, s, e, n = BBOX; c = duckdb.connect(); t = time.time(); f = f'{RAW}/{name}.parquet'
    c.execute("install httpfs; load httpfs; install spatial; load spatial; set s3_region='us-west-2'; set threads=16; set http_timeout=60000; set http_retries=5")
    c.execute(f"""copy (select {cols} from read_parquet('s3://overturemaps-us-west-2/release/{C['release']}/theme={th}/type={ty}/*', hive_partitioning=1)
      where bbox.xmin<{e} and bbox.xmax>{w} and bbox.ymin<{n} and bbox.ymax>{s}) to '{f}' (format parquet)""")
    print(name, c.execute(f"select count(*) from '{f}'").fetchone()[0], f'{time.time()-t:.0f}s', flush=True)
def warp(url, B, W, H, res, nodata=None):
    import rasterio
    from rasterio.vrt import WarpedVRT
    from rasterio.transform import from_bounds
    with rasterio.open(url) as s, WarpedVRT(s, crs='EPSG:4326', transform=from_bounds(*B, W, H), width=W, height=H, resampling=res, nodata=nodata) as v: return v.read()
def dem(B, W, H, out, res):     # 自动拼相邻 1° 瓦片; 全海瓦片在桶里不存在, 当 0 处理
    import rasterio
    tot = np.full((H, W), np.nan, 'f4')
    for n in range(math.floor(B[1]), math.floor(B[3])+1):
        for e in range(math.floor(B[0]), math.floor(B[2])+1):
            k = f"Copernicus_DSM_COG_10_{'N' if n >= 0 else 'S'}{abs(n):02d}_00_{'E' if e >= 0 else 'W'}{abs(e):03d}_00_DEM"
            try: a = warp(f'https://copernicus-dem-30m.s3.amazonaws.com/{k}/{k}.tif', B, W, H, res, -9999)[0]
            except rasterio.errors.RasterioIOError as x: print('  无瓦片(海面?)', k, str(x)[:60]); continue
            tot = np.where((a > -9000) & np.isnan(tot), a, tot)
    np.save(f'{RAW}/{out}.npy', np.nan_to_num(tot)); print(out, tot.shape, float(np.nanmin(tot)), float(np.nanmax(tot)), 'nan', int(np.isnan(tot).sum()), flush=True)
def scene():    # 选景: 夏季、整景云量低, 再用 SCL 分类核对本城范围内的云/影/缺测
    from rasterio.enums import Resampling
    if C.get('scene'): return C['scene']
    w, s, e, n = OUTER; south = LAT0 < 0; best = None
    q = dict(collections=['sentinel-2-l2a'], bbox=[w, s, e, n], datetime='2023-01-01T00:00:00Z/2027-12-31T00:00:00Z', query={'eo:cloud_cover': {'lt': 12}}, limit=200, sortby=[dict(field='properties.eo:cloud_cover', direction='asc')])
    d = json.load(urllib.request.urlopen(urllib.request.Request('https://earth-search.aws.element84.com/v1/search', json.dumps(q).encode(), {'content-type': 'application/json'}), timeout=60))
    from shapely.geometry import shape, box     # 相邻 UTM 带/瓦片也会被查出来, 必须整个覆盖本城才算
    F = [f for f in d['features'] if int(f['properties']['datetime'][5:7]) in ((12, 1, 2) if south else (5, 6, 7, 8)) and shape(f['geometry']).buffer(0).contains(box(*BBOX))]
    F.sort(key=lambda f: -shape(f['geometry']).buffer(0).intersection(box(*OUTER)).area.__round__(3)*50 + f['properties']['eo:cloud_cover'])
    for f in F[:14]:
        u = f['assets']['visual']['href'].rsplit('/', 1)[0]+'/'; a = warp(u+'SCL.tif', OUTER, 240, 240, Resampling.nearest)[0]; b = warp(u+'SCL.tif', BBOX, 240, 200, Resampling.nearest)[0]
        bad = lambda a: float(np.isin(a, (0, 1, 3, 8, 9, 10)).mean()); v = bad(b)*3+bad(a); print('  ', f['id'], f['properties']['datetime'][:10], f'核心 {bad(b):.3f} 外围 {bad(a):.3f}', flush=True)
        if best is None or v < best[0]: best = (v, u)
        if v < .004: break
    print('选中', best); return best[1]
def sat():
    from rasterio.enums import Resampling as Rs
    from PIL import Image
    u = scene(); W, H = round((X1-X0+900)/10), round((Z1-Z0+900)/10)
    np.save(f'{RAW}/tci.npy', warp(u+'TCI.tif', BBOX, W, H, Rs.bilinear)); np.save(f'{RAW}/nir.npy', warp(u+'B08.tif', BBOX, W, H, Rs.bilinear)); np.save(f'{RAW}/red.npy', warp(u+'B04.tif', BBOX, W, H, Rs.bilinear))
    Image.fromarray(warp(u+'TCI.tif', OUTER, 2048, 2048, Rs.average).transpose(1, 2, 0)).save(f'{RAW}/sat_outer.jpg', quality=85); json.dump(dict(scene=u), open(f'{RAW}/scene.json', 'w')); print('sat ok')
def run(k):
    from rasterio.enums import Resampling as Rs
    if k in OV: overture(k)
    elif k == 'dem': dem(BBOX, round((X1-X0+900)/21), round((Z1-Z0+900)/27), 'dem', Rs.bilinear)
    elif k == 'outer': dem(OUTER, 370, 356, 'dem_outer', Rs.average)
    elif k == 'sat': sat()
for k in sys.argv[2:] or [*OV, 'dem', 'outer', 'sat']: run(k)
