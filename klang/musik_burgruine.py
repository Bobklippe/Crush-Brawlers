"""Eigene Musik „Reigen der Klingen“ für Sojinas Burgruine: ein schwebender keltischer Tanz im Neunachteltakt (Slip Jig), e-Dorisch mit harmonischem Moll. Kern ist der alte „Mitternachtsreigen“.
Aufruf: python klang/musik_burgruine.py

Fünf gleich lange Spuren wie bei klang/musik.py, aber drei Schläge zu je drei Achteln, 138 Schläge in der Minute, und eine eigene Belohnungsmelodie (`burg-belohnung.mp3`).
takt: Rahmentrommeln und Schellen. grund: Harfe, Bordun, Zupfbass, Blockflöte mit der Melodie. streicher: Geige mit Vorschlägen und Trillern, tiefe Flöte.
gitarre: geschrammelte Saiten, jagende Bratschen, Hörner. wild: Kriegstrommeln, gezogene Klingen, Trompeten, Turmglocke.
Dazu eine sechste Spur `burg-nacht.mp3`, die das Spiel nur nachts einblendet: geheimnisvoller Frauenchor (berechnet), Glas, tiefer Bordun."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import GLOCKE, R, band, huelle, metall, mit_marke, norm, saettige, schreibe, zufall  # noqa: E402
from musik import AKKORD, Band, einer, im_kreis, lage, lang, merke, note  # noqa: E402
from musik_leuchtturm import farbe  # noqa: E402

# Gezählt wird in Achteln, neun je Takt. Ein Schlag sind drei Achtel
SCHLAG = 60 / 138
ACHTEL, TAKTE, TEMPO = SCHLAG / 3, 40, 138 * 3
TAKTLAENGE = 9 * ACHTEL
AKKORD.update({"Bm": ("B1", "B", "D", "F#"), "A": ("A1", "A", "C#", "E")})
FOLGE = "Em Em D A Em Em D B  G D Em A G D Bm B  C D Em A C D B B  Em Em A A C C B B  Em D C D Em G A B".split()
MELODIE = [
    # Der Reigen: dreht sich, hält inne, dreht weiter
    "E5 2 B4 1 E5 1 F#5 1 G5 1 F#5 2 E5 1 | B4 2 G4 1 B4 2 E5 1 G5 3 | A5 2 F#5 1 A5 1 F#5 1 D5 1 F#5 3 | E5 2 C#5 1 E5 1 C#5 1 A4 1 C#5 3 | "
    "E5 2 B4 1 E5 1 F#5 1 G5 1 A5 2 B5 1 | B5 2 G5 1 E5 2 G5 1 B5 3 | A5 1 G5 1 F#5 1 E5 2 D5 1 F#5 2 A5 1 | D#5 2 F#5 1 B4 3 - 3",
    "B5 3 A5 2 G5 1 D5 3 | F#5 3 G5 2 F#5 1 A5 3 | G5 2 F#5 1 E5 2 B4 1 E5 3 | C#5 2 E5 1 A5 3 C#6 3 | "
    "B5 3 D6 2 B5 1 G5 3 | A5 2 G5 1 F#5 2 D5 1 A5 3 | D5 2 F#5 1 B5 2 F#5 1 D5 3 | D#5 2 F#5 1 A5 2 F#5 1 D#5 3",
    "G5 3 E5 2 G5 1 C6 3 | A5 3 F#5 2 A5 1 D6 3 | B5 6 G5 3 | C#6 3 A5 2 E5 1 A5 3 | C6 3 B5 2 G5 1 E5 3 | D6 3 C6 2 A5 1 F#5 3 | B5 6 F#5 3 | D#5 3 F#5 3 A5 3",
    # Mitternacht: weite Bögen über der jagenden Trommel
    "B4 9 | E5 6 G5 3 | C#5 9 | A4 6 E5 3 | G5 9 | E5 6 C5 3 | F#5 9 | D#5 6 B4 3",
    # Klingentanz, durchlaufende Achtel
    "E5 1 G5 1 B5 1 E5 1 F#5 1 G5 1 F#5 1 E5 1 B4 1 | D5 1 F#5 1 A5 1 D5 1 E5 1 F#5 1 A5 1 F#5 1 D5 1 | C5 1 E5 1 G5 1 C6 1 G5 1 E5 1 G5 1 E5 1 C5 1 | D5 1 F#5 1 A5 1 D6 1 A5 1 F#5 1 A5 2 B5 1 | "
    "B5 1 G5 1 E5 1 B5 1 G5 1 E5 1 G5 1 F#5 1 E5 1 | D6 1 B5 1 G5 1 D6 1 B5 1 G5 1 B5 1 A5 1 G5 1 | C#6 1 A5 1 E5 1 C#6 1 A5 1 E5 1 A5 1 E5 1 C#5 1 | B5 2 F#5 1 D#5 2 F#5 1 B4 3",
]
# Harfe: rauf und runter über drei Dreiergruppen
LAUF = ((0, 1, 2, 3, 2, 1, 2, 1, 0), (0, 2, 3, 2, 3, 1, 2, 3, 2))


def lies(text, ab):
    aus = []
    for i, t in enumerate(text.split("|")):
        w, b = t.split(), ab + 9 * i
        for s, d in zip(w[::2], w[1::2]):
            if s != "-":
                aus.append((b, note(s), int(d)))
            b += int(d)
        assert b == ab + 9 * i + 9, f"Takt {i + 1} geht nicht auf: {t}"
    return aus


# ---- Instrumente ----
def baue():
    M.baue()
    g, v = globals(), "orchester"
    kurz = lambda o, m, d, ab=0.1: [norm(lade(p)[:int(d * R)] * huelle(len(lade(p)[:int(d * R)]), 0.0005, ab)) for p in suche(o, m)]  # noqa: E731
    g["HARFE"] = Instrument("volk", "EWHarp_Normal", 1)
    g["FLOETE"], g["FLOEKURZ"], g["TIEFFLOETE"] = Instrument("volk", "SopRecorder_Sus", 1, 0.03), Instrument("volk", "SopRecorder_Stac", 1, 0.02), Instrument("volk", "TenRecorder_SusVib", 1, 0.04)
    g["GEIGE"], g["GEIGEKURZ"] = Instrument(v, "Solo Violin~Arco Vib", 0, 0.04), Instrument(v, "Solo Violin~spic", 1, 0.022)
    g["ZUPF"], g["SAITE"] = Instrument(v, "Contrabass~Pizz~.*_v3_", 1), Instrument("volk", "Strumstick.*_vl3", 1)
    tief, hart = kurz("volk", "HDrumL_Hit_v3", 0.55, 0.25), kurz("volk", "HDrumL_HitMuted_v3", 0.3)
    # Der Schlägel trifft das Fell: etwas Anschlag dazu, sonst geht die Trommel am Handy unter
    g["FELL"] = [norm(saettige(norm(0.6 * band(x, 80) + 1.3 * norm(band(x, 500, 4000, 1))), 2.2)) for x in tief]
    g["FELLZU"] = [norm(saettige(norm(band(x, 90) + 0.8 * band(x, 800, 5000, 1)), 2)) for x in hart + kurz("volk", "HDrumS_HitMuted_v3", 0.25)]
    g["FELLHOCH"] = kurz("volk", "HDrumS_Hit_v3", 0.4, 0.2)
    g["SCHELLE"] = kurz("volk", "Tamb1_Hit", 0.3)
    g["KLINGE"] = [norm(band(x, 500, 7500, 1)) for x in kurz("stoff", "drawKnife|knifeSlice", 0.6, 0.2)]
    g["TURM"] = norm(metall(3.2, 165, GLOCKE, 1.6) + 0.5 * metall(3.2, 330, GLOCKE, 2.6))


def glas(n):
    return merke(("glas", n), lambda: norm(metall(1.8, 440 * 2 ** ((n - 69) / 12), GLOCKE[:4], 3.0)))


def frauen(n, d, von="u", nach="a", leute=8, weich=0.12):
    """Frauenchor ohne Worte: Resonanzen etwas höher als bei Männern, ruhiges Vibrato, weicher Einsatz."""
    def tu():
        t, f0 = np.arange(int((d + 0.35) * R)) / R, 440 * 2 ** ((n - 69) / 12)
        x, stuetz, misch = np.zeros(len(t)), np.arange(0, d + 1, 0.08), 0.5 - 0.5 * np.cos(np.pi * np.clip(t / (0.6 * d), 0, 1))
        for _ in range(leute):
            cent = zufall.normal(0, 8) + np.interp(t, stuetz, zufall.normal(0, 6, len(stuetz))) + 28 * np.sin(2 * np.pi * zufall.uniform(4.8, 5.8) * t + zufall.uniform(0, 6)) * np.clip((t - 0.15) * 2.5, 0, 1)
            ph = 2 * np.pi * np.cumsum(440 * 2 ** ((n + cent / 100 - 69) / 12)) / R
            groesse, y = zufall.uniform(1.1, 1.22), np.zeros(len(t))
            for h in range(1, max(2, int(5500 / f0)) + 1):
                a, b = farbe(h * f0, von, groesse), farbe(h * f0, nach, groesse)
                y += np.sin(h * ph + zufall.uniform(0, 0.5)) * (a + (b - a) * misch) / h ** 1.15
            y = norm(y) + 0.03 * band(zufall.standard_normal(len(t)), 2000, 6500, 1)
            x += y * np.clip((t - zufall.uniform(0, 0.04)) / weich, 0, 1) * np.clip((d + 0.3 - t) / 0.3, 0, 1) * zufall.uniform(0.75, 1)
        return norm(x)
    return merke(("frauen", n, round(d, 3), von, nach, leute), tu)


def zupfbass(n, d):
    x = norm(ZUPF.spiele(n, d, 0.08))  # noqa: F821
    # Obertöne dazu, sonst ist der Bass auf dem Handy weg
    return norm(0.35 * band(x, 55) + 0.9 * norm(saettige(band(x, 140, 2600, 1), 3)))


def kampf():
    s = ACHTEL
    # Band rechnet in Vierteln: 40 Takte zu neun Achteln sind 90 mal vier
    takt, grund, streicher, gitarre, wild, nacht = (Band(TAKTE * 9 // 4, TEMPO) for _ in range(6))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 9, t0 // 8, t0 % 8
        refrain, mitternacht, klingen = teil == 2, teil == 3, teil == 4
        # ---- Takt: Rahmentrommel, der Schlägel tanzt zwischen Fell und Rand ----
        for j in range(9):
            if j in (0, 6) or j == 3 and i % 2 == 0 or j == 4 and i % 2:
                takt.leg(einer(FELL), t + j, 0.95 if j == 0 else 0.72, -0.1, 0.18, 0.004)  # noqa: F821
            else:
                takt.leg(einer(FELLZU), t + j, 0.72 if j % 3 == 2 else 0.5, 0.15, 0.14, 0.006)  # noqa: F821
        for wo in ((1.5,) if i % 2 == 0 else (4.5, 7.5)):    # schneller Rückschlag mit dem anderen Ende
            takt.leg(einer(FELLZU), t + wo, 0.3, 0.2, 0.14, 0.003)  # noqa: F821
        if teil:
            for j in (3, 6):
                takt.leg(einer(SCHELLE), t + j, 0.4, 0.4, 0.15)  # noqa: F821
        if refrain or klingen:
            for j in (0, 3, 6):
                takt.leg(einer(M.KICK), t + j, 0.55 if j == 0 else 0.4, 0, 0.05, 0.002)
            for j in range(9):
                takt.leg(einer(SCHELLE), t + j, 0.13, 0.4, 0.12)  # noqa: F821
        if mitternacht:
            for j in (2, 5, 8):
                takt.leg(einer(FELLHOCH), t + j, 0.4, 0.45, 0.25)  # noqa: F821
        if i == 7:
            for j in range(6):
                takt.leg(einer(FELLHOCH), t + 6 + j / 2, 0.36 + 0.06 * j, 0.3 - 0.1 * j, 0.2, 0.003)  # noqa: F821
        # ---- Grund: Bordun, Zupfbass, perlende Harfe ----
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        quinte = w + 7 if w < 34 else w - 5
        for wo, n in ((0, w), (3, w), (6, quinte)) if i % 2 == 0 else ((0, w), (5, quinte), (6, w)):
            grund.leg(zupfbass(n, 2.4 * s), t + wo, 0.52 if wo == 0 else 0.4, 0, 0.06, 0.003)
        for q, v in ((40, 0.17), (47, 0.17)):
            if a in ("Em", "G", "C", "A") or q == 47:
                grund.leg(lang(M.VCLANG, q, 8.9 * s, 0.2, 0.3), t, v, 0.15, 0.4)
        hoch, tief = lage(a, 64), lage(a, 52)
        for j, q in enumerate(LAUF[t0 % 2]):
            grund.leg(norm(HARFE.spiele(hoch[q], 0.9, 0.5)), t + j, 0.5 if j % 3 == 0 else 0.36, 0.3, 0.35, 0.006)  # noqa: F821
        for k, n in enumerate(tief[:3]):    # auf eins ein gebrochener Griff
            grund.leg(norm(HARFE.spiele(n, 1.3, 0.5)), t + 0.13 * k, 0.4, -0.3, 0.35, 0.004)  # noqa: F821
        if i == 7:    # Glissando in den nächsten Teil
            for j, n in enumerate((59, 61, 63, 64, 66, 67, 69, 71, 73, 75, 76, 78)):
                grund.leg(norm(HARFE.spiele(n, 0.5, 0.4)), t + 6 + j / 4, 0.2 + 0.02 * j, -0.4 + 0.07 * j, 0.4, 0.003)  # noqa: F821
        # ---- Streicher: Bratschen wiegen, tiefe Flöte hält ----
        for j in (0, 2, 3, 5, 6, 8):
            streicher.leg(M.VA.spiele(tief[(j // 2) % 3], 0.26), t + j, 0.38 if j % 3 == 0 else 0.25, 0.4, 0.3, 0.006)
        streicher.leg(lang(TIEFFLOETE, hoch[1] if hoch[1] <= 74 else hoch[1] - 12, 8.5 * s, 0.1, 0.3), t, 0.26, 0.45, 0.45)  # noqa: F821
        streicher.leg(lang(M.VLLANG, hoch[0], 8.8 * s, 0.4, 0.3), t, 0.2, -0.45, 0.5)
        # ---- Mitte: Schrammeln in Dreiern, Celli jagen, Hörner rufen ----
        hand = lage(a, 55)
        for j in range(9):
            runter = j % 3 != 1
            for k, n in enumerate(hand if runter else hand[::-1][:3]):
                gitarre.leg(norm(SAITE.spiele(n, 0.5 if j % 3 == 0 else 0.16, 0.06)), t + j + k * 0.1, (0.3 if j % 3 == 0 else 0.17) * (1 - 0.1 * k), -0.4, 0.12, 0.002)  # noqa: F821
            q = (0, 0, 2, 0, 1, 2, 0, 2, 1)[j]
            v = 0.55 if j % 3 == 0 else 0.36
            gitarre.leg(M.VC.spiele(tief[q] - 12 if tief[q] - 12 >= 36 else tief[q], 0.24), t + j, v, 0.3, 0.2, 0.005)
            gitarre.leg(M.VA.spiele(tief[q], 0.24), t + j, v * 0.8, 0.5, 0.2, 0.005)
        for wo in (0, 6) if i % 2 == 0 else (0, 4):
            for k, n in enumerate(lage(a, 50)[:3]):
                gitarre.leg(lang(M.HORN, n, 0.32, 0.01, 0.12), t + wo, 0.27, 0.25 * (k - 1), 0.35, 0.004)
        # ---- Wild: Kriegstrommeln, Klingen, Turmglocke ----
        for j, (wo, v) in enumerate(((0, 0.85), (3, 0.5), (5, 0.4), (6, 0.65)) if i % 2 == 0 else ((0, 0.8), (2, 0.4), (3, 0.5), (4, 0.4), (6, 0.65), (7, 0.42), (8, 0.5))):
            wild.leg(einer(M.RIESE), t + wo, v, 0.35 * (-1) ** j, 0.32)
        for j in (3, 6):
            wild.leg(einer(M.SNARE), t + j, 0.34, 0, 0.3, 0.003)
        if i % 2:
            wild.leg(einer(KLINGE), t + 5, 0.3, 0.5 * (-1) ** (i // 2), 0.35, 0.003)  # noqa: F821
        for wo in (0, 3, 6) if refrain or klingen else (0, 6):
            for k, n in enumerate(lage(a, 50)[:3]):
                wild.leg(norm(M.POSKURZ.spiele(n, 0.24, 0.08)), t + wo, 0.27, 0.25 * (k - 1), 0.35, 0.004)
        for j, q in enumerate(LAUF[t0 % 2]):    # hohe Geigen wirbeln
            wild.leg(M.VL.spiele(hoch[q] + 12 if hoch[q] < 72 else hoch[q], 0.2), t + j, 0.34 if j % 3 == 0 else 0.22, -0.5, 0.25, 0.005)
        if i % 4 == 0:
            wild.leg(einer(M.KRACH), t, 0.4, -0.2, 0.2)
            wild.leg(TURM, t, 0.3, 0.1, 0.5)  # noqa: F821
        if i == 7:
            x = M.SCHWELLER[:int(9 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.42, 0.2, 0.2)
        # ---- Nacht: Der Chor atmet, mal öffnen sich die Münder, mal schließen sie sich ----
        for k, n in enumerate(lage(a, 57)[:3]):
            nacht.leg(frauen(n, 8.4 * s, *(("u", "a") if i % 2 == 0 else ("a", "u"))), t, 0.4, 0.6 * (k - 1), 0.6, 0.01)
        nacht.leg(lang(M.VCLANG, w + 12 if w + 12 >= 36 else w + 24, 8.9 * s, 0.4, 0.3), t, 0.3, 0, 0.4)
        for j, q in ((1, 3), (4, 1), (7, 2)) if i % 2 else ((2, 2), (5, 3)):
            nacht.leg(glas(hoch[q] + 12 if hoch[q] < 74 else hoch[q]), t + j, 0.2, 0.6 * (-1) ** j, 0.7, 0.01)
    # ---- Melodie ----
    for teil, text in enumerate(MELODIE):
        for t, n, d in lies(text, teil * 72):
            ruf, kurz = d * s, d == 1
            if d >= 2:      # Vorschlag: der höhere Nachbar tippt kurz an, wie es Flöte und Geige beim Tanz tun
                grund.leg(norm(FLOEKURZ.spiele(n + 3, 0.05, 0.03)), max(0, t - 0.42), 0.26, -0.1, 0.25, 0.002)  # noqa: F821
                streicher.leg(norm(GEIGEKURZ.spiele(n + 2, 0.06, 0.03)), max(0, t - 0.45), 0.34, -0.25, 0.25, 0.002)  # noqa: F821
            grund.leg(norm(FLOEKURZ.spiele(n, max(0.09, ruf * 0.85), 0.04)) if kurz else lang(FLOETE, n, ruf * 0.9, 0.012, 0.08), t, 0.5, -0.1, 0.3, 0.004)  # noqa: F821
            streicher.leg(norm(GEIGEKURZ.spiele(n, 0.2, 0.06)) if kurz else lang(GEIGE, n, ruf * 0.94, 0.012, 0.08), t, 0.72 if kurz else 0.8, -0.25, 0.3, 0.004)  # noqa: F821
            if d >= 3 and teil != 3:      # Triller in der Mitte langer Töne
                for wo, v in ((1.33, 2), (1.66, 0), (2, -2), (2.33, 0)):
                    streicher.leg(norm(GEIGEKURZ.spiele(n + v, 0.06, 0.03)), t + wo, 0.3, -0.25, 0.25, 0.002)  # noqa: F821
            gitarre.leg(lang(M.HORN, n - 12, ruf * 0.94, 0.012, 0.1), t, 0.56, -0.2, 0.4, 0.004)
            gitarre.leg(lang(M.VLLANG, n, ruf * 0.95, 0.012, 0.08) if not kurz else norm(M.VL.spiele(n, 0.22)), t, 0.4, -0.45, 0.35, 0.004)
            tr = n if n <= 82 else n - 12
            unten = max(x for x in lage(FOLGE[t // 9], tr - 11) + lage(FOLGE[t // 9], tr - 7) if x < tr - 2)
            wild.leg(lang(M.TRP, tr, ruf * 0.9, 0.012, 0.08), t, 0.52, 0.15, 0.4, 0.004)
            wild.leg(lang(M.TRP, unten, ruf * 0.9, 0.012, 0.08), t, 0.3, 0.35, 0.4, 0.004)
            if d >= 3:      # Die Oberstimme singt nur die langen Töne
                nacht.leg(frauen(n if n <= 79 else n - 12, ruf * 0.95, "u", "o", 5, 0.08), t, 0.55, -0.1, 0.6, 0.004)
    return {"takt": takt.mische(-17.5, 0.9, 65, 0.35, 0.25), "grund": grund.mische(-18.5, 1.2, 55, 0.25, 0.3), "streicher": streicher.mische(-19.5, 1.5, 90, 0.25, 0.3),
            "gitarre": gitarre.mische(-19.5, 1.3, 80, 0.35, 0.3), "wild": wild.mische(-19, 1.6, 45, 0.3, 0.3), "nacht": nacht.mische(-20, 2.4, 90, 0.2, 0.3)}


def belohnung():
    """Zwei Takte Triumph in E-Dur, darunter tanzt nur die Trommel weiter. Zum Schluss rauscht die Harfe hinauf."""
    s = ACHTEL
    b = Band(5, TEMPO)
    for t, n, d in ((0, "B4", 1), (1, "E5", 1), (2, "F#5", 1), (3, "G#5", 2), (5, "A5", 1), (6, "B5", 2), (8, "A5", 1), (9, "G#5", 1), (10, "A5", 1), (11, "F#5", 1), (12, "B5", 6)):
        n, ruf = note(n), d * s
        b.leg(lang(M.TRP, n, ruf * 0.9, 0.01, 0.15), t, 0.44, 0.2, 0.35, 0.002)
        b.leg(lang(GEIGE, n, ruf * 0.95, 0.01, 0.15), t, 0.46, -0.35, 0.35, 0.002)  # noqa: F821
        b.leg(lang(FLOETE, n, ruf * 0.92, 0.01, 0.12), t, 0.36, 0.05, 0.3, 0.002)  # noqa: F821
        b.leg(norm(HARFE.spiele(n - 12, max(0.4, ruf), 0.3)), t, 0.36, 0.35, 0.3, 0.002)  # noqa: F821
    for t, bass, toene, d in ((0, "E2", ("G#3", "B3", "E4"), 5), (6, "A1", ("A3", "C#4", "E4"), 3), (9, "B1", ("F#3", "B3", "D#4"), 3), (12, "E2", ("G#3", "B3", "E4"), 7)):
        b.leg(zupfbass(note(bass), d * s), t, 0.45, 0, 0.05, 0.002)
        b.leg(einer(M.RIESE), t, 0.6, 0, 0.3, 0.002)
        for k, n in enumerate(toene):
            b.leg(lang(M.HORN, note(n), d * s * 0.95, 0.015, 0.2), t, 0.28, 0.3 * (k - 1), 0.35, 0.002)
            b.leg(frauen(note(n) + 12, d * s * 0.85, "o", "a", 6, 0.04), t, 0.22, 0.5 * (k - 1), 0.4, 0.002)
    for j, n in enumerate((64, 66, 68, 71, 73, 76, 78, 80, 83, 85, 88)):
        b.leg(norm(HARFE.spiele(n, 0.7, 0.5)), 12 + j * 0.4, 0.3, -0.4 + 0.08 * j, 0.4, 0.002)  # noqa: F821
    b.leg(M.KRACH[0], 12, 0.45, -0.2, 0.2, 0.002)
    b.leg(KLINGE[0], 11.2, 0.35, 0.3, 0.3, 0.002)  # noqa: F821
    x = b.mische(-15, 1.6, 45, 0.3, 0.2)[:int((6 * SCHLAG + 0.6) * R)]    # nach sechs Schlägen setzen die anderen Spuren wieder ein
    n = int(0.9 * R)
    x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
    return x


if __name__ == "__main__":
    baue()
    spuren = kampf()
    print("Länge der Schleife", TAKTE * TAKTLAENGE, "s. Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"burg-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
    schreibe("burg-belohnung.mp3", mit_marke(belohnung()), 128000)
