# Klang

- Geräusche und Musik entstehen aus Skripten in `klang/` (mit dem Python von Blender: erst `hole.py`, dann `effekte.py`, `musik.py`) und landen
  in `public/klang/`. `src/klang/marken.ts` schreibt das Skript selbst.
- Nur eigene Kompositionen. Aufnahmen von Instrumenten und Geräuschen nur mit CC0-Lizenz, jede Quelle steht in `klang/QUELLEN.md`.
- Kampfmusik besteht aus fünf gleich langen Spuren, die `src/klang/ton.ts` je nach vollstem Balken einblendet. Beim Rauswurf spielt nur das
  Schlagzeug weiter, darüber die Belohnungsmelodie. Jede neue Arena bekommt ihr eigenes Stück nach demselben Aufbau.
- `src/klang/geschehen.ts` ordnet jedem Ereignis der Regeln einen Klang zu. Neue Figur, neuer Angriff: Klang mitdenken. Leichte Treffer
  kurz und hell, schwere dumpf und lang, auch auf Handylautsprechern hörbar. Prüfen mit `node werkzeuge/klang.mjs`. Verpasste Musikwechsel holt `halteNach` in `ton.ts` nach.
