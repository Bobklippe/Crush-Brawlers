# Figuren

- Alles Weiche bewegt sich physikalisch mit: Haare, Zöpfe, Tücher, Mäntel, Bänder. Es hängt im Stehen, weht beim
  Laufen, schaukelt beim Drehen und steht beim Fallen nach oben. Dafür in Blender Knochenketten anlegen, in
  `src/bild/weich.ts` unter `WEICH` beschreiben und mit `node werkzeuge/weich.mjs` prüfen. Gilt für jede neue Figur.
- **Liegt oder hängt der Körper quer** (gehoben, umgehauen, Salto), gibt die Form nach und die Schwerkraft gewinnt (`LIEGT` und `kippt` in `weich.ts`), aufrecht ändert sich nichts. Am Boden liegt Weiches auf, neben der Kante hängt es hinunter (`bodenBei` in `figur.ts`).
  Neue Figur mit Haaren: eine Kugel am Kopf mit `liegt: true`, sonst fällt Haar durchs Gesicht. Was von selbst steht oder fliegt, in `STEHT` eintragen. Arme, Beine und Rücken sinken über `sinke` in `griff.ts`, `schlaff` in `zappelt` macht steife Figuren steifer.
  Eine Waffe, die im Gürtel steckt, aber im Skelett an der Hand hängt, in `figur.ts` an `Griffhaltung` übergeben (wie Sojinas `griff`). Prüfen: `node werkzeuge/heben.mjs <greifer> <gehaltene> zappeln` und `liegen`.
  „Physikalisch korrekt“ heißt immer alles: hängen, wehen, Fliehkraft beim Drehen, von Explosionen weggeblasen werden.
  Schweres an einer Kette (Onnos Laterne) rechnet `src/bild/kette.ts`.
- Neue Figur: erst die Grundform bauen und spielbar machen. Danach ohne Nachfrage vier Köpfe A bis D (Gesicht, Haare,
  Bart: richtige Nase, feine Strähnen, keine Knetwürste, ausgearbeitet wie die jetzige Tilda) in die Dia-Show stellen und wählen oder mischen lassen.
- Beepbob (Arbeitsname war „Papa Kai“, im Code heißt er noch `kai`) ist spielbar: Modell und Bewegungen baut `blender/beepbob.py` aus den gewählten Teilen (`papakai_teile.py`, `papakai_ausruestung.py`; `papakai.py` nur für die Dia-Show).
  Flügel, Düsen, Mündung und Klinge macht `src/bild/exo.ts`, Schüsse und Plasmastrahl `plasma.ts`. Der Superangriff arbeitet seit 31.12.2026 wie Onnos Leuchtfeuer (`KAI_SPEZIAL[4]`: `folge`, `panzer`, `steht`): geradeaus durch die ganze Arena, nicht lenkbar, nicht zu unterbrechen, er steht fest, auch in der Luft. Ob er gerade feuert, sagt `strahlt` in `spiel.ts`. Die alte Fassung zum Zielen rundherum steht in Git (Commit `d8e4852`). Beim Fliegen schaut er immer in Stickrichtung (`duese` in `spiel.ts`). Supers haben nie einen Nachteil für den, der sie einsetzt. Look: dunkles Metall (`METALL` in `material.ts`), nur wenige Stellen leuchten türkis, Flügel nur im Flug. Schüsse kommen genau aus dem Lauf.
  Fliegen: nach dem Luftsprung Springen halten (`flug` in `werte.ts`, `flugWeg` und `fliegt` im Zustand), die Energie steht als türkise Linie über dem Schadensbalken. Prüfen mit `node werkzeuge/beepbob.mjs <adresse> [arena]`.
- Sojina (keltische Kriegerprinzessin, fünfte Figur) ist spielbar. Das Spielmodell baut `blender/sojina_spiel.py` aus der gewählten Mischung H (`sojina_teile.py`; `SPAR` und `VORN` machen die Haare fürs Spiel leichter und das Gesicht frei), `blender/sojina.py` ist nur für die Dia-Show.
  Königswache auf der Spezialtaste (seit 02.01.2027 statt der Konterhaltung): `Wurfding.Wache` in `angriffe.ts`, mit `bremst` (springt los und wird langsamer) und `weiter` (Halten schickt weiter statt größer), Modell `wache` in `blender/dinge.py` (Farbe rot: geht beim Stoß mit, grün: glüht golden, blau: weht), die Lanzenspitze endet genau am Rand der Trefferfläche. Geisterritter als Super (`ritte` in `geschosse.ts`, `RITTER` in `werte.ts`), ihr Bild samt Splittern macht `src/bild/ritter.ts`, Ritter und König stehen in `blender/dinge.py`. Prüfen mit `node werkzeuge/sojina.mjs <adresse> [arena] [Namen]`.

## Gesichter mit echter Anatomie (gewählt 01.01.2027, alle fünf fertig)
- `blender/echtkopf.py` formt Köpfe aus `blender/kopfbasis.npz` (Durchschnittsköpfe Frau und Mann aus Google GNM Head, Apache 2.0, Lizenz daneben und im Spiel als `public/lizenzen.txt`, neu erzeugen mit `kopfbasis.py`, Modelldaten lokal in `.werkzeuge/gnm/`). Gewählt ist Stufe V. `tilda(F, b, **anders)` baut das fertige Gesicht, `EIGEN` gibt jedem Entwurf seinen Ausdruck, der Rückgabewert `auf(x, z, ab)` legt Zusätze (Narbe, Pflaster) auf die Haut.
- **Nach jedem Export eines Spielmodells `node werkzeuge/kopfschicht.mjs`**, sonst gilt der vom Chef gewählte Kopf im Spiel nicht mehr.
- Bauen: `python blender/tilda.py export`, dann `python blender/tilda_teile.py export` und `packe koepfe`. Entwürfe ansehen: `python blender/echtkopf.py bilder [kahl] A W M V`.
- **Die Knochen müssen zum neuen Gesicht passen:** `lid` genau in der Augenmitte, sonst sticht beim Blinzeln die Pupille durchs Lid. `braue` auf der Braue, `mund` zwischen den Lippen, dazu `mund` in `figur.ts` (offener Mund). Glanzpunkte im Auge etwas versenken.
- **Farben fürs Spiellicht kräftiger malen als im Blender-Bild:** Das Licht im Spiel bleicht Haut aus. Schatten in Augenhöhle und neben der Nase, Wangenrot, Brauen und Sommersprossen deutlich, Lippenrand scharf.
- **Seitenansicht kahl prüfen:** Hinterkopf auf Augenhöhe am weitesten hinten, Nacken springt erst auf Mundhöhe ein, um etwa ein Achtel der Kopftiefe. Ohr zwischen Braue und Nasenboden, etwas abstehend, auf beiden Kopfseiten mit jeder Frisur ansehen.
- **Andere Figuren:** `echtkopf.gesicht(F, form, farben, "frau"|"mann")`, Vorbild `onno_koepfe.gesicht_`. Alter kommt aus `furchen` (in die Haut geformt), `schlupf` (schweres Lid), `wulst`, `hoecker`, `haken`. Falten gehen beim Vereinfachen verloren, deshalb `faltig` und `dreiecke` (Onno 5000) höher setzen. Streng wirkt ein Gesicht durch tiefe Brauen (`brauhoch`) nah am Auge und ein fast gerades Lid (`auf` negativ).
- **Zusätze immer auf die neue Haut legen** (`auf(x, z, ab)`, von der Seite `auf.baum`), nie auf `koepfe.vorn`, sonst stecken Brille, Klappe und Bemalung im Kopf. In der Lidspalte gibt es keine Haut, dort eine feste Tiefe nehmen. Bärte hebt `auf_haut` aus dem breiteren Kiefer.
- Bauen Onno: `onno.py export`, `onno_teile.py export`, `packe onno`, `packe koepfe-onno`. `teilebilder.mjs` braucht den Entwicklungsserver, keine gebaute Kopie. `bildnis.mjs` erneuert alle Figuren, die unveränderten danach mit `git checkout` zurückholen.
- Edel und weiblich (Sojina, `ECHT` in `sojina_teile.py`): `oval` nimmt den Wangen die Breite, `schraeg` hebt den äußeren Augenwinkel, tiefe schlanke Brauen, fast gerader Mund. Helle Haut braucht `schatten` über 1, sonst bleicht das Spiellicht alles aus. Ausgefranste Mundwinkel nach dem Vereinfachen: `mundfein` größer. Heller Strich zwischen den Lippen: `froh` unter .10.
- Bauen Sojina: `sojina_spiel.py export`, `sojina.py export` (Editor-Teile), `packe sojina`, `packe entwuerfe-sojina`. Bemalung und Narben über `bemalt` in `sojina_skins.py`. Nach jedem neuen Gesicht auch `ganzbild.mjs` (Lobby).
- Beepbobs Kopf ist 6 cm höher gezeichnet, als er sitzt (`TIEFER` und `senke` in `papakai_teile.py`): Neue Teile am Kopf weiter in den alten Höhen bauen, das Ausgeben schiebt sie herunter. Feste Höhen in `src/` meinen den tiefen Kopf.
- Beepbob: Im Spiel ist der Helm zu, nur Gesicht I im Editor (Visier hoch) zeigt den Mann. Werte `BOB` in `papakai_skins.py`, gleicher Kopfbau wie Onno. Ohren dort angelegt, sonst stechen sie durch den Helm. Der Bart liegt auf seinem Kiefer: unter dem Kinn die Breite des Kinns nehmen, sonst reißt er auf. Bauen: `papakai.py export`, `packe entwuerfe-kai`. Alle Helme mit `skinteile.mjs kai … Gesicht_I+Helm_X:55:0.14:4.2` ansehen.
- **Kinder (Adnaya, `KIND` in `adnaya_koepfe.py`, `kind=` in `echtkopf.form`):** Einen Erwachsenenkopf nur zu verformen sieht unheimlich aus. Richtig ist: die großen Formen vom runden Kinderschädel (`koepfe.schaedel`), vom echten Kopf nur Lider, Nase, Lippen und Ohren. Regler: `lid` (Öffnung oben, unten in Grad), `eng` (Augenwinkel enger, rundes Auge), `augtief` (Auge tiefer, sonst Froschaugen), `nase`, `lippe`, `ruecken`, `ohr`. Bei Augen über 1.5 liegen die Lider sonst hinter der Kugel, das richtet `form` selbst. Dünner Wimpernstrich (`wimper` .44), dicker wirkt geschminkt, keine dunkle Lidfarbe, keine Ringe unter den Augen.
- **Kinn, Nase und Hals beim Kind (Kritik 02.01.2027: „fliehendes Kinn“, „Boxernase“):** `kinnball` setzt ein kleines rundes Kinn knapp hinter die Unterlippe, `spitze`, `mulde`, `fluegel` machen die runde Stupsnase mit Mulde zwischen den Augen. Der Kopf ist unten rund geschlossen, der Hals steckt als eigenes schmales Stück dahinter, nie in den Kopf auslaufen lassen. Brauen hell und zart. Immer `adkopf.py … kahl` von der Seite ansehen.
- Bauen Adnaya: `adnaya.py export`, `adnaya_teile.py export`, `packe adnaya`, `packe koepfe-adnaya`. Entwurf 0 („Alt“) behält absichtlich den alten Kopf. Ihr Haar wird in `kleidung.ts` nach Farbwert umgefärbt: Kräftiges Wangenrot darf nicht unter Helligkeit 0,54 fallen, sonst wird es mitgefärbt. Nach jeder Farbänderung im Gesicht alle acht Porträts ansehen.
- Der offene Mund (`mund` in `figur.ts`) gilt in Maßen des Modells: Mundmitte plus etwa 1 cm nach oben und vorn. Bei `mienen.mjs` auf „schrei“ achten, bei Sojina saß er bis 02.01.2027 am Hals.
- Falten unter den Augen machen alt, dort stark glätten. Wimpernstrich auf den Lidrand legen, er macht den Blick.
- Prüfen: alle Gesichter, Frisuren und Hüte mit `skinteile.mjs` (Höhe 0.24, Zoom 4.2), Mienen ganz nah mit `node werkzeuge/mienen.mjs <bild> [figur] [adresse]`. Danach `teilebilder.mjs` und `bildnis.mjs`.

## Anleitung im Spiel

- Jede Figur bekommt in `src/anleitung.ts` alle Angriffe und Kombos, auf Deutsch und Englisch.
- Nur Kombos aufnehmen, die wirklich treffen: mit `werkzeuge/kombos.vorlage.ts` suchen, Bereiche je Gegner angeben, `tests/anleitung.test.ts` prüft sie.

## Kampf und Bild

- Jede Figur hat einen Superangriff, der zu ihrem Stil passt: fünfter Eintrag in ihren Spezialangriffen, Bewegung `super` in Blender, eigener Klang. Auslösen mit Schild und Spezial.
- Greifen, Heben und Werfen richten sich nach der sichtbaren Größe (`bildHoehe ?? hoehe`), für alle Figuren gleich: Regeln in `src/regeln/heben.ts` (bis 70 % der eigenen Größe vor der Brust halten, sonst waagerecht über dem Kopf), Bücken und Hände in `src/bild/griff.ts`. Kleine packen Große unten an den Beinen, oben hält jeder an der Körpermitte.
  Zappeln: `zappelt` in `AUSSEHEN` (`figur.ts`) beschreibt mit Zahlen, wie sich eine Figur wehrt (Typ `Zappelart` in `griff.ts`), Tilda strampelt, Onno bäumt sich auf, Adnaya hat einen Trotzanfall, Beepbob rudert, Sojina windet sich. Jeder Druck zum Befreien macht es heftiger, kurz vor dem Losreißen steigert es sich von selbst, der Haltende wackelt mit. Nur Bild, keine Regel.
  Rufe: Jede Figur braucht drei kurze Schreckrufe und zwei lustige Laute beim Gepacktwerden, passend zu ihrem Wesen, siehe `handbuch/klang.md`.
  Würfe: Jede Figur hat vier eigene (`WURFBILDER` in `src/bild/wuerfe.ts`: Bahn, Kippen, Kreis und wann Hände oder Füße anliegen, alles in Größen des Werfenden, passt deshalb bei jedem Größenunterschied). Die Körperbewegung dazu steht in `blender/wuerfe.py`. Beides und `anlauf` in `angriffe.ts` laufen auf derselben Uhr, das prüft `tests/wuerfe.test.ts`. Die Regeln bestimmen nur Loslassen, Weite und Schaden. Adnayas Schrei und Beepbobs Schuss beim Wurf nach vorn kommen in `welt.ts` und `klang/geschehen.ts` dazu. Nach links prüfen mit `LINKS=1` vor `heben.mjs`.
  **Pflicht für jede neue Figur:** `bildHoehe` eintragen, wenn sie kleiner aussieht als ihre Trefferfläche, die üblichen Knochen für Arme, Beine, `huefte`, `bauch`, `brust`, `hals` haben und mit dem kleinsten und dem größten Crush in beide Richtungen prüfen: `node werkzeuge/heben.mjs <greifer> <gehaltene> [halten|wurf|zappeln|liegen]`. Dazu eine eigene, sofort erkennbare Art zu zappeln und eigene Wurfbewegungen für alle vier Richtungen, passend zu Größe und Wesen. Wesen ohne Arme oder Beine brauchen dort eine eigene Lösung.
- Jede Figur hat zwei Stampfer (in der Luft runter und Angriff oder Spezial): Feld `sturz` in `angriffe.ts`, Ablauf `fuehreSturz` in `spiel.ts`, Bewegungen `ltief` und `sturz`, Bild in `src/bild/stampfer.ts`, Tests in `tests/stampfer.test.ts`.
- Umdrehen geht mitten im Schlag (`drehe` in `spiel.ts`, Grenzen in `UMDREHEN`): Ausholen dreht mit, Ausklingen bricht ab. Vorgemerkte Schläge merken sich die Richtung vom Druck.
- Im Kampf erkennt man jede Figur am gemalten Ring am Boden in ihrer Spielerfarbe (in Teams Teamfarbe), der eigene ist größer mit hellem Kern. Die Figur selbst wird nicht eingefärbt. Vom Ring steigt Licht auf, zehn Arten
  (`ARTEN` in `src/bild/ringlicht.ts`, Namen in `src/ringe.ts`), für alle Crushes gleich hoch. Gewählt im Spielerprofil (`src/ringwahl.ts`, auch ohne Konto), online reist es als `ring` mit, der Rückblick merkt es sich, Computer haben immer die Lichtwand.
  Pfeil und Kreis zeigen kurz auf den eigenen Crush: am Anfang, beim Wiederkommen, im Gedränge. Neue Art: Eintrag in `ARTEN`, `RINGE` und `texte.ts`, Höchstzahl in `server/raum.js`, dann `node werkzeuge/ringbilder.mjs <adresse>` (Beispielbilder) und `node werkzeuge/ringe.mjs <adresse>` (Menü, online, Rechenzeit).
  Ring und Schatten werden nach Himmel (50) und Drehdeck (55) gezeichnet (`renderOrder` 56 bis 58), sonst übermalt sie jeder durchsichtige Boden. Neue Arena oder neue Fläche: `node werkzeuge/ringflaechen.mjs <adresse> [stufe] [breite] [hoehe] [arenen]` misst den Ring auf jeder Fläche. Fehler unter Wasser, hinter der Welle und auf glühendem Boden sind normal.
  Dazu kommen eine gemalte Farbspur bei Tempo (`REINFARBEN`)
  (`src/bild/farbspur.ts`) und einem ruhigeren Hintergrund (`uKampf`, `RUHIG` in `licht.ts`). Kein Umriss um die Figuren. Neue Arenen und eigene Hintergrund-Shader damit prüfen.
- Adnayas Schallwellen und ihren Mondritt zeichnet `src/bild/schall.ts`. Prüfen mit `node werkzeuge/adnaya.mjs`. Ihre Stimme ist echt: `klang/zuordnung.py` baut die Seite zum Zuordnen,
  `klang/stimme.py` die Datei fürs Spiel, `RUFE` in `geschehen.ts` den Anlass. Lautstärken aus der Zuordnung gelten unverändert. Prüfen mit `node werkzeuge/stimme.mjs`.
- Mienen, Blick zum Gegner, Ausholen und Nachschwingen legt `src/bild/ausdruck.ts` über jede Bewegung. Jede neue Figur braucht dafür die
  Knochen `braue`, `lid`, `mund` und einen Eintrag `mund` in `src/bild/figur.ts`. Prüfen mit `node werkzeuge/bewegung.mjs`.

## Hauptbildschirm, Sammlung und Aufnahmen

- Der Hauptbildschirm zeigt die eigene Figur, drehbar mit dem Finger. Beim Umziehen bleibt sie genau so stehen. Sammlung in `src/sammlung.ts`, acht Designs je Figur
  in `src/farben.ts` und `src/bild/kleidung.ts`. Online reist das Design als `kleid` mit. Neue Figur: Bilder mit `node werkzeuge/bildnis.mjs` machen, prüfen mit `node werkzeuge/sammlung.mjs`.
- Jedes Konto hat ein Spielerbild (Figur und Design, `setzeBild` in `server/liste.js`). Wo es um den Spieler geht (Rangliste „Alle“, Freunde, Clan), steht `kopfbild` aus `src/bildnisse.ts`, in Lobby und Kampf die gespielte Figur.
- Dreht sich eine Figur ganz um sich selbst, gehört derselbe Winkel in `kreis` der Haltung, sonst verknoten sich die Beine. Prüfen mit `node werkzeuge/sieg.mjs <adresse> <figur>`.
- Aufnahmen (Videos, Ton) liegen in `aufnahmen/`, nur lokal und nie im Repository. `klang/schnipsel.py` schneidet die Stimmen heraus und baut eine Seite
  zum Aussortieren und Zuordnen. Diese Seite enthält die Aufnahmen und wird nur direkt verschickt, nie online gestellt.

## Gang und Übergänge

- Gemeinsame Bausteine in `blender/tilda_bewegung.py`: `beine` (Fußbahnen), `takt` (Kurve je Schritt), `ausklang` und Schlüssel `mit` (fertige Haltungen mischen), `geradeaus` (Füße zeigen trotz Hüftdrehung nach vorn).
- Bei t = 0 setzt der linke Fuß vorn auf: `dreh` z negativ, `brust` z positiv. Die Hüfte steht über dem Standbein und ist dort hoch.
- `weg` in `beine` muss zu `geht` und `rennt` in `src/bild/figur.ts` passen, sonst rutschen die Füße.
- Eigene `setze` einer Figur braucht `@B.mischbar`, sonst wirkt `mit` nicht.
- Übergänge im Spiel macht `src/bild/traegheit.ts`: Die neue Bewegung startet mit Lage und Schwung der alten.
- Wesen je Figur: Tilda federt, Onno entschlossen, Adnaya tapst, Beepbob stapft schwer, Sojina edel.

## Handgelenke und Waffenhaltung

- `blender/handgelenk.py` läuft beim Export von selbst über jede Bewegung jeder Figur. Neue Figuren hängen es genauso ein wie `sojina_spiel.py` (`handgelenk.richte` nach dem Setzen aller Einzelbilder).
- Regel: Das Handgelenk ist fast gerade. Die Waffe liegt quer in der Faust oder schräg darin, Unterarm und Klinge bilden etwa 10 bis 115 Grad. Drehen kann nur der Unterarm. Passt es nicht, schwenkt zuerst der Ellbogen.
- Schulter und Hand bleiben dabei am Ort, Trefferzeiten und Reichweite ändern sich nicht.
- Danach messen: `node werkzeuge/handgelenk.mjs`. Einzelne Bilder knapp über der Grenze sind im Schwung in Ordnung, Grundhaltung und Gang nicht.

**Was man sieht, trifft auch:** Die Trefferfläche (`kasten`) jedes Waffenschlags reicht bis zur sichtbaren Spitze. Messen mit `node werkzeuge/klinge.mjs <figur>`, nach jedem neuen Angriff und jeder geänderten Bewegung. Beepbobs Superangriff Bild für Bild zeigt `node werkzeuge/strahl.mjs`.
- **Trefferfläche:** `hoehe` und `trefferHalb` in `werte.ts` gelten nur fürs Getroffenwerden, `halbeBreite` für Kanten, `bildHoehe` für Kamera und Trefferblitz. Kein Crush unter 1800 hoch und 330 halb breit, auch wenn er kleiner aussieht (Adnaya): Klein sein darf nicht schützen. Test in `tests/adnaya.test.ts`.
- **Waffen reagieren auf das Gespielte:** `src/bild/waffenglut.ts` für alle Crushes. `Hitze` steigt je Einsatz um ein Fünftel, fällt nach 0,85 s Pause, der Super heizt durchgehend. Onno, Sojina und Tilda zählen Treffer (Onno auch den Lichtstoß), Adnaya jeden Schrei, Beepbob jeden Hieb mit der Klinge. `WAFFEN` nennt den Knochen, `WAFFE` 1 bis 5 in `material.ts` malt den Stoff (Laterne, Knoten, Hammer, Backen, Laserklinge) im Raum dieses Knochens, deshalb gehen andere Skins von selbst. Beepbobs Rohr nutzt dieselbe `Hitze` in `exo.ts` und `uGlut`. Nur Anzeige, keine Regel. Neue Figur: Eintrag in `WAFFEN`, Zweig in `material.ts`, Teilchen in `schritt`. Prüfen: `node werkzeuge/waffenglut.mjs [figur] [Skincode, z. B. Schwert_G]` und `node werkzeuge/heissesrohr.mjs`. Sojinas Runen summen dazu (`begleite` in `src/klang/geschehen.ts`, Klänge `runensummen` und `klingensang`), Höhe und Lautstärke folgen dem sichtbaren Wert aus `welt.waffenglut`.

## Rolle über Kanten

`rolltHinab` in `src/regeln/spiel.ts` rechnet den Fall voraus: Fängt ihn darunter eine Fläche auf, rollt er hinaus. Fährt dort nur zeitweise eine bewegliche vorbei (`bahnen`), rollt er auch hinaus, wenn sie gerade weg ist, den Moment muss man abpassen (Wunsch des Nutzers, 31.12.2026). Auch über Wasser. Nur wo nie etwas kommt, hält er an der Kante. Geistermauern und der geparkte Jäger zählen nur, solange sie da sind. Der Computer rollt über ungewisse Kanten nicht (`kanteUngewiss`). Neue Flächen brauchen nichts Eigenes, `tests/rolle.test.ts` prüft alle Arenen. Nach `fallFrei` Schritten im Fallen lenkt und springt man wieder, bei allen Figuren. Wer nur weiter nach außen hält, bleibt bis `fallLaenger` gerollt, sonst segelt er am Boden vorbei. Werte in `AUSWEICHEN`.
