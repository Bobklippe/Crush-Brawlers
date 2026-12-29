"""Märchen- und Geisterwesen der Burgruine. Aufruf: python blender/burgwesen.py [bilder]

Tag: Einhorn, Wichtel, Fee, Rabe, Schmetterling. Nacht: Weiße Frau, kopfloser Reiter, tanzende Elfen, Hexe auf dem Besen, Eule, Fledermaus,
Besessenheitsgeist. Der Troll ist am Tag ein moosiger Felsen, nachts gehen seine Augen auf. Der Hahn kündigt den Morgen an.
Blick nach +X, die Kamera steht bei -Y. Flügel sind eigene Teile, das Spiel schlägt mit ihnen (`fluegel` liegt in +Y-Richtung, Gelenk bei 0).
Organische Körper entstehen mit `guss`: Alle Teile verschmelzen zu einer glatten Haut, darüber liegen einzelne Federn, Strähnen und Stoffbahnen.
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


def am_kopf(s, o, y=0.):
    """Stelle am Pferdekopf: `s` vom Genick zur Schnauze (Länge 0,70), `o` von der Mitte nach oben zur Stirn, `y` zur Seite."""
    return (.95 + .74 * s + .67 * o, y, 2.00 - .67 * s + .74 * o)


def pferd(F, c, maehne, galopp=False, mat=MATT, dunkel=None, dreiecke=3600):
    """Pferd, Schulterhöhe etwa 1,5. Rumpf, Hals, Kopf und Beine werden zu einer Haut gegossen, Gelenke sind dicker als die Röhrbeine."""
    ab = len(F.p); d = dunkel or misch(c, GRAU, .35)
    F.wurst([(-.92, 0, 1.30), (-.72, 0, 1.30), (-.32, 0, 1.23), (.08, 0, 1.13), (.42, 0, 1.17), (.72, 0, 1.24)], [(.12, .14), (.27, .28), (.275, .27), (.32, .31), (.29, .29), (.18, .20)], c, 18, 4, mat)
    F.kugel((.58, 0, 1.06), (.17, .20, .17), c, 14, 9, mat)
    F.kugel((-.66, 0, 1.30), (.30, .285, .27), c, 16, 10, mat); F.kugel((.34, 0, 1.37), (.30, .13, .19), c, 14, 9, mat)
    for s in (-1, 1): F.kugel((-.58, s * .13, 1.08), (.24, .15, .31), c, 14, 9, mat); F.kugel((.46, s * .13, 1.10), (.19, .14, .28), c, 14, 9, mat)
    # Hals: so lang wie der Kopf, unten breit aus der Brust, oben gewölbt. Kopf: Keil mit tiefer, runder Backe und kurzer, kräftiger Schnauze
    F.wurst([(.38, 0, 1.22), (.60, 0, 1.46), (.77, 0, 1.69), (.89, 0, 1.87), (.98, 0, 1.96)], [(.22, .42), (.175, .345), (.14, .265), (.115, .20), (.10, .15)], c, 18, 4, mat, quer=(0, 1, 0))
    F.wurst([am_kopf(s, o) for s, o in ((0, 0), (.12, -.02), (.24, -.03), (.38, -.018), (.52, -.006), (.63, -.008), (.70, -.014))], [(.10, .13), (.125, .172), (.118, .175), (.088, .132), (.072, .100), (.077, .097), (.05, .058)], [c, c, c, c, c, d, d], 18, 4, mat, quer=(0, 1, 0))
    for s in (-1, 1): F.kugel(am_kopf(.17, -.075, s * .045), (.145, .085, .145), c, 14, 9, mat); F.kugel(am_kopf(.635, .012, s * .045), (.042, .034, .042), d, 10, 7, mat)
    F.kugel(am_kopf(.655, -.062), (.040, .045, .032), d, 10, 7, mat)
    for s in (-1, 1): F.wurst([am_kopf(.02, .10, s * .062), am_kopf(-.005, .19, s * .082), am_kopf(.0, .245, s * .080), am_kopf(.03, .315, s * .068)], [(.034, .034), (.046, .028), (.034, .022), .006], c, 9, 3, mat); F.kugel(am_kopf(.20, .085, s * .098), (.055, .03, .042), c, 9, 6, mat)
    if galopp: B = (((.55, .86), (1.00, .84), (1.28, .58), (1.42, .50)), ((.44, .82), (.86, .66), (.70, .36), (.56, .30)), ((-.62, .92), (-1.02, .74), (-1.38, .44), (-1.52, .36)), ((-.46, .92), (-.74, .60), (-1.10, .36), (-1.24, .28)))
    else: B = (((.47, .92), (.49, .54), (.475, .20), (.52, .10)), ((.52, .94), (.82, .74), (.74, .42), (.68, .33)), ((-.50, .92), (-.84, .60), (-.78, .20), (-.73, .10)), ((-.38, .92), (-.66, .58), (-.56, .20), (-.51, .10)))
    hufe = []
    for i, (o, k, f, h) in enumerate(B):
        y = -.15 if i % 2 else .15; hinten = i > 1; o, k, f, h = (Vector((q[0], y, q[1])) for q in (o, k, f, h))
        F.wurst([(o.x - .02, y * .8, 1.16), o, o.lerp(k, .55), k, k.lerp(f, .35), k.lerp(f, .8), f, h], [(.13, .17), (.115, .15) if hinten else (.095, .115), (.07, .085), (.058, .07), (.040, .048), (.040, .046), (.052, .058), (.050, .054)], [c, c, c, c, c, c, d, d], 12, 3, mat); hufe.append((f, h, y))
    F.guss(ab, .022, 5, dreiecke)
    for f, h, y in hufe: frei = galopp or f.z > .25; r = (h - f).normalized() if frei else Vector((0, 0, -1)); F.wurst([h - r * .01, h + r * .05 + Vector((.012, 0, 0)), h + r * .105 + Vector((.02 if frei else .012, 0, 0))], [.055, .068, .080], farbe("#3a3230") if mat == MATT else c, 12, 2, GLANZ)
    # Fesselbehang, Mähne und Schweif aus flachen, geschwungenen Strähnen
    for f, h, y in hufe:
        for q in (-.6, 0, .6): F.wurst([f + Vector((-.035, q * .05, .06)), f + Vector((-.085, q * .08, -.02)), h + Vector((-.11, q * .10, .0))], [(.012, .022), (.02, .034), .003], ton(maehne, .05), 5, 3, mat)
    kamm_ = catmull([(.30, 0, 1.60), (.50, 0, 1.80), (.67, 0, 1.955), (.82, 0, 2.06), (.97, 0, 2.115)], 6)
    F.wurst([(x + .012, 0, z - .012) for x, _, z in kamm_[::3]], [.045] + [.072] * 7 + [.05], maehne, 9, 3, mat)
    for i, (x, _, z) in enumerate(kamm_):
        t = i / (len(kamm_) - 1); w = .34 if galopp else .05
        for s in ((-1, 1) if i % 3 == 0 else (-1,)):
            l = .56 - .20 * abs(t - .4) + R.uniform(-.07, .07); v = R.uniform(-.03, .03)
            F.wurst([(x + .03, 0, z - .05), (x - .05 - w * .3, s * .055, z + .015), (x - .10 - w + v, s * (.15 - .05 * t), z - l * (.18 if galopp else .42)), (x - .06 - w * 1.9 + v, s * .165, z - l * (.20 if galopp else .75)), (x - .13 - w * 2.6 + v, s * .15, z - l * (.42 if galopp else 1.0))],
                    [(.03, .05), (.036, .07), (.03, .072), (.022, .05), .003], ton(misch(maehne, c, .25 * R.random()), .07), 5, 2, mat, quer=(0, 1, 0))
    for q in (-.045, 0, .045): F.wurst([am_kopf(.0, .12, q), am_kopf(.07, .185, q * 1.5), am_kopf(.17, .175, q * 1.9 - .01), am_kopf(.30 - abs(q), .140, q * 1.5)], [(.022, .03), (.030, .022), (.024, .014), .003], ton(maehne, .06), 6, 3, mat)
    for i in range(11):
        q = (i - 5) / 5; l = R.uniform(-.08, .08)
        if galopp: b = [(-.88, q * .03, 1.40), (-1.10, q * .07, 1.50), (-1.45, q * .13, 1.44 + q * .06), (-1.85 + l, q * .17, 1.30 + l), (-2.15 + l, q * .12, 1.36 + l)]
        else: b = [(-.88, q * .03, 1.42), (-1.06, q * .06, 1.42), (-1.17 - abs(q) * .03, q * .11, 1.08), (-1.13 + l * .5, q * .13, .66), (-1.24 + l, q * .10, .30 + abs(l))]
        F.wurst(b, [(.03, .035), (.04, .055), (.045, .065), (.035, .05), .003], ton(misch(maehne, c, .25 * R.random()), .07), 5, 3, mat)


def einhorn():
    F = Form(); pferd(F, WEISS, farbe("#d9b8ea"), dunkel=farbe("#d8b9b4"))
    # Gedrehtes Horn: Rillen laufen als Wendel nach oben
    a, b, n = Vector(am_kopf(.115, .135)), Vector(am_kopf(.36, .76)), 26; t = (b - a).normalized(); q = Vector((0, 1, 0)); u = t.cross(q); ringe, farb = [], []
    for i in range(n + 1):
        k = i / n; r = .046 * (1 - k) + .003
        for_ = [(1 + .20 * math.cos(2 * w - i * .85), w) for w in (6.2832 * j / 12 for j in range(12))]
        ringe.append([a.lerp(b, k) + (q * math.cos(w) + u * math.sin(w)) * r * g for g, w in for_]); farb += [misch(farbe("#a8741f"), farbe("#ffe19a"), (g - .8) / .4) for g, _ in for_]
    F.ringe(ringe, farb, GLANZ)
    # Großes, sanftes Auge mit Lid und Wimpern, Nüster und Maulspalt
    for s in (-1, 1):
        F.kugel(am_kopf(.205, .062, s * .104), (.040, .020, .036), farbe("#3a2458"), 12, 8, GLANZ); F.kugel(am_kopf(.200, .080, s * .120), .010, WEISS, 6, 5, LICHT)
        F.wurst([am_kopf(.155, .062, s * .118), am_kopf(.195, .104, s * .128), am_kopf(.255, .070, s * .112)], [.004, .012, .004], farbe("#6b5568"), 6, 3)
        F.kugel(am_kopf(.645, .022, s * .066), (.020, .010, .015), farbe("#7a555c"), 8, 6)
        F.wurst([am_kopf(.690, -.048, s * .030), am_kopf(.640, -.052, s * .066), am_kopf(.570, -.040, s * .070)], [.003, .006, .002], farbe("#9a767a"), 5, 3)
    return F


def reiter():
    """Kopfloser Reiter: Schwarzer Umriss, unter dem Arm trägt er einen leuchtenden Kürbis."""
    F = Form(); c = farbe("#20242f"); pferd(F, c, farbe("#2d3444"), True, dreiecke=2600); ab = len(F.p)
    F.wurst([(-.05, 0, 1.40), (0, 0, 1.75), (.06, 0, 2.08), (.05, 0, 2.22)], [(.19, .17), (.16, .14), (.25, .17), (.10, .09)], c, 14)
    for s in (-1, 1): F.wurst([(.05, s * .15, 1.48), (.34, s * .30, 1.22), (.26, s * .31, .84), (.26, s * .31, .72), (.42, s * .31, .69)], [.12, .10, .07, .06, .045], c, 10)
    F.wurst([(.09, -.22, 2.06), (.24, -.36, 1.82), (.48, -.32, 1.93)], [.085, .07, .05], c, 10); F.wurst([(.09, .22, 2.06), (.30, .28, 1.80), (.55, .14, 1.78)], [.085, .07, .05], c, 10); F.guss(ab, .028, 5, 1300)
    F.wurst([(.02, 0, 2.14), (.02, 0, 2.24), (.03, 0, 2.38)], [(.13, .13), (.17, .16), (.23, .21)], farbe("#343c50"), 16)
    F.tuch(lambda u, v: (-.02 - u * 1.65 + .10 * math.sin(v * 9) * u, .10 - .35 * (v - .5) * (1 - u) + .10 * math.sin(u * 7 + v * 3) * u, 2.22 - v * (.85 - .12 * u) + .14 * math.sin(u * 5.5) - .10 * u + .06 * u * math.sin(v * 17)), lambda u, v: misch(farbe("#5a2436"), farbe("#241626"), .5 + .5 * math.sin(v * 14 + u * 3)), 14, 10, .015)
    kerbe = lambda d, q: q * (1 - .10 * abs(math.cos(4 * math.atan2(d.y, d.x))) ** 6); F.kugel((.62, -.34, 2.08), (.21, .20, .17), GLUT, 24, 10, LICHT, verform=kerbe); F.wurst([(.62, -.34, 2.22), (.63, -.34, 2.29), (.68, -.34, 2.33)], [.035, .024, .02], MOOS, 7); return F


def weisse_frau():
    """Langes Kleid mit Falten, Schleier, Schlüsselbund. Unten läuft sie in Nebel aus."""
    F = Form(); ringe, farb = [], []; n = 40
    for x, z, rx, ry in catmull([(-.16, 0, .56, .42), (-.12, .30, .43, .33), (-.06, .75, .29, .23), (0, 1.10, .165, .13), (.02, 1.32, .195, .13), (.02, 1.46, .185, .115), (.02, 1.55, .06, .055), (.02, 1.64, .052, .05)], 4):
        f = max(0, 1 - z / 1.0) ** .8; ringe.append([((math.cos(w) * rx * (1 + .13 * f * math.cos(w * 9 + z * 2))) + x, math.sin(w) * ry * (1 + .13 * f * math.cos(w * 9 + z * 2)), z + (.04 * math.sin(w * 5) if z < .1 else 0)) for w in (6.2832 * j / n for j in range(n))]); farb += [misch(misch(GEIST2, GEIST, z / 1.6), GEIST2, .6 * f * (.5 - .5 * math.cos(6.2832 * j / n * 9 + z * 2))) for j in range(n)]
    F.ringe(ringe, farb); ab = len(F.p)
    F.kugel((.03, 0, 1.76), (.10, .092, .125), GEIST, 14, 10); F.kugel((.06, 0, 1.68), (.065, .06, .06), GEIST, 10, 8); F.wurst([(.115, 0, 1.79), (.145, 0, 1.745), (.12, 0, 1.73)], [.014, .017, .012], GEIST, 7, 3); F.guss(ab, .014, 4, 700)
    for s in (-1, 1): F.kugel((.112, s * .038, 1.785), (.014, .02, .012), farbe("#3d6a9a"), 8, 6)
    # Schleier fällt weich über Kopf und Rücken
    F.tuch(lambda u, v: ((.06 - .55 * u ** 1.3 - .13 * math.cos((v - .5) * 3.4) * min(1, u * 5) + (0 if u > .03 else .03)), (v - .5) * (.22 + .50 * u) * (1 + .05 * math.sin(v * 25) * u), 1.915 - (abs(v - .5) * .34 if u < .15 else abs(v - .5) * .34 * max(0, 1 - (u - .15) * 2)) - 1.45 * u ** 1.15 + .02 * math.sin(v * 22) * u), lambda u, v: misch(GEIST, GEIST2, .35 + .35 * math.sin(v * 25)), 14, 20, .012)
    ab = len(F.p)
    for s in (-1, 1): F.wurst([(.03, s * .16, 1.44), (.20, s * .23, 1.24), (.50, s * .20, 1.38), (.60, s * .20, 1.40)], [.06, .05, .03, .026], GEIST, 9)
    F.guss(ab, .016, 3, 420)
    for s in (-1, 1): F.wurst([(.24, s * .23, 1.26), (.37, s * .22, 1.18), (.36, s * .22, .92)], [(.05, .06), (.045, .11), .004], GEIST2, 9)
    F.wurst([(.60 + math.cos(i * .6283) * .07, -.20, 1.31 + math.sin(i * .6283) * .07) for i in range(11)], .011, GOLD, 6, 2, LICHT)
    for q in (-.04, .03): F.wurst([(.60 + q, -.20, 1.24), (.60 + q * 1.4, -.20, 1.08)], .011, GOLD, 6, 1, LICHT); F.kasten((.62 + q * 1.4, -.20, 1.09), (.04, .014, .035), GOLD, 0, LICHT)
    return F


def elfe():
    """Tänzerin im Nebelreigen, mit erhobenen Armen und wehendem Kleid."""
    F = Form(); ringe, farb = [], []; n = 32
    for x, z, rx, ry in catmull([(-.36, .02, .36, .28), (-.17, .30, .26, .21), (-.03, .68, .135, .12), (.01, .92, .085, .072), (.02, 1.08, .105, .075), (.02, 1.19, .09, .06), (.03, 1.25, .034, .034)], 4):
        f = max(0, 1 - z / .8); ringe.append([(x + math.cos(w) * rx * (1 + .16 * f * math.cos(w * 7 + z * 4)), math.sin(w) * ry * (1 + .16 * f * math.cos(w * 7 + z * 4)), z + math.cos(w) * -.06 * f) for w in (6.2832 * j / n for j in range(n))]); farb += [misch(GEIST, GEIST2, f * (.55 - .4 * math.cos(6.2832 * j / n * 7 + z * 4))) for j in range(n)]
    F.ringe(ringe, farb); ab = len(F.p)
    F.wurst([(.03, 0, 1.22), (.04, 0, 1.31)], .034, GEIST, 9, 2); F.kugel((.045, 0, 1.385), (.075, .068, .092), GEIST, 14, 10)
    for s in (-1, 1): F.wurst([(.02, s * .07, 1.16), (.02 + s * .20, s * .06 - .05, 1.24), (.02 + s * .38, -.05, 1.42), (.02 + s * .50, -.04, 1.60)], [.036, .028, .022, .012], GEIST, 9)
    F.guss(ab, .013, 3, 700)
    for i in range(6): q = (i - 2.5) * .02; F.wurst([(.05, q, 1.47), (-.07, q * 1.8, 1.44), (-.22, q * 2.5, 1.26 + q), (-.42, q * 3, 1.15 + q * 2), (-.62 - abs(q), q * 3, 1.17 + q * 3)], [(.03, .02), (.035, .03), (.026, .034), (.018, .028), .003], ton(farbe("#ffe6a8")), 6, 3)
    return F


def wichtel():
    F = Form(); blau = farbe("#3f6a8a"); ab = len(F.p)
    F.wurst([(0, 0, .06), (0, 0, .12), (.01, 0, .24), (0, 0, .40), (0, 0, .52)], [(.13, .12), (.17, .155), (.20, .18), (.15, .14), .07], blau, 18)
    F.wurst([(.03, -.13, .44), (.13, -.215, .34), (.25, -.19, .36)], [.06, .052, .046], blau, 10); F.wurst([(.03, .13, .44), (.09, .22, .32), (.17, .18, .25)], [.06, .052, .046], blau, 10); F.guss(ab, .016, 5, 1000)
    F.wurst([(.01, 0, .215), (.01, 0, .26)], (.208, .19), BRAUN, 20, 1); F.kasten((.215, 0, .238), (.02, .08, .065), GOLD, .01, GLANZ); ab = len(F.p)
    F.kugel((.02, 0, .60), (.125, .13, .115), HAUT, 14, 10); F.kugel((.15, 0, .60), (.048, .05, .044), farbe("#d97f64"), 12, 8)
    for s in (-1, 1): F.kugel((.105, s * .062, .585), (.04, .045, .035), farbe("#e08f72"), 10, 7); F.wurst([(.02, s * .12, .60), (.0, s * .165, .62), (-.03, s * .20, .665)], [(.03, .03), (.018, .032), .008], HAUT, 8, 3)
    F.guss(ab, .013, 3, 1000)
    for i in range(15): q = (i - 7) / 7; F.wurst([(.11 - .05 * q * q, q * .105, .585 - .01 * abs(q)), (.165 - .07 * q * q, q * .125, .48), (.17 - .05 * q * q, q * .10, .36), (.13 + R.uniform(-.02, .02), q * .05, .20 + .10 * abs(q))], [(.03, .022), (.036, .03), (.028, .024), .003], ton(BART, .06), 6, 2)
    for s in (-1, 1): F.wurst([(.165, s * .008, .56), (.175, s * .06, .545), (.13, s * .115, .565)], [.018, .024, .003], BART, 7, 3); F.wurst([(.125, s * .028, .672), (.125, s * .06, .682), (.10, s * .09, .667)], [.008, .013, .003], BART, 6, 3)
    F.wurst([(0, 0, .655), (0, 0, .69), (-.01, 0, .80), (-.05, 0, .94), (-.14, 0, 1.05), (-.24, 0, 1.03), (-.28, 0, .96)], [.162, .148, .118, .078, .05, .032, .02], ROT, 18); F.wurst([(0, 0, .650), (0, 0, .672), (0, 0, .690)], [.155, .175, .155], farbe("#8f2520"), 18, 2); F.kugel((-.29, 0, .935), .034, BART, 10, 7)
    for s in (-1, 1): F.kugel((.06, s * .09, .05), (.13, .075, .06), BRAUN, 14, 8); F.kugel((.128, s * .045, .64), (.013, .017, .02), SCHWARZ, 9, 6, GLANZ); F.kugel((.141, s * .049, .647), .005, WEISS, 5, 4, LICHT)
    F.kugel((.29, -.18, .365), (.045, .042, .042), HAUT, 10, 7); F.kugel((.20, .175, .235), .042, HAUT, 10, 7)
    F.wurst([(.31, -.18, .18), (.31, -.18, .56)], .012, BRAUN, 8, 1); F.wurst([(.31, -.18, .54), (.31, -.18, .60), (.31, -.18, .68)], [.045, .055, .045], GLUT, 12, 2, LICHT); F.wurst([(.31, -.18, .67), (.31, -.18, .70), (.31, -.18, .76)], [.068, .05, .008], SCHWARZ, 12, 2)
    for i in range(4): w = .785 + i * 1.571; F.wurst([(.31 + math.cos(w) * .05, -.18 + math.sin(w) * .05, .54), (.31 + math.cos(w) * .058, -.18 + math.sin(w) * .058, .60), (.31 + math.cos(w) * .05, -.18 + math.sin(w) * .05, .68)], .006, SCHWARZ, 5, 1)
    return F


def fee():
    F = Form(); k, h = farbe("#ffd0e8"), farbe("#ffe8d0"); n = 20; ringe = []
    for x, z, r in catmull([(-.05, .0, .095), (-.02, .08, .062), (0, .15, .03), (0, .20, .036), (0, .245, .028), (0, .275, .013)], 3): f = max(0, 1 - z / .15); ringe.append([(x + math.cos(w) * r * (1 + .18 * f * math.cos(w * 5)), math.sin(w) * r * .9 * (1 + .18 * f * math.cos(w * 5)), z - .02 * f * math.cos(w * 5)) for w in (6.2832 * j / n for j in range(n))])
    F.ringe(ringe, k, LICHT); F.kugel((.005, 0, .315), (.037, .035, .042), h, 12, 8, LICHT)
    for i in range(5): q = (i - 2) * .013; F.wurst([(.01, q, .355), (-.04, q * 1.6, .345), (-.065, q * 2, .29), (-.10, q * 2, .24)], [.016, .02, .014, .002], GOLD, 6, 2, LICHT)
    for s in (-1, 1): F.wurst([(0, s * .025, .245), (.035, s * .055, .21), (.085, s * .05, .225)], [.011, .009, .005], h, 7, 3, LICHT); F.wurst([(-.03, s * .02, .03), (-.05, s * .025, -.04), (-.11, s * .025, -.10)], [.015, .012, .004], h, 7, 3, LICHT)
    return F


def schwinge(F, a, b, breit, c, wolb=.03, mat=MATT):
    """Eine Feder mit runder Spitze und Kiel."""
    a, b = Vector(a), Vector(b); m = a.lerp(b, .55) + Vector((0, 0, wolb))
    F.wurst([a, a.lerp(m, .5) + Vector((0, 0, wolb * .4)), m, m.lerp(b, .75), b], [(breit * .35, .004), (breit * .8, .006), (breit, .006), (breit * .75, .004), (breit * .12, .002)], [misch(c, GRAU, .10), c, c, c, misch(c, SCHWARZ, .3)], 4, 1, mat, quer=Vector((-(b - a).y, (b - a).x, 0)))


def rabenfluegel():
    """Flügel nach +Y: Handschwingen wie gespreizte Finger, Armschwingen dicht, darüber zwei Lagen Deckfedern."""
    F = Form(); c, g = farbe("#22222e"), farbe("#33354c")
    F.wurst([(.05, -.02, .0), (.08, .16, .025), (.06, .34, .03), (.05, .46, .02)], [(.035, .035), (.03, .026), (.022, .018), .008], c, 8)
    for i in range(8): t = i / 7; w = math.radians(4 + 66 * t); a = (.055 - .02 * t, .43 - .06 * t, .02); schwinge(F, a, (a[0] - math.sin(w) * (.40 - .02 * t) + .05 * (1 - t), a[1] + math.cos(w) * (.44 - .12 * t), .035 - .02 * t), .034, ton(c))
    for i in range(8): t = i / 7; schwinge(F, (.05, .38 - .36 * t, .015), (-.27 + .04 * t, .44 - .44 * t, .0), .040, ton(c))
    for l, z, k in ((.19, .016, 8), (.11, .026, 8)):
        for i in range(k): t = i / (k - 1); schwinge(F, (.065, .42 - .42 * t, z), (.065 - l, .45 - .45 * t, z - .006), .036, ton(g, .15), .01, GLANZ)
    return F


def fledermausfluegel():
    """Vier Finger spannen die Haut, der Rand schwingt zwischen ihnen in Bögen ein."""
    F = Form(); c, k = farbe("#5a3c5c"), farbe("#33233a"); H = Vector((.13, .27, .05))
    E = [Vector(q) for q in ((.10, .74, .02), (-.10, .64, .0), (-.20, .42, -.01), (-.19, .20, -.01))]; f = lambda i, t: H.lerp(E[i], t) + Vector((.05 * math.sin(math.pi * t) * (1 - i / 3), 0, .02 * math.sin(math.pi * t)))
    F.wurst([(.04, 0, 0), (.06, .13, .03), H], [.016, .012, .010], k, 7); F.wurst([H, H + Vector((.05, .0, .02))], [.008, .002], k, 5, 2)
    for i in range(4): F.wurst([f(i, t) for t in (0, .33, .66, 1)], [.009, .008, .006, .002], k, 6, 2)
    ton_ = lambda u, v: misch(c, k, .25 + .5 * abs(u - .5) + .2 * v)
    for i in range(3): F.tuch(lambda u, v, i=i: f(i, v * (1 - .22 * math.sin(math.pi * u))).lerp(f(i + 1, v * (1 - .22 * math.sin(math.pi * u))), u) + Vector((0, 0, -.03 * math.sin(math.pi * u) * v)), ton_, 6, 5, .003)
    arm = lambda u: H.lerp(Vector((.04, 0, 0)), u); F.tuch(lambda u, v: arm(u).lerp(E[3].lerp(Vector((-.16, 0, -.02)), u) + Vector((.07 * math.sin(math.pi * u), 0, 0)), v) + Vector((0, 0, -.03 * math.sin(math.pi * u) * math.sin(math.pi * v))), ton_, 6, 5, .003)
    return F


def falterfluegel(innen, rand, k=1.0, mat=MATT):
    """Runder Vorder- und Hinterflügel mit dunklem Rand, Adern und hellen Tupfen."""
    F = Form(); n = 18
    for (mx, my), (rx, ry), dreh, z in (((.045, .105), (.055, .105), -.55, .003), ((-.045, .080), (.055, .075), .55, 0)):
        P = lambda r, w: (k * (mx + r * (math.cos(w) * rx * math.cos(dreh) - math.sin(w) * ry * math.sin(dreh))), k * (my + r * (math.cos(w) * rx * math.sin(dreh) + math.sin(w) * ry * math.cos(dreh))), z + .012 * math.sin(my * 9))
        F.tuch(lambda u, v: P(max(.02, u) * (1 + .05 * math.cos(v * 6.2832 * 6) * u), v * 6.2832), lambda u, v: misch(misch(innen, rand, .45 * (int(v * n + .5) % 3 == 0)), rand, 1 if u > .85 else 0), 6, n, .002, mat)
    return F


def rabe():
    F = Form(); c = farbe("#23232e")
    F.wurst([(-.20, 0, .0), (-.10, 0, .0), (.04, 0, .005), (.16, 0, .035), (.235, 0, .06), (.29, 0, .062)], [.03, (.06, .055), (.08, .075), (.062, .062), (.056, .055), .03], c, 14); F.kugel((.17, 0, .005), (.06, .045, .05), c, 10, 7); F.guss(0, .013, 4, 420)
    F.wurst([(.265, 0, .070), (.31, 0, .070), (.350, 0, .056), (.366, 0, .040)], [(.026, .034), (.021, .029), (.012, .016), .002], farbe("#4a4a56"), 8, 3, GLANZ)
    for s in (-1, 1): F.kugel((.258, s * .045, .078), .009, farbe("#d8d0ff"), 7, 5, GLANZ); F.wurst([(-.08, s * .03, -.05), (-.16, s * .03, -.065), (-.22, s * .03, -.05)], [.012, .010, .004], c, 5, 2)
    for i in range(7): q = (i - 3) / 3; schwinge(F, (-.13, q * .025, .01 - abs(q) * .006), (-.44 + .09 * abs(q), q * .13, -.01), .034, ton(c))
    return F


def fledermaus():
    F = Form(); c, i_ = farbe("#4a3648"), farbe("#b0747c")
    F.kugel((0, 0, 0), (.115, .062, .066), c, 14, 9); F.kugel((.105, 0, .03), (.056, .054, .052), c, 12, 8); F.wurst([(.14, 0, .025), (.175, 0, .018)], [.026, .016], c, 8, 2)
    for s in (-1, 1): F.wurst([(.095, s * .034, .06), (.085, s * .052, .115), (.095, s * .066, .175)], [(.022, .02), (.030, .014), .004], c, 9, 3)
    F.guss(0, .011, 3, 700)
    for s in (-1, 1): F.wurst([(.110, s * .038, .072), (.103, s * .054, .115), (.105, s * .064, .15)], [(.010, .008), (.016, .008), .002], i_, 7, 2); F.kugel((.150, s * .026, .046), .011, GLUT, 8, 6, LICHT); F.wurst([(-.08, s * .03, -.03), (-.14, s * .035, -.045)], [.012, .004], c, 5, 2)
    return F


def eule():
    """Schleiereule: herzförmiges Gesicht, geschuppte Deckfedern, lange Flügel über dem Schwanz."""
    F = Form(); ab = 0
    F.wurst([(-.06, 0, -.02), (-.01, 0, .10), (.015, 0, .26), (.0, 0, .40), (.01, 0, .48)], [(.05, .05), (.11, .11), (.145, .14), (.125, .115), (.12, .11)], [BRAUN2, WEISS, WEISS, WEISS, BRAUN2], 18); F.kugel((.015, 0, .52), (.125, .145, .125), BRAUN2, 16, 11); F.guss(ab, .017, 5, 1100)
    for s in (-1, 1):
        # Gesicht aus zwei Schalen, die sich in der Mitte zum Herz treffen
        F.kugel((.100, s * .055, .52), (.048, .075, .088), farbe("#c08a4c"), 12, 8); F.kugel((.112, s * .054, .52), (.046, .066, .078), WEISS, 12, 8); F.kugel((.152, s * .050, .530), (.016, .024, .026), SCHWARZ, 12, 8, GLANZ); F.kugel((.166, s * .055, .540), .006, WEISS, 6, 5, LICHT)
        for lage, (x0, zahl, l, br) in enumerate(((.0, 5, .33, .036), (.01, 5, .19, .036), (.02, 4, .10, .034))):
            for i in range(zahl): q = i / (zahl - 1); a = Vector((.06 - .14 * q, s * (.112 + .007 * lage - .025 * q * q), .42 - .02 * q)); F.wurst([a, a + Vector((-.015, s * .024, -l * .5)), a + Vector((-.055 - .01 * q, -s * .010, -l))], [(br * .6, .008), (br, .009), (br * .35, .004)], ton(misch(farbe("#8f6234"), BRAUN2, .35 * lage + .2 * (i % 2)), .1), 6, 2, quer=(1, 0, 0))
        for q in (-.022, 0, .022): F.wurst([(.05, s * .05 + q * .4, .0), (.095, s * .05 + q, .0), (.115, s * .05 + q * 1.2, -.035)], [.018, .014, .003], GOLD, 6, 2)
        F.wurst([(.02, s * .05, .10), (.05, s * .05, .01)], [.045, .024], WEISS, 9, 2)
    for i in range(16): y = R.uniform(-.08, .08); F.kugel((.148 - y * y * 5, y, .16 + .012 * i), (.006, .008, .010), farbe("#a87844"), 6, 4)
    F.wurst([(.140, 0, .545), (.170, 0, .505), (.165, 0, .468)], [.012, .017, .003], farbe("#e8c08a"), 8, 3, GLANZ)
    for i in range(5): q = (i - 2) / 2; F.wurst([(-.06, q * .04, .08), (-.12, q * .05, -.05), (-.15, q * .055, -.16)], [(.02, .008), (.026, .008), (.016, .004)], ton(BRAUN2, .15), 6, 2, quer=(0, 1, 0))
    return F


def hexe():
    F = Form(); c, h = farbe("#2a2136"), farbe("#a9b98a")
    F.wurst([(-.95, 0, .02), (-.3, 0, -.01), (.3, 0, .03), (.98, 0, .12)], .026, BRAUN, 8)
    for i in range(22): w = i * 2.4; r = .035 + .10 * (i / 22) ** .5; F.wurst([(-.82, math.cos(w) * .02, math.sin(w) * .02), (-1.02, math.cos(w) * r, math.sin(w) * r), (-1.28, math.cos(w) * r * 1.35, math.sin(w) * r * 1.35 - .02), (-1.50 + R.uniform(-.08, .08), math.cos(w) * r * 1.1, math.sin(w) * r * 1.2 - .05)], [.02, .03, .024, .004], ton(BRAUN2, .15), 5, 2)
    F.wurst([(-.90, 0, .01), (-.86, 0, .012)], .062, ROT, 10, 1); ab = len(F.p)
    F.wurst([(-.30, 0, .04), (-.14, 0, .16), (.0, 0, .42), (.10, 0, .64), (.14, 0, .76)], [(.17, .15), (.18, .17), (.125, .115), (.135, .11), .05], c, 14)
    for s in (-1, 1): F.wurst([(-.06, s * .08, .14), (.18, s * .12, .13), (.34, s * .11, .03), (.24, s * .11, -.20), (.22, s * .11, -.30), (.38, s * .11, -.33)], [.11, .09, .075, .05, .042, .03], c, 10); F.wurst([(.11, s * .11, .64), (.24, s * .13, .42), (.50, s * .04, .10)], [.062, .05, .034], c, 9)
    F.guss(ab, .022, 5, 1500); ab = len(F.p)
    F.kugel((.20, 0, .84), (.095, .085, .105), h, 14, 10); F.wurst([(.24, 0, .78), (.31, 0, .735)], [.04, .02], h, 9, 2); F.wurst([(.28, 0, .87), (.36, 0, .85), (.40, 0, .79), (.385, 0, .765)], [.026, .026, .017, .008], h, 9); F.guss(ab, .013, 3, 600)
    for s in (-1, 1): F.kugel((.272, s * .045, .872), .012, GLUT, 8, 6, LICHT); F.kugel((.53, s * .04, .09), .038, h, 9, 6)
    for i in range(8): q = (i - 3.5) / 3.5; F.wurst([(.16, q * .075, .90), (.08, q * .11, .78), (-.06, q * .12, .64), (-.22 + R.uniform(-.05, .05), q * .13, .58)], [.028, .034, .026, .003], ton(farbe("#8b8792"), .15), 6, 3)
    F.wurst([(.185, 0, .905), (.18, 0, .92), (.175, 0, .935)], [(.26, .25), (.27, .26), (.20, .19)], c, 24, 2); F.wurst([(.175, 0, .92), (.15, 0, 1.03), (.10, 0, 1.17), (.0, 0, 1.28), (-.13, 0, 1.30), (-.19, 0, 1.24)], [.135, .105, .072, .045, .025, .006], c, 16); F.wurst([(.175, 0, .935), (.165, 0, .985)], [.137, .125], farbe("#7a3d8c"), 18, 1); F.kasten((.30, 0, .965), (.02, .06, .05), GOLD, .008, GLANZ)
    F.tuch(lambda u, v: (.08 - 1.25 * u + .08 * math.sin(v * 11) * u, .10 * math.sin(u * 6 + v * 4) * u + (v - .5) * .24 * (1 - u), .74 - v * (.52 + .10 * u) + .13 * math.sin(u * 5.5) + .05 * u * math.sin(v * 17)), lambda u, v: misch(farbe("#5a3a72"), farbe("#251a33"), .5 + .5 * math.sin(v * 14 + u * 3)), 14, 10, .012)
    return F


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
    F = Form(); c = farbe("#a39a86"); F.kasten((0, .1, 0), (1.05, .2, 1.25), ton(c), .05); F.kugel((0, 0, 0), (.34, .17, .42), c, 24, 14)
    for i in range(15):
        w = i * .4189; a = Vector((math.cos(w), 0, math.sin(w))); q = Vector((-a.z, 0, a.x)); m = Vector((0, -.05, 0)); l = R.uniform(.48, .58)
        F.wurst([m + a * .24, m + a * .36 + Vector((0, -.05, 0)), m + a * (l - .06) + Vector((0, -.07, 0)), m + a * (l + .04) + Vector((0, -.02, 0))], [(.05, .03), (.115, .04), (.07, .03), .004], ton(misch(c, MOOS, R.random() * .4)), 8, 3, quer=tuple(q))
    for s in (-1, 1): F.kugel((s * .13, -.155, .08), (.055, .03, .035), FELS2, 12, 8); F.wurst([(s * .04, -.20, .13), (s * .14, -.20, .17), (s * .25, -.13, .24)], [.035, .035, .01], c, 9)
    F.schlauch([(0, -.17, .12), (0, -.23, -.04), (0, -.17, -.07)], [.03, .055, .03], c, 6); F.schlauch([(-.14, -.15, -.17), (0, -.18, -.20), (.14, -.15, -.17)], [.012, .03, .012], FELS2, 6); return F


def hahn():
    F = Form(); c, g = farbe("#b5562a"), farbe("#e09a3c")
    F.wurst([(-.26, 0, .42), (-.15, 0, .36), (.02, 0, .31), (.12, 0, .37), (.165, 0, .50), (.185, 0, .62), (.20, 0, .67)], [.05, (.10, .10), (.145, .15), (.13, .14), (.08, .085), (.055, .055), .05], [c, c, c, c, g, g, g], 16); F.kugel((.205, 0, .668), (.064, .056, .058), g, 12, 8)
    for s in (-1, 1): F.wurst([(.02, s * .06, .26), (.03, s * .06, .15)], [.06, .025], c, 10, 2)
    F.guss(0, .015, 4, 1300); ab = len(F.p)
    for i in range(5): F.wurst([(.145 + i * .032, 0, .71), (.135 + i * .034, 0, .755 + (.03, .045, .05, .04, .02)[i])], [(.02, .013), (.013, .009)], ROT, 8, 2, quer=(1, 0, 0))
    F.wurst([(.12, 0, .705), (.20, 0, .722), (.265, 0, .705)], [.012, .018, .010], ROT, 8); F.guss(ab, .008, 2, 420)
    for s in (-1, 1): F.wurst([(.235, s * .022, .645), (.25, s * .026, .60), (.245, s * .024, .565)], [.012, .022, .010], ROT, 8, 3); F.kugel((.235, s * .050, .685), (.012, .008, .012), SCHWARZ, 8, 6, GLANZ)
    F.wurst([(.25, 0, .672), (.30, 0, .672), (.335, 0, .650)], [.024, .018, .003], GOLD, 8, 3, GLANZ)
    # Halsbehang, Flügeldecken, Sichelfedern
    for i in range(22): w = i * 6.2832 / 22; F.wurst([(.18 + math.cos(w) * .045, math.sin(w) * .045, .63), (.15 + math.cos(w) * .10, math.sin(w) * .10, .50), (.10 + math.cos(w) * .145, math.sin(w) * .15, .385 + R.uniform(-.02, .02))], [(.014, .008), (.022, .009), .003], ton(misch(g, c, .3 * (i % 3)), .1), 5, 2, GLANZ)
    for s in (-1, 1):
        for l in range(3):
            for i in range(5 - l): F.wurst([(.08 - l * .02, s * (.135 + l * .008), .40 - i * .030 - l * .01), (-.02, s * (.158 + l * .008), .375 - i * .032), (-.16 + l * .06, s * .125, .365 - i * .030)], [(.012, .02), (.012, .026), .004], ton((farbe("#7a3420"), farbe("#1f4a46"), farbe("#c9702e"))[l]), 5, 1, GLANZ)
        F.wurst([(.03, s * .06, .16), (.02, s * .06, .02)], [.016, .013], GOLD, 7, 2)
        for q in (-.7, 0, .7): F.wurst([(.02, s * .06, .02), (.06, s * .06 + q * .04, .012), (.11, s * .06 + q * .08, .0)], [.013, .010, .003], GOLD, 6, 2)
        F.wurst([(.02, s * .06, .02), (-.05, s * .06, .0)], [.010, .003], GOLD, 5, 2)
    for i in range(12): w = .15 + i * .122; q = (i % 3 - 1) * .05; l = .52 + .10 * (i % 2); F.wurst([(-.20, q * .4, .42), (-.20 - l * .50 * math.cos(w), q, .44 + l * .85 * math.sin(w)), (-.24 - l * 1.0 * math.cos(w * .8), q * 1.4, .40 + l * 1.0 * math.sin(w * .8)), (-.27 - l * 1.25 * math.cos(w * .5), q * 1.6, .28 + l * .75 * math.sin(w * .8))], [(.010, .025), (.010, .045), (.008, .036), .003], ton((farbe("#1c5a4c"), farbe("#223a72"), farbe("#174038"))[i % 3], .15), 4, 5, GLANZ, quer=(0, 1, 0))
    return F


def geist():
    """Besessenheit: kleiner Schreckgeist mit Kapuze und zerfetztem Saum."""
    F = Form(); ab = 0
    F.wurst([(-.80, 0, -.16), (-.58, 0, -.12), (-.30, 0, -.06), (-.05, 0, .0), (.13, 0, .05), (.27, 0, .07)], [.015, .08, .165, .235, .25, .15], [GEIST2, GEIST2, misch(GEIST2, GEIST, .5), GEIST, GEIST, GEIST], 20)
    for i in range(5): w = i * 1.2566; F.wurst([(-.35, math.cos(w) * .10, math.sin(w) * .10 - .06), (-.62, math.cos(w) * .16, math.sin(w) * .16 - .10), (-.86, math.cos(w) * .13, math.sin(w) * .13 - .06)], [.08, .045, .006], GEIST2, 8)
    for s in (-1, 1):
        F.wurst([(.05, s * .19, -.04), (.26, s * .27, -.10), (.42, s * .22, -.03)], [.065, .045, .035], GEIST, 9)
        for q in (-1, 0, 1): F.wurst([(.41, s * .22, -.03), (.50, s * .21 + q * .035, -.02 + abs(q) * -.02), (.55, s * .19 + q * .045, -.07)], [.02, .016, .006], GEIST, 7, 3)
    F.guss(ab, .017, 5, 2200)
    for s in (-1, 1): F.kugel((.275, s * .085, .13), (.05, .045, .062), SCHWARZ, 12, 8)
    F.kugel((.290, 0, -.01), (.05, .048, .070), SCHWARZ, 12, 8); return F


TEILE = (("einhorn", einhorn), ("reiter", reiter), ("weisse_frau", weisse_frau), ("elfe", elfe), ("wichtel", wichtel), ("fee", fee), ("rabe", rabe), ("fledermaus", fledermaus), ("eule", eule), ("hexe", hexe), ("troll", troll), ("trollaugen", trollaugen),
         ("pilzring", pilzring), ("gruener_mann", gruener_mann), ("hahn", hahn), ("geist", geist),
         ("fl_rabe", rabenfluegel), ("fl_fledermaus", fledermausfluegel), ("fl_falter", lambda: falterfluegel(farbe("#ff9d2e"), farbe("#3a1d18"))), ("fl_fee", lambda: falterfluegel(farbe("#bfe8ff"), farbe("#e8d0ff"), 1.4, LICHT)))
if __name__ == "__main__":
    leeren(); bilder = "bilder" in sys.argv; k = 0
    if "einhorn" in sys.argv:   # nur das Einhorn, von der Seite, schräg und nah
        TEILE = (); einhorn().netz("einhorn", kante=48, schatten=.3, strahlen=20); studio(1000, 1000, 24)
        for n, von, auf, b in (("seite", (.2, -9, 1.5), (.2, 0, 1.25), 95), ("schraeg", (6, -7, 2.2), (.2, 0, 1.25), 95), ("kopf", (1.6, -5, 2.1), (.95, 0, 1.95), 170)): kamera(von, auf, b); bild("einhorn_" + n)
    for n, f in TEILE:
        o = f().netz(n, kante=48, schatten=.3, strahlen=20)
        if bilder:
            g = 3.2 if n.startswith("fl_") and n != "fl_drache" else {"fee": 5, "rabe": 3, "fledermaus": 5, "eule": 3, "hahn": 2.4, "wichtel": 2, "gruener_mann": 1.6, "geist": 2.4, "drache": .65, "elfe": 1.3}.get(n, 1)
            o.scale = (g, g, g)
            if n.startswith("fl_"): o.rotation_euler = (math.radians(80), 0, 0)
            o.location = ((k % 6) * 3.6, 0, -(k // 6) * 3.4)
            if n == "trollaugen": o.location = ((11 % 6) * 3.6, 0, -(11 // 6) * 3.4); continue
            k += 1
    if "einhorn" in sys.argv: pass
    elif not bilder: ausgeben("burgwesen")
    else: studio(1800, 1250, 24); kamera((9, -30, -3.0), (9, 0, -4.0), 42); bild("wesen")
    if bilder:
        for n, x, z, b in (("pferde", 2.0, .4, 70), ("voegel", 5.4, -3.4, 66)): kamera((x, -24, z + 1.6), (x, 0, z + .7), b); bild("wesen_" + n)
