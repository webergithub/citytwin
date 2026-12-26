/* 几何写入器: 所有建筑/清真寺/地标共用同一种紧凑顶点格式, 同一个材质, 一块瓦片一次 draw call
 * position Int16×3 (2cm) | normal Int8×4 | aUV Int16×2 (2cm) | aP U8×4 kind,floors,seed,flags | aC U8×4 rgb,wallLen(0.25m)
 */
export const K = { WALL: 0, TILE: 1, FLAT: 2, STONE: 3, LEAD: 4, PLAIN: 5, GLASS: 6, METAL: 7, ASHLAR: 8, GOLD: 9, AWNING: 10, BYZ: 11, CLOTH: 12, ROAD: 13, BRICK: 14, SIGN: 15, SHOP: 16, GOODS: 17 };
export class Geo {
  constructor(cap = 20000, q = 50) { this.Q = q; this.or = 0; this.n = 0; this.ni = 0; this.cap = cap; this.alloc(cap); this.idx = new Uint32Array(cap * 2); this.k = 0; this.fl = 1; this.seed = 0; this.flags = 0; this.col = [200, 200, 200]; this.len = 0; this.vs = 1; }
  alloc(c) {
    const g = (T, n, o) => { const a = new T(c * n); if (o) a.set(o); return a; };
    this.pos = g(Int16Array, 4, this.pos); this.nor = g(Int8Array, 4, this.nor); this.uv = g(Int16Array, 2, this.uv); this.p = g(Uint8Array, 4, this.p); this.c = g(Uint8Array, 4, this.c); this.cap = c;
  }
  set(k, col, fl = 1, seed = 0, flags = 0, len = 0) { this.k = k; if (col) this.col = col; this.fl = fl; this.seed = seed; this.flags = flags; this.len = len; return this; }
  v(x, y, z, nx, ny, nz, u, w) {
    if (this.n >= this.cap) this.alloc(this.cap * 2);
    const Q = this.Q, i = this.n++, a = i * 4, b = i * 2;
    this.pos[a] = Math.max(-32767, Math.min(32767, Math.round(x * Q))); this.pos[a + 1] = Math.round(y * Q); this.pos[a + 2] = Math.max(-32767, Math.min(32767, Math.round(z * Q)));
    this.nor[a] = nx * 127; this.nor[a + 1] = ny * 127; this.nor[a + 2] = nz * 127;
    this.uv[b] = u * 50; this.uv[b + 1] = w * 50;
    this.p[a] = this.k; this.p[a + 1] = this.fl; this.p[a + 2] = this.seed; this.p[a + 3] = this.flags | this.or;
    this.c[a] = this.col[0]; this.c[a + 1] = this.col[1]; this.c[a + 2] = this.col[2]; this.c[a + 3] = Math.min(255, this.len * 4);
    return i;
  }
  t(a, b, c) { if (this.ni + 3 > this.idx.length) { const n = new Uint32Array(this.idx.length * 2); n.set(this.idx); this.idx = n; } this.idx[this.ni++] = a; this.idx[this.ni++] = b; this.idx[this.ni++] = c; }
  // 竖直墙: a->b (外法线在行进方向右侧, 见 bake 朝向约定)
  wall(ax, az, bx, bz, y0, y1, u0 = 0, vbase = y0, y1b = y1) {
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < .02) return;
    const nx = dz / L, nz = -dx / L;
    const vs = this.vs; const i = this.v(ax, y0, az, nx, 0, nz, u0, (y0 - vbase) * vs); this.v(bx, y0, bz, nx, 0, nz, u0 + L, (y0 - vbase) * vs);
    this.v(bx, y1b, bz, nx, 0, nz, u0 + L, (y1b - vbase) * vs); this.v(ax, y1, az, nx, 0, nz, u0, (y1 - vbase) * vs);
    this.t(i, i + 3, i + 2); this.t(i, i + 2, i + 1);
  }
  // 任意平面多边形 (扇形), 点 [x,y,z], 自动算法线; uv 取局部平面
  poly(pts, ud) {
    const [a, b, c] = pts; let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    let d = ud || [ux, uy, uz]; const dl = Math.hypot(...d) || 1; d = [d[0] / dl, d[1] / dl, d[2] / dl];
    const e = [ny * d[2] - nz * d[1], nz * d[0] - nx * d[2], nx * d[1] - ny * d[0]];
    const s = this.n; for (const p of pts) { const q = [p[0] - a[0], p[1] - a[1], p[2] - a[2]]; this.v(p[0], p[1], p[2], nx, ny, nz, q[0] * d[0] + q[1] * d[1] + q[2] * d[2], q[0] * e[0] + q[1] * e[1] + q[2] * e[2]); }
    for (let i = 1; i < pts.length - 1; i++) this.t(s, s + i, s + i + 1);
  }
  // 朝向盒: 中心 cx,cz, 半宽 hw(沿 a 方向) hd, a=[cos,sin]
  box(cx, cz, hw, hd, y0, y1, a = [1, 0], top = true, topK) {
    const P = (s, t) => [cx + a[0] * hw * s - a[1] * hd * t, cz + a[1] * hw * s + a[0] * hd * t];
    const c = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)];
    for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; this.len = Math.hypot(q[0] - p[0], q[1] - p[1]); this.wall(p[0], p[1], q[0], q[1], y0, y1); }
    if (top) { const k = this.k; if (topK !== undefined) this.k = topK; this.poly([[c[3][0], y1, c[3][1]], [c[2][0], y1, c[2][1]], [c[1][0], y1, c[1][1]], [c[0][0], y1, c[0][1]]]); this.k = k; }
    return c;
  }
  // 旋转体: prof [[r,y],...] 自下而上; seg 段数; a0..a1 弧段
  lathe(cx, cz, prof, seg = 16, smooth = true, a0 = 0, a1 = Math.PI * 2, flat = false) {
    const m = prof.length, full = a1 - a0 > 6.28; const nr = [];
    for (let j = 0; j < m; j++) { const p = prof[Math.max(0, j - 1)], q = prof[Math.min(m - 1, j + 1)]; const dr = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dr, dy) || 1; nr.push([dy / l, -dr / l]); }
    const R = Math.max(...prof.map((p) => p[0]));
    const ring = (j, n, w) => { const s = this.n; for (let i = 0; i <= seg; i++) { const th = a0 + (a1 - a0) * i / seg, c = Math.cos(th), sn = Math.sin(th); this.v(cx + c * prof[j][0], prof[j][1], cz + sn * prof[j][0], c * n[0], n[1], sn * n[0], (th - a0) * R, w); } return s; };
    let w = 0;
    if (smooth) { let prev = ring(0, nr[0], 0); for (let j = 1; j < m; j++) { w += Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]); const cur = ring(j, nr[j], w); for (let i = 0; i < seg; i++) { this.t(prev + i, cur + i, cur + i + 1); this.t(prev + i, cur + i + 1, prev + i + 1); } prev = cur; } }
    else for (let j = 1; j < m; j++) {
      const dr = prof[j][0] - prof[j - 1][0], dy = prof[j][1] - prof[j - 1][1], l = Math.hypot(dr, dy); if (l < 1e-3) continue; const n = [dy / l, -dr / l];
      const p = ring(j - 1, n, w); w += l; const c = ring(j, n, w); for (let i = 0; i < seg; i++) { this.t(p + i, c + i, c + i + 1); this.t(p + i, c + i + 1, p + i + 1); }
    }
  }
  dome(cx, cz, r, y, h = r * .95, seg = 24, a0, a1) { const p = []; const n = r > 6 ? 9 : 6; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI / 2; p.push([Math.max(r * Math.cos(t), .02), y + h * Math.sin(t)]); } this.lathe(cx, cz, p, seg, true, a0, a1); }
  // 沿线扁带 (桥面等), pts [x,y,z]
  strip(pts, w, k, thick = 0) {
    if (k !== undefined) this.k = k;
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]]; const d = (p, q) => { const l = Math.hypot(q[0] - p[0], q[2] - p[2]) || 1; return [-(q[2] - p[2]) / l, (q[0] - p[0]) / l]; };
      const n0 = i ? avg(d(pts[i - 1], a), d(a, b)) : d(a, b), n1 = i < pts.length - 2 ? avg(d(a, b), d(b, pts[i + 2])) : d(a, b); const h = w / 2;
      const al = [a[0] + n0[0] * h, a[1], a[2] + n0[1] * h], ar = [a[0] - n0[0] * h, a[1], a[2] - n0[1] * h], bl = [b[0] + n1[0] * h, b[1], b[2] + n1[1] * h], br = [b[0] - n1[0] * h, b[1], b[2] - n1[1] * h];
      this.poly([ar, al, bl, br]);
      if (thick) { const dn = (p) => [p[0], p[1] - thick, p[2]]; const kk = this.k; this.k = K.PLAIN; this.poly([dn(al), dn(bl), bl, al]); this.poly([dn(br), dn(ar), ar, br]); this.poly([dn(al), dn(ar), dn(br), dn(bl)]); this.k = kk; }
    }
  }
  out() { const n = this.n; return { pos: this.pos.slice(0, n * 4), nor: this.nor.slice(0, n * 4), uv: this.uv.slice(0, n * 2), p: this.p.slice(0, n * 4), c: this.c.slice(0, n * 4), idx: n < 65536 ? new Uint16Array(this.idx.subarray(0, this.ni)) : this.idx.slice(0, this.ni) }; }
}
const avg = (a, b) => { const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1, k = 1 / Math.max(.5, (x * a[0] + y * a[1]) / l); return [x / l * k, y / l * k]; };
export const transfer = (o) => [o.pos.buffer, o.nor.buffer, o.uv.buffer, o.p.buffer, o.c.buffer, o.idx.buffer];
export function hash(n) { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; }
/* 碰撞体抽取: 近竖直的三角形裁到离地 lo..hi 米, 投影成平面线段 [ax,az,bx,bz,y0,y1]* ; gh(x,z,y) = 该处脚下地面, NaN 表示不算 */
export function solids(g, gh, ox = 0, oz = 0, ranges = [[0, g.ni]], out = [], lo = .35, hi = 1.75) {
  const s = 1 / g.Q, P = g.pos, I = g.idx, M = new Map(); let A = [], B = [];
  const cut = (V, lim, up) => { const o = []; for (let i = 0; i < V.length; i++) { const p = V[i], q = V[(i + 1) % V.length], a = up ? lim - p[3] : p[3] - lim, b = up ? lim - q[3] : q[3] - lim; if (a >= 0) o.push(p); if (a > 0 && b < 0 || a < 0 && b > 0) { const t = a / (a - b); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t, p[3] + (q[3] - p[3]) * t]); } } return o; };
  for (const [i0, i1] of ranges) for (let i = i0; i < i1; i += 3) { const a = I[i] * 4, b = I[i + 1] * 4, c = I[i + 2] * 4; const ax = P[a] * s, ay = P[a + 1] * s, az = P[a + 2] * s, bx = P[b] * s, by = P[b + 1] * s, bz = P[b + 2] * s, cx = P[c] * s, cy = P[c + 1] * s, cz = P[c + 2] * s;
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < 1e-5 || Math.abs(ny) > .6 * l) continue;
    let V = [[ax, ay, az, 0], [bx, by, bz, 0], [cx, cy, cz, 0]], bad = false, any = NaN; for (const p of V) { const h = gh(p[0] + ox, p[2] + oz, p[1]); if (h !== h) bad = true; else any = h; p[3] = h; } if (any !== any) continue; for (const p of V) p[3] = p[1] - (p[3] === p[3] ? p[3] : any);
    if (Math.max(V[0][3], V[1][3], V[2][3]) < lo || Math.min(V[0][3], V[1][3], V[2][3]) > hi) continue; V = cut(cut(V, lo, false), hi, true); if (V.length < 2) continue; let bd = 0; A = V[0]; B = V[1]; let y0 = 1e9, y1 = -1e9; for (let p = 0; p < V.length; p++) { y0 = Math.min(y0, V[p][1]); y1 = Math.max(y1, V[p][1]); for (let q = p + 1; q < V.length; q++) { const d = (V[p][0] - V[q][0]) ** 2 + (V[p][2] - V[q][2]) ** 2; if (d > bd) { bd = d; A = V[p]; B = V[q]; } } } if (bd < 4e-4) continue;
    if (A[0] > B[0] || A[0] === B[0] && A[2] > B[2]) [A, B] = [B, A]; const k = `${Math.round(A[0] * 20)},${Math.round(A[2] * 20)},${Math.round(B[0] * 20)},${Math.round(B[2] * 20)}`, e = M.get(k); if (e) { e[4] = Math.min(e[4], y0); e[5] = Math.max(e[5], y1); } else M.set(k, [A[0] + ox, A[2] + oz, B[0] + ox, B[2] + oz, y0, y1]); }
  for (const e of M.values()) out.push(...e); return out;
}
