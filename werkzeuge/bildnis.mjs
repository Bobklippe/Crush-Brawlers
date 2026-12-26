// Porträts für die Anzeige im Kampf, direkt aus dem Spiel. Aufruf: node werkzeuge/bildnis.mjs <adresse>
import { starteBrowser } from './browser.mjs';
import { writeFileSync } from 'node:fs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 512, height: 512 } })).newPage();
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
for (const i of [0, 1]) {
  await s.evaluate((n) => {
    const p = window.pruefung, w = p.welt;
    if (!n) p.starte('zwei');
    document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; });
    const f = w.figuren[n]; f.gruppe.visible = true;
    w.szene.children.forEach((c) => { if (!w.figuren.some((q) => q.gruppe === c) && !c.isLight) c.visible = false; });
    w.zeichner.setClearColor(n ? 0x1c4f9c : 0xb8482a, 1);
    p.lauf(40);
    const m = f.mitte, r = n ? -1 : 1;
    w.fest = { auge: m.clone().add({ x: 1.0 * r, y: .78, z: 1.75 }), ziel: m.clone().add({ x: 0, y: .66, z: 0 }) };
    w.figuren[1 - n].gruppe.visible = false; w.zeichne(0, p.zustand(), p.zustand(), 1, false, 0);
  }, i);
  const png = (await s.screenshot({ type: 'png' })).toString('base64');
  const webp = await s.evaluate(async (b) => { const im = new Image(); im.src = `data:image/png;base64,${b}`; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 192; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 192, 192); return c.toDataURL('image/webp', 0.86).split(',')[1]; }, png);
  writeFileSync(`src/bild/bildnis${i + 1}.webp`, Buffer.from(webp, 'base64'));
  writeFileSync(`pruefbilder/bildnis${i + 1}.png`, Buffer.from(png, 'base64'));
}
await br.close();
