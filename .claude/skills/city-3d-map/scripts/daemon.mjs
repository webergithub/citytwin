/* 常驻浏览器截图服务 (软件渲染也能用)。node daemon.mjs &   然后用 shots.py 发请求。页面要带 window.__pause 逐帧渲染, 避免软件渲染卡死 */
import { createRequire } from 'module'; import http from 'http'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let p, log = []; const open = async (u, w, h) => { if (p) await p.close(); log = []; p = await b.newPage({ viewport: { width: w, height: h } }); await p.addInitScript(() => { window.__pause = 1; }); p.on('console', (m) => { const t = m.text(); if (!/GPU stall|GL_CLOSE|\[vite\]/.test(t) && log.length < 30) log.push(t.slice(0, 1500)); }); p.on('pageerror', (e) => log.push('ERR ' + e.message + (e.stack || '').slice(0, 500))); await p.goto(u, { waitUntil: 'commit' }); };
http.createServer(async (q, r) => { let d = ''; for await (const c of q) d += c; const j = JSON.parse(d); let o; try {
  if (j.open) { await open(j.open, j.w || 1280, j.h || 720); o = 'ok'; }
  if (j.eval) o = await p.evaluate(j.eval);
  if (j.key) await p.keyboard[j.act || 'press'](j.key);
  if (j.click) await p.click(j.click, { timeout: 8000 });
  if (j.wait) { const t0 = Date.now(); let k = 0; while (Date.now() - t0 < j.wait) { await p.waitForTimeout(250); const s = await p.evaluate(() => window.__st && [window.__dbg.pool.q.length, window.__dbg.pool.w.reduce((a, w) => a + w.busy, 0)]).catch(() => null); if (s && !s[0] && !s[1]) { if (++k > 2) break; } else k = 0; } o = [o, Date.now() - t0, await p.evaluate(() => window.__st)]; }
  if (j.shot) { await p.evaluate(() => new Promise((f) => { const n = window.__st?.n ?? 0; window.__one = 1; const i = setInterval(() => { if ((window.__st?.n ?? 1) > n) { clearInterval(i); f(); } }, 30); })); await p.screenshot({ path: j.shot, timeout: 90000 }); }
  o = { o, st: j.shot ? await p.evaluate(() => [window.__rt | 0, window.__st?.calls, window.__st?.tris]) : 0, log }; log = []; } catch (e) { o = { err: e.message.slice(0, 1500), log }; } r.end(JSON.stringify(o)); }).listen(9333); console.log('截图服务已开: 9333');
