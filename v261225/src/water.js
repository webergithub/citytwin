import * as THREE from 'three';
import { patch } from './shared.js';
import { world } from './data.js';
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
vec3 a = texture(tW, q / 9.3 + cur * .11).xyz - .5, b = texture(tW, q.yx / 23.7 - cur.yx * .035 + .3).xyz - .5, c = texture(tW, q / 83. + cur * .012).xyz - .5, e = texture(tW, (q + q.yx * .3) / 410. + .7 + cur * .002).xyz - .5;
float f1 = 1. - smoothstep(60., 420., ds), f2 = 1. - smoothstep(300., 1800., ds), f3 = 1. - smoothstep(1200., 6000., ds); vec2 wn = a.xy * .55 * f1 + b.xy * .55 * f2 + c.xy * .42 * f3 + e.xy * .22; float calm = mix(.45, 1., smoothstep(2., 60., s)); wn *= calm * (.75 + .6 * e.z);
float rgh = mix(.07, .3, smoothstep(80., 3500., ds)); float depth = smoothstep(0., 55., s); vec3 col = mix(vec3(.030, .085, .080), vec3(.006, .026, .040), depth); col = mix(col, vec3(.010, .034, .036), step(vWP.x, 200.) * step(vWP.z, -200.) * .6);
float fo = smoothstep(2.2, 0., s + b.z * 3.) * smoothstep(.36, .62, vno(q * 2.6 + t * .3) + a.z * .5) * f2; float cap = smoothstep(.30, .42, a.z + b.z * .7 + c.z * .4) * f1 * depth * .5; fo = max(fo * .8, cap);
diffuseColor.rgb = mix(col, vec3(.55), fo); rgh = mix(rgh, .8, fo);`, rough: 'roughnessFactor = rgh;', normal: 'normal = normalize((viewMatrix * vec4(normalize(vec3(-wn.x, 1., -wn.y)), 0.)).xyz);' });
  const w = new THREE.Mesh(g, m); w.receiveShadow = false; w.frustumCulled = false; scene.add(w); return w;
}
