# Newsletter fürs Team

Hier sammelt sich laufend, was neu ist. Daraus entsteht auf Ansage eine bebilderte PDF für die Entwickler, zum Verschicken und zum Öffnen im Spiel (eigenes Feld „Newsletter“ im Clan-Fenster).

## Regeln

- **Sofort mitschreiben:** Jede sichtbare Änderung kommt im selben Arbeitsschritt unten unter „Nächste Ausgabe“ dazu, fertig formuliert. Wird dasselbe noch einmal geändert, den alten Eintrag ersetzen. Nur was online ist oder mit diesem Schritt online geht.
- **Feste Kategorien, immer in dieser Reihenfolge, leere fallen weg:** Das Wichtigste in Kürze · Neue Crushes · Angriffe und Fähigkeiten · Arenen · Musik und Klang · Skins und Aussehen · Menüs, Lobby und Online · Werkzeuge fürs Team · Behobene Fehler · Neue Ideen · Bitte testen. Passt etwas nirgends, erst hier und in `werkzeuge/neuigkeiten.mjs` eine Kategorie ergänzen.
- **Alles Bedienbare bekommt „So geht’s“:** neue Fähigkeit (welche Tasten, wie man zielt, wann man sie nimmt), neue Kombo (Tastenfolge der Reihe nach, wo sie klappt), neuer Crush (alle Angriffe, Stärke, Schwäche), neues Werkzeug (Weg dorthin, Schritte, wer es darf). Die Tasten aus `src/texte.ts` und `src/anleitung.ts` nehmen, nicht aus dem Kopf.
- **Stil:** kurz, einfach, du oder ihr, auch für Leute verständlich, die nichts programmieren. Keine Technik, keine echten Namen (diese Datei ist öffentlich).
- **Bilder:** deutsch, aus dem laufenden Spiel, zugeschnitten auf das Wesentliche, nach `.werkzeuge/neuigkeiten/`. Nicht jeder Punkt braucht eines.

## Form eines Eintrags

`### Titel | bild.jpg` (Bild freiwillig), darunter Text. Zeilen mit `1.` werden zu „So geht’s“, Zeilen mit `-` zur Liste.

## Verschicken

1. `node werkzeuge/neuigkeiten.mjs` baut `.werkzeuge/neuigkeiten/Newsletter-<Datum>.pdf` und Seitenbilder zum Prüfen.
2. In `.werkzeuge/arbeit_punkte.txt` eine Zeile mit der Art `news`, der PDF im achten Feld und `fest` im neunten, dann `node werkzeuge/arbeit.mjs datei …` (siehe `handbuch/werkzeuge.md`). PDFs kommen nie ins Repository, sie liegen auf dem Team-Server.
3. `node werkzeuge/neuigkeiten.mjs leeren` fängt eine neue Ausgabe an. Alte Ausgaben stehen in der Git-Historie.

# Nächste Ausgabe

## Angriffe und Fähigkeiten

### Sojina ruft die Königswache | koenigswache.jpg

Der Konter auf der Spezialtaste ist weg, er klappte fast nie. Jetzt springt ein Geisterritter neben Sojina hervor, stößt mit der Lanze zu und verschwindet wieder. Man muss nichts mehr vorhersehen.

1. Spezialtaste drücken, ohne Richtung. Am Computer ist das K.
2. Halten schickt den Ritter weiter, und er trifft etwas härter.
3. Er stößt durch alle hindurch, die im Weg stehen, aber jeden nur einmal.

Er reicht nur ein Stück weiter als ihr Schwert, gehalten noch einen Schritt mehr. Wer weit weg steht, ist sicher. Wer Sojina trifft, bevor der Ritter losläuft, verhindert ihn. Ein Schild hält ihn auf, und ein Schlag zur rechten Zeit löst ihn auf.

### Alle fünf Crushes sind jetzt etwa gleich stark

Der PC hat viele tausend Kämpfe gespielt, mit Spielern, die wie Menschen reagieren und Fehler machen. Vorher gewann Beepbob viel zu oft und Adnaya viel zu selten. Jetzt liegen alle nah beieinander, im Duell und in Gruppen.

- **Beepbob:** Seitenangriff, Schlag nach oben, drei Luftangriffe und Super machen weniger Schaden. Zwei schnelle Schläge brauchen etwas länger. Seine Reichweite bleibt.
- **Onno:** Seitenangriff schwächer und langsamer. Angriff nach unten, Stampfer mit Spezial und Super etwas schwächer.
- **Adnaya:** Sieben Angriffe machen mehr Schaden, vor allem der Luftangriff nach unten.
- **Tilda:** Laufangriff und Luftangriff nach unten sind stärker.
- **Sojina:** Schlag nach oben in der Luft und der letzte Geisterritter sind etwas schwächer.

## Musik und Klang

### Tilda klingt jetzt so, wie ihr es ausgesucht habt

Alle 21 Bewegungen, für die ihr im Klang-Editor Klänge gewählt habt, sind im Spiel: Schläge, Hammer, Tritte, Stampfer, Würfe, Dachziegel, Schlittern und Seilhaken. Schnitt, Lautstärke und Tonhöhe sind genau eure.

1. Einmal drücken: Ihr hört Klang 1.
2. Schnell noch einmal drücken: Ihr hört Klang 2, danach geht es im Wechsel weiter.
3. Nach einer kurzen Pause beginnt es wieder mit Klang 1.

Beim Wurf nach vorn, nach oben und zu Boden habt ihr für Klang 2 „wie bisher“ gewählt, dort bleibt der alte Klang. Den zweiten schnellen Schlag gibt es im Klang-Editor nicht einzeln, er nimmt deshalb die Klänge vom schnellen Schlag.

### Zwei Klänge wechseln sich ab

Hat eine Bewegung zwei Klänge, kommt nach einer Pause immer Klang 1. Drückt ihr schnell hintereinander, wechseln sich Klang 1 und Klang 2 ab. Bisher entschied beim ersten Druck der Zufall. Im Klang-Editor spielt „Zweimal wie im Spiel“ deshalb jetzt immer erst Klang 1, dann Klang 2.

### Wer ein Leben verliert, schreit

Bisher spielte beim Verlieren eines Lebens eine Triumphmelodie. Die ist dort weg. Jetzt schreit der Verlierer auf seine eigene Art und stürzt hörbar in die Ferne. Jeder Crush hat drei Schreie, die sich abwechseln.

- **Tilda:** heller Panikschrei, aufgeregtes Whoa-whoa-whoa oder ein Schrei mit fallender Pfeife.
- **Onno:** tiefes Brüllen, Untergang mit Blubbern oder mit müdem Nebelhorn.
- **Beepbob:** Schrei mit Alarm im Anzug, der Strom fällt aus, oder er überschlägt sich.
- **Sojina:** langer königlicher Schrei, ein empörtes Nein oder ein Opernschrei.
- **Adnaya:** ruft weiter mit ihrer echten Aufnahme.

Im Klang-Editor steht dafür die neue Zeile „Leben verlieren, Ruf“ mit fünf Vorschlägen je Crush.

## Skins und Aussehen

### Jeder Crush hat einen Ring in seiner Farbe | ringe.jpg

Das farbige Schimmern auf den Crushes ist weg. Dafür liegt unter jedem ein gemalter Ring in seiner Farbe, der eigene ist größer und hat einen hellen Kern. Vom Ring steigt Licht auf, bis etwa unters Knie. Zehn Arten gibt es: Lichtwand, Nebel, gemalte Flammen, Blubberblasen, Polarlicht, Farbkrone, Kristalle, Blätterwirbel, Sternenstaub und Musiknoten. Online sehen alle deinen Ring. Computer haben immer die Lichtwand. Der Ring ändert nur das Aussehen.

1. Oben rechts auf die drei Striche tippen, dann auf „Mein Profil“.
2. Neben „Ring“ auf das Feld tippen. Neben jeder Art steht ein kleines Bild.
3. Art antippen, fertig. Sie gilt ab dem nächsten Kampf, auch ohne Konto.

Am Anfang, nach dem Wiederkommen und im Gedränge zeigen ein Pfeil und ein Kreis kurz, wo du bist.

### Tilda hat ein neues Gesicht | gesicht_tilda.jpg

Ihr habt Gesicht D gewählt, jetzt ist es im Spiel. Tilda sieht echter aus und bleibt gemalt: richtige Lider, Lippen, Nase und Ohren, dazu Wangenrot und Sommersprossen. Ihr Hinterkopf ist jetzt rund wie bei einem echten Kopf. Sie blinzelt, schreit, lacht und verzieht vor Schmerz das Gesicht.

- Alle neun Gesichter aus dem Charaktereditor haben den neuen Kopf, auch Ruß, Pflaster und Narbe. Eure gespeicherten Skins ändern sich von selbst mit.
- Die Porträts in allen acht Farben und die kleinen Bilder im Editor sind neu.
### Onno hat ein neues Gesicht | gesicht_onno.jpg

Nach Tilda hat auch Onno einen echt geformten Kopf: strenger Blick unter buschigen Brauen, Hakennase, Falten um die Augen und auf der Stirn. Sein Hinterkopf ist rund, und der kleine Zopf im Nacken hängt jetzt richtig an den Haaren.

- Alle neun Gesichter aus dem Charaktereditor haben den neuen Kopf, auch Augenklappe, Brille, Anker und weiße Brauen. Bärte und Hüte sitzen wieder passend. Eure gespeicherten Skins ändern sich von selbst mit.

### Beepbob: der Mann im Helm

Beepbobs Hals war zu lang. Sein Helm sitzt jetzt tief im Kragen, im Kampf, auf allen Bildern und bei allen Skins. Im Kampf bleibt der Helm zu. Klappt ihr aber im Charaktereditor das Visier hoch, seht ihr jetzt einen echt geformten Mann Mitte vierzig mit froschgrünen Augen, kräftigen Brauen und Dreitagebart. Der graue Bart sitzt richtig am Kinn, und die zerzausten Haare ohne Helm passen auch. Eure gespeicherten Skins ändern sich von selbst mit.

1. Charaktereditor öffnen und Beepbob wählen.
2. Bei „Gesicht“ den aufgeklappten Helm antippen.
3. Bei „Haare“ den grauen Bart oder die kurzen zerzausten Haare dazunehmen.

### Sojina hat ein neues Gesicht | gesicht_sojina.jpg

Auch Sojina hat jetzt einen echt geformten Kopf: ein längliches, edles Gesicht mit gerader Nase, grünen Mandelaugen, entschlossenen Brauen und feinen Sommersprossen. Sie schaut kühl und stark. Wenn sie schreit oder getroffen wird, öffnet sich jetzt wirklich ihr Mund, vorher saß er unsichtbar tief am Hals.

- Alle zwölf Gesichter aus dem Charaktereditor haben den neuen Kopf, auch Kriegsbemalung, Goldlinien, Narbe, Smaragdaugen und Stirnpunkte. Eure gespeicherten Skins ändern sich von selbst mit.
- Porträts, Bilder in der Lobby und die kleinen Bilder im Editor sind neu.

### Adnaya hat ein neues Gesicht | gesicht_adnaya.jpg

Als Letzte hat auch Adnaya einen echter geformten Kopf, und sie bleibt dabei ein Kind: große blaue Augen mit richtigen Lidern, runde Stupsnase, weiche Lippen, volle Backen und ein kleines rundes Kinn über einem kurzen Hals. Sie blinzelt, lacht und verzieht vor Schmerz das Gesicht. Damit haben alle fünf Crushes ihr neues Gesicht.

- Alle neun Gesichter aus dem Charaktereditor haben den neuen Kopf, auch Sternchen, Marmelade, rote Bäckchen, Schnurrhaare und das verschlafene. Eure gespeicherten Skins ändern sich von selbst mit.
- Porträts, Bilder in der Lobby und die kleinen Bilder im Editor sind neu.

### Crush ganz nah ansehen | heranzoomen.jpg

Ihr könnt den großen Crush jetzt heranholen und euch Gesicht, Kleidung und Waffe genau ansehen: im Hauptmenü, in der Sammlung, in der Umkleide der Lobby und neu auch in der Auswahl vor dem Kampf.

1. Am Handy zwei Finger auf dem Crush auseinanderziehen, zusammenziehen geht wieder weg. Am Computer das Mausrad drehen.
2. Mit einem Finger hoch oder runter ziehen, dann fährt das Bild vom Gesicht bis zu den Füßen. Zur Seite ziehen dreht den Crush. Am Computer geht beides mit gedrückter Maustaste.
3. Zweimal schnell tippen springt ganz nah heran, noch einmal zweimal tippen zeigt wieder alles.

Wechselt ihr Skin oder Farbe, bleibt das Bild nah. Bei einem anderen Crush seht ihr ihn zuerst wieder ganz.

### Skin und Farbe wählen, auch in der Lobby

Eure selbst gebauten Skins sind jetzt überall zu sehen: in der Sammlung, auf den Karten in der Lobby, neben den Namen und unten im Kampf. Jeder sieht auch die Skins der anderen. Zu jedem Skin gibt es acht Farben, und die Kreise zeigen gleich, wie er darin aussieht.

So geht’s in der Lobby:

1. Auf die eigene Karte tippen, oder auf der Seite „Kampf“ auf „Skin und Farbe“.
2. Oben den Crush wählen, darunter den Skin und die Farbe. Die Figur daneben lässt sich mit dem Finger drehen.
3. „Fertig“ tippen. Die anderen sehen euch sofort neu angezogen. Danach wieder auf „Bereit“ tippen.

So geht’s ohne Lobby: Im Hauptmenü auf „Crush wechseln“ tippen.

- Tragen zwei dieselbe Figur mit demselben Skin in derselben Farbe, bekommt der Zweite von selbst die nächste Farbe. Mit verschiedenen Skins behält jeder seine.
- Skins ändern nur das Aussehen, nie die Stärke.
- Neue Skins baut ihr wie bisher mit „Umbauen“ in der Sammlung. In der Lobby fehlt dieser Knopf, weil ihr sie sonst verlassen würdet.

## Menüs, Lobby und Online

### Niemand geht mehr verloren: Porträts am Rand und kleine Karte

Ist ein Gegner zu weit weg, fährt die Kamera nicht mehr endlos zurück. Sie bleibt nah an dir und deinen nächsten Gegnern.

- **Porträt am Rand:** ein rundes Bild mit Pfeil und Prozent zeigt, wo der andere ist. Kommt er näher, wird es größer.
- **Kleine Karte:** Ist jemand weit weg, erscheint oben die ganze Arena mit farbigen Punkten. Der helle Rahmen zeigt, was du gerade siehst.
- **Warnung:** Bevor ein Geschoss von draußen hereinfliegt, blinkt der Bildrand an dieser Stelle.

So geht’s: Die Karte lässt sich unter Einstellungen mit „Kleine Karte, wenn jemand weit weg ist“ abschalten.

### Nur Computer kämpfen lassen
Lehnt euch zurück und schaut zu: Zwei bis sechs Computer treten gegeneinander an. Ihr bestimmt für jeden den Crush und die Stärke, dazu die Arena und ob jeder gegen jeden kämpft oder in Teams.
1. Im Hauptmenü auf „Nur Computer“ tippen.
2. Mit − und + die Zahl der Computer wählen.
3. Einen Platz antippen, dann darunter Stärke und Crush aussuchen. Die goldenen Punkte zeigen die Stärke.
4. Für Teams auf „Jeder gegen jeden“ tippen. Der farbige Knopf daneben steckt den gewählten Computer ins nächste Team.
5. Arena wählen und auf „Kampf!“ tippen.
6. Beim Zuschauen ändert „Tempo“ die Geschwindigkeit (½×, 1×, 2×, 3×) und „Anzeige“ blendet Namen, Balken und Tafeln aus. Am PC gehen dafür auch die Tasten 1 und 2.

### „Gegner suchen“ steht jetzt in der Lobby

Bisher steckte die Suche nach einem fremden Gegner im Spielerprofil. Jetzt steht sie dort, wo man online spielt: gleich neben „Link teilen“.

1. Im Hauptmenü die Lobby öffnen.
2. Auf „Gegner suchen“ tippen. Der Knopf zeigt, wie lange ihr schon sucht.
3. Sucht noch jemand, kommt ihr von selbst zusammen in eine Lobby. Crush wählen, „Bereit“ tippen, fertig.

Beim Warten könnt ihr Skin und Farbe wechseln. Nochmal antippen beendet die Suche, und sie endet auch, sobald ein Freund in eure Lobby kommt. Man braucht ein Konto, denn der Kampf zählt für die Rangliste.

### Sehen, wer wann zuletzt online war

Im Clan und in der Freundesliste steht jetzt bei jedem, der nicht da ist, wann er zuletzt online war, zum Beispiel „zuletzt vor 3 Stunden“. Ist jemand da, steht dort wie bisher „online“. Nur Freunde und euer eigener Clan sehen das.

1. Clan: im Hauptmenü auf „Clan“ tippen. Die Zeit steht unter jedem Namen und bleibt aktuell, solange das Fenster offen ist.
2. Freunde: „Online“ öffnen, Seite „Leute“. Wer zuletzt da war, steht weiter oben.
3. Eine kleine Glocke heißt: Ihr könnt ihn einladen, obwohl er nicht da ist. Er bekommt eine Meldung.

Bei manchen steht am Anfang nur „offline“. Die Zeit wird erst seit diesem Update gemerkt und erscheint, sobald derjenige einmal da war.

### Einladungen kommen von selbst aufs Gerät

Lädt euch jemand ein, während das Spiel zu ist, bekommt ihr eine Meldung auf Handy oder PC. Antippen führt direkt in die Lobby. Das ist jetzt für alle mit Konto von selbst an. Außerdem könnt ihr Leute aus eurem Clan einladen, ohne befreundet zu sein.

1. Spiel öffnen und anmelden. Oben erscheint einmal ein Hinweis: auf „Weiter“ tippen und die Frage eures Geräts erlauben. Mehr ist nicht nötig. Habt ihr es früher schon erlaubt, kommt keine Frage.
2. iPhone und iPad: Das Spiel muss auf dem Home-Bildschirm liegen und von dort geöffnet werden.
3. Einladen: „Online“ öffnen, Seite „Leute“. Unter den Freunden steht „Aus deinem Clan“.
4. Ausschalten: auf derselben Seite unter der Liste auf „Meldungen ausschalten“ tippen. Das Gerät merkt sich das.

### Neues Hauptmenü mit großem Spielen-Knopf | hauptmenue.jpg

Der große goldene Knopf merkt sich, was ihr zuletzt gespielt habt, und bringt euch mit einem Tipp wieder dorthin. Darunter stehen alle Spielarten, ganz unten Rangliste und Clan. „Spiel verlassen“ findet ihr jetzt in den Einstellungen, das ist der Knopf mit den drei Strichen oben rechts.

### Alles vor dem Kampf auf einem Bild | kampfauswahl.jpg

Stärke, beide Crushes und die Arena wählt ihr jetzt zusammen, nicht mehr nacheinander. Die Arenen sind kleine Bilder aus dem Spiel. Alles bleibt gemerkt: Wer nichts ändern will, tippt zweimal und kämpft.

So geht’s:

1. „Spielen“ oder eine Spielart antippen.
2. Oben die Stärke des Computers wählen.
3. Das rote Feld seid ihr. Einen Crush antippen, dann steht er dort.
4. Das Feld daneben antippen, es wird blau. Jetzt wählt ihr den Gegner aus denselben Karten.
5. Eine Arena antippen, dann rechts unten auf „Kampf!“.

- Ein roter Punkt auf der Karte heißt: Das bist du. Ein blauer: Das ist der Gegner.
- Es ist schon Platz für 13 Crushes.
- Mit Tastatur und Controller wandert ihr jetzt in alle vier Richtungen durch die Menüs.

## Werkzeuge fürs Team

### Neu: der Gesichtseditor, mit Speichern für den Clan

Ihr könnt die Gesichter aller fünf Crushes selbst formen: vom ganzen Kopf über Augen, Nase und Mund bis zum Nacken. Je Teil gibt es fünf Vorschläge und mehrere Regler, dazu sieben Stile für das ganze Gesicht. Auch Augenfarbe, Pupille, Wimpern, Halslänge, Hautton, Lippenfarbe und „weich bis kantig“ sind einstellbar. Fertige Köpfe speichert ihr unter einem Namen für den ganzen Clan. Der Clan-Chef bestimmt, welcher Kopf im Spiel gilt.

1. Im Clan-Fenster auf „Gesichtseditor“ tippen, unten links den Crush wählen.
2. Ein Teil in der Leiste öffnen oder direkt am Gesicht antippen.
3. Einen der fünf Vorschläge wählen und mit den Reglern feiner einstellen. „Mehr Regler“ zeigt alle.
4. Am Bild ziehen dreht den Kopf, zwei Finger oder Mausrad zoomen. „Kahl“ nimmt die Haare ab, „Anprobe“ setzt Hüte auf.
5. „Vorher“ zeigt den alten Kopf, der Pfeil nach links macht rückgängig.
6. Oben auf „Speichern“ tippen und einen Namen eingeben. Speichert ihr noch einmal, bleibt die ältere Fassung erhalten.
7. „Laden“ zeigt alle Köpfe des Clans. Einen fremden Kopf baut ihr als eigene Kopie weiter.
8. Nur der Clan-Chef: bei einem Kopf auf „Im Spiel verwenden“ tippen. Alle bekommen ihn beim nächsten Start, zurück zum alten Kopf geht immer.
9. Reichen die Regler nicht, schreibt oder sprecht beim Teil einen Wunsch.

### Neu: der Musik-Editor

Ihr könnt jetzt selbst Musik für die Arenen bauen, am Handy und am PC, auch ohne Vorkenntnisse. Das erste Lied ist das der Burgruine, mit drei neuen Melodien. Es gibt 17 Musikrichtungen von Orchester bis Metal, und bis zu drei lassen sich mischen. Im Spiel selbst klingt die Burgruine noch wie vorher. Eine Anleitung mit Bildern steht im Clan-Fenster unter „In Bearbeitung“ beim Musik-Editor.

1. Im Hauptmenü auf „Clan“ tippen, dann auf „Musik-Editor“.
2. Den gelben Knopf mit dem Dreieck antippen. Oben eine Musikrichtung wählen, eine zweite und dritte antippen mischt sie. „Neu mischen“ verteilt sie anders, „Würfeln“ überrascht euch.
3. Die drei Knöpfe Belauern, Schlagabtausch und Finale wechseln den Abschnitt am nächsten Takt. „Ganzer Kampf“ spielt alles hintereinander vor.
4. Die Balken in jeder Zeile antippen: nichts, ruhig, mittel, wild. „M“ macht eine Zeile stumm, das Schloss hält sie fest, wenn ihr die Musikrichtung wechselt.
5. Eine Zeile antippen: Dort wählt ihr Instrument, Spielweise, Lautstärke und Effekte.
6. Oder einfach schreiben oder sprechen, zum Beispiel „statt Harfe lieber Ukulele, etwas leiser“, und „Gleich machen“ antippen. „Zurück“ nimmt es wieder weg.
7. „Melodie vorsummen“: Summt auf „na“, und euer Lied spielt es mit jedem Instrument nach.
8. Für eine bestimmte Stelle unten auf die Zeitleiste tippen und den Wunsch dazu schreiben.
9. Namen eingeben und „Speichern“ oder „An den Chef“. Unter „Lieder“ seht ihr, was gerade bei wem liegt. Der Clan-Chef kann alles anhören, ändern, zurückgeben oder an Claude schicken.

### Musik-Editor: markieren, wiederholen, halb und doppelt so schnell

Ihr könnt jetzt an einer einzelnen Stelle des Liedes arbeiten, ohne sie jedes Mal neu zu suchen. Die Zeitleiste zeigt dazu die Noten der gewählten Spur.

1. Abspielen und Pause liegen auf einem Knopf, die Musik bleibt an der Stelle stehen. Das Quadrat daneben ist Stopp und geht an den Anfang.
2. „Markieren“ legt einen gelben Bereich an die Abspielstelle. Zieht an den Griffen links und rechts, in der Mitte verschiebt ihr alles. Die kleinen Pfeile rücken Anfang und Ende genau zurecht.
3. Der Knopf mit den zwei Pfeilen im Kreis ist Loop: Der Bereich wiederholt sich endlos, auch während ihr etwas ändert. Am PC geht auch die Taste L.
4. Näher heran: zwei Finger auseinander, Mausrad oder Plus. Je näher, desto genauer rastet der Bereich ein.
5. ½ und 2× lassen die Spur nur in diesem Bereich halb oder doppelt so schnell spielen. Das Lied bleibt gleich lang, und die Töne passen weiter dazu. Für die ganze Spur stehen dieselben Knöpfe im Fenster der Spur.
6. „Effekte“ in der Leiste gilt nur für den Bereich, zum Beispiel Hall nur im Refrain. Links wählt ihr, ob es für eine Spur oder für alle gilt.
7. Belegte Stellen bleiben als farbiges Band auf der Spur. Antippen wählt sie wieder aus, „Löschen“ nimmt sie weg.

### Neu: der Kampf-Rückblick

Ihr könnt eure letzten zwölf Kämpfe noch einmal ansehen, mit euren Skins und genau so, wie ihr gespielt habt. Fällt euch etwas auf, etwa ein unfairer Treffer, zeigt ihr einfach die Stelle. Das Üben wird nicht aufgezeichnet.

1. Kämpfen, gegen den Computer, zu zweit oder online. Am Ende auf „Kampf-Rückblick“ tippen. Später geht es auch im Hauptmenü über „Clan“ und „Kampf-Rückblick“.
2. Der letzte Kampf läuft von selbst los. Unten links wählt ihr einen anderen.
3. „Anhalten“ und „Zeitlupe“ antippen, oder den Punkt auf dem Zeitbalken ziehen. Die Pfeile gehen ein einzelnes Bild zurück oder vor, am PC auch die Pfeiltasten.
4. „Springe zu“ bringt euch direkt zu jedem Rauswurf und jedem Super.
5. „Einkreisen“ antippen, einen Kreis um die Stelle ziehen und dazu schreiben oder sprechen, was euch stört.
6. „In die Wunschliste legen“: Der Kampf geht mit, und alle im Clan sehen genau diesen Moment.

### Neu: das grüne Feld „Jetzt gerade“

Im Clan-Fenster steht jetzt ganz oben, was in diesem Moment am Spiel passiert: was gerade besprochen wird, ob gearbeitet wird oder eine Antwort fehlt, und wie lange es ungefähr noch dauert.

1. Im Hauptmenü auf „Clan“ tippen.
2. Das grüne Feld antippen: Es zeigt mehr dazu und die letzten Schritte mit Uhrzeit.
3. Fenster offen lassen: Neues erscheint von selbst, spätestens nach etwa 15 Sekunden.

### Newsletter mit eigenem Feld

Der Newsletter steht im Clan-Fenster jetzt in einem eigenen roten Feld, zwischen „Jetzt gerade“ und „In Bearbeitung“.

1. Clan öffnen.
2. Auf „Newsletter“ tippen: Das Feld klappt auf, nochmal tippen klappt es zu.
3. Auf den roten Knopf tippen: Der Newsletter öffnet sich.

### Mehrere Wünsche auf einmal freigeben | haken.jpg

In der Wunschliste hat der Clan-Chef jetzt vor jedem gesammelten Wunsch ein Kästchen. So gehen viele Wünsche mit einem Druck gemeinsam an Claude. Dasselbe gibt es bei den Ideen und bei den Liedern im Musik-Editor.

1. Im Hauptmenü auf „Clan“ tippen, dann auf „Wunschliste“.
2. Wünsche einzeln anhaken, oder „Alle“ für alles in diesem Reiter. Noch einmal „Alle“ hakt alles wieder ab.
3. Auf Wunsch in andere Reiter wechseln und dort weiter anhaken. Die Haken bleiben stehen.
4. Unten auf „… Wünsche an Claude geben“ tippen. Die Zahl zeigt, wie viele es sind.

Ändert jemand einen Wunsch, nachdem er angehakt wurde, geht sein Haken weg. So geht nie etwas hinaus, das der Chef nicht gelesen hat.

### Loop-Knopf im Klang-Editor

Ihr könnt Klänge jetzt in Dauerschleife anhören. Habt ihr für eine Bewegung zwei Klänge gewählt, wechseln sie sich dabei ab, wie im Spiel beim schnellen Drücken.

1. Im Clan-Fenster auf „Klang-Editor“ tippen, Figur und Bewegung wählen.
2. Auf „Loop“ tippen. Der Knopf wird gelb und der Klang wiederholt sich.
3. Jetzt andere Vorschläge antippen oder an den Reglern ziehen: Ihr hört es gleich in der Schleife.
4. Nur einen von zwei Klängen wiederholen: „Anhalten“, Klang 1 oder Klang 2 antippen.
5. Noch einmal auf „Loop“ tippen, dann ist Ruhe.

### Alle Anleitungen an einem Ort

Im Clan-Fenster gibt es jetzt den Knopf „Anleitungen“. Dahinter stehen acht Anleitungen mit Bildern: Kampf-Rückblick, Rolle und Greifen, Wunschliste, Arena-Editor, Charaktereditor, Neue Teile vorschlagen, Klang-Editor und Musik-Editor. Alle Bilder der Editoren sind frisch aus dem heutigen Spiel.

1. Im Hauptmenü auf „Clan“ tippen.
2. Oben auf „Anleitungen“ tippen.
3. Eine Anleitung antippen, sie öffnet sich in einem eigenen Fenster.

### Ideen an einem Ort, „In Bearbeitung“ zum Ausklappen

Alle Ideen für später stehen jetzt zusammen im Fenster „Ideen“, auf Deutsch und Englisch. „In Bearbeitung“ zeigt nur noch Neuigkeiten und was gebaut wird, kurz in Stichworten.

1. Im Hauptmenü auf „Clan“ tippen.
2. Oben auf „Ideen“ tippen und eine Zeile antippen: Darunter steht die ganze Idee.
3. Unter „In Bearbeitung“ auf „Fortschritt“ tippen: Dann klappen alle Punkte aus.

## Behobene Fehler

### Klare Augen mit Skins und auf schwächeren Handys

Mit eigenen Skins und auf niedriger Bildqualität waren Augen und Lippen verschwommen. Jetzt sind sie überall klar.

### Alle acht Farben lassen sich wieder wählen

Auf manchen Handys ließ sich die achte Farbe bei keinem Crush antippen. Jetzt geht sie. Außerdem passt das Fenster mit Skin, Farbe und Werten quer auf dem Handy wieder ganz ins Bild, unten ist nichts mehr abgeschnitten.

### Ring und Schatten am Leuchtturm sind wieder da

Auf dem großen Drehdeck war der farbige Ring unter den Crushes kaum zu sehen, weil das Holz darüber gemalt wurde. Jetzt leuchtet er dort wie überall. Auch auf den Hügeln am Traummond ist er vollständiger. Alle Flächen in allen fünf Arenen sind nachgemessen.

## Bitte testen

- Kampf-Rückblick: Läuft er auf eurem Handy flüssig, auch nach einem Kampf online? Findet ihr die Stelle schnell?
- Musik-Editor: Welche Melodie und welche Musikrichtung passen am besten zur Burgruine? Klappt das Vorsummen auf eurem Handy?
- Balance: Fühlt sich ein Crush noch zu stark oder zu schwach an, und mit welchem Angriff?
