"""Bewegungen für Tilda. Füße folgen Zielpunkten, damit sie sauber aufsetzen.

Winkel in Grad. Körper: + beugt nach vorn. Arme: + schwingt nach vorn. Füße: + streckt die Zehen nach unten.
Vorn ist -Y. Alle Bewegungen laufen auf der Stelle, das Tempo gibt das Spiel vor.
"""
import math
import bpy
from mathutils import Vector, Matrix, Quaternion
from gemeinsam import studio, kamera, bild, bogen, Form, farbe

BPS = 30


def rx(g): return Matrix.Rotation(math.radians(g), 3, "X")
def ry(g): return Matrix.Rotation(math.radians(g), 3, "Y")
def rz(g): return Matrix.Rotation(math.radians(g), 3, "Z")


def kurve(tab, t):
    """Weiche Kurve durch Stützpunkte [(Zeit 0..1, Wert oder Tupel)], im Kreis geschlossen."""
    n = len(tab)
    t %= 1
    i = max((k for k in range(n) if tab[k][0] <= t), default=n - 1)
    def P(k):
        z, v = tab[k % n]
        return z + (k // n), Vector(v if isinstance(v, tuple) else (v, 0, 0))
    t0, a = P(i - 1); t1, b = P(i); t2, c = P(i + 1); t3, d = P(i + 2)
    if t < t1: t += 1
    u = (t - t1) / (t2 - t1)
    m1 = (c - a) / (t2 - t0) * (t2 - t1)
    m2 = (d - b) / (t3 - t1) * (t2 - t1)
    v = b * (2 * u ** 3 - 3 * u * u + 1) + m1 * (u ** 3 - 2 * u * u + u) + c * (3 * u * u - 2 * u ** 3) + m2 * (u ** 3 - u * u)
    return v if isinstance(tab[0][1], tuple) else v.x


def weich(a, b, t):
    t = min(max(t, 0), 1); t = t * t * (3 - 2 * t)
    if isinstance(a, dict):
        return {k: weich(a[k], b.get(k, a[k]), t) for k in a}
    if a is None or b is None: return a if t < .5 else b
    if isinstance(a, tuple):
        return tuple(x + (y - x) * t for x, y in zip(a, b))
    return a + (b - a) * t


RUHE = {
    "lage": (0, 0, 0), "dreh": (0, 0, 0),           # Hüfte: Versatz, (beugen, neigen, drehen)
    "bauch": (0, 0, 0), "brust": (0, 0, 0), "hals": (0, 0, 0), "kopf": (0, 0, 0),
    "fussL": (.02, 0, 0, 0), "fussR": (.02, 0, 0, 0),  # (nach außen, nach vorn, Höhe, Zehen)
    "armL": (0, 0, 0), "armR": (0, 0, 0),           # (vor, ab vom Körper, drehen)
    "ellL": 15.0, "ellR": 15.0, "handL": (0, 0, 0), "handR": (0, 0, 0),
    "lid": 0.0, "braue": 0.0, "mund": 0.0, "wehen": 0.0,
    "schulter": 0.0, "greifL": None, "greifR": None,                 # Handziel (seitlich, nach vorn, Höhe) statt Armwinkel
}


def setze(ar, p):
    """Rechnet eine Haltung in Knochendrehungen um."""
    p = {**RUHE, **p}
    B = ar.data.bones
    ruhe = {b.name: b.matrix_local.to_3x3() for b in B}
    kopf = {b.name: b.head_local.copy() for b in B}
    welt = {}
    d = p["dreh"]
    welt["huefte"] = rz(d[2]) @ ry(d[1]) @ rx(d[0])
    hp = kopf["huefte"] + Vector(p["lage"])

    def rel(n, m, eltern=None):
        e = eltern or B[n].parent.name
        welt[n] = welt[e] @ m
    for n in ("bauch", "brust", "hals", "kopf"):
        b = p[n]
        rel(n, rz(b[2]) @ ry(b[1]) @ rx(b[0]))
    for s, v in (("L", 1), ("R", -1)):
        a = p["arm" + s]
        rel("oberarm." + s, rz(a[2] * v) @ rx(-a[0]) @ ry(-a[1] * v))
        rel("unterarm." + s, rx(-p["ell" + s]))
        if p.get("greif" + s) is not None:     # Arm greift nach einem festen Punkt
            z = Vector(p["greif" + s]); ziel = Vector((z.x * v, -z.y, z.z))
            o, u, k = "oberarm." + s, "unterarm." + s, "hand." + s
            S = kopf["huefte"] + Vector(p["lage"]); vorher = "huefte"
            for n in ("bauch", "brust"):
                S = S + welt[vorher] @ (kopf[n] - kopf[vorher]); vorher = n
            S = S + welt["brust"] @ (kopf[o] - kopf["brust"]) + Vector((0, 0, p["schulter"]))
            l1, l2 = (kopf[u] - kopf[o]).length, (kopf[k] - kopf[u]).length
            w = ziel - S; L = min(max(w.length, .10), (l1 + l2) * .998); w.normalize()
            aus = Vector((v * .75, .35, -.55)); aus = (aus - w * aus.dot(w)).normalized()      # Ellbogen nach außen
            ca = min(max((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1), 1)
            t1 = w * ca + aus * math.sqrt(1 - ca * ca); K = S + t1 * l1; t2 = (S + w * L - K).normalized()
            def rahmen_(r, q):
                q = (q - r * q.dot(r)).normalized(); return Matrix((r, q, r.cross(q))).transposed()
            for n, t in ((o, t1), (u, t2)):
                r = (B[n].tail_local - B[n].head_local).normalized()
                welt[n] = rahmen_(t, Vector((0, -1, 0)) if abs(t.y) < .9 else Vector((0, 0, 1))) @ rahmen_(r, Vector((0, -1, 0))).transposed()
            r = (B[k].tail_local - B[k].head_local).normalized()
            finger = Vector((0, -.80, .25)).normalized().lerp(Vector((0, -.55, -.83)), p.get("lehn", 0)).normalized()
            welt[k] = rahmen_(finger, Vector((v * .2, -.3, -1))) @ rahmen_(r, Vector((-v, 0, 0))).transposed()
        else:
            h = p["hand" + s]
            rel("hand." + s, rz(h[2] * v) @ ry(h[1] * v) @ rx(h[0]))
        # Bein: Zwei-Knochen-Lösung zum Fußziel
        f = p["fuss" + s]
        o, u, k = "oberschenkel." + s, "unterschenkel." + s, "fuss." + s
        H = hp + welt["huefte"] @ (kopf[o] - kopf["huefte"])
        gier = rz(d[2])
        if len(f) > 4 and f[4]:   # Ziel im Hüftraum (für Drehungen in der Luft)
            A = H + welt["huefte"] @ Vector((f[0] * v, -f[1], f[2] - (kopf[o].z - kopf[k].z)))
            dreh = welt["huefte"]
        else:
            A = Vector((kopf[k].x + f[0] * v, kopf[k].y - f[1], kopf[k].z + f[2])) + gier @ Vector((p["lage"][0] * .5, 0, 0))
            dreh = gier
        l1, l2 = (kopf[u] - kopf[o]).length, (kopf[k] - kopf[u]).length
        w = A - H
        L = min(max(w.length, .12), (l1 + l2) * .998)
        w.normalize()
        vor = dreh @ Vector((v * .10, -1, 0))
        vor = (vor - w * vor.dot(w))
        if vor.length < .05: vor = dreh @ Vector((0, 0, 1))
        vor = (vor - w * vor.dot(w)).normalized()
        ca = (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L)
        ca = min(max(ca, -1), 1)
        t1 = w * ca + vor * math.sqrt(1 - ca * ca)
        K = H + t1 * l1
        t2 = (H + w * L - K).normalized()
        def rahmen(r, q):
            q = (q - r * q.dot(r)).normalized()
            return Matrix((r, q, r.cross(q))).transposed()
        seite = w.cross(vor).normalized() * -1
        for n, t in ((o, t1), (u, t2)):
            r = (B[n].tail_local - B[n].head_local).normalized()
            q0 = Vector((0, -1, 0)).cross(r).normalized()
            q1 = vor.cross(w).normalized()
            welt[n] = rahmen(t, q1) @ rahmen(r, q0).transposed()
        welt[k] = dreh @ rx(f[3])
    for n in ("lid.L", "lid.R"):
        rel(n, rx(p["lid"]))
    rel("braue.L", ry(-p["braue"])); rel("braue.R", ry(p["braue"]))
    rel("mund", Matrix.Identity(3))
    for b in B:
        pb = ar.pose.bones[b.name]
        pb.rotation_mode = "QUATERNION"
        n = b.name
        if n in welt:
            e = welt[b.parent.name] if b.parent else Matrix.Identity(3)
            D = e.transposed() @ welt[n]
            pb.rotation_quaternion = (ruhe[n].transposed() @ D @ ruhe[n]).to_quaternion()
        elif n.startswith(("zopf", "schal")):
            pb.rotation_quaternion = (ruhe[n].transposed() @ rx(-p["wehen"]) @ ruhe[n]).to_quaternion()
    ar.pose.bones["huefte"].location = ruhe["huefte"].transposed() @ Vector(p["lage"])
    ar.pose.bones["braue.L"].location = ar.pose.bones["braue.R"].location = (0, 0, 0)
    for n in ("oberarm.L", "oberarm.R"):     # Schultern hochziehen, wenn sie sich streckt
        ar.pose.bones[n].location = ruhe[n].transposed() @ (welt["brust"].transposed() @ Vector((0, 0, p["schulter"])))
    m = p["mund"]
    ar.pose.bones["mund"].scale = (1 - .25 * m, 1, 1 + 3.2 * m) if m >= 0 else (1, 1, 1)


SIN = lambda t, ph=0: math.sin(2 * math.pi * (t + ph))
COS = lambda t, ph=0: math.cos(2 * math.pi * (t + ph))


def stehen(t):
    a = SIN(t)
    blinz = max(0, 1 - abs(t - .62) * 26) + max(0, 1 - abs(t - .70) * 30)
    return {
        "lage": (.012 * SIN(t, .1), .01, -.085 + .013 * a), "dreh": (9, 1.5 * SIN(t, .1), -14),
        "bauch": (4 + 1.5 * a, 0, 4), "brust": (3 - 3 * a, 0, 6), "hals": (-4, 0, 3), "kopf": (-7 + 2.0 * SIN(t, -.12), 3, 6),
        "fussL": (.085, .20, 0, 0), "fussR": (.085, -.22, 0, 6),
        "armL": (38 + 3 * SIN(t, -.1), 22, 0), "ellL": 88 + 5 * a, "handL": (0, 0, -10),
        "armR": (-14 + 3 * SIN(t, -.05), 26, 0), "ellR": 92 - 4 * a, "handR": (0, 0, -10),
        "lid": 62 * min(blinz, 1), "braue": 6, "wehen": 0,
    }


def rennen(t):
    fuss = [(0, (.34, .015, -22)), (.10, (.14, 0, 0)), (.22, (-.22, .0, 14)), (.33, (-.50, .10, 52)), (.46, (-.60, .48, 98)),
            (.62, (-.12, .62, 70)), (.78, (.40, .50, 10)), (.90, (.52, .22, -18))]
    def bein(q):
        y, z, zeh = kurve(fuss, q)
        return (-.025, y, max(z, 0), zeh)
    s = COS(t, -.02)
    def arm(q):
        c = COS(q, -.02)
        return (-12 - 62 * c, 16 + 6 * c, -8), 96 - 26 * c
    aL, eL = arm(t); aR, eR = arm(t + .5)
    return {
        "lage": (0, -.03, -.085 + .062 * math.cos(4 * math.pi * (t - .43))), "dreh": (19, 4 * SIN(t, .05), 15 * s),
        "bauch": (7, 0, -9 * s), "brust": (7 + 2 * math.cos(4 * math.pi * t), 0, -22 * s), "hals": (-10, 0, 7 * s), "kopf": (-16 + 2 * math.cos(4 * math.pi * (t - .1)), 0, 9 * s),
        "fussL": bein(t), "fussR": bein(t + .5), "armL": aL, "ellL": eL, "armR": aR, "ellR": eR,
        "braue": 12, "mund": .12, "lid": 6,
    }


def gehen(t):
    fuss = [(0, (.30, .015, -20)), (.10, (.20, 0, 0)), (.35, (-.10, 0, 4)), (.55, (-.32, .07, 38)), (.70, (-.16, .17, 40)), (.85, (.20, .11, 0))]
    def bein(q):
        y, z, zeh = kurve(fuss, q)
        return (-.012, y, max(z, 0), zeh)
    s = COS(t)
    return {
        "lage": (.012 * SIN(t), 0, -.045 + .020 * math.cos(4 * math.pi * (t - .32))), "dreh": (4, 4 * SIN(t), 9 * s),
        "bauch": (2, -2 * SIN(t), -6 * s), "brust": (1, -2 * SIN(t), -12 * s), "hals": (-2, 0, 4 * s), "kopf": (-4 + 2 * math.cos(4 * math.pi * t), 0, 6 * s),
        "fussL": bein(t), "fussR": bein(t + .5),
        "armL": (4 - 32 * COS(t, -.04), 6, 0), "ellL": 34 - 16 * COS(t, -.08), "armR": (4 + 32 * COS(t, -.04), 6, 0), "ellR": 34 + 16 * COS(t, -.08),
        "braue": 3,
    }


HOCKE = {
    "lage": (0, .05, -.36), "dreh": (34, 0, -8), "bauch": (14, 0, 0), "brust": (12, 0, 4), "hals": (-14, 0, 0), "kopf": (-24, 0, 4),
    "fussL": (.08, .12, 0, 0), "fussR": (.08, -.12, 0, 10), "armL": (-58, 26, 0), "ellL": 34, "armR": (-62, 26, 0), "ellR": 34, "braue": 14, "lid": 8,
}


def steigen(t):
    f = SIN(t)
    return {
        "lage": (0, 0, .03), "dreh": (4, 0, -8), "bauch": (-4, 0, 3), "brust": (-8, 0, 8), "hals": (-6, 0, 0), "kopf": (-12, 0, 4),
        "fussL": (.0, .20, .40, 30, 1), "fussR": (.0, -.20, .03, 62, 1),
        "armL": (150 + 4 * f, 14, 0), "ellL": 22, "armR": (-38 + 4 * f, 30, 0), "ellR": 30, "braue": 10, "mund": .3, "wehen": 10,
    }


def gipfel(t):
    f = SIN(t)
    return {
        "lage": (0, 0, .03), "dreh": (12, 0, -6), "bauch": (8, 0, 0), "brust": (4, 0, 4), "hals": (-6, 0, 0), "kopf": (-10, 0, 4),
        "fussL": (.02, .24, .46, 26, 1), "fussR": (.02, -.14, .34, 52, 1),
        "armL": (72 + 5 * f, 44, 0), "ellL": 44, "armR": (8 + 5 * f, 62, 0), "ellR": 44, "braue": 4, "mund": .1,
    }


def fallen(t):
    f = SIN(t)
    return {
        "lage": (0, 0, .03), "dreh": (-4, 2 * f, -10), "bauch": (4, 0, 3), "brust": (8, 0, 6), "hals": (6, 0, 0), "kopf": (12, 0, 4),
        "fussL": (.05, .22, .26 + .03 * f, 24, 1), "fussR": (.05, -.16, .12 - .03 * f, 40, 1),
        "armL": (110 + 7 * f, 48, 0), "ellL": 34 + 6 * f, "armR": (118 - 7 * f, 62, 0), "ellR": 30 - 6 * f, "braue": -10, "mund": .55, "lid": -8, "wehen": -30,
    }


def landen(t):
    if t < .12: return weich(weich(RUHE, fallen(0), 1), {**RUHE, **TIEF}, t / .12)
    if t < .34: return {**RUHE, **TIEF}
    return weich({**RUHE, **TIEF}, {**RUHE, **stehen(0)}, (t - .34) / .66)


TIEF = {
    "lage": (0, .06, -.44), "dreh": (40, 0, -16), "bauch": (16, 0, 4), "brust": (10, 0, 8), "hals": (-16, 0, 0), "kopf": (-28, 0, 6),
    "fussL": (.12, .24, 0, 0), "fussR": (.12, -.24, 0, 28), "armL": (54, 18, 0), "ellL": 20, "armR": (-60, 46, 0), "ellR": 22,
    "braue": 16, "lid": 12, "mund": .05,
}


# Kante: Der Ursprung der Figur liegt beim Hängen TIEFE unter der Oberkante und ABSTAND neben der Ecke (werte.ts, KANTE).
TIEFE, ABSTAND, INNEN, ZIEHT = 1.96, .34, .42, 34


def haengen(t):
    a, b = SIN(t), SIN(t, .2)
    return {
        "schulter": .13, "lage": (.012 * a, .11 + .012 * b, .15), "dreh": (3 + 2.0 * b, 1.5 * a, 0), "bauch": (-3, 0, 0), "brust": (4 + 1.5 * a, 0, 3), "hals": (-6, 0, 0), "kopf": (-26 + 2 * a, 0, -6),
        "fussL": (.01, .10 + .06 * b, .16, 34, 1), "fussR": (.015, -.10 + .07 * SIN(t, .1), .05, 48, 1),
        "greifL": (.20, ABSTAND + .015, TIEFE + .015), "greifR": (.17, ABSTAND + .015, TIEFE + .015), "braue": 13, "mund": .12, "lid": 4,
    }


def hochziehen(t):
    """Folgt genau der Bahn aus den Spielregeln, die Hände bleiben dabei fest auf der Kante."""
    auf = min(3 * t, 2); hoch = TIEFE * auf * (4 - auf) / 4
    rein = max(0, 5 * t - 2) * (INNEN + ABSTAND) / 3
    kante = (ABSTAND + .015 - rein, TIEFE + .015 - hoch)
    stuetz = weich(0., 1., (t - .22) / .28); frei = weich(0., 1., (t - .74) / .20)
    zug = {**RUHE, **haengen(0)}
    knie = {
        "schulter": 0.0, "lage": (0, .02, -.16), "dreh": (26, 0, -4), "bauch": (22, 0, 0), "brust": (14, 0, 0), "hals": (-12, 0, 0), "kopf": (-26, 0, 0),
        "fussL": (.05, .30, .58, 0, 1), "fussR": (.03, .06, .34, 30, 1), "braue": 16, "mund": .28, "lid": 14,
    }
    h = weich({**zug, "greifL": 0, "greifR": 0}, {**RUHE, **knie, "greifL": 0, "greifR": 0}, (t - .06) / .34)
    ende = {**RUHE, **TIEF, "lage": (0, .04, -.34), "fussL": (.10, .20, 0, 0, 0), "fussR": (.10, -.20, 0, 20, 0), "greifL": 0, "greifR": 0}
    k = weich(0., 1., (t - .56) / .16)
    if k > 0:
        fl, fr = h["fussL"], h["fussR"]
        h = weich({**h, "fussL": 0, "fussR": 0}, {**ende, "fussL": 0, "fussR": 0}, k)
        am = 0 if k > .5 else 1
        h["fussL"] = tuple(weich(a, b, k) for a, b in zip(fl[:4], ende["fussL"][:4])) + (am,)
        h["fussR"] = tuple(weich(a, b, k) for a, b in zip(fr[:4], ende["fussR"][:4])) + (am,)
    if frei < .5:
        h["greifL"], h["greifR"] = (.20, *kante), (.17, *kante)
    else:
        h["greifL"] = h["greifR"] = None
    h["lehn"] = stuetz
    return h


def absprung(t):
    return weich({**RUHE, **stehen(0)}, {**RUHE, **HOCKE}, t * 1.6)


def salto(t):
    dreh = 360 * (t * t * (3 - 2 * t) * .55 + t * .45)
    auf = max(0, (t - .72) / .28)
    eng = {
        "lage": (0, 0, .10), "bauch": (26, 0, 0), "brust": (22, 0, 0), "hals": (12, 0, 0), "kopf": (14, 0, 0),
        "fussL": (.0, .28, .60, 30, 1), "fussR": (.0, .20, .52, 36, 1), "armL": (72, 6, 0), "ellL": 96, "armR": (66, 6, 0), "ellR": 100,
        "braue": 14, "mund": .3,
    }
    h = weich({**RUHE, **steigen(0), "fussL": (0, .20, .40, 30, 1), "fussR": (0, -.2, .03, 62, 1)}, {**RUHE, **eng}, t / .16)
    h = weich(h, {**RUHE, **gipfel(0)}, auf)
    h["dreh"] = (dreh, 0, 0)
    return h


def wenden(t):
    return {
        "lage": (0, .17, -.20), "dreh": (-16, 0, -26), "bauch": (4, 0, 0), "brust": (14, 0, 12), "hals": (4, 0, 0), "kopf": (2, 0, 12),
        "fussL": (.10, .34, 0, -10), "fussR": (.10, -.16, 0, 4), "armL": (54, 54, 0), "ellL": 40, "armR": (-20, 66, 0), "ellR": 50, "braue": 14, "mund": .15,
    }


ALLE = (("stehen", stehen, 72, True), ("gehen", gehen, 28, True), ("rennen", rennen, 20, True), ("absprung", absprung, 5, False),
        ("steigen", steigen, 12, True), ("gipfel", gipfel, 12, True), ("fallen", fallen, 14, True), ("landen", landen, 18, False),
        ("salto", salto, 16, False), ("wenden", wenden, 4, True),
        ("haengen", haengen, 60, True), ("hochziehen", hochziehen, 17, False))


def alle(ar, gelenke):
    bpy.context.scene.render.fps = BPS
    ar.animation_data_create()
    for name, f, n, kreis in ALLE:
        act = bpy.data.actions.new(name)
        act.use_fake_user = True
        ar.animation_data.action = act
        vorher = {}
        for i in range(n + 1):
            setze(ar, f(i / n if not kreis else (i / n) % 1))
            for pb in ar.pose.bones:
                q = pb.rotation_quaternion
                if pb.name in vorher and vorher[pb.name].dot(q) < 0:
                    pb.rotation_quaternion = q = -q
                vorher[pb.name] = q.copy()
                pb.keyframe_insert("rotation_quaternion", frame=i)
            for kn in ("huefte", "oberarm.L", "oberarm.R"): ar.pose.bones[kn].keyframe_insert("location", frame=i)
            ar.pose.bones["mund"].keyframe_insert("scale", frame=i)
    ar.animation_data.action = bpy.data.actions["stehen"]


VIELE = ("rennen", "gehen", "salto", "landen", "hochziehen")


def pruefen(ar):
    studio(300, 340, 12)
    b = Form(); b.kasten((0, 0, -.05), (8, 8, .1), farbe("#6d6a80")); b.netz("Boden", strahlen=1)
    k = Form(); k.kasten((0, -ABSTAND - 1.5, TIEFE - .25), (3, 3, .5), farbe("#8d8577")); kiste = k.netz("Kiste", strahlen=1)
    ar.animation_data_create(); ar.animation_data.action = None
    namen = []
    for name, f, n, _ in ALLE:
        for i in range(8 if name in VIELE else 2):
            zahl = 8 if name in VIELE else 2
            setze(ar, f(i / zahl if zahl == 8 else i * .9))
            hoch = .5 if name in ("salto", "steigen", "gipfel", "fallen") else 0
            ar.location = (0, 0, hoch)
            kiste.hide_render = name not in ("haengen", "hochziehen")
            if name in ("haengen", "hochziehen"):
                t = i / (zahl - 1) if name == "hochziehen" else 0
                if name == "hochziehen": setze(ar, f(t))
                auf = min(3 * t, 2); ar.location = (0, -max(0, 5 * t - 2) * (INNEN + ABSTAND) / 3, TIEFE * auf * (4 - auf) / 4)
                kamera((-6.6, -1.6, 2.6), (0, -.3, 1.9), 52); bild(f"b_{name}_{i}"); namen.append(f"b_{name}_{i}"); continue
            kamera((-5.2, -3.0, 1.5), (0, 0, .98 + hoch * .8), 72)
            bild(f"b_{name}_{i}")
            namen.append(f"b_{name}_{i}")
    bogen(namen, "tilda_bewegung", 8)
