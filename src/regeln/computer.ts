/**
 * Einfacher Computergegner. Er sieht nur den Spielzustand und liefert Eingaben wie ein Mensch.
 * Nur ganze Zahlen. Was er in der Runde lernt, steht in `lernen.ts`: Gleiche Runden ergeben immer gleiche Eingaben.
 */
import type { Arena, Plattform } from './arena';
import { Antwort, Masche, wurf, type Gedaechtnis } from './lernen';
import { KEINE_EINGABE, Lage, Taste, type Eingabe, type Kaempfer, type Zustand } from './spiel';
import { KAMPF } from './werte';

/** Gezielte Antwort auf eine erkannte Masche. Ohne Ergebnis spielt er wie gewohnt weiter. */
function antworte(g: Gedaechtnis, k: Kaempfer, ziel: Kaempfer, haupt: Plattform, frisch: (t: number) => number): Eingabe | null {
  const dx = ziel.x - k.x, dy = ziel.y - k.y, weit = Math.abs(dx), zu = dx >= 0 ? 1 : -1;
  const schlag = (x: number, y: number): Eingabe => ({ x, y, tasten: frisch(Taste.Angriff) });
  const lauf = (x: number): Eingabe => ({ x: (k.x > haupt.rechts - 900 && x > 0) || (k.x < haupt.links + 900 && x < 0) ? 0 : x, y: 0, tasten: 0 });
  /** Abstand und Höhe des anderen in sechs Schritten. */
  const bald = Math.abs(dx + (ziel.vx - k.vx) * 6), hoch = dy + (ziel.vy - k.vy) * 6;

  if (g.masche === Masche.VonUnten) {
    if (k.boden >= 0) return lauf(g.seite * 100);
    if (g.antwort === Antwort.Wegspringen && k.vy < 0 && k.doppelsprungFrei > 0) return { x: g.seite * 100, y: 0, tasten: frisch(Taste.Springen) };
    if (g.antwort === Antwort.Tritt && k.vy < 0) {
      const hoehe = -dy + k.vy * 11 - 700;
      return hoehe < 2700 && weit < 700 ? schlag(0, -100) : { x: weit > 250 ? zu * 60 : 0, y: 0, tasten: 0 };
    }
    // Erst schnell herunter, wenn man seitlich schon heraus ist
    if (g.antwort === Antwort.Schnellfall && k.vy < 0 && weit > 900) return { x: g.seite * 100, y: k.seitUnten === 0 ? -100 : 0, tasten: 0 };
    return { x: g.seite * 100, y: 0, tasten: 0 };
  }
  if (g.masche === Masche.AmBoden) {
    if (k.boden < 0) {
      const springt = k.doppelsprungFrei > 0 && k.vy < 60 && bald < 2300;
      if (g.antwort === Antwort.Zurueckweichen) return { x: g.seite * 100, y: 0, tasten: springt ? frisch(Taste.Springen) : 0 };
      if (g.antwort === Antwort.Ueberspringen && springt) return { x: zu * 100, y: 0, tasten: frisch(Taste.Springen) };
      if (bald < 1700 && hoch > -1500) return g.antwort === Antwort.Fussfeger ? schlag(0, 0) : schlag(zu * 100, 0);
      return { x: zu * 40, y: 0, tasten: 0 };
    }
    // Sein Schlag ging ins Leere: jetzt ist er offen
    if (ziel.lage === Lage.Angriff && ziel.zeit > 10 && weit < 1900) return schlag(zu * 100, 0);
    if (g.antwort === Antwort.Zuvorkommen) return bald < 1750 ? schlag(zu * 100, 0) : null;
    if (g.antwort === Antwort.Fussfeger) return bald < 1600 ? schlag(0, -100) : null;
    if (g.antwort === Antwort.Ueberspringen) return bald < 2300 ? { x: zu * 100, y: 0, tasten: Taste.Springen } : null;
    return bald < 2300 ? lauf(-zu * 100) : null;
  }
  if (k.boden < 0) return g.antwort === Antwort.Entgegenspringen && bald < 900 && hoch > 0 ? schlag(0, 100) : null;
  if (g.antwort === Antwort.Abfangen) return bald < 1050 && hoch > 200 && hoch < 2350 ? schlag(0, 100) : { x: bald > 1050 ? 0 : zu * 40, y: 0, tasten: 0 };
  if (g.antwort === Antwort.Entgegenspringen) return weit < 2200 && hoch > 900 ? { x: 0, y: 0, tasten: Taste.Springen } : null;
  return lauf((g.antwort === Antwort.Unterlaufen ? zu : g.seite) * 100);
}

/** `laune` ist der Startwert der Runde, damit sich nicht jede gleich spielt. */
export function denke(z: Zustand, wer: number, arena: Arena, laune = 0, g?: Gedaechtnis): Eingabe {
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
  // Im Flug zur Mitte lenken, oder weg von dem, der unten schon wartet
  if (k.lage === Lage.Getroffen) return { x: (g?.masche === Masche.VonUnten && Math.abs(k.x) < 6500 ? g.seite : zurMitte) * 100, y: 0, tasten: 0 };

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
    // Beim gezielten Kontern bleibt keine Zeit zum Aufladen
    // und bei vollem Balken des anderen genügt jeder schnelle Treffer
    const halten = !(g && g.masche >= 0) && ziel.amEnde === 0 && ((k.laedt > 0 && k.ladung < 4 + ((ruhig * KAMPF.ladenHoechstens) / 220 | 0)) || (k.laedt === 0 && k.gehalten > 0 && ruhig < 34));
    return { x: seite * 100, y: 0, tasten: halten ? Taste.Angriff : 0 };
  }

  if (g && g.masche >= 0) {
    const a = antworte(g, k, ziel, haupt, frisch);
    if (a) return a;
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
