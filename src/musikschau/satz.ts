/**
 * Der Notenbau des Musik-Editors: macht aus Melodie, Akkorden und Mustern die Noten eines Taktes. Reine Regeln ohne Browser, ohne Zufall und ohne Netz.
 * Gerechnet wird in 24 Teilen je Schlag: eine Sechzehntel sind 6, eine Triolenachtel 8. 6/8, 9/8 und 12/8 zählen als 2, 3 und 4 Schläge, triolisch.
 */
import { MELODIEN, type Melodie } from './melodien';
import { genre, ROLLE, type Fx, type Genre, type Rolle, type Trommeln, type ZeilenId } from './genres';
import TOENE from './toene.json';

export const RASTER = 24;
/** Abschnitte eines Kampfes: Belauern, Schlagabtausch, Finale. */
export type Teil = 0 | 1 | 2;
export interface Zeile {
  /** Genre, dem die Zeile folgt. Leer: ihre Rolle entscheidet. */
  folgt: string;
  /** Was gespielt wird und womit. Leer: wie das Genre. `teilmuster` weicht in einem Abschnitt ab. */
  muster: string; teilmuster: [string, string, string]; instr: string;
  /** Wie viel los ist, je Abschnitt: 0 nichts, 1 ruhig, 2 mittel, 3 wild. */
  staerke: [number, number, number];
  laut: number; seite: number; stumm: boolean; solo: boolean; schloss: boolean;
  /** Eigene Schläge je Takt (0: wie das Lied) und eigenes Gefühl. */
  takt: number; gefuehl: '' | 'gerade' | 'drei';
  /** Eigene Effekte. Null: wie das Genre. */
  fx: Fx | null;
  /** Die ganze Spur halb (0.5) oder doppelt (2) so schnell. */
  tempo: number;
}
/** Ein Stück Lied, in dem etwas anders ist. `zeile` leer: alle Spuren. Anfang und Ende in Rasterteilen ab Liedanfang, also unabhängig vom Tempo. */
export interface Bereich {
  id: number; zeile: ZeilenId | ''; von: number; bis: number;
  /** 0 ändert nichts, 0.5 halb, 1 normal (auch wenn die Spur sonst anders läuft), 2 doppelt so schnell. */
  tempo: number;
  /** Kommt zu den Effekten der Spur dazu. Eine leere Liste schaltet einen Effekt dort ab. */
  fx: Fx;
}
export const BEREICHE_MAX = 16;
export interface Lied {
  v: 1; arena: string; name: string; melodie: string; tempo: number; tonart: number;
  /** Ein bis drei Genres, das erste treibt an. `misch` verteilt die Rollen anders. */
  genres: string[]; misch: number;
  zeilen: Record<ZeilenId, Zeile>;
  bereiche: Bereich[];
  /** Selbst Gesummtes als Melodie: Länge in Schlägen, dann Beginn, Dauer und Tonhöhe je Ton, in Rasterteilen. */
  gesummt?: { schlaege: number; toene: [number, number, number][] };
}
export interface Note { zeile: ZeilenId; /** Beginn im Takt und Länge, in Rasterteilen */ t: number; d: number; v: number; instr: string; /** Notenzahl */ n: number; /** Bei Trommeln und Geräuschen: welche */ trommel?: string }

export const ZEILEN: ZeilenId[] = ['melodie', 'antwort', 'begleitung', 'bass', 'schlagzeug', 'chor', 'hoehepunkt', 'geraeusche', 'uebergaenge', 'belohnung'];
const STAERKE: Record<ZeilenId, [number, number, number]> = { melodie: [1, 2, 3], antwort: [0, 2, 2], begleitung: [1, 2, 3], bass: [1, 2, 3], schlagzeug: [1, 2, 3], chor: [1, 1, 2], hoehepunkt: [0, 0, 3], geraeusche: [1, 1, 2], uebergaenge: [1, 2, 3], belohnung: [3, 3, 3] };
const LAUT: Record<ZeilenId, number> = { melodie: 100, antwort: 62, begleitung: 62, bass: 85, schlagzeug: 88, chor: 42, hoehepunkt: 60, geraeusche: 40, uebergaenge: 75, belohnung: 100 };
const SEITE: Partial<Record<ZeilenId, number>> = { antwort: 30, begleitung: -25, hoehepunkt: 20, geraeusche: -40 };
export const melodie = (id: string): Melodie => MELODIEN.find((m) => m.id === id) ?? MELODIEN[0]!;
export function neuesLied(arena = 'burgruine', mel = MELODIEN[0]!.id): Lied {
  return { v: 1, arena, name: '', melodie: mel, tempo: melodie(mel).tempo, tonart: 0, genres: ['original'], misch: 0, bereiche: [],
    zeilen: Object.fromEntries(ZEILEN.map((z) => [z, { folgt: '', muster: '', teilmuster: ['', '', ''], instr: '', staerke: [...STAERKE[z]], laut: LAUT[z], seite: SEITE[z] ?? 0, stumm: false, solo: false, schloss: false, takt: 0, gefuehl: '', fx: null, tempo: 1 } satisfies Zeile])) as unknown as Lied['zeilen'] };
}

// --- Wer spielt was ---

/** Welches Genre eine Rolle bestimmt. Bei zweien treibt das erste an, das zweite macht Begleitung und Klang. */
export function rollengenre(l: Lied, r: Rolle): string {
  const g = l.genres.length ? l.genres : ['original'], i = { antrieb: 0, begleitung: 1, klang: 2 }[r];
  if (g.length === 1) return g[0]!;
  if (g.length === 2) return g[((i ? 1 : 0) + l.misch) % 2]!;
  return g[(i + l.misch) % 3]!;
}
export const zeilengenre = (l: Lied, z: ZeilenId): Genre => genre(l.zeilen[z].folgt || rollengenre(l, ROLLE[z]));
/** Spielweise, Instrument und Effekte einer Zeile, nachdem Genre und eigene Wahl zusammengerechnet sind. */
export function loese(l: Lied, z: ZeilenId, teil: Teil = 1): { genre: Genre; muster: string; instr: string; fx: Fx } {
  const e = l.zeilen[z], g = zeilengenre(l, z);
  const art = z === 'melodie' ? g.melodie : z === 'antwort' ? g.antwort : z === 'chor' ? g.chor : z === 'hoehepunkt' ? g.hoehepunkt : null;
  const muster = e.teilmuster[teil] || e.muster || (art ? art[1] : z === 'uebergaenge' ? g.uebergang : z === 'geraeusche' ? g.geraeusch : z === 'belohnung' ? 'fanfare' : g.id);
  const instr = e.instr || (art ? art[0] : z === 'bass' ? g.bass : z === 'begleitung' ? g.begleitung : z === 'belohnung' ? g.belohnung : z === 'geraeusche' ? 'ort' : g.satz);
  return { genre: g, muster, instr, fx: e.fx ?? g.fx[z] ?? {} };
}
/** Takt des ganzen Liedes, den bestimmt das Genre des Antriebs. */
export function takt(l: Lied): { schlaege: number; drei: boolean; dehnung: number } {
  const g = genre(rollengenre(l, 'antrieb')), m = melodie(l.melodie);
  return { schlaege: g.s ?? m.schlaege, drei: g.drei ?? m.drei, dehnung: g.dehnung ?? 1 };
}
export const ueblichesTempo = (l: Lied): number => genre(rollengenre(l, 'antrieb')).tempo || melodie(l.melodie).tempo;

/** Schreibt fest, was gerade zu hören ist, damit ein Genrewechsel nichts daran ändert. */
export function sperre(l: Lied, z: ZeilenId, an: boolean): void {
  const e = l.zeilen[z];
  if (an) {
    const r = loese(l, z), t = takt(l);
    Object.assign(e, { muster: e.muster || r.muster, instr: r.instr, fx: structuredClone(r.fx), folgt: r.genre.id, gefuehl: e.gefuehl || (t.drei ? 'drei' : 'gerade') });
  } else { e.folgt = ''; e.gefuehl = ''; }
  e.schloss = an;
}
/** Neue Genres: Muster, Instrument und Takt folgen, außer bei Zeilen mit Schloss. Lautstärke, Abschnitte und eigene Effekte bleiben. */
export function setzeGenres(l: Lied, g: string[], misch = 0): void {
  const vorher = rollengenre(l, 'antrieb');
  l.genres = g.length ? g.slice(0, 3) : ['original'];
  l.misch = misch;
  for (const z of ZEILEN) if (!l.zeilen[z].schloss) Object.assign(l.zeilen[z], { muster: '', teilmuster: ['', '', ''], instr: '', folgt: '', gefuehl: '', takt: 0 });
  if (rollengenre(l, 'antrieb') !== vorher) l.tempo = ueblichesTempo(l);
}

// --- Noten, Akkorde, Tonart ---

const STUFE: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const notenzahl = (s: string): number => { const m = /^([A-G])([#b]?)(\d)$/.exec(s)!; return STUFE[m[1]!]! + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (Number(m[3]) + 1); };
interface Akkord { grund: number; moll: boolean }
export const akkord = (s: string): Akkord => { const m = /^([A-G])([#b]?)(m?)/.exec(s)!; return { grund: (STUFE[m[1]!]! + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12, moll: m[3] === 'm' }; };
const DUR = [0, 2, 4, 5, 7, 9, 11], MOLL = [0, 2, 3, 5, 7, 8, 10];
function toene(a: Akkord, sieben: boolean, m: Melodie): number[] {
  const t = [a.grund, a.grund + (a.moll ? 3 : 4), a.grund + 7];
  // Die Septime nur aus der Tonleiter, sonst reibt sie sich mit der Melodie
  if (sieben) { const leiter = (m.moll ? MOLL : DUR).map((x) => (x + m.grund) % 12), s = [10, 11].find((x) => leiter.includes((a.grund + x) % 12)); if (s) t.push(a.grund + s); }
  return t.map((x) => x % 12);
}
/** Die nächsten `n` Akkordtöne aufwärts ab `ab`. */
function hoch(klassen: number[], ab: number, n: number): number[] { const aus: number[] = []; for (let x = ab; aus.length < n; x++) if (klassen.includes(x % 12)) aus.push(x); return aus; }
const NAMEN_DUR = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'], NAMEN_MOLL = ['Cm', 'C♯m', 'Dm', 'E♭m', 'Em', 'Fm', 'F♯m', 'Gm', 'G♯m', 'Am', 'B♭m', 'Bm'];
/** Die gerade gültige Tonart in Musikerschreibweise, zum Beispiel F♯m oder B♭. */
export function tonartname(l: Lied): string { const m = melodie(l.melodie); return (m.moll ? NAMEN_MOLL : NAMEN_DUR)[(((m.grund + l.tonart) % 12) + 12) % 12]!; }
/** Tonklassen der Tonleiter, in der das Lied geschrieben ist. */
export const leiter = (l: Lied): number[] => { const m = melodie(l.melodie); return [...(m.moll ? MOLL : DUR).map((x) => (x + m.grund) % 12)]; };
/** Holt eine Note in den Umfang des Instruments, immer um ganze Oktaven. */
export function passe(n: number, instr: string): number {
  const t = (TOENE as Record<string, { toene?: number[][] }>)[instr]?.toene;
  if (!t) return n;
  const tief = t[0]![0]! - 4, oben = t[t.length - 1]![0]! + 4;
  while (n < tief) n += 12;
  while (n > oben) n -= 12;
  return n;
}

// --- Der Faden: Melodie und Akkorde, umgerechnet auf den Takt ---

/** Gerade und triolisch umrechnen, je Schlag: aus 2+1 Triolenachteln werden zwei gerade Achtel und umgekehrt. */
export function beuge(p: number, von: boolean, nach: boolean): number {
  if (von === nach) return p;
  const s = Math.floor(p / RASTER) * RASTER, q = p - s;
  return s + (von ? (q <= 16 ? q * 0.75 : 12 + (q - 16) * 1.5) : q <= 12 ? q / 0.75 : 16 + (q - 12) / 1.5);
}
/** Wie lang jeder Schlag wird, wenn ein Lied mit `m` Schlägen in Takten zu `n` gespielt wird. */
const DEHNE: Record<string, number[]> = { '4>3': [2, 1, 2, 1], '4>2': [1, 1, 1, 1], '3>4': [1, 1, 2], '3>2': [1, 1, 2], '2>3': [2, 1], '2>4': [1, 1] };
interface Ton { t: number; d: number; n: number }
export interface Faden { takte: number; schlaege: number; drei: boolean; akkorde: string[]; ruhig: Ton[]; wild: Ton[]; /** Je Takt: welcher Abschnitt des Liedes, wievielte Wiederholung, Takt darin und wie lang er ist */ stellen: { teil: string; mal: number; i: number; von: number }[] }
const faeden = new Map<string, Faden>();
function lies(text: string, einheit: number): Ton[] {
  const aus: Ton[] = [], w = text.replaceAll('|', ' ').split(/\s+/).filter(Boolean);
  let t = 0;
  for (let i = 0; i < w.length; i += 2) { const d = Number(w[i + 1]) * einheit; if (w[i] !== '-') aus.push({ t, d, n: notenzahl(w[i]!) }); t += d; }
  return aus;
}
export function faden(l: Lied): Faden {
  const m = melodie(l.melodie), { schlaege, drei, dehnung } = takt(l), key = `${m.id}|${schlaege}|${drei}|${dehnung}`, da = faeden.get(key);
  if (da) return da;
  const einheit = m.drei ? 8 : 12, laengen = (DEHNE[`${m.schlaege}>${schlaege}`] ?? Array<number>(m.schlaege).fill(1)).map((x) => x * dehnung);
  const f: Faden = { takte: 0, schlaege, drei, akkorde: [], ruhig: [], wild: [], stellen: [] }, mal: Record<string, number> = {};
  for (const a of m.ablauf) {
    const teil = m.teile[a]!, ab = f.akkorde.length, anfang: number[] = [];
    mal[a] = (mal[a] ?? 0) + 1;
    // Anfang jedes alten Schlages auf der neuen Zeitachse
    for (const c of teil.folge.split(' ')) for (const d of laengen) { anfang.push(f.akkorde.length); for (let i = 0; i < d; i++) f.akkorde.push(c); }
    anfang.push(f.akkorde.length);
    const wo = (p: number) => { const q = beuge(p, m.drei, drei), s = Math.min(anfang.length - 1, Math.floor(q / RASTER)), weit = (anfang[s + 1] ?? anfang[s]!) - anfang[s]!; return anfang[s]! * RASTER + (q - s * RASTER) * weit; };
    for (const art of ['ruhig', 'wild'] as const) for (const t of lies(teil[art] || teil.ruhig, einheit)) { const t0 = wo(t.t); f[art].push({ t: t0, d: wo(t.t + t.d) - t0, n: t.n }); }
    const von = (f.akkorde.length - ab) / schlaege;
    for (let i = 0; i < von; i++) f.stellen.push({ teil: a, mal: mal[a]!, i, von });
  }
  f.takte = f.stellen.length;
  faeden.set(key, f);
  return f;
}

// --- Muster auf den Takt bringen ---

/** Welche Schläge eines Musters gespielt werden, wenn der Takt kürzer oder länger ist. Aus Bumm-Tak-Bumm-Tak wird Bumm-Tak-Tak. */
const WAHL: Record<string, number[]> = { '4>3': [0, 1, 3], '4>2': [0, 1], '3>4': [0, 1, 0, 2], '3>2': [0, 2], '2>3': [0, 1, 1], '2>4': [0, 1, 0, 1] };
/** Ein Takt eines Musters als Zeichen, umgestellt auf `n` Schläge. */
export function mustertakt(m: string, r: number, s: number, n: number, nr: number): string[] {
  const z = [...m.replaceAll(' ', '')], takte = Math.max(1, z.length / (r * s)), ab = (((nr % takte) + takte) % takte) * r * s;
  const wahl = WAHL[`${s}>${n}`] ?? Array.from({ length: n }, (_, i) => i % s);
  return wahl.flatMap((b) => z.slice(ab + b * r, ab + (b + 1) * r));
}
const KRAFT: Record<string, number> = { X: 1, x: 0.76, o: 0.44, m: 0.7 };
/** Kleine feste Schwankung, damit es nicht nach Maschine klingt und doch jedes Mal gleich ist. */
const mensch = (a: number, b: number): number => { const x = Math.imul(Math.imul(a | 0, 73856093) ^ Math.imul(b, 19349663), 2654435761) >>> 0; return 0.94 + ((x % 1000) / 1000) * 0.1; };
/** Zweite Stimme: der nächste Akkordton mindestens eine kleine Terz darunter. */
function unterstimme(n: number, klassen: number[]): number { let x = n - 3; while (!klassen.includes(x % 12)) x--; return x; }
const naechster = (k: number[], n: number): number => k.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));

/**
 * Noten eines Taktes ohne halbes und doppeltes Tempo. `hoert` sagt, an welcher Stelle des Liedes etwas wirklich erklingt:
 * Die Akkorde kommen von dort, damit auch Gestrecktes und Verdichtetes zum Rest passt.
 */
function roherTakt(l: Lied, nr: number, teil: Teil, nur: readonly ZeilenId[], hoert?: (pos: number) => number): Note[] {
  const f = faden(l), N = f.schlaege, m = melodie(l.melodie), weit = N * RASTER, t0 = nr * weit, t1 = t0 + weit, ganz = f.akkorde.length * RASTER, aus: Note[] = [], st = f.stellen[nr]!;
  const klang = (pos: number) => akkord(f.akkorde[Math.min(f.akkorde.length - 1, Math.floor((hoert ? hoert(pos) : pos) / RASTER))]!);
  const gib = (zeile: ZeilenId, instr: string, t: number, d: number, n: number, v: number, trommel?: string) => { if (t >= t0 && t < t1) aus.push({ zeile, instr, t: t - t0, d, n, v: v * mensch(t, n), ...(trommel ? { trommel } : {}) }); };
  /** Die Melodie dieses Taktes in der passenden Fassung. Mittel heißt: erst ruhig, in der zweiten Hälfte wild. */
  const sang = (s: number) => (s >= 3 || (s === 2 && st.i >= st.von / 2) ? f.wild : f.ruhig), hier = (t: Ton[]) => t.filter((x) => x.t >= t0 && x.t < t1);
  /** Geht die Zeichen eines Musters durch, auch wenn die Zeile einen eigenen Takt hat, der über Taktgrenzen läuft. */
  const gehe = (z: ZeilenId, text: string, r: number, s: number, tu: (zeichen: string, pos: number, laenge: number) => void) => {
    const e = l.zeilen[z], n = e.takt || N, drei = e.gefuehl ? e.gefuehl === 'drei' : f.drei, w = n * RASTER;
    for (let k = Math.floor(t0 / w); k * w < t1; k++) {
      const c = mustertakt(text, r, s, n, k), ort = (i: number) => k * w + beuge(i * (RASTER / r), r === 3, drei);
      c.forEach((x, i) => { if (x === '.' || x === '-') return; let j = i + 1; while (c[j] === '-') j++; tu(x, ort(i), ort(j) - ort(i)); });
    }
  };

  for (const z of nur) {
    const s = l.zeilen[z].staerke[teil];
    if (!s || z === 'belohnung') continue;
    const { genre: g, muster, instr } = loese(l, z, teil), stufe = Math.min(3, s) - 1, mal = [0.74, 0.88, 1][stufe]!, sieben = !!g.sieben;
    /** Akkordtöne zur Zeit `pos`, aufwärts ab `ab`. */
    const griff = (pos: number, ab: number, n: number, mitSieben = false) => hoch(toene(klang(pos), mitSieben, m), ab, n);
    switch (z) {
      case 'schlagzeug': {
        const q = genre(muster), tr: Trommeln = q.trommeln[stufe]!;
        for (const [k, text] of Object.entries(tr)) gehe(z, text, q.r, q.ms, (x, pos) => gib(z, instr, pos, 6, k.charCodeAt(0), KRAFT[x]! * mal, k));
        break;
      }
      case 'bass': {
        const q = genre(muster), lage = (a: Akkord) => 28 + ((a.grund + 8) % 12);
        gehe(z, q.bassmuster[stufe]!, q.r, q.ms, (x, pos, d) => {
          const a = klang(pos), tief = lage(a), zu = lage(klang(Math.min(ganz - 1, (Math.floor(pos / weit) + 1) * weit))), leiter = toene(a, true, m);
          const ueber = ({ 1: 0, 3: a.moll ? 3 : 4, 5: 7, 6: 9, 7: leiter.length > 3 ? (leiter[3]! - a.grund + 12) % 12 : 12, 8: 12 } as Record<string, number>)[x] ?? 0;
          gib(z, instr, pos, d * 0.94, x === 'a' ? (zu > tief ? zu - 1 : zu + 1) : tief + ueber, (x === '1' ? 1 : 0.84) * mal);
        });
        break;
      }
      case 'begleitung': {
        const q = genre(muster), allein = instr === 'kraft' || instr === 'daempfer';
        gehe(z, q.griffe[stufe]!, q.r, q.ms, (x, pos, d) => {
          if (allein) { gib(z, x === 'm' ? 'daempfer' : instr, pos, d * 0.95, 35 + ((klang(pos).grund + 1) % 12), (KRAFT[x] ?? 0.72) * mal); return; }
          const voll = sieben || !!q.sieben, t = griff(pos, 52, 5, voll);
          if (KRAFT[x]) t.slice(0, voll ? 4 : 3).forEach((n, i) => gib(z, instr, pos + i * 0.5, x === 'm' ? 4 : d * 0.92, n, KRAFT[x]! * mal * (1 - 0.06 * i) * 0.62));
          else gib(z, instr, pos, d * 1.4, t[Number(x) - 1] ?? t[0]!, 0.78 * mal);
        });
        break;
      }
      case 'chor':
        if (muster === 'quinte') { const tief = 40 + ((klang(t0).grund + 8) % 12); for (const n of [tief, tief + 7]) gib(z, instr, t0, weit, n, 0.72 * mal); }
        else if (muster === 'puls') { for (let i = N > 2 ? 1 : 0; i < N; i += 2) for (const n of griff(t0 + i * RASTER, 55, 3)) gib(z, instr, t0 + i * RASTER, 9, n, 0.7 * mal); }
        else if (muster === 'wiegen') { for (let i = 0; i < N; i++) { const k = griff(t0 + i * RASTER, 55, 3); for (const n of [k[i % 2]!, k[2]!]) gib(z, instr, t0 + i * RASTER, RASTER, n, 0.66 * mal); } }
        // Wechselt der Akkord mitten im Takt, wechselt der Griff mit
        else for (let i = 0; i < N;) { let j = i + 1; while (j < N && f.akkorde[nr * N + j] === f.akkorde[nr * N + i]) j++; for (const n of griff(t0 + i * RASTER, 55, 3)) gib(z, instr, t0 + i * RASTER, (j - i) * RASTER, n, 0.66 * mal); i = j; }
        break;
      case 'melodie': {
        if (muster === 'gesummt' && l.gesummt) {
          const w = l.gesummt.schlaege * RASTER;
          for (let k = Math.floor(t0 / w); k * w < t1; k++) for (const [t, d, n] of l.gesummt.toene) {
            // Knapp neben dem Akkord klingt schief, auf den Schlägen wird deshalb um einen Halbton gerückt
            const pos = k * w + t, nah = pos < ganz && t % RASTER === 0 ? naechster(griff(pos, n - 6, 5), n) : n;
            gib(z, instr, pos, d * 0.96, Math.abs(nah - n) === 1 ? nah : n, 0.95);
          }
          break;
        }
        const um = muster === 'tief' ? -12 : muster === 'hoch' ? 12 : 0;
        // Kommt ein Teil zum zweiten Mal, singt eine zweite Stimme mit, sonst wird es langweilig
        const doppelt = muster === 'terz' || (muster === 'pur' && st.mal > 1 && s >= 2);
        for (const x of hier(sang(s))) {
          const d = muster === 'kurz' ? Math.min(x.d * 0.55, 10) : x.d * 0.96;
          gib(z, instr, x.t, d, x.n + um, (x.t % RASTER ? 0.86 : 1) * (0.9 + 0.1 * mal));
          if (doppelt && x.d >= 8) gib(z, instr, x.t, d, unterstimme(x.n + um, toene(klang(x.t), false, m)), 0.5);
        }
        break;
      }
      case 'antwort': {
        const mel = sang(l.zeilen.melodie.staerke[teil] || 1);
        if (muster === 'terz') { for (const x of hier(mel)) gib(z, instr, x.t, x.d * 0.94, unterstimme(x.n, toene(klang(x.t), false, m)), 0.8 * mal); break; }
        if (muster === 'gegen') { for (const [i, p] of (N > 2 ? [0, Math.ceil(N / 2)] : [0]).entries()) gib(z, instr, t0 + p * RASTER, (i ? N - p : N > 2 ? Math.ceil(N / 2) : N) * RASTER * 0.96, griff(t0 + p * RASTER, 57, 4)[(nr + i) % 2 ? 1 : 2]!, 0.8 * mal); break; }
        // Ruf und Echo: nur wo die Melodie lange liegt oder schweigt
        mel.forEach((x, i) => {
          const ende = mel[i + 1]?.t ?? ganz, frei = x.t + Math.max(RASTER, Math.min(x.d, RASTER * 1.5)), ab = Math.ceil(frei / RASTER) * RASTER;
          if (ende - ab < RASTER || ab >= t1 || ende <= t0) return;
          const schritt = f.drei ? 8 : stufe === 2 ? 6 : 12, n = Math.min(stufe === 2 ? 8 : 4, Math.floor((ende - ab) / schritt));
          for (let j = 0; j < n; j++) {
            const pos = ab + j * schritt, k = griff(pos, 62, 6);
            gib(z, instr, pos, j === n - 1 ? Math.min(ende - pos, RASTER) : schritt * 0.9, muster === 'echo' ? naechster(k, mel[Math.max(0, i - n + 1 + j)]!.n) : k[[3, 2, 1, 2, 3, 4, 3, 2][(j + (i % 2) * 2) % 8]!]!, (j ? 0.72 : 0.86) * mal);
          }
        });
        break;
      }
      case 'hoehepunkt':
        if (muster === 'oktave') for (const x of hier(sang(3))) gib(z, instr, x.t, x.d * 0.94, x.n <= 76 ? x.n + 12 : x.n, 0.8 * mal);
        else if (muster === 'terz') for (const x of hier(sang(3))) gib(z, instr, x.t, x.d * 0.94, griff(x.t, x.n + 3, 1)[0]!, 0.8 * mal);
        else if (muster === 'stoss') { for (const p of N === 4 ? (stufe === 2 ? [0, 1.5, 3] : [0, 2.5]) : [0, N - 1]) for (const n of griff(t0 + p * RASTER, 60, 3, sieben)) gib(z, instr, t0 + beuge(p * RASTER, false, f.drei), 8, n, 0.7 * mal); }
        else { const r = f.drei ? 8 : 6; for (let i = 0; i < weit / r; i++) gib(z, instr, t0 + i * r, r * 0.9, griff(t0 + i * r, 67, 5)[[0, 1, 2, 3, 4, 3, 2, 1][i % 8]!]!, (i % (RASTER / r) ? 0.6 : 0.8) * mal); }
        break;
      case 'geraeusche': {
        const tu = (k: string, p: number, v: number) => gib(z, 'ort', t0 + p * RASTER, 90, k.charCodeAt(0), v * mal, k);
        if (muster === 'burg') { if (!st.i) tu('turm', 0, 0.8); if (nr % 4 === 3) tu('klinge', N - 1, 0.6); if (stufe && nr % 4 === 1) tu('klinge', 1.5, 0.45); if (nr % 4 === 0) tu('wind', 0, 0.5); }
        if (muster === 'schmiede' && (stufe || nr % 2)) { tu('amboss', N - 1, 0.5); if (stufe) tu('amboss', 1, 0.6); }
        if (muster === 'wind' && !(nr % 2)) tu('wind', 0, 0.9);
        if (muster === 'gong' && !(nr % 4)) tu('gong', 0, 0.8);
        break;
      }
      case 'uebergaenge': {
        if (muster === 'keine') break;
        if (!st.i && nr) gib(z, instr, t0, 40, 99, 0.7 * mal, 'c');
        if (st.i !== st.von - 1) break;
        const r = f.drei ? 8 : 6;
        if (muster === 'anlauf') gib(z, 'ort', Math.max(t0, t1 - 4 * RASTER), 4 * RASTER, 7, 0.8 * mal, 'rausch');
        else if (muster === 'stopp') { gib(z, instr, t1 - RASTER, 6, 1, 0.9 * mal, 's'); gib(z, instr, t1 - r, 6, 2, 0.8 * mal, 'k'); } else {
          const feuer = muster === 'feuer', zahl = (Math.min(N, feuer ? N : stufe + 1) * RASTER) / r;
          for (let i = 0; i < zahl; i++) if (feuer || stufe || i % 2 === 0) gib(z, instr, t1 - (zahl - i) * r, 6, i, (0.45 + (0.5 * i) / zahl) * mal, feuer && i < zahl / 2 ? 's' : 't');
        }
      }
    }
  }
  return aus;
}

// --- Bereiche: halbes und doppeltes Tempo, Effekte nur an einer Stelle ---

/** Grenzen, an denen sich für eine Spur etwas ändern kann, und die Bereiche dazwischen. Die eigenen stehen hinter denen für alle, sie gehen also vor. */
function stuecke(l: Lied, z: ZeilenId, zaehlt: (b: Bereich) => boolean): { von: number; bis: number; hier: Bereich[] }[] {
  const b = [...l.bereiche.filter((x) => x.zeile === '' && zaehlt(x)), ...l.bereiche.filter((x) => x.zeile === z && zaehlt(x))], rand = [...new Set(b.flatMap((x) => [x.von, x.bis]))].sort((x, y) => x - y);
  return rand.slice(0, -1).map((von, i) => ({ von, bis: rand[i + 1]!, hier: b.filter((x) => x.von <= von && x.bis > von) })).filter((s) => s.hier.length);
}
/** Wo eine Spur andere Effekte hat als sonst. Überlappen sich Bereiche, gelten beide. */
export function effektorte(l: Lied, z: ZeilenId): { von: number; bis: number; fx: Fx }[] {
  const grund = loese(l, z).fx;
  return stuecke(l, z, (b) => Object.keys(b.fx).length > 0).map(({ von, bis, hier }) => ({ von, bis, fx: mische(grund, ...hier.map((b) => b.fx)) }));
}
export const mische = (...fx: Fx[]): Fx => Object.fromEntries(Object.entries(Object.assign({}, ...fx) as Fx).filter(([, w]) => w.length));
/** Wo eine Spur halb oder doppelt so schnell läuft. */
export function tempoorte(l: Lied, z: ZeilenId): { von: number; bis: number; mal: number }[] {
  const ganz = faden(l).akkorde.length * RASTER, sonst = l.zeilen[z].tempo, aus: { von: number; bis: number; mal: number }[] = [];
  const dazu = (von: number, bis: number, mal: number) => { const v = aus[aus.length - 1]; if (von >= bis) return; if (v?.bis === von && v.mal === mal) v.bis = bis; else aus.push({ von, bis, mal }); };
  let p = 0;
  for (const s of stuecke(l, z, (b) => b.tempo > 0)) { dazu(p, s.von, sonst); dazu(s.von, Math.min(ganz, s.bis), s.hier[s.hier.length - 1]!.tempo); p = s.bis; }
  dazu(p, ganz, sonst);
  return aus.filter((x) => x.mal !== 1);
}
/** Ein Stück, das anders abgespielt wird: Was ab `quelle` steht (bis `ende`), erklingt ab `ziel`, `mal` so schnell. */
interface Abbild { quelle: number; ende: number; ziel: number; mal: number }
/**
 * Zerlegt einen Tempo-Bereich in Blöcke. Doppelt: ein Takt läuft zweimal schnell. Halb: ein Takt streckt sich über zwei.
 * So bleibt der Bereich gefüllt und das Lied gleich lang. Jeder Liedteil fängt neu an, der Aufbau verrutscht also nie.
 */
function bloecke(f: Faden, von: number, bis: number, mal: number): Abbild[] {
  const weit = f.schlaege * RASTER, aus: Abbild[] = [];
  let p = von;
  while (p < bis) {
    const st = f.stellen[Math.floor(p / weit)]!, halt = Math.min(bis, (Math.floor(p / weit) - st.i + st.von) * weit);
    for (const quelle = p; p < halt && p < quelle + weit * Math.max(1, 1 / mal); ) { const lang = Math.min(weit / mal, halt - p); aus.push({ quelle, ende: quelle + lang * mal, ziel: p, mal }); p += lang; }
  }
  return aus;
}
/** Alle Noten eines Taktes. `teil` ist der Abschnitt des Kampfes, `nur` beschränkt auf eine Spur. */
export function baueTakt(l: Lied, nr: number, teil: Teil, nur?: ZeilenId): Note[] {
  const anders = new Map<ZeilenId, ReturnType<typeof tempoorte>>(), alle = nur ? [nur] : ZEILEN, f = faden(l), weit = f.schlaege * RASTER, t0 = nr * weit, t1 = t0 + weit;
  for (const z of alle) if (l.zeilen[z].tempo !== 1 || l.bereiche.some((b) => b.tempo && (!b.zeile || b.zeile === z))) { const o = tempoorte(l, z); if (o.some((x) => x.von < t1 + weit && x.bis > t0)) anders.set(z, o); }
  const aus = roherTakt(l, nr, teil, anders.size ? alle.filter((z) => !anders.has(z)) : alle);
  for (const [z, orte] of anders) {
    /** Legt ab, was in diesem Takt beginnt, und hält es in seinem Stück. Was schon vorher klang, setzt an der Grenze neu ein. */
    const lege = (n: Note, t: number, d: number, von: number, bis: number) => {
      if (!n.trommel) { if (t < von) { d -= von - t; t = von; } d = Math.min(d, bis - t); if (d < 2) return; }
      if (t >= Math.max(von, t0) - 1e-6 && t < Math.min(bis, t1) - 1e-6) aus.push({ ...n, t: t - t0, d });
    };
    let p = t0;
    const normal = roherTakt(l, nr, teil, [z]);
    for (const o of [...orte.filter((x) => x.bis > t0), { von: Infinity, bis: Infinity, mal: 1 }]) { if (o.von > p) for (const n of normal) if (n.trommel || t0 + n.t + n.d > p + (t0 + n.t < p ? RASTER / 2 : 0)) lege(n, t0 + n.t, n.d, p, o.von); p = Math.max(p, o.bis); if (p >= t1) break; }
    for (const o of orte) {
      if (o.von >= t1 || o.bis <= t0) continue;
      if (z === 'uebergaenge') {
        // Ein Wirbel endet immer genau am neuen Liedteil, schneller oder langsamer wird nur der Weg dorthin
        for (const k of o.mal < 1 && nr + 1 < f.takte ? [nr, nr + 1] : [nr]) for (const n of roherTakt(l, k, teil, [z])) { const ende = (k + 1) * weit, q = k * weit + n.t; if (n.trommel === 'c' ? k === nr : true) lege(n, n.trommel === 'c' ? q : ende - (ende - q) / o.mal, n.d / o.mal, o.von, o.bis); }
        continue;
      }
      for (const b of bloecke(f, o.von, o.bis, o.mal)) {
        const bis = b.ziel + (b.ende - b.quelle) / b.mal, wo = (q: number) => b.ziel + (q - b.quelle) / b.mal;
        if (b.ziel >= t1 || bis <= t0) continue;
        for (let k = Math.floor(b.quelle / weit); k * weit < b.ende && k < f.takte; k++) for (const n of roherTakt(l, k, teil, [z], (q) => Math.max(b.ziel, Math.min(bis - 1, wo(q))))) {
          const q = k * weit + n.t;
          if (q >= b.ende || (n.trommel && q < b.quelle)) continue;
          if (n.trommel) { lege(n, wo(q), n.d, b.ziel, bis); continue; }
          for (const s of fuege(l, f, z, n, Math.max(b.ziel, wo(q)), Math.min(bis, wo(q + n.d)), q)) lege({ ...n, n: s.n }, s.t, s.d, b.ziel, bis);
        }
      }
    }
  }
  return aus;
}
/** Passt einen verschobenen Ton an die Akkorde an, die dort wirklich klingen. Wechselt der Akkord unter einem langen Ton, geht der Ton mit. */
function fuege(l: Lied, f: Faden, z: ZeilenId, n: Note, von: number, bis: number, quelle: number): { t: number; d: number; n: number }[] {
  const m = melodie(l.melodie), name = (p: number) => f.akkorde[Math.max(0, Math.min(f.akkorde.length - 1, Math.floor(p / RASTER)))]!, grund = z === 'bass' || n.instr === 'kraft' || n.instr === 'daempfer', singt = z === 'melodie' || z === 'antwort' || z === 'hoehepunkt';
  const passend = (p: number, ton: number) => { const a = akkord(name(p)), k = grund ? [a.grund] : toene(a, true, m); if (k.includes(ton % 12)) return ton; for (let i = 1; i < 12; i++) { if (k.includes((ton - i + 12) % 12)) return ton - i; if (k.includes((ton + i) % 12)) return ton + i; } return ton; };
  const aus: { t: number; d: number; n: number }[] = [];
  // Kurze Durchgangstöne dürfen neben dem Akkord liegen, betonte und lange nicht
  let t = von, ton = singt && name(von) !== name(quelle) && (bis - von >= RASTER / 2 || von % RASTER === 0) ? passend(von, n.n) : n.n;
  for (let p = (Math.floor(von / RASTER) + 1) * RASTER; p < bis; p += RASTER) {
    if (name(p) === name(p - 1)) continue;
    const neu = passend(p, ton);
    if (neu === ton) continue;
    aus.push({ t, d: p - t, n: ton });
    if (bis - p < RASTER / 2) return aus;
    t = p; ton = neu;
  }
  if (bis > t) aus.push({ t, d: bis - t, n: ton });
  return aus;
}
/** Nach einem Wechsel von Melodie oder Taktart: dieselbe Stelle im umgerechneten Lied, auf den Schlag genau. */
export function versetze(alt: Lied, neu: Lied, pos: number): number {
  const a = faden(alt), b = faden(neu), wa = a.schlaege * RASTER, wb = b.schlaege * RASTER;
  if (a === b) return pos;
  const anfaenge = (f: Faden) => f.stellen.flatMap((s, i) => (s.i ? [] : [[i, s.von] as const])), q = Math.min(a.takte - 1, Math.max(0, Math.floor((pos - 1) / wa))), aa = anfaenge(a), bb = anfaenge(b);
  const i = aa.filter(([x]) => x <= q).length - 1, [ab, lang] = aa[i]!, ziel = bb[Math.min(i, bb.length - 1)]!, gleich = ziel[1] * wb === lang * wa;
  const p = ziel[0] * wb + ((pos - ab * wa) / (lang * wa)) * ziel[1] * wb;
  return Math.min(b.akkorde.length * RASTER, Math.max(0, gleich ? p : Math.round(p / RASTER) * RASTER));
}
/** Zieht alle Bereiche nach einem solchen Wechsel mit. */
export function zieheMit(alt: Lied, neu: Lied): void {
  if (faden(alt) === faden(neu)) return;
  neu.bereiche = neu.bereiche.map((b) => ({ ...b, von: versetze(alt, neu, b.von), bis: versetze(alt, neu, b.bis) })).filter((b) => b.bis > b.von);
}

/** Die Belohnung nach einem Rauswurf: acht Schläge Triumph in Dur. Darunter spielt nur das Schlagzeug weiter. Zeiten ab dem ersten Schlag. */
export const JUBEL = 8;
export function baueJubel(l: Lied): Note[] {
  const m = melodie(l.melodie), { drei } = takt(l), { muster, instr } = loese(l, 'belohnung'), klasse = m.grund % 12, grund = klasse > 6 ? 48 + klasse + 0 : 60 + klasse;
  const schluss: [number, number, number][] = [[96, 7, 60], [96, 12, 60]];
  const stimme: Record<string, [number, number, number][]> = {
    fanfare: [[0, -5, 8], [8, 0, 8], [16, 2, 8], [24, 4, 16], [40, 5, 8], [48, 7, 16], [64, 5, 8], [72, 4, 8], [80, 5, 8], [88, 2, 8], ...schluss],
    lauf: [...[-5, -3, 0, 2, 4, 7, 9, 12, 9, 11, 14, 11].map((n, i): [number, number, number] => [i * 8, n, 8]), ...schluss],
    stoesse: [[0, 0, 12], [0, 7, 12], [48, 5, 12], [48, 9, 12], [72, 7, 12], [72, 11, 12], ...schluss],
  };
  const note = (t: number, n: number, d: number, v: number): Note => ({ zeile: 'belohnung', instr, t: beuge(t, true, drei), d: d * 0.94, n: grund + n, v });
  const akkorde: [number, number, number][] = [[0, 0, 44], [48, 5, 22], [72, 7, 22], [96, 0, 60]];
  return [...(stimme[muster] ?? stimme.fanfare!).map(([t, n, d]) => note(t, n, d, 0.95)), ...akkorde.flatMap(([t, n, d]) => [0, 4, 7].map((x) => note(t, n + x - 12, d, 0.42)))];
}

// --- Zeit ---

/** Eine Stelle im Lied, unabhängig vom Tempo. So bleibt ein Wunsch an seinem Ort, auch wenn jemand das Tempo ändert. */
export interface Stelle { takt: number; schlag: number }
export const sekJeSchlag = (l: Lied): number => 60 / l.tempo;
export const liedlaenge = (l: Lied): number => faden(l).akkorde.length * sekJeSchlag(l);
export const zeitVon = (l: Lied, s: Stelle): number => (s.takt * faden(l).schlaege + s.schlag) * sekJeSchlag(l);
export const uhrzeit = (sek: number): string => `${Math.floor(sek / 60)}:${String(Math.floor(sek % 60)).padStart(2, '0')}`;
