"""Eigene Musik „Mitternachtsreigen“ für Sojinas Burgruine: ein alter keltischer Tanz, der nachts zum Rock erwacht, e-Dorisch mit harmonischem Moll. Aufruf: python klang/musik_burgruine.py

Aufbau wie klang/musik.py: fünf gleich lange Spuren in demselben Tempo. Eigen sind Harfe, tanzende Geige mit Vorschlägen, der Bordun aus leeren Quinten und die Rahmentrommel.
Dorisch (mit cis) klingt alt und geheimnisvoll, das dis im B-Dur macht es kurz vor dem Neubeginn gefährlich."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from baukasten import GLOCKE, R, metall, norm, saite, schreibe  # noqa: E402
from musik import AKKORD, TAKTE, TEMPO, Band, bass, daempfer, einer, griff, im_kreis, kraftakkord, lage, lang, lies, merke, note  # noqa: E402

AKKORD.update({"Bm": ("B1", "B", "D", "F#"), "A": ("A1", "A", "C#", "E")})
FOLGE = ["Em", "Em", "D", "A", "Em", "Em", "D", "B"] + ["G", "D", "Em", "A", "G", "D", "Bm", "B"] + ["C", "D", "Em", "A", "C", "D", "B", "B"] + ["Em", "Em", "A", "A", "C", "C", "B", "B"]
# Der Reigen: laufende Achtel mit Haltepunkten, wie beim Tanz
M_A = ("E5 1 B4 .5 E5 .5 F#5 .5 G5 .5 F#5 .5 E5 .5 | B4 1 G4 .5 B4 .5 E5 1.5 F#5 .5 | A5 1 F#5 .5 A5 .5 D5 1 F#5 1 | E5 1 C#5 .5 E5 .5 A4 2 | "
       "E5 1 B4 .5 E5 .5 F#5 .5 G5 .5 A5 .5 B5 .5 | B5 1 G5 .5 E5 .5 G5 1.5 F#5 .5 | A5 .5 G5 .5 F#5 .5 E5 .5 D5 1 F#5 1 | D#5 1 F#5 1 B4 2")
M_B = ("B5 1.5 A5 .5 G5 1 D5 1 | F#5 1.5 G5 .5 A5 1 D5 1 | G5 1 F#5 .5 E5 .5 B4 1 E5 1 | C#5 1 E5 1 A5 2 | "
       "B5 1.5 A5 .5 G5 1 B5 1 | A5 1.5 G5 .5 F#5 1 D5 1 | D5 1 F#5 1 B5 1 F#5 1 | D#5 1 F#5 1 A5 1 F#5 1")
M_C = "G5 2 E5 1 G5 1 | A5 2 F#5 1 A5 1 | B5 3 G5 1 | C#6 2 A5 1 E5 1 | C6 2 B5 1 G5 1 | A5 2 D6 1 A5 1 | B5 3 F#5 1 | D#5 2 F#5 2"
M_D = "B4 4 | E5 4 | C#5 4 | A4 4 | G4 4 | C5 4 | B4 4 | D#5 4"
LAUF = (0, 1, 2, 3, 4, 3, 2, 1)


def harfe(n):
    """Zwei Saiten dicht beieinander, das schwebt wie bei alten Drahtharfen."""
    def tu():
        a, b = saite(n, 1.8, 0.62, 0.9975), saite(n + 0.05, 1.8, 0.45, 0.997)
        k = min(len(a), len(b))
        return norm(a[:k] + 0.6 * b[:k])
    return merke(("harfe", n), tu)


def glas(n):
    return merke(("glas", n), lambda: norm(metall(1.6, 440 * 2 ** ((n - 69) / 12), GLOCKE[:5], 3.4)))


def kampf():
    s = 60 / TEMPO
    takt, grund, streicher, gitarre, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 4, t0 // 8, t0 % 8
        fuell = i == 7
        # ---- Rahmentrommel tanzt durch, darunter ein gerades Schlagzeug ----
        if i == 0 and teil != 3:
            takt.leg(einer(M.KRACH), t, 0.42, 0.2, 0.15)
        for j in range(16):
            betont = j in (0, 6, 12) or (i % 2 and j == 10)
            if betont or j % 2 == 0 or j in (3, 15):
                takt.leg(einer(M.TOMS[2 if j in (0, 12) else 1 if betont else 0]), t + j / 4, 0.62 if betont else 0.22, -0.35, 0.3)
        if teil < 3:
            for wo in ((0, 1.5, 2) if teil == 0 else (0, 1, 2, 2.75, 3) if teil == 2 else (0, 1.5, 2, 3.5)):
                takt.leg(einer(M.KICK), t + wo, 0.88, 0, 0.05, 0.002)
            for wo in (1, 3):
                takt.leg(einer(M.SNARE), t + wo, 0.74, 0, 0.3, 0.003)
            for j in range(8):
                takt.leg(einer(M.RIDE if teil == 2 else M.ZU), t + j / 2, 0.24 if j % 2 else 0.17, 0.35, 0.08)
        else:
            # Mitternacht: Zwölf Schläge zählt die Glocke, dann bricht der Tanz wieder los
            takt.leg(einer(M.KICK), t, 0.8, 0, 0.1)
            if i >= 6:
                for j in range(16):
                    takt.leg(einer(M.WIRBEL), t + j / 4, 0.14 + 0.5 * ((i - 6) * 16 + j) / 32 + (0.1 if j % 4 == 0 else 0), 0, 0.2)
        if fuell and teil < 3:
            for j, (wo, was) in enumerate(((3, 0), (3.25, 0), (3.5, 1), (3.75, 2))):
                takt.leg(einer(M.TOMS[was]), t + wo, 0.62 + 0.05 * j, 0.3 - 0.3 * was, 0.25)
        # ---- Bass und Bordun ----
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        g = griff(a)
        if teil < 3:
            for j, v in ((0, 0), (3, 0), (4, 7), (6, 0), (8, 0), (11, 0), (12, 7), (14, 12)):
                grund.leg(bass(w + v, 0.16), t + j / 4, 0.62, 0, 0.03, 0.002)
                if teil:
                    grund.leg(daempfer(g + (v if v < 12 else 0), j % 3), t + j / 4, 0.46 if j % 4 == 0 else 0.34, 0, 0.06, 0.002)
        else:
            grund.leg(bass(w, 3.4 * s), t, 0.58, 0, 0.05)
        for q, v in ((40, 0.34), (47, 0.28)):
            if a in ("Em", "G", "C", "A") or q == 47:
                grund.leg(lang(M.VCLANG, q, 3.95 * s, 0.25, 0.3), t, v, 0.15, 0.4)
        # ---- Harfe und Geigen ----
        hoch = lage(a, 64)
        for j in range(8):
            streicher.leg(harfe(hoch[LAUF[j]] if LAUF[j] < 4 else hoch[0] + 12), t + j / 2, 0.5 if j % 4 == 0 else 0.36, 0.45, 0.4, 0.008)
        if teil in (1, 2):
            tief = lage(a, 52)
            for j in range(16):
                if j % 4 != 1:
                    streicher.leg(M.VA.spiele(tief[(j // 2) % 3], 0.28), t + j / 4, 0.36 if j % 4 == 0 else 0.22, -0.2, 0.3, 0.008)
        streicher.leg(lang(M.VLLANG, hoch[1], 3.9 * s, 0.7, 0.5), t, 0.15 if teil < 3 else 0.24, -0.4, 0.6)
        # ---- Gitarrenwand mit tänzelnder Betonung ----
        schlaege = ((0, 1.4), (1.5, 0.4), (2, 1.9)) if teil == 0 else ((0, 0.7), (0.75, 0.7), (1.5, 1.4), (3, 0.9)) if teil < 3 else ((0, 3.9),)
        for wo, d in schlaege:
            for seite in (-1, 1):
                gitarre.leg(kraftakkord(g, d * s * 0.97, seite), t + wo, 0.40, 0.85 * seite, 0.12, 0.012)
        # ---- Wild: Riesentrommeln, Bläser, Turmglocke ----
        for j, wo in enumerate((0, 1.5, 3) if i % 2 == 0 else (0, 1.5, 2.5, 3, 3.5)):
            wild.leg(einer(M.RIESE), t + wo, 0.62 if wo == 0 else 0.42, 0.35 * (-1) ** j, 0.35)
        for j in range(16):
            wild.leg(einer(M.ZULEISE), t + j / 4, 0.17 if j % 2 else 0.26, -0.4, 0.05)
        for wo in (0, 1.5, 3) if teil < 3 else (0,):
            for k, n in enumerate(lage(a, 50)[:3]):
                wild.leg(M.POSKURZ.spiele(n, 0.24, 0.08), t + wo, 0.26, 0.25 * (k - 1), 0.35, 0.004)
        if i % 4 == 0 or teil == 3 and i < 6:
            wild.leg(glas(52), t, 0.34, 0.1, 0.6)
        if i == 7:
            x = M.SCHWELLER[:int(4 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.45, 0.2, 0.2)
    for text, ab in ((M_A, 0), (M_B, 32), (M_C, 64), (M_D, 96)):
        for t, n, d in lies(text, ab):
            # Die Geige führt schon früh, mit kurzem Vorschlag auf langen Tönen
            v = 0.56 if ab < 64 else 0.42
            if d >= 1 and ab < 64:
                streicher.leg(M.VL.spiele(n + 2, 0.10), t - 0.10, v * 0.45, -0.25, 0.3, 0.003)
            streicher.leg(M.VL.spiele(n, 0.3) if d <= 0.5 else lang(M.VLLANG, n, d * s * 0.92, 0.015, 0.08), t, v * (0.85 if d <= 0.5 else 1), -0.25, 0.35, 0.006)
            if t % 4 == 0:
                streicher.leg(glas(n + 12 if n < 80 else n), t, 0.13, 0.5, 0.6)
            gitarre.leg(lang(M.HORN, n - 12, d * s * 0.94, 0.02, 0.12), t, 0.58, -0.25, 0.45)
            wild.leg(lang(M.TRP, n if n < 78 else n - 12, d * s * 0.9, 0.015, 0.08), t, 0.44, 0.2, 0.4)
            wild.leg(lang(M.VLLANG, n + 12 if n < 74 else n, d * s * 0.95, 0.02, 0.1), t, 0.34, -0.35, 0.5)
    return {"takt": takt.mische(-18, 1.1, 30, 0.35, 0.25), "grund": grund.mische(-19.5, 0.6, 36, 0.35, 0.4), "streicher": streicher.mische(-20, 1.9, 90, 0.3, 0.3),
            "gitarre": gitarre.mische(-20, 1.4, 90, 0.6, 0.4), "wild": wild.mische(-19.8, 1.6, 40, 0.3, 0.3)}


if __name__ == "__main__":
    M.baue()
    spuren = kampf()
    print("Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"burg-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
