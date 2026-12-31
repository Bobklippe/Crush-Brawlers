# Klang

- Geräusche und Musik entstehen aus Skripten in `klang/` (mit dem Python von Blender: erst `hole.py`, dann `effekte.py` und je Arena `musik_<arena>.py`, gemeinsame Bausteine in `musik.py`) und landen
  in `public/klang/`. `src/klang/marken.ts` schreibt das Skript selbst.
- Nur eigene Kompositionen. Aufnahmen von Instrumenten und Geräuschen nur mit CC0-Lizenz, jede Quelle steht in `klang/QUELLEN.md`.
- Kampfmusik besteht aus fünf gleich langen Spuren, die `src/klang/ton.ts` je nach vollstem Balken einblendet. Beim Rauswurf spielt nur das
  Schlagzeug weiter, darüber die Belohnungsmelodie. Jede neue Arena bekommt ihr eigenes Stück nach demselben Aufbau, mit einer Klangwelt passend zum Thema der Arena (andere Instrumente und anderer Takt, nicht nur eine andere Melodie).
- **Eigenes Tempo je Arena:** Länge, Schlag und Belohnungsmelodie stehen in `STUECKE` (`src/klang/ton.ts`). Jedes Stück hat seine eigene `<name>-belohnung.mp3`
  über acht Schläge (Vorbild `musik_leuchtturm.py`, Sechsachteltakt mit 112, `musik_dachgarten.py`, geschwungene Achtel mit 176, `musik_traummond.py`, Dreivierteltakt mit 208, `musik_traeger.py`, Breakbeat mit 172, `musik_burgruine.py`, Neunachteltakt mit 138). Passen acht Schläge nicht zum Takt, steht die Zahl in `jubelSchlaege`. Jedes Lied braucht Schwung, auch das ruhigste Thema, und muss trotzdem nach seiner Arena klingen. Steht die Flut, spielt am Leuchtturm alles mit. In der Schwerelosigkeit spielen mindestens die summenden Kinder mit, die Musik wird weicher und hallt nach (`schwebe` in `ton.ts`). Die Burgruine hat eine sechste Spur `burg-nacht` mit Frauenchor, die nur nachts erklingt (`nacht` in `STUECKE` und `ton.ts`).
- **Nachmessen ohne Ohren:** `python werkzeuge/liedpruefung.py <name> <skript>` (Oktavlage, Akkorde, Höhen je Spur), `python werkzeuge/liedmischung.py <name> <Länge> <Schlag>` (Mischungen und Hörprobe zum Verschicken),
  dann `.werkzeuge/moss/umgebung/Scripts/python.exe werkzeuge/liedhoerer.py …` (Prüfmodell CLAP). Mehr als 50 % einer Spur unter 150 Hz ist auf dem Handy nicht zu hören. Anhören müssen es trotzdem die drei.
- `src/klang/geschehen.ts` ordnet jedem Ereignis der Regeln einen Klang zu. Neue Figur, neuer Angriff: Klang mitdenken. Leichte Treffer
  kurz und hell, schwere dumpf und lang, auch auf Handylautsprechern hörbar. Prüfen mit `node werkzeuge/klang.mjs`. Verpasste Musikwechsel holt `halteNach` in `ton.ts` nach.
- **Nie zu spät:** Geräusche und das Lied der Heimat-Arena laden neben den Modellen her, das Menü erscheint erst danach (höchstens 16 s Geduld). Fehlt beim Kampfbeginn noch etwas, wartet die Runde bis zu 8 s mit „Musik lädt …“ (`wartetAufTon` in `main.ts`), online warten die anderen von selbst mit. Lieder liegen gepackt bereit (`halteBereit`), ausgepackt ist immer nur eines, das spart Speicher.
- Im Menü spielt das Lied der gezeigten Arena in ruhiger Fassung (`MENUEHITZE`).
