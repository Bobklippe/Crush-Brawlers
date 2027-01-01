"""Eigene Musik „Halt die Laterne hoch“ für Onnos Leuchtturm: ein stampfendes Seemannslied in d-Dorisch, wiegender Sechsachteltakt.
Aufruf: python klang/musik_leuchtturm.py

Fünf gleich lange Spuren wie bei klang/musik.py, aber mit eigenem Tempo und eigener Belohnungsmelodie (`turm-belohnung.mp3`).
takt: Stiefel, Klatschen, Rahmentrommel. grund: Zupfbass, Akkordeon, leiser Vorsänger. streicher: Geige und Konzertina mit der Melodie.
gitarre: Männerchor antwortet, Hörner. wild: Riesentrommeln wie Brandung, Tuba, Trompeten, Geige in Achteln.
Das Akkordeon entsteht aus zwei verstimmten Mundharmonikas (beides Durchschlagzungen), der Chor ist berechnet."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import GLOCKE, R, band, huelle, metall, mit_marke, norm, saettige, schreibe, wisch, zufall  # noqa: E402
from musik import AKKORD, Band, einer, im_kreis, lage, lang, merke, note  # noqa: E402

# Gezählt wird in Achteln, sechs je Takt. Ein Schlag (Stiefel) sind drei Achtel: 112 Schläge in der Minute
SCHLAG = 60 / 112
ACHTEL, TAKTE, TEMPO = SCHLAG / 3, 48, 112 * 3
TAKTLAENGE = 6 * ACHTEL
AKKORD.update({"Dm": ("D2", "D", "F", "A"), "F": ("F1", "F", "A", "C"), "C": ("C2", "C", "E", "G"), "Bb": ("A#1", "A#", "D", "F"), "G": ("G1", "G", "B", "D"), "Am": ("A1", "A", "C", "E"), "A": ("A1", "A", "C#", "E")})
FOLGE = ("Dm Dm F C Dm Am C Dm  F Am F C Bb C Dm Dm  F F C C G G Dm Dm  F F C C Bb C Dm Dm  Dm Dm G G Dm Dm A A  Dm C Bb A Dm C Bb A").split()
MELODIE = [
    # Strophe: der Vorsänger ruft zwei Takte, die Mannschaft antwortet zwei Takte
    "D4 2 D4 1 F4 2 G4 1 | A4 3 D5 2 C5 1 | A4 2 F4 1 A4 2 A4 1 | G4 3 E4 3 | D4 2 D4 1 F4 2 G4 1 | A4 2 B4 1 C5 3 | A4 2 G4 1 E4 2 C4 1 | D4 4 - 2",
    "A4 2 A4 1 C5 2 D5 1 | E5 2 D5 1 C5 2 A4 1 | C5 2 A4 1 F4 2 A4 1 | G4 3 E4 3 | D5 2 D5 1 F5 2 D5 1 | E5 2 C5 1 G4 2 A4 1 | F4 2 E4 1 D4 2 C4 1 | D4 4 - 2",
    # Refrain: alle zusammen
    "C5 3 A4 2 C5 1 | F5 4 E5 1 D5 1 | E5 3 C5 2 D5 1 | C5 3 G4 3 | B4 3 B4 2 C5 1 | D5 3 B4 2 G4 1 | A4 3 F4 2 E4 1 | D4 4 - 2",
    "C5 3 A4 2 C5 1 | F5 4 G5 1 F5 1 | E5 3 C5 2 D5 1 | E5 3 G5 3 | F5 3 D5 2 F5 1 | E5 3 C5 2 E5 1 | D5 6 | D5 4 - 2",
    # Die See zieht sich zurück und holt Luft
    "D4 6 | F4 3 E4 3 | G4 6 | B4 3 A4 3 | A4 6 | F4 3 D4 3 | E4 6 | C#5 3 A4 3",
    # Tanz an Deck, durchlaufende Achtel
    "D5 1 A4 1 F4 1 D4 1 F4 1 A4 1 | C5 1 G4 1 E4 1 C4 1 E4 1 G4 1 | A#4 1 D5 1 F5 1 D5 1 A#4 1 F4 1 | E4 1 A4 1 C#5 1 E5 2 C#5 1 | "
    "D5 1 E5 1 F5 1 A5 1 F5 1 D5 1 | E5 1 G5 1 E5 1 C5 1 D5 1 E5 1 | F5 1 D5 1 A#4 1 F5 1 D5 1 A#4 1 | C#5 2 E5 1 A5 3",
]


def lies(text, ab):
    aus = []
    for i, t in enumerate(text.split("|")):
        w, b = t.split(), ab + 6 * i
        for s, d in zip(w[::2], w[1::2]):
            if s != "-":
                aus.append((b, note(s), int(d)))
            b += int(d)
        assert b == ab + 6 * i + 6, f"Takt {i + 1} geht nicht auf: {t}"
    return aus


# ---- Instrumente ----
def baue():
    M.baue()
    g, v = globals(), "orchester"
    g["GEIGE"], g["GEIGEKURZ"] = Instrument(v, "Solo Violin~Arco Vib", 0, 0.04), Instrument(v, "Solo Violin~spic", 1, 0.022)
    g["ZUPF"] = Instrument(v, "Contrabass~Pizz~.*_v3_", 1)
    g["TUBA"] = Instrument(v, "Tuba~stac", 1, 0.03)
    g["ZUNGE"], g["ZUNGEHART"] = Instrument("volk", "Super64_Normal", 1, 0.03), Instrument("volk", "Super64_Accented", 1, 0.03)
    klatscher = [lade(p) for p in suche("volk", "Clap_rr")]
    g["KLATSCH"] = []
    for i in range(6):    # Mehrere klatschen fast gleichzeitig
        x = np.zeros(int(0.45 * R))
        for j in range(5):
            y, ab = klatscher[(i + j) % len(klatscher)], int(zufall.uniform(0, 0.022) * R)
            y = M.norm(y)[:len(x) - ab]
            x[ab:ab + len(y)] += y * zufall.uniform(0.6, 1)
        g["KLATSCH"].append(norm(saettige(norm(x + 0.8 * band(x, 1200, 6000)), 1.6)))
    holz = [lade(p) for p in suche("kenney", "impactWood_heavy|footstep_wood")]
    rahmen = [lade(p) for p in suche("volk", "HDrumL_Hit_v3")]
    g["STIEFEL"] = []
    for i in range(6):    # Stiefel auf Planken: dumpfer Boden, Holz und Absatz
        x = np.zeros(int(0.5 * R))
        for y, laut in ((M.KICK[i % len(M.KICK)], 0.8), (band(rahmen[i % len(rahmen)], 60, 900), 0.6), (holz[i % len(holz)], 0.75), (holz[(i + 3) % len(holz)], 0.55)):
            ab = int(zufall.uniform(0, 0.012) * R)
            y = norm(y)[:len(x) - ab]
            x[ab:ab + len(y)] += y * laut
        g["STIEFEL"].append(norm(saettige(norm(x) * huelle(len(x), 0.0005, 0.15), 1.8)))
    g["RAHMEN"] = [norm(lade(p)[:int(0.6 * R)]) for p in suche("volk", "HDrumS_Hit_v[23]")]
    g["RAHMENZU"] = [norm(lade(p)[:int(0.25 * R)]) for p in suche("volk", "HDrumS_HitMuted")]
    g["SCHELLE"] = [norm(lade(p)[:int(0.35 * R)]) for p in suche("volk", "Tamb1_Hit")]
    g["GLOCKENTON"] = norm(metall(2.6, 660, GLOCKE, 2.0) + 0.5 * metall(2.6, 1320, GLOCKE, 3.5))


def akkordeon(n, d, hart=False):
    """Zwei leicht verstimmte Zungen und eine tiefere, das ergibt das Schweben."""
    def tu():
        x = np.zeros(int((d + 0.08) * R))
        for v, cent, laut in ((0, -7, 1), (0, 8, 0.9), (-12, 1, 0.35)):
            y = (ZUNGEHART if hart else ZUNGE).spiele(n + v + cent / 100, d, 0.07)[:len(x)]  # noqa: F821
            x[:len(y)] += norm(y) * laut
        # Der Balg drückt an und hält dann gleichmäßig
        return norm(band(x, 90, 7000, 1) * np.interp(np.arange(len(x)) / R, [0, 0.03, 0.12, 9], [0, 1, 0.82, 0.8]))
    return merke(("akkordeon", n, round(d, 3), hart), tu)


# Selbstlaute: Resonanzen des Rachens als (Mitte, Breite)
LAUT = {"u": ((330, 60), (750, 90), (2300, 120), (2700, 130), (3100, 150)), "o": ((430, 60), (780, 80), (2400, 120), (2700, 130), (3100, 150)),
        "a": ((620, 80), (1050, 90), (2450, 120), (2750, 130), (3200, 150)), "e": ((450, 70), (1700, 110), (2450, 120), (2800, 140), (3300, 160))}


def farbe(f, laut, groesse):
    """Hintereinander geschaltet wie im echten Rachen. Nebeneinander gelegt klang es nach Blech statt nach Menschen."""
    a = 1.0
    for m, b in LAUT[laut]:
        m *= groesse
        a *= m * m / np.sqrt((m * m - f * f) ** 2 + (b * f) ** 2)
    return a


def chor(n, d, von="u", nach="o", leute=9, rau=0.05, ruf=0.0):
    """Mehrere Männer singen denselben Ton, jeder etwas anders. `ruf` lässt den Ton am Ende um so viele Halbtöne fallen."""
    def tu():
        lang_ = int((d + 0.2) * R)
        x, t = np.zeros(lang_), np.arange(lang_) / R
        misch, stuetz, f0 = np.clip(t / 0.09, 0, 1), np.arange(0, d + 1, 0.05), 440 * 2 ** ((n - 69) / 12)
        for _ in range(leute):
            cent = zufall.normal(0, 14) + np.interp(t, stuetz, zufall.normal(0, 9, len(stuetz)))
            cent = cent + 35 * np.sin(2 * np.pi * zufall.uniform(5, 6.2) * t + zufall.uniform(0, 6)) * np.clip(t * 4, 0, 1)
            f = 440 * 2 ** ((n + cent / 100 - ruf * np.clip((t - 0.35 * d) / d, 0, 1) ** 1.5 - 69) / 12)
            ph = 2 * np.pi * np.cumsum(f) / R
            groesse, y = zufall.uniform(0.92, 1.08), np.zeros(lang_)
            for h in range(1, int(5000 / f0) + 1):
                a, b = farbe(h * f0, von, groesse), farbe(h * f0, nach, groesse)
                y += np.sin(h * ph + zufall.uniform(0, 0.5)) * (a + (b - a) * misch) / h
            y *= 1 + rau * np.sin(ph / 2)
            y = norm(y) + 0.03 * band(zufall.standard_normal(lang_), 1500, 6000, 1)
            ab = zufall.uniform(0, 0.03)
            x += y * np.clip((t - ab) / 0.05, 0, 1) * np.clip((d + 0.18 - t) / 0.16, 0, 1) * zufall.uniform(0.75, 1)
        return norm(x)
    return merke(("chor", n, round(d, 3), von, nach, leute, ruf), tu)


def hey(i):
    """Ruf der Mannschaft auf den Schlag."""
    teile = [chor(n + i % 2, 0.2, "e", "e" if i % 2 else "a", 7, 0.2, 5) for n in (50, 57, 62)]
    return norm(sum(teile))


def brandung(d):
    """Eine Welle läuft auf und bricht."""
    x = band(wisch(d, 300, 2600, 0.9, 0.72), 120, 7000, 1)
    return norm(x)


def kampf():
    s = ACHTEL
    # Band rechnet in Vierteln: 48 Takte zu sechs Achteln sind 72 mal vier
    takt, grund, streicher, gitarre, wild = (Band(TAKTE * 6 // 4, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 6, t0 // 8, t0 % 8
        refrain, stille, tanz = teil in (2, 3), teil == 4, teil == 5
        # ---- Takt: Stiefel auf eins, Klatschen auf zwei, dazwischen wiegt die Rahmentrommel ----
        takt.leg(einer(STIEFEL), t, 1.0, -0.1, 0.12, 0.002)  # noqa: F821
        if not stille or i >= 4:
            takt.leg(einer(KLATSCH), t + 3, 1.0, 0.15, 0.25, 0.003)  # noqa: F821
        takt.leg(einer(STIEFEL), t + 3, 0.55, 0.1, 0.1, 0.002)  # noqa: F821
        if refrain or tanz:
            takt.leg(einer(STIEFEL), t + 2, 0.4, 0.2, 0.1)  # noqa: F821
            takt.leg(einer(STIEFEL), t + 5, 0.5, -0.2, 0.1)  # noqa: F821
        for j, v in enumerate((0.5, 0.16, 0.34, 0.42, 0.16, 0.38)):
            takt.leg(einer(RAHMEN if j in (0, 3) else RAHMENZU), t + j, v * (0.6 if stille else 1), 0.35, 0.12)  # noqa: F821
        if refrain or tanz:
            for j in range(6):
                takt.leg(einer(SCHELLE), t + j, 0.3 if j % 3 == 0 else 0.15, -0.4, 0.1)  # noqa: F821
        if i == 7:    # Übergang: polternde Stiefel
            for j, wo in enumerate((3.5, 4, 4.5, 5, 5.5)):
                takt.leg(einer(STIEFEL), t + wo, 0.45 + 0.09 * j, 0.3 - 0.15 * j, 0.15)  # noqa: F821
        if i == 0:
            takt.leg(GLOCKENTON, t, 0.2, 0.4, 0.4)  # noqa: F821
        if stille and i >= 6:
            for j in range(12):
                takt.leg(einer(M.TOMS[2]), t + j / 2, 0.18 + 0.5 * ((i - 6) * 12 + j) / 24, -0.1, 0.25)
        # ---- Grund: Zupfbass mit Grundton und Quinte, Akkordeon schlägt nach ----
        w = note(AKKORD[a][0])
        w += 12 if w < 31 else 0
        quinte = w + 7 if w + 7 < 45 else w - 5
        for wo, n, v in ((0, w, 1), (3, quinte, 0.8), (5, w, 0.45)) if not tanz else ((0, w, 1), (2, w, 0.5), (3, quinte, 0.85), (5, w + 12 if w < 36 else w, 0.55)):
            x = norm(ZUPF.spiele(n, 2.4 * s, 0.08))  # noqa: F821
            # Obertöne dazu, sonst ist der Bass auf dem Handy weg
            grund.leg(norm(0.5 * band(x, 60) + 0.8 * norm(saettige(band(x, 140, 2500, 1), 3))), t + wo, 0.6 * v, 0, 0.05, 0.003)
        toene = lage(a, 57)[:3]
        for k, n in enumerate(toene):
            if stille:
                if i % 2 == 0:
                    grund.leg(akkordeon(n, 11.6 * s), t, 0.17, 0.3 * (k - 1), 0.25)
            else:
                for wo, v in ((1, 0.24), (2, 0.38), (4, 0.24), (5, 0.4)):
                    grund.leg(akkordeon(n, 0.62 * s, True), t + wo, v, 0.3 * (k - 1), 0.12, 0.003)
        # ---- Streicher: Geige streicht unter der Melodie Doppelgriffe ----
        hoch = lage(a, 55)
        for wo in (2, 5) if not stille else ():
            for n in hoch[:2]:
                streicher.leg(norm(GEIGEKURZ.spiele(n + 12, 0.18, 0.08)), t + wo, 0.2, -0.45, 0.25)  # noqa: F821
        streicher.leg(lang(M.VCLANG, lage(a, 45)[0], 5.9 * s, 0.08, 0.2), t, 0.24, 0.3, 0.35)
        # ---- Chor, Hörner ----
        unten = lage(a, 45)
        if refrain or stille or tanz:
            for k, n in enumerate(unten[:3]):
                if refrain:
                    gitarre.leg(chor(n, 5.4 * s, "u", "o"), t, 0.17, 0.5 * (k - 1), 0.35)
                elif stille:
                    if i % 2 == 0:
                        gitarre.leg(chor(n, 11 * s, "u", "u"), t, 0.26, 0.5 * (k - 1), 0.5)
                else:
                    gitarre.leg(chor(n, 1.6 * s, "o", "a"), t, 0.32, 0.5 * (k - 1), 0.3, 0.003)
                    gitarre.leg(chor(n, 1.1 * s, "o", "a"), t + 3, 0.26, 0.5 * (k - 1), 0.3, 0.003)
        if teil < 2 and i in (3, 7) or refrain and i in (1, 5) or tanz and i in (3, 7):
            gitarre.leg(hey(i), t + (3 if i != 7 or tanz else 4), 0.6, 0.1, 0.35, 0.003)
        for n in unten[:2]:
            gitarre.leg(lang(M.HORN, n, 5.6 * s, 0.05, 0.2), t, 0.12, -0.3, 0.4)
        # ---- Wild: die Brandung schlägt gegen den Fels ----
        for j, (wo, v) in enumerate(((0, 0.75), (2, 0.4), (3, 0.62), (5, 0.45)) if not tanz else ((0, 0.75), (1, 0.35), (2, 0.42), (3, 0.65), (4, 0.35), (5, 0.45))):
            wild.leg(einer(M.RIESE), t + wo, v, 0.35 * (-1) ** j, 0.35)
        for wo in (0, 3):
            wild.leg(norm(TUBA.spiele(w if w >= 34 else w + 12, 0.32, 0.1)), t + wo, 0.42, 0, 0.25, 0.004)  # noqa: F821
        for wo in (0, 2, 3) if i % 2 else (0, 3):
            for k, n in enumerate(lage(a, 50)[:3]):
                wild.leg(M.POSKURZ.spiele(n, 0.2, 0.08), t + wo, 0.2, 0.25 * (k - 1), 0.35, 0.004)
        if i % 4 == 2:
            wild.leg(brandung(12 * s * 1.15), t, 0.3, 0.3 * (-1) ** (t0 // 4), 0.2)
        if i % 4 == 0:
            wild.leg(einer(M.KRACH), t, 0.42, -0.2, 0.2)
        if i == 7:
            x = M.SCHWELLER[:int(6 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.45, 0.2, 0.2)
    # ---- Melodie ----
    for teil, text in enumerate(MELODIE):
        for t, n, d in lies(text, teil * 48):
            i, ruf = int(t // 6) % 8, d * s
            antwort = teil < 2 and i % 4 >= 2
            # Vorsänger leise schon im Grund, damit man das Lied von Anfang an erkennt
            if teil < 2 and not antwort:
                grund.leg(akkordeon(n, ruf * 0.9, True), t, 0.5, -0.2, 0.2, 0.004)
            # Geige: kurze Töne gestoßen, lange gestrichen, mit Vorschlag von unten auf schweren langen Tönen
            geige = lang(GEIGE, n + (12 if n < 62 and teil < 2 else 0), ruf * 0.95, 0.012, 0.08) if d > 1 else norm(GEIGE.spiele(n, ruf * 0.85, 0.05, 0.006))  # noqa: F821
            streicher.leg(geige, t, 0.56 if d > 1 else 0.5, -0.25, 0.35, 0.004)
            if d >= 3 and not teil == 4:
                streicher.leg(norm(GEIGE.spiele(n - 2, 0.05, 0.03)), t - 0.28 if t else 0, 0.3, -0.25, 0.3)  # noqa: F821
            if teil != 5:
                streicher.leg(akkordeon(n, ruf * 0.94), t, 0.36, 0.3, 0.25, 0.004)
            # Mannschaft: antwortet in der Strophe, singt den Refrain ganz mit
            if antwort or teil in (2, 3):
                gitarre.leg(chor(n - 12, ruf * 0.86, "u" if d > 1 else "o", "o" if d < 4 else "a", 12), t, 0.95, -0.05, 0.35, 0.004)
                gitarre.leg(lang(M.HORN, n - 12, ruf * 0.94, 0.02, 0.1), t, 0.2, 0.25, 0.4)
            elif teil == 5 and d == 3:
                gitarre.leg(chor(n - 12, ruf, "o", "a", 8), t, 0.6, 0, 0.35)
            if teil in (2, 3) or antwort:
                wild.leg(lang(M.TRP, n, ruf * 0.92, 0.015, 0.08), t, 0.42, 0.2, 0.35, 0.004)
            if teil in (1, 3, 5):
                # Zweite Geige eine Terz oder Quarte höher, je nach Akkord
                h = next(x for x in lage(FOLGE[int(t // 6)], n + 3))
                wild.leg(norm(GEIGE.spiele(h, ruf * 0.88, 0.06, 0.008)), t, 0.3, -0.5, 0.35, 0.004)  # noqa: F821
    # In langen Refraintönen läuft oben eine Geige in Achteln durch
    for t0 in range(16, 32):
        h = lage(FOLGE[t0], 74)
        for j, q in enumerate((0, 1, 2, 3, 2, 1)):
            wild.leg(norm(GEIGEKURZ.spiele(h[q], 0.16, 0.06)), t0 * 6 + j, 0.24 if j % 3 else 0.32, -0.5, 0.3, 0.005)  # noqa: F821
    return {"takt": takt.mische(-17.5, 0.9, 30, 0.3, 0.2), "grund": grund.mische(-18.5, 0.7, 36, 0.3, 0.3), "streicher": streicher.mische(-19.5, 1.4, 90, 0.25, 0.25),
            "gitarre": gitarre.mische(-18.5, 1.5, 90, 0.9, 0.3), "wild": wild.mische(-19, 1.6, 45, 0.45, 0.3)}


def belohnung():
    """Vier Takte Jubel in D-Dur: Die Mannschaft reißt die Mützen hoch. Darunter stampft nur der Takt weiter."""
    s = ACHTEL
    b = Band(9, TEMPO)
    for t, n, d in ((0, "A4", 2), (2, "D5", 1), (3, "F#5", 2), (5, "G5", 1), (6, "A5", 3), (9, "G5", 2), (11, "E5", 1), (12, "F#5", 2), (14, "E5", 1), (15, "D5", 7)):
        n, ruf = note(n), d * s
        b.leg(lang(M.TRP, n, ruf * 0.9, 0.012, 0.15), t, 0.42, 0.25, 0.35, 0.002)
        b.leg(lang(GEIGE, n, ruf * 0.95, 0.012, 0.15), t, 0.42, -0.35, 0.35, 0.002)  # noqa: F821
        b.leg(akkordeon(n, ruf * 0.93, True), t, 0.34, 0.1, 0.2, 0.002)
        b.leg(chor(n - 12, ruf * 0.88, "o", "a", 8), t, 0.55, 0, 0.35, 0.002)
    for t, bass, toene, d in ((0, "D2", ("A3", "D4", "F#4"), 6), (6, "A1", ("A3", "C#4", "E4"), 3), (9, "G1", ("G3", "B3", "D4"), 3), (12, "A1", ("A3", "C#4", "E4"), 3), (15, "D2", ("A3", "D4", "F#4"), 7)):
        b.leg(norm(TUBA.spiele(note(bass), min(1.0, d * s), 0.15)), t, 0.5, 0, 0.2, 0.002)  # noqa: F821
        b.leg(einer(M.RIESE), t, 0.6, 0, 0.3, 0.002)
        for k, n in enumerate(toene):
            b.leg(akkordeon(note(n), d * s * 0.92, True), t, 0.2, 0.4 * (k - 1), 0.2, 0.002)
            b.leg(lang(M.HORN, note(n), d * s * 0.95, 0.02, 0.2), t, 0.24, 0.3 * (k - 1), 0.35, 0.002)
            b.leg(chor(note(n) - 12, d * s * 0.9, "o", "a"), t, 0.2, 0.5 * (k - 1), 0.35, 0.002)
    b.leg(hey(0), 18, 0.7, 0, 0.35, 0.002)
    b.leg(M.KRACH[0], 0, 0.3, 0.2, 0.2, 0.002)
    b.leg(M.KRACH[1], 15, 0.5, -0.2, 0.2, 0.002)
    b.leg(GLOCKENTON, 0, 0.3, 0.3, 0.3, 0.002)  # noqa: F821
    x = b.mische(-15, 1.5, 40, 0.35, 0.2)[:int((8 * SCHLAG + 0.6) * R)]    # nach acht Schlägen setzen die anderen Spuren wieder ein
    n = int(1.2 * R)
    x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
    return x


if __name__ == "__main__":
    baue()
    spuren = kampf()
    print("Länge der Schleife", TAKTE * 6 * ACHTEL, "s. Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"turm-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
    schreibe("turm-belohnung.mp3", mit_marke(belohnung()), 128000)
