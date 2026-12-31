// Prüft im echten Browser, ob Ton startet, Musik wechselt und im Kampf Klänge kommen. Aufruf: node werkzeuge/klang.mjs [adresse] [arena]
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', arena = 'dachgarten'] = process.argv.slice(2), stueck = { dachgarten: 'dach', leuchtturm: 'turm', traummond: 'mond', traeger: 'traeger', burgruine: 'burg' }[arena];
const br = await starteBrowser(true); let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message)); s.on('console', (m) => { if (m.text().includes('Ton nicht')) pruefe('Ton lädt', false, m.text()); });
// Misst mit, was wirklich aus dem Lautsprecher käme, und zählt jedes Geräusch
await s.addInitScript(() => {
  const echt = AudioNode.prototype.connect; window.__n = {}; window.__max = 0;
  AudioNode.prototype.connect = function (z, ...r) { if (z instanceof AudioDestinationNode && !window.__a) { window.__a = z.context.createAnalyser(); window.__a.fftSize = 2048; echt.call(this, window.__a); const d = new Float32Array(2048); setInterval(() => { window.__a.getFloatTimeDomainData(d); window.__pegel = Math.max(...d.map(Math.abs)); window.__max = Math.max(window.__max, window.__pegel); }, 40); } return echt.call(this, z, ...r); };
  const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { const k = this.loop ? 'schleife' : a[1].toFixed(2); window.__n[k] = (window.__n[k] ?? 0) + 1; return st.apply(this, a); };
});
const ton = () => s.evaluate(() => window.ton()), warte = (f, t = 15000) => s.waitForFunction(f, null, { timeout: t }).then(() => true, () => false);
await s.addInitScript(([a, m]) => { window.__stueck = m; localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, arena: a })); }, [arena, stueck]);
await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
pruefe('Alle Dateien geladen', await warte(() => window.ton().stuecke.length === 6, 30000), await ton());
console.log('       Versatz durch MP3:', (await ton()).versatz, 's');
await s.mouse.click(900, 200); pruefe('Nach dem ersten Klick läuft das Lied der Heimat', await warte(() => window.ton().musik === 'dach' && window.__pegel > 0.01), await ton());
await s.evaluate(() => { window.__n = {}; window.gruppe(2); });
pruefe('Kampfmusik mit allen fünf Spuren', await warte(() => window.ton().musik === window.__stueck && (window.__n.schleife === (window.__stueck === 'burg' ? 6 : 5) || window.__stueck === 'dach')), await ton());
await s.waitForTimeout(3500);
for (let i = 0; i < 26; i++) { await s.keyboard.press(['KeyJ', 'KeyK', 'Space', 'KeyJ'][i % 4]); await s.waitForTimeout(260); if (i % 6 === 0) { await s.keyboard.down('KeyD'); await s.waitForTimeout(350); await s.keyboard.up('KeyD'); } }
const n = await s.evaluate(() => Object.keys(window.__n).length); pruefe('Viele verschiedene Klänge im Kampf', n > 12, n); console.log('       Verschiedene Klänge:', n, 'lauteste Spitze:', (await s.evaluate(() => window.__max)).toFixed(2));
pruefe('Nichts übersteuert', await s.evaluate(() => window.__max) < 1.0, await s.evaluate(() => window.__max));
pruefe('Keine Stimme bleibt hängen', await s.evaluate(async () => { window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape' })); await new Promise((r) => setTimeout(r, 3500)); return window.ton().stimmen; }) < 8, await ton());
// Escape hat das Pausemenü geöffnet, noch einmal schließt es
await s.keyboard.press('Escape');
// Die Musik wächst mit dem Balken, und beim Rauswurf kommt die Belohnungsmelodie
await s.evaluate(() => window.gruppe(2)); await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 15000 });
const stand = async (p) => { for (let i = 0; i < 12; i++) { await s.evaluate((q) => { for (const j of [0, 1]) window.stelle(j, { prozent: q, x: (j ? 1 : -1) * ({ kampf: 6000, turm: 2000, mond: 3300, traeger: 3000, burg: 3000 })[window.__stueck], vx: 0, ...(window.__stueck === 'mond' ? { y: 900, vy: 0 } : {}) }); }, p); await s.waitForTimeout(250); } return (await ton()).schichten; };
const stufen = []; for (const p of [0, 30, 60, 115]) stufen.push(await stand(p));
console.log('       Schichten bei 0, 30, 60, 115 %:', JSON.stringify(stufen));
const zahl = stufen.map((x) => x.reduce((a, b) => a + b, 0)); pruefe('Je röter der Balken, desto mehr Instrumente', zahl.every((z, i) => !i || z > zahl[i - 1] + 0.3), zahl);
console.log('       Leben davor:', await s.evaluate(() => [0, 1].map((i) => window.figur(i).leben).join(' '))); // Hängt sie gerade an einer Kante, zählt das Versetzen nicht, dann noch einmal
for (let i = 0; i < 12 && !(await s.evaluate(() => window.ton().jubel)); i++) { await s.evaluate(() => window.stelle(1, { x: 90000, prozent: 100 })); await s.waitForTimeout(250); }
pruefe('Belohnungsmelodie beim Rauswurf', await warte(() => window.ton().jubel, 3000), await ton());
await s.waitForTimeout(1200); console.log('       Pegel dabei:', (await s.evaluate(() => window.__pegel)).toFixed(2)); pruefe('Danach geht die Musik weiter', await warte(() => !window.ton().jubel && window.ton().musik === window.__stueck, 6000), await ton());
// Burgruine: Der Frauenchor singt nur nachts
if (stueck === 'burg') {
  await s.evaluate(() => window.gruppe(2)); await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 15000 });
  const chor = () => s.evaluate(() => window.ton().schichten[5]), tags = await chor();
  await s.evaluate(() => { window.uhr(3300); }); await s.waitForTimeout(4500); const nachts = await chor();
  await s.evaluate(() => { window.uhr(300); }); await s.waitForTimeout(6000); const morgens = await chor();
  pruefe('Frauenchor nur bei Nacht', tags < 0.05 && nachts > 0.8 && morgens < 0.1, [tags, nachts, morgens]);
}
// Langsames Netz: Menü und Runde warten auf ihre Klänge. Am Dachgarten, Tildas Heimat, läuft das Lied schon im Menü
if (arena !== 'dachgarten') {
  const l = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage(), zeit = {};
  await l.addInitScript((a) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, arena: a })), arena);
  await l.route('**/klang/*.mp3', async (r) => { const n = r.request().url().match(/klang\/(.+)\.mp3/)[1]; await new Promise((x) => setTimeout(x, n.includes('-') ? 9000 : 5000)); zeit[n] = Date.now(); await r.continue(); });
  await l.goto(`${adresse}?beobachten`); await l.waitForSelector('.titel.bereit', { timeout: 60000 });
  const da = await l.evaluate(() => window.ton()); pruefe('Menü erst mit Musik und Geräuschen', da.geraeusche && da.stuecke.includes('dach-takt'), da);
  await l.mouse.click(900, 200); await l.evaluate(() => window.gruppe(2)); await l.waitForTimeout(1500);
  const steht = await l.evaluate(() => ({ phase: window.runde().phase, musik: window.ton().musik, stuecke: window.ton().stuecke.length, hinweis: document.body.innerText.includes('Loading music') }));
  pruefe('Runde wartet auf die Kampfmusik', steht.musik !== stueck && steht.hinweis && steht.phase === 0, steht);
  pruefe('Danach beginnt sie mit Musik', await l.waitForFunction((m) => window.runde().phase === 1 && window.ton().musik === m, stueck, { timeout: 20000 }).then(() => true, () => false), await l.evaluate(() => window.ton()));
}
await br.close(); process.exit(fehler ? 1 : 0);
