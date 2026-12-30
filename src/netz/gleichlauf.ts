import type { Arena } from '../regeln/arena';
import { KEINE_EINGABE, kopiere, pruefsumme, rechneSchritt, Taste, type Eingabe, type Ereignis, type Zustand } from '../regeln/spiel';
import type { FigurWerte } from '../regeln/werte';

/** Eigene Eingaben wirken so viele Schritte später. Das erspart die meisten Berichtigungen und ist kaum zu spüren. */
const VERZUG = 2;
/** So weit rechnet ein Gerät höchstens mit geratenen Eingaben voraus, danach wartet es. */
const VORAUS = 12;
/** So viele feststehende Schritte bleiben aufgehoben, falls jemand geht und die anderen sich auf seinen letzten einigen. */
const RESERVE = 40;
/** Alle so viele Schritte vergleichen die Geräte ihren Spielstand. */
const PRUEFABSTAND = 48;
const KOPF = 27;
const PAKET = 1;

/** Was dieses Bild zu zeigen ist. */
export interface Meldungen {
  /** Sofort zeigen: Schläge, Treffer, Sprünge. Kann sich selten als falsch geraten herausstellen. */
  sofort: Ereignis[];
  /** Steht endgültig fest, weil alle Eingaben bekannt sind. */
  sicher: Ereignis[];
}

/** Diese Ereignisse sind zu wichtig, um sie auf Verdacht zu zeigen. */
export const NUR_SICHER: ReadonlySet<Ereignis['art']> = new Set(['hinaus', 'vorbei']);

const gleich = (a: Eingabe, b: Eingabe) => a.x === b.x && a.y === b.y && a.tasten === b.tasten;
const schluessel = (e: Ereignis) => `${e.art} ${e.wer} ${'angriff' in e ? e.angriff : ''}`;

/**
 * Hält zwei bis sechs Geräte im Gleichlauf. Jedes rechnet das ganze Spiel selbst, ausgetauscht werden nur Eingaben. Fehlt
 * die eines anderen noch, gilt seine letzte weiter. War das falsch, geht es zum betroffenen Schritt zurück und rechnet neu.
 */
interface Fremder {
  readonly eingaben: Eingabe[];
  /** Bis hierhin hat er unsere Eingaben. */
  angekommen: number;
  schritt: number;
  abstand: number;
  /** Er ist gegangen: Ab jetzt ist alles von ihm bekannt, nämlich nichts. */
  weg: boolean;
}
/** Was alle wissen müssen, wenn jemand geht: seine letzten Eingaben bis zum Schritt, an dem er ausscheidet. */
export interface Ausstieg { wer: number; ab: number; letzte: [number, number, number][] }

export class Gleichlauf {
  /** Nummer des nächsten Schritts. */
  schritt = 0;
  jetzt: Zustand;
  davor: Zustand;
  /** Die Spielstände der Geräte passen nicht mehr zusammen. Darf nie passieren. */
  auseinander = false;
  private readonly eigene: Eingabe[] = [];
  private readonly fremde: (Fremder | null)[];
  /** Mit welchen Eingaben jeder Schritt gerechnet wurde. */
  private readonly benutzt = new Map<number, Eingabe[]>();
  /** Spielstand vor jedem Schritt, soweit er noch gebraucht wird. */
  private readonly staende = new Map<number, Zustand>();
  private readonly passiert = new Map<number, Ereignis[]>();
  private readonly gezeigt = new Map<number, Set<string>>();
  private readonly summen = new Map<number, number>();
  private readonly gemeldetes = new Map<number, Set<string>>();
  /** Bekommt jeden Schritt mit seinen endgültigen Eingaben und dem Zustand davor, für den Mitschnitt. Geht jemand, kommen einzelne Schritte noch einmal. */
  fest: ((schritt: number, eingaben: readonly Eingabe[], davor: Zustand) => void) | null = null;
  private pruefeAb = 0;
  private gemeldet = 0;
  private falschAb = Infinity;
  /** Zuletzt sicher bekannter eigener Stand für den Vergleich. Anfangs gibt es noch keinen. */
  private pruefSchritt = 0xffffffff;
  private pruefWert = 0;
  private readonly fremdeSummen = new Map<number, number>();

  constructor(platz: number, private readonly runde: number, start: Zustand, private readonly arena: Arena, private readonly werte: readonly FigurWerte[]) {
    this.jetzt = kopiere(start);
    this.davor = kopiere(start);
    const vorlauf = () => Array.from({ length: VERZUG }, () => KEINE_EINGABE);
    this.eigene.push(...vorlauf());
    this.fremde = start.kaempfer.map((_, i) => (i === platz ? null : { eingaben: vorlauf(), angekommen: 0, schritt: 0, abstand: 0, weg: false }));
  }

  /** Alle, von denen noch Eingaben kommen. */
  private get andere(): Fremder[] { return this.fremde.filter((f): f is Fremder => !!f && !f.weg); }
  /** Bis zu diesem Schritt sind alle Eingaben bekannt. */
  private get bekannt(): number { return Math.min(...this.andere.map((f) => f.eingaben.length), this.eigene.length); }
  /** Auf wen warten wir gerade? -1, wenn auf niemanden. */
  get wartetAuf(): number {
    let n = -1;
    if (!this.kannVor) this.fremde.forEach((f, i) => { if (f && !f.weg && (n < 0 || f.eingaben.length < this.fremde[n]!.eingaben.length)) n = i; });
    return n;
  }

  get kannVor(): boolean { return this.schritt - Math.min(...this.andere.map((f) => f.eingaben.length), this.schritt) < VORAUS; }

  /** Wer den anderen vorausläuft, rechnet einen Hauch langsamer, wer hinterherhinkt etwas schneller. */
  get tempo(): number {
    const a = this.andere, abstand = a.length ? a.reduce((s, f) => s + f.abstand, 0) / a.length : 0;
    return 1 - Math.max(-0.06, Math.min(0.06, abstand * 0.02));
  }

  private rechne(n: number, sofort: Ereignis[], neu: boolean): void {
    const alle = this.fremde.map((f) => (!f ? this.eigene[n] : f.eingaben[n] ?? f.eingaben.at(-1)) ?? KEINE_EINGABE);
    this.staende.set(n, kopiere(this.jetzt));
    this.benutzt.set(n, alle);
    this.davor = kopiere(this.jetzt);
    const e = rechneSchritt(this.jetzt, alle, this.arena, this.werte);
    this.passiert.set(n, e);
    const da = this.gezeigt.get(n) ?? new Set<string>();
    this.gezeigt.set(n, da);
    for (const x of e) {
      if (NUR_SICHER.has(x.art)) continue;
      const s = schluessel(x);
      // Beim Neurechnen nicht zweimal zeigen, auch wenn es sich um ein paar Schritte verschoben hat
      if (!neu && [-3, -2, -1, 0, 1, 2, 3].some((d) => this.gezeigt.get(n + d)?.has(s))) continue;
      da.add(s);
      sofort.push(x);
    }
  }

  /** Rechnet falsch geratene Schritte neu und meldet, was inzwischen feststeht. */
  berichtige(): Meldungen {
    const m: Meldungen = { sofort: [], sicher: [] };
    if (this.falschAb < this.schritt) {
      this.jetzt = kopiere(this.staende.get(this.falschAb)!);
      for (let n = this.falschAb; n < this.schritt; n++) this.rechne(n, m.sofort, false);
    }
    this.falschAb = Infinity;
    const fest = Math.min(this.schritt, this.bekannt);
    for (; this.gemeldet < fest; this.gemeldet++) {
      const e = this.benutzt.get(this.gemeldet), z = this.staende.get(this.gemeldet);
      if (e && z) this.fest?.(this.gemeldet, e, z);
      const da = this.gemeldetes.get(this.gemeldet) ?? new Set<string>();
      this.gemeldetes.set(this.gemeldet, da);
      for (const x of this.passiert.get(this.gemeldet) ?? []) {
        const s = schluessel(x);
        if (da.has(s)) continue;
        da.add(s);
        m.sicher.push(x);
      }
      if (this.gemeldet % PRUEFABSTAND === 0) {
        this.pruefSchritt = this.gemeldet;
        this.pruefWert = pruefsumme(this.staende.get(this.gemeldet)!) | 0;
        this.summen.set(this.pruefSchritt, this.pruefWert);
        this.summen.delete(this.pruefSchritt - PRUEFABSTAND * 8);
      }
    }
    for (const [n, wert] of this.fremdeSummen) {
      const mein = this.summen.get(n);
      if (mein !== undefined && mein !== wert && n >= this.pruefeAb) this.auseinander = true;
      if (mein !== undefined || n < this.gemeldet - PRUEFABSTAND * 4) this.fremdeSummen.delete(n);
    }
    for (const lager of [this.staende, this.passiert, this.gezeigt, this.benutzt, this.gemeldetes]) {
      for (const n of lager.keys()) if (n < fest - RESERVE) lager.delete(n); else break;
    }
    return m;
  }

  /** Ein neuer Schritt mit der eigenen Eingabe. Nur aufrufen, wenn `kannVor`. */
  vor(e: Eingabe): Ereignis[] {
    this.eigene.push({ x: e.x | 0, y: e.y | 0, tasten: e.tasten & 255 });
    const sofort: Ereignis[] = [];
    this.rechne(this.schritt, sofort, true);
    this.schritt++;
    return sofort;
  }

  /** Alles, was dieser andere noch nicht bestätigt hat. Verlorene Pakete gleicht so das nächste aus. */
  paket(an: number): Uint8Array {
    const f = this.fremde[an]!, von = f.angekommen, zahl = Math.min(80, this.eigene.length - von);
    const p = new Uint8Array(KOPF + zahl * 3), d = new DataView(p.buffer);
    d.setUint8(0, PAKET);
    d.setUint8(1, this.runde & 255);
    d.setUint32(2, von);
    d.setUint8(6, zahl);
    d.setUint32(7, f.eingaben.length);
    d.setUint32(11, this.schritt);
    d.setInt32(15, Math.round(this.schritt - f.schritt));
    d.setUint32(19, this.pruefSchritt);
    d.setInt32(23, this.pruefWert);
    for (let i = 0; i < zahl; i++) {
      const e = this.eigene[von + i]!;
      d.setInt8(KOPF + i * 3, e.x);
      d.setInt8(KOPF + i * 3 + 1, e.y);
      d.setUint8(KOPF + i * 3 + 2, e.tasten);
    }
    return p;
  }

  /** Verarbeitet ein Paket. Falsches, Altes und Doppeltes ist unschädlich. */
  empfange(wer: number, p: Uint8Array): boolean {
    const f = this.fremde[wer];
    if (!f || f.weg) return false;
    if (p.length < KOPF || p[0] !== PAKET || p[1] !== (this.runde & 255)) return false;
    const d = new DataView(p.buffer, p.byteOffset, p.byteLength);
    const von = d.getUint32(2), zahl = d.getUint8(6);
    if (p.length !== KOPF + zahl * 3 || von > f.eingaben.length) return false;
    for (let i = f.eingaben.length - von; i < zahl; i++) {
      const n = f.eingaben.length;
      const e = { x: d.getInt8(KOPF + i * 3), y: d.getInt8(KOPF + i * 3 + 1), tasten: d.getUint8(KOPF + i * 3 + 2) };
      if (e.tasten & Taste.Aufgabe) e.tasten = 0;       // das bestimmen die Verbliebenen
      f.eingaben.push(e);
      const geraten = this.benutzt.get(n)?.[wer];
      if (n < this.schritt && geraten && !gleich(geraten, e)) this.falschAb = Math.min(this.falschAb, n);
    }
    f.angekommen = Math.max(f.angekommen, Math.min(d.getUint32(7), this.eigene.length));
    const schritt = d.getUint32(11);
    if (schritt >= f.schritt) {
      f.schritt = schritt;
      // Die Laufzeit steckt in beiden Werten gleich und hebt sich auf
      f.abstand += ((this.schritt - schritt - d.getInt32(15)) / 2 - f.abstand) * 0.1;
    }
    if (d.getUint32(19) !== 0xffffffff) this.fremdeSummen.set(d.getUint32(19), d.getInt32(23));
    return true;
  }

  istWeg(wer: number): boolean { return this.fremde[wer]?.weg ?? false; }

  /** Legt fest, ab wann jemand draußen ist, der die Verbindung verloren hat. */
  schliesseAus(wer: number): Ausstieg | null {
    const f = this.fremde[wer];
    if (!f || f.weg) return null;
    return { wer, ab: f.eingaben.length, letzte: f.eingaben.slice(-60).map((e) => [e.x, e.y, e.tasten]) };
  }

  /** Alle Verbliebenen: Er scheidet genau bei diesem Schritt aus, egal wie viel jeder schon von ihm kannte. */
  scheide({ wer, ab, letzte }: Ausstieg): boolean {
    const f = this.fremde[wer];
    if (!f || f.weg || f.eingaben.length < ab - letzte.length) return false;
    for (let n = f.eingaben.length; n < ab; n++) {
      const [x, y, tasten] = letzte[letzte.length - (ab - n)]!;
      f.eingaben.push({ x, y, tasten });
      this.falschAb = Math.min(this.falschAb, n);
    }
    f.eingaben.length = ab;
    f.eingaben.push({ x: 0, y: 0, tasten: Taste.Aufgabe });
    // Diese Eingabe gilt ab jetzt weiter. Ging er schon beim Herunterzählen, wirkt sie mit dem Startschuss.
    f.weg = true;
    this.falschAb = Math.min(this.falschAb, ab);
    this.gemeldet = Math.min(this.gemeldet, this.falschAb);
    this.pruefeAb = ab + PRUEFABSTAND * 2;
    for (const n of this.summen.keys()) if (n >= this.falschAb) this.summen.delete(n);
    return true;
  }
}
