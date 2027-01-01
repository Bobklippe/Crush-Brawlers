// Nahaufnahmen einzelner Teile aus dem Charaktereditor, viele auf einem Bogen.
// Aufruf: node werkzeuge/skinteile.mjs <figur> <bild> <Netz_Buchstabe[+Netz_Buchstabe…]:Winkel in Grad:Höhe 0 oben bis 1 unten:Zoom[:Bewegung]> …
// Beispiel: node werkzeuge/skinteile.mjs sojina helm Krone_I:25:0.08:3.5 Krone_I:180:0.08:3.5   ->   pruefbilder/helm.png
import { starteBrowser } from './browser.mjs';
const [figur, name, ...was] = process.argv.slice(2), H = process.env.SEITE ?? 'http://localhost:5173/', B = 460, br = await starteBrowser();
const s = await (await br.newContext({ viewport: { width: B, height: B }, deviceScaleFactor: 1.4 })).newPage(), bilder = [];
s.on('pageerror', (e) => console.log('FEHLER', e.message));
await s.goto(`${H}diashow.html?figur=${figur}&pruefen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.addStyleTag({ content: '#schau > :not(canvas) { opacity: 0 !important }' }); await s.waitForTimeout(800);
for (const w of was) {
  const [teile, grad, hoehe, zoom, zug = 'stehen'] = w.split(':');
  await s.evaluate(([teile, grad, hoehe, zoom, zug, B]) => {
    const d = window.diashow, k = Number(zoom); d.winkel = Number(grad) * Math.PI / 180; d.bewege(zug); if (d.bildfeld) d.bildfeld.blick = 0;
    d.zeige([{ ...d.s.gewaehlt, ...Object.fromEntries(teile.split('+').filter(Boolean).map((t) => t.split('_'))) }], [{ x: B / 2 - B * k / 2, y: B / 2 - B * k * (0.08 + Number(hoehe) * 0.84), b: B * k, h: B * k }]);
  }, [teile, grad, hoehe, zoom, zug, B]);
  await s.waitForTimeout(zug === 'stehen' ? 1500 : 2100);
  bilder.push([w, (await s.screenshot({ type: 'jpeg', quality: 90 })).toString('base64')]);
}
const n = Math.min(4, bilder.length), b = await br.newPage(); await b.setViewportSize({ width: 1600, height: 500 });
await b.setContent(`<body style="margin:0;background:#222;color:#fff;font:13px sans-serif;display:grid;grid-template-columns:repeat(${n},1fr);gap:3px">${bilder.map(([t, d]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/jpeg;base64,${d}"><span style="position:absolute;left:4px;top:2px;text-shadow:0 0 3px #000">${t}</span></div>`).join('')}`); await b.waitForTimeout(300);
await b.screenshot({ path: `pruefbilder/${name}.png`, fullPage: true }); await br.close(); console.log(`pruefbilder/${name}.png`);
