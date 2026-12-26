#!/usr/bin/env python3
"""橱窗与店内照片图集: python3 tools/bake_fronts.py PHOTO_DIR OUT_WEBP OUT_JSON
清单 tools/shopfronts.json 每层一条: src 文件 (在 PHOTO_DIR 里), 全景图给 view=[yaw,pitch,fov], 普通照片给 crop=[x0,y0,x1,y1](0..1),
w=照片横向对应的真实米数, d=离玻璃多深 (陈列 0.4~0.8, 店堂 2.5~4), y=照片底边离地高度, c=用于哪些店铺类别, wb=自动白平衡强度 (暖光房间设 0, 否则暗处发蓝), sat=饱和度, by/lic/url=出处。
只收 CC0 / 公有领域 / CC BY / CC BY-SA 的照片; 出处同时写进 OUT_JSON, 游戏说明与 README 引用它。"""
import sys, json, os, numpy as np
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None; W, H = 512, 384
P, OW, OJ = sys.argv[1:4]; L = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shopfronts.json')))
def view(a, yaw, pitch, fov, W, H):      # 等距柱状全景 -> 透视
    f = W/2/np.tan(np.radians(fov)/2); x, y = np.meshgrid(np.arange(W)-W/2+.5, np.arange(H)-H/2+.5); d = np.stack([x, -y, np.full_like(x, f)], -1); d /= np.linalg.norm(d, axis=-1, keepdims=True); p = np.radians(pitch)
    d = np.stack([d[..., 0], d[..., 1]*np.cos(p)+d[..., 2]*np.sin(p), -d[..., 1]*np.sin(p)+d[..., 2]*np.cos(p)], -1); u = ((np.arctan2(d[..., 0], d[..., 2])+np.radians(yaw))/(2*np.pi)+.5) % 1*a.shape[1]; v = (.5-np.arcsin(d[..., 1])/np.pi)*a.shape[0]
    return a[np.clip(v.astype(int), 0, a.shape[0]-1), u.astype(int) % a.shape[1]]
ims, meta, miss = [], [], []
for q in L:
    f = f"{P}/{q['src']}"
    if not os.path.exists(f): miss.append(q['src']); continue
    im = Image.open(f).convert('RGB')
    if 'view' in q: im = Image.fromarray(view(np.asarray(im), *q['view'], W*2, H*2)).resize((W, H), Image.LANCZOS)
    else:
        x0, y0, x1, y1 = q.get('crop', [0, 0, 1, 1]); w, h = im.size; im = ImageOps.fit(im.crop((int(x0*w), int(y0*h), int(x1*w), int(y1*h))), (W, H), Image.LANCZOS)
    a = np.asarray(im)/255.; m = np.percentile(a.mean(-1), 60); a = np.clip(a*np.clip(.46/m, .7, 1.5), 0, 1)   # 各张曝光拉到相近
    g = a.mean((0, 1)); a = np.clip(a*(1+(g.mean()/g-1)*q.get('wb', .35)), 0, 1); y = a.mean(-1, keepdims=True); a = np.clip(y+(a-y)*q.get('sat', 1), 0, 1); ims.append(Image.fromarray((a*255).astype('u1'))); meta.append({k: q[k] for k in ('w', 'd', 'y', 'c', 't', 'by', 'lic', 'url') if k in q})
A = Image.new('RGB', (W, H*len(ims)))
for i, im in enumerate(ims): A.paste(im, (0, i*H))
A.save(OW, quality=74, method=6); json.dump(meta, open(OJ, 'w'), ensure_ascii=False, separators=(',', ':')); print(len(ims), '层', os.path.getsize(OW)//1024, 'KB; 缺', miss)
