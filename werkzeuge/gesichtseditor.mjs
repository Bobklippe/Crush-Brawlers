// Prüft den Gesichtseditor hochkant, quer und am PC: Knöpfe erreichbar, Teil öffnen und antippen, Vorschlag, Regler, Rückgängig, Speichern, Haare, Hüte, Wunsch.
// Aufruf: node werkzeuge/gesichtseditor.mjs [figur=tilda] auf der gebauten Fassung (SEITE, sonst http://localhost:4333/). Bilder: pruefbilder/gesichtbank_*.png
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:4333/', figur = process.argv[2] ?? 'tilda', br = await starteBrowser(true);
let fehler = 0;
const pruefe = (n, ok, m = '') => { if (!ok) fehler++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); };
const versteckt = (s) => s.evaluate(() => [...document.querySelectorAll('button, select, input, textarea')].flatMap((k) => {
  if (!k.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return [];
  const q = k.getBoundingClientRect(), f = k.closest('.fach')?.getBoundingClientRect(), name = (k.textContent || k.getAttribute('aria-label') || k.id).trim().slice(0, 24);
  if (!q.width || (f && (q.top < f.top || q.bottom > f.bottom))) return [];
  if (q.left < -1 || q.right > innerWidth + 1 || q.top < -1 || q.bottom > innerHeight + 1) return [`${name} ragt hinaus`];
  const o = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
  return o && !k.contains(o) && !o.closest('.mikro') ? [`${name} verdeckt von ${o.className || o.tagName}`] : [];
}));
for (const [g, [width, height]] of Object.entries({ hoch: [411, 850], quer: [890, 411], klein: [360, 640], kleinquer: [640, 360], pc: [1440, 810] })) {
  const handy = g !== 'pc', s = await (await br.newContext({ viewport: { width, height }, deviceScaleFactor: handy ? 2 : 1, hasTouch: handy, isMobile: handy, serviceWorkers: 'block' })).newPage();
  s.on('pageerror', (e) => pruefe(`${g}: kein Absturz`, false, e.message));
  const sieh = async (n) => { await s.waitForTimeout(400); await s.screenshot({ path: `pruefbilder/gesichtbank_${g}_${n}.png` }); const v = await versteckt(s); pruefe(`${g} ${n}: alles erreichbar`, !v.length, v.join(' | ')); };
  const wert = () => s.evaluate(() => window.gesicht.kopf().werte);
  await s.goto(`${H}gesicht.html?figur=${figur}&pruefen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1200); await sieh('start');
  pruefe(`${g}: Speichern und Laden sind da`, await s.locator('[data-tu=sichern]').isVisible() && await s.locator('[data-tu=koepfe]').isVisible());
  // Mitten ins Gesicht tippen öffnet ein Teil
  const [x, y] = await s.evaluate(() => { const v = innerWidth > innerHeight * 1.15, r = document.querySelector('.tafel').getBoundingClientRect(), o = v ? 0 : document.querySelector('.werkzeug').getBoundingClientRect().bottom; return v ? [r.left / 2, innerHeight / 2] : [innerWidth / 2, (o + r.top) / 2]; });
  await s.mouse.click(x, y); await s.waitForTimeout(300); pruefe(`${g}: Antippen öffnet ein Teil`, await s.locator('details[open]').count() === 1);
  await s.evaluate(() => window.gesicht.oeffne('nase')); await s.waitForFunction(() => [...document.querySelectorAll('details[data-teil=nase] .kachel')].every((k) => k.querySelector('img')) && document.querySelector('details[data-teil=nase] .kachel'), null, { timeout: 30000 }); await sieh('nase');
  await s.click('details[data-teil=nase] .kachel:nth-child(3)'); pruefe(`${g}: Vorschlag stellt die Regler`, (await wert()).naseHoecker === 95);
  pruefe(`${g}: gewählte Kachel leuchtet`, await s.locator('details[data-teil=nase] .kachel[aria-pressed=true]').count() === 1);
  const r = s.locator('#r-naseGross'); await r.scrollIntoViewIfNeeded(); const q = await r.boundingBox(); await s.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await s.mouse.down(); await s.mouse.move(q.x + q.width * 0.85, q.y + q.height / 2, { steps: 8 }); await s.mouse.up(); await s.waitForTimeout(250);
  const gross = (await wert()).naseGross; pruefe(`${g}: Regler zieht`, gross > 50, `${gross}`);
  await s.click('[data-tu=zurueck]'); pruefe(`${g}: ein Zug ist ein Schritt zurück`, !(await wert()).naseGross); await s.click('[data-tu=vor]'); pruefe(`${g}: Wiederholen`, (await wert()).naseGross === gross);
  await s.click('[data-tu=vorher]'); await s.click('[data-tu=vorher]'); await s.click('[data-tu=hut]'); await s.click('[data-blick="1.5"]'); await s.waitForTimeout(700); await sieh('hut');
  await s.locator('details[data-teil=nase] [data-tu=genau]').click(); pruefe(`${g}: Mehr Regler`, await s.locator('#r-naseWurzel').isVisible());
  await s.locator('details[data-teil=nase] textarea').fill('Etwas kleiner bitte'); await s.locator('details[data-teil=nase] [data-tu=wunsch]').click(); await s.waitForTimeout(300); pruefe(`${g}: ohne Konto bleibt der Text stehen`, /angemeldet/.test(await s.locator('details[data-teil=nase] .gesagt').textContent()) && await s.locator('details[data-teil=nase] textarea').inputValue() !== '');
  await s.reload(); await s.waitForSelector('.bereit', { timeout: 90000 }); pruefe(`${g}: Entwurf übersteht Neuladen`, (await wert()).naseGross === gross);
  await s.click('[data-tu=lebt]'); await s.waitForTimeout(1500); await s.click('[data-tu=lebt]');
  await s.locator('.griff').click(); await sieh('zu'); await s.locator('.griff').click(); await s.close();
}
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'Gesichtseditor: alles in Ordnung'); process.exitCode = fehler ? 1 : 0;
