"""city.json 读取与坐标换算 (抓取/烘焙共用)"""
import json, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = json.load(open(os.path.join(ROOT, 'city.json'), encoding='utf8'))
LON0, LAT0 = C['lon0'], C['lat0']
ML, MB = 111320*math.cos(math.radians(LAT0)), 111132
X0, Z0, X1, Z1 = C['bounds']
TILE = C.get('tile', 400); NTX, NTZ = int((X1-X0)/TILE), int((Z1-Z0)/TILE)
assert (X1-X0) % TILE == 0 and (Z1-Z0) % TILE == 0, 'bounds 必须是 tile 的整数倍'
def P(lon, lat): return ((lon-LON0)*ML, -(lat-LAT0)*MB)
def LL(x, z): return (x/ML+LON0, -z/MB+LAT0)
def ring(m):    # 世界范围外扩 m 米的经纬度框 (西, 南, 东, 北)
    w, n = LL(X0-m, Z0-m); e, s = LL(X1+m, Z1+m); return (w, s, e, n)
BBOX = ring(450)
OUTER = ring(C.get('outerKm', 18)*1000-4500)
