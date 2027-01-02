"""Baukasten für Sojina, die Kriegerprinzessin: Skelett, Körper und sieben Entwürfe A bis G für Gesicht, Schmuck, Haare,
Oberteil, Unterteil, Schwert und Stiefel. Jedes Teil passt zu jedem anderen. A folgt der Skizze.

Haut und Haare tragen echte Farben. Stoff, Metall, Juwelen und Leder tragen nur die Nummer ihres Farbplatzes (Blau = 0),
die Farben dafür setzt die Dia-Show ein. Vorn ist -Y, links ist +X.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import tilda as T
import koepfe as KO
from tilda import bez, glatt

STOFF, STOFF2, AKZENT, SPITZE, METALL, METALL2, JUWEL, FUNKE, LEDER, LEDER2, KLINGE, FUTTER = range(12)
# Echte Farben für Teile, die immer gleich aussehen sollen, egal welches Farbdesign gewählt ist (Gold bleibt Gold)
GOLD, BRONZE, SILBER, EISEN = farbe("#c9973c"), farbe("#a5683a"), farbe("#c3cbd3"), farbe("#59616c")
def ton(slot, hell=1.0): return (slot[0] * hell, slot[1] * hell, max(slot[2] * hell, .02)) if isinstance(slot, tuple) else ((slot + .5) / 16, hell * .5, 0.0)
def metallisch(slot): return slot in (METALL, METALL2, KLINGE, GOLD, BRONZE, SILBER, EISEN)

# Heller Hauttyp, goldblondes Haar
KO.HAUT = T.HAUT = HAUT = farbe("#dfa587"); KO.HAUT2 = T.HAUT2 = HAUT2 = farbe("#bd7a62"); KO.ROUGE = farbe("#d4705e")
T.HAAR, T.HAAR2, T.HAAR3 = farbe("#5e4426"), farbe("#a07e4a"), farbe("#dcc38c")
KO.MESSING = farbe("#c9d2dc")
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))

NACKEN, KOPFMASS = 1.527, 1.10
def KT(p):
    """Kopfmaße aus koepfe.py an Sojinas Körper."""
    p = Vector(p); return Vector((p.x * KOPFMASS, .01 + (p.y - .01) * KOPFMASS, NACKEN + (p.z - 1.425) * KOPFMASS))

GELENKE = {
    "huefte": ((0, 0, 1.00), (0, 0, 1.10), None), "bauch": ((0, 0, 1.10), (0, 0, 1.24), "huefte"), "brust": ((0, 0, 1.24), (0, 0, 1.46), "bauch"),
    "hals": ((0, .008, 1.46), (0, .008, 1.527), "brust"), "kopf": ((0, .005, 1.527), (0, 0, 1.92), "hals"),
    "oberarm.L": ((.182, .005, 1.402), (.252, .005, 1.140), "brust"), "unterarm.L": ((.252, .005, 1.140), (.312, -.020, .905), "oberarm.L"), "hand.L": ((.312, -.020, .905), (.330, -.030, .80), "unterarm.L"),
    "oberschenkel.L": ((.092, 0, .97), (.100, -.006, .53), "huefte"), "unterschenkel.L": ((.100, -.006, .53), (.105, .014, .115), "oberschenkel.L"), "fuss.L": ((.105, .014, .115), (.112, -.16, .04), "unterschenkel.L"),
    "lid.L": (tuple(KT((.0565, -.1095, 1.584))), tuple(KT((.0565, -.18, 1.584))), "kopf"), "braue.L": (tuple(KT((.060, -.14, 1.630))), tuple(KT((.060, -.20, 1.630))), "kopf"),
}
for n in [n for n in GELENKE if n.endswith(".L")]:
    a, b, e = GELENKE[n]; GELENKE[n[:-1] + "R"] = ((-a[0], *a[1:]), (-b[0], *b[1:]), e.replace(".L", ".R"))
GELENKE["mund"] = (tuple(KT((0, -.13, 1.477))), tuple(KT((0, -.19, 1.477))), "kopf")
FAUST = Vector((.302, -.028, .832))          # Mitte der geschlossenen linken Hand
GRIFF = Vector((-FAUST.x, FAUST.y, FAUST.z))
GELENKE["griff"] = (tuple(GRIFF), tuple(GRIFF - Y * .2), "hand.R")


def kette(name, punkte, eltern):
    for i in range(len(punkte) - 1):
        GELENKE[f"{name}{i + 1}"] = (tuple(punkte[i]), tuple(punkte[i + 1]), eltern); eltern = f"{name}{i + 1}"
    return [f"{name}{i + 1}" for i in range(len(punkte) - 1)]

KETTEN = {}
for s, q in (("l", 1), ("r", -1)):
    KETTEN["haar_v" + s] = kette("haar_v" + s, [(q * .150, -.095, 1.66), (q * .140, -.120, 1.50), (q * .130, -.150, 1.35), (q * .128, -.155, 1.19)], "kopf")
    KETTEN["haar_h" + s] = kette("haar_h" + s, [(q * .115, .130, 1.66), (q * .120, .160, 1.48), (q * .115, .170, 1.29), (q * .110, .170, 1.10)], "kopf")
    for r, w in (("v", 32), ("s", 90), ("h", 148)):
        w = math.radians(w * q); g = lambda rad, z: (math.sin(w) * rad, -math.cos(w) * rad * .92, z)
        KETTEN[f"rock_{r}{s}"] = kette(f"rock_{r}{s}", [g(.165, 1.00), g(.235, .77), g(.285, .53), g(.325, .28)], "huefte")
KETTEN["haar_m"] = kette("haar_m", [(0, .185, 1.68), (0, .188, 1.48), (0, .185, 1.29), (0, .185, 1.10)], "kopf")
KETTEN["flecht"] = kette("flecht", [(0, .222, 1.74), (0, .226, 1.56), (0, .222, 1.38), (0, .216, 1.20), (0, .212, 1.02)], "kopf")
KETTEN["ohr"] = kette("ohr", [KT((.152, .006, 1.520)), KT((.153, .004, 1.487)), KT((.153, .002, 1.438))], "kopf")


def an_kette(p, name, frei=1.0, fest="kopf"):
    """Gewichte entlang einer Kette. `frei` 0 hängt fest am Körper."""
    k = KETTEN[name]; p = Vector(p); best = (9, 0)
    for i, n in enumerate(k):
        a, b = Vector(GELENKE[n][0]), Vector(GELENKE[n][1]); t = min(max((p - a).dot(b - a) / (b - a).length_squared, 0), 1); best = min(best, ((a.lerp(b, t) - p).length, i + t))
    x = min(max(best[1] - .4, 0), len(k) - 1); i = min(int(x), len(k) - 2)
    w = {k[i]: (1 - (x - i)) * frei, k[i + 1]: (x - i) * frei}
    if frei < 1: w[fest] = 1 - frei
    return w


class Kleidform(Form):
    def spiegle(self, von): self.spiegeln(von, len(self.p))

    def band(self, bahn, breit, slot, gew, hoch=.004, hell=1.0, quer=None, seg=6, mat=None, eck=2.0):
        r = breit if isinstance(breit, list) else [breit] * len(bahn)
        self.schlauch(bahn, [(b, min(hoch, b)) for b in r], ton(slot, hell), seg, (GLANZ if metallisch(slot) else MATT) if mat is None else mat, gew, quer=quer, eck=eck)

    def juwel(self, o, u, v, b, h, dick, gew, slot=JUWEL, fassung=METALL, rund=False):
        """Geschliffener Stein als Karo in der Ebene u, v, mit Fassung und hellem Kern. Von beiden Seiten gleich."""
        o, u, v = Vector(o), Vector(u).normalized(), Vector(v).normalized(); n = u.cross(v)
        eck = [(math.cos(2 * math.pi * i / 10) , math.sin(2 * math.pi * i / 10)) for i in range(10)] if rund else [(0, 1), (.5, .5), (1, 0), (.5, -.5), (0, -1), (-.5, -.5), (-1, 0), (-.5, .5)]
        ring = lambda f, t: [o + u * x * b * f + v * y * h * f + n * t for x, y in eck]
        if fassung is not None:
            for t in (1,):
                self.ringe([ring(1.0, -dick * .55), ring(1.26, -dick * .30), ring(1.26, dick * .30), ring(1.0, dick * .55)], ton(fassung), GLANZ, gew)
        k = len(eck); glanz = [.70, 1.5, .85, 1.15, .6, .95, .75, 1.7, .9, 1.2]
        self.ringe([ring(.02, -dick), ring(.55, -dick), ring(1.0, -dick * .35), ring(1.0, dick * .35), ring(.55, dick), ring(.02, dick)], [ton(slot, glanz[(j + r) % 8]) for r in range(6) for j in range(k)], GLANZ, gew)
        m = o + u * -b * .16 + v * h * .20
        self.kugel(m, tuple(abs(u[i]) * b * .15 + abs(v[i]) * h * .15 + abs(n[i]) * dick * 1.06 for i in range(3)), ton(FUNKE), 6, 4, LICHT, gew)

    def ranke(self, o, u, v, r, gew, dreh=1, slot=METALL, dick=.0026, start=0.0, weit=1.35, n=13):
        """Schnörkel: eine Spirale in der Ebene u, v."""
        o, u, v = Vector(o), Vector(u), Vector(v); p = []
        for i in range(n):
            t = i / (n - 1); a = start + dreh * 2 * math.pi * weit * t; q = r * (1 - .80 * t); p.append(o + u * math.cos(a) * q + v * math.sin(a) * q)
        self.schlauch(p, [dick * (1 - .35 * i / (n - 1)) for i in range(n)], ton(slot, 1.1), 5, GLANZ, gew)
        self.kugel(p[-1], dick * 1.7, ton(slot, 1.2), 6, 4, GLANZ, gew)


# ---------------------------------------------------------------- Körper
RUMPF = [  # z, halbe Breite, Tiefe vorn, Tiefe hinten
    (.90, .150, .100, .120), (.98, .166, .112, .130), (1.05, .152, .104, .116), (1.12, .127, .092, .094), (1.17, .121, .088, .088), (1.24, .133, .096, .096), (1.31, .152, .106, .106),
    (1.37, .165, .100, .108), (1.41, .168, .084, .100), (1.445, .140, .068, .086), (1.475, .088, .058, .070), (1.50, .058, .052, .058)]


def rumpf(z, a, ab=0.0):
    """Punkt auf dem Körper in Höhe z beim Winkel a (0 = vorn, 90° = links), um `ab` abgehoben."""
    z0 = min(max(z, RUMPF[0][0]), RUMPF[-1][0]); i = max(k for k in range(len(RUMPF) - 1) if RUMPF[k][0] <= z0); A, B = RUMPF[i], RUMPF[i + 1]; t = (z0 - A[0]) / (B[0] - A[0])
    V, N = RUMPF[max(i - 1, 0)], RUMPF[min(i + 2, len(RUMPF) - 1)]
    def w(j):
        m0, m1 = (B[j] - V[j]) / (B[0] - V[0]) * (B[0] - A[0]), (N[j] - A[j]) / (N[0] - A[0]) * (B[0] - A[0]); return (2 * t ** 3 - 3 * t * t + 1) * A[j] + (t ** 3 - 2 * t * t + t) * m0 + (3 * t * t - 2 * t ** 3) * B[j] + (t ** 3 - t * t) * m1
    s, c = math.sin(a), math.cos(a); e = 2 / 2.25; x = math.copysign(abs(s) ** e, s) * (w(1) + ab); y = -math.copysign(abs(c) ** e, c) * ((w(2) if c > 0 else w(3)) + ab)
    if c > 0: y -= .034 * sum(math.exp(-((x - q * .066) / .050) ** 2) for q in (-1, 1)) * math.exp(-((z - 1.318) / .052) ** 2)
    return Vector((x, y + .004, z))


def rumpfgewicht(z):
    if z < 1.03: return {"huefte": 1}
    if z < 1.17: t = glatt(1.03, 1.17, z); return {"huefte": 1 - t, "bauch": t}
    t = glatt(1.17, 1.30, z); return {"bauch": 1 - t, "brust": t}


def koerper(F):
    n = 28; W = [2 * math.pi * j / n for j in range(n)]
    zz = [1.04, 1.07, 1.10, 1.17, 1.24, 1.29, 1.33, 1.37, 1.40, 1.425, 1.45, 1.475, 1.495]
    F.ringe([[rumpf(z, a, -.004) for a in W] for z in zz], [HAUT] * len(zz), gewichte=[rumpfgewicht(z) for z in zz])
    # Hose in der Farbe der Strümpfe: reicht bis unters Mieder und ist im Schritt geschlossen, unterm Rock ist nie Haut zu sehen
    hz = [(.822, .04), (.828, .34), (.846, .66), (.875, .90), (.91, 1.0), (.95, 1.0), (1.00, 1.0), (1.05, 1.0), (1.09, 1.0), (1.125, 1.0), (1.1251, .96)]
    F.ringe([[Vector((rumpf(z, a, .0015).x * k, rumpf(z, a, .0015).y * k, z)) for a in W] for z, k in hz], [ton(FUTTER, 1.0)] * len(hz), gewichte=[rumpfgewicht(z) for z, _ in hz])
    F.schlauch([(0, .012, 1.455), (0, .010, 1.50), (0, .010, 1.60)], [(.066, .058), (.052, .050), (.050, .050)], misch(HAUT, HAUT2, .22), 16, gewichte=[{"brust": 1}, {"hals": 1}, {"kopf": 1}], quer=(1, 0, 0))
    v0 = len(F.p)
    # Schlüsselbein
    F.schlauch([(.018, -.060, 1.452), (.075, -.064, 1.458), (.140, -.034, 1.452)], [(.007, .004), (.008, .005), (.004, .003)], misch(HAUT, HAUT2, .10), 6, gewichte={"brust": 1})
    # Arme: schlank, aber mit Schulter, Bizeps und Unterarm
    a, b, c = (Vector(GELENKE[q][0]) for q in ("oberarm.L", "unterarm.L", "hand.L")); r1, r2 = b - a, c - b; O, U, H = {"oberarm.L": 1}, {"unterarm.L": 1}, {"hand.L": 1}
    F.schlauch([a + Vector((-.070, 0, .012)), a + Vector((-.030, 0, .014)), a + r1 * .03 + Vector((.004, 0, 0)), a + r1 * .20 + Vector((.006, 0, 0)), a + r1 * .40, a + r1 * .55 + Vector((0, -.004, 0)), a + r1 * .72, a + r1 * .90, b, b + r2 * .14 + Vector((.004, 0, 0)), b + r2 * .32 + Vector((.004, 0, 0)), b + r2 * .60, b + r2 * .88, c + r2 * .04],
               [.030, .052, .058, .057, .049, .050, .045, .038, .038, .043, .045, .037, .0275, .026], [misch(HAUT, HAUT2, q) for q in (.1, .05, 0, 0, .10, 0, .05, .14, .16, .05, 0, 0, .05, .1)], 14,
               gewichte=[{"brust": 1}, {"brust": .7, "oberarm.L": .3}, {"brust": .25, "oberarm.L": .75}, O, O, O, O, {"oberarm.L": .8, "unterarm.L": .2}, {"oberarm.L": .5, "unterarm.L": .5}, {"oberarm.L": .15, "unterarm.L": .85}, U, U, {"unterarm.L": .8, "hand.L": .2}, {"unterarm.L": .4, "hand.L": .6}])
    # Hand: geschlossen um einen Griff, der entlang Y läuft
    f = FAUST; F.kugel(c + Vector((.012, -.004, -.050)), (.021, .040, .047), HAUT, 12, 8, gewichte=H)
    for i, y in enumerate((-.033, -.011, .011, .032)):
        r = .0285 - .001 * abs(i - 1); p = [f + Vector((math.cos(w) * r, y, math.sin(w) * r)) for w in (math.radians(q) for q in (62, 22, -20, -62, -108, -152, -196))]
        F.schlauch(p, [.0115, .0135, .0130, .0125, .0120, .0110, .0085], [misch(HAUT, HAUT2, q) for q in (0, .0, .06, 0, .06, .02, .12)], 8, gewichte=H, quer=(0, 1, 0))
    p = [c + Vector((-.004, -.026, -.020)), f + Vector((-.022, -.036, .034)), f + Vector((-.034, -.036, .010)), f + Vector((-.026, -.030, -.018))]
    F.schlauch(bez(p, 6), [.0150, .0155, .0145, .0135, .0120, .0080], HAUT, 8, gewichte=H)
    # Beine in dunklen Strumpfhosen
    d = [((.080, .006, .96), .088, .100), ((.092, .002, .86), .090, .098), ((.096, -.002, .74), .080, .088), ((.099, -.006, .62), .066, .073), ((.100, -.012, .54), .057, .062), ((.101, -.004, .48), .054, .058), ((.103, .010, .38), .058, .064), ((.104, .014, .26), .048, .052), ((.105, .014, .13), .036, .040)]
    gw = [{"huefte": .6, "oberschenkel.L": .4}, {"huefte": .1, "oberschenkel.L": .9}, {"oberschenkel.L": 1}, {"oberschenkel.L": 1}, {"oberschenkel.L": .55, "unterschenkel.L": .45}, {"oberschenkel.L": .15, "unterschenkel.L": .85}, {"unterschenkel.L": 1}, {"unterschenkel.L": 1}, {"unterschenkel.L": 1}]
    F.schlauch([q[0] for q in d], [(q[1], q[2]) for q in d], [ton(FUTTER, 1.0)] * len(d), 14, gewichte=gw, quer=(1, 0, 0))
    F.spiegle(v0)


# ---------------------------------------------------------------- Gesichter
G0 = dict(sprossenton=.30, schmal=.335, wange=.0050, kinn=.0065, auge=.0445, ax=.0545, oben=25, unten=22, schraeg=7, iris="#2f9a63", nase=.0190, spitze=1.536, nb=.88, mund=.0265, laecheln=.0022, schief=0, ober=.0070, unter=.0098, lippe="#c2646a",
          braue=((.020, 1.627), (.062, 1.643), (.104, 1.634)), brd=.0054, sprossen=8, nasenrot=.18)
GESICHTER = {
    "A": G0,                                                                       # kühl und ruhig
    "B": {**G0, "oben": 21, "schraeg": 9, "schmal": .330, "braue": ((.019, 1.620), (.060, 1.638), (.105, 1.638)), "brd": .0064, "laecheln": .0004, "iris": "#3f9d58", "sprossen": 7},      # streng
    "C": {**G0, "oben": 29, "unten": 24, "schraeg": 5, "schmal": .355, "laecheln": .0050, "auge": .0465, "braue": ((.022, 1.634), (.062, 1.650), (.102, 1.634)), "iris": "#37a878", "sprossen": 6},      # freundlichere Seite
    "D": {**G0, "oben": 22, "unten": 19, "schmal": .300, "kinn": .008, "nase": .0205, "braue": ((.020, 1.623), (.064, 1.641), (.106, 1.630)), "brd": .0068, "iris": "#5b9a4a", "ober": .0064, "sprossen": 10},      # markant
    "E": {**G0, "oben": 27, "unten": 22, "schraeg": 9, "schief": .0040, "laecheln": .0040, "iris": "#46b06a", "sprossen": 14, "lippe": "#bf6a60"},      # selbstsicher, viele Sommersprossen
    "F": {**G0, "oben": 24, "unten": 21, "schraeg": 11, "schmal": .375, "nb": .84, "ober": .0082, "unter": .0106, "iris": "#7fd6b4", "lippe": "#b9566b", "braue": ((.020, 1.628), (.066, 1.651), (.105, 1.634)), "brd": .0048, "sprossen": 5},      # hellgrüne Eisaugen
}
GESICHTER["G"] = {**G0, "oben": 23, "unten": 20, "schraeg": 8, "schmal": .320, "kinn": .007, "braue": ((.019, 1.622), (.062, 1.641), (.105, 1.634)), "brd": .0062, "laecheln": .0010, "iris": "#3aa06e", "sprossen": 9}      # entschlossen
# Edler und ruhiger: schmale Mandelaugen, längeres Oval, feine Nase, kleiner Mund, schlanke Brauen
for _g in GESICHTER.values():
    if _g is G0: continue
    _g.update(oben=_g["oben"] - 8, unten=_g["unten"] - 7, schraeg=_g["schraeg"] + 1, schmal=_g["schmal"] + .035, kinn=_g["kinn"] + .0045, nb=_g["nb"] * .88, mund=_g["mund"] * .92, brd=_g["brd"] * .82, auge=_g["auge"] + .0030, ax=.0560)
GESICHTER["A"] = {**G0, "oben": 17, "unten": 15, "schraeg": 8, "ax": .0560, "schmal": .370, "kinn": .0110, "nb": .77, "mund": .0244, "brd": .0044, "auge": .0475, "laecheln": .0014, "braue": ((.020, 1.621), (.062, 1.639), (.106, 1.631))}
for _g in GESICHTER.values(): _g.update(irisgross=.84, strich=7.5, unterstrich=True, wimperort=74, wimpern=((_g["oben"] + 1, .013), (_g["oben"] + 5, .010)), nase=_g["nase"] + .0015)
BRAUEN = (farbe("#5a4122"), farbe("#8a6a3c"))


# Gesicht mit echter Anatomie (echtkopf.py, Frauenkopf). Die alten Fassungen stehen in Git vor dem 02.01.2027.
# Edel, kühl und stark: gerade Nase, kräftiger weicher Kiefer, ruhiger Mund, tiefe Brauen nah am Mandelauge
ECHT = dict(auf=.02, schraeg=.0026, auge=1.25, nase=(.74, .96), hoecker=.0022, kiefer=.29, oval=.085, weich=12, voll=.98, mund=.74, laecheln=.0058, iris=.60, braue=.84, brauhoch=.0235, kinn=1.413, froh=.08)
ECHT_EIGEN = {"A": dict(laecheln=.0042, auf=.06, brauhoch=.026), "B": dict(laecheln=.0008, auf=-.06, froh=0, brauhoch=.0215, kiefer=.22), "C": dict(laecheln=.0075, froh=.10, auf=.14, auge=1.24, brauhoch=.029, kiefer=.26, hoecker=.0008),
              "D": dict(kiefer=.16, hoecker=.0045, nase=(.84, 1.02), braue=.95, auf=-.02, kinn=1.410), "E": dict(laecheln=.0065, froh=.08, auf=.06), "F": dict(kiefer=.31, voll=1.08, nase=(.70, .90), hoecker=.0008, auge=1.25, braue=.66), "G": {}}


GESICHT_GROB = False      # nur das Gesicht sparsam, für die Skin-Teile


def gesicht(F, b, male=None, **anders):
    """male(G, auf) legt Zusätze auf die Haut, noch in den Maßen des kleinen Schädels. `anders`: Farben oder Formwerte aus ECHT."""
    import echtkopf      # erst hier, es übernimmt die Hautfarben beim Laden
    s, v = {**ECHT, **ECHT_EIGEN[b]}, {**GESICHTER[b], "irisgross": 1}
    for k, w in anders.items(): (s if k in s and k != "iris" else v)[k] = w
    def braue(G, auf):
        """Innen tief, schlanker Bogen, nach außen spitz: entschlossen, nicht böse."""
        z = auf.ort["braue"]; bb = bez([(.0185, 0, z - .0075), (.060, 0, z + .0130), (.105, 0, z - .0035)], 11); k = s["braue"]
        G.schlauch([auf(q.x, q.z, .0012) for q in bb], [(.0068 * k * q, .0022 * (.4 + .6 * q)) for q in (.50, .88, 1, .98, .92, .82, .70, .56, .42, .26, .06)], [misch(*BRAUEN, .05 + .05 * i) for i in range(11)], 8, MATT, {"braue.L": 1}, quer=(0, 0, 1), eck=2.4)
    alt, KO.GROB = KO.GROB, KO.GROB or GESICHT_GROB
    G = Kleidform(); auf = echtkopf.gesicht(G, s, {**v, "ohrring": False, "hals": False, "eigene_braue": braue, "wangenrot": .52, "rotweit": 1.15, "schatten": 1.35, "mundfein": .052, "dreiecke": 4300, "sprossenkraft": .62, "nasenrot": 0}, "frau"); KO.GROB = alt
    if male: male(G, auf)
    G.p = [KT(p) for p in G.p]; anhaengen(F, G); return auf


def anhaengen(F, G):
    n = len(F.p); F.p += G.p; F.c += G.c; F.m += G.m; F.w += G.w; F.f += [tuple(i + n for i in fl) for fl in G.f]


# ---------------------------------------------------------------- Haare
def haarfarbe(t, streu): return KO.haarton(min(max(.16 + .70 * t, 0), 1), streu)


# Im Spiel sieht man sie von der Seite: Dort beginnt das vordere Haar weiter hinten, damit das Gesicht frei bleibt
VORN = [48]
# Fürs Spiel: weniger, dafür breitere Strähnen mit weniger Ecken. Das bleibt glatter als nachträgliches Ausdünnen
SPAR = [False]
def haare(F, b):
    """Langes glattes Haar. Von einem Scheitel laufen flache Bänder über den Kopf, hinter dem Ohr oder davor herab und enden ausgefranst."""
    v = {"A": {}, "B": dict(vorn=0, zurueck=True), "C": dict(schlaefe=True), "D": dict(scheitel=-.045, einseitig=True), "E": dict(kranz=True, vorn=5), "F": dict(lang=.14, vorn=9, welle=.012), "G": dict(vorn=0, zurueck=True, schlaefe=True),
         "I": dict(lang=.14, vorn=7, zoepfchen=True), "J": dict(vorn=0, zurueck=True, lang=.06)}[b]
    r = random.Random(ord(b)); G = Kleidform(); H = KO.Frisur(G, ord(b)); H.haube((0, .25, 1.0), KO.rand_glatt(1.724), 80, 8, .016, .0026)
    if SPAR[0]: G.c = [haarfarbe(.34, 0)] * len(G.p)
    G.p = [KT(p) for p in G.p]; anhaengen(F, G)
    sx, lang = v.get("scheitel", 0), v.get("lang", 0)
    def straehne(q, w, aussen, ende, breit, lage, frans=True):
        """w: Winkel am Kopf, 0 vorn bis 180 hinten."""
        a = math.radians(w); start = Vector((sx * 5.0 * max(0, 1 - w / 120), -.60 + .92 * min(1, w / 150), .80)).normalized(); ziel = Vector((q * math.sin(a), -math.cos(a) * (1 if w > 80 else .92), -.10 if w > 80 else .02)).normalized()
        p = []
        for i in range(6):
            d = KO.slerp(start, ziel, i / 5).normalized(); s = KO.schaedel(d); ab = .006 + .020 * math.sin(math.pi * min(.62, .12 + i / 5 * .7)) + lage * (1 + i * .08) + .007 * glatt(.45, .95, i / 5) + .006 * math.exp(-((i / 5 - .30) / .16) ** 2) * (w > 80); p.append(KT(KO.KOPF + s + s.normalized() * ab))
        if w < 80:      # vor der Schulter
            k = "haar_v" + ("l" if q > 0 else "r"); f = (w - 46) / 34; x = q * (.106 + .061 * f)
            p += [Vector((q * (.163 + .013 * f + lage), -.106 + .048 * f - lage, 1.62)), Vector((x + q * (.037 + lage), -.112 + .032 * f - lage, 1.50)), Vector((x + q * .016, -.146 + .034 * f - lage, 1.39)), Vector((x + q * .003, -.172 + .034 * f - lage, 1.30)), Vector((x - q * .004, -.158 + .030 * f - lage, ende + .06)), Vector((x + r.uniform(-.012, .012), -.150 + .03 * f + r.uniform(-.008, .008), ende))]
        else:           # hinter dem Ohr auf den Rücken
            f = (w - 95) / 85; k = "haar_m" if f > .72 else "haar_h" + ("l" if q > 0 else "r"); x = q * .189 * math.cos(math.radians(90 * max(f, 0))) ** .8 if f < 1 else 0
            y = .106 + .096 * glatt(0, .8, f)
            p += [Vector((x * 1.02, y - .004 + lage, 1.60)), Vector((x * .98, y + .006 + lage, 1.48)), Vector((x * .95, y + .012 + lage, 1.36)), Vector((x * .94, y + .010 + lage, 1.25)), Vector((x * .92, y + .006 + lage, ende + .07)), Vector((x * .92 + r.uniform(-.014, .014), y + r.uniform(-.004, .014), ende))]
        n = 11 if SPAR[0] else 18; bahn = glaetten(p, n); streu = r.uniform(-.13, .15)
        if v.get("welle"): bahn = [c + X * v["welle"] * math.sin(i * 17 / (n - 1) * .95 + w * .11) * glatt(5, 11, i * 17 / (n - 1)) for i, c in enumerate(bahn)]
        tief = lambda c: glatt(1.66, 1.54, c.z)
        prof = [min(1, .55 + i * (.28 if SPAR[0] else .15)) * (1 if i < n - 3 else (.86, .56, .06)[i - n + 3]) for i in range(n)]
        F.schlauch(bahn, [(breit * k2, .0071 * k2 ** .5) for k2 in prof], [haarfarbe(i / (n - 1), streu) for i in range(n)], 4 if SPAR[0] else 6, MATT, [an_kette(c, k, tief(c)) for c in bahn], quer=tuple(querrichtung(q, w)), eck=1.5)
    def querrichtung(q, w): a = math.radians(w); return Vector((math.cos(a) * q, math.sin(a), .02))
    for q in (1, -1):
        for lage, n in (((0, 14), (.009, 12), (.015, 7)) if SPAR[0] else ((0, 19), (.008, 16), (.014, 9))):
            for i in range(n):
                w = 96 + 84 * (i + (.5 if lage else 0)) / (n - 1); straehne(q, min(w, 180), 0, 1.065 - lang + r.uniform(-.045, .045), .0170 * (1.35 if SPAR[0] else 1) * r.uniform(.80, 1.20), lage)
        m = v.get("vorn", 8) * 2 * 28 // (28 + (VORN[0] - 48))
        if v.get("einseitig"): m = 20 if q > 0 else 9
        for i in range(m): straehne(q, VORN[0] + (76 - VORN[0]) * i / max(m - 1, 1), 0, (1.20 - lang * .5 if i % 4 else 1.33) + r.uniform(-.05, .05), .0135 * r.uniform(.85, 1.15), .008 * (i % 3))
        if v.get("zurueck"):       # vorderes Haar straff nach hinten gedreht
            for i in range(12):
                w = math.radians(3 + 6.4 * i); a = Vector((q * math.sin(w) * .72, -math.cos(w) * .70 - .06, .72 - .30 * i / 11)).normalized(); e = Vector((q * (.10 + .05 * i), .80, .62 - .07 * i)).normalized(); streu = r.uniform(-.10, .12); bahn = []
                for j in range(9): u = KO.slerp(a, e, j / 8).normalized(); s = KO.schaedel(u); bahn.append(KT(KO.KOPF + s + s.normalized() * (.004 + .021 * math.sin(math.pi * min(.6, .05 + j / 8)))))
                F.schlauch(bahn, [(.0135 * c, .0065 * c) for c in (.5, .9, 1, 1, 1, 1, .95, .8, .4)], [haarfarbe(.08 + .45 * j / 8, streu) for j in range(9)], 6, gewichte={"kopf": 1}, quer=tuple((bahn[8] - bahn[0]).cross(bahn[4] - KT(KO.KOPF)).normalized()), eck=1.5)
        if v.get("schlaefe"):      # je ein dünner Zopf neben dem Gesicht
            zopf(F, [KT((q * .128, -.092, 1.668)), KT((q * .160, -.108, 1.600)), Vector((q * .172, -.118, 1.62)), Vector((q * .160, -.140, 1.48)), Vector((q * .140, -.176, 1.34)), Vector((q * .136, -.172, 1.17))], 20, .0095, "haar_v" + ("l" if q > 0 else "r"))
    if v.get("zoepfchen"):         # viele dünne Zöpfchen zwischen dem offenen Haar
        for q in (1, -1):
            for i in range(3): zopf(F, [KT((q * (.118 + .012 * i), -.100 + .022 * i, 1.680)), KT((q * (.150 + .006 * i), -.106 + .022 * i, 1.600)), Vector((q * (.166 + .012 * i), -.128 + .026 * i, 1.60)), Vector((q * (.158 + .012 * i), -.150 + .024 * i, 1.46)), Vector((q * (.138 + .014 * i), -.190 + .022 * i, 1.32)), Vector((q * (.132 + .014 * i), -.184 + .020 * i, 1.12 - .05 * (i % 2)))], 17, .0088, "haar_v" + ("l" if q > 0 else "r"))
            for i in range(3): w = math.radians(22 + 24 * i); x, y = math.sin(w) * .205, .100 + .135 * math.cos(w); zopf(F, [KT((q * math.sin(w) * .110, .060 + .110 * math.cos(w), 1.735)), KT((q * math.sin(w) * .165, .040 + .150 * math.cos(w), 1.660)), Vector((q * x, y, 1.62)), Vector((q * x, y + .004, 1.42)), Vector((q * x * .97, y + .004, 1.22)), Vector((q * x * .95, y, .98 + .05 * (i % 2)))], 22, .0088, "haar_h" + ("l" if q > 0 else "r"))
    if v.get("kranz"):             # geflochtener Kranz hinter der Krone
        p = [KT((math.sin(w) * .158, .030 - math.cos(w) * .095, 1.735 - .040 * abs(math.sin(w)) + .02)) for w in (math.radians(-125 + 250 * i / 12) for i in range(13))]; zopf(F, p, 34, .0135, None, perle=False)
    zopf(F, [KT((0, .150, 1.700)), KT((0, .186, 1.660)), Vector((0, .226, 1.66)), Vector((0, .230, 1.50)), Vector((0, .226, 1.34)), Vector((0, .220, 1.18)), Vector((0, .216, 1.02 - lang))], 34, .0150, "flecht")


def glaetten(p, n):
    """Gleichmäßig verteilte Punkte auf einer weichen Kurve genau durch p."""
    p = [Vector(q) for q in p]; k = len(p); fein = []
    for i in range(k - 1):
        a, b, c, d = p[max(i - 1, 0)], p[i], p[i + 1], p[min(i + 2, k - 1)]
        for j in range(8): u = j / 8; fein.append(((b * 2) + (c - a) * u + (a * 2 - b * 5 + c * 4 - d) * u * u + (b * 3 - a - c * 3 + d) * u ** 3) / 2)
    fein.append(p[-1]); weg = [0]
    for a, b in zip(fein, fein[1:]): weg.append(weg[-1] + (b - a).length)
    aus, j = [], 0
    for i in range(n):
        s = weg[-1] * i / (n - 1)
        while j < len(weg) - 2 and weg[j + 1] < s: j += 1
        aus.append(fein[j].lerp(fein[j + 1], min(1, (s - weg[j]) / max(weg[j + 1] - weg[j], 1e-9))))
    return aus


def zopf(F, leit, m, g, name, perle=True):
    """Dünne geflochtene Strähne: Glieder legen sich abwechselnd von links und rechts übereinander, unten eine Perle."""
    p = glaetten(leit, m + 1); hinten = Vector(leit[0]).y > 0
    for i in range(m):
        o, t = p[i], (p[i + 1] - p[i]); l = t.length; t = t.normalized(); n = Vector((o.x, o.y, 0)).normalized() if name else (o - KT(KO.KOPF)).normalized(); n = (n - t * n.dot(t)).normalized(); q = t.cross(n) * (1 if i % 2 else -1); dick = g * (1 - .35 * i / m)
        w = {"kopf": 1} if not name else an_kette(o, name, glatt(1.70, 1.60, o.z))
        F.schlauch([o + q * dick * .95 - t * l * .75, o + q * dick * .80 + n * dick * .45 - t * l * .1, o - q * dick * .05 + n * dick * .55 + t * l * .7, o - q * dick * .75 + t * l * 1.3], [dick * .30, dick * .66, dick * .66, dick * .24], [haarfarbe(.25 + .5 * i / m + d, .05 if i % 2 else -.04) for d in (0, .25, .2, 0)], 6, gewichte=w)
    if perle:
        e, w = p[-1], an_kette(p[-1], name); F.schlauch([e + Z * .020, e + Z * .008, e - Z * .006], [g * .62, g * .85, g * .62], ton(METALL), 10, GLANZ, w); F.juwel(e - Z * .030, X, Z, g * .75, g * 1.45, g * .55, w)


# ---------------------------------------------------------------- Krone und Ohrringe
KOPFG = {"kopf": 1}


def kronenort(w, hoch=0.0, neig=.30):
    """Punkt auf dem Kronenreif beim Winkel w (Grad, 0 = vorn) und dazu hinauf um `hoch`, leicht nach außen geneigt."""
    a = math.radians(w); c = math.cos(a); p = Vector((math.sin(a) * .156, .004 - c * (.146 if c > 0 else .150), 1.738 - .052 * (1 - max(c, -.2)))); aus = Vector((math.sin(a), -c, 0)); auf = (Z + aus * neig * .5).normalized(); return p + auf * hoch, aus, auf


def krone(F, b):
    G = Kleidform(); K = KOPFG
    P = lambda w, h=0.0: kronenort(w, h)[0]
    def reif(von, bis, h, breit, slot=METALL, hoch=.004, n=31): G.band([P(von + (bis - von) * i / (n - 1), h) for i in range(n)], breit, slot, K, hoch, quer=(0, 0, 1))
    def stein(w, h, gb, gh, dick=.006, **k): p, aus, auf = kronenort(w, h); G.juwel(p, auf.cross(aus), auf, gb, gh, dick, K, **k)
    def bogenspitze(w, br, h, dick=.0034):
        """Zwei Schwünge, die sich nach oben zu einer Spitze treffen, darin Schnörkel, obenauf ein Karo."""
        for q in (1, -1):
            G.schlauch([P(w + q * br, .004), P(w + q * br * .86, h * .30), P(w + q * br * .42, h * .50), P(w + q * br * .14, h * .72), P(w, h * .96)], [dick * 1.15, dick, dick, dick * .9, dick * .7], ton(METALL, 1.1), 6, GLANZ, K)
        return P(w, h)
    def schnoerkel(w, h, r, d, st=0.0): p, aus, auf = kronenort(w, h); G.ranke(p, auf.cross(aus), auf, r, K, d, start=st, dick=.0022)
    if b == "A":            # wie gezeichnet: sieben Spitzen mit Karos, in der Mitte die höchste, Schnörkel an den Seiten
        reif(-98, 98, 0, .0058); reif(-94, 94, .010, .0022)
        bogenspitze(0, 17, .086, .0042); stein(0, .092, .0085, .0135); stein(0, .035, .0125, .0195, .008)
        for q in (1, -1):
            for w, h, br in ((31, .062, 11.5), (54, .050, 10.5), (76, .040, 10)): bogenspitze(q * w, br, h); stein(q * w, h + .007, .0062, .0098, .005); schnoerkel(q * (w - 3), .016, .0085, q, math.pi / 2)
            schnoerkel(q * 12.5, .022, .0070, -q, 0)
    if b == "B":            # Kriegerreif: breites glattes Band mit Stirnplatte
        reif(-180, 180, .006, .0135, n=49); reif(-180, 180, .020, .0030, METALL2, .0055, 49); reif(-180, 180, -.008, .0030, METALL2, .0055, 49)
        for w, h, br in ((0, .060, 15), (24, .040, 9), (-24, .040, 9)):
            p = [P(w - br, .010), P(w - br * .3, .024), P(w, h), P(w + br * .3, .024), P(w + br, .010), P(w, .002)]; aus = kronenort(w)[1]; G.ringe([[q - aus * .003 for q in p], [q + aus * .003 for q in p], [q.lerp(P(w, .018), .3) + aus * .0055 for q in p]], ton(METALL, 1.05), GLANZ, K)
        stein(0, .024, .0125, .0175, .009)
        for w in (24, -24, 48, -48, 72, -72): stein(w, .007, .0060, .0075, .007)
    if b == "C":            # keltischer Knoten: zwei verschlungene Bänder
        for ph in (0, math.pi):
            n = 97; G.schlauch([kronenort(-150 + 300 * i / (n - 1), .016 + .0125 * math.sin(ph + i * math.pi / 6))[0] + kronenort(-150 + 300 * i / (n - 1))[1] * .0035 * math.cos(ph + i * math.pi / 6) for i in range(n)], .0036, [ton(METALL, 1.15 if ph else .9)] * n, 5, GLANZ, K)
        reif(-150, 150, -.003, .0036); reif(-150, 150, .035, .0030)
        bogenspitze(0, 13, .080, .0040); stein(0, .082, .0072, .0115); stein(0, .046, .0105, .0150, .009)
        for q in (1, -1): bogenspitze(q * 25, 9, .058); stein(q * 25, .062, .0055, .0085, .005)
    if b == "D":            # hohe Königskrone rundum
        reif(-180, 180, 0, .0080, n=49); reif(-180, 180, .014, .0026, METALL2, .006, 49)
        for i in range(11):
            w = -150 + 30 * i; h = .100 - .038 * abs(math.sin(math.radians(w / 2))) - (.022 if i % 2 == 0 else 0)
            bogenspitze(w, 13.5, h, .0040); stein(w, h + .007, .0065, .0110, .005); stein(w, .028, .0048, .0070, .005)
        stein(0, .032, .0115, .0175, .009)
    if b == "E":            # Silberzweige mit Blättern
        for q in (1, -1):
            G.schlauch([P(q * w, .003 + .006 * math.sin(w * .12)) for w in range(0, 126, 7)], [.0046 - .0022 * w / 125 for w in range(0, 126, 7)], ton(METALL), 6, GLANZ, K)
            for i in range(10):
                w = 9 + 11.5 * i; h = .044 * (1 - .045 * i); s = 1 if i % 2 else .62
                a, e = P(q * w, .004), P(q * (w + 7), h * s + .012); aus = kronenort(q * w)[1]; G.schlauch([a, a.lerp(e, .3) + aus * .002, a.lerp(e, .65) + aus * .003, e], [(.0016, .0014), (.0062 * s + .0015, .0018), (.0052 * s + .001, .0016), (.0005, .0005)], ton(METALL, 1.0 + .25 * (i % 2)), 6, GLANZ, K, quer=tuple(kronenort(q * w)[2].cross(aus)))
                if i in (2, 5): stein(q * (w + 4), .004, .0050, .0070, .008)
        bogenspitze(0, 10, .062, .0036); stein(0, .034, .0110, .0170, .008); stein(0, .068, .0055, .0090, .005)
    if b == "F":            # Eiskrone aus aufragenden Kristallen
        reif(-112, 112, 0, .0062)
        for i in range(13):
            w = -96 + 16 * i; h = (.074 if i % 2 == 0 else .046) * (1 - .45 * abs(w) / 96) + (.022 if i == 6 else 0); r = .0085 if i % 2 == 0 else .0062
            p, aus, auf = kronenort(w); q = auf.cross(aus); e = P(w * 1.04, h)
            ring = lambda o, f: [o + (q * math.cos(2 * math.pi * j / 6) + aus * math.sin(2 * math.pi * j / 6)) * r * f for j in range(6)]
            G.ringe([ring(p + auf * .002, .75), ring(p.lerp(e, .55), 1.0), ring(p.lerp(e, .80), .72), ring(e, .04)], [ton(JUWEL if i % 2 == 0 else METALL, (.7, 1.5, .95, 1.25, .8, 1.6)[j]) for _ in range(4) for j in range(6)], GLANZ, K)
        stein(0, .012, .0110, .0140, .010)
    if b == "G":            # Flügelreif: Band über der Stirn, an den Schläfen Schwingen
        reif(-180, 180, .002, .0085, n=49); reif(-180, 180, .012, .0026, METALL2, .0055, 49); reif(-180, 180, -.008, .0026, METALL2, .0055, 49); stein(0, .012, .0130, .0200, .009)
        for q in (1, -1):
            schnoerkel(q * 13, .010, .0075, -q, 0)
            for i in range(5):
                w = 70 + 7 * i; a = P(q * w, -.002 + .004 * i); e = P(q * (w + 34 - 3 * i), .098 - .017 * i) + kronenort(q * w)[1] * .016; aus = kronenort(q * w)[1]; quer = (e - a).cross(aus)
                G.schlauch([a, a.lerp(e, .35) + aus * .006, a.lerp(e, .72) + aus * .006, e], [(.0050, .0024), (.0105, .0026), (.0085, .0020), (.0006, .0006)], ton(METALL, 1.15 - .10 * i), 6, GLANZ, K, quer=tuple(quer))
            p, aus, auf = kronenort(q * 68, .002); G.juwel(p + aus * .004, auf.cross(aus), auf, .0075, .0095, .008, K)
    G.p = [KT(p) for p in G.p]; anhaengen(F, G); ohrringe(F, b)


def ohrringe(F, b):
    """Links hängen Perlen untereinander mit einem Stern am Ende, rechts sitzt ein einzelnes Karo."""
    k = KETTEN["ohr"]; A = [Vector(GELENKE[k[0]][0]), Vector(GELENKE[k[1]][0]), Vector(GELENKE[k[1]][1])]; a, b1 = {k[0]: 1}, {k[1]: 1}
    F.kugel(A[0], .0080, ton(METALL, 1.2), 10, 7, GLANZ, a); F.kugel(A[0] - Z * .019, .0062, ton(METALL, 1.2), 9, 6, GLANZ, a); F.kugel(A[1], .0044, ton(METALL, 1.2), 8, 5, GLANZ, b1)
    if b in "AEF":     # vierzackiger Stern
        o = A[2] + Z * .012; s = [(0, 1), (.24, .24), (.72, 0), (.24, -.24), (0, -1), (-.24, -.24), (-.72, 0), (-.24, .24)]; ring = lambda f, t: [o + Y * x * .019 * f + Z * y * .021 * f + X * t for x, y in s]
        F.ringe([ring(.05, -.0055), ring(1, 0), ring(.05, .0055)], [ton(JUWEL if b == "F" else METALL, 1.3 if j % 2 else .9) for _ in range(3) for j in range(8)], GLANZ, b1)
    else: F.juwel(A[2] + Z * .012, Y, Z, .0085, .0150, .005, b1)
    o = KT((-.154, .004, 1.514)); F.juwel(o - Z * .004, Y, Z, .0095, .0165, .006, KOPFG)


# ---------------------------------------------------------------- Kleid
def rockgewicht(p, a, t):
    """Oben fest an der Hüfte, darunter zwischen den zwei nächsten Stoffketten."""
    w = math.degrees(math.atan2(math.sin(a), math.cos(a))); orte = [(-148, "hr"), (-90, "sr"), (-32, "vr"), (32, "vl"), (90, "sl"), (148, "hl"), (212, "hr"), (-212, "hl")]; orte.sort()
    i = max(k for k in range(len(orte) - 1) if orte[k][0] <= w + 1e-6); (w0, n0), (w1, n1) = orte[i], orte[min(i + 1, len(orte) - 1)]; u = min(max((w - w0) / (w1 - w0), 0), 1); u = u * u * (3 - 2 * u); frei = glatt(.05, .36, t); aus = {}
    for n, g in ((n0, 1 - u), (n1, u)):
        for k, x in an_kette(p, "rock_" + n, frei, "huefte").items(): aus[k] = aus.get(k, 0) + x * g
    return aus


BUNDWEITE = .335


class Rock:
    """Glockiger Rock. `lang(a)` ist die Höhe des Saums beim Winkel a, `saum(a)` hängt Bögen oder Zacken an die Kante."""
    def __init__(self, lang, weite=.35, falten=11, amp=.055, oben=1.115, saum=None, ab=0.0): self.lang, self.weite, self.falten, self.amp, self.oben, self.saum, self.ab = lang if callable(lang) else (lambda a: lang), weite, falten, amp, oben, saum, ab
    def punkt(self, a, t, ab=0.0):
        z = self.oben + (self.lang(a) - self.oben) * t; g = min(1, max(0, (self.oben - z) / .85)); r = .1315 + (self.weite - .1315) * (1 - (1 - g) ** 1.75); f = 1 + self.amp * glatt(.05, .8, t) * (math.sin(self.falten * a) + .35 * math.sin((self.falten * 2 + 1) * a + 1)); r = r * f + self.ab + ab
        # Am Bund sind alle Röcke gleich geformt, damit jedes Oberteil auf jeden Rock passt
        b = glatt(.89, .985, z); r += (.1315 + (BUNDWEITE - .1315) * (1 - (1 - g) ** 1.75) + self.ab + ab - r) * b
        if self.saum: z += self.saum(a) * glatt(.90, 1.0, t)
        return Vector((math.sin(a) * r, -math.cos(a) * r * (.80 + .13 * glatt(0, .4, g)) + .004, z))
    def bau(self, F, slot=STOFF, von=-180, bis=180, n=66, stufen=11, dicke=.008, hell=lambda a, t: 1.0, saumslot=None, saumab=.91):
        W = [math.radians(von + (bis - von) * i / (n - 1)) for i in range(n)]; T_ = [i / stufen for i in range(stufen + 1)]
        T_ = sorted(set([t for t in T_ if abs(t - saumab) > .03] + [saumab, saumab + .001] * bool(saumslot is not None))); R, C, G = [], [], []
        for t in T_:
            aussen = [self.punkt(a, t) for a in W]; innen = [self.punkt(a, t, -dicke) for a in W]; R.append(aussen + innen[::-1])
            falte = lambda a: .84 + .26 * (.5 + .5 * math.sin(self.falten * a)) * glatt(.05, .7, t) + .10 * (1 - glatt(.05, .7, t))
            s = saumslot if saumslot is not None and t > saumab else slot
            C += [ton(s, falte(a) * hell(a, t)) for a in W] + [ton(FUTTER, .9)] * n; w = [rockgewicht(p, a, t) for p, a in zip(aussen, W)]; G += w + w[::-1]
        F.ringe(R, C, MATT, G)
    def linie(self, F, t, breit, slot, von=-180, bis=180, n=73, hoch=.004, welle=None, ab=.004, mat=None, hell=1.0):
        W = [math.radians(von + (bis - von) * i / (n - 1)) for i in range(n)]; T_ = [t + (welle(i) if welle else 0) for i in range(n)]; p = [self.punkt(a, u, ab) for a, u in zip(W, T_)]
        F.schlauch(p, [(breit, hoch)] * n, ton(slot, hell), 5, (GLANZ if metallisch(slot) else MATT) if mat is None else mat, [rockgewicht(q, a, u) for q, a, u in zip(p, W, T_)], quer=(0, 0, 1))
    def knoten(self, F, t, hub, slot, von=-180, bis=180, n=145, schritt=6, breit=.0042):
        for ph in (0, math.pi): self.linie(F, t, breit, slot, von, bis, n, .0035, lambda i: hub * math.sin(ph + i * math.pi / schritt), .005)


def mieder(F, oben, unten, slot, ab=.007, hell=None, mat=MATT, n=56, stufen=12, rock=None, dicke=.006):
    """Oberteil zwischen den Kurven unten(a) und oben(a), rundum geschlossen."""
    W = [2 * math.pi * j / n - math.pi for j in range(n)]; R, C, G = [], [], []
    def p(a, z, d):
        q = rumpf(z, a, d)
        if rock and z < rock.oben:
            u = (rock.oben - z) / (rock.oben - rock.lang(a)); k = rock.punkt(a, u, d)
            if (k.x ** 2 + k.y ** 2) > (q.x ** 2 + q.y ** 2): q = Vector((k.x, k.y, z))
        return q
    for i in range(stufen + 1):
        t = i / stufen; zz = [unten(a) + (oben(a) - unten(a)) * t for a in W]; R.append([p(a, z, ab) for a, z in zip(W, zz)]); C += [ton(slot, hell(a, z) if hell else 1.0) for a, z in zip(W, zz)]; G += [rumpfgewicht(z) for z in zz]
    zz = [oben(a) for a in W]; R.append([p(a, z - .004, ab - dicke - .006) for a, z in zip(W, zz)]); C += [ton(STOFF2, .8)] * n; G += [rumpfgewicht(z) for z in zz]
    zz = [unten(a) for a in W]; R.insert(0, [p(a, z + .004, ab - dicke - .004) for a, z in zip(W, zz)]); C = [ton(STOFF2, .8)] * n + C; G = [rumpfgewicht(z) for z in zz] + G
    F.ringe(R, C, mat, G)
    return p


def kante(F, p, kurve, slot, breit=.006, hoch=.0045, ab=.009, n=57, von=-180, bis=180, versatz=0.0, mat=None):
    W = [math.radians(von + (bis - von) * i / (n - 1)) for i in range(n)]; zz = [kurve(a) + versatz for a in W]
    F.band([p(a, z, ab) for a, z in zip(W, zz)], breit, slot, [rumpfgewicht(z) for z in zz], hoch, quer=(0, 0, 1), mat=mat)


def rueschen(F, bahn, aus, breit, gew, slot=SPITZE, wellen=9, ab=Vector((0, 0, -1))):
    """Gekräuselte Kante: ein Streifen, der hin und her wellt und in Bögen endet."""
    n = len(bahn); R = []
    for i, (o, d) in enumerate(zip(bahn, aus)):
        s = math.sin(i * math.pi / 1.5); o, d = Vector(o), Vector(d); l = breit * (.82 + .18 * abs(math.sin(i * math.pi / 3))); R.append([o, o + ab * l * .5 + d * (.006 + .005 * s), o + ab * l + d * (.008 + .009 * s), o + ab * l + d * (.005 + .009 * s), o + ab * l * .5 + d * (.002 + .005 * s), o - d * .004])
    F.ringe(R, [ton(slot, 1.08 if i % 3 == 1 else .86) for i in range(n) for _ in range(6)], MATT, gew)


def armpunkte():
    a, b, c = (Vector(GELENKE[q][0]) for q in ("oberarm.L", "unterarm.L", "hand.L")); return a, b - a, b, c - b
OG = {"oberarm.L": 1}; UG = {"unterarm.L": 1}


def puff(F, slot=STOFF, r=.092, lang=.42, ruesche=True, ab=0.0, bund=AKZENT):
    """Puffärmel mit Bündchen und Rüsche (linke Seite)."""
    a, r1, _, _ = armpunkte(); d = r1.normalized(); q = Vector((0, 1, 0)); e = d.cross(q).normalized(); n = 26; R, C, G = [], [], []
    prof = [(-.16, .050), (-.12, .070), (-.02, .92 * r), (.12, r), (.26, .97 * r), (.38, .78 * r), (.46, .058)]
    for i, (t, rad) in enumerate(prof):
        o = a + r1 * (ab + t * lang / .46) + Vector((-.012, 0, 0)) + (e if e.x > 0 else -e) * rad * .08
        for j in range(n):
            w = 2 * math.pi * j / n; f = 1 + (.055 if 0 < i < 6 else 0) * (1 if j % 2 else -1) * (.4 + abs(i - 3) * .28); C.append(ton(slot, 1.12 if j % 2 else .80)); G.append({"brust": max(0, .55 - i * .22), "oberarm.L": 1 - max(0, .55 - i * .22)})
        R.append([o + (q * math.cos(2 * math.pi * j / n) + e * math.sin(2 * math.pi * j / n)) * rad * (1 + (.055 if 0 < i < 6 else 0) * (1 if j % 2 else -1) * (.4 + abs(i - 3) * .28)) for j in range(n)])
    F.ringe(R, C, MATT, G)
    o = a + r1 * (ab + lang); F.schlauch([o - d * .010, o + d * .002, o + d * .012], [.057, .061, .057], ton(bund), 18, MATT if bund != METALL else GLANZ, OG)
    if ruesche:
        k = 37; W = [2 * math.pi * i / (k - 1) for i in range(k)]; aus = [(q * math.cos(w) + e * math.sin(w)) for w in W]; rueschen(F, [o + d * .008 + u * .055 for u in aus], aus, .036, OG, ab=d)


def armschiene(F, slot=METALL, stein=True, lang=(.22, .86)):
    _, _, b, r2 = armpunkte(); d = r2.normalized(); T_ = [lang[0], lang[0] + .03, (lang[0] + lang[1]) / 2, lang[1] - .03, lang[1]]
    F.schlauch([b + r2 * t + Vector((.003, 0, 0)) for t in T_], [.051, .053, .047, .038, .037], ton(slot), 16, GLANZ if slot in (METALL, METALL2) else MATT, UG)
    for t, r in ((T_[1], .0545), (T_[3], .040)): F.schlauch([b + r2 * (t - .02), b + r2 * (t + .02)], r, ton(METALL2 if slot == METALL else METALL), 16, GLANZ, UG)
    o = b + r2 * .52 + Vector((.050, -.004, 0)); F.ranke(o + d * .038, d, Y, .014, UG, 1); F.ranke(o - d * .040, -d, Y, .015, UG, 1)
    if stein: F.juwel(o - X * .004, Y, -d, .011, .018, .007, UG)


def schulterplatte(F, lagen=3, slot=METALL, spitz=.0):
    """Gewölbte Platten über der Schulter, Kante abgesetzt."""
    a, r1, _, _ = armpunkte(); d = r1.normalized(); e = Vector((1, 0, .25)).normalized(); n = 13
    for l in range(lagen):
        o = a + d * (.030 * l) + X * (.004 + .004 * l); rad = .083 - .006 * l; R = []
        for i in range(7):
            h = math.radians(82 - 17 * i); reihe = []
            for t in (1.0, .93):
                z = [o + (e * math.cos(h) * math.cos(w) + Y * math.sin(w) * (.55 + .45 * math.cos(h)) + Z * math.sin(h) * math.cos(w) * .9) * rad * t + e * spitz * math.exp(-(w / .4) ** 2) * glatt(3, 6, i) for w in (math.radians(-88 + 176 * j / (n - 1)) for j in range(n))]; reihe += z if t == 1 else z[::-1]
            R.append(reihe)
        F.ringe(R, [ton(METALL2 if i == 6 else slot, 1.05 - .06 * l) for i in range(7)], GLANZ, {"brust": .45, "oberarm.L": .55} if l == 0 else OG)
    o = a + X * .092 + Z * .012; F.juwel(o, Y, Z, .013, .019, .009, {"brust": .45, "oberarm.L": .55})


def strahlen(F, p, oben, unten, slot=AKZENT, winkel=(0, 14, 29, 46), spitze=None):
    """Linien, die vom Ausschnitt in der Spitze des Mieders zusammenlaufen."""
    ziel = unten(0) + .012 if spitze is None else spitze
    for w0 in winkel:
        for q in ((1, -1) if w0 else (1,)):
            b, g = [], []
            for i in range(12):
                t = i / 11; w = math.radians(q * w0 * (1 - t) ** .72 * (1 + .25 * math.sin(math.pi * t))); z = (oben(math.radians(q * w0)) - .006) * (1 - t) + ziel * t; b.append(p(w, z, .0095)); g.append(rumpfgewicht(z))
            F.band(b, .0036 if w0 else .0046, slot, g, .0040, quer=(1, 0, 0))


def guertel(F, p, z, breit, slot, kurve=None, schnalle=True):
    k = kurve or (lambda a: z - .020 * math.exp(-(a / .8) ** 2)); W = [2 * math.pi * i / 48 - math.pi for i in range(49)]
    F.schlauch([p(a, k(a), .014) for a in W], [(breit, .007)] * 49, ton(slot), 8, GLANZ if metallisch(slot) else MATT, [rumpfgewicht(k(a)) for a in W], quer=(0, 0, 1), eck=3)
    for v in (1, -1): F.schlauch([p(a, k(a) + v * breit * .92, .018) for a in W], .0028, ton(METALL), 5, GLANZ, [rumpfgewicht(k(a)) for a in W])
    if schnalle:
        o = p(0, k(0), .024); g = rumpfgewicht(k(0)); F.juwel(o, X, Z, .021, .027, .011, g)
        for q in (1, -1): F.ranke(o + X * q * .042, X * q, Z, .014, g, q, dick=.003)


BOGEN = lambda n, h: (lambda a: -h * abs(math.sin(n * a / 2)) ** .55)


BUND = Rock(.30, BUNDWEITE, 11, 0)


def oberteil(F, b):
    """Mieder, Ausschnitt, Ärmel, Schultern und Gürtel. A folgt der Skizze, die anderen sind Abwandlungen von höfisch bis kampfbereit."""
    rund = lambda a: 1.432 - .072 * math.exp(-(a / .62) ** 2) + .010 * math.exp(-((abs(a) - 1.2) / .4) ** 2)
    v_unten = lambda a: 1.098 - .105 * max(0, 1 - abs(a) / .85) ** 1.25
    halb = lambda q: 1.0 + q
    s = None
    if b == "A":
        p = mieder(F, rund, v_unten, STOFF, rock=BUND, hell=lambda a, z: 1.0 if abs(a) > .82 else .82); strahlen(F, p, rund, v_unten); kante(F, p, rund, SPITZE, .0075, .006); kante(F, p, v_unten, METALL, .0050, .005, .010); F.juwel(p(0, 1.352, .016), X, Z, .010, .015, .007, {"brust": 1})
        s = len(F.p); puff(F)
    if b == "B":           # Kriegerin: vorn geschlitzt, Schulterplatten, Gürtel, Armschienen
        p = mieder(F, rund, v_unten, STOFF, rock=BUND, hell=lambda a, z: .9); strahlen(F, p, rund, v_unten, METALL, (0, 24)); kante(F, p, rund, METALL, .0060, .006); guertel(F, p, 1.105, .021, LEDER)
        s = len(F.p); schulterplatte(F, 3); armschiene(F)
    if b == "C":           # Keltenkönigin: lang, weite Glockenärmel, Knotenborten
        p = mieder(F, rund, v_unten, STOFF, rock=BUND, hell=lambda a, z: 1.0 if abs(a) > .30 else .7); kante(F, p, rund, METALL, .0060, .006); guertel(F, p, 1.085, .016, METALL, lambda a: 1.085 - .055 * max(0, 1 - abs(a) / 1.2))
        for ph in (0, math.pi):
            zz = [1.09 + .0095 * i for i in range(27)]; F.band([p(.12 * math.sin(ph + i * math.pi / 5), z, .011) for i, z in enumerate(zz)], .0036, METALL, [rumpfgewicht(z) for z in zz], .004, quer=(1, 0, 0))
        torc(F); s = len(F.p); glocke(F)
    if b == "D":           # Rüstungskleid: Brustpanzer, Hüftplatten, vorn kürzer
        p = mieder(F, rund, v_unten, METALL, .010, rock=BUND, mat=GLANZ, hell=lambda a, z: 1.0 if abs(a) > .75 else 1.15); strahlen(F, p, rund, v_unten, METALL2, (0, 20, 42)); kante(F, p, rund, METALL2, .0065, .007, .013); kante(F, p, v_unten, METALL2, .0065, .007, .013)
        F.juwel(p(0, 1.345, .022), X, Z, .014, .021, .010, {"brust": 1})
        s = len(F.p); schulterplatte(F, 4, spitz=.016); armschiene(F)
    if b == "E":           # Hochland: knielang, Karotuch über der Schulter, Fellkragen, Lederschienen
        p = mieder(F, rund, v_unten, STOFF, rock=BUND, hell=lambda a, z: .92); schnuerung(F, p); kante(F, p, rund, LEDER, .0060, .006); guertel(F, p, 1.100, .024, LEDER); tuch(F, p); fell(F)
        s = len(F.p); puff(F, SPITZE, .078, .40, False, bund=LEDER); armschiene(F, LEDER, False)
    if b in "FH":          # F: Herzausschnitt mit schulterfreien Puffärmeln. H: dazu die Armschienen von B
        herz = lambda a: 1.392 - .030 * math.exp(-(a / .16) ** 2) + .010 * math.exp(-((abs(a) - .55) / .3) ** 2)
        p = mieder(F, herz, v_unten, STOFF, .008, rock=BUND, hell=lambda a, z: .85 + .9 * max(0, z - 1.10)); strahlen(F, p, herz, v_unten, METALL, (0, 12, 26, 44)); kante(F, p, herz, METALL, .0050, .006); kante(F, p, v_unten, METALL, .0050, .005, .011)
        F.juwel(p(0, 1.330, .018), X, Z, .013, .022, .009, {"brust": 1}); halsband(F); s = len(F.p); puff(F, AKZENT, .080, .34, True, .13, METALL)
        if b == "H": armschiene(F)
    if b == "G":           # volle Rüstung mit kurzem Waffenrock
        halsz = lambda a: 1.462 - .010 * math.cos(a); p = mieder(F, halsz, v_unten, METALL, .013, rock=BUND, mat=GLANZ, hell=lambda a, z: 1.0 + .12 * math.cos(a)); strahlen(F, p, lambda a: 1.440, v_unten, METALL2, (0, 22, 48)); kante(F, p, halsz, METALL2, .0065, .008, .015); kante(F, p, v_unten, METALL2, .0065, .008, .016)
        F.schlauch([(0, .010, 1.452), (0, .010, 1.478), (0, .012, 1.512), (0, .013, 1.522)], [(.088, .078), (.070, .066), (.066, .064), (.070, .068)], [ton(METALL), ton(METALL, 1.1), ton(METALL), ton(METALL2)], 24, GLANZ, {"brust": .7, "hals": .3}, quer=(1, 0, 0))
        F.juwel(p(0, 1.350, .026), X, Z, .017, .026, .011, {"brust": 1})
        for q in (1, -1): F.ranke(p(q * .32, 1.395, .018), X * q, Z, .017, {"brust": 1}, -q, dick=.003); F.ranke(p(q * .30, 1.245, .018), X * q, -Z, .015, {"brust": 1}, -q, dick=.003)
        guertel(F, p, 1.100, .015, LEDER); s = len(F.p)
        schulterplatte(F, 4, spitz=.024); armschiene(F); panzerglieder(F)
    if s is not None: F.spiegle(s)


def unterteil(F, b):
    """Rock mit Saum, Hüft- und Beinplatten."""
    s = None
    if b == "A":
        R = Rock(.27, .365, 11, .050); R.bau(F, saumslot=AKZENT, saumab=.885); R.linie(F, .885, .0048, METALL)
        S = Rock(.285, .366, 11, .050, saum=BOGEN(34, .046), ab=.001); streifen(F, S, .93)
    if b in "BH":           # Kriegerin: vorn geschlitzt, Schulterplatten, Gürtel, Armschienen
        R = Rock(lambda a: .30 + .10 * math.exp(-(a / .5) ** 2), .36, 11, .055)
        for von, bis in ((24, 336),): R.bau(F, von=von, bis=bis, saumslot=AKZENT, saumab=.90); R.linie(F, .90, .0044, METALL, von, bis)
        V = Rock(.40, .30, 7, .02, ab=-.004); V.bau(F, STOFF2, -21, 21, 15, saumslot=AKZENT, saumab=.92); V.knoten(F, .84, .016, METALL, -17, 17, 25, 4, .0035); V.linie(F, .92, .004, METALL, -21, 21, 15)
        if b == "H":           # Die gewählte Mischung: Rock von B mit der Bogenspitze von A, auch am Einsatz vorn
            streifen(F, Rock(lambda a: R.lang(a) + .004, .361, 11, .055, saum=BOGEN(34, .046), ab=.009), .925, 24, 336, 181)
            streifen(F, Rock(.404, .301, 7, .02, saum=BOGEN(34, .040), ab=.003), .935, -21, 21, 33)
    if b == "C":           # Keltenkönigin: lang, weite Glockenärmel, Knotenborten
        R = Rock(.12, .395, 10, .055); R.bau(F, saumslot=STOFF2, saumab=.86, stufen=12); R.linie(F, .86, .0045, METALL); R.linie(F, .985, .0055, METALL); R.knoten(F, .923, .024, METALL)
    if b == "D":           # Rüstungskleid: Brustpanzer, Hüftplatten, vorn kürzer
        R = Rock(lambda a: .50 - .24 * (.5 - .5 * math.cos(a)), .35, 12, .055, saum=BOGEN(30, .030)); R.bau(F, saumslot=AKZENT, saumab=.90); R.linie(F, .90, .0044, METALL)
        s = len(F.p)
        for w, l in ((42, .20), (88, .23), (134, .20)): hueftplatte(F, R, w, l)
    if b == "E":           # Hochland: knielang, Karotuch über der Schulter, Fellkragen, Lederschienen
        R = Rock(.47, .32, 14, .075); R.bau(F, saumslot=AKZENT, saumab=.88, hell=lambda a, t: 1.0 if int((a + 7) * 7) % 2 else .86); R.linie(F, .88, .004, METALL); R.linie(F, .80, .0030, AKZENT)
        U = Rock(.42, .315, 14, .075, saum=BOGEN(30, .020), ab=-.006); streifen(F, U, .90)
    if b == "F":           # Spitze Blütenblätter
        n, h = 9, .09; zack = lambda a: -h * (1 - abs((a * n / math.pi) % 2 - 1)); L = lambda a: .20 + .10 * math.exp(-(a / .9) ** 2)
        R = Rock(lambda a: L(a) + zack(a), .36, n, .045); R.bau(F, STOFF2, n=113, stufen=9); R.linie(F, .992, .0036, METALL, n=113, hoch=.0055, ab=-.002)
    if b == "G":           # volle Rüstung mit kurzem Waffenrock
        R = Rock(.66, .235, 8, .02); V = Rock(.36, .30, 9, .03, ab=.004)
        for m in (0, 180): V.bau(F, STOFF, m - 27, m + 27, 19, saumslot=AKZENT, saumab=.92); V.linie(F, .92, .004, METALL, m - 27, m + 27, 19); V.knoten(F, .82, .018, METALL, m - 21, m + 21, 31, 4, .0036)
        s = len(F.p)
        for w, l in ((46, .22), (86, .25), (126, .22)): hueftplatte(F, R, w, l)
        beinplatten(F)
    if s is not None: F.spiegle(s)


def panzerglieder(F):
    """Platten für Oberarm, Ellbogen und Handrücken (linke Seite)."""
    a, r1, b, r2 = armpunkte(); d = r1.normalized()
    F.schlauch([a + r1 * t for t in (.36, .40, .62, .82, .85)], [.055, .057, .054, .047, .046], ton(METALL, .95), 16, GLANZ, OG); F.schlauch([a + r1 * .81, a + r1 * .86], .0495, ton(METALL2), 16, GLANZ, OG)
    e = {"oberarm.L": .5, "unterarm.L": .5}; F.kugel(b + Vector((.010, .012, 0)), (.044, .046, .044), ton(METALL, 1.05), 14, 8, GLANZ, e); F.juwel(b + Vector((.056, .008, 0)), Y, Z, .010, .015, .007, e)
    c = Vector(GELENKE["hand.L"][0]); H = {"hand.L": 1}
    for i in range(3): F.kugel(c + Vector((.026 - .001 * i, -.004, -.026 - .022 * i)), (.013, .042 - .002 * i, .017), ton(METALL, 1.1 - .08 * i), 12, 6, GLANZ, H)


def beinplatten(F):
    """Platten für Oberschenkel und Knie (linke Seite)."""
    W = [math.radians(-105 + 210 * i / 12) for i in range(13)]; R = []; T_ = [(.80, .087, .096), (.74, .086, .094), (.66, .076, .084), (.60, .069, .077)]
    for z, x, y in T_: R.append([Vector((.097 + math.sin(w) * x, -.002 - math.cos(w) * y, z)) for w in W] + [Vector((.097 + math.sin(w) * (x - .008), -.002 - math.cos(w) * (y - .008), z)) for w in reversed(W)])
    F.ringe(R, [ton(METALL2), ton(METALL), ton(METALL, 1.05), ton(METALL2)], GLANZ, {"oberschenkel.L": 1})
    k = {"oberschenkel.L": .5, "unterschenkel.L": .5}; F.kugel((.101, -.050, .535), (.050, .034, .050), ton(METALL, 1.1), 14, 8, GLANZ, k); F.juwel((.101, -.086, .535), X, Z, .012, .017, .007, k)


def streifen(F, S, ab, von=-180, bis=180, n=205):
    """Nur die Bogenspitze am Saum."""
    W = [math.radians(von + (bis - von) * i / (n - 1)) for i in range(n)]; R, C, G = [], [], []
    for t in (ab, .97, 1.0): aus, inn = [S.punkt(a, t, .001) for a in W], [S.punkt(a, t, -.003) for a in W]; R.append(aus + inn[::-1]); w = [rockgewicht(q, a, t) for q, a in zip(aus, W)]; G += w + w[::-1]; C += [ton(SPITZE, .80 + .28 * abs(math.sin(17 * a)))for a in W] + [ton(SPITZE, .7)] * n
    F.ringe(R, C, MATT, G)


def torc(F):
    """Keltischer Halsreif, gedreht und vorn offen."""
    g = {"brust": .6, "hals": .4}; p = [Vector((math.sin(w) * .080, .012 - math.cos(w) * .074, 1.482 - .020 * math.cos(w))) for w in (math.radians(16 + 328 * i / 40) for i in range(41))]
    for ph in (0, math.pi): F.schlauch([q + Vector((q.x, q.y, 0)).normalized() * .0045 * math.cos(ph + i * .9) + Z * .0045 * math.sin(ph + i * .9) for i, q in enumerate(p)], .0056, ton(METALL, 1.1 if ph else .85), 6, GLANZ, g)
    for q in (p[0], p[-1]): F.kugel(q, .0125, ton(METALL, 1.15), 10, 7, GLANZ, g)


def halsband(F):
    g = {"hals": 1}; F.band([Vector((math.sin(w) * .0535, .010 - math.cos(w) * .0535, 1.525)) for w in (2 * math.pi * i / 24 for i in range(25))], .0085, STOFF2, g, .004, quer=(0, 0, 1)); F.juwel((0, -.050, 1.508), X, Z, .008, .013, .006, g)


def glocke(F):
    """Weiter Ärmel, der am Unterarm aufgeht."""
    a, r1, b, r2 = armpunkte(); O = [(a + Vector((-.055, 0, .010)), .068, {"brust": .7, "oberarm.L": .3}), (a, .079, {"brust": .3, "oberarm.L": .7}), (a + r1 * .3, .072, OG), (a + r1 * .7, .059, OG), (b, .056, {"oberarm.L": .5, "unterarm.L": .5})]
    d = r2.normalized(); R, C, G = [], [], []; n = 24
    for o, r, g in O: R.append(ringum(o, r1.normalized(), r, n)); C += [ton(STOFF, .95)] * n; G += [g] * n
    for t, r, slot in ((.25, .068, STOFF), (.55, .092, STOFF), (.80, .124, STOFF), (.801, .124, STOFF2), (.98, .150, STOFF2), (.981, .150, FUTTER), (.90, .13, FUTTER), (.5, .07, FUTTER)):
        o = b + r2 * t; q = ringum(o, d, r, n, 1); R.append([x - Z * max(0, (x - o).y) * .9 * glatt(.3, 1, t) for x in q]); C += [ton(slot, 1.0 if j % 4 else .84) for j in range(n)]; G += [UG] * n
    F.ringe(R, C, MATT, G)
    for t, r in ((.80, .126), (.975, .152)): o = b + r2 * t; q = ringum(o, d, r, 36, 1); q.append(q[0]); F.schlauch([x - Z * max(0, (x - o).y) * .9 * glatt(.3, 1, t) for x in q], .0036, ton(METALL), 5, GLANZ, UG)


def ringum(o, d, r, n, flach=0): q = Y; e = d.cross(q).normalized(); return [o + (q * math.cos(2 * math.pi * j / n) + e * math.sin(2 * math.pi * j / n) * (.86 if flach else 1)) * r for j in range(n)]


def hueftplatte(F, R, w, lang):
    a = math.radians(w); o0 = R.oben - .012; b = .075; Rg, C, G = [], [], []; form = [(0, .72), (.35, 1.0), (.70, .88), (.90, .45), (1.0, .06)]
    for t, br in form:
        z = o0 - lang * t; u = (R.oben - z) / (R.oben - R.lang(a)); breite = b * br; W = [a + (breite * k) / .20 for k in (-1, -.5, 0, .5, 1)]; Rg.append([R.punkt(x, u, .020 + .006 * (1 - k * k)) for x, k in zip(W, (-1, -.5, 0, .5, 1))] + [R.punkt(x, u, .012) for x in reversed(W)]); C += [ton(METALL2 if abs(k) == 1 or t > .85 else METALL, 1.05) for k in (-1, -.5, 0, .5, 1)] * 2; G += [rockgewicht(Rg[-1][2], a, u * .75)] * 10
    F.ringe(Rg, C, GLANZ, G); u = (lang * .42 + .012) / (R.oben - R.lang(a)); m = R.punkt(a, u, .028); F.juwel(m, Vector((math.cos(a), math.sin(a), 0)), Z, .010, .016, .007, rockgewicht(m, a, u * .75))


def schnuerung(F, p):
    for i in range(6):
        z = 1.115 + i * .036
        for q in (1, -1): F.band([p(q * .17, z, .010), p(0, z + .018, .013), p(-q * .17, z + .036, .010)], .0030, LEDER, rumpfgewicht(z), .003, quer=(0, 0, 1))
    for q in (1, -1): zz = [1.10 + .022 * i for i in range(12)]; F.band([p(q * .20, z, .009) for z in zz], .0060, LEDER2, [rumpfgewicht(z) for z in zz], .004, quer=(1, 0, 0))


def tuch(F, p):
    """Kariertes Tuch von der linken Schulter zur rechten Hüfte, gehalten von einer Spange."""
    n = 23; R, C, G = [], [], []
    for i in range(n):
        t = i / (n - 1); w = math.radians(62 - 142 * t); z = 1.448 - .325 * t; o = p(w, z, .016); vor, nach = p(w - .05, z - .02, .016), p(w + .05, z + .02, .016); e = (nach - vor).normalized(); aus = Vector((o.x, o.y, 0)).normalized(); q = e.cross(aus).normalized(); q = q if q.z > 0 else -q
        for k in range(9): f = -1 + k / 4; C.append(ton(AKZENT if k in (2, 6) else SPITZE if k == 4 else STOFF2, (.78 if i % 4 < 2 else 1.18))); R.append(o + q * f * .046 + aus * (.005 * math.sin(k * 2.2) + .004)); G.append(rumpfgewicht(z))
        for k in range(8, -1, -1): f = -1 + k / 4; C.append(ton(STOFF2, .8)); R.append(o + q * f * .046 - aus * .003); G.append(rumpfgewicht(z))
    F.ringe([R[i * 18:(i + 1) * 18] for i in range(n)], C, MATT, G)
    o = p(math.radians(46), 1.425, .034); F.kugel(o, (.024, .012, .024), ton(METALL), 14, 7, GLANZ, {"brust": 1}); F.juwel(o - Y * .009, X, Z, .009, .012, .007, {"brust": 1})


def fell(F):
    r = random.Random(4)
    for i in range(150):
        w = math.radians(40 + 280 * r.random()); h = r.uniform(-.022, .030); o = Vector((math.sin(w) * (.120 + .25 * -h), .010 - math.cos(w) * (.092 + .25 * -h), 1.462 + h)); aus = Vector((math.sin(w), -math.cos(w), -.35 + r.uniform(-.3, .5))).normalized(); l = r.uniform(.026, .042)
        F.schlauch([o, o + aus * l * .6, o + aus * l + Z * -.010], [(.0085, .006), (.0085, .005), (.0008, .0008)], ton(SPITZE, r.uniform(.55, .95)), 5, gewichte={"brust": 1})


# ---------------------------------------------------------------- Schwert: Griff in der rechten Faust, Klinge zeigt nach vorn (-Y)
SG = {"griff": 1}
SO = lambda y, z=0.0, x=0.0: Vector((GRIFF.x + x, GRIFF.y - y, GRIFF.z + z))


def klinge(F, prof, dick=.0095, kehle=.34, ab=.085, slot=KLINGE):
    """prof: (Weg ab der Parierstange, halbe Breite, Versatz). Rautenquerschnitt mit Hohlkehle, Schneiden heller."""
    R, C = [], []
    for y, w, v in prof:
        d = dick * min(1, .35 + w / .030); k = kehle * w; Q = [(0, w), (d * .75, k * 1.35), (d * .42, 0), (d * .75, -k * 1.35), (0, -w), (-d * .75, -k * 1.35), (-d * .42, 0), (-d * .75, k * 1.35)]; R.append([SO(ab + y, z + v, x) for x, z in Q]); C += [ton(slot, h) for h in (1.45, 1.0, .62, 1.0, 1.45, 1.0, .62, 1.0)]
    F.ringe(R, C, GLANZ, SG)


def griff(F, slot=LEDER, lang=(-.072, .070), schnoerkel=True, r=.0145):
    F.schlauch([SO(lang[0]), SO(0), SO(lang[1])], [(r * .92, r * 1.05), (r, r * 1.2), (r * .92, r * 1.05)], ton(slot), 12, gewichte=SG)
    n = 40; F.schlauch([SO(lang[0] + (lang[1] - lang[0]) * i / n, math.sin(i * .78) * r * 1.16, math.cos(i * .78) * r * 1.03) for i in range(n + 1)], .0019, ton(METALL, 1.1), 5, GLANZ, SG)
    if schnoerkel:
        for q in (1, -1):
            for y in (-.045, -.004, .038): F.ranke(SO(y, 0, q * r * 1.05), -Y, Z, .0085, SG, q, dick=.0017, n=11)
    for y in lang: F.schlauch([SO(y - .005), SO(y + .005)], r * 1.30, ton(METALL), 12, GLANZ, SG)


def parier(F, spann, vor, dick=.013, ende=.019, stein=True):
    """Parierstange, deren Arme sich zur Klinge neigen und an den Enden breiter werden."""
    for q in (1, -1): F.schlauch([SO(.076, 0), SO(.078, q * spann * .35), SO(.080 + vor * .55, q * spann * .75), SO(.080 + vor, q * spann)], [(dick, .013), (dick * .85, .011), (dick * .95, .010), (ende, .008)], ton(METALL), 10, GLANZ, SG, quer=(0, 1, 0), eck=2.6)
    F.kugel(SO(.078), (.017, .020, .024), ton(METALL2), 12, 8, GLANZ, SG)
    if stein:
        for q in (1, -1): F.juwel(SO(.078, 0, q * .015), -Y, Z, .012, .015, .005, SG)


def knauf(F, b=.021, h=.030, slot=JUWEL): F.schlauch([SO(-.074), SO(-.090)], [.012, .008], ton(METALL), 10, GLANZ, SG); F.juwel(SO(-.090 - h), Z, Y, b, h, .012, SG, slot)


def schwert(F, b):
    if b == "A":     # wie gezeichnet: Karo am Knauf, Schnörkel am Griff, geneigte Parierstange, breite Klinge mit langer Spitze
        knauf(F); griff(F); parier(F, .105, .034); klinge(F, [(-.012, .030, 0), (.03, .034, 0), (.30, .036, 0), (.55, .038, 0), (.70, .036, 0), (.80, .026, 0), (.90, .0008, 0)])
    if b == "B":     # Anderthalbhänder: lang und schlank
        knauf(F, .018, .024); griff(F, lang=(-.095, .070)); parier(F, .125, .012, .010, .013); klinge(F, [(-.012, .025, 0), (.40, .024, 0), (.85, .020, 0), (1.0, .014, 0), (1.07, .0008, 0)], .0085)
    if b == "C":     # keltische Blattklinge
        knauf(F, .024, .026); griff(F); parier(F, .072, .030, .016, .022); klinge(F, [(-.012, .030, 0), (.04, .026, 0), (.20, .025, 0), (.40, .036, 0), (.56, .046, 0), (.70, .040, 0), (.80, .024, 0), (.88, .0008, 0)], .011, .26)
        for ph in (0, math.pi):
            for q in (1, -1): F.schlauch([SO(.10 + .52 * i / 40, .0070 * math.sin(ph + i * math.pi / 5), q * .0075) for i in range(41)], .0016, ton(METALL2), 4, GLANZ, SG)
    if b == "D":     # Königsschwert: breit, Rankenwerk an der Klinge
        knauf(F, .024, .034); griff(F); parier(F, .130, .050, .015, .024); klinge(F, [(-.012, .040, 0), (.05, .046, 0), (.60, .044, 0), (.80, .038, 0), (.92, .0008, 0)], .012, .30)
        for q in (1, -1):
            for i in range(4): F.ranke(SO(.13 + .062 * i, .010 * (-1) ** i, q * .0088), -Y, Z, .014, SG, (-1) ** i, dick=.0019)
            F.ranke(SO(.105, .075, q * .009), -Y, Z, .017, SG, 1, dick=.003); F.ranke(SO(.105, -.075, q * .009), -Y, Z, .017, SG, -1, dick=.003)
    if b == "E":     # gewellte Klinge
        knauf(F, .019, .026); griff(F, LEDER2); parier(F, .092, -.030, .011, .016); n = 25; klinge(F, [(.88 * i / (n - 1) - .012, .031 * (1 - .25 * i / n) * (1 if i < n - 3 else (.75, .45, .02)[i - n + 3]), .0095 * math.sin(i * .95) * min(1, i / 4)) for i in range(n)])
    if b == "G":     # Runenschwert: gerade Klinge, leuchtende Zeichen
        knauf(F, .021, .028); griff(F, LEDER2, (-.090, .070)); parier(F, .118, .022, .013, .021); klinge(F, [(-.012, .032, 0), (.04, .034, 0), (.60, .032, 0), (.82, .028, 0), (.98, .0008, 0)], .011, .42)
        runen = [[(0, -1, 0, 1), (0, 1, 1, .3)], [(0, -1, 0, 1), (0, .8, 1, .2), (0, 0, 1, -.6)], [(0, -1, 1, 1), (1, -1, 0, 1)], [(0, -1, 0, 1), (1, -1, 1, 1), (0, .3, 1, -.3)], [(.5, -1, .5, 1), (0, .4, .5, 1), (1, .4, .5, 1)], [(0, 0, .5, 1), (.5, 1, 1, 0), (1, 0, .5, -1), (.5, -1, 0, 0)]]
        for q in (1, -1):
            for i in range(9):
                for x0, z0, x1, z1 in runen[i % 6]: F.schlauch([SO(.15 + .062 * i + x * .024, z * .0100, q * .0068) for x, z in ((x0, z0), (x1, z1))], .0019, ton(JUWEL, 1.6), 4, LICHT, SG)
    if b == "F":     # Eisklinge aus Kristall
        knauf(F, .022, .034); griff(F); parier(F, .100, .055, .010, .005); klinge(F, [(-.012, .022, 0), (.05, .036, 0), (.22, .028, 0), (.26, .040, 0), (.52, .030, 0), (.56, .036, 0), (.78, .024, 0), (.95, .0008, 0)], .013, .40, slot=JUWEL); F.schlauch([SO(.09), SO(.60), SO(.86)], [.0050, .0040, .0008], ton(FUNKE), 6, LICHT, SG)


# ---------------------------------------------------------------- Stiefel
def stiefel(F, b):
    v = {"A": {}, "B": dict(hoch=.56, platte=True, absatz=.040), "C": dict(hoch=.40, knoten=True), "D": dict(hoch=.50, metall=True, absatz=.055), "E": dict(hoch=.38, schnur=True, absatz=.032, fell=True), "F": dict(hoch=.60, absatz=.078, schmal=True), "G": dict(hoch=.48, metall=True, platte=True, absatz=.042)}[b]
    s = len(F.p); hoch, ab = v.get("hoch", .45), v.get("absatz", .060); U, S = {"unterschenkel.L": 1}, {"fuss.L": 1}; L = METALL if v.get("metall") else LEDER; mat = GLANZ if L == METALL else MATT
    # Schaft mit V-Ausschnitt vorn und hinten flacher
    n = 24; W = [2 * math.pi * j / n for j in range(n)]; bein = [(.10, .046, .054, .014), (.16, .046, .050, .014), (.26, .056, .060, .014), (.36, .068, .072, .010), (.44, .067, .072, .002), (.52, .072, .078, -.004), (.62, .082, .088, -.004)]
    def schaft(z, a, ab_=0.0):
        i = max(k for k in range(len(bein) - 1) if bein[k][0] <= max(z, .10)); A, B = bein[i], bein[i + 1]; t = (z - A[0]) / (B[0] - A[0]); x, y, c = (A[k] + (B[k] - A[k]) * t for k in (1, 2, 3)); return Vector((.104 + math.sin(a) * (x + ab_), c - math.cos(a) * (y + ab_), z))
    def gw(z): k = glatt(.47, .57, z); return {"unterschenkel.L": 1 - k, "oberschenkel.L": k} if z > .47 else ({"fuss.L": .5, "unterschenkel.L": .5} if z < .14 else U)
    top = lambda a: hoch - .085 * max(0, 1 - abs(((a + math.pi) % (2 * math.pi)) - math.pi) / .85) - .030 * max(0, 1 - abs(a - math.pi) / .6)
    R, G, C = [], [], []
    for i in range(10):
        t = i / 9; zz = [.10 + (top(a) - .10) * t for a in W]; R.append([schaft(z, a, .003 * (1 if i % 2 else 0) * (t < .4)) for a, z in zip(W, zz)]); G += [gw(z) for z in zz]; C += [ton(L, .92 + .12 * math.cos(a)) for a in W]
    zz = [top(a) - .006 for a in W]; R.append([schaft(z, a, -.010) for a, z in zip(W, zz)]); G += [gw(z) for z in zz]; C += [ton(LEDER2, .7)] * n
    F.ringe(R, C, mat, G)
    W2 = [2 * math.pi * j / 40 for j in range(41)]; F.schlauch([schaft(top(a) - .002, a, .002) for a in W2], .0052, ton(METALL if not v.get("fell") else SPITZE), 6, GLANZ, [gw(top(a)) for a in W2])
    # Fuß: spitz zulaufend, Ferse erhöht
    f = lambda y: ab * glatt(-.075, .045, y)
    form = [(.066, .020, .080), (.058, .036, .100), (.030, .042, .125), (-.010, .043, .125), (-.050, .045, .098), (-.095, .046, .070), (-.140, .040, .054), (-.180, .028, .042), (-.215, .014, .030), (-.245, .003, .022)]; R = []
    for y, br, h in form: R.append([Vector((.108 + math.cos(a) * br * (.86 if v.get("schmal") else 1), y, f(y) + .010 + max(0, math.sin(a)) ** .8 * h * .92 + min(0, math.sin(a)) * .004)) for a in (2 * math.pi * j / 16 for j in range(16))])
    F.ringe(R, [ton(L, 1.0)] * len(R), mat, S)
    F.ringe([[Vector((.108 + math.cos(a) * (br + .003) * (.86 if v.get("schmal") else 1), y, f(y) + (.010 if math.sin(a) > 0 else .001))) for a in (2 * math.pi * (j + .5) / 8 for j in range(8))] for y, br, _ in form], ton(LEDER2, .7), MATT, S)
    F.schlauch([(.108, .040, ab + .006), (.108, .044, ab * .5), (.108, .044, .0)], [(.030, .026), (.021, .019), (.022, .021)] if not v.get("schmal") else [(.028, .024), (.012, .012), (.011, .011)], ton(LEDER2, .8), 12, gewichte=S, quer=(1, 0, 0), eck=2.8)
    # Diamant an der Spitze in silberner Kappe
    F.ringe([[Vector((.108 + math.cos(a) * br, y, f(y) + .011 + max(0, math.sin(a)) ** .8 * h * .92 + min(0, math.sin(a)) * .006)) for a in (2 * math.pi * j / 12 for j in range(12))] for y, br, h in ((-.182, .031, .046), (-.215, .0165, .034), (-.250, .003, .024))], ton(METALL), GLANZ, S)
    F.juwel((.108, -.166, .064), X, Vector((0, -1, -.42)), .013, .022, .008, S)
    if v.get("knoten"):
        for ph in (0, math.pi): F.schlauch([schaft(.265 + .020 * math.sin(ph + i * math.pi / 5), 2 * math.pi * i / 60, .004) for i in range(61)], .0032, ton(METALL), 5, GLANZ, U)
        for z in (.232, .298): F.schlauch([schaft(z, a, .003) for a in W2], .0030, ton(METALL), 5, GLANZ, U)
    if v.get("platte") or v.get("metall"):       # Schienbeinplatte
        R = []
        for i in range(8):
            t = i / 7; z = .15 + (hoch - .20) * t; br = .55 + .25 * math.sin(math.pi * t); w = [(-1 + k / 3) * br for k in range(7)]; R.append([schaft(z + .030 * (1 - abs(q) / br) * (t > .8), q, .009 + .008 * (1 - abs(q) / br)) for q in w] + [schaft(z, q, .001) for q in reversed(w)])
        F.ringe(R, [ton(METALL if not v.get("metall") else METALL2, 1.05)] * 8, GLANZ, [gw(.15 + (hoch - .20) * i / 7) for i in range(8)]); F.juwel(schaft(hoch - .12, 0, .022), X, Z, .012, .018, .008, U)
    if v.get("schnur"):
        for i in range(6):
            z = .15 + i * .030
            for q in (1, -1): F.schlauch([schaft(z, q * .55, .003), schaft(z + .015, 0, .006), schaft(z + .030, -q * .55, .003)], .0030, ton(SPITZE, .8), 5, MATT, U)
    if v.get("fell"):
        r = random.Random(2)
        for i in range(70): a = 2 * math.pi * r.random(); o = schaft(top(a) - .012 + r.uniform(-.012, .010), a); d = Vector((math.sin(a), -math.cos(a), r.uniform(-.7, .3))).normalized(); l = r.uniform(.020, .032); F.schlauch([o, o + d * l * .6, o + d * l - Z * .006], [(.008, .005), (.007, .004), (.0008, .0008)], ton(SPITZE, r.uniform(.55, .95)), 5, gewichte=U)
    if not v: F.ranke(schaft(.30, 1.57, .005), Y, Z, .020, U, 1, dick=.0028); F.ranke(schaft(.24, 1.57, .005), -Y, -Z, .016, U, 1, dick=.0026)
    F.spiegle(s)


# Weitere Einzelteile für Skins, `(Teil, Buchstabe)` -> Funktion, eingetragen in sojina_skins.py
NEU = {}
BUCHSTABEN = "ABCDEFG"
TEILE = {"Gesicht": gesicht, "Krone": krone, "Haare": haare, "Oberteil": oberteil, "Unterteil": unterteil, "Schwert": schwert, "Stiefel": stiefel}


def baue(teil, b=None):
    F = Kleidform()
    if teil == "Koerper": koerper(F)
    elif (teil, b) in NEU: NEU[teil, b](F)
    else: TEILE[teil](F, b)
    # Echte Farben dürfen nicht wie ein Farbplatz aussehen (Blau genau 0)
    F.c = [c if c[2] == 0 else (c[0], c[1], max(c[2], .02)) for c in F.c]
    return F
