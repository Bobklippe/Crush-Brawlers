# HenSoKai Studio

- `hensokai-logo.png`: Firmenlogo mit durchsichtigem Hintergrund, 1024 × 1024.
- `hensokai-vorspann.mp4`: Animation des Logos mit Ton, 848 × 478, 6,4 Sekunden. Dieselbe Datei liegt als `src/vorspann.mp4` im Spiel.
- `hensokai-stimme.mp3` und `hensokai-musik-ohne-stimme.mp3`: die geflüsterte Stimme (setzt bei 2,6 Sekunden ein) und der übrige Ton einzeln.
- Folgt noch: Symbol und Animation für das Symbol.

Der Vorspann steht in `src/vorspann.ts`, der Film selbst in `index.html`. Browser erlauben Ton erst nach einer Berührung, deshalb kommt davor bei Bedarf ein schwarzer Schirm mit „Tap to start“.

`symbol/`: Entwürfe fürs App-Symbol aus eigenen Figuren und Arenen. Erst `node marke/symbol/vorlagen.mjs`, dann `node marke/symbol/entwuerfe.mjs [nummern]`, Ergebnis in `pruefbilder/symbol/`. Gewählt ist Nummer 11, eingebaut mit `node marke/symbol/entwuerfe.mjs 11 einbau` (alle Größen in `public/`, für runde Android-Symbole eine engere Fassung).
