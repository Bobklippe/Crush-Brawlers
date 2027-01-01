/**
 * Spielt ein Lied im Browser: plant Noten gut 100 ms voraus, damit Tempo, Tonart, Instrument und Effekte sofort wirken.
 * Genre, Melodie und Abschnitt wechseln am nächsten Taktanfang. Ins Netz geht es nur, um die Töne eines Instruments einmal zu laden.
 */
import { entschluessle, versatz } from '../klangschau/klang';
import type { Fx, ZeilenId } from './genres';
import { hallraum, Kette } from './effekte';
import { baueJubel, baueTakt, faden, JUBEL, loese, passe, RASTER, ZEILEN, type Lied, type Note, type Teil } from './satz';
import TOENE from './toene.json';

interface Klangsatz { name: string; gehalten?: number; toene?: number[][]; satz?: Record<string, number[][]> }
export const KLAENGE = TOENE as unknown as Record<string, Klangsatz>;
/** Tiefe Klänge drücken sonst alles andere weg. Abgestimmt mit `node werkzeuge/musikeditor.mjs klang`. */
const PEGEL: Record<string, number> = { acht: 0.5, elektro: 0.72, trap: 0.66, synthbass: 0.8, knurr: 0.8 };
interface Geladen { b: AudioBuffer; um: number }
const lager = new Map<string, Promise<Geladen | null>>(), fertig = new Map<string, Geladen>();
/** 0,1 s Vorlauf steht vor jedem Klangsatz, siehe `mit_marke` in `klang/baukasten.py`. */
const VORLAUF = 0.1;
export function ladeKlang(id: string): Promise<Geladen | null> {
  let p = lager.get(id);
  if (!p) lager.set(id, p = (async () => {
    try {
      const r = await fetch(`./musiktoene/${id}.mp3`);
      if (!r.ok) throw new Error(id);
      const b = await entschluessle(await r.arrayBuffer()), g = { b, um: versatz(b) + VORLAUF };
      fertig.set(id, g);
      return g;
    } catch { lager.delete(id); return null; }
  })());
  return p;
}
export function gebraucht(l: Lied): string[] {
  const s = new Set<string>();
  for (const z of ZEILEN) for (const teil of [0, 1, 2] as Teil[]) { const { instr, muster, genre } = loese(l, z, teil); s.add(instr); if (instr === 'kraft' && /heavy|metal/.test(z === 'begleitung' ? muster : genre.id)) s.add('daempfer'); if (z === 'uebergaenge' && muster === 'anlauf') s.add('ort'); }
  return [...s];
}

/** Das Mischpult: eine Spur je Zeile mit Effekten, Lautstärke und Seite, dazu ein Hallraum und ein Begrenzer für alles. */
export class Pult {
  private readonly spuren = new Map<ZeilenId, { kette: Kette; laut: GainNode; seite: StereoPannerNode; hall: GainNode }>();
  readonly summe: GainNode;
  private stimmen = 0; private reihe = 0;
  private klingen = new Set<AudioBufferSourceNode>();
  constructor(readonly c: BaseAudioContext) {
    const raum = hallraum(c), begrenzer = c.createDynamicsCompressor();
    this.summe = c.createGain();
    this.summe.gain.value = 0.62;
    begrenzer.threshold.value = -5; begrenzer.ratio.value = 16; begrenzer.attack.value = 0.002; begrenzer.release.value = 0.12; begrenzer.knee.value = 3;
    raum.connect(this.summe); this.summe.connect(begrenzer).connect(c.destination);
    for (const z of ZEILEN) {
      const kette = new Kette(c), laut = c.createGain(), seite = c.createStereoPanner(), hall = c.createGain();
      kette.aus.connect(laut).connect(seite).connect(this.summe);
      seite.connect(hall).connect(raum);
      this.spuren.set(z, { kette, laut, seite, hall });
    }
  }
  /** Stellt alle Regler auf das Lied ein. */
  stelle(l: Lied): void {
    const solo = ZEILEN.some((z) => l.zeilen[z].solo), c = this.c;
    for (const z of ZEILEN) {
      const e = l.zeilen[z], s = this.spuren.get(z)!, fx: Fx = loese(l, z).fx, an = solo ? e.solo : !e.stumm, sanft = (p: AudioParam, w: number) => { if (c.currentTime === 0) p.value = w; else p.setTargetAtTime(w, c.currentTime, 0.015); };
      s.kette.setze(fx, l.tempo);
      sanft(s.laut.gain, an ? (e.laut / 100) ** 1.5 : 0);
      sanft(s.seite.pan, e.seite / 100);
      sanft(s.hall.gain, ((fx.hall?.[0] ?? 0) / 100) * 1.3);
    }
  }
  note(n: Note, zeit: number, dauer: number, tonart: number): boolean {
    const k = KLAENGE[n.instr], g = fertig.get(n.instr);
    if (!k || !g) { void ladeKlang(n.instr); return false; }
    // Ein schwaches Handy soll lieber eine leise Note weglassen als stottern
    if (this.stimmen > 90 && !(this.c instanceof OfflineAudioContext)) return false;
    let ab: number, lang: number, tempo = 1;
    if (n.trommel) { const s = k.satz?.[n.trommel]; if (!s) return false; [ab, lang] = s[this.reihe++ % s.length] as [number, number]; } else {
      const ziel = passe(n.n + tonart, n.instr);
      const t = k.toene!.reduce((a, b) => (Math.abs(b[0]! - ziel) < Math.abs(a[0]! - ziel) ? b : a));
      tempo = 2 ** ((ziel - t[0]!) / 12); ab = t[1]!; lang = t[2]!;
    }
    const q = this.c.createBufferSource(), h = this.c.createGain(), da = lang / tempo;
    // Gehaltene Töne enden mit der Note, gezupfte klingen aus
    const aus = n.trommel ? 0.02 : k.gehalten ? 0.09 : 0.35, bis = n.trommel ? da : Math.min(da, Math.max(0.05, dauer) + aus);
    const v = n.v * (PEGEL[n.instr] ?? 1);
    q.buffer = g.b; q.playbackRate.value = tempo;
    h.gain.setValueAtTime(0, zeit);
    h.gain.linearRampToValueAtTime(v, zeit + 0.002);
    h.gain.setValueAtTime(v, zeit + Math.max(0.003, bis - aus));
    h.gain.linearRampToValueAtTime(0, zeit + bis);
    q.connect(h).connect(this.spuren.get(n.zeile)!.kette.ein);
    q.start(zeit, g.um + ab, bis * tempo);
    this.stimmen++; this.klingen.add(q);
    q.onended = () => { this.stimmen--; this.klingen.delete(q); h.disconnect(); };
    return true;
  }
  still(): void { for (const q of this.klingen) try { q.stop(); } catch { /* schon zu Ende */ } }
}

const gleicherBau = (a: Lied, b: Lied) => a.melodie === b.melodie && a.misch === b.misch && a.genres.join() === b.genres.join();
/** Sucht nach einem Wechsel von Melodie oder Takt die Stelle, die der alten entspricht. */
export function uebersetze(alt: Lied, neu: Lied, nr: number): number {
  const a = faden(alt), b = faden(neu), s = a.stellen[Math.min(nr, a.takte - 1)]!;
  let abschnitt = 0;
  for (let i = 1; i <= Math.min(nr, a.takte - 1); i++) if (a.stellen[i]!.i === 0) abschnitt++;
  let n = 0;
  for (let i = 0; i < b.takte; i++) { if (i && b.stellen[i]!.i === 0) n++; if (n === abschnitt) return i + Math.floor((s.i / s.von) * b.stellen[i]!.von); }
  return 0;
}

export class Spieler {
  private c: AudioContext | null = null;
  private pult: Pult | null = null;
  private uhr = 0;
  laeuft = false;
  /** Was gerade klingt und was ab dem nächsten Takt gilt. */
  private stand: Lied; private neu: Lied | null = null;
  teil: Teil = 0; private zielTeil: Teil = 0;
  /** Alles in Rasterteilen ab Liedanfang. `anker` verbindet Stelle und Uhrzeit, `geplant` ist schon eingeplant. */
  private anker = { pos: 0, zeit: 0 }; private geplant = 0;
  private takt: { nr: number; noten: Note[] } | null = null;
  private jubelAb = -1; private jubelWunsch = false;
  /** Nur dieser Bereich wird wiederholt, in Takten, das Ende gehört dazu. */
  schleife: [number, number] | null = null;
  /** Wann jede Zeile zuletzt einen Ton bekam, für die Lichter. */
  readonly licht = new Map<ZeilenId, number>();
  beiTakt: (nr: number, teil: Teil) => void = () => undefined;
  constructor(l: Lied) { this.stand = structuredClone(l); }

  private get jetzt(): number { return this.c?.currentTime ?? 0; }
  private posBei(zeit: number): number { return this.anker.pos + Math.max(0, zeit - this.anker.zeit) * (this.stand.tempo / 60) * RASTER; }
  private zeitBei(pos: number): number { return this.anker.zeit + ((pos - this.anker.pos) / RASTER) * (60 / this.stand.tempo); }
  private get weit(): number { return faden(this.stand).schlaege * RASTER; }
  get uhrzeit(): number { return this.jetzt; }
  /** Takt und Schlag, die man gerade hört. */
  get stelle(): { takt: number; schlag: number } { const p = this.laeuft ? this.posBei(this.jetzt) : this.anker.pos, t = Math.floor(p / this.weit); return { takt: Math.min(t, faden(this.stand).takte - 1), schlag: (p - t * this.weit) / RASTER }; }
  get naechsterTeil(): Teil { return this.zielTeil; }
  get jubelt(): boolean { return this.jubelAb >= 0 || this.jubelWunsch; }

  /** Übernimmt Änderungen. Was den Takt ändern kann, erst am nächsten Taktanfang, alles andere sofort. */
  setze(l: Lied): void {
    const k = structuredClone(l);
    for (const i of gebraucht(k)) void ladeKlang(i);
    if (!gleicherBau(this.stand, k) && this.laeuft) { this.neu = k; return; }
    if (this.laeuft && k.tempo !== this.stand.tempo) { const p = this.posBei(this.jetzt); this.anker = { pos: p, zeit: this.jetzt }; }
    if (!this.laeuft && !gleicherBau(this.stand, k)) { const nr = uebersetze(this.stand, k, this.stelle.takt); this.stand = k; this.anker = { pos: nr * this.weit, zeit: 0 }; } else this.stand = k;
    this.neu = null;
    this.takt = null;
    this.pult?.stelle(this.stand);
  }
  setzeTeil(t: Teil): void { this.zielTeil = t; if (!this.laeuft) { this.teil = t; this.takt = null; } }
  /** Rauswurf: am nächsten Takt spielt die Belohnung, danach geht es ruhig weiter. */
  jubel(): void { this.jubelWunsch = true; }
  springe(takt: number, schlag = 0): void {
    const p = Math.max(0, takt * this.weit + schlag * RASTER);
    this.pult?.still();
    this.anker = { pos: p, zeit: this.jetzt + 0.06 }; this.geplant = p; this.takt = null; this.jubelAb = -1;
  }
  async starte(): Promise<void> {
    // Muss im Antippen selbst entstehen, sonst bleibt es auf dem iPhone stumm
    this.c ??= new AudioContext({ latencyHint: 'interactive' });
    void this.c.resume();
    this.pult ??= new Pult(this.c);
    this.pult.stelle(this.stand);
    await Promise.all(gebraucht(this.stand).map(ladeKlang));
    if (this.laeuft) return;
    this.laeuft = true;
    this.anker = { pos: this.anker.pos, zeit: this.jetzt + 0.08 }; this.geplant = this.anker.pos; this.takt = null;
    this.uhr = window.setInterval(() => this.plane(), 25);
    this.plane();
  }
  halte(): void { if (!this.laeuft) return; const s = this.stelle; clearInterval(this.uhr); this.laeuft = false; this.jubelAb = -1; this.jubelWunsch = false; this.pult?.still(); if (this.neu) { const n = this.neu; this.neu = null; this.setze(n); } else this.anker = { pos: s.takt * this.weit, zeit: 0 }; }
  /** Nur ein paar Noten zum Probehören, ohne das Lied. */
  async tippe(zeile: ZeilenId, noten: Omit<Note, 'zeile'>[], sekJeRaster: number): Promise<void> {
    this.c ??= new AudioContext({ latencyHint: 'interactive' }); void this.c.resume();
    this.pult ??= new Pult(this.c); this.pult.stelle(this.stand);
    await Promise.all([...new Set(noten.map((n) => n.instr))].map(ladeKlang));
    const t = this.c.currentTime + 0.05;
    for (const n of noten) this.pult.note({ ...n, zeile }, t + n.t * sekJeRaster, n.d * sekJeRaster, 0);
  }

  private plane(): void {
    if (!this.pult || !this.laeuft) return;
    // Im Hintergrund weckt der Browser nur einmal je Sekunde
    const bis = this.posBei(this.jetzt + (document.hidden ? 1.4 : 0.13));
    for (let runde = 0; this.geplant < bis && runde < 40; runde++) {
      const nr = Math.floor(this.geplant / this.weit + 1e-9), anfang = nr * this.weit;
      if (Math.abs(this.geplant - anfang) < 1e-6 && this.taktanfang(nr)) continue;
      if (this.takt?.nr !== nr) this.takt = { nr, noten: this.noten(nr) };
      const ende = Math.min(bis, anfang + this.weit);
      for (const n of this.takt.noten) {
        const p = anfang + n.t;
        if (p < this.geplant - 1e-6 || p >= ende - 1e-6) continue;
        const z = Math.max(this.jetzt, this.zeitBei(p));
        if (this.pult.note(n, z, (n.d / RASTER) * (60 / this.stand.tempo), this.stand.tonart)) this.licht.set(n.zeile, z);
      }
      this.geplant = ende;
    }
  }
  /** Alles, was am Taktanfang wechselt. Wahr, wenn die Stelle sich geändert hat und neu gerechnet werden muss. */
  private taktanfang(nr: number): boolean {
    const springe = (ziel: number, tempoAlt = this.stand.tempo) => { const z = this.anker.zeit + ((this.geplant - this.anker.pos) / RASTER) * (60 / tempoAlt); this.anker = { pos: ziel * this.weit, zeit: z }; this.geplant = this.anker.pos; if (this.jubelAb >= 0) this.jubelAb = ziel; this.takt = null; };
    if (this.neu) {
      const alt = this.stand, n = this.neu;
      this.neu = null; this.stand = n;
      springe(uebersetze(alt, n, Math.min(nr, faden(alt).takte - 1)), alt.tempo);
      this.pult!.stelle(n);
      return true;
    }
    const ende = this.schleife ? this.schleife[1] + 1 : faden(this.stand).takte, von = this.schleife?.[0] ?? 0;
    if (nr >= ende || (this.schleife && nr < von)) { springe(von); return true; }
    if (this.jubelAb >= 0 && (nr - this.jubelAb) * faden(this.stand).schlaege >= JUBEL) { this.jubelAb = -1; this.zielTeil = 0; this.takt = null; }
    if (this.jubelWunsch) { this.jubelWunsch = false; this.jubelAb = nr; this.takt = null; }
    if (this.zielTeil !== this.teil) { this.teil = this.zielTeil; this.takt = null; }
    const wann = (this.zeitBei(this.geplant) - this.jetzt) * 1000, teil = this.teil;
    setTimeout(() => { if (this.laeuft) this.beiTakt(nr, teil); }, Math.max(0, wann));
    return false;
  }
  private noten(nr: number): Note[] {
    const n = baueTakt(this.stand, nr, this.teil);
    if (this.jubelAb < 0) return n;
    const um = (nr - this.jubelAb) * this.weit;
    return [...n.filter((x) => x.zeile === 'schlagzeug'), ...baueJubel(this.stand).filter((x) => x.t >= um && x.t < um + this.weit).map((x) => ({ ...x, t: x.t - um }))];
  }
}

/** Rechnet ein Stück ohne zu spielen, schneller als in Echtzeit. Zum Prüfen und zum Mitnehmen als Datei. */
export async function rechne(l: Lied, folge: { takt: number; teil: Teil }[], rate = 44_100): Promise<AudioBuffer> {
  await Promise.all(gebraucht(l).map(ladeKlang));
  const sek = (faden(l).schlaege * 60) / l.tempo, c = new OfflineAudioContext(2, Math.ceil((folge.length * sek + 1.5) * rate), rate), p = new Pult(c);
  p.stelle(l);
  folge.forEach((f, i) => { for (const n of baueTakt(l, f.takt, f.teil)) p.note(n, i * sek + (n.t / RASTER) * (60 / l.tempo), (n.d / RASTER) * (60 / l.tempo), l.tonart); });
  return c.startRendering();
}
