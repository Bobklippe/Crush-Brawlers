"""Adnayas Arena: Kinderzimmer auf dem Mond. Felsen, Mondlandschaft und Spielzeug. Aufruf: python blender/traummond.py [bilder]

Blender: X nach rechts, Z nach oben, -Y zur Kamera (im Spiel z = -y). Die Flächen und Hügel stehen in src/regeln/arena.ts, die Krater ohne Boden
in src/bild/spielzeug.ts, die Geländehöhe dort in `gelaende` muss zu `gelaende` hier passen, denn das Spiel stellt danach das Spielzeug auf.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(41)
ROT, BLAU, GELB, GRUEN, LILA, ROSA = (farbe(h) for h in ("#d8362f", "#2f63cf", "#f5b52e", "#3fa04a", "#8547c4", "#f0719a"))
BUNT = [ROT, GELB, BLAU, GRUEN, LILA, ROSA]
CREME, HOLZ, HOLZ2, DUNKEL = farbe("#f1e4cd"), farbe("#c08a52"), farbe("#8c5a34"), farbe("#171320")
FELL, FELL2, BLECH, GOLD = farbe("#a86a3c"), farbe("#dcae78"), farbe("#8fa9c4"), farbe("#e0a13a")
WARM, GLUT = farbe("#ffb648"), farbe("#ff8a2e")
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))


def ton(c, s=.08):
    k = 1 + R.uniform(-s, s)
    return tuple(min(1, x * k) for x in c)


# ---------- Mond ----------
SCHOLLEN = (
    (-5.4, -1.4, 0.0, ((-5.4, 0), (-4.2, .38), (-3.1, .02), (-2.3, .42), (-1.4, 0))),
    (1.4, 5.4, 0.0, ((1.4, 0), (2.3, .30), (3.2, .06), (4.4, .62), (5.4, 0))),
    (-12.2, -8.0, .5, ((-12.2, 0), (-10.6, .46), (-9.4, .06), (-8.7, .24), (-8.0, 0))),
    (8.0, 12.2, .5, ((8.0, 0), (9.1, .34), (10.2, .02), (11.3, .42), (12.2, 0))),
)
KRATER = ((-17, -13, 4.5), (-6.5, -19, 5), (9, -15, 4), (22, -20, 6.5), (-30, -27, 8), (2, -34, 8), (36, -40, 10), (-14, -47, 9), (15, -30, 3.5))
SCHLUND = (-6.7, 0, 6.7)


def hoehe(s, x):
    p = s[3]
    for (a, ha), (b, hb) in zip(p, p[1:]):
        if x <= b:
            t = min(1, max(0, (x - a) / (b - a)))
            return s[2] + ha + (hb - ha) * t * t * (3 - 2 * t)
    return s[2]


def gelaende(x, z):
    """Dieselbe Formel wie in src/bild/spielzeug.ts."""
    y = -1.1 + math.sin(x * .31 + z * .17) * .35 + math.sin(x * .11 - z * .23 + 2) * .7
    y += max(0, -z - 24) * .075 + max(0, -z - 45) * .05 * (1 + math.sin(x * .07 + 1) + .4 * math.sin(x * .19))
    for a, b, r in KRATER:
        d = math.hypot(x - a, (z - b) * 1.15) / r
        if d < 1.5: y += (-.24 * r * (1 - (d / .86) ** 2) if d < .86 else 0) + .13 * r * math.exp(-(((d - 1) / .17) ** 2))
    for a in SCHLUND:
        d = math.hypot((x - a) / 2.2, (z + 4) / 5.2)
        y += -34 * (1 - d ** 6) if d < 1 else .55 * math.exp(-(((d - 1.10) / .13) ** 2))
    return y


def rauschen(x, y, z, art=3):
    """Zerklüfteter Fels: mehrere Lagen Kanten übereinander."""
    from mathutils import noise
    s, g, w = 0.0, 1.0, 1.0
    for _ in range(art):
        s += (1 - abs(noise.noise(Vector((x * g, y * g, z * g)))) * 2) * w
        g *= 2.1; w *= .48
    return s


def grau(h, warm=0.0):
    return (h * (1.02 + .05 * warm), h * 1.0, h * (.985 - .03 * warm))


def vereinfache(name, punkte, flaechen, farben, ziel, schatten, kante=34, strahlen=26):
    """Baut das feine Netz, dünnt es dort aus, wo es glatt ist, und rechnet dann die Verschattung."""
    me = bpy.data.meshes.new("roh"); me.from_pydata(punkte, [], flaechen); me.update()
    ca = me.color_attributes.new("Farbe", "FLOAT_COLOR", "POINT")
    ca.data.foreach_set("color", np.array([(*c, 1.0) for c in farben], dtype=np.float32).ravel())
    ob = bpy.data.objects.new("roh", me); bpy.context.scene.collection.objects.link(ob)
    m = ob.modifiers.new("d", "DECIMATE"); m.ratio = min(1, ziel / max(1, sum(len(f) - 2 for f in flaechen)))
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    F = Form(); F.p = [v.co.copy() for v in e.vertices]; F.f = [tuple(p.vertices) for p in e.polygons]
    F.c = [tuple(d.color)[:3] for d in e.color_attributes["Farbe"].data]; F.m = [MATT] * len(F.p); F.w = [{}] * len(F.p)
    bpy.data.objects.remove(ob)
    return F.netz(name, kante=kante, schatten=schatten, strahlen=strahlen, ruhig=.25)


def scholle(nr):
    """Begehbare Fläche: oben Mondstaub mit Kratern, darunter geschichteter, gebrochener Fels, der im Dunkel verschwindet."""
    s = SCHOLLEN[nr]; li, re, oben, _ = s; b = re - li
    r = random.Random(nr * 7 + 3)
    gross = [(li + .8 + (i + .5) * (b - 1.6) / 3 + r.uniform(-.3, .3), (-2.7 - r.random() * 1.1) if i % 2 == nr % 2 else 1.72 + r.random() * .35, r.uniform(.45, .95)) for i in range(3)]
    klein = [(li + r.uniform(.2, b - .2), r.uniform(-4.7, 1.8), .10 + .32 * r.random() ** 2.2) for _ in range(26)]
    loch = [(li + r.uniform(.2, b - .2), oben - 1.0 - r.random() * 5.5, .16 + .62 * r.random() ** 1.8) for _ in range(11)]
    nx, nz, nt = int(b * 13), 64, 74
    vorn, hinten, tief = 2.0, -5.2, 10.0
    P, C, idx = [], [], {}

    def kraterform(d, q):
        return (-.42 * q * (1 - (d / .86) ** 2) if d < .86 else 0) + .15 * q * math.exp(-(((d - 1) / .17) ** 2))

    def punkt(x, y, z, seite):
        """x, y (Höhe), z wie im Spiel. seite: 0 oben, 1 vorn, 2 links, 3 rechts, 4 hinten."""
        t = oben - y; l = 1.0; X, Y, Z = x, y, z
        auf = max(0, 1 - t / 1.8) * (hoehe(s, x) - oben)
        frei = min(1, max(0, abs(z) - .32) / .55) * max(0, 1 - t / 1.1)      # in der Laufbahn bleibt der Boden, wo ihn die Regeln haben
        if t < 1.1:
            for a, c, q in gross + klein:
                d = math.hypot(x - a, (z - c) * 1.05) / q
                if d < 1.5:
                    auf += kraterform(d, q) * frei
                    if t < 1e-6: l *= (.60 + .34 * d) if d < .86 else 1 + .30 * math.exp(-(((d - 1) / .15) ** 2))
            if t < 1e-6: auf += .05 * (rauschen(x * .9, z * .9, nr, 3) - .9) * frei
        if t > 1e-6:
            f = rauschen(x * .30 + nr * 9, y * .42, z * .30, 2) + .12 * (rauschen(x * 1.1, y * 1.5, z * 1.1 + nr, 2) - .9)
            schicht = math.sin(y * 3.3 + .8 * math.sin(x * .7 + nr) + .5 * math.sin(z * .9))
            aus = (f - .95) * .80 + .20 * sm(.05, .45, schicht) - .05
            rund = sm(0, .38, t)
            if seite == 1:
                Z += -t * .10 + aus * rund
                for a, c, q in loch:
                    d = math.hypot(x - a, y - c) / q
                    if d < 1.5:
                        Z += -.75 * q * (1 - d * d) if d < .85 else .15 * q * math.exp(-(((d - 1) / .17) ** 2))
                        l *= .5 + .4 * d if d < .85 else 1.10
            # An den Seiten nur nach innen: Außen liegt die Kante, an der man hängt
            if seite in (2, 3): X += (1 if seite == 2 else -1) * max(0, .10 + t * .05 - aus * .8) * rund
            l *= (.80 + .32 * sm(.4, 1.6, f)) * (.86 + .26 * sm(.05, .45, schicht))
            l *= 1 - min(.80, t * .095)
            if seite != 1: l *= max(.02, 1 - t * .26)
        h = .182 * l * (1 - .32 * min(1, t * .12))
        return Vector((X, -Z, Y + auf)), grau(h, .5 * math.sin(x * 1.7 + z))

    def flaeche(ecke, nu, nv, seite):
        def nimm(i, j):
            x, y, z = ecke(i / nu, j / nv); k = (round(x, 4), round(y, 4), round(z, 4))
            if k not in idx:
                p, c = punkt(x, y, z, seite); idx[k] = len(P); P.append(p); C.append(c)
            return idx[k]
        return [(nimm(i, j), nimm(i + 1, j), nimm(i + 1, j + 1), nimm(i, j + 1)) for i in range(nu) for j in range(nv)]
    zz = lambda v: hinten + (vorn - hinten) * v
    F = flaeche(lambda u, v: (li + b * u, oben, zz(v)), nx, nz, 0)
    F += flaeche(lambda u, v: (li + b * u, oben - tief * v ** 1.25, vorn), nx, nt, 1)
    F += flaeche(lambda u, v: (li, oben - tief * v ** 1.25, zz(u)), nz, nt, 2)
    F += [tuple(reversed(f)) for f in flaeche(lambda u, v: (re, oben - tief * v ** 1.25, zz(u)), nz, nt, 3)]
    # Oben schaut die Normale nach oben, vorn zur Kamera
    F = [f if (P[f[1]] - P[f[0]]).cross(P[f[2]] - P[f[0]]).dot(Vector(((-1 if P[f[0]].x < li + b / 2 else 1) if abs(P[f[0]].x - P[f[1]].x) + abs(P[f[0]].x - P[f[2]].x) < .3 and n >= (nx * nz + nx * nt) else 0,
         0 if n < nx * nz or n >= nx * nz + nx * nt else -1, 1 if n < nx * nz else 0))) >= 0 else tuple(reversed(f)) for n, f in enumerate(F)]
    return vereinfache(f"scholle_{nr}", P, F, C, 10500, 1.4, kante=62)


def landschaft():
    """Mondlandschaft bis zum Horizont, vorn fein und hinten grob."""
    n, k = 260, 170; P, C = [], []
    r = random.Random(5)
    flach = [(r.uniform(-48, 48), -5 - r.random() ** 1.4 * 50, .35 + 1.9 * r.random() ** 2.4) for _ in range(120)]
    for j in range(k + 1):
        t = 1 - j / k; z = -4.2 - 116 * (1 - t) ** 1.9
        nah = [f for f in flach if abs(f[1] - z) < f[2] * 1.6]
        for i in range(n + 1):
            x = (i / n * 2 - 1) * (24 - z * .9); y = gelaende(x, z)
            l = .92 + .10 * math.sin(x * .9 + z * 1.7) - min(.55, max(0, -y - 2) * .12)
            schl = min(math.hypot((x - a) / 2.2, (z + 4) / 5.2) for a in SCHLUND)
            if schl > 1.05:
                y += .10 * (rauschen(x * .22, z * .22, 1, 4) - .95) * min(3, 1 - z * .03)
                for a, b, q in nah:
                    d = math.hypot(x - a, (z - b) * 1.1) / q
                    if d < 1.5:
                        y += (-.20 * q * (1 - (d / .86) ** 2) if d < .86 else 0) + .10 * q * math.exp(-(((d - 1) / .18) ** 2))
                        l *= .62 + .28 * d if d < .86 else 1 + .30 * math.exp(-(((d - 1) / .15) ** 2))
            for a, b, q in KRATER:
                d = math.hypot(x - a, (z - b) * 1.15) / q
                if d < 1.4: l *= .52 + .35 * d * d if d < .9 else 1 + .45 * math.exp(-(((d - 1.02) / .10) ** 2))
            l *= max(.015, 1 - max(0, -y - 2.2) * .22)
            if schl < 1.2: l *= .012 if schl < .98 else 1.2
            P.append(Vector((x, -z, max(y, -20)))); C.append(grau(.255 * l, math.sin(x * .13 + z * .2)))
    F = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(k) for i in range(n)]
    return vereinfache("gelaende", P, F, C, 21000, 5.0, kante=48, strahlen=20)


def fels(nr):
    """Kantiger Brocken mit Bruchflächen, etwa einen Meter groß."""
    r = random.Random(nr * 11 + 2); F = Form()
    e = [Vector((r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(-.7, 1))).normalized() for _ in range(12)]; w = [r.uniform(.62, .92) for _ in e]
    def form(d, q):
        k = min([1.12] + [w[i] / d.dot(n) for i, n in enumerate(e) if d.dot(n) > .1])
        k *= 1 + .05 * (rauschen(d.x * 2.2 + nr, d.y * 2.2, d.z * 2.2, 3) - .9)
        p = Vector((d.x * 1.22, d.y, d.z * .82)) * k
        return Vector((p.x, p.y, max(p.z, -.3)))
    F.kugel((0, 0, 0), 1, [grau(.20 + .05 * r.random())] * 17, 22, 16, verform=form)
    return F


# ---------- Spielzeug ----------
def naht(F, bahn, c=CREME, d=.022, schritt=2):
    for a, b in list(zip(bahn, bahn[1:]))[::schritt]: F.schlauch([a, b], d, c, 5)


def stern2(r, innen=.5, n=5):
    return [(math.sin(i * math.pi / n) * (r if i % 2 == 0 else r * innen), math.cos(i * math.pi / n) * (r if i % 2 == 0 else r * innen)) for i in range(n * 2)]


def sichel2(r, n=9):
    """Großer Kreisbogen, dann der kleinere auf demselben Weg zurück."""
    a = .78; x = r * .42; sx, sy = math.cos(a) * r - x, math.sin(a) * r; k = math.hypot(sx, sy); b = math.atan2(sy, sx)
    aussen = [(a + (2 * math.pi - 2 * a) * i / n) for i in range(n + 1)]; innen = [-b - (2 * math.pi - 2 * b) * i / n for i in range(1, n)]
    return [(math.cos(w) * r, math.sin(w) * r) for w in aussen] + [(x + math.cos(w) * k, math.sin(w) * k) for w in innen]


def platte(F, umriss, dick, c, mat=MATT, wohin=None, fase=.03, c2=None):
    """Flacher Umriss mit weichen Kanten, liegt in der Bildebene (x, Höhe) und schaut nach -Y."""
    w = wohin or (lambda x, y, z: (x, y, z)); m = len(umriss)
    if sum(umriss[i - 1][0] * umriss[i][1] - umriss[i][0] * umriss[i - 1][1] for i in range(m)) < 0: umriss = umriss[::-1]
    U = [Vector((*p, 0)) for p in umriss]; N = []
    for i in range(m):          # nach innen zeigende Richtung an jeder Ecke
        p, q = (U[i] - U[i - 1]).normalized(), (U[(i + 1) % m] - U[i]).normalized(); v = Vector((-p.y - q.y, p.x + q.x, 0))
        N.append(v.normalized() / max(.45, (1 + p.dot(q)) / 2) ** .5 if v.length > 1e-4 else -p)
    def ring(ein, y): return [w((u + n * ein).x, y, (u + n * ein).y) for u, n in zip(U, N)]
    d = dick / 2; f = min(fase, d * .8)
    P = ring(f, -d) + ring(0, -d + f) + ring(0, d - f) + ring(f, d)
    fl = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(3) for j in range(m)] 
    from mathutils.geometry import tessellate_polygon
    for t in tessellate_polygon([[u + n * f for u, n in zip(U, N)]]):       # auch hohle Formen wie die Mondsichel
        if (U[t[1]] - U[t[0]]).cross(U[t[2]] - U[t[0]]).z < 0: t = t[::-1]
        fl += [tuple(t[::-1]), tuple(3 * m + i for i in t)]
    c2 = c2 or misch(c, (1, 1, 1), .22)
    F.teil(P, fl, [c2] * m + [c] * (2 * m) + [c2] * m, mat)


def motiv(i, r):
    if i % 3 == 0: return stern2(r)
    if i % 3 == 1: return sichel2(r * .92)
    return [(math.cos(a / 18 * 6.2832) * r * .84, math.sin(a / 18 * 6.2832) * r * .84) for a in range(18)]


def klotz(i):
    """Holzwürfel, einen Meter groß: farbiger Rahmen, helles Feld, erhabenes Motiv. Unten liegt der Nullpunkt in der Mitte."""
    F = Form(); c = BUNT[i % 6]; m = BUNT[(i + 2) % 6]
    F.kasten((0, 0, 0), (.90, .90, .90), misch(CREME, HOLZ, .18), .02)
    s = .5
    for a in (-1, 1):
        for b in (-1, 1):       # zwölf runde Leisten als Rahmen
            for bahn in (((-s + .06, a * (s - .065), b * (s - .065)), (s - .06, a * (s - .065), b * (s - .065))), ((a * (s - .065), -s + .06, b * (s - .065)), (a * (s - .065), s - .06, b * (s - .065))), ((a * (s - .065), b * (s - .065), -s + .06), (a * (s - .065), b * (s - .065), s - .06))):
                F.schlauch(bahn, (.066, .066), ton(c, .05), 10, GLANZ, quer=(0, 0, 1) if bahn[0][2] == bahn[1][2] else (1, 0, 0), eck=5)
            for z in (-1, 1): F.kugel((a * (s - .068), b * (s - .068), z * (s - .068)), .078, misch(c, (1, 1, 1), .12), 8, 6, GLANZ)
    platte(F, motiv(i, .27), .10, m, GLANZ, lambda x, y, z: (x, y - .46, z), .025)
    platte(F, motiv(i + 1, .25), .10, BUNT[(i + 4) % 6], GLANZ, lambda x, y, z: (.46 - y, x, z), .025)
    platte(F, motiv(i + 2, .25), .10, BUNT[(i + 3) % 6], GLANZ, lambda x, y, z: (-.46 + y, -x, z), .025)
    platte(F, motiv(i + 1, .25), .06, m, GLANZ, lambda x, y, z: (x, z, .455 - y), .02)
    for _ in range(5):          # Schrammen vom Spielen
        x, z = R.uniform(-.3, .3), R.uniform(-.3, .3); F.schlauch([(x, -.452, z), (x + R.uniform(-.1, .1), -.452, z + R.uniform(.02, .1))], .006, HOLZ2, 4)
    return F


def pelz(F, mitte, r, c, seg=26, ringe=18, dicht=.055, staerke=1.0):
    """Kugel mit Büscheln: abwechselnd gehobene Punkte ergeben ein zotteliges Fell."""
    farben = []
    def f(d, q):
        s = math.sin(d.x * 23 + d.z * 9) * math.sin(d.y * 21 - d.z * 13) + .6 * math.sin(d.z * 37 + d.x * 11)
        farben.append(misch(c, (1, 1, 1) if s > 0 else (0, 0, 0), min(.20, abs(s) * .14)))
        return q * (1 + dicht * s * .5 * staerke)
    rr = r if isinstance(r, tuple) else (r, r, r)
    n0 = len(F.p); F.kugel(mitte, rr, c, seg, ringe, verform=f); F.c[n0:] = farben[:len(F.c) - n0]


def teddy():
    """Riesiger geliebter Teddy: ein Knopfauge, Flicken, Latz mit Stern, eine Schlafmütze."""
    F = Form()
    pelz(F, (0, 0, 1.15), (1.18, 1.0, 1.28), FELL, 32, 22); pelz(F, (0, -.60, 1.08), (.76, .50, .86), FELL2, 24, 16, .04)
    pelz(F, (0, -.10, 2.92), (.98, .88, .90), FELL, 32, 22); pelz(F, (0, -.80, 2.66), (.46, .36, .34), FELL2, 20, 14, .03)
    F.kugel((0, -1.13, 2.83), (.17, .10, .12), DUNKEL, 14, 9, GLANZ)
    F.schlauch([(0, -1.15, 2.72), (0, -1.17, 2.58), (-.10, -1.13, 2.50), (-.22, -1.05, 2.53)], .022, DUNKEL, 6); F.schlauch([(0, -1.17, 2.58), (.10, -1.13, 2.50), (.22, -1.05, 2.53)], .022, DUNKEL, 6)
    F.kugel((.36, -.88, 3.06), (.13, .08, .14), DUNKEL, 14, 9, GLANZ); F.kugel((.40, -.955, 3.11), .035, CREME, 7, 5, LICHT)
    F.schlauch([(-.36, -.86, 3.05), (-.37, -.96, 3.05)], .165, BLAU, 16, GLANZ, quer=(1, 0, 0))      # Knopfauge
    for a in range(4): F.kugel((-.37 + math.cos(a * 1.571 + .8) * .055, -.965, 3.05 + math.sin(a * 1.571 + .8) * .055), .02, DUNKEL, 6, 4)
    for s in (-1, 1):
        pelz(F, (s * .78, .05, 3.62), (.37, .22, .37), FELL, 18, 12); F.kugel((s * .78, -.12, 3.60), (.23, .12, .23), FELL2, 14, 9)
        q = Matrix.Rotation(s * .62, 3, "Y")
        n0 = len(F.p); pelz(F, (0, 0, 0), (.40, .42, .74), FELL, 20, 16)
        for i in range(n0, len(F.p)): F.p[i] = q @ F.p[i] + Vector((s * 1.22, -.32, 1.55))
        pelz(F, (s * .78, -1.05, .42), (.46, .80, .47), FELL, 22, 14); F.kugel((s * .80, -1.80, .45), (.36, .10, .37), FELL2, 16, 10)
        for k in range(4):
            a = .5 + k * .72; F.kugel((s * .80 + math.cos(a) * .24, -1.90, .50 + math.sin(a) * .22 if k < 4 else .4), (.065, .04, .065), ROSA, 8, 6)
        F.kugel((s * .80, -1.90, .36), (.15, .05, .12), ROSA, 10, 7)
    # Flicken auf dem Bauch, mit groben Stichen
    platte(F, [(-.26, -.22), (.24, -.26), (.27, .22), (-.22, .25)], .10, LILA, MATT, lambda x, y, z: (x + .52, y - .92 + abs(x + .52) * .28 + (z) ** 2 * .3, z + .62))
    for a, b in (((.24, .36), (.24, .30)), ((.24, .62), (.18, .62)), ((.78, .84), (.78, .90)), ((.50, .88), (.50, .95)), ((.80, .60), (.87, .60)), ((.52, .36), (.52, .29))):
        F.schlauch([(a[0], -1.02 + a[0] * .28, a[1]), (b[0], -1.0 + b[0] * .28, b[1])], .02, CREME, 5)
    naht(F, [(math.sin(t * .35) * .02, -1.11 + abs(t - 5) ** 2 * .006, .55 + t * .11) for t in range(11)], HOLZ2, .018, 1)
    F.schlauch([(-.62, -.42, 2.10), (0, -.84, 2.02), (.62, -.42, 2.10), (.50, .42, 2.16), (-.50, .42, 2.16), (-.62, -.42, 2.10)], [(.13, .06)] * 6, ROT, 8, quer=(0, 0, 1))       # Schleife
    for s in (-1, 1): F.kugel((s * .30, -.94, 2.02), (.29, .11, .20), ROT, 14, 9, verform=lambda d, q: Vector((q.x, q.y, q.z * (.45 + .55 * abs(d.x)))))
    F.kugel((0, -1.0, 2.02), .11, misch(ROT, (0, 0, 0), .2), 10, 7)
    # Schlafmütze mit Bommel
    F.schlauch([(.10, .02, 3.60), (.16, .02, 3.92), (.42, .04, 4.28), (.86, .02, 4.36), (1.20, -.06, 4.02)], [.66, .54, .36, .20, .08], [misch(BLAU, CREME, .15 * (i % 2)) for i in range(5)], 18, quer=(1, 0, 0))
    F.schlauch([(.08, .02, 3.55), (.10, .02, 3.72)], .70, CREME, 20, quer=(1, 0, 0)); pelz(F, (1.24, -.07, 3.86), .20, CREME, 14, 10, .10)
    return F


def bett():
    """Gitterbett: gedrechselte Pfosten, Flickendecke, dickes Kissen, ein Mond als Nachtlicht am Kopfende."""
    F = Form(); w = misch(CREME, (1, 1, 1), .25)
    F.kasten((0, 0, 1.05), (7.1, 3.4, .40), w, .08); F.kasten((0, 0, 1.55), (6.7, 3.1, .70), misch(CREME, BLECH, .35), .22)
    for sx in (-1, 1):
        for y in (-1.7, 1.7):
            F.schlauch([(sx * 3.6, y, z) for z in (0, .12, .30, .9, 1.4, 2.2, 3.4, 3.8, 4.0, 4.12)], [.13, .20, .13, .17, .19, .13, .13, .19, .12, .16], w, 14); F.kugel((sx * 3.6, y, 4.36), .27, GELB, 16, 11, GLANZ)
        for z in (1.35, 3.65): F.schlauch([(sx * 3.6, -1.7, z), (sx * 3.6, 1.7, z)], (.12, .10), w, 8, eck=4)
        for i in range(5): F.schlauch([(sx * 3.6, -1.2 + i * .6, 1.4), (sx * 3.6, -1.2 + i * .6, 2.5), (sx * 3.6, -1.2 + i * .6, 3.6)], [.07, .10, .07], w, 8)
    for i in range(10): F.schlauch([(-3.05 + i * .68, 1.7, z) for z in (1.3, 2.5, 3.6)], [.07, .10, .07], [w, aus6(i), w], 8)
    F.schlauch([(-3.6, 1.7, 3.68), (3.6, 1.7, 3.68)], (.14, .12), w, 8, eck=4)
    # Flickendecke, vorn über die Kante geschlagen
    nx, ny = 28, 14
    def d(i, j):
        x = -1.1 + 4.5 * i / nx; u = j / ny; falte = .07 * math.sin(x * 5 + u * 4) + .05 * math.sin(x * 9.3)
        if u < .62: y, z = 1.5 - 3.25 * (u / .62), 2.02 + .12 * math.sin(u * 9 + x * 1.3)
        else: y, z = -1.82 - falte * (u - .55) * 2, 2.02 - 1.55 * ((u - .62) / .38) - .10 * math.sin(x * 3.1)
        return Vector((x, y - falte * .3, z + falte * .5))
    for i in range(0, nx, 2):
        for j in range(0, ny, 2):
            c = ton([BLAU, misch(BLAU, CREME, .55), LILA, ROSA, misch(GELB, CREME, .3)][(i // 2 * 3 + j // 2 * 2) % 5], .12); pk = [d(i + a, j + b) for b in range(3) for a in range(3)]
            mm = pk[4] + Vector((0, -.07, .09)); q = [pk[0], pk[1], pk[2], pk[5], pk[8], pk[7], pk[6], pk[3], mm]
            F.p += q; n = len(F.p) - 9; F.f += [(n + (k + 1) % 8, n + k, n + 8) for k in range(8)]; F.c += [misch(c, (0, 0, 0), .35)] * 8 + [c]; F.m += [MATT] * 9; F.w += [{}] * 9
    F.kugel((-2.45, 0, 2.18), (.85, 1.20, .38), misch(CREME, ROSA, .12), 24, 14, verform=lambda d, q: Vector((math.copysign(abs(d.x) ** .6, d.x) * .85, math.copysign(abs(d.y) ** .6, d.y) * 1.2, q.z)))
    platte(F, sichel2(.95, 12), .30, WARM, LICHT, lambda x, y, z: (x - 2.5, y + 1.7, z + 5.05), .08, WARM)
    F.schlauch([(-2.5, 1.7, 3.6), (-2.9, 1.7, 4.2)], .07, GOLD, 8, GLANZ)
    return F


def aus6(i):
    return BUNT[i % 6]


def rakete():
    """Blechrakete zum Aufziehen: Nieten, Bullauge mit Licht, Leiter, Schlüssel im Rücken. Mitte bei 0, 3,4 Meter hoch."""
    F = Form(); w = misch(CREME, (1, 1, 1), .35)
    prof = [(-1.02, .30), (-.95, .40), (-.80, .46), (-.45, .53), (0, .56), (.40, .52), (.72, .43), (.95, .33), (1.18, .215), (1.36, .10), (1.44, .03)]
    F.schlauch([(0, 0, z) for z, _ in prof], [r for _, r in prof], [ROT, ROT, w, w, w, w, w, ROT, ROT, ROT, ROT], 26, GLANZ, quer=(1, 0, 0))
    for z, r in ((-.80, .475), (.72, .445), (.02, .572)): F.schlauch([(0, 0, z - .025), (0, 0, z + .025)], r, GOLD, 26, GLANZ, quer=(1, 0, 0))
    for z, r in ((-.68, .50), (.60, .47), (.14, .56), (-.10, .565)):
        for i in range(14): a = i / 14 * 6.2832 + .2; F.kugel((math.cos(a) * r, math.sin(a) * r, z), .018, GOLD, 5, 4, GLANZ)
    F.kugel((0, 0, 1.50), .07, GELB, 10, 8, LICHT)
    k = 20      # Bullauge
    F.ringe([[(math.cos(t * 6.2832 / k) * r, y, .36 + math.sin(t * 6.2832 / k) * r) for t in range(k)] for r, y in ((.27, -.40), (.27, -.555), (.235, -.585), (.20, -.56), (.20, -.44))], GOLD, GLANZ)
    F.kugel((0, -.49, .36), (.205, .05, .205), WARM, 16, 10, LICHT)
    for i in range(4):
        a = math.pi / 4 + i * math.pi / 2; m = Matrix.Rotation(a, 3, "Z")
        platte(F, [(.40, -.35), (.62, -.55), (.92, -1.02), (.96, -1.42), (.86, -1.44), (.70, -1.16), (.42, -.92)], .11, ROT, GLANZ, lambda x, y, z, m=m: tuple(m @ Vector((x, y, z))), .035)
        F.kugel(tuple(m @ Vector((.91, 0, -1.43))), .06, GOLD, 8, 6, GLANZ)
    F.schlauch([(0, 0, z) for z in (-1.0, -1.10, -1.30, -1.36)], [.22, .20, .32, .30], GOLD, 20, GLANZ, quer=(1, 0, 0)); F.schlauch([(0, 0, -1.33), (0, 0, -1.40)], .24, GLUT, 16, LICHT, quer=(1, 0, 0))
    for z in range(5): F.kasten((-.02, -.565 + abs(z - 2) * .012, -.62 + z * .13), (.20, .05, .025), GOLD, .005, GLANZ)
    return F


def ringe():
    """Stapelturm aus Holzringen, Mitte bei 0, zwei Meter hoch."""
    F = Form(); F.schlauch([(0, 0, -.9), (0, 0, .95)], .10, HOLZ, 12)
    F.schlauch([(0, 0, z) for z in (-1.0, -.97, -.86, -.83)], [.74, .80, .80, .74], HOLZ, 28, quer=(1, 0, 0))
    for i, (r, c) in enumerate(((.60, LILA), (.51, BLAU), (.42, GRUEN), (.33, GELB))):
        z = -.63 + i * .37; n, k = 26, 10
        F.ringe([[(math.cos(a * 6.2832 / n) * (r + math.cos(b * 6.2832 / k) * .20), math.sin(a * 6.2832 / n) * (r + math.cos(b * 6.2832 / k) * .20), z + math.sin(b * 6.2832 / k) * .185) for a in range(n)] for b in list(range(k)) + [0]],
                [misch(c, (1, 1, 1), .16 if b in (2, 3) else 0) for b in range(k + 1)], GLANZ, deckel=(False, False))
    F.kugel((0, 0, .99), .21, ROT, 16, 11, GLANZ)
    return F


def ball():
    F = Form(); n = 30; k = 18; f = [ROT, CREME, BLAU, CREME, GELB, CREME]; P, C, FL = [], [], []
    for s in range(6):          # jede Bahn eigene Punkte, damit die Farben scharf bleiben
        for i in range(k + 1):
            a = math.pi * min(max(i / k, .002), .998)
            for j in range(6):
                b = (s + j / 5) * math.pi / 3; ein = 1 - (.018 if j in (0, 5) else 0)
                P.append((math.sin(a) * math.cos(b) * ein, math.sin(a) * math.sin(b) * ein, math.cos(a) * ein)); C.append(f[s] if j not in (0, 5) else misch(f[s], (0, 0, 0), .25))
        o = s * (k + 1) * 6; FL += [(o + i * 6 + j, o + (i + 1) * 6 + j, o + (i + 1) * 6 + j + 1, o + i * 6 + j + 1) for i in range(k) for j in range(5)]
    F.teil(P, FL, C, GLANZ)
    for z in (-1, 1): F.schlauch([(0, 0, z * .97), (0, 0, z * 1.015)], .17, CREME, 16, GLANZ, quer=(1, 0, 0))
    return F


def rad(F, x, y, r=.27, c=ROT):
    F.schlauch([(x, y - .07, r), (x, y + .07, r)], r, HOLZ, 20, quer=(1, 0, 0)); F.schlauch([(x, y - .085, r), (x, y + .085, r)], r * .72, c, 18, GLANZ, quer=(1, 0, 0))
    F.kugel((x, y + (-.09 if y < 0 else .09), r), r * .26, GOLD, 8, 6, GLANZ)


def wagen(i):
    """Holzeisenbahn, fährt nach +X. 0 ist die Lok."""
    F = Form()
    F.kasten((0, 0, .42), (1.62, .84, .16), HOLZ2, .04)
    for x in (-.48, .48):
        for y in (-.44, .44): rad(F, x, y, .27, BUNT[(i * 2 + 1) % 6])
    F.schlauch([(-.95, 0, .42), (-.78, 0, .42)], .05, GOLD, 8, GLANZ); F.kugel((.86, 0, .42), .08, GOLD, 8, 6, GLANZ)
    if i == 0:
        F.schlauch([(-.10, 0, .92), (.70, 0, .92), (.80, 0, .92)], [.37, .37, .30], [ROT, ROT, misch(ROT, (0, 0, 0), .3)], 20, GLANZ, quer=(0, 1, 0))
        for x in (.05, .38, .68): F.schlauch([(x - .03, 0, .92), (x + .03, 0, .92)], .385, GOLD, 20, GLANZ, quer=(0, 1, 0))
        F.kasten((-.46, 0, 1.05), (.66, .84, 1.10), BLAU, .06, GLANZ); F.kasten((-.46, 0, 1.68), (.86, 1.0, .12), ROT, .05, GLANZ)
        for y in (-.43, .43): F.kasten((-.46, y, 1.26), (.36, .03, .36), WARM, .02, LICHT)
        F.schlauch([(.48, 0, z) for z in (1.2, 1.55, 1.72, 1.78)], [.12, .13, .22, .22], DUNKEL, 14, GLANZ, quer=(1, 0, 0)); F.kugel((.12, 0, 1.33), (.14, .14, .12), GOLD, 12, 8, GLANZ)
        F.schlauch([(.80, 0, 1.02), (.90, 0, 1.02)], .13, GOLD, 12, GLANZ, quer=(0, 1, 0)); F.kugel((.90, 0, 1.02), (.05, .11, .11), WARM, 10, 7, LICHT)
        return F
    c = BUNT[(i + 1) % 6]
    F.kasten((0, 0, .60), (1.50, .80, .22), c, .04, GLANZ)
    for y in (-.38, .38): F.kasten((0, y, .82), (1.50, .06, .26), c, .02, GLANZ)
    for x in (-.72, .72): F.kasten((x, 0, .82), (.06, .80, .26), c, .02, GLANZ)
    if i == 1:
        F.kugel((-.34, 0, 1.08), .34, GELB, 16, 11, GLANZ); F.kugel((.36, .06, 1.04), .30, ROSA, 16, 11, GLANZ); F.kugel((.02, -.10, 1.42), .24, GRUEN, 14, 10, GLANZ)
    elif i == 2:        # Giraffe schaut heraus
        F.schlauch([(-.1, 0, .8), (.0, 0, 1.5), (.10, 0, 2.15)], [.24, .15, .12], GELB, 12); F.schlauch([(.02, 0, 2.18), (.28, 0, 2.20), (.50, 0, 2.08)], [.15, .15, .09], GELB, 12)
        for q in range(9): F.kugel((-.04 + q % 3 * .05 - .02, -.17 + q * .004, .98 + q * .13), (.07, .05, .07), HOLZ2, 7, 5)
        for s in (-1, 1): F.schlauch([(.02, s * .07, 2.28), (-.03, s * .09, 2.48)], .025, HOLZ2, 6); F.kugel((-.03, s * .09, 2.50), .05, HOLZ2, 7, 5); F.kugel((.24, s * .135, 2.24), .032, DUNKEL, 7, 5, GLANZ); F.kugel((-.08, s * .17, 2.20), (.05, .12, .05), GELB, 8, 6)
    else:
        for k, (x, y, z, dr) in enumerate(((-.36, 0, .98, .2), (.32, .05, .96, -.3), (-.02, -.02, 1.42, .6))): F.kasten((x, y, z), (.46, .46, .46), BUNT[(k * 2 + 1) % 6], .05, GLANZ, dreh=dr)
    return F


def kissenstern(art):
    """Dickes Stoffmotiv für das Mobile, nachts leuchtet es von innen."""
    F = Form(); platte(F, stern2(.80, .55) if art == 0 else sichel2(.80, 12), .34, [GELB, farbe("#ffd98a")][art], LICHT if art else GLANZ, None, .13 if art == 0 else .07)
    if art == 0:
        for s in (-1, 1): F.kugel((s * .17, -.175, .10), (.045, .03, .07), DUNKEL, 8, 6, GLANZ); F.kugel((s * .30, -.165, -.04), (.08, .02, .05), ROSA, 8, 6)
        F.schlauch([(-.10, -.18, -.05), (0, -.185, -.10), (.10, -.18, -.05)], .018, DUNKEL, 5)
    F.kugel((0, 0, .82), .05, GOLD, 8, 6, GLANZ)
    return F


def stift(c):
    """Riesiger Buntstift, steckt schief im Mondboden und trägt die Lichterkette. Spitze oben."""
    F = Form(); k = 6; h = 4.6
    F.ringe([[(math.cos(a * math.pi / 3) * r, math.sin(a * math.pi / 3) * r, z) for a in range(k)] for z, r in ((-.22, .20), (h - .62, .20))], c, GLANZ)
    F.ringe([[(math.cos(a * math.pi / 3) * r, math.sin(a * math.pi / 3) * r, z) for a in range(k)] for z, r in ((h - .62, .20), (h - .16, .075))], [misch(HOLZ, CREME, .5), HOLZ])
    F.schlauch([(0, 0, h - .17), (0, 0, h)], [.075, .012], c, 6); F.schlauch([(0, 0, .55), (0, 0, .75)], .207, GOLD, 6, GLANZ, quer=(1, 0, 0))
    return F


def pilzlampe():
    """Nachttischlampe in Pilzform, etwa 1,2 Meter hoch."""
    F = Form()
    F.schlauch([(0, 0, z) for z in (0, .06, .14, .55, .74)], [.30, .32, .17, .13, .17], CREME, 16, GLANZ, quer=(1, 0, 0))
    F.schlauch([(0, 0, z) for z in (.66, .72)], [.44, .50], WARM, 22, LICHT, quer=(1, 0, 0))
    F.schlauch([(0, 0, z) for z in (.70, .74, .90, 1.04, 1.13, 1.16)], [.50, .56, .49, .33, .14, .02], ROT, 22, GLANZ, quer=(1, 0, 0))
    for a, z, r, g in ((-1.2, .86, .49, .085), (-2.1, .92, .46, .07), (-.3, .90, .47, .075), (-1.7, 1.05, .32, .06), (1.2, .88, .48, .08), (2.4, .90, .47, .07), (-.8, 1.06, .30, .05)): F.kugel((math.cos(a) * r, math.sin(a) * r, z), (g, g, g * .7), farbe("#fff0cf"), 9, 6, LICHT)
    return F


def roboter():
    """Blechroboter zum Aufziehen, 2,3 Meter hoch, schaut nach vorn."""
    F = Form(); t = misch(BLECH, (.1, .5, .6), .35)
    for s in (-1, 1):
        F.kasten((s * .30, -.06, .10), (.42, .62, .20), ROT, .05, GLANZ); F.schlauch([(s * .30, 0, .2), (s * .30, 0, .62)], .13, BLECH, 12, GLANZ, rippen=.25)
        F.schlauch([(s * .60, 0, 1.36), (s * .84, -.02, 1.22), (s * .86, -.20, .88)], [.12, .11, .10], BLECH, 10, GLANZ, rippen=.25)
        for k in (-1, 1): F.schlauch([(s * .86, -.20, .86), (s * .86 + k * .13, -.24, .74), (s * .86 + k * .07, -.26, .60)], .045, ROT, 7, GLANZ)
        F.schlauch([(s * .22, -.36, 1.93), (s * .22, -.44, 1.93)], .125, GOLD, 14, GLANZ, quer=(1, 0, 0)); F.kugel((s * .22, -.44, 1.93), (.095, .05, .095), farbe("#9ff0c0"), 10, 7, LICHT)
        F.schlauch([(s * .40, 0, 1.90), (s * .52, 0, 1.90)], .10, ROT, 10, GLANZ, quer=(0, 1, 0))
    F.kasten((0, 0, 1.06), (1.10, .74, .94), t, .08, GLANZ); F.kasten((0, -.38, 1.12), (.74, .05, .50), CREME, .03, GLANZ)
    for k, c in enumerate((ROT, GELB, GRUEN)): F.kugel((-.22 + k * .22, -.42, 1.24), .065, c, 9, 6, LICHT if k == 1 else GLANZ)
    F.schlauch([(-.24, -.42, 1.06), (0, -.42, .98), (.24, -.42, 1.06)], .02, DUNKEL, 5)
    F.schlauch([(0, 0, 1.5), (0, 0, 1.62)], .20, BLECH, 12, GLANZ); F.kasten((0, 0, 1.88), (.84, .68, .56), t, .09, GLANZ)
    for k in range(5): F.kasten((-.18 + k * .09, -.35, 1.70), (.06, .03, .10), DUNKEL, 0)
    F.schlauch([(0, 0, 2.14), (0, 0, 2.42)], .025, GOLD, 6, GLANZ); F.kugel((0, 0, 2.46), .075, ROT, 10, 7, LICHT)
    F.schlauch([(0, .36, 1.08), (0, .60, 1.08)], .05, GOLD, 8, GLANZ)
    return F


def schluessel():
    """Aufziehschlüssel des Roboters, dreht sich eigens."""
    F = Form()
    for s in (-1, 1):
        n = 14; F.ringe([[(s * .20 + math.cos(a * 6.2832 / n) * r, y, math.sin(a * 6.2832 / n) * r) for a in range(n)] for r, y in ((.18, -.03), (.18, .03), (.09, .03), (.09, -.03), (.18, -.03))], GOLD, GLANZ, deckel=(False, False))
    return F


def mobil():
    """Mondauto aus dem Kinderzimmer, fährt nach +X. Zwei Meter lang."""
    F = Form(); F.kasten((0, 0, .52), (1.9, .90, .18), GOLD, .05, GLANZ)
    for x in (-.70, .70):
        for y in (-.62, .62):
            F.schlauch([(x, y - .13, .36), (x, y + .13, .36)], .36, BLECH, 18, GLANZ, quer=(1, 0, 0), rippen=.35); F.schlauch([(x, y - .15, .36), (x, y + .15, .36)], .16, ROT, 12, GLANZ, quer=(1, 0, 0))
    for y in (-.22, .22): F.kasten((-.10, y, .72), (.42, .36, .14), ROT, .05); F.kasten((-.32, y, .98), (.12, .36, .52), ROT, .05)
    F.schlauch([(.45, 0, .6), (.38, 0, 1.05)], .03, BLECH, 6, GLANZ); F.kasten((.36, 0, 1.06), (.05, .42, .06), DUNKEL, .01)
    F.schlauch([(-.80, 0, .6), (-.80, 0, 1.55)], .03, BLECH, 6, GLANZ)
    F.ringe([[(-.80 + math.cos(a * 6.2832 / 16) * r * .75, math.sin(a * 6.2832 / 16) * r, z - math.cos(a * 6.2832 / 16) * r * .5) for a in range(16)] for r, z in ((.05, 1.56), (.26, 1.60), (.38, 1.72), (.36, 1.73), (.05, 1.60))], CREME, GLANZ)
    for y in (-.28, .28): F.schlauch([(.94, y, .62), (1.02, y, .62)], .11, GOLD, 10, GLANZ, quer=(0, 1, 0)); F.kugel((1.02, y, .62), (.04, .09, .09), WARM, 9, 6, LICHT)
    # Der Fahrer: eine Quietscheente mit Raumhelm
    n0 = len(F.p); ente_koerper(F)
    for i in range(n0, len(F.p)): F.p[i] = F.p[i] * .52 + Vector((-.06, 0, .98))
    return F


def ente_koerper(F):
    F.kugel((0, 0, 0), (.62, .46, .40), GELB, 22, 14, GLANZ, verform=lambda d, q: q + Vector((0, 0, max(0, -d.x) ** 3 * .32)))
    F.kugel((.30, 0, .58), (.36, .34, .34), GELB, 20, 14, GLANZ); F.kugel((.66, 0, .52), (.20, .17, .07), GLUT, 12, 8, GLANZ)
    for s in (-1, 1): F.kugel((-.08, s * .43, .04), (.34, .08, .22), misch(GELB, GLUT, .25), 12, 8, GLANZ); F.kugel((.52, s * .20, .68), (.05, .05, .07), DUNKEL, 8, 6, GLANZ)


def ente():
    """Quietscheente im All: offener Helm, Rucksack und Leine."""
    F = Form(); ente_koerper(F); n = 26
    F.ringe([[(.32 + math.cos(a * 6.2832 / n) * r, math.sin(a * 6.2832 / n) * r, z) for a in range(n)] for r, z in ((.42, .22), (.49, .24), (.49, .31), (.42, .33))], CREME, GLANZ)
    for w in (.5, 2.64):        # zwei Glanzbögen deuten die Glaskugel an
        F.schlauch([(.32 + math.cos(w) * math.cos(t) * .52, -.18 - math.cos(t) * .30, .62 + math.sin(t) * .50) for t in (-.5, -.1, .3, .7, 1.1)], [.004, .018, .024, .018, .004], CREME, 5, LICHT)
    F.kasten((-.52, 0, .34), (.26, .50, .52), CREME, .08, GLANZ)
    for s in (-1, 1): F.schlauch([(-.54, s * .16, .10), (-.56, s * .16, -.06)], [.07, .10], BLECH, 8, GLANZ)
    return F


def schaukelpferd():
    F = Form(); h = misch(CREME, HOLZ, .25)
    for s in (-1, 1): F.schlauch([(-1.25, s * .38, .42), (-.7, s * .38, .12), (0, s * .38, .02), (.7, s * .38, .12), (1.25, s * .38, .42)], (.10, .06), ROT, 8, GLANZ, quer=(0, 0, 1), eck=4)
    for x, dx in ((-.55, -.12), (.55, .14)):
        for s in (-1, 1): F.schlauch([(x, s * .20, 1.25), (x + dx, s * .32, .70), (x + dx * .6, s * .38, .14)], [.17, .11, .09], h, 9)
    F.kugel((0, 0, 1.38), (.82, .34, .36), h, 22, 14); F.schlauch([(.50, 0, 1.48), (.86, 0, 1.95), (.96, 0, 2.28)], [(.27, .20), (.22, .16), (.20, .15)], h, 12); F.schlauch([(.88, 0, 2.36), (1.18, 0, 2.26), (1.46, 0, 2.06)], [.20, .17, .12], h, 12)
    for k in range(8): t = k / 7; F.kugel((.40 + .42 * t - .06, R.uniform(-.05, .05), 1.68 + .88 * t), (.17, .10, .16), ROSA, 8, 6)
    F.schlauch([(-.76, 0, 1.52), (-1.08, 0, 1.50), (-1.22, 0, 1.05)], [.10, .16, .03], ROSA, 9)
    for s in (-1, 1): F.kugel((1.10, s * .165, 2.36), .04, DUNKEL, 8, 6, GLANZ); F.schlauch([(.86, s * .10, 2.48), (.82, s * .13, 2.72)], [.07, .01], h, 7)
    F.kugel((-.02, 0, 1.70), (.40, .36, .14), BLAU, 16, 9); F.schlauch([(-.02, 0, 1.22), (-.02, 0, 1.70)], (.30, .37), LILA, 14, quer=(1, 0, 0))
    return F


def meteorit():
    F = Form(); k = [Vector(v).normalized() for v in ((.6, -.6, .5), (-.7, -.7, .2), (.1, -.6, -.8), (-.2, .5, .8), (.8, .5, -.3), (-.8, .3, -.5), (0, -1, .35))]; farb = []
    def f(d, q):
        r = .95 + .10 * (rauschen(d.x * 1.1, d.y * 1.1, d.z * 1.1, 2) - .9); l = 1
        for v in k:
            t = (d - v).length; r += .06 * math.exp(-(((t - .34) / .07) ** 2)) - .20 * math.exp(-((t / .25) ** 4)); l *= 1 - .6 * math.exp(-((t / .24) ** 4))
        farb.append(misch(grau(.15 * l), (.55, .12, .02), max(0, .6 - l) * .8)); return d * r
    F.kugel((0, 0, 0), 1, grau(.15), 40, 28, verform=f); F.c = farb[:len(F.c)]
    return F


def satellit():
    F = Form(); F.kasten((0, 0, 0), (.7, .7, .9), GOLD, .06, GLANZ)
    for s in (-1, 1):
        F.schlauch([(s * .35, 0, 0), (s * .75, 0, 0)], .04, BLECH, 6, GLANZ); F.kasten((s * 1.65, 0, 0), (1.8, .05, .80), BLAU, .01, GLANZ)
        for i in range(5): F.kasten((s * (.95 + i * .35), -.03, 0), (.03, .03, .80), CREME, 0)
        F.kasten((s * 1.65, -.03, 0), (1.8, .03, .03), CREME, 0)
    F.schlauch([(0, 0, .45), (0, 0, .62), (0, 0, .80)], [.05, .10, .38], CREME, 14, GLANZ, quer=(1, 0, 0)); F.kugel((0, -.36, .15), .10, farbe("#ff5040"), 8, 6, LICHT)
    return F


EINZELN = (("teddy", teddy, 1.2), ("bett", bett, 1.2), ("rakete", rakete, .6), ("ringe", ringe, .5), ("ball", ball, .4), ("stoffstern", lambda: kissenstern(0), .3), ("stoffmond", lambda: kissenstern(1), .3), ("pilzlampe", pilzlampe, .5),
           ("roboter", roboter, .7), ("schluessel", schluessel, .2), ("mobil", mobil, .7), ("ente", ente, .5), ("schaukelpferd", schaukelpferd, .8), ("meteorit", meteorit, .6), ("satellit", satellit, .5),
           ("stift_a", lambda: stift(ROT), .5), ("stift_b", lambda: stift(BLAU), .5), ("stift_c", lambda: stift(GRUEN), .5),
           *((f"klotz_{i}", lambda i=i: klotz(i), .3) for i in range(6)), *((f"wagen_{i}", lambda i=i: wagen(i), .5) for i in range(4)), *((f"fels_{i}", lambda i=i: fels(i), .6) for i in range(4)))

if __name__ == "__main__":
    leeren()
    if "bilder" not in sys.argv:
        for i in range(4): scholle(i)
        landschaft()
        for n, f, s in EINZELN: f().netz(n, kante=38, schatten=s, strahlen=24)
        ausgeben("traummond")
    else:
        x = 0
        for i, (n, f, s) in enumerate(EINZELN):
            o = f().netz(n, kante=38, schatten=s, strahlen=16); o.location = ((i % 7) * 5.2, (i // 7) * 7, 1.4 if n in ("rakete", "ringe", "ball", "ente", "meteorit", "satellit", "stoffstern", "stoffmond") else 0)
            if n == "bett": o.scale = (.6,) * 3
        studio(1500, 860, 32)
        for n, auge, ziel, br in (("vorn", (15.5, -34, 12), (15.5, 10, 0), 34), ("nah", (6, -13, 4.5), (6.5, 0, 1.2), 34), ("schraeg", (31, -12, 7), (19, 5, 1), 36)):
            kamera(auge, ziel, br); bild("mondteile_" + n)
        for ob in list(bpy.context.scene.objects):
            if ob.type == "MESH": bpy.data.objects.remove(ob)
        for i in range(4): scholle(i)
        landschaft()
        kamera((-3, -15, 4.5), (0, 0, 0), 30); bild("mondteile_boden")
