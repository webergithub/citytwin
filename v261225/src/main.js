import * as THREE from 'three';
import { loadWorld, world, SKIP, ll2xz, terrainH, near, shore } from './data.js';
import { loadTextures, U } from './shared.js';
import { Pool, Buildings, toMesh } from './buildings.js';
import { Terrain } from './terrain.js';
import { makeWater } from './water.js';
import { Env, Rain } from './sky.js';
import { Trees } from './trees.js';
import { makeBridges, groundH, deckAt, decks } from './bridges.js';
import { Rails, smoothRails, indexRails, clearTrees, nearTrack, trackY } from './rails.js';
import { Street, indexRoads, cutWalls, makeWalls, blocked } from './street.js';
import { Geo, K } from './geo.js';
import { buildNav, adj, route } from './nav.js';
import { Crowd } from './people.js';
import { Traffic } from './traffic.js';
import { Player } from './player.js';
import { indexSolids, move, phys, depth, floorH, roofAt, free as freeAt, reachable } from './physics.js';
import { Sound } from './audio.js';
import { Game } from './game.js';
import { Heli, site, airTop, airReady, hits, under, loadAir } from './heli.js';
import { t } from './i18n.js';
const $ = (i) => document.getElementById(i), qp = new URLSearchParams(location.search); for (const e of document.querySelectorAll('#load [data-t]')) e.textContent = t(e.dataset.t);
const coarse = matchMedia('(pointer: coarse)').matches; const qual = qp.get('q') || localStorage.getItem('ct_q') || (coarse ? 'low' : 'mid');
const Q = { low: { low: true, pr: 1, shadow: coarse ? 0 : 1024, shadowDist: 160, bldDist: 1500, detDist: 90, nearDist: 90, midDist: 450, nearPx: 512, midPx: 256, globalPx: 2048, treeFar: 1800, aniso: 2, treeNear: 45, crowd: 36, cars: 30, carR: 200 }, mid: { pr: 1.5, shadow: 2048, shadowDist: 420, bldDist: 4500, detDist: 220, nearDist: 180, midDist: 1000, nearPx: 1024, midPx: 512, globalPx: 3072, treeFar: 4000, aniso: 4, treeNear: 95, crowd: 100, cars: 80, carR: 330 }, high: { pr: 2, shadow: 4096, shadowDist: 800, bldDist: 11000, detDist: 400, nearDist: 300, midDist: 1600, nearPx: 1024, midPx: 512, globalPx: 4096, treeFar: 6500, aniso: 8, treeNear: 160, crowd: 170, cars: 140, carR: 460 } }[qual];
const fail = (e) => { console.error(e); if ($('load')) $('load').innerHTML = `<h1 class="ttl">${t('title')}</h1><p>${t(e && e.gl ? 'webgl' : 'err')}</p>`; };
async function boot() {
  let renderer; try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch { throw { gl: 1 }; }
  let done = 0; const step = (n = 1) => { done += n; if ($('bar')) $('bar').style.width = Math.min(100, done / 17 * 100) + '%'; }; const breathe = () => new Promise((r) => setTimeout(r, 0));
  let pr = Math.min(devicePixelRatio, Q.pr); renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight); renderer.toneMapping = THREE.CustomToneMapping; renderer.shadowMap.enabled = !!Q.shadow; renderer.shadowMap.type = THREE.PCFShadowMap; document.body.prepend(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, .12, 40000);
  await Promise.all([loadWorld(() => step()), loadTextures(Q.low).then(() => step(2))]); await breathe();
  const custom = [['galata', 28.97416, 41.02563], ['maiden', 29.00411, 41.02112], ['obelisk', 28.97543, 41.00592], ['tower', 28.96489, 41.01278, { tiers: [[5.5, 18, 8, 3], [4.2, 30, 12, 8], [5, 7, 8, 3], [4, 6, 8, 3], [3.2, 5, 8, 3]], cap: [3.4, 6] }], ['tower', 28.99480, 41.03755, { tiers: [[4.4, 8, 4, 3], [3.6, 7, 4, 3], [3, 6, 4, 3], [2.4, 5, 4, 3]], cap: [1.6, 3] }]].map(([k, lo, la, o]) => { const [x, z] = ll2xz(lo, la); return { k, x, z, o }; });
  const pool = new Pool(Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 4) - 1)), { t: 'init', skip: SKIP, meta: world.meta, terrain: world.terrain, bld: world.bld, mosques: world.mosques, custom, ground: world.groundRaw }); step();
  const env = new Env(renderer, scene, Q), terrain = new Terrain(scene, pool, Q), bld = new Buildings(scene, pool, Q), water = makeWater(scene); env.envMats = [water.material]; step(); await breathe();
  smoothRails(); clearTrees(); const trees = new Trees(renderer, scene, Q); step(); await breathe(); indexRoads(); buildNav(); cutWalls(); const bridges = makeBridges(scene, bld.mat), _r = indexRails(), street = new Street(scene, Q, trees), crowd = new Crowd(scene, Q, street, bridges), traffic = new Traffic(scene, Q); const rails = new Rails(scene, Q); makeWalls(scene, bld.mat, Geo, K, toMesh); indexSolids(); const rain = new Rain(scene); step(); await breathe();
  const snd = new Sound(), P = new Player(camera, renderer.domElement, street), _p = (phys.street = street, phys.player = P), heli = new Heli({ scene, pool, trees, traffic, P }), game = new Game({ scene, cam: camera, P, heli, snd, env, street, crowd, traffic, qual }); game.hour = game.cfg.hour; env.rain = game.cfg.rain ? 1 : 0; env.set(game.hour); game.text(); game.fly0(); const g0 = terrain.init();
  const free = qp.get('cam'); const view = (s) => { const v = s.split(',').map(Number), [cx, cz] = ll2xz(v[0], v[1]), [tx, tz] = ll2xz(v[3], v[4]); camera.position.set(cx, v[2] < 60 ? terrainH(cx, cz) + v[2] : v[2], cz); camera.lookAt(tx, v[5] < 60 ? terrainH(tx, tz) + v[5] : v[5], tz); }; if (free) { view(free); if (qp.get('h')) env.set(+qp.get('h')); $('load').remove(); }
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); if (game.bm) game.bm.dirty = 1; });
  let pt = performance.now(), n = 0, hs = 0, acc = 0, fr = 0; const T0 = pt;
  const loop = (once) => { const nw = performance.now(), raw = (nw - pt) / 1000, dt = Math.min(.05, raw); pt = nw; U.uTime.value = (nw - T0) / 1000; const ex = free ? [] : game.update(dt); const p = camera.position; if (!free && game.phase !== 'menu' && !game.paused) { game.hour = (game.hour + dt / 120) % 24; if (Math.abs(game.hour - env.hour) > .06) env.set(game.hour); } bld.update(p); terrain.update(p); trees.update(p); street.update(p); rails.update(p); phys.dyn.length = 0; crowd.update(p, dt, ex); traffic.update(p, dt, 1 - U.uNight.value, game.playing() && P.mode !== 'fly' && !(P.mode === 'heli' && heli.high) ? P : null); env.update(camera, U.uTime.value); rain.update(camera, dt, env.rain);
    if (!window.__pause || window.__one) { const a = performance.now(); renderer.render(scene, camera); if (window.__one) { renderer.getContext().finish(); window.__one = 0; window.__rt = performance.now() - a; } n++; acc += raw; if (++fr === 45) { const ms = acc / 45 * 1000; acc = fr = 0; const lim = Math.min(devicePixelRatio, Q.pr); let q = pr; if (ms > 27 && pr > .6) q = Math.max(.6, pr * .86); else if (ms < 17.4 && pr < lim) q = Math.min(lim, pr * 1.07); if (q !== pr && !document.hidden && !window.__fixed) { pr = q; renderer.setPixelRatio(pr); } } }
    window.__st = { n, loaded: bld.loaded, q: pool.q.length, busy: pool.w.reduce((a, w) => a + w.busy, 0), calls: renderer.info.render.calls, tris: renderer.info.render.triangles, pr }; requestAnimationFrame(() => loop()); };
  window.__dbg = { scene, camera, renderer, env, world, U, THREE, ll2xz, terrainH, bld, terrain, pool, water, trees, street, bridges, groundH, crowd, traffic, game, P, near, shore, deckAt, decks: () => decks.flatMap((d) => d.pts.slice(1).map((b, i) => [d.pts[i], b, d.w])), solid: (x, z, r = .4) => !!blocked(x, z, r), phys, depth, floorH, freeAt, reachable, adj, route, move, rails, nearTrack, trackY, heli, site, airTop, airReady, hits, under, loadAir, roofAt }; window.__view = view; loop(); step(3);
  await g0; const t0 = performance.now(); while (!free && pool.q.filter((j) => j.pri < 500).length && performance.now() - t0 < 12000) await new Promise((r) => setTimeout(r, 80)); if (!free) { $('menu').hidden = false; $('load').classList.add('off'); setTimeout(() => $('load')?.remove(), 900); } window.__ready = 1;
}
boot().catch(fail);
