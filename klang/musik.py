"""Eigene Musik: „Sturm auf dem Dach“ für den Kampf und dieselbe Melodie ruhig fürs Titelbild.
Aufruf: python klang/musik.py. Schreibt kampf.mp3, hitze.mp3 (Zusatzspur, wenn es eng wird) und titel.mp3.
Jedes Stück läuft nahtlos im Kreis: Was am Ende nachklingt, liegt schon am Anfang."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from baukasten import BLECH, R, abkling, band, gleiten, hall, huelle, metall, mit_marke, norm, obertoene, rauschen, saettige, saite, schreibe, zeit, zufall  # noqa: E402

TON = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def note(s):
    """D5, C#5, Bb4"""
    return TON[s[0]] + (1 if "#" in s else -1 if "b" in s else 0) + 12 * (int(s[-1]) + 1)


AKKORD = {"Dm": ("D3", "A3", "D4", "F4"), "C": ("C3", "G3", "C4", "E4"), "F": ("F2", "C4", "F4", "A4"), "Gm": ("G2", "Bb3", "D4", "G4"),
          "A": ("A2", "A3", "C#4", "E4"), "Bb": ("Bb2", "Bb3", "D4", "F4")}

# Melodie: Takt für Takt, Ton und Länge in Vierteln
A1 = """D5 1.5 F5 .5 E5 .5 D5 .5 A4 1 | C5 .5 D5 .5 F5 1 G5 .5 F5 .5 D5 1 | E5 1.5 G5 .5 E5 .5 C5 .5 G4 1 | A4 .5 C5 .5 D5 3
A5 1.5 G5 .5 F5 .5 G5 .5 A5 1 | G5 .5 E5 .5 C5 1 E5 .5 G5 .5 E5 1 | D5 .5 Bb4 .5 D5 1 E5 .5 C#5 .5 A4 1 | D5 2 - 1 A4 .5 C5 .5"""
A2 = """D5 1.5 F5 .5 E5 .5 D5 .5 A4 1 | C5 .5 D5 .5 F5 1 G5 .5 F5 .5 D5 1 | E5 1.5 G5 .5 E5 .5 C5 .5 G4 1 | A4 .5 C5 .5 D5 3
F5 .5 A5 .5 C6 1 A5 .5 F5 .5 A5 1 | G5 1 E5 .5 G5 .5 C6 1 G5 1 | Bb5 .5 A5 .5 G5 1 A5 .5 G5 .5 E5 1 | D5 3 - 1"""
B1 = """D5 1 F5 1 Bb5 2 | A5 1.5 G5 .5 F5 2 | G5 1 E5 1 C5 1 E5 1 | F5 1 E5 .5 D5 2.5
D5 1 F5 1 Bb5 2 | C6 1.5 Bb5 .5 A5 2 | Bb5 1 A5 .5 G5 .5 D5 1 G5 1 | A5 3 - 1"""
F_A = ["Dm", "Dm", "C", "Dm", "F", "C", "Gm A", "Dm"]
F_B = ["Bb", "F", "C", "Dm", "Bb", "F", "Gm", "A"]
F_C = ["Dm", "Dm", "Bb", "C", "Dm", "Dm", "Gm", "A"]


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


def harmonie(folge, ab=0.0):
    for i, takt in enumerate(folge):
        w = takt.split()
        for j, a in enumerate(w):
            yield ab + 4 * i + 4 * j / len(w), 4 / len(w), a


class Band:
    """Eine Spur im Kreis, links und rechts, mit eigenem Weg in den Hall."""

    def __init__(self, takte, tempo):
        self.schlag = 60 / tempo
        self.n = int(round(takte * 4 * self.schlag * R))
        self.trocken = np.zeros((self.n, 2))
        self.nass = np.zeros((self.n, 2))

    def leg(self, x, beat, laut, seite=0.0, raum=0.15, mensch=0.006):
        i = int((beat * self.schlag + zufall.uniform(0, mensch)) * R)
        s = np.sqrt([(1 - seite) / 2, (1 + seite) / 2]) * laut
        orte = np.arange(i, i + len(x)) % self.n
        klang = x[:, None] * s
        np.add.at(self.trocken, orte, klang)
        np.add.at(self.nass, orte, klang * raum)

    def mische(self, dauer=1.6, k=1.3, ziel=0.86, glanz=0.25):
        # Den Hall ebenfalls im Kreis falten
        aus = self.trocken.copy()
        for s in (0, 1):
            h = hall(self.nass[:, s], 1.0, dauer, 260, 6500, spur=s)
            h[:self.n] -= self.nass[:, s]
            np.add.at(aus[:, s], np.arange(len(h)) % self.n, h * 0.9)
        # Sanfter Begrenzer, dreifach gelegt, damit auch er im Kreis läuft
        fenster = int(0.05 * R)
        pegel = np.sqrt(np.convolve(np.tile(np.mean(aus ** 2, 1), 3), np.ones(fenster) / fenster, "same")[self.n:2 * self.n])
        mitte = np.sqrt(np.mean(aus ** 2))
        aus /= np.maximum(1, pegel / (1.5 * mitte))[:, None] ** 0.6
        # Etwas mehr Glanz oben, etwas weniger Bauch, das trägt auch auf Handylautsprechern
        for s in (0, 1):
            drei = np.tile(aus[:, s], 3)
            aus[:, s] = (0.8 * drei + 0.2 * band(drei, 200, flanke=1) + glanz * band(drei, 1800, flanke=1))[self.n:2 * self.n]
        return norm(saettige(norm(aus) * 1.1, k), ziel)


def pauke():
    x = abkling(gleiten(0.3, 150, 47, 30), 11)
    return saettige(x + np.pad(abkling(band(rauschen(0.02), 1500, 7000), 200), (0, len(x) - int(0.02 * R))) * 0.5, 1.6)


def trommel():
    t = zeit(0.24)
    return norm(np.sin(2 * np.pi * 186 * t) * np.exp(-24 * t) * 0.6 + band(rauschen(0.24), 900, 9500) * np.exp(-17 * t) * 1.3)


def becken(d, k):
    return norm(abkling(band(rauschen(d), 6500, 15000), k))


def tom(f):
    return norm(abkling(gleiten(0.4, f * 1.6, f, 16), 9) + np.pad(abkling(band(rauschen(0.05), 200, 2500), 70), (0, int(0.4 * R) - int(0.05 * R))) * 0.5)


PAUKE, TROMMEL, ZU, AUF, KRACH = pauke(), trommel(), becken(0.06, 75), becken(0.3, 13), becken(1.8, 2.8)
TOMS = [tom(f) for f in (150, 116, 88)]
_lager = {}


def merke(schluessel, tu):
    if schluessel not in _lager:
        _lager[schluessel] = tu()
    return _lager[schluessel]


def bass(n, d):
    def tu():
        x = obertoene(n, d, 14, 0.95, dumpf=1.5) + 0.6 * obertoene(n - 0, d, 1)
        return norm(saettige(norm(x), 1.6) * huelle(len(x), 0.004, 0.05) * np.exp(-1.6 * zeit(d)[:len(x)]))
    return merke(("bass", n, round(d, 3)), tu)


def quetsche(n, d, anschlag=0.02):
    """Akkordeon: zwei leicht verstimmte Zungen."""
    def tu():
        x = obertoene(n, d, 13, 0.8, nur_ungerade=True, verstimmt=-6) + obertoene(n, d, 13, 0.8, verstimmt=7)
        return norm(band(x, 180, 4200, 1) * huelle(len(x), anschlag, min(0.09, d / 3)))
    return merke(("quetsche", n, round(d, 3), anschlag), tu)


def mandoline(n, d, hell=0.65):
    a, b = saite(n, d, hell, 0.9955), saite(n + 0.07, d, hell, 0.9955)
    v = int(0.009 * R)
    return norm(a + np.concatenate([np.zeros(v), b[:-v]]) * 0.8)


def geige(n, d):
    def tu():
        x = obertoene(n, d, 22, 0.92, vib=0.006, oeffne=0.12) + 0.5 * obertoene(n, d, 18, 0.95, vib=0.005, verstimmt=8, oeffne=0.15)
        x = x + band(rauschen(d)[:len(x)], 2500, 7000) * 0.05
        x = band(x, 250, 6500, 1) + 0.7 * band(x, 900, 1500, 2) + 0.5 * band(x, 2600, 3500, 2)
        return norm(x * huelle(len(x), 0.035, min(0.1, d / 3)))
    return merke(("geige", n, round(d, 3)), tu)


def blaeser(n, d):
    def tu():
        x = sum(obertoene(n, d, 20, 0.72, dumpf=0.25, oeffne=0.10, verstimmt=v) for v in (-7, 0, 8))
        return norm(saettige(norm(x), 1.4) * huelle(len(x), 0.018, min(0.09, d / 3)))
    return merke(("blaeser", n, round(d, 3)), tu)


def kampf():
    tempo, s = 144, 60 / 144
    b, h = Band(32, tempo), Band(32, tempo)
    folge = [(0, F_A), (32, F_A), (64, F_B), (96, F_C)]
    ruhig = lambda t: 96 <= t < 112  # noqa: E731  Takt 25 bis 28: Luft holen
    # Schlagzeug
    for takt in range(32):
        t = takt * 4
        if takt in (0, 8, 16, 28):
            b.leg(KRACH, t, 0.34, 0.25, 0.3)
        if ruhig(t):
            for j, (wo, was) in enumerate(((0, 2), (0.75, 2), (1.5, 1), (2, 2), (2.75, 1), (3, 0), (3.5, 1))):
                b.leg(TOMS[was], t + wo, 0.5 if j else 0.62, (was - 1) * -0.5, 0.35)
        elif takt >= 28:
            # Wirbel, der in den Anfang zurückführt
            for j in range(16):
                b.leg(TROMMEL, t + j / 4, 0.09 + 0.30 * ((takt - 28) * 16 + j) / 64 + (0.1 if j % 4 == 0 else 0), -0.1, 0.2)
            for j in range(4):
                b.leg(PAUKE, t + j, 0.72, 0, 0.03)
        else:
            for wo in (0, 1.5, 2) if takt % 2 else (0, 2, 2.5):
                b.leg(PAUKE, t + wo, 0.85, 0, 0.03, 0.002)
            for wo in (1, 3):
                b.leg(TROMMEL, t + wo, 0.55, -0.08, 0.22, 0.003)
            for j in range(8):
                b.leg(AUF if j == 7 and takt % 4 == 3 else ZU, t + j / 2, 0.20 if j % 2 else 0.13, 0.35, 0.05)
            if takt % 8 == 7:
                for j, was in enumerate((0, 0, 1, 1, 2, 2)):
                    b.leg(TOMS[was], t + 2.5 + j / 4, 0.5, 0.4 - 0.4 * was, 0.2)
        # Zusatzspur: durchlaufende Sechzehntel, tiefe Trommeln, Händeklatschen
        for j in range(16):
            h.leg(ZU, t + j / 4, 0.16 + 0.12 * (j % 4 == 2), -0.4, 0.05)
        for wo in (0, 0.75, 1.5, 2, 2.75, 3.5):
            h.leg(TOMS[2], t + wo, 0.6, 0.1, 0.2)
        h.leg(TROMMEL, t + 1, 0.3, 0.3, 0.4)
        h.leg(TROMMEL, t + 3, 0.3, 0.3, 0.4)
    # Bass, Akkordeon, Mandoline
    for ab, f in folge:
        for t, d, a in harmonie(f, ab):
            toene = [note(x) for x in AKKORD[a]]
            grund = toene[0] - (12 if toene[0] > 47 else 0)
            for j in range(int(d * 2)):
                if ruhig(t):
                    if j % 4 == 0:
                        b.leg(bass(grund, 1.9 * s), t + j / 2, 0.5, 0, 0.02)
                else:
                    n = grund + (12 if j % 4 == 3 else 7 if j % 8 == 6 else 0)
                    b.leg(bass(n, 0.46 * s), t + j / 2, 0.56 if j % 2 == 0 else 0.44, 0, 0.02, 0.003)
            for j in range(int(d)):
                for i, n in enumerate(toene[1:]):
                    if ruhig(t):
                        if j == 0:
                            b.leg(quetsche(n, d * s * 0.98, 0.25), t, 0.085, 0.3 * (i - 1), 0.4)
                    else:
                        b.leg(quetsche(n, 0.3 * s), t + j + 0.5, 0.115, 0.3 * (i - 1) - 0.25, 0.2)
            muster = (1, 2, 3, 2, 1, 3, 2, 3)
            for j in range(int(d * 2)):
                n = toene[muster[j % 8]] + 12
                b.leg(mandoline(n, 0.9 * s, 0.75), t + j / 2, 0.22 if ruhig(t) else 0.125, 0.5, 0.25)
            for j in range(int(d * 4)):
                h.leg(mandoline(toene[1 + (j * 2) % 3] + 12, 0.4 * s, 0.9), t + j / 4, 0.17, -0.5 + (j % 2), 0.2)
    # Melodie: erst Geige, dann mit Bläsern, im Mittelteil beide weit auseinander
    for t, n, d in lies(A1, 0):
        b.leg(geige(n, d * s * 0.96), t, 0.34, 0.12, 0.35)
        b.leg(mandoline(n, min(d, 1.5) * s), t, 0.2, -0.3, 0.3)
    for t, n, d in lies(A2, 32):
        b.leg(geige(n, d * s * 0.96), t, 0.32, 0.2, 0.35)
        b.leg(blaeser(n - 12, d * s * 0.9), t, 0.25, -0.2, 0.3)
    for t, n, d in lies(B1, 64):
        b.leg(geige(n, d * s * 0.98), t, 0.34, 0.25, 0.45)
        b.leg(blaeser(n - 12, d * s * 0.95), t, 0.28, -0.25, 0.35)
        b.leg(quetsche(n - 12, d * s * 0.95), t, 0.11, 0, 0.3)
        h.leg(blaeser(n, d * s * 0.92), t, 0.2, 0, 0.4)
    # Bläserrufe im letzten Teil, sie kündigen die Melodie wieder an
    for takt, wo, toene in [(t, w, x) for t in (28, 29, 30, 31) for w, x in ((0, None), (0.75, None), (1.5, None))]:
        a = F_C[takt - 24].split()[0]
        for n in AKKORD[a][1:]:
            b.leg(blaeser(note(n), 0.42 * s), takt * 4 + wo, 0.17, 0.1, 0.35, 0.003)
    for t, n, d in lies("A4 .5 C5 .5 D5 3 | F5 .5 E5 .5 D5 3 | D5 .5 F5 .5 G5 1 F5 .5 D5 .5 G5 1 | A5 1 G5 1 E5 1 C#5 1", 112):
        b.leg(geige(n, d * s * 0.96), t, 0.3, 0.2, 0.4)
    return b.mische(1.3, 1.5, 0.88, 1.0), h.mische(1.0, 1.2, 0.7, 0.9)


def titel():
    tempo, s = 86, 60 / 86
    b = Band(16, tempo)
    for ab, f in ((0, F_A), (32, F_B)):
        for t, d, a in harmonie(f, ab):
            toene = [note(x) for x in AKKORD[a]]
            b.leg(bass(toene[0] - (12 if toene[0] > 47 else 0), d * s * 0.95), t, 0.34, 0, 0.1)
            for i, n in enumerate(toene[1:]):
                b.leg(quetsche(n, d * s * 1.02, 0.4), t, 0.10, 0.45 * (i - 1), 0.6)
            for j in range(int(d * 2)):
                b.leg(mandoline(toene[(0, 2, 3, 1, 2, 3, 1, 2)[j % 8]] + (12 if j % 8 else 0), 1.9 * s, 0.4), t + j / 2, 0.24 if j else 0.3, 0.45 - 0.9 * (j % 2), 0.5, 0.014)
    for t, n, d in lies(A1, 0):
        b.leg(mandoline(n, max(1.2, d) * s, 0.55), t, 0.44, -0.1, 0.55, 0.012)
    for t, n, d in lies(B1, 32):
        b.leg(geige(n, d * s * 1.0), t, 0.2, 0.15, 0.8, 0.012)
        b.leg(mandoline(n - 12, max(1, d) * s, 0.5), t, 0.25, -0.25, 0.5, 0.012)
    for takt in range(16):
        b.leg(TOMS[2], takt * 4, 0.22, 0, 0.6)
        b.leg(becken(0.09, 45), takt * 4 + 2, 0.05, 0.4, 0.4)
        b.leg(metall(1.4, 1174, BLECH[:4], 4), takt * 4 + 3.5, 0.025, 0.7, 0.9)
    return b.mische(2.4, 1.1, 0.8)


def im_kreis(x):
    """Vorn und hinten ein Stück weiterspielen, damit der Sprung zurück nicht zu hören ist."""
    n = int(0.15 * R)
    return mit_marke(np.concatenate([x[-n:], x, x[:n]]))


if __name__ == "__main__":
    k, h = kampf()
    t = titel()
    schreibe("kampf.mp3", im_kreis(k), 128000)
    schreibe("hitze.mp3", im_kreis(h.mean(1, keepdims=True)), 80000)
    schreibe("titel.mp3", im_kreis(t), 112000)
    print("Länge", len(k) / R, len(h) / R, len(t) / R)
