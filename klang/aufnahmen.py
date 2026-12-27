"""Lädt die freien Aufnahmen aus .werkzeuge/klangquellen (vorher klang/hole.py) und macht daraus spielbare Instrumente."""
import glob
import os
import re

import numpy as np

import bpy  # noqa: F401  (aud gibt es nur zusammen mit bpy)
import aud
from baukasten import R, hz, norm

ORT = os.path.join(os.path.dirname(__file__), "..", ".werkzeuge", "klangquellen")
_lager = {}


def strecke(x, faktor):
    """Spielt `faktor`-mal so schnell ab, also auch höher."""
    if abs(faktor - 1) < 1e-5:
        return x
    return np.interp(np.arange(0, len(x) - 1, faktor), np.arange(len(x)), x)


def lade(pfad, stumm=0.004):
    """Mono, 44100 Hz, ohne Stille am Anfang, Spitze 1."""
    if pfad not in _lager:
        s = aud.Sound.file(pfad)
        rate, _ = s.specs
        x = np.asarray(s.data(), dtype=np.float64).mean(1)
        if rate > R:    # Höhen über der Grenze entfernen, sonst spiegeln sie sich
            f = np.fft.rfft(x)
            f[int(len(f) * R / rate * 0.97):] = 0
            x = np.fft.irfft(f, len(x))
        x = norm(strecke(x, rate / R) - np.mean(x))
        ab = max(0, int(np.argmax(np.abs(x) > 0.05)) - int(stumm * R))
        _lager[pfad] = x[ab:]
    return _lager[pfad]


def suche(ordner, muster):
    p = sorted(q for q in glob.glob(os.path.join(ORT, ordner, "*")) if re.search(muster, os.path.basename(q)))
    assert p, f"Nichts gefunden: {ordner} {muster}, vorher klang/hole.py aufrufen"
    return p


def nimm(ordner, muster, nr=0):
    p = suche(ordner, muster)
    return lade(p[nr % len(p)])


NAMEN = {"c": 0, "d": 2, "e": 4, "f": 5, "g": 7, "a": 9, "b": 11}


def tonlage(x, erwartet):
    """Gemessene Tonhöhe als Notenzahl, gesucht in einem Halbton um jede Oktave von `erwartet`."""
    a = int(min(0.12 * R, len(x) * 0.2))
    y = x[a:a + int(0.5 * R)]
    n = 2 ** 17
    s = np.abs(np.fft.rfft(y * np.hanning(len(y)), n))
    ak = np.fft.irfft(np.fft.rfft(y, n) * np.conj(np.fft.rfft(y, n)))[:R // 25]
    beste = (-9, 0)
    for okt in (-12, 0, 12):
        for c in np.arange(-0.8, 0.81, 0.02):
            f = hz(erwartet + okt + c)
            p = R / f
            if p + 1 >= len(ak):
                continue
            i = int(p)
            w = (ak[i] * (1 - p + i) + ak[i + 1] * (p - i)) / ak[0]
            # Obertöne müssen da sein, sonst gewinnt immer die tiefere Oktave
            g = sum(s[int(h * f * n / R) - 3:int(h * f * n / R) + 4].max() for h in (1, 3, 5)) / (sum(s[int(h * f * n / R) - 3:int(h * f * n / R) + 4].max() for h in range(1, 7)) + 1e-9)
            if w + 0.35 * min(g, 0.4) > beste[0]:
                beste = (w + 0.35 * min(g, 0.4), erwartet + okt + c)
    return beste[1]


class Instrument:
    """Spielt jede Note aus der nächstliegenden Aufnahme, wechselt dabei zwischen mehreren Fassungen."""

    def __init__(self, ordner, muster, oktave=0, einsatz=None, fest=None):
        """`einsatz`: nach so vielen Sekunden ist der Ton da, träge Anfänge werden abgeschnitten.
        `fest`: Stimmung in Halbtönen, wenn die Töne zum Messen zu kurz sind."""
        self.toene, self.nr, self.einsatz, self.fest = {}, 0, einsatz, fest
        for p in suche(ordner, muster):
            m = re.findall(r"(?:^|[_~])([A-Ga-g])([s#b]?)(-?\d)(?=[_.])", os.path.basename(p))[-1]
            n = NAMEN[m[0].lower()] + {"s": 1, "#": 1, "b": -1, "": 0}[m[1]] + 12 * (int(m[2]) + 1 + oktave)
            self.toene.setdefault(n, []).append(p)
        self.stimmung = {}

    def spiele(self, n, d, aus=0.06, an=0.0):
        """Note `n` für `d` Sekunden, danach in `aus` Sekunden verklingend."""
        q = min(self.toene, key=lambda t: (abs(t - n), t))
        self.nr += 1
        p = self.toene[q][self.nr % len(self.toene[q])]
        x = lade(p)
        if self.fest is not None:
            self.stimmung[p] = self.fest
        if p not in self.stimmung:
            v = tonlage(x, q) - q
            v -= 12 * round(v / 12)
            self.stimmung[p] = v if abs(v) < 0.6 else 0.0
        x = strecke(x, 2 ** ((n - q - self.stimmung[p]) / 12))
        if self.einsatz is not None:
            f = int(0.02 * R)
            e = np.sqrt(np.convolve(x[:R] ** 2, np.ones(f) / f, "same"))
            x = x[max(0, int(np.argmax(e > 0.5 * e[:int(0.6 * R)].max())) - int(self.einsatz * R)):]
            an = max(an, min(self.einsatz * 0.6, 0.02))
        x = x[:int((d + aus) * R)].copy()
        b = min(len(x), int(aus * R))
        x[-b:] *= np.linspace(1, 0, b) ** 1.5
        if an:
            a = min(len(x), int(an * R))
            x[:a] *= np.linspace(0, 1, a)
        return x
