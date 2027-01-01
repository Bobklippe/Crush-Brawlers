// Beepbobs Superangriff Bild für Bild: am Boden, nach links und in der Luft. Aufruf: node werkzeuge/strahl.mjs -> pruefbilder/strahl.png
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 900, height: 420 } })).newPage(), bilder = [];
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['kai', 'tilda'], fassung: 2 })));
await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung?.welt?.figuren?.[0], null, { timeout: 90000 });
/** `n` Schritte weiter, mit `neu` von vorn: Blickrichtung und Höhe. */
const zeig = async (n, neu) => {
  const w = await s.evaluate(([n, neu]) => {
    const p = window.pruefung, z = () => p.zustand().kaempfer;
    if (neu) {
      p.starte('ueben'); document.querySelector('.titel')?.remove(); p.lauf(200);
      Object.assign(z()[0], { x: -2000 * neu.blick, y: neu.y, vx: 0, vy: 0, boden: neu.y ? -1 : 0, lage: neu.y ? 5 : 0, blick: neu.blick, super: 1000 });
      Object.assign(z()[1], { x: 3500 * neu.blick, y: 0, vx: 0, vy: 0, boden: 0, prozent: 0 });
      p.lauf(1, { x: 0, y: 0, tasten: 4 | 8 });
    }
    p.lauf(n, { x: 0, y: 0, tasten: 0 });
    const k = z()[0], m = p.welt.figuren[0].exo.muendung(p.welt.figuren[0].gruppe.position.clone()), mitte = { x: 0, y: k.y / 1000 + 1.6, z: 0 };
    p.welt.fest = { auge: m.clone().set(mitte.x, mitte.y + 0.8, 15), ziel: m.clone().set(mitte.x, mitte.y, 0) }; p.lauf(1, { x: 0, y: 0, tasten: 0 });
    return ['Lage', k.lage, 'Angriff', k.angriff, 'Zeit', k.zeit, 'x', k.x, 'y', k.y, 'Mündung über den Füßen', (m.y - k.y / 1000).toFixed(2), 'Prozent', z()[1].prozent];
  }, [n, neu]);
  console.log(w.join(' ')); bilder.push((await s.screenshot({ type: 'jpeg', quality: 85 })).toString('base64'));
};
await zeig(5, { blick: 1, y: 0 }); bilder.length = 0; // zum Warmlaufen
await zeig(16, { blick: 1, y: 0 }); for (const n of [11, 4, 30, 48, 8, 8, 10]) await zeig(n);
await zeig(50, { blick: -1, y: 0 }); await zeig(50, { blick: 1, y: 3000 });
const b = await br.newPage(); await b.setViewportSize({ width: 1600, height: 900 });
await b.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(2,1fr);gap:2px;background:#fff">${bilder.map((d) => `<img style="width:100%;display:block" src="data:image/jpeg;base64,${d}">`).join('')}`); await b.waitForTimeout(300);
await b.screenshot({ path: 'pruefbilder/strahl.png', fullPage: true }); await br.close();
