"""Eigene Musik „Flaggschiff“ für Beepbobs Trägerschiff: ein Sequenzer treibt wie ein Reaktor, darüber stolzes Blech und weite Synthesizer, d-Moll nach D-Dur.
Aufruf: python klang/musik_traeger.py

Aufbau wie klang/musik.py: fünf gleich lange Spuren in demselben Tempo. Eigen ist der Antrieb: gerade Bassdrum, Hammerschläge auf Stahl und eine tiefe
Sechzehntelfolge, die sich über acht Takte öffnet. Statt der Gitarrenwand stehen hier Synthesizer. Hohe Dauertöne und Rauschflächen gibt es nicht."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from baukasten import BLECH, R, band, huelle, metall, norm, obertoene, saettige, schreibe  # noqa: E402
from musik import AKKORD, TAKTE, TEMPO, Band, einer, im_kreis, lage, lang, lies, merke, note  # noqa: E402

AKKORD.update({"Dm": ("D2", "D", "F", "A"), "Bb": ("A#1", "A#", "D", "F"), "Gm": ("G1", "G", "A#", "D"), "F": ("F1", "F", "A", "C"), "F#": ("F#1", "F#", "A#", "C#"), "D": ("D2", "D", "F#", "A")})
FOLGE = ["Dm", "Dm", "Bb", "C", "Dm", "Dm", "Gm", "A"] + ["F", "C", "Dm", "Bb", "F", "C", "Gm", "A"] + ["Bb", "C", "Dm", "F", "Bb", "C", "D", "D"] + ["Dm", "Dm", "Bb", "Bb", "F#", "F#", "A", "A"]
M_A = "D4 .5 E4 .5 A4 3 | G4 1 E4 1 F4 2 | D4 1 F4 1 A#4 2 | G4 3 E4 1 | D4 .5 E4 .5 A4 3 | C5 1.5 A4 .5 F4 2 | A#4 2 G4 1 D4 1 | E4 3 - 1"
M_B = "C5 2 A4 1 F4 1 | G4 3 E4 1 | F4 1.5 A4 .5 D5 2 | F5 1 D5 1 A#4 2 | C5 2 F5 1 A4 1 | G4 1 C5 1 E5 2 | D5 1.5 A#4 .5 G4 2 | C#5 3 - 1"
M_C = "F5 3 D5 1 | E5 2 G5 2 | F5 1 E5 1 D5 2 | C5 3 A4 1 | D5 1 F5 1 A#5 2 | G5 1.5 E5 .5 C5 2 | D5 4 | F#5 2 A5 2"
M_D = "A4 4 | D5 3 E5 1 | F5 4 | D5 4 | C#5 4 | F#5 3 C#5 1 | E5 4 | C#5 2 A4 2"
# Drei-drei-zwei: Der Motor hinkt nie, aber er zählt anders als die Bassdrum
MOTOR = (0, 0, 12, 0, 0, 7, 0, 0, 12, 0, 0, 7, 0, 12, 0, 7)


def saege(n, d, hell, breit=9):
    """Drei verstimmte Sägezähne, `hell` begrenzt die Obertöne."""
    x = sum(obertoene(n, d, 40, 1.0, verstimmt=v) for v in (-breit, 0, breit))
    return norm(band(x, 30, hell, 2))


def motor(n, auf):
    """Ein Zahn der Sequenz: knackiger Synthbass, dessen Filter bei jedem Anschlag zuklappt. `auf` von 0 bis 7."""
    def tu():
        d = 0.115
        offen, zu = saege(n + 12, d, 1300 + 330 * auf, 6), saege(n + 12, d, 420 + 60 * auf, 6)
        v = np.exp(-26 * np.arange(len(offen)) / R)
        x = band(offen * v + zu * (1 - v), 130) + 0.30 * obertoene(n, d, 3)      # die Mitten tragen auch aus Handylautsprechern
        return norm(saettige(norm(x), 1.8) * huelle(len(x), 0.002, 0.03))
    return merke(("motor", n, auf), tu)


def flaeche(n, d, hell=2600, an=0.35):
    """Weicher Synthteppich, atmet langsam auf und zu."""
    def tu():
        x = saege(n, d, hell, 11)
        return norm(x * huelle(len(x), an, 0.35))
    return merke(("flaeche", n, round(d, 3), hell, an), tu)


def fanfare(n, d):
    """Synthblech: Der Klang öffnet sich nach dem Einsatz."""
    def tu():
        a, b = saege(n, d, 700, 8), saege(n, d, 4200, 8)
        t = np.arange(len(a)) / R
        v = (1 - np.exp(-t * 14)) * np.exp(-t * 1.1)
        return norm(norm(a * (1 - v) + b * v) * huelle(len(a), 0.015, 0.09))
    return merke(("fanfare", n, round(d, 3)), tu)


def hammer(tief):
    """Dampfhammer auf Stahlplatte, ohne schrille Obertöne."""
    def tu():
        x = metall(0.5, 74 * tief, BLECH, 5.5) + 0.7 * metall(0.5, 151 * tief, (1, 1.47, 2.09, 2.56), 8)
        return norm(saettige(norm(band(x, 55, 2300, 2)), 1.6) * huelle(len(x), 0.001, 0.2))
    return merke(("hammer", tief), tu)


def kampf():
    s = 60 / TEMPO
    takt, grund, streicher, synth, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 4, t0 // 8, t0 % 8
        fuell = i == 7
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        hoch, tief = lage(a, 62), lage(a, 50)
        # ---- Schlagzeug: Fließband aus Bassdrum und Stahl ----
        if i == 0:
            takt.leg(einer(M.KRACH), t, 0.36, 0.2, 0.12)
        if teil < 3:
            for wo in (0, 1, 2, 3) + ((2.75,) if i % 2 else ()) + ((1.5, 3.5) if teil == 2 else ()):
                takt.leg(einer(M.KICK), t + wo, 0.94 if wo == int(wo) else 0.66, 0, 0.04, 0.002)
            for wo in (1, 3) if not fuell else (1,):
                takt.leg(einer(M.SNARE), t + wo, 0.72, 0, 0.3, 0.003)
                takt.leg(hammer(1.0), t + wo, 0.46, -0.1, 0.3, 0.003)
            takt.leg(hammer(0.75), t + 3.5 if i % 2 else t + 2.5, 0.34, 0.2, 0.3, 0.003)
            for j in range(8):
                takt.leg(einer(M.ZU), t + j / 2, 0.13 if j % 2 == 0 else 0.22, 0.3, 0.05)
            if fuell:
                for j in range(6):
                    takt.leg(einer(M.TOMS[j // 2]), t + 2.5 + j / 4, 0.55 + 0.05 * j, 0.35 - 0.35 * (j // 2), 0.25)
        else:
            # Schwerelos: nur ferne Kesselschläge, dann läuft der Antrieb wieder hoch
            takt.leg(einer(M.KICK), t, 0.95, 0, 0.1)
            takt.leg(hammer(0.6), t, 0.5, 0, 0.6)
            for wo, was in ((1.5, 2), (2, 2), (3.5, 1)):
                takt.leg(einer(M.TOMS[was]), t + wo, 0.5, 0.4 - 0.4 * was, 0.4)
            if i >= 4:
                for wo in (1, 2, 3):
                    takt.leg(einer(M.KICK), t + wo, 0.6 + 0.05 * i, 0, 0.05)
            if i >= 6:
                for j in range(16):
                    takt.leg(einer(M.WIRBEL), t + j / 4, 0.12 + 0.5 * ((i - 6) * 16 + j) / 32, 0, 0.2)
        # ---- Antrieb: Die Sequenz öffnet sich von Takt zu Takt ----
        for j, v in enumerate(MOTOR):
            if teil == 3 and i < 4 and j % 4 == 3:
                continue
            grund.leg(motor(w + v, i if teil != 3 else i // 2), t + j / 4, 0.62 if v == 0 else 0.46, 0, 0.05, 0.001)
        grund.leg(M.bass(w, 0.3) if teil < 3 else M.bass(w, 3.4 * s), t, 0.42, 0, 0.03, 0.002)
        if teil < 3:
            grund.leg(M.bass(w, 0.3), t + 1.5, 0.36, 0, 0.03, 0.002)
        # ---- Streicher: abgesetzte Achtel im Takt der Maschine über langen Bögen ----
        for j, wo in enumerate((0, 0.75, 1.5, 2, 2.75, 3.5)):
            q = (0, 1, 2, 3, 2, 1)[j]
            streicher.leg(M.VL.spiele(hoch[q], 0.3), t + wo, 0.46 if j in (0, 3) else 0.34, -0.45, 0.4, 0.008)
            streicher.leg(M.VA.spiele(tief[q], 0.3), t + wo, 0.44 if j in (0, 3) else 0.32, 0.35, 0.4, 0.008)
            streicher.leg(M.VC.spiele(tief[0] - 12, 0.35), t + wo, 0.42, 0.1, 0.3, 0.008)
        streicher.leg(lang(M.VCLANG, tief[0] - 12, 3.95 * s, 0.15, 0.3), t, 0.46, 0.25, 0.4)
        streicher.leg(lang(M.VCLANG, tief[2] - 12, 3.95 * s, 0.2, 0.3), t, 0.32, -0.15, 0.4)
        streicher.leg(lang(M.VLLANG, hoch[1], 3.95 * s, 0.5, 0.4), t, 0.24, -0.3, 0.6)
        # ---- Synthesizer: breite Akkorde, im Refrain in Stößen ----
        for k, n in enumerate(tief[:3]):
            synth.leg(flaeche(n, 4 * s + 0.2), t, 0.30, 0.8 * (k - 1), 0.4)
            synth.leg(flaeche(n + 12, 4 * s + 0.2, 2200), t, 0.13, -0.8 * (k - 1), 0.5)
        stoss = {0: ((0, 1.4), (2.75, 1.0)), 1: ((0, 0.7), (1.5, 1.2), (3, 0.8)), 2: ((0, 0.7), (0.75, 0.6), (1.5, 1.3), (3, 0.5), (3.5, 0.45)), 3: ((0, 3.8),)}[teil]
        for wo, d in stoss:
            for k, v in enumerate((0, 7, 12)):
                synth.leg(fanfare(tief[0] - 12 + v, d * s), t + wo, 0.32, 0.6 * (k - 1), 0.25, 0.004)
        # ---- Wild: Riesentrommeln, Hammerwerk, Posaunen ----
        for j, wo in enumerate((0, 0.75, 1.5, 2, 2.75, 3.25, 3.5) if i % 2 else (0, 0.75, 1.5, 2, 3)):
            wild.leg(einer(M.RIESE), t + wo, 0.66 if wo in (0, 2) else 0.44, 0.35 * (-1) ** j, 0.35)
        for j, wo in enumerate((0.5, 1.25, 2.5, 3.25)):
            wild.leg(hammer((1.0, 0.75, 1.0, 0.6)[j]), t + wo, 0.34, 0.5 * (-1) ** j, 0.35, 0.003)
        for wo in (0, 0.75, 1.5) if teil < 2 else (0, 1.5, 3) if teil == 2 else (0, 2):
            for k, n in enumerate(tief[:3]):
                wild.leg(M.POSKURZ.spiele(n, 0.24, 0.08), t + wo, 0.28, 0.25 * (k - 1), 0.4, 0.004)
        if i == 7:
            x = M.SCHWELLER[:int(4 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.4, 0.2, 0.2)
    # ---- Thema: Hörner bei den Synthesizern, bei „wild“ antworten Trompeten und Geigen ----
    for text, ab in ((M_A, 0), (M_B, 32), (M_C, 64), (M_D, 96)):
        for t, n, d in lies(text, ab):
            u = n - 12
            synth.leg(lang(M.HORN, u, d * s * 0.96, 0.03, 0.15), t, 0.74, -0.25, 0.5)
            synth.leg(lang(M.POS, u, d * s * 0.96, 0.03, 0.15), t, 0.46, 0.25, 0.45)
            synth.leg(fanfare(u, d * s * 0.96), t, 0.26, 0, 0.4)
            wild.leg(lang(M.TRP, n, d * s * 0.94, 0.02, 0.1), t, 0.50, 0.15, 0.45)
            wild.leg(lang(M.VLLANG, n, d * s * 0.97, 0.03, 0.12), t, 0.38, -0.35, 0.5)
            if d >= 2:      # Echo der Hörner eine halbe Zählzeit später, wie ein zweites Schiff
                wild.leg(lang(M.HORN, n - 12, (d - 0.5) * s, 0.05, 0.2), t + 0.5, 0.26, 0.6, 0.6)
    return {"takt": takt.mische(-18, 1.2, 30, 0.2, 0.25), "grund": grund.mische(-19, 0.6, 46, 0.3, 0.35), "streicher": streicher.mische(-21.5, 2.1, 70, 0.25, 0.25),
            "gitarre": synth.mische(-19.5, 1.7, 60, 0.35, 0.35), "wild": wild.mische(-19.5, 1.7, 40, 0.25, 0.3)}


if __name__ == "__main__":
    M.baue()
    spuren = kampf()
    print("Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"traeger-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
