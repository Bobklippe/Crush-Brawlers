# Crush Brawlers – Regeln für die Arbeit an diesem Projekt

Eigenes Plattform-Kampfspiel im Browser für Handy und PC. Was gebaut wird und in welcher
Reihenfolge, steht in `BAUPLAN.md` (nur lokal vorhanden). Immer nur den beauftragten Schritt umsetzen.
Kommentare und Commits sind deutsch. Texte im Spiel gibt es immer auf Deutsch und Englisch, die Sprache wählt man
nur in den Einstellungen, Englisch ist voreingestellt.

## Zuerst recherchieren – gilt für alles

Vor jeder neuen Sache und jeder Verbesserung zuerst von selbst gründlich im Internet nachsehen, ohne dass es jemand sagen muss. Das gilt für Arenen, Figuren, Angriffe, Steuerung, Menüs,
Gestaltung, Stimmung, Klang, Balance, Online und Technik. Das Rad nicht neu erfinden, sondern von dem lernen, was es schon gibt.

1. **Schlagworte sammeln:** Aus dem, was die drei erzählen, alle Schlagworte, Ziele und gewünschten Stimmungen herausschreiben.
2. **Nachsehen:** Zu jedem Schlagwort suchen: Wie machen es Profis und große Studios? Wie erreicht man genau diese Wirkung oder diesen Zweck? Dazu echte Bilder, Berichte von Entwicklern, bewährte Lösungen und typische Fehler.
3. **Weiterspinnen:** Erst danach eigene Ideen ergänzen, die gut dazu passen.
4. **Festhalten und anwenden:** Die wichtigsten Erkenntnisse kurz in die Notizen schreiben, danach bauen und das Ergebnis daran messen.

Gelernt werden Methoden und Prinzipien. Figuren, Namen, Musik und Bilder anderer Spiele werden nicht übernommen. Umfang an die Aufgabe anpassen: Bei einem kleinen Fehler reicht ein kurzer Blick.

## Übersichtstabellen immer pflegen

In den Notizen stehen zwei Tabellen: Komplexität der Arenen (Punkte, Reihenfolge für die spätere Kampagne) und Übersicht der Figuren (Nahkampf bis Fernkampf, Rolle, Stärke, Schwäche).
Jede neue Arena oder Figur und jede Überarbeitung wird dort sofort bewertet und mit den anderen verglichen. Beim Überarbeiten behält jede Arena ihr Komplexitätsniveau.

## Look – das Wichtigste

- Das Spiel soll umwerfend aussehen: stilisierte 3D-Welt wie ein lebendiges Gemälde, klare übertriebene
  Formen, satte Farben, dramatisches Licht. Kein grauer Prototyp, kein Fotorealismus.
- „Ganz ordentlich“ reicht nicht. Maßstab: Würde man dieses Bild auf die Verpackung drucken?
- Bei jedem Schritt Bilder aus dem **laufenden Spiel** machen, ehrlich beurteilen und die drei schwächsten
  Stellen verbessern. Mindestens dreimal, bevor etwas gezeigt wird.
- Erkennbar geht vor: Man sieht immer, wo die Figuren stehen.
- Flüssig auf dem Handy (60 Bilder/s). Wird es eng, sinkt zuerst die Bildqualität, nie das Spieltempo.
  Vier Qualitätsstufen mit Automatik (`src/bild/qualitaet.ts`): Sie senkt schnell und hebt langsam, eine höhere Stufe kommt nur zwischen zwei Kämpfen. Auch die kleinste hat Stimmung. Kamerarucken und Blitze sind verringerbar.
- Erster Start höchstens 10 MB.

## Repository

- `https://github.com/Bobklippe/Crush-Brawlers`, öffentlich. Hauptzweig `main`, jeder Push geht online.
- GitHub Pages liefert den Ordner `docs/` von `main` aus. Vor jedem Push `npm run fertig` ausführen und
  `docs/` mit committen, sonst bleibt online die alte Fassung.
- Selbstständig committen und pushen, aber nur Stände, die starten und deren Tests durchlaufen.
- Kein Force-Push und keine geänderte Historie ohne Rückfrage.
- Kein echter Name und keine private E-Mail-Adresse, weder in Dateien noch in Commits. Autor ist
  `Bobklippe` mit der noreply-Adresse von GitHub (im Repository eingestellt).
- `BAUPLAN.md` und PDFs stehen in `.gitignore` und werden nie hochgeladen.
- Keine Passwörter oder Zugangsschlüssel im Code. All das vor jedem Push selbst prüfen.

## Modelle mit Blender

- Figuren, Gegenstände und Arenateile entstehen in Blender, nicht nur aus einfachen Formen im Code.
- Blender läuft im Hintergrund als Python-Paket `bpy` in `.werkzeuge/` und kommt nicht ins Repository.
  Die Skripte in `blender/` gehören hinein, damit sich jedes Modell neu erzeugen lässt.
- Figuren haben ein Skelett und eigene Bewegungen: Stehen, Gehen, Rennen, Springen, Fallen, Landen.
- Alles Weiche bewegt sich physikalisch mit: Haare, Zöpfe, Tücher, Mäntel, Bänder. Es hängt im Stehen, weht beim
  Laufen, schaukelt beim Drehen und steht beim Fallen nach oben. Dafür in Blender Knochenketten anlegen, in
  `src/bild/weich.ts` unter `WEICH` beschreiben und mit `node werkzeuge/weich.mjs` prüfen. Gilt für jede neue Figur.
  „Physikalisch korrekt“ heißt immer alles: hängen, wehen, Fliehkraft beim Drehen, von Explosionen weggeblasen werden.
  Schweres an einer Kette (Onnos Laterne) rechnet `src/bild/kette.ts`.
- Neue Figur: erst die Grundform bauen und spielbar machen. Danach ohne Nachfrage vier Köpfe A bis D (Gesicht, Haare,
  Bart: richtige Nase, feine Strähnen, keine Knetwürste, ausgearbeitet wie die jetzige Tilda) in die Dia-Show stellen und wählen oder mischen lassen.
- Beepbob (Arbeitsname war „Papa Kai“, im Code heißt er noch `kai`) ist spielbar: Modell und Bewegungen baut `blender/beepbob.py` aus den gewählten Teilen (`papakai_teile.py`, `papakai_ausruestung.py`; `papakai.py` nur für die Dia-Show).
  Flügel, Düsen, Mündung und Klinge macht `src/bild/exo.ts`, Schüsse und Dauerstrahl `plasma.ts`. Der Dauerstrahl (`STRAHL` in `werte.ts`) feuert nur, solange Spezial gehalten wird, sein Rückstoß schiebt auch über Kanten. Look: dunkles Metall (`METALL` in `material.ts`), nur wenige Stellen leuchten türkis, Flügel nur im Flug. Schüsse kommen genau aus dem Lauf.
  Fliegen: nach dem Luftsprung Springen halten (`flug` in `werte.ts`, `flugWeg` und `fliegt` im Zustand), die Energie steht als türkise Linie über dem Schadensbalken. Prüfen mit `node werkzeuge/beepbob.mjs <adresse> [arena]`.
- Sojina (keltische Kriegerprinzessin, fünfte Figur) ist spielbar. Das Spielmodell baut `blender/sojina_spiel.py` aus der gewählten Mischung H (`sojina_teile.py`; `SPAR` und `VORN` machen die Haare fürs Spiel leichter und das Gesicht frei), `blender/sojina.py` ist nur für die Dia-Show.
  Konterhaltung (`kontert` in `angriffe.ts`, `wartet` im Zustand, Abwehr in `schleudere`), Geisterritter als Super (`ritte` in `geschosse.ts`, `RITTER` in `werte.ts`), ihr Bild samt Splittern macht `src/bild/ritter.ts`, Ritter und König stehen in `blender/dinge.py`. Prüfen mit `node werkzeuge/sojina.mjs <adresse> [arena] [Namen]`.
- Export als GLB nach `public/modelle/`, höchstens etwa 15.000 Dreiecke pro Figur.
- Jedes Modell von vorn, von der Seite und schräg rendern (`pruefbilder/`, nicht im Repository), ehrlich
  beurteilen, mindestens dreimal nachbessern und danach im laufenden Spiel prüfen.
- Nur eigene Entwürfe, keine Figuren, Namen, Musik oder Arenen aus anderen Spielen.

## Klang und Effekte

- Geräusche und Musik entstehen aus Skripten in `klang/` (mit dem Python von Blender: erst `hole.py`, dann `effekte.py`, `musik.py`) und landen
  in `public/klang/`. `src/klang/marken.ts` schreibt das Skript selbst.
- Nur eigene Kompositionen. Aufnahmen von Instrumenten und Geräuschen nur mit CC0-Lizenz, jede Quelle steht in `klang/QUELLEN.md`.
- Kampfmusik besteht aus fünf gleich langen Spuren, die `src/klang/ton.ts` je nach vollstem Balken einblendet. Beim Rauswurf spielt nur das
  Schlagzeug weiter, darüber die Belohnungsmelodie. Jede neue Arena bekommt ihr eigenes Stück nach demselben Aufbau.
- `src/klang/geschehen.ts` ordnet jedem Ereignis der Regeln einen Klang zu. Neue Figur, neuer Angriff: Klang mitdenken. Leichte Treffer
  kurz und hell, schwere dumpf und lang, auch auf Handylautsprechern hörbar. Prüfen mit `node werkzeuge/klang.mjs`. Verpasste Musikwechsel holt `halteNach` in `ton.ts` nach.
- Große Effekte mit `node werkzeuge/knall.mjs` Bild für Bild ansehen. Feuer lodert hinter den Kämpfern, damit man sie immer erkennt.

- Sturmböen: Regeln in `src/regeln/spiel.ts` (`WIND` in `werte.ts`), Bild mit `node werkzeuge/wind.mjs` prüfen. Der Boden wird dabei nass (`uNass`).
- Blitze im Sturm (`BLITZ`) und Superleiste (`SUPER`) stehen in `werte.ts`, ihre Bilder in `src/bild/gewalten.ts`. Prüfen mit `node werkzeuge/gewalten.mjs` und `super.mjs`.
- Jede Figur hat einen Superangriff, der zu ihrem Stil passt: fünfter Eintrag in ihren Spezialangriffen, Bewegung `super` in Blender, eigener Klang. Auslösen mit Schild und Spezial.
- Jede Figur hat zwei Stampfer (in der Luft runter und Angriff oder Spezial): Feld `sturz` in `angriffe.ts`, Ablauf `fuehreSturz` in `spiel.ts`, Bewegungen `ltief` und `sturz`, Bild in `src/bild/stampfer.ts`, Tests in `tests/stampfer.test.ts`.
- Umdrehen geht mitten im Schlag (`drehe` in `spiel.ts`, Grenzen in `UMDREHEN`): Ausholen dreht mit, Ausklingen bricht ab. Vorgemerkte Schläge merken sich die Richtung vom Druck.
- Im Kampf erkennt man jede Figur an weichem Licht von hinten in ihrer Spielerfarbe (`uSpieler` in `material.ts`, `REINFARBEN`), einer gemalten Farbspur bei Tempo
  (`src/bild/farbspur.ts`) und einem ruhigeren Hintergrund (`uKampf`, `RUHIG` in `licht.ts`). Kein Umriss um die Figuren. Neue Arenen und eigene Hintergrund-Shader damit prüfen.
- Adnayas Schallwellen und ihren Mondritt zeichnet `src/bild/schall.ts`. Prüfen mit `node werkzeuge/adnaya.mjs`. Ihre Stimme ist echt: `klang/zuordnung.py` baut die Seite zum Zuordnen,
  `klang/stimme.py` die Datei fürs Spiel, `RUFE` in `geschehen.ts` den Anlass. Lautstärken aus der Zuordnung gelten unverändert. Prüfen mit `node werkzeuge/stimme.mjs`.
- Balance: Beim Einbau neuer Figuren und Arenen nur grob prüfen (kurze Duelle und ein kurzer Gruppenlauf, grobe Ausreißer und hängende Computer beheben). Die genaue Messung erst auf Ansage, gern über Nacht: jede Figur gegen alle anderen auf allen Stufen, Ziel 40 bis 60 % Siege, dazu alle Modi: alle gegen alle mit 2 bis 6, 2 gegen 2, 3 gegen 3, 2 gegen 2 gegen 2 (`werkzeuge/modi.vorlage.ts`). Mehr als 6 spielen nie zugleich. Ab der dritten Figur lädt das Modell erst nach dem Titelbild (`ladeNach` in `welt.ts`).
- Mienen, Blick zum Gegner, Ausholen und Nachschwingen legt `src/bild/ausdruck.ts` über jede Bewegung. Jede neue Figur braucht dafür die
  Knochen `braue`, `lid`, `mund` und einen Eintrag `mund` in `src/bild/figur.ts`. Prüfen mit `node werkzeuge/bewegung.mjs`.

## Arenen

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

## Touch

- Der Stick hat einen festen Platz (Regler `stickWeit` und `stickHoch`) und wandert nie mit, sonst fehlt am Bildrand der Weg nach außen. Auf der ganzen Bildhälfte zählt die Richtung von seiner Mitte aus.
- Ein Daumen darf zwei Tasten zugleich drücken: `deckt` in `src/eingabe/daumen.ts`, Tests in `tests/daumen.test.ts`. Springen und Schlagen im selben Schritt heißt: erst springen, dann in der Luft schlagen (`erstSpringen` in `spiel.ts`).

## Anleitung im Spiel

- Jede Figur bekommt in `src/anleitung.ts` alle Angriffe und Kombos, auf Deutsch und Englisch.
- Nur Kombos aufnehmen, die wirklich treffen: mit `werkzeuge/kombos.vorlage.ts` suchen, Bereiche je Gegner angeben, `tests/anleitung.test.ts` prüft sie.

## Online

- `src/netz/gleichlauf.ts` rechnet zwei bis sechs Geräte im Gleichlauf: nur Eingaben gehen hin und her, Falschgeratenes wird neu
  gerechnet. Jeder neue Wert im Spielzustand gehört in `kopiere` und `pruefsumme`, sonst laufen die Geräte auseinander.
- `server/` läuft bei Cloudflare: `raum.js` ist die Lobby und bestimmt alles darin (Anführer, Regeln, Start), `liste.js` führt Konten,
  Rangliste, Freunde und Einladungen, `push.js` schickt Meldungen. Öffentlich ist nur der Spielername. E-Mail und Passwort
  verlassen das Gerät nie, der Server kennt nur daraus berechnete Prüfwerte.
- Für die Rangliste zählt jeder Online-Kampf mit mindestens zwei Konten gegeneinander, egal wie viele mitspielen und mit welchen Regeln. Jedes Gerät
  meldet die Plätze (`plaetze` in `spiel.ts`), es gilt die Mehrheit. Gerechnet wird in `server/wertung.js`.
- Namen dürfen Sonderzeichen enthalten und stehen immer in einer Zeile, das Kürzel darüber: immer mit `schreibeName` und `einsetzen` aus `src/namen.ts` anzeigen, nie als HTML.
  Umbenennen geht in der Testphase jederzeit (`NAMENSPERRE` in `liste.js`, später 30 Tage, der Clan HenSoKai bleibt frei). Namen, Clans und jeder Chat laufen durch `server/filter.js` (Beleidigungen, Hass, rechtsextreme Parolen). Neue Wörter dort eintragen.
- Lokal: in `server/` `npm install`, dann `npm run lokal`. Die Adresse steht in `src/netz/adresse.ts`. Server und Seite zusammen online stellen.
- Zugangsdaten und Kontonummer kommen nie ins Repository. Der geheime Push-Schlüssel `PUSH_GEHEIM` liegt in `server/.dev.vars`
  (nur lokal) und bei Cloudflare (`wrangler secret`). Der öffentliche steht in `server/push.js` und `src/netz/adresse.ts`.
- Prüfen: `tests/netz.test.ts`, `node werkzeuge/online.mjs <adresse> direkt|server|schlecht`, `lobby.mjs`, `clan.mjs`, `rangliste.mjs` und `meldung.mjs`.
  Testkonten danach löschen.

## Firma

- HenSoKai Studio. Logo, Logofilm und Quellen liegen in `marke/`, der Vorspann in `src/vorspann.ts`.

## Technik

- TypeScript (streng), Three.js, Vite, Vitest. Keine Spiel-Engine, keine Physik-Engine.
- `src/regeln/` rechnet mit ganzen Zahlen in 60 festen Schritten pro Sekunde und kennt weder Bild noch
  Browser. Kein `Math.random`, `Math.sin`, `Date` oder Kommazahlen dort. Zufall nur aus dem Spielzustand.
- `src/bild/` zeigt nur an, was die Regeln ausrechnen, und glättet zwischen zwei Schritten.
- Werte stehen in `src/regeln/werte.ts`, Texte in `src/texte.ts`.
- Node liegt portabel in `.werkzeuge/node`, falls es nicht installiert ist.

## Hauptbildschirm, Sammlung und Aufnahmen

- Der Hauptbildschirm zeigt die eigene Figur, drehbar mit dem Finger. Beim Umziehen bleibt sie genau so stehen. Sammlung in `src/sammlung.ts`, acht Designs je Figur
  in `src/farben.ts` und `src/bild/kleidung.ts`. Online reist das Design als `kleid` mit. Neue Figur: Bilder mit `node werkzeuge/bildnis.mjs` machen, prüfen mit `node werkzeuge/sammlung.mjs`.
- Jedes Konto hat ein Spielerbild (Figur und Design, `setzeBild` in `server/liste.js`). Wo es um den Spieler geht (Rangliste „Alle“, Freunde, Clan), steht `kopfbild` aus `src/bildnisse.ts`, in Lobby und Kampf die gespielte Figur.
- Dreht sich eine Figur ganz um sich selbst, gehört derselbe Winkel in `kreis` der Haltung, sonst verknoten sich die Beine. Prüfen mit `node werkzeuge/sieg.mjs <adresse> <figur>`.
- Aufnahmen (Videos, Ton) liegen in `aufnahmen/`, nur lokal und nie im Repository. `klang/schnipsel.py` schneidet die Stimmen heraus und baut eine Seite
  zum Aussortieren und Zuordnen. Diese Seite enthält die Aufnahmen und wird nur direkt verschickt, nie online gestellt.
