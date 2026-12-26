// Bilder und Messwerte zu Haaren und Tüchern im Spiel. Aufruf: node werkzeuge/weich.mjs <adresse>
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 640, height: 640 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => m.type() === 'error' && console.log('FEHLER', m.text().slice(0, 400)));
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
await s.evaluate(() => { window.pruefung.starte(); document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; }); });
const lauf = (n, e = {}) => s.evaluate(([a, b]) => window.pruefung.lauf(a, b), [n, e]);
/** Neigung vom Ansatz zur Spitze in Grad: -90 hängt, 0 waagerecht, 90 steht nach oben. */
const mess = () => s.evaluate(() => {
  const o = {}, g = window.pruefung.welt.tilda.gruppe, w = (n) => { const b = g.getObjectByName(n); return b.localToWorld(b.position.clone().set(0, 0, 0)); };
  for (const [n, a, b] of [['zopf', 'zopf1', 'zopf5'], ['schal', 'schal_a1', 'schal_a4'], ['pony', 'pony_l1', 'pony_l2']]) { const d = w(b).sub(w(a)); o[n] = Math.round(Math.atan2(d.y, Math.hypot(d.x, d.z)) * 57.3); }
  return o;
});
const bild = async (n, ex = {}) => {
  await s.evaluate(() => { const w = window.pruefung.welt, m = w.tilda.mitte; w.fest = { auge: m.clone().add({ x: 0, y: .5, z: 6 }), ziel: m.clone().add({ x: 0, y: .25, z: 0 }) }; });
  await lauf(1, ex); console.log(n.padEnd(14), JSON.stringify(await mess()));
  await s.screenshot({ path: `pruefbilder/weich_${n}.png` }); await s.evaluate(() => { window.pruefung.welt.fest = null; });
  return mess();
};
const pruefe = (ok, was) => console.log(ok ? 'ok    ' : 'FEHLER', was);
await lauf(260); const steht = await bild('1_stehen');
await lauf(40, { x: 100 }); await bild('2_rennen', { x: 100 });
await lauf(5, { x: -100 }); await bild('3_wenden', { x: -100 }); await lauf(5, { x: -100 }); await bild('4_wende2', { x: -100 });
await lauf(60); await lauf(12, { tasten: 1 }); await bild('5_steigen', { tasten: 1 });
await lauf(4); await lauf(20, { tasten: 1 }); let fall;
for (let i = 0; i < 60; i++) { const k = await lauf(1); if (k.vy < -190) break; }
fall = await bild('6_fallen'); await lauf(1, { y: -100 }); await lauf(3, { y: -100 }); await bild('7_schnellfall', { y: -100 });
await lauf(12); await bild('8_landen'); await lauf(150); const ruhe = await bild('9_ruhe');
pruefe(steht.zopf < -40 && steht.schal < -60, 'im Stehen hängen Zopf und Schal herunter');
pruefe(fall.zopf > 35 && fall.schal > 35, 'beim Fallen stehen Zopf und Schal nach oben');
pruefe(ruhe.zopf < -40 && ruhe.schal < -60, 'nach der Landung hängt alles wieder');
await br.close();
