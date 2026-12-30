"""Handgelenke wie bei einem Menschen. Läuft nach der Haltungsrechnung über jede Bewegung aller Figuren.

Ein Handgelenk verdreht sich nicht: Drehen kann nur der Unterarm (Elle und Speiche), etwa 90 Grad je Seite. Es kippt rund 20 Grad zum Daumen,
35 zum kleinen Finger und 45 (bequem) zu Handfläche und Handrücken. Eine Waffe liegt quer in der Faust oder schräg darin (langer Griff), Unterarm und
Klinge bilden dabei 10 bis 115 Grad. Passt eine Haltung nicht dazu, schwenkt zuerst der Ellbogen um die Linie Schulter bis Hand, dann dreht der
Unterarm, zuletzt gibt die Klinge nach. Schulter und Hand bleiben, wo sie sind, deshalb ändern sich Reichweite und Trefferzeiten nicht.
Der Weg des Ellbogens wird über die ganze Bewegung gesucht, damit nichts springt. Nachmessen: node werkzeuge/handgelenk.mjs
"""
import math
import numpy as np
from mathutils import Matrix, Vector, Quaternion

Y = Vector((0, 1, 0))
KETTE = ("huefte", "bauch", "brust", "oberarm.L", "unterarm.L", "hand.L", "oberarm.R", "unterarm.R", "hand.R")
ROLLE, DAUMEN, KLEIN, BEUGE, NEIGE = 90, 20, -34, 45, 25      # Grenzen in Grad
WINKEL = (8, 112)
SCHWENK = np.arange(-100, 101, 5.0)
bericht = {}


def lies(ar): return {b.name: (b.rotation_quaternion.copy(), b.location.copy(), b.scale.copy()) for b in ar.pose.bones}
def rahmen(d, h): d = d.normalized(); h = (h - d * h.dot(d)).normalized(); return Matrix((d, h, d.cross(h))).transposed()
def um(achse, grad): return Matrix.Rotation(math.radians(grad), 3, achse)
def klemm(x, a, b): return min(max(x, a), b)
def sanft(x): x = klemm(x, 0, 1); return x * x * (3 - 2 * x)
def quer(v, a): return (v - a * v.dot(a)).normalized()


class Bau:
    """Ruhehaltung einer Figur."""
    def __init__(s, ar, waffe, hand):
        s.K = ar.data.bones; s.waffe, s.hand = waffe, hand
        s.ruhe = {b.name: b.matrix_local.to_3x3() for b in s.K}; s.kopf = {b.name: b.head_local.copy() for b in s.K}
        s.arm = {q: (s.kopf["hand." + q] - s.kopf["unterarm." + q]).normalized() for q in "LR"}
        s.faust = {q: (s.K["hand." + q].tail_local - s.K["hand." + q].head_local).normalized() for q in "LR"}

    def welten(s, st):
        W, O = {}, {}
        for n in KETTE + ((s.waffe,) if s.waffe else ()):
            e = s.K[n].parent; q, l, _ = st[n]; R = W[e.name] if e else Matrix.Identity(3)
            O[n] = (O[e.name] + R @ (s.kopf[n] - s.kopf[e.name]) if e else s.kopf[n]) + R @ (s.ruhe[n] @ l)
            W[n] = R @ s.ruhe[n] @ q.to_matrix() @ s.ruhe[n].transposed()
        return W, O

    def lokal(s, n, eltern, welt): return (s.ruhe[n].transposed() @ eltern.transposed() @ welt @ s.ruhe[n]).to_quaternion()


def lage(b, q, U, k, H, psi, achse):
    """Unterarm nach dem Schwenk: seine Richtung, der Daumen in Mittelstellung und wie weit sich der Unterarm für Waffe oder Hand drehen muss."""
    R = um(achse, psi); a = (R @ U @ b.arm[q]).normalized(); n = quer(R @ U @ -Y, a); m = a.cross(n)
    if k is None: t = H @ -Y; f = H @ b.faust[q]; t = f.rotation_difference(a).to_matrix() @ t; th, gew = 90.0, 1.0
    else: t = k; th = math.degrees(a.angle(k)); gew = sanft((math.sin(math.radians(th)) - .12) / .42)
    return R, a, n, m, th, math.degrees(math.atan2(t.dot(m), t.dot(n))), gew


def ellbogenwege(b, q, st, kreis):
    """Bester Schwenk je Einzelbild (Viterbi): Unterarm bequem, Ellbogen nicht im Körper, wenig Bewegung von Bild zu Bild."""
    v = 1 if q == "L" else -1; N, M = len(st), len(SCHWENK); kosten = np.zeros((N, M)); rolle = np.zeros((N, M))
    for i, (W, O, k, H) in enumerate(st):
        S, E, P = O["oberarm." + q], O["unterarm." + q], O["hand." + q]; achse = (P - S).normalized(); B = W["brust"]; rad = ((E - S) - achse * (E - S).dot(achse)).length
        e0 = B.transposed() @ (E - S)
        for j, psi in enumerate(SCHWENK):
            R, a, n, m, th, phi, gew = lage(b, q, W["unterarm." + q], k, H, psi, achse); e = B.transposed() @ (R @ (E - S)); rolle[i, j] = phi * gew
            kosten[i, j] = (max(0, abs(phi * gew) - 55) / 20) ** 2 + (psi / 55) ** 2 + (max(0, th - 104) / 10) ** 2 + (max(0, min(0, e0.x * v) - .02 - e.x * v) / .03) ** 2 + (max(0, e.z - max(e0.z, .0) - .02) / .05) ** 2
    if N == 1: return [float(SCHWENK[int(kosten[0].argmin())])]
    # Schläge beginnen und enden nahe der Grundhaltung, sonst reißt der Übergang den Oberarm herum
    if not kreis:
        for i, g in ((0, 1), (1, .6), (2, .3), (N - 3, .3), (N - 2, .6), (N - 1, 1)):
            if 0 <= i < N: kosten[i] += g * (SCHWENK / 22) ** 2
    if kreis: kosten, rolle = np.tile(kosten[:-1], (3, 1)), np.tile(rolle[:-1], (3, 1))
    L = len(kosten); weg = ((SCHWENK[:, None] - SCHWENK[None]) / 11) ** 2; ab, von = kosten[0], np.zeros((L, M), int)
    for i in range(1, L):
        g = ab[None] + weg + ((rolle[i][:, None] - rolle[i - 1][None]) / 45) ** 2; von[i] = g.argmin(1); ab = g.min(1) + kosten[i]
    j = int(ab.argmin()); z = np.zeros(L)
    for i in range(L - 1, -1, -1): z[i] = SCHWENK[j]; j = von[i][j]
    # Raster glätten
    kern = np.array([.06, .24, .40, .24, .06]); z = np.convolve(np.pad(z, 2, mode="edge"), kern, "valid")
    if kreis: z = z[N - 1:2 * (N - 1)]; z = np.append(z, z[0])
    return [float(x) for x in z]


def fuehre(b, q, W, O, k, H, psi):
    """Neue Drehungen für Oberarm, Unterarm, Hand und die Richtung, in die die Waffe dann zeigt."""
    S, P = O["oberarm." + q], O["hand." + q]; R, a, n, m, th, phi, gew = lage(b, q, W["unterarm." + q], k, H, psi, (P - S).normalized())
    rho = phi * gew; rho = math.copysign(ROLLE * math.tanh(abs(rho) / ROLLE) if abs(rho) > ROLLE else abs(rho) - max(0, abs(rho) - ROLLE * .76) * .9, rho) if abs(rho) > ROLLE * .76 else rho
    c, s = math.cos(math.radians(rho)), math.sin(math.radians(rho)); t = n * c + m * s; p = a.cross(t); neu = None
    ba = lambda d: a * math.cos(math.radians(d)) + t * math.sin(math.radians(d))
    if k is not None:
        neige = klemm(math.degrees(math.asin(klemm(k.dot(p), -1, 1))), -NEIGE, NEIGE); w = klemm(math.degrees(math.atan2(k.dot(t), k.dot(a))), *WINKEL) if k.dot(t) > 0 or k.dot(a) > .5 else WINKEL[1]
        d = klemm((w - 90) * .5, KLEIN, DAUMEN); flach = ba(w); X = Quaternion(flach.cross(p), math.radians(neige)).to_matrix(); h, daumen, neu = X @ ba(d), X @ ba(d + 90), X @ flach
    else:
        f = (H @ b.faust[q]).normalized(); d = klemm(math.degrees(math.asin(klemm(f.dot(t), -1, 1))), KLEIN, DAUMEN); g = klemm(math.degrees(math.atan2(f.dot(p), f.dot(a))), -BEUGE, BEUGE)
        X = um(t, 0) if abs(g) < 1e-6 else Quaternion(a.cross(p), math.radians(g)).to_matrix(); h, daumen = X @ ba(d), X @ ba(d + 90)
    return R @ W["oberarm." + q], um(a, rho * .5) @ R @ W["unterarm." + q], rahmen(h, daumen) @ rahmen(b.faust[q], -Y).transposed(), neu


def versetze(b, q, W, O, ziel):
    """Hand an einen neuen Ort, der Ellbogen bleibt auf seiner Seite."""
    o, u, h = "oberarm." + q, "unterarm." + q, "hand." + q; S, E, P = O[o], O[u], O[h]; l1, l2 = (E - S).length, (P - E).length; w = ziel - S; L = klemm(w.length, abs(l1 - l2) + .02, (l1 + l2) * .998); w.normalize()
    pol = E - S; pol = pol - w * pol.dot(w); pol = pol.normalized() if pol.length > 1e-3 else quer(Vector((0, .3, -1)), w); c = klemm((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1)
    K = S + (w * c + pol * math.sqrt(1 - c * c)) * l1; Z = S + w * L
    W[o] = (E - S).rotation_difference(K - S).to_matrix() @ W[o]; W[u] = (P - E).rotation_difference(Z - K).to_matrix() @ W[u]; O[u], O[h] = K, Z


HOHL = Vector((-.02, 0, -.075))      # Mitte der rechten Faust, wie in tilda_bewegung.setze


def rechne(b, stande, kreis=False):
    """Aus allen Haltungen einer Bewegung die berichtigten Knochen: Liste von {Knochen: (Drehung, Ort oder None)}."""
    roh = [b.welten(s) for s in stande]; neu = [dict() for _ in stande]; griffe = []
    # Was hält welche Hand?
    for st, (W, O) in zip(stande, roh):
        k = None; w = b.waffe
        if w == "griff":
            n = b.waffe; hier = O["hand." + b.hand] + W["hand." + b.hand] @ (b.kopf[n] - b.kopf["hand." + b.hand])
            if st[n][2].x > .5 and (O[n] - hier).length < .14: k = (W[n] @ -Y).normalized()
        elif w == "hammer":
            H = W["hand.R"]; stiel = (H @ -Y).normalized()
            if (O[w] - (O["hand.R"] + H @ HOHL - stiel * .02)).length < .03: k = stiel
        griffe.append(k)
    # Kurz bevor sie zupackt oder nachdem sie loslässt, steht die Hand schon wie am Stiel, sonst knickt sie für ein paar Bilder um
    haltung = [k if k is not None else (W["hand.R"] @ -Y).normalized() if b.waffe == "hammer" and any(x is not None for x in griffe[max(0, i - 5):i + 6]) else None for i, (k, (W, _)) in enumerate(zip(griffe, roh))]
    folge = [b.hand, "L" if b.hand == "R" else "R"] if b.waffe else ["R", "L"]; ks = {q: ([*haltung] if q == b.hand and b.waffe else [None] * len(roh)) for q in "LR"}; schief = []
    for q in folge:
        wege = ellbogenwege(b, q, [(W, O, k, W["hand." + q]) for (W, O), k in zip(roh, ks[q])], kreis)
        for i, ((W, O), psi) in enumerate(zip(roh, wege)):
            o, u, h = "oberarm." + q, "unterarm." + q, "hand." + q; k = ks[q][i]; alt = W[h]; O_, U_, H_, kn = fuehre(b, q, W, O, k, W[h], psi); B = W["brust"]
            neu[i][o] = (b.lokal(o, B, O_), None); neu[i][u] = (b.lokal(u, O_, U_), None); neu[i][h] = (b.lokal(h, U_, H_), None)
            if q != b.hand or not b.waffe: continue
            n = b.waffe; k = griffe[i]; schief.append(math.degrees(k.angle(kn)) if k is not None else 0)
            if n == "griff":
                ort = stande[i][n][1]
                if k is None and ort.length > .14:       # steckt am Gürtel: bleibt dort
                    neu[i][n] = (b.lokal(n, H_, W[n]), b.ruhe[n].transposed() @ (H_.transposed() @ (O[n] - O[h]) - (b.kopf[n] - b.kopf[h])))
                elif k is not None:
                    M = rahmen(kn, H_ @ b.faust[q]) @ rahmen(-Y, Vector((0, 0, -1))).transposed(); neu[i][n] = (b.lokal(n, H_, M), b.ruhe[n].transposed() @ (H_.transposed() @ kn) * ort.length)
            elif k is not None:
                faust = O[h] + H_ @ HOHL; M = rahmen(kn, H_ @ Vector((-.25, 0, -1))) @ rahmen(k, alt @ Vector((-.25, 0, -1))).transposed() @ W[n]
                neu[i][n] = (b.lokal(n, B, M), b.ruhe[n].transposed() @ (B.transposed() @ (faust - kn * .02 - O["brust"]) - (b.kopf[n] - b.kopf["brust"])))
            # Greift die andere Hand mit an den Griff, geht sie mit
            if k is not None and b.hand == "R":
                g0, g1 = O[h] + alt @ HOHL, O[h] + H_ @ HOHL; z = "hand.L"; f = O[z] + W[z] @ Vector((.02, 0, -.075)) - g0; hinten = klemm(-f.dot(k), .05, .22); nah = 1 - sanft(((f + k * hinten).length - .05) / .09)
                if nah > .01 and -f.dot(k) > .02:
                    versetze(b, "L", W, O, O[z] + ((g1 - kn * hinten) - (g0 - k * hinten)) * nah)
                    if nah > .5: ks["L"][i] = kn
    return neu, schief


def schreibe(ar, neu):
    for n, (q, o) in neu.items():
        pb = ar.pose.bones[n]; pb.rotation_mode = "QUATERNION"; pb.rotation_quaternion = q
        if o is not None: pb.location = o


def richte(ar, name, stande, kreis, waffe=None, hand="R"):
    """Nach dem Setzen aller Einzelbilder: Arme und Waffe noch einmal schreiben, diesmal so, wie ein Körper es kann."""
    b = Bau(ar, waffe, hand); neu, schief = rechne(b, stande, kreis); vorher = {}
    for i, s in enumerate(neu):
        schreibe(ar, s)
        for n, (q, o) in s.items():
            pb = ar.pose.bones[n]
            if n in vorher and vorher[n].dot(pb.rotation_quaternion) < 0: pb.rotation_quaternion = -pb.rotation_quaternion
            vorher[n] = pb.rotation_quaternion.copy(); pb.keyframe_insert("rotation_quaternion", frame=i)
            if o is not None: pb.keyframe_insert("location", frame=i)
    if schief and max(schief) > 20: print(f"  {name}: Klinge weicht bis {max(schief):.0f} Grad ab, Bild {schief.index(max(schief))}")
    bericht[name] = schief


def einzeln(ar, waffe=None, hand="R"):
    """Für Prüfbilder: die gerade gesetzte Haltung allein berichtigen."""
    schreibe(ar, rechne(Bau(ar, waffe, hand), [lies(ar)])[0][0])
