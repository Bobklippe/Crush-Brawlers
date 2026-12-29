// Bedient die Dia-Show und macht Bilder. Aufruf: node werkzeuge/diashow.mjs <adresse> [sojina|kai|adnaya|onno|tilda] [pc|quer|hoch]
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const FORMATE = { pc: [1600, 900, false], quer: [844, 390, true], hoch: [390, 844, true] };
const figur = process.argv[3] ?? 'adnaya';
const SOLL = { sojina: { b: 'Kriegerin', teile: ['Krone', 'Farbe'], antwort: 'Sojina: Gesicht A, Schmuck A, Haare A, Kleidung A, Schwert A, Stiefel A, Farbe C' }, kai: { b: 'Nachtfalke', teile: ['Helm', 'Farbe'], antwort: 'Beepbop: Helm A, Anzug A, Flügel A, Kanone A, Schwert A, Farbe C' }, onno: { b: 'Sturmerprobt', antwort: 'Onnos Kopf: Gesicht A, Bart A, Haare C' }, adnaya: { b: 'Frech', antwort: 'Adnayas Kopf: Gesicht A, Haare C' }, tilda: { b: 'Frech', antwort: 'Tildas Kopf: Gesicht A, Haare C' } }[figur];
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
    const raus = await s.evaluate(() => [...document.querySelectorAll('button, .figuren a')].filter((e) => e.offsetParent && !e.closest('dialog') && !e.matches('.feld')).filter((e) => {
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
  const [erst, letzt] = SOLL.teile ?? ['Gesicht', 'Haare']; await s.click(`[data-teil=${erst}][data-wert=A]`); if (figur === 'onno') await s.click('[data-teil=Bart][data-wert=A]'); await s.click(`[data-teil=${letzt}][data-wert=C]`); await winkel(-0.7); await foto('4_mischen'); await imBild('Mischen');
  const davor = await s.evaluate(() => window.diashow.winkel);
  await s.mouse.move(b * .35, h * .4); await s.mouse.down(); await s.mouse.move(b * .35 + 60, h * .4, { steps: 4 }); await s.mouse.up();
  pruefe(await s.evaluate(() => window.diashow.winkel) > davor + .3, `${art}: Ziehen dreht`);
  await s.click('[data-tu=fertig]'); await s.fill('#wunsch', 'Haare etwas dunkler'); await s.click('[data-tu=kopieren]');
  await s.waitForFunction(() => document.querySelector('[data-tu=kopieren]').textContent === 'Kopiert!');
  const text = await s.evaluate(() => navigator.clipboard.readText()).catch(() => '(Zwischenablage gesperrt)');
  pruefe(text.replace(/\r/g, '') === `${SOLL.antwort}\nMöglichkeit X: Haare etwas dunkler`, `${art}: Antwort kopiert: ${JSON.stringify(text)}`);
  await foto('5_antwort');
  await s.click('[data-tu=zu]'); await s.click('nav [data-seite="A"]'); await s.click('[data-tu=licht]'); await winkel(0.35); await foto('6_a_tag'); if (figur !== 'kai' && figur !== 'sojina') { await s.click('nav [data-seite="0"]'); await foto('7_jetzt'); }
  await imBild('Einzelbild');
  pruefe(!fehler.length, `${art}: keine Fehlermeldungen ${fehler.slice(0, 2)}`);
}));
await br.close();
