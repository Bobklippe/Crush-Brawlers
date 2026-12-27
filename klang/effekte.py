"""Alle Geräusche in einer Datei. Aufruf: python klang/effekte.py
Schreibt public/klang/effekte.mp3 und src/klang/marken.ts mit Beginn und Länge jedes Klangs."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from baukasten import BLECH, GLOCKE, R, VORLAUF, abkling, band, gleiten, hall, huelle, metall, mit_marke, norm, obertoene, rauschen, saettige, saite, schreibe, wisch, zeit, zufall, zusammen  # noqa: E402

K = {}


def klang(name, x, laut=0.8):
    x = np.asarray(x)
    K[name] = norm(x * huelle(len(x), 0.0008, 0.04), laut)


def knall(d, von, bis, k, dreck, hoch):
    """Der Kern eines Schlags: ein fallender Bauchton und ein kurzer Knacks."""
    t = zeit(d)
    return saettige(gleiten(d, von, bis, 26) * np.exp(-k * t) + band(rauschen(d), 200, hoch) * np.exp(-dreck * t) * 1.6, 1.8)


# Schläge in die Luft
for i in range(3):
    klang(f"schwung{i}", wisch(0.17, 900 + 180 * i, 2300 + 250 * i, 0.5, 0.35), 0.42)
for i in range(2):
    klang(f"wucht{i}", zusammen((wisch(0.34, 260 + 40 * i, 1200, 0.7, 0.5), 0, 1), (wisch(0.3, 1500, 3600, 0.4, 0.5), 0.02, 0.25)), 0.62)
for i in range(2):
    # Onnos Kette rasselt mit
    kette = zusammen(*[(metall(0.07, 2300 + zufall.uniform(-500, 900), BLECH[:5], 60, 0.05), 0.02 + j * 0.028 + zufall.uniform(0, 0.01), 0.3 * zufall.uniform(0.4, 1)) for j in range(8)])
    klang(f"kette{i}", zusammen((wisch(0.3, 300, 1100, 0.7, 0.5), 0, 1), (kette, 0.02, 0.5)), 0.55)

# Treffer: leichte kurz und hell, schwere dumpf und lang
for i in range(3):
    klang(f"leicht{i}", zusammen((knall(0.13, 420 + 40 * i, 150, 34, 70, 6500), 0, 1), (abkling(band(rauschen(0.05), 2500, 9000), 90), 0, 1.1)), 0.66)
for i in range(3):
    klang(f"mittel{i}", hall(zusammen((knall(0.24, 330 + 25 * i, 88, 17, 38, 4200), 0, 1), (abkling(band(rauschen(0.07), 1600, 7000), 55), 0, 0.9)), 0.10, 0.25), 0.8)
for i in range(2):
    bauch = abkling(gleiten(0.65, 170 - 12 * i, 42, 11), 6.5)
    klang(f"schwer{i}", hall(saettige(zusammen((knall(0.4, 260, 58, 9, 22, 3200), 0, 1), (bauch, 0.004, 1.1), (abkling(band(rauschen(0.3), 90, 900), 13), 0.01, 1.2), (abkling(band(rauschen(0.22), 380, 2600), 19), 0, 1.7), (abkling(gleiten(0.25, 900, 260, 30, "voll"), 17), 0, 0.35), (abkling(band(rauschen(0.05), 1800, 8000), 60), 0, 1.4)), 1.9), 0.16, 0.6), 0.95)
# Der Treffer mit vollem Balken: heller Schlag auf Metall, den man sofort erkennt
glanz = zusammen((metall(1.1, 1244, GLOCKE, 4.2), 0, 0.55), (metall(0.9, 1865, GLOCKE, 5), 0.012, 0.35))
klang("voll", hall(zusammen((K["schwer0"], 0, 1.0), (glanz, 0.004, 0.62), (wisch(0.5, 5000, 700, 0.5, 0.1), 0.02, 0.3)), 0.2, 0.9), 0.98)

# Rauswurf: Donnerschlag, und das Licht schießt herein
t = zeit(1.5)
donner = band(rauschen(1.5), 35, 420) * np.exp(-2.6 * t) * (1 + 0.5 * np.sin(2 * np.pi * 9 * t) * np.exp(-3 * t))
klang("hinaus", hall(saettige(zusammen((abkling(gleiten(1.3, 210, 34, 6), 2.8), 0, 1.2), (donner, 0, 2.4), (abkling(band(rauschen(0.12), 1200, 9000), 32), 0, 1.4), (wisch(0.75, 700, 5200, 0.5, 0.15), 0.03, 0.34), (metall(1.2, 622, GLOCKE, 3.4), 0.03, 0.18)), 1.7), 0.22, 1.1), 0.98)
klang("erscheinen", hall(zusammen(*[(metall(0.5, f, GLOCKE[:4], 6), 0.07 * j, 0.5) for j, f in enumerate((587, 740, 880, 1175))], (wisch(0.5, 3500, 900, 0.5, 0.2), 0, 0.3)), 0.3, 0.8), 0.45)

# Bewegung
klang("sprung", zusammen((wisch(0.14, 500, 1300, 0.6, 0.25), 0, 0.8), (abkling(gleiten(0.1, 130, 240, 12), 26), 0, 0.5)), 0.34)
klang("doppelsprung", zusammen((wisch(0.2, 800, 2600, 0.5, 0.25), 0, 0.8), (metall(0.3, 1175, GLOCKE[:3], 13), 0.01, 0.22)), 0.38)
klang("landung", zusammen((abkling(gleiten(0.12, 170, 80, 30), 32), 0, 1), (abkling(band(rauschen(0.1), 150, 1400), 48), 0, 1)), 0.38)
# Holzdielen: zwei dumpfe Kästen klingen nach
klang("hart", hall(zusammen((abkling(gleiten(0.3, 150, 55, 20), 13), 0, 1.2), (abkling(band(rauschen(0.2), 80, 1100), 22), 0, 1.6), (metall(0.2, 196, (1, 1.7, 2.6, 3.9), 22), 0, 0.5)), 0.14, 0.35), 0.72)
for i in range(3):
    klang(f"schritt{i}", zusammen((abkling(gleiten(0.05, 190 + 25 * i, 110, 40), 70), 0, 0.8), (abkling(band(rauschen(0.05), 300, 2200 + 300 * i), 95), 0, 1)), 0.2)
klang("ausweichen", wisch(0.24, 2600, 700, 0.6, 0.2), 0.42)
klang("kante", zusammen((abkling(band(rauschen(0.06), 500, 3000), 60), 0, 1), (metall(0.16, 330, (1, 1.8, 2.7), 28), 0.004, 0.6)), 0.44)

# Verteidigung
klang("schild", zusammen((abkling(obertoene(62, 0.3, 6, 1.3), 11), 0, 0.6), (wisch(0.2, 400, 1500, 0.6, 0.3), 0, 0.6)), 0.36)
for i in range(2):
    klang(f"block{i}", zusammen((metall(0.26, 415 + 40 * i, (1, 1.9, 2.8, 4.1, 5.6), 17), 0, 0.8), (knall(0.14, 260, 120, 30, 60, 3500), 0, 0.7)), 0.62)
klang("perfekt", hall(zusammen((metall(0.9, 1480, GLOCKE, 5), 0, 0.7), (metall(0.8, 2217, GLOCKE[:4], 6), 0.03, 0.4), (K["block0"], 0, 0.5)), 0.22, 0.7), 0.7)
scherben = zusammen(*[(metall(0.3, zufall.uniform(1300, 4800), GLOCKE[:4], 18, 0.03), zufall.uniform(0, 1) ** 2 * 0.55, zufall.uniform(0.15, 0.5)) for _ in range(26)])
klang("schildbruch", hall(zusammen((K["schwer1"], 0, 0.7), (scherben, 0.01, 0.55), (abkling(band(rauschen(0.3), 2500, 11000), 14), 0, 0.7)), 0.2, 0.7), 0.9)
klang("griff", zusammen((wisch(0.1, 700, 1500, 0.6, 0.6), 0, 0.5), (abkling(band(rauschen(0.08), 250, 1800), 45), 0.07, 1.2)), 0.44)
klang("wurf", zusammen((wisch(0.3, 420, 1900, 0.7, 0.4), 0, 1), (abkling(gleiten(0.2, 120, 260, 7), 13), 0, 0.5)), 0.6)
klang("panzer", zusammen((metall(0.4, 233, BLECH, 11), 0, 0.8), (knall(0.25, 210, 70, 17, 45, 2500), 0, 0.9)), 0.74)

# Aufladen: steigt in genau einer Sekunde an, bei Loslassen bricht es ab
t = zeit(1.0)
steigt = np.sin(2 * np.pi * np.cumsum(140 * 2 ** (1.6 * t)) / R)
klang("laden", (saettige(steigt * (1 + 0.6 * np.sin(2 * np.pi * np.cumsum(9 + 20 * t) / R)), 2) * 0.5 + wisch(1.0, 500, 4200, 0.4, 0.95) * 0.5) * (0.25 + 0.75 * t), 0.4)

# Spezialangriffe
klang("ziegel", zusammen((wisch(0.26, 900, 2100, 0.45, 0.25), 0, 0.8), (metall(0.12, 720, (1, 1.6, 2.4, 3.3), 34), 0, 0.5)), 0.5)
klang("ziegelbruch", zusammen(*[(metall(0.1, zufall.uniform(500, 1700), (1, 1.6, 2.4, 3.3), 45), zufall.uniform(0, 1) ** 2 * 0.2, zufall.uniform(0.3, 0.8)) for _ in range(11)], (abkling(band(rauschen(0.16), 500, 5000), 30), 0, 1.3)), 0.6)
klang("licht", hall(zusammen((abkling(gleiten(0.5, 1900, 420, 9, "voll"), 8), 0, 0.35), (abkling(obertoene(69, 0.6, 9, 0.9, vib=0.01), 5), 0, 0.3), (wisch(0.45, 4500, 1200, 0.5, 0.12), 0, 0.7)), 0.25, 0.6), 0.6)
horn = zusammen(*[(obertoene(n, 0.95, 16, 0.75, oeffne=0.35, verstimmt=v) * huelle(int(0.95 * R), 0.05, 0.3), 0, a) for n, v, a in ((38, 0, 1), (38, 9, 0.8), (45, -4, 0.45), (26, 0, 0.7))])
klang("horn", hall(zusammen((saettige(horn * 0.5, 1.4), 0, 1), (wisch(0.8, 200, 900, 0.8, 0.2), 0, 0.35)), 0.3, 1.0), 0.86)
klang("haken", zusammen((metall(0.2, 1560, BLECH[:6], 20), 0, 0.5), (wisch(0.42, 700, 3400, 0.35, 0.7), 0.02, 0.8), (sum(np.roll(abkling(band(rauschen(0.42), 2500, 7000), 120), int(j * 0.022 * R)) for j in range(17)), 0.03, 0.4)), 0.55)
klang("schlittern", band(rauschen(0.46), 500, 3400) * np.interp(np.linspace(0, 1, int(0.46 * R)), [0, 0.12, 0.6, 1], [0, 1, 0.5, 0]), 0.42)
klang("blech", zusammen((metall(0.7, 290, BLECH, 7, 0.02) * (1 + 0.4 * np.sin(2 * np.pi * 17 * zeit(0.7))), 0, 0.8), (abkling(band(rauschen(0.05), 1500, 9000), 70), 0, 0.6)), 0.55)
klang("spiegel", hall(zusammen((metall(0.8, 520, BLECH, 7), 0, 0.7), (metall(0.6, 1568, GLOCKE, 7), 0, 0.5), (wisch(0.3, 900, 3000, 0.5, 0.2), 0.02, 0.6)), 0.2, 0.5), 0.8)
klang("sturm", zusammen((wisch(0.6, 150, 650, 0.8, 0.5), 0, 1), (abkling(gleiten(0.5, 65, 95, 4), 4), 0, 0.7), (K["kette0"], 0.05, 0.5)), 0.66)
klang("falle", zusammen((metall(0.3, 640, BLECH[:6], 16), 0, 0.6), (abkling(gleiten(0.12, 150, 70, 30), 30), 0, 0.8)), 0.5)
klang("explosion", hall(saettige(zusammen((K["schwer0"], 0, 1), (abkling(band(rauschen(0.8), 50, 1500), 6.5), 0, 2.2), (scherben, 0.03, 0.25)), 1.8), 0.2, 0.8), 0.95)
klang("zisch", wisch(0.2, 3500, 1400, 0.5, 0.1), 0.25)

# Ablauf und Menü
klang("zaehl", zusammen((abkling(gleiten(0.22, 240, 92, 24), 15), 0, 1), (abkling(band(rauschen(0.05), 900, 4500), 70), 0, 0.5)), 0.66)
klang("los", hall(zusammen((abkling(gleiten(0.8, 160, 48, 14), 5), 0, 1), (metall(1.6, 147, BLECH, 2.2, 0.01), 0, 0.55), (abkling(band(rauschen(0.5), 1500, 9000), 9), 0, 0.45)), 0.25, 1.1), 0.85)
klang("vorbei", hall(zusammen(*[(metall(1.8, 294, GLOCKE, 1.9), 0.16 * j, 0.8 - 0.2 * j) for j in range(3)], (K["hart"], 0, 0.7)), 0.3, 1.2), 0.8)
klang("klick", zusammen((metall(0.06, 880, (1, 2.1, 3.3), 70), 0, 0.8), (abkling(band(rauschen(0.02), 1500, 6000), 200), 0, 0.5)), 0.24)
klang("meldung", hall(zusammen((metall(0.5, 880, GLOCKE[:4], 7), 0, 0.7), (metall(0.6, 1319, GLOCKE[:4], 7), 0.11, 0.7)), 0.25, 0.6), 0.42)
klang("warnung", zusammen(*[(abkling(obertoene(81, 0.11, 5, 1.2), 14), 0.13 * j, 0.8) for j in range(2)]), 0.3)
# Siegerruf mit dem Anfang des Kampfthemas, in Dur
stimme = lambda n, d: obertoene(n, d, 14, 0.8, oeffne=0.1, vib=0.004) * huelle(int(d * R), 0.02, 0.12)  # noqa: E731
sieg = [(74, 0, 0.3), (78, 0.32, 0.12), (76, 0.45, 0.12), (74, 0.58, 0.12), (81, 0.72, 1.3)]
klang("sieg", hall(zusammen(*[(stimme(n + v, d), b, a) for n, b, d in sieg for v, a in ((0, 1), (-5 if n != 81 else -7, 0.6), (-12, 0.6))], *[(saite(n, 1.6, 0.7), 0.72 + 0.03 * j, 0.7) for j, n in enumerate((50, 57, 62, 66, 69, 74))], (K["los"], 0.72, 1.2)), 0.3, 1.3), 0.8)

if __name__ == "__main__":
    teile, marken, ort = [], {}, 0.0
    for name, x in K.items():
        marken[name] = (ort, len(x) / R)
        luecke = np.zeros(int(0.06 * R))
        teile += [x, luecke]
        ort += (len(x) + len(luecke)) / R
    schreibe("effekte.mp3", mit_marke(np.concatenate(teile)[:, None]), 112000)
    ziel = os.path.join(os.path.dirname(__file__), "..", "src", "klang", "marken.ts")
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    with open(ziel, "w", encoding="utf8", newline="\n") as f:
        f.write("// Erzeugt von klang/effekte.py, nicht von Hand ändern. Beginn nach dem Knacks und Länge in Sekunden.\n")
        f.write(f"export const VORLAUF = {VORLAUF - 0.02:.3f};\nexport const MARKEN = {{\n")
        f.writelines(f"  {n}: [{a:.4f}, {d:.4f}],\n" for n, (a, d) in marken.items())
        f.write("} as const;\nexport type Klang = keyof typeof MARKEN;\n")
    print(len(K), "Klänge")
