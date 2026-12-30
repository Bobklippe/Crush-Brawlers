"""Sojina fürs Spiel: die gewählte Mischung H als ein Modell mit echten Farben, dazu alle Bewegungen.

Aufruf mit dem Python von Blender: python blender/sojina_spiel.py export | bilder | kampf [Namen]
Formen aus sojina_teile.py. Die Bewegungen bauen auf tilda_bewegung.py auf, `setze` rechnet sie auf ihre Größe um.
Das Schwert liegt in der rechten Hand. Braucht sie beide Hände, steckt es an der linken Hüfte. Zeiten wie SOJINA_ANGRIFFE in src/regeln/angriffe.ts.
Haare, Zopf, Rock und Ohrring bewegt das Spiel (WEICH in src/bild/weich.ts).
"""

import math
import tilda
from sojina_teile import *
import sojina_teile as TEILE_
from papakai import wende
import tilda_bewegung as B
from tilda_bewegung import RUHE, SIN, COS, folge, weich, rx, ry, rz, G as _G, FLUG as _F, WUT

WAHL = dict(Gesicht="G", Krone="A", Haare="F", Oberteil="H", Unterteil="H", Schwert="G", Stiefel="F")
# Stoff, dunkler Stoff, Akzent, Spitze, Metall, dunkles Metall, Juwel, Funke, Leder, dunkles Leder, Klinge, Futter
ANSTRICH = [farbe(h) for h in ('#0c5450', '#083638', '#1b7d72', '#bdb29c', '#a87f45', '#69482a', '#f0a01e', '#fff4d8', '#56381f', '#2f1c0d', '#a3aab0', '#08262a')]
GELENKE["hammer"] = ((.157, .2, 1.3), (-.235, .2, 1.8), "brust")      # nur für tilda_bewegung.setze, trägt nichts
MASS = 1.09
B.TIEFE, B.ABSTAND, B.BEIDE = 2.13, .36, .085      # Kante wie `kante` in werte.ts
WEICHES = ("haar_", "rock_", "flecht", "ohr", "hammer")


# So viele Dreiecke darf jedes Teil im Spiel behalten
ZIEL = dict(Koerper=1500, Gesicht=5200, Krone=1500, Haare=9000, Oberteil=2300, Unterteil=2700, Schwert=1000, Stiefel=1300)


def duenne(F, ziel):
    """Weniger Dreiecke bei gleicher Form. Farben, Glanz und Gewichte wandern mit."""
    ob = F.netz("weg", strahlen=1); m = ob.modifiers.new("d", "DECIMATE"); m.ratio = min(1, ziel / sum(len(f) - 2 for f in F.f)); m.use_collapse_triangulate = True
    me = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; namen = [g.name for g in ob.vertex_groups]; G = Form()
    farben = me.color_attributes["Farbe"].data; uv = me.uv_layers["Werte"].data; glanz = {l.vertex_index: uv[l.index].uv[1] for l in me.loops}
    for v in me.vertices:
        gew = {namen[g.group]: g.weight for g in v.groups if g.weight > .004}; x = sum(gew.values()) or 1
        G.p.append(v.co.copy()); G.c.append(tuple(farben[v.index].color)[:3]); G.m.append(glanz.get(v.index, 0)); G.w.append({k: g / x for k, g in gew.items()})
    G.f = [tuple(f.vertices) for f in me.polygons]
    bpy.data.objects.remove(ob); return G


def bauen():
    TEILE_.VORN[0] = 60; TEILE_.SPAR[0] = True
    G = Form()
    for t in ("Koerper", *WAHL):
        F = TEILE_.baue(t, WAHL.get(t)); n0 = len(G.p); vorher = sum(len(f) - 2 for f in F.f)
        F.c = [tuple(x * c[1] * 2 for x in ANSTRICH[min(int(c[0] * 16), 11)]) if c[2] == 0 else c for c in F.c]
        F = duenne(F, ZIEL[t]); G.p += F.p; G.c += F.c; G.m += F.m; G.w += F.w; G.f += [tuple(j + n0 for j in f) for f in F.f]
        print(t, vorher, "->", len(F.f), "Dreiecke")
    print("Zusammen", len(G.f))
    return G


# ---------------------------------------------------------------- Haltung
HAELT = {"hammer": 1.0, "beide": 0.0, "klinge": None, "gross": 1.0}
_setze = B.setze
# Am Gürtel: Griff links vorn, Klinge schräg nach hinten unten
GURT = (Vector((.215, -.13, 1.07)), Vector((.16, .80, -.58)).normalized())


@B.mischbar
def setze(ar, p):
    p = {**RUHE, **HAELT, **p}; p["lage"] = tuple(x * MASS for x in p["lage"])
    for s in "LR":
        f = p["fuss" + s]; p["fuss" + s] = (f[0] + .01, f[1] * MASS, f[2] * MASS, *f[3:])
        a = p["arm" + s]; p["arm" + s] = (a[0], a[1] + 3, a[2])
    _setze(ar, {**p, "hammer": 0, "gross": 1})
    P, K = ar.pose.bones, ar.data.bones; ruhe = {b.name: b.matrix_local.to_3x3() for b in K}; W = {}; O = {}
    def welt(n):
        if n not in W: W[n] = (welt(K[n].parent.name) if K[n].parent else Matrix.Identity(3)) @ ruhe[n] @ P[n].rotation_quaternion.to_matrix() @ ruhe[n].transposed()
        return W[n]
    def ort(n):
        if n not in O:
            e = K[n].parent; R = welt(e.name) if e else Matrix.Identity(3)
            O[n] = (ort(e.name) + R @ (K[n].head_local - e.head_local) if e else K[n].head_local) + R @ (ruhe[n] @ P[n].location)
        return O[n]
    if p["klinge"] is not None and p["hammer"] > 0:      # Die Hand dreht sich so, dass die Klinge genau dorthin zeigt
        kl = Vector(p["klinge"]).normalized(); arm = welt("unterarm.R") @ (K["hand.R"].head_local - K["unterarm.R"].head_local)
        quer = lambda v: (v - kl * v.dot(kl)).normalized(); u = min(max((abs(arm.normalized().dot(kl)) - .70) / .27, 0), 1)
        H = wende(-Y, -Z, kl, quer(arm) * (1 - u) + quer(welt("brust") @ -X) * u); P["hand.R"].rotation_quaternion = (ruhe["hand.R"].transposed() @ welt("unterarm.R").transposed() @ H @ ruhe["hand.R"]).to_quaternion(); W.pop("hand.R", None)
    g = P["griff"]; g.rotation_mode = "QUATERNION"; g.rotation_quaternion = (1, 0, 0, 0); g.location = (0, 0, 0); g.scale = (1, 1, 1)
    h = p["hammer"]
    if h < 1:
        hand, rh = welt("hand.R"), ruhe["griff"]; hier = ort("hand.R") + hand @ (K["griff"].head_local - K["hand.R"].head_local)
        hf = welt("huefte"); da = ort("huefte") + hf @ (GURT[0] - K["huefte"].head_local); R = hf @ wende(-Y, X, GURT[1], X); u = h * h * (3 - 2 * h)
        R = R.to_quaternion().slerp(hand.to_quaternion(), u).to_matrix()
        g.rotation_quaternion = (rh.transposed() @ hand.transposed() @ R @ rh).to_quaternion(); g.location = rh.transposed() @ (hand.transposed() @ (da.lerp(hier, u) - hier))


# ---------------------------------------------------------------- Bewegungen
def G(**x): return {**_G(), **HAELT, "dreh": (9, 0, -24), "armL": (36, 13, -8), "ellL": 82, "armR": (16, 17, 0), "ellR": 72, "klinge": (-.10, -.72, .69), "braue": 9, "lid": 4, **x}
def FL(**x): return {**_F(), **HAELT, "armL": (40, 44, 0), "ellL": 50, "armR": (24, 46, 0), "ellR": 50, "klinge": (-.45, -.62, .62), "braue": 8, **x}
ZORN = {"braue": 17, "lid": 3, "mund": .28}


def stehen(t):
    """Standbein rechts: Hüfte dort hoch, Schulter dort tief, linke Faust in der Hüfte, Schwert ruhig nach vorn unten.
    Der Atem kommt aus der Brust, Schultern, Arm und Klinge folgen später. Langsames Wiegen über dem Standbein."""
    a = lambda spaet=0: SIN(t, .05 * SIN(t, -spaet) - spaet); w = lambda spaet=0: SIN(t, .30 - spaet)
    return {**HAELT, "lage": (-.080 + .010 * w(), .02, -.018 + .005 * a()), "dreh": (1, 8 + .9 * w(), -24 + .8 * w(.04)), "bauch": (-2 - .5 * a(), -7 - .5 * w(.04), 5), "brust": (-4 - 1.7 * a(.02), -9 - .5 * w(.08), 9),
            "hals": (1 + .4 * a(.06), 3, 3), "kopf": (1 + 1.0 * a(.10), 4 - .5 * w(.12), 7 + 2.5 * w(.2)), "fussL": (.045, .19, 0, 0), "fussR": (-.030, -.06, 0, 0),
            "armL": (-49.1 + 1.2 * a(.07), -22.2, -84.2 + 1.0 * a(.07)), "ellL": 96.8 + .8 * a(.09), "armR": (-2 + 1.6 * a(.07), 4 + 1.0 * a(.05), 0), "ellR": 18 - 2.2 * a(.10),
            "klinge": (-.10 + .02 * w(.15), -.72, -.62 + .022 * a(.14)), "braue": 3, "lid": 46 * max(0, 1 - abs(t - .62) / .03)}


ST = {**RUHE, **stehen(0)}


def rand(h, z, n, ab=9):
    """Klingt in die Grundhaltung aus. Den Anfang übernimmt die Trägheit im Spiel (src/bild/traegheit.ts)."""
    return h if z <= n - ab else {**RUHE, **HAELT, **h, "mit": (ST, 1 - B.sanft((z - n + ab) / ab))} if z < n else ST


def zeit(f, alt, neu, luft=False, **fest):
    """Tildas Bewegung auf Sojinas Zeiten dehnen: Stützstellen (Einzelbild alt -> neu), die letzte ist die Dauer."""
    def g(t):
        z = t * neu[-1]; h = f(1)
        for a0, a1, b0, b1 in zip(alt, alt[1:], neu, neu[1:]):
            if z <= b1: h = f((a0 + (a1 - a0) * (z - b0) / (b1 - b0)) / alt[-1]); break
        h = {**HAELT, **RUHE, **h, "gross": 1.0, "hammer": 1.0, "klinge": None, **fest}
        return h if luft else rand(h, z, neu[-1])
    return g


def eigen(n, *tab, luft=False):
    """Haltungen an festen Einzelbildern. Steht am Ende ST, gleitet die vorletzte Haltung die ganze Zeit dorthin."""
    ab = n - tab[-2][0] if tab[-1][1] is ST else 9; heim = tab[-1][1] is ST
    if heim: tab = tab[:-1]
    f = folge(n, *((z, {**HAELT, **h}, a) for z, h, a in tab)); return f if luft and not heim else lambda t: rand(f(t), t * n, n, ab)


S = lambda f, a, k, e, a1, k1, e1, **x: zeit(f, (0, a, a + k, a + k + e), (0, a1, a1 + k1, a1 + k1 + e1), **x)
W = lambda f, a, k, e, a1, k1, e1, **x: zeit(f, (0, 7, a, a + k, a + k + e), (0, 7, a1, a1 + k1, a1 + k1 + e1), **x)
def leer(f, **x): return lambda t: {**HAELT, **f(t), "hammer": 0.0, "beide": 0.0, "klinge": None, "gross": 1.0, **x}
def traegt(f, **x): return lambda t: {**HAELT, **f(t), "hammer": 1.0, "gross": 1.0, "beide": 0.0, "klinge": (-.45, .62, .45), **x}


# Beide Gangarten: Bei t = 0 setzt der linke Fuß vorn auf. Dann ist die linke Hüfte vorn (dreh -) und die linke Schulter hinten (brust +).
# Die Hüfte steht über dem Standbein und ist dort hoch. Arme kommen etwas später, Unterarm und Hand noch später.
# Der Standfuß läuft gleichmäßig nach hinten, sein Tempo passt zu `geht` und `rennt` in src/bild/figur.ts, sonst rutscht er.
def beine(tab, stand, vorn, weg, spur, x):
    """Fußbahnen. `stand`: Anteil der Runde am Boden, `weg`: Meter je Runde, `tab`: Schwungphase."""
    v = weg / MASS; ende = vorn - v * stand
    punkte = [(0, (vorn, .02, -16)), (.06, (vorn - v * .06, 0, 0)), (stand * .5, (vorn - v * stand * .5, 0, 0)), (stand * .78, (vorn - v * stand * .78, .012, 10)), (stand, (ende, .085, 42)), *tab]
    return lambda q, s: (lambda k: (spur - s * x * MASS * .5, k[0], max(k[1], 0), k[2]))(B.kurve(punkte, q))


def rennen(t):
    c = lambda spaet=0: COS(t, -.02 - spaet); x = .012 * SIN(t, .02); hoch = lambda ph: math.cos(4 * math.pi * (t - ph))
    f = beine([(.42, (-.62, .46, 88)), (.60, (-.10, .56, 60)), (.76, (.38, .42, 8)), (.90, (.50, .16, -14))], .28, .36, 3.9, -.045, x)
    return {**HAELT, "geradeaus": 1.0, "lage": (x, -.04, -.075 + .050 * hoch(.42)), "dreh": (15 + 2 * hoch(.16), -5 * SIN(t, .06), -13 * c()), "bauch": (4, 2 * SIN(t, .04), 9 * c(.02)), "brust": (3 + 2 * hoch(.20), 3 * SIN(t, .02), 20 * c(.04)),
            "hals": (-7, 0, -7 * c(.05)), "kopf": (-12 - 2 * hoch(.24), 0, -8 * c(.06)), "fussL": f(t, 1), "fussR": f(t + .5, -1),
            "armL": (-8 - 46 * c(.04), 6 + 4 * c(.04), -14), "ellL": 84 - 24 * c(.09), "armR": (-24 + 15 * c(.05), 12, 0), "ellR": 34 + 8 * c(.11), "klinge": (-.30 - .05 * c(.08), .88, .02 + .09 * hoch(.30)), "braue": 8, "mund": .06}


def gehen(t):
    c = lambda spaet=0: COS(t, -.01 - spaet); x = .026 * SIN(t, .0); hoch = lambda ph: math.cos(4 * math.pi * (t - ph))
    f = beine([(.60, (-.30, .17, 48)), (.74, (.06, .15, 22)), (.88, (.36, .08, -8))], .5, .36, 1.6, -.055, x)
    return {**HAELT, "geradeaus": 1.0, "lage": (x, 0, -.048 + .020 * hoch(.28)), "dreh": (3, -6 * SIN(t, -.01), -9 * c()), "bauch": (-1, 3 * SIN(t, -.03), 6 * c(.02)), "brust": (-3 + 1 * hoch(.12), 5 * SIN(t, -.05), 12 * c(.04)),
            "hals": (0, -1 * SIN(t, -.06), -4 * c(.05)), "kopf": (0 - 1.2 * hoch(.18), -2 * SIN(t, -.08), -5 * c(.06)), "fussL": f(t, 1), "fussR": f(t + .5, -1),
            "armL": (1 - 25 * c(.05), 3, -6), "ellL": 24 - 13 * c(.11), "handL": (-7 * c(.17), 0, 0), "armR": (0 + 11 * c(.05), 5, 0), "ellR": 22 + 5 * c(.11), "klinge": (-.16, -.72, -.58 + .05 * hoch(.34)), "braue": 4}


# Schneller Schnitt aus dem Handgelenk, Bild 5
leicht = eigen(18, (0, G(), ""), (2, G(dreh=(6, 0, -40), brust=(0, 0, -14), armR=(34, 40, 0), ellR=112, klinge=(-.55, .30, .80)), "aus"),
    (5, G(lage=(0, -.12, -.15), dreh=(14, 0, 22), brust=(5, 0, 20), kopf=(-10, 0, -28), armR=(80, 8, 0), ellR=24, klinge=(.05, -.92, .32), armL=(-26, 34, 0), ellL=70, fussL=(.07, .32, 0, 0), fussR=(.07, -.32, 0, 36), **ZORN), "zu"),
    (8, G(lage=(0, -.12, -.15), dreh=(15, 0, 28), brust=(5, 0, 24), kopf=(-10, 0, -34), armR=(66, 0, 0), ellR=26, klinge=(.42, -.86, -.12), armL=(-28, 36, 0), ellL=70, fussL=(.07, .32, 0, 0), fussR=(.07, -.32, 0, 36), **ZORN), "aus"), (18, G(), ""))
# Rückhand von links nach rechts
nach = eigen(22, (0, G(lage=(0, -.10, -.15), dreh=(14, 0, 26), armR=(60, -4, 0), ellR=50, klinge=(.62, -.70, -.1)), ""),
    (2, G(lage=(0, -.08, -.18), dreh=(12, 0, 44), brust=(4, 0, 30), kopf=(-8, 0, -52), armR=(74, -28, 0), ellR=70, klinge=(.92, .10, .10), armL=(20, 40, 0), ellL=60), "aus"),
    (5, G(lage=(0, -.16, -.20), dreh=(14, 0, -6), brust=(6, 0, 0), kopf=(-9, 0, 4), armR=(88, 20, 0), ellR=8, klinge=(.0, -1, .04), armL=(-30, 50, 0), ellL=40, fussL=(.09, .38, 0, 0), fussR=(.09, -.32, 0, 38), **ZORN), "zu"),
    (9, G(lage=(0, -.15, -.20), dreh=(12, 0, -40), brust=(4, 0, -24), kopf=(-8, 0, 50), armR=(80, 70, 0), ellR=12, klinge=(-.90, -.30, .12), armL=(-36, 54, 0), ellL=40, fussL=(.09, .38, 0, 0), fussR=(.09, -.32, 0, 40), **ZORN), "aus"), (22, G(), ""))
# Tiefer Schwung knapp über dem Boden
tief = eigen(24, (0, G(lage=(0, .02, -.34), dreh=(24, 0, -20), kopf=(-24, 0, 8)), ""),
    (3, G(lage=(0, .05, -.44), dreh=(24, 0, -56), kopf=(-20, 0, 46), armR=(20, 80, 0), ellR=40, klinge=(-.86, .45, -.05), fussL=(.12, .26, 0, 0), fussR=(.12, -.26, 0, 20)), "aus"),
    (6, G(lage=(0, -.08, -.48), dreh=(34, 0, 4), bauch=(10, 0, 0), kopf=(-32, 0, -8), armR=(60, 14, 0), ellR=6, klinge=(-.04, -.98, -.12), armL=(-40, 50, 0), ellL=30, fussL=(.12, .40, 0, 0), fussR=(.12, -.32, 0, 40), **ZORN), "zu"),
    (10, G(lage=(0, -.08, -.48), dreh=(34, 0, 44), bauch=(10, 0, 0), kopf=(-30, 0, -46), armR=(54, -20, 0), ellR=14, klinge=(.86, -.44, -.12), armL=(-44, 54, 0), ellL=30, fussL=(.12, .40, 0, 0), fussR=(.12, -.32, 0, 42), **ZORN), "aus"), (24, G(), ""))
# Stich im Ausfallschritt: waagerecht, Arm und Klinge eine Linie
def STICH(**x): return G(**{**dict(lage=(0, -.24, -.30), dreh=(16, 0, 46), brust=(4, 0, 28), hals=(0, 0, -24), kopf=(-10, 0, -44), armR=(92, 26, 0), ellR=2, klinge=(0, -1, .02), armL=(-50, 60, 0), ellL=16, fussL=(.05, .56, 0, 0), fussR=(.05, -.50, 0, 46)), **ZORN, **x})
AUSHOLEN = dict(lage=(0, .12, -.28), dreh=(4, 0, -62), brust=(0, 0, -24), hals=(0, 0, 24), kopf=(-4, 0, 58), armR=(24, 58, 0), ellR=118, klinge=(0, -1, .02), armL=(82, 0, 0), ellL=14, fussL=(.08, .30, 0, 0), fussR=(.10, -.36, 0, 6), braue=14, lid=12)
lauf = eigen(32, (0, G(dreh=(20, 0, 0)), ""), (4, G(**{**AUSHOLEN, "lage": (0, 0, -.22)}), "aus"), (7, STICH(), "zu"), (15, STICH(), ""), (22, G(lage=(0, -.10, -.22), dreh=(14, 0, 10), fussL=(.07, .34, 0, 0)), ""), (32, G(), ""))
lhinten = eigen(27, (0, FL(), ""), (5, FL(dreh=(16, 0, 20), kopf=(-8, 0, -20), armR=(70, -10, 0), ellR=100, klinge=(.1, .6, .6)), "aus"),
    (8, FL(dreh=(14, 0, -70), brust=(0, 0, -30), kopf=(-6, 0, -40), armR=(66, 96, 0), ellR=4, klinge=(-.02, 1, .0), armL=(70, 30, 0), ellL=40, fussL=(.03, .30, .40, 20, 1), fussR=(.03, -.36, .20, 50, 1), **ZORN), "zu"),
    (12, FL(dreh=(14, 0, -72), brust=(0, 0, -30), kopf=(-6, 0, -40), armR=(66, 96, 0), ellR=6, klinge=(-.02, 1, .04), armL=(70, 30, 0), ellL=40, fussL=(.03, .30, .40, 20, 1), fussR=(.03, -.36, .20, 50, 1), **ZORN), ""), (27, FL(), ""), luft=True)

# Schwert voran: Bild 16 ist der Aufprall, die Klinge steckt im Boden
SPITZE = dict(lage=(0, 0, .04), dreh=(8, 0, 0), bauch=(6, 0, 0), brust=(10, 0, 0), kopf=(24, 0, 0), armR=(66, -14, 0), ellR=50, klinge=(.0, -.04, -1), beide=1, fussL=(.06, -.02, .50, 60, 1), fussR=(.06, -.18, .40, 66, 1))
KNIET = dict(lage=(0, -.02, -.52), dreh=(22, 0, 0), bauch=(12, 0, 0), brust=(12, 0, 0), kopf=(10, 0, 0), armR=(62, -10, 0), ellR=34, klinge=(.0, -.06, -1), beide=1, fussL=(.10, .30, 0, 0), fussR=(.10, -.34, 0, 50))
ltief = eigen(38, (0, FL(), ""), (8, FL(lage=(0, .04, .08), dreh=(-10, 0, 0), brust=(-14, 0, 0), kopf=(20, 0, 0), armR=(150, -6, 0), ellR=70, klinge=(0, -.10, -1), beide=1, fussL=(.05, .16, .62, 20, 1), fussR=(.05, .04, .54, 30, 1), braue=16, lid=10), "aus"),
    (10, FL(**SPITZE, **ZORN), "zu"), (16, FL(**SPITZE, **ZORN), ""), (17, G(**KNIET, **ZORN), ""), (27, G(**{**KNIET, "kopf": (-16, 0, 0)}), ""), (38, ST, ""), luft=True)
# Kronenschlag: Überschlag, Krone voran hinunter, nach dem Aufprall abrollen
def KOPF(d, **x): return FL(**{**dict(dreh=(d, 0, 0), bauch=(4, 0, 0), brust=(4, 0, 0), kopf=(4, 0, 0), armL=(-26, 30, 0), ellL=8, armR=(-26, 34, 0), ellR=8, klinge=None, handR=(0, 0, 0), fussL=(.02, .02, .10, 56, 1), fussR=(.02, -.06, .04, 60, 1)), **x})
sturz = eigen(44, (0, FL(), ""), (8, KOPF(96, lage=(0, 0, .16), bauch=(24, 0, 0), brust=(16, 0, 0), fussL=(.05, .26, .60, 10, 1), fussR=(.05, .20, .54, 16, 1), armL=(60, 30, 0), ellL=80, armR=(30, 40, 0), ellR=60), "aus"),
    (12, KOPF(172, lage=(0, 0, .10), **ZORN), "zu"), (18, KOPF(172, lage=(0, 0, .10), **ZORN), ""), (20, KOPF(178, lage=(0, 0, -.12), bauch=(14, 0, 0), fussL=(.12, .16, .30, 40, 1), fussR=(.12, -.10, .24, 50, 1), **ZORN), ""),
    (30, KOPF(330, lage=(0, .06, -.50), bauch=(30, 0, 0), brust=(16, 0, 0), kopf=(10, 0, 0), armL=(50, 40, 0), ellL=50, armR=(20, 50, 0), ellR=40, fussL=(.10, .34, .44, 0, 1), fussR=(.10, .22, .40, 0, 1)), ""),
    (35, G(lage=(0, .02, -.40), dreh=(380, 0, -10), kopf=(-20, 0, 6), fussL=(.10, .22, 0, 0), fussR=(.10, -.22, 0, 16)), ""), (44, G(dreh=(369, 0, -24)), ""), luft=True)

# Konterhaltung: Klinge senkrecht vor dem Gesicht bis Bild 25, ohne Treffer senkt sie bis 43. Ab 44 folgt der Gegenschlag, er trifft in Bild 50
WACHT = dict(lage=(0, .05, -.20), dreh=(2, 0, -34), brust=(-2, 0, 0), hals=(0, 0, 10), kopf=(-3, 0, 24), armR=(62, -8, 0), ellR=84, klinge=(.16, -.10, 1), armL=(64, 0, 0), ellL=84, fussL=(.08, .22, 0, 0), fussR=(.10, -.28, 0, 0), braue=8, lid=16)
sstand = eigen(75, (0, G(), ""), (4, G(**WACHT), "aus"), (25, G(**{**WACHT, "lage": (0, .05, -.22)}), ""), (43, G(), ""),
    (44, G(**{**WACHT, "dreh": (0, 0, -70), "brust": (0, 0, -30), "kopf": (-4, 0, 66), "armR": (70, 90, 0), "ellR": 50, "klinge": (-.70, .70, .12)}), ""),
    (48, G(**{**WACHT, "dreh": (0, 0, -76), "brust": (0, 0, -32), "kopf": (-4, 0, 70), "armR": (70, 94, 0), "ellR": 54, "klinge": (-.50, .85, .12)}), ""),
    (51, G(lage=(0, -.18, -.26), dreh=(16, 0, 14), brust=(6, 0, 20), kopf=(-10, 0, -20), armR=(92, 24, 0), ellR=6, klinge=(-.05, -1, .02), armL=(-40, 50, 0), ellL=30, fussL=(.10, .46, 0, 0), fussR=(.10, -.38, 0, 44), **WUT), "zu"),
    (55, G(lage=(0, -.18, -.26), dreh=(16, 0, 66), brust=(6, 0, 40), kopf=(-10, 0, -74), armR=(92, -14, 0), ellR=18, klinge=(.94, -.20, .0), armL=(-44, 54, 0), ellL=30, fussL=(.10, .46, 0, 0), fussR=(.10, -.38, 0, 48), **WUT), "aus"),
    (64, G(lage=(0, -.12, -.22), dreh=(14, 0, 60), brust=(5, 0, 34), kopf=(-9, 0, -64), armR=(70, -10, 0), ellR=26, klinge=(.90, -.20, -.20), fussL=(.09, .38, 0, 0), fussR=(.09, -.32, 0, 40)), ""), (75, ST, ""))
sseite = eigen(48, (0, G(), ""), (8, G(**AUSHOLEN), "aus"), (12, STICH(), "zu"), (21, STICH(lage=(0, -.26, -.32)), ""), (32, STICH(lage=(0, -.20, -.28), ellR=20, braue=8, mund=0), ""), (48, ST, ""))


def shoch(t):
    """Drehender Aufwärtshieb: zwei Umdrehungen, die Klinge steigt dabei von unten nach oben."""
    z = t * 37
    h = folge(37, (0, FL(), ""), (7, FL(lage=(0, .02, -.20), dreh=(22, 0, -50), kopf=(-26, 0, 30), armR=(10, 70, 0), ellR=30, klinge=(-.80, -.20, -.55), armL=(30, 50, 0), ellL=60, fussL=(.07, .20, .44, 0, 1), fussR=(.07, .0, .38, 10, 1), braue=14), "aus"),
        (10, FL(lage=(0, 0, .04), dreh=(4, 0, -20), kopf=(-20, 0, 0), armR=(76, 80, 0), ellR=6, klinge=(-.96, -.10, .24), armL=(50, 80, 0), ellL=20, fussL=(.03, .04, .06, 60, 1), fussR=(.03, .10, .36, 50, 1), **ZORN), "zu"),
        (23, FL(lage=(0, 0, .04), dreh=(-4, 0, 0), brust=(-8, 0, 0), kopf=(-24, 0, 0), armR=(170, 16, 0), ellR=6, klinge=(-.20, -.10, 1), armL=(20, 70, 0), ellL=20, fussL=(.03, .02, .02, 62, 1), fussR=(.03, .08, .30, 56, 1), **ZORN), ""), (37, FL(), ""))(t)
    dreht(h, 720 * (1 - (1 - min(max((z - 7) / 19, 0), 1)) ** 1.4)); return h


def dreht(h, w):
    """Ganze Drehung. Die Klinge ist im Raum der Welt angegeben und muss mit."""
    d = h["dreh"]; h["dreh"] = (d[0], d[1], d[2] + w); h["kreis"] = w
    if h.get("klinge") is not None: h["klinge"] = tuple(rz(w) @ Vector(h["klinge"]))


def stief(t):
    """Schwertwirbel: zwei volle Drehungen, Klinge weit draußen."""
    z = t * 50; K = dict(lage=(0, .02, -.18), bauch=(3, 0, 0), brust=(2, 0, 0), fussL=(.11, .08, 0, 6), fussR=(.11, -.08, 0, 6), braue=15)
    AUS = dict(kopf=(-6, 0, 0), armR=(80, 78, 0), ellR=4, klinge=(-1, -.16, .05), armL=(60, 84, 0), ellL=14)
    h = folge(50, (0, G(), ""), (6, G(**K, dreh=(6, 0, -60), kopf=(-5, 0, 44), armR=(60, 70, 0), ellR=60, klinge=(-.6, .75, .1), armL=(70, 20, 0), ellL=60), "aus"), (9, G(**K, **AUS, dreh=(6, 0, -10)), "zu"), (30, G(**K, **AUS, dreh=(4, 0, 0)), ""), (50, G(), ""))(t)
    dreht(h, 720 * (1 - (1 - min(max((z - 7) / 25, 0), 1)) ** 1.3)); return rand(h, z, 50)


# Geisterritter: Schwert zum Himmel, in Bild 28 der Befehl nach vorn
RUF = dict(lage=(0, 0, .0), dreh=(-6, 0, -16), bauch=(-4, 0, 0), brust=(-10, 0, 0), kopf=(-26, 0, 8), armR=(176, 6, 0), ellR=4, klinge=(-.02, -.04, 1), armL=(-20, 46, 0), ellL=30, fussL=(.08, .14, 0, 0), fussR=(.08, -.14, 0, 6), braue=10, lid=4)
BEFEHL = dict(lage=(0, -.12, -.16), dreh=(8, 0, 30), brust=(2, 0, 20), kopf=(-6, 0, -34), armR=(94, 14, 0), ellR=2, klinge=(-.02, -1, .06), armL=(-30, 54, 0), ellL=30, fussL=(.08, .36, 0, 0), fussR=(.08, -.30, 0, 24), braue=18, lid=2, mund=1)
super_ = eigen(53, (0, G(), ""), (5, G(lage=(0, .04, -.24), dreh=(16, 0, -30), kopf=(-10, 0, 14), armR=(10, 40, 0), ellR=60, klinge=(-.5, -.4, -.6)), "aus"), (12, G(**RUF), "aus"), (24, G(**{**RUF, "lage": (0, 0, .03), "fussL": (.08, .14, 0, 14), "fussR": (.08, -.14, 0, 20)}), ""),
    (28, G(**BEFEHL), "zu"), (42, G(**{**BEFEHL, "mund": .3}), ""), (53, ST, ""))


def sieg(t):
    """Schwert zum Gruß vor dem Gesicht, dann hoch in die Luft."""
    a = SIN(t); u = min(1, max(0, .5 - .9 * COS(t) + .1)); u = u * u * (3 - 2 * u)
    GRUSS = {**ST, "dreh": (0, 0, -16), "kopf": (6, 0, 6), "armR": (58, -8, 0), "ellR": 92, "klinge": (.05, -.08, 1), "armL": (-8, 26, 30), "ellL": 62, "lid": 30}
    HOCH = {**ST, "dreh": (-4, 0, -18), "brust": (-10, 0, 4), "kopf": (-14, 0, 8), "armR": (172, 14, 0), "ellR": 6, "klinge": (-.16, -.04, 1), "armL": (-8, 26, 30), "ellL": 62, "braue": -4, "mund": .35, "lid": 0}
    return {**weich(GRUSS, HOCH, u), "lage": (0, 0, -.02 + .008 * a)}


def landen(t):
    TI = {**RUHE, **HAELT, **B.TIEF, "armL": (40, 40, 0), "ellL": 30, "armR": (-10, 50, 0), "ellR": 30, "klinge": (-.6, .70, .15)}
    return TI if t < .30 else {**TI, "mit": (ST, 1 - B.sanft((t - .30) / .70))}


KAMPF = (("leicht", leicht, 18), ("nach", nach, 22), ("seite", S(B.seite, 6, 4, 14, 7, 4, 16), 27), ("hoch", S(B.hoch, 5, 5, 13, 6, 5, 15), 26), ("tief", tief, 24), ("lauf", lauf, 32),
         ("lneutral", S(B.lneutral, 6, 10, 8, 6, 10, 10, luft=True), 26), ("lvorn", S(B.lvorn, 7, 5, 13, 8, 5, 14, luft=True), 27), ("lhinten", lhinten, 27), ("lhoch", S(B.lhoch, 5, 6, 13, 6, 6, 14, luft=True), 26), ("ltief", ltief, 38),
         ("wseite", W(B.wseite, 13, 4, 24, 15, 4, 26), 45), ("whoch", W(B.whoch, 13, 6, 25, 14, 6, 26), 46), ("wtief", W(B.wtief, 11, 5, 24, 13, 5, 26), 44), ("getroffen", traegt(B.getroffen), 20), ("liegen", leer(B.liegen), 26))
SPEZIAL = (("sturz", sturz, 44), ("super", super_, 53), ("sstand", sstand, 75), ("sseite", sseite, 48), ("shoch", shoch, 37), ("stief", stief, 50))
wurf = lambda f, a, e, a1, e1: leer(zeit(f, (0, a, a + e), (0, a1, a1 + e1), luft=True))
ABWEHR = (("rolle", leer(B.rolle), 31), ("ausweichen", traegt(B.ausweichen), 26), ("luftweichen", traegt(B.luftweichen), 44), ("greifen", leer(B.greifen), 34), ("stossen", leer(B.stossen), 12),
          ("wurfvorn", wurf(B.wurfvorn, 13, 16, 14, 16), 30), ("wurfzurueck", wurf(B.wurfzurueck, 16, 17, 17, 17), 34), ("wurfhoch", wurf(B.wurfhoch, 14, 18, 15, 17), 32), ("wurftief", wurf(B.wurftief, 17, 16, 18, 14), 32))
ABWEHR_KREIS = (("schild", traegt(B.schild, klinge=(.55, -.25, .80), armR=(70, 0, 0), ellR=70), 60), ("halten", leer(B.halten), 40), ("gehalten", leer(B.gehalten), 18), ("benommen", leer(B.benommen), 54))
TRIFFT = dict(super=28, leicht=5, nach=5, seite=7, hoch=6, tief=6, lauf=7, lneutral=9, lvorn=8, lhinten=8, lhoch=6, ltief=16, sturz=18, wseite=15, whoch=14, wtief=14, getroffen=2, liegen=3, sstand=50, sseite=12, shoch=12, stief=12,
              rolle=12, ausweichen=5, luftweichen=8, greifen=7, stossen=3, wurfvorn=14, wurfzurueck=17, wurfhoch=15, wurftief=18)
_taumeln = B.taumeln
ALLE = (("stehen", stehen, 96, True), ("gehen", gehen, 28, True), ("rennen", rennen, 20, True), ("absprung", lambda t: {**RUHE, **HAELT, **B.HOCKE, "klinge": (-.5, .7, .1), "mit": (ST, B.sanft(t * 1.5))}, 5, False),
        ("steigen", traegt(B.steigen, armR=(-10, 46, 0), ellR=20, klinge=(-.55, .30, -.70)), 12, True), ("gipfel", traegt(B.gipfel, klinge=(-.70, .20, .10)), 12, True), ("fallen", traegt(B.fallen), 14, True), ("landen", landen, 18, False), ("salto", leer(B.salto), 16, False),
        ("wenden", traegt(B.wenden), 4, True), ("haengen", leer(B.haengen), 60, True), ("hochziehen", leer(B.hochziehen), 17, False), ("taumeln", leer(_taumeln), 24, True), ("sieg", sieg, 120, True),
        *((n, f, d, False) for n, f, d in KAMPF + ABWEHR + SPEZIAL), *((n, f, d, True) for n, f, d in ABWEHR_KREIS))
for n in ("ALLE", "KAMPF", "ABWEHR", "ABWEHR_KREIS", "SPEZIAL", "TRIFFT", "sieg", "setze"): setattr(B, n, globals()[n])
B.taumeln = leer(_taumeln)


def alle(ar):
    bpy.context.scene.render.fps = B.BPS; ar.animation_data_create()
    bewegt = [pb for pb in ar.pose.bones if not pb.name.startswith(WEICHES)]
    for name, f, n, kreis in ALLE:
        act = bpy.data.actions.new(name); act.use_fake_user = True; ar.animation_data.action = act; vorher = {}
        for i in range(n + 1):
            setze(ar, f(i / n if not kreis else (i / n) % 1))
            for pb in bewegt:
                q = pb.rotation_quaternion
                if pb.name in vorher and vorher[pb.name].dot(q) < 0: pb.rotation_quaternion = q = -q
                vorher[pb.name] = q.copy(); pb.keyframe_insert("rotation_quaternion", frame=i)
            for k in ("huefte", "oberarm.L", "oberarm.R", "griff"): ar.pose.bones[k].keyframe_insert("location", frame=i)
            ar.pose.bones["mund"].keyframe_insert("scale", frame=i)
    ar.animation_data.action = bpy.data.actions["stehen"]


if __name__ == "__main__":
    leeren(); ob = bauen().netz("Sojina_Netz", kante=60, schatten=.20, strahlen=48)
    tilda.GELENKE = GELENKE; ar = tilda.skelett(ob); ar.name = "Sojina"
    if "export" in sys.argv: alle(ar); ausgeben("sojina", animation=True)
    if "bilder" in sys.argv:
        ar.animation_data_clear(); studio(620, 900, 24); b = Form(); b.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80")); b.netz("Boden", strahlen=1); setze(ar, stehen(0)); namen = []
        for n, auge, ziel, brenn in (("vorn", (0, -6.0, 1.2), 1.0, 78), ("schraeg", (-3.6, -4.6, 1.6), 1.0, 78), ("hinten", (3.4, 4.6, 1.7), 1.0, 78), ("k1", (-.9, -2.6, 1.8), 1.68, 150), ("k2", (-2.6, -.5, 1.8), 1.68, 150)): kamera(auge, (0, 0, ziel), brenn); bild(n); namen.append(n)
        bogen(namen, "sojina_spiel", 5)
    if "kampf" in sys.argv: ar.animation_data_clear(); B.pruefen_kampf(ar, sys.argv[sys.argv.index("kampf") + 1:] or None)
