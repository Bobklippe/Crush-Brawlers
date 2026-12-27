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

/** Läuft heran, packt zu und wirft immer zum näheren Rand. */
export const greifer: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Halten) return { x: k.x > 0 ? 100 : -100, y: 0, tasten: 0 };
  if (k.lage === Lage.Greifen || k.lage === Lage.Werfen || k.lage === Lage.Getroffen) return leer;
  if (k.lage === Lage.Gehalten) return { x: 0, y: 0, tasten: (z.schritt >> 2) & 1 ? Taste.Angriff : 0 };
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  if (k.boden < 0) return uppercut(z, null as never);
  const dx = o.x - k.x, s = Math.sign(dx) || 1;
  if (Math.abs(dx) < 1350 && Math.abs(o.y - k.y) < 900 && o.boden >= 0 && o.griffSperre === 0) return { x: s * 45, y: 0, tasten: k.letzteTasten & Taste.Angriff ? 0 : Taste.Schild | Taste.Angriff };
  if ((k.x > 8000 && s > 0) || (k.x < -8000 && s < 0)) return leer;
  return { x: s * 100, y: 0, tasten: 0 };
};
/** Hält fast nur den Schild und schlägt zu, wenn der andere daneben steht und offen ist. */
export const mauerer: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Gehalten || k.lage === Lage.Benommen) return { x: 0, y: 0, tasten: (z.schritt >> 2) & 1 ? Taste.Angriff : 0 };
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  if (k.boden < 0) return uppercut(z, null as never);
  const dx = o.x - k.x, weit = Math.abs(dx), s = Math.sign(dx) || 1;
  if (o.lage === Lage.Angriff && o.zeit > 12 && weit < 1500 && k.betaeubt === 0) return k.lage === Lage.Schild ? leer : { x: s * 100, y: 0, tasten: k.letzteTasten & Taste.Angriff ? 0 : Taste.Angriff };
  return { x: 0, y: 0, tasten: weit < 3200 && (k.lage === Lage.Schild || k.schild > 2500) ? Taste.Schild : 0 };
};
/** Rollt ständig am Gegner vorbei und schlägt danach. */
export const roller: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Schild) return { x: o.x > k.x ? 100 : -100, y: 0, tasten: Taste.Schild };
  if (k.muedeZeit > 60 && Math.abs(o.x - k.x) < 1700) return seitschlag(z, null as never);
  return k.boden >= 0 && Math.abs(o.x - k.x) < 2400 && k.lage !== Lage.Angriff && k.lage !== Lage.Rolle ? { x: 0, y: 0, tasten: Taste.Schild } : seitschlag(z, null as never);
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
/** Bleibt weit weg und wirft nur. */
export const werfer: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Angriff || k.lage === Lage.Getroffen) return leer;
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  if (k.boden < 0) return uppercut(z, null as never);
  const s = o.x >= k.x ? 1 : -1;
  if (k.blick !== s) return { x: s * 45, y: 0, tasten: 0 };
  return { x: 0, y: 0, tasten: k.letzteTasten & Taste.Spezial ? 0 : Taste.Spezial };
};
/** Rennt heran und benutzt immer den Spezialangriff zur Seite. */
export const stuermer: Masche = (z) => {
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  if (k.lage === Lage.Angriff || k.lage === Lage.Getroffen) return leer;
  if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
  if (k.boden < 0) return uppercut(z, null as never);
  const dx = o.x - k.x, s = Math.sign(dx) || 1;
  if (Math.abs(dx) < 3000 && Math.abs(o.y - k.y) < 1200) return { x: s * 100, y: 0, tasten: k.letzteTasten & Taste.Spezial ? 0 : Taste.Spezial };
  return (k.x > 8000 && s > 0) || (k.x < -8000 && s < 0) ? leer : { x: s * 100, y: 0, tasten: 0 };
};
