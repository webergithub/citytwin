/* 奥斯曼清真寺参数化生成器 + 手工地标。坐标为瓦片局部坐标 (米), y 为世界高度 */
import { K, hash } from './geo.js';
const ST = [214, 204, 184], LEAD = [138, 148, 154], WH = [226, 220, 206], GOLD = [214, 176, 84];
export function finial(g, x, z, y, s) { g.set(K.GOLD, GOLD); g.lathe(x, z, [[.1 * s, y], [.12 * s, y + .4 * s], [.32 * s, y + .7 * s], [.12 * s, y + 1 * s], [.24 * s, y + 1.25 * s], [.08 * s, y + 1.5 * s], [.02, y + 2.6 * s]], 6); }
export function minaret(g, x, z, y0, h, balc = 1, r = Math.max(1.1, h * .029)) {
  const seg = 12, bh = h * .2; g.set(K.ASHLAR, WH, 1, 7);
  g.box(x, z, r * 1.45, r * 1.45, y0 - 2, y0 + bh * .7, [1, 0], false);
  g.lathe(x, z, [[r * 1.75, y0 + bh * .7], [r * 1.05, y0 + bh]], 8, false);
  const top = y0 + h * .8; const p = [[r, y0 + bh]]; const bs = [];
  for (let i = 0; i < balc; i++) bs.push(y0 + h * (.8 - .17 * (balc - 1 - i) - .07));
  for (const b of bs) p.push([r * .95, b - 1.6], [r * 1.3, b - .9], [r * 1.75, b], [r * 1.75, b + 1.05], [r * 1.62, b + 1.05], [r * 1.62, b + .1], [r * .88, b + .1]);
  p.push([r * .82, top], [r * 1.02, top + .15]); g.lathe(x, z, p, seg, false);
  g.set(K.LEAD, LEAD); g.lathe(x, z, [[r * 1.02, top + .15], [r * .06, y0 + h]], seg, false); finial(g, x, z, y0 + h - .2, .7);
}
const NAMED = [
  [/s[üu]leymaniye camii/i, { d: 26.5, H: 53, semi: 2, min: 4, mh: 74, mb: 3, cy: 1 }],
  [/^yeni cami(i)?$|eminönü yeni/i, { d: 17.5, H: 36, semi: 4, min: 2, mh: 52, mb: 3, cy: 1 }],
  [/^fatih camii/i, { d: 26, H: 44, semi: 4, min: 2, mh: 60, mb: 2, cy: 1 }],
  [/[şs]ehzade.*cam/i, { d: 19, H: 37, semi: 4, min: 2, mh: 55, mb: 2, cy: 1 }],
  [/beyaz[ıi]t camii/i, { d: 16.8, H: 36, semi: 2, min: 2, mh: 48, mb: 1, cy: 1 }],
  [/r[üu]stem pa[şs]a cam/i, { d: 15.2, H: 23, semi: 0, min: 1, mh: 36, mb: 1 }],
  [/nuruosmaniye/i, { d: 25.4, H: 43.5, semi: 0, min: 2, mh: 56, mb: 2 }],
  [/laleli cam/i, { d: 12.5, H: 25, semi: 0, min: 2, mh: 38, mb: 1 }],
  [/mihrimah/i, { d: 18, H: 34, semi: 0, min: 1, mh: 40, mb: 1 }],
  [/yavuz.*selim cam|sultan selim cam/i, { d: 24.5, H: 32.5, semi: 0, min: 2, mh: 42, mb: 1, cy: 1 }],
  [/ortaköy|mecidiye cam/i, { d: 12.3, H: 25, semi: 0, min: 2, mh: 36, mb: 2, slim: 1 }],
  [/bezm-?i? ?[aâ]lem|dolmabah[çc]e cam/i, { d: 12, H: 27, semi: 0, min: 2, mh: 40, mb: 1, slim: 1 }],
  [/k[ıi]l[ıi][çc] ali/i, { d: 12.7, H: 24, semi: 2, min: 1, mh: 36, mb: 1 }],
  [/nusretiye/i, { d: 14, H: 33, semi: 0, min: 2, mh: 45, mb: 2, slim: 1 }],
  [/taksim cam/i, { d: 26, H: 58, semi: 0, min: 2, mh: 61, mb: 2 }],
  [/yeni valide|valide-?i? ?cedid|valide cam/i, { d: 14, H: 27, semi: 0, min: 2, mh: 38, mb: 2 }],
  [/eyüp sultan/i, { d: 17.5, H: 33, semi: 2, min: 2, mh: 44, mb: 2, cy: 1 }],
  [/sokullu|sokollu/i, { d: 13, H: 24, semi: 0, min: 1, mh: 34, mb: 1 }],
];
export function mosque(g, m, ox, oz, hAt) {
  const c = m.r.map((p) => [p[0] - ox, p[1] - oz]); const cx = (c[0][0] + c[2][0]) / 2, cz = (c[0][1] + c[2][1]) / 2;
  // 朝麦加方向 151.6° (x 东 z 南)
  const qa = 151.6 * Math.PI / 180, qd = [Math.sin(qa), -Math.cos(qa)];
  const e0 = [c[1][0] - c[0][0], c[1][1] - c[0][1]], e1 = [c[2][0] - c[1][0], c[2][1] - c[1][1]];
  const l0 = Math.hypot(...e0), l1 = Math.hypot(...e1); const u0 = [e0[0] / l0, e0[1] / l0], u1 = [e1[0] / l1, e1[1] / l1];
  let f, W, L; if (Math.abs(u0[0] * qd[0] + u0[1] * qd[1]) > Math.abs(u1[0] * qd[0] + u1[1] * qd[1])) { f = u0; L = l0; W = l1; } else { f = u1; L = l1; W = l0; }
  if (f[0] * qd[0] + f[1] * qd[1] < 0) f = [-f[0], -f[1]];
  const s = [-f[1], f[0]]; // 右手侧
  const at = (a, b) => [cx + s[0] * a + f[0] * b, cz + s[1] * a + f[1] * b];
  const nm = NAMED.find(([re]) => re.test(m.n)); let P = nm ? { ...nm[1] } : null; const sm = Math.min(W, L);
  if (P && (P.d > sm * .85 || m.a < 160)) P = null;
  let y = -1e9; for (const p of [[0, 0], [-W / 2, -L / 2], [W / 2, -L / 2], [W / 2, L / 2], [-W / 2, L / 2]]) { const q = at(...p); y = Math.max(y, hAt(q[0] + ox, q[1] + oz)); }
  const y0 = Math.min(...m.f.map((p) => hAt(p[0], p[1]))) - 1.5; y = Math.min(y, y0 + 6);
  const sd = m.i * 37 & 255, rnd = (k) => hash(m.i * 131 + k);
  if (!P) P = { d: sm * (.62 + rnd(1) * .14), H: 0, semi: sm > 26 ? 2 : 0, min: sm > 24 ? 2 : 1, mh: Math.min(46, 17 + sm * .75 + rnd(2) * 4), mb: sm > 22 ? 2 : 1, cy: L > W * 1.5 && m.a > 900 };
  const small = sm < 11;
  if (!P.H) P.H = Math.min(P.d * .5 + P.d * .55 + 5, 36);
  const court = P.cy && L > W * 1.35; const HL = court ? Math.min(L * .55, W * 1.08) : L; const hb = (L - HL) / 2; // 主厅中心偏向朝拜端
  const A = (a, b) => at(a, b + hb); const R = P.d / 2, top = y + P.H, domeH = R * .82, drumH = Math.max(1.6, R * .32), yD = top - domeH - drumH; // 鼓座底
  const hallH = small ? 6 + rnd(3) * 2 : Math.max(5, (yD - y) * (P.semi ? .52 : .66)), yh = y + hallH;
  const stone = m.a > 350 || rnd(5) < .6 ? ST : [[232, 224, 205], [214, 186, 150], [226, 214, 196]][m.i % 3];
  g.set(K.STONE, stone, Math.max(1, Math.round(hallH / 5)), sd);
  let q = A(0, 0);
  if (small && rnd(6) < .55) { // 小型社区清真寺: 坡屋顶
    g.box(...q, W / 2, HL / 2, y0, yh, s, false); g.set(K.TILE, [178, 96, 70]); const a = A(-W / 2 - .4, -HL / 2 - .4), b = A(W / 2 + .4, -HL / 2 - .4), c2 = A(W / 2 + .4, HL / 2 + .4), d = A(-W / 2 - .4, HL / 2 + .4), t = A(0, 0), ry = yh + sm * .28; const v3 = (p, yy) => [p[0], yy, p[1]];
    for (const [i, j] of [[a, b], [b, c2], [c2, d], [d, a]]) g.poly([v3(i, yh), v3(j, yh), v3(t, ry)]);
  } else {
    g.box(...q, W / 2, HL / 2, y0, yh, s, true, K.LEAD);
    g.set(K.PLAIN, stone); g.box(...q, W / 2 + .25, HL / 2 + .25, yh - .5, yh + .25, s, true, K.LEAD);
    // 上层方体
    const r2 = Math.min(R * 1.16, W / 2 - .3, HL / 2 - .3); g.set(K.STONE, stone, 1, sd + 1); g.box(...q, r2, r2, yh, yD, s, true, K.LEAD);
    if (P.semi) { // 半穹顶 + 角穹
      const dirs = P.semi === 4 ? [[0, 1], [0, -1], [1, 0], [-1, 0]] : [[0, 1], [0, -1]]; const ang = Math.atan2(s[1], s[0]);
      for (const [a, b] of dirs) { const sr = Math.min(R * .94, (a ? W / 2 : HL / 2) - r2 * .55); const p = A(a * r2 * .98, b * r2 * .98), th = Math.atan2(s[1] * a + f[1] * b, s[0] * a + f[0] * b); const ys = yD - drumH * .2 - sr * .8;
        g.set(K.STONE, stone, 1, sd + 2); g.lathe(...p, [[sr, yh - .5], [sr, ys]], 16, false, th - Math.PI / 2, th + Math.PI / 2); g.set(K.LEAD, LEAD); g.dome(...p, sr * 1.03, ys, sr * .8, 16, th - Math.PI / 2, th + Math.PI / 2);
        for (const e of [-1, 1]) { const er = sr * .42, ep = [p[0] + Math.cos(th + e * .85) * sr * .78, p[1] + Math.sin(th + e * .85) * sr * .78]; g.set(K.LEAD, LEAD); g.dome(...ep, er, yh + .2, er * .85, 12); } }
      if (P.semi === 2) for (const a of [-1, 1]) for (let i = -1; i <= 1; i++) { const r = Math.min((W / 2 - r2) * .42, HL * .12); if (r > 1) { const p = A(a * (r2 + (W / 2 - r2) / 2), i * r2 * .85); g.set(K.STONE, stone, 1, 3); g.lathe(...p, [[r, yh], [r, yh + 1.4]], 12, false); g.set(K.LEAD, LEAD); g.dome(...p, r * 1.04, yh + 1.4, r * .8, 14); } }
    }
    const cr = Math.min(W / 2, HL / 2) - R * .86; // 四角小穹 / 重量塔
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      if (cr > 2.2) { const r = Math.min(cr * .42, R * .34), p = A(a * (W / 2 - r * 1.25), b * (HL / 2 - r * 1.25)); g.set(K.STONE, stone, 1, 5); g.lathe(...p, [[r, yh], [r, yh + r * .5]], 12, false); g.set(K.LEAD, LEAD); g.dome(...p, r * 1.04, yh + r * .5, r * .8, 14); }
      const tr = Math.max(.7, R * .13), p2 = A(a * r2 * .92, b * r2 * .92); g.set(K.ASHLAR, stone); g.lathe(...p2, [[tr, yh], [tr, yD + drumH * .9]], 8, false); g.set(K.LEAD, LEAD); g.dome(...p2, tr * 1.15, yD + drumH * .9, tr * 1.5, 8);
    }
    const seg = R > 5 ? 32 : 20; g.set(K.STONE, stone, 1, 77, 8); g.lathe(...q, [[R * 1.04, yD], [R * 1.04, yD + drumH]], seg, false);
    g.set(K.PLAIN, stone); g.lathe(...q, [[R * 1.09, yD + drumH - .35], [R * 1.09, yD + drumH]], seg, false);
    if (R > 4) for (let i = 0; i < 12; i++) { const th = i / 12 * Math.PI * 2 + .13; g.set(K.ASHLAR, stone); g.box(q[0] + Math.cos(th) * R * 1.09, q[1] + Math.sin(th) * R * 1.09, R * .07, R * .05, yD, yD + drumH * .92, [Math.cos(th), Math.sin(th)]); }
    g.set(K.LEAD, LEAD); g.dome(...q, R * 1.06, yD + drumH, domeH, seg); finial(g, ...q, top - .15, Math.max(.7, R * .16));
    // 前廊 (son cemaat) 小穹顶列
    const n = Math.max(3, Math.round(W / Math.max(4, sm * .2)) | 1), bw = W / n; 
    if (!court && sm > 12) for (let i = 0; i < n; i++) { const p = A((i - (n - 1) / 2) * bw, -HL / 2 - bw * .5); portico(g, p, bw / 2, y, yh - y > 7 ? 5.2 : 3.6, s, stone); }
    if (court) { // 庭院: 回廊 + 泉亭
      const CL = L - HL, cc = [0, -HL / 2 - CL / 2]; const nb = Math.max(3, Math.round(CL / bw)); const hh = Math.min(7, hallH * .6); const bl = CL / nb;
      const pc = A(...cc); g.set(K.STONE, stone, 1, sd + 9);
      const O = [[-W / 2, -CL / 2], [W / 2, -CL / 2], [W / 2, CL / 2], [-W / 2, CL / 2]].map((p) => A(p[0], cc[1] + p[1]));
      for (const [i, j] of [[0, 1], [1, 2], [3, 0]]) { // 三面院墙各开一座大门 (真的能走进庭院), 门洞对着正中一跨
        const a = O[j], b = O[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o = i === 0 ? 0 : (Math.floor(nb / 2) - (nb - 1) / 2) * bl * (i === 1 ? -1 : 1), c0 = l / 2 + o, hw = 1.7, gh = Math.min(4.4, hh - 1.2), Q = (t) => [a[0] + u[0] * t, a[1] + u[1] * t];
        g.set(K.STONE, stone, 1, sd + 9); g.len = l; g.wall(...a, ...Q(c0 - hw), y0, y + hh); g.wall(...Q(c0 + hw), ...b, y0, y + hh); g.wall(...Q(c0 - hw), ...Q(c0 + hw), y + gh, y + hh);
        g.set(K.ASHLAR, WH); for (const e of [-1, 1]) g.box(...Q(c0 + e * (hw + .55)), .55, .6, y0, y + hh + 1.5, u); g.box(...Q(c0), hw + .05, .6, y + gh, y + hh + 1.5, u); g.box(...Q(c0), hw + 1.3, .72, y + hh + 1.5, y + hh + 1.85, u); }
      g.set(K.STONE, stone, 1, sd + 9);
      for (let i = 0; i < n; i++) for (const e of [0, nb - 1]) portico(g, A((i - (n - 1) / 2) * bw, cc[1] + (e - (nb - 1) / 2) * bl), Math.min(bw, bl) / 2, y, hh - .3, s, stone, 1);
      for (let e = 1; e < nb - 1; e++) for (const i of [0, n - 1]) portico(g, A((i - (n - 1) / 2) * bw, cc[1] + (e - (nb - 1) / 2) * bl), Math.min(bw, bl) / 2, y, hh - .3, s, stone, 1);
      g.set(K.ASHLAR, WH); g.lathe(...pc, [[2.6, y - 1], [2.6, y + 3.2]], 6, false); g.set(K.LEAD, LEAD); g.dome(...pc, 3, y + 3.2, 1.8, 12);
    }
  }
  // 宣礼塔
  const pos = []; if (m.m.length) for (const p of m.m) pos.push([p[0] - ox, p[1] - oz]);
  const mr = 1.6; const cand = court ? [[1, -HL / 2], [-1, -HL / 2], [1, -HL / 2 - (L - HL)], [-1, -HL / 2 - (L - HL)]] : [[1, -HL / 2], [-1, -HL / 2], [1, HL / 2], [-1, HL / 2]];
  for (let i = pos.length; i < P.min; i++) pos.push(A(cand[i][0] * (W / 2 - mr * .3), cand[i][1] + mr * .3));
  pos.slice(0, 6).forEach((p, i) => minaret(g, p[0], p[1], Math.min(y, hAt(p[0] + ox, p[1] + oz) + 1), P.mh * (P.min === 4 && i > 1 ? .74 : 1), P.min === 4 && i > 1 ? 2 : P.mb, P.slim ? P.mh * .024 : undefined));
}
function portico(g, p, r, y, h, a, stone, inner) {
  g.set(K.ASHLAR, WH); const c = r * .92; for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) g.lathe(p[0] + a[0] * c * i - a[1] * c * j, p[1] + a[1] * c * i + a[0] * c * j, [[.3, y - 1], [.26, y + h * .66], [.45, y + h * .72]], 6, false);
  g.set(K.PLAIN, stone); g.box(...p, r, r, y + h * .72, y + h, a, true, K.LEAD); g.set(K.LEAD, LEAD); g.dome(...p, r * .84, y + h, r * .62, 12);
}
/* ---------------- 手工地标 ---------------- */
export function galata(g, x, z, y) {
  const st = [196, 182, 156]; g.set(K.ASHLAR, st, 9, 3); const r = 8.2;
  g.lathe(x, z, [[r + .5, y - 3], [r + .5, y + 1.2], [r, y + 1.2], [r, y + 14], [r + .25, y + 14], [r + .25, y + 14.6], [r, y + 14.6], [r, y + 28], [r + .25, y + 28], [r + .25, y + 28.6], [r, y + 28.6], [r, y + 40]], 40, false);
  for (const [yy, n, w, h] of [[8, 8, .8, 1.6], [17, 10, .9, 1.9], [23, 10, .9, 1.9], [32, 14, 1, 2.4], [36.5, 14, 1, 1.8]]) for (let i = 0; i < n; i++) { const t = i / n * 6.2832 + .1; g.set(K.GLASS, [40, 46, 52]); g.box(x + Math.cos(t) * (r - .25), z + Math.sin(t) * (r - .25), .35, w / 2, y + yy, y + yy + h, [Math.cos(t), Math.sin(t)]); }
  g.set(K.ASHLAR, st, 1, 3); g.lathe(x, z, [[r, y + 40], [r + .7, y + 40.6], [r + 1.5, y + 41.2], [r + 1.5, y + 41.6]], 40, false);
  g.set(K.METAL, [70, 70, 72]); g.lathe(x, z, [[r + 1.45, y + 41.6], [r + 1.45, y + 42.7]], 40, false); g.set(K.PLAIN, st); g.lathe(x, z, [[r + 1.5, y + 41.6], [r - 1.2, y + 41.62]], 40, false);
  g.set(K.STONE, st, 1, 9, 8); g.lathe(x, z, [[r - 1.2, y + 41.6], [r - 1.2, y + 47]], 40, false); g.set(K.PLAIN, st); g.lathe(x, z, [[r - .7, y + 47], [r - .7, y + 47.6]], 40, false);
  g.set(K.LEAD, [112, 122, 134]); g.lathe(x, z, [[r - .2, y + 47.3], [.7, y + 60.5]], 40, false); g.set(K.ASHLAR, st); g.lathe(x, z, [[.7, y + 60.2], [.7, y + 61.6]], 8, false); g.set(K.LEAD, [112, 122, 134]); g.lathe(x, z, [[.9, y + 61.6], [.05, y + 64]], 8, false); finial(g, x, z, y + 63.8, 1);
}
export function maiden(g, x, z) {
  const a = [.96, .28], st = [232, 226, 212]; g.set(K.ASHLAR, [176, 168, 150]); g.lathe(x, z, [[21, -4], [20, 1.6], [0.1, 1.62]], 14, false);
  const at = (u, v) => [x + a[0] * u - a[1] * v, z + a[1] * u + a[0] * v];
  g.set(K.STONE, st, 2, 4); g.box(...at(0, 0), 10, 7.5, 1, 7.2, a, true, K.FLAT); g.set(K.PLAIN, st); g.box(...at(0, 0), 10.3, 7.8, 6.9, 7.5, a, false);
  for (let i = -4; i <= 4; i++) for (const s of [-1, 1]) g.box(...at(i * 2.4, s * 7.5), .6, .3, 7.4, 8.4, a);
  g.set(K.STONE, st, 3, 6); g.box(...at(-4.5, 0), 3.2, 3.2, 7, 16, a, false); g.set(K.PLAIN, st); g.box(...at(-4.5, 0), 4, 4, 16, 16.5, a); g.set(K.STONE, st, 1, 6); g.lathe(...at(-4.5, 0), [[2.5, 16.5], [2.5, 19.6]], 8, false);
  g.set(K.LEAD, LEAD); g.dome(...at(-4.5, 0), 2.9, 19.6, 2.2, 16); g.lathe(...at(-4.5, 0), [[.5, 21.6], [.05, 23.4]], 8); g.set(K.METAL, [230, 230, 230]); g.lathe(...at(-4.5, 0), [[.08, 23], [.05, 31]], 5);
  g.set(K.TILE, [178, 96, 70]); const c = [at(1, -7), at(9.6, -7), at(9.6, 7), at(1, 7)], r = [at(5.3, -4), at(5.3, 4)], v = (p, y) => [p[0], y, p[1]];
  g.poly([v(c[1], 7.6), v(c[0], 7.6), v(r[0], 10)]); g.poly([v(c[3], 7.6), v(c[2], 7.6), v(r[1], 10)]); g.poly([v(c[2], 7.6), v(c[1], 7.6), v(r[0], 10), v(r[1], 10)]); g.poly([v(c[0], 7.6), v(c[3], 7.6), v(r[1], 10), v(r[0], 10)]);
}
export function tower(g, x, z, y, o) { // 钟楼 / 火警塔: 分层收分
  let yy = y - 1; for (const [r, h, seg, k, col] of o.tiers) { g.set(k, col || [222, 214, 198], Math.max(1, Math.round(h / 4)), 11); if (seg === 4) g.box(x, z, r, r, yy, yy + h, o.a || [1, 0], true, K.PLAIN); else g.lathe(x, z, [[r, yy], [r * .97, yy + h], [.05, yy + h + .02]], seg, false); yy += h; g.set(K.PLAIN, col || [222, 214, 198]); if (seg === 4) g.box(x, z, r + .35, r + .35, yy - .5, yy, o.a || [1, 0]); else g.lathe(x, z, [[r + .5, yy - .6], [r + .5, yy], [.05, yy + .02]], seg, false); }
  g.set(K.LEAD, LEAD); if (o.cap) g.lathe(x, z, [[o.cap[0], yy], [.05, yy + o.cap[1]]], 8, false); finial(g, x, z, yy + (o.cap ? o.cap[1] : 0) - .2, 1);
}
export function obelisk(g, x, z, y) { g.set(K.ASHLAR, [220, 214, 200]); g.box(x, z, 2.2, 2.2, y - 1, y + 2.2); g.box(x, z, 1.6, 1.6, y + 2.2, y + 4.2); g.set(K.PLAIN, [196, 150, 132]); g.lathe(x, z, [[1.6, y + 4.6], [1.15, y + 22.6], [.02, y + 24.4]], 4, false, Math.PI / 4, Math.PI / 4 + 6.2832); }
export function suspension(g, A, B, o) { // 悬索桥: A,B 为桥塔处 [x,z], 单位世界; o {deck,towerH,w,ext:[a,b]}
  const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz), d = [dx / L, dz / L], n = [-d[1], d[0]]; const at = (t, s) => [A[0] + d[0] * t + n[0] * s, A[1] + d[1] * t + n[1] * s]; const col = [168, 176, 182];
  const y = (t) => o.deck + 2.5 * (1 - ((t - L / 2) / (L / 2)) ** 2) * (t > 0 && t < L ? 1 : 0); const pts = []; for (let t = -o.ext[0]; t <= L + o.ext[1]; t += 20) { const p = at(t, 0); pts.push([p[0], y(t), p[1]]); }
  g.set(K.FLAT, [92, 94, 98]); g.strip(pts, o.w, K.FLAT, 3); 
  for (const s of [-1, 1]) for (let t = -o.ext[0]; t < L + o.ext[1] - 1; t += 20) { g.set(K.METAL, [190, 60, 50]); const a = at(t, s * o.w * .49), b = at(t + 20, s * o.w * .49); g.wall(...a, ...b, y(t) + .1, y(t) + 1.2); }
  for (const t of [0, L]) { const ang = d; g.set(K.METAL, col); for (const s of [-1, 1]) { const p = at(t, s * (o.w * .5 + 1.5)); g.box(...p, 2.6, 2, -3, o.towerH, ang); } for (const yy of [o.deck - 6, o.deck + (o.towerH - o.deck) * .5, o.towerH - 6]) { const p = at(t, 0); g.box(...p, 1.7, o.w * .5 + 1.5, yy, yy + 4.5, ang); } }
  g.set(K.METAL, [206, 210, 212]); const tube = (p, q, r) => { const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; const h = [-d[1] * r, 0, d[0] * r]; g.poly([[p[0] - h[0], p[1], p[2] - h[2]], [q[0] - h[0], q[1], q[2] - h[2]], [q[0] + h[0], q[1], q[2] + h[2]], [p[0] + h[0], p[1], p[2] + h[2]]]); g.poly([[p[0], p[1] - r, p[2]], [q[0], q[1] - r, q[2]], [q[0], q[1] + r, q[2]], [p[0], p[1] + r, p[2]]]); g.poly([[p[0], p[1] + r, p[2]], [q[0], q[1] + r, q[2]], [q[0], q[1] - r, q[2]], [p[0], p[1] - r, p[2]]]); };
  const cab = (t) => t < 0 ? o.towerH + (o.towerH - o.deck - 2) * t / o.ext[0] * 1 : t > L ? o.towerH - (o.towerH - o.deck - 2) * (t - L) / o.ext[1] : o.deck + 5 + (o.towerH - o.deck - 5) * ((t - L / 2) / (L / 2)) ** 2;
  for (const s of [-1, 1]) { const w = s * (o.w * .5 + 1.2); let pr = null; for (let t = -o.ext[0]; t <= L + o.ext[1] + .1; t += 18) { const p = at(t, w), q = [p[0], cab(t), p[1]]; if (pr) tube(pr, q, .42); if (t > 4 && t < L - 4) tube([p[0], y(t), p[1]], [p[0] + .01, cab(t), p[1]], .09); pr = q; } }
}
export function cableStayed(g, A, B, o) { // 金角湾地铁桥
  const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz), d = [dx / L, dz / L], n = [-d[1], d[0]]; const at = (t, s) => [A[0] + d[0] * t + n[0] * s, A[1] + d[1] * t + n[1] * s]; const pts = []; for (let t = 0; t <= L + 1; t += L / 24) { const p = at(t, 0); pts.push([p[0], o.y[0] + (o.y[1] - o.y[0]) * t / L, p[1]]); }
  const Y = (t) => o.y[0] + (o.y[1] - o.y[0]) * t / L; g.set(K.FLAT, [196, 198, 200]); g.strip(pts, 13, K.FLAT, 2.2); g.set(K.METAL, [226, 228, 230]);
  for (const t of o.t) { const p = at(t, 0); g.lathe(...p, [[2.1, -4], [1.7, Y(t)], [1.1, o.h], [.1, o.h + 1.5]], 10, false); for (const s of [-1, 1]) for (let i = 1; i <= 5; i++) { const q = at(t + s * i * 11, 0), a = [p[0], o.h - 4 - (5 - i) * 3, p[1]], b = [q[0], Y(t) + .3, q[1]]; for (const e of [.12]) { const h = [n[0] * e, 0, n[1] * e]; g.poly([[a[0] - h[0], a[1], a[2] - h[2]], [b[0] - h[0], b[1], b[2] - h[2]], [b[0] + h[0], b[1], b[2] + h[2]], [a[0] + h[0], a[1], a[2] + h[2]]]); g.poly([[a[0], a[1] - e, a[2]], [b[0], b[1] - e, b[2]], [b[0], b[1] + e, b[2]], [a[0], a[1] + e, a[2]]]); } } }
  for (let t = L * .08; t < L; t += L * .13) if (o.t.every((q) => Math.abs(t - q) > 20)) { const p = at(t, 0); g.set(K.PLAIN, [190, 190, 188]); g.lathe(...p, [[1.4, -4], [1.4, Y(t) - 1.5]], 10, false); }
}
