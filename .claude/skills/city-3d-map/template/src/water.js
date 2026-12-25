import * as THREE from 'three';
import { patch } from './shared.js';
import { world } from './data.js';
import { WATER } from './city/config.js';
const v3 = (a) => `vec3(${a.map((v) => v.toFixed(4)).join(', ')})`;
function waveNormals(S = 256) { // 可平铺多方向正弦谱
  const W = []; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) { const f = 1 + Math.floor(Math.pow(r(), 1.6) * 15), a = (r() - .5) * 2.6 + .6; const kx = Math.round(Math.cos(a) * f), kz = Math.round(Math.sin(a) * f); if (!kx && !kz) continue; const k = Math.hypot(kx, kz); W.push([kx, kz, r() * 6.28, .9 / Math.pow(k, 1.05)]); }
  const d = new Uint8Array(S * S * 4); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { let gx = 0, gz = 0, h = 0; for (const [kx, kz, p, a] of W) { const t = (kx * i + kz * j) / S * 6.28318 + p, c = Math.cos(t); gx += kx * a * c; gz += kz * a * c; h += a * Math.sin(t); } const k = (j * S + i) * 4; d[k] = 128 + gx * 13; d[k + 1] = 128 + gz * 13; d[k + 2] = 128 + h * 26; d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
export function makeWater(scene) {
  const g = new THREE.PlaneGeometry(60000, 60000, 1, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.MeshStandardMaterial({ roughness: .1, metalness: 0 }); m.userData.u = { tW: { value: waveNormals() }, uSdfR: { value: world.sr }, uSdfS: { value: new THREE.Vector2(world.sw, world.sh) } };
  patch(m, { key: 'water', vpars: 'varying vec3 vWP;', vmain: 'vWP = (modelMatrix * vec4(transformed, 1.)).xyz;', pars: 'varying vec3 vWP; uniform sampler2D tW, uSdf; uniform vec4 uBounds; uniform float uSdfR; uniform vec2 uSdfS;', color: /* glsl */`
vec2 q = vWP.xz; vec2 su = (q - uBounds.xy) / uBounds.zw; float s = 63.; if (su.x > 0. && su.x < 1. && su.y > 0. && su.y < 1.) { s = -(texture(uSdf, (q - uBounds.xy) / uSdfR / uSdfS + .5 / uSdfS).r * 255. - 128.) * .5; }
float ds = length(vWP - cameraPosition); float t = uTime; vec2 cur = vec2(.25, .97) * t;
vec2 qw = q + (vec2(vno(q / 61.), vno(q / 61. + 40.)) - .5) * 9.; const mat2 r1 = mat2(.8, .6, -.6, .8), r2 = mat2(.36, .93, -.93, .36), r3 = mat2(.94, -.34, .34, .94);
vec3 a = texture(tW, qw / 9.3 + cur * .11).xyz + texture(tW, r1 * qw / 5.9 - cur * .13).xyz * .7 - .85, b = texture(tW, r2 * qw / 23.7 - cur.yx * .035 + .3).xyz + texture(tW, r3 * qw / 37.1 + cur * .03).xyz - 1., c = texture(tW, r1 * qw / 113. + cur * .012).xyz + texture(tW, r2 * qw / 71. - cur * .016).xyz - 1., e = texture(tW, r3 * q / 710. + .7 + cur * .002).xyz - .5; b *= .7; c *= .7;
float gust = .45 + 1.1 * smoothstep(.25, .75, fbm(q / 260. + t * .004));
float f1 = 1. - smoothstep(30., 260., ds), f2 = 1. - smoothstep(150., 1100., ds), f3 = 1. - smoothstep(600., 3500., ds); vec2 wn = a.xy * .30 * f1 + b.xy * .30 * f2 + c.xy * .13 * f3 + e.xy * .035; float calm = mix(${WATER.river.toFixed(3)}, 1., smoothstep(24., 120., s)); wn *= calm * gust;
float rgh = mix(.09, .36, smoothstep(40., 1600., ds)) * (.8 + .3 * gust); float depth = smoothstep(0., 55., s); vec3 col = mix(${v3(WATER.shallow)}, ${v3(WATER.deep)}, depth);
float fo = smoothstep(2., 0., s + b.z * 2.) * smoothstep(.40, .66, fbm(q * 1.7 + t * .25)) * f2 * .6 * calm;
diffuseColor.rgb = mix(col, vec3(.5), fo); rgh = mix(rgh, .8, fo);`, rough: 'roughnessFactor = rgh;', normal: 'vec3 wN = normalize(vec3(-wn.x, 1., -wn.y)), wV = normalize(vWP - cameraPosition), wR = reflect(wV, wN); if (wR.y < .04) { wR.y = .04 + (.04 - wR.y) * .3; wN = normalize(normalize(wR) - wV); } normal = normalize((viewMatrix * vec4(wN, 0.)).xyz);' });
  const w = new THREE.Mesh(g, m); w.receiveShadow = false; w.frustumCulled = false; scene.add(w); return w;
}
