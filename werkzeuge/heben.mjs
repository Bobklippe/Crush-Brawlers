// Greifen, Heben und Werfen bei allen Größenunterschieden. Aufruf: node werkzeuge/heben.mjs [greifer,…|alle] [gehaltene,…|alle] [halten|wurf|zappeln|liegen] [adresse]
// liegen: der zweite liegt umgehauen da, erst mitten auf der Fläche, dann an der Kante (Haare, Stoff und Waffe sollen flach liegen oder herabhängen).
// zappeln: oben ruhig gehalten, unten drückt der Gehaltene schnell zum Befreien.
// LINKS=1 davor: der Greifende steht rechts und schaut nach links.
// Jede neue Figur hier gegen den kleinsten und den größten Crush prüfen. Bilder: pruefbilder/heben_<greifer>_<gehaltener>.png, von links nach rechts der Ablauf.
import { starteBrowser } from './browser.mjs';
const ALLE = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'], [wer = 'alle', wen = 'alle', was = 'halten', adresse = process.env.SEITE ?? 'http://localhost:5173/'] = process.argv.slice(2);
const liste = (x) => (x === 'alle' ? ALLE : x.split(','));
const br = await starteBrowser(true);
const LINKS = process.env.LINKS ? -1 : 1;
const B = 300, H = 330;
for (const a of liste(wer)) for (const b of liste(wen)) {
  const s = await (await br.newContext({ viewport: { width: B, height: H }, deviceScaleFactor: 2 })).newPage();
  s.on('pageerror', (e) => console.log('Fehler:', e.message));
  s.on('console', (m) => { if (m.type() === 'error') console.log('Konsole:', m.text().slice(0, 300)); });
  await s.addInitScript((f) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: f, qualitaet: 'mittel' })), [a, b]);
  await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung && document.querySelector(".titel.bereit")', null, { timeout: 60000 });
  await s.evaluate(async () => {
    const p = window.pruefung; await p.welt.nachgeladen; p.starte('zwei'); p.lauf(160, {}, false); p.lauf(60);
    const c = document.createElement('style'); c.textContent = 'body * { visibility: hidden !important } canvas { visibility: visible !important }'; document.head.append(c);
    document.querySelectorAll('.ruf, .tafel, .rad').forEach((e) => { e.style.visibility = 'hidden'; });
  });
  const auf = async (folge, weiter = false) => s.evaluate(([folge, weiter, seite]) => {
    const p = window.pruefung, [x, y] = p.zustand().kaempfer;
    if (!weiter) for (const [k, r] of [[x, 1], [y, -1]]) Object.assign(k, { x: r * seite * -420, y: 0, vx: 0, vy: 0, boden: 0, lage: 0, zeit: 0, blick: r * seite, partner: -1, griffSperre: 0, prozent: 60, starre: 0, schutz: 0, gehoben: 0 });
    p.welt.fest = { auge: { x: 0.2, y: 1.7, z: 8.4 }, ziel: { x: 0.2, y: 1.55, z: 0 } };
    const v = p.welt.figuren[0].mitte.clone(); p.welt.fest.auge = v.clone().set(0.1, 1.75, 6.6); p.welt.fest.ziel = v.clone().set(0.1, 1.45, 0);
    folge.forEach(([n, e = {}, druck]) => { for (let i = 0; i < n; i++) p.lauf(1, e, true, druck && i % 6 === 0 ? { tasten: 2 } : {}); });
    return [p.zustand().kaempfer[0].lage, p.zustand().kaempfer[0].gehoben];
  }, [folge, weiter, LINKS]);
  const G = { tasten: 10 }, ab = [[1, G]], r = {};
  const szenen = was === 'wurf'
    ? [['x', 100 * LINKS], ['x', -100 * LINKS], ['y', 100], ['y', -100]].flatMap(([q, v]) => [5, 10, 15, 20, 25, 30, 36, 44].map((n) => [...ab, [24, r], [n, { [q]: v }]]))
    : [5, 8, 11, 15, 18, 26].map((n) => [...ab, [n, r]]);
  if (was === 'zappeln') szenen.splice(0, 9, ...[[24, false], [24, true]].flatMap(([n, druck]) => [[...ab, [12, r], [n - 12, r, druck]], ...[1, 2, 3, 4, 5].map(() => [[4, r, druck]])]));
  if (was === 'liegen') szenen.splice(0, 9);
  const bilder = [];
  if (was === 'liegen') for (const kante of [false, true]) for (const n of [2, 6, 10, 14, 18, 23]) {
    await s.evaluate(([kante, n]) => {
      const p = window.pruefung, z = p.zustand(), [x, y] = z.kaempfer, f = z.plattformen?.[0] ?? { links: -9000, rechts: 9000 };
      Object.assign(x, { x: -4000, vx: 0, partner: -1, lage: 0 });
      const ort = kante ? f.rechts - 250 : 0;
      if (n === 2) { Object.assign(y, { x: ort, y: 0, vx: 0, vy: 0, boden: 0, lage: 0, zeit: 0, blick: -1, partner: -1, starre: 0, schutz: 0, taumelt: false }); p.lauf(20); Object.assign(y, { lage: 12, zeit: 0 }); }
      while (y.lage === 12 && y.zeit < n) p.lauf(1);
      const v = p.welt.figuren[1].mitte.clone(); p.welt.fest = { auge: v.clone().set(ort / 1000, 1.3, 5.2), ziel: v.clone().set(ort / 1000, 0.5, 0) }; p.lauf(0);
    }, [kante, n]);
    bilder.push((await s.screenshot()).toString('base64'));
  }
  for (const f of szenen) { await auf(f, f[0] !== ab[0]); bilder.push((await s.screenshot()).toString('base64')); }
  const spalten = was === 'wurf' ? 8 : 6, z = Math.ceil(bilder.length / spalten);
  await s.setViewportSize({ width: B * spalten, height: H * z });
  await s.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${spalten},${B}px)">${bilder.map((x) => `<img src="data:image/png;base64,${x}" width="${B}" height="${H}">`).join('')}</body>`);
  await s.screenshot({ path: `pruefbilder/heben_${was === 'halten' ? '' : `${was}_`}${LINKS < 0 ? 'links_' : ''}${a}_${b}.png` }); await s.close();
}
await br.close();
