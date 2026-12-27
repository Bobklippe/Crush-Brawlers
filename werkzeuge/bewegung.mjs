// Bildfolgen von Schlägen, Treffern und Gesichtern. Aufruf: node werkzeuge/bewegung.mjs [adresse] [gesicht]
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 480, height: 360 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 700)); });
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: 'hoch', sprache: 'de', balken: 0 })));
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
await s.addStyleTag({ content: 'body > :not(canvas):not(:has(canvas)), canvas ~ * { visibility: hidden !important; } canvas ~ * * { visibility: hidden !important; }' });
const ruhe = (d, wer = 0) => s.evaluate(([d, wer]) => {
  const p = window.pruefung, w = p.welt; w.fest = null; p.starte('zwei'); p.lauf(230, {}, false); p.zustand().windRest = 9999;
  const [a, b] = p.zustand().kaempfer; Object.assign(a, { x: -d, blick: 1, prozent: 0 }); Object.assign(b, { x: 0, blick: -1, prozent: 0 }); p.lauf(40, {}, true);
  window.sicht = (m, weit) => { const v = m.clone(); w.fest = { auge: v.clone().add({ x: 0, y: 0.5, z: weit }), ziel: v.clone().add({ x: 0, y: 0.15, z: 0 }) }; };
}, [d, wer]);
const FOLGEN = {
  tilda_wucht: [1300, 0, 11, [1, 5, 9, 12, 14, 17, 24]], tilda_seite: [1200, 0, 2, [1, 3, 5, 7, 9, 13, 20]], tilda_leicht: [1000, 0, 0, [1, 3, 5, 6, 8, 11, 15]],
  onno_wucht: [1400, 1, 11, [1, 8, 14, 19, 22, 27, 36]], onno_seite: [1400, 1, 2, [1, 5, 8, 10, 13, 18, 26]],
};
if (process.argv[3] !== 'gesicht') for (const [name, [d, wer, nr, zeiten]] of Object.entries(FOLGEN)) {
  await ruhe(d);
  await s.evaluate(([wer, nr]) => { const k = window.pruefung.zustand().kaempfer[wer]; Object.assign(k, { lage: 10, angriff: nr, zeit: 0, ladung: nr > 10 ? 8 : 0, getroffen: 0 }); }, [wer, nr]);
  let davor = 0;
  for (const z of zeiten) {
    await s.evaluate((n) => { const p = window.pruefung; p.lauf(n - 1, {}, true); const f = p.welt.figuren; window.sicht(f[0].mitte.clone().lerp(f[1].mitte, 0.5), 7.6); p.lauf(1, {}, true); }, z - davor); davor = z;
    await s.screenshot({ path: `pruefbilder/bew_${name}_${String(z).padStart(2, '0')}.png` });
  }
}
// Gesichter ganz nah
const LAGEN = { ruhe: {}, muede: { prozent: 118 }, aufladen: { lage: 10, angriff: 11, laedt: 1, ladung: 14, gehalten: 30 }, schrei: { lage: 10, angriff: 11, zeit: 13 }, schmerz: { lage: 14, betaeubt: 40, starre: 6 }, fliegt: { lage: 14, betaeubt: 60, taumelt: 1, zeit: 20, y: 2500, vy: 60, boden: -1 }, sieg: { lage: 17 } };
const lagen = await s.evaluate(() => import('/src/regeln/spiel.ts').then((m) => m.Lage));
LAGEN.schmerz.lage = LAGEN.fliegt.lage = lagen.Getroffen; LAGEN.sieg.lage = lagen.Sieg; for (const n of ['aufladen', 'schrei']) LAGEN[n].lage = lagen.Angriff;
for (const wer of [0, 1]) for (const [n, w] of Object.entries(LAGEN)) {
  await ruhe(2600);
  await s.evaluate(([wer, w, n]) => { const p = window.pruefung, k = p.zustand().kaempfer[wer]; for (let i = 0; i < 9; i++) { Object.assign(k, w); p.lauf(1, {}, true); } const kopf = p.welt.figuren[wer].ort('kopf', 0.1, p.welt.figuren[wer].mitte.clone()); window.sicht(kopf, 2.5); const f = p.welt.fest, v = p.welt.figuren[wer].knochen.get('kopf'), r = kopf.clone().set(wer ? -0.35 : 0.35, 0.05, 1).transformDirection(v.matrixWorld); f.ziel.copy(kopf); f.auge.copy(kopf).addScaledVector(r, 1.75); Object.assign(k, w); p.lauf(1, {}, true); }, [wer, w, n]);
  await s.screenshot({ path: `pruefbilder/miene_${wer}_${n}.png` });
}
await br.close();
