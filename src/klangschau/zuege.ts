import { ANLEITUNGEN } from '../anleitung';
import type { Wahl } from '../einstellungen';
import { DACHGARTEN, type Arena } from '../regeln/arena';
import { kopiere, Lage, neuesSpiel, Phase, rechneSchritt, Taste, type Eingabe, type Ereignis, type Kaempfer, type Zustand } from '../regeln/spiel';
import { FIGUREN, SUPER } from '../regeln/werte';
import type { TextSchluessel } from '../texte';

/** Eine Bewegung, die einen eigenen Klang haben kann. `name` ist ein Textschlüssel oder schon deutsch. */
export interface Bewegung { id: string; gruppe: string; name: { text: TextSchluessel } | { fest: string } }
/** Eine Vorführung: jeder Schritt mit seinen Ereignissen. `beginn` ist der Schritt, in dem die Bewegung hörbar anfängt. */
export interface Vorfuehrung { staende: Zustand[]; ereignisse: Ereignis[][]; beginn: number; figuren: [Wahl, Wahl] }

const GRUPPEN = [['boden', 'Schläge am Boden'], ['wucht', 'Wuchtschläge'], ['luft', 'Schläge in der Luft'], ['stampfer', 'Stampfer'], ['griff', 'Griffe und Würfe'], ['spezial', 'Spezialangriffe und Super']] as const;
/** Was jede Figur außer Schlagen noch kann. Das Ereignis sagt, wann der Klang einsetzt. */
export const ALLGEMEIN = {
  rennen: ['Rennen, Schritte', ''], sprung: ['Springen', 'sprung'], doppelsprung: ['Doppelsprung', 'doppelsprung'], landung: ['Landen', 'landung'], schild: ['Schild hochnehmen', 'schild'],
  ausweichen: ['Ausweichrolle', 'ausweichen'], kante: ['An der Kante festhalten', 'kante'], getroffen: ['Getroffen werden', 'treffer'], hinaus: ['Hinausfliegen', 'hinaus'], verlust: ['Leben verlieren, Ruf', 'hinaus'], gepackt: ['Gepackt werden, Ruf', 'gepackt'],
} as const;
type Allgemein = keyof typeof ALLGEMEIN;

/** Alle Bewegungen einer Figur. Neue Figuren und Angriffe kommen aus der Anleitung und erscheinen hier von selbst. */
export function bewegungen(f: Wahl): Bewegung[] {
  const a = ANLEITUNGEN[f];
  return [
    ...GRUPPEN.flatMap(([g, titel]) => a[g].map((z) => ({ id: `${g}-${z.schlag}`, gruppe: titel, name: { text: z.name } }))),
    ...Object.entries(ALLGEMEIN).map(([id, [name]]) => ({ id, gruppe: 'Bewegung und Körper', name: { fest: name } })),
  ];
}

const BAU: Arena = { ...DACHGARTEN, flach: true }, NICHTS: Eingabe = { x: 0, y: 0, tasten: 0 };
const TASTE: Record<string, number> = { springen: Taste.Springen, angriff: Taste.Angriff, spezial: Taste.Spezial, schild: Taste.Schild };
const druecke = (d: readonly string[]): Eingabe => ({
  x: d.includes('vor') ? 100 : d.includes('zurueck') ? -100 : 0, y: d.includes('hoch') ? 100 : d.includes('runter') ? -100 : 0,
  tasten: d.reduce((s, x) => s | (TASTE[x] ?? 0), 0),
});

/** `nah`: Der andere steht in Reichweite und wird getroffen. `ganz`: Der Super wird ausgekostet, also auf dem Mond losreiten. `lang`: höchstens so viele Schritte. */
export interface Regie { nah?: boolean; ganz?: boolean; lang?: number }
/** Spielt eine Bewegung mit den echten Regeln vor. */
export function fuehreVor(f: Wahl, id: string, { nah = false, ganz = false, lang = 420 }: Regie = {}): Vorfuehrung {
  const gegner: Wahl = f === 'onno' ? 'tilda' : 'onno', werte = [FIGUREN[f], FIGUREN[gegner]], z = neuesSpiel(BAU, 7, 2, { wind: false });
  while (z.phase !== Phase.Kampf) rechneSchritt(z, [NICHTS, NICHTS], BAU, werte);
  const [k, o] = z.kaempfer as [Kaempfer, Kaempfer], dach = BAU.plattformen[0]!;
  for (const q of [k, o]) Object.assign(q, { y: dach.oben, vx: 0, vy: 0, boden: 0, lage: Lage.Stehen, zeit: 0, schutz: 0 });
  // Der andere steht weit weg, damit man nur die Bewegung selbst hört. Zum Greifen kommt er her
  Object.assign(k, { x: -1500, blick: 1 });
  Object.assign(o, { x: dach.links + 700, blick: 1 });
  const allgemein = id in ALLGEMEIN ? id as Allgemein : null;
  const [g, nr] = id.split('-') as ['boden', string], zug = allgemein ? undefined : ANLEITUNGEN[f][g]?.find((q) => String(q.schlag) === nr);
  const luft = (hoch: number, mehr: Partial<Kaempfer> = {}) => Object.assign(k, { y: dach.oben + hoch, boden: -1, lage: Lage.Luft }, mehr);
  let vorlauf = 14, dauer = 60, eingabe: (s: number) => Eingabe = () => NICHTS, andere: (s: number) => Eingabe = () => NICHTS;
  if (zug) {
    const d = zug.druck[0]!, greift = d.includes('schild') && d.includes('angriff'), lauf = zug.druck.length > 1 && !greift;
    if (d.includes('schild') && d.includes('spezial')) k.super = SUPER.voll;
    if (nah) Object.assign(o, { x: k.x + 850, blick: -1 });
    if (greift) Object.assign(o, { x: k.x + 700, blick: -1 });
    if (zug.luft) { luft(3200); vorlauf = 3; }
    let haelt = 0;
    eingabe = greift ? (s) => (s < 2 ? druecke(d) : k.lage === Lage.Halten && ++haelt > 8 ? druecke(zug.druck[1]!) : NICHTS)
      : lauf ? (s) => (s < 44 ? druecke(zug.druck[0]!) : s === 44 ? druecke([...zug.druck[0]!, ...zug.druck[1]!]) : NICHTS)
        : (s) => (s < (zug.halten ? 30 : 2) ? druecke(d) : NICHTS);
    if (lauf) k.x = -4600;
    if (ganz && k.super) {
      // Tildas Lawine fällt so in die Lücke zwischen den Etagen
      if (f === 'tilda') k.x = -3600;
      // Auf dem Mond rollt Adnaya hin und her, sonst fiele sie vom Dach
      let hin = 1;
      const weiter = (): Eingabe => { if (f !== 'adnaya') return NICHTS; if (Math.abs(k.x) > 2600) hin = -Math.sign(k.x); return { ...NICHTS, x: 100 * hin }; };
      eingabe = (s) => (s < 2 ? druecke(d) : weiter());
    }
  } else switch (allgemein) {
    case 'rennen': k.x = -4200; dauer = 80; eingabe = (s) => (s < 70 ? druecke(['vor']) : NICHTS); break;
    case 'sprung': eingabe = (s) => (s < 12 ? druecke(['springen']) : NICHTS); break;
    case 'doppelsprung': eingabe = (s) => (s < 6 || (s >= 24 && s < 32) ? druecke(['springen']) : NICHTS); break;
    case 'landung': luft(4600); vorlauf = 0; break;
    case 'schild': eingabe = (s) => (s < 48 ? druecke(['schild']) : NICHTS); break;
    case 'ausweichen': eingabe = (s) => (s < 6 ? druecke(['schild']) : s < 9 ? druecke(['schild', 'vor']) : NICHTS); break;
    case 'kante': luft(-900, { x: dach.rechts + 420, blick: -1 }); vorlauf = 0; eingabe = (s) => (s < 50 ? druecke(['zurueck']) : NICHTS); break;
    case 'getroffen': Object.assign(o, { x: k.x + 850, blick: -1 }); andere = (s) => (s < 2 ? { x: -100, y: 0, tasten: Taste.Angriff } : NICHTS); break;
    case 'gepackt': Object.assign(o, { x: k.x + 700, blick: -1 }); andere = (s) => (s < 2 ? druecke(['schild', 'angriff']) : NICHTS); break;
    case 'hinaus': case 'verlust': luft(3000, { x: BAU.grenze.rechts - 3500, vx: 260, vy: 60 }); vorlauf = 0; break;
    default: break;
  }
  const staende = [kopiere(z)], ereignisse: Ereignis[][] = [[]], art = allgemein ? ALLGEMEIN[allgemein][1] : 'schlag';
  let beginn = -1, ruhig = 0;
  for (let s = -vorlauf; s < lang; s++) {
    const was = rechneSchritt(z, [s < 0 ? NICHTS : eingabe(s), s < 0 ? NICHTS : andere(s)], BAU, werte);
    staende.push(kopiere(z)); ereignisse.push(was);
    if (beginn < 0 && was.some((e) => e.wer === 0 && (id.startsWith('griff') ? e.art === 'wurf' : e.art === art && !(e.art === 'schlag' && e.angriff !== zug?.schlag)))) beginn = staende.length - 1;
    ruhig = k.lage === Lage.Stehen || k.lage === Lage.Haengen || k.lage === Lage.Erscheinen || k.lage === Lage.Besiegt ? ruhig + 1 : 0;
    if (s > dauer && ruhig > 26 && !z.geschosse.length) break;
  }
  return { staende, ereignisse, beginn: beginn < 0 ? vorlauf : beginn, figuren: [f, gegner] };
}
