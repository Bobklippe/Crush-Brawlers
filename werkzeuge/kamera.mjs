// Prüft, dass die Figur bei jeder Bildschirmform immer im Bild bleibt, auch beim Fallen. Ausgenommen: Schwenk nach dem Wiedereinstieg und weit draußen, dort zeigt ein Schild die Richtung.
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const adresse = process.argv[2] ?? 'http://localhost:5173/';
const br = await starteBrowser(false);
const eine = async (b, h) => {
  const s = await (await br.newContext({ viewport: { width: b, height: h } })).newPage();
  await s.addInitScript(() => localStorage.setItem('crush-brawlers-einstellungen', '{"qualitaet":"niedrig"}'));
  await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 40000 });
  const r = await s.evaluate(() => {
    const p = window.pruefung, w = p.welt; p.starte(); p.lauf(150);
    let schlimm = 0, wo = null;
    const schritt = (e) => { const k = p.lauf(1, e); if ((k.lage === 7 && k.zeit < 20) || Math.abs(k.x) > 15500 || k.y < -7000) return; for (const dy of [-0.95, 0.95]) { const q = w.tilda.mitte.clone().add({ x: 0, y: dy, z: 0 }).project(w.kamera); const m = Math.max(Math.abs(q.x), Math.abs(q.y)); if (m > schlimm) { schlimm = m; wo = [k.x, k.y]; } } };
    for (const x of [100, -100]) { for (let i = 0; i < 260; i++) schritt({ x, y: i > 90 ? -100 : 0 }); for (let i = 0; i < 260; i++) schritt({ x, tasten: i % 34 < 14 ? 1 : 0 }); }
    return [+schlimm.toFixed(3), wo];
  });
  console.log(r[0] <= 1.03 ? 'ok    ' : 'FEHLER', `${b}x${h}`, 'weitester Rand', ...r);
  return r[0] <= 1.03;
};
const ok = await Promise.all([eine(1280, 720), eine(851, 393), eine(1024, 768)]);
await br.close(); process.exit(ok.every(Boolean) ? 0 : 1);
