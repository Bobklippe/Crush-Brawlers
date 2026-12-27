/**
 * Die Spielregeln. Reine Funktionen auf einem einfachen Zustand, nur ganze Zahlen,
 * kein Zugriff auf Bild, Uhr oder Browser. Gleiche Eingaben ergeben immer das gleiche Ergebnis.
 */
import type { Arena } from './arena';
import { Schlag, type Angriff } from './angriffe';
import { BODEN, EINGABE, ERSCHEINEN_DAUER, KAMPF, KANTE, type FigurWerte } from './werte';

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
const HOCH: Eingabe = { x: 0, y: 100, tasten: 0 };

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
  Angriff: 10,
  Getroffen: 11,
  Liegen: 12,
  /** Keine Leben mehr, nicht mehr im Bild. */
  Besiegt: 13,
  Sieg: 14,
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
  prozent: number;
  leben: number;
  /** Nummer des laufenden Angriffs, sonst -1. */
  angriff: number;
  angriffVorgemerkt: number;
  /** So lange ist die Angriffstaste schon gedrückt. */
  gehalten: number;
  /** 1, solange ein Wuchtschlag aufgeladen wird. */
  laedt: number;
  ladung: number;
  /** Wen der laufende Angriff schon getroffen hat, als Bits. */
  getroffen: number;
  /** Stillstand beim Treffer. */
  starre: number;
  betaeubt: number;
  taumelt: number;
  /** Restliche Einzelbilder unverwundbar. */
  schutz: number;
  /** 1: Balken voll, der nächste Treffer wirft hinaus. 2: fliegt gerade unaufhaltsam hinaus. */
  amEnde: number;
}

export const Phase = { Bereit: 0, Kampf: 1, Vorbei: 2 } as const;

export interface Zustand {
  schritt: number;
  zufall: number;
  phase: number;
  phaseZeit: number;
  /** Nummer des Siegers, sonst -1. */
  sieger: number;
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
  | { art: 'losgelassen'; wer: number }
  | { art: 'schlag'; wer: number; angriff: number }
  | { art: 'laden'; wer: number }
  | { art: 'treffer'; wer: number; von: number; x: number; y: number; schaden: number; wucht: number; angriff: number; stossX: number; stossY: number; /** Wirft sicher hinaus. */ raus: boolean }
  | { art: 'kampf'; wer: number }
  | { art: 'vorbei'; wer: number };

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
    prozent: 0,
    leben: KAMPF.leben,
    angriff: -1,
    angriffVorgemerkt: 0,
    gehalten: 0,
    laedt: 0,
    ladung: 0,
    getroffen: 0,
    starre: 0,
    betaeubt: 0,
    taumelt: 0,
    schutz: 0,
    amEnde: 0,
  };
}

export function neuesSpiel(arena: Arena, startwert: number, anzahl = 1): Zustand {
  return {
    schritt: 0,
    zufall: startwert | 0 || 1,
    // Allein ist es freies Üben ohne Vorlauf und ohne Leben zu verlieren.
    phase: anzahl > 1 ? Phase.Bereit : Phase.Kampf,
    phaseZeit: 0,
    sieger: -1,
    kaempfer: Array.from({ length: anzahl }, (_, i) => {
      const k = neuerKaempfer(arena);
      if (anzahl > 1) {
        k.blick = i % 2 ? -1 : 1;
        k.x = -k.blick * arena.abstandStart;
      }
      return k;
    }),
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
  nimm(z.phase); nimm(z.phaseZeit); nimm(z.sieger);
  for (const k of z.kaempfer) {
    nimm(k.x); nimm(k.y); nimm(k.vx); nimm(k.vy); nimm(k.blick); nimm(k.lage); nimm(k.zeit);
    nimm(k.boden); nimm(k.doppelsprungFrei); nimm(k.schnellfall); nimm(k.durchfallen); nimm(k.gnade);
    nimm(k.sprungVorgemerkt); nimm(k.seitUnten); nimm(k.landeDauer); nimm(k.letzteTasten);
    nimm(k.kante); nimm(k.kanteSperre); nimm(k.kanteBereit);
    nimm(k.prozent); nimm(k.leben); nimm(k.angriff); nimm(k.angriffVorgemerkt); nimm(k.gehalten); nimm(k.laedt); nimm(k.ladung);
    nimm(k.getroffen); nimm(k.starre); nimm(k.betaeubt); nimm(k.taumelt); nimm(k.schutz); nimm(k.amEnde);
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
  z.phaseZeit = Math.min(z.phaseZeit + 1, 1_000_000);
  if (z.phase === Phase.Bereit && z.phaseZeit >= KAMPF.bereitDauer) {
    z.phase = Phase.Kampf;
    z.phaseZeit = 0;
    ereignisse.push({ art: 'kampf', wer: -1 });
  }
  const frei = z.phase === Phase.Kampf;
  z.kaempfer.forEach((k, wer) => {
    const w = werte[wer] ?? werte[0];
    // Nach dem Ende zieht sich der Sieger von selbst an der Kante hoch
    const danach = z.phase === Phase.Vorbei && k.lage === Lage.Haengen ? HOCH : KEINE_EINGABE;
    if (w) bewege(k, wer, (frei && eingaben[wer]) || danach, arena, w, ereignisse, z.kaempfer);
  });
  if (z.kaempfer.length > 1) {
    draengle(z.kaempfer, arena);
    if (frei) {
      treffer(z.kaempfer, werte, arena, ereignisse);
      const uebrig = z.kaempfer.filter((k) => k.leben > 0);
      if (uebrig.length < 2) {
        z.phase = Phase.Vorbei;
        z.phaseZeit = 0;
        z.sieger = uebrig[0] ? z.kaempfer.indexOf(uebrig[0]) : -1;
        ereignisse.push({ art: 'vorbei', wer: z.sieger });
      }
    } else if (z.phase === Phase.Vorbei) {
      const s = z.kaempfer[z.sieger];
      // Wer im Moment des Sieges selbst abstürzt, kommt sofort zurück
      if (s && s.boden < 0 && s.kante < 0 && s.lage !== Lage.Erscheinen && s.y < -700) {
        Object.assign(s, neuerKaempfer(arena), { leben: s.leben, prozent: s.prozent, x: 0, y: 5600, boden: -1, lage: Lage.Erscheinen });
        ereignisse.push({ art: 'erscheinen', wer: z.sieger });
      }
      if (s && s.boden >= 0 && s.vx === 0 && s.lage === Lage.Stehen) wechsle(s, Lage.Sieg);
    }
  }
  return ereignisse;
}

/** Wer sich zu nah kommt, schiebt sich sanft auseinander. */
function draengle(alle: Kaempfer[], arena: Arena): void {
  for (let i = 0; i < alle.length; i++) {
    for (let j = i + 1; j < alle.length; j++) {
      const a = alle[i]!, b = alle[j]!;
      if (a.boden < 0 || a.boden !== b.boden || a.starre > 0 || b.starre > 0) continue;
      const d = b.x - a.x;
      const nah = KAMPF.abstand - Math.abs(d);
      if (nah <= 0) continue;
      const um = Math.min(40, (nah + 1) >> 1) * (d === 0 ? (i % 2 ? -1 : 1) : d > 0 ? 1 : -1);
      const p = arena.plattformen[a.boden]!;
      a.x = begrenze(a.x - um, p.links, p.rechts);
      b.x = begrenze(b.x + um, p.links, p.rechts);
    }
  }
}

/** Prüft alle Trefferflächen auf einmal, damit sich auch beide gleichzeitig treffen können. */
function treffer(alle: Kaempfer[], werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const liste: { von: number; auf: number; a: Angriff; schaden: number; richtung: number; angriff: number; x: number; y: number }[] = [];
  alle.forEach((k, von) => {
    if (k.lage !== Lage.Angriff || k.laedt > 0 || k.starre > 0) return;
    const a = (werte[von] ?? werte[0])?.angriffe[k.angriff];
    if (!a || k.zeit <= a.anlauf || k.zeit > a.anlauf + a.aktiv) return;
    const links = k.x + (k.blick > 0 ? a.kasten[0] : -a.kasten[1]);
    const rechts = k.x + (k.blick > 0 ? a.kasten[1] : -a.kasten[0]);
    const unten = k.y + a.kasten[2], oben = k.y + a.kasten[3];
    alle.forEach((o, auf) => {
      const bit = 1 << auf;
      if (auf === von || (k.getroffen & bit) || o.schutz > 0 || o.lage === Lage.Besiegt || o.lage === Lage.Erscheinen || o.lage === Lage.Liegen) return;
      const w = werte[auf] ?? werte[0];
      if (!w || o.x + w.halbeBreite < links || o.x - w.halbeBreite > rechts || o.y + w.hoehe < unten || o.y > oben) return;
      k.getroffen |= bit;
      const schaden = a.schaden + ((a.schaden * KAMPF.ladeBonus * k.ladung) / (100 * KAMPF.ladenHoechstens) | 0);
      const richtung = a.beidseitig ? (o.x === k.x ? k.blick : o.x > k.x ? 1 : -1) : k.blick;
      liste.push({
        von, auf, a, schaden, richtung, angriff: k.angriff,
        x: (Math.max(links, o.x - w.halbeBreite) + Math.min(rechts, o.x + w.halbeBreite)) >> 1,
        y: (Math.max(unten, o.y) + Math.min(oben, o.y + w.hoehe)) >> 1,
      });
    });
  });
  for (const t of liste) {
    const o = alle[t.auf]!, k = alle[t.von]!;
    const w = (werte[t.auf] ?? werte[0])!;
    const raus = o.amEnde > 0 || o.prozent >= w.rauswurfAb;
    o.prozent = Math.min(o.prozent + t.schaden, 999);
    const voll = t.a.basis + ((o.prozent * t.a.wachs) / 100 | 0) + ((t.a.basis * KAMPF.ladeBonus * k.ladung) / (200 * KAMPF.ladenHoechstens) | 0);
    const wucht = raus ? KAMPF.rauswurfTempo : Math.min((voll * 200 / (100 + w.gewicht)) | 0, KAMPF.wuchtHoechstens);
    const starre = raus ? KAMPF.starreHoechstens : Math.min(KAMPF.starreGrund + (t.schaden >> 1), KAMPF.starreHoechstens);
    k.starre = Math.max(k.starre, starre);
    o.starre = starre;
    o.kante = -1;
    o.angriff = -1;
    o.laedt = 0;
    o.ladung = 0;
    o.schnellfall = 0;
    o.durchfallen = 0;
    o.gnade = 0;
    o.sprungVorgemerkt = 0;
    o.angriffVorgemerkt = 0;
    o.doppelsprungFrei = 1;
    o.blick = -t.richtung * (t.a.stoss[0] < 0 ? -1 : 1);
    o.vx = (wucht * t.a.stoss[0] * t.richtung / 100) | 0;
    let vy = (wucht * t.a.stoss[1] / 100) | 0;
    if (o.boden >= 0) {
      if (vy < 0) vy = (-vy * 3 / 4) | 0;     // vom Boden prallt man nach oben ab
      if (wucht >= KAMPF.hebtAb) o.boden = -1;
      else vy = 0;
    }
    o.vy = vy;
    o.taumelt = wucht >= KAMPF.taumeltAb ? 1 : 0;
    o.betaeubt = Math.min(KAMPF.betaeubtGrund + ((wucht / KAMPF.betaeubtTeiler) | 0), KAMPF.betaeubtHoechstens);
    o.amEnde = raus ? 2 : o.prozent >= w.rauswurfAb ? 1 : 0;
    if (raus) freieBahn(o, arena);
    wechsle(o, Lage.Getroffen);
    ereignisse.push({ art: 'treffer', wer: t.auf, von: t.von, x: t.x, y: t.y, schaden: t.schaden, wucht, angriff: t.angriff, stossX: o.vx, stossY: o.vy, raus });
  }
}

/** Richtet den Flug hinaus so aus, dass kein Haus im Weg steht. */
function freieBahn(o: Kaempfer, arena: Arena): void {
  for (const p of arena.plattformen) {
    if (p.durchlaessig) continue;
    if (o.y >= p.oben) {
      if (o.x >= p.links && o.x <= p.rechts) o.vy = Math.abs(o.vy);
    } else o.vx = Math.abs(o.vx) * (o.x * 2 < p.links + p.rechts ? -1 : 1);
  }
}

/** Welcher Angriff passt zu Stick und Lage? */
function waehleAngriff(k: Kaempfer, x: number, y: number): number {
  if (y >= EINGABE.runterAb && Math.abs(y) >= Math.abs(x)) return k.boden >= 0 ? Schlag.Hoch : Schlag.LuftHoch;
  if (y <= -EINGABE.runterAb && Math.abs(y) >= Math.abs(x)) return k.boden >= 0 ? Schlag.Tief : Schlag.LuftTief;
  const vor = x * k.blick;
  if (k.boden < 0) return vor >= 40 ? Schlag.LuftVorn : vor <= -40 ? Schlag.LuftHinten : Schlag.LuftNeutral;
  if (Math.abs(x) < 40) return Schlag.Leicht;
  return k.lage === Lage.Rennen && Math.abs(k.vx) > 125 ? Schlag.Lauf : Schlag.Seite;
}

function schlage(k: Kaempfer, wer: number, nummer: number, ereignisse: Ereignis[]): void {
  k.angriff = nummer;
  k.angriffVorgemerkt = 0;
  k.getroffen = 0;
  k.laedt = 0;
  k.ladung = 0;
  k.schutz = 0;
  wechsle(k, Lage.Angriff);
  ereignisse.push({ art: 'schlag', wer, angriff: nummer });
}

/** Läuft in jedem Schritt eines Angriffs. Meldet, ob der Angriff noch andauert. */
function fuehreAngriff(k: Kaempfer, wer: number, tasten: number, w: FigurWerte, ereignisse: Ereignis[]): void {
  const a = w.angriffe[k.angriff];
  if (!a) {
    k.angriff = -1;
    wechsle(k, k.boden >= 0 ? Lage.Stehen : Lage.Luft);
    return;
  }
  if (k.laedt > 0) {
    k.zeit = 0;
    k.ladung++;
    if (!(tasten & Taste.Angriff) || k.ladung >= KAMPF.ladenHoechstens) {
      k.laedt = 0;
      ereignisse.push({ art: 'schlag', wer, angriff: k.angriff });
    }
    return;
  }
  // Weiter gehalten: Aus dem leichten Angriff wird ein Wuchtschlag
  if (k.boden >= 0 && k.gehalten >= KAMPF.haltenAb && k.angriff <= Schlag.Lauf && k.angriff !== Schlag.Nachschlag) {
    k.angriff = k.angriff === Schlag.Hoch ? Schlag.WuchtHoch : k.angriff === Schlag.Tief ? Schlag.WuchtTief : Schlag.WuchtSeite;
    k.getroffen = 0;
    k.laedt = 1;
    k.ladung = 0;
    k.zeit = 0;
    ereignisse.push({ art: 'laden', wer });
    return;
  }
  // Taste noch unten: kurz ausgeholt warten, ob es ein Wuchtschlag wird. Sonst träfe vorher der leichte Schlag.
  if (k.boden >= 0 && k.gehalten > 0 && k.gehalten < KAMPF.haltenAb && k.zeit >= a.anlauf && k.zeit <= a.anlauf + 1
    && k.angriff <= Schlag.Lauf && k.angriff !== Schlag.Nachschlag && k.getroffen === 0) k.zeit = a.anlauf;
  if (k.angriff === Schlag.Leicht && k.zeit > a.anlauf + a.aktiv && k.angriffVorgemerkt > 0) {
    schlage(k, wer, Schlag.Nachschlag, ereignisse);
    return;
  }
  if (k.boden >= 0 && a.schub && k.zeit === a.anlauf) k.vx += k.blick * a.schub;
  if (k.zeit > a.anlauf + a.aktiv + a.ende) {
    k.angriff = -1;
    k.ladung = 0;
    wechsle(k, k.boden >= 0 ? Lage.Stehen : Lage.Luft);
  }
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
  if (neu & Taste.Angriff) k.angriffVorgemerkt = (tasten & Taste.Touch ? EINGABE.vormerkenHandy : EINGABE.vormerkenPc) + 1;
  k.gehalten = tasten & Taste.Angriff ? Math.min(k.gehalten + 1, 1000) : 0;
  const unten = y <= -EINGABE.runterAb;
  // Antippen: Der Stick war eben noch neutral und ist jetzt ganz unten.
  const tippRunter = unten && k.seitUnten >= 0 && k.seitUnten <= EINGABE.tippFenster;
  if (y > -EINGABE.tot) k.seitUnten = 0;
  else if (unten && tippRunter) k.seitUnten = -1;
  else if (k.seitUnten >= 0) k.seitUnten = Math.min(k.seitUnten + 1, 60);

  if (k.lage === Lage.Besiegt) return;
  // Stillstand beim Treffer: Nur die Eingaben werden weiter gemerkt.
  if (k.starre > 0) {
    k.starre--;
    return;
  }
  k.zeit = Math.min(k.zeit + 1, 1_000_000);
  if (k.schutz > 0) k.schutz--;

  if (k.lage === Lage.Erscheinen) {
    k.vx = 0;
    k.vy = 0;
    if (k.zeit < ERSCHEINEN_DAUER) return;
    k.boden = -1;
    if (alle.length > 1) k.schutz = KAMPF.schutzNachErscheinen;
    wechsle(k, Lage.Luft);
  }

  if (k.lage === Lage.Haengen || k.lage === Lage.Hochziehen) {
    anDerKante(k, wer, x, y, arena, w, ereignisse);
    if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;
    if (k.angriffVorgemerkt > 0) k.angriffVorgemerkt--;
    return;
  }
  if (k.kanteSperre > 0) k.kanteSperre--;

  const bereit = k.boden >= 0
    ? k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen || k.lage === Lage.Wenden || (k.lage === Lage.Landen && k.zeit >= k.landeDauer)
    : k.lage === Lage.Luft;
  if (bereit && k.angriffVorgemerkt > 0) {
    if (k.boden >= 0 && Math.abs(x) >= 40 && k.lage !== Lage.Rennen) k.blick = x > 0 ? 1 : -1;
    schlage(k, wer, waehleAngriff(k, x, y), ereignisse);
  }

  if (k.lage === Lage.Angriff) {
    const a = k.angriff;
    fuehreAngriff(k, wer, tasten, w, ereignisse);
    if (k.boden >= 0) k.vx = naehere(k.vx, 0, a === Schlag.Lauf ? 4 : BODEN.bremse);
    else fliege(k, wer, x, tippRunter, w, ereignisse);
  } else if (k.lage === Lage.Getroffen && k.amEnde === 2) {
    // Fliegt geradeaus hinaus: kein Lenken, keine Schwerkraft, keine Landung
    k.betaeubt = 2;
  } else if (k.lage === Lage.Getroffen) {
    if (--k.betaeubt <= 0) {
      k.betaeubt = 0;
      k.taumelt = 0;
      wechsle(k, k.boden >= 0 ? Lage.Stehen : Lage.Luft);
    }
    if (k.boden >= 0) k.vx = naehere(k.vx, 0, 7);
    else {
      // Mit dem Stick verbiegt man seine Flugbahn. Die Bremse darf das Lenken nicht aufheben.
      const lenkt = x !== 0 && k.vx * x >= 0 && Math.abs(k.vx) < KAMPF.lenkTempo;
      k.vx = (lenkt ? k.vx : naehere(k.vx, 0, KAMPF.flugBremse)) + ((x * KAMPF.lenken) / 100 | 0);
      k.vy = Math.max(k.vy - w.schwerkraft, -w.fallTempo);
    }
  } else if (k.lage === Lage.Liegen) {
    k.vx = naehere(k.vx, 0, 6);
    if (k.zeit >= KAMPF.liegen) {
      k.schutz = KAMPF.schutzNachLiegen;
      wechsle(k, Lage.Stehen);
    }
  } else if (k.lage === Lage.Sieg) {
    k.vx = 0;
  } else if (k.boden >= 0) bodenSteuerung(k, wer, x, tippRunter, tasten, arena, w, ereignisse);
  else luftSteuerung(k, wer, x, tippRunter, w, ereignisse);
  if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;
  if (k.angriffVorgemerkt > 0) k.angriffVorgemerkt--;

  if (k.lage === Lage.Getroffen && k.amEnde === 2) {
    k.x += k.vx;
    k.y += k.vy;
  } else verschiebe(k, wer, unten && k.lage !== Lage.Getroffen, arena, w, ereignisse);
  greife(k, wer, x, unten, arena, ereignisse, alle);

  const g = arena.grenze;
  if (k.x < g.links || k.x > g.rechts || k.y < g.unten || k.y > g.oben) {
    ereignisse.push({ art: 'hinaus', wer, x: k.x, y: k.y });
    const tastenDavor = k.letzteTasten;
    const mehrere = alle.length > 1;
    const leben = mehrere ? k.leben - 1 : k.leben;
    Object.assign(k, neuerKaempfer(arena), {
      leben,
      x: mehrere ? (wer % 2 ? 1500 : -1500) : 0,
      blick: mehrere && wer % 2 ? -1 : 1,
      y: 5600,
      boden: -1,
      lage: Lage.Erscheinen,
      letzteTasten: tastenDavor,
    });
    if (leben <= 0) {
      k.lage = Lage.Besiegt;
      return;
    }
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
    if (!p) continue;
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
      k.schutz = Math.max(k.schutz, KAMPF.schutzAnKante);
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
      if (richtung !== 0) k.vx = begrenze(k.vx + richtung * ((w.luftTempo * 22 / 100) | 0), -w.luftTempo, w.luftTempo);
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

  fliege(k, wer, x, tippRunter, w, ereignisse);
}

/** Schwerkraft und Lenken in der Luft, auch während eines Luftangriffs. */
function fliege(
  k: Kaempfer, wer: number, x: number, tippRunter: boolean, w: FigurWerte, ereignisse: Ereignis[],
): void {
  if (tippRunter && k.vy < 40 && k.schnellfall === 0) {
    k.schnellfall = 1;
    ereignisse.push({ art: 'schnellfall', wer });
  }

  if (x !== 0) {
    const gegen = k.vx * x < 0 ? 100 + w.luftWende : 100;
    k.vx = naehere(k.vx, ((w.luftTempo * x) / 100) | 0, ((w.luftBeschleunigung * gegen) / 100) | 0);
  } else k.vx = naehere(k.vx, 0, w.luftBremse);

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
    // Beim Zuschlagen und Liegen rutscht man nicht über die Kante.
    if (p && (k.lage === Lage.Angriff || k.lage === Lage.Liegen)) {
      k.x = begrenze(k.x, p.links, p.rechts);
      k.vx = 0;
      return;
    }
    k.boden = -1;
    k.vy = 0;
    if (k.lage === Lage.Getroffen) return;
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
      if (k.lage === Lage.Angriff) k.landeDauer = w.angriffe[k.angriff]?.landung ?? 8;
      const gestuerzt = k.lage === Lage.Getroffen && k.taumelt > 0;
      k.angriff = -1;
      k.ladung = 0;
      k.laedt = 0;
      k.betaeubt = 0;
      k.taumelt = 0;
      wechsle(k, gestuerzt ? Lage.Liegen : Lage.Landen);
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
