# Newsletter fürs Team

Hier sammelt sich laufend, was neu ist. Daraus entsteht auf Ansage eine bebilderte PDF für die Entwickler, zum Verschicken und zum Öffnen im Spiel (rotes N im Kasten „In Bearbeitung“).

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

## Das Wichtigste in Kürze

Diese Ausgabe ersetzt den Newsletter vom 31. Dezember. Alles daraus steht noch drin, in jedem Kapitel kommt das Neueste zuerst.

**Neu seit dem letzten Newsletter:**
- Jeder Crush hat vier eigene Würfe, zusammen 20.
- Greifen und Hochheben sieht echt aus, und wer gepackt wird, ruft und zappelt.
- Ihr könnt von Kanten herunterrollen.
- Haare, Stoff und Waffen hängen immer zur Erde.
- In der Lobby stimmt ihr gemeinsam über Arena und Spielart ab.
- Im Kampf gibt es ein eigenes Pausemenü.

**Schon im letzten Newsletter:**
- Beepbobs Super ist jetzt ein dicker Strahl geradeaus, ganz ohne Lenken.
- Jede Arena hat ihr eigenes Lied, das mit dem Kampf wächst.
- Die Lobby ist neu, mit Schnellchat und Crush-Vorschlägen.
- 67 neue Teile zum Bauen eigener Skins für Beepbob und Adnaya.
- Im Clan-Fenster gibt es Ideen, News und angeheftete Meldungen.

## Angriffe und Fähigkeiten

### Von Kanten herunterrollen | rolle.jpg

Die Ausweichrolle blieb bisher an jeder Kante stehen. Jetzt rollt ihr von höheren Ebenen einfach hinunter und landet darunter. Das gilt für alle Crushes in allen Arenen, auch auf Aufzügen, der Drehplattform und den fliegenden Ebenen. Fährt unter der Kante nur eine bewegliche Plattform vorbei, rollt ihr auch hinaus, selbst wenn sie gerade weg ist. Dann zählt der richtige Moment, sonst fallt ihr. Das gilt zum Beispiel an den Aufzugschächten vom Trägerschiff und am Leuchtturm, auch bei Flut. Nur wo nie etwas kommt, hält die Rolle an der Kante.

1. Auf einer höheren Ebene nah an die Kante stellen.
2. Schild halten und die Richtung zur Kante drücken.
3. Der Crush rollt hinaus, fällt und landet unten. Gut, um einem Angreifer nach unten zu entkommen.
4. Über einem Aufzugschacht erst rollen, wenn der Aufzug unten ankommt.
5. Verpasst? Ihr könnt fast sofort wieder lenken: zurück zur Kante drücken, springen, dann Spezial nach oben.

### Greifen und Hochheben sieht jetzt echt aus | greifen.jpg

Greift ihr jemanden, fassen die Hände wirklich dort an, wo der andere steht. Vorher griff zum Beispiel Beepbob bei Adnaya in die Luft. Jetzt bückt er sich tief, packt sie in der Mitte, steht auf und hält sie mit gestreckten Armen vor sich. Alle anderen werden waagerecht über den Kopf gehoben. Auch Adnaya kann das: Sie packt Große an den Beinen, stemmt sie hoch und hält sie oben in der Mitte. Würfe beginnen oben, treffen aber genauso weit und stark wie vorher.

Neu dazu: Wer gehalten wird, wehrt sich auf seine eigene Art. Tilda strampelt wie auf dem Fahrrad, Onno bäumt sich schwer auf, Adnaya bekommt einen Trotzanfall, Beepbob rudert mit der Kanone, Sojina windet sich wie ein Fisch. Je schneller ihr zum Befreien drückt, desto heftiger wird es, und der andere wackelt mit.

Und jetzt hört man es auch: Wer gepackt wird, ruft kurz vor Schreck. Hängt er länger oben, kommen lustige Laute dazu, bei jedem Crush andere. Adnaya ruft nur mit ihren echten Aufnahmen. Im Klang-Editor heißt das „Gepackt werden, Ruf“, dort liegen je Crush fünf Vorschläge.

1. Nah herangehen, dann Schild und Angriff zusammen drücken.
2. Festhalten: Mit Angriff stößt ihr zu.
3. Eine Richtung drücken, um zu werfen: nach vorn, zurück, hoch oder runter.
4. Werdet ihr selbst gehalten, drückt schnell Angriff, um euch loszureißen.
5. Haltet ihr jemanden und er zappelt immer wilder, werft schnell: Gleich ist er frei.

### 20 neue Würfe: Jeder Crush wirft auf seine eigene Art | wuerfe.jpg

Bisher warfen alle gleich. Jetzt hat jeder Crush für jede Richtung einen eigenen Wurf. Weite und Schaden sind geblieben, nur das Ausholen dauert etwas länger.

- **Tilda:** vorn mit einer Hand hochhalten und wegboxen, zurück eine Rolle rückwärts mit Fußtritt, hoch ein Salto-Tritt, runter mit dem Hammer auf den Kopf.
- **Onno:** vorn ein Bauchstoß, zurück das Karussell an den Füßen, hoch ein Schlag mit der Laterne, runter springt er hoch und schmettert den Gegner im Hinsetzen auf den Boden.
- **Adnaya:** vorn schreit sie den Gegner weg, zurück kippt sie einfach um, hoch lässt sie ihn auf ihren Füßen Trampolin hüpfen, runter hüpft sie mit dem Po auf ihn.
- **Beepbob:** vorn setzt er die Plasmakanone an, zurück dreht sich sein Oberkörper wie ein Kran, hoch startet er wie eine Rakete, runter stampft er mit dem Stiefel.
- **Sojina:** vorn eine Walzerdrehung, zurück ein Schulterwurf auf einem Knie, hoch dreht sie ihn auf einer Hand wie einen Kreisel, runter ein Fußfeger und dann der Schwertknauf.

1. Nah herangehen, dann Schild und Angriff zusammen drücken.
2. Kurz halten, dann eine Richtung drücken: nach vorn, zurück, hoch oder runter.
3. Probiert bei jedem Crush alle vier Richtungen aus.

### Alles hängt jetzt zur Erde

Wird jemand waagerecht über den Kopf gehoben, hängen Haare, Zöpfe, Mäntel, Röcke, Onnos Laterne und Sojinas Schwert jetzt nach unten, wie in echt. Vorher standen sie zur Seite oder nach oben ab. Auch der Körper gibt nach: Arme und Beine sinken, der Rücken biegt sich leicht durch. Beepbob bleibt in seinem schweren Anzug steifer. Wer umgehauen am Boden liegt, liegt schlaffer da, und Haare und Stoff sinken auf den Boden. An der Kante hängen sie seitlich hinunter. Im Stehen, Rennen und Drehen schwingt alles wie bisher.

### Beepbobs neuer Super | strahl.jpg
Beepbob klappt die Kanone auf und schießt einen dicken Plasmastrahl quer durch die ganze Arena, auch durch Häuser und Plattformen. Niemand kann ihn dabei unterbrechen. Der letzte Treffer schleudert am weitesten.
1. Warte, bis der Super aufgeladen ist.
2. Schau in die Richtung, in die du schießen willst. Danach kannst du nicht mehr lenken.
3. Drücke Schild und Spezial zusammen. Der Rest läuft von selbst.
4. Das geht auch in der Luft: Beepbob bleibt dabei stehen, wo er ist.
### Waffen glühen, wenn ihr gut spielt | glut.jpg
Je öfter ihr kurz hintereinander trefft oder schießt, desto heißer wird die Waffe. Nach einer Pause kühlt sie ab. Das sieht nur gut aus und macht nicht stärker.
- Onno: Die Laterne wird glutrot und dampft.
- Sojina: Auf der Klinge wachsen leuchtende Knoten.
- Tilda: Der Hammer staubt und glüht.
- Adnaya: Sie wird rot im Gesicht und schnauft.
- Beepbob: Die Kanone glüht und dampft, die Klinge wird weiß.
### Treffer sind fairer
Alle Waffen treffen jetzt genau bis zur sichtbaren Spitze. Adnaya ist so leicht zu treffen wie Tilda. Vorher gingen Schläge nach oben über sie hinweg.

## Arenen

### Der Sturm auf dem Dachgarten ist schwächer

Der Sturm schiebt euch jetzt rund 20 Prozent weniger, in der Luft, am Boden und hinter dem Schild. Wer hinausgeweht wird, hat wieder eine bessere Chance, sich zu retten. Dauer, Warnung und Blitze sind gleich geblieben.

### Leuchtturm: Böden aus Holz | leuchtturm.jpg
Die drehenden Plattformen sind jetzt durchgehend aus Holz. Durchsichtig werden sie nur noch dort, wo sie sonst einen Crush verdecken.

## Musik und Klang

### Sojinas Klinge summt

Die Runen auf Sojinas Klinge leuchten nicht nur, jetzt hört man sie auch. Mit jedem Treffer summt die Klinge etwas höher und voller. Leuchten alle Runen, singt sie einmal kurz auf. Macht Sojina Pause, wird sie wieder still. Das ist nur Stimmung und macht sie nicht stärker.

1. Sojina auswählen und einen Kampf starten.
2. Fünfmal treffen, ohne lange Pause dazwischen.
3. Beim fünften Treffer singt die Klinge auf.

### Fünf Arenen, fünf eigene Lieder
Jedes Lied hat eigene Instrumente und ein eigenes Tempo. Wird es im Kampf eng, wird auch die Musik wilder.
- Dachgarten: Handwerkerlied mit Gitarre, Pfeifen, Hammer und Säge.
- Leuchtturm: Seemannslied mit Akkordeon, Geige und Männerchor.
- Traummond: Spielzeugwalzer mit Spieluhr und summenden Kindern.
- Trägerschiff: schneller Maschinentakt mit Stahlschlägen und Alarmhupe.
- Burgruine: keltischer Tanz mit Harfe und Flöte, nachts singt ein Frauenchor.
### Leiserer Start
Der Gitarrenschlag zum Rundenbeginn ist nur noch halb so laut.

## Skins und Aussehen

### Englische Namen für alle Skin-Teile

Im englischen Spiel hatten die Teile im Skin-Editor nur Bilder. Jetzt steht unter jedem Teil auch sein Name, über 460 Stück für alle fünf Crushes.

### 67 neue Teile für eigene Skins | skins.jpg
38 Teile für Beepbob, zum Beispiel Ritterhelm, Bart, Raupenschuhe, Federflügel und Drohne. 29 Teile für Adnaya, zum Beispiel Teddy, Bärenrucksack, Rakete und ein Helm aus Karton.
1. Öffne im Clan-Fenster den „Charaktereditor“ und wähle unten links den Crush.
2. Tippe unten auf „Bauen“, dann auf eine Sparte wie „Helm und Kopfschmuck“ und auf ein Teil. Es sitzt sofort am Crush.
3. Bei Kopfschmuck, Rücken und Extras gehen mehrere zugleich. Nochmal antippen nimmt das Teil wieder ab.
4. Gib dem Skin einen Namen, dann „Speichern“ und „Im Spiel tragen“.
5. Fehlt dir etwas? Schreib es ins Textfeld der Sparte und tippe auf „Diesen Vorschlag abschicken“.
### Skins gehen nicht mehr verloren
Eigene Skins liegen jetzt auch in deinem Konto. Nach dem Neuinstallieren oder auf einem anderen Gerät sind sie wieder da. Melde dich dafür vor dem Neuinstallieren einmal im Spiel an.

## Menüs, Lobby und Online

### Abstimmen in der Lobby | abstimmen.jpg

Über Arena und Spielart könnt ihr jetzt gemeinsam abstimmen. Jeder darf vorschlagen, was er möchte, und alle sehen, wer wofür ist. Das letzte Wort hat, wer die Lobby aufgemacht hat. Ist der Chef vom Team dabei, entscheidet immer er.

1. In der Lobby auf „Kampf“ und dann auf „Abstimmen“ tippen.
2. Arena oder Spielart antippen. Noch einmal tippen nimmt die Stimme zurück.
3. Ändert sich etwas, tippen alle noch einmal auf „Bereit“. Damit stimmt ihr zu, und der Kampf kann beginnen.

### Eigenes Pausemenü im Kampf | pause.jpg

Drückt ihr im Kampf auf den Menüknopf, kommt jetzt ein kleines, übersichtliches Pausemenü statt der ganzen Einstellungen. Neu dabei: Ihr könnt den Kampf sofort neu starten.

1. Im Kampf oben rechts auf den Menüknopf tippen. Am PC geht auch Escape, am Controller Start.
2. „Weiterspielen“, „Moves und Kombos“, „Einstellungen“, „Neu starten“ oder „Hauptmenü“ wählen.
3. Aus den Einstellungen und den Moves führt „Zurück“ wieder in die Pause.

Online läuft der Kampf weiter, während das Menü offen ist. Deshalb gibt es dort kein „Neu starten“.

### Neue Lobby mit Schnellchat | lobby.jpg
Alle stehen groß mit ihrem Crush da. Der Schnellchat verschickt fertige Sätze, und jeder liest sie in seiner Sprache.
1. Tippe auf deine eigene Karte, um deinen Crush zu wechseln.
2. Tippe auf die Karte eines anderen, um ihm etwas zu schicken, auch einen Vorschlag für einen Crush. Er kann annehmen oder ablehnen.
3. Tippe auf „Schnellchat“ für Sätze an alle: Gruß und Lob, Absprache oder „Ich muss los“ mit Minuten oder Uhrzeit.
### Neues App-Symbol | symbol.jpg
Sojina gegen Beepbob. Siehst du noch das alte Symbol, installiere die App neu.
### Mein Profil
Dein Profil erreichst du jetzt auch über die Optionen.

## Werkzeuge fürs Team

### Der Kasten „In Bearbeitung“ | status.jpg
Im Clan-Fenster seht ihr, woran gearbeitet wird, was fertig ist und welche Ideen es gibt. Das Schild vor jeder Zeile sagt, was es ist: F in Gold für Fortschritt, I in Blau für Idee, N in Rot für News.
1. Tippe auf eine Zeile, um alles dazu zu lesen. Bei laufenden Arbeiten steht dabei, wie lange es noch etwa dauert.
2. Tippe rechts oben auf „Suchen & Sortieren“. Ganz oben ist die Suche, darunter Zeitpunkt, Art und Dauer in beide Richtungen.
3. Bei News öffnet der rote Knopf den Newsletter als PDF.
4. Nur für den Clan-Chef: Zeile ausklappen und rechts auf die rote Nadel tippen. Dann bleibt sie für alle oben stehen. Nochmal tippen löst sie. Es gehen mehrere.
### Knopf „Ideen“ | ideen.jpg
Neben der Wunschliste sammelt ihr Einfälle für später. Die Wunschliste bleibt für alles, was jetzt gebaut werden soll.
1. Öffne „Clan“ und tippe auf „Ideen“.
2. Schreib oder sprich deinen Einfall, gern mit Bild, und tippe auf „Idee hinzufügen“.
3. Der Clan-Chef gibt sie frei. Dann steht sie mit einem blauen I in der Liste.

## Behobene Fehler

- Am Trägerschiff flackern Warnstreifen, Lichtleisten und Bildschirme nicht mehr.
- Die Kacheln der Skins sind nicht mehr abgeschnitten.

## Neue Ideen

### Diese Crushes sind vorgemerkt
Noch wird keiner gebaut, Henji kommt zuerst. Neue Crushes müssen keine Menschen sein. Was hinter den Namen steckt, ist offen, schickt gern eure Vorschläge.
- Henji: Junge, der mit Fußbällen schießt.
- Hammersbald: immer mit dem großen Hund Juna.
- Tinah: Kochlöffel-Nunchakus und Nudelhölzer.
- Jojoizu, Mell, Annha, Olex und Haiku: vielleicht ein Jo-Jo, ein Bienenschwarm, eine Gewitterwolke, ein Krake und ein Papierkranich.

## Bitte testen

- Rufe beim Gepacktwerden: Passen die Stimmen zu Tilda, Onno, Beepbob und Sojina, und sind sie laut genug?
- Greifen und Hochheben mit verschiedenen Crushes: Sieht es bei jedem Größenunterschied gut aus?
- Pausemenü, Kasten und Lobby auf eurem Handy: Trefft ihr alles gut mit dem Finger?
- Abstimmen zu dritt oder mehr auf echten Handys: Ist klar, was gerade gilt und wer entscheidet?
- Beepbobs neuer Super: zu stark, zu schwach oder genau richtig?
- Die fünf Lieder: Welches gefällt euch, welches nicht?
