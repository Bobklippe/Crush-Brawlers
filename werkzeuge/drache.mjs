// Bilder von Drache und Adler über der Burgruine. Aufruf: node werkzeuge/drache.mjs [adresse] [stufe] [Szenen, mit Komma] [Uhrzeit]
import { starteBrowser } from './browser.mjs';

const [adresse = 'http://localhost:5173/', stufe = 'hoch', nur = 'frontal,zurueck,links,kreis,tief,kampf', uhr = '1150'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 1500)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'burgruine' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, true); });
await s.waitForTimeout(2500);
for (const was of nur.split(',')) {
  const dauer = await s.evaluate(([w, u]) => { const p = window.pruefung, z = p.zustand(); Object.assign(z, { windAn: 1, uhr: u, spuk: 0 }); p.welt.zeigeDrachen(w); return p.welt.drachen.dauer; }, [was, +uhr]);
  let t = 0;
  for (const [i, u] of (was === 'kampf' ? [0.12, 0.2, 0.27, 0.33, 0.45, 0.55, 0.68, 0.8] : [0.2, 0.4, 0.52, 0.6, 0.68, 0.75, 0.82, 0.9]).entries()) {
    const n = Math.round((u * dauer - t) * 48); t += n / 48;
    await s.evaluate(([n, u]) => { const p = window.pruefung, z = p.zustand(); z.uhr = u; z.kaempfer.forEach((k, i) => Object.assign(k, { x: i ? 3600 : -3600, leben: 3, prozent: 0 })); p.lauf(n, {}, true); }, [n, +uhr]);
    await s.waitForTimeout(120);
    await s.screenshot({ path: `pruefbilder/drache_${was}_${i}.png` });
  }
}
await br.close();
