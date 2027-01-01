"""Adnaya in Teilen zum Mischen: Kopfschmuck, Oberteil, Unterteil, Schuhe und Spielzeug, A ist immer der Stand im Spiel.

Aufruf mit dem Python von Blender: python blender/adnaya_teile.py export | bilder [A B C D] | misch ABCDA … | pose rennen ABCDA …
`misch` und `pose` nehmen Buchstaben in der Reihenfolge Kopfschmuck, Oberteil, Unterteil, Schuhe, Waffe, dahinter auf Wunsch die Frisur.
Kopfschmuck_A und Waffe_A gibt es nicht: Im Spiel trägt sie nichts auf dem Kopf und nichts in der Hand.

Maße, damit alles zu allem passt:
- Oberteile liegen höchstens .012 (Seite) und .018 (vorn) über der Grundform, ihr Saum endet zwischen z = .245 und .285. Die Latzhose liegt darüber.
- Schuhe sind über z = .078 höchstens .052 breit, sonst stoßen sie durch die Hosenbeine. Hosenbeine enden nicht höher als z = .100.
- Alles am Rumpf bekommt dieselben Gewichte wie das Hemd (`rumpfgewicht`), so schwingen die Säume gemeinsam.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adnaya as A
import adnaya_koepfe as E
import koepfe, tilda as T
import kleidteile
from kleidteile import *
from adnaya import HAUT, MOND, DUNKEL, GELENKE, KOPF, MASS, rumpfmass, rumpfgewicht, bez

WEISS, CREME, CREME2 = farbe("#fffaf0"), farbe("#fbeeda"), farbe("#cfb79c")
NACHT, NACHT2, FLIEDER = farbe("#2f55a4"), farbe("#1a2f66"), farbe("#b7a4f2")
MINZE, MINZE2 = farbe("#79c9a6"), farbe("#3b8a74")
GELB, GELB2 = farbe("#f7bd22"), farbe("#bd7a12")
PFLAUME, PFLAUME2 = farbe("#6a46a4"), farbe("#3c2468")
BEERE, BEERE2, BEERE3 = farbe("#cf4a72"), farbe("#8a2850"), farbe("#f3a3b4")
HIMMEL, HIMMEL2 = farbe("#a9c4f4"), farbe("#6d88c8")
ROSA, SILBER, SILBER2 = farbe("#f49bb0"), farbe("#a9b5ca"), farbe("#56658a")
HOLZ, HOLZ2 = farbe("#c98a4b"), farbe("#80502a")
PAPPE, PAPPE2, PAPPE3 = farbe("#cb9a5e"), farbe("#94683a"), farbe("#ecc994")
GOLD2, TUERKIS, ORANGE, ROT = farbe("#d99a24"), farbe("#3fbfc0"), farbe("#f08a3c"), farbe("#d8405c")
a0, b0, c0 = (Vector(GELENKE[n][0]) for n in ("oberarm.L", "unterarm.L", "hand.L"))
R1, R2 = b0 - a0, c0 - b0
O, U, K, HUE, BR = {"oberarm.L": 1}, {"unterarm.L": 1}, {"kopf": 1}, {"huefte": 1}, {"brust": 1}
OU = {"oberarm.L": .5, "unterarm.L": .5}
LEER = lambda z: BR       # Platzhalter, `am_rumpf` rechnet die Gewichte danach je Punkt aus


_merk = {}
def auf(ringe, w, z, hoch=0.0, eck=2.3):
    """Wie in kleidteile.py, aber stufenlos in der Höhe: Ihre Stücke sind so klein, dass man sonst Treppen sieht."""
    s = tuple(tuple(r) for r in ringe)
    if s not in _merk: _merk[s] = sorted(weich(ringe, 6))
    Q = _merk[s]; z1 = min(max(z, Q[0][0]), Q[-1][0]); i = next((k for k in range(1, len(Q)) if Q[k][0] >= z1), len(Q) - 1)
    t = (z1 - Q[i - 1][0]) / max(1e-6, Q[i][0] - Q[i - 1][0]); _, rx, ry, cy = (p + (q - p) * t for p, q in zip(Q[i - 1][:4], Q[i][:4]))
    a = math.radians(w); x, y = ecke(a, eck); n = Vector((x / rx, y / ry, 0)).normalized()
    return Vector((x * rx, cy + y * ry, z)) + n * hoch, n
kleidteile.auf = auf


STUFEN = [(.490, {"brust": 1}), (.445, {"brust": .5, "bauch": .5}), (.395, {"bauch": .6, "huefte": .4}), (.372, {"huefte": 1})]
def weichgewicht(p):
    """Wie `rumpfgewicht`, aber ohne Stufen: Das Hemd hat dort nur einzelne Ringe, feine Stücke würden beim Bücken verspringen."""
    z = p[2]
    if z >= .490: return {"brust": 1}
    if z <= .372: return rumpfgewicht(p)
    for (z0, g), (z1, h) in zip(STUFEN, STUFEN[1:]):
        if z >= z1: t = (z0 - z) / (z0 - z1); return {k: x for k in {**g, **h} if (x := g.get(k, 0) * (1 - t) + h.get(k, 0) * t) > .01}


def am_rumpf(F, v0):
    """Gewichte aller Punkte ab `v0` wie beim Hemd."""
    F.w[v0:] = [weichgewicht(p) for p in F.p[v0:]]


def schnitt(d, saum_, weit=0.0, vorn=None):
    """Rumpfform `d` über der Grundform, Saum bei z = saum_ mit `weit` Zugabe."""
    e = d if vorn is None else vorn; q = rumpfmass(saum_)
    return [(saum_, q[0] + d + weit, q[1] + e + weit, q[2])] + [(z, rx + d + weit * glatt(.40, saum_, z), ry + e + weit * glatt(.40, saum_, z), cy) for z, rx, ry, cy in MASS if z > saum_ + .014]


def flach(form, rad=.118):
    """Zeichenfläche vorn auf dem Bauch: P(x, z, Höhe)."""
    return lambda x, z, ab=0.0: auf(form, -90 + math.degrees(x / rad), z, ab)[0]


def sichel(F, P, mx, mz, r, neig, col, gew, dick=.0085, tief=-.004, versatz=.42, innen=.76, n=22, mat=GLANZ):
    """Halbmond auf einer Fläche P(x, z, Höhe)."""
    bg = [math.radians(38 + 284 * i / n) for i in range(n + 1)]; aus = [(math.cos(a) * r, math.sin(a) * r) for a in bg]; ein = []
    for x, z in aus:
        d = Vector((x - r * versatz, z, 0)); l = d.length; ein.append((r * versatz + d.x / l * r * innen, d.y / l * r * innen))
    ein[0], ein[-1] = aus[0], aus[-1]; c, s = math.cos(neig), math.sin(neig); q = lambda p, ab: P(mx + p[0] * c - p[1] * s, mz + p[0] * s + p[1] * c, ab); m = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    F.ringe([[q(a, tief), q(a, dick * .55), q(m(a, b, .3), dick), q(m(a, b, .7), dick), q(b, dick * .55), q(b, tief)] for a, b in zip(aus, ein)], [misch(col, WEISS, .30 if k in (2, 3) else 0) for _ in aus for k in range(6)], mat, gew)


def stern(F, P, mx, mz, r, neig, col, gew, dick=.006, zacken=5, mat=MATT):
    """Weicher Stern auf einer Fläche P(x, z, Höhe)."""
    ring = lambda f, ab: [P(mx + math.cos(t) * r * f * k, mz + math.sin(t) * r * f * k, ab) for t, k in ((neig + math.pi * i / zacken, 1 if i % 2 == 0 else .54) for i in range(2 * zacken))]
    F.ringe([ring(1, -.004), ring(1, dick * .5), ring(.72, dick), ring(.1, dick * 1.25)], [col, col, misch(col, WEISS, .25), misch(col, WEISS, .35)], mat, gew)


def aermel(F, radien, farbe_, bis=.80, falten=None, je=4, seg=20, mat=MATT):
    """Langer Ärmel. `radien`: Ansatz, Schulter, Oberarm, vor dem Ellbogen, Ellbogen, Unterarm, Ende."""
    P = [a0 + Vector((-.050, 0, .010)), a0 + Vector((-.020, 0, .009)), a0 + R1 * .22, a0 + R1 * .70, b0, b0 + R2 * bis * .5, b0 + R2 * bis]
    rohr(F, P, radien, farbe_, [{"brust": .8, "oberarm.L": .2}, {"brust": .45, "oberarm.L": .55}, O, O, OU, U, U], falten, je, seg, mat=mat)


def buendchen(F, t, r, dick, hoch, col, n=20):
    """Bündchen am Unterarm bei Anteil `t`. `col` darf eine Liste je Rippe sein."""
    ringnaht(F, b0 + R2 * t, R2, r, dick, col, U, n, hoch=hoch)


def kapuze(F, col, col2):
    """Kapuze, die unter den Locken im Nacken liegt."""
    def P(u, v):
        w = math.radians(-8 + 196 * u); s = math.sin(math.pi * v); r = .074 + .040 * s
        return Vector((math.cos(w) * r * 1.06, .004 + math.sin(w) * r * (1 + .34 * s * glatt(-.2, .8, math.sin(w))), .553 - .070 * v + .022 * math.sin(math.pi * u) * (1 - v) - .014 * s * math.sin(math.pi * u)))
    F.tuch(P, lambda u, v: misch(col, col2, .85 * (1 - v) ** 2 + .18 * abs(math.sin(u * 9))), 20, 8, .009, MATT, lambda u, v: BR)
    F.schlauch([P(i / 26, 0) for i in range(27)], .0075, col2, 8, gewichte=BR)
    return P


# ---------------------------------------------------------------- Oberteile
def ober_hoodie(F):
    """Nachtblauer Kapuzenpulli mit großem Halbmond und Bauchtasche."""
    v0 = len(F.p); f = schnitt(.006, .272, -.004)
    falte = lambda w, z: .016 * math.sin(w * 4 + 1 + z * 30) * glatt(.40, .30, z) * glatt(.268, .29, z)
    rumpf(F, f, lambda w, z, t: misch(misch(NACHT, FLIEDER, .10 * glatt(.36, .5, z)), NACHT2, .30 * max(0, -math.sin(w * 4 + 1 + z * 30)) * glatt(.40, .30, z)), LEER, falte, je=3, seg=32)
    saum(F, f, .279, .0052, [misch(NACHT, NACHT2, .25 + .55 * (i % 2)) for i in range(49)], LEER, n=48, hoehe=.013, hoch=-.001)
    P = flach(f); am = len(F.p)
    # Bauchtasche mit schrägen Eingriffen
    def Q(u, v): b = .066 - .026 * glatt(.35, 1, v); return P((u - .5) * 2 * b, .296 + .058 * v, .0035 + .003 * math.sin(math.pi * u))
    F.tuch(Q, lambda u, v: misch(NACHT, NACHT2, .62 if min(u, 1 - u) < .09 or v > .9 else .22), 14, 7, .006, MATT)
    for s in (0, 1): F.schlauch([Q(s, i / 8) for i in range(9)], .0030, FLIEDER, 6)
    F.schlauch([Q(i / 12, 1) for i in range(13)], .0026, FLIEDER, 6)
    sichel(F, P, -.004, .424, .061, math.radians(-20), MOND, BR)
    stern(F, P, .034, .432, .0150, .3, WEISS, BR, mat=GLANZ)
    kapuze(F, NACHT, FLIEDER)
    for s in (-1, 1):       # Kordeln
        q = [Vector((s * .032, -.066, .543)), P(s * .034, .515, .006), P(s * .033, .490, .006), P(s * .035, .474 - .006 * s, .007)]
        F.wurst(q, .0036, WEISS, 7, 3); F.kugel(q[-1], (.0058, .0058, .0075), GELB, 8, 6, GLANZ)
    am_rumpf(F, v0); v0 = len(F.p)
    aermel(F, [.036, .053, .057, .051, .049, .048, .040], lambda w, t: misch(misch(NACHT, FLIEDER, .08), NACHT2, .10 + .40 * max(0, math.sin(t * 44 + math.cos(w) * 1.5)) * glatt(.5, .7, t)), .78, lambda w, t: .045 * math.sin(t * 44 + math.cos(w) * 1.5) * glatt(.5, .7, t) * glatt(1, .9, t))
    buendchen(F, .80, .0365, .0055, .011, [misch(NACHT, NACHT2, .25 + .55 * (i % 2)) for i in range(25)], 24)
    F.spiegeln(v0, len(F.p))


def ober_strick(F):
    """Mintgrüne Strickjacke mit großen Holzknöpfen über hellem Hemdchen."""
    v0 = len(F.p); rumpf(F, schnitt(-.004, .30), CREME, LEER, je=1, seg=24)
    f = [(*r, o) for r, o in zip(schnitt(.006, .264, -.003), (5, 4, 4, 4, 5, 13, 29, 46))]
    rippe = lambda w: math.cos(w * 14)
    n = 57
    offen(F, f, lambda w, z, t: misch(MINZE, MINZE2, .06 + .60 * max(0, -rippe(w))), MINZE2, LEER, lambda w, z: .012 * rippe(w), dick=.010, je=2, n=n)
    saum(F, f, .272, .0052, [misch(CREME, CREME2, .08 + .55 * (i % 2)) for i in range(43)], LEER, n=42, hoehe=.0105, hoch=0)
    # Blende rund um den Ausschnitt
    hoehen = (.268, .30, .345, .395, .430, .462, .490, .516, .538); winkel = (.6, .6, .6, .6, 2, 8.5, 17, 31, 47)
    bahn = lambda s, h: [auf(f, -90 + s * (g + 3.2), z, h)[0] for z, g in zip(hoehen, winkel)]
    nacken = [Vector((math.cos(math.radians(g)) * .074, .002 + math.sin(math.radians(g)) * .068, .549 + .008 * math.sin(math.radians(g)))) for g in (0, 45, 90, 135, 180)]
    B = catmull([tuple(p) for p in bahn(1, .0035) + nacken + bahn(-1, .0035)[::-1]], 2)
    band(F, [Vector(p) for p in B], .0092, .0048, [misch(CREME, CREME2, .05 + .32 * (i % 2)) for i in range(len(B))])
    for z in (.298, .343, .388, .433):
        knopf(F, f, -90, z, .0120, HOLZ, LEER, hoch=.0055)
        p, no = auf(f, -90, z, .0120)
        for x in (-.0036, .0036): F.kugel(p + Vector((x, 0, 0)), (.0019, .0019, .0019), HOLZ2, 6, 4)
    # Taschen mit Herz
    P = flach(f)
    for s in (-1, 1):
        def Q(u, v, s=s): return P(s * .066 + (u - .5) * .054, .292 + .046 * v, .004 + .002 * math.sin(math.pi * u))
        F.tuch(Q, lambda u, v: misch(CREME, CREME2, .1 + .35 * (int(u * 10) % 2)) if v > .8 else misch(MINZE, MINZE2, .28), 10, 8, .006)
    herz = [(math.sin(t) ** 3 * .0125, (.8125 * math.cos(t) - .3125 * math.cos(2 * t) - .125 * math.cos(3 * t) - .0625 * math.cos(4 * t)) * .0125) for t in (2 * math.pi * i / 18 for i in range(18))]
    F.ringe([[P(.066 + x * k, .311 + z * k, h) for x, z in herz] for k, h in ((1, .003), (1, .0085), (.6, .0105), (.08, .0112))], BEERE)
    am_rumpf(F, v0); v0 = len(F.p)
    aermel(F, [.036, .052, .055, .050, .048, .047, .042], lambda w, t: misch(MINZE, MINZE2, .06 + .60 * max(0, -math.cos(w * 7))), .72, lambda w, t: .022 * math.cos(w * 7) + .035 * math.sin(t * 40) * glatt(.5, .7, t), 2, 28)
    buendchen(F, .74, .0395, .0062, .015, [misch(CREME, CREME2, .08 + .55 * (i % 2)) for i in range(23)], 22)
    F.spiegeln(v0, len(F.p))


def band(F, B, breit, dick, farben, gew=None, mitte=Vector((0, 0, .45))):
    """Flaches Band, das überall am Körper anliegt: Die flache Seite zeigt vom Körper weg."""
    R = []
    for i, p in enumerate(B):
        t = (B[min(i + 1, len(B) - 1)] - B[max(i - 1, 0)]).normalized(); n = Vector((p.x, p.y, max(0, p.z - .52) * 1.5)).normalized(); n = (n - t * n.dot(t)).normalized(); q = t.cross(n)
        R.append([p + q * x * breit + n * y * dick for x, y in (ecke(2 * math.pi * k / 10, 3) for k in range(10))])
    F.ringe(R, farben, MATT, gew)


def ober_regen(F):
    """Gelbe Regenjacke mit Kapuze, blauen Druckknöpfen und umgeschlagenen Ärmeln."""
    v0 = len(F.p); f = schnitt(.005, .248, .006, .007)
    falte = lambda w, z: .020 * math.sin(w * 5 + z * 22) * glatt(.42, .27, z)
    rumpf(F, f, lambda w, z, t: misch(misch(GELB, WEISS, .10 * glatt(.38, .5, z)), GELB2, .50 * max(0, -math.sin(w * 5 + z * 22)) * glatt(.42, .27, z)), LEER, falte, je=3, seg=36, mat=GLANZ)
    saum(F, f, .252, .0040, GELB2, LEER, n=40, hoch=0, hoehe=.0055)
    P = flach(f)
    # Knopfleiste und Druckknöpfe
    F.tuch(lambda u, v: P((u - .5) * .036, .254 + .276 * v, .0050), lambda u, v: misch(GELB, GELB2, .55 if min(u, 1 - u) < .13 else 0), 6, 12, .007, GLANZ)
    for z in (.290, .345, .400, .455, .508):
        p, n = auf(f, -90, z, .0092); h = Vector((0, 0, 1)); q = n.cross(h)
        F.ringe([[p + n * t + (q * math.cos(a) + h * math.sin(a)) * k for a in (2 * math.pi * i / 14 for i in range(14))] for t, k in ((-.004, .0098), (.0015, .0098), (.0040, .0070), (.0030, .0040), (.0030, .0004))], [NACHT, NACHT, misch(NACHT, WEISS, .35), NACHT, NACHT], GLANZ)
    # Taschen mit Klappe
    for s in (-1, 1):
        F.tuch(lambda u, v: P(s * (.070 + (u - .5) * .062), .278 + .050 * v, .004 + .003 * math.sin(math.pi * u)), lambda u, v: misch(GELB, GELB2, .45 if min(u, 1 - u) < .12 or v < .13 else .12), 8, 6, .006, GLANZ)
        F.tuch(lambda u, v: P(s * (.070 + (u - .5) * .070), .316 + .022 * v - .007 * math.sin(math.pi * u) * (1 - v), .0085), lambda u, v: misch(GELB, WEISS, .10) if v > .15 else GELB2, 10, 5, .006, GLANZ)
        F.kugel(P(s * .070, .320, .0100), (.0052, .0030, .0052), NACHT, 9, 6, GLANZ)
    kapuze(F, GELB, NACHT)
    F.schlauch(bez([Vector((-.030, -.069, .548)), Vector((0, -.080, .536)), Vector((.030, -.069, .548))], 9), (.0075, .0045), GELB2, 8, GLANZ, quer=(0, 0, 1))
    am_rumpf(F, v0); v0 = len(F.p); welle = lambda w, t: math.sin(t * 38 + math.cos(w) * 1.6)
    aermel(F, [.037, .054, .058, .053, .051, .050, .050], lambda w, t: misch(GELB, GELB2, .04 + .50 * max(0, -welle(w, t)) * glatt(.3, .55, t)), .70, lambda w, t: .050 * welle(w, t) * glatt(.3, .55, t) * glatt(1, .8, t), 4, 18, GLANZ)
    buendchen(F, .66, .0490, .0050, .0155, NACHT, 24); buendchen(F, .52, .0495, .0035, .0030, WEISS, 24)
    F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Unterteile
BEIN = [(.318, {"huefte": .8, "oberschenkel.L": .2}), (.285, {"huefte": .35, "oberschenkel.L": .65}), (.245, {"oberschenkel.L": 1}), (.205, {"oberschenkel.L": .8, "unterschenkel.L": .2}), (.178, {"oberschenkel.L": .45, "unterschenkel.L": .55}), (.160, {"oberschenkel.L": .2, "unterschenkel.L": .8}), (.142, {"unterschenkel.L": 1}), (0, {"unterschenkel.L": 1})]
def beingewicht(z):
    for (z0, g), (z1, h) in zip(BEIN, BEIN[1:]):
        if z >= z1: t = min(max((z0 - z) / (z0 - z1), 0), 1); return {k: g.get(k, 0) * (1 - t) + h.get(k, 0) * t for k in {*g, *h} if g.get(k, 0) * (1 - t) + h.get(k, 0) * t > .01}
MX = lambda z: .056 + min(1, max(0, (.318 - z) / .16)) * .012


def becken(F, col, col2):
    """Hüfte unter dem Hemd, genau wie bei der Grundfigur."""
    F.ringe([[(math.cos(t) * rx, math.sin(t) * ry, z) for t in (2 * math.pi * j / 20 for j in range(20))] for z, rx, ry in ((.372, .098, .092), (.330, .116, .104), (.285, .118, .104), (.252, .090, .082), (.240, .04, .04))], [col2, col, col, col, col2], gewichte=HUE)


def bein(F, form, col, falten=None, je=4, seg=28):
    """`form`: (z, halbe Breite, halbe Tiefe) von oben nach unten."""
    rohr(F, [(MX(z), .004, z) for z, _, _ in form], [(t, b) for _, b, t in form], col, [beingewicht(z) for z, _, _ in form], falten, je, seg)


def am_bein(form):
    """Zeichenfläche auf dem linken Bein: P(w, z, Höhe), w = Winkel von vorn nach außen in Grad."""
    Q = sorted(catmull([tuple(q) for q in form], 6))
    def P(w, z, ab=0.0):
        i = next((k for k in range(1, len(Q)) if Q[k][0] >= z), len(Q) - 1); t = min(max((z - Q[i - 1][0]) / max(1e-6, Q[i][0] - Q[i - 1][0]), 0), 1)
        b, d = (Q[i - 1][k] + (Q[i][k] - Q[i - 1][k]) * t + ab for k in (1, 2)); a = math.radians(w); return Vector((MX(z) + math.sin(a) * b, .004 - math.cos(a) * d, z))
    return P


def nach_rechts(F, v0):
    """Verschiebt alles ab `v0` gespiegelt auf die rechte Seite, für Muster, die links und rechts verschieden sind."""
    n = len(F.p); F.spiegeln(v0, n); F.f = [f for f in F.f if not v0 <= f[0] < n]; d = n - v0
    for l in (F.p, F.c, F.m, F.w): del l[v0:n]
    F.f = [tuple(i - d if i >= n else i for i in f) for f in F.f]


def unter_pump(F):
    """Pflaumenblaue Pumphose mit Planeten, unten in weichen Bündchen gefasst."""
    becken(F, PFLAUME, PFLAUME2); form = [(.318, .070, .088), (.285, .074, .090), (.240, .086, .096), (.195, .089, .098), (.158, .085, .094), (.128, .070, .076), (.110, .053, .057), (.102, .048, .052)]
    v0 = len(F.p); fal = lambda w, t: .035 * math.sin(w * 9 + .5) * glatt(.62, .92, t) + .014 * math.sin(w * 3 + t * 9)
    bein(F, form, lambda w, t: misch(PFLAUME, PFLAUME2, .08 + .55 * max(0, -math.sin(w * 9 + .5)) * glatt(.60, .92, t)), fal, 3, 36)
    ringnaht(F, (.068, .004, .096), (0, 0, 1), (.0530, .0495), .0062, [misch(GELB, GELB2, .10 + .55 * (i % 2)) for i in range(29)], {"unterschenkel.L": 1}, 28, hoch=.0125)
    F.spiegeln(v0, len(F.p)); P = am_bein(form)
    def planet(w, z, r, c, c2, ring=None, neig=.35):
        g = beingewicht(z); m = P(w, z, -.35 * r); n = (P(w, z, .02) - P(w, z)).normalized(); h = Vector((0, 0, 1)); q = n.cross(h).normalized(); u = h * math.cos(neig) + q * math.sin(neig)
        F.kugel(m, r, [misch(c, c2, .5 + .5 * math.sin(i * 1.5)) for i in range(9)], 12, 8, gewichte=g)
        if ring:
            a = q * math.cos(neig) - h * math.sin(neig); b = (u * .42 + n * .9).normalized(); F.schlauch([m + n * r * .22 + (a * math.cos(t) + b * math.sin(t)) * r * 1.62 for t in (2 * math.pi * i / 26 for i in range(27))], (.0032, .0018), ring, 6, gewichte=g, quer=tuple(b.cross(a)))
    def punkt(w, z, r): stern(F, lambda x, y, ab: P(w + math.degrees(x / .09), z + y, ab), 0, 0, r, .3 + w, MOND, beingewicht(z), .005, mat=GLANZ)
    planet(18, .205, .0225, ORANGE, farbe("#ffd08a"), MOND); planet(92, .170, .0165, TUERKIS, farbe("#a5ecdf")); planet(196, .195, .0190, BEERE3, BEERE)
    punkt(-22, .158, .0095); punkt(58, .222, .0090); punkt(140, .222, .0095); punkt(56, .145, .0075)
    v0 = len(F.p)
    planet(12, .180, .0200, TUERKIS, farbe("#a5ecdf")); planet(84, .205, .0210, MOND, ORANGE, BEERE3, -.4); planet(200, .180, .0170, ORANGE, farbe("#ffd08a"))
    punkt(-16, .222, .0095); punkt(50, .158, .0095); punkt(130, .165, .0095); punkt(38, .224, .0075); nach_rechts(F, v0)


def unter_latz(F):
    """Himbeerrote Latzhose, auf dem Latz eine Tasche wie ein schlafender Mond."""
    v0 = len(F.p); huelle = [(.196, .118, .094, -.002), (.212, .144, .124, -.003), (.236, .163, .154, -.006), (.262, .167, .161, -.007), (.300, .160, .156, -.010), (.345, .150, .148, -.013), (.385, .141, .141, -.015)]
    knick = lambda w, z: .008 * math.sin(w * 7 + .4) * glatt(.36, .27, z) * glatt(.205, .24, z)
    cordcol = lambda w, z, t: misch(BEERE, BEERE2, .10 + .55 * max(0, -math.sin(w * 7 + .4)) * glatt(.36, .27, z) + .45 * glatt(.235, .205, z))
    rumpf(F, huelle, cordcol, LEER, knick, je=3, seg=36)
    saum(F, huelle, .384, .0045, misch(BEERE, BEERE2, .45), LEER, n=36, hoehe=.0085, hoch=-.002)
    f = [q for q in schnitt(.020, .300, 0, .0255) if q[0] < .53]; P = flach(f, .128)
    def L(u, v): b = .079 - .014 * v; return P((u - .5) * 2 * b, .372 + .118 * v, -.011 * abs(2 * u - 1) ** 5)
    F.tuch(L, lambda u, v: misch(BEERE, BEERE2, .50 if min(u, 1 - u) < .07 or v > .93 else .08), 20, 14, .008)
    F.schlauch([L(0, i / 10) for i in range(11)] + [L(i / 14, 1) for i in range(1, 15)] + [L(1, 1 - i / 10) for i in range(1, 11)], .0040, BEERE3, 7)
    # Mondtasche: rundes schlafendes Gesicht
    mz, r = .425, .040; hoch = lambda q: .004 + .010 * math.sqrt(max(0, 1 - q * q))
    F.ringe([[P(math.cos(t) * r * k, mz + math.sin(t) * r * k, h) for t in (2 * math.pi * i / 30 for i in range(30))] for k, h in [(1, 0), (1, .005)] + [(k, hoch(k)) for k in (.93, .75, .5, .25, .02)]], [GELB2, misch(MOND, GELB2, .5), MOND, MOND, misch(MOND, WEISS, .2), misch(MOND, WEISS, .3), misch(MOND, WEISS, .3)], GLANZ)
    G = lambda x, z, ab=.0012: P(x * r, mz + z * r, hoch(math.hypot(x, z)) + ab)
    for s in (-1, 1):
        F.schlauch([G(s * .40 + .20 * math.cos(t), .02 - .16 * math.sin(t)) for t in (math.pi * i / 8 for i in range(9))], .0020, BEERE2, 6)
        F.ringe([[G(s * .60 + math.cos(t) * k, -.26 + math.sin(t) * k * .8, h) for t in (2 * math.pi * i / 12 for i in range(12))] for k, h in ((.14, -.001), (.13, .0008), (.02, .0010))], ROSA)
    F.schlauch([G(.22 * math.cos(t), -.24 - .15 * math.sin(t)) for t in (math.pi * i / 8 for i in range(9))], .0019, BEERE2, 6)
    F.schlauch([P(r * math.cos(t) * 1.0, mz + r * math.sin(t), .0062) for t in (math.radians(28 + 124 * i / 14) for i in range(15))], .0034, GELB2, 6)
    # Träger über Kreuz
    for s in (-1, 1):
        B = [L(.5 + s * .37, .90) + Vector((0, -.003, 0)), Vector((s * .063, -.106, .516)), Vector((s * .066, -.072, .557)), Vector((s * .066, -.020, .583)), Vector((s * .064, .036, .578)), Vector((s * .057, .086, .538)), Vector((s * .036, .108, .486)), Vector((s * .002, .121 + .004 * s, .435)), Vector((-s * .046, .124, .388))]
        band(F, [Vector(p) for p in catmull([tuple(p) for p in B], 3)], .0125, .0040, misch(BEERE, BEERE2, .30))
        k = L(.5 + s * .37, .86); n = (P(k.x, k.z, .01) - P(k.x, k.z)).normalized()
        F.ringe([[k + n * t + Vector((math.cos(a) * q, 0, math.sin(a) * q)) for a in (2 * math.pi * i / 14 for i in range(14))] for t, q in ((.002, .0125), (.0075, .0125), (.0100, .0095), (.0085, .0060), (.0085, .0005))], [MOND, MOND, misch(MOND, WEISS, .5), MOND, MOND], GLANZ)
    am_rumpf(F, v0)
    for i in range(v0, len(F.p)):       # unten geht die Hülle in die Beine über
        t = glatt(.250, .205, F.p[i].z)
        if t > 0: g = {k: x * (1 - t) for k, x in F.w[i].items()}; g["huefte"] = g.get("huefte", 0) + t; F.w[i] = dict(sorted(g.items(), key=lambda q: -q[1])[:4])
    becken(F, BEERE, BEERE2); v0 = len(F.p)
    form = [(.290, .076, .092), (.245, .078, .092), (.205, .076, .085), (.172, .077, .084), (.140, .078, .085), (.112, .078, .085), (.092, .077, .084)]
    bein(F, form, lambda w, t: misch(BEERE, BEERE2, .10 + .45 * max(0, math.sin(t * 24 + math.cos(w) * 1.7))), lambda w, t: .030 * math.sin(t * 24 + math.cos(w) * 1.7) * glatt(1, .75, t), 3, 22)
    ringnaht(F, (.068, .004, .094), (0, 0, 1), (.0800, .0730), .0068, BEERE3, {"unterschenkel.L": 1}, 28, hoch=.0150)
    F.spiegeln(v0, len(F.p)); v0 = len(F.p); Q = am_bein(form)
    # Ein Herzflicken auf dem rechten Knie
    herz = [(math.sin(t) ** 3 * .024, (.8125 * math.cos(t) - .3125 * math.cos(2 * t) - .125 * math.cos(3 * t) - .0625 * math.cos(4 * t)) * .024) for t in (2 * math.pi * i / 26 for i in range(26))]
    F.ringe([[Q(4 + math.degrees(x * k / .08), .162 + z * k, h) for x, z in herz] for k, h in ((1, -.003), (1, .0055), (.85, .0075), (.45, .0085), (.05, .0085))], [CREME2, CREME, CREME, CREME, CREME]); F.w[v0:] = [beingewicht(p.z) for p in F.p[v0:]]; nach_rechts(F, v0)


def unter_schlaf(F):
    """Weiche himmelblaue Schlafanzughose mit Sternen, unten dick umgekrempelt."""
    becken(F, HIMMEL, HIMMEL2); v0 = len(F.p)
    form = [(.318, .070, .088), (.285, .076, .093), (.245, .076, .086), (.205, .075, .083), (.172, .078, .085), (.142, .080, .086), (.115, .079, .085), (.102, .076, .082)]
    fal = lambda w, t: .030 * math.sin(t * 19 + math.cos(w) * 2.2) * glatt(.15, .5, t) + .018 * math.sin(w * 4 + t * 6)
    bein(F, form, lambda w, t: misch(HIMMEL, HIMMEL2, .55 * max(0, -math.sin(t * 19 + math.cos(w) * 2.2)) * glatt(.15, .5, t)), fal, 5, 30)
    for z, r, d, h, c in ((.116, (.0850, .0790), .0065, .0170, CREME), (.133, (.0815, .0755), .0035, .0040, CREME2)): ringnaht(F, (.068, .004, z), (0, 0, 1), r, d, c, {"unterschenkel.L": 1}, 28, hoch=h)
    F.spiegeln(v0, len(F.p)); P = am_bein(form)
    for seite in (0, 1):
        v0 = len(F.p)
        for k, (w, z, r) in enumerate(((10, .212, .0175), (-24, .163, .0110), (62, .170, .0170), (118, .215, .0165), (168, .168, .0175), (212, .222, .0150), (34, .246, .0100))):
            w, z = (w, z) if not seite else (w + 14, .384 - z)
            stern(F, lambda x, y, ab: P(w + math.degrees(x / .085), z + y, ab + .0015), 0, 0, r, .3 + k * 1.1, MOND if k % 2 == 0 else WEISS, beingewicht(z), .0055)
        if seite: nach_rechts(F, v0)


# ---------------------------------------------------------------- Schuhe, nur links gebaut
S, SB = {"fuss.L": 1}, {"fuss.L": .6, "unterschenkel.L": .4}
X = .069
def schuh_hase(F):
    """Hausschuhe wie kleine Häschen, darunter Söckchen."""
    fell, schatten = farbe("#fdf6ee"), farbe("#d9c4bd")
    prof = [(.062, .026, .046), (.050, .044, .064), (.022, .050, .072), (-.012, .052, .072), (-.045, .055, .070), (-.080, .056, .064), (-.110, .046, .052), (-.128, .018, .036)]
    schuhleib(F, X, prof, lambda y, s: misch(fell, schatten, .55 * (1 - s) ** 2), S, [(0, -.004, BEERE2), (.004, .002, ROSA), (.018, .002, ROSA), (.020, -.004, ROSA)], 2, 16, .012)
    F.kugel((X, -.086, .046), (.058, .053, .040), [misch(fell, schatten, .6 * glatt(.55, 1, i / 10)) for i in range(11)], 18, 10, gewichte=S)
    ringnaht(F, (X, .010, .073), (0, -.18, 1), (.045, .044), .0095, fell, SB, 22, hoch=.0080)
    rohr(F, [(X, .010, .050), (X, .009, .085), (X, .007, .118)], [.040, .038, .040], lambda w, t: misch(FLIEDER, PFLAUME, .15 + .2 * (math.cos(w * 9) < 0)), [S, SB, {"unterschenkel.L": 1}], None, 3, 18)
    for s in (-1, 1):       # Ohren: eins steht, eins knickt ab
        q = [(X + s * .020, -.078, .078), (X + s * .025, -.090, .108), (X + s * .034, -.098, .134), (X + s * .040, -.104, .152)] if s < 0 else [(X + .020, -.078, .078), (X + .026, -.090, .108), (X + .042, -.100, .128), (X + .062, -.108, .112)]
        d = [(.009, .007), (.0145, .008), (.0135, .007), (.004, .003)]
        F.wurst(q, d, fell, 9, 3, gewichte=S, quer=(1, 0, .15))
        F.wurst([Vector(p) + Vector((0, -.0052, -.001)) for p in q[:3]] + [Vector(q[2]).lerp(Vector(q[3]), .6) + Vector((0, -.0040, 0))], [(.003, .002), (.0085, .0042), (.0080, .0040), (.002, .0015)], ROSA, 7, 3, gewichte=S, quer=(1, 0, .15))
        F.kugel((X + s * .024, -.1265, .062), (.0058, .0045, .0072), DUNKEL, 10, 7, GLANZ, S); F.kugel((X + s * .024 - .0016, -.1306, .0648), .0018, WEISS, 6, 4, LICHT, S)
        F.kugel((X + s * .036, -.1180, .044), (.0085, .0045, .0065), ROSA, 10, 6, gewichte=S)
    F.kugel((X, -.1385, .050), (.0060, .0045, .0045), BEERE, 10, 6, GLANZ, S)
    for s in (-1, 1): F.schlauch([(X + s * .0085 + s * .0075 * math.cos(t), -.1372 + .0015 * abs(math.cos(t)), .0425 - .0055 * math.sin(t)) for t in (math.pi * i / 6 for i in range(7))], .0014, BEERE2, 5, gewichte=S)
    rnd = random.Random(2)      # Stummelschwanz
    for i in range(9): t = 2 * math.pi * i / 8; F.kugel((X + (math.cos(t) * .009 if i < 8 else 0), .064 + (0 if i < 8 else .006), .042 + (math.sin(t) * .009 if i < 8 else 0)), .0095 + rnd.uniform(-.001, .001), fell, 7, 5, gewichte=S)


def schuh_mond(F):
    """Dick gepolsterte Mondstiefel in Silber mit Klettband."""
    prof = [(.068, .028, .056), (.056, .049, .080), (.028, .059, .088), (-.008, .060, .086), (-.044, .061, .079), (-.084, .061, .071), (-.116, .049, .055), (-.136, .018, .034)]
    schuhleib(F, X, prof, lambda y, s: misch(SILBER, SILBER2, .5 * (1 - s)), S, [(0, -.003, NACHT2), (.005, .003, NACHT), (.013, .003, NACHT), (.0135, .003, FLIEDER), (.021, .003, FLIEDER), (.0215, .003, NACHT), (.029, .002, NACHT), (.032, -.004, NACHT2)], 2, 16, .018, GLANZ)
    # Dicke Polsterringe quer über den Fuß, dazwischen dunkle Steppnähte
    for y0, y1, b, h in ((-.128, -.094, .053, .062), (-.094, -.058, .060, .073), (-.058, -.022, .060, .082)):
        R, C = [], []
        for i in range(7):
            u = i / 6; f = .925 + .125 * math.sin(math.pi * u) ** .6 if 0 < i < 6 else .925; e_ = 1 - (.30 * (1 - u) ** 2 if y0 < -.12 else 0); hh = h - (.006 if y0 > -.12 else .012) * (1 - u); R.append([(X + x * b * f * e_, y0 + (y1 - y0) * u, .024 + max(-.05, z) * (hh - .024) * f) for x, z in (ecke(2 * math.pi * k / 18, 2.4) for k in range(18))]); C.append(misch(SILBER, WEISS, .22) if 1 < i < 5 else SILBER2 if i in (0, 6) else SILBER)
        F.ringe(R, C, GLANZ, S)
    # Gesteppte Wülste rund um den Knöchel, oben schmal genug für jedes Hosenbein
    rohr(F, [(X, .008, .052), (X, .008, .070), (X, .007, .088), (X, .006, .106), (X, .006, .126)], [(.056, .056), (.055, .056), (.048, .049), (.047, .048), (.046, .047)], lambda w, t: misch(SILBER, SILBER2, .70 * max(0, -math.sin(t * 25 - .5))), [S, SB, SB, {"unterschenkel.L": 1}, {"unterschenkel.L": 1}], lambda w, t: .045 * math.sin(t * 25 - .5), 5, 18, mat=GLANZ)
    ringnaht(F, (X, .006, .124), (0, 0, 1), (.0445, .0435), .0055, NACHT, {"unterschenkel.L": 1}, 22, hoch=.0065)
    # Klettband über dem Spann
    F.tuch(lambda u, v: Vector((X + math.sin((u - .5) * 2.7) * .0655, -.034 + .024 * v, .020 + (.0755 - .006 * (1 - v)) * math.cos((u - .5) * 2.7) ** .8)), lambda u, v: NACHT if u < .78 else FLIEDER, 16, 3, .006, GLANZ, lambda u, v: S)
    P = lambda x, z, ab: Vector((X + .0605 + ab, .004 - x, .046 + z)); sichel(F, P, 0, 0, .0165, -.4, MOND, S, .0050, -.006, n=14)


def schuh_socken(F):
    """Dicke Ringelsocken mit Noppen unter der Sohle."""
    ringel = [TUERKIS, CREME, BEERE, CREME, MOND, CREME]
    # Mittellinie von der Spitze über die Ferse nach oben, jeder Ring hat oben und unten eigene Weite
    L = [(-.130, .034, .010, .010), (-.124, .036, .030, .022), (-.106, .037, .045, .031), (-.080, .039, .051, .035), (-.050, .041, .050, .037), (-.022, .045, .048, .041)]
    boeg = [(-.004, .052, .046, .046, 22), (.004, .064, .045, .046, 48), (.007, .080, .044, .044, 72), (.008, .096, .0435, .0435, 88), (.008, .112, .043, .043, 90), (.008, .132, .0435, .0435, 90)]
    st = [(y, z, b, h, 0) for y, z, b, h in L] + boeg; Q = catmull([tuple(q) for q in st], 6); R, C, G = [], [], []; n = 20
    weg = [0]
    for p, q in zip(Q, Q[1:]): weg.append(weg[-1] + math.hypot(q[0] - p[0], q[1] - p[1]))
    breit = .0215; grenzen_ = [breit * k + .016 for k in range(1, 12)]
    def ring(s, f=1.0):
        i = next((k for k in range(1, len(weg)) if weg[k] >= s), len(weg) - 1); t = min(1, max(0, (s - weg[i - 1]) / max(1e-6, weg[i] - weg[i - 1]))); y, z, b, h, w = (p + (q - p) * t for p, q in zip(Q[i - 1], Q[i])); w = math.radians(w)
        o = Vector((0, math.sin(w), math.cos(w))); return [Vector((X, y, z)) + Vector((ecke(2 * math.pi * j / n, 2.3)[0] * b * f, 0, 0)) + o * -1 * ecke(2 * math.pi * j / n, 2.3)[1] * h * f * (-1) for j in range(n)], z, y
    kanten = [0] + [g for g in grenzen_ if g < weg[-1] - .012] + [weg[-1]]
    for k, (s0, s1) in enumerate(zip(kanten, kanten[1:])):
        c = BEERE if k == 0 else ringel[k % 6]
        for u in (.02, .5, .98):
            r, z, y = ring(s0 + (s1 - s0) * u, 1 + (.030 * math.sin(math.pi * u) if k else 0)); R.append(r); C.append(misch(c, DUNKEL, .10 if u in (.02, .98) else 0)); G.append({"unterschenkel.L": 1} if z > .100 else SB if z > .058 else S)
    F.ringe(R, C, MATT, G)
    F.kugel((X, .010, .038), (.0455, .0405, .037), [misch(MOND, GELB2, .5 * glatt(.6, 1, i / 10)) for i in range(9)], 16, 8, gewichte=S)
    ringnaht(F, (X, .008, .128), (0, 0, 1), (.0425, .0425), .0055, [misch(BEERE, BEERE2, .1 + .5 * (i % 2)) for i in range(25)], {"unterschenkel.L": 1}, 24, hoch=.0080)
    # Noppen: ringsum am Rand zu sehen, dazu unter dem Fuß
    for i in range(15):
        t = 2 * math.pi * i / 15; F.kugel((X + math.cos(t) * .043, -.040 + math.sin(t) * .082, .0105), (.0078, .0078, .0075), TUERKIS, 7, 5, GLANZ, S)
    for x, y in ((0, -.09), (-.018, -.06), (.018, -.06), (0, -.03), (-.016, 0), (.016, 0)): F.kugel((X + x, y, .004), (.0065, .0065, .0040), TUERKIS, 8, 5, GLANZ, S)


# ---------------------------------------------------------------- Spielzeug in der rechten Hand oder am Hosenbund
HR, HRI = Vector((-c0.x, c0.y, c0.z)), Vector((-(GELENKE["hand.L"][1][0] - c0.x), GELENKE["hand.L"][1][1] - c0.y, GELENKE["hand.L"][1][2] - c0.z)).normalized()
FAUST, WH = HR + HRI * .043 + Vector((.013, 0, 0)), {"hand.R": 1}      # Mitte der geschlossenen Hand, die Finger laufen um die Achse Y


def waffe_trichter(F):
    """Papptrichter, mit bunten Streifen bemalt."""
    d = Vector((-.20, -1, .10)).normalized(); q = d.cross(Vector((0, 0, 1))).normalized(); h = q.cross(d); n = 26
    ring = lambda t, r: [FAUST + d * t + (q * math.cos(a) + h * math.sin(a)) * r for a in (2 * math.pi * i / n for i in range(n))]
    rad = lambda t: .0125 + .0045 * glatt(.0, -.045, t) + .050 * max(0, (t - .022) / .125) ** 1.15
    st = [(-.045, PAPPE), (-.036, PAPPE), (-.034, PAPPE2), (.028, PAPPE2), (.030, PAPPE), (.050, PAPPE), (.0502, ROT), (.068, ROT), (.0682, CREME), (.082, CREME), (.0822, NACHT), (.100, NACHT), (.1002, PAPPE), (.134, PAPPE), (.1342, GELB), (.147, GELB)]
    F.ringe([ring(-.040, .009)] + [ring(t, rad(t)) for t, _ in st] + [ring(.1475, rad(.147) - .0035), ring(.10, rad(.10) - .004), ring(.055, rad(.055) - .004), ring(.03, .004)], [PAPPE2] + [c for _, c in st] + [PAPPE3, PAPPE, PAPPE2, DUNKEL], MATT, WH)
    # Klebestreifen längs und drei gemalte Punkte
    P = lambda a, t, ab: FAUST + d * t + (q * math.cos(a) + h * math.sin(a)) * (rad(t) + ab)
    F.tuch(lambda u, v: P(2.2 + (u - .5) * (.55 - .15 * v), .034 + .108 * v, .0016), farbe("#e9dcb8"), 4, 10, .002, GLANZ, lambda u, v: WH)
    for a in (.5, 1.35, 3.1, 4.0, 5.0, 5.9): stern(F, lambda x, z, ab: P(a + x / .05, .117 + z, ab), 0, 0, .0105, .3 + a, WEISS, WH, .0030)


def waffe_rassel(F):
    """Holzrassel in Mondform mit bunten Perlen und Schleife."""
    d = Vector((-.22, -1, .45)).normalized(); s = Vector((-1, 0, .75)); s = (s - d * s.dot(d)).normalized(); n = d.cross(s)
    F.wurst([FAUST - d * .046, FAUST - d * .040, FAUST - d * .032, FAUST, FAUST + d * .036, FAUST + d * .050], [.008, .0125, .0085, .0080, .0085, .0100], [BEERE, BEERE, HOLZ, HOLZ, HOLZ, HOLZ2], 12, 4, GLANZ, WH)
    m = FAUST + d * .098; k = 27; B, D, C = [], [], []
    for i in range(k):      # dicke Sichel, offen nach oben vorn
        t = math.radians(-138 + 276 * i / (k - 1)); w = max(0, math.sin(math.pi * i / (k - 1))); B.append(m - d * math.cos(t) * .043 + s * math.sin(t) * .043 + d * .012 * w); D.append((.0030 + .0165 * w ** .8, .0030 + .0125 * w ** .8)); C.append(misch(MOND, ORANGE, .45 * (1 - w)))
    F.schlauch(B, D, C, 12, GLANZ, WH, quer=tuple(d))
    a, b = B[4], B[-5]; F.schlauch([a, a.lerp(b, .5), b], .0024, HOLZ2, 6, gewichte=WH)
    for t, c in ((.24, TUERKIS), (.50, BEERE), (.76, FLIEDER)): F.kugel(a.lerp(b, t), .0115, c, 12, 8, GLANZ, WH)
    for e in (-1, 1):       # schlafendes Gesicht auf beiden Seiten
        o = B[k // 2] + n * e * .0128
        F.schlauch([o + s * (.0075 * math.cos(t)) + d * (.0045 * math.sin(t) - .002) for t in (math.pi * i / 6 for i in range(7))], .0012, HOLZ2, 5, gewichte=WH)
        o = FAUST + d * .050
        F.wurst([o, o + n * e * .012 + s * .007, o + n * e * .024 + s * .004, o + n * e * .022 - s * .007, o], [(.002, .002), (.006, .003), (.008, .003), (.006, .003), (.002, .002)], BEERE3, 7, 3, gewichte=WH, quer=tuple(d))
    F.kugel(FAUST + d * .050, .0062, BEERE, 9, 6, gewichte=WH)


def waffe_trommel(F):
    """Kleine Spieltrommel, baumelt mit einer Holzklammer hinten links am Saum."""
    w = math.radians(138); d = Vector((math.sin(w), -math.cos(w), 0)); q = Vector((-d.y, d.x, 0)); h = Vector((0, 0, 1)); g = rumpfgewicht(d * .15 + h * .285); m = d * .206 + h * .196; n = 24; r = .046
    ring = lambda t, k: [m + d * t + (q * math.cos(a) + h * math.sin(a)) * k for a in (2 * math.pi * i / n for i in range(n))]
    F.ringe([ring(-.027, r * .3), ring(-.028, r * .96), ring(-.024, r), ring(.024, r), ring(.028, r * .96), ring(.0265, r * .3)], [CREME, CREME, ROT, ROT, CREME, WEISS], GLANZ, g)
    for t in (-.022, .022): F.schlauch([m + d * t + (q * math.cos(a) + h * math.sin(a)) * (r + .001) for a in (2 * math.pi * i / n for i in range(n + 1))], (.0058, .0048), MOND, 8, GLANZ, g, quer=tuple(d))
    zz = [m + d * (.018 if i % 2 else -.018) + (q * math.cos(a) + h * math.sin(a)) * (r + .002) for i, a in ((i, 2 * math.pi * i / 16) for i in range(17))]
    for a, b in zip(zz, zz[1:]): F.schlauch([a, b], .0019, WEISS, 5, gewichte=g)
    sichel(F, lambda x, z, ab: m + d * (.0275 + ab) + q * x + h * z, 0, 0, .022, -.35, NACHT, g, .0025, -.003, n=16, mat=MATT)
    k = d * .163 + h * .288
    F.kasten(k, (.052, .013, .040), HOLZ, .004, MATT, g, math.atan2(d.y, d.x)); F.schlauch([k + q * x + d * .004 + h * .004 for x in (-.010, .010)], .0045, SILBER2, 8, GLANZ, g)
    for s in (-1, 1):
        F.wurst([k + q * s * .004 + d * .010 - h * .012, k + q * s * .014 + d * .024 - h * .024, m + q * s * .030 + h * .036 + d * .0], .0034, WEISS, 6, 4, gewichte=g)
        # Schlägel, hinter die Schnur gesteckt
        a, b = m + q * s * .034 + d * .034 - h * .040, m - q * s * .020 + d * .036 + h * .058; F.schlauch([a, b], [.0036, .0032], HOLZ, 8, GLANZ, g); F.kugel(b, .0095, NACHT, 10, 7, GLANZ, g)


# ---------------------------------------------------------------- Kopfschmuck, sitzt auf der Frisur A
def richtung(w, a):
    """w = Winkel von vorn nach links (Grad), a = Winkel vom Scheitel (Grad)."""
    w, a = math.radians(w), math.radians(a); return Vector((math.sin(a) * math.sin(w), -math.sin(a) * math.cos(w), math.cos(a)))
VORN = lambda w: .5 + .5 * math.cos(math.radians(w))        # 1 vorn, 0 hinten
def haube(w, a, dazu=0.0):
    """Punkt knapp über den Locken: oben etwas höher als an den Seiten."""
    return KOPF + Vector((0, .006, 0)) + richtung(w, a) * (.268 + .018 * glatt(85, 25, a) + dazu)
def rand(w, vorn, seite, hinten):
    v = VORN(w); return hinten + (seite - hinten) * glatt(0, .5, v) + (vorn - seite) * glatt(.5, 1, v)


def kopf_schlaf(F):
    """Schlafmütze, der lange Zipfel hängt links herunter und trägt einen Mond."""
    c1, c2 = farbe("#6f8fe6"), farbe("#3f57b4"); ra = lambda w: rand(w, 58, 72, 86)
    n = 40; R, C, G = [], [], []; oben = 40
    # Haube und Zipfel in einem Stück, breite Ringel mit sauberen Kanten
    zug = catmull([(0, .006, .219, .184), (.028, .008, .268, .164), (.080, .012, .305, .133), (.146, .020, .320, .091), (.212, .028, .305, .066), (.268, .032, .252, .050), (.302, .032, .178, .040), (.314, .030, .100, .032), (.318, .026, .035, .021), (.318, .024, .005, .008)], 6)
    def station(s):
        """s von 0 (Rand) bis 1 (Scheitel) auf dem Kopf, 1 bis 2 im Zipfel."""
        if s <= 1:
            return [haube(360 * j / n, ra(360 * j / n) + (oben - ra(360 * j / n)) * s, .004 + .004 * math.sin(math.radians(360 * j / n * 5) + s * 5) * s) for j in range(n)], K
        x = (s - 1) * (len(zug) - 1); i = min(int(x), len(zug) - 2); t = x - i; q = [a + (b - a) * t for a, b in zip(zug[i], zug[i + 1])]; m = KOPF + Vector(q[:3]); a, b = Vector(zug[max(i - 1, 0)][:3]), Vector(zug[min(i + 2, len(zug) - 1)][:3]); T_ = (b - a).normalized()
        T_ = (Vector((0, 0, 1)) * (1 - glatt(0, .16, s - 1)) + T_ * glatt(0, .16, s - 1)).normalized(); u = Vector((1, 0, 0)); v = Vector((0, 1, 0)); v = (v - T_ * v.dot(T_)).normalized(); u = v.cross(T_)
        k = glatt(1.45, 1.8, s); g = {"kopf": 1 - k, "haar_sl1": k * (1 - glatt(1.65, 1.98, s)), "haar_sl2": k * glatt(1.65, 1.98, s)}
        return [m + (u * math.sin(2 * math.pi * j / n) - v * math.cos(2 * math.pi * j / n)) * q[3] * (1 + .05 * math.sin(6 * math.pi * j / n + s * 9) * glatt(1, 1.2, s)) for j in range(n)], g
    kanten = [0, .34, .68, 1, 1.09, 1.17, 1.26, 1.35, 1.45, 1.55, 1.65, 1.75, 1.85, 2]
    for k, (s0, s1) in enumerate(zip(kanten, kanten[1:])):
        for u in (.02, .35, .66, .98):
            r, g = station(s0 + (s1 - s0) * u); R.append(r); C.append(c1 if k % 2 else c2); G.append(g)
    F.ringe(R, C, MATT, G)
    # Dicker weicher Umschlag
    B = [(haube(w, ra(w) - 1, .004), richtung(w, ra(w))) for w in (360 * i / 44 for i in range(45))]; RI = []
    for i, (p, r) in enumerate(B):
        t = (B[(i + 1) % 44][0] - B[(i - 1) % 44][0]).normalized(); q = t.cross(r).normalized(); RI.append([p + r * math.cos(a) * .0150 + q * math.sin(a) * .0270 for a in (2 * math.pi * k / 12 for k in range(12))])
    F.ringe(RI, [misch(CREME, CREME2, .04 + .22 * (i % 2)) for i in range(45)], MATT, K, deckel=(False, False))
    # Mondanhänger
    e = {"haar_sl2": 1}; o = KOPF + Vector((.318, .024, .002)); F.schlauch([o, o - Vector((0, 0, .020))], .0025, GOLD2, 6, GLANZ, e); F.kugel(o - Vector((0, 0, .004)), .0115, CREME, 12, 8, gewichte=e)
    m = o - Vector((-.004, 0, .058)); k = 25; B, D, C = [], [], []
    for i in range(k):
        t = math.radians(-142 + 284 * i / (k - 1)); s = max(0, math.sin(math.pi * i / (k - 1))); B.append(m + Vector((-math.cos(t) * .034 + .009 * s, 0, math.sin(t) * .036))); D.append((.002 + .0135 * s ** .8, .002 + .0100 * s ** .8)); C.append(misch(MOND, GOLD2, .5 * (1 - s)))
    F.schlauch(B, D, C, 10, GLANZ, e, quer=(1, 0, .01))


def kopf_baer(F):
    """Kuschelmütze als kleiner Eisbär mit Ohrenklappen."""
    fell, fell2 = farbe("#fbf3e6"), farbe("#c4ab95"); m = 96; N = lambda w: abs((w + 180) % 360 - 180)
    ra = lambda w: 60 + 22 * glatt(38, 82, N(w)) + 6 * glatt(120, 180, N(w))
    rippe = lambda w: math.cos(math.radians(w) * 24)
    P = lambda u, v: haube(360 * u + 180, .5 + (ra(360 * u + 180) - .5) * v, .013 + .0040 * rippe(360 * u) * glatt(.12, .45, v))      # Naht hinten
    R = [[P(j / m, v) for j in range(m)] for v in (i / 10 for i in range(11))]; innen = [[KOPF + (q - KOPF) * .955 for q in R[-1]]]
    F.ringe(R + innen, [misch(fell, fell2, .04 + .38 * max(0, -rippe(360 * j / m)) * glatt(.12, .45, i / 10)) for i in range(12) for j in range(m)], MATT, K, deckel=(True, False))
    # Gestrickter Umschlag
    B = [haube(w, ra(w) - 3.5, .013) for w in (360 * i / m for i in range(m + 1))]; RI = []
    for i, p in enumerate(B):
        q = (B[(i + 1) % m] - B[(i - 1) % m]).normalized(); r = (p - KOPF).normalized(); r = (r - q * r.dot(q)).normalized(); q = q.cross(r); d = .0105 + .0030 * (i % 4 in (0, 1)); RI.append([p + r * x * d + q * y * .0230 for x, y in (ecke(2 * math.pi * k / 8, 2.6) for k in range(8))])
    F.ringe(RI, [misch(BEERE3, BEERE, .02 if i % 4 in (0, 1) else .42) for i in range(m + 1)], MATT, K, deckel=(False, False))
    for s in (-1, 1):       # Ohren
        o = haube(s * 60, 36, .010); r = (o - KOPF).normalized(); a = (r + Vector((0, -.9, .1))); a = (a - r * a.dot(r)).normalized(); q = r.cross(a); tief = 9
        def ohr(k, f, vor): return [o + a * vor + (q * math.cos(t) + r * math.sin(t)) * f for t in (2 * math.pi * i / 18 for i in range(18))]
        F.ringe([ohr(0, f, v) for f, v in ((.010, -.026), (.046, -.022), (.066, -.006), (.068, .006), (.061, .017), (.049, .016), (.040, .008), (.005, .006))], [fell2, fell, fell, fell, fell, ROSA, ROSA, ROSA], MATT, K)
    # Gesicht auf der Stirnseite: Knopfaugen, Schnauze, Nase
    H = lambda w, a, h=0.0: haube(w, a, .018 + h)
    for s in (-1, 1):
        F.kugel(H(s * 25, 36, .000), (.0165, .0140, .0185), DUNKEL, 14, 10, GLANZ, K); F.kugel(H(s * 25 - 2.5, 33.6, .0125), .0050, WEISS, 8, 6, LICHT, K); F.kugel(H(s * 33, 47, -.004), (.0220, .0130, .0140), ROSA, 12, 8, gewichte=K)
    F.kugel(H(0, 45, .000), (.044, .034, .029), fell, 18, 12, gewichte=K); F.kugel(H(0, 41, .0310), (.0165, .0115, .0115), DUNKEL, 14, 9, GLANZ, K)
    o = H(0, 47, .0345)
    for s in (-1, 1): F.schlauch([o + Vector((s * (.0095 - .0095 * math.cos(t)), .002 * math.sin(t), -.0080 * math.sin(t) + .004)) for t in (math.pi * i / 7 for i in range(8))], .0020, DUNKEL, 5, gewichte=K)
    # Klappen mit Bommeln, die mit den Locken schwingen
    for s, nm in ((-1, "r"), (1, "l")):
        o = haube(s * 82, ra(82) + 1, .016); g = lambda t: {"kopf": 1 - t, f"haar_s{nm}1": t * .6, f"haar_s{nm}2": t * .4}
        q = [o + Vector((0, 0, .004)), o + Vector((s * .020, 0, -.045)), o + Vector((s * .026, -.002, -.092)), o + Vector((s * .022, -.004, -.128))]
        F.wurst(q[:1] + q[1:], [(.005, .005), (.0055, .0055), (.0055, .0055), (.0050, .0050)], misch(BEERE, WEISS, .1), 8, 5, gewichte=[g(glatt(0, 15, i)) for i in range(16)])
        rnd = random.Random(4); m = q[-1] - Vector((0, 0, .018))
        for i in range(12):
            z = 1 - 2 * (i + .5) / 12; t = i * 2.4; w = math.sqrt(1 - z * z); F.kugel(m + Vector((w * math.cos(t), w * math.sin(t), z)) * .0145, .0135 + rnd.uniform(-.001, .0015), misch(BEERE, BEERE3, .5 * (i % 2)), 7, 5, gewichte=g(1))


def kopf_krone(F):
    """Krone aus Pappe, bemalt mit Mond und Sternen, hinten mit Klebeband geflickt."""
    zack = 9; m = zack * 6; kipp = Matrix.Rotation(math.radians(-7), 3, "X"); o = KOPF + Vector((0, .010, .150))
    spitze = lambda u: 1 - abs(2 * ((u * zack + .5) % 1) - 1)        # 1 auf der Zacke, 0 im Tal; vorn sitzt eine Zacke
    hoehe = lambda u: .076 + .058 * spitze(u) * (1 + .22 * math.cos(2 * math.pi * u))
    def P(u, v, ab=0.0): u -= .5; w = 2 * math.pi * u; z = hoehe(u) * v; r = .229 + .13 * z + ab; return o + kipp @ Vector((math.sin(w) * r, -math.cos(w) * r * 1.02, z))
    F.tuch(P, lambda u, v: PAPPE, m, 8, .009, MATT, lambda u, v: K)
    F.schlauch([P(i / m, 1) for i in range(m + 1)], (.0062, .0062), PAPPE3, 6, gewichte=K); F.schlauch([P(i / m, 0) for i in range(m + 1)], (.0062, .0062), PAPPE3, 6, gewichte=K)
    Z = lambda x, z, ab: o + kipp @ Vector((math.sin(x / .25) * (.229 + .13 * z + ab + .0045), -math.cos(x / .25) * (.229 + .13 * z + ab + .0045) * 1.02, z))
    streifen = lambda z0, z1, c, ab: F.tuch(lambda u, v: Z((u - .5) * 2 * math.pi * .25, z0 + (z1 - z0) * v, ab), c, m, 1, .003, MATT, lambda u, v: K)
    streifen(.010, .030, BEERE, .0008)
    for i in range(zack):       # gemalte Spitzen und Schmuck
        x = 2 * math.pi * .25 * i / zack; x = x if i <= zack // 2 else x - 2 * math.pi * .25; c = (MOND, TUERKIS, BEERE3, FLIEDER)[i % 4]
        F.kugel(P(i / zack + .5, 1, 0) + Vector((0, 0, .002)), .0130, c, 12, 8, GLANZ, K)
        if i == 0: sichel(F, Z, x, .068, .029, -.35, MOND, K, .0060, -.002)
        else: stern(F, Z, x, .064, .0185, math.pi / 2, (MOND, WEISS)[i % 2], K, .0045)
    # Klebeband schräg über einem Knick
    F.tuch(lambda u, v: Z(.25 * math.pi + (u - .5) * .080 + (v - .5) * .02, .040 + .024 * v + .020 * (u - .5), .0030), farbe("#efe6cc"), 8, 2, .002, GLANZ, lambda u, v: K)


BAU = {
    "Kopfschmuck": {"B": kopf_schlaf, "C": kopf_baer, "D": kopf_krone},
    "Oberteil": {"B": ober_hoodie, "C": ober_strick, "D": ober_regen},
    "Unterteil": {"B": unter_pump, "C": unter_latz, "D": unter_schlaf},
    "Schuhe": {"B": schuh_hase, "C": schuh_mond, "D": schuh_socken},
    "Waffe": {"B": waffe_trichter, "C": waffe_rassel, "D": waffe_trommel},
}
GRUND = {"Gesicht": "A", "Haare": "A", "Kopfschmuck": "A", "Oberteil": "A", "Unterteil": "A", "Schuhe": "A", "Waffe": "A"}


def baue(koepfe_="ABCD"):
    """Die ganze Figur mit allen Köpfen und Teilen übereinander, dazu je Teil und Buchstabe die Punktbereiche."""
    import adnaya_skins         # erst hier, weil es selbst aus dieser Datei schöpft
    F = A.bauen(A.KLEINKIND, A.wildlocken); ort = {(t, "A" if t != "Koerper" else ""): st for t, st in trenne(F).items()}
    ort["Gesicht", "0"], ort["Haare", "0"] = F.marken["gesicht"], F.marken["haare"]
    for b in koepfe_: ort["Gesicht", b], ort["Haare", b] = E.kopf(F, b)
    for t, l in BAU.items():
        for b, f in l.items():
            a = len(F.p); f(F)
            if t == "Schuhe": F.spiegeln(a, len(F.p))
            ort[t, b] = [(a, len(F.p))]
    for (t, b), f in adnaya_skins.NEU.items():
        a = len(F.p); f(F)
        if t == "Schuhe": F.spiegeln(a, len(F.p))
        ort[t, b] = [(a, len(F.p))]
        print(f"{t}_{b}:", sum(len(q) - 2 for q in F.f if q[0] >= a), "Dreiecke")
    return F, ort


# ---------------------------------------------------------------- Prüfbilder: eigene Namen, damit sich zwei Läufe nicht stören
BLICKE = (("vorn", (0, -6.05, .18)), ("schraeg", (-3.9, -4.45, .73)), ("seite", (6, -.65, .18)), ("hinten", (3.0, 4.95, .83)))
def kulisse(schirm):
    studio(*schirm, 20)
    if os.environ.get("GPU") != "1": bpy.context.scene.cycles.device = "CPU"
    boden = Form(); boden.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80")); boden.netz("Boden", strahlen=1)


def zeig(F, ort, wahl, ziel, schirm=(520, 640), pose=None):
    g = float(os.environ.get("GROSS", 1)); schirm = tuple(int(x * g) for x in schirm)
    leeren(); ob = koepfe.teilform(F, zusammen(ort, wahl)).netz("Probe", kante=60, schatten=.17, strahlen=20, ruhig=.03)
    if pose:
        import adnaya_bewegung as W, tilda_bewegung as B
        T.GELENKE = GELENKE; ar = T.skelett(ob); f, n = next((q[1], q[2]) for q in W.ALLE if q[0] == pose[0]); B.setze(ar, f(pose[1])); bpy.context.view_layer.update()
    kulisse(schirm); m = Vector((0, .01, .53)); l = []
    for n, d in BLICKE: kamera(m + Vector(d), m, 158 if not pose else 135); bild(f"ad_{ziel}_{n}"); l.append(f"ad_{ziel}_{n}")
    bogen(l, ziel)


if __name__ == "__main__":
    koepfe.GROB = False
    from collections import Counter
    F, ort = baue()
    for (t, b), st in ort.items():
        if t in BAU: print(t, b, sum(sum(len(f) - 2 for f in F.f if x <= f[0] < y) for x, y in st), "Dreiecke")
    TEILE = tuple(BAU)
    def wahl(s): w = {**GRUND, **dict(zip(TEILE, s))}; w.update({"Haare": s[5]} if len(s) > 5 else {}); return w
    i = lambda x: sys.argv[sys.argv.index(x) + 1:]
    if "bilder" in sys.argv:
        for b in [a for a in i("bilder") if a in ("A", "B", "C", "D")] or list("ABCD"): zeig(F, ort, wahl(b * 5), f"adnaya_teile_{b}")
    if "misch" in sys.argv:
        for s in i("misch"): zeig(F, ort, wahl(s), f"adnaya_misch_{s}")
    if "pose" in sys.argv:
        name, *l = i("pose"); name, _, t = name.partition(":")
        for s in l: zeig(F, ort, wahl(s), f"adnaya_pose_{name}_{s}", pose=(name, float(t or .25)))
    if "export" in sys.argv:
        import adnaya_bewegung as W
        T.GELENKE = GELENKE; B = getattr(W, "B", W); B.ALLE = [q for q in B.ALLE if q[0] in ("stehen", "rennen", "sieg")]
        teile_export("koepfe-adnaya", F, ort, GRUND, T, GELENKE, W.alle, .17)
