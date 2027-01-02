import { beiAenderung, einstellungen } from '../einstellungen';
import { ZUEGE } from './zuege';
import { Schlag } from '../regeln/angriffe';
import { MARKEN, VORLAUF, type Klang } from './marken';
import { FIGURENRUFE, type Packruf } from './rufe';
import { ADNAYA_RUFE, type Ruf } from './stimmen';

/** `dach` gehört zum Dachgarten, `turm` zum Leuchtturm, `mond` zum Traummond, `traeger` zum Trägerschiff, `burg` zur Burgruine. */
export type Kampfstueck = 'dach' | 'turm' | 'mond' | 'traeger' | 'burg';
/** Länge der Schleife und Abstand der Schläge in Sekunden, passend zu den Skripten `klang/musik_<arena>.py`. `jubel`: eigene Belohnungsmelodie. */
const STUECKE: Record<Kampfstueck, { laenge: number; schlag: number; jubel: string; /** Schläge der Belohnungsmelodie, sonst `JUBEL`. */ jubelSchlaege?: number; /** Hat eine sechste Spur, die nur nachts spielt. */ nacht?: true }> = {
  dach: { laenge: (40 * 4 * 60) / 176, schlag: 60 / 176, jubel: 'dach-belohnung' }, turm: { laenge: (48 * 2 * 60) / 112, schlag: 60 / 112, jubel: 'turm-belohnung' }, mond: { laenge: (48 * 3 * 60) / 208, schlag: 60 / 208, jubel: 'mond-belohnung', jubelSchlaege: 12 }, traeger: { laenge: (40 * 4 * 60) / 172, schlag: 60 / 172, jubel: 'traeger-belohnung' }, burg: { laenge: (40 * 3 * 60) / 138, schlag: 60 / 138, jubel: 'burg-belohnung', jubelSchlaege: 6, nacht: true },
};
const ALLE = Object.keys(STUECKE) as Kampfstueck[];
/** Die Kampfmusik besteht aus Schichten. Takt und Grund laufen immer, die anderen kommen zwischen `von` und `bis` dazu. */
const SCHICHTEN = [{ n: 'takt', von: -1, bis: 0 }, { n: 'grund', von: -1, bis: 0 }, { n: 'streicher', von: 0.1, bis: 0.35 }, { n: 'gitarre', von: 0.38, bis: 0.62 }, { n: 'wild', von: 0.68, bis: 0.92 }] as const;
/** Alle Spuren eines Stücks, die Nachtspur steht immer hinten. */
const spuren = (was: Kampfstueck): readonly string[] => [...SCHICHTEN.map((s) => s.n), ...(STUECKE[was].nacht ? ['nacht'] : [])];
const datei = (was: Kampfstueck, schicht: string) => `${was}-${schicht}`;
/** Schläge, die alles außer dem Schlagzeug schweigt, solange die Belohnungsmelodie spielt. */
const JUBEL = 8;
/** So viel spielt jedes Stück vor und nach der Schleife weiter. */
const UEBERHANG = 0.15;
const STIMMEN = 26;
/** So hoch reicht die Musik in der Schwerelosigkeit in Hertz. Tiefer verschwinden Spieluhr und Glockenspiel. */
const SCHWEBE_HOEHE = 3200;
/** Abstimmung von Adnayas Stimme zu den übrigen Geräuschen. Untereinander gelten die Lautstärken aus der Zuordnung. */
const STIMME_LAUT = 0.85;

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
  /** Wie viel Musik in den Nachhall der Schwerelosigkeit geht. */
  private echo!: GainNode;
  /** Lautstärke je Schicht, davor `harmonie` für alles, was Töne hat. */
  private readonly schichten: GainNode[] = [];
  private harmonie!: GainNode;
  private jubelBis = 0;
  private geraeusche: Aufnahme | null = null;
  private stimme: Aufnahme | null = null;
  /** Rufe der anderen Figuren, wenn sie gepackt werden oder ein Leben verlieren. */
  private packrufe: Aufnahme | null = null;
  private readonly stuecke = new Map<string, Aufnahme>();
  private laeuft: { was: Kampfstueck; laut: GainNode; quellen: AudioBufferSourceNode[]; seit: number } | null = null;
  private will: Kampfstueck | null = null;
  /** Im Menü blendet die Musik langsam ein. */
  private sanft = false;
  private stimmen = 0;
  private hitzig = 0;
  private gedaempft = false;
  private readonly zuletzt = new Map<string, number>();

  private ruht = false;
  /** Alles still, bis es weitergeht. */
  ruhe(an: boolean): void { this.ruht = an; if (an) void this.ctx?.suspend().catch(() => undefined); else this.wecke(); }

  constructor() {
    for (const n of ['pointerup', 'touchend', 'keydown'] as const) addEventListener(n, () => this.wecke(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) void this.ctx.suspend().catch(() => undefined); else this.wecke();
    });
    beiAenderung(() => this.regle());
    setInterval(() => this.halteNach(), 700);
  }

  /**
   * Lädt neben den Modellen her, was das Hauptmenü braucht: Geräusche und das Lied `was` der Arena, die dort zu sehen ist. `vorne` meldet, wenn beides da ist (oder es
   * keinen Ton gibt), vorher erscheint das Menü nicht. Danach kommen Belohnungsmelodie und Adnayas Stimme.
   */
  async lade(was: Kampfstueck = 'dach', vorne: () => void = () => {}): Promise<void> {
    try {
      const ctx = this.ctx = new AudioContext({ latencyHint: 'interactive' });
      const presse = ctx.createDynamicsCompressor();
      presse.threshold.value = -14; presse.ratio.value = 5; presse.attack.value = 0.002; presse.release.value = 0.16;
      // Die Presse lässt kurze Spitzen durch. Dahinter rundet eine Kennlinie alles über 0,75 weich ab, sonst knackt es.
      const halb = ctx.createGain(), rund = ctx.createWaveShaper(), linie = new Float32Array(4097);
      halb.gain.value = 0.5;
      for (let i = 0; i < linie.length; i++) {
        const x = (i / 2048 - 1) * 2, b = Math.abs(x);
        linie[i] = Math.sign(x) * (b < 0.75 ? b : 0.75 + 0.21 * Math.tanh((b - 0.75) / 0.21));
      }
      rund.curve = linie;
      presse.connect(halb).connect(rund).connect(ctx.destination);
      this.effekte = ctx.createGain();
      this.effekte.connect(presse);
      this.musik = ctx.createGain();
      this.leiser = ctx.createGain();
      ctx.addEventListener('statechange', () => this.beginne());
      this.dumpf = ctx.createBiquadFilter();
      this.dumpf.type = 'lowpass';
      this.dumpf.frequency.value = 20000;
      this.dumpf.connect(this.leiser).connect(this.musik).connect(presse);
      // Nachhall der Schwerelosigkeit: ein Echo im Abstand von anderthalb Schlägen des Mondwalzers
      const spaeter = ctx.createDelay(1), wieder = ctx.createGain();
      this.echo = ctx.createGain();
      this.echo.gain.value = 0;
      spaeter.delayTime.value = 1.5 * STUECKE.mond.schlag;
      wieder.gain.value = 0.5;
      this.dumpf.connect(this.echo).connect(spaeter).connect(this.leiser);
      spaeter.connect(wieder).connect(spaeter);
      this.regle();
      await Promise.all([
        this.hole('effekte').then((a) => { this.geraeusche = a; }),
        this.holeKampf(this.will ?? was),
        Object.keys(ZUEGE).length ? this.hole('zuege').then((a) => { this.zuege = a; }, () => undefined) : null,
      ]);
      vorne();
      this.beginne();
      this.vorneFertig = true;
      void this.hole('stimme-rufe').then((a) => { this.packrufe = a; }, () => undefined);
      if (this.stimmeGewollt || einstellungen.figuren.includes('adnaya')) await this.holeStimme();
    } catch (e) {
      console.warn('Ton nicht verfügbar', e);
      this.kaputt = true;
      vorne();
    }
  }
  private kaputt = false;
  /**
   * Hält die Dateien eines Stücks gepackt bereit (etwa 3 MB), dann ist es in einem Augenblick da. Ausgepackt braucht jedes rund 90 MB
   * Speicher, deshalb bleibt immer nur eines ausgepackt.
   */
  async halteBereit(was: Kampfstueck): Promise<void> {
    if (this.ctx && !this.kaputt) await Promise.all(spuren(was).map((n) => this.gepackt(datei(was, n)).catch(() => undefined)));
  }
  private readonly pakete = new Map<string, Promise<ArrayBuffer>>();
  private gepackt(name: string): Promise<ArrayBuffer> {
    let p = this.pakete.get(name);
    if (!p) {
      p = fetch(`${import.meta.env.BASE_URL}klang/${name}.mp3`).then((a) => { if (!a.ok) throw new Error(`${name}: ${a.status}`); return a.arrayBuffer(); });
      this.pakete.set(name, p);
      p.catch(() => this.pakete.delete(name));
    }
    return p;
  }
  /** Ist alles da, was ein Kampf mit diesem Stück braucht? Ohne Ton immer. */
  hat(was: Kampfstueck): boolean {
    const stimmeFehlt = this.stimmeGewollt && !this.stimme && (!!this.stimmeKommt || !this.vorneFertig);
    return !this.ctx || this.kaputt || (!!this.geraeusche && this.da(was) && !stimmeFehlt);
  }

  private fehlt = 0;
  /**
   * Holt nach, was verpasst wurde. Manche Handys halten den Ton kurz an, etwa beim Wechsel ins Vollbild, und setzen ihn ohne Meldung fort.
   * Fällt der Musikwechsel genau da hinein, liefe sonst den ganzen Kampf die Titelmusik weiter. Auch ein misslungenes Laden wird wiederholt.
   */
  private halteNach(): void {
    if (!this.ctx || document.hidden || (this.laeuft?.was ?? null) === this.will) { this.fehlt = 0; return; }
    this.beginne();
    const was = this.will;
    // Lädt es noch, bleibt ihm viel mehr Zeit: Ein Neuanfang würfe bei langsamem Netz alles schon Geholte weg
    if (!this.vorneFertig || !was || this.da(was) || ++this.fehlt % (this.holt === was ? 60 : 12)) return;
    this.sparsam = true;
    this.holt = null;
    void this.holeKampf(was);
  }

  /** Nach einem Fehlversuch: Aufnahmen mit halber Feinheit, sie brauchen halb so viel Speicher. */
  private sparsam = false;
  private da(was: Kampfstueck): boolean { return spuren(was).every((n) => this.stuecke.has(datei(was, n))); }

  private holt: Kampfstueck | null = null;
  private lauf: Promise<void> = Promise.resolve();
  /** Lädt die Schichten eines Kampfstücks. Die anderen werden vergessen, alle zusammen brauchen auf dem Handy zu viel Speicher. */
  private holeKampf(was: Kampfstueck): Promise<void> {
    if (!this.ctx || this.holt === was) return this.lauf;
    this.holt = was;
    return this.lauf = this.packeAus(was);
  }
  private async packeAus(was: Kampfstueck): Promise<void> {
    try {
      const neu: [string, Aufnahme][] = [], hol = async (n: string) => { neu.push([n, await this.hole(n, this.sparsam)]); };
      // Reicht der Speicher nicht für alles zugleich, eines nach dem anderen, und die alten zuerst weg
      if (this.sparsam) { for (const alt of ALLE) for (const n of spuren(alt)) this.stuecke.delete(datei(alt, n)); for (const n of spuren(was)) await hol(datei(was, n)); }
      else await Promise.all(spuren(was).map((n) => hol(datei(was, n))));
      if (this.holt !== was) return;
      for (const alt of ALLE) if (alt !== was) for (const n of spuren(alt)) this.stuecke.delete(datei(alt, n));
      for (const [n, a] of neu) this.stuecke.set(n, a);
      this.beginne();
    } catch { if (this.holt === was) this.holt = null; }
  }

  /** Die Belohnungsmelodie ist klein, einmal geholte bleiben da. Sie kommt nach dem Lied, damit sie nichts aufhält. */
  private async holeJubel(was: Kampfstueck): Promise<void> { const n = STUECKE[was].jubel; if (!this.stuecke.has(n)) this.stuecke.set(n, await this.hole(n)); }

  private async hole(name: string, klein = false): Promise<Aufnahme> {
    const spielt = name === 'effekte' || name === 'zuege' || name.endsWith('belohnung') || name.startsWith('stimme'), a = await this.gepackt(name);
    // Musik kommt wieder, der Rest wird nur einmal gebraucht. Das Auspacken verbraucht die Daten, deshalb eine Kopie
    if (spielt) this.pakete.delete(name);
    const puffer = await (klein ? new OfflineAudioContext(2, 1, 24000) : this.ctx!).decodeAudioData(spielt ? a : a.slice(0));
    // Je nach Browser rutscht MP3 etwas nach hinten. Der Knacks am Anfang verrät, um wie viel
    const d = puffer.getChannelData(0), bis = Math.floor(0.085 * puffer.sampleRate);
    let wo = 0;
    for (let i = 1; i < bis; i++) if (Math.abs(d[i]!) > Math.abs(d[wo]!)) wo = i;
    return { puffer, ab: wo / puffer.sampleRate + VORLAUF };
  }

  private wecke(): void {
    // Auf dem iPhone heißt der Zustand nach einem Anruf „interrupted“, deshalb nicht nur „suspended“ prüfen
    if (this.ctx && this.ctx.state !== 'running' && !document.hidden && !this.ruht) void this.ctx.resume().then(() => this.beginne()).catch(() => undefined);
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
  spiele(name: Klang, a: Art = {}): () => void { return this.gib(name, this.geraeusche, MARKEN[name], a); }

  private zuege: Aufnahme | null = null;
  /** Nach einer Pause kommt immer Klang 1, bei schnellen Wiederholungen wechseln sich beide ab. */
  private readonly letzter = new Map<string, { welcher: number; wann: number }>();
  /** Eigener Klang einer Bewegung, siehe `zuege.ts`. Falsch heißt: Es gibt keinen, dann klingt der übliche. */
  spieleZug(figur: string, zug: string, a: Art = {}): boolean {
    // Der zweite schnelle Schlag gehört zum ersten: Er setzt dessen Wechsel fort, sonst klänge er noch wie früher
    if (zug === `schlag-${Schlag.Nachschlag}` && !ZUEGE[figur]?.[zug]) zug = `schlag-${Schlag.Leicht}`;
    const paar = ZUEGE[figur]?.[zug];
    if (!paar || !this.zuege || !this.ctx) return false;
    const name = `${figur}-${zug}`, jetzt = this.ctx.currentTime, l = this.letzter.get(name);
    const i = paar.length < 2 ? 0 : l && jetzt - l.wann < 1.5 ? 1 - l.welcher : 0, klang = paar[i];
    this.letzter.set(name, { welcher: i, wann: jetzt });
    if (!klang) return false;      // „wie bisher“ gewählt
    const [ab, dauer, laut, hoehe, nach] = klang;
    this.gib(name, this.zuege, [ab, dauer], { ...a, laut: (a.laut ?? 1) * laut, hoehe: hoehe * (0.97 + Math.random() * 0.06), nach: (a.nach ?? 0) + Math.max(0, nach) });
    return true;
  }

  /** Adnayas Stimme. Gibt es mehrere Töne für denselben Anlass, wechseln sie sich ab. Dazu, wie lange er dauert. */
  rufe(name: Ruf, a: Art = {}): { stopp: () => void; dauer: number } {
    return this.naechster(`ruf-${name}`, ADNAYA_RUFE[name], this.stimme, a);
  }
  /** Ruf einer anderen Figur, wenn sie gepackt wird oder ein Leben verliert. Auch hier kommt nie zweimal hintereinander derselbe. */
  rufeGepackt(figur: string, art: Packruf, a: Art = {}): { stopp: () => void; dauer: number } {
    const l = FIGURENRUFE[figur]?.[art];
    return l?.length ? this.naechster(`ruf-${figur}-${art}`, l, this.packrufe, a) : { stopp: () => {}, dauer: 0 };
  }
  private naechster(name: string, l: readonly (readonly [number, number, number])[], aus: Aufnahme | null, a: Art): { stopp: () => void; dauer: number } {
    const i = ((this.dran.get(name) ?? -1) + 1) % l.length, [ab, dauer, laut] = l[i]!;
    this.dran.set(name, i);
    return { stopp: this.gib(name, aus, [ab, dauer], { ...a, laut: (a.laut ?? 1) * laut * STIMME_LAUT }), dauer: dauer + (a.nach ?? 0) };
  }
  private readonly dran = new Map<string, number>();

  private vorneFertig = false;
  private stimmeGewollt = false;
  private stimmeKommt: Promise<void> | null = null;
  /** Lädt Adnayas Stimme erst, wenn sie gebraucht wird, und nie vor den anderen Klängen. */
  holeStimme(): Promise<void> {
    this.stimmeGewollt = true;
    if (!this.ctx || !this.vorneFertig) return Promise.resolve();
    return this.stimmeKommt ??= this.hole('stimme-adnaya').then((a) => { this.stimme = a; }, () => { this.stimmeKommt = null; });
  }

  private gib(name: string, g: Aufnahme | null, [ab, dauer]: readonly [number, number], a: Art): () => void {
    const ctx = this.ctx;
    if (!ctx || !g || ctx.state !== 'running' || this.stimmen >= STIMMEN || !einstellungen.geraeuschLaut) return () => {};
    // Dasselbe zweimal im selben Augenblick klingt nur lauter und blechern
    const jetzt = ctx.currentTime;
    if (!a.nach && jetzt - (this.zuletzt.get(name) ?? -1) < 0.035) return () => {};
    this.zuletzt.set(name, jetzt);
    const q = ctx.createBufferSource(), laut = ctx.createGain();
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
  spieleMusik(was: Kampfstueck | null, sanft = false): void {
    this.sanft = sanft;
    if (was === this.will) return;
    this.will = was;
    if (was) void this.holeKampf(was);
    this.beginne();
  }

  private verklinge(): void {
    const alt = this.laeuft, t = this.ctx!.currentTime;
    this.laeuft = null;
    if (!alt) return;
    alt.laut.gain.setTargetAtTime(0, t, 0.25);
    for (const q of alt.quellen) q.stop(t + 1.5);
  }

  private beginne(): void {
    const ctx = this.ctx;
    if (!ctx || (this.laeuft?.was ?? null) === this.will) return;
    const was = this.will;
    // Bis das neue da ist, spielt das alte weiter, dann blenden sie ineinander über
    if (was && ctx.state === 'running' && !this.da(was)) return;
    if (was && ctx.state !== 'running') { this.verklinge(); return; }
    const t = ctx.currentTime;
    this.verklinge();
    if (!was) return;
    const laut = ctx.createGain();
    laut.gain.setValueAtTime(0, t);
    laut.gain.linearRampToValueAtTime(1, t + (this.sanft ? 1.2 : 0.08));
    laut.connect(this.dumpf);
    this.schichten.length = 0;
    this.jubelBis = 0;
    this.harmonie = ctx.createGain();
    this.harmonie.connect(laut);
    const seit = t + 0.05;
    const quellen = spuren(was).map((n, i) => {
      const s = this.stuecke.get(datei(was, n))!, q = ctx.createBufferSource();
      q.buffer = s.puffer;
      q.loop = true;
      q.loopStart = s.ab + UEBERHANG;
      q.loopEnd = q.loopStart + STUECKE[was].laenge;
      const regler = ctx.createGain();
      regler.gain.value = this.anteil(i);
      this.schichten.push(regler);
      q.connect(regler).connect(n === 'takt' ? laut : this.harmonie);
      // Alle Spuren beginnen im selben Augenblick, sonst laufen sie auseinander
      q.start(seit, q.loopStart);
      return q;
    });
    this.laeuft = { was, laut, quellen, seit };
  }

  /** Wie laut Schicht `i` beim jetzigen Stand ist, 0 bis 1. */
  private anteil(i: number): number {
    const s = SCHICHTEN[i];
    if (!s) return this.dunkel ? 1 : 0;
    const x = Math.max(0, Math.min(1, (this.hitzig - s.von) / (s.bis - s.von)));
    return x * x * (3 - 2 * x);
  }

  /** 0 bis 1: Wie eng es im Kampf gerade ist. Je höher, desto mehr Instrumente spielen mit. */
  hitze(wert: number): void {
    if (!this.ctx || Math.abs(wert - this.hitzig) < 0.004) return;
    const steigt = wert > this.hitzig;
    this.hitzig = wert;
    this.schichten.forEach((g, i) => g.gain.setTargetAtTime(this.anteil(i), this.ctx!.currentTime, steigt ? 0.35 : 0.8));
  }

  /** Spielt zurzeit nirgends: Beim Rauswurf ruft seit 2. Januar 2027 der Verlierer (`geschehen.ts`). Auf dem nächsten Schlag setzt alles außer dem Schlagzeug aus, und die Belohnungsmelodie erklingt. */
  belohne(): void {
    const ctx = this.ctx, l = this.laeuft, m = l && this.stuecke.get(STUECKE[l.was].jubel), SCHLAG = l ? STUECKE[l.was].schlag : 1;
    if (ctx && l && !m) void this.holeJubel(l.was).catch(() => undefined);
    if (!ctx || !m || !l || ctx.state !== 'running' || ctx.currentTime < this.jubelBis) return;
    const wann = l.seit + Math.ceil((ctx.currentTime + 0.12 - l.seit) / SCHLAG) * SCHLAG, ende = wann + (STUECKE[l.was].jubelSchlaege ?? JUBEL) * SCHLAG;
    this.jubelBis = ende;
    const q = ctx.createBufferSource(), g = this.harmonie.gain;
    q.buffer = m.puffer;
    q.connect(this.musik);
    q.start(wann, m.ab);
    g.setTargetAtTime(0, wann - 0.05, 0.02);
    g.setTargetAtTime(1, ende - 0.05, 0.06);
  }

  private dunkel = false;
  /** Nacht über der Burgruine: Der Frauenchor kommt langsam dazu und verklingt am Morgen. */
  nacht(an: boolean): void {
    if (!this.ctx || an === this.dunkel) return;
    this.dunkel = an;
    this.schichten[SCHICHTEN.length]?.gain.setTargetAtTime(an ? 1 : 0, this.ctx.currentTime, 1.2);
  }

  private schwebt = false;
  /** Schwerelosigkeit: Die Musik klingt weicher, wie unter einem Helm, und hallt lange nach. */
  schwebe(an: boolean): void {
    if (!this.ctx || an === this.schwebt) return;
    this.schwebt = an;
    this.echo.gain.setTargetAtTime(an ? 0.42 : 0, this.ctx.currentTime, an ? 0.4 : 0.05);
    if (!this.gedaempft) this.dumpf.frequency.setTargetAtTime(an ? SCHWEBE_HOEHE : 20000, this.ctx.currentTime, an ? 0.5 : 0.05);
  }

  /** Zeitlupe oder Pause: Die Musik klingt wie durch eine Wand. */
  daempfe(an: boolean): void {
    if (!this.ctx || an === this.gedaempft) return;
    this.gedaempft = an;
    const t = this.ctx.currentTime;
    this.dumpf.frequency.setTargetAtTime(an ? 420 : this.schwebt ? SCHWEBE_HOEHE : 20000, t, an ? 0.03 : 0.12);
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
    return { zustand: this.ctx?.state, geraeusche: !!this.geraeusche, stimme: !!this.stimme, packrufe: !!this.packrufe, versatz: this.geraeusche && +(this.geraeusche.ab - VORLAUF).toFixed(4), stuecke: [...this.stuecke.keys()], musik: this.laeuft?.was ?? null, hitze: this.hitzig, schichten: this.schichten.map((g) => +g.gain.value.toFixed(2)), jubel: !!this.ctx && this.ctx.currentTime < this.jubelBis, gedaempft: this.gedaempft, stimmen: this.stimmen };
  }
}

export const ton = new Ton();
