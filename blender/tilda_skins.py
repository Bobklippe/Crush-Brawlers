"""Weitere Einzelteile für Tildas Skins: alles aus src/diashow/vorschlaege.ts, was es in tilda_teile.py noch nicht gab.

Jede Funktion baut ein Teil und meldet sich mit @neu("Teil", "Buchstabe") an, tilda_teile.py exportiert sie mit. Buchstaben ab I.
Zwei neue Abschnitte: Ruecken und Extra, beide ohne A (A heißt: nichts, wie im Spiel). Zöpfe, Umhang, Ohrringe und was am Gürtel hängt,
schwingen im Browser (TILDAS_SKINS in src/bild/weich.ts).
Vorbilder: Kluft der Dachdecker (Staude, Weste, Jacke, Schlaghose, gekreuzte Hämmer), Schieferhammer in rheinischer Form. Eigene Formen.
"""
from tilda import *
from tilda_teile import *
import koepfe as KO

NEU = {}
def neu(teil, b): return lambda f: NEU.__setitem__((teil, b), f) or f
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
BR = {"brust": 1}

# ---------------------------------------------------------------- Neue Knochen
def knochen(name, orte, eltern):
    """Kette aus Knochen durch alle Orte. Endet der Name auf .L, entsteht die rechte Seite gleich mit."""
    stamm, seite = (name[:-2], ".L") if name.endswith(".L") else (name, "")
    for s in ((".L", ".R") if seite else ("",)):
        e = eltern
        for i, (a, b) in enumerate(zip(orte, orte[1:])):
            m = -1 if s == ".R" else 1; n = f"{stamm}{i + 1}{s}"; T.GELENKE[n] = ((m * a[0], *a[1:]), (m * b[0], *b[1:]), e); e = n
def kette(name):
    stamm, s = (name[:-2], name[-2:]) if name[-2:] in (".L", ".R") else (name, ""); return [n for n in (f"{stamm}{i}{s}" for i in range(1, 9)) if n in T.GELENKE]
def haengt(p, name, frei=1.0, eltern="kopf"):
    """Gewicht an einer Kette, `frei` = 0 ganz am Körper, 1 ganz lose."""
    g = T.kettengewicht(p, kette(name))
    if frei < 1: g = {k: v * frei for k, v in g.items()}; g[eltern] = g.get(eltern, 0) + 1 - frei
    return g
def KK(x, y, z):
    """Ort am fertigen Körper zurück in das Maß vor dem Vergrößern des Kopfes. So passen Zöpfe zur Schulter."""
    d = Vector((0, .01, 1.425)); return d + (Vector((x, y, z)) - d) / 1.20

FL = [KO.KOPF + Vector((.128, .062, -.035)), KK(.176, .040, 1.500), KK(.176, -.080, 1.390), KK(.158, -.168, 1.270), KK(.146, -.180, 1.130)]
SZ = [KO.KOPF + Vector((.110, .095, -.020)), KK(.176, .060, 1.500), KK(.188, -.070, 1.400), KK(.160, -.180, 1.265), KK(.138, -.196, 1.120), KK(.128, -.186, .960)]
HP = [Vector((0, .080, 1.795)), Vector((0, .165, 1.838)), Vector((0, .245, 1.795)), Vector((0, .290, 1.690)), Vector((0, .310, 1.550)), Vector((0, .315, 1.400))]
knochen("flechte.L", FL, "kopf"); knochen("seite", SZ, "kopf"); knochen("hoch", HP, "kopf")
knochen("ohr.L", [(.147, .007, 1.518), (.149, .007, 1.492), (.149, .007, 1.462)], "kopf")
knochen("haenge", [(-.050, -.146, .890), (-.052, -.158, .815), (-.053, -.166, .735)], "huefte")
for s, q in (("l", 1), ("m", 0), ("r", -1)):
    knochen("umhang_" + s, [(q * .150, .125 - .03 * abs(q), 1.315), (q * .190, .205 - .05 * abs(q), 1.160), (q * .215, .245 - .06 * abs(q), 1.000), (q * .235, .275 - .06 * abs(q), .840)], "brust")


def ringfarbe(c, d, n): return [misch(c, d, .5 + .5 * math.sin(i * 1.7)) for i in range(n)]
def flach(F, um, n, dick, c, mat, gew, fase=.15, rand=None):
    """Platte aus einem Umriss (Punkte in der Ebene) mit weicher Kante, `n` zeigt nach vorn."""
    m = sum(um, Vector()) / len(um); r = rand or misch(c, (1, 1, 1), .25)
    F.ringe([[m + (p - m) * f + n * t for p in um] for f, t in ((1 - fase, -dick), (1, -dick * .4), (1, dick * .4), (1 - fase, dick))], [misch(c, DUNKEL, .35), r, r, c], mat, gew)
def tasche_auf(F, form, w, z, b, h, tief, c, c2, gew, klappe=True, knopf_=MESSING):
    """Aufgesetzte Tasche, die aus der Fläche herausragt, mit Klappe und Knopf."""
    p, n = auf(form, w, z, tief * .35); q = Z.cross(n).normalized(); M = Matrix((q, n, Z)).transposed(); g = gew(z)
    F.kasten(p, (b, tief, h), c, .008, MATT, g, M)
    F.kasten(p + n * tief * .42 - Z * h * .30, (b * .80, .005, .004), misch(c, WEISS, .45), .001, MATT, g, M)
    if klappe: F.kasten(p + Z * h * .30 + n * .004, (b * 1.10, tief * 1.06, h * .42), c2, .007, MATT, g, M); F.kugel(p + n * (tief * .53 + .005) + Z * h * .19, .0065, knopf_, 8, 5, GLANZ, g)
    return p, n, q
def stab(F, a, b, r, c, gew, mat=GLANZ, seg=8): F.schlauch([a, Vector(a).lerp(Vector(b), .5), b], r, c, seg, mat, gew)


# ---------------------------------------------------------------- Gesichter: das aus dem Spiel mit Zusätzen
def gesicht(F, male=None, **anders):
    import echtkopf
    KO.GROB = True; auf_haut = echtkopf.tilda(F, **anders); KO.GROB = False
    def ort(x, z, ab=.001): return auf_haut(x, z, ab)
    def strich(punkte, breit, c, n=14, hoch=.0011, gew=K, mat=MATT, ab=.0006, spitz=4):
        p = catmull([(*q, 0) for q in punkte], max(2, n // (len(punkte) - 1))); m = len(p); p = [Vector(q) for q in p]; R = []
        for i in range(m):
            t = p[min(i + 1, m - 1)] - p[max(i - 1, 0)]; q = Vector((-t.y, t.x)).normalized() * breit * min(1, .2 + spitz * min(i, m - 1 - i) / (m - 1)); o = ort(p[i].x, p[i].y, ab)
            a, b = ort(p[i].x + q.x, p[i].y + q.y, ab), ort(p[i].x - q.x, p[i].y - q.y, ab); R.append([a, o - Y * hoch, b, o + Y * .004])
        F.ringe(R, c, mat, gew)
    def punkt(x, z, r, c): F.kugel(ort(x, z, -.0002), (r, .0009, r), c, 8, 4, MATT, K)
    if male: male(strich, punkt, ort)


@neu("Gesicht", "I")
def russ(F):
    """Verwischter Ruß: drei Finger breit über eine Wange, ein Wisch auf der Stirn und am Kinn."""
    def m(strich, punkt, ort):
        s = farbe("#2a2226")
        for i, (x, z, l, b, k) in enumerate(((.048, 1.541, .054, .0054, .86), (.052, 1.527, .052, .0060, .90), (.050, 1.513, .038, .0046, .82))):
            strich([(-x, z), (-x - l * .35, z + .004), (-x - l * .7, z + .010), (-x - l, z + .018)], b, misch(HAUT, s, k), 18); strich([(-x - .006, z + .001), (-x - l * .5, z + .007)], b * .45, misch(HAUT, s, .92), 8, .0017)
        strich([(.030, 1.690), (.050, 1.688), (.072, 1.680)], .0062, misch(HAUT, s, .55), 12); strich([(.016, 1.458), (.028, 1.462), (.040, 1.470)], .0040, misch(HAUT, s, .55), 10)
        for x, z in ((-.040, 1.521), (-.092, 1.523), (-.082, 1.508), (-.067, 1.504)): punkt(x, z, .0022, misch(HAUT, s, .7))
    gesicht(F, m)


@neu("Gesicht", "J")
def pflaster(F):
    def m(strich, punkt, ort):
        c, c2 = farbe("#c98a4e"), farbe("#f0d9b0"); dreh = .13; L, B = .042, .0112
        def P(u, v, ab=.0022):
            a = (2 * u - 1) * L; rund = 1 - .55 * max(0, abs(2 * u - 1) - .82) ** 2 / .0324 * .8; b = (2 * v - 1) * B * rund; return ort(a - b * dreh, 1.560 + b + a * dreh, ab)
        F.tuch(lambda u, v: P(u, v), lambda u, v: misch(c, HAUT2, .30 if v in (0, 1) or u in (0, 1) else 0), 24, 6, .003, MATT, lambda u, v: K)
        F.tuch(lambda u, v: P(.33 + .34 * u, .10 + .80 * v, .0040), lambda u, v: misch(c2, HAUT2, .18 if v in (0, 1) else 0), 10, 5, .002, MATT, lambda u, v: K)
        for q in (1, -1):
            for i in range(3):
                for j in (-1, 0, 1): F.kugel(P(.5 + q * (.25 + .07 * i), .5 + j * .26, .0038), (.0011, .0008, .0011), misch(c, HAUT2, .75), 6, 3, MATT, K)
    gesicht(F, m)


@neu("Gesicht", "K")
def sommersprossen(F):
    def m(strich, punkt, ort):
        r = random.Random(17); da = []
        while len(da) < 62:
            x, z = r.gauss(0, .046), r.gauss(1.533, .0125);
            if abs(x) > .098 or not 1.500 < z < 1.566 or (abs(x) > .026 and z > 1.548) or any((x - a) ** 2 + (z - b) ** 2 < .0052 ** 2 for a, b in da): continue
            if abs(x) < .020 and z < 1.536: continue
            da.append((x, z)); punkt(x, z, r.uniform(.0014, .0030), misch(HAUT2, farbe("#96401e"), r.uniform(.45, .85)))
        for x, z in ((-.030, 1.700), (.018, 1.694), (.044, 1.688), (-.056, 1.684), (.004, 1.706)): punkt(x, z, .0019, misch(HAUT2, farbe("#96401e"), .5))
    gesicht(F, m, sprossen=0)


@neu("Gesicht", "L")
def bernstein(F): gesicht(F, None, iris="#ffa51a", auf=.32, irisgross=1.06)


@neu("Gesicht", "M")
def brauennarbe(F):
    """Die Narbe teilt die rechte Braue und läuft bis auf den Wangenknochen aus."""
    def m(strich, punkt, ort):
        hell, rot = misch(HAUT, (1, .84, .78), .5), misch(HAUT2, farbe("#b03a28"), .65); g = {"braue.R": 1}
        o = [(-.054, 1.644), (-.058, 1.626), (-.061, 1.606)]; strich(o, .0068, misch(HAUT, HAUT2, .10), 12, .0014, g, ab=.0098, spitz=9); strich(o, .0030, rot, 12, .0014, g, ab=.0110, spitz=9)
        strich([(-.046, 1.672), (-.050, 1.658), (-.054, 1.641)], .0042, rot, 10); strich([(-.046, 1.672), (-.050, 1.658), (-.054, 1.643)], .0014, hell, 10, .0020)
        strich([(-.069, 1.545), (-.071, 1.535), (-.070, 1.516)], .0044, rot, 10); strich([(-.069, 1.545), (-.071, 1.535), (-.070, 1.522)], .0014, hell, 10, .0020)
    gesicht(F, m)


# ---------------------------------------------------------------- Haare
def sparsam(f):
    def bau(F): KO.GROB = True; f(F); KO.GROB = False
    return bau


def zug(H, a, ziel, breit, lage=0.0, hub=.018, streu=0.0, n=9, mitte=None, von=.12, bis=.55):
    """Eine Strähne liegt am Schädel an und läuft von Richtung `a` nach `ziel`, auf Wunsch über `mitte`."""
    a, ziel = Vector(a).normalized(), Vector(ziel).normalized(); p = []
    for j in range(n):
        t = j / (n - 1); u = KO.slerp(a, ziel, t * .998 + .001).normalized()
        if mitte: m = Vector(mitte).normalized(); u = KO.slerp(KO.slerp(a, m, t * .998 + .001).normalized(), KO.slerp(m, ziel, t * .998 + .001).normalized(), t * .998 + .001).normalized()
        s = KO.schaedel(u); p.append(KO.KOPF + s + s.normalized() * (-.001 + lage + hub * math.sin(math.pi * min(.80, .05 + t * .85))))
    prof = [min(1, .55 + 1.6 * j / (n - 1)) * (1 - .45 * glatt(.6, 1, j / (n - 1))) for j in range(n)]
    H.F.schlauch(p, [(breit * k, .0072 * k) for k in prof], [KO.haarton(von + (bis - von) * j / (n - 1), streu) for j in range(n)], 6, MATT, K, quer=tuple((p[-1] - p[0]).cross(p[n // 2] - KO.KOPF).normalized()), eck=1.5)


def flechtzopf(F, leit, m, g, gew, saat=6, seil=None, faden=5, schmal=.32):
    """Drei Stränge aus feinen flachen Strähnen legen sich als Acht umeinander, wahlweise läuft ein Seil mit."""
    n = m * 6; Q = catmull([tuple(q) for q in leit], max(2, math.ceil(n / (len(leit) - 1)))); p = [Vector(Q[round(i * (len(Q) - 1) / n)]) for i in range(n + 1)]; r = random.Random(saat)
    for k in range(3):
        ist = seil and k == 0
        for f in range(2 if ist else faden):
            q, dick, farb, w = [], [], [], []; h = r.uniform(-.10, .12); fx, fy = (math.cos(f * 2 * math.pi / max(1, faden - 1)), math.sin(f * 2 * math.pi / max(1, faden - 1))) if f else (0, 0)
            for i in range(n + 1):
                o = p[i]; t = (p[min(i + 1, n)] - p[max(i - 1, 0)]).normalized(); aus = Vector((o.x, o.y - .02 if o.z > 1.4 else -abs(o.y), 0)).normalized(); e = t.cross(aus).normalized(); aus = e.cross(t); a = 2 * math.pi * (i / 12 + k / 3); s = g * (1 - schmal * i / n) * min(1, .6 + i / 8)
                if ist: ph = i * 1.25 + f * math.pi; fx, fy = math.cos(ph) * .55, math.sin(ph) * .55
                q.append(o + e * (math.sin(a) * .62 + fx * .27) * s + aus * (math.sin(2 * a) * .36 + fy * .25) * s); w.append(gew(o))
                dick.append((s * .20, s * .20) if ist else (s * .30, s * .17)); farb.append(misch(SEIL, LEDER, .12 + .35 * (i % 2)) if ist else KO.haarton(.28 + .5 * i / n + .10 * math.sin(2 * a), h))
            F.schlauch(q, dick, farb, 6 if ist else 5, MATT, w, eck=2 if ist else 1.6)
    return p


def quaste(F, o, d, l, b, gew, saat=3, n=9):
    r = random.Random(saat); d = Vector(d).normalized(); q = d.cross(Y).normalized(); e = d.cross(q)
    for i in range(n):
        w = i * 2.4; s = (q * math.cos(w) + e * math.sin(w)) * b * math.sqrt((i + .5) / n); L = l * r.uniform(.8, 1.1)
        F.schlauch([o + s * .4, o + d * L * .35 + s * 1.15, o + d * L * .72 + s * 1.0, o + d * L + s * .35], [(b * .30, b * .20), (b * .42, b * .26), (b * .30, b * .2), (.001, .001)], [KO.haarton(t, r.uniform(-.08, .08)) for t in (.55, .7, .85, 1)], 5, MATT, gew, quer=tuple(q), eck=1.6)


def schleife(F, o, d, r, gew, c=ROT, c2=ROT2, bogen=1.0):
    """Stoffband um einen Zopf, vorn zur Schleife gebunden."""
    d = Vector(d).normalized(); F.schlauch([o - d * r * .55, o - d * r * .35, o + d * r * .35, o + d * r * .55], [r * .92, r * 1.06, r * 1.06, r * .92], [c2, c, c, c2], 14, MATT, gew)


@neu("Haare", "I")
@sparsam
def zwei_zoepfe(F):
    """Mittelscheitel, beide Seiten laufen hinter die Ohren in zwei kurze Zöpfe, die vorn über die Schultern fallen."""
    H = KO.Frisur(F, 19); H.haube((0, .15, 1.0), KO.rand_glatt(), 56, 6, .021); v0 = len(F.p); ziel = Vector((.128, .066, -.040))
    for lage, m in ((.001, 20), (.0055, 13)):
        for i in range(m):       # vom Scheitel zur Seite, von der Stirn bis zum Nacken
            t = (i + .5) / m; w = math.radians(-34 + 186 * t); a = Vector((.006 + .004 * (lage > .002), math.sin(w) if abs(math.sin(w)) > .01 else .01, math.cos(w))); z = ziel + Vector((0, .010 * (t - .5), .016 * (.5 - t)))
            zug(H, a, z, .0165, lage + .001 * (i % 2), .020, H.r.uniform(-.10, .11), 9, (1, .15 - .9 * (1 - t) ** 2 * .8, .45 - .5 * t), .30, .66)
    # Weiche Strähnen rahmen das Gesicht
    H.faecher([(-.003, -.134, 1.734), (.022, -.170, 1.752), (.082, -.176, 1.694), (.112, -.126, 1.612)], [(.006, -.096, 1.760), (.060, -.148, 1.806), (.148, -.138, 1.728), (.158, -.086, 1.585)], 8, .0130, von=.30, bis=.92)
    g = lambda o: haengt(o, "flechte.L", glatt(1.57, 1.50, o.z)); p = flechtzopf(F, FL[:1] + [FL[0].lerp(FL[1], .5)] + FL[1:4] + [FL[4] + Vector((0, 0, .035))], 8, .0285, g)
    e = p[-1]; d = (p[-1] - p[-4]).normalized(); w = g(e); schleife(F, e - d * .004, d, .0165, w); quaste(F, e + d * .004, d, .070, .0165, w)
    for q in (1, -1):            # kleine Schleife
        b = e - Y * .016; F.schlauch([b, b + Vector((q * .014, -.004, .010)), b + Vector((q * .030, -.003, .009)), b + Vector((q * .027, -.001, -.006)), b + Vector((q * .010, -.003, -.004)), b], (.0062, .0022), ROT, 6, MATT, w, quer=(0, .3, 1)); F.schlauch([b, b + Vector((q * .010, -.004, -.018)), b + Vector((q * .014, 0, -.040))], (.0055, .0020), ROT2, 6, MATT, w, quer=(1, 0, 0))
    F.kugel(e - Y * .018, .0065, ROT, 8, 5, MATT, w); s = schleife(F, p[2], (p[4] - p[0]).normalized(), .0180, g(p[2]), ROT2, ROT2)
    F.spiegeln(v0, len(F.p))


@neu("Haare", "J")
@sparsam
def dutt(F):
    """Lockerer Dutt am Oberkopf, ein Zimmermannsbleistift hält ihn."""
    H = KO.Frisur(F, 23); zi = Vector((0, .60, .80)).normalized(); H.haube(zi, KO.rand_glatt(), 56, 7, .024); KO.pony_b(H)
    for s in (1, -1):
        H.faecher([(.120 * s, -.085, 1.650), (.164 * s, -.112, 1.625), (.160 * s, -.092, 1.545), (.150 * s, -.108, 1.470)], [(.132 * s, -.060, 1.620), (.176 * s, -.070, 1.590), (.166 * s, -.050, 1.520), (.162 * s, -.076, 1.440)], 3, .0095, .007, .008, von=.3, bis=1.0, welle=.006, kette="locke" if s > 0 else None)
        KO.deckhaar(H, s, -.045)
    o = KO.KOPF + zi * .222; n = zi; u = X; v = n.cross(u); r = random.Random(4)
    F.kugel(o - n * .012, (.050, .046, .046), KO.haarton(.22), 14, 9, MATT, K)
    for i in range(22):          # Strähnen wickeln sich um den Knoten, jede in anderer Höhe
        w0 = i * 2.4; h = -.030 + .064 * (i / 21); rad = .060 * math.sqrt(max(.12, 1 - (h / .050) ** 2)); st = r.uniform(-.12, .12); weg = r.uniform(1.5, 2.4); kipp = r.uniform(-.35, .35)
        F.schlauch([o + (u * math.cos(w0 + a) + v * math.sin(w0 + a)) * (rad + .004 * math.sin(a * 2 + i)) + n * (h + .014 * math.sin(a + i) * (1 + kipp)) for a in (weg * k / 8 for k in range(9))], [(.0125 * k, .0090 * k) for k in (.4, .8, 1, 1, 1, 1, .9, .7, .3)], [KO.haarton(.30 + .06 * k, st) for k in range(9)], 5, MATT, K, quer=tuple(n), eck=1.6)
    for i in range(5):           # lose Enden
        w = .6 + i * 1.3; a = o + (u * math.cos(w) + v * math.sin(w)) * .052 + n * .010; d = (u * math.cos(w + .7) + v * math.sin(w + .7) + n * r.uniform(.3, .9)).normalized(); H.straehne([a, a + d * .026, a + d * .046 + n * .004, a + d * .062 - Z * .010], .0085, .005, 5, K, .5, 1.0, .05, .5)
    # Bleistift: flach und sechseckig, quer durch den Knoten
    d = Vector((.90, -.10, .42)).normalized(); P = lambda t: o + n * .006 + d * t; rot, gelb = farbe("#d8231f"), farbe("#f2b21c")
    F.schlauch([P(-.120), P(-.100)], .0088, farbe("#e58a7a"), 8, MATT, K); F.schlauch([P(-.101), P(-.088)], .0098, STAHL, 8, GLANZ, K)
    F.schlauch([P(-.089), P(.095)], (.0105, .0085), gelb, 6, GLANZ, K); F.schlauch([P(.094), P(.118)], [(.0104, .0084), (.0035, .003)], HOLZ, 6, MATT, K); F.schlauch([P(.116), P(.130)], [.0040, .0006], DUNKEL, 6, GLANZ, K); F.schlauch([P(-.082), P(-.074)], (.0112, .0092), rot, 6, GLANZ, K)


@neu("Haare", "K")
@sparsam
def pferdeschwanz(F):
    """Hoch am Oberkopf gebunden, breites rotes Band mit langen Enden, der Schweif fällt in weitem Bogen."""
    H = KO.Frisur(F, 29); zi = Vector((0, .40, .92)).normalized(); H.haube(zi, KO.rand_glatt(), 56, 7, .024); KO.pony_b(H)
    for s in (1, -1): KO.deckhaar(H, s, -.045)
    o = KO.KOPF + zi * .200; g = lambda q: haengt(q, "hoch", glatt(0, .06, (Vector(q) - o).length)); r = random.Random(9)
    F.schlauch([o - zi * .026, o - zi * .012, o + zi * .018, o + zi * .026], [.032, .041, .038, .031], [ROT2, ROT, ROT, ROT2], 16, MATT, K); F.schlauch([o - zi * .02, o + zi * .055], [.026, .032], KO.haarton(.2), 10, MATT, K)
    leit = [o + zi * .010] + HP[1:]
    for i in range(34):
        w = i * 2.39996; q = math.sqrt((i + .5) / 34); L = r.uniform(.82, 1.06) - .08 * q; Q = []
        for j in range(11):
            t = j / 10 * L * 5; k = min(int(t), 4); c = Vector(catmull([tuple(x) for x in leit], 4)[min(20, round(t * 4))]) if t < 5 else leit[5] - Z * .03; b = .030 + .034 * math.sin(math.pi * min(1, .10 + t / 5 * .80)); d = (leit[k + 1] - leit[k]).normalized(); e = X; f = d.cross(e).normalized(); Q.append(c + (e * math.cos(w) + f * math.sin(w)) * q * b * (1 if t < 4 else 1 - .6 * (t - 4)) + e * .010 * math.sin(t * 1.6 + i))
        F.schlauch(Q, [(.0195 * x, .0100 * x) for x in (.55, .8, 1, 1.05, 1.05, 1.05, 1, .9, .72, .45, .05)], [KO.haarton(.20 + .075 * j, r.uniform(-.02, .02) + .09 * math.sin(i * 1.9)) for j in range(11)], 5, MATT, [g(x) for x in Q], quer=(math.sin(w) * .5 + .8, 0, -math.cos(w) * .5), eck=1.6)
    # Schleife hinten, zwei wehende Enden
    b = o + Y * .040 + zi * .004
    for s in (1, -1):
        F.schlauch([b, b + Vector((s * .030, .018, .022)), b + Vector((s * .068, .020, .026)), b + Vector((s * .074, .018, -.002)), b + Vector((s * .036, .018, -.012)), b], [(.012, .004), (.018, .004), (.021, .004), (.020, .004), (.016, .004), (.010, .004)], [ROT2, ROT, ROT, ROT2, ROT2, ROT2], 8, MATT, K, quer=(0, .5, 1))
        E = [b, b + Vector((s * .024, .050, -.020)), b + Vector((s * .048, .085, -.080)), b + Vector((s * .052, .092, -.165)), b + Vector((s * .060, .100, -.240))]; F.schlauch(bez(E, 9), [(.013 + .0012 * i, .0034) for i in range(9)], [misch(ROT2, ROT, i / 8) for i in range(9)], 8, MATT, [haengt(q, "hoch", .5 * glatt(0, .15, (q - b).length)) for q in bez(E, 9)], quer=(1, 0, .2), eck=2.6)
    F.kugel(b + Y * .010, (.015, .012, .014), ROT, 10, 6, MATT, K)


@neu("Haare", "L")
@sparsam
def seitenzopf(F):
    """Alles Haar fließt hinter das linke Ohr. Dort beginnt der dicke Zopf, in den ein Seil eingeflochten ist."""
    v0 = len(F.p); H = KO.Frisur(F, 37); ziel = Vector((.120, .085, -.025)).normalized(); H.haube(ziel, KO.rand_glatt(1.724), 56, 7, .016); rand = [(Vector(p) - KO.KOPF).normalized() for p in KO.rand_glatt(1.724)]; r = random.Random(5)
    for lage, m, off in ((.002, 44, 0), (.0075, 30, .5)):
        for i in range(m):
            x = (i + off) / m * len(rand); a = rand[int(x) % len(rand)].lerp(rand[(int(x) + 1) % len(rand)], x % 1).normalized(); a = KO.slerp(a, Vector((0, .3, 1)).normalized(), .02 + lage * 12 * r.uniform(.4, 1.5)).normalized(); rechts = glatt(.25, -.35, a.x); vorn_ = glatt(.35, -.55, a.y)
            zug(H, a, ziel, .0185, lage, .022, r.uniform(-.12, .12), 10, a * .55 + Vector((0, .75, .30 + .55 * vorn_)) * (.25 + .75 * max(vorn_, rechts * .75)), .12, .55)
    KO.pony_b(H); H.faecher([(.112, -.092, 1.690), (.176, -.050, 1.650), (.182, .030, 1.590), (.126, .086, 1.572)], [(.122, -.084, 1.630), (.172, -.050, 1.590), (.176, .030, 1.535), (.124, .086, 1.545)], 7, .0165, .008, .003, von=.18, bis=.55)
    for p in F.p[v0:]:          # das Haar liegt hinter dem Ohr, davor verschwindet es unter der Haut
        q = ((p.y + .004) / .056) ** 2 + ((p.z - 1.556) / .072) ** 2
        if abs(p.x) > .08 and q < 1: p.x -= math.copysign(.045 * (1 - q) ** .5, p.x)
    leit = [KO.KOPF + ziel * .150] + [SZ[0].lerp(SZ[1], .55)] + SZ[1:5] + [SZ[5] + Vector((0, 0, .03))]; g = lambda o: haengt(o, "seite", glatt(1.58, 1.50, o.z)); p = flechtzopf(F, leit, 11, .0430, g, 8, True, 6, .30); e, d = p[-1], (p[-1] - p[-4]).normalized(); w = g(e)
    # Unten hält das Seil selbst den Zopf zusammen
    q = d.cross(Y).normalized(); f = d.cross(q); F.schlauch([e + d * (-.022 + .0085 * a / (2 * math.pi)) + (q * math.cos(a) + f * math.sin(a)) * .0265 for a in (2 * math.pi * 4 * i / 48 for i in range(49))], .0058, [misch(SEIL, LEDER, .12 + .4 * (i % 2)) for i in range(49)], 6, MATT, w)
    quaste(F, e + d * .008, d, .090, .0265, w, 5, 12)
    for s in (1, -1): b = e - Y * .026; F.schlauch([b, b + Vector((s * .014, -.006, -.026)), b + Vector((s * .020, -.002, -.062))], [.0055, .0050, .0060], [misch(SEIL, LEDER, .15), misch(SEIL, LEDER, .4), SEIL], 6, MATT, w)
    H.faecher([(-.120, -.086, 1.655), (-.160, -.104, 1.620), (-.150, -.092, 1.540), (-.138, -.100, 1.470)], [(-.130, -.070, 1.645), (-.168, -.084, 1.600), (-.160, -.070, 1.520), (-.146, -.082, 1.450)], 3, .0085, .006, .004, von=.3, bis=.92)


# ---------------------------------------------------------------- Kopfschmuck
@neu("Kopfschmuck", "I")
def zylinder(F):
    """Hut der Schornsteinfeger, schief aufgesetzt, rotes Band mit Messingschnalle und Schwalbenfeder."""
    s1, s2 = farbe("#23212b"), farbe("#35323e"); M = Matrix.Rotation(math.radians(-9), 3, "Y") @ Matrix.Rotation(math.radians(7), 3, "X"); o = KOPF + Vector((.004, -.002, .142)); n = 40
    def ring(r, z, seite=0.0, e=1.0): r *= 1.10; return [o + M @ Vector((math.cos(w) * r, math.sin(w) * r * 1.05, z + seite * abs(math.cos(w)) ** 2.2 - seite * .35 * abs(math.sin(w)) ** 2)) for w in (2 * math.pi * i / n for i in range(n))]
    P = [(.168, -.012, 0), (.215, -.012, .010), (.262, -.004, .034), (.270, .004, .040), (.262, .008, .038), (.215, .000, .012), (.178, .004, 0), (.170, .020, 0), (.166, .080, 0), (.170, .150, 0), (.182, .205, 0), (.184, .214, 0), (.174, .219, 0), (.120, .214, 0), (.004, .212, 0)]
    F.ringe([ring(*q) for q in P], [misch(s1, s2, k) for k in (.0, .0, .1, .9, .5, .2, .0, .1, .25, .4, .6, 1.0, -.7, -.7, -.7)], MATT, K)
    F.ringe([ring(.174, .008), ring(.1745, .012), ring(.1705, .046), ring(.166, .050)], [ROT2, ROT, ROT, ROT2], MATT, K, deckel=(False, False))
    def an(w, z, r): a = math.radians(w); r *= 1.10; return o + M @ Vector((math.cos(a) * r, math.sin(a) * r * 1.05, z)), M @ Vector((math.cos(a), math.sin(a), 0)), M @ Vector((-math.sin(a), math.cos(a), 0))
    p, aus, q = an(-52, .029, .178); h = aus.cross(q); h = h if h.z > 0 else -h; R = [(-.022, -.018), (.022, -.018), (.022, .018), (-.022, .018), (-.022, -.018)]; F.schlauch([p + q * a + h * b for a, b in R], (.0050, .0040), MESSING, 6, GLANZ, K); F.schlauch([p - q * .022, p + q * .012 + aus * .004], .0030, MESSING, 6, GLANZ, K)
    # Feder: blauschwarz mit hellem Fleck, nach hinten gebogen
    p, aus, q = an(-8, .030, .178); B = bez([p, p + Z * .10 + aus * .020 + Y * .015, p + Z * .19 + aus * .030 + Y * .080, p + Z * .215 + aus * .036 + Y * .165], 15); blau, hell = farbe("#2f4f86"), farbe("#eef2f6")
    F.schlauch(B, [.0036 * (1 - i / 16) for i in range(15)], hell, 6, MATT, K)
    for s in (1, -1):
        R, C = [], []
        for i, b in enumerate(B):
            t = (B[min(i + 1, 14)] - B[max(i - 1, 0)]).normalized(); e = t.cross(aus).normalized() * s; l = .030 * math.sin(math.pi * min(1, .06 + i / 14 * .97)) ** .6 * (1 + .12 * math.sin(i * 2.6)) * (0.1 if i < 2 else 1) + .0006; R.append([b + aus * .0012, b + e * l * .5 + t * l * .35 + aus * .0035, b + e * l + t * l * .8, b + e * l * .5 + t * l * .35 - aus * .0015]); C += [blau, misch(blau, hell, .75 if 7 < i < 11 else .15), misch(blau, hell, .85 if 7 < i < 11 else .30), blau]
        F.ringe(R, C, MATT, K)


@neu("Kopfschmuck", "J")
def lederhelm(F):
    """Weicher Lederhelm mit Nähten, gefütterten Ohrenklappen und offenen Riemen."""
    c1, c2 = farbe("#7a3f1e"), farbe("#43200f"); d_ = lambda w, m: (w - m + math.pi) % (2 * math.pi) - math.pi
    ohr = lambda w: max(math.exp(-(abs(d_(w, m)) / .40) ** 2.6) for m in (.02, math.pi - .02)); rand = lambda w: math.radians(80 - 36 * glatt(-.15, -.95, math.sin(w)) + 14 * glatt(.2, 1, math.sin(w)) + 34 * ohr(w))
    def P(u, v, ab=0.0): w = 2 * math.pi * u; a = .02 + (rand(w) - .02) * v; r = haarhoehe(w, a) * (.975 + .030 * glatt(.8, .2, a)); d = RICHT(w, a); p = KM + d * (r + ab); p.x *= 1 - .02 * glatt(1.7, 2.0, a); return p
    naehte = (0, .25, .5, .75); nah = lambda u: min(abs((u - s + .5) % 1 - .5) for s in naehte)
    F.tuch(P, lambda u, v: misch(misch(c1, c2, .15 + .30 * v + .15 * math.sin(u * 31 + v * 5)), c2, .8 if nah(u) < .008 else 0), 80, 22, .012, MATT, lambda u, v: K)
    for s in naehte: F.schlauch([P(s, .04 + .92 * i / 20, .007) for i in range(21)], (.0085, .0040), c1, 6, MATT, K, quer=(1, 0, 0) if s in (.25, .75) else (0, 1, 0)); [F.schlauch([P(s + o, (i + .15) / 24, .009), P(s + o, (i + .75) / 24, .009)], .0016, SCHNUR, 4, MATT, K) for i in range(3, 23) for o in (.007, -.007)]
    # Fellrand: viele kurze Büschel
    r = random.Random(3); F.schlauch([P(i / 72, .985, .002) for i in range(73)], (.014, .010), FELL2, 6, MATT, K)
    for i in range(110):
        u = (i + r.uniform(-.3, .3)) / 110; v = r.uniform(.95, 1.0); a, n = P(u, v, .006), (P(u, v, .03) - P(u, v)).normalized(); d = (P(u, 1) - P(u, .93)).normalized() + n * r.uniform(.5, 1.1) + Vector((r.uniform(-.3, .3), r.uniform(-.3, .3), 0)); d.normalize(); l = r.uniform(.018, .027)
        F.schlauch([a, a + d * l * .5, a + d * l], [(.0088, .0060), (.0080, .0055), (.001, .001)], [FELL2, misch(FELL2, FELL, .6), FELL], 5, MATT, K)
    # Riemen mit Schnalle, offen
    for s, l in ((1, .085), (-1, .070)):
        a = P(0 if s > 0 else .5, .97, .006); F.schlauch(bez([a + Z * .02, a - Z * .02 + X * s * .006, a - Z * (l * .7) - Y * .006, a - Z * l - Y * .014], 8), (.0085, .0035), c2, 6, MATT, K, quer=(0, 1, 0), eck=3)
        if s > 0: m = a - Z * l - Y * .013; F.schlauch([m + Vector((.002, y, z)) for y, z in ((-.013, -.010), (.013, -.010), (.013, .010), (-.013, .010), (-.013, -.010))], .0030, MESSING, 6, GLANZ, K)
        p = P(.0 if s > 0 else .5, .80, .008); F.kugel(p, (.006, .012, .012), MESSING, 10, 6, GLANZ, K)


# ---------------------------------------------------------------- Oberteile
WF = [(.925, .142, .110, .004, 13), (.945, .138, .106, .004, 8), (1.02, .125, .095, .004, 6), (1.10, .136, .104, 0, 7), (1.18, .154, .119, -.006, 13), (1.25, .162, .119, 0, 24), (1.305, .145, .103, .006, 37), (1.338, .112, .086, .010, 52)]


@neu("Oberteil", "I")
def lederweste(F):
    """Schwere Lederweste, ringsum Taschen mit Werkzeug, darunter ein gestreiftes Hemd."""
    c1, c2, st = farbe("#8c4a22"), farbe("#54290f"), farbe("#2f7f86"); rumpf(F, HEMDFORM, lambda w, z, t: misch(HEMD, HEMD2, .2), RG)
    offen(F, WF, lambda w, z, t: misch(c1, c2, .12 + .22 * math.sin(w * 7 + z * 23) ** 2 + (.5 if z < .945 else 0)), c2, RG, dick=.016)
    for s in (1, -1):
        m = lambda w: -90 + s * w
        tasche_auf(F, WF, m(36), 1.000, .062, .072, .030, misch(c1, c2, .25), c2, RG); tasche_auf(F, WF, m(88), 1.010, .064, .080, .034, misch(c1, c2, .15), c2, RG)
        p, n, q = tasche_auf(F, WF, m(46), 1.165, .052, .060, .022, misch(c1, c2, .25), c2, RG, False)
        for i, (l, c, r) in enumerate(((.052, GELB, .0052), (.040, STAHL, .0045), (.060, ROT, .0050)) if s > 0 else ((.046, HOLZ, .0060), (.060, STAHL, .0040))): a = p + q * (-.015 + .015 * i) + n * .002 + Z * .018; stab(F, a, a + Z * l * .9 + q * .003 * (i - 1), r, c, BR); F.kugel(a + Z * l * .9 + q * .003 * (i - 1), r * 1.05, misch(c, DUNKEL, .4), 8, 5, GLANZ, BR)
        naht(F, WF, m(12), m(30), 1.10, 1.275, .0020, misch(c1, SCHNUR, .5), RG, 14, .003)
    for z in (.985, 1.055, 1.125):   # Riemen mit Schnallen statt Knöpfen
        naht(F, WF, -103, -77, z, z, .0105, c2, RG, 9, .006, flach=.35); p, n = auf(WF, -88, z, .013); q = Z.cross(n); F.schlauch([p + q * a + Z * b for a, b in ((-.011, -.013), (.011, -.013), (.011, .013), (-.011, .013), (-.011, -.013))], .0032, MESSING, 6, GLANZ, RG(z))
    v0 = len(F.p); aermel_kurz(F, lambda w, t: misch(HEMD2, st, .95 if math.sin(w * 7) > .2 else 0)); F.spiegeln(v0, len(F.p))


def aermel_kurz(F, col, stulpe=None):
    """Hemdärmel, dick über den Ellbogen hochgekrempelt."""
    fal = lambda w, t: .040 * math.sin(w * 5 + 1) * glatt(.1, .4, t)
    rohr(F, [A + Vector((-.070, 0, .020)), A + Vector((-.020, 0, .008)), A + R1 * .25, A + R1 * .55, A + R1 * .82], [.030, .067, .080, .074, .066], col, SCHULTER + [O, O, O], fal, 5, 28)
    c = stulpe or HEMD2
    for t, r, d in ((.80, .069, .0115), (.88, .067, .0125)): F.schlauch([A + R1 * (t - .055), A + R1 * (t - .045), A + R1 * (t + .040), A + R1 * (t + .055)], [r, r + .009, r + .010, r - .010], [misch(c, DUNKEL, .12), c, c, misch(c, DUNKEL, .25)], 20, MATT, O)


@neu("Oberteil", "J")
def zunfthemd(F):
    """Kragenloses Hemd der Handwerker: Stehbund, Knopfleiste, feine Biesen, Ärmel hochgekrempelt, Hosenträger."""
    form = dicker(HEMDFORM, .010, .010); biese = lambda w, z: .020 * max(0, math.cos(((w - math.pi * 1.5 + math.pi) % (2 * math.pi) - math.pi) * 26)) ** 3 * glatt(.85, .60, abs((w - math.pi * 1.5 + math.pi) % (2 * math.pi) - math.pi)) * glatt(1.02, 1.08, z)
    rumpf(F, form, lambda w, z, t: misch(HEMD, HEMD2, .15 + 22 * (.012 - min(.012, biese(w, z))) * glatt(1.0, .6, abs((w - math.pi * 1.5 + math.pi) % (2 * math.pi) - math.pi)) + .5 * max(0, math.sin(w * 7 + z * 20)) * glatt(1.08, .94, z)), RG, lambda w, z: biese(w, z) + .022 * math.sin(w * 7 + z * 20) * glatt(1.10, .94, z), je=3, seg=96)
    naht(F, form, -90, -90, .945, 1.345, .0165, misch(HEMD, WEISS, .5), RG, hoch=.004, flach=.28)
    for z in (.980, 1.050, 1.120, 1.190, 1.260): knopf(F, form, -90, z, .0080, farbe("#8a5a34"), RG, hoch=.008)
    F.schlauch([(math.cos(a) * .073, .010 + math.sin(a) * .068, 1.382 + .004 * math.sin(a)) for a in (2 * math.pi * k / 24 for k in range(25))], (.017, .006), misch(HEMD, HEMD2, .35), 8, MATT, BR, quer=(0, 0, 1), eck=3)
    for s in (1, -1):            # Hosenträger, hinten gekreuzt
        G = [auf(form, -90 + s * w, z, .006)[0] for w, z in ((34, .935), (33, 1.03), (32, 1.13), (31, 1.23), (33, 1.30))] + [Vector((s * .094, -.030, 1.362)), Vector((s * .096, .030, 1.368))] + [auf(form, 90 - s * w, z, .008 + .003 * (s > 0))[0] for w, z in ((40, 1.310), (24, 1.22), (0, 1.12), (-20, 1.02), (-32, .935))]
        Q = [Vector(q) for q in catmull([tuple(q) for q in G], 3)]; F.schlauch(Q, (.0125, .0038), [misch(ROT, ROT2, .5 * (i % 2)) for i in range(len(Q))], 8, MATT, [RG(q.z) for q in Q], quer=(1, 0, 0), eck=3)
        for w in (-90 + s * 34, 90 + s * 32): p, n = auf(form, w, .965, .011); M = Matrix((Z.cross(n).normalized(), n, Z)).transposed(); F.kasten(p, (.029, .008, .024), MESSING, .003, GLANZ, RG(.95), M)
    v0 = len(F.p); aermel_kurz(F, lambda w, t: misch(HEMD, HEMD2, .12 + .5 * max(0, -math.sin(w * 5 + 1)) * glatt(.1, .4, t))); F.spiegeln(v0, len(F.p))


def hammerknopf(F, p, n, r, gew):
    """Perlmuttknopf mit zwei gekreuzten Hämmern."""
    n = n.normalized(); q = Z.cross(n).normalized(); h = n.cross(q); K_ = lambda f, t: [p + n * t + (q * math.cos(a) + h * math.sin(a)) * r * f for a in (2 * math.pi * i / 18 for i in range(18))]
    F.ringe([K_(.92, -.002), K_(1, .002), K_(1, .005), K_(.86, .0065), K_(.80, .0045), K_(.05, .0045)], [MESSING, MESSING, farbe("#ffdf8a"), MESSING, farbe("#f6eee0"), farbe("#f6eee0")], GLANZ, gew)
    for s in (1, -1): d, e = (q * s + h * 1.1).normalized(), (h * s * -1 + q * 1.1).normalized(); o = p + n * .0058; F.schlauch([o - d * r * .60, o + d * r * .48], r * .085, DUNKEL, 5, MATT, gew); F.schlauch([o + d * r * .46 - e * r * .30, o + d * r * .46 + e * r * .30], [(r * .15, r * .10), (r * .07, r * .08)], DUNKEL, 5, MATT, gew)


@neu("Oberteil", "K")
def zunftjacke(F):
    """Schwarze Jacke der Zunft, zweireihig, breite Aufschläge, petrolfarbenes Futter."""
    J1, J2, FU = farbe("#34323f"), farbe("#1e1d26"), farbe("#1c7a7e"); form = [(z, rx + .012, ry + .012, cy, o) for z, rx, ry, cy, o in WF]; form[0] = (.918, .164, .132, .004, 15); form[1] = (.945, .158, .126, .004, 6)
    form = [(z, rx, ry, cy, o if z > 1.15 else 2) for z, rx, ry, cy, o in form]
    rumpf(F, HEMDFORM, lambda w, z, t: misch(HEMD, HEMD2, .15), RG); rippe = lambda w: .5 + .5 * math.cos(w * 40)
    offen(F, form, lambda w, z, t: misch(J1, J2, .15 + .55 * rippe(w)), FU, RG, dick=.013, n=84)
    saum(F, [q[:4] for q in form], .928, .006, J2, RG, .002); naht(F, form, -76, -76, .925, 1.17, .0045, J2, RG, 12, .003)
    for s in (1, -1):
        L = [auf(form, -90 + s * o, z, h)[0] for z, o, h in ((1.150, 4, .006), (1.19, 13, .009), (1.235, 21, .010), (1.285, 34, .010), (1.325, 50, .008), (1.345, 74, .006))]
        F.wurst(L, [(.004, .004), (.026, .006), (.036, .007), (.034, .008), (.026, .008), (.016, .008)], [misch(J1, WEISS, .012)] * 6, 10, 4, MATT, BR, quer=(s, -.2, -.25), eck=2.8)
        F.schlauch([Vector(p) + Vector((s * .022, -.008, -.008)) for p in L[1:4]], .0022, misch(FU, WEISS, .25), 5, MATT, BR)
        for z in (.985, 1.055, 1.125): p, n = auf(form, -90 + s * 24, z, .004); hammerknopf(F, p, n, .0170, RG(z))
        naht(F, form, -90 + s * 52, -90 + s * 82, 1.000, 1.008, .0135, J2, RG, 8, .003, flach=.35)
    p, n = auf(form, -90 + 46, 1.215, .010); q = Z.cross(n); F.schlauch([p - q * .020, p + q * .020], (.0055, .003), J2, 6, MATT, BR, quer=(0, 0, 1)); flach(F, [p + q * a + Z * b for a, b in ((-.016, .002), (-.008, .026), (0, .012), (.008, .028), (.017, .002))], n, .003, ROT, MATT, BR)
    v0 = len(F.p); w_ = lambda w, t: math.sin(t * 44 + math.cos(w) * 1.6)
    aermel(F, [.070, .077, .066, .063, .065, .068], lambda w, t: misch(J1, J2, .15 + .5 * rippe(w * .5) + .2 * max(0, -w_(w, t)) * glatt(.3, .5, t)), .58, lambda w, t: .040 * w_(w, t) * glatt(.25, .5, t) * glatt(1, .85, t), 5, 40)
    F.schlauch([B + R2 * .47, B + R2 * .475, B + R2 * .575, B + R2 * .59], [.066, .0725, .0735, .066], [J2, J1, J1, FU], 20, MATT, U)
    for t in (.50, .545): a = B + R2 * t; hammerknopf(F, a + Vector((.050, -.055, 0)), Vector((.67, -.74, .1)), .0095, U)
    F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Unterteile
def beinflaeche(punkte, falten=None):
    """Liefert P(Winkel, Höhe, Abstand) auf einem Hosenbein, 0 Grad vorn, 90 außen."""
    Q = sorted(catmull([tuple(q) for q in punkte], 6), key=lambda q: q[1])
    def P(w, z, ab=0.0): y, zz, b, t = min(Q, key=lambda q: abs(q[1] - z)); a = math.radians(w); return Vector((.078 + (.90 - z) * .033 + math.sin(a) * (b + ab), y - math.cos(a) * (t + ab), z))
    return P
BGZ = lambda z: BG[0] if z > .85 else BG[1] if z > .74 else BG[2] if z > .57 else BG[3] if z > .50 else BG[4] if z > .43 else BG[5]


@neu("Unterteil", "I")
def schlaghose(F):
    """Zunfthose aus schwarzem Cord: eng am Knie, weiter Schlag, Doppelklappe mit Perlmuttknöpfen, Zollstock am Bein."""
    c1, c2 = farbe("#3b3946"), farbe("#1c1b24"); hosenbund(F, c2, .002); guertel(F, LEDER2, farbe("#3d1c0c"), MESSING, .026); perl = farbe("#f4ead6"); T_ = [(z, rx + .003, ry + .003, .004) for z, rx, ry in ((.77, .118, .098), (.81, .140, .108), (.85, .152, .115), (.90, .145, .112))]
    for s in (1, -1):
        naht(F, T_, -90 + s * 26, -90 + s * 24, .795, .885, .0040, misch(c1, WEISS, .10), RG, 8, .004)
        for z in (.872, .848, .824): knopf(F, T_, -90 + s * 32, z, .0070, perl, RG, hoch=.003)
    seilrolle(F); v0 = len(F.p); pk = [(.004, .90, .080, .100), (.002, .80, .086, .104), (-.004, .64, .076, .086), (-.006, .53, .064, .071), (-.004, .45, .064, .071), (.004, .35, .086, .098), (.010, .24, .122, .142), (.012, .14, .158, .184), (.010, .090, .172, .200), (.010, .082, .160, .186)]
    bein(F, pk, lambda w, t: misch(c1, c2, .10 + .85 * (math.cos(w * 24) < 0)), lambda w, t: .050 * math.sin(w * 6 + 1) * glatt(.55, .95, t) + .008 * math.cos(w * 24), 4, 96)
    P = beinflaeche(pk); F.schlauch([P(35 + 360 * i / 40, .098, .006) for i in range(41)], (.0085, .004), c2, 6, MATT, BG[5], quer=(0, 0, 1))
    # Schmale Tasche außen am Oberschenkel, darin der gelbe Zollstock
    a = P(92, .655, .010); F.kasten(a, (.022, .046, .120), misch(c1, c2, .3), .006, MATT, BG[2]); F.kasten(a + Vector((.002, 0, .058)), (.026, .050, .012), LEDER, .004, MATT, BG[2])
    for i in range(3): F.kasten(a + Vector((-.002 + .001 * i, -.011 + .011 * i, .092 + .006 * i)), (.009, .0095, .070), misch(GELB, WEISS, .25 * (i % 2)), .002, GLANZ, BG[2]); [F.kasten(a + Vector((.004 + .001 * i, -.011 + .011 * i, .074 + .006 * i + .010 * j)), (.003, .006, .0016), DUNKEL, 0, MATT, BG[2]) for j in range(5)]
    F.spiegeln(v0, len(F.p))


@neu("Unterteil", "J")
def flickenhose(F):
    """Gerade Cordhose, umgeschlagen, mit bunten Flicken aus Stoffresten."""
    c1, c2 = farbe("#a8713c"), farbe("#6d431f"); hosenbund(F, misch(c1, c2, .4), .002); guertel(F); tasche(F, .128, -.074, .95, .078, .092); tasche(F, -.158, .035, -1.7, .072, .100); seilrolle(F)
    pk = [(.004, .90, .080, .100), (.002, .80, .089, .108), (-.004, .64, .084, .094), (-.006, .53, .076, .083), (-.004, .44, .076, .084), (.004, .33, .082, .092), (.008, .22, .084, .096), (.010, .150, .084, .096)]; P = beinflaeche(pk); tuerkis, gruen, creme, blau = farbe("#1f8a8a"), farbe("#6d8f3a"), farbe("#f0dfb8"), farbe("#35558e")
    def fleck(w, z, b, h, c, art, dreh=0.0):
        def Q(u, v, ab=.007): x, y = (u - .5) * b, (v - .5) * h; x, y = x * math.cos(dreh) - y * math.sin(dreh), x * math.sin(dreh) + y * math.cos(dreh); return P(w + math.degrees(x / .085), z + y, ab)
        m = {"karo": lambda u, v: misch(c, creme, .60 if (int(u * 5.99) + int(v * 5.99)) % 2 else 0), "streif": lambda u, v: misch(c, creme, .8 if int(u * 11.9) % 3 == 0 else 0), "punkt": lambda u, v: c}[art]
        F.tuch(Q, lambda u, v: misch(m(min(u, .999), min(v, .999)), DUNKEL, .15 if u in (0, 1) or v in (0, 1) else 0), 12, 12, .008, MATT, lambda u, v: BGZ(Q(u, v).z))
        if art == "punkt": [F.kugel(Q(.2 + .3 * i, .2 + .3 * j, .0115), (.0058, .0030, .0058), creme, 8, 4, MATT, BGZ(z)) for i in range(3) for j in range(3)]
        for i in range(24):      # große Stiche ringsum
            e, t = divmod(i, 6); t = (t + .5) / 6; u, v = ((t, 0), (1, t), (1 - t, 1), (0, 1 - t))[e]; F.schlauch([Q(u + (.5 - u) * .15, v + (.5 - v) * .15, .0125), Q(u - (.5 - u) * .14, v - (.5 - v) * .14, .006)], .0023, creme, 4, MATT, BGZ(z))
    liste = {1: ((8, .500, .096, .100, ROT, "karo", .06), (48, .700, .070, .076, tuerkis, "punkt", -.15), (-30, .290, .064, .062, gruen, "streif", .2), (170, .720, .070, .070, blau, "karo", .1)), -1: ((-12, .690, .078, .084, GELB, "streif", .12), (6, .455, .088, .080, blau, "punkt", -.08), (55, .300, .066, .070, ROT, "streif", -.2), (175, .560, .070, .080, gruen, "karo", 0))}
    for s in (1, -1):
        v0 = len(F.p); bein(F, pk, lambda w, t: misch(c1, c2, .05 + .75 * (math.cos(w * 20) < 0)), lambda w, t: .040 * math.sin(w * 3 + t * 13) * glatt(.05, .3, t) + .045 * math.sin(t * 60 + math.cos(w)) * glatt(.76, .92, t) + .008 * math.cos(w * 20), 4, 80)
        F.schlauch([(.103, .010, z) for z in (.122, .128, .178, .186)], [(.092, .080), (.108, .096), (.106, .094), (.094, .082)], [c2, misch(c1, creme, .14), misch(c1, creme, .14), c2], 24, MATT, BG[5], quer=(0, 1, 0))
        for q in liste[s]: fleck(*q)
        if s < 0:                # auf die andere Seite umklappen, weil die Flicken dort andere sind
            bis = len(F.p); F.spiegeln(v0, bis); n = bis - v0; F.f = [f for f in F.f if not v0 <= f[0] < bis]; F.f = [tuple(i - n if i >= bis else i for i in f) for f in F.f]
            for l in (F.p, F.c, F.m, F.w): del l[v0:bis]


# ---------------------------------------------------------------- Schuhe, nur links gebaut
@neu("Schuhe", "I")
def kletterschuh(F):
    """Schmale Kletterschuhe: rote Gummisohle zieht über Zehen und Ferse hoch, vorn bis zur Spitze geschnürt."""
    c1, c2, r1, r2 = farbe("#4d5563"), farbe("#2b303c"), farbe("#e6322c"), farbe("#9c1a1e")
    prof = [(.098, .016, .085), (.086, .042, .130), (.055, .052, .170), (.005, .053, .176), (-.045, .056, .142), (-.095, .061, .112), (-.145, .058, .090), (-.190, .040, .072), (-.216, .012, .058)]
    schuhleib(F, .105, prof, lambda y, s: misch(c1, c2, .5 * (1 - s)) if s > .30 else r1, S, [(.0, -.004, r2), (.005, .003, r2), (.016, .005, r1), (.036, .005, r1), (.050, .003, r1), (.056, -.003, r2)], je=4, seg=24)
    F.kugel((.105, -.176, .062), (.050, .046, .032), r1, 16, 8, GLANZ, S)
    for i in range(6): y = -.150 + .044 * i; [F.kasten((.105 + s * (.058 if y < 0 else .053), y, .027), (.016, .012, .030), r2, .003, MATT, S) for s in (1, -1)]
    rohr(F, [(.105, .008, .13), (.104, .006, .180), (.103, .008, .215)], [(.066, .055), (.066, .055), (.068, .059)], misch(c1, c2, .3), [SB, SB2, BG[5]], None, 3); ringnaht(F, (.103, .008, .214), (0, 0, 1), (.068, .059), .007, r1, BG[5], 20, hoch=.009)
    F.schlauch([(.105, -.128, .100), (.105, -.090, .120), (.105, -.056, .148), (.105, -.060, .205)], (.021, .005), misch(c2, DUNKEL, .3), 8, MATT, [S, S, SB, SB2], quer=(1, 0, 0), eck=3)
    schnuerung(F, .105, [(-.140, .098), (-.118, .108), (-.096, .120), (-.074, .134), (-.060, .152), (-.062, .178), (-.063, .204)], .024, farbe("#f4ead6"), SB, .0050)
    F.schlauch([(.103, .070, .205), (.103, .086, .222), (.103, .078, .240), (.103, .062, .226)], (.009, .003), r1, 6, MATT, BG[5], quer=(1, 0, 0))


@neu("Schuhe", "J")
def steigeisen(F):
    """Feste Bergstiefel, darunter ein Rahmen aus Stahl mit Zacken und zwei Riemen."""
    c1, c2, r = farbe("#8a5a30"), farbe("#4f3018"), farbe("#c62f2a"); prof = [(.100, .020, .10), (.088, .048, .13), (.060, .058, .17), (.010, .058, .188), (-.045, .060, .155), (-.095, .065, .128), (-.145, .064, .110), (-.185, .048, .090), (-.206, .015, .072)]
    schuhleib(F, .105, prof, lambda y, s: misch(c1, c2, .15 + .4 * (1 - s) + .25 * (y < -.12)), S, [(.026, -.004, DUNKEL), (.032, .006, DUNKEL), (.052, .007, DUNKEL), (.054, .003, farbe("#d8a864")), (.060, .002, farbe("#d8a864")), (.062, -.004, c2)], boden=.055)
    rohr(F, [(.105, .008, .13), (.103, .006, .19), (.101, .006, .25), (.100, .006, .275)], [(.070, .058), (.070, .058), (.072, .063), (.074, .066)], misch(c1, c2, .2), [SB, SB2, BG[5], BG[5]], None, 4); ringnaht(F, (.100, .006, .275), (0, 0, 1), (.075, .067), .011, misch(c2, WEISS, .1), BG[5], 20, hoch=.014)
    schnuerung(F, .105, [(-.082, .143), (-.066, .158), (-.064, .180), (-.065, .210), (-.067, .245)], .026, r, SB)
    st, hell = farbe("#93a5b6"), farbe("#dbe6ef"); um = [(-.066, .040), (-.072, -.070), (-.064, -.150), (-.036, -.206), (.036, -.206), (.064, -.150), (.072, -.070), (.066, .040), (.044, .098), (-.044, .098), (-.066, .040)]
    F.schlauch([(.105 + x, y, .030) for x, y in um], (.0095, .0050), st, 6, GLANZ, S, quer=(0, 0, 1), eck=3)
    for y in (-.140, -.060, .040): F.schlauch([(.036, y, .026), (.174, y, .026)], (.010, .005), st, 6, GLANZ, S, quer=(0, 1, 0), eck=3)
    for x, y in ((-.070, -.120), (.070, -.120), (-.074, -.055), (.074, -.055), (-.068, .040), (.068, .040), (-.046, .092), (.046, .092)): F.schlauch([(.105 + x, y, .034), (.105 + x * 1.03, y, .018), (.105 + x * 1.05, y, .001)], [(.0135, .005), (.0095, .004), (.0012, .001)], [st, st, hell], 6, GLANZ, S, quer=(0, 1, 0))
    for x in (-.030, .030): F.schlauch([(.105 + x, -.198, .032), (.105 + x * 1.1, -.232, .026), (.105 + x * 1.15, -.262, .006)], [(.0130, .006), (.0100, .005), (.0012, .001)], [st, st, hell], 6, GLANZ, S, quer=(1, 0, 0))
    # Riemen über Spann und Knöchel
    for P_, g in (([(-.070, -.095, .034), (-.066, -.098, .085), (-.040, -.100, .128), (0, -.100, .138), (.040, -.100, .128), (.066, -.098, .085), (.070, -.095, .034)], S), ([(-.068, .040, .034), (-.066, .028, .100), (-.062, -.020, .165), (0, -.062, .180), (.062, -.020, .165), (.066, .028, .100), (.068, .040, .034)], S)):
        Q = [Vector(q) for q in catmull([tuple(q) for q in P_], 4)]; F.schlauch([(.105 + q.x * 1.04, q.y, q.z + .004) for q in Q], (.0110, .0040), r, 6, MATT, g, quer=(0, 1, .4), eck=3); q = Q[17]; F.kasten((.105 + q.x * 1.10, q.y - .003, q.z + .006), (.022, .026, .010), MESSING, .003, GLANZ, g, Matrix.Rotation(.8, 3, "Y"))


# ---------------------------------------------------------------- Werkzeug, hängt am Knochen des Hammers
def achse(): ri = (WO - WU).normalized(); return ri, ri.cross(QY).normalized()
def maserung(F, a, b, r, seg=12, c=HOLZ, c2=None, n=12):
    c2 = c2 or farbe("#94602f"); F.schlauch([Vector(a).lerp(Vector(b), i / n) for i in range(n + 1)], [(r[0] + (r[1] - r[0]) * i / n, (r[0] + (r[1] - r[0]) * i / n) * .82) for i in range(n + 1)], [misch(c, c2, .5 + .5 * math.sin(j * 1.9 + math.sin(i * .8) * 1.4)) for i in range(n + 1) for j in range(seg)], seg, MATT, WG)


@neu("Waffe", "I")
def schieferhammer(F):
    """Schieferhammer in rheinischer Form: Bahn, lange gebogene Spitze, am Hals eine Schneide, Stiel aus Esche."""
    ri, q = achse(); o = WO; blank, dunkel = farbe("#c3d0dc"), farbe("#66788a"); maserung(F, WU - ri * .01, o - ri * .02, (.0205, .0165)); F.kugel(WU - ri * .012, (.024, .022, .022), farbe("#94602f"), 12, 7, MATT, WG)
    for t in (.06, .10, .36, .40): p = WU.lerp(WO, t); F.schlauch([p - ri * .005, p + ri * .005], .0225, farbe("#5b2c16"), 12, MATT, WG)
    # Eine Bahn: links der quadratische Kopf, rechts zieht sich der Stahl zur Spitze aus und biegt sich zum Stiel
    L = [o - q * .100, o - q * .094, o - q * .066, o - q * .058, o - q * .030, o, o + q * .045, o + q * .100 - ri * .006, o + q * .160 - ri * .020, o + q * .222 - ri * .046]; R_ = [(.030, .030), (.034, .034), (.034, .034), (.024, .024), (.026, .026), (.034, .028), (.027, .024), (.019, .018), (.011, .011), (.0012, .0012)]
    F.wurst(L, R_, [blank, blank, dunkel, dunkel, dunkel, dunkel, dunkel, misch(dunkel, blank, .4), blank, blank], 14, 3, GLANZ, WG, quer=tuple(ri), eck=3.2)
    # Schneide: dünnes geschliffenes Blatt unter der Spitze am Hals entlang
    um = [(.012, -.020), (.060, -.022), (.112, -.034), (.108, -.060), (.074, -.098), (.040, -.124), (.018, -.128), (.010, -.080)]; f = lambda k, d: [o + q * (.012 + (x - .012) * k) + ri * z * (1 if k == 1 else .96) + QY * d for x, z in um]
    F.ringe([f(.55, -.0085), f(.90, -.0060), f(1, -.0008), f(1, .0008), f(.90, .0060), f(.55, .0085)], [dunkel, dunkel, blank, blank, dunkel, dunkel], GLANZ, WG)
    F.schlauch([o - ri * .046, o - ri * .038, o + ri * .036, o + ri * .044], [(.022, .022), (.031, .031), (.031, .031), (.023, .023)], dunkel, 14, GLANZ, WG, eck=3); F.schlauch([o + ri * .040, o + ri * .056], (.017, .014), HOLZ, 10, MATT, WG); F.schlauch([o + ri * .0565 - q * .012, o + ri * .0565 + q * .012], (.0035, .0025), blank, 5, GLANZ, WG)


def schwalbe(o, u, h, n, s, flug=0.0):
    """Umriss einer fliegenden Schwalbe in der Ebene (u, h)."""
    halb = [(0, .30), (.045, .27), (.070, .20), (.24, .24), (.46, .14), (.66, -.06), (.78, -.26), (.52, -.10), (.30, -.02), (.12, -.06), (.09, -.20), (.15, -.44), (.19, -.62), (.10, -.46)]; um = halb + [(0, -.34)] + [(-x, y) for x, y in halb[:0:-1]]; return [o + (u * x + h * y) * s + n * .001 for x, y in um]


def einlage(F, um, m, n, dick, c, gew):
    """Umriss als flache Einlage, von der Mitte aus gefüllt, darf eingezogen sein."""
    k = len(um); F.teil([m + n * dick, m - n * dick] + [p + n * dick for p in um] + [p - n * dick for p in um], [(0, 2 + i, 2 + (i + 1) % k) for i in range(k)] + [(1, 2 + k + (i + 1) % k, 2 + k + i) for i in range(k)] + [(2 + i, 2 + k + i, 2 + k + (i + 1) % k, 2 + (i + 1) % k) for i in range(k)], c, MATT, gew)


@neu("Waffe", "J")
def wurfziegel(F):
    """Ein langer Biberschwanz mit umwickeltem Griff, auf beiden Seiten eine eingeritzte Schwalbe."""
    ri, q = achse(); z1, z2, hell = farbe("#d0532c"), farbe("#8e2f1c"), farbe("#ffc48c"); a, L = WU.lerp(WO, .34), .440; B_ = .098; r = random.Random(6)
    def P(u, v, s): x = 2 * u - 1; rund = 1 if v < .68 else math.sqrt(max(0, 1 - ((v - .68) / .32) ** 2.0)); ein = min(1, .30 + v * 5.5); return a + ri * L * v + q * x * B_ * max(.02, rund) * ein + QY * (s * .0125 - .020 * (x * rund) ** 2 + .010)
    m, n = 10, 18; R, C = [], []
    for j in range(n + 1): v = j / n; R.append([P(i / m, v, -1) for i in range(m + 1)] + [P(1 - i / m, v, 1) for i in range(m + 1)]); C += [misch(misch(z1, z2, .15 + .40 * r.random() + .25 * (v < .1)), hell, .28 if i in (0, m, m + 1, 2 * m + 1) else 0) for i in range(2 * m + 2)]
    F.ringe(R, C, MATT, WG); maserung(F, WU - ri * .01, a + ri * .06, (.019, .016))
    for i in range(13): p = WU + ri * (.012 + .0115 * i); F.schlauch([p - ri * .005, p + ri * .005], .0225 - .0003 * i, misch(SEIL, LEDER, .15 + .35 * (i % 2)), 10, MATT, WG)
    for s in (-1, 1):
        o = a + ri * L * .58 + QY * (s * .0128 + .010); nn = QY * s; u_ = schwalbe(o, q, ri, nn, .125); u_ = [p - QY * .020 * ((p - o).dot(q) / B_) ** 2 for p in u_]; einlage(F, u_, o - ri * .004, nn, .0022, misch(hell, z1, .10), WG)
        k = [o + (q * math.cos(w) + ri * math.sin(w)) * .083 + ri * -.012 for w in (2 * math.pi * i / 36 for i in range(37))]; F.schlauch([p - QY * .020 * ((p - o).dot(q) / B_) ** 2 for p in k], (.0035, .0022), misch(z2, DUNKEL, .35), 5, MATT, WG, quer=tuple(q))
        for x in (-.034, .034): F.kugel(a + ri * .042 + q * x + QY * (s * .013 + .009), (.008, .004, .008), misch(z2, DUNKEL, .5), 10, 5, MATT, WG)
    F.schlauch([a + ri * (.020 + .004 * math.sin(w)) + (q * math.cos(w) * .040 + QY * math.sin(w) * .020) for w in (2 * math.pi * 3 * i / 48 for i in range(49))], .0050, [misch(SEIL, LEDER, .15 + .35 * (i % 2)) for i in range(49)], 6, MATT, WG)


@neu("Waffe", "K")
def kupferschild(F):
    """Ein Stück Dachblech als Schild: gebördelter Rand, Beulen, Nieten, grüne Patina in den Vertiefungen, hinten ein Holzgriff."""
    ri, q = achse(); o = WU.lerp(WO, .66) + QY * .012; KUPFER, hell = farbe("#9c4018"), farbe("#cf6a34"); B_, H = .155, .185
    beulen = [(-.35, .40, .30, .020), (.42, -.10, .26, .017), (-.10, -.55, .24, .015), (.30, .62, .18, .012), (-.62, -.20, .18, .012)]
    tief = lambda x, y: sum(-t * math.exp(-((x - a) ** 2 + (y - b) ** 2) / (r * r * .5)) for a, b, r, t in beulen)
    def P(x, y, ab=0.0): k = (abs(x) ** 5 + abs(y) ** 5) ** .2; m = max(abs(x), abs(y), 1e-6); f = m / max(k, 1e-6); x, y = x * f, y * f; return o + q * x * B_ + ri * y * H + QY * (.030 - .042 * (x * x * .8 + y * y * .5) + tief(x, y) + ab)
    n = 26
    def col(u, v): x, y = 2 * u - 1, 2 * v - 1; t = tief(x, y); return misch(misch(misch(KUPFER, hell, .35 + .25 * math.sin(x * 9 + y * 4)), PATINA, min(.85, max(0, -t * 34 + .55 * glatt(.80, 1, max(abs(x), abs(y))) + .20 * math.sin(x * 13 + 2) * math.sin(y * 11)))), DUNKEL, 0)
    F.tuch(lambda u, v: P(2 * u - 1, 2 * v - 1), col, n, n, .007, GLANZ, lambda u, v: WG)
    rand = [(-1 + 2 * i / 12, -1) for i in range(12)] + [(1, -1 + 2 * i / 12) for i in range(12)] + [(1 - 2 * i / 12, 1) for i in range(12)] + [(-1, 1 - 2 * i / 12) for i in range(13)]; F.schlauch([P(x, y) for x, y in rand], .0085, [misch(KUPFER, hell, .3 + .4 * (i % 3 == 0)) for i in range(49)], 8, GLANZ, WG)
    for i in range(0, 48, 3): x, y = rand[i]; F.kugel(P(x * .88, y * .88, .004), .0065, hell, 8, 5, GLANZ, WG)
    F.schlauch([P(0, -.97 + 1.94 * i / 16, .005) for i in range(17)], (.009, .0065), [misch(KUPFER, PATINA, .15 + .5 * (i % 4 == 0)) for i in range(17)], 7, GLANZ, WG, quer=tuple(q), eck=2.6)         # stehender Falz
    maserung(F, WU - ri * .01, WO - ri * .05, (.0190, .0165))
    for t in (.44, .84): p = WU.lerp(WO, t); F.schlauch([p + q * x + QY * y for x, y in ((-.050, .022), (-.026, -.004), (0, -.020), (.026, -.004), (.050, .022))], (.012, .004), LEDER2, 6, MATT, WG, quer=tuple(ri), eck=3)
    for i in range(7): p = WU + ri * (.014 + .014 * i); F.schlauch([p - ri * .006, p + ri * .006], .0215, misch(LEDER2, LEDER, .5 * (i % 2)), 10, MATT, WG)


# ---------------------------------------------------------------- Rücken: Der Hammer steckt immer zwischen Körper und Gepäck
GF = dicker(HEMDFORM, .030, .008)
def gurte(F, c=LEDER, c2=LEDER2, x=.098, unten=1.02, y=.180):
    """Zwei Schultergurte: vorn über die Brust, unter dem Arm hindurch nach hinten."""
    for s in (1, -1):
        G = [Vector((s * x * .85, y, 1.300)), Vector((s * x, .070, 1.372)), Vector((s * x, .000, 1.372))] + [auf(GF, -90 + s * w, z, .002)[0] for w, z in ((42, 1.300), (44, 1.220), (52, 1.140), (74, 1.070), (108, unten + .02))] + [Vector((s * x * .9, y, unten))]
        Q = [Vector(q) for q in catmull([tuple(q) for q in G], 4)]; F.schlauch(Q, (.0165, .0050), c, 8, MATT, [RG(max(q.z, 1.10)) for q in Q], quer=(1, 0, .15 * s), eck=3)
        p, n = auf(GF, -90 + s * 44, 1.215, .008); M = Matrix((Z.cross(n).normalized(), n, Z)).transposed(); F.kasten(p, (.042, .007, .022), MESSING, .003, GLANZ, BR, M); F.kasten(p + n * .003, (.026, .007, .010), c2, .002, MATT, BR, M)
def seil(F, p, r, gew, seg=6, je=1): F.schlauch(p, r, [misch(SEIL, LEDER, .08 + .42 * ((i // je) % 2)) for i in range(len(p))], seg, MATT, gew)


@neu("Ruecken", "I")
def seilrolle_quer(F):
    """Kletterseil in fünf Schlägen über der linken Schulter, hinten abgebunden, mit Karabiner."""
    r = random.Random(2)
    for k in range(5):
        d, h, ph = (-.026 + .013 * k), .004 + .011 * (k % 2), r.uniform(0, 6); p = []
        for i in range(73):
            w = 2 * math.pi * i / 72; z = 1.165 + .205 * math.cos(w) + d * (1 - .4 * abs(math.cos(w))); q, n = auf(GF, math.degrees(w), min(max(z, .94), 1.335), h + .003 * math.sin(3 * w + ph) + (.048 * max(0, math.sin(w)) ** .7)); q.z = z; q.x += d * .7 * max(0, math.cos(w)); p.append(q)
        seil(F, p, .0100, [RG(max(1.0, q.z)) for q in p], 6)
    # Abbund am Rücken und loses Ende mit Karabiner
    w = math.radians(78); m = auf(GF, 78, 1.165 + .205 * math.cos(w), .056)[0]; t = Vector((-.83, 0, -.5)).normalized(); t = Vector((.80, .0, .60)).normalized(); u = Y; v = t.cross(u)
    seil(F, [m + t * (-.030 + .010 * a / (2 * math.pi)) + u * math.cos(a) * .023 + v * math.sin(a) * .044 for a in (2 * math.pi * 6 * i / 72 for i in range(73))], .0068, BR, 6); e = m - t * .02 + Y * .024
    p = bez([e, e + Vector((-.010, .020, -.040)), e + Vector((.012, .016, -.110)), e + Vector((.004, .010, -.165))], 14); seil(F, p, .0090, [RG(max(1.0, q.z)) for q in p]); c = p[-1] - Z * .030
    F.schlauch([c + Vector((math.cos(a) * .019 * (1 + .18 * math.sin(a)), 0, math.sin(a) * .034)) for a in (2 * math.pi * i / 24 for i in range(25))], .0052, [ROT if 9 < i < 16 else STAHL for i in range(25)], 7, GLANZ, RG(1.0))


@neu("Ruecken", "J")
def rucksack(F):
    """Kleiner Rucksack aus Segeltuch und Leder, oben schauen Dachziegel heraus."""
    c1, c2 = farbe("#6f7d4c"), farbe("#47522e"); g = {"brust": .75, "bauch": .25}; y0 = .188; P = [(.985, .080, .040), (.995, .100, .056), (1.05, .122, .070), (1.14, .124, .072), (1.23, .116, .064), (1.275, .104, .054), (1.285, .092, .044)]
    R, C = [], []
    for z, b, t in catmull(P, 3): R.append([(x * b, y0 + t + y * t, z) for x, y in (ecke(2 * math.pi * j / 32, 3.2) for j in range(32))]); C += [misch(c1, c2, .12 + .35 * max(0, math.sin(j * .9 + z * 40)) * glatt(1.0, 1.05, z) + (.5 if z < 1.01 else 0)) for j in range(32)]
    F.ringe(R, C, MATT, g); r = random.Random(4)
    # Ziegel: verschieden hoch und schief hineingesteckt
    for x, y, h, k, c in ((-.050, .030, .120, .10, "#d0532c"), (.034, .042, .150, -.07, "#b8431f"), (-.012, .066, .105, .02, "#e06a3a"), (.062, .076, .085, -.16, "#a63a22")):
        M = Matrix.Rotation(k, 3, "Y"); c = farbe(c); um = [(-.042, -.06), (.042, -.06)] + [(.042 * math.cos(a), h - .042 + .042 * math.sin(a)) for a in (math.pi * i / 10 for i in range(11))]; o = Vector((x, y0 + y, 1.262)); flach(F, [o + M @ Vector((a, 0, b)) for a, b in um], Y, .0075, c, MATT, g, .05, misch(c, farbe("#ffc48c"), .4)); F.kugel(o + M @ Vector((0, .0075, h - .030)), (.006, .003, .006), misch(c, DUNKEL, .6), 8, 4, MATT, g)
    F.schlauch([(math.cos(a) * .100, y0 + .050 + math.sin(a) * .050, 1.284 + .004 * math.sin(3 * a)) for a in (2 * math.pi * i / 32 for i in range(33))], .0095, LEDER, 7, MATT, g); seil(F, [Vector((math.cos(a) * .109, y0 + .054 + math.sin(a) * .060, 1.262)) for a in (2 * math.pi * i / 40 for i in range(41))], .0055, g)
    hinten = y0 + .142
    F.kasten((0, hinten + .006, 1.075), (.130, .044, .104), misch(c1, c2, .35), .012, MATT, g); F.kasten((0, hinten + .010, 1.118), (.142, .046, .040), LEDER, .010, MATT, g); F.kasten((0, hinten + .032, 1.103), (.018, .006, .050), LEDER2, .003, MATT, g); F.kasten((0, hinten + .035, 1.100), (.028, .006, .020), MESSING, .003, GLANZ, g)
    for s in (1, -1): F.kasten((s * .128, y0 + .066, 1.070), (.036, .080, .090), misch(c1, c2, .45), .010, MATT, g); F.kasten((s * .130, y0 + .066, 1.112), (.040, .086, .026), LEDER, .007, MATT, g); F.schlauch([(s * .062, y0 + .142, 1.255), (s * .062, y0 + .150, 1.20), (s * .062, y0 + .152, 1.15)], (.011, .004), LEDER, 6, MATT, g, quer=(1, 0, 0), eck=3)
    # Zusammengerollte Decke unten
    F.schlauch([(x, y0 + .070, .972) for x in (-.128, -.124, .124, .128)], [.030, .036, .036, .030], [ROT2, ROT, ROT, ROT2], 16, MATT, g)
    for x in (-.070, .070): F.schlauch([(x - .008, y0 + .070, .972), (x + .008, y0 + .070, .972)], .0385, LEDER2, 16, MATT, g)
    gurte(F, y=y0 + .02)


@neu("Ruecken", "K")
def klappleiter(F):
    """Kurze Holzleiter, einmal zusammengeklappt, mit Messingscharnieren und roten Gummifüßen."""
    g = {"brust": .75, "bauch": .25}; M = Matrix.Rotation(math.radians(-7), 3, "Y"); o = Vector((0, .200, 1.150)); P = lambda x, y, z: o + M @ Vector((x, y, z)); h1, h2 = farbe("#dca25c"), farbe("#a86c32"); H = .235
    for lage, b, c in ((0, .108, h1), (.036, .088, misch(h1, h2, .35))):
        for s in (1, -1):
            F.schlauch([P(s * b, lage, z) for z in (-H, -H + .006, 0, H - .006, H)], [(.011, .009), (.014, .012), (.014, .012), (.014, .012), (.011, .009)], [misch(c, h2, .5 + .4 * math.sin(j * 2.1 + i)) for i in range(5) for j in range(10)], 10, MATT, g, quer=(0, 1, 0), eck=3.4)
            F.schlauch([P(s * b, lage, -H - .014), P(s * b, lage, -H + .016)], (.0165, .0145), ROT, 10, MATT, g, quer=(0, 1, 0), eck=3)
        for i in range(5): z = -H + .062 + .087 * i; F.schlauch([P(-b, lage, z), P(b, lage, z)], (.0095, .0080), misch(c, WEISS, .12), 8, MATT, g, quer=(0, 0, 1), eck=2.6); [F.kugel(P(s * b, lage + .013, z), .0048, STAHL, 6, 4, GLANZ, g) for s in (1, -1)]
    for s in (1, -1): F.schlauch([P(s * .098, -.012, H - .008), P(s * .098, .050, H - .008)], .0150, MESSING, 12, GLANZ, g); F.kugel(P(s * .098, .054, H - .008), .0085, farbe("#ffdf8a"), 8, 5, GLANZ, g)
    seil(F, [P(x, y, -.060 + .004 * i) for i, (x, y) in enumerate(((-.126, -.004), (-.118, .040), (-.080, .056), (0, .056), (.080, .056), (.118, .040), (.126, -.004)))], .0065, g); gurte(F, y=.190)


@neu("Ruecken", "L")
def segeltuch(F):
    """Kurzer Umhang aus altem Segeltuch: Bahnen, Flicken, Ösen und ein Tau als Saum und Verschluss."""
    c1, c2 = farbe("#b8a070"), farbe("#7a6238")
    unten = lambda s: .845 + .055 * s * s
    def P(s, v, ab=0.0):
        z = 1.372 + (unten(s) - 1.372) * v; w = math.radians(90 - s * (62 + 14 * math.sin(math.pi * min(1, v * 1.3)))); f = glatt(.05, .8, v); fal = .017 * f * math.sin(s * 11 + .5) + .006 * f * math.sin(s * 23); rx, ry = tabelle([(0, .092), (.10, .165), (.25, .212), (.5, .228), (1, .258)], v), tabelle([(0, .082), (.10, .128), (.25, .196), (.5, .228), (1, .290)], v)
        return Vector((math.cos(w) * (rx + fal + ab), .010 + math.sin(w) * (ry + fal + ab), z + .012 * math.sin(math.pi * v) * (1 - abs(s))))
    def gew(p, s):
        frei = glatt(1.34, 1.14, p.z); aus = {}; k = min(1, abs(s) * 1.15)
        for n, q in (("umhang_m", 1 - k), ("umhang_l" if s > 0 else "umhang_r", k)):
            for a, x in haengt(p, n, frei, "brust").items(): aus[a] = aus.get(a, 0) + x * q
        return aus
    bahn = lambda s: min(abs(s - b) for b in (-.62, -.21, .21, .62)) < .024
    F.tuch(lambda u, v: P(2 * u - 1, v), lambda u, v: misch(misch(c1, c2, .10 + .42 * max(0, -math.sin((2 * u - 1) * 11 + .5)) * glatt(.05, .8, v) + .30 * glatt(.9, 1, v)), c2, .75 if bahn(2 * u - 1) else 0), 72, 20, .009, MATT, lambda u, v: gew(P(2 * u - 1, v), 2 * u - 1))
    S_ = [-1 + 2 * i / 60 for i in range(61)]; p = [P(s, 1) for s in S_]; seil(F, p, .0088, [gew(q, s) for q, s in zip(p, S_)])
    for s in [-.92 + .23 * i for i in range(9)]: q, n = P(s, .945, .007), (P(s, .945, .03) - P(s, .945)).normalized(); u = Z.cross(n).normalized(); F.schlauch([q + (u * math.cos(a) + Z * math.sin(a)) * .0098 for a in (2 * math.pi * i / 12 for i in range(13))], .0036, MESSING, 6, GLANZ, gew(q, s)); F.kugel(q - n * .001, (.007, .007, .007), DUNKEL, 8, 5, MATT, gew(q, s))
    for s0, v0, b, h, c in ((-.40, .62, .150, .155, ROT), (.44, .40, .120, .120, farbe("#2f7f86"))):
        Q = lambda u, v, ab=.009, s0=s0, v0=v0, b=b, h=h: P(s0 + (u - .5) * b * 1.9 + (v - .5) * .03, v0 + (v - .5) * h * 1.9, ab); F.tuch(Q, misch(c, c1, .12), 8, 8, .007, MATT, lambda u, v, s0=s0, Q=Q: gew(Q(u, v), s0))
        for i in range(20): e, t = divmod(i, 5); t = (t + .5) / 5; u, v = ((t, 0), (1, t), (1 - t, 1), (0, 1 - t))[e]; a, b_ = Q(u + (.5 - u) * .16, v + (.5 - v) * .16, .015), Q(u - (.5 - u) * .14, v - (.5 - v) * .14, .007); F.schlauch([a, b_], .0026, WEISS, 4, MATT, gew(a, s0))
    # Umgeschlagener Kragen und Tau vorn
    KR = lambda u, v: Vector((math.cos(math.radians(-28 + 236 * u)) * (.092 + .070 * v), .010 + math.sin(math.radians(-28 + 236 * u)) * (.084 + .072 * v), 1.392 - .020 * v - .055 * v * v)); F.tuch(KR, lambda u, v: misch(c1, c2, .15 + .5 * (v > .9)), 32, 6, .010, MATT, lambda u, v: BR)
    a, b = KR(0, .75) + Vector((0, -.008, 0)), KR(1, .75) + Vector((0, -.008, 0)); T_ = [a] + [auf(GF, -90 + w, 1.290 - .012 * math.cos(w / 40), .006)[0] for w in (52, 30, 10, -10, -30, -52)] + [b]; Q = [Vector(q) for q in catmull([tuple(q) for q in T_], 4)]; seil(F, Q, .0080, BR); k = Q[len(Q) // 2]; F.kugel(k - Y * .006, (.018, .013, .014), SEIL, 10, 6, MATT, BR)
    for s in (1, -1): seil(F, bez([k, k + Vector((s * .016, -.016, -.020)), k + Vector((s * .020, -.008, -.080))], 7), .0068, BR); F.kugel(k + Vector((s * .020, -.008, -.084)), .0100, misch(SEIL, LEDER, .4), 8, 5, MATT, BR)


def tabelle(T_, x):
    """Werte zwischen Stützstellen, erste Spalte steigend."""
    x = min(max(x, T_[0][0]), T_[-1][0]); i = max(k for k in range(len(T_) - 1) if T_[k][0] <= x); a, b = T_[i], T_[i + 1]; return a[1] + (b[1] - a[1]) * glatt(a[0], b[0], x)


@neu("Ruecken", "M")
def koecher(F):
    """Lederköcher quer zum Hammer, darin ein großer Messingzirkel, ein Lineal, ein Winkel und zwei Pläne."""
    g = {"brust": .75, "bauch": .25}; a, e = Vector((-.115, .225, .955)), Vector((.110, .240, 1.335)); d = (e - a).normalized(); n = (Y - d * d.y).normalized(); q = d.cross(n); c1, c2 = farbe("#9a5428"), farbe("#54290f"); O_ = lambda t, x=0, y=0: a + d * t + q * x + n * y; L = (e - a).length
    F.schlauch([O_(t) for t in (0, .006, .03, L * .5, L - .008, L)], [(.036, .032), (.045, .040), (.048, .043), (.052, .046), (.058, .051), (.056, .049)], [c2, c1, c1, c1, c1, c2], 20, MATT, g, quer=tuple(q)); F.schlauch([O_(L + .0005), O_(L + .002)], (.050, .043), DUNKEL, 20, MATT, g, quer=tuple(q))
    for t, r in ((.035, 1.0), (L * .52, 1.09), (L - .022, 1.20)): F.schlauch([O_(t - .012), O_(t - .010), O_(t + .010), O_(t + .012)], [(.047 * r, .042 * r), (.0505 * r, .0455 * r), (.0505 * r, .0455 * r), (.047 * r, .042 * r)], c2, 20, MATT, g, quer=tuple(q)); [F.kugel(O_(t, math.cos(w) * .051 * r, math.sin(w) * .046 * r), .0050, MESSING, 8, 5, GLANZ, g) for w in (2 * math.pi * i / 10 for i in range(10))]
    um = schwalbe(O_(L * .28, 0, .047), q, d, n, .058); einlage(F, um, O_(L * .28, 0, .047), n, .003, farbe("#f0b63c"), g)
    # Zirkel: zwei Schenkel, die sich oben im Gelenk treffen
    z = O_(L + .205, .004, .004); [F.schlauch([z, z.lerp(O_(L - .01, .004 + s * .030, .004), .5), O_(L - .01, .004 + s * .030, .004)], [(.0095, .007), (.0085, .006), (.0065, .005)], misch(MESSING, farbe("#ffdf8a"), .3 * (s > 0)), 8, GLANZ, g, quer=tuple(q), eck=3) for s in (1, -1)]; F.schlauch([z - n * .012, z + n * .012], .0170, MESSING, 16, GLANZ, g); F.schlauch([z - n * .014, z + n * .014], .0070, STAHL, 8, GLANZ, g); F.schlauch([z + d * .012, z + d * .040], .0055, MESSING, 8, GLANZ, g); F.kugel(z + d * .043, .0085, MESSING, 8, 6, GLANZ, g)
    b = z.lerp(O_(L - .01, .004, .004), .52); F.schlauch([b + q * w * .032 + d * .010 * (1 - w * w) + n * .008 for w in (-1, -.5, 0, .5, 1)], .0036, STAHL, 6, GLANZ, g)
    # Lineal mit Strichen, Winkel aus Stahl, gerollte Pläne
    M = Matrix((q, n, d)).transposed(); gelb = farbe("#f0c258"); m = O_(L + .060, -.038, -.014); F.kasten(m, (.026, .006, .220), gelb, .002, MATT, g, M); [F.kasten(m + d * (-.035 + .0125 * i) + q * (.0125 - (.0045 if i % 4 else .008) / 2) + n * .0032, (.0045 if i % 4 else .008, .0015, .0018), DUNKEL, 0, MATT, g, M) for i in range(12)]
    for x, y, h, r in ((.034, -.016, .110, .0125), (.030, .022, .080, .0110)): F.schlauch([O_(L - .02, x, y), O_(L + h, x, y)], r, farbe("#f6ead2"), 12, MATT, g); F.schlauch([O_(L + h - .001, x, y), O_(L + h + .001, x, y)], r * .55, farbe("#a98a5c"), 10, MATT, g); F.schlauch([O_(L + h * .55, x, y), O_(L + h * .55 + .008, x, y)], r * 1.12, ROT, 12, MATT, g)
    # Gurt von der linken Schulter zur rechten Hüfte
    G = [e + n * -.020 + d * -.03, Vector((.108, .110, 1.350)), Vector((.104, .020, 1.378))] + [auf(GF, w, zz, .002)[0] for w, zz in ((-44, 1.300), (-62, 1.230), (-90, 1.150), (-118, 1.080), (-150, 1.020), (-190, .990))] + [a + d * .05 - n * .03]; Q = [Vector(p) for p in catmull([tuple(p) for p in G], 4)]; F.schlauch(Q, (.0160, .0050), c1, 8, MATT, [RG(max(1.05, p.z)) for p in Q], quer=(.6, 0, .8), eck=3); p, nn = auf(GF, -76, 1.190, .008); F.kasten(p, (.034, .007, .034), MESSING, .004, GLANZ, BR, .15)


# ---------------------------------------------------------------- Accessoires
@neu("Extra", "I")
def schraubenohrringe(F):
    """Kleine Schrauben mit Schlitzkopf, darunter eine Mutter. Sie baumeln an zwei Gliedern."""
    v0 = len(F.p); g = lambda z: haengt((.149, .007, z), "ohr.L"); c = Vector((.149, .007, 0)); gold, hell = MESSING, farbe("#ffe7a8")
    F.schlauch([c + Vector((0, math.cos(a) * .0062, 1.508 + math.sin(a) * .0075)) for a in (2 * math.pi * i / 14 for i in range(15))], .0019, STAHL, 6, GLANZ, g(1.510))
    ring = lambda r, z: [c + Vector((math.cos(a) * r, math.sin(a) * r, z)) for a in (2 * math.pi * i / 14 for i in range(14))]
    F.ringe([ring(.006, 1.5005), ring(.0125, 1.4985), ring(.0135, 1.4950), ring(.0125, 1.4905), ring(.006, 1.4895)], [hell, gold, gold, gold, gold], GLANZ, g(1.495)); F.kasten(c + Vector((0, 0, 1.5005)), (.0030, .024, .0025), DUNKEL, 0, MATT, g(1.495))
    n = 40; F.schlauch([c + Vector((0, 0, 1.491 - .052 * i / n)) for i in range(n + 1)], [(.0068 if i % 4 < 2 else .0048) * (1 if i < 33 else 1 - (i - 32) / 9) for i in range(n + 1)], [hell if i % 4 < 2 else misch(gold, LEDER2, .5) for i in range(n + 1)], 8, GLANZ, [g(1.491 - .052 * i / n) for i in range(n + 1)])
    F.schlauch([c + Vector((0, 0, z)) for z in (1.4755, 1.474, 1.467, 1.4655)], [.0100, .0118, .0118, .0100], STAHL, 6, GLANZ, g(1.470)); F.spiegeln(v0, len(F.p))


@neu("Extra", "J")
def massband(F):
    """Rollmaßband am Gürtel, ein Stück Band hängt heraus und schwingt."""
    m = Vector((-.050, -.152, .895)); n = Vector((-.22, -1, 0)).normalized(); q = Z.cross(n).normalized(); M = Matrix((q, n, Z)).transposed(); st = farbe("#dfe5ea"); gelb = farbe("#ffcf2e")
    kr = lambda r, t: [m + n * t + (q * math.cos(a) + Z * math.sin(a)) * r for a in (2 * math.pi * i / 28 for i in range(28))]
    F.ringe([kr(.028, -.016), kr(.034, -.013), kr(.034, .013), kr(.028, .016)], [LEDER2, ROT2, ROT, ROT], GLANZ, HUE); F.schlauch([p for p in kr(.0335, .012)] + kr(.0335, .012)[:1], .0034, st, 6, GLANZ, HUE); F.ringe([kr(.022, .015), kr(.022, .019), kr(.017, .020), kr(.004, .020)], [st, st, MESSING, MESSING], GLANZ, HUE); F.kasten(m + n * .020, (.022, .004, .005), DUNKEL, .001, MATT, HUE, M)
    F.kasten(m + Z * .030 - n * .010, (.026, .010, .040), LEDER2, .004, MATT, HUE, M); F.kasten(m - q * .026 - Z * .024, (.016, .024, .018), ROT2, .004, GLANZ, HUE, M)
    p = [m - q * .028 - Z * (.026 + .165 * i / 24) + n * (.016 * math.sin(math.pi * i / 24)) for i in range(25)]; F.schlauch(p, (.0105, .0016), [misch(gelb, WEISS, .1)] * 25, 8, GLANZ, [haengt(x, "haenge", glatt(.875, .845, x.z), "huefte") for x in p], quer=tuple(q), eck=3.4)
    for i in range(1, 24): l = .014 if i % 4 == 0 else .007; F.kasten(p[i] + n * .0020 + q * (.0095 - l / 2), (l, .0014, .0017), ROT2 if i % 4 == 0 else DUNKEL, 0, MATT, haengt(p[i], "haenge", glatt(.875, .845, p[i].z), "huefte"), M)
    F.kasten(p[-1] - Z * .002, (.025, .010, .006), st, .002, GLANZ, haengt(p[-1], "haenge"), M)


@neu("Extra", "K")
def handschuhe(F):
    """Fingerlose Handschuhe aus dunklem Leder: gepolsterte Knöchel, Nieten, Riemen mit Schnalle."""
    v0 = len(F.p); c1, c2, na = farbe("#4a3630"), farbe("#2a1d1c"), farbe("#d8a864"); c, h = C, (Vector(GELENKE["hand.L"][1]) - C).normalized(); UH = {"unterarm.L": .5, "hand.L": .5}
    F.schlauch([B + R2 * t for t in (.500, .505, .56, .80, .90, 1.0)], [.055, .0645, .0640, .0565, .050, .0455], [c2, c1, c1, c1, c1, c1], 20, MATT, [U, U, U, U, U, UH]); ringnaht(F, B + R2 * .515, R2, .0620, .0055, na, U, 22, hoch=.006)
    F.kugel(c + h * .050, (.0385, .0565, .0610), c1, 16, 11, MATT, H)
    for i in range(4):
        y = -.038 + i * .0255; l = (.92, 1.05, 1.0, .82)[i]; w = c + h * .088 + Vector((.004, y, 0)); F.schlauch([w - h * .012, w + h * .016 * l, w + h * .030 * l + Vector((-.003, 0, 0)), w + h * .033 * l + Vector((-.004, 0, 0))], [.0190, .0200, .0200, .0175], [c1, c1, c2, na], 10, MATT, H); F.kugel(w + Vector((.018, 0, .004)), (.0085, .0110, .0140), c2, 10, 6, MATT, H); F.kugel(w + Vector((.0255, 0, .004)), .0048, MESSING, 8, 5, GLANZ, H)
    w = c + h * .030 + Vector((-.008, -.040, 0)); F.schlauch([w, w + Vector((-.014, -.030, -.026)), w + Vector((-.021, -.029, -.043))], [.0225, .0222, .0205], [c1, c1, c2], 10, MATT, H)
    F.schlauch([B + R2 * t for t in (.755, .762, .838, .845)], [.0570, .0615, .0590, .0540], ROT2, 20, MATT, U); a = B + R2 * .80; d = Vector((.62, -.78, 0)).normalized(); r2 = R2.normalized(); s = d.cross(r2).normalized(); p = a + d * .062; F.schlauch([p + s * x + r2 * y for x, y in ((-.015, -.017), (.015, -.017), (.015, .017), (-.015, .017), (-.015, -.017))], .0036, MESSING, 6, GLANZ, U); F.schlauch([p, p + s * .020], .0028, MESSING, 6, GLANZ, U)
    for t in (.60, .66, .72): p = B + R2 * t; F.schlauch([p + (s * x + d * math.sqrt(1 - x * x)) * (.0620 - (t - .6) * .02) for x in (-.55, -.28, 0, .28, .55)], .0030, na, 5, MATT, U)
    F.spiegeln(v0, len(F.p))


@neu("Extra", "L")
def dachkatze(F):
    """Kleine sitzende Katze aus dunklem Schiefer mit Bernsteinaugen, an einer roten Kordel mit Glöckchen."""
    c1, c2 = farbe("#3a3d4c"), farbe("#6b7288"); m = Vector((-.053, -.166, .752)); g = lambda z: haengt((-.052, -.160, z), "haenge", glatt(.895, .875, z), "huefte"); P = lambda x, y, z: m + Vector((x, -y, z)) * 1.22
    F.schlauch([(-.050, -.128, .926), (-.050, -.142, .915), (-.050, -.146, .895), (-.051, -.154, .860), (-.052, -.160, .832), P(0, 0, .052)], .0042, [ROT, ROT, ROT, ROT2, ROT, ROT2], 7, MATT, [g(z) for z in (.93, .92, .90, .86, .83, .80)]); F.kugel((-.052, -.160, .834), .0095, MESSING, 10, 7, GLANZ, g(.834)); w = g(.76)
    F.wurst([P(0, -.004, -.042), P(0, -.003, -.026), P(0, 0, -.004), P(0, .003, .014)], [(.020, .018), (.026, .022), (.019, .017), (.011, .011)], c1, 14, 4, GLANZ, w, quer=(1, 0, 0)); F.kugel(P(0, .006, .028), (.0220, .0195, .0190), c1, 16, 10, GLANZ, w); F.kugel(P(0, .017, -.010), (.0110, .008, .0170), c2, 10, 7, MATT, w)
    for s in (1, -1):
        F.schlauch([P(s * .010, .004, .036), P(s * .014, .003, .050), P(s * .016, .001, .060)], [(.0095, .0050), (.0062, .0040), (.0008, .0008)], c1, 8, GLANZ, w, quer=(1, 0, 0)); F.schlauch([P(s * .0105, .0085, .040), P(s * .0145, .0070, .053)], [(.0050, .002), (.001, .001)], farbe("#e08a7a"), 6, MATT, w, quer=(1, 0, 0))
        F.kugel(P(s * .0078, .0200, .030), (.0052, .0034, .0060), farbe("#ffb52a"), 10, 6, LICHT, w); F.kugel(P(s * .0078, .0226, .030), (.0015, .0014, .0048), DUNKEL, 6, 5, GLANZ, w); F.kugel(P(s * .010, .018, -.042), (.0095, .0130, .0070), c1, 10, 6, GLANZ, w)
        for i in (-1, 1): F.schlauch([P(s * .006, .0205, .0215 + .001 * i), P(s * .024, .0180, .0225 + .004 * i)], .0008, WEISS, 4, MATT, w)
    F.kugel(P(0, .0225, .0225), (.0030, .0022, .0022), farbe("#e08a7a"), 6, 4, GLANZ, w); F.schlauch(bez([P(.012, -.014, -.040), P(.040, -.012, -.050), P(.040, .010, -.020), P(.028, .012, -.002)], 10), [.0062 - .0003 * i for i in range(10)], [misch(c1, c2, i / 9) for i in range(10)], 8, GLANZ, w); F.schlauch([P(math.cos(a) * .0145, .002 - math.sin(a) * -.0145, .0125) for a in (2 * math.pi * i / 16 for i in range(17))], .0030, ROT, 6, MATT, w)


@neu("Extra", "M")
def stoffarmband(F):
    """Gewebtes Band von Opa Onno: Marineblau mit gelbem Zickzack und kleinem Anker, über dem linken Handschuh verknotet."""
    bl, bl2, ge = farbe("#2a4f94"), farbe("#1a2f60"), farbe("#f2bd3a"); r2 = R2.normalized(); u = Y; v = r2.cross(u).normalized(); u = v.cross(r2).normalized(); r = lambda t: .0665 - .040 * (t - .60)
    P = lambda a, t, ab=0.0: B + R2 * t + (u * math.cos(a) + v * math.sin(a)) * (r(t) + ab); n = 40; t0, t1 = .595, .745
    F.ringe([[P(2 * math.pi * i / n, t, ab) for i in range(n)] for t, ab in ((t0, -.008), (t0 + .002, .001), (t0 + .020, .002), (t1 - .020, .002), (t1 - .002, .001), (t1, -.008))], [bl2, ge, bl, bl, ge, bl2], MATT, U)
    for t in (t0 + .012, t1 - .012): F.schlauch([P(2 * math.pi * i / 40, t, .003) for i in range(41)], (.0032, .0022), ge, 5, MATT, U, quer=tuple(r2))
    m = (t0 + t1) / 2; F.schlauch([P(2 * math.pi * i / 48, m + (.032 if i % 2 else -.032), .0035) for i in range(49)], .0024, WEISS, 5, MATT, U)
    # Anker aus Messing, zeigt nach außen
    a = math.atan2(Vector((.62, -.78, 0)).dot(v), Vector((.62, -.78, 0)).dot(u)); o = P(a, m, .008); d = (P(a, m, 1) - P(a, m)).normalized(); s = d.cross(r2).normalized(); h = -r2; Q = lambda x, y: o + s * x + h * y
    k = [(o + (s * math.cos(w) + h * math.sin(w)) * .0215 - d * .002) for w in (2 * math.pi * i / 20 for i in range(20))]; flach(F, k, d, .0030, bl2, MATT, U, .08, ge)
    F.schlauch([Q(0, .010) + d * .002, Q(0, -.014) + d * .002], .0024, MESSING, 6, GLANZ, U); F.schlauch([Q(-.007, .006) + d * .002, Q(.007, .006) + d * .002], .0022, MESSING, 6, GLANZ, U); F.schlauch([Q(math.cos(w) * .012, -.003 + math.sin(w) * .0115) + d * .002 for w in (math.radians(200 + 140 * i / 8) for i in range(9))], .0025, MESSING, 6, GLANZ, U); F.schlauch([Q(math.cos(w) * .0036, .0135 + math.sin(w) * .0036) + d * .002 for w in (2 * math.pi * i / 10 for i in range(11))], .0016, MESSING, 5, GLANZ, U)
    kn = P(a + 1.9, m, .008); F.kugel(kn, (.014, .014, .014), bl, 10, 7, MATT, U); e = (P(a + 1.9, m, 1) - P(a + 1.9, m)).normalized()
    for x in (1, -1): F.schlauch([kn, kn + e * .014 + r2 * .022 + Y * x * .010, kn + e * .010 + r2 * .058 + Y * x * .020], [(.008, .003), (.0115, .003), (.0125, .003)], [bl2, bl, ge], 8, MATT, U, quer=tuple(Y), eck=3)
