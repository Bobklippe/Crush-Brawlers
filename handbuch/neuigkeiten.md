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
- Beepbobs Super ist jetzt ein dicker Strahl geradeaus, ganz ohne Lenken.
- Jede Arena hat ihr eigenes Lied, das mit dem Kampf wächst.
- Die Lobby ist neu, mit Schnellchat und Crush-Vorschlägen.
- 67 neue Teile zum Bauen eigener Skins für Beepbob und Adnaya.
- Im Clan-Fenster gibt es Ideen, News und angeheftete Meldungen.

## Angriffe und Fähigkeiten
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
### Leuchtturm: Böden aus Holz | leuchtturm.jpg
Die drehenden Plattformen sind jetzt durchgehend aus Holz. Durchsichtig werden sie nur noch dort, wo sie sonst einen Crush verdecken.

## Musik und Klang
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
- Beepbobs neuer Super: zu stark, zu schwach oder genau richtig? Das ist noch nicht ausgemessen.
- Die fünf Lieder: Welches gefällt euch, welches nicht?
- Kasten und Lobby auf eurem Handy: Trefft ihr alles gut mit dem Finger?
