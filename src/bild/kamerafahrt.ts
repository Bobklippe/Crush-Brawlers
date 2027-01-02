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

/** So nah darf man an die Figur heran. */
export const NAH_MAX = 3.6;
/** Halbe Bildhöhe und Bildmitte ohne Lupe, in Körpergrößen der Figur. */
const HALB = 0.98, MITTE = 0.59;

/** Wie nah und wie hoch man die Figur im Menü gerade ansieht. Alles in Körpergrößen, damit es für Adnaya und Onno gleich wirkt. */
export class Heldenlupe {
  nah = 1;
  mitte = MITTE;
  get halb(): number { return HALB / this.nah; }
  /** Oben und unten bleibt immer ein Stück Figur im Bild, je näher, desto weiter reicht der Weg. */
  private halte(): void { this.mitte = MathUtils.clamp(this.mitte, Math.min(MITTE, 0.05 + this.halb * 0.4), Math.max(MITTE, 1.1 - this.halb * 0.4)); }
  zoome(mal: number, wo: number): void {
    const vorher = this.halb, alt = this.nah;
    this.nah = MathUtils.clamp(this.nah * mal, 1, NAH_MAX);
    // Heran: Die Stelle unter den Fingern bleibt stehen. Zurück: Es geht von selbst wieder auf die ganze Figur zu
    if (this.nah >= alt) this.mitte += wo * (vorher - this.halb);
    else this.mitte = MITTE + ((this.mitte - MITTE) * (this.nah - 1)) / (alt - 1);
    this.halte();
  }
  /** `weg` in Bildhöhen, nach unten positiv: Die Figur folgt dem Finger, etwas flinker, damit ein Zug vom Gesicht bis zu den Füßen reicht. */
  hebe(weg: number): void { this.mitte += weg * 3.2 * this.halb; this.halte(); }
  /** Zweimal getippt: heran an diese Stelle, oder zurück. */
  springe(wo: number): void { if (this.nah > 1.05) this.zurueck(); else { this.mitte += wo * this.halb; this.nah = 2.4; this.halte(); } }
  zurueck(): void { this.nah = 1; this.mitte = MITTE; }
}

export class Menuekamera {
  readonly lupe = new Heldenlupe();
  /** Gerade gezeigte Nähe, gleitet der Lupe nach. */
  nah = 1;
  private mitte = MITTE;
  private blende = 1;
  /** Aus dem letzten Bild herüberblenden. */
  blendeUm(): void { this.blende = 0; }

  /** `hoch`: Körpergröße der Figur. Gibt zurück, wie weit das neue Bild das alte schon verdrängt hat. */
  schritt(dt: number, zeit: number, k: PerspectiveCamera, ort: ArenaName, figur: { x: number; y: number }, hoch: number, ruhig: boolean): number {
    this.blende = Math.min(1, this.blende + dt / BLENDE);
    this.nah = MathUtils.damp(this.nah, this.lupe.nah, 14, dt);
    this.mitte = MathUtils.damp(this.mitte, this.lupe.mitte, 14, dt);
    // Ganz nah wiegt sich die Kamera kaum noch, sonst schwimmt das Gesicht weg
    const p = STANDPLATZ[ort], m = (ruhig ? 0.25 : 1) / (this.nah * this.nah);
    const atem = 1 + Math.sin(zeit * 0.21) * 0.09 * m, sicht = (hoch * HALB * atem) / this.nah;
    // Halb fährt die Kamera heran, halb wird der Bildwinkel enger: So ragt keine Waffe in die Linse, und Gesichter verzerren nicht
    const enge = Math.tan(MathUtils.degToRad(WINKEL / 2)) / Math.sqrt(this.nah), winkel = MathUtils.radToDeg(Math.atan(enge)) * 2, weit = sicht / enge;
    const w = p.seite + Math.sin(zeit * 0.15) * 0.17 * m, n = p.hoch + Math.sin(zeit * 0.18 + 1) * 0.035 * m, c = Math.cos(w), s = Math.sin(w);
    // Quer steht das Menü links, dann rückt die Figur in die rechte Hälfte
    const neben = k.aspect > 1.2 ? -0.5 * sicht * k.aspect : 0, x = figur.x + neben * c, y = figur.y + hoch * this.mitte * (1 + (atem - 1) / this.nah), z = -neben * s;
    k.position.set(x + s * weit * Math.cos(n), y + Math.sin(n) * weit, z + c * weit * Math.cos(n));
    k.lookAt(x, y, z);
    k.fov = winkel;
    k.updateProjectionMatrix();
    return MathUtils.smoothstep(this.blende, 0, 1);
  }
}
