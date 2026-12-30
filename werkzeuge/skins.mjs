// Eigene Skins von vorn bis hinten: im Charaktereditor bauen, speichern, tragen, in der Sammlung wechseln, im Kampf ansehen.
// Aufruf: SEITE=http://localhost:5173/ node werkzeuge/skins.mjs [figur …]   ->   pruefbilder/skins_<figur>_….png
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', wen = process.argv.slice(2), figuren = wen.length ? wen : ['tilda', 'onno', 'adnaya', 'kai', 'sojina'], br = await starteBrowser();
let fehler = 0;
const pruefe = (ok, was) => { if (!ok) fehler++; console.log(ok ? 'gut   ' : 'FEHLER', was); };
for (const f of figuren) {
  const k = await br.newContext({ viewport: { width: 1280, height: 720 } }), s = await k.newPage();
  s.on('pageerror', (e) => pruefe(false, `${f}: ${e.message}`)); s.on('dialog', (d) => void d.accept());
  const bild = (n) => s.screenshot({ path: `pruefbilder/skins_${f}_${n}.png` });
  await s.goto(`${H}diashow.html?figur=${f}&bauen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1500);
  const baue = async (nr, name) => {
    await s.evaluate((nr) => { for (const id of ['haare', 'kopf', 'ober', 'unter', 'schuhe', 'waffe', 'ruecken', 'extra', 'farbe']) { const l = [...document.querySelectorAll(`details[data-id=${id}] .wahl button:not(.nuridee):not([data-grund])`)]; l[(nr * 3 + id.length) % l.length]?.click(); } }, nr);
    await s.fill('[data-feld=name]', name); await s.click('[data-skin=speichern]'); await s.waitForTimeout(900);
  };
  await baue(1, 'Erster'); await s.click('[data-oeffne=""]'); await baue(2, 'Zweiter');
  pruefe(await s.locator('.meine button').count() === 3, `${f}: zwei Skins gespeichert`);
  await s.click('[data-skin=tragen]'); await s.waitForTimeout(400); await bild('1_editor');
  const getragen = await s.evaluate((f) => JSON.parse(localStorage.getItem('crush-brawlers-einstellungen') ?? '{}').skin?.[f]?.code, f);
  pruefe(!!getragen, `${f}: trägt ${getragen}`);
  await s.evaluate((f) => { const e = JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')); e.figuren = [f, 'tilda']; localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify(e)); }, f);
  await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung, null, { timeout: 90000 });
  const steht = async (soll) => { for (let i = 0; i < 40; i++) { const da = await s.evaluate(() => { pruefung.lauf(1); return [...pruefung.welt.gebaut].filter(([, f]) => f.gruppe.visible).map(([n]) => n).join(); }); if (da.includes(soll)) return true; await s.waitForTimeout(300); } return false; };
  pruefe(await steht(getragen), `${f}: Skin steht auf dem Titelbild`);
  await s.evaluate(() => document.querySelector('.held button, button.held')?.click()); await s.waitForTimeout(900); await s.evaluate(() => pruefung.lauf(30)); await bild('2_sammlung');
  pruefe(await s.locator('.skinwahl .skin').count() >= 3, `${f}: Sammlung zeigt die Skins`);
  await s.evaluate(() => { pruefung.starte('computer'); pruefung.lauf(200); }).catch((e) => pruefe(false, `${f}: Kampf ${e.message}`)); await bild('3_kampf');
  await s.evaluate(() => pruefung.lauf(24, { x: 1000 })); await bild('4_rennt');
  await k.close();
}
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
