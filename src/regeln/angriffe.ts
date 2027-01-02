/** Alle Angriffe mit ihren Werten. Zeiten in Einzelbildern, Längen in Tausendstel Meter, Schaden in Prozent. */
export const Schlag = {
  Leicht: 0, Nachschlag: 1, Seite: 2, Hoch: 3, Tief: 4, Lauf: 5,
  LuftNeutral: 6, LuftVorn: 7, LuftHinten: 8, LuftHoch: 9, LuftTief: 10,
  WuchtSeite: 11, WuchtHoch: 12, WuchtTief: 13,
  WurfVorn: 14, WurfZurueck: 15, WurfHoch: 16, WurfTief: 17,
  SpezialStand: 18, SpezialSeite: 19, SpezialHoch: 20, SpezialTief: 21, Super: 22,
  /** Stampfer mit der Spezialtaste: in der Luft nach unten. Der mit der Angriffstaste ist `LuftTief`. */
  SpezialSturz: 23,
  /** Kein Angriff einer Figur: der Blitz im Sturm. */
  Blitz: 24,
  /** Traummond: von fliegendem Spielzeug getroffen, und aus großer Höhe heruntergerissen. */
  Brocken: 25, Absturz: 26,
  /** Trägerschiff: vom landenden oder startenden Jäger erfasst. */
  Jaeger: 27,
  /** Burgruine: vom Spiegelgeist eines anderen getroffen. */
  Spiegel: 28,
} as const;

export interface Angriff {
  anlauf: number;
  aktiv: number;
  ende: number;
  schaden: number;
  /** Trefferfläche, gemessen von den Füßen: hinten, vorn, unten, oben. */
  kasten: readonly [number, number, number, number];
  /** Flugrichtung in Hundertsteln: nach vorn, nach oben. */
  stoss: readonly [number, number];
  /** Rückstoß: Grundstärke und Zuwachs je Prozent Schaden (in Hundertsteln). */
  basis: number;
  wachs: number;
  /** Schleudert immer vom Angreifer weg, auch nach hinten. */
  beidseitig?: boolean;
  /** Wuchtschlag: lässt sich aufladen. */
  wucht?: boolean;
  /** Starre, wenn man mitten im Luftangriff landet. */
  landung?: number;
  /** Schwung nach vorn beim Zuschlagen. */
  schub?: number;
  /** Mit „Kombos klappen immer“ fliegt der Gegner so, als hätte er genau so viel Schaden. */
  kombo?: number;
  sturz?: Sturz;
}
/** Stampfer: Nach dem Anlauf geht es senkrecht hinunter, egal wie man vorher flog. Erst beim Aufprall läuft die Zeit weiter. */
export interface Sturz {
  tempo: number;
  /** Trifft beim Aufprall, unabhängig vom Treffer im Fallen. */
  aufprall: Pick<Angriff, 'schaden' | 'kasten' | 'stoss' | 'basis' | 'wachs'>;
  /** Hüpft vom Boden wieder hoch. */
  prallt?: number;
  /** Verschwindet so lange im Boden und schlägt erst beim Auftauchen zu. */
  taucht?: number;
  /** Heilt so viele Prozent, wenn sie nicht gestört wird. */
  heilt?: number;
}

export const TILDA_ANGRIFFE: readonly Angriff[] = [
  { anlauf: 4, aktiv: 3, ende: 9, schaden: 4, kasten: [0, 1050, 750, 1550], stoss: [90, 40], basis: 70, wachs: 60, schub: 30, kombo: 30 },
  { anlauf: 4, aktiv: 3, ende: 13, schaden: 5, kasten: [0, 1150, 700, 1600], stoss: [80, 60], basis: 130, wachs: 110, schub: 45 },
  { anlauf: 6, aktiv: 4, ende: 14, schaden: 8, kasten: [0, 1600, 550, 1400], stoss: [84, 54], basis: 130, wachs: 150, schub: 40 },
  { anlauf: 5, aktiv: 5, ende: 13, schaden: 6, kasten: [-450, 850, 1100, 2500], stoss: [15, 99], basis: 190, wachs: 130, kombo: 105 },
  { anlauf: 4, aktiv: 4, ende: 12, schaden: 5, kasten: [0, 1350, 0, 500], stoss: [45, 89], basis: 165, wachs: 90, kombo: 150 },
  { anlauf: 6, aktiv: 9, ende: 15, schaden: 9, kasten: [-100, 1150, 0, 900], stoss: [60, 80], basis: 170, wachs: 130 },
  { anlauf: 5, aktiv: 10, ende: 9, schaden: 7, kasten: [-1100, 1650, 300, 1800], stoss: [80, 60], basis: 130, wachs: 140, beidseitig: true, landung: 6 },
  { anlauf: 7, aktiv: 5, ende: 13, schaden: 10, kasten: [0, 1350, -200, 1350], stoss: [82, 57], basis: 140, wachs: 185, landung: 9 },
  { anlauf: 7, aktiv: 4, ende: 14, schaden: 10, kasten: [-1400, 0, 450, 1300], stoss: [-85, 53], basis: 150, wachs: 200, landung: 10 },
  { anlauf: 5, aktiv: 6, ende: 13, schaden: 7, kasten: [-700, 700, 1200, 2600], stoss: [12, 99], basis: 160, wachs: 160, landung: 8 },
  { anlauf: 9, aktiv: 6, ende: 17, schaden: 4, kasten: [-450, 500, -450, 900], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, sturz: { tempo: 430, aufprall: { schaden: 8, kasten: [-1100, 1100, -100, 700], stoss: [30, 95], basis: 170, wachs: 120 } } },
  { anlauf: 13, aktiv: 4, ende: 24, schaden: 13, kasten: [-100, 1900, 250, 1950], stoss: [77, 64], basis: 190, wachs: 345, wucht: true, schub: 70 },
  { anlauf: 13, aktiv: 6, ende: 25, schaden: 12, kasten: [-900, 1100, 900, 3050], stoss: [8, 100], basis: 200, wachs: 385, wucht: true },
  { anlauf: 11, aktiv: 5, ende: 24, schaden: 11, kasten: [-1650, 1650, 0, 1000], stoss: [80, 60], basis: 190, wachs: 310, wucht: true, beidseitig: true },
];

export interface Wurf {
  /** Einzelbilder bis zum Loslassen, danach bis man wieder frei ist. */
  anlauf: number;
  ende: number;
  schaden: number;
  stoss: readonly [number, number];
  basis: number;
  wachs: number;
  /** Bahn des Geworfenen bis zum Loslassen: Mitte und Ende, nach vorn und nach oben. */
  bahn: readonly [number, number, number, number];
  /** Wie bei `Angriff`. */
  kombo?: number;
}
/** Vorn, zurück, hoch, tief: in der Reihenfolge der Nummern ab WurfVorn. */
export const TILDA_WUERFE: readonly Wurf[] = [
  { anlauf: 22, ende: 16, schaden: 8, stoss: [86, 50], basis: 250, wachs: 105, bahn: [250, 250, 950, 350] },
  { anlauf: 28, ende: 17, schaden: 9, stoss: [-84, 54], basis: 250, wachs: 125, bahn: [100, 1500, -950, 500] },
  { anlauf: 24, ende: 18, schaden: 7, stoss: [6, 100], basis: 260, wachs: 110, bahn: [500, 0, 250, 1150], kombo: 50 },
  { anlauf: 26, ende: 16, schaden: 6, stoss: [38, 92], basis: 215, wachs: 60, bahn: [500, 1500, 800, 0], kombo: 70 },
];

export const ONNO_ANGRIFFE: readonly Angriff[] = [
  { anlauf: 7, aktiv: 3, ende: 15, schaden: 7, kasten: [0, 1250, 700, 1700], stoss: [92, 38], basis: 90, wachs: 38, schub: 30, kombo: 20 },
  { anlauf: 6, aktiv: 4, ende: 16, schaden: 8, kasten: [0, 1750, 600, 2600], stoss: [80, 60], basis: 160, wachs: 120, schub: 45 },
  { anlauf: 11, aktiv: 4, ende: 25, schaden: 9, kasten: [0, 2250, 450, 1600], stoss: [84, 54], basis: 160, wachs: 170, schub: 45 },
  { anlauf: 10, aktiv: 4, ende: 26, schaden: 9, kasten: [-600, 950, 1200, 3000], stoss: [15, 99], basis: 215, wachs: 170 },
  { anlauf: 9, aktiv: 4, ende: 18, schaden: 7, kasten: [0, 1950, 0, 550], stoss: [45, 89], basis: 175, wachs: 95 },
  { anlauf: 9, aktiv: 8, ende: 19, schaden: 11, kasten: [-100, 1250, 200, 1700], stoss: [72, 69], basis: 185, wachs: 145 },
  { anlauf: 8, aktiv: 9, ende: 12, schaden: 9, kasten: [-1150, 2100, 100, 2250], stoss: [80, 60], basis: 145, wachs: 150, beidseitig: true, landung: 9 },
  { anlauf: 11, aktiv: 5, ende: 17, schaden: 13, kasten: [0, 1800, -350, 1750], stoss: [80, 60], basis: 155, wachs: 200, landung: 13 },
  { anlauf: 10, aktiv: 4, ende: 17, schaden: 13, kasten: [-1600, 0, 450, 1550], stoss: [-84, 54], basis: 160, wachs: 205, landung: 13 },
  { anlauf: 8, aktiv: 6, ende: 16, schaden: 11, kasten: [-1000, 850, 1400, 3200], stoss: [12, 99], basis: 170, wachs: 170, landung: 11 },
  { anlauf: 15, aktiv: 6, ende: 30, schaden: 6, kasten: [-600, 650, -400, 1000], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, sturz: { tempo: 470, aufprall: { schaden: 12, kasten: [-2100, 2100, -100, 900], stoss: [72, 69], basis: 195, wachs: 215 } } },
  { anlauf: 20, aktiv: 4, ende: 30, schaden: 19, kasten: [-100, 2800, 200, 2150], stoss: [77, 64], basis: 200, wachs: 345, wucht: true, schub: 70 },
  { anlauf: 20, aktiv: 6, ende: 30, schaden: 17, kasten: [-1000, 1250, 900, 3650], stoss: [8, 100], basis: 205, wachs: 380, wucht: true },
  { anlauf: 18, aktiv: 5, ende: 30, schaden: 16, kasten: [-2100, 2000, 0, 1650], stoss: [80, 60], basis: 200, wachs: 310, wucht: true, beidseitig: true },
];

export const ONNO_WUERFE: readonly Wurf[] = [
  { anlauf: 26, ende: 18, schaden: 11, stoss: [86, 50], basis: 260, wachs: 125, bahn: [250, 400, 1050, 500] },
  { anlauf: 36, ende: 19, schaden: 12, stoss: [-84, 54], basis: 260, wachs: 145, bahn: [100, 1700, -1050, 600] },
  { anlauf: 28, ende: 11, schaden: 8, stoss: [6, 100], basis: 360, wachs: 35, kombo: 30, bahn: [500, 0, 250, 1450] },
  { anlauf: 30, ende: 7, schaden: 7, stoss: [38, 92], basis: 240, wachs: 35, kombo: 15, bahn: [500, 1700, 850, 0] },
];

/** Spezialangriff. Die Paare sind erstes und letztes Einzelbild. Schaden 0 heißt: trifft nicht selbst. */
export interface Spezial extends Angriff {
  /** Nummer in `GESCHOSSE`, fliegt nach dem Anlauf los. */
  wirft?: number;
  /** Steckt in dieser Zeit Treffer bis zu so viel Schaden weg, ohne zu fliegen. */
  panzer?: readonly [number, number, number];
  /** Macht sich so flach, dass hohe Schläge und Geschosse darüber hinweggehen. */
  flach?: readonly [number, number];
  /** Ruft nach dem Anlauf so viele Geisterritter. */
  ritter?: number;
  /** Wirft Geschosse zurück. */
  spiegelt?: readonly [number, number];
  /** Bewegt sich in dieser Zeit mit festem Tempo nach vorn. */
  sturm?: readonly [number, number, number];
  /** Einzelbild, Tempo nach oben und zur Seite. Danach fällt man hilflos bis zur Landung oder Kante. */
  hub?: readonly [number, number, number];
  /** Trifft mehrfach: alle so viele Einzelbilder mit diesen Werten, erst der letzte Treffer zählt voll. */
  folge?: Pick<Angriff, 'schaden' | 'stoss' | 'basis' | 'wachs'> & { alle: number };
  /** Bis zu diesem Einzelbild steht die Figur still, auch in der Luft und im Sturm. */
  steht?: number;
  /** Bis zu so viele Einzelbilder hält man die Taste für einen größeren Wurf. */
  halten?: number;
  /** Ab diesem Einzelbild reitet sie auf dem Mond, höchstens so viele Einzelbilder. */
  reitet?: readonly [number, number];
  /** Für so viele Einzelbilder ist der mittlere Teil der Bewegung in Blender gebaut, im Spiel wird er gedehnt. */
  gebaut?: number;
  /** Lässt nach dem Anlauf Ziegel und zuletzt einen Schornstein vom Himmel fallen. */
  lawine?: number;
  /** Beepbobs Plasmastrahl. Trifft wie Onnos Leuchtfeuer über `folge`, hier geht es nur um Bild und Klang. */
  strahl?: true;
  /** Schickt beim Aufprall dieses Geschoss nach beiden Seiten über den Boden. */
  wellen?: number;
}
export interface GeschossArt extends Pick<Angriff, 'schaden' | 'stoss' | 'basis' | 'wachs' | 'kombo'> {
  schlag: number;
  vx: number; vy: number; schwerkraft: number;
  /** Einzelbilder, bis es von allein vergeht. */
  dauer: number;
  /** Halbe Größe. */
  halb: number;
  start: readonly [number, number];
  /** So viele darf eine Figur gleichzeitig haben. */
  hoechstens: number;
  /** Bleibt liegen, bis jemand hineinläuft. */
  liegt?: boolean;
  /** Lässt sich weder zerschlagen noch zurückwerfen. */
  fest?: boolean;
  scharfAb?: number;
  /** Wächst je Schritt um so viel Prozent. */
  waechst?: number;
  /** Fliegt durch alle hindurch und trifft jeden einmal. */
  durch?: boolean;
  /** Läuft am Boden entlang und vergeht am Rand. */
  amBoden?: boolean;
  /** Springt los und wird langsamer: So viel Prozent Tempo bleiben je Schritt. */
  bremst?: number;
  /** Gehaltene Taste macht ihn nicht größer, sondern schickt ihn weiter: so viel mehr Tempo je Schritt des Haltens. */
  weiter?: number;
}
export const Wurfding = { Ziegel: 0, Licht: 1, Laterne: 2, Hagel: 3, Schornstein: 4, Schall: 5, Plasma: 6, Welle: 7, Ritter: 8, Koenig: 9, Splitter: 10, Wache: 11 } as const;
export const GESCHOSSE: readonly GeschossArt[] = [
  { schlag: Schlag.SpezialStand, schaden: 5, stoss: [84, 54], basis: 90, wachs: 55, vx: 215, vy: 75, schwerkraft: 7, dauer: 90, halb: 200, start: [700, 1150], hoechstens: 2 },
  { schlag: Schlag.SpezialStand, schaden: 7, stoss: [88, 47], basis: 120, wachs: 80, vx: 185, vy: 0, schwerkraft: 0, dauer: 32, halb: 330, start: [900, 1150], hoechstens: 1 },
  { schlag: Schlag.SpezialTief, schaden: 11, stoss: [40, 92], basis: 205, wachs: 120, vx: 0, vy: 0, schwerkraft: 12, dauer: 720, halb: 520, start: [650, 300], hoechstens: 1, liegt: true, scharfAb: 40 },
  { schlag: Schlag.Super, schaden: 4, stoss: [30, 95], basis: 105, wachs: 20, vx: 22, vy: -225, schwerkraft: 1, dauer: 240, halb: 260, start: [900, 9500], hoechstens: 99 },
  { schlag: Schlag.Super, schaden: 16, stoss: [62, 78], basis: 235, wachs: 235, vx: 8, vy: -210, schwerkraft: 1, dauer: 240, halb: 720, start: [900, 9500], hoechstens: 99, fest: true },
  { schlag: Schlag.SpezialStand, schaden: 5, stoss: [86, 51], basis: 95, wachs: 60, vx: 175, vy: 0, schwerkraft: 0, dauer: 32, halb: 270, start: [450, 640], hoechstens: 2, waechst: 2 },
  { schlag: Schlag.SpezialStand, schaden: 5, stoss: [90, 43], basis: 85, wachs: 58, vx: 215, vy: -14, schwerkraft: 0, dauer: 38, halb: 230, start: [1200, 1400], hoechstens: 2 },
  { schlag: Schlag.SpezialSturz, schaden: 5, stoss: [45, 89], basis: 150, wachs: 75, vx: 170, vy: 0, schwerkraft: 0, dauer: 20, halb: 330, start: [500, 330], hoechstens: 2, amBoden: true },
  { schlag: Schlag.Super, schaden: 4, stoss: [88, 47], basis: 95, wachs: 20, vx: 235, vy: 0, schwerkraft: 0, dauer: 110, halb: 640, start: [-4200, 900], hoechstens: 99, fest: true, durch: true },
  { schlag: Schlag.Super, schaden: 12, stoss: [78, 63], basis: 230, wachs: 215, vx: 235, vy: 0, schwerkraft: 0, dauer: 110, halb: 950, start: [-4200, 1000], hoechstens: 99, fest: true, durch: true },
  { schlag: Schlag.SpezialSturz, schaden: 5, stoss: [50, 87], basis: 150, wachs: 75, vx: 135, vy: 125, schwerkraft: 9, dauer: 40, halb: 300, start: [450, 350], hoechstens: 2 },
  // Königswache: trifft mit der Lanze, `x` liegt ein Stück hinter ihrer Spitze
  { schlag: Schlag.SpezialStand, schaden: 6, stoss: [84, 54], basis: 110, wachs: 62, vx: 185, vy: 0, schwerkraft: 0, dauer: 26, halb: 480, start: [450, 1250], hoechstens: 1, scharfAb: 2, durch: true, bremst: 91, weiter: 2 },
];

/** Im Stand, zur Seite, nach oben, nach unten, Super: in der Reihenfolge der Nummern ab SpezialStand. */
export const TILDA_SPEZIAL: readonly Spezial[] = [
  { anlauf: 11, aktiv: 1, ende: 22, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 8, wirft: Wurfding.Ziegel },
  { anlauf: 11, aktiv: 13, ende: 32, schaden: 6, kasten: [-200, 900, 0, 750], stoss: [50, 87], basis: 170, wachs: 110, landung: 14, flach: [5, 27], sturm: [11, 25, 195] },
  { anlauf: 9, aktiv: 9, ende: 16, schaden: 7, kasten: [-300, 800, 900, 2700], stoss: [25, 97], basis: 185, wachs: 110, landung: 16, hub: [10, 392, 130] },
  { anlauf: 4, aktiv: 3, ende: 26, schaden: 3, kasten: [-300, 950, 300, 1600], stoss: [92, 40], basis: 170, wachs: 40, landung: 8, spiegelt: [3, 24] },
  { anlauf: 26, aktiv: 1, ende: 22, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 10, panzer: [0, 28, 99], steht: 27, lawine: 28 },
  { anlauf: 10, aktiv: 6, ende: 22, schaden: 3, kasten: [-450, 500, -350, 900], stoss: [40, 91], basis: 110, wachs: 40, beidseitig: true, sturz: { tempo: 430, taucht: 96, aufprall: { schaden: 8, kasten: [-750, 750, 0, 1900], stoss: [12, 99], basis: 190, wachs: 150 } } },
];
export const ONNO_SPEZIAL: readonly Spezial[] = [
  { anlauf: 18, aktiv: 1, ende: 35, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 10, wirft: Wurfding.Licht },
  { anlauf: 17, aktiv: 14, ende: 30, schaden: 12, kasten: [-100, 2100, 300, 1700], stoss: [80, 60], basis: 190, wachs: 185, landung: 18, panzer: [8, 28, 12], sturm: [16, 31, 165] },
  { anlauf: 13, aktiv: 8, ende: 20, schaden: 8, kasten: [-1100, 1100, -400, 2150], stoss: [72, 69], basis: 190, wachs: 120, beidseitig: true, landung: 20, hub: [14, 372, 45] },
  { anlauf: 13, aktiv: 1, ende: 20, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 10, wirft: Wurfding.Laterne },
  { anlauf: 36, aktiv: 90, ende: 30, schaden: 12, kasten: [500, 40000, 450, 2650], stoss: [84, 54], basis: 240, wachs: 225, landung: 14, panzer: [0, 127, 99], steht: 126, gebaut: 45,
    folge: { alle: 10, schaden: 2, stoss: [97, 12], basis: 50, wachs: 0 } },
  { anlauf: 14, aktiv: 6, ende: 32, schaden: 5, kasten: [-550, 600, -350, 1000], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, sturz: { tempo: 450, aufprall: { schaden: 12, kasten: [-850, 850, -100, 6500], stoss: [22, 97], basis: 200, wachs: 200 } } },
];

/** Adnaya: kurze Arme, dafür trägt ihre Stimme. Fast jeder Schlag ist eine Schallwelle. */
export const ADNAYA_ANGRIFFE: readonly Angriff[] = [
  { anlauf: 4, aktiv: 3, ende: 9, schaden: 3, kasten: [0, 1000, 150, 1200], stoss: [88, 45], basis: 65, wachs: 55, schub: 30, kombo: 30 },
  { anlauf: 4, aktiv: 3, ende: 13, schaden: 3, kasten: [0, 1100, 100, 1300], stoss: [80, 60], basis: 125, wachs: 105, schub: 40 },
  { anlauf: 7, aktiv: 4, ende: 14, schaden: 6, kasten: [0, 1300, 50, 1300], stoss: [84, 54], basis: 125, wachs: 140, schub: 30 },
  { anlauf: 5, aktiv: 5, ende: 13, schaden: 4, kasten: [-550, 750, 500, 2000], stoss: [12, 99], basis: 185, wachs: 120, kombo: 105 },
  { anlauf: 5, aktiv: 4, ende: 12, schaden: 4, kasten: [-650, 1150, 0, 450], stoss: [30, 95], basis: 160, wachs: 85, kombo: 150 },
  { anlauf: 6, aktiv: 10, ende: 16, schaden: 7, kasten: [-150, 900, 0, 850], stoss: [62, 78], basis: 165, wachs: 120 },
  { anlauf: 4, aktiv: 12, ende: 9, schaden: 4, kasten: [-780, 780, -50, 1100], stoss: [78, 62], basis: 120, wachs: 130, beidseitig: true, landung: 5 },
  { anlauf: 7, aktiv: 5, ende: 12, schaden: 8, kasten: [0, 1300, 0, 1150], stoss: [82, 57], basis: 135, wachs: 175, landung: 8 },
  { anlauf: 7, aktiv: 4, ende: 14, schaden: 9, kasten: [-1100, 100, 0, 950], stoss: [-86, 51], basis: 150, wachs: 195, landung: 9 },
  { anlauf: 5, aktiv: 6, ende: 12, schaden: 5, kasten: [-620, 620, 550, 1950], stoss: [10, 99], basis: 155, wachs: 150, landung: 7 },
  { anlauf: 9, aktiv: 6, ende: 14, schaden: 3, kasten: [-450, 450, -350, 600], stoss: [10, -99], basis: 80, wachs: 25, beidseitig: true, sturz: { tempo: 400, prallt: 250, aufprall: { schaden: 8, kasten: [-950, 950, -250, 650], stoss: [60, 80], basis: 160, wachs: 125 } } },
  { anlauf: 15, aktiv: 4, ende: 24, schaden: 11, kasten: [-50, 1950, -50, 1550], stoss: [78, 63], basis: 185, wachs: 330, wucht: true, schub: -40 },
  { anlauf: 14, aktiv: 6, ende: 25, schaden: 10, kasten: [-900, 900, 450, 2750], stoss: [6, 100], basis: 195, wachs: 365, wucht: true },
  { anlauf: 12, aktiv: 5, ende: 24, schaden: 9, kasten: [-1550, 1550, 0, 700], stoss: [80, 60], basis: 185, wachs: 295, wucht: true, beidseitig: true },
];
export const ADNAYA_WUERFE: readonly Wurf[] = [
  { anlauf: 26, ende: 16, schaden: 7, stoss: [86, 50], basis: 250, wachs: 100, bahn: [250, 250, 900, 350] },
  { anlauf: 26, ende: 17, schaden: 8, stoss: [-84, 54], basis: 250, wachs: 120, bahn: [100, 1200, -850, 400] },
  { anlauf: 36, ende: 18, schaden: 6, stoss: [6, 100], basis: 260, wachs: 105, bahn: [450, 0, 200, 850], kombo: 50 },
  { anlauf: 30, ende: 16, schaden: 5, stoss: [38, 92], basis: 215, wachs: 60, bahn: [450, 1200, 750, 0], kombo: 70 },
];
/** Schrei, Lachanfall, Mondsichel, Trotzanfall, Mondritt. */
export const ADNAYA_SPEZIAL: readonly Spezial[] = [
  { anlauf: 12, aktiv: 1, ende: 22, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 8, wirft: Wurfding.Schall, halten: 44 },
  { anlauf: 8, aktiv: 27, ende: 22, schaden: 5, kasten: [-450, 1250, 0, 1250], stoss: [74, 67], basis: 170, wachs: 115, landung: 14, sturm: [8, 34, 150],
    folge: { alle: 9, schaden: 2, stoss: [97, 25], basis: 75, wachs: 0 } },
  { anlauf: 8, aktiv: 13, ende: 15, schaden: 5, kasten: [-500, 700, 200, 1650], stoss: [22, 97], basis: 170, wachs: 95, landung: 14, hub: [9, 398, 145] },
  { anlauf: 9, aktiv: 21, ende: 20, schaden: 7, kasten: [-1500, 1500, 0, 750], stoss: [70, 71], basis: 175, wachs: 110, beidseitig: true, landung: 10,
    folge: { alle: 7, schaden: 2, stoss: [15, 60], basis: 60, wachs: 0 } },
  { anlauf: 14, aktiv: 1, ende: 14, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 10, panzer: [0, 13, 99], steht: 13, reitet: [14, 336] },
  { anlauf: 10, aktiv: 6, ende: 50, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, sturz: { tempo: 300, heilt: 12, aufprall: { schaden: 1, kasten: [-1300, 1300, -100, 800], stoss: [90, 43], basis: 120, wachs: 0 } } },
];

/** Beepbob: hält mit der Plasmakanone auf Abstand. Kommt ihm jemand nah, hilft das Laserschwert, mit beiden Händen geführt.
 * Seine Reichweite ist sein Vorteil: Die Flächen der Schwerthiebe gehen bis zur Klingenspitze, gemessen mit `werkzeuge/klinge.mjs`. */
export const KAI_ANGRIFFE: readonly Angriff[] = [
  { anlauf: 5, aktiv: 3, ende: 11, schaden: 4, kasten: [0, 1500, 550, 2100], stoss: [92, 38], basis: 75, wachs: 50, schub: 30, kombo: 25 },
  { anlauf: 5, aktiv: 3, ende: 14, schaden: 5, kasten: [0, 1300, 500, 1900], stoss: [80, 60], basis: 140, wachs: 110, schub: 40 },
  { anlauf: 7, aktiv: 4, ende: 20, schaden: 6, kasten: [0, 2480, 350, 1900], stoss: [84, 54], basis: 140, wachs: 150, schub: 35 },
  { anlauf: 6, aktiv: 5, ende: 17, schaden: 6, kasten: [-700, 1100, 1200, 3600], stoss: [12, 99], basis: 195, wachs: 135, kombo: 90 },
  { anlauf: 6, aktiv: 5, ende: 15, schaden: 6, kasten: [0, 1500, 0, 550], stoss: [42, 91], basis: 170, wachs: 90, kombo: 130 },
  { anlauf: 8, aktiv: 9, ende: 17, schaden: 9, kasten: [-100, 1300, 0, 1000], stoss: [62, 78], basis: 175, wachs: 130 },
  { anlauf: 5, aktiv: 9, ende: 11, schaden: 6, kasten: [-1950, 2700, 250, 2900], stoss: [80, 60], basis: 135, wachs: 135, beidseitig: true, landung: 7 },
  { anlauf: 8, aktiv: 5, ende: 15, schaden: 9, kasten: [0, 2250, -400, 1950], stoss: [82, 57], basis: 145, wachs: 180, landung: 11 },
  { anlauf: 8, aktiv: 4, ende: 15, schaden: 10, kasten: [-1500, 0, 100, 1500], stoss: [-85, 53], basis: 150, wachs: 190, landung: 11 },
  { anlauf: 7, aktiv: 6, ende: 14, schaden: 8, kasten: [-650, 900, 1500, 3000], stoss: [12, 99], basis: 160, wachs: 155, landung: 9 },
  { anlauf: 12, aktiv: 6, ende: 24, schaden: 5, kasten: [-450, 600, -1100, 1000], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, sturz: { tempo: 480, aufprall: { schaden: 7, kasten: [-1300, 1300, -100, 1100], stoss: [35, 94], basis: 185, wachs: 150 } } },
  { anlauf: 16, aktiv: 4, ende: 27, schaden: 15, kasten: [-100, 2600, 100, 2150], stoss: [77, 64], basis: 192, wachs: 335, wucht: true, schub: 65 },
  { anlauf: 16, aktiv: 6, ende: 28, schaden: 14, kasten: [-650, 850, 1300, 3600], stoss: [8, 100], basis: 200, wachs: 370, wucht: true },
  { anlauf: 14, aktiv: 5, ende: 27, schaden: 13, kasten: [-2000, 2850, 0, 1550], stoss: [80, 60], basis: 192, wachs: 300, wucht: true, beidseitig: true },
];
export const KAI_WUERFE: readonly Wurf[] = [
  { anlauf: 26, ende: 17, schaden: 9, stoss: [86, 50], basis: 255, wachs: 110, bahn: [250, 350, 1050, 450] },
  { anlauf: 30, ende: 18, schaden: 10, stoss: [-84, 54], basis: 255, wachs: 130, bahn: [100, 1700, -1050, 600] },
  { anlauf: 26, ende: 17, schaden: 7, stoss: [6, 100], basis: 270, wachs: 100, bahn: [500, 0, 250, 1400], kombo: 50 },
  { anlauf: 28, ende: 14, schaden: 7, stoss: [38, 92], basis: 222, wachs: 55, bahn: [500, 1700, 850, 0], kombo: 60 },
];
/** Plasmaschuss, Düsenrutscher, Raketenstart, Klingenwirbel, Dauerstrahl, Triebwerksstampfer. */
export const KAI_SPEZIAL: readonly Spezial[] = [
  { anlauf: 13, aktiv: 1, ende: 24, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 8, wirft: Wurfding.Plasma, halten: 40 },
  { anlauf: 10, aktiv: 15, ende: 28, schaden: 7, kasten: [-300, 1250, 0, 850], stoss: [48, 88], basis: 175, wachs: 115, landung: 15, flach: [6, 26], sturm: [10, 25, 185] },
  { anlauf: 9, aktiv: 9, ende: 17, schaden: 7, kasten: [-650, 650, -900, 900], stoss: [55, 84], basis: 180, wachs: 110, beidseitig: true, landung: 17, hub: [10, 372, 95] },
  { anlauf: 10, aktiv: 19, ende: 22, schaden: 6, kasten: [-1900, 2300, 500, 1900], stoss: [76, 65], basis: 185, wachs: 125, beidseitig: true, landung: 12,
    folge: { alle: 6, schaden: 2, stoss: [12, 60], basis: 60, wachs: 0 } },
  { anlauf: 26, aktiv: 90, ende: 31, schaden: 10, kasten: [300, 40000, 250, 1850], stoss: [84, 54], basis: 230, wachs: 215, landung: 14, panzer: [0, 117, 99], steht: 116, gebaut: 10, strahl: true,
    folge: { alle: 10, schaden: 2, stoss: [97, 12], basis: 50, wachs: 0 } },
  { anlauf: 13, aktiv: 6, ende: 28, schaden: 4, kasten: [-500, 550, -450, 900], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, wellen: Wurfding.Welle,
    sturz: { tempo: 440, aufprall: { schaden: 7, kasten: [-900, 900, -100, 1300], stoss: [25, 97], basis: 180, wachs: 135 } } },
];

/** Sojina: langes Schwert, klare Hiebe. Reicht weit, muss dafür Abstand halten. */
export const SOJINA_ANGRIFFE: readonly Angriff[] = [
  { anlauf: 6, aktiv: 3, ende: 10, schaden: 4, kasten: [0, 1950, 450, 1750], stoss: [90, 40], basis: 72, wachs: 55, schub: 28, kombo: 28 },
  { anlauf: 5, aktiv: 3, ende: 14, schaden: 5, kasten: [-550, 1600, 600, 1700], stoss: [80, 60], basis: 132, wachs: 110, schub: 40 },
  { anlauf: 9, aktiv: 4, ende: 18, schaden: 6, kasten: [0, 1800, 450, 1600], stoss: [84, 54], basis: 135, wachs: 150, schub: 35 },
  { anlauf: 6, aktiv: 5, ende: 15, schaden: 6, kasten: [-750, 950, 1100, 2950], stoss: [14, 99], basis: 192, wachs: 130, kombo: 100 },
  { anlauf: 6, aktiv: 4, ende: 14, schaden: 6, kasten: [0, 1700, -150, 500], stoss: [44, 90], basis: 168, wachs: 90, kombo: 140 },
  { anlauf: 8, aktiv: 7, ende: 18, schaden: 7, kasten: [0, 2050, 500, 1500], stoss: [66, 75], basis: 172, wachs: 130 },
  { anlauf: 6, aktiv: 10, ende: 10, schaden: 5, kasten: [-1300, 1950, 300, 2200], stoss: [80, 60], basis: 132, wachs: 135, beidseitig: true, landung: 7 },
  { anlauf: 8, aktiv: 5, ende: 16, schaden: 8, kasten: [0, 1600, -300, 1800], stoss: [82, 57], basis: 142, wachs: 170, landung: 10 },
  { anlauf: 8, aktiv: 4, ende: 15, schaden: 9, kasten: [-1700, 0, 500, 1750], stoss: [-85, 53], basis: 150, wachs: 190, landung: 11 },
  { anlauf: 6, aktiv: 6, ende: 14, schaden: 6, kasten: [-1000, 950, 1300, 3050], stoss: [12, 99], basis: 160, wachs: 155, landung: 9 },
  { anlauf: 10, aktiv: 6, ende: 22, schaden: 5, kasten: [-350, 500, -750, 1050], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, sturz: { tempo: 460, aufprall: { schaden: 8, kasten: [-1000, 1000, -100, 900], stoss: [32, 95], basis: 180, wachs: 135 } } },
  { anlauf: 16, aktiv: 4, ende: 27, schaden: 14, kasten: [-100, 2200, 200, 2200], stoss: [77, 64], basis: 191, wachs: 340, wucht: true, schub: 60 },
  { anlauf: 15, aktiv: 6, ende: 30, schaden: 13, kasten: [-900, 950, 1000, 3300], stoss: [8, 100], basis: 200, wachs: 375, wucht: true },
  { anlauf: 13, aktiv: 5, ende: 26, schaden: 12, kasten: [-1900, 1900, 0, 1200], stoss: [80, 60], basis: 191, wachs: 305, wucht: true, beidseitig: true },
];
export const SOJINA_WUERFE: readonly Wurf[] = [
  { anlauf: 26, ende: 16, schaden: 8, stoss: [86, 50], basis: 250, wachs: 105, bahn: [250, 350, 950, 450] },
  { anlauf: 26, ende: 17, schaden: 9, stoss: [-84, 54], basis: 250, wachs: 125, bahn: [100, 1500, -950, 500] },
  { anlauf: 30, ende: 17, schaden: 6, stoss: [6, 100], basis: 262, wachs: 100, bahn: [500, 0, 250, 1300], kombo: 50 },
  { anlauf: 28, ende: 14, schaden: 6, stoss: [38, 92], basis: 218, wachs: 55, bahn: [500, 1600, 800, 0], kombo: 65 },
];
/** Königswache, Sturmstich, Aufwärtshieb, Schwertwirbel, Geisterritter, Kronenschlag. */
export const SOJINA_SPEZIAL: readonly Spezial[] = [
  { anlauf: 13, aktiv: 1, ende: 33, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 8, wirft: Wurfding.Wache, halten: 30 },
  { anlauf: 12, aktiv: 9, ende: 27, schaden: 9, kasten: [0, 2100, 550, 1450], stoss: [82, 57], basis: 175, wachs: 135, landung: 16, sturm: [11, 20, 260] },
  { anlauf: 8, aktiv: 15, ende: 14, schaden: 5, kasten: [-1650, 1650, 300, 3100], stoss: [25, 97], basis: 178, wachs: 100, beidseitig: true, landung: 17, hub: [9, 388, 120],
    folge: { alle: 5, schaden: 2, stoss: [12, 99], basis: 150, wachs: 0 } },
  { anlauf: 9, aktiv: 20, ende: 21, schaden: 5, kasten: [-1550, 1950, 400, 1700], stoss: [74, 67], basis: 180, wachs: 118, beidseitig: true, landung: 12,
    folge: { alle: 7, schaden: 2, stoss: [12, 60], basis: 60, wachs: 0 } },
  { anlauf: 28, aktiv: 1, ende: 24, schaden: 0, kasten: [0, 0, 0, 0], stoss: [0, 0], basis: 0, wachs: 0, landung: 10, panzer: [0, 30, 99], steht: 30, ritter: 9 },
  { anlauf: 12, aktiv: 6, ende: 26, schaden: 4, kasten: [-450, 450, -350, 900], stoss: [10, -99], basis: 90, wachs: 30, beidseitig: true, wellen: Wurfding.Splitter,
    sturz: { tempo: 430, aufprall: { schaden: 7, kasten: [-850, 850, -100, 1200], stoss: [25, 97], basis: 180, wachs: 135 } } },
];
