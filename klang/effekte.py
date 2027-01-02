"""Alle Geräusche in einer Datei. Aufruf: python klang/hole.py (einmal), dann python klang/effekte.py
Schreibt public/klang/effekte.mp3 und src/klang/marken.ts mit Beginn und Länge jedes Klangs.
Jeder Klang ist geschichtet: freie Aufnahmen für das Material, berechnete tiefe Töne für die Wucht."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import musik  # noqa: E402
from aufnahmen import lade, strecke, suche  # noqa: E402
from baukasten import BLECH, GLOCKE, R, VORLAUF, abkling, band, gleiten, hall, huelle, metall, mit_marke, norm, obertoene, rauschen, saettige, schreibe, wisch, zeit, zufall, zusammen  # noqa: E402
from musik import kraftakkord, lang, note  # noqa: E402

musik.baue()
K = {}


def klang(name, x, laut=0.8, klar=None):
    """`klar`: So viel der Kraft liegt mindestens über 300 Hz. Tieferes gibt kein Handylautsprecher wieder."""
    x = np.asarray(x)
    if klar is None:
        klar = {"leicht": 0.65, "mittel": 0.5, "schwer": 0.4, "schritt": 0.5}.get(name.rstrip("0123456789"), 0.4)
    oben = band(x, 300, flanke=2)
    unten = x - oben
    o, u = np.sum(oben ** 2), np.sum(unten ** 2)
    if o < klar * (o + u):
        x = unten + oben * min(6, np.sqrt(klar / (1 - klar) * u / o))
    K[name] = norm(x * huelle(len(x), 0.0008, 0.04), laut)


def a(ordner, muster, nr=0, d=9.0, hoehe=1.0, tief=0, hoch=22050, zack=True):
    """Eine Aufnahme. `zack`: beginnt kurz vor der lautesten Stelle, damit Schläge genau aufeinander sitzen."""
    p = suche(ordner, muster)
    x = lade(p[nr % len(p)])
    if zack:
        x = x[max(0, int(np.argmax(np.abs(x[:R]) > 0.6)) - int(0.004 * R)):]
    x = strecke(x, hoehe)[:int(d * R)].copy()
    if tief or hoch < 22050:
        x = band(x, tief, hoch)
    return norm(x * huelle(len(x), 0.0005, min(0.08, len(x) / R / 3)))


def bauch(d, von, bis, k, schnell=26):
    return abkling(gleiten(d, von, bis, schnell), k)


RAUM = dict(dauer=0.35, tief=300, hoch=7000)

# Schläge in die Luft: Luftzug und etwas Ärmelstoff
for i in range(4):
    klang(f"schwung{i}", zusammen((a("wisch", "whoosh-fast", i, zack=False, hoehe=0.95 + 0.07 * i), 0, 1), (a("stoff", "cloth[24]", i, 0.25, 1.3), 0.01, 0.35)), 0.46)
for i in range(3):
    klang(f"wucht{i}", zusammen((a("wisch", "~whoosh-medium", i, zack=False, hoehe=0.8 + 0.05 * i), 0, 1), (wisch(0.36, 160, 700, 0.8, 0.5), 0.02, 0.8), (a("stoff", "cloth[13]", i, 0.4), 0.04, 0.35)), 0.66)
for i in range(3):
    # Onnos Kette: Schlüsselbund und Blech, eine Lage tiefer
    klang(f"kette{i}", zusammen((a("wisch", "~whoosh-medium", i, zack=False, hoehe=0.75), 0, 0.9), (a("sammlung", "^Keys-0[1356]", i, 0.22, 0.62), 0.03, 0.4), (a("sammlung", "^Keys-0[1356]", i + 1, 0.2, 0.5), 0.14, 0.25)), 0.6)

# Treffer: leichte kurz und hell, schwere dumpf und lang. Faust auf Körper, dazu ein trockener Knacks
for i in range(5):
    klang(f"leicht{i}", hall(saettige(zusammen((a("kenney", "Punch_medium", i, 0.16, 1.15), 0, 1), (a("kenney", "Punch_heavy", i + 2, 0.12, 1.3), 0, 0.6), (a("stoff", "chop", 0, 0.06, 1.25 + 0.08 * i), 0, 0.5),
                                               (a("sammlung", "Wood-cracking", i, 0.05, 1.1, 1200), 0, 0.28)), 2.0), 0.05, **RAUM), 0.72)
for i in range(4):
    klang(f"mittel{i}", hall(saettige(zusammen((a("kenney", "Punch_heavy", i, 0.22), 0, 1), (a("sammlung", "^Slam-0[1467]", i, 0.2, 1.0, 250), 0, 0.55), (a("stoff", "chop", 0, 0.08, 0.95 + 0.05 * i), 0, 0.5),
                                               (bauch(0.26, 210, 70, 14), 0, 0.7), (a("sammlung", "Wood-cracking", i + 1, 0.08, 0.9, 900), 0, 0.35)), 2.4), 0.09, **RAUM), 0.86)
for i in range(3):
    klang(f"schwer{i}", hall(saettige(zusammen((a("kenney", "Punch_heavy", i + 1, 0.25, 0.8), 0, 1), (a("sammlung", "^Bang-0[147]", i, 0.4, 0.9), 0, 0.75), (a("sammlung", "^Slam-0[347]", i, 0.35, 0.8, 200), 0, 0.7),
                                               (bauch(0.6, 165 - 10 * i, 42, 6, 12), 0, 1.1), (a("sammlung", "Wood-breaking-0[12]--", i, 0.25, 0.8, 700), 0.006, 0.4), (a("stoff", "chop", 0, 0.1, 0.75), 0, 0.5)), 2.8), 0.14, 0.55, 250, 6000), 0.97)
# Der Treffer mit vollem Balken: Glockenschlag und Riesentrommel, den erkennt man sofort
klang("voll", hall(saettige(zusammen((K["schwer0"], 0, 1.0), (a("wisch", "cinematic-metal-big", 0, 1.1), 0, 0.8), (a("sammlung", "^Metal-slam", 0, 0.5, 0.85), 0, 0.5), (a("sammlung", "Glass-breaking-04", 0, 0.6, 0.8), 0.01, 0.22), (metall(1.0, 659, GLOCKE, 4), 0.004, 0.3)), 1.8), 0.2, 0.9), 0.98)

# Rauswurf: Explosion, Donner rollt nach, Licht schießt herein
klang("hinaus", hall(saettige(zusammen((a("sammlung", "^Explosion-01", 0, 1.2, 0.85), 0, 1.1), (a("weltraum", "CrunchBlast04", 0, 1.5), 0, 0.9), (a("wisch", "cinematic-thunder-big", 0, 1.8), 0, 0.7), (bauch(1.2, 200, 34, 3, 6), 0, 1.0),
                                       (a("sammlung", "^Cannon-03", 0, 0.4), 0, 0.5), (wisch(0.75, 700, 5200, 0.5, 0.15), 0.03, 0.25)), 2.2), 0.16, 1.0), 0.98)
klang("erscheinen", hall(zusammen(*[(metall(0.5, f, GLOCKE[:4], 6), 0.07 * j, 0.4) for j, f in enumerate((659, 831, 988, 1319))], (a("wisch", "reverse-whoosh-short-strong", 0, zack=False), 0, 0.4)), 0.3, 0.8), 0.45)

# Bewegung: Stoff, Luft und Holzdielen
klang("sprung", zusammen((a("stoff", "cloth2", 0, 0.22, 1.2), 0, 0.9), (a("wisch", "swish-soft", 0, zack=False), 0, 0.6), (a("kenney", "footstep_wood", 1, 0.1), 0, 0.5)), 0.38)
klang("doppelsprung", zusammen((a("wisch", "swish-hard", 0, zack=False, hoehe=0.8), 0, 0.9), (a("stoff", "cloth4", 0, 0.25, 1.25), 0.02, 0.8)), 0.42)
klang("landung", zusammen((a("kenney", "footstep_wood", 0, 0.15, 0.8), 0, 1), (a("kenney", "Soft_heavy", 0, 0.15), 0, 0.7), (a("stoff", "cloth2", 0, 0.15), 0.01, 0.3)), 0.44)
klang("hart", hall(saettige(zusammen((a("sammlung", "^Wood-slam-02", 0, 0.3, 0.8), 0, 0.8), (a("kenney", "Plank_medium", 0, 0.3, 0.7), 0, 0.9), (a("kenney", "Soft_heavy", 3, 0.3, 0.8), 0, 1), (bauch(0.3, 150, 52, 12), 0, 0.8), (a("sammlung", "Wood-cracking-04", 0, 0.12, 0.8), 0.02, 0.25)), 1.9), 0.1, **RAUM), 0.78)
for i in range(5):
    klang(f"schritt{i}", zusammen((a("kenney", "footstep_wood", i, 0.14), 0, 1), (a("sammlung", "^Footstep-wood", i, 0.1), 0, 0.4)), 0.24)
klang("ausweichen", zusammen((a("wisch", "whoosh-fast-soft", 0, zack=False, hoehe=1.1), 0, 1), (a("stoff", "cloth1", 0, 0.3, 1.4), 0, 0.6)), 0.46)
klang("kante", zusammen((a("kenney", "Plank_medium", 2, 0.2), 0, 1), (a("stoff", "handleSmallLeather", 0, 0.2), 0, 0.7)), 0.5)

# Verteidigung
klang("schild", zusammen((a("wisch", "zip-in-soft", 0, zack=False, hoehe=1.3), 0, 0.8), (abkling(obertoene(64, 0.3, 6, 1.3), 11), 0, 0.45)), 0.38)
for i in range(3):
    klang(f"block{i}", hall(saettige(zusammen((a("kenney", "Plate_heavy", (0, 2, 4)[i], 0.3), 0, 0.8), (a("kenney", "Punch_heavy", i, 0.15), 0, 0.9), (a("kenney", "Metal_heavy", i, 0.12, 1.3), 0, 0.5)), 1.8), 0.07, **RAUM), 0.68)
klang("perfekt", hall(zusammen((a("kenney", "Bell_heavy", 1, 0.8, 1.5), 0, 0.8), (metall(0.8, 1319, GLOCKE, 5), 0, 0.4), (metall(0.8, 1976, GLOCKE[:4], 6), 0.03, 0.25), (K["block1"], 0, 0.6)), 0.2, 0.7), 0.74)
klang("schildbruch", hall(saettige(zusammen((a("sammlung", "Glass-breaking-04", 0, 0.8), 0, 0.8), (a("sammlung", "Glass-breaking-01", 0, 0.4, 0.8), 0.01, 0.6), (a("sammlung", "Glass-falling", 1, 0.8), 0.12, 0.35), (K["schwer1"], 0, 0.8)), 1.5), 0.14, 0.7), 0.9)
klang("griff", zusammen((a("stoff", "clothBelt2", 0, 0.2, 0.9), 0.02, 0.4), (a("stoff", "dropLeather", 0, 0.2), 0, 1), (a("kenney", "Punch_medium", 1, 0.12), 0, 0.5)), 0.52)
klang("wurf", zusammen((a("wisch", "whoosh-slow-hard", 0, zack=False, hoehe=1.5), 0, 1), (a("stoff", "cloth3", 0, 0.4), 0, 0.6), (bauch(0.2, 120, 240, 12, 7), 0, 0.3)), 0.66)
klang("panzer", hall(saettige(zusammen((a("weltraum", "MetalHit04", 0, 0.4), 0, 0.8), (a("kenney", "Plate_heavy", 1, 0.3, 0.8), 0, 0.8), (a("sammlung", "^Metal-slam", 0, 0.3, 0.9), 0, 0.5)), 1.8), 0.1, **RAUM), 0.8)

# Aufladen: steigt in genau einer Sekunde an, bei Loslassen bricht es ab
t = zeit(1.0)
steigt = np.sin(2 * np.pi * np.cumsum(82.4 * 2 ** (1.6 * t)) / R)
klang("laden", (saettige(steigt * (1 + 0.6 * np.sin(2 * np.pi * np.cumsum(9 + 20 * t) / R)), 2.5) * 0.5 + wisch(1.0, 500, 4200, 0.4, 0.95) * 0.5) * (0.25 + 0.75 * t), 0.42)

# Spezialangriffe
klang("ziegel", zusammen((a("wisch", "whoosh-fast-medium", 0, zack=False), 0, 1), (a("sammlung", "^Rock-hit", 0, 0.12), 0, 0.5)), 0.52)
klang("ziegelbruch", hall(saettige(zusammen((a("sammlung", "^Rock-breaking-01", 0, 0.4), 0, 1), (a("sammlung", "^Rock-breaking-03", 0, 0.35, 0.8), 0.01, 0.5), (a("kenney", "Mining", 0, 0.3), 0, 0.7)), 1.6), 0.08, **RAUM), 0.72)
klang("licht", hall(zusammen((abkling(gleiten(0.5, 1900, 330, 9, "voll"), 8), 0, 0.3), (a("wisch", "whoosh-medium-hard", 0, 0.5, 1.2), 0, 0.8), (a("sammlung", "^Firework-05", 0, 0.4, 1.2), 0, 0.35)), 0.2, 0.6), 0.62)
# Nebelhorn: echte Posaunen und Hörner ganz tief
horn = zusammen(*[(lang(i, n, 0.85, 0.05, 0.25), 0, v) for i, n, v in ((musik.POS, 34, 1), (musik.POS, 41, 0.7), (musik.HORN, 34, 0.8), (musik.HORN, 46, 0.35))])
klang("horn", hall(saettige(zusammen((horn, 0, 1), (wisch(0.8, 200, 900, 0.8, 0.2), 0, 0.3)), 1.8), 0.22, 1.0), 0.9)
klang("haken", zusammen((a("stoff", "metalLatch", 0, 0.15), 0, 0.7), (a("wisch", "whoosh-medium-hard", 0, zack=False), 0.02, 0.7), (a("stoff", "drawKnife2", 0, 0.35, 1.2), 0.03, 0.5)), 0.58)
klang("schlittern", zusammen((band(rauschen(0.46), 500, 3400) * np.interp(np.linspace(0, 1, int(0.46 * R)), [0, 0.12, 0.6, 1], [0, 1, 0.5, 0]), 0, 0.7), (a("stoff", "cloth1", 0, 0.4), 0, 0.8), (a("kenney", "footstep_wood", 3, 0.2), 0, 0.5)), 0.46)
klang("blech", zusammen((a("sammlung", "^Metal-sheet-06", 0, 0.6, zack=False), 0, 1), (a("sammlung", "^Metal-sheet-01", 0, 0.3), 0.05, 0.6)), 0.6)
klang("spiegel", hall(zusammen((a("kenney", "Bell_heavy", 0, 0.6, 1.2), 0, 0.8), (a("sammlung", "^Metal-sheet-02", 0, 0.3), 0, 0.7), (a("wisch", "whoosh-fast-hard", 0, zack=False), 0.03, 0.6)), 0.16, 0.5), 0.8)
klang("sturm", saettige(zusammen((a("wisch", "whoosh-slow-hard", 0, zack=False), 0, 1), (a("sammlung", "^Rocket-01", 0, 0.7, zack=False, hoehe=1.4), 0, 0.7), (K["kette0"], 0.05, 0.5)), 1.4), 0.7)
klang("falle", zusammen((a("stoff", "metalPot1", 0, 0.4), 0, 0.9), (a("kenney", "footstep_wood", 2, 0.12, 0.8), 0, 0.6), (a("stoff", "metalLatch", 0, 0.1), 0.09, 0.4)), 0.56)
klang("explosion", hall(saettige(zusammen((a("sammlung", "^Explosion-02", 0, 0.8), 0, 1), (a("weltraum", "CrunchBlast02", 0, 1.2), 0, 0.9), (a("sammlung", "^Bang-05", 0, 0.3), 0, 0.5), (bauch(0.8, 170, 38, 5, 10), 0, 1), (a("sammlung", "Glass-breaking-03", 0, 0.6), 0.03, 0.3)), 2.4), 0.14, 0.8), 0.96)
klang("zisch", a("sammlung", "^Air-03", 0, 0.25, 0.9), 0.28)

# Ablauf und Menü
riese = musik.RIESE
klang("zaehl", hall(zusammen((norm(riese[0][:int(0.5 * R)]), 0, 1), (a("schlagzeug", "rimshot~top~.*vl4", 0, 0.12), 0, 0.3)), 0.1, 0.4), 0.72)
klang("los", hall(saettige(zusammen((norm(riese[1]), 0, 1), (a("orchester", "gong_hit_ff_hard", 0, 1.8), 0, 0.5), (a("schlagzeug", "crash_17~cr~oh~.*vl5", 0, 1.5), 0, 0.4), (kraftakkord(note("E2"), 1.2, 9), 0, 0.5)), 1.4), 0.14, 0.9), 0.88)
klang("vorbei", hall(zusammen((a("orchester", "gong_hit_ff\\.", 0, 2.6), 0, 1), (norm(riese[2]), 0, 0.9), (K["schwer2"], 0, 0.5)), 0.18, 1.0), 0.86)
klang("klick", zusammen((a("kenney", "Wood_light", 0, 0.08, 1.3), 0, 0.9), (a("stoff", "metalClick", 0, 0.05), 0, 0.25)), 0.28)
klang("meldung", hall(zusammen((metall(0.5, 988, GLOCKE[:4], 7), 0, 0.7), (metall(0.6, 1319, GLOCKE[:4], 7), 0.11, 0.7)), 0.25, 0.6), 0.42)
klang("warnung", zusammen(*[(abkling(obertoene(76, 0.11, 5, 1.2), 14), 0.13 * j, 0.8) for j in range(2)]), 0.32)


def heulen(d, von, bis, saat):
    """Wind: Rauschen, dessen Pfeifton langsam wandert, dazu tiefes Brausen."""
    n, t = int(d * R), np.arange(int(d * R)) / R
    kraft = np.interp(t, von, bis)
    schwankt = 0.72 + 0.28 * np.sin(2 * np.pi * (0.43 * t + 0.09 * np.sin(4.1 * t + saat)))
    laut = np.zeros(n)
    for i, f in enumerate((340, 520, 790, 1180)):
        # Schmales Rauschen als langsam zitternder Ton, seine Höhe folgt der Stärke
        z = band(rauschen(d + 0.1)[:n], 0, 9 + 5 * i)
        z2 = band(rauschen(d + 0.1)[:n], 0, 9 + 5 * i)
        ph = 2 * np.pi * np.cumsum(f * (0.72 + 0.42 * kraft * schwankt)) / R
        laut += (norm(z) * np.sin(ph) + norm(z2) * np.cos(ph)) * (0.55, 0.6, 0.4, 0.25)[i]
    braus = norm(band(rauschen(d + 0.1)[:n], 180, 1500)) * 0.9 + norm(band(rauschen(d + 0.1)[:n], 1800, 6500)) * 0.35
    return (norm(laut) * 0.6 + braus * 0.65) * kraft ** 1.5 * schwankt


# Sturmböe: erst frischt es auf und der Wetterhahn quietscht, dann heult es zwanzig Sekunden lang
quietsch = sum(np.sin(2 * np.pi * np.cumsum(f * (1 + 0.10 * np.sin(2 * np.pi * 2.6 * np.arange(int(0.9 * R)) / R))) / R) * g for f, g in ((1240, 1), (2510, 0.5), (3890, 0.3)))
quietsch = quietsch * np.clip(np.sin(2 * np.pi * 2.6 * np.arange(int(0.9 * R)) / R + 0.6), 0, 1) ** 2
klang("boewarnung", hall(zusammen((heulen(2.6, (0, 1.6, 2.6), (0.05, 0.6, 0.3), 1), 0, 0.8), (norm(quietsch), 0.1, 0.16), (norm(quietsch), 1.05, 0.10), (a("sammlung", "^Metal-sheet-02", 0, 0.3), 0.05, 0.14)), 0.2, 0.8), 0.5)
klang("boe", heulen(20.8, (0, 0.5, 2.6, 4.4, 6.5, 9.4, 11.6, 14, 16.5, 19.4, 20.8), (0.1, 1, 0.78, 1, 0.82, 0.98, 0.8, 1, 0.84, 0.95, 0), 4), 0.62)

# Blitz im Sturm: erst knistert und summt die Luft immer höher (1,75 s bis zum Einschlag), dann kracht es
def knistern(d, dicht, saat):
    n, w = int(d * R), np.random.default_rng(saat)
    x = np.zeros(n)
    for ort in np.sort(w.random(int(d * dicht))) ** 0.6 * (n - 400):
        x[int(ort):int(ort) + 300] += w.normal(size=300) * np.exp(-np.arange(300) / w.uniform(15, 70)) * w.uniform(0.3, 1)
    return norm(band(x, 1500, 12000))


t = zeit(1.75) / 1.75
summ = np.sign(np.sin(2 * np.pi * np.cumsum(95 + 210 * t ** 2) / R)) * (0.55 + 0.45 * np.sin(2 * np.pi * np.cumsum(14 + 30 * t) / R))
klang("blitzwarnung", hall((knistern(1.75, 60, 7) * 0.8 + norm(band(summ, 250, 5200)) * 0.42) * (0.12 + 0.88 * t ** 1.4), 0.12, 0.5), 0.5)
riss = norm(band(rauschen(0.5), 900, 14000)) * np.exp(-np.arange(int(0.5 * R)) / R * 13)
klang("blitz", hall(saettige(zusammen((riss, 0, 1), (knistern(0.7, 130, 3), 0.02, 0.6), (a("sammlung", "^Bang-05", 0, 0.3), 0, 0.7), (a("sammlung", "^Thunder-01", 0, 2.6), 0.03, 1), (a("wisch", "cinematic-thunder-big", 0, 2.4), 0.02, 0.6), (bauch(0.9, 150, 34, 4.5, 9), 0, 0.9)), 2.2), 0.2, 1.3), 0.96)

# Superangriffe
klang("superbereit", hall(zusammen(*[(metall(0.7, f, GLOCKE[:4], 6), 0.07 * i, 0.6) for i, f in enumerate((659, 988, 1319, 1976))], (wisch(0.45, 700, 5200, 0.5, 0.8), 0, 0.35), (kraftakkord(note("E3"), 0.7, 6), 0.2, 0.4)), 0.25, 0.8), 0.6)
# Dachlawine: Pfiff auf zwei Fingern, dann poltert das ganze Dach
pfiff = np.concatenate([gleiten(0.16, 1500, 2500, 20, "voll"), gleiten(0.22, 2500, 1750, 9, "voll")])
pfiff = pfiff * huelle(len(pfiff), 0.02, 0.05) + band(rauschen(len(pfiff) / R + 0.01)[:len(pfiff)], 1500, 4000) * 0.12
poltern = zusammen(*[(a("sammlung", "^Rock-falling", i, 0.7, 0.85 + 0.05 * (i % 4)), 0.62 + 0.24 * i, 0.4 + 0.025 * i) for i in range(17)], (norm(band(rauschen(4.2), 70, 420)) * np.interp(np.linspace(0, 1, int(4.2 * R)), [0, 0.3, 0.9, 1], [0, 0.7, 1, 0]), 0.6, 0.55))
klang("lawine", hall(saettige(zusammen((norm(pfiff), 0.16, 0.55), (K["wucht1"], 0.5, 0.8), (poltern, 0, 0.9)), 1.5), 0.14, 0.9), 0.82)
klang("schornstein", hall(saettige(zusammen((K["explosion"][:int(1.0 * R)], 0, 0.7), (a("sammlung", "^Rock-breaking-01", 0, 0.8, 0.75), 0, 1), (a("sammlung", "^Rock-breaking-02", 0, 0.8, 0.8), 0.03, 0.8), (a("sammlung", "^Rock-falling-03", 0, 0.8), 0.25, 0.6), (a("sammlung", "^Rock-falling-07", 0, 0.8), 0.45, 0.4), (bauch(0.8, 140, 36, 5, 10), 0, 1)), 2.0), 0.14, 0.9), 0.96)
# Leuchtfeuer: Licht sammelt sich (0,75 s), dann brüllt der Strahl zwei Sekunden lang mit dem Nebelhorn darunter
t = zeit(0.76) / 0.76
sammelt = norm(np.sin(2 * np.pi * np.cumsum(180 + 900 * t ** 2.2) / R) + 0.5 * np.sin(2 * np.pi * np.cumsum(271 + 1350 * t ** 2.2) / R)) * t ** 1.5
strahl = zusammen((norm(band(rauschen(2.1), 300, 7000)), 0, 0.5), (obertoene(110, 2.1, 14, 0.9), 0, 0.6), (obertoene(110.9, 2.1, 14, 0.9), 0, 0.5), (gleiten(2.1, 1700, 1100, 2, "voll"), 0, 0.12))
strahl = norm(strahl * np.interp(np.arange(len(strahl)) / R, [0, 0.02, 1.8, 2.1], [0, 1, 0.85, 0]) * (0.85 + 0.15 * np.sin(2 * np.pi * 24 * np.arange(len(strahl)) / R)))
klang("leuchtfeuer", hall(saettige(zusammen((sammelt, 0, 0.4), (wisch(0.76, 300, 4800, 0.3, 0.98), 0, 0.45), (strahl, 0.75, 1), (horn, 0.75, 0.75), (horn, 1.6, 0.6), (K["schwer0"], 0.75, 0.9)), 1.7), 0.2, 1.1), 0.92)
# Berechnete Stimme aus Obertönen und Formanten, jetzt nur noch für die Möwen
VOKAL = {"a": (1050, 1700, 3500), "e": (760, 2600, 3800), "i": (440, 3300, 4300), "o": (680, 1200, 3400), "u": (470, 1050, 3300), "m": (330, 1300, 2900), "ä": (950, 2250, 3700)}


def stimme(d, hoehe, laute, rauh=0.0, hauch=0.05, saat=1):
    """`hoehe` und `laute`: Verlauf als Liste gleich weit entfernter Stützen. Obertöne, die von Formanten geformt werden."""
    n = int(d * R)
    u = np.linspace(0, 1, n)
    f0 = np.interp(u, np.linspace(0, 1, len(hoehe)), hoehe)
    zitter = np.interp(u, np.linspace(0, 1, max(4, int(d * 34))), np.random.default_rng(saat).normal(0, 1, max(4, int(d * 34))))
    f0 = f0 * (1 + 0.012 * np.sin(2 * np.pi * 6.1 * u * d) + 0.012 * zitter)
    ph = 2 * np.pi * np.cumsum(f0) / R
    form = [np.interp(u, np.linspace(0, 1, len(laute)), [VOKAL[v][i] for v in laute]) for i in range(3)]
    zu = np.interp(u, np.linspace(0, 1, len(laute)), [0.35 if v == "m" else 1 for v in laute])
    y = np.zeros(n)
    for h in range(1, 26):
        f = f0 * h
        y += sum(g / (1 + ((f - m) / b) ** 2) for m, b, g in zip(form, (130, 190, 320), (1, 0.62, 0.34))) * h ** -0.35 * np.sin(h * ph + 0.3 * h) * (f < 11000)
    if rauh:
        y = y * (1 - rauh * 0.5 + rauh * 0.5 * np.sin(ph / 2)) + rauh * 0.25 * np.max(np.abs(y)) * band(rauschen(d + 0.01)[:n], 1400, 6500)
    y = y * zu + hauch * np.max(np.abs(y)) * band(rauschen(d + 0.01)[:n], 2200, 8000)
    return norm(y * huelle(n, 0.012, min(0.12, d / 3)))


# Adnayas echte Stimme kommt aus stimme.py. Hier nur, was sie dabei bewegt: Schall und stampfende Füße
klang("schrei", hall(saettige(zusammen((wisch(0.5, 500, 4200, 0.6, 0.12), 0, 0.9), (norm(gleiten(0.5, 900, 260, 3)) * np.linspace(1, 0, len(gleiten(0.5, 900, 260, 3))), 0, 0.35), (bauch(0.4, 260, 90, 9), 0, 0.7)), 1.6), 0.16, 0.6), 0.6)
stampf = lambda i: zusammen((bauch(0.16, 190, 70, 20), 0, 0.9), (a("kenney", "Punch_heavy", i, 0.12, 0.9), 0, 0.8), (a("sammlung", "Wood-cracking", i, 0.05, 0.8, 500), 0, 0.3))
klang("trotz", hall(saettige(zusammen(*[(stampf(i), 0.17 + 0.146 * i, 0.9) for i in range(3)]), 1.8), 0.12, 0.4), 0.7)
klang("sichel", hall(zusammen(*[(metall(0.6, f, GLOCKE[:4], 7), 0.045 * i, 0.5) for i, f in enumerate((784, 988, 1175, 1568, 1976, 2349))], (a("wisch", "~whoosh-medium", 1, zack=False, hoehe=1.3), 0, 0.5)), 0.3, 0.8), 0.6)
fall = gleiten(0.95, 1900, 260, 1.6, "voll") * np.linspace(0.25, 1, int(0.95 * R))[:len(gleiten(0.95, 1900, 260, 1.6, "voll"))]
klang("mondfall", hall(zusammen((norm(fall), 0, 0.45), (norm(band(rauschen(0.95), 200, 3000)) * np.linspace(0, 1, int(0.95 * R)) ** 2, 0, 0.7), *[(metall(0.5, f, GLOCKE[:3], 7), 0.12 * i, 0.22) for i, f in enumerate((1976, 1568, 1319, 988, 784, 659))]), 0.2, 0.6), 0.66)
klang("mondsturz", hall(saettige(zusammen((a("sammlung", "^Explosion-01", 0, 1.1, 0.75), 0, 1), (a("sammlung", "^Rock-breaking-01", 0, 0.8, 0.7), 0, 0.8), (bauch(1.3, 150, 34, 3, 6), 0, 1.1), (a("wisch", "cinematic-metal-big", 0, 1.3, 0.8), 0, 0.6), *[(metall(1.1, f, GLOCKE[:4], 4), 0.03 + 0.05 * i, 0.25) for i, f in enumerate((988, 1319, 1661, 1976))]), 2.2), 0.2, 1.1), 0.96)

# Leuchtturm: Glockenboje, Nebelhorn und Brandung, dazu die große Flut
klang("bojenglocke", hall(zusammen((a("sammlung", "^Bell-01", 0, 1.6, 0.62, 200), 0, 1), (a("sammlung", "^Bell-01", 0, 1.2, 0.60, 200), 0.62, 0.5)), 0.35, 1.4), 0.4)
klang("schiffshorn", hall(zusammen(*[(norm(obertoene(f, 1.7, 9, 0.9)[:int(1.7 * R)] * huelle(int(1.7 * R), 0.16, 0.35)), 0, g) for f, g in ((42, 1), (49, 0.7), (54, 0.35))]), 0.45, 2.0, 120, 3000), 0.4)
klang("flutwarnung", hall(zusammen(*[(a("sammlung", "^Bell-01", 0, 0.8, 0.8, 250), 0.42 * i, 0.9) for i in range(5)], *[(norm(obertoene(f, 1.0, 10, 0.8)[:int(1.0 * R)] * huelle(int(1.0 * R), 0.06, 0.2)), 0.1 + 1.15 * j, 0.7) for j in range(2) for f in (45, 52)],
                                      (a("sammlung", "^Loop-water-02", 0, 2.4, 0.6, zack=False) * np.linspace(1, 0.1, len(a("sammlung", "^Loop-water-02", 0, 2.4, 0.6, zack=False))), 0, 0.6)), 0.25, 1.2), 0.72)
# Stampfer: pfeifender Sturz, drei verschiedene Einschläge, die Luke und die Spieluhr zum Heilen
_ab = gleiten(0.34, 1500, 420, 2.2, "voll")
klang("sturz", hall(zusammen((norm(_ab * np.linspace(0.2, 1, len(_ab)) ** 1.4), 0, 0.30), (wisch(0.36, 500, 3600, 0.75, 0.6), 0, 1)), 0.08, 0.3), 0.5)
klang("nagel", hall(saettige(zusammen((metall(0.5, 1240, GLOCKE[:4], 13), 0, 0.42), (a("sammlung", "^Rock-breaking-01", 0, 0.4, 1.25), 0, 0.8), (a("sammlung", "Wood-cracking", 1, 0.25, 0.9, 300), 0.01, 0.6), (bauch(0.35, 210, 60, 11), 0, 1)), 1.7), 0.12, 0.5), 0.82)
klang("anker", hall(saettige(zusammen((a("sammlung", "^Explosion-01", 0, 1.0, 0.8), 0, 0.9), (metall(1.2, 236, GLOCKE[:5], 5), 0, 0.5), (K["kette1"], 0.05, 0.7), (a("sammlung", "^Rock-breaking-01", 0, 0.8, 0.7), 0.01, 0.9), (bauch(1.0, 160, 36, 4, 8), 0, 1.1)), 1.9), 0.2, 1.0), 0.95)
klang("plumps", hall(saettige(zusammen((a("kenney", "Punch_heavy", 1, 0.16, 1.2), 0, 0.8), (gleiten(0.26, 180, 620, 6) * np.exp(-np.linspace(0, 5, len(gleiten(0.26, 180, 620, 6)))), 0.03, 0.7)), 1.3), 0.12, 0.35), 0.7)
klang("luke", hall(saettige(zusammen((a("sammlung", "Wood-cracking", 0, 0.4, 0.8, 200), 0, 1), (metall(0.4, 430, GLOCKE[:4], 11), 0.02, 0.35), (K["ziegelbruch"], 0.03, 0.6), (bauch(0.3, 170, 60, 12), 0, 0.8)), 1.5), 0.12, 0.5), 0.75)
klang("schlummer", hall(zusammen(*[(metall(1.1, f, GLOCKE[:3], 5), b, 0.55) for f, b in ((1319, 0), (1568, 0.17), (1976, 0.34), (1760, 0.51), (2637, 0.72))]), 0.4, 1.4), 0.5)

_n = int(3.4 * R)
_roll = norm(band(rauschen(3.4)[:_n], 60, 2600)) * np.interp(np.linspace(0, 1, _n), [0, 0.35, 0.5, 1], [0.05, 0.7, 1, 0])
klang("flut", hall(saettige(zusammen((_roll, 0, 1.0), (a("wisch", "cinematic-thunder-big", 0, 2.4, 0.7), 1.1, 0.8), (a("sammlung", "^Splash-0[13579]", 0, 1.6, 0.55), 1.2, 0.9), (a("sammlung", "^Splash-1[135]", 1, 1.6, 0.6), 1.45, 0.8), (bauch(1.6, 90, 34, 2.4, 5), 1.05, 0.9)), 1.6), 0.2, 1.2), 0.92)
for i in range(3):
    klang(f"brandung{i}", hall(zusammen((norm(band(rauschen(2.2), 180, 4200)) * np.interp(np.linspace(0, 1, len(rauschen(2.2))), [0, 0.22, 0.4, 1], [0, 1, 0.55, 0]), 0, 1), (a("sammlung", "^Splash-", 3 * i + 2, 1.2, 0.6), 0.35, 0.55)), 0.2, 0.9), 0.4)
klang("platsch", hall(saettige(zusammen((a("sammlung", "^Splash-", 1, 1.3, 0.62), 0, 1), (a("sammlung", "^Splash-", 9, 1.1, 0.8), 0.05, 0.7), (bauch(0.4, 180, 50, 8), 0, 0.8)), 1.8), 0.15, 0.7), 0.85)


def moewe(rufe, saat):
    """Möwenschrei: Der Ton springt hoch, hält kurz und kippt rau nach unten."""
    teile = []
    for j in range(rufe):
        d = 0.30 - 0.03 * j
        y = stimme(d, (980 - 40 * j, 1420 - 60 * j, 1300 - 60 * j, 860), "iäa", 0.55, 0.12, saat + j)
        teile.append((band(y, 700, 7000), 0.27 * j, 1 - 0.14 * j))
    return hall(zusammen(*teile), 0.4, 1.3)


klang("moewe0", moewe(3, 80), 0.3)
klang("moewe1", moewe(5, 90), 0.3)
n_ = int(2.6 * R)
_f = np.interp(np.linspace(0, 1, n_), [0, 0.25, 0.55, 0.8, 1], [150, 210, 175, 330, 240]) * (1 + 0.01 * np.sin(np.linspace(0, 80, n_)))
_ph = 2 * np.pi * np.cumsum(_f) / R
klang("walgesang", hall(sum(np.sin(h * _ph) / h ** 1.1 for h in (1, 2, 3, 4)) * huelle(n_, 0.4, 0.8), 0.6, 2.6, 100, 2500), 0.34)

# Traummond: Spieluhr zum Aufziehen, Sog ins Schweben, ablaufendes Uhrwerk und der Moment, in dem die Schwerkraft wiederkommt
_zack = lambda f, d=0.9, k=6: metall(d, f, GLOCKE[:4], k)
klang("mondwarnung", hall(zusammen(*[(a("kenney", "Punch_heavy", i, 0.04, 2.6, 900), 0.055 * i, 0.22 + 0.01 * i) for i in range(20)], *[(_zack(f), 0.16 * i, 0.55 + 0.05 * i) for i, f in enumerate((659, 784, 988, 1175, 1319, 1568, 1976, 2349))],
                                      (norm(gleiten(1.6, 120, 420, 0.9, "voll")) * np.linspace(0.05, 1, int(1.6 * R)), 0, 0.28)), 0.3, 1.2), 0.66)
_n = int(2.6 * R)
_chor = sum(norm(obertoene(m, 2.6, 7, 1.1, vib=0.004)[:_n]) for m in (64, 71, 76, 78, 83)) * np.interp(np.linspace(0, 1, _n), [0, 0.3, 0.6, 1], [0, 1, 0.7, 0])
klang("schwerelos", hall(zusammen((norm(_chor), 0, 0.75), (wisch(1.5, 160, 5200, 0.8, 0.75), 0, 0.85), (norm(gleiten(1.2, 70, 380, 1.6)) * np.linspace(0.2, 1, int(1.2 * R)), 0, 0.5), *[(_zack(f, 0.7, 7), 0.5 + 0.09 * i, 0.3) for i, f in enumerate((988, 1175, 1319, 1568, 1976, 2349, 2637, 3136))]), 0.4, 2.0), 0.74)
# Die Spieluhr läuft ab: immer langsamer und tiefer, dazu ein dringender Doppelton
klang("mondalarm", hall(zusammen(*[(_zack(f, 0.8, 6), b, 0.7) for f, b in ((1568, 0), (1319, 0.14), (988, 0.30), (1480, 0.50), (1245, 0.74), (932, 1.04), (1397, 1.40), (880, 1.84))],
                                    *[(norm(obertoene(m, 0.16, 8, 0.7)[:int(0.16 * R)] * huelle(int(0.16 * R), 0.004, 0.05)), 0.22 * i + 0.32 * (i // 2), 0.5) for i, m in enumerate((76, 70, 76, 70, 76, 70))]), 0.25, 1.0), 0.72)
klang("mondkracht", hall(saettige(zusammen((norm(gleiten(0.4, 1400, 90, 5, "voll")), 0, 0.5), (a("sammlung", "^Explosion-01", 0, 1.2, 0.62), 0.22, 1), (a("sammlung", "^Rock-breaking-01", 0, 0.9, 0.6), 0.24, 0.9), (bauch(1.5, 130, 30, 2.6, 5), 0.22, 1.2),
                                              *[(a("sammlung", "Wood-cracking", i, 0.25, 1.1 + 0.15 * i, 300), 0.30 + 0.09 * i, 0.55) for i in range(4)], (_zack(494, 1.4, 3), 0.25, 0.35)), 2.2), 0.2, 1.3), 0.96)
# Leise Umgebung: verlorene Spieluhrtöne, Holzpfeife der Eisenbahn, Funkgerät, Quietscheente
for i, folge in enumerate(((1319, 1568, 1976), (1175, 1480, 1319), (988, 1319, 1175, 784))):
    klang(f"spieluhr{i}", hall(zusammen(*[(_zack(f, 1.1, 5), 0.26 * j, 0.7) for j, f in enumerate(folge)]), 0.5, 2.0), 0.26)
_pfiff = lambda d: norm(sum(norm(obertoene(m, d, 3, 1.6)[:int(d * R)]) for m in (79, 82, 86)) + 0.5 * norm(band(rauschen(d), 1500, 5000))[:int(d * R)]) * huelle(int(d * R), 0.03, 0.08)
klang("holzbahn", hall(zusammen((_pfiff(0.24), 0, 0.8), (_pfiff(0.55), 0.34, 1), *[(a("sammlung", "Wood-cracking", i % 3, 0.05, 1.6, 700), 1.0 + 0.13 * i + 0.1 * (i // 2), 0.35) for i in range(8)]), 0.4, 1.6), 0.26)
klang("funk", hall(zusammen((np.sin(2 * np.pi * 2525 * zeit(0.22)) * huelle(int(0.22 * R), 0.004, 0.02), 0, 0.5), (norm(band(rauschen(0.8), 700, 2600)) * huelle(int(0.8 * R), 0.02, 0.1), 0.24, 0.28), (np.sin(2 * np.pi * 2475 * zeit(0.22)) * huelle(int(0.22 * R), 0.004, 0.02), 1.06, 0.5)), 0.2, 0.7), 0.2)
klang("quietsch", hall(zusammen(*[(norm(np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(np.interp(np.linspace(0, 1, int(0.2 * R)), [0, 0.3, 1], [v, v * 1.5, v * 1.1])) / R))) * huelle(int(0.2 * R), 0.01, 0.06), 0.25 * i, 0.8) for i, v in enumerate((820, 980))]), 0.35, 1.1), 0.2)

# Trägerschiff: nur tiefe und mittlere Töne, nichts über etwa 2200 Hz und kein Dauerrauschen
_weich = lambda x, hoch=2200: norm(band(x, 60, hoch, flanke=2))
klang("deckhupe", _weich(hall(zusammen(*[(norm(sum(norm(obertoene(m, 0.26, 5, 1.3)[:int(0.26 * R)]) for m in (50, 57))) * huelle(int(0.26 * R), 0.02, 0.09), 0.42 * j, 0.8) for j in range(3)]), 0.25, 0.8), 1600), 0.42)
_n = int(2.0 * R)
_schub = norm(band(rauschen(2.0), 90, 700, flanke=2))[:_n] * np.interp(np.linspace(0, 1, _n), [0, 0.35, 0.5, 1], [0, 0.8, 1, 0])
klang("triebwerk", _weich(zusammen((_schub, 0, 0.6), (norm(gleiten(2.0, 150, 62, 1.4, "voll"))[:_n] * np.interp(np.linspace(0, 1, _n), [0, 0.35, 0.5, 1], [0, 0.8, 1, 0]), 0, 0.7)), 1300), 0.5)
klang("sonnengong", _weich(hall(zusammen(*[(metall(2.2, f, GLOCKE[:3], 1.8), 0.34 * i, 0.7) for i, f in enumerate((196, 247, 294))]), 0.4, 1.8), 1500), 0.42)
klang("sonnenglut", _weich(hall(sum(norm(obertoene(m, 2.4, 4, 1.6, vib=0.003)[:int(2.4 * R)]) for m in (43, 50, 55, 59)) * huelle(int(2.4 * R), 0.5, 1.3), 0.4, 1.6), 1200), 0.36)
klang("versengt", _weich(zusammen((abkling(norm(band(rauschen(0.16), 250, 1100, flanke=2)), 26), 0, 0.7), (bauch(0.16, 240, 130, 24), 0, 0.6)), 1200), 0.16)
_n = int(1.9 * R)
_aechz = norm(np.tanh(2 * np.sin(2 * np.pi * np.cumsum(np.interp(np.linspace(0, 1, _n), [0, 0.3, 0.6, 1], [92, 138, 104, 74]) * (1 + 0.05 * np.sin(np.linspace(0, 160, _n)))) / R))) * huelle(_n, 0.25, 0.7)
klang("rumpf", _weich(hall(zusammen((_aechz, 0, 0.7), (metall(1.6, 118, GLOCKE[:4], 2.4), 0.10, 0.8), (metall(1.4, 87, GLOCKE[:4], 2.4), 0.75, 0.7)), 0.35, 1.5), 1500), 0.55)

# Beepbob: Plasma, Laserklinge und Düsen. Alles tief und rund, kein Piepsen
def _summen(d, von, bis, zittert=0.0, rate=38):
    n = int(d * R); u = np.linspace(0, 1, n); f = np.interp(u, [0, .35, 1], [von, bis, von * .9]) * (1 + zittert * np.sin(2 * np.pi * rate * u * d))
    w = 2 * np.pi * np.cumsum(f) / R
    return norm(np.tanh(1.6 * (np.sin(w) + .55 * np.sin(2 * w + .4) + .3 * np.sin(3 * w) + .5 * np.sin(1.012 * w))))
for i, (v, b) in enumerate(((92, 168), (84, 190), (100, 150))):
    _n = int(.42 * R)
    klang(f"saebel{i}", _weich(hall(zusammen((_summen(.42, v, b, .02) * huelle(_n, .05, .2), 0, .9), (norm(band(rauschen(.42), 300, 1500, flanke=2))[:_n] * np.interp(np.linspace(0, 1, _n), [0, .3, .5, 1], [0, .7, 1, 0]) ** 2, 0, .35)), .18, .6), 1900), .52)
klang("plasma", _weich(hall(zusammen((norm(gleiten(.32, 620, 110, 6, "voll")), 0, .8), (bauch(.35, 170, 48, 11), 0, 1), (abkling(norm(band(rauschen(.25), 200, 1500, flanke=2)), 18), 0, .5)), .2, .7), 2100), .62)
klang("plasmatreffer", _weich(zusammen((abkling(norm(band(rauschen(.3), 180, 1600, flanke=2)), 15), 0, .8), (bauch(.3, 210, 60, 14), 0, .9), (norm(gleiten(.18, 380, 140, 9, "voll")), .02, .4)), 2000), .5)
_n = int(.95 * R)
klang("schub", _weich(zusammen((norm(band(rauschen(.95), 70, 620, flanke=2))[:_n] * np.interp(np.linspace(0, 1, _n), [0, .06, .35, 1], [0, 1, .6, 0]), 0, .9), (_summen(.95, 70, 104, .03, 27) * np.interp(np.linspace(0, 1, _n), [0, .08, .4, 1], [0, 1, .5, 0]), 0, .6)), 1100), .5)
_n = int(.86 * R)
klang("sonneladen", _weich(hall(zusammen(*[(norm(gleiten(.86, f, f * 2.2, 2.4, "voll"))[:_n] * np.interp(np.linspace(0, 1, _n), [0, .8, 1], [.08, 1, .7]), 0, l) for f, l in ((55, 1), (82.5, .7), (138, .35))]), .25, .8), 1500), .6)
klang("sonnenschuss", _weich(hall(saettige(zusammen((bauch(1.1, 150, 34, 4.2), 0, 1.2), (norm(gleiten(.6, 520, 70, 4, "voll")), 0, .8), (abkling(norm(band(rauschen(.9), 90, 1400, flanke=2)), 5), 0, .7)), 1.8), .3, 1.2), 1900), .85)
_n = int(.6 * R)
klang("strahl", _weich(zusammen((_summen(.6, 74, 78, .02, 23), 0, 1), (_summen(.6, 111, 117, .03, 31), 0, .5), (norm(band(rauschen(.6), 120, 700, flanke=2))[:_n], 0, .35)), 1100)[:_n] * np.sin(np.pi * np.linspace(0, 1, _n)) ** 2, .6)
klang("triebstampfer", _weich(hall(saettige(zusammen((bauch(1.0, 140, 34, 4.5), 0, 1.2), (metall(1.0, 131, GLOCKE[:4], 4), 0, .5), (abkling(norm(band(rauschen(.8), 80, 1200, flanke=2)), 5), .02, .8)), 1.7), .2, .9), 1800), .85)
klang("klingensturz", _weich(hall(zusammen((metall(.8, 196, GLOCKE[:4], 5), 0, .7), (bauch(.6, 160, 45, 7), 0, 1), (_summen(.5, 170, 96, .03) * huelle(int(.5 * R), .005, .35), .02, .5)), .2, .9), 2000), .7)

# Sojina: Stahl, der durch die Luft singt, Hufe und ein fernes Horn. Oben gedämpft, damit nichts sticht
for i in range(3):
    klang(f"stahl{i}", _weich(hall(zusammen((a("wisch", "whoosh-fast", i + 1, zack=False, hoehe=.88 + .06 * i), 0, 1), (metall(.35, 520 + 60 * i, GLOCKE[:3], 12), .05, .16)), .15, .5), 3800), .5)
# Königswache: dumpfer Absprung, der Lanzenstoß zischt vorbei, dahinter ein kurzer ferner Hornton
klang("wache", _weich(hall(zusammen((bauch(.3, 170, 62, 13), 0, .9), (a("wisch", "whoosh-fast-hard", 0, zack=False, hoehe=.72), .05, 1), (metall(.7, 294, GLOCKE[:4], 7), .10, .30), (lang(musik.HORN, 50, .5, .05, .3), 0, .40), (lang(musik.HORN, 57, .5, .05, .3), .03, .30)), .32, 1.1), 3000), .70)
klang("kronenschlag", _weich(hall(saettige(zusammen((bauch(.7, 150, 42, 6), 0, 1.1), (metall(.7, 330, GLOCKE[:4], 7), 0, .45), (a("sammlung", "^Metal-falling", 2, .5, 1.2), .05, .25)), 1.4), .2, .8), 3000), .78)
_ruf = [(lang(musik.HORN, n, d_, .04, .3), b, l) for n, b, d_, l in ((50, 0, .42, .8), (57, .30, 1.1, 1), (62, .30, 1.1, .6), (45, .30, 1.1, .6))]
klang("geisterruf", _weich(hall(zusammen(*_ruf), .45, 1.8), 2200), .72)
_huf = [(zusammen((bauch(.16, 190, 62, 24), 0, 1), (abkling(norm(band(rauschen(.10), 250, 1500, flanke=2)), 45), 0, .5)), s * .30 + v, l * (.55 + .45 * np.sin(np.pi * (s + .5) / 9))) for s in range(9) for v, l in ((0, .8), (.075, .6), (.145, 1))]
klang("geisterritt", _weich(hall(zusammen(*_huf, *[(lang(musik.HORN, n, 1.6, .05, .5), .15, .30) for n in (50, 57, 62)]), .35, 1.4), 2200), .8)

# Burgruine: Glocke, Hahn, Eule, Geister. Weich und nicht schrill, nichts läuft dauernd
def _hauch(d, f0, f1, an=.3, flanke=2): return norm(band(rauschen(d), f0, f1, flanke=flanke))[:int(d * R)] * huelle(int(d * R), an * d, .5 * d)
def _ton(d, bahn, ob=(1, .35, .12), zittern=0., rate=6.):
    n = int(d * R); u = np.linspace(0, 1, n); f = np.interp(u, [p[0] for p in bahn], [p[1] for p in bahn]) * (1 + zittern * np.sin(2 * np.pi * rate * u * d)); w = 2 * np.pi * np.cumsum(f) / R
    return norm(sum(l * np.sin((i + 1) * w) for i, l in enumerate(ob)))
klang("turmglocke", _weich(hall(zusammen((metall(2.6, 131, GLOCKE[:6], 1.5), 0, 1), (metall(2.2, 65.5, GLOCKE[:3], 1.7), 0, .6), (bauch(.25, 180, 80, 16), 0, .4)), .4, 1.9), 2400), .72)
klang("hahn", _weich(hall(zusammen(*[(_ton(d_, b_, (1, .7, .45, .25), .02, 22) * huelle(int(d_ * R), .03, .09), t_, l_) for t_, d_, b_, l_ in ((0, .16, [(0, 420), (1, 560)], .7), (.20, .16, [(0, 480), (1, 610)], .8), (.40, .24, [(0, 560), (1, 720)], .9), (.66, .85, [(0, 640), (.25, 790), (.7, 700), (1, 430)], 1))]), .4, 1.6), 2300), .55)
klang("eule", _weich(hall(zusammen(*[(_ton(d_, [(0, 330), (.3, 372), (1, 318)], (1, .12)) * huelle(int(d_ * R), .06, .16), t_, l_) for t_, d_, l_ in ((0, .40, .8), (.75, .16, .5), (.98, .16, .5), (1.20, .75, 1))]), .5, 2.0), 1500), .42)
klang("rabe", _weich(hall(zusammen(*[(norm(np.tanh(2.2 * _ton(.26, [(0, 350), (.4, 420), (1, 300)], (1, .8, .7, .5), .09, 44))) * huelle(int(.26 * R), .03, .1), t_, l_) for t_, l_ in ((0, 1), (.36, .8))]), .4, 1.5), 1900), .32)
klang("waldvogel", _weich(hall(zusammen(*[(_ton(.13, [(0, f_), (.5, f_ * 1.16), (1, f_ * .94)], (1, .06)) * huelle(int(.13 * R), .03, .06), t_, l_) for t_, f_, l_ in ((0, 1180, .8), (.17, 1420, 1), (.34, 1180, .7), (.62, 1590, .8), (.78, 1320, .9))]), .45, 1.6), 2600), .22)
klang("mauerwind", _weich(hall(zusammen((_hauch(2.4, 170, 420, .45), 0, .8), (_ton(2.4, [(0, 150), (.5, 188), (1, 140)], (1, .1), .01, 3) * huelle(int(2.4 * R), 1., 1.2), 0, .45)), .4, 1.8), 900), .30)
klang("nachtruf", _weich(hall(zusammen((_ton(1.7, [(0, 196), (.35, 262), (1, 175)], (1, .3, .1), .012, 5) * huelle(int(1.7 * R), .4, .9), 0, .9), (_hauch(1.8, 180, 700), 0, .5), *[(lang(musik.HORN, n_, 1.5, .2, .6), 0, .25) for n_ in (45, 52)]), .5, 2.1), 1500), .55)
klang("mauergeist", _weich(hall(zusammen(*[(metall(1.8, f_, GLOCKE[:3], 2.6), i_ * .12, .5) for i_, f_ in enumerate((147, 175, 220, 262, 294))], (_hauch(1.9, 150, 900, .5), 0, .5), (bauch(1.0, 95, 40, 4), 0, .8)), .45, 2.0), 2200), .62)
klang("zerfall", _weich(hall(zusammen(*[(abkling(norm(band(rauschen(.18), 180, 1300, flanke=2)), 26), .03 + i_ * .07 + .02 * (i_ % 3), .8 - i_ * .06) for i_ in range(11)], *[(metall(.9, f_, GLOCKE[:3], 5), .1 * i_, .3) for i_, f_ in enumerate((294, 262, 220, 175))]), .35, 1.4), 2300), .6)
klang("handdroht", _weich(hall(zusammen((_ton(1.3, [(0, 58), (1, 82)], (1, .6, .3), .04, 9) * huelle(int(1.3 * R), .5, .4), 0, 1), (_hauch(1.3, 90, 500, .6), 0, .6)), .3, 1.2), 900), .55)
klang("handgriff", _weich(hall(saettige(zusammen((bauch(.45, 170, 48, 9), 0, 1.1), (abkling(norm(band(rauschen(.35), 160, 1500, flanke=2)), 13), 0, .9), (_ton(.5, [(0, 130), (1, 86)], (1, .8, .5), .06, 26) * huelle(int(.5 * R), .02, .3), 0, .5)), 1.4), .2, .8), 1900), .7)
klang("besessen", _weich(hall(zusammen((_ton(.8, [(0, 330), (.3, 420), (1, 150)], (1, .4, .2), .05, 13) * huelle(int(.8 * R), .05, .4), 0, .9), (_hauch(.8, 200, 1100, .2), 0, .6)), .4, 1.4), 1700), .55)
klang("giftnebel", _weich(hall(zusammen((_hauch(2.0, 110, 600, .4), 0, .9), *[(bauch(.22, 150 + 30 * (i_ % 3), 260 + 40 * (i_ % 2), 14), .3 + i_ * .21, .5) for i_ in range(7)]), .3, 1.2), 1200), .5)
klang("tausch", _weich(hall(saettige(zusammen((metall(2.0, 98, GLOCKE[:5], 2.2), 0, 1), (bauch(.9, 130, 34, 4.5), 0, 1.1), (_ton(.7, [(0, 160), (1, 520)], (1, .3), 0) * huelle(int(.7 * R), .3, .3), 0, .35)), 1.4), .35, 1.7), 2200), .8)
klang("bluete", _weich(hall(zusammen(*[(metall(1.0, f_, GLOCKE[:3], 5), i_ * .045, .7) for i_, f_ in enumerate((392, 494, 587, 784))], (abkling(norm(band(rauschen(.3), 250, 2000, flanke=2)), 16), 0, .5)), .4, 1.5), 2800), .55)
# Feuerdrache und Riesenadler: tief und rau, der Adler nur aus der Ferne
_grollen = zusammen((_ton(1.7, [(0, 62), (.25, 118), (.6, 96), (1, 48)], (1, .9, .7, .5, .35), .10, 31) * huelle(int(1.7 * R), .12, .8), 0, 1), (_ton(1.6, [(0, 125), (.3, 236), (1, 88)], (1, .6, .4), .14, 47) * huelle(int(1.6 * R), .18, .8), .04, .5), (_hauch(1.7, 90, 900, .25), 0, .55), (bauch(1.1, 105, 36, 3.5), 0, .8))
klang("drache", _weich(hall(saettige(_grollen, 2.4), .4, 2.0), 1700), .80)
klang("schwinge", _weich(zusammen((_hauch(.62, 60, 420, .35), 0, 1), (bauch(.5, 88, 34, 7), .08, .8)), 700), .50)
klang("feuerstoss", _weich(hall(saettige(zusammen((_hauch(1.6, 70, 800, .12), 0, 1), (_hauch(1.5, 300, 1800, .2), .02, .35), (bauch(.9, 120, 38, 4), 0, .7)), 1.6), .25, 1.2), 1800), .62)
klang("adlerschrei", _weich(hall(_ton(.75, [(0, 640), (.15, 900), (1, 560)], (1, .5, .25), .03, 28) * huelle(int(.75 * R), .02, .4), .55, 2.2), 1500), .34)
klang("dornen", _weich(zusammen((abkling(norm(band(rauschen(.22), 300, 2400, flanke=2)), 22), 0, .9), (bauch(.25, 220, 80, 15), 0, .9)), 2600), .55)

# Siegerruf in E-Dur, mit der ganzen Band
s, teile = 0.4, []
for n, b, d in ((71, 0, 0.5), (76, 0.5, 0.25), (76, 0.75, 0.25), (80, 1, 1), (78, 2, 0.5), (80, 2.5, 0.5), (83, 3, 3.6)):
    for v, laut in ((0, 0.7), (-12, 0.6)):
        teile.append((lang(musik.TRP if d > 0.3 else musik.TRPKURZ, n + v, d * s, 0.012, 0.25), b * s, laut))
    teile.append((lang(musik.VLLANG, n, d * s, 0.02, 0.3), b * s, 0.35))
for g, b, d, toene in (("E2", 0, 1, (59, 64)), ("A2", 1, 1, (57, 61, 64)), ("B2", 2, 1, (59, 63, 66)), ("E2", 3, 3.6, (56, 59, 64, 68))):
    teile += [(kraftakkord(note(g), d * s, 5), b * s, 0.5), (norm(riese[0]), b * s, 0.7)] + [(lang(musik.HORN, n, d * s, 0.02, 0.3), b * s, 0.35) for n in toene]
teile += [(musik.KRACH[0], 0, 0.35), (musik.KRACH[1], 3 * s, 0.6)]
klang("sieg", hall(saettige(norm(zusammen(*teile)[:int(3.4 * R)]), 1.5), 0.2, 1.2), 0.88)

# Sojinas Runen: Quinte auf D wie ihr Horn, jede Stimme leicht verstimmt, damit es lebt statt zu pfeifen. Stücke, die ineinander übergehen
_n = int(1.6 * R); _t = np.arange(_n) / R
_runen = sum(l_ * np.sin(2 * np.pi * f_ * _t + p_) * (1 + .25 * np.sin(2 * np.pi * z_ * _t + p_)) for f_, l_, p_, z_ in
             ((146.8, .7, 0, 1.1), (220.0, .6, 1, 1.7), (293.7, 1, 2, 1.3), (295.1, .7, 3, .9), (440.0, .6, 4, 2.1), (441.7, .4, 5, 1.6), (587.3, .22, 1, 2.6), (880.0, .07, 2, 3.1)))
klang("runensummen", _weich(_runen, 1500)[:_n] * np.sin(np.pi * np.linspace(0, 1, _n)), .5)
# Fünfter Treffer: Die Klinge singt auf wie ein angestrichenes Glas
_n = int(1.5 * R); _t = np.arange(_n) / R
_glas = sum(l_ * np.sin(2 * np.pi * f_ * _t) for f_, l_ in ((587.3, 1), (589.2, .7), (880.0, .5), (882.4, .3), (1174.7, .16))) * np.interp(_t, [0, .12, .4, 1.5], [0, 1, .6, 0])
klang("klingensang", _weich(hall(zusammen((norm(_glas), 0, 1), (metall(1.0, 293.7, GLOCKE[:3], 5), 0, .35)), .4, 1.5), 2600), .5)

if __name__ == "__main__":
    teile, marken, ort = [], {}, 0.0
    for name, x in K.items():
        marken[name] = (ort, len(x) / R)
        luecke = np.zeros(int(0.06 * R))
        teile += [x, luecke]
        ort += (len(x) + len(luecke)) / R
    schreibe("effekte.mp3", mit_marke(np.concatenate(teile)[:, None]), 80000)
    ziel = os.path.join(os.path.dirname(__file__), "..", "src", "klang", "marken.ts")
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    with open(ziel, "w", encoding="utf8", newline="\n") as f:
        f.write("// Erzeugt von klang/effekte.py, nicht von Hand ändern. Beginn nach dem Knacks und Länge in Sekunden.\n")
        f.write(f"export const VORLAUF = {VORLAUF - 0.02:.3f};\nexport const MARKEN = {{\n")
        f.writelines(f"  {n}: [{a:.4f}, {d:.4f}],\n" for n, (a, d) in marken.items())
        f.write("} as const;\nexport type Klang = keyof typeof MARKEN;\n")
    print(len(K), "Klänge")
