#!/usr/bin/env python3
"""由 tools/shopfronts.json 生成 public/credits.html (游戏菜单里链接到它)。CC BY / BY-SA 图片必须署名, 换照片后重跑。
用法: python3 tools/credits.py '城市名' 'City'"""
import json, html, sys, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); zh, en = sys.argv[1:3]; e = html.escape; L = json.load(open('tools/shopfronts.json', encoding='utf8'))
URL = {'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/', 'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/', 'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/', 'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/', 'CC BY-SA 2.5': 'https://creativecommons.org/licenses/by-sa/2.5/', 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/'}
rows = ''
for i, q in enumerate(L):
    lic = q['lic']; u = URL.get(lic) or next((v for k, v in URL.items() if lic.startswith(k)), None); assert u, lic
    src = f'<a href="{e(q["url"])}">{e(q["url"].split("/")[-1].replace("File:", "").replace("_", " ")[:70])}</a>' if q.get('url') else '—'
    rows += f'<tr><td>{i}</td><td>{e(q["t"])}</td><td>{src}</td><td>{e(q["by"])}</td><td><a href="{u}">{e(lic)}</a></td></tr>\n'
open('public/credits.html', 'w', encoding='utf8').write(f'''<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>城市猎手 · {e(zh)} · 署名与许可</title>
<style>body{{font:16px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;max-width:980px;margin:0 auto;padding:24px 16px 60px;color:#1f2a2e;background:#f6f4ee}}h1{{font-size:26px}}h2{{font-size:18px;margin-top:32px}}table{{border-collapse:collapse;width:100%;font-size:14px}}td,th{{text-align:left;padding:6px 8px;border-bottom:1px solid #d8d4c8;vertical-align:top;overflow-wrap:anywhere}}a{{color:#0b5c7a}}.w{{overflow-x:auto}}</style>
<h1>署名与许可 <span lang="en">Credits &amp; licences</span></h1>
<h2>橱窗图片 Shop-window images</h2>
<p>下表图片都裁切、缩小并调过色，拼成 <code>tex/shops.webp</code>。由 CC BY-SA 图片改作的图层按同一许可提供。<br><span lang="en">Images were cropped, resized and colour-adjusted, then packed into <code>tex/shops.webp</code>. Layers adapted from CC BY-SA images are offered under the same licence.</span></p>
<p>图片只说明这是哪一类店，不是该店的实景。店名来自 Overture Maps，与店主无合作或背书关系；没有使用品牌标志。<br><span lang="en">Images show the type of shop, not the real premises. Names come from Overture Maps. No affiliation or endorsement; no brand logos are used.</span></p>
<div class="w"><table><tr><th>#</th><th>用途</th><th>来源 Source</th><th>作者 Author</th><th>许可 Licence</th></tr>
{rows}</table></div>
<h2>字体 Fonts</h2><p>Cinzel、Playfair Display、Oswald、Montserrat、Lobster、Uncial Antiqua — Google Fonts, <a href="https://openfontlicense.org/">SIL Open Font License 1.1</a>。只取用到的字，转成距离场图集。</p>
<h2>地图与材质 Map data &amp; materials</h2><ul>
<li>Overture Maps Foundation, <a href="https://overturemaps.org">overturemaps.org</a>；建筑、道路等含 © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> (ODbL)</li>
<li>Copernicus DEM: © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved.</li>
<li>Contains modified Copernicus Sentinel data.</li><li>地面、墙面材质与自制橱窗里的模型：<a href="https://polyhaven.com">Poly Haven</a> (CC0)</li><li>three.js (MIT)</li></ul>
</html>
'''); print('credits', len(L))
