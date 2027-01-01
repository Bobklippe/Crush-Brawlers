// Kleine Bilder aller Skin-Teile für die Auswahl im Editor. Nach jedem neuen Teil laufen lassen. Aufruf: node werkzeuge/teilebilder.mjs [figur …]  ->  public/teile/<figur>/<Netz_Buchstabe>.webp
import { mkdirSync, writeFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', wen = process.argv.slice(2), br = await starteBrowser();
for (const f of wen.length ? wen : ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
  const s = await (await br.newContext({ viewport: { width: 480, height: 480 } })).newPage(); s.on('pageerror', (e) => console.log('FEHLER', e.message));
  await s.goto(`${H}diashow.html?figur=${f}&bauen&pruefen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1500);
  const bilder = await s.evaluate(async (f) => {
    const { ABSCHNITTE } = await import('/src/diashow/abschnitte.ts'), { gebaut, fertige } = await import('/src/diashow/anprobe.ts'), { SAMMLUNGEN } = await import('/src/diashow/sammlung.ts');
    const S = SAMMLUNGEN.find((x) => x.figur === f), grund = window.skineditor.wahl, aus = [];
    const WIE = { gesicht: [0.3, 1.25], haare: [0.75, 1.2], kopf: [0.45, 1.7], ober: [0.35, 1.05], unter: [0.35, 1.1], schuhe: [0.6, 1.2], waffe: [0.55, 1.12], ruecken: [Math.PI - 0.55, 1.25], extra: [0.4, 1.5], farbe: [0.35, 1] };
    for (const a of ABSCHNITTE) { const w = a.id === 'waffe' && f === 'sojina' ? [0.9, 0.55, 0.22] : WIE[a.id]; if (!w) continue; const l = new Map(); for (let i = 0; i < 5; i++) { const g = gebaut(f, a.id, i); if (g) l.set(g.join('_'), g); } for (const x of fertige(S, a.id)) l.set(`${x.teil.netz}_${x.buchstabe}`, [x.teil.netz, x.buchstabe]);
      for (const [n, g] of l) aus.push([n, window.diashow.teilbild({ ...grund, [g[0]]: g[1] }, n, ...w)]); }
    return aus;
  }, f);
  mkdirSync(`public/teile/${f}`, { recursive: true });
  let kb = 0; for (const [n, d] of bilder) { const b = Buffer.from(d.split(',')[1], 'base64'); kb += b.length / 1024; writeFileSync(`public/teile/${f}/${n}.webp`, b); }
  console.log(f, bilder.length, 'Bilder', Math.round(kb), 'KB'); await s.context().close();
}
await br.close();
