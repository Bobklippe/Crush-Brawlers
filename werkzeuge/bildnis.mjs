// Porträts für Figurenwahl und Anzeige, direkt aus dem Spiel. Aufruf: node werkzeuge/bildnis.mjs <adresse>
import { starteBrowser } from './browser.mjs';
import { writeFileSync } from 'node:fs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
// Erst am Ende schreiben: Neue Dateien laden die Seite im Entwicklungsserver neu
const fertig = [];
const br = await starteBrowser(true);
await Promise.all((process.argv[3]?.split(',') ?? ['tilda', 'onno', 'adnaya', 'kai', 'sojina']).map(async (figur) => {
  const s = await (await br.newContext({ viewport: { width: 512, height: 512 } })).newPage();
  await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, f], fassung: 2 })), figur);
  await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 }); await s.evaluate(() => window.pruefung.welt.nachgeladen);
  for (let i = 0; i < 8; i++) {
    await s.evaluate(([kleid, gross]) => {
      const p = window.pruefung, w = p.welt;
      const n = 0; p.starte('zwei'); w.starte(2, [w.figuren[0].name, w.figuren[0].name], undefined, 'dachgarten', [kleid]);
      document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; });
      const f = w.figuren[n], klein = f.name === 'adnaya'; f.gruppe.visible = true;
      w.szene.children.forEach((c) => { if (!w.figuren.some((q) => q.gruppe === c) && !c.isLight) c.visible = false; });
      w.zeichner.setClearColor(0x4a3478, 1);
      p.lauf(40);
      const m = f.mitte, r = n ? -1 : 1, exo = f.name === 'kai' || f.name === 'sojina', h = klein ? .27 : f.name === 'sojina' ? .58 : exo ? .80 : gross ? .62 : .52, d = klein ? .66 : f.name === 'sojina' ? .64 : exo ? .84 : gross ? 1.22 : f.name === 'tilda' ? .74 : .95;
      w.fest = { auge: m.clone().add({ x: (exo || f.name === 'tilda' ? 1.7 : 1.0) * r * d, y: h + .12, z: 1.75 * d }), ziel: m.clone().add({ x: klein ? .06 * r : 0, y: h, z: 0 }) };
      f.material.uniforms.uKampf.value = 0; w.figuren[1 - n].gruppe.visible = false; w.zeichne(0, p.zustand(), p.zustand(), 1, false, 0);
    }, [i, figur === 'onno']);
    const png = (await s.screenshot({ type: 'png', timeout: 60000 })).toString('base64');
    const webp = await s.evaluate(async (b) => { const im = new Image(); im.src = `data:image/png;base64,${b}`; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 224; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 224, 224); return c.toDataURL('image/webp', 0.86).split(',')[1]; }, png);
    fertig.push([`src/bild/bildnis-${figur}${i ? i + 1 : ''}.webp`, Buffer.from(webp, 'base64')], [`pruefbilder/bildnis-${figur}${i ? i + 1 : ''}.png`, Buffer.from(png, 'base64')]);
  }
}));
await br.close();
for (const [ort, daten] of fertig) writeFileSync(ort, daten);
