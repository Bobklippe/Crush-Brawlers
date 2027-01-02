"""Vier Entwürfe für Onnos Kopf: Gesichter, Bärte und Haare A bis D, frei mischbar.

Alles entsteht am Schädel aus koepfe.py und wird mit onno.am_kopf auf Onnos Größe gebracht.
Bilder:  python blender/onno_koepfe.py bilder [A B C D]
Export:  python blender/onno_koepfe.py export      (alle Teile für die Dia-Show)
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import koepfe
from koepfe import K, schaedel
from tilda import bez, glatt, KOPF as MITTE

GRAU = [farbe(h) for h in ("#3d434d", "#7f8791", "#c9c9c4", "#efece2")]
HAUT, HAUT2 = koepfe.HAUT, koepfe.HAUT2
MESSING, DUNKEL = farbe("#f0b63c"), farbe("#1c1418")
GROB = False      # sparsame Fassung fürs Spiel
GESICHT_GROB = False      # nur das Gesicht sparsam, für die Skin-Teile


def nase(x, z, v):
    """Kräftige Nase: Rücken mit Höcker, runde Spitze, Flügel."""
    n = v["n"]; zt, zw = v["spitze"], n.get("wurzel", 1.606)
    x = x - n.get("schief", 0) * math.exp(-((z - (zt + zw) / 2) / .020) ** 2)
    if z >= zt:
        u = min((z - zt) / (zw - zt), 1.3)
        h = n["hoch"] * (max(0, 1 - u) ** n.get("bogen", .85)) * (1 - .25 * glatt(.0, .5, u) * (1 - u)) + n.get("hoecker", 0) * math.exp(-((u - .52) / .20) ** 2)
    else:
        h = n["hoch"] * math.sqrt(max(0, 1 - ((zt - z) / n.get("unten", .021)) ** 2))
    q = math.exp(-((z - zt) / .017) ** 2)
    w = n["breit"] + (n["kugel"] - n["breit"]) * q
    ruecken = h * math.exp(-abs(x / w) ** 2.5)
    fl = n["hoch"] * n.get("fluegel", .46) * math.exp(-((abs(x) - n["kugel"] * 1.12) / .0085) ** 2 - ((z - zt + .006) / .0115) ** 2)
    return math.sqrt(ruecken ** 2 + fl ** 2)


GESICHTER = {
    # gutmütig: runde Knollennase, warme Augen, Lachfalten
    "A": dict(schmal=.22, wange=.011, kinn=.0, auge=.0400, ax=.0550, oben=21, unten=17, schraeg=-4, iris="#3f9ec4", spitze=1.543, n=dict(hoch=.042, breit=.0125, kugel=.0225, bogen=.95, fluegel=.44),
              mund=.030, laecheln=.0050, schief=0, ober=.0050, unter=.0085, lippe="#a5554a", braue=((.018, 1.622), (.058, 1.650), (.108, 1.624)), brd=.0095, sprossen=0,
              nasenrot=.44, busch=.017, zornig=-.12, falten="lachen"),
    # wettergegerbt: Adlernase, tiefe Falten, schmale Augen
    "B": dict(schmal=.27, wange=.013, kinn=.002, auge=.0385, ax=.0550, oben=15, unten=14, schraeg=2, iris="#6f8f86", spitze=1.536, n=dict(hoch=.045, breit=.0115, kugel=.0165, bogen=.62, hoecker=.0085, fluegel=.40, unten=.017),
              mund=.029, laecheln=-.0020, schief=.002, ober=.0045, unter=.0075, lippe="#94493f", braue=((.013, 1.612), (.058, 1.640), (.114, 1.630)), brd=.0100, sprossen=0,
              nasenrot=.36, busch=.021, zornig=.30, falten="tief"),
    # vornehm: gerade schmale Nase, klarer Blick, gepflegt
    "C": dict(schmal=.29, wange=.008, kinn=.002, auge=.0410, ax=.0550, oben=22, unten=19, schraeg=2, iris="#2f86c8", spitze=1.540, n=dict(hoch=.040, breit=.0110, kugel=.0150, bogen=.80, hoecker=.002, fluegel=.42, unten=.018),
              mund=.028, laecheln=.0020, schief=0, ober=.0055, unter=.0090, lippe="#a65248", braue=((.017, 1.622), (.062, 1.648), (.110, 1.630)), brd=.0085, sprossen=0,
              busch=.012, zornig=.05, falten="fein"),
    # Raubein: breite, einmal gebrochene Nase, kantiger Kiefer, Narbe
    "D": dict(schmal=.17, wange=.012, kinn=.001, auge=.0385, ax=.0560, oben=17, unten=16, schraeg=-1, iris="#58a08a", spitze=1.541, n=dict(hoch=.040, breit=.0150, kugel=.0215, bogen=.78, hoecker=.006, fluegel=.50, schief=.0050),
              mund=.031, laecheln=.0010, schief=-.003, ober=.0045, unter=.0080, lippe="#9c4d42", braue=((.014, 1.614), (.060, 1.636), (.114, 1.622)), brd=.0105, sprossen=0,
              nasenrot=.40, busch=.017, zornig=.18, falten="narbe"),
}


def haut_bei(az, z, ab=0.0):
    """Punkt auf dem Schädel in Richtung az (0 = vorn, 90 = links) auf der Höhe z."""
    a = math.radians(az); lo, hi = -1.5, 1.5
    for _ in range(26):
        el = (lo + hi) / 2
        p = MITTE + schaedel(Vector((math.sin(a) * math.cos(el), -math.cos(a) * math.cos(el), math.sin(el))), GESICHTER["A"])
        if p.z < z: lo = el
        else: hi = el
    return p + aussen(az) * ab


def aussen(az):
    a = math.radians(az)
    return Vector((math.sin(a), -math.cos(a), 0))


def linie(t, *punkte):
    """Weich verbundene Stützwerte (x, y)."""
    if t <= punkte[0][0]: return punkte[0][1]
    for (x0, y0), (x1, y1) in zip(punkte, punkte[1:]):
        if t <= x1: return y0 + (y1 - y0) * glatt(x0, x1, t)
    return punkte[-1][1]


def ton(t):
    t = min(max(t, 0), .999) * (len(GRAU) - 1); i = int(t)
    return misch(GRAU[i], GRAU[i + 1], t - i)


class Baart:
    """Haar und Bart: gekämmte Flächen mit feinen Rillen, darüber einzelne spitz zulaufende Strähnen."""

    def __init__(self, F, saat, gew):
        self.F, self.r, self.gew = F, random.Random(saat), gew

    def flaeche(self, von, bis, n, m, kurve, dick, rille=.0030, hell=(.22, .80), zacken=.02, wellen=0.0):
        """Fläche aus n Spalten. kurve(az) gibt vier Steuerpunkte vom Ansatz bis zur Spitze."""
        if GROB: n, m, rille = max(14, int(n * .52)), max(5, int(m * .58)), rille * 1.25
        spalten, farben = [], [self.r.uniform(-.06, .06) + (.07 if i % 2 else -.07) for i in range(n)]
        for i in range(n):
            az = von + (bis - von) * i / (n - 1)
            c = [Vector(q) for q in kurve(az)]
            c[3] = c[3] + (c[3] - c[2]).normalized() * self.r.uniform(-.2, 1) * zacken * (1 if i % 2 else .3)
            q = Vector((math.cos(math.radians(az)), math.sin(math.radians(az)), 0))
            sp = bez(c, m)
            a = aussen(az)
            spalten.append([(p + a * (1 if i % 2 else -1) * rille * math.sin(math.pi * min(1, .82 * j / (m - 1))) ** .7
                             + q * wellen * math.sin(5.5 * j / (m - 1) + az * .045) * j / (m - 1), a) for j, p in enumerate(sp)])
        R, C = [], []
        for j in range(m):
            t = j / (m - 1); d = dick * (math.sin(math.pi * min(1, .20 + .80 * t)) ** .8 if j < m - 1 else 0) + .0015
            R.append([s[j][0] for s in spalten] + [s[j][0] - s[j][1] * d for s in reversed(spalten)])
            C += [ton(hell[0] + (hell[1] - hell[0]) * t + f * (1 - .4 * t)) for f in farben] + [GRAU[0]] * n
        # Ränder als schmale Streifen schließen: ein einziges Vieleck würde quer durch den Bart gespannt
        k, fl = 2 * n, []
        for j in range(m - 1):
            for i in range(k):
                a, b = j * k + i, j * k + (i + 1) % k
                fl.append((a, b, b + k, a + k))
        for i in range(n - 1):
            fl.append((i + 1, i, k - 1 - i, k - 2 - i))
            o = (m - 1) * k
            fl.append((o + i, o + i + 1, o + k - 2 - i, o + k - 1 - i))
        P = [p for r in R for p in r]
        self.F.teil(P, fl, C, MATT, [self.gew(p) for p in P])

    def straehne(self, c, breit, dick, n=8, hell=(.3, .9), quer=None, welle=0.0, gew=None, spitz=.45, streu=0.0):
        if GROB: n = min(n, 6)
        c = [Vector(q) for q in c]; bahn = bez(c, n)
        q = Vector(quer) if quer else (c[-1] - c[0]).cross(bahn[n // 2] - MITTE)
        q.normalize()
        if welle:
            ph = self.r.uniform(0, 6); bahn = [b + q * welle * math.sin(ph + 7 * i / (n - 1)) * i / (n - 1) for i, b in enumerate(bahn)]
        prof = [min(1, .40 + 2.4 * u) * min(1, (1 - u) / spitz) ** .8 for u in (i / (n - 1) for i in range(n))]; prof[-1] = .04
        g = gew or self.gew
        self.F.schlauch(bahn, [(breit * k, dick * k) for k in prof], [ton(hell[0] + (hell[1] - hell[0]) * i / (n - 1) + streu) for i in range(n)], 4 if GROB else 5, MATT,
                        g if isinstance(g, dict) else [g(b) for b in bahn], quer=tuple(q), eck=1.5)

    def darueber(self, von, bis, zahl, kurve, breit=.0095, dick=.0055, ab=.006, laenge=(.72, 1.08), streu=.006, welle=.003, hell=(.30, .95)):
        """Lose Strähnen, die der Fläche folgen."""
        if GROB: zahl, breit = int(zahl * .34), breit * 1.5
        for i in range(zahl):
            az = von + (bis - von) * (i + self.r.uniform(.1, .9)) / zahl
            c = [Vector(q) for q in kurve(az)]; l = self.r.uniform(*laenge); a = aussen(az)
            z = c[3] - c[2]
            c[3] = c[2] + z * l if l < 1 else c[3] + z * (l - 1)
            w = [Vector([self.r.uniform(-streu, streu) for _ in range(3)]) * k for k in (0, .6, 1, 1.4)]
            c = [p + a * ab * (.35 if j == 0 else 1) + w[j] for j, p in enumerate(c)]
            self.straehne(c, breit * self.r.uniform(.75, 1.25), dick, 9, hell, (math.cos(math.radians(az)), math.sin(math.radians(az)), 0), welle, streu=self.r.uniform(-.13, .12))

    def faecher(self, a, b, zahl, breit, dick=.006, streu=.003, **k):
        if GROB: zahl, breit = max(3, int(zahl * .6)), breit * 1.35
        for i in range(zahl):
            t = i / max(zahl - 1, 1)
            c = [Vector(p).lerp(Vector(q), t) + Vector([self.r.uniform(-streu, streu) for _ in range(3)]) * (j > 0) for j, (p, q) in enumerate(zip(a, b))]
            self.straehne(c, breit * self.r.uniform(.8, 1.2), dick, streu=self.r.uniform(-.12, .12), **k)


# ---------------------------------------------------------------- Gesicht
def falte(F, punkte, dick=.0026, farb=.75, v=None):
    n = 5 if GROB else 7; b = bez([(x, z, 0) for x, z in punkte], n)
    F.schlauch([koepfe.vorn(q.x, q.y, v, .0002) for q in b], [(dick * max(.12, math.sin(math.pi * i / (n - 1))), .0016 * max(.12, math.sin(math.pi * i / (n - 1)))) for i in range(n)], misch(HAUT, misch(HAUT2, farbe("#7a3420"), .35), farb), 3 if GROB else 5, gewichte=K, quer=(0, 0, 1))


# Gesicht mit echter Anatomie (echtkopf.py, Männerkopf). Die alten Fassungen stehen in Git vor dem 02.01.2027.
ECHT = dict(auf=-.38, hoecker=.0085, haken=.0060, wulst=.0085, schlupf=.0075, brauhoch=.0235, auge=1.10, nase=(1.06, 1.16), kiefer=.10, weich=10, voll=.84, mund=.84, laecheln=.0010, iris=.58, braue=1, kinn=1.424, froh=.10)
ECHT_EIGEN = {"A": dict(laecheln=.0060, froh=.38, auf=.10, auge=1.16, hoecker=.001, haken=0, wulst=.002, nase=(1.20, 1.06)), "B": {}, "C": dict(nase=(.90, 1.08), hoecker=.003, haken=.001, wulst=.002, auf=.08, kiefer=.15), "D": dict(nase=(1.24, 1.0), hoecker=.0055, haken=.001, wulst=.006, kiefer=.03, laecheln=-.0010)}
# Furchen: Punkte (x, z), Breite, Tiefe, Dunkelheit. Je Alter und Art andere
STIRN = [([(.006, 1.664), (.045, 1.673), (.088, 1.658)], .0030, .0036, .78), ([(.006, 1.683), (.042, 1.691), (.078, 1.678)], .0030, .0031, .66), ([(.010, 1.702), (.036, 1.708), (.062, 1.699)], .0028, .0024, .48)]
NASOLABIAL = ([(.027, 1.540), (.046, 1.526), (.058, 1.488)], .0042, .0062, .90)
TRAENENSACK = ([(.026, 1.555), (.050, 1.538), (.084, 1.551)], .0032, .0042, .80)
TRAENENSACK2 = ([(.036, 1.546), (.056, 1.527), (.086, 1.538)], .0030, .0026, .55)
WANGE = ([(.070, 1.530), (.083, 1.512), (.086, 1.478)], .0052, .0030, .30)
ZORN = ([(.0090, 1.606), (.0110, 1.624), (.0075, 1.644)], .0028, .0046, .95)
KRAEHE = [([(.092, 1.592), (.102, 1.598), (.114, 1.608)], .0023, .0024, .80), ([(.094, 1.582), (.105, 1.582), (.118, 1.583)], .0023, .0024, .80), ([(.092, 1.572), (.102, 1.567), (.114, 1.559)], .0023, .0024, .74)]
FURCHEN = {"lachen": [NASOLABIAL, TRAENENSACK, *KRAEHE, STIRN[0]], "tief": [NASOLABIAL, TRAENENSACK, TRAENENSACK2, WANGE, ZORN, *KRAEHE, *STIRN], "fein": [(*NASOLABIAL[:2], .0020, .34), *KRAEHE[:2]], "narbe": [NASOLABIAL, TRAENENSACK, ZORN, *STIRN]}


def gesicht(F, b):
    global GROB
    alt, GROB = GROB, GROB or GESICHT_GROB
    try: return gesicht_(F, b)
    finally: GROB = alt


def gesicht_(F, b):
    import echtkopf
    v = dict(GESICHTER[b]); art = v["falten"]
    def braue(F, auf):
        """Buschig, aus einzelnen Haaren, sitzt auf dem echten Brauenbogen."""
        if v.get("kahlbraue"): return
        H = Baart(F, 7, {"braue.L": 1}); z0 = auf.ort["braue"]; wild = v["zornig"]
        # Dichter Grund, damit zwischen den Haaren keine Haut durchscheint
        bb = bez([(.015, 0, z0 - .002 - wild * .050), (.050, 0, z0 + .010), (.108, 0, z0 - .008)], 9)
        F.schlauch([auf(q.x, q.z, .0015) for q in bb], [(.0088 * q * v["busch"] / .019, .0035 * (.4 + .6 * q)) for q in (.6, .95, 1, 1, .95, .85, .7, .5, .1)], [ton(.16 + .04 * i) for i in range(9)], 6 if GROB else 8, MATT, {"braue.L": 1}, quer=(0, 0, 1), eck=2.4)
        zahl = 14 if GROB else 40
        for i in range(zahl):
            t = i / (zahl - 1); x = .014 + .088 * t; z = z0 - .001 + .009 * math.sin(math.pi * min(1, t * 1.15) * .62) - .012 * t ** 3 - wild * .052 * (1 - t) ** 2
            l = (.040 if GROB else .030) + .008 * t; s = v["busch"] * H.r.uniform(.95, 1.60); hoch = .80 - 1.10 * t + H.r.uniform(-.20, .20)
            if GROB: hoch, s = hoch * .5, s * .8
            a = auf(x, z - s * .30, .0005); e = auf(min(x + l * (.62 + .38 * t), .128), z + s * .40 * hoch, .009 + .005 * H.r.random())
            H.straehne([a, a.lerp(e, .4) + Vector((0, -.005, s * .26)), e + Vector((0, 0, s * .10)), e], .0050 if not GROB else .0078, .0048, 7, (.22, .96), (0, 0, 1), streu=H.r.uniform(-.12, .1), spitz=.6)
    alt, koepfe.GROB = koepfe.GROB, GROB
    eig = ECHT_EIGEN.get(b, ECHT_EIGEN["B"])
    auf = echtkopf.gesicht(F, {**ECHT, **eig, "furchen": FURCHEN[art]}, {**v, "sprossen": 0, "ohrring": False, "wimper": .42, "eigene_braue": braue, "irisgross": 1, "wangenrot": .30, "rotweit": 1.3, "faltig": 1.4, "dreiecke": 5000}, "mann")
    koepfe.GROB = alt
    if art == "narbe":      # alte Narbe auf der linken Wange
        F.schlauch([auf(x, z, .0006) for x, z in ((-.074, 1.553), (-.081, 1.535), (-.083, 1.515), (-.088, 1.498))], [(.0008, .001), (.0030, .0014), (.0026, .0014), (.0006, .001)], misch(HAUT, farbe("#f3c9ae"), .7), 5, gewichte=K)
    return auf


# ---------------------------------------------------------------- Bärte
def ansatz(az, tief=0.0):
    """Bartlinie: unter der Lippe, um den Mundwinkel, über die Wange zur Kotelette."""
    return haut_bei(az, linie(abs(az), (0, 1.466), (14, 1.468), (24, 1.486), (36, 1.512), (55, 1.530), (75, 1.566), (100, 1.640)) - tief, -.005)


HAUTBAUM = []
def auf_haut(H):
    """Hebt Bart, der im Kiefer stecken würde, auf die Haut. Die Reihenfolge von innen nach außen bleibt."""
    if not HAUTBAUM: HAUTBAUM.append(gesicht(Form(), "B").baum)
    for i, p in enumerate(H.p):
        if p.z > 1.60 or p.z < 1.38 or (p.z > 1.50 and p.y - MITTE.y > -abs(p.x) * .22): continue      # nicht auf die Ohren
        a = Vector((p.x, p.y - MITTE.y, 0)); l = a.length
        if l < .03: continue
        a /= l; t = HAUTBAUM[0].ray_cast(Vector((0, MITTE.y, p.z)) + a, -a)
        if not t[0]: continue
        s = (t[0] - Vector((0, MITTE.y, p.z))).length
        if l >= s + .012: continue
        neu = s + .002 + .010 * max(0, l - s + .035) / .047; g = glatt(1.60, 1.56, p.z) * glatt(1.38, 1.40, p.z)
        H.p[i] = p + a * (neu - l) * g


def schnauzer(H, spitze, breit=.0085, zahl=11, dick=.007, hoehe=0.0, welle=0.0, **k):
    """Beide Hälften, vom Nasenansatz nach außen. spitze: letzte zwei Steuerpunkte der oberen und der unteren Kante."""
    for s in (1, -1):
        sp = lambda p: (p[0] * s, p[1], p[2])
        o, u = spitze
        H.faecher([sp((.003, -.172, 1.522 + hoehe)), sp((.024, -.196, 1.526 + hoehe)), *map(sp, o)], [sp((.003, -.172, 1.507)), sp((.020, -.190, 1.496)), *map(sp, u)], zahl, breit, dick, .0022,
                  hell=(.38, .98), quer=(0, 0, 1), gew=K, welle=welle, **k)


def bart_a(F, gew):
    """Langer, weich gewellter Vollbart."""
    H = Baart(F, 3, gew)
    def kurve(az):
        u = az / 100; a = aussen(az)
        lang = linie(abs(az), (0, 1.195), (22, 1.215), (45, 1.29), (70, 1.39), (100, 1.50))
        w = ansatz(az); kiefer = haut_bei(az, 1.47)
        return w, kiefer + a * .040 + Vector((0, -.012 * (1 - abs(u)), -.012)), Vector((a.x * .150, -.170 + .150 * (1 - math.cos(math.radians(az))), lang + .10)), Vector((a.x * .096, -.196 + .10 * (1 - math.cos(math.radians(az))), lang))
    H.flaeche(-100, 100, 84, 13, kurve, .034, .0030, (.18, .86), .018, .007)
    H.darueber(-92, 92, 46, kurve, .0100, .0060, .006, (.62, 1.03), .006, .006, (.30, .98))
    schnauzer(H, (((.066, -.178, 1.528), (.104, -.140, 1.492)), ((.050, -.178, 1.468), (.074, -.158, 1.442))), .0092, 12, welle=.002)


def bart_b(F, gew):
    """Wilder, windzerzauster Bart mit zwei Spitzen."""
    H = Baart(F, 5, gew)
    def kurve(az):
        a = aussen(az); s = 1 if az >= 0 else -1; q = abs(az)
        lang = linie(q, (0, 1.330), (9, 1.265), (24, 1.225), (42, 1.30), (66, 1.385), (100, 1.475)) + (.018 if az < 0 else 0)
        kiefer = haut_bei(az, 1.47)
        x = linie(q, (0, .004), (24, .062), (50, .115), (100, .180)) * s
        return ansatz(az), kiefer + a * .046 + Vector((0, -.010, -.006)), Vector((a.x * .150, -.172 + .155 * (1 - math.cos(math.radians(az))), lang + .085)), Vector((x, -.200 + .13 * (1 - math.cos(math.radians(az))), lang))
    H.flaeche(-100, 100, 76, 12, kurve, .036, .0042, (.12, .72), .040, .008)
    H.darueber(-97, 97, 62, kurve, .0095, .0060, .009, (.60, 1.35), .014, .010, (.16, .98))
    schnauzer(H, (((.070, -.184, 1.522), (.116, -.150, 1.478)), ((.044, -.186, 1.462), (.058, -.182, 1.418))), .0098, 13, .0075, welle=.006)


def bart_c(F, gew):
    """Kurz gestutzter Bart, dazu ein gezwirbelter Schnauzer."""
    H = Baart(F, 9, gew)
    def kurve(az):
        a = aussen(az); u = abs(az) / 100
        lang = linie(abs(az), (0, 1.352), (20, 1.366), (45, 1.408), (70, 1.450), (100, 1.545))
        kiefer = haut_bei(az, max(1.462, lang + .02))
        return ansatz(az), kiefer + a * .024 + Vector((0, -.006 * (1 - u), 0)), haut_bei(az, 1.452) * .5 + Vector((a.x * .105, -.168 + .135 * (1 - math.cos(math.radians(az))), lang + .03)) * .5 + a * .016, Vector((a.x * .066, -.176 + .115 * (1 - math.cos(math.radians(az))), lang)) if u < .8 else haut_bei(az, lang, .014)
    H.flaeche(-100, 100, 92, 11, kurve, .024, .0022, (.16, .84), .008)
    H.darueber(-94, 94, 50, kurve, .0070, .0042, .004, (.70, 1.02), .0025, .001, (.28, .94))
    schnauzer(H, (((.092, -.186, 1.500), (.140, -.150, 1.560)), ((.086, -.184, 1.476), (.146, -.146, 1.552))), .0075, 12, .0062, spitz=.7)


def flechte(H, leit, breit, zahl, gew):
    """Geflochtener Strang entlang einer Leitkurve."""
    leit = [Vector(q) for q in leit]
    H.F.schlauch(leit, [breit * .62 * (1 - .4 * i / (len(leit) - 1)) for i in range(len(leit))], ton(.25), 7, MATT, [gew(q) for q in leit])
    for i in range(zahl):
        t = i / (zahl - 1) * (len(leit) - 1.001); j = int(t); u = t - j
        q, r = leit[j].lerp(leit[j + 1], u), (leit[j + 1] - leit[j]).normalized()
        g = (1 - .42 * i / zahl) * breit; s = 1 if i % 2 else -1
        vorn = Vector((1, 0, 0)).cross(r).normalized()
        for o in ((0,) if GROB else (-1, 0, 1)):
            for d in (1, -1):        # Vorder- und Rückseite
                w = vorn * d * g * .42 + vorn * o * g * .14 * d + r * o * g * .20
                p = [q + Vector((s * g * 1.0, 0, 0)) - r * g * .55 + w * .3, q + Vector((s * g * 1.05, 0, 0)) + r * g * .25 + w, q + Vector((s * g * .1, 0, 0)) + r * g * .95 + w * 1.25, q - Vector((s * g * .60, 0, 0)) + r * g * 1.35 + w * .4]
                B = bez(p, 5 if GROB else 7)
                pr = (.4, 1, 1.05, .8, .15) if GROB else (.35, .85, 1.05, 1.05, .9, .6, .12)
                H.F.schlauch(B, [(g * (.50 if GROB else .25) * k, g * (.30 if GROB else .22) * k) for k in pr], [ton(.34 + .5 * math.sin(math.pi * e / (len(B) - 1)) + .08 * o + .12 * i / zahl) for e in range(len(B))], 4 if GROB else 5, MATT, [gew(b) for b in B], quer=tuple(r), eck=1.7)


def ringlein(H, p, r, gew, hoch=.022):
    p = Vector(p); a, b = p + Vector((0, 0, hoch / 2)), p - Vector((0, 0, hoch / 2))
    H.F.schlauch([a, a - Vector((0, 0, .003)), b + Vector((0, 0, .003)), b], [r * .9, r, r, r * .9], MESSING, 12, GLANZ, [gew(a)] * 2 + [gew(b)] * 2)


def bart_d(F, gew):
    """Kräftiger Bart, am Kinn zu einem Zopf geflochten."""
    H = Baart(F, 13, gew)
    def kurve(az):
        a = aussen(az); q = abs(az)
        lang = linie(q, (0, 1.358), (26, 1.360), (48, 1.374), (72, 1.420), (100, 1.500))
        kiefer = haut_bei(az, 1.468); eng = glatt(74, 40, q)
        frei = Vector((a.x * .120, -.140 + .12 * (1 - math.cos(math.radians(az))), lang))
        zopf = Vector((a.x * .022, -.190 - .016 * math.cos(math.radians(az)), 1.362))
        return ansatz(az), kiefer + a * .040 + Vector((0, -.012, -.006)), Vector((a.x * (.150 - .052 * eng), -.180 + .150 * (1 - math.cos(math.radians(az))), 1.408 + .02 * (1 - eng))), frei.lerp(zopf, eng)
    H.flaeche(-100, 100, 84, 12, kurve, .034, .0032, (.16, .80), .010)
    H.darueber(-95, 95, 44, kurve, .0098, .0058, .006, (.80, .99), .005, .002, (.26, .94))
    ringlein(H, (0, -.194, 1.352), .031, gew)
    flechte(H, [(0, -.194, 1.350), (0, -.199, 1.300), (0, -.200, 1.250), (0, -.198, 1.200)], .036, 8, gew)
    ringlein(H, (0, -.198, 1.186), .0215, gew, .018)
    H.faecher([(-.012, -.198, 1.182), (-.020, -.202, 1.160), (-.018, -.200, 1.142), (-.010, -.198, 1.118)], [(.012, -.198, 1.182), (.020, -.202, 1.160), (.018, -.200, 1.142), (.008, -.198, 1.114)], 7, .0075, .0065, .004, hell=(.55, 1), quer=(1, .2, 0))
    schnauzer(H, (((.074, -.180, 1.518), (.094, -.176, 1.420)), ((.052, -.186, 1.476), (.082, -.180, 1.408))), .0088, 12)


# ---------------------------------------------------------------- Haare unter dem Südwester
def haar(F, gew, saat, ende, ab, wellen=0.0, zacken=.02, rille=.0032, lose=40, streu=.006, hell=(.14, .78), dick=.026, von=74, spitzen=.016):
    """Haarkranz von Schläfe zu Schläfe. ende(q) Höhe der Spitzen, ab(q) Abstand vom Kopf, q = 0 seitlich bis 1 hinten."""
    H = Baart(F, saat, gew)
    def kurve(az):
        a = aussen(az); q = 1 - abs(180 - az) / (180 - von)
        e = ende(q); w = haut_bei(az, 1.708, .010)
        return w, haut_bei(az, 1.655, .030 + ab(q) * .25), haut_bei(az, max(e + .05, 1.52), .026 + ab(q) * .8), haut_bei(az, max(e, 1.50), spitzen + ab(q)) + Vector((0, 0, min(0, e - 1.50)))
    H.flaeche(von, 360 - von, 84, 9, kurve, dick, rille, hell, zacken, wellen)
    H.darueber(von + 2, 358 - von, lose, kurve, .0098, .0058, .006, (.70, 1.12), streu, wellen, (hell[0] + .08, hell[1] + .16))
    return H


def haar_a(F, gew):
    """Schulterlang und weich gewellt."""
    H = haar(F, gew, 21, lambda q: 1.470 - .020 * q, lambda q: .022 + .032 * q, .009, .024)
    for s in (1, -1):
        H.faecher([(s * .128, -.072, 1.672), (s * .160, -.092, 1.640), (s * .166, -.070, 1.570), (s * .150, -.070, 1.500)], [(s * .138, -.040, 1.672), (s * .176, -.050, 1.630), (s * .178, -.034, 1.560), (s * .172, -.040, 1.470)], 5, .0090, .006, .004, hell=(.25, .92), welle=.006)


def haar_b(F, gew):
    """Struppig, vom Wind zerzaust."""
    H = haar(F, gew, 27, lambda q: 1.490, lambda q: .030 + .034 * q, .008, .046, .0046, 62, .016, (.10, .70))
    for s in (1, -1):
        H.faecher([(s * .126, -.076, 1.676), (s * .162, -.104, 1.650), (s * .182, -.078, 1.590), (s * .196, -.090, 1.520)], [(s * .138, -.040, 1.676), (s * .184, -.050, 1.640), (s * .200, -.020, 1.580), (s * .220, -.030, 1.500)], 7, .0092, .006, .009, hell=(.18, .95), welle=.009)


def haar_c(F, gew):
    """Kurz, sauber nach hinten gekämmt."""
    haar(F, gew, 33, lambda q: 1.560 - .056 * q, lambda q: .001 + .003 * q, .0, .020, .0024, 60, .003, (.18, .80), .011, spitzen=.005)


def haar_d(F, gew):
    """Nach hinten gebunden, mit kurzem Zopf im Nacken."""
    H = haar(F, gew, 39, lambda q: 1.560 - .050 * q, lambda q: .002 + .006 * q, .0, .018, .0028, 56, .004, (.16, .78), .013, spitzen=.006)
    for s in (1, -1):       # von beiden Seiten in den Ring gezogen, sonst hängt der Zopf frei in der Luft
        H.faecher([(s * .150, .050, 1.600), (s * .140, .130, 1.580), (s * .075, .186, 1.555), (s * .010, .176, 1.530)], [(s * .030, .170, 1.640), (s * .030, .190, 1.600), (s * .020, .194, 1.570), (s * .004, .182, 1.534)], 9, .0120, .009, .004, hell=(.25, .85), quer=(0, .2, 1))
    ringlein(H, (0, .180, 1.522), .025, gew, .020)
    H.faecher([(-.018, .160, 1.552), (-.020, .186, 1.530), (-.026, .204, 1.500), (-.010, .206, 1.400)], [(.018, .160, 1.552), (.020, .186, 1.530), (.026, .204, 1.500), (.010, .206, 1.390)], 13, .0100, .009, .009, hell=(.3, .96), quer=(1, 0, 0))


BAERTE = {"A": bart_a, "B": bart_b, "C": bart_c, "D": bart_d}
HAARE = {"A": haar_a, "B": haar_b, "C": haar_c, "D": haar_d}


# ---------------------------------------------------------------- Bilder und Export
# Gewählt für das Spiel: Gesicht, Bart, Haare
GEWAEHLT = ("B", "D", "D")


def pruefen(liste):
    import onno as O
    for b in liste:
        leeren()
        F = O.bauen((b, b, b))
        for n, st in F.marken.items(): print(b, n, sum(sum(len(f) - 2 for f in F.f if x <= f[0] < y) for x, y in st), "Dreiecke")
        F = koepfe.teilform(F, [(i, j) for i, j in F.marken["oben"]] + [s for n in ("gesicht", "bart", "haare") for s in F.marken[n]])
        F.netz("Kopf", kante=60, schatten=.20, strahlen=32, ruhig=.03)
        studio(560, 640, 14)
        for n, auge in (("vorn", (0, -3, 1.66)), ("schraeg", (-1.9, -2.3, 1.72)), ("seite", (-3, -.2, 1.68)), ("hinten", (1.9, 2.4, 1.74))):
            kamera(auge, (0, -.04, 1.62), 112); bild(f"o_{b}_{n}")
        bogen([f"o_{b}_{n}" for n in ("vorn", "schraeg", "seite", "hinten")], f"onno_{b}")


def export():
    """Körper, alle Gesichter, Bärte und Haare an einem Skelett, dazu die Bewegungen der Dia-Show."""
    import onno as O, onno_bewegung as W, tilda as T
    leeren()
    teile = {}
    F = O.bauen()
    rumpf = F.marken["rumpf"]
    teile["0"] = tuple(F.marken[n] for n in ("gesicht", "bart", "haare"))
    for b in GESICHTER:
        teile[b] = O.kopfteile(F, (b, b, b))
    netze, laenge = [], lambda st: sum(y - x for x, y in st)
    for b, st in teile.items():
        G = koepfe.teilform(F, [*rumpf, *(s for t in st for s in t)])       # Verschattung am zusammengesetzten Kopf messen
        me = bpy.data.meshes.new("Probe"); me.from_pydata(G.p, [], G.f); me.update()
        ao = list(verschattung(G.p, me, G.f, .28, 48, ruhig=.035)); bpy.data.meshes.remove(me)
        i = laenge(rumpf)
        if b == "0": netze.append(koepfe.teilform(F, rumpf).netz("Koerper", kante=60, ao=ao[:i]))
        for n, t in zip(("Gesicht", "Bart", "Haare"), st):
            netze.append(koepfe.teilform(F, t).netz(f"{n}_{b}", kante=60, ao=ao[i:i + laenge(t)])); i += laenge(t)
    T.GELENKE = O.GELENKE
    ar = T.skelett(netze[0])
    for ob in netze[1:]:
        ob.parent = ar; ob.modifiers.new("Skelett", "ARMATURE").object = ar
    W.B.ALLE = [q for q in W.B.ALLE if q[0] in ("stehen", "rennen", "sieg")]
    W.alle(ar, O.GELENKE)
    ausgeben("koepfe-onno", animation=True)


if __name__ == "__main__":
    if "export" in sys.argv: export()
    if "bilder" in sys.argv: pruefen([a for a in sys.argv if a in GESICHTER] or list(GESICHTER))
