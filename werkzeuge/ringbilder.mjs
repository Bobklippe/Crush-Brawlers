// Beispielbilder fürs Aufklappmenü „Ring“ aus dem laufenden Spiel, dazu große Prüfbilder. node werkzeuge/ringbilder.mjs <adresse> [1,2,…] [pruefen]
import { mkdirSync, writeFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const [, , H, welche = '1,2,3,4,5,6,7,8,9,10', nur] = process.argv, br = await starteBrowser(true); mkdirSync('public/ringe', { recursive: true });
const s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('K', m.text().slice(0, 900)); });
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'adnaya'], fassung: 2, qualitaet: 'hoch', sprache: 'de', arena: 'dachgarten' })));
await s.goto(`${H}?pruefen&beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 120000 }); await s.waitForTimeout(6000);
await s.addStyleTag({ content: '.kampf, .kampf * , .gamepad { visibility: hidden !important; } .ruf { display: none !important; }' });
for (const a of welche.split(',').map(Number)) {
  // Zu sechst: links verteilt, dann im Gedränge. Alle tragen dieselbe Art, nur so sieht man jede Farbe
  await s.evaluate((a) => { gruppe(6, undefined, [a, a, a, a, a, a]); pruefung.welt.fest = null; pruefung.lauf(260, {}, false); pruefung.zustand().kaempfer.forEach((q, n) => { q.x = [0, -1300, 1100, -2700, 2300, 3400][n]; }); pruefung.lauf(70); }, a);
  await s.screenshot({ path: `pruefbilder/ring_${a}_6.png` });
  await s.evaluate(() => { const p = pruefung, w = p.welt, V = w.figuren[0].gruppe.position.constructor, k = p.zustand().kaempfer; k.forEach((q, n) => { q.x = [-900, 2900, 500, 4100, 3500, 5200][n]; }); w.fest = { auge: new V(-0.15, 1.05, 5.2), ziel: new V(-0.15, 0.62, 0) }; p.lauf(200); });
  await s.screenshot({ path: `pruefbilder/ring_${a}_nah.png` });
  if (nur) continue;
  // Klein: nur Füße, Ring und Licht
  await s.evaluate(() => { const w = pruefung.welt, V = w.figuren[0].gruppe.position.constructor; w.fest = { auge: new V(-0.9, 0.75, 3.1), ziel: new V(-0.9, 0.30, 0) }; pruefung.lauf(3); });
  const p = await s.screenshot({ clip: { x: 275, y: 205, width: 730, height: 353 } });
  const b = await s.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 240; c.height = 116; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 240, 116); return c.toDataURL('image/webp', 0.82).split(',')[1]; }, `data:image/png;base64,${p.toString('base64')}`);
  writeFileSync(`public/ringe/${a}.webp`, Buffer.from(b, 'base64')); console.log(a, Buffer.from(b, 'base64').length);
}
await br.close();
