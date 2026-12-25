#!/usr/bin/env python3
"""多机位拼图检查。先开 npx vite --port 8060 和 node daemon.mjs。
python3 shots.py 城市目录 out.png "时|x,z,高,看向x,看向z,高" "时|街名|起点0-1|视线米数(负为反向)|眼高|雨0/1" ...
坐标是世界米, 高是离地高。环境变量: W H 单张尺寸, Q=low|mid|high, C 每行几张, R=0 不重新载入页面, PORT。
一次 2-4 张, 约 30-60 秒。每次都要真的打开图看, 不能只看没有报错。"""
import sys, json, subprocess, os, tempfile
from PIL import Image
E = os.environ.get; W, H, C = int(E('W', 960)), int(E('H', 540)), int(E('C', 2)); city, out, vs = sys.argv[1], sys.argv[2], sys.argv[3:]
c = json.load(open(os.path.join(city, 'city.json'), encoding='utf8')); import math
ML, MB = 111320*math.cos(math.radians(c['lat0'])), 111132; ll = lambda x, z: f"{c['lon0']+x/ML:.7f},{c['lat0']-z/MB:.7f}"
def d(j): return json.loads(subprocess.run(['curl', '-s', '--noproxy', '*', '-m', '100', 'localhost:9333', '-d', json.dumps(j)], capture_output=True, text=True).stdout)
ST = """(([n,f,L,e,hr,rn])=>{const D=__dbg,w=D.world,R=w.roads.filter(r=>(w.names[r.n]||'')===n&&r.c<9).map(r=>{const p=[];for(let i=0;i<r.p.length;i+=2)p.push([r.p[i],r.p[i+1]]);return p});if(!R.length)return '没有这条街: '+n;const K=q=>q[0]+q[1]*.37,A=R.flat().sort((a,b)=>K(a)-K(b)),a=A[Math.floor(f*(A.length-1))];let b=a,bd=1e9;for(const q of A){const d=Math.abs(Math.hypot(q[0]-a[0],q[1]-a[1])-Math.abs(L));if((L>0)===(K(q)>K(a))&&d<bd){bd=d;b=q}}const l=q=>(w.meta.lon0+q[0]/w.meta.ml).toFixed(7)+','+(w.meta.lat0-q[1]/w.meta.mb).toFixed(7);D.env.rain=rn;D.env.set(hr);__view(l(a)+','+e+','+l(b)+','+Math.max(4,e));return [a,b].flat().map(Math.round)})(%s)"""
if E('R') != '0': print('载入', d({'open': f"http://localhost:{E('PORT', '8060')}/?cam={ll(0, 300)},150,{ll(0, 0)},5&q={E('Q', 'mid')}", 'w': W, 'h': H, 'wait': 45000}).get('log'))
ims = []; T = tempfile.mkdtemp()
for i, v in enumerate(vs):
    p = v.split('|')
    if ',' in p[1]: q = [float(x) for x in p[1].split(',')]; js = f"__dbg.env.rain={p[2] if len(p) > 2 else 0};__dbg.env.set({p[0]});__view('{ll(q[0], q[1])},{q[2]},{ll(q[3], q[4])},{q[5]}');1"
    else: js = ST % json.dumps([p[1], float(p[2]), float(p[3]), float(p[4]) if len(p) > 4 else 1.8, float(p[0]), float(p[5]) if len(p) > 5 else 0])
    r = d({'eval': js, 'wait': 25000}); f = f'{T}/{i}.png'; s = d({'shot': f}); print(v, (r.get('o') or [None])[0], '[ms, draw, tris]', s.get('st'), r.get('err', ''), r.get('log') or '', s.get('log') or ''); ims.append(Image.open(f).convert('RGB'))
o = Image.new('RGB', (W*min(C, len(ims)), H*-(-len(ims)//C)))
for i, m in enumerate(ims): o.paste(m, (i % C*W, i//C*H))
o.save(out)
