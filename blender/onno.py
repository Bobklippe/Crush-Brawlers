"""Onno, der Leuchtturmwärter. Aufruf: python blender/onno.py [bilder] [bewegung] [export] [kampf name …]"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import koepfe
import tilda as T
sys.modules.setdefault("onno", sys.modules[__name__])
from tilda import bez, glatt

MANTEL, MANTEL2, FUTTER = farbe("#cf7f10"), farbe("#7c420c"), farbe("#4f2912")
WOLLE, WOLLE2 = farbe("#1d3a63"), farbe("#11233f")
HOSE, HOSE2 = farbe("#3b4354"), farbe("#242a38")
STIEFEL, STIEFEL2, RAND = farbe("#2b3d3a"), farbe("#16211f"), farbe("#d8c9a4")
BART, BART2, BART3 = farbe("#4c5461"), farbe("#868f9b"), farbe("#c4c4bf")
LEDER, LEDER2 = farbe("#7a4424"), farbe("#4a2713")
MESSING, EISEN, DUNKEL = farbe("#f0b63c"), farbe("#4d5a68"), farbe("#1c1418")
LEUCHT, GLAS = farbe("#fff0b0"), farbe("#ffc24a")
HAUT, HAUT2 = farbe("#d98f68"), farbe("#b9684a")

KOPF, GROSS = Vector((0, -.045, 1.700)), Vector((1.24, 1.16, 1.14))
def am_kopf(p):
    """Vom Schädel aus koepfe.py an Onnos Kopf."""
    q = Vector(p) - T.KOPF
    return KOPF + Vector((q.x * GROSS.x, q.y * GROSS.y, q.z * GROSS.z))

GELENKE = {  # Kopf, Ende, Eltern
    "huefte": ((0, 0, .86), (0, 0, .98), None),
    "bauch": ((0, 0, .98), (0, 0, 1.15), "huefte"),
    "brust": ((0, 0, 1.15), (0, 0, 1.44), "bauch"),
    "hals": ((0, -.01, 1.44), (0, -.03, 1.53), "brust"),
    "kopf": ((0, -.03, 1.53), (0, -.03, 1.96), "hals"),
    "bart1": ((0, -.185, 1.585), (0, -.250, 1.475), "kopf"),
    "bart2": ((0, -.250, 1.475), (0, -.268, 1.355), "bart1"),
    "bart3": ((0, -.268, 1.355), (0, -.262, 1.215), "bart2"),
    "oberarm.L": ((.275, 0, 1.385), (.395, .01, 1.125), "brust"),
    "unterarm.L": ((.395, .01, 1.125), (.480, -.01, .870), "oberarm.L"),
    "hand.L": ((.480, -.01, .870), (.515, -.02, .725), "unterarm.L"),
    "oberschenkel.L": ((.125, 0, .85), (.145, -.005, .47), "huefte"),
    "unterschenkel.L": ((.145, -.005, .47), (.150, .01, .11), "oberschenkel.L"),
    "fuss.L": ((.150, .01, .11), (.160, -.17, .045), "unterschenkel.L"),
    "lid.L": (tuple(am_kopf((.0565, -.1118, 1.584))), tuple(am_kopf((.0565, -.18, 1.584))), "kopf"),
    "braue.L": (tuple(am_kopf((.060, -.14, 1.630))), tuple(am_kopf((.060, -.20, 1.630))), "kopf"),
    "mund": (tuple(am_kopf((0, -.13, 1.484))), tuple(am_kopf((0, -.19, 1.484))), "kopf"),
    "hammer": ((.240, .275, .800), (-.330, .290, 1.560), "brust"),      # der Griff, daran Kette und Laterne
    "horn": ((.500, -.06, .800), (.500, -.28, .800), "hand.L"),         # nur beim Spezial nach oben sichtbar
}
# Haare unter dem Hut: beidseits und im Nacken
for n, punkte in (("haar_l", ((.190, .035, 1.730), (.222, .060, 1.640), (.226, .075, 1.540))), ("haar_h", ((0, .165, 1.730), (0, .215, 1.640), (0, .240, 1.540)))):
    for i in range(2): GELENKE[f"{n}{i + 1}"] = (punkte[i], punkte[i + 1], f"{n}{i}" if i else "kopf")
# Mantelschöße: sechs Ketten rundherum (Winkel von vorn), je vier Glieder
SCHOSS = {"vl": 38, "sl": 92, "hl": 146}
GLIEDER, OBEN, UNTEN = 4, .93, .425
def saum(w, t):
    """Punkt auf dem Mantel: Winkel von vorn in Grad, t = 0 Hüfte bis 1 Saum."""
    a = math.radians(w)
    return (math.sin(a) * (.255 + .114 * t), -.006 + .026 * t - math.cos(a) * (.219 + .120 * t), OBEN + (UNTEN - OBEN) * t)
for n, w in SCHOSS.items():
    for i in range(GLIEDER):
        GELENKE[f"mantel_{n}{i + 1}"] = (saum(w, i / GLIEDER), saum(w, (i + 1) / GLIEDER), f"mantel_{n}{i}" if i else "huefte")
for n in list(GELENKE):
    if n.endswith(".L") or n.startswith(("mantel_", "haar_l")):
        a, b, e = GELENKE[n]
        tausch = (lambda q: q.replace(".L", ".R")) if n.endswith(".L") else (lambda q: q.replace("haar_l", "haar_r").replace("vl", "vr").replace("sl", "sr").replace("_hl", "_hr"))
        GELENKE[tausch(n)] = ((-a[0], *a[1:]), (-b[0], *b[1:]), tausch(e))
# Kette am Griff: fünf Glieder und die Laterne. Gestreckt modelliert, bewegt wird sie im Spiel (src/bild/kette.ts)
GRIFF, GLIED, LATERNE = .28, .080, .36
_u = Vector(GELENKE["hammer"][0]); _r = (Vector(GELENKE["hammer"][1]) - _u).normalized()
for i in range(6):
    a = GRIFF + GLIED * i
    GELENKE[f"kette{i + 1}"] = (tuple(_u + _r * a), tuple(_u + _r * (a + (LATERNE if i == 5 else GLIED))), f"kette{i}" if i else "hammer")
WEICH = ("bart", "mantel", "kette", "haar_")


def oval(z, rx, ry, cy=0.0, seg=20, eck=2.4):
    r = []
    for j in range(seg):
        c, s = math.cos(2 * math.pi * j / seg), math.sin(2 * math.pi * j / seg)
        r.append((math.copysign(abs(c) ** (2 / eck), c) * rx, cy + math.copysign(abs(s) ** (2 / eck), s) * ry, z))
    return r


def rumpf(z):
    if z < .98: return {"huefte": 1}
    if z < 1.08: return {"huefte": .35, "bauch": .65}
    if z < 1.20: return {"bauch": .5, "brust": .5}
    return {"brust": 1}


def schoss(p):
    """Gewichte eines Punktes im Mantelschoß: rundherum zwischen zwei Ketten, längs von Glied zu Glied."""
    p = Vector(p)
    t = min(max((OBEN - p.z) / (OBEN - UNTEN) * GLIEDER, 0), GLIEDER - .001)
    i = int(t); u = t - i
    hoch = [(0, 1.0)] if t < .5 else ([(i, 1.5 - u), (i + 1, u - .5)] if u > .5 and i < GLIEDER - 1 else [(i, .5 + u), (i - 1, .5 - u)] if u <= .5 and i > 0 else [(i, 1.0)])
    w = math.degrees(math.atan2(abs(p.x), -p.y - .006)); s, g_ = ("l", "r") if p.x >= 0 else ("r", "l")
    if w <= 38: rund = [("v" + s, 1)]
    elif w <= 92: k = (w - 38) / 54; rund = [("v" + s, 1 - k), ("s" + s, k)]
    elif w <= 146: k = (w - 92) / 54; rund = [("s" + s, 1 - k), ("h" + s, k)]
    else: k = (w - 146) / 68; rund = [("h" + s, 1 - k), ("h" + g_, k)]
    g = {f"mantel_{n}{j + 1}": v * h for n, v in rund for j, h in hoch if v * h > .01}
    fest = 1 - glatt(.0, .5, t)
    if fest > 0:
        g = {k: v * (1 - fest) for k, v in g.items()}; g["huefte"] = fest
    return g


def entlang(p, kette):
    """Gewichte zwischen den nächsten Gliedern einer Kette."""
    p, best = Vector(p), (9, 0)
    for i, n in enumerate(kette):
        a, b = Vector(GELENKE[n][0]), Vector(GELENKE[n][1])
        t = min(max((p - a).dot(b - a) / (b - a).length_squared, 0), 1)
        best = min(best, ((a.lerp(b, t) - p).length, i + t))
    x = min(max(best[1] - .5, 0), len(kette) - 1); i = min(int(x), len(kette) - 2)
    return {kette[i]: 1 - (x - i), kette[i + 1]: x - i}


def fest_oben(g, fest):
    g = {k: v * (1 - fest) for k, v in g.items() if v * (1 - fest) > .01}
    if fest > 0: g["kopf"] = fest
    return g


def bartgewicht(p):
    return fest_oben(entlang(p, ["bart1", "bart2", "bart3"]), glatt(1.50, 1.60, Vector(p).z))


def haargewicht(p):
    """Seiten und Nacken hängen an drei kurzen Ketten, nach hinten weich gemischt."""
    p = Vector(p); s = "haar_l" if p.x >= 0 else "haar_r"
    k = glatt(.60, .95, max(0, p.y) / max(math.hypot(p.x, p.y), 1e-6)); fest = glatt(1.60, 1.70, p.z)
    # je Punkt nur das passende Glied, damit es bei vier Knochen bleibt
    u = glatt(1.675, 1.595, p.z)
    g = {}
    for n, w in ((s, 1 - k), ("haar_h", k)):
        for i, h in ((1, 1 - u), (2, u)):
            if w * h > .02: g[f"{n}{i}"] = w * h
    if len(g) > 3 and fest > 0: g.pop(min(g, key=g.get))
    return fest_oben(g, fest)


def kopfteile(F, kopf):
    """Setzt Gesicht, Bart und Haare aus onno_koepfe.py an Onnos Kopf. Gibt die drei Bereiche zurück."""
    import onno_koepfe as E
    wo = []
    for i, b in enumerate(kopf):
        H = Form()
        if i == 0: E.gesicht(H, b)
        elif i == 1: E.BAERTE[b](H, lambda q: bartgewicht(am_kopf(q))); E.auf_haut(H)
        else: E.HAARE[b](H, lambda q: haargewicht(am_kopf(q)))
        von = len(F.p)
        H.p = [am_kopf(q) for q in H.p]
        if i == 0:
            H.c = [(c[0] * .93, c[1] * .84, c[2] * .78) if c[0] > .30 and c[0] > c[2] * 1.25 and m == MATT else c for c, m in zip(H.c, H.m)]
            H.w = [{"hals" if k == "brust" else k: g for k, g in w.items()} for w in H.w]
        F.p += H.p; F.c += H.c; F.m += H.m; F.w += H.w; F.f += [tuple(j + von for j in f) for f in H.f]
        wo.append([(von, len(F.p))])
    return tuple(wo)


def bauen(kopf=None):
    """kopf: Buchstaben für Gesicht, Bart und Haare. Ohne Angabe die Grundform."""
    F = Form(); F.marken = {}; F.grenzen = []
    K = {"kopf": 1}
    if kopf: F.marken.update(zip(("gesicht", "bart", "haare"), kopfteile(F, kopf)))
    else: grundkopf(F, K)
    koerper(F, K)
    return F


def grundkopf(F, K):
    # ---- Gesicht: derselbe Schädel wie bei Tilda, wettergegerbt und breiter ----
    H = Form(); koepfe.GROB = True
    koepfe.gesicht(H, dict(schmal=.20, wange=.009, kinn=.000, auge=.0365, ax=.0550, oben=16, unten=18, schraeg=-5, iris="#3f9ec4", nase=.0400, spitze=1.545, nb=1.75,
                           mund=.0290, laecheln=.0005, schief=0, ober=.0050, unter=.0080, lippe="#9c4f43", braue=((.014, 1.612), (.060, 1.640), (.122, 1.618)), brd=.0215, sprossen=0,
                           haar=(BART, BART3), kahl=True))
    neu = {tuple(koepfe.HAUT): HAUT}
    n0 = len(F.p)
    F.p += [am_kopf(q) for q in H.p]; F.f += [tuple(i + n0 for i in f) for f in H.f]
    F.c += [(c[0] * .93, c[1] * .84, c[2] * .78) if c[0] > .45 and c[0] > c[2] * 1.25 and m == MATT else c for c, m in zip(H.c, H.m)]
    F.m += H.m
    F.w += [{"hals" if k == "brust" else k: g for k, g in w.items()} for w in H.w]
    # Falten auf der Stirn und Tränensäcke
    v0 = len(F.p)
    F.schlauch([am_kopf(koepfe.vorn(x, z, koepfe.GESICHTER["A"], -.0005)) for x, z in ((.034, 1.553), (.058, 1.545), (.084, 1.553))], [(.001, .001), (.0045, .003), (.001, .001)], misch(HAUT2, HAUT, .35), 6, gewichte=K, quer=(0, 0, 1))
    F.spiegeln(v0, len(F.p))

    F.marken["gesicht"] = [(0, len(F.p))]
    # ---- Bart, Schnauzer, Schläfen ----
    def bartton(n, hell=1.0):
        return [misch(misch(BART, BART2, min(1, 2 * i / (n - 1))), BART3, max(0, 2 * i / (n - 1) - 1) * hell) for i in range(n)]
    bg = bartgewicht
    def straehne(p, breit, dick, n=7, hell=1.0, quer=None, gew=None, seg=6):
        bahn = bez(p, n)
        prof = [math.sin(math.pi * min(1, .30 + .70 * i / (n - 1))) ** .7 for i in range(n)]; prof[-1] = .05
        F.schlauch(bahn, [(breit * k, dick * k) for k in prof], bartton(n, hell), seg, MATT, gew or [bg(b) for b in bahn], quer=quer or (1, 0, 0), eck=1.8)
    # Grundkörper, damit nirgends Haut durchscheint
    R, G_ = [], []
    for z, rx, ry, cy in ((1.660, .176, .110, -.045), (1.610, .178, .150, -.060), (1.555, .160, .155, -.080), (1.490, .132, .122, -.125), (1.410, .098, .076, -.185), (1.330, .062, .044, -.225), (1.265, .030, .022, -.240)):
        r = [Vector((math.cos(a) * rx, cy + math.sin(a) * ry, z)) for a in (2 * math.pi * j / 16 for j in range(16))]
        R.append(r); G_.append([bg(q) for q in r])
    # Mundöffnung frei lassen: oberste Ringe vorn absenken
    for i in (0, 1):
        for q in R[i]:
            if q.y < -.12 and abs(q.x) < .11: q.z -= (.062 if i == 0 else .030) * glatt(.11, .05, abs(q.x))
    F.ringe(R, [misch(BART, BART2, .25 + .1 * i) for i in range(len(R))], gewichte=[g for r in G_ for g in r])
    for x, l, b in ((0, 1.0, .056), (.050, .93, .052), (-.050, .93, .052), (.098, .80, .048), (-.098, .80, .048), (.138, .60, .042), (-.138, .60, .042)):
        y = -.225 + abs(x) * .62
        straehne([(x * 1.05, y, 1.600), (x * 1.35, y - .075, 1.53), (x * 1.05, y - .075 + abs(x) * .1, 1.59 - .24 * l), (x * .35, -.262, 1.59 - .37 * l)], b * .92, .036, 7, .55 + .45 * (abs(x) < .06))
    for s in (-1, 1):
        # Schnauzer
        straehne([(s * .004, -.258, 1.640), (s * .055, -.292, 1.645), (s * .105, -.262, 1.600), (s * .165, -.215, 1.625)], .026, .021, 7, 1, quer=(0, 0, 1), gew=K)
        straehne([(s * .004, -.254, 1.632), (s * .045, -.275, 1.615), (s * .075, -.262, 1.565), (s * .098, -.235, 1.530)], .023, .018, 6, .8, quer=(0, 0, 1), gew=K)
    # Messingring am Bart
    a, b = Vector((0, -.264, 1.318)), Vector((0, -.264, 1.286))
    F.schlauch([a, b], [.040, .036], MESSING, 10, GLANZ, [bg(a), bg(b)])
    F.marken["bart"] = [(F.marken["gesicht"][0][1], len(F.p))]
    for s in (-1, 1):       # Backenbart bis unter den Hut
        straehne([(s * .176, -.060, 1.790), (s * .205, -.070, 1.70), (s * .200, -.085, 1.60), (s * .150, -.150, 1.500)], .046, .024, 7, .7, quer=(0, 1, 0))
        straehne([(s * .168, .020, 1.780), (s * .200, .040, 1.69), (s * .190, .010, 1.60), (s * .150, -.040, 1.530)], .052, .026, 6, .5, quer=(0, 1, 0))
    F.ringe([[(math.cos(t) * rx, .010 + math.sin(t) * ry, z) for t in (math.radians(-20 + 220 * j / 13) for j in range(14))] + [(math.cos(t) * rx * .8, .010 + math.sin(t) * ry * .8, z) for t in (math.radians(200 - 220 * j / 13) for j in range(14))]
             for z, rx, ry in ((1.80, .172, .165), (1.70, .180, .172), (1.60, .160, .150), (1.53, .130, .125))], [BART2, misch(BART, BART2, .6), misch(BART, BART2, .3), BART], gewichte=K)
    for x in (-.13, -.08, -.03, .03, .08, .13):       # Nacken
        straehne([(x, .110, 1.76), (x * 1.15, .175, 1.68), (x * 1.1, .155, 1.60), (x * 1.2, .175, 1.545)], .052, .022, 5, .4, gew=K)
    F.marken["haare"] = [(F.marken["bart"][0][1], len(F.p))]


def koerper(F, K):
    v_kopf = len(F.p)
    ab = lambda teil: F.grenzen.append((teil, len(F.p)))      # ab hier gehört alles zu diesem Teil, siehe onno_teile.py
    # ---- Südwester ----
    ab("Kopfschmuck")
    def hut(z, rx, ry, cy, neig=0.0, seg=24, vorn=0.0, hinten=0.0):
        r = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; c, s = math.cos(a), math.sin(a)
            h = glatt(-.2, 1, s); v = glatt(.2, 1, -s)
            r.append((c * rx, cy + s * (ry + (hinten * h if s > 0 else vorn * v)), z - neig * h * h + .030 * v - .018 * abs(c) ** 3))
        return r
    cy = -.030
    F.ringe([hut(1.790, .176, .182, cy), hut(1.792, .228, .216, cy, .070, vorn=.030, hinten=.090), hut(1.752, .272, .244, cy, .150, vorn=.040, hinten=.165), hut(1.764, .277, .249, cy, .148, vorn=.042, hinten=.168),
             hut(1.815, .232, .221, cy, .062, vorn=.028, hinten=.086), hut(1.846, .192, .200, cy, .008)],
            [FUTTER, FUTTER, MANTEL2, MANTEL2, MANTEL, misch(MANTEL, MANTEL2, .4)], gewichte=K)
    def kappe(t):       # gewölbter Kopfteil: t = 0 am Band bis 1 oben
        w = max(0, 1 - max(0, (t - .22) / .78) ** 2.3) ** .5
        return 1.836 + .220 * math.sin(t * math.pi / 2) ** .92, .022 + .169 * w, .024 + .175 * w, cy + .016 * t
    stufen = [0, .12, .24, .38, .52, .66, .78, .88, .95, 1]
    F.ringe([hut(z, rx, ry, y) for z, rx, ry, y in map(kappe, stufen)], [misch(misch(MANTEL2, MANTEL, glatt(0, .15, t)), farbe("#eaa52c"), .5 * glatt(.45, 1, t)) for t in stufen], gewichte=K)
    F.ringe([hut(1.838, .196, .204, cy), hut(1.842, .200, .208, cy), hut(1.872, .197, .205, cy), hut(1.876, .190, .198, cy)], LEDER2, gewichte=K)
    for j in range(6):      # Nähte der Kappe, knapp über dem Stoff
        a = math.pi / 6 + j * math.pi / 3; c_, s_ = math.cos(a), math.sin(a)
        naht = [((rx, ry), z, y - cy) for z, rx, ry, y in map(kappe, stufen[1:])]
        F.schlauch([(c_ * rx * 1.004, cy + y + s_ * ry * 1.004, z + .030 * glatt(.2, 1, -s_) - .018 * abs(c_) ** 3 + .001) for (rx, ry), z, y in naht], .0050, MANTEL2, 5, gewichte=K)
    F.kugel((0, cy + .016, 2.056), (.020, .020, .012), MANTEL2, 8, 4, MATT, K)
    F.kugel((0, cy - .212, 1.862), (.026, .010, .026), MESSING, 10, 5, GLANZ, K)

    # ---- Wollpullover ----
    ab("Oberteil")
    P = [(.93, .205, .172, -.012), (1.02, .232, .204, -.022), (1.12, .248, .216, -.024), (1.24, .262, .206, -.012), (1.35, .256, .178, 0), (1.43, .190, .142, 0), (1.475, .125, .115, -.008)]
    F.ringe([oval(*t) for t in P], [misch(WOLLE, WOLLE2, .5 if i == 0 else 0) for i in range(len(P))], gewichte=[rumpf(t[0]) for t in P])
    for i, (z, r) in enumerate(((1.462, .142), (1.502, .134))):   # Rollkragen
        F.schlauch([Vector((math.cos(t) * r, -.012 + math.sin(t) * r * .95, z)) for t in (2 * math.pi * k / 16 for k in range(17))], .030, [misch(WOLLE, farbe("#35609c"), .3 * (k % 2) + .15 * i) for k in range(17)], 7, gewichte={"brust": .6, "hals": .4})
    for x in (-.10, -.05, 0, .05, .10):       # Zopfmuster
        F.schlauch([Vector((x * (1 - .42 * glatt(1.30, 1.46, z)) , -.021 - ry * (1 - (abs(x) / .30) ** 2.4) ** .42 + cy_ * 0 - .003, z)) for z, ry, cy_ in ((.99, .196, 0), (1.06, .209, 0), (1.13, .216, 0), (1.20, .210, 0), (1.27, .198, 0), (1.34, .172, 0), (1.40, .152, 0), (1.45, .128, 0))],
                   .009, misch(WOLLE, farbe("#3f6cab"), .35), 6, gewichte=[rumpf(z) for z in (.99, 1.06, 1.13, 1.20, 1.27, 1.34, 1.40, 1.45)])

    F.marken["pulli"] = [(v_kopf, len(F.p))]
    # ---- Ölmantel: offen, mit Schößen bis übers Knie ----
    seg = 30
    M = [(1.485, .160, .140, .004, 52), (1.455, .212, .165, .004, 46), (1.425, .250, .184, .004, 41), (1.385, .277, .200, .002, 36), (1.33, .291, .216, -.002, 32), (1.25, .296, .234, -.008, 29), (1.12, .284, .246, -.016, 26), (1.00, .268, .236, -.012, 24), (.93, .262, .226, -.006, 23),
         (.86, .277, .241, -.001, 24), (.77, .299, .264, .003, 25), (.68, .321, .287, .008, 27), (.59, .342, .310, .012, 28), (.50, .362, .331, .017, 30), (.425, .376, .346, .020, 31)]
    R, C, W = [], [], []
    for i, (z, rx, ry, cy_, offen) in enumerate(M):
        aussen, innen = [], []
        for j in range(seg):
            a = math.radians(-90 + offen + (360 - 2 * offen) * j / (seg - 1)); c, s = math.cos(a), math.sin(a); e = 2 / 2.4
            f = 1 + .050 * math.sin(a * 7 + .8) * glatt(.90, .45, z)
            x, y = math.copysign(abs(c) ** e, c) * f, math.copysign(abs(s) ** e, s) * f
            aussen.append(Vector((x * rx, cy_ + y * ry, z))); innen.append(Vector((x * (rx - .016), cy_ + y * (ry - .016), z)))
        r = aussen + innen[::-1]; R.append(r)
        for j, q in enumerate(r):
            falte = .5 * (j % 2) * glatt(.95, .5, z) if j < seg else 0
            C.append(FUTTER if j >= seg else misch(misch(MANTEL, MANTEL2, falte), MANTEL2, .7 if i == len(M) - 1 else .25 if z > 1.44 else 0))
            W.append(schoss(q) if z < .93 else rumpf(z))
    F.teil([q for r in R for q in r], [(i * 2 * seg + j, i * 2 * seg + (j + 1) % (2 * seg), (i + 1) * 2 * seg + (j + 1) % (2 * seg), (i + 1) * 2 * seg + j) for i in range(len(M) - 1) for j in range(2 * seg)]
           + [tuple(range(2 * seg)), tuple(reversed(range((len(M) - 1) * 2 * seg, len(M) * 2 * seg)))], C, MATT, W)
    # Hoher Kragen
    kr = []
    for z, r, o in ((1.455, .185, 34), (1.500, .196, 38), (1.560, .218, 46), (1.566, .206, 46), (1.500, .178, 38), (1.455, .165, 34)):
        kr.append([(math.cos(a) * r, .012 + math.sin(a) * r * .88, z + .015 * math.sin(a)) for a in (math.radians(-90 + o + (360 - 2 * o) * j / 15) for j in range(16))])
    n = len(kr)
    F.teil([q for r in kr for q in r], [(i * 16 + j, i * 16 + j + 1, ((i + 1) % n) * 16 + j + 1, ((i + 1) % n) * 16 + j) for i in range(n) for j in range(15)] + [tuple(i * 16 for i in range(n)), tuple(i * 16 + 15 for i in reversed(range(n)))],
           [c for c in (MANTEL2, MANTEL, MANTEL, FUTTER, FUTTER, FUTTER) for _ in range(16)], MATT, {"brust": .8, "hals": .2})
    F.marken["oben"] = [(v_kopf, len(F.p))]
    v0 = len(F.p)
    for z, rx, ry, cy_, o in (M[5], M[6], M[7]):      # Knebel aus Messing
        a = math.radians(-90 + o + 11); e = 2 / 2.4; c, s = math.cos(a), math.sin(a)
        F.kugel((abs(c) ** e * rx, cy_ - abs(s) ** e * ry - .004, z), (.020, .012, .020), MESSING, 8, 4, GLANZ, rumpf(z))
    # Taschenklappe
    F.kasten((.262, -.135, .985), (.135, .030, .055), MANTEL2, .010, MATT, {"huefte": .7, "bauch": .3}, 1.02)
    # ---- Ärmel, breite Schultern, Pranken ----
    a, b, c = (Vector(GELENKE[n][0]) for n in ("oberarm.L", "unterarm.L", "hand.L"))
    r1, r2 = b - a, c - b
    O, U, Hd = {"oberarm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    F.schlauch([a + Vector((-.120, 0, .045)), a + Vector((-.086, 0, .040)), a + Vector((-.045, 0, .030)), a + Vector((-.014, 0, .020)), a + Vector((.012, 0, .008)), a + r1 * .16, a + r1 * .30, a + r1 * .62, a + r1 * .90, b + r2 * .10, b + r2 * .40, b + r2 * .72, b + r2 * .80],
               [.050, .090, .116, .127, .131, .130, .126, .112, .102, .102, .112, .120, .100], [MANTEL2, MANTEL, MANTEL, MANTEL, MANTEL, MANTEL, MANTEL, MANTEL, misch(MANTEL, MANTEL2, .5), misch(MANTEL, MANTEL2, .3), MANTEL, MANTEL, FUTTER], 16,
               gewichte=[{"brust": .8, "oberarm.L": .2}, {"brust": .62, "oberarm.L": .38}, {"brust": .45, "oberarm.L": .55}, {"brust": .28, "oberarm.L": .72}, {"brust": .15, "oberarm.L": .85}, {"brust": .05, "oberarm.L": .95}, O, O, {"oberarm.L": .7, "unterarm.L": .3}, {"oberarm.L": .25, "unterarm.L": .75}, U, U, U])
    F.schlauch([b + r2 * .56, b + r2 * .58, b + r2 * .75, b + r2 * .77], [.112, .128, .134, .118], [MANTEL2, MANTEL2, MANTEL, MANTEL2], 16, gewichte=U)      # Umschlag
    F.schlauch([b + r2 * .70, b + r2 * .92, b + r2 * 1.02], [.072, .070, .062], [WOLLE2, WOLLE, WOLLE2], 12, gewichte=[U, U, {"unterarm.L": .5, "hand.L": .5}])
    h = (Vector(GELENKE["hand.L"][1]) - c).normalized()
    ab("Koerper")
    F.kugel(c + h * .062, (.050, .078, .078), LEDER, 12, 8, gewichte=Hd)
    for i in range(4):
        y = -.066 + i * .038; l = (.92, 1.05, 1.0, .84)[i]
        w = c + h * .110 + Vector((.006, y, 0))
        F.schlauch([w, w + h * .046 * l + Vector((-.006, 0, 0)), w + h * .066 * l + Vector((-.044, 0, 0)), w + h * .040 * l + Vector((-.072, 0, 0))], [.0245, .0250, .0230, .018], [LEDER, misch(LEDER, LEDER2, .4), LEDER2, LEDER2], 7, gewichte=Hd)
    w = c + h * .036 + Vector((-.012, -.066, 0))
    F.schlauch([w, w + Vector((-.022, -.038, -.036)), w + Vector((-.038, -.032, -.078)), w + Vector((-.044, -.014, -.098))], [.028, .028, .024, .016], [LEDER, LEDER, LEDER2, LEDER2], 8, gewichte=Hd)
    # ---- Hose und Gummistiefel ----
    ab("Unterteil")
    BEIN = [((.105, .004, .92), .118, .140), ((.120, .002, .80), .124, .138), ((.136, -.004, .64), .114, .122), ((.145, -.006, .52), .104, .110), ((.147, -.004, .43), .106, .110), ((.149, .002, .34), .112, .116)]
    bw = [{"huefte": .75, "oberschenkel.L": .25}, {"huefte": .15, "oberschenkel.L": .85}, {"oberschenkel.L": 1}, {"oberschenkel.L": .8, "unterschenkel.L": .2}, {"oberschenkel.L": .25, "unterschenkel.L": .75}, {"unterschenkel.L": 1}]
    F.schlauch([m for m, _, _ in BEIN], [(rx, ry) for _, rx, ry in BEIN], [HOSE, HOSE, HOSE, misch(HOSE, HOSE2, .4), HOSE, HOSE2], 16, gewichte=bw, quer=(1, 0, 0), rippen=.18)
    ab("Schuhe")
    F.schlauch([(.149, .004, .400), (.149, .004, .395), (.149, .004, .345), (.149, .004, .340)], [.118, .134, .134, .120], RAND, 16, gewichte={"unterschenkel.L": 1})
    F.schlauch([(.149, .004, .360), (.150, .006, .26), (.150, .010, .17), (.150, .012, .10)], [.122, .108, .098, .100], [STIEFEL, STIEFEL, STIEFEL, STIEFEL2], 16,
               gewichte=[{"unterschenkel.L": 1}, {"unterschenkel.L": 1}, {"unterschenkel.L": .8, "fuss.L": .2}, {"fuss.L": .7, "unterschenkel.L": .3}])
    S = {"fuss.L": 1}
    schuh = [(.118, .062, .130), (.080, .080, .190), (.010, .084, .195), (-.060, .088, .165), (-.125, .096, .148), (-.185, .092, .128), (-.232, .066, .100), (-.254, .022, .076)]
    F.ringe([[(.156 + math.copysign(abs(math.cos(t)) ** .8, math.cos(t)) * bb, y, .050 + max(0, math.sin(t)) ** .85 * (hh - .050)) for t in (2 * math.pi * j / 14 for j in range(14))] for y, bb, hh in schuh], [STIEFEL2, STIEFEL, STIEFEL, STIEFEL, STIEFEL, misch(STIEFEL, farbe("#6f8f88"), .3), misch(STIEFEL, farbe("#6f8f88"), .4), STIEFEL], gewichte=S)
    def sohle(z, ein):
        r = []
        for j in range(20):
            t = 2 * math.pi * j / 20; y = math.sin(t) * (.198 - ein); bb = (.100 if y < 0 else .080) - ein
            r.append((.156 + math.copysign(abs(math.cos(t)) ** .75, math.cos(t)) * bb, -.066 + y, z + .014 * glatt(-.05, -.24, y)))
        return r
    F.ringe([sohle(0, .008), sohle(.008, 0), sohle(.046, 0), sohle(.054, .008)], [DUNKEL, DUNKEL, RAND, RAND], gewichte=S)
    m0 = len(F.p); F.spiegeln(v0, m0)
    # Die gespiegelte Seite gehört zu denselben Teilen
    vor_ = [t for t, i in F.grenzen if i <= v0][-1]
    F.grenzen += [(vor_, m0)] + [(t, i - v0 + m0) for t, i in list(F.grenzen) if v0 < i < m0]
    ab("Unterteil")
    F.ringe([oval(z, rx, ry, 0, 18) for z, rx, ry in ((.96, .200, .165), (.90, .215, .180), (.82, .218, .180), (.76, .180, .150), (.735, .09, .09))], HOSE, gewichte={"huefte": 1})
    # Gürtel mit Schlüsselbund
    F.ringe([oval(z, rx, ry, -.012, 20) for z, rx, ry in ((.925, .222, .192), (.930, .232, .202), (.972, .234, .206), (.977, .224, .196))], [LEDER2, LEDER, LEDER, LEDER2], gewichte={"huefte": 1})
    F.kasten((0, -.222, .950), (.082, .022, .066), MESSING, .009, GLANZ, {"huefte": 1}); F.kasten((0, -.234, .950), (.046, .010, .034), LEDER2, .003, MATT, {"huefte": 1})
    F.schlauch([Vector((-.120, -.232 + math.cos(t) * .006, .885 + math.sin(t) * .034)) + Vector((math.cos(t) * .034, 0, 0)) for t in (2 * math.pi * k / 12 for k in range(13))], .006, MESSING, 5, GLANZ, {"huefte": 1})
    for d in (-.022, 0, .024):
        F.schlauch([(-.120 + d, -.236, .858), (-.120 + d * 1.6, -.240, .785 + abs(d))], [.006, .007], EISEN if d else MESSING, 5, GLANZ, {"huefte": 1})
        F.kasten((-.112 + d * 1.6, -.240, .797 + abs(d)), (.022, .008, .018), EISEN if d else MESSING, .002, GLANZ, {"huefte": 1})
    ab("Waffe")
    flegel(F)
    ab("Koerper")
    F.marken["rumpf"] = [(v_kopf, len(F.p))]
    # ---- Nebelhorn in der linken Hand ----
    a = Vector((.500, -.06, .800)); q = {"horn": 1}
    F.schlauch([a + Vector((0, y, 0)) for y in (.17, .14, .02, -.10, -.19, -.255, -.270, -.235)], [.020, .014, .022, .036, .068, .120, .126, .060], [MESSING] * 5 + [misch(MESSING, farbe("#ffe08a"), .5), MESSING, LEDER2], 14, GLANZ, q, quer=(1, 0, 0))
    F.marken["rumpf"] = [(v_kopf, len(F.p))]
    ab("Ende")


def laterne(F, m, hoch, B):
    """Sturmlaterne um den Punkt m, `hoch` zeigt zum Dach."""
    ri = hoch.normalized(); qu = ri.cross(Vector((0, 1, 0)))
    qu = qu.normalized() if qu.length > .1 else Vector((1, 0, 0))
    # Boden, Glas mit Licht, Gitter, Dach
    F.schlauch([m - ri * .215, m - ri * .205, m - ri * .165, m - ri * .150], [.070, .120, .126, .104], [MESSING, MESSING, misch(MESSING, LEDER2, .3), MESSING], 12, GLANZ, B, quer=qu)
    F.schlauch([m - ri * .150, m - ri * .11, m - ri * .02, m + ri * .025], [.082, .098, .098, .080], [GLAS, tuple(1.5 * c for c in LEUCHT), tuple(1.5 * c for c in LEUCHT), GLAS], 12, LICHT, B, quer=qu)
    for k in range(6):
        d = Matrix.Rotation(math.pi * k / 3, 3, ri) @ qu
        F.schlauch([m - ri * .155 + d * .106, m - ri * .062 + d * .121, m + ri * .030 + d * .102], .0085, EISEN, 5, GLANZ, B)
    ring = [Matrix.Rotation(2 * math.pi * k / 12, 3, ri) @ qu * .119 - ri * .062 + m for k in range(13)]
    F.schlauch(ring, .008, EISEN, 5, GLANZ, B)
    F.schlauch([m + ri * .022, m + ri * .030, m + ri * .060, m + ri * .105, m + ri * .120, m + ri * .140], [.100, .134, .120, .058, .050, .015], [MESSING, MESSING, MESSING, misch(MESSING, LEDER2, .4), MESSING, MESSING], 12, GLANZ, B, quer=qu)


def kettenglied(F, m, laengs, quer, B, l=.058, b=.030, dick=.0105):
    """Längliches Eisenglied um m."""
    F.schlauch([m + laengs * (math.copysign(abs(math.cos(t)) ** .8, math.cos(t)) * l) + quer * (math.sin(t) * b) for t in (2 * math.pi * k / 10 for k in range(11))], dick, misch(EISEN, farbe("#9fb0bd"), .25), 4, GLANZ, B)


def flegel(F):
    """Griff, Kette und Laterne: hängt auf dem Rücken oder liegt in der Hand."""
    u, r = _u, _r; q1 = r.cross(Vector((0, 1, 0))).normalized(); q2 = r.cross(q1)
    H = {"hammer": 1}
    F.schlauch([u - r * .17, u - r * .155, u - r * .135, u - r * .125, u + r * .215, u + r * .225, u + r * .265, u + r * .275], [.018, .033, .033, .023, .025, .034, .032, .015], [MESSING, MESSING, MESSING, LEDER, LEDER2, EISEN, EISEN, EISEN], 9, GLANZ, H, quer=q1)
    for z in (-.08, -.02, .04, .10, .16): F.schlauch([u + r * z, u + r * (z + .018)], [.0285, .0285], misch(LEDER, farbe("#a5683a"), .5), 8, MATT, H, quer=q1)
    for i in range(5):
        kettenglied(F, u + r * (GRIFF + GLIED * (i + .5)), r, q1 if i % 2 else q2, {f"kette{i + 1}": 1})
    top = u + r * (GRIFF + GLIED * 5)
    kettenglied(F, top + r * .015, r, q2 if 5 % 2 == 0 else q1, {"kette6": 1}, .034, .034, .0105)
    laterne(F, top + r * .180, -r, {"kette6": 1})


def pruefen():
    studio(620, 900, 24)
    boden = Form(); boden.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80")); boden.netz("Boden", strahlen=1)
    for n, auge in (("vorn", (0, -6, 1.2)), ("seite", (-6, 0, 1.2)), ("schraeg", (-3.9, -4.4, 1.75)), ("hinten", (3.6, 4.6, 1.8))):
        kamera(auge, (0, .02, 1.04), 82); bild(n)
    bogen(["vorn", "seite", "schraeg", "hinten"], "onno")
    bpy.context.scene.render.resolution_y = 620
    for n, auge in (("k1", (0, -3, 1.72)), ("k2", (-1.9, -2.3, 1.76)), ("k3", (-3, -.4, 1.72))):
        kamera(auge, (0, -.04, 1.68), 150); bild(n)
    bogen(["k1", "k2", "k3"], "onno_kopf")


if __name__ == "__main__":
    leeren()
    Form.messen = "messen" in sys.argv
    import onno_koepfe
    onno_koepfe.GROB = True
    ob = bauen(onno_koepfe.GEWAEHLT).netz("Onno_Netz", kante=60, schatten=.32, strahlen=96, ruhig=.045)
    if Form.messen: print(sorted(Form.kosten.items(), key=lambda q: -q[1])[:14])
    T.GELENKE = GELENKE
    ar = T.skelett(ob); ar.name = "Onno"
    if "export" in sys.argv or "bewegung" in sys.argv or "kampf" in sys.argv:
        import onno_bewegung as W
        if "kampf" in sys.argv: W.pruefen_kampf(ar, sys.argv[sys.argv.index("kampf") + 1:])
        else:
            W.alle(ar, GELENKE); ausgeben("onno", animation=True)
            if "bilder" in sys.argv: W.pruefen(ar)
    elif "bilder" in sys.argv:
        for pb in ar.pose.bones:
            if pb.name == "horn": pb.scale = (.001, .001, .001)
        pruefen()
