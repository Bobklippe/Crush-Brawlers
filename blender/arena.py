"""Dachgarten im Sturm und der Bausatz der Dächerstadt. Aufruf: python blender/arena.py [bilder]

Blender: X nach rechts, Z nach oben, -Y zur Kamera. Gekämpft wird bei Y = 0 auf Höhe Z = 0.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(11)
PUTZ, PUTZ2, PUTZ3 = farbe("#e9c48e"), farbe("#cf8f5e"), farbe("#a8583f")
BALKEN, BALKEN2 = farbe("#5a3226"), farbe("#371d1c")
DIELE = [farbe(h) for h in ("#b87a4c", "#a86a40", "#c68b58", "#9a5f3c", "#b5734a")]
STEIN, STEIN2 = farbe("#a49aa6"), farbe("#6f6579")
KUPFER, PATINA = farbe("#c8713f"), farbe("#4fa893")
ZIEGEL = [farbe(h) for h in ("#b5432f", "#a2382c", "#c4553a", "#8f2f2a", "#b94b30")]
SCHIEFER = [farbe(h) for h in ("#4a5878", "#3f4b69", "#56668a", "#394460")]
BACK = [farbe(h) for h in ("#a84a35", "#963d2f", "#b85a3e", "#8a372d")]
BLATT = [farbe(h) for h in ("#3f8f3a", "#2f7a3c", "#66a83c", "#8cc04a", "#256648")]
WARM, WARM2 = farbe("#ffb648"), farbe("#ff8a2e")
STAHL, MESSING, TON = farbe("#7f93a8"), farbe("#f0b63c"), farbe("#c4623c")
WEISS, DUNKEL = farbe("#fff2dc"), farbe("#241a26")
ROSE = [farbe(h) for h in ("#ff4f6d", "#ff8f3c", "#ffd23f", "#f45bd0", "#ffffff")]


def aus(l):
    return R.choice(l)


def ton(c, s=.12):
    k = 1 + R.uniform(-s, s)
    return tuple(x * k for x in c)


def streu(s):
    """Zufällige Abweichung ohne Ausreißer, damit nichts frei in der Luft schwebt."""
    return max(-1.35 * s, min(1.35 * s, R.gauss(0, s)))


class Laub:
    """Viele einzelne Blätter als gefaltete Flächen. Bewegt werden sie erst im Spiel."""

    def __init__(self):
        self.F, self.ao = Form(), []

    def blatt(self, p, richt, gr, col, ao=1.0, breit=.80):
        r = Vector(richt).normalized()
        q = r.cross(Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)))).normalized()
        n = r.cross(q)
        p = Vector(p)
        F = self.F
        i = len(F.p)
        h = gr * breit * .5
        F.p += [p, p + r * gr * .30 + q * h + n * gr * .10, p + r * gr * .72 + q * h * .72 + n * gr * .10, p + r * gr,
                p + r * gr * .72 - q * h * .72 + n * gr * .10, p + r * gr * .30 - q * h + n * gr * .10]
        F.f += [(i, i + 1, i + 2, i + 3), (i, i + 3, i + 4, i + 5)]
        F.c += [misch(col, (0, 0, 0), .4), col, col, misch(col, (1, 1, .5), .15), col, col]
        F.m += [0] * 6
        F.w += [{}] * 6
        self.ao += [ao * .5, ao, ao, ao, ao, ao]

    def busch(self, m, r, n, gr=.2, farben=None, blueten=0, bl=None):
        m = Vector(m)
        r = Vector(r if isinstance(r, tuple) else (r, r, r))
        for _ in range(int(n * 1.35)):
            d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))).normalized()
            k = R.uniform(.45, 1) ** .5
            p = m + Vector((d.x * r.x, d.y * r.y, d.z * r.z)) * k
            hell = .45 + .55 * max(0, (d.z * .5 + .5)) * k
            self.blatt(p, d + Vector((0, -.2, .5)), gr * R.uniform(.8, 1.45), ton(aus(farben or BLATT)), hell)
        for _ in range(blueten):
            d = Vector((R.gauss(0, 1), R.gauss(-.6, 1), R.gauss(.3, 1))).normalized()
            self.bluete(m + Vector((d.x * r.x, d.y * r.y, d.z * r.z)) * 1.02, d, gr * .55, aus(bl or ROSE))

    def bluete(self, p, d, gr, col):
        d = Vector(d).normalized()
        a = d.orthogonal().normalized(); b = d.cross(a)
        for k in range(5):
            t = 2 * math.pi * k / 5
            self.blatt(p, a * math.cos(t) + b * math.sin(t) + d * .5, gr, col, 1.0, .9)
        self.blatt(Vector(p) + d * gr * .1, d, gr * .4, farbe("#ffd23f"), 1.0, 1)

    def ranke(self, bahn, dichte, gr, weite=.12, blueten=0.0, bl=None):
        for a, b in zip(bahn, bahn[1:]):
            a, b = Vector(a), Vector(b)
            for _ in range(int((b - a).length * dichte * 1.3)):
                p = a.lerp(b, R.random()) + Vector((streu(weite), streu(weite * .6) - weite * .5, streu(weite)))
                d = (R.gauss(0, .7), -.8 + R.gauss(0, .4), R.gauss(-.3, .5))
                self.blatt(p, d, gr * R.uniform(.75, 1.4), ton(aus(BLATT)), R.uniform(.55, 1))
                if R.random() < blueten:
                    self.bluete(p + Vector((0, -.08, 0)), (R.gauss(0, .3), -1, .4), gr * .6, aus(bl or ROSE))

    def lichte(self, weg):
        """Entfernt fertige Blätter, ohne den Zufall und damit den Rest der Arena zu verändern."""
        F = self.F
        bleibt = [i for i in range(0, len(F.p), 6) if not weg(F.p[i])]
        for n in ("p", "c", "m", "w"): setattr(F, n, [getattr(F, n)[i + k] for i in bleibt for k in range(6)])
        self.ao = [self.ao[i + k] for i in bleibt for k in range(6)]
        F.f = [f for j in range(len(bleibt)) for i in (j * 6,) for f in ((i, i + 1, i + 2, i + 3), (i, i + 3, i + 4, i + 5))]

    def netz(self, name):
        return self.F.netz(name, ao=self.ao, glatt=False)


def fenster(F, L, x, y, z, b, h, laden=True, kasten=True, licht=True, tiefe=1, ladenfarbe=None):
    """Sprossenfenster in einer Wand, die nach -Y schaut."""
    c = ton(aus((WARM, WARM2, farbe("#ffcf73"))), .1) if licht else farbe("#2b3a5c")
    F.kasten((x, y + .02, z), (b, .05, h), c, 0, LICHT if licht else GLANZ)
    r = .07
    for dx in (-b / 2, b / 2):
        F.kasten((x + dx, y - .04, z), (r * 1.5, .14, h + r * 2), WEISS, .012)
    for dz in (-h / 2, h / 2):
        F.kasten((x, y - .05, z + dz), (b + r * 3, .17, r * 1.6), WEISS, .012)
    F.kasten((x, y - .03, z), (r * .7, .07, h), WEISS)
    F.kasten((x, y - .03, z + h * .14), (b, .07, r * .7), WEISS)
    if laden:
        lf = ladenfarbe or PATINA
        for s in (-1, 1):
            F.kasten((x + s * (b * .5 + b * .28 + .06), y - .07, z), (b * .5, .06, h + .1), ton(lf, .06), .015, dreh=s * R.uniform(-.12, .05))
            for k in range(4):
                F.kasten((x + s * (b * .5 + b * .28 + .06), y - .11, z - h * .36 + k * h * .24), (b * .38, .03, h * .10), misch(lf, (0, 0, 0), .25))
    if kasten:
        F.kasten((x, y - .26, z - h / 2 - .20), (b + .35, .32, .26), ton(TON), .03)
        if L:
            L.busch((x, y - .30, z - h / 2 - .02), (b * .62, .22, .17), 26, .17, blueten=7)
            L.ranke([(x - b * .5, y - .42, z - h / 2 - .1), (x - b * .45, y - .44, z - h / 2 - .75)], 16, .13, .06)


def haupthaus(F, L):
    # Dielen in die Tiefe, jede etwas anders
    x = -9.0
    while x < 9.0 - .05:
        b = min(R.uniform(.24, .34), 9.0 - x)
        dz = R.uniform(-.018, 0)
        F.kasten((x + b / 2, 1.35, -.07 + dz), (b - .022, 7.1 + R.uniform(0, .08), .14), ton(aus(DIELE), .1), .016)
        x += b
    F.kasten((0, 1.4, -.24), (17.7, 6.8, .2), BALKEN2)
    # Stirnbalken, Rinne und Konsolen
    F.kasten((0, -2.18, -.20), (18.05, .22, .30), ton(BALKEN), .04)
    for s in (-1, 1):
        F.kasten((s * 8.98, 1.4, -.20), (.22, 7.2, .30), BALKEN, .04)
    n = 60
    for k, (r, c) in enumerate(((.17, KUPFER),)):
        ringe = []
        for i in range(n + 1):
            xx = -9.15 + 18.3 * i / n
            a = [(xx, -2.40 + math.cos(t) * r, -.34 - math.sin(t) * r) for t in (math.pi * j / 6 for j in range(7))]
            b = [(xx, -2.40 + math.cos(t) * (r - .03), -.34 - math.sin(t) * (r - .03)) for t in (math.pi * j / 6 for j in range(6, -1, -1))]
            ringe.append(a + b)
        F.ringe(ringe, [misch(KUPFER, PATINA, .5 + .5 * math.sin(i * .9) * math.sin(i * .37)) for i in range(n + 1)], GLANZ)
    for i in range(19):
        xx = -8.7 + i * 17.4 / 18
        F.schlauch([(xx, -2.38, -.60), (xx, -2.30, -.72), (xx, -2.05, -1.05)], [(.09, .10), (.10, .12), (.08, .06)], BALKEN, 8, quer=(1, 0, 0), eck=4)
        F.kasten((xx, -2.24, -.545), (.20, .62, .12), BALKEN2, .02)
    # Wände, fein geteilt, damit Verschattung und Farbverlauf wirken
    def wand(eck_a, eck_b, oben, unten, nx, nz):
        a, b = Vector(eck_a), Vector(eck_b)
        ra = []
        fb = []
        for i in range(nz + 1):
            z = oben + (unten - oben) * i / nz
            ra.append([(*a.lerp(b, j / nx).to_2d(), z) for j in range(nx + 1)])
            for j in range(nx + 1):
                fl = .5 + .5 * math.sin(j * .7 + i * .31) * math.sin(i * .83 + j * .17)
                fb.append(misch(misch(PUTZ, PUTZ2, min(1, fl * .7 + i / nz * .6)), PUTZ3, .35 * i / nz + (.3 if R.random() < .06 else 0)))
        p = [q for r in ra for q in r]
        k = nx + 1
        fl = [(i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j) for i in range(nz) for j in range(nx)]
        n0 = len(F.p)
        F.p += [Vector(q) for q in p]
        F.f += [tuple(reversed([n0 + i for i in f])) for f in fl]
        F.c += fb; F.m += [0] * len(p); F.w += [{}] * len(p)
    wand((-8.75, -2.0), (8.75, -2.0), -.3, -17, 48, 44)
    wand((8.75, -2.0), (8.75, 5.0), -.3, -17, 14, 34)
    wand((-8.75, 5.0), (-8.75, -2.0), -.3, -17, 14, 34)
    # Fachwerk
    def balken(x0, z0, x1, z1, b=.26, t=.12, c=None):
        a, e = Vector((x0, -2.03, z0)), Vector((x1, -2.03, z1))
        d = (e - a); l = d.length; d.normalize()
        m = Matrix((d, (0, 1, 0), d.cross(Vector((0, 1, 0))))).transposed()
        F.kasten((a + e) / 2, (l, t * 2, b), ton(c or BALKEN, .12), .025, dreh=m, wackel=.012, rnd=R)
    achsen = [-8.6, -6.4, -3.9, -1.3, 1.3, 3.9, 6.4, 8.6]
    stock = [(-1.0, -4.3), (-4.65, -8.0), (-8.35, -11.9), (-12.2, -15.8)]
    for k, (o, u) in enumerate(stock):
        balken(-8.85, o, 8.85, o, .30, .17); balken(-8.85, u - .02, 8.85, u - .02, .34, .20)
        for i, xx in enumerate(achsen):
            balken(xx, o, xx, u, .28, .14)
            for s in (-1, 1):
                sx = xx + s * R.uniform(.62, .8)
                if abs(sx) < 8.6:
                    balken(xx, o - 1.0, sx, o - .1, .19, .10)
        for i, (a, b) in enumerate(zip(achsen, achsen[1:])):
            m = (a + b) / 2
            if (i + k) % 5 == 3:
                balken(a + .1, u + .1, b - .1, o - .15, .20, .09); balken(a + .1, o - .15, b - .1, u + .1, .20, .10)
            else:
                balken(a, (o + u) / 2 - .95, b, (o + u) / 2 - .95, .2, .10)
                fenster(F, L if k < 2 else None, m, -2.0, (o + u) / 2 + .12, .95, 1.45, laden=True, licht=(i * 7 + k * 3) % 4 != 1,
                        ladenfarbe=PATINA if k % 2 == 0 else farbe("#b8442f"), kasten=(i + k) % 2 == 0 or k == 0)
    # Fallrohre
    for xx in (-7.55, 7.55):
        F.schlauch([(xx, -2.40, -.45), (xx, -2.36, -.8), (xx, -2.22, -1.15), (xx, -2.22, -17)], .085, [KUPFER, misch(KUPFER, PATINA, .6), PATINA, PATINA], 8, GLANZ)
    # Wilder Wein über Kante und Wand
    for x0, l in ((-8.7, 6.5), (-7.0, 2.6), (-5.2, 4.2), (-2.4, 1.4), (.2, 2.2), (3.6, 1.2), (5.4, 3.4), (7.2, 5.2), (8.6, 7.5)):
        bahn = [(x0, -2.45, -.15)]
        while bahn[-1][2] > -l:
            q = bahn[-1]
            bahn.append((q[0] + R.uniform(-.35, .35), -2.24, q[2] - .45))
        L.ranke(bahn, 34, .24, .17, .035, [farbe("#ff7a4a"), farbe("#ffd23f")])
        L.busch((x0, -2.35, -.22), (.55, .20, .20), 34, .22, blueten=3)
    for s in (-1, 1):   # Überhang an den Seiten
        for yy in (-1.2, .8, 2.6):
            L.ranke([(s * 9.05, yy, -.1), (s * 9.08, yy + .1, -1.6), (s * 9.05, yy, -3.2)], 24, .24, .15, .03)


def plattform(F, L, mx):
    """Gerüst einer Dachdeckerin: Bohlen, Pfosten hinten, Streben, Blumenkästen."""
    b, z = 4.2, 3.1
    for i in range(6):
        y = -1.05 + i * .42
        l = b + R.uniform(-.06, .10)
        F.kasten((mx + R.uniform(-.03, .03), y, z - .05 + R.uniform(-.008, 0)), (l, .39, .10), ton(aus(DIELE), .1), .016)
    for s in (-1, 0, 1):
        F.kasten((mx + s * (b / 2 - .28), .05, z - .19), (.16, 2.5, .18), BALKEN, .025)
    F.kasten((mx, -1.18, z - .17), (b + .06, .10, .22), misch(BALKEN, DIELE[0], .35), .02)
    for s in (-1, 1):
        x = mx + s * (b / 2 - .28)
        F.schlauch([(x, 1.42, -.05), (x, 1.42, 6.1)], .095, [BALKEN2, BALKEN], 8)
        F.kugel((x, 1.42, 6.16), .14, KUPFER, 10, 6, GLANZ)
        F.schlauch([(x, 1.36, 1.55), (x, -.62, z - .26)], .06, BALKEN, 6)
        F.schlauch([(x, 1.42, 1.0), (x - s * 1.0, 1.42, .02)], .05, BALKEN, 6)
        for zz in (z - .28, z + .08, 1.5):     # Seilwicklung
            for k in range(3):
                F.schlauch([(x + math.cos(t) * .112, 1.42 + math.sin(t) * .112, zz + k * .045) for t in (2 * math.pi * j / 8 for j in range(9))], .024, farbe("#d9b577"), 4, quer=(0, 0, 1))
        # Kette und Blumenampel unter der Bühne
        F.schlauch([(mx + s * 1.25, -.95, z - .25), (mx + s * 1.25, -.95, z - .62)], .012, STAHL, 4)
        F.kugel((mx + s * 1.25, -.95, z - .74), (.20, .20, .15), TON, 10, 6)
        L.busch((mx + s * 1.25, -.95, z - .66), (.30, .28, .20), 46, .17, blueten=9, bl=ROSE[:2] if mx < 0 else ROSE[2:4])
        L.ranke([(mx + s * 1.25, -1.0, z - .7), (mx + s * 1.3, -1.0, z - 1.25)], 26, .13, .09, .1)
        # Kletterpflanze am Pfosten
        w = [(x + math.cos(t * 2.2) * .12, 1.36 + math.sin(t * 2.2) * .12, t * .52) for t in range(11)]
        L.ranke(w, 26, .21, .11, .08)
    F.schlauch([(mx - b / 2 + .28, 1.42, 4.35), (mx + b / 2 - .28, 1.42, 4.35)], .05, BALKEN, 6)
    L.ranke([(mx - b / 2 + .2, 1.40, 4.35), (mx, 1.40, 4.42), (mx + b / 2 - .2, 1.40, 4.35)], 34, .22, .15, .10)


def beet(F, L, x, y, b, t, h, art):
    for i in range(3):
        F.kasten((x, y - t / 2, h * (i + .5) / 3), (b, .07, h / 3 - .02), ton(aus(DIELE)), .012)
        for s in (-1, 1):
            F.kasten((x + s * b / 2, y, h * (i + .5) / 3), (.07, t, h / 3 - .02), ton(aus(DIELE)), .012)
    for s in (-1, 1):
        F.kasten((x + s * b / 2, y - t / 2, h / 2 + .03), (.12, .12, h + .06), BALKEN, .015)
    F.kasten((x, y, h - .08), (b - .05, t - .05, .1), farbe("#3a2320"))
    if art == "salat":
        for i in range(int(b / .5)):
            m = (x - b / 2 + .3 + i * .5, y - .05, h + .08)
            L.busch(m, (.24, .24, .17), 24, .24, [BLATT[3], BLATT[2], farbe("#b45a7a")] if i % 3 == 1 else BLATT[2:4])
    elif art == "sonne":
        for i in range(int(b / .55)):
            px, hh = x - b / 2 + .3 + i * .55, R.uniform(1.25, 2.0)
            F.schlauch([(px, y, h - .1), (px + .06, y, h + hh * .6), (px + .02, y - .08, h + hh)], .025, BLATT[1], 5)
            for k in range(7):
                L.blatt((px + .03, y, h + .2 + k * hh / 9), (R.uniform(-1, 1), -.6, .2), .36, ton(aus(BLATT[:3])), .8, .8)
            m = Vector((px + .02, y - .12, h + hh + .04))
            for k in range(13):
                a = 2 * math.pi * k / 13
                L.blatt(m, (math.cos(a), -.25, math.sin(a)), .27, ton(farbe("#ffc21f"), .08), 1, .5)
            F.kugel(m + Vector((0, -.02, 0)), (.12, .05, .12), farbe("#4a2416"), 9, 5)
    elif art == "lavendel":
        for i in range(int(b * 26)):
            p = Vector((x + R.uniform(-b, b) * .47, y + R.uniform(-t, t) * .4, h - .02))
            hh = R.uniform(.32, .6)
            d = Vector((R.gauss(0, .16), R.gauss(-.05, .16), 1))
            L.blatt(p, d, hh, BLATT[4], .7, .08)
            for k in range(4):
                L.blatt(p + d * hh * (.6 + k * .11), (R.gauss(0, 1), R.gauss(0, 1), 1.2), .10, ton(farbe("#9a6bff"), .15), 1, .8)
    elif art == "tomate":
        for i in range(int(b / .6)):
            px = x - b / 2 + .35 + i * .6
            F.schlauch([(px, y, h - .1), (px, y, h + 1.35)], .02, DIELE[2], 5)
            L.busch((px, y, h + .65), (.26, .24, .62), 62, .20, BLATT[:3])
            for k in range(6):
                a = R.uniform(-2.8, -.3)
                F.kugel((px + math.cos(a) * .25, y + math.sin(a) * .24, h + R.uniform(.2, 1.1)), .062, aus([farbe("#ff3b24"), farbe("#ff7b1f")]), 7, 4, GLANZ)


def gewaechshaus(F, L, x, y):
    """Leuchtendes Glashaus als Blickfang hinter der Kampffläche."""
    b, t, h, g = 3.7, 2.2, 1.9, 2.85
    m = farbe("#2f6b62")
    F.kasten((x, y, .22), (b, t, .44), aus(BACK), .03)
    for i in range(9):
        F.kasten((x - b / 2 + (i + .5) * b / 9, y - t / 2 - .02, .15), (b / 9 - .03, .06, .22), ton(aus(BACK)), .012)
        F.kasten((x - b / 2 + (i + .5) * b / 9, y - t / 2 - .03, .36), (b / 9 - .03, .08, .14), ton(aus(BACK)), .012)
    for i in range(6):
        xx = x - b / 2 + i * b / 5
        F.schlauch([(xx, y - t / 2, .4), (xx, y - t / 2, h), (xx, y - t * .27, g - .38), (xx, y, g)], .036, m, 6)
        F.schlauch([(xx, y + t / 2, .4), (xx, y + t / 2, h), (xx, y, g)], .03, m, 5)
    for z, yy in ((.46, -t / 2), (1.15, -t / 2), (h, -t / 2), (g - .38, -t * .27), (g, 0)):
        F.schlauch([(x - b / 2 - .05, y + yy, z), (x + b / 2 + .05, y + yy, z)], .034, m, 6)
    for i in range(12):
        F.kugel((x - b / 2 + (i + .5) * b / 12, y, g + .08), (.03, .03, .08), m, 5, 3)
    # Glut im Inneren und Pflanzen als Schatten davor
    # Jede Scheibe leuchtet etwas anders, unten satt und oben hell
    hell, satt = farbe("#ffc164"), farbe("#e8702a")
    for i in range(10):
        xx, bb = x - b / 2 + (i + .5) * b / 10, b / 10 - .035
        for k in range(4):
            z = .44 + (k + .5) * (h - .44) / 4
            F.kasten((xx, y + t * .44, z), (bb, .03, (h - .44) / 4 - .035), ton(misch(satt, hell, k / 3), .16), 0, LICHT)
        # Dachscheiben folgen der hinteren Schräge
        for k in range(3):
            q0, q1 = k / 3 + .02, (k + 1) / 3 - .02
            e = [(y + t / 2 * (1 - q) - .05, h + (g - h) * q - .03) for q in (q0, q1)]
            p = [(xx - bb / 2, *e[0]), (xx + bb / 2, *e[0]), (xx + bb / 2, *e[1]), (xx - bb / 2, *e[1])]
            F.teil(p, [(0, 1, 2, 3)], ton(misch(hell, satt, k / 3), .14), LICHT)
    # Regalbrett mit Anzuchttöpfen
    F.kasten((x, y + .55, 1.52), (b - .2, .34, .06), DIELE[1], .01)
    for i in range(8):
        px = x - b / 2 + .35 + i * (b - .7) / 7
        F.schlauch([(px, y + .5, 1.55), (px, y + .5, 1.74)], [.07, .10], TON, 8)
        L.busch((px, y + .5, 1.86), (.10, .10, .13), 9, .15, BLATT[1:4])
    for i in range(6):
        L.busch((x - b / 2 + .4 + i * .6, y + R.uniform(-.3, .3), R.uniform(.8, 1.35)), (.3, .25, .42), 30, .26, [BLATT[4], BLATT[1]])
    for s in (-1, 1):
        F.kugel((x + s * .8, y - .5, 1.95), (.11, .11, .14), WARM, 8, 6, LICHT)
        F.schlauch([(x + s * .8, y - .5, 2.05), (x + s * .8, y - .3, 2.6)], .01, DUNKEL, 4)


def schornstein(F, x, y, b, t, h, toepfe=2):
    lagen = int(h / .22)
    for i in range(lagen):
        z = (i + .5) * h / lagen
        n = max(2, int(b / .42))
        ver = .5 if i % 2 else 0
        F.kasten((x, y, z), (b - .05, t - .05, h / lagen), farbe("#6d5a5c"))
        for k in range(n + (1 if ver else 0)):
            l = b / n
            a = -b / 2 + (k - ver) * l
            e = min(a + l, b / 2); a = max(a, -b / 2)
            F.kasten((x + (a + e) / 2, y - t / 2, z), (e - a - .03, .09, h / lagen - .03), ton(aus(BACK), .15), .012)
        for s in (-1, 1):
            F.kasten((x + s * b / 2, y, z), (.09, t - .03, h / lagen - .03), ton(aus(BACK), .15), .012)
    F.kasten((x, y, h + .06), (b + .28, t + .28, .16), STEIN, .03)
    F.kasten((x, y, h + .19), (b + .10, t + .10, .12), STEIN2, .03)
    for i in range(toepfe):
        px = x + (i - (toepfe - 1) / 2) * b / toepfe
        F.schlauch([(px, y, h + .2), (px, y, h + .32), (px, y, h + .72), (px, y, h + .78), (px, y, h + .84)], [.17, .15, .12, .16, .15], [TON, TON, misch(TON, DUNKEL, .2), TON, misch(TON, DUNKEL, .7)], 10)


def kleinkram(F, L):
    # Regentonne
    x, y = -1.35, 3.7
    F.schlauch([(x, y, 0), (x, y, .3), (x, y, .62), (x, y, .95), (x, y, 1.2)], [.40, .47, .50, .47, .41], DIELE[1], 14, rippen=.35)
    for z in (.22, .98):
        F.schlauch([(x, y, z), (x, y, z + .07)], [.475, .478], STAHL, 14, GLANZ)
    F.schlauch([(x, y, 1.17), (x, y, 1.205)], .36, farbe("#5f8fb8"), 14, GLANZ)
    # Schieferstapel und Leiter: Tilda arbeitet hier
    for i in range(7):
        F.kasten((8.0 + R.uniform(-.05, .05), 2.6, .05 + i * .075), (.85, .55, .06), aus(SCHIEFER), .012, GLANZ, dreh=R.uniform(-.12, .12))
    for s in (-1, 1):
        F.schlauch([(1.15 + s * .24, 4.1, 0), (1.35 + s * .24, 4.75, 3.3)], .04, DIELE[2], 6)
    for i in range(9):
        k = (i + .7) / 9.6
        F.schlauch([(.91 + .2 * k, 4.1 + .65 * k, 3.3 * k), (1.39 + .2 * k, 4.1 + .65 * k, 3.3 * k)], .028, DIELE[0], 5)
    # Gießkanne, Töpfe
    F.schlauch([(-8.2, 2.2, 0), (-8.2, 2.2, .42)], [.2, .17], PATINA, 12, GLANZ)
    F.schlauch(bez3((-8.03, 2.2, .12), (-7.8, 2.2, .2), (-7.62, 2.15, .52)), .03, PATINA, 6, GLANZ)
    F.schlauch(bez3((-8.38, 2.2, .1), (-8.65, 2.2, .55), (-8.2, 2.2, .52)), .02, PATINA, 5, GLANZ)
    for x, y, r, h in ((-8.45, 3.1, .3, .45), (-7.8, 3.5, .22, .34), (8.5, 3.9, .32, .5), (2.35, 3.2, .24, .36), (-2.2, 3.3, .22, .34), (7.0, 3.3, .26, .4)):
        F.schlauch([(x, y, 0), (x, y, h * .8), (x, y, h * .8), (x, y, h)], [r * .72, r, r * 1.14, r * 1.14], ton(TON), 12)
        L.busch((x, y, h + r * .9), (r * 1.5, r * 1.5, r * 1.3), 60, .24, blueten=12, bl=[aus(ROSE), aus(ROSE)])
    # Geländer hinten
    for i in range(37):
        xx = -9 + i * .5
        F.kasten((xx, 4.85, .5), (.07, .07, 1.0), WEISS if i % 6 else BALKEN, .012)
    for z in (.35, .92):
        F.kasten((0, 4.85, z), (18, .06, .09), misch(WEISS, DIELE[0], .2), .012)
    L.ranke([(-9, 4.8, .9), (-5, 4.8, .95), (-1, 4.8, .9)], 26, .24, .2, .06)
    L.ranke([(3, 4.8, .9), (6, 4.8, .95), (9, 4.8, .9)], 26, .24, .2, .06)


def bez3(a, b, c, n=7):
    a, b, c = Vector(a), Vector(b), Vector(c)
    return [a.lerp(b, t).lerp(b.lerp(c, t), t) for t in (i / (n - 1) for i in range(n))]


def turm(F, L, x, y):
    """Kleiner Dachreiter mit Schieferhelm. Oben sitzt der Wetterhahn."""
    b, h = 1.75, 2.5
    F.kasten((x, y, h / 2), (b, b, h), ton(PUTZ, .02), .02)
    for s in (-1, 1):
        for q in (-1, 1):
            F.kasten((x + s * b / 2, y + q * b / 2, h / 2), (.2, .2, h), BALKEN, .025)
    for z in (.12, h - .1):
        F.kasten((x, y, z), (b + .12, b + .12, .2), BALKEN, .025)
    # Andreaskreuz unter dem Fenster und kupferner Traufring
    for s in (-1, 1):
        F.schlauch([(x - s * .72, y - b / 2 - .02, .25), (x + s * .72, y - b / 2 - .02, .88)], .055, BALKEN2, 6)
    F.schlauch([(x + math.cos(a) * 1.40, y + math.sin(a) * 1.40, h - .03) for a in (2 * math.pi * j / 16 for j in range(17))], .055, KUPFER, 6, GLANZ)
    fenster(F, L, x, y - b / 2, 1.42, .62, .95, laden=False)
    # Helm mit einzelnen Schieferreihen
    reihen = 11
    H = 3.0
    for i in range(reihen):
        t0, t1 = i / reihen, (i + 1.35) / reihen
        def ring(t, extra):
            r = (1.32 * (1 - t) ** 1.25 + .05) + extra
            return [(x + math.cos(a) * r, y + math.sin(a) * r, h + H * t - extra * .3) for a in (2 * math.pi * (j + .5 * (i % 2)) / 16 for j in range(16))]
        farben = [ton(misch(aus(SCHIEFER), farbe("#8fa6d8"), .45), .2) for _ in range(16)]
        F.ringe([ring(t0, .05), ring(min(t1, 1), 0)], farben + farben, GLANZ, deckel=(True, False))
    F.schlauch([(x, y, h + H - .1), (x, y, h + H + .55)], [.05, .025], KUPFER, 8, GLANZ)
    F.kugel((x, y, h + H + .12), .13, MESSING, 10, 7, GLANZ)


def wetterhahn():
    F = Form()
    umriss = [(-.52, .30), (-.62, .62), (-.44, .86), (-.30, .70), (-.22, .50), (.02, .44), (.16, .66), (.18, .90), (.28, 1.02), (.40, .98),
              (.44, .86), (.58, .80), (.43, .74), (.42, .52), (.30, .28), (.10, .16), (-.18, .14), (-.36, .20)]
    def ring(y, s):
        m = (0, .5)
        return [((a - m[0]) * s + m[0], y, (b - m[1]) * s + m[1]) for a, b in umriss]
    F.ringe([ring(-.045, .90), ring(-.025, 1), ring(.025, 1), ring(.045, .90)], MESSING, GLANZ)
    for a, b, r in ((.24, 1.06, .07), (.33, 1.10, .08), (.41, 1.05, .06), (.45, .68, .055)):
        F.kugel((a, 0, b), (r, .035, r), farbe("#e3202b"), 8, 5, GLANZ)
    F.kugel((.35, -.045, .90), .028, DUNKEL, 6, 4, GLANZ)
    F.schlauch([(-.75, 0, .02), (.62, 0, .02)], .028, KUPFER, 6, GLANZ)
    F.ringe([[(.60, -.02, -.10), (.60, .02, -.10), (.60, .02, .14), (.60, -.02, .14)], [(.86, -.004, .015), (.86, .004, .015), (.86, .004, .025), (.86, -.004, .025)]], KUPFER, GLANZ)
    F.kasten((-.76, 0, .02), (.22, .03, .24), KUPFER, 0, GLANZ)
    F.schlauch([(0, 0, -.05), (0, 0, .2)], .035, KUPFER, 6, GLANZ)
    return F


def lampe():
    F = Form()
    F.schlauch([(0, 0, 0), (0, 0, -.07), (0, 0, -.10)], [.03, .038, .03], DUNKEL, 6)
    F.kugel((0, 0, -.185), (.075, .075, .095), WARM, 8, 6, LICHT)
    return F


def vogel():
    F = Form()
    c, c2 = farbe("#2c3350"), farbe("#e9e2ea")
    F.schlauch([(-.24, 0, -.01), (-.11, 0, .02), (.01, 0, .04), (.11, 0, .10), (.17, 0, .15), (.26, 0, .13)], [(.05, .012), (.05, .05), (.085, .095), (.07, .085), (.058, .062), (.006, .006)],
               [c, c, c2, c, c, MESSING], 6, quer=(0, 1, 0))
    for s in (-1, 1):
        F.ringe([[(.07, s * .03, .02), (-.05, s * .03, .02), (-.05, s * .03, .03), (.07, s * .03, .03)],
                 [(.06, s * .20, .02), (-.08, s * .20, .02), (-.08, s * .20, .026), (.06, s * .20, .026)],
                 [(-.03, s * .38, .02), (-.08, s * .38, .02), (-.08, s * .38, .022), (-.03, s * .38, .022)]], [c, c, c])
    return F


def waesche(art):
    """Offene Stoffbahn, oben an der Leine befestigt (Z = 0), nach unten fein geteilt."""
    F = Form()
    prof, h, c, c2 = {
        "hemd": (lambda t: .62 - .25 * min(1, max(0, (t - .30) / .06)), .95, WEISS, farbe("#7fb7c9")),
        "tuch": (lambda t: .50, 1.05, farbe("#e2604a"), WEISS),
        "hose": (lambda t: .30 + .08 * t, 1.15, farbe("#35508c"), farbe("#35508c")),
        "laken": (lambda t: .85, 1.25, farbe("#f3dfb8"), farbe("#e6a63f")),
    }[art]
    nx, nz = 12, 10
    for i in range(nz + 1):
        t = i / nz
        for j in range(nx + 1):
            u = j / nx * 2 - 1
            z = -t * h
            if art == "hemd" and t < .35 and abs(u) > .62: z -= (abs(u) - .62) * .35
            F.p.append(Vector((u * prof(t), .03 * math.sin(u * 7 + t * 2) * t, z)))
            streif = (i % 4 == 2) if art in ("tuch", "laken") else (i == 0)
            F.c.append(ton(c2 if streif else c, .04)); F.m.append(0); F.w.append({})
    k = nx + 1
    for i in range(nz):
        for j in range(nx):
            if art == "hose" and i > 3 and j in (5, 6): continue
            F.f.append((i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j))
    return F


# ---- Dächerstadt ----
def dach(F, b, t, h0, h, farben, fein=2, ueber=.35):
    """Satteldach, First in X-Richtung, mit überlappenden Reihen."""
    reihen = (2, 5, 10)[fein]
    n = (2, max(3, int(b / 1.5)), max(5, int(b / .62)))[fein]
    for s in (-1, 1):
        for i in range(reihen):
            u0, u1 = i / reihen, (i + 1) / reihen
            for k in range(n):
                x0, x1 = -b / 2 - ueber + (b + 2 * ueber) * k / n, -b / 2 - ueber + (b + 2 * ueber) * (k + 1) / n
                y0, y1 = s * (t / 2 + ueber) * (1 - u0), s * (t / 2 + ueber) * (1 - u1)
                z0, z1 = h0 - ueber * h / t + (h + ueber * h / t) * u0, h0 - ueber * h / t + (h + ueber * h / t) * u1
                c = ton(misch(aus(farben), farben[0], .45), .13)
                i0 = len(F.p)
                F.p += [Vector((x0, y0, z0 + .10)), Vector((x1, y0, z0 + .10)), Vector((x1, y1, z1)), Vector((x0, y1, z1)), Vector((x0, y0, z0 - .04)), Vector((x1, y0, z0 - .04))]
                fl = [(0, 1, 2, 3), (4, 5, 1, 0)]
                F.f += [tuple(i0 + q for q in (f if s < 0 else f[::-1])) for f in fl]
                F.c += [c] * 4 + [misch(c, (0, 0, 0), .5)] * 2; F.m += [0] * 6; F.w += [{}] * 6
    F.kasten((0, 0, h0 + h + .04), (b + 2 * ueber, .3, .22), misch(farben[0], (0, 0, 0), .2))
    for s in (-1, 1):
        x = s * b / 2
        F.teil([(x, -t / 2, h0), (x, t / 2, h0), (x, 0, h0 + h), (x - s * .1, -t / 2, h0), (x - s * .1, t / 2, h0), (x - s * .1, 0, h0 + h)],
               [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)], ton(PUTZ, .1))


def mini_fenster(F, x, y, z, b, h, seite=0, fein=2):
    c = ton(aus((WARM, WARM2, farbe("#ffd27a"))), .1)
    q = Vector((b, .06, h)) if not seite else Vector((.06, b, h))
    a = Vector((0, -.05, 0)) if not seite else Vector((seite * .05, 0, 0))
    if fein: F.kasten(Vector((x, y, z)), tuple(q * 1.0 + Vector((.18 if not seite else 0, 0 if not seite else .18, .18))), WEISS)
    F.kasten(Vector((x, y, z)) + a, tuple(q), c, 0, LICHT)


def haus(b, t, h, dh, putz, dachfarben, gauben=1, kamine=1, fein=2):
    R.seed(int(b * 100 + h * 10))
    F, stock = Form(), (1, 2, 3)[fein]
    F.kasten((0, 0, h / 2 - 5), (b, t, h + 10), putz)
    dach(F, b, t, h, dh, dachfarben, fein)
    n = max(2, int(b / 1.7))
    for k in range(stock):
        z = h - 1.3 - k * 2.4
        if fein: F.kasten((0, -t / 2, z + 1.15), (b + .1, .12, .16), BALKEN)
        for i in range(n):
            if R.random() < .9:
                mini_fenster(F, -b / 2 + (i + .5) * b / n, -t / 2, z, .75, 1.15, 0, fein)
    for s in (-1, 1):
        mini_fenster(F, s * b / 2, 0, h + dh * .35, .7, 1.0, s, fein)
        for k in range(fein):
            for yy in (-t * .25, t * .25):
                mini_fenster(F, s * b / 2, yy, h - 1.3 - k * 2.4, .7, 1.1, s, fein)
    for i in range(gauben):
        x = (i + .5) / gauben * b - b / 2
        z = h + dh * .30
        y = -t / 2 * .62
        F.kasten((x, y, z), (1.25, 1.5, 1.25), ton(putz))
        mini_fenster(F, x, y - .76, z + .02, .62, .8, 0, fein)
        F.teil([(x - .85, y - 1, z + .55), (x + .85, y - 1, z + .55), (x, y - 1, z + 1.35), (x - .85, y + 1.6, z + .55), (x + .85, y + 1.6, z + .55), (x, y + 1.6, z + 1.35)],
               [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (0, 3, 4, 1)], ton(aus(dachfarben)))
    for i in range(kamine):
        x = R.uniform(-.38, .38) * b
        F.kasten((x, t * .12, h + dh * .95), (.7, .6, 2.0), ton(aus(BACK)))
        F.kasten((x, t * .12, h + dh * .95 + 1.05), (.9, .8, .18), STEIN2)
        if fein: F.schlauch([(x, t * .12, h + dh * .95 + 1.1), (x, t * .12, h + dh * .95 + 1.6)], [.18, .14], TON, 6)
    return F


def kirchturm():
    F = Form()
    F.kasten((0, 0, 3), (4.4, 4.4, 26), ton(farbe("#c9a184")), .1)
    for z in (4, 10, 15.8):
        F.kasten((0, 0, z), (4.9, 4.9, .4), STEIN, .1)
    for s in (-1, 1):
        for q in (-1, 1):
            F.kasten((s * 2.2, q * 2.2, 3), (.7, .7, 26), STEIN2, .08)
            F.schlauch([(s * 2.1, q * 2.1, 16), (s * 2.1, q * 2.1, 17), (s * 2.1, q * 2.1, 19.2)], [.5, .55, .02], PATINA, 8)
    # Uhr
    F.schlauch([(0, -2.2, 13), (0, -2.36, 13)], [1.45, 1.45], STEIN, 20, quer=(1, 0, 0))
    F.schlauch([(0, -2.3, 13), (0, -2.42, 13)], [1.2, 1.2], farbe("#ffd98a"), 20, LICHT, quer=(1, 0, 0))
    F.kasten((.0, -2.46, 13.42), (.13, .06, .9), DUNKEL)
    F.kasten((.28, -2.46, 13.12), (.13, .06, .7), DUNKEL, dreh=Matrix.Rotation(1.15, 3, "Y"))
    for x in (-.9, .9):
        mini_fenster(F, x, -2.2, 7.4, .75, 2.4)
    P = [(16, 2.9), (17, 2.7), (18.2, 1.9), (19.2, 2.1), (20.4, 1.9), (21.6, 1.0), (22.6, .75), (23.2, 1.0), (24.2, .55), (31, .04)]
    F.schlauch([(0, 0, z) for z, _ in P], [r for _, r in P], [misch(PATINA, KUPFER, .25 * (i % 2)) for i in range(len(P))], 12)
    F.kugel((0, 0, 31), .35, MESSING, 8, 5, GLANZ)
    return F


def rundturm():
    F = Form()
    F.schlauch([(0, 0, -10), (0, 0, 8), (0, 0, 8.4), (0, 0, 10.6)], [2.5, 2.4, 2.9, 2.9], [ton(PUTZ2), PUTZ, STEIN, PUTZ], 14)
    for i in range(5):
        a = -math.pi * (i + .5) / 5
        F.kasten((math.cos(a) * 2.88, math.sin(a) * 2.88, 9.5), (.75, .2, 1.1), WARM, 0, LICHT, dreh=a + math.pi / 2)
    for i in range(6):
        r = lambda t: 3.4 * (1 - t) ** 1.1 + .03
        F.schlauch([(0, 0, 10.4 + 6.5 * i / 6), (0, 0, 10.4 + 6.5 * (i + 1.1) / 6)], [r(i / 6) + .08, r(min(1, (i + 1.1) / 6))], ton(aus(SCHIEFER), .15), 14)
    F.schlauch([(0, 0, 16.6), (0, 0, 18.4)], [.09, .03], KUPFER, 6)
    return F


HAUSMASSE = (
    ("haus_a", (7, 6, 6, 4.6, farbe("#d9a877"), ZIEGEL, 2, 1)),
    ("haus_b", (5.4, 6.5, 8, 5.2, farbe("#b98a92"), SCHIEFER, 1, 1)),
    ("haus_c", (9.5, 6, 5, 4.2, farbe("#e2bd86"), ZIEGEL, 3, 2)),
    ("haus_d", (4.6, 5, 9.5, 5.0, farbe("#8fa3b5"), SCHIEFER, 1, 1)),
    ("haus_e", (6.4, 7, 7, 6.2, farbe("#c67d5c"), ZIEGEL, 2, 2)),
)
# Drei Feinheiten: Nur die nächsten Häuser brauchen einzelne Ziegel
HAEUSER = tuple((f"{n}{f}", lambda m=m, f=f: haus(*m, f)) for n, m in HAUSMASSE for f in (2, 1, 0))
ANKER = {  # Lichterketten (von, nach) und Wäscheleinen
    "kette_1": ((-6.62, 1.42, 6.0), (-2.98, 1.42, 6.0)), "kette_2": ((-2.98, 1.42, 6.0), (2.98, 1.42, 6.0)),
    "kette_3": ((2.98, 1.42, 6.0), (6.62, 1.42, 6.0)), "kette_4": ((-6.62, 1.42, 5.9), (-9.0, 4.8, 2.9)),
    "kette_5": ((6.62, 1.42, 5.9), (7.2, 4.0, 5.2)), "leine_1": ((-2.45, 3.7, 3.0), (5.35, 4.15, 3.35)),
}


def zunftschild(F, x, y, z):
    """Kupfernes Schild der Dachdeckerei: Haus mit Stern, darüber ein Ausleger mit Laternen."""
    F.schlauch([(x - .95, y, z + .78), (x + .95, y, z + .78)], .045, DUNKEL, 6)
    for s in (-1, 1):
        F.schlauch([(x + s * .45, y, z + .78), (x + s * .45, y, z + .42)], .014, STAHL, 4)
        F.schlauch([(x + s * .9, y, z + .78), (x + s * .9, y, z + .55)], .014, STAHL, 4)
        F.kugel((x + s * .9, y, z + .40), (.12, .12, .16), WARM, 9, 6, LICHT)
        F.kugel((x + s * .9, y, z + .57), (.09, .09, .05), KUPFER, 8, 5, GLANZ)

    def platte(punkte, dicke, tiefe, col, mat):
        n = len(punkte)
        q = [(x + a, y - tiefe, z + c) for a, c in punkte] + [(x + a, y - tiefe + dicke, z + c) for a, c in punkte]
        fl = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
        F.teil(q, fl, col, mat)
    haus_ = [(-.55, -.5), (.55, -.5), (.55, .1), (0, .52), (-.55, .1)]
    platte([(a * 1.14, c * 1.14) for a, c in haus_], .07, .03, DUNKEL, MATT)
    platte(haus_, .06, .07, KUPFER, GLANZ)
    # Strahlen einzeln als Dreiecke, damit jede Fläche sauber bleibt
    for k in range(5):
        a = math.pi / 2 + 2 * math.pi * k / 5
        platte([(math.cos(a) * .32, -.08 + math.sin(a) * .32), (math.cos(a + 1.9) * .13, -.08 + math.sin(a + 1.9) * .13), (math.cos(a - 1.9) * .13, -.08 + math.sin(a - 1.9) * .13)], .04, .10 + k * .002, MESSING, GLANZ)


def arena_bauen():
    F, L = Form(), Laub()
    haupthaus(F, L)
    plattform(F, L, -4.8)
    plattform(F, L, 4.8)
    beet(F, L, -7.2, 4.1, 2.2, .8, .5, "sonne")
    beet(F, L, 3.9, 2.6, 2.4, .8, .45, "salat")
    beet(F, L, 3.5, 4.2, 3.0, .7, .5, "tomate")
    beet(F, L, 6.1, 2.4, 1.4, .7, .45, "lavendel")
    beet(F, L, -8.0, 2.4, 1.0, .7, .4, "lavendel") if False else None
    gewaechshaus(F, L, -4.2, 3.7)
    schornstein(F, 5.95, 4.2, 1.25, .9, 2.7, 2)
    schornstein(F, -.0, 4.4, .9, .75, 1.7, 1)
    turm(F, L, 8.0, 4.0)
    zunftschild(F, .55, -2.75, -2.1)
    kleinkram(F, L)
    F.kasten((-9.0, 4.8, 1.5), (.14, .14, 3.0), BALKEN, .02)
    # An den Ecken hält man sich fest: Hände und Figur müssen dort frei zu sehen sein
    L.lichte(lambda p: abs(p[0]) > 7.9 and p[1] < 1.2 and -2.4 < p[2] < .9)
    return F, L


def ablegen(ob, name):
    ob.name = name
    return ob


if __name__ == "__main__":
    leeren()
    F, L = arena_bauen()
    F.netz("arena", kante=35, schatten=1.1, strahlen=28)
    L.netz("laub_arena")
    for n, (a, b) in ANKER.items():
        for t, p in (("a", a), ("b", b)):
            e = bpy.data.objects.new(f"{n}_{t}", None)
            e.location = p
            bpy.context.scene.collection.objects.link(e)
    if "bilder" not in sys.argv:
        for n, f in (("wetterhahn", wetterhahn), ("lampe", lampe), ("vogel", vogel)) + tuple((f"stoff_{a}", lambda a=a: waesche(a)) for a in ("hemd", "tuch", "hose", "laken")):
            f().netz(n, kante=45, schatten=.3)
        ausgeben("arena")
        leeren()
        for n, f in HAEUSER + (("kirchturm", kirchturm), ("rundturm", rundturm)):
            f().netz(n, kante=35, schatten=2.2, strahlen=16)
        ausgeben("stadt")
    else:
        h = wetterhahn().netz("wetterhahn", kante=45, schatten=.3); h.location = (8.0, 4.0, 6.0)
        x = -34
        for n, f in HAEUSER + (("kirchturm", kirchturm), ("rundturm", rundturm)):
            o = f().netz(n, kante=35, schatten=2.2, strahlen=12); o.location = (x, 22, -10); x += 11
        studio(1500, 860, 32)
        for n, auge, ziel, br in (("vorn", (0, -20, 3.4), (0, 0, 1.6), 36), ("seite", (-19, -3, 4), (0, 1, 1), 40), ("schraeg", (11, -13, 6.5), (0, 1, .8), 40)):
            kamera(auge, ziel, br)
            bild("arena_" + n)
        kamera((3, -16, 6), (3, 22, -2), 32); bild("stadt_vorn")
