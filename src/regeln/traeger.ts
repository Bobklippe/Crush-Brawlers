/**
 * Beepbobs Heimat „Trägerschiff“: offenes Flugdeck im Erdorbit. Drei Gefahren laufen in einem festen Ablauf:
 * Ein Raumschiff fegt zur Landung quer übers Deck, parkt und startet in Gegenrichtung. Die Sonne geht auf und brennt, nur im Schatten ist man sicher.
 * Und das ganze Schiff rollt, dann rutscht alles zur Seite. Alles folgt allein aus dem Spielzustand, nur ganze Zahlen.
 */
import type { Arena, Plattform } from './arena';
import { lang, ruhe } from './gefahr';
import type { Zustand } from './spiel';

export const Teil = { Ruhe: 0, Anflug: 1, Landet: 2, Parkt: 3, SonneWarnt: 4, Sonne: 5, Zuendet: 6, Startet: 7, RollWarnt: 8, Rollt: 9 } as const;
/** Was nacheinander kommt und wie viele Schritte es dauert (48 sind eine Sekunde). Danach geht es von vorn los. */
export const ABLAUF: readonly (readonly [teil: number, dauer: number])[] = [
  [Teil.Ruhe, 260], [Teil.Anflug, 120], [Teil.Landet, 110], [Teil.Parkt, 150], [Teil.SonneWarnt, 200], [Teil.Sonne, 1060], [Teil.Parkt, 70], [Teil.Zuendet, 120], [Teil.Startet, 130],
  [Teil.Ruhe, 220], [Teil.Anflug, 120], [Teil.Landet, 110], [Teil.Parkt, 110], [Teil.Zuendet, 120], [Teil.Startet, 130],
  [Teil.Ruhe, 160], [Teil.RollWarnt, 190], [Teil.Rollt, 1280],
];

export const JAEGER = {
  /** Wo er parkt (rechts, sonst gespiegelt), halbe Länge, Höhe des Rückens. */
  platz: 9000, halb: 2100, hoch: 1850,
  schadenLandung: 12, schadenStart: 14,
} as const;
export const JAEGER_STOSS = { stoss: [78, 62], basis: 180, wachs: 105 } as const;
export const SONNE = {
  /** So weit wandern die Schatten je Meter Höhe, von Rand zu Rand. */
  schraeg: 1900,
  /** So lange hält man es in der Sonne aus, danach alle `takt` Schritte ein Prozent. */
  schonfrist: 30, takt: 24, hoechstens: 45,
} as const;
/** Schub je Schritt bei voller Schräglage. Onno rennt 104 je Schritt, er kommt also gerade noch dagegen an. Der Schild hält einen mit Magnetstiefeln am Deck. */
export const ROLLEN = { boden: 94, schild: 14, luft: 74 } as const;
export const LIFT = { x: 4900, halb: 1300, oben: 2700, fahrt: 170, pause: 120 } as const;
const FERN = 900000;

export const teilVon = (z: Zustand): number => ABLAUF[z.ablauf]?.[0] ?? Teil.Ruhe;
/** So lange dauert dieser Eintrag bei der Härte des Kampfs. Schiffe fliegen immer gleich schnell. */
export function dauerVon(z: Zustand, nr: number): number {
  const [t, n] = ABLAUF[nr] ?? [Teil.Ruhe, 0];
  return t === Teil.Ruhe ? ruhe(z, n) : t === Teil.Sonne || t === Teil.Rollt ? lang(z, n) : n;
}
/** Schritte seit Beginn des jetzigen Teils. */
const seit = (z: Zustand): number => dauerVon(z, z.ablauf) - z.ablaufRest;
export const parkt = (z: Zustand): boolean => { const t = teilVon(z); return t >= Teil.Parkt && t <= Teil.Zuendet; };

/** Wo der Jäger gerade ist: Mitte und Unterseite, sonst null. */
export function jaeger(z: Zustand): { x: number; y: number } | null {
  const t = teilVon(z), n = seit(z), s = z.jaegerSeite;
  if (parkt(z)) return { x: s * JAEGER.platz, y: 0 };
  if (t === Teil.Landet) { /* von der Gegenseite, über dem mittleren Deck schon ganz unten */ const r = 110 - n, q = ((r * r * 1000) / 12100) | 0; return { x: s * (JAEGER.platz - q * 25), y: Math.max(0, q - 560) * 14 }; }
  if (t !== Teil.Startet) return null;
  const x = JAEGER.platz - ((n * n * 175) / 100 | 0);
  return { x: s * x, y: x < -5000 ? ((-5000 - x) * 45 / 100) | 0 : 0 };
}

/** Wohin der Jäger gerade fliegt: bei der Landung zu seinem Platz, beim Start zurück. */
export const flugrichtung = (z: Zustand): number => (teilVon(z) === Teil.Anflug || teilVon(z) === Teil.Landet ? z.jaegerSeite : -z.jaegerSeite);

/** Schräglage in Tausendsteln, mit Vorzeichen: viermal, immer abwechselnd zur einen und zur anderen Seite. */
export function neigung(z: Zustand): number {
  if (teilVon(z) !== Teil.Rollt) return 0;
  const halb = dauerVon(z, z.ablauf) >> 2, n = seit(z), h = n % halb, rampe = 70;
  return z.ablaufRichtung * (((n / halb) | 0) % 2 ? -1 : 1) * ((Math.min(rampe, h, halb - h) * 1000 / rampe) | 0);
}

/** Wie weit die Sonne schräg steht: Versatz zur Sonne hin je 1000 Höhe. Null heißt, sie scheint nicht. */
export function sonnenstand(z: Zustand): number | null {
  const t = teilVon(z);
  if (t !== Teil.Sonne) return null;
  return z.ablaufRichtung * (SONNE.schraeg - ((SONNE.schraeg * 2 * seit(z) / dauerVon(z, z.ablauf)) | 0));
}

/** Liegt dieser Punkt im Schatten? Schatten werfen Dächer, Brücke, hochgefahrene Aufzüge und das geparkte Schiff. */
export function imSchatten(arena: Arena, z: Zustand, x: number, y: number, stand: number): boolean {
  for (const p of arena.plattformen) {
    if (p.weg || p.oben <= y) continue;
    const bei = x + ((stand * (p.oben - y) / 1000) | 0);
    if (bei >= p.links && bei <= p.rechts) return true;
  }
  const j = parkt(z) ? jaeger(z) : null;
  if (!j || y > JAEGER.hoch) return false;
  const a = x - j.x, b = a + ((stand * (JAEGER.hoch - y) / 1000) | 0);
  return Math.min(a, b) <= JAEGER.halb && Math.max(a, b) >= -JAEGER.halb;
}

function hoehe(t: number): number {
  const weg = LIFT.oben, r = t % ((LIFT.fahrt + LIFT.pause) * 2);
  if (r < LIFT.fahrt) return (weg * r / LIFT.fahrt) | 0;
  if (r < LIFT.fahrt + LIFT.pause) return weg;
  if (r < LIFT.fahrt * 2 + LIFT.pause) return weg - ((weg * (r - LIFT.fahrt - LIFT.pause) / LIFT.fahrt) | 0);
  return 0;
}
function lift(t: number, seite: number): Plattform {
  const y = hoehe(t);
  return { links: seite * LIFT.x - LIFT.halb, rechts: seite * LIFT.x + LIFT.halb, oben: y, durchlaessig: true, fahrt: { x: 0, y: y - hoehe(t - 1) } };
}

/** Die Arena in diesem Schritt: hinter Deck, Dächern und Brücke die Aufzüge (6, 7) und der Rücken des geparkten Jägers (8). */
export function stelleSchiff(arena: Arena, z: Zustand): Arena {
  const da = parkt(z), m = z.jaegerSeite * JAEGER.platz, um = LIFT.fahrt + LIFT.pause;
  return { ...arena, plattformen: [
    ...arena.plattformen.slice(0, 6), lift(z.schritt + um * 2, -1), lift(z.schritt + um * 3, 1),
    { links: da ? m - JAEGER.halb + 300 : FERN, rechts: da ? m + JAEGER.halb - 300 : FERN, oben: JAEGER.hoch, durchlaessig: true, weg: !da, fahrt: { x: 0, y: 0 }, griff: [false, false] },
  ] };
}

/** Schaltet zur nächsten Gefahr weiter. Meldet den neuen Teil, sonst -1. */
export function schalte(z: Zustand, kampf: boolean): number {
  if (!z.windAn || (!kampf && z.ablauf > 0)) {
    if (!z.ablauf) return -1;
    z.ablauf = 0;
    z.ablaufRest = dauerVon(z, 0);
    return Teil.Ruhe;
  }
  if (!kampf || --z.ablaufRest > 0) return -1;
  z.ablauf = (z.ablauf + 1) % ABLAUF.length;
  const t = ABLAUF[z.ablauf]![0];
  z.ablaufRest = dauerVon(z, z.ablauf);
  z.jaegerTraf = 0;
  if (t === Teil.Anflug) z.jaegerSeite = (z.zufall >>> 7) & 1 ? 1 : -1;
  if (t === Teil.SonneWarnt || t === Teil.RollWarnt) z.ablaufRichtung = (z.zufall >>> 9) & 1 ? 1 : -1;
  return t;
}
