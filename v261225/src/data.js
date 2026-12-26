/* 数据加载与世界查询 */
const base = new URL('./', document.baseURI).href;
/* 数据/贴图地址, 带内容版本 (vite.config.js) */ export const asset = (p) => `${base}${p}?v=${__DV__}`;
import { hash } from './geo.js';
export const world = { meta: null };
/* 手工修正: 开放数据里形体错误的部件由地标模型替代 [x, z, 半径] */
export const SKIP = [[-1790, -140, 62], [-1689, 247, 9], [-1479, -937, 9], [-1586, -791, 9]];
const FIX = [(() => { const d = [.631, .776], n = [-.776, .631], c = [-1762 - d[0] * 23, -116 - d[1] * 23], P = (a, b) => [c[0] + d[0] * a + n[0] * b, c[1] + d[1] * a + n[1] * b], r = [P(-53, -29), P(53, -29), P(53, 29), P(-53, 29)]; return { n: 'Süleymaniye Camii', x: c[0], z: c[1], a: 6100, r, f: r, m: [[-1756, -165], [-1808, -118], [-1787, -199], [-1839, -153]], h: 53 }; })()];
async function gz(name, prog) {
  const r = await fetch(asset(`data/${name}.gz`)); if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  let buf = await r.arrayBuffer(); const u = new Uint8Array(buf, 0, 2); // 有的服务器会自动解压 .gz
  if (u[0] === 0x1f && u[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  prog && prog(name); return buf;
}
const json = (b) => JSON.parse(new TextDecoder().decode(b));
const undelta = (a) => { let x = 0, z = 0; const o = new Float32Array(a.length); for (let i = 0; i < a.length; i += 2) { x += a[i]; z += a[i + 1]; o[i] = x / 10; o[i + 1] = z / 10; } return o; };
export async function loadWorld(prog) {
  world.meta = await (await fetch(asset('data/meta.json'))).json(); const [X0, Z0, X1, Z1] = world.meta.bounds;
  const [ter, sdf, bld, gnd, tre, prp, plc, out, shp] = await Promise.all(['terrain.bin', 'sdf.bin', 'buildings.bin', 'ground.json', 'trees.bin', 'props.json', 'places.bin', 'outer.bin', 'shops.json'].map((n) => gz(n, prog)));
  const W = (X1 - X0) / 10 + 1, H = (Z1 - Z0) / 10 + 1, t = new Int16Array(ter); for (let j = 0; j < H; j++) for (let i = 1; i < W; i++) t[j * W + i] += t[j * W + i - 1];
  const R = world.meta.sdfRes, SW = (X1 - X0) / R + 1, SH = (Z1 - Z0) / R + 1, s = new Uint8Array(sdf); for (let j = 0; j < SH; j++) for (let i = 1; i < SW; i++) s[j * SW + i] += s[j * SW + i - 1];
  const g = json(gnd); const nt = tre.byteLength / 6; const np = plc.byteLength / 5;
  Object.assign(world, { X0, Z0, X1, Z1, terrain: t, tw: W, th: H, sdf: s, sw: SW, sh: SH, sr: R, bld, shops: json(shp), groundRaw: g, ...json(prp), outer: out,
    trees: { n: nt, x: new Int16Array(tre, 0, nt), z: new Int16Array(tre, nt * 2, nt), k: new Uint8Array(tre, nt * 4, nt), s: new Uint8Array(tre, nt * 5, nt) },
    places: { n: np, x: new Int16Array(plc, 0, np), z: new Int16Array(plc, np * 2, np), c: new Uint8Array(plc, np * 4, np) },
    names: g.names, roads: g.roads.map((r) => ({ c: r[0], w: r[1] / 10, f: r[2], n: r[3], p: undelta(r[4]) })), rails: g.rails.map((r) => ({ c: r[0], b: r[1], n: r[2], p: undelta(r[3]) })), coast: g.coast.map(undelta), ferries: g.ferries.map((f) => ({ n: f[0], p: undelta(f[1]) })), _: 0, walls: g.walls.map((w) => ({ c: w[0], p: undelta(w[1]) })), ponds: g.ponds.map(undelta) });
  for (const f of FIX) { f.i = world.mosques.length; world.mosques.push(f); }
}
export function terrainH(x, z) { const w = world, u = Math.min(Math.max((x - w.X0) / 10, 0), w.tw - 1.001), v = Math.min(Math.max((z - w.Z0) / 10, 0), w.th - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, T = w.terrain, o = j * w.tw + i, W = w.tw;
  // 与渲染网格相同的三角剖分
  const h00 = T[o], h10 = T[o + 1], h01 = T[o + W], h11 = T[o + W + 1]; return (a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b)) / 20; }
const dec = (v) => { v -= 128; const a = Math.abs(v); return Math.sign(v) * (a <= 63 ? a / 2 : 31.5 + (a - 63) * 4); };
export function shore(x, z) { const w = world, u = (x - w.X0) / w.sr, v = (z - w.Z0) / w.sr; if (u < 0 || v < 0 || u >= w.sw - 1 || v >= w.sh - 1) return -99; const i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * w.sw + i, S = w.sdf; return (dec(S[o]) * (1 - a) + dec(S[o + 1]) * a) * (1 - b) + (dec(S[o + w.sw]) * (1 - a) + dec(S[o + w.sw + 1]) * a) * b; }
export const ll2xz = (lon, lat) => [(lon - world.meta.lon0) * world.meta.ml, -(lat - world.meta.lat0) * world.meta.mb];
/* 解码单瓦片建筑轮廓 (碰撞/藏点/地图) */
const fpCache = new Map();
export function footprints(ti) {
  if (fpCache.has(ti)) return fpCache.get(ti); const w = world, m = w.meta, N = m.ntx * m.ntz; if (ti < 0 || ti >= N) return []; const ix = new Uint32Array(w.bld, 0, N * 2), d = new DataView(w.bld); let o = N * 8 + ix[ti * 2]; const ox = w.X0 + (ti % m.ntx + .5) * m.tile, oz = w.Z0 + ((ti / m.ntx | 0) + .5) * m.tile; const L = [];
  for (let k = 0; k < ix[ti * 2 + 1]; k++) { const nr = d.getUint8(o + 1), b = { kind: d.getUint8(o), roof: d.getUint8(o + 3), rh: d.getUint8(o + 10) / 4, h: d.getUint16(o + 4, true) / 10, minh: d.getUint16(o + 6, true) / 10, base: d.getInt16(o + 8, true) / 20, fl: d.getUint8(o + 2), wc: [d.getUint8(o + 14), d.getUint8(o + 15), d.getUint8(o + 16)], cls: d.getUint8(o + 17) }; o += 21; b.par = b.kind === 0 && b.roof !== 1 && b.roof !== 2 && b.cls < 10 ? .5 + hash((ti * 1000 + k) * 31 + 1) * .7 : 0; /* 女儿墙高, 与 worker 同一个随机数 */ const ns = []; let t = 0; for (let i = 0; i < nr; i++) { const c = d.getUint8(o++); ns.push(c); t += c; } b.r = ns.map((c) => { const r = new Float32Array(c * 2); for (let i = 0; i < c * 2; i++) { r[i] = d.getInt16(o, true) / 50 + (i & 1 ? oz : ox); o += 2; } return r; }); o += t; let a = 1e9, e = 1e9, c = -1e9, f = -1e9; for (let i = 0; i < b.r[0].length; i += 2) { a = Math.min(a, b.r[0][i]); c = Math.max(c, b.r[0][i]); e = Math.min(e, b.r[0][i + 1]); f = Math.max(f, b.r[0][i + 1]); } b.bb = [a, e, c, f]; const mx = (a + c) / 2, mz = (e + f) / 2; if (!SKIP.some((s) => Math.hypot(mx - s[0], mz - s[1]) < s[2])) L.push(b); }
  for (const b of L) if (b.minh > 0) { const x = (b.bb[0] + b.bb[2]) / 2, z = (b.bb[1] + b.bb[3]) / 2; if (!L.some((o) => o !== b && o.minh < b.minh && o.h >= b.minh - 1.2 && pip(o.r[0], x, z))) b.minh = 0; } /* 与画面一致: 下方没有支撑的悬空部件落到地面 */
  for (const q of w.mosques) { if (((q.z - w.Z0) / m.tile | 0) * m.ntx + ((q.x - w.X0) / m.tile | 0) !== ti) continue; const r = new Float32Array(q.f.flat()); let a = 1e9, e = 1e9, c = -1e9, f = -1e9; for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); c = Math.max(c, r[i]); e = Math.min(e, r[i + 1]); f = Math.max(f, r[i + 1]); } L.push({ inf: 1, h: 15, minh: 0, base: 0, fl: 2, wc: [214, 204, 184], cls: 12, r: [r], bb: [a, e, c, f] }); }
  fpCache.set(ti, L); return L;
}
export const pip = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
export function near(x, z, rad) { const w = world, T = w.meta.tile, o = []; for (let j = Math.floor((z - rad - 60 - w.Z0) / T); j <= Math.floor((z + rad + 60 - w.Z0) / T); j++) for (let i = Math.floor((x - rad - 60 - w.X0) / T); i <= Math.floor((x + rad + 60 - w.X0) / T); i++) { if (i < 0 || j < 0 || i >= w.meta.ntx || j >= w.meta.ntz) continue; for (const b of footprints(j * w.meta.ntx + i)) if (b.bb[0] < x + rad && b.bb[2] > x - rad && b.bb[1] < z + rad && b.bb[3] > z - rad) o.push(b); } return o; }
export const loadedAt = () => true; // 伊斯坦布尔的建筑一次载入
export const pondAt = () => false;
