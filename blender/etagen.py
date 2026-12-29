"""Die oberen Etagen aller Arenen: Blumengondel, Heißluftballon, Rettungsboot, Turmsteg, Mobile, Mondsichel, Lastdrohne und Andockplattform.
Aufruf: python blender/etagen.py [bilder]

Blender: X nach rechts, Z nach oben, -Y zur Kamera. Nullpunkt ist immer die Mitte der Standfläche. Wie breit sie ist, steht als `halb` in src/regeln/etage.ts.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(8)
HOLZ, HOLZ2, HOLZ3 = farbe("#a8703f"), farbe("#7a4b2a"), farbe("#4d2d1b")
EISEN, EISEN2, MESSING = farbe("#3b4252"), farbe("#1f2430"), farbe("#c99236")
SEIL, WEISS, ROT, ROT2 = farbe("#b99a68"), farbe("#ece6d8"), farbe("#c8382c"), farbe("#7d1f1c")
GRUEN, GRUEN2 = farbe("#3f7d3a"), farbe("#6fa844")
BLUETEN = [farbe(h) for h in ("#e8486a", "#f2b53a", "#f4efe6", "#b35fd0", "#f0803c")]
WARM, TUERKIS, ORANGE = farbe("#ffc064"), farbe("#35e0e6"), farbe("#ff7a28")
STAHL, STAHL2, DUNKEL, GELB = farbe("#5c6a80"), farbe("#8d9bb0"), farbe("#1b202b"), farbe("#e0a21e")
CREME, BLAU, ROSA, GOLD = farbe("#f1e4cd"), farbe("#5f86d8"), farbe("#ee8fae"), farbe("#eab040")


def ton(c, s=.10):
    k = 1 + R.uniform(-s, s)
    return tuple(min(1, x * k) for x in c)


def kreis(m, r, n=24, achse="z", von=0, bis=360):
    w = [math.radians(von + (bis - von) * i / n) for i in range(n + 1)]; x, y, z = m
    return [(x + math.cos(a) * r, y + math.sin(a) * r, z) if achse == "z" else (x + math.cos(a) * r, y, z + math.sin(a) * r) if achse == "y" else (x, y + math.cos(a) * r, z + math.sin(a) * r) for a in w]


def seil(F, a, b, d=.022, sack=0, c=SEIL, n=10):
    a, b = Vector(a), Vector(b); F.schlauch([a.lerp(b, i / n) - Vector((0, 0, sack * 4 * i / n * (1 - i / n))) for i in range(n + 1)], d, c, 6)


def dielen(F, halb, vorn, hinten, dick=.10, c=HOLZ, n=9):
    """Bretter von links nach rechts, jedes ein wenig anders."""
    b = (hinten - vorn) / n
    for i in range(n):
        F.kasten((R.uniform(-.012, .012), vorn + b * (i + .5), -dick / 2 + R.uniform(-.006, .002)), (halb * 2, b * .94, dick), ton(misch(c, HOLZ2, R.random() * .5), .12), .012)
        for s in (-1, 1): F.kugel((s * (halb - .10), vorn + b * (i + .5), .002), .014, EISEN2, 5, 2, GLANZ)


def bluete(F, o, r, c):
    o = Vector(o); v = Vector((R.uniform(-.5, .5), -1, R.uniform(-.1, .8))).normalized(); a = v.orthogonal().normalized(); b = v.cross(a)
    for i in range(5):
        w = i * 1.2566; d = a * math.cos(w) + b * math.sin(w); F.kugel(o + d * r * .75, (r * .55,) * 3, ton(c, .15), 5, 2)
    F.kugel(o + v * r * .35, r * .36, GOLD, 5, 2)


def ranke(F, o, lang, r=.05):
    p = [Vector(o)]
    for i in range(7): p.append(p[-1] + Vector((R.uniform(-.03, .03), R.uniform(-.02, .015), -lang / 7)))
    F.schlauch(p, .010, GRUEN, 5)
    for i, q in enumerate(p[1:]):
        for s in (-1, 1): F.kugel(q + Vector((s * r * .8, -.02, 0)), (r * .75, .012, r * .5), ton(misch(GRUEN, GRUEN2, R.random()), .2), 5, 2)
        if R.random() < .4: bluete(F, q + Vector((0, -.04, 0)), .034, BLUETEN[R.randrange(5)])


def laterne(F, o, g=1.0, licht=WARM):
    x, y, z = o; F.schlauch([(x, y, z), (x, y, z - .08 * g)], .012 * g, EISEN2, 6)
    F.schlauch([(x, y, z - .08 * g), (x, y, z - .13 * g), (x, y, z - .15 * g)], [.02 * g, .085 * g, .09 * g], EISEN, 8, GLANZ)
    F.schlauch([(x, y, z - .15 * g), (x, y, z - .34 * g)], .058 * g, licht, 8, LICHT); F.schlauch([(x, y, z - .34 * g), (x, y, z - .38 * g)], .08 * g, EISEN, 8, GLANZ)
    for i in range(4): w = i * 1.571 + .4; F.schlauch([(x + math.cos(w) * .075 * g, y + math.sin(w) * .075 * g, z - .15 * g), (x + math.cos(w) * .075 * g, y + math.sin(w) * .075 * g, z - .35 * g)], .008 * g, EISEN2, 4)


# ---------------------------------------------------------------- Dachgarten
def gondel():
    F = Form(); h = 1.0; dielen(F, h, -.95, 1.35)
    F.kasten((0, .2, -.17), (2 * h - .12, 2.1, .12), HOLZ2, .02)
    for x in (-.7, 0, .7): F.kasten((x, .2, -.27), (.12, 2.2, .12), HOLZ3, .02)
    # Blumenkästen vorn unter der Kante, hinten ein Geländer aus Tau
    F.kasten((0, -1.06, -.24), (1.9, .24, .26), ton(HOLZ2), .03); F.kasten((0, -1.06, -.115), (1.8, .18, .04), HOLZ3, 0)
    for i in range(34): F.kugel((R.uniform(-.9, .9), -1.06 + R.uniform(-.13, .08), -.12 + R.uniform(0, .05)), (R.uniform(.05, .09), .05, R.uniform(.03, .05)), ton(misch(GRUEN, GRUEN2, R.random()), .2), 7, 5)
    for i in range(20): bluete(F, (-.9 + 1.8 * i / 19, -1.12 + R.uniform(-.04, .04), -.10 + R.uniform(-.06, .03)), R.uniform(.034, .05), BLUETEN[(i * 3) % 5])
    for x, l in ((-.88, .75), (-.55, .45), (-.2, .62), (.25, .40), (.6, .70), (.9, .52)): ranke(F, (x, -1.17, -.18), l)
    for x in (-.94, 0, .94): F.schlauch([(x, 1.28, -.2), (x, 1.28, .78)], .045, HOLZ2, 8); F.kugel((x, 1.28, .82), .062, MESSING, 10, 7, GLANZ)
    for a in (-.94, 0): seil(F, (a, 1.28, .68), (a + .94, 1.28, .68), .02, .06); seil(F, (a, 1.28, .38), (a + .94, 1.28, .38), .016, .05)
    # Bügel nach hinten oben zum Tragseil, daran die Laufrollen
    for s in (-1, 1):
        F.schlauch([(s * .80, 1.34, -.2), (s * .80, 1.42, 1.3), (s * .55, 1.44, 2.5), (s * .22, 1.45, 3.15)], [.05, .045, .04, .04], EISEN, 8, GLANZ)
        F.schlauch([(s * .80, 1.42, .95), (s * .98, 1.36, 1.10), (s * .92, 1.28, 1.24), (s * .80, 1.30, 1.2)], .016, MESSING, 6, GLANZ); laterne(F, (s * .93, 1.24, 1.16), .9)
    F.kasten((0, 1.45, 3.2), (.95, .10, .16), EISEN, .03, GLANZ)
    for s in (-1, 1): F.schlauch([(s * .34, 1.38, 3.36), (s * .34, 1.52, 3.36)], .13, MESSING, 14, GLANZ, quer=(1, 0, 0)); F.schlauch([(s * .34, 1.36, 3.36), (s * .34, 1.54, 3.36)], .04, EISEN2, 8, GLANZ, quer=(1, 0, 0))
    F.kasten((0, 1.36, 2.55), (.44, .04, .30), ROT, .02); F.kasten((0, 1.335, 2.55), (.34, .02, .05), WEISS, 0)
    return F


def ballon():
    """Korb. Die Hülle ist ein eigenes Teil, damit sie weich schaukelt."""
    F = Form(); h = 1.2; dielen(F, h, -.75, .95, .09, HOLZ, 7)
    for k in range(9):           # geflochtener Korb
        z = -.10 - k * .085; e = .02 * math.sin(k * .7) + .015 * k; n = 52
        ring = []
        for i in range(n + 1):
            w = i / n * 2 * math.pi; c, s = math.cos(w), math.sin(w); q = lambda v: math.copysign(abs(v) ** .45, v); aus = .022 * (1 if (i + k) % 2 else -1)
            ring.append((q(c) * (h - .04 - e + aus), .10 + q(s) * (.80 - e + aus), z))
        F.schlauch(ring, .046, ton(misch(SEIL, HOLZ, .25 + .2 * (k % 2)), .06), 6)
    F.kasten((0, .1, -.86), (2.0, 1.3, .08), HOLZ3, .02)
    for i in range(29): w = i / 28 * 2 * math.pi; q = lambda v: math.copysign(abs(v) ** .45, v); F.kugel((q(math.cos(w)) * h * .985, .10 + q(math.sin(w)) * .83, -.05), (.065, .065, .055), ROT2 if i % 2 else farbe("#d8b070"), 7, 5)
    for s in (-1, 1):
        for y in (.90, ): F.schlauch([(s * 1.08, y, -.1), (s * 1.02, y, 1.0), (s * .62, y, 2.35)], .032, HOLZ2, 7)
        for i in range(3):       # Sandsäcke
            x = s * (.32 + i * .33); F.schlauch([(x, -.74, -.12), (x, -.78, -.3)], .012, SEIL, 5); F.kugel((x, -.80, -.42), (.10, .09, .14), ton(farbe("#b48a56")), 9, 7); F.schlauch([(x, -.80, -.27), (x, -.80, -.31)], .05, ROT2, 7)
    F.kasten((0, .9, 2.38), (1.34, .10, .08), EISEN, .02, GLANZ); F.schlauch([(0, .9, 2.4), (0, .9, 2.62), (0, .9, 2.72)], [.16, .16, .22], MESSING, 14, GLANZ); F.schlauch([(0, .9, 2.72), (0, .9, 2.95), (0, .9, 3.25)], [.13, .16, .01], ORANGE, 10, LICHT)
    laterne(F, (-1.02, -.70, -.02), 1.0); laterne(F, (1.02, -.70, -.02), 1.0)
    for i in range(9): x = -1.05 + i * .2625; F.teil([(x - .10, -.79, -.16), (x + .10, -.79, -.16), (x, -.83, -.40), (x - .10, -.76, -.16), (x + .10, -.76, -.16), (x, -.80, -.40)], [(0, 2, 1), (3, 4, 5), (0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)], BLUETEN[i % 5])
    return F


def huelle():
    F = Form(); n, m = 48, 22; P, C, f = [], [], []; bunt = [farbe("#c93a2e"), farbe("#f0c25a"), farbe("#2f7f86"), farbe("#f3e6cc")]
    for j in range(m + 1):
        t = j / m; r = 2.75 * math.sin(math.pi * min(1, .12 + t * .88)) ** .72 * (1 - .22 * (1 - t) ** 2); z = 3.7 + 6.0 * (1 - math.cos(math.pi * t * .5) ** 1.15 if t < 1 else 1); r = max(r, .02) if t < 1 else .02
        for i in range(n):
            w = i / n * 2 * math.pi; k = 1 + .045 * abs(math.sin(w * 6)); P.append((math.cos(w) * r * k, 1.0 + math.sin(w) * r * k, z)); g = int(i / n * 12) % 4; c = bunt[g] if not .52 < t < .64 else (bunt[3] if (i // 2) % 2 else bunt[0]); C.append(misch(c, (.02, .02, .05), .25 * (1 - t)))
    for j in range(m):
        for i in range(n): a, b = j * n + i, j * n + (i + 1) % n; f.append((a, b, b + n, a + n))
    f += [tuple(range(n))[::-1], tuple(m * n + i for i in range(n))]; F.teil(P, f, C)
    F.schlauch(kreis((0, 1.0, 3.72), .95, 24), .05, HOLZ2, 6)
    for i in range(8): w = i * .785 + .39; F.schlauch([(math.cos(w) * .6, .95 + math.sin(w) * .10, 2.42), (math.cos(w) * .92, 1.0 + math.sin(w) * .92, 3.72)], .014, SEIL, 5)
    return F


# ---------------------------------------------------------------- Leuchtturm
def boot():
    F = Form(); n = 26; h = 1.25
    def spant(x):
        t = min(1, abs(x) / 1.62); b = .82 * (1 - t ** 3.2) ** .7 + .02; return b, .74 * (1 - .35 * t ** 3), .16 * t ** 2.5
    R_, C = [], []
    for i in range(n + 1):
        x = -1.60 + 3.20 * i / n; b, tief, auf = spant(x); ring = []; cc = []
        for j in range(17): w = math.pi * j / 16; y = -math.cos(w) * b; z = .02 + auf - math.sin(w) ** .75 * tief; ring.append((x, y + .15, z)); s = -z / .74; cc.append(ROT2 if s > .60 else WEISS if s > .52 else ton(farbe("#e8632a"), .03) if s > .16 else WEISS)
        for j in range(16, -1, -1): w = math.pi * j / 16; y = -math.cos(w) * max(.01, b - .06); ring.append((x, y + .15, .02 + auf - min(.10, math.sin(w) * tief))); cc.append(HOLZ2)
        R_.append(ring); C += cc
    F.ringe(R_, C)
    for i in range(8): y = -.55 + i * .2; b = .98 * (1 - (abs(y - .15) / .95) ** 3); F.kasten((0, y, -.05), (min(2.5, 2.9 * b), .185, .09), ton(misch(HOLZ, WEISS, .15)), .012)
    for s in (-1, 1): F.schlauch([(x := -1.58 + 3.16 * i / 24, .15 + s * (spant(x)[0] + .012), .035 + spant(x)[2]) for i in range(25)], .045, HOLZ, 7)
    for i in range(7):           # Greifleine mit Korken
        a, b = -1.2 + i * .343, -1.2 + (i + 1) * .343; seil(F, (a, .15 - spant(a)[0] - .05, -.10), (b, .15 - spant(b)[0] - .05, -.10), .018, .09, WEISS, 8); F.kugel(((a + b) / 2, .11 - spant((a + b) / 2)[0], -.185), (.055, .035, .035), ROT, 7, 5)
    for s in (-1, 1):
        F.schlauch(kreis((s * .62, .15 - spant(.62)[0] - .06, -.33), .15, 18, "y"), .045, WEISS, 8)
        for k in range(4): w = k * 90 + 25; F.schlauch(kreis((s * .62, .15 - spant(.62)[0] - .06, -.33), .15, 4, "y", w, w + 40), .049, ROT, 8)
        F.schlauch([(s * 1.38, .15, -.1), (s * 1.38, .15, .42), (s * 1.30, .28, .55)], .035, EISEN, 8, GLANZ); F.schlauch(kreis((s * 1.38, .20, .60), .075, 12, "y"), .02, MESSING, 6, GLANZ); laterne(F, (s * 1.60, .02, .52), 1.05)
    F.schlauch([(-1.1, .80, .10), (1.15, .86, .14)], .026, HOLZ, 7); F.kasten((1.25, .88, .15), (.44, .03, .15), HOLZ, .01)
    return F


def kran():
    """Ausleger am Turm. Er hält die Seile beider Boote hoch über dem Bild fest."""
    F = Form(); F.schlauch([(0, 4.6, -5.2), (0, 4.6, 0), (0, 4.6, 1.6)], [.30, .24, .16], WEISS, 14, GLANZ)
    for z in (-4.2, -2.6, -1.0): F.schlauch([(0, 4.6, z), (0, 4.6, z + .7)], .285, ROT, 14, GLANZ)
    laterne(F, (0, 4.25, 1.5), 2.2)
    for s in (-1, 1):
        F.schlauch([(s * .1, 4.6, 1.4), (s * 4.3, 2.0, .05)], .035, EISEN2, 6)
        F.schlauch([(0, 4.6, -.02), (s * 1.2, 4.6, 0)], .12, EISEN, 8, GLANZ); F.schlauch([(0, 4.6, -2.0), (s * 1.2, 4.6, -1.6)], .06, EISEN, 8, GLANZ)
        F.schlauch([(s * 1.2, 4.6, 0), (s * 5.9, .85, 0)], .10, EISEN, 8, GLANZ); F.schlauch([(s * 1.2, 4.6, -1.6), (s * 4.3, 2.1, -.05)], .06, EISEN, 8, GLANZ)
        for x in (3.0, 5.6): F.schlauch([(s * x, .78, 0), (s * x, .92, 0)], .22, MESSING, 14, GLANZ, quer=(1, 0, 0))
        F.schlauch([(s * 2.8, .85, 0), (s * 5.9, .85, 0)], .08, EISEN, 8, GLANZ)
    return F


def steg():
    F = Form(); h = 1.3
    for i in range(17): y = -.85 + i * .39; F.kasten((0, y, -.03), (2 * h - .16, .05, .06), EISEN, .008, GLANZ)
    for i in range(14): F.kasten((-h + .1 + i * (2 * h - .2) / 13, 2.2, -.035), (.028, 6.2, .05), STAHL, 0, GLANZ)
    for s in (-1, 1): F.kasten((s * (h - .06), 2.2, -.09), (.12, 6.3, .18), ROT, .02)
    F.kasten((0, -.92, -.09), (2 * h, .12, .18), ROT, .02)
    for i in range(7): F.kasten((-h + .19 + i * .37, -.985, -.09), (.17, .012, .15), WEISS, 0)
    for s in (-1, 1):            # Geländer erst hinter der Kampfebene
        for y in (1.25, 2.6, 4.0): F.schlauch([(s * (h - .06), y, 0), (s * (h - .06), y, .92)], .028, WEISS, 7); F.kugel((s * (h - .06), y, .95), .045, MESSING, 8, 6, GLANZ)
        for z in (.45, .88): F.schlauch([(s * (h - .06), 1.25, z), (s * (h - .06), 5.2, z)], .022, WEISS, 7)
        F.schlauch([(s * (h - .2), -.6, -.18), (s * (h - .35), 2.6, -1.25), (s * (h - .35), 5.2, -1.6)], .055, EISEN, 8, GLANZ); laterne(F, (s * (h - .06), -.86, -.18), 1.25)
        F.schlauch([(s * (h - .06), 1.25, .9), (s * (h - .06), 1.18, 1.35), (s * (h - .06), 1.0, 1.42)], .022, EISEN, 6, GLANZ); laterne(F, (s * (h - .06), 1.0, 1.42), 1.1)
    return F


# ---------------------------------------------------------------- Traummond: Mobile über dem Kinderbett
def faden(F, orte, hoch=11): 
    for x, y, z in orte: F.schlauch([(x, y, z), (x * .5, y, hoch * .55), (x * .12, y, hoch)], .016, GOLD, 5); F.kugel((x, y, z + .03), .05, HOLZ, 8, 6)


def naht(F, bahn, c=CREME):
    for a, b in list(zip(bahn, bahn[1:]))[::2]: F.schlauch([a, b], .016, c, 5)


def kissen(F, umriss, dick, c, c2):
    """Pralles, liegendes Kissen: oben flach, damit man darauf steht."""
    n = len(umriss); M = Vector((0, .1, 0)); P, C, f = [], [], []; lagen = ((.90, 0), (.97, -.03), (1.0, -.10), (1.0, -dick * .55), (.93, -dick * .86), (.72, -dick))
    for g, z in lagen:
        for x, y in umriss: P.append((x * g, .1 + y * g, z)); C.append(misch(c, c2, min(1, -z / dick)))
    for j in range(len(lagen) - 1):
        for i in range(n): a, b = j * n + i, j * n + (i + 1) % n; f.append((a, b, b + n, a + n))
    for j, z in ((0, 0), (len(lagen) - 1, -dick)):
        k = len(P); P.append((0, .1, z)); C.append(misch(c, CREME, .15) if j == 0 else c2)
        for i in range(n): f.append((k, j * n + i, j * n + (i + 1) % n))
    F.p += [Vector(p) for p in P[:0]]; F.teil(P, f, C); naht(F, [(x * .995, .1 + y * .995, -.045) for x, y in umriss + umriss[:1]])


def wolke():
    F = Form(); F.kasten((0, .1, -.08), (2.02, 1.5, .16), misch(CREME, BLAU, .08), .07)
    for x, y, z, r in ((-.85, -.35, -.26, .34), (-.45, -.55, -.34, .40), (.05, -.62, -.36, .43), (.50, -.52, -.33, .39), (.88, -.30, -.25, .33), (-.7, .6, -.3, .4), (0, .8, -.34, .45), (.7, .6, -.3, .4), (-.25, -.3, -.52, .36), (.32, -.25, -.50, .36)): F.kugel((x, y, z), (r, r, r * .74), ton(misch(CREME, (.55, .66, .95), .28), .04), 16, 11)
    for s in (-1, 1): F.kugel((s * .22, -1.035, -.33), (.035, .02, .045), DUNKEL, 8, 6); F.kugel((s * .42, -.965, -.42), (.075, .03, .045), ROSA, 8, 6)
    F.schlauch([(-.09, -1.045, -.42), (0, -1.05, -.46), (.09, -1.045, -.42)], .014, DUNKEL, 5)
    for i, x in enumerate((-.6, -.2, .2, .6)):      # Regentropfen aus Glas
        l = .28 + .14 * (i % 2); F.schlauch([(x, -.35, -.62), (x, -.35, -.62 - l)], .009, GOLD, 4); F.schlauch([(x, -.35, -.62 - l), (x, -.35, -.72 - l), (x, -.35, -.80 - l), (x, -.35, -.84 - l)], [.008, .045, .055, .015], farbe("#7fc4ff"), 9, LICHT if i % 2 else GLANZ)
    faden(F, [(-.95, .75, 0), (.95, .75, 0)]); return F


def stern():
    """Oben ein gelbes Polster zum Stehen, darunter der große lachende Stern."""
    F = Form(); gelb, dunkel = farbe("#f6c84c"), farbe("#d08a2a"); F.kasten((0, .1, -.06), (2.1, 1.1, .12), misch(gelb, CREME, .35), .05)
    for i in range(12): F.schlauch([(-1.0 + i * .182, -.46, -.10), (-1.0 + i * .182, -.47, -.16)], .035, gelb if i % 2 else CREME, 6)
    n = 60; Q, C = [], []
    for j in range(9):           # prall gestopft, in der Mitte dick
        w = math.pi * j / 8; tief = -math.cos(w) * .34; g = math.sin(w) ** .55 if 0 < j < 8 else .03; ring = []
        for i in range(n):
            a = i / n * 2 * math.pi; q = abs(((a / (2 * math.pi / 5)) % 1) * 2 - 1); r = (.62 + .46 * q ** 1.7) * g; ring.append((math.sin(a) * r * 1.05, .05 + tief, -.84 + math.cos(a) * r * .92))
        Q.append(ring); C.append(misch(gelb, dunkel, .5 * (j / 8)))
    F.ringe(Q, C)
    for s in (-1, 1):
        F.kugel((s * .20, -.27, -.76), (.055, .03, .075), DUNKEL, 10, 7, GLANZ); F.kugel((s * .185, -.297, -.735), .016, WEISS, 6, 4); F.kugel((s * .38, -.24, -.90), (.085, .03, .055), ROSA, 9, 6)
        F.schlauch([(s * .75, -.1, -.1), (s * .75, -.1, -.95)], .01, GOLD, 4); F.kugel((s * .75, -.1, -1.03), .095, MESSING, 12, 8, GLANZ)
    F.schlauch([(-.13, -.285, -.90), (-.07, -.295, -.96), (0, -.30, -.98), (.07, -.295, -.96), (.13, -.285, -.90)], .02, DUNKEL, 6)
    faden(F, [(-.95, .5, 0), (.95, .5, 0)]); return F


def flieger():
    """Doppeldecker aus Holz, auf dem oberen Flügel steht man."""
    F = Form(); F.kasten((0, .1, -.05), (2.1, .82, .10), ROT, .04); F.kasten((0, .1, -.62), (1.9, .74, .08), farbe("#2e78b8"), .035)
    for s in (-1, 1):
        for y in (-.18, .36): F.schlauch([(s * .72, y, -.08), (s * .72, y, -.6)], .026, HOLZ, 7)
        F.schlauch([(s * .72, -.18, -.1), (s * .28, -.18, -.58)], .010, GOLD, 4); F.schlauch(kreis((s * .86, -.33, -.05), .10, 14, "y"), .018, CREME, 5)
    F.schlauch([(0, -.72, -.38), (0, -.62, -.38), (0, .1, -.38), (0, .9, -.34), (0, 1.5, -.28)], [.17, .24, .25, .17, .06], [GOLD, GOLD, ton(GOLD, .05), GOLD, GOLD], 16); F.kasten((0, 1.45, -.24), (.80, .26, .05), ROT, .02); F.kasten((0, 1.48, -.08), (.05, .26, .32), ROT, .02)
    F.kugel((0, -.78, -.38), .075, ROT, 10, 7, GLANZ)
    for w in (25, 145, 265): a = math.radians(w); F.schlauch([(0, -.79, -.38), (math.cos(a) * .22, -.80, -.38 + math.sin(a) * .22), (math.cos(a) * .42, -.79, -.38 + math.sin(a) * .42)], [(.02, .012), (.055, .012), (.02, .008)], HOLZ, 8, quer=(-math.sin(a), 0, math.cos(a)))
    for s in (-1, 1): F.schlauch([(s * .30, -.15, -.62), (s * .34, -.15, -.80)], .02, HOLZ2, 6); F.schlauch([(s * .31, -.15, -.86), (s * .39, -.15, -.86)], .12, HOLZ3, 12, quer=(0, 1, 0))
    faden(F, [(-.95, .42, 0), (.95, .42, 0)]); return F


def sichel():
    """Schlafende Mondsichel, liegt wie eine Wiege."""
    F = Form(); n = 34; Q, C = [], []; gold = farbe("#ffd873")
    for i in range(n + 1):
        w = math.radians(-172 + 164 * i / n); t = abs(i / n * 2 - 1); d = .46 * (1 - t ** 2.2) + .03; r = 1.52
        m = Vector((math.cos(w) * (r - d * .5), .1, .70 + math.sin(w) * (r - d * .5) * 1.0)); q = Vector((math.cos(w), 0, math.sin(w)))
        Q.append([m + q * math.cos(a) * d * .52 + Vector((0, math.sin(a) * (.62 * (1 - t ** 3) + .05), 0)) for a in (2 * math.pi * j / 16 for j in range(16))]); C.append(misch(gold, farbe("#e88f2c"), .35 * t))
    F.ringe(Q, C); F.kasten((0, .1, -.05), (2.26, 1.05, .10), misch(CREME, BLAU, .55), .045)
    for i in range(9): F.kasten((-1.0 + i * .25, .1, .001), (.055, 1.03, .008), CREME, 0)
    for i in range(13): F.schlauch([(-1.08 + i * .18, -.44, -.06), (-1.08 + i * .18, -.45, -.17)], .017, CREME, 5)
    for s in (-1, 1): F.schlauch([(s * .30 + x, -.55 + .015 * abs(x) * 10, -.36 - .05 * (1 - (x / .10) ** 2)) for x in (-.10, -.05, 0, .05, .10)], .017, DUNKEL, 5); F.kugel((s * .50, -.50, -.46), (.09, .03, .05), farbe("#ff9a6a"), 8, 6)
    F.schlauch([(-.07, -.555, -.52), (0, -.56, -.55), (.07, -.555, -.52)], .015, DUNKEL, 5)
    F.schlauch([(-1.42, .1, .62), (-1.62, .05, .42), (-1.66, .0, .10)], [.14, .10, .03], BLAU, 10); F.kugel((-1.66, 0, .02), .085, CREME, 10, 7)
    faden(F, [(-1.47, .1, .50), (1.47, .1, .50)]); return F


# ---------------------------------------------------------------- Trägerschiff
def drohne():
    F = Form(); h = 1.0
    F.kasten((0, .15, -.09), (2 * h, 1.9, .18), STAHL, .05, GLANZ); F.kasten((0, .15, .001), (1.7, 1.6, .012), DUNKEL, 0)
    for i in range(7): x = -.78 + i * .26; F.teil([(x - .10, -.806, -.16), (x + .03, -.806, -.16), (x + .13, -.806, -.02), (x, -.806, -.02), (x - .10, -.80, -.16), (x + .03, -.80, -.16), (x + .13, -.80, -.02), (x, -.80, -.02)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], GELB)
    F.kasten((0, .15, -.34), (1.25, 1.2, .36), STAHL2, .08, GLANZ); F.kasten((0, -.47, -.34), (.72, .06, .17), DUNKEL, .03, GLANZ)
    for x in (-.20, .20): F.kugel((x, -.50, -.34), (.075, .03, .055), TUERKIS, 10, 7, LICHT)
    for s in (-1, 1):
        for y in (-.35, .75):
            F.schlauch([(s * .6, y, -.30), (s * 1.12, y, -.36), (s * 1.38, y, -.34)], [.07, .06, .06], STAHL2, 8, GLANZ); F.schlauch([(s * 1.62, y, -.10), (s * 1.62, y, -.16), (s * 1.62, y, -.34), (s * 1.62, y, -.42), (s * 1.62, y, -.60)], [.12, .24, .27, .19, .29], [STAHL2, STAHL2, STAHL, DUNKEL, DUNKEL], 16, GLANZ); F.schlauch([(s * 1.62, y, -.585), (s * 1.62, y, -.612)], .235, TUERKIS, 16, LICHT)
            F.schlauch(kreis((s * 1.62, y, -.25), .272, 24), .016, TUERKIS, 5, LICHT)
        F.kasten((s * .97, .15, .015), (.05, 1.7, .03), TUERKIS, 0, LICHT)
    for s in (-1, 1): F.schlauch([(s * .5, .15, -.5), (s * .42, .15, -.78)], .02, EISEN2, 6)
    F.kasten((0, .15, -1.05), (1.0, .8, .55), farbe("#a34a24"), .03)
    for x in (-.35, 0, .35): F.kasten((x, .15, -1.05), (.06, .83, .57), farbe("#6d2f18"), .01)
    F.kasten((0, -.265, -1.05), (.46, .012, .20), CREME, 0); return F


def dock():
    """Andockplattform mit Sonnensegeln und Triebwerken."""
    F = Form(); h = 1.5
    achteck = lambda r1, r2, z: [(sx * x, .25 + sy * y, z) for sx, sy, x, y in ((1, -1, r1 * .72, r2), (1, -1, r1, r2 * .55), (1, 1, r1, r2 * .55), (1, 1, r1 * .72, r2), (-1, 1, r1 * .72, r2), (-1, 1, r1, r2 * .55), (-1, -1, r1, r2 * .55), (-1, -1, r1 * .72, r2))]
    F.ringe([achteck(h, 1.25, 0), achteck(h + .05, 1.29, -.06), achteck(h + .05, 1.29, -.22), achteck(h - .25, 1.0, -.42), achteck(h - .7, .6, -.62)], [STAHL, STAHL2, STAHL, STAHL, DUNKEL], GLANZ)
    F.schlauch(kreis((0, .25, .004), .86, 32), (.05, .008), GELB, 6, quer=(0, 0, 1)); F.kasten((0, .25, .003), (.12, .9, .008), WEISS, 0); F.kasten((0, .25, .004), (.6, .12, .008), WEISS, 0)
    for i in range(12): w = i * .5236; F.kugel((math.cos(w) * 1.12, .25 + math.sin(w) * .98, .005), (.04, .04, .025), TUERKIS if i % 2 else ORANGE, 8, 5, LICHT)
    F.kasten((0, -1.05, -.14), (1.7, .03, .06), TUERKIS, 0, LICHT)
    for s in (-1, 1):
        F.schlauch([(s * 1.5, .5, -.2), (s * 1.95, .5, -.2)], .07, STAHL2, 8, GLANZ)
        F.kasten((s * 2.75, .5, -.2), (1.55, 1.0, .05), farbe("#1c3f86"), .01, GLANZ)
        for i in range(6): F.kasten((s * (2.02 + i * .29), .5, -.17), (.03, 1.02, .03), STAHL2, 0, GLANZ)
        for y in (0, .5, 1.0): F.kasten((s * 2.75, y, -.17), (1.58, .03, .03), STAHL2, 0, GLANZ)
        F.schlauch([(s * .75, .25, -.45), (s * .80, .25, -.72), (s * .82, .25, -.95)], [.14, .16, .24], DUNKEL, 14, GLANZ); F.schlauch([(s * .82, .25, -.93), (s * .82, .25, -.96)], .20, TUERKIS, 14, LICHT)
        F.schlauch([(s * 1.05, 1.2, -.05), (s * 1.05, 1.2, .72)], .022, STAHL2, 6, GLANZ); F.kugel((s * 1.05, 1.2, .76), .055, ORANGE, 8, 6, LICHT)
    F.schlauch([(-1.05, 1.2, .60), (1.05, 1.2, .60)], .018, STAHL2, 6, GLANZ); F.kugel((0, .25, -.66), (.35, .35, .16), DUNKEL, 14, 8, GLANZ); return F


# ---------------------------------------------------------------- Burgruine
BRUCH = [farbe(h) for h in ("#a39a86", "#958c7b", "#b0a58d", "#878274")]
def bruchstein(F, m, g, dreh=None): F.kasten(m, g, ton(R.choice(BRUCH), .14), .035, dreh=dreh, wackel=.025, rnd=R)


def brocken(F, h, vorn, hinten, tief):
    """Schwebendes Stück Burg: oben Platten mit Moos, unten abgebrochener Fels."""
    x = -h
    while x < h - .05:
        b = min(R.uniform(.45, .75), h - x)
        y = vorn
        while y < hinten - .05: t = min(R.uniform(.5, .8), hinten - y); F.kasten((x + b / 2, y + t / 2, -.11), (b - .02, t - .02, .22), ton(misch(R.choice(BRUCH), GRUEN2, R.choice((0, 0, .45)))), .03, rnd=R); y += t
        x += b
    ringe = [[(math.cos(6.2832 * j / 14) * h * .97 * k * R.uniform(.88, 1.08), (vorn + hinten) / 2 + math.sin(6.2832 * j / 14) * (hinten - vorn) * .48 * k * R.uniform(.88, 1.08), -.18 - z) for j in range(14)] for k, z in ((1, 0), (.86, tief * .3), (.55, tief * .6), (.30, tief * .85), (.05, tief))]
    F.ringe(ringe, [ton(misch(BRUCH[3], DUNKEL, .25 + .4 * R.random()), .2) for _ in range(70)])
    for i in range(int(h * 26)): F.kasten((R.uniform(-h, h), vorn - .02, -.05 - R.random() ** 2 * .8), (R.uniform(.08, .16), .02, R.uniform(.08, .16)), ton(misch(GRUEN, GRUEN2, R.random() * .6), .2), 0, dreh=Matrix.Rotation(R.uniform(0, 1.5), 3, "Y"))


def stein():
    F = Form(); brocken(F, 1.05, -.85, 1.1, .8)
    for s in (-.8, .8):
        for i in range(3 if s < 0 else 2): bruchstein(F, (s, .9, .2 + i * .36), (.38, .4, .35))
    return F


def turmstueck():
    F = Form(); brocken(F, 1.45, -.95, 1.6, 1.25)
    for z in range(5):
        for j in range(11):
            w = math.pi * (j + .5 * (z % 2)) / 10.5
            if z > 1 + 3 * abs(math.cos(w)) or (z in (1, 2) and abs(w - 1.571) < .3): continue
            bruchstein(F, (math.cos(w) * 1.25, .55 + math.sin(w) * .95, .2 + z * .4), (.3, .40, .39), Matrix.Rotation(w, 3, "Z"))
    return F


TEILE = (("gondel", gondel), ("ballon", ballon), ("huelle", huelle), ("boot", boot), ("kran", kran), ("steg", steg), ("wolke", wolke), ("stern", stern), ("flieger", flieger), ("sichel", sichel), ("drohne", drohne), ("dock", dock), ("stein", stein), ("turmstueck", turmstueck))
if __name__ == "__main__":
    leeren(); bilder = "bilder" in sys.argv
    for i, (n, f) in enumerate(TEILE):
        o = f().netz(n, kante=44, schatten=.6, strahlen=20)
        if bilder: o.location = ((i % 5) * 5.4 + (0 if n != "huelle" else -5.4), 0, -(i // 5) * 5.5)
    if not bilder: ausgeben("etagen")
    else:
        studio(1800, 1300, 24); kamera((11, -40, -1), (11, 0, -4.6), 46); bild("etagen_vorn"); kamera((-6, -22, 4), (6, 0, -3), 40); bild("etagen_schraeg")
