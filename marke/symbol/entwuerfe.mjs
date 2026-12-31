// 20 Entwürfe fürs App-Symbol, aus den Vorlagen von vorlagen.mjs zusammengesetzt. Aufruf: node marke/symbol/entwuerfe.mjs [nummern]
// Einbauen: node marke/symbol/entwuerfe.mjs 11 einbau (schreibt public/symbol-*.png, dazu eine engere Fassung für runde Android-Symbole).
// Ergebnis: pruefbilder/symbol/entwurf_<nr>.png (1024) und uebersicht.jpg. Neue Fassung: einfach eine Zeile in ENTWUERFE dazuschreiben.
import { readFileSync, writeFileSync } from 'node:fs';
import { starteBrowser } from '../../werkzeuge/browser.mjs';
const T = '#35e6f2', M = '#ff3fd0', V = '#8f6bff', G = '#ffd21f', NEON = [T, V, M];
// Figur: [Datei, Mitte x, Fuß y, Höhe, gespiegelt]. art: weiss, neon (Farbverlauf des Firmenlogos), bunt, dunkel
const duo = (a, b) => [a, b];
const ENTWUERFE = [
  { name: 'Gelb, Dachgarten', arena: 'dachgarten', rahmen: [G], art: 'weiss', f: duo(['sojina_a', 385, 880, 760], ['onno_b', 680, 880, 560, 1]) },
  { name: 'Gelb, Trägerschiff', arena: 'traeger', rahmen: [G], art: 'weiss', f: duo(['kai_a', 390, 890, 790], ['tilda_c', 690, 870, 480, 1]) },
  { name: 'Gelb, Mond', arena: 'traummond', rahmen: [G], art: 'weiss', f: duo(['tilda_b', 370, 880, 700], ['adnaya_a', 690, 885, 440, 1]) },
  { name: 'Gelb, Leuchtturm', arena: 'leuchtturm', rahmen: [G], art: 'weiss', f: duo(['onno_b', 350, 880, 570], ['sojina_c', 680, 880, 760, 1]) },
  { name: 'Neon, Dachgarten', arena: 'dachgarten', rahmen: NEON, art: 'weiss', f: duo(['kai_a', 385, 890, 790], ['sojina_b', 670, 890, 500, 1]) },
  { name: 'Neon, Trägerschiff', arena: 'traeger', rahmen: NEON, art: 'weiss', f: duo(['sojina_a', 380, 885, 760], ['kai_b', 680, 885, 540, 1]) },
  { name: 'Neon, Mond', arena: 'traummond', rahmen: NEON, art: 'weiss', f: duo(['onno_b', 385, 880, 600], ['adnaya_c', 700, 885, 460, 1]) },
  { name: 'Neon, Burg', arena: 'burgruine', rahmen: NEON, ton: '#7a5cff', art: 'weiss', f: duo(['sojina_a', 380, 885, 760], ['tilda_c', 690, 870, 500, 1]) },
  { name: 'Leuchtfiguren, Mond', arena: 'traummond', dunkel: .55, rahmen: NEON, art: 'neon', f: duo(['kai_a', 385, 890, 790], ['sojina_b', 670, 890, 500, 1]) },
  { name: 'Leuchtfiguren, Gelb', arena: 'dachgarten', dunkel: .6, rahmen: [G], art: 'neon', f: duo(['tilda_b', 385, 885, 720], ['onno_b', 690, 885, 540, 1]) },
  { name: 'Türkis gegen Magenta', arena: null, halb: 1, rahmen: NEON, art: 'zwei', blitz: 1, f: duo(['sojina_b', 345, 860, 520], ['kai_b', 685, 860, 520, 1]) },
  { name: 'Blitz, Gelb', arena: null, halb: 1, rahmen: [G], art: 'weiss', blitz: 1, f: duo(['onno_a', 345, 860, 520], ['tilda_c', 690, 850, 480, 1]) },
  { name: 'Bunt, Dachgarten', arena: 'dachgarten', dunkel: .35, rahmen: [G], art: 'bunt', f: duo(['onno_c', 360, 885, 620], ['tilda_c', 680, 880, 540, 1]) },
  { name: 'Bunt, Neon', arena: 'traummond', dunkel: .3, rahmen: NEON, art: 'bunt', f: duo(['kai_a', 385, 890, 790], ['sojina_b', 675, 890, 500, 1]) },
  { name: 'Alle fünf, weiß', arena: 'traeger', rahmen: NEON, art: 'weiss', f: [['kai_a', 512, 800, 720], ['sojina_a', 285, 860, 610], ['onno_b', 745, 860, 470, 1], ['tilda_b', 420, 905, 440], ['adnaya_c', 610, 915, 290, 1]] },
  { name: 'Alle fünf, bunt', arena: 'dachgarten', dunkel: .45, rahmen: [G], art: 'bunt', f: [['kai_a', 512, 800, 720], ['sojina_a', 285, 860, 610], ['onno_b', 745, 860, 470, 1], ['tilda_b', 420, 905, 440], ['adnaya_c', 610, 915, 290, 1]] },
  { name: 'Nur Sojina', arena: 'burgruine', ton: '#7a5cff', rahmen: NEON, art: 'weiss', f: [['sojina_a', 500, 930, 900]] },
  { name: 'Nur Tilda, bunt', arena: 'dachgarten', dunkel: .35, rahmen: NEON, art: 'bunt', f: [['tilda_c', 520, 905, 700]] },
  { name: 'Schwarz auf Neon', arena: null, sonne: 1, rahmen: NEON, art: 'dunkel', f: duo(['sojina_a', 385, 885, 760], ['onno_b', 690, 885, 560, 1]) },
  { name: 'Schwarz auf Gold', arena: null, sonne: 2, rahmen: [G], art: 'dunkel', f: duo(['kai_a', 385, 890, 790], ['tilda_c', 690, 870, 500, 1]) },
];
const nur = process.argv[2]?.split(',').map(Number), einbau = process.argv[3] === 'einbau', O = 'pruefbilder/symbol/', namen = [...new Set(ENTWUERFE.flatMap((e) => e.f.map((q) => q[0])))], arenen = [...new Set(ENTWUERFE.map((e) => e.arena).filter(Boolean))];
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
await s.setContent('<body>');
await s.evaluate(async ([fig, ar]) => {
  const lade = async (b, t) => { const i = new Image(); i.src = `data:image/${t};base64,${b}`; await i.decode(); return i; };
  window.F = {}; window.A = {};
  for (const [n, b] of fig) {   // auf den sichtbaren Teil zuschneiden
    const i = await lade(b, 'png'), k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const x = k.getContext('2d'); x.drawImage(i, 0, 0);
    const d = x.getImageData(0, 0, k.width, k.height).data; let l = 1e9, r = 0, o = 1e9, u = 0;
    for (let y = 12; y < k.height - 12; y++) for (let q = 12; q < k.width - 12; q++) if (d[(y * k.width + q) * 4 + 3] > 120) { l = Math.min(l, q); r = Math.max(r, q); o = Math.min(o, y); u = Math.max(u, y); }
    const z = document.createElement('canvas'); z.width = r - l + 1; z.height = u - o + 1; z.getContext('2d').drawImage(k, -l, -o); window.F[n] = z;
  }
  for (const [n, b] of ar) window.A[n] = await lade(b, 'jpeg');
}, [namen.map((n) => [n, readFileSync(`${O}${n}.png`, 'base64')]), arenen.map((n) => [n, readFileSync(`${O}arena_${n}.jpg`, 'base64')])]);
const male = (e) => s.evaluate((e) => {
    const S = 1024, neu = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c; }, c = neu(), x = c.getContext('2d'), X = 512, Y = 540, R = 428, T = '#35e6f2', M = '#ff3fd0', gelb = e.rahmen.length === 1;
    const sechs = (g, r, mx = X, my = Y, rund = r * .09) => { const p = [...Array(6)].map((_, i) => [mx + r * Math.sin(i * Math.PI / 3), my - r * Math.cos(i * Math.PI / 3)]); g.beginPath(); g.moveTo((p[5][0] + p[0][0]) / 2, (p[5][1] + p[0][1]) / 2); for (let i = 0; i < 6; i++) g.arcTo(p[i][0], p[i][1], p[(i + 1) % 6][0], p[(i + 1) % 6][1], rund); g.closePath(); };
    const verlauf = (g, farben, a = [0, 120], z = [S, 960]) => { const v = g.createLinearGradient(...a, ...z); farben.forEach((f, i) => v.addColorStop(farben.length > 1 ? i / (farben.length - 1) : 0, f)); return v; };
    // Grund: dunkle Waben mit einzelnen leuchtenden Kanten
    x.fillStyle = gelb ? '#0b0d16' : '#0d0820'; x.fillRect(0, 0, S, S);
    let z = 7; const zuf = () => (z = z * 16807 % 2147483647) / 2147483647, w = 74;
    for (let r = -1; r < 11; r++) for (let q = -1; q < 9; q++) { const mx = q * w * 1.732 + (r % 2 ? w * .866 : 0), my = r * w * 1.5; sechs(x, w * .94, mx, my); const h = zuf(); x.fillStyle = `rgba(${gelb ? '120,130,170' : '130,90,230'},${.03 + h * .13})`; x.fill(); if (h > .8) { x.lineWidth = 4; x.lineCap = 'round'; x.strokeStyle = gelb ? 'rgba(255,240,190,.5)' : h > .9 ? 'rgba(53,230,242,.6)' : 'rgba(255,63,208,.6)'; x.beginPath(); x.moveTo(mx - w * .6, my - w * .45); x.lineTo(mx, my - w * .8); x.lineTo(mx + w * .6, my - w * .45); x.stroke(); } }
    const schein = x.createRadialGradient(X, Y, R * .6, X, Y, R * 1.55); schein.addColorStop(0, gelb ? 'rgba(255,190,20,.75)' : 'rgba(150,60,255,.8)'); schein.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = schein; x.fillRect(0, 0, S, S);
    // Runde Android-Symbole schneiden bis auf den inneren Kreis (80 %) ab: alles Wichtige enger, die Waben bleiben bis zum Rand
    if (e.eng) { x.translate(512, 512); x.scale(e.eng, e.eng); x.translate(-505, -530); }
    // Inneres des Sechsecks
    x.save(); sechs(x, R); x.clip();
    if (e.arena) {
      const a = window.A[e.arena]; x.filter = 'saturate(1.35) contrast(1.08) brightness(1.35)'; x.drawImage(a, X - R * 1.02, Y - R * 1.02, R * 2.04, R * 2.04); x.filter = 'none';
      if (e.ton) { x.globalCompositeOperation = 'multiply'; x.fillStyle = verlauf(x, [e.ton, '#ff8fd8', '#3b2a8c'], [0, 100], [0, 950]); x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'source-over'; }
      x.fillStyle = `rgba(8,5,30,${(e.dunkel ?? .2) * .7})`; x.fillRect(0, 0, S, S);
    } else {
      const v = e.sonne === 2 ? ['#fff3a8', '#ffb000', '#d2281e'] : e.sonne ? [T, '#8f6bff', M] : gelb ? ['#2b2140', '#141022'] : ['#0b3550', '#1b0f3a', '#5a0f52'];
      x.fillStyle = verlauf(x, v, e.sonne ? [X, 130] : [X - R, Y], e.sonne ? [X, 950] : [X + R, Y]); x.fillRect(0, 0, S, S);
      // Strahlen aus der Mitte
      for (let i = 0; i < 28; i++) { const w1 = i / 28 * 6.283, br = .035 + zuf() * .05; x.fillStyle = e.sonne ? 'rgba(255,255,255,.17)' : Math.cos(w1) < 0 && !gelb ? 'rgba(53,230,242,.20)' : gelb ? 'rgba(255,205,40,.20)' : 'rgba(255,63,208,.20)'; x.beginPath(); x.moveTo(X, Y - 20); x.lineTo(X + 700 * Math.cos(w1 - br), Y + 700 * Math.sin(w1 - br)); x.lineTo(X + 700 * Math.cos(w1 + br), Y + 700 * Math.sin(w1 + br)); x.fill(); }
    }
    const rand = x.createRadialGradient(X, Y, R * .5, X, Y, R); rand.addColorStop(0, 'rgba(0,0,0,0)'); rand.addColorStop(1, 'rgba(5,2,25,.4)'); x.fillStyle = rand; x.fillRect(0, 0, S, S); x.restore();
    // Leuchtrahmen: breiter Schein, Farbe, heller Kern
    const farbe = verlauf(x, e.rahmen.length > 1 ? e.rahmen : [e.rahmen[0], e.rahmen[0]]); x.lineJoin = 'round';
    for (const [br, un, al] of [[46, 40, .55], [36, 22, .9], [27, 0, 1]]) { x.save(); x.globalAlpha = al; x.filter = un ? `blur(${un}px)` : 'none'; sechs(x, R); x.lineWidth = br; x.strokeStyle = farbe; x.stroke(); x.restore(); }
    x.save(); sechs(x, R); x.lineWidth = 8; x.strokeStyle = 'rgba(255,255,255,.75)'; x.filter = 'blur(1.5px)'; x.stroke(); x.restore();
    if (e.blitz) { x.save(); const p = [[540, 250], [470, 480], [545, 465], [478, 800]]; for (const [br, un, f] of [[60, 30, gelb ? '#ffc400' : '#c79bff'], [26, 6, '#fff'], [15, 0, '#fff']]) { x.filter = un ? `blur(${un}px)` : 'none'; x.lineWidth = br; x.strokeStyle = f; x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.stroke(); } x.restore(); }
    // Figuren
    e.f.forEach(([n, mx, fuss, hoch, sp], i) => {
      const b = window.F[n], br = b.width / b.height * hoch, k = neu(), g = k.getContext('2d'); g.imageSmoothingQuality = 'high';
      g.save(); g.translate(mx, 0); if (sp) g.scale(-1, 1); g.drawImage(b, -br / 2, fuss - hoch, br, hoch); g.restore();
      const maske = neu(), h = maske.getContext('2d'); const fuell = (f) => { h.globalCompositeOperation = 'source-over'; h.clearRect(0, 0, S, S); h.drawImage(k, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = f; h.fillRect(0, 0, S, S); };
      const kontur = (f, d, un = 0) => { fuell(f); x.save(); x.filter = un ? `blur(${un}px)` : 'none'; for (let a = 0; a < 24; a++) x.drawImage(maske, d * Math.cos(a * .2618), d * Math.sin(a * .2618)); x.restore(); };
      const licht = e.art === 'zwei' ? (i ? M : T) : gelb ? '#ffcc33' : i % 2 ? M : T;
      if (e.art === 'bunt') { kontur('rgba(0,0,0,.5)', 16, 8); kontur('#fff', 8); x.filter = 'saturate(1.2) brightness(1.18) contrast(1.05)'; x.drawImage(k, 0, 0); x.filter = 'none'; return; }
      if (e.art === 'dunkel') { kontur('rgba(255,255,255,.6)', 6, 10); fuell('#0c0618'); x.drawImage(maske, 0, 0); return; }
      kontur('rgba(6,2,24,.85)', 7, 2); x.save(); x.globalCompositeOperation = 'lighter'; kontur(licht, 6, 16); x.restore(); kontur('#0a0420', 5);
      if (e.art === 'weiss') fuell(verlauf(h, ['#ffffff', '#ffffff', gelb ? '#ffe9b0' : i % 2 ? '#ffd3f4' : '#cdf8ff'], [0, fuss - hoch], [0, fuss]));
      else if (e.art === 'zwei') fuell(verlauf(h, i ? ['#ffd6f6', M] : ['#e2fdff', T], [0, fuss - hoch], [0, fuss]));
      else fuell(verlauf(h, ['#7ffcff', '#5cc9ff', '#a878ff', '#ff4fd6'], [0, fuss - hoch], [0, fuss]));
      x.drawImage(maske, 0, 0);
      // Ein Hauch der echten Zeichnung, damit Gesicht und Kleidung zu erahnen sind
      h.globalCompositeOperation = 'source-over'; h.clearRect(0, 0, S, S); h.filter = 'grayscale(1) contrast(1.5) brightness(1.5)'; h.drawImage(k, 0, 0); x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = e.art === 'weiss' ? .1 : .22; x.drawImage(maske, 0, 0); x.restore();
    });
    return c.toDataURL('image/png').split(',')[1];
}, e);
const fertig = [];
for (const [nr, e] of ENTWUERFE.entries()) {
  if (nur && !nur.includes(nr + 1)) continue;
  const b = await male(e);
  writeFileSync(`${O}entwurf_${nr + 1}.png`, Buffer.from(b, 'base64')); fertig.push([nr + 1, e.name, b]);
}
if (einbau) {
  const klein = (b, n, rund = 0) => s.evaluate(async ([b, n, rund]) => {
    let q = new Image(); q.src = `data:image/png;base64,${b}`; await q.decode(); let w = 1024;
    while (w > n) { w = Math.max(n, w / 2); const c = document.createElement('canvas'); c.width = c.height = w; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; if (rund && w === n) { x.beginPath(); x.roundRect(0, 0, n, n, n * rund); x.clip(); } x.drawImage(q, 0, 0, w, w); q = c; }
    return q.toDataURL('image/png').split(',')[1];
  }, [b, n, rund]);
  const e = ENTWUERFE[nur[0] - 1], eng = await male({ ...e, eng: .7 });
  for (const [datei, b, n, rund] of [['180', fertig[0][2], 180], ['192', fertig[0][2], 192], ['512', fertig[0][2], 512], ['64', fertig[0][2], 64, .2], ['rund-192', eng, 192], ['rund-512', eng, 512]]) writeFileSync(`public/symbol-${datei}.png`, Buffer.from(await klein(b, n, rund), 'base64'));
}
// Übersicht: groß und daneben so klein wie auf dem Handy
const sp = Math.min(5, fertig.length); await s.setViewportSize({ width: sp * 330, height: Math.ceil(fertig.length / sp) * 372 });
await s.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${sp},330px);background:#dfe3ea;font:bold 21px Arial;color:#111">${fertig.map(([n, t, b]) => `<div style="height:372px;padding:10px;box-sizing:border-box"><img style="width:250px;height:250px;border-radius:56px" src="data:image/png;base64,${b}"><img style="width:52px;height:52px;border-radius:12px;margin-left:5px" src="data:image/png;base64,${b}"><div style="margin-top:8px"><span style="font-size:34px">${n}</span> ${t}</div></div>`).join('')}`);
await s.waitForTimeout(500); await s.screenshot({ path: `${O}uebersicht.jpg`, type: 'jpeg', quality: 90 }); await br.close();
