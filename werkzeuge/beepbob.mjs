// Beepbob im laufenden Spiel: Stand, Lauf, Flug, Schüsse und alle Schläge. Aufruf: node werkzeuge/beepbob.mjs <adresse> [arena] [Namen,…]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', arena = 'traeger', nur] = process.argv.slice(2);
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 720, height: 480 } })).newPage();
s.on('pageerror', (e) => console.log('Fehler:', e.message));
s.on('console', (m) => { if (m.type() === 'error') console.log('Fehler:', m.text().slice(0, 300)); });
await s.addInitScript((a) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['kai', 'tilda'], fassung: 2, arena: a, qualitaet: 'hoch', wind: false, sprache: 'de' })), arena);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 });
await s.evaluate(() => window.pruefung.welt.nachgeladen);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); document.querySelector('.titel').remove(); p.lauf(150); });
const A = 2, S = 4, J = 1, D = 8;
// Name, Eingabe zum Auslösen, Schritte bis zum Bild, danach gehaltene Eingabe, Beginn in der Luft, Abstand der Kamera
const B = [
  ['stehen', {}, 40], ['rennen', { x: 100 }, 34, { x: 100 }], ['flug', { tasten: J }, 60, { tasten: J, x: 60 }, 900], ['flug2', { tasten: J }, 70, { tasten: J, x: -90, y: 40 }, 900],
  ['leicht', { tasten: A }, 7], ['nach', { tasten: A }, 22, null], ['seite', { x: 60, tasten: A }, 10], ['hoch', { y: 100, tasten: A }, 9], ['tief', { y: -100, tasten: A }, 9],
  ['lneutral', { tasten: A }, 12, null, 3300], ['lvorn', { x: 100, tasten: A }, 11, null, 3300], ['lhoch', { y: 100, tasten: A }, 9, null, 3300], ['ltief', { y: -100, tasten: A }, 14, null, 3200],
  ['schuss', { tasten: S }, 15], ['schuss2', { tasten: S }, 20], ['schusslang', { tasten: S }, 54, { tasten: S }], ['schussflug', { tasten: S }, 16, null, 1500],
  ['duese', { x: 100, tasten: S }, 18], ['start', { y: 100, tasten: S }, 14], ['wirbel', { y: -100, tasten: S }, 16], ['sturz', { y: -100, tasten: S }, 15, null, 3000], ['welle', { y: -100, tasten: S }, 27, null, 2200],
  ['strahlauf', { tasten: D | S }, 22, {}, 0, 6], ['strahl', { tasten: D | S }, 52, { tasten: S }, 0, 9], ['strahlhoch', { tasten: D | S }, 60, { tasten: S, y: 100 }, 0, 9],
  ['strahltief', { tasten: D | S }, 44, { tasten: S, y: -100 }, 3600, 9], ['strahlpause', { tasten: D | S }, 60, { x: 60 }, 0, 6],
];
for (const [name, e, n, halten, hoch, weit] of B) {
  if (nur && !nur.split(',').includes(name)) continue;
  const m = await s.evaluate(([name, e, n, halten, hoch, weit]) => {
    const p = window.pruefung, w = p.welt; w.fest = null;
    const [k, o] = p.zustand().kaempfer;
    const still = (f, x, b) => Object.assign(f, { x, y: 0, vx: 0, vy: 0, boden: 0, blick: b, lage: 0, zeit: 0, angriff: -1, ladung: 0, prozent: 0, starre: 0, hilflos: 0, flugWeg: 0, fliegt: 0, leben: 3, super: 0, strahlRest: 0, strahlEnergie: 0, strahlt: 0 });
    document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; });
    p.zustand().geschosse.length = 0; still(k, -2500, 1); still(o, 2600, -1); p.lauf(30); still(k, -2500, 1);
    if (hoch) Object.assign(k, { y: hoch, boden: -1, lage: 5, vy: 60 });
    if (e.tasten === 12) k.super = 99999;
    if (hoch && halten) p.lauf(2);
    const h = halten ?? {};
    p.lauf(1, e); if (name === 'nach') { p.lauf(13); p.lauf(1, e); p.lauf(n - 15); } else p.lauf(n - 1, h);
    const f = w.figuren[0], c = f.mitte, g = p.zustand().geschosse[0], d = weit ?? (g ? 7.5 : 5.4), x = name.startsWith('strahl') && (weit ?? 0) > 6 ? c.x + 3 : g ? (c.x + g.x / 1000) / 2 : c.x + 0.3;
    w.fest = { auge: c.clone().set(x, c.y + 0.7, d), ziel: c.clone().set(x, c.y + 0.15, 0) };
    p.lauf(1, h);
    const mu = f.exo.muendung(c.clone()), mw = f.exo.muendung(c.clone(), 1), lauf = Math.round(Math.atan2(mw.y - mu.y, (mw.x - mu.x) * k.blick) * 57.3);
    return [k.lage, k.angriff, k.zeit, 'Mündung', +((mu.x - k.x / 1000) * k.blick).toFixed(2), +(mu.y - k.y / 1000).toFixed(2), 'Lauf', lauf, 'Strahl', Math.round(Math.atan(k.strahlWinkel / 100) * 57.3), 'Geschoss', g ? [+((g.x - k.x) / 1000).toFixed(2), +((g.y - k.y) / 1000).toFixed(2)] : ''].join(' ');
  }, [name, e, n, halten ?? null, hoch ?? 0, weit ?? null]);
  console.log(name, m);
  await s.screenshot({ path: `pruefbilder/bb_${name}.png` });
}
await br.close();
