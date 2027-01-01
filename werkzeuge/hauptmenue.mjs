// Hauptmenü und Auswahl vor dem Kampf in vier Bildschirmgrößen, dazu Prüfung auf Überstand: node werkzeuge/hauptmenue.mjs [adresse] [de|en] [figurenzahl zum Ausprobieren]
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/', sprache = process.argv[3] ?? 'de', viele = Number(process.argv[4] ?? 0);
const br = await starteBrowser(true); let schlecht = 0;
for (const [b, h, finger] of [[1280, 720, false], [1920, 1080, false], [851, 393, true], [667, 375, true]]) {
  const s = await (await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger })).newPage(), n = `pruefbilder/haupt_${b}${viele ? '_viele' : ''}`;
  s.on('pageerror', (e) => { schlecht++; console.log('FEHLER', e.message); });
  await s.addInitScript((l) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, sprache: l })); }, sprache);
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); await s.waitForTimeout(2500);
  const sitzt = async (wo) => { const l = await s.evaluate(() => { const k = [...document.querySelectorAll('.titel button, .rad')].filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => [e, e.getBoundingClientRect()]), raus = [];
    for (const [e, r] of k) { const t = e.innerText?.trim() || e.className; if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) raus.push(`${t}: außerhalb`); if (r.height < 40 || r.width < 40) raus.push(`${t}: ${Math.round(r.width)}x${Math.round(r.height)}`);
      if (!e.matches('.zurueckknopf')) for (const x of [e, ...e.querySelectorAll('span,b')]) if (x.scrollWidth > x.clientWidth + 1 && x.clientWidth) raus.push(`${t}: Text abgeschnitten`);
      for (const [f, q] of k) if (e !== f && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) raus.push(`${t} liegt auf ${f.innerText || f.className}`); } return raus; });
    if (l.length) { schlecht++; console.log(b, wo, l.join(' | ')); } };
  await s.screenshot({ path: `${n}_1.png` }); await sitzt('Hauptmenü');
  await s.click('.spielen'); await s.waitForTimeout(700);
  if (viele) await s.evaluate((z) => { const c = document.querySelector('.crushes'), k = [...c.children]; for (let i = k.length; i < z; i++) c.append(k[i % k.length].cloneNode(true)); c.style.setProperty('--n', Math.ceil(z / 2)); c.classList.add('zweireihig'); }, viele);
  await s.screenshot({ path: `${n}_2.png` }); await sitzt('Gegen den Computer');
  if (viele) { await s.context().close(); continue; }
  await s.click('.platzwahl.t2'); await s.click('.crushes .kai'); await s.click('.ort.burgruine'); await s.waitForTimeout(700); await s.screenshot({ path: `${n}_3.png` }); await sitzt('Gegner gewählt');
  await s.click('.zurueckknopf'); await s.click('.hauptwahl .ueben'); await s.waitForTimeout(500); await s.screenshot({ path: `${n}_4.png` }); await sitzt('Frei üben');
  await s.click('.kampflos'); await s.waitForTimeout(3000); const r = await s.evaluate(() => JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')));
  if (r.zuletzt !== 'ueben' || r.figuren[1] !== 'kai' || r.arena !== 'burgruine') { schlecht++; console.log('GEMERKT', JSON.stringify(r)); }
  await s.reload(); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); const was = await s.textContent('.spielen .was'); console.log(b, 'Spielen merkt sich:', was); await s.click('.rad'); await s.waitForTimeout(400); await s.screenshot({ path: `${n}_5.png` });
  await s.click('.menue .verlassen'); await s.waitForTimeout(400); if (!(await s.isVisible('.abschied'))) { schlecht++; console.log('VERLASSEN fehlt'); } await s.context().close();
}
await br.close(); console.log(schlecht ? `${schlecht} Auffälligkeiten` : 'alles sitzt'); process.exit(schlecht ? 1 : 0);
