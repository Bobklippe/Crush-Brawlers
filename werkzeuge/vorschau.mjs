// Vorführung im Charaktereditor: Leuchtspur, Geschosse, Super und Schlageffekte mit dem echten Angriff.
// Aufruf: node werkzeuge/vorschau.mjs [figur …] [hoch] -> pruefbilder/vorschau_<figur>.png, je Abschnitt eine Zeile, die Zeit läuft nach rechts
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', a = process.argv.slice(2), hoch = a.includes('hoch'), wen = a.filter((x) => x !== 'hoch'), br = await starteBrowser();
let fehler = 0;
const pruefe = (ok, was) => { if (!ok) fehler++; console.log(ok ? 'gut   ' : 'FEHLER', was); };
for (const f of wen.length ? wen : ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
  const [b, h] = hoch ? [393, 800] : [1000, 620], s = await (await br.newContext({ viewport: { width: b, height: h } })).newPage(), bilder = [];
  s.on('pageerror', (e) => pruefe(false, `${f}: ${e.message}`)); s.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pruefe(false, `${f}: ${m.text().slice(0, 300)}`); });
  await s.goto(`${H}diashow.html?figur=${f}&bauen&pruefen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(800);
  // Mehrere Accessoires zugleich, danach muss die Vorführung sie auch zeigen
  if (await s.locator('[data-idee=extra]:not(.nuridee)').count() > 2) {
    await s.evaluate(() => { document.querySelector('details[data-id=extra]').open = true; for (const n of [0, 2, 3]) document.querySelector(`[data-idee=extra][data-nr="${n}"]`).click(); });
    pruefe(await s.locator('[data-idee=extra][aria-pressed=true]').count() === 3, `${f}: drei Accessoires zugleich`);
    await s.evaluate(() => document.querySelector('[data-idee=extra][data-nr="2"]').click());
    pruefe(await s.evaluate(() => window.diashow.alle[0].netze.filter((n) => n.visible && /^Extra_[I-M]/.test(n.name)).length) === 2, `${f}: nochmal antippen nimmt eines ab`);
  }
  for (const [id, nr, warte] of [['spur', 1, 170], ['wurf', 1, 170], ['strahl', 0, 480], ['strahl', '', 480], ['strahl', 3, 480]]) {
    const ab = Date.now();
    await s.evaluate((id) => { document.querySelector(`details[data-id=${id}]`).open = true; }, id);
    await s.waitForSelector('.vorfuehrt', { timeout: 60000 }).catch(() => pruefe(false, `${f}: ${id} erscheint nicht`));
    if (id === 'spur') console.log(f, 'Bühne da nach', Date.now() - ab, 'ms');
    await s.evaluate(([id, nr]) => document.querySelector(nr === '' ? `[data-grund=${id}]` : `[data-idee=${id}][data-nr="${nr}"]`).click(), [id, nr]);
    for (let i = 0; i < 6; i++) { await s.waitForTimeout(warte); bilder.push((await s.screenshot({ type: 'jpeg', quality: 80 })).toString('base64')); }
  }
  await s.click('.bewegung'); pruefe(await s.getAttribute('.bewegung', 'aria-pressed') === 'false', `${f}: Dauerschleife aus`);
  await s.evaluate(() => { document.querySelector('details[data-id=ober]').open = true; }); await s.waitForTimeout(200);
  pruefe(!(await s.locator('.vorfuehrt').count()), `${f}: beim Oberteil wieder die ruhende Figur`);
  const p = await br.newPage(); await p.setViewportSize({ width: 1900, height: 100 });
  await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(6,1fr);gap:3px;background:#fff">${bilder.map((d) => `<img style="width:100%" src="data:image/jpeg;base64,${d}">`).join('')}`); await p.waitForTimeout(400);
  await p.screenshot({ path: `pruefbilder/vorschau_${f}${hoch ? '_hoch' : ''}.png`, fullPage: true }); await s.context().close(); await p.close();
}
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
