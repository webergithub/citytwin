/* 数据加载与世界查询 */
const base = new URL('./', document.baseURI).href;
/* 数据/贴图地址, 带内容版本 (vite.config.js) */ export const asset = (p) => `${base}${p}?v=${__DV__}`;
import { hash } from './geo.js';
export const world = { meta: null };
import { SKIP, FIX } from './city/config.js';
export { SKIP };
async function gz(name, prog) {
  const r = await fetch(asset(`data/${name}.gz`)); if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  let buf = await r.arrayBuffer(); const u = new Uint8Array(buf, 0, 2); // 有的服务器会自动解压 .gz
  if (/html/i.test(r.headers.get('content-type') || '')) throw new Error(`${name}: 返回的是网页, 文件不存在`);   // 主站对不存在的路径也回 200 + 主页
  if (u[0] === 0x1f && u[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  prog && prog(name); return buf;
}
const json = (b) => JSON.parse(new TextDecoder().decode(b));
const pts = (a, o, q) => { const r = new Float32Array(a.length); for (let i = 0; i < a.length; i++) r[i] = o + a[i] * q; return r; };
const undelta = (a) => { let x = 0, z = 0; const o = new Float32Array(a.length); for (let i = 0; i < a.length; i += 2) { x += a[i]; z += a[i + 1]; o[i] = x / 10; o[i + 1] = z / 10; } return o; };
/* 建筑按扇区 (sec×sec 块瓦片) 分文件: 先载出生点附近, 其余后台按距离补齐 */
const secs = new Map(); /* k -> {p, b} */ const nsx = () => Math.ceil(world.meta.ntx / world.meta.sec);
const secOf = (ti) => { const m = world.meta; return (Math.floor((ti / m.ntx | 0) / m.sec)) * nsx() + Math.floor((ti % m.ntx) / m.sec); };
const getSec = (k) => { let e = secs.get(k); if (!e) { secs.set(k, e = { b: null }); const load = (n) => gz(`b${k % nsx()}_${k / nsx() | 0}.bin`).then((b) => { e.b = b; e.dv = new DataView(b); e.ix = new Uint32Array(b, 0, world.meta.sec ** 2 * 2); }).catch((x) => { if (n) return new Promise((r) => setTimeout(r, 1500)).then(() => load(n - 1)); console.error(x); }); e.p = load(3); } return e; };
/* 单瓦片原始记录: {d:DataView, o:起始, n:栋数}; 未载入返回 null */
export function tileRec(ti) { const e = secs.get(secOf(ti)); if (!e || !e.b) return null; const m = world.meta, i = ((ti / m.ntx | 0) % m.sec) * m.sec + (ti % m.ntx) % m.sec; return { d: e.dv, o: m.sec ** 2 * 8 + e.ix[i * 2], n: e.ix[i * 2 + 1], e: i + 1 < m.sec ** 2 ? m.sec ** 2 * 8 + e.ix[i * 2 + 2] : e.b.byteLength }; }
export const tilesIn = (x0, z0, x1, z1) => { const w = world.meta, T = w.tile, [X, Z] = w.bounds, o = []; for (let j = Math.max(0, Math.floor((z0 - Z) / T)); j <= Math.min(w.ntz - 1, Math.floor((z1 - Z) / T)); j++) for (let i = Math.max(0, Math.floor((x0 - X) / T)); i <= Math.min(w.ntx - 1, Math.floor((x1 - X) / T)); i++) o.push(j * w.ntx + i); return o; };
/* 保证一片区域的建筑已载入; 已就绪时返回 null (可同步继续) */
export function ensureTiles(L) { const P = []; for (const k of new Set(L.map(secOf))) { const e = getSec(k); if (!e.b) P.push(e.p); } return P.length ? Promise.all(P) : null; }
export const ensureAt = (x, z, r) => ensureTiles(tilesIn(x - r, z - r, x + r, z + r));
export const tileSlice = (ti) => { const r = tileRec(ti); return r && r.n ? { ti, n: r.n, b: r.d.buffer.slice(r.o, r.e) } : null; };
async function loadSectors([x, z], prog) { await ensureAt(x, z, 1500); prog && prog('b'); }
export async function loadRest(cam) { const m = world.meta, S = m.sec * m.tile, n = nsx(), N = n * Math.ceil(m.ntz / m.sec); for (;;) { let b = -1, bd = 1e9; for (let k = 0; k < N; k++) if (!secs.has(k)) { const d = Math.hypot(m.bounds[0] + (k % n + .5) * S - cam.x, m.bounds[1] + ((k / n | 0) + .5) * S - cam.z); if (d < bd) { bd = d; b = k; } } if (b < 0) return; await getSec(b).p; } }
export async function loadWorld(prog, homeLL) {
  world.meta = await (await fetch(asset('data/meta.json'))).json(); const [X0, Z0, X1, Z1] = world.meta.bounds; const home = homeLL ? ll2xz(...homeLL) : [0, 0];
  const [ter, sdf, gnd, tre, prp, plc, out, shp] = await Promise.all([...['terrain.bin', 'sdf.bin', 'ground.json', 'trees.bin', 'props.json', 'places.bin', 'outer.bin', 'shops.json'].map((n) => gz(n, prog)), loadSectors(home, prog)]);
  const W = (X1 - X0) / 10 + 1, H = (Z1 - Z0) / 10 + 1, t = new Int16Array(ter); for (let j = 0; j < H; j++) for (let i = 1; i < W; i++) t[j * W + i] += t[j * W + i - 1];
  const R = world.meta.sdfRes, SW = (X1 - X0) / R + 1, SH = (Z1 - Z0) / R + 1, s = new Uint8Array(sdf); for (let j = 0; j < SH; j++) for (let i = 1; i < SW; i++) s[j * SW + i] += s[j * SW + i - 1];
  const g = json(gnd); const nt = tre.byteLength / 6; const np = plc.byteLength / 5;
  Object.assign(world, { X0, Z0, X1, Z1, terrain: t, tw: W, th: H, sdf: s, sw: SW, sh: SH, sr: R, shops: json(shp), groundRaw: g, ...json(prp), outer: out,
    trees: { n: nt, x: pts(new Uint16Array(tre, 0, nt), X0, world.meta.qx), z: pts(new Uint16Array(tre, nt * 2, nt), Z0, world.meta.qz), k: new Uint8Array(tre, nt * 4, nt), s: new Uint8Array(tre, nt * 5, nt) },
    places: { n: np, x: pts(new Uint16Array(plc, 0, np), X0, world.meta.qx), z: pts(new Uint16Array(plc, np * 2, np), Z0, world.meta.qz), c: new Uint8Array(plc, np * 4, np) },
    names: g.names, roads: g.roads.map((r) => ({ c: r[0], w: r[1] / 10, f: r[2], n: r[3], p: undelta(r[4]) })), rails: g.rails.map((r) => ({ c: r[0], b: r[1], n: r[2], p: undelta(r[3]) })), coast: g.coast.map(undelta), ferries: g.ferries.map((f) => ({ n: f[0], p: undelta(f[1]) })), _: 0, walls: g.walls.map((w) => ({ c: w[0], p: undelta(w[1]) })), ponds: g.ponds.map((p) => p.map(undelta)) });
  // 高速公路主线: 靠中央分隔带一侧加混凝土护栏 (c=5)
  const med = world.meta.drive === 'left' ? 1 : -1; for (const r of world.roads) if (r.c === 0 && r.w >= 12 && !(r.f & 1)) { const o = (r.w / 2 + .8) * med, q = new Float32Array(r.p.length), p = r.p; for (let i = 0; i < p.length; i += 2) { const a = Math.max(0, i - 2), b = Math.min(p.length - 2, i + 2), dx = p[b] - p[a], dz = p[b + 1] - p[a + 1], l = Math.hypot(dx, dz) || 1; q[i] = p[i] - dz / l * o; q[i + 1] = p[i + 1] + dx / l * o; } world.walls.push({ c: 5, p: q, r }); }
  pondGrid();
  for (const f of FIX) { f.i = world.mosques.length; world.mosques.push(f); }
}
export function terrainH(x, z) { const w = world, u = Math.min(Math.max((x - w.X0) / 10, 0), w.tw - 1.001), v = Math.min(Math.max((z - w.Z0) / 10, 0), w.th - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, T = w.terrain, o = j * w.tw + i, W = w.tw;
  // 与渲染网格相同的三角剖分
  const h00 = T[o], h10 = T[o + 1], h01 = T[o + W], h11 = T[o + W + 1]; return (a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b)) / 20; }
const dec = (v) => { v -= 128; const a = Math.abs(v); return Math.sign(v) * (a <= 63 ? a / 2 : 31.5 + (a - 63) * 4); };
export function shore(x, z) { const w = world, u = (x - w.X0) / w.sr, v = (z - w.Z0) / w.sr; if (u < 0 || v < 0 || u >= w.sw - 1 || v >= w.sh - 1) return -99; const i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * w.sw + i, S = w.sdf; return (dec(S[o]) * (1 - a) + dec(S[o + 1]) * a) * (1 - b) + (dec(S[o + w.sw]) * (1 - a) + dec(S[o + w.sw + 1]) * a) * b; }
const pg = new Map(), PC = 60; function pondGrid() { for (const p of world.ponds) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const r = p[0]; for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); c = Math.max(c, r[i]); b = Math.min(b, r[i + 1]); d = Math.max(d, r[i + 1]); } for (let i = Math.floor(a / PC); i <= Math.floor(c / PC); i++) for (let j = Math.floor(b / PC); j <= Math.floor(d / PC); j++) { const k = i * 10007 + j; (pg.get(k) || pg.set(k, []).get(k)).push(p); } } }
/* 是否落在贴地水面 (运河/溪流/池塘) 里 */
export const pondAt = (x, z) => { for (const p of pg.get(Math.floor(x / PC) * 10007 + Math.floor(z / PC)) || []) if (pip(p[0], x, z) && !p.slice(1).some((h) => pip(h, x, z))) return true; return false; };
export const ll2xz = (lon, lat) => [(lon - world.meta.lon0) * world.meta.ml, -(lat - world.meta.lat0) * world.meta.mb];
/* 解码单瓦片建筑轮廓 (碰撞/藏点/地图) */
const fpCache = new Map();
export function footprints(ti) {
  if (fpCache.has(ti)) return fpCache.get(ti); const w = world, m = w.meta, N = m.ntx * m.ntz; if (ti < 0 || ti >= N) return []; const t0 = tileRec(ti); if (!t0) return []; const d = t0.d; let o = t0.o; const ox = w.X0 + (ti % m.ntx + .5) * m.tile, oz = w.Z0 + ((ti / m.ntx | 0) + .5) * m.tile; const L = [];
  for (let k = 0; k < t0.n; k++) { const nr = d.getUint8(o + 1), b = { kind: d.getUint8(o), roof: d.getUint8(o + 3), rh: d.getUint8(o + 10) / 4, h: d.getUint16(o + 4, true) / 10, minh: d.getUint16(o + 6, true) / 10, base: d.getInt16(o + 8, true) / 20, fl: d.getUint8(o + 2), wc: [d.getUint8(o + 14), d.getUint8(o + 15), d.getUint8(o + 16)], cls: d.getUint8(o + 17), mat: d.getUint8(o + 20) }; o += 21; b.par = b.kind === 0 && b.roof !== 1 && b.roof !== 2 && b.cls < 10 ? .5 + hash((ti * 1000 + k) * 31 + 1) * .7 : 0; /* 女儿墙高, 与 worker 同一个随机数 */ const ns = []; let t = 0; for (let i = 0; i < nr; i++) { const c = d.getUint8(o++); ns.push(c); t += c; } b.r = ns.map((c) => { const r = new Float32Array(c * 2); for (let i = 0; i < c * 2; i++) { r[i] = d.getInt16(o, true) / 50 + (i & 1 ? oz : ox); o += 2; } return r; }); o += t; let a = 1e9, e = 1e9, c = -1e9, f = -1e9; for (let i = 0; i < b.r[0].length; i += 2) { a = Math.min(a, b.r[0][i]); c = Math.max(c, b.r[0][i]); e = Math.min(e, b.r[0][i + 1]); f = Math.max(f, b.r[0][i + 1]); } b.bb = [a, e, c, f]; const mx = (a + c) / 2, mz = (e + f) / 2; if (!SKIP.some((s) => Math.hypot(mx - s[0], mz - s[1]) < s[2])) L.push(b); }
  for (const b of L) if (b.minh > 0) { const x = (b.bb[0] + b.bb[2]) / 2, z = (b.bb[1] + b.bb[3]) / 2; if (!L.some((o) => o !== b && o.minh < b.minh && o.h >= b.minh - 1.2 && pip(o.r[0], x, z))) b.minh = 0; } /* 与画面一致: 下方没有支撑的悬空部件落到地面 */
  for (const q of w.mosques) { if (((q.z - w.Z0) / m.tile | 0) * m.ntx + ((q.x - w.X0) / m.tile | 0) !== ti) continue; const r = new Float32Array(q.f.flat()); let a = 1e9, e = 1e9, c = -1e9, f = -1e9; for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); c = Math.max(c, r[i]); e = Math.min(e, r[i + 1]); f = Math.max(f, r[i + 1]); } L.push({ inf: 1, h: 15, minh: 0, base: 0, fl: 2, wc: [214, 204, 184], cls: 12, r: [r], bb: [a, e, c, f] }); }
  fpCache.set(ti, L); return L;
}
export const pip = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
export function near(x, z, rad) { const w = world, T = w.meta.tile, o = []; for (let j = Math.floor((z - rad - 60 - w.Z0) / T); j <= Math.floor((z + rad + 60 - w.Z0) / T); j++) for (let i = Math.floor((x - rad - 60 - w.X0) / T); i <= Math.floor((x + rad + 60 - w.X0) / T); i++) { if (i < 0 || j < 0 || i >= w.meta.ntx || j >= w.meta.ntz) continue; for (const b of footprints(j * w.meta.ntx + i)) if (b.bb[0] < x + rad && b.bb[2] > x - rad && b.bb[1] < z + rad && b.bb[3] > z - rad) o.push(b); } return o; }
/* (x,z) 周围 r 米的建筑数据是否已到位 */
export const loadedAt = (x, z, r) => tilesIn(x - r, z - r, x + r, z + r).every((t) => tileRec(t));
