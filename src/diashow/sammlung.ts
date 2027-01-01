/**
 * Was die Dia-Show zeigt. Für neue Entwürfe (Figuren, Arenen …) hier eine Sammlung anlegen und unten eintragen.
 * Im Modell heißen die Netze `<teil>_<buchstabe>`, alles andere ist immer zu sehen.
 */
export interface Variante { buchstabe: string; name: string; text: string }
export interface Teil { netz: string; name: string; varianten: Record<string, string>; /** Gehört nicht zum Kopf: Die Bilder der Köpfe zeigen dafür immer den Stand im Spiel, neue Stücke gibt es beim Mischen. */ kleid?: true }
/** Kleidung und Zubehör, A ist immer der Stand im Spiel. */
const kleid = (netz: string, name: string, ...neu: string[]): Teil => ({ netz, name, kleid: true, varianten: Object.fromEntries(['wie im Spiel', ...neu].map((x, i) => ['ABCDEFGH'[i]!, x])) });
/** Einzelteile für Skins, Buchstaben ab I, aus blender/<figur>_skins.py. */
const mitSkins = (t: Teil, ...skins: string[]): Teil => ({ ...t, varianten: { ...t.varianten, ...Object.fromEntries(skins.map((q, i) => ['IJKLM'[i]!, q])) } });
/** Rücken und Accessoire gibt es im Spiel nicht, A heißt dort: nichts. */
const zubehoer = (ruecken: string[], extra: string[]): Teil[] => ([['Ruecken', 'Rücken', ruecken], ['Extra', 'Accessoire', extra]] as const).map(([netz, name, l]) => mitSkins({ netz, name, kleid: true, varianten: { A: 'nichts, wie im Spiel' } }, ...l));
/** Die acht Farbdesigns aus dem Spiel. */
const FARBDESIGNS = kleid('Farbe', 'Farbe', 'zweites Design', 'Gelb', 'Grün', 'Violett', 'Pink', 'Türkis', 'Orange');
/** Eine Bewegung mit Blickwinkel, Bildmitte, sichtbarer Höhe und Breite in Metern. */
export interface Zug { id: string; name: string; blick: number; mitte: number; hoch: number; breit: number }
export interface Sammlung { /** Ein Entwurf, der aus Teilen der anderen besteht. */ mischung?: { buchstabe: string; wahl: Record<string, string> }; figur: 'tilda' | 'onno' | 'adnaya' | 'kai' | 'sojina'; name: string; /** Ganze Figur statt nur Kopf: eigene Bewegungen und ein frei wählbarer Anstrich (Teil „Farbe“, Farbplätze wie in blender/papakai_teile.py). */ figurweise?: { /** Wie ein Entwurf heißt und wie der Knopf für die Nahansicht. */ ding?: string; nah?: string; zuege: Zug[]; farben: Record<string, string[]> }; /** Vorschlag im Feld für eigene Wünsche. */ beispiel: string; /** Körpermitte und sichtbare Höhe bei ganzer Figur, in Metern. */ mitte?: number; ganz?: number; /** So viel höher sitzt der Kopf, so viel größer ist er als bei Tilda. */ kopf: number; gross: number; /** Bild, mit dem die Dia-Show beginnt. */ start?: string; /** Im Spiel eingebaute Mischung, steht beim Mischen schon bereit. */ gewaehlt?: Record<string, string>; titel: string; frage: string; modell: string; varianten: Variante[]; teile: Teil[] }

/** Buchstabe im Modell für den allerersten Entwurf. */
export const JETZT = '0';

export const TILDAS_KOPF: Sammlung = {
  figur: 'tilda', name: 'Tilda', beispiel: 'Augen etwas größer, Haare dunkler', kopf: 0, gross: 1,
  start: 'mischen',
  gewaehlt: { Gesicht: 'E', Haare: 'E', Kopfschmuck: 'A', Oberteil: 'A', Unterteil: 'A', Schuhe: 'A', Waffe: 'A', Ruecken: 'A', Extra: 'A', Farbe: 'A' },
  titel: 'Tilda',
  frage: 'Im Spiel: Kopf E, alles andere A',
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
    mitSkins({ netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'sanft', B: 'frech', C: 'elegant', D: 'entschlossen', E: 'elegant mit Zügen von D', [JETZT]: 'erster Entwurf' } }, 'Rußstreifen', 'Pflaster', 'viele Sommersprossen', 'Bernsteinaugen', 'Narbe in der Braue'),
    mitSkins({ netz: 'Haare', name: 'Haare', varianten: { A: 'Mittelscheitel', B: 'wild', C: 'Flechtzopf', D: 'kinnlang', E: 'Flechtzopf mit Pony von B', [JETZT]: 'erster Entwurf' } }, 'zwei kurze Zöpfe', 'Dutt mit Bleistift', 'hoher Pferdeschwanz', 'Seitenzopf mit Seil'),
    mitSkins(kleid('Kopfschmuck', 'Mütze', 'rotes Kopftuch', 'Schiebermütze', 'Schweißerbrille'), 'Schornsteinfegerhut', 'Lederhelm mit Ohrenklappen'),
    mitSkins(kleid('Oberteil', 'Oberteil', 'gelbe Regenjacke', 'Strickpullover', 'Zunftweste mit weitem Hemd'), 'Lederweste mit Taschen', 'Zunfthemd', 'Zunftjacke'),
    mitSkins(kleid('Unterteil', 'Unterteil', 'Latzhose', 'Kniebundhose mit Ringelstrümpfen', 'Arbeitshose mit Knieschonern'), 'Zunfthose mit Schlag', 'Cordhose mit Flicken'),
    mitSkins(kleid('Schuhe', 'Schuhe', 'Schnürstiefel mit Stahlkappe', 'Fellstiefel', 'rote Leinenschuhe'), 'Kletterschuhe', 'Stiefel mit Steigeisen'),
    mitSkins(kleid('Waffe', 'Werkzeug', 'Dachdeckerbeil', 'Kupferhammer mit Patina', 'Kletterhaken als Schwalbe'), 'Schieferhammer mit Holzgriff', 'Wurfziegel', 'Kupferblech'),
    ...zubehoer(['Seil quer', 'Rucksack mit Ziegeln', 'Klappleiter', 'Umhang aus Segeltuch', 'Köcher mit Zirkel'], ['Schrauben als Ohrringe', 'Maßband', 'fingerlose Handschuhe', 'Dachkatze', 'Armband von Opa Onno']),
    FARBDESIGNS,
  ],
};

export const ONNOS_KOPF: Sammlung = {
  figur: 'onno', name: 'Onno', beispiel: 'Nase etwas größer, Bart dunkler', kopf: 0.10, gross: 1.28,
  start: 'mischen',
  gewaehlt: { Gesicht: 'B', Bart: 'D', Haare: 'D', Kopfschmuck: 'A', Oberteil: 'A', Unterteil: 'A', Schuhe: 'A', Waffe: 'A', Ruecken: 'A', Extra: 'A', Farbe: 'A' },
  titel: 'Onno',
  frage: 'Im Spiel: Gesicht B, Bart D, Haare D, alles andere A',
  modell: 'modelle/koepfe-onno.glb',
  varianten: [
    { buchstabe: 'A', name: 'Gutmütig', text: 'Runde Nase, warme blaue Augen, Lachfalten, langer weicher Vollbart, schulterlange Haare' },
    { buchstabe: 'B', name: 'Sturmerprobt', text: 'Adlernase, schmale Augen, tiefe Falten, wilder Bart und zerzauste Haare' },
    { buchstabe: 'C', name: 'Kapitän', text: 'Gerade Nase, klarer Blick, gestutzter Bart mit gezwirbeltem Schnauzer, kurze Haare' },
    { buchstabe: 'D', name: 'Raubein', text: 'Einmal gebrochene Nase, Narbe, geflochtener Bart mit Messingringen, kleiner Zopf im Nacken' },
    { buchstabe: JETZT, name: 'Grundform', text: 'Der erste Kopf zum Vergleich' },
  ],
  teile: [
    mitSkins({ netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'gutmütig', B: 'wettergegerbt', C: 'vornehm', D: 'Narbe und krumme Nase', [JETZT]: 'Grundform' } }, 'Augenklappe', 'Anker an der Schläfe', 'buschige weiße Brauen', 'Messingbrille', 'rote Wangen'),
    mitSkins({ netz: 'Bart', name: 'Bart', varianten: { A: 'lang und weich', B: 'wild', C: 'gestutzt, gezwirbelt', D: 'geflochten', [JETZT]: 'Grundform' } }, 'zwei Zöpfe', 'mit Muscheln', 'vom Wind zur Seite geweht', 'Schnauzer mit Kinnbart'),
    { netz: 'Haare', name: 'Haare', varianten: { A: 'schulterlang', B: 'zerzaust', C: 'kurz', D: 'kleiner Zopf', [JETZT]: 'Grundform' } },
    mitSkins(kleid('Kopfschmuck', 'Mütze', 'weiße Kapitänsmütze', 'rote Wollmütze', 'gelber Südwester'), 'Taucherhelm', 'geölte Wollkapuze'),
    mitSkins(kleid('Oberteil', 'Oberteil', 'Kapitänsmantel', 'Seemannspullover', 'Fischerweste mit Netz'), 'Ölmantel mit Holzknebeln', 'Robbenfelljacke'),
    mitSkins(kleid('Unterteil', 'Unterteil', 'Wathose mit Hosenträgern', 'weite Seemannshose', 'gestreifte Wollhose'), 'Ölhose mit Flicken', 'Hose mit Tampen als Gürtel'),
    mitSkins(kleid('Schuhe', 'Schuhe', 'Stulpenstiefel mit Schnallen', 'Taucherschuhe', 'Fellstiefel mit Tau'), 'Gummistiefel mit rotem Rand', 'Stiefel mit Korksohle'),
    mitSkins(kleid('Waffe', 'Waffe', 'grüne Messinglaterne', 'kleiner Leuchtturm', 'Fischerkugel im Netz'), 'Schiffsglocke', 'Kugelfischlaterne'),
    ...zubehoer(['Rettungsring', 'Fischernetz', 'Anker', 'Umhang aus Segel', 'Seesack'], ['Pfeife', 'Kompass', 'Schlüsselbund', 'Ohrring mit Perle', 'Möwe auf der Schulter']),
    FARBDESIGNS,
  ],
};

export const ADNAYAS_KOPF: Sammlung = {
  figur: 'adnaya', name: 'Adnaya', beispiel: 'Haare etwas röter, Zöpfchen kleiner', kopf: -0.82, gross: 0.72, mitte: 0.5, ganz: 1.35,
  start: 'mischen',
  gewaehlt: { Gesicht: 'A', Haare: 'A', Kopfschmuck: 'A', Oberteil: 'A', Unterteil: 'A', Schuhe: 'A', Waffe: 'A', Ruecken: 'A', Extra: 'A', Farbe: 'A' },
  titel: 'Adnaya',
  frage: 'Im Spiel: alles A',
  modell: 'modelle/koepfe-adnaya.glb',
  varianten: [
    { buchstabe: 'A', name: 'Verträumt', text: 'Riesige sanfte Augen, leises Lächeln, weiche große Locken bis über das Kinn' },
    { buchstabe: 'B', name: 'Frech', text: 'Schiefes Grinsen, viele Sommersprossen, wild explodierte Locken' },
    { buchstabe: 'C', name: 'Trotzig', text: 'Zusammengezogene Brauen, Schmollmund, zwei Lockenzöpfchen mit goldener Kugel' },
    { buchstabe: 'D', name: 'Sonnenschein', text: 'Rundes Gesicht, breites Lächeln, dichte kleine Ringellocken mit goldener Mondspange' },
    { buchstabe: JETZT, name: 'Grundform', text: 'Der erste Kopf zum Vergleich' },
  ],
  teile: [
    mitSkins({ netz: 'Gesicht', name: 'Gesicht', varianten: { A: 'verträumt', B: 'frech', C: 'trotzig', D: 'strahlend', [JETZT]: 'Grundform' } }, 'Sternchen auf den Wangen', 'Marmeladenfleck', 'rosige Bäckchen', 'Katzenschnurrhaare', 'verschlafene Augen'),
    mitSkins({ netz: 'Haare', name: 'Haare', varianten: { A: 'weiche Locken', B: 'explodiert', C: 'Lockenzöpfchen', D: 'Ringellocken mit Mondspange', [JETZT]: 'Grundform' } }, 'bunte Haarspangen', 'Lockenzopf ganz oben', 'breites Stirnband', 'Gänseblümchen'),
    mitSkins(kleid('Kopfschmuck', 'Mütze', 'Schlafmütze mit Mondanhänger', 'Eisbärmütze mit Bommeln', 'Krone aus Pappe'), 'Astronautenhelm aus Karton', 'Kapuze mit Hasenohren'),
    mitSkins(kleid('Oberteil', 'Oberteil', 'Kapuzenpulli mit Halbmond', 'Strickjacke mit Holzknöpfen', 'gelbe Regenjacke'), 'Schlafanzugoberteil mit Sternen', 'Ringelshirt mit Rüschen'),
    mitSkins(kleid('Unterteil', 'Unterteil', 'Pumphose mit Planeten', 'Latzhose mit Mondtasche', 'Schlafanzughose mit Sternen'), 'Cordhose mit Herzflicken', 'Tüllrock über Ringelhose'),
    mitSkins(kleid('Schuhe', 'Schuhe', 'Häschen-Hausschuhe', 'silberne Mondstiefel', 'Ringelsocken'), 'Gummistiefel mit Sternen', 'Schnürstiefelchen mit Flügeln'),
    mitSkins(kleid('Waffe', 'Spielzeug', 'Papptrichter', 'Mondrassel', 'Spieltrommel'), 'Topfdeckel als Becken', 'Spieluhr mit Kurbel'),
    ...zubehoer(['Schmusedecke als Umhang', 'Bärenrucksack', 'Flügel aus Pappe', 'Mondkissen', 'Spielzeugrakete'], ['Teddy an der Hand', 'Holzperlenkette', 'Schnuller an Sternenkette', 'zwei verschiedene Socken', 'Armbänder mit Glöckchen']),
    FARBDESIGNS,
  ],
};

/** Die neueste Sammlung steht vorn und ist voreingestellt. Andere über `?figur=tilda`. */
const zug = (id: string, name: string, blick: number, mitte: number, hoch: number, breit: number): Zug => ({ id, name, blick, mitte, hoch, breit });
const KAIS = (n: string[]): Record<string, string> => Object.fromEntries(n.map((x, i) => ['ABCDEFGHIJKLMNOP'[i]!, x]));

export const PAPA_KAI: Sammlung = {
  figur: 'kai', name: 'Beepbob', beispiel: 'Helm von B, aber mit Visier, Kanone dicker', kopf: 0.56, gross: 1.25,
  titel: 'Beepbob',
  frage: 'Welcher Anzug passt zu Beepbob?',
  gewaehlt: { Gesicht: 'A', Haare: 'A', Helm: 'K', Oberteil: 'K', Unterteil: 'K', Schuhe: 'K', Fluegel: 'K', Kanone: 'K', Schwert: 'K', Ruecken: 'A', Extra: 'A', Farbe: 'K' },
  modell: 'modelle/entwuerfe-kai.glb',
  figurweise: {
    zuege: [zug('stehen', 'Stehen', 0, 1.24, 2.75, 1.75), zug('rennen', 'Rennen', 0.75, 1.2, 2.75, 1.9), zug('schuss', 'Schuss', 1.0, 1.24, 2.9, 2.5), zug('schwert', 'Schwert', 0.55, 1.32, 3.2, 2.7), zug('flug', 'Fliegen', 0.1, 1.55, 3.3, 2.5), zug('feger', 'Feger', 0.85, 0.95, 2.6, 2.3)],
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
    { buchstabe: 'K', name: 'Eure Mischung', text: 'Helm B, Anzug A, Flügel D, Kanone D, Farbe C. Das Schwert von C, 20 % größer' },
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
    mitSkins({ netz: 'Gesicht', name: 'Gesicht', kleid: true, varianten: { A: 'wie der Helm' } }, 'Visier hochgeklappt', 'schmaler Leuchtstreifen', 'zwei Kameraaugen', 'Kampfspuren', 'Anzeigen im Glas'),
    mitSkins({ netz: 'Haare', name: 'Haare', kleid: true, varianten: { A: 'nichts, wie im Spiel' } }, 'kurzer grauer Bart', 'Kabelzopf', 'Kühlrippenkamm', 'zerzauste Haare, Helm im Nacken', 'Glasfasern'),
    { netz: 'Helm', name: 'Helm', varianten: KAIS(['Strahlenkranz', 'Raubvogel', 'Taucherglocke', 'Rennfahrer', 'Kristallkamm', 'Halbmond', 'Falke mit Sonne', 'zwei Linsen', 'Käfer', 'Glaskugel', 'wie B', 'schwer mit Kinnschutz', 'Stirnkamm aus Stahl', 'Flieger mit Atemmaske', 'Ritterhelm mit Sehschlitz']) },
    { netz: 'Oberteil', name: 'Oberteil', varianten: KAIS(['klassisch', 'spitz und schlank', 'wuchtig', 'schnittig', 'Kristallschultern', 'Lamellen', 'Prunkkragen', 'geflickt', 'Panzer eines Käfers', 'glatt und rund', 'wie A', 'mit Reaktor', 'breite Nietenschultern', 'offener Rahmen', 'verkratzt und geschweißt']) },
    { netz: 'Unterteil', name: 'Unterteil', varianten: KAIS(['klassisch', 'Schienen mit Dorn', 'wuchtige Klötze', 'schlank', 'gerippte Schienen', 'mit Bronzegürtel', 'langer Schurz', 'mit Werkzeugtasche', 'schlank ohne Schurz', 'glatt und rund', 'wie A', 'Hydraulik', 'schwarzes Gewebe', 'Lamellenschurz', 'Werkzeugfächer', 'Zahnradknie']) },
    { netz: 'Schuhe', name: 'Stiefel', varianten: KAIS(['kantig', 'mit sechs Ecken', 'breit und schwer', 'weich gerundet', 'geschliffen', 'gepanzert', 'schmal', 'grob', 'Käferfüße', 'rund', 'wie A', 'Magnetstiefel', 'drei Düsen', 'Krallenfüße', 'Federstahl', 'Kettenlaufwerk']) },
    { netz: 'Fluegel', name: 'Flügel', varianten: KAIS(['Schwan', 'Rabe', 'Triebwerke', 'Jet', 'Kristall', 'Fächer', 'Falke', 'Sonnensegel', 'Libelle', 'Lichtfedern', 'wie D', 'überlappende Klingen']) },
    { netz: 'Kanone', name: 'Kanone', varianten: KAIS(['Zwillingsschiene', 'Klaue', 'Drehkanone', 'Triebwerk', 'Prisma', 'Drachenmaul', 'Sonnenscheibe', 'Spulen', 'Stachel', 'Ringe', 'wie D', 'klappt beim Laden auf', 'gebürsteter Stahl']) },
    { netz: 'Schwert', name: 'Schwert', varianten: KAIS(['Engelsklinge', 'gezackte Sichel', 'Hackbeil', 'Florett', 'Splitter', 'gebogen', 'Sichelschwert', 'Leuchtröhre', 'doppelt', 'Ringklinge', 'großes Hackbeil']) },
    ...zubehoer(['Rückentank', 'Begleitdrohne'], ['Werkzeugarm', 'Anzeige am Handgelenk', 'Gürtel mit Energiezellen', 'Adnayas Zeichen', 'Scheinwerfer']),
    { netz: 'Farbe', name: 'Farbe', varianten: KAIS(['Titan und Schwarz', 'ganz schwarz', 'Gusseisen', 'Chrom', 'Blaustahl', 'Schwarz und Bronze', 'dunkles Titan', 'gebrauchter Stahl', 'schwarzgrün', 'helles Titan', 'wie C']) },
  ],
};

/** Entwürfe A bis H, danach ab I die Einzelteile für Skins aus blender/sojina_skins.py. */
const SOJINAS = (x: string[], skins: string[] = []): Record<string, string> => Object.fromEntries([...x.map((q, i) => ['ABCDEFGH'[i]!, q]), ...skins.map((q, i) => ['IJKLM'[i]!, q])]);
export const SOJINA: Sammlung = {
  figur: 'sojina', name: 'Sojina', beispiel: 'Rock etwas länger, Krone kleiner', kopf: 0.2, gross: 0.98,
  titel: 'Sojina', start: 'H',
  mischung: { buchstabe: 'H', wahl: { Gesicht: 'G', Krone: 'A', Haare: 'F', Oberteil: 'H', Unterteil: 'H', Schwert: 'G', Stiefel: 'F', Ruecken: 'A', Extra: 'A', Farbe: 'E' } },
  gewaehlt: { Gesicht: 'G', Krone: 'A', Haare: 'F', Oberteil: 'H', Unterteil: 'H', Schwert: 'G', Stiefel: 'F', Ruecken: 'A', Extra: 'A', Farbe: 'E' },
  frage: 'Welcher Entwurf passt zu Sojina?',
  modell: 'modelle/entwuerfe-sojina.glb',
  figurweise: {
    ding: 'einen Entwurf', nah: 'Gesicht nah',
    zuege: [zug('stehen', 'Stehen', 0, 1.02, 2.2, 1.35), zug('rennen', 'Rennen', 0.75, 1.0, 2.25, 1.9), zug('schwert', 'Schwert', 0.55, 1.08, 2.6, 2.5), zug('wirbel', 'Wirbel', 0.1, 1.05, 2.4, 2.6), zug('sprung', 'Sprung', 0.3, 1.35, 3.0, 2.0)],
    // Reihenfolge: Stoff, dunkler Stoff, Akzent, Spitze, Metall, dunkles Metall, Juwel, Funke, Leder, dunkles Leder, Klinge, Futter
    farben: {
      A: ['#073841', '#05262f', '#0b5666', '#a5b8b8', '#9ca3ab', '#57616c', '#19c9c0', '#eafffb', '#183138', '#0c1a20', '#939ea8', '#061920'],
      B: ['#08283c', '#061b2b', '#0f465b', '#879ca5', '#8b939c', '#414b56', '#1fae62', '#e6ffee', '#291e1a', '#150f0e', '#8b95a0', '#06131c'],
      C: ['#063038', '#041f26', '#0d555a', '#b6b09b', '#a8873e', '#6e5020', '#2a62e0', '#e8f0ff', '#332316', '#19100a', '#999fa6', '#04151a'],
      D: ['#072c3a', '#051d2a', '#135c6c', '#a0acb1', '#939ca6', '#3c4854', '#8a4be0', '#f3e8ff', '#1a232b', '#0e1219', '#97a2ad', '#06131c'],
      E: ['#093b3b', '#06272a', '#15665e', '#ada490', '#936e3b', '#583c1e', '#f0a01e', '#fff4d8', '#4a2f1a', '#27170a', '#8e959a', '#061a1c'],
      F: ['#0b3b4f', '#062234', '#3a828e', '#b4c3c6', '#abb4bc', '#657584', '#6fdcff', '#ffffff', '#132838', '#09151e', '#a6b4c0', '#061521'],
      G: ['#07303a', '#051f27', '#0e5260', '#94a3a8', '#727d88', '#2f3843', '#1ad0b4', '#e8fffa', '#141d23', '#0a1014', '#89949f', '#041319'],
    },
  },
  varianten: [
    { buchstabe: 'H', name: 'Eure Mischung', text: 'Gesicht G, Schmuck A, Haare F, Schwert G, Stiefel F, Farbe E. Oberteil F mit den Armschienen von B, geschlitzter Rock von B mit dem Bogensaum von A' },
    { buchstabe: 'A', name: 'Deine Skizze', text: 'So nah wie möglich an der Zeichnung: Puffärmel, Strahlenmieder, Bogensaum, sieben Kronenspitzen' },
    { buchstabe: 'B', name: 'Kriegerin', text: 'Geschlitzter Rock, silberne Schultern und Armschienen, langes schlankes Schwert, strenger Blick' },
    { buchstabe: 'C', name: 'Keltenkönigin', text: 'Bodenlang mit Knotenborten, weite Ärmel, gedrehter Halsreif, Blattklinge' },
    { buchstabe: 'D', name: 'Rüstungskleid', text: 'Brustpanzer und Hüftplatten über dem Kleid, hohe Krone, Königsschwert mit Ranken' },
    { buchstabe: 'E', name: 'Hochland', text: 'Knielanger Rock, kariertes Tuch, Fellkragen, Silberzweige im Haar, gewellte Klinge' },
    { buchstabe: 'F', name: 'Frost', text: 'Rock aus spitzen Blättern, schulterfreie Ärmel, Eiskrone und Kristallklinge' },
    { buchstabe: 'G', name: 'Rüstung', text: 'Ohne Kleid: volle Plattenrüstung mit kurzem Waffenrock' },
  ],
  teile: [
    { netz: 'Gesicht', name: 'Gesicht', varianten: SOJINAS(['kühl', 'streng', 'freundlicher', 'markant', 'selbstsicher', 'Eisaugen', 'entschlossen'], ['blaue Kriegsbemalung', 'goldene Linien', 'Narbe', 'Smaragdaugen', 'Punkte auf der Stirn']) },
    { netz: 'Krone', name: 'Schmuck', varianten: SOJINAS(['sieben Karospitzen', 'Kriegerreif', 'Knotenkrone', 'hohe Königskrone', 'Silberzweige', 'Eiskristalle', 'Flügelreif'], ['Eisenhelm mit Bronzevogel', 'Eichenlaub in Gold', 'Hirschgeweih', 'Reif mit Mondstein']) },
    { netz: 'Haare', name: 'Haare', varianten: SOJINAS(['wie gezeichnet', 'vorn zurückgenommen', 'Zöpfe am Gesicht', 'Seitenscheitel', 'Flechtkranz', 'extra lang', 'Kriegszöpfe'], ['viele dünne Zöpfchen', 'halb hochgesteckt', 'Seitenzopf']) },
    { netz: 'Oberteil', name: 'Oberteil', varianten: SOJINAS(['Puffärmel und Strahlenmieder', 'Schulterplatten und Armschienen', 'weite Glockenärmel', 'Brustpanzer', 'Fellkragen und Tuch', 'schulterfrei mit Halsband', 'volle Rüstung', 'schulterfrei mit Armschienen'], ['Mieder mit Knotenstickerei', 'Kettenhemd', 'Wolfsfellkragen', 'Drachenpanzer', 'weite Ärmel mit Goldborte']) },
    { netz: 'Unterteil', name: 'Unterteil', varianten: SOJINAS(['weit mit Bogensaum', 'vorn geschlitzt', 'bodenlang mit Knotenborte', 'Hüftplatten, vorn kürzer', 'knielang', 'Blütenblätter', 'kurzer Waffenrock mit Beinplatten', 'B mit Saum von A'], ['lang und kariert', 'Lederstreifen', 'drei Lagen mit Knotenborte', 'kurz über gepanzerten Beinen']) },
    { netz: 'Schwert', name: 'Schwert', varianten: SOJINAS(['Skizze', 'lang und schlank', 'Blattklinge', 'Königsschwert', 'gewellt', 'Kristall', 'Runenschwert'], ['Drachenkopf am Knauf', 'Bronzeblatt', 'grüner Kristall', 'eingelegtes Knotenband']) },
    { netz: 'Stiefel', name: 'Stiefel', varianten: SOJINAS(['Skizze', 'mit Beinplatte', 'Knotenband', 'Metall', 'Fell und Schnürung', 'hoch und schlank', 'Panzerstiefel']) },
    { netz: 'Ruecken', name: 'Rücken', kleid: true, varianten: { A: 'nichts, wie im Spiel', ...SOJINAS([], ['Mantel mit Brosche', 'ovaler Holzschild', 'Schwertscheide mit Gold', 'kurzer Fellumhang', 'kariertes Schultertuch']) } },
    { netz: 'Extra', name: 'Accessoire', kleid: true, varianten: { A: 'nichts, wie im Spiel', ...SOJINAS([], ['goldener Halsreif', 'Gürtel mit Knotenschnalle', 'Schlangenreife', 'Trinkhorn', 'Beutel mit Runensteinen']) } },
    { netz: 'Farbe', name: 'Farbe', varianten: SOJINAS(['Türkis, Silber, Aquamarin', 'Dunkelblau, Smaragd', 'Petrol, Gold, Saphir', 'Blau, Stahl, Amethyst', 'Türkisgrün, Bronze, Bernstein', 'Eisblau, Diamant', 'Petrol, dunkler Stahl']) },
  ],
};

export const SAMMLUNGEN: readonly Sammlung[] = [SOJINA, PAPA_KAI, ADNAYAS_KOPF, ONNOS_KOPF, TILDAS_KOPF];
