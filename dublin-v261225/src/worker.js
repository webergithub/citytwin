/* 后台线程: 建筑瓦片几何 + 地面材质栅格 */
import { RAIL } from './city/rail.js';
import earcut from 'three/src/extras/lib/earcut.js';
import { Geo, K, transfer, hash, solids } from './geo.js';
import { mosque } from './mosque.js';
import { LM } from './city/landmarks.js';
import { dress, frontQuad, frontDetail } from './fronts.js';
let D = null, G = null, TILE = 400;
let X0, Z0, NTX, TW, TH, core = null, mByTile = new Map(), cByTile = new Map();
const hAt = (x, z) => { const u = Math.min(Math.max((x - X0) / 10, 0), TW - 1.01), v = Math.min(Math.max((z - Z0) / 10, 0), TH - 1.01); const i = u | 0, j = v | 0, a = u - i, b = v - j, T = D.terrain, W = TW, o = j * W + i; return ((T[o] * (1 - a) + T[o + 1] * a) * (1 - b) + (T[o + W] * (1 - a) + T[o + W + 1] * a) * b) / 20; };
const tkey = (x, z) => ((z - Z0) / TILE | 0) * NTX + ((x - X0) / TILE | 0);
onmessage = (e) => {
  const m = e.data;
  if (m.t === 'init') { D = m; X0 = m.meta.bounds[0]; Z0 = m.meta.bounds[1]; NTX = m.meta.ntx; TILE = m.meta.tile; TW = (m.meta.bounds[2] - X0) / 10 + 1; TH = (m.meta.bounds[3] - Z0) / 10 + 1; core = m.meta.core || null;
    for (const q of m.mosques) { const k = tkey(q.x, q.z); (mByTile.get(k) || mByTile.set(k, []).get(k)).push(q); }
    for (const q of m.custom) if (q.tile !== false) { const k = tkey(q.x, q.z); (cByTile.get(k) || cByTile.set(k, []).get(k)).push(q); }
    if (m.ground) initGround(m.ground); return; }
  let r, tr;
  if (m.t === 'bld') { setRoads(m.rd); const g = buildTile(m.i, m.detail, m.rec[0], m.shops); r = g; tr = g.idx.length ? transfer(g) : []; }
  if (m.t === 'air') { setRoads(null); r = airTile(m.i, (f) => buildTile(m.i, f, m.rec[0], null)); tr = r ? [r.d.buffer] : []; }
  if (m.t === 'gnd') { r = rasterTile(m.x, m.z, m.size, m.px, m.rec); tr = [r.data.buffer]; }
  postMessage({ id: m.id, r }, tr);
};
/* ---------------- 建筑 ---------------- */
/* rec: {ti, n, b:ArrayBuffer} 单瓦片记录片段 */
function* records(rec) {
  if (!rec) return; const { ti, n } = rec, d = new DataView(rec.b); let o = 0;
  for (let k = 0; k < n; k++) {
    const b = { kind: d.getUint8(o), nr: d.getUint8(o + 1), fl: d.getUint8(o + 2), roof: d.getUint8(o + 3), h: d.getUint16(o + 4, true) / 10, minh: d.getUint16(o + 6, true) / 10, base: d.getInt16(o + 8, true) / 20, rh: d.getUint8(o + 10) / 4, rc: [d.getUint8(o + 11), d.getUint8(o + 12), d.getUint8(o + 13)], wc: [d.getUint8(o + 14), d.getUint8(o + 15), d.getUint8(o + 16)], cls: d.getUint8(o + 17), seed: d.getUint8(o + 18), slope: d.getUint8(o + 19), mat: d.getUint8(o + 20) }; o += 21;
    const ns = []; let tot = 0; for (let i = 0; i < b.nr; i++) { const c = d.getUint8(o++); ns.push(c); tot += c; }
    b.rings = ns.map((c) => { const r = []; for (let i = 0; i < c; i++) { r.push([d.getInt16(o, true) / 50, d.getInt16(o + 2, true) / 50]); o += 4; } return r; });
    b.flags = ns.map((c) => { const r = []; for (let i = 0; i < c; i++) r.push(d.getUint8(o++)); return r; });
    b.k = k; b.id = ti * 1000 + k; yield b;
  }
}
const hull = (P) => { const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const h = []; for (const q of p) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 1e-6) h.pop(); h.push(q); } const t = h.length + 1; for (let i = p.length - 2; i >= 0; i--) { while (h.length >= t && cr(h[h.length - 2], h[h.length - 1], p[i]) <= 1e-6) h.pop(); h.push(p[i]); } h.pop(); return h; };
const area2 = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
/* 凸多边形坡屋顶: 每条边一个坡面, 屋面 = 各坡面下包络 (等价直骨架) */
function hipRoof(g, P, y, slope, skip, wallK, wc, over = .4) {
  const n = P.length, E = []; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; E.push({ a, b, L, nx: -dz / L, nz: dx / L, c: 0, skip: skip[i] }); } // 内法线 (CCW)
  for (const e of E) e.c = e.nx * e.a[0] + e.nz * e.a[1] - (e.skip ? 0 : over);
  let O = P; // 外扩 (挑檐)
  { const q = []; for (let i = 0; i < n; i++) { const e = E[(i + n - 1) % n], f = E[i]; const det = e.nx * f.nz - e.nz * f.nx; if (Math.abs(det) < .05) q.push(P[i]); else q.push([(e.c * f.nz - f.c * e.nz) / det, (e.nx * f.c - f.nx * e.c) / det]); } O = q; }
  const dist = (e, p) => e.nx * p[0] + e.nz * p[1] - e.c; const yo = y - over * slope * .6;
  let ridge = y; const rk = g.col;
  E.forEach((e, i) => {
    if (e.skip) return; let poly = O.map((p) => p.slice());
    E.forEach((f, j) => { if (j === i || f.skip || !poly.length) return; const s = (p) => dist(f, p) - dist(e, p); const r = []; for (let k = 0; k < poly.length; k++) { const p = poly[k], q = poly[(k + 1) % poly.length], a = s(p), b = s(q); if (a >= -1e-6) r.push(p); if ((a > 1e-6 && b < -1e-6) || (a < -1e-6 && b > 1e-6)) { const t = a / (a - b); r.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } poly = r; });
    if (poly.length < 3) return;
    const pts = poly.map((p) => { const yy = yo + Math.max(0, dist(e, p)) * slope; ridge = Math.max(ridge, yy); return [p[0], yy, p[1]]; }).reverse(); // 朝上
    // 去重
    const u = pts.filter((p, k) => { const q = pts[(k + 1) % pts.length]; return Math.abs(p[0] - q[0]) + Math.abs(p[2] - q[2]) > .02; }); if (u.length < 3) return;
    g.set(K.TILE, rk, 1, g.seed); g.poly(u, [e.b[0] - e.a[0], 0, e.b[1] - e.a[1]]);
  });
  // 山墙补齐
  E.forEach((e) => { if (!e.skip) return; const hs = []; for (let k = 0; k <= 8; k++) { const p = [e.a[0] + (e.b[0] - e.a[0]) * k / 8, e.a[1] + (e.b[1] - e.a[1]) * k / 8]; let m = 1e9; for (const f of E) if (!f.skip) m = Math.min(m, dist(f, p)); hs.push([p, yo + Math.max(0, m) * slope]); }
    g.set(wallK, wc, 1, 0, 1); for (let k = 0; k < 8; k++) g.wall(...hs[k][0], ...hs[k + 1][0], y - .05, hs[k][1], 0, y, hs[k + 1][1]); });
  g.set(K.TILE, rk); return ridge;
}
/* 本栋的店面: 边序号 -> 门面列表; 高度按门口处地面算, 太陡或太矮的不做 */
function shopsOf(b, L, ox, oz) {
  const R = b.rings[0], fh = b.h / b.fl, M = new Map();
  for (const q of L) { const a = R[q.e], c = R[(q.e + 1) % R.length]; if (!a) continue; const l = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / l, (c[1] - a[1]) / l]; if (q.a + q.w > l + .05) q.w = Math.floor((l - q.a) * 4) / 4; if (q.w < 2.5) continue; const s = q.a + q.w / 2, gy = hAt(a[0] + u[0] * s + u[1] * 1.2 + ox, a[1] + u[1] * s - u[0] * 1.2 + oz), dy = gy - b.base; if (dy > 1.9 || dy < -2.4) continue;
    let hs = Math.min(5, Math.max(2.95, b.base + (fh > 5.3 ? 4.3 : fh * .97) - gy)); hs = Math.round(Math.min(hs, b.base + b.h - .06 - gy) * 40) / 40; if (hs < 2.5) continue; q.yg = gy; q.hs = hs; (M.get(q.e) || M.set(q.e, []).get(q.e)).push(dress(q)); }
  for (const v of M.values()) v.sort((x, y) => x.a - y.a); return M.size ? M : null;
}
function buildTile(ti, detail, rec, shops) {
  const byB = new Map(); for (const q of shops || []) (byB.get(q.b) || byB.set(q.b, []).get(q.b)).push(q);
  const g = new Geo(detail ? 30000 : 16000), late = []; g.sp = []; /* late: 小体块放在索引末尾, 远处用 drawRange 跳过 */ const ox = X0 + (ti % NTX + .5) * TILE, oz = Z0 + ((ti / NTX | 0) + .5) * TILE;
  const all = [...records(rec)].filter((b) => { const p = b.rings[0][0]; return !D.skip.some((s) => Math.hypot(p[0] + ox - s[0], p[1] + oz - s[1]) < s[2] + 6); }); for (const b of all) if (b.minh > 0) { // 悬空部件: 下方无支撑则落地
    let x = 0, z = 0; for (const p of b.rings[0]) { x += p[0]; z += p[1]; } x /= b.rings[0].length; z /= b.rings[0].length; if (!all.some((o) => o !== b && o.minh < b.minh && o.h >= b.minh - 1.2 && inside(o.rings[0], x, z))) b.minh = 0; else if (b.kind === 1) { let s = 0; for (const o of all) if (o !== b && o.minh < b.minh - .5 && inside(o.rings[0], x, z)) s = Math.max(s, Math.min(o.h - (o.roof ? o.rh : 0), b.minh)); if (s < b.minh) b.minh = Math.max(0, s - .3); } } // 与下方支撑之间的空隙补上
  for (const b of all) {
    const R = b.rings[0], y0 = b.base, top = y0 + b.h, rnd = (k) => hash(b.id * 31 + k); const old = b.cls === 14 || b.cls === 9 || b.mat === 2 && b.fl < 9; const p0 = b.rings[0][0]; b.geo = b.kind === 0 && !old && b.mat !== 3 && b.cls < 9 && b.cls !== 7 && b.fl > 2 && b.fl < 6 && core !== null && inside(core, p0[0] + ox, p0[1] + oz) && (b.mat === 1 || rnd(5) < .6); // 老城排屋 (乔治亚式)
   
    g.or = b.cls === 12 && b.kind === 1 ? 128 : 0; const kind = b.kind === 1 ? (b.h > 30 && b.rings[0].length > 7 ? K.ASHLAR : K.STONE) : old ? K.STONE : b.mat === 3 || b.fl > 13 ? K.GLASS : b.mat === 1 ? K.BRICK : K.WALL; b.par = b.geo && (b.roof === 1 || b.roof === 2) ? .8 + rnd(6) * .5 : 0;
    b.sh = byB.has(b.k) && b.kind === 0 ? shopsOf(b, byB.get(b.k), ox, oz) : null; const isTiled = b.roof === 1 || b.roof === 2; let parapet = 0; const VS = b.kind === 0 && !old ? 3.2 * b.fl / b.h : 1;
    if (!detail) {
      const bottom = b.minh > 0 ? y0 + b.minh : y0 - 1.6; let wtop = top;
      if (b.kind === 0 && !isTiled && b.cls < 10) { parapet = .5 + rnd(1) * .7; wtop = top + parapet; }
      if (b.kind === 1 && b.roof) wtop = top - b.rh;
      b.rings.forEach((r, ri) => { let u = 0; for (let i = 0; i < r.length; i++) { const a = r[i], c = r[(i + 1) % r.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); let f = b.flags[ri][i]; if (b.geo) f |= 16; if (parapet) f |= 32; const wt = b.par && (f & 2) && !ri ? wtop + b.par : wtop; g.vs = VS; g.set(kind, b.wc, b.kind === 1 ? Math.max(1, Math.round((wtop - bottom) / 5)) : b.fl, b.seed, f, L); const sh = b.sh && !ri && b.sh.get(i); if (!sh) g.wall(...a, ...c, bottom, wt, 0, y0); else { // 有店面: 把墙切开, 首层换成店面
          const ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, P = (s, d) => [a[0] + ux * s + uz * d, a[1] + uz * s - ux * d], fhh = b.h / b.fl, W = (s0, s1, lo, hi, ff = f) => { if (s1 - s0 < .03 || hi - lo < .02) return; g.vs = VS; g.set(kind, b.wc, b.fl, b.seed, ff, L); g.wall(...P(s0, 0), ...P(s1, 0), lo, hi, s0, y0); }; let cur = 0;
          for (const q of sh) { W(cur, q.a, bottom, wt); const yt = q.yg + q.hs, yb = y0 + fhh * .985; if (yb - yt > .3) { W(q.a, q.a + q.w, yt, Math.min(yb, wt), f | 1); if (b.fl > 1 || parapet) W(q.a, q.a + q.w, yb, wt); } else W(q.a, q.a + q.w, yt, wt); frontQuad(g, q, P); cur = q.a + q.w; } W(cur, L, bottom, wt); g.vs = VS; }
        if (wt > wtop) { const nx = (c[1] - a[1]) / L, nz = -(c[0] - a[0]) / L; g.set(K.PLAIN, [186, 180, 168]); g.box((a[0] + c[0]) / 2 - nx * .1, (a[1] + c[1]) / 2 - nz * .1, L / 2, .2, wt, wt + .12, [(c[0] - a[0]) / L, (c[1] - a[1]) / L]); } u += L; } }); g.vs = 1;
      if (b.minh > 0) flat(g, b.rings, bottom, K.PLAIN, b.wc, true);
      // 屋顶
      g.seed = b.seed;
      if (b.roof === 3 || b.roof === 5 || b.roof === 4) shapedRoof(g, b, wtop);
      else if (isTiled) {
        let P = R, fl = b.flags[0]; const A = area2(R), H = hull(R), hA = area2(H); let conv = Math.abs(hA - A) < .02 * hA; if (!conv) { P = H; fl = H.map(() => 0); } else if (H.length !== R.length) { P = H; fl = H.map((p, i) => { const q = H[(i + 1) % H.length]; const k = R.findIndex((s) => s === p), k2 = R.findIndex((s) => s === q); return k >= 0 && k2 === (k + 1) % R.length ? b.flags[0][k] : 0; }); }
        const n = P.length, skip = P.map(() => false); const LL = P.map((p, i) => Math.hypot(P[(i + 1) % n][0] - p[0], P[(i + 1) % n][1] - p[1]));
        if (n === 4) { const pr = [0, 1].filter((i) => (fl[i] & 1) && (fl[i + 2] & 1)); const one = [0, 1, 2, 3].filter((i) => fl[i] & 1); let k = pr.length === 1 ? pr[0] : one.length === 1 ? one[0] : b.roof === 2 ? (LL[0] + LL[2] < LL[1] + LL[3] ? 0 : 1) : -1; if (k >= 0) { skip[k] = true; if (pr.length === 1 || b.roof === 2) skip[(k + 2) % 4] = true; } }
        b.gab = P.map((p, i) => skip[i] ? [p, P[(i + 1) % n], LL[i]] : null).filter(Boolean);
        g.set(K.TILE, b.rc, 1, b.seed); const sl = b.kind === 1 ? Math.min(2, b.rh / Math.max(1, Math.min(...LL.filter((l) => l > 1)) / 2)) : b.cls === 9 ? 1.05 : A > 900 ? .3 : A > 380 ? .42 : b.geo ? .5 + rnd(2) * .12 : .6 + rnd(2) * .16, cap = b.kind === 1 || b.cls === 9 ? 9 : 9.6 / Math.max(4, A / Math.max(...LL)); b.ridge = hipRoof(g, P, b.kind === 1 ? wtop : top, Math.min(sl, cap), skip, kind, b.wc, b.geo ? .04 : A < 40 ? .16 : .34);
      } else flat(g, b.rings, (b.kind === 1 && b.roof ? wtop : top) - (parapet ? .1 : 0), b.cls === 11 ? K.METAL : K.FLAT, b.rc);
      if (b.kind === 0 && b.cls < 10) { const sd = g.seed, or = g.or, f = () => { g.seed = sd; g.or = or; g.vs = VS; massing(g, b, rnd, y0, top, kind); g.vs = 1; }; if (b.cls === 9) f(); else late.push(f); }
    } else if (b.kind === 0 && b.cls < 10) { details(g, b, rnd, y0, top, isTiled, ox, oz); if (b.cls === 9 || isTiled && !b.geo && b.fl === 2) (g.bay ||= []).push((q) => { q.seed = b.seed; q.vs = 1; massing(q, b, rnd, y0, top, kind); }); }
  }
  const m0 = g.ni; if (!detail) {
    g.or = 128; g.vs = 1; for (const m of mByTile.get(ti) || []) mosque(g, m, ox, oz, hAt);
    for (const c of cByTile.get(ti) || []) { g.or = c.o && c.o.lit === false ? 0 : 128; LM[c.k](g, c.x - ox, c.z - oz, c.o && c.o.y !== undefined ? c.o.y : hAt(c.x, c.z), c.o || {}, (x, z) => hAt(x + ox, z + oz)); }
  }
  const split = g.ni; for (const f of late) f(); const o = g.out(); o.split = split; if (g.rf) { for (let i = 0; i < g.rf.length; i += 8) { g.rf[i] += ox; g.rf[i + 1] += oz; } o.rf = new Float32Array(g.rf); }
  /* 挡人的线段: 地标取本体 (矮于 .85 m 的台阶不算), 近景取石阶/铁栏/货架与凸窗门廊 */
  if (detail) { const q = [], b = new Geo(4000); b.or = 0; for (const f of g.bay || []) f(b); solids(g, hAt, ox, oz, [[0, g.ni]], q); if (b.ni) solids(b, hAt, ox, oz, [[0, b.ni]], q); o.sol = new Float32Array(q); o.pf = new Float32Array(g.pf || []); } else if (split > m0) { const q = solids(g, hAt, ox, oz, [[m0, split]]), k = []; for (let i = 0; i < q.length; i += 6) if (q[i + 5] - Math.min(hAt(q[i], q[i + 1]), hAt(q[i + 2], q[i + 3])) > .85) k.push(q[i], q[i + 1], q[i + 2], q[i + 3], q[i + 4], q[i + 5]); o.sol = new Float32Array(k); } if (g.sp.length) o.spill = new Float32Array(g.sp); return o;
}
function flat(g, rings, y, k, col, down) {
  const v = [], hs = []; rings.forEach((r, i) => { if (i) hs.push(v.length / 2); for (const p of r) v.push(p[0], p[1]); }); const t = earcut(v, hs); g.set(k, col, 1, g.seed); const s = g.n; const ny = down ? -1 : 1; for (let i = 0; i < v.length; i += 2) g.v(v[i], y, v[i + 1], 0, ny, 0, v[i], v[i + 1]);
  for (let i = 0; i < t.length; i += 3) { const A = [v[t[i] * 2], v[t[i] * 2 + 1]], B = [v[t[i + 1] * 2], v[t[i + 1] * 2 + 1]], C = [v[t[i + 2] * 2], v[t[i + 2] * 2 + 1]]; const cw = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) < 0; if (cw !== !!down) g.t(s + t[i], s + t[i + 1], s + t[i + 2]); else g.t(s + t[i], s + t[i + 2], s + t[i + 1]); }
}
function shapedRoof(g, b, y) {
  const R = b.rings[0]; let cx = 0, cz = 0; for (const p of R) { cx += p[0]; cz += p[1]; } cx /= R.length; cz /= R.length; const lead = b.rc; const rh = Math.max(b.rh, .5);
  const N = b.roof === 4 ? 1 : 8; const prof = []; for (let k = 0; k <= N; k++) { const t = k / N * Math.PI / 2; prof.push(b.roof === 4 ? [1 - k, k] : b.roof === 5 ? [Math.cos(t) * (1 + .25 * Math.sin(2 * t)), Math.sin(t)] : [Math.cos(t), Math.sin(t)]); }
  const round = R.length > 6; const K1 = round || b.roof !== 4 ? K.LEAD : K.TILE; const n = R.length;
  if (b.roof === 4) { for (let i = 0; i < n; i++) { const a = R[i], c = R[(i + 1) % n]; g.set(b.cls === 12 ? K.LEAD : K1, lead); g.poly([[c[0], y, c[1]], [a[0], y, a[1]], [cx, y + rh, cz]]); } return; }
  g.set(K1, lead); let prev = null; const ar = Math.sqrt(Math.abs(area2(R)) / Math.PI);
  for (let k = 0; k <= N; k++) { const [r, h] = prof[k], t = k / N * Math.PI / 2; const s = g.n; for (let i = 0; i <= n; i++) { const p = R[i % n], dx = p[0] - cx, dz = p[1] - cz, l = Math.hypot(dx, dz) || 1; g.v(cx + dx * Math.max(r, .003), y + rh * h, cz + dz * Math.max(r, .003), dx / l * Math.cos(t), Math.sin(t), dz / l * Math.cos(t), i / n * ar * 6.28, h * rh * 1.3); } if (prev !== null) for (let i = 0; i < n; i++) { g.t(prev + i, s + i + 1, s + i); g.t(prev + i, prev + i + 1, s + i + 1); } prev = s; }
}
/* 影响轮廓的体块: 山墙烟囱、郊区凸窗、教堂尖塔、屋顶机房 */
/* 屋顶上的实体 (机房、设备): 记给碰撞用 [x,z,ux,uz,hw,hd,y0,y1]* */
const onRoof = (g, x, z, hw, hd, y0, y1, a) => (g.rf ||= []).push(x, z, a[0], a[1], hw, hd, y0, y1);
function massing(g, b, rnd, y0, top, kind) {
  const R = b.rings[0], n = R.length, fh = b.h / b.fl, tiled = b.roof === 1 || b.roof === 2; const vs = g.vs;
  if (b.cls === 9) { // 教堂: 一端立方塔 + 八角尖顶
    const A = Math.abs(area2(R)); if (A > 240 && b.minh === 0 && rnd(40) < .7) { const [cx, cz, ax] = mid(R); let l = 0; for (const p of R) l = Math.max(l, (p[0] - cx) * ax[0] + (p[1] - cz) * ax[1]); const s = Math.min(4.2, 1.6 + Math.sqrt(A) * .07), q = [cx + ax[0] * (l - s * .4), cz + ax[1] * (l - s * .4)], th = top + 5 + rnd(41) * 8; g.vs = 1; g.set(K.STONE, b.wc, Math.max(2, Math.round((th - y0) / 4.6)), b.seed, 8, s * 2); g.box(...q, s, s, y0 - 1.5, th, ax, true, K.PLAIN); g.set(K.PLAIN, b.wc.map((v) => v * 1.05)); g.box(...q, s + .25, s + .25, th - .5, th, ax); for (const e of [-1, 1]) for (const f of [-1, 1]) { const w = [q[0] + ax[0] * e * s * .9 - ax[1] * f * s * .9, q[1] + ax[1] * e * s * .9 + ax[0] * f * s * .9]; g.lathe(...w, [[.4, th], [.4, th + 1.3], [.02, th + 3]], 4, false); } if (rnd(42) < .7) { g.set(rnd(43) < .5 ? K.TILE : K.ASHLAR, rnd(43) < .5 ? [92, 96, 104] : b.wc); g.lathe(...q, [[s * .86, th], [.05, th + s * (3.6 + rnd(44) * 2)]], 8, false, .3927 + Math.atan2(ax[1], ax[0]), 6.6759 + Math.atan2(ax[1], ax[0])); } g.vs = vs; } return; }
  // 山墙烟囱: 沿共墙/山墙的砖砌长垛
  if (tiled && b.fl > 1 && b.gab) for (const [i, [a, c, L]] of b.gab.entries()) { if (L < 4 || rnd(24 + i) > (b.geo ? .85 : .62)) continue; const u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], s = b.geo ? (rnd(26 + i) < .5 ? .3 : .7) : .5, hw = b.geo ? 1.0 + rnd(27 + i) * .5 : .62, d = .3, x = a[0] + u[0] * L * s - u[1] * d, z = a[1] + u[1] * L * s + u[0] * d, h = b.ridge + (b.geo ? 1.3 : .9), wc = b.mat === 1 ? b.wc : [150, 96, 78]; g.vs = 1; g.set(K.BRICK, wc, 1, b.seed, 1, 0); g.box(x, z, hw, .36, top - .2, h, u, true, K.PLAIN); g.set(K.PLAIN, [168, 158, 142]); g.box(x, z, hw + .08, .44, h - .1, h + .06, u); g.set(K.PLAIN, [176, 104, 74]); const m = b.geo ? 4 : 2; for (let k = 0; k < m; k++) { const o = (k - (m - 1) / 2) * (hw * 1.7 / m); g.box(x + u[0] * o, z + u[1] * o, .12, .12, h, h + .55, u); } g.vs = vs; }
  // 郊区两层住宅: 首层 (或两层) 凸窗 / 门廊
  if (tiled && !b.geo && b.fl === 2 && b.cls < 3 && rnd(20) < .55) for (let i = 0; i < n; i++) {
    const f = b.flags[0][i]; if (!(f & 2) || f & 1) continue; const a = R[i], c = R[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 5 || L > 16) continue; const u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], nx = u[1], nz = -u[0], dep = .75, w = Math.min(2.5, L * .42), two = rnd(22) < .35, yt = y0 + (two ? b.h - .1 : fh * .96), m = L * (rnd(21) < .5 ? .3 : .7), P = (s, d) => [a[0] + u[0] * (m + s) + nx * d, a[1] + u[1] * (m + s) + nz * d], p = [P(-w / 2, 0), P(-w * .32, dep), P(w * .32, dep), P(w / 2, 0)];
    for (let k = 0; k < 3; k++) { const l = Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]); g.set(kind, b.wc, two ? 2 : 1, b.seed, k === 1 ? 64 : 65, l); g.wall(...p[k], ...p[k + 1], y0 - 1, yt, 0, y0); }
    const q = p.map((e, k) => [e[0] + nx * (k % 3 ? .15 : 0), yt - .02, e[1] + nz * (k % 3 ? .15 : 0)]), t = [P(w / 2, 0), P(-w / 2, 0)].map((e) => [e[0], yt + .55, e[1]]); g.set(K.TILE, b.rc, 1, b.seed); g.poly([q[1], q[2], t[0], t[1]].reverse()); g.poly([q[0], q[1], t[1]].reverse()); g.poly([q[2], q[3], t[0]].reverse());
    break; }
  if (!tiled && b.fl > 3 && Math.abs(area2(R)) > 160) { const [cx, cz, a] = mid(R); if (inside(R, cx, cz)) { g.vs = 1; const h = 2.2 + rnd(31) * 1.6, w = 2 + rnd(32) * 4; g.set(rnd(33) < .6 ? K.METAL : K.PLAIN, rnd(33) < .6 ? [150, 156, 160] : b.wc, 1, 210); g.box(cx, cz, w, 1.8 + rnd(34) * 2, top - .2, top + h, a, true, K.FLAT); onRoof(g, cx, cz, w, 1.8 + rnd(34) * 2, top - .2, top + h, a); g.vs = vs; } }
}
const mid = (R) => { let x = 0, z = 0; for (const p of R) { x += p[0]; z += p[1]; } let bl = 0, a = [1, 0]; for (let i = 0; i < R.length; i++) { const p = R[i], q = R[(i + 1) % R.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > bl) { bl = l; a = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; } } return [x / R.length, z / R.length, a]; };
const inside = (R, x, z) => { let c = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const a = R[i], b = R[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
/* 近景细节: 乔治亚门前石阶与铁栏、店面雨棚与悬挂招牌、公寓阳台、屋顶设备、门廊 */
function rail(g, a, c, y, h = 1.05, col = [22, 24, 26]) { g.set(K.METAL, col, 1, 200); g.wall(...a, ...c, y, y + h); }
/* 本瓦片的路中线, 25 m 格; onRoad: 点离任一路中线不到 m 米 */
let RD = null; const rk = (x, z) => Math.floor(x / 25) * 8192 + Math.floor(z / 25);
function setRoads(a) { RD = null; if (!a) return; RD = new Map(); for (let i = 0; i < a.length; i += 4) { const s = [a[i], a[i + 1], a[i + 2], a[i + 3]]; for (let u = Math.floor((Math.min(s[0], s[2]) - 2) / 25); u <= Math.floor((Math.max(s[0], s[2]) + 2) / 25); u++) for (let v = Math.floor((Math.min(s[1], s[3]) - 2) / 25); v <= Math.floor((Math.max(s[1], s[3]) + 2) / 25); v++) { const k = u * 8192 + v; (RD.get(k) || RD.set(k, []).get(k)).push(s); } } }
const onRoad = (x, z, m) => { if (RD) for (const [ax, az, bx, bz] of RD.get(rk(x, z)) || []) { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(ax + dx * t - x, az + dz * t - z) < m) return true; } return false; };
function details(g, b, rnd, y0, top, tiled, ox, oz) {
  const R = b.rings[0], n = R.length, fh = b.h / b.fl; const [cx, cz, ax] = mid(R);
  for (let i = 0; i < n; i++) {
    const f = b.flags[0][i]; if (f & 1) continue; const a = R[i], c = R[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 3) continue; const u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], nx = u[1], nz = -u[0]; const P = (s, d) => [a[0] + u[0] * s + nx * d, a[1] + u[1] * s + nz * d]; const r = (k) => rnd(40 + i * 17 + k); const w0 = P(L / 2, 1), gy = hAt(w0[0] + ox, w0[1] + oz), lvl = Math.abs(gy - y0) < 1.3;
    const sh = b.sh && b.sh.get(i); if (sh) for (const q of sh) { q.lane = [.4, .5, .6, .8, .2].some((t) => { const w = P(q.a + q.w * t, 1); return onRoad(w[0] + ox, w[1] + oz, 1.3); }); frontDetail(g, q, P, u, [nx, nz]);
      if (q.S !== 5) for (const [s, U] of [[q.a - .9, 0], [q.a + q.w * .5, .5], [q.a + q.w + .9, 1]]) for (const [d, V] of [[.1, 0], [2.2, .5], [4.6, 1]]) { const w = P(s, d); g.sp.push(w[0], hAt(w[0] + ox, w[1] + oz) + .1, w[1], U, V); } }   // 夜里橱窗漏到人行道上的光
    else if (b.geo && (f & 2) && L > 4.4 && lvl) { // 门前石阶 + 地下室采光井铁栏
      const nb = Math.max(1, Math.floor((L - .3) / 2.45)), bw = L / nb, per = Math.max(3, Math.floor(7.6 / bw + .5)), D = 1.75, y = Math.min(gy, y0) - .05, ir = r(1) < .85 && !(() => { for (let s = .3; s < L; s += .6) { const w = P(s, 1.4); if (onRoad(w[0] + ox, w[1] + oz, 1.05)) return true; } return false; })(); /* 窄巷里不设铁栏 */ let s0 = .05; /* 每个门牌一扇门, 与着色器里的 per 一致 */
      for (let q = 0; q < nb; q += per) { if (q && q + 1.5 >= nb) break; const dx = (q + .5) * bw; g.set(K.PLAIN, [176, 172, 164]); g.box(...P(dx, .6), .85, .6, y0 - .8, y0 + .03, u); g.box(...P(dx, 1.35), .85, .18, y0 - .8, y0 - .14, u); for (const [d, h, t] of [[.6, .6, .03], [1.35, .18, -.14]]) { const w = P(dx, d); (g.pf ||= []).push(w[0] + ox, w[1] + oz, u[0], u[1], .85, h, y0 + t); } if (!ir) continue; for (const e of [dx - .82, dx + .82]) rail(g, P(e, .05), P(e, D), y, 1.2); if (dx - .82 - s0 > .4) rail(g, P(s0, D), P(dx - .82, D), y, 1.2); s0 = dx + .82; }
      if (ir) { if (L - .05 - s0 > .4) rail(g, P(s0, D), P(L - .05, D), y, 1.2); rail(g, P(L - .05, .05), P(L - .05, D), y, 1.2); } }
    else if (!b.geo && b.fl > 3 && b.cls < 3 && r(2) < .7 && !(f & 8)) { // 公寓阳台: 玻璃/金属栏板
      const m = Math.max(1, Math.round(L / (5.5 + rnd(41) * 3))), w = L / m; if (L > 5) for (let k = 0; k < m; k++) if (hash(b.id + k * 5 + i) < .7) for (let q = 1; q < Math.min(b.fl, 12); q++) { const y = y0 + q * fh, hw = Math.min(w * .32, 1.7); g.set(K.PLAIN, [190, 190, 188]); g.box(...P((k + .5) * w, .65), hw, .65, y - .16, y, u); const q0 = P((k + .5) * w - hw, .02), q1 = P((k + .5) * w - hw, 1.28), q2 = P((k + .5) * w + hw, 1.28), q3 = P((k + .5) * w + hw, .02); g.set(K.METAL, [120, 126, 130], 1, 200); for (const [s, t] of [[q0, q1], [q1, q2], [q2, q3]]) g.wall(...s, ...t, y, y + 1.05); } }
    else if (tiled && b.fl === 2 && b.cls < 3 && (f & 2) && L > 5 && r(3) < .5 && lvl) { const s = L * (rnd(21) < .5 ? .76 : .24), y = y0 + 2.5; g.set(K.TILE, b.rc, 1, b.seed); const p = [P(s - .95, 0), P(s + .95, 0), P(s + .95, .95), P(s - .95, .95)]; g.poly([[p[0][0], y + .5, p[0][1]], [p[1][0], y + .5, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]]].reverse()); g.set(K.PLAIN, [232, 230, 224]); for (const e of [-.85, .85]) g.box(...P(s + e, .85), .06, .06, y0 - .3, y, u); }
  }
  const put = (k) => { for (let t = 0; t < 6; t++) { const p = R[Math.floor(rnd(k + t) * n)], s = .25 + rnd(k + 9 + t) * .45, x = cx + (p[0] - cx) * s, z = cz + (p[1] - cz) * s; if (inside(R, x, z)) return [x, z]; } return null; };
  if (!tiled && b.fl > 2) { const A = Math.abs(area2(R)), m = Math.min(9, Math.floor(A / 130) + (rnd(60) < .5 ? 1 : 0)); for (let k = 0; k < m; k++) { const p = put(80 + k * 11); if (!p) continue; const s = rnd(200 + k); g.set(K.METAL, s < .5 ? [176, 180, 182] : [120, 126, 130], 1, 210); g.box(...p, .6 + s, .5 + rnd(210 + k) * .5, top, top + .7 + rnd(220 + k) * .9, ax); onRoof(g, ...p, .6 + s, .5 + rnd(210 + k) * .5, top - .2, top + .7 + rnd(220 + k) * .9, ax); if (s > .8) { g.set(K.METAL, [150, 154, 158]); g.lathe(...p, [[.3, top], [.3, top + 2.2], [.42, top + 2.3], [.02, top + 2.6]], 8, false); } } }
}
/* 直升机用的高度图: 一块瓦片里画出来的全部建筑/地标 (含烟囱、女儿墙、屋顶设备、塔尖) 的最高点, 1 m 一格, 单位 5 cm */
function airTile(ti, build) {
  const L = [build(false), build(true)].filter((o) => o.idx.length); let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const o of L) for (let i = 0; i < o.pos.length; i += 4) { const x = o.pos[i], z = o.pos[i + 2]; if (x < a) a = x; if (x > c) c = x; if (z < b) b = z; if (z > e) e = z; } if (c < a) return null;
  const x0 = Math.floor(a / 50), z0 = Math.floor(b / 50), w = Math.floor(c / 50) - x0 + 1, h = Math.floor(e / 50) - z0 + 1, H = new Int16Array(w * h).fill(-32768), put = (x, y, z) => { const k = (Math.floor(z) - z0) * w + Math.floor(x) - x0, v = Math.round(y * 20); if (v > H[k]) H[k] = v; };
  for (const { pos: P, idx: I } of L) for (let t = 0; t < I.length; t += 3) { const V = [0, 1, 2].map((q) => { const i = I[t + q] * 4; return [P[i] / 50, P[i + 1] / 50, P[i + 2] / 50]; }), [A, B, C] = V;
    for (let q = 0; q < 3; q++) { const u = V[q], v = V[(q + 1) % 3], n = Math.ceil(Math.max(Math.abs(u[0] - v[0]), Math.abs(u[2] - v[2])) * 2) || 1; for (let i = 0; i <= n; i++) { const f = i / n; put(u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f, u[2] + (v[2] - u[2]) * f); } }
    const D = (B[2] - C[2]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[2] - C[2]); if (Math.abs(D) < .3) continue; for (let j = Math.floor(Math.min(A[2], B[2], C[2])); j <= Math.max(A[2], B[2], C[2]); j++) for (let i = Math.floor(Math.min(A[0], B[0], C[0])); i <= Math.max(A[0], B[0], C[0]); i++) { const x = i + .5, z = j + .5, p = ((B[2] - C[2]) * (x - C[0]) + (C[0] - B[0]) * (z - C[2])) / D, q = ((C[2] - A[2]) * (x - C[0]) + (A[0] - C[0]) * (z - C[2])) / D; if (p >= 0 && q >= 0 && p + q <= 1) put(x, p * A[1] + q * B[1] + (1 - p - q) * C[1], z); } }
  return { x0: x0 + X0 + (ti % NTX + .5) * TILE, z0: z0 + Z0 + ((ti / NTX | 0) + .5) * TILE, w, h, d: H };
}
/* ---------------- 地面栅格 ----------------
 * RGB 三位编码 8 种地表(线性插值=混合权重): 000 庭院土/水泥  R 沥青  G 石块路  B 草地  RG 人行道石板  GB 砂土  RB 运动场  RGB 白漆
 * A = 环境光遮蔽 (建筑根部/路缘) */
const C = { yard: '#000', asph: '#f00', sett: '#0f0', grass: '#00f', walk: '#ff0', dirt: '#0ff', court: '#f0f', paint: '#fff' };
const AC = { 1: C.grass, 2: C.grass, 3: C.grass, 4: C.court, 5: C.dirt, 6: C.walk, 7: C.dirt, 8: C.dirt, 9: C.asph };
let gi = null, GNX = 0, GNZ = 0;
function initGround(d) {
  const CELL = 200, NX = GNX = Math.ceil((D.meta.bounds[2] - X0) / 200), NZ = GNZ = Math.ceil((D.meta.bounds[3] - Z0) / 200); const mk = () => Array.from({ length: NX * NZ }, () => []); gi = { roads: mk(), areas: mk(), rails: mk(), ponds: mk(), CELL, NX };
  const dec = (a) => { const o = new Float32Array(a.length); let x = 0, z = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; z += a[i + 1]; o[i] = x / 10; o[i + 1] = z / 10; } return o; };
  const add = (L, f, p, pad) => { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); e = Math.max(e, p[i + 1]); } const i0 = Math.max(0, Math.floor((a - pad - X0) / CELL)), i1 = Math.min(NX - 1, Math.floor((c + pad - X0) / CELL)), j0 = Math.max(0, Math.floor((b - pad - Z0) / CELL)), j1 = Math.min(NZ - 1, Math.floor((e + pad - Z0) / CELL)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) L[j * NX + i].push(f); };
  G = { roads: d.roads.map((r, i) => ({ i, c: r[0], w: r[1] / 10, f: r[2], p: dec(r[4]) })), areas: d.areas.map((a, i) => ({ i, c: a[0], r: a.slice(1).map(dec) })), rails: d.rails.map((r, i) => ({ i, c: r[0], b: r[1], nm: typeof r[2] === 'string' ? r[2] : d.names[r[2]] || '', p: dec(r[3]) })), ponds: d.ponds.map((p, i) => ({ i, r: p.map(dec) })) };
  for (const r of G.roads) add(gi.roads, r, r.p, r.w / 2 + 4); for (const a of G.areas) add(gi.areas, a, a.r[0], 1); for (const r of G.rails) add(gi.rails, r, r.p, 4); for (const r of G.ponds) add(gi.ponds, r, r.r[0], 2);
}
let cv, cx2, cva, cxa;
/* 大球场 (足球 / 盖尔运动 / 橄榄球): 草皮 + 5 m 割草条纹 + 边线与中线; 小场地 (网球 / 篮球) 才是硬地 */
function field(p) { let L = 0, u = [1, 0], A = 0; const n = p.length; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], l = Math.hypot(dx, dz); A += p[i] * p[j + 1] - p[j] * p[i + 1]; if (l > L) { L = l; u = [dx / l, dz / l]; } }
  const b = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < n; i += 2) { const s = p[i] * u[0] + p[i + 1] * u[1], t = -p[i] * u[1] + p[i + 1] * u[0]; b[0] = Math.min(b[0], s); b[1] = Math.max(b[1], s); b[2] = Math.min(b[2], t); b[3] = Math.max(b[3], t); } A = Math.abs(A) / 2; return { A, u, b, rect: A > .86 * (b[1] - b[0]) * (b[3] - b[2]) }; }
function turf(c, a, s, path) { const { u, b, rect } = a.g, P = (x, y) => [x * u[0] - y * u[1], x * u[1] + y * u[0]], quad = (x0, x1, y0, y1) => { c.moveTo(...P(x0, y0)); c.lineTo(...P(x1, y0)); c.lineTo(...P(x1, y1)); c.lineTo(...P(x0, y1)); c.closePath(); };
  c.save(); c.beginPath(); for (const r of a.r) path(r, c, true); c.fillStyle = C.grass; c.fill('evenodd'); if (s > 1) { c.clip('evenodd'); c.beginPath(); for (let x = b[0]; x < b[1]; x += 10) quad(x, x + 5, b[2], b[3]); c.fillStyle = 'rgb(0,0,226)'; c.fill();
    if (rect) { const m = 2.5; c.beginPath(); quad(b[0] + m, b[1] - m, b[2] + m, b[3] - m); const x = (b[0] + b[1]) / 2; c.moveTo(...P(x, b[2] + m)); c.lineTo(...P(x, b[3] - m)); c.strokeStyle = C.paint; c.lineWidth = Math.max(.14, .8 / s); c.setLineDash([]); c.stroke(); } } c.restore(); }
function rasterTile(x0, z0, size, px, recs) {
  if (!cv || cv.width !== px) { cv = new OffscreenCanvas(px, px); cx2 = cv.getContext('2d', { willReadFrequently: true, alpha: false }); cva = new OffscreenCanvas(px, px); cxa = cva.getContext('2d', { willReadFrequently: true, alpha: false }); }
  const s = px / size, c = cx2; const pick = (L) => { const o = new Set(); for (let j = Math.floor((z0 - Z0) / 200); j <= Math.min(GNZ - 1, Math.floor((z0 + size - Z0 - .01) / 200)); j++) for (let i = Math.floor((x0 - X0) / 200); i <= Math.min(GNX - 1, Math.floor((x0 + size - X0 - .01) / 200)); i++) if (i >= 0 && j >= 0) for (const f of L[j * GNX + i]) o.add(f); return [...o].sort((a, b) => a.i - b.i); };
  const T = (c) => c.setTransform(s, 0, 0, s, -x0 * s, -z0 * s);
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = C.yard; c.fillRect(0, 0, px, px); T(c); const mw = .6 / s;
  const path = (p, c2 = c, close) => { for (let i = 0; i < p.length; i += 2) i ? c2.lineTo(p[i], p[i + 1]) : c2.moveTo(p[0], p[1]); if (close) c2.closePath(); };
  const line = (p, w, col, dash, cap = 'butt', off = 0) => { c.beginPath(); if (off) { for (let i = 0; i < p.length; i += 2) { const a = Math.max(0, i - 2), b = Math.min(p.length - 2, i + 2), dx = p[b] - p[a], dz = p[b + 1] - p[a + 1], l = Math.hypot(dx, dz) || 1; const X = p[i] - dz / l * off, Z = p[i + 1] + dx / l * off; i ? c.lineTo(X, Z) : c.moveTo(X, Z); } } else path(p); c.strokeStyle = col; c.lineWidth = Math.max(w, mw); c.lineCap = cap; c.setLineDash(dash || []); c.stroke(); };
  c.lineJoin = 'round';
  for (const a of pick(gi.areas)) { if (a.c === 4 && !a.g) a.g = field(a.r[0]); if (a.c === 4 && a.g.A > 1800) { turf(c, a, s, path); continue; } c.beginPath(); for (const r of a.r) path(r, c, true); c.fillStyle = AC[a.c]; c.fill('evenodd'); if (a.c === 4 && s > 1) { c.strokeStyle = C.paint; c.lineWidth = .12; c.setLineDash([]); c.stroke(); } }
  const roads = pick(gi.roads).filter((r) => !(r.f & 1)); const fine = s > 1.5;
  /* 路面电车两旁铺满铺装, 不露土 */ for (const r of pick(gi.rails)) if (r.c === 0 && !r.b) for (let i = 0; i + 3 < r.p.length; i += 2) if (RAIL.paved(r.nm, (r.p[i] + r.p[i + 2]) / 2, (r.p[i + 1] + r.p[i + 3]) / 2)) line(r.p.slice(i, i + 4), 7, C.walk, null, 'round');
  for (const r of roads) if (r.c >= 1 && r.c <= 5 || r.c === 7) line(r.p, r.w + (r.c <= 3 ? 5 : r.c === 7 ? .8 : 2.6), C.walk, null, 'round');
  for (const r of roads) if (r.c === 9) line(r.p, r.w, r.f & 4 ? C.dirt : C.walk, null, 'round');
  for (const r of roads) if (r.c === 10) { line(r.p, r.w, C.walk); if (fine) line(r.p, r.w, C.yard, [.09, .28]); }
  if (fine) for (const r of roads) if (r.c <= 5) line(r.p, r.w + .36, C.sett, null, 'round'); // 路缘石
  for (const r of roads) if (r.c <= 8 && r.c > 4) line(r.p, r.w, r.f & 2 || r.c === 6 || r.c === 8 ? (r.c === 8 ? C.walk : C.sett) : C.asph, null, 'round');
  for (const r of roads) if (r.c <= 4) line(r.p, r.w, r.f & 2 && r.c === 4 ? C.sett : C.asph, null, 'round');
  if (fine) for (const r of roads) { if (r.c <= 3 && !(r.f & 2)) { line(r.p, .15, C.paint, [3, 5]); if (r.c <= 2) { line(r.p, .12, C.paint, null, 'butt', r.w / 2 - .4); line(r.p, .12, C.paint, null, 'butt', -r.w / 2 + .4); } } }
  if (fine) for (const r of roads) if (r.f & 8) line(r.p, 3.2, C.paint, [.5, .55]);
  for (const r of pick(gi.rails)) { if (r.b) continue; if (r.c === 0) line(r.p, 2.2, C.sett); else if (r.c === 2) line(r.p, 3.6, C.dirt); }
  // 运河/溪流/池塘: 石砌驳边 + 水面 (砂土色 + A=0 表示水)
  const ponds = pick(gi.ponds), pp = (x) => { x.beginPath(); for (const p of ponds) for (const r of p.r) path(r, x, true); }; if (ponds.length) { if (fine) { pp(c); c.strokeStyle = C.walk; c.lineWidth = 1.1; c.setLineDash([]); c.stroke(); } pp(c); c.fillStyle = C.dirt; c.fill('evenodd'); }
  // AO
  const a = cxa; a.setTransform(1, 0, 0, 1, 0, 0); a.fillStyle = '#fff'; a.fillRect(0, 0, px, px);
  const blur = Math.min(40, 2.4 * s); a.fillStyle = '#000'; a.shadowColor = 'rgba(0,0,0,.8)'; a.shadowBlur = blur;
  if (s > .5) for (const rec of recs || []) { const ti = rec.ti, i = ti % NTX, j = ti / NTX | 0, ox = X0 + (i + .5) * TILE, oz = Z0 + (j + .5) * TILE; a.setTransform(s, 0, 0, s, (ox - x0) * s, (oz - z0) * s); for (const b of records(rec)) { if (b.minh > 0) continue; const p = b.rings[0]; if (p[0][0] + ox < x0 - 60 || p[0][0] + ox > x0 + size + 60 || p[0][1] + oz < z0 - 60 || p[0][1] + oz > z0 + size + 60) continue; a.beginPath(); for (const r of b.rings) { r.forEach((q, k) => k ? a.lineTo(q[0], q[1]) : a.moveTo(q[0], q[1])); a.closePath(); } a.fill(); }
    for (const m of mByTile.get(ti) || []) { a.setTransform(s, 0, 0, s, -x0 * s, -z0 * s); a.beginPath(); m.f.forEach((q, k) => k ? a.lineTo(q[0], q[1]) : a.moveTo(q[0], q[1])); a.fill(); a.setTransform(s, 0, 0, s, (ox - x0) * s, (oz - z0) * s); } }
  a.shadowBlur = 0; a.shadowColor = 'transparent'; if (ponds.length) { a.setTransform(s, 0, 0, s, -x0 * s, -z0 * s); a.fillStyle = '#000'; pp(a); a.fill('evenodd'); }
  const d = c.getImageData(0, 0, px, px).data, e = a.getImageData(0, 0, px, px).data; for (let i = 3; i < d.length; i += 4) d[i] = e[i - 3];
  return { data: new Uint8Array(d.buffer), px };
}
