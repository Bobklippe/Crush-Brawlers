import { beiAenderung, einstellungen } from '../einstellungen';
import { MARKEN, VORLAUF, type Klang } from './marken';

export type Stueck = 'titel' | 'kampf';
/** Länge der Schleifen in Sekunden, passend zu Tempo und Takten in `klang/musik.py`. */
const LAENGE = { titel: (16 * 4 * 60) / 86, kampf: (32 * 4 * 60) / 144 } as const;
/** So viel spielt jedes Stück vor und nach der Schleife weiter. */
const UEBERHANG = 0.15;
const STIMMEN = 26;

interface Aufnahme { puffer: AudioBuffer; /** Beginn des Inhalts, nach dem Knacks am Anfang. */ ab: number }
export interface Art { /** -1 links bis 1 rechts. */ ort?: number; laut?: number; hoehe?: number; nach?: number }

/**
 * Tonausgabe über Web Audio. Browser erlauben Ton erst nach der ersten Berührung, bis dahin bleibt alles still.
 * Fehlt Ton ganz oder lädt eine Datei nicht, läuft das Spiel ohne weiter.
 */
class Ton {
  private ctx: AudioContext | null = null;
  private effekte!: GainNode;
  private musik!: GainNode;
  private leiser!: GainNode;
  private dumpf!: BiquadFilterNode;
  private hitzeRegler!: GainNode;
  private geraeusche: Aufnahme | null = null;
  private readonly stuecke = new Map<string, Aufnahme>();
  private laeuft: { was: Stueck; laut: GainNode; quellen: AudioBufferSourceNode[] } | null = null;
  private will: Stueck | null = null;
  private stimmen = 0;
  private hitzig = 0;
  private gedaempft = false;
  private readonly zuletzt = new Map<Klang, number>();

  constructor() {
    for (const n of ['pointerup', 'touchend', 'keydown'] as const) addEventListener(n, () => this.wecke(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) void this.ctx.suspend().catch(() => undefined); else this.wecke();
    });
    beiAenderung(() => this.regle());
  }

  /** Lädt erst die Geräusche, dann die Musik. Hält den Start des Spiels nicht auf. */
  async lade(): Promise<void> {
    try {
      const ctx = this.ctx = new AudioContext({ latencyHint: 'interactive' });
      const presse = ctx.createDynamicsCompressor();
      presse.threshold.value = -14; presse.ratio.value = 5; presse.attack.value = 0.002; presse.release.value = 0.16;
      presse.connect(ctx.destination);
      this.effekte = ctx.createGain();
      this.effekte.connect(presse);
      this.musik = ctx.createGain();
      this.leiser = ctx.createGain();
      this.dumpf = ctx.createBiquadFilter();
      this.dumpf.type = 'lowpass';
      this.dumpf.frequency.value = 20000;
      this.dumpf.connect(this.leiser).connect(this.musik).connect(presse);
      this.hitzeRegler = ctx.createGain();
      this.hitzeRegler.gain.value = 0;
      this.hitzeRegler.connect(this.dumpf);
      this.regle();
      this.geraeusche = await this.hole('effekte');
      for (const n of ['titel', 'kampf', 'hitze']) {
        this.stuecke.set(n, await this.hole(n));
        this.beginne();
      }
    } catch (e) {
      console.warn('Ton nicht verfügbar', e);
    }
  }

  private async hole(name: string): Promise<Aufnahme> {
    const a = await fetch(`${import.meta.env.BASE_URL}klang/${name}.mp3`);
    if (!a.ok) throw new Error(`${name}: ${a.status}`);
    const puffer = await this.ctx!.decodeAudioData(await a.arrayBuffer());
    // Je nach Browser rutscht MP3 etwas nach hinten. Der Knacks am Anfang verrät, um wie viel
    const d = puffer.getChannelData(0), bis = Math.floor(0.085 * puffer.sampleRate);
    let wo = 0;
    for (let i = 1; i < bis; i++) if (Math.abs(d[i]!) > Math.abs(d[wo]!)) wo = i;
    return { puffer, ab: wo / puffer.sampleRate + VORLAUF };
  }

  private wecke(): void {
    // Auf dem iPhone heißt der Zustand nach einem Anruf „interrupted“, deshalb nicht nur „suspended“ prüfen
    if (this.ctx && this.ctx.state !== 'running' && !document.hidden) void this.ctx.resume().then(() => this.beginne()).catch(() => undefined);
  }

  private regle(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    // Quadratisch, so wirkt der Regler gleichmäßig
    this.effekte.gain.setTargetAtTime(einstellungen.geraeuschLaut ** 2 * 1.5, t, 0.03);
    this.musik.gain.setTargetAtTime(einstellungen.musikLaut ** 2 * 0.8, t, 0.05);
  }

  get bereit(): boolean { return this.ctx?.state === 'running'; }

  /** Spielt ein Geräusch. Gibt eine Funktion zurück, die es abbricht. */
  spiele(name: Klang, a: Art = {}): () => void {
    const ctx = this.ctx, g = this.geraeusche;
    if (!ctx || !g || ctx.state !== 'running' || this.stimmen >= STIMMEN || !einstellungen.geraeuschLaut) return () => {};
    // Dasselbe zweimal im selben Augenblick klingt nur lauter und blechern
    const jetzt = ctx.currentTime;
    if (!a.nach && jetzt - (this.zuletzt.get(name) ?? -1) < 0.035) return () => {};
    this.zuletzt.set(name, jetzt);
    const [ab, dauer] = MARKEN[name], q = ctx.createBufferSource(), laut = ctx.createGain();
    q.buffer = g.puffer;
    q.playbackRate.value = a.hoehe ?? 1;
    laut.gain.value = a.laut ?? 1;
    q.connect(laut);
    if (a.ort && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.75, Math.min(0.75, a.ort));
      laut.connect(p).connect(this.effekte);
    } else laut.connect(this.effekte);
    this.stimmen++;
    q.onended = () => { this.stimmen--; laut.disconnect(); };
    q.start(jetzt + (a.nach ?? 0), g.ab + ab, dauer);
    return () => { laut.gain.setTargetAtTime(0, ctx.currentTime, 0.02); try { q.stop(ctx.currentTime + 0.1); } catch { /* schon zu Ende */ } };
  }

  /** Wechselt weich zu einem anderen Stück. */
  spieleMusik(was: Stueck | null): void {
    if (was === this.will) return;
    this.will = was;
    this.beginne();
  }

  private beginne(): void {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || (this.laeuft?.was ?? null) === this.will) return;
    const was = this.will;
    if (was && (!this.stuecke.has(was) || (was === 'kampf' && !this.stuecke.has('hitze')))) return;
    const t = ctx.currentTime, alt = this.laeuft;
    if (alt) {
      alt.laut.gain.setTargetAtTime(0, t, 0.25);
      for (const q of alt.quellen) q.stop(t + 1.5);
    }
    this.laeuft = null;
    if (!was) return;
    const laut = ctx.createGain();
    laut.gain.setValueAtTime(0, t);
    laut.gain.linearRampToValueAtTime(1, t + (was === 'titel' ? 1.6 : 0.08));
    laut.connect(this.dumpf);
    const quellen = (was === 'kampf' ? ['kampf', 'hitze'] : [was]).map((n) => {
      const s = this.stuecke.get(n)!, q = ctx.createBufferSource();
      q.buffer = s.puffer;
      q.loop = true;
      q.loopStart = s.ab + UEBERHANG;
      q.loopEnd = q.loopStart + LAENGE[was];
      q.connect(n === 'hitze' ? this.hitzeRegler : laut);
      // Beide Spuren beginnen im selben Augenblick, sonst laufen sie auseinander
      q.start(t + 0.05, q.loopStart);
      return q;
    });
    this.laeuft = { was, laut, quellen };
  }

  /** 0 bis 1: Wie eng es im Kampf gerade ist. Blendet Trommeln und Bläser dazu. */
  hitze(wert: number): void {
    if (!this.ctx || wert === this.hitzig) return;
    this.hitzig = wert;
    this.hitzeRegler.gain.setTargetAtTime(wert * 0.6, this.ctx.currentTime, wert ? 0.5 : 0.2);
  }

  /** Zeitlupe oder Pause: Die Musik klingt wie durch eine Wand. */
  daempfe(an: boolean): void {
    if (!this.ctx || an === this.gedaempft) return;
    this.gedaempft = an;
    const t = this.ctx.currentTime;
    this.dumpf.frequency.setTargetAtTime(an ? 420 : 20000, t, an ? 0.03 : 0.12);
    this.leiser.gain.setTargetAtTime(an ? 0.6 : 1, t, 0.06);
  }

  /** Macht der Musik kurz Platz für einen großen Knall. */
  ducke(tiefe = 0.35, dauer = 0.5): void {
    if (!this.ctx || this.gedaempft) return;
    const t = this.ctx.currentTime, g = this.leiser.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(tiefe, t, 0.012);
    g.setTargetAtTime(1, t + dauer * 0.4, dauer * 0.5);
  }

  /** Nur zum Prüfen. */
  info(): object {
    return { zustand: this.ctx?.state, geraeusche: !!this.geraeusche, versatz: this.geraeusche && +(this.geraeusche.ab - VORLAUF).toFixed(4), stuecke: [...this.stuecke.keys()], musik: this.laeuft?.was ?? null, hitze: this.hitzig, gedaempft: this.gedaempft, stimmen: this.stimmen };
  }
}

export const ton = new Ton();
