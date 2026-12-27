// PC und Handy spielen über den Einladungslink gegeneinander. Aufruf: node werkzeuge/online.mjs <adresse> [direkt|server|schlecht]
// Lokal vorher in `server/` starten: npx wrangler dev --port 8787
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', weg = 'direkt'] = process.argv.slice(2);
const br = await starteBrowser(true);
let fehler = 0;
const pruefe = (n, ok, mehr = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, mehr); if (!ok) fehler++; };
const warte = (s, f, a, t = 15000) => s.waitForFunction(f, a, { timeout: t }).then(() => true, () => false);
async function oeffne(name, url, figur, optionen) {
  const k = await br.newContext({ permissions: ['clipboard-read', 'clipboard-write'], ...optionen });
  const s = await k.newPage();
  s.on('pageerror', (e) => pruefe(`Kein Absturz (${name})`, false, e.message));
  await s.addInitScript(([f, w]) => {
    if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, qualitaet: 'niedrig' }));
    if (w === 'server') delete window.RTCPeerConnection;
    if (w === 'schlecht') {          // 60 bis 110 ms Laufzeit, 8 % Verlust, vertauschte Reihenfolge
      const alt = RTCDataChannel.prototype.send;
      RTCDataChannel.prototype.send = function (p) { if (Math.random() < 0.08) return; setTimeout(() => { if (this.readyState === 'open') alt.call(this, p); }, 60 + Math.random() * 50); };
    }
    const Alt = window.WebSocket; window.leitungen = [];
    window.WebSocket = class extends Alt { constructor(...a) { super(...a); window.leitungen.push(this); } };
  }, [figur, weg]);
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  return s;
}
const HANDY = { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };
const a = await oeffne('PC', `${adresse}?beobachten`, 'tilda', { viewport: { width: 1100, height: 620 } });
await a.click('.titel .online');
await a.waitForSelector('.imRaum .adresse');
const link = await a.evaluate(() => location.href), raum = new URL(link).searchParams.get('raum');
pruefe('Link zeigt auf den Raum', (await a.textContent('.adresse')).endsWith(`?raum=${raum}`));
await a.screenshot({ path: 'pruefbilder/online_warten.png' });
const b = await oeffne('Handy', link, 'onno', HANDY);
pruefe('Beide sehen sich', await warte(a, () => document.querySelector('.raum .seite.t2')?.hidden === false) && await warte(b, () => document.querySelector('.raum .seite.t2')?.hidden === false));
const c = await oeffne('Dritter', link, 'onno', HANDY);
pruefe('Ein Dritter kommt nicht hinein', await warte(c, () => document.querySelector('.raum .hinweis').dataset.text === 'raumVoll'));
await c.context().close();
await a.screenshot({ path: 'pruefbilder/online_da.png' }); await b.screenshot({ path: 'pruefbilder/online_handy.png' });
await b.tap('.raum .kampflos');
pruefe('PC sieht: Der andere ist bereit', await warte(a, () => document.querySelector('.raum .hinweis').dataset.text === 'raumErBereit'));
await a.click('.raum .kampflos');
pruefe('Kampf startet auf beiden', await warte(a, () => window.netz().laeuft) && await warte(b, () => window.netz().laeuft));
const paar = (s) => s.evaluate(() => [...document.querySelectorAll('.tafel')].map((t) => t.querySelector('.name').dataset.text + t.querySelector('.bildnis').style.backgroundImage.match(/tilda|onno/)[0]).join());
pruefe('Figuren und Namen passen', (await paar(a)) === 'dutilda,gegenspieleronno' && (await paar(b)) === 'gegenspielertilda,duonno', `${await paar(a)} | ${await paar(b)}`);
await warte(a, () => window.runde().phase === 1);
if (weg !== 'server') pruefe('Geräte reden direkt miteinander', await warte(a, () => window.netz().direkt === true)); else pruefe('Alles läuft über den Server', await a.evaluate(() => !window.netz().direkt));

// Aufeinander zu, dann spielen beide wild durcheinander
const naehe = () => a.evaluate(() => window.figur(1).x - window.figur(0).x);
const zusammen = async () => {
  const [ta, tb] = (await naehe()) > 0 ? ['KeyD', 'KeyA'] : ['KeyA', 'KeyD'];
  await Promise.all([a.keyboard.down(ta), b.keyboard.down(tb)]);
  await warte(a, () => Math.abs(window.figur(1).x - window.figur(0).x) < 800, null, 5000);
  await Promise.all([a.keyboard.up(ta), b.keyboard.up(tb)]);
};
await zusammen();
pruefe('Die Figuren treffen sich', (await naehe()) < 2000, await naehe());
const zuege = async (s, tasten, n) => { for (let i = 0; i < n; i++) { const t = tasten[i % tasten.length]; await s.keyboard.down(t); await s.waitForTimeout(90 + (i * 37) % 120); await s.keyboard.up(t); } };
for (let i = 0; i < 4 && !(await a.evaluate(() => [0, 1].some((n) => window.figur(n).prozent > 0))); i++) { await zusammen(); await Promise.all([zuege(a, ['KeyJ', 'KeyJ', 'KeyD', 'KeyJ', 'KeyK', 'KeyA', 'KeyJ', 'Space'], 24), zuege(b, ['KeyJ', 'KeyA', 'KeyJ', 'KeyJ', 'KeyA', 'KeyK'], 24)]); }
await a.screenshot({ path: 'pruefbilder/online_kampf_pc.png' }); await b.screenshot({ path: 'pruefbilder/online_kampf_handy.png' });
await a.waitForTimeout(2500);
const stand = (s) => s.evaluate(() => [0, 1].map((i) => { const k = window.figur(i); return `${k.prozent}/${k.leben}`; }).join(' '));
const [sa, sb] = await Promise.all([stand(a), stand(b)]);
pruefe('Schaden und Leben sind gleich, und es gab Treffer', sa === sb && /[1-9]\d*\/|\/[012]/.test(sa), `${sa} | ${sb}`);

// Funkloch: Die Leitung zum Server reißt mitten im Kampf ab
await b.evaluate(() => window.leitungen.at(-1).close()); await b.waitForTimeout(4500);
const vor = await a.evaluate(() => window.netz().schritt); await a.waitForTimeout(800);
pruefe('Kampf geht nach einem Funkloch weiter', (await a.evaluate(() => window.netz().schritt)) > vor + 20);
// Menü hält online nicht an
await a.click('.rad'); const v2 = await b.evaluate(() => window.netz().schritt); await b.waitForTimeout(600);
pruefe('Menü des einen hält den anderen nicht auf', (await b.evaluate(() => window.netz().schritt)) > v2 + 15); await a.keyboard.press('Escape');

// Das Handy läuft dreimal in die Tiefe
await b.keyboard.down('KeyD');
pruefe('Runde endet auf beiden', await warte(a, () => document.querySelector('.geschafft') !== null, null, 45000) && await warte(b, () => document.querySelector('.geschafft') !== null));
await b.keyboard.up('KeyD');
const sieg = (s) => s.evaluate(() => `${document.querySelector('.ende h2').dataset.text} ${[...document.querySelectorAll('.ende dd')].slice(1).map((d) => d.textContent)}`);
pruefe('Sieger und Schadenszähler stimmen überein', (await sieg(a)).replace('siegDu', '') === (await sieg(b)).replace('siegGegner', ''), `${await sieg(a)} | ${await sieg(b)}`);
pruefe('Spielstände liefen nie auseinander', !(await a.evaluate(() => window.netz().auseinander)) && !(await b.evaluate(() => window.netz().auseinander)));
await b.click('.ende .haupt');
pruefe('PC sieht den Wunsch nach Revanche', await warte(a, () => document.querySelector('.netz').dataset.text === 'revanche')); await a.screenshot({ path: 'pruefbilder/online_ende.png' });
await a.click('.ende .haupt');
pruefe('Revanche startet', await warte(a, () => window.netz().schritt > 30 && !document.querySelector('.geschafft')) && await warte(b, () => window.netz().schritt > 30 && !document.querySelector('.geschafft')));
await b.click('.rad'); await b.click('.menue .nurSpiel');
pruefe('Geht einer, erfährt es der andere', await warte(a, () => document.querySelector('.ende h2')?.dataset.text === 'netzGegangen'));
pruefe('Raum steht nicht mehr in der Adresse', !(await b.evaluate(() => location.search.includes('raum'))));
await a.click('.ende button'); pruefe('Zurück zum Titel', await warte(a, () => !document.querySelector('.spielt') && !location.search.includes('raum')));
await br.close();
process.exit(fehler ? 1 : 0);
