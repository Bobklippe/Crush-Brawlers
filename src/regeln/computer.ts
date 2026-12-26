/**
 * Einfacher Computergegner. Er sieht nur den Spielzustand und liefert Eingaben wie ein Mensch.
 * Nur ganze Zahlen und kein eigenes Gedächtnis, damit gleiche Zustände immer gleiche Eingaben ergeben.
 */
import type { Arena } from './arena';
import { KEINE_EINGABE, Lage, Taste, type Eingabe, type Zustand } from './spiel';
import { KAMPF } from './werte';

/** Wiederholbarer Wurf von 0 bis n-1. */
function wurf(a: number, b: number, n: number): number {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 17, 0xc2b2ae35);
  h ^= h >>> 13;
  h = Math.imul(h, 0x27d4eb2f);
  return ((h ^ (h >>> 15)) >>> 0) % n;
}

/** `laune` ist der Startwert der Runde, damit sich nicht jede gleich spielt. */
export function denke(z: Zustand, wer: number, arena: Arena, laune = 0): Eingabe {
  const k = z.kaempfer[wer];
  if (!k || z.phase !== 1) return KEINE_EINGABE;
  let ziel = null;
  for (const o of z.kaempfer) if (o !== k && o.leben > 0 && (!ziel || Math.abs(o.x - k.x) < Math.abs(ziel.x - k.x))) ziel = o;
  const haupt = arena.plattformen[0];
  if (!ziel || !haupt) return KEINE_EINGABE;
  /** Entscheidung, die eine halbe Sekunde lang gilt, und eine schnelle. */
  const ruhig = wurf((z.schritt >> 5) + laune, wer, 100);
  const flink = wurf((z.schritt >> 3) + laune, wer + 40, 100);
  const frisch = (t: number) => (k.letzteTasten & t ? 0 : t);
  const zurMitte = k.x > 0 ? -1 : 1;

  if (k.lage === Lage.Haengen) return k.zeit > 14 + (ruhig >> 2) ? { x: 0, y: 100, tasten: 0 } : KEINE_EINGABE;
  if (k.lage === Lage.Getroffen) return { x: zurMitte * 100, y: 0, tasten: 0 };

  // Zurück zur Arena
  const draussen = k.x < haupt.links || k.x > haupt.rechts;
  if (k.boden < 0 && draussen) {
    const springen = k.vy <= 0 && k.y < -400 && k.doppelsprungFrei > 0;
    return { x: zurMitte * 100, y: 0, tasten: springen ? frisch(Taste.Springen) : 0 };
  }

  const dx = ziel.x - k.x, dy = ziel.y - k.y;
  const seite = dx >= 0 ? 1 : -1, weit = Math.abs(dx);

  if (k.lage === Lage.Angriff) {
    // Aufladen: je nach Laune früher oder später loslassen
    const halten = (k.laedt > 0 && k.ladung < 4 + ((ruhig * KAMPF.ladenHoechstens) / 220 | 0)) || (k.laedt === 0 && k.gehalten > 0 && ruhig < 34);
    return { x: seite * 100, y: 0, tasten: halten ? Taste.Angriff : 0 };
  }

  const unangreifbar = ziel.schutz > 20 || ziel.lage === Lage.Erscheinen || ziel.lage === Lage.Liegen;
  const nah = weit < 1300 && dy > -900 && dy < 1500;
  if (nah && !unangreifbar && flink < 42) {
    const y = dy > 700 ? 100 : flink < 9 && k.boden >= 0 ? -100 : 0;
    const x = y ? 0 : flink % 3 === 0 && k.boden >= 0 ? 0 : seite * 100;
    return { x, y, tasten: frisch(Taste.Angriff) };
  }

  let x = 0, y = 0, tasten = 0;
  const abstand = unangreifbar ? 3200 : 900;
  if (weit > abstand + 200) x = seite * (weit > 2400 ? 100 : 62);
  else if (unangreifbar && weit < abstand - 600) x = -seite * 62;
  // Nicht hinter jemandem her in die Tiefe springen
  if (k.boden === 0 && ((k.x > haupt.rechts - 1200 && x > 0) || (k.x < haupt.links + 1200 && x < 0))) x = 0;
  if (k.boden < 0 && ((k.x > haupt.rechts - 1500 && x > 0) || (k.x < haupt.links + 1500 && x < 0))) x = zurMitte * 100;

  if (k.boden >= 0 && dy > 1700 && weit < 3200 && ruhig < 70) tasten = frisch(Taste.Springen) || Taste.Springen;
  else if (k.boden < 0 && dy > 900 && k.vy < 40 && k.doppelsprungFrei > 0) tasten = frisch(Taste.Springen);
  else if (k.boden > 0 && dy < -1200 && k.seitUnten === 0) y = -100;
  else if (k.boden >= 0 && weit > 1500 && weit < 3000 && flink < 5) tasten = frisch(Taste.Springen);
  return { x, y, tasten };
}
