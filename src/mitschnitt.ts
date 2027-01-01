/**
 * Schreibt jeden Kampf mit, damit man ihn im Kampf-Rückblick (`arena.html?rueckblick`) noch einmal ansehen kann. Weil die Regeln
 * immer gleich rechnen, genügen Startwert, Einstellungen und die Tasten aller Schritte. Gespeichert wird nur auf diesem Gerät,
 * auf den Server kommt ein Kampf erst, wenn ihn jemand aus dem Team mit einem Wunsch abschickt.
 */
import { WAHL, type Wahl } from './einstellungen';
import { ARENEN, type ArenaName } from './regeln/arena';
import { CODE } from './skins';
import { type Eingabe, KEINE_EINGABE, pruefsumme, type Zustand } from './regeln/spiel';

export interface Kampfregeln { leben?: number; teams?: number[]; wind?: boolean; haerte?: number }
export interface Kampfkopf {
  /** Zeitpunkt des Anpfiffs, zugleich die Nummer auf diesem Gerät. */
  id: number;
  ort: ArenaName;
  figuren: Wahl[];
  namen: string[];
  farben: number[];
  kleider: number[];
  /** Selbst gebaute Skins als Code, leer heißt Grundskin. */
  skins: string[];
  /** Ringlicht am Boden, siehe `ringe.ts`. Fehlt bei Kämpfen von vor dem 2. Januar 2027. */
  ringe?: number[];
  start: number;
  regeln: Kampfregeln;
  /** Ab welchem Schritt „Kombos immer“ und die Gefahren an oder aus waren, das lässt sich im Menü mitten im Kampf ändern. */
  stellung: [ab: number, kombos: number, wind: number][];
  laenge: number;
  /** Prüfsumme des Zustands vor diesem Schritt, spät im Kampf. Passt sie nicht mehr, haben sich die Regeln seitdem geändert. */
  pruef: [schritt: number, summe: number];
}
export interface Kampf extends Kampfkopf { tasten: Int8Array }

/** Nach der Entscheidung läuft der Film noch zwei Sekunden weiter. */
const NACHLAUF = 96;
/** Kürzer als fünf Sekunden war es kein Kampf. */
const MINDESTENS = 240;
/** Zwanzig Minuten, danach wird nicht weiter mitgeschrieben. */
const LAENGSTENS = 57_600;
const AUFGEHOBEN = 12;

export function tastenBei(k: Kampf, s: number): Eingabe[] {
  return k.figuren.map((_, i) => {
    const o = (s * k.figuren.length + i) * 3;
    return o + 2 < k.tasten.length ? { x: k.tasten[o]!, y: k.tasten[o + 1]!, tasten: k.tasten[o + 2]! & 255 } : KEINE_EINGABE;
  });
}

/** Schreibt einen laufenden Kampf auf. Online kann sich ein Schritt nachträglich ändern, deshalb zählt immer der letzte Stand. */
export class Schreiber {
  private tasten = new Int8Array(3 * 4096);
  private laenge = 0;
  private bis = LAENGSTENS;
  private pruef: Kampfkopf['pruef'] = [0, 0];
  private readonly stellung: Kampfkopf['stellung'] = [];
  constructor(private readonly kopf: Omit<Kampfkopf, 'stellung' | 'laenge' | 'pruef'>) {}
  get fertig(): boolean { return this.laenge >= this.bis; }

  /** `s`: Nummer des Schritts, `e`: womit er gerechnet wurde, `z`: der Zustand davor. */
  schritt(s: number, e: readonly Eingabe[], z: Zustand): void {
    if (s > this.laenge || s >= this.bis) return;
    const n = this.kopf.figuren.length, o = s * n * 3;
    if (o + n * 3 > this.tasten.length) { const mehr = new Int8Array(this.tasten.length * 2); mehr.set(this.tasten); this.tasten = mehr; }
    for (let i = 0; i < n; i++) { const x = e[i] ?? KEINE_EINGABE; this.tasten.set([x.x, x.y, x.tasten], o + i * 3); }
    const l = this.stellung[this.stellung.length - 1];
    if (!l || l[1] !== z.kombosImmer || l[2] !== z.windAn) this.stellung.push([s, z.kombosImmer, z.windAn]);
    if (s % 48 === 0) this.pruef = [s, pruefsumme(z) | 0];
    this.laenge = Math.max(this.laenge, s + 1);
  }
  entschieden(): void { if (this.bis === LAENGSTENS) this.bis = Math.min(LAENGSTENS, this.laenge + NACHLAUF); }

  /** Null, wenn es zu kurz war. */
  kampf(): Kampf | null {
    if (this.laenge < MINDESTENS) return null;
    return { ...this.kopf, stellung: [...this.stellung], laenge: this.laenge, pruef: this.pruef, tasten: this.tasten.slice(0, this.laenge * this.kopf.figuren.length * 3) };
  }
}

// --- Als Datei: eine Zeile Kopf, dahinter die Tasten, alles gepackt. Ein Kampf von drei Minuten hat so um die 15 KB ---

const durch = async (b: Blob, wie: GenericTransformStream): Promise<Uint8Array> => new Uint8Array(await new Response(b.stream().pipeThrough(wie as ReadableWritablePair<Uint8Array, Uint8Array>)).arrayBuffer());
export async function packe({ tasten, ...kopf }: Kampf): Promise<Blob> {
  return new Blob([await durch(new Blob([`${JSON.stringify(kopf)}\n`, tasten as Int8Array<ArrayBuffer>]), new CompressionStream('gzip')) as Uint8Array<ArrayBuffer>], { type: 'application/gzip' });
}
const zahlen = (x: unknown, n: number): x is number[] => Array.isArray(x) && x.length === n && x.every(Number.isInteger);
export async function entpacke(b: Blob): Promise<Kampf> {
  const d = await durch(b, new DecompressionStream('gzip')), i = d.indexOf(10), k = JSON.parse(new TextDecoder().decode(d.subarray(0, i))) as Kampfkopf, tasten = new Int8Array(d.slice(i + 1).buffer), n = k.figuren?.length;
  if (!(k.ort in ARENEN) || !(n >= 2 && n <= 6) || !k.figuren.every((f) => WAHL.includes(f)) || !zahlen(k.farben, n) || !zahlen(k.kleider, n) || (k.ringe !== undefined && !zahlen(k.ringe, n)) || !Array.isArray(k.skins) || k.skins.length !== n || !k.skins.every((s) => typeof s === 'string' && CODE.test(s)) || !Array.isArray(k.namen)
    || !Number.isInteger(k.start) || !(k.laenge > 0 && k.laenge <= LAENGSTENS) || tasten.length !== k.laenge * n * 3 || !Array.isArray(k.stellung) || !k.stellung.every((s) => zahlen(s, 3)) || !zahlen(k.pruef, 2)
    || (k.regeln.teams && !zahlen(k.regeln.teams, n))) throw new Error('Kein gültiger Kampf');
  return { ...k, namen: k.namen.map(String), tasten };
}

// --- Speicher auf dem Gerät ---

const TAFEL = 'kaempfe';
function lager<T>(art: IDBTransactionMode, tu: (t: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((gut, weg) => {
    const auf = indexedDB.open('crush-rueckblick', 1);
    auf.onupgradeneeded = () => auf.result.createObjectStore(TAFEL);
    auf.onerror = () => weg(auf.error);
    auf.onsuccess = () => {
      const db = auf.result, gang = db.transaction(TAFEL, art), r = tu(gang.objectStore(TAFEL));
      gang.oncomplete = () => { db.close(); gut(r.result); };
      gang.onerror = gang.onabort = () => { db.close(); weg(gang.error); };
    };
  });
}
/** Behält die letzten zwölf Kämpfe. Ohne Speicher (privates Fenster) gibt es eben keinen Rückblick. */
export async function merkeKampf(k: Kampf): Promise<void> {
  const b = await packe(k);
  await lager('readwrite', (t) => t.put(b, k.id));
  const alle = (await lager('readonly', (t) => t.getAllKeys())) as number[];
  for (const id of alle.sort((a, c) => c - a).slice(AUFGEHOBEN)) await lager('readwrite', (t) => t.delete(id));
}
/** Neueste zuerst. */
export async function gemerkteKaempfe(): Promise<Kampf[]> {
  const alle = await Promise.all(((await lager('readonly', (t) => t.getAll())) as Blob[]).map((b) => entpacke(b).catch(() => null)));
  return alle.filter((k): k is Kampf => !!k).sort((a, b) => b.id - a.id);
}
