"""Tilda in Teilen zum Mischen: Kopfschmuck, Oberteil, Unterteil, Schuhe und Werkzeug, A ist immer der Stand im Spiel.

Aufruf mit dem Python von Blender: python blender/tilda_teile.py export | bilder [A B C D]
Die Teile entstehen vor dem Vergrößern von Kopf, Händen und Füßen, in denselben Maßen wie tilda.py. Oberteile enden bei z = .93.
"""
import tilda as T
import koepfe
from kleidteile import *
from tilda import (HAUT, HEMD, HEMD2, WESTE, WESTE2, HOSE, HOSE2, ROT, ROT2, LEDER, LEDER2, STAHL, MESSING, HOLZ, DUNKEL, WEISS, SEIL, GELENKE, KOPF, bez, kopfform)

GELB, GELB2 = farbe("#e0a526"), farbe("#a8701a")
WOLLE, WOLLE2 = farbe("#d9c39a"), farbe("#a98a5c")
ZUNFT, ZUNFT2 = farbe("#2b2a33"), farbe("#17161d")
CORD, CORD2 = farbe("#7a4a2c"), farbe("#4e2c1a")
JEANS, JEANS2 = farbe("#4f77a8"), farbe("#2f4f7a")
GRAU, GRAU2 = farbe("#6b6a5c"), farbe("#45453c")
FELL, FELL2 = farbe("#efe2c8"), farbe("#b99f78")
KUPFER, PATINA = farbe("#c46a3a"), farbe("#4fa58c")
SCHNUR = farbe("#f0dfb8")
A, B, C = (Vector(GELENKE[n][0]) for n in ("oberarm.L", "unterarm.L", "hand.L"))
R1, R2 = B - A, C - B
O, U, H, K, HUE = {"oberarm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}, {"kopf": 1}, {"huefte": 1}
OU = {"oberarm.L": .5, "unterarm.L": .5}
SCHULTER = [{"brust": .7, "oberarm.L": .3}, {"brust": .3, "oberarm.L": .7}]


def RG(z):
    if z < .98: return {"huefte": 1}
    if z < 1.10: t = (z - .98) / .12; return {"huefte": 1 - t, "bauch": t}
    if z < 1.20: t = (z - 1.10) / .10; return {"bauch": 1 - t, "brust": t}
    return {"brust": 1}


HEMDFORM = [(.93, .124, .094, .002), (1.02, .110, .082, .004), (1.10, .121, .090, 0), (1.18, .138, .104, -.006), (1.25, .148, .104, 0), (1.31, .132, .088, .006), (1.35, .090, .070, .010), (1.378, .062, .058, .012)]
def dicker(form, d, unten=0.0, bis=1.05):
    u = lambda z: unten * glatt(bis, form[0][0], z)
    return [(z, rx + d + u(z), ry + d + u(z), cy) for z, rx, ry, cy in form]


def aermel(F, radien, farbe_, bis=.55, falten=None, je=4, seg=20):
    """Vom Schulteransatz bis `bis` (Anteil am Unterarm). `radien`: Schulter, Oberarm, vor dem Ellbogen, Ellbogen, Unterarm, Ende."""
    P = [A + Vector((-.070, 0, .020)), A + Vector((-.020, 0, .008)), A + R1 * .25, A + R1 * .72, B, B + R2 * bis * .5, B + R2 * bis]
    rohr(F, P, [.030] + radien, farbe_, SCHULTER + [O, O, OU, U, U], falten, je, seg)


# ---------------------------------------------------------------- Oberteile
def ober_regenjacke(F):
    """Kurze gelbe Regenjacke mit Kapuze und Holzknebeln."""
    form = dicker(HEMDFORM, .020, .022)
    knitter = lambda w, z: .018 * math.sin(w * 5 + z * 16) * glatt(1.16, .95, z) + .010 * math.sin(w * 3 - z * 30) * glatt(1.2, 1.05, z) * glatt(.95, 1.05, z)
    col = lambda w, z, t: misch(misch(GELB, GELB2, .55 * glatt(1.0, .93, z)), GELB2, max(0, .55 * math.sin(w * 5 + z * 16 + 2.4)) * glatt(1.2, .95, z))
    rumpf(F, form, col, RG, knitter)
    saum(F, form, .940, .007, GELB2, RG, hoch=.002)
    # Leiste mit Knebeln und Schlaufen
    naht(F, form, -84, -84, .935, 1.35, .020, misch(GELB, WEISS, .18), RG, hoch=.004, flach=.25)
    for z in (.985, 1.075, 1.165, 1.255):
        p, n = auf(form, -86, z, .014)
        F.schlauch([p + Vector((-.021, 0, 0)), p, p + Vector((.021, 0, 0))], [.004, .0075, .004], HOLZ, 8, GLANZ, RG(z))
        for s in (-1, 1):
            q = auf(form, -86 + s * 17, z, .004)[0]
            F.schlauch([p + Vector((s * .012, -.002, .004)), q + Vector((0, 0, .004)), q - Vector((0, 0, .004)), p + Vector((s * .012, -.002, -.004))], .0035, LEDER2, 5, gewichte=RG(z))
    for w in (-138, -42): naht(F, form, w - 9, w + 9, 1.035, .995, .012, GELB2, RG, n=8, hoch=.003, flach=.35)
    # Kapuze liegt im Nacken
    def P(u, v):
        w = math.radians(-30 + 240 * u); r = .108 + .050 * math.sin(math.pi * v)
        return Vector((math.cos(w) * r * 1.02, .012 + math.sin(w) * r * (1 + .30 * math.sin(math.pi * v)), 1.385 - .115 * v + .040 * math.sin(math.pi * u) * (1 - v) - .030 * math.sin(math.pi * v) * math.sin(math.pi * u)))
    F.tuch(P, lambda u, v: misch(GELB, GELB2, .75 * (1 - v) ** 2 + .25 * abs(math.sin(u * 9))), 20, 8, .012, MATT, lambda u, v: {"brust": 1})
    F.schlauch([P(i / 18, 0) for i in range(19)], .010, GELB2, 7, gewichte={"brust": 1})
    v0 = len(F.p)
    welle = lambda w, t: math.sin(t * 46 + math.cos(w) * 1.6)
    aermel(F, [.070, .076, .064, .062, .064, .070], lambda w, t: misch(GELB, GELB2, .10 + .60 * max(0, -welle(w, t)) * glatt(.25, .5, t)), .60, lambda w, t: .055 * welle(w, t) * glatt(.25, .5, t) * glatt(1, .8, t), 5)
    ringnaht(F, B + R2 * .585, R2, .068, .010, GELB2, U, hoch=.016)
    F.spiegeln(v0, len(F.p))


def ober_pullover(F):
    """Dicker Strickpullover mit Zopfmuster, Rollkragen und Flicken an den Ellbogen."""
    form = dicker(HEMDFORM, .019, .012)
    zopf = lambda w: math.exp(-((((w - math.pi * 1.5 + math.pi) % (2 * math.pi)) - math.pi) / .30) ** 2)
    rippe = strick(.045, 9)
    masche = lambda w, z: rippe(w, z) * (1 - .75 * zopf(w)) + .050 * zopf(w) * math.cos(math.sin(z * 60) * 1.9 + (w + math.pi / 2) * 13)
    rumpf(F, form, lambda w, z, t: misch(WOLLE, WOLLE2, .05 + .90 * max(0, -masche(w, z) / .03) + (.35 if z < .975 else 0)), RG, masche, je=5, seg=72)
    saum(F, form, .945, .012, [misch(WOLLE, WOLLE2, .35 + .4 * (i % 2)) for i in range(29)], RG, hoch=-.002, hoehe=.020)
    for z, r, d in ((1.366, .078, .018), (1.390, .074, .016)):
        F.schlauch([(math.cos(a) * r, .010 + math.sin(a) * r * .92, z) for a in (2 * math.pi * k / 24 for k in range(25))], d, [misch(WOLLE, WOLLE2, .15 + .4 * (k % 2)) for k in range(25)], 7, gewichte={"brust": 1}, quer=(0, 0, 1))
    flicken(F, form, -128, 1.035, .060, .055, ROT, RG, SCHNUR, .12)
    v0 = len(F.p); m = strick(.05, 6)
    rohr(F, [A + Vector((-.070, 0, .020)), A + Vector((-.020, 0, .008)), A + R1 * .25, A + R1 * .72, B, B + R2 * .30, B + R2 * .56], [.030, .070, .074, .066, .063, .062, .060],
         lambda w, t: misch(WOLLE, WOLLE2, .05 + .8 * max(0, -m(w, t) / .025)), SCHULTER + [O, O, OU, U, U], lambda w, t: m(w, t) + .04 * math.sin(t * 40) * glatt(.4, .6, t), 5, 24)
    F.schlauch([B + R2 * .46, B + R2 * .49, B + R2 * .58, B + R2 * .61], [.058, .068, .068, .058], [WOLLE2, misch(WOLLE, WOLLE2, .4), misch(WOLLE, WOLLE2, .4), WOLLE2], 20, gewichte=U, rippen=.18)
    d = Vector((.55, .80, .1)).normalized(); F.kugel(B + d * .046, (.030, .026, .046), LEDER, 12, 8, gewichte=OU)
    F.spiegeln(v0, len(F.p))


def ober_zunft(F):
    """Schwarze Zunftweste mit acht Knöpfen über weitem weißem Hemd, wie Zimmerleute auf der Walz."""
    rumpf(F, HEMDFORM, lambda w, z, t: misch(HEMD, HEMD2, .25 * (z < 1.1)), RG)
    w0 = [(.925, .142, .110, .004, 13), (.945, .138, .106, .004, 7), (1.02, .124, .094, .004, 5), (1.10, .135, .103, 0, 6), (1.18, .153, .118, -.006, 13), (1.25, .161, .118, 0, 24), (1.305, .144, .102, .006, 37), (1.338, .112, .086, .010, 52)]
    offen(F, w0, lambda w, z, t: misch(ZUNFT, ZUNFT2, .25 + .35 * (math.sin(w * 26) > .3)), ZUNFT2, RG)
    for z in (.965, 1.02, 1.075, 1.13):
        for s in (-1, 1): knopf(F, w0, -90 + s * 17, z, .0105, farbe("#f4ead6"), RG)
    # Uhrkette in einem Bogen
    k = [auf(w0, -73, 1.075, .010)[0], auf(w0, -58, 1.000, .012)[0], auf(w0, -40, 1.045, .008)[0]]
    F.schlauch(bez(k, 12), [.0042 + .0016 * (i % 2) for i in range(12)], MESSING, 6, GLANZ, RG(1.05))
    for s in (-1, 1):
        F.wurst([auf(w0, -90 + s * o, z, .004)[0] for z, o in ((1.10, 8), (1.16, 14), (1.22, 23), (1.29, 38), (1.33, 54))], [(.004, .004), (.020, .006), (.026, .007), (.022, .007), (.010, .005)], misch(ZUNFT, WEISS, .07), 8, 3, gewichte={"brust": 1}, quer=(s, 0, -.3), eck=2.8)
    v0 = len(F.p)
    fal = lambda w, t: .06 * math.sin(w * 6 + 1) * glatt(.08, .35, t) + .05 * math.sin(t * 34 + math.cos(w) * 2) * glatt(.45, .8, t)
    aermel(F, [.068, .084, .090, .078, .080, .050], lambda w, t: misch(HEMD, HEMD2, .15 + .55 * max(0, -math.sin(w * 6 + 1)) * glatt(.08, .35, t)), .56, fal, 5, 26)
    F.schlauch([B + R2 * .47, B + R2 * .50, B + R2 * .58, B + R2 * .60], [.052, .061, .061, .054], HEMD2, 16, gewichte=U)
    F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Unterteile
def oval(z, rx, ry, cy=.004, n=SEG, e=2.3):
    return [(x * rx, cy + y * ry, z) for x, y in (ecke(2 * math.pi * j / n, e) for j in range(n))]


def guertel(F, leder=LEDER, leder2=LEDER2, schnalle=MESSING, breit=.022):
    m = .910
    F.ringe([oval(z, rx, ry) for z, rx, ry in ((m - breit - .004, .148, .116), (m - breit, .157, .125), (m + breit, .152, .120), (m + breit + .005, .142, .110))], [leder2, leder, leder, leder2], gewichte=HUE)
    F.kasten((0, -.124, m), (.060, .020, breit * 2 + .008), schnalle, .007, GLANZ, HUE)
    F.kasten((0, -.134, m), (.034, .010, breit * 1.1), leder2, .003, MATT, HUE)


def tasche(F, x, y, d, b, h, leder=LEDER, leder2=LEDER2):
    M = Matrix.Rotation(d, 3, "Z")
    F.kasten((x, y, .862), (b, .046, h), leder, .012, MATT, HUE, d)
    F.kasten(Vector((x, y, .888)) + M @ Vector((0, -.010, 0)), (b * 1.08, .042, h * .45), misch(leder, leder2, .6), .010, MATT, HUE, d)
    F.kugel(Vector((x, y, .874)) + M @ Vector((0, -.034, 0)), .008, MESSING, 6, 3, GLANZ, HUE)


def seilrolle(F):
    for i in range(3):
        r = .070 - i * .010
        F.schlauch([Vector((.168 + i * .017, .045 + math.cos(t) * r * .85, .825 + math.sin(t) * r * 1.25)) for t in (2 * math.pi * k / 18 for k in range(19))], .013, [misch(SEIL, LEDER, .45 * (k % 2)) for k in range(19)], 6, gewichte=HUE, quer=(1, 0, 0))


BG = [{"huefte": .75, "oberschenkel.L": .25}, {"huefte": .15, "oberschenkel.L": .85}, {"oberschenkel.L": 1}, {"oberschenkel.L": .8, "unterschenkel.L": .2}, {"oberschenkel.L": .3, "unterschenkel.L": .7}, {"unterschenkel.L": 1}]
KN = {"oberschenkel.L": .45, "unterschenkel.L": .55}
def hosenbund(F, col, weit=0.0):
    F.ringe([oval(z, rx + weit, ry + weit) for z, rx, ry in ((.972, .118, .090), (.90, .143, .110), (.85, .150, .113), (.81, .128, .098), (.785, .085, .078), (.770, .03, .04))], col, gewichte=HUE)


def bein(F, punkte, col, falten=None, je=4, seg=24):
    """`punkte`: (y-Mitte, z, halbe Breite, halbe Tiefe) von oben nach unten."""
    x = lambda z: .078 + (.90 - z) * .033
    g = [BG[0] if z > .85 else BG[1] if z > .74 else BG[2] if z > .57 else BG[3] if z > .50 else BG[4] if z > .43 else BG[5] for _, z, *_ in punkte]
    rohr(F, [(x(z), y, z) for y, z, _, _ in punkte], [(t, b) for _, _, b, t in punkte], col, g, falten, je, seg)


def unter_latzhose(F):
    """Helle Latzhose, ein Träger hängt über die Hüfte."""
    hosenbund(F, misch(JEANS, JEANS2, .12), .003); F.schlauch([(0, -.119, .895), (0, -.121, .85), (0, -.106, .805)], (.006, .004), JEANS2, 6, gewichte=HUE)
    # Der Latz liegt über jedem Oberteil
    def P(u, v):
        w = math.radians(-90 + (u - .5) * (92 - 22 * v))
        return Vector((math.cos(w) * (.158 + .014 * v), .002 + math.sin(w) * (.128 + .020 * glatt(0, .6, v)), .915 + .245 * v))
    LG = lambda u, v: RG(.915 + .245 * v)
    F.tuch(P, lambda u, v: misch(JEANS, JEANS2, .55 if min(u, 1 - u) < .07 or v > .93 else .12 + .10 * math.sin(u * 40)), 14, 10, .010, MATT, LG)
    # Brusttasche mit Zollstock
    F.tuch(lambda u, v: P(.30 + .40 * u, .42 + .36 * v) + Vector((0, -.010 - .004 * math.sin(math.pi * v), 0)), lambda u, v: misch(JEANS, JEANS2, .65 if v > .85 or min(u, 1 - u) < .10 else .30), 8, 6, .010, MATT, lambda u, v: LG(u, .6))
    F.kasten(P(.60, .82) + Vector((0, -.012, 0)), (.018, .010, .090), GELB, .003, MATT, RG(1.1), Matrix.Rotation(.10, 3, "Y"))
    for u in (.10, .90): F.kugel(P(u, .90) + Vector((0, -.009, 0)), (.013, .008, .013), MESSING, 10, 5, GLANZ, RG(1.14))
    # Ein Träger sitzt, einer hängt
    q = bez([P(.10, .92) + Vector((0, -.006, 0)), (-.125, -.135, 1.27), (-.105, -.075, 1.385), (-.090, .055, 1.385), (-.060, .140, 1.24), (.030, .152, 1.06), (.070, .128, .93)], 22)
    F.schlauch(q, (.017, .0055), misch(JEANS, JEANS2, .45), 8, gewichte=[RG(p.z) for p in q], quer=(1, .2, 0), eck=3)
    F.schlauch(bez([(.075, .130, .93), (.175, .110, .90), (.215, .02, .74), (.200, -.075, .72), (.170, -.115, .86), (.150, -.105, .915)], 18), (.016, .0055), misch(JEANS, JEANS2, .45), 8, gewichte=HUE, quer=(0, 0, 1), eck=3)
    v0 = len(F.p)
    fal = lambda w, t: .050 * math.sin(w * 4 + t * 10) * glatt(0, .3, t) + .065 * math.sin(t * 62 + math.cos(w)) * glatt(.72, .92, t)
    bein(F, [(.004, .90, .080, .100), (.002, .80, .087, .108), (-.004, .64, .083, .094), (-.006, .53, .077, .083), (-.004, .44, .080, .088), (.004, .33, .090, .100), (.008, .22, .092, .106), (.010, .165, .090, .104)],
         lambda w, t: misch(JEANS, JEANS2, .10 + .55 * (abs(math.sin(w / 2)) < .09) + .55 * max(0, math.sin(w * 4 + t * 10 + 2.6)) ** 2), fal, 5)
    ringnaht(F, (.103, .010, .165), (0, 0, 1), (.104, .090), .009, misch(JEANS, WEISS, .50), BG[5], 24, hoch=.030)
    # Karierter Flicken auf dem Knie
    F.tuch(lambda u, v: Vector((.092 + (u - .5) * .085, -.092 + .030 * (2 * u - 1) ** 2 - .008 * math.sin(math.pi * v), .555 - .100 * v)), lambda u, v: misch(ROT, WEISS, .70) if min(u, 1 - u, v, 1 - v) < .10 else ROT, 10, 10, .010, MATT, lambda u, v: BG[3] if v < .5 else BG[4])
    F.spiegeln(v0, len(F.p))


def unter_cord(F):
    """Kniebundhose aus Cord, darunter dicke Ringelstrümpfe."""
    hosenbund(F, [misch(CORD, CORD2, .3 + .3 * (j % 2)) for _ in range(6) for j in range(SEG)])
    guertel(F, LEDER2, farbe("#4a2412"), STAHL); tasche(F, -.128, -.074, -.95, .074, .088, farbe("#8a6a3a"), farbe("#5e4524")); seilrolle(F)
    v0 = len(F.p)
    bein(F, [(.004, .90, .080, .100), (.002, .80, .096, .112), (-.004, .68, .100, .114), (-.004, .58, .098, .110), (-.004, .50, .086, .096), (-.004, .455, .062, .070)],
         lambda w, t: misch(CORD, CORD2, .05 + .80 * (math.cos(w * 16) < 0)), lambda w, t: .045 * math.sin(w * 5 + 1) * glatt(.35, .95, t) + .012 * math.cos(w * 16), 4, 64)
    ringnaht(F, (.0925, -.004, .452), (0, 0, 1), (.071, .063), .008, LEDER2, BG[4], 22, hoch=.016)
    F.kasten((.158, -.012, .452), (.012, .030, .030), MESSING, .004, GLANZ, BG[4])
    ringel = [ROT, farbe("#f3e6cf"), farbe("#1f7a78"), farbe("#f3e6cf")]
    n = 11; P = [Vector((.093 + .001 * i, -.004 + .0014 * i, .470 - .036 * i)) for i in range(n)]
    r = [(.058, .064), (.058, .064), (.060, .067), (.061, .070), (.060, .069), (.057, .065), (.053, .060), (.050, .056), (.048, .053), (.048, .052), (.048, .052)]
    R, Cc, G = [], [], []
    for i in range(n - 1):
        for u in (.04, .5, .96):
            p = P[i].lerp(P[i + 1], u); a, b = (r[i][k] * (1 - u) + r[i + 1][k] * u + .0028 * math.sin(math.pi * u) for k in (0, 1))
            R.append([(p.x + math.cos(w) * a, p.y + math.sin(w) * b, p.z) for w in (2 * math.pi * j / 20 for j in range(20))]); Cc.append(ringel[i % 4]); G.append(BG[4] if p.z > .43 else BG[5])
    F.ringe(R, Cc, gewichte=G)
    F.spiegeln(v0, len(F.p))


def unter_arbeit(F):
    """Graugrüne Arbeitshose mit ledernen Knieschonern, Beintaschen und Werkzeuggürtel."""
    hosenbund(F, misch(GRAU, GRAU2, .15), .002); guertel(F, breit=.026)
    tasche(F, .128, -.074, .95, .082, .110); tasche(F, -.120, -.080, -.90, .078, .100); tasche(F, -.158, .035, -1.7, .072, .100)
    for dx, l, c in ((-.022, .060, STAHL), (-.004, .080, ROT), (.014, .050, STAHL), (.030, .070, HOLZ)):
        F.schlauch([(.128 + dx * .6, -.074 + dx, .90), (.130 + dx * .6, -.080 + dx, .90 + l)], [.006, .0075], c, 7, GLANZ, HUE)
    seilrolle(F); v0 = len(F.p)
    fal = lambda w, t: .040 * math.sin(w * 3 + t * 14) * glatt(0, .3, t) + .060 * math.sin(t * 58 + math.cos(w) * 1.5) * glatt(.70, .90, t)
    bein(F, [(.004, .90, .080, .100), (.002, .80, .089, .110), (-.004, .64, .082, .092), (-.006, .53, .074, .080), (-.004, .44, .072, .080), (.004, .33, .076, .086), (.008, .22, .078, .090), (.010, .120, .070, .082)],
         lambda w, t: misch(GRAU, GRAU2, .12 + .75 * max(0, math.sin(w * 3 + t * 14 + 2.6)) ** 2 + .35 * glatt(.85, 1, t)), fal, 5)
    F.kasten((.176, .010, .665), (.034, .092, .105), misch(GRAU, GRAU2, .2), .010, MATT, BG[2])
    F.kasten((.182, .010, .705), (.032, .100, .036), misch(GRAU, GRAU2, .55), .008, MATT, BG[2]); F.kugel((.199, .010, .698), .007, MESSING, 8, 4, GLANZ, BG[2])
    # Knieschoner: gepolsterte Lederschale mit zwei Riemen und Nieten
    F.kugel((.093, -.060, .485), (.066, .044, .092), [misch(misch(LEDER, farbe("#d08a48"), .35), LEDER2, abs(i - 6) / 7) for i in range(13)], 18, 12, gewichte=KN)
    for z in (.545, .425): ringnaht(F, (.0925, -.004, z), (0, 0, 1), (.084, .077), .006, LEDER2, KN, 22, hoch=.013)
    for x in (-.036, 0, .036): F.kugel((.093 + x, -.098 + abs(x) * .28, .548), .0065, MESSING, 8, 4, GLANZ, KN)
    F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Schuhe, nur links gebaut
S, SB = {"fuss.L": 1}, {"fuss.L": .5, "unterschenkel.L": .5}
SB2 = {"fuss.L": .25, "unterschenkel.L": .75}
def schuh_stiefel(F):
    """Hohe Schnürstiefel mit Stahlkappe."""
    c1, c2, rahmen = farbe("#7a3f22"), farbe("#4a2413"), farbe("#d8a864")
    prof = [(.100, .020, .10), (.088, .048, .13), (.060, .058, .17), (.010, .058, .190), (-.045, .060, .155), (-.095, .065, .128), (-.145, .066, .114), (-.185, .050, .092), (-.206, .016, .072)]
    schuhleib(F, .105, prof, lambda y, s: misch(c1, c2, .35 * (1 - s)), S, [(.0, .000, DUNKEL), (.006, .008, DUNKEL), (.034, .008, DUNKEL), (.036, .006, rahmen), (.052, .006, rahmen), (.056, -.002, c2)])
    F.kasten((.105, .062, .016), (.104, .070, .032), DUNKEL, .008, MATT, S)
    F.kugel((.105, -.150, .074), (.064, .062, .052), farbe("#8fa3b5"), 16, 9, GLANZ, S)
    for x in (-.045, -.022, 0, .022, .045): F.kugel((.105 + x, -.094 + abs(x) * .35, .124 - abs(x) * .45), .0045, farbe("#c9d6e2"), 6, 3, GLANZ, S)
    rohr(F, [(.105, .012, .13), (.103, .014, .19), (.101, .012, .25), (.100, .010, .300)], [(.066, .058), (.062, .056), (.066, .062), (.070, .066)], lambda w, t: misch(c1, c2, .15 + .3 * (t < .1)), [SB, SB2, BG[5], BG[5]], lambda w, t: .03 * math.sin(t * 20 + math.cos(w)), 4)
    ringnaht(F, (.100, .010, .300), (0, 0, 1), (.071, .067), .009, c2, BG[5], 20, hoch=.012)
    schnuerung(F, .105, [(-.082, .143), (-.064, .158), (-.050, .180), (-.050, .210), (-.052, .240), (-.057, .270)], .026, SCHNUR, SB)


def schuh_fell(F):
    """Halbhohe Stiefel mit umgeschlagenem Fell."""
    c1, c2 = farbe("#a8683a"), farbe("#6e3f20")
    prof = [(.096, .020, .09), (.086, .048, .13), (.055, .060, .18), (.005, .062, .190), (-.045, .063, .158), (-.095, .066, .130), (-.145, .064, .112), (-.182, .048, .090), (-.200, .015, .068)]
    schuhleib(F, .105, prof, lambda y, s: misch(c1, c2, .45 * (1 - s) + .2 * (y < -.12)), S, [(.0, -.002, c2), (.006, .006, c2), (.030, .007, c2), (.040, .002, SCHNUR), (.048, .002, SCHNUR), (.052, -.004, c2)])
    rohr(F, [(.105, .012, .13), (.103, .012, .20), (.101, .012, .245)], [(.066, .060), (.064, .060), (.066, .062)], misch(c1, c2, .2), [SB, SB2, BG[5]], None, 3)
    # Viele kleine Fellbüschel, die nach unten fallen
    rnd = random.Random(5); ringnaht(F, (.101, .012, .235), (0, 0, 1), (.074, .070), .014, FELL2, BG[5], 20, hoch=.024)
    for k in range(3):
        for i in range(20):
            w = 2 * math.pi * (i + .5 * (k % 2)) / 20 + rnd.uniform(-.08, .08); d = Vector((math.cos(w) * .076, math.sin(w) * .080, 0)); o = Vector((.101, .012, .262 - k * .020)) + d; a = d.normalized()
            F.schlauch([o, o + a * .016 + Vector((0, 0, -.010)), o + a * .017 + Vector((0, 0, -.034)), o + a * .008 + Vector((0, 0, -.050))], [(.010, .007), (.012, .008), (.008, .005), (.001, .001)], [misch(FELL, FELL2, .35), misch(FELL, FELL2, .15), FELL, FELL], 5, gewichte=BG[5], quer=(-a.y, a.x, 0))
    ringnaht(F, (.105, .010, .150), (0, -.35, 1), (.066, .066), .007, c2, SB, 20, hoch=.012); F.kasten((.176, -.004, .152), (.012, .028, .030), MESSING, .004, GLANZ, SB)


def schuh_leinen(F):
    """Geflickte rote Leinenschuhe mit weißer Gummikappe."""
    c1, c2, gummi = farbe("#c8312f"), farbe("#861d24"), farbe("#efe6d2")
    prof = [(.090, .020, .09), (.080, .046, .125), (.050, .055, .165), (.005, .056, .172), (-.045, .058, .138), (-.095, .062, .112), (-.145, .062, .096), (-.183, .046, .080), (-.200, .015, .062)]
    schuhleib(F, .105, prof, lambda y, s: misch(c1, c2, .4 * (1 - s)), S, [(.0, -.002, DUNKEL), (.005, .004, farbe("#a8412e")), (.012, .005, gummi), (.030, .005, gummi), (.031, .006, c1), (.037, .006, c1), (.038, .005, gummi), (.054, .003, gummi), (.056, -.003, gummi)])
    F.kugel((.105, -.160, .058), (.058, .050, .036), gummi, 16, 8, GLANZ, S)
    rohr(F, [(.105, .012, .12), (.104, .014, .175), (.103, .014, .215)], [(.060, .054), (.057, .052), (.059, .055)], misch(c1, c2, .15), [SB, SB2, BG[5]], None, 3)
    ringnaht(F, (.103, .014, .215), (0, 0, 1), (.059, .055), .006, gummi, BG[5], 18)
    schnuerung(F, .105, [(-.090, .116), (-.070, .132), (-.050, .152), (-.040, .180), (-.040, .205)], .024, WEISS, SB, .006)


# ---------------------------------------------------------------- Werkzeug, hängt am Knochen des Hammers
WU, WO, WG = Vector((.20, .135, .93)), Vector((-.235, .150, 1.46)), {"hammer": 1}
QY = Vector((0, 1, 0))
def stiel(F, c1=LEDER2, c2=HOLZ, dick=.020):
    u, o = WU, WO; ri = (o - u).normalized()
    F.wurst([u, u + ri * .03, u.lerp(o, .28), u.lerp(o, .30), u.lerp(o, .65), o], [dick * .85, dick * 1.1, dick, dick * .78, dick * .86, dick * .82], [c1, c1, c1, c2, c2, c2], 12, 3, gewichte=WG)
    for i in range(6): p = u.lerp(o, .05 + i * .04); F.schlauch([p - ri * .003, p + ri * .003], dick * 1.12, misch(c1, DUNKEL, .5), 12, gewichte=WG)
    return ri, ri.cross(QY).normalized()


def waffe_beil(F):
    """Dachdeckerbeil: breite Schneide, hinten ein Hammerkopf."""
    ri, q = stiel(F); o = WO
    um = [(.020, .046), (.060, .050), (.110, .072), (.165, .100), (.190, .060), (.200, .000), (.194, -.070), (.176, -.140), (.140, -.120), (.105, -.070), (.060, -.046), (.020, -.044)]
    ring = lambda f, d: [o + q * (.095 + (x - .095) * f) + ri * (-.005 + (z + .005) * f) + QY * d for x, z in um]
    mitte = farbe("#7e90a2"); F.ringe([ring(.50, -.017), ring(.86, -.013), ring(1.0, -.002), ring(1.0, .002), ring(.86, .013), ring(.50, .017)], [STAHL, mitte, farbe("#e6eef5"), farbe("#e6eef5"), mitte, STAHL], GLANZ, WG)
    F.schlauch([o - ri * .050, o - ri * .044, o + ri * .044, o + ri * .050], [(.022, .024), (.030, .030), (.030, .030), (.022, .024)], farbe("#6f8296"), 12, GLANZ, WG, eck=3)
    F.schlauch([o - q * .02, o - q * .055, o - q * .060, o - q * .098, o - q * .104], [.022, .022, .033, .033, .027], STAHL, 10, GLANZ, WG, eck=3.4)
    F.kugel(o + ri * .058, (.017, .017, .014), HOLZ, 10, 6, gewichte=WG)
    for t in (.50, .56, .62): p = WU.lerp(WO, t); F.schlauch([p - ri * .003, p + ri * .003], .0185, ROT, 12, gewichte=WG)


def waffe_kupfer(F):
    """Schwerer Kupferhammer mit grüner Patina, für Bleche und Dachrinnen."""
    ri, q = stiel(F, farbe("#1f4f52"), farbe("#9a5a30"), .021); o = WO
    prof = ((-.132, .040, .0), (-.128, .056, .1), (-.092, .058, .5), (-.082, .046, .9), (-.050, .042, .7), (0, .047, .5), (.050, .042, .7), (.082, .046, .9), (.092, .058, .5), (.128, .056, .1), (.132, .040, .0))
    F.schlauch([o + q * x for x, _, _ in prof], [r for _, r, _ in prof], [misch(KUPFER, PATINA, c) for _, _, c in prof], 16, GLANZ, WG)
    for s in (-1, 1):
        for k in range(8): a = 2 * math.pi * k / 8; F.kugel(o + q * s * .087 + (ri * math.cos(a) + QY * math.sin(a)) * .050, .0075, farbe("#e79a5c"), 6, 4, GLANZ, WG)
    F.kugel(o + ri * .046, (.024, .024, .018), farbe("#9a5a30"), 10, 6, gewichte=WG)
    ringnaht(F, WU.lerp(WO, .31), ri, .019, .006, ROT, WG, 14, hoch=.014)


def waffe_schwalbe(F):
    """Kletterhaken in Form einer Schwalbe: zwei Flügel als Klingen, gegabelter Schwanz."""
    ri, q = stiel(F, ROT2, farbe("#8a5a34")); o = WO + ri * .02; blau, hell, kehle = farbe("#3c5878"), farbe("#dfe9f2"), farbe("#c04a34")
    F.wurst([o - ri * .060, o - ri * .020, o + ri * .030, o + ri * .070, o + ri * .098], [(.018, .016), (.030, .024), (.032, .026), (.026, .022), (.010, .009)], [blau, blau, blau, kehle, kehle], 12, 4, GLANZ, WG)
    F.schlauch([o + ri * .094, o + ri * .128], [.009, .001], MESSING, 8, GLANZ, WG)
    for s in (-1, 1):
        F.kugel(o + ri * .072 + QY * s * .020, .006, DUNKEL, 6, 4, GLANZ, WG)
        n = 14; P = bez([o + q * s * .015 + ri * .020, o + q * s * .110 + ri * .090, o + q * s * .200 + ri * .020, o + q * s * .215 - ri * .110], n)
        F.schlauch(P, [(.034 * (1 - (i / (n - 1)) ** 2) + .001, .008 * (1 - i / n) + .001) for i in range(n)], [misch(blau, hell, glatt(.25, .8, i / (n - 1))) for i in range(n)], 8, GLANZ, WG, quer=tuple(-ri + q * s * .3), eck=1.7)
        P = bez([o - ri * .055, o - ri * .085 + q * s * .014, o - ri * .125 + q * s * .052, o - ri * .165 + q * s * .058], 9)
        F.schlauch(P, [(.013 * (1 - i / 9) + .001, .006 * (1 - i / 9) + .001) for i in range(9)], [misch(blau, hell, i / 8) for i in range(9)], 6, GLANZ, WG, quer=tuple(q), eck=1.7)


# ---------------------------------------------------------------- Kopfschmuck, sitzt über den Haaren
RICHT = lambda w, a: Vector((math.sin(a) * math.cos(w), math.sin(a) * math.sin(w), math.cos(a)))
KM = KOPF + Vector((0, .010, 0))
def haarhoehe(w, a):
    """So weit reichen Tildas Haare in diese Richtung, mit etwas Luft."""
    d = RICHT(w, a); return 1 / math.sqrt((d.x / .192) ** 2 + (d.y / .200) ** 2 + (d.z / .238) ** 2)


def kopf_tuch(F):
    """Rotes Kopftuch mit weißen Punkten, im Nacken geknotet."""
    rand = lambda w: math.radians(78 - 50 * glatt(-.15, -1, math.sin(w)) + 18 * glatt(.2, 1, math.sin(w)))
    def P(u, v): w = 2 * math.pi * u; a = .02 + (rand(w) - .02) * v; return KM + RICHT(w, a) * haarhoehe(w, a) * (.955 + .045 * glatt(.8, .2, a) + .010 * math.sin(w * 7 + a * 4))
    def col(u, v):
        x, y = u * 22, v * 7 + .5 * (int(u * 22) % 2)
        return HEMD if (x % 1 - .5) ** 2 + (y % 1 - .5) ** 2 < .055 and .1 < v < .93 else misch(ROT, ROT2, .15 + .45 * max(0, math.sin(u * 40 + v * 3)) * v)
    F.tuch(P, col, 76, 24, .010, MATT, lambda u, v: K)
    F.schlauch([P(i / 40, 1.0) for i in range(41)], (.012, .008), ROT2, 8, gewichte=K)
    kn = P(.25, 1.0) + Vector((0, .012, -.006)); F.kugel(kn, (.034, .024, .028), ROT, 12, 8, gewichte=K)
    for s in (-1, 1):
        F.schlauch(bez([kn, kn + Vector((s * .040, .040, -.010)), kn + Vector((s * .075, .050, -.070)), kn + Vector((s * .070, .030, -.150))], 9), [(.010, .006), (.022, .007), (.032, .007), (.036, .006), (.036, .006), (.033, .006), (.027, .006), (.016, .005), (.002, .002)], [ROT2] + [ROT] * 7 + [ROT2], 8, gewichte=K, quer=(1, .2, .3))


def kopf_muetze(F):
    """Schiebermütze aus kariertem Tweed, etwas schief."""
    g1, g2, g3 = farbe("#7d7461"), farbe("#565043"), farbe("#b58a4a")
    kipp = Matrix.Rotation(math.radians(-7), 3, "Y") @ Matrix.Rotation(math.radians(6), 3, "X"); o = KOPF + Vector((0, .016, .128))
    prof = catmull([(0, .140), (.09, .137), (.140, .120), (.184, .086), (.206, .044), (.198, .006), (.176, -.018)], 6)
    def P(u, v):
        w = 2 * math.pi * u; r, z = prof[int(round(v * 36))]; vorn = glatt(.1, -1, math.sin(w))
        return o + kipp @ Vector((math.cos(w) * r, math.sin(w) * r * (1.04 + .10 * vorn), z - .040 * vorn * math.sin(math.pi * v) + .004 * math.sin(w * 8) * math.sin(math.pi * v)))
    def col(u, v):
        a, b = int(u * 48), int(v * 18); c = misch(g1, g2, .2 + .5 * ((a // 2 + b // 2) % 2))
        return misch(c, g3, .55) if a % 12 == 0 or b % 9 == 4 else misch(c, g2, .6) if u * 8 % 1 < .05 else c
    F.tuch(P, col, 72, 27, .010, MATT, lambda u, v: K)
    F.schlauch([P(i / 32, 1) for i in range(33)], (.014, .009), g2, 8, gewichte=K); F.kugel(o + kipp @ Vector((0, 0, .146)), (.017, .017, .009), g2, 12, 6, gewichte=K)
    def Q(u, v):
        w = math.radians(-90 + (u - .5) * 128); r = .176 + .070 * v * math.cos((u - .5) * 2.6)
        return o + kipp @ Vector((math.cos(w) * r, math.sin(w) * r * 1.10, -.030 - .014 * v ** 1.5 - .016 * (2 * u - 1) ** 2))
    F.tuch(Q, lambda u, v: misch(g2, DUNKEL, .25 if v > .86 else 0), 18, 7, .014, MATT, lambda u, v: K)


def kopf_brille(F):
    """Schweißerbrille aus Messing, hochgeschoben auf die Stirn."""
    def band(w): a = math.radians(62 - 14 * glatt(0, -1, math.sin(w)) + 18 * glatt(0, 1, math.sin(w))); return KM + RICHT(w, a) * haarhoehe(w, a) * (.905 + .085 * glatt(-.55, -.95, math.sin(w)) - .055 * glatt(.1, .9, math.sin(w)))
    F.schlauch([band(2 * math.pi * i / 36) for i in range(37)], (.020, .006), [misch(LEDER2, LEDER, .3 * (i % 2)) for i in range(37)], 8, gewichte=K, quer=(0, 0, 1), eck=3)
    for s in (-1, 1):
        m = band(math.radians(-90 + s * 20)); n = ((m - KOPF).normalized() + Vector((0, -.5, -.05))).normalized(); m = m + n * .006; h = Vector((0, 0, 1)); h = (h - n * h.dot(n)).normalized(); q = n.cross(h)
        ring = lambda r, t: [m + n * t + (q * math.cos(a) + h * math.sin(a)) * r for a in (2 * math.pi * k / 24 for k in range(24))]
        F.ringe([ring(.052, -.014), ring(.058, .000), ring(.058, .024), ring(.052, .034), ring(.044, .034), ring(.043, .024)], [LEDER2, LEDER2, MESSING, farbe("#ffd980"), MESSING, farbe("#7a5418")], GLANZ, K, deckel=(True, False))
        F.ringe([ring(.0445, .020), ring(.036, .029), ring(.020, .034), ring(.004, .036)], [farbe("#0d3f3a"), farbe("#14695a"), farbe("#1f9478"), farbe("#37c39a")], GLANZ, K)
        F.schlauch(bez([m + n * .037 - q * .020 + h * .012, m + n * .040 - q * .010 + h * .026, m + n * .036 + q * .008 + h * .028], 6), [(.001, .001), (.005, .002), (.006, .002), (.005, .002), (.004, .002), (.001, .001)], farbe("#dffff2"), 6, LICHT, K)
        for k in range(8): a = 2 * math.pi * k / 8; F.kugel(m + n * .012 + (q * math.cos(a) + h * math.sin(a)) * .059, .0048, farbe("#ffe2a0"), 6, 3, GLANZ, K)
    a, b = band(math.radians(-96)), band(math.radians(-84)); F.schlauch([a + Vector((0, -.030, 0)), (a + b) / 2 + Vector((0, -.036, .003)), b + Vector((0, -.030, 0))], .009, MESSING, 8, GLANZ, K)


BAU = {
    "Kopfschmuck": {"B": kopf_tuch, "C": kopf_muetze, "D": kopf_brille},
    "Oberteil": {"B": ober_regenjacke, "C": ober_pullover, "D": ober_zunft},
    "Unterteil": {"B": unter_latzhose, "C": unter_cord, "D": unter_arbeit},
    "Schuhe": {"B": schuh_stiefel, "C": schuh_fell, "D": schuh_leinen},
    "Waffe": {"B": waffe_beil, "C": waffe_kupfer, "D": waffe_schwalbe},
}
GRUND = {"Gesicht": "E", "Haare": "E", "Kopfschmuck": "A", "Oberteil": "A", "Unterteil": "A", "Schuhe": "A", "Waffe": "A"}


def baue():
    """Die ganze Figur mit allen Köpfen und Teilen übereinander, dazu je Teil und Buchstabe die Punktbereiche."""
    import echtkopf, tilda_skins          # erst hier, weil es selbst aus dieser Datei schöpft
    ort = {}
    def dazu(F):
        for b in koepfe.GESICHTER:
            koepfe.GROB = True; a = len(F.p); echtkopf.tilda(F, b); koepfe.GROB = False; m = len(F.p); koepfe.FRISUREN[b](F)
            ort["Gesicht", b] = [(a, m)]; ort["Haare", b] = [(m, len(F.p))]
        for t, l in BAU.items():
            for b, f in l.items():
                a = len(F.p); f(F)
                if t == "Schuhe": F.spiegeln(a, len(F.p))
                ort[t, b] = [(a, len(F.p))]
        for (t, b), f in tilda_skins.NEU.items():
            a = len(F.p); f(F)
            if t == "Schuhe": F.spiegeln(a, len(F.p))
            ort[t, b] = [(a, len(F.p))]
    F = T.bauen(dazu)
    for t, st in trenne(F).items(): ort[t, "A" if t != "Koerper" else ""] = st
    ort["Gesicht", "0"], ort["Haare", "0"] = [F.marken["gesicht"]], [F.marken["haare"]]
    return F, ort


if __name__ == "__main__":
    F, ort = baue()
    if "bilder" in sys.argv: teile_bilder("tilda", F, ort, GRUND, BAU, [a for a in sys.argv if a in ("A", "B", "C", "D")] or ["A", "B", "C", "D"], (0, .05, .97), 92)
    if "export" in sys.argv:
        import tilda_bewegung as W
        W.ALLE = [q for q in W.ALLE if q[0] in ("stehen", "rennen", "sieg")]
        teile_export("koepfe", F, ort, GRUND, T, T.GELENKE, W.alle, .24)
