/**
 * Die Spielregeln. Reine Funktionen auf einem einfachen Zustand, nur ganze Zahlen,
 * kein Zugriff auf Bild, Uhr oder Browser. Gleiche Eingaben ergeben immer das gleiche Ergebnis.
 */
import type { Arena, Plattform } from './arena';
import { ARENEN, hoeheBei, hofplatz, mondplatz, zerteilt } from './arena';
import { Schlag, type Angriff, type Spezial, type Sturz } from './angriffe';
import { HEBEN, halteort } from './heben';
import { bewegeGeschosse, lawine, ritte, wirf } from './geschosse';
import { FLUT, gezeiten, rettung, SCHEIBE, stelle, wasserstand } from './leuchtturm';
import { BESESSEN, BLUMEN, BLUMENORTE, dreheUhr, dunkel, GIFT, giftstand, GLOCKE, HAENDE, imMondschein, istNacht, MONDSCHEIN, nachtlaenge, nachtzeit, ROSEN, SPIEGEL, Spuk, spukdauer, spukzeit, TAG, Teil as Burgteil } from './burg';
import { angriffsdauer, GREIFER, krallenort, pauseVon, stehtFest, tagReicht, traegtVon } from './greifer';
import { lang, ruhe } from './gefahr';
import { ABLAUF, imSchatten, flugrichtung, JAEGER, JAEGER_STOSS, jaeger, neigung, ROLLEN, schalte, SONNE, sonnenstand, Teil, teilVon } from './traeger';
import { ABSTURZ_STOSS, BROCKEN, BROCKEN_STOSS, schwebezeit, SCHWEBEN, schwerelos, treibe, ueberGrund } from './traummond';
import { AUFPRALL_DAUER, AUSWEICHEN, BLITZ, BODEN, UMDREHEN, EINGABE, ERSCHEINEN_DAUER, GRIFF, KAMPF, KANTE, KONTER, MOND, SCHILD, STURZ_ENDE, SUPER, TAUCHEN, TROST, WIND, type FigurWerte } from './werte';

export const Taste = {
  Springen: 1,
  Angriff: 2,
  Spezial: 4,
  Schild: 8,
  /** Kein Knopf: sagt den Regeln, dass am Touchscreen gespielt wird (längeres Vormerken). */
  Touch: 16,
  /** Auch kein Knopf: Wer online geht, scheidet mit diesem Schritt aus. So bleibt es auf allen Geräten gleich. */
  Aufgabe: 32,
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
  Schild: 15,
  /** Schild geht herunter. Am Anfang davon gelingt der perfekte Block. */
  Senken: 16,
  /** Schild zerbrochen. */
  Benommen: 17,
  Ausweichen: 18,
  Rolle: 19,
  LuftAusweichen: 20,
  Greifen: 21,
  Halten: 22,
  Gehalten: 23,
  Werfen: 24,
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
  /** Schritt, in dem das letzte Leben weg war, sonst 0. Daraus folgt der Platz am Ende. */
  ausSeit: number;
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
  /** Restliche Schildkraft. */
  schild: number;
  schildVorgemerkt: number;
  /** 1, sobald der Stick beim Blocken einmal losgelassen wurde. */
  stickFrei: number;
  /** Ausweichen: Richtung der Rolle (1, -1) oder 1 für gezielt in der Luft. */
  weichtAus: number;
  luftAusweichenFrei: number;
  /** Wie oft zuletzt ausgewichen wurde und wie lange das noch zählt. */
  muede: number;
  muedeZeit: number;
  /** Wen man festhält oder wer einen festhält, sonst -1. */
  partner: number;
  halteRest: number;
  /** Wie weit der Greifende den anderen schon hochgehoben hat, siehe heben.ts. */
  gehoben: number;
  stossPause: number;
  griffSperre: number;
  letzteRichtung: number;
  kantenGriffe: number;
  /** Treffer am Stück, ohne sich wehren zu können. */
  serie: number;
  /** Wie sehr sich diese Schlagfolge schon abgenutzt hat, siehe `KAMPF.ketteFrei`, und welcher Schlag zuletzt traf. */
  kette: number;
  kettenSchlag: number;
  /** So lange muss man noch frei sein, bis die Schlagfolge vergessen ist. */
  kettenZeit: number;
  /** 1: Dieser Flug lässt sich nicht verbiegen, siehe `kombosImmer`. */
  gebannt: number;
  spezialVorgemerkt: number;
  /** Wohin der Stick beim letzten Druck auf Angriff oder Spezial zeigte. */
  merkX: number;
  merkY: number;
  /** 1, solange der Spezialangriff zur Seite in der Luft noch frei ist. */
  seiteFrei: number;
  /** 1 nach dem Spezial nach oben: Bis zur Landung oder Kante geht nur noch lenken. */
  hilflos: number;
  /** Superleiste, voll bei `SUPER.voll`. */
  super: number;
  superVorgemerkt: number;
  /** Mondritt: Rolltempo, Größe des Mondes in Prozent (0 heißt keiner) und wie lange er noch hält. */
  zielX: number;
  zielGross: number;
  zielRest: number;
  /** Restliche Einzelbilder unter dem Dach, dort trifft einen nichts. */
  versteckt: number;
  /** So lange heilt der Schlummermond noch nicht wieder. */
  trost: number;
  /** Traummond: Höhe, aus der die Schwerkraft gerade herunterreißt, sonst 0. */
  gerissen: number;
  /** Hundertstel Schaden, die beim Umrechnen nach Modus übrig bleiben und beim nächsten Treffer zählen. */
  restSchaden: number;
  /** Trägerschiff: so lange steht er schon ungeschützt in der Sonne. */
  hitze: number;
  /** Beepbob: verbrauchte Flugenergie in Schritten, und 1, solange die Düsen gerade brennen. */
  flugWeg: number;
  fliegt: number;
  /** Über 0, solange die Konterhaltung einen Schlag abfängt. */
  wartet: number;
  /** Burgruine: so lange halten ihn Geisterhände noch fest, und wie lange er schon im Giftnebel steht. */
  fessel: number;
  giftig: number;
  /** Wen sein Spiegelgeist mit dem laufenden Schlag schon getroffen hat, als Bits. */
  spiegelTraf: number;
}

/** Fliegt während der Schwerelosigkeit durchs Bild, siehe `traummond.ts`. */
export interface Brocken {
  /** Nummer in `BROCKEN`. */
  art: number;
  x: number; y: number; vx: number; vy: number;
  /** Schritte, bis er losfliegt. Solange leuchtet nur seine Bahn. */
  warte: number;
  zeit: number;
  /** Wen er schon getroffen hat, als Bits. */
  getroffen: number;
}

export interface Geschoss {
  /** Nummer in `GESCHOSSE`. */
  art: number;
  /** Wem es gehört. Ein zurückgeworfenes wechselt den Besitzer. */
  wer: number;
  x: number; y: number; vx: number; vy: number;
  zeit: number;
  /** In Prozent, steigt mit jedem Zurückwerfen. */
  staerke: number;
  /** Plattform, auf der es liegt, sonst -1. */
  liegt: number;
  /** Größe in Prozent. */
  gross: number;
  /** Wen es schon getroffen hat, als Bits. */
  getroffen: number;
}

export const Phase = { Bereit: 0, Kampf: 1, Vorbei: 2 } as const;

export interface Zustand {
  schritt: number;
  zufall: number;
  phase: number;
  phaseZeit: number;
  /** Nummer des Siegers, sonst -1. */
  sieger: number;
  /** 1: Kombos klappen bei jedem Schaden, siehe `kombo` in angriffe.ts. */
  kombosImmer: number;
  /** 1: Es gibt Böen. */
  windAn: number;
  /** Wie oft und wie lange Gefahren kommen: Platz in `GEFAHR`. */
  haerte: number;
  /** 0 ruhig, 1 angekündigt, 2 die Böe weht. */
  windLage: number;
  /** Schritte bis zur nächsten Lage. */
  windRest: number;
  /** Wohin es weht: 1 rechts, -1 links. */
  windRichtung: number;
  /** Schritte bis zum nächsten Blitz, 0 heißt keiner. Ab `BLITZ.warnung` steht fest, wo. */
  blitzRest: number;
  blitzX: number;
  /** Leuchtturm: Stellung der Drehscheibe, 0 bis `SCHEIBE.umlauf`. */
  dreh: number;
  /** 0 ruhig, 1 angekündigt, 2 das Wasser kommt, steht und sinkt wieder. */
  flutLage: number;
  /** Schritte bis zur nächsten Lage, in Ruhe die Zahl der halben Umdrehungen. */
  flutRest: number;
  /** Wohin die Welle läuft: 1 nach rechts, -1 nach links. */
  flutRichtung: number;
  /** Traummond: 0 ruhig, 1 angekündigt, 2 schwerelos. */
  schwebeLage: number;
  schwebeRest: number;
  brocken: Brocken[];
  /** Trägerschiff: Nummer in `ABLAUF`, restliche Schritte, Richtung von Sonne und Schräglage, Seite des Jägers und wen er schon getroffen hat, als Bits. */
  ablauf: number;
  ablaufRest: number;
  ablaufRichtung: number;
  jaegerSeite: number;
  jaegerTraf: number;
  /** Burgruine: Tageszeit in Schritten, wie viele Nächte es schon gab und was in dieser spukt (`Spuk`, jede weitere Gefahr vier Bits höher). */
  uhr: number;
  naechte: number;
  spuk: number;
  /** Geisterhände: Stelle und Fläche. */
  handX: number;
  handAuf: number;
  /** Wen der Geist besetzt, sonst -1, und Schritte, bis er hineinfährt. */
  besetzt: number;
  besetztIn: number;
  /** Feuerdrache am Tag (`greifer.ts`): Schritte seit Beginn des Angriffs, 0 heißt keiner, Ruhe bis zum nächsten, sein Ziel und wen er zuletzt wollte. */
  drache: number;
  drachePause: number;
  dracheWen: number;
  dracheX: number;
  dracheY: number;
  /** Wohin er fliegt: 1 nach rechts, -1 nach links. */
  dracheSeite: number;
  /** Wen er in den Krallen hat, sonst -1, seit wann, und wie voll der Balken zum Befreien ist. */
  beute: number;
  beuteZeit: number;
  befreit: number;
  /** Je Leuchtblume, wie lange sie noch dunkel ist. */
  blumen: number[];
  /** Je Kämpfer, wie er zuletzt stand, für den Spiegelgeist. Einträge werden nie verändert. */
  spuren: (readonly Readonly<Kaempfer>[])[];
  kaempfer: Kaempfer[];
  geschosse: Geschoss[];
  /** Je Kämpfer die Nummer seines Teams. Jeder für sich heißt: lauter verschiedene. Ändert sich im Kampf nie. */
  teams: readonly number[];
}

/** Wer im selben Team ist, kann sich nicht treffen. */
export const verbuendet = (z: Zustand, a: number, b: number): boolean => z.teams[a] === z.teams[b];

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
  | { art: 'schild'; wer: number }
  | { art: 'block'; wer: number; von: number; x: number; y: number; schaden: number; angriff: number; perfekt: boolean }
  | { art: 'schildbruch'; wer: number }
  | { art: 'ausweichen'; wer: number; luft: boolean }
  | { art: 'griff'; wer: number }
  | { art: 'gepackt'; wer: number; von: number }
  | { art: 'griffstoss'; wer: number; von: number; schaden: number }
  | { art: 'wurf'; wer: number; angriff: number }
  | { art: 'geworfen'; wer: number; was: number }
  /** `wie`: 1 verlischt, 2 zerschlagen oder aufgeprallt, 3 hat getroffen. */
  | { art: 'geschossEnde'; wer: number; was: number; x: number; y: number; wie: number }
  /** Der Mond wächst unter ihr, am Ende zerplatzt er. */
  | { art: 'mondritt'; wer: number }
  | { art: 'mond'; wer: number; x: number; y: number; gross: number }
  | { art: 'gespiegelt'; wer: number; x: number; y: number }
  /** Sojinas Konterhaltung hat einen Schlag oder ein Geschoss abgefangen. */
  | { art: 'konter'; wer: number; von: number; x: number; y: number }
  | { art: 'hub'; wer: number }
  /** Düsen gezündet, die Flügel klappen aus. */
  | { art: 'flug'; wer: number }
  /** Dauerstrahl: Kanone aufgeklappt, Strahl setzt ein, Kanone klappt zu. */
  | { art: 'strahl'; wer: number; was: 'an' | 'ende' }
  /** Stampfer schlägt auf. */
  | { art: 'aufprall'; wer: number; angriff: number; x: number; y: number }
  | { art: 'auftauchen'; wer: number; x: number; y: number }
  | { art: 'heilung'; wer: number; menge: number }
  /** Treffer weggesteckt, ohne zu fliegen. */
  | { art: 'panzer'; wer: number; von: number; x: number; y: number; schaden: number }
  | { art: 'losgerissen'; wer: number; von: number }
  /** `was`: 1 angekündigt, 2 geht los, 0 vorbei. */
  | { art: 'wind'; wer: number; was: number; richtung: number }
  /** `was`: 1 kündigt sich an, 2 schlägt ein. */
  | { art: 'blitz'; wer: number; was: number; x: number }
  /** `was`: 1 angekündigt, 2 die Welle kommt, 0 vorbei. */
  | { art: 'flut'; wer: number; was: number; richtung: number }
  /** `was`: 1 angekündigt, 2 die Schwerkraft fällt aus, 3 gleich ist sie zurück, 0 sie ist zurück. */
  | { art: 'schwebe'; wer: number; was: number }
  /** Trägerschiff: `was` ist der neue Abschnitt aus `Teil`. */
  | { art: 'traeger'; wer: number; was: number; seite: number; richtung: number }
  /** Burgruine: `was` 1 Dämmerung, 2 Nacht, 3 der Hahn kräht, 0 Tag. */
  | { art: 'tageszeit'; wer: number; was: number }
  /** Hände drohen, greifen, lassen los. Geist sucht jemanden, fährt hinein, springt über, ist fort. Gift steigt. Glocke schlägt (`zahl`), alle tauschen. */
  | { art: 'drache'; wer: number; was: 'naht' | 'stoesst' | 'packt' | 'daneben' | 'befreit' | 'laesstFallen'; x: number; y: number }
  | { art: 'spuk'; wer: number; was: 'handDroht' | 'handGreift' | 'handLos' | 'geistSucht' | 'geistDrin' | 'geistWeiter' | 'geistFort' | 'gift' | 'glocke' | 'tausch'; x: number; y: number; zahl: number }
  /** Leuchtblume geplatzt. */
  | { art: 'bluete'; wer: number; welche: number; x: number; y: number }
  /** In die Dornenrosen gefallen. */
  | { art: 'dornen'; wer: number; x: number; y: number }
  /** Etwas nimmt langsam Prozente: 1 Hände, 2 Geist, 3 Gift. */
  | { art: 'gezehrt'; wer: number; wovon: number }
  /** Die Sonne brennt: ein Prozent Schaden. */
  | { art: 'versengt'; wer: number }
  /** Im Meer versunken. Gleich danach folgt `hinaus`. */
  | { art: 'platsch'; wer: number; x: number; y: number }
  /** Die Superleiste ist voll. */
  | { art: 'superbereit'; wer: number }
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
    ausSeit: 0,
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
    schild: SCHILD.voll,
    schildVorgemerkt: 0,
    stickFrei: 0,
    weichtAus: 0,
    luftAusweichenFrei: 1,
    muede: 0,
    muedeZeit: 0,
    partner: -1,
    halteRest: 0,
    gehoben: 0,
    stossPause: 0,
    griffSperre: 0,
    letzteRichtung: 0,
    kantenGriffe: 0,
    spezialVorgemerkt: 0,
    merkX: 0,
    merkY: 0,
    seiteFrei: 1,
    hilflos: 0,
    super: 0,
    superVorgemerkt: 0,
    zielX: 0,
    zielGross: 0,
    zielRest: 0,
    versteckt: 0,
    trost: 0,
    gerissen: 0,
    restSchaden: 0,
    hitze: 0,
    flugWeg: 0,
    fliegt: 0,
    wartet: 0,
    fessel: 0,
    giftig: 0,
    spiegelTraf: 0,
    serie: 0,
    kette: 0,
    kettenSchlag: -1,
    kettenZeit: 0,
    gebannt: 0,
  };
}

export function neuesSpiel(arena: Arena, startwert: number, anzahl = 1, regeln: { leben?: number; teams?: readonly number[]; wind?: boolean; haerte?: number } = {}): Zustand {
  return {
    teams: regeln.teams ? [...regeln.teams] : Array.from({ length: anzahl }, (_, i) => i),
    schritt: 0,
    zufall: startwert | 0 || 1,
    // Allein ist es freies Üben ohne Vorlauf und ohne Leben zu verlieren.
    phase: anzahl > 1 ? Phase.Bereit : Phase.Kampf,
    phaseZeit: 0,
    sieger: -1,
    geschosse: [],
    kombosImmer: 0,
    windAn: regeln.wind ? 1 : 0,
    haerte: regeln.haerte ?? 2,
    windLage: 0,
    windRest: WIND.erste,
    windRichtung: 1,
    blitzRest: 0,
    blitzX: 0,
    dreh: arena.dreht ? 300 : 0,
    flutLage: 0,
    flutRest: 2,
    flutRichtung: 1,
    schwebeLage: 0,
    schwebeRest: SCHWEBEN.erste,
    brocken: [],
    ablauf: 0,
    ablaufRest: ABLAUF[0]![1],
    ablaufRichtung: 1,
    jaegerSeite: 1,
    jaegerTraf: 0,
    uhr: arena.burg ? TAG.beginn : 0,
    naechte: 0,
    spuk: 0,
    handX: 0,
    handAuf: -1,
    besetzt: -1,
    besetztIn: 0,
    drache: 0, drachePause: GREIFER.erster, dracheWen: -1, dracheX: 0, dracheY: 0, dracheSeite: 1, beute: -1, beuteZeit: 0, befreit: 0,
    blumen: arena.burg ? BLUMENORTE.map(() => 0) : [],
    spuren: [],
    kaempfer: Array.from({ length: anzahl }, (_, i) => {
      const k = neuerKaempfer(arena);
      if (anzahl > 1) {
        k.blick = i % 2 ? -1 : 1;
        k.x = -k.blick * arena.abstandStart;
      }
      if (anzahl > 2) {
        // Gleichmäßig über die Hauptfläche verteilt, alle schauen zur Mitte
        const weit = Math.min(7600, (arena.plattformen[0]?.rechts ?? 7600) - 500);
        k.x = arena.mond ? mondplatz(i, anzahl) : arena.burg ? hofplatz(i, anzahl) : (-weit + (2 * weit * i) / (anzahl - 1)) | 0;
        k.blick = k.x > 0 ? -1 : 1;
      }
      if (regeln.leben) k.leben = regeln.leben;
      return k;
    }),
  };
}

export function kopiere(z: Zustand): Zustand {
  return { ...z, kaempfer: z.kaempfer.map((k) => ({ ...k })), geschosse: z.geschosse.map((g) => ({ ...g })), brocken: z.brocken.map((b) => ({ ...b })), blumen: [...z.blumen], spuren: [...z.spuren] };
}

/** Plätze am Ende, 1 ist der beste. Wer länger durchhält, steht weiter vorn, ein Team teilt sich seinen Platz. */
export function plaetze(z: Zustand): number[] {
  const hielt = new Map<number, number>();
  z.kaempfer.forEach((k, i) => hielt.set(z.teams[i]!, Math.max(hielt.get(z.teams[i]!) ?? 0, k.leben > 0 ? 0x7fffffff : k.ausSeit)));
  return z.teams.map((t) => 1 + [...hielt.values()].filter((x) => x > hielt.get(t)!).length);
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
  nimm(z.phase); nimm(z.phaseZeit); nimm(z.sieger); nimm(z.kombosImmer);
  nimm(z.windAn); nimm(z.haerte); nimm(z.windLage); nimm(z.windRest); nimm(z.windRichtung); nimm(z.blitzRest); nimm(z.blitzX);
  nimm(z.dreh); nimm(z.flutLage); nimm(z.flutRest); nimm(z.flutRichtung); nimm(z.schwebeLage); nimm(z.schwebeRest);
  nimm(z.ablauf); nimm(z.ablaufRest); nimm(z.ablaufRichtung); nimm(z.jaegerSeite); nimm(z.jaegerTraf);
  nimm(z.uhr); nimm(z.naechte); nimm(z.spuk); nimm(z.handX); nimm(z.handAuf); nimm(z.besetzt); nimm(z.besetztIn);
  nimm(z.drache); nimm(z.drachePause); nimm(z.dracheWen); nimm(z.dracheX); nimm(z.dracheY); nimm(z.dracheSeite); nimm(z.beute); nimm(z.beuteZeit); nimm(z.befreit);
  for (const b of z.blumen) nimm(b);
  for (const t of z.teams) nimm(t);
  for (const k of z.kaempfer) {
    nimm(k.x); nimm(k.y); nimm(k.vx); nimm(k.vy); nimm(k.blick); nimm(k.lage); nimm(k.zeit);
    nimm(k.boden); nimm(k.doppelsprungFrei); nimm(k.schnellfall); nimm(k.durchfallen); nimm(k.gnade);
    nimm(k.sprungVorgemerkt); nimm(k.seitUnten); nimm(k.landeDauer); nimm(k.letzteTasten);
    nimm(k.kante); nimm(k.kanteSperre); nimm(k.kanteBereit);
    nimm(k.prozent); nimm(k.leben); nimm(k.ausSeit); nimm(k.angriff); nimm(k.angriffVorgemerkt); nimm(k.gehalten); nimm(k.laedt); nimm(k.ladung);
    nimm(k.getroffen); nimm(k.starre); nimm(k.betaeubt); nimm(k.taumelt); nimm(k.schutz); nimm(k.amEnde);
    nimm(k.schild); nimm(k.schildVorgemerkt); nimm(k.stickFrei); nimm(k.weichtAus); nimm(k.luftAusweichenFrei); nimm(k.muede); nimm(k.muedeZeit);
    nimm(k.partner); nimm(k.halteRest); nimm(k.gehoben); nimm(k.stossPause); nimm(k.griffSperre); nimm(k.letzteRichtung); nimm(k.kantenGriffe); nimm(k.serie); nimm(k.kette); nimm(k.kettenSchlag); nimm(k.kettenZeit); nimm(k.gebannt);
    nimm(k.spezialVorgemerkt); nimm(k.merkX); nimm(k.merkY); nimm(k.seiteFrei); nimm(k.hilflos); nimm(k.super); nimm(k.superVorgemerkt); nimm(k.zielX); nimm(k.zielGross); nimm(k.zielRest); nimm(k.versteckt); nimm(k.trost); nimm(k.gerissen); nimm(k.restSchaden); nimm(k.hitze); nimm(k.fessel); nimm(k.giftig); nimm(k.spiegelTraf); nimm(k.flugWeg); nimm(k.fliegt); nimm(k.wartet);
  }
  for (const g of z.geschosse) {
    nimm(g.art); nimm(g.wer); nimm(g.x); nimm(g.y); nimm(g.vx); nimm(g.vy); nimm(g.zeit); nimm(g.staerke); nimm(g.liegt); nimm(g.gross); nimm(g.getroffen);
  }
  for (const b of z.brocken) { nimm(b.art); nimm(b.x); nimm(b.y); nimm(b.vx); nimm(b.vy); nimm(b.warte); nimm(b.zeit); nimm(b.getroffen); }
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

/** Kündigt Böen an, lässt sie wehen und abflauen. */
function wetter(z: Zustand, ereignisse: Ereignis[]): void {
  if (!z.windAn) { z.windLage = z.blitzRest = 0; return; }
  // Nach dem letzten Treffer fängt keine neue mehr an
  if (z.phase !== Phase.Kampf && z.windLage === 0) return;
  if (--z.windRest > 0) return;
  z.windLage = (z.windLage + 1) % 3;
  if (z.windLage === 1) z.windRichtung = (z.zufall >>> 7) & 1 ? 1 : -1;
  z.windRest = z.windLage === 1 ? WIND.warnung : z.windLage === 2 ? lang(z, WIND.dauer) : ruhe(z, WIND.pause) + (z.zufall >>> 9) % WIND.streuung;
  z.blitzRest = z.windLage === 2 ? BLITZ.erster : 0;
  ereignisse.push({ art: 'wind', wer: -1, was: z.windLage, richtung: z.windRichtung });
}

/** Blitze im Sturm: Erst leuchtet die Stelle auf, dann schlägt es dort ein. */
function gewitter(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const haupt = arena.plattformen[0];
  if (z.blitzRest <= 0 || !haupt) return;
  if (--z.blitzRest === BLITZ.warnung) {
    // Jeder zweite zielt auf jemanden, die anderen fallen irgendwo
    const da = z.kaempfer.filter((k) => k.leben > 0), n = z.zufall >>> 5, ziel = n & 1 ? da[(n >>> 1) % da.length] : undefined;
    const rand = haupt.rechts - 500;
    z.blitzX = begrenze(ziel ? ziel.x : ((n >>> 3) % (rand * 2)) - rand, -rand, rand);
    ereignisse.push({ art: 'blitz', wer: -1, was: 1, x: z.blitzX });
  }
  if (z.blitzRest > 0) return;
  ereignisse.push({ art: 'blitz', wer: -1, was: 2, x: z.blitzX });
  z.kaempfer.forEach((o, auf) => {
    const w = werte[auf] ?? werte[0];
    if (!w || unverwundbar(o) || o.y < -600 || Math.abs(o.x - z.blitzX) > BLITZ.halb + halbVon(w)) return;
    // Niemand hat ihn geworfen: `von` ist der Getroffene selbst
    const t: Hieb = { fern: true, von: auf, auf, a: BLITZ, schaden: BLITZ.schaden, richtung: o.x >= z.blitzX ? 1 : -1, angriff: Schlag.Blitz, x: o.x, y: o.y + 1000 };
    if (!blocke(o, o, t, ereignisse)) schleudere(z, t, w, arena, ereignisse);
  });
  z.blitzRest = z.windRest > BLITZ.takt ? BLITZ.takt : 0;
}

/** Die Schwerkraft fällt aus: Wer frei steht, verliert sanft den Boden unter den Füßen. */
function hebeAb(z: Zustand): void {
  for (const k of z.kaempfer) {
    if (k.boden < 0 || !(k.lage <= Lage.Rennen || k.lage === Lage.Landen || k.lage === Lage.Schild)) continue;
    k.boden = -1;
    k.vy = SCHWEBEN.abheben;
    wechsle(k, Lage.Luft);
  }
}

/** Die Schwerkraft ist mit einem Schlag zurück: Wer zu hoch ist, stürzt auf die nächste Fläche. Über einem Krater fällt man wie immer. */
function reisse(z: Zustand, arena: Arena, ereignisse: Ereignis[]): void {
  z.kaempfer.forEach((k, wer) => {
    if (k.boden >= 0 || k.kante >= 0 || k.partner >= 0 || k.leben <= 0 || k.amEnde === 2 || k.lage === Lage.Erscheinen) return;
    const hoch = ueberGrund(arena, k.x, k.y);
    if (hoch <= SCHWEBEN.weich) return;
    if (reitet(k)) platze(k, wer, ereignisse);
    k.gerissen = hoch;
    k.angriff = -1;
    k.laedt = k.ladung = k.betaeubt = k.taumelt = k.starre = 0;
    wechsle(k, Lage.Luft);
  });
}

/** Wird heruntergerissen und kann nichts dagegen tun. Der Aufprall zählt als Treffer. */
function stuerzeAb(z: Zustand, k: Kaempfer, wer: number, arena: Arena, w: FigurWerte, ereignisse: Ereignis[]): void {
  k.vx = 0;
  k.vy = -SCHWEBEN.sog;
  verschiebe(k, wer, false, arena, w, ereignisse);
  if (k.boden < 0) return;
  const schaden = Math.min(SCHWEBEN.schaden + ((k.gerissen - SCHWEBEN.weich) * SCHWEBEN.jeMeter / 1000 | 0), SCHWEBEN.schadenHoechstens);
  k.gerissen = 0;
  if (k.schutz > 0 || z.phase !== Phase.Kampf) return;
  schleudere(z, { fern: true, von: wer, auf: wer, a: ABSTURZ_STOSS, schaden, richtung: -k.blick, angriff: Schlag.Absturz, x: k.x, y: k.y + 300 }, w, arena, ereignisse);
}

/** Fliegendes Spielzeug und Meteoriten treffen jeden, der im Weg ist, aber jeden nur einmal. */
function rammt(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  for (const b of z.brocken) {
    const art = BROCKEN[b.art];
    if (b.warte > 0 || !art) continue;
    z.kaempfer.forEach((o, auf) => {
      const w = werte[auf] ?? werte[0];
      if (!w || b.getroffen & (1 << auf) || o.leben <= 0 || o.gerissen || o.amEnde === 2 || unverwundbar(o)) return;
      const dx = Math.max(0, Math.abs(o.x - b.x) - halbVon(w)), dy = Math.max(0, o.y - b.y, b.y - o.y - hoeheVon(o, w));
      if (dx * dx + dy * dy > art.halb * art.halb) return;
      if (reitet(o)) {
        // Der Mond ist stärker als jedes Spielzeug: Er schleudert es zurück, jetzt trifft es die anderen
        b.getroffen = 1 << auf;
        b.vx = -b.vx;
        b.vy = 60;
        ereignisse.push({ art: 'panzer', wer: auf, von: auf, x: b.x, y: b.y, schaden: 0 });
        return;
      }
      b.getroffen |= 1 << auf;
      const t: Hieb = { fern: true, von: auf, auf, a: BROCKEN_STOSS, schaden: art.schaden, richtung: b.vx > 0 ? 1 : -1, angriff: Schlag.Brocken, x: (o.x + b.x) >> 1, y: (o.y + 900 + b.y) >> 1 };
      if (!blocke(o, o, t, ereignisse)) schleudere(z, t, w, arena, ereignisse);
    });
  }
}

/** Der Jäger erfasst beim Landen und Starten jeden, der ihm im Weg ist, aber jeden nur einmal. */
function ueberrollt(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const t = teilVon(z), j = jaeger(z);
  // Kurz vor dem Aufsetzen ist er langsam und schiebt niemanden mehr weg
  if (!j || (t !== Teil.Startet && (t !== Teil.Landet || z.ablaufRest < 24))) return;
  z.kaempfer.forEach((o, auf) => {
    const w = werte[auf] ?? werte[0];
    if (!w || z.jaegerTraf & (1 << auf) || o.leben <= 0 || o.amEnde === 2 || unverwundbar(o)) return;
    if (Math.abs(o.x - j.x) > JAEGER.halb + halbVon(w) || o.y > j.y + JAEGER.hoch - 100 || o.y + hoeheVon(o, w) < j.y + 150) return;
    z.jaegerTraf |= 1 << auf;
    const h: Hieb = { fern: true, von: auf, auf, a: JAEGER_STOSS, schaden: t === Teil.Startet ? JAEGER.schadenStart : JAEGER.schadenLandung, richtung: flugrichtung(z), angriff: Schlag.Jaeger, x: o.x, y: o.y + 900 };
    if (!blocke(o, o, h, ereignisse)) schleudere(z, h, w, arena, ereignisse);
  });
}

/** Wer in der Sonne steht, dem wird es heiß, dann brennt es. Hinauswerfen kann sie niemanden. */
function brennt(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const stand = sonnenstand(z);
  z.kaempfer.forEach((k, wer) => {
    const w = werte[wer] ?? werte[0];
    if (!w || stand === null || k.leben <= 0 || k.amEnde === 2 || k.lage === Lage.Erscheinen || k.versteckt > 0 || imSchatten(arena, z, k.x, k.y + 700, stand)) { k.hitze = Math.max(0, k.hitze - 3); return; }
    k.hitze = Math.min(k.hitze + 1, SONNE.hoechstens);
    if (k.hitze < SONNE.schonfrist || k.schutz > 0 || z.schritt % SONNE.takt) return;
    k.prozent = Math.min(k.prozent + 1, 999);
    if (k.prozent >= w.rauswurfAb && k.amEnde === 0) k.amEnde = 1;
    ereignisse.push({ art: 'versengt', wer });
  });
}

/** Prozente, die niemanden sofort hinauswerfen können. */
function zehre(k: Kaempfer, wer: number, w: FigurWerte, wovon: number, ereignisse: Ereignis[], n = 1): void {
  k.prozent = Math.min(k.prozent + n, 999);
  if (k.prozent >= w.rauswurfAb && k.amEnde === 0) k.amEnde = 1;
  if (wovon) ereignisse.push({ art: 'gezehrt', wer, wovon });
}
const greifbar = (k: Kaempfer): boolean => k.leben > 0 && k.amEnde !== 2 && k.lage !== Lage.Erscheinen && k.lage !== Lage.Besiegt && k.versteckt === 0;

/** Feuerdrache am Tag: auswählen, verfolgen, zustoßen, hochtragen, fallen lassen. */
function drachenflug(z: Zustand, werte: readonly FigurWerte[], ereignisse: Ereignis[]): void {
  const alle = z.kaempfer, melde = (was: 'naht' | 'stoesst' | 'packt' | 'daneben' | 'laesstFallen', wer: number, x: number, y: number) => ereignisse.push({ art: 'drache', wer, was, x, y });
  if (z.drache === 0) {
    if (!z.windAn || (z.drachePause > 0 && --z.drachePause > 0) || !tagReicht(z)) return;
    // Jeder kann drankommen, aber nicht zweimal hintereinander derselbe
    const da = alle.map((_, i) => i).filter((i) => greifbar(alle[i]!) && alle[i]!.boden >= 0), andere = da.filter((i) => i !== z.dracheWen), topf = andere.length ? andere : da;
    if (!topf.length) return;
    const wen = topf[(z.zufall >>> 7) % topf.length]!, k = alle[wen]!;
    z.drache = 1;
    z.dracheWen = wen;
    z.dracheX = k.x;
    z.dracheY = k.y;
    z.dracheSeite = k.x > 0 ? -1 : 1;
    z.beute = -1;
    melde('naht', wen, k.x, k.y);
    return;
  }
  z.drache++;
  const k = alle[z.dracheWen], t = z.drache - GREIFER.warnung, b = alle[z.beute];
  if (t <= 0) {
    if (k && greifbar(k) && !stehtFest(z)) {
      z.dracheX = begrenze(naehere(z.dracheX, k.x, GREIFER.tempo), -11000, 11000);
      if (k.boden >= 0) z.dracheY = k.y;
      z.dracheSeite = z.dracheX > 0 ? -1 : 1;
    }
    if (t === 0) melde('stoesst', z.dracheWen, z.dracheX, z.dracheY);
    return;
  }
  if (b) {
    if (b.leben <= 0 || b.lage !== Lage.Gehalten) z.beute = -1;
    else if (++z.beuteZeit >= traegtVon(z)) { lasseFallen(z, werte[z.beute] ?? werte[0]!); melde('laesstFallen', alle.indexOf(b), b.x, b.y); }
    else if (z.beuteZeit % GREIFER.zehrt === 0) zehre(b, z.beute, (werte[z.beute] ?? werte[0])!, 0, ereignisse);
  } else if (t <= GREIFER.greift && z.beuteZeit === 0) {
    let wen = -1;
    alle.forEach((q, i) => {
      if (!greifbar(q) || unverwundbar(q) || q.fessel > 0 || q.amEnde === 2 || Math.abs(q.x - z.dracheX) > GREIFER.halb || q.y < z.dracheY - GREIFER.unten || q.y > z.dracheY + GREIFER.oben) return;
      if (wen < 0 || Math.abs(q.x - z.dracheX) < Math.abs(alle[wen]!.x - z.dracheX)) wen = i;
    });
    const q = alle[wen];
    if (q) {
      if (reitet(q)) platze(q, wen, ereignisse);
      loese(q, alle);
      z.dracheX = q.x;
      z.dracheY = q.y;
      z.beute = z.dracheWen = wen;
      z.beuteZeit = 1;
      z.befreit = 0;
      q.boden = q.angriff = q.kante = -1;
      q.vx = q.vy = q.laedt = q.ladung = q.betaeubt = q.taumelt = q.hilflos = q.schnellfall = q.starre = q.zielGross = q.zielRest = 0;
      wechsle(q, Lage.Gehalten);
      melde('packt', wen, q.x, q.y);
    } else if (t === GREIFER.greift) melde('daneben', -1, z.dracheX, z.dracheY);
  }
  if (z.drache >= angriffsdauer(z) && z.beute < 0) {
    z.drache = z.beuteZeit = 0;
    z.drachePause = pauseVon(z);
  }
}

/** Aus den Krallen: mit frischen Sprüngen und einem Augenblick Schutz. */
function lasseFallen(z: Zustand, w: FigurWerte): void {
  const k = z.kaempfer[z.beute]!;
  z.beute = -1;
  k.vy = 60;
  k.vx = z.dracheSeite * 40;
  k.doppelsprungFrei = w.luftspruenge;
  k.seiteFrei = k.luftAusweichenFrei = 1;
  k.schutz = Math.max(k.schutz, GREIFER.schutz);
  k.angriffVorgemerkt = k.spezialVorgemerkt = k.sprungVorgemerkt = k.schildVorgemerkt = 0;
  wechsle(k, Lage.Luft);
}

/** Burgruine: Dornenrosen am Tag, in der Nacht Leuchtblumen, Spiegelgeister und was sonst gerade spukt. */
function burgnacht(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const n = nachtzeit(z), alle = z.kaempfer, wert = (i: number) => (werte[i] ?? werte[0])!;
  z.blumen = z.blumen.map((b) => (b > 0 ? b - 1 : 0));
  if (!istNacht(z)) {
    if (z.besetzt >= 0) { ereignisse.push({ art: 'spuk', wer: z.besetzt, was: 'geistFort', x: 0, y: 0, zahl: 0 }); z.besetzt = -1; }
    if (z.spuren.length) z.spuren = [];
    z.handAuf = -1;
    drachenflug(z, werte, ereignisse);
    // Am Tag sind die Rosen offen: Sie stechen und werfen hoch, ein Leben kosten sie nie
    alle.forEach((k, wer) => {
      k.giftig = 0;
      if (k.boden !== Burgteil.Rosen || !greifbar(k) || k.partner >= 0) return;
      if (k.schutz <= 0) zehre(k, wer, wert(wer), 0, ereignisse, ROSEN.schaden);
      if (reitet(k)) platze(k, wer, ereignisse);
      k.boden = k.angriff = -1;
      k.laedt = k.ladung = k.betaeubt = k.taumelt = k.hilflos = k.schnellfall = 0;
      k.vy = ROSEN.hoch;
      k.vx = -ROSEN.seite;
      k.doppelsprungFrei = wert(wer).luftspruenge;
      k.seiteFrei = k.luftAusweichenFrei = 1;
      wechsle(k, Lage.Luft);
      ereignisse.push({ art: 'dornen', wer, x: k.x, y: k.y });
    });
    return;
  }
  spiegle(z, werte, arena, ereignisse);

  // Geisterhände: Erst wird es dort dunkel, dann greifen sie zu
  const h = spukzeit(z, Spuk.Haende), hr = h % HAENDE.takt;
  if (h >= 0) {
    if (hr === 0 && h + HAENDE.takt <= spukdauer(z)) {
      const da = alle.filter((k) => greifbar(k) && k.boden >= 0 && !arena.plattformen[k.boden]?.geist && !arena.plattformen[k.boden]?.hoch), q = z.zufall >>> 5, ziel = da[q % Math.max(1, da.length)];
      z.handAuf = ziel ? ziel.boden : (q >>> 3) & 1;
      const p = arena.plattformen[z.handAuf]!;
      z.handX = begrenze(ziel ? ziel.x : p.links + ((q >>> 4) % (p.rechts - p.links)), p.links + 500, p.rechts - 500);
      ereignisse.push({ art: 'spuk', wer: -1, was: 'handDroht', x: z.handX, y: p.oben, zahl: 0 });
    } else if (z.handAuf >= 0 && hr >= HAENDE.warnung && hr < HAENDE.warnung + HAENDE.greift) {
      if (hr === HAENDE.warnung) ereignisse.push({ art: 'spuk', wer: -1, was: 'handGreift', x: z.handX, y: arena.plattformen[z.handAuf]!.oben, zahl: 0 });
      alle.forEach((k, wer) => {
        if (k.boden !== z.handAuf || Math.abs(k.x - z.handX) > HAENDE.halb || !greifbar(k) || unverwundbar(k) || k.partner >= 0 || k.fessel > 0 || reitet(k) || k.lage === Lage.Getroffen) return;
        k.fessel = HAENDE.haelt;
        k.vx = 0;
        k.angriff = -1;
        k.laedt = k.ladung = 0;
        wechsle(k, Lage.Gehalten);
        ereignisse.push({ art: 'spuk', wer, was: 'handGreift', x: k.x, y: k.y, zahl: 1 });
      });
    }
  } else z.handAuf = -1;
  alle.forEach((k, wer) => { if (k.fessel > 0 && k.starre === 0 && z.schritt % HAENDE.zehrt === 0) zehre(k, wer, wert(wer), 1, ereignisse); });

  // Besessenheit: Der Geist sucht den, der am wenigsten abbekommen hat, und wandert mit jedem Treffer weiter
  const b = spukzeit(z, Spuk.Besessen);
  if (b === 0) {
    let wen = -1;
    alle.forEach((k, i) => { if (greifbar(k) && (wen < 0 || k.prozent < alle[wen]!.prozent)) wen = i; });
    z.besetzt = wen;
    z.besetztIn = BESESSEN.warnung;
    if (wen >= 0) ereignisse.push({ art: 'spuk', wer: wen, was: 'geistSucht', x: alle[wen]!.x, y: alle[wen]!.y, zahl: 0 });
  }
  const o = alle[z.besetzt];
  if (o && (b < 0 || o.leben <= 0 || o.amEnde === 2 || o.lage === Lage.Erscheinen)) {
    ereignisse.push({ art: 'spuk', wer: z.besetzt, was: 'geistFort', x: o.x, y: o.y, zahl: 0 });
    z.besetzt = -1;
  } else if (o && z.besetztIn > 0) {
    if (--z.besetztIn === 0) ereignisse.push({ art: 'spuk', wer: z.besetzt, was: 'geistDrin', x: o.x, y: o.y, zahl: 0 });
  } else if (o && b % BESESSEN.zehrt === 0) zehre(o, z.besetzt, wert(z.besetzt), 2, ereignisse);

  // Giftnebel steigt aus den Schluchten, oben ist man sicher
  const stand = giftstand(z);
  if (spukzeit(z, Spuk.Gift) === 0) ereignisse.push({ art: 'spuk', wer: -1, was: 'gift', x: 0, y: 0, zahl: 0 });
  alle.forEach((k, wer) => {
    if (stand === null || !greifbar(k) || k.y + 500 > stand) { k.giftig = Math.max(0, k.giftig - 2); return; }
    k.giftig = Math.min(k.giftig + 1, GIFT.schonfrist);
    if (k.giftig >= GIFT.schonfrist && k.schutz <= 0 && z.schritt % GIFT.zehrt === 0) zehre(k, wer, wert(wer), 3, ereignisse);
  });

  // Mitternachtsglocke: Beim zwölften Schlag tauschen alle die Plätze
  const g = spukzeit(z, Spuk.Glocke);
  if (g >= 0 && g % GLOCKE.takt === 0 && g < GLOCKE.takt * GLOCKE.schlaege) {
    const zahl = g / GLOCKE.takt + 1;
    ereignisse.push({ art: 'spuk', wer: -1, was: 'glocke', x: 0, y: 0, zahl });
    if (zahl === GLOCKE.schlaege) tausche(z, ereignisse);
  }

  // Leuchtblumen platzen unter jedem Schlag. Ihr Staub befreit alle ringsum
  if (n < nachtlaenge(z) - TAG.kraeht) alle.forEach((k, wer) => {
    if (k.lage !== Lage.Angriff || k.laedt > 0 || k.versteckt > 0) return;
    const a = spezialVon(k, wert(wer)) ?? wert(wer).angriffe[k.angriff];
    if (!a || a.schaden === 0 || k.zeit <= a.anlauf || k.zeit > a.anlauf + a.aktiv) return;
    const von = k.x + (k.blick > 0 ? a.kasten[0] : -a.kasten[1]), bis = k.x + (k.blick > 0 ? a.kasten[1] : -a.kasten[0]);
    BLUMENORTE.forEach(([x, y], i) => {
      if (z.blumen[i]! > 0 || dunkel(z, i) || x + BLUMEN.halb < von || x - BLUMEN.halb > bis || y + BLUMEN.hoch < k.y + a.kasten[2] || y > k.y + a.kasten[3]) return;
      z.blumen[i] = BLUMEN.dunkel;
      ereignisse.push({ art: 'bluete', wer, welche: i, x, y: y + BLUMEN.hoch });
      alle.forEach((q, j) => {
        if (Math.abs(q.x - x) > BLUMEN.weit || Math.abs(q.y - y) > BLUMEN.weit) return;
        if (q.fessel > 0) q.fessel = 1;
        if (z.besetzt === j) { z.besetzt = -1; ereignisse.push({ art: 'spuk', wer: j, was: 'geistFort', x: q.x, y: q.y, zahl: 1 }); }
      });
    });
  });
}

/** Jeder steht plötzlich da, wo eben noch der Nächste war. */
function tausche(z: Zustand, ereignisse: Ereignis[]): void {
  const wer = z.kaempfer.map((_, i) => i).filter((i) => greifbar(z.kaempfer[i]!)), orte = wer.map((i) => [z.kaempfer[i]!.x, z.kaempfer[i]!.y] as const);
  if (wer.length < 2) return;
  wer.forEach((i, n) => {
    const k = z.kaempfer[i]!, [x, y] = orte[(n + 1) % orte.length]!;
    loese(k, z.kaempfer);
    if (reitet(k)) platze(k, i, ereignisse);
    Object.assign(k, { x, y: y + 20, vx: 0, vy: 0, boden: -1, kante: -1, angriff: -1, laedt: 0, ladung: 0, betaeubt: 0, taumelt: 0, fessel: 0, hilflos: 0, schnellfall: 0, seiteFrei: 1, luftAusweichenFrei: 1, schutz: Math.max(k.schutz, GLOCKE.schutz) });
    k.doppelsprungFrei = Math.max(1, k.doppelsprungFrei);
    wechsle(k, Lage.Luft);
    ereignisse.push({ art: 'spuk', wer: i, was: 'tausch', x, y, zahl: 0 });
  });
}

/** So steht der Spiegelgeist dieses Kämpfers gerade, sonst null. */
export function spiegelgeist(z: Zustand, wer: number): Readonly<Kaempfer> | null {
  const s = z.spuren[wer], k = z.kaempfer[wer];
  if (!s || s.length < SPIEGEL.verzug || !k || k.leben <= 0) return null;
  const g = s[0]!;
  return g.leben > 0 && g.lage !== Lage.Erscheinen && g.lage !== Lage.Besiegt && g.amEnde !== 2 ? g : null;
}

/** Der Spiegelgeist kämpft für den, den er spiegelt: Seine Schläge treffen nur dessen Gegner. */
function spiegle(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  z.spuren = z.kaempfer.map((k, i) => { const alt = z.spuren[i] ?? []; return [...(alt.length >= SPIEGEL.verzug ? alt.slice(1) : alt), { ...k }]; });
  z.kaempfer.forEach((k, von) => {
    const g = spiegelgeist(z, von), w = (werte[von] ?? werte[0])!;
    if (!g || g.lage !== Lage.Angriff || g.zeit <= 1) k.spiegelTraf = 0;
    if (!g || g.lage !== Lage.Angriff || g.laedt > 0 || g.angriff === Schlag.Super || g.versteckt > 0) return;
    const a = spezialVon(g, w) ?? w.angriffe[g.angriff];
    if (!a || a.schaden === 0 || g.zeit <= a.anlauf || g.zeit > a.anlauf + a.aktiv) return;
    const links = g.x + (g.blick > 0 ? a.kasten[0] : -a.kasten[1]), rechts = g.x + (g.blick > 0 ? a.kasten[1] : -a.kasten[0]);
    z.kaempfer.forEach((o, auf) => {
      const wo = (werte[auf] ?? werte[0])!;
      if (verbuendet(z, auf, von) || k.spiegelTraf & (1 << auf) || unverwundbar(o)) return;
      if (o.x + halbVon(wo) < links || o.x - halbVon(wo) > rechts || fussVon(o) + hoeheVon(o, wo) < g.y + a.kasten[2] || fussVon(o) > g.y + a.kasten[3]) return;
      k.spiegelTraf |= 1 << auf;
      const halb = (wert: number) => (wert * SPIEGEL.kraft / 100) | 0;
      const t: Hieb = { fern: true, von, auf, a: { stoss: a.stoss, basis: halb(a.basis), wachs: halb(a.wachs) }, schaden: Math.max(1, halb(a.schaden)), richtung: g.blick, angriff: Schlag.Spiegel, x: (g.x + o.x) >> 1, y: o.y + 900 };
      if (!blocke(o, k, t, ereignisse)) schleudere(z, t, wo, arena, ereignisse);
    });
  });
}

/** Füllt die Superleiste. */
function lade(z: Zustand, wer: number, punkte: number, ereignisse: Ereignis[]): void {
  ladeAuf(z.kaempfer[wer]!, wer, punkte, ereignisse);
}
function ladeAuf(k: Kaempfer, wer: number, punkte: number, ereignisse: Ereignis[]): void {
  const davor = k.super;
  k.super = Math.min(SUPER.voll, k.super + punkte);
  if (davor < SUPER.voll && k.super === SUPER.voll) ereignisse.push({ art: 'superbereit', wer });
}
/** Nach jedem Schaden: beide Leisten steigen. Der Superangriff selbst lädt die eigene nicht wieder auf. */
function ladeBeide(z: Zustand, von: number, auf: number, schaden: number, angriff: number, ereignisse: Ereignis[]): void {
  lade(z, auf, schaden * SUPER.stecktEin, ereignisse);
  if (von !== auf && angriff !== Schlag.Super) lade(z, von, schaden * SUPER.teiltAus, ereignisse);
}

/** Stärke der Böe in Hundertsteln, mit Vorzeichen. Schwillt an und wieder ab. */
export function boe(z: Zustand): number {
  if (z.windLage !== 2) return 0;
  return z.windRichtung * ((Math.min(WIND.rampe, z.windRest, lang(z, WIND.dauer) - z.windRest + 1) * 100) / WIND.rampe | 0);
}

/** Schub der Böe auf eine Figur in diesem Schritt. Leichte trägt es weiter als schwere. */
function schub(k: Kaempfer, z: Zustand, w: FigurWerte): number {
  const n = neigung(z);
  if (n) return k.versteckt > 0 || k.kante >= 0 || stuerzt(k, w) ? 0 : ((n * (k.boden < 0 ? ROLLEN.luft : k.lage === Lage.Schild || k.lage === Lage.Liegen ? ROLLEN.schild : ROLLEN.boden)) / 1000) | 0;
  const b = boe(z);
  if (!b || k.versteckt > 0 || stuerzt(k, w) || (k.lage === Lage.Angriff && k.zeit <= (spezialVon(k, w)?.steht ?? -1))) return 0;
  const kraft = k.boden < 0 ? WIND.luft : k.lage === Lage.Schild || k.lage === Lage.Liegen ? WIND.schild : WIND.boden;
  return ((b * kraft * 2) / (100 + Math.max(w.gewicht, WIND.leichteste))) | 0;
}

/** Rechnet genau einen Schritt weiter. Verändert `z` und meldet, was passiert ist. */
export function rechneSchritt(
  z: Zustand,
  eingaben: readonly Eingabe[],
  bau: Arena,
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
  if (bau.dreht) {
    const was = gezeiten(z, z.phase === Phase.Kampf);
    if (was >= 0) ereignisse.push({ art: 'flut', wer: -1, was, richtung: z.flutRichtung });
  } else if (bau.mond) {
    const was = schwebezeit(z, z.phase === Phase.Kampf);
    if (was >= 0) ereignisse.push({ art: 'schwebe', wer: -1, was });
    treibe(z);
  } else if (bau.schiff) {
    const was = schalte(z, z.phase === Phase.Kampf);
    if (was >= 0) ereignisse.push({ art: 'traeger', wer: -1, was, seite: z.jaegerSeite, richtung: z.ablaufRichtung });
  } else if (bau.burg) {
    const was = dreheUhr(z, z.phase === Phase.Kampf);
    if (was >= 0) ereignisse.push({ art: 'tageszeit', wer: -1, was });
  } else wetter(z, ereignisse);
  const arena = stelle(bau, z);
  fahreMit(z, arena);
  if (bau.mond && z.schwebeLage === 2 && z.schwebeRest === lang(z, SCHWEBEN.dauer)) hebeAb(z);
  if (bau.mond && z.schwebeLage === 0 && ereignisse.some((e) => e.art === 'schwebe') && z.phase === Phase.Kampf) reisse(z, arena, ereignisse);
  const frei = z.phase === Phase.Kampf;
  if (frei) z.kaempfer.forEach((k, wer) => {
    if (!((eingaben[wer]?.tasten ?? 0) & Taste.Aufgabe) || k.leben <= 0) return;
    loese(k, z.kaempfer);
    ereignisse.push({ art: 'hinaus', wer, x: k.x, y: k.y });
    Object.assign(k, neuerKaempfer(arena), { leben: 0, y: 5600, boden: -1, lage: Lage.Besiegt });
  });
  z.kaempfer.forEach((k, wer) => {
    const w = werte[wer] ?? werte[0];
    // Nach dem Ende zieht sich der Sieger von selbst an der Kante hoch
    const danach = z.phase === Phase.Vorbei && k.lage === Lage.Haengen ? HOCH : KEINE_EINGABE;
    if (w) bewege(k, wer, (frei && eingaben[wer]) || danach, arena, w, ereignisse, z.kaempfer, z);
  });
  if (z.geschosse.length) bewegeGeschosse(z, werte, arena, ereignisse, frei);
  ritt(z, werte, arena, ereignisse, frei);
  if (z.kaempfer.length > 1) {
    draengle(z.kaempfer, arena);
    if (frei) {
      treffer(z, werte, arena, ereignisse);
      griffe(z, werte, arena, ereignisse);
      gewitter(z, werte, arena, ereignisse);
      if (z.brocken.length) rammt(z, werte, arena, ereignisse);
      if (bau.schiff) { ueberrollt(z, werte, arena, ereignisse); brennt(z, werte, arena, ereignisse); }
      if (bau.burg) burgnacht(z, werte, arena, ereignisse);
      for (const k of z.kaempfer) if (k.leben <= 0 && !k.ausSeit) k.ausSeit = z.schritt;
      const uebrig = z.kaempfer.filter((k) => k.leben > 0);
      if (new Set(uebrig.map((k) => z.teams[z.kaempfer.indexOf(k)])).size < 2) {
        z.phase = Phase.Vorbei;
        z.phaseZeit = 0;
        z.sieger = uebrig[0] ? z.kaempfer.indexOf(uebrig[0]) : -1;
        ereignisse.push({ art: 'vorbei', wer: z.sieger });
      }
    } else if (z.phase === Phase.Vorbei) {
      const s = z.kaempfer[z.sieger];
      // Wer im Moment des Sieges selbst abstürzt, kommt sofort zurück
      if (s && s.boden < 0 && s.kante < 0 && s.lage !== Lage.Erscheinen && (s.y < -700 || nass(z, arena, s, 200))) {
        Object.assign(s, neuerKaempfer(arena), { leben: s.leben, prozent: s.prozent, x: arena.burg ? -3600 : 0, y: arena.erscheint, boden: -1, lage: Lage.Erscheinen });
        ereignisse.push({ art: 'erscheinen', wer: z.sieger });
      }
      if (s && s.boden >= 0 && s.vx === 0 && s.lage === Lage.Stehen) wechsle(s, Lage.Sieg);
    }
  }
  return ereignisse;
}

/** Steckt jemand so tief im Wasser? */
function nass(z: Zustand, arena: Arena, k: Kaempfer, tief: number): boolean {
  return !!arena.dreht && k.y < wasserstand(z, k.x) - tief;
}

/** Aufzüge und Drehscheibe nehmen mit, wer darauf steht, hängt oder liegt. Verschwindet die Fläche, fällt man. */
function fahreMit(z: Zustand, arena: Arena): void {
  for (const k of z.kaempfer) {
    const p = arena.plattformen[k.boden];
    // Auch wer geschoben oder gehalten wird, bleibt mit den Füßen auf dem Hügel
    if (p?.profil && !(k.lage === Lage.Gehalten && k.partner >= 0)) k.y = hoeheBei(p, k.x);
    if (p?.weg) {
      loese(k, z.kaempfer);
      k.boden = -1;
      k.vy = 0;
      if (reitet(k)) continue;
      k.angriff = -1;
      k.laedt = k.ladung = k.zielGross = k.zielRest = 0;
      if (k.lage !== Lage.Getroffen) wechsle(k, Lage.Luft);
    } else if (p?.fahrt) {
      k.x += p.fahrt.x;
      k.y = p.oben;
      // Das Felstor hält auf, während die Scheibe darunter weiterläuft
      if (p.scheibe) k.x = begrenze(k.x, -SCHEIBE.halb + SCHEIBE.tor, SCHEIBE.halb - SCHEIBE.tor);
    }
    const q = arena.plattformen[k.kante >> 1];
    if (k.kante >= 0 && q?.fahrt) {
      const seite = k.kante & 1;
      if (q.weg || q.griff?.[seite] === false) lasseLos(k);
      else if (k.lage === Lage.Haengen) { k.x += q.ecken?.[seite] ?? q.fahrt.x; k.y += q.fahrt.y; }
    }
  }
  for (const g of z.geschosse) {
    const p = arena.plattformen[g.liegt];
    if (!p?.fahrt) continue;
    if (p.weg || g.x + p.fahrt.x > p.rechts) g.liegt = -1;
    else { g.x = Math.max(g.x + p.fahrt.x, p.links); g.y = p.oben; }
  }
}

/** Wer sich zu nah kommt, schiebt sich sanft auseinander. */
function draengle(alle: Kaempfer[], arena: Arena): void {
  for (let i = 0; i < alle.length; i++) {
    for (let j = i + 1; j < alle.length; j++) {
      const a = alle[i]!, b = alle[j]!;
      if (a.boden < 0 || a.boden !== b.boden || a.partner >= 0 || b.partner >= 0 || rollt(a) || rollt(b) || a.versteckt > 0 || b.versteckt > 0 || reitet(a) || reitet(b) || a.starre > 0 || b.starre > 0) continue;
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
function treffer(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const alle = z.kaempfer;
  const liste: Hieb[] = [];
  alle.forEach((k, von) => {
    if (k.lage !== Lage.Angriff || k.laedt > 0 || k.starre > 0 || k.versteckt > 0) return;
    const wk = werte[von] ?? werte[0];
    const s = wk && spezialVon(k, wk), voll = s ?? wk?.angriffe[k.angriff];
    // Mehrfachtreffer: In jedem Takt trifft es wieder jeden, der letzte ist der starke
    const takt = s?.folge ? k.zeit - s.anlauf - 1 : 0, letzter = !s?.folge || takt >= s.aktiv - (s.aktiv % s.folge.alle || s.folge.alle);
    if (s?.folge && takt % s.folge.alle === 0) k.getroffen = 0;
    const amBoden = voll?.sturz && k.zeit > voll.anlauf + voll.aktiv ? voll.sturz.aufprall : undefined;
    const a = voll && amBoden ? { ...voll, ...amBoden, anlauf: voll.anlauf + voll.aktiv, aktiv: AUFPRALL_DAUER } : voll && s?.folge && !letzter ? { ...voll, ...s.folge } : voll;
    if (!a || a.schaden === 0 || k.zeit <= a.anlauf || k.zeit > a.anlauf + a.aktiv) return;
    const links = k.x + (k.blick > 0 ? a.kasten[0] : -a.kasten[1]);
    const rechts = k.x + (k.blick > 0 ? a.kasten[1] : -a.kasten[0]);
    const unten = k.y + a.kasten[2], oben = k.y + a.kasten[3];
    alle.forEach((o, auf) => {
      const bit = 1 << auf;
      if (verbuendet(z, auf, von) || (k.getroffen & bit) || unverwundbar(o)) return;
      const w = werte[auf] ?? werte[0];
      if (!w || o.x + halbVon(w) < links || o.x - halbVon(w) > rechts || fussVon(o) + hoeheVon(o, w) < unten || fussVon(o) > oben) return;
      k.getroffen |= bit;
      const schaden = a.schaden + ((a.schaden * KAMPF.ladeBonus * k.ladung) / (100 * KAMPF.ladenHoechstens) | 0);
      const richtung = a.beidseitig ? (o.x === k.x ? k.blick : o.x > k.x ? 1 : -1) : k.blick;
      liste.push({
        fern: !!s?.folge, von, auf, a, schaden, richtung, angriff: k.angriff,
        x: (Math.max(links, o.x - halbVon(w)) + Math.min(rechts, o.x + halbVon(w))) >> 1,
        // Der Treffer blitzt am sichtbaren Körper auf, nicht über einem kleinen Kopf
        y: Math.min((Math.max(unten, fussVon(o)) + Math.min(oben, fussVon(o) + w.hoehe)) >> 1, fussVon(o) + (w.bildHoehe ?? w.hoehe) - 100),
      });
    });
  });
  for (const t of liste) {
    if (!blocke(alle[t.auf]!, alle[t.von]!, t, ereignisse)) schleudere(z, t, (werte[t.auf] ?? werte[0])!, arena, ereignisse);
  }
}

export interface Hieb {
  /** Aus der Ferne: Wer geworfen hat, spürt nichts vom Aufprall. */
  fern?: boolean;
  von: number; auf: number; a: Pick<Angriff, 'stoss' | 'basis' | 'wachs' | 'kombo'>; schaden: number; richtung: number; angriff: number; x: number; y: number;
}

/** Wie viel Prozent des Schadens diese Figur in diesem Modus einsteckt. */
export function einsteckt(z: Zustand, w: FigurWerte): number {
  let parteien = 0;
  z.teams.forEach((t, i) => { if (z.teams.indexOf(t) === i) parteien++; });
  if (!w.steckt) return 100;
  if (parteien > 2) return w.steckt[parteien === z.teams.length ? Math.min(parteien, 6) - 3 : 4]!;
  const alle = z.teams.length, gleichViele = z.teams.filter((t) => t === z.teams[0]).length * 2 === alle;
  return gleichViele && (alle === 4 || alle === 6) ? w.steckt[alle === 4 ? 5 : 6]! : 100;
}

/** Der Getroffene nimmt Schaden und fliegt. Gilt für Schläge und Würfe. */
export function schleudere(z: Zustand, t: Hieb, w: FigurWerte, arena: Arena, ereignisse: Ereignis[]): void {
  const alle = z.kaempfer, o = alle[t.auf]!, k = alle[t.von]!;
  const kt = o.lage === Lage.Angriff ? spezialVon(o, w)?.kontert : undefined;
  if (kt && t.von !== t.auf && o.zeit >= kt[0] && o.zeit <= kt[1]) {
    ereignisse.push({ art: 'konter', wer: t.auf, von: t.von, x: t.x, y: t.y });
    // Aus der Ferne zerschlägt sie nur das Geschoss, sonst dreht sie sich zum Angreifer und schlägt zurück
    if (Math.abs(k.x - o.x) > 2600) { o.starre = 3; return; }
    o.blick = k.x < o.x ? -1 : 1;
    o.zeit = kt[2];
    o.getroffen = 0;
    o.ladung = Math.min(t.schaden * KONTER.ladung, KAMPF.ladenHoechstens);
    o.starre = KONTER.starre;
    k.starre = Math.max(k.starre, KONTER.starre + 5);
    ladeAuf(o, t.auf, SUPER.perfekt, ereignisse);
    return;
  }
  if (z.beute === t.auf && t.von !== t.auf) {
    // In den Drachenkrallen: Man kann ihn verprügeln, aber nicht herausschlagen
    const n = Math.max(1, (t.schaden * GREIFER.treffer / 100) | 0);
    o.prozent = Math.min(o.prozent + n, 999);
    if (o.prozent >= w.rauswurfAb && o.amEnde === 0) o.amEnde = 1;
    if (!t.fern) k.starre = Math.max(k.starre, 5);
    ladeBeide(z, t.von, t.auf, n, t.angriff, ereignisse);
    ereignisse.push({ art: 'panzer', wer: t.auf, von: t.von, x: t.x, y: t.y, schaden: n });
    return;
  }
  loese(o, alle);
  const teil = einsteckt(z, w);
  if (teil !== 100 && t.von !== t.auf) {
    const voll = t.schaden * teil + o.restSchaden;
    o.restSchaden = voll % 100;
    t = { ...t, schaden: (voll / 100) | 0 };
  }
  if (arena.burg) {
    if (z.besetzt === t.von && t.von !== t.auf && z.besetztIn === 0) { z.besetzt = t.auf; ereignisse.push({ art: 'spuk', wer: t.auf, was: 'geistWeiter', x: o.x, y: o.y, zahl: t.von }); }
    if (t.von !== t.auf && istNacht(z) && imMondschein(z, k.x)) t = { ...t, schaden: (t.schaden * MONDSCHEIN.staerker / 100) | 0 };
    o.fessel = 0;
  }
  o.serie = o.lage === Lage.Getroffen && o.betaeubt > 0 ? o.serie + 1 : 1;
  // Geschosse und Mehrfachtreffer nutzen nichts ab, sonst fiele man mitten aus einem Strahl oder Wirbel heraus
  if (!t.fern) { o.kette += o.kettenSchlag === t.angriff ? KAMPF.ketteGleich : 1; o.kettenSchlag = t.angriff; }
  const raus = o.amEnde > 0 || o.prozent >= w.rauswurfAb;
  const p = o.lage === Lage.Angriff ? spezialVon(o, w)?.panzer : undefined;
  if (p && !raus && o.zeit >= p[0] && o.zeit <= p[1] && t.schaden <= p[2]) {
    o.prozent = Math.min(o.prozent + t.schaden, 999);
    if (o.prozent >= w.rauswurfAb) o.amEnde = 1;
    o.starre = 3;
    if (!t.fern) k.starre = Math.max(k.starre, 6);
    ladeBeide(z, t.von, t.auf, t.schaden, t.angriff, ereignisse);
    ereignisse.push({ art: 'panzer', wer: t.auf, von: t.von, x: t.x, y: t.y, schaden: t.schaden });
    return;
  }
  // Schwerelos wirft sie erst ein kräftiger Treffer vom Mond, leichte lassen ihn nur früher vergehen
  if (reitet(o) && schwerelos(z) && !raus && t.schaden < MOND.haeltAus && o.zielRest > MOND.kostet) {
    o.prozent = Math.min(o.prozent + t.schaden, 999);
    if (o.prozent >= w.rauswurfAb) o.amEnde = 1;
    o.zielRest -= MOND.kostet;
    if (!t.fern) k.starre = Math.max(k.starre, 6);
    ladeBeide(z, t.von, t.auf, t.schaden, t.angriff, ereignisse);
    ereignisse.push({ art: 'panzer', wer: t.auf, von: t.von, x: t.x, y: t.y, schaden: t.schaden });
    return;
  }
  // Heruntergeschlagen: Der Mond zerplatzt unter ihr
  if (reitet(o)) platze(o, t.auf, ereignisse);
  const ladung = t.fern ? 0 : k.ladung;
  o.prozent = Math.min(o.prozent + t.schaden, 999);
  // Endlos geht das nicht: Nach ein paar Treffern am Stück zählt wieder der echte Schaden
  const hilft = z.kombosImmer > 0 && t.a.kombo !== undefined && o.serie <= KAMPF.komboHoechstens;
  o.gebannt = hilft ? 1 : 0;
  const wie = hilft ? t.a.kombo! : o.prozent;
  const voll = t.a.basis + ((wie * t.a.wachs) / 100 | 0) + ((t.a.basis * KAMPF.ladeBonus * ladung) / (200 * KAMPF.ladenHoechstens) | 0);
  const mond = arena.burg && !hilft && istNacht(z) && imMondschein(z, o.x) ? MONDSCHEIN.weiter : 100;
  const wucht = raus ? KAMPF.rauswurfTempo : Math.min((voll * 2 * mond / (100 + (hilft ? KAMPF.komboGewicht : w.gewicht))) | 0, KAMPF.wuchtHoechstens);
  const starre = raus ? KAMPF.starreHoechstens : Math.min(KAMPF.starreGrund + (t.schaden >> 1), KAMPF.starreHoechstens);
  if (!t.fern) k.starre = Math.max(k.starre, starre);
  o.starre = starre;
  o.seiteFrei = 1;
  o.hilflos = 0;
  o.fliegt = 0;
  o.spezialVorgemerkt = 0;
  o.kante = -1;
  o.angriff = -1;
  o.laedt = 0;
  o.ladung = 0;
  o.zielGross = o.zielRest = 0;
  o.schnellfall = 0;
  o.durchfallen = 0;
  o.gnade = 0;
  o.sprungVorgemerkt = 0;
  o.angriffVorgemerkt = 0;
  o.doppelsprungFrei = w.luftspruenge;
  o.luftAusweichenFrei = 1;
  o.schildVorgemerkt = 0;
  o.kantenGriffe = 0;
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
  o.betaeubt = Math.min(KAMPF.betaeubtGrund + ((wucht / KAMPF.betaeubtTeiler) | 0), KAMPF.betaeubtHoechstens) + (hilft ? KAMPF.komboZeit : 0);
  // Je länger die Schlagfolge, desto schneller kann man sich wieder wehren. Abwechslung hält länger als immer derselbe Schlag
  if (o.kette > KAMPF.ketteFrei && !raus) o.betaeubt = Math.max(1, (o.betaeubt * Math.max(KAMPF.ketteMindestens, 100 - (o.kette - KAMPF.ketteFrei) * KAMPF.ketteJe) / 100) | 0);
  o.amEnde = raus ? 2 : o.prozent >= w.rauswurfAb ? 1 : 0;
  if (raus) freieBahn(o, arena);
  wechsle(o, Lage.Getroffen);
  ereignisse.push({ art: 'treffer', wer: t.auf, von: t.von, x: t.x, y: t.y, schaden: t.schaden, wucht, angriff: t.angriff, stossX: o.vx, stossY: o.vy, raus });
  ladeBeide(z, t.von, t.auf, t.schaden, t.angriff, ereignisse);
}

/** Werte des laufenden Spezialangriffs. */
export function spezialVon(k: Kaempfer, w: FigurWerte): Spezial | undefined {
  return k.angriff >= Schlag.SpezialStand ? w.spezial[k.angriff - Schlag.SpezialStand] : undefined;
}

/** Feuert Beepbob gerade seinen Plasmastrahl? */
export function strahlt(k: Kaempfer, w: FigurWerte): boolean {
  const s = k.lage === Lage.Angriff ? spezialVon(k, w) : undefined;
  return !!s?.strahl && k.zeit > s.anlauf && k.zeit <= s.anlauf + s.aktiv;
}

/** Der Stampfer, der gerade läuft. */
function sturzVon(k: Kaempfer, w: FigurWerte): Angriff | undefined {
  const a = k.lage === Lage.Angriff ? spezialVon(k, w) ?? w.angriffe[k.angriff] : undefined;
  return a?.sturz ? a : undefined;
}
/** Rast gerade senkrecht nach unten. */
export function stuerzt(k: Kaempfer, w: FigurWerte): boolean {
  const a = k.boden < 0 ? sturzVon(k, w) : undefined;
  return !!a && k.zeit > a.anlauf && k.zeit <= a.anlauf + a.aktiv;
}

/** Halbe Breite, in der die Figur zu treffen ist. */
export const halbVon = (w: FigurWerte): number => w.trefferHalb ?? w.halbeBreite;
/** So hoch ist die Figur gerade zu treffen. */
export function hoeheVon(k: Kaempfer, w: FigurWerte): number {
  const f = k.lage === Lage.Angriff ? spezialVon(k, w)?.flach : undefined;
  return f && k.zeit >= f[0] && k.zeit <= f[1] ? Math.min(800, w.hoehe) : w.hoehe;
}

function rollt(k: Kaempfer): boolean {
  return k.lage === Lage.Rolle || k.lage === Lage.Ausweichen;
}

/** Dauer und unverwundbare Zeit des laufenden Ausweichens. Müdigkeit verlängert und verspätet. */
export function ausweichZeiten(k: Kaempfer): { dauer: number; von: number; bis: number } {
  const a = k.lage === Lage.Rolle ? AUSWEICHEN.rolle : k.lage === Lage.Ausweichen ? AUSWEICHEN.stelle : k.weichtAus ? AUSWEICHEN.luftGezielt : AUSWEICHEN.luft;
  const m = Math.max(0, k.muede - 1);
  return { dauer: a.dauer + m * 3, von: a.von + ((m * 3 / 4) | 0), bis: a.bis - m };
}

export function unverwundbar(k: Kaempfer): boolean {
  if (k.schutz > 0 || k.versteckt > 0 || k.lage === Lage.Besiegt || k.lage === Lage.Erscheinen || k.lage === Lage.Liegen) return true;
  // Wer wirft, ist geschützt, damit der Wurf nicht mittendrin abreißt
  if (k.lage === Lage.Werfen) return k.partner >= 0;
  if (!rollt(k) && k.lage !== Lage.LuftAusweichen) return false;
  const a = ausweichZeiten(k);
  return k.zeit >= a.von && k.zeit <= a.bis;
}

/** Fängt der Schild den Schlag ab? */
export function blocke(o: Kaempfer, k: Kaempfer, t: Hieb, ereignisse: Ereignis[]): boolean {
  const perfekt = o.lage === Lage.Senken && o.zeit <= SCHILD.perfekt;
  if (!perfekt && o.lage !== Lage.Schild) return false;
  const starre = Math.min(KAMPF.starreGrund + (t.schaden >> 1), KAMPF.starreHoechstens);
  o.starre = starre;
  if (!t.fern) k.starre = Math.max(k.starre, starre + (perfekt ? SCHILD.perfektStarre : 0));
  ereignisse.push({ art: 'block', wer: t.auf, von: t.von, x: t.x, y: t.y, schaden: t.schaden, angriff: t.angriff, perfekt });
  if (perfekt) {
    if (o !== k) ladeAuf(o, t.auf, SUPER.perfekt, ereignisse);
    o.vx = 0;
    wechsle(o, Lage.Stehen);
    return true;
  }
  o.schild -= t.schaden * SCHILD.jeSchaden;
  const art = t.angriff >= Schlag.SpezialStand ? 0 : t.angriff >= Schlag.WuchtSeite ? 1 : t.angriff >= Schlag.LuftNeutral ? 2 : 0;
  o.betaeubt = 2 + ((t.schaden * 80 * SCHILD.bindet[art]!) / 10000 | 0);
  o.vx = t.richtung * (45 + t.schaden * 6);
  if (o.schild <= 0) brich(o, t.auf, ereignisse);
  return true;
}

function brich(k: Kaempfer, wer: number, ereignisse: Ereignis[]): void {
  k.schild = SCHILD.nachBruch;
  k.betaeubt = SCHILD.benommen;
  wechsle(k, Lage.Benommen);
  ereignisse.push({ art: 'schildbruch', wer });
}

/** Löst einen Griff auf, egal von welcher Seite. */
function loese(k: Kaempfer, alle: readonly Kaempfer[]): void {
  const o = alle[k.partner];
  k.partner = -1;
  if (!o) return;
  o.partner = -1;
  // Wer hochgehoben war, fällt von dort oben herunter
  for (const [q, h] of [[k, o], [o, k]] as const) if (q.lage === Lage.Gehalten && h.gehoben > 0) { q.boden = -1; q.vy = 0; }
  k.gehoben = o.gehoben = 0;
  if (o.lage === Lage.Gehalten || o.lage === Lage.Halten) wechsle(o, o.boden >= 0 ? Lage.Stehen : Lage.Luft);
}

/** Zupacken, festhalten und werfen. Läuft nach den Schlägen: Wer beim Greifen getroffen wird, packt nicht mehr zu. */
function griffe(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[]): void {
  const alle = z.kaempfer;
  const paare: [Kaempfer, number, Kaempfer, number][] = [];
  alle.forEach((k, von) => {
    if (k.lage !== Lage.Greifen || k.starre > 0 || k.zeit <= GRIFF.anlauf || k.zeit > GRIFF.anlauf + GRIFF.aktiv) return;
    const [hinten, vorn, unten, oben] = GRIFF.kasten as [number, number, number, number];
    const links = k.x + (k.blick > 0 ? hinten : -vorn), rechts = k.x + (k.blick > 0 ? vorn : -hinten);
    alle.forEach((o, auf) => {
      const w = werte[auf] ?? werte[0];
      if (verbuendet(z, auf, von) || !w || o.boden !== k.boden || o.boden < 0 || o.griffSperre > 0 || o.partner >= 0 || unverwundbar(o) || reitet(o) || o.lage === Lage.Getroffen) return;
      if (o.x + halbVon(w) < links || o.x - halbVon(w) > rechts || o.y + w.hoehe < k.y + unten || o.y > k.y + oben) return;
      paare.push([k, von, o, auf]);
    });
  });
  // Greifen beide im selben Moment, prallen sie ab
  const strittig = paare.filter(([, von, , auf], i) => paare.some(([, v, , a], j) => i !== j && (v === auf || a === von || a === auf || v === von)));
  if (strittig.length) {
    for (const [k] of strittig) {
      k.vx = -k.blick * 90;
      k.landeDauer = 16;
      wechsle(k, Lage.Landen);
    }
  }
  for (const [k, von, o, auf] of paare.filter((p) => !strittig.includes(p))) {
    k.partner = auf;
    o.partner = von;
    k.vx = o.vx = o.vy = 0;
    k.halteRest = Math.min(GRIFF.haltenGrund + ((o.prozent * GRIFF.haltenJeProzent) / 100 | 0), GRIFF.haltenHoechstens);
    k.stossPause = GRIFF.stossPause;
    k.gehoben = 0;
    k.angriffVorgemerkt = 0;
    o.angriff = -1;
    o.laedt = o.ladung = o.betaeubt = 0;
    o.sprungVorgemerkt = o.angriffVorgemerkt = o.schildVorgemerkt = 0;
    o.blick = -k.blick;
    wechsle(k, Lage.Halten);
    wechsle(o, Lage.Gehalten);
    ereignisse.push({ art: 'gepackt', wer: auf, von });
  }

  alle.forEach((k, von) => {
    const o = alle[k.partner];
    if (!o || (k.lage !== Lage.Halten && k.lage !== Lage.Werfen)) return;
    const p = arena.plattformen[k.boden];
    if (!p) { loese(k, alle); return; }
    if (k.lage === Lage.Halten) {
      // Beide bleiben auf der Fläche
      k.x = begrenze(k.x, p.links + (k.blick < 0 ? GRIFF.abstand : 0), p.rechts - (k.blick > 0 ? GRIFF.abstand : 0));
      k.gehoben = begrenze(k.zeit - HEBEN.packt, 0, HEBEN.schritte);
      const wo = halteort((werte[von] ?? werte[0])!, (werte[k.partner] ?? werte[0])!, k.gehoben, GRIFF.abstand);
      o.x = k.x + k.blick * wo.vorn;
      o.y = k.y + wo.hoch;
      if (k.halteRest > 0) return;
      // Losgerissen landet er vor dem anderen auf den Füßen
      o.x = k.x + k.blick * GRIFF.abstand;
      o.y = p.profil ? hoeheBei(p, o.x) : k.y;
      k.gehoben = 0;
      loese(k, alle);
      for (const q of [k, o]) {
        q.griffSperre = GRIFF.sperre;
        q.vx = -q.blick * 100;
        q.landeDauer = 14;
        wechsle(q, Lage.Landen);
      }
      ereignisse.push({ art: 'losgerissen', wer: alle.indexOf(o), von });
      return;
    }
    const w = (werte[von] ?? werte[0])!.wuerfe[k.angriff - Schlag.WurfVorn];
    if (!w) { loese(k, alle); return; }
    // Bahn durch drei Punkte, damit man den Schwung sieht
    const n = w.anlauf, t = Math.min(k.zeit, n), halb = n * n;
    const a = (n - t) * (n - 2 * t), b = 4 * t * (n - t), c = t * (2 * t - n);
    // Los geht es dort, wo er gerade gehalten wird. Das Ende der Bahn ist immer gleich, davon hängt der Flug ab
    const wo = halteort((werte[von] ?? werte[0])!, (werte[k.partner] ?? werte[0])!, k.gehoben, GRIFF.abstand);
    const mitte = Math.max(w.bahn[1], k.angriff === Schlag.WurfTief ? wo.hoch : k.angriff === Schlag.WurfHoch ? wo.hoch - 700 : (wo.hoch + w.bahn[3]) >> 1);
    o.boden = -1;
    o.x = k.x + k.blick * (((wo.vorn * a + w.bahn[0] * b + w.bahn[2] * c) / halb) | 0);
    o.y = k.y + Math.max(0, ((wo.hoch * a + mitte * b + w.bahn[3] * c) / halb) | 0);
    if (k.zeit < n) return;
    const auf = k.partner;
    k.partner = o.partner = -1;
    k.gehoben = 0;
    o.griffSperre = GRIFF.sperre;
    schleudere(z, { von, auf, a: w, schaden: w.schaden, richtung: k.blick, angriff: k.angriff, x: o.x, y: o.y + 900 }, (werte[auf] ?? werte[0])!, arena, ereignisse);
  });
}

/** Richtet den Flug hinaus so aus, dass kein Haus im Weg steht. */
function freieBahn(o: Kaempfer, arena: Arena): void {
  // Zwischen den Klippen gibt es nur einen Weg: nach oben
  if (zerteilt(arena) && o.y < 900 && Math.abs(o.x) < 11800) { o.vy = Math.max(Math.abs(o.vy), Math.abs(o.vx)); return; }
  for (const p of arena.plattformen) {
    if (p.durchlaessig) continue;
    if (o.y >= p.oben) {
      if (o.x >= p.links && o.x <= p.rechts) o.vy = Math.abs(o.vy);
    } else o.vx = Math.abs(o.vx) * (o.x * 2 < p.links + p.rechts ? -1 : 1);
  }
}

/** Dreht um, auch mitten im Schlag: beim Ausholen dreht er sich mit, beim Ausklingen bricht er ab. */
function drehe(k: Kaempfer, x: number, w: FigurWerte): void {
  if (k.boden < 0 && k.lage !== Lage.Angriff) return;
  // Zählt auch, wenn die Richtung nur kurz zusammen mit der Taste angetippt war
  const r = Math.abs(x) >= 40 ? x : k.angriffVorgemerkt > 0 || k.spezialVorgemerkt > 0 ? k.merkX : 0;
  if (Math.abs(r) < 40 || r * k.blick > 0) return;
  if (k.lage === Lage.Landen || (k.lage === Lage.Greifen && k.zeit <= UMDREHEN.griff)) {
    k.blick = -k.blick;
    return;
  }
  if (k.lage !== Lage.Angriff || k.angriff === Schlag.Super) return;
  const spezial = spezialVon(k, w), a = spezial ?? w.angriffe[k.angriff];
  // In der Luft trifft „zurück“ nach hinten, dort drehen sich nur Spezialangriffe
  if (!a || (k.boden < 0 && !spezial)) return;
  const wucht = k.angriff >= Schlag.WuchtSeite && k.angriff <= Schlag.WuchtTief;
  if (k.laedt > 0 || (wucht ? k.zeit * 100 <= a.anlauf * UMDREHEN.wuchtBis : k.zeit <= a.anlauf - UMDREHEN.vorTreffer)) {
    // Ein Sturm, der schon läuft, bleibt in seiner Richtung
    if (spezial?.sturm && k.zeit >= spezial.sturm[0]) return;
    k.blick = -k.blick;
    return;
  }
  if (spezial || k.boden < 0 || a.sturz) return;
  const danach = k.zeit - a.anlauf - a.aktiv;
  const ab = wucht || k.angriff === Schlag.Lauf ? UMDREHEN.schwer : k.getroffen ? UMDREHEN.getroffen : UMDREHEN.daneben;
  if (danach <= 0 || danach * 100 < a.ende * ab) return;
  k.blick = -k.blick;
  k.angriff = -1;
  k.ladung = 0;
  k.vx = (k.vx / 2) | 0;
  wechsle(k, Lage.Stehen);
}

/** Rennt die Figur schnell genug für den Laufangriff? Schwere erreichen `laufAb` nie, bei ihnen zählt volles eigenes Tempo nach kurzem Anlauf. */
function imLauf(k: Kaempfer, lauftempo: number): boolean {
  if (k.lage !== Lage.Rennen) return false;
  const tempo = k.vx * k.blick, voll = ((BODEN.renntempo * lauftempo) / 100) | 0;
  return voll > BODEN.laufAb ? tempo > BODEN.laufAb : tempo >= voll && k.zeit >= BODEN.laufAnlauf;
}
/** Welcher Angriff passt zu Stick und Lage? */
function waehleAngriff(k: Kaempfer, x: number, y: number, lauftempo: number): number {
  if (y >= EINGABE.runterAb && Math.abs(y) >= Math.abs(x)) return k.boden >= 0 ? Schlag.Hoch : Schlag.LuftHoch;
  if (y <= -EINGABE.runterAb && Math.abs(y) >= Math.abs(x)) return k.boden >= 0 ? Schlag.Tief : Schlag.LuftTief;
  const vor = x * k.blick;
  if (k.boden < 0) return vor >= 40 ? Schlag.LuftVorn : vor <= -40 ? Schlag.LuftHinten : Schlag.LuftNeutral;
  if (Math.abs(x) < 40) return Schlag.Leicht;
  return imLauf(k, lauftempo) ? Schlag.Lauf : Schlag.Seite;
}

/** Welcher Spezialangriff passt zum Stick? -1, wenn er gerade nicht geht. */
function waehleSpezial(k: Kaempfer, x: number, y: number): number {
  if (Math.abs(y) >= EINGABE.runterAb && Math.abs(y) >= Math.abs(x)) return y > 0 ? Schlag.SpezialHoch : k.boden >= 0 ? Schlag.SpezialTief : Schlag.SpezialSturz;
  if (Math.abs(x) < 40) return Schlag.SpezialStand;
  return k.boden >= 0 || k.seiteFrei > 0 ? Schlag.SpezialSeite : -1;
}

/** Auf dem Mond: lenken, hüpfen, mit hoch und runter die Größe ändern. Angriff oder Spezial lässt ihn platzen. */
function reite(k: Kaempfer, wer: number, x: number, y: number, [von, dauer]: readonly [number, number], neu: number, w: FigurWerte, schwebt: boolean, ereignisse: Ereignis[]): void {
  if (k.zeit === von && k.zielGross === 0) {
    k.zielGross = MOND.keim;
    k.zielRest = dauer;
    // Rollt nur los, wohin der Stick zeigt. Von allein ginge es am Rand sofort in die Tiefe
    k.zielX = Math.abs(x) >= 40 ? k.blick * 90 : 0;
    k.getroffen = 0;
    k.doppelsprungFrei = w.luftspruenge;
    ereignisse.push({ art: 'mondritt', wer });
  }
  if (k.zielRest <= 0) return;
  if (dauer - k.zielRest < MOND.waechst) k.zielGross += ((MOND.anfang - MOND.keim) / MOND.waechst) | 0;
  // Schwerelos fliegt man mit hoch und runter, die Größe bleibt
  else if (!schwebt) k.zielGross = begrenze(k.zielGross + (y >= 40 ? MOND.wechsel : y <= -40 ? -MOND.wechsel : 0), MOND.kleinster, MOND.groesster);
  const [schnell, traege] = MOND.tempo, tempo = schnell - (((schnell - traege) * Math.max(0, k.zielGross - MOND.kleinster)) / (MOND.groesster - MOND.kleinster) | 0);
  // `zielX` ist beim Ritt das Rolltempo
  k.zielX = naehere(k.zielX, (tempo * x / 100) | 0, x === 0 ? 3 : MOND.schwung);
  k.vx = k.zielX;
  if (Math.abs(x) >= 40) k.blick = x > 0 ? 1 : -1;
  if (k.sprungVorgemerkt > 0) {
    k.sprungVorgemerkt = 0;
    if (k.boden >= 0) {
      k.boden = -1;
      k.vy = MOND.sprung;
      ereignisse.push({ art: 'sprung', wer });
    } else if (schwebt) k.vy = Math.max(k.vy, SCHWEBEN.abheben);
    else if (k.doppelsprungFrei > 0) {
      // Ihre Luftsprünge hat sie auch auf dem Mond
      k.doppelsprungFrei--;
      k.vy = MOND.luftsprung;
      ereignisse.push({ art: 'doppelsprung', wer });
    } else k.zielRest = 1; // Keiner mehr übrig: Der Mond platzt und wirft sie hoch
  }
  k.zielRest--;
  if (dauer - k.zielRest > MOND.waechst + 4 && neu & (Taste.Angriff | Taste.Spezial)) k.zielRest = 0;
  if (k.zielRest > 0) k.zeit = von;
  k.angriffVorgemerkt = k.spezialVorgemerkt = k.schildVorgemerkt = 0;
}

export function reitet(k: Kaempfer): boolean {
  return k.zielRest > 0 && k.lage === Lage.Angriff;
}
/** Halber Durchmesser des Mondes, auf dem jemand reitet. `y` ist dabei der Punkt, an dem der Mond den Boden berührt. */
export function mondRadius(k: Kaempfer): number {
  return (MOND.halb * k.zielGross / 100) | 0;
}
/** Wo die Füße wirklich sind: beim Ritt oben auf dem Mond. */
export function fussVon(k: Kaempfer): number {
  return reitet(k) ? k.y + mondRadius(k) * 2 : k.y;
}
/** Der Mond zerplatzt, die Reiterin steht dort in der Luft, wo sie eben noch oben stand. */
function platze(k: Kaempfer, wer: number, ereignisse: Ereignis[]): void {
  ereignisse.push({ art: 'mond', wer, x: k.x, y: k.y, gross: k.zielGross });
  k.y += mondRadius(k) * 2;
  k.boden = -1;
  k.zielGross = k.zielRest = 0;
}

/** Der Mond überrollt alles, was ihm im Weg steht, und reißt zum Schluss alles ringsum mit. */
function ritt(z: Zustand, werte: readonly FigurWerte[], arena: Arena, ereignisse: Ereignis[], kampf: boolean): void {
  z.kaempfer.forEach((k, von) => {
    if (k.lage !== Lage.Angriff || k.zielGross === 0 || k.starre > 0) return;
    const ende = k.zielRest === 0, r = mondRadius(k), mitte = k.y + r, weit = ende ? (r * MOND.welle / 100) | 0 : r;
    const kraft = 100 - (((100 - MOND.schwaechster) * Math.max(0, k.zielGross - MOND.kleinster)) / (MOND.groesster - MOND.kleinster) | 0);
    const a = ende ? MOND.platzt : MOND.rollt, hieb = { ...a, wachs: (a.wachs * kraft / 100) | 0 };
    if (ende || k.zielRest % MOND.takt === 0) k.getroffen = 0;
    const blick = k.zielX < 0 ? -1 : 1;
    if (ende) platze(k, von, ereignisse);
    if (kampf && (ende || k.zielGross >= MOND.kleinster)) z.kaempfer.forEach((o, auf) => {
      const w = werte[auf] ?? werte[0], fuss = fussVon(o);
      if (!w || (k.getroffen & (1 << auf)) || verbuendet(z, auf, von) || unverwundbar(o)) return;
      // Wer schon oben auf Höhe der Reiterin ist, wird nicht überrollt: So kommt man an sie heran
      if (!ende && fuss > k.y + ((r * 3) >> 1)) return;
      // Nächster Punkt des Körpers zur Mitte des Mondes
      const dx = begrenze(k.x, o.x - halbVon(w), o.x + halbVon(w)) - k.x, dy = begrenze(mitte, fuss, fuss + hoeheVon(o, w)) - mitte;
      if (dx * dx + dy * dy > weit * weit) return;
      k.getroffen |= 1 << auf;
      const t: Hieb = { fern: true, von, auf, a: hieb, schaden: (a.schaden * kraft / 100) | 0, richtung: ende ? (o.x >= k.x ? 1 : -1) : blick, angriff: Schlag.Super, x: k.x + dx, y: mitte + dy };
      if (!blocke(o, k, t, ereignisse)) schleudere(z, t, w, arena, ereignisse);
    });
    if (ende) k.vy = 210;
  });
}

/** Bewegung, Wurf und Hub während eines Spezialangriffs. */
function fuehreSpezial(k: Kaempfer, wer: number, x: number, y: number, neu: number, w: FigurWerte, z: Zustand, ereignisse: Ereignis[]): void {
  const s = spezialVon(k, w);
  if (!s) return;
  if (s.wirft !== undefined && k.zeit === s.anlauf + 1) wirf(z, wer, s.wirft, ereignisse);
  if (s.wellen !== undefined && k.boden >= 0 && k.zeit === s.anlauf + s.aktiv + 1) { wirf(z, wer, s.wellen, ereignisse, k.blick); wirf(z, wer, s.wellen, ereignisse, -k.blick); }
  if (s.reitet) reite(k, wer, x, y, s.reitet, neu, w, schwerelos(z), ereignisse);
  if (s.kontert && k.zeit < s.kontert[1]) k.wartet = 2;
  if (s.kontert && k.zeit === s.kontert[3]) k.zeit = s.anlauf + s.aktiv + s.ende;
  if (s.ritter && k.zeit === s.anlauf + 1) ritte(z, wer, s.ritter, ereignisse);
  if (s.lawine && k.zeit === s.anlauf + 1) lawine(z, wer, s.lawine, ereignisse);
  if (s.steht && k.zeit <= s.steht) k.vx = k.vy = 0;
  if (s.strahl && k.zeit === s.anlauf + 1) ereignisse.push({ art: 'strahl', wer, was: 'an' });
  if (s.strahl && k.zeit === s.anlauf + s.aktiv + 1) ereignisse.push({ art: 'strahl', wer, was: 'ende' });
  if (s.hub) {
    // Holt kurz in der Luft Schwung
    if (k.zeit < s.hub[0] && k.boden < 0) k.vy = Math.max(k.vy, -45);
    if (k.zeit === s.hub[0]) {
      if (Math.abs(x) >= 40) k.blick = x > 0 ? 1 : -1;
      k.boden = -1;
      k.gnade = 0;
      k.schnellfall = 0;
      k.doppelsprungFrei = 0;
      k.vy = s.hub[1];
      k.vx = Math.abs(x) >= 40 ? k.blick * s.hub[2] : 0;
      ereignisse.push({ art: 'hub', wer });
    }
  }
  if (s.sturm && k.zeit >= s.sturm[0] && k.zeit <= s.sturm[1]) {
    k.vx = k.blick * s.sturm[2];
    if (k.boden < 0) k.vy = naehere(k.vy, -25, 45);
  }
}

function schlage(k: Kaempfer, wer: number, nummer: number, ereignisse: Ereignis[]): void {
  k.angriff = nummer;
  k.spezialVorgemerkt = 0;
  k.angriffVorgemerkt = 0;
  k.getroffen = 0;
  k.laedt = 0;
  k.ladung = 0;
  k.zielGross = k.zielRest = k.versteckt = 0;
  k.schutz = 0;
  wechsle(k, Lage.Angriff);
  ereignisse.push({ art: 'schlag', wer, angriff: nummer });
}

/** Vorgemerkt ist ein Schlag nach hinten: Der wartet, bis man sich umdrehen kann. */
function willZurueck(k: Kaempfer): boolean {
  return k.merkX * k.blick <= -40;
}

/** Stampfer: fallen bis zum Boden, untertauchen, heilen. Meldet, ob der Rest des Angriffs noch warten muss. */
function fuehreSturz(k: Kaempfer, wer: number, a: Angriff, s: Sturz, w: FigurWerte, ereignisse: Ereignis[]): boolean {
  const unten = a.anlauf + a.aktiv;
  if (k.boden < 0 && k.zeit > a.anlauf && k.zeit <= unten) {
    // Neben der Arena bricht der Sturz ab, damit man sich noch retten kann
    if (k.y < STURZ_ENDE) {
      k.angriff = -1;
      k.vy = -w.fallTempo;
      wechsle(k, Lage.Luft);
      return true;
    }
    if (k.zeit === unten) k.zeit = unten - 1;
    return true;
  }
  if (k.versteckt > 0) {
    const raus = s.taucht! - k.versteckt >= TAUCHEN.mindestens && (k.angriffVorgemerkt > 0 || k.spezialVorgemerkt > 0 || k.sprungVorgemerkt > 0);
    k.versteckt = k.boden < 0 ? 0 : Math.min(k.versteckt - 1, raus ? TAUCHEN.warnung : TAUCHEN.laengstens);
    k.angriffVorgemerkt = k.spezialVorgemerkt = k.sprungVorgemerkt = 0;
    if (k.versteckt > 0) {
      k.zeit = unten;
      return true;
    }
    k.getroffen = 0;
    ereignisse.push({ art: 'auftauchen', wer, x: k.x, y: k.y });
  }
  if (s.heilt && k.zeit === unten + TROST.nach && k.boden >= 0 && k.trost === 0) {
    const menge = Math.min(s.heilt, k.prozent);
    k.prozent -= menge;
    if (k.amEnde === 1 && k.prozent < w.rauswurfAb) k.amEnde = 0;
    k.trost = TROST.pause;
    ereignisse.push({ art: 'heilung', wer, menge });
  }
  return false;
}

/** Läuft in jedem Schritt eines Angriffs. Meldet, ob der Angriff noch andauert. */
function fuehreAngriff(k: Kaempfer, wer: number, tasten: number, w: FigurWerte, ereignisse: Ereignis[]): void {
  const a = spezialVon(k, w) ?? w.angriffe[k.angriff];
  if (!a) {
    k.angriff = -1;
    wechsle(k, k.boden >= 0 ? Lage.Stehen : Lage.Luft);
    return;
  }
  if (a.sturz && fuehreSturz(k, wer, a, a.sturz, w, ereignisse)) return;
  // Tiefer Atemzug: Wer die Taste hält, schreit lauter
  const atem = spezialVon(k, w)?.halten;
  if (atem && k.zeit === 8 && (tasten & Taste.Spezial) && k.ladung < atem) {
    if (k.ladung++ === 0) ereignisse.push({ art: 'laden', wer });
    k.zeit = 7;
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
  if (k.angriff === Schlag.Leicht && k.zeit > a.anlauf + a.aktiv && k.angriffVorgemerkt > 0 && !willZurueck(k)) {
    schlage(k, wer, Schlag.Nachschlag, ereignisse);
    return;
  }
  if (k.boden >= 0 && a.schub && k.zeit === a.anlauf) k.vx += k.blick * a.schub;
  if (k.zeit > a.anlauf + a.aktiv + a.ende) {
    if (k.angriff === Schlag.SpezialHoch && k.boden < 0) k.hilflos = 1;
    k.angriff = -1;
    k.ladung = 0;
    k.zielGross = 0;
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
  z: Zustand,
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
  if (neu & Taste.Schild) k.schildVorgemerkt = (tasten & Taste.Touch ? EINGABE.vormerkenHandy : EINGABE.vormerkenPc) + 1;
  if (neu & Taste.Angriff) k.angriffVorgemerkt = (tasten & Taste.Touch ? EINGABE.vormerkenHandy : EINGABE.vormerkenPc) + 1;
  if (neu & Taste.Spezial) k.spezialVorgemerkt = (tasten & Taste.Touch ? EINGABE.vormerkenHandy : EINGABE.vormerkenPc) + 1;
  if (neu & (Taste.Angriff | Taste.Spezial)) {
    k.merkX = x;
    k.merkY = y;
  }
  // Schild und Spezial zusammen, egal was zuerst kommt
  const beide = Taste.Schild | Taste.Spezial;
  if (k.super >= SUPER.voll && (neu & beide) && (tasten & beide) === beide) k.superVorgemerkt = (tasten & Taste.Touch ? EINGABE.vormerkenHandy : EINGABE.vormerkenPc) + 1;
  k.gehalten = tasten & Taste.Angriff ? Math.min(k.gehalten + 1, 1000) : 0;
  const unten = y <= -EINGABE.runterAb;
  // Antippen: Der Stick war eben noch neutral und ist jetzt ganz unten.
  // Runter mit Angriff oder Spezial ist ein Schlag nach unten und kein Sturz durch die Plattform, auch noch beim Landen
  const tippRunter = unten && k.angriffVorgemerkt === 0 && k.spezialVorgemerkt === 0 && k.seitUnten >= 0 && k.seitUnten <= (tasten & Taste.Touch ? EINGABE.tippFensterHandy : EINGABE.tippFenster);
  if (y > -EINGABE.tot) k.seitUnten = 0;
  else if (unten && tippRunter) k.seitUnten = -1;
  else if (k.seitUnten >= 0) k.seitUnten = Math.min(k.seitUnten + 1, 60);

  if (k.lage === Lage.Besiegt) return;
  // Stillstand beim Treffer: Nur die Eingaben werden weiter gemerkt.
  if (k.starre > 0) {
    k.starre--;
    return;
  }
  if (k.lage === Lage.Getroffen && k.betaeubt > 0) k.kettenZeit = KAMPF.kettePause;
  else if (k.kettenZeit > 0 && --k.kettenZeit === 0) { k.kette = 0; k.kettenSchlag = -1; }
  const flog = k.fliegt;
  k.fliegt = 0;
  k.zeit = Math.min(k.zeit + 1, 1_000_000);
  if (k.superVorgemerkt > 0) k.superVorgemerkt--;
  if (k.schutz > 0) k.schutz--;
  if (k.wartet > 0) k.wartet--;
  if (k.trost > 0) k.trost--;
  if (k.griffSperre > 0) k.griffSperre--;
  if (k.muedeZeit > 0 && --k.muedeZeit === 0) k.muede = 0;
  if (k.lage !== Lage.Schild) k.schild = Math.min(k.schild + SCHILD.erholung, SCHILD.voll);
  const richtungJetzt = (Math.abs(x) >= 50 ? (x > 0 ? 1 : 2) : 0) + (Math.abs(y) >= 50 ? (y > 0 ? 3 : 6) : 0);
  const zappelt = (neu & ~Taste.Touch ? 1 : 0) + (richtungJetzt && richtungJetzt !== k.letzteRichtung ? 1 : 0);
  k.letzteRichtung = richtungJetzt;

  if (z.beute === wer && k.lage === Lage.Gehalten) {
    // In den Krallen des Drachen: Schlagen füllt den Balken, die Richtung ist egal
    if (neu & (Taste.Angriff | Taste.Spezial)) z.befreit += GREIFER.druck;
    else if (tasten & Taste.Angriff) z.befreit += z.schritt % GREIFER.haelt === 0 ? 1 : 0;
    else if (z.schritt % GREIFER.sinkt === 0 && z.befreit > 0) z.befreit--;
    const o = krallenort(z, z.beuteZeit);
    k.x = o.x;
    k.y = o.y;
    k.vx = k.vy = 0;
    if (z.befreit >= GREIFER.voll) {
      ereignisse.push({ art: 'drache', wer, was: 'befreit', x: k.x, y: k.y });
      lasseFallen(z, w);
    }
    return;
  }
  if (k.fessel > 0) {
    // Geisterhände: rütteln, bis sie loslassen
    k.fessel = Math.max(0, k.fessel - 1 - zappelt * HAENDE.ruettelt);
    k.vx = k.vy = 0;
    if (k.fessel === 0) {
      ereignisse.push({ art: 'spuk', wer, was: 'handLos', x: k.x, y: k.y, zahl: 0 });
      k.schutz = Math.max(k.schutz, 24);
      k.angriffVorgemerkt = k.spezialVorgemerkt = k.sprungVorgemerkt = k.schildVorgemerkt = 0;
      wechsle(k, k.boden >= 0 ? Lage.Stehen : Lage.Luft);
    }
    return;
  }
  if (k.lage === Lage.Gehalten) {
    const wer2 = alle[k.partner];
    if (!wer2) wechsle(k, k.boden >= 0 ? Lage.Stehen : Lage.Luft);
    else if (wer2.lage === Lage.Halten) wer2.halteRest -= zappelt * GRIFF.strampeln;
    return;
  }
  if (k.lage === Lage.Halten) {
    halte(k, wer, x, y, alle, ereignisse, z);
    return;
  }
  if (k.lage === Lage.Werfen) {
    k.vx = 0;
    const wurf = w.wuerfe[k.angriff - Schlag.WurfVorn];
    if (k.partner < 0 && (!wurf || k.zeit >= wurf.anlauf + wurf.ende)) {
      if (k.angriff === Schlag.WurfZurueck) k.blick = -k.blick;
      k.angriff = -1;
      wechsle(k, Lage.Stehen);
    }
    return;
  }

  if (k.lage === Lage.Erscheinen) {
    k.vx = 0;
    k.vy = 0;
    // Bei Flut geht es über der Scheibe weiter, sonst fiele man gleich wieder ins Wasser
    const r = z.flutLage ? rettung(arena) : null;
    if (r) k.x = begrenze((r.links + r.rechts) / 2 + (wer % 2 ? 700 : -700) | 0, r.links + 400, r.rechts - 400);
    if (k.zeit < ERSCHEINEN_DAUER) return;
    k.boden = -1;
    if (alle.length > 1) k.schutz = KAMPF.schutzNachErscheinen;
    wechsle(k, Lage.Luft);
  }

  if (k.gerissen > 0) {
    stuerzeAb(z, k, wer, arena, w, ereignisse);
    return;
  }
  const schwebt = schwerelos(z);
  if (schwebt && k.lage !== Lage.Haengen && k.lage !== Lage.Hochziehen) {
    // Ohne Schwerkraft gibt es nichts, was beim Landen wieder frei würde
    k.hilflos = k.schnellfall = 0;
    k.seiteFrei = k.luftAusweichenFrei = 1;
    k.doppelsprungFrei = w.luftspruenge;
    k.kantenGriffe = 0;
    const steht = k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen;
    if (k.boden >= 0 && steht && y >= EINGABE.runterAb && k.angriffVorgemerkt === 0 && k.spezialVorgemerkt === 0) {
      springe(k, SCHWEBEN.abheben);
      ereignisse.push({ art: 'sprung', wer });
    }
  }

  if (k.lage === Lage.Haengen || k.lage === Lage.Hochziehen) {
    anDerKante(k, wer, x, y, arena, w, ereignisse);
    if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;
    if (k.angriffVorgemerkt > 0) k.angriffVorgemerkt--;
    k.spezialVorgemerkt = 0;
    return;
  }
  if (k.kanteSperre > 0) k.kanteSperre--;

  drehe(k, x, w);
  // Beim Druck gezeigt, inzwischen losgelassen: Es gilt die Richtung vom Druck
  const los = Math.abs(x) < 40 && Math.abs(y) < EINGABE.runterAb, sx = los ? k.merkX : x, sy = los ? k.merkY : y;
  const bereit = k.boden >= 0
    ? k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen || k.lage === Lage.Wenden || (k.lage === Lage.Landen && k.zeit >= k.landeDauer)
    : k.lage === Lage.Luft && k.hilflos === 0;
  // Die eine Taste war einen Hauch früher: Was sie begonnen hat, wird noch zum Superangriff
  const nochFrueh = k.zeit <= 4 && k.hilflos === 0 && (k.lage === Lage.LuftAusweichen || (k.lage === Lage.Angriff && k.angriff >= Schlag.SpezialStand && k.angriff !== Schlag.Super));
  if (k.superVorgemerkt > 0 && (bereit || nochFrueh || k.lage === Lage.Senken || (k.lage === Lage.Schild && k.betaeubt === 0))) {
    if (k.lage === Lage.LuftAusweichen) k.luftAusweichenFrei = 1;
    if (Math.abs(x) >= 40) k.blick = x > 0 ? 1 : -1;
    k.super = k.superVorgemerkt = k.schildVorgemerkt = k.sprungVorgemerkt = 0;
    k.schnellfall = 0;
    schlage(k, wer, Schlag.Super, ereignisse);
  }
  // Springen und Schlag im selben Augenblick gedrückt (auch mit einem Daumen): erst abspringen, der Schlag folgt in der Luft
  const erstSpringen = k.boden >= 0 && k.sprungVorgemerkt > 0 && !(tasten & Taste.Schild) && (k.sprungVorgemerkt === k.angriffVorgemerkt || k.sprungVorgemerkt === k.spezialVorgemerkt);
  const spezial = bereit && !erstSpringen && k.lage !== Lage.Angriff && k.spezialVorgemerkt > 0 ? waehleSpezial(k, sx, sy) : -1;
  // Angriff und Schild fast gleichzeitig: Aus dem Schlag wird noch ein Griff
  if (k.boden >= 0 && k.lage === Lage.Angriff && k.laedt === 0 && k.zeit <= 3 && k.angriff <= Schlag.Lauf && (neu & Taste.Schild)) packe(k, wer, 0, ereignisse);
  else if (bereit && k.lage !== Lage.Angriff && k.boden >= 0 && k.angriffVorgemerkt > 0 && (tasten & Taste.Schild)) {
    if (Math.abs(sx) >= 40) k.blick = sx > 0 ? 1 : -1;
    packe(k, wer, 0, ereignisse);
  } else if (bereit && k.lage !== Lage.Angriff && k.boden >= 0 && k.sprungVorgemerkt === 0 && (tasten & Taste.Schild)) {
    k.schildVorgemerkt = 0;
    k.stickFrei = 0;
    k.betaeubt = 0;
    k.schutz = 0;
    wechsle(k, Lage.Schild);
    ereignisse.push({ art: 'schild', wer });
  } else if (spezial >= 0) {
    if (Math.abs(sx) >= 40) k.blick = sx > 0 ? 1 : -1;
    if (spezial === Schlag.SpezialSeite && k.boden < 0) k.seiteFrei = 0;
    schlage(k, wer, spezial, ereignisse);
  } else if (bereit && !erstSpringen && k.lage !== Lage.Angriff && k.angriffVorgemerkt > 0) {
    if (k.boden >= 0 && sx * k.blick <= -40) {
      k.blick = -k.blick;
      // Aus vollem Lauf nicht rückwärts weiterrutschen
      if (k.vx * k.blick < 0) k.vx = (k.vx / 3) | 0;
    }
    schlage(k, wer, waehleAngriff(k, sx, sy, w.lauftempo), ereignisse);
  }

  if (bereit && k.lage === Lage.Luft && k.schildVorgemerkt > 0 && k.luftAusweichenFrei > 0 && k.hilflos === 0) {
    k.luftAusweichenFrei = 0;
    k.schildVorgemerkt = 0;
    const l = Math.max(Math.abs(x), Math.abs(y));
    k.weichtAus = l >= 50 ? 1 : 0;
    if (k.weichtAus) {
      // Schräg nicht schneller als gerade
      const t = Math.abs(x) >= 50 && Math.abs(y) >= 50 ? (AUSWEICHEN.luftTempo * 71 / 100) | 0 : AUSWEICHEN.luftTempo;
      k.vx = ((t * x) / l) | 0;
      k.vy = ((t * y) / l) | 0;
    }
    k.schnellfall = 0;
    ermuede(k);
    wechsle(k, Lage.LuftAusweichen);
    ereignisse.push({ art: 'ausweichen', wer, luft: true });
  }

  if (k.lage === Lage.Schild || k.lage === Lage.Senken) {
    schildSteuerung(k, wer, x, unten, tasten, ereignisse);
  } else if (k.lage === Lage.Benommen) {
    k.vx = naehere(k.vx, 0, 6);
    k.betaeubt -= 1 + zappelt * 6;
    if (k.betaeubt <= 0) {
      k.betaeubt = 0;
      wechsle(k, Lage.Stehen);
    }
  } else if (rollt(k) && k.boden < 0) {
    // Über die Kante gerollt: Ein kurzes Stück fällt er noch gerollt, dann lenkt er wieder
    k.vx = k.weichtAus * AUSWEICHEN.fallTempo;
    if (!schwebt) k.vy = Math.max(k.vy - w.schwerkraft, -w.fallTempo);
    const lenkt = x * k.weichtAus <= 0 || (neu & ~Taste.Touch) !== 0 || k.sprungVorgemerkt > 0 || k.zeit >= ausweichZeiten(k).dauer + AUSWEICHEN.fallLaenger;
    if (schwebt || (lenkt && -k.vy >= Math.min(w.schwerkraft * AUSWEICHEN.fallFrei, w.fallTempo))) wechsle(k, Lage.Luft);
  } else if (rollt(k)) {
    const rollend = k.lage === Lage.Rolle && k.zeit >= AUSWEICHEN.rollVon && k.zeit < AUSWEICHEN.rollBis;
    k.vx = rollend ? k.weichtAus * AUSWEICHEN.rollTempo : naehere(k.vx, 0, 40);
    if (k.zeit >= ausweichZeiten(k).dauer) {
      // Wer an jemandem vorbeirollt, schaut danach wieder zu ihm
      if (k.lage === Lage.Rolle && k.weichtAus === k.blick) k.blick = -k.blick;
      wechsle(k, Lage.Stehen);
    }
  } else if (k.lage === Lage.LuftAusweichen) {
    if (k.weichtAus && k.zeit < 20) {
      k.vx = naehere(k.vx, 0, 6);
      k.vy = naehere(k.vy, 0, 8);
    } else if (schwebt) schwebe(k, x, y, tasten, w);
    else fliege(k, wer, x, false, w, ereignisse);
    if (k.zeit >= ausweichZeiten(k).dauer) wechsle(k, Lage.Luft);
  } else if (k.lage === Lage.Greifen) {
    k.vx = naehere(k.vx, 0, 7);
    if (k.zeit >= GRIFF.dauer) wechsle(k, Lage.Stehen);
  } else if (k.lage === Lage.Angriff) {
    const a = k.angriff;
    fuehreAngriff(k, wer, tasten, w, ereignisse);
    if (k.boden >= 0) k.vx = naehere(k.vx, 0, a === Schlag.Lauf ? 4 : BODEN.bremse);
    else if (schwebt) schwebe(k, x, y, 0, w);
    else {
      fliege(k, wer, x, tippRunter && a < Schlag.SpezialStand && !flog, w, ereignisse);
      if (a <= Schlag.SpezialStand && !sturzVon(k, w)) duese(k, wer, x, y, tasten, flog, w, ereignisse);
    }
    const sturz = sturzVon(k, w);
    if (sturz && k.boden < 0 && k.zeit <= sturz.anlauf + sturz.aktiv) {
      const los = k.zeit > sturz.anlauf;
      k.schnellfall = k.hilflos = 0;
      k.vx = los ? 0 : (k.vx * 3 / 4) | 0;
      k.vy = los ? -sturz.sturz!.tempo : k.zeit < 5 ? 45 : 0;
    }
    if (k.versteckt > 0) {
      k.vx = (TAUCHEN.tempo * x / 100) | 0;
      if (Math.abs(x) >= 40) k.blick = x > 0 ? 1 : -1;
    }
    if (k.lage === Lage.Angriff) {
      fuehreSpezial(k, wer, x, y, neu, w, z, ereignisse);
    }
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
      if (k.gebannt) x = 0;
      const lenkt = x !== 0 && k.vx * x >= 0 && Math.abs(k.vx) < KAMPF.lenkTempo;
      k.vx = (lenkt ? k.vx : naehere(k.vx, 0, KAMPF.flugBremse)) + ((x * KAMPF.lenken) / 100 | 0);
      if (schwebt) {
        k.vx = naehere(k.vx, 0, SCHWEBEN.bremse - KAMPF.flugBremse);
        k.vy = naehere(k.vy, 0, SCHWEBEN.bremse) + (k.gebannt ? 0 : (y * KAMPF.lenken) / 100 | 0);
      } else k.vy = Math.max(k.vy - w.schwerkraft, -w.fallTempo);
    }
  } else if (k.lage === Lage.Liegen) {
    k.vx = naehere(k.vx, 0, 6);
    if (k.zeit >= KAMPF.liegen) {
      k.schutz = KAMPF.schutzNachLiegen;
      wechsle(k, Lage.Stehen);
    }
  } else if (k.lage === Lage.Sieg) {
    k.vx = 0;
  } else if (k.boden >= 0) {
    bodenSteuerung(k, wer, x, tippRunter, tasten, arena, w, ereignisse);
    if (schwebt && k.boden < 0) k.vy = Math.min(k.vy, SCHWEBEN.abheben);
  } else if (schwebt) {
    k.gnade = 0;
    if (k.durchfallen > 0) k.durchfallen--;
    if (k.sprungVorgemerkt > 0) { k.sprungVorgemerkt = 0; k.vy = Math.max(k.vy, SCHWEBEN.abheben); }
    schwebe(k, x, y, tasten, w);
  } else {
    luftSteuerung(k, wer, x, tippRunter && !flog, w, ereignisse);
    duese(k, wer, x, y, tasten, flog, w, ereignisse);
  }
  if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;
  // Ein Schlag nach hinten bleibt vorgemerkt, bis der laufende abbricht
  const wartet = k.lage === Lage.Angriff && k.boden >= 0 && willZurueck(k);
  if (k.angriffVorgemerkt > (wartet ? 1 : 0)) k.angriffVorgemerkt--;
  if (k.schildVorgemerkt > 0) k.schildVorgemerkt--;
  if (k.spezialVorgemerkt > (wartet ? 1 : 0)) k.spezialVorgemerkt--;

  if (k.lage === Lage.Getroffen && k.amEnde === 2) {
    k.x += k.vx;
    k.y += k.vy;
  } else verschiebe(k, wer, unten && !schwebt && k.lage !== Lage.Getroffen, arena, w, ereignisse, schub(k, z, w), k.lage === Lage.Rolle && k.boden >= 0 && rolltHinab(k, arena, w));
  if (!schwebt) greife(k, wer, x, unten, arena, w, ereignisse, alle);

  const g = arena.grenze, versinkt = z.phase === Phase.Kampf && k.lage !== Lage.Erscheinen && k.amEnde !== 2 && nass(z, arena, k, FLUT.ertrinkt);
  if (versinkt) ereignisse.push({ art: 'platsch', wer, x: k.x, y: wasserstand(z, k.x) });
  if (versinkt || k.x < g.links || k.x > g.rechts || k.y < g.unten || k.y > g.oben) {
    loese(k, alle);
    ereignisse.push({ art: 'hinaus', wer, x: k.x, y: k.y });
    const tastenDavor = k.letzteTasten;
    const mehrere = alle.length > 1;
    const leben = mehrere ? k.leben - 1 : k.leben;
    Object.assign(k, neuerKaempfer(arena), {
      leben,
      x: arena.burg ? alle.length > 2 ? hofplatz(wer, alle.length) : mehrere && wer % 2 ? 3600 : -3600 : arena.mond ? alle.length > 2 ? mondplatz(wer, alle.length) : mehrere && wer % 2 ? 2600 : -2600 : alle.length > 2 ? arena.schiff ? (-3000 + (6000 * wer) / (alle.length - 1)) | 0 : arena.dreht ? (-3600 + (7200 * wer) / (alle.length - 1)) | 0 : (-5400 + (10800 * wer) / (alle.length - 1)) | 0 : mehrere ? (wer % 2 ? 1500 : -1500) : 0,
      blick: mehrere && wer % 2 ? -1 : 1,
      y: arena.erscheint,
      boden: -1,
      lage: Lage.Erscheinen,
      letzteTasten: tastenDavor,
      super: k.super,
      doppelsprungFrei: w.luftspruenge,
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
  k: Kaempfer, wer: number, x: number, unten: boolean, arena: Arena, w: FigurWerte, ereignisse: Ereignis[], alle: readonly Kaempfer[],
): void {
  // Auch am Ende des Ausweichens, wenn man schon wieder verwundbar ist
  const haendeFrei = k.lage === Lage.Luft || (k.lage === Lage.Angriff && k.angriff === Schlag.SpezialHoch && k.doppelsprungFrei === 0 && k.vy < 0) || (k.lage === Lage.LuftAusweichen && !unverwundbar(k));
  if (!haendeFrei || k.kantenGriffe >= KANTE.griffeHoechstens || k.boden >= 0 || k.kanteSperre > 0 || unten || k.vy > KANTE.steigtHoechstens) return;
  for (let i = 0; i < arena.plattformen.length; i++) {
    const p = arena.plattformen[i];
    if (!p || p.weg) continue;
    const tief = p.oben - k.y;
    if (tief < w.kante.oben || tief > w.kante.unten) continue;
    for (let seite = 0; seite < 2; seite++) {
      if (p.griff?.[seite] === false) continue;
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
      k.x = ecke - zurFlaeche * w.kante.abstand;
      k.y = p.oben - w.kante.tiefe;
      k.vx = 0;
      k.vy = 0;
      k.blick = zurFlaeche;
      k.doppelsprungFrei = w.luftspruenge;
      k.schnellfall = 0;
      k.durchfallen = 0;
      k.gnade = 0;
      k.luftAusweichenFrei = 1;
      // Wiederholtes Greifen schützt immer weniger
      k.schutz = Math.max(k.schutz, KAMPF.schutzAnKante - k.kantenGriffe * 6);
      k.kantenGriffe++;
      if (w.flug) k.flugWeg = Math.min(k.flugWeg, w.flug.voll >> 1);
      k.seiteFrei = 1;
      k.hilflos = 0;
      k.angriff = -1;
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
    k.y = p.oben - w.kante.tiefe + ((w.kante.tiefe * auf * (n * 4 - auf)) / (n * n * 4) | 0);
    k.x = ecke + k.blick * (((KANTE.standInnen + w.kante.abstand) * rein) / (n * 3) | 0) - k.blick * w.kante.abstand;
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
    k.schutz = Math.max(k.schutz, KANTE.ziehSchutz - (k.kantenGriffe - 1) * KANTE.ziehSchutzWeniger);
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
  k.doppelsprungFrei = w.luftspruenge;
  k.luftAusweichenFrei = 1;
  k.kantenGriffe = 0;
  k.seiteFrei = 1;
  k.hilflos = 0;
  if (w.flug) k.flugWeg = Math.max(0, k.flugWeg - w.flug.laedt);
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

function ermuede(k: Kaempfer): void {
  k.muede = Math.min(k.muede + 1, AUSWEICHEN.muedeHoechstens);
  k.muedeZeit = AUSWEICHEN.muedeDauer + AUSWEICHEN.rolle.dauer;
}

/** Greift nach vorn. `spaeter` verlängert den Anlauf. */
function packe(k: Kaempfer, wer: number, spaeter: number, ereignisse: Ereignis[]): void {
  k.angriff = -1;
  k.angriffVorgemerkt = 0;
  k.schildVorgemerkt = 0;
  k.betaeubt = 0;
  k.schutz = 0;
  wechsle(k, Lage.Greifen);
  k.zeit = -spaeter;
  ereignisse.push({ art: 'griff', wer });
}

/** Schild oben oder auf dem Weg nach unten. Aus dem Schild kann man springen, ausweichen und greifen. */
function schildSteuerung(k: Kaempfer, wer: number, x: number, unten: boolean, tasten: number, ereignisse: Ereignis[]): void {
  k.vx = naehere(k.vx, 0, 9);
  if (k.lage === Lage.Senken) {
    if (k.zeit >= SCHILD.senken) wechsle(k, Lage.Stehen);
    return;
  }
  k.schild -= SCHILD.schwund;
  if (k.schild <= 0) {
    brich(k, wer, ereignisse);
    return;
  }
  const seite = Math.abs(x) >= EINGABE.rennenAb;
  if (!seite && !unten) k.stickFrei = 1;
  if (k.betaeubt > 0) {
    k.betaeubt--;
    return;
  }
  if (k.angriffVorgemerkt > 0) {
    if (Math.abs(x) >= 40) k.blick = x > 0 ? 1 : -1;
    packe(k, wer, k.zeit <= 3 ? 0 : GRIFF.ausSchild, ereignisse);
  } else if (k.sprungVorgemerkt > 0) {
    k.sprungVorgemerkt = 0;
    wechsle(k, Lage.Absprung);
  } else if ((seite || unten) && (k.stickFrei > 0 || k.zeit >= SCHILD.gehaltenAb)) {
    ermuede(k);
    k.weichtAus = seite ? (x > 0 ? 1 : -1) : 0;
    k.vx = 0;
    wechsle(k, seite ? Lage.Rolle : Lage.Ausweichen);
    ereignisse.push({ art: 'ausweichen', wer, luft: false });
  } else if (!(tasten & Taste.Schild) && k.zeit >= 3) wechsle(k, Lage.Senken);
}

/** Jemanden festhalten: Angriffstaste stößt zu, eine Richtung wirft. */
function halte(k: Kaempfer, wer: number, x: number, y: number, alle: readonly Kaempfer[], ereignisse: Ereignis[], z: Zustand): void {
  const o = alle[k.partner];
  k.vx = 0;
  if (k.sprungVorgemerkt > 0) k.sprungVorgemerkt--;
  if (!o) {
    wechsle(k, Lage.Stehen);
    return;
  }
  k.halteRest--;
  if (k.stossPause > 0) k.stossPause--;
  if (k.zeit < GRIFF.mindestens) return;
  const hoch = Math.abs(y) > Math.abs(x);
  if (Math.max(Math.abs(x), Math.abs(y)) >= EINGABE.runterAb) {
    k.angriff = hoch ? (y > 0 ? Schlag.WurfHoch : Schlag.WurfTief) : x * k.blick > 0 ? Schlag.WurfVorn : Schlag.WurfZurueck;
    k.angriffVorgemerkt = 0;
    wechsle(k, Lage.Werfen);
    ereignisse.push({ art: 'wurf', wer, angriff: k.angriff });
  } else if (k.angriffVorgemerkt > 0 && k.stossPause === 0) {
    k.angriffVorgemerkt = 0;
    k.stossPause = GRIFF.stossPause;
    o.prozent = Math.min(o.prozent + GRIFF.stossSchaden, 999);
    ereignisse.push({ art: 'griffstoss', wer: k.partner, von: wer, schaden: GRIFF.stossSchaden });
    ladeBeide(z, wer, k.partner, GRIFF.stossSchaden, -1, ereignisse);
  }
  if (k.angriffVorgemerkt > 0) k.angriffVorgemerkt--;
}

function luftSteuerung(
  k: Kaempfer, wer: number, x: number, tippRunter: boolean, w: FigurWerte, ereignisse: Ereignis[],
): void {
  if (k.gnade > 0) k.gnade--;
  if (k.durchfallen > 0) k.durchfallen--;

  if (k.sprungVorgemerkt > 0 && k.hilflos === 0) {
    if (k.gnade > 0) {
      springe(k, w.sprungKraft);
      ereignisse.push({ art: 'sprung', wer });
    } else if (k.doppelsprungFrei > 0) {
      k.doppelsprungFrei--;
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

/** Düsenflug: Wer die Sprungtaste hält, schwebt, sobald der Sprung ausläuft. Der Stick steuert hoch und runter, auch während er zuschlägt oder schießt.
 * Er schaut immer dahin, wohin der Stick zeigt, auch noch beim Aufladen eines Schusses. Nur ein laufender Schlag dreht sich nicht mehr um. */
function duese(k: Kaempfer, wer: number, x: number, y: number, tasten: number, flog: number, w: FigurWerte, ereignisse: Ereignis[]): void {
  const f = w.flug;
  if (!f || !(tasten & Taste.Springen) || k.boden >= 0 || k.hilflos > 0 || k.flugWeg >= f.voll || (!flog && k.vy > f.hoch)) return;
  if (!flog) ereignisse.push({ art: 'flug', wer });
  const zielt = k.lage === Lage.Angriff && k.angriff === Schlag.SpezialStand && k.zeit < (spezialVon(k, w)?.anlauf ?? 0);
  if (Math.abs(x) >= 40 && (k.lage === Lage.Luft || zielt)) k.blick = x > 0 ? 1 : -1;
  k.fliegt = 1;
  k.flugWeg++;
  k.schnellfall = 0;
  k.vy = naehere(k.vy, y >= EINGABE.runterAb ? f.hoch : y <= -EINGABE.runterAb ? f.runter : f.schwebt, f.schub + w.schwerkraft);
}

/** Schwerelos: mit Trägheit in jede Richtung, die Sprungtaste schiebt nach oben. Wer nichts drückt, treibt weiter. */
function schwebe(k: Kaempfer, x: number, y: number, tasten: number, w: FigurWerte): void {
  let hoch = tasten & Taste.Springen ? 100 : Math.abs(y) < EINGABE.tot ? 0 : y;
  // Ganz nach oben hinaus fliegt niemand aus Versehen
  if (k.y > SCHWEBEN.hoechstens) hoch = Math.min(hoch, -40);
  const tempo = (SCHWEBEN.tempo * (100 + w.lauftempo) / 200) | 0;
  k.vx = naehere(k.vx, ((tempo * x) / 100) | 0, x ? SCHWEBEN.schub : SCHWEBEN.rollt);
  k.vy = naehere(k.vy, ((tempo * hoch) / 100) | 0, hoch ? SCHWEBEN.schub : SCHWEBEN.rollt);
  if (Math.abs(x) >= 40 && k.lage === Lage.Luft) k.blick = x > 0 ? 1 : -1;
}

/** Der Weg im Fallen, wenn er über die Kante von `p` rollt: Ort, Höhe davor und danach, Schritt für Schritt. */
function fallweg(p: Plattform, seite: number, w: FigurWerte, unten: number): (readonly [x: number, davor: number, y: number])[] {
  // Neben einer Mauer fällt man eine halbe Breite weiter außen
  let x = (seite > 0 ? p.rechts : p.links) + (p.durchlaessig ? 0 : seite * w.halbeBreite), y = p.oben, vy = 0, vx: number = AUSWEICHEN.fallTempo;
  const weg: [number, number, number][] = [];
  for (let n = 1; y > unten; n++) {
    const davor = y;
    if (n > AUSWEICHEN.fallFrei) vx = naehere(vx, 0, w.luftBremse);
    x += seite * vx;
    y += vy = Math.max(vy - w.schwerkraft, -w.fallTempo);
    weg.push([x, davor, y]);
  }
  return weg;
}
/** Wo die beweglichen Flächen einer Arena im Lauf der Zeit überall sind. Hängt nur von der Arena ab, nie vom Spielstand, sonst liefen Online-Geräte auseinander. */
const BAHNEN = new Map<string, readonly (readonly [nr: number, links: number, rechts: number, oben: number])[]>();
function bahnen(arena: Arena): readonly (readonly [nr: number, links: number, rechts: number, oben: number])[] {
  const name = `${arena.name} ${!!arena.flach}`, da = BAHNEN.get(name);
  if (da) return da;
  const bau = { ...ARENEN[arena.name], flach: arena.flach }, z = neuesSpiel(bau, 1, 2), l: [number, number, number, number][] = [];
  for (let t = 0; t < 2400; t += 20) {
    z.schritt = t;
    z.dreh = t % SCHEIBE.umlauf;
    // Geister und der geparkte Jäger kommen nur zu bestimmten Zeiten der Runde, auf sie ist kein Verlass
    stelle(bau, z).plattformen.forEach((q, nr) => { if (!q.weg && !q.geist && (q.hoch || q.scheibe || (q.fahrt && !q.griff))) l.push([nr, q.links, q.rechts, q.oben]); });
  }
  BAHNEN.set(name, l);
  return l;
}
/**
 * Rollt er gleich über eine Kante, unter der etwas kommt? Eine feste Fläche fängt ihn sicher auf. Fährt dort nur eine bewegliche vorbei,
 * rollt er auch hinaus, wenn sie gerade weg ist: Den Moment muss man abpassen. Nur wo nie etwas kommt, hält die Rolle an der Kante.
 */
function rolltHinab(k: Kaempfer, arena: Arena, w: FigurWerte): boolean {
  const p = arena.plattformen[k.boden], s = k.weichtAus;
  // Erst kurz vor der Kante rechnen
  if (!p || !s || (s > 0 ? p.rechts - k.x : k.x - p.links) > 1000) return false;
  const luft = AUSWEICHEN.fallRand, weg = fallweg(p, s, w, arena.grenze.unten);
  return weg.some(([x, davor, y], i) => arena.plattformen.some((q) => {
    // Bewegtes ist bis dahin weitergefahren
    const fx = (q.fahrt?.x ?? 0) * (i + 1), oben = hoeheBei(q, x) + (q.fahrt?.y ?? 0) * (i + 1);
    return q !== p && !q.weg && x >= q.links + fx + luft && x <= q.rechts + fx - luft && davor >= oben && y <= oben;
  }) || bahnen(arena).some(([nr, links, rechts, oben]) => nr !== k.boden && davor >= oben && y <= oben && x >= links + luft && x <= rechts - luft));
}
/** Für den Computer: Ist nach dieser Seite eine Kante in Rollweite, unter der nichts Festes liegt? Auch Wasser zählt nicht als fest. */
export function kanteUngewiss(z: Zustand, k: Kaempfer, arena: Arena, w: FigurWerte, seite: number): boolean {
  const p = arena.plattformen[k.boden];
  if (!p || (seite > 0 ? p.rechts - k.x : k.x - p.links) > AUSWEICHEN.rollTempo * (AUSWEICHEN.rollBis - AUSWEICHEN.rollVon + 2)) return false;
  return !fallweg(p, seite, w, arena.grenze.unten).some(([x, davor, y]) => arena.plattformen.some((q) =>
    q !== p && !q.weg && !q.fahrt && x >= q.links + 200 && x <= q.rechts - 200 && davor >= hoeheBei(q, x) && y <= hoeheBei(q, x) && (z.flutLage === 0 || q.oben >= FLUT.hoch)));
}

function verschiebe(
  k: Kaempfer, wer: number, untenGehalten: boolean, arena: Arena, w: FigurWerte, ereignisse: Ereignis[], wind = 0, hinab = false,
): void {
  const altX = k.x;
  const altY = k.y;
  k.x += k.vx;

  if (k.boden < 0) k.x += wind;
  else {
    const p = arena.plattformen[k.boden];
    // Über die Kante schiebt die Böe niemanden, der auf den Füßen steht
    // Bei Schräglage dagegen rutscht man auch hinunter, außer hinter dem Schild
    if (p && wind && k.x >= p.links && k.x <= p.rechts) k.x = arena.schiff && k.lage !== Lage.Schild ? k.x + wind : begrenze(k.x + wind, p.links, p.rechts);
    if (p && k.x >= p.links && k.x <= p.rechts) { if (p.profil && !(k.lage === Lage.Gehalten && k.partner >= 0)) k.y = hoeheBei(p, k.x); return; }
    // Steht der Aufzug auf Deckhöhe, läuft man einfach darüber
    if (p && (arena.schiff || arena.burg)) {
      const i = arena.plattformen.findIndex((q) => q !== p && !q.weg && Math.abs(q.oben - k.y) <= 60 && k.x >= q.links && k.x <= q.rechts);
      if (i >= 0) { k.boden = i; k.y = arena.plattformen[i]!.oben; return; }
    }
    // Beim Zuschlagen und Liegen rutscht man nicht über die Kante, der Mond rollt darüber hinweg
    if (p && !reitet(k) && !hinab && (k.lage === Lage.Angriff || k.lage === Lage.Liegen || (k.lage >= Lage.Schild && k.lage !== Lage.LuftAusweichen))) {
      k.x = begrenze(k.x, p.links, p.rechts);
      k.vx = 0;
      return;
    }
    k.boden = -1;
    k.vy = 0;
    if (k.lage === Lage.Getroffen) return;
    if (hinab && p) {
      k.x = k.weichtAus > 0 ? p.rechts : p.links;
      // Nicht gleich wieder an derselben Kante festhalten
      k.vx = k.weichtAus * AUSWEICHEN.fallTempo;
      k.kanteSperre = KANTE.sperre;
      return;
    }
    // Wer mitten im Absprung über die Kante rutscht, springt trotzdem.
    if (k.lage === Lage.Absprung) k.sprungVorgemerkt = 2;
    if (!reitet(k)) wechsle(k, Lage.Luft);
  }

  k.y += k.vy;
  const stampft = stuerzt(k, w);

  for (let i = 0; i < arena.plattformen.length; i++) {
    const p = arena.plattformen[i];
    if (!p) continue;
    const drueber = k.x >= p.links && k.x <= p.rechts;
    // Durch die Drehscheibe fällt nur, wer im Stehen nach unten tippt. Ein Tritt aus der Luft endete sonst im Meer.
    // Ein Stampfer schlägt auf jeder Plattform auf
    if (p.durchlaessig && !stampft && ((untenGehalten && !p.scheibe) || k.durchfallen > 0)) continue;
    const oben = drueber ? hoeheBei(p, k.x) : p.oben;
    // Wer im Steigen gegen einen Hang fliegt, gleitet an ihm hoch
    if (p.profil && drueber && k.vy > 0 && altY >= p.oben && k.y < oben) k.y = oben;
    if (k.vy <= 0 && drueber && altY >= p.oben - Math.max(0, p.fahrt?.y ?? 0) && k.y <= oben) {
      const tempo = -k.vy;
      const hart = tempo >= BODEN.hartAb;
      k.y = oben;
      k.vy = 0;
      k.boden = i;
      k.schnellfall = 0;
      k.durchfallen = 0;
      if (reitet(k)) {
        k.doppelsprungFrei = w.luftspruenge;
        if (tempo > 40) ereignisse.push({ art: 'landung', wer, hart, tempo });
        return;
      }
      if (stampft) {
        const a = sturzVon(k, w)!, s = a.sturz!;
        k.zeit = a.anlauf + a.aktiv;
        k.getroffen = 0;
        k.seiteFrei = 1;
        k.luftAusweichenFrei = 1;
        k.versteckt = s.taucht ?? 0;
        if (s.prallt) {
          k.boden = -1;
          k.vy = s.prallt;
          k.doppelsprungFrei = w.luftspruenge;
        }
        ereignisse.push({ art: 'aufprall', wer, angriff: k.angriff, x: k.x, y: k.y });
        return;
      }
      k.landeDauer = hart ? BODEN.harteLandeDauer : BODEN.landeDauer;
      if (k.lage === Lage.Angriff) k.landeDauer = (spezialVon(k, w) ?? w.angriffe[k.angriff])?.landung ?? 8;
      if (k.hilflos) k.landeDauer = KAMPF.hilflosLandung;
      k.hilflos = 0;
      k.seiteFrei = 1;
      if (k.lage === Lage.LuftAusweichen) k.landeDauer = AUSWEICHEN.landung;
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
