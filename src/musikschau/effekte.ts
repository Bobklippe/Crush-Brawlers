/** Effekte je Zeile, mehrere zugleich, in fester Reihenfolge. Hall kommt zuletzt und läuft über einen gemeinsamen Raum, weil er am meisten rechnet. */
import type { Fx } from './genres';

export interface Regler { name: string; min: number; max: number; schritt: number; einheit: string; /** Statt einer Zahl ein Wort je Stufe */ worte?: Record<number, string> }
export interface Effekt { id: string; name: string; was: string; start: number[]; regler: Regler[] }
const prozent = (name: string, max = 100): Regler => ({ name, min: 0, max, schritt: 1, einheit: ' %' });
const band = (name: string): Regler => ({ name, min: -12, max: 12, schritt: 1, einheit: ' dB' });
export const EFFEKTE: Effekt[] = [
  { id: 'equalizer', name: 'Equalizer', was: 'Tiefen, Mitten und Höhen anheben oder absenken', start: [0, 0, 0, 0, 0], regler: [band('Tiefbass'), band('Bass'), band('Mitten'), band('Präsenz'), band('Höhen')] },
  { id: 'kompressor', name: 'Kompressor', was: 'Macht Leises lauter und alles druckvoller', start: [40], regler: [prozent('Stärke')] },
  { id: 'verzerrer', name: 'Verzerrer', was: 'Rau und kratzig, wie ein lauter Verstärker', start: [30], regler: [prozent('Stärke')] },
  { id: 'filter', name: 'Filter', was: 'Dumpf, dünn oder wie aus dem Telefon', start: [1, 1200, 2], regler: [{ name: 'Art', min: 1, max: 3, schritt: 1, einheit: '', worte: { 1: 'dumpf', 2: 'dünn', 3: 'Telefon' } }, { name: 'Grenze', min: 100, max: 9000, schritt: 50, einheit: ' Hz' }, { name: 'Pfeifen', min: 0, max: 15, schritt: 1, einheit: '' }] },
  { id: 'chorus', name: 'Chorus', was: 'Klingt wie mehrere zugleich', start: [45, 12], regler: [prozent('Menge'), { name: 'Tempo', min: 1, max: 60, schritt: 1, einheit: '' }] },
  { id: 'flanger', name: 'Flanger', was: 'Zieht wie ein Düsenflugzeug durch', start: [50, 4, 50], regler: [prozent('Menge'), { name: 'Tempo', min: 1, max: 40, schritt: 1, einheit: '' }, prozent('Schärfe', 85)] },
  { id: 'phaser', name: 'Phaser', was: 'Weiches Wabern', start: [50, 10], regler: [prozent('Menge'), { name: 'Tempo', min: 1, max: 60, schritt: 1, einheit: '' }] },
  { id: 'tremolo', name: 'Tremolo', was: 'Zittert laut und leise', start: [45, 6], regler: [prozent('Tiefe'), { name: 'Tempo', min: 1, max: 14, schritt: 1, einheit: ' mal/s' }] },
  { id: 'echo', name: 'Echo', was: 'Wiederholt im Takt', start: [30, 35, 75], regler: [prozent('Menge'), prozent('Wiederholung', 80), { name: 'Abstand', min: 25, max: 100, schritt: 25, einheit: '', worte: { 25: 'Sechzehntel', 50: 'Achtel', 75: 'punktiert', 100: 'ganzer Schlag' } }] },
  { id: 'hall', name: 'Hall', was: 'Klingt wie in einem großen Raum', start: [35], regler: [prozent('Menge')] },
];
export const effekt = (id: string): Effekt => EFFEKTE.find((e) => e.id === id)!;

/** Ein eingebauter Effekt. `setze` stellt die Regler ohne Knacken nach. */
interface Geraet { ein: AudioNode; aus: AudioNode; setze(w: number[], tempo: number): void; ende?(): void }
const sanft = (p: AudioParam, w: number, c: BaseAudioContext) => { if (c instanceof OfflineAudioContext || c.currentTime === 0) p.value = w; else p.setTargetAtTime(w, c.currentTime, 0.02); };
function wabern(c: BaseAudioContext, ziel: AudioParam): { takt: OscillatorNode; tiefe: GainNode } { const takt = c.createOscillator(), tiefe = c.createGain(); takt.connect(tiefe).connect(ziel); takt.start(); return { takt, tiefe }; }
const KURVEN = new Map<number, Float32Array<ArrayBuffer>>();
function kurve(s: number): Float32Array<ArrayBuffer> { let k = KURVEN.get(s); if (!k) { const v = 1 + s * 0.3; k = new Float32Array(1025).map((_, i) => Math.tanh(((i - 512) / 512) * v) / Math.tanh(v)); KURVEN.set(s, k); } return k; }

const BAU: Record<string, (c: BaseAudioContext) => Geraet> = {
  equalizer(c) {
    const f = [80, 250, 800, 2600, 7500].map((hz, i) => { const b = c.createBiquadFilter(); b.type = i === 0 ? 'lowshelf' : i === 4 ? 'highshelf' : 'peaking'; b.frequency.value = hz; b.Q.value = 0.9; return b; });
    f.reduce((a, b) => { a.connect(b); return b; });
    return { ein: f[0]!, aus: f[4]!, setze: (w) => f.forEach((b, i) => sanft(b.gain, w[i] ?? 0, c)) };
  },
  kompressor(c) {
    const k = c.createDynamicsCompressor(), g = c.createGain();
    k.attack.value = 0.006; k.release.value = 0.16; k.knee.value = 12; k.connect(g);
    return { ein: k, aus: g, setze: ([s = 0]) => { sanft(k.threshold, -8 - s * 0.24, c); sanft(k.ratio, 1.5 + s * 0.06, c); g.gain.value = 1; } };
  },
  verzerrer(c) {
    const s = c.createWaveShaper(), g = c.createGain(); s.oversample = '2x'; s.connect(g);
    return { ein: s, aus: g, setze: ([x = 0]) => { s.curve = kurve(Math.round(x)); sanft(g.gain, 1 / Math.sqrt(1 + x * 0.3), c); } };
  },
  filter(c) {
    const b = c.createBiquadFilter();
    return { ein: b, aus: b, setze: ([art = 1, hz = 1200, q = 1]) => { b.type = art === 1 ? 'lowpass' : art === 2 ? 'highpass' : 'bandpass'; sanft(b.frequency, hz, c); sanft(b.Q, art === 3 ? 0.4 + q * 0.15 : q, c); } };
  },
  chorus: (c) => schwebe(c, 0.018, 0.004, false),
  flanger: (c) => schwebe(c, 0.003, 0.0022, true),
  phaser(c) {
    const ein = c.createGain(), aus = c.createGain(), nass = c.createGain(), f = [0, 1, 2, 3].map(() => { const b = c.createBiquadFilter(); b.type = 'allpass'; b.frequency.value = 900; b.Q.value = 0.6; return b; });
    ein.connect(aus); ein.connect(f[0]!); f.reduce((a, b) => { a.connect(b); return b; }); f[3]!.connect(nass).connect(aus);
    const w = f.map((b) => wabern(c, b.frequency));
    return { ein, aus, setze: ([m = 0, t = 10]) => { sanft(nass.gain, m / 100, c); sanft(aus.gain, 1 / (1 + m / 250), c); for (const x of w) { sanft(x.takt.frequency, t / 20, c); x.tiefe.gain.value = 650; } }, ende: () => w.forEach((x) => x.takt.stop()) };
  },
  tremolo(c) {
    const g = c.createGain(), w = wabern(c, g.gain);
    return { ein: g, aus: g, setze: ([t = 0, hz = 6]) => { sanft(g.gain, 1 - t / 200, c); sanft(w.tiefe.gain, t / 200, c); sanft(w.takt.frequency, hz, c); }, ende: () => w.takt.stop() };
  },
  echo(c) {
    const ein = c.createGain(), aus = c.createGain(), nass = c.createGain(), zeit = c.createDelay(4), rueck = c.createGain(), dumpf = c.createBiquadFilter();
    dumpf.type = 'lowpass'; dumpf.frequency.value = 3800;
    ein.connect(aus); ein.connect(zeit); zeit.connect(dumpf).connect(nass).connect(aus); dumpf.connect(rueck).connect(zeit);
    return { ein, aus, setze: ([m = 0, r = 0, a = 50], tempo) => { sanft(nass.gain, m / 100, c); sanft(rueck.gain, Math.min(0.8, r / 100), c); sanft(zeit.delayTime, Math.min(3.9, (60 / tempo) * (a / 100)), c); } };
  },
};
function schwebe(c: BaseAudioContext, grund: number, weite: number, rueckwaerts: boolean): Geraet {
  const ein = c.createGain(), aus = c.createGain(), nass = c.createGain(), d = c.createDelay(0.05), rueck = c.createGain(), w = wabern(c, d.delayTime);
  d.delayTime.value = grund; rueck.gain.value = 0;
  ein.connect(aus); ein.connect(d); d.connect(nass).connect(aus);
  if (rueckwaerts) d.connect(rueck).connect(d);
  return { ein, aus, setze: ([m = 0, t = 10, r = 0]) => { sanft(nass.gain, (m / 100) * 0.9, c); sanft(aus.gain, 1 / (1 + m / 220), c); sanft(w.takt.frequency, t / 10, c); w.tiefe.gain.value = weite; if (rueckwaerts) sanft(rueck.gain, Math.min(0.85, r / 100), c); }, ende: () => w.takt.stop() };
}

/** Eine Kette von Effekten. Neu gesteckt wird nur, wenn einer dazukommt oder wegfällt. */
export class Kette {
  readonly ein: GainNode; readonly aus: GainNode;
  private geraete: [string, Geraet][] = [];
  constructor(private readonly c: BaseAudioContext) { this.ein = c.createGain(); this.aus = c.createGain(); this.ein.connect(this.aus); }
  setze(fx: Fx, tempo: number): void {
    const will = EFFEKTE.filter((e) => e.id !== 'hall' && fx[e.id]).map((e) => e.id);
    if (will.join() !== this.geraete.map((g) => g[0]).join()) {
      this.ein.disconnect();
      const alt = new Map(this.geraete);
      for (const [, g] of this.geraete) g.aus.disconnect();
      this.geraete = will.map((id) => [id, alt.get(id) ?? BAU[id]!(this.c)]);
      for (const [id, g] of alt) if (!will.includes(id)) g.ende?.();
      let ende: AudioNode = this.ein;
      for (const [, g] of this.geraete) { ende.connect(g.ein); ende = g.aus; }
      ende.connect(this.aus);
    }
    for (const [id, g] of this.geraete) g.setze(fx[id]!, tempo);
  }
}
/** Gemeinsamer Hallraum: abklingendes Rauschen, die Höhen verschwinden zuerst. Fest gerechnet, klingt also überall gleich. */
export function hallraum(c: BaseAudioContext, sekunden = 2.1): ConvolverNode {
  const n = Math.round(sekunden * c.sampleRate), b = c.createBuffer(2, n, c.sampleRate), h = c.createConvolver();
  let z = 12345;
  for (let k = 0; k < 2; k++) {
    const d = b.getChannelData(k);
    let tief = 0;
    for (let i = 0; i < n; i++) { z = (Math.imul(z, 1664525) + 1013904223) | 0; const t = i / n, a = 0.55 * (1 - t) ** 2 + 0.05; tief += a * (z / 2147483648 - tief); d[i] = i < 0.012 * c.sampleRate ? 0 : tief * Math.exp(-6.2 * t); }
  }
  h.buffer = b;
  return h;
}
