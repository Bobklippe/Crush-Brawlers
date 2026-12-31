/**
 * Alle Werte zum Abstimmen. Nur ganze Zahlen.
 * Längen: 1000 Einheiten = 1 Meter. Tempo: Einheiten pro Einzelbild (1/60 Sekunde).
 */
export const SCHRITTE_PRO_SEKUNDE = 60;
/**
 * Wie schnell das ganze Spiel abläuft, in Prozent. Sprunghöhen, Weiten und Schaden bleiben gleich,
 * es laufen nur mehr oder weniger Schritte pro Sekunde.
 */
export const SPIELTEMPO = 80;

import { ADNAYA_ANGRIFFE, ADNAYA_SPEZIAL, ADNAYA_WUERFE, KAI_ANGRIFFE, KAI_SPEZIAL, KAI_WUERFE, ONNO_ANGRIFFE, ONNO_SPEZIAL, ONNO_WUERFE, SOJINA_ANGRIFFE, SOJINA_SPEZIAL, SOJINA_WUERFE, TILDA_ANGRIFFE, TILDA_SPEZIAL, TILDA_WUERFE, type Angriff, type Spezial, type Wurf } from './angriffe';

export interface FigurWerte {
  angriffe: readonly Angriff[];
  wuerfe: readonly Wurf[];
  spezial: readonly Spezial[];
  gewicht: number;
  /** Wie oft der Computer mit dieser Figur zuschlägt, in Prozent. Ohne Angabe zählt das Gewicht: Schwere schlagen seltener. */
  eifer?: number;
  /** Dasselbe für den Leuchtturm. Mit drei Sprüngen ist man dort im Vorteil, das gleicht der Computer aus. */
  eiferTurm?: readonly [leicht: number, mittel: number, schwer: number];
  /** Dasselbe für den Dachgarten, sonst gilt `eifer`. */
  eiferDach?: readonly [leicht: number, mittel: number, schwer: number];
  /** Dasselbe für den Traummond. */
  eiferMond?: readonly [leicht: number, mittel: number, schwer: number];
  /** Dasselbe auf dem Trägerschiff. */
  eiferSchiff?: readonly [leicht: number, mittel: number, schwer: number];
  eiferBurg?: readonly [leicht: number, mittel: number, schwer: number];
  /** So viel Prozent des Schadens steckt sie ein, je nach Zahl der Parteien: alle gegen alle zu dritt, viert, fünft, sechst, drei Teams, zwei gegen zwei und drei gegen drei. Im Duell und bei ungleichen Teams immer 100. */
  steckt?: readonly [drei: number, vier: number, fuenf: number, sechs: number, dreiTeams: number, zweiGegenZwei: number, dreiGegenDrei: number];
  /** Fliegt mit gehaltener Sprungtaste: so viele Schritte reicht die Energie, so schnell lädt sie am Boden nach. Tempo im Schweben, nach oben und nach unten, und wie schnell er es erreicht. */
  flug?: { voll: number; laedt: number; schwebt: number; hoch: number; runter: number; schub: number };
  /** Wie gern der Computer mit dieser Figur aus der Ferne schießt, normal ist 2. */
  schiesst?: number;
  /** Bei so viel Prozent ist der Balken voll. Der nächste Treffer danach wirft sie sicher hinaus, egal welcher. */
  rauswurfAb: number;
  /** 100 ist normal. */
  lauftempo: number;
  absprungDauer: number;
  sprungKraft: number;
  kleinerSprungKraft: number;
  doppelsprungKraft: number;
  /** So oft springt sie in der Luft noch einmal. */
  luftspruenge: number;
  schwerkraft: number;
  fallTempo: number;
  schnellfallTempo: number;
  /** Bestimmt, wie weit die Figur springt. */
  luftTempo: number;
  luftBeschleunigung: number;
  /** Zuschlag in Prozent, wenn man gegen die Flugrichtung lenkt. Hilft beim Zurückkommen zur Kante. */
  luftWende: number;
  luftBremse: number;
  /** Halbe Breite der Füße: So weit steht und landet man auf Kanten. Damit wird auch getroffen, wenn `trefferHalb` fehlt. */
  halbeBreite: number;
  /** Höhe der Trefferfläche. Kein Crush darf schwerer zu treffen sein, nur weil er klein ist: nie unter 1800 (Test in `adnaya.test.ts`). */
  hoehe: number;
  /** Halbe Breite der Trefferfläche, wenn sie größer sein muss als die Füße. */
  trefferHalb?: number;
  /** So hoch ist die Figur wirklich zu sehen, wenn das kleiner ist als die Trefferfläche. */
  bildHoehe?: number;
  /** An der Kante: Ruhelage der Füße unter der Ecke, Abstand der Mitte, und zwischen welchen Tiefen sie zugreift. */
  kante: { tiefe: number; abstand: number; oben: number; unten: number };
}
const GROSS_AN_KANTE = { tiefe: 1960, abstand: 340, oben: 1000, unten: 2650 };

export const FIGUREN = {
  tilda: {
    angriffe: TILDA_ANGRIFFE,
    wuerfe: TILDA_WUERFE,
    spezial: TILDA_SPEZIAL,
    gewicht: 85,
    eiferDach: [111, 106, 102],
    eiferTurm: [116, 119, 124],
    eiferMond: [105, 99, 112],
    eiferSchiff: [98, 99, 101],
    eiferBurg: [104, 101, 107],
    steckt: [100, 100, 97, 98, 100, 96, 93],
    rauswurfAb: 120,
    lauftempo: 120,
    absprungDauer: 3,
    sprungKraft: 336,
    kleinerSprungKraft: 222,
    doppelsprungKraft: 322,
    luftspruenge: 1,
    schwerkraft: 15,
    fallTempo: 215,
    schnellfallTempo: 335,
    luftTempo: 166,
    luftBeschleunigung: 13,
    luftWende: 110,
    luftBremse: 2,
    halbeBreite: 340,
    hoehe: 1800,
    kante: GROSS_AN_KANTE,
  },
  onno: {
    angriffe: ONNO_ANGRIFFE,
    wuerfe: ONNO_WUERFE,
    spezial: ONNO_SPEZIAL,
    gewicht: 120,
    eifer: 76,
    eiferDach: [83, 84, 89],
    eiferTurm: [87, 81, 88],
    eiferMond: [98, 88, 96],
    eiferSchiff: [97, 93, 97],
    eiferBurg: [99, 104, 113],
    steckt: [95, 94, 93, 92, 100, 101, 102],
    rauswurfAb: 120,
    lauftempo: 80,
    absprungDauer: 5,
    sprungKraft: 348,
    kleinerSprungKraft: 238,
    doppelsprungKraft: 312,
    luftspruenge: 1,
    schwerkraft: 17,
    fallTempo: 245,
    schnellfallTempo: 370,
    luftTempo: 128,
    luftBeschleunigung: 9,
    luftWende: 90,
    luftBremse: 2,
    halbeBreite: 450,
    hoehe: 2000,
    kante: GROSS_AN_KANTE,
  },
  adnaya: {
    angriffe: ADNAYA_ANGRIFFE,
    wuerfe: ADNAYA_WUERFE,
    spezial: ADNAYA_SPEZIAL,
    gewicht: 66,
    eifer: 100,
    eiferDach: [138, 109, 100],
    eiferTurm: [102, 94, 89],
    eiferMond: [104, 101, 100],
    eiferSchiff: [97, 93, 97],
    eiferBurg: [100, 96, 96],
    steckt: [110, 112, 111, 110, 107, 106, 104],
    rauswurfAb: 110,
    lauftempo: 109,
    absprungDauer: 3,
    sprungKraft: 346,
    kleinerSprungKraft: 225,
    doppelsprungKraft: 318,
    luftspruenge: 2,
    schwerkraft: 14,
    fallTempo: 185,
    schnellfallTempo: 325,
    luftTempo: 146,
    luftBeschleunigung: 15,
    luftWende: 110,
    luftBremse: 2,
    halbeBreite: 270,
    trefferHalb: 340,
    hoehe: 1800,
    bildHoehe: 1000,
    kante: { tiefe: 780, abstand: 230, oben: 150, unten: 1750 },
  },
  /** Beepbob. Der Arbeitsname `kai` steckt noch in Dateinamen und gespeicherten Konten. */
  kai: {
    angriffe: KAI_ANGRIFFE,
    wuerfe: KAI_WUERFE,
    spezial: KAI_SPEZIAL,
    gewicht: 116,
    eifer: 100,
    eiferDach: [49, 52, 57],
    eiferTurm: [98, 103, 111],
    eiferMond: [96, 92, 99],
    eiferSchiff: [88, 97, 106],
    eiferBurg: [86, 90, 94],
    steckt: [97, 93, 90, 90, 90, 91, 86],
    schiesst: 5,
    flug: { voll: 150, laedt: 3, schwebt: 12, hoch: 95, runter: -110, schub: 24 },
    rauswurfAb: 120,
    lauftempo: 90,
    absprungDauer: 4,
    sprungKraft: 342,
    kleinerSprungKraft: 230,
    doppelsprungKraft: 305,
    luftspruenge: 1,
    schwerkraft: 16,
    fallTempo: 232,
    schnellfallTempo: 352,
    luftTempo: 138,
    luftBeschleunigung: 10,
    luftWende: 95,
    luftBremse: 2,
    halbeBreite: 370,
    hoehe: 2000,
    kante: GROSS_AN_KANTE,
  },
  sojina: {
    angriffe: SOJINA_ANGRIFFE,
    wuerfe: SOJINA_WUERFE,
    spezial: SOJINA_SPEZIAL,
    gewicht: 95,
    eifer: 100,
    eiferDach: [78, 47, 69],
    eiferTurm: [71, 58, 65],
    eiferMond: [78, 73, 78],
    eiferSchiff: [68, 62, 57],
    eiferBurg: [69, 54, 50],
    steckt: [99, 101, 101, 100, 102, 110, 113],
    rauswurfAb: 120,
    lauftempo: 100,
    absprungDauer: 4,
    sprungKraft: 350,
    kleinerSprungKraft: 235,
    doppelsprungKraft: 318,
    luftspruenge: 1,
    schwerkraft: 16,
    fallTempo: 222,
    schnellfallTempo: 350,
    luftTempo: 140,
    luftBeschleunigung: 12,
    luftWende: 100,
    luftBremse: 2,
    halbeBreite: 330,
    hoehe: 1880,
    kante: { tiefe: 2130, abstand: 360, oben: 1000, unten: 2800 },
  },
} satisfies Record<string, FigurWerte>;

/** Sojinas Geisterritter: Einzelbilder zwischen zwei Rittern, Höhen über ihr und Starre beim Kontern. */
export const RITTER = { abstand: 9, hoehe: [0, 1500, 300, 2700] } as const;
export const KONTER = { starre: 12, ladung: 4 } as const;

export const BODEN = {
  /** Renntempo bei Lauftempo 100. */
  renntempo: 130,
  /** Über diesem Tempo wird ein Schlag nach vorn zum Laufangriff. */
  laufAb: 125,
  /** Wer nie so schnell wird, muss so viele Einzelbilder rennen. Kürzer, und Onnos „Abräumer“ klappt nicht mehr. */
  laufAnlauf: 10,
  gehtempo: 58,
  antritt: 105,
  beschleunigung: 14,
  bremse: 13,
  wendeBremse: 26,
  wendeDauer: 7,
  landeDauer: 3,
  harteLandeDauer: 6,
  /** Ab diesem Falltempo gilt eine Landung als hart. */
  hartAb: 225,
};

export const EINGABE = {
  tot: 18,
  rennenAb: 72,
  runterAb: 55,
  /** So schnell muss der Stick nach unten kippen, damit es als Antippen zählt. */
  tippFenster: 5,
  /** Ein Daumen auf Glas kippt langsamer als ein Stick. */
  tippFensterHandy: 8,
  vormerkenPc: 6,
  vormerkenHandy: 9,
  /** Nach dem Verlassen einer Fläche darf man noch so lange normal abspringen. */
  kantenGnade: 5,
};

/** Umdrehen mitten im Schlag. Der Schlag bricht dann ab, aber nie, solange er gerade trifft. */
export const UMDREHEN = {
  /** Beim Ausholen dreht sich der Schlag bis so viele Einzelbilder vor dem Treffen noch mit. */
  vorTreffer: 1,
  /** Ein Wuchtschlag nur in der ersten Hälfte, damit der Gegner ihn noch lesen kann (in Prozent des Anlaufs). */
  wuchtBis: 50,
  /** Danach: So viel Prozent des Ausklingens müssen vorbei sein: daneben, getroffen, schwerer Schlag. */
  daneben: 25,
  getroffen: 60,
  schwer: 60,
  /** So lange lässt sich ein Griff noch drehen. */
  griff: 3,
};

/** Festhalten an der Kante. Alle Abstände von der Ecke aus gemessen. */
export const KANTE = {
  /** So weit seitlich darf die Körpermitte entfernt sein. */
  griffWeite: 950,
  /** Schneller als so steigend greift man noch nicht zu. */
  steigtHoechstens: 60,
  /** Vorher reagiert die Figur nicht, damit man den Griff sieht. */
  mindestens: 8,
  /** Wer die Richtung vom Flug her weiter hält, zieht sich erst nach dieser Zeit hoch. */
  gehaltenAb: 22,
  hoechstens: 360,
  /** Schutz beim Hochziehen. Jeder weitere Griff ohne Landung kostet davon. */
  ziehSchutz: 32,
  ziehSchutzWeniger: 12,
  /** So oft greift man zu, ohne zwischendurch zu landen oder getroffen zu werden. */
  griffeHoechstens: 6,
  ziehDauer: 34,
  /** Nach dem Hochziehen steht man so weit auf der Fläche. */
  standInnen: 420,
  /** Nach dem Loslassen kann man so lange nicht wieder zugreifen. */
  sperre: 30,
};

export const ERSCHEINEN_DAUER = 40;

/** Böen im Dachgarten bei mittlerer Härte (siehe `gefahr.ts`). Zeiten in Schritten, 48 sind bei jetzigem Spieltempo eine Sekunde. */
export const WIND = {
  /** Ruhe bis zur ersten Böe und zwischen zweien, dazu bis zu `streuung` Schritte mehr. */
  erste: 1100,
  pause: 910,
  streuung: 480,
  warnung: 144,
  dauer: 1340,
  /** So lange schwillt die Böe an und ab. */
  rampe: 28,
  /** Schub je Schritt bei Gewicht 100: am Boden, geduckt hinter dem Schild, in der Luft und für Geworfenes. */
  boden: 60,
  schild: 24,
  luft: 138,
  /** Noch Leichtere trägt es nicht weiter als jemanden mit diesem Gewicht. */
  leichteste: 100,
} as const;

/** Blitze im Sturm. Die Stelle leuchtet erst auf, dann schlägt es ein. Trifft jeden in der Säule, ein Schild hält ihn ab. */
export const BLITZ = {
  /** Schritte vom Beginn der Böe bis zum ersten Einschlag und danach zwischen zweien. */
  erster: 130,
  takt: 240,
  warnung: 84,
  /** Halbe Breite der Säule. */
  halb: 950,
  schaden: 18,
  stoss: [42, 91],
  basis: 215,
  wachs: 150,
} as const;

/** Adnayas Mondritt. Größen in Prozent: Ein kleiner Mond ist flink und trifft härter, ein großer ist träge und schwerer zu verfehlen. */
export const MOND = {
  /** Halber Durchmesser bei 100 Prozent. */
  halb: 900,
  keim: 10, anfang: 110, kleinster: 75, groesster: 180, wechsel: 2, waechst: 10,
  /** Rolltempo des kleinsten und des größten Mondes, und wie schnell er darauf beschleunigt. */
  tempo: [205, 135], schwung: 9,
  sprung: 300, luftsprung: 270,
  /** So viel Kraft in Prozent bleibt dem größten. */
  schwaechster: 60,
  /** Alle so viele Schritte kann er denselben Gegner wieder überrollen. */
  takt: 40,
  rollt: { schaden: 10, stoss: [74, 67], basis: 200, wachs: 145 },
  platzt: { schaden: 14, stoss: [60, 80], basis: 230, wachs: 218 },
  /** Schwerelos hält er mehr aus: Ein Treffer unter diesem Schaden kostet nur so viele Schritte Zeit. */
  haeltAus: 12, kostet: 70,
  /** Reichweite beim Platzen, in Prozent des Mondes. */
  welle: 155,
} as const;

/** Superleiste. Sie füllt sich mit jedem Prozent, das man austeilt oder einsteckt, und bleibt nach einem Rauswurf erhalten. */
export const SUPER = { voll: 1000, teiltAus: 10, stecktEin: 6, /** Sofort dazu für einen perfekten Block. */ perfekt: 120 } as const;

/**
 * Beepbobs Dauerstrahl. Er feuert von selbst, `energie` Schritte lang. `dauer`: So lange bleibt der Rest erhalten, wenn ihn ein Treffer unterbricht.
 * Er trifft alle `takt` Schritte. Er zielt rundherum dahin, wohin der Stick zeigt, und schwenkt höchstens `schwenk` Grad je Schritt. `start`: Abstand der Mündung von der Schulter und Höhe der Schulter. Er hat keinen Rückstoß: Beepbob bremst ab und steht, in der Luft sinkt er nur langsam.
 */
export const STRAHL = {
  energie: 126, dauer: 480, takt: 8, schaden: 2, stoss: [92, 38], basis: 60, wachs: 17,
  start: [1200, 1400], halb: 400, weite: 11000, schwenk: 24, bereit: 4,
  schub: 26, sinkt: -30,
} as const;

export const KAMPF = {
  leben: 3,
  /** Vorlauf mit „3, 2, 1“. */
  bereitDauer: 150,
  /** Ab so vielen Einzelbildern Halten wird aus dem leichten Angriff ein aufgeladener Wuchtschlag. */
  haltenAb: 10,
  ladenHoechstens: 50,
  /** Zuschlag in Prozent bei voller Ladung. */
  ladeBonus: 40,
  /** Stillstand beim Treffer. */
  starreGrund: 4,
  starreHoechstens: 12,
  /** Ab dieser Wucht hebt es das Opfer vom Boden, ab der nächsten überschlägt es sich. */
  hebtAb: 125,
  taumeltAb: 215,
  wuchtHoechstens: 1150,
  /** Einzelbilder Betäubung: Grund plus Wucht geteilt durch Teiler. */
  betaeubtGrund: 7,
  betaeubtTeiler: 11,
  betaeubtHoechstens: 80,
  /** So schnell fliegt hinaus, wer mit vollem Balken getroffen wird. */
  rauswurfTempo: 750,
  flugBremse: 4,
  /** So stark lenkt der Stick im Flug mit. */
  lenken: 3,
  /** Schneller wird man durch Lenken allein nicht. */
  lenkTempo: 90,
  liegen: 26,
  schutzNachLiegen: 14,
  schutzNachErscheinen: 110,
  schutzAnKante: 24,
  /** Starre bei der Landung, wenn man nach dem Spezial nach oben hilflos fällt. */
  hilflosLandung: 14,
  /** So viele Treffer am Stück hilft „Kombos klappen immer“ mit. */
  /** Bei „Kombos klappen immer“ fliegt jede Figur, als wäre sie so schwer. */
  komboGewicht: 85,
  komboHoechstens: 3,
  /** Und so viele Einzelbilder mehr bleiben dabei zum Nachsetzen. */
  komboZeit: 5,
  /** Endlosschleifen: So viele Punkte darf eine Schlagfolge sammeln, danach ist der Getroffene je Punkt um so viel Prozent kürzer wehrlos.
   * Ein Schlag zählt einen Punkt, direkt wiederholt `ketteGleich`. */
  /** Vergessen ist die Folge erst, wenn man eine menschliche Reaktionszeit lang wieder frei war. */
  kettePause: 12,
  ketteFrei: 4,
  ketteGleich: 2,
  ketteJe: 12,
  ketteMindestens: 25,
  /** Zwei Figuren schieben sich auseinander, wenn sie sich so nah kommen. */
  abstand: 820,
};

/** Schildkraft in Hundertstel Punkten: 5000 sind 50 Punkte. */
export const SCHILD = {
  voll: 5000,
  /** Verlust je Einzelbild beim Halten: Nach gut fünf Sekunden bricht er von allein. */
  schwund: 15,
  erholung: 8,
  /** Kraftverlust je Prozent Schaden. */
  jeSchaden: 119,
  nachBruch: 3750,
  senken: 11,
  /** Wer so kurz nach dem Loslassen getroffen wird, blockt perfekt. */
  perfekt: 5,
  /** So lange steht der Angreifer nach einem perfekten Block zusätzlich still. */
  perfektStarre: 9,
  /** Wie lange ein Block bindet, in Prozent: Schlag am Boden, Wuchtschlag, Luftangriff. */
  bindet: [100, 72, 33],
  benommen: 190,
  /** Wer die Richtung schon vorher hielt, weicht erst nach dieser Zeit aus. */
  gehaltenAb: 10,
};

/** Stampfer aus der Luft: So lange trifft der Aufprall, und so tief neben der Arena bricht der Sturz ab. */
export const AUFPRALL_DAUER = 3;
export const STURZ_ENDE = -900;
/** Unter dem Dach: frühestens und mit so viel Vorwarnung taucht man auf Knopfdruck auf. */
export const TAUCHEN = { mindestens: 20, warnung: 12, laengstens: 999, tempo: 175 } as const;
/** Schlummermond: so lange nach dem Aufprall heilt er, dann braucht er 20 Sekunden Pause. */
export const TROST = { nach: 26, pause: 960 } as const;

/** Ausweichen. `von` und `bis` begrenzen die unverwundbare Zeit. */
export const AUSWEICHEN = {
  stelle: { dauer: 26, von: 3, bis: 16 },
  rolle: { dauer: 31, von: 4, bis: 17 },
  luft: { dauer: 44, von: 3, bis: 27 },
  /** In der Luft mit Richtung: weiter, aber danach länger offen. */
  luftGezielt: { dauer: 60, von: 3, bis: 22 },
  /** Die Rolle bewegt sich nur in diesen Einzelbildern. */
  rollVon: 3,
  rollBis: 23,
  rollTempo: 158,
  luftTempo: 205,
  landung: 11,
  /** Jede Wiederholung dauert länger und schützt später. Nach dieser Pause ist man wieder frisch. */
  muedeDauer: 60,
  muedeHoechstens: 5,
};

export const GRIFF = {
  anlauf: 6,
  aktiv: 2,
  dauer: 34,
  /** Aus dem Schild heraus dauert der Griff länger. */
  ausSchild: 4,
  /** Reichweite: hinten, vorn, unten, oben. */
  kasten: [0, 1180, 400, 1500],
  abstand: 720,
  /** So lange hält man fest: Grund, dazu je Prozent Schaden in Hundertsteln. */
  haltenGrund: 62,
  haltenJeProzent: 45,
  haltenHoechstens: 130,
  /** So viel Haltezeit kostet jeder Druck des Festgehaltenen. */
  strampeln: 5,
  mindestens: 7,
  stossSchaden: 1,
  stossPause: 15,
  /** Nach Wurf oder Losreißen kann man so lange nicht wieder gepackt werden. */
  sperre: 70,
};
