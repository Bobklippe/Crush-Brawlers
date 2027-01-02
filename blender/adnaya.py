"""Adnaya, drei Jahre alt, kämpft mit ihrer Stimme und dem Mond. Aufruf: python blender/adnaya.py [bilder] [bewegung] [export] [kampf name …]

Kopf und Haare entstehen im Maß von koepfe.py und werden mit `am_kopf` auf ihren Körper gesetzt.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import tilda as T
# Goldrotes Haar: koepfe.py liest die Töne von hier
T.HAAR, T.HAAR2, T.HAAR3 = farbe("#7d1c06"), farbe("#b93a08"), farbe("#de6c1a")
import koepfe
from tilda import bez, glatt
sys.modules.setdefault("adnaya", sys.modules[__name__])

T.HAUT, T.HAUT2 = farbe("#f6bd98"), farbe("#dd8c6c")
HAUT, HAUT2 = T.HAUT, T.HAUT2
HEMD, HEMD2, HEMD3 = farbe("#7657d6"), farbe("#4a33a0"), farbe("#a78bf2")
RUESCHE, RUESCHE2 = farbe("#fff0dc"), farbe("#d9bfd8")
MOND = farbe("#ffd65c")
HOSE, HOSE2, HOSE3 = farbe("#4f94c9"), farbe("#2c5c90"), farbe("#86c0e6")
STIEFEL, STIEFEL2, SOHLE = farbe("#d8405c"), farbe("#8f2142"), farbe("#fbe6c4")
DUNKEL = T.DUNKEL

KOPF, GROSS, OBEN, UNTEN = Vector((0, -.014, .705)), Vector((1.13, 1.08, 1)), 1.10, .97
def am_kopf(p):
    """Aus dem Maß von koepfe.py auf ihren Kopf: breiter, hohe Stirn, kurzes Kinn."""
    q = Vector(p) - T.KOPF
    return KOPF + Vector((q.x * GROSS.x, q.y * GROSS.y, q.z * (OBEN if q.z > 0 else UNTEN)))
def _k(*p): return tuple(am_kopf(p))

GELENKE = {  # Kopf, Ende, Eltern
    "huefte": ((0, 0, .315), (0, 0, .365), None),
    "bauch": ((0, 0, .365), (0, 0, .430), "huefte"),
    "brust": ((0, 0, .430), (0, 0, .540), "bauch"),
    "hals": ((0, .004, .528), (0, .002, .556), "brust"),
    "kopf": ((0, .002, .556), (0, .002, .890), "hals"),
    "oberarm.L": ((.092, .004, .512), (.150, .006, .418), "brust"),
    "unterarm.L": ((.150, .006, .418), (.190, -.004, .326), "oberarm.L"),
    "hand.L": ((.190, -.004, .326), (.208, -.010, .262), "unterarm.L"),
    "oberschenkel.L": ((.052, 0, .300), (.060, -.004, .180), "huefte"),
    "unterschenkel.L": ((.060, -.004, .180), (.064, .006, .062), "oberschenkel.L"),
    "fuss.L": ((.064, .006, .062), (.070, -.085, .025), "unterschenkel.L"),
    "lid.L": (_k(.060, -.0907, 1.584), _k(.060, -.17, 1.584), "kopf"),
    "braue.L": (_k(.062, -.14, 1.630), _k(.062, -.19, 1.630), "kopf"),
    "mund": (_k(0, -.12, 1.479), _k(0, -.18, 1.479), "kopf"),
    "hammer": ((0, .10, .40), (0, .10, .50), "brust"),      # trägt nichts, die Bewegungen erwarten ihn
}
for n in [n for n in GELENKE if n.endswith(".L")]:
    a, b, e = GELENKE[n]
    GELENKE[n[:-1] + "R"] = ((-a[0], *a[1:]), (-b[0], *b[1:]), e.replace(".L", ".R"))
# Weiches (src/bild/weich.ts): sechs Lockenbündel und vier Zipfel am Hemdsaum
BUENDEL = {"vl": 48, "sl": 98, "hl": 155, "vr": -48, "sr": -98, "hr": -155}      # Winkel von vorn
for n, w in BUENDEL.items():
    s, c = math.sin(math.radians(w)), -math.cos(math.radians(w))
    P = [_k(s * r * .160, c * r * .168, z) for r, z in ((.98, 1.665), (1.20, 1.555), (1.16, 1.425))]
    for i in range(2): GELENKE[f"haar_{n}{i + 1}"] = (P[i], P[i + 1], f"haar_{n}{i}" if i else "kopf")
ZIPFEL = {"v": 0, "l": 90, "h": 180, "r": -90}
def saum(w, z, mal=1.0):
    rx, ry, cy = rumpfmass(z); a = math.radians(w)
    return Vector((math.sin(a) * rx * mal, cy - math.cos(a) * ry * mal, z))
MASS = [(.262, .150, .136, -.004), (.300, .143, .131, -.007), (.345, .133, .126, -.010), (.395, .124, .121, -.012), (.445, .115, .109, -.008), (.490, .104, .092, -.002), (.525, .084, .072, .002), (.548, .060, .056, .003)]
def rumpfmass(z):
    z = min(max(z, MASS[0][0]), MASS[-1][0])
    for a, b in zip(MASS, MASS[1:]):
        if z <= b[0]:
            u = (z - a[0]) / (b[0] - a[0]); return tuple(p + (q - p) * u for p, q in zip(a[1:], b[1:]))
for n, w in ZIPFEL.items():
    P = [tuple(saum(w, z)) for z in (.375, .318, .255)]
    for i in range(2): GELENKE[f"mantel_{n}{i + 1}"] = (P[i], P[i + 1], f"mantel_{n}{i}" if i else "huefte")
WEICH = ("haar_", "mantel_")

KLEINKIND = dict(schmal=.15, wange=.0125, kinn=-.004, auge=.0580, ax=.0605, oben=29, unten=27, schraeg=-2, iris="#3d8fe6", nase=.0125, spitze=1.535, nb=1.10, nasenrot=.42,
                 mund=.0260, laecheln=.0085, schief=0, ober=.0046, unter=.0070, lippe="#d8786a", braue=((.034, 1.655), (.064, 1.668), (.098, 1.655)), brd=.0062, sprossen=0,
                 haar=(farbe("#a8480e"), farbe("#e08a3a")), kahl=True)


# ---------------------------------------------------------------- Haare
def buendel(w):
    """Nächstes Lockenbündel zu einem Winkel von vorn (Grad)."""
    return min(BUENDEL, key=lambda n: abs((BUENDEL[n] - w + 180) % 360 - 180))


def locke(F, r, p, rad, touren, dick, streu=0.0, ph=None, dreh=1, von=.25, bis=1.0, gew=None, frei=.18):
    """Eine Ringellocke: ein Band, das sich um eine Leitkurve windet. Zur Spitze wird es schmal, wie auf der Skizze."""
    je = 6 if koepfe.GROB else 11
    n = max(6, int(touren * je) + 1)
    leit = bez(p, n)
    ph = r.uniform(0, 6.28) if ph is None else ph
    ende = Vector(leit[-1]) - Vector(leit[0])
    q = ende.cross(Vector((.3, 1, .2))).normalized()
    bahn, radien, farben, gewichte = [], [], [], []
    for i, m in enumerate(leit):
        u = i / (n - 1)
        t = (leit[min(i + 1, n - 1)] - leit[max(i - 1, 0)]).normalized()
        a = (q - t * q.dot(t)).normalized(); b = t.cross(a)
        w = ph + dreh * 2 * math.pi * touren * u
        weit = rad * min(1, u * 5) * (1 - .35 * u)
        bahn.append(m + a * math.cos(w) * weit + b * math.sin(w) * weit)
        k = min(1, .45 + 2.5 * u) * min(1, (1 - u) / .20) ** .7
        radien.append((max(dick * k, .0006), max(dick * .62 * k, .0005)))
        # Licht liegt außen auf jeder Windung
        farben.append(koepfe.haarton(von + (bis - von) * u, streu + .16 * math.sin(w)))
        g1, g2 = glatt(frei, .5, u), glatt(.45, .95, u)
        gewichte.append({"kopf": 1 - g1, gew + "1": g1 * (1 - g2), gew + "2": g1 * g2} if gew else {"kopf": 1})
    F.schlauch(bahn, radien, farben, 4 if koepfe.GROB else 6, MATT, gewichte, eck=1.7)


def kopfpunkt(w, hoch, ab=0.0):
    """Punkt auf dem Schädel: Winkel von vorn und Höhenwinkel in Grad."""
    a, h = math.radians(w), math.radians(hoch)
    d = Vector((math.sin(a) * math.cos(h), -math.cos(a) * math.cos(h), math.sin(h)))
    return T.KOPF + koepfe.schaedel(d, KLEINKIND) + d * ab


def aussen(w, z, r):
    a = math.radians(w)
    return Vector((math.sin(a) * .150 * r, T.KOPF.y - math.cos(a) * .156 * r, z))


def wildlocken(F, saat=5, laenge=1.0, fuelle=1.0, rad=.0225, dick=.0185, touren=2.7, pony="kurz", dichte=1.0):
    """Halblange, explodierte Ringellocken rund um den Kopf."""
    r = random.Random(saat); H = koepfe.Frisur(F, saat)
    H.haube((0, .25, .97), koepfe.rand_glatt(1.722, .006), 80, 9, .024, .0044, von=.05, bis=.42)
    def fall(w, hoch, weit, ende, l=1.0, t=1.0, streu=0.0):
        """Vom Kopf nach außen, dann mit Schwung nach unten."""
        w2 = w + r.uniform(-7, 7)
        p = [kopfpunkt(w, hoch, -.004), kopfpunkt(w, hoch + 4, .050 * fuelle), aussen(w2, 1.585 + (T.KOPF.z - 1.585) + .060 + .035 * math.sin(math.radians(hoch)), weit * fuelle), aussen(w2, (1.62 + ende) / 2, weit * fuelle * 1.02), aussen(w2 + r.uniform(-6, 6), ende, weit * fuelle * .90)]
        locke(F, r, p, rad * l * r.uniform(.85, 1.15), touren * t * r.uniform(.9, 1.12), dick * r.uniform(.85, 1.15), streu + r.uniform(-.12, .12), dreh=1 if w > 0 else -1, gew="haar_" + buendel(w))
    lagen = ((12, 12, 1.16, 1.425, 88), (34, 11, 1.34, 1.450, 80), (56, 9, 1.42, 1.520, 66))      # Höhe am Kopf, Anzahl, Weite, Ende, frei bleibt vorn
    for hoch, zahl, weit, ende, frei in lagen:
        zahl = max(4, int(zahl * dichte))
        for i in range(zahl):
            w = frei + (360 - 2 * frei) * (i + .5) / zahl + r.uniform(-4, 4)
            w = (w + 180) % 360 - 180
            z = 1.585 - (1.585 - ende) * laenge + r.uniform(-.022, .022)
            fall(w, hoch + r.uniform(-5, 5), weit * r.uniform(.95, 1.06), z, streu=.05 * (hoch - 30) / 30)
    # Oberkopf: kurze Locken, die nach allen Seiten springen
    for i in range(int(8 * dichte)):
        w = i * 137.5; hoch = 80 - 2.1 * i
        a = math.radians(w)
        o = kopfpunkt(w, hoch, .0)
        d = Vector((math.sin(a), -math.cos(a) * .8 + .1, 0))
        locke(F, r, [o, o + Vector((0, 0, .050 * fuelle)) + d * .015, o + Vector((0, 0, .058 * fuelle)) + d * .060, o + Vector((0, 0, .012)) + d * .095 * fuelle], rad * .95, 2.0, dick, .10 + r.uniform(-.1, .1), dreh=1 if i % 2 else -1, gew="haar_" + buendel((w + 180) % 360 - 180), frei=.35)
    # Vorn: Locken neben dem Gesicht bis zum Kinn, dazu Kringel auf der Stirn
    for s in (1, -1):
        for w, x, y, z, l in ((44, .186, -.066, 1.440, 1.0), (30, .164, -.112, 1.555, .82)):
            o = kopfpunkt(s * w * .8, 58, -.002)
            z = 1.585 - (1.585 - z) * (laenge if pony == "kurz" else laenge * 1.1)
            locke(F, r, [o, o + Vector((s * .012, -.052, .022)), Vector((s * x * .98, y - .034, 1.700)), Vector((s * x * 1.06, y - .012, (1.66 + z) / 2)), Vector((s * x * .96, y - .004, z))], rad * .92 * l, touren * .95, dick * .95, r.uniform(-.05, .16), dreh=s, gew="haar_v" + ("l" if s > 0 else "r"), bis=1.1)
    for x0, x1, z in ((-.030, -.085, 1.690), (-.012, -.036, 1.678), (.010, .022, 1.684), (.030, .076, 1.692)):
        o = kopfpunkt(math.degrees(math.atan2(x0, .15)) * 1.2, 62, -.002)
        locke(F, r, [o, o + Vector((0, -.048, .016)), Vector(((x0 + x1) / 2, -.190, 1.740)), Vector((x1, -.176, z))], rad * .74, 1.5, dick * .78, r.uniform(0, .2), dreh=1 if x1 > 0 else -1, gew="haar_v" + ("l" if x1 > 0 else "r"), frei=.45, bis=1.05)


# ---------------------------------------------------------------- Körper
def kopf_bauen(F, gesicht=None, haare=None):
    """Baut Gesicht und Haare im Maß von koepfe.py und setzt sie auf. Gibt die beiden Bereiche zurück."""
    wo = []
    for i in range(2):
        H = Form(); von = len(F.p)
        if i == 0 and isinstance(gesicht, str):
            import adnaya_koepfe as E
            E.gesicht_(H, gesicht)
        elif i == 0: koepfe.gesicht(H, gesicht or KLEINKIND)
        else: (haare or wildlocken)(H)
        H.p = [am_kopf(q) for q in H.p]
        if i == 0: H.w = [{"hals" if k == "brust" else k: g for k, g in w.items()} for w in H.w]
        F.p += H.p; F.c += H.c; F.m += H.m; F.w += H.w; F.f += [tuple(j + von for j in f) for f in H.f]
        wo.append([(von, len(F.p))])
    return wo


def rumpfgewicht(p):
    """Oben am Körper, unten schwingt der Saum an vier Zipfeln."""
    p = Vector(p); z = p.z
    if z > .455: return {"brust": 1}
    if z > .415: return {"brust": .5, "bauch": .5}
    if z > .372: return {"bauch": .6, "huefte": .4}
    u = glatt(.372, .275, z)
    w = math.degrees(math.atan2(p.x, -p.y)); g = {"huefte": 1 - u}
    for n, m in ZIPFEL.items():
        k = max(0, 1 - abs((m - w + 180) % 360 - 180) / 90)
        t = glatt(.330, .262, z)
        if k > .02: g[f"mantel_{n}1"] = u * k * (1 - t); g[f"mantel_{n}2"] = u * k * t
    # höchstens vier Knochen je Punkt
    return dict(sorted(g.items(), key=lambda q: -q[1])[:4])


def ruesche(F, mitte, achse, quer, r0, r1, l, gew, wellen=9, farb=RUESCHE):
    """Gewellter Stoffring am Ärmel."""
    n = wellen * 4; b = achse.cross(quer).normalized(); R = []
    for r, h, w in ((r0 * .96, -.004, 0), ((r0 + r1) / 2, l * .55, .5), (r1, l, 1), (r1 * .93, l * .96, 1), (r0 * .80, l * .30, .3)):
        R.append([mitte + achse * (h + .10 * l * w * math.sin(2 * a * wellen)) + (quer * math.cos(a) + b * math.sin(a)) * r * (1 + .13 * w * math.sin(a * wellen)) for a in (2 * math.pi * j / n for j in range(n))])
    hell = [misch(farb, RUESCHE2, .5), farb, farb, RUESCHE2, RUESCHE2]
    F.ringe(R, hell, MATT, gew, deckel=(False, False))


def koerper(F):
    v0 = len(F.p); F.grenzen = []
    ab = lambda teil: F.grenzen.append((teil, len(F.p)))      # ab hier gehört alles zu diesem Teil, siehe adnaya_teile.py
    ab("Oberteil")
    seg = 26
    # ---- Hemd: rundes Bäuchlein, unten weit ----
    R, C, W = [], [], []
    aussen_ = []
    for i, (z, rx, ry, cy) in enumerate(MASS):
        ring = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; f = 1 + .045 * math.sin(a * 6 + .7) * glatt(.40, .27, z)
            ring.append(Vector((math.sin(a) * rx * f, cy - math.cos(a) * ry * f, z + .008 * math.sin(a * 6) * (i == 0))))
        aussen_.append((ring, z))
    innen = [[Vector((q.x * .92, q.y * .92, q.z)) for q in r] for r, _ in aussen_[:3]]
    for r, farb in [(innen[2], HEMD2), (innen[1], HEMD2), (innen[0], HEMD2)] + [(r, misch(misch(HEMD, HEMD3, .35 * glatt(.36, .50, z)), HEMD2, .55 if i == 0 else 0)) for i, (r, z) in enumerate(aussen_)]:
        R.append(r); C += [misch(farb, HEMD2, .16 * (j % 2) * glatt(.42, .28, r[j].z)) for j in range(seg)]; W += [rumpfgewicht(q) for q in r]
    F.ringe(R, C, MATT, W, deckel=(False, True))
    # Halsbündchen
    F.schlauch([Vector((math.sin(t) * .071, -.001 - math.cos(t) * .066, .543 + .006 * math.cos(t) * -1)) for t in (2 * math.pi * k / 20 for k in range(21))], .0095, RUESCHE, 6, gewichte={"brust": .8, "hals": .2})
    # ---- Der Mond auf der Brust: ihr Zeichen ----
    def brustpunkt(x, z, ab):
        rx, ry, cy = rumpfmass(z)
        return Vector((x, cy - ry * math.sqrt(max(0, 1 - (x / rx) ** 2)) - ab, z))
    mx, mz, r = .010, .424, .056
    bogen_ = [math.radians(35 + 290 * i / 16) for i in range(17)]
    aus_ = [(math.cos(a) * r, math.sin(a) * r) for a in bogen_]
    ein = []
    for x, z in aus_:        # innere Kante: verschobener Kreis
        d = Vector((x - .026, z, 0)); l = d.length; ein.append((.026 + d.x / l * r * .74, d.y / l * r * .74))
    ein[0], ein[-1] = aus_[0], aus_[-1]
    neig = math.radians(-20); dr = lambda x, z: (mx + x * math.cos(neig) - z * math.sin(neig), mz + x * math.sin(neig) + z * math.cos(neig))
    ringe = [[brustpunkt(*dr(*p), .0065), brustpunkt(*dr((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), .0095), brustpunkt(*dr(*q), .0065), brustpunkt(*dr(*q), -.004), brustpunkt(*dr(*p), -.004)] for p, q in zip(aus_, ein)]
    F.ringe(ringe, [misch(MOND, farbe("#fff3c0"), .5 if k == 1 else 0) for _ in ringe for k in range(5)], GLANZ, {"brust": .6, "bauch": .4})
    # ---- Arme: Puffärmel, runde Ärmchen, Patschhände ----
    s0 = len(F.p)
    a, b, c = (Vector(GELENKE[n][0]) for n in ("oberarm.L", "unterarm.L", "hand.L"))
    r1, r2 = b - a, c - b; e1 = r1.normalized()
    O, U, Hd = {"oberarm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    F.schlauch([a + Vector((-.050, 0, .010)), a + Vector((-.026, 0, .010)), a + Vector((-.002, 0, .004)), a + r1 * .20, a + r1 * .42, a + r1 * .58], [.034, .049, .056, .059, .056, .043],
               [HEMD, HEMD, misch(HEMD, HEMD3, .4), misch(HEMD, HEMD3, .3), HEMD, HEMD2], 14, gewichte=[{"brust": .8, "oberarm.L": .2}, {"brust": .5, "oberarm.L": .5}, {"brust": .2, "oberarm.L": .8}, O, O, O])
    quer = e1.cross(Vector((0, 1, 0))).normalized()
    ruesche(F, a + r1 * .54, e1, quer, .044, .066, .034, O)
    ab("Koerper")
    F.schlauch([a + r1 * .50, a + r1 * .80, b, b + r2 * .25, b + r2 * .60, b + r2 * .92, c + r2 * .04], [.032, .033, .031, .034, .035, .026, .025], [HAUT2, HAUT, HAUT, HAUT, HAUT, misch(HAUT, HAUT2, .35), HAUT], 12,
               gewichte=[O, O, {"oberarm.L": .5, "unterarm.L": .5}, U, U, {"unterarm.L": .7, "hand.L": .3}, Hd])
    h = (Vector(GELENKE["hand.L"][1]) - c).normalized()
    F.kugel(c + h * .028, (.023, .033, .032), HAUT, 12, 8, gewichte=Hd)
    for i in range(4):
        w = c + h * .044 + Vector((.001, -.024 + i * .0155, 0)); l = (.9, 1.05, 1.0, .82)[i]
        F.schlauch([w, w + h * .020 * l + Vector((-.003, 0, 0)), w + h * .030 * l + Vector((-.014, 0, 0)), w + h * .024 * l + Vector((-.024, 0, 0))], [.0105, .0108, .0098, .0060], [HAUT, HAUT, misch(HAUT, koepfe.ROUGE, .18), misch(HAUT, koepfe.ROUGE, .25)], 7, gewichte=Hd)
    w = c + h * .014 + Vector((-.006, -.026, 0))
    F.schlauch([w, w + Vector((-.009, -.015, -.012)), w + Vector((-.014, -.015, -.029))], [.0115, .0112, .0060], [HAUT, HAUT, misch(HAUT, koepfe.ROUGE, .2)], 7, gewichte=Hd)
    # ---- Schlabberhose: zu groß, staucht sich über den Stiefeln in Wülsten ----
    ab("Unterteil")
    OS, US = {"oberschenkel.L": 1}, {"unterschenkel.L": 1}
    B = [(.318, .056, .070, .088), (.285, .060, .074, .092), (.245, .064, .073, .083), (.205, .066, .070, .078), (.178, .067, .074, .080), (.160, .067, .066, .073), (.142, .068, .077, .084), (.122, .068, .067, .074), (.110, .069, .079, .087), (.100, .069, .070, .077), (.088, .070, .080, .089), (.076, .070, .074, .082), (.080, .070, .058, .064)]
    gw = [{"huefte": .8, "oberschenkel.L": .2}, {"huefte": .35, "oberschenkel.L": .65}, OS, {"oberschenkel.L": .8, "unterschenkel.L": .2}, {"oberschenkel.L": .45, "unterschenkel.L": .55}, {"oberschenkel.L": .2, "unterschenkel.L": .8}] + [US] * 7
    R, C, W = [], [], []
    for i, (z, x, rx, ry) in enumerate(B):
        for j in range(16):
            t = 2 * math.pi * j / 16
            schief = .009 * math.sin(t + i * 1.9) * (4 <= i <= 11)       # Wülste liegen nie ganz gerade
            R.append(Vector((x + math.cos(t) * rx * (1 + .03 * math.sin(t * 3 + i)), .004 + math.sin(t) * ry, z + schief)))
            C.append(misch(HOSE, HOSE3, .35) if i in (4, 6, 8, 10) else misch(HOSE, HOSE2, .55) if i in (5, 7, 9, 12) else HOSE); W.append(gw[i])
    F.ringe([R[k * 16:k * 16 + 16] for k in range(len(B))], C, MATT, W)
    # ---- Stiefelchen: rund, geschnürt, helle Sohle ----
    ab("Schuhe")
    S = {"fuss.L": 1}
    schuh = [(.058, .034, .080), (.046, .048, .104), (.012, .052, .108), (-.020, .053, .092), (-.054, .057, .076), (-.090, .056, .066), (-.118, .042, .052), (-.130, .014, .036)]
    F.ringe([[(.069 + math.copysign(abs(math.cos(t)) ** .8, math.cos(t)) * bb, y, .020 + max(0, math.sin(t)) ** .8 * (hh - .020)) for t in (2 * math.pi * j / 14 for j in range(14))] for y, bb, hh in schuh],
            [STIEFEL2, STIEFEL, STIEFEL, STIEFEL, misch(STIEFEL, farbe("#ff8d9a"), .25), misch(STIEFEL, farbe("#ff8d9a"), .45), misch(STIEFEL, farbe("#ff8d9a"), .3), STIEFEL], GLANZ, S)
    F.schlauch([(.068, .010, .080), (.068, .010, .092), (.068, .010, .104), (.068, .010, .108)], [.046, .050, .050, .040], [STIEFEL, SOHLE, SOHLE, STIEFEL2], 14, gewichte={"fuss.L": .6, "unterschenkel.L": .4})
    def sohle(z, ein):
        return [(.069 + math.copysign(abs(math.cos(t)) ** .75, math.cos(t)) * ((.062 if math.sin(t) < 0 else .054) - ein), -.036 + math.sin(t) * (.102 - ein), z) for t in (2 * math.pi * j / 18 for j in range(18))]
    F.ringe([sohle(0, .004), sohle(.004, 0), sohle(.021, 0), sohle(.025, .005)], [misch(SOHLE, DUNKEL, .4), SOHLE, SOHLE, misch(SOHLE, STIEFEL2, .3)], gewichte=S)
    for y, z, q in ((-.036, .0865, 1), (-.058, .0765, -1)):
        F.schlauch([(.069 - .020, y - .004 * q, z - .006), (.069, y, z + .0025), (.069 + .020, y + .004 * q, z - .006)], .0042, SOHLE, 5, gewichte=S)
    for q in (1, -1):        # Schleife
        F.schlauch([(.069, -.024, .097), (.069 + q * .016, -.028, .108), (.069 + q * .029, -.034, .097), (.069 + q * .013, -.033, .092), (.069, -.024, .097)], .0038, SOHLE, 5, gewichte=S)
    m0 = len(F.p); F.spiegeln(s0, m0)
    # Die gespiegelte Seite gehört zu denselben Teilen
    F.grenzen += [("Oberteil", m0)] + [(t, i - s0 + m0) for t, i in list(F.grenzen) if s0 < i < m0]
    ab("Unterteil")
    F.ringe([[(math.cos(t) * rx, math.sin(t) * ry, z) for t in (2 * math.pi * j / 18 for j in range(18))] for z, rx, ry in ((.372, .098, .092), (.330, .116, .104), (.285, .118, .104), (.252, .090, .082), (.240, .04, .04))], [HOSE2, HOSE, HOSE, HOSE, HOSE2], gewichte={"huefte": 1})
    ab("Ende")
    F.marken["rumpf"] = [(v0, len(F.p))]


def bauen(gesicht=None, haare=None):
    if gesicht is None:      # Wahl des Teams: Kopf A, verträumt
        import adnaya_koepfe as E
        gesicht, haare = "A", E.FRISUREN["A"]
    F = Form(); F.marken = {}
    F.marken["gesicht"], F.marken["haare"] = kopf_bauen(F, gesicht, haare)
    koerper(F)
    return F


def pruefen(vor=""):
    studio(620, 760, 32)
    boden = Form(); boden.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80")); boden.netz("Boden", strahlen=1)
    for n, auge in (("vorn", (0, -4, .72)), ("seite", (-4, 0, .72)), ("schraeg", (-2.6, -3.0, 1.05)), ("hinten", (2.4, 3.1, 1.1))):
        kamera(auge, (0, 0, .50), 115); bild(vor + n)
    bogen([vor + n for n in ("vorn", "seite", "schraeg", "hinten")], vor + "adnaya")
    bpy.context.scene.render.resolution_y = 620
    for n, auge in (("k1", (0, -3, .76)), ("k2", (-1.9, -2.3, .82)), ("k3", (-3, -.4, .76))):
        kamera(auge, (0, 0, .705), 190); bild(vor + n)
    bogen([vor + n for n in ("k1", "k2", "k3")], vor + "adnaya_kopf")


if __name__ == "__main__":
    sys.modules["adnaya"] = sys.modules["__main__"]      # adnaya_koepfe soll dieselben Werte benutzen
    leeren()
    koepfe.GROB = "fein" not in sys.argv
    F = bauen()
    zahl = lambda von, bis: sum(len(f) - 2 for f in F.f if von <= f[0] < bis)
    print("Dreiecke:", {k: zahl(*v[0]) for k, v in F.marken.items()})
    ob = F.netz("Adnaya_Netz", kante=124, schatten=.17, strahlen=96, ruhig=.030)
    T.GELENKE = GELENKE
    ar = T.skelett(ob); ar.name = "Adnaya"
    if "export" in sys.argv or "bewegung" in sys.argv or "kampf" in sys.argv:
        import adnaya_bewegung as W
        if "kampf" in sys.argv: W.pruefen_kampf(ar, sys.argv[sys.argv.index("kampf") + 1:])
        else:
            W.alle(ar, GELENKE); ausgeben("adnaya", animation=True)
            if "bilder" in sys.argv: W.pruefen(ar)
    elif "bilder" in sys.argv: pruefen()
