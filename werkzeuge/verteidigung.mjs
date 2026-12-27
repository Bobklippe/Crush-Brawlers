// Schild, Ausweichen, Griff und Würfe aus der Nähe. Aufruf: node werkzeuge/verteidigung.mjs <adresse>
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const br = await starteBrowser(true);
const s = await (await br.newContext({ viewport: { width: 640, height: 400 } })).newPage();
s.on('pageerror', (e) => console.log('Fehler:', e.message));
s.on('console', (m) => { if (m.type() === 'error') console.log('Konsole:', m.text()); });
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung && document.querySelector(".titel.bereit")', null, { timeout: 40000 });
await s.evaluate(() => {
  const p = window.pruefung; p.starte('zwei'); p.lauf(160, {}, false); document.querySelector('.ruf').style.visibility = 'hidden';
  document.querySelectorAll('.tafel, .rad').forEach((e) => { e.style.display = 'none'; });
  window.szene = (aufbau, folge, wo = 0) => {
    const [a, b] = p.zustand().kaempfer;
    for (const [k, r] of [[a, 1], [b, -1]]) Object.assign(k, { x: r * -500, y: 0, vx: 0, vy: 0, boden: 0, lage: 0, zeit: 0, blick: r, partner: -1, griffSperre: 0, prozent: 30, amEnde: 0, schild: 5000, muede: 0, muedeZeit: 0, starre: 0, betaeubt: 0, taumelt: 0, angriff: -1, schutz: 0, laedt: 0, luftAusweichenFrei: 1, letzteTasten: 0 });
    p.welt.fest = null; p.lauf(40);
    for (const k of [a, b]) Object.assign(k, { x: k === a ? -500 : 500, vx: 0 });
    Object.assign(a, aufbau[0]); Object.assign(b, aufbau[1]);
    folge.forEach(([n, ea = {}, eb = {}], i) => {
      p.lauf(n - (i === folge.length - 1 ? 1 : 0), ea, true, eb);
      if (i === folge.length - 1) { const m = p.welt.figuren[wo].mitte; p.welt.fest = { auge: m.clone().add({ x: .4, y: .7, z: 7.6 }), ziel: m.clone().add({ x: .4, y: .25, z: 0 }) }; p.lauf(1, ea, true, eb); }
    });
  };
});
const S = { tasten: 8 }, A = { tasten: 2 }, G = { tasten: 10 }, r = {};
const luft = { y: 2400, boden: -1, lage: 5, vy: 60 };
const packen = [[1, G], [11, r]];
const bilder = {
  schild: [[{}, {}], [[16, S]], 0], schild_blau: [[{}, {}], [[16, r, S]], 0], schild_klein: [[{ schild: 1100 }, {}], [[20, S]], 0],
  block: [[{}, {}], [[8, S], [1, S, A], [7, S], [3, S]], 0], perfekt: [[{}, {}], [[8, S], [4, S, A], [4, r], [2, r]], 0],
  bruch: [[{ schild: 60 }, {}], [[7, S]], 0], benommen: [[{ schild: 60 }, {}], [[5, S], [40, r]], 0],
  rolle1: [[{ x: -1500 }, {}], [[3, S], [10, { x: 100, tasten: 8 }]], 0], rolle2: [[{ x: -1500 }, {}], [[3, S], [16, { x: 100, tasten: 8 }]], 0],
  stelle: [[{}, {}], [[3, S], [10, { y: -100, tasten: 8 }]], 0], luft: [[luft, {}], [[8, { x: 100, tasten: 8 }]], 0],
  greifen: [[{ x: -1400 }, {}], [[1, G], [7, r]], 0], halten: [[{}, {}], [...packen, [10, r]], 0], stoss: [[{}, {}], [...packen, [10, r], [1, A], [3, r]], 0],
  wurf_vorn: [[{}, {}], [...packen, [15, { x: 100 }]], 0], wurf_zurueck1: [[{}, {}], [...packen, [9, { x: -100 }]], 0], wurf_zurueck2: [[{}, {}], [...packen, [20, { x: -100 }]], 0],
  wurf_hoch: [[{}, {}], [...packen, [11, { y: 100 }]], 0], wurf_tief1: [[{}, {}], [...packen, [9, { y: -100 }]], 0], wurf_tief2: [[{}, {}], [...packen, [19, { y: -100 }]], 0],
};
let nr = 0;
for (const [name, [aufbau, folge, wo]] of Object.entries(bilder)) {
  await s.evaluate(([a, f, w]) => window.szene(a, f, w), [aufbau, folge, wo]);
  await s.screenshot({ path: `pruefbilder/abwehr_${String(nr++).padStart(2, '0')}_${name}.png` });
}
await br.close();
