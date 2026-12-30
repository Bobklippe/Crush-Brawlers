# Werkzeuge

Neues Werkzeug oder neue Funktion: hier eintragen, im selben Arbeitsschritt.

## Gemeinsamer Aufbau, gilt für jedes neue Werkzeug

- Unten links ein Aufklappmenü mit allen Arenen oder Figuren und „Zum Spiel“ am Ende (`MENUE` und `amMenue` in `src/werkbank.ts`, Wunsch vom 30.12.2026: weniger Knöpfe, mehr Bild), rechts oben die Werkzeuge, dazu eine Leiste mit Griff zum Ziehen und Zuklappen: quer rechts, hochkant unten. Griff und Stil: `src/werkbank.ts`, `src/werkbank.css`.
- Jedes Textfeld bekommt ein Mikrofon (`mitMikrofon`). Was jemand geschrieben hat, bleibt auf dem Gerät gespeichert, bis es abgeschickt ist.
- **Immer hochkant und quer prüfen:** `node werkzeuge/werkbank.mjs [arena|figur|klang|liste]`, dauert lange, im Hintergrund starten und dabei keine Quelldateien ändern. Bilder in `pruefbilder/bank_*`. Neues Werkzeug dort eintragen.

## Charaktereditor (`diashow.html?figur=tilda|onno|adnaya|kai|sojina`)

- **Ein Editor für alles (seit 30.12.2026):** Unter „Bauen“ stellt man vorhandene Teile zu eigenen Skins zusammen, speichert beliebig viele (Spieler zehn je Figur) und legt dem Clan Ideen für neue Teile vor (`skin.ts`). Den früheren Reiter „Mischen“ gibt es nicht mehr, alte Mischungen werden beim ersten Öffnen zum Skin „Meine Mischung“.
- **Eigene Skins im Spiel:** `src/skins.ts` speichert sie in der Datenbank des Browsers (nur auf diesem Gerät). Der Code, zum Beispiel `Bart_J.Oberteil_I.Farbe_idee1`, nennt nur, was anders ist. `src/bild/skinmodell.ts` lädt dafür das Modell des Editors erst bei Bedarf, hängt fehlende Knochen an und verschmilzt alle Teile zu einem Netz. Das geht, weil Spiel- und Editormodelle dasselbe Skelett in derselben Ruhehaltung haben: **das muss bei jedem neuen Export so bleiben.** Wechseln in der Charaktersammlung (`maleSkins` in `src/sammlung.ts`). Online geht der Code über `#hallo`, `#setze` und `start` an alle. „Skin bauen“ in der Sammlung sieht bisher nur der Clan HenSoKai, weil der Editor nur deutsch ist.
- **Ein Editor, zwei Rechte:** Jeder Spieler kommt über „Umbauen“ in der Charaktersammlung hinein, sieht nur Teile zum Antippen (Bilder, deutsch und englisch), Farben, Leuchtspur, Geschosse und hat zehn Speicherplätze je Figur (`PLAETZE` in `src/skins.ts`). Der Clan HenSoKai (`src/team.ts`) sieht zusätzlich alles mit der Klasse `nurteam`: Entwürfe A, B, C …, ungebaute Ideen, Textfeld mit Diktat und Bild, Licht und Teilchen, „Dem Clan vorschlagen“, und speichert unbegrenzt. `&spieler` in der Adresse zeigt die Sicht der Spieler.
- **Teilebilder:** Nach jedem neuen Teil `node werkzeuge/teilebilder.mjs [figur]`, sonst fehlt die Kachel (`public/teile/`).
- **Leuchtspuren und Geschosse:** je Figur fünf in `src/bild/spurstil.ts`, Namen in `vorschlaege.ts` (`spur`, `wurf`), im Skin-Code `Spur_idee0` und `Wurf_idee0`. Beim Zeichnen eines Geschosses `teilchen.stil` setzen und danach leeren, dann färbt sich alles Leuchtende um. Prüfen: `node werkzeuge/spuren.mjs [figur]`.
- **Grundskins für alle:** Freigegebene Skins aus der Wunschliste macht `node werkzeuge/grundskin.mjs <textdatei> "<deutsch>" "<englisch>"` zu fertigen Skins (`src/grundskins.json`, Bild in `public/skins/`). Das Werkzeug sagt, welche gewünschten Teile noch kein Modell haben: erst bauen, dann noch einmal aufrufen. Alle sehen sie in der Charaktersammlung, im Editor stehen sie als „Vorlage“ zum Umbauen.
- **Prüfen:** `node werkzeuge/skins.mjs [figur …]` (bauen, speichern, tragen, Sammlung, Kampf), `node werkzeuge/skinonline.mjs` (zwei Geräte), Tests „eigene Skins“ in `tests/anprobe.test.ts`.
- Zeigt Entwürfe mit Buchstaben, mischbar je Teil, mit Bewegungen, Zoom und Farben. Code: `src/diashow/` (`sammlung.ts` alle Entwürfe, Namen und die gewählte Mischung in `gewaehlt`, `buehne.ts` Bild, `main.ts` Bedienung). Prüfen mit `node werkzeuge/diashow.mjs`.
- Entwürfe entstehen aus Skripten und lassen sich jederzeit neu bauen: Köpfe `blender/koepfe.py`, `onno_koepfe.py`, `adnaya_koepfe.py`, Kleidung dazu `tilda_teile.py`, `onno_teile.py`, `adnaya_teile.py` (A ist immer der Stand im Spiel, die Grenzen der Teile stehen als `ab("Oberteil")` in der Grundfigur; exportiert wird immer hiermit, die `…koepfe.py` allein würde die Kleidung verlieren), ganze Figuren `papakai_teile.py` und `papakai_ausruestung.py` (Beepbob, Kürzel `kai`), `sojina_teile.py`. Fertige Modelle: `public/modelle/koepfe*.glb`, `entwuerfe-*.glb`. Entwürfe nie löschen, auch nicht gewählte.
- Im Modell heißen die Netze `<Teil>_<Buchstabe>`, danach richtet sich der Editor. Kleidung steht in `sammlung.ts` als `kleid(...)`: Die Seiten der Köpfe zeigen sie wie im Spiel, neue Stücke gibt es unter „Mischen“. „Farbe“ sind dort die acht Farbdesigns aus dem Spiel (`faerbe` in `buehne.ts`).
- **Jede neue Figur bekommt von Anfang an getrennte Teile:** Gesicht, Haare, Kopfschmuck oder Helm, Oberteil, Unterteil, Schuhe, Waffe, Farbe, je nach Figur mehr. Oberteil und Unterteil immer getrennt, und jedes Oberteil muss zu jedem Unterteil passen (gleiche Naht an der Taille, unter Röcken eine Hose, nie nackte Haut). Vorbild: `sojina_teile.py`. Schnittmusterkasten für Kleidung mit gemeinsamer Naht: `blender/kleidteile.py` (Rumpf, Rohr, Naht, Saum, Knopf, Strick, Schuh, dazu `teile_bilder` und `teile_export`).
- **Abschnitte:** `src/diashow/abschnitte.ts` ist die eine Liste für alle Figuren. Hauptabschnitte ohne Varianten zeigt der Editor mit „Wünschen“. Ein neuer Abschnitt dort erscheint sofort bei jeder Figur, danach die Varianten für alle Figuren in Blender bauen.
- **Skin-Editor:** „Skin entwerfen“ in der Leiste (`src/diashow/skin.ts`). Name, Thema und je Abschnitt ein Wunsch, landet unter „Skins“ in der Wunschliste. Eigene Skins lassen sich von dort wieder öffnen und ändern, fremde dienen als Vorlage. Geht als lesbarer Text hin und zurück (`alsText`, `ausText`).
- **Fünf Vorschläge je Abschnitt, Pflicht:** `src/diashow/vorschlaege.ts`, für jede Figur, jeden Abschnitt und jeden weiteren Skin, immer im Stil des Skins. Fehlt etwas, meldet es `tsc`. Es sind Ideen in Worten, gebaut wird, was die drei freigeben.
- **Anprobe:** Gewählte Vorschläge und alle Teile aus der Dia-Show erscheinen im Charaktereditor sofort an der Figur (`src/diashow/anprobe.ts`, Farben `farbideen.ts`). Vorschläge ohne Modell sind nur umrandet und sagen das auch. **Neues Teil gebaut: in `GEBAUT` eintragen**, aber nur, wenn es wirklich zeigt, was der Vorschlag sagt. Prüfen mit `node werkzeuge/anprobe.mjs [figur]` (Bogen je Figur, mit `ALLES=1` auch die Teile der Dia-Show) und `tests/anprobe.test.ts`.
- **Einzelteile für Skins bauen:** Vorbild `blender/sojina_skins.py`: je Teil eine Funktion mit `@neu("Krone", "I")`, Buchstaben ab I, damit sie nicht mit ganzen Entwürfen (A bis H) verwechselt werden. `Ruecken` und `Extra` sind eigene Netze, A heißt dort „nichts, wie im Spiel“ (`kleid: true` in `sammlung.ts`). Neue schwingende Ketten zusätzlich in `SOJINAS_SKINS` (`src/bild/weich.ts`), sie gelten nur, wenn das Modell sie hat. Feste Farben wie Gold oder Bronze: `GOLD`, `BRONZE`, `SILBER`, `EISEN` statt Farbplatz. Danach `python blender/sojina.py export`, dann `node werkzeuge/traeger.mjs packe entwuerfe-sojina`. **Tilda** genauso in `blender/tilda_skins.py` (`python blender/tilda_teile.py export`, `packe koepfe`), Vorbild für Onno und Adnaya, die denselben Aufbau haben: Ketten mit `knochen(…)`, in `weich.ts` `TILDAS_SKINS`, in `sammlung.ts` `mitSkins` und `zubehoer`. Damit Halstuch und Zöpfe auf dem Gepäck liegen statt hindurchzugehen, hat jedes Rückenteil eigene Kugeln (`TILDAS_GEPAECK`, `gepaeck` in `Weiches`). Gepäck beginnt erst hinter dem Hammer (y ab .185).
- **Onno** ist genauso fertig: `blender/onno_skins.py`, Export `python blender/onno_teile.py export`, `packe koepfe-onno`, Ketten in `ONNOS_SKINS`. Offen sind Adnaya und Beepbob.
- **Nahaufnahmen:** `node werkzeuge/skinteile.mjs sojina helm Krone_I:25:0.08:4 Krone_I+Haare_J:180:0.08:4` (Teile, Winkel, Höhe, Zoom, Bewegung) macht einen Bogen in `pruefbilder/`. Jedes Teil von vorn, von der Seite und von hinten ansehen, dazu bunte Mischungen rennend.
- **Licht und Effekte:** `src/diashow/wirkung.ts`, je fünf zum Auswählen mit Vorschau aus den Teilchen des Spiels: Leuchten, Teilchen, Schlageffekte. Gibt es bisher nur im Editor, noch nicht im Kampf.
- Neuer Teil im Editor: Netze in Blender benennen, Zeile unter `teile` in `sammlung.ts`, alte gespeicherte Mischungen in `main.ts` umrechnen (Beispiel: `Kleid` wurde zu `Oberteil` und `Unterteil`).
- Eine Auswahl liegt bis zum Abschicken nur im Browser des Geräts. Abgeschickte Post holt `node .werkzeuge/post.mjs warte` ab. Sofort in den Steckbrief der Figur schreiben, nach dem Einbau auch in `gewaehlt`.

**Beide Editoren im Spiel:** Im Clan-Fenster oben stehen für den Clan HenSoKai die Knöpfe „Arena-Editor“ und „Charaktereditor“ (`istTeam` in `src/clan.ts`, gleiche Regel wie `istFirma` im Server). Die Adressen selbst sind offen, nur das Abschicken prüft der Server.

**Wunschliste:** Wünsche aus beiden Editoren landen in einer gemeinsamen Liste im Clan-Fenster (`src/wunschliste.ts`, `wunsch` in `server/liste.js`). Alle im Clan HenSoKai sehen alles, jeder ändert und löscht seine eigenen, der Clan-Chef alle. Nur der Chef gibt frei, erst dann kommt ein Wunsch in den Briefkasten, den `post.mjs` abholt. Der Server prüft das, auch dass der Chef den neuesten Text gesehen hat. Prüfen mit `node werkzeuge/wunschliste.mjs` (nur lokal). Drei Reiter: Allgemein (Wunsch direkt in der Liste schreiben, kommt als „Allgemeiner Wunsch: …“ an), Arenen, Figuren.

**Antworten:** Unter jedem freigegebenen Wunsch stehen Claudes Meldungen untereinander, sichtbar für das ganze Team. **Zu jeder Post melden, wenn die Arbeit beginnt, bei wichtigen Zwischenständen und wenn sie online ist (dann mit `fertig`):** `node werkzeuge/antwort.mjs <Postnummer> "Deutsch" "English" [fertig]`, wirkt sofort. Den Haken „Erledigt“ setzen und nehmen auch Verfasser und Clan-Chef von Hand, solche Wünsche stehen in einem eigenen Bereich. Kurz und in einfachen Worten: was gebaut ist, wo man es findet, was noch fehlt.

**Diktieren:** `src/diktat.ts` setzt mit `mitMikrofon(textarea)` ein Mikrofon in jedes Wunschfeld. Zuerst schreibt Whisper (`whisper-large-v3-turbo` über Cloudflare Workers AI, `diktat` in `server/raum.js`), höchstens zwei Minuten am Stück. Kostenlos sind gut 210 Minuten am Tag für das ganze Spiel, ein gemeinsamer Topf mit Grenze bei 195 (`DIKTAT_ALLE` in `liste.js`). Ist er leer, übernimmt von selbst die Spracherkennung des Browsers bis zum nächsten Tag (2 Uhr Sommerzeit, 1 Uhr Winterzeit). Aufnahmen werden nirgends gespeichert. Neue Eigennamen in `NAMEN_DE` eintragen, dann schreibt Whisper sie richtig. Prüfen mit `node werkzeuge/diktat.mjs <wav> <txt>`, die Datei spricht eine Windows-Stimme.

**Bilder in Wünschen:** Jedes Feld mit Mikrofon hat auch einen Bildknopf (`src/bilder.ts`), dazu Einfügen und Hineinziehen. Im Text steht `[Bild 12]`. Der Browser verkleinert auf höchstens 1280 Punkte und zeichnet neu, dadurch fallen Ort und Kameradaten weg. Der Server (`wunschbild` in `server/liste.js`) zeigt sie nur dem Team, der Werkstatt erst nach der Freigabe. `node .werkzeuge/post.mjs` legt sie nach `.werkzeuge/wunschbilder/`, einzeln mit `post.mjs bild 12`. Prüfen: `node werkzeuge/wunschbild.mjs`.

**Während einer langen Prüfung weiterbauen:** `npm run fertig`, `docs/` nach `pruefbilder/kopie` kopieren, `node werkzeuge/kopie.mjs pruefbilder/kopie 4201`, dann `SEITE=http://localhost:4201/Crush-Brawlers/ node werkzeuge/werkbank.mjs`. Nicht `vite preview` nehmen, das weist den Prüfbrowser ab. Nie zwei Prüfungen zugleich, beide brauchen denselben Testclan.

## Klang-Editor (`klang.html#figur|bewegung`)

- Jede Bewegung jeder Figur in 3D, vorgeführt von den echten Regeln (`src/klangschau/zuege.ts`). Die Liste entsteht aus `src/anleitung.ts` und `ALLGEMEIN`, neue Figuren und Angriffe erscheinen von selbst. `tests/klangschau.test.ts` prüft, dass jede Bewegung wirklich vorkommt.
- Je Bewegung zwei Klänge. Quelle: Vorschläge, Mikrofon, Ton- oder Videodatei. Dazu Schnittgriffe, Lautstärke, Tonhöhe, Einsatz (früher oder später), Textfeld. Gespeichert im Browser, Aufnahmen in dessen Datenbank.
- **Vorschläge:** `public/klangvorschlaege/<figur>.mp3` und `.json`, je Bewegung fünf, erzeugt mit `klang/erfinde.py` (freies Modell, liegt nur lokal in `.werkzeuge/moss`). Unter `*` steht, was es bei jeder Bewegung gibt: Adnayas 72 echte Aufnahmen (`klang/vorhandene.py`). Für sie werden keine Klänge erfunden.
- **Eigene Aufnahmen** gehen erst beim Abschicken mit, zugeschnitten als WAV (`wunschton` in `server/liste.js`). Hören kann sie nur das Team, die Werkstatt erst nach der Freigabe durch den Clan-Chef. `node .werkzeuge/post.mjs` legt sie nach `.werkzeuge/wunschtoene/`, einzeln mit `post.mjs ton 17`. „Nur als Vorlage“ (`m`): mit `klang/erfinde.py --vorlage` einen fertigen Klang daraus machen. „Genau so“: direkt zuteilen. Ins öffentliche Spiel kommt nur, was freigegeben und zugeteilt ist.
- **Fertige Fassungen zurück in den Editor:** Zu einem freigegebenen Wunsch mit Vorlage oder nur Text fünf Klänge machen (`klang/erfinde.py --vorlage …` oder `--text …`, `--aus <Ordner>`), dann `node .werkzeuge/post.mjs fassungen <Postnummer> <figur> <bewegung> <Ordner> [Namen …]`. Sie liegen wie Aufnahmen beim Team auf dem Server (Tafel `fassung`), nie im Repository, und stehen im Editor bei der Bewegung als „für euch gemacht“. Je Bewegung bleiben die letzten 15. Wählt das Team eine und gibt sie frei, holt `post.mjs` sie als normalen Ton. Prüfung des ganzen Weges: `node werkzeuge/fassungen.mjs`.
- **Berichtigen vor der Freigabe:** Verfasser und Clan-Chef öffnen einen Klang-Wunsch aus der Liste und ändern Auswahl, Schnitt, Lautstärke und Text.
- **Ins Spiel:** freigegebenen Wunsch mit `python klang/zuteilen.py '<Zeile ab #{>'` einbauen. Schreibt `klang/zuteilung.json`, `public/klang/zuege.mp3`, `src/klang/zuege.ts`. Im Kampf wählt `spieleZug` (`src/klang/ton.ts`) zufällig, bei schneller Wiederholung sicher den anderen, mit leicht wechselnder Tonhöhe.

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
| `werkzeuge/arbeit.mjs ["Deutsch\|Englisch" …] [leer]` | Kasten „In Bearbeitung“ im Clan-Fenster, nur für das Team. **Zu Beginn und am Ende jeder Arbeit an Arena, Figur oder Editor setzen**, wirkt sofort ohne Veröffentlichung. Ohne Angabe lesen, `pruefe` testet lokal mit Bildern |
| `werkzeuge/anleitungen.mjs [arena,figur,skin,klang,liste]` | bebilderte Anleitungen für alle Editoren zum Verschicken, nach `.werkzeuge/anleitungen/`. Führt jeden Schritt wirklich aus. Nach jeder Änderung an einem Editor neu laufen lassen und ansehen |
| `werkzeuge/balance/ursache.mjs <figur> [Kämpfe]` | woher kommt die Stärke einer Figur: ändert je eine Eigenschaft und misst neu. Vorher `balance.mjs plan`, das bündelt den Rechenkern |
| `werkzeuge/tempo.mjs`, `kosten.mjs` | Bilder pro Sekunde, Aufwand der Bildteile |
| `werkzeuge/rechenzeit.mjs` | Welche Funktionen den Prozessor je Bild am meisten kosten, geht auch bei belegter Grafikkarte |
| `werkzeuge/<arena oder figur>.mjs`, `szenen.mjs`, `etagen.mjs` | Prüfbilder aus dem laufenden Spiel |
| `werkzeuge/handgelenk.mjs [figur …] [alles]` | misst Handgelenke und Waffenhaltung aller Bewegungen an den fertigen Modellen. Nach jeder neuen oder geänderten Bewegung laufen lassen |
| `.werkzeuge/hgprobe.py <figur> <bewegung>` | dasselbe je Einzelbild, ohne Modell zu bauen |
| `.werkzeuge/tippen.mjs` | tippt im Skinnamen in der Technik von Safari, Firefox und Chrome (`PLAYWRIGHT_BROWSERS_PATH=.werkzeuge/browser`) |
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

## Hauptmenü und Menüs

- **Figur in ihrer Arena:** Im Menü steht die gewählte Figur wirklich in ihrer Heimat-Arena (`HEIMAT` in `src/bild/welt.ts`), die Kamera wiegt sich um sie. Platz und Blickrichtung je Arena stehen in `STANDPLATZ` (`src/bild/kamerafahrt.ts`), jede neue Arena braucht dort einen Eintrag mit möglichst markanten Punkten im Hintergrund: Kandidaten vergleichen mit `node werkzeuge/standplatz.mjs <figur> "<x,y,seite,hoch>;…"`, alle Figuren zeigen mit `node werkzeuge/fahrt.mjs`. Arena und Figur werden mit derselben Kamera getrennt gezeichnet, abgedunkelt wird nur das Arenabild (`kulisse` in `nachbearbeitung.ts`, die beiden Zahlen in `mix`). Beim Antippen einer Figur wechseln Arena und Lied sofort, dafür holt `waermeVor` alle Heimat-Arenen im Hintergrund, außer auf Stufe „niedrig“ und bei Datensparen.
- **Zurück-Knopf:** Jedes Menü und jedes Fenster bekommt `zurueckKnopf` aus `src/zurueck.ts` als letztes Kind. Er sitzt immer oben links am Bildschirm, auf kleinen Bildschirmen nur als Pfeil (`--rueck` hält den Platz frei). Unterseiten gehen erst einen Schritt zurück. Prüfen: `node werkzeuge/zurueck.mjs`. In den Editoren setzt ihn `amMenue` (`src/werkbank.ts`) von selbst.
- **Spiel verlassen:** `src/verlassen.ts`. Browser erlauben das Schließen nur bei installierten Apps, sonst kommt ein Abschiedsbild und das Spiel ruht.
- **Wunschliste:** Jeder Wunsch ist eingeklappt eine Zeile aus Stichwort und Kurzfassung. Bei jedem neuen freigegebenen Wunsch als Erstes die Kurzfassung setzen: `node werkzeuge/antwort.mjs <Postnummer> kurz "Stichwort|Kurzfassung" "Keyword|summary"`. Ohne sie bildet `src/wunschkurz.ts` selbst eine.
