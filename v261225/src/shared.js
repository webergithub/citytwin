import * as THREE from 'three';
import { baseURL } from './data.js';
/* 全局 uniform 与大气雾 (对所有内置材质生效) */
export const U = { uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uLayers: { value: null }, uLayersN: { value: null }, uMean: { value: [] }, uShop: { value: null }, uGlyph: { value: null }, uSdf: { value: null }, uBounds: { value: new THREE.Vector4() } };
THREE.ShaderChunk.fog_pars_vertex = `#ifdef USE_FOG\nvarying vec3 vFogV;\n#endif`;
THREE.ShaderChunk.fog_vertex = `#ifdef USE_FOG\nvFogV = mvPosition.xyz;\n#endif`;
THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG\nuniform vec3 fogColor; varying vec3 vFogV; uniform float fogDensity;\n#endif`;
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
{ float fd = length(vFogV); vec3 fv = vFogV / max(fd, 1e-4); float dy = dot(fv, vec3(viewMatrix[1][0], viewMatrix[1][1], viewMatrix[1][2]));
  const float H = 420.; float hh = exp(-max(cameraPosition.y, 0.) / H); float tt = dy * fd / H; float integ = abs(tt) < 1e-3 ? 1. : (1. - exp(-tt)) / tt;
  float fogFactor = 1. - exp(-fogDensity * fd * hh * integ); fogFactor = min(fogFactor, .985);
  vec3 fc = fogColor;
  #if defined(RE_Direct) && NUM_SUN_LIGHTS > 0
    float sg = pow(max(dot(fv, sunLights[0].direction), 0.), 9.); fc += sunLights[0].color * sg * .085;
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, fogFactor); }
#endif`;
// AgX + 提对比/饱和的调色 (胶片感, 避免灰蒙)
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) {
  vec3 c = clamp(AgXToneMapping(color), 0., 1.); c = pow(c, vec3(1.2)); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, 1.28), 0.); c *= mix(vec3(.985, .995, 1.03), vec3(1.03, 1.005, .955), smoothstep(.02, .55, l)); return clamp(c * 1.1, 0., 1.); }`);
const LN = 10;
async function atlas(url, srgb) {
  const im = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); const S = im.width, c = new OffscreenCanvas(S, im.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, S, im.height).data;
  const mean = []; if (srgb) for (let l = 0; l < LN; l++) { const m = [0, 0, 0]; let n = 0; for (let i = l * S * S * 4; i < (l + 1) * S * S * 4; i += 52) { for (let k = 0; k < 3; k++) m[k] += Math.pow(d[i + k] / 255, 2.2); n++; } mean.push(new THREE.Vector3(m[0] / n, m[1] / n, m[2] / n)); }
  const t = new THREE.DataArrayTexture(new Uint8Array(d.buffer), S, S, LN); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return [t, mean];
}
/* 橱窗照片 (数组纹理, 每层 4:3) 与店招字形 (单通道 SDF) */
async function shopTex(low) {
  const im = await createImageBitmap(await (await fetch(baseURL + 'tex/shops.webp')).blob(), { colorSpaceConversion: 'none' }), n = Math.round(im.height / im.width / .75), w = low ? 256 : 512, h = w * .75; const c = new OffscreenCanvas(w, h * n), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h * n);
  const t = new THREE.DataArrayTexture(new Uint8Array(x.getImageData(0, 0, w, h * n).data.buffer), w, h, n); t.format = THREE.RGBAFormat; t.wrapS = THREE.MirroredRepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; U.uShop.value = t;
}
async function glyphTex() {
  const im = await createImageBitmap(await (await fetch(baseURL + 'tex/font.webp')).blob(), { colorSpaceConversion: 'none' }), S = im.width, c = new OffscreenCanvas(S, S), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, S, S).data, a = new Uint8Array(S * S); for (let i = 0; i < a.length; i++) a[i] = d[i * 4];
  const t = new THREE.DataTexture(a, S, S, THREE.RedFormat); t.unpackAlignment = 1; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uGlyph.value = t;
}
export async function loadTextures(low) { const [a, b] = await Promise.all([atlas(baseURL + 'tex/diff.webp', true), atlas(baseURL + 'tex/nor.webp', false), shopTex(low), glyphTex()]); U.uLayers.value = a[0]; U.uMean.value = a[1]; U.uLayersN.value = b[0]; }
export const GLSL = /* glsl */`
precision highp sampler2DArray;
uniform float uTime, uNight, uWet; uniform sampler2DArray uLayers, uLayersN; uniform vec3 uMean[${LN}];
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vno(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return vno(p)*.5 + vno(p*2.13+7.1)*.28 + vno(p*4.7+3.3)*.22; }
vec3 lay(int l, vec2 uv){ return texture(uLayers, vec3(uv, float(l))).rgb / uMean[l]; }
vec3 layN(int l, vec2 uv){ return texture(uLayersN, vec3(uv, float(l))).xyz * 2. - 1.; }
vec3 dNormal(vec3 n, vec2 uv, vec3 t){ // 导数切线空间扰动 (视图空间)
  vec3 p = -vViewPosition, a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); float det = c.x*d.y - c.y*d.x; if (abs(det) < 1e-12) return n;
  vec3 T = (a*d.y - b*c.y) * sign(det), B = (b*c.x - a*d.x) * sign(det); float s = max(dot(T,T), dot(B,B)); if (s < 1e-16) return n; T /= sqrt(s); B /= sqrt(s); return normalize(T*t.x + B*t.y + n*t.z); }
`;
export function patch(mat, { pars = '', color = '', normal = '', emissive = '', rough = '', vpars = '', vmain = '', vbegin = '', uniforms = {}, key }) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, uniforms, mat.userData.u || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${vpars}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${vbegin}`).replace('#include <project_vertex>', `#include <project_vertex>\n${vmain}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>`).replace('void main() {', `${GLSL}\n${pars}\nvoid main() {`)
      .replace('#include <map_fragment>', `#include <map_fragment>\n${color}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rough}`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${emissive}`);
  }; mat.customProgramCacheKey = () => key; return mat;
}
