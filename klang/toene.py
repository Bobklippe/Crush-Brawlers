"""Packt einzelne Töne aller Instrumente für den Musik-Editor (musik.html) nach public/musiktoene/, je Instrument eine mp3.
Aufruf: python klang/toene.py [id …]   ohne Angabe alle. Wo welcher Ton liegt, steht danach in src/musikschau/toene.json.

Quellen sind dieselben freien Aufnahmen wie bei den Liedern (klang/QUELLEN.md), der Rest ist berechnet.
Alle Töne sind gleich laut gestellt (Mitte und Höhen zählen), damit ein Instrumentenwechsel nie erschreckt."""
import json
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import baukasten  # noqa: E402
import musik as M  # noqa: E402
import musik_burgruine as B  # noqa: E402
from aufnahmen import Instrument, lade, suche  # noqa: E402
from baukasten import GLOCKE, R, band, huelle, metall, mit_marke, norm, rauschen, saettige, schreibe  # noqa: E402

WURZEL = os.path.join(os.path.dirname(__file__), "..")
LISTE = os.path.join(WURZEL, "src", "musikschau", "toene.json")
LUECKE = 0.06


def zeit(d):
    return np.arange(int(d * R)) / R


def hz(n):
    return 440 * 2 ** ((n - 69) / 12)


def rand(x, an=0.003, aus=0.08):
    x = x.copy()
    a, b = max(1, min(len(x), int(an * R))), min(len(x), int(aus * R))
    x[:a] *= np.linspace(0, 1, a)
    x[-b:] *= np.linspace(1, 0, b) ** 1.5
    return x


def saege(n, d, stimmen=1, breit=0.0, offen=4000.0, zu=0.0, ungerade=False, neigung=1.0):
    """Sägezahn oder Rechteck aus Obertönen. Der Filter geht von `offen` Hertz mit der Rate `zu` zu."""
    t, aus = zeit(d), 0
    grenze = offen * np.exp(-zu * t) + 300
    for k in range(stimmen):
        f = hz(n + breit * (k - (stimmen - 1) / 2))
        ph = 2 * np.pi * f * t + k * 1.7
        for h in range(1, min(60, int(9000 / f)) + 1, 2 if ungerade else 1):
            aus = aus + np.sin(h * ph) / h ** neigung / (1 + (h * f / grenze) ** 4)
    return norm(aus)


def klavier(n, d):
    t, aus, f = zeit(d), 0, hz(n)
    for h in range(1, min(28, int(8000 / f)) + 1):
        g = f * h * np.sqrt(1 + 0.00035 * h * h)
        k = 0.55 + 0.22 * h + f / 900
        aus = aus + (np.sin(2 * np.pi * g * t) + 0.6 * np.sin(2 * np.pi * g * 1.0009 * t + h)) * np.exp(-k * t) / h ** 1.25 * abs(np.sin(np.pi * h / 7.6))
    schlag = band(rauschen(0.04), 200, 2500)
    aus[:len(schlag)] += 0.25 * norm(schlag) * np.linspace(1, 0, len(schlag)) ** 2
    return norm(aus)


def epiano(n, d):
    t, f = zeit(d), hz(n)
    return norm(np.sin(2 * np.pi * f * t + 1.1 * np.exp(-2.5 * t) * np.sin(2 * np.pi * f * t)) * np.exp(-1.3 * t) + 0.16 * np.sin(2 * np.pi * f * 7 * t) * np.exp(-9 * t))


def ukulele(n, d):
    t, aus, f = zeit(d), 0, hz(n)
    for h in range(1, min(22, int(8000 / f)) + 1):
        aus = aus + np.sin(2 * np.pi * f * h * t + h) * np.exp(-(3.2 + 0.9 * h) * t) * abs(np.sin(np.pi * h * 0.21)) / h ** 0.9
    return norm(norm(aus) + 0.35 * band(norm(aus), 350, 900, 1))


def orgel(n, d):
    t, f = zeit(d), hz(n) * (1 + 0)
    w = 1 + 0.0012 * np.sin(2 * np.pi * 6.2 * t)
    return norm(sum(a * np.sin(2 * np.pi * f * h * t * 1 + 3 * w) for h, a in ((0.5, 0.5), (1, 1), (1.5, 0.35), (2, 0.6), (3, 0.3), (4, 0.25), (6, 0.1))))


def flaeche(n, d):
    return rand(norm(band(saege(n, d, 5, 0.09, 1900), 90, 5000)), 0.16, 0.3)


def leier(n, d):
    """Verzerrte Gitarre, eine Stimme, lang."""
    x = M.verstaerker(M.GIT.spiele(n, d, 0.05), 12)
    return x


def acht(n, d):
    """808: tiefer Sinus mit Anschlag, durch Sättigung auch am Handy hörbar."""
    t, f = zeit(d), hz(n)
    ph = 2 * np.pi * (f * t + f * 0.9 * (1 - np.exp(-28 * t)) / 28)
    x = np.sin(ph) * np.exp(-1.1 * t)
    return norm(saettige(x, 2.6) + 0.35 * band(saettige(x, 7), 180, 2500, 1))


def synthbass(n, d):
    x = saege(n, d, 2, 0.08, 1500, 5)
    return norm(0.7 * band(x, 35, 250) + 0.8 * band(x, 200, 3500, 1))


def knurr(n, d):
    """Reese: zwei schwebende Sägen, für Drum and Bass."""
    x = saege(n, d, 3, 0.22, 1100)
    return norm(saettige(x, 2.2))


def zupfe(n, d):
    return norm(saege(n, d, 3, 0.1, 5200, 9) * np.exp(-3.4 * zeit(d)))


def pieps(n, d):
    return saege(n, d, 1, 0, 9000, 0, True)


def kuerze(f, an=0.003, aus=0.08):
    return lambda n, d: rand(f(n, d), an, aus)


def aus(instr, an=0.004):
    return lambda n, d: rand(norm(instr().spiele(n, d, 0.1)), an, 0.1)


# id: (Name, tiefste, höchste Note, Schritt, Länge, wie, gehalten?)
TOENE = {
    "geige": ("Geige", 55, 91, 4, 3.0, aus(lambda: B.GEIGE), 1),
    "streicher": ("Streicher", 55, 88, 4, 3.4, aus(lambda: M.VLLANG, 0.02), 1),
    "geigenkurz": ("Streicher, kurz", 48, 88, 4, 0.5, aus(lambda: M.VL if 0 else STACC), 0),
    "cello": ("Cello", 36, 69, 4, 3.4, aus(lambda: M.VCLANG, 0.02), 1),
    "hoerner": ("Hörner", 40, 77, 4, 3.0, aus(lambda: M.HORN), 1),
    "trompete": ("Trompete", 52, 84, 4, 2.4, aus(lambda: M.TRP), 1),
    "posaune": ("Posaune", 36, 69, 4, 2.4, aus(lambda: M.POS), 1),
    "klarinette": ("Klarinette", 50, 86, 4, 2.8, aus(lambda: KLAR), 1),
    "floete": ("Blockflöte", 64, 91, 3, 2.4, aus(lambda: B.FLOETE), 1),
    "tieffloete": ("Tiefe Flöte", 52, 79, 3, 2.8, aus(lambda: B.TIEFFLOETE), 1),
    "mundharmonika": ("Mundharmonika", 52, 76, 4, 2.4, aus(lambda: HARMO), 1),
    "harfe": ("Harfe", 36, 91, 4, 1.8, aus(lambda: B.HARFE), 0),
    "laute": ("Laute", 48, 84, 4, 1.3, aus(lambda: B.SAITE), 0),
    "ukulele": ("Ukulele", 52, 88, 4, 1.2, kuerze(ukulele), 0),
    "glockenspiel": ("Glockenspiel", 67, 92, 4, 1.5, aus(lambda: GLOCKEN), 0),
    "klavier": ("Klavier", 33, 93, 4, 2.4, kuerze(klavier, 0.001, 0.3), 0),
    "epiano": ("E-Piano", 36, 88, 4, 2.0, kuerze(epiano, 0.002, 0.3), 0),
    "gitarre": ("E-Gitarre, sauber", 40, 84, 4, 1.8, aus(lambda: M.GIT), 0),
    "verzerrt": ("E-Gitarre, verzerrt", 40, 84, 4, 2.6, kuerze(leier), 1),
    "kraft": ("Powerchords", 35, 59, 3, 2.6, lambda n, d: rand(M.kraftakkord(n, d, 0)), 1),
    "daempfer": ("Gitarre, abgedämpft", 35, 59, 3, 0.35, lambda n, d: M.daempfer(n, 0), 0),
    "chor": ("Frauenchor", 52, 81, 4, 3.0, lambda n, d: rand(B.frauen(n, d - 0.35), 0.02, 0.2), 1),
    "orgel": ("Orgel", 40, 88, 4, 2.4, kuerze(orgel, 0.006), 1),
    "flaeche": ("Synth-Fläche", 40, 84, 4, 3.6, flaeche, 1),
    "saege": ("Synth-Säge", 48, 90, 4, 2.4, kuerze(lambda n, d: saege(n, d, 5, 0.13, 6500), 0.004), 1),
    "zupfe": ("Synth, gezupft", 48, 90, 4, 0.9, kuerze(zupfe), 0),
    "pieps": ("Spielkonsole", 48, 90, 4, 1.8, kuerze(pieps), 1),
    "bass": ("E-Bass", 28, 52, 3, 1.8, lambda n, d: rand(M.bass(n, d)), 1),
    "zupfbass": ("Kontrabass, gezupft", 28, 52, 3, 1.4, lambda n, d: rand(B.zupfbass(n, d)), 0),
    "acht": ("808-Bass", 28, 52, 4, 1.8, kuerze(acht, 0.002, 0.2), 1),
    "synthbass": ("Synth-Bass", 28, 52, 4, 1.2, kuerze(synthbass), 1),
    "knurr": ("Knurrbass", 28, 52, 4, 2.0, kuerze(knurr), 1),
}


def schlag(f0, f1, k, ab, d, klick=0.3):
    t = zeit(d)
    x = np.sin(2 * np.pi * (f1 * t + (f0 - f1) * (1 - np.exp(-k * t)) / k)) * np.exp(-ab * t)
    r = norm(band(rauschen(0.012), 1500, 9000))
    x[:len(r)] += klick * r * np.linspace(1, 0, len(r))
    return norm(saettige(x, 1.8))


def zisch(d, ab, tief=7000, hoch=16000):
    return norm(band(rauschen(d), tief, hoch) * np.exp(-ab * zeit(d)))


def klatsch():
    x = np.zeros(int(0.35 * R))
    r = norm(band(rauschen(0.35), 900, 4500))
    for w, v in ((0, 0.6), (0.011, 0.7), (0.023, 1)):
        i = int(w * R)
        x[i:] += v * r[:len(x) - i] * np.exp(-(90 if v < 1 else 16) * zeit(0.35)[:len(x) - i])
    return norm(x)


def elektrosnare():
    t = zeit(0.3)
    return norm(0.6 * np.sin(2 * np.pi * 190 * t) * np.exp(-22 * t) + norm(band(rauschen(0.3), 1200, 11000)) * np.exp(-15 * t))


def saetze():
    """Schlagzeuge. k große Trommel, s kleine, g leiser Schlag, h Becken zu, o offen, c Krach, r Ride, t Toms, l Klatschen, b Schellen."""
    schelle, klapp = B.SCHELLE[:3], [norm(lade(p)[:int(0.4 * R)]) for p in suche("volk", r"Claps~Clap_rr")][:3]
    riese, pauke = M.RIESE[:3], [norm(lade(p)[:int(1.2 * R)]) for p in suche("orchester", "Timpani[2-5]_Hit")][::2]
    wirbel = M.WIRBEL[:3]
    rock = {"k": M.KICK[:3], "s": M.SNARE[:3], "g": M.GEIST[:3], "h": M.ZU[:3], "o": M.AUF[:2], "c": M.KRACH[:2], "r": M.RIDE[:2], "t": [x[0] for x in M.TOMS], "l": klapp, "b": schelle}
    techno = {"k": [schlag(210, 48, 32, 7, 0.45)], "s": [elektrosnare()], "g": [norm(elektrosnare()[:int(0.08 * R)])], "h": [zisch(0.07, 60)], "o": [zisch(0.32, 11)], "c": [zisch(1.6, 3, 4000)], "r": [zisch(0.5, 9, 5500)],
              "t": [schlag(f * 1.7, f, 18, 8, 0.45, 0.15) for f in (150, 115, 85)], "l": [klatsch()], "b": [zisch(0.1, 35, 5000, 12000)]}
    trap = dict(techno, k=[schlag(130, 44, 20, 5, 0.5, 0.5)], s=[norm(klatsch()[:int(0.3 * R)] + 0.5 * elektrosnare())], h=[zisch(0.045, 90, 8000)])
    fell = {"k": B.FELL[:3], "s": B.FELLZU[:3], "g": B.FELLZU[3:5], "h": [x * 0.9 for x in schelle[:2]], "o": schelle, "c": M.KRACH[:1], "r": schelle[:1], "t": B.FELLHOCH[:3], "l": klapp, "b": schelle}
    gross = {"k": riese, "s": wirbel, "g": M.GEIST[:2], "h": schelle[:2], "o": schelle, "c": M.KRACH[:2], "r": M.RIDE[:1], "t": pauke, "l": klapp, "b": schelle}
    return {"rock": ("Schlagzeug", rock), "elektro": ("Elektro-Trommeln", techno), "trap": ("Trap-Trommeln", trap), "fell": ("Rahmentrommeln", fell), "gross": ("Kriegstrommeln", gross)}


def geraeusche():
    t = zeit(3.5)
    wind = norm(band(rauschen(3.5), 250, 900, 1) * (0.4 + 0.6 * np.sin(np.pi * t / 3.5) ** 2) * (1 + 0.3 * np.sin(2 * np.pi * 0.9 * t)))
    amboss = [norm(lade(p)[:int(1.1 * R)]) for p in suche("volk", "Anvil_Hit[12]_v3")]
    s = {"klinge": B.KLINGE[:3], "turm": [B.TURM], "amboss": amboss, "wind": [rand(wind, 0.8, 1.2)], "schwell": [M.SCHWELLER[:int(1.9 * R)] * np.linspace(0.1, 1, len(M.SCHWELLER[:int(1.9 * R)])) ** 2],
         "gong": [norm(lade(suche("orchester", "gong_hit_ff.wav")[0])[:int(2.6 * R)])]}
    k = [rand(norm(band(rauschen(1.9), 300, 9000) * (zeit(1.9) / 1.9) ** 3), 0.01, 0.02)]
    return {"ort": ("Geräusche", dict(s, rausch=k))}


def laut(x, ziel=0.13):
    """Auf gleiche gehörte Stärke bringen: lautestes Fünftel einer Sekunde, Tiefen zählen wenig."""
    y = band(x, 140, 9000, 1)
    f = min(len(y), int(0.2 * R))
    e = np.sqrt(np.convolve(y ** 2, np.ones(f) / f, "valid").max())
    return x * min(ziel / (e + 1e-9), 0.97 / (np.abs(x).max() + 1e-9))


def packe(name, teile, rate=72000):
    """`teile`: Liste (Schlüssel, Ton). Gibt je Teil Anfang und Länge zurück."""
    aus, wo, stellen = [], 0, []
    for s, x in teile:
        x = np.asarray(x, dtype=float)
        stellen.append((s, round(wo / R, 4), round(len(x) / R, 4)))
        aus += [x, np.zeros(int(LUECKE * R))]
        wo += len(x) + int(LUECKE * R)
    baukasten.AUS = os.path.join(WURZEL, "public", "musiktoene")
    pfad = os.path.join(baukasten.AUS, f"{name}.mp3")
    schreibe(f"{name}.mp3", mit_marke(np.concatenate(aus)[:, None]), rate)
    assert os.path.exists(pfad)
    return stellen


if __name__ == "__main__":
    B.baue()
    v = "orchester"
    KLAR = Instrument(v, "DCClar_susLong", 1, 0.04)
    STACC = Instrument(v, "Violin.*[Ss]pic|Viola.*spic|Cello.*spic_", 1, 0.022)
    HARMO = Instrument("volk", "Super64_Normal", 1, 0.03)
    GLOCKEN = Instrument("volk", "glock_loud", 1, None, 0.0)
    nur = sys.argv[1:]
    liste = json.load(open(LISTE, encoding="utf8")) if os.path.exists(LISTE) else {}
    for s, (name, tief, hoch, schritt, d, wie, gehalten) in TOENE.items():
        if nur and s not in nur:
            continue
        st = packe(s, [(n, laut(wie(n, d))) for n in range(tief, hoch + 1, schritt)])
        liste[s] = {"name": name, "gehalten": gehalten, "toene": [list(x) for x in st]}
    if not nur or "saetze" in nur:
        for s, (name, satz) in {**saetze(), **geraeusche()}.items():
            st = packe(s, [(k, 0.9 * norm(x)) for k, l in satz.items() for x in l], 96000)
            teile = {}
            for k, a, b in st:
                teile.setdefault(k, []).append([a, b])
            liste[s] = {"name": name, "satz": teile}
    os.makedirs(os.path.dirname(LISTE), exist_ok=True)
    with open(LISTE, "w", encoding="utf8", newline="\n") as f:
        f.write("{\n" + ",\n".join(f'  "{k}": {json.dumps(x, ensure_ascii=False, separators=(",", ":"))}' for k, x in liste.items()) + "\n}\n")
