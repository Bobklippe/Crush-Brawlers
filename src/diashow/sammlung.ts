/**
 * Was die Dia-Show zeigt. Für neue Entwürfe (Figuren, Arenen …) hier eine Sammlung anlegen und unten eintragen.
 * Im Modell heißen die Netze `<teil>_<buchstabe>`, alles andere ist immer zu sehen.
 */
export interface Variante { buchstabe: string; name: string; text: string }
export interface Teil { netz: string; name: string; varianten: Record<string, string> }
/** Eine Bewegung mit Blickwinkel, Bildmitte, sichtbarer Höhe und Breite in Metern. */
export interface Zug { id: string; name: string; blick: number; mitte: number; hoch: number; breit: number }
export interface Sammlung { figur: 'tilda' | 'onno' | 'adnaya' | 'kai'; name: string; /** Ganze Figur statt nur Kopf: eigene Bewegungen und ein frei wählbarer Anstrich (Teil „Farbe“, Farbplätze wie in blender/papakai_teile.py). */ figurweise?: { zuege: Zug[]; farben: Record<string, string[]> }; /** Vorschlag im Feld für eigene Wünsche. */ beispiel: string; /** Körpermitte und sichtbare Höhe bei ganzer Figur, in Metern. */ mitte?: number; ganz?: number; /** So viel höher sitzt der Kopf, so viel größer ist er als bei Tilda. */ kopf: number; gross: number; /** Bild, mit dem die Dia-Show beginnt. */ start?: string; /** Im Spiel eingebaute Mischung, steht beim Mischen schon bereit. */ gewaehlt?: Record<string, string>; titel: string; frage: string; modell: string; varianten: Variante[]; teile: Teil[] }

/** Buchstabe im Modell für den allerersten Entwurf. */
export const JETZT = '0';

export const TILDAS_KOPF: Sammlung = {
  figur: 'tilda', name: 'Tilda', beispiel: 'Augen etwas größer, Haare dunkler', kopf: 0, gross: 1,
  start: 'E',
  titel: 'Tildas Kopf',
  frage: 'Welcher Kopf passt zu Tilda?',
  modell: 'modelle/koepfe.glb',
  varianten: [
    { buchstabe: 'A', name: 'Sanft', text: 'Große ruhige Augen, weiches Lächeln, Pferdeschwanz mit Mittelscheitel' },
    { buchstabe: 'B', name: 'Frech', text: 'Schiefes Grinsen, viele Sommersprossen, wilder Pferdeschwanz' },
    { buchstabe: 'C', name: 'Elegant', text: 'Schmales Gesicht, blaue Mandelaugen, geflochtener Zopf' },
    { buchstabe: 'D', name: 'Entschlossen', text: 'Ruhiger Blick, gerade Brauen, kinnlange Haare, oben zusammengebunden' },
    { buchstabe: 'E', name: 'Eure Mischung', text: 'Gesicht und Zopf von C, Brauen, Augenfarbe und Sommersprossen von D, Pony von B' },
    { buchstabe: JETZT, name: 'Erster Entwurf', text: 'Der alte Kopf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'sanft', B: 'frech', C: 'elegant', D: 'entschlossen', E: 'elegant mit Zügen von D', [JETZT]: 'erster Entwurf' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'Mittelscheitel', B: 'wild', C: 'Flechtzopf', D: 'kinnlang', E: 'Flechtzopf mit Pony von B', [JETZT]: 'erster Entwurf' } },
  ],
};

export const ONNOS_KOPF: Sammlung = {
  figur: 'onno', name: 'Onno', beispiel: 'Nase etwas größer, Bart dunkler', kopf: 0.10, gross: 1.28,
  start: 'mischen',
  gewaehlt: { Gesicht: 'B', Bart: 'D', Haare: 'D' },
  titel: 'Onnos Kopf',
  frage: 'Im Spiel: Gesicht B, Bart D, Haare D',
  modell: 'modelle/koepfe-onno.glb',
  varianten: [
    { buchstabe: 'A', name: 'Gutmütig', text: 'Runde Nase, warme blaue Augen, Lachfalten, langer weicher Vollbart, schulterlange Haare' },
    { buchstabe: 'B', name: 'Sturmerprobt', text: 'Adlernase, schmale Augen, tiefe Falten, wilder Bart und zerzauste Haare' },
    { buchstabe: 'C', name: 'Kapitän', text: 'Gerade Nase, klarer Blick, gestutzter Bart mit gezwirbeltem Schnauzer, kurze Haare' },
    { buchstabe: 'D', name: 'Raubein', text: 'Einmal gebrochene Nase, Narbe, geflochtener Bart mit Messingringen, kleiner Zopf im Nacken' },
    { buchstabe: JETZT, name: 'Grundform', text: 'Der erste Kopf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'gutmütig', B: 'wettergegerbt', C: 'vornehm', D: 'Narbe und krumme Nase', [JETZT]: 'Grundform' } },
    { netz: 'Bart', name: 'Bart', varianten: { A: 'lang und weich', B: 'wild', C: 'gestutzt, gezwirbelt', D: 'geflochten', [JETZT]: 'Grundform' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'schulterlang', B: 'zerzaust', C: 'kurz', D: 'kleiner Zopf', [JETZT]: 'Grundform' } },
  ],
};

export const ADNAYAS_KOPF: Sammlung = {
  figur: 'adnaya', name: 'Adnaya', beispiel: 'Haare etwas röter, Zöpfchen kleiner', kopf: -0.82, gross: 0.72, mitte: 0.5, ganz: 1.35,
  start: 'A',
  gewaehlt: { Gesicht: 'A', Haare: 'A' },
  titel: 'Adnayas Kopf',
  frage: 'Im Spiel: Kopf A',
  modell: 'modelle/koepfe-adnaya.glb',
  varianten: [
    { buchstabe: 'A', name: 'Verträumt', text: 'Riesige sanfte Augen, leises Lächeln, weiche große Locken bis über das Kinn' },
    { buchstabe: 'B', name: 'Frech', text: 'Schiefes Grinsen, viele Sommersprossen, wild explodierte Locken' },
    { buchstabe: 'C', name: 'Trotzig', text: 'Zusammengezogene Brauen, Schmollmund, zwei Lockenzöpfchen mit goldener Kugel' },
    { buchstabe: 'D', name: 'Sonnenschein', text: 'Rundes Gesicht, breites Lächeln, dichte kleine Ringellocken mit goldener Mondspange' },
    { buchstabe: JETZT, name: 'Grundform', text: 'Der erste Kopf zum Vergleich' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'verträumt', B: 'frech', C: 'trotzig', D: 'strahlend', [JETZT]: 'Grundform' } },
    { netz: 'Haare', name: 'Haare', varianten: { A: 'weiche Locken', B: 'explodiert', C: 'Lockenzöpfchen', D: 'Ringellocken mit Mondspange', [JETZT]: 'Grundform' } },
  ],
};

/** Die neueste Sammlung steht vorn und ist voreingestellt. Andere über `?figur=tilda`. */
const zug = (id: string, name: string, blick: number, mitte: number, hoch: number, breit: number): Zug => ({ id, name, blick, mitte, hoch, breit });
const KAIS = (n: string[]): Record<string, string> => Object.fromEntries(n.map((x, i) => ['ABCDEFGHIJK'[i]!, x]));

export const PAPA_KAI: Sammlung = {
  figur: 'kai', name: 'Beepbop', beispiel: 'Helm von B, aber mit Visier, Kanone dicker', kopf: 0.56, gross: 1.25,
  titel: 'Beepbop',
  frage: 'Welcher Anzug passt zu Beepbop?',
  modell: 'modelle/entwuerfe-kai.glb',
  figurweise: {
    zuege: [zug('stehen', 'Stehen', 0, 1.24, 2.75, 1.75), zug('rennen', 'Rennen', 0.75, 1.2, 2.75, 1.9), zug('schuss', 'Schuss', 1.0, 1.24, 2.9, 2.5), zug('schwert', 'Schwert', 0.55, 1.45, 3.7, 3.4), zug('flug', 'Fliegen', 0.1, 1.55, 3.3, 2.5), zug('feger', 'Feger', 0.85, 0.95, 2.6, 2.3)],
    // Reihenfolge: Hauptfarbe, dunkler, Zweitfarbe, dunkler, Zierde, Schmuck, Rahmen, Stahl, Energie, Kern, Schwarz, Schein
    farben: {
      A: ['#85837e', '#5c5b59', '#1b1d21', '#121317', '#c3c7cc', '#2f3338', '#141518', '#8b9198', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      B: ['#17181c', '#0f1013', '#33363c', '#1f2125', '#9a9fa6', '#24262b', '#0b0c0e', '#777c84', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      K: ['#4d4f52', '#333538', '#1e2022', '#141517', '#8a8378', '#3a3733', '#101113', '#83878b', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      C: ['#4d4f52', '#333538', '#1e2022', '#141517', '#8a8378', '#3a3733', '#101113', '#83878b', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      D: ['#b4b9bf', '#7e848b', '#16181c', '#0e0f12', '#565b62', '#2a2d32', '#111215', '#a3a9b0', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      E: ['#3c4754', '#28303a', '#8b929a', '#5d646c', '#b0b6bd', '#232930', '#0e1114', '#8d959e', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      F: ['#1d1c1e', '#131214', '#5b5752', '#393633', '#8d7b5f', '#2a2726', '#0d0c0d', '#87837e', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      G: ['#625d55', '#423f3a', '#18191c', '#101113', '#a08d6c', '#2d3033', '#0f0f11', '#94908a', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      H: ['#565b57', '#3b3f3c', '#6d625a', '#443d38', '#91867a', '#262a2c', '#121313', '#8a8c8b', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      I: ['#1a2123', '#101516', '#6c7274', '#44494b', '#a8adaf', '#262e30', '#0b0d0e', '#7f8688', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
      J: ['#a5a49f', '#73736f', '#2b2e32', '#191b1e', '#d0d3d6', '#3b3f44', '#131417', '#959a9f', '#12d8c6', '#d6fff8', '#08090b', '#063f3c'],
    },
  },
  varianten: [
    { buchstabe: 'K', name: 'Eure Mischung', text: 'Helm B, Anzug A, Flügel D, Kanone D, Farbe C. Das Schwert von C, aber doppelt so lang und zur Spitze wieder schmaler' },
    { buchstabe: 'A', name: 'Erzengel', text: 'Strahlenkranz am Helm, Schwanenflügel aus Metall, Zwillingsschiene, breite Engelsklinge' },
    { buchstabe: 'B', name: 'Nachtfalke', text: 'Raubvogelhaube, Rabenschwingen aus schmalen Klingen, Klauenkanone, gezackte Sichel' },
    { buchstabe: 'C', name: 'Titan', text: 'Der Wuchtigste: Taucherhelm, vier Klappen mit Triebwerken, Drehkanone, glühendes Hackbeil' },
    { buchstabe: 'D', name: 'Komet', text: 'Rennfahrerhelm mit Heckflosse, Tragflächen wie ein Jet, schlankes Triebwerk, Florett' },
    { buchstabe: 'E', name: 'Kristallritter', text: 'Topfhelm mit Kristallkamm, Schwingen und Schwert aus geschliffenen Splittern' },
    { buchstabe: 'F', name: 'Samurai', text: 'Halbmond aus Bronze, Lamellenschultern, Fächerflügel, Drachenmaul, gebogene Klinge' },
    { buchstabe: 'G', name: 'Sonnenfalke', text: 'Falkengesicht mit Sonnenscheibe, Federn in drei Farbbändern, Sonnenkanone, Sichelschwert' },
    { buchstabe: 'H', name: 'Bastler', text: 'Alles selbst geschraubt: zwei Linsen, Antennen, Sonnensegel, Spulenkanone, Leuchtröhre' },
    { buchstabe: 'I', name: 'Skarabäus', text: 'Vier Augen, Horn und Zangen, Libellenflügel mit Adernetz, Stachelkanone, doppelte Klinge' },
    { buchstabe: 'J', name: 'Astronaut', text: 'Glaskugel mit Leuchtgesicht, schwebende Lichtfedern, Ringkanone, Ringklinge' },
  ],
  teile: [
    { netz: 'Helm', name: 'Helm', varianten: KAIS(['Strahlenkranz', 'Raubvogel', 'Taucherglocke', 'Rennfahrer', 'Kristallkamm', 'Halbmond', 'Falke mit Sonne', 'zwei Linsen', 'Käfer', 'Glaskugel', 'wie B']) },
    { netz: 'Anzug', name: 'Anzug', varianten: KAIS(['klassisch', 'spitz und schlank', 'wuchtig', 'schnittig', 'kristallin', 'Lamellen', 'Prunk', 'geflickt', 'Panzer eines Käfers', 'glatt und rund', 'wie A']) },
    { netz: 'Fluegel', name: 'Flügel', varianten: KAIS(['Schwan', 'Rabe', 'Triebwerke', 'Jet', 'Kristall', 'Fächer', 'Falke', 'Sonnensegel', 'Libelle', 'Lichtfedern', 'wie D']) },
    { netz: 'Kanone', name: 'Kanone', varianten: KAIS(['Zwillingsschiene', 'Klaue', 'Drehkanone', 'Triebwerk', 'Prisma', 'Drachenmaul', 'Sonnenscheibe', 'Spulen', 'Stachel', 'Ringe', 'wie D']) },
    { netz: 'Schwert', name: 'Schwert', varianten: KAIS(['Engelsklinge', 'gezackte Sichel', 'Hackbeil', 'Florett', 'Splitter', 'gebogen', 'Sichelschwert', 'Leuchtröhre', 'doppelt', 'Ringklinge', 'langes Hackbeil']) },
    { netz: 'Farbe', name: 'Farbe', varianten: KAIS(['Titan und Schwarz', 'ganz schwarz', 'Gusseisen', 'Chrom', 'Blaustahl', 'Schwarz und Bronze', 'dunkles Titan', 'gebrauchter Stahl', 'schwarzgrün', 'helles Titan', 'wie C']) },
  ],
};

export const SAMMLUNGEN: readonly Sammlung[] = [PAPA_KAI, ADNAYAS_KOPF, ONNOS_KOPF, TILDAS_KOPF];
