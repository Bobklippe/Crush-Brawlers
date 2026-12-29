// Das Einhorn der Burgruine über 14 Sekunden: grast es, sieht man es? Aufruf: node werkzeuge/einhorn.mjs [adresse]
import { starteBrowser } from './browser.mjs';
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 600)); });
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'onno'], fassung: 2, qualitaet: 'hoch', sprache: 'de', arena: 'burgruine' })));
await s.goto(`${process.argv[2] ?? 'http://localhost:5173/'}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); }); await s.waitForTimeout(2500);
for (let i = 0; i < 8; i++) {
  await s.evaluate(() => { const p = window.pruefung, z = p.zustand(); Object.assign(z, { windAn: 1, uhr: 900, spuk: 0 }); [[-7800, 50], [-6200, 50]].forEach(([x, y], j) => Object.assign(z.kaempfer[j], { x, y, vx: 0, vy: 0, boden: -1, lage: 5, leben: 3, prozent: 0 })); p.lauf(84, {}, true); });
  await s.waitForTimeout(150); await s.screenshot({ path: `pruefbilder/einhorn_${i}.png`, ...(i ? { clip: { x: 0, y: 200, width: 640, height: 520 } } : {}) });
}
await br.close();
