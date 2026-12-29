/**
 * Sojinas Heimat „Burgruine“: verwitterter Burghof im Märchenwald mit ganzem Tag und ganzer Nacht. Am Tag wird in Ruhe gekämpft.
 * Jede Nacht erscheint die alte Burg als begehbare Geistermauern, meist über einem Abgrund. Mondschein wandert, und jeder bekommt einen
 * Spiegelgeist, der seine Schläge drei Sekunden später nachmacht. Dazu kommen ein bis zwei wechselnde Gefahren. Bei Sonnenaufgang zerfällt alles.
 * Alles folgt allein aus dem Spielzustand, nur ganze Zahlen (48 Schritte sind eine Sekunde).
 */
import type { Arena, Plattform } from './arena';
import { Haerte, lang, ruhe } from './gefahr';
import type { Zustand } from './spiel';

export const TAG = {
  /** Bei mittlerer Härte. So lange ist es hell, danach dämmert es, dann ist Nacht. In den letzten `kraeht` Schritten der Nacht kündigt sich der Morgen an. */
  hell: 2400, daemmert: 190, nacht: 2600, kraeht: 150,
  /** Der Kampf beginnt am Morgen, die Sonne ist schon aufgegangen. */
  beginn: 420,
} as const;
/** Wann es dämmert, wann die Nacht beginnt, wie lang sie ist und wann der Tag von vorn anfängt, je nach Härte. */
export const abend = (z: Zustand): number => ruhe(z, TAG.hell);
export const nachtbeginn = (z: Zustand): number => abend(z) + TAG.daemmert;
export const nachtlaenge = (z: Zustand): number => lang(z, TAG.nacht);
export const zyklus = (z: Zustand): number => nachtbeginn(z) + nachtlaenge(z);
/** Dieselbe Tageszeit auf der mittleren Uhr, für Himmel und Licht. */
export function normuhr(z: Zustand, uhr: number): number {
  const a = abend(z), n = nachtbeginn(z), graut = zyklus(z) - TAG.kraeht, N = TAG.hell + TAG.daemmert;
  if (uhr <= a) return (uhr * TAG.hell) / a;
  if (uhr <= n) return uhr - a + TAG.hell;
  return uhr >= graut ? uhr - graut + N + TAG.nacht - TAG.kraeht : N + ((uhr - n) * (TAG.nacht - TAG.kraeht)) / (graut - n);
}
/** Ohne Gefahren bleibt es heller Vormittag. */
const VORMITTAG = 900;

/** Wechselnde Gefahren der Nacht, als Bits. */
export const Spuk = { Haende: 1, Besessen: 2, Gift: 4, Glocke: 8 } as const;
const SPUK = [1, 2, 4, 8] as const;
/** Die erste Gefahr beginnt kurz nach Einbruch der Nacht. Alle teilen sich die Zeit bis zum Hahnenschrei, mit etwas Luft dazwischen. */
export const SPUKZEIT = { erster: 130, luft: 110, laengstens: 760 } as const;

export const HAENDE = {
  /** So lange sind die Blumen dunkel und der Boden schimmert, so lange greifen sie, dann kommt eine neue Stelle. */
  warnung: 78, greift: 16, takt: 122, halb: 950,
  /** Festgehalten: so lange höchstens, jedes Rütteln verkürzt es. Alle `zehrt` Schritte ein Prozent. */
  haelt: 125, ruettelt: 13, zehrt: 22,
} as const;
export const BESESSEN = { warnung: 80, zehrt: 36 } as const;
export const GIFT = { tief: -3000, hoch: 1500, steigt: 170, sinkt: 130, schonfrist: 26, zehrt: 22 } as const;
export const GLOCKE = { schlaege: 12, takt: 38, schutz: 18 } as const;
export const ROSEN = { schaden: 6, hoch: 290, seite: 75 } as const;
/** Mondschein: Wer darin steht, schlägt härter zu und fliegt weiter. In Hundertsteln. */
export const MONDSCHEIN = { halb: 1500, staerker: 125, weiter: 118, dauer: 430, wechsel: 70 } as const;
/** Der Spiegelgeist folgt so viele Schritte später und trifft mit so viel Prozent der Kraft. */
export const SPIEGEL = { verzug: 144, kraft: 50 } as const;
/** Leuchtblumen: Treffer lassen sie platzen, der Blütenstaub vertreibt Geister im Umkreis. Danach bleiben sie so lange dunkel. */
export const BLUMEN = { weit: 1900, hoch: 1000, halb: 420, dunkel: 620 } as const;
/** Ort jeder Leuchtblume und die Fläche, auf der sie wächst. */
export const BLUMENORTE = [[-6900, 0, 0], [-3300, 0, 0], [3300, 0, 1], [6900, 0, 1], [-5600, 2900, 3], [5600, 2900, 4], [10100, -1300, 2]] as const;

/** Nummern der Flächen. Ab `Bruecke` gibt es sie nur nachts. */
export const Teil = { HofLinks: 0, HofRechts: 1, Rosen: 2, Turmrest: 3, Torbogen: 4, Bruecke: 5, Balkon: 6, Wehrgang: 7, MondLinks: 8, MondRechts: 9 } as const;
const FERN = 1_000_000;

export const istNacht = (z: Zustand): boolean => z.uhr >= nachtbeginn(z);
/** Schritte seit Einbruch der Nacht, am Tag negativ. */
export const nachtzeit = (z: Zustand): number => z.uhr - nachtbeginn(z);
/** Der Morgen kündigt sich an: Gleich zerfallen die Geistermauern. */
export const graut = (z: Zustand): boolean => z.uhr >= zyklus(z) - TAG.kraeht;
export const daemmert = (z: Zustand): boolean => z.uhr >= abend(z) && z.uhr < nachtbeginn(z);

/** Wie viele Gefahren diese Nacht hat und wie viel Zeit jede bekommt. */
const spukraum = (z: Zustand): number => ((nachtlaenge(z) - TAG.kraeht - SPUKZEIT.erster) / (z.spuk >> 8 ? 3 : z.spuk >> 4 ? 2 : 1)) | 0;
export const spukdauer = (z: Zustand): number => Math.min(SPUKZEIT.laengstens, spukraum(z) - SPUKZEIT.luft);

/** Läuft diese Gefahr gerade? Dann die Schritte seit ihrem Beginn, sonst -1. */
export function spukzeit(z: Zustand, was: number): number {
  const n = nachtzeit(z) - SPUKZEIT.erster;
  if (n < 0 || !z.spuk) return -1;
  const raum = spukraum(z), nr = (n / raum) | 0, t = n % raum;
  return nr < 3 && ((z.spuk >> (nr * 4)) & 15) === was && t < spukdauer(z) ? t : -1;
}

/** Wo der Mondschein steht: Mitte, Rest, bis er weiterwandert, und wie hell er ist (0 bis 100). `y` ist die Höhe des Mauerstücks darin. */
export interface Strahl { x: number; y: number; hell: number; rest: number; fahrt: number }
const ORTE = [[[-3000, 5300], [-800, 4300], [-9300, 4700]], [[3000, 5300], [900, 6000], [9300, 4800]]] as const;
export function mondschein(z: Zustand, i: 0 | 1): Strahl | null {
  const n = nachtzeit(z);
  if (n < 0) return null;
  const t = n + (i ? 215 : 0), nr = ((t / MONDSCHEIN.dauer) | 0) + z.naechte, r = t % MONDSCHEIN.dauer, ort = ORTE[i][nr % 3]!;
  const ende = Math.min(MONDSCHEIN.dauer - r, nachtlaenge(z) - n), hell = Math.max(0, Math.min(100, ((Math.min(r, n) * 100) / MONDSCHEIN.wechsel) | 0, ((ende * 100) / MONDSCHEIN.wechsel) | 0));
  // Er wandert langsam, hin und her
  const s = r % 400, weg = (s < 200 ? s : 400 - s) * 4;
  return { x: ort[0] - 400 + weg, y: ort[1], hell, rest: ende, fahrt: s === 0 ? 0 : s <= 200 ? 4 : -4 };
}
export function imMondschein(z: Zustand, x: number): boolean {
  for (const i of [0, 1] as const) { const s = mondschein(z, i); if (s && s.hell >= 60 && Math.abs(x - s.x) <= MONDSCHEIN.halb) return true; }
  return false;
}

/** Höhe des Giftnebels, sonst null. */
export function giftstand(z: Zustand): number | null {
  const t = spukzeit(z, Spuk.Gift), weg = GIFT.hoch - GIFT.tief;
  if (t < 0) return null;
  const teil = Math.min(1000, ((t * 1000) / GIFT.steigt) | 0, (((spukdauer(z) - t) * 1000) / GIFT.sinkt) | 0);
  return GIFT.tief + ((weg * teil) / 1000 | 0);
}

/** Der wievielte Glockenschlag war zuletzt? 0 heißt noch keiner oder schon vorbei. */
export function schlagzahl(z: Zustand): number {
  const t = spukzeit(z, Spuk.Glocke);
  return t < 0 ? 0 : Math.min(GLOCKE.schlaege, (t / GLOCKE.takt | 0) + 1);
}

/** Wo gleich Geisterhände kommen, sind die Leuchtblumen schon erloschen. */
export function dunkel(z: Zustand, blume: number): boolean {
  const [x, , auf] = BLUMENORTE[blume]!;
  return z.handAuf === auf && Math.abs(z.handX - x) < HAENDE.halb + 1300 && spukzeit(z, Spuk.Haende) % HAENDE.takt < HAENDE.warnung + HAENDE.greift;
}

const geist = (links: number, rechts: number, oben: number, da: boolean, fahrt = 0): Plattform =>
  ({ links: da ? links : FERN, rechts: da ? rechts : FERN, oben, durchlaessig: true, weg: !da, geist: true, fahrt: { x: da ? fahrt : 0, y: 0 } });

/** Die Arena in diesem Schritt: hinter den festen Flächen (0 bis 4) die Geistermauern der Nacht. */
export function stelleBurg(arena: Arena, z: Zustand): Arena {
  const da = istNacht(z), stueck = (i: 0 | 1): Plattform => { const s = mondschein(z, i), x = s?.x ?? 0; return geist(x - 1050, x + 1050, s?.y ?? 5000, !!s && s.hell >= 60, s?.fahrt ?? 0); };
  return { ...arena, plattformen: [...arena.plattformen.slice(0, 5), geist(-1700, 1700, 0, da), geist(-11300, -8100, 2200, da), geist(8000, 11800, 2300, da), stueck(0), stueck(1)] };
}

/** Dreht die Uhr weiter. Meldet 1 Dämmerung, 2 Nacht, 3 der Hahn kräht, 0 Tag, sonst -1. */
export function dreheUhr(z: Zustand, kampf: boolean): number {
  if (!z.windAn) {
    const war = istNacht(z);
    if (war || z.uhr >= abend(z)) z.uhr = 0;
    else if (z.uhr < VORMITTAG) z.uhr++;
    return war ? 0 : -1;
  }
  if (!kampf) return -1;
  z.uhr++;
  if (z.uhr === abend(z)) {
    // Zwei Gefahren in der ersten Nacht, später bei mittlerer Härte und darüber drei. Zuerst kommt, was letzte Nacht gefehlt hat
    const alt = z.spuk, war = (s: number) => [0, 4, 8].some((q) => ((alt >> q) & 15) === s), topf = [...SPUK.filter((s) => !war(s)), ...SPUK.filter(war)];
    const dreh = (von: number, n: number, r: number) => { for (let i = 0; i < n; i++) { const j = i + ((r >>> (i * 3)) % (n - i)); [topf[von + i], topf[von + j]] = [topf[von + j]!, topf[von + i]!]; } };
    const neu = SPUK.filter((s) => !war(s)).length;
    dreh(0, neu, z.zufall >>> 6); dreh(neu, 4 - neu, z.zufall >>> 15);
    z.spuk = topf[0]! | (topf[1]! << 4) | (z.naechte > 0 && z.haerte >= Haerte.Mittel ? topf[2]! << 8 : 0);
    z.naechte++;
    return 1;
  }
  if (z.uhr === nachtbeginn(z)) return 2;
  if (z.uhr === zyklus(z) - TAG.kraeht) return 3;
  if (z.uhr < zyklus(z)) return -1;
  z.uhr = 0;
  return 0;
}
