// Prüft die App: installierbar, startet ohne Netz, holt neue Fassungen. Braucht eine gebaute Fassung in docs/.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { starteBrowser } from './browser.mjs';
const ART = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
let neu = false;
const server = createServer(async (a, r) => {
  let p = new URL(a.url, 'http://x').pathname.replace('/spiel/', '/'); if (p.endsWith('/')) p += 'index.html';
  try {
    // „Neue Fassung“: gleiche Seite, aber das Programm heißt anders
    let d = await readFile(`docs${p.replace('NEU', '')}`);
    if (neu && p.endsWith('index.html')) d = Buffer.from(String(d).replace(/(assets\/index-[\w-]+)\.js/, '$1NEU.js'));
    r.writeHead(200, { 'content-type': ART[extname(p)] ?? 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(d);
  } catch { r.writeHead(404); r.end(); }
}).listen(0);
await new Promise((f) => server.once('listening', f));
const adresse = `http://localhost:${server.address().port}/spiel/`;
const pruefe = (ok, was) => console.log(ok ? 'ok    ' : 'FEHLER', was);
const br = await starteBrowser(true), k = await br.newContext({ viewport: { width: 1280, height: 720 } }), s = await k.newPage();
const bereit = () => s.waitForSelector('.titel.bereit', { timeout: 30000 });
const programm = () => s.evaluate(() => document.querySelector('script[src]').src);
await s.goto(adresse); await bereit(); await s.evaluate(() => navigator.serviceWorker.ready); await s.waitForTimeout(500);
await s.reload(); await bereit();
const cdp = await k.newCDPSession(s);
const { errors } = await cdp.send('Page.getAppManifest'); pruefe(!errors.length, `Manifest gültig ${JSON.stringify(errors)}`);
const { installabilityErrors: f } = await cdp.send('Page.getInstallabilityErrors');
pruefe(!f.filter((x) => x.errorId !== 'in-incognito').length, `installierbar ${JSON.stringify(f)}`);
neu = true;
await s.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
await s.waitForFunction(() => document.querySelector('script[src]')?.src.includes('NEU'), null, { timeout: 15000 }).catch(() => 0);
pruefe((await programm()).includes('NEU'), 'offene App holt die neue Fassung von selbst'); await bereit();
await s.waitForTimeout(500); await k.setOffline(true); server.closeAllConnections(); server.close();
await s.reload(); await bereit().then(() => pruefe(true, 'startet ohne Netz'), () => pruefe(false, 'startet ohne Netz'));
await br.close();
