// Gespielte Maschen: ein "Mensch", der stur dasselbe macht. Zum Messen des Computergegners.
import type { Arena } from '../src/regeln/arena';
import { Lage, Taste, type Eingabe, type Zustand } from '../src/regeln/spiel';
const leer = { x: 0, y: 0, tasten: 0 };
export type Masche = (z: Zustand, a: Arena) => Eingabe;
/** Läuft unter den Gegner und schlägt genau dann nach oben, wenn er in Reichweite fällt. */
export const uppercut: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Angriff || k.lage === Lage.Getroffen) return leer;
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  if (k.boden < 0) return { x: k.x > 0 ? -100 : 100, y: 0, tasten: k.x > 9000 || k.x < -9000 ? (k.vy < 0 && k.y < -400 && !(k.letzteTasten & 1) ? Taste.Springen : 0) : 0 };
  // Wo ist er in 6 Schritten?
  const hoch = o.boden >= 0 ? o.y - k.y : o.y - k.y + o.vy * 6 - 270, seit = o.x + o.vx * 6 - k.x;
  if (Math.abs(seit) < 900 && hoch < 2250 && hoch > -900 && o.schutz < 7 && o.lage !== Lage.Erscheinen) return { x: 0, y: 100, tasten: k.letzteTasten & Taste.Angriff ? 0 : Taste.Angriff };
  const x = Math.abs(seit) < 350 ? 0 : Math.sign(seit) * (Math.abs(seit) > 1500 ? 100 : 60);
  if ((k.x > 8000 && x > 0) || (k.x < -8000 && x < 0)) return leer;
  return { x, y: 0, tasten: 0 };
};
/** Rennt immer nur heran und schlägt nach vorn. */
export const seitschlag: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Angriff || k.lage === Lage.Getroffen) return leer;
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  if (k.boden < 0) return uppercut(z, null as never);
  const dx = o.x - k.x, s = Math.sign(dx) || 1;
  if (Math.abs(dx) < 1500 && Math.abs(o.y - k.y) < 1200) return { x: s * 100, y: 0, tasten: k.letzteTasten & Taste.Angriff ? 0 : Taste.Angriff };
  if ((k.x > 8000 && s > 0) || (k.x < -8000 && s < 0)) return leer;
  return { x: s * 100, y: 0, tasten: 0 };
};
/** Springt immer an und tritt in der Luft nach vorn. */
export const sprungtritt: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Angriff || k.lage === Lage.Getroffen) return leer;
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  const dx = o.x - k.x, s = Math.sign(dx) || 1;
  if (k.boden < 0) return Math.abs(k.x) > 8800 ? uppercut(z, null as never) : Math.abs(dx) < 1600 && k.vy < 120 ? { x: s * 100, y: 0, tasten: k.letzteTasten & Taste.Angriff ? 0 : Taste.Angriff } : { x: s * 100, y: 0, tasten: 0 };
  if ((k.x > 7800 && s > 0) || (k.x < -7800 && s < 0)) return leer;
  return { x: s * 100, y: 0, tasten: Math.abs(dx) < 4200 && !(k.letzteTasten & Taste.Springen) ? Taste.Springen : 0 };
};

/** Mit menschlicher Reaktionszeit: Den Gegner sieht er erst nach `spaet` Schritten, sich selbst sofort. */
export function traege(m: Masche, spaet = 11): Masche {
  const frueher: Zustand['kaempfer'] = [];
  return (z, a) => {
    frueher.push({ ...z.kaempfer[1]! });
    if (frueher.length > spaet) frueher.shift();
    const o = frueher[0]!;
    // Menschen denken die Bewegung mit
    const gedacht = { ...o, x: o.x + o.vx * frueher.length, y: o.boden >= 0 ? o.y : Math.max(0, o.y + o.vy * frueher.length - ((15 * frueher.length * frueher.length) >> 1)) };
    return m({ ...z, kaempfer: [z.kaempfer[0]!, gedacht] }, a);
  };
}
