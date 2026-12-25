#!/usr/bin/env python3
"""店招字形图集 (SDF, 单通道) + 排版度量: python3 tools/bake_font.py FONT_DIR OUT_WEBP OUT_JSON
FONT_DIR 里放 OFL 许可的可变/静态字体 (Google Fonts): Cinzel PlayfairDisplay Oswald Montserrat Lobster-Regular UncialAntiqua-Regular
OUT_JSON: {S:图集边长, f:[{cap:大写高/em, up:是否全大写, g:{字:[x,y,w,h(px), ox,oy,adv(em)]}}]}"""
import sys, json, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt as edt
D, OW, OJ = sys.argv[1:4]
UP = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÀÈÇĞİÖŞÜÂÎÑÄ"; LO = "abcdefghijklmnopqrstuvwxyzáéíóúàèçğıöşüâîñäêôïë"; NUM = "0123456789&'.!+-/"
F = [('Cinzel.ttf', 800, UP+NUM, 1), ('PlayfairDisplay.ttf', 800, UP+LO+NUM, 0), ('Oswald.ttf', 600, UP+NUM, 1), ('Montserrat.ttf', 700, UP+LO+NUM, 0), ('Lobster-Regular.ttf', 0, UP+LO+NUM, 0), ('UncialAntiqua-Regular.ttf', 0, UP+LO+NUM, 0)]
EM, SS, PAD, SIZE = 40, 6, 4, 1024      # 图集里每 em 40 px; 超采样 6 倍算距离场
out = []; gl = []
for fi, (fn, w, cs, up) in enumerate(F):
    f = ImageFont.truetype(f'{D}/{fn}', EM*SS)
    if w:
        ax = f.get_variation_axes(); f.set_variation_by_axes([w if b'eight' in a['name'] or 'eight' in str(a['name']) else a['default'] for a in ax])
    cb = f.getbbox('H', anchor='ls'); o = dict(cap=round(-cb[1]/EM/SS, 3), up=up, g={}); out.append(o)
    miss = f.getmask('\uffff').getbbox()
    for c in cs:
        b = f.getbbox(c, anchor='ls'); adv = f.getlength(c)/EM/SS
        if b[2] <= b[0]: continue
        W, H = -(-(b[2]-b[0])//SS)+2*PAD, -(-(b[3]-b[1])//SS)+2*PAD
        im = Image.new('L', (W*SS, H*SS)); ImageDraw.Draw(im).text((PAD*SS-b[0], PAD*SS-b[1]), c, font=f, fill=255, anchor='ls')
        a = np.asarray(im) > 127; sd = (edt(a)-edt(~a))/SS; sd = sd[:H*SS, :W*SS].reshape(H, SS, W, SS).mean((1, 3))
        gl.append((H, fi, c, W, np.clip(128+sd*30, 0, 255).astype('u1'), b[0]/EM/SS-PAD/EM, -b[1]/EM/SS+PAD/EM, adv))
gl.sort(key=lambda g: -g[0]); A = np.zeros((SIZE, SIZE), 'u1'); x = y = 0; rh = 0; y = 6      # 顶部留空白给招牌底板
for H, fi, c, W, s, ox, oy, adv in gl:
    if x+W > SIZE: x = 0; y += rh; rh = 0
    if y+H > SIZE: raise SystemExit('图集放不下')
    A[y:y+H, x:x+W] = s; rh = max(rh, H); out[fi]['g'][c] = [x, y, W, H, round(ox, 3), round(oy, 3), round(adv, 3)]; x += W
print(len(gl), '字形, 用到高度', y+rh); Image.fromarray(A).save(OW, quality=82, method=6); json.dump(dict(S=SIZE, em=EM, f=out), open(OJ, 'w'), ensure_ascii=False, separators=(',', ':'))
