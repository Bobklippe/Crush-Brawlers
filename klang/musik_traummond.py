"""Eigene Musik „Aufgezogen bis zum Mond“ für Adnayas Traummond: ein rasender Spielzeugwalzer, lydisches C und G-Dur, bei Enge marschieren die Spielzeugsoldaten.
Aufruf: python klang/musik_traummond.py

Fünf gleich lange Spuren wie bei klang/musik.py, aber Dreivierteltakt mit 208 Vierteln und eigene Belohnungsmelodie (`mond-belohnung.mp3`). Das lydische Fis über C klingt schwerelos.
takt: Bauklötze, Rassel, kleine Trommel, Triangel, vor jedem neuen Teil zieht eine Ratsche die Feder auf. grund: Spieluhr, Spielzeugklavier, Zupfbass.
streicher: Okarina mit der Melodie, summende Kinder, gezupfte Geigen, Klangstäbe. gitarre: Geigen und Xylofon rasen in Achteln, Hörner setzen Stöße gegen den Takt.
wild: Marschtrommeln, Riesentrommeln, Trompeten, Kinderchor. Spielzeugklavier, Spieluhr und Kinderstimmen sind berechnet, keine echte Kinderaufnahme."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik as M  # noqa: E402
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import R, band, huelle, metall, mit_marke, norm, saettige, schreibe, wisch, zufall  # noqa: E402
from musik import AKKORD, Band, einer, im_kreis, lage, lang, merke, note  # noqa: E402
from musik_leuchtturm import farbe  # noqa: E402

TEMPO, TAKTE = 208, 48
SCHLAG = 60 / TEMPO
TAKTLAENGE = 3 * SCHLAG
AKKORD.update({"Bm": ("B1", "B", "D", "F#"), "Cm": ("C2", "C", "D#", "G"), "Eb": ("D#2", "D#", "G", "A#"), "F": ("F1", "F", "A", "C")})
FOLGE = ("C D C D Em Bm C D  C D Em G Am Em D D  G Bm C Cm G Em A D  G Bm C Cm Eb F G G  C C D D Eb Eb F D  Em C Am B Em C D D").split()
# Gezählt in Achteln, sechs je Takt
MELODIE = [
    # Strophe: hüpft die Töne hinauf und bleibt oben kurz in der Luft hängen
    "G4 2 C5 2 E5 2 | F#5 4 D5 2 | E5 2 C5 2 G4 2 | A4 4 - 2 | B4 2 E5 2 G5 2 | F#5 3 E5 1 D5 2 | E5 2 D5 2 C5 2 | D5 2 A4 2 F#4 2",
    "G4 2 C5 2 E5 2 | F#5 4 A5 2 | G5 2 E5 2 B4 2 | D5 4 B4 2 | C5 2 E5 2 A5 2 | G5 3 F#5 1 E5 2 | F#5 2 E5 2 D5 2 | A5 2 F#5 2 D5 2",
    # Refrain
    "B5 4 G5 2 | F#5 4 D5 2 | G5 4 E5 2 | G5 2 D#5 2 C5 2 | D5 2 G5 2 B5 2 | B5 3 A5 1 G5 2 | E5 2 A5 2 C#6 2 | D6 2 A5 2 F#5 2",
    "B5 4 G5 2 | F#5 4 D5 2 | G5 4 E5 2 | G5 2 D#5 2 C5 2 | D#5 2 G5 2 A#5 2 | A5 2 F5 2 C5 2 | G5 6 | - 2 D5 2 G5 2",
    # Schweben: lange Töne steigen immer höher, darunter rast das Räderwerk weiter
    "E5 6 | G5 4 E5 2 | F#5 6 | A5 4 F#5 2 | G5 6 | A#5 4 G5 2 | A5 4 C6 2 | A5 6",
    # Endspurt: die Feder schnurrt ab
    "E5 1 F#5 1 G5 1 B5 1 G5 1 E5 1 | C5 1 E5 1 G5 1 C6 1 G5 1 E5 1 | A4 1 C5 1 E5 1 A5 1 E5 1 C5 1 | D#5 1 F#5 1 B5 2 D#5 2 | "
    "E5 1 F#5 1 G5 1 B5 1 G5 1 E5 1 | G5 1 E5 1 C5 1 E5 1 G5 1 C6 1 | D6 1 C6 1 A5 1 F#5 1 A5 1 F#5 1 | D5 1 E5 1 F#5 1 A5 1 D6 2",
]


def lies(text, ab):
    """Beginn, Note und Dauer in Vierteln, dazu der Beginn in Takten."""
    aus = []
    for i, t in enumerate(text.split("|")):
        w, b = t.split(), ab + 6 * i
        for s, d in zip(w[::2], w[1::2]):
            if s != "-":
                aus.append((b / 2, note(s), int(d) / 2, b // 6))
            b += int(d)
        assert b == ab + 6 * i + 6, f"Takt {i + 1} geht nicht auf: {t}"
    return aus


# ---- Instrumente ----
def baue():
    M.baue()
    g, v = globals(), "orchester"
    alle = lambda o, m: [lade(p) for p in suche(o, m)]  # noqa: E731
    g["OKARINA"], g["OKAKURZ"] = Instrument("volk", "Typical~Sustains", 1, 0.03), Instrument("volk", "Small~Staccato", 1, 0.02)
    g["FLOETE"] = Instrument("volk", "SopRecorder_Stac", 1, 0.02)
    g["GLOCKEN"], g["XYLO"] = Instrument("volk", "~glock_loud_(C5|G5|C6)", 1, fest=0.15), Instrument("volk", "Xylo_Medium_(C4|G4|C5|G5|C6)", 1, fest=0.12)
    g["STAEBE"] = Instrument("volk", "Hand Chimes", 1)
    g["GEIGENZUPF"], g["CELLOZUPF"] = Instrument(v, "Violin Section~Pizz", 1), Instrument(v, "Cello Section~pizzT", 1)
    g["ZUPF"], g["TUBA"] = Instrument(v, "Contrabass~Pizz~.*_v3_", 1), Instrument(v, "Tuba~stac", 1, 0.03)
    kurz = lambda l, d, ab=0.08: [norm(x[:int(d * R)] * huelle(len(x[:int(d * R)]), 0.0005, ab)) for x in l]  # noqa: E731
    kloetze, holz = kurz(alle("kenney", "impactWood_medium|impactPlank"), 0.18), kurz(alle("volk", "wood_click_(f|mp)"), 0.14)
    g["KLOTZ"] = [norm(saettige(kloetze[i % len(kloetze)][:6000] + 0.8 * holz[i % len(holz)][:6000], 1.6)) for i in range(6)]
    g["RASSEL"] = kurz(alle("volk", "ShakerHighFaster"), 0.12, 0.05)
    # Trommel aus dem Spielzeugladen: klein, hell, knapp
    pauke = alle("volk", "BDrumNew_hit_v[35]")
    g["BUMM"] = [norm(saettige(norm(band(pauke[i % 4][:int(0.4 * R)], 50, 5000, 1)) + 0.5 * M.KICK[i % len(M.KICK)][:int(0.4 * R)], 2.2) * huelle(int(0.4 * R), 0.0005, 0.15)) for i in range(4)]
    g["MARSCH"] = [norm(saettige(x, 1.5)) for x in kurz(alle("volk", "snare3_(f|fff|mp)_"), 0.3, 0.12)]
    g["WIRBELN"] = kurz(alle("volk", "snare3_p_"), 0.16, 0.06)
    g["RATSCHE"] = [norm(x) for x in alle("volk", "Ratchet1_Fast")]
    g["TRIANGEL"], g["SCHLITTEN"] = kurz(alle("volk", "Triangle1_Hit_v2"), 1.4, 0.6), kurz(alle("volk", "Sleighbells_Hit|bell2_hit_loud"), 0.5, 0.3)
    g["PEITSCHE"] = kurz(alle("volk", "slapstick_rr"), 0.25)


def uhr(n, d=1.1):
    """Ein Zahn auf der Walze der Spieluhr: heller Ton mit kleinem Klick."""
    def tu():
        x = metall(d, 440 * 2 ** ((n - 69) / 12), (1, 2.0, 3.01, 5.43), 4.6)
        x[:int(0.004 * R)] += 0.3 * np.random.default_rng(n).standard_normal(int(0.004 * R))
        return norm(x)
    return merke(("uhr", n, d), tu)


def klavierchen(n, d):
    """Spielzeugklavier: ein Plastikhammer schlägt auf einen Metallstab, kurz, etwas blechern und nie ganz rein."""
    def tu():
        f, t = 440 * 2 ** ((n - 69 + 0.06 * np.sin(n * 7.0)) / 12), np.arange(int((d + 0.25) * R)) / R
        x = sum(a * np.sin(2 * np.pi * f * v * t + v) * np.exp(-k * t) for v, a, k in ((1, 1, 4.5), (1.004, 0.4, 5), (2, 0.35, 8), (2.76, 0.42, 11), (5.4, 0.3, 20), (8.9, 0.14, 35)) if f * v < 15000)
        klick = band(zufall.standard_normal(int(0.02 * R)), 900, 5000, 1) * np.exp(-np.arange(int(0.02 * R)) / 200)
        x[:len(klick)] += 0.9 * norm(klick)
        return norm(x * np.clip((d + 0.22 - t) / 0.2, 0, 1))
    return merke(("klavierchen", n, round(d, 2)), tu)


def kinder(n, d, summen=False, leute=8):
    """Kinderchor: kleine Köpfe, also alle Resonanzen ein Viertel höher. `summen`: mit geschlossenem Mund."""
    def tu():
        t, f0 = np.arange(int((d + 0.2) * R)) / R, 440 * 2 ** ((n - 69) / 12)
        x, stuetz = np.zeros(len(t)), np.arange(0, d + 1, 0.06)
        for _ in range(leute):
            cent = zufall.normal(0, 11) + np.interp(t, stuetz, zufall.normal(0, 9, len(stuetz))) + 16 * np.sin(2 * np.pi * zufall.uniform(5, 6.4) * t + zufall.uniform(0, 6)) * np.clip(t * 3, 0, 1)
            cent = cent - 60 * np.exp(-t / 0.03)    # rutscht von unten in den Ton
            ph = 2 * np.pi * np.cumsum(440 * 2 ** ((n + cent / 100 - 69) / 12)) / R
            groesse, y = zufall.uniform(1.2, 1.36), np.zeros(len(t))
            for h in range(1, max(2, int((2600 if summen else 6500) / f0)) + 1):
                y += np.sin(h * ph + zufall.uniform(0, 0.5)) * farbe(h * f0, "u" if summen else "a", groesse) / h ** (1.6 if summen else 1)
            y = norm(y) + (0.02 if summen else 0.04) * band(zufall.standard_normal(len(t)), 2000, 7000, 1)
            x += y * np.clip((t - zufall.uniform(0, 0.025)) / 0.045, 0, 1) * np.clip((d + 0.16 - t) / 0.14, 0, 1) * zufall.uniform(0.75, 1)
        return norm(x)
    return merke(("kinder", n, round(d, 3), summen), tu)


def zupfbass(n, d):
    x = norm(ZUPF.spiele(n, d, 0.08))  # noqa: F821
    # Obertöne dazu, sonst ist der Bass auf dem Handy weg
    return norm(0.3 * band(x, 60) + 0.9 * norm(saettige(band(x, 140, 2600, 1), 3)))


def kampf():
    s = SCHLAG
    # Band rechnet in vier Vierteln: 48 Takte zu drei sind 36 zu vier
    takt, grund, streicher, gitarre, wild = (Band(TAKTE * 3 // 4, TEMPO) for _ in range(5))
    for t0, a in enumerate(FOLGE):
        t, teil, i = t0 * 3, t0 // 8, t0 % 8
        refrain, schwebt, spurt = teil in (2, 3), teil == 4, teil == 5
        voll = refrain or spurt
        # ---- Takt: Bauklötze klappern den Walzer. Zwei Takte lang alle zwei Viertel ein Schlag, das drängt nach vorn ----
        takt.leg(einer(BUMM), t, 0.72, 0, 0.06, 0.002)  # noqa: F821
        if voll:
            for wo in (1, 2):
                takt.leg(einer(BUMM), t + wo, 0.34, 0, 0.05, 0.002)  # noqa: F821
        elif i % 2:
            takt.leg(einer(BUMM), t + 1.5, 0.42, 0, 0.05, 0.002)  # noqa: F821
        for wo in (1, 2):
            takt.leg(einer(MARSCH if voll else KLOTZ), t + wo, 0.8 if voll else 1.15, 0.12 * (-1) ** wo, 0.18, 0.002)  # noqa: F821
            if voll:
                takt.leg(einer(KLOTZ), t + wo, 0.85, 0.2 * (-1) ** wo, 0.12, 0.002)  # noqa: F821
        for j in range(6):
            takt.leg(einer(RASSEL), t + j / 2, 0.55 if j % 2 == 0 else 0.38, 0.35, 0.05, 0.003)  # noqa: F821
        for wo, v in ((0.5, 0.6), (2.5, 0.7)) if i % 2 == 0 else ((0.5, 0.6), (1.5, 0.65), (2.5, 0.75)):
            takt.leg(einer(KLOTZ), t + wo, v, -0.35, 0.12, 0.003)  # noqa: F821
        if schwebt:
            for j in range(6):    # die Trommel tickt wie ein Uhrwerk weiter
                takt.leg(einer(WIRBELN), t + j / 2, 0.42 if j in (0, 3) else 0.24, 0.1, 0.2, 0.002)  # noqa: F821
        if i % 4 == 0:
            takt.leg(einer(TRIANGEL), t, 0.2, 0.45, 0.25, 0.002)  # noqa: F821
        if i == 7:    # Wirbel und Ratsche: Die Feder wird aufgezogen
            for j in range(12):
                takt.leg(einer(WIRBELN), t + j / 4, 0.2 + 0.035 * j, 0.05, 0.15, 0.002)  # noqa: F821
            n = int(3 * s * R)
            takt.leg(norm(RATSCHE[0][int(0.5 * R):][:n] * np.linspace(0.25, 1, n) ** 1.5), t, 0.34, -0.3, 0.1, 0.002)  # noqa: F821
        if i == 0 and teil:
            takt.leg(einer(M.KRACH), t, 0.26, 0.2, 0.1)
        # ---- Grund: Zupfbass auf eins, Spielzeugklavier auf zwei und drei, Spieluhr perlt darüber ----
        w = note(AKKORD[a][0])
        w += 12 if w < 28 else 0
        quinte = w + 7 if w < 34 else w - 5
        lauf = ((0, w), (1, w), (2, quinte)) if voll else ((0, w if i % 2 == 0 else quinte), (2, w))
        for wo, n in lauf if not schwebt else ((0, w), (1.5, quinte)):
            grund.leg(zupfbass(n, 0.85 * s if voll else 1.4 * s), t + wo, 0.5 if wo == 0 else 0.36, 0, 0.05, 0.003)
        mitte, hoch, oben, tief = lage(a, 60), lage(a, 67), lage(a, 79), lage(a, 50)
        for wo in (1, 2):
            for k, n in enumerate(mitte[:3]):
                grund.leg(klavierchen(n, 0.16), t + wo, 0.36, -0.3 + 0.1 * k, 0.12, 0.004)
        for j, q in enumerate((0, 1, 2, 3, 2, 1) if t0 % 2 == 0 else (3, 2, 1, 0, 1, 2)):
            grund.leg(uhr(oben[q]), t + j / 2, 0.26 if j % 2 == 0 else 0.19, 0.3 * (-1) ** j, 0.35, 0.003)
        # ---- Streicher: gezupft auf den leichten Zeiten, Kinder summen, Klangstäbe hallen ----
        for wo in (1, 2):
            for n in hoch[:3]:
                streicher.leg(norm(GEIGENZUPF.spiele(n, 0.3, 0.1)), t + wo, 0.2, -0.5, 0.25)  # noqa: F821
        streicher.leg(norm(CELLOZUPF.spiele(tief[0], 0.4, 0.1)), t, 0.34, 0.3, 0.2)  # noqa: F821
        for k, n in enumerate(mitte[:3]):
            streicher.leg(kinder(n, 2.9 * s, True), t, 0.17 if not schwebt else 0.26, 0.55 * (k - 1), 0.5)
        for k in (0, 2):
            streicher.leg(norm(STAEBE.spiele(hoch[k], 1.2 if not schwebt else 2.2, 0.5)), t, 0.2 if not schwebt else 0.34, 0.4 * (k - 1), 0.45)  # noqa: F821
        # ---- Mitte: rasende Achtel, Hörner stoßen zwei gegen drei ----
        for j, q in enumerate((0, 2, 1, 3, 2, 1)):
            v = 0.46 if j % 2 == 0 else 0.33
            gitarre.leg(M.VL.spiele(hoch[q], 0.24), t + j / 2, v, -0.45, 0.22, 0.005)
            gitarre.leg(M.VA.spiele(tief[q], 0.24), t + j / 2, v, 0.4, 0.22, 0.005)
            gitarre.leg(M.VC.spiele(tief[0] if j % 3 else tief[0] - 12 if tief[0] > 50 else tief[0], 0.24), t + j / 2, v * 0.8, 0.15, 0.2, 0.005)
            gitarre.leg(norm(XYLO.spiele(oben[q], 0.2, 0.1)), t + j / 2, 0.17 if j % 2 == 0 else 0.11, 0.55, 0.2, 0.003)  # noqa: F821
        stoesse = ((0, 2) if t0 % 2 == 0 else (1,)) if not spurt else (0, 1.5)
        for wo in stoesse:
            for k, n in enumerate(lage(a, 52)[:3]):
                gitarre.leg(lang(M.HORN, n, 0.24, 0.01, 0.08), t + wo, 0.28, 0.25 * (k - 1), 0.3, 0.004)
                gitarre.leg(norm(M.POSKURZ.spiele(n, 0.17, 0.07)), t + wo, 0.22, 0.25 * (1 - k), 0.3, 0.004)
        # ---- Wild: die Spielzeugsoldaten sind los ----
        for j, (wo, v) in enumerate(((0, 0.85), (1, 0.42), (2, 0.55), (2.5, 0.4)) if i % 2 == 0 else ((0, 0.75), (0.5, 0.4), (1, 0.55), (1.5, 0.45), (2, 0.65))):
            wild.leg(einer(M.RIESE), t + wo, v, 0.35 * (-1) ** j, 0.3)
        for wo, v in ((0, 0.55), (0.5, 0.25), (0.75, 0.25), (1, 0.5), (1.5, 0.3), (2, 0.55), (2.25, 0.25), (2.5, 0.35), (2.75, 0.25)):
            wild.leg(einer(MARSCH), t + wo, v, -0.15, 0.2, 0.002)  # noqa: F821
        for wo, n in ((0, w), (1, quinte), (2, w)):
            wild.leg(norm(TUBA.spiele(n if n >= 34 else n + 12, 0.2, 0.08)), t + wo, 0.44 if wo == 0 else 0.3, 0, 0.2, 0.004)  # noqa: F821
        for k, n in enumerate(lage(a, 62)[:3]):
            wild.leg(kinder(n, (0.8 if voll else 2.8) * s), t, 0.27, 0.5 * (k - 1), 0.45)
            for wo in stoesse:
                wild.leg(norm(M.TRPKURZ.spiele(n, 0.16, 0.07)), t + wo, 0.22, 0.3 * (k - 1), 0.35, 0.004)
        for wo in (0, 1, 2):
            wild.leg(einer(SCHLITTEN), t + wo, 0.2, 0.4, 0.15, 0.003)  # noqa: F821
        if i % 4 == 0:
            wild.leg(einer(M.KRACH), t, 0.42, -0.2, 0.2)
        if i % 4 == 3:
            wild.leg(einer(PEITSCHE), t + 2, 0.5, 0.3, 0.25, 0.002)  # noqa: F821
        if schwebt and i % 2 == 0:    # ein Brocken zieht vorbei
            wild.leg(norm(band(wisch(5 * s, 300, 2200, 0.6, 0.6), 200, 5000, 1)), t, 0.22, 0.5 * (-1) ** (i // 2), 0.3)
        if i == 7:
            x = M.SCHWELLER[:int(3 * s * R)]
            wild.leg(x * np.linspace(0.1, 1, len(x)) ** 2, t, 0.42, 0.2, 0.2)
    # ---- Melodie ----
    for teil, text in enumerate(MELODIE):
        for t, n, d, b in lies(text, teil * 48):
            ruf, kurz = d * s, d < 1
            # Zweite Stimme darunter, im nächsten Akkordton
            unten = max(x for x in lage(FOLGE[b], n - 11) + lage(FOLGE[b], n - 7) if x < n - 2)
            grund.leg(klavierchen(n, max(0.18, ruf * 0.9)), t, 0.85, 0.12, 0.18, 0.003)
            grund.leg(uhr(n + 12), t, 0.42, -0.15, 0.35, 0.003)
            if teil == 4:
                for j in range(1, int(d * 2)):    # lange Töne klopft das Klavierchen weiter
                    grund.leg(klavierchen(n, 0.15), t + j / 2, 0.24, 0.12, 0.18, 0.003)
            x = norm(OKAKURZ.spiele(n, ruf * 0.85, 0.05)) if kurz else lang(OKARINA, n, ruf * 0.9, 0.012, 0.09)  # noqa: F821
            streicher.leg(x, t, 0.6, -0.1, 0.3, 0.003)
            if d >= 1:
                streicher.leg(norm(FLOETE.spiele(n - 2, 0.05, 0.03)), max(0, t - 0.18), 0.2, 0.2, 0.25)  # noqa: F821
                streicher.leg(kinder(unten, ruf * 0.9, True), t, 0.3, 0.2, 0.45, 0.004)
            streicher.leg(norm(GLOCKEN.spiele(n, 0.5, 0.3)), t, 0.2, 0.4, 0.3, 0.003)  # noqa: F821
            gitarre.leg(lang(M.VLLANG, n, ruf * 0.95, 0.012, 0.08) if not kurz else norm(M.VL.spiele(n, 0.22)), t, 0.55, -0.3, 0.35, 0.004)
            gitarre.leg(lang(M.HORN, n - 12, ruf * 0.93, 0.012, 0.08), t, 0.46, 0.25, 0.35, 0.004)
            # Trompeten spielen über C6 nur noch gequält, dort eine Oktave tiefer
            tr = n if n <= 82 else n - 12
            wild.leg(lang(M.TRP, tr, ruf * 0.9, 0.01, 0.08), t, 0.48, 0.15, 0.35, 0.004)
            wild.leg(lang(M.TRP, max(x for x in lage(FOLGE[b], tr - 11) + lage(FOLGE[b], tr - 7) if x < tr - 2), ruf * 0.9, 0.01, 0.08), t, 0.28, 0.35, 0.35, 0.004)
            if not kurz:
                wild.leg(kinder(n, ruf * 0.9), t, 0.36, -0.2, 0.45, 0.004)
    return {"takt": takt.mische(-17.5, 0.6, 55, 0.2, 0.25), "grund": grund.mische(-18.5, 0.9, 60, 0.15, 0.3), "streicher": streicher.mische(-19.5, 1.5, 90, 0.2, 0.3),
            "gitarre": gitarre.mische(-19.5, 1.2, 90, 0.35, 0.3), "wild": wild.mische(-19, 1.4, 45, 0.3, 0.3)}


def belohnung():
    """Vier Walzertakte Triumph in G-Dur, darunter klappert nur der Takt weiter. Am Ende läuft die Spieluhr perlend hinauf."""
    s = SCHLAG
    b = Band(5, TEMPO)
    for t, n, d in ((0, "D5", 1), (1, "G5", 1), (2, "B5", 1), (3, "C6", 1.5), (4.5, "B5", 0.5), (5, "A5", 1), (6, "B5", 1), (7, "D6", 5)):
        n, ruf = note(n), d * s
        tr = n if n <= 83 else n - 12
        b.leg(lang(M.TRP, tr, ruf * 0.9, 0.01, 0.15), t, 0.42, 0.2, 0.35, 0.002)
        b.leg(lang(OKARINA, n, ruf * 0.92, 0.01, 0.12), t, 0.4, -0.2, 0.3, 0.002)  # noqa: F821
        b.leg(klavierchen(n, ruf), t, 0.42, 0.1, 0.2, 0.002)
        b.leg(norm(GLOCKEN.spiele(n, max(0.4, ruf), 0.3)), t, 0.36, 0.35, 0.3, 0.002)  # noqa: F821
        b.leg(kinder(n - 12 if n > 81 else n, ruf * 0.9), t, 0.4, 0, 0.4, 0.002)
    for t, bass, toene, d in ((0, "G1", ("G3", "B3", "D4"), 2.5), (3, "C2", ("G3", "C4", "E4"), 2), (5, "D2", ("F#3", "A3", "D4"), 1), (6, "D#2", ("G3", "A#3", "D#4"), 0.9), (7, "G1", ("G3", "B3", "D4"), 4.6)):
        b.leg(norm(TUBA.spiele(note(bass) if note(bass) >= 34 else note(bass) + 12, min(0.8, d * s), 0.15)), t, 0.42, 0, 0.2, 0.002)  # noqa: F821
        b.leg(einer(M.RIESE), t, 0.55, 0, 0.3, 0.002)
        for k, n in enumerate(toene):
            b.leg(lang(M.HORN, note(n), d * s * 0.95, 0.015, 0.2), t, 0.28, 0.3 * (k - 1), 0.35, 0.002)
            b.leg(lang(M.VLLANG, note(n) + 12, d * s * 0.95, 0.02, 0.2), t, 0.2, 0.4 * (1 - k), 0.35, 0.002)
    for j, n in enumerate(("G5", "B5", "D6", "G6", "B6", "D7", "G7")):
        b.leg(uhr(note(n)), 8 + j / 2, 0.34, 0.3 * (-1) ** j, 0.4, 0.002)
    b.leg(M.KRACH[0], 7, 0.4, -0.2, 0.2, 0.002)
    b.leg(TRIANGEL[0], 11, 0.3, 0.3, 0.3, 0.002)  # noqa: F821
    x = b.mische(-15, 1.3, 40, 0.3, 0.2)[:int((12 * s + 0.6) * R)]    # nach zwölf Schlägen setzen die anderen Spuren wieder ein
    n = int(0.9 * R)
    x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
    return x


if __name__ == "__main__":
    baue()
    spuren = kampf()
    print("Länge der Schleife", TAKTE * TAKTLAENGE, "s. Alle Spuren zusammen, Spitze", round(float(np.max(np.abs(sum(spuren.values())))), 2))
    for name, x in spuren.items():
        mono = name in ("takt", "grund")
        schreibe(f"mond-{name}.mp3", im_kreis(x.mean(1, keepdims=True) if mono else x), 80000 if mono else 112000)
    schreibe("mond-belohnung.mp3", mit_marke(belohnung()), 128000)
