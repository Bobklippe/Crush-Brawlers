# Arenen

- Jede Figur hat eine Heimat-Arena: Tilda den Dachgarten, Onno (ihr Opa) den Leuchtturm, Adnaya den Traummond, Beepbob das Trägerschiff, Sojina die Burgruine. Jede Arena hat eine eigene Gefahr, die sich ankündigt.
- Neue Arena: erst eine grobe, spielbare Fassung zeigen und absegnen lassen, dann ausarbeiten. Fertig sieht sie mindestens so gut aus wie der Dachgarten
  (Hintergrund, Himmel, Wetter, Tiere) und hat eigene Musik.
- Bewegte Flächen, Drehscheibe und Flut rechnet `src/regeln/leuchtturm.ts` (`stelle` liefert die Arena für diesen Schritt), das Bild macht
  `src/bild/leuchtturm.ts` (Nacht, drei Scheibenteile), die Modelle `blender/leuchtturm.py`, den Himmel `src/bild/nachthimmel.ts`, das Licht je Arena `stimmeEin` in `licht.ts`,
  die Musik `klang/musik_leuchtturm.py`. Im Speicher liegt immer nur die Kampfmusik einer Arena. Auswahl in Kampfwahl und Lobby, `server/raum.js` muss den Namen kennen. Prüfen mit `node werkzeuge/leuchtturm.mjs`.

- Adnayas Traummond (Kinderzimmer auf dem Mond): Bauklötze, Schwerelosigkeit, fliegende Brocken und Absturz rechnet `src/regeln/traummond.ts`, das Bild `src/bild/traummond.ts`,
  die Modelle `blender/traummond.py` (`gelaende` dort und in `spielzeug.ts` müssen gleich bleiben), den Himmel `mondhimmel.ts`, die Musik `klang/musik_traummond.py`. Prüfen mit `node werkzeuge/traummond.mjs`.
  Vier Flächen, dazwischen drei Krater ohne Boden (`SCHLUND` in `spielzeug.ts` muss zu den Lücken in `arena.ts` passen). Mehr als zwei starten bei `mondplatz`.
  Hügel stehen als `profil` an der Plattform, Höhe immer mit `hoeheBei` aus `arena.ts` abfragen. `uGrau` schaltet die violetten Schatten ab und rechnet kleine Krater.
- Beepbobs Trägerschiff (Flugdeck im Erdorbit, ausgearbeitet, nur Raumschiffe, keine Flugzeuge und keine Propeller): Ablauf der Gefahren (`ABLAUF`: Schiff landet und startet, Sonne brennt außerhalb der Schatten, Deck kippt) und Aufzüge rechnet `src/regeln/traeger.ts`,
  das Bild `src/bild/traeger.ts` (Modelle aus `blender/traeger.py`, danach `node werkzeuge/traeger.mjs packe`; Schatten nach derselben Formel wie `imSchatten`), den Himmel `erdhimmel.ts` mit echter Erdkarte aus `blender/erde.py`. Jäger fegen beim Landen und Starten quer übers Deck. Eigene Klänge sind tief und kurz (kein Rauschen, nichts Hohes), die Musik macht `klang/musik_traeger.py`. Prüfen mit `node werkzeuge/traeger.mjs`.
- Sojinas Burgruine (Märchenwald, Tag und Nacht, ausgearbeitet): Tageslauf, Geistermauern (`Teil`: stehen nur nachts, zerfallen am Morgen), Mondschein, Spiegelgeist und wechselnder Spuk (Geisterhände, Besessenheit, Giftnebel, Glocke; `Spuk`) rechnet `src/regeln/burg.ts`,
  das Bild `src/bild/burgruine.ts`, Himmel und Tageslicht `burghimmel.ts`, die Modelle `blender/burgruine.py` und `burgwesen.py` (Märchenwesen im Hintergrund), danach `node werkzeuge/traeger.mjs packe burgruine` bzw. `burgwesen`. Musik `klang/musik_burgruine.py`. Prüfen mit `node werkzeuge/burgruine.mjs`.
  Feuerdrache und Riesenadler am Himmel: Modell `blender/drache.py`, Flug, Szenen und Feuer `src/bild/drache.ts` (Bahnen in Bildanteilen und Tiefe, gemischt aus einem Beutel). Er fliegt nie durch Mauern: `node werkzeuge/drache.mjs <adresse> hoch stoss` prüft jeden Weg.
  Am Tag greift der Drache an: Schatten und Krallenspuren warnen, dann packt er jemanden, trägt ihn hoch und lässt ihn fallen. Schnelles Schlagen befreit (Balken `befreit`), höhere Stufen heißt öfter. Regeln `src/regeln/greifer.ts` und `drachenflug` in `spiel.ts`, Bild `greife` in `drache.ts`, Prüfen mit `node werkzeuge/greifer.mjs`, Tests `tests/greifer.test.ts`.
- Länge und Abstand aller Gefahren hängen an der Schwierigkeit (`GEFAHR` in `src/regeln/gefahr.ts`, `haerte` im Zustand): schwerer heißt länger und öfter, aber auch auf „Sehr leicht“ bleiben sie ein tragender Teil. Üben, zu zweit und online gilt Mittel. Neue Gefahr: immer über `lang` und `ruhe`, `tests/gefahr.test.ts` prüft den Anteil.
- Über der höchsten festen Fläche hat jede Arena bewegte obere Etagen: Orte und Fahrpläne in `src/regeln/etage.ts` (`orte`, `stelle` hängt sie an), Bild `src/bild/etage.ts`, Modelle `blender/etagen.py`. Sie kommen auch aus der Tiefe, tragen nur vorn (`z` gleich 0) und blinken, bevor sie verschwinden.
  Neue Arena: gleich dort eintragen. Prüfen mit `node werkzeuge/etagen.mjs`. Kombo-Tests laufen mit `flach: true` ohne sie.
- Arenen werden schon im Menü geladen und vorbereitet (`bereite` und `probiere` in `welt.ts`, `probe` in `nachbearbeitung.ts`), sonst stockt der Kampfstart. Neue Arena dort eintragen.
- **Feste Regel vor jeder neuen Arena:** Zu jedem Hauptelement und jedem Schlagwort der Beschreibung (Bauten, Natur, Wesen, Epoche, Stimmung) von selbst gründlich im Internet recherchieren, bevor gebaut wird: echte Fotos, Gemälde,
  Berichte über Leveldesign und Licht. Dabei klären, wie man die gewünschte Stimmung erzeugt (Spannung, Fröhlichkeit, Grusel). Das gilt für den Vordergrund genauso wie für die Bilder im Hintergrund, die auch belebt sein sollen. Erkenntnisse kurz in die Notizen schreiben.
- Vor jeder neuen Arena oder Figur zuerst echte Fotos und Vorbilder im Internet ansehen und die eigenen Bilder daran messen. Boden und Himmel müssen sich klar unterscheiden, nie alles in einer Farbe.
- Nach jeder sichtbaren Änderung an einer Arena ihr Auswahlbild neu machen: `node werkzeuge/arenabild.mjs <adresse> [arena]`.

## Wetter und Effekte

- Große Effekte mit `node werkzeuge/knall.mjs` Bild für Bild ansehen. Feuer lodert hinter den Kämpfern, damit man sie immer erkennt.
- Sturmböen: Regeln in `src/regeln/spiel.ts` (`WIND` in `werte.ts`), Bild mit `node werkzeuge/wind.mjs` prüfen. Der Boden wird dabei nass (`uNass`).
- Blitze im Sturm (`BLITZ`) und Superleiste (`SUPER`) stehen in `werte.ts`, ihre Bilder in `src/bild/gewalten.ts`. Prüfen mit `node werkzeuge/gewalten.mjs` und `super.mjs`.
