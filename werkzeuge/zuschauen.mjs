// „Nur Computer“ in vier Größen: Auswahl, Kampf, Tempo, Anzeige, Pause, Siegerbild: node werkzeuge/zuschauen.mjs [adresse] [de|en]
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/', sprache = process.argv[3] ?? 'de';
const br = await starteBrowser(true); let schlecht = 0; const klage = (...t) => { schlecht++; console.log(...t); };
for (const [b, h, finger] of [[1280, 720, false], [1920, 1080, false], [851, 393, true], [667, 375, true]]) {
  const s = await (await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger })).newPage(), n = `pruefbilder/schau_${b}`;
  s.on('pageerror', (e) => klage('FEHLER', e.message));
  await s.addInitScript((l) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, sprache: l })); }, sprache);
  await s.goto(`${adresse}?beobachten`); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); await s.waitForTimeout(2000);
  const sitzt = async (wo) => { const l = await s.evaluate(() => { const raus = [], k = [...document.querySelectorAll('.titel button, .rad')].filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => [e, e.getBoundingClientRect()]);
    for (const [e, r] of k) { const t = e.innerText?.trim() || e.ariaLabel || e.className; if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) raus.push(`${t}: außerhalb`); if (r.height < 40 || r.width < 40) raus.push(`${t}: ${Math.round(r.width)}x${Math.round(r.height)}`);
      if (!e.matches('.zurueckknopf') && e.scrollWidth > e.clientWidth + 1) raus.push(`${t}: Text abgeschnitten`);
      for (const [f, q] of k) if (e !== f && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) raus.push(`${t} liegt auf ${f.innerText || f.ariaLabel || f.className}`); } return raus; });
    if (l.length) klage(b, wo, l.join(' | ')); };
  await s.screenshot({ path: `${n}_1.png` }); await sitzt('Hauptmenü');
  await s.click('.hauptwahl .zuschauen'); await s.waitForTimeout(700); await sitzt('Auswahl');
  await s.click('.zahlknopf >> nth=1'); await s.click('.zahlknopf >> nth=1'); await s.click('.schauart'); await s.click('.schauplatz >> nth=2'); await s.click('.schauteam'); await s.click('.staerke .schwer'); await s.click('.crushes .kai');
  await s.waitForTimeout(500); await s.screenshot({ path: `${n}_2.png` }); await sitzt('sechs in Teams');
  const g = await s.evaluate(() => JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')).schau);
  if (g.zahl !== 6 || !g.teams || g.plaetze[2].figur !== 'kai' || g.plaetze[2].staerke !== 'schwer' || g.plaetze[2].team !== 1) klage('GEMERKT', JSON.stringify(g));
  await s.click('.kampflos'); await s.waitForTimeout(9000); await s.screenshot({ path: `${n}_3.png` });
  const netz = () => s.evaluate(() => window.netz()); let a = await netz(); if (a.modus !== 'zuschauen' || a.zahl !== 6) klage('KAMPF', JSON.stringify(a));
  if (finger) { await s.touchscreen.tap(b / 2, h / 2); await s.waitForTimeout(300); }
  const messe = async () => { const x = await netz(), t = Date.now(); await s.waitForTimeout(2000); return Math.round(((await netz()).schritt - x.schritt) * 1000 / (Date.now() - t)); };
  const normal = await messe(); await s.click('.schauleiste button >> nth=0'); const doppelt = await messe(); console.log(b, 'Schritte je Sekunde, 1× und 2×:', normal, doppelt);
  await s.click('.schauleiste button >> nth=1'); await s.mouse.move(b / 2, h / 2); await s.waitForTimeout(500); await s.screenshot({ path: `${n}_4.png` }); await s.click('.schauleiste button >> nth=1');
  await s.click('.rad'); await s.waitForTimeout(500); await s.screenshot({ path: `${n}_5.png` }); a = await netz(); await s.waitForTimeout(500); if ((await netz()).schritt !== a.schritt) klage('PAUSE hält nicht an');
  await s.keyboard.press('Escape'); await s.click('.schauleiste button >> nth=0');
  // Kurz vor Schluss: Allen außer dem ersten bleibt ein Leben und voller Schaden
  for (let i = 0; i < 90 && !(await s.isVisible('.geschafft .ende')); i++) { await s.evaluate(() => { for (let i = 0; i < 6; i++) { const f = window.figur(i); if (f.leben > 0) window.stelle(i, { leben: 1, prozent: Math.max(f.prozent, 190) }); } }); await s.waitForTimeout(1000); }
  if (!(await s.isVisible('.geschafft .ende'))) klage('KEIN ENDE'); await s.waitForTimeout(800); await s.screenshot({ path: `${n}_6.png` });
  await s.click('.ende .haupt'); await s.waitForTimeout(1500); a = await netz(); if (a.modus !== 'zuschauen' || a.schritt > 400) klage('NOCHMAL', JSON.stringify(a));
  await s.reload(); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); console.log(b, 'Spielen merkt sich:', await s.textContent('.spielen .was')); await s.context().close();
}
await br.close(); console.log(schlecht ? `${schlecht} Auffälligkeiten` : 'alles sitzt'); process.exit(schlecht ? 1 : 0);
