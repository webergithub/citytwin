#!/usr/bin/env python3
"""从 template/ 新建一座城市。
python3 new_city.py 目标目录 --id galway --zh 戈尔韦 --en Galway --lon -9.0530 --lat 53.2720 [--bounds -1200 -1200 1200 1200]
        [--tz Europe/Dublin] [--drive left|right] [--release 2026-12-16.0] [--slug citytwin-galway-v261225]
只写目标目录 (必须还不存在)。bounds 是世界米: x 东, z 南 (北为负), 要是 400 的整数倍。"""
import argparse, json, os, re, shutil, sys, datetime, zoneinfo
a = argparse.ArgumentParser(); a.add_argument('dir'); a.add_argument('--id', required=True); a.add_argument('--zh', required=True); a.add_argument('--en', required=True)
a.add_argument('--lon', type=float, required=True); a.add_argument('--lat', type=float, required=True); a.add_argument('--bounds', type=int, nargs=4, default=[-4400, -4400, 5200, 4000])
a.add_argument('--tz', default='Europe/Dublin'); a.add_argument('--drive', choices=['left', 'right'], default='right'); a.add_argument('--release', default='2026-12-16.0'); a.add_argument('--slug'); a.add_argument('--quay', type=float, default=1.7); a.add_argument('--tidal-max', type=float, default=1.5)
o = a.parse_args(); T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'template'); D = os.path.abspath(o.dir)
if not re.fullmatch(r'[a-z][a-z0-9]*', o.id): sys.exit('id 只能是小写字母和数字')
if any(v % 400 for v in o.bounds) or o.bounds[0] >= o.bounds[2] or o.bounds[1] >= o.bounds[3]: sys.exit('bounds 必须是 400 的整数倍, 且西<东、北<南')
if os.path.exists(D): sys.exit(f'{D} 已存在, 不覆盖')
off = zoneinfo.ZoneInfo(o.tz).utcoffset(datetime.datetime(2026, 6, 21, 12)).total_seconds()/3600    # 游戏里的天是夏至日
noon = round(12+off-o.lon/15+.03, 2)
shutil.copytree(T, D); base = os.path.basename(D); slug = o.slug or f'citytwin-{base}'
R = {'__ID__': o.id, '__ZH__': o.zh, '__EN__': o.en, '__SLUG__': slug, '__DIR__': base, '__DIST__': 'centre', '__LON0__': f'{o.lon}', '__LON__': f'{o.lon}', '__LAT__': f'{o.lat}', '__LAT2__': f'{o.lat+.0009:.5f}'}
for r, _, fs in os.walk(D):
    for f in fs:
        if f.endswith(('.webp', '.gz')): continue
        p = os.path.join(r, f); s = open(p, encoding='utf8').read(); n = s
        for k, v in R.items(): n = n.replace(k, v)
        if n != s: open(p, 'w', encoding='utf8').write(n)
c = {'id': o.id, 'name': [o.zh, o.en], 'lon0': o.lon, 'lat0': o.lat, 'bounds': o.bounds, 'tile': 400, 'outerKm': 18, 'quay': o.quay, 'tidalMax': o.tidal_max, 'release': o.release, 'tz': o.tz, 'solarNoon': noon, 'drive': o.drive, 'cloud': .4, 'scene': None}
json.dump(c, open(os.path.join(D, 'city.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=2)
import subprocess; subprocess.run([sys.executable, os.path.join(D, 'tools', 'credits.py'), o.zh, o.en], check=True)   # public/credits.html: 图片/字体/数据署名
print(f'已建 {D}\n子路径 /{slug}/  正午 {noon}  世界 {o.bounds[2]-o.bounds[0]}×{o.bounds[3]-o.bounds[1]} m\n下一步: 改 tools/style.py, 然后 python3 tools/fetch.py 原始数据目录')
