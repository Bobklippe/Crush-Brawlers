"""Beepbob: die zehn Entwürfe und die gewählte Mischung K an einem Skelett, dazu sechs Bewegungen für die Dia-Show.

Aufruf mit dem Python von Blender: python blender/papakai.py export
Arme und Beine werden aus Zielpunkten für Hände und Füße gerechnet, das Schwert aus einer Richtung.
"""
import papakai_ausruestung as T
import papakai_skins as PS
import tilda
from papakai_teile import *

BILDRATE = 30
T.GELENKE["bogen"] = GELENKE["bogen"] = ((0, 0, 1.4), (0, -.3, 1.4), None)
RUHE = {n: Vector(a) for n, (a, _, _) in GELENKE.items()}
EINS = Matrix.Identity(3)


def bogen(F, R=1.62):
    """Leuchtspur des Schwerthiebs: eine Sichel um den Körper."""
    n = 16; r = []
    for i in range(n + 1):
        t = i / n; a = math.radians(-82 + 150 * t); d = Vector((math.sin(a), -math.cos(a), 0)); b = .46 * math.sin(math.pi * min(1, t * .98 + .01)) ** .7 * (.25 + .75 * t); o = Vector((0, 0, 1.4))
        r.append([o + d * (R - b), o + d * (R - b * .4) + Z * .008, o + d * R, o + d * (R - b * .4) - Z * .008])
    F.ringe(r, ton(ENERGIE), LICHT, {"bogen": 1})


def kreis(rx=0, ry=0, rz=0): return Matrix.Rotation(math.radians(rz), 3, "Z") @ Matrix.Rotation(math.radians(ry), 3, "Y") @ Matrix.Rotation(math.radians(rx), 3, "X")
def rahmen(d, h):
    d = Vector(d).normalized(); h = Vector(h); h = (h - d * h.dot(d)).normalized(); return Matrix((d, h, d.cross(h))).transposed()
def wende(d0, h0, d, h): return rahmen(d, h) @ rahmen(d0, h0).transposed()


def rechne(p):
    """Haltung -> je Knochen Drehung gegen die Ruhelage und Ort des Gelenks, beides im Raum der Figur."""
    M, S = {}, {}
    def haenge(n, dreh_):
        e = GELENKE[n][2]; R, o = M[e]; M[n] = (dreh_, o + R @ (RUHE[n] - RUHE[e]))
    M["huefte"] = (kreis(*p.get("huefte", (0, 0, 0))), RUHE["huefte"] + Vector(p.get("lage", (0, 0, 0))))
    for n in ("bauch", "brust", "hals", "kopf"): haenge(n, M[GELENKE[n][2]][0] @ kreis(*p.get(n, (0, 0, 0))))
    if "blick" in p: M["kopf"] = (kreis(*p["blick"]), M["kopf"][1])
    def glied(o, m, u, ziel, knick, knie):
        R, w = M[GELENKE[o][2]]; s = w + R @ (RUHE[o] - RUHE[GELENKE[o][2]]); a, b = (RUHE[m] - RUHE[o]).length, (RUHE[u] - RUHE[m]).length
        v = ziel - s; l = max(.12, min(v.length, (a + b) * .998)); d = v.normalized(); k = Vector(knick); k = (k - d * k.dot(d)).normalized()
        x = (a * a - b * b + l * l) / 2 / l; y = math.sqrt(max(0, a * a - x * x)); mitte = s + d * x + k * y; ende = s + d * l
        h = k.cross(d) if knie else d.cross(k)
        M[o] = (wende(RUHE[m] - RUHE[o], X, mitte - s, h), s); M[m] = (wende(RUHE[u] - RUHE[m], X, ende - mitte, h), mitte); return ende
    klinge = Vector(p.get("klinge", (0, -1, 0))).normalized()
    for q, k in ((1, ".L"), (-1, ".R")):
        e = Vector(p["ell" + k[1]]) if "ell" + k[1] in p else Vector((q * .55, .8, -.2)); g = p["hand" + k[1]]
        am_griff = k == ".L" or p.get("beide")
        if am_griff:
            G = Vector(p["handL"]) - (klinge * .13 if q < 0 else Vector()); off = Vector((GRIFF.x * q, GRIFF.y, GRIFF.z)) - RUHE["hand" + k]; ziel = G + Z * .06
            for _ in range(5):
                glied("oberarm" + k, "unterarm" + k, "hand" + k, ziel, e, False); arm = M["unterarm" + k][0] @ (RUHE["hand" + k] - RUHE["unterarm" + k])
                H = wende(VOR, -Z, klinge, arm if abs(arm.normalized().dot(klinge)) < .97 else M["brust"][0] @ X); ziel = G - H @ off
        elif "zielen" in p:
            R, w = M["brust"]; e = Vector(p["zielen"]).normalized(); ziel = w + R @ (RUHE["oberarm.R"] - RUHE["brust"]) + e * (RUHE["unterarm.R"] - RUHE["oberarm.R"]).length + VOR * (RUHE["hand.R"] - RUHE["unterarm.R"]).length
        else: ziel = Vector(g)
        glied("oberarm" + k, "unterarm" + k, "hand" + k, ziel, e, False); haenge("hand" + k, H if am_griff else M["unterarm" + k][0])
        # Die Schulterplatte geht nur halb mit
        haenge("schulter" + k, M["brust"][0].to_quaternion().slerp(M["oberarm" + k][0].to_quaternion(), .42).to_matrix())
        f, neig = p["fuss" + k[1]]; glied("oberschenkel" + k, "unterschenkel" + k, "fuss" + k, Vector(f), p.get("knie" + k[1], (q * .22, -1, 0)), True)
        haenge("fuss" + k, kreis(*(neig if isinstance(neig, tuple) else (neig, 0, 0)))); haenge("duese" + k, M["fuss" + k][0])
        auf, schlag, zurueck = p.get("fluegel", (0, 0, 0))
        haenge("fluegel" + k, M["brust"][0] @ kreis(0, 0, q * zurueck) @ kreis(0, -q * schlag, 0))
        for n, w in FAECHER.items():
            fach = {"fa": -80, "fb": -84, "fc": -88, "fd": -92}[n]; schere = 84 if n in ("fa", "fb") else -86
            haenge(n + "1" + k, M["fluegel" + k][0] @ kreis(0, q * (w - fach) * (1 - auf), 0)); S[n + "1" + k] = (.62 + .38 * auf,) * 3
            haenge(n + "2" + k, M["fluegel" + k][0]); S[n + "2" + k] = (.10 + .90 * auf,) * 3
            haenge(n + "3" + k, M["fluegel" + k][0] @ kreis(0, q * (w - schere) * (1 - auf), 0)); S[n + "3" + k] = (.52 + .48 * auf,) * 3
    haenge("griff", M["hand.L"][0]); haenge("klinge", M["griff"][0]); haenge("muendung", M["unterarm.R"][0])
    s = p.get("schwert", 1); S["klinge"] = (max(s, .001),) * 3 if s < .05 else (1, s, 1)
    d = p.get("duese", 0); S["duese.L"] = S["duese.R"] = (max(d, .001),) * 3; S["muendung"] = (max(p.get("blitz", 0), .001),) * 3
    if "schuss" in p: o, weg, g = p["schuss"]; M["kugel"] = (wende(UNTERARM, X, VOR, X), Vector(o) + VOR * weg); S["kugel"] = (max(g, .001), max(g * min(1, weg / 2.1), .001), max(g, .001))      # wächst erst aus dem Lauf heraus
    else: M["kugel"] = (EINS, M["muendung"][1]); S["kugel"] = (.001,) * 3
    if "hieb" in p: w, g, dick = p["hieb"]; M["bogen"] = (kreis(*w), M["brust"][1] - Z * .05); S["bogen"] = (max(g, .001), max(g, .001), dick)
    else: M["bogen"] = (EINS, RUHE["bogen"]); S["bogen"] = (.001,) * 3
    auf = min(1, p.get("blitz", 0) * 2.2)      # Klappkanone: die Blätter öffnen sich beim Laden
    for i, a in enumerate(PS.KLAPPEN): haenge(f"klappe{i + 1}.R", M["unterarm.R"][0] @ Matrix.Rotation(math.radians(30 * auf), 3, UNTERARM.cross(PS.strahl(a))))
    for n in GELENKE:
        if n not in M: haenge(n, M[GELENKE[n][2]][0])
    return M, S


def aktion(ar, name, bilder):
    """Schreibt fertige Haltungen Bild für Bild in eine Bewegung."""
    ac = bpy.data.actions.new(name); ar.animation_data_create(); ar.animation_data.action = ac; alt = {}
    ruhe = {n: ar.data.bones[n].matrix_local.copy() for n in GELENKE}
    for i, p in enumerate(bilder):
        M, S = rechne(p); W = {n: Matrix.Translation(o) @ R.to_4x4() @ ruhe[n].to_3x3().to_4x4() for n, (R, o) in M.items()}
        for n, (_, _, e) in GELENKE.items():
            b = ar.pose.bones[n]; B = (W[e] @ ruhe[e].inverted() @ ruhe[n]).inverted() @ W[n] if e else ruhe[n].inverted() @ W[n]
            l, q, _ = B.decompose(); b.rotation_mode = "QUATERNION"
            if n in alt and q.dot(alt[n]) < 0: q.negate()
            alt[n] = q; b.location, b.rotation_quaternion, b.scale = l, q, S.get(n, (1, 1, 1))
            for w in ("location", "rotation_quaternion", "scale"): b.keyframe_insert(w, frame=i)
    ar.animation_data.action = None; tr = ar.animation_data.nla_tracks.new(); tr.name = name; tr.strips.new(name, 0, ac)


def mische(a, b, t):
    if isinstance(a, (tuple, list, Vector)): return tuple(mische(x, y, t) for x, y in zip(a, b))
    return a + (b - a) * t if isinstance(a, (int, float)) and not isinstance(a, bool) else a
WEICH = lambda t: t * t * (3 - 2 * t)
SCHNELL = lambda t: 1 - (1 - t) ** 3
def folge(stationen, laenge):
    """Stationen (Bild, Haltung, Verlauf) -> Haltung je Bild. Fehlt etwas in einer Haltung, gilt es dort nicht."""
    aus = []
    for i in range(laenge + 1):
        j = max(k for k, s in enumerate(stationen) if s[0] <= i); a = stationen[j]
        if j == len(stationen) - 1: aus.append(a[1]); continue
        b = stationen[j + 1]; t = (b[2] if len(b) > 2 else WEICH)((i - a[0]) / (b[0] - a[0])); aus.append({k: mische(v, b[1].get(k, v), t) for k, v in a[1].items()})
    return aus


STAND = dict(lage=(0, .01, -.045), huefte=(2, 0, 9), bauch=(1, 0, -3), brust=(2, 0, -8), kopf=(-2, 0, 4), handL=(.62, -.25, 1.08), handR=(-.56, -.07, 1.045), klinge=(.42, -.40, .82), ellL=(.7, .7, -.2), ellR=(-.8, .6, 0),
             fussL=((.27, -.10, .13), (0, 0, 16)), fussR=((-.27, .11, .13), (0, 0, -24)), fluegel=(0, 0, 0), schwert=1.0, duese=0.0, blitz=0.0)


def stehen():
    n = 90; aus = []
    for i in range(n + 1):
        w = 2 * math.pi * i / n; s, c = math.sin(w), math.cos(w)
        aus.append(STAND | dict(lage=(0, .01, -.045 + .007 * s), brust=(2 + 1.4 * s, 0, -8 + c), kopf=(-2 - .8 * s, 0, 4 + 5 * math.sin(w - .6)), handL=(.62, -.25, 1.08 + .013 * s), handR=(-.56, -.07, 1.045 + .010 * s), klinge=(.42 + .03 * c, -.40, .82)))
    return aus


def rennen():
    n = 20; aus = []
    for i in range(n + 1):
        w = 2 * math.pi * i / n
        def fuss(q, ph):
            t = ((w + ph) / 2 / math.pi) % 1; u = 2 * math.pi * t
            y = -.42 * math.cos(u); z = .13 + .36 * max(0, -math.sin(u)) ** 1.1; return ((q * .13, y + .05, z), 62 * max(0, -math.sin(u - .5)) - 16 * max(0, math.cos(u)))
        s = math.sin(w)
        aus.append(STAND | dict(lage=(0, -.05, -.10 + .035 * math.cos(2 * w)), huefte=(12, 0, -9 * math.cos(w)), bauch=(5, 0, 5 * math.cos(w)), brust=(8, 0, 14 * math.cos(w)), blick=(5, 0, 0), handL=(.50, -.13 + .27 * math.cos(w), 1.10 + .05 * s), handR=(-.44, -.24 - .27 * math.cos(w), 1.17 - .05 * s),
                                klinge=(.38, .80, .28), ellL=(.6, 1, .1), ellR=(-.6, 1, 0), fussL=fuss(1, 0), fussR=fuss(-1, math.pi)))
    return aus


def schuss():
    """Der Unterarm mit der Kanone liegt immer genau waagerecht („zielen“ gibt nur den Oberarm vor), der Schuss fliegt in Laufrichtung heraus."""
    ziel = STAND | dict(lage=(0, .06, -.15), huefte=(0, 0, 34), bauch=(2, 0, 4), brust=(3, 0, 6), blick=(0, 0, 0), zielen=(-.12, -.72, -.68), handL=(.44, -.12, 1.14), klinge=(.50, .66, -.28), fussL=((.24, .42, .13), (0, 0, 40)), fussR=((-.22, -.38, .13), (0, 0, 4)))
    lade = ziel | dict(lage=(0, .10, -.17), blitz=.42)
    o = tuple(rechne(lade)[0]["muendung"][1])
    lade |= dict(schuss=(o, 0, .001)); los = lade | dict(blitz=1.35, schuss=(o, .25, 1.0))
    zurueck = los | dict(lage=(0, .20, -.17), blitz=.001, schuss=(o, 2.6, 1.1))
    hoch = zurueck | dict(lage=(0, .19, -.14), brust=(-3, 0, 4), schuss=(o, 6.0, 1.15))
    g = lambda t: t
    return folge([(0, ziel | dict(schuss=(o, 0, .001))), (24, lade), (25, los, g), (30, zurueck, g), (37, hoch, g), (38, hoch | dict(schuss=(o, 6.4, .001))), (52, ziel | dict(schuss=(o, 0, .001)))], 52)


def schwert():
    H = STAND | dict(beide=True, blick=(2, 0, 0), handR=(0, 0, 0), ellL=(.9, .3, -.2), ellR=(-.9, .3, -.2), hieb=((0, 0, 0), .001, .01))
    aus1 = H | dict(lage=(0, .10, -.10), huefte=(0, 0, 26), bauch=(-3, 0, 8), brust=(-7, 0, 14), handL=(.20, -.06, 2.06), klinge=(.34, .80, .50), fussL=((.24, .30, .13), (0, 0, 30)), fussR=((-.22, -.26, .13), (0, 0, 0)))
    m1 = aus1 | dict(lage=(0, -.06, -.17), huefte=(6, 0, 2), brust=(9, 0, 0), handL=(.04, -.56, 1.66), klinge=(.05, -.90, .40), hieb=((-34, 72, 0), .80, 1), fussR=((-.22, -.44, .13), (0, 0, 0)))
    e1 = m1 | dict(lage=(0, -.12, -.25), huefte=(12, 0, -20), bauch=(6, 0, -6), brust=(12, 0, -14), handL=(-.24, -.40, 1.06), klinge=(-.72, -.46, -.36), hieb=((0, 72, 0), 1.0, 1))
    n1 = e1 | dict(hieb=((22, 72, 0), 1.10, .05), handL=(-.27, -.32, 1.04), klinge=(-.86, -.16, -.34))
    aus2 = H | dict(lage=(0, -.06, -.24), huefte=(6, 0, -34), bauch=(3, 0, -10), brust=(4, 0, -20), handL=(-.36, -.18, 1.30), klinge=(-.72, .64, .10), fussL=((.24, .30, .13), (0, 0, 30)), fussR=((-.22, -.44, .13), (0, 0, 0)))
    m2 = aus2 | dict(lage=(0, -.10, -.21), huefte=(6, 0, 0), bauch=(2, 0, 0), brust=(5, 0, 0), handL=(.02, -.60, 1.42), klinge=(-.08, -1, .06), hieb=((0, 206, -36), .85, 1))
    e2 = m2 | dict(lage=(0, -.06, -.20), huefte=(2, 0, 30), bauch=(0, 0, 8), brust=(-2, 0, 22), handL=(.44, -.32, 1.50), klinge=(.86, -.20, .30), hieb=((0, 206, 0), 1.05, 1))
    n2 = e2 | dict(hieb=((0, 206, 30), 1.12, .05), handL=(.47, -.22, 1.52), klinge=(.88, .16, .34))
    g = lambda t: t
    return folge([(0, aus1), (6, aus1 | dict(handL=(.22, -.02, 2.08), klinge=(.36, .90, .24))), (9, m1, g), (12, e1, g), (17, n1, SCHNELL), (18, n1 | dict(hieb=((24, 72, 0), .001, .01))), (28, aus2), (31, aus2), (34, m2, g), (37, e2, g), (42, n2, SCHNELL), (43, n2 | dict(hieb=((0, 206, 30), .001, .01))), (56, aus1)], 56)


def flug():
    # Düsen zünden, abheben, Flügel ausfahren, drei Schläge, einfahren, landen
    n = 132; aus = []; unten = stehen()
    def stufe(a, b, x): return WEICH(min(1, max(0, (x - a) / (b - a))))
    for i in range(n + 1):
        w = 2 * math.pi * i / 33; s, c = math.sin(w), math.cos(w); f = .92 + .16 * math.sin(w * 6) + .08 * math.sin(w * 11) + .45
        luft = dict(STAND | dict(lage=(0, .02, .32 + .05 * c), huefte=(10 + 2 * s, 0, 4), bauch=(-3, 0, -2), brust=(-7, 0, -3), blick=(4, 0, 0), handL=(.66, -.14, 1.62 + .04 * c), handR=(-.62, -.24, 1.64 + .04 * c), klinge=(.62, -.60, .30), ellL=(.7, .6, -.5), ellR=(-.7, .6, -.5),
                                fussL=((.20, .16 + .02 * s, .46 + .05 * c), (34, 0, 8)), fussR=((-.21, .34 + .02 * c, .60 + .05 * c), (50, 0, -8)), fluegel=(1.0, 17 * s - 2, 12 - 12 * c), duese=f))
        hoch = stufe(10, 28, i) * (1 - stufe(112, 128, i)); auf = stufe(22, 36, i) * (1 - stufe(102, 114, i)); zuend = stufe(3, 9, i) * (1 - stufe(122, 129, i))
        h = {k: mische(v, luft.get(k, v), hoch) for k, v in STAND.items()}; h["duese"] = f * zuend; h["fluegel"] = (auf, luft["fluegel"][1] * auf, luft["fluegel"][2] * auf); aus.append(h)
    return aus


def feger():
    steh = STAND | dict(blick=(0, 0, 0), huefte=(8, 0, 0), brust=(6, 0, 0), lage=(0, .05, -.16), handL=(.52, -.10, 1.02), klinge=(.5, .75, .30), fussL=((.22, -.20, .13), (0, 0, 10)), fussR=((-.24, .28, .13), (0, 0, -20)))
    rutsch = steh | dict(lage=(0, .34, -.94), huefte=(-52, 0, 24), bauch=(14, 0, 0), brust=(16, 0, -6), handL=(.62, .52, .52), klinge=(.55, .75, .38), handR=(-.46, .02, .84), fussR=((-.10, -.60, .13), (-46, 0, 0)), fussL=((.32, -.06, .11), (-6, 0, 34)), knieL=(.6, -.5, .8), duese=.28)
    tritt = rutsch | dict(huefte=(-52, 0, -30), brust=(16, 0, 14), fussR=((.42, -.44, .20), (-46, 0, 40)), hieb=((0, 0, 20), .001, .01))
    return folge([(0, steh), (9, rutsch, SCHNELL), (18, rutsch | dict(lage=(0, .30, -.95))), (24, tritt, SCHNELL), (32, tritt), (46, steh)], 46)


def stueck(w):
    """Zu welchem Kleidungsstück ein Punkt gehört, abzulesen an seinem Knochen. Jede Platte hängt an genau einem."""
    k = max(w, key=w.get).split(".")[0]
    return "Schuhe" if k in ("fuss", "duese") else "Unterteil" if k in ("huefte", "oberschenkel", "unterschenkel") or k.startswith("schurz") else "Oberteil"


def anzugteile(b, F=None, welche=("Oberteil", "Unterteil", "Schuhe")):
    """Der Anzug in Ober-, Unterteil und Stiefeln, die Verschattung noch am ganzen Anzug gemessen."""
    F = F or T.baue("Anzug", b); me = bpy.data.meshes.new("Probe"); me.from_pydata(F.p, [], F.f); me.update()
    ao = list(verschattung(F.p, me, F.f, .22, 32, None, 0.0)); bpy.data.meshes.remove(me); art = [stueck(w) for w in F.w]
    assert all(len({art[i] for i in f}) == 1 for f in F.f), "eine Fläche gehört zu zwei Teilen"
    for t in welche:
        N, neu = Form(), {}
        for i in range(len(F.p)):
            if art[i] == t: neu[i] = len(N.p); N.p.append(F.p[i]); N.c.append(F.c[i]); N.m.append(F.m[i]); N.w.append(F.w[i])
        N.f = [tuple(neu[i] for i in f) for f in F.f if f[0] in neu]
        yield N.netz(f"{t}_{b}", kante=34, ao=[ao[i] for i in neu])


def export(nur=None):
    leeren(); netze = []
    for b in nur or T.BUCHSTABEN:
        netze += anzugteile(b)
        for t in T.TEILE:
            F = T.baue(t, b)
            if t == "Schwert": bogen(F, 1.80 if b == "K" else 1.62)
            netze.append(senke(F).netz(f"{t}_{b}", kante=34, schatten=.22, strahlen=32))
    if not nur:
        for (t, b) in PS.NEU:
            if t in ("Oberteil", "Unterteil", "Schuhe"): netze += anzugteile(b, PS.hole(t, b), (t,))
            else: netze.append(senke(PS.hole(t, b)).netz(f"{t}_{b}", kante=60 if (t, b) in (("Gesicht", "I"), ("Haare", "I"), ("Haare", "L")) else 34, schatten=.16 if t in ("Gesicht", "Haare", "Klappe") else .22, strahlen=32))
        netze.append(T.baue("Fluegel", "L").netz("Fluegel_L", kante=34, schatten=.22, strahlen=32))
        for b in (*T.BUCHSTABEN, *(b for t, b in PS.NEU if t == "Helm")): netze.append(senke(PS.offen(PS.hole("Helm", b))).netz(f"Helmoffen_{b}", kante=34, schatten=.22, strahlen=32))
    tilda.GELENKE = GELENKE; ar = tilda.skelett(netze[0]); ar.name = "PapaKai"
    for ob in netze[1:]: ob.parent = ar; ob.modifiers.new("Skelett", "ARMATURE").object = ar
    for f in (stehen, rennen, schuss, schwert, flug, feger): aktion(ar, f.__name__, f())
    bpy.context.scene.render.fps = BILDRATE
    ausgeben("entwuerfe-kai", animation=True)


if __name__ == "__main__" and "export" in sys.argv: export()
