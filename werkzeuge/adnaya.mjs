// Adnaya im laufenden Spiel: Haltungen, Schallwellen, Mondsturz. Aufruf: node werkzeuge/adnaya.mjs <adresse> [stufe] [breite] [hoehe]
import { starteBrowser } from './browser.mjs';
const [adresse = 'http://localhost:5173/', stufe = 'hoch', b = '960', h = '540'] = process.argv.slice(2);
const br = await starteBrowser(true), s = await (await br.newContext({ viewport: { width: +b, height: +h } })).newPage();
s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('console', (m) => { if (m.type() === 'error') console.log('FEHLER', m.text().slice(0, 300)); });
await s.addInitScript((q) => localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: ['adnaya', 'tilda'], fassung: 2, qualitaet: q, sprache: 'de' })), stufe);
await s.goto(`${adresse}?pruefen`); await s.waitForFunction('window.pruefung', null, { timeout: 60000 });
await s.evaluate(() => window.pruefung.welt.nachgeladen);
await s.evaluate(() => window.pruefung.starte('zwei'));
const foto = (n) => s.screenshot({ path: `pruefbilder/ad_${n}.png`, timeout: 60000 });
const lauf = (n, x = 0, y = 0, t = 0) => s.evaluate(([n, x, y, t]) => { window.pruefung.lauf(n, { x, y, tasten: t }); }, [n, x, y, t]);
const stelle = (a, z) => s.evaluate(([a, z]) => { const q = window.pruefung.zustand(); q.phase = 1; q.windRest = 99999; q.windLage = 0; q.geschosse.length = 0; q.kaempfer.forEach((k, i) => Object.assign(k, { x: i ? z : a, y: 0, vx: 0, vy: 0, boden: 0, lage: 0, zeit: 0, blick: i ? -1 : 1, prozent: 0, schutz: 0, super: i ? 0 : 99999, starre: 0, betaeubt: 0, laedt: 0, ladung: 0, letzteTasten: 0, angriffVorgemerkt: 0, spezialVorgemerkt: 0 })); }, [a, z]);
const nah = (an) => s.evaluate((an) => { const w = window.pruefung.welt; if (!an) { w.fest = null; return; } const m = w.figuren[0].mitte.clone(); w.fest = { auge: m.clone().add({ x: 0.5, y: 0.5, z: 4.4 }), ziel: m.clone().add({ x: 0.5, y: 0.28, z: 0 }) }; }, an);
const S = { angriff: 2, spezial: 4, schild: 8, springen: 1 };
const T = await s.evaluate(() => window.pruefung.Taste ?? null); if (T) Object.assign(S, { angriff: T.Angriff, spezial: T.Spezial, schild: T.Schild, springen: T.Springen });
const teile = (process.argv[6] ?? 'nah,kampf,super').split(',');
if (teile.includes('nah')) {
  const reihe = [['stehen', 20, 0, 0, 0], ['schild', 12, 0, 0, S.schild], ['leicht', 5, 0, 0, S.angriff], ['seite', 9, 100, 0, S.angriff], ['hoch', 7, 0, 100, S.angriff], ['tief', 7, 0, -100, S.angriff], ['trotz', 12, 0, -100, S.spezial], ['schrei', 14, 0, 0, S.spezial], ['lachen', 13, 100, 0, S.spezial], ['mondschaukel', 17, 0, 100, S.spezial], ['rennen', 26, 100, 0, 0], ['gehen', 22, 45, 0, 0]];
  for (const [n, z, x, y, t] of reihe) { await stelle(-2000, 1500); await lauf(12); await nah(false); if (t && t !== S.schild) { await lauf(1, x, y, t); await lauf(z - 1); } else await lauf(z, x, y, t); await nah(true); await lauf(1, t && t !== S.schild ? 0 : x, 0, t === S.schild ? t : 0); await foto(`nah_${n}`); }
  await nah(false);
}
if (teile.includes('kampf')) {
  await stelle(-2000, 1500); await lauf(60); await foto('ganz');
  await stelle(-2500, 1800); await lauf(20); await lauf(50, 0, 0, S.spezial); await foto('atem'); await lauf(8); await foto('schrei1'); await lauf(9); await foto('schrei2'); await lauf(6); await foto('schrei3');
  await stelle(-400, 300); await lauf(10); await lauf(1, 100, 0, S.angriff); await lauf(24, 0, 0, S.angriff); await lauf(18); await foto('wucht');
}
if (teile.includes('super')) {
  await stelle(-3000, 1800); await lauf(20); await lauf(2, 0, 0, S.schild | S.spezial); await lauf(16); await foto('s0'); await lauf(10); await foto('s1'); await lauf(24, 0, 100); await foto('s2');
  await lauf(1, 0, 0, S.angriff); await lauf(9); await foto('s3'); await lauf(16); await foto('s4'); await lauf(24); await foto('s5'); await lauf(12); await foto('s6'); for (const i of [7, 8, 9, 10]) { await lauf(i < 9 ? 3 : 7); await foto(`s${i}`); }
}
await br.close();
