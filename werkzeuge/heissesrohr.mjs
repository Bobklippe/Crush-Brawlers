// Beepbobs Kanone glüht und dampft: Bilder nach 1, 3 und 5 Schüssen und nach dem Super, je beim Glühen und beim Dampfen. Aufruf: node werkzeuge/heissesrohr.mjs -> pruefbilder/heissesrohr.png
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 560, height: 420 } })).newPage(), bilder = [];
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 400)); });
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['kai', 'tilda'], fassung: 2 })));
await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung?.welt?.figuren?.[0], null, { timeout: 90000 });
const lauf = (n, tasten = 0) => s.evaluate(([n, tasten]) => {
  const p = window.pruefung;
  // Schritt für Schritt, sonst fehlen Teilchen und Glut
  for (let i = 0; i < n; i++) p.lauf(1, { x: 0, y: 0, tasten: i ? 0 : tasten });
  const f = p.welt.figuren[0], m = f.gruppe.position.clone(); m.y += 1.35; m.x += 0.6; p.welt.fest = { auge: m.clone().add({ x: 0.6, y: 0.3, z: 6.2 }), ziel: m }; p.lauf(1, { x: 0, y: 0, tasten: 0 });
  return f.material.uniforms.uGlut.value.toFixed(2);
}, [n, tasten]);
const neu = () => s.evaluate(() => { const p = window.pruefung; p.starte('ueben'); document.querySelector('.titel')?.remove(); document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.opacity = 0; }); p.lauf(200); const z = p.zustand().kaempfer; Object.assign(z[0], { x: -1500, blick: 1, super: 1000 }); Object.assign(z[1], { x: 8000 }); });
const bild = async (n, g) => { console.log(n, 'Glut', g); bilder.push((await s.screenshot({ type: 'jpeg', quality: 88 })).toString('base64')); };
for (const schuesse of [1, 3, 5]) {
  await neu(); let g = 0;
  for (let i = 0; i < schuesse; i++) g = await lauf(i === schuesse - 1 ? 36 : 40, 4);
  await bild(`${schuesse} Schüsse`, g); await bild(`${schuesse} danach`, await lauf(45));
}
await neu(); await lauf(75, 12); await bild('Super Mitte', await lauf(1)); await lauf(70); await bild('Super aus', await lauf(12)); await bild('Super danach', await lauf(40)); await bild('kühlt ab', await lauf(110));
const b = await br.newPage(); await b.setViewportSize({ width: 1700, height: 700 });
await b.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:2px;background:#fff">${bilder.map((d) => `<img style="width:100%;display:block" src="data:image/jpeg;base64,${d}">`).join('')}`); await b.waitForTimeout(300);
await b.screenshot({ path: 'pruefbilder/heissesrohr.png', fullPage: true }); await br.close();
