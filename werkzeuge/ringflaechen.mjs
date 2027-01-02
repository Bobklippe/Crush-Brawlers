// Sieht man den Ring in Spielerfarbe auf jeder Fläche jeder Arena? Stellt den Crush überall hin, zeichnet mit und ohne Ring und zählt den Unterschied.
// node werkzeuge/ringflaechen.mjs <adresse> [stufe] [breite] [hoehe] [arenen]   Bild: pruefbilder/ringflaechen_<stufe>.jpg
import { starteBrowser } from './browser.mjs';
const [H = 'http://localhost:5173/', stufe = 'hoch', b = '1040', h = '480'] = process.argv.slice(2), br = await starteBrowser(true), bilder = []; let fehler = 0;
for (const ort of (process.argv[6] ?? 'dachgarten,leuchtturm,traummond,traeger,burgruine').split(',')) {
  const s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage(); s.on('pageerror', (e) => { fehler++; console.log('FEHLER', e.message); });
  await s.addInitScript(([o, q]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'tilda'], fassung: 2, qualitaet: q, sprache: 'de', arena: o })), [ort, stufe]);
  await s.goto(`${H}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 120000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1200);
  await s.evaluate(() => { const p = pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
  // Zwei Zeitpunkte, damit bewegliche Flächen und die Drehscheibe anders stehen. An der Burg ist der zweite nachts
  for (const lauf of [0, 1]) {
    if (lauf) await s.evaluate((o) => { const p = pruefung; if (o === 'burgruine') Object.assign(p.zustand(), { windAn: 1, uhr: 4200 }); for (let i = 0; i < 260; i++) { for (const k of p.zustand().kaempfer) Object.assign(k, { x: 0, y: 9000, vx: 0, vy: 0, leben: 3 }); p.lauf(1, {}, false); } }, ort);
    const n = await s.evaluate(() => pruefung.flaechen().length);
    for (let i = 0; i < n; i++) for (const teil of [0.2, 0.5, 0.8]) {
      const r = await s.evaluate(([i, teil]) => {
        const p = pruefung, w = p.welt, f = p.flaechen()[i]; if (!f || f.weg || f.rechts - f.links < 500 || Math.abs(f.links) > 30000) return null;
        const hin = () => { const g = p.flaechen()[i], x = Math.round(g.links + (g.rechts - g.links) * teil), k = p.zustand().kaempfer; Object.assign(k[0], { x, y: g.oben + 40, vx: 0, vy: 0, leben: 3, schaden: 0 }); Object.assign(k[1], { x: x > 0 ? x - 2600 : x + 2600, y: g.oben + 3000, vx: 0, vy: 0, leben: 3 }); };
        for (let n = 0; n < 50; n++) { hin(); p.lauf(1, {}, n > 20); } hin(); p.lauf(8);
        const k = p.zustand().kaempfer[0], gl = w.r.getContext(), B = gl.drawingBufferWidth, T = gl.drawingBufferHeight, lies = () => { const a = new Uint8Array(B * T * 4); gl.readPixels(0, 0, B, T, gl.RGBA, gl.UNSIGNED_BYTE, a); return a; };
        const echt = w.ringe.schritt.bind(w.ringe), male = (an) => { w.ringe.schritt = (...a) => { echt(...a); w.ringe.saetze.forEach((q, j) => { if (!an || j) q.ring.visible = q.wand.visible = false; q.pfeil.visible = q.kreis.visible = false; }); }; w.zeichne(0, p.zustand(), p.zustand(), 1, false); return lies(); };
        male(true); const mit = male(true), ohne = male(false), noch = male(false); w.ringe.schritt = echt; w.zeichne(0, p.zustand(), p.zustand(), 1, false);
        let zahl = 0, rausch = 0; for (let q = 0; q < mit.length; q += 4) { const d = (a, c) => Math.abs(a[q] - c[q]) + Math.abs(a[q + 1] - c[q + 1]) + Math.abs(a[q + 2] - c[q + 2]); if (d(mit, ohne) > 60) zahl++; if (d(ohne, noch) > 60) rausch++; }
        const m = w.ringe.saetze[0].ring.position, P = (x) => m.clone().setX(x).project(w.kamera).x * B / 2, meter = P(m.x + 1) - P(m.x);
        return { zahl: zahl / meter ** 2, rausch: rausch / meter ** 2, steht: k.boden, x: k.x, y: k.y, px: (m.clone().project(w.kamera).x * .5 + .5), py: (.5 - m.clone().project(w.kamera).y * .5) };
      }, [i, teil]);
      if (!r) continue;
      const im = r.px > 0.03 && r.px < 0.97 && r.py > 0 && r.py < 1, gut = r.zahl > 0.45 || !im; if (!gut) fehler++;
      const name = `${ort}${lauf ? ' später' : ''} Fläche ${i} bei ${Math.round(r.x)}, ${Math.round(r.y)}`; console.log(gut ? 'gut   ' : 'FEHLER', name, 'Ringfläche', r.zahl.toFixed(2), 'Rauschen', r.rausch.toFixed(2), r.steht < 0 ? 'in der Luft' : '', im ? '' : 'außer Bild');
      if (im && (teil === 0.5 || !gut)) { const x = Math.max(0, Math.min(+b - 300, r.px * +b - 150)), y = Math.max(0, Math.min(+h - 220, r.py * +h - 150)); bilder.push([`${gut ? '' : '✗ '}${name} ${r.zahl.toFixed(2)}`, (await s.screenshot({ type: 'jpeg', quality: 85, clip: { x, y, width: 300, height: 220 } })).toString('base64')]); }
    }
  }
  await s.context().close();
}
const t = await (await br.newContext({ viewport: { width: 1840, height: 100 } })).newPage();
await t.setContent(`<body style="margin:0;display:grid;gap:3px;grid-template-columns:repeat(8,1fr);font:11px sans-serif">${bilder.map(([p, x]) => `<div>${p}<img style="width:100%;display:block" src="data:image/jpeg;base64,${x}"></div>`).join('')}`);
await t.waitForTimeout(300); await t.screenshot({ path: `pruefbilder/ringflaechen_${stufe}.jpg`, type: 'jpeg', quality: 85, fullPage: true }); await br.close();
console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
