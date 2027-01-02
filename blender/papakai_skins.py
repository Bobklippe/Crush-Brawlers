"""Weitere Einzelteile für Beepbobs Skins: alles aus src/diashow/vorschlaege.ts, was es in den Entwürfen A bis J noch nicht gab.

Jede Funktion baut ein Teil und meldet sich mit @neu("Teil", "Buchstabe") an, papakai.py exportiert sie zusammen mit den Entwürfen.
Helm, Oberteil, Unterteil, Schuhe, Kanone und Flügel zählen ab L weiter (K ist die Mischung im Spiel), Gesicht, Haare, Ruecken und Extra ab I.
Neue Gesichter passen in jeden Helm: Von jedem gibt es eine zweite Fassung `Helmoffen_X`, vorn ausgeschnitten. `zeigt` in
src/diashow/anprobe.ts wählt die richtige. Zöpfe, Fasern, Lamellen und Drohne schwingen im Browser (KAIS_SKINS in src/bild/weich.ts).
"""
import random
import koepfe
import onno_koepfe as OK
import papakai_ausruestung as T
from papakai_ausruestung import *
from tilda import KOPF as SCHAEDEL
from mathutils.bvhtree import BVHTree

NEU = {}
def neu(teil, b): return lambda f: NEU.__setitem__((teil, b), f) or f
KO = {"kopf": 1}

# ---------------------------------------------------------------- Neue Knochen
def kette(name, punkte, eltern):
    for i, (a, b) in enumerate(zip(punkte, punkte[1:])): t = Vector((0, 0, TIEFER if eltern == "kopf" else 0)); GELENKE[f"{name}{i + 1}"] = (tuple(Vector(a) - t), tuple(Vector(b) - t), f"{name}{i}" if i else eltern)
    return [Vector(p) for p in punkte]

ZOPF = kette("kabel", [(0, .145, 2.13), (0, .215, 2.03), (0, .320, 1.90), (0, .365, 1.72), (0, .372, 1.52)], "kopf")
FASER = kette("faser", [(0, .115, 1.99), (0, .215, 1.95), (0, .325, 1.86), (0, .385, 1.70)], "kopf")
SCHURZ = {}
for _n, _w in (("vl", 27), ("sl", 88), ("hl", 150)):
    for _q, _s in ((1, _n), (-1, _n[0] + "r")):
        _a = math.radians(_w * _q); _r = lambda z: (.185 + (1.16 - z) * .22, .150 + (1.16 - z) * .20)
        SCHURZ[_s] = (_a, kette("schurz_" + _s, [(math.sin(_a) * _r(z)[0], -math.cos(_a) * _r(z)[1], z) for z in (1.115, 1.03, .945, .86)], "huefte"))
DROHNE = kette("drohne", [(.30, .10, 1.92), (.42, .08, 2.04), (.47, .06, 2.14)], "brust")
KLAPPEN = [math.radians(45 + 90 * i) for i in range(4)]
for _i, _a in enumerate(KLAPPEN): GELENKE[f"klappe{_i + 1}.R"] = (tuple(kp(.42) + strahl(_a) * .070), tuple(kp(.62) + strahl(_a) * .070), "unterarm.R")


# ---------------------------------------------------------------- Werkzeug
def stuecke(F):
    """Zusammenhängende Bauteile als Listen von Punkten."""
    v = list(range(len(F.p)))
    def w(i):
        while v[i] != i: v[i] = v[v[i]]; i = v[i]
        return i
    for f in F.f:
        for j in f[1:]: v[w(j)] = w(f[0])
    G = {}
    for i in range(len(F.p)): G.setdefault(w(i), []).append(i)
    return list(G.values())


def ohne(F, weg, klein=None):
    """Wirft Bauteile weg: weg(Mitte, Knochen, Farbplatz), `klein` gilt nur für Nieten und Ähnliches."""
    raus = set()
    for s in stuecke(F):
        m = sum((Vector(F.p[i]) for i in s), Vector()) / len(s)
        if weg(m, max(F.w[s[0]], key=F.w[s[0]].get), int(F.c[s[0]][0] * 16)) or (klein and klein(m) and max((Vector(F.p[i]) - m).length for i in s) < .02): raus |= set(s)
    platz = {}
    for i in range(len(F.p)):
        if i not in raus: platz[i] = len(platz)
    F.f = [tuple(platz[i] for i in f) for f in F.f if f[0] not in raus]
    for n in "pcmw": setattr(F, n, [x for i, x in enumerate(getattr(F, n)) if i not in raus])
    return F


class Haut:
    """Findet Stellen auf der bisherigen Oberfläche, für Nieten, Kratzer und Nähte."""
    def __init__(self, F): self.b = BVHTree.FromPolygons([Vector(p) for p in F.p], F.f)
    def __call__(self, o, richt, ab=0.0):
        r = Vector(richt).normalized(); p, n, _, _ = self.b.ray_cast(Vector(o), r, 3)
        if p is None: return None, None
        n = -n if n.dot(r) > 0 else n
        return p + n * ab, n


def niete(F, p, n, b, r=.008, slot=STAHL, hell=1.2):
    if p is not None: F.rohr(p, n, [(-r * .4, r), (r * .25, r), (r * .6, r * .6), (r * .7, .0008)], slot, b, 7, hell)


def ritz(F, H, a, z, richt, b, breit=.0026, slot=STAHL, hell=1.5, n=6, zitter=0.0, hoch=.0014, rnd=random.Random(3)):
    """Kratzer oder Naht von a nach z, die der Oberfläche folgt."""
    a, z = Vector(a), Vector(z); P = []
    for i in range(n):
        p, q = H(a.lerp(z, i / (n - 1)) + Vector([rnd.uniform(-zitter, zitter) for _ in range(3)]), richt, .0008)
        if p is not None and (not P or (p - P[-1]).length < .06): P.append(p)
    if len(P) > 2: F.schlauch(P, [(max(.0006, breit * math.sin(math.pi * (i + .35) / (len(P) - .3))), hoch) for i in range(len(P))], ton(slot, hell), 5, GLANZ, {b: 1}, quer=tuple((P[-1] - P[0]).cross(Vector(richt)).normalized()))


def naht(F, H, a, z, richt, b, n=16, r=.0055):
    """Schweißnaht: eine Raupe aus lauter kleinen Wülsten."""
    a, z = Vector(a), Vector(z)
    for i in range(n):
        p, q = H(a.lerp(z, i / (n - 1)), richt)
        if p is not None: F.kugel(p, (r, r, r) if i % 2 else (r * .8, r * .8, r * .8), ton(GOLD, .75 + .5 * (i % 3) / 2), 7, 4, GLANZ, {b: 1})


def kolben(F, a, z, r, b, teil=.52, slot=HAUPT):
    """Hydraulik: dicker Zylinder, blanke Stange, an beiden Enden ein Auge."""
    a, z = Vector(a), Vector(z); d = z - a; l = d.length; q = d.cross(Y if abs(d.normalized().y) < .9 else X).normalized()
    F.rohr(a, d, [(0, r * .6), (r * .6, r), (l * teil - r * .5, r), (l * teil, r * 1.22), (l * teil + r * .7, r * 1.22), (l * teil + r * .8, r * .6)], slot, b, 12); F.rohr(a, d, [(l * .13, r * 1.02), (l * .14, r * 1.12), (l * .19, r * 1.12), (l * .20, r * 1.02)], GOLD, b, 12)
    F.rohr(a, d, [(l * teil, r * .55), (l, r * .55)], STAHL, b, 10, 1.45)
    for o in (a, z): F.rohr(o - q * r * .9, q, [(0, r * .7), (r * .25, r * 1.05), (r * 1.55, r * 1.05), (r * 1.8, r * .7)], RAHMEN, b, 10)


def reif(F, o, d, prof, slot, b, n=28, hell=1.0):
    """Offener Ring ohne Deckel, damit man hindurchsieht. Das Profil wird geschlossen."""
    o, d = Vector(o), Vector(d).normalized(); q = d.cross(Z if abs(d.z) < .9 else X).normalized(); w = d.cross(q)
    F.ringe([[o + d * t + (q * math.cos(2 * math.pi * j / n) + w * math.sin(2 * math.pi * j / n)) * r for j in range(n)] for t, r in prof + prof[:1]], ton(slot, hell), stoff(slot), {b: 1}, (False, False))


def zahnrad(F, o, achse, r, dick, zahl, slot, b, hell=1.0):
    """Stirnrad mit Speichenloch-Ring und Nabe."""
    o, d = Vector(o), Vector(achse).normalized(); q = d.cross(Z if abs(d.z) < .9 else X).normalized(); w = d.cross(q); n = zahl * 4
    def ring(t, f, zahn=1): return [o + d * t + (q * math.cos(2 * math.pi * j / n) + w * math.sin(2 * math.pi * j / n)) * (r * f if not zahn or j % 4 in (0, 1) else r * f * .82) for j in range(n)]
    R = [ring(0, .96), ring(dick * .12, 1), ring(dick * .88, 1), ring(dick, .96), ring(dick, .70, 0), ring(dick * .72, .66, 0), ring(dick * .72, .36, 0), ring(dick * 1.15, .32, 0), ring(dick * 1.15, .02, 0)]
    F.ringe(R, [ton(slot, hell * x) for x in (1, 1.1, 1.1, 1.3, 1.25, .7, .7, 1.3, 1.3)], GLANZ, {b: 1})


def schlaeuche(F, bahn, r, slot, b, je=4, hell=1.0):
    P = catmull([tuple(p) for p in bahn], je); F.schlauch(P, r, ton(slot, hell), 8, GLANZ, b if isinstance(b, (dict, list)) else {b: 1})
    if not isinstance(b, list):
        for e, f in ((0, 1), (-1, -2)): d = (Vector(P[f]) - Vector(P[e])).normalized(); F.rohr(P[e], d, [(-.004, r * .9), (0, r * 1.45), (r * 1.6, r * 1.45), (r * 1.8, r)], STAHL, next(iter(b)) if isinstance(b, dict) else b, 9)


# ---------------------------------------------------------------- Gesichter
def oval(w, hx=.094, vf=.105, cy=-.028, z=0): a = math.radians(w); return Vector((math.sin(a) * hx, cy - math.cos(a) * vf, z))
MASKE = [(1.938, .058, .078), (1.965, .076, .096), (2.01, .089, .106), (2.07, .095, .109), (2.115, .094, .104), (2.150, .084, .088)]
MASKE = catmull(MASKE, 3)
def masse(z):
    z = min(max(z, MASKE[0][0]), MASKE[-1][0]); i = max(k for k in range(len(MASKE) - 1) if MASKE[k][0] <= z); a, b = MASKE[i], MASKE[i + 1]; t = (z - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t
def auf_maske(w, z, ab=0.0): h, v = masse(z); return oval(w, h + ab, v + ab, z=z)


def maske(F, slot, hell=1.0):
    """Glatte Gesichtsplatte, die in jeden ausgeschnittenen Helm passt."""
    F.huelle([(z, 0, -.028, h, v, .03) for z, h, v in MASKE], slot, "kopf", 2, 32, hell)


def rand(F, slot=ZWEIT):
    """Fassung rund um das Gesicht, verdeckt die Schnittkante im Helm."""
    P = []
    for i in range(41):
        a = 2 * math.pi * i / 40; c, s = math.cos(a), math.sin(a); P.append((math.copysign(abs(c) ** .62, c) * .100, -.056 - .020 * abs(s) ** 3, 2.045 + math.copysign(abs(s) ** .7, s) * .112))
    F.schlauch(P, [(.0125, .017)] * 41, ton(slot, 1.15), 7, GLANZ, KO, quer=None)


def streif(F, w0, w1, z0, z1, slot, ab=.003, n=16, hell=1.0, dick=.010):
    """Gebogener Streifen auf der Maske. z0 und z1 als Zahl oder Funktion des Winkels."""
    f = lambda z, w: z(w) if callable(z) else z; W = [w0 + (w1 - w0) * i / n for i in range(n + 1)]
    F.ringe([[auf_maske(w, f(z0, w), ab - dick), auf_maske(w, f(z0, w), ab), auf_maske(w, f(z1, w), ab), auf_maske(w, f(z1, w), ab - dick)] for w in W], ton(slot, hell), stoff(slot), KO)


ALTER = [farbe(h) for h in ("#1d1816", "#352c28", "#5a5049", "#857b72")]
OK.GESICHTER["BOB"] = dict(schmal=.075, wange=.004, kinn=.016, auge=.0365, ax=.0550, oben=13, unten=13, schraeg=0, iris="#5fb81e", spitze=1.540, n=dict(hoch=.045, breit=.0140, kugel=.0200, bogen=.72, hoecker=.007, fluegel=.42, unten=.018),
                           schatten=1.35, mund=.033, laecheln=.0015, schief=.002, ober=.0036, unter=.0062, lippe="#94584a", braue=((.022, 1.616), (.062, 1.636), (.112, 1.620)), brd=.0080, sprossen=0, nasenrot=.24, busch=.0072, zornig=.015, falten="bob")
# Echte Anatomie (echtkopf.py): Mitte vierzig, wacher Tüftler. Keine Hakennase, kein Alterslid, wenige klare Falten, damit er nicht wie Onno aussieht
OK.ECHT_EIGEN["BOB"] = dict(auf=-.06, hoecker=.0045, haken=.001, wulst=.0055, schlupf=.0025, brauhoch=.0265, auge=1.14, nase=(.98, 1.06), kiefer=.17, weich=12, voll=.90, mund=.90, laecheln=.0095, iris=.58, kinn=1.412, froh=.34)
OK.FURCHEN["bob"] = [(OK.NASOLABIAL[0], .0040, .0044, .62), (OK.TRAENENSACK[0], .0030, .0020, .42), *[(p, b, t * .8, d * .7) for p, b, t, d in OK.KRAEHE[:2]], (OK.STIRN[0][0], .0030, .0026, .50), (OK.ZORN[0], .0026, .0018, .30)]
MASS_K = Vector((.615, .64, .66)); ORT_K = Vector((0, -.012, 2.058))
def am_bob(p): q = Vector(p) - SCHAEDEL; return ORT_K + Vector((q.x * MASS_K.x, q.y * MASS_K.y, q.z * MASS_K.z))


def kopfstueck(F, bau):
    """Baut am großen Schädel aus koepfe.py und setzt alles auf Beepbobs Hals. Bewegliche Lider hat er nicht."""
    G = Form(); alt, OK.GRAU, a = OK.GRAU, ALTER, OK.GESICHTER["A"]; OK.GESICHTER["A"] = OK.GESICHTER["BOB"]
    bau(G); OK.GRAU, OK.GESICHTER["A"] = alt, a; n = len(F.p); fest = {"lid", "braue", "mund"}
    F.p += [am_bob(p) for p in G.p]; F.f += [tuple(i + n for i in f) for f in G.f]
    F.c += [tuple(max(x, .0045) for x in c) for c in G.c]; F.m += G.m      # Blau über .004 heißt: feste Farbe, kein Farbplatz
    F.w += [{"kopf": 1} if any(k.split(".")[0] in fest for k in w) or not w else dict(w) for w in G.w]


@neu("Gesicht", "I")
def mensch(F):
    """Der Mann im Anzug. Der Kopf ist rundum fertig, damit er auch ganz ohne Helm geht."""
    def bau(G):
        OK.gesicht(G, "BOB"); g = koepfe.glatt
        for i, q in enumerate(G.p):      # Ohren anlegen, sonst stechen sie durch den Helm
            if abs(q.x) > .134 and q.y > -.06: G.p[i] = Vector((math.copysign(.134 + (abs(q.x) - .134) * .30, q.x), q.y, q.z))
        for i, q in enumerate(G.p):      # Dreitagebart: Schatten auf Kiefer, Kinn und Oberlippe
            if G.m[i] != MATT: continue
            t = max(g(1.512, 1.470, q.z), g(1.560, 1.500, q.z) * g(.080, .112, abs(q.x)), .8 * math.exp(-((q.z - 1.512) / .010) ** 2 - (q.x / .040) ** 4)); t *= 1 - math.exp(-((q.z - 1.490) / .010) ** 2 - (q.x / .034) ** 4); G.c[i] = misch(G.c[i], farbe("#46382f"), .85 * t)
            if G.m[i] == MATT: G.c[i] = tuple(x * y for x, y in zip(G.c[i], (.74, .66, .62)))
    alt, OK.GESICHT_GROB = OK.GESICHT_GROB, True      # fürs Spiel vereinfacht, Augen und Mund bleiben fein
    kopfstueck(F, bau); OK.GESICHT_GROB = alt


@neu("Klappe", "I")
def hochgeklappt(F):
    """Das Visier steht hochgeklappt über der Stirn, an zwei Scharnieren."""
    rand(F); s = len(F.p)
    F.rohr((.098, -.050, 2.115), X, [(0, .026), (.012, .028), (.020, .024), (.022, .012)], STAHL, "kopf", 14); F.platte([(-.012, 0), (.012, 0), (.010, .075), (-.010, .075)], (.108, -.050, 2.115), dreh(Y, 0), dreh(Z, 28), .007, ZWEIT, "kopf", .003); F.spiegle(s)
    D = Matrix.Rotation(math.radians(-62), 3, "X"); o = Vector((0, -.055, 2.12)); a = len(F.p)
    F.huelle([(z, 0, -.045, h * 1.12, v * .74, .0) for z, h, v in MASKE[8:]], HAUPT, "kopf", 2, 28); F.schlauch([(math.sin(math.radians(w)) * .1075, -.045 - math.cos(math.radians(w)) * .0815, 2.075) for w in range(-60, 61, 10)], (.0075, .003), ton(ENERGIE), 6, LICHT, KO, quer=(0, 0, 1))
    for i in range(a, len(F.p)): F.p[i] = o + D @ (Vector(F.p[i]) - Vector((0, -.045, 2.10))) + Vector((0, -.004, .040))


@neu("Gesicht", "J")
def leuchtstreifen(F):
    rand(F); maske(F, HAUPT); streif(F, -84, 84, 2.052, 2.088, SCHWARZ, .0035, 20); streif(F, -76, 76, 2.061, 2.079, ENERGIE, .0060, 20); streif(F, -84, 84, 2.090, 2.096, STAHL, .0050, 20, 1.3)
    F.platte([(-.006, .060), (.006, .060), (.010, -.050), (-.010, -.050)], auf_maske(0, 2.005, -.002), X, dreh(Z, -12), .008, ZWEIT, "kopf", .003)
    for w in (-48, -40, 40, 48): streif(F, w - 2, w + 2, 1.990, 2.030, SCHWARZ, .0022, 2)


@neu("Gesicht", "K")
def kameraaugen(F):
    """Zwei gleich große Linsen mit Blende, dazwischen ein kleiner Messfühler."""
    rand(F); maske(F, HAUPT2); F.platte([(-.086, .040), (.086, .040), (.080, -.036), (.018, -.030), (0, -.042), (-.018, -.030), (-.080, -.036)], (0, -.118, 2.070), X, Z, .020, ZWEIT, "kopf", .007, hinten=.02)
    s = len(F.p); o = Vector((.043, -.134, 2.072)); v = Vector((.10, -1, 0))
    F.rohr(o, v, [(0, .040), (.014, .040), (.018, .036), (.034, .036), (.038, .032), (.028, .029)], STAHL, "kopf", 24); reif(F, o, v, [(.016, .0350), (.017, .0385), (.023, .0385), (.024, .0350)], GOLD, "kopf", 24)
    F.rohr(o, v, [(.010, .001), (.012, .030), (.024, .028), (.025, .0235)], SCHWARZ, "kopf", 20); F.rohr(o, v, [(.018, .001), (.020, .022), (.027, .018), (.031, .010), (.032, .001)], ENERGIE, "kopf", 20); F.rohr(o, v, [(.030, .001), (.0325, .0075), (.0345, .001)], KERN, "kopf", 12)
    q = v.normalized().cross(Z).normalized()
    for i in range(6):      # Blendenlamellen
        a = i * math.pi / 3; e = q * math.cos(a) + Z * math.sin(a); t = q * -math.sin(a) + Z * math.cos(a); F.platte([(-.009, .002), (.011, .002), (.004, .010)], o + v.normalized() * .029 + e * .018, t, e, .003, SCHWARZ, "kopf", .0005)
    F.rohr((.070, -.106, 2.116), VOR, [(0, .012), (.022, .012), (.022, .007)], STAHL, "kopf", 10); F.rohr((.070, -.106, 2.116), VOR, [(.015, .001), (.016, .008), (.021, .001)], SCHEIN, "kopf", 8); F.spiegle(s)
    F.rohr((0, -.132, 2.046), VOR, [(0, .010), (.012, .009), (.014, .001)], ENERGIE, "kopf", 10)
    for i in range(4): streif(F, -26 + 1.5 * i, 26 - 1.5 * i, 2.012 - .013 * i, 2.017 - .013 * i, SCHWARZ, .0020)


@neu("Gesicht", "L")
def kampfspuren(F):
    """Strenge Platte mit Schrammen, ein Auge flackert nur noch."""
    rand(F, HAUPT2); maske(F, HAUPT)
    F.platte([(-.080, .012), (0, -.008), (.080, .012), (.074, .030), (0, .022), (-.074, .030)], (0, -.128, 2.098), X, dreh(Z, 14), .016, ZWEIT, "kopf", .005, hinten=.02, bauch=1.2); F.platte([(-.011, .055), (.011, .055), (.017, -.030), (0, -.044), (-.017, -.030)], (0, -.132, 2.050), X, dreh(Z, -7), .016, ZWEIT, "kopf", .006, hinten=.01)
    for q in (1, -1):
        auge(F, [(q * x, z) for x, z in ((0, -.004), (.048, .010), (.050, .022), (.002, .008))][::q], (q * .020, -.133, 2.062), q * 22, ENERGIE if q > 0 else SCHEIN, dick=.008)
        F.platte([(q * x, z) for x, z in ((-.018, .030), (.026, .036), (.020, -.030), (-.008, -.050))][::q], auf_maske(q * 44, 2.005, -.004), dreh(X, q * 44, "Z"), Z, .012, HAUPT2, "kopf", .004)
    for i in range(5): F.platte([(-.0035, .018), (.0035, .018), (.0035, -.018), (-.0035, -.018)], auf_maske(-18 + 9 * i, 1.975, -.001), dreh(X, -18 + 9 * i, "Z"), dreh(Z, -10), .004, SCHWARZ, "kopf", .001)
    H = Haut(F)
    for a, z, br in (((-.075, 2.125), (-.022, 2.015), .0050), ((-.066, 2.128), (-.014, 2.030), .0030), ((-.050, 2.128), (-.030, 2.085), .0024), ((.020, 2.034), (.060, 1.985), .0034), ((.032, 2.036), (.066, 1.996), .0022), ((.058, 2.122), (.076, 2.080), .0026), ((-.030, 1.994), (.004, 1.950), .0026)): ritz(F, H, (a[0], -.4, a[1]), (z[0], -.4, z[1]), Y, "kopf", br, STAHL, 1.8, 9)
    naht(F, H, (.030, -.4, 2.012), (.074, -.4, 2.030), Y, "kopf", 10, .0032)


@neu("Gesicht", "M")
def anzeigen(F):
    """Schwarzes Glas, dahinter Zielkreis, Balken und Schriftzeilen."""
    rand(F, STAHL); maske(F, SCHWARZ, 1.4); g = .0016
    def zug(p, breit=.0016, slot=ENERGIE): F.schlauch([auf_maske(w, z, g) for w, z in p], [(breit, .0009)] * len(p), ton(slot), 5, stoff(slot), KO)
    kreis = lambda w0, z0, r, a, b, n=22: [(w0 + math.cos(math.radians(a + (b - a) * i / n)) * r / .00175, z0 + math.sin(math.radians(a + (b - a) * i / n)) * r) for i in range(n + 1)]
    zug(kreis(-25, 2.072, .026, 20, 160)); zug(kreis(-25, 2.072, .026, 200, 340)); zug(kreis(-25, 2.072, .018, 0, 360, 30), .0011, SCHEIN); zug(kreis(-25, 2.072, .005, 0, 360, 12), .0022, KERN)
    for a in (0, 90, 180, 270): zug([(-25 + math.cos(math.radians(a)) * r / .00175, 2.072 + math.sin(math.radians(a)) * r) for r in (.021, .026, .032)], .0014)
    for i, l in enumerate((22, 34, 14, 28)): zug([(10 + l * k / 6, 2.106 - .011 * i) for k in range(7)], .0019, ENERGIE if i != 2 else SCHEIN)
    for i, h in enumerate((.010, .020, .014, .030, .024, .036, .018, .028)): streif(F, 10 + 6 * i, 13.6 + 6 * i, 2.012, 2.012 + h, ENERGIE if i % 3 else SCHEIN, .0024, 2, dick=.004)
    zug([(w, 2.004) for w in range(8, 60, 6)], .0011, SCHEIN); zug([(w, 1.980 + .007 * math.sin(w * .9) * math.exp(-(w / 26) ** 2)) for w in range(-54, 55, 2)], .0014)
    zug([(-60, 2.034), (-52, 2.024), (-14, 2.024)], .0012, SCHEIN)
    for w in (-60, -52, -44): streif(F, w, w + 4, 2.008, 2.015, ENERGIE, .0024, 2, dick=.004)


# ---------------------------------------------------------------- Haare
@neu("Haare", "I")
def bart(F):
    """Kurz gestutzter Vollbart mit Schnauzer, grau meliert."""
    def bau(G):
        H = OK.Baart(G, 31, lambda p: koepfe.K)
        def kurve(az):
            a = OK.linie(abs(az), (0, 0), (40, .4), (84, 1)); w = OK.ansatz(az); u = OK.linie(abs(az), (0, 1.408), (30, 1.418), (60, 1.462), (84, 1.520)); z = max(u + .028, 1.424); h = OK.haut_bei(az, max(z, 1.462), .013 - .006 * a); h.z = z      # unter dem Kinn endet der Schädel, dort gilt seine Breite
            return w, w.lerp(h, .5) + OK.aussen(az) * .010 * (1 - .5 * a), h, Vector((h.x * .97, h.y * .95, u))
        H.flaeche(-84, 84, 74, 9, kurve, .012, .0026, (.30, .85), .010); H.darueber(-82, 82, 74, kurve, .0062, .0042, .003, (.75, 1.05), .003, .001, (.35, 1.0))
        n = len(G.p); OK.schnauzer(H, ([(.040, -.184, 1.512), (.056, -.160, 1.476)], [(.032, -.180, 1.488), (.046, -.164, 1.466)]), .0070, 11, .0060)
        for i in range(n, len(G.p)): G.p[i] = Vector(G.p[i]) + Vector((0, .012, 0))      # Schnauzer liegt an der Lippe an
        # Auf seinen Kiefer legen. Unterhalb vom Kinn gilt weiter die Breite des Kinns, sonst verschwinden die Spitzen darunter und der Bart reißt auf
        baum = OK.gesicht(Form(), "BOB").baum; M = OK.MITTE
        for i, p in enumerate(G.p):
            p = Vector(p); a = Vector((p.x, p.y - M.y, 0)); l = a.length; o = Vector((0, M.y, max(p.z, 1.436)))
            if p.z > 1.58 or l < .03 or a.y > 0: continue
            a /= l; t = baum.ray_cast(o + a, -a)
            if not t[0]: continue
            s = (t[0] - o).length; soll = s + .0045 + .010 * max(0, min(1, (l - s + .035) / .047))
            G.p[i] = p + (a * max(0, soll - l) - Z * .012 * koepfe.glatt(1.45, 1.415, p.z)) * koepfe.glatt(1.58, 1.545, p.z)
    alt = list(ALTER); ALTER[:] = [farbe(h) for h in ("#35312f", "#5d5854", "#85807b", "#aaa59f")]; kopfstueck(F, bau); ALTER[:] = alt


@neu("Haare", "J")
def kabelzopf(F):
    """Drei dicke Kabelstränge, zum Zopf geflochten, am Ende ein leuchtender Stecker."""
    B = catmull([tuple(p) for p in ZOPF], 10); n = len(B) - 1
    def gew(i):
        t = i / n * 4; k = min(int(t), 3); u = t - k
        return {f"kabel{k + 1}": 1} if u < .5 or k == 3 else {f"kabel{k + 1}": 1.5 - u, f"kabel{k + 2}": u - .5}
    F.rohr((0, .100, 2.145), Vector((0, .1, -.06)), [(0, .050), (.03, .052), (.045, .040), (.062, .038)], ZWEIT, "kopf", 16); F.rohr((0, .100, 2.145), Vector((0, .1, -.06)), [(.030, .0525), (.031, .056), (.037, .056), (.038, .0525)], ENERGIE, "kopf", 16)
    for s in range(3):
        for k in range(3):      # je Strang drei Kabel
            P = []
            for i in range(n + 1):
                t = i / n; w = 2 * math.pi * (t * 3.2 + s / 3); a = Vector(B[min(i + 1, n)]) - Vector(B[max(i - 1, 0)]); hoch = X.cross(a.normalized()); r = .036 * (1 - .45 * t); v = 2 * math.pi * k / 3 + i * .5
                P.append(Vector(B[i]) + X * (math.sin(w) * r + math.cos(v) * .0095) + hoch * (math.sin(2 * w) * r * .55 + math.sin(v) * .0095))
            F.schlauch(P, .0088, ton([RAHMEN, STAHL, SCHMUCK][k] if s != 1 else [ZWEIT, GOLD, RAHMEN][k], 1.1), 7, GLANZ, [gew(i) for i in range(n + 1)])
    e, d = Vector(B[-1]), (Vector(B[-1]) - Vector(B[-4])).normalized()
    for i, sl in ((int(n * .5), STAHL), (n - 2, STAHL)): p = Vector(B[i]); q = (Vector(B[i + 1]) - Vector(B[i - 1])).normalized(); F.schlauch([p - q * .016, p - q * .014, p + q * .014, p + q * .016], [.030, .034, .034, .030] if i > n * .6 else [.040, .044, .044, .040], ton(sl, 1.1), 14, GLANZ, gew(i))
    F.rohr(e, d, [(0, .030), (.02, .032), (.06, .026), (.065, .018)], ZWEIT, "kabel4", 12); F.rohr(e, d, [(.055, .001), (.060, .017), (.085, .013), (.10, .001)], ENERGIE, "kabel4", 10)


@neu("Haare", "K")
def kuehlrippen(F):
    """Kamm aus Kühlrippen von der Stirn bis in den Nacken, zwischen den Füßen glimmt die Wärme."""
    M = Vector((0, .015, 2.075)); ort = lambda w, r: M + Vector((0, -math.cos(math.radians(w)) * r * 1.02, math.sin(math.radians(w)) * r))
    F.schlauch([ort(w, .142) for w in range(38, 181, 11)], [(.030, .016)] * 13, ton(ZWEIT), 8, GLANZ, KO, quer=(1, 0, 0), eck=4); F.schlauch([ort(w, .158) for w in range(42, 178, 9)], [(.010, .006)] * 16, ton(ENERGIE), 6, LICHT, KO, quer=(1, 0, 0))
    for i in range(12):
        w = 44 + 11.6 * i; d = (ort(w, 1) - ort(w, 0)).normalized(); t = i / 11; h = .050 + .085 * math.sin(math.pi * (t * .80 + .16)) ** 1.2; b = .036 - .008 * t
        F.platte([(-b, 0), (b, 0), (b * .86, h * .62), (b * .34, h), (-b * .34, h), (-b * .86, h * .62)], ort(w, .150) - d.cross(X) * .003, X, d, .0065, HAUPT if i % 2 else STAHL, "kopf", .0025)


def strubbel(G):
    """Kurze zerzauste Haare: eine Haarkappe, darüber viele Strähnen aus Wirbeln."""
    r = random.Random(12); v = OK.GESICHTER["BOB"]
    # Haaransatz: Höhe der Kappe je Richtung (1 oben, -1 unten)
    def grenze(az): return OK.linie(abs(az), (0, .66), (32, .60), (52, .34), (72, .02), (86, -.02), (100, -.30), (140, -.52), (180, -.58))
    def ort(az, h, ab): a = math.radians(az); el = math.asin(max(-1, min(1, h))); d = Vector((math.sin(a) * math.cos(el), -math.cos(a) * math.cos(el), math.sin(el))); return SCHAEDEL + schaedel(d, v) + d * ab, d
    schaedel = koepfe.schaedel; R, C = [], []
    for i in range(12):
        t = i / 11; ring = []
        for j in range(44): az = -180 + 360 * j / 44; h = .995 + (grenze(az) - .995) * t; ring.append(ort(az, h, .013 * (1 - t ** 5) - .004 * t ** 5)[0]); C.append(OK.ton(.16 + .10 * (j % 2) + .24 * max(0, 1 - abs(abs(az) - 84) / 40) * t))
        R.append(ring)
    G.ringe(R, C, MATT, koepfe.K); H = OK.Baart(G, 5, koepfe.K)
    for i in range(330):
        az = r.uniform(-180, 180); h = grenze(az) + (.99 - grenze(az)) * r.random() ** .8; p, d = ort(az, h, .004); vorn = max(0, math.cos(math.radians(az)))
        # Vom Wirbel am Hinterkopf nach vorn und zur Seite gekämmt, mit Eigensinn
        zug = (Vector((math.sin(math.radians(az)) * .8, -.9, -.12)) if d.y < .35 or d.z > .55 else Vector((math.sin(math.radians(az)) * .3, .1, -1))) + Vector([r.uniform(-.75, .75) for _ in range(3)]); zug = (zug - d * zug.dot(d)).normalized(); l = r.uniform(.045, .078) * (.62 if h < .15 else 1)
        steh = r.uniform(.25, .75) * (1 if h > .3 else .35) + .35 * vorn * (h > .5)
        H.straehne([p, p + zug * l * .35 + d * l * steh * .55, p + zug * l * .75 + d * l * steh * .80, p + zug * l * 1.05 + d * l * steh * .72 - Z * .004], r.uniform(.0075, .0115), .0058, 6, (.10, .58), None, 0, streu=r.uniform(-.10, .12) + .30 * max(0, 1 - abs(abs(az) - 84) / 34) * (h < .35), spitz=.7)


@neu("Haare", "L")
def ohne_helm(F):
    """Helm im Nacken zusammengefaltet, darüber der freie Kopf."""
    kopfstueck(F, strubbel)
    for i in range(4):
        z, r = 1.885 + .030 * i, .112 + .014 * i; W = [math.radians(x) for x in range(72, 289, 18)]
        ring = lambda a, h: [Vector((math.sin(w) * (r + a), -math.cos(w) * (r + a) + .018, z + h + .012 * -math.cos(w))) for w in W]
        F.ringe([ring(-.006, .0) + ring(.008, -.004)[::-1], ring(-.002, .034) + ring(.012, .030)[::-1]], ton([HAUPT, ZWEIT][i % 2]), GLANZ, {"hals": 1})
    s = len(F.p); F.rohr((.098, -.008, 1.905), X, [(0, .030), (.022, .032), (.030, .026), (.032, .012)], STAHL, "hals", 14); F.rohr((.098, -.008, 1.905), X, [(.026, .001), (.031, .013), (.036, .001)], ENERGIE, "hals", 10); F.spiegle(s)


@neu("Haare", "M")
def glasfasern(F):
    """Ein Bündel dünner Fasern aus einer Buchse im Nacken, nur die Spitzen leuchten hell."""
    r = random.Random(8); B = catmull([tuple(p) for p in FASER], 5); n = len(B) - 1
    F.rohr((0, .075, 2.005), (0, .1, -.03), [(0, .040), (.035, .042), (.05, .034), (.062, .034), (.062, .026)], STAHL, "kopf", 14)
    for i in range(34):
        a = r.uniform(0, 2 * math.pi); q = math.sqrt(r.random()); l = r.uniform(.72, 1.0); weit = r.uniform(.045, .105); P, G = [], []
        m = max(6, int(n * l))
        for j in range(m + 1):
            t = j / n; e = .024 + weit * t ** 1.3; P.append(Vector(B[min(j, n)]) + X * math.cos(a) * q * e * 1.25 + Vector((0, .5, .85)).normalized() * math.sin(a) * q * e); k = min(int(t * 3), 2); u = t * 3 - k; G.append({f"faser{k + 1}": 1} if u < .5 or k == 2 else {f"faser{k + 1}": 1.5 - u, f"faser{k + 2}": u - .5})
        F.schlauch(P[:-1], .0032, ton(SCHEIN, 1.5) if i % 3 else ton(ENERGIE, .8), 5, LICHT, G[:-1]); F.kugel(P[-2], .0068, ton(KERN if i % 3 == 0 else ENERGIE), 6, 4, LICHT, G[-2])


# ---------------------------------------------------------------- Helme
@neu("Helm", "L")
def helm_kinnschutz(F):
    F.huelle([(1.925, 0, .010, .080, .075, .10), (1.98, 0, .005, .120, .110, .125), (2.08, 0, .005, .132, .125, .145), (2.17, 0, .012, .122, .115, .140), (2.23, 0, .022, .080, .080, .100)], HAUPT, "kopf", 4, 20)
    F.platte([(-.100, .010), (-.030, -.012), (.030, -.012), (.100, .010), (.082, .050), (-.082, .050)], (0, -.108, 2.110), X, dreh(Z, 16), .030, ZWEIT, "kopf", .010, hinten=.02)
    F.platte([(-.088, .026), (.088, .026), (.080, -.026), (-.080, -.026)], (0, -.112, 2.065), X, Z, .014, SCHWARZ, "kopf", .004)
    s = len(F.p); auge(F, [(0, -.006), (.054, .004), (.056, .016), (0, .006)], (.014, -.130, 2.066), 16, dick=.008)
    # Kinnschutz: zwei schwere Backen, die vorn zusammenstoßen
    F.platte([(-.070, .038), (.060, .052), (.076, .012), (.040, -.052), (-.030, -.062), (-.070, -.030)], (.056, -.122, 1.985), dreh(X, 38, "Z"), dreh(Z, -8), .034, HAUPT2, "kopf", .012, hinten=.03); F.platte([(-.030, .040), (.030, .044), (.034, -.040), (-.020, -.050)], (.116, -.040, 2.015), dreh(X, 74, "Z"), Z, .026, ZWEIT, "kopf", .008, hinten=.01)
    F.rohr((.128, .012, 2.075), X, [(0, .034), (.014, .036), (.022, .028), (.024, .012)], STAHL, "kopf", 8); F.rohr((.112, .010, 2.180), (.4, 0, 1), [(-.01, .014), (.012, .014), (.018, .008)], GOLD, "kopf", 8); F.spiegle(s)
    F.platte([(-.020, .044), (.020, .044), (.026, -.030), (0, -.050), (-.026, -.030)], (0, -.158, 1.985), X, dreh(Z, -8), .018, ZWEIT, "kopf", .006, hinten=.02)
    for i in range(3): F.platte([(-.013, .0035), (.013, .0035), (.013, -.0035), (-.013, -.0035)], (0, -.177, 2.004 - .013 * i), X, dreh(Z, -8), .004, SCHWARZ, "kopf", .001)
    F.huelle([(2.205, 0, .015, .026, .110, .110), (2.245, 0, .02, .018, .080, .090)], ZWEIT2, "kopf", 4); F.huelle([(1.92, 0, .085, .10, .03, .070), (1.95, 0, .085, .115, .03, .085), (1.975, 0, .075, .11, .03, .075)], ZWEIT, "kopf", 3)


@neu("Helm", "M")
def helm_stirnkamm(F):
    F.huelle([(1.93, 0, .0, .066, .070, .08), (1.985, 0, -.004, .096, .108, .108), (2.07, 0, 0, .112, .120, .135), (2.15, 0, .012, .102, .106, .135), (2.215, 0, .030, .058, .066, .095)], HAUPT, "kopf", 3, 18)
    # Kamm: eine gezackte Klinge aus Stahl, vorn hoch wie ein Bug
    um = [(-.150, -.012), (-.176, .070), (-.150, .150), (-.112, .105), (-.085, .165), (-.045, .110), (-.012, .158), (.026, .098), (.062, .132), (.092, .070), (.128, .086), (.150, .010), (.158, -.060), (.120, -.040), (.060, .000), (-.060, .012)]
    F.platte(um, (.0085, .0, 2.210), Y, Z, .0, STAHL, "kopf", .004, 1.15, hinten=.017); F.platte([(x * .80, z * .62 - .004) for x, z in um], (.013, .0, 2.210), Y, Z, .0, HAUPT2, "kopf", .003, hinten=.026)
    F.leiste([(0, -.128, 2.150), (0, -.060, 2.226), (0, .040, 2.232), (0, .130, 2.180)], .019, ZWEIT, "kopf", .010)
    F.platte([(-.072, .026), (.072, .026), (.066, .002), (.014, -.004), (.011, -.070), (-.011, -.070), (-.014, -.004), (-.066, .002)], (0, -.113, 2.062), X, dreh(Z, 1), .012, SCHWARZ, "kopf", .003)
    s = len(F.p); auge(F, [(0, 0), (.050, .004), (.052, .015), (0, .009)], (.010, -.127, 2.066), 15, dick=.007); F.platte([(-.036, .036), (.026, .042), (.036, -.010), (.004, -.066), (-.030, -.046)], (.052, -.106, 2.005), dreh(X, 34, "Z"), dreh(Z, -6), .022, ZWEIT, "kopf", .008, hinten=.02)
    F.platte([(-.030, .030), (.060, .060), (.100, .120), (.050, .020), (.040, -.030), (-.024, -.034)], (.108, .012, 2.085), Y, Z, .014, STAHL, "kopf", .005); F.spiegle(s)


@neu("Helm", "N")
def helm_flieger(F):
    F.huelle([(1.935, 0, .010, .074, .070, .085), (1.985, 0, .004, .108, .100, .120), (2.065, 0, .004, .124, .122, .142), (2.135, 0, .012, .118, .118, .142), (2.195, 0, .022, .088, .090, .112), (2.228, 0, .030, .042, .045, .060)], HAUPT, "kopf", 2.2, 24)
    F.leiste([(0, -.112, 2.165), (0, -.050, 2.222), (0, .040, 2.236), (0, .140, 2.160), (0, .150, 2.06)], .020, ZWEIT, "kopf", .006)
    # Getönte Brille mit leuchtendem Rand
    F.platte([(-.092, .024), (-.070, .040), (.070, .040), (.092, .024), (.084, -.020), (.030, -.034), (0, -.018), (-.030, -.034), (-.084, -.020)], (0, -.116, 2.078), X, dreh(Z, 6), .022, STAHL, "kopf", .008, hinten=.03, bauch=2.0)
    s = len(F.p); F.platte([(-.030, .024), (.030, .021), (.036, .004), (.026, -.022), (-.010, -.026), (-.030, -.008)], (.041, -.136, 2.080), dreh(X, 13, "Z"), dreh(Z, 6), .006, SCHWARZ, "kopf", .002); F.leiste([(.016, -.146, 2.062), (.030, -.144, 2.055), (.062, -.136, 2.061), (.074, -.130, 2.078)], .0035, ENERGIE, "kopf", .003)
    F.rohr((.118, .010, 2.045), X, [(0, .046), (.020, .048), (.030, .038), (.034, .020)], ZWEIT, "kopf", 18); F.leiste([(.120, -.020, 2.03), (.100, -.088, 2.005), (.060, -.128, 1.995)], .010, RAHMEN, "kopf", .006); F.rohr((.036, -.146, 1.976), (.75, -.5, -.35), [(0, .018), (.016, .020), (.024, .015), (.024, .010)], STAHL, "kopf", 12); F.spiegle(s)
    # Atemmaske mit Rippenschlauch zur Brust
    F.huelle([(1.940, 0, -.112, .026, .038, .03), (1.965, 0, -.114, .044, .056, .03), (2.005, 0, -.112, .048, .054, .03), (2.040, 0, -.110, .026, .036, .03)], RAHMEN, "kopf", 2.4, 16, 1.4); F.rohr((0, -.160, 1.990), VOR, [(0, .022), (.012, .024), (.018, .018), (.012, .010)], STAHL, "kopf", 14); F.rohr((0, -.160, 1.990), VOR, [(.010, .001), (.0135, .011), (.016, .001)], ENERGIE, "kopf", 10)
    P = catmull([(0, -.150, 1.955), (.014, -.196, 1.915), (.052, -.235, 1.870), (.100, -.235, 1.800)], 9); n = len(P); F.schlauch(P, [.0165 if i % 2 else .0125 for i in range(n)], ton(RAHMEN, 1.5), 10, GLANZ, [{"kopf": 1 - i / (n - 1), "brust": i / (n - 1)} for i in range(n)])


@neu("Helm", "O")
def helm_ritter(F):
    """Topfhelm mit flachem Deckel, die Kanten bleiben scharf."""
    F.huelle([(1.915, 0, -.008, .084, .104, .080), (1.96, 0, -.008, .100, .124, .104), (2.075, 0, 0, .110, .128, .130), (2.185, 0, .006, .098, .106, .116), (2.215, 0, .010, .080, .086, .098)], HAUPT, "kopf", 7, 16)
    F.platte([(0, .125), (.070, .100), (.074, -.050), (0, -.150), (-.074, -.050), (-.070, .100)], (0, -.120, 2.075), X, dreh(Z, 0), .022, HAUPT2, "kopf", .007, hinten=.03)
    F.platte([(-.104, .017), (.104, .017), (.104, -.017), (-.104, -.017)], (0, -.139, 2.084), X, Z, .018, GOLD, "kopf", .004, .8, bauch=1.6, hinten=.02); F.platte([(-.090, .0072), (.090, .0072), (.090, -.0072), (-.090, -.0072)], (0, -.156, 2.084), X, Z, .004, SCHWARZ, "kopf", .001, bauch=1.6); F.platte([(-.078, .0034), (.078, .0034), (.078, -.0034), (-.078, -.0034)], (0, -.159, 2.084), X, Z, .004, ENERGIE, "kopf", .001, bauch=1.6)
    F.platte([(-.011, .118), (.011, .118), (.011, .020), (-.011, .020)], (0, -.138, 2.082), X, Z, .010, GOLD, "kopf", .003, .8); F.platte([(-.011, -.020), (.011, -.020), (.011, -.134), (-.011, -.134)], (0, -.138, 2.082), X, Z, .010, GOLD, "kopf", .003, .8)
    s = len(F.p)
    for i in range(3):
        for j in range(3): F.rohr((.027 + .015 * i, -.139, 2.035 - .019 * j), VOR, [(0, .0045), (.006, .0045), (.0062, .001)], SCHWARZ, "kopf", 7)
    for x, z in ((.058, 2.158), (.030, 2.172), (.086, 2.062), (.086, 2.106)): F.rohr((x, -.136, z), VOR, [(0, .006), (.010, .006), (.013, .001)], STAHL, "kopf", 7, 1.2)
    F.spiegle(s); F.huelle([(2.172, 0, .005, .104, .114, .124), (2.188, 0, .006, .101, .110, .120)], STAHL, "kopf", 7, 16); F.huelle([(1.922, 0, -.008, .092, .114, .090), (1.940, 0, -.008, .098, .122, .098)], STAHL, "kopf", 7, 16)
    # Kurzer Wappenkamm: drei kantige Zinnen
    for i in range(3): F.kasten((0, -.055 + .060 * i, 2.232 + .008 * (i == 1)), (.024, .042, .046), ton(ZWEIT), .006, GLANZ, KO)


# ---------------------------------------------------------------- Oberteile
OBEN = lambda b: b.split(".")[0] in ("bauch", "brust", "hals", "schulter", "oberarm", "unterarm", "hand")


@neu("Oberteil", "L")
def reaktor(F):
    anzug(F, breit=1.05, kern="keiner", schulter="kante", brustform="keil"); o = Vector((0, -.236, 1.625))
    ohne(F, lambda m, b, s: b == "brust" and m.y < -.24 and s in (SCHWARZ, GOLD))
    reif(F, o, VOR, [(-.05, .112), (0, .118), (.030, .122), (.044, .112), (.050, .098), (.030, .090), (.0, .088)], STAHL, "brust", 28); reif(F, o, VOR, [(.026, .119), (.026, .129), (.036, .127), (.040, .116)], GOLD, "brust")
    F.rohr(o, VOR, [(.002, .001), (.004, .089), (.010, .080)], ENERGIE, "brust", 24); reif(F, o, VOR, [(.006, .066), (.018, .066), (.020, .056), (.008, .054)], SCHWARZ, "brust"); F.kugel(o + VOR * .012, (.044, .038, .044), ton(ENERGIE), 18, 11, LICHT, {"brust": 1}); F.kugel(o + VOR * .026, (.026, .030, .026), ton(KERN), 14, 9, LICHT, {"brust": 1})
    for i in range(6):      # Käfig davor, dazwischen Spulen
        a = math.radians(30 + 60 * i); e = X * math.cos(a) + Z * math.sin(a); F.schlauch([o + e * .094 + VOR * .040, o + e * .070 + VOR * .056, o + e * .040 + VOR * .062, o + e * .022 + VOR * .060], [(.0055, .005)] * 4, ton(STAHL, 1.1), 6, GLANZ, {"brust": 1}); niete(F, o + e * .107 + VOR * .045, VOR, "brust", .010, GOLD)
    F.rohr(o, VOR, [(.052, .024), (.064, .026), (.068, .020), (.064, .014), (.052, .014)], STAHL, "brust", 14, 1.2)
    s = len(F.p)
    for dz, x in ((-.06, .17), (-.085, .13)): schlaeuche(F, [o + Vector((.085, -.025, dz)), (x + .02, -.225, 1.49 + dz * .3), (x + .035, -.15, 1.40), (x - .01, -.075, 1.33)], .011, RAHMEN, {"brust": .5, "bauch": .5}, hell=1.5)
    schlaeuche(F, [o + Vector((.080, -.020, .075)), (.150, -.225, 1.755), (.185, -.130, 1.855), (.170, .02, 1.880), (.130, .14, 1.840)], .012, GOLD, "brust"); F.spiegle(s)


@neu("Oberteil", "M")
def nietenschultern(F):
    """Breite gewölbte Schulterplatten in zwei Lagen, rundum genietet."""
    anzug(F, breit=1.06, kern="raute", schulter="keine", brustform="schale"); s = len(F.p)
    A = [(1.690, .470, 0, .110, .185, .185), (1.735, .474, 0, .130, .215, .215), (1.810, .468, 0, .128, .210, .210), (1.875, .448, 0, .104, .170, .170), (1.915, .420, 0, .060, .100, .100)]
    F.huelle(A, HAUPT, "schulter.L", 3.4, 24); F.huelle([(1.600, .480, 0, .092, .150, .150), (1.640, .486, 0, .110, .176, .176), (1.705, .480, 0, .106, .174, .174)], ZWEIT, "schulter.L", 3.4, 24)
    F.huelle([(1.708, .473, 0, .125, .208, .208), (1.714, .473, 0, .134, .220, .220), (1.734, .474, 0, .136, .222, .222), (1.740, .474, 0, .130, .214, .214)], STAHL, "schulter.L", 3.4, 24); F.huelle([(1.610, .482, 0, .102, .164, .164), (1.614, .483, 0, .109, .172, .172), (1.628, .485, 0, .112, .176, .176), (1.632, .485, 0, .106, .170, .170)], STAHL, "schulter.L", 3.4, 24)
    H = Haut(F)
    for z, x, n, r in ((1.765, .474, 15, .0105), (1.668, .484, 13, .009)):
        for i in range(n): a = math.radians(-118 + 236 * i / (n - 1)); d = Vector((math.cos(a), math.sin(a), 0)); p, q = H(Vector((x, 0, z)) + d * .5, -d); niete(F, p, q, "schulter.L", r, GOLD if z > 1.7 else STAHL)
    for y in (-.10, -.035, .035, .10): p, q = H((.45, y, 2.2), -Z); niete(F, p, q, "schulter.L", .009, STAHL)
    F.schlauch([H((.36 + .035 * i, 0, 2.2), -Z, .004)[0] for i in range(6)], [(.020, .005)] * 6, ton(ZWEIT), 6, GLANZ, {"schulter.L": 1}, quer=(0, 1, 0), eck=4)
    for z in (1.76, 1.73, 1.70): p, q = H((.20, -1, z), Y); niete(F, p, q, "brust", .008, GOLD)
    for i in range(s, len(F.p)):
        if "schulter.L" in F.w[i]: F.p[i] = Vector(F.p[i]) - X * .032
    F.spiegle(s)


@neu("Oberteil", "N")
def rahmen_offen(F):
    """Kein Brustpanzer: Rippen, Wirbelsäule, Kolben und Schläuche liegen frei, innen leuchtet der Kern."""
    anzug(F, breit=.96, kern="keiner", schulter="keine", brustform="keine")
    ohne(F, lambda m, b, s: (b == "brust" and s == HAUPT2 and 1.5 < m.z < 1.75 and abs(m.x) < .05) or (b.startswith("oberarm") and s == HAUPT) or (b == "bauch" and s == HAUPT2))
    B = {"brust": 1}
    F.rohr((0, .02, 1.43), Z, [(0, .070), (.04, .085), (.12, .070), (.28, .070), (.36, .090), (.41, .070)], RAHMEN, "brust", 14); F.rohr((0, .02, 1.55), Z, [(0, .071), (.012, .080), (.11, .080), (.122, .071)], ENERGIE, "brust", 18)
    for i in range(5): F.rohr((0, .02, 1.553 + .025 * i), Z, [(0, .080), (.002, .087), (.009, .087), (.011, .080)], STAHL, "brust", 18)
    for i, (z, w, v, h) in enumerate(((1.475, .165, .125, .125), (1.555, .215, .160, .145), (1.640, .255, .180, .155), (1.725, .275, .172, .155))):       # Rippen, vorn offen, zur Mitte hochgezogen
        for q in (1, -1): F.schlauch(catmull([(q * .030, .135 + .02, z + .030), (q * w * .75, h * .8, z + .022), (q * w, .015, z + .004), (q * w * .80, -v * .72, z - .006), (q * .070, -v, z + .012)], 5), [(.0155, .010)] * 21, ton(HAUPT if i % 2 else HAUPT2, 1.1), 8, GLANZ, B, quer=(0, 0, 1), eck=4)
    F.platte([(-.040, .140), (.040, .140), (.052, .050), (.030, -.150), (-.030, -.150), (-.052, .050)], (0, -.168, 1.625), X, dreh(Z, 1), .026, ZWEIT, "brust", .009); F.platte(raute(.026, .060), (0, -.196, 1.655), X, Z, .012, GOLD, "brust", .004); F.platte(raute(.015, .040), (0, -.207, 1.655), X, Z, .008, ENERGIE, "brust", .004)
    for i in range(6): F.kasten((0, .150, 1.475 + .062 * i), (.070, .055, .040), ton(STAHL if i % 2 else ZWEIT), .010, GLANZ, B)
    s = len(F.p)
    F.schlauch([(.050, -.150, 1.770), (.170, -.130, 1.815), (.300, -.040, 1.800), (.345, .0, 1.770)], [(.022, .018)] * 4, ton(HAUPT), 8, GLANZ, B, eck=3); kolben(F, (.115, -.150, 1.500), (.262, -.090, 1.735), .019, "brust"); kolben(F, (.130, .140, 1.480), (.270, .085, 1.740), .017, "brust")
    schlaeuche(F, [(.060, .10, 1.80), (.150, .19, 1.80), (.225, .12, 1.72), (.215, .03, 1.60), (.140, .02, 1.50)], .012, GOLD, "brust"); schlaeuche(F, [(.055, -.06, 1.48), (.120, -.115, 1.43), (.150, -.075, 1.35), (.125, -.02, 1.28)], .010, SCHMUCK, {"brust": .4, "bauch": .6}, hell=1.5); schlaeuche(F, [(.050, -.08, 1.50), (.090, -.135, 1.42), (.105, -.105, 1.34), (.090, -.05, 1.28)], .008, STAHL, {"brust": .4, "bauch": .6})
    # Schulter: offenes Gelenk mit kleiner Kappe
    F.rohr((.300, 0, 1.75), X, [(0, .050), (.02, .070), (.05, .070), (.06, .05), (.15, .05), (.17, .066), (.19, .066), (.20, .045)], STAHL, "schulter.L", 16); F.platte([(-.105, .010), (-.060, .070), (.060, .070), (.105, .010), (.075, -.045), (-.075, -.045)], (.440, 0, 1.840), Y, dreh(Z, -52, "Y"), .022, HAUPT, "schulter.L", .008); zahnrad(F, (.482, 0, 1.75), X, .062, .018, 12, GOLD, "schulter.L")
    kolben(F, (.450, -.074, 1.665), (.462, -.066, 1.450), .0175, "oberarm.L"); kolben(F, (.450, .070, 1.665), (.462, .066, 1.450), .0155, "oberarm.L"); schlaeuche(F, [(.478, .02, 1.66), (.515, .03, 1.60), (.512, .03, 1.52), (.480, .02, 1.45)], .009, SCHMUCK, "oberarm.L", hell=1.5); F.spiegle(s)


@neu("Oberteil", "O")
def geflickt(F):
    """Alter Panzer: Schrammen bis aufs blanke Blech, aufgeschweißte Flicken."""
    anzug(F, breit=1.02, kern="sechs", schulter="kante", brustform="keil"); r = random.Random(41); H = Haut(F)
    # Zwei Flicken mit Naht ringsum
    for o, u, um, b, richt in (((-.165, -.232, 1.690), dreh(X, 14, "Z"), [(-.060, .045), (.050, .052), (.058, -.030), (-.048, -.046)], "brust", Y), ((.500, -.02, 1.80), None, None, "schulter.L", -X)):
        if um: V = dreh(Z, 10); F.platte(um, o, u, V, .013, SCHMUCK, b, .004, 1.35); e = [Vector(o) + Vector(u) * x * 1.07 + V * y * 1.07 - Y * .10 for x, y in um]; [naht(F, H, e[i], e[(i + 1) % 4], richt, b, 11, .0052) for i in range(4)]
    for a, z, b, n in (((.045, -1, 1.775), (.155, -1, 1.600), "brust", 20), ((-.030, -1, 1.545), (-.170, -1, 1.500), "brust", 15), ((.06, 1, 1.79), (-.09, 1, 1.56), "brust", 18)): naht(F, H, a, z, Y if a[1] < 0 else -Y, b, n, .0058)
    naht(F, H, (1, -.075, 1.845), (1, .070, 1.700), -X, "schulter.L", 16, .0056); naht(F, H, (-1, .080, 1.300), (-1, -.075, 1.215), X, "unterarm.R", 12, .0048)
    for i in range(26):
        x, z, w, l = r.uniform(-.24, .24), r.uniform(1.50, 1.80), r.uniform(.5, 1.0), r.uniform(.03, .10); ritz(F, H, (x, -1, z), (x + l * math.cos(w), -1, z - l * math.sin(w)), Y, "brust", r.uniform(.0018, .0040), hell=r.uniform(1.4, 1.9), n=7)
    for q, b in ((1, "schulter.L"), (-1, "schulter.R")):
        for i in range(9): y, z, l = r.uniform(-.10, .06), r.uniform(1.70, 1.86), r.uniform(.03, .09); ritz(F, H, (q, y, z), (q, y + l * .7, z - l * .7), (-q, 0, 0), b, r.uniform(.0018, .0040), hell=1.7, n=6)
        for i in range(7): x, z, l = r.uniform(.36, .50), r.uniform(1.68, 1.84), r.uniform(.03, .08); ritz(F, H, (q * x, -1, z), (q * (x + l * .5), -1, z - l * .8), Y, b, r.uniform(.0018, .0035), hell=1.7, n=6)
    for i in range(8): y, z, l = r.uniform(-.06, .03), r.uniform(1.14, 1.34), r.uniform(.03, .07); ritz(F, H, (1, y, z), (1, y + l * .5, z - l * .8), -X, "unterarm.L", r.uniform(.0018, .003), hell=1.7, n=6)
    # Eine ausgeschlagene Ecke an der rechten Schulter
    F.platte([(-.030, .022), (.010, .030), (.034, -.006), (.004, -.030), (-.026, -.018)], (-.580, -.045, 1.80), -Y, dreh(Z, 8, "Y"), .004, SCHWARZ, "schulter.R", .002)


# ---------------------------------------------------------------- Unterteile
UNTEN = lambda b: b.split(".")[0] in ("huefte", "oberschenkel", "unterschenkel") or b.startswith("schurz")
def beinlos(F, *was):
    """Nimmt Teile des normalen Beins weg: ober, schien, knie, wade."""
    def weg(m, b, s):
        b = b.split(".")[0]; x = abs(m.x)
        return ("ober" in was and b == "oberschenkel" and s != RAHMEN) or (b == "unterschenkel" and (("knie" in was and m.z > .58) or ("schien" in was and .15 < m.z < .58 and not (s == STAHL and m.y > .10)) or ("wade" in was and s == STAHL and m.y > .10 and m.z < .5)))
    return ohne(F, weg)


@neu("Unterteil", "L")
def hydraulik(F):
    anzug(F, bein=.94); s0 = len(F.p); ohne(F, lambda m, b, s: b.startswith("unterschenkel") and .28 < abs(m.x) and m.z < .55)
    s = len(F.p)
    kolben(F, (.284, -.012, 1.030), (.286, -.012, .735), .032, "oberschenkel.L"); kolben(F, (.262, .070, 1.010), (.266, .062, .750), .024, "oberschenkel.L", .6)
    for z in (1.030, .735): F.platte([(-.040, .024), (.095, .024), (.095, -.024), (-.040, -.024)], (.238, 0, z), Y, Z, .018, ZWEIT, "oberschenkel.L", .006, hinten=.03)
    kolben(F, (.296, .030, .555), (.306, .030, .200), .031, "unterschenkel.L", .5); kolben(F, (.235, .150, .560), (.240, .135, .190), .025, "unterschenkel.L", .5); kolben(F, (.140, .150, .560), (.138, .135, .190), .025, "unterschenkel.L", .5)
    F.platte([(-.050, .026), (.060, .026), (.060, -.026), (-.050, -.026)], (.270, .02, .560), Y, Z, .016, ZWEIT, "unterschenkel.L", .006, hinten=.05); F.platte([(-.050, .022), (.060, .022), (.060, -.022), (-.050, -.022)], (.284, .02, .195), Y, Z, .012, ZWEIT, "unterschenkel.L", .005, hinten=.04)
    schlaeuche(F, [(.300, -.050, .97), (.330, -.075, .90), (.325, -.080, .82), (.295, -.050, .76)], .0085, GOLD, "oberschenkel.L"); schlaeuche(F, [(.300, -.030, .52), (.332, -.045, .45), (.332, -.045, .34), (.304, -.025, .26)], .0085, GOLD, "unterschenkel.L"); F.spiegle(s)


@neu("Unterteil", "M")
def gewebe(F):
    """Schwarzes Muskelgewebe, darauf nur schmale Platten."""
    anzug(F, bein=.90, schurz=False); beinlos(F, "ober", "schien", "knie"); ohne(F, lambda m, b, s: b == "huefte" and s == HAUPT); s = len(F.p)
    def strumpf(T_, b, n=28, zahl=26):
        """Rautengewebe: leicht erhabene Fäden, abwechselnd hell und dunkel."""
        T_ = catmull(T_, max(2, zahl // (len(T_) - 1))); R, C = [], []
        for i, (z, x, y, hx, vf, vb) in enumerate(T_):
            r = []
            for j in range(n): a = 2 * math.pi * j / n; k = 1 + .016 * (1 if (i + j) % 2 else -1); r.append(Vector((x + math.cos(a) * hx * k, y + math.sin(a) * (vb if math.sin(a) > 0 else vf) * k, z))); C.append(ton(RAHMEN, 1.75 if (i + j) % 2 else .85))
            R.append(r)
        F.ringe(R, C, MATT, {b: 1})
    strumpf([(.665, .176, -.008, .060, .062, .062), (.74, .175, -.008, .074, .080, .074), (.88, .168, -.006, .092, .100, .094), (1.00, .160, 0, .094, .098, .098), (1.10, .150, 0, .080, .086, .092)], "oberschenkel.L"); strumpf([(.12, .19, .02, .050, .050, .052), (.22, .19, .02, .062, .062, .082), (.38, .186, .015, .078, .078, .118), (.50, .181, 0, .074, .078, .098), (.64, .177, -.005, .062, .066, .064)], "unterschenkel.L")
    H = Haut(F)
    for z, h, sl, b in ((1.005, .046, HAUPT, "oberschenkel.L"), (.900, .046, ZWEIT, "oberschenkel.L"), (.800, .040, HAUPT, "oberschenkel.L")): p, _ = H((.170, -1, z), Y); F.platte([(-.036, h), (.036, h), (.044, 0), (.030, -h), (-.030, -h), (-.044, 0)], p + Y * .008, X, dreh(Z, -3), .020, sl, b, .007)
    F.platte([(-.040, .105), (0, .135), (.040, .105), (.044, .0), (.020, -.215), (-.020, -.215), (-.044, .0)], (.185, -.066, .430), X, dreh(Z, -3), .024, HAUPT, "unterschenkel.L", .009); F.platte([(-.044, .036), (0, .072), (.044, .036), (.034, -.044), (-.034, -.044)], (.177, -.062, .655), X, dreh(Z, 5), .034, ZWEIT, "unterschenkel.L", .012)
    for z, h in ((.98, .075), (.80, .062)): p, _ = H((.34, 0, z), -X); F.platte([(-.022, h), (.022, h), (.028, 0), (.016, -h), (-.016, -h), (-.028, 0)], p - X * .006, Y, Z, .016, HAUPT2, "oberschenkel.L", .006)
    p, _ = H((1, .035, .39), -X); F.platte([(-.024, .11), (.024, .10), (.020, -.12), (-.010, -.13)], p - X * .006, Y, Z, .016, HAUPT2, "unterschenkel.L", .006); F.leiste([(.186, -.0925, .53), (.188, -.0915, .28)], .0045, ENERGIE, "unterschenkel.L", .004); F.platte([(-.052, .050), (.056, .044), (.040, -.060), (-.030, -.075)], (.155, -.100, 1.150), dreh(X, 34, "Z"), dreh(Z, -8), .022, ZWEIT, "huefte", .008); F.spiegle(s)


@neu("Unterteil", "N")
def lamellenschurz(F):
    """Sechs Bahnen aus Metalllamellen, jede an eigenen Gelenken: Sie klappern und schwingen beim Laufen."""
    anzug(F, schurz=False); ohne(F, lambda m, b, s: b == "huefte" and s == HAUPT)
    F.huelle([(1.130, 0, 0, .185, .148, .148), (1.140, 0, 0, .200, .162, .162), (1.185, 0, 0, .196, .158, .158), (1.195, 0, 0, .180, .144, .144)], ZWEIT, "huefte", 2.6, 28); F.huelle([(1.148, 0, 0, .203, .165, .165), (1.154, 0, 0, .206, .168, .168), (1.162, 0, 0, .203, .165, .165)], GOLD, "huefte", 2.6, 28)
    for s, (a, P) in SCHURZ.items():
        aus = Vector((math.sin(a) / .185, -math.cos(a) / .150, 0)).normalized(); u = Z.cross(aus); ab = (P[-1] - P[0]).normalized(); v = -ab
        for i in range(5):
            b = "huefte" if i == 0 else f"schurz_{s}{min(i, 3)}"; o = P[0] + ab * (-.012 + .058 * i) + aus * (.020 - .0035 * i); w, h = .070 + .006 * i, .038; um = [(-w, h), (w, h), (w * 1.05, -h * .7), (w * .72, -h), (-w * .72, -h), (-w * 1.05, -h * .7)] if i < 4 else [(-w, h), (w, h), (w * .98, -h * .3), (0, -h * 1.7), (-w * .98, -h * .3)]
            F.platte(um, o, u, v, .013, [HAUPT, ZWEIT][i % 2], b, .005, bauch=1.4)
            for q in (-1, 1): niete(F, o + u * q * w * .72 + v * h * .10 + aus * .010, aus, b, .0065, GOLD)
        F.platte(raute(.014, .024), P[0] + ab * .222 + aus * .018, u, v, .006, ENERGIE, f"schurz_{s}3", .003)


@neu("Unterteil", "O")
def werkzeugfaecher(F):
    anzug(F, bein=1.18, schien="klotz"); s = len(F.p)
    F.huelle([(.735, .182, -.004, .100, .098, .094), (.80, .182, -.004, .124, .126, .118), (.94, .172, 0, .128, .130, .124), (1.02, .164, 0, .110, .112, .110)], HAUPT, "oberschenkel.L", 5, 16)
    # Kasten außen: oben offen mit Werkzeug, darunter zwei Schubladen
    o = Vector((.325, .0, .890)); S = {"oberschenkel.L": 1}; F.kasten(o, (.070, .180, .200), ton(ZWEIT), .012, GLANZ, S)
    for i, z in enumerate((.850, .806)): F.platte([(-.074, .018), (.074, .018), (.074, -.018), (-.074, -.018)], (.358, 0, z), Y, Z, .010, HAUPT, "oberschenkel.L", .004); F.leiste([(.374, -.022, z), (.374, .022, z)], .004, GOLD, "oberschenkel.L", .004)
    F.platte([(-.074, .034), (.074, .034), (.074, -.034), (-.074, -.034)], (.358, 0, .915), Y, Z, .008, HAUPT2, "oberschenkel.L", .004); F.platte([(-.030, .006), (.030, .006), (.030, -.006), (-.030, -.006)], (.366, 0, .938), Y, Z, .004, ENERGIE, "oberschenkel.L", .002)
    # Schraubenschlüssel, Schraubendreher, Messfühler
    F.platte([(-.009, -.05), (.009, -.05), (.009, .060), (.024, .078), (.022, .108), (.009, .094), (-.009, .094), (-.022, .108), (-.024, .078), (-.009, .060)], (.322, -.055, 1.00), Y, Z, .008, STAHL, "oberschenkel.L", .002, 1.3); F.rohr((.325, .0, .96), Z, [(0, .013), (.070, .014), (.082, .010), (.084, .005), (.105, .004)], GOLD, "oberschenkel.L", 9); F.rohr((.325, .050, .96), Z, [(0, .010), (.060, .010), (.062, .014), (.080, .014), (.084, .006)], STAHL, "oberschenkel.L", 9); F.kugel((.325, .050, 1.052), .010, ton(ENERGIE), 8, 6, LICHT, S)
    # Vorn eine Tasche mit Klappe
    F.kasten((.180, -.140, .885), (.110, .045, .120), ton(HAUPT2), .010, GLANZ, S); F.platte([(-.056, .026), (.056, .026), (.056, -.018), (0, -.032), (-.056, -.018)], (.180, -.160, .925), X, dreh(Z, -4), .010, ZWEIT, "oberschenkel.L", .004); F.rohr((.180, -.168, .908), VOR, [(0, .009), (.006, .009), (.009, .004)], GOLD, "oberschenkel.L", 8); F.spiegle(s)


@neu("Unterteil", "P")
def zahnradknie(F):
    anzug(F); beinlos(F, "knie"); ohne(F, lambda m, b, s: b.startswith("unterschenkel") and .58 < m.z); s = len(F.p); U, O = "unterschenkel.L", "oberschenkel.L"
    F.rohr((.105, -.005, .65), X, [(0, .026), (.14, .026)], RAHMEN, U, 12); F.rohr((.145, -.005, .65), X, [(0, .030), (.004, .037), (.056, .037), (.060, .030)], ENERGIE, U, 16)
    for x in (.150, .172, .194): F.rohr((x, -.005, .65), X, [(0, .036), (.001, .042), (.007, .042), (.008, .036)], STAHL, U, 16)
    for x, q in ((.226, 1), (.124, -1)): zahnrad(F, (x, -.005, .65), X * q, .086, .024, 15, GOLD, U, 1.05)
    zahnrad(F, (.230, -.030, .772), X, .046, .022, 9, STAHL, O, 1.1); zahnrad(F, (.230, .052, .545), X, .044, .022, 9, STAHL, U, 1.1); zahnrad(F, (.230, -.075, .530), X, .034, .020, 8, STAHL, U, .9)
    # Gabeln halten die Achse von oben und unten
    for x in (.112, .212): F.platte([(-.030, .075), (.030, .075), (.024, -.060), (-.024, -.060)], (x, -.005, .705), Y, Z, .012, ZWEIT, O, .004); F.platte([(-.026, .060), (.026, .060), (.034, -.050), (-.034, -.050)], (x + (.012 if x < .2 else -.012), .0, .592), Y, Z, .010, HAUPT2, U, .004)
    F.rohr((.250, -.005, .65), X, [(0, .022), (.012, .022), (.018, .014), (.018, .006)], STAHL, U, 6, 1.2); F.spiegle(s)


# ---------------------------------------------------------------- Schuhe
FUSS = lambda b: b.split(".")[0] in ("fuss", "duese")
def fusslos(F, *was):
    """Nimmt vom normalen Stiefel weg: schuh (Schale, Kappe, Sohle), duesen."""
    return ohne(F, lambda m, b, s: b.startswith("fuss") and (("schuh" in was and s in (ZWEIT, HAUPT, SCHWARZ)) or ("duesen" in was and s in (STAHL, ENERGIE))))


@neu("Schuhe", "L")
def magnetstiefel(F):
    anzug(F); fusslos(F, "schuh"); s = len(F.p); b = "fuss.L"
    F.huelle([(.030, .212, -.02, .116, .245, .150), (.055, .212, -.02, .122, .250, .155), (.095, .208, -.01, .108, .205, .140), (.150, .200, .010, .082, .110, .105), (.185, .195, .015, .084, .095, .105)], ZWEIT, b, 5, 18); F.huelle([(.155, .197, .012, .092, .108, .112), (.162, .197, .012, .100, .116, .120), (.190, .195, .014, .098, .112, .118), (.197, .195, .014, .088, .102, .108)], HAUPT, b, 4, 18)
    # Sohle aus zwei Magnetpolen, dazwischen leuchtet der Spalt
    F.huelle([(.0, .212, -.02, .120, .248, .150), (.034, .212, -.02, .124, .254, .156)], RAHMEN, b, 5, 18); F.huelle([(.012, .212, -.02, .1255, .2560, .158), (.021, .212, -.02, .1255, .2560, .158)], ENERGIE, b, 5, 18)
    for x in (.150, .274): F.kasten((x, -.215, .040), (.066, .110, .070), ton(STAHL), .012, GLANZ, {b: 1}); F.kasten((x, -.268, .040), (.070, .026, .074), ton(SCHMUCK, 1.6), .008, GLANZ, {b: 1})
    for y in (-.120, -.090, -.060): F.schlauch([(.212 + math.cos(a) * .105, y + .02, .070 + math.sin(a) * .058) for a in (math.pi * i / 12 for i in range(13))], .013, ton(GOLD, 1.1), 7, GLANZ, {b: 1})
    F.spiegle(s)


@neu("Schuhe", "M")
def drei_duesen(F):
    anzug(F); s = len(F.p); b = "fuss.L"
    def triebwerk(o, d, r):
        F.rohr(o, d, [(-.075, r * .45), (-.060, r * .80), (-.015, r * .92), (0, r * .72), (.012, r * .72), (.050, r * 1.12), (.068, r * 1.22), (.068, r * 1.02), (.030, r * .72)], STAHL, b, 16); F.rohr(o, d, [(.026, .001), (.028, r * .76), (.050, r * .45), (.066, .001)], ENERGIE, b, 14); F.rohr(o, d, [(-.052, r * .86), (-.050, r * 1.02), (-.028, r * 1.04), (-.026, r * .92)], GOLD, b, 16)
    triebwerk(Vector((.200, .165, .120)), Vector((0, .62, -.78)), .050); triebwerk(Vector((.305, .040, .118)), Vector((.40, .45, -.80)), .042); triebwerk(Vector((.098, .055, .118)), Vector((-.16, .50, -.80)), .036)
    F.platte([(-.060, .040), (.060, .040), (.046, -.035), (-.046, -.035)], (.200, .098, .135), -X, dreh(Z, -18), .030, HAUPT, b, .010, hinten=.03); F.platte([(-.05, .035), (.05, .025), (.03, -.030), (-.05, -.030)], (.272, .020, .125), Y, dreh(Z, 14, "Y"), .020, HAUPT2, b, .008, hinten=.03); schlaeuche(F, [(.245, .10, .160), (.290, .105, .185), (.325, .05, .175)], .008, GOLD, b, 4); F.spiegle(s)


@neu("Schuhe", "N")
def krallen(F):
    """Drei Zehen und ein Sporn, die Stahlkrallen greifen in den Boden."""
    anzug(F); fusslos(F, "schuh"); s = len(F.p); b = "fuss.L"; S = {b: 1}
    F.huelle([(.030, .20, -.005, .070, .150, .085), (.060, .20, -.005, .082, .150, .100), (.110, .197, .005, .076, .095, .095), (.160, .193, .015, .066, .072, .080)], ZWEIT, b, 3, 16); F.platte([(-.050, .045), (.050, .045), (.060, -.035), (0, -.070), (-.060, -.035)], (.198, -.085, .112), X, dreh(Y, 32), .026, HAUPT, b, .010)
    for w, l in ((-27, .94), (0, 1.08), (27, .94)):
        a = math.radians(w); d = Vector((math.sin(a), -math.cos(a), 0)); o = Vector((.200, -.075, 0)) + d * .020; q = Z.cross(d)
        F.wurst([o + Z * .060, o + d * .070 * l + Z * .086, o + d * .125 * l + Z * .066], [(.032, .026), (.029, .027), (.025, .023)], ton(HAUPT2), 10, 4, GLANZ, S, quer=tuple(q)); g = o + d * .125 * l + Z * .064; F.rohr(g - q * .031, q, [(0, .018), (.006, .023), (.056, .023), (.062, .018)], STAHL, b, 12)
        F.wurst([g, g + d * .050 + Z * .012, g + d * .092 - Z * .018, g + d * .108 - Z * .062], [(.021, .021), (.020, .021), (.013, .015), (.002, .002)], [ton(STAHL, .8), ton(STAHL, 1.0), ton(STAHL, 1.3), ton(STAHL, 1.6)], 8, 4, GLANZ, S, quer=tuple(q)); F.platte([(-.017, .028), (.017, .028), (.013, -.026), (-.013, -.026)], o + d * .066 * l + Z * .108, q, d, .008, HAUPT, b, .003)
    F.wurst([(.200, .070, .070), (.200, .130, .078), (.200, .172, .045), (.200, .186, .002)], [(.026, .026), (.021, .021), (.014, .015), (.002, .002)], [ton(HAUPT2), ton(STAHL), ton(STAHL, 1.3), ton(STAHL, 1.6)], 9, 4, GLANZ, S, quer=(1, 0, 0)); kolben(F, (.200, .062, .185), (.200, .140, .095), .012, b); F.spiegle(s)


@neu("Schuhe", "O")
def federstahl(F):
    """Schlanker Stiefel, der auf gebogenen Blattfedern steht."""
    anzug(F); fusslos(F, "schuh"); s = len(F.p); b = "fuss.L"; S = {b: 1}
    F.huelle([(.058, .20, -.045, .044, .165, .060), (.078, .20, -.04, .056, .178, .080), (.112, .198, -.015, .056, .130, .078), (.165, .192, .015, .058, .068, .070), (.190, .191, .018, .056, .062, .068)], HAUPT, b, 2.8, 18); F.platte([(-.030, .080), (.030, .080), (.036, -.030), (0, -.095), (-.036, -.030)], (.199, -.115, .108), X, dreh(Y, 20), .014, ZWEIT, b, .006)
    for x, br in ((.200, .040),):
        for k, (dz, l) in enumerate(((0, 1), (.013, .82), (.026, .64))):      # drei Lagen Federstahl
            P = catmull([(x, .080, .175 - dz), (x, .150 * (.80 + .20 * l), .130), (x, .150 * (.80 + .20 * l), .060 + dz), (x, .060, .012 + dz), (x, -.080, .008 + dz), (x, -.080 - .150 * l, .010 + dz), (x, -.080 - .190 * l, .032 + dz)], 4); F.schlauch(P, [(br * (1 - .12 * k), .0050)] * len(P), ton(STAHL, 1.35 - .15 * k), 6, GLANZ, S, quer=(1, 0, 0), eck=5)
    for y, z in ((.020, .026), (-.100, .022)): F.kasten((.200, y, z), (.096, .024, .040), ton(ZWEIT), .006, GLANZ, S); [niete(F, Vector((.200 + q * .048, y, z)), X * q, b, .008, GOLD) for q in (-1, 1)]
    F.leiste([(.251, -.115, .095), (.256, -.030, .108), (.252, .030, .150)], .0045, ENERGIE, b, .004); F.spiegle(s)


@neu("Schuhe", "P")
def kettenlaufwerk(F):
    anzug(F); s = len(F.p); b = "fuss.L"; S = {b: 1}
    for x, br in ((.292, .058), (.108, .046)):
        y0, y1, z, r = .040, .200, .058, .052; n = 22; L = 2 * (y1 - y0) + 2 * math.pi * r
        def lauf(t):
            t %= L; g = y1 - y0
            if t < g: return Vector((x, y0 + t, z - r)), 0
            t -= g
            if t < math.pi * r: a = t / r; return Vector((x, y1 + math.sin(a) * r, z - math.cos(a) * r)), a
            t -= math.pi * r
            if t < g: return Vector((x, y1 - t, z + r)), math.pi
            a = (t - g) / r; return Vector((x, y0 - math.sin(a) * r, z + math.cos(a) * r)), math.pi + a
        for i in range(n): p, a = lauf(L * i / n); D = Matrix.Rotation(a, 3, "X"); F.kasten(p, (br, L / n * .80, .015), ton(RAHMEN, 1.6 if i % 2 else 1.1), .003, GLANZ, S, dreh=D); F.kasten(p + D @ Vector((0, 0, -.009)), (br * .9, .008, .008), ton(STAHL), .002, GLANZ, S, dreh=D)
        for y in (y0, y1): zahnrad(F, (x - br * .40, y, z), X, .042, br * .80, 10, STAHL, b)
        F.kasten((x, (y0 + y1) / 2, z), (br * .70, .150, .045), ton(ZWEIT), .008, GLANZ, S); q = 1 if x > .2 else -1
        for y in (y0, y1): F.rohr((x + q * br * .40, y, z), X * q, [(0, .018), (.010, .018), (.014, .010)], GOLD, b, 10)
        F.rohr((x + q * br * .30, (y0 + y1) / 2, z), X * q, [(0, .014), (.012, .013), (.013, .001)], ENERGIE, b, 10)
    F.platte([(-.110, .035), (.110, .035), (.090, -.030), (-.090, -.030)], (.200, .120, .128), X, dreh(Y, 6), .022, HAUPT, b, .008); F.rohr((.100, .120, .058), X, [(0, .014), (.20, .014)], STAHL, b, 10); F.spiegle(s)


# ---------------------------------------------------------------- Kanonen
@neu("Kanone", "L")
def klappkanone(F):
    """Vier Panzerblätter um den Kern. Beim Laden klappen sie auf (Knochen klappe1 bis klappe4)."""
    halter(F, ZWEIT); kr(F, .06, [(0, .05), (.03, .088), (.30, .092), (.36, .080), (.37, .05)], HAUPT, n=16); kr(F, .34, [(0, .080), (.004, .092), (.040, .092), (.046, .080)], GOLD, n=20)
    kr(F, .38, [(0, .046), (.02, .050), (.30, .038), (.34, .001)], ENERGIE, n=16); kr(F, .38, [(0, .030), (.36, .022), (.42, .001)], KERN, n=10)
    for t in (.44, .52, .60): kr(F, t, [(0, .046), (.002, .056), (.012, .056), (.014, .046)], STAHL, n=16)
    for i, a in enumerate(KLAPPEN):
        d = strahl(a); q = K.cross(d).normalized(); b = f"klappe{i + 1}.R"; o = kp(.42) + d * .070
        F.platte([(-.02, -.050), (.10, -.062), (.30, -.048), (.42, -.014), (.42, .014), (.30, .048), (.10, .062), (-.02, .050)], o, K, q, .016, [HAUPT, HAUPT2][i % 2], b, .006, hinten=.004); F.platte([(.02, -.018), (.26, -.014), (.30, 0), (.26, .014), (.02, .018)], o + d * .016, K, q, .006, ZWEIT, b, .002)
        F.leiste([o + K * .04 - d * .008, o + K * .34 - d * .008], .014, SCHEIN, b, .004); F.rohr(o - q * .045 - K * .006, q, [(0, .010), (.004, .015), (.086, .015), (.090, .010)], STAHL, b, 10)
    schuss(F, .12)


@neu("Kanone", "M")
def stahlkanone(F):
    """Gebürsteter Stahl: feine Längsriefen, neun Kühlrippen, kantige Mündungsbremse."""
    halter(F, RAHMEN); n = 40
    ring = lambda t, r: [kp(t) + strahl(2 * math.pi * j / n) * r for j in range(n)]
    P = [(.05, .050), (.07, .078), (.34, .078), (.36, .060), (.72, .056), (.73, .050)]; F.ringe([ring(t, r) for t, r in P], [ton(STAHL, h) for _ in P for h in [(.92, 1.22, 1.02, 1.32)[j % 4] for j in range(n)]], GLANZ, {"unterarm.R": 1})
    for i in range(9): kr(F, .375 + .034 * i, [(0, .058), (.001, .094 - .002 * i), (.011, .094 - .002 * i), (.012, .058)], STAHL if i % 2 else ZWEIT, n=22, hell=1.1)
    F.leiste([kp(.37, .074), kp(.67, .070)], .010, SCHEIN, "unterarm.R", .022); s = kr(F, .70, [(0, .060), (.012, .078), (.120, .078), (.132, .070), (.132, .046), (.09, .040)], HAUPT, n=8)
    for i in range(4): d = strahl(math.radians(22.5 + 90 * i)); F.platte([(-.036, .010), (.036, .010), (.036, -.010), (-.036, -.010)], kp(.765) + d * .071, K, K.cross(d), .006, SCHWARZ, "unterarm.R", .002)
    kr(F, .76, [(0, .042), (.06, .036), (.085, .001)], ENERGIE); kr(F, .10, [(0, .079), (.002, .086), (.028, .086), (.030, .079)], GOLD, n=24); kr(F, .27, [(0, .079), (.002, .085), (.018, .085), (.020, .079)], GOLD, n=24)
    F.kasten(kp(.19, .088), (.050, .030, .110), ton(ZWEIT), .008, GLANZ, {"unterarm.R": 1}); schuss(F, .11)


# ---------------------------------------------------------------- Flügel und Rücken
def fl_l(F):
    """Überlappende Klingen: wie ein aufgefächerter Messersatz, jede mit blanker Schneide."""
    wurzel(F, STAHL, .065)
    for i, g in enumerate(FAECHER):
        for j in range(4):
            l, w, y = 1.50 - .13 * i - .055 * j, 13 - 8.5 * j, .024 * i + .0065 * j; b = .135
            feder(F, g, .08, l, b, y, HAUPT if j % 2 == 0 else HAUPT2, w, dick=.010, form=[(0, -b * .22), (0, b * .22), (l * .16, b * .46), (l * .74, b * .52), (l, b * .10), (l * .90, -b * .24), (l * .50, -b * .34), (l * .16, -b * .30)])
            u, q = richtung(g, w); o = WURZEL_F + Y * (y - .001) + u * .08; F.schlauch([o + u * l * t + q * b * z for t, z in ((.17, .50), (.45, .545), (.74, .555), (.90, .30), (1.0, .11))], [(.010, .006), (.012, .006), (.012, .006), (.008, .005), (.001, .001)], ton(STAHL, 1.5), 5, GLANZ, {g + ".L": 1}, quer=tuple(q))
        for j in range(3): feder(F, g, .05, .46 - .03 * i, .10, -.022 + .010 * i + .003 * j, ZWEIT, 9 - 9 * j, .5, SCHEIN if j == 1 else None)
T.TEILE["Fluegel"]["L"] = fl_l; T.MECHANIK["L"] = "3"


@neu("Ruecken", "I")
def rueckentank(F):
    b = "brust"; o = Vector((0, .372, 1.440))
    F.rohr(o, Z, [(0, .030), (.012, .060), (.030, .076), (.330, .076), (.350, .060), (.365, .030)], HAUPT, b, 24)
    for z in (.050, .150, .285): F.rohr(o + Z * z, Z, [(0, .076), (.002, .083), (.018, .083), (.020, .076)], STAHL, b, 24)
    F.platte([(-.020, .036), (.020, .036), (.020, -.036), (-.020, -.036)], o + Vector((0, .072, .228)), -X, Z, .014, STAHL, b, .005); F.platte([(-.011, .028), (.011, .028), (.011, -.028), (-.011, -.028)], o + Vector((0, .085, .228)), -X, Z, .005, ENERGIE, b, .002)
    F.rohr(o + Z * .355, Z, [(0, .022), (.02, .022), (.022, .034), (.036, .034), (.040, .020)], GOLD, b, 10); F.rohr(o + Vector((0, .050, .110)), Y, [(0, .026), (.040, .026), (.046, .020), (.040, .016)], STAHL, b, 14); F.rohr(o + Vector((0, .050, .110)), Y, [(.034, .001), (.040, .017), (.043, .001)], SCHEIN, b, 10)
    F.kasten((0, .295, 1.60), (.110, .050, .200), ton(ZWEIT), .012, GLANZ, {b: 1}); s = len(F.p)
    schlaeuche(F, [o + Vector((.030, .0, .370)), (.085, .375, 1.870), (.150, .260, 1.930), (.215, .110, 1.880), (.235, .0, 1.810)], .0140, RAHMEN, b, 5, 1.6); schlaeuche(F, [o + Vector((.060, .020, .060)), (.110, .400, 1.440), (.165, .330, 1.400), (.150, .205, 1.420)], .0115, GOLD, b, 5); F.spiegle(s)


@neu("Ruecken", "J")
def drohne(F):
    """Kleine Begleiterin, schwebt neben der linken Schulter und trudelt ihm hinterher."""
    b = "drohne2"; o = Vector((.455, .055, 2.115)); S = {b: 1}
    F.kugel(o, (.066, .066, .058), ton(HAUPT), 22, 13, GLANZ, S); F.rohr(o - Z * .010, Z, [(0, .062), (.0, .074), (.016, .074), (.016, .062)], ZWEIT, b, 26)
    v = Vector((0, -1, 0)); F.rohr(o + v * .040, v, [(0, .044), (.020, .044), (.028, .038), (.022, .032)], STAHL, b, 20); F.rohr(o + v * .040, v, [(.010, .001), (.014, .033), (.022, .031), (.024, .024)], SCHWARZ, b, 18); F.rohr(o + v * .040, v, [(.018, .001), (.022, .022), (.030, .014), (.032, .001)], ENERGIE, b, 16); F.kugel(o + v * .071 + Vector((.006, 0, .006)), .005, ton(KERN), 8, 5, LICHT, S)
    for q in (1, -1):       # zwei Ringpropeller an kurzen Armen
        c = o + X * q * .118 + Z * .012; F.schlauch([o + X * q * .058, c - X * q * .044], [(.010, .008)] * 2, ton(STAHL), 6, GLANZ, S); F.rohr(c - Z * .013, Z, [(0, .040), (0, .047), (.004, .050), (.022, .050), (.026, .047), (.026, .040), (.013, .038), (0, .040)], ZWEIT, b, 22); F.rohr(c - Z * .018, Z, [(0, .008), (.026, .010), (.032, .004)], GOLD, b, 8)
        for i in range(3): a = 2 * math.pi * i / 3 + .4; e = Vector((math.cos(a), math.sin(a), 0)); F.platte([(.006, -.006), (.036, -.009), (.036, .006), (.006, .005)], c, e, Vector((-e.y, e.x, .35)).normalized(), .002, STAHL, b, .0005, 1.3)
        F.rohr(c - Z * .012, -Z, [(0, .034), (.008, .026), (.018, .001)], SCHEIN, b, 14)
    F.rohr(o + Z * .050, Vector((.1, .25, 1)), [(0, .010), (.012, .010), (.014, .003), (.062, .002)], STAHL, b, 6); F.kugel(o + Vector((.006, .016, .114)), .008, ton(ENERGIE), 8, 6, LICHT, S)
    for q in (1, -1): F.leiste([o + Vector((q * .020, -.030, -.050)), o + Vector((q * .024, -.040, -.082)), o + Vector((q * .012, -.054, -.096))], .005, STAHL, b, .005)


# ---------------------------------------------------------------- Accessoires
@neu("Extra", "I")
def werkzeugarm(F):
    """Dritter Arm am Rücken: greift seitlich über die rechte Schulter, vorn eine Zange mit Schweißlicht."""
    b = "brust"; a, e, h, z = Vector((-.215, .200, 1.560)), Vector((-.400, .300, 1.740)), Vector((-.545, .230, 2.000)), Vector((-.560, .110, 2.110))
    F.rohr(a + Vector((.055, -.03, -.03)), a - e, [(-.075, .030), (-.070, .048), (-.010, .052), (.0, .040)], ZWEIT, b, 14)
    for p, q, r in ((a, e, .026), (e, h, .022), (h, z, .017)):
        d = (q - p); l = d.length; F.rohr(p, d, [(0, r), (l * .10, r * 1.25), (l * .50, r * 1.15), (l * .52, r * .75), (l, r * .75)], HAUPT, b, 12); F.rohr(p, d, [(l * .47, r * 1.16), (l * .475, r * 1.34), (l * .53, r * 1.34), (l * .54, r * 1.0)], GOLD, b, 12)
    for p, r in ((a, .036), (e, .036), (h, .030), (z, .024)): q = Vector((.35, 1, 0)).normalized(); F.rohr(p - q * r * .9, q, [(0, r * .7), (r * .2, r), (r * 1.6, r), (r * 1.8, r * .7)], STAHL, b, 14); F.rohr(p - q * r * 1.05, q, [(0, .001), (.002, r * .42), (r * .3, r * .42)], ENERGIE if p is e else RAHMEN, b, 10)
    kolben(F, a.lerp(e, .15) + Z * .045, a.lerp(e, .88) + Z * .045, .010, b); d = Vector((.0, -.86, .20)).normalized(); s = d.cross(X).normalized()
    for i in range(3): u = X * math.cos(2.094 * i + .5) + s * math.sin(2.094 * i + .5); F.wurst([z + d * .012 + u * .012, z + d * .045 + u * .040, z + d * .085 + u * .034, z + d * .112 + u * .008], [.010, .010, .008, .003], ton(STAHL, 1.2), 7, 3, GLANZ, {b: 1})
    F.rohr(z + d * .015, d, [(0, .008), (.040, .007), (.042, .004), (.070, .003)], GOLD, b, 8); F.kugel(z + d * .092, .009, ton(KERN), 8, 6, LICHT, {b: 1}); schlaeuche(F, [a + Vector((0, .04, -.02)), a.lerp(e, .5) + Vector((0, .055, -.06)), e + Vector((-.03, .05, .02)), e.lerp(h, .6) + Vector((-.03, .045, 0))], .007, SCHMUCK, b, 5, 1.6)


@neu("Extra", "J")
def handgelenkanzeige(F):
    """Schirm auf dem linken Unterarm, darüber schwebt ein kleines Lichtbild."""
    b = "unterarm.L"; o = Vector((.560, -.030, 1.205)); u, v = Vector((-.30, -.95, 0)).normalized(), Z; N = u.cross(v); u = u if N.x > 0 else -u; N = u.cross(v).normalized()
    F.platte([(-.060, .082), (.060, .082), (.066, .070), (.066, -.070), (.060, -.082), (-.060, -.082), (-.066, -.070), (-.066, .070)], o, u, v, .024, ZWEIT, b, .007, hinten=.05); F.platte([(-.050, .062), (.050, .062), (.050, -.058), (-.050, -.058)], o + N * .024, u, v, .004, SCHWARZ, b, .001, 1.4)
    p = lambda x, y, h=.029: o + u * x + v * y + N * h
    for i, h in enumerate((.018, .034, .026, .046, .038)): F.platte([(0, 0), (.011, 0), (.011, h), (0, h)], p(-.044 + .015 * i, -.050), u, v, .002, ENERGIE if i != 3 else KERN, b, .0005)
    for i, l in enumerate((.080, .056, .070)): F.leiste([p(-.042, .052 - .012 * i), p(-.042 + l, .052 - .012 * i)], .0022, ENERGIE if i != 1 else SCHEIN, b, .0015)
    F.schlauch([p(.034 + math.cos(a) * .012, -.030 + math.sin(a) * .012) for a in (2 * math.pi * i / 18 for i in range(16))], (.0022, .0012), ton(ENERGIE), 5, LICHT, {b: 1})
    for y in (-.070, .072): F.leiste([p(-.030, y, .026), p(.030, y, .026)], .004, STAHL, b, .003)
    for y in (-.045, .045): F.huelle([(1.205 + y - .012, .452, -.010, .106, .102, .106), (1.205 + y - .008, .452, -.010, .112, .108, .112), (1.205 + y + .008, .451, -.010, .112, .108, .112), (1.205 + y + .012, .451, -.010, .106, .102, .106)], RAHMEN, b, 4.5, 20, 1.6)
    # Lichtbild: Drahtkugel über dem Schirm
    c = o + N * .105 + Z * .010
    for k in range(3): w = math.radians(60 * k); e = u * math.cos(w) + N * math.sin(w); F.schlauch([c + e * math.cos(a) * .034 + Z * math.sin(a) * .034 for a in (2 * math.pi * i / 20 for i in range(21))], .0016, ton(ENERGIE), 4, LICHT, {b: 1})
    F.schlauch([c + u * math.cos(a) * .034 + N * math.sin(a) * .034 for a in (2 * math.pi * i / 20 for i in range(21))], .0016, ton(ENERGIE), 4, LICHT, {b: 1}); F.schlauch([c + u * math.cos(a) * .052 + N * math.sin(a) * .052 + Z * math.sin(a) * .018 for a in (2 * math.pi * i / 24 for i in range(25))], .0013, ton(SCHEIN, 1.5), 4, LICHT, {b: 1}); F.kugel(c, .010, ton(KERN), 8, 6, LICHT, {b: 1})


@neu("Extra", "K")
def zellenguertel(F):
    b = "huefte"; hx, vf = .190, .150; z = 1.215
    F.huelle([(z - .026, 0, 0, hx - .012, vf - .012, vf - .010), (z - .020, 0, 0, hx, vf, vf + .002), (z + .020, 0, 0, hx, vf, vf + .002), (z + .026, 0, 0, hx - .012, vf - .012, vf - .010)], SCHMUCK, b, 2.6, 32, 1.3)
    for w in (32, 54, 76, 104, 126, 148):
        for q in (1, -1):
            a = math.radians(w * q); s, c = math.sin(a), math.cos(a); e = 2 / 2.6; p = Vector((math.copysign(abs(s) ** e, s) * hx, -math.copysign(abs(c) ** e, c) * vf, z)); n = Vector((s / hx, -c / vf, 0)).normalized(); o = p + n * .020 - Z * .050
            F.rohr(o, Z, [(0, .016), (.004, .023), (.020, .023), (.022, .019), (.078, .019), (.080, .023), (.096, .023), (.100, .016)], STAHL, b, 12); F.rohr(o, Z, [(.022, .0195), (.023, .0212), (.077, .0212), (.078, .0195)], ENERGIE, b, 12); F.rohr(o + Z * .100, Z, [(0, .009), (.010, .009), (.012, .005)], GOLD, b, 8); F.schlauch([o + Z * .050 + n * .0225 + Z * d for d in (-.028, .028)], (.004, .003), ton(STAHL), 5, GLANZ, {b: 1})
    F.platte([(-.048, .034), (.048, .034), (.058, 0), (.048, -.034), (-.048, -.034), (-.058, 0)], (0, -vf + .002, z), X, Z, .024, STAHL, b, .007); F.platte([(-.030, .018), (.030, .018), (.036, 0), (.030, -.018), (-.030, -.018), (-.036, 0)], (0, -vf - .022, z), X, Z, .006, SCHWARZ, b, .002)
    for i in range(4): F.platte([(-.005, .011), (.005, .011), (.005, -.011), (-.005, -.011)], (-.021 + .014 * i, -vf - .028, z), X, Z, .003, ENERGIE if i < 3 else SCHEIN, b, .0008)


@neu("Extra", "L")
def adnayas_zeichen(F):
    """Adnaya hat mit dem Schraubenzieher gemalt: Mond, Stern, Herz und zwei Strichmännchen, ein großes und ein kleines."""
    b = "schulter.L"; o = Vector((.606, 0, 1.770)); u = Y; v = dreh(Z, -8, "Y"); N = u.cross(v).normalized(); w, h = .098, .105
    F.platte([(-w, h * .8), (-w * .8, h), (w * .8, h), (w, h * .8), (w * .92, -h * .7), (0, -h * 1.25), (-w * .92, -h * .7)], o, u, v, .014, HAUPT2, b, .005, .8, hinten=.050)
    r = random.Random(4); p = lambda x, y: o + u * x + v * y + N * .0182
    def strich(P, br=.0036):
        P = catmull([(x, y, 0) for x, y in P], 3) if len(P) > 2 else [(P[0][0] + (P[1][0] - P[0][0]) * t, P[0][1] + (P[1][1] - P[0][1]) * t, 0) for t in (0, .33, .66, 1)]
        Q = [p(x + r.uniform(-.0011, .0011), y + r.uniform(-.0011, .0011)) for x, y, _ in P]; F.schlauch(Q, [(br * r.uniform(.75, 1.15), .0022) for _ in Q], ton(STAHL, 2.0), 5, GLANZ, {b: 1}, quer=None)
    k = lambda x, y, g, a, e, n=9: [(x + math.cos(math.radians(a + (e - a) * i / n)) * g, y + math.sin(math.radians(a + (e - a) * i / n)) * g) for i in range(n + 1)]
    strich(k(-.052, .062, .026, 50, 310)); strich(k(-.038, .062, .021, 72, 288)); S = [(.052 + math.cos(math.radians(90 + 144 * i)) * .027, .062 + math.sin(math.radians(90 + 144 * i)) * .027) for i in range(6)]
    for i in range(5): strich([S[i], S[i + 1]], .0030)
    strich([(0, .026), (-.014, .046), (-.018, .060), (-.010, .068), (0, .058), (.010, .069), (.018, .059), (.013, .045), (0, .026)], .0032)
    for x, g in ((-.038, 1.0), (.034, .62)):
        y = -.072; strich(k(x, y + .078 * g, .016 * g, 0, 350)); strich([(x, y + .062 * g), (x, y + .026 * g)]); strich([(x, y + .026 * g), (x - .015 * g, y)]); strich([(x, y + .026 * g), (x + .016 * g, y)]); strich([(x, y + .052 * g), (x - .022 * g, y + .062 * g)])
    strich([(-.038, -.020), (-.004, -.034), (.034, -.040)], .0030)
    for x, y in ((-w * .80, h * .78), (w * .80, h * .78), (0, -h * 1.02)): niete(F, o + u * x + v * y + N * .014, N, b, .009, GOLD)


@neu("Extra", "M")
def scheinwerfer(F):
    b = "schulter.R"; o = Vector((-.415, -.030, 1.985)); d = Vector((0, -1, -.06)); S = {b: 1}
    F.kasten((-.415, .0, 1.885), (.080, .120, .034), ton(RAHMEN), .008, GLANZ, S)
    for q in (1, -1): F.platte([(-.022, .0), (.022, .0), (.014, .105), (-.014, .105)], (-.415 + q * .062, -.010, 1.895), Y, Z, .010, ZWEIT, b, .003, hinten=.0); F.rohr((-.415 + q * .062, -.010, 1.985), X * q, [(-.004, .018), (.012, .018), (.018, .010)], GOLD, b, 6)
    F.rohr(o, d, [(-.090, .020), (-.082, .040), (-.030, .054), (.045, .060), (.060, .068), (.078, .068), (.078, .056), (.050, .050)], HAUPT, b, 22); F.rohr(o, d, [(.034, .001), (.036, .054), (.060, .050), (.070, .026), (.073, .001)], KERN, b, 20)
    for i in range(4): F.rohr(o, d, [(-.066 + .017 * i, .040 + .004 * i), (-.065 + .017 * i, .053 + .003 * i), (-.058 + .017 * i, .053 + .003 * i), (-.057 + .017 * i, .042 + .004 * i)], STAHL, b, 18)
    for x in (-.026, .026): F.schlauch([o + d * .080 + X * x + Z * z for z in (-.056, .056)], (.003, .004), ton(STAHL), 5, GLANZ, S)
    F.schlauch([o + d * .080 + Z * 0 + X * x for x in (-.060, .060)], (.003, .004), ton(STAHL), 5, GLANZ, S); schlaeuche(F, [o - d * .080, (-.400, .115, 1.960), (-.375, .110, 1.880), (-.350, .070, 1.820)], .008, SCHMUCK, b, 4, 1.6)


# ---------------------------------------------------------------- Helme zum Öffnen
def offen(F):
    """Schneidet einem Helm das Gesicht frei: Was davor sitzt, fällt weg, die Schale weicht zurück."""
    ohne(F, lambda m, b, s: abs(m.x) < .100 and m.y < -.076 and m.z < 2.128, lambda m: m.y < -.09 and m.z < 2.20)
    for i, p in enumerate(F.p):
        p = Vector(p)
        if p.z < 2.150 and p.y < -.045 and abs(p.x) < .135: F.p[i] = Vector((p.x, -.045 + (p.y + .045) * .12, p.z))
    return F


def hole(teil, b):
    """Das ganze Teil. Anzüge kommen vollständig, papakai.py nimmt nur die Knochen, die dazugehören."""
    F = T.Bau()
    if (teil, b) in NEU: NEU[teil, b](F); return kraeftig(F)
    return T.baue(teil, b)
