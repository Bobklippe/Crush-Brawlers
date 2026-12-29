// Sojina im laufenden Spiel: Stand, Lauf, alle Schläge, Konter und Geisterritter. Aufruf: node werkzeuge/sojina.mjs <adresse> [arena] [Namen,…]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', arena = 'dachgarten', nur] = process.argv.slice(2);
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 720, height: 480 } })).newPage();
s.on('pageerror', (e) => console.log('Fehler:', e.message));
s.on('console', (m) => { if (m.type() === 'error') console.log('Fehler:', m.text().slice(0, 300)); });
await s.addInitScript((a) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'tilda'], fassung: 2, arena: a, qualitaet: 'hoch', wind: false, sprache: 'de' })), arena);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 });
await s.evaluate(() => window.pruefung.welt.nachgeladen);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); document.querySelector('.titel').remove(); p.lauf(150); });
const A = 2, S = 4, J = 1, D = 8;
// Name, Eingabe zum Auslösen, Schritte bis zum Bild, danach gehaltene Eingabe, Beginn in der Luft, Abstand der Kamera
const B = [
  ['stehen', {}, 60], ['rennen', { x: 100 }, 34, { x: 100 }], ['rennen2', { x: 100 }, 39, { x: 100 }], ['springen', { tasten: J }, 16], ['fallen', {}, 14, null, 2600],
  ['leicht', { tasten: A }, 7], ['nach', { tasten: A }, 22, null], ['seite', { x: 60, tasten: A }, 10], ['hoch', { y: 100, tasten: A }, 9], ['tief', { y: -100, tasten: A }, 9],
  ['lneutral', { tasten: A }, 12, null, 3300], ['lvorn', { x: 100, tasten: A }, 11, null, 3300], ['lhinten', { x: -100, tasten: A }, 11, null, 3300], ['lhoch', { y: 100, tasten: A }, 9, null, 3300],
  ['ltief', { y: -100, tasten: A }, 15, null, 3200], ['voran', { y: -100, tasten: A }, 26, null, 2200], ['krone', { y: -100, tasten: S }, 16, null, 3000], ['splitter', { y: -100, tasten: S }, 30, null, 2200],
  ['wucht', { x: 60, tasten: A }, 40, { tasten: A }], ['konter', { tasten: S }, 16], ['stich', { x: 100, tasten: S }, 16], ['auf', { y: 100, tasten: S }, 18], ['wirbel', { y: -100, tasten: S }, 16], ['wirbel2', { y: -100, tasten: S }, 24],
  ['ruf', { tasten: D | S }, 24, null, 0, 7], ['ritter', { tasten: D | S }, 66, null, 0, 11], ['ritter2', { tasten: D | S }, 96, null, 0, 11], ['koenig', { tasten: D | S }, 122, null, 0, 11],
  ['gegenschlag', { tasten: S }, 17],
];
for (const [name, e, n, halten, hoch, weit] of B) {
  if (nur && !nur.split(',').includes(name)) continue;
  const m = await s.evaluate(([name, e, n, halten, hoch, weit]) => {
    const A = 2, p = window.pruefung, w = p.welt; w.fest = null;
    const z = p.zustand(), [k, o] = z.kaempfer;
    const still = (f, x, b) => Object.assign(f, { x, y: 0, vx: 0, vy: 0, boden: 0, blick: b, lage: 0, zeit: 0, angriff: -1, ladung: 0, prozent: 0, starre: 0, hilflos: 0, flugWeg: 0, fliegt: 0, leben: 3, super: 0, strahlRest: 0, strahlEnergie: 0, strahlt: 0 });
    document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; });
    p.zustand().geschosse.length = 0; still(k, -2500, 1); still(o, 2600, -1); p.lauf(30); still(k, -2500, 1);
    if (hoch) Object.assign(k, { y: hoch, boden: -1, lage: 5, vy: 60 });
    if (e.tasten === 12) k.super = 99999;
    if (hoch && halten) p.lauf(2);
    const h = halten ?? {};
    p.lauf(1, e); if (name === 'nach') { p.lauf(13); p.lauf(1, e); p.lauf(n - 15); } else if (name === 'gegenschlag') { p.lauf(9); Object.assign(o, { x: k.x + 1500, blick: -1 }); p.lauf(1, {}, true, { x: -60, tasten: A }); p.lauf(n + 13); } else p.lauf(n - 1, h);
    const f = w.figuren[0], c = f.mitte.clone().set(f.mitte.x, Math.max(f.mitte.y, weit ? 1.8 : 0.95), 0), g = p.zustand().geschosse[0], d = weit ?? (g ? 7.5 : 5.4), x = (weit ?? 0) > 7 ? c.x + 2.5 : g ? (c.x + g.x / 1000) / 2 : c.x + 0.3;
    w.fest = { auge: c.clone().set(x, c.y + 0.7, d), ziel: c.clone().set(x, c.y + 0.15, 0) };
    p.lauf(1, h);
    return [k.lage, k.angriff, k.zeit, z.geschosse.length].join(' ');
  }, [name, e, n, halten ?? null, hoch ?? 0, weit ?? null]);
  console.log(name, m);
  await s.screenshot({ path: `pruefbilder/so_${name}.png` });
}
await br.close();
