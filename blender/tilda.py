"""Tilda, die Dachdeckerin. Aufruf: python blender/tilda.py [bilder] [bewegung]"""
import math, sys, os, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

HAUT, HAUT2 = farbe("#e8a57c"), farbe("#d07a58")
HEMD, HEMD2 = farbe("#f6ead2"), farbe("#dcc9a4")
WESTE, WESTE2 = farbe("#0f5a63"), farbe("#0a3a47")
HOSE, HOSE2 = farbe("#23365e"), farbe("#172440")
ROT, ROT2 = farbe("#e3202b"), farbe("#a80f27")
LEDER, LEDER2 = farbe("#a55a2a"), farbe("#6b3418")
HAAR, HAAR2, HAAR3 = farbe("#5c1c12"), farbe("#a83a16"), farbe("#ee7b28")
STAHL, MESSING = farbe("#9fb2c4"), farbe("#f0b63c")
HOLZ, DUNKEL, WEISS = farbe("#c98a4b"), farbe("#1c1418"), farbe("#fff8ee")
SEIL = farbe("#d9b577")

GELENKE = {  # Kopf, Ende, Eltern
    "huefte": ((0, 0, .90), (0, 0, 1.0), None),
    "bauch": ((0, 0, 1.0), (0, 0, 1.13), "huefte"),
    "brust": ((0, 0, 1.13), (0, 0, 1.34), "bauch"),
    "hals": ((0, .005, 1.34), (0, 0, 1.43), "brust"),
    "kopf": ((0, 0, 1.43), (0, 0, 1.80), "hals"),
    # Weiches: hängt an Ketten aus Knochen und schwingt im Spiel nach (src/bild/weich.ts)
    "zopf1": ((0, .160, 1.712), (0, .255, 1.728), "kopf"),
    "zopf2": ((0, .255, 1.728), (0, .340, 1.700), "zopf1"),
    "zopf3": ((0, .340, 1.700), (0, .412, 1.638), "zopf2"),
    "zopf4": ((0, .412, 1.638), (0, .468, 1.560), "zopf3"),
    "zopf5": ((0, .468, 1.560), (0, .520, 1.440), "zopf4"),
    "pony_l1": ((.050, -.150, 1.775), (.112, -.160, 1.710), "kopf"),
    "pony_l2": ((.112, -.160, 1.710), (.128, -.118, 1.615), "pony_l1"),
    "pony_r1": ((-.085, -.135, 1.770), (-.130, -.142, 1.700), "kopf"),
    "pony_r2": ((-.130, -.142, 1.700), (-.140, -.105, 1.595), "pony_r1"),
    "locke1": ((.128, -.082, 1.640), (.156, -.088, 1.550), "kopf"),
    "locke2": ((.156, -.088, 1.550), (.136, -.090, 1.425), "locke1"),
    "oberarm.L": ((.165, 0, 1.285), (.25, 0, 1.05), "brust"),
    "unterarm.L": ((.25, 0, 1.05), (.325, 0, .835), "oberarm.L"),
    "hand.L": ((.325, 0, .835), (.355, 0, .72), "unterarm.L"),
    "oberschenkel.L": ((.082, 0, .88), (.092, 0, .48), "huefte"),
    "unterschenkel.L": ((.092, 0, .48), (.098, .01, .10), "oberschenkel.L"),
    "fuss.L": ((.098, .01, .10), (.105, -.14, .04), "unterschenkel.L"),
    "lid.L": ((.0565, -.095, 1.584), (.0565, -.17, 1.584), "kopf"),
    "braue.L": ((.062, -.14, 1.665), (.062, -.19, 1.665), "kopf"),
    "mund": ((0, -.12, 1.475), (0, -.18, 1.475), "kopf"),
    "hammer": ((.157, .1365, .982), (-.235, .150, 1.46), "brust"),      # hängt am Rücken oder liegt in der rechten Hand
}
for s, x in (("a", .035), ("b", -.03)):
    y, z, eltern = .10, 1.36, "brust"
    for i in range(4):
        n = f"schal_{s}{i + 1}"
        GELENKE[n] = ((x, y, z), (x * 1.3, y + .125, z - .10), eltern)
        x, y, z, eltern = x * 1.3, y + .125, z - .10, n
for n in [n for n in GELENKE if n.endswith(".L")]:
    a, b, e = GELENKE[n]
    GELENKE[n[:-1] + "R"] = ((-a[0], *a[1:]), (-b[0], *b[1:]), e.replace(".L", ".R"))


def bez(p, n):
    """Kurve durch Kontrollpunkte (Bézier beliebigen Grades)."""
    aus = []
    for i in range(n):
        t, q = i / (n - 1), [Vector(x) for x in p]
        while len(q) > 1:
            q = [a.lerp(b, t) for a, b in zip(q, q[1:])]
        aus.append(q[0])
    return aus


def glatt(a, b, x):
    t = min(max((x - a) / (b - a), 0), 1)
    return t * t * (3 - 2 * t)


def gauss(d, m, s):
    return math.exp(-(d - Vector(m).normalized()).length_squared / (2 * s * s))


KOPF = Vector((0, -.005, 1.585))


def kopfform(d, q):
    x, y, z = q
    unten = glatt(.05, -1, d.z)
    vorn = glatt(-.1, -.9, d.y)
    x *= 1 - .40 * unten ** 1.2
    y *= 1 - .20 * unten * (1 - vorn)
    y -= .016 * unten * vorn
    z -= .012 * unten * vorn
    p = Vector((x, y, z))
    p += d * .012 * (gauss(d, (.62, -.72, -.28), .26) + gauss(d, (-.62, -.72, -.28), .26))  # Wangen
    p += d * -.017 * (gauss(d, (.40, -.90, .02), .20) + gauss(d, (-.40, -.90, .02), .20))   # Augen
    n = gauss(d, (0, -1, -.24), .10)
    p += Vector((0, -.036, .014)) * n                                                      # Nase
    p += Vector((0, -.006, 0)) * gauss(d, (0, -1, .0), .10)
    p += Vector((0, -.013, 0)) * gauss(d, (0, -1, -.56), .15)                               # Lippen
    return p


WEICH = ("zopf", "pony", "locke", "schal")


def kettengewicht(p, kette):
    """Gewichte eines Punktes entlang einer Knochenkette, weich von Glied zu Glied."""
    p, best = Vector(p), (9, 0)
    for i, n in enumerate(kette):
        a, b = Vector(GELENKE[n][0]), Vector(GELENKE[n][1])
        t = min(max((p - a).dot(b - a) / (b - a).length_squared, 0), 1)
        best = min(best, ((a.lerp(b, t) - p).length, i + t))
    x = min(max(best[1] - .5, 0), len(kette) - 1)
    i = min(int(x), len(kette) - 2)
    return {kette[i]: 1 - (x - i), kette[i + 1]: x - i}


def zopf_ordnen(F):
    kette = [n for n in GELENKE if n.startswith("zopf")]
    F.w = [kettengewicht(p, kette) if any(k.startswith("zopf") for k in w) else w for p, w in zip(F.p, F.w)]


def bauen(dazu=None, kopf=None):
    """Baut die ganze Figur. `kopf`: Entwurf aus koepfe.py, sonst der allererste. `dazu(F)` darf vor dem Vergrößern weitere Teile anhängen."""
    F = Form(); F.marken = {}; F.grenzen = []
    ab = lambda teil: F.grenzen.append((teil, len(F.p)))      # ab hier gehört alles zu diesem Teil, siehe tilda_teile.py
    rnd = random.Random(3)
    K = {"kopf": 1}

    # ---- Kopf ----
    def hautfarbe(ringe, seg):
        aus = []
        for i in range(ringe + 1):
            a = math.pi * min(max(i / ringe, .004), .996)
            for j in range(seg):
                b = 2 * math.pi * j / seg
                d = Vector((math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a)))
                r = gauss(d, (.60, -.76, -.24), .22) + gauss(d, (-.60, -.76, -.24), .22) + 1.0 * gauss(d, (0, -1, -.22), .10)
                aus.append(misch(HAUT, farbe("#e2583f"), min(.55 * r, .6)))
        return aus
    F.kugel(KOPF, (.150, .155, .172), hautfarbe(19, 26), 26, 19, gewichte=K, verform=kopfform)
    F.schlauch([(0, .012, 1.33), (0, .008, 1.40), (0, 0, 1.47)], [.052, .046, .050], misch(HAUT, HAUT2, .5), 12,
               gewichte=[{"brust": 1}, {"hals": 1}, {"kopf": 1}])

    F.kugel(KOPF + Vector((0, -.166, -.036)), (.019, .020, .016), [misch(HAUT, farbe('#e2583f'), .22)] * 7, 10, 6, gewichte=K)
    v0 = len(F.p)
    # Auge: Ringe mit harten Farbgrenzen, sitzt schräg im Kopf
    M = Vector((.060, -.092, 1.585))
    blick = Vector((.13, -1, -.02)).normalized()
    rechts = Vector((0, 0, 1)).cross(-blick).normalized()
    hoch = (-blick).cross(rechts).normalized() * -1
    hoch = hoch if hoch.z > 0 else -hoch
    def aug(winkel, r, seg=16):
        a = math.radians(winkel)
        return [M + blick * math.cos(a) * r + (rechts * math.cos(t) * 1.02 + hoch * math.sin(t) * 1.16) * math.sin(a) * r
                for t in (2 * math.pi * j / seg for j in range(seg))]
    r = .057
    stufen = [(1, DUNKEL), (12, DUNKEL), (12.2, farbe("#7dffd0")), (22, farbe("#1fae8f")), (29, farbe("#0b5a5e")),
              (29.2, farbe("#0a2a33")), (33, farbe("#0a2a33")), (33.2, WEISS), (58, WEISS), (100, farbe("#cdb9b4"))]
    F.ringe([aug(w, r) for w, _ in stufen], [c for _, c in stufen], GLANZ, K)
    for dx, dz, g in ((.013, .017, .0085), (-.012, -.012, .0045)):
        F.kugel(M + blick * (r - .002) + rechts * -dx + hoch * dz, (g, .004, g), (1.6, 1.6, 1.6), 8, 5, LICHT, K)
    # Oberlid mit kräftigem Wimpernstrich
    def lid(w0, w1, r, farb, mat=MATT):
        ringe = []
        for i in range(4):
            h = math.radians(w0 + (w1 - w0) * i / 3)
            for_ = []
            for rr in (r, r - .007):
                reihe = []
                for j in range(9):
                    b = math.radians(-80 + 160 * j / 8)
                    v = blick * math.cos(b) * math.cos(h) + rechts * math.sin(b) * .98 + hoch * math.cos(b) * math.sin(h) * 1.16
                    reihe.append(M + v * rr)
                for_ += reihe if rr == r else reihe[::-1]
            ringe.append(for_)
        F.ringe(ringe, farb, mat, {"lid.L": 1})
    lid(36, 100, .0625, misch(HAUT, HAUT2, .45))
    lid(29, 40, .0655, DUNKEL)
    # Wimpernspitze außen
    a = M + rechts * -.050 * (1 if rechts.x < 0 else -1) + hoch * .018 + blick * .022
    F.schlauch([a, a + Vector((.012, .004, .008)), a + Vector((.024, .012, .020))], [(.008, .004), (.006, .003), (.001, .001)],
               DUNKEL, 6, gewichte={"lid.L": 1})
    # Braue
    F.schlauch(bez([(.022, -.156, 1.652), (.055, -.172, 1.682), (.112, -.118, 1.668)], 7),
               [(.008, .006), (.0125, .008), (.013, .008), (.012, .008), (.010, .007), (.007, .005), (.002, .002)],
               HAAR, 8, gewichte={"braue.L": 1}, quer=(0, 0, 1))
    # Ohr
    F.kugel((.146, .012, 1.565), (.016, .028, .038), misch(HAUT, farbe("#e2583f"), .3), 10, 7, gewichte=K)
    F.kugel((.158, .010, 1.522), .009, MESSING, 6, 3, GLANZ, K)
    # Sommersprossen
    for sx, sz in ((.052, 1.527), (.068, 1.532), (.061, 1.516)):
        d = Vector((sx / .15, -math.sqrt(max(0, 1 - (sx / .15) ** 2)), (sz - 1.585) / .172)).normalized()
        q = kopfform(d, Vector((d.x * .150, d.y * .155, d.z * .172)))
        F.kugel(KOPF + q, (.0042, .0016, .0036), farbe("#b8603c"), 5, 3, gewichte=K)
    F.spiegeln(v0, len(F.p))
    # Mund: verschmitzt, eine Seite höher
    mb = bez([(-.030, -.142, 1.476), (.004, -.166, 1.462), (.042, -.136, 1.486)], 7)
    F.schlauch(mb, [(.001, .002)] + [(.0056, .005)] * 5 + [(.001, .002)], farbe("#6e1a1e"), 6, gewichte={"mund": 1}, quer=(0, 0, 1))

    F.marken["gesicht"] = (0, len(F.p))
    # ---- Haare ----
    def haarfarbe(n, hell=1.0):
        return [misch(misch(HAAR, HAAR2, min(1, 2 * i / (n - 1))), HAAR3, max(0, 2 * i / (n - 1) - 1) * hell) for i in range(n)]
    def kappe(d, q):
        p = kopfform(d, q) if d.y < 0 else q
        welle = .006 * math.sin(9 * math.atan2(d.x, d.y + .4)) * (1 - abs(d.z))
        return p * (1.075 + welle * 4) + Vector((0, .012, .012))
    ringe, farb = [], []
    for i in range(7):
        ring = []
        for j in range(16):
            b = 2 * math.pi * j / 16
            vorn = glatt(-.35, -1, math.sin(b))
            ende = math.radians(118 - 62 * vorn - 8 * glatt(.2, -.3, math.sin(b)) * (1 - vorn))
            a = max(ende * i / 6, .01)
            d = Vector((math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a)))
            ring.append(KOPF + kappe(d, Vector((d.x * .150, d.y * .155, d.z * .172))))
        ringe.append(ring)
        farb.append(misch(HAAR2, HAAR, .5 + i / 16))
    F.ringe(ringe, farb, MATT, K)

    def straehne(p, breit, dick, n=6, gew=K, hell=1.0, quer=None):
        bahn = bez(p, n)
        prof = [math.sin(math.pi * min(1, .28 + .72 * i / (n - 1))) ** .75 for i in range(n)]
        prof[-1] = .04
        q = quer or tuple((Vector(p[-1]) - Vector(p[0])).cross(bahn[n // 2] - KOPF).normalized())
        F.schlauch(bahn, [(breit * k, dick * k) for k in prof], haarfarbe(n, hell), 6, MATT, gew, quer=q, eck=1.7)
    # Pony: große, seitlich gefegte Büschel
    for p, b, d in (
        ([(-.03, -.10, 1.765), (.05, -.20, 1.80), (.12, -.185, 1.70), (.150, -.125, 1.635)], .040, .020),
        ([(-.03, -.10, 1.770), (-.01, -.215, 1.79), (.06, -.215, 1.725), (.075, -.178, 1.672)], .036, .018),
        ([(-.02, -.10, 1.770), (-.08, -.20, 1.80), (-.12, -.19, 1.72), (-.135, -.130, 1.650)], .042, .020),
        ([(-.02, -.11, 1.768), (-.05, -.215, 1.79), (-.04, -.215, 1.74), (-.045, -.190, 1.690)], .028, .015),
        ([(.02, -.06, 1.78), (.10, -.12, 1.83), (.175, -.08, 1.72), (.170, -.055, 1.56), (.150, -.090, 1.475)], .034, .020),
        ([(-.02, -.06, 1.78), (-.10, -.12, 1.83), (-.175, -.08, 1.72), (-.170, -.055, 1.56), (-.146, -.090, 1.49)], .034, .020),
    ):
        straehne(p, b, d)
    # Oberkopf: nach hinten gekämmt, mit frechem Wirbel
    for x in (-.10, -.05, 0, .05, .10):
        h = 1.835 - abs(x) * .5
        straehne([(x * .7, -.09, 1.765), (x * 1.1, -.05, h + .02), (x * 1.2, .08, h + .01), (x * .6, .165, 1.725)], .036, .022, 7, hell=.3)
    # Frecher Wirbel am Ansatz
    for p, b, d in (([(.00, -.07, 1.775), (.04, -.11, 1.87), (.11, -.08, 1.90), (.165, -.06, 1.845)], .034, .020),
                    ([(-.01, -.03, 1.785), (.01, -.03, 1.89), (.06, .02, 1.925), (.125, .05, 1.90)], .030, .018),
                    ([(-.02, -.06, 1.78), (-.06, -.08, 1.87), (-.12, -.04, 1.875), (-.165, -.02, 1.82)], .030, .018)):
        straehne(p, b, d)
    # Seiten: straff nach hinten zum Zopf gezogen
    for z0, z1, y0, br in ((1.735, 1.765, -.07, .034), (1.690, 1.750, -.075, .036), (1.640, 1.730, -.060, .036), (1.590, 1.715, -.005, .034), (1.545, 1.695, .030, .032)):
        for s_ in (-1, 1):
            w = .150 * math.sqrt(max(.1, 1 - ((z0 - 1.585) / .185) ** 2)) + .010
            straehne([(s_ * w * .93, y0, z0), (s_ * (w + .050), y0 + .06, z0 + .025), (s_ * (w + .012), .155, z1 - .02), (s_ * .022, .178, z1 - .03)], br, .019, 7, hell=.45,
                     quer=(0, -.25, 1))
    # Nacken
    for x in (-.10, -.035, .035, .10):
        straehne([(x, .105, 1.62), (x * 1.15, .185, 1.55), (x * 1.1, .15, 1.47), (x * 1.3, .19, 1.425)], .042, .020, 6, hell=.5)
    # Haarband und wilder Zopf
    F.schlauch([(0, .150, 1.715), (0, .185, 1.728)], [.043, .040], ROT, 10, gewichte=K)
    zg = [{"zopf1": 1}, {"zopf1": .8, "zopf2": .2}, {"zopf1": .2, "zopf2": .8}, {"zopf2": 1},
          {"zopf2": .4, "zopf3": .6}, {"zopf3": 1}, {"zopf3": 1}]
    for dx, dz, l, b in ((0, .02, 1.0, .062), (.05, .00, .86, .048), (-.05, -.01, .90, .048), (.02, -.05, .74, .046),
                         (-.02, .065, .80, .040), (.075, .045, .62, .030), (-.08, .03, .60, .030)):
        p = [(0, .165, 1.722), (dx * .8, .165 + .15 * l, 1.80 + dz), (dx * 1.7, .165 + .30 * l, 1.76 + dz * 1.6),
             (dx * 2.2, .165 + .36 * l, 1.60 + dz * 1.6), (dx * 1.6, .165 + .42 * l, 1.50 + dz * 2.4)]
        straehne(p, b * 1.08, b * .66, 7, zg, quer=(1, 0, 0))

    F.marken["haare"] = (F.marken["gesicht"][1], len(F.p))
    # ---- Hemd und Weste ----
    ab("Oberteil")
    def oval(z, rx, ry, cy=0, seg=16, eck=2.3):
        r = []
        for j in range(seg):
            a = 2 * math.pi * j / seg
            c, s = math.cos(a), math.sin(a)
            r.append((math.copysign(abs(c) ** (2 / eck), c) * rx, cy + math.copysign(abs(s) ** (2 / eck), s) * ry, z))
        return r
    def rumpf(z):
        if z < 1.0: return {"huefte": 1}
        if z < 1.08: return {"huefte": .3, "bauch": .7}
        if z < 1.17: return {"bauch": .5, "brust": .5}
        return {"brust": 1}
    T = [(.95, .118, .088, .002), (1.02, .108, .080, .004), (1.10, .121, .090, 0), (1.18, .138, .104, -.006),
         (1.25, .148, .104, 0), (1.31, .132, .088, .006), (1.35, .090, .070, .010), (1.375, .062, .058, .012)]
    F.ringe([oval(*t) for t in T], [misch(HEMD, HEMD2, .35 if i < 3 else 0) for i in range(len(T))], gewichte=[rumpf(t[0]) for t in T])
    TW = [(.925, .142, .110, .004, 24), (.945, .136, .104, .004, 19), (1.02, .121, .092, .004, 13), (1.10, .134, .102, 0, 12),
          (1.18, .152, .117, -.006, 17), (1.25, .160, .117, 0, 26), (1.305, .143, .101, .006, 38), (1.335, .110, .085, .010, 52)]
    ringe = []
    for z, rx, ry, cy, offen in TW:
        aussen, innen = [], []
        for j in range(18):
            a = math.radians(-90 + offen + (360 - 2 * offen) * j / 17)
            c, s = math.cos(a), math.sin(a)
            e = 2 / 2.3
            x, y = math.copysign(abs(c) ** e, c), math.copysign(abs(s) ** e, s)
            aussen.append((x * rx, cy + y * ry, z)); innen.append((x * (rx - .014), cy + y * (ry - .014), z))
        ringe.append(aussen + innen[::-1])
    F.ringe(ringe, [WESTE2] + [WESTE] * (len(TW) - 1), gewichte=[rumpf(t[0]) for t in TW])
    for i, (z, rx, ry, cy, o) in enumerate(TW[1:5]):
        for s in (-1, 1):
            a = math.radians(-90 + s * (o + 9))
            F.kugel((math.cos(a) * rx * 1.02, cy + math.sin(a) * ry * 1.03, z + .02), (.010, .007, .010), MESSING, 6, 3, GLANZ, rumpf(z))
    # Kragen der Weste
    # ---- Gürtel ----
    ab("Unterteil")
    G = {"huefte": 1}
    F.ringe([oval(z, rx, ry, .004, 18) for z, rx, ry in ((.885, .150, .118), (.890, .158, .126), (.928, .152, .120), (.933, .143, .111))],
            [LEDER2, LEDER, LEDER, LEDER2], gewichte=G)
    F.kasten((0, -.124, .908), (.062, .020, .052), MESSING, .007, GLANZ, G)
    F.kasten((0, -.134, .908), (.034, .010, .026), LEDER2, .003, MATT, G)
    for x, y, d, b, h in ((.128, -.074, .95, .078, .092), (-.120, -.080, -.90, .070, .082), (-.158, .035, -1.7, .072, .100)):
        F.kasten((x, y, .862), (b, .046, h), LEDER, .012, MATT, G, d)
        R = Matrix.Rotation(d, 3, "Z")
        F.kasten(Vector((x, y, .888)) + R @ Vector((0, -.010, 0)), (b * 1.08, .042, h * .45), misch(LEDER, LEDER2, .6), .010, MATT, G, d)
        F.kugel(Vector((x, y, .874)) + R @ Vector((0, -.034, 0)), .008, MESSING, 6, 3, GLANZ, G)
    # Nägel und Meißel in der Tasche
    for i, (dx, l) in enumerate(((-.018, .05), (0, .07), (.018, .045))):
        F.schlauch([(.128 + dx * .6, -.074 + dx, .90), (.130 + dx * .6, -.078 + dx, .90 + l)], [.006, .007], STAHL if i != 1 else ROT, 6, GLANZ, G)
    # Seil mit Haken an der linken Hüfte
    for i in range(2):
        R = .068 - i * .012
        ring = [Vector((.170 + i * .020, .045 + math.cos(t) * R * .85, .825 + math.sin(t) * R * 1.25)) for t in (2 * math.pi * k / 14 for k in range(15))]
        F.schlauch(ring, .016, [misch(SEIL, LEDER, .45 * (k % 2)) for k in range(15)], 5, gewichte=G, quer=(1, 0, 0))
    F.schlauch(bez([(.195, .045, .80), (.200, .045, .70), (.205, .100, .665), (.205, .120, .735)], 8),
               [.009, .010, .011, .011, .010, .009, .007, .002], STAHL, 8, GLANZ, G)

    # ---- Hose mit weitem Schlag ----
    F.ringe([oval(z, rx, ry, .004, 18) for z, rx, ry in ((.965, .118, .090), (.90, .142, .110), (.84, .150, .118), (.79, .128, .105), (.765, .06, .07))],
            [HOSE] * 5, gewichte=G)
    v0 = len(F.p)
    bein = [((.078, .004, .90), .084, .098), ((.082, .002, .78), .083, .096), ((.088, -.004, .64), .072, .082), ((.092, -.006, .53), .060, .067),
            ((.093, -.004, .46), .058, .064), ((.096, .004, .36), .074, .084), ((.100, .010, .24), .108, .124), ((.104, .010, .13), .146, .168),
            ((.105, .008, .085), .160, .184), ((.105, .008, .080), .148, .170), ((.102, .008, .16), .085, .10)]
    bg = [{"huefte": .75, "oberschenkel.L": .25}, {"huefte": .15, "oberschenkel.L": .85}, {"oberschenkel.L": 1}, {"oberschenkel.L": .8, "unterschenkel.L": .2},
          {"oberschenkel.L": .3, "unterschenkel.L": .7}] + [{"unterschenkel.L": 1}] * 6
    seg = 20
    ringe, farb = [], []
    for i, (m, rx, ry) in enumerate(bein):
        ring = []
        for j in range(seg):
            a = 2 * math.pi * j / seg
            f = 1 + (.045 * math.sin(a * 5 + 1) * glatt(.40, .10, m[2]) if i < 10 else 0)
            ring.append((m[0] + math.cos(a) * rx * f, m[1] + math.sin(a) * ry * f, m[2]))
            c = misch(HOSE, HOSE2, .75 if j % 2 else 0)
            farb.append(HOSE2 if i > 8 else misch(c, farbe("#3d5a92"), .35 * glatt(.45, .1, m[2])) if j % 2 == 0 else c)
        ringe.append(ring)
    F.ringe(ringe, farb, gewichte=bg)
    # Knieschutz
    F.kugel((.093, -.060, .485), (.052, .026, .066), [misch(LEDER, LEDER2, abs(i - 3) / 4) for i in range(7)], 10, 6,
            gewichte={"oberschenkel.L": .45, "unterschenkel.L": .55})
    F.kugel((.093, -.084, .485), (.010, .006, .010), MESSING, 6, 3, GLANZ, {"oberschenkel.L": .45, "unterschenkel.L": .55})
    # ---- Schuh ----
    ab("Schuhe")
    S = {"fuss.L": 1}
    def sohle(z, ein, h=0):
        r = []
        for j in range(20):
            a = 2 * math.pi * j / 20
            y = math.sin(a) * (.158 - ein)
            b = (.066 if y < 0 else .054) - ein
            r.append((.105 + math.copysign(abs(math.cos(a)) ** .75, math.cos(a)) * b, -.050 + y, z + h * glatt(-.05, -.2, y)))
        return r
    F.ringe([sohle(.0, .006, .014), sohle(.006, 0, .014), sohle(.040, 0, .012), sohle(.044, .006, .012)], DUNKEL, gewichte=S)
    F.ringe([sohle(.040, .010, .012), sohle(.050, .004, .012), sohle(.062, .004, .012), sohle(.066, .010, .012)], farbe("#c98f55"), gewichte=S)
    schuh = [(.088, .046, .10), (.060, .056, .165), (.010, .056, .185), (-.045, .058, .150), (-.095, .062, .122), (-.145, .062, .108), (-.185, .046, .088), (-.203, .015, .070)]
    ringe = []
    for y, b, h in schuh:
        ringe.append([(.105 + math.copysign(abs(math.cos(a)) ** .8, math.cos(a)) * b, y, .056 + max(0, math.sin(a)) ** .85 * (h - .056)) for a in (2 * math.pi * j / 12 for j in range(12))])
    F.ringe(ringe, [LEDER2] * 8, gewichte=S)
    F.kugel((.105, -.168, .066), (.058, .046, .038), farbe('#6f8296'), 10, 5, GLANZ, S)
    F.schlauch([(.10, .012, .12), (.10, .012, .24)], [.056, .054], LEDER2, 12, gewichte={"fuss.L": .5, "unterschenkel.L": .5})
    for y, z in ((-.045, .152), (-.070, .138), (-.095, .125)):
        F.schlauch([(.068, y, z - .008), (.105, y - .003, z + .003), (.142, y, z - .008)], .006, HEMD, 6, gewichte=S)

    # ---- Arm ----
    ab("Oberteil")
    O, U, H = {"oberarm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    a, b, c = (Vector(GELENKE[n][0]) for n in ("oberarm.L", "unterarm.L", "hand.L"))
    r1, r2 = (b - a), (c - b)
    F.schlauch([a + Vector((-.070, 0, .020)), a + Vector((-.020, 0, .008)), a + r1 * .22, a + r1 * .5, a + r1 * .74, a + r1 * .86],
               [.030, .066, .077, .072, .078, .056], [HEMD, HEMD, HEMD, HEMD, HEMD2, HEMD2], 14,
               gewichte=[{"brust": .7, "oberarm.L": .3}, {"brust": .3, "oberarm.L": .7}, O, O, O, O])
    F.schlauch([a + r1 * .76, a + r1 * .78, a + r1 * .86, a + r1 * .90], [.058, .076, .075, .056], HEMD2, 12, gewichte=O)
    ab("Koerper")
    F.schlauch([a + r1 * .82, b, b + r2 * .22, b + r2 * .5, b + r2 * .85], [.041, .040, .046, .041, .032], [HAUT] * 5, 12,
               gewichte=[O, {"oberarm.L": .5, "unterarm.L": .5}, U, U, U])
    # Handschuh mit Stulpe
    F.schlauch([b + r2 * .52, b + r2 * .56, b + r2 * .80, b + r2 * 1.0], [.052, .060, .048, .040], [LEDER2, LEDER, LEDER, LEDER], 14, gewichte=[U, U, U, {"unterarm.L": .5, "hand.L": .5}])
    F.schlauch([b + r2 * .74, b + r2 * .78, b + r2 * .84], [.050, .054, .048], ROT, 12, gewichte=U)
    h = (Vector(GELENKE["hand.L"][1]) - c).normalized()
    F.kugel(c + h * .050, (.034, .052, .058), LEDER, 10, 7, gewichte=H)
    for i in range(4):
        y = -.038 + i * .0255
        l = (.92, 1.05, 1.0, .82)[i]
        w = c + h * .088 + Vector((.004, y, 0))
        F.schlauch([w, w + h * .034 * l + Vector((-.004, 0, 0)), w + h * .050 * l + Vector((-.030, 0, 0)), w + h * .034 * l + Vector((-.050, 0, 0))],
                   [.0165, .0170, .0155, .012], [LEDER, misch(LEDER, HAUT, .3), HAUT, HAUT], 6, gewichte=H)
    w = c + h * .030 + Vector((-.008, -.040, 0))
    F.schlauch([w, w + Vector((-.014, -.030, -.026)), w + Vector((-.026, -.026, -.058)), w + Vector((-.030, -.012, -.074))],
               [.019, .019, .016, .011], [LEDER, LEDER, HAUT, HAUT], 8, gewichte=H)
    m0 = len(F.p); F.spiegeln(v0, m0)
    # Die gespiegelte Seite gehört zu denselben Teilen
    vor_ = [t for t, i in F.grenzen if i <= v0][-1]
    F.grenzen += [(vor_, m0)] + [(t, i - v0 + m0) for t, i in list(F.grenzen) if v0 < i < m0]

    # ---- Halstuch ----
    ab("Koerper")
    B = {"brust": 1}
    for i, (z, r, d) in enumerate(((1.372, .098, .034), (1.402, .083, .030))):
        ring = [Vector((math.cos(t) * r, .008 - .010 * math.sin(t) * -1 + math.sin(t) * r * .92, z + .016 * math.sin(t + .4 + i) + .006 * math.sin(5 * t))) for t in (2 * math.pi * k / 18 for k in range(19))]
        F.schlauch(ring, [d * (1 + .13 * math.sin(k * 2.1 + i)) for k in range(19)], [misch(ROT, ROT2, .5 + .5 * math.sin(k * 2.1 + i)) for k in range(19)], 7, gewichte=B, quer=(0, 0, 1))
    # Zipfel vorn
    ringe = []
    for z, b, y in ((1.385, .082, -.082), (1.34, .080, -.122), (1.29, .056, -.133), (1.24, .026, -.130), (1.215, .003, -.126)):
        ringe.append([(math.cos(t) * b, y + .035 * abs(math.cos(t)) ** 2 * (b / .08) + math.sin(t) * .010, z) for t in (2 * math.pi * k / 12 for k in range(12))])
    F.ringe(ringe, [ROT2, ROT, ROT, ROT, ROT2], gewichte=B)
    # Knoten und zwei lange wehende Enden
    F.kugel((0, .108, 1.372), (.036, .030, .032), ROT, 10, 7, gewichte=B)
    for s, seite, br in (("a", 1, .064), ("b", -1, .054)):
        kn = [Vector(GELENKE[f"schal_{s}{i}"][0]) for i in range(1, 5)] + [Vector(GELENKE[f"schal_{s}4"][1])]
        bahn, gew, rad = [], [], []
        for i in range(13):
            t = i / 12 * 4
            k = min(int(t), 3)
            bahn.append(kn[k].lerp(kn[k + 1], t - k))
            g = {f"schal_{s}{k + 1}": 1.0}
            u = t - k
            if u > .5 and k < 3: g = {f"schal_{s}{k + 1}": 1.5 - u, f"schal_{s}{k + 2}": u - .5}
            elif u < .5 and k > 0: g = {f"schal_{s}{k + 1}": .5 + u, f"schal_{s}{k}": .5 - u}
            gew.append(g)
            rad.append((br * (.35 + .65 * glatt(0, 3.4, t)) * (1 if i < 12 else .75), .0085))
        F.schlauch(bahn, rad, [misch(ROT2, ROT, glatt(0, 4, i)) if i < 11 else HEMD if i == 11 else ROT for i in range(13)], 8, gewichte=gew,
                   quer=(1, 0, .35 * seite), eck=2.6)

    # ---- Schieferhammer auf dem Rücken ----
    ab("Waffe")
    # Schräg über den Rücken: Stiel nach links unten, Kopf über der rechten Schulter
    u, o = Vector((.20, .135, .93)), Vector((-.235, .150, 1.46))
    ri = (o - u).normalized()
    B = {"hammer": 1}
    F.schlauch([u, u + ri * .03, u.lerp(o, .3), u.lerp(o, .31), o], [.017, .021, .020, .015, .016], [LEDER2, LEDER2, LEDER2, HOLZ, HOLZ], 10, gewichte=B)
    qu = ri.cross(Vector((0, 1, 0))).normalized()
    F.schlauch([o + qu * -.085, o + qu * -.075, o + qu * -.03, o + qu * -.026, o + qu * .03, o + qu * .09, o + qu * .175],
               [(.034, .034), (.038, .038), (.038, .038), (.028, .030), (.032, .034), (.026, .026), (.003, .010)], STAHL, 8, GLANZ, B, eck=3.2)
    F.kugel(o + ri * .034, (.018, .018, .014), HOLZ, 8, 5, gewichte=B)
    # Tragegurt
    ab("Oberteil")
    gurt = [(-.128, .06, 1.315), (-.095, -.045, 1.335), (-.05, -.125, 1.22), (.03, -.122, 1.10), (.105, -.075, 1.01), (.135, .02, .97), (.09, .108, 1.02), (0, .125, 1.16), (-.09, .115, 1.28)]
    F.schlauch(gurt + gurt[:1], (.007, .019), LEDER, 8, gewichte=[rumpf(p[2]) for p in gurt + gurt[:1]], quer=(.75, -.3, .6), eck=3)
    ab("Ende")
    if kopf:
        import koepfe
        von, bis = F.marken["gesicht"][0], F.marken["haare"][1]
        F = koepfe.teilform(F, [(0, von), (bis, len(F.p))])
        koepfe.GROB = True
        echt = os.environ.get("ECHT")          # Entwurf aus echtkopf.py: W, M oder V
        if echt: import echtkopf; echtkopf.gesicht(F, echtkopf.STUFEN[echt], koepfe.GESICHTER[kopf])
        else: koepfe.gesicht(F, koepfe.GESICHTER[kopf])
        koepfe.FRISUREN[kopf](F)
    if dazu:
        dazu(F)
    zopf_ordnen(F)
    uebertreibe(F, "kopf", (0, .01, 1.425), 1.20)
    for s_, x in ((".L", 1), (".R", -1)):
        uebertreibe(F, "hand" + s_, (x * .325, 0, .835), 1.24)
        uebertreibe(F, "fuss" + s_, (x * .100, .02, 0), 1.16)
    return F


def uebertreibe(F, wurzel, drehpunkt, mal, boden=False):
    """Vergrößert alles, was an einem Knochen hängt: großer Kopf, kräftige Hände und Schuhe."""
    dazu = {wurzel}
    for n, (_, _, e) in GELENKE.items():
        if e in dazu:
            dazu.add(n)
    P = Vector(drehpunkt)
    skal = lambda q, g: P + (Vector(q) - P) * (1 + (mal - 1) * g)
    for i, w in enumerate(F.w):
        g = sum(v for k, v in w.items() if k in dazu) / (sum(w.values()) or 1)
        if g:
            F.p[i] = skal(F.p[i], g)
    for n in dazu:
        a, b, e = GELENKE[n]
        GELENKE[n] = (tuple(a) if n == wurzel else tuple(skal(a, 1)), tuple(skal(b, 1)), e)


def skelett(ob):
    arm = bpy.data.armatures.new("Skelett")
    ar = bpy.data.objects.new("Tilda", arm)
    bpy.context.scene.collection.objects.link(ar)
    bpy.context.view_layer.objects.active = ar
    bpy.ops.object.mode_set(mode="EDIT")
    for n, (a, b, e) in GELENKE.items():
        k = arm.edit_bones.new(n)
        k.head, k.tail = a, b
    for n, (_, _, e) in GELENKE.items():
        if e:
            arm.edit_bones[n].parent = arm.edit_bones[e]
    bpy.ops.object.mode_set(mode="OBJECT")
    ob.parent = ar
    m = ob.modifiers.new("Skelett", "ARMATURE")
    m.object = ar
    return ar


def pruefen(vor=""):
    studio(620, 900, 32)
    boden = Form(); boden.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80"))
    boden.netz("Boden", strahlen=1)
    for n, auge in (("vorn", (0, -6, 1.15)), ("seite", (-6, 0, 1.15)), ("schraeg", (-3.9, -4.4, 1.7)), ("hinten", (3.6, 4.6, 1.8))):
        kamera(auge, (0, .05, .97), 88)
        bild(vor + n)
    bogen([vor + n for n in ("vorn", "seite", "schraeg", "hinten")], vor + "tilda")
    bpy.context.scene.render.resolution_y = 620
    for n, auge in (("k1", (0, -3, 1.6)), ("k2", (-1.9, -2.3, 1.68)), ("k3", (-3, -.4, 1.62))):
        kamera(auge, (0, .02, 1.58), 170)
        bild(vor + n)
    bogen([vor + n for n in ("k1", "k2", "k3")], vor + "tilda_kopf")


if __name__ == "__main__":
    leeren()
    Form.messen = 'messen' in sys.argv
    ob = bauen(kopf="E").netz("Tilda_Netz", kante=66, schatten=.28, strahlen=96, ruhig=.045)
    ar = skelett(ob)
    if "bewegung" in sys.argv or "export" in sys.argv:
        import tilda_bewegung
        tilda_bewegung.alle(ar, GELENKE)
        ausgeben("tilda", animation=True)
        if "bilder" in sys.argv:
            tilda_bewegung.pruefen(ar)
    elif "kampf" in sys.argv:
        import tilda_bewegung
        tilda_bewegung.pruefen_kampf(ar, sys.argv[sys.argv.index("kampf") + 1:])
    elif "bilder" in sys.argv:
        pruefen()
