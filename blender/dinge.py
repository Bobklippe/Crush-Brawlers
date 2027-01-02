"""Gegenstände für die Spezialangriffe: Dachziegel, Sturmlaterne, Blech, Seilhaken, Schornstein.
Aufruf: python blender/dinge.py [bilder] [export]"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import onno

ZIEGEL, ZIEGEL2, ZINN, ZINN2, SEIL = farbe("#d8552f"), farbe("#8f2f1c"), farbe("#a9bccb"), farbe("#5f7486"), farbe("#c9a266")
FUGE, STEIN, RUSS, EFEU = farbe("#6b5148"), farbe("#c7ab8c"), farbe("#1b1418"), farbe("#4c7a32")
X = {"x": 1}


def ziegel():
    """Gewölbter Mönchziegel, liegt in x, wirbelt um y."""
    F = Form(); R = []
    for i in range(7):
        x = -.21 + .07 * i; b = .115 + .022 * (i / 6)
        aussen = [(x, math.cos(t) * b, math.sin(t) * b * .72 - .03) for t in (math.pi * j / 9 for j in range(10))]
        innen = [(x, math.cos(t) * (b - .026), math.sin(t) * (b - .026) * .72 - .03) for t in (math.pi * j / 9 for j in range(9, -1, -1))]
        R.append(aussen + innen)
    F.ringe(R, [ZIEGEL2, ZIEGEL, ZIEGEL, misch(ZIEGEL, farbe("#f08a4c"), .4), ZIEGEL, ZIEGEL, ZIEGEL2], gewichte=X)
    F.kasten((-.18, 0, .062), (.035, .06, .03), ZIEGEL2, .008, MATT, X)
    return F


def lampe():
    """Kleine Sturmlaterne mit Standfuß und Bügel, steht auf z = 0."""
    F = Form()
    onno.laterne(F, Vector((0, 0, .215)), Vector((0, 0, 1)), X)
    F.schlauch([(.13 * math.cos(t), 0, .34 + .13 * math.sin(t)) for t in (math.pi * k / 10 for k in range(11))], .010, onno.EISEN, 5, GLANZ, X)
    return F


def blech():
    """Verzinktes Dachblech mit Falzen, Fläche nach vorn (-y)."""
    F = Form()
    F.kasten((0, 0, 0), (.62, .022, .86), ZINN, .010, GLANZ, X, 1.0)
    for x in (-.24, -.08, .08, .24): F.kasten((x, -.018, 0), (.035, .030, .84), misch(ZINN, farbe("#e6f2fa"), .5), .010, GLANZ, X)
    for z in (-.42, .42): F.kasten((0, -.004, z), (.66, .040, .045), ZINN2, .010, GLANZ, X)
    for x in (-.27, .27):
        for z in (-.36, .36): F.kugel((x, -.030, z), (.018, .012, .018), ZINN2, 6, 4, GLANZ, X)
    return F


def haken():
    """Dreizackiger Wurfhaken, Spitze nach oben, Seil hängt an z = 0."""
    F = Form()
    F.schlauch([(0, 0, 0), (0, 0, .20)], [.018, .022], onno.EISEN, 7, GLANZ, X)
    for k in range(3):
        a = 2 * math.pi * k / 3 + math.pi / 2; c, s = math.cos(a), math.sin(a)
        F.schlauch([(c * r, s * r, z) for r, z in ((0, .19), (.06, .24), (.125, .20), (.145, .11), (.120, .07))], [.020, .019, .017, .013, .003], misch(onno.EISEN, ZINN, .5), 6, GLANZ, X)
    F.schlauch([(.035 * math.cos(t), 0, -.03 + .035 * math.sin(t)) for t in (2 * math.pi * k / 10 for k in range(11))], .009, onno.MESSING, 5, GLANZ, X)
    return F


def schornstein():
    """Gemauerter Schornstein mit Hut und zwei Töpfen, fällt mit dem Fuß voran. Mitte bei z = 0."""
    F = Form(); w = random.Random(4)
    F.kasten((0, 0, 0), (.62, .52, .96), FUGE, .012, MATT, X)
    for r in range(8):
        z = -.42 + r * .12
        for s in (-1, 1):
            for i in range(3):
                t = -.23 + .23 * i + (.055 if r % 2 else -.02)
                F.kasten((t, s * .268, z), (.205, .05, .098), misch(ZIEGEL2, ZIEGEL, w.random()), .012, MATT, X)
            for i in range(2):
                t = -.125 + .25 * i + (.04 if r % 2 else -.03)
                F.kasten((s * .318, t, z), (.05, .215, .098), misch(ZIEGEL2, ZIEGEL, w.random()), .012, MATT, X)
    for z, b, h, f in ((.51, .80, .075, STEIN), (.57, .72, .06, misch(STEIN, FUGE, .4)), (-.50, .74, .07, FUGE)):
        F.kasten((0, 0, z), (b, b * .86, h), f, .016, MATT, X)
    for x in (-.16, .16):
        F.schlauch([(x, 0, .58), (x, 0, .70), (x, 0, .84), (x, 0, .88)], [.115, .095, .100, .122], misch(ZIEGEL, farbe("#f08a4c"), .3), 12, MATT, X)
        F.schlauch([(x, 0, .879), (x, 0, .886)], [.088, .088], RUSS, 12, MATT, X)
    for a, b in (((-.30, -.27, -.46), (-.12, -.30, -.10)), ((.33, .1, .40), (.33, -.14, .05))):      # Efeu
        F.schlauch([a, tuple((p + q) / 2 + .02 for p, q in zip(a, b)), b], .014, EFEU, 5, MATT, X)
        for k in range(5):
            u = k / 4; F.kugel(tuple(p + (q - p) * u + w.uniform(-.04, .04) for p, q in zip(a, b)), (.05, .035, .05), misch(EFEU, farbe("#7fa63a"), w.random()), 6, 4, MATT, X)
    return F


def mond():
    """Adnayas Mond: Halbmesser 1, Krater und ein schlafendes Gesicht nach vorn (-y)."""
    F = Form(); w = random.Random(11)
    hell, mitte, tief = farbe("#ecd08c"), farbe("#c79a55"), farbe("#7a5243")
    krater = [(Vector((math.sin(a) * math.cos(h), -math.cos(a) * math.cos(h), math.sin(h))), r) for a, h, r in
              [(math.radians(x), math.radians(y), r) for x, y, r in ((-62, 38, .30), (30, 58, .22), (74, 8, .27), (-80, -14, .20), (52, -46, .24), (-28, -62, .26), (128, 24, .34), (-140, 6, .38), (176, -38, .32), (150, 62, .26), (-116, 56, .22), (100, -40, .22), (6, 74, .12), (-44, 14, .10))]]
    def punkt(n):
        ab, farb = 0.0, 0.0
        for k, r in krater:
            d = (n - k).length / r
            if d < 1.35:
                ab += r * .22 * (-(1 - (d / .85) ** 2) if d < .85 else .38 * math.sin((d - .85) / .5 * math.pi)); farb = max(farb, 1 - d if d < 1 else 0)
        u = .5 + .5 * math.sin(n.x * 5 + 1.3) * math.sin(n.z * 6 + n.y * 3)
        return n * (1 + ab), misch(misch(hell, mitte, .55 * u), tief, min(1, farb * 1.5))
    R, C = [], []
    for i in range(1, 24):
        h = math.pi * i / 24 - math.pi / 2; ring = []
        for j in range(40):
            a = 2 * math.pi * j / 40; q, c = punkt(Vector((math.sin(a) * math.cos(h), -math.cos(a) * math.cos(h), math.sin(h))))
            ring.append(q); C.append(c)
        R.append(ring)
    F.ringe(R, C, MATT, X)
    vorn = lambda x, z, ab=.0: Vector((x, -math.sqrt(max(0, 1 - x * x - z * z)) - ab, z))
    dunkel = farbe("#4a2630")
    for s in (-1, 1):        # geschlossene Augen mit Wimpern, runde Bäckchen
        F.schlauch([vorn(s * (.30 + .17 * math.cos(t)), .10 - .12 * math.sin(t), .015) for t in (math.pi * k / 10 for k in range(11))], [.012] + [.030] * 9 + [.012], dunkel, 6, MATT, X)
        for t in (.25, .6): F.schlauch([vorn(s * (.30 + .17 * math.cos(t)), .10 - .12 * math.sin(t), .015), vorn(s * (.30 + .27 * math.cos(t)), .10 - .23 * math.sin(t), .02)], [.022, .006], dunkel, 5, MATT, X)
        F.kugel(vorn(s * .50, -.16, -.055), (.13, .09, .10), farbe("#e2705e"), 12, 8, MATT, X)
    F.kugel(vorn(0, -.06, -.01), (.085, .10, .075), misch(hell, mitte, .3), 12, 8, MATT, X)
    F.schlauch([vorn(.21 * math.cos(t), -.26 - .13 * math.sin(t), .012) for t in (math.pi * k / 12 for k in range(13))], [.010] + [.028] * 11 + [.010], dunkel, 6, MATT, X)
    return F


def sichel():
    """Kleine Mondsichel zum Schaukeln, offen nach oben, die Hände greifen unten bei z = 0. Ein Stern baumelt daran."""
    F = Form(); gold, hell = farbe("#ffd45a"), farbe("#fff3c0"); R = []
    for i in range(23):
        t = math.radians(-205 + 230 * i / 22); u = math.sin(math.pi * i / 22) ** .8; r = .34 - .055 * u; b, d = .008 + .092 * u, .006 + .058 * u
        m = Vector((math.cos(t) * r, 0, .36 + math.sin(t) * r)); n = Vector((math.cos(t), 0, math.sin(t)))
        R.append([m + n * math.cos(a) * b + Vector((0, math.sin(a) * d, 0)) for a in (2 * math.pi * j / 10 for j in range(10))])
    F.ringe(R, [hell if j in (0, 1, 9) else gold for _ in R for j in range(10)], GLANZ, X)
    F.schlauch([R[-1][5], R[-1][5] + Vector((0, 0, -.12))], .006, hell, 5, GLANZ, X)
    s = Vector(R[-1][5]) + Vector((0, 0, -.19)); z = [(s.x + math.sin(a) * (.082 if k % 2 == 0 else .036), s.z + math.cos(a) * (.082 if k % 2 == 0 else .036)) for k, a in ((k, math.pi * k / 5) for k in range(10))]
    F.ringe([[(s.x, -.030, s.z)] * 10, [(x, 0, y) for x, y in z], [(s.x, .030, s.z)] * 10], [hell] * 10 + [gold] * 10 + [hell] * 10, GLANZ, X, deckel=(False, False))
    return F


def ritter(krone=False):
    """Geisterritter auf seinem Pferd, reitet nach +x, Hufe bei z = 0. Die Farbe ist keine Farbe: rot Takt des Beins, grün wie weit es schwingt, blau was weht."""
    F = Form(); K = (0, 0, 0)
    weht = lambda n: [(0, 0, i / (n - 1)) for i in range(n)]
    F.schlauch([(-.74, 0, 1.12), (-.62, 0, 1.16), (-.36, 0, 1.13), (0, 0, 1.08), (.34, 0, 1.12), (.58, 0, 1.16), (.70, 0, 1.18)], [.06, .23, .27, .25, .28, .21, .08], K, 14, MATT, X)
    F.schlauch([(.46, 0, 1.18), (.66, 0, 1.40), (.82, 0, 1.62), (.92, 0, 1.72)], [(.15, .22), (.11, .17), (.085, .13), (.07, .09)], K, 10, MATT, X, quer=(0, 1, 0))
    F.schlauch([(.80, 0, 1.76), (.94, 0, 1.73), (1.10, 0, 1.60), (1.24, 0, 1.47), (1.27, 0, 1.43)], [(.06, .07), (.085, .12), (.065, .085), (.052, .062), (.02, .03)], K, 10, MATT, X, quer=(0, 1, 0))
    for q in (-1, 1): F.schlauch([(.86, q * .05, 1.80), (.85, q * .062, 1.92)], [.030, .003], K, 5, MATT, X)
    F.schlauch([(1.02, 0, 1.76), (1.22, 0, 1.92)], [.024, .002], K, 6, MATT, X)      # Stirndorn der Rossstirn
    for x, vorn in ((.44, 1), (-.52, 0)):
        for q in (-1, 1):
            ph = (.0 if vorn else .5) + (.12 if q > 0 else 0); knie = .06 if vorn else -.10
            b = [(x, q * .13, 1.06), (x + knie * .5, q * .14, .82), (x + knie, q * .14, .56), (x + knie * .2, q * .14, .30), (x, q * .14, .12), (x + .05, q * .14, .0)]
            F.schlauch(b, [.13, .095, .062, .045, .042, .062], [(ph, g, 0) for g in (0, .18, .42, .70, .92, 1)], 7, MATT, X)
    F.schlauch([(-.70, 0, 1.20), (-.92, 0, 1.24), (-1.14, 0, 1.10), (-1.34, 0, .92), (-1.60, 0, .86)], [.05, .085, .10, .075, .004], weht(5), 7, MATT, X)      # Schweif
    for i in range(7):       # Mähne
        u = i / 6; a = Vector((.50 + .38 * u, 0, 1.36 + .42 * u)); F.schlauch([a, a + Vector((-.13, .02, .05)), a + Vector((-.32, .03, -.02))], [.05, .04, .003], [(0, 0, .1), (0, 0, .5), (0, 0, .9)], 5, MATT, X)
    # Reiter
    F.schlauch([(-.10, 0, 1.26), (-.08, 0, 1.46), (-.04, 0, 1.70), (-.02, 0, 1.84), (0, 0, 1.92)], [(.16, .15), (.14, .12), (.21, .15), (.17, .12), (.06, .06)], K, 12, MATT, X, quer=(0, 1, 0))
    F.kugel((.02, 0, 2.04), (.135, .125, .160), K, 12, 9, MATT, X)
    F.schlauch([(.06, 0, 2.02), (.17, 0, 2.00), (.21, 0, 1.96)], [(.11, .05), (.08, .035), (.01, .01)], K, 8, MATT, X, quer=(0, 1, 0))      # Visier
    if krone:
        for i in range(9): a = 2 * math.pi * i / 9; c, r = math.cos(a), math.sin(a); F.schlauch([(.02 + c * .13, r * .125, 2.12), (.02 + c * .16, r * .155, 2.36 if i % 2 == 0 else 2.27)], [.034, .003], K, 5, MATT, X)
    else: F.schlauch([(-.02, 0, 2.19), (-.14, 0, 2.32), (-.34, 0, 2.28), (-.58, 0, 2.12)], [.035, .065, .060, .003], weht(4), 7, MATT, X)      # Helmbusch
    for q in (-1, 1):
        F.kugel((-.03, q * .235, 1.80), (.11, .10, .095), K, 9, 6, MATT, X)
        F.schlauch([(-.06, q * .13, 1.28), (.16, q * .27, 1.16), (.14, q * .30, .88), (.10, q * .30, .66), (.24, q * .30, .62)], [.115, .095, .065, .055, .035], K, 8, MATT, X)
    F.schlauch([(-.03, -.25, 1.78), (-.10, -.34, 1.54), (.16, -.33, 1.46)], [.07, .062, .05], K, 7, MATT, X); F.schlauch([(-.03, .25, 1.78), (.10, .30, 1.54), (.36, .16, 1.46)], [.07, .062, .05], K, 7, MATT, X)
    F.schlauch([(-.52, -.35, 1.42), (.12, -.35, 1.46), (.20, -.35, 1.465), (.24, -.35, 1.468), (.26, -.35, 1.47), (2.10, -.30, 1.60)], [.034, .036, .085, .11, .034, .004], K, 9, MATT, X)      # Lanze
    n, m = 9, 7; R = []
    for i in range(n):
        u = i / (n - 1); R.append([Vector((-.14 - 1.25 * u, (k / (m - 1) - .5) * (.40 + .42 * u), 1.84 - .62 * u - .16 * u * u + .05 * math.sin(k * 2.1 + u * 5) * u)) for k in range(m)])
    F.ringe([r + [p + Vector((.012, 0, -.022)) for p in r[::-1]] for r in R], [(0, 0, i / (n - 1)) for i in range(n)], MATT, X)      # Umhang
    return F


def koenig(): return ritter(True)


def wache():
    """Königswache zu Fuß im Ausfallschritt, stößt nach +x, Sohlen bei z = 0. Farbe wie beim Ritter, nur heißt rot hier: wie weit es beim Stoß mit der Lanze nach vorn geht, und grün: was golden glüht."""
    F = Form(); K = (0, 0, 0); G = (0, 1, 0)
    def reif(m, n, r, d, c=G, zahl=14):       # goldener Ring um ein Glied
        n = Vector(n).normalized(); u = n.orthogonal().normalized(); w = n.cross(u); m = Vector(m)
        F.schlauch([m + u * math.cos(a) * r + w * math.sin(a) * r for a in (2 * math.pi * k / zahl for k in range(zahl + 1))], d, c, 5, MATT, X)
    S = lambda *u: [(r, 0, 0) for r in u]
    weht = lambda n: [(0, 0, i / (n - 1)) for i in range(n)]
    for b, q in (([(-.06, -.12, .94), (.26, -.14, .84), (.50, -.15, .70), (.50, -.15, .40), (.46, -.15, .12)], -1), ([(-.14, .12, .94), (-.34, .14, .74), (-.52, .15, .56), (-.78, .16, .34), (-1.00, .16, .15)], 1)):
        F.schlauch(b, [.135, .125, .095, .085, .060], K, 10, MATT, X)
        # Beinröhren mit ausgestelltem Rand, Kniebuckel mit Dorn
        k, e = Vector(b[2]), Vector(b[-1]); d = (e - k).normalized()
        F.schlauch([k + d * .10, k + d * .16, k + d * .36, e - d * .04], [.135, .108, .100, .088], K, 10, MATT, X)
        reif(k + d * .10, d, .132, .013); reif(e - d * .03, d, .088, .012)
        F.kugel(k, (.128, .115, .128), K, 10, 7, MATT, X); F.schlauch([k + Vector((.09, 0, .03)), k + Vector((.21, 0, .08))], [.045, .004], G, 6, MATT, X)
        e = Vector(b[-1]); F.schlauch([e + Vector((-.07, 0, .0)), e + Vector((.06, 0, -.05)), e + Vector((.30, 0, -.10 if q < 0 else -.14))], [(.055, .06), (.075, .065), (.012, .012)], K, 8, MATT, X)
    F.schlauch([(-.12, 0, .86), (-.08, 0, 1.00), (.00, 0, 1.16), (.10, 0, 1.38), (.17, 0, 1.53), (.22, 0, 1.62)], [(.19, .17), (.16, .14), (.17, .14), (.245, .185), (.18, .13), (.07, .07)], K, 14, MATT, X, quer=(0, 1, 0))
    # Brustharnisch mit Grat, Gürtel und Karo wie an Sojinas Krone
    F.schlauch([(.05, 0, 1.06), (.20, 0, 1.22), (.33, 0, 1.38), (.33, 0, 1.50)], [(.14, .03), (.18, .035), (.17, .035), (.10, .02)], K, 10, MATT, X, quer=(0, 1, 0))
    for q in (-1, 1): F.schlauch([(.13, q * .02, 1.10), (.27, q * .10, 1.28), (.32, q * .17, 1.46)], [.010, .014, .010], G, 5, MATT, X)
    reif((-.10, 0, .95), (.08, 0, 1), .200, .024)
    F.schlauch([(.12, 0, .84), (.13, 0, .96), (.14, 0, 1.08)], [.003, .065, .003], G, 4, MATT, X)
    for i in range(9):       # Waffenrock in Bahnen
        a = 2 * math.pi * i / 9; c, r = math.cos(a), math.sin(a)
        F.schlauch([(-.10 + c * .15, r * .17, .98), (-.14 + c * .22, r * .24, .80), (-.24 + c * .27, r * .30, .58)], [.075, .085, .012], [(0, 0, .0), (0, 0, .25), (0, 0, .6)], 7, MATT, X)
    # Topfhelm mit Kamm, Sehschlitz und Helmbusch
    F.schlauch([(.21, 0, 1.62), (.25, 0, 1.70), (.28, 0, 1.86), (.27, 0, 1.97), (.26, 0, 2.02)], [.115, .140, .145, .105, .01], K, 14, MATT, X)
    F.schlauch([(.34, 0, 1.64), (.42, 0, 1.74), (.435, 0, 1.84), (.40, 0, 1.92)], [(.05, .03), (.055, .035), (.05, .03), (.02, .01)], K, 8, MATT, X, quer=(0, 1, 0))
    for q in (-1, 1):
        F.schlauch([(.455, 0, 1.835), (.415, q * .075, 1.838), (.33, q * .142, 1.850)], [.022, .022, .012], G, 6, MATT, X)      # glühender Sehschlitz
        F.schlauch([(.20, q * .145, 1.90), (.08, q * .20, 2.02), (-.10, q * .24, 2.10)], [(.05, .012), (.06, .014), (.004, .004)], G, 6, MATT, X)      # Schwingen am Helm
    F.schlauch([(.452, 0, 1.83), (.43, 0, 1.68)], [.013, .008], G, 5, MATT, X)
    reif((.215, 0, 1.64), (.1, 0, 1), .128, .015)
    F.schlauch([(.40, 0, 1.94), (.30, 0, 2.05), (.14, 0, 2.02)], [.012, .026, .010], G, 6, MATT, X)
    F.schlauch([(.30, 0, 1.99), (.17, 0, 2.17), (-.06, 0, 2.15), (-.34, 0, 1.96), (-.52, 0, 1.78)], [.035, .070, .080, .060, .004], weht(5), 8, MATT, X)
    for q in (-1, 1):
        for j in range(3): F.kugel((.09 - .01 * j, q * (.235 + .035 * j), 1.50 - .07 * j), (.150 - .018 * j, .115, .085), K, 10, 6, MATT, X)
        F.schlauch([(.225, q * .25, 1.455), (.09, q * .36, 1.44), (-.06, q * .27, 1.455)], .012, G, 5, MATT, X)
    # Beide Hände an der Lanze, sie gehen beim Stoß mit
    F.schlauch([(.08, -.25, 1.46), (-.16, -.38, 1.30), (-.05, -.36, 1.30), (.12, -.31, 1.34)], [.080, .070, .062, .050], S(0, .55, .9, 1), 8, MATT, X)
    F.schlauch([(.12, .24, 1.46), (.36, .12, 1.28), (.56, -.10, 1.32), (.70, -.28, 1.375)], [.080, .068, .060, .050], S(0, .35, .8, 1), 8, MATT, X)
    F.kugel((.12, -.31, 1.34), (.075, .07, .07), (1, 0, 0), 8, 6, MATT, X); F.kugel((.70, -.30, 1.375), (.075, .07, .07), (1, 0, 0), 8, 6, MATT, X)
    F.schlauch([(-.80, -.33, 1.28), (-.20, -.32, 1.32), (1.20, -.29, 1.40), (1.50, -.285, 1.42)], [.026, .030, .030, .030], (1, 0, 0), 8, MATT, X)
    F.schlauch([(1.46, -.285, 1.418), (1.52, -.285, 1.421), (1.66, -.28, 1.43), (2.10, -.27, 1.455)], [(.03, .03), (.11, .026), (.085, .022), (.002, .002)], (1, 0, 0), 8, MATT, X, quer=(0, 0, 1))      # Blatt
    F.schlauch([(1.50, -.285, 1.42), (1.80, -.278, 1.44), (2.11, -.27, 1.456)], [.034, .027, .003], (1, 1, 0), 6, MATT, X)      # glühender Grat
    F.schlauch([(1.38, -.30, 1.40), (1.16, -.31, 1.28), (.92, -.31, 1.30), (.66, -.30, 1.14)], [(.10, .01), (.13, .012), (.11, .012), (.02, .004)], [(1, 0, .1), (.95, 0, .4), (.9, 0, .7), (.85, 0, 1)], 6, MATT, X, quer=(0, 0, 1))      # Wimpel
    n, m = 10, 7; R = []
    for i in range(n):
        u = i / (n - 1); R.append([Vector((.06 - 1.35 * u, (k / (m - 1) - .5) * (.42 + .46 * u), 1.58 - .62 * u - .22 * u * u + .06 * math.sin(k * 2.1 + u * 5) * u)) for k in range(m)])
    F.ringe([r + [p + Vector((.012, 0, -.022)) for p in r[::-1]] for r in R], [(0, 0, i / (n - 1)) for i in range(n)], MATT, X)      # Umhang
    return F


def splitter():
    """Geschliffener Edelsteinsplitter, Länge 1 in x."""
    F = Form(); ring = lambda x, r: [(x, math.cos(2 * math.pi * j / 6) * r, math.sin(2 * math.pi * j / 6) * r) for j in range(6)]
    gold = [farbe(h) for h in ("#ffb52e", "#f08a12", "#ffe08a", "#d8700c", "#ffc858", "#ffeeb0")]
    F.ringe([ring(-.5, .004), ring(-.12, .15), ring(.12, .13), ring(.5, .004)], [gold[(j + r * 2) % 6] for r in range(4) for j in range(6)], GLANZ, X); return F


if __name__ == "__main__":
    leeren()
    for i, (n, f) in enumerate((("ziegel", ziegel), ("lampe", lampe), ("blech", blech), ("haken", haken), ("schornstein", schornstein), ("mond", mond), ("sichel", sichel), ("ritter", ritter), ("koenig", koenig), ("splitter", splitter), ("wache", wache))):
        ob = f().netz(n, kante=60, schatten=.3)
        ob.vertex_groups.clear()
        if "bilder" in sys.argv: ob.location = (i * .95 - 1.4 + 1.2 * (n == "sichel") + .7 * (n == "mond"), 0, 1 if n == "mond" else .06 if n != "blech" else .45)
    if "bilder" in sys.argv:
        studio(1200, 460, 16); kamera((.6, -7, 1.6), (1.6, 0, .6), 46); bild("dinge")
    if "export" in sys.argv: ausgeben("dinge")
    if "wache" in sys.argv:
        for o in list(bpy.data.objects):
            if o.name != "wache": bpy.data.objects.remove(o)
        studio(1000, 620, 16); kamera((1.2, -7, 1.9), (.5, 0, 1.0), 62); bild("wache")
    if "ritter" in sys.argv:
        for o in list(bpy.data.objects):
            if o.name not in ("ritter", "koenig"): bpy.data.objects.remove(o)
        bpy.data.objects["koenig"].location = (3.6, 0, 0); studio(1200, 460, 16); kamera((2, -9, 2.2), (2.0, 0, 1.1), 56); bild("ritter")
