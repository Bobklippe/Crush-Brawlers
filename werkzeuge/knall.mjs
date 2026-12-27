// Bilder der großen Effekte Schritt für Schritt. Aufruf: node werkzeuge/knall.mjs [adresse] [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720'] = process.argv.slice(2);
const br = await starteBrowser(true); const s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 900)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
const X = 1200, FAELLE = {
  treffer: (X) => [{ art: 'treffer', wer: 1, von: 0, x: X, y: 1100, schaden: 13, wucht: 420, angriff: 11, stossX: 400, stossY: 300, raus: false }],
  voll: (X) => [{ art: 'treffer', wer: 1, von: 0, x: X, y: 1100, schaden: 13, wucht: 560, angriff: 11, stossX: 500, stossY: 300, raus: true }],
  laterne: (X) => [{ art: 'geschossEnde', wer: 1, was: 2, x: X, y: 200, wie: 3 }],
  hinaus: (X) => [{ art: 'hinaus', wer: 1, x: 17000, y: 3000 }],
};
for (const [name, f] of Object.entries(FAELLE)) {
  await s.evaluate(([x, f]) => { const p = window.pruefung; p.starte('computer'); p.lauf(260, {}, false); const z = p.zustand(); Object.assign(z.kaempfer[0], { x: x - 1100, blick: 1 }); Object.assign(z.kaempfer[1], { x: x + 700, blick: -1 }); p.lauf(50, {}, true); p.welt.ereignisse((0, eval)(f)(x), z); }, [X, f.toString()]);
  let davor = 0;
  for (const n of [2, 5, 11, 22]) { await s.evaluate((m) => window.pruefung.lauf(m, {}, true), n - davor); davor = n; await s.screenshot({ path: `pruefbilder/knall_${name}_${String(n).padStart(2, '0')}.png` }); }
}
await br.close();
