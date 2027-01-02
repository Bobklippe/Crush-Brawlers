"""Sojina: sieben Entwürfe an einem Skelett, dazu fünf Bewegungen für die Dia-Show.

Aufruf mit dem Python von Blender: python blender/sojina.py export
Arme und Beine werden aus Zielpunkten gerechnet, das Schwert aus einer Richtung. Haare, Zopf, Rock und Ohrring schwingen erst im Browser (WEICH in weich.ts).
"""
import sojina_teile as ST
import sojina_skins
import papakai as P
import tilda
from sojina_teile import *
from papakai import kreis, wende, folge, mische, WEICH, SCHNELL

GELENKE["bogen"] = ((0, 0, 1.2), (0, -.3, 1.2), None)
RUHE = {n: Vector(a) for n, (a, _, _) in GELENKE.items()}
EINS = Matrix.Identity(3); VOR = -Y


def bogen(F, R=1.36):
    n = 20; r = []
    for i in range(n + 1):
        t = i / n; a = math.radians(-82 + 150 * t); d = Vector((math.sin(a), -math.cos(a), 0)); b = .34 * math.sin(math.pi * min(1, t * .98 + .01)) ** .7 * (.25 + .75 * t); o = Vector((0, 0, 1.2)); r.append([o + d * (R - b), o + d * (R - b * .4) + Z * .006, o + d * R, o + d * (R - b * .4) - Z * .006])
    F.ringe(r, ton(JUWEL, 1.15), LICHT, {"bogen": 1})


def rechne(p):
    """Haltung -> je Knochen Drehung gegen die Ruhelage und Ort des Gelenks, beides im Raum der Figur."""
    M, S = {}, {}
    def haenge(n, R_): e = GELENKE[n][2]; R, o = M[e]; M[n] = (R_, o + R @ (RUHE[n] - RUHE[e]))
    M["huefte"] = (kreis(*p.get("huefte", (0, 0, 0))), RUHE["huefte"] + Vector(p.get("lage", (0, 0, 0))))
    for n in ("bauch", "brust", "hals", "kopf"): haenge(n, M[GELENKE[n][2]][0] @ kreis(*p.get(n, (0, 0, 0))))
    if "blick" in p: M["kopf"] = (kreis(*p["blick"]), M["kopf"][1])
    def glied(o, m, u, ziel, knick, knie):
        R, w = M[GELENKE[o][2]]; s = w + R @ (RUHE[o] - RUHE[GELENKE[o][2]]); a, b = (RUHE[m] - RUHE[o]).length, (RUHE[u] - RUHE[m]).length
        v = ziel - s; l = max(.10, min(v.length, (a + b) * .997)); d = v.normalized(); k = Vector(knick); k = (k - d * k.dot(d)).normalized(); x = (a * a - b * b + l * l) / 2 / l; y = math.sqrt(max(0, a * a - x * x)); mitte = s + d * x + k * y; ende = s + d * l; h = k.cross(d) if knie else d.cross(k)
        M[o] = (wende(RUHE[m] - RUHE[o], X, mitte - s, h), s); M[m] = (wende(RUHE[u] - RUHE[m], X, ende - mitte, h), mitte)
    kl = Vector(p.get("klinge", (0, -1, 0))).normalized(); dreh = kreis(0, 0, p.get("kreis", 0))
    for q, k in ((-1, ".R"), (1, ".L")):
        e = Vector(p.get("ell" + k[1], (q * .55, .8, -.2))); H = None
        if k == ".R" or p.get("beide"):
            G = Vector(p["handR"]) - (kl * .075 if q > 0 else Vector()); off = Vector((GRIFF.x * -q * -1, GRIFF.y, GRIFF.z)) if k == ".R" else Vector(FAUST); off = off - RUHE["hand" + k]; ziel = G + Z * .06
            for _ in range(5):
                glied("oberarm" + k, "unterarm" + k, "hand" + k, ziel, e, False); arm = M["unterarm" + k][0] @ (RUHE["hand" + k] - RUHE["unterarm" + k]); H = wende(VOR, -Z, kl, arm if abs(arm.normalized().dot(kl)) < .97 else M["brust"][0] @ -X); ziel = G - H @ off
        else: ziel = Vector(p["handL"])
        glied("oberarm" + k, "unterarm" + k, "hand" + k, ziel, e, False); haenge("hand" + k, H if H is not None else M["unterarm" + k][0] @ kreis(*p.get("gelenkL", (0, 0, 0))))
        f, neig = p["fuss" + k[1]]; glied("oberschenkel" + k, "unterschenkel" + k, "fuss" + k, Vector(f), p.get("knie" + k[1], (q * .16, -1, 0)), True); haenge("fuss" + k, kreis(*neig))
    haenge("griff", M["hand.R"][0])
    if "hieb" in p: w, g, dick = p["hieb"]; M["bogen"] = (kreis(*w), M["brust"][1] - Z * p.get("tief", .02)); S["bogen"] = (max(g, .001), max(g, .001), dick)
    else: M["bogen"] = (EINS, RUHE["bogen"]); S["bogen"] = (.001,) * 3
    for n in GELENKE:
        if n not in M: haenge(n, M[GELENKE[n][2]][0])
    lid = p.get("lid", 0)
    for k in (".L", ".R"): M["lid" + k] = (M["kopf"][0] @ kreis(lid, 0, 0), M["lid" + k][1])
    if p.get("kreis"): M = {n: (dreh @ R, dreh @ o) for n, (R, o) in M.items()}
    return M, S


KNOECHEL = .115
STAND = dict(lage=(0, 0, -.012), huefte=(0, 0, 8), bauch=(0, 0, -3), brust=(-3, 0, -5), kopf=(2, 0, 3), handR=(-.36, -.13, .90), klinge=(-.30, -.62, -.72), handL=(.236, -.035, 1.055), gelenkL=(0, 0, 0), ellR=(-.8, .5, -.1), ellL=(1, .35, .1),
             fussL=((.150, -.075, KNOECHEL), (0, 0, 14)), fussR=((-.125, .055, KNOECHEL), (0, 0, -22)), hieb=((0, 0, 0), .001, .01), lid=0.0)


def stehen():
    n = 96; aus = []
    for i in range(n + 1):
        w = 2 * math.pi * i / n; s, c = math.sin(w), math.cos(w); blinzeln = 48 * max(0, 1 - abs(i - 60) / 3.2)
        aus.append(STAND | dict(lage=(.004 * c, 0, -.012 + .004 * s), brust=(-3 + 1.2 * s, 0, -5 + .8 * c), kopf=(2 - .8 * s, 0, 3 + 5 * math.sin(w - .5)), handR=(-.36, -.13, .90 + .007 * s), klinge=(-.30 + .02 * c, -.62, -.72), handL=(.236, -.035, 1.055 + .004 * s), lid=blinzeln))
    return aus


def rennen():
    n = 18; aus = []
    for i in range(n + 1):
        w = 2 * math.pi * i / n; s, c = math.sin(w), math.cos(w)
        def fuss(q, ph): u = w + ph; h = max(0, -math.sin(u)); return ((q * .085, .06 - .36 * math.cos(u), KNOECHEL + .30 * h ** 1.1), (60 * max(0, -math.sin(u - .5)) - 14 * max(0, math.cos(u)), 0, 0))
        aus.append(STAND | dict(lage=(0, -.04, -.060 + .026 * math.cos(2 * w)), huefte=(11, 0, -9 * c), bauch=(4, 0, 5 * c), brust=(6, 0, 13 * c), blick=(4, 0, 0), handL=(.26, -.13 + .25 * c, 1.12 + .07 * -c), handR=(-.33, .02 - .16 * c, 1.02), klinge=(-.42, .80, -.05), ellL=(.6, 1, -.1), ellR=(-.7, 1, 0), fussL=fuss(1, 0), fussR=fuss(-1, math.pi)))
    return aus


def schwert():
    """Schräg herab, dann waagerecht zurück."""
    H = STAND | dict(beide=True, blick=(2, 0, 0), handL=(0, 0, 0), ellL=(.9, .3, -.2), ellR=(-.9, .3, -.2)); g = lambda t: t
    aus1 = H | dict(lage=(0, .06, -.05), huefte=(0, 0, -24), bauch=(-3, 0, -8), brust=(-6, 0, -12), handR=(-.14, -.06, 1.66), klinge=(-.34, .80, .50), fussL=((.14, -.24, KNOECHEL), (0, 0, 0)), fussR=((-.16, .24, KNOECHEL), (0, 0, -34)))
    m1 = aus1 | dict(lage=(0, -.06, -.10), huefte=(6, 0, -2), brust=(8, 0, 0), handR=(-.02, -.45, 1.34), klinge=(-.05, -.90, .40), hieb=((-34, -72, 0), .80, 1), fussL=((.14, -.36, KNOECHEL), (0, 0, 0)))
    e1 = m1 | dict(lage=(0, -.10, -.15), huefte=(10, 0, 20), bauch=(5, 0, 6), brust=(10, 0, 14), handR=(.20, -.32, .92), klinge=(.72, -.50, -.30), hieb=((0, -72, 0), 1.0, 1))
    n1 = e1 | dict(hieb=((22, -72, 0), 1.08, .05), handR=(.23, -.27, .90), klinge=(.86, -.20, -.28))
    aus2 = H | dict(lage=(0, -.05, -.15), huefte=(5, 0, 32), bauch=(2, 0, 10), brust=(3, 0, 18), handR=(.27, -.18, 1.08), klinge=(.74, .62, .10), fussL=((.14, -.36, KNOECHEL), (0, 0, 0)), fussR=((-.16, .24, KNOECHEL), (0, 0, -34)))
    m2 = aus2 | dict(lage=(0, -.08, -.13), huefte=(5, 0, 0), bauch=(1, 0, 0), brust=(4, 0, 0), handR=(-.02, -.47, 1.16), klinge=(.08, -1, .06), hieb=((0, 26, 36), .85, 1))
    e2 = m2 | dict(lage=(0, -.05, -.12), huefte=(2, 0, -28), bauch=(0, 0, -8), brust=(-2, 0, -20), handR=(-.34, -.26, 1.24), klinge=(-.86, -.20, .30), hieb=((0, 26, 0), 1.0, 1))
    n2 = e2 | dict(hieb=((0, 26, -30), 1.06, .05), handR=(-.36, -.18, 1.26), klinge=(-.88, .16, .34)); weg = lambda q: q | dict(hieb=(q["hieb"][0], .001, .01))
    return folge([(0, aus1), (6, aus1 | dict(handR=(-.15, -.02, 1.67), klinge=(-.36, .90, .24))), (9, m1, g), (12, e1, g), (17, n1, SCHNELL), (18, weg(n1)), (28, aus2), (31, aus2), (34, m2, g), (37, e2, g), (42, n2, SCHNELL), (43, weg(n2)), (62, aus1)], 62)


def wirbel():
    """Eine ganze Drehung mit ausgestrecktem Schwert: Rock und Haare fliegen nach außen."""
    H = STAND | dict(blick=(0, 0, 0), brust=(0, 0, -10), huefte=(3, 0, 0), handR=(-.46, -.10, 1.20), klinge=(-.95, -.25, .05), handL=(.42, .05, 1.28), ellL=(.4, 1, -.4), ellR=(-.4, 1, -.4), fussL=((.10, -.09, KNOECHEL), (0, 0, 8)), fussR=((-.10, .09, KNOECHEL), (0, 0, -12)), lage=(0, 0, -.05)); aus = []; steh = STAND | dict(blick=(2, 0, 0))
    for i in range(61):
        t = min(max((i - 10) / 34, 0), 1); w = 360 * (t * t * (3 - 2 * t)); hin = WEICH(min(1, i / 10)) * (1 - WEICH(min(1, max(0, i - 46) / 13))); q = {k: mische(v, H.get(k, v), hin) for k, v in steh.items()}; q["kreis"] = -w; q["blick"] = (0, 0, 0)
        if 12 < i < 42: q["hieb"] = ((0, 0, -78), .95, 1); q["tief"] = .08
        aus.append(q)
    return aus


def sprung():
    """Abspringen, schweben, fallen, landen."""
    hocke = STAND | dict(lage=(0, .03, -.17), huefte=(14, 0, 4), brust=(8, 0, -4), handL=(.34, .10, 1.00), handR=(-.36, .02, .92)); g = lambda t: 1 - (1 - t) ** 2; f = lambda t: t * t
    def luft(h, **k): return STAND | dict(lage=(0, 0, h), huefte=(2, 0, 4), handL=(.42, -.05, 1.34 + h), handR=(-.42, -.10, 1.24 + h), klinge=(-.60, -.55, .45), ellL=(.6, .6, -.6), ellR=(-.6, .6, -.6), fussL=((.10, -.12, .34 + h), (24, 0, 6)), fussR=((-.10, .20, .22 + h), (48, 0, -8))) | k
    auf = luft(.62); oben = luft(.72); ab = luft(.30, handL=(.46, -.04, 1.52 + .30), handR=(-.44, -.10, 1.40 + .30), fussL=((.11, -.08, .18 + .30), (20, 0, 6)), fussR=((-.11, .10, .15 + .30), (28, 0, -8)))
    return folge([(0, STAND), (7, hocke), (9, STAND | dict(lage=(0, 0, .02), handL=(.40, .02, 1.16)), g), (21, auf, g), (27, oben), (38, ab, f), (42, STAND | dict(lage=(0, 0, .0), handL=(.42, -.02, 1.42), handR=(-.42, -.10, 1.22), klinge=(-.6, -.55, .3)), lambda t: t), (47, hocke, SCHNELL), (62, STAND), (72, STAND)], 72)


def export():
    leeren(); netze = []
    ST.GESICHT_GROB = True
    F = ST.baue("Koerper"); bogen(F); netze.append(F.netz("Koerper", kante=70, schatten=.20, strahlen=32))
    for b in ST.BUCHSTABEN:
        for t in ST.TEILE: netze.append(ST.baue(t, b).netz(f"{t}_{b}", kante=60 if t in ("Gesicht", "Haare", "Oberteil", "Unterteil") else 38, schatten=.16, strahlen=28))
    for t in ("Oberteil", "Unterteil"): netze.append(ST.baue(t, "H").netz(t + "_H", kante=60, schatten=.16, strahlen=28))
    for t, b in ST.NEU: netze.append(ST.baue(t, b).netz(f"{t}_{b}", kante=60 if t in ("Gesicht", "Haare", "Oberteil", "Unterteil") else 38, schatten=.16, strahlen=28))
    tilda.GELENKE = GELENKE; ar = tilda.skelett(netze[0]); ar.name = "Sojina"
    for ob in netze[1:]: ob.parent = ar; ob.modifiers.new("Skelett", "ARMATURE").object = ar
    P.GELENKE = GELENKE; P.rechne = rechne
    for f in (stehen, rennen, schwert, wirbel, sprung): P.aktion(ar, f.__name__, f())
    bpy.context.scene.render.fps = 30
    ausgeben("entwuerfe-sojina", animation=True)


if __name__ == "__main__" and "export" in sys.argv: export()
