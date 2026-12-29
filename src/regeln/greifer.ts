/**
 * Der Feuerdrache als Gefahr am Tag in der Burgruine: Er sucht sich zufällig jemanden aus, sein Schatten verfolgt ihn und bleibt dann stehen.
 * Wer dort noch steht, wenn er herabstößt, hängt in den Krallen, wird hochgetragen und wieder fallen gelassen. Schnelles Schlagen befreit früher.
 * Nur ganze Zahlen, 48 Schritte sind eine Sekunde.
 */
import { abend } from './burg';
import { lang } from './gefahr';
import type { Zustand } from './spiel';

export const GREIFER = {
  /** Ruhe zwischen zwei Angriffen am Tag, je Härte, und in Prozent ab vier Spielern, damit es dort jeden einmal trifft. */
  pause: [1750, 1150, 600, 240], vieleAb: 4, viele: 75, erster: 430,
  /** Der Schatten folgt dem Opfer so schnell, bleibt vor dem Zugriff stehen, dann stößt der Drache zu. So lange sind die Krallen gefährlich. */
  warnung: 112, steht: 30, tempo: 135, greift: 10,
  /** So nah am Schatten packt er zu. */
  halb: 950, unten: 1200, oben: 1500,
  /** So lange trägt er bei mittlerer Härte, so hoch und so weit zur Mitte des anderen Hofes. */
  traegt: 165, hoch: 4600, ziel: 3700,
  /** Balken: voll bei 100. Jeder Druck zählt, Halten füllt ihn langsam, sonst sinkt er. */
  voll: 100, druck: 9, haelt: 2, sinkt: 4,
  /** Alle so viele Schritte ein Prozent. Treffer der anderen zählen zur Hälfte und werfen niemanden aus den Krallen. */
  zehrt: 26, treffer: 50, schutz: 30, abflug: 90,
} as const;

export const pauseVon = (z: Zustand): number => ((GREIFER.pause[z.haerte] ?? GREIFER.pause[2]) * (z.kaempfer.length >= GREIFER.vieleAb ? GREIFER.viele : 100) / 100) | 0;
export const traegtVon = (z: Zustand): number => lang(z, GREIFER.traegt);
/** Ganze Dauer eines Angriffs. */
export const angriffsdauer = (z: Zustand): number => GREIFER.warnung + GREIFER.greift + traegtVon(z) + GREIFER.abflug;
/** Reicht der Tag noch für einen ganzen Angriff? */
export const tagReicht = (z: Zustand): boolean => z.uhr + angriffsdauer(z) < abend(z);
/** Steht der Schatten schon fest? */
export const stehtFest = (z: Zustand): boolean => z.drache > GREIFER.warnung - GREIFER.steht;

/** Wo der Gepackte hängt, `t` Schritte nach dem Zugriff: schnell hinauf, hinüber zum anderen Hof. */
export function krallenort(z: Zustand, t: number): { x: number; y: number } {
  const n = traegtVon(z), s = Math.max(0, Math.min(1000, ((t * 1000) / n) | 0)), hinauf = ((s * (2000 - s)) / 1000) | 0;
  return { x: z.dracheX + ((((z.dracheSeite * GREIFER.ziel - z.dracheX) * s) / 1000) | 0), y: z.dracheY + (((GREIFER.hoch * hinauf) / 1000) | 0) };
}
