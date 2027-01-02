"""Gesichter mit echter Anatomie, stilisiert. Die Form kommt aus `kopfbasis.npz`: Durchschnitt vieler erzeugter
Köpfe aus Google GNM Head (Apache 2.0, https://github.com/google/GNM), siehe `kopfbasis.py`.
Der Kopf wird auf den Schädel aus koepfe.py gezogen, deshalb passen alle Frisuren.
Bilder: python blender/echtkopf.py bilder [W M V]
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *
import numpy as np
import koepfe as KO, tilda as T
from tilda import HAUT, HAUT2, DUNKEL, WEISS, KOPF, MESSING, bez
from koepfe import ROUGE

D_ = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), "kopfbasis.npz"))
GR = {n: D_["gruppen"][i].astype(float) for i, n in enumerate(D_["namen"])}
VIER = D_["vier"].astype(int)
AUGE_Z, KINN_Z, SCHEITEL_Z = 1.584, 1.404, 1.752
K = {"kopf": 1}

# auge: Vergrößerung der Augen, nase: Breite und Tiefe, kiefer: wie schmal unten, weich: Glättung der Wangen, voll: Lippen
STUFEN = {
    "W": dict(auf=.34, auge=1.52, nase=(.62, .62), kiefer=.37, weich=34, voll=.84, mund=.60, laecheln=.0120, iris=.68, braue=1.10, kinn=1.440, froh=.34),
    "M": dict(auf=.30, auge=1.38, nase=(.70, .74), kiefer=.31, weich=24, voll=.88, mund=.67, laecheln=.0105, iris=.64, braue=.98, kinn=1.434, froh=.32),
    "V": dict(auf=.24, auge=1.24, nase=(.78, .86), kiefer=.24, weich=14, voll=.94, mund=.75, laecheln=.0085, iris=.60, braue=.88, kinn=1.426, froh=.30),
}


# Gewählt am 01.01.2027: V. Jedes Gesicht aus koepfe.py behält seine Farben und seinen Ausdruck, die Form ist immer V.
EIGEN = {
    "A": dict(kiefer=.26, laecheln=.0105, auf=.28, auge=1.28), "B": dict(laecheln=.0108, auf=.26, braue=1.0, auge=1.26),
    "C": dict(kiefer=.30, auf=.22, voll=1.0), "D": dict(kiefer=.19, auf=.19, laecheln=.0065, braue=1.02), "E": {},
}


def tilda(F, b="E", stufe="V", **anders):
    """Tildas Gesicht fürs Spiel. `anders`: Farben aus koepfe.GESICHTER oder Formwerte aus STUFEN. Gibt `auf(x, z, ab)` zurück."""
    s = {**STUFEN[stufe], **EIGEN[b]}; v = dict(KO.GESICHTER[b])
    for k, w in anders.items(): (s if k in s and k != "iris" else v)[k] = w
    return gesicht(F, s, v)


def gl(a, b, x):
    t = np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def nachbarn(vier, n):
    a = np.concatenate([vier[:, [0, 1]], vier[:, [1, 2]], vier[:, [2, 3]], vier[:, [3, 0]]])
    return np.unique(np.sort(a, 1), axis=0)


def glaette(P, kanten, gewicht, runden):
    for _ in range(runden):
        s = np.zeros_like(P); z = np.zeros(len(P))
        np.add.at(s, kanten[:, 0], P[kanten[:, 1]]); np.add.at(s, kanten[:, 1], P[kanten[:, 0]])
        np.add.at(z, kanten[:, 0], 1); np.add.at(z, kanten[:, 1], 1)
        P = P + (s / np.maximum(z, 1)[:, None] - P) * gewicht[:, None] * .5
    return P


def form(s, wer="frau"):
    """Punkte des ganzen Kopfes in Tildas Maßen, dazu Augen (Mitte, Radius)."""
    R = D_[wer].astype(float) + D_["froh"] * s["froh"]
    P = np.stack([R[:, 0], -R[:, 2], R[:, 1]], 1)
    au = P[GR["left_eye"] > .5]; am = (au.max(0) + au.min(0)) / 2
    haut = GR["skin_exterior"] > .5
    m = lambda M: sum(P[M[:, j].astype(int)] * M[:, j + 1:j + 2] for j in (0, 2, 4))
    L = m(D_["marken"])
    kinn, hoch = L[8, 2], P[haut, 2].max()
    oben = haut & (P[:, 2] > am[2])
    y0, y1 = P[oben, 1].min(), P[oben, 1].max()
    sx = s.get("ax", .0565) / abs(am[0]); szo = (SCHEITEL_Z - AUGE_Z) / (hoch - am[2]); szu = (AUGE_Z - s["kinn"]) / (am[2] - kinn); sy = .300 / (y1 - y0)
    def abb(Q):
        Q = np.array(Q, float); o = Q.copy()
        o[..., 0] = Q[..., 0] * sx
        o[..., 1] = -.153 + (Q[..., 1] - y0) * sy
        o[..., 2] = AUGE_Z + (Q[..., 2] - am[2]) * (szo * gl(-.02, .02, Q[..., 2] - am[2]) + szu * (1 - gl(-.02, .02, Q[..., 2] - am[2])))
        return o
    P = abb(P)
    augm = abb(am); r0 = (au.max(0) - au.min(0))[0] / 2 * sx
    kanten = nachbarn(VIER, len(P))
    seite = np.sign(P[:, 0]) + (P[:, 0] == 0)
    # Augen größer: nah am Auge ganz gleichmäßig, damit die Lider auf der Kugel liegen. Nach unten wirkt es kürzer, sonst drückt es auf den Mund
    e1 = s["auge"] - 1; r = r0 * s["auge"]; vz0 = np.sign(augm[0]); zurueck = np.array((0, r0 * .92, 0))
    for vz in (1, -1):
        M = augm * (vz * vz0, 1, 1); d = P - M; l = np.linalg.norm(d, axis=1)
        weit = 4.6 - 1.7 * gl(0, .9, -d[:, 2] / np.maximum(l, 1e-6))
        nah = s.get("lidnah", 1.10); g = 1 - gl(0, 1, (l / r0 - nah) / (weit - nah))
        g *= (P[:, 0] * vz > 0) * gl(s.get("nasenfrei", -.004), .034, np.abs(P[:, 0]))
        P = P + (d + zurueck) * (e1 * g)[:, None]
        N = M + zurueck * e1; d = P - N; l = np.linalg.norm(d, axis=1)           # Lider etwas weiter auf, auf der Kugel entlang
        g = (1 - gl(r * 1.15, r * 2.0, l)) * (d[:, 1] < 0) * (P[:, 0] * vz > 0)
        z = np.clip(d[:, 2] * (1 + s["auf"] * g * np.where(d[:, 2] > 0, 1, .25)), -l * .98, l * .98)
        ver = np.sqrt(np.maximum(l ** 2 - z ** 2, 0) / np.maximum(l ** 2 - d[:, 2] ** 2, 1e-9)); ver = np.where(g > 0, ver, 1)
        P = N + np.stack([d[:, 0] * ver, d[:, 1] * ver, np.where(g > 0, z, d[:, 2])], 1)
        if s.get("schraeg"): P[:, 2] += s["schraeg"] * g * np.clip((np.abs(P[:, 0]) - abs(M[0])) / r, -1, 1.3)      # Mandelauge: äußerer Winkel höher
    augm = augm + zurueck * e1
    L = m(D_["marken"])
    # Unter dem Auge ganz glatt: Falten dort machen alt
    q = np.zeros(len(P))
    for vz in (1, -1):
        d = P - augm * (vz * vz0, 1, 1); l = np.linalg.norm(d, axis=1)
        q = np.maximum(q, gl(1.12, 1.32, l / r) * (1 - gl(2.3, 3.2, l / r)) * gl(.10, -.25, d[:, 2] / l) * (P[:, 0] * vz > 0) * (d[:, 1] < .01) * gl(.016, .030, np.abs(P[:, 0])))
    q *= 1 - np.exp(-((P[:, 2] - L[62, 2]) / .030) ** 2 - np.maximum(np.abs(P[:, 0]) - .034, 0) ** 2 / .012 ** 2); P = glaette(P, kanten, q, 120)
    mu = np.exp(-np.maximum(np.abs(P[:, 0]) - .034, 0) ** 2 / .012 ** 2 - ((P[:, 2] - (L[62, 2] + L[66, 2]) / 2) / .030) ** 2) * (P[:, 1] < -.03)
    # Kiefer schmaler
    u = np.clip((AUGE_Z - .025 - P[:, 2]) / (AUGE_Z - .025 - s["kinn"]), 0, 1) ** 1.35; P[:, 0] *= 1 - s["kiefer"] * u
    if s.get("oval"): P[:, 0] *= 1 - s["oval"] * np.exp(-((P[:, 2] - 1.500) / .040) ** 2) * (1 - gl(-.03, .05, P[:, 1]))      # Wangen flacher, das Gesicht wird länglich und edel
    # Nase: schmaler und flacher, bezogen auf die Linie zwischen den Wangen
    nz, nh = L[30, 2], L[27, 2]
    fn = np.exp(-(P[:, 0] / .034) ** 2) * gl(L[33, 2] - .028, L[33, 2] + .002, P[:, 2]) * (1 - gl(nh - .004, nh + .04, P[:, 2])) * (P[:, 1] < -.05)
    grund = L[33, 1] + .012
    P[:, 0] *= 1 - (1 - s["nase"][0]) * fn
    P[:, 1] += (1 - s["nase"][1]) * fn * np.maximum(grund + .01 - P[:, 1], 0)
    # Kind: Die Nase ist kurz und sitzt höher, der Rücken ist flach, nur die Spitze steht als kleiner Knopf vor
    if s.get("kind"):
        k = s["kind"]; zb_, zu_ = L[27, 2], L[33, 2]
        f = np.exp(-(P[:, 0] / .022) ** 2) * (P[:, 1] < -.05) * gl(nz - .004, nz + .016, P[:, 2]) * (1 - gl(zb_ + .004, zb_ + .040, P[:, 2]))
        P[:, 1] += f * np.maximum(grund - .002 - P[:, 1], 0) * k["sattel"]
        f = np.exp(-(P[:, 0] / .045) ** 4) * (P[:, 1] < -.04) * np.exp(-((P[:, 2] - zu_ - .004) / .024) ** 2); P[:, 2] += k["nasehoch"] * f
        f = np.exp(-((P[:, 2] - (L[62, 2] + L[66, 2]) / 2) / .022) ** 2 - (P[:, 0] / .060) ** 4) * (P[:, 1] < -.04); P[:, 2] += k["mundhoch"] * f
        for vz in (1, -1):         # runde Backen, am vollsten neben dem Mund, dazu ein rundes Kinn
            d = np.stack([(P[:, 0] * vz - .074) / .046, (P[:, 2] - 1.488) / .040], 1); g = np.exp(-(d ** 2).sum(1)) * (1 - gl(-.05, .03, P[:, 1]))
            P[:, 0] += vz * .75 * k["backen"] * g; P[:, 1] -= .65 * k["backen"] * g
        L = m(D_["marken"]); nz = L[30, 2]
    # Charakternase: Höcker im Rücken, Spitze nach unten, dazu ein kräftigerer Brauenwulst
    if s.get("hoecker"):
        zm = nz + (nh - nz) * .56
        P[:, 1] -= s["hoecker"] * np.exp(-(P[:, 0] / .0135) ** 2 - ((P[:, 2] - zm) / .016) ** 2) * (P[:, 1] < -.05)
        P[:, 2] -= s.get("haken", 0) * np.exp(-(P[:, 0] / .016) ** 2 - ((P[:, 2] - nz) / .016) ** 2) * gl(grund, grund - .020, P[:, 1])
    if s.get("wulst"): P[:, 1] -= s["wulst"] * np.exp(-((P[:, 2] - (AUGE_Z + r * 1.35)) / .013) ** 2 - (np.maximum(np.abs(P[:, 0]) - .060, 0) / .022) ** 2) * (1 - .5 * np.exp(-(P[:, 0] / .012) ** 2)) * (P[:, 1] < -.05)
    if s.get("schlupf"):       # Alterslid: Die Haut über dem Auge hängt nach außen hin schwer herab
        g = np.exp(-((P[:, 2] - (AUGE_Z + r * 1.12)) / .012) ** 2 - ((np.abs(P[:, 0]) - .070) / .026) ** 2) * (P[:, 1] < -.04)
        P[:, 2] -= s["schlupf"] * g; P[:, 1] -= s["schlupf"] * .7 * g
    # Mund: Breite, Fülle, Lächeln
    mz = (L[62, 2] + L[66, 2]) / 2
    f = np.exp(-((P[:, 2] - mz) / .024) ** 2 - (P[:, 0] / .055) ** 2) * (P[:, 1] < -.05)
    P[:, 0] *= 1 + (s["mund"] - 1) * f
    P[:, 2] += (P[:, 2] - mz) * (s["voll"] - 1) * f
    P[:, 2] += s["laecheln"] * f * 1.5 * np.minimum(np.abs(P[:, 0]) / .042, 1.3) ** 2
    # Wangen weich, damit nichts knochig wirkt
    w = np.clip(GR["left_cheek_region"] + GR["right_cheek_region"] + GR["left_zygomatic_region"] + GR["right_zygomatic_region"] + GR["chin_region"] * .5, 0, 1)
    w = glaette(np.repeat(w[:, None], 3, 1), kanten, np.ones(len(P)), 12)[:, 0]
    P = glaette(P, kanten, w * (1 - mu), s["weich"])      # Mundwinkel bleiben, sonst reißen sie auf
    # Mund schließen: beide Lippenränder auf eine gemeinsame Linie
    aussen = GR["skin_exterior"] > .5
    k = min((k for k in rand_schleifen(VIER[aussen[VIER].all(1)]) if len(k) > 12), key=lambda k: np.linalg.norm(P[k].mean(0) - (L[62] + L[66]) / 2))
    Q = P[k]; i, a = np.argmin(Q[:, 0]), np.argmax(Q[:, 0]); roll = np.roll(Q, -i, 0); n = (a - i) % len(Q)
    x1, x2 = roll[:n + 1], np.vstack([roll[n:], roll[:1]])[::-1]
    o_, u_ = (x1, x2) if x1[:, 2].mean() > x2[:, 2].mean() else (x2, x1)
    zo, zu = np.interp(P[:, 0], o_[:, 0], o_[:, 2]), np.interp(P[:, 0], u_[:, 0], u_[:, 2])
    spalt = np.maximum(zo - zu - .0008, 0) / 2 * (P[:, 1] < -.05) * (np.abs(P[:, 0]) < Q[:, 0].max() + .001)
    mit = (zo + zu) / 2
    P[:, 2] += np.where(P[:, 2] > mit, -np.exp(-np.maximum(P[:, 2] - zo, 0) ** 2 / .012 ** 2), np.exp(-np.maximum(zu - P[:, 2], 0) ** 2 / .012 ** 2)) * spalt
    st = np.exp(-(P[:, 0] / .030) ** 2) * gl(AUGE_Z + .012, AUGE_Z + .030, P[:, 2]) * (P[:, 1] < 0)      # keine Zornesfalte
    P = glaette(P, kanten, st, 40)
    # Hinterkopf und Stirn auf den alten Schädel ziehen, sonst passen die Frisuren nicht
    ko = np.array(KOPF); d = P - ko; l = np.linalg.norm(d, axis=1); e = d / l[:, None]
    soll = np.array([KO.schaedel(Vector(x), s.get("schaedel")).length for x in e]) - .002
    g = np.maximum(gl(-.62, -.25, e[:, 1]), gl(.42, .70, e[:, 2])) * gl(-.60, -.25, e[:, 2])
    if s.get("kind"):
        # Kind: Die großen Formen kommen vom runden Kinderschädel, nur Lider, Nase, Lippen und Ohren bleiben vom echten Kopf
        # `grundform`: glatte Fläche durch Stirn und Wangen des echten Kopfes. Was Nase und Mund davon abstehen, kommt auf den Kinderschädel.
        k = s["kind"]; am_ = [augm * (vz * vz0, 1, 1) for vz in (1, -1)]; ad = np.min([np.linalg.norm(P - M, axis=1) for M in am_], axis=0)
        bn = np.exp(-(P[:, 0] / (.030 * s["nase"][0] + .006)) ** 4) * gl(L[33, 2] - .020, L[33, 2] - .006, P[:, 2]) * (1 - gl(L[30, 2] + .006, L[30, 2] + k["ruecken"], P[:, 2]))
        mm = (L[62, 2] + L[66, 2]) / 2; bm = np.exp(-(P[:, 0] / (abs(L[48, 0]) * 1.45)) ** 4 - ((P[:, 2] - mm) / .026) ** 4)
        fest = (GR["skin_exterior"] > .5) & (e[:, 1] < -.55) & (ad > 1.7 * r) & (bn < .05) & (bm < .05)
        A_ = lambda q: np.stack([np.ones(len(q)), q[:, 0] ** 2, q[:, 2], q[:, 2] ** 2, q[:, 2] ** 3, q[:, 0] ** 2 * q[:, 2], q[:, 0] ** 4], 1)
        x_ = np.linalg.lstsq(A_(e[fest]), l[fest], rcond=None)[0]; grundform = A_(e) @ x_; rest = l - grundform
        innen = GR["skin_exterior"] < .5; fenster = np.where(innen, 1, np.maximum(bn * k["nase"], bm * k["lippe"]))
        weg_ = ~innen & (e[:, 2] < -.5) & (l > k["halsweg"] * soll)       # Hals und Schultern des Erwachsenen fallen weg
        vorne = np.where(innen & (e[:, 1] < -.4), 1, gl(.15, -.20, e[:, 1]))
        ziel = soll + np.clip(rest, -.05, .05) * fenster
        neu_ = ko + e * (l + (ziel - l) * vorne)[:, None]; g = gl(0, .25, 1 - vorne)       # alles Übrige ganz auf den Kinderschädel, sonst stehen am Kiefer Zipfel ab
        for vz in (0, 1):         # rund um das Auge wandert alles gemeinsam, sonst liegt das Lid nicht mehr auf der Kugel
            q = am_[vz] - ko; lq = np.linalg.norm(q); q = q / lq; vor = Vector(q); zi = KO.schaedel(vor, s["schaedel"]).length - r * k["augtief"]
            n = (1 - gl(1.10, k["hof"], np.linalg.norm(P - am_[vz], axis=1) / r)) * (P[:, 0] * am_[vz][0] > 0)
            neu_ = neu_ + (P + q * (zi - lq) - neu_) * n[:, None]
            if vz == 0: augneu = augm + q * (vz0, 1, 1) * (zi - lq)
        P, augm = neu_, augneu; l = np.linalg.norm(P - ko, axis=1)
        # Stupsnase: Mulde zwischen den Augen, schmaler Rücken, runde Spitze, schmale Flügel. Ohne das wirkt sie platt wie beim Boxer
        tz, ty, tr = k["spitze"]; haut_ = ~innen & (P[:, 1] < -.05); x0 = np.abs(P[:, 0])
        mu_ = np.exp(-(P[:, 0] / .020) ** 2 - ((P[:, 2] - (tz + .047)) / .024) ** 2) * haut_; P[:, 1] += k["mulde"] * mu_
        fl = np.exp(-((P[:, 2] - tz + .006) / .016) ** 4 - (x0 / .030) ** 4) * haut_; P[:, 0] *= 1 - k["fluegel"] * fl
        d_ = np.sqrt((P[:, 0] / tr) ** 2 + np.where(P[:, 2] > tz, (P[:, 2] - tz) / (tr * 1.9), (P[:, 2] - tz) / (tr * .95)) ** 2)      # oben läuft die Kugel weich in den Rücken aus
        vor_ = np.maximum(P[:, 1] - ty, 0) * np.exp(-(d_ ** 2) * 1.1) * haut_; P[:, 1] -= vor_
        P[:, 2] += k["stups"] * np.exp(-d_ ** 2) * haut_
        # kleines rundes Kinn knapp hinter der Unterlippe: eine weiche Kugel (Mitte y, z und Halbmesser x, y, z), sonst flieht das Kinn
        ky, kz, rx, ry, rz = k["kinnball"]; q = (P[:, 0] / rx) ** 2 + ((P[:, 2] - kz) / rz) ** 2; vorn = gl(-.040, -.075, P[:, 1]) * ~innen       # nur vorne, die Unterseite des Kopfes bleibt geschlossen
        yz = ky - ry * np.sqrt(np.maximum(1 - q, 0)); P[:, 1] -= np.maximum(P[:, 1] - yz, 0) * (q < 1) * vorn
        P = glaette(P, kanten, np.exp(-(P[:, 0] / .085) ** 4 - ((P[:, 2] - kz + .004) / .036) ** 4) * vorn * (1 - gl(mm - .022, mm - .012, P[:, 2])), k["kinnweich"])
        ad = np.min([np.linalg.norm(P - augm * (v_, 1, 1), axis=1) for v_ in (1, -1)], axis=0); w_ = gl(1.12, 1.4, ad / r)
        P = glaette(P, kanten, w_ * (1 - bm) * (1 - .8 * bn) * vorne * ~innen, 40)
        for v_ in (1, -1):        # Lider immer vor der Augenkugel, auch wenn das Auge stark vergrößert ist
            M = augm * (v_ * vz0, 1, 1); d = P - M; ld = np.linalg.norm(d, axis=1) / r; w_ = ~innen & (ld < 1.25) & (d[:, 1] < .2 * r) & (P[:, 0] * M[0] > 0)
            P = np.where(w_[:, None], M + d * (np.interp(ld, (.72, 1.0, 1.25), (1.012, 1.050, 1.25)) / np.maximum(ld, 1e-6))[:, None], P)
            d = P - M; ld = np.linalg.norm(d, axis=1) / r; q = np.degrees(np.arctan2(d[:, 0], -d[:, 1]))        # Augenwinkel enger, das Auge wird rund statt mandelförmig
            da = np.radians(np.interp(q, (-100, -62, 0, 62, 100), (0, k["eng"], 0, -k["eng"], 0))) * (1 - gl(1.25, 1.95, ld)) * (P[:, 0] * M[0] > 0)
            P = M + np.stack([d[:, 0] * np.cos(da) - d[:, 1] * np.sin(da), d[:, 1] * np.cos(da) + d[:, 0] * np.sin(da), d[:, 2]], 1)
            # große runde Kinderaugen: Lider um die Querachse des Auges aufdrehen, die Augenwinkel bleiben stehen
            d = P - M; ld = np.linalg.norm(d, axis=1) / r; h = np.degrees(np.arctan2(d[:, 2], -d[:, 1])); o, u = k["lid"]
            dh = np.radians(np.interp(h, (-95, -45, -18, 0, 20, 45, 95), (0, 45 - (45 + u) / 2 - 2, 18 - u, 0, o - 20, (45 + o) / 2 + 4 - 45, 0)))
            dh = dh * np.clip(1 - (d[:, 0] / (ld * r)) ** 2, 0, 1) ** .5 * (1 - gl(1.25, 1.95, ld)) * (P[:, 0] * M[0] > 0)
            P = M + np.stack([d[:, 0], d[:, 1] * np.cos(dh) + d[:, 2] * np.sin(dh), d[:, 2] * np.cos(dh) - d[:, 1] * np.sin(dh)], 1)
        # Unter dem Auge ganz glatt, keine Augenringe
        d = np.min([np.linalg.norm(P - augm * (v_, 1, 1), axis=1) for v_ in (1, -1)], axis=0) / r
        P = glaette(P, kanten, gl(1.10, 1.22, d) * (1 - gl(1.7, 2.3, d)) * gl(.2, -.1, (P[:, 2] - augm[2]) / r) * (1 - bm) * (1 - bn) * vorne * ~innen, 50)
        l = np.linalg.norm(P - ko, axis=1)
    ohr = glaette(np.repeat(GR["ears"][:, None], 3, 1), kanten, np.ones(len(P)), 3)[:, 0]
    ohrn = np.zeros_like(P); drin = GR["ears"] > .5
    neu = P + e * ((soll - l) * g)[:, None]
    for vz in (1, -1):            # das Ohr wandert als Ganzes mit
        q = drin & (P[:, 0] * vz > 0); nah = np.abs(P[:, 0]) < np.abs(P[q, 0]).min() + .012
        weg = (neu - P)[q & nah].mean(0) if (q & nah).any() else 0
        neu[q] = P[q] + weg
    P = neu
    # Ohr zwischen Braue und Nasenboden, etwas abstehend, sonst verschluckt es anliegendes Haar
    o_w = gl(0, .7, glaette(np.repeat(GR["ears"][:, None], 3, 1), kanten, np.ones(len(P)), 9)[:, 0]); P = P + o_w[:, None] * np.stack([np.sign(P[:, 0]) * .007, np.zeros(len(P)), np.full(len(P), .017)], 1)
    if s.get("kind"):       # kleinere, runde Ohren, unten angewachsen
        for vz in (1, -1):
            q = drin & (P[:, 0] * vz > 0); an = np.abs(P[:, 0]); mi = P[q & (an < an[q].min() + .012)].mean(0); wo = P[:, 0] * vz > 0
            P = P + ((mi - P) * (1 - s["kind"]["ohr"]) * (o_w * wo)[:, None])
    # Hals: Der Hinterkopf wölbt sich wie beim echten Schädel bis auf Mundhöhe, erst dort beginnt der Nacken und läuft lang aus.
    # Vorn geht es kurz unter dem Kinn in den Hals. (Kritik: Der Nacken saß vorher über dem Haaransatz.)
    hint = gl(-.05, .07, P[:, 1]); zk = s["kinn"] + .004 + .058 * gl(-.11, .03, P[:, 1])
    t = gl(0, 1, (zk - P[:, 2]) / (.055 + .048 * hint)); hx = np.array([0, .010])
    q = P[:, :2] - hx; lq = np.maximum(np.linalg.norm(q, axis=1), 1e-6)
    if not s.get("kind"): P[:, :2] = P[:, :2] + q / lq[:, None] * ((.0465 - lq) * t)[:, None]      # Kind: Der Kopf ist unten rund geschlossen, der Hals steckt als eigenes Stück dahinter
    if s.get("kind"): P[weg_, 2] = 0       # gesicht() lässt Flächen mit diesen Punkten aus
    return P, L, augm * (np.sign(augm[0]), 1, 1), r, kanten


def rand_schleifen(F_):
    """Offene Ränder eines Flächenstücks als geordnete Ketten."""
    z = {}
    for f in F_:
        for a, b in zip(f, np.roll(f, -1)): z[(a, b)] = 1
    nxt = {a: b for a, b in z if (b, a) not in z}
    aus = []
    while nxt:
        a, _ = next(iter(nxt.items())); k = [a]
        while k[-1] in nxt: k.append(nxt.pop(k[-1]))
        aus.append(k[:-1])
    return aus


def lege(F, P, C, w, flaechen, wichtig, ziel):
    """Hängt ein Flächenstück an. Fürs Spiel (KO.GROB) vorher auf etwa `ziel` Dreiecke vereinfacht, Augen und Mund bleiben fein."""
    alt = np.unique(flaechen); nr = np.full(len(P), -1); nr[alt] = np.arange(len(alt)); Q = P[alt]; fl = nr[flaechen].tolist()
    if KO.GROB:
        me = bpy.data.meshes.new("Spar"); me.from_pydata(Q.tolist(), [], fl); ob = bpy.data.objects.new("Spar", me); bpy.context.scene.collection.objects.link(ob)
        mo = ob.modifiers.new("Spar", "DECIMATE"); mo.ratio = ziel / (2 * len(fl)); mo.use_symmetry = True; mo.symmetry_axis = "X"
        if wichtig is not None:
            vg = ob.vertex_groups.new(name="wichtig")
            for i, g in enumerate(wichtig[alt]): vg.add([i], float(min(1, .12 + g)), "REPLACE")
            mo.vertex_group = "wichtig"; mo.invert_vertex_group = True; mo.vertex_group_factor = 2.0
        e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        N = np.array([v.co for v in e.vertices]); fl = [tuple(f.vertices) for f in e.polygons]; bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
        from mathutils.kdtree import KDTree
        kd = KDTree(len(Q)); [kd.insert(q, i) for i, q in enumerate(Q)]; kd.balance()
        nah = [kd.find(q)[1] for q in N]; print("Haut vereinfacht:", sum(len(f) - 2 for f in fl), "Dreiecke")
        Q, alt = N, alt[nah]
    a = len(F.p)
    for q, i in zip(Q, alt): F.p.append(Vector(q)); F.c.append(tuple(C[i])); F.m.append(MATT); F.w.append(w[i])
    F.f += [tuple(a + i for i in f) for f in fl]


def furchen(P, liste):
    """Altersfurchen, in die Haut eingeformt statt aufgelegt: (Punkte (x, z), Breite, Tiefe, Dunkelheit). Außen daneben wölbt sich die Haut etwas vor.
    Gibt je Punkt zurück, wie dunkel er gemalt wird."""
    dunkel = np.zeros(len(P)); schub = np.zeros(len(P))
    for punkte, breit, tief, farb in liste:
        b = np.array([(q.x, q.z) for q in bez([(x, 0, z) for x, z in punkte], 15)]); n = len(b)
        d = np.linalg.norm(np.stack([np.abs(P[:, 0]), P[:, 2]], 1)[:, None] - b[None], axis=2); i = d.argmin(1); d = d.min(1)
        lang = np.sin(np.pi * (.06 + .88 * i / (n - 1))) ** .7 * (P[:, 1] < -.03)
        schub += lang * tief * (np.exp(-(d / breit) ** 2) - .45 * np.exp(-((d - 2.1 * breit) / breit) ** 2)); dunkel = np.maximum(dunkel, lang * farb * np.exp(-(d / (breit * .85)) ** 2))
    P[:, 1] += schub
    return dunkel


def gesicht(F, s, v, wer="frau"):
    """s: Stufe (Form), v: Farben und Eigenheiten wie in koepfe.GESICHTER."""
    P, L, M, r, kanten = form(s, wer)
    dunkelheit = furchen(P, s.get("furchen", ()))
    aussen = GR["skin_exterior"] > .5
    nimm = VIER[aussen[VIER].all(1) & (P[VIER][:, :, 2].max(1) > 1.372) & (P[VIER][:, :, 2].min(1) > (1 if s.get("kind") else -9))]
    schl = sorted(rand_schleifen(nimm), key=len, reverse=True)
    # ---- Farbe ----
    lippe = glaette(np.repeat(np.clip(GR["upper_lip"] + GR["lower_lip"], 0, 1)[:, None], 3, 1), kanten, np.ones(len(P)), 1)[:, 0]; lippe = gl(.35, .80, lippe)      # klarer Rand, sonst wirkt der Mund verschmiert
    lf, tief = np.array(farbe(v["lippe"])), np.array(misch(HAUT, HAUT2, .75))
    C = np.tile(np.array(HAUT), (len(P), 1)); rou = np.array(ROUGE); hell = np.array(misch(HAUT, (1, .9, .78), .45))
    def dazu(farbe_, g): C[:] = C + (farbe_ - C) * np.clip(g, 0, 1)[:, None]
    def fleck(x, z, bx, bz): return np.exp(-((np.abs(P[:, 0]) - x) / bx) ** 2 - ((P[:, 2] - z) / bz) ** 2) * (P[:, 1] < 0)
    dazu(rou, v.get("wangenrot", .50) * fleck(.078, 1.520, .032 * v.get("rotweit", 1), .022 * v.get("rotweit", 1))); dazu(rou, .36 * fleck(0, L[30, 2], .017, .013)); dazu(rou, .30 * GR["ears"])
    sch = v.get("schatten", 1)
    dazu(tief, sch * .60 * fleck(M[0], M[2] + r * 1.02, r * 1.3, r * .42)); dazu(tief, sch * .48 * fleck(.016, M[2] + .002, .009, .030)); dazu(tief, sch * .40 * fleck(.020, L[30, 2] - .004, .006, .008)); dazu(tief, sch * .45 * fleck(.100, 1.478, .030, .024))
    dazu(tief, sch * .45 * fleck(0, L[57, 2] - .010, .016, .005)); dazu(tief, sch * .5 * gl(1.412, 1.385, P[:, 2]))
    dazu(hell, .55 * fleck(0, L[29, 2] + .006, .0045, .030)); dazu(hell, .40 * fleck(.066, 1.545, .020, .008)); dazu(hell, .30 * fleck(0, 1.425, .016, .010))
    dazu(np.array(misch(HAUT2, farbe("#6e2e1e"), .45)), dunkelheit)
    if v.get("nasenrot"): dazu(rou, v["nasenrot"] * fleck(0, L[30, 2], .024, .017))
    dazu(lf, lippe * .92)
    mz = (L[62, 2] + L[66, 2]) / 2
    dazu(np.array(misch(farbe(v["lippe"]), DUNKEL, .5)), lippe * .6 * np.exp(-((P[:, 2] - mz) / .0035) ** 2))
    dazu(np.array((1, .72, .62)), lippe * .35 * fleck(0, L[57, 2] + .005, .012, .0035))
    w = []
    for p in P:
        h = 0 if s.get("kind") else float(gl(1.465, 1.405, p[2])) * float(gl(-.13, -.07, p[1])); g = {"kopf": 1 - h, "hals": h} if h > 0 else {"kopf": 1}
        for vz, seite in ((1, "L"), (-1, "R")):          # Oberlid: gleitet beim Blinzeln auf der Kugel nach unten
            d = p - M * (vz, 1, 1); l = np.linalg.norm(d)
            if p[0] * vz > 0 and d[1] < 0 and l < r * 1.5:
                q = float(gl(1.38, 1.10, l / r) * gl(*((-.02, .12) if s.get("kind") else (.02, .22)), d[2] / l) * gl(*((1.0, .86) if s.get("kind") else (1.02, .86)), abs(d[0]) / l))
                if q > .01: g = {"kopf": 1 - q, "lid." + seite: q}
        mu = .30 * math.exp(-(p[0] / .030) ** 2 - ((p[2] - mz) / .014) ** 2) if p[1] < -.05 else 0
        if mu > .02: g = {"kopf": 1 - mu, "mund": mu}
        w.append(g)
    if "ort" in sys.argv: print("Mund", 0, L[62], L[66], "Auge", M, r)
    sock = VIER[(((GR["mouth_sock"] > .5) | (GR["upper_lip"] + GR["lower_lip"] > .5))[VIER].all(1)) & ~aussen[VIER].all(1) & (P[VIER][:, :, 1].max(1) < L[62, 1] + .035)]      # Mundhöhle, dunkel
    wichtig = .22 * GR["ears"] + np.exp(-(np.linalg.norm((P - M * (1, 1, 1)) * (1, .6, 1), axis=1) / (r * 1.5)) ** 2) + np.exp(-(np.linalg.norm((P - M * (-1, 1, 1)) * (1, .6, 1), axis=1) / (r * 1.5)) ** 2) + np.exp(-(P[:, 0] / .040) ** 2 - ((P[:, 2] - 1.505) / .035) ** 2) * (P[:, 1] < -.08) + v.get("faltig", .5) * np.minimum(1, dunkelheit * 1.6) + .9 * np.exp(-(P[:, 0] / v.get("mundfein", .036)) ** 4 - ((P[:, 2] - mz) / .017) ** 4) * (P[:, 1] < -.08)
    lege(F, P, C, w, nimm, wichtig, v.get("dreiecke", 3600)); lege(F, P, np.tile(np.array(farbe("#3a1014")), (len(P), 1)), [{"kopf": .6, "mund": .4}] * len(P), sock, None, 160)
    # Nasenlöcher schließen, sonst sieht man durch die Nase hindurch
    for k in schl:
        q = P[k].mean(0)
        if abs(q[0]) < .03 and abs(q[2] - L[33, 2]) < .016 and q[1] < -.10:
            a = len(F.p); dk = misch(HAUT2, farbe("#5a2018"), .72)
            for j in k: F.p.append(Vector(P[j])); F.c.append(tuple(C[j] * .55 + np.array(dk) * .45)); F.m.append(MATT); F.w.append(w[j])
            F.p.append(Vector(q + np.array((0, .003, .005)))); F.c.append(dk); F.m.append(MATT); F.w.append({"kopf": 1})
            F.f += [(a + (i + 1) % len(k), a + i, a + len(k)) for i in range(len(k))]
    if v.get("hals", True): F.schlauch([(0, .012, 1.33), (0, .009, 1.395)], [.050, .0455], misch(HAUT, HAUT2, .5), 20, gewichte=[{"brust": 1}, {"hals": 1}])
    if s.get("kind"):        # Unterseite des Kopfes: schließt die Stelle, an der beim Erwachsenen der Hals ansetzt
        rund = [[KO.KOPF + (lambda d: KO.schaedel(d, s["schaedel"]) - d * .0025)(Vector((math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a)))) for b in (2 * math.pi * j / 28 for j in range(28))] for a in map(math.radians, (146, 152, 158, 164, 170, 179))]
        F.ringe(rund, misch(HAUT, HAUT2, .30), gewichte=K)
    if s.get("kind"): F.schlauch([(0, .010, 1.37), (0, .008, 1.41), (0, .004, 1.47)], [.048, .045, .048], misch(HAUT, HAUT2, .5), 16, gewichte=[{"hals": 1}, {"hals": 1}, {"kopf": 1}])
    from mathutils.bvhtree import BVHTree as B
    baum = B.FromPolygons([Vector(p) for p in P], [tuple(f) for f in nimm])
    def auf(x, z, ab=0.0):
        t = baum.ray_cast(Vector((x, -1, z)), Vector((0, 1, 0)))
        return Vector((x, (t[0].y if t[0] else -.12) - ab, z))
    # ---- Auge ----
    v0 = len(F.p); Mv = Vector(M); ir = farbe(v["iris"])
    blick = Vector((.06, -1, -.07)).normalized(); au = Vector((1, 0, 0)); au = (au - blick * au.dot(blick)).normalized(); ho = Vector((0, 0, 1)); ho = (ho - blick * ho.dot(blick)).normalized()
    rr = r * .965; iw = math.degrees(math.asin(s["iris"])) * v.get("irisgross", 1)
    def kreis(a, seg=20 if KO.GROB else 28):
        a = math.radians(a); return [Mv + blick * math.cos(a) * rr + (au * math.cos(t) + ho * math.sin(t)) * math.sin(a) * rr for t in (2 * math.pi * j / seg for j in range(seg))]
    augw = misch(WEISS, farbe("#e9d3c8"), .35)
    stufen = [(1, DUNKEL), (.36 * iw, DUNKEL), (.39 * iw, misch(ir, (1, .85, .4), .40)), (.64 * iw, ir), (.86 * iw, misch(ir, DUNKEL, .42)), (.90 * iw, misch(ir, DUNKEL, .85)), (iw, misch(ir, DUNKEL, .85)), (iw + 2, augw), (75, augw), (110, farbe("#d9b9ae"))]
    F.ringe([kreis(a) for a, _ in stufen], [c for _, c in stufen], GLANZ, K)
    for dx, dz, g in ((-.26, .27, .125), (.20, -.22, .06)):
        F.kugel(Mv + (blick + au * dx + ho * dz).normalized() * (rr - .0007), (g * r, .0012, g * r), (1.6, 1.6, 1.6), 10, 5, LICHT, K)
    # Lidrand: Oberlid mit Wimpernstrich, der nach außen kräftiger wird und ausläuft
    lider = [k for k in schl if (P[k].mean(0)[0] > .02) and abs(P[k].mean(0)[2] - M[2]) < .03]
    Q = P[max(lider, key=len)]; mitte = Q.mean(0)
    wi = np.arctan2(Q[:, 2] - mitte[2], Q[:, 0] - mitte[0]); i, a = np.argmin(Q[:, 0]), np.argmax(Q[:, 0])
    def bogen_(von, bis):
        k = [von];
        while k[-1] != bis: k.append((k[-1] + 1) % len(Q))
        return Q[k]
    x, y = bogen_(i, a), bogen_(a, i)[::-1]
    ob_, un = (x, y) if x[:, 2].mean() > y[:, 2].mean() else (y, x)
    if s.get("kind"):         # Der Strich sitzt genau auf der sichtbaren Unterkante des Oberlids
        d = P - M; ld = np.linalg.norm(d, axis=1) / r; nimm_ = np.where(aussen & (ld < 1.12) & (d[:, 1] < 0) & (P[:, 0] > 0))[0]; q = np.degrees(np.arctan2(d[nimm_, 0], -d[nimm_, 1])); rand_ = []
        for g0 in np.linspace(q.min() + 12, q.max() - 9, 13):
            k = nimm_[np.abs(q - g0) < 5]; hm = np.interp(g0, np.degrees(np.arctan2(ob_[:, 0] - M[0], M[1] - ob_[:, 1])), np.arange(len(ob_))); mitte_ = (np.interp(hm, np.arange(len(ob_)), ob_[:, 2]) + un[:, 2].mean()) / 2
            k = k[P[k, 2] > mitte_]
            if len(k): rand_.append(P[k[np.argmin(P[k, 2])]])
        ob_ = np.array(rand_); ob_[1:-1] = (ob_[:-2] + 2 * ob_[1:-1] + ob_[2:]) / 4
    def strich(R, dick, farb, ab, zug=None, gew=K, vorne=False):
        l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(R, axis=0), axis=1))]; l /= l[-1]
        bahn = []
        for t in np.linspace(0, 1, 15):
            p = np.array([np.interp(t, l, R[:, j]) for j in range(3)]); n = p - M; n /= np.linalg.norm(n); bahn.append(auf(p[0], p[2] + .0022, ab) if vorne and not s.get("kind") else Vector(p + n * ab))
        rad = [(dick * q, dick * .55 * q) for q in (.35 + .65 * np.sin(np.pi * np.linspace(.04, .80, 15)) ** .8 + .15 * np.linspace(0, 1, 15))]
        if zug: bahn += [bahn[-1] + Vector(zug) * .5, bahn[-1] + Vector(zug)]; rad += [(dick * .6, dick * .35), (.0003, .0003)]
        F.schlauch(bahn, rad, farb, 6, gewichte=gew, quer=(0, 0, 1))
    wi_ = v.get("wimper", 1)        # Männer: nur ein dünner Lidrand ohne Schwung
    strich(ob_, .0046 * wi_ * (.6 + .4 * s["auge"]), misch(DUNKEL, farbe("#3a1a12"), .25), .0008, (.0110, .004, .0070) if wi_ >= .7 else None, {"lid.L": 1}, True)
    strich(un, .0011, misch(HAUT2, farbe("#6b3222"), .55), .0006)
    # ---- Braue: feine Härchen auf der Haut ----
    bz = max(L[19, 2], P[(np.abs(P[:, 0] - M[0]) < .004) & (P[:, 1] < -.05), 2].min()); oberkante = ob_[:, 2].max()
    zb = oberkante + s.get("brauhoch", .030)
    auf.baum = baum
    auf.ort = dict(M=M, r=r, braue=zb, mund=mz, nase=L[30], fluegel=L[33], oben=ob_, unten=un)
    if v.get("eigene_braue"): v["eigene_braue"](F, auf)
    else:
     bb = bez([(.022, 0, zb - .001), (.060, 0, zb + .013), (.101, 0, zb - .009)], 9)
     F.schlauch([auf(q.x, q.z, .0012) for q in bb], [(.0066 * s["braue"] * q, .0022 * (.4 + .6 * q)) for q in (.55, .9, 1, .96, .86, .72, .55, .36, .08)], [misch(T.HAAR, T.HAAR2, .04 + .04 * i) for i in range(9)], 8, gewichte={"braue.L": 1}, quer=(0, 0, 1), eck=2.4)
    # ---- Ohrring, Sommersprossen ----
    o = P[(GR["ears"] > .5) & (P[:, 0] > 0)]; o = o[o[:, 2] < o[:, 2].min() + .010]; u = o[np.argmax(o[:, 0])]      # Ohrläppchen außen
    if "ort" in sys.argv: print("Lappen", u)
    if v.get("ohrring", True): F.kugel(tuple(u + np.array((.002, 0, -.001))), .0065, MESSING, 8, 5, GLANZ, K)
    rnd = __import__("random").Random(5)
    for _ in range(v["sprossen"] * 3):
        x = .024 + .058 * rnd.random(); z, g = rnd.gauss(1.534, .0095) - .10 * max(0, x - .055), rnd.uniform(.0011, .0027)
        F.kugel(auf(x, z, -.0002), (g, .0006, g), misch(HAUT2, farbe("#a04a28"), rnd.uniform(.30, .80) * v.get("sprossenkraft", 1)), *((5, 2) if KO.GROB else (6, 3)), gewichte=K)
    F.spiegeln(v0, len(F.p))
    return auf


def nur_kopf(st, frisur="E"):
    F = Form()
    if st == "A": KO.gesicht(F, KO.GESICHTER["E"])
    else: gesicht(F, STUFEN[st], KO.GESICHTER["E"])
    if "kahl" not in sys.argv: KO.FRISUREN[frisur](F)
    F.schlauch([(0, .012, 1.30), (0, .010, 1.345), (0, .008, 1.40)], [.10, .094, .070], T.ROT, 18)
    return F


def pruefen(liste, ziel="echtkopf"):
    na = []
    for b in liste:
        leeren(); nur_kopf(b).netz("Kopf", kante=60, schatten=.10, strahlen=24, ruhig=.008)
        studio(520, 620, 24)
        for n, auge in (("vorn", (0, -3, 1.60)), ("schraeg", (-1.9, -2.3, 1.66)), ("seite", (-3, -.1, 1.62))):
            kamera(auge, (0, .05 if n != "vorn" else 0, 1.60), 185 if n == "vorn" else 160); bild(f"ek_{b}_{n}"); na.append(f"ek_{b}_{n}")
    bogen(na, ziel, 3)


if __name__ == "__main__":
    pruefen([a for a in sys.argv[1:] if a in STUFEN or a == "A"] or ["A", *STUFEN])
