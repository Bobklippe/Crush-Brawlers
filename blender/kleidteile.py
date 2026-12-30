"""Gemeinsamer Schnittmusterkasten für wechselbare Kleidung: Rumpf, Ärmel, Hosenbeine, Schuhe, Nähte, Knöpfe.

Benutzt von tilda_teile.py, onno_teile.py und adnaya_teile.py. Vorn ist -Y, links ist +X. Alles hat Umlauf `SEG`, damit Falten und Muster weich bleiben.
Regel für alle Figuren: Oberteile enden an der Taille über dem Gürtel, so passt jedes Oberteil zu jedem Unterteil.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

SEG = 28
def glatt(a, b, x):
    t = min(max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t)
def ecke(w, e): c, s = math.cos(w), math.sin(w); return math.copysign(abs(c) ** (2 / e), c), math.copysign(abs(s) ** (2 / e), s)
def ruf(x, *a): return x(*a) if callable(x) else x


def weich(ringe, je=3):
    """Zwischenringe, damit Umrisse rund laufen."""
    return catmull([tuple(r) for r in ringe], je)


def rumpf(F, ringe, farbe_, gew, falten=None, eck=2.3, je=3, mat=MATT, seg=SEG):
    """Geschlossener Rumpf aus (z, rx, ry, y-Mitte). `farbe_(w, z, t)`, `falten(w, z)` als Faktor um 0, w = Winkel (-90 Grad ist vorn), t = 0 unten bis 1 oben."""
    Q = weich(ringe, je); R, C, G = [], [], []
    for i, (z, rx, ry, cy) in enumerate(Q):
        t = i / (len(Q) - 1); r = []
        for j in range(seg):
            w = 2 * math.pi * j / seg; x, y = ecke(w, eck); f = 1 + (falten(w, z) if falten else 0)
            r.append((x * rx * f, cy + y * ry * f, z)); C.append(ruf(farbe_, w, z, t))
        R.append(r); G.append(gew(z))
    F.ringe(R, C, mat, G)


def offen(F, ringe, farbe_, innen, gew, falten=None, dick=.013, eck=2.3, je=3, n=26):
    """Vorn offene Hülle (Jacke, Weste, Mantel) aus (z, rx, ry, y-Mitte, halber Öffnungswinkel in Grad)."""
    Q = weich(ringe, je); R, C, G = [], [], []
    for i, (z, rx, ry, cy, o) in enumerate(Q):
        t = i / (len(Q) - 1); aussen, drin, ca = [], [], []
        for j in range(n):
            w = math.radians(-90 + o + (360 - 2 * o) * j / (n - 1)); x, y = ecke(w, eck); f = 1 + (falten(w, z) if falten else 0)
            aussen.append((x * rx * f, cy + y * ry * f, z)); drin.append((x * (rx * f - dick), cy + y * (ry * f - dick), z)); ca.append(ruf(farbe_, w, z, t))
        R.append(aussen + drin[::-1]); C += ca + [innen] * n; G.append(gew(z))
    F.ringe(R, C, MATT, G)


def auf(ringe, w, z, hoch=0.0, eck=2.3):
    """Punkt auf der Oberfläche eines Rumpfes, `hoch` Meter darüber, und die Richtung nach außen."""
    Q = sorted(weich(ringe, 6)); i = min(range(len(Q)), key=lambda k: abs(Q[k][0] - z)); _, rx, ry, cy = Q[i][:4]
    a = math.radians(w); x, y = ecke(a, eck); n = Vector((x / rx, y / ry, 0)).normalized()
    return Vector((x * rx, cy + y * ry, z)) + n * hoch, n


def naht(F, ringe, w0, w1, z0, z1, dick, farbe_, gew, n=14, hoch=.002, mat=MATT, flach=.5):
    """Band oder Naht auf der Oberfläche, von (Winkel, Höhe) nach (Winkel, Höhe)."""
    P = [auf(ringe, w0 + (w1 - w0) * i / (n - 1), z0 + (z1 - z0) * i / (n - 1), hoch) for i in range(n)]
    quer = P[n // 2][1].cross((P[-1][0] - P[0][0]).normalized() if (P[-1][0] - P[0][0]).length > .02 else Vector((0, 0, 1)))
    F.schlauch([p for p, _ in P], (dick, dick * flach), farbe_, 6, mat, [gew(p.z) for p, _ in P], quer=quer, eck=2.8)


def saum(F, ringe, z, dick, farbe_, gew, hoch=.001, n=28, hoehe=None, mat=MATT):
    """Umlaufender Saum oder Bund."""
    P = [auf(ringe, 360 * i / n, z, hoch)[0] for i in range(n)]; h = hoehe or dick
    R = []
    for p in P + P[:1]:
        c = Vector((p.x, p.y, 0)).normalized(); R.append([p + c * (math.cos(a) * dick) + Vector((0, 0, math.sin(a) * h)) for a in (2 * math.pi * k / 8 for k in range(8))])
    F.ringe(R, farbe_, mat, gew(z), deckel=(False, False))


def knopf(F, ringe, w, z, r, farbe_, gew, mat=GLANZ, hoch=.002):
    p, n = auf(ringe, w, z, hoch); h = Vector((0, 0, 1)); q = n.cross(h)
    R = [[p + n * t + (q * math.cos(a) + h * math.sin(a)) * k for a in (2 * math.pi * i / 10 for i in range(10))] for t, k in ((-r * .4, r), (r * .35, r), (r * .6, r * .72), (r * .42, r * .5))]
    F.ringe(R, farbe_, mat, gew(z))


def flicken(F, ringe, w, z, b, h, farbe_, gew, faden=None, dreh=0.0, hoch=.004, stiche=True):
    """Aufgenähter Flicken, der sich der Rundung anschmiegt, mit sichtbaren Stichen."""
    m, _ = auf(ringe, w, z); _, rx, ry, _ = min(((abs(q[0] - z), *q[1:4]) for q in weich(ringe, 6)), key=lambda q: q[0]); rad = (rx + ry) / 2; c, s = math.cos(dreh), math.sin(dreh)
    def P(u, v, x=0): a, q = (u - .5) * b, (v - .5) * h; a, q = a * c - q * s, a * s + q * c; return auf(ringe, w + math.degrees(a / rad), z + q, hoch + x)[0]
    F.tuch(lambda u, v: P(u, v), lambda u, v: misch(farbe_, (0, 0, 0), .10 * ((int(u * 6) + int(v * 6)) % 2)), 5, 5, .009, MATT, lambda u, v: gew(z))
    if stiche:
        rand = [(i / 5, 0) for i in range(5)] + [(1, i / 5) for i in range(5)] + [(1 - i / 5, 1) for i in range(5)] + [(0, 1 - i / 5) for i in range(5)]
        for u, v in rand:
            a, e = P(u + (.5 - u) * .16, v + (.5 - v) * .16, .006), P(u - (.5 - u) * .10, v - (.5 - v) * .10, .001); F.schlauch([a, e], .0028, faden or misch(farbe_, (1, 1, 1), .6), 4, gewichte=gew(z))


def rohr(F, bahn, radien, farbe_, gew, falten=None, je=3, seg=20, quer=(0, 1, 0), mat=MATT):
    """Ärmel oder Hosenbein: runde Bahn mit Faltenwurf. `farbe_(w, t)`, `falten(w, t)`, Gewichte je Stützstelle."""
    n = len(bahn); r = [q if isinstance(q, tuple) else (q, q) for q in (radien if isinstance(radien, list) else [radien] * n)]
    Q = catmull([(*b, *x) for b, x in zip(bahn, r)], je); B = [Vector(q[:3]) for q in Q]; R, C, G = [], [], []
    for i, q in enumerate(Q):
        t = i / (len(Q) - 1); T = (B[min(i + 1, len(B) - 1)] - B[max(i - 1, 0)]).normalized(); v = Vector(quer); v = (v - T * v.dot(T)).normalized(); u = T.cross(v); ring = []
        for j in range(seg):
            w = 2 * math.pi * j / seg; f = 1 + (falten(w, t) if falten else 0)
            ring.append(B[i] + v * math.cos(w) * max(q[3], .002) * f + u * math.sin(w) * max(q[4], .002) * f); C.append(ruf(farbe_, w, t))
        R.append(ring); a = min(int(i / je), n - 1); b = min(a + 1, n - 1); x = i % je / je; g = {}
        for k, s in ((a, 1 - x), (b, x)):
            for m, y in gew[k].items(): g[m] = g.get(m, 0) + y * s
        G.append(g)
    F.ringe(R, C, mat, G)


def ringnaht(F, mitte, achse, r, dick, farbe_, gew, n=16, mat=MATT, hoch=None):
    """Ring um einen Arm oder ein Bein, etwa Bündchen, Riemen oder Umschlag. `r` darf (quer, tief) sein."""
    A = Vector(achse).normalized(); v = Vector((0, 1, 0)); v = (v - A * v.dot(A)).normalized(); u = A.cross(v); rx, ry = r if isinstance(r, tuple) else (r, r); R = []; h = hoch or dick
    for i in range(n + 1):
        w = 2 * math.pi * i / n; d = v * math.cos(w) * rx + u * math.sin(w) * ry; e = d.normalized(); R.append([Vector(mitte) + d + e * math.cos(a) * dick + A * math.sin(a) * h for a in (2 * math.pi * k / 8 for k in range(8))])
    F.ringe(R, farbe_, mat, gew, deckel=(False, False))


def strick(tief=.022, zopf=7):
    """Falten für Gestricktes: senkrechte Rippen."""
    return lambda w, z: tief * (.5 + .5 * math.cos(w * zopf * 2)) - tief * .5


def schuhleib(F, x, profil, farbe_, gew, sohle, je=2, seg=16, boden=.05, mat=MATT):
    """Schuh aus Querschnitten (y, halbe Breite, Höhe) von der Ferse zur Spitze. `sohle`: Liste (z, Zugabe, Farbe) von unten nach oben."""
    Q = catmull([tuple(q) for q in profil], je); R, C = [], []
    for y, b, h in Q:
        r = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; c, s = ecke(a, 2.5); r.append((x + c * b, y, boden + max(0, s) * (h - boden))); C.append(ruf(farbe_, y, max(0, s)))
        R.append(r)
    F.ringe(R, C, mat, gew)
    # Die Sohle folgt demselben Umriss
    um = [(x + s * b, y) for s, l in ((1, Q), (-1, Q[::-1])) for y, b, _ in l]; m = Vector((x, sum(q[1] for q in um) / len(um)))
    S, SC = [], []
    for z, zu, c in sohle:
        S.append([(p[0] + (p[0] - m.x) / max(.02, abs(p[0] - m.x)) * zu if abs(p[0] - m.x) > .004 else p[0], p[1] + (p[1] - m.y) / max(.03, abs(p[1] - m.y)) * zu, z) for p in um]); SC += [c] * len(um)
    F.ringe(S, SC, MATT, gew)


def schnuerung(F, x, stellen, halb, farbe_, gew, dick=.0055):
    """Gekreuzte Schnürsenkel. `stellen`: (y, z) von unten nach oben."""
    for (y0, z0), (y1, z1) in zip(stellen, stellen[1:]):
        for s in (-1, 1): F.schlauch([(x - s * halb, y0, z0 - .004), (x, (y0 + y1) / 2 - .006, (z0 + z1) / 2 + .004), (x + s * halb, y1, z1 - .004)], dick, farbe_, 5, gewichte=gew)


def trenne(F):
    """Punktbereiche je Teil aus den Grenzen der Grundfigur."""
    st, aus = sorted(F.grenzen, key=lambda q: q[1]), {}
    for (t, a), (_, b) in zip(st, st[1:]):
        if b > a: aus.setdefault(t, []).append((a, b))
    return aus


# ---------------------------------------------------------------- Prüfbilder und Export, für alle Figuren gleich
def zusammen(ort, wahl):
    return [s for t, b in [("Koerper", ""), *wahl.items()] for s in ort.get((t, b), [])]


def teile_bilder(name, F, ort, grund, bau, liste, mitte, brenn, weite=.28, schirm=(560, 900)):
    """Je Buchstabe ein Bogen `<name>_teile_<b>.png` mit vier Blickwinkeln, alle neuen Teile zugleich."""
    import koepfe
    for (t, b), st in ort.items():
        if t in bau and b in bau[t]: print(t, b, sum(sum(len(f) - 2 for f in F.f if x <= f[0] < y) for x, y in st), "Dreiecke")
    m = Vector(mitte)
    for b in liste:
        leeren(); koepfe.teilform(F, zusammen(ort, {**grund, **{t: b for t in bau}})).netz("Probe", kante=60, schatten=weite, strahlen=24, ruhig=.03)
        studio(*schirm, 24)
        if os.environ.get("GPU") != "1": bpy.context.scene.cycles.device = "CPU"       # die Karte ist oft mit etwas anderem beschäftigt
        boden = Form(); boden.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80")); boden.netz("Boden", strahlen=1); l = []
        for n, d in (("vorn", (0, -6.05, .18)), ("schraeg", (-3.9, -4.45, .73)), ("seite", (6, -.65, .18)), ("hinten", (3.0, 4.95, .83))):
            kamera(m + Vector(d), m, brenn); bild(f"tt_{b}_{n}"); l.append(f"tt_{b}_{n}")
        bogen(l, f"{name}_teile_{b}")


def teile_export(name, F, ort, grund, T, gelenke, bewegungen, weite):
    """Körper und alle Teile an einem Skelett, die Verschattung am angezogenen Körper gemessen."""
    import koepfe
    leeren(); netze = []; koerper = ort["Koerper", ""]; laenge = lambda st: sum(y - x for x, y in st)
    for (t, b), st in sorted(ort.items(), key=lambda q: q[0][0] != "Koerper"):
        rest = zusammen(ort, grund)[len(koerper):] if t == "Koerper" else zusammen(ort, {k: v for k, v in grund.items() if k != t})
        G = koepfe.teilform(F, st + rest); me = bpy.data.meshes.new("Probe"); me.from_pydata(G.p, [], G.f); me.update()
        ao = list(verschattung(G.p, me, G.f, weite, 22, ruhig=.03))[:laenge(st)]; bpy.data.meshes.remove(me)
        netze.append(koepfe.teilform(F, st).netz(f"{t}_{b}" if b else t, kante=60, ao=ao))
    ar = T.skelett(netze[0])
    for ob in netze[1:]: ob.parent = ar; ob.modifiers.new("Skelett", "ARMATURE").object = ar
    bewegungen(ar, gelenke); ausgeben(name, animation=True)
