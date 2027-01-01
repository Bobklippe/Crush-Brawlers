// Vergleicht ganze Änderungspakete für mehrere Figuren zugleich, zum schnellen Herantasten. Ändert nichts am Spiel.
//   node werkzeuge/balance/probe.mjs <pakete.json> [Kämpfe je Paket, sonst 4000] [nur Pakete mit diesem Wort]
// Datei: { "Name": { "nach": "anderes Paket als Grundlage", "kai": { "angriffe.2.schaden": 6, "steckt": [..], "gewicht": 110 }, "geschosse": { "6": { "schaden": 4 } } } }
// Eine sture Masche statt Kämpfen: STUR="kai:LuftNeutral 2600 vor", mehrere mit Komma (Namen wie in `balance.mjs unfair`).
// Alle Pakete bekommen dieselben Kämpfe. Andere Kämpfe zum Bestätigen: SAAT=2. Andere Stufen: STUFEN=sehrleicht. Vorher einmal `balance.mjs plan` aufrufen, das bündelt den Rechenkern.
import { readFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { Worker } from 'node:worker_threads';
import { modell, paare } from './modell.mjs';
const kern = new URL('../../.werkzeuge/balance/kern.mjs', import.meta.url).href, { daten, MODI } = await import(kern);
const [datei, zahl = '4000', nur = ''] = process.argv.slice(2), P = JSON.parse(readFileSync(datei, 'utf8')), N = Number(zahl), D = daten().figuren, F = Object.keys(D), A = Object.keys(daten().arenen), STUFEN = (process.env.STUFEN ?? 'leicht,mittel,schwer').split(',');

/** Legt die Pakete übereinander, das spätere gewinnt. */
function voll(n) {
  const { nach, ...x } = P[n] ?? (() => { throw new Error(`Paket fehlt: ${n}`); })(), b = nach ? voll(nach) : {};
  for (const [f, w] of Object.entries(x)) { b[f] = { ...b[f] }; for (const [k, v] of Object.entries(w)) b[f][k] = f === 'geschosse' ? { ...b[f][k], ...v } : v; }
  return b;
}
function baue(n) {
  const aus = {};
  for (const [f, w] of Object.entries(voll(n))) {
    if (f === 'geschosse') { aus[f] = w; continue; }
    if (!D[f]) throw new Error(`Figur fehlt: ${f}`);
    const z = aus[f] = {};
    for (const [k, v] of Object.entries(w)) {
      const weg = k.split('.');
      if (weg.length === 1) { if (k !== 'steckt' && !(k in D[f].koerper)) throw new Error(`Wert fehlt: ${f}.${k}`); z[k] = v; continue; }
      const feld = weg.shift();
      z[feld] ??= structuredClone(Object.keys(D[f]).filter((y) => y.startsWith(feld + ' ')).map((y) => D[f][y]));
      let o = z[feld]; while (weg.length > 1) o = o[weg.shift()];
      if (!(weg[0] in o)) throw new Error(`Wert fehlt: ${f}.${k}`);
      o[weg[0]] = v;
    }
  }
  return aus;
}
let saat = (Number(process.env.SAAT) || 1) * 7654321;
const zufall = () => { saat = (Math.imul(saat, 1664525) + 1013904223) >>> 0; return saat / 4294967296; };
const mische = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
// Hälfte Duelle, jeder gleich oft gegen jeden. Andere Hälfte alle Gruppen reihum
const Q = [], paar = F.flatMap((f, i) => F.slice(i + 1).map((g) => [f, g])), gruppen = Object.keys(MODI).filter((m) => m !== 'duell');
for (let i = 0; i < N >> 1; i++) {
  const r = Math.floor(i / paar.length);
  Q.push({ a: A[r % A.length], m: 'duell', w: r % 2 ? paar[i % paar.length] : [...paar[i % paar.length]].reverse(), st: STUFEN[Math.floor(r / A.length) % 3], s: 1 + Math.floor(zufall() * 9e8), gleich: true });
  const m = gruppen[i % gruppen.length]; let w = mische(F); while (w.length < MODI[m].length) w = w.concat(mische(F));
  Q.push({ a: A[Math.floor(i / gruppen.length) % A.length], m, w: mische(w.slice(0, MODI[m].length)), st: STUFEN[Math.floor(zufall() * 3)], s: 1 + Math.floor(zufall() * 9e8), gleich: true });
}
const K = Array.from({ length: Math.max(1, cpus().length - 1) }, () => new Worker(new URL('arbeiter.mjs', import.meta.url), { workerData: { kern } }));
const namen = Object.keys(P).filter((n) => new RegExp(nur || '.').test(n)), pakete = namen.map(baue);
const maschen = (process.env.STUR ?? '').split(',').filter(Boolean).map((x) => x.split(':'));
if (maschen.length) { Q.length = 0; for (let i = 0; i < N; i++) { const [f, stur] = maschen[i % maschen.length], r = Math.floor(i / maschen.length), andere = F.filter((g) => g !== f); Q.push({ a: A[Math.floor(r / 4) % A.length], m: 'duell', w: [f, andere[r % andere.length]], st: 'schwer', s: 1 + Math.floor(zufall() * 9e8), gleich: true, stur }); } }
for (const [nr, n] of namen.entries()) {
  const E = new Array(Q.length); let i = 0;
  await Promise.all(K.map((k) => new Promise((fertig, weg) => {
    let ab = 0;
    const los = () => { if (i >= Q.length) { k.off('message', da); k.off('error', weg); return fertig(); } ab = i; i += 6; k.postMessage({ auftraege: Q.slice(ab, ab + 6) }); };
    const da = (m) => { m.aus.forEach((e, j) => { E[ab + j] = { ...Q[ab + j], ...e }; }); los(); };
    k.on('message', da); k.on('error', weg); k.postMessage({ setze: pakete[nr] }); los();
  })));
  if (maschen.length) { console.log(n); for (const [f, stur] of maschen) { const l = E.filter((e) => e.w[0] === f && e.stur === stur), q = (x) => (100 * x.reduce((s, e) => s + (e.p === 0 ? 1 : e.p < 0 ? 0.5 : 0), 0) / x.length).toFixed(0); console.log(`  ${f} ${stur}: ${q(l)} % | ${F.filter((g) => g !== f).map((g) => `${g} ${q(l.filter((e) => e.w[1] === g))}`).join(', ')}`); } continue; }
  const duelle = E.filter((e) => e.m === 'duell' && e.p >= 0), rest = E.filter((e) => e.m !== 'duell'), d = (x) => { const l = duelle.filter((e) => e.w.includes(x)), p = l.filter((e) => e.w[e.p] === x).length / l.length; return { p: 100 * p, b: 196 * Math.sqrt(p * (1 - p) / l.length) }; }, g = modell(rest, MODI), z = (x) => x.toFixed(0).padStart(3), S = STUFEN.map((s) => modell(E.filter((e) => e.st === s), MODI));
  const fehler = Math.sqrt(F.flatMap((f) => [d(f).p, g(f).p]).reduce((s, p) => s + (p - 50) ** 2, 0) / (2 * F.length));
  console.log(`${n} | Abweichung ${fehler.toFixed(1)} | ${E.filter((e) => e.p < 0).length} nicht fertig`);
  for (const f of F) {
    const je = gruppen.map((m) => `${m} ${z(modell(rest.filter((e) => e.m === m), MODI)(f).p)}`);
    console.log(`  ${f.padEnd(7)} Duell ${z(d(f).p)} ±${d(f).b.toFixed(0)}  Gruppe ${z(g(f).p)} ±${g(f).b.toFixed(0)}  Können ${S.map((s) => z(s(f).p)).join('')}  | ${je.join(' ')}`);
  }
  const schief = paare(E).filter((x) => Math.abs(x.p - 50) > 9).sort((x, y) => Math.abs(y.p - 50) - Math.abs(x.p - 50));
  console.log(`  schief: ${schief.slice(0, 5).map((x) => `${x.f}-${x.g} ${x.p.toFixed(0)}`).join(', ') || 'nichts'}`);
}
await Promise.all(K.map((k) => k.terminate()));
