"""Onno in Teilen zum Mischen: Kopfschmuck, Oberteil, Unterteil, Schuhe und Kettenlaterne, A ist immer der Stand im Spiel.

Aufruf mit dem Python von Blender: python blender/onno_teile.py export | bilder [A B C D] | mix
Damit alles zu allem passt, halten sich die Stücke an diese Grenzen:
  Pullover bleiben innerhalb von PF plus etwa 1 cm und stecken unter z = .98 im Bund, Mäntel und Westen liegen außerhalb von MF minus 1,6 cm.
  Dazwischen liegt nur der Latz der Wathose. Hosenbeine enden schmal bei z = .34, Stiefel reichen bis z = .41, Hüte sitzen ab z = 1.785.
"""
import onno as O
import onno_koepfe as E
import koepfe
import tilda as T
from kleidteile import *
from onno import (MANTEL, MANTEL2, WOLLE, WOLLE2, HOSE, HOSE2, LEDER, LEDER2, MESSING, EISEN, DUNKEL, GELENKE, bez, schoss)

GOLD, GOLD2 = farbe("#f2bd45"), farbe("#a8701c")
NACHT, NACHT2, SAMT = farbe("#22335c"), farbe("#121b36"), farbe("#7c1f2b")
WEIN, WEIN2 = farbe("#8e2f35"), farbe("#571a24")
STRICK, STRICK2, CREME = farbe("#27477a"), farbe("#142747"), farbe("#eadfc2")
ROST, ROST2 = farbe("#b9582c"), farbe("#763218")
OLIV, OLIV2 = farbe("#6f7040"), farbe("#434526")
TAU, TAU2 = farbe("#d3b57e"), farbe("#94733f")
GUMMI, GUMMI2 = farbe("#3b6a60"), farbe("#1f3f3b")
SEGEL, SEGEL2 = farbe("#d8cba8"), farbe("#a08f68")
BLAU, BLAU2 = farbe("#46648c"), farbe("#2c4363")
BLEI, BLEI2 = farbe("#7d8791"), farbe("#4a525c")
FELL, FELL2 = farbe("#efe2c8"), farbe("#b99f78")
GELB, GELB2 = farbe("#ffcf1f"), farbe("#b87f10")
PATINA, PATINA2 = farbe("#4fa58c"), farbe("#276355")
KORK = farbe("#c08a52")
GAM, GAM2 = farbe("#7c8674"), farbe("#4a5348")
SILBER = farbe("#c9d6e2")

A, B, C = (Vector(GELENKE[n][0]) for n in ("oberarm.L", "unterarm.L", "hand.L"))
R1, R2 = B - A, C - B
OA, UA, K, HUE, BR = {"oberarm.L": 1}, {"unterarm.L": 1}, {"kopf": 1}, {"huefte": 1}, {"brust": 1}


def RG(z):
    if z < .98: return {"huefte": 1}
    if z < 1.09: t = (z - .98) / .11; return {"huefte": 1 - t, "bauch": t}
    if z < 1.21: t = (z - 1.09) / .12; return {"bauch": 1 - t, "brust": t}
    return BR


PF = [(.93, .205, .172, -.012), (.975, .215, .184, -.016), (1.02, .232, .204, -.022), (1.12, .248, .216, -.024), (1.24, .262, .206, -.012), (1.35, .256, .178, 0), (1.43, .190, .142, 0), (1.475, .125, .115, -.008)]
# Mantelform der Grundfigur von unten nach oben, letzter Wert: halbe Öffnung in Grad
MF = [(.425, .376, .346, .020, 31), (.50, .362, .331, .017, 30), (.59, .342, .310, .012, 28), (.68, .321, .287, .008, 27), (.77, .299, .264, .003, 25), (.86, .277, .241, -.001, 24), (.93, .262, .226, -.006, 23), (1.00, .268, .236, -.012, 24),
      (1.12, .284, .246, -.016, 26), (1.25, .296, .234, -.008, 29), (1.33, .291, .216, -.002, 32), (1.385, .277, .200, .002, 36), (1.425, .250, .184, .004, 41), (1.455, .212, .165, .004, 46), (1.485, .160, .140, .004, 52)]
def dicker(form, d): return [(z, rx + d, ry + d, *r) for z, rx, ry, *r in form]


def huelle(form, falten=None, eck=2.4):
    """Punkt auf einer Hülle: P(Winkel in Grad mit -90 vorn, Höhe, Abstand). Falten sind darin schon enthalten."""
    Q = sorted(weich(form, 8))
    def P(w, z, hoch=0.0):
        i = min(max(sum(q[0] <= z for q in Q) - 1, 0), len(Q) - 2); t = min(max((z - Q[i][0]) / (Q[i + 1][0] - Q[i][0]), 0), 1)
        _, rx, ry, cy = (a + (b - a) * t for a, b in zip(Q[i][:4], Q[i + 1][:4]))
        a = math.radians(w); x, y = ecke(a, eck); f = 1 + (falten(a, z) if falten else 0); n = Vector((x / rx, y / ry, 0)).normalized()
        return Vector((x * rx * f, cy + y * ry * f, z)) + n * hoch
    P.offen = lambda z: next((a[4] + (b[4] - a[4]) * min(max((z - a[0]) / (b[0] - a[0]), 0), 1) for a, b in zip(Q, Q[1:]) if z <= b[0]), Q[-1][4])
    return P


def jacke(F, form, hoehen, farbe_, innen, falten=None, gew=RG, n=40, dick=.016):
    """Vorn offene Hülle mit Gewichten je Punkt. Gibt die Flächenfunktion zurück."""
    P = huelle(form, falten); R, Cc, G = [], [], []
    for z in hoehen:
        o = P.offen(z); W = [-90 + o + (360 - 2 * o) * j / (n - 1) for j in range(n)]
        r = [P(w, z) for w in W] + [P(w, z, -dick) for w in reversed(W)]
        R.append(r); Cc += [ruf(farbe_, math.radians(w), z) for w in W] + [innen] * n; G += [gew(q) if z < .93 else RG(z) for q in r]
    F.ringe(R, Cc, MATT, G); return P


def linie(F, P, punkte, dick, farbe_, gew=RG, mat=MATT, seg=5):
    """Flaches Band über die Hülle, `punkte`: (Winkel, Höhe, Abstand)."""
    Q = [P(*q) for q in punkte]; m = len(Q) // 2; w, z, h = punkte[m]; n = P(w, z, h + .02) - P(w, z, h); t = Q[min(m + 1, len(Q) - 1)] - Q[max(m - 1, 0)]
    F.schlauch(Q, dick, farbe_, seg, mat, [gew(q) if q.z < .93 else RG(q.z) for q in Q], quer=tuple(n.cross(t).normalized()), eck=2.6)


def reif(F, mitte, achse, r, dick, farbe_, gew, n=18, mat=MATT, hoch=None, seg=5):
    """Wie `ringnaht`, nur sparsamer."""
    a = Vector(achse).normalized(); v = Vector((0, 1, 0)); v = (v - a * v.dot(a)).normalized(); u = a.cross(v); rx, ry = r if isinstance(r, tuple) else (r, r)
    F.schlauch([Vector(mitte) + v * math.cos(w) * rx + u * math.sin(w) * ry for w in (2 * math.pi * i / n for i in range(n + 1))], (hoch or dick, dick), farbe_, seg, mat, gew, quer=tuple(a), eck=2.4)


def kragen(F, c1, c2, r=.142):
    """Rollkragen über dem Hals, bei allen Oberteilen an derselben Stelle."""
    for i, (z, q) in enumerate(((1.462, r), (1.502, r - .008))):
        F.schlauch([Vector((math.cos(t) * q, -.012 + math.sin(t) * q * .95, z)) for t in (2 * math.pi * k / 16 for k in range(17))], .030, [misch(c1, c2, .10 + .55 * (k % 2)) for k in range(17)], 6, gewichte={"brust": .6, "hals": .4}, quer=(0, 0, 1))


BAHN = [A + Vector((-.120, 0, .045)), A + Vector((-.086, 0, .040)), A + Vector((-.045, 0, .030)), A + Vector((-.008, 0, .014)), A + R1 * .16, A + R1 * .42, A + R1 * .80, B + R2 * .05, B + R2 * .40, B + R2 * .72, B + R2 * .82]
BAHNG = [{"brust": .8, "oberarm.L": .2}, {"brust": .62, "oberarm.L": .38}, {"brust": .45, "oberarm.L": .55}, {"brust": .22, "oberarm.L": .78}, {"brust": .05, "oberarm.L": .95}, OA, {"oberarm.L": .82, "unterarm.L": .18}, {"oberarm.L": .35, "unterarm.L": .65}, UA, UA, UA]
def aermel(F, radien, col, falten=None, je=2, seg=20): rohr(F, BAHN, radien, col, BAHNG, falten, je, seg)
def buendchen(F, c1, c2):
    rohr(F, [B + R2 * .66, B + R2 * .80, B + R2 * .94, B + R2 * 1.03], [.070, .074, .071, .062], lambda w, t: misch(c1, c2, .15 + .5 * (math.cos(w * 9) < 0)), [UA, UA, UA, {"unterarm.L": .5, "hand.L": .5}], None, 1, 18)


def strickrumpf(F, c1, c2):
    """Pullover unter Mantel oder Weste, mit breiten Rippen."""
    rumpf(F, PF, lambda w, z, t: misch(c1, c2, .4 * glatt(1.0, .94, z) + .70 * (.5 - .5 * math.cos(w * 22))), RG, lambda w, z: .010 * math.cos(w * 22), 2.4, 1, seg=44)


# ---------------------------------------------------------------- Oberteile
def ober_kapitaen(F):
    """Nachtblauer Kapitänsmantel mit Goldborten, Schulterstücken und weinrotem Futter."""
    strickrumpf(F, WEIN, WEIN2); kragen(F, WEIN, WEIN2)
    form = [(z, rx + .002, ry + .002, cy, o + 3 * glatt(1.0, 1.3, z)) for z, rx, ry, cy, o in MF[1:]]
    fal = lambda a, z: .045 * math.sin(a * 7 + .8) * glatt(.90, .50, z)
    hoehen = [.500, .52, .59, .67, .75, .84, .93, 1.03, 1.14, 1.25, 1.33, 1.39, 1.435, 1.485]
    P = jacke(F, form, hoehen, lambda a, z: misch(misch(NACHT, NACHT2, .75 * max(0, -math.sin(a * 7 + .8)) * glatt(.92, .55, z)), NACHT2, .5 * glatt(.56, .50, z)), SAMT, fal, schoss, 27)
    # Breite Goldborte an beiden Kanten und am Saum
    for s in (-1, 1):
        kante = lambda z, d: -90 + s * (P.offen(z) + d)
        linie(F, P, [(kante(z, 1.6), z, .002) for z in (.505, .59, .67, .75, .84, .93, 1.02, 1.12, 1.21, 1.29, 1.35, 1.40)], (.011, .006), GOLD, schoss, GLANZ)
        # Aufschlag in Samt
        def R(u, v):
            z = 1.17 + .25 * v; return P(kante(z, .5 + u * (3 + 17 * glatt(0, .75, v) * (1 - .35 * glatt(.8, 1, v)))), z, .007 + .010 * math.sin(math.pi * u))
        F.tuch(R, lambda u, v: GOLD if u > .83 else misch(SAMT, NACHT2, .25 * (1 - u)), 6, 7, .008, MATT, lambda u, v: BR)
        for z in (.965, 1.045, 1.125):
            p = P(kante(z, 9), z, .002); F.kugel(p, (.017, .011, .017), GOLD, 8, 4, GLANZ, RG(z))
            linie(F, P, [(kante(z, 9 + d), z, .003) for d in (2.5, 6, 9.5)], (.0055, .004), GOLD2, mat=GLANZ, seg=5)
    linie(F, P, [(-90 + P.offen(.53) + 1.6 + (356.8 - 2 * P.offen(.53)) * i / 34, .532, .002) for i in range(35)], (.012, .005), GOLD, schoss, GLANZ)
    # Rückenriegel mit zwei Knöpfen
    linie(F, P, [(90 + d, .985, .004) for d in (-26, -13, 0, 13, 26)], (.021, .006), misch(NACHT, NACHT2, .5))
    for d in (-21, 21): F.kugel(P(90 + d, .985, .008), (.015, .010, .015), GOLD, 10, 5, GLANZ, RG(.985))
    # Hoher Kragen mit Goldkante
    kr = [(1.455, .188, 40), (1.500, .200, 43), (1.556, .222, 50), (1.562, .209, 50), (1.500, .181, 43), (1.455, .168, 40)]
    ring = lambda z, r, o: [(math.cos(a) * r, .012 + math.sin(a) * r * .88, z + .015 * math.sin(a)) for a in (math.radians(-90 + o + (360 - 2 * o) * j / 19) for j in range(20))]
    n = len(kr); KR = [ring(*q) for q in kr]; KG = {"brust": .8, "hals": .2}
    F.teil([q for r in KR for q in r], [(i * 20 + j, i * 20 + j + 1, ((i + 1) % n) * 20 + j + 1, ((i + 1) % n) * 20 + j) for i in range(n) for j in range(19)] + [tuple(i * 20 for i in range(n)), tuple(i * 20 + 19 for i in reversed(range(n)))],
           [c for c in (NACHT2, NACHT, NACHT, SAMT, SAMT, SAMT) for _ in range(20)], MATT, KG)
    F.schlauch(ring(1.560, .217, 50), .0085, GOLD, 6, GLANZ, KG)
    v0 = len(F.p)
    aermel(F, [.050, .088, .112, .126, .129, .120, .103, .102, .112, .120, .106], lambda w, t: misch(NACHT, NACHT2, .10 + .5 * max(0, math.sin(t * 40 + math.cos(w))) * glatt(.45, .6, t) * glatt(.9, .7, t)), lambda w, t: .022 * math.sin(t * 40 + math.cos(w)) * glatt(.45, .6, t) * glatt(.9, .7, t), 2, 16)
    F.schlauch([B + R2 * .46, B + R2 * .48, B + R2 * .76, B + R2 * .78], [.112, .127, .137, .116], [NACHT2, SAMT, SAMT, NACHT2], 20, gewichte=UA)
    for t, r in ((.49, .129), (.73, .137)): reif(F, B + R2 * t, R2, r, .0055, GOLD, UA, 18, GLANZ, .010)
    # Schulterstück: Brett, Polster und Fransen
    SG = {"brust": .42, "oberarm.L": .58}; m = Vector((.322, 0, 1.496)); kipp = Matrix.Rotation(math.radians(24), 3, "Y")
    F.schlauch([(.205, 0, 1.508), (.215, 0, 1.522), (.262, 0, 1.527), (.312, 0, 1.512)], [(.034, .005), (.040, .009), (.043, .010), (.046, .010)], misch(NACHT, NACHT2, .3), 10, gewichte=SG, quer=(0, 1, 0), eck=3.2)
    for s in (-1, 1): F.schlauch([(.210, s * .036, 1.521), (.262, s * .040, 1.531), (.312, s * .043, 1.517)], .006, GOLD, 5, GLANZ, SG)
    oval = lambda r, z: [m + kipp @ Vector((math.cos(a) * r * .92, math.sin(a) * r * 1.12, z)) for a in (2 * math.pi * k / 18 for k in range(18))]
    F.ringe([oval(.052, -.012), oval(.062, -.006), oval(.063, .008), oval(.052, .018), oval(.034, .020), oval(.032, .014), oval(.004, .016)], [GOLD2, GOLD, GOLD, GOLD, GOLD2, misch(NACHT, NACHT2, .3), NACHT], GLANZ, SG)
    for k in range(11):
        a = math.radians(-105 + 210 * k / 10); d = kipp @ Vector((math.cos(a) * .056, math.sin(a) * .068, -.004)); u = Vector((d.x, d.y, 0)).normalized()
        F.schlauch([m + d, m + d + u * .010 + Vector((0, 0, -.020)), m + d + u * .012 + Vector((0, 0, -.052))], [.0085, .0095, .0075], [GOLD2, GOLD, GOLD], 4, GLANZ, SG)
    buendchen(F, WEIN, WEIN2)
    F.spiegeln(v0, len(F.p))


def ober_seemann(F):
    """Dunkelblauer Seemannspullover, helles Strickmuster über Brust und Ärmeln."""
    form = dicker(PF, .002); seg = 48; Q = huelle(form); hell = misch(CREME, STRICK, .06)
    hoehen = [.93, .975, .995, 1.03, 1.08, 1.14, 1.195, 1.197, 1.217, 1.219, 1.27, 1.32, 1.366, 1.368, 1.388, 1.390, 1.42, 1.45, 1.475]
    band = lambda z: 1.196 < z < 1.218 or 1.367 < z < 1.389
    W = [360 * j / seg for j in range(seg)]; rip = lambda j: .0016 * (1 if j % 2 else -1)
    F.ringe([[Q(w, z, rip(j) + .002 * band(z)) for j, w in enumerate(W)] for z in hoehen], [hell if band(z) else misch(STRICK, STRICK2, .10 + .45 * (j % 2 == 0) + .4 * glatt(1.0, .95, z)) for z in hoehen for j in range(seg)], MATT, [RG(z) for z in hoehen])
    # Aufgestricktes: große Zackenreihe mit Punkten zwischen den Streifen, darunter vier Zöpfe
    n = 18
    for z0, h in ((1.246, .064), (1.274, .064)): F.schlauch([Q(-90 + 360 * i / (2 * n), z0 + h * (i % 2), .004) for i in range(2 * n + 1)], (.0085, .006), hell, 4, gewichte=BR, quer=(0, 0, 1))
    for i in range(n):
        for w, z in ((-90 + 360 * i / n, 1.336), (-90 + 360 * (i + .5) / n, 1.246)):
            if abs((w + 90 + 180) % 360 - 180) < 120: p = Q(w, z, .004); F.kugel(p, (.012, .009, .012), hell, 5, 3, gewichte=BR)
    for w in (-33, -11, 11, 33):
        for s in (0, math.pi): F.schlauch([Q(-90 + w + 1.7 * math.sin(i * math.pi / 2.5 + s), 1.025 + .165 * i / 12, .0025 + .0035 * math.cos(i * math.pi / 2.5 + s)) for i in range(13)], (.0088, .0065), misch(STRICK, farbe("#6f9bd8"), .40), 4, gewichte=[RG(1.025 + .165 * i / 12) for i in range(13)])
    # Gerippter Bund knapp über dem Gürtel
    R, Cc = [], []
    for z, d in ((.984, .000), (.986, .009), (1.000, .011), (1.016, .009), (1.026, .001)):
        R.append([Q(360 * j / 48, z, d - .003 * (j % 2)) for j in range(48)]); Cc += [misch(STRICK, STRICK2, .15 + .6 * (j % 2)) for j in range(48)]
    F.ringe(R, Cc, MATT, RG(1.0), deckel=(False, False))
    kragen(F, STRICK, STRICK2)
    v0 = len(F.p)
    ro = [.045, .070, .097, .110, .114, .110, .100, .100, .104, .098, .080]
    aermel(F, ro, lambda w, t: misch(STRICK, STRICK2, .15 + .35 * (math.cos(w * 9) < 0) + .3 * glatt(.72, .95, t)), lambda w, t: .035 * math.sin(t * 60 + math.cos(w)) * glatt(.66, .78, t) * glatt(1, .92, t), 2, 18)
    def AP(w, t, hoch):
        """Punkt auf dem Oberarm, t entlang des Knochens."""
        v = Vector((0, 1, 0)); a = R1.normalized(); v = (v - a * v.dot(a)).normalized(); u = a.cross(v); return A + R1 * t + (v * math.cos(w) + u * math.sin(w)) * (.1135 - .010 * glatt(.3, .8, t) + hoch)
    for t in (.26, .66): reif(F, A + R1 * t, R1, .1135 - .010 * glatt(.3, .8, t), .0045, hell, OA, 18, hoch=.011, seg=4)
    for t in (.35, .44): F.schlauch([AP(2 * math.pi * i / 16, t + .13 * (i % 2), .003) for i in range(17)], (.0085, .006), hell, 5, gewichte=OA, quer=tuple(R1))
    d = Vector((.45, .88, .1)).normalized(); F.kugel(B + d * .062, (.044, .046, .066), LEDER, 12, 8, gewichte={"oberarm.L": .5, "unterarm.L": .5})
    buendchen(F, STRICK, STRICK2)
    F.spiegeln(v0, len(F.p))


def haken(F, p, n, gross, gew, c=SILBER):
    """Angelhaken, liegt flach auf dem Stoff: Öse, Schaft, Bogen, Spitze mit Widerhaken."""
    h = Vector((0, 0, 1)); q = n.cross(h).normalized(); P = lambda x, z: p + (q * x + h * z) * gross + n * .010
    F.schlauch([P(0, .9), P(0, 0), P(.06, -.32), P(.30, -.50), P(.56, -.34), P(.62, 0), P(.60, .16)], [.0052, .0058, .0060, .0060, .0056, .0044, .0008], c, 6, GLANZ, gew)
    F.schlauch([P(.61, .04), P(.46, -.06)], [.004, .0008], c, 4, GLANZ, gew)
    F.schlauch([P(math.sin(a) * .13, 1.0 + math.cos(a) * .13) for a in (2 * math.pi * k / 8 for k in range(9))], .0036, c, 4, GLANZ, gew)


def ober_fischer(F):
    """Olivgrüne Fischerweste mit umgelegtem Netz, Korken und Haken, darunter ein rostroter Wollpullover."""
    strickrumpf(F, ROST, ROST2); kragen(F, ROST, ROST2)
    form = [(.985, .265, .233, -.011, 25)] + [(z, rx, ry, cy, o + 5 * glatt(1.0, 1.2, z)) for z, rx, ry, cy, o in MF[8:]]
    hoehen = [.985, 1.03, 1.08, 1.13, 1.19, 1.25, 1.30, 1.35, 1.39, 1.425, 1.46, 1.485]
    P = jacke(F, form, hoehen, lambda a, z: misch(OLIV, OLIV2, .10 + .35 * glatt(1.02, .985, z) + .25 * glatt(1.40, 1.47, z)), OLIV2, n=28)
    linie(F, P, [(-90 + 26 + 308 * i / 28, .995, .002) for i in range(29)], (.012, .006), OLIV2)
    for s in (-1, 1):
        k = lambda z, d: -90 + s * (P.offen(z) + d)
        linie(F, P, [(k(z, 1.5), z, .002) for z in (.99, 1.05, 1.12, 1.19, 1.25, 1.31, 1.36, 1.40, 1.43)], (.011, .006), LEDER, seg=6)
        # Brusttasche mit Klappe
        T_ = lambda u, v, h=0: P(k(1.27, 7 + 24 * u), 1.205 + .100 * v, .012 + .012 * math.sin(math.pi * u) * math.sin(math.pi * v) + h)
        F.tuch(T_, lambda u, v: misch(OLIV, OLIV2, .45 if min(u, 1 - u, v) < .12 else -.12), 8, 6, .020, MATT, lambda u, v: BR)
        F.tuch(lambda u, v: T_(-.04 + 1.08 * u, .68 + .40 * v, .008), lambda u, v: misch(OLIV, OLIV2, .60), 7, 3, .012, MATT, lambda u, v: BR)
        F.kugel(T_(.5, .76, .018), (.010, .010, .010), MESSING, 8, 5, GLANZ, BR)
    # Haken auf Lederflicken, links zwei, rechts einer mit roter Fliege
    for w, z, g in ((-90 - 49, 1.350, .062), (-90 + 44, 1.350, .058), (-90 + 60, 1.345, .048)):
        p = P(w, z, .004); n = (P(w, z, .03) - P(w, z)).normalized(); haken(F, p, n, g, BR)
    p = P(-90 + 44, 1.350, .012)
    for a in (-.5, 0, .5): F.schlauch([p + Vector((0, -.006, .012)), p + Vector((math.sin(a) * .030, -.018, -.012 + math.cos(a) * .010)), p + Vector((math.sin(a) * .040, -.012, -.034))], [.004, .007, .001], farbe("#d8402f"), 5, gewichte=BR)
    # Netz: zwei Scharen schräger Schnüre rund um den Bauch, oben ein Tau mit Korken
    w0, w1, zu, zo, n = -90 + 33, 270 - 33, 1.005, 1.155, 13
    for s in (-1, 1):
        for i in range(-1, n + 1):
            Q = []
            for j in range(6):
                t = j / 5; w = w0 + (w1 - w0) * (i + (t if s > 0 else 1 - t) * 1.5) / n
                if w0 - 1 <= w <= w1 + 1: Q.append((w, zu + (zo - zu) * t, .006 + .012 * math.sin(math.pi * t)))
            if len(Q) > 2: linie(F, P, Q, .0052, misch(TAU, TAU2, .15), seg=4)
    for z, d in ((zo, .0115), (zu, .008)): linie(F, P, [(w0 + (w1 - w0) * i / 30, z - (.012 * abs(math.sin(math.pi * i / 6)) if z == zo else 0), .008) for i in range(31)], d, [misch(TAU, TAU2, .7 * (i % 2)) for i in range(31)], seg=5)
    for i in (0, 1, 2, 3, 4, 5):
        w = w0 + (w1 - w0) * i / 5
        if abs(w - 90) > 50 or i in (0, 5): c = P(w, zo + .002, .018); F.schlauch([c + Vector((0, 0, h)) for h in (-.034, -.026, .026, .034)], [.015, .025, .025, .015], [ROST2, KORK, KORK, ROST2], 10, gewichte=RG(zo))
    v0 = len(F.p)
    m = lambda w, t: .5 + .5 * math.cos(w * 12)
    aermel(F, [.046, .074, .101, .113, .116, .111, .100, .101, .106, .100, .086], lambda w, t: misch(ROST, ROST2, .05 + .60 * (1 - m(w, t))), lambda w, t: .022 * m(w, t) + .030 * math.sin(t * 40 + math.cos(w)) * glatt(.5, .65, t) * glatt(1, .9, t), 1, 24)
    F.schlauch([B + R2 * .50, B + R2 * .53, B + R2 * .74, B + R2 * .77], [.098, .116, .116, .098], [misch(ROST, ROST2, .4 + .4 * (j % 2)) for _ in range(4) for j in range(24)], 24, gewichte=UA)
    # Armloch der Weste
    M = Vector((1, 0, -.42)); WG = {"brust": .62, "oberarm.L": .38}
    reif(F, A + Vector((-.064, 0, .032)), M, (.112, .108), .010, misch(OLIV, OLIV2, .15), WG, 18, hoch=.050, seg=6); reif(F, A + Vector((-.020, 0, .016)), M, (.119, .115), .007, OLIV2, WG, 18, hoch=.009)
    buendchen(F, ROST, ROST2)
    F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Unterteile
OV = lambda z, rx, ry, cy=0.0, n=28: O.oval(z, rx, ry, cy, n)
BG = [{"huefte": .75, "oberschenkel.L": .25}, {"huefte": .15, "oberschenkel.L": .85}, {"oberschenkel.L": 1}, {"oberschenkel.L": .8, "unterschenkel.L": .2}, {"oberschenkel.L": .25, "unterschenkel.L": .75}, {"unterschenkel.L": 1}]
def BGZ(z):
    """Gewichte des Beins, weich über die Höhe."""
    H = (.90, .78, .64, .53, .43, .35)
    if z >= H[0]: return BG[0]
    if z <= H[-1]: return BG[-1]
    i = next(i for i in range(5) if z >= H[i + 1]); t = (H[i] - z) / (H[i] - H[i + 1]); g = {}
    for q, s in ((BG[i], 1 - t), (BG[i + 1], t)):
        for k, v in q.items(): g[k] = g.get(k, 0) + v * s
    return g
def BX(z): return .105 + .015 * glatt(.92, .80, z) + .016 * glatt(.80, .64, z) + .009 * glatt(.64, .52, z) + .004 * glatt(.52, .34, z)
KNIE = {"oberschenkel.L": .5, "unterschenkel.L": .5}


def bein(F, punkte, col, falten=None, je=3, seg=22):
    """`punkte`: (y-Mitte, z, halbe Breite, halbe Tiefe) von oben nach unten."""
    rohr(F, [(BX(z), y, z) for y, z, _, _ in punkte], [(t, b) for _, _, b, t in punkte], col, [BGZ(z) for _, z, *_ in punkte], falten, je, seg)


def knieflicken(F, punkte, w, z, b, h, c, rand, hoch=.010, faden=None, m=7, n=7):
    """Flicken, der sich ans Bein schmiegt. `punkte` wie bei `bein`, w = Winkel (-90 vorn), b und h in Metern."""
    Q = sorted((z_, y, b_, t) for y, z_, b_, t in punkte)
    def P(u, v, d=0.0):
        zz = z + (.5 - v) * h; i = min(max(sum(q[0] <= zz for q in Q) - 1, 0), len(Q) - 2); k = (zz - Q[i][0]) / (Q[i + 1][0] - Q[i][0]); y, rx, ry = (e + (f - e) * k for e, f in zip(Q[i][1:], Q[i + 1][1:]))
        a = math.radians(w) + (u - .5) * b / rx; return Vector((BX(zz) + math.cos(a) * (rx + hoch + d), y + math.sin(a) * (ry + hoch + d), zz))
    g = lambda u, v: BGZ(z + (.5 - v) * h)
    F.tuch(P, lambda u, v: rand if min(u, 1 - u, v, 1 - v) < .10 else c, m, n, .014, MATT, g)
    if faden:
        for u, v, q in [(x, y, 0) for x in (.2, .5, .8) for y in (.06, .94)] + [(x, y, 1) for x in (.06, .94) for y in (.28, .72)]:
            e = (.08, 0) if q else (0, .08); F.schlauch([P(u - e[0], v - e[1], .007), P(u + e[0], v + e[1], .007)], .0038, faden, 5, gewichte=g(u, v))
    return P, g


def huefte(F, col, w=0.0): F.ringe([OV(z, rx + w, ry + w) for z, rx, ry in ((.965, .200, .165), (.91, .214, .176), (.86, .215, .166), (.81, .204, .146), (.765, .150, .110), (.740, .07, .06))], col, gewichte=HUE)
def guertel(F, c1, c2):
    F.ringe([OV(z, rx, ry, -.012) for z, rx, ry in ((.922, .222, .192), (.927, .233, .203), (.972, .235, .206), (.977, .224, .196))], [c2, c1, c1, c2], gewichte=HUE)


def anker(F, P, gross, gew, c=GOLD, dick=1.0):
    """Anker auf einer Fläche: P(x, z) gibt den Punkt, `gross` die halbe Höhe."""
    q = lambda *l: [P(x * gross, z * gross) for x, z in l]; d = .10 * gross * dick
    F.schlauch(q((0, .62), (0, 0), (0, -.86)), d * 1.15, c, 6, GLANZ, gew); F.schlauch(q((-.42, .40), (0, .42), (.42, .40)), [d * .7, d, d * .7], c, 6, GLANZ, gew)
    F.schlauch(q((-.74, -.18), (-.64, -.55), (-.34, -.80), (0, -.90), (.34, -.80), (.64, -.55), (.74, -.18)), [d * .3, d, d * 1.2, d * 1.4, d * 1.2, d, d * .3], c, 6, GLANZ, gew)
    for s in (-1, 1): F.schlauch(q((s * .92, -.36), (s * .74, -.24), (s * .50, -.42)), [d * .3, d * 1.0, d * .3], c, 5, GLANZ, gew)
    F.schlauch(q(*[(math.sin(a) * .18, .80 + math.cos(a) * .18) for a in (2 * math.pi * k / 10 for k in range(11))]), d * .62, c, 5, GLANZ, gew)


# Vorn steht der Latz etwas ab, damit Zöpfe und Bund jedes Pullovers darunter passen
WF = [(.84, .216, .168, .000), (.90, .231, .195, -.005), (.95, .242, .213, -.014), (1.00, .247, .222, -.020), (1.06, .252, .231, -.025), (1.12, .257, .240, -.029), (1.20, .262, .238, -.028), (1.26, .266, .231, -.021)]
def unter_wathose(F):
    """Hohe grüne Wathose aus Gummi, Latz und breite Hosenträger, Knie verstärkt."""
    huefte(F, misch(GUMMI, GUMMI2, .2), .004)
    P = huelle(WF)
    oben = lambda w: 1.035 + .195 * glatt(43, 21, abs((w + 90 + 180) % 360 - 180))
    def L(u, v): w = -90 + 360 * u; o = oben(w); return P(w, .85 + (o - .85) * v, .0)
    F.tuch(L, lambda u, v: misch(misch(GUMMI, GUMMI2, .10 + .35 * glatt(.2, 0, v)), GUMMI2, .75 if v > .95 else 0), 44, 9, .008, MATT, lambda u, v: RG(L(u, v).z))
    F.schlauch([L(i / 44, 1) for i in range(45)], .0085, GUMMI2, 5, gewichte=[RG(L(i / 44, 1).z) for i in range(45)])
    # Tau als Gürtel, vorn geknotet
    for dz in (0, .017): F.schlauch([P(-90 + 360 * i / 40, .945 + dz, .009) for i in range(41)], .010, [misch(TAU, TAU2, .65 * ((i + (dz > 0)) % 2)) for i in range(41)], 5, gewichte=HUE)
    kn = P(-90, .953, .020); F.kugel(kn, (.027, .017, .022), TAU, 10, 7, gewichte=HUE)
    for s, l in ((-1, .125), (1, .095)): F.schlauch([kn, kn + Vector((s * .024, -.006, -.020)), kn + Vector((s * .032, .000, -l)), kn + Vector((s * .032, .000, -l - .022))], [.009, .0095, .0095, .013], [TAU2, TAU, TAU, TAU2], 6, gewichte=HUE)
    # Brusttasche auf dem Latz
    F.tuch(lambda u, v: P(-90 + (u - .5) * 26, 1.075 + .090 * v, .006 + .008 * math.sin(math.pi * v)), lambda u, v: misch(GUMMI, GUMMI2, .7 if v > .8 or min(u, 1 - u) < .13 else -.10), 8, 6, .010, MATT, lambda u, v: RG(1.12))
    # Träger: vorn an Schnallen, über die Schulter neben dem Kragen, hinten gekreuzt
    for s in (-1, 1):
        q = bez([P(-90 + s * 17, 1.195, .008), P(-90 + s * 17, 1.235, .008), (s * .128, -.214, 1.315), (s * .156, -.138, 1.432), (s * .172, -.020, 1.496), (s * .160, .100, 1.462), (s * .118, .172, 1.360), (s * .030, .212, 1.200), P(90 + s * 8, 1.100, .006), P(90 + s * 12, 1.030, .004)], 26)
        F.schlauch(q, (.020, .0055), [misch(LEDER, LEDER2, .15 + .75 * (i in (0, 25))) for i in range(26)], 8, gewichte=[RG(p.z) for p in q], quer=(1, .15 * s, 0), eck=3.2)
        p = P(-90 + s * 17, 1.205, .014); F.kasten(p, (.052, .010, .036), MESSING, .006, GLANZ, RG(1.2), math.radians(s * 12)); F.kasten(p + Vector((s * .001, -.006, 0)), (.030, .006, .016), LEDER2, .002, MATT, RG(1.2), math.radians(s * 12))
    v0 = len(F.p)
    fal = lambda w, t: .035 * math.sin(w * 3 + t * 12) * glatt(.05, .3, t) + .045 * math.sin(t * 50 + math.cos(w) * 1.4) * (glatt(.62, .72, t) * glatt(.98, .85, t) + .5 * glatt(.3, .15, t))
    WB = [(.004, .92, .118, .140), (.002, .80, .127, .141), (-.004, .64, .119, .127), (-.006, .52, .111, .117), (-.004, .44, .110, .114), (.002, .39, .104, .108), (.004, .34, .096, .100)]
    bein(F, WB, lambda w, t: misch(GUMMI, GUMMI2, .10 + .55 * max(0, math.sin(w * 3 + t * 12 + 2.6)) ** 2), fal, 4, 20)
    # Knieflicken mit wulstigem Rand
    P, g = knieflicken(F, WB, -90, .515, .165, .135, GUMMI2, GUMMI2, .008)
    um = [(i / 6, 0) for i in range(6)] + [(1, i / 5) for i in range(5)] + [(1 - i / 6, 1) for i in range(6)] + [(0, 1 - i / 5) for i in range(6)]
    F.schlauch([P(u, v, .005) for u, v in um], .0080, misch(GUMMI, farbe("#8fc0ac"), .30), 6, gewichte=[g(u, v) for u, v in um])
    F.spiegeln(v0, len(F.p))


def unter_seemann(F):
    """Weite Seemannshose aus Segeltuch, vorn der breite Knopflatz, darunter blaue Strümpfe."""
    huefte(F, misch(SEGEL, SEGEL2, .15), .004); guertel(F, LEDER, LEDER2)
    F.kasten((0, -.222, .950), (.092, .022, .070), MESSING, .010, GLANZ, HUE); F.kasten((0, -.233, .950), (.074, .008, .052), LEDER2, .004, MATT, HUE)
    anker(F, lambda x, z: Vector((x, -.240, .950 + z)), .024, HUE, GOLD, 1.25)
    # Knopflatz
    lz = lambda u, v, h=0: Vector(((u - .5) * (.300 - .02 * v), -.150 - .038 * (1 - (2 * u - 1) ** 2) ** .8 - .020 * glatt(.9, .35, v) - h, .912 - .150 * v))
    F.tuch(lz, lambda u, v: misch(SEGEL, SEGEL2, .55 if min(u, 1 - u) < .08 or v < .08 or v > .92 else 0), 14, 8, .010, MATT, lambda u, v: {"huefte": 1 - .30 * v, "oberschenkel.L": .30 * v * u, "oberschenkel.R": .30 * v * (1 - u)})
    for u in (.14, .32, .68, .86): F.kugel(lz(u, .16, .008), (.013, .009, .013), NACHT, 10, 5, GLANZ, HUE)
    v0 = len(F.p)
    tief = lambda w, t: math.sin(w * 5 + .6 + .8 * math.sin(t * 3))
    WB = [(.004, .92, .118, .142), (.002, .80, .132, .154), (-.004, .66, .134, .156), (-.006, .55, .133, .157), (-.004, .47, .133, .157), (-.004, .443, .131, .155)]
    bein(F, WB, lambda w, t: misch(SEGEL, SEGEL2, 1.0 * max(0, -tief(w, t)) * glatt(.05, .5, t)), lambda w, t: .062 * tief(w, t) * glatt(.05, .5, t), 3, 40)
    # Saum und Stopfstelle
    bein(F, [(-.004, .470, .135, .159), (-.004, .462, .138, .162), (-.004, .444, .138, .162), (-.004, .438, .129, .153)], misch(SEGEL, SEGEL2, .45), lambda w, t: .062 * math.sin(w * 5 + .6 + .8 * math.sin(2.8)), 1, 40)
    bein(F, [(-.004, .50, .096, .100), (-.002, .43, .102, .106), (.002, .39, .102, .106), (.004, .34, .096, .100)], lambda w, t: misch(STRICK, STRICK2, .6 * (math.cos(w * 11) < 0)), None, 2, 22)
    F.spiegeln(v0, len(F.p))
    knieflicken(F, WB, -78, .590, .120, .105, BLAU, BLAU2, .010, CREME)


def unter_streifen(F):
    """Dicke Wollhose mit breiten Ringeln, Kordel am Bund und Lederflicken."""
    streif = [BLAU, CREME]; hoch = .052; oben = .966
    def ringel(ringe):
        """Teilt weiche Ringe (z, …) an den Streifengrenzen: jede Farbe beginnt genau auf der Grenze."""
        Q = sorted(weich(ringe, 8)); z0, z1 = Q[-1][0], Q[0][0]; aus = []; i = 0
        bei = lambda z: next(tuple(a + (b - a) * (z - p[0]) / (q[0] - p[0]) for a, b in zip(p, q)) for p, q in zip(Q, Q[1:]) if z <= q[0] + 1e-9)
        while oben - i * hoch > z1:
            a, b = min(z0, oben - i * hoch), max(z1, oben - (i + 1) * hoch)
            if a > b:
                for u in (0, .33, .67, 1): aus.append((bei(max(z1, min(z0, a + (b - a) * u))), i, .0035 * math.sin(math.pi * u)))
            i += 1
        return aus
    R = ringel([(.740, .07, .06), (.765, .150, .110), (.81, .206, .146), (.86, .217, .168), (.91, .216, .178), (.966, .204, .170)])
    F.ringe([OV(z, rx + d, ry + d) for (z, rx, ry), _, d in R], [streif[i % 2] for _, i, _ in R], gewichte=HUE)
    # Strickbund mit Kordel
    Rg = [[p for p in OV(z, rx, ry, -.012, 48)] for z, rx, ry in ((.920, .220, .188), (.925, .232, .201), (.950, .235, .206), (.972, .234, .205), (.977, .222, .194))]
    F.ringe(Rg, [misch(BLAU, BLAU2, .2 + .7 * (j % 2)) for _ in Rg for j in range(48)], gewichte=HUE)
    kn = Vector((0, -.226, .948)); F.kugel(kn, (.018, .013, .016), CREME, 10, 6, gewichte=HUE)
    for s, l in ((-1, .13), (1, .10)):
        F.schlauch(bez([kn, kn + Vector((s * .045, -.012, .022)), kn + Vector((s * .060, -.004, -.014)), kn + Vector((s * .006, -.004, -.004))], 9), .0065, CREME, 6, gewichte=HUE)
        F.schlauch([kn, kn + Vector((s * .018, -.010, -.030)), kn + Vector((s * .024, .004, -l)), kn + Vector((s * .024, .004, -l - .006)), kn + Vector((s * .024, .004, -l - .036))], [.0065, .0065, .0065, .012, .014], [CREME, CREME, CREME, BLAU2, ROST], 6, gewichte=HUE)
    v0 = len(F.p); n = 24
    WB = [(.004, .34, .096, .100), (.002, .385, .102, .106), (-.004, .43, .114, .119), (-.006, .52, .110, .117), (-.004, .64, .120, .130), (.002, .80, .127, .142), (.004, .92, .119, .141)]
    L = ringel([(z, y, b, t) for y, z, b, t in WB])
    R, Cc, G = [], [], []
    for (z, cy, b, t), i, d in L:
        r = []
        for j in range(n):
            w = 2 * math.pi * j / n; f = 1 + .025 * math.sin(w * 4 + z * 30) + .035 * math.sin(z * 75 + math.cos(w)) * glatt(.56, .48, z) * glatt(.39, .42, z)
            r.append((BX(z) + math.cos(w) * (b * f + d), cy + math.sin(w) * (t * f + d), z))
        R.append(r); Cc.append(streif[i % 2]); G.append(BGZ(z))
    F.ringe(R, Cc, gewichte=G)
    F.spiegeln(v0, len(F.p))
    knieflicken(F, WB, -86, .520, .130, .115, LEDER, misch(LEDER, LEDER2, .5), .010, CREME)


# ---------------------------------------------------------------- Schuhe, nur links gebaut
S, SU, U = {"fuss.L": 1}, {"fuss.L": .5, "unterschenkel.L": .5}, {"unterschenkel.L": 1}
FX = .156
def schaft(F, radien, col, falten=None, oben=.405, je=3, seg=22):
    rohr(F, [(FX, .014, .12), (.152, .014, .18), (.150, .010, .25), (.149, .006, .33), (.149, .004, oben)], radien, lambda w, t: misch(ruf(col, w, t), DUNKEL, .85 * (t > .97)), [SU, {"fuss.L": .15, "unterschenkel.L": .85}, U, U, U], falten, je, seg)


def spann(F, prof, y0, y1, dick, breit, farbe_, wo=None):
    """Riemen quer über den Spann, von der Sohle (y0) hinauf zum höchsten Punkt (y1), liegt genau auf dem Leder. Schnalle außen bei Winkel `wo`."""
    Q = sorted(tuple(q) for q in catmull(prof, 4))
    def P(a, d=.003):
        y = y1 + (y0 - y1) * abs(math.cos(a)) ** 1.5; i = min(max(sum(q[0] <= y for q in Q) - 1, 0), len(Q) - 2); k = (y - Q[i][0]) / (Q[i + 1][0] - Q[i][0]); b, h = (Q[i][j] + (Q[i + 1][j] - Q[i][j]) * k for j in (1, 2))
        c, s_ = ecke(a, 2.5); return Vector((FX + c * (b + d), y, .05 + s_ * (h + d - .05)))
    F.schlauch([P(math.radians(4 + 172 * i / 16)) for i in range(17)], (breit, dick), farbe_, 6, gewichte=S, quer=(0, 1, .4), eck=2.8)
    if wo:
        p, q = P(wo, dick + .003), P(wo + .02, dick + .003); t = (q - p).normalized(); v = (Vector((0, 1, .4)) - t * t.dot(Vector((0, 1, .4)))).normalized(); M = Matrix((t, v, t.cross(v))).transposed()
        F.kasten(p, (.040, breit * 2 + .014, .010), GOLD, .004, GLANZ, S, M); n = t.cross(v); n = n if n.x > 0 else -n; F.kasten(p + n * .004, (.022, breit * 1.2, .008), LEDER2, .002, MATT, S, M)


def schnalle(F, x, y, z, gew, gross=1.0):
    F.kasten((x, y, z), (.014, .046 * gross, .044 * gross), GOLD, .005, GLANZ, gew); F.kasten((x + .006, y, z), (.008, .026 * gross, .022 * gross), LEDER2, .002, MATT, gew); F.schlauch([(x + .012, y + .014 * gross, z), (x + .012, y - .020 * gross, z)], .0035, GOLD, 5, GLANZ, gew)


def schuh_schnallen(F):
    """Hohe Lederstiefel mit Stulpe und zwei großen Messingschnallen."""
    c1, c2, hell = farbe("#5a2d1b"), farbe("#2f170d"), farbe("#94552c")
    prof = [(.122, .034, .12), (.104, .066, .16), (.060, .082, .20), (.000, .086, .215), (-.060, .088, .176), (-.125, .094, .148), (-.185, .090, .126), (-.232, .064, .100), (-.254, .022, .076)]
    schuhleib(F, FX, prof, lambda y, s: misch(misch(c1, c2, .45 * (1 - s)), hell, .35 * glatt(-.15, -.22, y) * s), S, [(.0, .000, DUNKEL), (.006, .008, DUNKEL), (.034, .008, DUNKEL), (.036, .006, KORK), (.050, .006, KORK), (.054, -.002, c2)], seg=20)
    F.kasten((FX, .078, .018), (.140, .080, .036), DUNKEL, .010, MATT, S)
    schaft(F, [(.092, .086), (.096, .090), (.104, .100), (.120, .116), (.127, .123)], lambda w, t: misch(c1, c2, .15 + .5 * max(0, math.sin(t * 26 + math.cos(w) * 1.3)) * glatt(.6, .2, t)), lambda w, t: .035 * math.sin(t * 26 + math.cos(w) * 1.3) * glatt(.6, .2, t))
    # Stulpe
    F.ringe([[(.149 + math.cos(a) * rx, .005 + math.sin(a) * ry, z + .014 * math.sin(a) * (z < .36)) for a in (2 * math.pi * j / 24 for j in range(24))] for z, rx, ry in ((.330, .118, .122), (.326, .131, .135), (.340, .135, .139), (.400, .139, .143), (.412, .133, .137), (.408, .120, .124))], [c2, hell, misch(c1, hell, .5), misch(c1, hell, .5), hell, c2], gewichte=U)
    ringnaht(F, (.151, .012, .262), (0, 0, 1), (.109, .105), .006, c2, U, 22, hoch=.018); schnalle(F, .151 + .114, .000, .264, U)
    spann(F, prof, .005, -.100, .006, .017, c2, math.radians(38))


def schuh_taucher(F):
    """Schwere Taucherschuhe: dicke Bleisohle, Messingkappe, Riemen, darüber geschnürte Segeltuchgamaschen."""
    prof = [(.120, .036, .12), (.100, .068, .15), (.060, .082, .185), (.000, .086, .195), (-.060, .090, .165), (-.125, .097, .148), (-.185, .093, .130), (-.232, .067, .104), (-.254, .022, .080)]
    schuhleib(F, FX, prof, lambda y, s: misch(LEDER2, DUNKEL, .35 * (1 - s)), S, [(.0, .006, BLEI2), (.005, .014, BLEI2), (.046, .014, BLEI), (.052, .010, misch(BLEI, SILBER, .4)), (.054, .002, BLEI2), (.070, .002, LEDER2)], seg=18, boden=.055)
    F.kugel((FX, -.176, .082), (.101, .088, .066), [misch(GOLD, GOLD2, .15 + .5 * i / 9) for i in range(10)], 20, 9, GLANZ, S)
    for k in range(5): a = math.radians(-150 + 30 * k); F.kugel((FX + math.cos(a) * .112, -.120 + math.sin(a) * (.146 if k != 2 else .148), .026), .0085, SILBER, 7, 4, GLANZ, S)
    for s in (-1, 1): F.kugel((FX + s * .100, .040, .026), .0085, SILBER, 7, 4, GLANZ, S)
    F.kasten((FX, .118, .085), (.100, .020, .080), GOLD2, .008, GLANZ, S)
    schaft(F, [(.092, .088), (.098, .094), (.106, .103), (.119, .117), (.124, .121)], lambda w, t: misch(GAM, GAM2, .15 + .65 * max(0, math.sin(t * 34 + math.cos(w) * 1.6))), lambda w, t: .040 * math.sin(t * 34 + math.cos(w) * 1.6) * glatt(1, .85, t), oben=.402)
    ringnaht(F, (.149, .004, .398), (0, 0, 1), (.125, .122), .009, LEDER2, U, 22, hoch=.015)
    schnuerung(F, .150, [(-.098, .210), (-.105, .250), (-.115, .290), (-.122, .330), (-.127, .372)], .030, LEDER, U, .0055)
    ringnaht(F, (.152, .014, .188), (0, 0, 1), (.103, .098), .006, LEDER, SU, 22, hoch=.015); schnalle(F, .152 + .107, .004, .189, SU, .9)
    spann(F, prof, -.010, -.092, .006, .016, LEDER, math.radians(35))


def schuh_fell(F):
    """Weiche Lederstiefel, oben dicker Fellrand, kreuzweise mit Tau umwickelt."""
    c1, c2 = farbe("#a06a3c"), farbe("#633a1d")
    prof = [(.118, .034, .11), (.100, .066, .15), (.060, .084, .19), (.000, .090, .205), (-.060, .092, .175), (-.125, .097, .150), (-.180, .092, .130), (-.224, .066, .104), (-.246, .022, .078)]
    schuhleib(F, FX, prof, lambda y, s: misch(c1, c2, .5 * (1 - s) + .2 * glatt(-.1, -.2, y)), S, [(.0, -.002, c2), (.006, .006, c2), (.032, .008, c2), (.042, .003, FELL2), (.054, .003, FELL2), (.058, -.004, c2)], seg=16)
    fal = lambda w, t: .030 * math.sin(t * 24 + math.cos(w))
    rad = [(.098, .092), (.104, .098), (.110, .106), (.119, .116), (.122, .120)]
    schaft(F, rad, lambda w, t: misch(c1, c2, .12 + .4 * max(0, -math.sin(t * 24 + math.cos(w)))), fal, oben=.395, je=2, seg=18)
    # Tau: zwei gegenläufige Schrauben, oben und unten ein Ring
    def T_(a, z):
        t = min(max((z - .12) / .275, 0), 1) * 4; i = min(int(t), 3); u = t - i; ry, rx = (rad[i][k] * (1 - u) + rad[i + 1][k] * u for k in (0, 1))
        return Vector((.151 + math.cos(a) * (rx + .009), .010 + math.sin(a) * (ry + .009), z))
    for s in (-1, 1):
        Q = [T_(math.pi / 2 + s * 2 * math.pi * 1.5 * i / 30, .165 + .165 * i / 30) for i in range(31)]
        F.schlauch(Q, .0088, [misch(TAU, TAU2, .7 * (i % 2)) for i in range(31)], 5, gewichte=[SU if q.z < .18 else U for q in Q])
    for z in (.160, .335): F.schlauch([T_(2 * math.pi * i / 22, z) for i in range(23)], .0095, [misch(TAU, TAU2, .7 * (i % 2)) for i in range(23)], 5, gewichte=SU if z < .2 else U)
    kn = T_(-math.pi / 2, .335) + Vector((0, -.006, 0)); F.kugel(kn, (.018, .013, .015), TAU, 8, 5, gewichte=U)
    for s in (-1, 1): F.schlauch([kn, kn + Vector((s * .020, -.010, -.020)), kn + Vector((s * .024, .004, -.066))], [.007, .0075, .010], [TAU, TAU, TAU2], 5, gewichte=U)
    # Fell: dicker Wulst und drei Kränze aus Büscheln, die nach unten fallen
    rnd = random.Random(8); ringnaht(F, (.149, .004, .388), (0, 0, 1), (.124, .122), .013, misch(FELL, FELL2, .5), U, 18, hoch=.026)
    for k in range(3):
        for i in range(18):
            w = 2 * math.pi * (i + .5 * (k % 2)) / 18 + rnd.uniform(-.09, .09); a = Vector((math.cos(w), math.sin(w), 0)); o = Vector((.149 + a.x * .124, .004 + a.y * .127, .414 - k * .022)); l = rnd.uniform(.80, 1.3); q = Vector((-a.y, a.x, 0)) * rnd.uniform(-.014, .014)
            F.schlauch([o, o + a * .014 + Vector((0, 0, -.008)), o + a * .018 + q * .5 + Vector((0, 0, -.034 * l)), o + a * .009 + q + Vector((0, 0, -.060 * l))], [(.015, .008), (.021, .012), (.015, .009), (.002, .002)], [misch(FELL, FELL2, .75), misch(FELL, FELL2, .30), FELL, FELL], 4, gewichte=U, quer=(-a.y, a.x, 0))


# ---------------------------------------------------------------- Waffe: Griff und Kette bleiben, nur die Laterne wechselt
def waffe(kopf):
    def f(F):
        alt = O.laterne; O.laterne = kopf
        try: O.flegel(F)
        finally: O.laterne = alt
    f.__doc__ = kopf.__doc__
    return f


def achsen(hoch):
    ri = hoch.normalized(); q = ri.cross(Vector((0, 1, 0))).normalized(); return ri, q, ri.cross(q)


def stapel(F, m, ri, prof, farben, mat, W, seg=16):
    """Gedrehter Körper entlang der Achse: (Höhe, Radius)."""
    q = ri.cross(Vector((0, 1, 0))).normalized(); p = ri.cross(q)
    F.ringe([[m + ri * h + (q * math.cos(a) + p * math.sin(a)) * r for a in (2 * math.pi * k / seg for k in range(seg))] for h, r in prof], farben, mat, W)


def laterne_messing(F, m, hoch, W):
    """Sturmlaterne aus grün angelaufenem Messing mit drei Linsen und doppeltem Dach."""
    ri, q, p = achsen(hoch); rund = lambda a, r, h: m + ri * h + (q * math.cos(a) + p * math.sin(a)) * r
    stapel(F, m, ri, [(-.222, .040), (-.216, .092), (-.196, .118), (-.180, .122), (-.168, .108), (-.150, .108), (-.146, .090)], [PATINA2, PATINA, PATINA, GOLD, GOLD2, PATINA, PATINA2], GLANZ, W, 18)
    stapel(F, m, ri, [(-.148, .080), (-.110, .092), (-.030, .092), (.012, .078)], [farbe("#ffb84a"), farbe("#fff0b0", 1.3), farbe("#fff0b0", 1.3), farbe("#ffb84a")], LICHT, W, 18)
    for k in range(3):
        a = 2 * math.pi * k / 3 + math.pi / 6; n = q * math.cos(a) + p * math.sin(a); u = ri.cross(n); o = m - ri * .068
        ring = lambda r, t: [o + n * t + (u * math.cos(b) + ri * math.sin(b)) * r for b in (2 * math.pi * j / 16 for j in range(16))]
        F.ringe([ring(.052, .078), ring(.056, .100), ring(.056, .112), ring(.046, .118), ring(.043, .108)], [PATINA2, PATINA, GOLD, GOLD, GOLD2], GLANZ, W)
        F.ringe([ring(.044, .106), ring(.034, .118), ring(.018, .125), ring(.003, .127)], [farbe("#ffc25a"), farbe("#ffe08a", 1.2), farbe("#fff6d0", 1.4), farbe("#fff6d0", 1.4)], LICHT, W)
        a += math.pi / 3; F.schlauch([rund(a, .104, -.158), rund(a, .112, -.068), rund(a, .100, .026)], [.0125, .0105, .0125], [PATINA, GOLD, PATINA], 7, GLANZ, W)
    stapel(F, m, ri, [(.010, .090), (.014, .126), (.026, .130), (.050, .098), (.066, .074), (.070, .070), (.074, .092), (.082, .094), (.104, .054), (.118, .032), (.134, .030), (.142, .012)], [PATINA2, GOLD2, GOLD, PATINA, PATINA, PATINA2, GOLD, PATINA, PATINA, PATINA2, GOLD, GOLD], GLANZ, W, 18)
    for k in range(9): F.kugel(rund(2 * math.pi * k / 9, .121, -.188), .0075, GOLD, 6, 4, GLANZ, W)


def laterne_turm(F, m, hoch, W):
    """Kleiner Leuchtturm: rot-weiß geringelt auf einem Felsen, oben brennt das Licht."""
    ri, q, p = achsen(hoch); rund = lambda a, r, h: m + ri * h + (q * math.cos(a) + p * math.sin(a)) * r
    rot, weiss, fels, fels2 = farbe("#c8322e"), farbe("#f1e9d8"), farbe("#6d7480"), farbe("#3f4652")
    rnd = random.Random(4); seg = 14; R, Cc = [], []
    for h, r in ((-.220, .062), (-.212, .104), (-.186, .120), (-.164, .106), (-.150, .080)):
        R.append([rund(2 * math.pi * k / seg, r * rnd.uniform(.88, 1.08), h + rnd.uniform(-.005, .005)) for k in range(seg)]); Cc += [misch(fels, fels2, rnd.uniform(0, .8)) for _ in range(seg)]
    F.ringe(R, Cc, MATT, W)
    pr, fa = [], []
    for i in range(4):
        for u in (0, 1): h = -.160 + .0375 * (i + u); pr.append((h, .098 - .026 * (h + .160) / .150)); fa.append(rot if i % 2 == 0 else weiss)
    stapel(F, m, ri, pr, fa, MATT, W, 20)
    stapel(F, m, ri, [(-.014, .064), (-.008, .108), (.002, .110), (.004, .080)], [EISEN, EISEN, misch(EISEN, SILBER, .4), EISEN], GLANZ, W, 20)
    for k in range(10): a = 2 * math.pi * k / 10; F.schlauch([rund(a, .104, .000), rund(a, .104, .034)], .0042, SILBER, 4, GLANZ, W)
    F.schlauch([rund(2 * math.pi * k / 20, .104, .034) for k in range(21)], .0050, SILBER, 5, GLANZ, W)
    stapel(F, m, ri, [(.002, .066), (.016, .076), (.072, .076), (.084, .064)], [farbe("#ffc24a"), farbe("#fff0b0", 1.5), farbe("#fff0b0", 1.5), farbe("#ffc24a")], LICHT, W, 16)
    for k in range(6): a = 2 * math.pi * k / 6; F.schlauch([rund(a, .079, .000), rund(a, .079, .088)], .0052, EISEN, 5, GLANZ, W)
    stapel(F, m, ri, [(.078, .062), (.082, .100), (.090, .102), (.108, .070), (.124, .032), (.130, .014), (.136, .018), (.146, .010)], [EISEN, misch(rot, DUNKEL, .4), rot, rot, misch(rot, DUNKEL, .2), GOLD, GOLD, GOLD], GLANZ, W, 18)
    # Tür und Fenster, damit man auch schräg eines sieht
    for a, h, w_, l, c, mat in ((math.radians(100), -.132, .018, .024, DUNKEL, MATT), (math.radians(60), -.070, .011, .013, farbe("#ffd46a"), LICHT), (math.radians(-60), -.105, .011, .013, farbe("#ffd46a"), LICHT), (math.radians(180), -.050, .011, .013, farbe("#ffd46a"), LICHT), (math.radians(-100), -.045, .011, .013, farbe("#ffd46a"), LICHT)):
        n = q * math.cos(a) + p * math.sin(a); r = .098 - .026 * (h + .160) / .150; F.schlauch([rund(a, r - .006, h), rund(a, r + .004, h)], [(w_ + .005, l + .005)] * 2, weiss if l > .02 else DUNKEL, 10, MATT, W, quer=tuple(ri.cross(n)), eck=3); F.schlauch([rund(a, r, h), rund(a, r + .006, h)], [(w_, l)] * 2, c, 10, mat, W, quer=tuple(ri.cross(n)), eck=3)


def laterne_kugel(F, m, hoch, W):
    """Gläserne Fischerkugel im geknoteten Netz, innen glimmt ein Licht."""
    ri, q, p = achsen(hoch); o, r = m - ri * .058, .122
    pkt = lambda a, b, k=1.0: o + (ri * math.cos(b) + (q * math.cos(a) + p * math.sin(a)) * math.sin(b)) * r * k
    tief, glas, hell = farbe("#0f5f62"), farbe("#1f9c92"), farbe("#c8ffe6")
    F.ringe([[pkt(2 * math.pi * j / 26, math.pi * min(max(i / 16, .004), .996)) for j in range(26)] for i in range(17)], [misch(misch(tief, glas, glatt(0, .35, 1 - abs(i / 8 - 1))), hell, glatt(.45, 1, 1 - abs(i / 8 - 1))) for i in range(17)], LICHT, W)
    # Netz: zwei Scharen von Schnüren, die sich zu Rauten kreuzen, mit Knoten
    n, dreh = 7, 2 * math.pi / 7 * 2
    for s in (-1, 1):
        for k in range(n): F.schlauch([pkt(2 * math.pi * k / n + s * dreh * (i / 14 - .5), .30 + (math.pi - .52) * i / 14, 1.035) for i in range(15)], .0072, misch(TAU, TAU2, .10 if s > 0 else .35), 5, MATT, W)
    for i, b in enumerate((.25, .5, .75)):
        for k in range(n): F.kugel(pkt(2 * math.pi * (k + (.5 if i != 1 else 0)) / n, .30 + (math.pi - .52) * b, 1.05), .0125, TAU2, 7, 5, MATT, W)
    F.schlauch([pkt(2 * math.pi * k / 18, .30, 1.05) for k in range(19)], .0105, [misch(TAU, TAU2, .7 * (k % 2)) for k in range(19)], 6, MATT, W)
    # Oben zusammengeschnürt am Messingring, unten eine Quaste
    stapel(F, m, ri, [(.050, .052), (.058, .062), (.074, .060), (.082, .040), (.104, .030), (.122, .026), (.140, .014)], [GOLD2, GOLD, GOLD, GOLD2, TAU2, GOLD, GOLD], GLANZ, W, 14)
    for h in (.090, .100, .110): stapel(F, m, ri, [(h - .004, .026), (h - .002, .035), (h + .002, .035), (h + .004, .026)], TAU, MATT, W, 12)
    u = o - ri * r; F.kugel(u - ri * .008, .022, TAU2, 10, 6, MATT, W)
    for k in range(7): a = 2 * math.pi * k / 7; d = q * math.cos(a) + p * math.sin(a); F.schlauch([u - ri * .012 + d * .008, u - ri * .032 + d * .016, u - ri * .058 + d * .018], [.0065, .0070, .0035], [TAU2, TAU, TAU], 5, MATT, W)


# ---------------------------------------------------------------- Kopfschmuck, sitzt über Schädel und Haaransatz
HM = Vector((0, -.035, 1.80))
def kopfring(prof, kipp, n=40, form=None):
    """Punkt am Hut: P(Winkel, Radius, Höhe über 1.80)."""
    def P(w, r, h, d=0.0): return HM + kipp @ Vector((math.cos(w) * (r + d), math.sin(w) * (r + d) * 1.03, h))
    return P


def kopf_kapitaen(F):
    """Weiße Kapitänsmütze: schwarzes Band, Lackschirm, goldene Kordel und großer Messinganker."""
    kipp = Matrix.Rotation(math.radians(-5), 3, "X") @ Matrix.Rotation(math.radians(3), 3, "Y"); P = kopfring(None, kipp); n = 44
    band, band2, weiss, grau = farbe("#1b2036"), farbe("#0e1120"), farbe("#f4eee0"), farbe("#b9b4aa")
    ring = lambda r, h, f=0.0: [P(2 * math.pi * j / n, r * (1 + f * math.sin(2 * math.pi * j / n * 9)), h + .022 * glatt(.2, -1, math.sin(2 * math.pi * j / n)) * glatt(.05, .12, h)) for j in range(n)]
    F.ringe([ring(.190, -.012), ring(.226, -.014), ring(.231, -.008), ring(.233, .058), ring(.226, .062)], [band2, band2, band, band, band2], gewichte=K)
    F.ringe([ring(.224, .054), ring(.236, .060), ring(.262, .086, .004), ring(.286, .112, .006), ring(.293, .128, .004), ring(.286, .143), ring(.262, .153), ring(.20, .160, .004), ring(.12, .164), ring(.004, .166)],
            [grau, misch(weiss, grau, .6), misch(weiss, grau, .25), weiss, weiss, weiss, weiss, misch(weiss, grau, .15), weiss, weiss], gewichte=K)
    F.schlauch(ring(.292, .127) + ring(.292, .127)[:1], .0062, band, 6, gewichte=K)
    # Schirm aus Lack mit Goldlitze
    def S_(u, v): w = math.radians(-90 + (u - .5) * 132); c = math.cos((u - .5) * 2.75); return P(w, .222 + .098 * v * max(0, c) ** .8, -.004 - .036 * v ** 1.3 * c - .006 * (2 * u - 1) ** 2)
    F.tuch(S_, lambda u, v: misch(band2, farbe("#59637f"), .5 * math.exp(-((v - .45) / .22) ** 2) * math.exp(-((u - .36) / .16) ** 2)), 24, 8, .012, GLANZ, lambda u, v: K)
    F.schlauch([S_(i / 30, .97) + Vector((0, 0, .006)) for i in range(31)], .0062, GOLD, 6, GLANZ, K)
    # Gedrehte Kordel
    for s in (0, math.pi): F.schlauch([P(math.radians(-90 + 140 * (i / 48 - .5)), .239 + .0055 * math.cos(i * .85 + s), .014 + .0075 * math.sin(i * .85 + s)) for i in range(49)], .0062, GOLD if s else GOLD2, 5, GLANZ, K)
    for s in (-1, 1): F.kugel(P(math.radians(-90 + s * 71), .238, .014), (.017, .017, .017), GOLD, 10, 6, GLANZ, K)
    # Anker vor Band und Krempe
    rk = [(-1, .235), (.060, .238), (.0975, .263), (.1325, .287), (1, .293)]
    def vorn(x, z):
        h = .078 + z; r = next(a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]) for a, b in zip(rk, rk[1:]) if h <= b[0]); return P(-math.pi / 2 + x / .25, r, h, .007)
    anker(F, vorn, .055, K, GOLD, 1.25)


def kopf_wolle(F):
    """Grobe rote Wollmütze, breit umgeschlagen, oben etwas schlaff."""
    c1, c2 = farbe("#b33a2c"), farbe("#641b1a"); P = kopfring(None, Matrix.Rotation(math.radians(-6), 3, "X") @ Matrix.Rotation(math.radians(-4), 3, "Y")); n, rip = 88, 22
    def ring(r, h, tief, dy=0.0, dx=0.0): return [P(2 * math.pi * j / n, r + tief * math.cos(2 * math.pi * j / n * rip), h) + Vector((dx, dy, 0)) for j in range(n)]
    dunkel = lambda j, k=.62: k * (.5 - .5 * math.cos(2 * math.pi * j / n * rip))
    prof = catmull([(.226, .040, 0, 0), (.232, .080, 0, 0), (.226, .125, .003, 0), (.200, .165, .010, .003), (.150, .197, .022, .006), (.085, .214, .034, .010), (.030, .218, .040, .012), (.004, .217, .040, .012)], 3)
    R, Cc = [], []
    for i, (r, h, dy, dx) in enumerate(prof):
        t = i / (len(prof) - 1); m = .0042 * glatt(.01, .12, r); R.append(ring(max(r, .004), h, m, dy, dx)); Cc += [misch(c1, c2, dunkel(j) * (1 - .4 * t) + .06 * (i % 2)) for j in range(n)]
    F.ringe(R, Cc, gewichte=K)
    um = [(.205, -.014), (.236, -.020), (.246, -.008), (.249, .014), (.249, .036), (.246, .056), (.237, .066), (.222, .062)]
    F.ringe([ring(r, h, .0050 if 0 < i < 7 else 0) for i, (r, h) in enumerate(um)], [misch(misch(c1, farbe("#d8604a"), .30), c2, dunkel(j, .75) + (.4 if i in (0, 7) else .10 * (i % 2))) for i in range(len(um)) for j in range(n)], gewichte=K)
    # Lederflicken mit Anker am Umschlag, leicht seitlich
    w0 = math.radians(-90 + 34); L = lambda x, z, d=.262: P(w0 + x / .25, d, .023 + z)
    F.tuch(lambda u, v: L((u - .5) * .074, (v - .5) * .062, .259), lambda u, v: misch(LEDER, LEDER2, .7 if min(u, 1 - u, v, 1 - v) < .15 else 0), 7, 6, .012, MATT, lambda u, v: K)
    anker(F, lambda x, z: L(x, z, .268), .024, K, GOLD, 1.3)


def kopf_suedwester(F):
    """Gelber Südwester: vorn hochgeschlagen, hinten lang über den Nacken gezogen, Nähte abgesetzt."""
    P = kopfring(None, Matrix.Rotation(math.radians(-3), 3, "X")); n = 48
    def krempe(v, d=0.0):
        r = []
        for j in range(n):
            w = 2 * math.pi * j / n; s = math.sin(w); vo, hi = glatt(.15, 1, -s), glatt(.0, 1, s)
            weit = .052 + .008 * vo + .125 * hi; h = -.050 * v ** 1.2 * (1 - vo) * (1 - hi) + (.010 * v + .075 * v ** 2.2) * vo - .185 * v ** 1.15 * hi
            breit = 1 - .20 * hi * v * abs(math.cos(w)) - .10 * vo * v ** 3
            r.append(P(w, (.226 + weit * v) * breit - 1.1 * d * vo * v, -.002 + h + d * (1 - .5 * vo * v)))
        return r
    V = (0, .25, .5, .75, 1); unter, ober = [krempe(v) for v in V], [krempe(v, .011) for v in reversed(V)]
    F.ringe([[P(2 * math.pi * j / n, .182, -.002) for j in range(n)]] + unter + ober, [GELB2] + [misch(GELB2, MANTEL2, .35)] * 5 + [misch(GELB, GELB2, .55)] + [misch(GELB, GELB2, .10)] * 3 + [misch(GELB, GELB2, .5)], gewichte=K)
    F.schlauch(krempe(1, .005) + krempe(1, .005)[:1], .0085, GELB2, 6, gewichte=K)
    # Kappe aus sechs gewölbten Bahnen
    prof = catmull([(.228, .004), (.230, .040), (.222, .085), (.196, .128), (.146, .162), (.080, .180), (.004, .185)], 3)
    bauch = lambda w: abs(math.sin(3 * w + math.pi / 2)) ** .6
    F.ringe([[P(2 * math.pi * j / n, max(r * (1 - .045 * (1 - bauch(2 * math.pi * j / n)) * glatt(0, .06, h)), .003), h + .006 * bauch(2 * math.pi * j / n) * glatt(.10, .16, h)) for j in range(n)] for r, h in prof],
            [misch(misch(GELB, farbe("#ffe07a"), .35 * glatt(.10, .18, h)), GELB2, .55 * (1 - bauch(2 * math.pi * j / n)) + .25 * glatt(.03, 0, h)) for r, h in prof for j in range(n)], gewichte=K)
    for k in range(6): w = math.pi / 6 + k * math.pi / 3; F.schlauch([P(w, r * .955 + .004, h + .002) for r, h in prof[2:-1]], .0052, GELB2, 5, gewichte=K)
    F.kugel(P(0, 0, .190), (.020, .020, .010), GELB2, 10, 5, gewichte=K)
    # Band mit Schnalle an der Seite
    F.ringe([[P(2 * math.pi * j / n, r, h) for j in range(n)] for r, h in ((.222, .006), (.236, .008), (.236, .034), (.222, .036))], [LEDER2, LEDER, LEDER, LEDER2], gewichte=K, deckel=(False, False))
    w = math.radians(-90 - 48); p, d = P(w, .240, .021), P(w, 1.24, .021) - P(w, .24, .021); F.kasten(p, (.046, .014, .042), GOLD, .006, GLANZ, K, math.atan2(d.y, d.x) + math.pi / 2); F.kasten(p + d.normalized() * .006, (.026, .010, .020), LEDER2, .002, MATT, K, math.atan2(d.y, d.x) + math.pi / 2)


BAU = {
    "Kopfschmuck": {"B": kopf_kapitaen, "C": kopf_wolle, "D": kopf_suedwester},
    "Oberteil": {"B": ober_kapitaen, "C": ober_seemann, "D": ober_fischer},
    "Unterteil": {"B": unter_wathose, "C": unter_seemann, "D": unter_streifen},
    "Schuhe": {"B": schuh_schnallen, "C": schuh_taucher, "D": schuh_fell},
    "Waffe": {"B": waffe(laterne_messing), "C": waffe(laterne_turm), "D": waffe(laterne_kugel)},
}
GRUND = {"Gesicht": "B", "Bart": "D", "Haare": "D", "Kopfschmuck": "A", "Oberteil": "A", "Unterteil": "A", "Schuhe": "A", "Waffe": "A"}


def baue():
    """Die ganze Figur mit allen Köpfen und Teilen übereinander, dazu je Teil und Buchstabe die Punktbereiche."""
    import onno_skins           # erst hier, weil es selbst aus dieser Datei schöpft
    F = O.bauen(); ort = {}; E.GESICHT_GROB = True
    for t, st in trenne(F).items(): ort[t, "A" if t != "Koerper" else ""] = st
    for t, n in (("Gesicht", "gesicht"), ("Bart", "bart"), ("Haare", "haare")): ort[t, "0"] = F.marken[n]
    for b in E.GESICHTER:
        for t, st in zip(("Gesicht", "Bart", "Haare"), O.kopfteile(F, (b, b, b))): ort[t, b] = st
    for t, l in BAU.items():
        for b, f in l.items():
            a = len(F.p); f(F)
            if t == "Schuhe": F.spiegeln(a, len(F.p))
            ort[t, b] = [(a, len(F.p))]
    for (t, b), f in onno_skins.NEU.items():
        a = len(F.p); f(F)
        if t == "Schuhe": F.spiegeln(a, len(F.p))
        ort[t, b] = [(a, len(F.p))]
        print(f"{t}_{b}:", sum(len(q) - 2 for q in F.f if q[0] >= a), "Dreiecke")
    return F, ort


def fuer_bilder(F, ort):
    """Ohne Nebelhorn (es erscheint nur beim Spezial) und mit eigenem Ordner, weil andere Figuren dieselben Zwischennamen benutzen."""
    import gemeinsam
    gemeinsam.BILDER = os.path.join(BILDER, "onno_teile"); st = []
    for a, b in ort["Koerper", ""]:
        i = [k for k in range(a, b) if "horn" not in F.w[k]]
        if i: st.append((i[0], i[-1] + 1))
    ort["Koerper", ""] = st


if __name__ == "__main__":
    F, ort = baue()
    if "export" not in sys.argv: fuer_bilder(F, ort)
    if "bilder" in sys.argv: teile_bilder("onno", F, ort, GRUND, BAU, [a for a in sys.argv if a in ("A", "B", "C", "D")] or ["A", "B", "C", "D"], (0, .02, 1.02), 84)
    if "mix" in sys.argv:       # bunt gemischt, zeigt Durchstoßendes: Buchstaben für Kopf, Ober, Unter, Schuhe, Waffe, Gesicht/Bart/Haare
        for m in [a for a in sys.argv if len(a) == 6 and set(a) <= set("0ABCD")] or ["DABDAB", "CCBBAA", "BDBCAB", "ABCDA0"]:
            teile_bilder("onno_mix", F, ort, {**dict(zip(GRUND, m[5] * 3)), **dict(zip(BAU, m))}, {}, [m], (0, .02, 1.02), 84)
    if "export" in sys.argv:
        import onno_bewegung as W
        W.B.ALLE = [q for q in W.B.ALLE if q[0] in ("stehen", "rennen", "sieg")]
        T.GELENKE = GELENKE
        teile_export("koepfe-onno", F, ort, GRUND, T, GELENKE, W.alle, .28)
