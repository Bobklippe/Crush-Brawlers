import type { Arena } from '../regeln/arena';
import { KEINE_EINGABE, kopiere, pruefsumme, rechneSchritt, type Eingabe, type Ereignis, type Zustand } from '../regeln/spiel';
import type { FigurWerte } from '../regeln/werte';

/** Eigene Eingaben wirken so viele Schritte später. Das erspart die meisten Berichtigungen und ist kaum zu spüren. */
const VERZUG = 2;
/** So weit rechnet ein Gerät höchstens mit geratenen Eingaben voraus, danach wartet es. */
const VORAUS = 12;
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
 * Hält zwei Geräte im Gleichlauf. Jedes rechnet das ganze Spiel selbst, ausgetauscht werden nur Eingaben. Fehlt die des
 * Gegners noch, gilt seine letzte weiter. War das falsch, geht es zum betroffenen Schritt zurück und rechnet neu.
 */
export class Gleichlauf {
  /** Nummer des nächsten Schritts. */
  schritt = 0;
  jetzt: Zustand;
  davor: Zustand;
  /** Die Spielstände der Geräte passen nicht mehr zusammen. Darf nie passieren. */
  auseinander = false;
  private readonly eigene: Eingabe[] = [];
  private readonly fremde: Eingabe[] = [];
  private readonly benutzt = new Map<number, Eingabe>();
  /** Spielstand vor jedem Schritt, soweit er noch gebraucht wird. */
  private readonly staende = new Map<number, Zustand>();
  private readonly passiert = new Map<number, Ereignis[]>();
  private readonly gezeigt = new Map<number, Set<string>>();
  private readonly summen = new Map<number, number>();
  /** Bis hierhin hat der Gegner unsere Eingaben. */
  private angekommen = 0;
  private gemeldet = 0;
  private falschAb = Infinity;
  private fremderSchritt = 0;
  private fremderVorsprung = 0;
  private vorsprung = 0;
  private abstand = 0;
  /** Zuletzt sicher bekannter eigener Stand für den Vergleich. Anfangs gibt es noch keinen. */
  private pruefSchritt = 0xffffffff;
  private pruefWert = 0;
  private readonly fremdeSummen = new Map<number, number>();

  constructor(private readonly platz: 0 | 1, private readonly runde: number, start: Zustand, private readonly arena: Arena, private readonly werte: readonly FigurWerte[]) {
    this.jetzt = kopiere(start);
    this.davor = kopiere(start);
    for (let i = 0; i < VERZUG; i++) {
      this.eigene.push(KEINE_EINGABE);
      this.fremde.push(KEINE_EINGABE);
    }
  }

  get kannVor(): boolean { return this.schritt - this.fremde.length < VORAUS; }

  /** Wer dem anderen vorausläuft, rechnet einen Hauch langsamer, der andere etwas schneller. */
  get tempo(): number { return 1 - Math.max(-0.06, Math.min(0.06, this.abstand * 0.02)); }

  private rechne(n: number, sofort: Ereignis[], neu: boolean): void {
    const fremd = this.fremde[n] ?? this.fremde.at(-1) ?? KEINE_EINGABE, eigen = this.eigene[n] ?? KEINE_EINGABE;
    this.staende.set(n, kopiere(this.jetzt));
    this.benutzt.set(n, fremd);
    this.davor = kopiere(this.jetzt);
    const e = rechneSchritt(this.jetzt, this.platz === 0 ? [eigen, fremd] : [fremd, eigen], this.arena, this.werte);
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
    const fest = Math.min(this.schritt, this.fremde.length);
    for (; this.gemeldet < fest; this.gemeldet++) {
      m.sicher.push(...(this.passiert.get(this.gemeldet) ?? []));
      if (this.gemeldet % PRUEFABSTAND === 0) {
        this.pruefSchritt = this.gemeldet;
        this.pruefWert = pruefsumme(this.staende.get(this.gemeldet)!) | 0;
        this.summen.set(this.pruefSchritt, this.pruefWert);
        this.summen.delete(this.pruefSchritt - PRUEFABSTAND * 8);
      }
    }
    for (const [n, wert] of this.fremdeSummen) {
      const mein = this.summen.get(n);
      if (mein !== undefined && mein !== wert) this.auseinander = true;
      if (mein !== undefined || n < this.gemeldet - PRUEFABSTAND * 4) this.fremdeSummen.delete(n);
    }
    for (const lager of [this.staende, this.passiert, this.gezeigt, this.benutzt]) {
      for (const n of lager.keys()) if (n < fest - 4) lager.delete(n); else break;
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

  /** Alles, was der Gegner noch nicht bestätigt hat. Verlorene Pakete gleicht so das nächste aus. */
  paket(): Uint8Array {
    const von = this.angekommen, zahl = Math.min(80, this.eigene.length - von);
    const p = new Uint8Array(KOPF + zahl * 3), d = new DataView(p.buffer);
    d.setUint8(0, PAKET);
    d.setUint8(1, this.runde & 255);
    d.setUint32(2, von);
    d.setUint8(6, zahl);
    d.setUint32(7, this.fremde.length);
    d.setUint32(11, this.schritt);
    d.setInt32(15, Math.round(this.vorsprung));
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
  empfange(p: Uint8Array): boolean {
    if (p.length < KOPF || p[0] !== PAKET || p[1] !== (this.runde & 255)) return false;
    const d = new DataView(p.buffer, p.byteOffset, p.byteLength);
    const von = d.getUint32(2), zahl = d.getUint8(6);
    if (p.length !== KOPF + zahl * 3 || von > this.fremde.length) return false;
    for (let i = this.fremde.length - von; i < zahl; i++) {
      const n = this.fremde.length;
      const e = { x: d.getInt8(KOPF + i * 3), y: d.getInt8(KOPF + i * 3 + 1), tasten: d.getUint8(KOPF + i * 3 + 2) };
      this.fremde.push(e);
      const geraten = this.benutzt.get(n);
      if (n < this.schritt && geraten && !gleich(geraten, e)) this.falschAb = Math.min(this.falschAb, n);
    }
    this.angekommen = Math.max(this.angekommen, Math.min(d.getUint32(7), this.eigene.length));
    const schritt = d.getUint32(11);
    if (schritt >= this.fremderSchritt) {
      this.fremderSchritt = schritt;
      this.vorsprung = this.schritt - schritt;
      this.fremderVorsprung = d.getInt32(15);
      // Die Laufzeit steckt in beiden Werten gleich und hebt sich auf
      this.abstand += ((this.vorsprung - this.fremderVorsprung) / 2 - this.abstand) * 0.1;
    }
    if (d.getUint32(19) !== 0xffffffff) this.fremdeSummen.set(d.getUint32(19), d.getInt32(23));
    return true;
  }
}
