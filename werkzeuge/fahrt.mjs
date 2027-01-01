// Prüfbilder des Hauptmenüs, je Figur in ihrer Heimat-Arena: node werkzeuge/fahrt.mjs [figuren] [breitexhöhe] [ziel]
import { starteBrowser } from './browser.mjs';
const [fig = 'tilda,onno,adnaya,kai,sojina', groesse = '960x540', name = 'fahrt'] = process.argv.slice(2), [b, h] = groesse.split('x').map(Number);
const br = await starteBrowser(true), bilder = [];
for (const f of fig.split(',')) {
  const s = await (await br.newContext({ viewport: { width: b, height: h } })).newPage();
  s.on('pageerror', (e) => console.log(f, 'FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log(f, m.text().slice(0, 300)); });
  await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'], fassung: 2, qualitaet: 'hoch', sprache: 'de' })), f);
  await s.goto('http://localhost:5173/?pruefen'); await s.waitForFunction('window.pruefung', null, { timeout: 60000 });
  const heim = { tilda: 'dachgarten', onno: 'leuchtturm', adnaya: 'traummond', kai: 'traeger', sojina: 'burgruine' }[f];
  await s.waitForSelector('.titel.bereit', { timeout: 60000 });
  await s.waitForFunction((o) => window.pruefung.welt.schauplatz === o, heim, { timeout: 60000 });
  await s.waitForTimeout(1500);
  await s.evaluate(() => window.pruefung.lauf(90));
  bilder.push((await s.screenshot({ type: 'jpeg', quality: 88 })).toString('base64'));
  await s.context().close();
}
const sp = b > h ? 2 : 5, t = await (await br.newContext({ viewport: { width: Math.min(1920, sp * b), height: 100 } })).newPage();
await t.setContent(`<body style="margin:0;display:grid;gap:3px;grid-template-columns:repeat(${sp},1fr)">${bilder.map((x) => `<img style="width:100%" src="data:image/jpeg;base64,${x}">`).join('')}`);
await t.waitForTimeout(300); await t.screenshot({ path: `pruefbilder/${name}.jpg`, type: 'jpeg', quality: 88, fullPage: true }); await br.close();
