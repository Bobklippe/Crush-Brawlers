// Skin-Editor: tippt jeden gebauten Vorschlag an und macht je Figur einen Bogen. Aufruf: SEITE=http://localhost:5173/ node werkzeuge/anprobe.mjs [figur …]
// Bilder: pruefbilder/anprobe_<figur>.png. Prüft, dass sich die Figur bei jedem gebauten Vorschlag wirklich ändert.
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', wer = process.argv.slice(2), br = await starteBrowser(); let schlecht = 0;
for (const f of wer.length ? wer : ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
  const s = await (await br.newContext({ viewport: { width: 1000, height: 470 }, deviceScaleFactor: 1.5 })).newPage(), bilder = [];
  s.on('pageerror', (e) => { schlecht++; console.log('FEHLER', f, e.message); });
  await s.goto(`${H}diashow.html?figur=${f}&pruefen&bauen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1200);
  const an = () => s.evaluate(() => window.diashow.alle[0].netze.filter((n) => n.visible).map((n) => n.name).join() + (window.diashow.alle[0].netze.map((n) => n.userData.farbe ?? 'A').join('')) + window.diashow.alle[0].plaetze.map((q) => q.getHexString()).join(''));
  const vorher = await an(), knoepfe = await s.$$eval('[data-idee]:not(.nuridee), [data-fertig]', (l) => l.map((k) => ({ art: k.dataset.idee ? 'idee' : 'fertig', id: k.dataset.idee ?? k.dataset.fertig, nr: k.dataset.nr, text: k.textContent || `${k.dataset.idee ?? k.dataset.fertig} ${k.dataset.nr}` })));
  for (const k of knoepfe) {
    if (k.art === 'fertig' && !process.env.ALLES) continue;
    const wahl = `[data-${k.art}="${k.id}"][data-nr="${k.nr}"]`;
    await s.$eval(`details[data-id=${k.id}]`, (e) => { e.open = true; }); await s.waitForTimeout(150);
    await s.$eval(wahl, (e) => e.click()); await s.waitForTimeout(350);
    // Spur und Geschoss sind kein Netz am Körper, dafür gibt es vorschau.mjs. Gedrückt sein müssen sie trotzdem
    if ((await s.getAttribute(wahl, 'aria-pressed')) !== 'true') { schlecht++; console.log('FEHLER', f, k.text, 'ist nicht markiert'); }
    if (!['super', 'spur', 'wurf', 'strahl', 'treffer'].includes(k.id) && (await an()) === vorher && !/schon im Spiel/.test(await s.textContent(`details[data-id=${k.id}] .nochnicht`))) { schlecht++; console.log('FEHLER', f, k.text, 'ändert nichts'); }
    await s.addStyleTag({ content: '.fuss, header { opacity: 0 }' });
    bilder.push([k.text, (await s.screenshot({ type: 'jpeg', clip: { x: 0, y: 60, width: 520, height: 410 } })).toString('base64')]);
    await s.$eval(wahl, (e) => e.click()); await s.waitForTimeout(80);
    if ((await an()) !== vorher) { schlecht++; console.log('FEHLER', f, k.text, 'geht nicht wieder ab'); }
  }
  const b = await br.newPage(); await b.setViewportSize({ width: 1500, height: 900 });
  await b.setContent(`<body style="margin:0;background:#222;color:#fff;font:15px sans-serif;display:grid;grid-template-columns:repeat(6,1fr);gap:4px">${bilder.map(([t, d]) => `<div><img style="width:100%" src="data:image/jpeg;base64,${d}"><br>${t}</div>`).join('')}`); await b.waitForTimeout(400);
  await b.screenshot({ path: `pruefbilder/anprobe_${f}.png`, fullPage: true }); await b.close(); await s.close(); console.log(f, bilder.length, 'Vorschläge angetippt');
}
await br.close(); console.log(schlecht ? `${schlecht} Fehler` : 'alles gut'); process.exit(schlecht ? 1 : 0);
