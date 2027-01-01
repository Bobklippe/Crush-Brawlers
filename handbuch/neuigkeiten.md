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

### Alle fünf Crushes sind jetzt etwa gleich stark

Der PC hat viele tausend Kämpfe gespielt, mit Spielern, die wie Menschen reagieren und Fehler machen. Vorher gewann Beepbob viel zu oft und Adnaya viel zu selten. Jetzt liegen alle nah beieinander, im Duell und in Gruppen.

- **Beepbob:** Seitenangriff, Schlag nach oben, drei Luftangriffe und Super machen weniger Schaden. Zwei schnelle Schläge brauchen etwas länger. Seine Reichweite bleibt.
- **Onno:** Seitenangriff schwächer und langsamer. Angriff nach unten, Stampfer mit Spezial und Super etwas schwächer.
- **Adnaya:** Sieben Angriffe machen mehr Schaden, vor allem der Luftangriff nach unten.
- **Tilda:** Laufangriff und Luftangriff nach unten sind stärker.
- **Sojina:** Schlag nach oben in der Luft und der letzte Geisterritter sind etwas schwächer.

## Werkzeuge fürs Team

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

### Ideen an einem Ort, „In Bearbeitung“ zum Ausklappen

Alle Ideen für später stehen jetzt zusammen im Fenster „Ideen“, auf Deutsch und Englisch. „In Bearbeitung“ zeigt nur noch Neuigkeiten und was gebaut wird, kurz in Stichworten.

1. Im Hauptmenü auf „Clan“ tippen.
2. Oben auf „Ideen“ tippen und eine Zeile antippen: Darunter steht die ganze Idee.
3. Unter „In Bearbeitung“ auf „Fortschritt“ tippen: Dann klappen alle Punkte aus.

## Bitte testen

- Balance: Fühlt sich ein Crush noch zu stark oder zu schwach an, und mit welchem Angriff?
