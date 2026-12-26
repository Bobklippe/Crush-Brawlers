// Zerlegt die Bildzeit: blendet Teile einzeln aus und misst. Aufruf: node werkzeuge/kosten.mjs <adresse> <stufe>
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'mittel'] = process.argv.slice(2);
const br = await starteBrowser(false);
const s = await (await br.newContext({ viewport: { width: 851, height: 393 }, deviceScaleFactor: 2.6 })).newPage();
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ qualitaet: q })), stufe);
await s.goto(`${adresse}?pruefen`);
await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
console.log(JSON.stringify(await s.evaluate(async () => {
  const p = window.pruefung, w = p.welt, gl = w.zeichner.getContext(), px = new Uint8Array(4);
  p.starte(); p.lauf(150);
  const warte = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const miss = () => { warte(); const a = performance.now(); let cpu = 0; for (let i = 0; i < 40; i++) { const b = performance.now(); p.lauf(1); cpu += performance.now() - b; warte(); } return [+((performance.now() - a) / 40).toFixed(2), +(cpu / 40).toFixed(2)]; };
  const aus = { alles: miss(), nochmal: miss() };
  const sz = w.szene;
  w.zeichner.info.autoReset = false; w.zeichner.info.reset(); p.lauf(1); aus.info = { ...w.zeichner.info.render };
  sz.children.forEach((c, i) => { const v = c.visible; c.visible = false; aus[`ohne_${i}_${c.type}_${c.children.length}`] = miss(); c.visible = v; });
  sz.children.forEach((c) => { c.visible = false; }); aus.leer = miss();
  return aus;
}), null, 1));
await br.close();
