// Bilder der oberen Etagen in allen Arenen: Kämpfer oben, unten und kurz vor dem Verschwinden. Aufruf: node werkzeuge/etagen.mjs [adresse] [stufe] [breite] [hoehe] [arena]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '1280', h = '720', nur] = process.argv.slice(2);
const br = await starteBrowser(true);
let fehler = 0;
for (const arena of ['dachgarten', 'leuchtturm', 'traummond', 'traeger']) {
  if (nur && nur !== arena) continue;
  const s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
  s.on('pageerror', (e) => { fehler++; console.log('FEHLER', arena, e.message); }); s.on('console', (m) => { if (m.type() === 'error') { fehler++; console.log('FEHLER', arena, m.text().slice(0, 600)); } });
  await s.addInitScript(([q, a]) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['tilda', 'onno'], fassung: 2, qualitaet: q, sprache: 'de', arena: a })), [stufe, arena]);
  await s.goto(`${adresse}?pruefen`); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForLoadState('networkidle'); await s.waitForTimeout(1500);
  await s.evaluate(() => { const p = window.pruefung; p.starte('zwei'); p.lauf(230, {}, false); });
  // Sucht den Augenblick, in dem die Etage `nr` vorn ist, und stellt beide Kämpfer darauf oder darunter
  const zeige = (nr, wann, stellen, danach, name) => s.evaluate(async ([ort, nr, wann, stellen, danach]) => {
    const p = window.pruefung, { orte } = await import('/src/regeln/etage.ts'), z = p.zustand();
    z.windLage = 0; z.windRest = 99999;
    for (let i = 0; i < 4000; i++) { const o = orte(ort, z.schritt + i)[nr]; if (wann === 'da' ? o.z === 0 && (o.rest ?? 999) > 260 : wann === 'bald' ? o.z === 0 && o.rest < 70 && o.rest > 40 : o.z < -3000 && o.z > -12000) { z.schritt += i; break; } }
    const o = orte(ort, z.schritt)[nr];
    stellen.forEach(([dx, dy], i) => Object.assign(z.kaempfer[i], { x: wann === 'fern' ? dx : o.x + dx, y: wann === 'fern' ? dy : o.y + dy, vx: 0, vy: 0, boden: -1, kante: -1, lage: 5, leben: 3, schaden: 20 }));
    p.lauf(danach, {}, true);
  }, [arena, nr, wann, stellen, danach]).then(() => s.waitForTimeout(500)).then(() => s.screenshot({ path: `pruefbilder/eta_${arena}_${name}.png` }));
  const letzte = arena === 'traummond' ? 3 : 2;
  await zeige(0, 'da', [[-300, 60], [500, 60]], 40, '1unten');
  await zeige(letzte, 'da', [[-500, 60], [600, 60]], 40, '2oben');
  await zeige(arena === 'traummond' ? 0 : 2, 'bald', [[-500, 60], [1500, -2600]], 8, '3bald');
  await zeige(arena === 'traummond' ? 0 : 2, 'fern', [[-2300, 700], [2300, 700]], 20, '4fern');
  await s.close();
}
await br.close();
console.log(fehler ? `${fehler} Fehler` : 'ok');
