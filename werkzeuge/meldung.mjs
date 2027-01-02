// Prüft echte Meldungen: Ein Freund wird eingeladen, während sein Spiel zu ist. Geht über den Push-Dienst von Google.
// Aufruf: node werkzeuge/meldung.mjs [adresse oder ordner einer gebauten Fassung] [port des eigenen Prüfservers]. Ohne Adresse wird `docs/` lokal gezeigt.
import './knapp.mjs';
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { starteBrowser } from './browser.mjs';
const ART = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json' };
let [adresse = 'docs', port = '8787'] = process.argv.slice(2);
if (!adresse.startsWith('http')) {
  const ordner = adresse;
  const s = createServer(async (a, r) => { let p = new URL(a.url, 'http://x').pathname; if (p.endsWith('/')) p += 'index.html'; try { const d = await readFile(ordner + p); r.writeHead(200, { 'content-type': ART[extname(p)] ?? 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(5180);
  await new Promise((f) => s.once('listening', f)); adresse = 'http://localhost:5180/';
}
let fehler = 0; const nr = String(Date.now() % 100000), pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, m); if (!ok) fehler++; };
const warte = (s, f, a, t = 15000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
const profil = await mkdtemp(join(tmpdir(), 'brawl-'));
const br = await starteBrowser(true);
const kb = await chromium.launchPersistentContext(profil, { executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: false, args: ['--headless=new', '--use-angle=d3d11'], ignoreDefaultArgs: ['--disable-background-networking', '--disable-component-update', '--disable-sync'], viewport: { width: 1100, height: 620 } });
await kb.grantPermissions(['notifications'], { origin: new URL(adresse).origin });
const einst = (p) => {
  localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'niedrig', sprache: 'de' }));
  const W = WebSocket, f = fetch; window.WebSocket = class extends W { constructor(u, q) { super(String(u).replace(':8787', `:${p}`), q); } }; window.fetch = (u, o) => f(typeof u === 'string' ? u.replace(':8787', `:${p}`) : u, o);
};
const ka = await br.newContext({ viewport: { width: 1100, height: 620 } }); await ka.addInitScript(einst, port); await kb.addInitScript(einst, port);
async function auf(k) { const s = await k.newPage(); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('dialog', (d) => d.accept()); await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); return s; }
async function konto(s, name) { await s.evaluate(() => document.querySelector('.rangknopf').click()); await s.click('.konto .reiterwahl button:nth-child(2)'); await s.fill('.konto input[autocomplete=off]', name); await s.fill('.konto input[type=email]', `${name.toLowerCase()}@example.com`); await s.fill('.konto input[type=password]', 'nur zum Testen 1'); await s.click('.konto form .haupt'); const ok = await warte(s, (n) => document.querySelector('.konto h3')?.textContent === n, name); await s.evaluate(() => document.querySelector('dialog.rang[open]').close()); return ok; }
// Was auch schiefgeht: Die Testkonten werden am Ende gelöscht
const A = `Mia${nr}`, B = `Tom${nr}`, a = await auf(ka); let b = await auf(kb);
try {
pruefe('Zwei Konten', await konto(a, A) && await konto(b, B));
await a.evaluate(() => document.querySelector('.hauptwahl .online').click()); await a.waitForSelector('.neuerFreund'); await a.fill('.neuerFreund input', B); await a.keyboard.press('Enter');
await b.waitForSelector('.post.an'); await b.click('.post .ja'); await b.evaluate(() => document.querySelector('.hauptwahl .online').click()); await b.waitForSelector('.meldeknopf');
const an = await warte(b, () => document.querySelector('.meldeknopf')?.dataset.text === 'meldungenAn', null, 70000);
pruefe('Meldungen von selbst an', an, an ? '' : await b.textContent('.freunde')); await b.screenshot({ path: 'pruefbilder/meldung_an.png' });
await kb.newPage(); await b.close();
pruefe('Freund ist offline, aber einladbar', await warte(a, () => document.querySelector('.freund.weg small')?.textContent.includes('🔔') && document.querySelector('.freund.weg .ja:not(:disabled)'))); await a.screenshot({ path: 'pruefbilder/meldung_einladen.png' });
await a.click('.freund.weg .ja'); await a.waitForSelector('.platz.geladen');
const raum = await a.evaluate(() => new URL(location.href).searchParams.get('raum'));
// Nachsehen, was auf dem Gerät angekommen ist
let sw = kb.serviceWorkers()[0], da = [];
for (let i = 0; i < 25 && !da.length; i++) { await a.waitForTimeout(1000); sw = kb.serviceWorkers()[0] ?? sw; da = await sw?.evaluate(() => self.registration.getNotifications().then((l) => l.map((n) => ({ titel: n.title, raum: n.data.raum })))).catch(() => []) ?? []; }
pruefe('Meldung ist angekommen, obwohl das Spiel zu ist', da[0]?.titel === `${A} lädt dich ein` && da[0]?.raum === raum, JSON.stringify(da));
b = await kb.newPage(); b.on('dialog', (d) => d.accept()); await b.goto(`${adresse}?raum=${raum}`);
pruefe('Antippen führt in die Lobby', await warte(a, () => window.netz().lobby.leute.length === 2, null, 40000));
pruefe('Einladung ist damit erledigt', await b.waitForTimeout(800).then(() => b.evaluate(() => !document.querySelector('.post.an'))));
} catch (e) { pruefe('Ablauf', false, e.message); if (b.isClosed()) b = await auf(kb); }
for (const s of [a, b]) {      // Testkonten wieder löschen
  const ok = await s.evaluate(async (b64) => {
    const k = JSON.parse(localStorage.getItem('crush-brawlers-konto')), t = (x) => new TextEncoder().encode(x), roh = await crypto.subtle.importKey('raw', t(b64), 'PBKDF2', false, ['deriveBits']);
    const g = [...new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: t(`crush-brawlers ${k.mail}`), iterations: 600000 }, roh, 256))].map((x) => x.toString(16).padStart(2, '0')).join('');
    const server = location.hostname === 'localhost' ? 'http://localhost:8787' : 'https://raum.crush-brawlers.workers.dev';
    return (await fetch(`${server}/konto/weg`, { method: 'POST', headers: { Authorization: `Bearer ${k.zeichen}` }, body: JSON.stringify({ geheim: g }) })).ok;
  }, 'nur zum Testen 1'); pruefe('Testkonto gelöscht', ok);
}
await kb.close(); await br.close(); await rm(profil, { recursive: true, force: true }).catch(() => undefined);
process.exit(fehler ? 1 : 0);
