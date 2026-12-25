#!/usr/bin/env python3
"""Poly Haven (CC0) 贴图 -> public/tex/{diff,nor}.webp 竖排图集, 512px/层。用法: bake_textures.py CACHE_DIR OUT_DIR"""
import sys, json, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
CACHE, OUT = sys.argv[1], sys.argv[2]
L = ['asphalt_02', 'concrete_pavement_02', 'patterned_cobblestone', 'sparse_grass', 'white_plaster_rough_01', 'marble_01', 'sandstone_brick_wall_01', 'grey_roof_tiles', 'old_stone_wall', 'rectangular_paving', 'red_brick', 'roof_slates_03']
UA = {'User-Agent': 'texture-bake/1.0'}
def get(u, p):
    if not os.path.exists(p): open(p, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
    return p
def one(n):
    d = json.load(open(get(f'https://api.polyhaven.com/files/{n}', f'{CACHE}/{n}.json')))
    k = next(x for x in ('Diffuse', 'diffuse', 'diff') if x in d)
    return [get(d[k]['1k']['jpg']['url'], f'{CACHE}/{n}_d.jpg'), get(d['nor_gl']['1k']['jpg']['url'], f'{CACHE}/{n}_n.jpg')]
with ThreadPoolExecutor(6) as ex: fs = list(ex.map(one, L))
for j, nm, q in ((0, 'diff', 80), (1, 'nor', 86)):
    im = Image.new('RGB', (512, 512*len(L)))
    for i, f in enumerate(fs): im.paste(Image.open(f[j]).convert('RGB').resize((512, 512), Image.LANCZOS), (0, i*512))
    im.save(f'{OUT}/{nm}.webp', quality=q)
print(L)
