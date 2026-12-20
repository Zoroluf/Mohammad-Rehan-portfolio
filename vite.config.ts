import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getBasePath, SITE_CONFIG } from './site.config';

// Repository subpath is configured in one place inside `site.config.ts`.
export default defineConfig({
  plugins: [react()],
  base: getBasePath(SITE_CONFIG.repoName),
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2020',
  },
});
