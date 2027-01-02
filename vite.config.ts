import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative Pfade, damit es unter GitHub Pages im Unterordner läuft.
  base: './',
  // Nebenarbeiten liegen als Kopien unter .claude, Sicherungen unter .werkzeuge, und haben ihre eigenen Tests
  test: { exclude: [...configDefaults.exclude, '**/.claude/**', '**/.werkzeuge/**'] },
  // Der Ordner docs ist die fertige Fassung. GitHub Pages liefert ihn bei jedem Push direkt aus.
  build: {
    outDir: 'docs', emptyOutDir: true, target: 'es2022', chunkSizeWarningLimit: 1200,
    // Das Spiel, die Charaktereditor, der Arena-Editor, der Klang-Editor, der Musik-Editor und der Gesichtseditor
    rolldownOptions: { input: ['index.html', 'diashow.html', 'arena.html', 'klang.html', 'musik.html', 'gesicht.html', 'vorschau.html'] },
  },
});
