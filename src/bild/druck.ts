import type { Vector3 } from 'three';

/**
 * Druckwellen von Treffern und Explosionen. Alles Weiche und alle Ketten fragen hier nach, wie stark es sie gerade
 * wegbläst: immer vom Knall weg, also nach hinten, wenn er vor der Figur liegt, und nach vorn, wenn er im Rücken liegt.
 */
interface Stoss { x: number; y: number; kraft: number; weite: number; alter: number }
const DAUER = 0.45, TEMPO = 34;

class Druck {
  private liste: Stoss[] = [];

  /** `kraft`: Tempo der Luft am Knall in m/s. `weite`: so weit reicht er, in Metern. */
  stoss(x: number, y: number, kraft: number, weite: number): void {
    if (this.liste.length > 7) this.liste.shift();
    this.liste.push({ x, y, kraft, weite, alter: 0 });
  }

  schritt(dt: number): void {
    if (!this.liste.length) return;
    for (const s of this.liste) s.alter += dt;
    this.liste = this.liste.filter((s) => s.alter < DAUER);
  }

  /** Zählt die Luftbewegung am Ort `p` zu `ziel` dazu. */
  wehe(p: Vector3, ziel: Vector3): void {
    for (const s of this.liste) {
      const dx = p.x - s.x, dy = p.y - s.y, weg = Math.hypot(dx, dy);
      const da = s.alter - weg / TEMPO;      // die Welle braucht einen Moment bis hierher
      if (da < 0 || weg > s.weite) continue;
      const k = s.kraft * (1 - weg / s.weite) * Math.exp(-da * 8), l = Math.max(weg, 0.15);
      ziel.x += (dx / l) * k;
      ziel.y += (dy / l) * k * 0.7 + k * 0.18;
      ziel.z += Math.sin(da * 31 + p.y * 5) * k * 0.22;
    }
  }

  leere(): void { this.liste = []; }
}
export const druck = new Druck();
