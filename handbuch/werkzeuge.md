# Werkzeuge

Neues Werkzeug oder neue Funktion: hier eintragen, im selben Arbeitsschritt.

## Charaktereditor (`diashow.html?figur=tilda|onno|adnaya|kai|sojina`)

- Zeigt Entwürfe mit Buchstaben, mischbar je Teil, mit Bewegungen, Zoom und Farben. Code: `src/diashow/` (`sammlung.ts` alle Entwürfe, Namen und die gewählte Mischung in `gewaehlt`, `buehne.ts` Bild, `main.ts` Bedienung). Prüfen mit `node werkzeuge/diashow.mjs`.
- Entwürfe entstehen aus Skripten und lassen sich jederzeit neu bauen: Köpfe `blender/koepfe.py`, `onno_koepfe.py`, `adnaya_koepfe.py`, ganze Figuren `papakai_teile.py` und `papakai_ausruestung.py` (Beepbob, Kürzel `kai`), `sojina_teile.py`. Fertige Modelle: `public/modelle/koepfe*.glb`, `entwuerfe-*.glb`. Entwürfe nie löschen, auch nicht gewählte.
- Im Modell heißen die Netze `<Teil>_<Buchstabe>`, danach richtet sich der Editor.
- **Jede neue Figur bekommt von Anfang an getrennte Teile:** Gesicht, Haare, Kopfschmuck oder Helm, Oberteil, Unterteil, Schuhe, Waffe, Farbe, je nach Figur mehr. Oberteil und Unterteil immer getrennt, und jedes Oberteil muss zu jedem Unterteil passen (gleiche Naht an der Taille, unter Röcken eine Hose, nie nackte Haut). Vorbild: `sojina_teile.py`. Tilda, Onno und Adnaya haben bisher nur wählbare Köpfe.
- Neuer Teil im Editor: Netze in Blender benennen, Zeile unter `teile` in `sammlung.ts`, alte gespeicherte Mischungen in `main.ts` umrechnen (Beispiel: `Kleid` wurde zu `Oberteil` und `Unterteil`).
- Eine Auswahl liegt bis zum Abschicken nur im Browser des Geräts. Abgeschickte Post holt `node .werkzeuge/post.mjs warte` ab. Sofort in den Steckbrief der Figur schreiben, nach dem Einbau auch in `gewaehlt`.

**Beide Editoren im Spiel:** Im Clan-Fenster oben stehen für den Clan HenSoKai die Knöpfe „Arena-Editor“ und „Charaktereditor“ (`istTeam` in `src/clan.ts`, gleiche Regel wie `istFirma` im Server). Die Adressen selbst sind offen, nur das Abschicken prüft der Server.

**Wunschliste:** Wünsche aus beiden Editoren landen in einer gemeinsamen Liste im Clan-Fenster (`src/wunschliste.ts`, `wunsch` in `server/liste.js`). Alle im Clan HenSoKai sehen alles, jeder ändert und löscht seine eigenen, der Clan-Chef alle. Nur der Chef gibt frei, erst dann kommt ein Wunsch in den Briefkasten, den `post.mjs` abholt. Der Server prüft das, auch dass der Chef den neuesten Text gesehen hat. Prüfen mit `node werkzeuge/wunschliste.mjs` (nur lokal). Drei Reiter: Allgemein (Wunsch direkt in der Liste schreiben, kommt als „Allgemeiner Wunsch: …“ an), Arenen, Figuren.

**Diktieren:** `src/diktat.ts` setzt mit `mitMikrofon(textarea)` ein Mikrofon in jedes Wunschfeld. Zuerst schreibt Whisper (`whisper-large-v3-turbo` über Cloudflare Workers AI, `diktat` in `server/raum.js`), höchstens zwei Minuten am Stück. Kostenlos sind gut 210 Minuten am Tag für das ganze Spiel, ein gemeinsamer Topf mit Grenze bei 195 (`DIKTAT_ALLE` in `liste.js`). Ist er leer, übernimmt von selbst die Spracherkennung des Browsers bis zum nächsten Tag (2 Uhr Sommerzeit, 1 Uhr Winterzeit). Aufnahmen werden nirgends gespeichert. Neue Eigennamen in `NAMEN_DE` eintragen, dann schreibt Whisper sie richtig. Prüfen mit `node werkzeuge/diktat.mjs <wav> <txt>`, die Datei spricht eine Windows-Stimme.

## Arena-Editor (`arena.html?arena=dachgarten|leuchtturm|traummond|traeger|burgruine`)

- Zeigt jede Arena in 3D mit Zeitbalken über einen ganzen Zyklus der Gefahren, vor und zurück. Bis zu acht Kämpfer hereinsetzen und kämpfen lassen, jederzeit anhalten. Einkreisen oder antippen ergibt je Stelle ein Textfeld, Abschicken geht wie beim Charaktereditor (Clan HenSoKai).
- Code: `src/arenaschau/` (`band.ts` Zeitband, Namen der Flächen und Gefahren, `main.ts` Bedienung). Prüfen mit `node werkzeuge/arenaschau.mjs` und `tests/arenaschau.test.ts`.
- **Post lesen:** Sie kommt über `node .werkzeuge/post.mjs warte` und beginnt mit „Arena-Wunsch“. Die letzte Zeile ab `#{` enthält Arena, Zeitpunkt, Kämpfer, Kampf, Kamera und Kreis. `node werkzeuge/arenawunsch.mjs '<Zeile>'` macht daraus genau dieses Bild und eine Übersicht in `pruefbilder/`. Immer zuerst ansehen, dann ändern. „Erkannt“ ist nur ein Hinweis, maßgeblich ist das Bild.
- Der Kampf wird aus den Regeln nachgerechnet. Haben sich Regeln oder Werte seit dem Wunsch geändert, verläuft er anders, dann hilft nur der Text. Arena und Gefahren bleiben gleich.
- **Neue Arena:** `ZYKLUS`, `NAMEN` und `lage` in `band.ts` ergänzen, dazu `ORTSNAMEN` in `main.ts`.

## Weitere Werkzeuge

| Werkzeug | Zweck |
| --- | --- |
| `werkzeuge/balance.mjs` | Balance messen, siehe `werkzeuge/balance/REGELWERK.md` |
| `werkzeuge/balance/ursache.mjs <figur> [Kämpfe]` | woher kommt die Stärke einer Figur: ändert je eine Eigenschaft und misst neu. Vorher `balance.mjs plan`, das bündelt den Rechenkern |
| `werkzeuge/tempo.mjs`, `kosten.mjs` | Bilder pro Sekunde, Aufwand der Bildteile |
| `werkzeuge/<arena oder figur>.mjs`, `szenen.mjs`, `etagen.mjs` | Prüfbilder aus dem laufenden Spiel |
| `werkzeuge/online.mjs`, `lobby.mjs`, `rangliste.mjs`, `clan.mjs` | Online-Teile prüfen |
| `werkzeuge/bedienung.mjs` | Bedienung mit Touch und Tasten prüfen, immer allein laufen lassen |
| `klang/schnipsel.py`, `zuordnung.py` | Aufnahmen schneiden, aussortieren, Geräusche mit Lautstärke den Bewegungen zuordnen |
| `.werkzeuge/klein.py <Name> <Spalten> <Bilder…>` | Prüfbilder zu einem Bild zusammensetzen |
| `.werkzeuge/raus.sh <Server 0 oder 1> "<Nachricht>"` | testen, committen, veröffentlichen |
| `.werkzeuge/rausteil.sh "<Nachricht>" <Dateien…>` | nur einzelne Dateien veröffentlichen |
| `.werkzeuge/sichere.sh`, `sichere_alles.sh` | Arbeitsstand sichern: lokal, dann Festplatte E und privates GitHub |
| `.werkzeuge/frischer_chat.sh` | Probe: Findet ein ganz neuer Chat alles Nötige? |
| `.werkzeuge/verbrauch.py`, `verbrauch2.py` | wofür die Tokens draufgehen |

Einmalige Hilfsskripte bleiben in `.werkzeuge/`. Wird eines ein zweites Mal gebraucht, hier eintragen. Taugt es dauerhaft, nach `werkzeuge/` verschieben.

## Auf einem neuen PC wiederherstellen

1. Projekt aus der Sicherung holen (Festplatte E, sonst Zweig `crush-brawlers` im privaten Projekt), Notizen und Skill `spielewissen` aus dem Zweig `notizen` an ihre Plätze unter `~/.claude/` legen, Hilfsskripte nach `.werkzeuge/`.
2. Node und das Python-Paket `bpy` in `.werkzeuge/` neu einrichten, `npm install` im Projekt und in `server/`.
3. Nur auf Festplatte E liegen: Bauplan, Spielanalyse, Aufnahmen, Zugangsdaten des Servers (`server/.dev.vars`).
