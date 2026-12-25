import * as THREE from 'three';
import { patch } from './shared.js';
import { world, ensureTiles, tileSlice } from './data.js';
import META from './fronts.json';
import { PAL } from './city/shops.js';
const f3 = (v) => v.toFixed(3), lin = (c) => `vec3(${c.map((v) => ((v / 255) ** 2.2).toFixed(4)).join(',')})`;
/* 店面配色与照片层参数 (宽/深/底高) 直接编进着色器 */
const SHOPDEF = `uniform highp sampler2DArray uShop; uniform sampler2D uGlyph; const vec3 SP[${PAL.length * 3}] = vec3[${PAL.length * 3}](${PAL.flat().map(lin).join(',')}); const vec4 PM[${META.length}] = vec4[${META.length}](${META.map((m) => `vec4(${f3(m.w)},${f3(m.d)},${f3(m.y)},0.)`).join(',')}); const int RL = ${Math.max(0, META.findIndex((m) => m.t === '家居'))};\n`;
const COLOR = /* glsl */`
int kd = int(vP.x + .5); vec3 bc = pow(vC.rgb / 255., vec3(2.2)); float bR = .92, bM = 0.; vec3 bE = vec3(0.), tn = vec3(0., 0., 1.); vec2 tuv = vUvB; float ao = 1.;
vec2 buv = vUvB; float fw = max(length(dFdx(buv)), length(dFdy(buv))); fw = max(fw, .002); float sd = vP.z; int fg = int(vP.w + .5); float nearF = 1. - smoothstep(.02, .12, fw);
vec3 Nw = normalize(vWN); vec3 Vw = normalize(vWP - cameraPosition);
if (kd == 0 || kd == 3 || kd == 6 || kd == 14) {
  float L = max(vC.a * .25, .5), H = 3.2; float u = buv.x, y = buv.y; float fl = max(vP.y, 1.); bool stone = kd == 3, brick = kd == 14, geo = (fg & 16) == 16, sub = !stone && !geo && fl < 2.5; if (stone) H = 4.6;
  float h1 = h11(sd + 1.7), h2 = h11(sd * 1.37 + 9.2), h3 = h11(sd * 2.11 + 4.4), h4 = h11(sd * .73 + 14.);
  vec3 wall = bc; float n1 = fbm(vWP.xz * .35 + y * .5 + sd), n2 = vno(vec2(dot(vWP.xz, vec2(.9, 1.1)) * 1.6, y * .22 + sd));
  if (stone) { wall *= mix(vec3(1.), lay(5, vec2(u, y) / 2.6), .75); if (h1 < .0) wall = mix(wall, bc * lay(6, vec2(u, y) / 3.2) * vec3(.86, .74, .66), .75); if (nearF > 0.) { tn = mix(vec3(0,0,1), layN(5, vec2(u, y) / 2.6), nearF); } }
  else if (brick || (sub && h1 < .34 && y < H * .93 && (fg & 64) == 0)) { if (!brick) wall = vec3(.30, .105, .062) * (.8 + .5 * h2); vec2 bq = vec2(u, y) / 1.55 + sd * .37; vec3 bt = lay(10, bq); bt = mix(vec3(dot(bt, vec3(.35, .5, .15))), bt, .38) * 1.18; wall *= mix(vec3(1.), bt, .94); if (nearF > 0.) tn = mix(vec3(0,0,1), layN(10, bq), nearF); }
  else { wall *= mix(vec3(1.), lay(4, vec2(u, y) / 3.7 + sd), .42); if (nearF > 0.) tn = mix(vec3(0,0,1), layN(4, vec2(u, y) / 2.3), nearF * .7); }
  wall *= .84 + .3 * n1; wall *= mix(1., brick ? .84 : .72, smoothstep(.45, .95, n2) * (.35 + .4 * h4)); // 雨痕
  wall *= mix(.68, 1., smoothstep(-.3, 2.2, y));
  bool party = (fg & 1) == 1 && (fg & 64) == 0; bool side = (fg & 65) == 65; float top = fl * H; bool front = gl_FrontFacing;
  if (kd == 6) { // 玻璃幕墙
    // 四种立面: 0 单元式玻璃 1 横向带窗 2 玻璃与实板错拼 3 竖向遮阳片; 层高 3.6, 底层是通高大堂; 室内按视差画出天花与灯带
    int ty = sd > 249. ? 0 : h2 < .3 ? 0 : h2 < .56 ? 1 : h2 < .8 ? 2 : 3; bool lob = y < 4.; float FH2 = lob ? 4. : 3.6, fy = lob ? y : mod(y - 4., 3.6), fi = lob ? 0. : floor((y - 4.) / 3.6) + 1., gx = lob ? 2.4 : ty == 2 ? 1.2 : 1.5, cx = u / gx, ix = floor(cx), ex = (.5 - abs(fract(cx) - .5)) * gx; float hc = h21(vec2(ix, fi) + sd);
    vec3 T = vec3(-Nw.z, 0., Nw.x); vec2 vt = vec2(dot(Vw, T), Vw.y) / max(-dot(Vw, Nw), .15); vec3 pan = bc * (.8 + .3 * n1) * mix(1., .72, smoothstep(.45, .95, n2) * .5);
    float spn = lob ? .0 : ty == 1 ? 1.25 : .55, m = max(smoothstep(.032 + fw, .032 - fw, ex), smoothstep(.05 + fw, .05 - fw, min(abs(fy - spn), FH2 - fy))); float solid = step(fy, spn); if (ty == 2 && !lob && h21(vec2(ix * 1.7 + sd, fi * .37)) > .56) solid = 1.;
    vec3 tint = mix(vec3(.050, .078, .092), vec3(.070, .092, .086), h1); vec2 q = vec2(u, fy) + vt * 1.6; float cel = smoothstep(FH2 - .5, FH2 - .35, q.y), lamp = step(abs(fract(q.x / 2.4) - .5), .10) * cel; float occ = step(1. - .55 * uNight, h21(vec2(floor(ix / 4.) + sd * 3., fi))) ; float desk = smoothstep(.1, .0, q.y - .75 - .5 * vno(vec2(q.x * 1.6, fi * 7. + sd))) * .5;
    vec3 gi = tint * (.65 + .5 * vno(vec2(q.x * .7, fi * 3.7 + sd))) * (1. - desk) + cel * vec3(.055, .06, .06) + lamp * vec3(.35, .34, .30) * .5; float bl = step(.72, hc) * step(FH2 - 2.6 * fract(hc * 7.3), fy); gi = mix(gi, vec3(.26, .265, .255), bl * .75); if (lob) gi = gi * 1.3 + vec3(.05, .04, .028) * smoothstep(3.4, 1., q.y);
    vec3 sp = ty == 0 || ty == 3 ? mix(tint * .7, bc * .16, .4) : pan; sp *= ty == 1 ? 1. - .3 * smoothstep(.02 + fw, .0, abs(fract(u / 3.) - .5) * -3. + 1.5) : 1.; vec3 o = mix(gi, sp, solid); vec3 mc = h3 < .5 ? vec3(.09, .095, .10) : vec3(.42, .43, .43); o = mix(o, mc, m * (ty == 1 && solid > .5 ? .25 : 1.));
    if (ty == 3 && !lob) { float r = abs(vt.x) * .38, s = vt.x > 0. ? fract(cx) * gx : (1. - fract(cx)) * gx; float fin = smoothstep(min(r, gx * .9) + .05 + fw, min(r, gx * .9) + .05 - fw, s); o = mix(o, pan * (vt.x > 0. ? .62 : 1.), fin); solid = max(solid, fin); }
    float cov = ty == 1 ? .35 : ty == 2 ? .5 : ty == 3 ? .4 : .12, far = smoothstep(.5, 2.2, fw); o = mix(o, mix(tint * 1.25, pan, cov), far); float gls = mix((1. - solid) * (1. - m), 1. - cov, far); bc = o; bR = mix(.6, .06, gls); bM = .35 * gls;
    if (sd > 249.) { bc = vec3(.012, .02, .05) + .12 * m; bR = .15; } else bE = vec3(1., .88, .68) * occ * uNight * gls * mix(.12 + .8 * lamp + .12 * cel, .16, far) * (lob ? 1.8 : 1.);
  } else if (!front || party || y > top + .02 || y < .0) {
    if (party && !stone && !brick) wall = mix(wall, vec3(.40, .34, .30) * lay(4, vec2(u, y) / 3.), .35 + .4 * h2); if (y > top + .02 && front) { wall *= .97; } if (!front) wall *= .7; bc = wall;
  } else {
    float flo = min(floor(y / H), fl - 1.), fy = y - flo * H; bool gfl = flo < .5;
    float tw = stone ? mix(3., 4.4, h1) : mix(2.35, 3.7, h1); if (geo) tw = 2.45; if (sub) tw = mix(2.9, 3.9, h1); if ((fg & 8) == 8) tw = 2.6; float nb = max(1., floor((L - .3) / tw)); if (side) nb = 1.; float bw = L / nb; float id = floor(u / bw); float x = u - (id + .5) * bw; float ch = h21(vec2(id + sd * 1.7, flo + sd * .31));
    vec3 T = vec3(-Nw.z, 0., Nw.x); vec2 vt = vec2(dot(Vw, T), Vw.y) / max(-dot(Vw, Nw), .12); 
    {
      float ww = min(stone ? mix(1.1, 1.7, h2) : mix(1.05, 2.05, h2), bw * .74), wh = stone ? 2.3 : mix(1.35, 1.8, h3), sy = stone ? 1.15 : mix(.75, 1.02, h4); if (side) ww = min(.6, bw * .6); if ((fg & 8) == 8) { ww = min(1.2, bw * .4); wh = 2.6; sy = 1.2; if (flo < fl - 1.5) { ww = .7; wh = 1.5; } }
      if (geo) { ww = min(1.12, bw * .62); wh = gfl ? 1.95 : flo < 1.5 ? 2.15 : flo < 2.5 ? 1.72 : 1.22; sy = gfl ? .72 : flo < 1.5 ? .38 : .62; } bool bay = (fg & 64) == 64; if (sub) { ww = min(mix(1.25, 2.3, h2), bw * .7); wh = mix(1.15, 1.4, h3); sy = .88; } if (bay) { ww = bw * .86; wh = 1.6; sy = .72; }
      float per = max(3., floor(7.6 / bw + .5)); bool gd = geo && gfl && mod(id, per) < .5 && (id < .5 || id + 1.5 < nb) && (fg & 2) == 2 && L > 4.4; bool door = gd || (!geo && gfl && !stone && !bay && abs(id - floor(nb * .5)) < .5 && (fg & 2) == 2 && !side); if (door) { sy = -.05; wh = 2.15; ww = min(1.05, bw * .6); if (gd) { sy = 0.; wh = 3.02; ww = 1.5; } }
      bool arch = (stone && (fg & 8) == 0 ? h1 > .45 : stone) || gd; vec2 c = vec2(x, fy - sy - wh * .5), h = vec2(ww, wh) * .5;
      #define RECT(q) (arch && (q).y > h.y - h.x ? length((q) - vec2(0., h.y - h.x)) - h.x : max(abs((q).x) - h.x, abs((q).y) - h.y))
      bool has = door || geo || bay || h21(vec2(id * 3.1 + sd, flo * 1.3)) > (stone ? 0. : .05); float d = has ? RECT(c) : 1.; float w = smoothstep(fw, -fw, d); float dep = stone ? .4 : geo ? .13 : .11; vec2 c2 = c + vt * dep; float d2 = RECT(c2); float in2 = smoothstep(fw, -fw, d2);
      float sur = has && !(geo && brick && !gd) ? smoothstep(fw, -fw, d - (h3 > .45 || gd ? .13 : 0.)) * step(gd ? 0. : .45, h3) : 0.; float lint = has && brick && !door && !bay ? smoothstep(fw, -fw, max(abs(x) - h.x - .12, abs(c.y - h.y - .16) - .15)) : 0.; vec3 trim = mix(vec3(.66, .63, .57), wall * 1.25, brick ? .12 : .4); float sill = has && !door ? smoothstep(fw, -fw, max(abs(x) - h.x - .1, abs(fy - sy + .05) - .06)) : 0.; float sh = has ? smoothstep(.45, 0., sy - .1 - fy) * step(fy, sy - .1) * step(abs(x), h.x + .1) * .22 : 0.;
      float cor = smoothstep(fw, -fw, abs(fy - H + .1) - .07) * step(h2, geo ? .0 : .3) ; vec3 o = wall * (1. - sh); if (geo && brick && gfl && h4 > .52) o = mix(vec3(.62, .59, .52), wall, .0) * (.8 + .3 * n1) * (1. - .16 * smoothstep(.03 + fw, .02, abs(fract(fy / .42) - .5) * -.42 + .21)); o = mix(o, o * (.78 + .3 * step(.18, fract(x * 13.))) * vec3(1.12, .95, .88), lint * .8); o = mix(o, trim, max(max(sur, sill), cor * .7)); 
      float fr = max(smoothstep(-.06 - fw, -.06 + fw, d2), smoothstep(.032 + fw, .032 - fw, abs(c2.x))); if (geo && !door) { vec2 gp = vec2(abs(fract(c2.x / (h.x * 2. / 3.) + .5) - .5) * h.x * 2. / 3., abs(fract(c2.y / (h.y * .5)) - .5) * h.y * .5); float bars = max(smoothstep(.016 + fw, .016 - fw, h.x / 3. - gp.x), smoothstep(.016 + fw, .016 - fw, h.y * .25 - gp.y)); fr = max(smoothstep(-.05 - fw, -.05 + fw, d2), max(bars * (h4 > .3 ? 1. : 0.), smoothstep(.03 + fw, .03 - fw, abs(c2.y)))) * mix(1., .55, smoothstep(.02, .10, fw)); } else if (sub || h4 > .5) fr = max(fr, smoothstep(.028 + fw, .028 - fw, abs(c2.y - h.y * .45)) * step(sub && !bay ? 0. : -9., c2.x)); vec3 fcx = geo || sub ? vec3(.74, .73, .70) : h2 > .3 ? vec3(.72, .71, .68) : vec3(.05, .055, .06); if (sub && h2 < .14) fcx = vec3(.05); if (stone) fcx = vec3(.4);
      float cu = h21(vec2(id * 5.3, flo * 2.7 + sd)); vec2 c3 = c + vt * .45; float cur = cu < .55 ? smoothstep(.0, .04, abs(c3.x) - h.x * (cu * 1.1)) : cu < .8 ? step(h.y * (1. - (cu - .55) * 5.), c3.y) : 0.; vec3 gl = mix(vec3(.022, .028, .032), vec3(.46, .43, .38) * (.8 + .2 * sin(c3.x * 40.)), cur * .8); float gr = .07;
      if (door) { float dh = h21(vec2(sd * 1.9, floor(vWP.x * .2) + floor(vWP.z * .2) * 3.)); vec3 dc = dh < .16 ? vec3(.42, .02, .02) : dh < .32 ? vec3(.015, .05, .22) : dh < .46 ? vec3(.62, .40, .02) : dh < .60 ? vec3(.012, .11, .05) : dh < .72 ? vec3(.012) : dh < .82 ? vec3(.20, .02, .14) : dh < .92 ? vec3(.02, .24, .26) : vec3(.55, .16, .20);
        vec2 dp = vec2(c2.x, c2.y + h.y); float dw = gd ? .5 : h.x - .06, dt = gd ? 2.08 : 2.05; vec2 pn = vec2(abs(abs(dp.x) - dw * .5) - dw * .32, abs(fract(dp.y / .68) - .5) * .68 - .25); float pnl = smoothstep(.02 + fw, 0., abs(max(pn.x, pn.y))); vec3 leaf = dc * (1. - .35 * pnl); leaf = mix(leaf, vec3(.75, .55, .20), smoothstep(.05 + fw, .03, length(dp - vec2(dw * .72, 1.02))) + smoothstep(.02 + fw, 0., max(abs(dp.x) - .13, abs(dp.y - 1.15) - .02)));
        gl = leaf; gr = .3; fr = 0.; if (gd) { float sl = step(dw, abs(dp.x)); gl = mix(gl, vec3(.70, .68, .62), sl); float sgl = smoothstep(fw, -fw, max(abs(abs(dp.x) - .66) - .055, abs(dp.y - 1.25) - .72)); gl = mix(gl, vec3(.03, .035, .04), sgl); vec2 fp = vec2(dp.x, dp.y - 2.27); float fl2 = length(fp); if (dp.y > dt) { float a = atan(fp.x, fp.y); float sp = smoothstep(.03 + fw * 2., .0, abs(fract(a * 7. / 3.1416 + .5) - .5) * fl2 * .45) * step(.16, fl2); gl = fp.y > 0. ? mix(vec3(.03, .035, .04), vec3(.72, .70, .64), max(max(sp, smoothstep(.02 + fw, 0., abs(fl2 - .16))), smoothstep(.62, .64, fl2))) : vec3(.72, .70, .64); } } }
      vec3 inn = mix(gl, fcx, fr * (stone ? .5 : 1.)); inn = mix(wall * .42, inn, in2); bc = mix(o, inn, w); bR = mix(.92, mix(.6, gr, in2 * (1. - fr)), w); tn = mix(tn, vec3(0, 0, 1), w);
      float lit = step(1. - .42 * uNight, h21(vec2(id * 1.7 + sd * 3.1, flo * 4.1 + sd))) * (door ? (gd && fy > 2.27 ? 1. : 0.) : 1.); vec3 lc = mix(vec3(1., .70, .38), vec3(1., .88, .70), h21(vec2(sd, id + flo))); bE = lc * lit * w * in2 * (1. - fr) * (.35 + .6 * cur) * uNight * .42;
      float cov = has ? ww * wh / (bw * H) : 0.; float far = smoothstep(.35, 1.5, fw); vec3 av = mix(wall, mix(vec3(.04, .05, .055), vec3(.3), .28), cov); bc = mix(bc, av, far); bR = mix(bR, .8, far); bE = mix(bE, lc * lit * cov * uNight * .42, far);
    }
  }
} else if (kd == 1) { vec2 q = vec2(buv.x, buv.y) / 2.1; bool slt = bc.b > bc.r * .96; vec3 tx = slt ? lay(11, q * .82) * vec3(.95, 1., .93) : lay(7, q); float n = fbm(vWP.xz * .5 + sd); float far = smoothstep(.12, .7, fw); bc *= mix(mix(vec3(1.), tx, .85), vec3(1.), far) * (.72 + .5 * n); bc = mix(bc, vec3(.13, .13, .09), smoothstep(.66, .92, fbm(vWP.xz * 1.1 + 40.)) * .3); tn = mix(vec3(0,0,1), slt ? layN(11, q * .82) : layN(7, q), 1. - far); bR = slt ? .58 : .85; }
else if (kd == 2) { float n = fbm(vWP.xz * .4 + sd), m = fbm(vWP.xz * 2.3); bc *= (.62 + .55 * n) * (.85 + .25 * m) * mix(vec3(1.), lay(4, vWP.xz / 5.), .5); bR = .95; }
else if (kd == 4) { float s1 = abs(fract(buv.x / 1.15) - .5) * 1.15, s2 = abs(fract(buv.y / 2.4 + floor(buv.x / 1.15) * .5) - .5) * 2.4; float l = max(smoothstep(.06 + fw, .03, s1), smoothstep(.05 + fw, .02, s2)) * (1. - smoothstep(.15, .6, fw)); float n = fbm(vWP.xz * .6 + vWP.y * .4); bc *= (.75 + .45 * n) * (1. - .28 * l); bR = .48 + .25 * n; bM = .3; if (s1 < .12 && fw < .1) tn = vec3((fract(buv.x / 1.15) - .5) * -1.6, 0., 1.); }
else if (kd == 5) { bc *= mix(vec3(1.), lay(4, buv / 3.), .4) * (.85 + .25 * fbm(vWP.xz * .7 + vWP.y)); }
else if (kd == 8) { vec2 q = buv / 2.4; bc *= mix(vec3(1.), lay(5, q), .8) * (.8 + .35 * fbm(vec2(buv.x * .5, buv.y * .25))); tn = mix(vec3(0,0,1), layN(5, q), nearF); }
else if (kd == 9) { bR = .28; bM = .95; }
else if (kd == 7) { bR = .45; bM = .15; if (sd > 199. && sd < 201.) { float b = abs(fract(buv.x * 8.) - .5); float a = max(smoothstep(.12 + fw * 8., .12, .5 - b), step(.93, buv.y) * step(buv.y, 1.03)); if (a < .5 && (fw < .12 || h21(floor(gl_FragCoord.xy)) > .34)) discard; } if (sd > 209.) { float r = length(fract(vec2(buv.x * 1.18, buv.y * 1.7)) - .5); bc *= .8 + .2 * step(.3, r); } }
else if (kd == 10) { if (sd < 150.) bc = mix(bc, vec3(.78, .75, .68), step(.5, fract(buv.x * 1.9))); bc *= .9; bE = bc * uNight * .15; }
else if (kd == 11) { vec2 q = buv / 2.8; float bd = smoothstep(.0, .06, .32 - abs(fract(buv.y / 2.1) - .5) * 2.1 + .0); vec3 st = bc * lay(6, q) * (.7 + .5 * fbm(buv * .5)); vec3 br = vec3(.30, .13, .08) * (.75 + .4 * step(.18, fract(buv.y * 7.))) * (.7 + .5 * fbm(buv)); bc = mix(st, br, bd * .85); bc = mix(bc, vec3(.05, .06, .03), smoothstep(.6, .85, fbm(buv * .35 + 9.)) * .45); tn = mix(vec3(0,0,1), layN(6, q), nearF); }
else if (kd == 16) { // 店面: 壁柱 / 招牌 / 踢脚 / 凹门 / 橱窗与店堂 (照片按真实深度做视差)
  float W = vC.a * .25, HS = vP.y * .025, X = W - buv.x, y = buv.y; int S = fg & 7, pi = int(vC.g + .5), L = int(vC.r + .5); bool trad = S < 3 || S == 4;
  vec3 cB = SP[pi * 3], cT = SP[pi * 3 + 1], cF = SP[pi * 3 + 2]; float h1 = h11(sd + 3.1), h2 = h11(sd * 1.7 + 8.), h3 = h11(sd * .61 + 21.), wear = .84 + .24 * fbm(vWP.xz * 2.3 + vWP.y * 2.9);
  vec3 T = vec3(Nw.z, 0., -Nw.x); vec2 vt = vec2(dot(Vw, T), Vw.y) / max(-dot(Vw, Nw), .1); vec2 p = vec2(X, y);
  float pw = trad ? .2 : .07, FH = clamp(HS * .17, .44, .62), y2 = HS - (trad ? .14 : .05), y1 = y2 - FH, wt = y1 - (trad ? .1 : .04), sr = S == 3 ? .1 : S == 4 ? .92 : S == 7 ? .0 : S == 6 ? .3 : .38 + .24 * h1;
  float dw = S == 3 ? 1.15 : 1., dh = min(2.3, wt - .02); int dS = S == 0 || S == 4 ? (W < 3.7 ? 1 : W > 5.6 && h2 > .5 && S == 4 ? 2 : 0) : S == 2 ? 2 : S == 1 ? 1 : h2 < .4 ? 0 : h2 < .7 ? 1 : 2; float dx = dS == 0 ? W * .5 : dS == 1 ? pw + .08 + dw * .5 : W - pw - .08 - dw * .5; if (S == 7) dx = -9.;
  vec3 frame = cF * wear; float e; vec3 o = frame; // 木作
  e = abs(X - W * .5) - W * .5 + pw; if (trad && e > 0.) { float g = abs(abs(e - pw * .5) - pw * .28); o *= 1. - .4 * smoothstep(.012 + fw, .004, g) * step(.3, y) * step(y, y1 - .15); o *= y < .22 ? .8 : 1.06; }
  bool gl = X > pw + .04 && X < W - pw - .04 && y > sr && y < wt, dr = abs(X - dx) < dw * .5 && y > .0 && y < wt; if (dr) gl = false;
  if (!gl && !dr && y > .0 && y < sr) { float n = max(1., floor(W / 1.3)), f = abs(fract(X / W * n) - .5) * W / n; float pl = max(f - W / n * .5 + .13, abs(y - sr * .5) - sr * .5 + .11); o *= 1. - .38 * smoothstep(.014 + fw, .004, abs(pl)); if (h3 > .72 && S != 4) { vec2 tq = fract(vec2(X / .15, y / .075)); o = mix(cF, vec3(.5), .3) * wear * (.72 + .28 * step(.05, tq.x) * step(.08, tq.y)); } }
  bc = o; bR = .55;
  if (S == 5 && X > pw && X < W - pw && y < wt && y > .0) { float sl = fract(y / .088); vec3 sc = h1 < .5 ? vec3(.30, .31, .32) : h1 < .75 ? cF * .8 + .03 : vec3(.42, .41, .38); bc = sc * (.55 + .6 * smoothstep(.0, .5, sl) * smoothstep(1., .72, sl)) * (.75 + .4 * fbm(vec2(X * .8, y * .5) + sd)); bc = mix(bc, sc * .8, smoothstep(.05, .15, fw)); bc *= y < .12 ? .55 : 1.; bR = .5; bM = .3; }
  else if ((gl || dr) && S != 5) {
    float x0 = gl ? (X < dx ? pw + .04 : dx + dw * .5) : dx - dw * .5, x1 = gl ? (X < dx ? min(dx - dw * .5, W - pw - .04) : W - pw - .04) : dx + dw * .5; if (S == 7) { x0 = pw; x1 = W - pw; } float ww = x1 - x0, n = max(1., floor(ww / (S == 4 ? .8 : 1.7) + .5)), cx = (X - x0) / ww * n, bx = abs(fract(cx + .5) - .5) * ww / n; float bars = 1e3, rec = dr ? (trad ? .5 : .12) : .07;
    vec2 q0 = p + vt * rec; float inX = step(x0, q0.x) * step(q0.x, x1), inY = step(dr ? 0. : sr, q0.y) * step(q0.y, wt); // 门窗洞侧壁
    vec2 q = q0; float qc = (q.x - x0) / ww * n; bx = abs(fract(qc + .5) - .5) * ww / n; bars = bx - (S == 3 ? .022 : .036); float edge = min(min(q.x - x0, x1 - q.x), min(q.y - (dr ? .0 : sr), wt - q.y)) - .045; bars = min(bars, edge); float tr = dr ? dh - .14 : S == 4 ? mix(sr, wt, .7) : wt - .5; if (dr || (trad && wt > 2.3)) bars = min(bars, abs(q.y - tr) - .035); if (S == 4 && !dr && q.y > tr) { float k = ww / n / 2.; bars = min(bars, min(abs(fract((q.x - x0) / k + .5) - .5) * k, 9.) - .014); }
    if (dr && q.y < tr) { bars = min(bars, min(dw * .5 - abs(q.x - dx) - .11, q.y - .32)); } if (S == 7) bars = 9.;
    float fr = smoothstep(fw, -fw, bars); 
    // 店堂: 射线与盒子求交, 后墙贴照片, 侧墙/地/顶用照片边缘的模糊色
    vec4 M = PM[L]; float RW = max(W, 3.); vec2 r = q0; float D = M.y, t = D; vec2 lo = vec2(-.3, .0), hi = vec2(RW + .3, max(HS, 3.1)); float side = 0.; vec2 tb = vec2(vt.x > 0. ? (hi.x - r.x) / vt.x : (lo.x - r.x) / min(vt.x, -1e-4), vt.y > 0. ? (hi.y - r.y) / max(vt.y, 1e-4) : (lo.y - r.y) / min(vt.y, -1e-4)); 
    vec2 hb = r + vt * D; vec2 uvp = vec2((hb.x - W * .5) / M.x + .5 + (W > M.x ? .0 : (h2 - .5) * max(0., 1. - W / M.x)), (hb.y - M.z) / (M.x * .75)); bool room = D > 1.; float lod = log2(max(fw * 512. / M.x, .01)); vec3 ph; float lum = 1.;
    if (!room && (uvp.y < 0. || uvp.y > 1.)) { if (uvp.y < 0.) ph = mix(vec3(.10, .075, .05), cF * .6, .3) * (.6 + .5 * smoothstep(-.6, 0., uvp.y)); else { M = PM[RL]; D = M.y; hb = r + vt * D; uvp = vec2((hb.x - W * .5) / M.x + .5 + h3, clamp((hb.y - M.z) / (M.x * .75), .02, .98)); ph = textureLod(uShop, vec3(uvp.x, 1. - uvp.y, float(RL)), lod + 1.5).rgb * .55; } }
    else { float tm = min(tb.x, tb.y); if (room && tm < D) { vec2 h = r + vt * tm; uvp = vec2((h.x - W * .5) / M.x + .5, clamp((h.y - M.z) / (M.x * .75), .04, .96)); side = 1.; lum = .45 + .4 * tm / D; if (tb.y < tb.x) uvp.y = vt.y > 0. ? .96 : .05; } uvp.y = min(uvp.y, .985); ph = textureLod(uShop, vec3(uvp.x, 1. - uvp.y, float(L)), max(0., lod) + side * 4.5).rgb * lum; }
    float warm = step(.22, h3); vec3 inn = ph * mix(.62, 1., uNight * warm); if (S == 6 && !dr) { float fb = smoothstep(fw, -fw, abs(q.y - 1.25) - .42); inn = mix(inn, vec3(.42, .45, .46), fb * .8); } if (S == 6 && h1 > .5 && !dr) { inn = mix(inn, vec3(.5, .49, .46) * (.75 + .25 * step(.25, fract(q.y / .05))), smoothstep(fw, -fw, tr - .3 * h2 - q.y)); }
    float shade = smoothstep(0., .35, wt - y) * .35 + .65; vec3 fc = trad || S == 7 ? cF * wear : mix(cF, vec3(.05), .6); if (dr && q.y < .32) fc *= .85; if (dr) { float hd = abs(q.x - (dx + (h1 > .5 ? .36 : -.36))); fr = max(fr, smoothstep(fw + .012, .006, hd) * step(.85, q.y) * step(q.y, 1.45)); if (hd < .02 && q.y > .85 && q.y < 1.45) fc = vec3(.62, .48, .22); }
    bc = mix(inn * shade, fc, fr); vec3 rev = cF * wear * .5; bc = mix(rev, bc, inX * inY); float vis = (1. - fr) * inX * inY; bR = mix(.55, S == 7 ? .9 : .06, vis);
    bE = inn * vec3(1., .86, .66) * vis * mix(.10, warm > .5 ? 1.15 : .10, uNight); }
  if (y > y1 - (trad ? .1 : .04)) { bc = frame * (trad ? .8 : .5); bR = .6; if (y > y1 && y < y2 && X > (trad ? .05 : .02) && X < W - (trad ? .05 : .02)) { bc = cB * wear; float tw = vC.b * .05, yc = (y1 + y2) * .5; float ln = step(.32, h21(vec2(floor((X - W * .5) / max(FH * .32, .05)), sd))) * smoothstep(fw, -fw, max(abs(X - W * .5) - tw, abs(y - yc) - FH * .24)); bc = mix(bc, cT, ln * .62); bE = bc * uNight * vec3(1., .82, .55) * .30; } else if (y >= y2) bc = frame * 1.12; }
  if (y < .0) { bc = vec3(.16, .155, .145) * wear; bR = .9; } bc *= mix(.72, 1., smoothstep(-.05, .5, y));
}
else if (kd == 15) { // 招牌板与字 (SDF)
  int pi = int(vC.a + .5); vec3 cB = SP[pi * 3] * (.84 + .24 * fbm(vWP.xz * 2.3 + vWP.y * 2.9)); float a = 0.; if ((fg & 2) == 0) { float s = texture(uGlyph, vUvB * 10. / 1024.).r, w = clamp(fwidth(s) * .75, .015, .4); a = smoothstep(.5 - w, .5 + w, s); } vec3 ct = pow(vC.rgb / 255., vec3(2.2)); bool lit = (fg & 1) == 1;
  bc = mix(cB, ct, a); bR = mix(.5, .35, a); bE = bc * uNight * (lit ? mix(.10, 1.6, a) : .34) * (lit ? vec3(1.) : vec3(1., .82, .55)); }
else if (kd == 17) { int L = int(vC.r + .5); vec2 q = vec2(-buv.x, buv.y) / (PM[L].x * vec2(1., .75)); bc = texture(uShop, vec3(q.x, 1. - q.y, float(L))).rgb * .8; bR = .7; bE = bc * uNight * .25; }
else if (kd == 13) { float W = vC.a * .25; bc = vec3(.078) * mix(vec3(1.), lay(0, vWP.xz / 3.3), .8) * (.8 + .4 * fbm(vWP.xz * .7)); tn = mix(vec3(0,0,1), layN(0, vWP.xz / 3.3), nearF); float ln = max(1., floor((W - 1.) / 3.3 + .3)), lw = (W - 1.) / ln, xx = (buv.x - .5) / lw; float f = abs(fract(xx + .5) - .5) * lw; float ps = smoothstep(fw + .07, .07 - fw * .3, f); ps *= step(fract(buv.y / 9.), .4) * step(abs(xx), ln * .5 - .4) * clamp(.1 / max(fw, .001), 0., 1.); bc = mix(bc, vec3(.55), ps * .85); bR = .88; }
if ((fg & 128) == 128 && uNight > 0. && kd != 9) { float up = .55 + .45 * clamp(-Nw.y + .4, 0., 1.); bE += bc * (kd == 4 ? vec3(.5, .62, .8) : vec3(1., .66, .34)) * uNight * .42 * up * (.6 + .4 * vno(vWP.xz * .12)); }
diffuseColor.rgb = clamp(bc, 0., .9);
`;
export function buildingMaterial() {
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 1, metalness: 1 }); m.shadowSide = THREE.BackSide;
  return patch(m, { key: 'bld', vpars: 'attribute vec2 aUV; attribute vec4 aP; attribute vec4 aC; varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;', vmain: 'vUvB = aUV * .02; vP = aP; vC = aC; vWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;',
    pars: SHOPDEF + 'varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;', color: COLOR, rough: 'roughnessFactor = clamp(bR - uWet * .25, .04, 1.);', normal: 'if (tn.z < .9999) normal = dNormal(normal, tuv, tn);', emissive: 'metalnessFactor = bM; totalEmissiveRadiance = bE;' });
}
export function toGeometry(r) { const g = new THREE.BufferGeometry(); const A = (n, a, s, nm) => g.setAttribute(n, new THREE.BufferAttribute(a, s, nm)); A('position', r.pos, 4); g.attributes.position.itemSize = 4; A('normal', r.nor, 4, true); A('aUV', r.uv, 2); A('aP', r.p, 4); A('aC', r.c, 4); g.setIndex(new THREE.BufferAttribute(r.idx, 1)); return g; }
function bounds(g) { const p = g.attributes.position.array, b = new THREE.Box3(); let a = 1e9, c = 1e9, d = 1e9, e = -1e9, f = -1e9, h = -1e9; for (let i = 0; i < p.length; i += 4) { a = Math.min(a, p[i]); e = Math.max(e, p[i]); c = Math.min(c, p[i + 1]); f = Math.max(f, p[i + 1]); d = Math.min(d, p[i + 2]); h = Math.max(h, p[i + 2]); } b.min.set(a, c, d); b.max.set(e, f, h); g.boundingBox = b; g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); }
export function toMesh(r, mat, ox, oz, sc = .02) { const g = toGeometry(r); bounds(g); for (const k in g.attributes) g.attributes[k].onUpload(function () { this.array = null; }); g.index.onUpload(function () { this.array = null; }); const m = new THREE.Mesh(g, mat); m.scale.setScalar(sc); m.position.set(ox, 0, oz); m.castShadow = m.receiveShadow = true; m.updateMatrixWorld(); m.matrixAutoUpdate = false; return m; }
/* 工作线程池: 任务带 tiles 时, 等那些瓦片的建筑数据到位再派发, 并只把用到的片段传过去; 地面矢量只给前两个线程, 省内存 */
export class Pool {
  constructor(n, init) { this.w = []; this.q = []; this.id = 0; this.cb = new Map(); const { ground, ...rest } = init; for (let i = 0; i < n; i++) { const w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); w.busy = 0; w.g = i < 2; w.onmessage = (e) => { w.busy--; const c = this.cb.get(e.data.id); this.cb.delete(e.data.id); c(e.data.r); this.pump(); }; w.onerror = (e) => console.error('worker', e.message, e.filename, e.lineno); w.postMessage(w.g ? init : rest); this.w.push(w); } }
  run(m, pri = 0) { return new Promise((res) => { this.q.push({ m, pri, res }); this.pump(); }); }
  ready(j) { if (j.w) return false; if (!j.m.tiles) return true; const p = ensureTiles(j.m.tiles); if (!p) return true; j.w = 1; p.then(() => { j.w = 0; this.pump(); }); return false; }
  pump() {
    this.q.sort((a, b) => a.pri - b.pri); for (const w of [...this.w].reverse()) if (w.busy < 1) for (let i = 0; i < this.q.length; i++) { const j = this.q[i]; if (j.m.t === 'gnd' && !w.g || !this.ready(j)) continue; this.q.splice(i, 1);
      const id = ++this.id, m = { ...j.m, id }; this.cb.set(id, j.res); w.busy++; const tr = []; if (m.tiles) { m.rec = m.tiles.map(tileSlice).filter(Boolean); for (const r of m.rec) tr.push(r.b); if (m.t === 'bld') m.shops = shopList(m.i); } w.postMessage(m, tr); break; }
  }
}
const shopList = (ti) => { const a = world.shops.t[ti]; if (!a) return null; const o = []; for (let i = 0; i < a.length; i += 7) o.push({ b: a[i], e: a[i + 1], a: a[i + 2] / 20, w: a[i + 3] / 4, c: a[i + 4], n: a[i + 5] < 0 ? '' : world.shops.n[a[i + 5]], s: a[i + 6] }); return o; };
/* 建筑流式加载: 基础体块随视距, 细节仅近景 */
export class Buildings {
  constructor(scene, pool, q) { this.scene = scene; this.pool = pool; this.q = q; this.mat = buildingMaterial(); this.t = new Map(); const m = world.meta; this.n = m.ntx * m.ntz; this.group = new THREE.Group(); scene.add(this.group); this.loaded = 0; }
  center(i) { const m = world.meta; return [world.X0 + (i % m.ntx + .5) * m.tile, world.Z0 + ((i / m.ntx | 0) + .5) * m.tile]; }
  update(cam) {
    for (let i = 0; i < this.n; i++) {
      const [x, z] = this.center(i), d = Math.max(Math.abs(x - cam.x), Math.abs(z - cam.z)) - 200; let e = this.t.get(i); const far = this.q.bldDist, det = this.q.detDist;
      if (d < far) { if (!e) { this.t.set(i, e = { base: null, det: null, s: 1, ds: 0 }); this.pool.run({ t: 'bld', i, tiles: [i], detail: false }, d).then((r) => { e.s = 2; this.loaded++; if (!r.idx.length) return; e.base = toMesh(r, this.mat, x, z); this.group.add(e.base); this.onAdd && this.onAdd(); }); } }
      else if (e && d > far + 500 && e.s === 2) { if (e.base) { this.group.remove(e.base); e.base.geometry.dispose(); } if (e.det) { this.group.remove(e.det); e.det.geometry.dispose(); } this.t.delete(i); continue; }
      if (!e) continue; if (d < det && !e.ds) { e.ds = 1; this.pool.run({ t: 'bld', i, tiles: [i], detail: true }, d + 150).then((r) => { if (e.ds !== 1) return; e.ds = 2; if (!r.idx.length) return; e.det = toMesh(r, this.mat, x, z); this.group.add(e.det); }); }
      if (e.det && d > det + 200) { this.group.remove(e.det); e.det.geometry.dispose(); e.det = null; e.ds = 0; }
    }
  }
}
