import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { SunLight } from 'three/addons/lights/SunLight.js';
import { U } from './shared.js';
const C = (r, g, b) => new THREE.Color(r, g, b); const lerpK = (ks, h) => { let i = 0; while (i < ks.length - 2 && h > ks[i + 1][0]) i++; const [a, A] = ks[i], [b, B] = ks[i + 1]; const t = Math.min(Math.max((h - a) / (b - a), 0), 1); return A.map((v, k) => v + (B[k] - v) * t); };
export class Env {
  constructor(renderer, scene, q) {
    this.r = renderer; this.scene = scene; this.sky = new Sky(); this.sky.scale.setScalar(45000); scene.add(this.sky); this.sun = new SunLight(0xffffff, 3); scene.add(this.sun); this.hemi = new THREE.HemisphereLight(0xffffff, 0x887766, .3); scene.add(this.hemi); scene.fog = new THREE.FogExp2(0xffffff, .00006); if (q.shadow) { this.sun.castShadow = true; this.sun.shadow.mapSize.set(q.shadow, q.shadow); this.sun.shadow.bias = -.0004; this.sun.shadow.normalBias = .12; this.sun.shadow.camera.far = q.shadowDist; }
    this.pm = new THREE.PMREMGenerator(renderer); this.es = new THREE.Scene(); this.sky2 = new Sky(); this.sky2.scale.setScalar(1000); this.es.add(this.sky2); const gd = new THREE.Mesh(new THREE.CircleGeometry(900, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x666666 })); gd.position.y = -12; this.gd = gd; this.es.add(gd);
    const n = 1400, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = Math.random() * 6.283, v = Math.random() * .97 + .03, c = Math.sqrt(1 - v * v); p.set([Math.cos(u) * c * 20000, v * 20000, Math.sin(u) * c * 20000], i * 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfdcff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); this.stars.frustumCulled = false; scene.add(this.stars); this.dir = new THREE.Vector3(); this.rain = 0;
  }
  set(hour) { // 真实太阳几何 (北纬 41°, 五月下旬)
    this.hour = hour; const lat = 41.015 * Math.PI / 180, dec = 20 * Math.PI / 180, H = (hour - 13.05) * 15 * Math.PI / 180; const sinE = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H), el = Math.asin(sinE); const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)); // 自南向西
    const d = this.dir.set(-Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); const e = el * 180 / Math.PI; const day = THREE.MathUtils.smoothstep(e, -5, 9), night = 1 - THREE.MathUtils.smoothstep(e, -6.5, 1.5); U.uNight.value = night; const wet = this.rain; U.uWet.value = wet;
    const sc = lerpK([[-3, [1, .30, .10]], [2, [1, .45, .20]], [8, [1, .66, .40]], [20, [1, .86, .69]], [45, [1, .95, .87]], [75, [1, .97, .92]]], e);
    const si = lerpK([[-2, [0]], [1.5, [1.4]], [8, [4.2]], [25, [6.4]], [60, [7.4]]], e)[0] * (1 - wet * .88); const up = e > -1.5;
    if (up) { this.sun.position.copy(d).setY(Math.max(d.y, .05)); this.sun.color.setRGB(...sc); this.sun.intensity = si; } else { this.sun.position.set(-.45, .7, .35); this.sun.color.setRGB(.55, .68, 1); this.sun.intensity = .16 * night; }
    for (const s of [this.sky, this.sky2]) { const u = s.material.uniforms; u.rayleigh.value = lerpK([[0, [2.6]], [12, [1.7]], [40, [1.1]]], e)[0] * (1 + wet); u.mieCoefficient.value = lerpK([[0, [.006]], [20, [.0045]], [50, [.004]]], e)[0] * (1 + wet * 6); u.mieDirectionalG.value = .8; u.sunPosition.value.copy(d); u.cloudCoverage.value = .36 + wet * .5; u.cloudDensity.value = .38 + wet * .4; u.cloudElevation.value = .5; u.cloudScale.value = .00016; }
    this.sky2.material.uniforms.showSunDisc.value = 0; this.gd.material.color.setRGB(...[.30, .29, .27].map((v) => v * (.03 + day * .75))); if (this.env) this.env.dispose(); this.env = this.pm.fromScene(this.es, 0, 1, 5000); this.scene.environment = this.env.texture; this.scene.environmentIntensity = .28; for (const m of this.envMats || []) { m.envMap = this.env.texture; m.envMapIntensity = .8; } 
    this.hemi.color.setRGB(...lerpK([[-8, [.10, .14, .26]], [0, [.45, .42, .52]], [12, [.80, .82, .90]], [50, [.86, .90, .96]]], e)); this.hemi.groundColor.setRGB(.46 * day + .06, .38 * day + .05, .28 * day + .05); this.hemi.intensity = .22 + day * .42;
    const fc = lerpK([[-9, [.010, .014, .028]], [-3, [.13, .12, .19]], [1, [.50, .34, .30]], [6, [.62, .52, .47]], [16, [.50, .60, .72]], [45, [.44, .58, .76]]], e).map((v) => v * (1 - wet * .35)); this.scene.fog.color.setRGB(...fc); this.scene.fog.density = lerpK([[-5, [.00006]], [3, [.00008]], [20, [.000042]], [50, [.000032]]], e)[0] * (1 + wet * 5);
    this.r.toneMappingExposure = lerpK([[-10, [1.4]], [-2, [1.05]], [6, [.85]], [25, [.66]], [60, [.60]]], e)[0]; this.stars.material.opacity = night * (1 - wet) * .9;
  }
  update(cam, t) { this.sky.position.copy(cam.position); this.stars.position.copy(cam.position); this.sky.material.uniforms.time.value = t; }
}
