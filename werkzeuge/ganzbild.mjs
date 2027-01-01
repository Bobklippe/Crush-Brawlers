// Ganzkörperbilder für die Lobby, direkt aus dem Spiel. Aufruf: node werkzeuge/ganzbild.mjs <adresse> [figuren]
import { starteBrowser } from './browser.mjs';
import { writeFileSync } from 'node:fs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
// Erst am Ende schreiben: Neue Dateien laden die Seite im Entwicklungsserver neu
const fertig = [];
const br = await starteBrowser(true);
await Promise.all((process.argv[3]?.split(',') ?? ['tilda', 'onno', 'adnaya', 'kai', 'sojina']).map(async (figur) => {
  const s = await (await br.newContext({ viewport: { width: 480, height: 640 } })).newPage();
  await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, f], fassung: 2 })), figur);
  await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 }); await s.evaluate(() => window.pruefung.welt.nachgeladen);
  for (let i = 0; i < 8; i++) {
    await s.evaluate(([kleid]) => {
      const p = window.pruefung, w = p.welt;
      const n = 0; p.starte('zwei'); w.starte(2, [w.figuren[0].name, w.figuren[0].name], undefined, 'dachgarten', [kleid]);
      document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.display = 'none'; });
      const f = w.figuren[n], klein = f.name === 'adnaya'; f.gruppe.visible = true;
      w.szene.children.forEach((c) => { if (!w.figuren.some((q) => q.gruppe === c) && !c.isLight) c.visible = false; });
      w.zeichner.setClearColor(0x4a3478, 1);
      p.lauf(40);
      // Höhe messen: Jede Figur füllt ihre Karte. Flügel, Krone und Waffe dürfen über den Rand
      const hoch = { tilda: 1.75, onno: 2.0, adnaya: 1.05, kai: 2.35, sojina: 1.95 }[f.name], g = f.gruppe.position, h = hoch * 0.5;
      w.fest = { auge: g.clone().add({ x: hoch * 0.88, y: h + hoch * 0.1, z: hoch * 2.05 }), ziel: g.clone().add({ x: 0, y: h, z: 0 }) };
      w.figuren[1 - n].gruppe.visible = false; w.zeichne(0, p.zustand(), p.zustand(), 1, false, 0);
    }, [i]);
    const png = (await s.screenshot({ type: 'png', timeout: 60000 })).toString('base64');
    const webp = await s.evaluate(async (b) => { const im = new Image(); im.src = `data:image/png;base64,${b}`; await im.decode(); const c = document.createElement('canvas'); c.width = 270; c.height = 360; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 270, 360); return c.toDataURL('image/webp', 0.86).split(',')[1]; }, png);
    fertig.push([`src/bild/ganz-${figur}${i ? i + 1 : ''}.webp`, Buffer.from(webp, 'base64')], [`pruefbilder/ganz-${figur}${i ? i + 1 : ''}.png`, Buffer.from(png, 'base64')]);
  }
}));
await br.close();
for (const [ort, daten] of fertig) writeFileSync(ort, daten);
