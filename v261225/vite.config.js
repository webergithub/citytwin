import { defineConfig } from 'vite';
import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
/* 数据和贴图的内容版本: 文件名不变而内容变了时, 地址跟着变, 不会读到 CDN 或浏览器里的旧缓存 */
const h = createHash('sha256'), walk = (d) => fs.readdirSync(d).sort().forEach((n) => { const f = path.join(d, n); fs.statSync(f).isDirectory() ? walk(f) : h.update(n).update(fs.readFileSync(f)); });
for (const d of ['data', 'tex']) { const p = path.join(import.meta.dirname, 'public', d); if (fs.existsSync(p)) walk(p); }
const name = 'assets/[name]-[hash:10].js', out = { entryFileNames: name, chunkFileNames: name, assetFileNames: 'assets/[name]-[hash:10][extname]' };
// base './' : 可部署到任意子路径 (例如 /citytwin-v261225/)
export default defineConfig({ base: './', define: { __DV__: JSON.stringify(h.digest('hex').slice(0, 8)) }, worker: { format: 'es', rollupOptions: { output: out } }, build: { rollupOptions: { output: out }, target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 } });
