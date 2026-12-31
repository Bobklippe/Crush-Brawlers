// Sucht, woher die Stärke einer Figur kommt: ändert je eine Eigenschaft und lässt sie mit denselben Startwerten gegen alle anderen antreten.
//   node werkzeuge/balance/ursache.mjs adnaya [Kämpfe je Versuch] [nur Versuche mit diesem Wort, mehrere mit | , oder „einzeln“ für jeden Angriff für sich, dahinter auf Wunsch wieder ein Wort]
// Vorher einmal `balance.mjs plan` aufrufen, das bündelt den Rechenkern.
import { cpus } from 'node:os';
import { Worker } from 'node:worker_threads';
const kern = new URL('../../.werkzeuge/balance/kern.mjs', import.meta.url).href, { daten } = await import(kern);
let [f = 'adnaya', zahl = '1000', nur = ''] = process.argv.slice(2), D = daten(), F = Object.keys(D.figuren), A = Object.keys(D.arenen), d = D.figuren[f], k = d.koerper;
const reihe = (n) => Object.keys(d).filter((x) => x.startsWith(n + ' ')).map((x) => d[x]), an = reihe('angriffe'), sp = reihe('spezial'), wu = reihe('wuerfe');
const alle = (l, tu) => l.map((a) => ({ ...a, ...tu(a) }));
const V = {
  'wie jetzt': {}, 'Gewicht -10': { gewicht: k.gewicht - 10 }, 'Gewicht +10': { gewicht: k.gewicht + 10 }, 'Lauftempo -12': { lauftempo: k.lauftempo - 12 }, 'Lauftempo +12': { lauftempo: k.lauftempo + 12 },
  'Schläge: Ende +3': { angriffe: alle(an, (a) => ({ ende: a.ende + 3 })) }, 'Schläge: Ende -3': { angriffe: alle(an, (a) => ({ ende: a.ende - 3 })) }, 'Schläge: Anlauf +1': { angriffe: alle(an, (a) => ({ anlauf: a.anlauf + 1 })) }, 'Schläge: Anlauf -1': { angriffe: alle(an, (a) => ({ anlauf: a.anlauf - 1 })) },
  'Schläge: Schaden -1': { angriffe: alle(an, (a) => ({ schaden: a.schaden - 1 })) }, 'Schläge: Schaden +1': { angriffe: alle(an, (a) => ({ schaden: a.schaden + 1 })) },
  'ein Luftsprung weniger': k.luftspruenge > 1 ? { luftspruenge: k.luftspruenge - 1 } : null, 'halb so viel Heilung': sp[5]?.sturz?.heilt ? { spezial: sp.map((s, i) => (i === 5 ? { ...s, sturz: { ...s.sturz, heilt: s.sturz.heilt >> 1 } } : s)) } : null,
  'Höhe +200': { hoehe: k.hoehe + 200 }, 'Rauswurf 10 früher': { rauswurfAb: k.rauswurfAb - 10 }, 'Rauswurf 10 später': { rauswurfAb: k.rauswurfAb + 10 }, 'Würfe: Schaden -2': { wuerfe: alle(wu, (a) => ({ schaden: a.schaden - 2 })) },
};
// „einzeln“ als drittes Wort: jeden Angriff und jedes Spezial für sich schwächen. Fällt die Siegquote stark, trägt genau dieser Angriff die Figur.
if (nur === 'einzeln') {
  for (const n in V) if (n !== 'wie jetzt') delete V[n];
  const { Schlag } = await import(new URL('../../src/regeln/angriffe.ts', import.meta.url).href), heisst = (nr) => Object.keys(Schlag).find((x) => Schlag[x] === nr) ?? `Nummer ${nr}`;
  const teil = (s) => Math.max(1, Math.round(s * 0.75)), schwach = (y) => ({ schaden: teil(y.schaden), ...(y.sturz?.aufprall && { sturz: { ...y.sturz, aufprall: { ...y.sturz.aufprall, schaden: teil(y.sturz.aufprall.schaden) } } }), ...(y.folge && { folge: { ...y.folge, schaden: teil(y.folge.schaden) } }) });
  const einer = (feld, l, i, tu) => ({ [feld]: l.map((x, j) => (i === j ? { ...x, ...tu(x) } : x)) });
  for (const [feld, l, ab] of [['angriffe', an, 0], ['spezial', sp, Schlag.SpezialStand]]) l.forEach((x, i) => {
    if (x?.schaden > 0) V[`${heisst(ab + i)}: Schaden -25 %`] = einer(feld, l, i, schwach);
    if (x?.ende > 0) V[`${heisst(ab + i)}: Ende +6`] = einer(feld, l, i, (y) => ({ ende: y.ende + 6 }));
  });
  // Geschosse haben ihren Schaden in einer eigenen Liste
  const { GESCHOSSE, Wurfding: W } = await import(new URL('../../src/regeln/angriffe.ts', import.meta.url).href);
  const arten = new Set(sp.flatMap((s) => [s?.wirft, s?.wellen, ...(s?.lawine ? [W.Hagel, W.Schornstein] : []), ...(s?.ritter ? [W.Ritter, W.Koenig] : [])]).filter((x) => x !== undefined));
  for (const i of arten) V[`Geschoss ${Object.keys(W).find((x) => W[x] === i)}: Schaden -25 %`] = { geschosse: { [i]: { schaden: Math.max(1, Math.round(GESCHOSSE[i].schaden * 0.75)) } } };
  nur = process.argv[5] ?? '';
}
const STUFEN = ['leicht', 'mittel', 'schwer'];
const andere = F.filter((x) => x !== f), Q = Array.from({ length: Number(zahl) }, (_, i) => ({ a: A[i % A.length], m: 'duell', w: i % 2 ? [f, andere[(i / 10 | 0) % andere.length]] : [andere[(i / 10 | 0) % andere.length], f], st: STUFEN[(i / 40 | 0) % 3], s: 1000 + i * 7919, gleich: true }));
const K = Array.from({ length: Math.max(1, cpus().length - 1) }, () => new Worker(new URL('arbeiter.mjs', import.meta.url), { workerData: { kern } }));
for (const [n, x] of Object.entries(V)) {
  if (!x || !new RegExp(nur || '.').test(n)) continue;
  let i = 0, sieg = 0, offen = 0; const je = {}, stufe = {}, quote = (l) => (100 * l.reduce((a, b) => a + b, 0) / l.length).toFixed(0);
  await Promise.all(K.map((w) => new Promise((fertig) => {
    w.postMessage({ setze: x.geschosse ? x : { [f]: x } }); let ab = 0;
    const los = () => { if (i >= Q.length) { w.off('message', da); return fertig(); } ab = i; i += 6; w.postMessage({ auftraege: Q.slice(ab, ab + 6) }); };
    const da = (m) => { m.aus.forEach((e, j) => { const q = Q[ab + j], ich = q.w.indexOf(f), p = e.p < 0 ? (offen++, 0.5) : e.p === ich ? 1 : 0, g = q.w[1 - ich]; sieg += p; (je[g] ??= []).push(p); (stufe[q.st] ??= []).push(p); }); los(); };
    w.on('message', da); los();
  })));
  console.log(`${n.padEnd(34)} ${(100 * sieg / Q.length).toFixed(1)} % | ${Object.entries(je).sort().map(([g, l]) => `${g} ${quote(l)}`).join(', ')} | ${STUFEN.map((s) => `${s} ${quote(stufe[s] ?? [0])}`).join(', ')} | ${offen} nicht fertig`);
}
await Promise.all(K.map((w) => w.terminate()));
