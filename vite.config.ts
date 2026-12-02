import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Use VITE_BASE_PATH (e.g. '/great-tcm-web/') when deploying to a GitHub Pages subpath,
// or default to '/' for custom domains / Cloudflare Pages.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || '/',
  };
});
