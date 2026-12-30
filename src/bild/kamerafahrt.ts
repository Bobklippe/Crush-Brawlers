import { MathUtils, type PerspectiveCamera } from 'three';
import type { ArenaName } from '../regeln/arena';

/**
 * Hauptmenü: Die gewählte Figur steht in ihrer eigenen Arena, die Kamera bleibt bei ihr und wiegt sich nur leicht.
 * Je Arena der Platz mit den schönsten markanten Punkten im Hintergrund, ausgesucht mit `werkzeuge/standplatz.mjs`.
 * `x`, `y`: Standplatz in Tausendsteln, wie in den Regeln. `seite`: Blickrichtung der Kamera um die Figur herum (Bogenmaß), `hoch`: Neigung nach unten.
 * Die Arenen sind für den Blick von vorn gebaut, mehr als etwa 0,5 zur Seite zeigt offene Rückseiten.
 */
export const STANDPLATZ: Record<ArenaName, { x: number; y: number; seite: number; hoch: number }> = {
  // Dachrand mit Sonnenblumen, dahinter die Stadt im Gewitterlicht
  dachgarten: { x: -7000, y: 0, seite: 0.2, hoch: 0.08 },
  // Wärterhaus, Turm, Mond und Segelschiff
  leuchtturm: { x: 0, y: 0, seite: 0, hoch: 0.05 },
  // Rakete, Halbmond, Kinderbett und Lichterkette
  traummond: { x: 9000, y: 800, seite: 0.2, hoch: 0.08 },
  // Auf dem Landekreis, dahinter der offene Hangar und die Funkschüssel
  traeger: { x: -9000, y: 0, seite: -0.2, hoch: 0.05 },
  // Am Rand der Schlucht mit Rosenfenster und fernem Schloss
  burgruine: { x: 2300, y: 0, seite: 0.15, hoch: 0.05 },
};
/** Weiter als im Kampf, damit um die Figur herum viel von der Arena zu sehen ist. */
const WINKEL = 44;
/** Zeit der Überblendung in Sekunden, wenn die Arena wechselt. */
const BLENDE = 0.45;

export class Menuekamera {
  private blende = 1;
  /** Aus dem letzten Bild herüberblenden. */
  blendeUm(): void { this.blende = 0; }

  /** `halb`: halbe Bildhöhe auf Höhe der Figur. Gibt zurück, wie weit das neue Bild das alte schon verdrängt hat. */
  schritt(dt: number, zeit: number, k: PerspectiveCamera, ort: ArenaName, figur: { x: number; y: number }, halb: number, ruhig: boolean): number {
    this.blende = Math.min(1, this.blende + dt / BLENDE);
    const p = STANDPLATZ[ort], m = ruhig ? 0.25 : 1;
    const sicht = halb * (1 + Math.sin(zeit * 0.21) * 0.09 * m), weit = sicht / Math.tan(MathUtils.degToRad(WINKEL / 2));
    const w = p.seite + Math.sin(zeit * 0.15) * 0.17 * m, n = p.hoch + Math.sin(zeit * 0.18 + 1) * 0.035 * m, c = Math.cos(w), s = Math.sin(w);
    // Quer steht das Menü links, dann rückt die Figur in die rechte Hälfte
    const neben = k.aspect > 1.2 ? -0.5 * sicht * k.aspect : 0, x = figur.x + neben * c, y = figur.y + sicht * 0.6, z = -neben * s;
    k.position.set(x + s * weit * Math.cos(n), y + Math.sin(n) * weit, z + c * weit * Math.cos(n));
    k.lookAt(x, y, z);
    if (k.fov !== WINKEL) k.fov = WINKEL;
    k.updateProjectionMatrix();
    return MathUtils.smoothstep(this.blende, 0, 1);
  }
}
