"""Feuerdrache und Riesenadler der Burgruine. Aufruf: python blender/drache.py [bilder]

Beide haben ein Skelett, aber keine fertigen Bewegungen: `src/bild/drache.ts` schlägt die Flügel, schlängelt Hals und Schwanz und lenkt den Blick,
damit kein Flug dem anderen gleicht. Blick nach +X, Spannweite des Drachen etwa 17, des Adlers 9.
Vorbild für den Flügel ist ein Flughund: Oberarm nach oben, langer Unterarm, vom Handgelenk vier Finger, dazwischen dünne Haut mit Bögen am Rand.
UV1 trägt Länge und Umfang für die Schuppen, UV0 wie überall Verschattung und Material (0 Schuppen, 0.25 Flughaut oder Feder, 0.5 Horn, 1 Glut).
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(11)
RUECKEN, ROT, FLANKE, BAUCH = farbe("#2b2423"), farbe("#573229"), farbe("#754a35"), farbe("#ab9270")   # altes Kupfer und Rost, nicht knallrot
HAUT, HAUT2, KNOCHEN = farbe("#7e4a36"), farbe("#4a2c28"), farbe("#33221f")
HORN, HORNSPITZE, ZAHN = farbe("#2a1c20"), farbe("#c9a06a"), farbe("#f0e2c0")
GLUT, AUGE = farbe("#ff8a24"), farbe("#ffd23c")
FLUGHAUT = 0.25


def glatt(a, b, x):
    t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)


def ton(c, s=.08):
    k = 1 + R.uniform(-s, s); return tuple(min(1, x * k) for x in c)


class Tier(Form):
    """Form, die sich zu jedem Punkt auch die Lage der Schuppen merkt."""
    def __init__(self):
        super().__init__(); self.s = []

    def teil(self, *a, **k):
        r = super().teil(*a, **k); self.s += [(0, 0)] * (len(self.p) - len(self.s)); return r


def kette(gelenke, x):
    """Gewichte an der Stelle x einer Knochenkette. gelenke: [(anfang, name)], nach x geordnet."""
    n = len(gelenke)
    i = max([k for k in range(n) if gelenke[k][0] <= x] or [0])
    a = gelenke[i][0]; b = gelenke[i + 1][0] if i + 1 < n else a + 1.2
    t = (x - a) / (b - a)
    if t < .5 and i > 0: w = .5 + t; return {gelenke[i][1]: w, gelenke[i - 1][1]: 1 - w}
    if t > .5 and i + 1 < n: w = 1.5 - t; return {gelenke[i][1]: w, gelenke[i + 1][1]: 1 - w}
    return {gelenke[i][1]: 1}


def leib(F, stellen, gelenke, ton, seg, je=4, eck=2.0):
    """Leib in der Mittelebene aus Stellen (x, z, breit, hoch). Der Saum der Schuppen liegt am Bauch."""
    S = catmull(stellen, je); ringe, farben, gew, schup, lang = [], [], [], [], 0
    for i, (x, z, b, h) in enumerate(S):
        v, n = S[max(i - 1, 0)], S[min(i + 1, len(S) - 1)]
        t = Vector((n[0] - v[0], 0, n[1] - v[1])).normalized(); auf = Vector((-t.z, 0, t.x)); lang += math.hypot(x - v[0], z - v[1])
        ring = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; sa, ca = math.sin(a), -math.cos(a); e = 2 / eck
            ring.append(Vector((x, 0, z)) + Vector((0, math.copysign(abs(sa) ** e, sa) * b, 0)) + auf * (math.copysign(abs(ca) ** e, ca) * h))
            farben.append(ton(x, ca)); schup.append((lang, (j / seg) * 2 * math.pi * max(b, h)))
        ringe.append(ring); gew.append(kette(gelenke, x))
    n0 = len(F.p); F.ringe(ringe, farben, MATT, gew); F.s[n0:] = schup


def rohr(F, bahn, radien, farben, seg, gew, mat=MATT, eck=2.0, je=1):
    if je > 1:
        Q = catmull([(*b, *(r if isinstance(r, tuple) else (r, r))) for b, r in zip(bahn, radien)], je)
        n = len(bahn) - 1; gew = gew if isinstance(gew, dict) else [mische(gew[min(int(i / je), n - 1)], gew[min(int(i / je) + 1, n)], (i / je) - min(int(i / je), n - 1)) for i in range(len(Q))]
        farben = farben if isinstance(farben, tuple) else [misch(farben[min(int(i / je), n - 1)], farben[min(int(i / je) + 1, n)], (i / je) - min(int(i / je), n - 1)) for i in range(len(Q))]
        bahn, radien = [q[:3] for q in Q], [(q[3], q[4]) for q in Q]
    n0 = len(F.p); F.schlauch(bahn, radien, farben, seg, mat, gew, eck=eck); l = 0
    for i in range(len(bahn)):
        if i: l += (Vector(bahn[i]) - Vector(bahn[i - 1])).length
        for j in range(seg): F.s[n0 + i * seg + j] = (l, j / seg * 3.2) if mat == MATT else (0, 0)


def mische(a, b, t):
    aus = {k: g * (1 - t) for k, g in a.items()}
    for k, g in b.items(): aus[k] = aus.get(k, 0) + g * t
    return {k: g for k, g in aus.items() if g > .001}


def stachel(F, fuss, spitze, dick, gew, c=HORN, c2=HORNSPITZE, seg=5, krumm=None):
    a, b = Vector(fuss), Vector(spitze); m = (a + b) / 2 + Vector(krumm or (0, 0, 0))
    d = dick if isinstance(dick, tuple) else (dick, dick)
    F.wurst([a, m, b], [d, (d[0] * .68, d[1] * .68), (.004, .004)], [c, misch(c, c2, .35), c2], seg + 2, 2 if d[0] < .04 else 3, GLANZ, gew)


def beidseits(F, bau):
    """Baut die linke Seite und spiegelt sie an der Körpermitte."""
    n = len(F.p); bau(F); m = len(F.p); F.spiegeln(n, m)
    # `spiegeln` kippt an der X-Achse, hier liegt die Körpermitte aber auf der Y-Ebene
    for i in range(m - n): q = F.p[n + i]; F.p[m + i] = Vector((q.x, -q.y, q.z))
    F.s += F.s[n:m]


def spiegelname(w): return {k.replace(".L", ".R"): g for k, g in w.items()}


# ---------------------------------------------------------------- Drache
SCHULTER, ELLBOGEN, HANDGELENK = Vector((.95, .52, .42)), Vector((.05, 2.25, .95)), Vector((1.35, 4.35, 1.12))
FINGER = [[(1.35, 4.35, 1.12), (1.75, 6.6, 1.16), (.75, 8.9, .98)], [(1.35, 4.35, 1.12), (.45, 6.6, 1.12), (-1.55, 8.35, .86)],
          [(1.35, 4.35, 1.12), (-.45, 5.95, 1.04), (-2.9, 6.75, .74)], [(1.35, 4.35, 1.12), (-1.05, 4.72, .92), (-3.35, 4.62, .62)]]
HUEFTE = Vector((-1.75, .42, .12))
KNOTEN = [(-9.2, "schwanz7"), (-7.6, "schwanz6"), (-6.3, "schwanz5"), (-5.1, "schwanz4"), (-4.0, "schwanz3"), (-3.0, "schwanz2"), (-2.1, "schwanz1"),
          (-1.3, "becken"), (.0, "brust"), (1.45, "hals1"), (1.95, "hals2"), (2.45, "hals3"), (2.95, "hals4"), (3.45, "hals5"), (3.95, "kopf")]
# (x, z, halbe Breite, halbe Höhe)
LEIB = [(-9.9, -.05, .012, .015), (-8.8, -.10, .06, .07), (-7.4, -.14, .11, .12), (-6.0, -.13, .165, .18), (-4.7, -.09, .23, .25), (-3.5, -.05, .31, .34), (-2.4, -.01, .42, .46),
        (-1.5, .02, .52, .56), (-.5, .0, .56, .62), (.4, .0, .68, .78), (1.05, .10, .60, .72), (1.6, .30, .42, .50), (2.15, .56, .32, .37), (2.7, .80, .275, .31), (3.25, .98, .26, .285), (3.75, 1.06, .27, .28), (4.1, 1.06, .25, .25)]


def leibton(x, ca):
    """ca: -1 Bauch, 1 Rücken."""
    c = misch(FLANKE, ROT, glatt(-.35, .15, ca)); c = misch(c, RUECKEN, glatt(.35, .95, ca)); c = misch(BAUCH, c, glatt(-.86, -.58, ca))
    if x < -5: c = misch(c, RUECKEN, glatt(-5, -9, x) * .7)
    k = 1 + R.uniform(-.07, .07); return tuple(q * k for q in c)


def kopf(F):
    K, U = {"kopf": 1}, {"kiefer": 1}
    # Schädel als Ringe (x, halbe Breite, Oberkante, Unterkante): breite Jochbögen, eingezogene Schnauze, hochgezogene Nase
    def haut(St, w, ton, eck, seg=14):
        St = catmull(St, 5); ringe, farb, schup = [], [], []
        for x, b, o, u in St:
            m, h = (o + u) / 2, (o - u) / 2; ring = []
            for j in range(seg):
                a = 2 * math.pi * j / seg; sa, ca = math.sin(a), -math.cos(a); e = 2 / eck
                ring.append((x, math.copysign(abs(sa) ** e, sa) * b * (1 - .22 * max(0, ca)), m + math.copysign(abs(ca) ** e, ca) * h)); farb.append(ton(x, ca)); schup.append((x * 1.9, j / seg * 3.0))
            ringe.append(ring)
        n0 = len(F.p); F.ringe(ringe, farb, MATT, w); F.s[n0:] = schup
    ab = len(F.p); haut([(3.60, .245, 1.27, .78), (3.85, .27, 1.33, .84), (4.10, .33, 1.42, .86), (4.40, .37, 1.44, .92), (4.68, .30, 1.36, .95), (4.98, .215, 1.24, .95), (5.28, .185, 1.19, .94), (5.52, .175, 1.21, .95), (5.68, .12, 1.14, .98), (5.73, .03, 1.07, 1.02)], K,
         lambda x, ca: misch(misch(FLANKE, ROT, glatt(-.5, .1, ca)), RUECKEN, glatt(.2, .9, ca)), 2.35, 24)
    for s in (-1, 1):
        F.wurst([(4.16, s * .25, 1.38), (4.42, s * .315, 1.41), (4.66, s * .285, 1.345), (4.88, s * .20, 1.265), (5.10, s * .12, 1.23)], [(.06, .06), (.095, .07), (.075, .055), (.05, .04), .03], [RUECKEN, HORN, HORN, RUECKEN, RUECKEN], 12, 4, MATT, K)
        F.kugel((4.22, s * .27, 1.06), (.25, .115, .17), FLANKE, 14, 9, MATT, K); F.kugel((4.60, s * .25, 1.13), (.20, .07, .05), ROT, 12, 8, MATT, K)
        F.kugel((5.58, s * .10, 1.165), (.085, .062, .068), RUECKEN, 12, 8, MATT, K)
        F.wurst([(4.18, s * .19, 1.33), (4.08, s * .235, 1.45), (3.95, s * .29, 1.57)], [.17, .15, .11], [RUECKEN, RUECKEN, HORN], 12, 3, MATT, K)
    F.guss(ab, .023, 4, 3600)
    # Unterkiefer, leicht geöffnet
    haut([(3.95, .20, .98, .74), (4.25, .27, .93, .70), (4.60, .23, .84, .62), (5.00, .165, .74, .54), (5.35, .135, .67, .49), (5.52, .06, .63, .52)], U, lambda x, ca: misch(BAUCH, ROT, glatt(-.7, .3, ca)), 2.2, 18)
    # Rachen glüht
    F.schlauch([(4.05, 0, .92), (4.55, 0, .885), (5.15, 0, .80)], [(.17, .05), (.20, .05), (.10, .03)], [GLUT, GLUT, misch(GLUT, HAUT2, .6)], 8, LICHT, U, quer=(0, 1, 0))
    F.schlauch([(4.6, 0, .80), (5.0, 0, .82), (5.32, 0, .80)], [(.08, .03), (.07, .025), (.015, .01)], farbe("#a33024"), 6, GLANZ, U, quer=(0, 1, 0))
    for s in (-1, 1):
        # Zähne: oben größer, vorn zwei Fänge
        for i in range(8):
            x = 4.42 + i * .155; l = (.10, .14, .11, .15, .12, .17, .22, .16)[i]; b = .33 - .19 * glatt(4.4, 5.5, x)
            stachel(F, (x, s * b * .80, 1.03), (x - .035, s * b * .84, .965 - l), (.036, .028), K, farbe('#c98a6a'), ZAHN, 5, krumm=(.015, 0, 0))
        for i in range(6):
            x = 4.50 + i * .165; zz = .86 - (x - 4.4) * .19; b = .235 - .10 * glatt(4.5, 5.4, x)
            stachel(F, (x, s * b * .76, zz - .09), (x - .03, s * b * .86, zz + (.10, .12, .10, .13, .11, .18)[i]), (.032, .026), U, farbe('#c98a6a'), ZAHN, 5, krumm=(.012, 0, 0))
        # Augen unter schweren Brauen
        F.kugel((4.56, s * .275, 1.245), (.11, .062, .075), AUGE, 16, 10, LICHT, K); F.kugel((4.585, s * .318, 1.245), (.02, .022, .066), farbe("#1a0608"), 10, 7, GLANZ, K)
        F.wurst([(4.44, s * .30, 1.185), (4.57, s * .345, 1.165), (4.70, s * .27, 1.20)], [.012, .026, .012], RUECKEN, 8, 3, MATT, K)
        # Große Hörner schwingen nach hinten und an der Spitze wieder hoch
        H = catmull([(4.16, s * .20, 1.38, .115), (3.92, s * .30, 1.60, .105), (3.52, s * .44, 1.80, .088), (3.05, s * .56, 1.90, .064), (2.62, s * .60, 2.02, .036), (2.32, s * .56, 2.24, .004)], 6)
        F.schlauch([h[:3] for h in H], [h[3] * (1 + .07 * (i % 2)) for i, h in enumerate(H)], [misch(HORN, HORNSPITZE, glatt(.35, 1, i / len(H))) for i in range(len(H))], 12, GLANZ, K)
        stachel(F, (4.05, s * .30, 1.22), (3.42, s * .62, 1.30), .07, K, krumm=(0, s * .05, .02)); stachel(F, (4.08, s * .32, 1.04), (3.56, s * .60, .92), .055, K, krumm=(0, s * .04, -.03)); stachel(F, (4.12, s * .23, .80), (3.70, s * .42, .58), .048, U)
        # Hautkragen zwischen den Backenstacheln
        q = Vector((0, .008, 0)); L = [Vector((4.02, s * .30, 1.24)), Vector((3.48, s * .60, 1.29)), Vector((3.72, s * .52, 1.10)), Vector((3.60, s * .58, .93)), Vector((4.05, s * .31, 1.02))]
        F.teil([p - q for p in L] + [p + q for p in L], [(0, 1, 2), (0, 2, 4), (2, 3, 4), (5, 6, 7), (5, 7, 9), (7, 8, 9)], [HAUT2, HAUT, HAUT, HAUT, HAUT2] * 2, FLUGHAUT, K)
        F.kugel((5.645, s * .118, 1.165), (.022, .018, .022), GLUT, 5, 4, LICHT, K)
    for i in range(4): x = 4.98 + i * .15; stachel(F, (x, 0, 1.225 - i * .008), (x - .08, 0, 1.36 - i * .025), .032, K)
    for i in range(3): x = 5.42 - i * .3; stachel(F, (x, 0, .50 + i * .055), (x - .16, 0, .32 + i * .06), .035, U)


def fleisch(F):
    """Arme, Schenkel und Vorderbeine der linken Seite. Sie werden mit dem Rumpf zu einer Haut gegossen."""
    A, U, H = {"arm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    rohr(F, [(.55, .20, .20), SCHULTER, SCHULTER.lerp(ELLBOGEN, .45) + Vector((-.05, 0, -.02)), ELLBOGEN], [(.34, .40), (.29, .31), (.20, .22), (.135, .14)], [ROT, RUECKEN, RUECKEN, KNOCHEN], 10, [{"brust": 1}, {"brust": .45, "arm.L": .55}, A, {"arm.L": .5, "unterarm.L": .5}], je=3)
    rohr(F, [ELLBOGEN, ELLBOGEN.lerp(HANDGELENK, .3) + Vector((.05, 0, .02)), HANDGELENK], [.145, (.165, .17), .115], [KNOCHEN, RUECKEN, KNOCHEN], 9, [{"arm.L": .5, "unterarm.L": .5}, U, {"unterarm.L": .5, "hand.L": .5}], je=3)
    F.kugel(HANDGELENK, .155, KNOCHEN, 12, 8, MATT, H)
    F.kugel((.80, .42, .34), (.42, .30, .34), ROT, 14, 9, MATT, {"brust": .75, "arm.L": .25})
    beinfleisch(F)


def fluegel(F):
    """Linker Flügel (+Y). Der rechte entsteht durch Spiegeln."""
    A, U, H = {"arm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    stachel(F, HANDGELENK + Vector((.05, 0, .05)), HANDGELENK + Vector((.55, -.12, .30)), .075, H, krumm=(.02, 0, .10)); stachel(F, HANDGELENK, HANDGELENK + Vector((.42, .30, .02)), .055, H, krumm=(.03, 0, .06))
    stachel(F, ELLBOGEN, ELLBOGEN + Vector((-.42, .05, .16)), .07, U)
    def g(i, t):
        a, b = {f"finger{i + 1}a.L": 1}, {f"finger{i + 1}b.L": 1}
        return mische(a, b, glatt(.38, .62, t))
    def strahl(i, t):
        a, b, c = (Vector(q) for q in FINGER[i]); return a * (1 - t) ** 2 + (b * 2 - (a + c) * .5) * 2 * t * (1 - t) + c * t * t
    for i in range(4):
        n = 9; F.schlauch([strahl(i, k / (n - 1)) for k in range(n)], [.078 * (1 - .78 * k / (n - 1)) * (1.15 if k in (0, 4) else 1) for k in range(n)], [misch(KNOCHEN, HORN, k / n) for k in range(n)], 6, MATT, [g(i, k / (n - 1)) for k in range(n)])
        e = strahl(i, 1); stachel(F, e, e + (e - strahl(i, .9)).normalized() * .30 + Vector((0, 0, .02)), .03, g(i, 1), seg=4)
    def tuch(P, W, C, m, n):
        F.teil([P(a / m, t / n) for a in range(m + 1) for t in range(n + 1)], [(a * (n + 1) + t, a * (n + 1) + t + 1, (a + 1) * (n + 1) + t + 1, (a + 1) * (n + 1) + t) for a in range(m) for t in range(n)],
               [C(a / m, t / n) for a in range(m + 1) for t in range(n + 1)], FLUGHAUT, [W(a / m, t / n) for a in range(m + 1) for t in range(n + 1)])
    def hautton(a, t): return misch(misch(HAUT2, HAUT, math.sin(math.pi * a) * .75 + .15), HAUT2, .75 * glatt(.72, 1, t) + .35 * glatt(.25, 0, t))
    # Die äußere Sehne spannt eine schmale Vorhaut vor den ersten Finger
    for i in range(3):
        def P(a, t, i=i):
            q = t * (1 - .20 * math.sin(math.pi * a) ** .8); p = strahl(i, q).lerp(strahl(i + 1, q), a); p.z -= .30 * math.sin(math.pi * a) * t ** 1.3; return p
        tuch(P, lambda a, t, i=i: mische(g(i, t), g(i + 1, t), a), hautton, 9, 14)
    oben = lambda u: HANDGELENK.lerp(ELLBOGEN, u / .5) if u < .5 else ELLBOGEN.lerp(SCHULTER, (u - .5) / .5)
    def armw(u): return mische(H, U, glatt(0, .12, u)) if u < .3 else mische(U, A, glatt(.4, .6, u)) if u < .8 else mische(A, {"brust": 1}, glatt(.85, 1, u) * .6)
    def P(u, v):
        spitze = strahl(3, 1); p = oben(u).lerp(spitze.lerp(HUEFTE, u), v * (1 - .24 * math.sin(math.pi * min(1, u * 1.05)) ** .9)); s = (1 - u) ** 4; p = p.lerp(strahl(3, v), s); p.z -= .34 * math.sin(math.pi * u) * math.sin(math.pi * min(1, v * .75)); return p
    tuch(P, lambda u, v: mische(mische(armw(u), mische({"finger4b.L": 1}, {"becken": 1}, glatt(.1, 1, u)), glatt(0, 1, v)), g(3, v), (1 - u) ** 3), lambda u, v: hautton(.2 + u * .6, v), 14, 14)
    # Vorderer Hautsaum zwischen Schulter und Handgelenk
    tuch(lambda u, v: oben(u).lerp(HANDGELENK.lerp(Vector((1.35, .55, .40)), u), v * .92) , lambda u, v: mische(armw(u), mische(H, {"brust": 1}, u), v * .8), hautton, 8, 3)


def beinfleisch(F):
    B, S, Z = {"bein.L": 1}, {"schenkel.L": 1}, {"fuss.L": 1}
    rohr(F, [(-1.10, .26, .04), (-1.45, .52, -.20), (-1.95, .62, -.50), (-2.35, .60, -.62)], [(.36, .42), (.37, .42), (.24, .27), .15], [ROT, FLANKE, ROT, RUECKEN], 14, [{"becken": 1}, {"becken": .3, "bein.L": .7}, B, {"bein.L": .5, "schenkel.L": .5}], je=4)
    rohr(F, [(-2.35, .60, -.62), (-2.60, .59, -.55), (-3.0, .57, -.49), (-3.42, .56, -.47)], [.15, (.155, .165), .10, (.13, .10)], [RUECKEN, ROT, ROT, RUECKEN], 12, [{"bein.L": .5, "schenkel.L": .5}, S, S, Z], je=3)
    rohr(F, [(1.05, .34, -.30), (.88, .50, -.52), (.72, .62, -.74), (.98, .60, -1.0)], [.20, .15, .105, .085], [ROT, ROT, RUECKEN, RUECKEN], 10, [{"brust": 1}, {"klaue.L": .8, "brust": .2}, {"klaue.L": 1}, {"klaue.L": 1}], je=3)


def bein(F):
    Z = {"fuss.L": 1}
    for q, w in ((-.10, -.16), (0, -.02), (.10, .13)):
        F.wurst([(-3.40, .56 + q * .8, -.46), (-3.58, .56 + q + w * .3, -.42), (-3.76, .56 + q + w * .7, -.47), (-3.93, .56 + q + w, -.60)], [.07, .066, .058, .046], RUECKEN, 9, 3, MATT, Z); stachel(F, (-3.90, .56 + q + w, -.57), (-4.18, .56 + q + w * 1.3, -.84), .046, Z, krumm=(-.05, 0, .07))
    stachel(F, (-3.36, .56, -.50), (-3.10, .56, -.80), .045, Z, krumm=(.04, 0, .05))
    K = {"klaue.L": 1}
    for w in (-.09, 0, .09): F.wurst([(.97, .60 + w * .4, -.98), (1.08, .60 + w * .9, -.98), (1.17, .59 + w * 1.3, -1.06)], [.045, .04, .03], RUECKEN, 8, 2, MATT, K); stachel(F, (1.15, .59 + w * 1.25, -1.04), (1.28, .58 + w * 1.6, -1.26), .032, K, krumm=(.04, 0, .02))


def drache():
    F = Tier(); leib(F, LEIB, KNOTEN, leibton, 28, 6, 2.15); beidseits(F, fleisch); F.guss(0, .046, 5, 9000); kopf(F)
    # Bauchplatten: jede überlappt die nächste
    for i in range(34):
        x = 3.55 - i * .235; S = [s for s in LEIB]; k = next(j for j in range(len(S) - 1) if S[j][0] <= x <= S[j + 1][0]); t = (x - S[k][0]) / (S[k + 1][0] - S[k][0]); z, b, h = (S[k][q] + (S[k + 1][q] - S[k][q]) * t for q in (1, 2, 3))
        F.schlauch([(x + .10, 0, z - h * .93), (x - .02, 0, z - h * 1.035), (x - .17, 0, z - h * 1.0)], [(b * .42, .02), (b * .56, .05), (b * .46, .012)], [BAUCH, misch(BAUCH, FLANKE, .25), misch(BAUCH, ROT, .6)], 8, MATT, kette(KNOTEN, x), quer=(0, 1, 0))
    # Rückenkamm: groß über Nacken und Schultern, zum Schwanz hin kleiner
    x, i = 3.72, 0
    while x > -8.6:
        S = LEIB; k = next(j for j in range(len(S) - 1) if S[j][0] <= x <= S[j + 1][0]); t = (x - S[k][0]) / (S[k + 1][0] - S[k][0]); z, h = (S[k][q] + (S[k + 1][q] - S[k][q]) * t for q in (1, 3))
        g = .26 + .34 * math.exp(-((x - 1.1) / 1.9) ** 2) + .10 * (i % 2); g *= 1 - .55 * glatt(-3, -8.6, x)
        neig = .35 if x < 1.2 else .55; F.wurst([(x + g * .22, 0, z + h * .92), (x - g * .18, 0, z + h + g * .55), (x - g * (.4 + neig), 0, z + h + g)], [(.045 + g * .05, g * .42), (.03 + g * .03, g * .25), (.004, .004)], [RUECKEN, HORN, HORNSPITZE], 8, 3, GLANZ, kette(KNOTEN, x), quer=(0, 1, 0)); x -= .20 + g * .52; i += 1
    # Schwanzspitze wie ein Speerblatt
    W = {"schwanz7": 1}; F.wurst([(-9.55, 0, -.07), (-9.9, 0, -.05), (-10.35, 0, -.03), (-11.0, 0, .0)], [(.05, .05), (.40, .035), (.24, .03), (.004, .004)], [RUECKEN, HAUT2, HAUT, HORNSPITZE], 8, 4, GLANZ, W, quer=(0, 1, 0))
    beidseits(F, lambda f: (fluegel(f), bein(f)))
    K = {"becken": ((-1.3, 0, 0), (0, 0, .05), None), "brust": ((0, 0, .05), (1.45, 0, .2), "becken")}
    hoch = lambda x: next(a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]) for a, b in zip(LEIB, LEIB[1:]) if a[0] <= x <= b[0])
    vor = "brust"
    for i, x in enumerate((1.45, 1.95, 2.45, 2.95, 3.45)): K[f"hals{i + 1}"] = ((x, 0, hoch(x)), (x + .5, 0, hoch(x + .5)), vor); vor = f"hals{i + 1}"
    K["kopf"] = ((3.95, 0, 1.06), (5.6, 0, 1.06), "hals5"); K["kiefer"] = ((4.05, 0, .90), (5.4, 0, .60), "kopf"); vor = "becken"
    enden = (-1.3, -2.1, -3.0, -4.0, -5.1, -6.3, -7.6, -9.2)
    for i in range(7): K[f"schwanz{i + 1}"] = ((enden[i], 0, hoch(enden[i])), (enden[i + 1], 0, hoch(enden[i + 1])), vor); vor = f"schwanz{i + 1}"
    for n_, s in ((".L", 1), (".R", -1)):
        y = lambda v: (v[0], v[1] * s, v[2])
        K["arm" + n_] = (y(SCHULTER), y(ELLBOGEN), "brust"); K["unterarm" + n_] = (y(ELLBOGEN), y(HANDGELENK), "arm" + n_); K["hand" + n_] = (y(HANDGELENK), y(HANDGELENK + Vector((.2, .3, 0))), "unterarm" + n_)
        for i, (a, b, c) in enumerate(FINGER): K[f"finger{i + 1}a{n_}"] = (y(a), y(b), "hand" + n_); K[f"finger{i + 1}b{n_}"] = (y(b), y(c), f"finger{i + 1}a{n_}")
        K["bein" + n_] = (y((-1.3, .4, -.1)), y((-2.35, .6, -.62)), "becken"); K["schenkel" + n_] = (y((-2.35, .6, -.62)), y((-3.35, .56, -.46)), "bein" + n_); K["fuss" + n_] = (y((-3.35, .56, -.46)), y((-3.9, .56, -.55)), "schenkel" + n_); K["klaue" + n_] = (y((.95, .42, -.38)), y((.98, .6, -.98)), "brust")
    return F, K


# ---------------------------------------------------------------- Riesenadler
FEDER, FEDER2, FEDER3, WEISS = farbe("#4a2f1c"), farbe("#8a5c30"), farbe("#c99a56"), farbe("#f4ead6")
AS, AE, AH = Vector((.55, .30, .25)), Vector((.15, 1.35, .48)), Vector((.72, 2.45, .52))


def adler():
    F = Tier(); G = [(-1.6, "schwanz"), (-.9, "becken"), (.0, "brust"), (.85, "hals"), (1.25, "kopf")]
    leib(F, [(-1.7, .0, .10, .06), (-1.2, 0, .25, .20), (-.6, -.02, .40, .40), (.05, -.02, .47, .50), (.6, .08, .37, .42), (.95, .20, .26, .28), (1.25, .28, .235, .25), (1.5, .30, .17, .18), (1.62, .29, .08, .09)], G,
         lambda x, ca: misch(misch(FEDER2, FEDER, glatt(-.4, .5, ca)), WEISS, glatt(.55, .95, x)), 20, 5); A, U, H = {"arm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    beidseits(F, lambda f: rohr(f, [(.25, .10, .10), AS, AE, AH, (.50, 3.1, .50)], [(.24, .26), (.20, .20), (.13, .11), (.10, .08), .04], [FEDER2, FEDER, FEDER, FEDER, FEDER], 8, [{"brust": 1}, {"brust": .5, "arm.L": .5}, {"arm.L": .5, "unterarm.L": .5}, {"unterarm.L": .5, "hand.L": .5}, H], je=3))
    F.guss(0, .03, 3, 2600)
    K = {"kopf": 1}
    F.wurst([(1.46, 0, .30), (1.66, 0, .325), (1.83, 0, .275), (1.90, 0, .15), (1.885, 0, .07)], [(.105, .12), (.08, .105), (.052, .07), (.026, .032), .004], [farbe("#f2b93a")] * 3 + [farbe("#c98a2a"), farbe("#5a3a12")], 14, 4, GLANZ, K)
    for s in (-1, 1): F.kugel((1.42, s * .165, .345), (.050, .032, .046), farbe("#ffcf3a"), 12, 8, GLANZ, K); F.kugel((1.445, s * .192, .345), (.020, .010, .022), farbe("#160d08"), 9, 6, GLANZ, K); F.wurst([(1.28, s * .15, .42), (1.44, s * .185, .405), (1.58, s * .12, .37)], [.02, .036, .008], FEDER2, 9, 3, MATT, K)
    # Aufgestellter Federkranz am Nacken
    for i in range(16):
        a = -2.6 + 5.2 * (i + .5) / 16; r = Vector((0, math.sin(a), math.cos(a)))
        for x, l, k_, c in ((.98, .50, .27, WEISS), (.80, .46, .34, misch(WEISS, FEDER3, .35)), (.60, .42, .40, FEDER3)): o = Vector((x, 0, .20 - .12 * (.98 - x))); F.wurst([o + r * k_ * .84, o + r * k_ * 1.08 - Vector((l * .5, 0, 0)), o + r * k_ * 1.02 - Vector((l, 0, 0))], [(.05, .012), (.085, .016), (.008, .004)], ton(c), 6, 2, MATT, {"hals": 1}, quer=tuple(Vector((1, 0, 0)).cross(r)))
    def kiel(a, b, breit, c, gew, wolb=.05):
        a, b = Vector(a), Vector(b); l = b - a; q = Vector((-l.y, l.x, 0)).normalized() * breit; o = Vector((0, 0, wolb)); P = []
        for t, w in ((0, .35), (.35, .95), (.70, 1), (.86, .84), (.95, .54), (1, .10)): m = a + l * t + o * math.sin(math.pi * t); P += [m - q * w, m + o * .35, m + q * w]
        F.teil(P, [f for i in range(5) for f in ((i * 3, i * 3 + 1, i * 3 + 4, i * 3 + 3), (i * 3 + 1, i * 3 + 2, i * 3 + 5, i * 3 + 4))], [misch(c, FEDER, .15 +   .5 * i / 5) for i in range(6) for _ in range(3)], FLUGHAUT, gew)
    n = len(F.p); A, U, H = {"arm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    # Handschwingen gespreizt wie Finger, Armschwingen dicht, darüber zwei Lagen Decken
    for i in range(9):
        t = i / 8; w = math.radians(12 + 78 * t); a = Vector((.72 - t * .22, 2.50 + (1 - t) * .55, .51)); kiel(a, a + Vector((-math.sin(w) * 1.0 + .10, math.cos(w), 0)) * (2.15 - .75 * t), .13, misch(FEDER, FEDER2, t * .6), {f"schwinge{1 + i // 3}.L": 1})
    for i in range(12):
        t = i / 11; p = AH.lerp(AE, t / .55) if t < .55 else AE.lerp(AS, (t - .55) / .45); kiel(p, p + Vector((-1.45 + .25 * t, .16 * (1 - t), -.05)), .15, misch(FEDER2, FEDER, i % 2 * .4), mische(U, A, glatt(.45, .65, t)))
    for lage, (l, c, z) in enumerate(((.85, FEDER2, .05), (.48, FEDER3, .09))):
        for i in range(13): t = i / 12; p = Vector((.60, 2.95, .51)).lerp(AH, t / .2) if t < .2 else AH.lerp(AE, (t - .2) / .45) if t < .65 else AE.lerp(AS, (t - .65) / .35); kiel(p + Vector((.05, 0, z)), p + Vector((-l, .12 * (1 - t), z - .03)), .13, c, H if t < .2 else mische(U, A, glatt(.55, .75, t)))
    F.wurst([(-.45, .20, -.30), (-.62, .24, -.62), (-.50, .24, -.86)], [.19, .12, .055], [FEDER2, FEDER2, farbe("#e0a030")], 12, 4, MATT, {"bein.L": 1})
    for w in (-.10, 0, .10): F.wurst([(-.50, .24, -.86), (-.26, .24 + w, -.94), (-.14, .24 + w * 1.5, -1.12)], [.045, .036, .005], [farbe("#e0a030"), farbe("#e0a030"), HORN], 7, 3, GLANZ, {"bein.L": 1})
    m = len(F.p); F.spiegeln(n, m)
    for i in range(m - n): q = F.p[n + i]; F.p[m + i] = Vector((q.x, -q.y, q.z))
    F.s += F.s[n:m]
    for i in range(7): w = math.radians(-30 + 10 * i); kiel((-1.45, math.sin(w) * .12, .01 + .004 * i), (-1.45 - math.cos(w) * 1.35, math.sin(w) * 1.35, -.02), .17, misch(FEDER2, WEISS, .55), {"schwanz": 1})
    K = {"becken": ((-.9, 0, 0), (0, 0, 0), None), "brust": ((0, 0, 0), (.85, 0, .15), "becken"), "hals": ((.85, 0, .17), (1.25, 0, .28), "brust"), "kopf": ((1.25, 0, .28), (1.7, 0, .3), "hals"), "schwanz": ((-1.4, 0, 0), (-2.4, 0, 0), "becken")}
    for n_, s in ((".L", 1), (".R", -1)):
        y = lambda v: (v[0], v[1] * s, v[2])
        K["arm" + n_] = (y(AS), y(AE), "brust"); K["unterarm" + n_] = (y(AE), y(AH), "arm" + n_); K["hand" + n_] = (y(AH), y((.5, 3.1, .5)), "unterarm" + n_); K["bein" + n_] = (y((-.45, .2, -.3)), y((-.5, .24, -.86)), "becken")
        for i in range(3): K[f"schwinge{i + 1}{n_}"] = (y((.65, 2.75, .51)), y((.65 - i * .6, 4.0 - i * .4, .5)), "hand" + n_)
    return F, K


def skelett(name, F, K):
    ob = F.netz(name, 48, 1.1 if name == "drache" else .5, 32)
    uv = ob.data.uv_layers.new(name="Schuppen"); li = np.zeros(len(ob.data.loops), dtype=np.int32); ob.data.loops.foreach_get("vertex_index", li); uv.data.foreach_set("uv", np.array(F.s, dtype=np.float32)[li].ravel())
    arm = bpy.data.armatures.new(name + "_knochen"); a = bpy.data.objects.new(name + "_skelett", arm); bpy.context.scene.collection.objects.link(a)
    bpy.context.view_layer.objects.active = a; bpy.ops.object.mode_set(mode="EDIT")
    for n, (kopf_, ende, _) in K.items(): k = arm.edit_bones.new(n); k.head = kopf_; k.tail = ende
    for n, (_, _, e) in K.items():
        if e: arm.edit_bones[n].parent = arm.edit_bones[e]
    bpy.ops.object.mode_set(mode="OBJECT")
    ob.parent = a; m = ob.modifiers.new("Skelett", "ARMATURE"); m.object = a
    fehlt = {g for w in F.w for g in w} - set(K); assert not fehlt, fehlt
    return a, ob


if __name__ == "__main__":
    leeren(); D = skelett("drache", *drache()); A = skelett("adler", *adler())
    ausgeben("drache", True)
    if "bilder" in sys.argv:
        studio(900, 620, 32); namen = []
        for wer, andere, sicht in ((D, A, (("schraeg", (15, -17, 7), (-.8, 0, .3), 46), ("vorn", (24, -2, 1.5), (0, 0, .6), 46), ("oben", (-.5, -.1, 34), (-1.6, 0, 0), 50), ("seite", (-2, -26, 2), (-2.3, 0, .2), 60), ("kopf", (8.2, -3.6, 2.0), (4.2, 0, 1.05), 60), ("unten", (9, -8, -12), (-.5, 0, 0), 46))),
                                   (A, D, (("adler", (7, -8, 3.5), (0, 0, .1), 50), ("adleroben", (-.4, -.1, 16), (-.4, 0, 0), 50), ("adlerkopf", (4.2, -2.4, 1.0), (1.1, 0, .25), 60)))):
            for o in andere: o.hide_render = True
            for o in wer: o.hide_render = False
            for n, auge, ziel, brenn in sicht: kamera(auge, ziel, brenn); bild("d_" + n); namen.append("d_" + n)
        bogen(namen, "drache_modell", 3)
