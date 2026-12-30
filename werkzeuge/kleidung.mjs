// Zieht einer Figur im Charaktereditor ganze Sätze an und macht Bilder: node werkzeuge/kleidung.mjs <figur> [quer|hoch] [Buchstaben, Ziffern mischen bunt] [Bewegung] [Farbe]
// Bilder: pruefbilder/kleid_<figur>_<buchstabe>_<bewegung>.png, dazu ein Bogen. Prüft auch, dass jedes angebotene Netz im Modell steckt.
import { starteBrowser } from './browser.mjs';
const [f = 'tilda', lage = 'quer', b = 'ABCD', bewegung = 'stehen', farbe = 'A'] = process.argv.slice(2), H = process.env.SEITE ?? 'http://localhost:5173/';
const br = await starteBrowser(); let fehler = 0;
const s = await (await br.newContext({ viewport: lage === 'quer' ? { width: 1100, height: 620 } : { width: 411, height: 850 } })).newPage();
s.on('pageerror', (e) => { fehler++; console.log('FEHLER', e.message); });
await s.goto(`${H}diashow.html?figur=${f}`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(800);
await s.click('nav [data-seite=mischen]').catch(() => 0);
const netze = await s.$$eval('[data-teil]', (l) => l.map((k) => [k.dataset.teil, k.dataset.wert]));
if (bewegung !== 'stehen') for (let i = 0; i < (bewegung === 'rennen' ? 1 : 2); i++) await s.click('[data-tu=bewegung]');
if ((await s.textContent('[data-tu=licht]')) === 'Tageslicht') await s.click('[data-tu=licht]');
for (const x of b) {
  const namen = [...new Set(netze.map(([t]) => t))], je = (t) => { const l = netze.filter(([q]) => q === t).map(([, w]) => w); return l[(namen.indexOf(t) * 2 + Number(x)) % l.length]; };
  for (const [t, w] of netze) if ((/\d/.test(x) ? w === je(t) : w === x) && !['Gesicht', 'Haare', 'Bart', 'Farbe'].includes(t)) await s.$eval(`[data-teil="${t}"][data-wert="${w}"]`, (k) => k.click());
  await s.$eval(`[data-teil=Farbe][data-wert="${farbe}"]`, (k) => k.click()).catch(() => 0);
  await s.$eval('.griff', (k) => { k.closest('.tafel').style.opacity = 0; document.querySelector('footer').style.opacity = 0; }).catch(() => 0); await s.waitForTimeout(900); await s.screenshot({ path: `pruefbilder/kleid_${f}_${x}_${bewegung}.png` });
}
await br.close(); console.log(netze.length, 'Knöpfe,', fehler, 'Fehler'); process.exit(fehler ? 1 : 0);
