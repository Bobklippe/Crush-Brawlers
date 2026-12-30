"""Bewegungen für Tilda. Füße folgen Zielpunkten, damit sie sauber aufsetzen.

Winkel in Grad. Körper: + beugt nach vorn. Arme: + schwingt nach vorn. Füße: + streckt die Zehen nach unten.
Vorn ist -Y. Alle Bewegungen laufen auf der Stelle, das Tempo gibt das Spiel vor.
"""
import math
import os
import bpy
from mathutils import Vector, Matrix, Quaternion
import handgelenk
from gemeinsam import studio, kamera, bild, bogen, Form, farbe

BPS = 30
HAELT_IN = "hammer"      # Knochen der Waffe für handgelenk.py, Adnaya hat keine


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


def bogen_(a, b, u):
    """Richtung von a nach b im Bogen drehen. Geradlinig gemischt würde die Klinge in der Mitte umspringen."""
    a, b = Vector(a).normalized(), Vector(b).normalized(); w = a.angle(b); q = a.cross(b)
    if w < 1e-3: return tuple(b)
    if q.length < 1e-3: q = Vector((1, 0, 0))
    return tuple(Matrix.Rotation(w * u, 3, q.normalized()) @ a)


def weich(a, b, t):
    t = min(max(t, 0), 1); t = t * t * (3 - 2 * t)
    if isinstance(a, dict):
        return {k: bogen_(a[k], b[k], t * t * (3 - 2 * t)) if k == "klinge" and a[k] and b.get(k) else weich(a[k], b.get(k, a[k]), t) for k in a}
    if a is None or b is None: return a if t < .5 else b
    if isinstance(a, tuple):
        return tuple(x + (y - x) * t for x, y in zip(a, b))
    return a + (b - a) * t


BEIDE = .15      # so weit hinter der rechten greift die linke Hand an den Stiel
RUHE = {
    "lage": (0, 0, 0), "dreh": (0, 0, 0),           # Hüfte: Versatz, (beugen, neigen, drehen)
    "bauch": (0, 0, 0), "brust": (0, 0, 0), "hals": (0, 0, 0), "kopf": (0, 0, 0),
    "fussL": (.02, 0, 0, 0), "fussR": (.02, 0, 0, 0),  # (nach außen, nach vorn, Höhe, Zehen)
    "armL": (0, 0, 0), "armR": (0, 0, 0),           # (vor, ab vom Körper, drehen)
    "ellL": 15.0, "ellR": 15.0, "handL": (0, 0, 0), "handR": (0, 0, 0),
    "lid": 0.0, "braue": 0.0, "mund": 0.0, "wehen": 0.0,
    "hammer": 0.0, "gross": 1.0, "beide": 0.0,       # Hammer: 0 am Rücken, 1 in der rechten Hand; Größe; linke Hand mit am Stiel
    "horn": 0.0,                                     # Nebelhorn in der linken Hand (nur Onno)
    "kreis": 0.0,                                   # ganze Drehung um die Hochachse, die die Füße mitmachen (sonst verknoten sich die Beine)
    "mit": None,                                     # siehe `mischbar`
    "geradeaus": 0.0,                                 # 1: Füße und Knie zeigen geradeaus, auch wenn sich die Hüfte dreht (Gehen, Rennen)
    "schulter": 0.0, "greifL": None, "greifR": None,                 # Handziel (seitlich, nach vorn, Höhe) statt Armwinkel
}


def bezug(t):
    """Zweite Richtung für die Verdrehung eines Arms. Gleitet, wenn der Arm nach vorn zeigt, statt umzuspringen."""
    u = min(max((abs(t.y) - .55) / .40, 0), 1); u = u * u * (3 - 2 * u)
    return Vector((0, -(1 - u), u))


def mischbar(f):
    """`mit` = (andere Haltung, Anteil 0 bis 1 dieser Haltung): mischt fertige Drehungen je Gelenk statt Winkelzahlen.
    Nötig, wenn zwei Haltungen weit auseinanderliegen, sonst verdrehen sich Arme und Beine unterwegs."""
    def g(ar, p):
        m = p.get("mit")
        if m and m[1] < 1:
            g(ar, m[0]); alt = {b.name: (b.rotation_quaternion.copy(), b.location.copy(), b.scale.copy()) for b in ar.pose.bones}
            f(ar, {**p, "mit": None}); u = max(m[1], 0)
            for b in ar.pose.bones: q, o, k = alt[b.name]; b.rotation_quaternion = q.slerp(b.rotation_quaternion, u); b.location = o.lerp(b.location, u); b.scale = k.lerp(b.scale, u)
        else: f(ar, {**p, "mit": None})
    return g


def sanft(t): t = min(max(t, 0), 1); return t * t * (3 - 2 * t)


@mischbar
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
    ort = {"huefte": kopf["huefte"] + Vector(p["lage"])}
    for n in ("bauch", "brust"):
        e = B[n].parent.name
        ort[n] = ort[e] + welt[e] @ (kopf[n] - kopf[e])
    for s, v in (("R", -1), ("L", 1)):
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
                welt[n] = rahmen_(t, bezug(t)) @ rahmen_(r, Vector((0, -1, 0))).transposed()
            r = (B[k].tail_local - B[k].head_local).normalized()
            finger = Vector((0, -.80, .25)).normalized().lerp(Vector((0, -.55, -.83)), p.get("lehn", 0)).normalized()
            welt[k] = rahmen_(finger, Vector((v * .2, -.3, -1))) @ rahmen_(r, Vector((-v, 0, 0))).transposed()
        else:
            h = p["hand" + s]
            rel("hand." + s, rz(h[2] * v) @ ry(h[1] * v) @ rx(h[0]))
        e = "brust"
        for n in ("oberarm." + s, "unterarm." + s, "hand." + s):
            ort[n] = ort[e] + welt[e] @ (kopf[n] - kopf[e]) + (Vector((0, 0, p["schulter"])) if e == "brust" else Vector())
            e = n
        if s == "L" and p["beide"] > 0:        # linke Hand greift mit an den Stiel
            hr = "hand.R"
            stiel = (welt[hr] @ Vector((0, -1, 0))).normalized()
            o, u, k = "oberarm.L", "unterarm.L", "hand.L"
            griff = ort[hr] + welt[hr] @ Vector((-.02, 0, -.075)) - stiel * BEIDE
            S = ort[o]; l1, l2 = (kopf[u] - kopf[o]).length, (kopf[k] - kopf[u]).length
            frei = {n: welt[n].copy() for n in (o, u, k)}
            ziel = griff - (griff - S).normalized() * .07
            w = ziel - S; L = min(max(w.length, .10), (l1 + l2) * .998); w.normalize()
            aus = Vector((.8, .2, -.6)); aus = (aus - w * aus.dot(w)).normalized()
            ca = min(max((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1), 1)
            t1 = w * ca + aus * math.sqrt(1 - ca * ca); K = S + t1 * l1; t2 = (S + w * L - K).normalized()
            def rahmen2(r, q):
                q = (q - r * q.dot(r)).normalized(); return Matrix((r, q, r.cross(q))).transposed()
            for n, t in ((o, t1), (u, t2)):
                r = (B[n].tail_local - B[n].head_local).normalized()
                welt[n] = rahmen2(t, bezug(t)) @ rahmen2(r, Vector((0, -1, 0))).transposed()
            r = (B[k].tail_local - B[k].head_local).normalized()
            f_ = (t2 - stiel * t2.dot(stiel)).normalized()
            welt[k] = rahmen2(f_, stiel) @ rahmen2(r, Vector((0, -1, 0))).transposed()
            if p["beide"] < 1:
                for n in frei: welt[n] = frei[n].to_quaternion().slerp(welt[n].to_quaternion(), p["beide"]).to_matrix()
        # Bein: Zwei-Knochen-Lösung zum Fußziel
        f = p["fuss" + s]
        o, u, k = "oberschenkel." + s, "unterschenkel." + s, "fuss." + s
        H = hp + welt["huefte"] @ (kopf[o] - kopf["huefte"])
        gier = rz(p["kreis"] + (d[2] - p["kreis"]) * (1 - p["geradeaus"]))
        if len(f) > 4 and f[4]:   # Ziel im Hüftraum (für Drehungen in der Luft)
            A = H + welt["huefte"] @ Vector((f[0] * v, -f[1], f[2] - (kopf[o].z - kopf[k].z)))
            dreh = welt["huefte"]
        else:
            A = rz(p["kreis"]) @ Vector((kopf[k].x + f[0] * v, kopf[k].y - f[1], kopf[k].z + f[2])) + gier @ Vector((p["lage"][0] * .5, 0, 0))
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
    pb = ar.pose.bones["hammer"]
    pb.location, pb.rotation_quaternion, pb.scale = (0, 0, 0), (1, 0, 0, 0), (1, 1, 1)
    if p["hammer"] > 0:
        b, hr = B["hammer"], "hand.R"
        ri = (b.tail_local - b.head_local).normalized()
        qu = ri.cross(Vector((0, 1, 0))).normalized()
        stiel, vorn = welt[hr] @ Vector((0, -1, 0)), welt[hr] @ Vector((-.25, 0, -1)).normalized()
        von = Matrix((ri, -qu, ri.cross(-qu))).transposed(); nach = Matrix((stiel, vorn, stiel.cross(vorn))).transposed()
        D = nach @ von.transposed()
        T = Matrix.Translation(ort[hr] + welt[hr] @ Vector((-.02, 0, -.075)) - stiel * .02) @ (D @ ruhe["hammer"]).to_4x4()
        E = Matrix.Translation(ort["brust"]) @ (welt["brust"] @ ruhe["brust"]).to_4x4()
        M = (B["brust"].matrix_local.inverted() @ b.matrix_local).inverted() @ E.inverted() @ T
        h = min(p["hammer"], 1)
        pb.location = M.to_translation() * h
        pb.rotation_quaternion = Quaternion((1, 0, 0, 0)).slerp(M.to_quaternion(), h)
        g = (p["gross"] - 1) * h
        pb.scale = (1 + g,) * 3 if "kette1" in ar.pose.bones else (1 + g * 1.7, 1 + g, 1 + g * 1.7)      # in der Wucht wird vor allem der Kopf dicker
    if "horn" in ar.pose.bones: ar.pose.bones["horn"].scale = (max(p["horn"], .001),) * 3
    ar.pose.bones["huefte"].location = ruhe["huefte"].transposed() @ Vector(p["lage"])
    ar.pose.bones["braue.L"].location = ar.pose.bones["braue.R"].location = (0, 0, 0)
    for n in ("oberarm.L", "oberarm.R"):     # Schultern hochziehen, wenn sie sich streckt
        ar.pose.bones[n].location = ruhe[n].transposed() @ (welt["brust"].transposed() @ Vector((0, 0, p["schulter"])))
    m = p["mund"]
    ar.pose.bones["mund"].scale = (1 - .25 * m, 1, 1 + 3.2 * m) if m >= 0 else (1, 1, 1)


SIN = lambda t, ph=0: math.sin(2 * math.pi * (t + ph))
COS = lambda t, ph=0: math.cos(2 * math.pi * (t + ph))


# Alle Gangarten: Bei t = 0 setzt der linke Fuß vorn auf. Dann ist die linke Hüfte vorn (dreh -) und die linke Schulter hinten (brust +).
# Die Hüfte steht über dem Standbein und ist dort hoch (dreh, zweite Zahl -). Arme kommen später, Unterarm und Hand noch später.
def beine(tab, stand, vorn, weg, spur, x=0, mass=1, heben=.085, zehen=42):
    """Fußbahnen. `stand`: Anteil der Runde am Boden, `weg`: Meter je Runde wie `geht` und `rennt` in src/bild/figur.ts, sonst rutscht der Fuß.
    `tab`: Schwungphase, `x`: seitlicher Versatz der Hüfte, damit der Standfuß liegen bleibt."""
    v = weg / mass; p = lambda u, z, w: (u, (vorn - v * u, z, w))
    punkte = [(0, (vorn, .02, -16)), p(.06, 0, 0), p(stand * .5, 0, 0), p(stand * .78, .012, 10), p(stand, heben, zehen), *tab]
    return lambda q, s: (lambda k: (spur - s * x * mass * .5, k[0], max(k[1], 0), k[2]))(kurve(punkte, q))


def takt(t, *tab):
    """Kurve je Schritt, also zweimal in der Runde. 0 ist das Aufsetzen."""
    return kurve(list(tab), 2 * t)


def auch(h, f):
    """`f` auch auf die beigemischte Haltung anwenden."""
    n = f(h); return {**n, "mit": (f(h["mit"][0]), h["mit"][1])} if h.get("mit") else n


def ausklang(h, st, z, n, ab=9):
    """Gleitet am Ende in die Grundhaltung `st`. Den Anfang übernimmt die Trägheit im Spiel (src/bild/traegheit.ts)."""
    return h if z <= n - ab else {**h, "mit": (st, 1 - sanft((z - n + ab) / ab))} if z < n else st


def stehen(t):
    """Federt auf den Ballen, Gewicht hinten rechts, jederzeit bereit loszuspringen. Zwei Wippen je Runde, das zweite kleiner."""
    f = lambda spaet=0: (.85 + .15 * SIN(t, .25)) * SIN(2 * t - spaet, .06 * SIN(2 * t - spaet)); w = lambda spaet=0: SIN(t, -spaet); a = f()
    blinz = max(0, 1 - abs(t - .62) * 26) + max(0, 1 - abs(t - .70) * 30)
    return {
        "lage": (-.030 + .014 * w(), .015, -.080 + .017 * a), "dreh": (8 - 1.0 * a, 5 + 1.2 * w(), -16 + 1.5 * w(.05)),
        "bauch": (4 + 1.2 * f(.03), -3 - .6 * w(.05), 4), "brust": (3 - 2.6 * f(.06), -5 - .8 * w(.08), 7), "hals": (-4, 1, 3), "kopf": (-6 + 1.8 * f(.13), 4 - 1.0 * w(.12), 6 + 2 * w(.2)),
        "fussL": (.075, .20, 0, 2 + 3 * max(0, a)), "fussR": (.060, -.19, 0, 12 + 7 * a),
        "armL": (34 + 3.5 * f(.10), 13 + 1.5 * f(.08), -8), "ellL": 84 + 6 * f(.16), "handL": (4 * f(.22), 0, -10),
        "armR": (-10 + 3 * f(.12), 17 + 1.5 * f(.08), 0), "ellR": 82 - 5 * f(.18), "handR": (-4 * f(.24), 0, -10),
        "lid": 62 * min(blinz, 1), "braue": 6, "wehen": 0,
    }


def rennen(t):
    """Leicht und schnell: kurzer Bodenkontakt auf dem Ballen, lange Flugphase, Ellbogen dicht am Körper."""
    c = lambda spaet=0: COS(t, -.02 - spaet); x = .010 * SIN(t, .02); hoch = takt(t, (0, -.02), (.26, -.13), (.55, -.02), (.80, .02)); nick = lambda ph: math.cos(4 * math.pi * (t - ph))
    f = beine([(.37, (-.56, .30, 78)), (.50, (-.40, .56, 98)), (.64, (-.02, .60, 62)), (.78, (.42, .46, 6)), (.91, (.48, .17, -10))], .24, .34, 3.7, -.030, x, heben=.12, zehen=52)
    return {
        "geradeaus": 1.0, "lage": (x, -.03, hoch), "dreh": (18 + 2 * nick(.14), -5 * SIN(t, .06), -14 * c()),
        "bauch": (6, 2 * SIN(t, .04), 9 * c(.02)), "brust": (6 + 2.5 * nick(.18), 3 * SIN(t, .02), 22 * c(.04)), "hals": (-9, 0, -7 * c(.05)), "kopf": (-15 - 2.5 * nick(.22), 0, -9 * c(.06)),
        "fussL": f(t, 1), "fussR": f(t + .5, -1), "armL": (-12 - 58 * c(.03), 10 + 5 * c(.03), -10), "ellL": 94 - 26 * c(.09), "armR": (-12 + 58 * c(.03), 10 - 5 * c(.03), -10), "ellR": 94 + 26 * c(.09),
        "handL": (-8 * c(.15), 0, 0), "handR": (8 * c(.15), 0, 0), "braue": 12, "mund": .12, "lid": 6,
    }


def gehen(t):
    """Beschwingt: rollt über den Ballen ab und hebt sich bei jedem Schritt, Arme pendeln locker."""
    c = lambda spaet=0: COS(t, -.01 - spaet); x = .016 * SIN(t); nick = lambda ph: math.cos(4 * math.pi * (t - ph)); hoch = takt(t, (0, -.050), (.16, -.075), (.55, -.012), (.82, -.028))
    f = beine([(.60, (-.28, .17, 50)), (.74, (.08, .17, 22)), (.88, (.36, .09, -10))], .5, .36, 1.5, -.030, x, heben=.095, zehen=46)
    return {
        "geradeaus": 1.0, "lage": (x, 0, hoch), "dreh": (4, -5 * SIN(t, -.01), -9 * c()),
        "bauch": (2, 3 * SIN(t, -.03), 6 * c(.02)), "brust": (1 + 1.5 * nick(.12), 4 * SIN(t, -.05), 13 * c(.04)), "hals": (-2, 0, -4 * c(.05)), "kopf": (-4 - 2 * nick(.18), -2 * SIN(t, -.08), -6 * c(.06)),
        "fussL": f(t, 1), "fussR": f(t + .5, -1), "armL": (4 - 34 * c(.05), 4, -6), "ellL": 36 - 18 * c(.11), "armR": (4 + 34 * c(.05), 4, -6), "ellR": 36 + 18 * c(.11), "handL": (-9 * c(.18), 0, 0), "handR": (9 * c(.18), 0, 0),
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
    if t < .30: return {**RUHE, **TIEF}
    return {**RUHE, **TIEF, "mit": ({**RUHE, **stehen(0)}, 1 - sanft((t - .30) / .70))}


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
        "hammer": 0.0, "gross": 1.0, "beide": 0.0,       # Hammer: 0 am Rücken, 1 in der rechten Hand; Größe; linke Hand mit am Stiel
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
    return {**RUHE, **HOCKE, "mit": ({**RUHE, **stehen(0)}, sanft(t * 1.6))}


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


# ---------------------------------------------------------------- Kampf
# Zeiten wie in src/regeln/angriffe.ts: Anlauf, Treffer, Ende in Einzelbildern. Die Trefferpose steht genau beim Treffer.
def folge(dauer, *tab):
    """Haltungen an festen Einzelbildern. Kurz vor dem Treffer schnellt die Bewegung, danach schwingt sie aus."""
    tab = [(z, {**RUHE, **h}, art) for z, h, art in tab]
    def f(t):
        z = t * dauer
        for (a, h0, _), (b, h1, art) in zip(tab, tab[1:]):
            if z <= b:
                u = max(0, (z - a) / (b - a))
                u = u ** 2.2 if art == "zu" else 1 - (1 - u) ** 2.4 if art == "aus" else u * u * (3 - 2 * u)
                h = {}
                for k in h0:
                    x, y = h0[k], h1[k]
                    if k.startswith("fuss"):
                        x5, y5 = (x[4] if len(x) > 4 else 0), (y[4] if len(y) > 4 else 0)
                        h[k] = tuple(p + (q - p) * u for p, q in zip(x[:4], y[:4])) + (x5 if u < .5 else y5,)
                    elif x is None or y is None: h[k] = x if u < .5 else y
                    elif k == "klinge": h[k] = bogen_(x, y, u)
                    elif isinstance(x, tuple): h[k] = tuple(p + (q - p) * u for p, q in zip(x, y))
                    else: h[k] = x + (y - x) * u
                return h
        return tab[-1][1]
    return f


GARDE = {
    "lage": (0, 0, -.13), "dreh": (13, 0, -24), "bauch": (5, 0, 4), "brust": (4, 0, 8), "hals": (-6, 0, 4), "kopf": (-9, 0, 10),
    "fussL": (.08, .24, 0, 0), "fussR": (.08, -.24, 0, 16), "armL": (48, 18, 0), "ellL": 95, "armR": (10, 28, 0), "ellR": 112, "braue": 16, "lid": 6,
}
WUT = {"braue": 20, "lid": 4, "mund": .45}
def G(**x): return {**GARDE, **x}
def FLUG(**x):
    return {**GARDE, "lage": (0, 0, .03), "dreh": (6, 0, -10), "fussL": (.03, .18, .38, 30, 1), "fussR": (.03, -.16, .20, 50, 1), **x}


leicht = folge(16, (0, G(), ""),
    (2, G(dreh=(10, 0, -42), brust=(2, 0, -14), armR=(-38, 22, 0), ellR=122), "aus"),
    (4, G(lage=(0, -.13, -.17), dreh=(18, 0, 34), brust=(6, 0, 26), kopf=(-12, 0, -40), armR=(88, 6, 0), ellR=4, armL=(-20, 24, 0), ellL=110, fussL=(.08, .34, 0, 0), fussR=(.08, -.34, 0, 40), **WUT), "zu"),
    (7, G(lage=(0, -.13, -.17), dreh=(18, 0, 36), brust=(6, 0, 28), kopf=(-12, 0, -42), armR=(90, 5, 0), ellR=6, armL=(-22, 24, 0), ellL=110, fussL=(.08, .34, 0, 0), fussR=(.08, -.34, 0, 40), **WUT), ""),
    (16, G(), ""))
nach = folge(20, (0, G(lage=(0, -.10, -.15), dreh=(16, 0, 30), armR=(40, 10, 0), ellR=70), ""),
    (2, G(dreh=(4, 0, 20), fussR=(.02, .16, .42, 20, 0), armR=(-10, 40, 0), ellR=80), "aus"),
    (4, G(lage=(0, -.10, .0), dreh=(-22, 0, 40), bauch=(8, 0, 0), brust=(12, 0, -10), kopf=(4, 0, -30), fussL=(.03, .02, 0, 4), fussR=(-.06, .84, .86, -58), armR=(-34, 50, 0), ellR=40, armL=(60, 40, 0), ellL=70, **WUT), "zu"),
    (8, G(lage=(0, -.10, .0), dreh=(-20, 0, 42), bauch=(8, 0, 0), brust=(12, 0, -10), kopf=(4, 0, -30), fussL=(.03, .02, 0, 4), fussR=(-.06, .82, .80, -56), armR=(-30, 50, 0), ellR=40, armL=(56, 40, 0), ellL=70, **WUT), ""),
    (13, G(fussR=(.02, .24, .28, 0), dreh=(4, 0, 6)), ""), (20, G(), ""))
seite = folge(24, (0, G(), ""),
    (4, G(lage=(0, .06, -.16), dreh=(4, 0, -64), brust=(0, 0, -30), kopf=(-6, 0, 66), armR=(60, 96, 0), ellR=60, armL=(60, 10, 0), ellL=60, hammer=1), "aus"),
    (6, G(lage=(0, -.10, -.22), dreh=(16, 0, 14), brust=(6, 0, 24), kopf=(-10, 0, -20), armR=(98, 26, 0), ellR=10, handR=(72, 0, 85), armL=(-30, 40, 0), ellL=50, hammer=1, gross=1.15, fussL=(.10, .38, 0, 0), fussR=(.10, -.32, 0, 40), **WUT), "zu"),
    (10, G(lage=(0, -.12, -.23), dreh=(18, 0, 58), brust=(8, 0, 44), kopf=(-10, 0, -70), armR=(98, -14, 0), ellR=24, handR=(72, 0, 85), armL=(-40, 50, 0), ellL=50, hammer=1, gross=1.15, fussL=(.10, .38, 0, 0), fussR=(.10, -.32, 0, 44), **WUT), "aus"),
    (15, G(dreh=(14, 0, 30), brust=(4, 0, 20), kopf=(-9, 0, -30), armR=(60, 0, 0), ellR=60, hammer=1), ""), (24, G(), ""))
hoch = folge(23, (0, G(), ""),
    (3, G(lage=(0, .02, -.34), dreh=(28, 0, -20), kopf=(-34, 0, 8), armR=(-20, 20, 0), ellR=40, armL=(-30, 30, 0), hammer=1), "aus"),
    (5, G(lage=(0, -.02, .02), dreh=(-6, 0, 10), brust=(-12, 0, 6), kopf=(-30, 0, -10), armR=(128, 6, 0), ellR=8, handR=(70, 0, 0), armL=(-40, 30, 0), ellL=40, hammer=1, gross=1.15, fussL=(.06, .14, 0, 14), fussR=(.06, -.16, 0, 30), **WUT), "zu"),
    (10, G(lage=(0, -.02, .02), dreh=(-12, 0, 16), brust=(-16, 0, 6), kopf=(-28, 0, -12), armR=(178, 8, 0), ellR=10, handR=(70, 0, 0), armL=(-44, 30, 0), ellL=40, hammer=1, gross=1.15, fussL=(.06, .14, 0, 16), fussR=(.06, -.16, 0, 34), **WUT), "aus"),
    (15, G(armR=(110, 20, 0), ellR=80, hammer=1), ""), (23, G(), ""))
tief = folge(20, (0, G(lage=(0, .02, -.34), dreh=(26, 0, -20), kopf=(-26, 0, 8)), ""),
    (2, G(lage=(0, .06, -.46), dreh=(24, 0, -40), kopf=(-24, 0, 30), fussR=(.08, -.05, .14, 10), armL=(20, 50, 0), ellL=20, armR=(-50, 40, 0), ellR=30), "aus"),
    (4, G(lage=(0, .10, -.50), dreh=(10, 0, 34), bauch=(14, 0, 0), brust=(12, 0, -10), kopf=(-20, 0, -24), fussL=(.10, .10, 0, 20), fussR=(-.02, .92, .07, -34), armL=(-60, 40, 0), ellL=14, armR=(30, 60, 0), ellR=40, **WUT), "zu"),
    (8, G(lage=(0, .10, -.50), dreh=(10, 0, 44), bauch=(14, 0, 0), brust=(12, 0, -10), kopf=(-20, 0, -32), fussL=(.10, .10, 0, 20), fussR=(-.12, .88, .06, -34), armL=(-60, 40, 0), ellL=14, armR=(26, 60, 0), ellR=40, **WUT), "aus"),
    (13, G(lage=(0, .03, -.38), dreh=(24, 0, -6), kopf=(-24, 0, 4), fussR=(.06, .20, .02, 0)), ""), (20, G(), ""))
lauf = folge(30, (0, G(dreh=(24, 0, 0)), ""),
    (4, G(lage=(0, .02, -.24), dreh=(8, 0, -14), fussL=(.06, -.20, .05, 30), fussR=(.0, .40, .20, -10), armL=(-20, 40, 0), armR=(30, 50, 0)), "aus"),
    (6, G(lage=(0, .16, -.58), dreh=(-34, 0, 16), bauch=(18, 0, 0), brust=(16, 0, 0), kopf=(14, 0, -10), fussL=(.06, .22, .06, 0), fussR=(-.02, .86, .10, -40), armL=(-86, 40, 0), ellL=16, armR=(60, 70, 0), ellR=30, **WUT), "zu"),
    (16, G(lage=(0, .16, -.58), dreh=(-32, 0, 16), bauch=(18, 0, 0), brust=(16, 0, 0), kopf=(14, 0, -10), fussL=(.06, .20, .06, 0), fussR=(-.02, .84, .08, -38), armL=(-88, 40, 0), ellL=16, armR=(66, 74, 0), ellR=30, **WUT), ""),
    (22, G(lage=(0, .04, -.40), dreh=(26, 0, -10), kopf=(-20, 0, 0), armL=(-20, 40, 0), ellL=30, fussR=(.06, .20, 0, 0), fussL=(.08, -.14, 0, 20)), ""), (30, G(), ""))


def lneutral(t):
    z = t * 24
    h = folge(24, (0, FLUG(), ""), (4, FLUG(dreh=(10, 0, -40), armR=(80, 60, 0), ellR=70, armL=(70, 60, 0), ellL=80, hammer=1), "aus"),
              (6, FLUG(dreh=(6, 0, 0), armR=(86, 86, 0), ellR=8, handR=(75, 0, 85), armL=(40, 88, 0), ellL=14, fussL=(.18, .10, .30, 40, 1), fussR=(.18, -.10, .24, 50, 1), hammer=1, gross=1.1, **WUT), "zu"),
              (16, FLUG(dreh=(6, 0, 0), armR=(86, 86, 0), ellR=8, handR=(75, 0, 85), armL=(40, 88, 0), ellL=14, fussL=(.18, .10, .30, 40, 1), fussR=(.18, -.10, .24, 50, 1), hammer=1, gross=1.1, **WUT), ""), (24, FLUG(), ""))(t)
    u = min(max((z - 4) / 13, 0), 1)
    d = h["dreh"]; h["dreh"] = (d[0], d[1], d[2] + 360 * u); h["kreis"] = 360 * u
    return h


lvorn = folge(25, (0, FLUG(), ""),
    (5, FLUG(dreh=(-16, 0, -30), brust=(-14, 0, -10), kopf=(8, 0, 20), armR=(196, 14, 0), ellR=50, armL=(150, 14, 0), ellL=60, fussL=(.03, -.02, .34, 40, 1), fussR=(.03, -.34, .30, 70, 1), hammer=1, beide=1), "aus"),
    (7, FLUG(dreh=(18, 0, 6), bauch=(10, 0, 0), brust=(14, 0, 8), kopf=(-20, 0, 0), armR=(100, 2, 0), ellR=8, handR=(62, 0, 0), armL=(80, 0, 0), ellL=20, fussL=(.03, .30, .40, 20, 1), fussR=(.03, .06, .30, 40, 1), hammer=1, gross=1.2, beide=1, **WUT), "zu"),
    (12, FLUG(dreh=(30, 0, 10), bauch=(16, 0, 0), brust=(18, 0, 10), kopf=(-30, 0, 0), armR=(46, 2, 0), ellR=10, handR=(62, 0, 0), armL=(40, 0, 0), ellL=20, fussL=(.03, .30, .44, 20, 1), fussR=(.03, .10, .34, 40, 1), hammer=1, gross=1.2, beide=1, **WUT), "aus"),
    (18, FLUG(armR=(30, 20, 0), ellR=50, hammer=1), ""), (25, FLUG(), ""))
lhinten = folge(25, (0, FLUG(), ""),
    (5, FLUG(dreh=(30, 0, -20), bauch=(14, 0, 0), kopf=(-20, 0, -30), fussR=(.0, .30, .60, 20, 1), fussL=(.03, .20, .44, 30, 1), armR=(60, 30, 0)), "aus"),
    (7, FLUG(dreh=(58, 0, -14), bauch=(-8, 0, 0), brust=(-10, 0, -20), kopf=(-20, 0, -54), fussR=(-.02, -.62, .30, 10, 1), fussL=(.03, .24, .50, 30, 1), armR=(70, 40, 0), ellR=50, armL=(110, 30, 0), ellL=30, **WUT), "zu"),
    (11, FLUG(dreh=(60, 0, -14), bauch=(-8, 0, 0), brust=(-10, 0, -20), kopf=(-20, 0, -54), fussR=(-.02, -.62, .28, 10, 1), fussL=(.03, .24, .50, 30, 1), armR=(66, 40, 0), ellR=50, armL=(108, 30, 0), ellL=30, **WUT), ""),
    (18, FLUG(dreh=(24, 0, -10), fussR=(.0, -.10, .40, 40, 1)), ""), (25, FLUG(), ""))
lhoch = folge(24, (0, FLUG(), ""),
    (3, FLUG(dreh=(26, 0, -10), kopf=(-34, 0, 0), armR=(20, 20, 0), ellR=40, hammer=1, fussL=(.03, .24, .56, 20, 1), fussR=(.03, .10, .50, 30, 1)), "aus"),
    (5, FLUG(dreh=(-4, 0, 10), brust=(-10, 0, 0), kopf=(-30, 0, -8), armR=(120, 4, 0), ellR=6, handR=(70, 0, 0), armL=(-30, 40, 0), ellL=30, hammer=1, gross=1.15, fussL=(.03, .10, .20, 50, 1), fussR=(.03, -.10, .04, 64, 1), **WUT), "zu"),
    (11, FLUG(dreh=(-14, 0, 14), brust=(-18, 0, 0), kopf=(-26, 0, -10), armR=(188, 8, 0), ellR=10, handR=(70, 0, 0), armL=(-36, 40, 0), ellL=30, hammer=1, gross=1.15, fussL=(.03, .14, .24, 50, 1), fussR=(.03, -.14, .06, 64, 1), **WUT), "aus"),
    (17, FLUG(armR=(120, 20, 0), ellR=70, hammer=1), ""), (24, FLUG(), ""))
# Stampfer: hoch ausholen, dann mit dem Hammer voran senkrecht hinunter. Bild 15 ist der Aufprall.
NAGEL = dict(dreh=(40, 0, 0), bauch=(20, 0, 0), brust=(18, 0, 0), kopf=(-6, 0, 0), armR=(46, -4, 0), ellR=4, handR=(62, 0, 0), armL=(44, 0, 0), ellL=18, hammer=1, gross=1.6, beide=1, fussL=(.06, -.16, .62, 60, 1), fussR=(.06, -.30, .54, 66, 1))
ltief = folge(32, (0, FLUG(), ""),
    (8, FLUG(lage=(0, .06, .08), dreh=(-16, 0, 0), bauch=(-10, 0, 0), brust=(-18, 0, 0), kopf=(24, 0, 0), armR=(200, 8, 0), ellR=54, armL=(192, 8, 0), ellL=64, hammer=1, gross=1.35, beide=1, fussL=(.05, .20, .66, 10, 1), fussR=(.05, .10, .60, 20, 1), braue=22, lid=14, mund=.2), "aus"),
    (10, FLUG(**NAGEL, **WUT), "zu"), (15, FLUG(**NAGEL, **WUT), ""),
    (16, G(lage=(0, -.06, -.50), dreh=(44, 0, 0), bauch=(16, 0, 0), brust=(14, 0, 0), kopf=(-34, 0, 0), armR=(52, -4, 0), ellR=4, handR=(62, 0, 0), armL=(50, 0, 0), ellL=18, hammer=1, gross=1.6, beide=1, fussL=(.15, .30, 0, 0), fussR=(.15, -.26, 0, 34), **WUT), "zu"),
    (21, G(lage=(0, -.04, -.44), dreh=(38, 0, 0), bauch=(14, 0, 0), brust=(12, 0, 0), kopf=(-30, 0, 0), armR=(50, -2, 0), ellR=10, handR=(62, 0, 0), armL=(46, 4, 0), ellL=26, hammer=1, gross=1.3, beide=1, fussL=(.14, .30, 0, 0), fussR=(.14, -.26, 0, 30), **WUT), ""), (32, G(), ""))
# Wuchtschläge: Bis Bild 7 ausholen. Dort bleibt das Bild beim Aufladen stehen.
wseite = folge(41, (0, G(), ""),
    (7, G(lage=(0, .16, -.26), dreh=(2, 0, -78), bauch=(0, 0, -14), brust=(-4, 0, -34), hals=(0, 0, 30), kopf=(-4, 0, 74), armR=(80, 88, 0), ellR=34, handR=(70, 0, 85), armL=(60, 0, 0), ellL=60, hammer=1, gross=1.5, beide=1, fussL=(.12, .32, 0, 0), fussR=(.12, -.36, 0, 10), braue=22, lid=16, mund=.1), "aus"),
    (11, G(lage=(0, -.04, -.30), dreh=(14, 0, -30), brust=(4, 0, -10), kopf=(-8, 0, 30), armR=(104, 60, 0), ellR=16, handR=(70, 0, 85), hammer=1, gross=1.7, beide=1, fussL=(.12, .44, 0, 0), fussR=(.12, -.36, 0, 30), **WUT), "zu"),
    (13, G(lage=(0, -.20, -.30), dreh=(20, 0, 24), brust=(8, 0, 24), kopf=(-10, 0, -30), armR=(104, 20, 0), ellR=8, handR=(70, 0, 85), hammer=1, gross=1.75, beide=1, fussL=(.12, .46, 0, 0), fussR=(.12, -.36, 0, 44), braue=24, lid=0, mund=.9), ""),
    (17, G(lage=(0, -.20, -.30), dreh=(20, 0, 76), brust=(8, 0, 46), kopf=(-10, 0, -80), armR=(104, -14, 0), ellR=20, handR=(70, 0, 85), hammer=1, gross=1.7, beide=1, fussL=(.12, .46, 0, 0), fussR=(.12, -.34, 0, 50), braue=24, lid=0, mund=.9), "aus"),
    (27, G(lage=(0, -.14, -.26), dreh=(20, 0, 82), brust=(8, 0, 44), kopf=(-10, 0, -80), armR=(70, -12, 0), ellR=30, handR=(70, 0, 85), hammer=1, gross=1.5, beide=1, fussL=(.10, .40, 0, 0), fussR=(.10, -.30, 0, 40), braue=10, mund=.3), ""),
    (34, G(dreh=(16, 0, 20), kopf=(-9, 0, -10), armR=(50, 10, 0), ellR=60, hammer=1, gross=1.2), ""), (41, G(), ""))
whoch = folge(44, (0, G(), ""),
    (7, G(lage=(0, .06, -.48), dreh=(36, 0, -30), bauch=(12, 0, 0), brust=(10, 0, -14), kopf=(-44, 0, 26), armR=(-30, 26, 0), ellR=20, handR=(68, 0, 0), armL=(-10, 0, 0), ellL=40, hammer=1, gross=1.5, fussL=(.14, .24, 0, 0), fussR=(.14, -.22, 0, 24), braue=22, lid=16, mund=.1), "aus"),
    (11, G(lage=(0, -.02, -.20), dreh=(14, 0, -6), kopf=(-34, 0, 6), armR=(50, 10, 0), ellR=8, handR=(68, 0, 0), hammer=1, gross=1.7, beide=1, **WUT), "zu"),
    (13, G(lage=(0, -.04, .02), dreh=(-6, 0, 8), brust=(-10, 0, 0), kopf=(-34, 0, 0), armR=(128, 2, 0), ellR=6, handR=(68, 0, 0), hammer=1, gross=1.8, beide=1, fussL=(.08, .14, 0, 26), fussR=(.08, -.14, 0, 40), braue=24, lid=0, mund=.9), ""),
    (19, G(lage=(0, -.02, .05), dreh=(-10, 0, 10), brust=(-12, 0, 0), kopf=(-24, 0, 0), armR=(176, 4, 0), ellR=10, handR=(68, 0, 0), hammer=1, gross=1.75, beide=1, fussL=(.08, .14, 0, 30), fussR=(.08, -.14, 0, 44), braue=24, lid=0, mund=.9), "aus"),
    (30, G(lage=(0, 0, -.06), dreh=(-8, 0, 6), brust=(-12, 0, 0), kopf=(-12, 0, 0), armR=(172, 8, 0), ellR=30, handR=(60, 0, 0), hammer=1, gross=1.5, beide=1, braue=8, mund=.3), ""),
    (37, G(armR=(100, 14, 0), ellR=80, hammer=1, gross=1.2), ""), (44, G(), ""))


def wtief(t):
    z = t * 40
    K = dict(lage=(0, .02, -.46), bauch=(8, 0, 0), brust=(6, 0, 0), kopf=(-22, 0, 0), fussL=(.16, .10, 0, 4), fussR=(.16, -.10, 0, 4))
    h = folge(40, (0, G(), ""),
        (7, G(**{**K, "kopf": (-18, 0, 40)}, dreh=(18, 0, -60), armR=(50, 70, 0), ellR=30, handR=(72, 0, 85), armL=(30, 40, 0), ellL=60, hammer=1, gross=1.5, braue=22, lid=16), "aus"),
        (11, G(**K, dreh=(20, 0, -20), armR=(52, 60, 0), ellR=6, handR=(72, 0, 85), armL=(-20, 70, 0), ellL=20, hammer=1, gross=1.7, braue=24, mund=.9), "zu"),
        (17, G(**K, dreh=(20, 0, 0), armR=(52, 60, 0), ellR=6, handR=(72, 0, 85), armL=(-20, 70, 0), ellL=20, hammer=1, gross=1.7, braue=24, mund=.9), ""),
        (26, G(**K, dreh=(20, 0, 10), armR=(40, 40, 0), ellR=30, handR=(72, 0, 85), armL=(20, 40, 0), ellL=40, hammer=1, gross=1.4, braue=10, mund=.3), ""), (40, G(), ""))(t)
    u = min(max((z - 9) / 9, 0), 1); u = 1 - (1 - u) ** 1.5
    d = h["dreh"]; h["dreh"] = (d[0], d[1], d[2] + 360 * u); h["kreis"] = 360 * u
    return h


AUA = {"braue": -16, "lid": 30, "mund": .9}
getroffen = folge(20, (0, G(lage=(0, .10, -.10), dreh=(-24, 6, -10), bauch=(-8, 0, 0), brust=(-14, 0, 14), hals=(-12, 0, 0), kopf=(-26, 8, 10), armL=(64, 40, 0), ellL=30, armR=(50, 56, 0), ellR=30, fussL=(.08, .30, .02, -14), fussR=(.10, -.20, 0, 10), **AUA), ""),
    (9, G(lage=(0, .06, -.16), dreh=(18, 0, -10), bauch=(14, 0, 0), brust=(10, 0, 10), kopf=(6, 0, 6), armL=(40, 24, 0), ellL=70, armR=(30, 24, 0), ellR=80, **AUA), ""), (20, G(), ""))


def taumeln(t):
    """Überschlägt sich rückwärts, Arme und Beine schlackern hinterher."""
    f, g = SIN(t), COS(t)
    return {
        "lage": (0, 0, .06), "dreh": (-360 * t - 30, 8 * f, 0), "bauch": (-8 + 8 * f, 0, 6 * g), "brust": (-10 + 8 * f, 0, 10 * g), "hals": (-6, 0, 0), "kopf": (-18 + 14 * f, 8 * g, 0),
        "fussL": (.10, .34 + .16 * f, .30 + .12 * g, 30, 1), "fussR": (.10, .10 - .22 * f, .20 - .12 * g, 40, 1),
        "armL": (96 + 40 * f, 50, 0), "ellL": 24 + 14 * g, "armR": (70 - 40 * f, 62, 0), "ellR": 26 - 14 * g, "wehen": -20, **AUA,
    }


LIEGT = {
    "lage": (0, .10, -.74), "dreh": (-84, 0, 10), "bauch": (4, 0, 0), "brust": (2, 0, 6), "hals": (4, 0, 0), "kopf": (6, 0, 20),
    "fussL": (.12, .40, .18, 0, 1), "fussR": (.10, .05, .02, 40, 1), "armL": (30, 74, 0), "ellL": 30, "armR": (10, 82, 0), "ellR": 40, "braue": -12, "lid": 40, "mund": .3,
}
liegen = folge(26, (0, LIEGT, ""), (3, {**LIEGT, "lage": (0, .10, -.66), "fussL": (.12, .44, .34, 0, 1)}, "aus"), (6, LIEGT, "zu"), (14, LIEGT, ""),
    (20, G(lage=(0, .10, -.52), dreh=(20, 0, -16), kopf=(-10, 0, 6), fussL=(.12, .20, 0, 0), fussR=(.10, -.22, 0, 40), armL=(40, 20, 0), ellL=30, armR=(20, 30, 0), ellR=30), ""), (26, G(), ""))


def sieg(t):
    """Hammer in die Luft, Faust an die Hüfte."""
    a = SIN(t); jub = abs(SIN(t))
    return {
        "lage": (0, 0, -.05 + .05 * jub), "dreh": (0, 3 * a, -30), "bauch": (-2, 0, 3), "brust": (-2 - 2 * jub, 0, 6), "hals": (-4, 0, 0), "kopf": (-10 - 4 * jub, 3 * a, 6),
        "fussL": (.12, .10, 0, 0), "fussR": (.12, -.10, 0, 4 + 10 * jub), "armR": (172 + 8 * a, 18, 0), "ellR": 22 - 12 * jub, "handR": (66, 0, 0),
        "armL": (-10, 46, 0), "ellL": 104, "hammer": 1, "gross": 1.35, "braue": -4, "lid": 10, "mund": .75,
    }


# Verteidigung: Schild, Ausweichen, Griff und Würfe. Die Einzelbilder passen zu src/regeln/werte.ts und angriffe.ts.
DECKUNG = G(lage=(0, .05, -.25), dreh=(20, 0, -34), bauch=(10, 0, 4), brust=(8, 0, 10), kopf=(-20, 0, 20), armL=(84, 8, -34), ellL=104, armR=(80, 8, -30), ellR=112,
            fussL=(.11, .26, 0, 0), fussR=(.11, -.26, 0, 12), braue=22, lid=16, mund=.15)


def schild(t):
    a = SIN(t)
    return {**DECKUNG, "lage": (0, .05, -.25 - .012 * a), "brust": (8 + 1.6 * a, 0, 10), "kopf": (-20 - 1.4 * a, 0, 20)}


def rolle(t):
    """Purzelbaum am Boden, rückwärts läuft er umgekehrt ab."""
    z = min(max((t - .06) / .66, 0), 1); z = z * z * (3 - 2 * z) * .4 + z * .6
    eng = {
        "lage": (0, 0, -.60 + .05 * math.sin(math.pi * 2 * z) ** 2), "bauch": (34, 0, 0), "brust": (28, 0, 0), "hals": (20, 0, 0), "kopf": (24, 0, 0),
        "fussL": (.02, .26, .58, 30, 1), "fussR": (.02, .20, .50, 36, 1), "armL": (76, 8, 0), "ellL": 92, "armR": (70, 8, 0), "ellR": 96, "braue": 16, "mund": .2,
    }
    h = weich({**RUHE, **HOCKE, "fussL": (.08, .12, .24, 0, 1), "fussR": (.08, -.12, .24, 10, 1)}, {**RUHE, **eng}, t / .16)
    if t > .70: h = {**RUHE, **G(lage=(0, .03, -.34), dreh=(26, 0, -14), kopf=(-20, 0, 8), fussL=(.10, .24, 0, 0), fussR=(.10, -.22, 0, 24))}
    if t > .86: h = weich({**RUHE, **G(lage=(0, .03, -.34), dreh=(26, 0, -14), kopf=(-20, 0, 8), fussL=(.10, .24, 0, 0), fussR=(.10, -.22, 0, 24))}, {**RUHE, **G()}, (t - .86) / .14)
    d = h["dreh"]; w = 360 * z
    h["dreh"] = (w + (d[0] if t > .70 else 0), d[1], d[2]) if z < 1 else d
    if t > .70: h["mit"] = ({**RUHE, **eng, "dreh": (w, 0, 0)}, sanft((t - .70) / .16))
    return h


ausweichen = folge(26, (0, G(), ""),
    (4, G(lage=(.16, .14, -.20), dreh=(-14, 20, -74), bauch=(-8, 10, -10), brust=(-10, 8, -16), kopf=(2, -10, 78), armL=(20, 60, 0), ellL=60, armR=(30, 50, 0), ellR=70, fussL=(.16, .14, 0, 0), fussR=(.12, -.22, 0, 26), **WUT), "aus"),
    (15, G(lage=(.18, .16, -.22), dreh=(-18, 22, -82), bauch=(-8, 10, -10), brust=(-10, 8, -18), kopf=(4, -10, 86), armL=(24, 64, 0), ellL=54, armR=(34, 54, 0), ellR=66, fussL=(.16, .14, 0, 0), fussR=(.12, -.22, 0, 26), **WUT), ""),
    (26, G(), ""))
luftweichen = folge(44, (0, FLUG(), ""),
    (4, FLUG(dreh=(-20, 14, -50), bauch=(16, 0, -8), brust=(12, 0, -20), kopf=(-6, 0, 50), armL=(70, 6, 0), ellL=120, armR=(66, 6, 0), ellR=124, fussL=(.0, .24, .56, 30, 1), fussR=(.02, .06, .40, 50, 1), braue=18, lid=20), "aus"),
    (26, FLUG(dreh=(-10, 8, 20), bauch=(18, 0, 0), brust=(12, 0, 6), kopf=(-10, 0, -10), armL=(72, 6, 0), ellL=118, armR=(68, 6, 0), ellR=122, fussL=(.0, .22, .54, 30, 1), fussR=(.02, .08, .42, 50, 1), braue=18, lid=16), ""),
    (44, FLUG(), ""))
greifen = folge(34, (0, G(), ""),
    (4, G(lage=(0, .06, -.18), dreh=(6, 0, -8), brust=(-4, 0, 0), armL=(20, 50, 0), ellL=80, armR=(16, 54, 0), ellR=84), "aus"),
    (7, G(lage=(0, -.20, -.24), dreh=(34, 0, 0), bauch=(8, 0, 0), brust=(8, 0, 0), kopf=(-34, 0, 0), armL=(104, 0, 0), ellL=8, armR=(108, 0, 0), ellR=8, fussL=(.10, .40, 0, 0), fussR=(.10, -.34, 0, 42), **WUT), "zu"),
    (13, G(lage=(0, -.22, -.26), dreh=(38, 0, 0), bauch=(8, 0, 0), brust=(8, 0, 0), kopf=(-36, 0, 0), armL=(98, -12, 0), ellL=30, armR=(102, -12, 0), ellR=30, fussL=(.10, .40, 0, 0), fussR=(.10, -.34, 0, 44), **WUT), "aus"),
    (34, G(), ""))
HALT = G(lage=(0, -.02, -.20), dreh=(16, 0, -6), kopf=(-16, 0, 4), armL=(84, 4, 0), ellL=26, armR=(88, 4, 0), ellR=24, fussL=(.10, .30, 0, 0), fussR=(.10, -.28, 0, 20), **WUT)


def halten(t):
    a = SIN(t); b = SIN(2 * t)
    return {**HALT, "lage": (0, -.02 + .015 * b, -.20), "dreh": (16 + 1.5 * b, 0, -6 + 4 * a), "armL": (84 + 4 * a, 4, 0), "armR": (88 - 4 * a, 4, 0)}


stossen = folge(12, (0, HALT, ""), (3, {**HALT, "lage": (0, -.10, -.10), "fussR": (.02, .34, .50, 30, 0), "dreh": (4, 0, 0), "ellL": 50, "ellR": 50}, "zu"), (12, HALT, ""))


def gehalten(t):
    """Hängt am Kragen, strampelt und zerrt an den Händen."""
    a, b = SIN(t), COS(t)
    return {
        "lage": (0, .04, .03), "dreh": (-10 + 3 * a, 4 * b, 6 * a), "bauch": (-4, 0, 4 * a), "brust": (-6, 0, 6 * a), "hals": (4, 0, 0), "kopf": (6 + 4 * b, 6 * a, 8 * a),
        "fussL": (.08, .14 + .16 * a, .08 + .06 * b, 26), "fussR": (.08, .04 - .16 * a, .08 - .06 * b, 30),
        "armL": (74 + 8 * a, 10, 0), "ellL": 84, "armR": (74 - 8 * a, 10, 0), "ellR": 84, "braue": -10, "lid": 10, "mund": .6,
    }


def benommen(t):
    """Schwankt im Kreis, Kopf und Arme hängen."""
    a, b = SIN(t), COS(t)
    return {
        "lage": (.05 * a, .03 * b, -.14), "dreh": (16 + 6 * b, 7 * a, -14), "bauch": (10 + 3 * b, 4 * a, 0), "brust": (12 + 3 * b, 4 * a, 0), "hals": (10, 0, 0), "kopf": (16 + 9 * SIN(t, .12), 13 * SIN(t, .37), 0),
        "fussL": (.13, .14, 0, 0), "fussR": (.13, -.12, 0, 8), "armL": (24 + 8 * a, 12 + 5 * b, 0), "ellL": 16, "armR": (24 - 8 * a, 12 - 5 * b, 0), "ellR": 16, "braue": -20, "lid": 58, "mund": .5,
    }


wurfvorn = folge(29, (0, HALT, ""),
    (6, G(lage=(0, .14, -.26), dreh=(-6, 0, -56), brust=(-4, 0, -26), kopf=(-6, 0, 60), armL=(74, 0, 0), ellL=40, armR=(70, 30, 0), ellR=40, fussL=(.10, .26, 0, 0), fussR=(.10, -.34, 0, 8), braue=22, lid=10, mund=.2), "aus"),
    (13, G(lage=(0, -.20, -.22), dreh=(30, 0, 40), brust=(12, 0, 26), kopf=(-20, 0, -44), armL=(70, 10, 0), ellL=10, armR=(112, 0, 0), ellR=4, fussL=(.10, .42, 0, 0), fussR=(.10, -.36, 0, 46), braue=24, lid=0, mund=.9), "zu"),
    (18, G(lage=(0, -.20, -.22), dreh=(32, 0, 50), brust=(12, 0, 30), kopf=(-20, 0, -50), armL=(50, 20, 0), ellL=20, armR=(100, -6, 0), ellR=8, fussL=(.10, .42, 0, 0), fussR=(.10, -.36, 0, 46), **WUT), "aus"), (29, G(), ""))
wurfzurueck = folge(33, (0, HALT, ""),
    (5, G(lage=(0, .02, -.40), dreh=(30, 0, 0), kopf=(-24, 0, 0), armL=(70, 0, 0), ellL=50, armR=(70, 0, 0), ellR=50, fussL=(.12, .22, 0, 0), fussR=(.12, -.16, 0, 10), braue=22, lid=10), "aus"),
    (10, G(lage=(0, .06, -.14), dreh=(-20, 0, 0), bauch=(-12, 0, 0), brust=(-14, 0, 0), kopf=(-10, 0, 0), armL=(168, 0, 0), ellL=10, armR=(168, 0, 0), ellR=10, fussL=(.12, .24, 0, 0), fussR=(.12, -.14, 0, 0), **WUT), "zu"),
    (16, G(lage=(0, .16, -.34), dreh=(-50, 0, 0), bauch=(-20, 0, 0), brust=(-20, 0, 0), kopf=(-30, 0, 0), armL=(200, 6, 0), ellL=6, armR=(200, 6, 0), ellR=6, fussL=(.14, .30, 0, 0), fussR=(.14, -.06, 0, 0), braue=24, lid=0, mund=.9), ""),
    (22, G(lage=(0, .16, -.34), dreh=(-46, 0, 0), bauch=(-20, 0, 0), brust=(-18, 0, 0), kopf=(-26, 0, 0), armL=(196, 20, 0), ellL=14, armR=(196, 20, 0), ellR=14, fussL=(.14, .30, 0, 0), fussR=(.14, -.06, 0, 0), **WUT), ""), (33, G(), ""))
wurfhoch = folge(32, (0, HALT, ""),
    (7, G(lage=(0, .02, -.48), dreh=(28, 0, 0), kopf=(-20, 0, 0), armL=(60, 0, 0), ellL=70, armR=(60, 0, 0), ellR=70, fussL=(.14, .18, 0, 0), fussR=(.14, -.16, 0, 10), braue=22, lid=12), "aus"),
    (14, G(lage=(0, -.02, .04), dreh=(-6, 0, 0), brust=(-10, 0, 0), kopf=(-34, 0, 0), armL=(174, 4, 0), ellL=2, armR=(174, 4, 0), ellR=2, fussL=(.09, .12, 0, 28), fussR=(.09, -.12, 0, 34), braue=24, lid=0, mund=.9), "zu"),
    (21, G(lage=(0, -.02, .03), dreh=(-8, 0, 0), brust=(-12, 0, 0), kopf=(-36, 0, 0), armL=(176, 14, 0), ellL=6, armR=(176, 14, 0), ellR=6, fussL=(.09, .12, 0, 24), fussR=(.09, -.12, 0, 30), **WUT), ""), (32, G(), ""))
wurftief = folge(33, (0, HALT, ""),
    (8, G(lage=(0, .02, -.02), dreh=(-10, 0, 0), brust=(-12, 0, 0), kopf=(-20, 0, 0), armL=(170, 4, 0), ellL=12, armR=(170, 4, 0), ellR=12, fussL=(.10, .22, 0, 10), fussR=(.10, -.18, 0, 24), **WUT), "aus"),
    (17, G(lage=(0, -.08, -.44), dreh=(56, 0, 0), bauch=(16, 0, 0), brust=(14, 0, 0), kopf=(-34, 0, 0), armL=(66, 0, 0), ellL=4, armR=(66, 0, 0), ellR=4, fussL=(.14, .30, 0, 0), fussR=(.14, -.30, 0, 30), braue=24, lid=0, mund=.9), "zu"),
    (23, G(lage=(0, -.08, -.44), dreh=(54, 0, 0), bauch=(16, 0, 0), brust=(14, 0, 0), kopf=(-34, 0, 0), armL=(60, 6, 0), ellL=8, armR=(60, 6, 0), ellR=8, fussL=(.14, .30, 0, 0), fussR=(.14, -.30, 0, 30), **WUT), ""), (33, G(), ""))
# Spezialangriffe: Dachziegel, Schlittern, Seilhaken, Blech
WIRFT = dict(fussL=(.10, .40, 0, 0), fussR=(.10, -.32, 0, 44))
sstand = folge(34, (0, G(), ""),
    (6, G(lage=(0, .12, -.18), dreh=(-6, 0, -60), brust=(-8, 0, -28), kopf=(-4, 0, 74), armR=(-70, 60, 0), ellR=60, armL=(86, 10, 0), ellL=10, fussL=(.08, .30, .10, -8), fussR=(.10, -.28, 0, 6), braue=20, lid=10), "aus"),
    (11, G(lage=(0, -.16, -.18), dreh=(24, 0, 34), brust=(10, 0, 28), kopf=(-16, 0, -50), armR=(104, 8, 0), ellR=4, armL=(-40, 40, 0), ellL=60, **WIRFT, **WUT), "zu"),
    (17, G(lage=(0, -.16, -.20), dreh=(28, 0, 52), brust=(12, 0, 34), kopf=(-16, 0, -70), armR=(70, -20, 0), ellR=16, armL=(-46, 40, 0), ellL=60, **WIRFT, **WUT), "aus"), (34, G(), ""))
SCHLITTER = G(lage=(0, .20, -.68), dreh=(-44, 0, 20), bauch=(20, 0, 0), brust=(18, 0, 0), kopf=(20, 0, -14), fussL=(.06, .20, .08, 0), fussR=(-.02, .92, .07, -36), armL=(-96, 40, 0), ellL=12, armR=(40, 90, 0), ellR=30, **WUT)
sseite = folge(56, (0, G(), ""),
    (5, G(lage=(0, .04, -.36), dreh=(30, 0, -20), kopf=(-28, 0, 14), armL=(-40, 30, 0), armR=(-50, 30, 0), fussR=(.06, .10, .10, 10)), "aus"),
    (11, SCHLITTER, "zu"), (25, {**SCHLITTER, "dreh": (-40, 0, 24), "armR": (50, 96, 0)}, ""),
    (37, G(lage=(0, .06, -.44), dreh=(24, 0, -8), kopf=(-20, 0, 0), armL=(-30, 40, 0), ellL=30, fussR=(.06, .24, 0, 0), fussL=(.08, -.14, 0, 20)), ""), (56, G(), ""))
shoch = folge(34, (0, FLUG(), ""),
    (5, FLUG(lage=(0, .02, -.10), dreh=(16, 0, -20), kopf=(-36, 0, 10), armR=(-40, 30, 0), ellR=50, armL=(40, 20, 0), ellL=60), "aus"),
    (9, FLUG(dreh=(-6, 0, 10), brust=(-12, 0, 6), kopf=(-34, 0, -8), armR=(176, 2, 0), ellR=2, armL=(120, 20, 0), ellL=60, fussL=(.03, .10, .10, 50, 1), fussR=(.03, -.10, .02, 60, 1), **WUT), "zu"),
    (18, FLUG(dreh=(4, 0, 4), brust=(-6, 0, 0), kopf=(-26, 0, 0), armR=(172, 2, 0), ellR=40, armL=(164, 4, 0), ellL=60, fussL=(.02, .30, .54, 20, 1), fussR=(.02, -.10, .10, 60, 1), **WUT), ""), (34, FLUG(), ""))
BLECH = G(lage=(0, .06, -.24), dreh=(12, 0, -20), brust=(4, 0, 0), kopf=(-12, 0, 16), armR=(88, 2, 0), ellR=26, armL=(84, 2, 0), ellL=36, fussL=(.12, .28, 0, 0), fussR=(.12, -.28, 0, 12), braue=22, lid=10, mund=.2)
stief = folge(33, (0, G(), ""), (3, BLECH, "zu"), (6, {**BLECH, "lage": (0, -.04, -.24), "ellR": 8, "ellL": 16}, "zu"), (12, BLECH, ""), (24, {**BLECH, "brust": (6, 0, 0)}, ""), (33, G(), ""))
# Dachlawine: Pfiff auf zwei Fingern, dann reißt sie den Hammer herunter und das Dach kommt nach
super_ = folge(49, (0, G(), ""),
    (7, G(lage=(0, .10, -.30), dreh=(18, 0, -34), brust=(8, 0, -10), kopf=(-10, 0, 36), armR=(-30, 40, 0), ellR=70, armL=(70, 30, 0), ellL=120, fussL=(.13, .26, 0, 0), fussR=(.13, -.28, 0, 10), braue=20, lid=14), "aus"),
    (15, G(lage=(0, .02, .03), dreh=(-10, 0, -8), bauch=(-6, 0, 0), brust=(-14, 0, 0), kopf=(-34, 0, 6), armR=(176, 8, 0), ellR=4, armL=(158, 26, 0), ellL=12, fussL=(.12, .16, 0, 20), fussR=(.12, -.14, 0, 26), braue=22, lid=0, mund=1), "zu"),
    (22, G(lage=(0, .03, .04), dreh=(-13, 0, -10), bauch=(-8, 0, 0), brust=(-16, 0, 0), kopf=(-36, 0, 8), armR=(182, 10, 0), ellR=8, armL=(164, 30, 0), ellL=12, fussL=(.12, .16, 0, 24), fussR=(.12, -.14, 0, 30), braue=24, lid=0, mund=1), ""),
    (27, G(lage=(0, -.16, -.34), dreh=(34, 0, 20), bauch=(12, 0, 0), brust=(12, 0, 16), kopf=(-34, 0, -30), armR=(78, 4, 0), ellR=4, armL=(-50, 44, 0), ellL=30, fussL=(.13, .44, 0, 0), fussR=(.13, -.36, 0, 44), **WUT), "zu"),
    (37, G(lage=(0, -.14, -.32), dreh=(30, 0, 22), bauch=(10, 0, 0), brust=(10, 0, 16), kopf=(-38, 0, -32), armR=(72, 0, 0), ellR=10, armL=(-46, 44, 0), ellL=34, fussL=(.13, .42, 0, 0), fussR=(.13, -.34, 0, 42), braue=20, lid=6, mund=.4), ""), (49, G(), ""))
# Dachluke: kerzengerade durchs Dach, darunter durchlaufen und mit der Luke über dem Kopf wieder hinaus. Bild 16 ist der Aufprall.
KERZE = dict(lage=(0, 0, .05), dreh=(2, 0, 0), bauch=(-2, 0, 0), brust=(-4, 0, 0), kopf=(16, 0, 0), armL=(176, 4, 0), ellL=4, armR=(176, 4, 0), ellR=4, fussL=(.04, .03, -.02, 50, 1), fussR=(.04, -.03, -.02, 54, 1))
sturz = folge(38, (0, FLUG(), ""),
    (8, FLUG(lage=(0, .02, .06), dreh=(26, 0, 0), bauch=(16, 0, 0), brust=(12, 0, 0), kopf=(20, 0, 0), armL=(60, 30, 0), ellL=100, armR=(60, 30, 0), ellR=100, fussL=(.07, .22, .78, 10, 1), fussR=(.07, .18, .74, 14, 1), braue=18, lid=14), "aus"),
    (11, FLUG(**KERZE, **WUT), "zu"), (16, FLUG(**KERZE, **WUT), ""),
    (17, G(lage=(0, 0, -.60), dreh=(20, 0, 0), kopf=(-20, 0, 0), armL=(166, 8, 0), ellL=40, armR=(166, 8, 0), ellR=40, fussL=(.12, .18, 0, 0), fussR=(.12, -.16, 0, 20), **WUT), ""),
    (20, FLUG(lage=(0, 0, .42), dreh=(-8, 0, 0), brust=(-12, 0, 0), kopf=(-20, 0, 0), armL=(178, 6, 0), ellL=2, armR=(178, 6, 0), ellR=2, fussL=(.08, .10, .30, 50, 1), fussR=(.08, -.14, .22, 60, 1), braue=-6, lid=0, mund=.9), "aus"),
    (24, FLUG(lage=(0, 0, .30), dreh=(-6, 0, 0), brust=(-10, 0, 0), kopf=(-16, 0, 0), armL=(150, 50, 0), ellL=10, armR=(150, 50, 0), ellR=10, fussL=(.10, .16, .30, 30, 1), fussR=(.10, -.18, .24, 40, 1), braue=-6, lid=0, mund=.9), ""),
    (28, G(lage=(0, .02, -.38), dreh=(26, 0, -10), kopf=(-22, 0, 6), armL=(30, 50, 0), ellL=40, armR=(30, 50, 0), ellR=40, fussL=(.13, .24, 0, 0), fussR=(.13, -.22, 0, 16)), "zu"), (38, G(), ""))
SPEZIAL = (("sturz", sturz, 38), ("super", super_, 49), ("sstand", sstand, 34), ("sseite", sseite, 56), ("shoch", shoch, 34), ("stief", stief, 33))

ABWEHR = (("rolle", rolle, 31), ("ausweichen", ausweichen, 26), ("luftweichen", luftweichen, 44), ("greifen", greifen, 34), ("stossen", stossen, 12),
          ("wurfvorn", wurfvorn, 29), ("wurfzurueck", wurfzurueck, 33), ("wurfhoch", wurfhoch, 32), ("wurftief", wurftief, 33))
ABWEHR_KREIS = (("schild", schild, 60), ("halten", halten, 40), ("gehalten", gehalten, 18), ("benommen", benommen, 54))

KAMPF = (("leicht", leicht, 16), ("nach", nach, 20), ("seite", seite, 24), ("hoch", hoch, 23), ("tief", tief, 20), ("lauf", lauf, 30),
         ("lneutral", lneutral, 24), ("lvorn", lvorn, 25), ("lhinten", lhinten, 25), ("lhoch", lhoch, 24), ("ltief", ltief, 32),
         ("wseite", wseite, 41), ("whoch", whoch, 44), ("wtief", wtief, 40), ("getroffen", getroffen, 20), ("liegen", liegen, 26))
# So viele Einzelbilder bis zum Treffer, für die Prüfbilder
TRIFFT = dict(super=26, leicht=4, nach=4, seite=6, hoch=5, tief=4, lauf=6, lneutral=8, lvorn=7, lhinten=7, lhoch=5, ltief=15, wseite=13, whoch=13, wtief=12, getroffen=2, liegen=3,
              rolle=12, ausweichen=5, luftweichen=8, greifen=7, stossen=3, sstand=11, sseite=12, shoch=10, stief=5, sturz=16, wurfvorn=13, wurfzurueck=16, wurfhoch=14, wurftief=17)

ALLE = (("stehen", stehen, 72, True), ("gehen", gehen, 28, True), ("rennen", rennen, 20, True), ("absprung", absprung, 5, False),
        ("steigen", steigen, 12, True), ("gipfel", gipfel, 12, True), ("fallen", fallen, 14, True), ("landen", landen, 18, False),
        ("salto", salto, 16, False), ("wenden", wenden, 4, True),
        ("haengen", haengen, 60, True), ("hochziehen", hochziehen, 17, False),
        ("taumeln", taumeln, 24, True), ("sieg", sieg, 40, True), *((n, f, d, False) for n, f, d in KAMPF + ABWEHR + SPEZIAL), *((n, f, d, True) for n, f, d in ABWEHR_KREIS))


def alle(ar, gelenke):
    bpy.context.scene.render.fps = BPS
    ar.animation_data_create()
    for name, f, n, kreis in ALLE:
        act = bpy.data.actions.new(name)
        act.use_fake_user = True
        ar.animation_data.action = act
        vorher = {}; stande = []
        for i in range(n + 1):
            setze(ar, f(i / n if not kreis else (i / n) % 1)); stande.append(handgelenk.lies(ar))
            for pb in ar.pose.bones:
                q = pb.rotation_quaternion
                if pb.name in vorher and vorher[pb.name].dot(q) < 0:
                    pb.rotation_quaternion = q = -q
                vorher[pb.name] = q.copy()
                if not pb.name.startswith(("zopf", "pony", "locke", "schal", "bart", "mantel", "kette", "haar_")):       # bewegt das Spiel selbst
                    pb.keyframe_insert("rotation_quaternion", frame=i)
            for kn in ("huefte", "oberarm.L", "oberarm.R", "hammer"): ar.pose.bones[kn].keyframe_insert("location", frame=i)
            ar.pose.bones["hammer"].keyframe_insert("scale", frame=i)
            for kn in ("mund", "horn"):
                if kn in ar.pose.bones: ar.pose.bones[kn].keyframe_insert("scale", frame=i)
        handgelenk.richte(ar, name, stande, kreis, HAELT_IN)
    ar.animation_data.action = bpy.data.actions["stehen"]


VIELE = ("rennen", "gehen", "salto", "landen", "hochziehen")


def pruefen(ar, wer="tilda"):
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
    bogen(namen, wer + "_bewegung", 8)


def pruefen_kampf(ar, nur=None):
    """Bogen mit Ausholen, Treffer, Nachschwung für jeden Angriff."""
    studio(250, 250, 8)
    b = Form(); b.kasten((0, 0, -.05), (8, 8, .1), farbe("#6d6a80")); b.netz("Boden", strahlen=1)
    ar.animation_data_create(); ar.animation_data.action = None
    namen = []
    liste = [(n, f, d) for n, f, d in KAMPF + SPEZIAL + ABWEHR + ABWEHR_KREIS] + [("taumeln", taumeln, 24), ("sieg", sieg, 40)]
    for name, f, d in liste:
        if nur and name not in nur: continue
        a = TRIFFT.get(name, d // 4)
        for i, z in enumerate((a * .55, a, a + 3, a + 9)):
            if name in bpy.data.actions:      # fertige Bewegung samt berichtigter Handgelenke
                act = bpy.data.actions[name]; ar.animation_data.action = act; ar.animation_data.action_slot = act.slots[0]; bpy.context.scene.frame_set(int(round(min(z, d))))
            else: setze(ar, f(min(z / d, 1)))
            hoch = .55 if name[0] == "l" and name not in ("leicht", "lauf", "liegen") or name in ("taumeln", "shoch") else 0
            ar.location = (0, 0, hoch)
            kamera((-6.2, -3.0, 1.5), (0, -.15, 1.0 + hoch * .9), 74); q = os.environ.get("BOGEN", "m") + f"_{name}_{i}"; bild(q); namen.append(q)
    ar.location = (0, 0, 0)
    bogen(namen, os.environ.get("BOGEN", "kampf"), 8)
