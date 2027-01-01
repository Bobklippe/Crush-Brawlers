// Leuchtspur und Geschoss jeder Figur in allen Vorschlägen, im laufenden Kampf. Aufruf: node werkzeuge/spuren.mjs [figur …]  ->  pruefbilder/spuren_<figur>.png
// Oben der Schlag, unten das Geschoss. Links wie im Spiel, danach die fünf Vorschläge.
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', wen = process.argv.slice(2), br = await starteBrowser();
for (const f of wen.length ? wen : ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
  const oben = [], unten = [];
  for (const n of ['', 0, 1, 2, 3, 4]) {
    const k = await br.newContext({ viewport: { width: 640, height: 480 } }), s = await k.newPage(); s.on('pageerror', (e) => console.log('FEHLER', f, n, e.message));
    await s.addInitScript(([f, c]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, qualitaet: 'hoch', skin: c ? { [f]: { id: 'x', code: c } } : {} })), [f, n === '' ? '' : `Spur_idee${n}.Wurf_idee${n}`]);
    await s.goto(`${H}?pruefen`); await s.waitForFunction(() => window.pruefung, null, { timeout: 90000 });
    for (let i = 0; i < 60; i++) { if (await s.evaluate((n) => { pruefung.lauf(1); return n === '' || !!pruefung.welt.figuren[0].wurfstil; }, n)) break; await s.waitForTimeout(250); }
    const zeig = async (taste, x, warte, nachher) => {
      await s.evaluate(([taste, x, warte, n]) => { pruefung.starte('zwei'); pruefung.lauf(230, {}, false); pruefung.lauf(3, { tasten: taste, x }); const w = pruefung.welt, V = w.figuren[0].gruppe.position.constructor, k = pruefung.zustand().kaempfer[0]; w.fest = { auge: new V(k.x / 1000 + 1, 1.5, 6), ziel: new V(k.x / 1000 + 1, 1.15, 0) }; pruefung.lauf(warte); }, [taste, x, warte, n]);
      return (await s.screenshot({ type: 'jpeg', quality: 85, clip: { x: 0, y: 30, width: 640, height: 350 } })).toString('base64');
    };
    oben.push(await zeig(2, 100, f === 'adnaya' ? 6 : 10)); unten.push(await zeig(4, 0, f === 'kai' ? 24 : 20)); await k.close();
  }
  const b = await br.newPage(); await b.setViewportSize({ width: 1920, height: 356 });
  await b.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(6,1fr);gap:2px;background:#fff">${[...oben, ...unten].map((d) => `<img style="width:100%;display:block" src="data:image/jpeg;base64,${d}">`).join('')}`);
  await b.screenshot({ path: `pruefbilder/spuren_${f}.png` }); await b.close(); console.log(f);
}
await br.close();
