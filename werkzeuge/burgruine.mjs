// Bilder der Arena Burgruine durch Tag und Nacht. Aufruf: node werkzeuge/burgruine.mjs [adresse] [stufe] [breite] [hoehe] [Namen, mit Komma]
import { starteBrowser } from './browser.mjs';

const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720', nur = ''] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 1200)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'burgruine' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
await s.waitForTimeout(2500);
/** Stellt Uhr, Gefahr (Bits aus `Spuk` in src/regeln/burg.ts) und Kämpfer, lässt `n` Schritte laufen und macht ein Bild. */
const bild = async (name, uhr, orte, n = 40, mehr = {}, warte = 1100) => {
  if (nur && !nur.split(',').includes(name)) return;
  await s.evaluate(([uhr, orte, n, mehr]) => {
    const p = window.pruefung, z = p.zustand();
    Object.assign(z, { windAn: 1, uhr, spuk: 0, naechte: 1 }, mehr);
    orte.forEach(([x, y], i) => Object.assign(z.kaempfer[i], { x, y, vx: 0, vy: 0, boden: -1, kante: -1, lage: 5, leben: 3, prozent: 0, gerissen: 0, fessel: 0 }));
    p.lauf(n, {}, true);
  }, [uhr, orte, n, mehr]);
  await s.waitForTimeout(warte);
  await s.screenshot({ path: `pruefbilder/burg_${name}.png` });
};
const mitte = [[-3600, 50], [3600, 50]], N = 2590;
await bild('1morgen', 60, mitte); await bild('2mittag', 1150, [[-2600, 50], [5600, 2950]]); await bild('3abend', 2310, mitte);
await bild('4daemmerung', 2500, mitte); await bild('5nacht', N + 60, [[-800, 50], [900, 50]], 45);
await bild('6weit', N + 900, [[-9600, 2250], [9800, 2350]], 40); await bild('7haende', N + 127, mitte, 92, { spuk: 1 });
await bild('8gift', N + 300, [[-5600, 2950], [5600, 2950]], 40, { spuk: 4 }); await bild('9glocke', N + 380, mitte, 40, { spuk: 8 });
await bild('10geist', N + 260, mitte, 40, { spuk: 2, besetzt: 0, besetztIn: 0 }); await bild('11morgengrau', N + 2520, [[-800, 50], [900, 50]], 40);
await bild('12insel', 1300, [[-7300, 50], [-4600, 2950]]); await bild('13rosen', 1700, [[9800, -1200], [6000, 50]]); await bild('14elfen', N + 700, [[-10800, 2250], [-6000, 50]]);
await br.close();
