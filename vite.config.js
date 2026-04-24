import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  resolve: {
    alias: {
      '@core': path.resolve(__dirname, 'src/app/core'),
      '@shared': path.resolve(__dirname, 'src/app/shared'),
      '@layout': path.resolve(__dirname, 'src/app/layout'),
      '@features': path.resolve(__dirname, 'src/app/features'),
    },
  },
  server: {
    port: 4200,
  },
  build: {
    outDir: 'dist/glenigan-frontend',
    emptyOutDir: true,
  },
});
