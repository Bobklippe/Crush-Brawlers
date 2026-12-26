/**
 * Die Spielregeln. Reine Funktionen auf einem einfachen Zustand, nur ganze Zahlen,
 * kein Zugriff auf Bild, Uhr oder Browser. Gleiche Eingaben ergeben immer das gleiche Ergebnis.
 */
import type { Arena } from './arena';
import { BODEN, EINGABE, ERSCHEINEN_DAUER, KANTE, type FigurWerte } from './werte';

export const Taste = {
  Springen: 1,
  Angriff: 2,
  Spezial: 4,
  Schild: 8,
  /** Kein Knopf: sagt den Regeln, dass am Touchscreen gespielt wird (längeres Vormerken). */
  Touch: 16,
} as const;

/** Stick in ganzen Hundertsteln, -100 bis 100. */
export interface Eingabe {
  x: number;
  y: number;
  tasten: number;
}

export const KEINE_EINGABE: Eingabe = { x: 0, y: 0, tasten: 0 };

export const Lage = {
  Stehen: 0,
  Gehen: 1,
  Rennen: 2,
  Wenden: 3,
  Absprung: 4,
  Luft: 5,
  Landen: 6,
  Erscheinen: 7,
  Haengen: 8,
  Hochziehen: 9,
} as const;
export type LageWert = (typeof Lage)[keyof typeof Lage];

export interface Kaempfer {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** 1 schaut nach rechts, -1 nach links. */
  blick: number;
  lage: LageWert;
  /** Einzelbilder in der aktuellen Lage. */
  zeit: number;
  /** Nummer der Plattform unter den Füßen, sonst -1. */
  boden: number;
  doppelsprungFrei: number;
  schnellfall: number;
  /** Restliche Einzelbilder, in denen Plattformen durchlässig sind. */
  durchfallen: number;
  gnade: number;
  sprungVorgemerkt: number;
  /** Einzelbilder, seit der Stick zuletzt nicht unten war. */
  seitUnten: number;
  landeDauer: number;
  letzteTasten: number;
  /** Gegriffene Ecke: Nummer der Plattform mal 2, plus 1 für die rechte Seite. Sonst -1. */
  kante: number;
  /** Restliche Einzelbilder, in denen nicht zugegriffen werden kann. */
  kanteSperre: number;
  /** 1, sobald der Stick beim Hängen einmal losgelassen wurde. */
  kanteBereit: number;
}

export interface Zustand {
  schritt: number;
  zufall: number;
  kaempfer: Kaempfer[];
}

export type Ereignis =
  | { art: 'sprung'; wer: number }
  | { art: 'doppelsprung'; wer: number }
  | { art: 'landung'; wer: number; hart: boolean; tempo: number }
  | { art: 'wende'; wer: number }
  | { art: 'antritt'; wer: number }
  | { art: 'durchfall'; wer: number }
  | { art: 'schnellfall'; wer: number }
  | { art: 'hinaus'; wer: number; x: number; y: number }
  | { art: 'erscheinen'; wer: number }
  | { art: 'kante'; wer: number; x: number; y: number }
  | { art: 'hochziehen'; wer: number }
  | { art: 'losgelassen'; wer: number };

export function neuerKaempfer(arena: Arena): Kaempfer {
  return {
    x: arena.start.x,
    y: arena.start.y,
    vx: 0,
    vy: 0,
    blick: 1,
    lage: Lage.Stehen,
    zeit: 0,
    boden: 0,
    doppelsprungFrei: 1,
    schnellfall: 0,
    durchfallen: 0,
    gnade: 0,
    sprungVorgemerkt: 0,
    seitUnten: 0,
    landeDauer: 0,
    letzteTasten: 0,
    kante: -1,
    kanteSperre: 0,
    kanteBereit: 0,
  };
}

export function neuesSpiel(arena: Arena, startwert: number, anzahl = 1): Zustand {
  return {
    schritt: 0,
    zufall: startwert | 0 || 1,
    kaempfer: Array.from({ length: anzahl }, () => neuerKaempfer(arena)),
  };
}

export function kopiere(z: Zustand): Zustand {
  return { ...z, kaempfer: z.kaempfer.map((k) => ({ ...k })) };
}

/** Prüfsumme über den ganzen Zustand, zum Vergleichen zweier Geräte. */
export function pruefsumme(z: Zustand): number {
  let h = 0x811c9dc5 | 0;
  const nimm = (n: number) => {
    h = Math.imul(h ^ n, 0x01000193);
    h ^= h >>> 15;
  };
  nimm(z.schritt);
  nimm(z.zufall);
  for (const k of z.kaempfer) {
    nimm(k.x); nimm(k.y); nimm(k.vx); nimm(k.vy); nimm(k.blick); nimm(k.lage); nimm(k.zeit);
    nimm(k.boden); nimm(k.doppelsprungFrei); nimm(k.schnellfall); nimm(k.durchfallen); nimm(k.gnade);
    nimm(k.sprungVorgemerkt); nimm(k.seitUnten); nimm(k.landeDauer); nimm(k.letzteTasten);
    nimm(k.kante); nimm(k.kanteSperre); nimm(k.kanteBereit);
  }
  return h >>> 0;
}

/** Xorshift: fester Startwert, immer dieselbe Folge. */
function naechsterZufall(n: number): number {
  n ^= n << 13;
  n ^= n >>> 17;
  n ^= n << 5;
  return n | 0;
}

function naehere(wert: number, ziel: number, um: number): number {
  return wert < ziel ? Math.min(wert + um, ziel) : Math.max(wert - um, ziel);
}

function begrenze(n: number, a: number, b: number): number {
  return n < a ? a : n > b ? b : n;
}

function wechsle(k: Kaempfer, lage: LageWert): void {
  k.lage = lage;
  k.zeit = 0;
}

function springe(k: Kaempfer, kraft: number): void {
  k.vy = kraft;
  k.boden = -1;
  k.gnade = 0;
  k.schnellfall = 0;
  k.sprungVorgemerkt = 0;
  wechsle(k, Lage.Luft);
}

/** Rechnet genau einen Schritt weiter. Verändert `z` und meldet, was passiert ist. */
export function rechneSchritt(
  z: Zustand,
  eingaben: readonly Eingabe[],
  arena: Arena,
  werte: readonly FigurWerte[],
): Ereignis[] {
  const ereignisse: Ereignis[] = [];
  z.schritt = (z.schritt + 1) | 0;
  z.zufall = naechsterZufall(z.zufall);
  z.kaempfer.forEach((k, wer) => {
    const w = werte[wer] ?? werte[0];
    if (w) bewege(k, wer, eingaben[wer] ?? KEINE_EINGABE, arena, w, ereignisse, z.kaempfer);
  });
  return ereignisse;
}

function bewege(
  k: Kaempfer,
  wer: number,
  roh: Eingabe,
  arena: Arena,
  w: FigurWerte,
  ereignisse: Ereignis[],
  alle: readonly Kaempfer[],
): void {
  // Eingaben von außen nie ungeprüft übernehmen: immer ganz und begrenzt.
  let x = begrenze(roh.x | 0, -100, 100);
  const y = begrenze(roh.y | 0, -100, 100);
  if (x > -EINGABE.tot && x < EINGABE.tot) x = 0;
  const tasten = roh.tasten | 0;
  const neu = tasten & ~k.letzteTasten;
  k.letzteTasten = tasten;

  if (neu & Taste.Springen) {
    k.sprungVorgemerkt = (tasten & Taste.Touch ? EINGABE.vormerkenHandy : EINGABE.vormerkenPc) + 1;
  }
  const unten = y <= -EINGABE.runterAb;
  // Antippen: Der Stick war eben noch neutral und ist jetzt ganz unten.
  const tippRunter = unten && k.seitUnten >= 0 && k.seitUnten <= EINGABE.tippFenster;
  if (y > -EINGABE.tot) k.seitUnten = 0;
  else if (unten && tippRunter) k.seitUnten = -1;
  else if (k.seitUnten >= 0) k.seitUnten = Math.min(k.seitUnten + 1, 60);

  k.zeit = Math.min(k.zeit + 1, 1_000_000);

  if (k.lage === Lage.Erscheinen) {
    k.vx = 0;
    k.vy = 0;
    if (k.zeit < ERSCHEINEN_DAUER) return;
    k.boden = -1;
    wechsle(k, Lage.Luft);
  }

  if (k.lage === Lage.Haengen || k.lage === Lage.Hochziehen) {
    anDerKante(k, wer, x, y, arena, w, ereignisse);
    if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;
    return;
  }
  if (k.kanteSperre > 0) k.kanteSperre--;

  const amBoden = k.boden >= 0;
  if (amBoden) bodenSteuerung(k, wer, x, tippRunter, tasten, arena, w, ereignisse);
  else luftSteuerung(k, wer, x, tippRunter, w, ereignisse);
  if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;

  verschiebe(k, wer, unten, arena, w, ereignisse);
  greife(k, wer, x, unten, arena, ereignisse, alle);

  const g = arena.grenze;
  if (k.x < g.links || k.x > g.rechts || k.y < g.unten || k.y > g.oben) {
    ereignisse.push({ art: 'hinaus', wer, x: k.x, y: k.y });
    const tastenDavor = k.letzteTasten;
    Object.assign(k, neuerKaempfer(arena), {
      x: 0,
      y: 5600,
      boden: -1,
      lage: Lage.Erscheinen,
      letzteTasten: tastenDavor,
    });
    ereignisse.push({ art: 'erscheinen', wer });
  }
}

/** Sucht eine freie Ecke in Reichweite der Hände. */
function greife(
  k: Kaempfer, wer: number, x: number, unten: boolean, arena: Arena, ereignisse: Ereignis[], alle: readonly Kaempfer[],
): void {
  if (k.lage !== Lage.Luft || k.boden >= 0 || k.kanteSperre > 0 || unten || k.vy > KANTE.steigtHoechstens) return;
  for (let i = 0; i < arena.plattformen.length; i++) {
    const p = arena.plattformen[i];
    if (!p?.greifbar) continue;
    const tief = p.oben - k.y;
    if (tief < KANTE.griffOben || tief > KANTE.griffUnten) continue;
    for (let seite = 0; seite < 2; seite++) {
      const ecke = seite === 1 ? p.rechts : p.links;
      const zurFlaeche = seite === 1 ? -1 : 1;
      const weg = (ecke - k.x) * zurFlaeche;
      if (weg < 0 || weg > KANTE.griffWeite) continue;
      // Hingewandt oder hingelenkt, aber nie, wer bewusst weg will.
      if (x * zurFlaeche < 0 || (k.blick !== zurFlaeche && x === 0)) continue;
      const kante = i * 2 + seite;
      if (alle.some((a) => a !== k && a.kante === kante)) continue;
      k.kante = kante;
      k.kanteBereit = 0;
      k.x = ecke - zurFlaeche * KANTE.abstand;
      k.y = p.oben - KANTE.tiefe;
      k.vx = 0;
      k.vy = 0;
      k.blick = zurFlaeche;
      k.doppelsprungFrei = 1;
      k.schnellfall = 0;
      k.durchfallen = 0;
      k.gnade = 0;
      wechsle(k, Lage.Haengen);
      ereignisse.push({ art: 'kante', wer, x: ecke, y: p.oben });
      return;
    }
  }
}

function lasseLos(k: Kaempfer): void {
  k.kante = -1;
  k.kanteSperre = KANTE.sperre;
  wechsle(k, Lage.Luft);
}

function anDerKante(
  k: Kaempfer, wer: number, x: number, y: number, arena: Arena, w: FigurWerte, ereignisse: Ereignis[],
): void {
  const p = arena.plattformen[k.kante >> 1];
  if (!p) {
    lasseLos(k);
    return;
  }
  const ecke = k.kante & 1 ? p.rechts : p.links;
  if (k.lage === Lage.Hochziehen) {
    // Erst gerade hoch, dann über die Ecke. Die Bewegung in Blender folgt genau diesem Weg.
    const n = KANTE.ziehDauer;
    const t = Math.min(k.zeit, n);
    const auf = Math.min(t * 3, n * 2);
    const rein = Math.max(0, t * 5 - n * 2);
    k.y = p.oben - KANTE.tiefe + ((KANTE.tiefe * auf * (n * 4 - auf)) / (n * n * 4) | 0);
    k.x = ecke + k.blick * (((KANTE.standInnen + KANTE.abstand) * rein) / (n * 3) | 0) - k.blick * KANTE.abstand;
    if (t < n) return;
    k.boden = k.kante >> 1;
    k.kante = -1;
    k.x = ecke + k.blick * KANTE.standInnen;
    k.y = p.oben;
    wechsle(k, Lage.Stehen);
    return;
  }
  const hin = x * k.blick;
  if (hin < EINGABE.rennenAb && y < EINGABE.runterAb && y > -EINGABE.tot) k.kanteBereit = 1;
  if (k.zeit < KANTE.mindestens) return;
  if (k.sprungVorgemerkt > 0) {
    k.kante = -1;
    k.kanteSperre = KANTE.sperre;
    springe(k, w.sprungKraft);
    ereignisse.push({ art: 'sprung', wer });
    return;
  }
  const bereit = k.kanteBereit > 0 || k.zeit >= KANTE.gehaltenAb;
  if (bereit && (y >= EINGABE.runterAb || hin >= EINGABE.rennenAb)) {
    wechsle(k, Lage.Hochziehen);
    ereignisse.push({ art: 'hochziehen', wer });
    return;
  }
  if (y <= -EINGABE.runterAb || hin <= -EINGABE.rennenAb || k.zeit >= KANTE.hoechstens) {
    lasseLos(k);
    ereignisse.push({ art: 'losgelassen', wer });
  }
}

function bodenSteuerung(
  k: Kaempfer, wer: number, x: number, tippRunter: boolean, tasten: number,
  arena: Arena, w: FigurWerte, ereignisse: Ereignis[],
): void {
  k.doppelsprungFrei = 1;
  k.gnade = EINGABE.kantenGnade;
  const richtung = x > 0 ? 1 : x < 0 ? -1 : 0;
  const rennen = x >= EINGABE.rennenAb || x <= -EINGABE.rennenAb;
  const renntempo = ((BODEN.renntempo * w.lauftempo) / 100) | 0;

  if (k.lage === Lage.Absprung) {
    if (k.zeit >= w.absprungDauer) {
      // Wer die Taste schon losgelassen hat, springt klein.
      springe(k, tasten & Taste.Springen ? w.sprungKraft : w.kleinerSprungKraft);
      k.vx = begrenze(k.vx, -w.luftTempo, w.luftTempo);
      if (richtung !== 0) k.vx = begrenze(k.vx + richtung * 28, -w.luftTempo, w.luftTempo);
      ereignisse.push({ art: 'sprung', wer });
    }
    return;
  }

  if (tippRunter && arena.plattformen[k.boden]?.durchlaessig) {
    k.boden = -1;
    k.durchfallen = 12;
    k.gnade = 0;
    k.vy = -60;
    wechsle(k, Lage.Luft);
    ereignisse.push({ art: 'durchfall', wer });
    return;
  }

  if (k.lage === Lage.Landen && k.zeit < k.landeDauer) {
    k.vx = naehere(k.vx, 0, BODEN.bremse >> 1);
    return;
  }

  if (k.sprungVorgemerkt > 0) {
    k.sprungVorgemerkt = 0;
    if (richtung !== 0) k.blick = richtung;
    wechsle(k, Lage.Absprung);
    return;
  }

  if (k.lage === Lage.Wenden) {
    k.vx = naehere(k.vx, 0, BODEN.wendeBremse);
    if (k.zeit < BODEN.wendeDauer) return;
    wechsle(k, Lage.Stehen);
  }

  if (richtung === 0) {
    k.vx = naehere(k.vx, 0, BODEN.bremse);
    if (k.lage !== Lage.Stehen) wechsle(k, Lage.Stehen);
    return;
  }

  const schnellGegen = k.vx * richtung < -70;
  if (rennen && schnellGegen) {
    k.blick = richtung;
    wechsle(k, Lage.Wenden);
    ereignisse.push({ art: 'wende', wer });
    return;
  }
  k.blick = richtung;

  if (rennen) {
    if (k.lage !== Lage.Rennen) {
      if (k.vx * richtung < BODEN.antritt) {
        k.vx = richtung * BODEN.antritt;
        ereignisse.push({ art: 'antritt', wer });
      }
      wechsle(k, Lage.Rennen);
    }
    k.vx = naehere(k.vx, richtung * renntempo, BODEN.beschleunigung);
  } else {
    if (k.lage !== Lage.Gehen) wechsle(k, Lage.Gehen);
    const staerke = begrenze(x * richtung, 0, EINGABE.rennenAb);
    const ziel = (BODEN.gehtempo * w.lauftempo * staerke / (100 * EINGABE.rennenAb)) | 0;
    k.vx = naehere(k.vx, richtung * ziel, BODEN.beschleunigung);
  }
}

function luftSteuerung(
  k: Kaempfer, wer: number, x: number, tippRunter: boolean, w: FigurWerte, ereignisse: Ereignis[],
): void {
  if (k.gnade > 0) k.gnade--;
  if (k.durchfallen > 0) k.durchfallen--;

  if (k.sprungVorgemerkt > 0) {
    if (k.gnade > 0) {
      springe(k, w.sprungKraft);
      ereignisse.push({ art: 'sprung', wer });
    } else if (k.doppelsprungFrei > 0) {
      k.doppelsprungFrei = 0;
      springe(k, w.doppelsprungKraft);
      // Der Doppelsprung darf die Richtung sofort ändern.
      k.vx = x !== 0 ? ((w.luftTempo * x) / 100) | 0 : (k.vx / 2) | 0;
      if (x !== 0) k.blick = x > 0 ? 1 : -1;
      ereignisse.push({ art: 'doppelsprung', wer });
    }
  }

  if (tippRunter && k.vy < 40 && k.schnellfall === 0) {
    k.schnellfall = 1;
    ereignisse.push({ art: 'schnellfall', wer });
  }

  if (x !== 0) k.vx = naehere(k.vx, ((w.luftTempo * x) / 100) | 0, w.luftBeschleunigung);
  else k.vx = naehere(k.vx, 0, w.luftBremse);

  k.vy = k.schnellfall ? -w.schnellfallTempo : Math.max(k.vy - w.schwerkraft, -w.fallTempo);
}

function verschiebe(
  k: Kaempfer, wer: number, untenGehalten: boolean, arena: Arena, w: FigurWerte, ereignisse: Ereignis[],
): void {
  const altX = k.x;
  const altY = k.y;
  k.x += k.vx;

  if (k.boden >= 0) {
    const p = arena.plattformen[k.boden];
    if (p && k.x >= p.links && k.x <= p.rechts) return;
    k.boden = -1;
    k.vy = 0;
    // Wer mitten im Absprung über die Kante rutscht, springt trotzdem.
    if (k.lage === Lage.Absprung) k.sprungVorgemerkt = 2;
    wechsle(k, Lage.Luft);
  }

  k.y += k.vy;

  for (let i = 0; i < arena.plattformen.length; i++) {
    const p = arena.plattformen[i];
    if (!p) continue;
    const drueber = k.x >= p.links && k.x <= p.rechts;
    if (p.durchlaessig && (untenGehalten || k.durchfallen > 0)) continue;
    if (k.vy <= 0 && drueber && altY >= p.oben && k.y <= p.oben) {
      const tempo = -k.vy;
      const hart = tempo >= BODEN.hartAb;
      k.y = p.oben;
      k.vy = 0;
      k.boden = i;
      k.schnellfall = 0;
      k.durchfallen = 0;
      k.landeDauer = hart ? BODEN.harteLandeDauer : BODEN.landeDauer;
      wechsle(k, Lage.Landen);
      ereignisse.push({ art: 'landung', wer, hart, tempo });
      return;
    }
    // Die Hauptfläche ist ein Haus: Seitlich prallt man an der Mauer ab.
    if (!p.durchlaessig && k.y < p.oben) {
      const links = p.links - w.halbeBreite;
      const rechts = p.rechts + w.halbeBreite;
      if (k.x > links && k.x < rechts) {
        k.x = altX * 2 < p.links + p.rechts ? links : rechts;
        k.vx = 0;
      }
    }
  }
}
