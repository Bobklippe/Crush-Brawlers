// Prüft in jedem Menü: Ist der Zurück-Knopf da, an derselben Stelle, und führt er zurück? Macht dazu Bilder.
import { starteBrowser } from './browser.mjs';
const br = await starteBrowser(true); const bilder = []; let schlecht = 0;
for (const [b, h, finger] of [[1280, 720, false], [851, 393, true], [667, 375, true]]) {
  const s = await (await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger })).newPage();
  s.on('pageerror', (e) => { schlecht++; console.log('FEHLER', e.message); });
  await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'onno'], fassung: 2, qualitaet: 'niedrig', sprache: 'de' })));
  await s.goto('http://localhost:5173/?pruefen'); await s.waitForFunction('window.pruefung', null, { timeout: 60000 });
  await s.mouse.click(b / 2, h / 2); await s.waitForTimeout(1500);
  for (let i = 0; i < 40 && !(await s.evaluate(() => document.querySelector('.titel').classList.contains('bereit'))); i++) { await s.mouse.click(b / 2, h / 2); await s.waitForTimeout(500); }
  await s.waitForTimeout(1500); await s.evaluate(() => window.pruefung.lauf(30));
  const foto = async () => bilder.push((await s.screenshot({ type: 'jpeg', quality: 85 })).toString('base64'));
  const klick = (q) => s.evaluate((q) => document.querySelector(q).click(), q);
  await foto(); let platz = '';
  const pruefe = async (name, auf, tief = 1) => {
    for (const q of auf) { await klick(q); await s.waitForTimeout(500); }
    await foto();
    for (let i = 0; i < tief; i++) {
      const k = await s.evaluate(() => { const l = [...document.querySelectorAll('.zurueckknopf')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).visibility === 'visible' && e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); }); if (l.length !== 1) return `${l.length} Knöpfe`; const r = l[0].getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(); });
      platz ||= k; if (k !== platz) { schlecht++; console.log('ANDERS', b, name, k, platz); }
      const [x, y] = k.split(',').map(Number); if (y >= 0) await s.mouse.click(x + 20, y + 20); await s.waitForTimeout(350);
    }
    const heim = await s.evaluate(() => !document.querySelector('dialog[open]') && !/waehlt|besetzt|imRaum|sammelt/.test(document.querySelector('.titel').className));
    if (!heim) { schlecht++; console.log('NICHT ZURÜCK', b, name, await s.evaluate(() => document.querySelector('.titel').className)); }
  };
  await pruefe('Stärke', ['.hauptwahl .computer']);
  await pruefe('Figuren', ['.hauptwahl .computer', '.staerke .mittel'], 2);
  await pruefe('Sammlung', ['.sammlungsknopf']);
  await pruefe('Einstellungen', ['.rad']);
  await pruefe('Rangliste', ['.rangknopf']);
  await pruefe('Clan', ['.clanknopf']);
  await pruefe('Verlassen', ['.hauptwahl .verlassen']);
  await pruefe('Lobby', ['.hauptwahl .online']);
  console.log(b, h, 'Knopf bei', platz); await s.context().close();
}
const t = await (await br.newContext({ viewport: { width: 1920, height: 100 } })).newPage();
await t.setContent(`<body style="margin:0;display:grid;gap:4px;background:#000;grid-template-columns:repeat(3,1fr)">${bilder.map((x) => `<img style="width:100%" src="data:image/jpeg;base64,${x}">`).join('')}`);
await t.waitForTimeout(300); await t.screenshot({ path: 'pruefbilder/zurueck.jpg', type: 'jpeg', quality: 85, fullPage: true }); await br.close();
console.log(schlecht ? `${schlecht} Fehler` : 'alles gut');
