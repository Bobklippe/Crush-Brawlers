// Liefert die gebaute Seite unverändert aus, wie GitHub Pages: node werkzeuge/kopie.mjs [Ordner=docs] [Port=4201]. Zum Prüfen, während an den Quellen gebaut wird.
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
const [ordner = 'docs', port = '4201'] = process.argv.slice(2), ART = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
createServer((q, a) => {
  try {
    const weg = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/\\/g, '/').replace(/^\/Crush-Brawlers/, '');
    if (weg.includes('..')) throw new Error('Weg');
    const datei = join(ordner, weg.endsWith('/') || !weg ? `${weg}index.html` : weg), g = statSync(datei);
    a.writeHead(200, { 'Content-Type': ART[extname(datei)] ?? 'application/octet-stream', 'Content-Length': g.size, 'Cache-Control': 'no-store' });
    createReadStream(datei).pipe(a);
  } catch { a.writeHead(404).end(); }
}).listen(Number(port), '127.0.0.1', () => console.log(`http://localhost:${port}/Crush-Brawlers/`));
