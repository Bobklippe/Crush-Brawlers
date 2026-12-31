"""Weitere Einzelteile für Adnayas Skins: alles aus src/diashow/vorschlaege.ts, was es in adnaya_teile.py noch nicht gab.

Aufbau wie tilda_skins.py: @neu("Teil", "Buchstabe"), Buchstaben ab I, adnaya_teile.py exportiert sie mit.
Ruecken und Extra sind eigene Abschnitte ohne A (A heißt: nichts, wie im Spiel). Was hängt, schwingt im Browser (ADNAYAS_SKINS in src/bild/weich.ts).
Platz: Die Locken reichen hinten bis z = .55, Gepäck bleibt darunter und beginnt bei y = .135. Links ist die Hand frei (Teddy), rechts liegt das Spielzeug.
"""
from adnaya_teile import *
import koepfe as KO

NEU = {}
def neu(teil, b): return lambda f: NEU.__setitem__((teil, b), f) or f
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
SX = .069
HL = {"hand.L": 1}
KARAMELL, KARAMELL2 = farbe("#b9743c"), farbe("#74411d")
BAER, BAER2, BAER3 = farbe("#b67a45"), farbe("#7c4a25"), farbe("#f0d3a4")
GRUEN = farbe("#6fb84f")
MAN = schnitt(.017, .290, 0, .024)          # liegt über jedem Oberteil: Träger, Ketten


# ---------------------------------------------------------------- Neue Knochen
KETTEN = {}
def knochen(name, orte, eltern):
    e = eltern; KETTEN[name] = ([Vector(q) for q in orte], eltern)
    for i, (a, b) in enumerate(zip(orte, orte[1:])): GELENKE[f"{name}{i + 1}"] = (tuple(a), tuple(b), e); e = f"{name}{i + 1}"
def haengt(p, name):
    """Gewicht an einer Kette, an den Gelenken weich überblendet."""
    J, eltern = KETTEN[name]; p = Vector(p); best = None
    for i, (a, b) in enumerate(zip(J, J[1:])):
        d = b - a; t = min(1, max(0, (p - a).dot(d) / d.length_squared)); l = (p - a - d * t).length
        if best is None or l < best[0] - 1e-6: best = (l, i, t)
    _, i, t = best; vor = f"{name}{i}" if i else eltern; w = .5 * max(0, 1 - t / .4)
    if i + 1 < len(J) - 1 and t > .6: n = .5 * (t - .6) / .4; return {f"{name}{i + 1}": 1 - n, f"{name}{i + 2}": n}
    return {vor: w, f"{name}{i + 1}": 1 - w} if w > .01 else {f"{name}{i + 1}": 1}

knochen("teddy", [(.207, -.012, .270), (.213, -.014, .215), (.216, -.014, .100)], "hand.L")
knochen("schnuller", [(.070, -.118, .492), (.076, -.158, .425), (.078, -.166, .345)], "brust")
for s_, q_ in (("l", 1), ("r", -1)): knochen("hase_" + s_, [KOPF + Vector((q_ * .100, .010, .245)), KOPF + Vector((q_ * .135, .014, .345)), KOPF + Vector((q_ * .165, .016, .460))], "kopf")
UMZ = (.520, .400, .285, .165)
for s_, q_ in (("l", 1), ("m", 0), ("r", -1)):
    knochen("umhang_" + s_, [(q_ * b, y - .05 * abs(q_), z) for b, y, z in zip((.090, .145, .180, .205), (.130, .175, .215, .245), UMZ)], "brust")
def umhanggewicht(p):
    z = p[2]; b = .115 + .10 * glatt(.52, .17, z); q = max(-1, min(1, p[0] / b)); s = "l" if q > 0 else "r"; q = abs(q); los = glatt(.555, .500, z)
    k = 1 if z > UMZ[1] else 2 if z > UMZ[2] else 3; t = (UMZ[k - 1] - z) / (UMZ[k - 1] - UMZ[k]); t = min(1, max(0, t)); g = {}
    n, m = (k + 1, .5 * (t - .6) / .4) if t > .6 and k < 3 else (k - 1, .5 * (1 - t / .4)) if t < .4 and k > 1 else (k, 0)
    for seite, x in ((s, q), ("m", 1 - q)):
        for i, y in ((k, 1 - m), (n, m)):
            if x * y * los > .01: g[f"umhang_{seite}{i}"] = g.get(f"umhang_{seite}{i}", 0) + x * y * los
    if los < 1: g["brust"] = 1 - los
    return dict(sorted(g.items(), key=lambda q: -q[1])[:4])


# ---------------------------------------------------------------- Kleine Helfer
def kreis(m, u, v, r, n=20): return [m + (u * math.cos(a) + v * math.sin(a)) * r for a in (2 * math.pi * i / n for i in range(n))]
def reifen(F, m, u, v, r, dick, c, gew, mat=GLANZ, n=22, seg=7): k = kreis(m, u, v, r, n); F.schlauch(k + k[:1], dick, c, seg, mat, gew, quer=tuple(u.cross(v)))
def rahmen(ri):
    ri = Vector(ri).normalized(); u = (Y if abs(ri.y) < .8 else X).cross(ri).normalized(); return ri, u, ri.cross(u)
def drehteil(F, m, ri, prof, farben, mat, gew, seg=20):
    """Gedrehter Körper: `prof` aus (Weg entlang ri, Radius)."""
    ri, u, v = rahmen(ri); F.ringe([kreis(Vector(m) + ri * t, u, v, max(r, .0004), seg) for t, r in prof], farben, mat, gew)
def platte(F, um, n, dick, c, gew, mat=MATT, fase=.06, rand=None):
    m = sum(um, Vector()) / len(um); r = rand or misch(c, WEISS, .3)
    F.ringe([[m + (p - m) * f + n * t for p in um] for f, t in ((1 - fase, -dick), (1, -dick * .5), (1, dick * .5), (1 - fase, dick))], [c, r, r, c], mat, gew)
def setze(F, H, M=None, ort=(0, 0, 0)):
    """Hängt ein eigenes Stück an, gedreht mit M und verschoben nach `ort`."""
    von = len(F.p); M = M or Matrix.Identity(3); o = Vector(ort)
    F.p += [o + M @ Vector(q) for q in H.p]; F.c += H.c; F.m += H.m; F.w += H.w; F.f += [tuple(i + von for i in f) for f in H.f]
def umriss(l, je=4):
    n = len(l); q = catmull([(*l[(i - 2) % n], 0) for i in range(n + 5)], je); return [(a, b) for a, b, _ in q[2 * je:(2 + n) * je]]
def herzform(r, n=26): return [(math.sin(t) ** 3 * r, (.8125 * math.cos(t) - .3125 * math.cos(2 * t) - .125 * math.cos(3 * t) - .0625 * math.cos(4 * t)) * r) for t in (2 * math.pi * i / n for i in range(n))]
def traeger(F, c, c2, breit=.0115):
    """Zwei Träger: vom Gepäck über die Schulter und unter dem Arm zurück."""
    for s in (-1, 1):
        v0 = len(F.p); P = [Vector((.050, .135, .500)), Vector((.060, .092, .545)), Vector((.064, .040, .574)), Vector((.066, -.020, .575)), Vector((.066, -.072, .550))] + [auf(MAN, w, z, .002)[0] for w, z in ((-60, .515), (-50, .470), (-28, .428), (2, .402), (38, .392))] + [Vector((.092, .140, .378))]
        band(F, [Vector((s * p[0], p[1], p[2])) for p in catmull([tuple(p) for p in P], 3)], breit, .0045, [misch(c, c2, .1 + .25 * (i % 2)) for i in range(31)], BR)
def baer(gew, c=BAER, c2=BAER2, hell=BAER3, s=1.0, beine=True):
    """Kuschelbär, schaut nach -Y, Mitte des Bauchs im Ursprung. `gew(teil)` mit kopf, bauch, armL, armR."""
    H = Form(); q = lambda *p: Vector(p) * s; r = lambda *p: tuple(x * s for x in p); fell = lambda k, n=9: [misch(c, c2, k * glatt(.45, 1, i / n)) for i in range(n + 1)]
    H.kugel(q(0, 0, 0), r(.066, .058, .070), fell(.45), 16, 9, gewichte=gew("bauch")); H.kugel(q(0, -.030, -.004), r(.045, .034, .048), hell, 14, 8, gewichte=gew("bauch"))
    k = gew("kopf"); m = q(0, -.006, .112); H.kugel(m, r(.076, .066, .067), fell(.35, 11), 18, 11, gewichte=k)
    for e in (-1, 1):
        H.kugel(m + q(e * .060, .004, .052), r(.030, .017, .030), c, 12, 8, gewichte=k); H.kugel(m + q(e * .060, -.010, .051), r(.019, .009, .019), hell, 10, 6, gewichte=k)
        H.kugel(m + q(e * .030, -.0610, .012), r(.0098, .0070, .0112), DUNKEL, 10, 7, GLANZ, k); H.kugel(m + q(e * .030 - .003, -.0672, .0165), r(.0032, .0022, .0032), WEISS, 6, 4, LICHT, k)
        H.kugel(m + q(e * .046, -.0500, -.012), r(.0125, .0060, .0095), ROSA, 9, 6, gewichte=k)
    H.kugel(m + q(0, -.056, -.016), r(.029, .022, .021), hell, 14, 8, gewichte=k); H.kugel(m + q(0, -.076, -.006), r(.0110, .0070, .0078), DUNKEL, 10, 6, GLANZ, k)
    H.schlauch([m + q(.011 * math.cos(t), -.0765 + .003 * abs(math.cos(t)), -.021 - .0060 * math.sin(t)) for t in (math.pi * i / 6 for i in range(7))], .0018 * s, BAER2, 5, gewichte=k)
    for e, n in ((1, "armL"), (-1, "armR")):
        H.wurst([q(e * .046, -.006, .046), q(e * .078, -.018, .020), q(e * .092, -.030, -.010)], [(.021 * s, .021 * s), (.023 * s, .023 * s), (.016 * s, .016 * s)], c, 9, 3, gewichte=gew(n)); H.kugel(q(e * .092, -.031, -.012), .021 * s, fell(.3, 7), 10, 7, gewichte=gew(n))
        if beine: H.kugel(q(e * .046, -.036, -.052), r(.027, .040, .027), fell(.4, 8), 12, 8, gewichte=gew("bauch")); H.kugel(q(e * .047, -.071, -.050), r(.019, .0085, .020), hell, 10, 6, gewichte=gew("bauch"))
    return H


# ---------------------------------------------------------------- Gesichter: das aus dem Spiel mit Zusätzen
def am_schaedel(F, bau):
    H = Form(); bau(H); von = len(F.p)
    F.p += [A.am_kopf(q) for q in H.p]; F.c += H.c; F.m += H.m; F.w += [{"hals" if k == "brust" else k: g for k, g in w.items()} for w in H.w]; F.f += [tuple(j + von for j in f) for f in H.f]
def gesicht(F, male=None, **anders):
    v = {**E.GESICHTER["A"], **anders}
    def ort(x, z, ab=.001): p = KO.vorn(x, z, v, ab); p.y -= KO.nase(x, z, v); return p
    def fleck(H, mx, mz, um, c, ab=.0012, mat=MATT, innen=None):
        """Flaches Bild auf der Haut aus einem Umriss."""
        H.ringe([[ort(mx + x * k, mz + z * k, h) for x, z in um] for k, h in ((1, -.0006), (.97, ab * .8), (.6, ab), (.04, ab * 1.1))], [c, c, innen or c, innen or c], mat, K)
    def strich(H, l, breit, c, n=14, ab=.0008):
        p = [Vector(q) for q in catmull([(*q, 0) for q in l], max(2, n // (len(l) - 1)))]; m = len(p); R = []
        for i in range(m):
            t = p[min(i + 1, m - 1)] - p[max(i - 1, 0)]; q = Vector((-t.y, t.x)).normalized() * breit * min(1, .15 + 4 * min(i, m - 1 - i) / (m - 1)); o = ort(p[i].x, p[i].y, ab)
            R.append([ort(p[i].x + q.x, p[i].y + q.y, ab), o - Y * .0011, ort(p[i].x - q.x, p[i].y - q.y, ab), o + Y * .004])
        H.ringe(R, c, MATT, K)
    def bau(H):
        KO.gesicht(H, v)
        if male: male(H, ort, fleck, strich)
    am_schaedel(F, bau)
def sternform(r, neig=.3, n=5, tal=.52): return [(math.cos(neig + math.pi * i / n) * r * (1 if i % 2 == 0 else tal), math.sin(neig + math.pi * i / n) * r * (1 if i % 2 == 0 else tal)) for i in range(2 * n)]


@neu("Gesicht", "I")
def sternchen(F):
    def m(H, ort, fleck, strich):
        for e in (-1, 1):
            for x, z, r, c, w in ((.094, 1.520, .0190, farbe("#e08a00"), 1.45), (.066, 1.503, .0115, farbe("#c92a5c"), .9), (.118, 1.548, .0105, farbe("#1583a0"), 1.9)): fleck(H, e * x, z, sternform(r, w if e > 0 else math.pi - w), c, .0018, MATT, misch(c, GELB, .25))
    gesicht(F, m)


@neu("Gesicht", "J")
def marmelade(F):
    def m(H, ort, fleck, strich):
        rot, tief = farbe("#d42342"), farbe("#8e0f2b")
        def klecks(mx, mz, r, saat, dick, lang=1.0):
            rnd = random.Random(saat); ph = rnd.uniform(0, 6); um = [(math.cos(a) * r * lang * (1 + .16 * math.sin(3 * a + ph) + .07 * math.sin(5 * a)), math.sin(a) * r * (1 + .16 * math.sin(3 * a + ph) + .07 * math.sin(5 * a))) for a in (2 * math.pi * i / 22 for i in range(22))]
            H.ringe([[ort(mx + x * k, mz + z * k, h) for x, z in um] for k, h in ((1, -.0008), (.96, dick * .55), (.72, dick), (.4, dick * 1.15), (.04, dick * 1.2))], [tief, rot, rot, misch(rot, WEISS, .12), misch(rot, WEISS, .12)], GLANZ, K)
        klecks(.037, 1.487, .0145, 3, .0030, 1.15); klecks(.060, 1.499, .0080, 5, .0022, 1.3); klecks(.026, 1.462, .0065, 8, .0022); klecks(-.034, 1.478, .0060, 9, .0020); klecks(.078, 1.512, .0040, 2, .0016)
    gesicht(F, m, laecheln=.0105, mund=.0260)


@neu("Gesicht", "K")
def baeckchen(F):
    def m(H, ort, fleck, strich):
        rot = farbe("#d9253a")
        for e in (-1, 1):
            n = 26; R, C = [], []
            for k in (1.0, .86, .68, .48, .26, .03): R.append([ort(e * .092 + math.cos(a) * .031 * k, 1.516 + math.sin(a) * .024 * k, .0010 if k < 1 else .0002) for a in (2 * math.pi * i / n for i in range(n))]); C.append(misch(misch(HAUT, KO.ROUGE, .30), rot, .62 * glatt(1.02, .30, k)))
            H.ringe(R, C, MATT, K)
    gesicht(F, m, wange=.0200, schmal=.12, laecheln=.0110, mund=.0250, nasenrot=.55)


@neu("Gesicht", "L")
def schnurrhaare(F):
    def m(H, ort, fleck, strich):
        c = farbe("#3a2348")
        for e in (-1, 1):
            for z0, z1, l in ((1.522, 1.536, .118), (1.507, 1.509, .122), (1.493, 1.482, .112)): strich(H, [(e * .058, z0), (e * (.058 + l) / 2, (z0 + z1) / 2 + .003), (e * l, z1)], .0030, c, 16)
        z = 1.535; um = umriss([(-.0135, .0065), (0, .0085), (.0135, .0065), (.0060, -.0050), (0, -.0085), (-.0060, -.0050)], 3); fleck(H, 0, z, um, farbe("#e0567c"), .0018, GLANZ, farbe("#f07c9a")); strich(H, [(0, 1.526), (0, 1.516), (0, 1.508)], .0016, c, 8)
    gesicht(F, m)


@neu("Gesicht", "M")
def verschlafen(F):
    """Lider halb zu, Brauen hoch, kleiner Mund: eben erst aufgewacht."""
    def m(H, ort, fleck, strich):
        pass
    gesicht(F, m, oben=11, unten=27, schraeg=-9, laecheln=.0030, mund=.0170, unter=.0085, braue=((.036, 1.682), (.066, 1.698), (.102, 1.676)))


# ---------------------------------------------------------------- Haare
def haarort(w, hoch, r=.236):
    """Ort außen auf den Locken: Winkel von vorn nach links, Höhenwinkel, Abstand. Dazu die Richtung nach außen."""
    n = richtung(w, 90 - hoch); return KOPF + n * r, n
def haargewicht(w): n = "haar_" + A.buendel(w); return {"kopf": .55, n + "1": .45}
def locken_a(**k): return E._locken(**{**dict(saat=8, laenge=1.12, fuelle=.98, rad=.0255, dick=.0185, touren=2.7, dichte=1.1), **k})


@neu("Haare", "I")
def spangen(F):
    """Bunte Klickspangen und zwei Schleifchen, quer durch die Locken gesteckt."""
    am_schaedel(F, locken_a())
    for i, (w, h, c, dreh) in enumerate(((34, 52, TUERKIS, .5), (58, 38, GELB, .2), (-30, 50, BEERE, -.5), (-55, 34, NACHT, -.1), (88, 30, BEERE, .2), (-92, 26, GELB, -.2), (130, 38, TUERKIS, .3), (-140, 36, BEERE3, -.3), (178, 48, GELB, 0))):
        o, n = haarort(w, h, .240); u = n.cross(Z).normalized(); v = u.cross(n); a = u * math.cos(dreh) + v * math.sin(dreh); b = n.cross(a); g = haargewicht(w)
        if i in (0, 2):
            for e in (-1, 1): F.wurst([o, o + a * e * .032 + b * .014, o + a * e * .062, o + a * e * .032 - b * .014, o], [(.005, .005), (.014, .008), (.019, .009), (.014, .008), (.005, .005)], c, 8, 3, gewichte=g, quer=tuple(b))
            F.kugel(o + n * .008, .0150, misch(c, WEISS, .3), 10, 7, GLANZ, g)
        else:
            um = umriss([(-.056, 0), (-.042, .015), (0, .0195), (.040, .015), (.050, 0), (.040, -.015), (0, -.0195), (-.042, -.015)], 3); platte(F, [o + a * x + b * z - n * .5 * x * x / .24 for x, z in um], n, .0055, c, g, GLANZ, .16)
            F.schlauch([o + a * x + n * .0068 for x in (-.032, 0, .030)], (.0042, .0018), misch(c, WEISS, .65), 6, GLANZ, g)


@neu("Haare", "J")
def lockenzopf(F):
    """Ein kleiner Zopf ganz oben, aus dem die Locken wie aus einem Springbrunnen fallen."""
    am_schaedel(F, E._locken(saat=23, laenge=.86, fuelle=.84, rad=.0200, dick=.0165, touren=2.7, dichte=1.0))
    def zopf(H):
        r = random.Random(7); o = A.kopfpunkt(180, 80, .016); c = o + Vector((0, .004, .046)); H.schlauch([c + (X * math.cos(t) + Y * math.sin(t)) * .029 for t in (2 * math.pi * i / 16 for i in range(17))], .0115, BEERE, 8, gewichte=K); H.kugel(c + Vector((0, -.040, .004)), .0150, MOND, 12, 8, GLANZ, K)
        for i in range(19):
            w = i * 2.4; weit = .030 + .062 * math.sqrt((i + .5) / 19); d = X * math.cos(w) + Y * math.sin(w); g = math.degrees(math.atan2(d.x, -d.y))
            E.feine_locke(H, r, [o + d * .010, c + d * .012, c + Z * .088 + d * weit * .8, c + Z * .080 + d * weit * 1.7, c + d * weit * 1.9 - Z * (.020 + .045 * r.random())], .0185, 2.3, .0175, r.uniform(-.1, .16), dreh=1 if i % 2 else -1, gew="haar_" + A.buendel(g), frei=.30)
    am_schaedel(F, zopf)


@neu("Haare", "K")
def stirnband(F):
    """Breites weiches Stirnband mit großer Schleife, darüber und darunter quellen die Locken hervor."""
    am_schaedel(F, locken_a(saat=11, laenge=1.05)); ra = lambda w: rand(w, 47, 66, 96)
    B = [(haube(w, ra(w), -.034 + .022 * VORN(w) ** 3), richtung(w, ra(w))) for w in (360 * i / 56 for i in range(57))]; R, C = [], []
    for i, (p, r) in enumerate(B):
        t = (B[(i + 1) % 56][0] - B[(i - 1) % 56][0]).normalized(); q = t.cross(r).normalized(); R.append([p + r * y * (.0105 + .0018 * math.sin(i * 1.3)) + q * x * .0400 for x, y in (ecke(2 * math.pi * k / 14, 2.6) for k in range(14))])
        for k in range(14): C.append(misch(farbe("#1f9aa6"), WEISS, .80) if (i + k) % 7 == 0 and k in (2, 3, 4, 5) else misch(farbe("#1f9aa6"), farbe("#0f5a68"), .12 + .28 * max(0, math.sin(i * 1.3 + k))))
    F.ringe(R, C, MATT, K, deckel=(False, False))
    o = haube(34, ra(34), .012); n = richtung(34, ra(34)); u = n.cross(Z).normalized(); v = u.cross(n); u = (u * .94 + v * .34).normalized(); v = n.cross(u); c2 = farbe("#157482")
    for e in (-1, 1):
        F.wurst([o, o + u * e * .032 + n * .010, o + u * e * .074 + n * .014, o + u * e * .092 + n * .006], [(.012, .010), (.028, .018), (.040, .020), (.030, .012)], [c2, farbe("#1f9aa6"), farbe("#2fb0ba"), farbe("#1f9aa6")], 12, 4, gewichte=K, quer=tuple(v))
        F.wurst([o, o + u * e * .024 - v * .040, o + u * e * .038 - v * .080], [(.010, .005), (.018, .006), (.022, .005)], [c2, TUERKIS, c2], 8, 3, gewichte=K, quer=tuple(u))
    F.kugel(o + n * .014, (.019, .019, .019), c2, 12, 8, gewichte=K)


@neu("Haare", "L")
def gaensebluemchen(F):
    am_schaedel(F, locken_a(saat=15, fuelle=1.02)); rnd = random.Random(6); weiss, rosa = farbe("#fffdf6"), farbe("#f8c9d4")
    for w, h, r in ((-14, 57, .031), (22, 53, .036), (50, 44, .027), (-46, 45, .034), (80, 48, .032), (-80, 33, .028), (68, 12, .027), (-66, 6, .030), (110, 25, .034), (-116, 50, .033), (142, 52, .030), (-150, 24, .034), (168, 14, .029), (122, -4, .028), (-125, -2, .027), (180, 66, .033)):
        o, n = haarort(w, h, .246); u = n.cross(Z).normalized(); v = u.cross(n); g = haargewicht(w); d0 = rnd.uniform(0, 1); z = 11
        for i in range(z):
            a = d0 + 2 * math.pi * i / z; d = u * math.cos(a) + v * math.sin(a); F.schlauch([o + d * r * .22, o + d * r * .62 + n * .004, o + d * r * .92 + n * .002, o + d * r * 1.04 - n * .002], [(r * .10, .0020), (r * .20, .0028), (r * .17, .0024), (r * .05, .0010)], [misch(weiss, rosa, .5), weiss, weiss, rosa], 6, gewichte=g, quer=tuple(n.cross(d)))
        F.kugel(o + n * .003, (r * .34,) * 3, [misch(GELB, GELB2, .1 + .5 * (i % 2)) for i in range(7)], 10, 6, gewichte=g)


# ---------------------------------------------------------------- Kopfschmuck
@neu("Kopfschmuck", "I")
def karton(F):
    """Astronautenhelm aus einem Umzugskarton: rundes Fenster, Klebeband, bemalte Knöpfe und eine Antenne aus einem Strohhalm."""
    o = KOPF + Vector((0, .020, .040)); b, vorn, hinten = .270, -.118, .248; n = 48
    def arc(u, f=1.0, ab=0.0): a = math.radians(222 - 264 * u); x, z = ecke(a, 7); return x * (b * f + ab), z * (b * f + ab)
    def P(u, v, ab=0.0): x, z = arc(u, 1 - .012 * math.sin(math.pi * v), ab); return o + Vector((x, vorn + (hinten - vorn) * v, z))
    riss = lambda u, v: .30 + .10 * (int(u * 40 + 3 * math.sin(v * 9)) % 3 == 0) + .22 * glatt(.10, 0, v) + .22 * glatt(.90, 1, v)
    F.tuch(P, lambda u, v: misch(PAPPE, PAPPE2, riss(u, v)), n, 12, .011, MATT, lambda u, v: K)
    unten = arc(0)[1]; mitte = o + Vector((0, hinten, unten + .02))
    F.tuch(lambda u, v: mitte + (P(u, 1) - mitte) * max(v, .02), lambda u, v: misch(PAPPE, PAPPE2, .10 + .25 * glatt(.85, 1, v)), n, 5, .010, MATT, lambda u, v: K)
    # Vorderseite mit Fenster
    fx, fz, r = 0, -.050, .200
    def loch(u, k=0.0): x, z = arc(u); a = math.atan2(z - fz, x - fx); return o + Vector((fx + math.cos(a) * (r + k), vorn, fz + math.sin(a) * (r + k)))
    F.tuch(lambda u, v: loch(u).lerp(P(u, 0), v), lambda u, v: misch(PAPPE, PAPPE2, .30 if v > .9 else .06), n, 4, .010, MATT, lambda u, v: K)
    F.schlauch([loch(i / n, .008) - Y * .004 for i in range(n + 1)], (.0190, .0125), [misch(SILBER, WEISS, .25 + .25 * (i % 4 == 0)) for i in range(n + 1)], 10, GLANZ, K, quer=(0, 1, 0))
    for v in (0, 1): F.schlauch([P(i / n, v, .002) for i in range(n + 1)], .0085, PAPPE3, 7, gewichte=K)
    F.schlauch([P(0, i / 10) for i in range(11)], .0075, PAPPE3, 6, gewichte=K); F.schlauch([P(1, i / 10) for i in range(11)], .0075, PAPPE3, 6, gewichte=K)
    # Klebeband oben längs und hinten, darauf gemalte Zeichen
    band_ = lambda u0, u1, v0, v1, c, ab=.008: F.tuch(lambda u, v: P(u0 + (u1 - u0) * u, v0 + (v1 - v0) * v, ab), c, 4, 14, .003, GLANZ, lambda u, v: K)
    band_(.465, .535, .0, 1.0, misch(SILBER, WEISS, .35)); band_(.10, .165, .0, 1.0, BEERE); band_(.835, .90, .0, 1.0, BEERE)
    for e in (-1, 1):       # Seiten: Knöpfe und Mond, Ohrscheiben
        S = lambda x, z, ab, e=e: o + Vector((e * (b + .006 + ab), .010 + x, .030 + z))
        if e > 0: sichel(F, S, 0, .010, .072, -.3, MOND, K, .008, -.004); stern(F, S, .075, .055, .024, .3, WEISS, K); stern(F, S, -.085, -.045, .018, .9, WEISS, K)
        else:
            stern(F, S, -.02, .02, .062, .3, MOND, K, .009)
            for x, c in ((-.10, TUERKIS), (.075, BEERE), (.12, GELB)): drehteil(F, S(x, -.075, -.004), X * e, ((0, .019), (.010, .019), (.014, .013), (.014, .001)), c, GLANZ, K, 16)
    for x, c in ((-.205, TUERKIS), (.205, BEERE)): drehteil(F, o + Vector((x, vorn - .003, .200)), -Y, ((0, .025), (.010, .025), (.015, .018), (.015, .001)), c, GLANZ, K, 18)
    a = o + Vector((.150, .060, b - .004)); q = [a, a + Vector((.006, 0, .060)), a + Vector((.022, .004, .125))]
    F.schlauch(q, .0088, [WEISS, BEERE, WEISS], 9, GLANZ, K); drehteil(F, a, Z, ((-.002, .026), (.008, .024), (.014, .010)), misch(SILBER, WEISS, .3), GLANZ, K, 14); F.kugel(q[-1] + Z * .012, .0240, GELB, 14, 9, GLANZ, K)


@neu("Kopfschmuck", "J")
def hasenkapuze(F):
    """Kuschelige Kapuze mit langen Hasenohren, eins knickt ab. Die Ohren schwingen."""
    c, c2 = farbe("#e88fa8"), farbe("#a84a6c"); m = 64; ra = lambda w: rand(w, 53, 90, 118); eng = lambda a: -.050 * glatt(62, 116, a)
    P = lambda u, v: haube(360 * u + 180, .5 + (ra(360 * u + 180) - .5) * v, .012 + eng(ra(360 * u + 180) * v) + .0030 * math.sin(math.radians(360 * u * 9) + v * 6) * glatt(.2, .6, v))
    R = [[P(j / m, v) for j in range(m)] for v in (i / 12 for i in range(13))]
    F.ringe(R + [[KOPF + (q - KOPF) * .95 for q in R[-1]]], [misch(c, c2, .04 + .30 * max(0, -math.sin(math.radians(360 * j / m * 9) + i / 2)) * glatt(.2, .6, i / 12)) for i in range(14) for j in range(m)], MATT, K, deckel=(True, False))
    # Plüschrand
    B = [(haube(w, ra(w) - 1, .012 + eng(ra(w))), richtung(w, ra(w))) for w in (360 * i / 60 for i in range(61))]; RI = []
    for i, (p, r) in enumerate(B): t = (B[(i + 1) % 60][0] - B[(i - 1) % 60][0]).normalized(); q = t.cross(r).normalized(); f = 1 + .14 * (i % 2) - .05 * (i % 3); RI.append([p + r * math.cos(a) * .0170 * f + q * math.sin(a) * .0230 * f for a in (2 * math.pi * k / 9 for k in range(9))])
    F.ringe(RI, [misch(WEISS, c, .12 + .30 * (i % 2)) for i in range(61)], MATT, K, deckel=(False, False))
    F.schlauch([haube(w, a, .0155 + eng(a)) for w, a in [(0, 48 - 8 * i) for i in range(6)] + [(180, 8 * i + 2) for i in range(1, 13)]], .0035, c2, 6, gewichte=K)
    for s, nm in ((1, "l"), (-1, "r")):
        J = KETTEN["hase_" + nm][0]; q = [J[0] - Z * .018, J[0].lerp(J[1], .55), J[1] + Z * .004, J[2]] if s > 0 else [J[0] - Z * .018, J[0].lerp(J[1], .60), J[1] + Vector((-.012, -.008, .022)), J[1] + Vector((-.062, -.026, .010)), J[1] + Vector((-.092, -.040, -.052))]
        d = [(.026, .018), (.050, .024), (.054, .024), (.016, .010)] if s > 0 else [(.026, .018), (.050, .024), (.052, .024), (.047, .021), (.016, .010)]
        Q = catmull([(*b, *x) for b, x in zip(q, d)], 5); W = [haengt(p[:3], "hase_" + nm) if s > 0 or i < 11 else {"hase_r2": 1} for i, p in enumerate(Q)]; W[0] = K
        F.schlauch([p[:3] for p in Q], [p[3:] for p in Q], c, 14, gewichte=W, quer=(1, 0, 0) if s > 0 else (.75, -.6, .2))
        vor = [Vector(p[:3]) for p in Q[2:-2]]; no = []
        for i, p in enumerate(vor):
            t = (vor[min(i + 1, len(vor) - 1)] - vor[max(i - 1, 0)]).normalized(); u = Vector((1, 0, 0) if s > 0 else (.75, -.6, .2)); u = (u - t * u.dot(t)).normalized(); n = u.cross(t); n = n if n.y < 0 else -n; no.append(p + n * (Q[i + 2][4] * .80))
        L = len(no); F.schlauch(no, [(Q[i + 2][3] * .62 * min(1, .35 + 3 * min(i, L - 1 - i) / L), .0065) for i in range(L)], farbe("#fbd9df"), 9, gewichte=W[2:-2], quer=(1, 0, 0) if s > 0 else (.75, -.6, .2))


# ---------------------------------------------------------------- Oberteile
@neu("Oberteil", "I")
def schlafanzug(F):
    """Weiches Schlafanzugoberteil mit Sternen, Kragen und heller Paspel."""
    v0 = len(F.p); f = schnitt(.005, .262, .002, .006); c, c2 = farbe("#5f82d8"), farbe("#34509c"); fal = lambda w, z: .018 * math.sin(w * 5 + z * 24) * glatt(.42, .28, z)
    rumpf(F, f, lambda w, z, t: misch(c, c2, .06 + .55 * max(0, -math.sin(w * 5 + z * 24)) * glatt(.42, .28, z)), LEER, fal, je=3, seg=34); saum(F, f, .267, .0050, CREME, LEER, n=40, hoch=0, hoehe=.0070); P = flach(f)
    F.tuch(lambda u, v: P((u - .5) * .040, .268 + .258 * v, .0042), lambda u, v: misch(c, c2, .22), 6, 12, .006); F.schlauch([P(-.020, .268 + .258 * i / 14, .0068) for i in range(15)], .0030, CREME, 6)
    for z in (.300, .356, .412, .468): knopf(F, f, -90, z, .0115, CREME, LEER, hoch=.0070)
    for i, (w, z, r) in enumerate(((-52, .330, .0215), (-128, .352, .0190), (-55, .428, .0165), (-122, .448, .0200), (-86 + 180, .400, .0230), (52, .330, .0195), (130, .330, .0205), (128, .452, .0165), (54, .462, .0175), (0, .350, .0200), (180, .345, .0185), (92, .315, .0150))): stern(F, lambda x, y, ab, w=w, z=z: auf(f, w + math.degrees(x / .125), z + y, ab)[0], 0, 0, r, .3 + i * 1.1, GELB if i % 3 else WEISS, BR, .0060)
    P2 = lambda x, z, ab: P(x, z, ab)       # Brusttasche mit Mond
    F.tuch(lambda u, v: P(.060 + (u - .5) * .052, .372 + .048 * v, .0045), lambda u, v: CREME if v > .86 else misch(c, c2, .30), 8, 7, .006); sichel(F, P2, .058, .393, .0165, -.35, MOND, BR, .0085, .002, n=14)
    for s in (-1, 1):       # Bubikragen, über die Schulter gelegt
        def Q(u, v): w = math.radians(-90 + s * (6 + 168 * u)); r = .067 + .036 * v * (1 - .35 * u); return Vector((math.cos(w) * r * 1.08, .001 + math.sin(w) * r, .553 - .020 * v ** 1.4 - .006 * math.sin(math.pi * u) * v - .010 * v * glatt(.3, 0, u)))
        F.tuch(Q, lambda u, v: CREME if v > .84 or u < .05 else misch(c, c2, .35), 16, 6, .007)
    am_rumpf(F, v0); v0 = len(F.p); welle = lambda w, t: math.sin(t * 40 + math.cos(w) * 1.6)
    aermel(F, [.036, .053, .056, .051, .050, .049, .050], lambda w, t: misch(c, c2, .06 + .50 * max(0, -welle(w, t)) * glatt(.3, .55, t)), .76, lambda w, t: .042 * welle(w, t) * glatt(.3, .55, t) * glatt(1, .85, t), 4, 18); buendchen(F, .76, .0490, .0052, .0090, CREME, 22)
    for t, w, r in ((.35, 200, .0150), (.75, 160, .0140), (.62, 330, .0140)):
        m = a0 + R1 * t; q = R1.cross(Y).normalized(); q2 = R1.cross(q).normalized(); a = math.radians(w); n = q * math.cos(a) + q2 * math.sin(a); u = R1.normalized(); v = n.cross(u); stern(F, lambda x, z, ab: m + n * (.0545 + ab - (x * x + z * z) * 6) + u * x + v * z, 0, 0, r, .4, MOND, O, .0055)
    F.spiegeln(v0, len(F.p))


@neu("Oberteil", "J")
def ringelshirt(F):
    """Ringelshirt mit doppelten Rüschen an den kurzen Ärmeln und einer Rüsche am Saum."""
    v0 = len(F.p); f = schnitt(.003, .272, 0, .003); breit = .0315; c = (CREME, BEERE); R, C = [], []; Q = sorted(catmull([tuple(q) for q in f], 8)); seg = 34
    def ring(z):
        i = next((k for k in range(1, len(Q)) if Q[k][0] >= z), len(Q) - 1); t = min(1, max(0, (z - Q[i - 1][0]) / max(1e-6, Q[i][0] - Q[i - 1][0]))); _, rx, ry, cy = (a + (b - a) * t for a, b in zip(Q[i - 1], Q[i]))
        return [(x * rx * (1 + .016 * math.sin(w * 5 + z * 20) * glatt(.42, .28, z)), cy + y * ry * (1 + .016 * math.sin(w * 5 + z * 20) * glatt(.42, .28, z)), z) for w in (2 * math.pi * j / seg for j in range(seg)) for x, y in (ecke(w, 2.3),)]
    kanten = [Q[0][0]] + [z for z in (.272 + breit * k for k in range(1, 9)) if z < Q[-1][0] - .006] + [Q[-1][0]]
    for k, (z0, z1) in enumerate(zip(kanten, kanten[1:])):
        for u in (.01, .34, .67, .99): R.append(ring(z0 + (z1 - z0) * u)); C.append(misch(c[k % 2], (CREME2, BEERE2)[k % 2], .10 if .1 < u < .9 else .22))
    F.ringe(R, C, MATT, BR); n = 72; RU = []
    for r, z, w in ((.985, .286, .2), (1.02, .270, .6), (1.075, .250, 1), (1.055, .250, 1), (.97, .272, .3)): RU.append([(math.sin(a) * .152 * r * (1 + .035 * w * math.sin(a * 14)), -.005 - math.cos(a) * .141 * r * (1 + .035 * w * math.sin(a * 14)), z + .004 * w * math.sin(a * 14 + .8)) for a in (2 * math.pi * i / n for i in range(n))])
    F.ringe(RU, [BEERE3, BEERE3, misch(BEERE3, WEISS, .35), BEERE, BEERE], MATT, BR, deckel=(False, False))
    F.schlauch([Vector((math.sin(t) * .073, -.001 - math.cos(t) * .068, .544 - .006 * math.cos(t))) for t in (2 * math.pi * k / 24 for k in range(25))], .0095, BEERE, 7, gewichte=BR); P = flach(f)
    herz = herzform(.040, 28); F.ringe([[P(x * k, .418 + z * k, h) for x, z in herz] for k, h in ((1, -.002), (1, .0060), (.88, .0085), (.5, .0105), (.05, .0110))], [GELB2, GELB, MOND, MOND, MOND], GLANZ)
    am_rumpf(F, v0); v0 = len(F.p); e1 = R1.normalized(); quer = e1.cross(Y).normalized(); bahn = [a0 + Vector((-.050, 0, .010)), a0 + Vector((-.026, 0, .010)), a0 + Vector((-.002, 0, .004)), a0 + R1 * .20, a0 + R1 * .42, a0 + R1 * .56]
    F.schlauch([bahn[i // 2] if i % 2 == 0 else bahn[i // 2].lerp(bahn[min(5, i // 2 + 1)], .92) for i in range(11)], [(.036, .051, .051, .058, .058, .060, .060, .057, .057, .046, .046)[i] for i in range(11)], [c[(i // 2) % 2] for i in range(11)], 18, gewichte=[{"brust": .8, "oberarm.L": .2}, *[{"brust": .5, "oberarm.L": .5}] * 2, *[{"brust": .2, "oberarm.L": .8}] * 2, *[O] * 6])
    A.ruesche(F, a0 + R1 * .40, e1, quer, .055, .078, .036, O, 9, BEERE3); A.ruesche(F, a0 + R1 * .56, e1, quer, .044, .070, .036, O, 9, CREME); F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Unterteile
def herzflicken(F, Q, w, z, r, c, c2, dreh=0.0):
    v0 = len(F.p); h = [(x * math.cos(dreh) - y * math.sin(dreh), x * math.sin(dreh) + y * math.cos(dreh)) for x, y in herzform(r, 30)]; P = lambda x, y, ab: Q(w + math.degrees(x / .082), z + y, ab)
    F.ringe([[P(x * k, y * k, ab) for x, y in h] for k, ab in ((1, -.004), (1, .0050), (.86, .0072), (.45, .0082), (.05, .0084))], [c2, c, c, misch(c, WEISS, .12), misch(c, WEISS, .12)])
    for i in range(0, 30, 2): x, y = h[i]; F.schlauch([P(x * .84, y * .84, .0085), P(x * 1.12, y * 1.12, .0035)], .0017, WEISS, 4)
    F.w[v0:] = [beingewicht(p.z) for p in F.p[v0:]]


@neu("Unterteil", "I")
def cordhose(F):
    """Weite Cordhose mit Rippen, breitem Umschlag und je einem Herz auf dem Knie."""
    becken(F, KARAMELL, KARAMELL2); v0 = len(F.p); form = [(.318, .070, .088), (.285, .075, .092), (.245, .077, .088), (.205, .076, .084), (.172, .077, .084), (.140, .078, .084), (.112, .077, .083), (.098, .076, .082)]; n = 16
    rip = lambda w: math.cos(w * n); fal = lambda w, t: .012 * rip(w) + .022 * math.sin(t * 17 + math.cos(w) * 2) * glatt(.25, .6, t)
    bein(F, form, lambda w, t: misch(misch(KARAMELL, WEISS, .10 * max(0, rip(w))), KARAMELL2, .55 * max(0, -rip(w)) + .20 * max(0, -math.sin(t * 17 + math.cos(w) * 2)) * glatt(.25, .6, t)), fal, 3, 64)
    ringnaht(F, (.068, .004, .108), (0, 0, 1), (.0830, .0775), .0065, misch(KARAMELL, CREME, .55), {"unterschenkel.L": 1}, 28, hoch=.0190); ringnaht(F, (.068, .004, .121), (0, 0, 1), (.0855, .0800), .0040, KARAMELL2, {"unterschenkel.L": 1}, 28, hoch=.0025)
    F.spiegeln(v0, len(F.p)); Q = am_bein(form); herzflicken(F, Q, 6, .178, .036, BEERE, BEERE2, .12); v0 = len(F.p); herzflicken(F, Q, 4, .172, .036, TUERKIS, farbe("#1e7f8c"), -.18); nach_rechts(F, v0)


@neu("Unterteil", "J")
def tuell(F):
    """Drei Lagen Tüll über einer Ringelhose, jede Lage tiefer und weiter als die vorige."""
    c, c2 = farbe("#6a52c4"), farbe("#40308a"); becken(F, c, c2); v0 = len(F.p); form = [(.318, .068, .086), (.285, .070, .084), (.245, .067, .076), (.205, .063, .070), (.172, .061, .067), (.140, .060, .065), (.112, .060, .064), (.092, .058, .062)]
    bein(F, form, lambda w, t: misch(c, CREME, .75) if int(t * 11) % 2 else c, lambda w, t: .018 * math.sin(t * 22 + math.cos(w) * 2), 6, 24); ringnaht(F, (.068, .004, .095), (0, 0, 1), (.0635, .0595), .0060, BEERE3, {"unterschenkel.L": 1}, 26, hoch=.0100); F.spiegeln(v0, len(F.p)); v0 = len(F.p)
    lagen = ((.246, .188, .192, .278, farbe("#ea6f9c"), farbe("#b83a70"), 15, 0), (.220, .204, .212, .268, farbe("#d9548f"), farbe("#9a2c66"), 17, 1.1), (.192, .214, .226, .258, farbe("#8f63d6"), farbe("#5a3a9e"), 19, 2.3)); n = 114
    for z1, rx, ry, z0, hell, tief, wellen, ph in lagen:
        R, C = [], []
        for t, innen in ((0, 0), (.35, 0), (.7, 0), (.9, 0), (1, 0), (.985, 1), (.5, 1)):
            ring = []
            for i in range(n):
                a = 2 * math.pi * i / n; s = math.sin(a * wellen + ph) + .35 * math.sin(a * 7 + ph * 2); f = 1 + .060 * t ** 1.3 * s - .018 * innen; r = glatt(-.25, 1, t); r = (r - glatt(-.25, 1, 0)) / (1 - glatt(-.25, 1, 0))
                ring.append(Vector((math.cos(a) * (.128 + (rx - .128) * r) * f, math.sin(a) * (.118 + (ry - .118) * r) * f, z0 + .020 - (z0 + .020 - z1) * t ** 1.25 + .007 * t * math.sin(a * wellen + ph + 1.2)))); C.append(misch(tief if innen else misch(hell, WEISS, .40 if t == 1 else 0), tief, .42 * max(0, -s) * t))
            R.append(ring)
        F.ringe(R, C, MATT, BR, deckel=(False, False))
    for i in range(16): a = 2.4 * i; l = lagen[i % 3]; t = .8; F.kugel((math.cos(a) * (.120 + (l[1] - .116) * .90), math.sin(a) * (.112 + (l[2] - .108) * .90), l[3] + .020 - (l[3] + .020 - l[0]) * .72), .0062, (MOND, WEISS)[i % 2], 7, 5, GLANZ, BR)
    F.w[v0:] = [rumpfgewicht(p) for p in F.p[v0:]]


# ---------------------------------------------------------------- Schuhe, nur links gebaut
@neu("Schuhe", "I")
def gummistiefel(F):
    c, c2, so = farbe("#1c5fae"), farbe("#123a74"), farbe("#f5efe0"); US = {"unterschenkel.L": 1}
    prof = [(.062, .030, .072), (.050, .050, .092), (.018, .056, .094), (-.018, .057, .088), (-.052, .060, .080), (-.090, .060, .073), (-.120, .048, .057), (-.138, .018, .036)]
    schuhleib(F, SX, prof, lambda y, s: misch(misch(c, WEISS, .12 * s), c2, .55 * (1 - s) ** 2), S, [(0, -.003, GELB2), (.005, .004, GELB), (.020, .004, GELB), (.024, -.002, GELB2)], 2, 18, .014, GLANZ)
    rohr(F, [(SX, .008, .055), (SX, .008, .072), (SX, .007, .092), (SX, .006, .118), (SX, .006, .134)], [(.054, .055), (.051, .051), (.049, .048), (.049, .048), (.050, .049)], lambda w, t: misch(c, c2, .30 * max(0, -math.sin(t * 13))), [S, SB, SB, US, US], lambda w, t: .015 * math.sin(t * 13), 4, 20, mat=GLANZ); ringnaht(F, (SX, .006, .134), (0, 0, 1), (.0500, .0490), .0050, GELB, US, 24, GLANZ, .0070)
    F.wurst([(SX + .058, -.055, .024), (SX + .050, -.105, .026), (SX, -.142, .026), (SX - .050, -.105, .026), (SX - .058, -.055, .024)], (.0075, .0105), GELB, 8, 4, GLANZ, S, quer=(0, 0, 1))
    def oben(x, z, ab): y = -.082 - z; q = max(0, 1 - (x / .062) ** 2); return Vector((SX + x, y, .014 + (.0605 + .24 * (y + .082) * .35) * q ** .42 + ab))
    stern(F, oben, 0, 0, .0270, math.pi / 2, MOND, S, .0055, mat=GLANZ)
    for e in (1, -1):
        s = lambda x, z, ab, e=e: Vector((SX + e * (.0555 + ab - (x * x) * 2.2), .012 + x, .054 + z)); stern(F, s, 0, 0, .0200, .3, WEISS, S, .0050, mat=GLANZ); stern(F, s, -.036, .004, .0110, .9, MOND, S, .0055, mat=GLANZ)


@neu("Schuhe", "J")
def fluegelschuh(F):
    """Schnürstiefelchen aus weichem Leder, außen an der Ferse kleine Flügel."""
    c, c2, he = farbe("#a8602a"), farbe("#6a3514"), farbe("#f6e6c4"); US = {"unterschenkel.L": 1}
    prof = [(.060, .030, .076), (.048, .048, .098), (.014, .052, .100), (-.020, .053, .090), (-.054, .057, .077), (-.090, .056, .067), (-.118, .043, .053), (-.131, .015, .036)]
    schuhleib(F, SX, prof, lambda y, s: misch(misch(c, WEISS, .16 * s), c2, .55 * (1 - s) ** 2 + (.35 if y < -.092 else 0)), S, [(0, -.003, c2), (.005, .003, he), (.018, .003, he), (.022, -.003, c2)], 2, 18, .013, GLANZ)
    rohr(F, [(SX, .009, .070), (SX, .008, .092), (SX, .007, .112), (SX, .006, .126)], [(.050, .051), (.048, .047), (.047, .046), (.048, .047)], lambda w, t: misch(c, c2, .12), [S, SB, US, US], None, 2, 18, mat=GLANZ); ringnaht(F, (SX, .006, .127), (0, 0, 1), (.0475, .0465), .0065, he, US, 22, hoch=.0085)
    st = [(-.074, .0755), (-.058, .0800), (-.042, .0870), (-.027, .0960)]; schnuerung(F, SX, st, .019, he, S, .0032)
    for y, z in st:
        for e in (-1, 1): F.kugel((SX + e * .020, y, z - .004), .0042, MOND, 7, 5, GLANZ, S)
    for e in (1, -1): F.schlauch([(SX, -.032, .102), (SX + e * .020, -.040, .117), (SX + e * .036, -.047, .102), (SX + e * .016, -.044, .096), (SX, -.032, .102)], .0042, he, 6, gewichte=S)
    # Flügel: drei Lagen Federn, die nach hinten oben auffächern
    o = Vector((SX + .046, .018, .050)); aus = Vector((.62, .60, .30)).normalized(); hoch = Vector((-.05, .12, 1)); hoch = (hoch - aus * hoch.dot(aus)).normalized(); n = aus.cross(hoch)
    for i, (w, l, b) in enumerate(((66, .074, .0135), (46, .094, .0150), (26, .104, .0155), (6, .094, .0145), (-14, .070, .0125))):
        a = math.radians(w); d = aus * math.cos(a) + hoch * math.sin(a); q = o + d * .004 + n * .0016 * i
        F.wurst([q, q + d * l * .40, q + d * l * .78 + hoch * .004, q + d * l + hoch * .010], [(b * .55, .0050), (b, .0062), (b * .85, .0050), (.0030, .0020)], [misch(he, SILBER, .25), WEISS, WEISS, misch(MOND, WEISS, .3)], 9, 4, gewichte=S, quer=tuple(n.cross(d)))
    for w, l in ((52, .040), (24, .046), (-2, .040)): a = math.radians(w); d = aus * math.cos(a) + hoch * math.sin(a); F.wurst([o + n * e * .006 + d * .002 for e in (1,)] + [o + n * .0085 + d * l * .6, o + n * .0060 + d * l], [(.007, .005), (.0100, .0055), (.0030, .0020)], misch(WEISS, HIMMEL, .22), 8, 3, gewichte=S, quer=tuple(n.cross(d)))
    drehteil(F, o + n * .004 - aus * .003, aus, ((-.004, .012), (.006, .012), (.010, .008), (.011, .001)), MOND, GLANZ, S, 14)


# ---------------------------------------------------------------- Spielzeug
@neu("Waffe", "I")
def topfdeckel(F):
    """Zwei Topfdeckel als Becken, in jeder Hand einer am Griff."""
    v0 = len(F.p); f = Vector((-FAUST.x, FAUST.y, FAUST.z)); ri = Vector((1, -.10, .10)).normalized(); m = f + ri * .040
    r = .108; prof = [(-.006, r * .97), (-.009, r), (-.003, r * 1.03), (.003, r * 1.02), (.005, r * .93), (.0085, r * .91), (.020, r * .74), (.029, r * .48), (.033, r * .22), (.034, .002)]
    st, st2 = farbe("#dbe2ec"), farbe("#8593ab"); drehteil(F, m, ri, prof, [st2, st, WEISS, st, st2, st, st, misch(st, WEISS, .5), st, st], GLANZ, HL, 32); drehteil(F, m, ri, [(-.008, r * .98), (-.002, r * .8), (.012, r * .55), (.020, .002)], [st2, misch(st2, st, .4), misch(st2, st, .4), st2], GLANZ, HL, 32)
    ri, u, v = rahmen(ri); reifen(F, m + ri * .0125, u, v, r * .84, .0028, BEERE, HL, n=32); P = lambda x, z, ab: m + ri * (.0335 - (x * x + z * z) * 2.6 + ab) + Y * x + Z * z; sichel(F, P, 0, 0, .042, -.35, MOND, HL, .0060, -.004, n=18)
    drehteil(F, f - ri * .010, ri, ((0, .008), (.004, .013), (.020, .0115), (.038, .009), (.060, .013)), [BEERE2, BEERE, BEERE, BEERE, st2], GLANZ, HL, 12); F.spiegeln(v0, len(F.p))


@neu("Waffe", "J")
def spieluhr(F):
    """Spieluhr am Tragegriff: bemaltes Holzkästchen, goldene Ecken, Kurbel mit roter Kugel."""
    o = FAUST + Vector((-.014, 0, -.092)); b, t, h = .098, .104, .094; g = WH; holz, holz2 = farbe("#3f63b8"), farbe("#26397c")
    F.kasten(o, (b, t, h), holz, .010, GLANZ, g)
    for z in (-1, 1): F.kasten(o + Z * z * h * .5, (b * 1.10, t * 1.09, .014), GOLD2 if z < 0 else MOND, .005, GLANZ, g)
    F.schlauch(bez([o + Y * -.040 + Z * .050, o + Y * -.046 + Z * .100, o + Vector((.014, 0, .092)) + Z * .010, o + Y * .046 + Z * .100, o + Y * .040 + Z * .050], 15), .0068, [HOLZ, HOLZ2] * 7 + [HOLZ], 8, GLANZ, g)
    for sx in (-1, 1):
        for sy in (-1, 1): F.schlauch([o + Vector((sx * b * .49, sy * t * .49, z)) for z in (-h * .47, h * .47)], .0060, MOND, 7, GLANZ, g)
    a = lambda x, z, ab: o + Vector((x, -t * .5 - ab, z)); sichel(F, a, 0, 0, .031, -.35, MOND, g, .0060, -.003, n=18); stern(F, a, .026, .020, .0100, .3, WEISS, g); stern(F, a, -.030, -.024, .0080, .8, BEERE3, g)
    k = o - X * b * .5 + Z * .004; drehteil(F, k, -X, ((0, .021), (.006, .020), (.009, .012), (.018, .008), (.020, .006)), GOLD2, GLANZ, g, 16); q = k - X * .018
    F.schlauch([q, q + Vector((-.004, -.022, .018)), q + Vector((-.004, -.040, .034))], (.0060, .0042), MOND, 8, GLANZ, g); q = q + Vector((-.004, -.040, .034)); F.schlauch([q + X * .004, q - X * .026], .0042, GOLD2, 7, GLANZ, g); F.kugel(q - X * .030, .0135, ROT, 12, 8, GLANZ, g)
    for e, c in ((1, BEERE3), (-1, TUERKIS)):       # Noten hinten
        p = o + Vector((e * .022, t * .5 + .002, -.012)); F.kugel(p, (.0105, .0045, .0080), c, 10, 6, GLANZ, g); F.schlauch([p + X * .008, p + X * .008 + Z * .034, p + X * (.018 if e < 0 else -.0) + X * .008 + Z * .026], .0028, c, 6, GLANZ, g)


# ---------------------------------------------------------------- Rücken
@neu("Ruecken", "I")
def schmusedecke(F):
    """Schmusedecke als Umhang: Flickenmuster, breite Satinkante, vorn verknotet."""
    m, n = 48, 30; fl = [farbe("#3f6fc4"), farbe("#d99a2e"), farbe("#c9486e"), farbe("#3f9c7a"), farbe("#7450bc")]; satin = farbe("#e8c48c")
    def P(u, v):
        q = 2 * u - 1; w = q * math.radians(112 - 46 * glatt(0, .30, v) + 2 * v); z = .562 - .024 * abs(q) * (1 - v) - .062 * glatt(0, .25, v) - .335 * v ** 1.06
        rx = .082 + .072 * glatt(0, .24, v) + .115 * v; ry = .080 + .062 * glatt(0, .24, v) + .125 * v; f = 1 + .055 * glatt(.12, .8, v) * math.sin(q * 11 + .6)
        return Vector((math.sin(w) * rx * f, .004 + math.cos(w) * ry * f, z + .006 * v * math.sin(q * 11)))
    def col(u, v):
        if min(u, 1 - u) < .045 or v > .945: return misch(satin, CREME2, .25 * (int((u + v) * 60) % 2))
        a, b = (u - .045) / .91 * 6, v / .945 * 6; i, j = int(a), int(b); c = fl[(i * 2 + j * 3) % 5]; return misch(c, WEISS, .40) if min(a % 1, 1 - a % 1, b % 1, 1 - b % 1) < .10 else misch(c, DUNKEL, .16 * max(0, -math.sin((2 * u - 1) * 11 + .6)) * glatt(.12, .8, v))
    v0 = len(F.p); F.tuch(P, col, m, n, .012, MATT, lambda u, v: BR); F.schlauch([P(0, i / 20) for i in range(21)] + [P(i / 30, 1) for i in range(1, 31)] + [P(1, 1 - i / 20) for i in range(1, 21)], .0095, satin, 7, gewichte=BR); F.w[v0:] = [umhanggewicht(p) for p in F.p[v0:]]
    # Herz und Mond als aufgenähte Bilder in zwei Flicken
    for (cu, cv), form, c in (((.27, .55), herzform(.034), CREME), ((.73, .70), sternform(.040, .3), CREME)):
        o = P(cu, cv); a = (P(cu + .02, cv) - P(cu - .02, cv)).normalized(); b = (P(cu, cv - .02) - P(cu, cv + .02)).normalized(); no = b.cross(a); no = no if no.y > 0 else -no; v1 = len(F.p)
        F.ringe([[o + a * x * k + b * z * k + no * h for x, z in form] for k, h in ((1, .000), (1, .0100), (.8, .0130), (.05, .0140))], [c, c, misch(c, WEISS, .2), misch(c, WEISS, .2)], MATT, BR); F.w[v1:] = [umhanggewicht(o)] * (len(F.p) - v1)
    k = Vector((0, -.098, .528)); c = fl[0]
    for s in (-1, 1): F.wurst([P((1 + s) / 2, .02), Vector((s * .058, -.074, .548)), k], [(.020, .010), (.016, .010), (.010, .009)], [satin, c, c], 9, 4, gewichte=BR); F.wurst([k, k + Vector((s * .024, -.014, -.026)), k + Vector((s * .044, -.020, -.066))], [(.009, .008), (.020, .009), (.024, .006)], [c, c, satin], 9, 4, gewichte=BR, quer=(1, 0, 0))
    F.kugel(k + Vector((0, -.006, 0)), (.021, .017, .018), misch(c, DUNKEL, .1), 12, 8, gewichte=BR)


@neu("Ruecken", "J")
def baerenrucksack(F):
    """Rucksack in Form eines Bären, der ihr über die Schulter nach hinten schaut."""
    traeger(F, BEERE, BEERE2); setze(F, baer(lambda t: BR, s=1.22), Matrix.Rotation(math.pi, 3, "Z"), (0, .205, .362)); o = Vector((0, .205, .362))
    F.kasten(o + Vector((0, .076, -.006)), (.074, .018, .056), BEERE, .008, MATT, BR); F.kasten(o + Vector((0, .080, .016)), (.082, .020, .024), misch(BEERE, WEISS, .15), .007, MATT, BR); F.kugel(o + Vector((0, .093, .010)), .0080, MOND, 10, 6, GLANZ, BR)
    for e in (-1, 1): F.wurst([o + Vector((0, .072, .062)), o + Vector((e * .026, .080, .076)), o + Vector((e * .046, .076, .062)), o + Vector((e * .024, .078, .050)), o + Vector((0, .072, .062))], [(.005, .005), (.011, .006), (.014, .006), (.010, .006), (.005, .005)], TUERKIS, 8, 3, gewichte=BR, quer=(0, 0, 1))
    F.kugel(o + Vector((0, .079, .062)), .0105, misch(TUERKIS, WEISS, .2), 10, 7, gewichte=BR)


@neu("Ruecken", "K")
def pappfluegel(F):
    """Kleine Flügel aus Pappe, mit Wasserfarbe bemalt und an Gummibändern getragen."""
    traeger(F, MINZE, MINZE2, .0080); um = umriss([(0, .030), (.060, .098), (.135, .150), (.215, .172), (.292, .150), (.286, .096), (.240, .078), (.250, .030), (.198, .018), (.200, -.034), (.148, -.044), (.140, -.092), (.082, -.092), (.030, -.104), (0, -.060)], 3)
    for s in (-1, 1):
        q = Vector((s * math.cos(math.radians(27)), math.sin(math.radians(27)), 0)); n = Vector((-s * math.sin(math.radians(27)), math.cos(math.radians(27)), 0)); o = Vector((s * .022, .160, .405)); W = lambda a, b, ab=0.0: o + q * a + Z * b + n * (ab - .55 * a * a)
        R = []; m = (sum(a for a, _ in um) / len(um), sum(b for _, b in um) / len(um))
        for f, ab in ((.02, -.006), (.5, -.006), (.93, -.006), (1, -.003), (1, .003), (.93, .006), (.5, .006), (.02, .006)): R.append([W(m[0] + (a - m[0]) * f, m[1] + (b - m[1]) * f, ab) for a, b in um])
        bunt = lambda a: misch(misch(farbe("#fff6e6"), BEERE3, glatt(.05, .18, a)), HIMMEL, glatt(.16, .29, a)); C = []
        for k, (f, _) in enumerate(((.02, 0), (.5, 0), (.93, 0), (1, 0), (1, 0), (.93, 0), (.5, 0), (.02, 0))): C += [PAPPE2 if k in (3, 4) else misch(PAPPE, bunt(m[0] + (a - m[0]) * f), .15 if k < 3 else .92) for a, _ in um]
        F.ringe(R, C, MATT, BR)
        for l in ([(.010, .010), (.090, .072), (.180, .110), (.262, .124)], [(.012, -.010), (.090, .030), (.160, .050), (.222, .054)], [(.012, -.030), (.080, -.008), (.130, .000), (.176, -.008)], [(.012, -.050), (.050, -.050), (.090, -.054), (.120, -.068)]):
            for ab in (.0075, -.0075): F.schlauch([W(a, b, ab) for a, b, _ in catmull([(*p, 0) for p in l], 4)], [(.0036, .0018)] * 12 + [(.001, .001)], NACHT if ab > 0 else PAPPE2, 6, gewichte=BR, quer=(0, 0, 1))
        for i, (a, b) in enumerate(((.205, .140), (.120, .118), (.215, .082), (.140, .022), (.075, .054), (.100, -.066))): stern(F, lambda x, z, ab: W(a + x, b + z, .006 + ab), 0, 0, .0125, .3 + i, (MOND, WEISS)[i % 2], BR, .0030)
    F.kasten((0, .152, .400), (.080, .022, .130), PAPPE, .006, MATT, BR); F.kasten((0, .166, .400), (.092, .006, .034), farbe("#efe6cc"), .002, GLANZ, BR); F.kasten((0, .166, .440), (.086, .006, .022), farbe("#efe6cc"), .002, GLANZ, BR, Matrix.Rotation(.18, 3, "Y"))


@neu("Ruecken", "L")
def mondkissen(F):
    """Rundes Kissen mit schlafendem Mondgesicht, mit einem Band auf den Rücken gebunden."""
    traeger(F, FLIEDER, PFLAUME, .0090); o = Vector((0, .196, .398)); r = .142; n = 40; hoch = lambda q: .056 * max(0, 1 - q ** 2.6) ** .55; fal = lambda a, k: 1 + .014 * math.sin(a * 14) * glatt(.6, 1, k)
    P = lambda a, k, s: o + Vector((math.cos(a) * r * k * fal(a, k), s * hoch(k), math.sin(a) * r * k * fal(a, k))); ks = (.02, .3, .55, .75, .9, .97)
    F.ringe([[P(2 * math.pi * i / n, k, -1) for i in range(n)] for k in ks] + [[P(2 * math.pi * i / n, 1, 1) for i in range(n)]] + [[P(2 * math.pi * i / n, k, 1) for i in range(n)] for k in ks[::-1]], [misch(MOND, GOLD2, .35)] * 6 + [GOLD2] + [misch(MOND, GOLD2, x) for x in (.30, .18, .06, 0, 0)] + [misch(MOND, WEISS, .25)], MATT, BR)
    F.schlauch([P(2 * math.pi * i / n, 1.005, 1) for i in range(n + 1)], .0085, CREME, 8, gewichte=BR); G = lambda x, z, ab=.002: o + Vector((-x * r, hoch(math.hypot(x, z)) + ab, z * r))
    for s in (-1, 1):
        F.schlauch([G(s * .36 + .19 * math.cos(t), .10 - .14 * math.sin(t)) for t in (math.pi * i / 10 for i in range(11))], .0052, farbe("#8a4a1c"), 7, gewichte=BR)
        for w in (.35, 1.1, 1.9): a = math.pi * .5 + s * (w - 1.1) * 1.0; p = (s * .36 + .19 * math.cos(-a), .10 + .14 * math.sin(-a)); F.schlauch([G(*p), G(p[0] + .07 * math.cos(-a), p[1] + .07 * math.sin(-a))], [.0036, .0014], farbe("#8a4a1c"), 5, gewichte=BR)
        F.ringe([[G(s * .56 + math.cos(t) * k, -.17 + math.sin(t) * k * .75, ab) for t in (2 * math.pi * i / 16 for i in range(16))] for k, ab in ((.145, -.002), (.13, .0016), (.02, .0022))], ROSA, MATT, BR)
    F.schlauch([G(.18 * math.cos(t), -.20 - .12 * math.sin(t)) for t in (math.pi * i / 10 for i in range(11))], .0048, farbe("#8a4a1c"), 7, gewichte=BR); F.kugel(G(0, -.06, .003), (.0115, .009, .0095), misch(MOND, ORANGE, .45), 10, 7, gewichte=BR)
    for i, w in enumerate((40, 140, 220, 320)):       # Quasten an den vier Ecken
        a = math.radians(w); q = P(a, 1.02, 1); d = Vector((math.cos(a), 0, math.sin(a))); F.kugel(q + d * .006, .0110, FLIEDER, 10, 6, gewichte=BR); F.wurst([q + d * .010, q + d * .024 - Z * .004, q + d * .036 - Z * .016], [(.006, .006), (.012, .012), (.013, .013)], [PFLAUME, FLIEDER, FLIEDER], 9, 3, gewichte=BR)


@neu("Ruecken", "M")
def rakete(F):
    """Spielzeugrakete zum Umschnallen, schräg auf dem Rücken: Bullauge, drei Leitwerke, Flammen aus Filz."""
    traeger(F, NACHT, NACHT2, .0100); ri = Vector((-.36, .08, 1)).normalized(); o = Vector((.020, .212, .395)); q = Vector((0, 1, 0)); q = (q - ri * q.dot(ri)).normalized(); u = q.cross(ri)
    rot, rot2, we = farbe("#e2453c"), farbe("#9c2124"), farbe("#fbf4e6"); drehteil(F, o, ri, [(-.110, .040), (-.106, .054), (-.070, .068), (-.020, .075), (-.018, .0755), (.040, .073), (.042, .0735), (.052, .0715), (.054, .071), (.095, .058), (.130, .036), (.152, .016), (.160, .002)], [rot2, we, we, we, we, we, MOND, MOND, rot, rot, misch(rot, WEISS, .12), rot, rot], GLANZ, BR, 26); drehteil(F, o, ri, [(-.082, .0665), (-.080, .0690), (-.064, .0725), (-.062, .0700)], TUERKIS, GLANZ, BR, 26)
    F.kugel(o + ri * .162, .0130, MOND, 12, 8, GLANZ, BR); drehteil(F, o - ri * .106, -ri, ((0, .040), (.010, .038), (.028, .050), (.030, .046), (.012, .030)), [SILBER2, SILBER, misch(SILBER, WEISS, .3), SILBER2, DUNKEL], GLANZ, BR, 20)
    m = o + q * .073 + ri * .012; reifen(F, m, u, ri, .031, .0080, MOND, BR, n=24); F.ringe([kreis(m + q * h, u, ri, r, 20) for r, h in ((.031, -.004), (.026, .004), (.014, .007), (.001, .008))], [NACHT2, NACHT, farbe("#5b8fe0"), farbe("#7fb0f2")], GLANZ, BR); F.schlauch([m + q * .0085 + u * x + ri * z for x, z in ((-.015, .006), (-.008, .014), (.002, .016))], (.0028, .0014), WEISS, 6, LICHT, BR)
    for a in (90, 210, 330):        # Leitwerke
        w = math.radians(a - 90 + 0); d = q * math.cos(w) + u * math.sin(w); n = d.cross(ri); pts = [o + d * x + ri * z for x, z in umriss([(.055, -.030), (.085, -.050), (.118, -.095), (.120, -.138), (.090, -.120), (.052, -.104)], 3)]; platte(F, pts, n, .0080, rot, BR, GLANZ, .10, rot2)
    for a, l, c in ((0, .078, ORANGE), (72, .058, MOND), (144, .066, ORANGE), (216, .060, MOND), (288, .068, ORANGE), (0, .050, GELB)):
        w = math.radians(a); d = (q * math.cos(w) + u * math.sin(w)) * (.020 if l != .050 else 0); s = o - ri * .118 + d; F.wurst([s, s - ri * l * .45 + d * .35, s - ri * l], [(.014, .009), (.017, .010), (.003, .002)], c, 8, 4, gewichte=BR)


# ---------------------------------------------------------------- Accessoires
@neu("Extra", "I")
def teddy(F):
    """Der Teddy baumelt an seiner Pfote aus der linken Hand."""
    J = KETTEN["teddy"][0]; t2 = {"teddy2": 1}; H = baer(lambda t: t2, s=.74); M = Matrix.Rotation(math.radians(-24), 3, "Y") @ Matrix.Rotation(math.radians(20), 3, "Z"); o = Vector((.238, -.022, .098)); setze(F, H, M, o)
    a = o + M @ (Vector((-.046, -.006, .046)) * .74); F.wurst([a, a.lerp(J[1], .5) + X * -.006, J[1], J[0] + Vector((0, 0, -.004)), J[0] + Vector((0, -.004, .018))], [(.015, .015), (.014, .014), (.0130, .0130), (.0125, .0125), (.012, .012)], BAER, 9, 4, gewichte=[haengt(p[:3], "teddy") for p in catmull([tuple(a), tuple(a.lerp(J[1], .5)), tuple(J[1]), tuple(J[0]), tuple(J[0] + Z * .018)], 4)])
    k = o + M @ (Vector((0, -.050, .052)) * .74)      # Schleife am Hals
    for e in (-1, 1): F.wurst([k, k + M @ Vector((e * .018, -.004, .008)), k + M @ Vector((e * .032, -.002, 0)), k + M @ Vector((e * .017, -.004, -.008)), k], [(.003, .003), (.008, .005), (.010, .005), (.008, .005), (.003, .003)], ROT, 7, 3, gewichte=t2, quer=(0, 0, 1))
    F.kugel(k + M @ Vector((0, -.004, 0)), .0075, misch(ROT, WEISS, .2), 9, 6, gewichte=t2)
    f = o + M @ (Vector((.026, -.052, -.010)) * .74); F.kasten(f, (.017, .005, .017), HIMMEL, .002, MATT, t2, M)


@neu("Extra", "J")
def perlenkette(F):
    """Kette aus dicken bunten Holzperlen."""
    P = [auf(MAN, w, z, .008)[0] for w, z in ((-90, .468), (-74, .474), (-58, .490), (-42, .512))] + [Vector((.076, -.030, .571)), Vector((.070, .030, .583)), Vector((.040, .078, .568)), Vector((0, .092, .562))]; P += [Vector((-p.x, p.y, p.z)) for p in P[-2:0:-1]]; P.append(P[0])
    q = [Vector(x) for x in catmull([tuple(p) for p in P], 10)]; l = [0]
    for a, b in zip(q, q[1:]): l.append(l[-1] + (b - a).length)
    F.schlauch(q[::4] + [q[-1]], .0022, HOLZ2, 5, gewichte=BR); n = 24; c = (BEERE, GELB, TUERKIS, HOLZ, FLIEDER, GRUEN)
    for i in range(n):
        s = l[-1] * i / n; k = next(k for k in range(1, len(l)) if l[k] >= s); t = (s - l[k - 1]) / max(1e-6, l[k] - l[k - 1]); m = q[k - 1].lerp(q[k], t); d = (q[k] - q[k - 1]).normalized(); vorn = glatt(0, -.10, m.y); r = .0098 + .0062 * vorn * (1 if i else 1.45)
        if i: drehteil(F, m, d, ((-r * .82, r * .35), (-r * .74, r * .62), (-r * .4, r * .93), (0, r), (r * .4, r * .93), (r * .74, r * .62), (r * .82, r * .35)), c[i % 6], GLANZ, BR, 12)
        else: stern(F, lambda x, z, ab: m + Vector((x, -.010 - ab, z - .006)), 0, 0, .0270, math.pi / 2, MOND, BR, .0100, mat=GLANZ); stern(F, lambda x, z, ab: m + Vector((x, -.008 + ab, z - .006)), 0, 0, .0270, math.pi / 2, GOLD2, BR, .0040)


@neu("Extra", "K")
def schnuller(F):
    """Schnuller an einer Sternenkette, am Hemd festgeklemmt. Schwingt beim Laufen."""
    J = KETTEN["schnuller"][0]; o, n = auf(MAN, -58, .498, .002); q = n.cross(Z).normalized(); M = Matrix((q, n, Z)).transposed(); F.kasten(o + n * .004, (.040, .014, .030), BEERE, .005, GLANZ, BR, M); F.kasten(o + n * .012 + Z * .004, (.022, .006, .012), WEISS, .003, GLANZ, BR, M)
    vor = Vector((0, -.012, 0)); q = [Vector(p) for p in catmull([tuple(o + n * .010 - Z * .010), tuple(J[1] + vor), tuple(J[2] + vor + Z * .030)], 8)]; F.schlauch(q, .0030, FLIEDER, 6, gewichte=[haengt(p, "schnuller") for p in q])
    for i, c in ((3, GELB), (7, ORANGE), (11, GRUEN), (15, GELB)): m = q[min(i, len(q) - 1)]; stern(F, lambda x, z, ab: m + Vector((x, -ab - .002, z)), 0, 0, .0185, .3 + i, c, haengt(m, "schnuller"), .0065, mat=GLANZ); stern(F, lambda x, z, ab: m + Vector((x, ab, z)), 0, 0, .0185, .3 + i, c, haengt(m, "schnuller"), .0030)
    g = {"schnuller2": 1}; m = J[2] + vor; reifen(F, m + Vector((0, -.012, .008)), X, Z, .0190, .0040, MOND, g, n=20)
    um = umriss([(-.034, 0), (-.026, .016), (0, .013), (.026, .016), (.034, 0), (.024, -.015), (0, -.011), (-.024, -.015)], 3); z = -.018; platte(F, [m + Vector((x, 0, y + z)) for x, y in um], -Y, .0055, farbe("#178a9a"), g, GLANZ, .14); F.kugel(m + Vector((0, -.007, z)), (.0115, .007, .0115), WEISS, 12, 7, GLANZ, g); F.wurst([m + Vector((0, y, z)) for y in (.003, .010, .017, .023)], [(.006, .006), (.0055, .0055), (.0095, .0075), (.003, .003)], farbe("#f2c98a"), 9, 3, GLANZ, g)


@neu("Extra", "L")
def zwei_socken(F):
    """Zwei verschiedene dicke Socken, über die Hosenbeine gezogen: links geringelt, rechts gepunktet."""
    US = {"unterschenkel.L": 1}; st = [(.070, .083, .093), (.084, .088, .097), (.104, .087, .096), (.124, .089, .097), (.140, .084, .092), (.151, .071, .078), (.160, .062, .068)]; mx = .075
    def socke(farb, bund, falt):
        Q = catmull([tuple(q) for q in st], 4); n = 40; R, C = [], []
        for i, (z, b, d) in enumerate(Q):
            for j in range(n): w = 2 * math.pi * j / n; f = 1 + .010 * math.cos(w * 20) + .018 * math.sin(z * 260 + math.sin(w)); R.append(Vector((mx + math.sin(w) * b * f, .003 - math.cos(w) * d * f, z + .004 * math.sin(w * 2 + falt)))); C.append(misch(farb(w, i), DUNKEL, .10 * (j % 2)))
        F.ringe([R[k * n:k * n + n] for k in range(len(Q))], C, MATT, US, deckel=(False, False)); ringnaht(F, (mx - .005, .003, .154), (0, 0, 1), (.0745, .0675), .0105, [misch(bund, DUNKEL, .04 + .22 * (i % 2)) for i in range(41)], US, 40, hoch=.0130)
    socke(lambda w, i: (farbe("#178a9a"), CREME)[(i // 3) % 2], BEERE, 0); v0 = len(F.p); socke(lambda w, i: GELB, NACHT, 1.4)
    for i in range(14): w = 2 * math.pi * i / 14; z = .092 if i % 2 else .122; F.kugel((mx + math.sin(w) * .0885, .003 - math.cos(w) * .0970, z), (.0105 if abs(math.sin(w)) < .7 else .004, .004 if abs(math.sin(w)) < .7 else .0105, .0105), BEERE, 9, 6, gewichte=US)
    nach_rechts(F, v0)


@neu("Extra", "M")
def gloeckchen(F):
    """Armbänder mit kleinen Glöckchen an beiden Handgelenken."""
    v0 = len(F.p); m = b0 + R2 * .93; ri, u, v = rahmen(R2); g = {"unterarm.L": .6, "hand.L": .4}; F.schlauch(kreis(m, u, v, .0305, 22) + [m + u * .0305], (.0090, .0052), [misch(BEERE, BEERE2, .05 + .30 * (i % 2)) for i in range(23)], 8, gewichte=g, quer=tuple(ri))
    for i in range(6):
        a = 2 * math.pi * i / 6 + .3; d = u * math.cos(a) + v * math.sin(a); o = m + d * .0465 + ri * .004; F.kugel(o, .0130, [misch(MOND, GOLD2, .5 * glatt(.5, 1, k / 8)) for k in range(9)], 12, 8, GLANZ, g); reifen(F, o, d.cross(ri).normalized(), ri, .0132, .0015, GOLD2, g, n=14, seg=5); F.kugel(o + d * .0112, (.0042, .0042, .0042), DUNKEL, 7, 5, GLANZ, g); F.schlauch([m + d * .032, o], .0030, GOLD2, 6, GLANZ, g)
    F.spiegeln(v0, len(F.p))
