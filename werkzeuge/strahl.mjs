// Beepbobs Dauerstrahl rundherum: hält den Stick in zwölf Richtungen und macht einen Bogen. Aufruf: node werkzeuge/strahl.mjs -> pruefbilder/strahl.png. Letzte Reihe: der Schwenk von 6 auf 9 Uhr, Schritt für Schritt
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 640, height: 400 } })).newPage(), bilder = [];
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['kai', 'tilda'], fassung: 2 })));
await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung?.welt?.figuren?.[0], null, { timeout: 90000 });
const zeig = async (x, y, n, neu) => {
  const w = await s.evaluate(([x, y, n, neu]) => {
    const p = window.pruefung, z = () => p.zustand().kaempfer;
    if (neu) { p.starte('ueben'); document.querySelector('.titel')?.remove(); p.lauf(200); Object.assign(z()[1], { x: -8500, y: 0 }); Object.assign(z()[0], { x: 0, y: 3200, vx: 0, vy: 0, boden: -1, lage: 5, blick: 1, strahlRest: 480, strahlEnergie: 126, flugWeg: 0 }); }
    p.lauf(n, { x, y, tasten: 4 | 1 });
    const k = z()[0], m = p.welt.figuren[0].gruppe.position.clone(); m.y += 1.1; p.welt.fest = { auge: m.clone().add({ x: 0, y: 0.6, z: 11 }), ziel: m }; p.lauf(1, { x, y, tasten: 4 | 1 }); return [k.strahlWinkel, k.blick, k.strahlt, k.y];
  }, [x, y, n, neu]);
  console.log(x, y, w.join(' ')); bilder.push((await s.screenshot({ type: 'jpeg', quality: 85 })).toString('base64'));
};
await zeig(100, 0, 14, true);      // zum Warmlaufen
for (let i = 0; i < 12; i++) await zeig(Math.round(100 * Math.sin(i * Math.PI / 6)), Math.round(100 * Math.cos(i * Math.PI / 6)), 14, true);
await zeig(0, -100, 14, true); for (let i = 0; i < 3; i++) await zeig(-100, 0, 0, false);
const b = await br.newPage(); await b.setViewportSize({ width: 1600, height: 900 });
await b.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:2px;background:#fff">${bilder.slice(1).map((d) => `<img style="width:100%;display:block" src="data:image/jpeg;base64,${d}">`).join('')}`); await b.waitForTimeout(300);
await b.screenshot({ path: 'pruefbilder/strahl.png', fullPage: true }); await br.close();
