// Bilder von Drache und Adler über der Burgruine. Aufruf: node werkzeuge/drache.mjs [adresse] [stufe] [Szenen, mit Komma, oder „stoss“ (alles) oder „griff“ (nur der Zugriff)] [Uhrzeit]
import { starteBrowser } from './browser.mjs';

const [adresse = 'http://localhost:5173/', stufe = 'hoch', nur = 'frontal,zurueck,links,kreis,tief,kampf', uhr = '1150'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 1500)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['sojina', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: 'burgruine' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, true); });
await s.waitForTimeout(2500);
// `stoss` statt der Szenen: Fliegt er irgendwo durch eine Mauer? Jeder Punkt der Haut gegen alle festen Teile, jede Szene sechsmal
if (nur === 'stoss' || nur === 'griff') {
  const r = await s.evaluate(async (nurGriff) => {
    const p = window.pruefung, w = p.welt, D = w.drachen, voll = new Set(), Z = 0.5, schluessel = (x, y, z) => (Math.floor(x / Z) + 500) * 1e6 + (Math.floor(y / Z) + 500) * 1e3 + Math.floor(z / Z) + 500;
    const g = w.burg.gruppe; g.updateMatrixWorld(true);
    g.traverse((o) => {
      if (!o.isMesh || !o.geometry.getAttribute('position') || o.geometry.getAttribute('position').count < 100 || w.burg.mauern.some((m) => m.m === o) || o === w.burg.haende || [...w.burg.tiere.values()].includes(o) || o.geometry.isInstancedBufferGeometry || o.material.transparent) return;
      const P = o.geometry.getAttribute('position'), I = o.geometry.index, n = I ? I.count : P.count;
      for (let j = 0; j < (o.isInstancedMesh ? o.count : 1); j++) {
        const M = o.matrixWorld.clone(); if (o.isInstancedMesh) { const L = M.clone(); o.getMatrixAt(j, L); M.multiply(L); } const e = M.elements;
        const q = (i) => { const k = I ? I.getX(i) : i, x = P.getX(k), y = P.getY(k), z = P.getZ(k); return [0, 1, 2].map((a) => e[a] * x + e[4 + a] * y + e[8 + a] * z + e[12 + a]); };
        for (let i = 0; i < n; i += 3) { const a = q(i), b = q(i + 1), c = q(i + 2), l = Math.max(...[0, 1, 2].map((k) => Math.max(a[k], b[k], c[k]) - Math.min(a[k], b[k], c[k]))), m = Math.min(60, Math.ceil(l / Z * 1.5) + 1);
          for (let u = 0; u <= m; u++) for (let v = 0; v <= m - u; v++) { const f = u / m, h = v / m; voll.add(schluessel(...[0, 1, 2].map((k) => a[k] * (1 - f - h) + b[k] * f + c[k] * h))); } }
      }
    });
    const aus = [], netze = (F) => { const l = []; F.gruppe.traverse((o) => { if (o.isSkinnedMesh) l.push(o); }); return l; }, K = w.kamera, v = K.position.clone();
    for (const was of nurGriff ? [] : ['frontal', 'zurueck', 'links', 'rechts', 'kreis', 'tief', 'kampf']) {
      const wo = new Map(); let schlimm = 0, laeufe = 0;
      for (let mal = 0; mal < 6; mal++) {
        K.position.z = [13, 18, 24][mal % 3]; D.starte(was, K); let durch = 0;
        for (let t = 0; t < D.dauer - 0.1; t += 1 / 24) {
          D.schritt(1 / 24, K, true); if (Math.round(t * 24) % 4) continue; D.gruppe.updateMatrixWorld(true);
          for (const F of was === 'kampf' ? [D.drache, D.adler] : [D.drache]) for (const m of netze(F)) { m.skeleton.update(); const P = m.geometry.getAttribute('position');
            for (let i = 0; i < P.count; i += 7) { m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); if (voll.has(schluessel(v.x, v.y, v.z))) { durch++; const o = `${Math.round(v.x / 3) * 3}/${Math.round(v.y / 3) * 3}/${Math.round(v.z / 3) * 3}`; wo.set(o, (wo.get(o) ?? 0) + 1); } } }
        }
        if (durch) laeufe++; schlimm += durch;
      }
      aus.push(`${schlimm ? 'FEHLER' : 'ok    '} ${was}: ${laeufe} von 6 Flügen berühren etwas, ${schlimm} Punkte ${[...wo].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([o, n]) => `${o} (${n})`).join(' ')}`);
    }
    // Der Griff nach einem Kämpfer, von jeder Fläche aus, auch gegen die schwebenden Inseln
    const lauf = (n) => { for (let i = 0; i < n; i++) p.lauf(1, {}, true); };
    // In mehreren Flügelstellungen, sonst ist es Glückssache
    for (const phase of [0, 0.23, 0.47, 0.71]) for (const [x, y, b] of [[-6800, 0, 0], [-3300, 0, 0], [3300, 0, 1], [6800, 0, 1], [-5600, 2900, 3], [5600, 2900, 4], [10000, -1300, 2]]) {
      const z = p.zustand(), wo = new Map(); let durch = 0, wann = ''; D.zeit += phase;
      Object.assign(z.kaempfer[0], { x, y, boden: b, vx: 0, vy: 0 }); Object.assign(z.kaempfer[1], { x: -x, y: 0, boden: x > 0 ? 0 : 1 }); Object.assign(z, { uhr: 500, drache: 0, beute: -1, beuteZeit: 0, dracheWen: 1, drachePause: 1 }); for (const k of z.kaempfer) Object.assign(k, { lage: 0, leben: 3, prozent: 0, starre: 0, schutz: 0 }); let greift = false;
      for (let t = 0; t < 380; t++) { lauf(1); const q = p.zustand(); if (q.beute === 0) greift = true; if (t === 379 && !greift) wann = JSON.stringify([q.drache, q.drachePause, q.phase, q.uhr, q.windAn, q.kaempfer.map((k) => [k.x, k.y, k.boden, k.lage])]); if (q.drache < 74 || t % 3) continue;
        const inseln = []; w.etagen.gruppe.updateMatrixWorld(true); w.etagen.gruppe.traverse((o) => { if (o.isMesh && o.visible && o.geometry.boundingBox !== undefined) { o.geometry.computeBoundingBox(); const B = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); let s = o, da = true; while (s) { da &&= s.visible; s = s.parent; } if (da && B.max.x - B.min.x > 1 && B.max.x - B.min.x < 8) inseln.push(B.expandByScalar(-0.25)); } });
        for (const m of netze(D.drache)) { m.skeleton.update(); const P = m.geometry.getAttribute('position'); for (let i = 0; i < P.count; i += 7) { m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); if (voll.has(schluessel(v.x, v.y, v.z)) || inseln.some((B) => B.containsPoint(v))) { durch++; if (!wann) wann = `ab ${q.drache}`; const o = `${Math.round(v.x)}/${Math.round(v.y)}/${Math.round(v.z)}`; wo.set(o, (wo.get(o) ?? 0) + 1); } } } }
      aus.push(`${durch || !greift ? 'FEHLER' : 'ok    '} Griff bei ${x}/${y} (${phase}): ${greift ? '' : 'nicht gepackt, '}${durch} Punkte ${wann} ${[...wo].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([o, n]) => `${o} (${n})`).join(' ')}`);
    }
    return [`${voll.size} Zellen Mauer`, ...aus];
  }, nur === 'griff');
  console.log(r.join('\n')); await br.close(); process.exit();
}
for (const was of nur.split(',')) {
  const dauer = await s.evaluate(([w, u]) => { const p = window.pruefung, z = p.zustand(); Object.assign(z, { windAn: 1, uhr: u, spuk: 0, drache: 0, beute: -1, drachePause: 90000 }); p.welt.zeigeDrachen(w); return p.welt.drachen.dauer; }, [was, +uhr]);
  let t = 0;
  for (const [i, u] of (was === 'kampf' ? [0.12, 0.2, 0.27, 0.33, 0.45, 0.55, 0.68, 0.8] : [0.2, 0.4, 0.52, 0.6, 0.68, 0.75, 0.82, 0.9]).entries()) {
    const n = Math.round((u * dauer - t) * 48); t += n / 48;
    await s.evaluate(([n, u]) => { const p = window.pruefung, z = p.zustand(); z.uhr = u; Object.assign(z, { drache: 0, beute: -1, drachePause: 90000 }); z.kaempfer.forEach((k, i) => Object.assign(k, { x: i ? 3600 : -3600, leben: 3, prozent: 0 })); p.lauf(n, {}, true); }, [n, +uhr]);
    await s.waitForTimeout(120);
    await s.screenshot({ path: `pruefbilder/drache_${was}_${i}.png` });
  }
}
await br.close();
