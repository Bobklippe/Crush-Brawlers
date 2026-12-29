/**
 * Adnayas Heimat „Traummond“: Kinderzimmer auf dem Mond. Bauklötze fahren auf und ab, und ab und zu fällt die Schwerkraft aus.
 * Dann schwebt jeder frei, Spielzeug und Meteoriten fliegen durchs Bild. Kommt sie zurück, reißt sie jeden herunter, der zu hoch ist.
 * Alles folgt allein aus dem Spielzustand, nur ganze Zahlen.
 */
import { hoeheBei, type Arena, type Plattform } from './arena';
import { lang, ruhe } from './gefahr';
import type { Brocken, Zustand } from './spiel';

export const SCHWEBEN = {
  /** Schritte bis zum ersten Mal, dazwischen, angekündigt und schwerelos (31 Sekunden), alles bei mittlerer Härte. */
  erste: 1000, pause: 1400, streuung: 400, warnung: 240, dauer: 1500,
  /** So lange vor dem Ende warnt das Spiel, dass die Schwerkraft zurückkommt. */
  zurueck: 260,
  /** Höchsttempo aus eigener Kraft, Schub je Schritt, Ausrollen ohne Stick und Bremse nach einem Treffer. */
  tempo: 150, schub: 6, rollt: 1, bremse: 8,
  /** Womit man abhebt, und wie hoch man aus eigener Kraft kommt. */
  abheben: 130, hoechstens: 10500,
  /** Bis zu dieser Höhe über der nächsten Fläche landet man am Ende weich. */
  weich: 3500,
  /** Darüber reißt es einen mit diesem Tempo herunter. Schaden: Grund, dazu je Meter, höchstens. */
  sog: 560, schaden: 8, jeMeter: 2, schadenHoechstens: 20,
  /** Zwischen zwei Brocken, und so lange zeigt sich die Bahn vorher. */
  takt: 54, anzeige: 48,
} as const;

/** Was durchs Bild fliegt. Halbe Größe, Tempo, Schaden. Klotz, Ball, Rakete, Ringpyramide, Meteorit, Sternschnuppe. */
export const BROCKEN = [
  { halb: 620, tempo: 125, schaden: 7 },
  { halb: 720, tempo: 110, schaden: 6 },
  { halb: 640, tempo: 185, schaden: 9 },
  { halb: 640, tempo: 105, schaden: 7 },
  { halb: 880, tempo: 140, schaden: 12 },
  { halb: 420, tempo: 260, schaden: 5 },
] as const;
export const BROCKEN_STOSS = { stoss: [82, 57], basis: 170, wachs: 105 } as const;
export const ABSTURZ_STOSS = { stoss: [0, 100], basis: 150, wachs: 25 } as const;
const RAND = 18000;

export const KLOTZ = { x: 3400, halb: 900, unten: 2500, oben: 4300, mitteHalb: 1000, mitteUnten: 3300, mitteOben: 5000 } as const;

/** Auf und ab mit Pause an beiden Enden. */
function hoehe(t: number, unten: number, oben: number, fahrt: number, pause: number): number {
  const weg = oben - unten, r = t % ((fahrt + pause) * 2);
  if (r < fahrt) return unten + ((weg * r / fahrt) | 0);
  if (r < fahrt + pause) return oben;
  if (r < fahrt * 2 + pause) return oben - ((weg * (r - fahrt - pause) / fahrt) | 0);
  return unten;
}
function klotz(t: number, x: number, halb: number, unten: number, oben: number, fahrt: number, pause: number): Plattform {
  const y = hoehe(t, unten, oben, fahrt, pause), davor = hoehe(t - 1 + (fahrt + pause) * 2, unten, oben, fahrt, pause);
  return { links: x - halb, rechts: x + halb, oben: y, durchlaessig: true, fahrt: { x: 0, y: y - davor } };
}

/** Die Arena in diesem Schritt: Hinter den vier Mondflächen stehen die Klötze links, rechts und in der Mitte. */
export function stelleMond(arena: Arena, z: Zustand): Arena {
  const s = z.schritt, k = KLOTZ;
  return { ...arena, plattformen: [
    ...arena.plattformen.slice(0, 4),
    klotz(s + 230, -k.x, k.halb, k.unten, k.oben, 180, 50), klotz(s, k.x, k.halb, k.unten, k.oben, 180, 50),
    klotz(s + 90, 0, k.mitteHalb, k.mitteUnten, k.mitteOben, 240, 60),
  ] };
}

export const schwerelos = (z: Zustand): boolean => z.schwebeLage === 2;

/** Höhe über der nächsten Fläche darunter, -1 über einem Krater. */
export function ueberGrund(arena: Arena, x: number, y: number): number {
  let b = -1;
  for (const p of arena.plattformen) if (!p.weg && x >= p.links && x <= p.rechts && y >= p.oben) { const h = Math.max(0, y - hoeheBei(p, x)); if (b < 0 || h < b) b = h; }
  return b;
}

/** Lässt die Schwerkraft aus- und wieder angehen. Meldet die neue Lage, 3 für „gleich ist sie zurück“, sonst -1. */
export function schwebezeit(z: Zustand, kampf: boolean): number {
  if (!z.windAn || (!kampf && z.schwebeLage > 0)) {
    if (!z.schwebeLage) return -1;
    z.schwebeLage = 0;
    z.schwebeRest = SCHWEBEN.pause;
    return 0;
  }
  if (!kampf) return -1;
  if (--z.schwebeRest > 0) return z.schwebeLage === 2 && z.schwebeRest === SCHWEBEN.zurueck ? 3 : -1;
  z.schwebeLage = (z.schwebeLage + 1) % 3;
  z.schwebeRest = z.schwebeLage === 1 ? SCHWEBEN.warnung : z.schwebeLage === 2 ? lang(z, SCHWEBEN.dauer) : ruhe(z, SCHWEBEN.pause) + (z.zufall >>> 9) % SCHWEBEN.streuung;
  return z.schwebeLage;
}

/** Schickt neue Brocken los und bewegt alle weiter. */
export function treibe(z: Zustand): void {
  if (z.schwebeLage === 2 && z.schwebeRest > SCHWEBEN.zurueck - 60 && z.schwebeRest < lang(z, SCHWEBEN.dauer) - 60 && z.schwebeRest % SCHWEBEN.takt === 0) {
    const n = z.zufall >>> 3, seite = n & 1 ? 1 : -1, art = (n >>> 1) % BROCKEN.length, b = BROCKEN[art]!;
    const da = z.kaempfer.filter((k) => k.leben > 0), ziel = (n >>> 5) % 5 < 2 ? da[(n >>> 9) % da.length] : undefined;
    const tx = ziel ? ziel.x : 0, ty = Math.min(Math.max(ziel ? ziel.y + 800 : 900 + (n >>> 7) % 8600, 800), 10000);
    // Meteoriten und Sternschnuppen fallen schräg, Spielzeug treibt fast waagrecht
    const faellt = art >= 4 ? (b.tempo * 35 / 100) | 0 : ((n >>> 14) % 3 - 1) * 12;
    const weg = Math.abs(seite * RAND - tx);
    z.brocken.push({ art, x: seite * RAND, y: ty + ((weg * faellt / b.tempo) | 0), vx: -seite * b.tempo, vy: -faellt, warte: SCHWEBEN.anzeige, zeit: 0, getroffen: 0 });
  }
  if (!z.brocken.length) return;
  const bleibt: Brocken[] = [];
  for (const b of z.brocken) {
    b.zeit++;
    if (b.warte > 0) b.warte--;
    else { b.x += b.vx; b.y += b.vy; }
    // Ohne Schwerelosigkeit fällt alles herunter
    if (z.schwebeLage !== 2) { b.warte = 0; b.vy -= 16; }
    if (Math.abs(b.x) <= RAND + 500 && b.y > -9000) bleibt.push(b);
  }
  z.brocken = bleibt;
}
