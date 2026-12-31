// Balancing mit Voranalyse. Regelwerk: werkzeuge/balance/REGELWERK.md
//   node werkzeuge/balance.mjs plan              was hat sich geändert, wer muss gegen wen, wo, in welchen Modi, und wie lange dauert das
//   node werkzeuge/balance.mjs klein             führt genau diesen Plan aus (Minuten)
//   node werkzeuge/balance.mjs selbst [kämpfe]   nur messen: jede Figur selbst, menschenähnlich gespielt, getrennt nach Können, mit Tabelle jeder gegen jeden
//   node werkzeuge/balance.mjs unfair [figur]    sucht Endlos-Kombos und sture Maschen, gegen die man sich kaum wehren kann
//   node werkzeuge/balance.mjs gross [stunden]   Stichproben über alles, schlägt Computereifer und Gruppenwerte vor (ändert nichts), prüft die Vorschläge mit neuen Kämpfen (über Nacht)
//   node werkzeuge/balance.mjs uebernimm         schreibt die bestätigten Vorschläge in werte.ts
//   node werkzeuge/balance.mjs merke             merkt sich den jetzigen Stand als gemessen
//   node werkzeuge/balance.mjs echt              Zusatzsignal: echte Online-Kämpfe
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { rolldown } from 'rolldown';
import { BAND, klar, modell as rechne, paare, urteil } from './balance/modell.mjs';
import { abdruck, plane, vertreter } from './balance/plan.mjs';

const W = new URL('..', import.meta.url), datei = (p) => new URL(p, W), pfad = (p) => fileURLToPath(datei(p)), lies = (p, sonst) => (existsSync(datei(p)) ? JSON.parse(readFileSync(datei(p), 'utf8')) : sonst);
const [befehl = 'plan', wert] = process.argv.slice(2), ORDNER = '.werkzeuge/balance/', STAND = 'werkzeuge/balance/stand.json';
mkdirSync(datei(ORDNER), { recursive: true });
const buendel = await rolldown({ input: pfad('werkzeuge/balance/kern.ts') });
await buendel.write({ file: pfad(ORDNER + 'kern.mjs'), format: 'esm' });
const kernort = datei(ORDNER + 'kern.mjs').href, { daten, EIFER, MODI, VARIANTEN } = await import(kernort);
const T = lies('werkzeuge/balance/tabelle.json'), D = daten(), F = Object.keys(D.figuren), A = Object.keys(D.arenen), M = Object.keys(MODI), STUFEN = ['leicht', 'mittel', 'schwer'], modell = (E) => rechne(E, MODI);
for (const [art, da] of [['figuren', F], ['arenen', A]]) for (const n of da) if (!T[art][n]) { console.log(`STOPP: ${n} fehlt in werkzeuge/balance/tabelle.json (${art}). Erst eintragen.`); process.exit(1); }
const name = (n) => T.figuren[n]?.name ?? T.arenen[n]?.name ?? n;
const uhr = lies(ORDNER + 'uhr.json', { ms: 32 });
const dauer = (n) => { const s = n * uhr.ms / 1000; return s < 90 ? `${Math.ceil(s / 5) * 5} Sekunden` : s < 5400 ? `${Math.ceil(s / 60)} Minuten` : `${(s / 3600).toFixed(1)} Stunden`; };

// ---------------------------------------------------------------- Rechnen auf allen Kernen bis auf einen
const KERNE = Math.max(1, Math.min(cpus().length - 1, Number(process.env.KERNE) || 99)), bilanz = { n: 0, zeit: 0 };
let knechte = [];
const starte = () => { knechte = Array.from({ length: KERNE }, () => new Worker(datei('werkzeuge/balance/arbeiter.mjs'), { workerData: { kern: kernort } })); };
const setze = (x) => knechte.forEach((k) => k.postMessage({ setze: x }));
async function spiele(auftraege) {
  const t0 = performance.now(), aus = new Array(auftraege.length); let i = 0;
  await Promise.all(knechte.map((k) => new Promise((fertig, weg) => {
    let ab = 0;
    const naechstes = () => { if (i >= auftraege.length) { k.off('message', da); k.off('error', weg); fertig(); return; } ab = i; i += 6; k.postMessage({ auftraege: auftraege.slice(ab, ab + 6) }); };
    const da = (n) => { n.aus.forEach((e, j) => { aus[ab + j] = { ...auftraege[ab + j], ...e }; }); naechstes(); };
    k.on('message', da); k.on('error', weg); naechstes();
  })));
  bilanz.n += aus.length; bilanz.zeit += performance.now() - t0; return aus;
}
let saat = Number(process.env.SAAT) || (Date.now() % 1e6) * 7;
const zufall = () => { saat = (Math.imul(saat, 1664525) + 1013904223) >>> 0; return saat / 4294967296; };
const mische = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
/** Zieht Kämpfe: Jede geprüfte Figur kommt reihum dran, Arena, Modus, Gegner und Stufe sind gelost. Die Hälfte sind Duelle. */
function ziehe(l, n, gleich) {
  const ohne = l.modi.filter((m) => m !== 'duell'), aus = [], orte = [], modi = [], reihe = (vorrat, quelle) => { if (!vorrat.length) vorrat.push(...mische(quelle)); return vorrat.pop(); };
  for (let i = 0; i < n; i++) {
    const m = l.modi.includes('duell') && (!ohne.length || zufall() < 0.5) ? 'duell' : reihe(modi, ohne), zahl = MODI[m].length, ich = l.wer[i % l.wer.length];
    let topf = mische(l.gegen.filter((x) => x !== ich)); while (topf.length < zahl - 1) topf = topf.concat(mische([...new Set([...l.gegen, ich])]));
    aus.push({ a: reihe(orte, l.wo), m, w: mische([ich, ...topf.slice(0, zahl - 1)]), st: STUFEN[Math.floor(zufall() * 3)], s: 1 + Math.floor(zufall() * 9e8), gleich });
  }
  return aus;
}
/** Misst in Portionen und hört auf, sobald das Urteil über jede geprüfte Figur klar ist. */
async function miss(l, gleich) {
  const E = [];
  for (;;) {
    E.push(...await spiele(ziehe(l, Math.max(240, l.mindestens >> 1), gleich)));
    const s = modell(E); if (E.length >= l.hoechstens || (E.length >= l.mindestens && l.wer.every((f) => klar(s(f), BAND.gut)))) return E;
  }
}

// ---------------------------------------------------------------- Kurzer Bericht
const Z = [];
function bericht(titel, E, wer, nachKoennen = false) {
  const s = modell(E), wo = [...new Set(E.map((e) => e.a))], modi = [...new Set(E.map((e) => e.m))], offen = E.filter((e) => e.p < 0);
  Z.push(`${titel}: ${E.length} Kämpfe`);
  for (const f of wer) {
    const q = s(f), teil = [...(wo.length > 1 ? wo : []), ...(modi.length > 1 ? modi : [])].map((o) => ({ o, ...s(f, o) })).filter((x) => Math.abs(x.p - 50) > BAND.ort).sort((x, y) => Math.abs(y.p - 50) - Math.abs(x.p - 50)).slice(0, 4);
    Z.push(`  ${name(f).padEnd(8)} ${q.p.toFixed(0)} % ±${q.b.toFixed(0)} ${urteil(q, BAND.gut)}${teil.length ? ' | ' + teil.map((x) => `${name(x.o)} ${x.p.toFixed(0)} ±${x.b.toFixed(0)}`).join(', ') : ''}`);
  }
  if (nachKoennen) {
    // Zu stark ist, wer in einer Könnensstufe herausragt, zu schwach nur, wer in allen zurückliegt
    const je = STUFEN.map((x) => modell(E.filter((e) => e.st === x)));
    Z.push(`  Nach Können (${STUFEN.join(', ')}):`);
    for (const f of wer) {
      const q = je.map((x) => x(f)), hoch = q.some((x) => x.p - 50 - x.b > BAND.gut), tief = q.every((x) => 50 - x.p > BAND.gut) && q.some((x) => 50 - x.p - x.b > BAND.gut);
      Z.push(`    ${name(f).padEnd(8)} ${q.map((x) => `${x.p.toFixed(0)} ±${x.b.toFixed(0)}`.padEnd(8)).join(' ')}${hoch ? ' ZU STARK' : tief ? ' ZU SCHWACH' : ''}`);
    }
    // Jeder gegen jeden, aus Sicht der Zeile
    const P = paare(E), da = F.filter((f) => P.some((x) => x.f === f || x.g === f));
    if (P.length > 2) {
      Z.push(`  Jeder gegen jeden, nur Duelle (Zeile gegen Spalte): ${da.map((f) => name(f).slice(0, 7).padStart(7)).join(' ')}`);
      for (const f of da) Z.push(`    ${name(f).padEnd(49)}${da.map((g) => { const x = P.find((y) => (y.f === f && y.g === g) || (y.f === g && y.g === f)); return (x ? (x.f === f ? x.p : 100 - x.p).toFixed(0) : '-').padStart(7); }).join(' ')}`);
    }
  }
  const schief = paare(E).filter((x) => (wer.includes(x.f) || wer.includes(x.g)) && Math.abs(x.p - 50) > BAND.paar && Math.abs(x.p - 50) - x.b > BAND.gut).sort((x, y) => Math.abs(y.p - 50) - Math.abs(x.p - 50));
  if (schief.length) Z.push(`  Schiefe Duelle: ${schief.slice(0, 6).map((x) => `${name(x.f)} gegen ${name(x.g)} ${x.p.toFixed(0)}:${(100 - x.p).toFixed(0)}`).join(', ')}`);
  if (offen.length) { const z = {}; for (const e of offen) { const k = `${name(e.a)} ${e.m} ${e.st}`; z[k] = (z[k] ?? 0) + 1; } Z.push(`  Nicht fertig: ${offen.length} (${(offen.length * 100 / E.length).toFixed(1)} %), am häufigsten ${Object.entries(z).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k, n]) => `${k} ${n}`).join(', ')}`); }
}
// ---------------------------------------------------------------- Unfaire Maschen und Endlos-Kombos
/** Stures Wiederholen darf gegen einen, der reagiert und dazulernt, nicht reichen. Darüber gilt eine Masche als verdächtig. */
/** Kombos: höchstens so viele Treffer und so viel Schaden am Stück. */
const UNFAIR = { alle: 55, einer: 70, lenkt: [4, 35], still: [6, 50] };
async function unfair(wer) {
  for (const [titel, lenkt, grenze] of [['KOMBOS OHNE AUSWEG (der Getroffene lenkt so gut wie möglich)', [-1, 0, 1], UNFAIR.lenkt], ['KOMBOS GEGEN ANFÄNGER (der Getroffene lenkt gar nicht)', [0], UNFAIR.still]]) {
    Z.push(titel);
    const K = await spiele(wer.flatMap((f) => F.flatMap((g) => [0, 30, 60, 90].map((p) => ({ kombo: [f, g, p, lenkt] })))));
    for (const f of wer) {
      const l = K.filter((x) => x.kombo[0] === f).sort((x, y) => y.schaden - x.schaden || y.serie - x.serie), x = l[0], lang = l.reduce((a, b) => (b.serie > a.serie ? b : a));
      const sag = (q) => `${q.serie} Treffer, ${q.schaden} Schaden gegen ${name(q.kombo[1])} ab ${q.kombo[2]} %: ${q.weg.join(' > ')}`;
      Z.push(`  ${name(f).padEnd(8)} ${x.schaden > grenze[1] || lang.serie > grenze[0] ? 'VERDÄCHTIG' : 'gut'} | ${sag(x)}${lang.serie > x.serie ? ` | längste: ${sag(lang)}` : ''}`);
    }
  }
  Z.push('STURE MASCHEN (immer derselbe Angriff gegen einen reagierenden, lernenden Gegner auf „schwer“)');
  const orte = vertreter(T.arenen, A, 2, ['dachgarten']);
  for (const f of wer) {
    const andere = F.filter((g) => g !== f), buch = new Map(VARIANTEN.map((v) => [v, []])); let da = VARIANTEN;
    // Alle kurz antesten, nur die besten genauer
    for (const [n, bleiben] of [[16, 14], [64, 4], [320, 3]]) {
      const E = await spiele(da.flatMap((v) => Array.from({ length: n }, (_, i) => ({ a: orte[(i >> 2) % orte.length], m: 'duell', w: [f, andere[i % andere.length]], st: 'schwer', s: 1 + Math.floor(zufall() * 9e8), gleich: true, stur: v }))));
      for (const e of E) buch.get(e.stur).push(e);
      da = [...da].sort((x, y) => quote(buch.get(y)) - quote(buch.get(x))).slice(0, bleiben);
    }
    Z.push(`  ${name(f)}: ` + da.map((v) => {
      const l = buch.get(v).slice(-320), p = quote(l), je = andere.map((g) => [g, quote(l.filter((e) => e.w[1] === g))]).sort((x, y) => y[1] - x[1]), zu = p > UNFAIR.alle || je[0][1] > UNFAIR.einer;
      return `${v} ${p.toFixed(0)} %${zu ? ' VERDÄCHTIG' : ''} (am meisten gegen ${name(je[0][0])} ${je[0][1].toFixed(0)} %)`;
    }).join(' | '));
  }
}
const quote = (l) => 100 * l.reduce((s, e) => s + (e.p === 0 ? 1 : e.p < 0 ? 0.5 : 0), 0) / Math.max(1, l.length);
const sage = () => { console.log(Z.join('\n')); writeFileSync(datei(ORDNER + `bericht_${befehl}.txt`), Z.join('\n') + '\n'); };

// ---------------------------------------------------------------- Autopilot
const grenze = (x, y, z) => Math.round(Math.min(y, Math.max(x, z)));
/** Gruppen gleicht `steckt` aus (gilt auch für Menschen, 2 gegen 2 und 3 gegen 3 stellt `teams.mjs` ein), Duelle zwischen Computern `eifer`. Nur Belegtes ändert sich, nie viel auf einmal. */
function stelle(E, jetzt, schritt) {
  const s = modell(E), neu = structuredClone(jetzt), G = ['alle3', 'alle4', 'alle5', 'alle6', '2g2g2'], ist = (f, k) => neu[f]?.[k] ?? D.figuren[f][k];
  for (const f of F) {
    neu[f] ??= {};
    neu[f].steckt = (ist(f, 'steckt') ?? [100, 100, 100, 100, 100, 100, 100]).map((x, i) => { if (i > 4) return x; const q = s(f, G[i]); return q.n > 60 && Math.abs(q.p - 50) > 2 ? grenze(80, 128, x * (1 + Math.max(-0.05, Math.min(0.05, q.x * 0.3 * schritt)))) : x; });
  }
  for (const a of A) for (let i = 0; i < 3; i++) {
    const t = modell(E.filter((e) => e.m === 'duell' && e.a === a && e.st === STUFEN[i]));
    for (const f of F) { const alt = ist(f, EIFER[a]) ?? [100, 100, 100], q = t(f); if (q.n > 40 && Math.abs(q.p - 50) > 3) { neu[f][EIFER[a]] = [...alt]; neu[f][EIFER[a]][i] = grenze(35, 150, alt[i] - (q.p - 50) * 0.8 * schritt); } }
  }
  return neu;
}
/** Wie weit alles zusammen daneben liegt, für den Vergleich vorher und nachher. */
const fehler = (E) => { const s = modell(E), l = F.flatMap((f) => ['', ...A, ...M].map((o) => Math.max(0, Math.abs(s(f, o).p - 50) - 3) ** 2)); return Math.sqrt(l.reduce((x, y) => x + y, 0) / l.length); };

if (befehl === 'merke') { writeFileSync(datei(STAND), JSON.stringify({ gemessen: new Date().toISOString().slice(0, 10), ...abdruck(D, T) }, null, 1) + '\n'); console.log('Stand gemerkt'); }
else if (befehl === 'plan' || befehl === 'klein') {
  const p = plane(lies(STAND, null), abdruck(D, T), T, EIFER, MODI);
  Z.push('VORANALYSE', ...(p.gruende.length ? p.gruende.map((g) => '  ' + g) : ['  Am Kampf hat sich nichts geändert: kein Balancing nötig']));
  if (p.gross) Z.push('  Empfehlung: großer Lauf über Nacht');
  for (const l of p.laeufe) Z.push(`  Plan „${l.fall}“: geprüft ${l.wer.map(name).join(', ')} | gegen ${l.gegen.map(name).join(', ')} | in ${l.wo.map(name).join(', ')} | ${l.modi.join(', ')} | ${l.mindestens * 2} bis ${l.hoechstens * 2} Kämpfe, höchstens etwa ${dauer(l.hoechstens * 2)}`);
  if (befehl === 'klein' && p.laeufe.length) {
    starte(); setze({});
    for (const l of p.laeufe) { bericht(`FIGUR SELBST (gespielt wie von Menschen, alle Könnensstufen), ${l.fall}`, await miss(l, true), l.wer, true); bericht(`IM SPIEL gegen Computer, ${l.fall}`, await miss(l, false), l.wer); }
  }
  sage();
} else if (befehl === 'selbst') {
  starte(); setze({}); bericht('FIGUREN SELBST (gespielt wie von Menschen, alle Könnensstufen)', await spiele(ziehe({ wer: F, gegen: F, wo: A, modi: M }, Number(wert) || 12000, true)), F, true);
  // Gegenprobe: Die menschlichen Fehler sind geschätzt. Dreht sich die Rangfolge ohne sie oder mit doppelt so vielen, ist das Urteil über diese Figur unsicher
  Z.push('GEGENPROBE (geschätzte menschliche Fehler: keine, wie angenommen, doppelt so viele)');
  const G = [];
  for (const prozent of [0, 100, 200]) { setze({ annahmen: { prozent } }); G.push(modell(await spiele(ziehe({ wer: F, gegen: F, wo: A, modi: M }, (Number(wert) || 12000) >> 2, true)))); }
  setze({});
  for (const f of F) { const q = G.map((s) => s(f)), seite = q.map((x) => (x.p - 50 - x.b > 0 ? 1 : x.p - 50 + x.b < 0 ? -1 : 0)); Z.push(`  ${name(f).padEnd(8)} ${q.map((x) => `${x.p.toFixed(0)} ±${x.b.toFixed(0)}`.padEnd(8)).join(' ')} ${seite.includes(1) && seite.includes(-1) ? 'KIPPT, dem Urteil nicht trauen' : Math.max(...q.map((x) => x.p)) - Math.min(...q.map((x) => x.p)) > 8 ? 'schwankt' : 'stabil'}`); }
  sage();
} else if (befehl === 'unfair') {
  starte(); await unfair(wert ? [wert] : F); sage();
} else if (befehl === 'gross') {
  const stunden = Number(wert) || 7, ende = Date.now() + stunden * 3600e3, l = { wer: F, gegen: F, wo: A, modi: M }, rest = () => (ende - Date.now()) / 3600e3, portion = Math.max(F.length * A.length * 120, 3000, Math.floor(stunden * 3600e3 / uhr.ms / 14)); // 13 Portionen in der ganzen Zeit, eine Reserve
  starte(); setze({});
  bericht('FIGUREN SELBST (gespielt wie von Menschen, alle Könnensstufen)', await spiele(ziehe(l, portion, true)), F, true);
  let X = {}, E = await spiele(ziehe(l, portion, false)); const start = E; let best = { X, f: fehler(E) }; bericht('IM SPIEL, vorher', E, F);
  for (let r = 0; r < 8 && rest() > 0.3 * stunden; r++) {
    X = stelle(E, X, r < 3 ? 1 : 0.6); setze(X); E = await spiele(ziehe(l, portion, false)); const f = fehler(E); if (f < best.f) best = { X, f };
    writeFileSync(datei(ORDNER + 'verlauf.txt'), `Runde ${r + 1}: Fehler ${f.toFixed(2)}, bester ${best.f.toFixed(2)}, noch ${rest().toFixed(2)} h\n`, { flag: r ? 'a' : 'w' });
  }
  // Der beste Vorschlag muss sich mit ganz neuen Kämpfen gegen den alten Stand beweisen
  setze({}); const alt = fehler([...start, ...await spiele(ziehe(l, portion, false))]); setze(best.X); const P = await spiele(ziehe(l, portion * 2, false)), neu = fehler(P), besser = neu < alt - 0.2;
  bericht('IM SPIEL, nachher (neue Kämpfe)', P, F);
  Z.push(`Gesamtfehler vorher ${alt.toFixed(1)}, nachher ${neu.toFixed(1)}: ${besser ? 'Vorschläge bestätigt. Übernehmen mit „uebernimm“ erst, wenn die Angriffe stimmen' : 'keine klare Verbesserung, alles bleibt'}`);
  writeFileSync(datei(ORDNER + 'vorschlag.json'), JSON.stringify(besser ? best.X : {})); sage();
} else if (befehl === 'uebernimm') {
  const V = lies(ORDNER + 'vorschlag.json', {}); let t = readFileSync(datei('src/regeln/werte.ts'), 'utf8'), n = 0;
  for (const [f, felder] of Object.entries(V)) for (const [k, v] of Object.entries(felder)) {
    const i = t.indexOf(`\n  ${f}: {`), j = t.indexOf('\n  },', i), block = t.slice(i, j), muster = new RegExp(`(\\n    ${k}: )\\[[^\\]]*\\]`);
    if (i < 0 || !muster.test(block)) { console.log(`Bitte von Hand eintragen: ${f}.${k} = [${v.join(', ')}]`); continue; }
    const neu = block.replace(muster, (_, x) => `${x}[${v.join(', ')}]`); if (neu !== block) { t = t.slice(0, i) + neu + t.slice(j); n++; }
  }
  writeFileSync(datei('src/regeln/werte.ts'), t); console.log(`${n} Zeilen geändert. Jetzt Tests laufen lassen, dann „merke“.`);
} else if (befehl === 'echt') {
  const g = readFileSync(datei('server/.dev.vars'), 'utf8').match(/POST_GEHEIM=(\w+)/)[1], r = await fetch(`${process.env.SERVER ?? 'https://raum.crush-brawlers.workers.dev'}/kaempfe`, { headers: { Authorization: `Bearer ${g}` } });
  if (!r.ok) console.log('Server antwortet mit', r.status);
  else {
    const K = (await r.json()).map((k) => ({ ...k, ...JSON.parse(k.wer) })), q = {};
    // Siege gegen das, was die Punktzahlen der Spieler erwarten ließen: So zählt nicht, dass jemand einfach besser spielt
    for (const k of K) k.figur.forEach((f, i) => k.figur.forEach((h, j) => {
      if (k.gruppe[i] === k.gruppe[j] || f === h) return;
      const x = (q[f] ??= { n: 0, s: 0, e: 0 }); x.n++; x.s += k.platz[i] < k.platz[j] ? 1 : k.platz[i] > k.platz[j] ? 0 : 0.5; x.e += 1 / (1 + 10 ** ((k.punkte[j] - k.punkte[i]) / 400));
    }));
    console.log(`${K.length} echte Online-Kämpfe${K.length ? `, im Schnitt ${Math.round(K.reduce((s, k) => s + k.dauer, 0) / K.length)} Sekunden, ${K.filter((k) => k.abbruch).length} abgebrochen` : ''}`);
    for (const [f, x] of Object.entries(q)) console.log(`  ${name(f).padEnd(8)} ${x.n} Vergleiche, ${(100 * x.s / x.n).toFixed(0)} % gewonnen, erwartet ${(100 * x.e / x.n).toFixed(0)} %${x.n < 100 ? ' (zu wenig für ein Urteil)' : ''}`);
  }
} else console.log('Unbekannter Befehl:', befehl);
if (bilanz.n > 200) writeFileSync(datei(ORDNER + 'uhr.json'), JSON.stringify({ ms: bilanz.zeit / bilanz.n }));
if (bilanz.n) console.log(`${bilanz.n} Kämpfe in ${Math.round(bilanz.zeit / 1000)} s auf ${KERNE} Kernen`);
await Promise.all(knechte.map((k) => k.terminate()));
