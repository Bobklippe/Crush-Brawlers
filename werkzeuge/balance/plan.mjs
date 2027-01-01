// Voranalyse: Was hat sich seit der letzten Messung geändert, und wer muss deshalb gegen wen, wo und in welchen Modi antreten?
// Die Fälle stehen lesbar in REGELWERK.md. Beide Dateien immer zusammen ändern.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const W = new URL('../../', import.meta.url), text = (p) => readFileSync(new URL('src/regeln/' + p, W), 'utf8');
const summe = (x) => createHash('sha1').update(typeof x === 'string' ? x : JSON.stringify(x) ?? '-').digest('hex').slice(0, 10);
/** Quelltext ohne Kommentare und Leerraum: Nur echte Änderungen zählen. */
const nackt = (t) => summe(t.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '').replace(/\s+/g, ''));

/** Fingerabdruck aller Werte, je Figur in Teile zerlegt. */
export function abdruck(D, T) {
  const figuren = {}, arenen = {}, code = (p) => nackt(text(p));
  for (const [f, teile] of Object.entries(D.figuren)) figuren[f] = Object.fromEntries(Object.entries(teile).map(([k, v]) => [k, summe(v)]));
  for (const [a, x] of Object.entries(D.arenen)) arenen[a] = summe([x, ...T.arenen[a].dateien.map(code)]);
  // werte.ts ohne die Figuren: Schild, Griff, Rückstoß und alles, was für alle gilt
  const w = text('werte.ts'), i = w.indexOf('export const FIGUREN'), j = w.indexOf('\n}', i);
  return {
    figuren, arenen,
    regeln: { spiel: code('spiel.ts'), geschosse: code('geschosse.ts'), gefahr: code('gefahr.ts'), etage: code('etage.ts'), werte: nackt(w.slice(0, i) + w.slice(j)) },
    computer: { computer: code('computer.ts'), lernen: code('lernen.ts') },
  };
}

const abstand = (x, y) => Math.sqrt(Object.keys(x).reduce((s, k) => s + (typeof x[k] === 'number' ? (x[k] - y[k]) ** 2 : 0), 0));
/** Möglichst verschiedene Vertreter: immer den nehmen, der allen bisherigen am unähnlichsten ist. */
export function vertreter(tabelle, alle, zahl, fest = []) {
  const aus = [...new Set(fest)];
  if (!aus.length) aus.push(alle[0]);
  while (aus.length < Math.min(zahl, alle.length)) {
    const rest = alle.filter((x) => !aus.includes(x)).map((x) => [Math.min(...aus.map((y) => abstand(tabelle[x], tabelle[y]))), x]);
    aus.push(rest.sort((p, q) => q[0] - p[0])[0][1]);
  }
  return aus;
}

/** Ordnet jeder Änderung einen Fall zu. `wer` wird beurteilt, `gegen` stellt die Gegner. */
export function plane(alt, neu, T, EIFER, MODI) {
  const F = Object.keys(neu.figuren), A = Object.keys(neu.arenen), laeufe = [], gruende = [], name = (n) => T.figuren[n]?.name ?? T.arenen[n]?.name ?? n;
  if (!alt) return { laeufe, gruende: ['Noch nie gemessen'], gross: true };
  const anders = (x, y) => Object.keys({ ...x, ...y }).filter((k) => x?.[k] !== y?.[k]);
  const lauf = (fall, grund, wer, gegen, wo, modi, mindestens, hoechstens) => { gruende.push(grund); laeufe.push({ fall, wer, gegen, wo, modi, mindestens, hoechstens }); };
  const alle = Object.keys(MODI);
  let viel = 0;
  for (const f of F) {
    const gegen = (n) => vertreter(T.figuren, F, n + 1, [f]).filter((x) => x !== f), wo = (n) => vertreter(T.arenen, A, n, ['dachgarten', T.figuren[f].heimat]);
    if (!alt.figuren[f]) { viel++; lauf('neue Figur', `Neue Figur ${name(f)}: Nur sie wird geprüft, gegen möglichst verschiedene Gegner`, [f], gegen(6), wo(3), ['duell', 'alle4', '2g2', 'alle6'], 700, 3000); continue; }
    const teile = anders(alt.figuren[f], neu.figuren[f]), echt = teile.filter((k) => !k.startsWith('eifer') && k !== 'steckt'), eifer = teile.filter((k) => k.startsWith('eifer'));
    if (echt.includes('koerper') || echt.length > 2) { viel++; lauf('Figur stark geändert', `${name(f)} stark geändert (${echt.length} Teile): wie eine neue Figur`, [f], gegen(6), wo(3), ['duell', 'alle4', '2g2', 'alle6'], 600, 2400); }
    else if (echt.length) lauf('Figur leicht geändert', `${name(f)}: ${echt.join(', ')} geändert: kurze Gegenprobe`, [f], gegen(4), wo(2).slice(0, 2), ['duell', 'alle4'], 400, 1400);
    else if (teile.includes('steckt')) lauf('Gruppenwerte', `${name(f)}: nur die Werte für Gruppen geändert`, [f], gegen(6), wo(3), ['alle3', 'alle4', 'alle5', 'alle6', '2g2g2', '2g2', '3g3'], 560, 1700);
    else if (eifer.length) lauf('Computereifer', `${name(f)}: Nur der Computer spielt sie anders`, [f], gegen(4), eifer.includes('eifer') ? A : A.filter((a) => eifer.includes(EIFER[a])), ['duell'], 300, 900);
  }
  for (const a of A) {
    if (!alt.arenen[a]) lauf('neue Arena', `Neue Arena ${name(a)}: Alle Figuren, aber nur dort`, F, F, [a], alle, 900, 400 * F.length + 800);
    else if (alt.arenen[a] !== neu.arenen[a]) lauf('Arena geändert', `${name(a)} geändert: Alle Figuren, nur dort, halber Umfang`, F, F, [a], ['duell', 'alle4', '2g2', 'alle6'], 600, 200 * F.length + 600);
  }
  const regeln = anders(alt.regeln, neu.regeln), kampf = regeln.filter((k) => ['spiel', 'werte', 'geschosse'].includes(k));
  if (kampf.length) lauf('Kampfregeln', `Regeln für alle geändert (${kampf.join(', ')}): Stichprobe über alles`, F, F, vertreter(T.arenen, A, 5), ['duell', 'alle4', '3g3', 'alle6'], 1200, 4000);
  else if (regeln.length) lauf('Gefahren', 'Gefahren oder obere Etagen geändert: kurze Stichprobe überall', F, F, A, ['duell', 'alle4'], 900, 2500);
  if (!kampf.length && anders(alt.computer, neu.computer).length) lauf('Computer', 'Der Computer denkt anders, die Figuren sind gleich: Stichprobe über alles', F, F, vertreter(T.arenen, A, 5), ['duell', 'alle4', 'alle6'], 1200, 3500);
  // Eine breite Stichprobe deckt kleine Einzelfälle schon mit ab
  const breit = laeufe.some((l) => ['Kampfregeln', 'Computer'].includes(l.fall));
  return { laeufe: breit ? laeufe.filter((l) => !['Figur leicht geändert', 'Computereifer', 'Gruppenwerte', 'Gefahren'].includes(l.fall)) : laeufe, gruende, gross: viel * 2 >= F.length };
}
