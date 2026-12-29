"""Märchen- und Geisterwesen der Burgruine. Aufruf: python blender/burgwesen.py [bilder]

Tag: Einhorn, Wichtel, Fee, Rabe, ferner Drache, Schmetterling. Nacht: Weiße Frau, kopfloser Reiter, tanzende Elfen, Hexe auf dem Besen, Eule, Fledermaus,
Besessenheitsgeist. Der Troll ist am Tag ein moosiger Felsen, nachts gehen seine Augen auf. Der Hahn kündigt den Morgen an.
Blick nach +X, die Kamera steht bei -Y. Flügel sind eigene Teile, das Spiel schlägt mit ihnen (`fluegel` liegt in +Y-Richtung, Gelenk bei 0).
Vorbilder: Weiße Frau der Hohenzollern (Schleier, Schlüsselbund), Elfenreigen bei Sonnenuntergang, Leschi zwischen Tannen, Schleiereule, Kolkrabe.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(5)
WEISS, GRAU, SCHWARZ = farbe("#f1ece2"), farbe("#8b8c90"), farbe("#1d1b24")
HAUT, ROT, BART = farbe("#e0a27c"), farbe("#c8372d"), farbe("#e8e0d0")
GOLD, MOOS, FELS, FELS2 = farbe("#e0ac48"), farbe("#6d8a3c"), farbe("#77716a"), farbe("#56524f")
GEIST, GEIST2 = farbe("#cfeeff"), farbe("#86b8e8")
GLUT, GRUENLICHT = farbe("#ffb347"), farbe("#a8ff6a")
BRAUN, BRAUN2 = farbe("#6a4a30"), farbe("#b98f5c")


def ton(c, s=.08):
    k = 1 + R.uniform(-s, s)
    return tuple(min(1, x * k) for x in c)


def blattform(F, rand, dick, c, mat=MATT):
    """Flacher Körper aus einem Umriss (Punkte in der Ebene), Vorder- und Rückseite."""
    n = len(rand); v = Vector(dick)
    P = [Vector(p) for p in rand]; F.teil([p - v for p in P] + [p + v for p in P], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], c, mat)


def pferd(F, c, maehne, galopp=False, mat=MATT):
    """Pferdekörper, Schulterhöhe etwa 1,5."""
    F.schlauch([(-.85, 0, 1.22), (-.62, 0, 1.24), (-.1, 0, 1.16), (.4, 0, 1.18), (.68, 0, 1.25)], [.12, (.27, .33), (.27, .31), (.28, .35), (.17, .22)], c, 12, mat)
    F.schlauch([(.50, 0, 1.28), (.78, 0, 1.62), (.95, 0, 1.95), (1.02, 0, 2.10)], [(.17, .27), (.13, .20), (.10, .15), (.09, .11)], c, 10, mat)
    F.schlauch([(.93, 0, 2.12), (1.10, 0, 2.05), (1.33, 0, 1.86), (1.45, 0, 1.76)], [.11, (.11, .14), (.075, .09), (.07, .065)], c, 9, mat)
    for s in (-1, 1): F.schlauch([(.95, s * .07, 2.18), (.96, s * .08, 2.36)], [.045, .006], c, 5, mat)
    if galopp: b = (((.55, .75), (.98, .72), (1.20, .42)), ((.50, .75), (.82, .50), (.62, .28)), ((-.68, .78), (-1.02, .62), (-1.35, .30)), ((-.62, .78), (-.80, .50), (-1.10, .42)))
    else: b = (((.52, .75), (.53, .42), (.50, .05)), ((.58, .80), (.86, .62), (.72, .36)), ((-.68, .80), (-.80, .45), (-.74, .05)), ((-.58, .80), (-.66, .45), (-.58, .05)))
    for i, (o, k, h) in enumerate(b):
        y = -.14 if i % 2 else .14; F.schlauch([(o[0], y, 1.15), (o[0], y, o[1]), (k[0], y, k[1]), (h[0], y, h[1]), (h[0] + .06, y, h[1] - .07)], [(.12, .15), .10, .062, .05, .075], c, 7, mat)
    for i in range(9):
        t = i / 8; x, z = .50 + .48 * t, 1.55 + .66 * t; w = .30 if galopp else .12
        F.schlauch([(x, 0, z), (x - .15 - w, -.05, z - .02), (x - .22 - w * 2, -.08, z - (.10 if galopp else .30))], [.05, .045, .006], ton(maehne), 5, mat)
    e = (-1.75, 0, 1.25) if galopp else (-1.12, 0, .45)
    for q in (-.05, 0, .05): F.schlauch([(-.84, 0, 1.30), (-1.12, q, 1.32 if galopp else 1.10), (e[0], q * 2, e[2])], [.06, .09, .01], ton(maehne), 6, mat)


def einhorn():
    F = Form(); pferd(F, WEISS, farbe("#d9c4e8")); F.schlauch([(1.12, 0, 2.14), (1.34, 0, 2.62)], [.045, .004], GOLD, 7, GLANZ); F.kugel((1.14, -.10, 2.05), .022, SCHWARZ, 6, 4, GLANZ); return F


def reiter():
    """Kopfloser Reiter: Schwarzer Umriss, unter dem Arm trägt er einen leuchtenden Kürbis."""
    F = Form(); c = farbe("#20242f"); pferd(F, c, farbe("#2d3444"), True)
    F.schlauch([(-.05, 0, 1.35), (0, 0, 1.75), (.06, 0, 2.10), (.05, 0, 2.18)], [(.20, .18), (.17, .15), (.27, .18), (.10, .09)], c, 9)
    F.schlauch([(.02, 0, 2.12), (.03, 0, 2.30)], [(.17, .17), (.21, .20)], farbe("#343c50"), 9)
    blattform(F, [(-.05, .05, 2.2), (-.45, .05, 2.12), (-.95, .05, 2.20), (-1.55, .05, 1.95), (-1.25, .05, 1.80), (-1.35, .05, 1.55), (-.75, .05, 1.50), (-.2, .05, 1.35)], (0, .02, 0), farbe("#3a2030"))
    F.schlauch([(.12, -.24, 2.05), (.32, -.34, 1.78), (.50, -.30, 1.95)], [.08, .065, .05], c, 6); F.schlauch([(.05, -.2, 1.4), (.32, -.3, 1.15), (.24, -.3, .75), (.4, -.3, .7)], [.11, .09, .065, .04], c, 6)
    F.kugel((.62, -.32, 2.10), (.19, .18, .17), GLUT, 10, 6, LICHT); F.schlauch([(.62, -.32, 2.25), (.65, -.32, 2.34)], .025, MOOS, 5); return F


def weisse_frau():
    """Langes Kleid, Schleier, Schlüsselbund. Unten läuft sie in Nebel aus."""
    F = Form(); ringe, farb = [], []
    for i, (z, r) in enumerate(((0, .52), (.35, .40), (.8, .28), (1.15, .19), (1.35, .20), (1.5, .17), (1.6, .07))):
        ringe.append([(math.cos(6.2832 * j / 16) * r * (1 + .13 * math.cos(j * 6.2832 * 5 / 16) * (1 if i < 3 else 0)) - .12 * (1 - z / 1.6), math.sin(6.2832 * j / 16) * r * .75, z) for j in range(16)]); farb.append(misch(GEIST2, GEIST, z / 1.6))
    F.ringe(ringe, farb); F.kugel((.02, 0, 1.75), (.115, .12, .145), GEIST, 10, 7)
    F.schlauch([(.02, 0, 1.92), (-.10, 0, 1.80), (-.20, 0, 1.45), (-.38, 0, .95), (-.62, 0, .55)], [(.08, .10), (.10, .16), (.09, .22), (.06, .26), (.01, .22)], GEIST2, 9, quer=(1, 0, 0))
    F.schlauch([(.05, -.17, 1.46), (.30, -.24, 1.28), (.55, -.22, 1.40)], [.06, .05, .03], GEIST, 7); F.schlauch([(.30, -.24, 1.28), (.34, -.24, .98)], [.07, .01], GEIST2, 6)
    F.schlauch([(.56 + math.cos(i * .7) * .07, -.22, 1.32 + math.sin(i * .7) * .07) for i in range(10)], .012, GOLD, 4, LICHT)
    for q in (-.04, .03): F.kasten((.56 + q, -.22, 1.17), (.022, .02, .18), GOLD, 0, LICHT)
    return F


def elfe():
    """Tänzerin im Nebelreigen, mit erhobenen Armen und wehendem Kleid."""
    F = Form(); F.schlauch([(-.30, 0, .02), (-.12, 0, .35), (0, 0, .75), (.02, 0, .95), (.02, 0, 1.18), (.03, 0, 1.27)], [(.34, .26), (.25, .20), (.12, .11), (.095, .08), (.12, .08), .035], [GEIST2, GEIST2, GEIST, GEIST, GEIST, GEIST], 10, quer=(1, 0, 0))
    F.kugel((.04, 0, 1.38), (.085, .085, .11), GEIST, 8, 6)
    for s in (-1, 1): F.schlauch([(.02 + s * .11, 0, 1.18), (s * .32, -.05, 1.32), (s * .58, -.04, 1.50)], [.035, .028, .012], GEIST, 6)
    F.schlauch([(0, .02, 1.47), (-.16, .02, 1.36), (-.38, .02, 1.12), (-.56, .02, 1.05)], [.07, .06, .04, .006], farbe("#ffe6a8"), 6); return F


def wichtel():
    F = Form()
    F.schlauch([(0, 0, .06), (0, 0, .22), (0, 0, .44), (0, 0, .52)], [(.16, .14), (.19, .17), (.13, .12), .07], farbe("#3f6a8a"), 10); F.schlauch([(0, 0, .20), (0, 0, .25)], (.195, .175), BRAUN, 10); F.kasten((.17, -.05, .225), (.05, .08, .07), GOLD, .01, GLANZ)
    F.kugel((.02, 0, .60), (.13, .13, .12), HAUT, 10, 7); F.kugel((.15, 0, .59), .045, farbe("#d97f64"), 7, 5)
    F.schlauch([(.10, 0, .56), (.13, 0, .44), (.12, 0, .30), (.09, 0, .18)], [(.12, .06), (.13, .08), (.08, .05), (.01, .01)], BART, 8, quer=(0, 1, 0))
    F.schlauch([(0, 0, .65), (-.01, 0, .78), (-.06, 0, .95), (-.17, 0, 1.06), (-.26, 0, 1.02)], [.155, .12, .07, .035, .006], ROT, 10)
    for s in (-1, 1): F.kugel((.05, s * .09, .05), (.12, .07, .06), BRAUN, 8, 5); F.kugel((.125, s * .045, .64), .016, SCHWARZ, 5, 4, GLANZ)
    F.schlauch([(.04, -.14, .42), (.14, -.20, .32), (.27, -.18, .36)], [.05, .045, .04], farbe("#3f6a8a"), 7); F.kugel((.29, -.18, .37), .042, HAUT, 6, 5)
    F.schlauch([(.30, -.18, .20), (.30, -.18, .52)], .012, BRAUN, 5); F.schlauch([(.30, -.18, .50), (.30, -.18, .36)], [.05, .05], GLUT, 7, LICHT); F.schlauch([(.30, -.18, .56), (.30, -.18, .50)], [.012, .065], SCHWARZ, 7); return F


def fee():
    F = Form(); F.schlauch([(-.04, 0, .02), (0, 0, .12), (0, 0, .20), (0, 0, .28)], [(.09, .08), (.05, .045), .03, .012], farbe("#ffd0e8"), 8, LICHT); F.kugel((.005, 0, .315), .04, farbe("#ffe8d0"), 7, 5, LICHT); F.kugel((-.015, 0, .335), (.045, .045, .035), GOLD, 7, 5, LICHT)
    for s in (-1, 1): F.schlauch([(0, s * .02, .24), (.07, s * .05, .20)], [.012, .006], farbe("#ffe8d0"), 5, LICHT); F.schlauch([(-.03, s * .02, .04), (-.09, s * .025, -.08)], [.015, .006], farbe("#ffe8d0"), 5, LICHT)
    return F


def fluegel(p, c, dick=.006, mat=MATT):
    """Ein Flügel nach +Y, Umriss als (x, y)."""
    F = Form(); blattform(F, [(x, y, .02 * math.sin(y * 4)) for x, y in p], (0, 0, dick), c, mat); return F


def rabe():
    F = Form(); c = farbe("#23232e"); F.schlauch([(-.34, 0, 0), (-.16, 0, .0), (.02, 0, .01), (.17, 0, .05), (.25, 0, .06)], [(.07, .012), (.05, .04), .075, .055, .045], c, 8, GLANZ, quer=(0, 1, 0)); F.schlauch([(.26, 0, .06), (.38, 0, .03)], [.028, .004], GRAU, 6); return F


def fledermaus():
    F = Form(); c = farbe("#3a2a3c"); F.kugel((0, 0, 0), (.11, .06, .065), c, 8, 6); F.kugel((.11, 0, .03), .055, c, 7, 5)
    for s in (-1, 1): F.schlauch([(.10, s * .035, .06), (.09, s * .055, .17)], [.03, .004], c, 5); F.kugel((.155, s * .022, .045), .01, GLUT, 5, 4, LICHT)
    return F


def eule():
    F = Form(); F.schlauch([(-.05, 0, -.02), (0, 0, .10), (0, 0, .28), (0, 0, .42)], [(.05, .06), (.12, .13), (.14, .15), (.11, .12)], [BRAUN2, BRAUN2, WEISS, WEISS], 10); F.kugel((.02, 0, .50), (.13, .15, .125), BRAUN2, 10, 7)
    for s in (-1, 1):
        F.kugel((.10, s * .062, .51), (.05, .072, .082), WEISS, 9, 6); F.kugel((.146, s * .055, .52), .026, SCHWARZ, 7, 5, GLANZ)
        F.schlauch([(-.01, s * .13, .38), (-.03, s * .15, .20), (-.10, s * .09, -.02)], [(.07, .03), (.09, .035), (.02, .01)], farbe("#8f6c42"), 7, quer=(1, 0, 0)); F.schlauch([(.06, s * .05, .0), (.10, s * .05, -.03)], [.025, .015], GOLD, 5)
    F.schlauch([(.14, 0, .49), (.18, 0, .43)], [.022, .004], GOLD, 5); return F


def hexe():
    F = Form(); c = farbe("#2a2136")
    F.schlauch([(-.95, 0, .0), (.95, 0, .10)], .028, BRAUN, 6); F.schlauch([(-.80, 0, .0), (-1.0, 0, -.01), (-1.45, 0, -.05)], [.05, .12, .16], BRAUN2, 9)
    F.schlauch([(-.28, 0, .02), (-.10, 0, .16), (.02, 0, .45), (.12, 0, .68), (.14, 0, .74)], [(.20, .17), (.19, .17), (.13, .12), (.13, .11), .05], c, 9); F.schlauch([(-.05, -.08, .12), (.32, -.10, .06), (.20, -.10, -.28), (.32, -.10, -.32)], [.10, .08, .05, .03], c, 7)
    F.schlauch([(.12, -.08, .64), (.32, -.10, .36), (.52, -.03, .10)], [.055, .045, .03], c, 6); F.kugel((.20, 0, .83), (.10, .09, .11), farbe("#a9b98a"), 9, 6); F.schlauch([(.28, 0, .84), (.37, 0, .79), (.38, 0, .75)], [.03, .018, .005], farbe("#a9b98a"), 5)
    F.schlauch([(.17, 0, .90), (.16, 0, .92)], (.24, .24), c, 12); F.schlauch([(.16, 0, .91), (.10, 0, 1.12), (.0, 0, 1.28), (-.14, 0, 1.33)], [.13, .08, .04, .005], c, 9)
    blattform(F, [(.08, .06, .70), (-.35, .06, .62), (-.90, .06, .72), (-1.15, .06, .50), (-.85, .06, .38), (-.95, .06, .18), (-.35, .06, .10)], (0, .015, 0), farbe("#3d2a4d")); return F


def drache():
    """Ferner Drache, der tagsüber ums Schloss kreist. Flügel extra."""
    F = Form(); c, b = farbe("#5b7d52"), farbe("#c9a45e")
    F.schlauch([(-2.9, 0, .25), (-2.2, 0, .02), (-1.4, 0, .06), (-.6, 0, 0), (.1, 0, 0), (.6, 0, .16), (1.05, 0, .50), (1.45, 0, .62)], [.01, .07, .14, .27, .30, .20, .13, .12], c, 9); F.schlauch([(-.7, 0, -.14), (0, 0, -.20), (.55, 0, .02)], [.12, .19, .10], b, 7)
    F.schlauch([(1.38, 0, .66), (1.62, 0, .64), (1.95, 0, .55)], [.15, .14, .06], c, 8); F.schlauch([(1.5, 0, .55), (1.85, 0, .44)], [.09, .04], b, 6)
    for s in (-1, 1): F.schlauch([(1.42, s * .08, .75), (1.15, s * .15, .98)], [.04, .005], b, 5); F.schlauch([(-.35, s * .18, -.1), (-.75, s * .24, -.35), (-1.0, s * .22, -.30)], [.11, .07, .03], c, 6)
    for i in range(9): x = -1.8 + i * .32; F.schlauch([(x, 0, .10 + (.18 if -.9 < x < .4 else 0)), (x - .08, 0, .34 + (.12 if -.9 < x < .4 else 0))], [.05, .004], b, 4)
    blattform(F, [(-2.8, 0, .24), (-3.05, 0, .52), (-3.35, 0, .32), (-3.05, 0, .10)], (0, .02, 0), b); return F


def troll():
    """Schlafender Troll: Am Tag hält man ihn für einen bemoosten Felsen. Schaut zur Kamera (-Y)."""
    F = Form()
    def rau(s): return lambda d, q: q * (1 + s * math.sin(d.x * 7 + d.z * 5) * math.cos(d.y * 6 - d.z * 4))
    def fels(m, r, a=16, b=11, s=.06):
        n0 = len(F.c); F.kugel(m, r, FELS, a, b, verform=rau(s))
        for i in range(n0, len(F.c)): F.c[i] = ton(misch(FELS2, FELS, min(1, max(0, F.p[i].z / 2))), .12) if F.p[i].z < m[2] + r[2] * .55 else ton(misch(FELS, MOOS, .85), .15)
    fels((0, .3, .8), (1.5, 1.0, 1.15), 20, 13, .05); fels((0, -.55, 1.55), (.72, .62, .62)); fels((-1.25, -.35, .75), (.45, .5, .85)); fels((1.25, -.35, .75), (.45, .5, .85)); fels((-.75, -.95, .28), (.55, .5, .36)); fels((.75, -.95, .28), (.55, .5, .36))
    F.kugel((0, -1.22, 1.45), (.19, .26, .22), ton(FELS), 10, 7); F.schlauch([(-.55, -1.02, 1.80), (0, -1.18, 1.76), (.55, -1.02, 1.80)], [.08, .13, .08], misch(FELS2, MOOS, .5), 7); F.schlauch([(-.38, -1.06, 1.14), (0, -1.15, 1.10), (.38, -1.06, 1.16)], [.02, .055, .02], SCHWARZ, 6)
    for s in (-1, 1): F.schlauch([(s * .22, -1.13, 1.12), (s * .23, -1.18, 1.27)], [.045, .006], BART, 5); F.schlauch([(s * .64, -.55, 1.62), (s * 1.02, -.55, 1.85)], [.16, .02], ton(FELS), 7)
    for i in range(26): x = R.uniform(-.55, .55); F.schlauch([(x, -.45 - R.random() * .4, 2.05), (x * 1.3, -.85, 1.95 - R.random() * .15)], [.05, .008], ton(MOOS, .2), 4)
    for x, z, g in ((-.9, 1.72, .20), (-.62, 1.86, .13), (.95, 1.70, .16)): pilz(F, (x, .2, z), g)
    return F


def pilz(F, o, g):
    x, y, z = o; F.schlauch([(x, y, z - g * .2), (x, y, z + g)], [g * .24, g * .18], BART, 7); F.schlauch([(x, y, z + g * .78), (x, y, z + g * .85), (x, y, z + g * 1.15), (x, y, z + g * 1.36)], [g * .2, g * .85, g * .66, g * .05], ROT, 10)
    for i in range(6): w = i * 1.05; F.kugel((x + math.cos(w) * g * .58, y + math.sin(w) * g * .58, z + g * 1.13), g * .10, WEISS, 5, 4)


def trollaugen():
    F = Form()
    for s in (-1, 1): F.kugel((s * .27, -1.10, 1.62), (.095, .05, .075), GLUT, 9, 6, LICHT)
    return F


def pilzring():
    F = Form()
    for i in range(9): w = i * .698; pilz(F, (math.cos(w) * 1.15 + R.uniform(-.06, .06), math.sin(w) * .62, 0), R.uniform(.11, .24))
    return F


def gruener_mann():
    """Blattgesicht aus Stein, wie es an alten Kirchen sitzt."""
    F = Form(); c = farbe("#a39a86"); F.kasten((0, .1, 0), (1.05, .2, 1.25), ton(c), .05); F.kugel((0, 0, 0), (.34, .17, .42), c, 12, 8)
    for i in range(15):
        w = i * .4189; a = Vector((math.cos(w), 0, math.sin(w))); q = Vector((-a.z, 0, a.x)); m = Vector((0, -.05, 0)); l = R.uniform(.48, .58)
        blattform(F, [m + a * .25 - q * .06, m + a * .36 - q * .11, m + a * l + Vector((0, -.06, 0)), m + a * .36 + q * .11, m + a * .25 + q * .06], (0, .025, 0), ton(misch(c, MOOS, R.random() * .4)))
    for s in (-1, 1): F.kugel((s * .13, -.155, .08), (.055, .03, .035), FELS2, 7, 5); F.schlauch([(s * .04, -.20, .13), (s * .14, -.20, .17), (s * .25, -.13, .24)], [.035, .035, .01], c, 6)
    F.schlauch([(0, -.17, .12), (0, -.23, -.04), (0, -.17, -.07)], [.03, .055, .03], c, 6); F.schlauch([(-.14, -.15, -.17), (0, -.18, -.20), (.14, -.15, -.17)], [.012, .03, .012], FELS2, 6); return F


def hahn():
    F = Form(); F.schlauch([(-.24, 0, .34), (-.05, 0, .28), (.12, 0, .36), (.18, 0, .52), (.19, 0, .62)], [.06, .14, .13, .075, .055], farbe("#b5562a"), 9); F.kugel((.21, 0, .66), .065, farbe("#d98a35"), 8, 6); F.schlauch([(.26, 0, .66), (.36, 0, .67)], [.028, .004], GOLD, 5)
    for i in range(3): F.kugel((.16 + i * .045, 0, .74 + (.015 if i == 1 else 0)), (.028, .014, .04), ROT, 6, 4)
    F.kugel((.255, 0, .585), (.022, .015, .035), ROT, 6, 4)
    for i in range(6): w = .5 + i * .24; F.schlauch([(-.20, 0, .36), (-.20 - .26 * math.cos(w), (i - 3) * .02, .38 + .34 * math.sin(w)), (-.24 - .46 * math.cos(w), (i - 3) * .03, .30 + .30 * math.sin(w))], [.035, .035, .005], farbe("#1f4a46") if i % 2 else farbe("#2f3a6a"), 5, GLANZ)
    for s in (-1, 1): F.schlauch([(.02, s * .05, .20), (.02, s * .05, .0), (.10, s * .05, .0)], [.018, .014, .006], GOLD, 5)
    return F


def geist():
    """Besessenheit: kleiner Schreckgeist mit Kapuze und zerfetztem Saum."""
    F = Form(); ringe = []
    for i, (x, z, r) in enumerate(((-.75, -.10, .015), (-.55, -.12, .09), (-.30, -.06, .17), (-.05, 0, .24), (.13, .05, .25), (.26, .07, .16), (.31, .07, .03))): ringe.append([(x, math.cos(6.2832 * j / 12) * r, z + math.sin(6.2832 * j / 12) * r * (1 + .15 * math.sin(i * 2 + j))) for j in range(12)])
    F.ringe(ringe, [misch(GEIST2, GEIST, i / 6) for i in range(7)])
    for s in (-1, 1): F.kugel((.24, s * .09 - .04, .13), (.035, .045, .06), SCHWARZ, 7, 5); F.schlauch([(.08, s * .2, -.05), (.28, s * .24, -.10), (.44, s * .20, -.02)], [.055, .04, .008], GEIST, 6)
    F.kugel((.29, -.04, -.02), (.03, .05, .065), SCHWARZ, 7, 5); return F


FEDER = [(.10, 0), (.13, .25), (.06, .55), (-.05, .78), (-.09, .62), (-.15, .66), (-.16, .48), (-.22, .46), (-.18, .20), (-.12, 0)]
HAUTFLUEGEL = [(.06, 0), (.10, .22), (.16, .30), (.05, .62), (-.05, .48), (-.13, .50), (-.10, .32), (-.18, .24), (-.10, .10), (-.08, 0)]
FALTER = [(.02, 0), (.10, .06), (.13, .15), (.05, .17), (.0, .10), (-.05, .14), (-.10, .10), (-.06, .02), (-.02, 0)]
TEILE = (("einhorn", einhorn), ("reiter", reiter), ("weisse_frau", weisse_frau), ("elfe", elfe), ("wichtel", wichtel), ("fee", fee), ("rabe", rabe), ("fledermaus", fledermaus), ("eule", eule), ("hexe", hexe), ("drache", drache), ("troll", troll), ("trollaugen", trollaugen),
         ("pilzring", pilzring), ("gruener_mann", gruener_mann), ("hahn", hahn), ("geist", geist),
         ("fl_rabe", lambda: fluegel(FEDER, farbe("#2b2b3a"))), ("fl_fledermaus", lambda: fluegel(HAUTFLUEGEL, farbe("#4d3550"))), ("fl_drache", lambda: fluegel([(x * 5, y * 4.6) for x, y in HAUTFLUEGEL], farbe("#8f5d3e"), .03)),
         ("fl_falter", lambda: fluegel(FALTER, farbe("#ffa338"), .003)), ("fl_fee", lambda: fluegel([(x * 1.3, y * 1.4) for x, y in FALTER], farbe("#bfe8ff"), .003, LICHT)))
if __name__ == "__main__":
    leeren(); bilder = "bilder" in sys.argv; k = 0
    for n, f in TEILE:
        o = f().netz(n, kante=48, schatten=.3, strahlen=20)
        if bilder:
            g = 3.2 if n.startswith("fl_") and n != "fl_drache" else {"fee": 5, "rabe": 3, "fledermaus": 5, "eule": 3, "hahn": 2.4, "wichtel": 2, "gruener_mann": 1.6, "geist": 2.4, "drache": .65, "elfe": 1.3}.get(n, 1)
            o.scale = (g, g, g)
            if n.startswith("fl_"): o.rotation_euler = (math.radians(80), 0, 0)
            o.location = ((k % 6) * 3.6, 0, -(k // 6) * 3.4)
            if n == "trollaugen": o.location = ((11 % 6) * 3.6, 0, -(11 // 6) * 3.4); continue
            k += 1
    if not bilder: ausgeben("burgwesen")
    else: studio(1800, 1250, 24); kamera((9, -30, -3.0), (9, 0, -4.0), 42); bild("wesen")
