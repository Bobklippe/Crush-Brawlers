"""Eigene Musik „Nagel mit Köpfchen“ für Tildas Dachgarten: ein schwingendes Handwerkerlied in G-Dur, bei Enge zieht der Sturm auf.
Aufruf: python klang/musik_dachgarten.py

Fünf gleich lange Spuren wie bei klang/musik.py, aber mit eigenem Tempo (176, geschwungene Achtel) und eigener Belohnungsmelodie (`dach-belohnung.mp3`).
takt: Hammer auf Holz, Stiefel, Ziegel, Säge, Holzblock, am Ende der Zeile antwortet der Amboss. grund: Zupfbass, gezupfte Gitarre, Pfeifen.
streicher: Klarinette mit der Melodie, gezupfte Geigen, Fagott. gitarre: Geigen laufen, Hörner und Posaunen setzen Stöße.
wild: der Sturm mit Riesentrommeln, Wind, Tuba, Trompeten und hohen Geigen. Pfeifen, Säge und Windstöße sind berechnet."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from aufnahmen import Instrument, lade, strecke, suche  # noqa: E402
from baukasten import R, band, huelle, mit_marke, norm, saettige, schreibe, wisch, zufall  # noqa: E402
from musik import AKKORD, Band, einer, im_kreis, lage, lang, merke, note  # noqa: E402

TEMPO, TAKTE, SCHWUNG = 176, 40, 0.64
SCHLAG = 60 / TEMPO
TAKTLAENGE = 4 * SCHLAG
AKKORD.update({"Cm": ("C2", "C", "D#", "G"), "E": ("E1", "E", "G#", "B"), "Bm": ("B1", "B", "D", "F#")})
FOLGE = ("G G C G G Em A D  G Em C Cm G D G D  C D Bm Em C D G B  Em Em C C Am Am B B  G Em C D G E Am D").split()
# Gezählt in Achteln, acht je Takt
MELODIE = [
    # Strophe: pfeifend bei der Arbeit, in die Pausen schlägt der Hammer
    "D4 2 G4 1 A4 1 B4 2 D5 2 | B4 3 G4 1 A4 2 B4 2 | C5 2 E5 1 D5 1 C5 2 A4 2 | B4 4 - 4 | D4 2 G4 1 A4 1 B4 2 D5 2 | E5 3 B4 1 D5 2 B4 2 | A4 2 C#5 1 B4 1 A4 2 G4 2 | F#4 2 A4 2 D5 2 - 2",
    "D4 2 G4 1 A4 1 B4 2 D5 2 | G5 3 F#5 1 E5 2 D5 2 | E5 2 C5 1 D5 1 E5 2 G5 2 | D#5 3 D5 1 C5 4 | B4 2 D5 1 B4 1 G4 2 B4 2 | A4 2 F#4 1 A4 1 D5 2 C5 2 | B4 2 G4 2 G4 2 - 2 | - 2 D5 1 D#5 1 E5 2 F#5 2",
    # Refrain
    "G5 3 E5 1 C5 2 E5 2 | F#5 3 D5 1 A4 2 D5 2 | D5 3 B4 1 F#4 2 B4 2 | B4 4 G4 2 B4 2 | E5 2 G5 1 E5 1 C5 2 E5 2 | D5 2 F#5 1 A5 1 F#5 2 D5 2 | G5 6 - 2 | - 2 B4 2 D#5 2 F#5 2",
    # Der Sturm: lange Töne über rasenden Achteln
    "E5 6 G5 2 | B5 6 A5 2 | G5 4 E5 4 | C5 8 | C5 6 E5 2 | A5 6 G5 2 | F#5 4 D#5 4 | B4 8",
    # Endspurt
    "G5 1 F#5 1 G5 1 D5 1 B4 1 D5 1 G5 2 | E5 1 D#5 1 E5 1 B4 1 G4 1 B4 1 E5 2 | C5 1 B4 1 C5 1 E5 1 G5 1 E5 1 C5 2 | D5 1 C#5 1 D5 1 F#5 1 A5 2 - 2 | "
    "G5 1 F#5 1 G5 1 D5 1 B4 1 D5 1 G5 2 | G#5 1 F#5 1 E5 1 D5 1 B4 1 D5 1 E5 2 | C5 1 E5 1 A5 1 G5 1 E5 1 C5 1 A4 2 | D5 2 D4 2 D5 2 - 2",
]


def sw(achtel):
    """Achtel in Viertel, die zweite Hälfte kommt später: Das ist der Schwung."""
    return achtel // 2 + (SCHWUNG if achtel % 2 else 0)


def lies(text, ab):
    """Beginn und Dauer in Vierteln."""
    aus = []
    for i, t in enumerate(text.split("|")):
        w, b = t.split(), ab + 8 * i
        for s, d in zip(w[::2], w[1::2]):
            if s != "-":
                aus.append((sw(b), note(s), sw(b + int(d)) - sw(b), b))
            b += int(d)
        assert b == ab + 8 * i + 8, f"Takt {i + 1} geht nicht auf: {t}"
    return aus


# ---- Instrumente ----
def schlaege(quellen, d, ab, tief=0.0, hoch=20000.0, k=1.5):
    """Mehrere Aufnahmen übereinander, sechs verschiedene Schläge."""
    aus = []
    for i in range(6):
        x = np.zeros(int(d * R))
        for liste, laut, tempo in quellen:
            y = norm(strecke(liste[i % len(liste)], tempo * (1 + 0.02 * (i % 3 - 1))))[:len(x)]
            x[:len(y)] += y * laut
        aus.append(norm(saettige(norm(band(x, tief, hoch, 1)) * huelle(len(x), 0.0005, ab), k)))
    return aus


def saege(d, hin):
    """Ein Zug der Handsäge: Zähne rattern erst langsam, dann schnell, beim Rückzug heller."""
    t = np.arange(int(d * R)) / R
    zug = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7
    zahn = 0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(50 + 75 * zug) / R)
    x = band(zufall.standard_normal(len(t)), 700 if hin else 1300, 3800 if hin else 5200, 1)
    return norm(x * zug * (0.25 + 0.75 * zahn ** 2))


def baue():
    M.baue()
    g, v = globals(), "orchester"
    alle = lambda *m: [lade(p) for p in suche(*m)]  # noqa: E731
    g["KLAR"], g["KLARKURZ"] = Instrument(v, "Clarinet~susLong.*_v3", 1, 0.03), Instrument(v, "Clarinet~stac.*_v3", 1, 0.025)
    g["FAGOTT"] = Instrument(v, "Bassoon~stac", 1, 0.025)
    g["GEIGENZUPF"], g["CELLOZUPF"] = Instrument(v, "Violin Section~Pizz", 1), Instrument(v, "Cello Section~pizzT", 1)
    g["ZUPF"], g["TUBA"] = Instrument(v, "Contrabass~Pizz~.*_v3_", 1), Instrument(v, "Tuba~stac", 1, 0.03)
    g["GEIGE"] = Instrument(v, "Solo Violin~Arco Vib", 0, 0.04)
    g["SAITE"], g["XYLO"] = Instrument("volk", "Strumstick.*_vl3", 1), Instrument("volk", "Xylo_Medium", 1)
    holz, hammer = alle("kenney", "impactWood_heavy"), alle("sammlung", "^(Wood-hammer|Hammer)")
    g["HAMMER"] = schlaege(((hammer, 1, 1), (holz, 0.8, 1.1), (alle("kenney", "impactPlank"), 0.5, 1)), 0.3, 0.12, 120, k=2)
    g["STIEFEL"] = schlaege(((M.KICK, 1, 1), (holz, 0.8, 0.8)), 0.35, 0.1, 75, 7000, 1.8)
    g["ZIEGEL"] = schlaege(((alle("kenney", "impactPlate_light"), 0.7, 1.3), (alle("kenney", "footstep_concrete"), 0.8, 1.4)), 0.16, 0.08, 500, 9000)
    g["AMBOSS"] = [norm(x[:int(0.7 * R)] * huelle(len(x[:int(0.7 * R)]), 0.0005, 0.4)) for x in alle("volk", "Anvil_Hit[12]_v[23]")]
    g["BLOCK"] = [norm(x[:int(0.2 * R)]) for x in alle("volk", "wood_click_(f|mp)")]
    g["SAEGE"] = [saege(0.62 * SCHLAG, True), saege(0.5 * SCHLAG, False)]
    g["BECKEN"] = [norm(x) for x in M.ZULEISE]


def pfiff(n, d):
    """Pfeifen mit den Lippen: fast ein reiner Ton, rutscht von unten hinein, etwas Atem dazu."""
    def tu():
        t = np.arange(int((d + 0.07) * R)) / R
        x = np.zeros(len(t))
        for cent, ab, laut in ((-6, 0, 1), (7, 0.012, 0.6)):
            hoehe = n + cent / 100 - 1.1 * np.exp(-t / 0.022) + 0.22 * np.sin(2 * np.pi * 5.8 * t) * np.clip((t - 0.13) * 5, 0, 1)
            ph = 2 * np.pi * np.cumsum(440 * 2 ** ((hoehe - 69) / 12)) / R
            x += laut * (np.sin(ph) + 0.07 * np.sin(2 * ph) + 0.03 * np.sin(3 * ph)) * np.clip((t - ab) / 0.022, 0, 1)
        f = 440 * 2 ** ((n - 69) / 12)
        x = norm(x) + 0.09 * norm(band(zufall.standard_normal(len(t)), 0.8 * f, 1.5 * f, 1))
        return norm(x * np.clip((d + 0.06 - t) / 0.06, 0, 1))
    return merke(("pfiff", n, round(d, 3)), tu)


def zupfbass(n, d):
    x = norm(ZUPF.spiele(n, d, 0.08))  # noqa: F821
    # Obertöne dazu, sonst ist der Bass auf dem Handy weg
    return norm(0.5 * band(x, 50) + 0.8 * norm(saettige(band(x, 140, 2500, 1), 3)))


def schrumm(b, toene, wo, d, laut, seite, runter=True):
    """Die Finger streifen die Saiten nacheinander, die Hand dämpft gleich wieder ab."""
    for k, n in enumerate(toene if runter else toene[::-1]):
        b.leg(norm(SAITE.spiele(n, d, 0.05)), wo + k * 0.022, laut * (1 - 0.1 * k), seite, 0.12, 0.002)  # noqa: F821


def kampf():
    s = SCHLAG
    takt, grund, streicher, gitarre, wild = (Band(TAKTE, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 4, t0 // 8, t0 % 8
        refrain, sturm, spurt = teil == 2, teil == 3, teil == 4
        antwort = t0 in (3, 7, 14, 22) or spurt and i in (3, 7)
        # ---- Takt: die Baustelle. Stiefel auf eins und drei, Hammer auf zwei und vier ----
        for wo, v in ((0, 1), (2, 0.85)) if not (refrain or spurt) else ((0, 1), (1, 0.6), (2, 0.9), (3, 0.6)):
            takt.leg(einer(STIEFEL), t + wo, 0.72 * v, 0, 0.06, 0.002)  # noqa: F821
        if i % 2:
            takt.leg(einer(STIEFEL), t + 1 + SCHWUNG, 0.42, 0, 0.06, 0.002)  # noqa: F821
        for wo in (1, 3):
            takt.leg(einer(HAMMER), t + wo, 1.25, 0.08, 0.2, 0.002)  # noqa: F821
        if i % 4 == 1:
            takt.leg(einer(HAMMER), t + 3 + SCHWUNG, 0.65, 0.08, 0.15, 0.002)  # noqa: F821
        for j in range(8):    # Ziegel klappern im Schwung, darüber ein leises Becken
            takt.leg(einer(ZIEGEL), t + sw(j), (0.42 if j % 4 == 2 else 0.25) if j % 2 == 0 else 0.38, -0.35, 0.08, 0.003)  # noqa: F821
            if refrain or sturm or spurt:
                takt.leg(einer(BECKEN), t + sw(j), 0.24 if j % 2 == 0 else 0.15, 0.35, 0.05, 0.003)  # noqa: F821
        if teil < 2 and i % 2 == 0:    # Ritsch, ratsch
            for wo, k in ((0, 0), (SCHWUNG, 1), (2, 0), (2 + SCHWUNG, 1)):
                takt.leg(SAEGE[k], t + wo, 0.42 if k == 0 else 0.32, 0.45, 0.1, 0.004)  # noqa: F821
        if refrain or spurt:
            for wo, v in ((0, 0.4), (SCHWUNG, 0.25), (1 + SCHWUNG, 0.4), (3, 0.3), (3 + SCHWUNG, 0.35)):
                takt.leg(einer(BLOCK), t + wo, v, -0.2, 0.12, 0.003)  # noqa: F821
        if antwort:    # Nagel sitzt: drei Schläge auf den Amboss
            for wo, v in ((2, 0.5), (2 + SCHWUNG, 0.35), (3, 0.6)) if t0 in (3, 7) else ((3, 0.55), (3 + SCHWUNG, 0.4)):
                takt.leg(AMBOSS[0 if wo < 3 else 1], t + wo, v, 0.2, 0.25, 0.002)  # noqa: F821
        if sturm and i in (3, 5) or i == 7:
            for j in range(4 if sturm and i < 7 else 6):
                takt.leg(einer(M.TOMS[min(2, j // 2)]), t + sw(2 + j if j < 6 else 7), 0.42 + 0.06 * j, 0.35 - 0.12 * j, 0.2)
        if i == 0:
            takt.leg(einer(M.KRACH), t, 0.32, 0.2, 0.1)
        # ---- Grund: Bass wechselt Grundton und Quinte, im Refrain und im Endspurt läuft er ----
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        quinte, terz = w + 7 if w < 34 else w - 5, w + ((note(AKKORD[a][2] + "2") - w) % 12)
        naechster = note(AKKORD[FOLGE[(t0 + 1) % len(FOLGE)]][0])
        naechster += 12 if naechster < 28 else 0
        if refrain or spurt:
            lauf = ((0, w), (1, terz), (2, quinte), (3, naechster + (1 if naechster < quinte else -1)))
        elif sturm:
            lauf = ((0, w), (SCHWUNG, w), (1, w), (2, quinte), (2 + SCHWUNG, w), (3, w))
        else:
            lauf = ((0, w), (2, quinte)) if i % 4 != 3 else ((0, w), (2, quinte), (3, terz))
        for wo, n in lauf:
            grund.leg(zupfbass(n, 0.8 * s if len(lauf) > 3 else 1.5 * s), t + wo, 0.62 if wo % 2 == 0 else 0.5, 0, 0.05, 0.003)
        hand = lage(a, 55)
        if sturm:    # wirbelnde Saiten
            for j in range(8):
                grund.leg(norm(SAITE.spiele(hand[(0, 2, 1, 3)[j % 4]], 0.3, 0.06)), t + sw(j), 0.42 if j % 2 == 0 else 0.3, 0.3 * (-1) ** j, 0.15, 0.004)  # noqa: F821
        else:        # Bass, Schrumm, Bass, Schrumm
            for wo, v in ((1, 0.4), (3, 0.4)):
                schrumm(grund, hand, t + wo, 0.16, v, -0.25)
            schrumm(grund, hand[1:], t + (1 if i % 2 else 3) + SCHWUNG, 0.1, 0.24, -0.25, False)
            for wo, q in ((0, 0), (2, 1)):
                grund.leg(norm(SAITE.spiele(hand[q], 0.5, 0.08)), t + wo, 0.34, 0.25, 0.12, 0.004)  # noqa: F821
        # ---- Streicher: gezupfte Geigen auf den leichten Zeiten, Fagott darunter ----
        hoch, tief = lage(a, 62), lage(a, 50)
        for wo in ((SCHWUNG, 1 + SCHWUNG, 2 + SCHWUNG) if not sturm else (0, 1, 2, 3)):
            for n in hoch[:3]:
                streicher.leg(norm(GEIGENZUPF.spiele(n, 0.3, 0.1)), t + wo, 0.17, -0.5, 0.25)  # noqa: F821
        for wo, n in ((0, tief[0]), (1, tief[2]), (2, tief[1]), (3, tief[2])):
            streicher.leg(norm(FAGOTT.spiele(n if n < 57 else n - 12, 0.2, 0.06)), t + wo, 0.27, 0.45, 0.2, 0.004)  # noqa: F821
            streicher.leg(norm(CELLOZUPF.spiele(tief[0] - 12 if wo % 2 == 0 else n, 0.35, 0.1)), t + wo, 0.22, 0.2, 0.2)  # noqa: F821
        # ---- Mitte: Geigen laufen, Blech setzt Stöße gegen den Takt ----
        for j, q in enumerate((0, 1, 2, 1, 3, 2, 1, 2)):
            v = 0.42 if j % 2 == 0 else 0.3
            gitarre.leg(M.VL.spiele(hoch[q], 0.28), t + sw(j), v, -0.45, 0.25, 0.006)
            gitarre.leg(M.VA.spiele(tief[q], 0.28), t + sw(j), v * 0.9, 0.4, 0.25, 0.006)
            if sturm:
                gitarre.leg(M.VL.spiele(hoch[(q + 1) % 4], 0.2), t + sw(j) + 0.33, 0.24, -0.3, 0.25, 0.006)
        stoesse = {0: (1 + SCHWUNG,), 1: (1 + SCHWUNG, 3), 2: (0, 1 + SCHWUNG, 3 + SCHWUNG), 3: (0, SCHWUNG, 2), 4: (0, 1 + SCHWUNG, 2 + SCHWUNG)}[teil]
        for wo in stoesse:
            for k, n in enumerate(lage(a, 50)[:3]):
                gitarre.leg(norm(M.POSKURZ.spiele(n, 0.17, 0.07)), t + wo, 0.27, 0.25 * (k - 1), 0.3, 0.004)
                gitarre.leg(lang(M.HORN, n, 0.24, 0.01, 0.08), t + wo, 0.2, -0.2, 0.35, 0.004)
        # ---- Wild: der Sturm rüttelt am Dach ----
        for j, (wo, v) in enumerate(((0, 0.75), (1 + SCHWUNG, 0.5), (2, 0.6), (3, 0.42), (3 + SCHWUNG, 0.5)) if not sturm else ((0, 0.8), (SCHWUNG, 0.42), (1, 0.5), (2, 0.7), (2 + SCHWUNG, 0.45), (3, 0.6), (3 + SCHWUNG, 0.5))):
            wild.leg(einer(M.RIESE), t + wo, v, 0.35 * (-1) ** j, 0.3)
        for wo in (1, 3):
            wild.leg(einer(M.SNARE), t + wo, 0.5, 0, 0.25, 0.002)
        for wo, n in ((0, w), (2, quinte)):
            wild.leg(norm(TUBA.spiele(n if n >= 34 else n + 12, 0.26, 0.1)), t + wo, 0.42, 0, 0.2, 0.004)  # noqa: F821
        for k, n in enumerate(lage(a, 57)[:3]):
            for wo in stoesse[-2:]:
                wild.leg(norm(M.TRPKURZ.spiele(n, 0.16, 0.07)), t + wo, 0.2, 0.3 * (k - 1), 0.35, 0.004)
        if i % 4 == 0:
            wild.leg(einer(M.KRACH), t, 0.42, -0.2, 0.2)
        if i % 4 == 2:    # Böe
            wild.leg(norm(band(wisch(7 * s, 260, 1500, 0.7, 0.6), 150, 4000, 1)), t, 0.24, 0.4 * (-1) ** (t0 // 4), 0.2)
        if i == 7:
            x = M.SCHWELLER[:int(4 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.42, 0.2, 0.2)
    # ---- Melodie ----
    for teil, text in enumerate(MELODIE):
        for t, n, d, b in lies(text, teil * 64):
            ruf, kurz = d * s, d < 0.9
            hoch = lage(FOLGE[b // 8], n + 3)[0]    # zweite Stimme darüber
            if teil < 2:
                grund.leg(pfiff(n + 12, ruf * 0.9), t, 0.4, 0.15, 0.3, 0.004)
                grund.leg(norm(SAITE.spiele(n, max(0.2, ruf), 0.1)), t, 0.4, 0.2, 0.15, 0.004)  # noqa: F821
            elif teil != 3:
                grund.leg(norm(SAITE.spiele(n, max(0.2, ruf), 0.1)), t, 0.6, 0.2, 0.15, 0.004)  # noqa: F821
                if teil == 2:
                    grund.leg(pfiff(n, ruf * 0.9), t, 0.36, 0.15, 0.3, 0.004)
            else:
                grund.leg(lang(KLAR, n - 12, ruf * 0.94, 0.02, 0.1), t, 0.4, 0.1, 0.3, 0.004)  # noqa: F821
            x = norm(KLARKURZ.spiele(n, ruf * 0.85, 0.05)) if kurz else lang(KLAR, n, ruf * 0.92, 0.01, 0.08)  # noqa: F821
            streicher.leg(x, t, 0.62 if kurz else 0.72, -0.1, 0.25, 0.003)
            if d >= 1.5 and teil != 3:    # Vorschlag wie ein Schluckauf
                streicher.leg(norm(KLARKURZ.spiele(n - 1, 0.05, 0.03)), max(0, t - 0.2), 0.3, -0.1, 0.25)  # noqa: F821
            if teil in (2, 4):
                streicher.leg(norm(XYLO.spiele(n + 12 if n < 74 else n, 0.35, 0.15)), t, 0.22, 0.4, 0.25, 0.003)  # noqa: F821
            if teil in (1, 2, 3, 4):
                gitarre.leg(lang(M.HORN, n - 12, ruf * 0.93, 0.012, 0.08), t, 0.5, 0.2, 0.35, 0.004)
                gitarre.leg(lang(GEIGE, n, ruf * 0.93, 0.01, 0.07), t, 0.36, -0.3, 0.3, 0.004)  # noqa: F821
            wild.leg(lang(M.TRP, n, ruf * 0.9, 0.01, 0.08), t, 0.5, 0.15, 0.35, 0.004)
            if teil in (2, 3):
                wild.leg(lang(M.TRP, hoch, ruf * 0.9, 0.01, 0.08), t, 0.26, 0.35, 0.35, 0.004)
                wild.leg(lang(M.VLLANG, n + 12, ruf * 0.95, 0.02, 0.1), t, 0.3, -0.35, 0.4)
    return {"takt": takt.mische(-17.5, 0.7, 30, 0.3, 0.25), "grund": grund.mische(-18.5, 0.7, 40, 0.35, 0.3), "streicher": streicher.mische(-19.5, 1.1, 90, 0.3, 0.3),
            "gitarre": gitarre.mische(-19.5, 1.3, 90, 0.4, 0.3), "wild": wild.mische(-19, 1.5, 45, 0.35, 0.3)}


def belohnung():
    """Zwei Takte Richtfest in G-Dur, darunter hämmert nur der Takt weiter. Am Ende sitzt der letzte Nagel."""
    s = SCHLAG
    b = Band(5, TEMPO)
    for e, n, d in ((0, "D5", 1), (1, "G5", 1), (2, "B5", 2), (4, "A5", 1), (5, "B5", 1), (6, "C6", 2), (8, "B5", 1), (9, "A5", 1), (10, "G5", 6)):
        t, n, ruf = sw(e), note(n), (sw(e + d) - sw(e)) * s
        b.leg(lang(M.TRP, n, ruf * 0.9, 0.01, 0.15), t, 0.42, 0.2, 0.35, 0.002)
        b.leg(lang(KLAR, n, ruf * 0.92, 0.01, 0.12), t, 0.5, -0.2, 0.3, 0.002)  # noqa: F821
        b.leg(pfiff(n, ruf * 0.9), t, 0.3, 0.3, 0.3, 0.002)
        b.leg(norm(XYLO.spiele(n, 0.4, 0.2)), t, 0.3, 0.4, 0.25, 0.002)  # noqa: F821
        b.leg(lang(GEIGE, n - 12, ruf * 0.95, 0.01, 0.12), t, 0.36, -0.4, 0.3, 0.002)  # noqa: F821
    for e, bass, toene, d in ((0, "G1", ("G3", "B3", "D4"), 1.5), (4, "D2", ("F#3", "A3", "D4"), 0.6), (6, "C2", ("G3", "C4", "E4"), 0.9), (8, "D2", ("F#3", "A3", "D4"), 0.6), (10, "G1", ("G3", "B3", "D4"), 2.8)):
        t = sw(e)
        b.leg(norm(TUBA.spiele(note(bass) if note(bass) >= 34 else note(bass) + 12, min(0.8, d * s), 0.15)), t, 0.42, 0, 0.2, 0.002)  # noqa: F821
        b.leg(zupfbass(note(bass), d * s), t, 0.45, 0, 0.05, 0.002)
        b.leg(einer(M.RIESE), t, 0.5, 0, 0.3, 0.002)
        schrumm(b, [note(x) + 12 for x in toene], t, max(0.25, d * s), 0.4, -0.25)
        for k, n in enumerate(toene):
            b.leg(lang(M.HORN, note(n), d * s * 0.95, 0.015, 0.2), t, 0.28, 0.3 * (k - 1), 0.35, 0.002)
    b.leg(M.KRACH[0], 5, 0.4, -0.2, 0.2, 0.002)
    for wo, v in ((6, 0.4), (6 + SCHWUNG, 0.4), (7, 0.7)):
        b.leg(AMBOSS[1], wo, v, 0.2, 0.3, 0.002)  # noqa: F821
    x = b.mische(-15, 1.2, 40, 0.35, 0.2)[:int((8 * s + 0.6) * R)]    # nach acht Schlägen setzen die anderen Spuren wieder ein
    n = int(1.0 * R)
    x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
    return x


if __name__ == "__main__":
    baue()
    spuren = kampf()
    print("Länge der Schleife", TAKTE * 4 * SCHLAG, "s. Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"dach-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
    schreibe("dach-belohnung.mp3", mit_marke(belohnung()), 128000)
