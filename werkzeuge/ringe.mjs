// Ringlichter: Aufklappmenü im Spielerprofil (angemeldet und ohne Konto, vier Größen), Ruf am Anfang, zwei Geräte online, Rechenzeit. node werkzeuge/ringe.mjs <adresse> (Server wie bei online.mjs)
import { starteBrowser } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:5173/', br = await starteBrowser(true); let fehler = 0;
const pruefe = (ok, was) => { if (!ok) fehler++; console.log(ok ? 'gut   ' : 'FEHLER', was); };
async function auf(url, figur, ring, b = 1280, h = 720, finger = false, sprache = 'de', konto = false) {
  const s = await (await br.newContext({ viewport: { width: b, height: h }, hasTouch: finger, isMobile: finger })).newPage(); s.on('pageerror', (e) => pruefe(false, e.message));
  await s.addInitScript(([f, r, l, k]) => { if (!localStorage.getItem('crush-brawlers-einstellungen')) localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ figuren: [f, 'onno'], fassung: 2, sprache: l, ring: r })); if (k) localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: 'x', mail: 'a@b.c' })); }, [figur, ring, sprache, konto]);
  if (konto) await s.route('**/konto/**', (r) => { const w = { punkte: 1000, siege: 3, niederlagen: 2 }; r.fulfill({ headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }, json: r.request().url().endsWith('/liste') ? { zeilen: [] } : { name: 'Probe', bild: { figur: 'tilda', kleid: 0 }, werte: { tilda: w, onno: w, adnaya: w, kai: w, sojina: w }, platz: 3, schnitt: 1000, clan: null, umbenennenAb: 0, neu: [], weg: [], fehlt: [], mehr: false } }); });
  await s.goto(url); await s.waitForSelector('.titel.bereit', { timeout: 120000 }); return s;
}
for (const [b, h, finger, sprache, konto] of [[1280, 720, false, 'de', true], [851, 393, true, 'en', true], [667, 375, true, 'de', true], [768, 1024, false, 'de', true], [1280, 720, false, 'en', false]]) {
  const s = await auf(H, 'tilda', 1, b, h, finger, sprache, konto), n = `${b}${konto ? '' : '_ohne'}`;
  await s.click('.rad'); await s.waitForTimeout(400); await s.evaluate(() => [...document.querySelectorAll('dialog[open] button')].find((k) => /Mein Profil|My profile/.test(k.textContent)).click());
  await s.waitForSelector('.ringwahl .waehlt', { timeout: 6000 }).catch(async () => { await s.screenshot({ path: 'pruefbilder/ringmenue_fehlt.png' }); console.log(await s.evaluate(() => document.querySelector('dialog[open]')?.innerText.slice(0, 300) ?? 'kein Fenster')); process.exit(1); }); await s.waitForTimeout(900); await s.screenshot({ path: `pruefbilder/ringmenue_${n}_zu.png` });
  await s.evaluate(() => document.querySelector('.ringwahl .waehlt').click()); await s.waitForTimeout(500); await s.screenshot({ path: `pruefbilder/ringmenue_${n}_auf.png` });
  const eng = await s.evaluate(() => [...document.querySelectorAll('.ringwahl button')].flatMap((k) => { const r = k.getBoundingClientRect(), t = k.querySelector('span'); return r.height < 40 || r.right > innerWidth || t.scrollWidth > t.clientWidth + 1 ? [k.textContent] : []; })); pruefe(!eng.length, `${n}: Menü passt ${eng}`);
  await s.keyboard.press('ArrowDown'); await s.keyboard.press('ArrowDown'); await s.keyboard.press('ArrowDown'); await s.keyboard.press('Enter'); await s.waitForTimeout(300);
  const r = await s.evaluate(() => [JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')).ring, document.querySelector('.ringliste').hidden, !!document.querySelector('dialog[open]')]); pruefe(r[0] === 4 && r[1] && r[2], `${n}: mit Tasten gewählt ${r}`);
  await s.keyboard.press('Enter'); await s.keyboard.press('Escape'); pruefe(await s.evaluate(() => document.querySelector('.ringliste').hidden && !!document.querySelector('dialog[open]')), `${n}: Escape schließt nur das Menü`);
  await s.context().close();
}
const p = await auf(`${H}?pruefen&beobachten`, 'tilda', 7); await p.waitForTimeout(3000);
await p.evaluate(() => { pruefung.starte('computer'); pruefung.lauf(45); }); await p.screenshot({ path: 'pruefbilder/ring_ruf.png' }); pruefe((await p.evaluate(() => netz().ringe.slice(0, 2).join())) === '7,1', 'Computer hat die Lichtwand');
const zeit = await p.evaluate(() => { gruppe(6, undefined, [6, 7, 8, 9, 10, 3]); pruefung.lauf(300, {}, false); const w = pruefung.welt, gl = w.r.getContext(), px = new Uint8Array(4), miss = () => { const t = performance.now(); for (let i = 0; i < 120; i++) { pruefung.lauf(1); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - t) / 120; }, echt = w.ringe.schritt, m = [[], []];
  for (let k = 0; k < 3; k++) { w.ringe.schritt = echt; m[0].push(miss()); w.ringe.schritt = () => 0; w.ringe.saetze.forEach((s) => { s.ring.visible = s.wand.visible = false; }); m[1].push(miss()); } return m.map((x) => x.map((y) => y.toFixed(2)).join(' ')); }); console.log('Millisekunden je Bild zu sechst, mit Ringen | ohne:', zeit.join(' | ')); await p.context().close();
const a = await auf(`${H}?beobachten`, 'tilda', 6); await a.click('.titel .online'); await a.waitForSelector('.plaetze8');
const b = await auf(await a.evaluate(() => location.href), 'sojina', 9); await a.waitForFunction(() => netz().lobby?.leute.length === 2);
await a.click('.raum .kampflos'); await b.waitForSelector('.regeln'); await b.click('.raum .kampflos'); await a.waitForSelector('.raum .kampflos:not(:disabled)'); await a.click('.raum .kampflos');
for (const [s, n] of [[a, 'A'], [b, 'B']]) { await s.waitForFunction(() => netz().laeuft, null, { timeout: 30000 }); await s.waitForTimeout(2500); const r = await s.evaluate(() => netz().ringe.slice(0, 2).join()); pruefe(r === '6,9', `${n} sieht beide Ringe: ${r}`); await s.screenshot({ path: `pruefbilder/ring_online_${n}.png` }); }
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
