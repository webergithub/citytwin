// 截图工具: node test/shot.mjs out.png "?cam=..&h=.." [w h] [waitMs]
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [out, q, w = 1280, h = 720, wait = 90000] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } }); let ne = 0;
p.on('console', (m) => { const t = m.text(); if (/GPU stall|GL_CLOSE_PATH/.test(t)) return; if (ne++ < 12) console.log(t.slice(0, 900)); }); p.on('pageerror', (e) => console.log('ERR', e.message, (e.stack || '').slice(0, 400)));
await p.goto((process.env.URL || 'http://localhost:8060/') + q); const t0 = Date.now(); let st, idle = 0;
while (Date.now() - t0 < +wait) { await p.waitForTimeout(700); st = await p.evaluate(() => window.__st).catch(() => null); if (st && st.q === 0 && st.busy === 0 && st.n > 3) { if (++idle > 1) break; } else idle = 0; }
console.log(out, JSON.stringify(st), Date.now() - t0); await p.screenshot({ path: out, timeout: 60000 }); await b.close();
