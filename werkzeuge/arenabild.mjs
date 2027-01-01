// Kleine Bilder der Arenen für die Auswahl vor dem Kampf, direkt aus dem Spiel: node werkzeuge/arenabild.mjs [adresse] [arenen]
import { starteBrowser } from './browser.mjs';
import { writeFileSync } from 'node:fs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
// Erst am Ende schreiben: Neue Dateien laden die Seite im Entwicklungsserver neu
const fertig = [], br = await starteBrowser(true);
for (const arena of process.argv[3]?.split(',') ?? ['dachgarten', 'leuchtturm', 'traummond', 'traeger', 'burgruine']) {
  const s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  await s.addInitScript((a) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'tilda'], arena: a, fassung: 2, qualitaet: 'hoch' })), arena);
  await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 }); await s.evaluate(() => window.pruefung.welt.nachgeladen);
  await s.waitForTimeout(6000);
  await s.evaluate(() => {
    const p = window.pruefung; p.starte('zwei');
    document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; });
    p.lauf(60);
    for (const f of p.welt.figuren) f.gruppe.traverse((o) => o.layers.disableAll());
    p.welt.zeichne(0, p.zustand(), p.zustand(), 1, false, 0);
  });
  const png = (await s.screenshot({ type: 'png', timeout: 60000 })).toString('base64');
  const webp = await s.evaluate(async (b) => { const im = new Image(); im.src = `data:image/png;base64,${b}`; await im.decode(); const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 320, 180); return c.toDataURL('image/webp', 0.84).split(',')[1]; }, png);
  fertig.push([`src/bild/arena-${arena}.webp`, Buffer.from(webp, 'base64')], [`pruefbilder/arenabild-${arena}.png`, Buffer.from(png, 'base64')]);
  await s.context().close();
}
for (const [n, b] of fertig) { writeFileSync(n, b); if (n.startsWith('src')) console.log(n, b.length); }
await br.close();
