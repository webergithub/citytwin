import * as THREE from 'three';
import { patch } from './shared.js';
import { world } from './data.js';
const COLOR = /* glsl */`
int kd = int(vP.x + .5); vec3 bc = pow(vC.rgb / 255., vec3(2.2)); float bR = .92, bM = 0.; vec3 bE = vec3(0.), tn = vec3(0., 0., 1.); vec2 tuv = vUvB; float ao = 1.;
vec2 buv = vUvB; float fw = max(length(dFdx(buv)), length(dFdy(buv))); fw = max(fw, .002); float sd = vP.z; int fg = int(vP.w + .5); float nearF = 1. - smoothstep(.02, .12, fw);
vec3 Nw = normalize(vWN); vec3 Vw = normalize(vWP - cameraPosition);
if (kd == 0 || kd == 3 || kd == 6) {
  float L = max(vC.a * .25, .5), H = 3.2; float u = buv.x, y = buv.y; float fl = max(vP.y, 1.); bool stone = kd == 3; if (stone) H = 4.6;
  float h1 = h11(sd + 1.7), h2 = h11(sd * 1.37 + 9.2), h3 = h11(sd * 2.11 + 4.4), h4 = h11(sd * .73 + 14.);
  vec3 wall = bc; float n1 = fbm(vWP.xz * .35 + y * .5 + sd), n2 = vno(vec2(dot(vWP.xz, vec2(.9, 1.1)) * 1.6, y * .22 + sd));
  if (stone) { wall *= mix(vec3(1.), lay(5, vec2(u, y) / 2.6), .75); if (h1 < .16 && bc.r < .85) wall = mix(wall, bc * lay(6, vec2(u, y) / 3.2) * vec3(.86, .74, .66), .75); if (nearF > 0.) { tn = mix(vec3(0,0,1), layN(5, vec2(u, y) / 2.6), nearF); } }
  else { wall *= mix(vec3(1.), lay(4, vec2(u, y) / 3.7 + sd), .42); if (nearF > 0.) tn = mix(vec3(0,0,1), layN(4, vec2(u, y) / 2.3), nearF * .7); }
  wall *= .84 + .3 * n1; wall *= mix(1., .72, smoothstep(.45, .95, n2) * (.35 + .4 * h4)); // 雨痕
  wall *= mix(.68, 1., smoothstep(-.3, 2.2, y));
  bool party = (fg & 1) == 1 && (fg & 64) == 0; bool side = (fg & 65) == 65; float top = fl * H; bool front = gl_FrontFacing;
  if (kd == 6) { // 玻璃幕墙
    vec2 g = vec2(1.5, 1.6); vec2 c = vec2(u, y) / g, f = fract(c), id = floor(c); float m = max(smoothstep(.05 + fw, .05 - fw, min(f.x, 1. - f.x) * g.x), smoothstep(.07 + fw, .07 - fw, min(f.y, 1. - f.y) * g.y)); float sp = step(.5, fract(floor(y / 1.6) * .5)); 
    vec3 gc = mix(vec3(.05, .09, .12), vec3(.09, .13, .13), h1); gc *= .7 + .6 * h21(id + sd); gc = mix(gc, gc * .5 + bc * .12, sp * step(.3, h2)); float far = smoothstep(.4, 1.6, fw); bc = mix(mix(gc, vec3(.42), m * .8), gc * .86 + vec3(.05), far); bR = mix(.07, .5, m); bM = .35;
    if (sd > 249.) { bc = vec3(.012, .02, .05) + .12 * m; bR = .15; } else { float lit = step(1. - .34 * uNight, h21(id * vec2(1., .5) + sd * 3.)); bE = vec3(1., .82, .56) * lit * (1. - m) * .14 * uNight; }
  } else if (!front || party || y > top + .02 || y < .0) {
    if (party && !stone) wall = mix(wall, vec3(.40, .34, .30) * lay(4, vec2(u, y) / 3.), .35 + .4 * h2); if (y > top + .02 && front) { float c = smoothstep(fw, -fw, abs(y - top - .12) - .1); wall = mix(wall * .96, wall * 1.18, c); } if (!front) wall *= .7; bc = wall;
  } else {
    float flo = min(floor(y / H), fl - 1.), fy = y - flo * H; bool gfl = flo < .5; bool shop = gfl && !stone && ((fg & 4) == 4 || ((fg & 2) == 2 && mod(sd, 100.) < 35.)) && fl > 1. ;
    float tw = stone ? mix(3., 4.4, h1) : mix(2.35, 3.7, h1); if ((fg & 8) == 8) tw = 1.9; if (shop) tw = 4.8; float nb = max(1., floor((L - .3) / tw)); if (side) nb = 1.; float bw = L / nb; float id = floor(u / bw); float x = u - (id + .5) * bw; float ch = h21(vec2(id + sd * 1.7, flo + sd * .31));
    vec3 T = vec3(-Nw.z, 0., Nw.x); vec2 vt = vec2(dot(Vw, T), Vw.y) / max(-dot(Vw, Nw), .12); 
    if (shop) {
      float hw = bw * .43; vec2 c = vec2(x, fy - 1.45), h = vec2(hw, 1.12); float d = max(abs(c.x) - h.x, abs(c.y) - h.y); float w = smoothstep(fw, -fw, d); float dep = .22; vec2 c2 = c + vt * dep; float d2 = max(abs(c2.x) - h.x, abs(c2.y) - h.y); float in2 = smoothstep(fw, -fw, d2);
      vec3 sg = .5 + .5 * cos(6.2831 * (h21(vec2(id, sd)) + vec3(0., .33, .67))); sg = mix(vec3(dot(sg, vec3(.33))), sg, .8) * .5; if (ch > .72) sg = vec3(.03); else if (ch > .5) sg = vec3(.62, .6, .55); if (ch > .86) sg = vec3(.05, .12, .28);
      float frame = max(smoothstep(.05 + fw, .05 - fw, abs(abs(c2.x) - hw * .33)), smoothstep(-.07 - fw, -.07 + fw, d2)); vec2 c3 = c + vt * 1.1; float sty = h21(vec2(id * 1.7 + 3., sd * 1.1)); int S = sty < .28 ? 0 : sty < .44 ? 1 : sty < .66 ? 2 : sty < .88 ? 3 : 4; if (S == 1 && c3.y > -.27) S = 0; float shf = S == 1 ? .31 : S == 2 ? 1.18 : S == 4 ? .36 : .46, row = floor((c3.y + 1.2) / shf), ry = fract((c3.y + 1.2) / shf); float iw = S == 1 ? .15 : S == 2 ? .36 : S == 4 ? .13 : .16 + .22 * h21(vec2(row, id * 3. + sd)); float cx = c3.x / iw, it = floor(cx), rx = abs(fract(cx) - .5); float hh = .35 + .5 * h21(vec2(it, row + id * 5. + sd)); float hu = h21(vec2(it * 1.3 + sd, row * 2.7 + id)); vec3 gc = mix(vec3(.42, .33, .24), .5 + .5 * cos(6.28 * (h21(vec2(id, sd * 1.3)) * .5 + hu * .35 + vec3(0., .1, .22))), .38) * (.35 + .75 * hu); float item = smoothstep(.02, .0, rx - .40) * step(ry, hh) * step(.12, hu) * (.72 + .28 * smoothstep(.45, .1, rx)); vec2 qi = vec2((fract(cx) - .5) * iw, ry * shf);
      if (S == 1) { float fr = h21(vec2(floor(c3.x / .75) + id, row + sd)); gc = fr < .22 ? vec3(.60, .10, .05) : fr < .42 ? vec3(.78, .36, .04) : fr < .60 ? vec3(.24, .36, .07) : fr < .75 ? vec3(.74, .58, .08) : fr < .88 ? vec3(.22, .05, .14) : vec3(.48, .30, .16); gc *= .7 + .5 * hu; float d1 = length(qi - vec2(0., .07)), d2b = length(vec2((fract(cx + .5) - .5) * iw, ry * shf - .165)); item = max(smoothstep(.075, .066, d1), smoothstep(.075, .066, d2b)); gc *= 1.15 - 4. * min(d1, d2b); }
      else if (S == 2) { float gw = ry > .84 ? .05 : ry > .74 ? .33 : .25 + .06 * (1. - ry); item = step(abs(qi.x), gw * iw / .8) * step(.16 + .3 * h21(vec2(it, id)), ry) * step(ry, .9); gc = mix(vec3(dot(gc, vec3(.4))) + .12, .45 + .4 * cos(6.28 * (hu + vec3(0., .33, .67))), .45) * (.75 + .25 * sin(qi.x * 90.)); }
      else if (S == 4) { item = smoothstep(.052, .046, abs(length(qi - vec2(0., .14)) - .0) ) * step(.02, length(qi - vec2(0., .14))); gc = vec3(.95, .66, .22) * (.6 + .8 * hu); }
      float board = S == 2 ? smoothstep(.915, .925, ry) * step(ry, .945) : smoothstep(.93, .96, ry); vec3 goods = mix(vec3(.10, .085, .07) * (.6 + .4 * ry), gc, item); goods = mix(goods, vec3(.34, .27, .19), board); goods = mix(goods, vec3(.17, .14, .105), smoothstep(.02, .10, fw * 1.4) * .8); if (S == 3) { float ln = length(vec2((fract(c3.x / .95) - .5) * .95, (c3.y - .52) * 1.2)); goods = mix(vec3(.20, .11, .06), vec3(.36, .24, .13), smoothstep(-1.1, .9, c3.y)); goods = mix(goods, vec3(.09, .05, .03), step(c3.y, -.45) * step(.16, fract(c3.x / .62 + .2 * h1))); goods += vec3(.9, .55, .22) * (smoothstep(.13, .10, ln) + .22 * exp(-ln * 4.)); }
      if (S == 4) goods = mix(goods, vec3(.10, .02, .03), (1. - item) * .5);
      goods *= .55 + .45 * smoothstep(1.4, -.2, abs(c3.y - .7)); goods *= .8;
      bool shut = ch < .09; vec3 gl = goods * .5; float gr = .08; if (shut) { gl = vec3(.30) * (.75 + .25 * sin(c.y * 62.)); gr = .5; frame = 0.; }
      vec3 inn = mix(gl, vec3(.10, .09, .085), frame); inn = mix(wall * .35, inn, in2); vec3 o = wall * .9;
      float sb = smoothstep(fw, -fw, max(abs(x) - bw * .47, abs(fy - 2.88) - .25)); vec2 gq = vec2(x * 5.2, (fy - 2.88) * 9.); float gl2 = step(.38, h21(floor(gq * vec2(1.6, 2.)) + id * 7. + sd)) * step(abs(gq.y), 1.3) * step(abs(x), bw * (.16 + .2 * h21(vec2(id, 3. + sd)))) * step(.18, fract(gq.x * .55)); gl2 *= 1. - smoothstep(.03, .09, fw);
      vec3 tx = dot(sg, vec3(.4)) > .25 ? vec3(.06) : vec3(.85); o = mix(o, mix(sg, tx, gl2), sb); bc = mix(o, inn, w); bR = mix(.8, mix(.3, gr, in2 * (1. - frame)), w); tn = mix(tn, vec3(0,0,1), w);
      float on = shut ? 0. : 1.; bE = (goods * vec3(1., .86, .66) * 1.5 + .05) * w * in2 * (1. - frame) * on * mix(.12, .75, uNight) + sg * sb * uNight * .3 * step(.35, ch) + tx * gl2 * sb * uNight * .8;
    } else {
      float ww = min(stone ? mix(1.1, 1.7, h2) : mix(1.05, 2.05, h2), bw * .74), wh = stone ? 2.3 : mix(1.35, 1.8, h3), sy = stone ? 1.15 : mix(.75, 1.02, h4); if (side) ww = min(.6, bw * .6); if ((fg & 8) == 8) { ww = min(1., bw * .55); wh = min(1.8, top * .7); sy = .3; } bool door = gfl && !stone && abs(id - floor(nb * .5)) < .5 && (fg & 2) == 2 && !side; if (door) { sy = -.05; wh = 2.35; ww = min(1.25, bw * .6); }
      bool arch = stone || h1 > .84; vec2 c = vec2(x, fy - sy - wh * .5), h = vec2(ww, wh) * .5;
      #define RECT(q) (arch && (q).y > h.y - h.x ? length((q) - vec2(0., h.y - h.x)) - h.x : max(abs((q).x) - h.x, abs((q).y) - h.y))
      bool has = door || h21(vec2(id * 3.1 + sd, flo * 1.3)) > (stone ? 0. : .05); float d = has ? RECT(c) : 1.; float w = smoothstep(fw, -fw, d); float dep = stone ? .4 : .17; vec2 c2 = c + vt * dep; float d2 = RECT(c2); float in2 = smoothstep(fw, -fw, d2);
      float sur = has ? smoothstep(fw, -fw, d - (h3 > .45 ? .13 : 0.)) * step(.45, h3) : 0.; vec3 trim = mix(vec3(.72, .69, .62), wall * 1.25, .4); float sill = has && !door ? smoothstep(fw, -fw, max(abs(x) - h.x - .1, abs(fy - sy + .05) - .06)) : 0.; float sh = has ? smoothstep(.45, 0., sy - .1 - fy) * step(fy, sy - .1) * step(abs(x), h.x + .1) * .22 : 0.;
      float cor = smoothstep(fw, -fw, abs(fy - H + .1) - .07) * step(h2, .45) ; vec3 o = wall * (1. - sh); o = mix(o, trim, max(max(sur, sill), cor * .7)); 
      float fr = max(smoothstep(-.06 - fw, -.06 + fw, d2), smoothstep(.032 + fw, .032 - fw, abs(c2.x))); if (h4 > .5) fr = max(fr, smoothstep(.028 + fw, .028 - fw, abs(c2.y - h.y * .45))); vec3 fcx = h2 > .3 ? vec3(.72, .71, .68) : vec3(.16, .10, .065);
      float cu = h21(vec2(id * 5.3, flo * 2.7 + sd)); vec2 c3 = c + vt * .45; float cur = cu < .55 ? smoothstep(.0, .04, abs(c3.x) - h.x * (cu * 1.1)) : cu < .8 ? step(h.y * (1. - (cu - .55) * 5.), c3.y) : 0.; vec3 gl = mix(vec3(.022, .028, .032), vec3(.46, .43, .38) * (.8 + .2 * sin(c3.x * 40.)), cur * .8); float gr = .07;
      if (door) { gl = mix(vec3(.10, .05, .03), vec3(.05, .07, .07), h3) * (.8 + .3 * step(.5, fract(c2.y * 1.6))); gr = .45; fcx *= .4; }
      if (gfl && !door && !stone) { float gx = abs(fract(c.x * 7.) - .5), gy = abs(fract(c.y * 2.4) - .5); float bar = max(smoothstep(.09 + fw * 7., .09, gx), smoothstep(.05 + fw * 3., .05, gy)); gl = mix(gl, vec3(.05), bar * (1. - smoothstep(.02, .07, fw))); }
      vec3 inn = mix(gl, fcx, fr * (stone ? .5 : 1.)); inn = mix(wall * .42, inn, in2); bc = mix(o, inn, w); bR = mix(.92, mix(.6, gr, in2 * (1. - fr)), w); tn = mix(tn, vec3(0, 0, 1), w);
      float lit = step(1. - .42 * uNight, h21(vec2(id * 1.7 + sd * 3.1, flo * 4.1 + sd))) * (door ? 0. : 1.); vec3 lc = mix(vec3(1., .70, .38), vec3(1., .88, .70), h21(vec2(sd, id + flo))); bE = lc * lit * w * in2 * (1. - fr) * (.35 + .6 * cur) * uNight * .42;
      float cov = has ? ww * wh / (bw * H) : 0.; float far = smoothstep(.35, 1.5, fw); vec3 av = mix(wall, mix(vec3(.04, .05, .055), vec3(.3), .28), cov); bc = mix(bc, av, far); bR = mix(bR, .8, far); bE = mix(bE, lc * lit * cov * uNight * .42, far);
    }
  }
} else if (kd == 1) { vec2 q = vec2(buv.x, buv.y) / 2.1; vec3 tx = lay(7, q); float n = fbm(vWP.xz * .5 + sd); float far = smoothstep(.12, .7, fw); bc *= mix(mix(vec3(1.), tx, .85), vec3(1.), far) * (.72 + .5 * n); bc = mix(bc, vec3(.13, .13, .09), smoothstep(.62, .9, fbm(vWP.xz * 1.1 + 40.)) * .4); tn = mix(vec3(0,0,1), layN(7, q), 1. - far); bR = .85; }
else if (kd == 2) { float n = fbm(vWP.xz * .4 + sd), m = fbm(vWP.xz * 2.3); bc *= (.62 + .55 * n) * (.85 + .25 * m) * mix(vec3(1.), lay(4, vWP.xz / 5.), .5); bR = .95; }
else if (kd == 4) { float s1 = abs(fract(buv.x / 1.15) - .5) * 1.15, s2 = abs(fract(buv.y / 2.4 + floor(buv.x / 1.15) * .5) - .5) * 2.4; float l = max(smoothstep(.06 + fw, .03, s1), smoothstep(.05 + fw, .02, s2)) * (1. - smoothstep(.15, .6, fw)); float n = fbm(vWP.xz * .6 + vWP.y * .4); bc *= (.75 + .45 * n) * (1. - .28 * l); bR = .48 + .25 * n; bM = .3; if (s1 < .12 && fw < .1) tn = vec3((fract(buv.x / 1.15) - .5) * -1.6, 0., 1.); }
else if (kd == 5) { bc *= mix(vec3(1.), lay(4, buv / 3.), .4) * (.85 + .25 * fbm(vWP.xz * .7 + vWP.y)); }
else if (kd == 8) { vec2 q = buv / 2.4; bc *= mix(vec3(1.), lay(5, q), .8) * (.8 + .35 * fbm(vec2(buv.x * .5, buv.y * .25))); tn = mix(vec3(0,0,1), layN(5, q), nearF); }
else if (kd == 9) { bR = .28; bM = .95; }
else if (kd == 7) { bR = .45; bM = .15; if (sd > 199. && sd < 201.) { float b = abs(fract(buv.x * 8.) - .5); float a = max(smoothstep(.12 + fw * 8., .12, .5 - b), step(.94, buv.y)); if (a < .5 && (fw < .12 || h21(floor(gl_FragCoord.xy)) > .34)) discard; } if (sd > 209.) { float r = length(fract(vec2(buv.x * 1.18, buv.y * 1.7)) - .5); bc *= .8 + .2 * step(.3, r); } }
else if (kd == 10) { if (sd < 150.) bc = mix(bc, vec3(.78, .75, .68), step(.5, fract(buv.x * 1.9))); bc *= .9; bE = bc * uNight * .15; }
else if (kd == 11) { vec2 q = buv / 2.8; float bd = smoothstep(.0, .06, .32 - abs(fract(buv.y / 2.1) - .5) * 2.1 + .0); vec3 st = bc * lay(6, q) * (.7 + .5 * fbm(buv * .5)); vec3 br = vec3(.30, .13, .08) * (.75 + .4 * step(.18, fract(buv.y * 7.))) * (.7 + .5 * fbm(buv)); bc = mix(st, br, bd * .85); bc = mix(bc, vec3(.05, .06, .03), smoothstep(.6, .85, fbm(buv * .35 + 9.)) * .45); tn = mix(vec3(0,0,1), layN(6, q), nearF); }
else if (kd == 13) { float W = vC.a * .25; bc = vec3(.078) * mix(vec3(1.), lay(0, vWP.xz / 3.3), .8) * (.8 + .4 * fbm(vWP.xz * .7)); tn = mix(vec3(0,0,1), layN(0, vWP.xz / 3.3), nearF); float ln = max(1., floor((W - 1.) / 3.3 + .3)), lw = (W - 1.) / ln, xx = (buv.x - .5) / lw; float f = abs(fract(xx + .5) - .5) * lw; float ps = smoothstep(fw + .07, .07 - fw * .3, f); float e = step(xx, .4) + step(ln - .4, xx); ps *= max(min(e, 1.), step(fract(buv.y / 9.), .4)); bc = mix(bc, vec3(.55), ps * .85); bR = .88; }
if ((fg & 128) == 128 && uNight > 0. && kd != 9) { float up = .55 + .45 * clamp(-Nw.y + .4, 0., 1.); bE += bc * (kd == 4 ? vec3(.5, .62, .8) : vec3(1., .66, .34)) * uNight * .42 * up * (.6 + .4 * vno(vWP.xz * .12)); }
diffuseColor.rgb = clamp(bc, 0., .9);
`;
export function buildingMaterial() {
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 1, metalness: 1 }); m.shadowSide = THREE.BackSide;
  return patch(m, { key: 'bld', vpars: 'attribute vec2 aUV; attribute vec4 aP; attribute vec4 aC; varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;', vmain: 'vUvB = aUV * .02; vP = aP; vC = aC; vWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;',
    pars: 'varying vec2 vUvB; flat varying vec4 vP; flat varying vec4 vC; varying vec3 vWN; varying vec3 vWP;', color: COLOR, rough: 'roughnessFactor = clamp(bR - uWet * .25, .04, 1.);', normal: 'if (tn.z < .9999) normal = dNormal(normal, tuv, tn);', emissive: 'metalnessFactor = bM; totalEmissiveRadiance = bE;' });
}
export function toGeometry(r) { const g = new THREE.BufferGeometry(); const A = (n, a, s, nm) => g.setAttribute(n, new THREE.BufferAttribute(a, s, nm)); A('position', r.pos, 4); g.attributes.position.itemSize = 4; A('normal', r.nor, 4, true); A('aUV', r.uv, 2); A('aP', r.p, 4); A('aC', r.c, 4); g.setIndex(new THREE.BufferAttribute(r.idx, 1)); return g; }
function bounds(g) { const p = g.attributes.position.array, b = new THREE.Box3(); let a = 1e9, c = 1e9, d = 1e9, e = -1e9, f = -1e9, h = -1e9; for (let i = 0; i < p.length; i += 4) { a = Math.min(a, p[i]); e = Math.max(e, p[i]); c = Math.min(c, p[i + 1]); f = Math.max(f, p[i + 1]); d = Math.min(d, p[i + 2]); h = Math.max(h, p[i + 2]); } b.min.set(a, c, d); b.max.set(e, f, h); g.boundingBox = b; g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); }
export function toMesh(r, mat, ox, oz, sc = .02) { const g = toGeometry(r); bounds(g); for (const k in g.attributes) g.attributes[k].onUpload(function () { this.array = null; }); g.index.onUpload(function () { this.array = null; }); const m = new THREE.Mesh(g, mat); m.scale.setScalar(sc); m.position.set(ox, 0, oz); m.castShadow = m.receiveShadow = true; m.updateMatrixWorld(); m.matrixAutoUpdate = false; return m; }
/* 工作线程池 */
export class Pool { constructor(n, init) { this.w = []; this.q = []; this.id = 0; this.cb = new Map(); for (let i = 0; i < n; i++) { const w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); w.busy = 0; w.onmessage = (e) => { w.busy--; const c = this.cb.get(e.data.id); this.cb.delete(e.data.id); c(e.data.r); this.pump(); }; w.onerror = (e) => console.error('worker', e.message, e.filename, e.lineno); w.postMessage(init); this.w.push(w); } }
  run(m, pri = 0) { return new Promise((res) => { this.q.push({ m, pri, res }); this.pump(); }); }
  pump() { this.q.sort((a, b) => a.pri - b.pri); for (const w of this.w) while (w.busy < 1 && this.q.length) { const j = this.q.shift(); const id = ++this.id; this.cb.set(id, j.res); w.busy++; w.postMessage({ ...j.m, id }); } } }
/* 建筑流式加载: 基础体块随视距, 细节仅近景 */
export class Buildings {
  constructor(scene, pool, q) { this.scene = scene; this.pool = pool; this.q = q; this.mat = buildingMaterial(); this.t = new Map(); const m = world.meta; this.n = m.ntx * m.ntz; this.group = new THREE.Group(); scene.add(this.group); this.loaded = 0; }
  center(i) { const m = world.meta; return [world.X0 + (i % m.ntx + .5) * m.tile, world.Z0 + ((i / m.ntx | 0) + .5) * m.tile]; }
  update(cam) {
    for (let i = 0; i < this.n; i++) {
      const [x, z] = this.center(i), d = Math.max(Math.abs(x - cam.x), Math.abs(z - cam.z)) - 200; let e = this.t.get(i); const far = this.q.bldDist, det = this.q.detDist;
      if (d < far) { if (!e) { this.t.set(i, e = { base: null, det: null, s: 1, ds: 0 }); this.pool.run({ t: 'bld', i, detail: false }, d).then((r) => { e.s = 2; this.loaded++; if (!r.idx.length) return; e.base = toMesh(r, this.mat, x, z); this.group.add(e.base); this.onAdd && this.onAdd(); }); } }
      else if (e && d > far + 500 && e.s === 2) { if (e.base) { this.group.remove(e.base); e.base.geometry.dispose(); } if (e.det) { this.group.remove(e.det); e.det.geometry.dispose(); } this.t.delete(i); continue; }
      if (!e) continue; if (d < det && !e.ds) { e.ds = 1; this.pool.run({ t: 'bld', i, detail: true }, d + 150).then((r) => { if (e.ds !== 1) return; e.ds = 2; if (!r.idx.length) return; e.det = toMesh(r, this.mat, x, z); this.group.add(e.det); }); }
      if (e.det && d > det + 200) { this.group.remove(e.det); e.det.geometry.dispose(); e.det = null; e.ds = 0; }
    }
  }
}
