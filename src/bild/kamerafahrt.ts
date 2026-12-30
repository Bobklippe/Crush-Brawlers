import { CatmullRomCurve3, MathUtils, type PerspectiveCamera, Vector3 } from 'three';
import type { ArenaName } from '../regeln/arena';

type Punkt = readonly [number, number, number];
/** Eine Einstellung: Auge und Blickziel gleiten auf weichen Bahnen durch diese Punkte. */
interface Einstellung { auge: readonly Punkt[]; ziel: readonly Punkt[]; dauer: number }

/**
 * Kamerafahrten des Hauptmenüs, je Arena einige Einstellungen, die ineinander überblenden.
 * Die Arenen sind für den Blick von vorn gebaut: Das Auge bleibt vor den Kulissen (z über 1), sonst sieht man offene Rückseiten.
 */
export const FAHRTEN: Record<ArenaName, readonly Einstellung[]> = {
  dachgarten: [
    { dauer: 11, auge: [[-11, 3.2, 13], [-5, 3.0, 9.5], [1.5, 2.6, 8]], ziel: [[-2, 2.2, -4], [2, 2.4, -5], [6, 2.6, -6]] },
    { dauer: 10, auge: [[8.5, 1.3, 6], [4.5, 1.5, 5], [0, 1.9, 5]], ziel: [[0, 2.0, -5], [-4, 2.2, -6], [-8, 2.6, -8]] },
    { dauer: 12, auge: [[-3, 8.5, 21], [0, 6.5, 17], [3, 5, 13]], ziel: [[0, 3.5, -8], [0, 3.2, -8], [1, 3, -8]] },
  ],
  leuchtturm: [
    { dauer: 12, auge: [[-13, 4, 17], [-7, 4.2, 14], [0, 4.6, 12]], ziel: [[0, 4, -5], [1, 4.2, -5], [3, 4.6, -6]] },
    { dauer: 11, auge: [[10, 3, 9], [6.5, 3.4, 8.5], [3, 4.2, 9]], ziel: [[0, 3, -4], [-1, 4, -5], [-2, 6, -6]] },
    { dauer: 12, auge: [[-3, 9, 23], [0, 7.5, 19], [3, 6, 15]], ziel: [[0, 5, -6], [0, 5, -6], [0, 5, -6]] },
  ],
  traummond: [
    { dauer: 12, auge: [[-13, 3.6, 14], [-7, 3, 10.5], [-1, 2.6, 9]], ziel: [[-2, 2.2, -5], [1, 2.4, -6], [5, 2.8, -7]] },
    { dauer: 11, auge: [[9, 1.8, 7], [5, 2, 6], [1, 2.4, 6.5]], ziel: [[0, 2.2, -6], [-3, 2.6, -7], [-7, 3.2, -9]] },
    { dauer: 12, auge: [[4, 8, 21], [0, 6.5, 17], [-3, 5, 14]], ziel: [[0, 3.4, -8], [0, 3.4, -8], [0, 3.4, -8]] },
  ],
  traeger: [
    { dauer: 12, auge: [[-14, 3.4, 14], [-7, 3.2, 10.5], [0, 3, 9.5]], ziel: [[-1, 2.6, -5], [2, 2.8, -6], [6, 3, -7]] },
    { dauer: 11, auge: [[10, 1.8, 7], [6, 2, 6.5], [2, 2.6, 7]], ziel: [[0, 2.8, -5], [-3, 3.4, -6], [-7, 4, -8]] },
    { dauer: 12, auge: [[-4, 9, 22], [0, 7.5, 18], [4, 6, 15]], ziel: [[0, 3.6, -8], [0, 3.6, -8], [0, 3.6, -8]] },
  ],
  burgruine: [
    { dauer: 12, auge: [[-12, 3.4, 14], [-6, 3, 10], [0, 2.8, 8.5]], ziel: [[-2, 2.8, -6], [1, 3, -8], [4, 3.4, -10]] },
    { dauer: 11, auge: [[10, 1.4, 7.5], [6.5, 1.8, 6], [3, 2.6, 6]], ziel: [[2, 2.2, -5], [-1, 3, -8], [-4, 4, -12]] },
    { dauer: 13, auge: [[3, 8.5, 21], [0, 6.8, 16], [-2, 5, 12]], ziel: [[0, 4, -12], [0, 4, -12], [0, 4, -12]] },
  ],
};

/** Zeit der Überblendung in Sekunden. */
const BLENDE = 1.6;

export class Kamerafahrt {
  private ort: ArenaName = 'dachgarten';
  private nr = 0;
  private zeit = 0;
  private blende = 1;
  private bahnen: { auge: CatmullRomCurve3; ziel: CatmullRomCurve3 } | null = null;
  private readonly ziel = new Vector3();

  /** Von vorn beginnen. `weich` blendet aus dem letzten Bild herüber. */
  beginne(ort: ArenaName, weich: boolean, nr = 0): void {
    this.ort = ort;
    this.nr = nr % FAHRTEN[ort].length;
    this.zeit = 0;
    this.blende = weich ? 0 : 1;
    const e = FAHRTEN[ort][this.nr]!, bahn = (p: readonly Punkt[]) => new CatmullRomCurve3(p.map((q) => new Vector3(...q)), false, 'centripetal');
    this.bahnen = { auge: bahn(e.auge), ziel: bahn(e.ziel) };
  }

  /** Führt die Kamera. Gibt zurück, wie weit das neue Bild das alte schon verdrängt hat, und ob gerade geschnitten wurde. */
  schritt(dt: number, k: PerspectiveCamera, ruhig: boolean): { misch: number; schnitt: boolean } {
    let schnitt = false;
    if (!this.bahnen) this.beginne(this.ort, false);
    const e = FAHRTEN[this.ort][this.nr]!;
    this.zeit += dt * (ruhig ? 0.3 : 1);
    if (this.zeit > e.dauer) { this.beginne(this.ort, true, this.nr + 1); schnitt = true; }
    this.blende = Math.min(1, this.blende + dt / BLENDE);
    const u = MathUtils.clamp(this.zeit / FAHRTEN[this.ort][this.nr]!.dauer, 0, 1);
    this.bahnen!.auge.getPoint(u, k.position);
    // Schmale Bilder zeigen weniger zur Seite, dafür geht das Auge etwas zurück
    k.position.z *= MathUtils.clamp(1.78 / k.aspect, 0.9, 1.5);
    this.bahnen!.ziel.getPoint(u, this.ziel);
    k.lookAt(this.ziel);
    return { misch: MathUtils.smoothstep(this.blende, 0, 1), schnitt };
  }

  /** Nur für Prüfbilder: an diese Stelle springen. */
  springe(nr: number, anteil: number): void { this.beginne(this.ort, false, nr); this.zeit = FAHRTEN[this.ort][this.nr]!.dauer * anteil; }
}
