"""Eigene Musik „Alarmstart“ für Beepbobs Trägerschiff: gebrochener Maschinenrhythmus mit Stahlschlägen, knurrender Synthbass, darüber ein weites Heldenthema, f-Moll nach F-Dur.
Aufruf: python klang/musik_traeger.py

Fünf gleich lange Spuren wie bei klang/musik.py, aber Tempo 172 und eigene Belohnungsmelodie (`traeger-belohnung.mp3`). Bei jedem Bassdrumschlag weichen Bass und Synthesizer kurz zurück, die Maschine atmet.
takt: Breakbeat, Stahlplatten, Druckluft. grund: knurrender Bass, Sequenzer, Thema als kühler Synthesizer. streicher: Flächen, abgesetzte Celli, Geigen mit dem Thema.
gitarre: Synthblech in Stößen, Hörner, Bass mit wanderndem Filter. wild: Alarmhupe, mächtiges tiefes Blech, Riesentrommeln, Hammerwerk, Trompeten. Hohe Dauertöne und Rauschflächen gibt es nicht."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import BLECH, R, band, huelle, metall, mit_marke, norm, obertoene, saettige, schreibe, wisch  # noqa: E402
from musik import AKKORD, Band, einer, im_kreis, lage, lang, merke, note  # noqa: E402

TEMPO, TAKTE = 172, 40
SCHLAG = 60 / TEMPO
TAKTLAENGE = 4 * SCHLAG
AKKORD.update({"Fm": ("F1", "F", "G#", "C"), "Db": ("C#2", "C#", "F", "G#"), "Ab": ("G#1", "G#", "C", "D#"), "Eb": ("D#2", "D#", "G", "A#"), "Bbm": ("A#1", "A#", "C#", "F"), "C": ("C2", "C", "E", "G"),
               "F": ("F1", "F", "A", "C"), "Gb": ("F#1", "F#", "A#", "C#")})
FOLGE = "Fm Fm Db Eb Fm Fm Bbm C  Fm Ab Db Eb Fm Ab Bbm C  Db Eb Fm Ab Bbm Eb F F  Fm Fm Gb Gb Db Db C C  Fm Db Ab Eb Fm Db Bbm C".split()
# Gezählt in Achteln, acht je Takt. Das Thema schreitet drei-drei-zwei über den rasenden Takt
MELODIE = [
    "F4 3 G#4 3 C5 2 | C5 6 A#4 2 | G#4 3 F4 3 C#5 2 | A#4 6 G4 2 | F4 3 G#4 3 C5 2 | D#5 4 C5 4 | C#5 3 A#4 3 F4 2 | G4 4 - 4",
    "C5 3 C5 3 F5 2 | D#5 6 C5 2 | C#5 3 G#4 3 F4 2 | G4 3 A#4 3 D#5 2 | C5 3 F5 3 G5 2 | G#5 6 D#5 2 | F5 3 C#5 3 A#4 2 | C5 3 E5 5",
    "F5 6 G#5 2 | G5 3 D#5 3 A#4 2 | C5 3 F5 3 G#5 2 | C6 4 G#5 4 | A#5 3 F5 3 C#5 2 | D#5 3 G5 3 A#5 2 | A5 8 | C6 4 A5 4",
    # Das Deck kippt: schwerer halber Takt, die Hupe ruft dazwischen
    "C5 8 | F4 4 G#4 4 | A#4 8 | C#5 4 A#4 4 | G#4 8 | F4 4 C#5 4 | E5 8 | G4 4 C5 4",
    "F5 1 C5 1 G#4 1 C5 1 F5 1 G5 1 G#5 2 | F5 1 C#5 1 G#4 1 C#5 1 F5 1 G#5 1 F5 2 | D#5 1 C5 1 G#4 1 C5 1 D#5 1 G#5 1 C6 2 | A#5 2 G5 2 D#5 2 A#4 2 | "
    "F5 1 C5 1 G#4 1 C5 1 F5 1 G5 1 G#5 2 | C#6 2 G#5 2 F5 2 C#5 2 | C#5 1 F5 1 A#5 1 F5 1 C#5 1 F5 1 A#5 2 | G5 2 E5 2 C5 4",
]
# Bassdrum des Breaks je Takt, zwei Fassungen im Wechsel, dazu der schwere halbe Takt
BREAK = ((0, 2.5), (0, 1.75, 2.5), (0, 0.75, 2.5))
SCHWER = ((0, 0.75), (0, 1.5, 3.5))


def lies(text, ab):
    """Beginn, Note, Dauer in Vierteln, dazu der Takt."""
    aus = []
    for i, t in enumerate(text.split("|")):
        w, b = t.split(), ab + 8 * i
        for s, d in zip(w[::2], w[1::2]):
            if s != "-":
                aus.append((b / 2, note(s), int(d) / 2, b // 8))
            b += int(d)
        assert b == ab + 8 * i + 8, f"Takt {i + 1} geht nicht auf: {t}"
    return aus


def kicks(t0):
    return SCHWER[t0 % 2] if t0 // 8 == 3 else BREAK[(0, 1, 0, 2)[t0 % 4]]


# ---- Instrumente ----
def baue():
    M.baue()
    g = globals()
    g["TUBA"], g["TUBALANG"] = Instrument("orchester", "Tuba~stac", 1, 0.03), Instrument("orchester", "Tuba~sus", 1, 0.06)
    blech = [lade(p) for p in suche("weltraum", "METLImpt")]
    amboss = [lade(p) for p in suche("volk", "Anvil_Hit[12]_v[23]")]
    g["PLATTE"] = []
    for i in range(5):    # Stahlplatte auf der Zwei und Vier: Snare, Blech und Amboss in einem
        n = int(0.4 * R)
        x = norm(M.SNARE[i % len(M.SNARE)])[:n].copy()
        x = np.pad(x, (0, n - len(x)))
        for y, laut in ((band(blech[i % len(blech)], 120, 5000, 1), 0.8), (band(amboss[i % len(amboss)], 300, 4200, 1), 0.3)):
            y = norm(y)[:n]
            x[:len(y)] += y * laut
        g["PLATTE"].append(norm(saettige(norm(x) * huelle(n, 0.0005, 0.2), 1.9)))
    g["STAHL"] = [norm(band(x, 90, 4500, 1)[:int(0.5 * R)] * huelle(len(x[:int(0.5 * R)]), 0.0005, 0.25)) for x in blech]
    g["ZISCH"] = norm(band(wisch(0.5, 3200, 900, 0.8, 0.08), 500, 6000, 1))


def zaehne(n, d, breit=9):
    """Drei verstimmte Sägezähne."""
    return merke(("zaehne", n, round(d, 3), breit), lambda: norm(sum(obertoene(n, d, 40, 1.0, verstimmt=v) for v in (-breit, 0, breit))))


def knurrer(n, d, weg):
    """Knurrender Bass: Verstimmte Sägezähne schweben gegeneinander, der Filter wandert. `weg`: 0 geht auf, 1 geht zu, 2 pulst in Achteltriolen."""
    def tu():
        x = zaehne(n + 12, d, 16)
        t = np.arange(len(x)) / R
        lagen = [band(x, 90, f, 2) for f in (320, 750, 1700)]
        q = {0: t / d, 1: 1 - t / d, 2: 0.5 - 0.5 * np.cos(2 * np.pi * t / (SCHLAG / 1.5))}[weg] * 1.9
        x = sum(norm(y) * np.clip(1 - np.abs(q - k), 0, 1) for k, y in enumerate(lagen))
        return norm((saettige(norm(x), 2.6) + 0.45 * obertoene(n, d, 2)) * huelle(len(x), 0.004, 0.04))
    return merke(("knurrer", n, round(d, 3), weg), tu)


def zahn(n, auf):
    """Ein Ton des Sequenzers: hohler Rechteckton, dessen Filter bei jedem Anschlag zuklappt. `auf` von 0 bis 7."""
    def tu():
        d = 0.1
        x = norm(obertoene(n, d, 24, 1.0, nur_ungerade=True))
        v = np.exp(-32 * np.arange(len(x)) / R)
        return norm((band(x, 150, 1500 + 300 * auf) * v + 0.6 * band(x, 150, 700) * (1 - v)) * huelle(len(x), 0.002, 0.05))
    return merke(("zahn", n, auf), tu)


def kuehl(n, d):
    """Kühler Soloton: Rechteck und Sägezahn, der Filter öffnet sich langsam, spätes Zittern."""
    def tu():
        x = 0.6 * obertoene(n, d + 0.08, 24, 1.0, nur_ungerade=True, vib=0.005) + 0.7 * obertoene(n, d + 0.08, 30, 1.0, verstimmt=7, vib=0.005) + 0.5 * obertoene(n - 12, d + 0.08, 30, 1.0, verstimmt=-6)
        v = np.clip(np.arange(len(x)) / R / 0.5, 0, 1)
        return norm(norm(band(x, 150, 1800) * (1 - 0.6 * v) + band(x, 150, 4200) * 0.6 * v) * huelle(len(x), 0.008, 0.08))
    return merke(("kuehl", n, round(d, 3)), tu)


def flaeche(n, d, hell=2300):
    return merke(("flaeche", n, round(d, 3), hell), lambda: norm(band(zaehne(n, d, 12), 60, hell, 2) * huelle(int(d * R), 0.25, 0.35)))


def fanfare(n, d):
    """Synthblech: Der Klang öffnet sich nach dem Einsatz."""
    def tu():
        x = zaehne(n, d, 8)
        t = np.arange(len(x)) / R
        v = (1 - np.exp(-t * 16)) * np.exp(-t * 1.3)
        return norm(norm(band(x, 40, 750) * (1 - v) + band(x, 40, 4300) * v) * huelle(len(x), 0.012, 0.08))
    return merke(("fanfare", n, round(d, 3)), tu)


def hammer(tief):
    """Dampfhammer auf Stahlplatte, ohne schrille Obertöne."""
    def tu():
        x = metall(0.5, 74 * tief, BLECH, 5.5) + 0.7 * metall(0.5, 151 * tief, (1, 1.47, 2.09, 2.56), 8)
        return norm(saettige(norm(band(x, 55, 2300, 2)), 1.6) * huelle(len(x), 0.001, 0.2))
    return merke(("hammer", tief), tu)


def hupe(n, d):
    """Alarmhupe eines großen Schiffs: tief, blechern, zieht beim Einsatz hoch. Kein Piepsen."""
    def tu():
        t = np.arange(int(d * R)) / R
        ph = 2 * np.pi * np.cumsum(440 * 2 ** ((n - 1.5 * np.exp(-t / 0.05) - 69) / 12)) / R
        x = sum(np.sin(h * ph) * a for h, a in ((1, 0.5), (2, 1), (3, 0.9), (4, 0.7), (5, 0.55), (6, 0.35), (7, 0.25), (8, 0.15)))
        return norm(saettige(norm(band(x, 180, 2400, 1)), 2.5) * huelle(len(t), 0.02, 0.08))
    return merke(("hupe", n, round(d, 3)), tu)


def atme(b, tiefe):
    """Nach jeder Bassdrum weicht die Spur kurz zurück und kommt wieder."""
    v = np.ones(b.n)
    for t0 in range(TAKTE):
        for wo in kicks(t0):
            i, n = int((t0 * 4 + wo) * SCHLAG * R), int(0.2 * R)
            orte = np.arange(i, i + n) % b.n
            v[orte] = np.minimum(v[orte], 1 - tiefe * (1 - np.linspace(0, 1, n)) ** 1.5)
    b.trocken *= v[:, None]
    return b


def kampf():
    s = SCHLAG
    takt, grund, streicher, synth, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 4, t0 // 8, t0 % 8
        refrain, kippt, spurt = teil == 2, teil == 3, teil == 4
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        hoch, tief, mitte = lage(a, 62), lage(a, 50), lage(a, 57)
        # ---- Takt: gebrochener Rhythmus, auf zwei und vier kracht die Stahlplatte ----
        for wo in kicks(t0):
            takt.leg(einer(M.KICK), t + wo, 0.95 if wo == 0 else 0.8, 0, 0.04, 0.001)
        for wo in (1, 3) if not kippt else (2,):
            takt.leg(einer(PLATTE), t + wo, 0.95 if not kippt else 1.15, 0.05, 0.22 if not kippt else 0.45, 0.001)  # noqa: F821
        geister = ((1.75, 0.22), (2.25, 0.3), (3.75, 0.26)) if i % 2 == 0 else ((0.75, 0.2), (2.25, 0.3), (3.5, 0.36), (3.75, 0.28))
        for wo, v in geister:
            takt.leg(einer(M.GEIST), t + wo, v * 1.3, 0.05, 0.12, 0.001)
        for j in range(8 if not (refrain or spurt) else 16):
            wo = j / (2 if not (refrain or spurt) else 4)
            takt.leg(einer(M.ZU if wo % 1 == 0.5 else M.ZULEISE), t + wo, 0.34 if wo % 1 == 0.5 else 0.2, 0.3, 0.05, 0.001)
        takt.leg(einer(STAHL), t + (3.5 if i % 2 else 1.5), 0.42, -0.4, 0.3, 0.002)  # noqa: F821
        takt.leg(hammer(0.75), t + (2.75 if i % 2 else 2.25), 0.34, 0.35, 0.25, 0.002)
        if i % 4 == 3:
            takt.leg(ZISCH, t + 3, 0.2, 0.5, 0.2, 0.002)  # noqa: F821
        if i == 7:    # Der Wirbel wird immer dichter
            for j in range(12):
                takt.leg(einer(M.WIRBEL), t + 2.5 + j / 8, 0.22 + 0.045 * j, 0, 0.15, 0.001)
        if i == 0:
            takt.leg(einer(M.KRACH), t, 0.36, 0.2, 0.12)
        # ---- Grund: Der Bass knurrt gegen den Takt, der Sequenzer tickt in Sechzehnteln ----
        lauf = ((0, 1.4, 0, 0), (1.5, 0.9, 0, 1), (2.5, 0.7, 12, 0), (3.25, 0.7, 0, 1)) if i % 2 == 0 else ((0, 0.7, 0, 1), (0.75, 0.7, 0, 1), (1.5, 1.4, 0, 2), (3, 0.45, 7, 0), (3.5, 0.45, 12, 0))
        if kippt:
            lauf = ((0, 3.8, 0, 2),) if i % 2 == 0 else ((0, 1.9, 0, 0), (2, 1.9, 0, 1))
        for wo, d, v, weg in lauf:
            v = v if w + v <= 45 else v - 12
            grund.leg(knurrer(w + v, d * s, weg), t + wo, 0.6, 0, 0.04, 0.001)
        for j in range(16):
            q = (0, 2, 1, 3, 0, 2, 3, 1, 2, 0, 3, 1, 2, 3, 1, 0)[j]
            if kippt and j % 4 == 3:
                continue
            grund.leg(zahn(mitte[q], i if teil < 3 else 7), t + j / 4, 0.34 if j % 4 == 0 else 0.25, 0.25, 0.2, 0.001)
        # ---- Streicher: kühle Fläche, Celli jagen in Sechzehnteln ----
        for k, n in enumerate(tief[:3]):
            streicher.leg(flaeche(n, 4 * s + 0.15), t, 0.2, 0.7 * (k - 1), 0.45)
        streicher.leg(lang(M.VCLANG, tief[0] - 12, 3.95 * s, 0.1, 0.25), t, 0.32, 0.25, 0.35)
        for j in range(16 if not kippt else 8):
            wo, q = (j / 4, (0, 0, 2, 0, 0, 1, 0, 2, 0, 0, 3, 0, 2, 0, 1, 2)[j]) if not kippt else (j / 2, (0, 1, 2, 1, 3, 2, 1, 2)[j])
            v = 0.5 if wo in (0, 1.5, 3) else 0.32
            streicher.leg(M.VC.spiele(tief[q], 0.16), t + wo, v, 0.2, 0.2, 0.004)
            streicher.leg(M.VA.spiele(tief[q], 0.16), t + wo, v * 0.8, 0.45, 0.2, 0.004)
        # ---- Mitte: Synthblech stößt drei-drei-zwei, dazu ein zweiter Knurrer ----
        stoss = {0: ((0, 0.5), (1.5, 0.5)), 1: ((0, 0.5), (1.5, 0.5), (3, 0.4)), 2: ((0, 1.2), (1.5, 1.2), (3, 0.7)), 3: ((0, 3.6),), 4: ((0, 0.5), (0.75, 0.5), (1.5, 0.9), (3, 0.7))}[teil]
        for wo, d in stoss:
            for k, n in enumerate(tief[:3]):
                synth.leg(fanfare(n, d * s), t + wo, 0.36, 0.6 * (k - 1), 0.25, 0.003)
                synth.leg(lang(M.HORN, n, max(0.22, d * s * 0.9), 0.01, 0.08), t + wo, 0.26, 0.3 * (1 - k), 0.35, 0.003)
        for wo, v in ((0.5, 0), (1.25, 1), (2.5, 2), (3.5, 1)):
            synth.leg(knurrer(w + 12 if w + 12 < 46 else w, 0.42 * s, v % 2), t + wo, 0.36, 0.5 * (-1) ** v, 0.12, 0.002)
        for j, wo in enumerate((0, 0.75, 1.5, 2.25, 3, 3.5)):
            synth.leg(M.VL.spiele(hoch[(0, 1, 2, 3, 2, 1)[j]], 0.24), t + wo, 0.46, -0.45, 0.25, 0.004)
        # ---- Wild: Alarm! Tiefes Blech wälzt sich heran, das Hammerwerk läuft ----
        for j, wo in enumerate((0, 0.75, 1.5, 2.5, 3, 3.5) if i % 2 else (0, 0.75, 1.5, 2.5, 3.25)):
            wild.leg(einer(M.RIESE), t + wo, 0.8 if wo == 0 else 0.5, 0.35 * (-1) ** j, 0.3)
        for j, wo in enumerate((0.5, 1.25, 2, 3.25)):
            wild.leg(hammer((1.0, 0.75, 1.2, 0.6)[j]), t + wo, 0.34, 0.5 * (-1) ** j, 0.3, 0.002)
        for j in range(16):
            if j % 4 and (refrain or spurt):
                wild.leg(einer(M.GEIST), t + j / 4, 0.3, -0.2, 0.15, 0.001)
        if i % 2 == 0:
            for n, v in ((w if w >= 34 else w + 12, 0.6), (w + 12 if w >= 34 else w + 24, 0.4)):
                wild.leg(lang(TUBALANG if n < 46 else M.POS, n, 3.2 * s, 0.03, 0.3) * 1.0, t, v, 0, 0.35, 0.004)  # noqa: F821
        for wo, d in stoss:
            for k, n in enumerate(lage(a, 45)[:3]):
                wild.leg(norm(M.POSKURZ.spiele(n, 0.24, 0.08)), t + wo, 0.32, 0.3 * (k - 1), 0.35, 0.004)
        if kippt and i % 2 == 0 or i in (0, 4) and teil in (0, 1):    # Die Hupe ruft zweimal in Grundton und Quinte
            for wo, v in ((0, 0), (1, 7), (2, 0), (3, 7)) if kippt else ((0, 0), (1, 7)):
                n = tief[0] if tief[0] <= 57 else tief[0] - 12
                wild.leg(hupe(n + v, 0.92 * s), t + wo, 0.3, 0.35, 0.4, 0.002)
        if i % 4 == 0:
            wild.leg(einer(M.KRACH), t, 0.42, -0.2, 0.2)
        if i == 7:
            x = M.SCHWELLER[:int(4 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.42, 0.2, 0.2)
    # ---- Thema ----
    for teil, text in enumerate(MELODIE):
        for t, n, d, b in lies(text, teil * 64):
            ruf, kurz = d * s, d < 1
            grund.leg(kuehl(n, ruf * 0.94), t, 0.56, -0.1, 0.3, 0.002)
            streicher.leg(lang(M.VLLANG, n, ruf * 0.97, 0.015, 0.1) if not kurz else norm(M.VL.spiele(n, 0.24)), t, 0.6, -0.35, 0.4, 0.004)
            synth.leg(lang(M.HORN, n - 12, ruf * 0.95, 0.012, 0.1), t, 0.62, -0.2, 0.4, 0.004)
            synth.leg(fanfare(n - 12, ruf * 0.95), t, 0.3, 0.2, 0.3, 0.003)
            tr = n if n <= 82 else n - 12
            unten = max(x for x in lage(FOLGE[b], tr - 11) + lage(FOLGE[b], tr - 7) if x < tr - 2)
            wild.leg(lang(M.TRP, tr, ruf * 0.93, 0.012, 0.08), t, 0.56, 0.15, 0.4, 0.004)
            wild.leg(lang(M.TRP, unten, ruf * 0.93, 0.012, 0.08), t, 0.32, 0.35, 0.4, 0.004)
            wild.leg(lang(M.POS, tr - 12, ruf * 0.93, 0.012, 0.08), t, 0.4, -0.3, 0.4, 0.004)
    return {"takt": takt.mische(-17.5, 0.8, 45, 0.25, 0.25), "grund": atme(grund, 0.55).mische(-18.5, 0.8, 55, 0.25, 0.3), "streicher": atme(streicher, 0.35).mische(-20, 1.6, 80, 0.3, 0.3),
            "gitarre": atme(synth, 0.45).mische(-19.5, 1.4, 75, 0.3, 0.3), "wild": wild.mische(-19, 1.6, 45, 0.25, 0.3)}


def belohnung():
    """Zwei Takte Triumph in F-Dur, darunter läuft nur der Takt weiter: Das Schiff ist gerettet."""
    s = SCHLAG
    b = Band(5, TEMPO)
    for t, n, d in ((0, "C5", 0.75), (0.75, "F5", 0.75), (1.5, "A5", 0.5), (2, "A#5", 1), (3, "G5", 0.5), (3.5, "A#5", 0.5), (4, "A5", 0.5), (4.5, "G5", 0.5), (5, "C6", 3)):
        n, ruf = note(n), d * s
        tr = n if n <= 83 else n - 12
        b.leg(lang(M.TRP, tr, ruf * 0.92, 0.01, 0.15), t, 0.5, 0.2, 0.35, 0.002)
        b.leg(lang(M.HORN, tr - 12, ruf * 0.95, 0.01, 0.15), t, 0.44, -0.3, 0.35, 0.002)
        b.leg(kuehl(n, ruf * 0.95), t, 0.38, 0, 0.3, 0.002)
    for t, bass, toene, d in ((0, "F1", ("A3", "C4", "F4"), 1.9), (2, "A#1", ("A#3", "D4", "F4"), 0.95), (3, "D#2", ("G3", "A#3", "D#4"), 0.95), (4, "C2", ("G3", "C4", "E4"), 0.9), (5, "F1", ("A3", "C4", "F4"), 2.9)):
        w = note(bass) if note(bass) >= 28 else note(bass) + 12
        b.leg(knurrer(w, d * s, 0), t, 0.4, 0, 0.05, 0.002)
        b.leg(einer(M.RIESE), t, 0.6, 0, 0.3, 0.002)
        for k, n in enumerate(toene):
            b.leg(fanfare(note(n), d * s), t, 0.26, 0.6 * (k - 1), 0.3, 0.002)
            b.leg(lang(M.POS, note(n), d * s * 0.95, 0.015, 0.2), t, 0.24, 0.3 * (1 - k), 0.35, 0.002)
    b.leg(M.KRACH[0], 5, 0.5, -0.2, 0.2, 0.002)
    b.leg(hammer(1.0), 5, 0.5, 0.2, 0.3, 0.002)
    x = b.mische(-15, 1.4, 45, 0.3, 0.2)[:int((8 * s + 0.6) * R)]    # nach acht Schlägen setzen die anderen Spuren wieder ein
    n = int(1.0 * R)
    x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
    return x


if __name__ == "__main__":
    baue()
    spuren = kampf()
    print("Länge der Schleife", TAKTE * TAKTLAENGE, "s. Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"traeger-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
    schreibe("traeger-belohnung.mp3", mit_marke(belohnung()), 128000)
