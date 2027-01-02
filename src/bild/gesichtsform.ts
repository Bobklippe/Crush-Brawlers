/**
 * Formt Köpfe mit Reglern statt mit neuen Modellen. Jeder Regler ist ein weiches Verschiebefeld im Raum um den Kopf, ein Kopf ist nur eine kurze Liste Zahlen.
 * Gerechnet wird in Augenabständen: Nullpunkt mitten zwischen den Augen, x zur Seite, y nach oben, z nach vorn. Derselbe Regler passt so auf jeden Crush.
 * Kennt weder Three.js noch den Browser. Nur Aussehen, nie Regeln oder Trefferflächen.
 */
export type Punkt = [number, number, number];
/** Wo am Kopf etwas sitzt, in Ruhehaltung des Modells. `hals` ist die Höhe, ab der sich nichts mehr bewegt, sonst reißt die Naht zum Kragen. */
export interface Marken { links: Punkt; rechts: Punkt; mund: Punkt; hals: number }
export interface Masse { mitte: Punkt; weit: number; mund: Punkt; hals: number }

export const masse = (m: Marken): Masse => {
  const mitte = [0, 1, 2].map((i) => (m.links[i]! + m.rechts[i]!) / 2) as Punkt, weit = Math.hypot(...m.links.map((t, i) => t - m.rechts[i]!));
  return { mitte, weit, mund: m.mund.map((t, i) => (t - mitte[i]!) / weit) as Punkt, hals: (m.hals - mitte[1]) / weit };
};

const stufe = (a: number, b: number, x: number): number => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const glocke = (x: number, breit: number): number => Math.exp(-((x / breit) ** 2));
const band = (a: number, b: number, rand: number, y: number): number => stufe(a - rand, a + rand, y) * (1 - stufe(b - rand, b + rand, y));

/** Ein Punkt am Kopf: `a` ist der Abstand von der Mitte, `s` die Seite, `m` die Höhe des Mundes, `mz` seine Tiefe, `h` der Hals. */
interface Ort { x: number; y: number; z: number; a: number; s: number; m: number; mz: number; h: number }
type Feld = (o: Ort, k: number) => readonly [number, number, number];
/** `ganz` bewegt alles mit, `gross` lässt Augen und Mund in Form und schiebt sie nur mit, `klein` formt eine Stelle. `iris` und `wimper` ändern nur das Auge selbst, `kante` glättet oder schärft die Haut einer Stelle. */
type Art = 'ganz' | 'gross' | 'klein' | 'farbe' | 'iris' | 'wimper' | 'kante';
export const TEILE = ['kopf', 'schaedel', 'stirn', 'brauen', 'augen', 'iris', 'lider', 'nase', 'wangen', 'mund', 'kiefer', 'kinn', 'ohren', 'hals', 'malerei', 'gruppen'] as const;
export type Teil = (typeof TEILE)[number];
export interface Regler { id: string; teil: Teil; art: Art; weit: number; de: string; en: string; einfach?: boolean; feld?: Feld; /** Nur für `kante`: wo sie wirkt. */ maske?: (o: Ort) => number; /** Farben unter dem Schieber, von links nach rechts. */ bahn?: readonly string[] }

const vorn = (z: number): number => stufe(-0.25, 0.2, z);
const auge = (o: Ort): number => 1 - stufe(0.42, 0.85, Math.hypot(o.a - 0.5, o.y, o.z));
const braue = (o: Ort): number => glocke(o.a - 0.5, 0.45) * glocke(o.y - 0.38, 0.2) * vorn(o.z) * stufe(0.2, 0.36, Math.hypot(o.a - 0.5, o.y));
const mund = (o: Ort): number => glocke(o.x, 0.45) * glocke(o.y - o.m, 0.26) * vorn(o.z);
const nase = (o: Ort, hoch: number, breit: number, lang: number): number => glocke(o.x, breit) * glocke(o.y - o.m * hoch, lang) * stufe(0.1, 0.45, o.z);
const ohr = (o: Ort): number => stufe(1.0, 1.25, o.a) * glocke(o.y + 0.2, 0.5) * glocke(o.z + 0.85, 0.5);
const kiefer = (o: Ort): number => stufe(-0.3, o.m, o.y) * stufe(o.h, o.m - 0.3, o.y) * stufe(-1.3, -0.5, o.z);
const kinn = (o: Ort): number => stufe(o.m + 0.1, o.m - 0.35, o.y) * stufe(o.h, o.m - 0.4, o.y) * stufe(-0.8, 0, o.z);
const halsband = (o: Ort): number => stufe(o.h, o.h + 0.25, o.y) * stufe(o.m + 0.15, o.m - 0.35, o.y);

const R = (teil: Teil, art: Art, id: string, de: string, en: string, weit: number, feld?: Feld, einfach = false): Regler => ({ id, teil, art, weit, de, en, ...(feld && { feld }), ...(einfach && { einfach }) });
const K = (teil: Teil, id: string, maske: (o: Ort) => number): Regler => ({ id, teil, art: 'kante', weit: 1, de: 'Übergänge weich bis kantig', en: 'Transitions soft to angular', maske: (o) => maske(o) * (1 - auge(o)) * (1 - Math.min(1, 1.6 * glocke(o.x, 0.36) * glocke(o.y - o.m, 0.16) * vorn(o.z))) });
/** Farben, durch die ein Schieber läuft. 0 heißt: die eigene Farbe bleibt. */
export const IRISFARBEN = ['#4a2410', '#8a4a12', '#b8791c', '#7f8a2c', '#3f8f4a', '#2f9a94', '#3f86d0', '#2f55c0', '#7a52c8', '#8c98a4'] as const;
export const LIPPENFARBEN = ['#c98a78', '#d9796f', '#d85a52', '#c8323a', '#a81f3c', '#8a2352', '#6b2036', '#4a1826'] as const;
const F = (teil: Teil, id: string, de: string, en: string, bahn: readonly string[], einfach = true): Regler => ({ id, teil, art: 'farbe', weit: 1, de, en, bahn, einfach });
/** `weit` ist die Wirkung am Anschlag. Die Tests prüfen an allen fünf Köpfen, dass sich dabei nichts umfaltet. */
export const REGLER: readonly Regler[] = [
  R('kopf', 'ganz', 'kopfGross', 'Größe', 'Size', 0.12, (o, k) => [k * o.x, k * (o.y - o.h), k * (o.z + 0.9)], true),
  R('kopf', 'gross', 'kopfBreit', 'Breite', 'Width', 0.14, (o, k) => [k * o.x, 0, 0], true),
  R('kopf', 'gross', 'kopfHoch', 'Höhe', 'Height', 0.12, (o, k) => [0, k * o.y, 0], true),
  R('kopf', 'gross', 'kopfTief', 'Tiefe', 'Depth', 0.14, (o, k) => [0, 0, k * (o.z + 0.8)]),
  R('kopf', 'gross', 'gesichtLang', 'Gesicht kurz bis lang', 'Face short to long', 0.13, (o, k) => [0, k * Math.min(o.y, 0), 0], true),
  R('kopf', 'gross', 'kopfKantig', 'Rund bis kantig', 'Round to angular', 0.05, (o, k) => { const z = o.z + 0.8, r2 = o.x * o.x + z * z + 0.02, c = -(o.x ** 4 - 6 * o.x * o.x * z * z + z ** 4) / (r2 * r2); return [k * o.x * c, 0, k * z * c]; }),

  R('schaedel', 'gross', 'scheitelHoch', 'Scheitel flach bis hoch', 'Crown flat to high', 0.3, (o, k) => [0, k * stufe(0.4, 1.6, o.y), 0], true),
  R('schaedel', 'gross', 'scheitelSpitz', 'Scheitel breit bis spitz', 'Crown wide to pointed', 0.18, (o, k) => { const g = -k * stufe(0.6, 1.7, o.y); return [g * o.x, 0, g * (o.z + 0.9)]; }),
  R('schaedel', 'gross', 'hinterkopf', 'Hinterkopf flach bis gewölbt', 'Back of head flat to domed', 0.32, (o, k) => [0, 0, -k * stufe(-0.8, -1.9, o.z) * glocke(o.y - 0.3, 0.9)], true),
  R('schaedel', 'gross', 'hinterkopfHoch', 'Wölbung tief bis hoch', 'Dome low to high', 0.3, (o, k) => [0, k * stufe(-0.9, -1.9, o.z) * glocke(o.y - 0.2, 0.75), 0]),
  R('schaedel', 'gross', 'schlaefen', 'Schläfen', 'Temples', 0.1, (o, k) => [k * o.x * glocke(o.y - 0.5, 0.4) * stufe(-1.3, -0.5, o.z), 0, 0]),
  R('schaedel', 'gross', 'obenBreit', 'Breite oben', 'Width at top', 0.16, (o, k) => [k * o.x * stufe(0.3, 1.3, o.y), 0, 0]),
  R('schaedel', 'gross', 'hintenBreit', 'Breite hinten', 'Width at back', 0.16, (o, k) => [k * o.x * stufe(-0.8, -1.8, o.z), 0, 0]),

  R('stirn', 'klein', 'stirnVor', 'Nach hinten oder vorn', 'Back or forward', 0.26, (o, k) => [0, 0, k * glocke(o.x, 0.95) * glocke(o.y - 0.95, 0.4) * stufe(-0.9, 0, o.z)], true),
  R('stirn', 'klein', 'stirnBreit', 'Breite', 'Width', 0.24, (o, k) => [k * o.x * glocke(o.y - 0.9, 0.42) * stufe(-1.1, -0.2, o.z), 0, 0], true),
  R('stirn', 'klein', 'stirnHoch', 'Höhe', 'Height', 0.2, (o, k) => [0, k * stufe(0.55, 1.1, o.y) * stufe(-1, 0, o.z), 0], true),
  R('stirn', 'klein', 'brauenwulst', 'Brauenwulst', 'Brow ridge', 0.15, (o, k) => [0, 0, k * glocke(o.x, 0.8) * glocke(o.y - 0.42, 0.18) * vorn(o.z) * (1 - auge(o) * 0.5)]),
  K('stirn', 'kanteStirn', (o) => glocke(o.y - 0.6, 0.4) * stufe(1.05, 0.7, o.y) * stufe(-0.9, -0.1, o.z)),

  R('brauen', 'klein', 'braueHoch', 'Höhe', 'Height', 0.1, (o, k) => [0, k * braue(o), 0], true),
  R('brauen', 'klein', 'braueWeit', 'Abstand', 'Distance', 0.12, (o, k) => [o.s * k * braue(o) * stufe(0, 0.3, o.a), 0, 0]),
  R('brauen', 'klein', 'braueNeigung', 'Neigung', 'Tilt', 0.45, (o, k) => [0, k * (o.a - 0.5) * braue(o), 0], true),
  R('brauen', 'klein', 'braueBogen', 'Gerade bis geschwungen', 'Straight to arched', 0.16, (o, k) => [0, k * (glocke(o.a - 0.55, 0.22) - 0.45) * braue(o), 0]),
  R('brauen', 'klein', 'braueDick', 'Dicke', 'Thickness', 0.6, (o, k) => [0, k * (o.y - 0.38) * braue(o), 0], true),
  R('brauen', 'klein', 'braueLang', 'Länge', 'Length', 0.4, (o, k) => [o.s * k * (o.a - 0.5) * braue(o) * stufe(0, 0.2, o.a), 0, 0]),
  F('brauen', 'braueHell', 'Dunkler oder heller', 'Darker or lighter', ['#1a0e08', '#6b4a30', '#e0c8a0'], false),

  R('augen', 'klein', 'augeGross', 'Größe', 'Size', 0.18, (o, k) => { const g = k * auge(o); return [g * (o.a - 0.5) * o.s * stufe(0, 0.15, o.a), g * o.y, g * o.z]; }, true),
  R('augen', 'klein', 'augeBreit', 'Breite', 'Width', 0.2, (o, k) => [k * auge(o) * (o.a - 0.5) * o.s * stufe(0, 0.15, o.a), 0, 0]),
  // Das Lid dreht sich um die Querachse. Nur wenn Höhe und Tiefe gleich schrumpfen, schließt es noch über dem Auge
  R('augen', 'klein', 'augeHoch', 'Schmal bis weit offen', 'Narrow to wide open', 0.28, (o, k) => { const g = k * auge(o); return [0, g * o.y, Math.min(0, g) * o.z]; }, true),
  R('augen', 'klein', 'augeWeit', 'Abstand', 'Distance', 0.1, (o, k) => [o.s * k * auge(o) * stufe(0, 0.25, o.a), 0, 0], true),
  R('augen', 'klein', 'augeLage', 'Tiefer oder höher', 'Lower or higher', 0.16, (o, k) => [0, k * auge(o), 0]),
  R('augen', 'klein', 'augeNeigung', 'Neigung', 'Tilt', 0.26, (o, k) => { const g = k * auge(o) * stufe(0, 0.2, o.a); return [-o.s * g * o.y, g * (o.a - 0.5), 0]; }, true),
  R('augen', 'klein', 'augeVor', 'Tief liegend bis vorstehend', 'Deep-set to protruding', 0.16, (o, k) => [0, 0, k * auge(o)]),

  R('iris', 'iris', 'irisGross', 'Iris klein bis groß', 'Iris small to large', 0.24, undefined, true),
  R('iris', 'iris', 'pupille', 'Pupille klein bis groß', 'Pupil small to large', 0.55, undefined, true),
  F('iris', 'irisFarbe', 'Augenfarbe (ganz links: eigene)', 'Eye colour (far left: own)', IRISFARBEN),
  F('iris', 'irisHell', 'Dunkler oder heller', 'Darker or lighter', ['#14100e', '#6b6f78', '#e8f0ff']),
  R('iris', 'iris', 'glanz', 'Lichtpunkt klein bis groß', 'Highlight small to large', 0.9),

  R('lider', 'klein', 'lidFalte', 'Oberlid flach bis schwer', 'Upper lid flat to heavy', 0.12, (o, k) => [0, 0, k * glocke(o.a - 0.5, 0.3) * glocke(o.y - 0.34, 0.1) * vorn(o.z)], true),
  R('lider', 'klein', 'lidUnten', 'Unter dem Auge', 'Below the eye', 0.11, (o, k) => [0, 0, k * glocke(o.a - 0.5, 0.28) * glocke(o.y + 0.36, 0.11) * vorn(o.z)], true),
  R('lider', 'wimper', 'wimperDick', 'Wimpern fein bis dicht', 'Lashes fine to dense', 0.7, undefined, true),
  R('lider', 'wimper', 'wimperLang', 'Wimpern kurz bis geschwungen', 'Lashes short to swept', 0.13, undefined, true),

  R('nase', 'klein', 'naseGross', 'Größe', 'Size', 0.35, (o, k) => { const g = k * nase(o, 0.45, 0.26, 0.32); return [g * o.x, g * (o.y - o.m * 0.3) * 0.5, g * (o.z - 0.3)]; }, true),
  R('nase', 'klein', 'naseLang', 'Länge', 'Length', 0.13, (o, k) => [0, -k * nase(o, 0.52, 0.28, 0.24), 0], true),
  R('nase', 'klein', 'naseBreit', 'Breite', 'Width', 0.6, (o, k) => [k * o.x * nase(o, 0.5, 0.26, 0.3), 0, 0], true),
  R('nase', 'klein', 'naseVor', 'Flach bis vorstehend', 'Flat to prominent', 0.17, (o, k) => [0, 0, k * nase(o, 0.45, 0.24, 0.28)]),
  R('nase', 'klein', 'naseHoecker', 'Rücken hohl bis gebogen', 'Bridge hollow to curved', 0.14, (o, k) => [0, 0, k * nase(o, 0.16, 0.16, 0.17)]),
  R('nase', 'klein', 'naseSpitze', 'Spitze hängt oder zeigt hoch', 'Tip droops or turns up', 0.17, (o, k) => [0, k * nase(o, 0.45, 0.18, 0.18) * stufe(0.5, 0.75, o.z), 0], true),
  R('nase', 'klein', 'naseFluegel', 'Nasenflügel', 'Nostril wings', 0.6, (o, k) => [k * o.x * nase(o, 0.58, 0.26, 0.13), 0, 0]),
  R('nase', 'klein', 'naseWurzel', 'Ansatz zwischen den Augen', 'Root between the eyes', 0.14, (o, k) => [0, 0, k * nase(o, -0.05, 0.17, 0.2)]),
  K('nase', 'kanteNase', (o) => Math.min(1, 1.5 * nase(o, 0.42, 0.34, 0.42))),

  R('wangen', 'klein', 'wangeBreit', 'Wangenknochen schmal bis breit', 'Cheekbones narrow to wide', 0.18, (o, k) => [k * o.x * glocke(o.y - o.m * 0.4, 0.3) * stufe(0.4, 0.8, o.a) * stufe(-1, -0.3, o.z), 0, 0], true),
  R('wangen', 'klein', 'wangeHoch', 'Wangenknochen tief bis hoch', 'Cheekbones low to high', 0.2, (o, k) => [0, k * glocke(o.a - 0.95, 0.4) * glocke(o.y - o.m * 0.5, 0.3) * stufe(-1, -0.3, o.z), 0]),
  R('wangen', 'klein', 'wangeVoll', 'Hohl bis voll', 'Hollow to full', 0.17, (o, k) => { const g = k * glocke(o.a - 0.7, 0.34) * glocke(o.y - o.m * 0.85, 0.3) * stufe(-0.9, -0.1, o.z); return [o.s * g * 0.7 * stufe(0, 0.3, o.a), 0, g * 0.7]; }, true),
  K('wangen', 'kanteWange', (o) => glocke(o.a - 0.85, 0.45) * glocke(o.y - o.m * 0.5, 0.42) * stufe(-1, -0.3, o.z)),

  R('mund', 'klein', 'mundBreit', 'Breite', 'Width', 0.5, (o, k) => [k * o.x * mund(o), 0, 0], true),
  R('mund', 'klein', 'mundLage', 'Tiefer oder höher', 'Lower or higher', 0.1, (o, k) => [0, k * mund(o), 0], true),
  R('mund', 'klein', 'lippeOben', 'Oberlippe schmal bis voll', 'Upper lip thin to full', 0.68, (o, k) => [0, k * Math.max(0, o.y - o.m) * glocke(o.x, 0.35) * glocke(o.y - o.m, 0.13) * vorn(o.z), 0], true),
  R('mund', 'klein', 'lippeUnten', 'Unterlippe schmal bis voll', 'Lower lip thin to full', 0.75, (o, k) => [0, k * Math.min(0, o.y - o.m) * glocke(o.x, 0.35) * glocke(o.y - o.m, 0.15) * vorn(o.z), 0], true),
  R('mund', 'klein', 'mundWinkel', 'Winkel hängen oder lächeln', 'Corners droop or smile', 0.1, (o, k) => [0, k * (stufe(0.06, 0.26, o.a) - 0.25) * glocke(o.a, 0.42) * glocke(o.y - o.m, 0.2) * vorn(o.z), 0]),
  R('mund', 'klein', 'mundVor', 'Zurück oder vor', 'Back or forward', 0.17, (o, k) => [0, 0, k * mund(o)]),

  R('kiefer', 'gross', 'kieferBreit', 'Breite', 'Width', 0.2, (o, k) => [k * o.x * kiefer(o), 0, 0], true),
  R('kiefer', 'gross', 'kieferEckig', 'Weich bis eckig', 'Soft to square', 0.12, (o, k) => { const g = k * glocke(o.a - 0.95, 0.35) * glocke(o.y - o.m - 0.05, 0.28) * glocke(o.z + 0.55, 0.55); return [o.s * g * stufe(0, 0.3, o.a), -g * 0.5, 0]; }, true),
  R('kiefer', 'gross', 'kieferHoch', 'Ecke tief bis hoch', 'Corner low to high', 0.14, (o, k) => [0, k * glocke(o.a - 0.95, 0.4) * glocke(o.y - o.m, 0.32) * glocke(o.z + 0.65, 0.55), 0]),
  K('kiefer', 'kanteKiefer', (o) => kiefer(o) * stufe(0.35, 0.7, o.a) * (1 - ohr(o))),

  R('kinn', 'gross', 'kinnLang', 'Kurz bis lang', 'Short to long', 0.13, (o, k) => [0, -k * kinn(o), 0], true),
  R('kinn', 'gross', 'kinnBreit', 'Spitz bis breit', 'Pointed to wide', 0.36, (o, k) => [k * o.x * kinn(o), 0, 0], true),
  R('kinn', 'gross', 'kinnVor', 'Zurück oder vor', 'Back or forward', 0.26, (o, k) => [0, 0, k * kinn(o) * glocke(o.x, 0.5)], true),
  K('kinn', 'kanteKinn', (o) => kinn(o) * glocke(o.x, 0.6)),

  R('ohren', 'klein', 'ohrGross', 'Größe', 'Size', 0.3, (o, k) => { const g = k * ohr(o); return [g * (o.a - 1.2) * o.s * 0.5, g * (o.y + 0.2), g * (o.z + 0.85)]; }, true),
  R('ohren', 'klein', 'ohrHoch', 'Tiefer oder höher', 'Lower or higher', 0.14, (o, k) => [0, k * ohr(o), 0]),
  R('ohren', 'klein', 'ohrAb', 'Anliegend bis abstehend', 'Flat to sticking out', 0.12, (o, k) => [o.s * k * ohr(o) * stufe(-0.5, -1.1, o.z), 0, 0], true),

  R('hals', 'klein', 'halsDick', 'Dünn bis dick', 'Thin to thick', 0.25, (o, k) => { const g = k * (k < 0 ? 0.2 : 1) * halsband(o) * (1 - stufe(-0.5, -0.1, o.z)); return [g * o.x, 0, g * (o.z + 0.9)]; }, true),
  // Sojinas Kleid steckt innen im Hals. Wird der dünner oder länger, muss er es noch bedecken. Der ganze Kopf steigt oder sinkt, gedehnt wird nur das kurze Stück zwischen Kragen und Kinn
  R('hals', 'ganz', 'halsLang', 'Kurz bis lang', 'Short to long', 0.22, (o, k) => { const g = Math.max(0, k) * 0.55 * halsband(o) * (1 - stufe(-0.5, -0.1, o.z)); return [g * o.x, k * (k < 0 ? 0.7 : 1) * (o.m - o.h) * stufe(o.h, o.m, o.y), g * (o.z + 0.9)]; }, true),
  R('hals', 'klein', 'nackenTief', 'Nacken voll bis geschwungen', 'Nape full to curved', 0.18, (o, k) => [0, 0, k * glocke(o.y - o.m * 1.05, 0.38) * stufe(-1.0, -1.5, o.z) * stufe(o.h, o.h + 0.25, o.y)], true),
  R('hals', 'klein', 'nackenHoch', 'Ansatz am Schädel tief bis hoch', 'Base of skull low to high', 0.16, (o, k) => [0, k * glocke(o.y - o.m * 0.9, 0.4) * stufe(-0.9, -1.5, o.z) * stufe(o.h, o.h + 0.3, o.y), 0]),
  R('hals', 'klein', 'unterkinn', 'Unter dem Kinn straff bis voll', 'Below the chin firm to full', 0.12, (o, k) => [0, -k * glocke(o.x, 0.5) * glocke(o.y - o.m + 0.3, 0.26) * glocke(o.z + 0.35, 0.35) * stufe(o.h, o.h + 0.25, o.y), 0]),
  R('hals', 'klein', 'kieferkante', 'Kieferkante weich bis deutlich', 'Jaw edge soft to defined', 0.1, (o, k) => [-k * o.x * glocke(o.y - o.m + 0.28, 0.2) * stufe(0.15, 0.5, o.a) * stufe(-1.4, -0.7, o.z), 0, 0]),
  K('hals', 'kanteHals', (o) => halsband(o) * stufe(o.h + 0.25, o.h + 0.6, o.y) * 0.75),

  F('malerei', 'hautHell', 'Hautton dunkler oder heller', 'Skin darker or lighter', ['#4a2a1c', '#c98a62', '#f6d8c6']),
  F('malerei', 'hautTon', 'Hautton rosig bis golden', 'Skin rosy to golden', ['#e0a09c', '#d09a78', '#c8a05c']),
  F('malerei', 'lippenFarbe', 'Lippenfarbe (ganz links: eigene)', 'Lip colour (far left: own)', LIPPENFARBEN),
  R('malerei', 'farbe', 'nasenschatten', 'Schatten an der Nase', 'Shadow beside the nose', 1, undefined, true),
  R('malerei', 'farbe', 'hoehle', 'Tiefe um die Augen', 'Depth around the eyes', 1, undefined, true),
  R('malerei', 'farbe', 'lippenschatten', 'Schatten unter der Lippe', 'Shadow below the lip', 1),
  R('malerei', 'farbe', 'flaechen', 'Flächen von Wange und Kiefer', 'Planes of cheek and jaw', 1),
  R('malerei', 'farbe', 'wangenrot', 'Wangenrot', 'Blush', 1, undefined, true),
  R('malerei', 'farbe', 'licht', 'Lichter', 'Highlights', 1),
  R('malerei', 'farbe', 'kalt', 'Warm bis kühl', 'Warm to cool', 1),

  R('gruppen', 'gross', 'augenpartieHoch', 'Augenpartie tiefer oder höher', 'Eye area lower or higher', 0.12, (o, k) => [0, k * glocke(o.y - 0.15, 0.6) * stufe(-0.9, -0.1, o.z), 0], true),
  R('gruppen', 'klein', 'nasenpartieHoch', 'Nase tiefer oder höher', 'Nose lower or higher', 0.1, (o, k) => [0, k * nase(o, 0.35, 0.34, 0.34), 0], true),
  R('gruppen', 'ganz', 'mundpartieGross', 'Mundpartie Größe', 'Mouth area size', 0.2, (o, k) => { const g = k * glocke(o.x, 0.6) * glocke(o.y - o.m, 0.36) * vorn(o.z); return [g * o.x, g * (o.y - o.m), 0]; }, true),
  R('gruppen', 'gross', 'untergesichtVor', 'Untergesicht zurück oder vor', 'Lower face back or forward', 0.12, (o, k) => [0, 0, k * stufe(o.m * 0.5, o.m, o.y) * stufe(o.h, o.m - 0.3, o.y) * stufe(-0.9, 0, o.z)], true),
];
const NACH = new Map(REGLER.map((r) => [r.id, r]));

/** Stellung der Regler in ganzen Zahlen von -100 bis 100, 0 ist der Kopf, wie er war. Malerei beginnt bei 0, nur diese Farben gehen in beide Richtungen. */
const BEIDSEITIG = ['kalt', 'hautHell', 'hautTon', 'irisHell', 'braueHell'];
export const kleinst = (r: Regler): number => (r.art === 'farbe' && !BEIDSEITIG.includes(r.id) ? 0 : -100);
export type Werte = Readonly<Record<string, number>>;

/** Ein Stil legt sich über die eigenen Werte und ändert sie nicht. Form und Malerei immer etwa gleich stark, sonst wirkt ein Gesicht unheimlich. */
export const STILE = {
  natuerlich: { de: 'Natürlich', en: 'Natural', werte: { augeGross: -50, naseGross: 25, mundBreit: 20, nasenschatten: 55, hoehle: 35, lippenschatten: 40, flaechen: 25, wangenrot: 25, licht: 25 } },
  gemalt: { de: 'Gemalt', en: 'Painted', werte: { naseGross: 15, nasenschatten: 80, hoehle: 65, lippenschatten: 60, flaechen: 70, wangenrot: 55, licht: 60 } },
  weich: { de: 'Weich', en: 'Soft', werte: { augeGross: 25, wangeVoll: 35, kinnLang: -25, nasenschatten: 30, hoehle: 15, lippenschatten: 25, wangenrot: 70, licht: 30 } },
  kantig: { de: 'Kantig', en: 'Angular', werte: { augeGross: -40, kieferBreit: 15, kieferEckig: 20, kinnBreit: 50, kinnLang: 35, wangeBreit: 30, naseGross: 20, nasenschatten: 75, hoehle: 60, lippenschatten: 60, flaechen: 100, licht: 40 } },
  edel: { de: 'Edel', en: 'Noble', werte: { augeGross: -20, augeNeigung: 45, kopfBreit: -35, gesichtLang: 45, kieferBreit: -25, wangeHoch: 50, nasenschatten: 60, hoehle: 50, lippenschatten: 40, flaechen: 50, wangenrot: 30, licht: 60 } },
  rund: { de: 'Rund', en: 'Round', werte: { augeGross: 50, gesichtLang: -45, wangeVoll: 60, kieferBreit: 30, kinnLang: -35, naseGross: -30, nasenschatten: 35, hoehle: 10, lippenschatten: 20, wangenrot: 80, licht: 30 } },
  duester: { de: 'Düster', en: 'Dark', werte: { augeGross: -40, augeHoch: -35, gesichtLang: 20, wangeVoll: -35, braueNeigung: 25, nasenschatten: 95, hoehle: 100, lippenschatten: 80, flaechen: 100, kalt: 60 } },
} as const satisfies Record<string, { de: string; en: string; werte: Werte }>;
export type Stil = keyof typeof STILE;
export interface Kopf { fassung: 1; werte: Werte; stil: Stil | ''; staerke: number }
export const NULLKOPF: Kopf = { fassung: 1, werte: {}, stil: '', staerke: 100 };

const klemme = (r: Regler, w: number): number => Math.max(kleinst(r), Math.min(100, Math.round(w)));
/** Macht aus Fremdem einen gültigen Kopf: unbekannte Regler fallen weg, Zahlen bleiben in ihren Grenzen. */
export function pruefeKopf(roh: unknown): Kopf {
  const k = (roh && typeof roh === 'object' ? roh : {}) as Record<string, unknown>, w = (k.werte && typeof k.werte === 'object' ? k.werte : {}) as Record<string, unknown>, werte: Record<string, number> = {};
  for (const r of REGLER) { const z = Object.hasOwn(w, r.id) ? w[r.id] : 0; if (typeof z === 'number' && Number.isFinite(z) && klemme(r, z)) werte[r.id] = klemme(r, z); }
  const s = k.staerke;
  return { fassung: 1, werte, stil: typeof k.stil === 'string' && Object.hasOwn(STILE, k.stil) ? k.stil as Stil : '', staerke: typeof s === 'number' && Number.isFinite(s) ? Math.max(0, Math.min(100, Math.round(s))) : 100 };
}
/** Eigene Werte und Stil zusammen, so wie der Kopf am Ende aussieht. */
export function gemischt(k: Kopf): Record<string, number> {
  const e: Record<string, number> = { ...k.werte }, stil: Werte = k.stil ? STILE[k.stil].werte : {};
  for (const [id, w] of Object.entries(stil)) e[id] = (e[id] ?? 0) + (w * k.staerke) / 100;
  for (const id of Object.keys(e)) { const r = NACH.get(id), w = r ? klemme(r, e[id]!) : 0; if (w) e[id] = w; else delete e[id]; }
  return e;
}

/** Verschiebt einen Punkt des Modells. Unterhalb des Halses bleibt alles, wo es ist. */
export function formfeld(k: Kopf, mm: Masse): (q: Punkt) => Punkt {
  const w = gemischt(k), an = (art: Art) => REGLER.filter((r) => r.art === art && r.feld && w[r.id]).map((r) => [r.feld!, (w[r.id]! / 100) * r.weit] as const);
  const ganz = an('ganz'), gross = an('gross'), klein = an('klein'), [, m, mz] = mm.mund, h = mm.hals;
  if (!ganz.length && !gross.length && !klein.length) return (q) => [...q];
  const ort = (x: number, y: number, z: number): Ort => ({ x, y, z, a: Math.abs(x), s: x < 0 ? -1 : 1, m, mz, h });
  const summe = (felder: typeof ganz, o: Ort): Punkt => { const e: Punkt = [0, 0, 0]; for (const [f, s] of felder) { const d = f(o, s); e[0] += d[0]; e[1] += d[1]; e[2] += d[2]; } return e; };
  const augen = [summe(gross, ort(-0.5, 0, 0)), summe(gross, ort(0.5, 0, 0))] as const, lippen = summe(gross, ort(0, m, mz));
  return (q) => {
    const o = ort((q[0] - mm.mitte[0]) / mm.weit, (q[1] - mm.mitte[1]) / mm.weit, (q[2] - mm.mitte[2]) / mm.weit), kopf = stufe(h, h + 0.62 * (m - h), o.y);
    if (!kopf) return [...q];
    const g = summe(gross, o), a = summe(ganz, o), l = summe(klein, o), mitte = augen[o.s < 0 ? 0 : 1];
    // Auge und Mund wandern als Ganzes, sonst sticht die Pupille durchs Lid und die Lippen falten sich
    const wa = 1 - stufe(0.38, 0.9, Math.hypot(o.a - 0.5, o.y, o.z)), wm = (1 - stufe(0.5, 1.5, Math.hypot(o.x / 0.45, (o.y - m) / 0.2))) * vorn(o.z) * (1 - wa);
    return q.map((t, i) => {
      const b = g[i]! + ((i ? mitte[i]! : mitte[0] * stufe(0, 0.3, o.a)) - g[i]!) * wa;
      return t + kopf * mm.weit * (b + (lippen[i]! - b) * wm + a[i]! + l[i]!);
    }) as Punkt;
  };
}

/**
 * Malt Schatten, Licht und Röte auf die Haut: Faktoren für Rot, Grün und Blau. `ny` ist, wie weit die Fläche nach oben zeigt.
 * Von vorn sieht man eine Nase erst durch ihren Schatten, egal wie groß sie ist.
 */
export function malerei(k: Kopf, mm: Masse): ((q: Punkt, ny: number) => Punkt) | null {
  const w = gemischt(k), f = (id: string) => (w[id] ?? 0) / 100, m = mm.mund[1], ns = f('nasenschatten'), hoehle = f('hoehle'), lippe = f('lippenschatten'), flaechen = f('flaechen'), rot = f('wangenrot'), licht = f('licht'), kalt = f('kalt');
  if (!(ns || hoehle || lippe || flaechen || rot || licht || kalt)) return null;
  const kuehl = Math.max(0, kalt), ton = [0.6 - 0.18 * kuehl, 0.36 + 0.02 * kuehl, 0.36 + 0.22 * kuehl], roete = [0.06, -0.34, -0.28], waerme = [0.12, 0.04, -0.06];
  return (q, ny) => {
    const x = (q[0] - mm.mitte[0]) / mm.weit, y = (q[1] - mm.mitte[1]) / mm.weit, z = (q[2] - mm.mitte[2]) / mm.weit, a = Math.abs(x), v = stufe(-0.15, 0.15, z), gesicht = stufe(-1.3, -0.7, z);
    const dunkel = Math.min(0.9, v * (ns * (0.75 * glocke(a - 0.17, 0.075) * band(m * 0.66, 0.18, 0.1, y) + 0.9 * glocke(x, 0.17) * glocke(y - m * 0.7, 0.055))
      + hoehle * (0.55 * glocke(a - 0.27, 0.12) * glocke(y - 0.16, 0.16) + 0.35 * glocke(a - 0.5, 0.3) * glocke(y - 0.3, 0.09)) + lippe * 0.7 * glocke(x, 0.2) * glocke(y - m + 0.19, 0.06))
      + gesicht * flaechen * (0.5 * stufe(0.5, 0.95, a) * band(m - 0.5, m * 0.62, 0.16, y) + 0.3 * stufe(0.7, 1.05, a) * stufe(0.3, 0.7, y) + 0.45 * stufe(0.15, -0.6, ny) * stufe(m + 0.1, m - 0.35, y)));
    const r = rot * stufe(-0.3, 0, z) * (0.5 * glocke(a - 0.62, 0.2) * glocke(y - m * 0.6, 0.2) + 0.35 * glocke(x, 0.12) * glocke(y - m * 0.58, 0.1));
    const l = licht * v * (0.3 * glocke(x, 0.05) * band(m * 0.58, 0.12, 0.1, y) + 0.16 * glocke(a - 0.55, 0.16) * glocke(y - m * 0.42, 0.08) + 0.12 * glocke(x, 0.14) * glocke(y - m + 0.42, 0.1));
    return [0, 1, 2].map((i) => (1 + dunkel * (ton[i]! - 1) + r * roete[i]! + l) * (1 - gesicht * kalt * waerme[i]!)) as Punkt;
  };
}

/** Wie stark die Haut an einem Ort geglättet (unter 0) oder geschärft wird, `null` heißt: nirgends. */
export function kanten(k: Kopf, mm: Masse): ((q: Punkt) => number) | null {
  const w = gemischt(k), an = REGLER.filter((r) => r.maske && w[r.id]), [, m, mz] = mm.mund, h = mm.hals;
  if (!an.length) return null;
  return (q) => {
    const x = (q[0] - mm.mitte[0]) / mm.weit, o: Ort = { x, y: (q[1] - mm.mitte[1]) / mm.weit, z: (q[2] - mm.mitte[2]) / mm.weit, a: Math.abs(x), s: x < 0 ? -1 : 1, m, mz, h };
    return Math.max(-1, Math.min(1, an.reduce((s, r) => s + r.maske!(o) * (w[r.id]! / 100) * r.weit, 0)));
  };
}

const linear = (t: number): number => (t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4);
const ausHex = (h: string): Punkt => [1, 3, 5].map((i) => linear(parseInt(h.slice(i, i + 2), 16) / 255)) as Punkt;
const misch = (a: Punkt, b: Punkt, t: number): Punkt => a.map((x, i) => x + (b[i]! - x) * t) as Punkt;
/** Farbe an einer Stelle des Schiebers, 1 bis 100. */
const laeuft = (bahn: readonly string[], w: number): Punkt => { const t = Math.max(0, (w - 1) / 99) * (bahn.length - 1), i = Math.min(bahn.length - 2, Math.floor(t)); return misch(ausHex(bahn[i]!), ausHex(bahn[i + 1]!), t - i); };
const HELL: Punkt = [0.95, 0.66, 0.52], DUNKELHAUT: Punkt = [0.135, 0.06, 0.036], SCHWARZ: Punkt = [0.01, 0.008, 0.008];
/** Alle Farben, die nicht gemalt, sondern ausgetauscht werden. `haut` ist der eigene Hautton, `null` heißt: bleibt. */
export function farbtausch(k: Kopf, haut: Punkt): { haut: Punkt | null; lippen: Punkt | null; iris: ((eigen: Punkt) => Punkt) | null; braue: ((c: Punkt) => Punkt) | null } {
  const w = gemischt(k), hell = (w.hautHell ?? 0) / 100, ton = (w.hautTon ?? 0) / 100, ih = (w.irisHell ?? 0) / 100, bh = (w.braueHell ?? 0) / 100;
  const neu = misch(haut, hell > 0 ? HELL : DUNKELHAUT, Math.abs(hell)), f: Punkt = ton < 0 ? [1 - 0.02 * ton, 1 + 0.16 * ton, 1 + 0.02 * ton] : [1 - 0.04 * ton, 1 + 0.03 * ton, 1 - 0.27 * ton];
  const heller = (c: Punkt, t: number): Punkt => (t > 0 ? misch(c, c.map((x) => Math.min(1, x * 2.6 + 0.05)) as Punkt, t) : misch(c, SCHWARZ, -t * 0.8));
  return {
    haut: hell || ton ? neu.map((t, i) => (t * f[i]!) / haut[i]!) as Punkt : null,
    lippen: w.lippenFarbe ? laeuft(LIPPENFARBEN, w.lippenFarbe) : null,
    iris: w.irisFarbe || ih ? (eigen) => heller(w.irisFarbe ? laeuft(IRISFARBEN, w.irisFarbe) : eigen, ih) : null,
    braue: bh ? (c) => (bh > 0 ? misch(c, [0.72, 0.56, 0.38], bh * 0.85) : misch(c, SCHWARZ, -bh * 0.85)) : null,
  };
}
/** Die vier Farbringe der Iris von innen nach außen, so wie sie `blender/echtkopf.py` malt. */
export const irisringe = (c: Punkt): readonly Punkt[] => [misch(c, [1, 0.72, 0.16], 0.3), c, misch(c, SCHWARZ, 0.42), misch(c, SCHWARZ, 0.85)];
export const irisGroesse = (k: Kopf): { iris: number; pupille: number; glanz: number; dick: number; lang: number } => { const w = gemischt(k), f = (id: string) => ((w[id] ?? 0) / 100) * NACH.get(id)!.weit; return { iris: f('irisGross') * (f('irisGross') < 0 ? 0.7 : 1), pupille: f('pupille'), glanz: f('glanz'), dick: f('wimperDick'), lang: f('wimperLang') }; };
