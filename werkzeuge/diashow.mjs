// Bedient den Charaktereditor und macht Bilder. Aufruf: node werkzeuge/diashow.mjs <adresse> [sojina|kai|adnaya|onno|tilda] [pc|quer|hoch]
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const FORMATE = { pc: [1600, 900, false], quer: [844, 390, true], hoch: [390, 844, true] };
const figur = process.argv[3] ?? 'adnaya';
const SOLL = { sojina: { b: 'Kriegerin', teile: ['Krone', 'Farbe'], antwort: 'Sojina: Gesicht A, Schmuck A, Haare A, Oberteil A, Unterteil A, Schwert A, Stiefel A, Farbe C' }, kai: { b: 'Nachtfalke', teile: ['Helm', 'Farbe'], antwort: 'Beepbob: Helm A, Oberteil K, Unterteil K, Stiefel K, Flügel K, Kanone K, Schwert K, Farbe C' }, onno: { b: 'Sturmerprobt', antwort: 'Onno: Gesicht A, Bart A, Haare C, Mütze A, Oberteil A, Unterteil A, Schuhe A, Waffe A, Farbe A' }, adnaya: { b: 'Frech', antwort: 'Adnaya: Gesicht A, Haare C, Mütze A, Oberteil A, Unterteil A, Schuhe A, Spielzeug A, Farbe A' }, tilda: { b: 'Frech', antwort: 'Tilda: Gesicht A, Haare C, Mütze A, Oberteil A, Unterteil A, Schuhe A, Werkzeug A, Farbe A' } }[figur];
const br = await starteBrowser(true);
const pruefe = (ok, was) => console.log(ok ? 'ok    ' : 'FEHLER', was);
await Promise.all((process.argv[4] ? [process.argv[4]] : Object.keys(FORMATE)).map(async (art) => {
  const [b, h, handy] = FORMATE[art];
  const k = await br.newContext({ viewport: { width: b, height: h }, hasTouch: handy, isMobile: handy, deviceScaleFactor: handy ? 2 : 1, permissions: ['clipboard-read', 'clipboard-write'] });
  const s = await k.newPage(); const fehler = [];
  s.on('pageerror', (e) => fehler.push(e.message)); s.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await s.goto(`${adresse}diashow.html?pruefen&figur=${figur}`); await s.waitForSelector('.bereit', { timeout: 40000 });
  const foto = async (n) => { await s.waitForTimeout(900); await s.screenshot({ path: `pruefbilder/dia_${figur}_${art}_${n}.png` }); };
  const winkel = (w) => s.evaluate((x) => { window.diashow.winkel = x; }, w);
  /** Alle Knöpfe ganz im Bild und nicht von anderen verdeckt. */
  const imBild = async (wo) => {
    const raus = await s.evaluate(() => [...document.querySelectorAll('button, .figuren a')].filter((e) => e.offsetParent && !e.closest('dialog') && !e.matches('.feld'))
      // Was in der Auswahl gerade weggescrollt oder eingeklappt ist, zählt nicht
      .filter((e) => { const f = e.closest('.fach')?.getBoundingClientRect(), r = e.getBoundingClientRect(); return !f || (!e.closest('.zu') && r.top >= f.top && r.bottom <= f.bottom); }).filter((e) => {
      const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || !(t && (e.contains(t) || t.contains(e)));
    }).map((e) => e.textContent));
    pruefe(!raus.length, `${art}: ${wo}: alle Knöpfe frei im Bild ${raus}`);
  };
  await winkel(0.45); await foto('0_start'); await winkel(-0.75); await foto('0_links');
  await s.click('nav [data-seite=alle]'); await winkel(0.45); await foto('1_alle');
  await s.click('.feld[data-seite=B]'); await winkel(0.6); await foto('2_b');
  pruefe(await s.locator('.karte h2').innerText() === SOLL.b, `${art}: Kopf antippen zeigt B groß`);
  await s.click('[data-tu=weiter]'); await s.click('[data-tu=nah]'); await foto('3_c_ganz'); if (figur === 'sojina') await s.click('[data-zug=wirbel]'); else if (figur === 'kai') await s.click('[data-zug=flug]'); else await s.click('[data-tu=wind]'); await s.waitForTimeout(170); await s.screenshot({ path: `pruefbilder/dia_${figur}_${art}_3_wind.png` });
  await s.click('[data-tu=nah]'); await s.click('nav [data-seite=mischen]');
  const [erst, letzt] = SOLL.teile ?? ['Gesicht', 'Haare']; await s.click(figur === 'sojina' ? '[data-teil=Gesicht][data-wert=A]' : `[data-teil=${erst}][data-wert=A]`); if (figur === 'sojina') for (const t of ['Haare', 'Oberteil', 'Unterteil', 'Schwert', 'Stiefel', erst]) await s.click(`[data-teil=${t}][data-wert=A]`); if (figur === 'onno') await s.click('[data-teil=Bart][data-wert=A]'); await s.click(`[data-teil=${letzt}][data-wert=C]`); await winkel(-0.7); await foto('4_mischen'); await imBild('Mischen');
  const davor = await s.evaluate(() => window.diashow.winkel);
  await s.mouse.move(b * .35, h * .4); await s.mouse.down(); await s.mouse.move(b * .35 + 60, h * .4, { steps: 4 }); await s.mouse.up();
  pruefe(await s.evaluate(() => window.diashow.winkel) > davor + .3, `${art}: Ziehen dreht`);
  // Übernehmen ersetzt nur die eigene Zeile, eigene Wünsche bleiben stehen
  const text = () => s.inputValue('#wunsch');
  await s.fill('#wunsch', ''); await s.click('[data-tu=uebernehmen]');
  pruefe((await text()).trim() === SOLL.antwort, `${art}: Übernehmen schreibt ${JSON.stringify(await text())}`);
  await s.locator('#wunsch').pressSequentially('Haare a b c dunkler');
  await s.click(`[data-teil=${letzt}][data-wert=B]`); await s.click('[data-tu=uebernehmen]');
  pruefe(await text() === `${SOLL.antwort.replace(/(Haare|Farbe) C/, '$1 B')}\nHaare a b c dunkler`, `${art}: nochmal übernehmen behält die Wünsche ${JSON.stringify(await text())}`);
  // Der Griff: Antippen klappt ein und aus, Ziehen geht stufenlos, der Zoom bleibt
  await s.mouse.move(b * .3, h * .35); await s.mouse.wheel(0, -500);
  const platz = () => s.evaluate(() => { const t = document.querySelector('.tafel').getBoundingClientRect(); return matchMedia('(max-height: 480px)').matches ? t.width : t.height; });
  const lupe = () => s.evaluate(() => window.diashow.felder?.[0]?.h ?? 0);
  const g = async () => { const r = await s.locator('.griff svg').boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  const gross = await platz(), zoom = await lupe();
  let [gx, gy] = await g(); await s.mouse.click(gx, gy); const klein = await platz(); await foto('5_zu'); await imBild('Eingeklappt');
  [gx, gy] = await g(); await s.mouse.click(gx, gy); const wieder = await platz();
  pruefe(klein < 40 && Math.abs(wieder - gross) < 2, `${art}: Griff klappt ein und aus (${gross.toFixed()}, ${klein.toFixed()}, ${wieder.toFixed()})`);
  [gx, gy] = await g(); const zieh = 90; await s.mouse.move(gx, gy); await s.mouse.down(); await s.mouse.move(gx + (art === 'quer' ? zieh : 0), gy + (art === 'quer' ? 0 : zieh), { steps: 6 }); await s.mouse.up();
  pruefe(Math.abs(gross - await platz() - zieh) < 8, `${art}: Griff folgt dem Finger (${gross.toFixed()} auf ${(await platz()).toFixed()})`);
  console.log('      Feldhöhe vor und nach dem Ziehen', zoom, await lupe());
  await foto('5_kleiner');
  pruefe(await s.evaluate(() => { const f = document.querySelector('.fach'); f.scrollTop = 9999; return f.scrollTop > 20; }), `${art}: Auswahl scrollt, wenn nicht alles passt`);
  [gx, gy] = await g(); await s.mouse.click(gx, gy); await s.mouse.click(...await g());
  // Abschicken fragt nach, ohne Anmeldung kommt ein klarer Hinweis
  await s.locator('[data-tu=abschicken]').scrollIntoViewIfNeeded(); await s.click('[data-tu=abschicken]');
  pruefe((await s.innerText('.brief')) === await text(), `${art}: Rückfrage zeigt den ganzen Text`); await foto('6_abschicken');
  await s.click('[data-tu=kopieren]'); await s.waitForFunction(() => document.querySelector('[data-tu=kopieren]').textContent === 'Kopiert!');
  pruefe((await s.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, '') === await text(), `${art}: Text kopiert`);
  await s.click('[data-tu=senden]'); await s.waitForFunction(() => !document.querySelector('.hinweis').textContent.startsWith('Wird'));
  pruefe(/angemeldet/.test(await s.innerText('.hinweis')), `${art}: ohne Anmeldung: ${await s.innerText('.hinweis')}`);
  await s.click('[data-tu=zu]'); await s.click('nav [data-seite="A"]'); await s.click('[data-tu=licht]'); await winkel(0.35); await foto('6_a_tag'); if (figur !== 'kai' && figur !== 'sojina') { await s.click('nav [data-seite="0"]'); await foto('7_jetzt'); }
  await imBild('Einzelbild');
  pruefe(!fehler.length, `${art}: keine Fehlermeldungen ${fehler.slice(0, 2)}`);
}));
await br.close();
