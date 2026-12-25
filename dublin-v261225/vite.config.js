import { defineConfig } from 'vite';
// base './' : 可部署到任意子路径 (例如 /citytwin-v261225/)
export default defineConfig({ base: './', worker: { format: 'es' }, build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 } });
