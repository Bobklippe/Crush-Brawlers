// Skins nur aus ihrem Code im Kampf ansehen, viele auf einem Bogen: stehen, rennen, fliegen oder springen, Spezial.
// Aufruf: SEITE=http://localhost:5173/ node werkzeuge/skinkampf.mjs <figur> <bild> <Code> [<Code> …]   Beispiel-Code: Haare_J.Extra_IK
import { starteBrowser } from './browser.mjs';
const [f, name, ...codes] = process.argv.slice(2), H = process.env.SEITE ?? 'http://localhost:5173/', br = await starteBrowser(), bilder = [];
for (const code of codes) {
  const s = await (await br.newContext({ viewport: { width: 1100, height: 620 }, deviceScaleFactor: 1.5 })).newPage(); s.on('pageerror', (e) => console.log('FEHLER', code, e.message));
  await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 90000 });
  await s.evaluate(([f, code]) => { const e = JSON.parse(localStorage.getItem('crush-brawlers-einstellungen') ?? '{}'); e.figuren = [f, 'tilda']; e.skin = { ...e.skin, [f]: { id: 'probe', code } }; localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify(e)); }, [f, code]);
  await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung, null, { timeout: 90000 });
  let da = false; for (let i = 0; i < 40 && !da; i++) { da = await s.evaluate((c) => { pruefung.lauf(1); return [...pruefung.welt.gebaut].some(([n, x]) => x.gruppe.visible && n.includes(c)); }, code); await s.waitForTimeout(250); }
  if (!da) console.log('FEHLER trägt nicht', code);
  await s.evaluate(() => { pruefung.starte('computer'); pruefung.lauf(200); });
  for (const [was, n, e] of [['steht', 10, {}], ['rennt', 22, { x: 100 }], ['spezial', 15, { tasten: 4 }], ['warte', 40, {}], ['springt', 1, { tasten: 1 }], ['springt', 16, {}], ['luft', 26, { tasten: 1, x: 40 }]]) {
    await s.evaluate(([n, e]) => pruefung.lauf(n, e), [n, e]); if (was === 'springt' || was === 'warte') continue;
    // Ausschnitt um die Figur
    const m = await s.evaluate((c) => { const x = [...pruefung.welt.gebaut].find(([n, x]) => x.gruppe.visible && n.includes(c))?.[1]; if (!x) return { x: 550, y: 310 }; const v = x.gruppe.position.clone(); v.y += 1.1; v.project(pruefung.welt.kamera); return { x: (v.x + 1) * 550, y: (1 - v.y) * 310 }; }, code);
    bilder.push([`${was} ${code}`, (await s.screenshot({ type: 'jpeg', quality: 90, clip: { x: Math.max(0, Math.min(680, m.x - 210)), y: Math.max(0, Math.min(240, m.y - 190)), width: 420, height: 380 } })).toString('base64')]);
  }
  await s.context().close();
}
const b = await br.newPage(); await b.setViewportSize({ width: 1800, height: 500 });
await b.setContent(`<!doctype html><body style="margin:0;align-content:start;background:#222;color:#fff;font:12px sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:3px">${bilder.map(([t, d]) => `<div style="position:relative;overflow:hidden"><img style="width:100%;display:block" src="data:image/jpeg;base64,${d}"><span style="position:absolute;left:4px;top:2px;text-shadow:0 0 3px #000">${t}</span></div>`).join('')}`); await b.waitForTimeout(300);
await b.screenshot({ path: `pruefbilder/${name}.png`, fullPage: true }); await br.close(); console.log(`pruefbilder/${name}.png`);
