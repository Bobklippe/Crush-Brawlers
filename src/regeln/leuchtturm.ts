/**
 * Bewegte Teile der Arena „Leuchtturm“: Drehscheibe, Aufzüge und Flut. Alles folgt allein aus dem Spielzustand, nur ganze Zahlen.
 *
 * Die Scheibe dreht sich um den Turm, dessen Achse hinter der Kampfebene steht. Drei Viertelkreise tragen je eine Plattform, dazwischen
 * liegen drei gleich große Lücken von 30 Grad. So ist immer eine Plattform erreichbar, und man kann von einer zur nächsten springen.
 * Begehbar ist genau das Stück, das gerade durch die Kampfebene läuft. Es kommt rechts herein und verschwindet links.
 */
import { stelleBurg } from './burg';
import type { Arena, Plattform } from './arena';
import { etage } from './etage';
import { lang } from './gefahr';
import type { Zustand } from './spiel';
import { stelleSchiff } from './traeger';
import { stelleMond } from './traummond';

export const SCHEIBE = {
  /** Abstand der Achse hinter der Kampfebene und halbe Breite, in der die Scheibe vor den Felstoren begehbar ist. */
  tiefe: 5000,
  halb: 8000,
  oben: 5800,
  /** Schritte für eine ganze Umdrehung, also 45 Sekunden. */
  umlauf: 2160,
  /** Schmaler als so trägt sie noch nicht oder nicht mehr. */
  schmalste: 1500,
  /** So viele Plattformen, gleichmäßig verteilt. */
  zahl: 3,
  /** So weit hält das Felstor die Kämpfer vom Rand weg. */
  tor: 650,
} as const;

export const AUFZUG = { halb: 950, x: 5700, unten: 100, oben: 3700, fahrt: 200, pause: 40 } as const;

export const FLUT = {
  /** Wasserstand in Ruhe und bei Flut. Tiefer als `ertrinkt` unter der Oberfläche ist ein Leben weg. */
  ruhe: -5200,
  hoch: 4300,
  ertrinkt: 700,
  /** Beginnt bei dieser Stellung der Scheibe (je Plattform), damit immer eine Plattform bereitsteht. */
  beginn: 100,
  warnung: 240,
  dauer: 1340,
  /** So lange läuft die Welle durchs Bild, und so lange vor dem Ende sinkt das Wasser. */
  welle: 144,
  sinkt: 200,
  /** So viele Plattformen ziehen je nach Härte dazwischen vorbei, manchmal eine mehr. */
  ruhepause: [3, 2, 2, 1],
  weit: 19000,
} as const;

const ABSTAND = SCHEIBE.umlauf / SCHEIBE.zahl, VIERTEL = SCHEIBE.umlauf / 4, SICHT = 58 * 6, FERN = 1_000_000;
/** 5000 mal Tangens für jedes Grad. Als Tabelle, weil Winkelfunktionen nicht auf jedem Gerät gleich runden. */
const QUER = [0, 87, 175, 262, 350, 437, 526, 614, 703, 792, 882, 972, 1063, 1154, 1247, 1340, 1434, 1529, 1625, 1722, 1820, 1919, 2020, 2122, 2226, 2332, 2439, 2548, 2659, 2772, 2887, 3004, 3124, 3247, 3373, 3501, 3633, 3768, 3906, 4049, 4195, 4346, 4502, 4663, 4828, 5000, 5178, 5362, 5553, 5752, 5959, 6174, 6400, 6635, 6882, 7141, 7413, 7699, 8002, 8321];

/** Wo schneidet eine Kante der Scheibe die Kampfebene? Winkel in Sechstelgrad, 0 ist genau vorn. */
function quer(w: number): number {
  const a = Math.abs(w);
  if (a >= SICHT) return w < 0 ? -FERN : FERN;
  const g = (a / 6) | 0, x = QUER[g]! + (((QUER[g + 1]! - QUER[g]!) * (a % 6)) / 6 | 0);
  return w < 0 ? -x : x;
}

function viertel(dreh: number, n: number): Plattform {
  const t = (dreh + n * ABSTAND) % SCHEIBE.umlauf, vorn = SICHT - t, a = quer(vorn), b = quer(vorn + VIERTEL);
  /** Die Kanten laufen außen schneller durch die Kampfebene als in der Mitte. */
  const ecken = [a - quer(vorn + 1), b - quer(vorn + VIERTEL + 1)] as const;
  const links = Math.max(a, -SCHEIBE.halb), rechts = Math.min(b, SCHEIBE.halb);
  const weg = rechts - links < SCHEIBE.schmalste;
  return {
    links: weg ? FERN : links, rechts: weg ? FERN : rechts, oben: SCHEIBE.oben, durchlaessig: true, weg,
    griff: [a > -SCHEIBE.halb, b < SCHEIBE.halb], fahrt: { x: -14 - (dreh & 1), y: 0 }, ecken, scheibe: true,
  };
}

function hoehe(t: number): number {
  const weg = AUFZUG.oben - AUFZUG.unten, r = t % ((AUFZUG.fahrt + AUFZUG.pause) * 2);
  if (r < AUFZUG.fahrt) return AUFZUG.unten + ((weg * r / AUFZUG.fahrt) | 0);
  if (r < AUFZUG.fahrt + AUFZUG.pause) return AUFZUG.oben;
  if (r < AUFZUG.fahrt * 2 + AUFZUG.pause) return AUFZUG.oben - ((weg * (r - AUFZUG.fahrt - AUFZUG.pause) / AUFZUG.fahrt) | 0);
  return AUFZUG.unten;
}
function aufzug(schritt: number, seite: number): Plattform {
  const t = schritt + (seite > 0 ? 0 : AUFZUG.fahrt + AUFZUG.pause), y = hoehe(t);
  return { links: seite * AUFZUG.x - AUFZUG.halb, rechts: seite * AUFZUG.x + AUFZUG.halb, oben: y, durchlaessig: true, fahrt: { x: 0, y: y - hoehe(t - 1 + 480) } };
}

const DREI = [0, 1, 2] as const;
/** Die Arena, wie sie in diesem Schritt steht. Ganz hinten in der Liste stehen immer die oberen Etagen. */
export function stelle(arena: Arena, z: Zustand): Arena {
  const a = unten(arena, z);
  if (arena.flach) return a;
  return { ...a, plattformen: [...a.plattformen, ...etage(arena.name, z.schritt)] };
}
function unten(arena: Arena, z: Zustand): Arena {
  if (arena.mond) return stelleMond(arena, z);
  if (arena.schiff) return stelleSchiff(arena, z);
  if (arena.burg) return stelleBurg(arena, z);
  if (!arena.dreht) return arena;
  return { ...arena, plattformen: [...arena.plattformen.slice(0, 3), aufzug(z.schritt, -1), aufzug(z.schritt, 1), ...DREI.map((n) => viertel(z.dreh, n))] };
}

/** Das breiteste begehbare Stück der Scheibe. */
export function rettung(arena: Arena): Plattform | null {
  let b: Plattform | null = null;
  for (const p of arena.plattformen) if (p.scheibe && !p.weg && (!b || p.rechts - p.links > b.rechts - b.links)) b = p;
  return b;
}

/** Wo die Flutwelle gerade steht, nur während sie durchs Bild läuft, sonst null. */
export function wellenfront(z: Zustand): number | null {
  const t = lang(z, FLUT.dauer) - z.flutRest;
  return z.flutLage === 2 && t < FLUT.welle ? z.flutRichtung * (-FLUT.weit + ((FLUT.weit * 2 * t / FLUT.welle) | 0)) : null;
}

/** Höhe der Wasseroberfläche an dieser Stelle. */
export function wasserstand(z: Zustand, x: number): number {
  if (z.flutLage !== 2) return FLUT.ruhe;
  const front = wellenfront(z), t = FLUT.sinkt - z.flutRest;
  if (front !== null) return (front - x) * z.flutRichtung >= 0 ? FLUT.hoch : FLUT.ruhe;
  return t < 0 ? FLUT.hoch : FLUT.hoch - (((FLUT.hoch - FLUT.ruhe) * t / FLUT.sinkt) | 0);
}

/** Dreht die Scheibe weiter und lässt die Flut kommen und gehen. Meldet die neue Lage der Flut, sonst -1. */
export function gezeiten(z: Zustand, kampf: boolean): number {
  z.dreh = (z.dreh + 1) % SCHEIBE.umlauf;
  if (z.flutLage === 0) {
    if (!z.windAn || !kampf || z.dreh % ABSTAND !== (FLUT.beginn - FLUT.warnung + ABSTAND) % ABSTAND || --z.flutRest > 0) return -1;
    z.flutLage = 1;
    z.flutRest = FLUT.warnung;
    z.flutRichtung = (z.zufall >>> 7) & 1 ? 1 : -1;
    return 1;
  }
  if (--z.flutRest > 0) return -1;
  z.flutLage = z.flutLage === 1 ? 2 : 0;
  // In Ruhe zählt `flutRest`, wie viele Plattformen noch vorbeiziehen
  z.flutRest = z.flutLage === 2 ? lang(z, FLUT.dauer) : (FLUT.ruhepause[z.haerte] ?? 2) + ((z.zufall >>> 9) & 1);
  return z.flutLage;
}
