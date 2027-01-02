"""Packt die Rufe beim Gepacktwerden und beim Verlieren eines Lebens für das Spiel. Aufruf (Python von Blender): python klang/rufe.py
Nimmt sie aus public/klangvorschlaege (Bewegungen `gepackt` und `verlust`, gemacht von klang/erfinde.py, Texte in vorschlaege.json) und schreibt
public/klang/stimme-rufe.mp3 und src/klang/rufe.ts. Adnaya fehlt mit Absicht, sie ruft nur mit ihren echten Aufnahmen (stimme.py)."""
import json
import os
import sys

import numpy as np

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import bpy  # noqa: E402,F401  (aud gibt es nur zusammen mit bpy)
import aud  # noqa: E402
from baukasten import R, mit_marke, schreibe  # noqa: E402

VOR = os.path.join(HIER, "..", "public", "klangvorschlaege")
# Je Figur und Anlass: Nummer des Vorschlags und Lautstärke. `schreck` beim Zupacken, `lustig` solange er oben zappelt
VERLUST = {"tilda": (0, 1, 2), "onno": (0, 2, 3), "kai": (0, 1, 4), "sojina": (0, 1, 2)}
AUSWAHL = {f: {"schreck": [(0, .9), (1, .9), (2, .9)], "lustig": [(3, .75), (4, .75)], "verlust": [(n, 1) for n in VERLUST[f]]} for f in VERLUST}

teile, ort, zeilen = [], 0.0, []
for f, arten in AUSWAHL.items():
    s = aud.Sound.file(os.path.join(VOR, f + ".mp3")).resample(R, 3)
    ton = np.asarray(s.data(), dtype=np.float64).mean(1)
    um = int(np.argmax(np.abs(ton[:int(0.09 * R)]) > 0.4)) - int(0.02 * R)      # der Knacks steht bei 0,02 s, MP3 kann ihn verschieben
    liste = json.load(open(os.path.join(VOR, f + ".json"), encoding="utf8"))
    felder = []
    for art, wahl in arten.items():
        stellen = []
        for nr, laut in wahl:
            e = liste["verlust" if art == "verlust" else "gepackt"][nr]
            a = max(0, int(e["ab"] * R) + um)
            x = ton[a:a + int(e["dauer"] * R)].copy()
            n = min(len(x) // 4, int(0.012 * R))
            x[-n:] *= np.linspace(1, 0, n)
            stellen.append(f"[{ort:.4f}, {len(x) / R:.4f}, {laut:g}]")
            teile += [x, np.zeros(int(0.06 * R))]
            ort += len(x) / R + int(0.06 * R) / R
        felder.append(f"{art}: [{', '.join(stellen)}]")
    zeilen.append(f"  {f}: {{ {', '.join(felder)} }},\n")
schreibe("stimme-rufe.mp3", mit_marke(np.concatenate(teile)[:, None]), 80000)
with open(os.path.join(HIER, "..", "src", "klang", "rufe.ts"), "w", encoding="utf8", newline="\n") as d:
    d.write("// Erzeugt von klang/rufe.py, nicht von Hand ändern. Je Figur und Anlass: Beginn, Länge in Sekunden und Lautstärke von 0 bis 1.\n")
    d.write("export type Packruf = 'schreck' | 'lustig' | 'verlust';\ntype Stellen = readonly (readonly [number, number, number])[];\n")
    d.write("export const FIGURENRUFE: Readonly<Record<string, Readonly<Record<Packruf, Stellen>>>> = {\n" + "".join(zeilen) + "};\n")
print(sum(len(w) for a in AUSWAHL.values() for w in a.values()), "Rufe")
