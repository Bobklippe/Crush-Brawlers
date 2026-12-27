import type { Stufe } from '../einstellungen';

export interface Guete {
  aufloesung: number;
  kantenglaettung: number;
  schatten: number;
  schattenFest: number;
  schattenNah: number;
  strahlen: boolean;
  glanzStufen: number;
  teilchen: number;
  treibgut: number;
  stadt: number;
  laub: boolean;
  /** Anteil der Dreiecke, der von großen Netzen übrig bleibt. */
  dreiecke: number;
}

export const GUETE: Record<Stufe, Guete> = {
  niedrig: { aufloesung: 1.0, kantenglaettung: 2, schatten: 1, schattenFest: 1024, schattenNah: 512, strahlen: false, glanzStufen: 3, teilchen: 130, treibgut: 38, stadt: 0.55, laub: true, dreiecke: 0.5 },
  mittel: { aufloesung: 1.5, kantenglaettung: 4, schatten: 1, schattenFest: 2048, schattenNah: 1024, strahlen: true, glanzStufen: 4, teilchen: 260, treibgut: 67, stadt: 0.8, laub: true, dreiecke: 0.7 },
  hoch: { aufloesung: 2, kantenglaettung: 4, schatten: 2, schattenFest: 2048, schattenNah: 2048, strahlen: true, glanzStufen: 5, teilchen: 420, treibgut: 109, stadt: 1, laub: true, dreiecke: 1 },
};

const MERKER = 'crush-brawlers-stufe';

/** Das Gerät war mit der höheren Stufe zu langsam: eine Woche lang gleich passend starten. */
export function merkeStufe(stufe: Stufe): void {
  try { localStorage.setItem(MERKER, JSON.stringify({ stufe, bis: Date.now() + 7 * 864e5 })); } catch { /* privater Modus */ }
}

/** Erste Schätzung nach Gerät. Danach entscheidet die gemessene Bildrate. */
export function schaetze(): Stufe {
  try {
    const m = JSON.parse(localStorage.getItem(MERKER) ?? 'null') as { stufe?: string; bis?: number } | null;
    if (m && (m.bis ?? 0) > Date.now() && (m.stufe === 'niedrig' || m.stufe === 'mittel')) return m.stufe;
  } catch { /* unlesbar: neu schätzen */ }
  const handy = matchMedia('(pointer: coarse)').matches;
  const kerne = navigator.hardwareConcurrency || 4;
  const speicher = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  if (handy) return kerne >= 8 && speicher >= 6 ? 'mittel' : kerne <= 4 && speicher <= 3 ? 'niedrig' : 'mittel';
  return kerne >= 6 ? 'hoch' : 'mittel';
}

/**
 * Beobachtet die Bildzeiten. Wird es zu langsam, sinkt erst die Auflösung, dann die Stufe.
 * Hilft das nicht, bremst der Bildschirm selbst (30 Hertz, Stromsparmodus). Dann bleibt das Bild schön.
 */
export class Waechter {
  faktor = 1;
  private summe = 0;
  private anzahl = 0;
  private schonzeit = 2;
  private gut = 0;
  private ziel = 1 / 54;
  /** Bildzeit vor der ersten Senkung, solange deren Wirkung geprüft wird. */
  private vorher = 0;
  private versuche = 0;

  constructor(private readonly runter: () => boolean, private readonly neu: () => void) {}

  private setze(f: number): void {
    this.faktor = f;
    this.schonzeit = 0.8;
    this.neu();
  }

  bild(dt: number): void {
    if (dt > 0.25) return;
    if (this.schonzeit > 0) {
      this.schonzeit -= dt;
      return;
    }
    this.summe += dt;
    this.anzahl++;
    if (this.summe < 1.5) return;
    const mittel = this.summe / this.anzahl;
    this.summe = this.anzahl = 0;
    if (mittel <= this.ziel) {
      this.vorher = this.versuche = 0;
      if (++this.gut > 14 && this.faktor < 0.95) {
        // Lange flüssig: vorsichtig wieder schärfer, aber nur selten.
        this.gut = -20;
        this.setze(Math.min(1, this.faktor * 1.1));
      }
      return;
    }
    this.gut = 0;
    if (this.vorher === 0) this.vorher = mittel;
    else if (++this.versuche >= 2 && mittel > this.vorher * 0.94) {
      // Weniger Pixel haben nichts gebracht: Der Bildschirm gibt das Tempo vor.
      this.ziel = mittel * 1.12;
      this.vorher = this.versuche = 0;
      this.setze(1);
      return;
    }
    if (this.faktor > 0.66) this.setze(Math.max(0.6, this.faktor * Math.max(0.75, 1 / 60 / mittel)));
    else if (this.runter()) this.setze(0.9);
    else if (this.faktor > 0.45) this.setze(this.faktor * 0.85);
  }

  zurueck(): void {
    this.faktor = 1;
    this.schonzeit = 2;
    this.ziel = 1 / 54;
    this.summe = this.anzahl = this.gut = this.vorher = this.versuche = 0;
  }
}
