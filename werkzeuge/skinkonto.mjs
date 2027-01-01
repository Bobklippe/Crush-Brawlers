// Eigene Skins im Konto: ein Gerät speichert, ein neues Gerät mit demselben Konto hat sie, Löschen und Ändern kommen an, Fremde sehen nichts.
// Nur lokal benutzen, die Testkonten werden am Ende gelöscht. Aufruf: SEITE=http://localhost:5173/ SERVER=http://localhost:8787 node werkzeuge/skinkonto.mjs
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const H = process.env.SEITE ?? 'http://localhost:5173/', S = process.env.SERVER ?? 'http://localhost:8787', nr = Date.now() % 100000, mail = `skin${nr}@example.org`, PASS = 'probe-passwort';
if (!/localhost/.test(S)) throw new Error('Nur lokal prüfen');
let fehler = 0;
const pruefe = (n, ok, m = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(m)); if (!ok) fehler++; };
const br = await starteBrowser(true);
const geraet = async () => {
  const c = await br.newContext({ viewport: { width: 1280, height: 720 } });
  if (S !== 'http://localhost:8787') await c.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) }));
  // Genau die Module, die die Seite schon benutzt. Nach einer Änderung hängt Vite eine Zeit an die Adresse, ohne sie wäre es ein zweites Exemplar
  await c.addInitScript(() => { performance.setResourceTimingBufferSize(5000); window.modul = (n) => import(performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.includes(`${n}.ts`)).at(-1)); });
  const s = await c.newPage(); s.on('pageerror', (e) => pruefe('Seite ohne Fehler', false, e.message)); s.on('dialog', (d) => void d.accept());
  await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 90000 }); return s;
};
const an = (s, m, name) => s.evaluate(async ([m, p, name]) => { const { konto } = await window.modul('netz/konto'), { gleicheAb } = await window.modul('src/skins'); await konto.anmelden(m, p, name, name ? { figur: 'tilda', kleid: 0 } : undefined); return gleicheAb(); }, [m, PASS, name]);
const liste = (s) => s.evaluate(async () => (await (await window.modul('src/skins')).skinsVon('tilda')).map((x) => ({ id: x.id, name: x.name, code: x.code, bild: x.bild.length, zeit: x.zeit })));
const ab = (s) => s.evaluate(async () => (await window.modul('src/skins')).gleicheAb());
const a = await geraet();
await a.goto(`${H}diashow.html?figur=tilda&bauen`); await a.waitForSelector('.bereit', { timeout: 90000 }); await a.waitForTimeout(1500);
const baue = async (n, name) => { await a.evaluate((n) => document.querySelectorAll('details[data-id=haare] .wahl button:not(.nuridee):not([data-grund])')[n]?.click(), n); await a.fill('[data-feld=name]', name); await a.click('[data-skin=speichern]'); await a.waitForTimeout(1500); return a.textContent('.skinmeldung'); };
const m1 = await baue(1, 'Vorher'); pruefe('Ohne Konto: Hinweis, dass er nur hier liegt', /Nur auf|Only on/.test(m1), m1);
pruefe('Anmelden sichert auch ältere Skins', await an(a, mail, `Skin ${nr}`));
await a.click('[data-oeffne=""]'); const m2 = await baue(2, 'Nachher'); pruefe('Mit Konto: Meldung sagt es', /Konto|account/.test(m2) && !/Noch nicht|Not in/.test(m2), m2);
const da = await liste(a); pruefe('Zwei Skins auf dem ersten Gerät', da.length === 2 && da.every((x) => x.bild > 500 && x.code), da);
const b = await geraet(); await an(b, mail);
pruefe('Neues Gerät hat genau dieselben', JSON.stringify(await liste(b)) === JSON.stringify(da), await liste(b));
await b.evaluate(async () => { const m = await window.modul('src/skins'), l = await m.skinsVon('tilda'); await m.speichereSkin({ ...l[0], name: 'Umbenannt' }); await m.loescheSkin(l[1]); });
pruefe('Zweites Gerät lädt hoch', await ab(b)); await ab(a);
const nach = await liste(a); pruefe('Ändern und Löschen kommen auf dem ersten an', nach.length === 1 && nach[0].name === 'Umbenannt', nach);
await ab(b); pruefe('Gelöschtes bleibt gelöscht', (await liste(b)).length === 1);
// Ein anderes Konto auf demselben Gerät
await b.evaluate(async () => (await window.modul('netz/konto')).konto.abmelden()); await an(b, `x${mail}`, `Fremd ${nr}`);
pruefe('Anderes Konto am selben Gerät sieht sie nicht', (await liste(b)).length === 0);
const c = await geraet(); await an(c, `x${mail}`); pruefe('Und bekommt sie auch online nicht', (await liste(c)).length === 0);
// Falsches nimmt der Server nicht an
const mist = await a.evaluate(async () => { const { konto } = await window.modul('netz/konto'), g = { id: 'q1', figur: 'tilda', name: 'x', thema: '', nach: '', teile: {}, code: 'A_B', bild: '', zeit: 5 }; const r = []; for (const x of [{ bild: 'url(x)' }, { code: '<b>' }, { figur: 'x' }, { bild: `data:image/png;base64,${'A'.repeat(210000)}` }]) r.push(await konto.legeSkin({ ...g, ...x }).then(() => 'an', (e) => e.grund)); return r; });
pruefe('Kaputte Skins lehnt der Server ab', mist.every((x) => x === 'eingabe'), mist);
for (const s of [a, b]) pruefe('Testkonto gelöscht', await s.evaluate(async (p) => { const { konto } = await window.modul('netz/konto'); await konto.loesche(p); return !konto.angemeldet; }, PASS));
await br.close(); console.log(fehler ? `${fehler} Fehler` : 'alles gut'); process.exit(fehler ? 1 : 0);
