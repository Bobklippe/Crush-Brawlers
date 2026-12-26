import { defineConfig } from 'vite';

export default defineConfig({
  // Relative Pfade, damit es unter GitHub Pages im Unterordner läuft.
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
});
