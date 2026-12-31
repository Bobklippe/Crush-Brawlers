// PC und Handy spielen über den Einladungslink gegeneinander. Aufruf: node werkzeuge/online.mjs <adresse> [direkt|server|schlecht] [zweite Figur] [arena]
// Lokal vorher in `server/` starten: npx wrangler dev --port 8787
import './knapp.mjs';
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
/** Figur des zweiten Spielers, viertes Wort im Aufruf. */
const zweite = process.argv[4] ?? 'onno';
const a = await oeffne('PC', `${adresse}?beobachten`, 'tilda', { viewport: { width: 1100, height: 620 } });
await a.click('.titel .online');
await a.waitForSelector('.plaetze8');
const link = await a.evaluate(() => location.href), raum = new URL(link).searchParams.get('raum');
pruefe('Der Raum steht in der Adresse', /^[A-Z0-9]{8}$/.test(raum ?? ''), raum);
const b = await oeffne('Handy', link, zweite, HANDY), zahl = (n) => window.netz().lobby?.leute.length === n;
pruefe('Beide sehen sich', await warte(a, zahl, 2) && await warte(b, zahl, 2));
await a.click('.raum .kampflos'); await b.waitForSelector('.regeln');
// Fünftes Wort im Aufruf: die Arena
if (process.argv[5]) { await a.click(`[data-merk="karte ${process.argv[5]}"]`); pruefe('Beide sehen die gewählte Arena', await warte(b, (k) => window.netz().lobby?.karte === k, process.argv[5])); await a.screenshot({ path: 'pruefbilder/online_arena.png' }); }
// Fünf Leben, damit das blinde Durcheinander die Runde nicht vorzeitig beendet
await a.click('[data-merk="leben 5"]'); await a.waitForTimeout(400);
await b.tap('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)');
await a.click('.raum .kampflos');
pruefe('Kampf startet auf beiden', await warte(a, () => window.netz().laeuft) && await warte(b, () => window.netz().laeuft));
const paar = (s) => s.evaluate(() => [...document.querySelectorAll('.tafel')].filter((t) => t.offsetParent).map((t) => t.querySelector('.bildnis').style.backgroundImage.match(/tilda|onno|adnaya|kai|sojina/)[0]).join());
pruefe('Figuren passen', (await paar(a)) === `tilda,${zweite}` && (await paar(b)) === `tilda,${zweite}`, `${await paar(a)} | ${await paar(b)}`);
await warte(a, () => window.runde().phase === 1);
if (weg !== 'server') pruefe('Geräte reden direkt miteinander', await warte(a, () => window.netz().direkt === true)); else pruefe('Alles läuft über den Server', await a.evaluate(() => !window.netz().direkt));

// Aufeinander zu, dann spielen beide wild durcheinander
const naehe = () => a.evaluate(() => window.figur(1).x - window.figur(0).x);
const zusammen = async () => {
  const [ta, tb] = (await naehe()) > 0 ? ['KeyD', 'KeyA'] : ['KeyA', 'KeyD'];
  await Promise.all([a.keyboard.down(ta), b.keyboard.down(tb)]);
  // Auf dem Mond liegen Krater dazwischen: hüpfend hinüber
  for (let i = 0; i < 14 && !(await warte(a, () => Math.abs(window.figur(1).x - window.figur(0).x) < 800, null, 350)); i++) if (process.argv[5] === 'traummond') { await Promise.all([a.keyboard.press('Space', { delay: 60 }), b.keyboard.press('Space', { delay: 60 })]); }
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
pruefe('Die Runde läuft noch', !(await a.evaluate(() => !!document.querySelector('.geschafft') || !window.netz().laeuft)));
pruefe('Schaden und Leben sind gleich, und es ist etwas passiert', sa === sb && /[1-9]\d*\/|\/[0-4]/.test(sa), `${sa} | ${sb}`);

// Funkloch: Die Leitung zum Server reißt mitten im Kampf ab
await b.evaluate(() => window.leitungen.at(-1).close()); await b.waitForTimeout(4500);
const vor = await a.evaluate(() => window.netz().schritt); await a.waitForTimeout(800);
pruefe('Kampf geht nach einem Funkloch weiter', (await a.evaluate(() => window.netz().schritt)) > vor + 20);
// Menü hält online nicht an
await a.click('.rad'); const v2 = await b.evaluate(() => window.netz().schritt); await b.waitForTimeout(600);
pruefe('Menü des einen hält den anderen nicht auf', (await b.evaluate(() => window.netz().schritt)) > v2 + 15); await a.keyboard.press('Escape');

// Das Handy läuft dreimal in die Tiefe
await b.keyboard.down('KeyD');
pruefe('Runde endet auf beiden', await warte(a, () => document.querySelector('.geschafft') !== null, null, 75000) && await warte(b, () => document.querySelector('.geschafft') !== null));
await b.keyboard.up('KeyD');
const zahlen = (s) => s.evaluate(() => [...document.querySelectorAll('.ende dd')].slice(1).map((d) => d.textContent).join());
pruefe('Schadenszähler stimmen überein', (await zahlen(a)) === (await zahlen(b)), `${await zahlen(a)} | ${await zahlen(b)}`);
pruefe('Sieger auf beiden gleich', await a.evaluate(() => document.querySelector('.ende h2').textContent) !== await b.evaluate(() => document.querySelector('.ende h2').textContent));
pruefe('Spielstände liefen nie auseinander', !(await a.evaluate(() => window.netz().auseinander)) && !(await b.evaluate(() => window.netz().auseinander)));
await a.click('.ende .haupt'); await b.click('.ende .haupt');
pruefe('Beide wieder in der Lobby', await warte(a, () => window.netz().lobby.leute.every((m) => !m.kaempft)) && await warte(b, () => !!document.querySelector('.raum .kampflos')));
await b.tap('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)'); await a.click('.raum .kampflos');
pruefe('Revanche startet', await warte(a, () => window.netz().laeuft && window.netz().schritt > 30) && await warte(b, () => window.netz().laeuft && window.netz().schritt > 30));
await b.click('.rad'); await b.click('.pause .hauptmenue');
pruefe('Geht einer, gewinnt der andere', await warte(a, () => document.querySelector('.geschafft') !== null));
pruefe('Raum steht nicht mehr in der Adresse', !(await b.evaluate(() => location.search.includes('raum'))));
await br.close();
process.exit(fehler ? 1 : 0);
