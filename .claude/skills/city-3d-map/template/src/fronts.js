/* 店面几何 (后台线程用): 近景的招牌盒、檐口、壁柱、雨棚、灯、悬挂招牌、A 字板、货架与逐字排版的店招 */
import { K } from './geo.js';
import FONT from './font.json';
import META from './fronts.json';
import { look, PAL, EXTRA, AWN, LOCALE } from './city/shops.js';
const LAY = {}; META.forEach((m, i) => m.c.forEach((c) => (LAY[c] = LAY[c] || []).push(i)));
const FLOWER = META.findIndex((m) => m.t === '花店'), FRUIT = META.findIndex((m) => m.t === '水果');
const at = (t) => META.findIndex((m) => m.t === t), STAND = { 6: FRUIT, 16: FLOWER, 24: at('香料'), 23: at('软糖'), 26: at('瓷盘') };
const odds = (k, c, d) => EXTRA[k] ? EXTRA[k][c] ?? EXTRA[k].def ?? d : 0;
const BASE = (c) => c.normalize('NFD')[0];
const rn = (s, k) => { let x = Math.imul(s * 7919 + k * 104729 + 17, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
function layout(str, fi) { const F = FONT.f[fi], L = []; let w = 0; const s = F.up ? str.toLocaleUpperCase(LOCALE) : str, tr = F.up ? .05 : .015; for (const ch of s) { if (ch === ' ') { w += .27; continue; } const m = F.g[ch] || F.g[BASE(ch)]; if (!m) continue; L.push([w, m]); w += m[6] + tr; } return { L, w: Math.max(.1, w - tr), cap: F.cap }; }
/* 门面外观: 由类别 + 种子决定, 基础级与近景级用同一份结果 */
export function dress(q) {
  const k = look(q.c), r = (i) => rn(q.s + 1, i + q.c * 31), pick = (a, i) => a[Math.floor(r(i) * a.length) % a.length]; const o = { ...q, r };
  o.S = q.c === 0 ? 5 : pick(k.s, 1); if (q.w < 3.6 && o.S === 0) o.S = 1; o.pal = pick(k.p, 2); o.font = pick(k.f, 3); o.lay = q.c === 16 && FLOWER >= 0 && /flor|flower|bloom|çiçek/i.test(q.n || '') ? FLOWER : q.c && LAY[q.c] ? pick(LAY[q.c], 4) : 0; o.awn = r(5) < k.a && o.S !== 5; o.trad = o.S < 3 || o.S === 4;
  o.fh = Math.min(.62, Math.max(.44, q.hs * .17)); o.y2 = q.yg + q.hs - (o.trad ? .14 : .05); o.y1 = o.y2 - o.fh;
  if (q.n) { const T = o.T = layout(q.n, o.font), cap = o.fh * (o.S === 3 ? .5 : .54); o.em = Math.min(cap / T.cap, (q.w - (o.trad ? .75 : .45)) / T.w); o.tw = T.w * o.em / 2; } else o.tw = 0;
  return o;
}
/* 整块店面 (着色器画细节) */
export function frontQuad(g, o, P) { g.vs = 1; g.set(K.SHOP, [o.lay, o.pal, Math.min(255, Math.round(o.tw / .05))], Math.round(o.hs * 40), o.s, o.S, o.w); g.wall(...P(o.a, 0), ...P(o.a + o.w, 0), o.yg - .9, o.yg + o.hs, 0, o.yg); }
function word(g, T, em, sc, yc, d, P, col, pal, fl) {
  const EM = FONT.em, x0 = sc + T.w * em / 2, yb = yc - T.cap * em / 2; g.set(K.SIGN, col, 1, 0, fl, pal / 4);
  for (const [x, m] of T.L) { const s0 = x0 - (x + m[4]) * em, s1 = s0 - m[2] / EM * em, yt = yb + m[5] * em, y0 = yt - m[3] / EM * em, a = P(s0, d), b = P(s1, d), n = [a[0] - P(s0, d - 1)[0], a[1] - P(s0, d - 1)[1]], u0 = m[0] * .1, u1 = (m[0] + m[2]) * .1, v0 = m[1] * .1, v1 = (m[1] + m[3]) * .1; const i = g.v(a[0], y0, a[1], n[0], 0, n[1], u0, v1); g.v(b[0], y0, b[1], n[0], 0, n[1], u1, v1); g.v(b[0], yt, b[1], n[0], 0, n[1], u1, v0); g.v(a[0], yt, a[1], n[0], 0, n[1], u0, v0); g.t(i, i + 1, i + 2); g.t(i, i + 2, i + 3); }
}
/* 贴墙长盒: 沿墙 s0..s1, 离墙 d0..d1 */
function slab(g, P, s0, s1, d0, d1, y0, y1, bottom = true) {
  const a = P(s0, d1), b = P(s1, d1), c = P(s1, d0), e = P(s0, d0); g.wall(...a, ...b, y0, y1); g.wall(...b, ...c, y0, y1); g.wall(...e, ...a, y0, y1); g.poly([[a[0], y1, a[1]], [e[0], y1, e[1]], [c[0], y1, c[1]], [b[0], y1, b[1]]]); if (bottom) g.poly([[a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [e[0], y0, e[1]]]);
}
const FL = [[190, 40, 70], [200, 90, 160], [220, 190, 60], [230, 226, 220], [150, 60, 170]];
export function frontDetail(g, o, Pw, u, n) {
  const { r, w, yg, y1, y2, trad } = o, P = (s, d) => Pw(o.a + s, d), [cB, cT, cF] = PAL[o.pal]; g.vs = 1; if (o.S === 5 && !o.n && r(20) < .5) return;
  const plain = (c) => g.set(K.PLAIN, c), top = yg + o.hs, dp = trad ? .13 : .08, e = trad ? .05 : .02;
  // 招牌盒: 正面用招牌材质 (与字同底色)
  plain(cB); slab(g, P, e, w - e, 0, dp - .004, y1, y2); g.set(K.SIGN, cT, 1, 0, 2, o.pal / 4); g.wall(...P(e, dp), ...P(w - e, dp), y1, y2);
  if (o.n) word(g, o.T, o.em, w / 2, (y1 + y2) / 2, dp + .034, P, cT, o.pal, (EXTRA.lit ? r(21) < EXTRA.lit : o.S === 3 && r(21) < .5) ? 1 : 0);
  if (trad) { plain(cF.map((v) => v * 1.06)); slab(g, P, 0, w, 0, .24, y2, y2 + .07); slab(g, P, 0, w, 0, .17, y2 + .07, y2 + .14, false); slab(g, P, .1, w - .1, 0, .1, y1 - .07, y1);
    plain(cF); for (const s of [0, w - .19]) { slab(g, P, s, s + .19, 0, .085, yg - .5, y1, false); slab(g, P, s, s + .19, 0, .22, y1 - .1, y2, true); slab(g, P, s - .0, s + .19, 0, .12, yg - .5, yg + .24, false); } }
  // 灯
  if (o.n && trad && r(22) < EXTRA.lamp) { const m = Math.max(2, Math.round(w / 1.9)); for (let k = 0; k < m; k++) { const s = (k + .5) * w / m, q = P(s, .52); g.set(K.METAL, [24, 24, 26]); slab(g, P, s - .012, s + .012, .1, .5, y2 + .3, y2 + .325, false); g.lathe(...q, [[.095, y2 + .2], [.03, y2 + .33]], 6, false); } }
  // 雨棚
  if (o.awn) { const col = r(23) < .55 ? cF : AWN[Math.floor(r(24) * AWN.length)], y = y1 - .02, D = 1.05 + r(25) * .5, dr = .42 + r(26) * .15, a = P(.12, .06), b = P(w - .12, .06), c = P(w - .12, D), d = P(.12, D); g.set(K.AWNING, col, 1, r(27) < .5 ? 100 : 200); g.poly([[a[0], y, a[1]], [d[0], y - dr, d[1]], [c[0], y - dr, c[1]], [b[0], y, b[1]]].reverse(), [u[0], 0, u[1]]); g.wall(...d, ...c, y - dr - .2, y - dr); g.set(K.METAL, [60, 60, 62]); for (const s of [.2, w - .2]) slab(g, P, s - .012, s + .012, .05, D - .02, y - dr - .02, y - dr + .005, false); }
  // 悬挂招牌: 首字母双面圆牌
  if (o.n && r(28) < odds('hang', o.c, .08)) { const s = r(29) < .5 ? .1 : w - .1, y = y2 + .95, Q = (a, d) => [P(s, 0)[0] + n[0] * a + u[0] * d, P(s, 0)[1] + n[1] * a + u[1] * d]; g.set(K.METAL, [22, 22, 24]); slab(g, P, s - .015, s + .015, 0, 1.02, y + .1, y + .13, false);
    const T = layout([...o.n.replace(/^the /i, '')][0], o.font); plain(cF); g.box(...Q(.6, 0), .34, .028, y - .72, y + .02, n); for (const sd of [1, -1]) { const Z = (a, d) => sd > 0 ? Q(.6 - a, .03 + d) : Q(.6 + a, -.03 - d); g.set(K.SIGN, cT, 1, 0, 2, o.pal / 4); const p = Z(-.31, 0), q = Z(.31, 0); g.wall(...p, ...q, y - .69, y - .01); if (T.L.length) word(g, T, .36 / T.cap, 0, y - .35, .012, (a, d) => Z(a, d), cT, o.pal, 0); } }
  // 理发店转筒
  if (o.c === 13 && /barber|berber|kuaför|erkek/i.test(o.n) ) { const q = P(w - .32, .2); for (let k = 0; k < 7; k++) { plain([[186, 28, 30], [240, 240, 238], [30, 54, 140], [240, 240, 238]][k % 4]); g.lathe(...q, [[.075, yg + 1.5 + k * .1], [.075, yg + 1.6 + k * .1]], 8); } g.set(K.METAL, [180, 180, 184]); for (const y of [1.42, 2.2]) g.lathe(...q, [[.095, yg + y], [.095, yg + y + .08]], 8, false); }
  // 花篮
  if (r(30) < odds('basket', o.c, .03)) { const m = Math.max(2, Math.round(w / 2.4)); for (let k = 0; k < m; k++) { const q = P((k + .5) * w / m, .5), y = y2 + .62; g.set(K.METAL, [24, 24, 26]); slab(g, P, (k + .5) * w / m - .012, (k + .5) * w / m + .012, 0, .5, y + .42, y + .445, false); g.set(K.CLOTH, [52, 40, 30]); g.lathe(...q, [[.05, y - .14], [.2, y]], 7); g.set(K.CLOTH, [62, 98, 42]); g.lathe(...q, [[.2, y - .1], [.27, y + .04], [.2, y + .2], [.01, y + .27]], 7); const f = Math.floor(r(31 + k) * 5); for (let j = 0; j < 13; j++) { const a = j * 2.4 + k, h = (j % 5) / 4, R = .27 - .16 * h * h, x = q[0] + Math.cos(a) * R, z = q[1] + Math.sin(a) * R, Y = y - .08 + h * .28; g.set(K.CLOTH, FL[(f + (j % 3 ? 0 : 1)) % 5]); g.lathe(x, z, [[.005, Y - .045], [.055, Y], [.005, Y + .045]], 5); } } }
  // A 字板
  if (o.n && !o.lane && r(32) < odds('board', o.c, .05)) { const s = .8 + r(33) * (w - 1.6), a = r(34) * .8 - .4, c = [u[0] * Math.cos(a) + n[0] * Math.sin(a), u[1] * Math.cos(a) + n[1] * Math.sin(a)], m = P(s, 1.55), t = [-c[1], c[0]]; for (const sd of [1, -1]) for (const [h, z, col] of [[.32, 0, [92, 62, 38]], [.27, .008, [24, 26, 26]]]) { plain(col); const k = h === .32 ? 0 : .06, L = (x, y) => { const f = (.26 * (1 - y) + z) * sd; return [m[0] + c[0] * x + t[0] * f, yg + .02 + y * .95, m[1] + c[1] * x + t[1] * f]; }; g.poly([L(-h, k), L(h, k), L(h, 1 - k), L(-h, 1 - k)]); } }
  // 竖向灯箱: 垂直于墙, 店名首词逐字竖排, 双面
  if (o.n && r(36) < odds('light', o.c, 0)) { const W1 = [...(o.n.split(/\s+/).find((q) => q.replace(/[^\p{L}\d]/gu, '').length > 2) || o.n)].filter((c) => /[\p{L}\d]/u.test(c)).slice(0, 10), G = W1.map((ch) => layout(ch, o.font === 4 ? 3 : o.font)).filter((t) => t.L.length), m = G.length; if (m > 1) { const c = .3, H = m * (c + .1) + .16, s = r(37) < .5 ? .22 : w - .22, yb = y2 + .55, hw = .27, Q = (a, d) => [P(s, 0)[0] + n[0] * a + u[0] * d, P(s, 0)[1] + n[1] * a + u[1] * d];
    g.set(K.METAL, [70, 72, 76]); for (const y of [yb + .25, yb + H - .25]) slab(g, P, s - .02, s + .02, 0, .2, y, y + .04, false); plain(cB); g.box(...Q(.2 + hw, 0), hw, .075, yb, yb + H, n);
    for (const sd of [1, -1]) { const Z = (a, d) => sd > 0 ? Q(.2 + hw - a, .078 + d) : Q(.2 + hw + a, -.078 - d), A = Z(-hw + .015, 0), B = Z(hw - .015, 0); g.set(K.SIGN, cT, 1, 0, 3, o.pal / 4); g.wall(...A, ...B, yb + .02, yb + H - .02); G.forEach((T, k) => word(g, T, Math.min(c / T.cap, .44 / T.w), 0, yb + H - .08 - (k + .5) * (c + .1), .03, Z, cT, o.pal, 1)); } } }
  // 店外斜面货架: 水果 / 鲜花 / 香料 / 糖果 / 瓷器
  if (o.S !== 5 && !o.lane && r(35) < (EXTRA.stand[o.c] || 0)) { const L = o.c === 16 && o.lay !== FLOWER ? -1 : STAND[o.c] ?? -1, dl = o.S === 1 ? 1 : 0, m = w * .5 - .85, s0 = dl ? .3 : w - .3 - m; if (L >= 0 && m > 1) { const D = .95, y = yg + 1.02, z = yg + .5, a = P(s0, .12), b = P(s0 + m, .12), c = P(s0 + m, D), d = P(s0, D); g.set(K.GOODS, [L, 0, 0]); const nn = [n[0] * .5, .86, n[1] * .5], sl = Math.hypot(.83, .52); const i = g.v(a[0], y, a[1], ...nn, 0, sl); g.v(b[0], y, b[1], ...nn, m, sl); g.v(c[0], z, c[1], ...nn, m, 0); g.v(d[0], z, d[1], ...nn, 0, 0); g.t(i, i + 1, i + 2); g.t(i, i + 2, i + 3); plain([120, 84, 52]); slab(g, P, s0 - .03, s0 + m + .03, D - .03, D + .02, z - .22, z + .04); g.set(K.PLAIN, [60, 74, 52]); g.wall(...d, ...c, yg - .3, z - .22); g.wall(...c, ...b, yg - .3, z - .05); g.wall(...a, ...d, yg - .3, z - .05); } }
}
/* 独立标志牌上的一行字 (路牌/校牌): P(s, d) 与墙同约定, em 为字高系数 */
export function signText(g, str, fi, h, sc, yc, d, P, col, pal, maxW, fl = 0) { const T = layout(str, fi); word(g, T, Math.min(h / T.cap, maxW / T.w), sc, yc, d, P, col, pal, fl); }
