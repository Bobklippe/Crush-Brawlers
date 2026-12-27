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


if __name__ == "__main__":
    leeren()
    for i, (n, f) in enumerate((("ziegel", ziegel), ("lampe", lampe), ("blech", blech), ("haken", haken), ("schornstein", schornstein))):
        ob = f().netz(n, kante=60, schatten=.3)
        ob.vertex_groups.clear()
        if "bilder" in sys.argv: ob.location = (i * .95 - 1.4, 0, .06 if n != "blech" else .45)
    if "bilder" in sys.argv:
        studio(1200, 460, 16); kamera((-1.2, -4.2, 1.6), (0, 0, .3), 60); bild("dinge")
    if "export" in sys.argv: ausgeben("dinge")
