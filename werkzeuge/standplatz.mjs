// Sucht den schönsten Platz der Figur im Hauptmenü: ein Bogen je Arena. node werkzeuge/standplatz.mjs <figur> "<x,y,seite,hoch>;…"
import { starteBrowser } from './browser.mjs';
const [f, plaetze] = process.argv.slice(2), br = await starteBrowser(true), bilder = [];
const s = await (await br.newContext({ viewport: { width: 800, height: 400 } })).newPage();
await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'], fassung: 2, qualitaet: 'hoch', sprache: 'de' })), f);
await s.goto('http://localhost:5173/?pruefen'); await s.waitForSelector('.titel.bereit', { timeout: 60000 });
const heim = { tilda: 'dachgarten', onno: 'leuchtturm', adnaya: 'traummond', kai: 'traeger', sojina: 'burgruine' }[f];
await s.waitForFunction((o) => window.pruefung.welt.schauplatz === o, heim, { timeout: 60000 }); await s.waitForTimeout(1500);
for (const p of plaetze.split(';')) {
  await s.evaluate(([o, p]) => { const [x, y, seite, hoch] = p.split(',').map(Number); Object.assign(window.pruefung.orte[o], { x, y, seite, hoch }); window.pruefung.lauf(70); }, [heim, p]);
  bilder.push([p, (await s.screenshot({ type: 'jpeg', quality: 85 })).toString('base64')]);
}
const t = await (await br.newContext({ viewport: { width: 1800, height: 100 } })).newPage();
await t.setContent(`<body style="margin:0;display:grid;gap:3px;grid-template-columns:repeat(3,1fr);font:16px sans-serif">${bilder.map(([p, x]) => `<div>${p}<img style="width:100%;display:block" src="data:image/jpeg;base64,${x}"></div>`).join('')}`);
await t.waitForTimeout(300); await t.screenshot({ path: `pruefbilder/platz_${f}.jpg`, type: 'jpeg', quality: 85, fullPage: true }); await br.close();
