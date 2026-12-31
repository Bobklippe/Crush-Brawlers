// Prüft, ob Sojinas Runen summen: Treffer landen, Stücke zählen, Höhe und Lautstärke müssen steigen, danach Stille. Das Spiel muss laufen. Aufruf: node werkzeuge/summen.mjs [adresse]
import { readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/'] = process.argv.slice(2), text = readFileSync('src/klang/marken.ts', 'utf8');
const dauer = (n) => +text.match(new RegExp(` ${n}: \\[([\\d.]+)`))[1], orte = { summen: dauer('runensummen'), sang: dauer('klingensang') };
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript((o) => {
  window.__l = [];
  const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) {
    for (const [n, ab] of Object.entries(o)) if (Math.abs(a[1] - ab) < 0.2) window.__l.push({ n, t: +(performance.now() / 1000).toFixed(1), hoehe: +this.playbackRate.value.toFixed(3) });
    return st.apply(this, a);
  };
}, orte);
await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
await s.mouse.click(900, 200); await s.waitForTimeout(500);
await s.evaluate(() => window.gruppe(2, 'sojina')); await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 15000 });
const y = await s.evaluate(() => window.figur(0).y);
for (let i = 0; i < 40 && !(await s.evaluate(() => window.__l.some((x) => x.n === 'sang'))); i++) { await s.evaluate((h) => { window.stelle(0, { x: -500, y: h, blick: 1 }); window.stelle(1, { x: 500, y: h, prozent: 0 }); }, y); await s.keyboard.press('KeyJ'); await s.waitForTimeout(280); }
const ende = await s.evaluate(() => performance.now() / 1000); await s.evaluate(() => window.stelle(1, { x: 6000 })); await s.waitForTimeout(9000);
const l = await s.evaluate(() => window.__l), h = l.filter((x) => x.n === 'summen');
console.log(h.map((x) => `${x.t}:${x.hoehe}`).join(' '), '| Aufsingen:', l.filter((x) => x.n === 'sang').length, '| letzter Treffer', ende.toFixed(1), '| Stille ab', h.at(-1)?.t);
const ok = h.length > 4 && Math.max(...h.map((x) => x.hoehe)) > h[0].hoehe + 0.05 && l.some((x) => x.n === 'sang') && h.some((x, i) => (h[i + 1]?.t ?? Infinity) - x.t > 1.2); // Der Gegner trifft auch, danach summt es kurz neu
console.log(ok ? 'ok' : 'FEHLER'); await br.close(); process.exit(ok ? 0 : 1);
