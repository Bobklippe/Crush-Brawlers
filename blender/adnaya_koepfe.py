"""Vier Entwürfe für Adnayas Kopf: Gesichter und Locken A bis D, frei mischbar.

Alles entsteht am Schädel aus koepfe.py und wird mit adnaya.am_kopf auf ihre Größe gebracht.
Bilder:  python blender/adnaya_koepfe.py bilder [A B C D]
Export:  python blender/adnaya_koepfe.py export      (alle Teile für die Dia-Show)
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import koepfe, adnaya as A, tilda as T
from koepfe import K
from tilda import bez, glatt

BRAUE = (farbe("#8f3408"), farbe("#cf6a20"))
GOLD, GOLD2 = farbe("#ffd65c"), farbe("#c98a1e")
_basis = dict(A.KLEINKIND, haar=BRAUE, kahl=True, fein=True, nase=.0095, nb=1.25)

GESICHTER = {
    # verträumt: riesige Augen, Lider ein wenig gesenkt, leises Lächeln
    "A": dict(_basis, auge=.0620, ax=.0620, oben=33, unten=31, schraeg=-7, iris="#4f9df0", mund=.0220, laecheln=.0070, ober=.0044, unter=.0068,
              braue=((.038, 1.676), (.068, 1.686), (.102, 1.668)), brd=.0056),
    # frech: schiefes Grinsen, Stupsnase, viele Sommersprossen
    "B": dict(_basis, auge=.0595, ax=.0612, oben=37, unten=26, schraeg=2, iris="#2f86e0", nase=.0112, spitze=1.541, mund=.0310, laecheln=.0120, schief=.0034, ober=.0040, unter=.0062,
              braue=((.036, 1.666), (.068, 1.690), (.104, 1.678)), brd=.0068, sprossen=16, nasenrot=.50),
    # trotzig: Brauen zusammengezogen, Schmollmund, runde Backen
    "C": dict(_basis, auge=.0600, ax=.0610, oben=28, unten=30, schraeg=6, iris="#3a78d8", wange=.0165, mund=.0200, laecheln=-.0060, ober=.0050, unter=.0096,
              braue=((.026, 1.640), (.062, 1.666), (.102, 1.676)), brd=.0072, nasenrot=.46),
    # Sonnenschein: ganz rundes Gesicht, breites Lächeln, helle Augen
    "D": dict(_basis, schmal=.11, wange=.0170, auge=.0612, ax=.0620, oben=41, unten=26, schraeg=-2, iris="#58b4f4", mund=.0330, laecheln=.0125, ober=.0042, unter=.0074,
              braue=((.038, 1.682), (.068, 1.698), (.102, 1.682)), brd=.0058, sprossen=7, nasenrot=.44),
}


def feine_locke(F, r, p, rad, touren, dick, streu=0.0, ph=None, dreh=1, von=.25, bis=1.0, gew=None, frei=.18, zahl=3):
    """Eine Ringellocke aus mehreren feinen Strähnen, die zusammen laufen und zur Spitze auseinandergehen."""
    grob = koepfe.GROB       # fürs Spiel: eine kräftige Strähne, bei jeder zweiten Locke eine feine dazu
    if grob: zahl, touren = 1, touren * .92
    n = max(7, int(touren * (7 if grob else 8)) + 1); leit = bez(p, n); ph = r.uniform(0, 6.28) if ph is None else ph
    if grob: rad *= 1.12
    q = (Vector(leit[-1]) - Vector(leit[0])).cross(Vector((.3, 1, .2))).normalized()
    for s in range(zahl + 1):
        lose = s == zahl
        if lose and r.random() < (.68 if grob else .72): continue
        ab, weiter, d = (r.uniform(-1, 2.6), r.uniform(1.15, 1.5), dick * (.55 if grob else .26)) if lose else ((s - (zahl - 1) / 2) * .46, 1 + .08 * (s % 2) + r.uniform(-.05, .05), dick * (r.uniform(.92, 1.12) if grob else r.uniform(.46, .58)))
        ton, ende, bahn, radien, farben, gewichte = streu + r.uniform(-.13, .13), r.uniform(.96, 1.03), [], [], [], []
        for i, m in enumerate(leit):
            u = i / (n - 1); t = (leit[min(i + 1, n - 1)] - leit[max(i - 1, 0)]).normalized()
            a = (q - t * q.dot(t)).normalized(); b = t.cross(a)
            w = ph + ab * (1 + .35 * u) + dreh * 2 * math.pi * touren * u * ende
            weit = rad * weiter * min(1, u * 5) * (1 - .18 * u)
            bahn.append(m + a * math.cos(w) * weit + b * math.sin(w) * weit)
            k = min(1, .5 + 2.5 * u) * min(1, (1 - u) / .16) ** .7
            radien.append((max(d * k, .0005), max(d * .72 * k, .0004)))
            farben.append(koepfe.haarton(von + (bis - von) * u, ton + .17 * math.sin(w)))
            g1, g2 = glatt(frei, .5, u), glatt(.45, .95, u)
            gewichte.append({"kopf": 1 - g1, gew + "1": g1 * (1 - g2), gew + "2": g1 * g2} if gew else {"kopf": 1})
        F.schlauch(bahn, radien, farben, 3 if grob else 5, MATT, gewichte, eck=1.6)


def mondspange(F, w, hoch, gross=.030):
    """Kleine goldene Sichel, steckt schräg in den Locken."""
    o = A.kopfpunkt(w, hoch, .052); n = (o - A.kopfpunkt(w, hoch, 0)).normalized()
    a = n.cross(Vector((0, 0, 1))).normalized(); b = a.cross(n)
    m = 13; bahn, dick = [], []
    for i in range(m):
        t = math.radians(-128 + 256 * i / (m - 1)); s = math.sin(math.pi * i / (m - 1))
        bahn.append(o + (a * (math.cos(t) - .10 * s) + b * math.sin(t)) * gross); dick.append((gross * (.03 + .36 * s), gross * (.04 + .20 * s)))
    F.schlauch(bahn, dick, [misch(GOLD2, GOLD, .4 + .6 * math.sin(math.pi * i / (m - 1))) for i in range(m)], 8, GLANZ, K)


def zopf(F, r, s):
    """Seitliches Zöpfchen: Haargummi mit Kugel, darüber ein Büschel springender Locken."""
    o = A.kopfpunkt(s * 78, 52, .030); n = (o - T.KOPF).normalized(); auf = (n + Vector((0, 0, .55))).normalized()
    a = auf.cross(Vector((0, 1, 0))).normalized(); b = auf.cross(a)
    c = o + auf * .040
    F.schlauch([c + (a * math.cos(t) + b * math.sin(t)) * .024 for t in (2 * math.pi * i / 14 for i in range(15))], .0088, farbe("#7657d6"), 7, gewichte=K)
    F.kugel(c + Vector((s * .012, -.030, .004)), .0125, GOLD, 10, 7, GLANZ, K)
    for i in range(15):
        w = i * 2.4; weit = .026 + .050 * math.sqrt((i + .5) / 15); d = a * math.cos(w) + b * math.sin(w)
        p = [o, c + d * .010, c + auf * .066 + d * weit * .9, c + auf * .054 + d * weit * 1.6 + Vector((s * .040, 0, -.020)), c + d * weit * 1.5 + Vector((s * .085, .004, -.060 - .035 * r.random()))]
        feine_locke(F, r, p, .0165, 2.4, .0165, r.uniform(-.1, .14), dreh=s, gew="haar_sl" if s > 0 else "haar_sr", frei=.12)


def _locken(**k):
    """wildlocken aus adnaya.py, aber mit feinen Strähnen."""
    def f(F):
        alt, A.locke = A.locke, feine_locke
        try: A.wildlocken(F, **k)
        finally: A.locke = alt
    return f


def haar_c(F):
    _locken(saat=23, laenge=.80, fuelle=.84, rad=.0190, dick=.0160, touren=2.7, dichte=1.0)(F)
    r = random.Random(4)
    for s in (1, -1): zopf(F, r, s)


def haar_d(F):
    _locken(saat=31, laenge=.86, fuelle=1.00, rad=.0150, dick=.0150, touren=4.0, dichte=1.25)(F)
    mondspange(F, -50, 50)


FRISUREN = {
    "A": _locken(saat=8, laenge=1.12, fuelle=.98, rad=.0255, dick=.0185, touren=2.7, dichte=1.1),
    "B": _locken(saat=15, laenge=.96, fuelle=1.24, rad=.0225, dick=.0160, touren=3.5, dichte=1.15),
    "C": haar_c,
    "D": haar_d,
}


def kopf(F, b):
    n = len(F.p)
    g, h = A.kopf_bauen(F, GESICHTER[b], FRISUREN[b])
    return g, h


def pruefen(liste):
    for b in liste:
        leeren()
        F = Form(); F.marken = {}; kopf(F, b); print(b, sum(len(f) - 2 for f in F.f), "Dreiecke"); A.koerper(F)
        F.netz("Kopf", kante=62, schatten=.16, strahlen=32)
        studio(480, 520, 16)
        for n, auge in (("vorn", (0, -3, .76)), ("schraeg", (-1.9, -2.3, .82)), ("seite", (-3, -.1, .76))):
            kamera(auge, (0, 0, .70), 195); bild(f"ad_{b}_{n}")
        bogen([f"ad_{b}_{n}" for n in ("vorn", "schraeg", "seite")], f"adnaya_{b}")


def export():
    """Körper, alle Gesichter und Frisuren an einem Skelett, dazu die Bewegungen der Dia-Show."""
    import adnaya_bewegung as W
    leeren()
    F = A.bauen(A.KLEINKIND, A.wildlocken); rumpf = F.marken["rumpf"]
    teile = {"0": (F.marken["gesicht"], F.marken["haare"])}
    for b in GESICHTER: teile[b] = kopf(F, b)
    netze, laenge = [], lambda st: sum(y - x for x, y in st)
    for b, st in teile.items():
        G = koepfe.teilform(F, [*rumpf, *(s for t in st for s in t)])       # Verschattung am zusammengesetzten Kopf messen
        me = bpy.data.meshes.new("Probe"); me.from_pydata(G.p, [], G.f); me.update()
        ao = list(verschattung(G.p, me, G.f, .17, 40, ruhig=.030)); bpy.data.meshes.remove(me)
        i = laenge(rumpf)
        if b == "0": netze.append(koepfe.teilform(F, rumpf).netz("Koerper", kante=66, ao=ao[:i]))
        for n, t in zip(("Gesicht", "Haare"), st):
            netze.append(koepfe.teilform(F, t).netz(f"{n}_{b}", kante=66, ao=ao[i:i + laenge(t)])); i += laenge(t)
    T.GELENKE = A.GELENKE
    ar = T.skelett(netze[0])
    for ob in netze[1:]:
        ob.parent = ar; ob.modifiers.new("Skelett", "ARMATURE").object = ar
    B = getattr(W, "B", W)
    B.ALLE = [q for q in B.ALLE if q[0] in ("stehen", "rennen", "sieg")]
    W.alle(ar, A.GELENKE)
    ausgeben("koepfe-adnaya", animation=True)


if __name__ == "__main__":
    koepfe.GROB = False
    if "export" in sys.argv: export()
    if "bilder" in sys.argv: pruefen([a for a in sys.argv if a in GESICHTER] or list(GESICHTER))
