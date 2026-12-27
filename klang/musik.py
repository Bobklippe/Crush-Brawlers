"""Eigene Musik „Über den Dächern“: treibender Rock mit Orchester in e-Moll, gespielt mit freien Aufnahmen echter Instrumente.
Aufruf: python klang/hole.py (einmal), dann python klang/musik.py

Der Kampf besteht aus fünf Spuren, die gleichzeitig laufen. Das Spiel blendet sie ein, je enger es wird:
takt (Schlagzeug) und grund (Bass, gedämpfte Gitarre) immer, dann streicher, gitarre (mit Hörnern) und zuletzt wild.
belohnung.mp3 erklingt beim Rauswurf über dem Schlagzeug allein, titel.mp3 ist dieselbe Melodie ruhig fürs Titelbild."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import R, band, hall, mit_marke, norm, saettige, schreibe, zufall  # noqa: E402

TEMPO, TAKTE = 150, 32
TITELTEMPO, TITELTAKTE = 75, 16
TON = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def note(s):
    """D5, C#5, Bb4"""
    return TON[s[0]] + (1 if "#" in s else -1 if "b" in s else 0) + 12 * (int(s[-1]) + 1)


# Akkord: Grundton im Bass, dann die Töne für Streicher
AKKORD = {"Em": ("E1", "E", "G", "B"), "C": ("C2", "C", "E", "G"), "D": ("D2", "D", "F#", "A"), "B": ("B1", "B", "D#", "F#"), "G": ("G1", "G", "B", "D"),
          "A": ("A1", "A", "C#", "E"), "Am": ("A1", "A", "C", "E"), "F": ("F1", "F", "A", "C")}
F_A = ["Em", "Em", "C", "D", "Em", "Em", "C", "B"]
F_B = ["Em", "Em", "G", "A", "C", "C", "D", "D"]
F_C = ["C", "D", "Em", "G", "C", "D", "B", "B"]
F_D = ["Em", "Em", "F", "F", "Am", "Am", "B", "B"]

# Melodie: Takt für Takt, Ton und Länge in Vierteln
M_A = """E4 1.5 B3 .5 E4 1 F#4 1 | G4 3 F#4 1 | E4 1.5 G4 1.5 E4 1 | F#4 3 - 1
B4 1.5 G4 .5 E4 1 G4 1 | B4 3 A4 1 | G4 1.5 A4 .5 G4 1 E4 1 | D#4 3 - 1"""
M_B = "E4 3 G4 1 | B3 3 - 1 | D4 3 G4 1 | C#4 3 - 1 | E4 2 G4 2 | C5 3 B4 1 | A4 2 F#4 2 | D4 2 F#4 2"
M_C = "G4 2 E4 1 G4 1 | A4 2 F#4 1 A4 1 | B4 3 G4 1 | D5 3 B4 1 | C5 2 B4 1 G4 1 | A4 2 D5 1 A4 1 | B4 3 F#4 1 | D#4 2 F#4 2"
M_D = "B3 4 | E4 4 | F4 4 | A4 4 | C5 4 | E5 4 | D#5 4 | F#5 4"


def lies(text, ab=0.0):
    aus = []
    for i, takt in enumerate(text.replace("\n", " | ").split("|")):
        w, b = takt.split(), ab + 4 * i
        for s, d in zip(w[::2], w[1::2]):
            if s != "-":
                aus.append((b, note(s), float(d)))
            b += float(d)
        assert abs(b - ab - 4 * i - 4) < 1e-6, f"Takt {i + 1} geht nicht auf: {takt}"
    return aus


class Band:
    """Eine Spur im Kreis, links und rechts, mit eigenem Weg in den Hall."""

    def __init__(self, takte, tempo):
        self.schlag = 60 / tempo
        self.n = int(round(takte * 4 * self.schlag * R))
        self.trocken = np.zeros((self.n, 2))
        self.nass = np.zeros((self.n, 2))

    def leg(self, x, beat, laut, seite=0.0, raum=0.15, mensch=0.005):
        i = int((beat * self.schlag + zufall.uniform(0, mensch)) * R)
        s = np.sqrt([(1 - seite) / 2, (1 + seite) / 2]) * laut
        orte = np.arange(i, i + len(x)) % self.n
        klang = x[:, None] * s
        np.add.at(self.trocken, orte, klang)
        np.add.at(self.nass, orte, klang * raum)

    def mische(self, ziel, dauer=1.3, tief=0.0, glanz=0.0, drueck=0.5):
        """`ziel` ist die Lautheit in dB, `drueck` hebt Leises und senkt Lautes."""
        aus = self.trocken.copy()
        for s in (0, 1):
            h = hall(self.nass[:, s], 1.0, dauer, 260, 7000, spur=s)
            h[:self.n] -= self.nass[:, s]
            np.add.at(aus[:, s], np.arange(len(h)) % self.n, h)
        # Dreifach gelegt, damit auch Filter und Begrenzer im Kreis laufen
        for s in (0, 1):
            drei = np.tile(aus[:, s], 3)
            aus[:, s] = (band(drei, tief, flanke=1.5) + glanz * band(drei, 3500, flanke=1))[self.n:2 * self.n]
        f = int(0.06 * R)
        pegel = np.sqrt(np.convolve(np.tile(np.mean(aus ** 2, 1), 3), np.ones(f) / f, "same")[self.n:2 * self.n])
        mitte = np.sqrt(np.mean(aus ** 2))
        aus /= (np.maximum(pegel, 0.5 * mitte) / mitte)[:, None] ** drueck
        aus *= 10 ** (ziel / 20) / np.sqrt(np.mean(aus ** 2))
        # Weich begrenzen, einzelne Spitzen kosten sonst die ganze Lautstärke
        return np.tanh(aus / 0.8) * 0.8


# ---- Instrumente ----
_lager = {}


def merke(schluessel, tu):
    if schluessel not in _lager:
        _lager[schluessel] = tu()
    return _lager[schluessel]


def trommel(nah, fern, d, anteil=0.6, k=1.0, zu=0.25):
    """Nahes und fernes Mikrofon zusammen, eine Liste mit mehreren Schlägen."""
    aus = []
    for i, p in enumerate(suche("schlagzeug", nah)):
        x = lade(p)[:int(d * R)].copy()
        if fern:
            y = lade(suche("schlagzeug", fern)[i])[:len(x)]
            x[:len(y)] += y * anteil
        b = int(len(x) * zu)
        x[-b:] *= np.linspace(1, 0, b) ** 1.5
        aus.append(norm(saettige(norm(x), k)))
    return aus


_nr = [0]


def einer(liste):
    _nr[0] += 1
    return liste[_nr[0] % len(liste)]


def baue():
    g = globals()
    kick = trommel("kick~kick~k_vl(9|10)_", "kick~oh~k_vl(9|10)_", 0.4, 0.5, 2.2)
    g["KICK"] = [norm(x + 0.9 * band(x, 1800, 7000) + 0.5 * band(x, 45, 90)) for x in kick]
    g["SNARE"] = [norm(x + 0.5 * band(x, 2500, 9000)) for x in trommel("rimshot~top~.*vl[56]", "rimshot~oh~.*vl[56]", 0.45, 0.9, 2.0)]
    g["WIRBEL"] = trommel("center~top~.*vl[678]_", "center~oh~.*vl[678]_", 0.3, 0.7, 1.4)
    g["GEIST"] = trommel("center~top~.*vl[23]_", "center~oh~.*vl[23]_", 0.2, 0.5)
    g["ZU"] = trommel("hihat_14~cl~cl~.*vl6", "", 0.16)
    g["ZULEISE"] = trommel("hihat_14~cl~cl~.*vl4", "", 0.12)
    g["AUF"] = trommel("hihat_14~ho", "", 0.45)
    g["KRACH"] = trommel("crash_17~cr~oh~.*vl5", "", 2.6)
    g["CHINA"] = trommel("china_18~cn~oh~.*vl5", "", 1.8)
    g["RIDE"] = trommel("ride_22~rd~oh~.*vl8", "", 0.8)
    g["GLOCKE"] = trommel("ride_22~bl~oh", "", 0.9)
    g["TOMS"] = [trommel(f"tom_{n}~center~cl~.*vl{v}", f"tom_{n}~center~oh~.*vl{v}", 0.7, 0.7, 1.6) for n, v in ((14, 6), (15, 7), (18, 8))]
    g["RIESE"] = [norm(saettige(norm(band(lade(p)[:int(1.4 * R)], 35)), 1.5)) for p in suche("orchester", r"giant~(mallet|sticks)~.*_f+_")]
    g["SCHWELLER"] = lade(suche("orchester", "roll2_cresc")[0])
    v = "orchester"
    g["BASS"], g["BASSKURZ"] = Instrument("bass", "sustain", -1), Instrument("bass", "staccato", -1, fest=0.1)
    g["GIT"], g["GITKURZ"] = Instrument("gitarre", "ord", -1), Instrument("gitarre", "stac", -1, fest=0.1)
    g["VL"], g["VLLANG"] = Instrument(v, "Violin.*[Ss]pic", 1, 0.022), Instrument(v, "Violin.*susVib", 1, 0.05)
    g["VA"], g["VC"], g["VCLANG"] = Instrument(v, "Viola.*spic", 1, 0.022), Instrument(v, "Cello.*spic_", 1, 0.022), Instrument(v, "Cello.*susvib", 1, 0.05)
    g["HORN"], g["POS"], g["POSKURZ"] = Instrument(v, "Horn~sus", 1, 0.05), Instrument(v, "Trombone~sus", 1, 0.05), Instrument(v, "Trombone~stac.*v3", 1, 0.022)
    g["TRP"], g["TRPKURZ"] = Instrument(v, "Trumpet~sus", 1, 0.05), Instrument(v, "Trumpet~stac.*v3", 1, 0.022)


def verstaerker(x, k=9.0, hoch=5400):
    """Gitarrenverstärker: übersteuern, dann ein Lautsprecher, der Höhen schluckt."""
    x = norm(band(x, 95, 7000, 1.5))
    x = np.tanh(x * k + 0.15) - np.tanh(0.15)
    x = np.tanh(1.6 * band(x, 80, 7500, 1))
    return norm(band(x, 85, hoch, 3) + 0.8 * band(x, 1800, 4200, 2))


def kraftakkord(n, d, fassung):
    """Grundton, Quinte und Oktave gemeinsam durch den Verstärker."""
    def tu():
        teile = [GIT.spiele(n + v, d, 0.05) for v in (0, 7, 12)]  # noqa: F821
        x = np.zeros(max(map(len, teile)))
        for t in teile:
            x[:len(t)] += t
        # Nach dem Verstärker abschneiden, damit der Akkord bis zuletzt drückt
        x = verstaerker(x, 10)
        b = min(len(x), int(0.05 * R))
        x[-b:] *= np.linspace(1, 0, b)
        return x
    return merke(("kraft", n, round(d, 3), fassung), tu)


def daempfer(n, fassung):
    """Mit dem Handballen gedämpfte tiefe Saite."""
    def tu():
        a, b = GITKURZ.spiele(n, 0.14, 0.05), GITKURZ.spiele(n + 7, 0.12, 0.05)  # noqa: F821
        x = a.copy()
        x[:min(len(a), len(b))] += 0.6 * b[:min(len(a), len(b))]
        return norm(verstaerker(x, 7, 3600) * np.exp(-9 * np.arange(len(x)) / R))
    return merke(("daempfer", n, fassung), tu)


def bass(n, d):
    def tu():
        x = norm((BASSKURZ if d < 0.16 else BASS).spiele(n, d, 0.04))  # noqa: F821
        return norm(band(x, 38, 260, 2) + 0.5 * norm(saettige(band(x, 200, 3200, 1.5), 4)))
    return merke(("bass", n, round(d, 3)), tu)


def lang(instr, n, d, an=0.03, aus=0.12):
    x = instr.spiele(n, d, aus)
    a = min(len(x), max(1, int(an * R)))
    x[:a] *= np.linspace(0, 1, a)
    return norm(x)


def griff(a):
    """Grundton für die Gitarre, tiefste Saite ist E."""
    n = note(AKKORD[a][0]) + 12
    return n if n >= 40 else n + 12


def lage(a, tiefste):
    """Die drei Akkordtöne aufsteigend ab `tiefste`."""
    aus, n = [], tiefste
    while len(aus) < 4:
        if n % 12 in [TON[t[0]] + ("#" in t) for t in AKKORD[a][1:]]:
            aus.append(n)
        n += 1
    return aus


# Rhythmus des Riffs in Sechzehnteln, am Ende springt es kurz hoch
RIFF = ((0, 0), (2, 0), (3, 0), (5, 0), (6, 0), (8, 0), (10, 0), (11, 0), (12, 7), (14, 5))
RIFF2 = ((0, 0), (2, 0), (3, 0), (4, 12), (6, 0), (7, 0), (8, 10), (10, 0), (11, 0), (12, 7), (13, 0), (14, 10))


def kampf():
    s = 60 / TEMPO
    takt, grund, streicher, gitarre, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    folge = F_A + F_B + F_C + F_D
    for t0 in range(TAKTE):
        t, teil, i, a = t0 * 4, t0 // 8, t0 % 8, folge[t0]
        # ---- Schlagzeug ----
        fuell = i == 7 and teil < 3
        if i == 0 or (i == 4 and teil == 2):
            takt.leg(einer(KRACH), t, 0.5, 0.2, 0.1)  # noqa: F821
        if teil == 3:
            # Halbes Tempo, am Ende ein Wirbel, der zurück in den Anfang führt
            if i < 6:
                for wo, v in ((0, 1), (0.75, 0.7), (2.5, 0.8)):
                    takt.leg(einer(KICK), t + wo, 0.9 * v, 0, 0.04)  # noqa: F821
                takt.leg(einer(SNARE), t + 2, 0.8, 0, 0.35)  # noqa: F821
                for j in range(4):
                    takt.leg(einer(GLOCKE), t + j, 0.24, 0.3, 0.1)  # noqa: F821
                if i % 2:
                    for j, wo in enumerate((3, 3.25, 3.5, 3.75)):
                        takt.leg(einer(TOMS[min(2, j)]), t + wo, 0.55, 0.3 - 0.3 * j, 0.2)  # noqa: F821
            else:
                for j in range(16):
                    v = ((i - 6) * 16 + j) / 32
                    takt.leg(einer(WIRBEL), t + j / 4, 0.18 + 0.55 * v + (0.12 if j % 4 == 0 else 0), 0, 0.2)  # noqa: F821
                    if j % 2 == 0:
                        takt.leg(einer(TOMS[2]), t + j / 4, 0.2 + 0.4 * v, -0.1, 0.2)  # noqa: F821
                for j in range(4):
                    takt.leg(einer(KICK), t + j, 0.85, 0, 0.04)  # noqa: F821
        else:
            muster = ((0, 1.5, 2.5), (0, 0.5, 2, 2.75), (0, 0.75, 1.5, 2, 2.5, 3.5))[teil]
            for wo in muster:
                if not (fuell and wo >= 2):
                    takt.leg(einer(KICK), t + wo, 0.95, 0, 0.04, 0.002)  # noqa: F821
            for wo in (1, 3):
                if not (fuell and wo == 3):
                    takt.leg(einer(SNARE), t + wo, 0.85, 0, 0.25, 0.003)  # noqa: F821
            for wo in (1.75, 2.25):
                if i % 2 and not fuell:
                    takt.leg(einer(GEIST), t + wo, 0.2, 0, 0.1)  # noqa: F821
            for j in range(8 if not fuell else 4):
                if teil == 0:
                    takt.leg(einer(AUF if j == 7 and i % 2 else ZU), t + j / 2, 0.26 if j % 2 == 0 else 0.17, 0.3, 0.05)  # noqa: F821
                elif teil == 1:
                    takt.leg(einer(RIDE), t + j / 2, 0.3 if j % 2 == 0 else 0.2, 0.3, 0.08)  # noqa: F821
                elif j % 2 == 0:
                    takt.leg(einer(AUF), t + j / 2, 0.34, 0.3, 0.08)  # noqa: F821
            if fuell:
                for j, (wo, was) in enumerate(((2, 3), (2.25, 3), (2.5, 0), (2.75, 0), (3, 1), (3.25, 1), (3.5, 2), (3.75, 2))):
                    takt.leg(einer(SNARE if was == 3 else TOMS[was]), t + wo, 0.6 + 0.03 * j, 0 if was == 3 else 0.35 - 0.35 * was, 0.2)  # noqa: F821
                takt.leg(einer(KICK), t + 2, 0.9)  # noqa: F821
                takt.leg(einer(KICK), t + 3, 0.9)  # noqa: F821
        # ---- Bass und gedämpfte Gitarre ----
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        g = griff(a)
        if teil < 2:
            for j, (sech, v) in enumerate(RIFF if teil == 0 or i % 2 == 0 else RIFF2):
                v = v if a in ("Em", "Am") or v in (0, 7, 12) else 12 if v == 10 else 4 if v == 5 else v
                grund.leg(bass(w + v, 0.09 if sech % 4 else 0.17), t + sech / 4, 0.62, 0, 0.02, 0.002)
                grund.leg(daempfer(g + v, j % 3), t + sech / 4, 0.44 if sech % 4 else 0.56, 0, 0.06, 0.002)
        elif teil == 2:
            for j in range(8):
                v = 12 if j == 7 else 7 if j == 5 else 0
                grund.leg(bass(w + v, 0.18), t + j / 2, 0.66, 0, 0.02, 0.002)
                grund.leg(daempfer(g, j % 3), t + j / 2, 0.5, 0, 0.06, 0.002)
                grund.leg(daempfer(g, j % 3), t + j / 2 + 0.25, 0.34, 0, 0.06, 0.002)
        else:
            for j in range(8):
                grund.leg(bass(w, 0.18), t + j / 2, 0.45 + (0.02 * (8 * i + j) / 3 if i > 3 else 0), 0, 0.02, 0.002)
            if i % 2 == 0:
                grund.leg(kraftakkord(g, 7.6 * s, 0), t, 0.34, 0, 0.2)
        # ---- Streicher: kurze Striche, darunter lange Celli ----
        hoch, tief = lage(a, 64), lage(a, 52)
        lauf = (0, 1, 2, 1, 3, 1, 2, 1, 0, 1, 2, 1, 3, 2, 1, 2) if teil != 1 else (0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0, 3, 0, 2, 3, 2)
        for j, q in enumerate(lauf):
            if teil == 3 and i < 4 and j % 2:
                continue
            v = (0.5 if j % 4 == 0 else 0.33) * (1 if teil < 3 else 0.6 + 0.06 * i)
            streicher.leg(VL.spiele(hoch[q], 0.3), t + j / 4, v, -0.45, 0.3, 0.008)  # noqa: F821
            streicher.leg(VA.spiele(tief[q], 0.3), t + j / 4, v * 0.95, 0.35, 0.3, 0.008)  # noqa: F821
            if j % 2 == 0:
                streicher.leg(VC.spiele(tief[0] - 12 if j % 8 else tief[0] - 12, 0.35), t + j / 4, v * 0.9, 0.1, 0.25, 0.008)  # noqa: F821
        streicher.leg(lang(VCLANG, tief[0] - 12, 3.9 * s, 0.05, 0.2), t, 0.34, 0.25, 0.3)  # noqa: F821
        streicher.leg(lang(VCLANG, tief[2] - 12, 3.9 * s, 0.05, 0.2), t, 0.26, -0.1, 0.3)  # noqa: F821
        # ---- Gitarrenwand, zweimal eingespielt für links und rechts ----
        schlaege = {0: ((0, 1.4), (1.5, 1.4), (3, 0.9)), 1: ((0, 2.9), (3, 0.45), (3.5, 0.45)), 2: ((0, 0.95), (1, 0.95), (2, 0.95), (3, 0.45), (3.5, 0.45)), 3: ((0, 3.9),)}[teil]
        for wo, d in schlaege:
            for seite in (-1, 1):
                gitarre.leg(kraftakkord(g, d * s * 0.97, seite), t + wo, 0.42, 0.85 * seite, 0.1, 0.012)
        # ---- Wild: Riesentrommeln, doppelte Bassdrum, China-Becken, Bläserstöße ----
        for j, wo in enumerate((0, 0.75, 1.5, 2, 2.75, 3.5)):
            wild.leg(einer(RIESE), t + wo, 0.62 if j in (0, 3) else 0.42, 0.3 * (-1) ** j, 0.3)  # noqa: F821
        for j in range(16):
            if j % 4 and teil < 3:
                wild.leg(einer(KICK), t + j / 4, 0.36, 0, 0.02, 0.002)  # noqa: F821
            wild.leg(einer(ZULEISE), t + j / 4, 0.2 if j % 2 else 0.28, -0.4, 0.05)  # noqa: F821
        if i % 2 == 0:
            wild.leg(einer(CHINA), t + (0 if i else 2), 0.3, -0.4, 0.15)  # noqa: F821
        for wo in ((0, 0.75, 1.5) if teil != 2 else (0, 1.5, 3)):
            for k, n in enumerate(lage(a, 52)[:3]):
                wild.leg(POSKURZ.spiele(n, 0.22, 0.08), t + wo, 0.24, 0.25 * (k - 1), 0.3, 0.004)  # noqa: F821
        if i == 7:
            x = SCHWELLER[:int(4 * s * R)]  # noqa: F821
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.5, 0.2, 0.2)
    # ---- Melodie: Hörner und Posaunen bei den Gitarren, Trompeten und Geigen darüber bei „wild“ ----
    for text, ab in ((M_A, 0), (M_B, 32), (M_C, 64), (M_D, 96)):
        for t, n, d in lies(text, ab):
            gitarre.leg(lang(HORN, n - 12, d * s * 0.95, 0.02, 0.12), t, 0.62, -0.25, 0.4)  # noqa: F821
            gitarre.leg(lang(POS, n - 12, d * s * 0.95, 0.02, 0.12), t, 0.48, 0.25, 0.35)  # noqa: F821
            wild.leg(lang(TRP, n, d * s * 0.93, 0.02, 0.1), t, 0.5, 0.15, 0.4)  # noqa: F821
            wild.leg(lang(VLLANG, n + 12, d * s * 0.97, 0.03, 0.12), t, 0.36, -0.35, 0.45)  # noqa: F821
    return {"takt": takt.mische(-17.5, 0.9, 30, 0.35, 0.25), "grund": grund.mische(-19, 0.6, 36, 0.35, 0.4), "streicher": streicher.mische(-22, 1.6, 70, 0.3, 0.3),
            "gitarre": gitarre.mische(-19.5, 1.2, 100, 0.6, 0.4), "wild": wild.mische(-19.5, 1.5, 40, 0.3, 0.3)}


def belohnung():
    """Zwei Takte Triumph in E-Dur. Darunter läuft nur das Schlagzeug weiter, deshalb passt es an jeder Stelle."""
    s = 60 / TEMPO
    b = Band(4, TEMPO)
    for t, n, d in ((0, "B4", 0.5), (0.5, "E5", 0.5), (1, "G#5", 0.5), (1.5, "A5", 1), (2.5, "G#5", 0.5), (3, "B5", 3)):
        n = note(n)
        kurz = d <= 0.5
        for v, laut in ((0, 0.6), (-12, 0.5)):
            b.leg(norm(TRPKURZ.spiele(n + v, d * s, 0.08)) if kurz else lang(TRP, n + v, d * s, 0.015, 0.4), t, laut, 0.2, 0.4, 0.002)  # noqa: F821
        b.leg(lang(VLLANG, n, d * s, 0.02, 0.4), t, 0.4, -0.3, 0.4, 0.002)  # noqa: F821
    for t, g, toene, d in ((0, "E2", ("B3", "E4", "G#4"), 1.4), (1.5, "A2", ("A3", "C#4", "E4"), 0.95), (2.5, "B2", ("B3", "D#4", "F#4"), 0.45), (3, "E2", ("B3", "E4", "G#4"), 3)):
        for seite in (-1, 1):
            b.leg(kraftakkord(note(g), d * s, 7 + seite), t, 0.34, 0.8 * seite, 0.15, 0.008)
        b.leg(bass(note(g) - 12 if note(g) - 12 >= 28 else note(g), d * s), t, 0.5, 0, 0.05, 0.002)
        for k, n in enumerate(toene):
            b.leg(lang(HORN, note(n), d * s, 0.02, 0.3), t, 0.36, 0.3 * (k - 1), 0.4, 0.002)  # noqa: F821
        b.leg(einer(RIESE), t, 0.6, 0, 0.3, 0.002)  # noqa: F821
    b.leg(KRACH[0], 0, 0.35, 0.2, 0.2, 0.002)  # noqa: F821
    b.leg(KRACH[1], 3, 0.55, -0.2, 0.2, 0.002)  # noqa: F821
    x = b.mische(-15, 1.6, 40, 0.35, 0.2)
    x = x[:int(3.9 * R)]    # danach setzen die anderen Spuren wieder ein
    n = int(1.2 * R)
    x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
    return x


def titel():
    """Dieselbe Melodie im halben Tempo: Cello, weite Streicher, klare Gitarre, ferne Trommeln."""
    s = 60 / TITELTEMPO
    b = Band(TITELTAKTE, TITELTEMPO)
    for t0, a in enumerate(F_A + F_C):
        t, tief, w = t0 * 4, lage(a, 52), note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        b.leg(lang(BASS, w, 3.8 * s, 0.02, 0.3), t, 0.3, 0, 0.05)  # noqa: F821
        for j, q in enumerate((0, 2, 3, 2, 1, 2, 3, 2)):
            b.leg(band(GIT.spiele(lage(a, 52)[q], 1.8, 0.5), 120, 5200, 1), t + j / 2, 0.36 if j else 0.46, 0.45 - 0.3 * (j % 3), 0.45, 0.014)  # noqa: F821
        for k, n in enumerate(tief[:3]):
            b.leg(lang(VLLANG, n + 12, 4.1 * s, 0.7, 0.8), t, 0.15 if t0 < 8 else 0.2, 0.5 * (k - 1), 0.6)  # noqa: F821
        b.leg(lang(VCLANG, tief[0] - 12, 4.0 * s, 0.4, 0.6), t, 0.24, 0.2, 0.4)  # noqa: F821
        b.leg(RIESE[0], t, 0.32, 0, 0.6)  # noqa: F821
        if t0 >= 8:
            for wo in (1.5, 2.5, 3.5):
                b.leg(RIESE[1], t + wo, 0.16, 0.2, 0.6)  # noqa: F821
        if t0 in (7, 15):
            b.leg(SCHWELLER[:int(4 * s * R)] * np.linspace(0, 1, len(SCHWELLER[:int(4 * s * R)])) ** 2, t, 0.16, 0.2, 0.4)  # noqa: F821
    for t, n, d in lies(M_A, 0):
        b.leg(lang(VCLANG, n, d * s * 0.98, 0.08, 0.25), t, 0.62, -0.1, 0.5, 0.012)  # noqa: F821
    for t, n, d in lies(M_C, 32):
        b.leg(lang(HORN, n - 12, d * s * 0.98, 0.06, 0.25), t, 0.42, -0.2, 0.6, 0.012)  # noqa: F821
        b.leg(lang(VLLANG, n, d * s * 0.98, 0.09, 0.25), t, 0.4, 0.2, 0.6, 0.012)  # noqa: F821
    return b.mische(-18, 2.4, 36, 0.3, 0.3)


def im_kreis(x):
    """Vorn und hinten ein Stück weiterspielen, damit der Sprung zurück nicht zu hören ist."""
    n = int(0.15 * R)
    return mit_marke(np.concatenate([x[-n:], x, x[:n]]))


if __name__ == "__main__":
    baue()
    spuren = kampf()
    alles = sum(spuren.values())
    print("Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(alles))), 2))
    for name, x in spuren.items():
        # Schlagzeug, Bass und gedämpfte Gitarre stehen ohnehin in der Mitte
        mono = name in ("takt", "grund")
        schreibe(f"{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
    schreibe("belohnung.mp3", mit_marke(belohnung()), 128000)
    schreibe("titel.mp3", im_kreis(titel()), 112000)
