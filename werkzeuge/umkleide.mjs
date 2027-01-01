// Skin und Farbe in Sammlung und Lobby mit zwei Geräten. Aufruf: node werkzeuge/umkleide.mjs [adresse] [handy] (Server wie bei online.mjs)  ->  pruefbilder/umkleide_….png
import { starteBrowser } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', handy = process.argv[3] === 'handy', br = await starteBrowser(true), n = handy ? 'handy_' : '';
const SKINS = [['sojina', 'Helm', 'Krone_I.Haare_J.Farbe_idee1'], ['tilda', 'Grün', 'Kopfschmuck_I.Oberteil_J.Ruecken_K.Farbe_idee1'], ['tilda', 'Blau', 'Haare_I.Oberteil_K.Farbe_idee2']];
let fehler = 0; const pruefe = (ok, was) => { if (!ok) fehler++; console.log(ok ? 'gut   ' : 'FEHLER', was); };
async function auf(url, figur, skin) {
  const s = await (await br.newContext({ viewport: handy ? { width: 844, height: 390 } : { width: 1280, height: 720 }, hasTouch: handy, locale: 'de-DE' })).newPage();
  s.on('pageerror', (e) => pruefe(false, e.message)); s.on('console', (m) => { if (/Skinbild|WebGL|THREE/.test(m.text())) console.log(m.text().slice(0, 300)); });
  await s.addInitScript(([f, k]) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'tilda'], fassung: 2, sprache: 'de', skin: k ? { [f]: { id: 'x', code: k } } : {} })); }, [figur, skin]);
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 90000 });
  await s.evaluate((l) => new Promise((gut, schlecht) => { const a = indexedDB.open('crush-skins', 1); a.onupgradeneeded = () => a.result.createObjectStore('skins', { keyPath: 'id' }); a.onerror = schlecht; a.onsuccess = () => { const t = a.result.transaction('skins', 'readwrite'); l.forEach(([figur, name, code], i) => t.objectStore('skins').put({ id: `p${i}`, figur, name, code, thema: '', nach: '', teile: {}, bild: '', zeit: i + 1 })); t.oncomplete = () => { a.result.close(); gut(); }; }; }), SKINS);
  return s;
}
const a = await auf(`${H}?beobachten`, 'tilda', ''), bild = (s, name) => s.screenshot({ path: `pruefbilder/umkleide_${n}${name}.png` });
await a.click('.held .sammlungsknopf'); await a.waitForSelector('.skinwahl .skin >> nth=2'); await a.click('.skinwahl .skin >> nth=2');
const daten = (s, wo) => s.waitForFunction((w) => { const l = [...document.querySelectorAll(w)]; return l.length && l.every((e) => e.style.backgroundImage.includes('data:')); }, wo, { timeout: 60000 }).then(() => true, () => false);
pruefe(await daten(a, '.sammlung .design'), 'acht Farben zeigen den Skin'); await bild(a, '1_sammlung');
await a.click('.sammlung .design >> nth=3'); await a.waitForTimeout(900); await bild(a, '2_farbe'); await a.click('.sammlung .kampflos');
await a.click('.titel .online'); await a.waitForSelector('.plaetze8');
const b = await auf(await a.evaluate(() => location.href), 'sojina', SKINS[0][2]);
await a.waitForFunction(() => window.netz().lobby?.leute.length === 2);
pruefe(await daten(a, '.plaetze8 .crushbild'), 'A sieht beide Skins'); pruefe(await daten(b, '.plaetze8 .crushbild'), 'B sieht beide Skins'); await bild(a, '3_lobby');
await b.click('.platz.ich .crushbild'); await b.waitForSelector('.sammlung.umkleide'); await bild(b, '4_umkleide');
await b.click('.sammlung .karte.tilda'); await b.waitForTimeout(500); await b.click('.skinwahl .skin >> nth=2'); await b.waitForTimeout(300); await b.click('.sammlung .design >> nth=3');
pruefe(await a.waitForFunction(() => window.netz().lobby.leute[1].figur === 'tilda' && window.netz().lobby.leute[1].kleid === 3, null, { timeout: 5000 }).then(() => true, () => false), 'A sieht den Wechsel sofort');
pruefe(await b.locator('.sammlung.umkleide').isVisible(), 'B bleibt in der Umkleide'); await b.click('.sammlung .kampflos'); pruefe(await b.locator('.raum .plaetze8').isVisible(), 'zurück in der Lobby');
await a.click('.raum .kampflos'); await b.waitForSelector('.regeln'); await daten(a, '.chip > i'); await bild(a, '5_kampfseite');
const start = a.waitForFunction(() => window.netz().laeuft, null, { timeout: 30000 });
await b.click('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)'); await a.click('.raum .kampflos'); await start; await a.waitForTimeout(7000); await bild(a, '6_kampf');
const koepfe = await a.evaluate(() => [...document.querySelectorAll('.bildnis')].filter((e) => e.offsetParent).map((e) => e.style.backgroundImage.length)); pruefe(koepfe.length >= 2 && koepfe.every((l) => l > 500), `Köpfe im Kampf zeigen den Skin: ${koepfe}`);
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
