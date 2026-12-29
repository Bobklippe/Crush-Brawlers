import type { Stufe } from '../einstellungen';

export const STUFEN: readonly Stufe[] = ['niedrig', 'mittel', 'hoch', 'sehrhoch'];

export interface Guete {
  /** Höchstens so viele Bildpunkte je Punkt des Bildschirms, mindestens `feiner` (rechnet auf groben Bildschirmen feiner, als sie zeigen). */
  aufloesung: number;
  feiner: number;
  kantenglaettung: number;
  /** Halb so große Farbwerte. Spart viel Speicherverkehr, feine Verläufe werden etwas gröber. */
  sparfarben: boolean;
  /** Weichheit der Schatten, 0 bis 3 (`SCHATTEN` in material.ts). */
  schatten: number;
  schattenFest: number;
  schattenNah: number;
  /** Sonnenstrahlen: 0 aus, sonst wievielmal kleiner als das Bild. */
  strahlen: number;
  glanzStufen: number;
  teilchen: number;
  regen: number;
  treibgut: number;
  stadt: number;
  /** Anteil der Dreiecke, der von großen Netzen übrig bleibt. Gilt ab dem nächsten Laden. */
  dreiecke: number;
}

export const GUETE: Record<Stufe, Guete> = {
  niedrig: { aufloesung: 1.0, feiner: 0, kantenglaettung: 2, sparfarben: true, schatten: 0, schattenFest: 1024, schattenNah: 512, strahlen: 0, glanzStufen: 3, teilchen: 130, regen: 200, treibgut: 38, stadt: 0.55, dreiecke: 0.5 },
  mittel: { aufloesung: 1.5, feiner: 0, kantenglaettung: 2, sparfarben: true, schatten: 1, schattenFest: 2048, schattenNah: 1024, strahlen: 8, glanzStufen: 4, teilchen: 260, regen: 480, treibgut: 67, stadt: 0.8, dreiecke: 0.7 },
  hoch: { aufloesung: 2, feiner: 0, kantenglaettung: 4, sparfarben: false, schatten: 2, schattenFest: 2048, schattenNah: 2048, strahlen: 8, glanzStufen: 5, teilchen: 420, regen: 900, treibgut: 109, stadt: 1, dreiecke: 1 },
  sehrhoch: { aufloesung: 3, feiner: 1.4, kantenglaettung: 4, sparfarben: false, schatten: 3, schattenFest: 4096, schattenNah: 2048, strahlen: 4, glanzStufen: 6, teilchen: 640, regen: 1400, treibgut: 109, stadt: 1, dreiecke: 1 },
};

const MERKER = 'crush-brawlers-stufe', TAG = 864e5;
interface Gemerkt { stufe: Stufe; bis: number; zuviel?: Stufe; wieder?: number; mal?: number }

function gemerkt(): Gemerkt | null {
  try {
    const m = JSON.parse(localStorage.getItem(MERKER) ?? 'null') as Gemerkt | null;
    return m && STUFEN.includes(m.stufe) && m.bis > Date.now() ? m : null;
  } catch { return null; }
}

function merke(m: Gemerkt): void {
  try { localStorage.setItem(MERKER, JSON.stringify(m)); } catch { /* privater Modus */ }
}

const amFinger = () => matchMedia('(pointer: coarse)').matches;

/** Die Stufe war zu viel: gemerkt wird die niedrigere und wie lange die höhere gesperrt bleibt. Jeder weitere Fehlversuch sperrt länger. */
export function sinke(von: Stufe): Stufe | null {
  const nach = STUFEN[STUFEN.indexOf(von) - 1];
  if (!nach) return null;
  const m = gemerkt(), mal = m?.zuviel === von ? Math.min(3, (m.mal ?? 0) + 1) : 1;
  merke({ stufe: nach, bis: Date.now() + 30 * TAG, zuviel: von, mal, wieder: Date.now() + [0, TAG / 96, TAG, 7 * TAG][mal]! });
  return nach;
}

/** Die nächsthöhere Stufe, falls die Automatik sie versuchen darf. „Sehr hoch“ gibt es am Handy nur auf Wunsch, es würde heiß. */
export function steige(von: Stufe): Stufe | null {
  const nach = STUFEN[STUFEN.indexOf(von) + 1], m = gemerkt();
  if (!nach || (nach === 'sehrhoch' && amFinger())) return null;
  if (m?.zuviel === nach && (m.wieder ?? 0) > Date.now()) return null;
  merke({ ...m, stufe: nach, bis: Date.now() + 30 * TAG });
  return nach;
}

/** Erste Schätzung nach Gerät. Danach entscheidet die gemessene Bildrate, und das Ergebnis gilt auch beim nächsten Start. */
export function schaetze(): Stufe {
  const m = gemerkt();
  if (m) return m.stufe;
  const kerne = navigator.hardwareConcurrency || 4;
  const speicher = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  if (amFinger()) return kerne <= 4 && speicher <= 3 ? 'niedrig' : 'mittel';
  return kerne >= 6 ? 'hoch' : 'mittel';
}

/** Fenster von 1,5 Sekunden, die flüssig sein müssen, bevor es schärfer wird, und danach bis zur nächsten Stufe. */
const GEDULD = 7, STUFENREIFE = 16;

/**
 * Beobachtet die Bildzeiten. Wird es zu langsam, sinkt sofort erst die Auflösung, dann die Stufe.
 * Läuft es wieder flüssig, steigt die Auflösung langsam zurück. Rächt sich das, wartet er beim nächsten Mal doppelt so lang, sonst würde das Bild ständig springen.
 * Bleibt es bei voller Auflösung lange flüssig, ist das Gerät `reif` für die nächste Stufe. Die kommt erst zwischen zwei Kämpfen.
 * Hilft Senken nicht, bremst der Bildschirm selbst (30 Hertz, Stromsparmodus). Dann bleibt das Bild schön.
 */
export class Waechter {
  faktor = 1;
  private summe = 0;
  private anzahl = 0;
  private schonzeit = 2;
  private gut = 0;
  private voll = 0;
  private geduld = GEDULD;
  /** Fenster seit der letzten Schärfung, solange noch offen ist, ob sie gut ging. */
  private probe = -1;
  private ziel = 1 / 54;
  /** Bildzeit vor der ersten Senkung, solange deren Wirkung geprüft wird. */
  private vorher = 0;
  private versuche = 0;

  constructor(private readonly runter: () => boolean, private readonly neu: () => void) {}

  /** Lange bei voller Auflösung flüssig, und nicht der Bildschirm gibt das Tempo vor. */
  get reif(): boolean { return this.voll >= STUFENREIFE && this.ziel === 1 / 54; }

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
      if (this.probe >= 0 && ++this.probe > 6) { this.probe = -1; this.geduld = Math.max(GEDULD, this.geduld >> 1); }
      if (this.faktor > 0.97) this.voll++;
      else if (++this.gut > this.geduld) {
        this.gut = this.probe = 0;
        this.setze(this.faktor > 0.88 ? 1 : this.faktor * 1.12);
      }
      return;
    }
    this.gut = this.voll = 0;
    if (this.probe >= 0) { this.probe = -1; this.geduld = Math.min(160, this.geduld * 3); }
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
    this.geduld = GEDULD;
    this.probe = -1;
    this.summe = this.anzahl = this.gut = this.voll = this.vorher = this.versuche = 0;
  }
}
