import { world, near, pip, terrainH, shore, pondAt, loadedAt } from './data.js';
import { groundH, deckAt, deckSolid, deckEnd } from './bridges.js';
import { WALL, nearestRoad, roadsNear } from './street.js';
/* phys.top(x,z): 画面上建筑/地标在该处的最高点 (heli.js 的高度图), 没有则 -1e9 */
/* 物理: 角色 = 竖直圆柱 (半径 r, 脚底 y, 高 h), 场景 = 线段胶囊 / 有向盒 / 建筑轮廓, 都带高度范围。
   每一步: 小步推进 (不超过 0.6 个半径) -> 反复解出最深的穿入 -> 解不开或跨过了薄墙就退回。
   碰撞体来自画面用的同一份数据: 围墙栅栏树篱护栏 (street.wallS, 路口已留口)、桥梁几何 (bridges.deckSolid)、
   近景细节与地标 (worker 从三角形里抽出来)、街具与停放车辆 (street.cell)、树干、行驶中的车与电车。 */
const CS = 12, PAD = 2.4, STEP = .42, key = (i, j) => (i + 4096) * 16384 + j + 4096, NONE = [];
const coarse = new Map(), CC = 96; // 静态线段的粗格索引 (12 m 细格按需生成)
const fine = new Map(), prop = new Map(), tiles = new Map(); export const phys = { dyn: [], street: null, player: null, top: () => -1e9 }; // dyn: 本帧附近的行人与车辆
const S = (ax, az, bx, bz, r, y0, y1, h) => ({ ax, az, bx, bz, r, y0, y1, h }); // h: 相对地面的墙高 (y0/y1 不用)
const addTo = (m, cs, s, pad) => { const a = Math.floor((Math.min(s.ax, s.bx) - pad) / cs), b = Math.floor((Math.max(s.ax, s.bx) + pad) / cs), c = Math.floor((Math.min(s.az, s.bz) - pad) / cs), d = Math.floor((Math.max(s.az, s.bz) + pad) / cs); for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) { const k = key(i, j), L = m.get(k); L ? L.push(s) : m.set(k, [s]); } };
/* 长围墙/桥栏杆进粗格 */
export function indexSolids() { phys.deck = deckSolid;
  const W = world.wallS, C = world.wallC; for (let i = 0; i < C.length; i++) { const [h, t] = WALL[C[i]], k = i * 4; addTo(coarse, CC, S(W[k], W[k + 1], W[k + 2], W[k + 3], t, 0, 0, h), PAD); }
  for (const s of world.wallT || []) addTo(coarse, CC, S(...s), PAD);
  for (let i = 0; i < deckSolid.length; i += 6) addTo(coarse, CC, S(deckSolid[i], deckSolid[i + 1], deckSolid[i + 2], deckSolid[i + 3], .05, deckSolid[i + 4], deckSolid[i + 5]), PAD);
}
const cell = (x, z) => { const i = Math.floor(x / CS), j = Math.floor(z / CS), k = key(i, j); let c = fine.get(k); if (c) return c; const x0 = i * CS, z0 = j * CS, mx = x0 + CS / 2, mz = z0 + CS / 2; if (phys.street) for (const a of [-26, 0, 26]) for (const b of [-26, 0, 26]) phys.street.at(mx + a, mz + b); /* 街具先生成好 */ const L = (coarse.get(key(Math.floor(mx / CC), Math.floor(mz / CC))) || NONE).filter((s) => Math.min(s.ax, s.bx) < x0 + CS + PAD && Math.max(s.ax, s.bx) > x0 - PAD && Math.min(s.az, s.bz) < z0 + CS + PAD && Math.max(s.az, s.bz) > z0 - PAD); c = { s: L, b: near(mx, mz, CS / 2 + PAD) }; if (fine.size > 30000) fine.clear(); if (loadedAt(mx, mz, 80)) fine.set(k, c); return c; };
/* 盒: u=(ux,uz) 长轴 */
export const boxS = (x, z, ux, uz, hw, hd, y0, y1) => { const ex = Math.abs(ux) * hw + Math.abs(uz) * hd, ez = Math.abs(uz) * hw + Math.abs(ux) * hd; return { ax: x - ex, az: z - ez, bx: x + ex, bz: z + ez, x, z, ux, uz, hw, hd, y0, y1 }; };
export const segS = (ax, az, bx, bz, r, y0, y1) => S(ax, az, bx, bz, r, y0, y1);
export const addProp = (s) => { addTo(prop, CS, s, PAD); return s; };
/* 近景细节/地标: worker 传来的 [ax,az,bx,bz,y0,y1]* 与踏步 [x,z,ux,uz,hw,hd,y]* */
export function addTile(ti, sol, pf, rf) { const m = new Map(), q = new Map(); for (let i = 0; rf && i < rf.length; i += 8) addTo(m, CS, boxS(rf[i], rf[i + 1], rf[i + 2], rf[i + 3], rf[i + 4], rf[i + 5], rf[i + 6], rf[i + 7]), PAD); for (let i = 0; sol && i < sol.length; i += 6) addTo(m, CS, S(sol[i], sol[i + 1], sol[i + 2], sol[i + 3], .04, sol[i + 4], sol[i + 5]), PAD); for (let i = 0; pf && i < pf.length; i += 7) addTo(q, CS, boxS(pf[i], pf[i + 1], pf[i + 2], pf[i + 3], pf[i + 4], pf[i + 5], -99, pf[i + 6]), .2); tiles.set(ti, { m, q }); }
export const dropTile = (ti) => tiles.delete(ti);
const tileAt = (x, z) => { const m = world.meta, i = Math.floor((x - world.X0) / m.tile), j = Math.floor((z - world.Z0) / m.tile); return j * m.ntx + i; };
/* 细节体块可能伸到隔壁瓦片一点点: 靠边时两边都查 */
const eachTile = (x, z, f) => { if (!tiles.size) return; const a = tileAt(x, z), g = (k) => { let t = tiles.get(k); t && f(t); t = tiles.get(~k); t && f(t); }; g(a); for (const [dx, dz] of N4) { const b = tileAt(x + dx, z + dz); if (b !== a) g(b); } }; /* 近景细节存在 ~瓦片号 下 */ const N4 = [[-3, 0], [3, 0], [0, -3], [0, 3]];
/* 站立面: 地形/桥面 + 门前石阶等矮平台; 只取脚下抬得上去的 (0.5 m) */
const wayAt = (x, z) => { for (const s of roadsNear(x, z)) { const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(s.ax + dx * t - x, s.az + dz * t - z) < s.r.w / 2 + .4) return true; } return false; };
/* 屋顶面: 脚底高过檐口才算站在上面; 平顶取画面里的高度 (有女儿墙时低 .1 m), 坡顶/圆顶取高度图 */
export const bldsAt = (x, z) => cell(x, z).b;
export const inB = (b, x, z) => { const q = b.bb; if (x < q[0] || x > q[2] || z < q[1] || z > q[3] || !pip(b.r[0], x, z)) return false; for (let k = 1; k < b.r.length; k++) if (pip(b.r[k], x, z)) return false; return true; };
export function roofAt(x, z, y) { let h = -1e9; for (const b of cell(x, z).b) { if (b.inf) continue; const t = b.base + b.h; if (y + STEP + .05 < t || t < h || !inB(b, x, z)) continue; h = Math.max(h, b.roof ? Math.max(b.kind === 1 ? t - b.rh : t, phys.top(x, z)) : t - (b.par ? .1 : 0)); } return h; }
export function floorH(x, z, y) { let h = Math.max(groundH(x, z, y - 1.1), roofAt(x, z, y)); { const d = deckAt(x, z, y - .2); if (d > h + .05 && d <= y + 1.4 && wayAt(x, z)) h = d; } /* 小路接桥头: 数据落差 1.4 m 以内当坡道 */ const k = key(Math.floor(x / CS), Math.floor(z / CS)); eachTile(x, z, (t) => { for (const s of t.q.get(k) || NONE) if (s.y1 > h && s.y1 < y + STEP + .05) { const dx = x - s.x, dz = z - s.z; if (Math.abs(dx * s.ux + dz * s.uz) < s.hw + .1 && Math.abs(-dx * s.uz + dz * s.ux) < s.hd + .1) h = s.y1; } }); return h; }
/* ---- 求最深穿入 ---- */
let D = 0, NX = 0, NZ = 0, ty = null, cur = null; const pen = (p, nx, nz) => { if (p > D) { D = p; NX = nx; NZ = nz; phys.last = cur; } };
const test = (s, x, z, r, y0, y1) => {
  if (s.off) return; cur = s; if (s.h !== undefined) { if (ty === null) ty = terrainH(x, z); if (y0 + STEP > ty + s.h || y1 < ty - 1.5) return; } else if (y0 + STEP > s.y1 || y1 < s.y0) return;
  if (s.hw !== undefined) { const dx = x - s.x, dz = z - s.z, a = dx * s.ux + dz * s.uz, b = -dx * s.uz + dz * s.ux, qa = Math.abs(a) - s.hw, qb = Math.abs(b) - s.hd; if (qa > r || qb > r) return; const sa = a < 0 ? -1 : 1, sb = b < 0 ? -1 : 1; if (qa <= 0 || qb <= 0) { if (qa > qb) pen(r - qa, s.ux * sa, s.uz * sa); else pen(r - qb, -s.uz * sb, s.ux * sb); } else { const l = Math.hypot(qa, qb); if (l < r) { const na = qa / l * sa, nb = qb / l * sb; pen(r - l, s.ux * na - s.uz * nb, s.uz * na + s.ux * nb); } } return; }
  const dx = s.bx - s.ax, dz = s.bz - s.az, L2 = dx * dx + dz * dz, t = L2 ? Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / L2)) : 0, ex = x - s.ax - dx * t, ez = z - s.az - dz * t, R = r + s.r, q = ex * ex + ez * ez; if (q >= R * R) return; const d = Math.sqrt(q); if (d > 1e-4) pen(R - d, ex / d, ez / d); else { const l = Math.sqrt(L2) || 1; L2 ? pen(R, -dz / l, dx / l) : pen(R, 1, 0); } };
const bld = (b, x, z, r, y0, y1) => { cur = b; if (b.minh > 0 && y1 < b.base + b.minh) return; if (!b.inf && y0 + STEP > b.base + b.h) { if (b.par && !b.roof && y0 + STEP <= b.base + b.h + b.par) rim(b, x, z, r); return; } const bb = b.bb; if (x < bb[0] - r || x > bb[2] + r || z < bb[1] - r || z > bb[3] + r) return; let ins = pip(b.r[0], x, z); for (let k = 1; ins && k < b.r.length; k++) if (pip(b.r[k], x, z)) ins = false; let q = ins ? 1e9 : r * r, ex = 0, ez = 0; for (const p of b.r) for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const dx = p[i] - p[j], dz = p[i + 1] - p[j + 1], t = Math.max(0, Math.min(1, ((x - p[j]) * dx + (z - p[j + 1]) * dz) / (dx * dx + dz * dz || 1))), a = x - p[j] - dx * t, c = z - p[j + 1] - dz * t, e = a * a + c * c; if (e < q) { q = e; ex = a; ez = c; } } if (!ins && q >= r * r) return; const d = Math.sqrt(q) || 1e-5; ins ? pen(d + r, -ex / d, -ez / d) : pen(r - d, ex / d, ez / d); };
/* 站在平屋顶上: 四周的女儿墙 */
const rim = (b, x, z, r) => { const bb = b.bb, R = r + .06; if (x < bb[0] - R || x > bb[2] + R || z < bb[1] - R || z > bb[3] + R) return; for (const p of b.r) for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const dx = p[i] - p[j], dz = p[i + 1] - p[j + 1], t = Math.max(0, Math.min(1, ((x - p[j]) * dx + (z - p[j + 1]) * dz) / (dx * dx + dz * dz || 1))), a = x - p[j] - dx * t, c = z - p[j + 1] - dz * t, d = Math.hypot(a, c); if (d < R && d > 1e-4) pen(R - d, a / d, c / d); } };
/* 返回穿入深度 (0 = 没碰到), 法线放在 NX/NZ; o.nob: 不查建筑 (直升机用高度图) */
function deepest(x, z, r, y0, y1, o) { D = 0; ty = null; const c = cell(x, z), k = key(Math.floor(x / CS), Math.floor(z / CS)); for (const s of c.s) test(s, x, z, r, y0, y1); for (const s of prop.get(k) || NONE) if (s !== o.skip) test(s, x, z, r, y0, y1); eachTile(x, z, (t) => { for (const s of t.m.get(k) || NONE) test(s, x, z, r, y0, y1); }); if (!o.solo) for (const s of phys.dyn) if (s.own !== o.own || !s.own) test(s, x, z, r, y0, y1); if (!o.nob) for (const b of c.b) bld(b, x, z, r, y0, y1); return D; }
export const depth = (x, z, r = .34, y = groundH(x, z), h = 1.7, o = NONE) => deepest(x, z, r, y, y + h, o);
/* 解出穿入: 原地把 o.x/o.z 推到空处, 成功返回 true; o.hit 记最后一次法线 */
export function settle(o, r = .34, h = 1.7, n = 8) { const y0 = o.y ?? groundH(o.x, o.z); o.hit = null; for (let i = 0; i < n; i++) { if (deepest(o.x, o.z, r, y0, y0 + h, o) < .002) return true; o.x += NX * (D + .001); o.z += NZ * (D + .001); o.hit = [NX, NZ]; } return deepest(o.x, o.z, r, y0, y0 + h, o) < .02; }
/* 直线有没有跨过实体的中线/轮廓 (薄墙防穿) */
const X2 = (ax, az, bx, bz, cx, cz, dx, dz) => { const o = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px); return o(ax, az, bx, bz, cx, cz) * o(ax, az, bx, bz, dx, dz) < 0 && o(cx, cz, dx, dz, ax, az) * o(cx, cz, dx, dz, bx, bz) < 0; };
export function crosses(ax, az, bx, bz, y, h = 1.7, solidOnly) { const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 5)); for (let i = 0; i < n; i++) { const x0 = ax + (bx - ax) * i / n, z0 = az + (bz - az) * i / n, x1 = ax + (bx - ax) * (i + 1) / n, z1 = az + (bz - az) * (i + 1) / n, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, k = key(Math.floor(mx / CS), Math.floor(mz / CS)), c = cell(mx, mz), g = terrainH(mx, mz), yy = y ?? groundH(mx, mz); const f = (s) => { if (s.off || s.hw !== undefined) return false; if (s.h !== undefined ? yy + STEP > g + s.h || yy + h < g - 1.5 : yy + STEP > s.y1 || yy + h < s.y0) return false; return X2(x0, z0, x1, z1, s.ax, s.az, s.bx, s.bz); }; for (const s of c.s) if ((!solidOnly || s.h >= 2) && f(s)) return true; if (!solidOnly) { let q = false; eachTile(mx, mz, (t) => { if (!q) for (const s of t.m.get(k) || NONE) if (f(s)) { q = true; break; } }); if (q) return true; }
    for (const b of c.b) { if (b.minh > 0 && yy + h < b.base + b.minh || !b.inf && yy + STEP > b.base + b.h) continue; for (const p of b.r) for (let a = 0, j = p.length - 2; a < p.length; j = a, a += 2) if (X2(x0, z0, x1, z1, p[j], p[j + 1], p[a], p[a + 1])) return true; } } return false; }
/* 走一段位移: 小步 + 解穿入 + 防穿 + 不进水、不钻低矮桥面; o: {x,z,y,skip}, 返回是否碰到东西 */
/* 有路的地方不算水 (岸线数据与路有几十厘米出入); 桥头小缝也不算 */
const onRoad = (x, z) => { for (const s of roadsNear(x, z)) { if (s.r.f & 1) continue; const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(s.ax + dx * t - x, s.az + dz * t - z) < Math.max(.6, s.r.w / 2 - .3)) return true; } return false; };
export const wetAt = (x, z, y) => (shore(x, z) < .5 || pondAt(x, z)) && deckAt(x, z, y + .8) < -1e8 && !deckEnd(x, z, y) && !onRoad(x, z) && roofAt(x, z, y) < -1e8;
const low = (x, z, y) => { const d = deckAt(x, z, y + .5); return d > y + .5 && d < y + 2.1 && !(d <= y + 1.4 && wayAt(x, z)); };
export function move(o, dx, dz, r = .34, h = 1.7) {
  const L = Math.hypot(dx, dz), n = Math.max(1, Math.ceil(L / Math.max(.1, r * .6))); let hit = false;
  for (let i = 0; i < n; i++) { const x = o.x, z = o.z; o.x += dx / n; o.z += dz / n; let ok = settle(o, r, h); if (o.hit) hit = true; if (ok && o.hit && crosses(x, z, o.x, o.z, o.y, h) && deepest(x, z, r * .5, o.y, o.y + h, o) < .01) ok = false; if (ok && !o.air && low(o.x, o.z, o.y) && !low(x, z, o.y)) ok = false;
    if (ok && !o.air && wetAt(o.x, o.z, o.y)) { hit = true; if (wetAt(x, z, o.y)) ok = true; else if (!wetAt(o.x, z, o.y) && deepest(o.x, z, r, o.y, o.y + h, o) < .02) o.z = z; else if (!wetAt(x, o.z, o.y) && deepest(x, o.z, r, o.y, o.y + h, o) < .02) o.x = x; else ok = false; }
    if (!ok) { o.x = x; o.z = z; return true; } }
  return hit; }
/* 就近找一个站得下的地方 (传送/下车/生成) */
export function free(x, z, r = .4, y, R = 60) { const good = (a, b) => { const yy = y ?? groundH(a, b); return deepest(a, b, r, yy, yy + 1.7, NONE) < .01 && !wetAt(a, b, yy); }; if (good(x, z)) return [x, z]; for (let d = .5; d < R; d += d < 6 ? .5 : 2) for (let k = 0, n = Math.max(8, Math.round(d * 4)); k < n; k++) { const a = k / n * 6.2832, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (good(u, v)) return [u, v]; } return [x, z]; }
/* 从 (x,z) 出发能不能走到路上: 0.8 m 栅格漫水 */
export function reachable(x, z, R = 45) { const G = .8, n = Math.ceil(R / G), W = n * 2 + 1, seen = new Uint8Array(W * W), Q = [n * W + n]; seen[Q[0]] = 1; for (let h = 0; h < Q.length; h++) { const q = Q[h], i = q % W - n, j = (q / W | 0) - n, px = x + i * G, pz = z + j * G; const e = nearestRoad(px, pz, 6, (s) => s.c >= 3 && s.c <= 10); if (e && e.d < Math.max(.9, e.r.w / 2)) return true; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b; if (Math.abs(u) > n || Math.abs(v) > n) continue; const k = (v + n) * W + u + n; if (seen[k]) continue; seen[k] = 1; const cx = x + u * G, cz = z + v * G, y = groundH(cx, cz); if (deepest(cx, cz, .3, y, y + 1.7, NONE) < .02 && !wetAt(cx, cz, y)) Q.push(k); } } return false; }
/* 直线走廊可走 (藏点、逃跑最后一段) */
export const clearLine = (x0, z0, x1, z1, r = .3) => { const d = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(d / .5); for (let i = 1; i <= n; i++) if (depth(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n, r) > .02) return false; return !crosses(x0, z0, x1, z1); };
/* 车: 三个圆 (前中后) 的刚体; o: {x,z,y,h,v,skip}; 碰撞去掉撞击方向的速度并让车头顺墙偏转 */
export function drive(o, dt, dh) {
  const ds = o.v * dt, n = Math.max(1, Math.ceil(Math.max(Math.abs(ds) / .4, Math.abs(dh) / .06))); let hit = 0;
  const rest = (x, z, h) => { let d = 0; for (const q of [1.42, 0, -1.42]) d = Math.max(d, deepest(x + Math.cos(h) * q, z - Math.sin(h) * q, .86, o.y, o.y + 1.45, o)); return d; }; let d0 = rest(o.x, o.z, o.h);
  for (let i = 0; i < n; i++) { const x = o.x, z = o.z, h = o.h; o.h += dh / n; o.x += Math.cos(o.h) * ds / n; o.z -= Math.sin(o.h) * ds / n; let ok = false;
    for (let k = 0; k < 7; k++) { let bd = .003, bn = null, bq = 0; for (const q of [1.42, 0, -1.42]) { const d = deepest(o.x + Math.cos(o.h) * q, o.z - Math.sin(o.h) * q, .86, o.y, o.y + 1.45, o); if (d > bd) { bd = d; bn = [NX, NZ]; bq = q; } } if (!bn) { ok = true; break; } o.x += bn[0] * bd; o.z += bn[1] * bd; const f = bn[0] * Math.cos(o.h) - bn[1] * Math.sin(o.h), s = -bn[0] * Math.sin(o.h) - bn[1] * Math.cos(o.h); if (bq) o.h += Math.max(-.05, Math.min(.05, s * Math.sign(bq) * bd * .35)) ; hit = Math.max(hit, Math.abs(f)); }
    const m = (q) => [o.x + Math.cos(o.h) * q, o.z - Math.sin(o.h) * q]; if (ok && hit && crosses(x, z, o.x, o.z, o.y, 1.4) || ok && [1.9, -1.9].some((q) => { const [a, b] = m(q); return wetAt(a, b, o.y) || low(a, b, o.y); }) && ![1.9, -1.9].some((q) => wetAt(x + Math.cos(h) * q, z - Math.sin(h) * q, o.y))) ok = false;
    if (!ok && d0 > .03) { const d = rest(o.x, o.z, o.h); if (d <= d0 + .01) { d0 = d; continue; } } /* 起步时就挤在车缝里: 只许往松的方向走 */
    if (!ok) { o.x = x; o.z = z; o.h = h; o.v *= -.2; return 1; } }
  if (hit) o.v *= Math.max(0, 1 - hit * (.12 + dt * 6)); return hit; }
