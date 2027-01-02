# Crush Brawlers – Regeln für die Arbeit an diesem Projekt

Eigenes Plattform-Kampfspiel im Browser für Handy und PC. Was gebaut wird und in welcher
Reihenfolge, steht in `BAUPLAN.md` (nur lokal vorhanden). Immer nur den beauftragten Schritt umsetzen.
Kommentare und Commits sind deutsch. Texte im Spiel gibt es immer auf Deutsch und Englisch, die Sprache wählt man
nur in den Einstellungen, Englisch ist voreingestellt.

## Handbuch: vor der Arbeit die passende Datei lesen, nur diese

| Datei | Wann |
| --- | --- |
| `handbuch/arenen.md` | Arena, Gefahr, Wetter, Etagen, Hintergrund |
| `handbuch/figuren.md` | Figur, Angriff, Super, Bewegung, Mienen, Anleitung, Sammlung, Aufnahmen |
| `handbuch/klang.md` | Musik, Geräusche |
| `handbuch/online.md` | Server, Lobby, Rangliste, Chat, Netz |
| `handbuch/werkzeuge.md` | Charaktereditor, Arena-Editor, Prüf- und Hilfswerkzeuge, Sichern, Wiederherstellen |
| `handbuch/neuigkeiten.md` | nach jeder sichtbaren Änderung ergänzen, und bevor ein Newsletter entsteht |
| `werkzeuge/balance/REGELWERK.md` | vor jedem Balancing |
| `.werkzeuge/analyse.txt` (nur lokal, Textfassung der großen Spielanalyse, 100 Seiten) | bei jedem neuen Wunsch zu Regeln, Kampf, Figuren oder Modi: nach Stichworten durchsuchen, nie ganz lesen. Nachschlagewerk, keine Vorlage zum Nachbauen |

Allgemeines Wissen und fertige Bausteine für alle Spiele stehen im Skill `spielewissen`. Neues Wissen dort eintragen, wenn es auch anderen Spielen hilft, sonst hier im Handbuch.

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

## Status im Spiel: PFLICHT bei jeder Nachricht

Das Team verfolgt im Clan-Fenster mit, was hier passiert. Gilt auch für Recherche, Fragen und reine Gespräche, nicht nur fürs Bauen.

1. **Grünes Feld „Jetzt gerade“, als ERSTES bei jeder Nachricht des Nutzers, noch vor der eigentlichen Arbeit:** `node werkzeuge/arbeit.mjs jetzt laeuft "Deutsch|English|Langform|long form|10-20m"`. Darin steht, was gerade besprochen wurde und was nun läuft.
2. **Bei jedem neuen Teilschritt** noch einmal (Recherche, Bauen, Prüfen, Veröffentlichen). Die vorige Meldung rutscht von selbst in den Verlauf.
3. **Als LETZTES vor jeder Antwort:** `jetzt wartet` mit dem Ergebnis und der offenen Frage, oder `jetzt pause`, wenn nichts offen ist. Nie `laeuft` stehen lassen, wenn nichts läuft.
4. **Liste „In Bearbeitung“** (`.werkzeuge/arbeit_punkte.txt`, dann `arbeit.mjs datei …`): beim Beginn jeder Arbeit setzen, nicht erst am Ende, und danach auf „fertig“ oder „wartet“ ändern. **Ideen gehören nicht hier hinein**, sondern in `.werkzeuge/ideen.txt`, dann `node werkzeuge/ideen.mjs datei .werkzeuge/ideen.txt` (Fenster „Ideen“).
5. Zeile ganz kurz, Langform ausführlich und einfach, immer Deutsch und Englisch. Immer sagen, ob das Team solange weiterbauen kann. Dauer an alles in Arbeit, nicht an Ideen.
6. Nichts Privates hinein. Echte Namen höchstens dort, nie im Repository.

## Zwischenrufe und Clear

- Was der Nutzer mitten in der Arbeit einwirft, kommt sofort in den Puffer (Abschnitt „Puffer“ in der Notiz `uebergabe`), damit es ein `/clear` übersteht. Es muss nicht als Nächstes dran sein, aber es wird irgendwann erledigt, nie vergessen. Die Reihenfolge wählt Claude, bei knappem Kontingent das Billigste zuerst.
- **Abstecher nie ohne Rückweg:** In `uebergabe` steht ganz oben der „FAHRPLAN“, eine einzige nummerierte Liste. Ein Geistesblitz oder etwas Eiliges wird dort einsortiert, das Geplante rückt nur nach hinten und wird nie gestrichen, bevor es fertig oder vom Nutzer abgesagt ist. Nach jedem Abstecher von selbst sagen, was im Fahrplan als Nächstes kommt.
- Immer von selbst sagen, wenn ein `/clear` sinnvoll ist. Vorher Übergabe schreiben und sichern.
- Alles, was in Arbeit ist, bekommt im Kasten „In Bearbeitung“ eine geschätzte Dauer (`werkzeuge/arbeit.mjs`, fünftes Feld).

## Dateien mitpflegen, ohne dass es jemand sagen muss

Der Chat wird nach großen Abschnitten geleert. Was nur im Chat steht, ist dann weg. Deshalb gehört das zu jeder Arbeit und ist erst mit ihr fertig:

- **Neue Arena oder Figur:** Steckbrief in den Notizen (`arena-…`, `figur-…`), beide Übersichtstabellen, `handbuch/`, `werkzeuge/balance/tabelle.json`.
- **Änderung an Bestehendem:** dieselben Stellen anpassen, Überholtes ersetzen statt anhängen.
- **Jede sichtbare Änderung:** sofort fertig formuliert in `handbuch/neuigkeiten.md` unter „Nächste Ausgabe“, bei allem Bedienbaren mit „So geht’s“ (Tasten, Kombos, Schritte). Daraus wird der Newsletter fürs Team.
- **Lob, Kritik, Entscheidung der drei:** sofort in `geschmack` oder den passenden Steckbrief.
- **Neuer Aspekt oder neues Werkzeug braucht mehr Angaben:** neue Spalte oder neuen Abschnitt in der vorhandenen Datei anlegen und für alle bestehenden Arenen und Figuren nachtragen.
- **Werkzeug neu oder erweitert, Entwurf oder Auswahl im Charaktereditor:** `handbuch/werkzeuge.md` und Steckbrief der Figur. Entwürfe als Skript und Modell behalten.
- **Ganz neue Datei:** nur wenn keine vorhandene passt. Vorher kurz vorschlagen und begründen, danach hier oder im Notizverzeichnis verlinken, sonst findet sie niemand.
- **Nach großen Abschnitten:** `uebergabe` neu schreiben, dabei prüfen, ob die Notizen noch zum Spiel passen, dann `bash .werkzeuge/sichere_alles.sh`.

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
- Export als GLB nach `public/modelle/`, höchstens etwa 15.000 Dreiecke pro Figur.
- Jedes Modell von vorn, von der Seite und schräg rendern (`pruefbilder/`, nicht im Repository), ehrlich
  beurteilen, mindestens dreimal nachbessern und danach im laufenden Spiel prüfen.
- Nur eigene Entwürfe, keine Figuren, Namen, Musik oder Arenen aus anderen Spielen.

## Touch

- Der Stick hat einen festen Platz (`stickWeit` und `stickHoch`, man zieht ihn in den Einstellungen mit dem Finger hin, `verschiebe` in `oberflaeche.ts`) und wandert im Kampf nie mit, sonst fehlt am Bildrand der Weg nach außen. Auf der ganzen Bildhälfte zählt die Richtung von seiner Mitte aus.
- Statt des Sticks gibt es auf Wunsch ein Digipad (`digipad`, in den Einstellungen, Stick bleibt voreingestellt): acht Richtungen zu je 45 Grad, immer voller Ausschlag, feine Schritte durch Antippen, `richtung` in `daumen.ts`. Gleicher Platz wie der Stick.
- Ein Daumen darf zwei Tasten zugleich drücken: `deckt` in `src/eingabe/daumen.ts`, Tests in `tests/daumen.test.ts`. Springen und Schlagen im selben Schritt heißt: erst springen, dann in der Luft schlagen (`erstSpringen` in `spiel.ts`).

## Firma

- HenSoKai Studio. Logo, Logofilm und Quellen liegen in `marke/`, der Vorspann in `src/vorspann.ts`.

## Technik

- TypeScript (streng), Three.js, Vite, Vitest. Keine Spiel-Engine, keine Physik-Engine.
- `src/regeln/` rechnet mit ganzen Zahlen in 60 festen Schritten pro Sekunde und kennt weder Bild noch
  Browser. Kein `Math.random`, `Math.sin`, `Date` oder Kommazahlen dort. Zufall nur aus dem Spielzustand.
- `src/bild/` zeigt nur an, was die Regeln ausrechnen, und glättet zwischen zwei Schritten.
- Werte stehen in `src/regeln/werte.ts`, Texte in `src/texte.ts`.
- Node liegt portabel in `.werkzeuge/node`, falls es nicht installiert ist.

## Immer

- Neue Crushes sind nicht automatisch Menschen: zuerst brainstormen, was für ein Wesen es sein soll (Tier, Gegenstand, Fantasiewesen, Ungewöhnliches), mindestens die Hälfte der Vorschläge nicht menschenähnlich.
- Jede Figur hat eine Heimat-Arena, jede Arena eine eigene Gefahr, die sich ankündigt, und eigene Musik. Vor jeder neuen Arena oder Figur echte Vorbilder ansehen, erst grob zeigen, dann ausarbeiten.
- Werkzeuge und Editoren sind alle gleich aufgebaut (`handbuch/werkzeuge.md`) und werden immer hochkant und quer geprüft: `node werkzeuge/werkbank.mjs`.
- Jede Figur hat alle Abschnitte aus `src/diashow/abschnitte.ts`. Kommt einer dazu, dann bei allen. Je Abschnitt immer fünf Vorschläge im Stil des Skins, auch bei jedem weiteren Skin (`vorschlaege.ts`).
- Jede Bewegung hat im Klang-Editor fünf Vorschläge und im Spiel Platz für zwei Klänge: Nach einer Pause kommt immer Klang 1, bei schnellen Wiederholungen wechseln sie sich ab (`spieleZug` in `ton.ts`). Ausnahme Adnaya: nur ihre echten Aufnahmen.
- Neuer Wert im Spielzustand: in `kopiere` und `pruefsumme` eintragen, sonst laufen Online-Geräte auseinander.
- Alles Weiche bewegt sich physikalisch mit. „Physikalisch korrekt“ heißt: hängen, wehen, Fliehkraft, Explosionsdruck.
- Balance: immer zuerst `node werkzeuge/balance.mjs plan`. Beim Einbau nur klein messen, `gross` erst auf Ansage. Ziel 45 bis 55 %, höchstens 6 Spieler. Zuerst Angriffe ändern, die Menschen und Computern dienen, den Computer zuletzt.
- Kinderstimmen und Aufnahmen (`aufnahmen/`) kommen nie ins Repository oder online. Zugangsdaten, Kontonummern und geheime Schlüssel auch nicht.
