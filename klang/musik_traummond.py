"""Eigene Musik „Mondspieluhr“ für Adnayas Traummond: Ein Schlaflied aus der Spieluhr, das sich zum Rock im Schunkeltakt auswächst, e-Moll und G-Dur. Aufruf: python klang/musik_traummond.py

Aufbau wie klang/musik.py: fünf gleich lange Spuren in demselben Tempo. Eigen ist der Takt: Jeder Schlag ist in drei geteilt, das hüpft wie ein Kinderlied."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from baukasten import GLOCKE, R, metall, norm, schreibe  # noqa: E402
from musik import AKKORD, TAKTE, TEMPO, Band, bass, daempfer, einer, griff, im_kreis, kraftakkord, lage, lang, lies, merke, note  # noqa: E402

AKKORD.update({"Bm": ("B1", "B", "D", "F#"), "Am": ("A1", "A", "C", "E")})
FOLGE = ["Em", "C", "G", "D", "Em", "C", "Am", "B"] + ["G", "D", "Em", "C", "G", "D", "Am", "B"] + ["C", "D", "G", "Em", "C", "D", "B", "B"] + ["C", "C", "G", "G", "Am", "Am", "B", "B"]
# Schlaflied: viele Dreiklänge in ruhigen Bögen
M_A = "B4 2 E5 1 G5 1 | E5 3 D5 1 | B4 2 D5 1 G5 1 | F#5 3 - 1 | G5 2 F#5 1 E5 1 | C5 2 E5 2 | C5 1 B4 1 A4 1 C5 1 | B4 3 - 1"
M_B = "D5 2 B4 1 D5 1 | A4 2 F#5 2 | E5 2 G5 1 E5 1 | C5 3 D5 1 | B4 2 D5 1 G5 1 | F#5 2 A5 2 | G5 1 E5 1 C5 1 A4 1 | F#5 3 - 1"
M_C = "E5 2 G5 1 C6 1 | A5 3 F#5 1 | G5 2 B5 1 G5 1 | E5 3 - 1 | C5 1 E5 1 G5 2 | F#5 1 A5 1 D6 2 | B5 3 A5 1 | F#5 2 D#5 2"
M_D = "G5 4 | E5 4 | D5 4 | B4 4 | C5 2 E5 2 | A5 4 | F#5 4 | D#5 4"
D3 = 1 / 3


def uhr(n, d=1.2):
    """Ein Zahn auf der Walze der Spieluhr: heller Ton mit kleinem Klick."""
    def tu():
        f = 440 * 2 ** ((n - 69) / 12)
        x = metall(d, f, (1, 2.0, 3.01, 5.43), 4.2)
        x[:int(0.004 * R)] += 0.35 * np.random.default_rng(n).standard_normal(int(0.004 * R))
        return norm(x)
    return merke(("uhr", n, d), tu)


def kampf():
    s = 60 / TEMPO
    takt, grund, streicher, gitarre, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 4, t0 // 8, t0 % 8
        fuell = i == 7
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        g, hoch, tief = griff(a), lage(a, 74), lage(a, 50)
        # ---- Schlagzeug: stampfender Schunkeltakt, im Zwischenspiel nur Trommeln wie Schritte auf dem Mond ----
        if i == 0:
            takt.leg(einer(M.KRACH), t, 0.42, 0.2, 0.12)
        if teil < 3:
            for wo in ((0, 1 + 2 * D3, 2, 3 + 2 * D3) if teil == 2 else (0, 1 + 2 * D3, 2)):
                takt.leg(einer(M.KICK), t + wo, 0.94 if wo in (0, 2) else 0.7, 0, 0.04, 0.002)
            for wo in (1, 3) if not fuell else (1,):
                takt.leg(einer(M.SNARE), t + wo, 0.82, 0, 0.26, 0.003)
            for j in range(4):
                takt.leg(einer(M.AUF if teil == 2 else M.ZU), t + j, 0.30, 0.3, 0.08)
                takt.leg(einer(M.ZU), t + j + 2 * D3, 0.20, 0.3, 0.08)
                if teil == 1:
                    takt.leg(einer(M.GEIST), t + j + 2 * D3, 0.26, 0.05, 0.15)
        else:
            takt.leg(einer(M.KICK), t, 0.95, 0, 0.05)
            for wo, was in ((0, 2), (1 + 2 * D3, 2), (2, 1), (3 + 2 * D3, 1)):
                takt.leg(einer(M.TOMS[was]), t + wo, 0.6, 0.4 - 0.4 * was, 0.3)
            if i >= 6:
                for j in range(12):
                    takt.leg(einer(M.WIRBEL), t + j * D3, 0.14 + 0.5 * ((i - 6) * 12 + j) / 24, 0, 0.2)
        if fuell and teil < 3:
            for j in range(6):
                takt.leg(einer(M.TOMS[j // 2]), t + 2 + j * D3, 0.55 + 0.05 * j, 0.35 - 0.35 * (j // 2), 0.25)
        # ---- Bass hüpft in Oktaven, die Spieluhr zupft gebrochene Akkorde darüber ----
        if teil < 3:
            for j, (wo, v, d) in enumerate(((0, 0, 0.3), (2 * D3, 12, 0.12), (1, 0, 0.12), (1 + 2 * D3, 0, 0.15), (2, 0, 0.3), (2 + 2 * D3, 12, 0.12), (3, 7, 0.15), (3 + 2 * D3, 12, 0.12))):
                grund.leg(bass(w + v, d), t + wo, 0.62 if j % 4 == 0 else 0.5, 0, 0.02, 0.002)
                if teil:
                    grund.leg(daempfer(g, j % 3), t + wo, 0.34, 0, 0.06, 0.002)
        else:
            grund.leg(bass(w, 3.4 * s), t, 0.6, 0, 0.04)
        for j, k in enumerate((0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1)):
            grund.leg(uhr(hoch[k]), t + j * D3, 0.30 if j % 3 == 0 else 0.20, 0, 0.45, 0.002)
        # ---- Streicher: gezupft wirkende kurze Bögen, dazu ein warmer Teppich ----
        for j in range(12):
            if j % 3 != 1 or teil == 2:
                n = (tief[0], tief[2], hoch[0] - 12, hoch[1] - 12)[(j * 2) % 4]
                streicher.leg((M.VL if n >= 60 else M.VA).spiele(n, 0.25), t + j * D3, 0.44 if j % 3 == 0 else 0.28, -0.45 + 0.08 * j, 0.35, 0.008)
        streicher.leg(lang(M.VCLANG, tief[0] - 12, 3.9 * s, 0.2, 0.3), t, 0.42, 0.25, 0.35)
        streicher.leg(lang(M.VLLANG, tief[2] + 12, 3.9 * s, 0.4, 0.4), t, 0.24, -0.3, 0.5)
        # ---- Gitarren schunkeln mit ----
        for wo, d in {0: ((0, 1.5), (1 + 2 * D3, 1.1), (3, 0.9)), 1: ((0, 0.6), (2 * D3, 0.9), (2, 0.6), (2 + 2 * D3, 1.2)), 2: ((0, 0.9), (1, 0.6), (1 + 2 * D3, 1.2), (3, 0.6), (3 + 2 * D3, 0.3)), 3: ((0, 3.9),)}[teil]:
            for seite in (-1, 1):
                gitarre.leg(kraftakkord(g, d * s * 0.97, seite), t + wo, 0.42, 0.85 * seite, 0.12, 0.012)
        # ---- Wild: Riesentrommeln in Dreiern, Bläserstöße, Becken ----
        for j, wo in enumerate((0, 2 * D3, 1, 2, 2 + D3, 2 + 2 * D3, 3, 3 + 2 * D3) if i % 2 else (0, 1, 1 + 2 * D3, 2, 3)):
            wild.leg(einer(M.RIESE), t + wo, 0.64 if wo in (0, 2) else 0.42, 0.35 * (-1) ** j, 0.35)
        for j in range(12):
            wild.leg(einer(M.ZULEISE), t + j * D3, 0.28 if j % 3 == 0 else 0.18, -0.4, 0.05)
        for wo in (0, 1 + 2 * D3) if teil != 2 else (0, 2 * D3, 2, 2 + 2 * D3):
            for k, n in enumerate(lage(a, 50)[:3]):
                wild.leg(M.POSKURZ.spiele(n, 0.24, 0.08), t + wo, 0.27, 0.25 * (k - 1), 0.35, 0.004)
        if i == 7:
            x = M.SCHWELLER[:int(4 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.5, 0.2, 0.2)
    # ---- Das Schlaflied: leise schon in der Spieluhr, groß mit Hörnern, Trompeten und Geigen ----
    for text, ab in ((M_A, 0), (M_B, 32), (M_C, 64), (M_D, 96)):
        for t, n, d in lies(text, ab):
            grund.leg(uhr(n + 12, 1.6), t, 0.50, 0, 0.5, 0.002)
            streicher.leg(uhr(n, 1.6), t, 0.34, 0.35, 0.5, 0.002)
            tiefer = n - 24 if n > 79 else n - 12
            gitarre.leg(lang(M.HORN, tiefer, d * s * 0.96, 0.03, 0.15), t, 0.66, -0.25, 0.45)
            gitarre.leg(lang(M.POS, tiefer - (12 if tiefer > 67 else 0), d * s * 0.96, 0.03, 0.15), t, 0.42, 0.25, 0.4)
            wild.leg(lang(M.TRP, n if n < 78 else n - 12, d * s * 0.94, 0.02, 0.1), t, 0.46, 0.15, 0.4)
            wild.leg(lang(M.VLLANG, n, d * s * 0.97, 0.03, 0.12), t, 0.40, -0.35, 0.5)
    return {"takt": takt.mische(-18, 1.1, 30, 0.35, 0.25), "grund": grund.mische(-18.5, 0.6, 36, 0.35, 0.5), "streicher": streicher.mische(-21.5, 1.9, 70, 0.3, 0.25),
            "gitarre": gitarre.mische(-19.5, 1.4, 90, 0.6, 0.4), "wild": wild.mische(-19.5, 1.6, 40, 0.3, 0.3)}


if __name__ == "__main__":
    M.baue()
    spuren = kampf()
    print("Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"mond-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
