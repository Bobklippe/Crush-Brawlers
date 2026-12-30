// Reicht die Trefferfläche so weit wie die Klinge? Misst im laufenden Spiel die Spitze in jedem Schritt der aktiven Zeit und vergleicht sie mit `kasten`.
// Aufruf: node werkzeuge/klinge.mjs [figur=kai] [schreibe]   Maße in Tausendstel, nach vorn positiv. „fehlt“ = so weit ragt die Klinge über die Trefferfläche hinaus.
// „hammer“ = die Waffe schlägt, „fuss“ und „faust“ = Tritt oder Stoß, dort hängt sie nur mit. Mit „schreibe“ landet alles in .werkzeuge/klinge_<figur>.json
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', [f = 'kai', schreibe] = process.argv.slice(2), br = await starteBrowser(true);
const NAME = ['leicht', 'nach', 'seite', 'hoch', 'tief', 'lauf', 'luft neutral', 'luft vorn', 'luft hinten', 'luft hoch', 'luft tief', 'wucht seite', 'wucht hoch', 'wucht tief', '', '', '', '', 'spezial', 'spezial seite', 'spezial hoch', 'spezial tief'];
const k0 = await br.newContext({ viewport: { width: 640, height: 400 } }), s = await k0.newPage(); s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2 })), f);
await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung?.welt?.figuren?.[0], null, { timeout: 90000 });
await s.evaluate(() => { const p = window.pruefung; p.starte('ueben'); document.querySelector('.titel')?.remove(); p.lauf(200); });
const neu = [];
for (let nr = 0; nr < NAME.length; nr++) {
  if (!NAME[nr]) continue;      // 14 bis 17 sind die Würfe
  const r = await s.evaluate((n) => {
    const p = window.pruefung, b = p.welt.figuren[0], k = p.zustand().kaempfer[0], o = p.zustand().kaempfer[1], luft = n >= 6 && n <= 10;
    p.lauf(70); Object.assign(o, { x: -8500, y: 0, vx: 0 });
    Object.assign(k, { x: 1500, y: luft ? 2600 : 0, vx: 0, vy: 0, boden: luft ? -1 : 0, blick: 1, lage: luft ? 5 : 0, zeit: 0, angriff: -1, ladung: 0, laedt: 0, schnellfall: 0 });
    p.lauf(luft ? 2 : 25);
    Object.assign(k, { lage: 10, angriff: n, zeit: 0, laedt: 0, ladung: 0, getroffen: 0 });
    const w = b.werte, a = n < 14 ? w.angriffe[n] : w.spezial[n - 18], z = [], v = b.waffe.hammer;
    for (let i = 0; i < a.anlauf + a.aktiv + 6 && k.lage === 10; i++) {
      p.lauf(1); b.gruppe.updateMatrixWorld(true);
      const ort = ([knochen, d]) => { const q = b.pa.clone().set(0, d, 0).applyMatrix4(knochen.matrixWorld); return [Math.round(q.x * 1000 - k.x) * k.blick, Math.round(q.y * 1000 - k.y)]; };
      z.push([k.zeit, ...ort(v.aussen), ...ort(v.innen)]);
    }
    return { a: { anlauf: a.anlauf, aktiv: a.aktiv, kasten: a.kasten, schaden: a.schaden, waffe: (n < 14 ? b.aussehen.schlaege[n] : b.aussehen.spezial[n - 18])?.[1] ?? '-' }, z };
  }, nr);
  if (!r.a.schaden) continue;
  const an = r.z.filter((q) => q[0] > r.a.anlauf && q[0] <= r.a.anlauf + r.a.aktiv); if (!an.length) { console.log(NAME[nr], 'nicht gemessen'); continue; }
  const [h, v, u, o] = r.a.kasten, x = an.flatMap((q) => [q[1], q[3]]), y = an.flatMap((q) => [q[2], q[4]]), m = [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)];
  const f0 = [h - m[0], m[1] - v, u - m[2], m[3] - o].map((q) => Math.max(0, q));
  neu.push([nr, r.a.waffe, r.a.kasten, m]); console.log(`${NAME[nr].padEnd(14)} ${r.a.waffe.padEnd(6)} Fläche ${JSON.stringify([h, v, u, o]).padEnd(24)} Klinge ${JSON.stringify(m).padEnd(24)} fehlt hinten/vorn/unten/oben ${f0.join('/')}   Spitze je Schritt ab ${r.a.anlauf - 2}: ${r.z.filter((q) => q[0] >= r.a.anlauf - 2).map((q) => `${q[1]},${q[2]}`).join(' ')}`);
}
if (schreibe === 'schreibe') (await import('node:fs')).writeFileSync(`.werkzeuge/klinge_${f}.json`, JSON.stringify(neu));
await br.close();
