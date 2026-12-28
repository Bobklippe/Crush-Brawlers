"""Baut die echte Stimme einer Figur für das Spiel. Aufruf: python klang/stimme.py <Ordner aus zuordnung.py mit zuordnung.txt>
Nimmt nur die zugeordneten Töne, unverändert, und schreibt public/klang/stimme-adnaya.mp3 und src/klang/stimmen.ts.
Die Lautstärke (0 bis 100) kommt aus der Zuordnung und gilt im Spiel genauso. Die Aufnahmen selbst bleiben auf dem PC."""
import os
import re
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import bpy  # noqa: E402,F401  (aud gibt es nur zusammen mit bpy)
import aud  # noqa: E402
from baukasten import R, mit_marke, schreibe  # noqa: E402

ordner = os.path.abspath(sys.argv[1])
text = open(os.path.join(ordner, "zuordnung.txt"), encoding="utf-8").read().split("Wunsch:")[0]
rufe = {k: [[int(x) for x in (t + "@70").split("@")[:2]] for t in v.split("+")] for k, v in re.findall(r"(\w+)=([\d@+]+)", text)}
teile, marken, ort = [], {}, 0.0
for nr in sorted({n for l in rufe.values() for n, _ in l}):
    s = aud.Sound.file(os.path.join(ordner, f"{nr:03d}.wav"))
    assert int(s.specs[0]) == R
    x = np.asarray(s.data(), dtype=np.float64).mean(1)
    marken[nr] = (ort, len(x) / R)
    teile += [x, np.zeros(int(0.06 * R))]
    ort += len(x) / R + int(0.06 * R) / R
schreibe("stimme-adnaya.mp3", mit_marke(np.concatenate(teile)[:, None]), 80000)
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "klang", "stimmen.ts"), "w", encoding="utf8", newline="\n") as f:
    f.write("// Erzeugt von klang/stimme.py, nicht von Hand ändern. Je Ruf: Beginn, Länge in Sekunden und Lautstärke von 0 bis 1.\n")
    f.write("export const ADNAYA_RUFE = {\n")
    f.writelines(f"  {k}: [{', '.join(f'[{marken[n][0]:.4f}, {marken[n][1]:.4f}, {v / 100:g}]' for n, v in l)}],\n" for k, l in rufe.items())
    f.write("} as const satisfies Record<string, readonly (readonly [number, number, number])[]>;\nexport type Ruf = keyof typeof ADNAYA_RUFE;\n")
print(len(marken), "Töne für", len(rufe), "Rufe")
