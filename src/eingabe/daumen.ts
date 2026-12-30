/** Eine Taste auf dem Bildschirm: Ort der Mitte und ihr Bit in der Eingabe. */
export interface Punkt { x: number; y: number; bit: number }

/**
 * Welche Tasten deckt ein Daumen ab? Liegt er zwischen zwei benachbarten Tasten der Raute, zählen beide.
 * `radius` ist die halbe Tastenbreite, `auflage` der Durchmesser der Daumenfläche, falls das Gerät ihn kennt.
 * `vorsicht` nennt ein Paar, das man nicht aus Versehen drücken soll: Dort ist der Streifen dazwischen schmaler.
 */
export function deckt(x: number, y: number, tasten: readonly Punkt[], radius: number, auflage = 0, vorsicht = 0): number {
  const [a, b, c] = tasten.map((t) => ({ bit: t.bit, d: Math.hypot(x - t.x, y - t.y) })).sort((p, q) => p.d - q.d);
  if (!a || a.d >= radius * 1.75) return 0;
  // In der Mitte der Raute sind alle Tasten gleich nah, dann gilt nur die nächste
  if (!b || (c && c.d - b.d < radius * 0.4)) return a.bit;
  const paar = a.bit | b.bit;
  const streifen = paar === vorsicht ? radius * 0.32 : radius * 0.5 + Math.min(radius * 0.25, Math.max(0, auflage - 30) * 0.25);
  return b.d - a.d < streifen ? paar : a.bit;
}

/** Die acht Richtungen des Digipads, von rechts gegen den Uhrzeigersinn, immer mit vollem Ausschlag. `y` zeigt nach oben. */
export const RICHTUNGEN = [[100, 0], [100, 100], [0, 100], [-100, 100], [-100, 0], [-100, -100], [0, -100], [100, -100]] as const;

/**
 * Welche der acht Richtungen drückt der Daumen, der um `dx`, `dy` Bildpunkte neben der Mitte liegt? -1 heißt keine.
 * Jede Richtung ist 45 Grad breit. `vorher` hält ein wenig fest, damit der Daumen an einer Grenze nicht flattert.
 */
export function richtung(dx: number, dy: number, vorher = -1): number {
  if (Math.hypot(dx, dy) < (vorher < 0 ? 10 : 7)) return -1;
  const winkel = (Math.atan2(-dy, dx) * 4) / Math.PI;   // In Achteln einer Umdrehung
  if (vorher >= 0) {
    const weg = Math.abs(((winkel - vorher + 12) % 8) - 4);
    if (weg < 0.61) return vorher;   // Gut 27 statt 22,5 Grad
  }
  return (Math.round(winkel) + 8) % 8;
}

/** Fester Platz des Sticks oder Digipads: Abstand der Mitte vom Bildrand seiner Seite und von unten. `rand` ist die Aussparung am Gerät. */
export function stickOrt(weit: number, hoch: number, b: number, h: number, rand = 0): { seite: number; unten: number } {
  const seite = 84 + rand + weit * Math.max(0, b * 0.32 - 84 - rand), unten = 78 + hoch * Math.max(0, h * 0.52 - 78);
  // Immer ganz im Bild und auf der eigenen Hälfte
  return { seite: Math.max(84 + rand, Math.min(seite, b * 0.5 - 70)), unten: Math.max(78, Math.min(unten, h - 70)) };
}
/** Umgekehrt: Welche Werte gehören zu diesem Platz? */
export function stickWerte(seite: number, unten: number, b: number, h: number, rand = 0): { stickWeit: number; stickHoch: number } {
  const teil = (n: number, von: number, bis: number) => Math.min(STICK_WEITESTES, Math.max(0, (n - von) / Math.max(1, bis - von)));
  return { stickWeit: teil(Math.min(seite, b * 0.5 - 70), 84 + rand, b * 0.32), stickHoch: teil(Math.min(unten, h - 70), 78, h * 0.52) };
}
export const STICK_WEITESTES = 5;
