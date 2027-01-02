// Mienen ganz nah: Ruhe, Blinzeln, Schrei, Schmerz, Sieg. Aufruf: node werkzeuge/mienen.mjs <bild> [figur] [adresse]  ->  pruefbilder/<bild>.png
// Mit gewähltem Spielkopf: KOPF='{"kinnLang":100}' davor setzen, mit Skin: SKIN=Haare_J.Extra_IK
import { starteBrowser } from './browser.mjs'; import { readFileSync } from 'node:fs';
const [name = 'mi', figur = 'tilda', adresse = 'http://localhost:4333/'] = process.argv.slice(2);
const L = Function('return ' + readFileSync('src/regeln/spiel.ts', 'utf8').match(/export const Lage = (\{[^}]*\})/)[1])();
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 480, height: 420 }, serviceWorkers: 'block' })).newPage(); s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'], fassung: 2, qualitaet: 'hoch', sprache: 'de', balken: 0 })), figur);
if (process.env.KOPF) await s.route('**/konto/koepfe', (r) => r.fulfill({ json: { [figur]: { fassung: 1, werte: JSON.parse(process.env.KOPF), stil: '', staerke: 100 } }, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } }));
if (process.env.SKIN) await s.addInitScript(([f, code]) => { const k = 'crush-brawlers-einstellungen', e = JSON.parse(localStorage.getItem(k)); e.skin = { [f]: { id: 'probe', code } }; localStorage.setItem(k, JSON.stringify(e)); }, [figur, process.env.SKIN]);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung && document.querySelector(".titel.bereit")', null, { timeout: 60000 });
await s.addStyleTag({ content: 'body > :not(canvas):not(:has(canvas)), canvas ~ *, canvas ~ * * { visibility: hidden !important; }' });
if (process.env.SKIN) for (let i = 0; i < 40; i++) { await s.evaluate(() => window.pruefung.lauf(1)); await s.waitForTimeout(120); }
const LAGEN = { ruhe: [{}, .35], ruheSeite: [{}, 1.2], blinzeln: [{}, .1, 'lid'], muede: [{ prozent: 118 }, .35], schrei: [{ lage: L.Angriff, angriff: 11, zeit: 13 }, .35], schmerz: [{ lage: L.Getroffen, betaeubt: 40, starre: 6 }, .35], schmerzVorn: [{ lage: L.Getroffen, betaeubt: 40, starre: 6 }, 1], sieg: [{ lage: L.Sieg }, .35] }, bilder = [];
for (const [n, [w, quer, extra]] of Object.entries(LAGEN)) {
  await s.evaluate(([w, quer, extra]) => {
    const p = window.pruefung, W = p.welt; W.fest = null; p.starte('zwei'); p.lauf(230, {}, false); p.zustand().windRest = 9999; const [a, b] = p.zustand().kaempfer; Object.assign(a, { x: -2600, blick: 1, prozent: 0 }); Object.assign(b, { x: 0, blick: -1, prozent: 0 }); p.lauf(40, {}, true);
    for (let i = 0; i < 9; i++) { Object.assign(a, w); p.lauf(1, {}, true); }
    const f = W.figuren[0], K = f.knochen.get('kopf'), o = f.ort('kopf', 0.1, f.mitte.clone()), r = o.clone().set(quer, 0.03, 1).normalize(), q = K.getWorldQuaternion(K.quaternion.clone());
    const hoch = o.clone().set(0, 1, 0).applyQuaternion(q), vorn = f.ort('mund', 0, o.clone()).sub(f.ort('kopf', 0, o.clone())); vorn.addScaledVector(hoch, -vorn.dot(hoch)).normalize();
    const seite = o.clone().crossVectors(hoch, vorn), auge = o.clone().addScaledVector(vorn, 1.45 * r.z).addScaledVector(seite, 1.45 * r.x).addScaledVector(hoch, .05);
    W.fest = { auge, ziel: o.clone().addScaledVector(hoch, .03) };
    if (extra) for (const l of ['lidL', 'lidR', 'lid.L', 'lid.R']) f.knochen.get(l)?.rotateX(1.05);
    p.lauf(1, {}, true);
  }, [w, quer, extra]);
  await s.waitForTimeout(60); bilder.push([n, (await s.screenshot()).toString('base64')]);
}
const b = await br.newPage(); await b.setViewportSize({ width: 1920, height: 840 });
await b.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,1fr);color:#fff;font:16px sans-serif">${bilder.map(([t, d]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/png;base64,${d}"><b style="position:absolute;left:6px;top:4px">${t}</b></div>`).join('')}`);
await b.screenshot({ path: `pruefbilder/${name}.png`, fullPage: true }); await br.close();
