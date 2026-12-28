// Siegesbewegung und Drehschläge aus der Nähe, zum Prüfen der Beine. Aufruf: node werkzeuge/sieg.mjs <adresse> <figur>
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', figur = 'adnaya'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 420, height: 420 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'], fassung: 2, qualitaet: 'mittel', sprache: 'de' })), figur);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 }); await s.evaluate(() => window.pruefung.welt.nachgeladen);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); const z = p.zustand(); z.phase = 1; z.windRest = 99999; });
const lauf = (n, x = 0, y = 0, t = 0) => s.evaluate(([n, x, y, t]) => { window.pruefung.lauf(n, { x, y, tasten: t }); }, [n, x, y, t]);
const nah = () => s.evaluate(() => { const w = window.pruefung.welt, m = w.figuren[0].mitte.clone();  w.fest = { auge: m.clone().add({ x: 0.3, y: 0.1, z: 2.9 }), ziel: m.clone().add({ x: 0, y: -0.1, z: 0 }) }; });
const T = await s.evaluate(() => window.pruefung.Taste), T2 = T ?? { Angriff: 2, Springen: 1 };
await s.addStyleTag({ content: '#spiel > :not(canvas) { opacity: 0 !important; }' });
await lauf(30); await nah();
await lauf(1, 0, 0, T2.Springen); await lauf(12); await lauf(1, 0, 0, T2.Angriff);
for (let i = 0; i < 6; i++) { await lauf(3); await nah(); await lauf(1); await s.screenshot({ path: `pruefbilder/sieg_${figur}_luft${i}.png` }); }
await lauf(60);
await s.evaluate(() => { const k = window.pruefung.zustand().kaempfer[1]; k.leben = 1; k.x = 90000; });
await lauf(150);
for (let i = 0; i < 12; i++) { await lauf(8); await nah(); await lauf(1); await s.screenshot({ path: `pruefbilder/sieg_${figur}_${String(i).padStart(2, '0')}.png` }); }
await br.close();
