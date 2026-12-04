import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Root base path for custom domain https://greattcm.com/ on GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/',
});
