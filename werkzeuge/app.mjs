// Prüft die App: installierbar, startet ohne Netz, holt neue Fassungen. Braucht eine gebaute Fassung in docs/.
import './knapp.mjs';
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
// iPad und iPhone: Knopf mit Anleitung, aber nicht in der schon installierten App. Ein echter Mac bekommt ihn nicht.
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
await Promise.all([['iPad', MAC, 1180, 740, 5, false, 1], ['iPhone', IPHONE, 750, 342, 5, false, 1], ['iPad als App', MAC, 1180, 820, 5, true, 0], ['Mac', MAC, 1280, 720, 0, false, 0]].map(async ([name, userAgent, width, height, finger, app, soll]) => {
  const c = await br.newContext({ userAgent, viewport: { width, height }, hasTouch: finger > 0, isMobile: finger > 0, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await c.addInitScript(([n, a]) => { Object.defineProperty(navigator, 'maxTouchPoints', { get: () => n }); Object.defineProperty(navigator, 'standalone', { get: () => a }); addEventListener('beforeinstallprompt', (e) => e.stopImmediatePropagation()); }, [finger, app]);
  const p = await c.newPage(); await p.goto(adresse); await p.waitForSelector('.titel.bereit', { timeout: 30000 });
  const da = await p.locator('.titel .app').count(); let gut = da === soll;
  if (gut && da) {
    await p.waitForTimeout(600); await p.screenshot({ path: `pruefbilder/app_${name}_titel.png` });
    await p.tap('.titel .app'); await p.waitForTimeout(300); await p.screenshot({ path: `pruefbilder/app_${name}_hilfe.png` });
    gut = await p.evaluate(() => { const r = document.querySelector('.anleitung[open]')?.getBoundingClientRect(); return !!r && r.top >= 0 && r.bottom <= innerHeight; });
    await p.tap('.anleitung .haupt'); gut &&= await p.waitForSelector('.anleitung', { state: 'detached', timeout: 2000 }).then(() => true, () => false) && !(await p.evaluate(() => document.querySelector('#spiel').classList.contains('spielt')));
  }
  pruefe(gut, `${name}: Installieren-Knopf ${soll ? 'mit Anleitung' : 'nicht da'}`); await c.close();
}));
neu = true;
await s.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
await s.waitForFunction(() => document.querySelector('script[src]')?.src.includes('NEU'), null, { timeout: 15000 }).catch(() => 0);
pruefe((await programm()).includes('NEU'), 'offene App holt die neue Fassung von selbst'); await bereit();
await s.waitForTimeout(500); await k.setOffline(true); server.closeAllConnections(); server.close();
await s.reload(); await bereit().then(() => pruefe(true, 'startet ohne Netz'), () => pruefe(false, 'startet ohne Netz'));
await br.close();
