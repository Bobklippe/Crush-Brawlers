# Crush Brawlers

Ein eigenes Plattform-Kampfspiel im Browser, für Handy und PC. Im Moment steht der erste Schritt:
Tilda, die Dachdeckerin, läuft und springt durch den Dachgarten im Sturm.

**Spielen:** https://bobklippe.github.io/Crush-Brawlers/

## Entwickeln

```
npm ci
npm run dev      # Spiel starten
npm test         # Spielregeln prüfen
npm run fertig   # Tests und fertige Fassung nach docs/, die GitHub Pages ausliefert
```

Modelle neu erzeugen (Python-Paket `bpy` nötig):

```
python blender/tilda.py export
python blender/arena.py
```

Prüfbilder, Bedienung und Bildrate im laufenden Spiel: `werkzeuge/pruefbilder.mjs`, `werkzeuge/bedienung.mjs`, `werkzeuge/tempo.mjs`.

Schriften: Bowlby One und Barlow Condensed (SIL Open Font License).
