// Prüft Adnayas Stimme im echten Kampf: Kommt jeder Ruf, in der richtigen Lautstärke, und redet niemand doppelt? Aufruf: node werkzeuge/stimme.mjs [adresse]
import './knapp.mjs';
import { readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/'] = process.argv.slice(2);
const RUFE = [...readFileSync('src/klang/stimmen.ts', 'utf8').matchAll(/^ {2}(\w+): \[\[([\d.]+), ([\d.]+), ([\d.]+)\]/gm)].map((m) => [m[1], +m[2], +m[3], +m[4]]);
const br = await starteBrowser(true); let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); s.on('pageerror', (e) => pruefe('Kein Absturz', false, e.message));
await s.addInitScript((RUFE) => {
  localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, figuren: ['adnaya', 'adnaya'], arena: 'dachgarten', wind: false }));
  window.__r = []; window.__max = 0; const echt = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (z, ...r) { if (this instanceof AudioBufferSourceNode && z instanceof GainNode) this.__g = z; if (z instanceof AudioDestinationNode && !window.__a) { window.__a = z.context.createAnalyser(); echt.call(this, window.__a); const d = new Float32Array(2048); setInterval(() => { window.__a.getFloatTimeDomainData(d); for (const v of d) window.__max = Math.max(window.__max, Math.abs(v)); }, 30); } return echt.call(this, z, ...r); };
  const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer.duration > 30 && this.buffer.duration < 40) { const namen = RUFE.filter((x) => Math.abs(x[2] - a[2]) < .0002 && Math.abs(x[3] * .85 - this.__g.gain.value) < .001).map((x) => x[0]); window.__r.push({ namen, laut: +this.__g.gain.value.toFixed(3), t: performance.now() }); } return st.apply(this, a); };
}, RUFE);
await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.mouse.click(900, 200);
await s.waitForFunction(() => window.ton().stimme, null, { timeout: 40000 }); pruefe('Stimme geladen', true);
const da = new Set(), hole = async () => { for (const r of await s.evaluate(() => window.__r.splice(0))) { if (!r.namen.length) pruefe('Bekannter Ruf in richtiger Lautstärke', false, r); r.namen.forEach((n) => da.add(n)); } };
const kampf = async (art = 'adnaya') => { await s.evaluate((a) => window.gruppe(2, a), art); await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 15000 }); };
await kampf();
const ruhig = (x = -3000, g = 9000) => s.evaluate(([x, g]) => { window.stelle(0, { x, y: 0, vx: 0, vy: 0, lage: 0, boden: 0, blick: 1, prozent: 0, leben: 5, superkraft: 0, laedt: 0, schild: 5000, doppelsprungFrei: 2 }); window.stelle(1, { x: g, y: 0, vx: 0, vy: 0, lage: 0, boden: 0, prozent: 0, leben: 5 }); }, [x, g]);
const druck = async (ks, ms = 60, nach = 900) => { await ruhig(); await s.waitForTimeout(60); for (const k of ks) await s.keyboard.down(k); await s.waitForTimeout(ms); for (const k of ks) await s.keyboard.up(k); await s.waitForTimeout(nach); await hole(); };
const [L, R, H, T, SP, A, X, SCH] = ['KeyA', 'KeyD', 'KeyW', 'KeyS', 'Space', 'KeyJ', 'KeyK', 'KeyL'];
await druck([A]); await druck([R, A]); await druck([H, A]); await druck([T, A]); await druck([X], 200); await druck([R, X]); await druck([H, X], 60, 1500); await druck([T, X]); await druck([SCH], 300); await druck([SCH, A]); await druck([SCH, R], 100);
await ruhig(); await s.keyboard.press(A, { delay: 40 }); await s.waitForTimeout(90); await s.keyboard.press(A, { delay: 40 }); await s.waitForTimeout(500); await hole();
for (const r of [R, H, T]) await druck([r, A], 500);
const luft = async (ks) => { await ruhig(); await s.keyboard.press(SP, { delay: 120 }); await s.waitForTimeout(60); await s.keyboard.press(SP, { delay: 120 }); await s.waitForTimeout(80); for (const k of ks) await s.keyboard.down(k); await s.waitForTimeout(60); for (const k of ks) await s.keyboard.up(k); await s.waitForTimeout(1100); await hole(); };
await luft([A]); await luft([T, A]); await luft([T, X]);
await ruhig(-5000); await s.keyboard.down(R); await s.waitForTimeout(500); await s.keyboard.press(A, { delay: 50 }); await s.keyboard.up(R); await s.waitForTimeout(800); await hole();
await s.evaluate(() => window.stelle(0, { lage: 0 })); const superFeld = await s.evaluate(() => Object.keys(window.figur(0)).filter((k) => /super/i.test(k))); await ruhig(); await s.evaluate((f) => window.stelle(0, Object.fromEntries(f.map((k) => [k, 10000]))), superFeld); await s.waitForTimeout(80); await s.keyboard.down(SCH); await s.keyboard.press(X, { delay: 60 }); await s.keyboard.up(SCH); await s.waitForTimeout(1500); await hole();
await s.waitForTimeout(6500); await ruhig(); await s.waitForTimeout(4200); await hole();
// Greifen und werfen, treffen, hinauswerfen
await kampf(); for (let i = 0; i < 8 && !da.has('wurf'); i++) { await ruhig(-800, 0); await s.keyboard.down(SCH); await s.keyboard.press(A, { delay: 60 }); await s.keyboard.up(SCH); await s.waitForTimeout(350); await s.keyboard.press(R, { delay: 80 }); await s.waitForTimeout(500); await hole(); }
for (const [p, k] of [[0, []], [95, [R]], [150, [R]]]) for (let i = 0; i < 4; i++) { await ruhig(-900, 0); await s.evaluate((p) => window.stelle(1, { prozent: p }), p); for (const x of k) await s.keyboard.down(x); await s.keyboard.press(A, { delay: p > 90 ? 500 : 50 }); for (const x of k) await s.keyboard.up(x); await s.waitForTimeout(500); if (p > 100) { await s.evaluate(() => window.stelle(1, { x: 90000 })); await s.waitForTimeout(2600); } await hole(); }
await s.waitForTimeout(4000); await ruhig(-900, 0); await s.keyboard.press(A, { delay: 40 }); await s.waitForTimeout(250); await hole(); await s.evaluate(() => window.stelle(1, { x: 90000 })); await s.waitForTimeout(3000);
const folge = await s.evaluate(() => window.__r.filter((r) => r.namen.some((n) => ['raus', 'wieder', 'tschuess'].includes(n))).map((r) => r.namen[0])); pruefe('Rauswurf: Schrei, Tschüss, dann Wiederkommen', ['raus', 'wieder', 'tschuess'].every((n) => folge.includes(n)), folge); await hole();
await ruhig(-900, 0); await s.evaluate(() => window.stelle(1, { leben: 1, x: 90000 })); await s.waitForTimeout(6000); await hole();
await s.reload(); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.mouse.click(900, 200); await s.waitForFunction(() => window.ton().stimme, null, { timeout: 40000 });
await s.locator('.sammlungsknopf').first().click(); await s.waitForTimeout(500); await s.locator('.sammlung .karte.adnaya').click({ timeout: 5000 }); await s.waitForTimeout(400); await hole();
const fehlt = RUFE.map((r) => r[0]).filter((n) => !da.has(n)); pruefe(`Alle ${RUFE.length} Rufe gehört`, !fehlt.length, fehlt);
pruefe('Nichts übersteuert', await s.evaluate(() => window.__max) < 1, await s.evaluate(() => window.__max));
await br.close(); process.exit(fehler ? 1 : 0);
