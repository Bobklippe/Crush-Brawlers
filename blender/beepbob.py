"""Beepbob fürs Spiel: die gewählte Mischung K als ein Modell mit echten Farben, dazu alle Bewegungen.

Aufruf mit dem Python von Blender: python blender/beepbob.py export | bilder | kampf [Namen]
Formen aus papakai_teile.py und papakai_ausruestung.py. Die Bewegungen bauen auf tilda_bewegung.py auf: Zahlen in Tildas Maßen,
`setze` rechnet sie auf den großen Anzug um. Das Schwert liegt in der linken Hand, die Kanone sitzt am rechten Unterarm.
Flügel, Düsen und Mündungslicht bewegt das Spiel selbst (src/bild/exo.ts). Zeiten wie KAI_ANGRIFFE in src/regeln/angriffe.ts.
"""
import papakai_ausruestung as T
import tilda
from papakai_teile import *
import tilda_bewegung as B
import handgelenk
from tilda_bewegung import RUHE, SIN, COS, folge, weich, rx, ry, rz

ANSTRICH = [farbe(h) for h in ('#54575b', '#3a3d41', '#222529', '#17191c', '#8f8b84', '#3a3733', '#121316', '#8d9196', '#12d8c6', '#d6fff8', '#08090b', '#063f3c')]
GELENKE = {n: v for n, v in GELENKE.items() if n != "kugel" and not (n[:2] in FAECHER and n[2] in "12")}
for q, s in ((1, ".L"), (-1, ".R")):
    GELENKE["lid" + s] = ((q * .055, -.06, 2.09), (q * .055, -.14, 2.09), "kopf")
    GELENKE["braue" + s] = ((q * .064, -.125, 2.078), (q * .064, -.175, 2.078), "kopf")
GELENKE["mund"] = ((0, -.12, 1.98), (0, -.18, 1.98), "kopf")
GELENKE["hammer"] = ((.157, .2, 1.3), (-.235, .2, 1.8), "brust")      # nur für tilda_bewegung.setze, trägt nichts
B.TIEFE, B.ABSTAND = 2.30, .40
MASS = 1.22
AUSGEHOLT = 8


def bauen():
    """Alle Teile zu einem Netz. Aus Farbplätzen werden Farben, die Augen hängen an den Brauen und blicken so zornig oder erschrocken."""
    G = Form()
    for t in ("Anzug", *T.TEILE):
        F = T.baue(t, "K"); n0 = len(G.p); neu = {}
        for i, (p, c, m, w) in enumerate(zip(F.p, F.c, F.m, F.w)):
            if "kugel" in w or "muendung" in w: continue
            slot = min(int(c[0] * 16), 11); hell = c[1] * 2; p = Vector(p)
            if t == "Helm" and slot == ENERGIE and abs(p.x) > .015 and p.z < 2.125 and p.y < -.06: w = {"braue.L" if p.x > 0 else "braue.R": 1}
            # Unten rußig, oben blank: Das Metall bekommt Tiefe
            tief = 1 if m == LICHT else .74 + .30 * min(1, max(0, p.z / 1.9))
            neu[i] = len(G.p); G.p.append(p); G.c.append(tuple(x * hell * tief for x in ANSTRICH[slot])); G.m.append(m); G.w.append(w)
        G.f += [tuple(neu[j] for j in f) for f in F.f if all(j in neu for j in f)]
        print(t, len(G.p) - n0, "Punkte")
    G.schlauch([(0, .012, 1.86), (0, .006, 1.93), (0, 0, 1.99)], [.066, .062, .056], tuple(x * 1.2 for x in ANSTRICH[RAHMEN]), 12, GLANZ, {"hals": 1})
    return G


# ---------------------------------------------------------------- Haltung
KRALLE = {"hammer": 1.0, "beide": 0.0, "klinge": None, "zielt": 0.0, "wohin": (0, -1, 0)}
_setze = B.setze


def gross(p):
    p = {**RUHE, **KRALLE, **p}
    p["lage"] = tuple(x * MASS for x in p["lage"])
    for s in "LR":
        f = p["fuss" + s]; p["fuss" + s] = (f[0] + .03, f[1] * MASS, f[2] * MASS, *f[3:])
        a = p["arm" + s]; p["arm" + s] = (a[0], a[1] + (10 if abs(a[0]) < 80 else 4), a[2])
    return p


@B.mischbar
def setze(ar, p):
    p = gross(p); _setze(ar, {**p, "hammer": 0})
    P, K = ar.pose.bones, ar.data.bones; ruhe = {b.name: b.matrix_local.to_3x3() for b in K}; W = {}
    def welt(n):
        if n not in W:
            e = welt(K[n].parent.name) if K[n].parent else Matrix.Identity(3)
            W[n] = e @ ruhe[n] @ P[n].rotation_quaternion.to_matrix() @ ruhe[n].transposed()
        return W[n]
    def stelle(n, M):
        e = welt(K[n].parent.name); P[n].rotation_quaternion = (ruhe[n].transposed() @ e.transposed() @ M @ ruhe[n]).to_quaternion(); W[n] = M
    def rahmen(d, h): d = Vector(d).normalized(); h = Vector(h); h = (h - d * h.dot(d)).normalized(); return Matrix((d, h, d.cross(h))).transposed()
    if p["zielt"] > 0:      # Unterarm mit der Kanone genau in diese Richtung
        ziel = rahmen(p["wohin"], X) @ rahmen(UNTERARM, X).transposed(); hand = welt("unterarm.R").transposed() @ welt("hand.R")
        M = welt("unterarm.R").to_quaternion().slerp(ziel.to_quaternion(), p["zielt"]).to_matrix(); stelle("unterarm.R", M); W.pop("hand.R"); stelle("hand.R", M @ Matrix.Identity(3).lerp(hand, 1 - p["zielt"]))
    P["griff"].rotation_mode = "QUATERNION"; P["griff"].rotation_quaternion = (1, 0, 0, 0)
    if p["klinge"] is not None:
        k = Vector(p["klinge"]).normalized(); stelle("griff", rahmen(k, Z if abs(k.z) < .9 else Y) @ rahmen(VOR, Z).transposed())
    P["griff"].location = (0, .10 * p["beide"], 0)
    P["griff"].scale = (max(min(1, p["hammer"] * 4), .001),) * 3
    P["klinge"].scale = (1, max(p["hammer"], .001), 1) if p["hammer"] > .05 else (.001,) * 3


# ---------------------------------------------------------------- Bewegungen
def stehen(t):
    """Steht wie ein Turm: Gewicht auf dem rechten Bein, Kanone schwer am Arm, Klinge ruht vorn unten. Atmet langsam, der Panzer sackt nach."""
    a = lambda spaet=0: SIN(t, .07 * SIN(t, -spaet) - spaet); w = lambda spaet=0: SIN(t, .3 - spaet)
    return {"lage": (-.050 + .010 * w(), .02, -.050 + .007 * a()), "dreh": (3, 5 + .7 * w(), -20), "bauch": (2 + .8 * a(.02), -4 - .4 * w(.05), 4), "brust": (5 - 2.2 * a(.04), -5 - .4 * w(.1), 9), "hals": (-4, 1, 2), "kopf": (-5 + 1.0 * a(.14), 3, 5 + 4 * w(.2)),
            "fussL": (.085, .21, 0, 0), "fussR": (.050, -.14, 0, 0), "armL": (2 + 1.6 * a(.10), 7 + 1.2 * a(.07), 0), "ellL": 24 + 2 * a(.15), "klinge": (.13, -.80, -.50 + .025 * a(.18)),
            "armR": (-4 + 1.6 * a(.10), 9 + 1.2 * a(.07), 0), "ellR": 34 - 2.4 * a(.16), "braue": 9}


ST = {**RUHE, **KRALLE, **stehen(0)}
def G(**x): return {**B.GARDE, **KRALLE, "lage": (0, 0, -.11), "dreh": (9, 0, -22), "armL": (30, 16, 0), "ellL": 62, "klinge": None, "armR": (4, 14, 0), "ellR": 76, "braue": 14, "lid": 0, **x}
def FLUG(**x): return {**B.FLUG(), **KRALLE, "armL": (40, 40, 0), "ellL": 50, "klinge": None, "armR": (30, 40, 0), "ellR": 60, **x}


def links(h):
    """Den Schwungarm nach links tauschen, der Körper bleibt."""
    h = dict(h)
    for k in ("arm", "ell", "hand"): h[k + "L"], h[k + "R"] = h[k + "R"], h[k + "L"]
    return h


def rand(h, z, n): return B.ausklang({**RUHE, **KRALLE, **h}, ST, z, n)


def zeit(f, alt, neu, wie=None, luft=False, **fest):
    """Tildas Bewegung auf Beepbobs Zeiten dehnen: Stützstellen (Einzelbild alt -> neu), die letzte ist die Dauer."""
    def g(t):
        z = t * neu[-1]; h = f(1)
        for a0, a1, b0, b1 in zip(alt, alt[1:], neu, neu[1:]):
            if z <= b1: h = f((a0 + (a1 - a0) * (z - b0) / (b1 - b0)) / alt[-1]); break
        h = {**RUHE, **h}
        if wie: h = wie(h)
        h = {**KRALLE, **h, "hammer": 1.0, **fest}
        return h if luft else rand(h, z, neu[-1])
    return g


S = lambda f, a, k, e, a1, k1, e1, **x: zeit(f, (0, a, a + k, a + k + e), (0, a1, a1 + k1, a1 + k1 + e1), **x)
W = lambda f, a, k, e, a1, k1, e1, **x: zeit(f, (0, 7, a, a + k, a + k + e), (0, AUSGEHOLT, a1, a1 + k1, a1 + k1 + e1), **x)
def leer(f, **x): return lambda t: B.auch(f(t), lambda h: {**KRALLE, **h, "hammer": 0.0, "beide": 0.0, **x})


def rennen(t):
    """Stürmt wie eine Dampfwalze: Jeder Schritt schlägt ein, der Körper sackt schnell durch und stemmt sich langsam hoch. Die Arme schleppen nach."""
    c = lambda spaet=0: COS(t, -.02 - spaet); x = .034 * SIN(t, .02); hoch = B.takt(t, (0, -.055), (.18, -.185), (.34, -.150), (.72, -.020), (.88, -.012)); stoss = lambda sp: B.takt(t - sp, (0, 0), (.16, 1), (.36, -.25), (.62, 0))
    f = B.beine([(.44, (-.58, .30, 74)), (.60, (-.20, .46, 66)), (.76, (.32, .42, 14)), (.90, (.50, .22, -18))], .30, .40, 4.2, .005, x, MASS, zehen=46)
    return {**KRALLE, "geradeaus": 1.0, "lage": (x, -.05, hoch), "dreh": (17 + 3 * stoss(0), -4 * SIN(t, .05), -12 * c()), "bauch": (4 + 3 * stoss(.02), 3 * SIN(t, .03), 8 * c(.03)), "brust": (5 + 5 * stoss(.03), 5 * SIN(t, .0), 19 * c(.05)),
            "hals": (-7, 0, -6 * c(.06)), "kopf": (-14 + 5 * stoss(.06), -3 * SIN(t, -.03), -8 * c(.07)), "fussL": f(t, 1), "fussR": f(t + .5, -1),
            "armL": (-16 - 24 * c(.08), 12 + 4 * stoss(.05), 0), "ellL": 40 - 12 * c(.13) + 6 * stoss(.07), "klinge": (.40, .84, .04 + .10 * stoss(.08)), "armR": (-10 + 34 * c(.08), 10 + 4 * stoss(.05), 0), "ellR": 66 + 14 * c(.13) + 7 * stoss(.07), "braue": 14}


def gehen(t):
    """Stapft: Fuß hebt sich, kracht flach auf, der ganze Panzer sackt nach und wiegt über das Standbein."""
    c = lambda spaet=0: COS(t, -.01 - spaet); x = .062 * SIN(t, .0); hoch = B.takt(t, (0, -.070), (.16, -.135), (.30, -.112), (.64, -.045), (.86, -.050)); stoss = lambda sp: B.takt(t - sp, (0, 0), (.15, 1), (.34, -.25), (.60, 0))
    f = B.beine([(.63, (-.30, .20, 34)), (.75, (.02, .27, 10)), (.86, (.33, .23, -12)), (.95, (.42, .10, -12))], .55, .42, 2.0, .010, x, MASS, heben=.07, zehen=30)
    return {**KRALLE, "geradeaus": 1.0, "lage": (x, -.01, hoch), "dreh": (5 + 2 * stoss(0), -4 * SIN(t, -.01), -9 * c()), "bauch": (2 + 2 * stoss(.02), 4 * SIN(t, -.04), 6 * c(.03)), "brust": (4 + 4 * stoss(.03), 6 * SIN(t, -.07), 13 * c(.05)),
            "hals": (-4, -2 * SIN(t, -.08), -4 * c(.06)), "kopf": (-7 + 4 * stoss(.06), -3 * SIN(t, -.10), -6 * c(.07)), "fussL": f(t, 1), "fussR": f(t + .5, -1),
            "armL": (8 - 14 * c(.08), 9 + 3 * stoss(.05), 0), "ellL": 28 - 7 * c(.13) + 4 * stoss(.07), "klinge": (.22, -.72, -.38 + .08 * stoss(.09)), "armR": (0 + 20 * c(.08), 9 + 3 * stoss(.05), 0), "ellR": 38 + 9 * c(.13) + 5 * stoss(.07), "braue": 8}


def traegt(f, **x): return lambda t: B.auch(f(t), lambda h: {**KRALLE, **h, "klinge": (.5, .55, .35), **x})


# Kinnhaken der Kanone: Sie zündet am höchsten Punkt nach oben
def nach_oben(tief, a, k, e, wucht):
    n = a + k + e; d = -.42 if not wucht else -.30
    return folge(n, (0, G(), ""),
        (AUSGEHOLT if wucht else 4, G(lage=(0, .06, d), dreh=(26, 0, -34), bauch=(10, 0, 0), brust=(8, 0, -14), kopf=(-34, 0, 30), armR=(-24, 22, 0), ellR=60, armL=(30, 40, 0), ellL=60, fussL=(.10, .24, 0, 0), fussR=(.10, -.22, 0, 12), braue=22), "aus"),
        (a, G(lage=(0, -.04, .02), dreh=(-6, 0, 16), brust=(-10, 0, 10), kopf=(-34, 0, -12), armR=(164, 0, 0), ellR=6, zielt=1, wohin=(-.10, -.12, 1), armL=(-30, 44, 0), ellL=40, fussL=(.08, .18, 0, 14), fussR=(.08, -.18, 0, 34), braue=24), "zu"),
        (a + k + 3, G(lage=(0, .02, -.06), dreh=(-10, 0, 18), brust=(-14, 0, 10), kopf=(-30, 0, -12), armR=(158, 4, 0), ellR=16, zielt=1, wohin=(-.10, -.02, 1), armL=(-34, 48, 0), ellL=44, fussL=(.10, .20, 0, 4), fussR=(.10, -.20, 0, 20), braue=22), "aus"),
        (n - 10, G(armR=(70, 16, 0), ellR=80), ""), (n, ST, ""))


lhoch = folge(27, (0, FLUG(), ""), (4, FLUG(dreh=(24, 0, -14), kopf=(-34, 0, 6), armR=(10, 26, 0), ellR=80, fussL=(.03, .24, .52, 20, 1), fussR=(.03, .10, .46, 30, 1)), "aus"),
    (7, FLUG(dreh=(-6, 0, 10), brust=(-12, 0, 0), kopf=(-34, 0, -8), armR=(166, 0, 0), ellR=4, zielt=1, wohin=(-.08, -.10, 1), armL=(-20, 50, 0), fussL=(.03, .10, .20, 50, 1), fussR=(.03, -.10, .04, 64, 1), braue=22), "zu"),
    (13, FLUG(dreh=(-10, 0, 12), brust=(-14, 0, 0), kopf=(-30, 0, -10), armR=(160, 4, 0), ellR=14, zielt=1, wohin=(-.08, 0, 1), armL=(-26, 54, 0), fussL=(.03, .14, .26, 50, 1), fussR=(.03, -.14, .08, 64, 1), braue=22), "aus"), (27, FLUG(), ""))

# Plasmaschuss: Bild 8 hält beim Aufladen, Bild 13 ist der Schuss. Der Lauf steht dann genau waagerecht.
ZIEL = dict(lage=(0, .03, -.20), dreh=(4, 0, 24), bauch=(2, 0, 4), brust=(3, 0, 6), hals=(0, 0, -10), kopf=(0, 0, -24), armR=(50, 8, 0), ellR=42, zielt=1, armL=(-14, 46, 0), ellL=44, klinge=(.55, .66, -.10), fussL=(.09, -.22, 0, 16), fussR=(.08, .30, 0, 0), braue=18)
sstand = folge(38, (0, G(), ""), (7, G(**ZIEL), "aus"), (13, G(**ZIEL), ""),
    (15, G(**{**ZIEL, "lage": (0, .13, -.22), "dreh": (-5, 0, 28), "armR": (32, 12, 0), "ellR": 70, "wohin": (0, -1, .10)}), "zu"), (21, G(**{**ZIEL, "lage": (0, .10, -.21), "dreh": (-2, 0, 26), "armR": (38, 10, 0), "ellR": 60, "wohin": (0, -1, .16)}), ""), (38, ST, ""))

# Raketenstart: in die Knie, dann schießt er mit durchgestreckten Beinen hoch
shoch = folge(35, (0, FLUG(), ""), (8, FLUG(lage=(0, .02, -.16), dreh=(24, 0, -10), bauch=(12, 0, 0), kopf=(-30, 0, 0), armL=(-30, 34, 0), ellL=40, armR=(-34, 30, 0), ellR=50, fussL=(.06, .20, .44, 0, 1), fussR=(.06, .02, .38, 10, 1), braue=20), "aus"),
    (12, FLUG(lage=(0, 0, .05), dreh=(6, 0, 0), brust=(-10, 0, 0), kopf=(-28, 0, 0), armL=(-16, 22, 0), ellL=8, klinge=(.25, .5, -.83), armR=(172, 2, 0), ellR=4, fussL=(.02, .04, .02, 60, 1), fussR=(.02, -.06, .0, 64, 1), braue=22), "zu"),
    (20, FLUG(dreh=(8, 0, 0), brust=(-8, 0, 0), kopf=(-24, 0, 0), armL=(-14, 26, 0), ellL=12, klinge=(.3, .5, -.8), armR=(168, 4, 0), ellR=10, fussL=(.02, .06, .06, 58, 1), fussR=(.02, -.10, .02, 64, 1), braue=20), ""), (35, FLUG(), ""))


def stief(t):
    """Klingenwirbel: zwei volle Drehungen, das Schwert mit beiden Händen weit draußen."""
    z = t * 51; K = dict(lage=(0, .02, -.20), bauch=(4, 0, 0), brust=(4, 0, 0), kopf=(-8, 0, 0), fussL=(.12, .10, 0, 8), fussR=(.12, -.10, 0, 8), braue=22)
    AUS = dict(armR=(84, 26, 0), ellR=16, handR=(72, 0, 85), beide=1)
    h = folge(51, (0, G(), ""), (7, G(**{**K, "kopf": (-6, 0, 40)}, dreh=(8, 0, -62), armR=(70, 80, 0), ellR=50, handR=(72, 0, 85), beide=1), "aus"), (10, G(**K, **AUS, dreh=(10, 0, -20)), "zu"), (31, G(**K, **AUS, dreh=(10, 0, 0)), ""), (51, G(), ""))(t)
    u = min(max((z - 8) / 25, 0), 1); u = 1 - (1 - u) ** 1.35; d = h["dreh"]; h["dreh"] = (d[0], d[1], d[2] + 720 * u); h["kreis"] = 720 * u
    return rand(h, z, 51)


def super_(t):
    """Kleine Sonne: verankern, Flügel auf, laden bis Bild 36, dann reißt ihn der Rückstoß fast um."""
    z = t * 67
    LADE = dict(lage=(0, .06, -.30), dreh=(8, 0, 26), bauch=(4, 0, 4), brust=(4, 0, 6), hals=(0, 0, -10), kopf=(-2, 0, -26), armR=(52, 8, 0), ellR=38, zielt=1, armL=(-16, 50, 0), ellL=40, klinge=(.62, .62, -.05), fussL=(.12, -.34, 0, 24), fussR=(.10, .44, 0, 0), braue=24)
    h = folge(67, (0, G(), ""), (9, G(**LADE), "aus"), (36, G(**{**LADE, "lage": (0, .02, -.36)}), ""),
        (39, G(**{**LADE, "lage": (0, .28, -.26), "dreh": (-18, 0, 30), "brust": (-8, 0, 8), "kopf": (14, 0, -28), "armR": (20, 14, 0), "ellR": 90, "wohin": (0, -1, .30), "armL": (30, 60, 0)}), "zu"),
        (48, G(**{**LADE, "lage": (0, .22, -.28), "dreh": (-10, 0, 28), "armR": (30, 14, 0), "ellR": 74, "wohin": (0, -1, .22), "armL": (30, 54, 0)}), ""), (67, ST, ""))(t)
    if 9 < z < 37:
        r = (z - 9) / 27 * .009; l = h["lage"]; h["lage"] = (l[0] + r * math.sin(z * 2.9), l[1], l[2] + r * math.sin(z * 2.1))
    return h


# Triebwerksstampfer: Knie hoch, dann mit beiden Füßen voran. Bild 18 ist der Aufprall.
STAMPF = dict(lage=(0, 0, .05), dreh=(-4, 0, -8), bauch=(-2, 0, 0), brust=(-4, 0, 0), kopf=(20, 0, 6), armL=(120, 50, 0), ellL=30, klinge=(.5, .3, .8), armR=(110, 56, 0), ellR=40, fussL=(.05, .06, .04, -14, 1), fussR=(.05, -.02, .02, -14, 1), braue=24)
sturz = folge(47, (0, FLUG(), ""), (10, FLUG(lage=(0, .02, .10), dreh=(20, 0, -8), bauch=(14, 0, 0), brust=(6, 0, 0), kopf=(8, 0, 6), armL=(80, 50, 0), ellL=80, armR=(74, 50, 0), ellR=84, fussL=(.06, .24, .66, -10, 1), fussR=(.06, .16, .60, -10, 1), braue=20), "aus"),
    (13, FLUG(**STAMPF), "zu"), (18, FLUG(**STAMPF), ""),
    (19, G(lage=(0, .02, -.50), dreh=(34, 0, -14), bauch=(14, 0, 0), brust=(12, 0, 0), kopf=(-34, 0, 8), armL=(-40, 60, 0), ellL=30, klinge=(.85, .45, .05), armR=(64, 14, 0), ellR=16, fussL=(.16, .26, 0, 0), fussR=(.16, -.26, 0, 22), braue=26), ""),
    (29, G(lage=(0, .02, -.46), dreh=(30, 0, -14), bauch=(12, 0, 0), brust=(10, 0, 0), kopf=(-30, 0, 8), armL=(-34, 58, 0), ellL=34, klinge=(.85, .45, .05), armR=(60, 16, 0), ellR=22, fussL=(.16, .26, 0, 0), fussR=(.16, -.26, 0, 20), braue=22), ""), (47, ST, ""))


def flug(t):
    a, b = SIN(t), COS(t)
    return FLUG(lage=(0, 0, .03 + .012 * b), dreh=(16 + 2 * a, 1.5 * b, -8), bauch=(-3, 0, 2), brust=(-6 - 1.5 * a, 0, 4), hals=(-4, 0, 0), kopf=(-10, 0, 4), fussL=(.03, -.06 + .03 * a, .16 + .03 * b, 46, 1), fussR=(.04, -.26 + .03 * b, .34 - .03 * a, 60, 1),
                armL=(26 + 3 * a, 44, 0), ellL=36, klinge=(.62, -.55, .28), armR=(22 - 3 * a, 38, 0), ellR=62, braue=12)


def sieg(t):
    a, l = SIN(t), abs(SIN(t))
    return {**KRALLE, "lage": (0, 0, -.03 + .012 * l), "dreh": (0, 2 * a, -24), "bauch": (-3, 0, 3), "brust": (-5 - 2 * l, 0, 6), "kopf": (-12 - 3 * l, 2 * a, 8), "fussL": (.10, .10, 0, 0), "fussR": (.10, -.10, 0, 6),
            "armL": (150 + 4 * a, 24, 0), "ellL": 16, "klinge": (.22 + .05 * a, -.10, 1), "armR": (-12, 40, 0), "ellR": 98, "braue": -6}


def landen(t):
    """Schlägt ein: tief in die Knie, der Panzer drückt noch einmal nach, dann stemmt er sich hoch."""
    TI = {**RUHE, **KRALLE, **B.TIEF, "armL": (-20, 50, 0), "ellL": 40, "klinge": (.5, .7, .3), "armR": (58, 12, 0), "ellR": 24}
    u = B.sanft(t / .16) * (1 - B.sanft((t - .16) / .22)); l, b, k = TI["lage"], TI["brust"], TI["kopf"]
    TI.update(lage=(l[0], l[1], l[2] - .07 * u), brust=(b[0] + 7 * u, b[1], b[2]), kopf=(k[0] + 9 * u, k[1], k[2]))
    return TI if t < .36 else {**TI, "mit": (ST, 1 - B.sanft((t - .36) / .64))}


KAMPF = (("leicht", S(B.leicht, 4, 3, 9, 5, 3, 11), 19), ("nach", S(B.nach, 4, 4, 12, 5, 3, 14), 22), ("seite", S(B.seite, 6, 4, 14, 8, 4, 17, beide=1), 29), ("hoch", S(B.hoch, 5, 5, 13, 7, 5, 17, beide=1), 29),
         ("tief", S(B.tief, 4, 4, 12, 6, 5, 15), 26), ("lauf", S(B.lauf, 6, 10, 14, 8, 9, 17), 34), ("lneutral", S(B.lneutral, 6, 10, 8, 6, 9, 11, wie=links, luft=True), 26), ("lvorn", S(B.lvorn, 7, 5, 13, 9, 5, 15, beide=1, luft=True), 29),
         ("lhinten", S(B.lhinten, 7, 4, 14, 8, 4, 15, luft=True), 27), ("lhoch", lhoch, 27), ("ltief", zeit(B.ltief, (0, 8, 10, 15, 16, 32), (0, 10, 12, 17, 18, 42), luft=True, beide=1), 42),
         ("wseite", W(B.wseite, 13, 4, 24, 16, 4, 27, beide=1), 47), ("whoch", nach_oben(True, 16, 6, 28, True), 50), ("wtief", W(B.wtief, 11, 5, 24, 14, 5, 27, wie=links), 46),
         ("getroffen", traegt(B.getroffen), 20), ("liegen", leer(B.liegen), 26))
SPEZIAL = (("sturz", sturz, 47), ("super", super_, 67), ("sstand", sstand, 38), ("sseite", S(B.sseite, 11, 14, 31, 10, 15, 28, klinge=(.4, .85, .2)), 53), ("shoch", shoch, 35), ("stief", stief, 51))
wurf = lambda f, a, e, a1, e1: leer(zeit(f, (0, a, a + e), (0, a1, a1 + e1), luft=True))
ABWEHR = (("rolle", leer(B.rolle), 31), ("ausweichen", traegt(B.ausweichen), 26), ("luftweichen", leer(B.luftweichen), 44), ("greifen", leer(B.greifen), 34), ("stossen", leer(B.stossen), 12),
          ("wurfvorn", wurf(B.wurfvorn, 13, 16, 15, 17), 32), ("wurfzurueck", wurf(B.wurfzurueck, 16, 17, 17, 18), 35), ("wurfhoch", wurf(B.wurfhoch, 14, 18, 15, 17), 32), ("wurftief", wurf(B.wurftief, 17, 16, 18, 14), 32))
ABWEHR_KREIS = (("schild", leer(B.schild), 60), ("halten", leer(B.halten), 40), ("gehalten", leer(B.gehalten), 18), ("benommen", leer(B.benommen), 54))
TRIFFT = dict(super=36, leicht=5, nach=5, seite=8, hoch=7, tief=6, lauf=8, lneutral=9, lvorn=9, lhinten=8, lhoch=7, ltief=17, sturz=18, wseite=16, whoch=16, wtief=15, getroffen=2, liegen=3, sstand=13, sseite=14, shoch=12, stief=12,
              rolle=12, ausweichen=5, luftweichen=8, greifen=7, stossen=3, wurfvorn=15, wurfzurueck=17, wurfhoch=15, wurftief=18)
_taumeln = B.taumeln
ALLE = (("stehen", stehen, 84, True), ("gehen", gehen, 30, True), ("rennen", rennen, 22, True), ("absprung", lambda t: {**RUHE, **KRALLE, **B.HOCKE, "klinge": (.4, .8, .2), "mit": (ST, B.sanft(t * 1.5))}, 5, False),
        ("steigen", traegt(B.steigen, armL=(-30, 34, 0), ellL=30, armR=(150, 14, 0), ellR=22), 12, True), ("gipfel", traegt(B.gipfel), 12, True), ("fallen", traegt(B.fallen, armL=(70, 60, 0)), 14, True), ("landen", landen, 20, False), ("salto", leer(B.salto), 16, False),
        ("wenden", traegt(B.wenden), 4, True), ("haengen", leer(B.haengen), 60, True), ("hochziehen", leer(B.hochziehen), 17, False), ("taumeln", leer(_taumeln), 24, True), ("sieg", sieg, 60, True), ("flug", flug, 40, True),
        *((n, f, d, False) for n, f, d in KAMPF + ABWEHR + SPEZIAL), *((n, f, d, True) for n, f, d in ABWEHR_KREIS))
for n in ("ALLE", "KAMPF", "ABWEHR", "ABWEHR_KREIS", "SPEZIAL", "TRIFFT", "sieg", "setze"): setattr(B, n, globals()[n])
B.taumeln = leer(_taumeln)
SELBST = ("fluegel", "fa", "fb", "fc", "fd", "duese", "muendung", "hammer", "schulter")      # bewegt das Spiel oder folgt starr


def alle(ar):
    bpy.context.scene.render.fps = B.BPS; ar.animation_data_create()
    dreht = [pb for pb in ar.pose.bones if not pb.name.startswith(SELBST)]
    for name, f, n, kreis in ALLE:
        act = bpy.data.actions.new(name); act.use_fake_user = True; ar.animation_data.action = act; vorher = {}; stande = []
        for i in range(n + 1):
            setze(ar, f(i / n if not kreis else (i / n) % 1)); stande.append(handgelenk.lies(ar))
            for pb in dreht:
                q = pb.rotation_quaternion
                if pb.name in vorher and vorher[pb.name].dot(q) < 0: pb.rotation_quaternion = q = -q
                vorher[pb.name] = q.copy(); pb.keyframe_insert("rotation_quaternion", frame=i)
            for k in ("huefte", "oberarm.L", "oberarm.R", "griff"): ar.pose.bones[k].keyframe_insert("location", frame=i)
            for k in ("griff", "klinge"): ar.pose.bones[k].keyframe_insert("scale", frame=i)
        handgelenk.richte(ar, name, stande, kreis, "griff", "L")
    ar.animation_data.action = bpy.data.actions["stehen"]


def eingeklappt(ar, auf=0.0, duese=.001):
    """Flügel für Prüfbilder. Dieselbe Rechnung wie in src/bild/exo.ts."""
    for n, w in FAECHER.items():
        for q, s in ((1, ".L"), (-1, ".R")):
            pb = ar.pose.bones[n + "3" + s]; pb.rotation_mode = "QUATERNION"; r = ar.data.bones[pb.name].matrix_local.to_3x3()
            pb.rotation_quaternion = (r.transposed() @ ry(q * (w - (84 if n in ("fa", "fb") else -86)) * (1 - auf)) @ r).to_quaternion(); pb.scale = (max(.001, .52 + .48 * auf if auf > .02 else .001),) * 3
    for s in ".L", ".R": ar.pose.bones["duese" + s].scale = (duese,) * 3


def pruefen(ar):
    studio(620, 900, 24); b = Form(); b.kasten((0, 0, -.05), (6, 6, .1), farbe("#6d6a80")); b.netz("Boden", strahlen=1); setze(ar, stehen(0))
    for n, auge in (("vorn", (0, -6.6, 1.3)), ("seite", (-6.6, 0, 1.3)), ("schraeg", (-4.2, -4.8, 1.9)), ("hinten", (4.0, 5.0, 2.0))): kamera(auge, (0, .02, 1.16), 78); bild(n)
    bogen(["vorn", "seite", "schraeg", "hinten"], "kai")
    bpy.context.scene.render.resolution_y = 620
    for n, auge in (("k1", (0, -3, 2.1)), ("k2", (-1.9, -2.3, 2.2)), ("k3", (-3, -.4, 2.1))): kamera(auge, (0, -.02, 2.03), 150); bild(n)
    bogen(["k1", "k2", "k3"], "kai_kopf")


if __name__ == "__main__":
    leeren(); ob = bauen().netz("Beepbob_Netz", kante=34, schatten=.26, strahlen=64)
    tilda.GELENKE = GELENKE; ar = tilda.skelett(ob); ar.name = "Beepbob"; eingeklappt(ar)
    if "export" in sys.argv:
        for pb in ar.pose.bones: pb.scale = (1, 1, 1); pb.rotation_quaternion = (1, 0, 0, 0)
        alle(ar); ausgeben("kai", animation=True)
    if "bilder" in sys.argv: ar.animation_data_clear(); eingeklappt(ar); pruefen(ar)
    if "kampf" in sys.argv: ar.animation_data_clear(); eingeklappt(ar); B.pruefen_kampf(ar, sys.argv[sys.argv.index("kampf") + 1:] or None)
