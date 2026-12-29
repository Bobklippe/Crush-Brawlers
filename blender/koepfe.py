"""Vier Entwürfe für Tildas Kopf: Gesichter und Frisuren A bis D, frei mischbar.

Alle Gesichter teilen sich denselben Schädel, deshalb passt jede Frisur auf jedes Gesicht.
Bilder:  python blender/koepfe.py bilder [A B C D]
Export:  python blender/koepfe.py export      (alle Teile für die Dia-Show)
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import tilda as T
from tilda import HAUT, HAUT2, ROT, MESSING, DUNKEL, WEISS, KOPF, bez, glatt, gauss

K = {"kopf": 1}
GROB = False      # sparsame Fassung fürs Spiel: weniger Flächen, gleiche Formen
MUND_Z = 1.490
ROUGE = farbe("#e2583f")

GESICHTER = {
    # sanft: weiches Oval, große ruhige Augen, leichtes Lächeln
    "A": dict(schmal=.335, wange=.003, kinn=.002, auge=.0510, ax=.0565, oben=37, unten=29, schraeg=3, iris="#1fae8f", nase=.0165, spitze=1.541, nb=.95,
              mund=.0270, laecheln=.0055, schief=0, ober=.0066, unter=.0088, lippe="#bd5548", braue=((.024, 1.644), (.060, 1.655), (.102, 1.636)), brd=.0062, sprossen=5),
    # frech: schräge Augen, eine Braue höher, einseitiges Grinsen, viele Sommersprossen
    "B": dict(schmal=.32, wange=.005, kinn=.000, auge=.0510, ax=.0570, oben=33, unten=26, schraeg=8, iris="#35b765", nase=.0155, spitze=1.543, nb=1.0,
              mund=.0290, laecheln=.0066, schief=.0055, ober=.0056, unter=.0080, lippe="#b24f41", braue=((.023, 1.638), (.062, 1.657), (.106, 1.646)), brd=.0070, sprossen=9),
    # elegant: schmaler, Mandelaugen, vollere Lippen
    "C": dict(schmal=.385, wange=.003, kinn=.004, auge=.0500, ax=.0555, oben=33, unten=25, schraeg=7, iris="#2b9fb8", nase=.0180, spitze=1.538, nb=.88,
              mund=.0265, laecheln=.0042, schief=0, ober=.0078, unter=.0102, lippe="#b8434a", braue=((.024, 1.643), (.066, 1.660), (.106, 1.638)), brd=.0054, sprossen=0),
    # entschlossen: ruhiger Blick unter schwereren Lidern, gerade Brauen, etwas kräftigerer Kiefer
    "D": dict(schmal=.295, wange=.002, kinn=.002, auge=.0500, ax=.0570, oben=28, unten=25, schraeg=5, iris="#c98a2a", nase=.0170, spitze=1.539, nb=1.0,
              mund=.0285, laecheln=.0030, schief=.0014, ober=.0062, unter=.0090, lippe="#ab5046", braue=((.022, 1.636), (.060, 1.646), (.106, 1.640)), brd=.0074, sprossen=4),
}


# Mischung aus der ersten Auswahl: Gesicht C mit Brauen, Augenfarbe und Sommersprossen von D
GESICHTER["E"] = {**GESICHTER["C"], **{k: GESICHTER["D"][k] for k in ("braue", "brd", "iris", "sprossen")}}


# ---------------------------------------------------------------- Gesicht
def schaedel(d, v=None):
    """Glatte Kopfform in Richtung d, ohne Nase und Lippen."""
    v = v or GESICHTER["A"]
    x, y, z = d.x * .148, d.y * .155, d.z * .172
    unten, vorn = glatt(.05, -1, d.z), glatt(-.1, -.9, d.y)
    x *= (1 - v["schmal"] * unten ** 1.35) * (1 - .035 * glatt(.1, .8, d.z))
    y *= 1 - .20 * unten * (1 - vorn)
    y -= .013 * unten * vorn
    z -= (.008 + v["kinn"]) * unten * vorn
    z += .030 * unten * (1 - vorn)                                     # Kieferlinie steigt zum Ohr an
    p = Vector((x, y, z))
    p += d * v["wange"] * (gauss(d, (.62, -.72, -.26), .26) + gauss(d, (-.62, -.72, -.26), .26))
    p += d * -.013 * (gauss(d, (.38, -.90, .02), .19) + gauss(d, (-.38, -.90, .02), .19))
    p += Vector((0, .005, 0)) * gauss(d, (0, -1, -.74), .13)          # Mulde unter der Lippe
    p += Vector((0, -.004, 0)) * gauss(d, (0, -1, -.50), .20)
    return p


def nase(x, z, v):
    H, zt = v["nase"], v["spitze"]
    x = abs(x)
    if z >= zt:
        u = (z - zt) / .060
        h = H * max(0, 1 - u) ** 1.3 + .0030 * math.exp(-((u - .95) * 2.4) ** 2)
    else:
        h = H * math.exp(-((zt - z) / .0115) ** 2)
    w = (.0085 + .0060 * math.exp(-((z - zt) / .016) ** 2)) * v["nb"]
    fl = .0055 * math.exp(-((x - .0128 * v["nb"]) / .0062) ** 2 - ((z - zt + .001) / .0085) ** 2)
    return h * math.exp(-(x / w) ** 2) + fl


def haut(d, v):
    p = KOPF + schaedel(d, v)
    if d.y < 0: p.y -= v.get("nasenform", nase)(p.x, p.z, v) * glatt(0, -.4, d.y)
    return p


def vorn(x, z, v, ab=0.0):
    """Punkt auf der Gesichtshaut an der Stelle (x, z), um `ab` nach vorn abgehoben."""
    a, b = x / .148, (z - KOPF.z) / .172
    for _ in range(14):
        n = min(math.hypot(a, b), .98); s = n / max(math.hypot(a, b), 1e-9); a *= s; b *= s
        p = KOPF + schaedel(Vector((a, -math.sqrt(1 - a * a - b * b), b)), v)
        a += (x - p.x) / .16; b += (z - p.z) / .19
    return Vector((x, p.y - ab, z))


def gesicht(F, v):
    seg = 28 if GROB else 48
    winkel = [0, 16, 32, 47, 59, 69, 78, 86, 93, 97.5, 101, 104, 107, 110, 114, 119, 124, 130, 138, 150, 166] if GROB else [8.75 * i for i in range(8)] + [70 + 4.2 * i for i in range(6)] + [95 + 1.42 * i for i in range(12)] + [112 + 2.9 * i for i in range(8)] + [135 + 7.4 * i for i in range(7)]
    if v.get("fein") and not GROB: winkel = [8.75 * i for i in range(8)] + [66 + 4 * i for i in range(5)] + [85 + 1.45 * i for i in range(29)] + [129 + 5.6 * i for i in range(10)]
    rund = [-math.pi / 2 + math.copysign(math.pi * abs(s) ** 1.6, s) for s in (-1 + 2 * j / seg for j in range(seg))]
    R, C = [], []
    for w in winkel:
        a = math.radians(min(max(w, .7), 179.3))
        ring = []
        for b in rund:
            d = Vector((math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a)))
            p = haut(d, v); ring.append(p)
            r = .42 * (gauss(d, (.60, -.76, -.22), .20) + gauss(d, (-.60, -.76, -.22), .20))
            if d.y < 0: r += v.get("nasenrot", .26) * math.exp(-(p.x / .017) ** 2 - ((p.z - v["spitze"]) / .013) ** 2)
            schatten = .30 * (gauss(d, (.38, -.9, .16), .13) + gauss(d, (-.38, -.9, .16), .13)) + .35 * glatt(-.62, -.95, d.z)
            C.append(misch(misch(HAUT, ROUGE, min(r, .5)), HAUT2, min(schatten, .6)))
        R.append(ring)
    F.ringe(R, C, gewichte=K)
    F.schlauch([(0, .012, 1.33), (0, .008, 1.40), (0, 0, 1.47)], [.050, .044, .048], misch(HAUT, HAUT2, .5), 14,
               gewichte=[{"brust": 1}, {"hals": 1}, {"kopf": 1}])
    v0 = len(F.p)
    # ---- Auge ----
    r = v["auge"]
    M = Vector((v["ax"], 0, 1.584)); M.y = vorn(M.x, M.z, v).y + r * .80
    blick = Vector((.11, -1, -.02)).normalized()
    aussen = Vector((1, 0, 0)); aussen = (aussen - blick * aussen.dot(blick)).normalized()
    hoch = aussen.cross(blick); hoch = hoch if hoch.z > 0 else -hoch
    k = math.radians(v["schraeg"])
    quer, auf = aussen * math.cos(k) + hoch * math.sin(k), hoch * math.cos(k) - aussen * math.sin(k)
    def kreis(w, seg=14 if GROB else 20):
        a = math.radians(w)
        return [M + blick * math.cos(a) * r + (aussen * math.cos(t) + hoch * math.sin(t) * 1.10) * math.sin(a) * r for t in (2 * math.pi * j / seg for j in range(seg))]
    ir = farbe(v["iris"])
    stufen = [(1, DUNKEL), (12.5, DUNKEL), (12.7, misch(ir, WEISS, .38)), (21, ir), (29, misch(ir, DUNKEL, .55)), (29.2, misch(ir, DUNKEL, .88)), (32.5, misch(ir, DUNKEL, .88)),
              (32.7, WEISS), (56, WEISS), (100, farbe("#d9b9ae"))]
    ig = v.get("irisgross", 1.0)      # kleinere Iris für schmale Augen
    F.ringe([kreis(w * ig if w < 33 else w) for w, _ in stufen], [c for _, c in stufen], GLANZ, K)
    for dx, dz, g in ((-.0115, .0125, .0066), (.010, -.011, .0034)):
        F.kugel(M + (blick * (r + .0004) + aussen * dx + hoch * dz).normalized() * (r - .0006), (g, .0016, g), (1.6, 1.6, 1.6), 8, 5, LICHT, K)
    def lid(w0, w1, rad, farb, gew, dick=.006, spanne=86, n=11, stufe=5):
        if GROB: n = 8 if stufe > 2 else 9
        """Schale vor dem Auge zwischen zwei Höhenwinkeln. An den Augenwinkeln läuft sie spitz zusammen."""
        ringe = []
        for i in range(stufe):
            h = math.radians(w0 + (w1 - w0) * i / (stufe - 1))
            reihe = lambda q: [M + (blick * math.cos(b) * math.cos(h) + quer * math.sin(b) + auf * math.cos(b) * math.sin(h) * 1.10) * q
                               for b in (math.radians(-spanne + 2 * spanne * j / (n - 1)) for j in range(n))]
            ringe.append(reihe(rad) + reihe(rad - dick)[::-1])
        if GROB and stufe > 3: ringe, farb = ringe[::2], farb[::2]
        F.ringe(ringe, farb, MATT, gew)
    L = {"lid.L": 1}
    # Feste Haut unter dem Lid, damit beim Blinzeln oben kein Spalt aufgeht
    lid(v["oben"] + 3, 100, r + .0020, [misch(HAUT, HAUT2, q) for q in (.5, .4, .3, .25, .2)], K)
    lid(v["oben"] + 2, 100, r + .0040, [misch(HAUT, HAUT2, q) for q in (.62, .46, .34, .25, .2)], L)
    lid(-v["unten"], -100, r + .0026, [misch(HAUT, HAUT2, q) for q in (.45, .3, .2, .15, .1)], K)
    lid(v["oben"] - 2.5, v["oben"] + v.get("strich", 5), r + .0056, DUNKEL, L, .004, 84, 13, 2)
    if v.get("unterstrich"): lid(-v["unten"] - 1.2, -v["unten"] + 1.2, r + .0034, misch(HAUT, HAUT2, .8), K, .003, 76, 13, 2)
    # Wimpern am äußeren Winkel
    for hw, l in () if v.get("kahl") else v["wimpern"] if v.get("wimpern") else ((v["oben"] * .55, .017), (v["oben"] * .95, .012)):
        b, h = math.radians(v.get("wimperort", 66)), math.radians(hw)
        a = M + (blick * math.cos(b) * math.cos(h) + quer * math.sin(b) + auf * math.cos(b) * math.sin(h) * 1.1) * (r + .004)
        F.schlauch([a, a + (quer * .7 + auf * .35 - blick * .1) * l * .55, a + (quer * .8 + auf * .75 - blick * .35) * l], [(.0036, .0022), (.0026, .0018), (.0005, .0005)], DUNKEL, 6, gewichte=L)
    # ---- Braue ----
    (x0, z0), (x1, z1), (x2, z2) = v["braue"]
    bahn = [vorn(q.x, q.y, v, .0035) for q in bez([(x0, z0, 0), (x1, 2 * z1 - (z0 + z2) / 2, 0), (x2, z2, 0)], 9)]
    prof = [.62, .92, 1, 1, .92, .78, .6, .4, .12]
    F.schlauch(bahn, [(v["brd"] * q, .0036 * (.4 + .6 * q)) for q in prof], [misch(*v.get("haar", (T.HAAR, T.HAAR2)), .15 + .05 * i) for i in range(9)], 8, gewichte={"braue.L": 1}, quer=(0, 0, 1), eck=2.6)
    # ---- Ohr ----
    F.kugel((.142, .014, 1.563), (.013, .026, .037), misch(HAUT, ROUGE, .16), *((8, 5) if GROB else (12, 8)), gewichte=K)
    F.kugel((.151, .009, 1.564), (.007, .015, .024), misch(HAUT2, ROUGE, .25), *((6, 4) if GROB else (10, 6)), gewichte=K)
    if not v.get("kahl"): F.kugel((.152, .010, 1.521), .0075, MESSING, 8, 5, GLANZ, K)
    # ---- Sommersprossen ----
    rnd = random.Random(5)
    for i in range(v["sprossen"]):
        x, z = .040 + .040 * rnd.random(), 1.523 + .024 * rnd.random()
        g = .0020 + .0014 * rnd.random()
        F.kugel(vorn(x, z, v, -.0002), (g, .0007, g), misch(HAUT2, farbe("#a04a28"), v.get("sprossenton", .65)), 6, 3, gewichte=K)
    F.spiegeln(v0, len(F.p))
    # ---- Mund ----
    n = 9 if GROB else 13
    def linie(u): return u * v["mund"], MUND_Z + v["laecheln"] * (abs(u) ** 1.8) * 1.3 + v["schief"] * u * abs(u) - .0012 * math.exp(-(u / .22) ** 2)
    lf = farbe(v["lippe"])
    for oben in (True, False):
        ringe, farb = [], []
        for i in range(n):
            u = -1 + 2 * i / (n - 1); x, z = linie(u)
            f = max(0, 1 - abs(u) ** (1.7 if oben else 2.2))
            h = v["ober"] * f * (1 - .20 * math.exp(-(u / .15) ** 2)) if oben else -v["unter"] * f
            ringe.append([vorn(x, z + h * q, v, a * (.25 + .75 * f)) for q, a in ((.0, .0018), (.28, .0058 if oben else .0068), (.68, .0046 if oben else .0062), (1.0, -.0006))] + [vorn(x, z + h * .5, v, -.006)])
            farb += [misch(lf, DUNKEL, .30 if oben else .16), misch(lf, DUNKEL, .12) if oben else lf, lf if oben else misch(lf, HAUT, .22), misch(lf, HAUT, .50), lf]
        F.ringe(ringe, farb, MATT, {"kopf": .72, "mund": .28})
    F.schlauch([vorn(*linie(-1.04 + 2.08 * i / 10), v, .0014) for i in range(11)], [(.0004, .001)] + [(.0013, .0022)] * 9 + [(.0004, .001)], farbe("#4a1216"), 6, gewichte={"mund": 1}, quer=(0, 0, 1))


# ---------------------------------------------------------------- Haare
def haarton(t, streu=0.0):
    """Ansatz dunkel, zur Spitze heller. `streu` macht einzelne Strähnen heller oder dunkler."""
    t = min(max(t + streu, 0), 1)
    return misch(T.HAAR, T.HAAR2, t * 2) if t < .5 else misch(T.HAAR2, T.HAAR3, (t - .5) * 2)


def slerp(a, b, t):
    w = math.acos(min(max(a.dot(b), -.9999), .9999)); s = math.sin(w)
    return (a * math.sin((1 - t) * w) + b * math.sin(t * w)) / s


class Frisur:
    def __init__(self, F, saat):
        self.F, self.r = F, random.Random(saat)

    def straehne(self, p, breit, dick, n=7, gew=K, von=.25, bis=.85, streu=0.0, spitz=.30, quer=None, welle=0.0, ph=0.0, kette=None):
        """Eine feine, flache Strähne: schmal am Ansatz, spitz am Ende."""
        if GROB: n = min(n, 6)
        if kette:             # erst fest am Kopf, dann immer freier
            gew = []
            for i in range(n):
                a, b = glatt(.22, .55, i / (n - 1)), glatt(.5, .9, i / (n - 1))
                gew.append({"kopf": 1 - a, kette + "1": a * (1 - b), kette + "2": a * b})
        bahn = bez(p, n)
        q = quer or (Vector(p[-1]) - Vector(p[0])).cross(bahn[n // 2] - KOPF)
        q = Vector(q).normalized()
        if welle:
            bahn = [b + q * welle * math.sin(ph + 7.5 * i / (n - 1)) * i / (n - 1) for i, b in enumerate(bahn)]
        prof = [min(1, .45 + 2.2 * u) * min(1, (1 - u) / spitz) ** .8 for u in (i / (n - 1) for i in range(n))]
        prof[-1] = .05
        self.F.schlauch(bahn, [(breit * k, dick * k) for k in prof], [haarton(von + (bis - von) * i / (n - 1), streu) for i in range(n)], 4 if GROB else 6, MATT, gew, quer=tuple(q), eck=1.5)

    def faecher(self, a, b, n, breit, dick=.007, streuung=.006, **k):
        """n Strähnen zwischen zwei Leitkurven a und b, leicht durcheinander."""
        for i in range(n):
            t = i / max(n - 1, 1)
            p = []
            for j, (x, y) in enumerate(zip(a, b)):
                s = streuung * (0 if j == 0 else j / (len(a) - 1) * 1.6)
                p.append(Vector(x).lerp(Vector(y), t) + Vector([self.r.uniform(-s, s) for _ in range(3)]))
            self.straehne(p, breit * self.r.uniform(.82, 1.18), dick * self.r.uniform(.85, 1.2), streu=self.r.uniform(-.10, .12), **k)

    def haube(self, wurzel, rand, n=72, m=9, hub=.018, rille=.0030, offen=False, von=.12, bis=.52, zacken=.0):
        """Gekämmte Haarfläche. Von jedem Punkt am Rand läuft eine feine Rille zur Wurzel (Zopfansatz oder Wirbel)."""
        if GROB: n, m, rille = 56, 6, rille * 1.15
        W = Vector(wurzel).normalized()
        P = [Vector(q) - KOPF for q in rand]
        k = len(P)
        def randpunkt(t):
            t = t % 1 * k; i = int(t); u = t - i
            a, b, c, d = (P[(i + o) % k] for o in (-1, 0, 1, 2))
            return ((b * 2) + (c - a) * u + (a * 2 - b * 5 + c * 4 - d) * u * u + (b * 3 - a - c * 3 + d) * u ** 3) / 2
        ringe, farb = [], []
        ton = [self.r.uniform(-.07, .07) + (.055 if i % 2 else -.055) for i in range(n)]
        zack = [self.r.uniform(0, zacken) * (1 if i % 2 else .25) for i in range(n)]
        R = [randpunkt(i / n) for i in range(n)]
        for s in range(m + 1):
            t = s / m
            ring = []
            for i in range(n):
                E = R[i]; dE = E.normalized()
                d = slerp(dE, W, min(t, .985)).normalized()
                S = schaedel(d); basis = S.length
                g = (1 if i % 2 else -1) * rille * math.sin(math.pi * min(1, .12 + t * .95)) ** .7
                if offen:       # fällt frei: außen zählt die Randkurve, oben der Schädel
                    u = glatt(.62, 0, t)
                    l = basis + hub * math.sin(math.pi * min(.5, (1 - t) * .9 + .12)) + g
                    l = l + (max(E.length, l * .9) - l) * u
                    q = d * l
                    if s == 0: q = q + Vector((0, 0, zack[i]))
                else:           # am Ansatz taucht das Haar in die Haut
                    l = basis - .0025 + (hub + .0025) * math.sin(math.pi * min(.62, t * 1.5 + .03)) ** .8 + g
                    q = d * l
                ring.append(KOPF + q)
                farb.append(haarton((bis + (von - bis) * t) if offen else (von + (bis - von) * math.sin(math.pi * min(1, t * .9 + .05)) ** 1.0), ton[i]))
            ringe.append(ring)
        if offen:               # innere Seite, damit man nicht hineinsieht
            ringe.insert(0, [KOPF + schaedel(slerp(R[i].normalized(), W, .25).normalized()) * .985 for i in range(n)])
            farb = [T.HAAR] * n + farb
        self.F.ringe(ringe, farb, MATT, K)


def rand_glatt(stirn=1.722, schlaefe=0.0):
    """Haaransatz für zurückgekämmtes Haar: Stirn, Schläfe, Kotelette, um das Ohr, Nacken."""
    halb = [(.040, -.125, stirn - .002), (.082, -.118, stirn - .018), (.112, -.098, 1.672 + schlaefe), (.122, -.090, 1.640), (.134, -.060, 1.605), (.139, -.048, 1.560),
            (.146, -.016, 1.603), (.147, .022, 1.612), (.140, .052, 1.575), (.116, .080, 1.515), (.060, .112, 1.478)]
    return [(0, -.130, stirn)] + halb + [(0, .118, 1.470)] + [(-x, y, z) for x, y, z in reversed(halb)]


ZG = [{"zopf1": 1}, {"zopf1": .8, "zopf2": .2}, {"zopf1": .3, "zopf2": .7}, {"zopf2": 1}, {"zopf2": .5, "zopf3": .5}, {"zopf3": 1}, {"zopf3": 1}, {"zopf3": 1}]


def schweif(H, n, l=1.0, dick=.046, breit=.017, welle=0.0, hoch=.075, fall=.0):
    """Pferdeschwanz aus vielen Strähnen um eine Leitkurve."""
    for i in range(n):
        w = i * 2.39996; q = math.sqrt((i + .5) / n)
        dx, dz = math.cos(w) * q, math.sin(w) * q
        L = l * H.r.uniform(.80, 1.08) * (1 - .10 * q)
        S = lambda t, y, z: Vector((dx * dick * t, .160 + y * L, z + dz * dick * t * .8))
        p = [Vector((dx * .022, .150, 1.722 + dz * .022)), S(1.2, .12, 1.735 + hoch), S(1.7, .30, 1.745 + hoch * .6 - fall * .3), S(1.5, .37, 1.590 - fall * .7), S(.9, .41, 1.500 - fall)]
        H.straehne(p, breit * H.r.uniform(.8, 1.2), breit * .55, 8, ZG, .22, .95, H.r.uniform(-.14, .08), .42, quer=(math.sin(w) * .5 + .8, 0, -math.cos(w) * .5), welle=welle, ph=H.r.uniform(0, 6))


def deckhaar(H, s, x0=0.0, n=8, tief=0.0):
    """Lage zwischen Pony und Hinterkopf: fließt vom Scheitel über den Oberkopf zum Haarband."""
    b = .0230 if GROB else .0170
    n = 5 if GROB else n
    H.faecher([(x0 + .004 * s, -.100 + tief, 1.758 - tief * .5), (.098 * s, -.138 + tief, 1.784 - tief * .3), (.168 * s, -.040, 1.706), (.046 * s, .130, 1.698)],
              [(x0 * .6 + .006 * s, -.030 + tief, 1.774 - tief * .4), (.040 * s, -.010, 1.822), (.060 * s, .080, 1.812), (.016 * s, .140, 1.738)], n, b, .008, .003, von=.24, bis=.50, spitz=.22)


def band(F, farb=ROT, r=.036):
    F.schlauch([(0, .138, 1.712), (0, .152, 1.718), (0, .172, 1.727), (0, .182, 1.731)], [r * .86, r, r, r * .84], [misch(farb, DUNKEL, .25), farb, farb, misch(farb, DUNKEL, .25)], 16, gewichte=K)


def pony_b(H):
    """Voller Pony, über eine Seite gefegt."""
    H.faecher([(-.062, -.122, 1.722), (-.045, -.172, 1.742), (.030, -.190, 1.712), (.084, -.146, 1.636)],
              [(-.045, -.075, 1.772), (.010, -.140, 1.848), (.142, -.148, 1.775), (.164, -.090, 1.600)], 14, .0150, .008, .010, von=.28, bis=1.0, kette="pony_l")
    H.faecher([(-.062, -.120, 1.722), (-.078, -.164, 1.738), (-.112, -.152, 1.690), (-.120, -.118, 1.630)],
              [(-.050, -.075, 1.768), (-.105, -.125, 1.808), (-.160, -.122, 1.720), (-.158, -.096, 1.560)], 6, .0130, .008, .008, von=.28, bis=1.0, kette="pony_r")


def pony_c(H):
    """Glatter Pony mit tiefem Seitenscheitel."""
    H.faecher([(-.054, -.122, 1.722), (-.030, -.172, 1.740), (.050, -.184, 1.706), (.110, -.128, 1.640)],
              [(-.040, -.085, 1.766), (.030, -.135, 1.826), (.146, -.136, 1.745), (.160, -.090, 1.600)], 11, .0125, .007, .004, von=.26, bis=.88, kette="pony_l")
    H.faecher([(-.056, -.120, 1.722), (-.074, -.158, 1.735), (-.116, -.142, 1.692), (-.142, -.112, 1.622)],
              [(-.044, -.085, 1.764), (-.098, -.115, 1.800), (-.166, -.090, 1.700), (-.160, -.050, 1.610)], 7, .0120, .007, .004, von=.26, bis=.80, kette="pony_r")


def haar_a(F):
    """Pferdeschwanz mit weichem Vorhangpony."""
    H = Frisur(F, 11)
    H.haube((0, .87, .70), rand_glatt(), 80, 9, .022)
    for s in (1, -1):
        H.faecher([(.004 * s, -.128, 1.730), (.010 * s, -.170, 1.752), (.062 * s, -.186, 1.700), (.100 * s, -.132, 1.628)],
                  [(.002 * s, -.095, 1.762), (.050 * s, -.150, 1.812), (.142 * s, -.142, 1.735), (.158 * s, -.088, 1.585)], 11, .0125, von=.30, bis=.92, kette="pony_l" if s > 0 else "pony_r")
        H.faecher([(.118 * s, -.088, 1.665), (.158 * s, -.110, 1.640), (.152 * s, -.098, 1.560), (.137 * s, -.092, 1.480)],
                  [(.128 * s, -.070, 1.650), (.168 * s, -.080, 1.620), (.164 * s, -.066, 1.540), (.146 * s, -.070, 1.455)], 3, .0085, .006, von=.3, bis=.95, kette="locke" if s > 0 else None)
        deckhaar(H, s)
    band(F); schweif(H, 26)


def haar_b(F):
    """Wilder hoher Pferdeschwanz, Pony über eine Seite gefegt, lose Strähnen."""
    H = Frisur(F, 23)
    H.haube((0, .84, .76), rand_glatt(), 72, 9, .027, .0042)
    pony_b(H)
    for s in (1, -1):
        H.faecher([(.120 * s, -.085, 1.650), (.164 * s, -.112, 1.625), (.160 * s, -.092, 1.545), (.150 * s, -.108, 1.470)],
                  [(.132 * s, -.060, 1.620), (.176 * s, -.070, 1.590), (.166 * s, -.050, 1.520), (.166 * s, -.076, 1.440)], 3, .0095, .007, .008, von=.3, bis=1.0, welle=.006, kette="locke" if s > 0 else None)
        deckhaar(H, s, -.045)
    # abstehende feine Haare am Oberkopf
    for x, y, h, b in ((.00, -.05, .016, .06), (.03, -.01, .012, .07), (-.04, -.02, .010, -.05)):
        H.straehne([(x, y, 1.765), (x * 1.1, y - .01, 1.795 + h), (x + b * .6, y + .01, 1.805 + h), (x + b * 1.3, y + .03, 1.785 + h * .8)], .0130, .008, 7, streu=.1, bis=1.0)
    H.faecher([(-.070, .100, 1.510), (-.085, .150, 1.475), (-.080, .140, 1.445), (-.095, .165, 1.415)], [(.070, .100, 1.510), (.085, .150, 1.475), (.080, .140, 1.445), (.095, .165, 1.415)], 9, .0120, .007, .008, von=.2, bis=.85)
    band(F, r=.038); schweif(H, 28, 1.06, .066, .0185, .016, .100)


def haar_c(F, pony=pony_c, tief=0.0):
    """Dicker geflochtener Zopf, tiefer Seitenscheitel."""
    H = Frisur(F, 31)
    H.haube((0, .92, .52), rand_glatt(1.724, .004), 88, 9, .019, .0026)
    pony(H)
    H.faecher([(.124, -.086, 1.655), (.160, -.104, 1.620), (.150, -.092, 1.520), (.130, -.100, 1.430)], [(.130, -.074, 1.645), (.168, -.084, 1.600), (.160, -.070, 1.500), (.142, -.082, 1.415)], 3, .0080, .006, .004, von=.3, bis=.92, kette="locke")
    deckhaar(H, 1, -.042, 8, tief); deckhaar(H, -1, -.042, 7, tief)
    # Flechtwerk: Schlaufen wechseln links und rechts und werden zur Spitze kleiner
    leit = [Vector(q) for q in ((0, .150, 1.690), (0, .205, 1.722), (0, .270, 1.728), (0, .340, 1.700), (0, .400, 1.650), (0, .452, 1.585), (0, .492, 1.515))]
    H.F.schlauch(leit, [.030, .036, .035, .032, .028, .023, .017], haarton(.18), 8, MATT, ZG[:7])
    m = 14
    for i in range(m):
        t = i / (m - 1) * (len(leit) - 1.001); j = int(t); u = t - j
        q, r = leit[j].lerp(leit[j + 1], u), (leit[j + 1] - leit[j]).normalized()
        g = (1 - .45 * i / m) * .046
        s = 1 if i % 2 else -1
        hoch = Vector((1, 0, 0)).cross(r).normalized()
        gw = ZG[min(int(t), 6)]
        for o in ((-.7, .7) if GROB else (-1, 0, 1)):          # jede Schlaufe besteht aus feinen Strängen
            v = hoch * o * g * .26
            p = [q + Vector((s * g * .95, 0, 0)) - r * g * .8 + v * .6, q + Vector((s * g * 1.15, 0, 0)) + r * g * .2 + v, q + Vector((s * g * .2, 0, 0)) + r * g * 1.0 + v * 1.1, q - Vector((s * g * .55, 0, 0)) + r * g * 1.5 + v * .4]
            prof = ((.35, 0), (1.0, .5), (1.05, .9), (.7, .6), (.1, .2)) if GROB else ((.35, 0), (.9, .4), (1.05, .8), (.95, .9), (.6, .5), (.1, .2))
            H.F.schlauch(bez(p, len(prof)), [(g * (.48 if GROB else .34) * k, g * .62 * k) for k, _ in prof], [haarton(.30 + .45 * x + .10 * o, H.r.uniform(-.05, .05)) for _, x in prof], 4 if GROB else 6, MATT, gw, quer=tuple(r), eck=1.8)
    band(F, r=.036)
    F.schlauch([(0, .486, 1.530), (0, .500, 1.500)], [.021, .020], ROT, 10, gewichte={"zopf3": 1})
    for i in range(5 if GROB else 8):
        w = i * 2.4
        d = Vector((math.cos(w), math.sin(w) * .6, 0)) * .024
        H.straehne([Vector((0, .497, 1.508)), Vector((0, .512, 1.470)) + d, Vector((0, .520, 1.435)) + d * 1.1, Vector((0, .530, 1.385)) + d * .4], .010, .007, 5, {"zopf3": 1}, .4, 1.0, H.r.uniform(-.1, .1), .5, quer=(math.sin(w) + .3, .2, 0))


def haar_d(F):
    """Kinnlanger Bob mit Seitenscheitel, oben halb zusammengebunden."""
    H = Frisur(F, 47)
    halb = [(.050, -.150, 1.712), (.106, -.140, 1.680), (.150, -.112, 1.610), (.164, -.086, 1.520), (.156, -.064, 1.456), (.164, -.015, 1.444), (.162, .045, 1.444), (.138, .102, 1.440), (.075, .146, 1.434)]
    H.haube((-.12, -.10, 1.0), [(0, -.152, 1.722)] + halb + [(0, .158, 1.432)] + [(-x, y, z) for x, y, z in reversed(halb)], 88, 11, .024, .0034, True, .26, .74, .008)
    # Deckhaar vom Scheitel über die Ohren
    for s in (1, -1):
        H.faecher([(-.030, -.112, 1.752), (.095 * s, -.150, 1.782), (.166 * s, -.140, 1.650), (.144 * s, -.112, 1.480)],
                  [(-.030, -.020, 1.782), (.140 * s, -.020, 1.822), (.196 * s, -.030, 1.620), (.162 * s, -.030, 1.452)], 10, .0165, .008, .005, von=.24, bis=.92)
        H.faecher([(-.028, -.030, 1.780), (.138 * s, -.010, 1.824), (.198 * s, -.010, 1.615), (.160 * s, -.010, 1.452)],
                  [(.006 * s, .110, 1.745), (.050 * s, .200, 1.755), (.100 * s, .205, 1.590), (.070 * s, .146, 1.445)], 10, .0180, .008, .005, von=.2, bis=.80)
    # Pony
    H.faecher([(-.034, -.128, 1.732), (-.015, -.174, 1.752), (.044, -.192, 1.712), (.084, -.146, 1.640)],
              [(-.032, -.080, 1.770), (.030, -.140, 1.835), (.140, -.150, 1.755), (.154, -.106, 1.590)], 12, .0140, .007, .005, von=.28, bis=.95, kette="pony_l")
    H.faecher([(-.036, -.128, 1.732), (-.052, -.170, 1.750), (-.098, -.164, 1.712), (-.110, -.128, 1.638)],
              [(-.034, -.085, 1.768), (-.085, -.135, 1.815), (-.150, -.140, 1.735), (-.152, -.120, 1.590)], 8, .0130, .007, .005, von=.28, bis=.95, kette="pony_r")
    band(F, r=.027); schweif(H, 13, .60, .036, .0135, .004, .060, -.050)


FRISUREN = {"A": haar_a, "B": haar_b, "C": haar_c, "D": haar_d, "E": lambda F: haar_c(F, pony_b, .022)}


# ---------------------------------------------------------------- Bilder und Export
def nur_kopf(b):
    F = Form(); gesicht(F, GESICHTER[b]); a = len(F.f); FRISUREN[b](F)
    zahl = lambda l: sum(len(f) - 2 for f in l)
    print(b, "Gesicht", zahl(F.f[:a]), "Haare", zahl(F.f[a:]), "Dreiecke")
    F.schlauch([(0, .012, 1.30), (0, .010, 1.345), (0, .008, 1.40)], [.10, .094, .070], ROT, 18)
    return F


def pruefen(liste):
    for b in liste:
        leeren()
        nur_kopf(b).netz("Kopf", kante=60, schatten=.16, strahlen=18)
        studio(480, 560, 12)
        for n, auge in (("vorn", (0, -3, 1.60)), ("schraeg", (-1.9, -2.3, 1.66)), ("seite", (-3, -.1, 1.62))):
            kamera(auge, (0, .05 if n != "vorn" else 0, 1.60), 175 if n == "vorn" else 150); bild(f"e_{b}_{n}")
        bogen([f"e_{b}_{n}" for n in ("vorn", "schraeg", "seite")], f"entwurf_{b}")


def teilform(F, stellen):
    """Eigenes Netz aus einigen Punktbereichen eines größeren."""
    N, neu = Form(), {}
    for a, b in stellen:
        for i in range(a, b):
            neu[i] = len(N.p)
            N.p.append(F.p[i]); N.c.append(F.c[i]); N.m.append(F.m[i]); N.w.append(F.w[i])
    N.f = [tuple(neu[i] for i in fl) for fl in F.f if fl[0] in neu]
    return N


def export():
    """Körper, alle Gesichter und alle Frisuren an einem Skelett, dazu drei Bewegungen."""
    import tilda_bewegung as B
    leeren()
    ort = {}
    def dazu(F):
        for b in GESICHTER:
            a = len(F.p); gesicht(F, GESICHTER[b]); m = len(F.p); FRISUREN[b](F)
            ort[b] = ((a, m), (m, len(F.p)))
    F = T.bauen(dazu)
    ort = {"0": (F.marken["gesicht"], F.marken["haare"]), **ort}
    kopf = sorted(q for p in ort.values() for q in p)
    rumpf, i = [], 0
    for a, b in kopf + [(len(F.p), len(F.p))]:
        if a > i: rumpf.append((i, a))
        i = b
    netze = []
    for b, (g, h) in ort.items():
        G = teilform(F, [*rumpf, g, h])          # Verschattung am zusammengesetzten Kopf messen
        me = bpy.data.meshes.new("Probe"); me.from_pydata(G.p, [], G.f); me.update()
        ao = list(verschattung(G.p, me, G.f, .24, 22)); bpy.data.meshes.remove(me)
        n0 = sum(y - x for x, y in rumpf); n1 = n0 + g[1] - g[0]
        if b == "0": netze.append(teilform(F, rumpf).netz("Koerper", kante=78, ao=ao[:n0]))
        netze.append(teilform(F, [g]).netz(f"Gesicht_{b}", kante=78 if b == "0" else 60, ao=ao[n0:n1]))
        netze.append(teilform(F, [h]).netz(f"Haare_{b}", kante=78 if b == "0" else 60, ao=ao[n1:]))
    ar = T.skelett(netze[0])
    for ob in netze[1:]:
        ob.parent = ar; ob.modifiers.new("Skelett", "ARMATURE").object = ar
    B.ALLE = [q for q in B.ALLE if q[0] in ("stehen", "rennen", "sieg")]
    B.alle(ar, T.GELENKE)
    ausgeben("koepfe", animation=True)


if __name__ == "__main__":
    if "export" in sys.argv:
        export()
    if "bilder" in sys.argv:
        pruefen([a for a in sys.argv if a in GESICHTER] or list(GESICHTER))
