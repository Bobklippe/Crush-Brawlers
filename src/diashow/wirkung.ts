import { Color, Vector3 } from 'three';
import { Form, Teilchensystem } from '../bild/effekte';

/**
 * Licht- und Grafikeffekte zum Auswählen, dieselben für jede Figur. Die Schlüssel sind Abschnitte aus `abschnitte.ts`.
 * A ist immer der Stand im Spiel. Die Vorschau benutzt die Teilchen des Spiels.
 */
export const WIRKUNG: Record<string, Record<string, string>> = {
  leuchten: { A: 'Wie im Spiel', B: 'Goldener Schein', C: 'Eisblauer Schein', D: 'Smaragdgrüner Schein', E: 'Violetter Schein', F: 'Rote Glut' },
  teilchen: { A: 'Ohne', B: 'Aufsteigende Funken', C: 'Blütenblätter', D: 'Fallender Schnee', E: 'Sternenstaub', F: 'Dunkler Nebel' },
  treffer: { A: 'Wie im Spiel', B: 'Feuerball', C: 'Eissplitter', D: 'Blütenwirbel', E: 'Sternenregen', F: 'Druckwellen' },
};
export type Wirkungswahl = Record<string, string>;
export const ohneWirkung = (): Wirkungswahl => Object.fromEntries(Object.keys(WIRKUNG).map((k) => [k, 'A']));

const f = (r: number, g: number, b: number) => new Color(r, g, b);
const SCHEIN: Record<string, Color> = { B: f(4.2, 2.5, 0.35), C: f(0.5, 1.9, 4.6), D: f(0.4, 3.6, 1.1), E: f(2.6, 0.9, 4.6), F: f(4.4, 0.7, 0.2) };
const ROSA = f(1.5, 0.45, 0.75), WEISS = f(2.6, 3.0, 3.6), GOLD = f(4.4, 3.2, 1.1), GLUT = f(4.4, 1.5, 0.3), EIS = f(0.9, 2.4, 4.4), NEBEL = f(0.16, 0.07, 0.3);
const zufall = (von: number, bis: number) => von + Math.random() * (bis - von);

/** Randlicht der Figur: `alt` ist die Farbe ohne Auswahl. */
export function randlicht(wahl: Wirkungswahl, alt: Color, ziel: Color): void {
  const s = SCHEIN[wahl.leuchten!];
  if (s) ziel.copy(s).multiplyScalar(0.75); else ziel.copy(alt);
}

export class Wirkung {
  readonly teilchen = new Teilchensystem(420);
  private schein = 0;
  private rest = 0;

  /** Was ständig um die Figur ist. `hoch` ist ihre Größe in Metern. */
  schritt(dt: number, wahl: Wirkungswahl, x: number, hoch: number): void {
    const t = this.teilchen, s = SCHEIN[wahl.leuchten!], art = wahl.teilchen;
    this.schein += dt;
    if (s && this.schein > 0.22) { this.schein = 0; t.neu({ x, y: hoch * 0.5, z: -0.9, form: Form.Weich, g0: hoch * 1.05, g1: hoch * 1.35, dauer: 1.1, zug: 0, glut: 0.9 }, s, 0.04); }
    this.rest += dt * (art === 'F' ? 9 : art && art !== 'A' ? 16 : 0);
    for (; this.rest >= 1; this.rest--) {
      const px = x + zufall(-0.75, 0.75), z = zufall(-0.6, 0.6), oben = hoch * zufall(0.85, 1.25);
      if (art === 'B') t.neu({ x: px, y: zufall(0, hoch * 0.5), z, vx: zufall(-0.2, 0.2), vy: zufall(0.5, 1.2), form: Form.Weich, zug: 0.2, g0: 0.09, g1: 0.02, dauer: zufall(0.9, 1.7), glut: 1 }, GLUT);
      else if (art === 'C') t.neu({ x: px, y: oben, z, vx: zufall(-0.4, 0.4), vy: -0.3, form: Form.Blatt, zug: 0.8, schwer: 0.5, g0: 0.09, g1: 0.11, vd: zufall(-3, 3), dauer: zufall(1.8, 2.8) }, ROSA, 0.95);
      else if (art === 'D') t.neu({ x: px, y: oben, z, vx: zufall(-0.15, 0.15), vy: -0.5, form: Form.Weich, zug: 0.1, g0: 0.07, g1: 0.05, dauer: zufall(1.8, 2.8), glut: 0.5 }, WEISS, 0.9);
      else if (art === 'E') t.neu({ x: px, y: zufall(0, hoch * 1.1), z, vy: 0.12, form: Form.Weich, zug: 0, g0: 0.02, g1: zufall(0.05, 0.12), dauer: zufall(0.5, 1.1), glut: 1 }, Math.random() < 0.3 ? EIS : GOLD);
      else t.neu({ x: px, y: zufall(0, 0.35), z, vx: zufall(-0.3, 0.3), vy: 0.12, form: Form.Staub, zug: 0.6, g0: 0.35, g1: 0.9, vd: 0.4, dauer: zufall(1.2, 2) }, NEBEL, 0.5);
    }
    t.schritt(dt);
  }

  /** Ein Treffer neben der Figur, damit man den Schlageffekt sieht. */
  treffer(art: string, x: number, hoch: number, ruhig: boolean): void {
    const t = this.teilchen, px = x + 0.55, y = hoch * 0.58;
    const spritz = (n: number, form: number, c: Color, g: number, v: number, schwer: number, streck = 1) => {
      for (let i = 0; i < n; i++) { const a = zufall(0, 6.283), s = v * zufall(0.4, 1.3); t.neu({ x: px, y, z: 0.4, vx: Math.cos(a) * s, vy: Math.sin(a) * s, form, zug: 3, schwer, streck, vd: zufall(-6, 6), g0: g, g1: g * 0.4, dauer: zufall(0.45, 1), glut: form === Form.Blatt ? 0 : 1 }, c); }
    };
    if (art === 'A') t.einschlag(px, y, 0.04, 300, 80, f(4.4, 0.95, 0.45), ruhig);
    else if (art === 'B') { t.feuer(px, y, 0.4, GLUT, 0.6, 5); t.glut(px, y, 12, GLUT, 0.5); }
    else if (art === 'C') { spritz(26, Form.Funke, EIS, 0.1, 5, 5, 4); t.ring(new Vector3(px, y, 0.4), WEISS, 1.3); }
    else if (art === 'D') { spritz(34, Form.Blatt, ROSA, 0.13, 4, 1.2); t.ring(new Vector3(px, y, 0.4), ROSA, 1.2); }
    else if (art === 'E') { spritz(30, Form.Weich, GOLD, 0.11, 4, 4); t.ring(new Vector3(px, y, 0.4), GOLD, 1); }
    else for (let i = 0; i < 3; i++) t.ring(new Vector3(px, y, 0.4), f(1.2, 2.2, 4.4), 0.7 + i * 0.6, 0.3 + i * 0.16);
  }
}
