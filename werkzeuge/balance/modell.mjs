// Auswertung gemischter Kämpfe. Einheit überall: So viel Prozent der Duelle gewänne die Figur gegen einen durchschnittlichen Gegner, 50 ist genau fair.

/**
 * Rechnet die Stärke jeder Figur aus: Grundstärke plus Abweichung je Arena und je Modus (Bradley-Terry, für mehrere Parteien erweitert).
 * Wenig belegte Abweichungen werden zur Null gezogen, dadurch täuscht Zufall keine Ausreißer vor.
 */
export function modell(E, MODI) {
  const gut = E.filter((e) => e.p >= 0), nr = new Map(), zug = [];
  const id = (k) => { let i = nr.get(k); if (i === undefined) { nr.set(k, i = zug.length); zug.push(k.includes('|') ? 9 : 1); } return i; };
  const K = gut.map((e) => {
    const teams = MODI[e.m], par = Array.from({ length: Math.max(...teams) + 1 }, () => new Map());
    e.w.forEach((f, i) => { const x = 1 / teams.filter((t) => t === teams[i]).length, q = par[teams[i]]; for (const k of [f, `${f}|${e.a}`, `${f}|${e.m}`]) q.set(id(k), (q.get(id(k)) ?? 0) + x); });
    return { par: par.map((q) => [...q]), p: e.p };
  });
  const n = zug.length, v = new Float64Array(n);
  let inv = null;
  // Newton mit voller Matrix. Einzeln verbesserte Werte schaukeln sich bei klaren Unterschieden gegenseitig auf.
  for (let runde = 0; runde < 40; runde++) {
    const g = new Float64Array(n), H = Array.from({ length: n }, (_, i) => { const z = new Float64Array(n); z[i] = zug[i]; g[i] = -zug[i] * v[i]; return z; });
    for (const { par, p } of K) {
      const s = par.map((l) => l.reduce((x, [i, y]) => x + v[i] * y, 0)), oben = Math.max(...s), e = s.map((x) => Math.exp(x - oben)), alle = e.reduce((x, y) => x + y, 0), mitte = new Map();
      par.forEach((l, t) => { const w = e[t] / alle, d = (t === p ? 1 : 0) - w; for (const [i, x] of l) { g[i] += d * x; mitte.set(i, (mitte.get(i) ?? 0) + w * x); for (const [j, y] of l) H[i][j] += w * x * y; } });
      for (const [i, x] of mitte) for (const [j, y] of mitte) H[i][j] -= x * y;
    }
    inv = kehre(H);
    const d = inv.map((z) => z.reduce((x, y, j) => x + y * g[j], 0)), groesst = Math.max(0, ...d.map(Math.abs)), teil = Math.min(1, 1 / (groesst || 1));
    d.forEach((x, i) => { v[i] += x * teil; });
    if (groesst < 1e-5) break;
  }
  const da = [...new Set(gut.flatMap((e) => e.w))], zahl = {};
  for (const e of gut) for (const f of e.w) for (const k of [f, `${f}|${e.a}`, `${f}|${e.m}`]) zahl[k] = (zahl[k] ?? 0) + 1;
  /** `p` Stärke in Prozent, `b` halbe Breite des Bereichs, in dem sie zu 95 % liegt, `x` dasselbe als Kennzahl fürs Nachstellen, `n` Einsätze. */
  return (f, ort = '') => {
    const c = new Map(), dazu = (k, x) => { const i = nr.get(k); if (i !== undefined) c.set(i, (c.get(i) ?? 0) + x); }, viele = zahl[ort ? `${f}|${ort}` : f] ?? 0;
    for (const h of da) { const x = (h === f ? 1 : 0) - 1 / da.length; dazu(h, x); if (ort) dazu(`${h}|${ort}`, x); }
    let x = 0, q = 0; for (const [i, y] of c) { x += v[i] * y; for (const [j, z] of c) q += y * z * inv[i][j]; }
    const p = 1 / (1 + Math.exp(-x));
    return { x, p: 100 * p, b: viele ? Math.min(50, 196 * p * (1 - p) * Math.sqrt(q)) : 50, n: viele };
  };
}
/** Kehrmatrix nach Gauß-Jordan, für symmetrische Matrizen mit positiver Diagonale. */
function kehre(M) {
  const n = M.length;
  for (let k = 0; k < n; k++) {
    const z = M[k], d = 1 / z[k]; z[k] = 1; for (let j = 0; j < n; j++) z[j] *= d;
    for (let i = 0; i < n; i++) { if (i === k) continue; const y = M[i], f = y[k]; if (!f) continue; y[k] = 0; for (let j = 0; j < n; j++) y[j] -= f * z[j]; }
  }
  return M;
}

/** Alle Duelle zweier verschiedener Figuren, leicht zur Mitte gezogen. */
export function paare(E) {
  const q = {};
  for (const e of E) if (e.m === 'duell' && e.p >= 0 && e.w[0] !== e.w[1]) { const [f, g] = [...e.w].sort(), k = `${f} ${g}`; (q[k] ??= [0, 0])[1]++; if (e.w[e.p] === f) q[k][0]++; }
  return Object.entries(q).map(([k, [s, n]]) => { const p = (s + 5) / (n + 10), [f, g] = k.split(' '); return { f, g, n, p: 100 * p, b: 196 * Math.sqrt(p * (1 - p) / (n + 10)) }; });
}

/** Ziel: im Schnitt 45 bis 55, in einer einzelnen Arena oder einem Modus 42 bis 58, kein Duell schlimmer als 35 zu 65. */
export const BAND = { gut: 5, ort: 8, paar: 15 };
export const urteil = ({ p, b }, band) => { const d = Math.abs(p - 50); return d - b > band ? 'AUSREISSER' : d > band ? 'auffällig' : d + b <= band + 3 ? 'gut' : 'wohl gut'; };
export const klar = ({ p, b }, band) => { const d = Math.abs(p - 50); return d + b <= band + 3 || d - b > band; };
