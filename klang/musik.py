"""Gemeinsame Bausteine für alle Lieder (Band, Instrumente, Verstärker) und die Belohnungsmelodie für Stücke im Tempo 150.
Aufruf: python klang/hole.py (einmal), dann python klang/musik.py. Die Lieder selbst stehen in klang/musik_<arena>.py.

Jedes Kampflied besteht aus fünf Spuren, die gleichzeitig laufen. Das Spiel blendet sie ein, je enger es wird:
takt und grund immer, dann streicher, gitarre und zuletzt wild. belohnung.mp3 erklingt beim Rauswurf über dem Takt allein."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import R, band, hall, mit_marke, norm, saettige, schreibe, zufall  # noqa: E402

TEMPO, TAKTE = 150, 32
TON = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def note(s):
    """D5, C#5, Bb4"""
    return TON[s[0]] + (1 if "#" in s else -1 if "b" in s else 0) + 12 * (int(s[-1]) + 1)


# Akkord: Grundton im Bass, dann die Töne für Streicher
AKKORD = {"Em": ("E1", "E", "G", "B"), "C": ("C2", "C", "E", "G"), "D": ("D2", "D", "F#", "A"), "B": ("B1", "B", "D#", "F#"), "G": ("G1", "G", "B", "D"),
          "A": ("A1", "A", "C#", "E"), "Am": ("A1", "A", "C", "E"), "F": ("F1", "F", "A", "C")}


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


def im_kreis(x):
    """Vorn und hinten ein Stück weiterspielen, damit der Sprung zurück nicht zu hören ist."""
    n = int(0.15 * R)
    return mit_marke(np.concatenate([x[-n:], x, x[:n]]))


if __name__ == "__main__":
    baue()
    schreibe("belohnung.mp3", mit_marke(belohnung()), 128000)
