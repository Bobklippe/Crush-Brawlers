import type { AbschnittId } from './abschnitte';
import type { Sammlung } from './sammlung';
import { WIRKUNG } from './wirkung';

type Fuenf = readonly [string, string, string, string, string];
/** Licht und Teilchen haben ihre fünf Vorschläge mit Vorschau in `wirkung.ts`. */
type Ideen = Readonly<Record<Exclude<AbschnittId, 'leuchten' | 'teilchen' | 'treffer'>, Fuenf>>;

/**
 * Fünf Vorschläge je Abschnitt, im Stil des Skins. Pflicht für jede Figur und jeden Abschnitt: Fehlt etwas, meldet es schon der Übersetzer.
 * Kommt ein weiterer Skin dazu, bekommt er hier seine eigenen fünf je Abschnitt.
 */
export const VORSCHLAEGE: Readonly<Record<Sammlung['figur'], Ideen>> = {
  tilda: {
    gesicht: ['Rußstreifen auf der Wange', 'Pflaster quer über der Nase', 'mehr Sommersprossen', 'bernsteinfarbene Augen', 'kleine Narbe in der Augenbraue'],
    haare: ['zwei kurze Flechtzöpfe', 'lockerer Dutt mit Bleistift darin', 'hoher Pferdeschwanz mit rotem Band', 'kinnlang und vom Wind zerzaust', 'dicker Seitenzopf mit eingeflochtenem Seil'],
    kopf: ['rotes Kopftuch, im Nacken geknotet', 'Schiebermütze aus Tweed', 'Schweißerbrille auf der Stirn', 'Schornsteinfegerhut mit Feder', 'Lederhelm mit Ohrenklappen'],
    ober: ['Lederweste mit vielen Werkzeugtaschen', 'kragenloses Zunfthemd mit hochgekrempelten Ärmeln', 'kurze Regenjacke mit Kapuze', 'Strickpullover mit Flicken an den Ellbogen', 'Zunftjacke, Knöpfe mit gekreuzten Hämmern'],
    unter: ['weite Zunfthose mit Schlag', 'Latzhose, ein Träger hängt', 'Cordhose mit bunten Flicken', 'Kniebundhose mit Ringelstrümpfen', 'Arbeitshose mit ledernen Knieschonern'],
    schuhe: ['Kletterschuhe mit roter Sohle', 'Schnürstiefel mit Stahlkappe', 'halbhohe Stiefel mit umgeschlagenem Fell', 'geflickte Leinenschuhe', 'Stiefel mit kleinen Steigeisen'],
    waffe: ['Schieferhammer mit Holzgriff', 'Wurfziegel mit eingeritztem Schwalbenzeichen', 'Seilhaken in Form einer Schwalbe', 'verbeultes Kupferblech als Schild', 'Dachdeckerbeil am Seil'],
    ruecken: ['aufgerolltes Seil quer über dem Rücken', 'Rucksack mit herausschauenden Ziegeln', 'kleine Klappleiter', 'kurzer Umhang aus Segeltuch', 'Köcher mit großem Zirkel und Lineal'],
    extra: ['Ohrringe wie kleine Schrauben', 'Maßband am Gürtel', 'fingerlose Lederhandschuhe', 'Talisman in Form einer Dachkatze', 'Stoffarmband von Opa Onno'],
    farbe: ['Ziegelrot und Schiefergrau', 'Kupfer mit grüner Patina', 'Abendrot und Pflaume', 'Senfgelb und Tintenblau', 'Moosgrün und Rostbraun'],
    spur: ['Funken wie aus dem Schornstein', 'weiße Federn im Wind', 'Kupferglanz mit grüner Patina', 'Abendrot mit Sternen', 'Regenblau mit Tropfen'],
    wurf: ['glühender Ziegel mit Rauch', 'vereister Ziegel mit Schneeschweif', 'goldener Ziegel mit Sternen', 'bemooster Ziegel mit Blättern', 'violett leuchtender Zauberziegel'],
    strahl: ['glühende Lawine mit Funken', 'eisige Lawine mit Schnee', 'goldene Lawine mit Sternen', 'grüne Lawine mit Herbstlaub', 'violette Zauberlawine'],
    super: ['ein Wirbel aus Dachziegeln', 'ein Schwarm Schwalben fegt durch', 'eine Windhose mit Blättern', 'ein Regen glühender Nägel', 'ein ganzer Schornstein kippt um'],
  },
  onno: {
    gesicht: ['Augenklappe aus Leder', 'verwitterte Anker-Tätowierung an der Schläfe', 'buschige weiße Brauen', 'runde Messingbrille', 'vom Wind gerötete Wangen'],
    haare: ['Bart zu zwei Zöpfen geflochten', 'Bart mit kleinen Muscheln', 'gestutzter Kapitänsbart', 'langer Bart, vom Wind zur Seite geweht', 'gezwirbelter Schnauzer mit kurzem Kinnbart'],
    kopf: ['Kapitänsmütze mit Messinganker', 'grobe Wollmütze', 'Südwester, hinten lang über den Nacken gezogen', 'alter Taucherhelm mit offenem Visier', 'Kapuze aus geölter Wolle'],
    ober: ['schwerer Ölmantel mit Holzknebeln', 'Kapitänsmantel mit Goldborten', 'dunkelblauer Seemannspullover mit Strickmuster', 'Fischerweste mit Netz und Haken', 'Robbenfelljacke mit hohem Kragen'],
    unter: ['Wathose mit Hosenträgern', 'weite Seemannshose', 'gestreifte Wollhose', 'Ölhose mit Flicken aus Segeltuch', 'Hose mit breitem Tampen als Gürtel'],
    schuhe: ['hohe Gummistiefel mit umgeschlagenem Rand', 'Lederstiefel mit Messingschnallen', 'Stiefel mit Korksohle', 'schwere Taucherschuhe aus Blei', 'Stiefel mit Fellrand und Seil umwickelt'],
    waffe: ['Laterne aus grünem Messing', 'Laterne in Form eines Leuchtturms', 'gläserne Fischerkugel an der Kette', 'Schiffsglocke an der Kette', 'Laterne aus einem Kugelfischpanzer'],
    ruecken: ['Rettungsring mit Tauen', 'zusammengerolltes Fischernetz', 'kleiner Anker auf dem Rücken', 'Ersatzsegel als Umhang', 'Seesack mit Flicken'],
    extra: ['Pfeife in der Brusttasche', 'Kompass an einer Kette', 'großes Schlüsselbund vom Leuchtturm', 'Ohrring mit Perle', 'eine Möwe auf der Schulter'],
    farbe: ['Nachtblau und Messing', 'Leuchtturmrot und Weiß', 'Seetanggrün und Kupfer', 'Sturmgrau und Bernstein', 'verwaschenes Schwarz und Gischtweiß'],
    spur: ['warmes Laternenlicht', 'Meeresleuchten in Türkis', 'weiße Gischt', 'Nordlicht', 'rote Ofenglut'],
    wurf: ['blaues Elmsfeuer', 'grünes Leuchtfeuer', 'rotes Hafenlicht', 'Nordlicht in der Laterne', 'ein Glas voller Glühwürmchen'],
    strahl: ['weißblaues Gletscherlicht', 'grünes Nordlicht', 'rotes Warnlicht mit Rauch', 'violettes Zauberlicht', 'türkises Meeresleuchten'],
    super: ['ein Lichtkegel, der wie ein Leuchtturm kreist', 'eine riesige Welle rollt durch', 'ein Geisterschiff fährt vorbei', 'Tentakel eines Kraken', 'Blitze schlagen in die Laterne ein'],
  },
  adnaya: {
    gesicht: ['kleine Sternchen auf den Wangen', 'Marmeladenfleck am Mund', 'rosige runde Bäckchen', 'Katzenschnurrhaare aus Schminke', 'verschlafene Augen'],
    haare: ['zwei Lockenpuschel oben', 'Locken mit bunten Haarspangen', 'kleiner Lockenzopf ganz oben', 'Locken mit breitem Stirnband', 'Locken voller Gänseblümchen'],
    kopf: ['Schlafmütze mit Mondanhänger', 'Mütze mit Bärenohren', 'Krone aus Pappe', 'Astronautenhelm aus einem Karton', 'Kapuze mit Hasenohren'],
    ober: ['Schlafanzugoberteil mit Sternen', 'Kapuzenpulli mit großem Halbmond', 'Strickjacke mit Holzknöpfen', 'gelbe Regenjacke', 'Ringelshirt mit Rüschen an den Ärmeln'],
    unter: ['Pumphose mit Planeten', 'Latzhose mit Mondtasche', 'weiche Schlafanzughose, unten umgekrempelt', 'Cordhose mit Herzflicken', 'Tüllrock über der Hose'],
    schuhe: ['Hausschuhe wie kleine Häschen', 'Gummistiefel mit Sternen', 'Schnürstiefelchen mit Flügeln', 'Mondstiefel in Silber', 'dicke Ringelsocken mit Noppen'],
    waffe: ['Schallwellen aus einem Papptrichter', 'Rassel in Mondform', 'Spieltrommel, die Wellen schlägt', 'zwei Topfdeckel als Becken', 'Spieluhr mit Kurbel'],
    ruecken: ['Schmusedecke als Umhang', 'Rucksack in Form eines Bären', 'kleine Flügel aus Pappe', 'Kissen mit Mondgesicht', 'Spielzeugrakete zum Umschnallen'],
    extra: ['Teddy, der am Arm baumelt', 'Kette aus bunten Holzperlen', 'Schnuller an einer Sternenkette', 'zwei verschiedene Socken', 'Armband mit kleinen Glöckchen'],
    farbe: ['Mitternachtsblau und Mondgelb', 'Lavendel und Silber', 'Himbeere und Creme', 'Minze und Aprikose', 'Regenbogen in sanften Tönen'],
    spur: ['goldener Sternenstaub', 'rosa Blütenblätter', 'bunte Seifenblasentropfen in Türkis', 'Nachthimmel in Violett', 'Frühlingsgrün mit Blättern'],
    wurf: ['goldene Wellen mit Sternen', 'rosa Wellen mit Blüten', 'eisige Wellen mit Schnee', 'violette Traumwellen', 'feurige Wellen mit Funken'],
    strahl: ['goldener Mond mit Sternen', 'rosa Mond mit Blüten', 'eisblauer Mond mit Schnee', 'grüner Zaubermond', 'roter Glutmond mit Funken'],
    super: ['der Mond trägt eine Schlafmütze', 'der Mond ist aus Käse', 'ein Schweif aus Sternschnuppen', 'Schäfchen hüpfen hinterher', 'ein riesiger Teddy fällt vom Himmel'],
  },
  kai: {
    gesicht: ['Helm aufgeklappt, Gesicht halb sichtbar', 'Visier als schmaler Leuchtstreifen', 'zwei runde Kameraaugen', 'Gesichtsplatte mit Kampfspuren', 'Anzeigen leuchten hinter dem Glas'],
    haare: ['kurzer grauer Bart unter dem offenen Visier', 'Kabelzopf am Hinterkopf', 'Kühlrippen wie ein Irokesenschnitt', 'kurze zerzauste Haare bei offenem Helm', 'Bündel aus Glasfasern im Nacken'],
    kopf: ['schwerer Helm mit Kinnschutz', 'Helm mit zwei Funkantennen', 'Helm mit Stirnkamm aus Stahl', 'Fliegerhelm mit Atemmaske', 'kantiger Ritterhelm mit Sehschlitz'],
    ober: ['Brustpanzer mit sichtbarem Reaktor', 'breite Schulterplatten mit Nieten', 'offener Rahmen mit Kolben und Schläuchen', 'geschichtete Lamellen aus Titan', 'verkratzter Panzer mit Schweißnähten'],
    unter: ['Beinschienen mit Hydraulik', 'schmale Panzerplatten über schwarzem Gewebe', 'Hüftschürze aus Metalllamellen', 'wuchtige Oberschenkel mit Werkzeugfächern', 'offene Kniegelenke mit Zahnrädern'],
    schuhe: ['breite Magnetstiefel', 'Stiefel mit drei Düsen', 'Krallenfüße, die sich festbeißen', 'schlanke Stiefel mit Federstahl', 'Kettenlaufwerke an den Fersen'],
    waffe: ['Plasmakanone mit drehendem Kern', 'Laserschwert mit gezackter Schneide', 'Kanone, die beim Laden aufklappt', 'Schwert aus zwei parallelen Klingen', 'Kanone aus gebürstetem Stahl mit Kühlrippen'],
    ruecken: ['Flügel, die wie ein Fächer einklappen', 'zwei schwenkbare Triebwerke', 'Flügel aus überlappenden Klingen', 'Rückentank mit Leitungen', 'kleine Begleitdrohne an der Schulter'],
    extra: ['Werkzeugarm, der seitlich ausfährt', 'Anzeige am Handgelenk', 'Gürtel mit Energiezellen', 'eingeritzte Zeichen von Adnaya auf der Schulter', 'Scheinwerfer an der Schulter'],
    farbe: ['Schwarzstahl und wenig Türkis', 'Titan und gedämpftes Bernstein', 'Gusseisen und Kupfer', 'dunkles Blau und Chrom', 'Graphit und tiefes Rot'],
    spur: ['roter Laser', 'violetter Laser', 'giftgrüner Laser', 'weißblauer Laser mit Eiskristallen', 'goldener Laser'],
    wurf: ['rotes Plasma mit Rauch', 'violettes Plasma mit Sternen', 'giftgrünes Plasma', 'eisblaues Plasma mit Schnee', 'goldenes Plasma'],
    strahl: ['roter Strahl', 'violetter Strahl mit Sternen', 'giftgrüner Strahl', 'weißer Eisstrahl', 'goldener Strahl'],
    super: ['ein Strahl aus drei verdrehten Bahnen', 'ein Raster aus Licht scannt das Ziel', 'ein schwarzer Kern, der alles ansaugt', 'ein Satellit feuert von oben', 'Blitze springen zwischen den Flügeln'],
  },
  sojina: {
    gesicht: ['blaue Kriegsbemalung mit Knotenmuster', 'feine goldene Linien unter den Augen', 'Narbe an der Wange', 'smaragdgrüne Augen', 'drei Punkte auf der Stirn'],
    haare: ['Flechtkrone rund um den Kopf', 'zwei lange Kriegszöpfe mit Metallringen', 'offen, mit vielen dünnen Zöpfchen', 'halb hochgesteckt mit Knotenspange', 'langer Seitenzopf mit Lederband'],
    kopf: ['Reif mit zwei kleinen Flügeln', 'Eisenhelm mit Bronzevogel, der die Flügel bewegt', 'Krone aus Eichenlaub in Gold', 'Hirschgeweih aus Bronze', 'Silberreif mit Mondstein'],
    ober: ['Mieder mit gestickten Knoten', 'Kettenhemd unter dem Kleid', 'Umhangkragen aus Wolfsfell', 'Brustpanzer mit Drachenrelief', 'weite Ärmel mit Goldborte'],
    unter: ['langer Rock mit Karomuster', 'geschlitzter Rock über einer Lederhose', 'Waffenrock aus Lederstreifen', 'Rock in drei Lagen mit Knotenborte', 'kurzer Rock über gepanzerten Beinen'],
    schuhe: ['Stiefel mit Knotenschnallen', 'Fellstiefel mit Lederriemen', 'Stiefel mit silbernen Beinschienen', 'hohe Schnürstiefel aus dunklem Leder', 'Panzerstiefel mit Edelstein an der Spitze'],
    waffe: ['Klinge mit leuchtenden Runen', 'Schwert mit Drachenkopf als Knauf', 'breite Blattklinge aus Bronze', 'Schwert aus grünem Kristall', 'Klinge mit eingelegtem Knotenband'],
    ruecken: ['dicker Mantel mit großer Brosche', 'ovaler Holzschild mit Spiralmuster', 'Schwertscheide mit Goldbeschlag', 'kurzer Fellumhang', 'kariertes Tuch über einer Schulter'],
    extra: ['gedrehter Halsreif aus Gold', 'Gürtel mit Knotenschnalle', 'Armreife wie Schlangen', 'Trinkhorn am Gürtel', 'Beutel mit Runensteinen'],
    farbe: ['Smaragd und Altgold', 'Weinrot und Bronze', 'Mitternachtsblau und Silber', 'Moosgrün und Kupfer', 'Elfenbein und dunkles Türkis'],
    spur: ['Waldgrün mit wehenden Blättern', 'Eisblau mit Schneeflocken', 'Feuer und Funken', 'Mondviolett mit Sternen', 'reines Gold'],
    wurf: ['Geister aus Waldlicht', 'Geister aus Eis', 'Geister aus Feuer', 'Geister aus Mondlicht', 'goldene Geister'],
    strahl: ['Ritter aus Waldlicht mit Blättern', 'Ritter aus Eis', 'Ritter aus Glut und Rauch', 'Ritter der Mondnacht', 'goldene Ritter'],
    super: ['ein Rudel Geisterwölfe stürmt vor', 'Ranken brechen aus dem Boden', 'ein Kreis aus Runensteinen leuchtet auf', 'ein Geisterdrache aus Licht', 'Schwerter regnen vom Himmel'],
  },
};
/** Die fünf Vorschläge eines Abschnitts. */
export const ideen = (figur: Sammlung['figur'], id: AbschnittId): readonly string[] =>
  id in WIRKUNG ? Object.values(WIRKUNG[id]!).slice(1) : VORSCHLAEGE[figur][id as keyof Ideen];
