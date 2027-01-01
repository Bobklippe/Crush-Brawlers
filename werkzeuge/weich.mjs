// Bilder und Messwerte zu Haaren, Tüchern und Ketten im Spiel. Aufruf: node werkzeuge/weich.mjs <adresse> <figur>
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const figur = process.argv[3] ?? 'tilda';
/** Je Figur: Name, Ansatz, Spitze, so tief hängt es im Stehen, so hoch steht es im Fallen. */
const TEILE = {
  tilda: [['zopf', 'zopf1', 'zopf5', -40, 25], ['schal', 'schal_a1', 'schal_a4', -60, 35], ['pony', 'pony_l1', 'pony_l2', -20, null]],
  adnaya: [['locke_vorn', 'haar_vl1', 'haar_vl2', -40, null], ['locke_seite', 'haar_sl1', 'haar_sl2', -40, null], ['locke_hinten', 'haar_hl1', 'haar_hl2', -40, null], ['saum', 'mantel_h1', 'mantel_h2', -40, null]],
  onno: [['bart', 'bart1', 'bart3', -45, -20], ['mantel_vorn', 'mantel_vr1', 'mantel_vr4', -55, null], ['mantel_seite', 'mantel_sr1', 'mantel_sr4', -55, -25], ['mantel_hinten', 'mantel_hr1', 'mantel_hr4', -55, -25], ['kette', 'kette1', 'kette6', -60, null]],
}[figur];
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 640, height: 640 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => m.type() === 'error' && console.log('FEHLER', m.text().slice(0, 400)));
await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2 })), figur);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
await s.evaluate(() => { window.pruefung.starte('zwei'); window.pruefung.zustand().kaempfer[1].x = 7000; document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; }); });
const lauf = (n, e = {}) => s.evaluate(([a, b]) => window.pruefung.lauf(a, b), [n, e]);
/** Neigung vom Ansatz zur Spitze in Grad: -90 hängt, 0 waagerecht, 90 steht nach oben. */
const mess = () => s.evaluate((teile) => {
  const o = {}, g = window.pruefung.welt.tilda.gruppe, w = (n) => { const b = g.getObjectByName(n); return b.localToWorld(b.position.clone().set(0, 0, 0)); };
  for (const [n, a, b] of teile) { const d = w(b).sub(w(a)); o[n] = Math.round(Math.atan2(d.y, Math.hypot(d.x, d.z)) * 57.3); }
  return o;
}, TEILE);
const bild = async (n, ex = {}) => {
  await s.evaluate(() => { const w = window.pruefung.welt, m = w.tilda.mitte; w.fest = { auge: m.clone().add({ x: 0, y: .5, z: 6 }), ziel: m.clone().add({ x: 0, y: .25, z: 0 }) }; });
  await lauf(1, ex); console.log(n.padEnd(14), JSON.stringify(await mess()));
  await s.screenshot({ path: `pruefbilder/weich_${figur}_${n}.png` }); await s.evaluate(() => { window.pruefung.welt.fest = null; });
  return mess();
};
const pruefe = (ok, was) => console.log(ok ? 'ok    ' : 'FEHLER', was);
await lauf(260); const steht = await bild('1_stehen');
await lauf(40, { x: 100 }); await bild('2_rennen', { x: 100 });
await lauf(5, { x: -100 }); await bild('3_wenden', { x: -100 }); await lauf(5, { x: -100 }); await bild('4_wende2', { x: -100 });
await lauf(60); await lauf(16, { tasten: 1 }); const steigt = await bild('5_steigen', { tasten: 1 });
await lauf(4); await lauf(20, { tasten: 1 }); let fall;
for (let i = 0; i < 60; i++) { const k = await lauf(1); if (k.vy < (figur === 'adnaya' ? -170 : -190)) break; }
fall = await bild('6_fallen'); await lauf(1, { y: -100 }); await lauf(3, { y: -100 }); await bild('7_schnellfall', { y: -100 });
await lauf(12); await bild('8_landen'); await lauf(150); const ruhe = await bild('9_ruhe');
// Knall links und rechts: Alles muss vom Knall wegfliegen (die Beine halten den vorderen Mantel in einer Richtung auf)
const spitze = () => s.evaluate((teile) => { const g = window.pruefung.welt.tilda.gruppe; return Object.fromEntries(teile.map(([n, , b]) => { const k = g.getObjectByName(b); return [n, k.localToWorld(k.position.clone().set(0, 0, 0)).x]; })); }, TEILE);
const knall = {};
for (const [seite, was] of [[-1, 'links'], [1, 'rechts']]) {
  await lauf(150); const vor = await spitze();
  await s.evaluate((q) => { const w = window.pruefung.welt, m = w.tilda.mitte; w.druckwelle(m.x + q * 1.1, m.y, 0.035); }, seite);
  await lauf(5); await bild(`k_${was}`); const nach = await spitze(); knall[was] = Object.fromEntries(TEILE.map(([n]) => [n, nach[n] - vor[n]]));
}
for (const [n] of TEILE) pruefe(knall.links[n] - knall.rechts[n] > (n === 'kette' ? 0.05 : 0.1), `${n} fliegt vom Knall weg (${knall.links[n].toFixed(2)}, ${knall.rechts[n].toFixed(2)})`);
if (knall.links.kette !== undefined) pruefe(Math.abs(knall.links.kette) < Math.abs(knall.links.bart) * 0.6, `Laterne ist träger als der Bart (${knall.links.kette.toFixed(2)} statt ${knall.links.bart.toFixed(2)})`);
// Im Stand umdrehen: Stoff und Haare schwingen mit, bleiben aber hängen
await lauf(150); let hoechst = {};
for (let i = 0; i < 24; i++) { await lauf(1, i < 2 ? { x: 40 * (await s.evaluate(() => -window.pruefung.zustand().kaempfer[0].blick)) } : {}); const m = await mess(); for (const n in m) hoechst[n] = Math.max(hoechst[n] ?? -90, m[n]); }
console.log('umdrehen', JSON.stringify(hoechst));
for (const [n] of TEILE) if (n !== 'pony' && n !== 'mantel_vorn') pruefe(hoechst[n] < -20, `${n} bleibt beim Umdrehen hängen`);
for (const [n, , , tief, hoch] of TEILE) {
  pruefe(steht[n] < tief, `${n} hängt im Stehen`);
  if (n !== 'kette') pruefe(steigt[n] < 5, `${n} zieht beim Hochspringen nach unten`);
  if (hoch !== null) pruefe(fall[n] > hoch, `${n} hebt sich beim Fallen`);
  pruefe(ruhe[n] < tief, `${n} hängt nach der Landung wieder`);
}
await br.close();
