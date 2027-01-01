// Waffen reagieren auf das Gespielte (src/bild/waffenglut.ts): je Crush kalt, nach 1, 3 und 5 Einsätzen, beim Ausklingen und nach dem Super.
// Aufruf: node werkzeuge/waffenglut.mjs [onno,sojina,tilda,adnaya,kai] [Skincode] -> pruefbilder/waffenglut_<name>.png
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', br = await starteBrowser(true), namen = (process.argv[2] ?? 'onno,sojina,tilda,adnaya,kai').split(',');
// Knochen, auf den die Kamera schaut, und wie weit sie weg ist
const BLICK = { onno: ['kette6', 0.05, 1.7], sojina: ['griff', 0.5, 2.6], tilda: ['hammer', 0.5, 1.3], adnaya: ['kopf', 0.12, 2.0], kai: ['klinge', 0.6, 3.4] };
for (const name of namen) {
  const s = await (await br.newContext({ viewport: { width: 560, height: 420 } })).newPage(), bilder = [];
  s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 600)); });
  await s.addInitScript(([n, skin]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [n, n === 'tilda' ? 'onno' : 'tilda'], fassung: 2, ...(skin && { skin: { [n]: { id: 'pruef', code: skin } } }) })), [name, process.argv[3] ?? '']);
  await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung?.welt?.figuren?.[0], null, { timeout: 90000 });
  await s.evaluate(() => { const p = window.pruefung; p.starte('ueben'); document.querySelector('.titel')?.remove(); document.querySelectorAll('#spiel > :not(canvas)').forEach((e) => { e.style.opacity = 0; }); p.lauf(200); });
  // `mal` Einsätze im Abstand von 20 Schritten, danach `rest` Schritte. `sup` löst den echten Super aus. `schlag` hält einen echten Schlag im Bild fest
  const bild = async (titel, { mal = 0, rest = 12, sup = 0, tasten = 0, neu = true }) => {
    const wert = await s.evaluate(([mal, rest, sup, tasten, neu, [kn, weit, weg]]) => {
      const p = window.pruefung, f = p.welt.figuren[0], z = p.zustand().kaempfer, lauf = (n, t = 0) => { for (let i = 0; i < n; i++) p.lauf(1, { x: 0, y: 0, tasten: i ? 0 : t }); };
      if (neu) { f.glut.ruhe(); Object.assign(z[0], { x: -1500, blick: 1, super: 1000 }); Object.assign(z[1], { x: 8000 }); lauf(30); }
      for (let i = 0; i < mal; i++) { f.glut.zaehle(); lauf(20); }
      if (sup) lauf(sup, 12);
      if (tasten) lauf(1, tasten);
      lauf(rest);
      const m = f.ort(kn, weit, f.mitte.clone()); p.welt.fest = { auge: m.clone().add({ x: 0.3, y: 0.15, z: weg }), ziel: m }; p.lauf(1, { x: 0, y: 0, tasten: 0 });
      return f.glut.uniforms.uWaffe.value.toArray().map((x) => x.toFixed(2)).join(' ');
    }, [mal, rest, sup, tasten, neu, BLICK[name]]);
    console.log(name, titel, wert); bilder.push([titel, (await s.screenshot({ type: 'jpeg', quality: 90 })).toString('base64')]);
  };
  await bild('kalt', {}); await bild('1 Einsatz', { mal: 1 }); await bild('3 Einsätze', { mal: 3 }); await bild('5 Einsätze', { mal: 5 });
  await bild('5, dann Schlag', { mal: 5, tasten: 2, rest: 9 }); await bild('5, klingt aus', { mal: 5, rest: 62 }); await bild('später', { rest: 70, neu: false }); await bild('nach Super', { sup: { onno: 200, sojina: 150, tilda: 150, adnaya: 420, kai: 200 }[name], rest: 1 });
  const b = await br.newPage(); await b.setViewportSize({ width: 1800, height: 700 });
  await b.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:2px;font:16px sans-serif">${bilder.map(([t, d]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/jpeg;base64,${d}"><b style="position:absolute;left:6px;top:4px;color:#fff;text-shadow:0 0 4px #000">${t}</b></div>`).join('')}`); await b.waitForTimeout(300);
  await b.screenshot({ path: `pruefbilder/waffenglut_${name}${process.argv[3] ? '_skin' : ''}.png`, fullPage: true }); await b.close(); await s.close();
}
await br.close();
