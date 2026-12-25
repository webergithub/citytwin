import * as THREE from 'three';
import { patch, U } from './shared.js';
import { world, terrainH, shore, baseURL, tilesIn } from './data.js';
const around = (x, z, s) => tilesIn(x - 30, z - 30, x + s + 30, z + s + 30); // 环境光遮蔽要用到的周边瓦片
const COLOR = /* glsl */`
float sdv = texture(uSdf, (vWP.xz - uBounds.xy) / uSdfR / uSdfS + .5 / uSdfS).r * 255. - 128.; if (sdv < -.4) discard;
vec2 P2 = vWP.xz; vec4 G = texture(tGnd, (P2 - uOrg.xy) / uOrg.z); float fw = max(length(dFdx(P2)), length(dFdy(P2))); float tx = uOrg.z / uOrg.w; float sh = clamp(.5 - fw / tx * .5, .02, .42); vec3 g = smoothstep(vec3(.5 - (.5 - sh)), vec3(.5 + (.5 - sh)), G.rgb); if (tx > 1.5) g = G.rgb;
vec3 q = 1. - g; float wY = q.r*q.g*q.b, wA = g.r*q.g*q.b, wS = q.r*g.g*q.b, wG = q.r*q.g*g.b, wW = g.r*g.g*q.b, wD = q.r*g.g*g.b, wC = g.r*q.g*g.b, wP = g.r*g.g*g.b;
float det = 1. - smoothstep(.05, .5, fw); float n1 = fbm(P2 * .06), n2 = fbm(P2 * .7 + 5.); vec3 c = vec3(0.); vec3 tn = vec3(0.); vec2 dx = dFdx(P2), dy = dFdy(P2); float gR = 0.;
vec3 sat = texture(tSat, (P2 - uBounds.xy) / uBounds.zw).rgb; float satL = dot(sat, vec3(.3333));
#define LY(l, s) (textureGrad(uLayers, vec3(P2 / s, float(l)), dx / s, dy / s).rgb / uMean[l])
#define LN2(l, s) (textureGrad(uLayersN, vec3(P2 / s, float(l)), dx / s, dy / s).xyz * 2. - 1.)
if (wY > .004) { vec3 a = vec3(.235, .22, .195) * mix(LY(1, 3.1), LY(0, 4.7), .5) * (.7 + .6 * n2); a = mix(a, vec3(.10, .115, .05) * LY(3, 2.3), smoothstep(.55, .75, n1 + n2 * .3 - .1) * .7); c += wY * a; tn += wY * LN2(1, 3.1); gR += wY * .95; }
if (wA > .004 || wP > .004) { vec3 a = vec3(.078, .078, .082) * mix(vec3(1.), LY(0, 3.3), .8) * (.8 + .45 * n2); a *= 1. + .16 * smoothstep(.5, .7, fbm(P2 * .21 + 11.)); c += wA * a + wP * mix(a, vec3(.62), .55 + .4 * n2); tn += (wA + wP) * LN2(0, 3.3); gR += wA * .88 + wP * .75; }
if (wS > .004) { c += wS * vec3(.155, .147, .138) * LY(2, 2.4) * (.75 + .5 * n2); tn += wS * LN2(2, 2.4); gR += wS * .8; }
if (wW > .004) { c += wW * vec3(.30, .28, .25) * mix(LY(9, 2.6), LY(1, 2.6), step(.5, fract(floor(n1 * 6.) * .5))) * (.75 + .45 * n2); tn += wW * LN2(9, 2.6); gR += wW * .85; }
if (wG > .004) { vec3 a = mix(vec3(.052, .085, .022), vec3(.12, .118, .045), smoothstep(.35, .75, n1)) * mix(LY(3, 2.2), LY(3, 7.3), .4); a *= .75 + .5 * n2; a = mix(a, sat * .55, .18); c += wG * a; tn += wG * LN2(3, 2.2); gR += wG * .97; }
if (wD > .004) { c += wD * vec3(.25, .21, .155) * LY(4, 3.7) * (.75 + .5 * n2); tn += wD * LN2(4, 3.7); gR += wD * .96; }
if (wC > .004) { c += wC * mix(vec3(.035, .10, .06), vec3(.20, .06, .04), step(.5, h21(floor(P2 / 60.)))) * (.85 + .3 * n2) * LY(0, 2.); tn += wC * vec3(0, 0, 1); gR += wC * .9; }
c = mix(c, c * sat / max(satL, .04) * (.75 + satL), (wY + wW * .5) * .45); float pond = smoothstep(.3, .05, G.a) * smoothstep(.5, .85, wD); c *= mix(mix(.34, 1., pow(G.a, .8)), 1., pond); tn = normalize(mix(vec3(0., 0., 1.), tn + vec3(0., 0., 1e-3), det));
c = mix(c, c * mix(vec3(1.), sat / max(satL, .04), .5) * (.7 + satL * .8), smoothstep(300., 1500., length(vWP - cameraPosition)) * .75);
if (uWet > 0.) { float pu = smoothstep(.52, .62, fbm(P2 * .35 + 3.)) * uWet * (1. - wG); c *= mix(1., .55, uWet * .8); gR = mix(gR, mix(.35, .04, pu), uWet); tn = normalize(mix(tn, vec3(0., 0., 1.), pu)); }
if (pond > .01) { vec2 wv = (vec2(vno(P2 * 1.3 + uTime * .22), vno(P2 * 1.3 + 40. - uTime * .19)) - .5) * .16 * (1. - smoothstep(.1, .8, fw)); c = mix(c, vec3(.022, .034, .022), pond); gR = mix(gR, .06, pond); tn = normalize(mix(tn, vec3(wv, 1.), pond)); }
diffuseColor.rgb = c;
`;
export class Terrain {
  constructor(scene, pool, q) {
    this.scene = scene; this.pool = pool; this.q = q; const w = world; this.group = new THREE.Group(); scene.add(this.group);
    const st = new THREE.DataTexture(w.sdf, w.sw, w.sh, THREE.RedFormat); st.minFilter = st.magFilter = THREE.LinearFilter; st.unpackAlignment = 1; st.needsUpdate = true; U.uSdf.value = st; U.uBounds.value.set(w.X0, w.Z0, w.X1 - w.X0, w.Z1 - w.Z0);
    this.sat = new THREE.TextureLoader().load(baseURL + 'data/sat.webp'); this.sat.colorSpace = THREE.SRGBColorSpace; this.sat.anisotropy = 4; this.sat.flipY = false;
    const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blank.needsUpdate = true; this.gTex = { value: blank }; this.gOrg = { value: new THREE.Vector4(w.X0, w.Z0, Math.max(w.X1 - w.X0, w.Z1 - w.Z0), q.globalPx) }; this.gMat = this.mat(this.gTex, this.gOrg);
    this.tiles = []; const m = w.meta, N = 40; const idx = []; for (let qz = 0; qz < 2; qz++) for (let qx = 0; qx < 2; qx++) for (let j = qz * 20; j < qz * 20 + 20; j++) for (let i = qx * 20; i < qx * 20 + 20; i++) { const a = j * (N + 1) + i; idx.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); } const index = new THREE.BufferAttribute(new Uint16Array(idx), 1);
    // 远处瓦片: 内部每 4 格合一, 边缘保留原分段 (与邻居严丝合缝), 三角形数降到约八分之一
    const lod = [], V = (i, j) => j * (N + 1) + i; for (let j = 0; j < N; j += 4) for (let i = 0; i < N; i += 4) { const R = []; const side = (x, y, dx, dy, edge) => { for (let k = 0; k < 4; k += edge ? 1 : 4) R.push(V(x + dx * k, y + dy * k)); }; side(i, j, 0, 1, i === 0); side(i, j + 4, 1, 0, j + 4 === N); side(i + 4, j + 4, 0, -1, i + 4 === N); side(i + 4, j, -1, 0, j === 0); if (R.length === 4) lod.push(R[0], R[1], R[3], R[3], R[1], R[2]); else { const c = V(i + 2, j + 2); R.forEach((v, k) => lod.push(c, v, R[(k + 1) % R.length])); } } this.idx = index; this.lod = new THREE.BufferAttribute(new Uint16Array(lod), 1);
    for (let tz = 0; tz < m.ntz; tz++) for (let tx = 0; tx < m.ntx; tx++) {
      const x0 = w.X0 + tx * 400, z0 = w.Z0 + tz * 400; let land = false; const pos = new Float32Array(1681 * 3), nor = new Int8Array(1681 * 4); let k = 0; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) { const x = x0 + i * 10, z = z0 + j * 10, h = w.terrain[(tz * 40 + j) * w.tw + tx * 40 + i] / 20; pos[k * 3] = i * 10; pos[k * 3 + 1] = h; pos[k * 3 + 2] = j * 10; const hx = terrainH(x + 10, z) - terrainH(x - 10, z), hz = terrainH(x, z + 10) - terrainH(x, z - 10), l = Math.hypot(hx, 20, hz); nor[k * 4] = -hx / l * 127; nor[k * 4 + 1] = 20 / l * 127; nor[k * 4 + 2] = -hz / l * 127; if (!land && shore(x, z) > -12) land = true; }
      if (!land) { this.tiles.push(null); continue; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setIndex(this.lod); g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, this.gMat); mesh.position.set(x0, 0, z0); mesh.receiveShadow = true; mesh.updateMatrixWorld(); mesh.matrixAutoUpdate = false; this.group.add(mesh); this.tiles.push({ mesh, x0, z0, mid: null, near: [null, null, null, null], mats: null, mode: 0 });
    }
    this.outer();
  }
  mat(tGnd, uOrg) { const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }); m.userData.u = { tGnd, uOrg, tSat: { value: this.sat }, uSdfR: { value: world.sr }, uSdfS: { value: new THREE.Vector2(world.sw, world.sh) } };
    return patch(m, { key: 'ter', vpars: 'varying vec3 vWP;', vmain: 'vWP = (modelMatrix * vec4(transformed, 1.)).xyz;', pars: 'varying vec3 vWP; uniform sampler2D tGnd, tSat, uSdf; uniform vec4 uOrg, uBounds; uniform float uSdfR; uniform vec2 uSdfS;', color: COLOR, rough: 'roughnessFactor = gR;', normal: 'if (tn.z < .9999) normal = normalize((viewMatrix * vec4(normalize(inverseTransformDirection(normal, viewMatrix) + vec3(tn.x, 0., -tn.y) * .9), 0.)).xyz);' }); }
  async init() { const r = await this.pool.run({ t: 'gnd', x: world.X0, z: world.Z0, size: Math.max(world.X1 - world.X0, world.Z1 - world.Z0), px: this.q.globalPx }, -10); this.gTex.value = this.tex(r); }
  tex(r) { const t = new THREE.DataTexture(r.data, r.px, r.px, THREE.RGBAFormat); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = this.q.aniso; t.onUpdate = () => { t.image.data = null; t.onUpdate = null; }; t.needsUpdate = true; return t; }
  update(cam) {
    const q = this.q; for (const t of this.tiles) { if (!t) continue; const d = Math.max(Math.abs(t.x0 + 200 - cam.x), Math.abs(t.z0 + 200 - cam.z)) - 200, hgt = Math.max(0, cam.y - terrainH(cam.x, cam.z) - 60);
      const wantMid = d + hgt < q.midDist; if (wantMid && !t.mid) { t.mid = { s: 1, tex: { value: this.gTex.value }, org: { value: this.gOrg.value.clone() } }; t.mid.mat = this.mat(t.mid.tex, t.mid.org); const M = t.mid; this.pool.run({ t: 'gnd', x: t.x0, z: t.z0, size: 400, px: q.midPx, tiles: around(t.x0, t.z0, 400) }, d + 40).then((r) => { M.tex.value = this.tex(r); M.org.value.set(t.x0, t.z0, 400, q.midPx); M.s = 2; }); }
      if (t.mid && t.mid.s === 2 && d + hgt > q.midDist + 400) { t.mid.tex.value.dispose(); t.mid.mat.dispose(); t.mid = null; t.dirty = true; }
      let any = false; if (d + hgt < q.nearDist + 200) for (let k = 0; k < 4; k++) { const x = t.x0 + (k & 1) * 200, z = t.z0 + (k >> 1) * 200, dd = Math.max(Math.abs(x + 100 - cam.x), Math.abs(z + 100 - cam.z)) - 100 + hgt; let n = t.near[k]; if (dd < q.nearDist && !n) { n = t.near[k] = { s: 1, tex: { value: null }, org: { value: new THREE.Vector4(x, z, 200, q.nearPx) } }; this.pool.run({ t: 'gnd', x, z, size: 200, px: q.nearPx, tiles: around(x, z, 200) }, dd).then((r) => { n.tex.value = this.tex(r); n.mat = this.mat(n.tex, n.org); n.s = 2; t.dirty = true; }); } else if (n && n.s === 2 && dd > q.nearDist + 120) { n.tex.value.dispose(); n.mat.dispose(); t.near[k] = null; t.dirty = true; } }
      else for (let k = 0; k < 4; k++) { const n = t.near[k]; if (n && n.s === 2) { n.tex.value.dispose(); n.mat.dispose(); t.near[k] = null; } }
      for (const n of t.near) if (n && n.s === 2) any = true; const base = t.mid && t.mid.s === 2 ? t.mid.mat : this.gMat; const g = t.mesh.geometry;
      const ix = d + hgt * .5 > 900 && !any ? this.lod : this.idx; if (g.index !== ix) g.setIndex(ix);
      if (any) { if (!g.groups.length) for (let k = 0; k < 4; k++) g.addGroup(k * 2400, 2400, k); t.mesh.material = t.near.map((n) => n && n.s === 2 ? n.mat : base); } else { if (g.groups.length) g.clearGroups(); t.mesh.material = base; } }
  }
  /* 石砌驳岸; wall(x,z) 为真处加约 1 m 高的石护墙 (桥头 gap(x,z) 处留口) */
  quay(gap = () => false, wall = () => false) {
    const q0 = (world.meta.quay || 1.7) + .02, pos = [], nor = [], uv = [], idx = [];
    for (const p of world.coast) { let u = 0; for (let i = 0; i + 3 < p.length; i += 2) {
      const ax = p[i], az = p[i + 1], bx = p[i + 2], bz = p[i + 3], L = Math.hypot(bx - ax, bz - az); if (L < .05) continue; let nx = (bz - az) / L, nz = -(bx - ax) / L; if (shore((ax + bx) / 2 + nx * 5, (az + bz) / 2 + nz * 5) > shore((ax + bx) / 2 - nx * 5, (az + bz) / 2 - nz * 5)) { nx = -nx; nz = -nz; }
      const W0 = wall((ax + bx) / 2, (az + bz) / 2), n = Math.max(1, Math.ceil(L / (W0 ? 4 : 12)));
      for (let k = 0; k < n; k++) {
        const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, x1 = ax + (bx - ax) * (k + 1) / n, z1 = az + (bz - az) * (k + 1) / n, l = L / n; const top = (x, z) => Math.max(q0, terrainH(x, z) + .04, terrainH(x - nx * 1.6, z - nz * 1.6) + .04); const h0 = top(x0, z0), h1 = top(x1, z1), w = W0 && !gap((x0 + x1) / 2, (z0 + z1) / 2) ? 1.05 : 0;
        const V = (x, y, z, a, b, d, uu, vv) => { pos.push(x, y, z); nor.push(a, b, d); uv.push(uu, vv); }, Q = (o0, y0, y0b, o1, y1, y1b, a, b, d, v0, v1) => { const s = pos.length / 3; V(x0 + nx * o0, y0, z0 + nz * o0, a, b, d, u, v0); V(x1 + nx * o0, y0b, z1 + nz * o0, a, b, d, u + l, v0); V(x1 + nx * o1, y1b, z1 + nz * o1, a, b, d, u + l, v1); V(x0 + nx * o1, y1, z0 + nz * o1, a, b, d, u, v1); idx.push(s, s + 1, s + 2, s, s + 2, s + 3); };
        Q(.35, -3, -3, .35, h0 + w, h1 + w, nx, 0, nz, -3, h0 + w); if (w) { Q(.42, h0 + w, h1 + w, -.22, h0 + w, h1 + w, 0, 1, 0, 0, .64); Q(-.2, h0 + w, h1 + w, -.2, h0 - 1.2, h1 - 1.2, -nx, 0, -nz, w, -1.2); } else { Q(.35, h0, h1, -1.3, h0, h1, 0, 1, 0, 0, 1.65); Q(-1.3, h0, h1, -1.3, h0 - 1.2, h1 - 1.2, -nx, 0, -nz, 0, -1.2); } u += l;
      } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide }), { key: 'quay', vpars: 'varying vec2 vQ; varying float vYy;', vmain: 'vQ = uv; vYy = position.y;', pars: 'varying vec2 vQ; varying float vYy;', color: 'float wl = smoothstep(.9, .1, vYy); diffuseColor.rgb = vec3(.27, .25, .22) * lay(5, vQ / 3.) * (.7 + .5 * fbm(vQ * .6)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.03, .045, .025), wl * .85); vec3 tn = layN(5, vQ / 3.);', rough: 'roughnessFactor = mix(.9, .35, wl);', normal: 'normal = dNormal(normal, vQ, tn);' }); const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; this.group.add(mesh);
  }
  outer() { // 核心区之外的真实地形 + 卫星影像
    const dv = new Float32Array(world.outer, 0, 4), h = new Int16Array(world.outer, 16), N = 241, [ax, az, bx, bz] = dv; const pos = new Float32Array(N * N * 3), uv = new Float32Array(N * N * 2), idx = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, y = h[k] / 10; pos.set([ax + (bx - ax) * i / 240, y < 1.2 ? -14 : y - 2, az + (bz - az) * j / 240], k * 3); uv.set([i / 240, j / 240], k * 2); if (i < 240 && j < 240) idx.push(k, k + N, k + 1, k + 1, k + N, k + N + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const t = new THREE.TextureLoader().load(baseURL + 'data/outer.webp'); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 8;
    const m = patch(new THREE.MeshStandardMaterial({ map: t, roughness: 1 }), { key: 'outer', vpars: 'varying vec3 vWP;', vmain: 'vWP = transformed;', pars: 'varying vec3 vWP; uniform vec4 uBounds;', color: 'vec2 q2 = (vWP.xz - uBounds.xy) / uBounds.zw; if (q2.x > .0005 && q2.x < .9995 && q2.y > .0005 && q2.y < .9995) discard; diffuseColor.rgb *= .62 * (.8 + .4 * fbm(vWP.xz * .02));', emissive: 'totalEmissiveRadiance = vec3(1., .7, .4) * step(.985, h21(floor(vWP.xz / 26.))) * uNight * .5 * step(.09, diffuseColor.r);' }); const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; this.group.add(mesh);
  }
}
