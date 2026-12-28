"""Eigene Musik „Nachtflut“ für Onnos Leuchtturm: schwerer, dunkler Rock mit Orchester in a-Moll. Aufruf: python klang/musik_leuchtturm.py

Aufbau wie klang/musik.py: fünf gleich lange Spuren in demselben Tempo, damit die Belohnungsmelodie an jeder Stelle passt.
Eigen ist der Puls: halbes Tempo mit Riesentrommeln, und die Streicher rollen in langen Bögen auf und ab wie die Brandung."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from baukasten import R, schreibe  # noqa: E402
from musik import AKKORD, TAKTE, TEMPO, Band, bass, daempfer, einer, griff, im_kreis, kraftakkord, lage, lang, lies, note  # noqa: E402

AKKORD.update({"Dm": ("D2", "D", "F", "A"), "E": ("E1", "E", "G#", "B"), "Bb": ("A#1", "A#", "D", "F")})
FOLGE = ["Am", "Am", "F", "F", "Dm", "Dm", "E", "E"] + ["Am", "C", "G", "Dm", "Am", "C", "F", "E"] + ["F", "G", "Am", "C", "F", "G", "E", "E"] + ["Dm", "Dm", "Am", "Am", "Bb", "Bb", "E", "E"]
M_A = "A4 3 C5 1 | B4 1.5 A4 .5 E4 2 | F4 3 A4 1 | G4 1 F4 1 C5 2 | D5 2.5 C5 .5 A4 1 | F4 2 A4 2 | G#4 3 B4 1 | E4 3 - 1"
M_B = "A4 1 E4 .5 A4 .5 C5 2 | G4 1.5 C5 .5 E5 2 | D5 1.5 B4 .5 G4 2 | F4 1 A4 1 D5 2 | C5 1 A4 .5 C5 .5 E5 2 | E5 1 C5 1 G4 2 | A4 1.5 C5 .5 F5 2 | E5 3 - 1"
M_C = "F5 2 E5 1 C5 1 | D5 3 B4 1 | C5 2 B4 1 A4 1 | G4 3 E4 1 | A4 2 C5 1 F5 1 | D5 2 G5 2 | E5 4 | G#4 2 B4 2"
M_D = "D5 3 A4 1 | F4 3 - 1 | E4 3 A4 1 | C5 3 - 1 | D5 2 F5 2 | D5 2 A#4 2 | B4 2 E5 2 | G#4 2 B4 2"
# Riff in Sechzehnteln, mit Luft zwischen den Schlägen, damit es stampft statt zu rennen
RIFF = ((0, 0), (1, 0), (4, 0), (6, 0), (7, 0), (10, 12), (11, 0), (14, 7))
RIFF_B = ((0, 0), (2, 0), (3, 0), (4, 0), (6, 12), (8, 0), (10, 0), (11, 0), (12, 7), (14, 0), (15, 0))


def kampf():
    s = 60 / TEMPO
    takt, grund, streicher, gitarre, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 4, t0 // 8, t0 % 8
        # ---- Schlagzeug: erst schwer im halben Tempo, im Refrain doppelt so schnell ----
        fuell = i == 7
        if i == 0 or (teil == 2 and i == 4):
            takt.leg(einer(M.KRACH), t, 0.5, 0.2, 0.12)
        if teil in (0, 1):
            for wo in (0, 0.75, 2.75) if i % 2 == 0 else (0, 1.5, 2.5, 3.25):
                takt.leg(einer(M.KICK), t + wo, 0.95, 0, 0.05, 0.002)
            takt.leg(einer(M.SNARE), t + 2, 0.9, 0, 0.4, 0.003)
            for j in range(8):
                takt.leg(einer(M.GLOCKE if teil and j % 2 == 0 else M.ZU), t + j / 2, 0.26 if j % 2 == 0 else 0.16, 0.3, 0.08)
            if i % 2 and not fuell:
                takt.leg(einer(M.TOMS[2]), t + 3.5, 0.6, -0.2, 0.25)
                takt.leg(einer(M.TOMS[1]), t + 3.75, 0.5, 0.1, 0.25)
        elif teil == 2:
            for wo in (0, 0.75, 1.5, 2, 2.75, 3.5):
                takt.leg(einer(M.KICK), t + wo, 0.92, 0, 0.04, 0.002)
            for wo in (1, 3) if not fuell else (1,):
                takt.leg(einer(M.SNARE), t + wo, 0.85, 0, 0.28, 0.003)
            for j in range(4):
                takt.leg(einer(M.AUF), t + j, 0.34, 0.3, 0.08)
        else:
            # Nur Trommeln: Die Flut zieht sich zurück, holt Luft und kommt wieder
            for j, (wo, was) in enumerate(((0, 2), (0.75, 2), (1.5, 1), (2, 2), (2.75, 1), (3, 0), (3.5, 1))):
                takt.leg(einer(M.TOMS[was]), t + wo, 0.72 if j in (0, 3) else 0.5, 0.4 - 0.4 * was, 0.3)
            takt.leg(einer(M.KICK), t, 0.95, 0, 0.05)
            if i >= 4:
                takt.leg(einer(M.KICK), t + 2, 0.9, 0, 0.05)
            if i >= 6:
                for j in range(16):
                    takt.leg(einer(M.WIRBEL), t + j / 4, 0.16 + 0.5 * ((i - 6) * 16 + j) / 32 + (0.12 if j % 4 == 0 else 0), 0, 0.2)
        if fuell and teil < 3:
            for j, (wo, was) in enumerate(((2.5, 0), (2.75, 0), (3, 1), (3.25, 1), (3.5, 2), (3.75, 2))):
                takt.leg(einer(M.TOMS[was]), t + wo, 0.6 + 0.04 * j, 0.35 - 0.35 * was, 0.25)
        # ---- Bass und gedämpfte Gitarre ----
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        g = griff(a)
        if teil < 2:
            for j, (sech, v) in enumerate(RIFF if teil == 0 else RIFF_B):
                grund.leg(bass(w + v, 0.09 if sech % 2 else 0.17), t + sech / 4, 0.64, 0, 0.02, 0.002)
                grund.leg(daempfer(g + v, j % 3), t + sech / 4, 0.44 if sech % 4 else 0.58, 0, 0.06, 0.002)
        elif teil == 2:
            for j in range(16):
                if j % 4 != 3:
                    grund.leg(bass(w + (12 if j == 14 else 0), 0.09), t + j / 4, 0.6, 0, 0.02, 0.002)
                    grund.leg(daempfer(g, j % 3), t + j / 4, 0.5 if j % 4 == 0 else 0.36, 0, 0.06, 0.002)
        else:
            grund.leg(bass(w, 1.7 * s), t, 0.6, 0, 0.03)
            grund.leg(bass(w, 1.7 * s), t + 2, 0.5, 0, 0.03)
            if i % 2 == 0:
                grund.leg(kraftakkord(g, 7.6 * s, 0), t, 0.32, 0, 0.25)
        # ---- Streicher: Bögen, die in zwei Takten auf- und absteigen und dabei an- und abschwellen ----
        hoch, tief = lage(a, 62), lage(a, 50)
        treppe = [tief[0], tief[1], tief[2], hoch[0], hoch[1], hoch[2], hoch[3], hoch[2]]
        for j in range(16):
            q = (j + (i % 2) * 16) / 32
            welle = np.sin(np.pi * q) ** 0.8
            n = treppe[j % 8] if i % 2 == 0 else treppe[7 - j % 8]
            v = (0.24 + 0.34 * welle) * (1.15 if j % 4 == 0 else 1)
            streicher.leg((M.VL if n >= 60 else M.VA).spiele(n, 0.3), t + j / 4, v, -0.5 + 0.9 * q, 0.35, 0.008)
            if j % 2 == 0:
                streicher.leg(M.VC.spiele(tief[0] - 12, 0.35), t + j / 4, v * 0.8, 0.1, 0.25, 0.008)
        streicher.leg(lang(M.VCLANG, tief[0] - 12, 3.9 * s, 0.3, 0.3), t, 0.4, 0.25, 0.35)
        streicher.leg(lang(M.VLLANG, hoch[1], 3.9 * s, 0.6, 0.4), t, 0.20, -0.3, 0.5)
        # ---- Gitarrenwand ----
        schlaege = {0: ((0, 1.9), (2, 0.7), (2.75, 1.1)), 1: ((0, 1.4), (1.5, 1.4), (3, 0.9)), 2: ((0, 0.7), (0.75, 0.7), (1.5, 1.4), (3, 0.9)), 3: ((0, 3.9),)}[teil]
        for wo, d in schlaege:
            for seite in (-1, 1):
                gitarre.leg(kraftakkord(g, d * s * 0.97, seite), t + wo, 0.42, 0.85 * seite, 0.12, 0.012)
        # ---- Wild: Riesentrommeln, Bläserstöße, durchlaufende Becken ----
        for j, wo in enumerate((0, 1, 1.5, 2, 3, 3.25, 3.5, 3.75) if i % 2 else (0, 0.75, 1.5, 2, 2.75, 3.5)):
            wild.leg(einer(M.RIESE), t + wo, 0.66 if wo in (0, 2) else 0.42, 0.35 * (-1) ** j, 0.35)
        for j in range(16):
            wild.leg(einer(M.ZULEISE), t + j / 4, 0.2 if j % 2 else 0.28, -0.4, 0.05)
        if i % 2 == 0:
            wild.leg(einer(M.CHINA), t + 2, 0.28, -0.4, 0.15)
        for wo in ((0, 2.75) if teil < 2 else (0, 0.75, 1.5, 3)):
            for k, n in enumerate(lage(a, 50)[:3]):
                wild.leg(M.POSKURZ.spiele(n, 0.24, 0.08), t + wo, 0.27, 0.25 * (k - 1), 0.35, 0.004)
        if i == 7:
            x = M.SCHWELLER[:int(4 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.5, 0.2, 0.2)
    # ---- Melodie: tiefe Hörner und Posaunen bei den Gitarren, Trompeten und Geigen erst bei „wild“ ----
    for text, ab in ((M_A, 0), (M_B, 32), (M_C, 64), (M_D, 96)):
        for t, n, d in lies(text, ab):
            gitarre.leg(lang(M.HORN, n - 12, d * s * 0.96, 0.03, 0.15), t, 0.64, -0.25, 0.45)
            gitarre.leg(lang(M.POS, n - 12, d * s * 0.96, 0.03, 0.15), t, 0.50, 0.25, 0.4)
            wild.leg(lang(M.TRP, n if n < 78 else n - 12, d * s * 0.94, 0.02, 0.1), t, 0.48, 0.15, 0.4)
            wild.leg(lang(M.VLLANG, n + 12 if n < 75 else n, d * s * 0.97, 0.03, 0.12), t, 0.36, -0.35, 0.5)
    return {"takt": takt.mische(-17.5, 1.1, 30, 0.35, 0.25), "grund": grund.mische(-19, 0.6, 36, 0.35, 0.4), "streicher": streicher.mische(-21.5, 1.9, 70, 0.3, 0.2),
            "gitarre": gitarre.mische(-19.5, 1.4, 90, 0.6, 0.4), "wild": wild.mische(-19.5, 1.6, 40, 0.3, 0.3)}


if __name__ == "__main__":
    M.baue()
    spuren = kampf()
    print("Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"turm-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
