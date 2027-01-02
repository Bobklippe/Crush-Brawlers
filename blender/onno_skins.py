"""Weitere Einzelteile für Onnos Skins: alles aus src/diashow/vorschlaege.ts, was es in onno_teile.py noch nicht gab.

Aufbau wie tilda_skins.py: @neu("Teil", "Buchstabe"), Buchstaben ab I, onno_teile.py exportiert sie mit.
Ruecken und Extra sind eigene Abschnitte ohne A (A heißt: nichts, wie im Spiel). Was hängt, schwingt im Browser (ONNOS_SKINS in src/bild/weich.ts).
Die Laterne liegt in der Hand, der Rücken ist frei: Gepäck beginnt hinter dem Mantel bei y = .235.
"""
from onno_teile import *
import onno_teile as OT

NEU = {}
def neu(teil, b): return lambda f: NEU.__setitem__((teil, b), f) or f
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
WEISS, ROT, ROT2 = farbe("#f4efe4"), farbe("#c8322e"), farbe("#7d1a1e")
KUPFER, KUPFER2 = farbe("#c4683a"), farbe("#6e2f1a")
HOLZ, HOLZ2 = farbe("#b57a42"), farbe("#6f4320")
RAST = {"brust": .75, "bauch": .25}
MP = huelle(MF)
TAU2_ = misch(TAU, TAU2, .8)

# ---------------------------------------------------------------- Neue Knochen
def knochen(name, orte, eltern):
    e = eltern
    for i, (a, b) in enumerate(zip(orte, orte[1:])): GELENKE[f"{name}{i + 1}"] = (tuple(a), tuple(b), e); e = f"{name}{i + 1}"
def haengt(p, name, frei=1.0, eltern="huefte"):
    """Gewicht an einer Kette, `frei` = 0 ganz am Körper, 1 ganz lose."""
    g = O.entlang(p, [f"{name}{i}" for i in range(1, 9) if f"{name}{i}" in GELENKE]); g = {k: v * frei for k, v in g.items() if v * frei > .01}
    if frei < 1: g[eltern] = g.get(eltern, 0) + 1 - frei
    return g
knochen("haenge", [(.088, -.262, .925), (.088, -.272, .835), (.088, -.276, .700)], "huefte")
knochen("anhang", [(0, -.252, 1.165), (0, -.262, 1.095), (0, -.266, .990)], "brust")
OHR = O.am_kopf(E.haut_bei(84, 1.545, .034)) + Vector((0, -.004, 0))
knochen("ohr", [OHR, OHR - Z * .022, OHR - Z * .075], "kopf")
for s_, q_ in (("l", 1), ("m", 0), ("r", -1)):
    knochen("umhang_" + s_, [(q_ * .215, .215 - .06 * abs(q_), 1.450), (q_ * .270, .300 - .07 * abs(q_), 1.250), (q_ * .305, .345 - .08 * abs(q_), 1.040), (q_ * .330, .380 - .08 * abs(q_), .820)], "brust")


# ---------------------------------------------------------------- Kleine Helfer
def je(gew, p): return [gew(q) for q in p] if callable(gew) else gew
def rahmen(p):
    """Zu jedem Punkt einer Bahn Richtung und zwei Querrichtungen, ohne Verdrehen."""
    p = [Vector(q) for q in p]; aus, u = [], None
    for i in range(len(p)):
        t = (p[min(i + 1, len(p) - 1)] - p[max(i - 1, 0)]).normalized()
        if u is None: u = t.cross(X if abs(t.x) < .8 else Z)
        u = (u - t * u.dot(t)).normalized(); aus.append((p[i], u, t.cross(u)))
    return aus
def dicht(p, abstand):
    """Bahn mit gleichmäßigem Abstand der Punkte."""
    q = [Vector(x) for x in catmull([tuple(x) for x in p], 6)]; l = [0]
    for a, b in zip(q, q[1:]): l.append(l[-1] + (b - a).length)
    n = max(3, round(l[-1] / abstand)); aus, i = [], 0
    for k in range(n + 1):
        s = l[-1] * k / n
        while i < len(q) - 2 and l[i + 1] < s: i += 1
        aus.append(q[i].lerp(q[i + 1], min(1, max(0, (s - l[i]) / max(1e-6, l[i + 1] - l[i])))))
    return aus
def tau(F, p, r, gew, c=TAU, c2=TAU2_, seg=5, glatt_=False):
    """Gedrehtes Tau aus drei Kardeelen."""
    Q = rahmen(p if glatt_ else dicht(p, r * 1.15)); W = je(gew, [q for q, _, _ in Q])
    for k in range(3): F.schlauch([q + (u * math.cos(i * .75 + k * 2.094) + v * math.sin(i * .75 + k * 2.094)) * r * .50 for i, (q, u, v) in enumerate(Q)], r * .60, misch(c, c2, .30 * k), seg, MATT, W)
def kettchen(F, p, l, dick, c, gew, c2=None):
    """Feine Gliederkette, jedes zweite Glied quer."""
    for i, (q, u, v) in enumerate(R := rahmen(dicht(p, l * 1.35))):
        t = u.cross(v); s = u if i % 2 else v; F.schlauch([q + t * math.cos(a) * l + s * math.sin(a) * l * .58 for a in (2 * math.pi * k / 10 for k in range(11))], dick, c if i % 2 else (c2 or c), 5, GLANZ, gew(q) if callable(gew) else gew)
def kreis(m, u, v, r, n=20): return [m + (u * math.cos(a) + v * math.sin(a)) * r for a in (2 * math.pi * i / n for i in range(n))]
def reifen(F, m, u, v, r, dick, c, gew, mat=GLANZ, n=24, seg=7): k = kreis(m, u, v, r, n); F.schlauch(k + k[:1], dick, c, seg, mat, gew, quer=tuple(u.cross(v)))
def drehteil(F, m, ri, prof, farben, mat, W, seg=20): stapel(F, Vector(m), Vector(ri).normalized(), prof, farben, mat, W, seg)
def nieten(F, orte, r, c, gew): [F.kugel(p, r, c, 7, 4, GLANZ, gew(p) if callable(gew) else gew) for p in orte]


# ---------------------------------------------------------------- Kopf: entsteht am kleinen Schädel und wird auf Onno gebracht
def am_schaedel(F, bau, art="gesicht"):
    H = Form(); g = {"bart": lambda q: O.bartgewicht(O.am_kopf(q)), "gesicht": K}[art]; bau(H, g); von = len(F.p)
    if art == "bart": E.auf_haut(H)
    if art == "gesicht":
        H.c = [(c[0] * .93, c[1] * .84, c[2] * .78) if i < H.haut and c[0] > .30 and c[0] > c[2] * 1.25 and m == MATT else c for i, (c, m) in enumerate(zip(H.c, H.m))]
        H.w = [{"hals" if k == "brust" else k: x for k, x in w.items()} for w in H.w]
    F.p += [O.am_kopf(q) for q in H.p]; F.c += H.c; F.m += H.m; F.w += H.w; F.f += [tuple(j + von for j in f) for f in H.f]


V = dict(E.GESICHTER["B"])
HT = tuple(a * b for a, b in zip(E.HAUT, (.93, .84, .78)))      # Onnos Hautton, für alles, was nach dem Gesicht dazukommt
AUF = [None]      # legt Punkte auf die Haut des zuletzt gebauten Gesichts
def ort(x, z, ab=.001): return AUF[0](x, z, ab)
AY = -.1405      # so weit vorn liegt das Auge, in der Lidspalte gibt es keine Haut
def seit(az, z, ab=.001):
    """Punkt auf der Haut, von der Seite gesucht: az 0 = vorn, 90 = links."""
    a = E.aussen(az); t = AUF[0].baum.ray_cast(Vector((0, E.MITTE.y, z)) + a, -a); return t[0] + a * ab
def gesicht(F, male=None, **anders):
    def bau(H, g):
        E.GESICHTER["skin"] = {**V, **anders}; AUF[0] = E.gesicht(H, "skin"); del E.GESICHTER["skin"]; H.haut = len(H.p)
        if male: male(H)
    am_schaedel(F, bau)


@neu("Gesicht", "I")
def augenklappe(F):
    """Gewölbte Lederklappe über dem rechten Auge, genähter Rand, Riemen quer über die Stirn."""
    def m(H):
        c1, c2, na = farbe("#4a2a1a"), farbe("#22130e"), farbe("#c99a5a"); mx, mz = -.057, 1.583
        def P(a, r, ab=0.0):
            x = math.cos(a) * .046; z = math.sin(a) * (.037 if math.sin(a) > 0 else .042); q = ort(mx + x, mz + z, .0060); q = Vector((mx, AY - .007, mz)).lerp(q, r); q.y -= .0175 * (1 - r ** 2.6) + ab; return q
        n = 28; w = [2 * math.pi * i / n for i in range(n)]
        H.ringe([[P(a, r) + Y * t for a in w] for r, t in ((.97, .010), (1.03, .004), (1.0, -.002), (.90, -.0010), (.7, 0), (.45, 0), (.2, 0), (.01, 0))], [c2, c2, misch(c1, c2, .5), c1, misch(c1, (1, .8, .6), .05), misch(c1, (1, .8, .6), .10), misch(c1, (1, .8, .6), .12), c1], MATT, K)
        for i in range(22): a = 2 * math.pi * i / 22; H.schlauch([P(a - .07, .84, .0014), P(a + .07, .84, .0014)], .0013, na, 4, MATT, K)
        for l in (((-12, 1.612, .012), (-2, 1.632, .004), (14, 1.652, .004), (38, 1.668, .004), (70, 1.672, .006), (100, 1.668, .010)), ((-33, 1.603, .010), (-50, 1.622, .010), (-74, 1.640, .008), (-100, 1.652, .010))):
            H.wurst([E.haut_bei(*q) for q in l], (.0062, .0022), c2, 8, 4, MATT, K, quer=(0, 0, 1), eck=3)
    gesicht(F, m)


@neu("Gesicht", "J")
def ankertattoo(F):
    """Kleiner verblasster Anker neben dem Auge, mit Tau."""
    def m(H):
        blau = misch(farbe("#1f3f5c"), HT, .16); az, z0, g = 57, 1.592, .031
        P = lambda x, z, ab=.0009: seit(az + math.degrees(x * g / .135), z0 + z * g, ab)
        def zug(l, b):
            q = catmull([(*x, 0) for x in l], 5); q = [P(a, c) for a, c, _ in q]; H.schlauch(q, [(b * max(.25, min(1, 5 * min(i, len(q) - 1 - i) / len(q))), .0009) for i in range(len(q))], blau, 6, MATT, K, quer=tuple((q[-1] - q[0]).cross(E.aussen(az)) if (q[-1] - q[0]).length > .01 else Z))
        zug([(0, .60), (0, 0), (0, -.86)], .0028); zug([(-.36, .38), (0, .41), (.36, .38)], .0024); zug([(math.sin(a) * .17, .77 + math.cos(a) * .17) for a in (2 * math.pi * i / 8 for i in range(9))], .0016)
        for s in (1, -1): zug([(0, -.88), (s * .38, -.76), (s * .66, -.44), (s * .74, -.10)], .0026); zug([(s * .94, -.36), (s * .74, -.10), (s * .52, -.38)], .0022)
        zug([(.10, .92), (.42, .62), (.10, .20), (-.32, -.14), (.05, -.50), (.36, -.52)], .0013)
    gesicht(F, m)


@neu("Gesicht", "K")
def weisse_brauen(F):
    """Mächtige weiße Brauen, die über die Augen hängen und außen abstehen."""
    alt = E.GRAU; E.GRAU = [farbe(h) for h in ("#b4b8bd", "#dcdedd", "#f6f3ec", "#ffffff")]
    def m(H):
        v0 = len(H.p); B_ = E.Baart(H, 11, {"braue.L": 1})
        for i in range(24):
            t = i / 23; x = .016 + .094 * t; z = 1.615 + .030 * math.sin(math.pi * min(1, .15 + t * .75)); l = .026 + .030 * t; auf = .9 - .9 * t + B_.r.uniform(-.25, .25)
            z -= .026; a = ort(x, z, .005); e = ort(min(.130, x + l * .62), z + .020 * auf - .010 * t, .015 + .010 * B_.r.random()); B_.straehne([a, a.lerp(e, .4) + Vector((0, -.010, .010)), e + Vector((.004 * t, 0, .004)), e + Vector((.010 * t, -.001, -.006 * t))], .0066, .0050, 8, (.15, 1.0), (0, 0, 1), streu=B_.r.uniform(-.15, .1), spitz=.65)
        H.spiegeln(v0, len(H.p))
    try: gesicht(F, m, kahlbraue=True)
    finally: E.GRAU = alt


@neu("Gesicht", "L")
def brille(F):
    """Runde Messingbrille, sitzt etwas tief auf der Nase."""
    def m(H):
        c, c2 = GOLD, GOLD2; r = .0415
        for s in (1, -1):
            o = Vector((s * .0565, AY - .026, 1.578)); u = Vector((1, s * .16, 0)).normalized(); v = Vector((0, .05, 1)).normalized(); n = u.cross(v)
            reifen(H, o, u, v, r, (.0032, .0042), c, K, GLANZ, 32, 8); reifen(H, o + n * .002, u, v, r - .0035, .0012, c2, K, GLANZ, 32, 5)
            for d in (-.010, .004): a, b = o + u * (d - .016) + v * (-.004 if d < 0 else -.012), o + u * (d + .006) + v * (.024 if d < 0 else .016); H.schlauch([a, a.lerp(b, .5), b], [(.0004, .0004), (.0018, .0005), (.0004, .0004)], WEISS, 5, LICHT, K)      # Glanz auf dem Glas
            g = o + u * s * (r + .002); H.kugel(g, (.0050, .0045, .0065), c2, 8, 5, GLANZ, K); H.wurst([g, seit(s * 62, 1.592, .012), seit(s * 76, 1.598, .010), E.haut_bei(s * 104, 1.590, .008)], (.0026, .0034), c, 6, 4, GLANZ, K)
            H.kugel(ort(s * .017, 1.574, .003), (.0035, .0045, .0065), misch(c, WEISS, .3), 8, 5, GLANZ, K)
        q = lambda s: Vector((s * .0165, AY - .029, 1.588)); H.wurst([q(-1), ort(-.008, 1.597, .005) + Z * .004, ort(0, 1.598, .006) + Z * .006, ort(.008, 1.597, .005) + Z * .004, q(1)], (.0030, .0034), c, 6, 4, GLANZ, K)
    gesicht(F, m)


@neu("Gesicht", "M")
def windwangen(F):
    """Wangen, Nase und Augenränder vom Wind gerötet, dazu feine Äderchen."""
    def m(H):
        rot = farbe("#c8362c")
        for i in range(H.haut):
            p, c = H.p[i], H.c[i]
            if H.m[i] != MATT or p.y > -.05 or not (c[0] > .30 and c[0] > c[2] * 1.25): continue
            s = .78 * math.exp(-((abs(p.x) - .080) / .032) ** 2 - ((p.z - 1.541) / .024) ** 2) + .62 * math.exp(-(p.x / .020) ** 2 - ((p.z - 1.537) / .017) ** 2) + .25 * math.exp(-((abs(p.x) - .055) / .05) ** 2 - ((p.z - 1.700) / .02) ** 2)
            H.c[i] = misch(c, rot, min(.72, s))
        r = random.Random(5); v0 = len(H.p)
        for i in range(13):
            x, z, w = .080 + r.uniform(-.022, .024), 1.541 + r.uniform(-.013, .013), r.uniform(-.7, .7); q = [ort(x + d * math.cos(w), z + d * math.sin(w) + r.uniform(-.001, .001), .0004) for d in (0, .004, .008, .012)]
            H.schlauch(q, [(.0003, .0004), (.0009, .0005), (.0008, .0005), (.0002, .0003)], misch(HT, farbe("#a02226"), .72), 4, MATT, K, quer=(0, 0, 1))
        H.spiegeln(v0, len(H.p))
    gesicht(F, m)


# ---------------------------------------------------------------- Bärte
def vor(az, a, b): return a + b * (1 - math.cos(math.radians(az)))
def bart(f): return lambda F: am_schaedel(F, lambda H, g: f(H, g), "bart")


@neu("Bart", "I")
@bart
def zwei_zoepfe(F, gew):
    """Kräftiger Bart, am Kinn geteilt und zu zwei Zöpfen geflochten, mit Kupferringen."""
    H = E.Baart(F, 17, gew)
    def kurve(az):
        a, q, s = E.aussen(az), abs(az), (1 if az >= 0 else -1); eng, mitte = E.glatt(80, 46, q), E.glatt(0, 13, q); lang = E.linie(q, (0, 1.400), (14, 1.362), (48, 1.374), (72, 1.420), (100, 1.500))
        frei = Vector((a.x * .125, vor(az, -.140, .12), lang)); zopf = Vector((s * .052 * mitte + a.x * .020, -.182, 1.362 + .045 * (1 - mitte)))
        return E.ansatz(az), E.haut_bei(az, 1.468) + a * .038 + Vector((0, -.010, -.004)), Vector((a.x * (.150 - .040 * eng), vor(az, -.180, .150), 1.410 + .02 * (1 - eng))), frei.lerp(zopf, eng)
    H.flaeche(-100, 100, 84, 12, kurve, .032, .0032, (.16, .80), .008); H.darueber(-95, 95, 44, kurve, .0098, .0058, .006, (.80, .99), .004, .002, (.26, .94))
    for s in (1, -1):
        L = [(s * .054, -.184, 1.352), (s * .064, -.192, 1.305), (s * .069, -.196, 1.255), (s * .068, -.194, 1.205)]; E.ringlein(H, L[0], .027, gew, .024); E.flechte(H, L, .031, 8, gew); E.ringlein(H, (s * .068, -.194, 1.192), .0190, gew, .018)
        H.faecher([(s * .068 - .010, -.194, 1.188), (s * .068 - .017, -.197, 1.168), (s * .066 - .015, -.196, 1.150), (s * .064 - .006, -.194, 1.126)], [(s * .068 + .010, -.194, 1.188), (s * .068 + .017, -.197, 1.168), (s * .066 + .015, -.196, 1.150), (s * .064 + .006, -.194, 1.122)], 7, .0070, .0062, .003, hell=(.55, 1), quer=(1, .2, 0))
    E.schnauzer(H, (((.074, -.180, 1.518), (.102, -.172, 1.430)), ((.052, -.186, 1.476), (.088, -.178, 1.416))), .0088, 12)


def jakobsmuschel(F, p, n, r, c, c2, g, dreh=0.0):
    """Fächermuschel: gewölbt, mit Rippen und kleinen Ohren am Schloss."""
    n = n.normalized(); q = Z.cross(n).normalized(); h = n.cross(q); q, h = q * math.cos(dreh) + h * math.sin(dreh), h * math.cos(dreh) - q * math.sin(dreh)
    def P(u, v): a = (u - .5) * 2.5; rip = .5 + .5 * math.cos(u * 2 * math.pi * 7); l = r * 1.7 * v * (1 + .05 * rip * v); return p + (q * math.sin(a) - h * math.cos(a)) * l + h * r * .85 + n * (r * (.10 + .52 * math.sin(math.pi * min(1, v * .88 + .06))) * (1 - .55 * abs(2 * u - 1) ** 2) + r * .10 * rip * v)
    F.tuch(P, lambda u, v: misch(misch(c, c2, .75 * (.5 - .5 * math.cos(u * 2 * math.pi * 7))), WEISS, .5 if .60 < v < .72 else .15 * v), 28, 8, r * .12, MATT, lambda u, v: g)
    F.schlauch([p + h * r * .86 - q * r * .52 + n * r * .16, p + h * r * .92 + n * r * .24, p + h * r * .86 + q * r * .52 + n * r * .16], [(r * .10, r * .06), (r * .17, r * .10), (r * .10, r * .06)], c2, 7, MATT, g, quer=tuple(h), eck=2.6)


def schneckenhaus(F, p, n, r, c, c2, g, dreh=0.0):
    n = n.normalized(); q = Z.cross(n).normalized(); h = n.cross(q); m = 40
    F.schlauch([p + (q * math.cos(a + dreh) + h * math.sin(a + dreh)) * r * .72 * (1 - i / m) ** 1.15 + n * r * (.25 + .85 * (i / m) ** 1.3) for i, a in enumerate(i * .42 for i in range(m + 1))], [r * (.40 * (1 - i / m) ** 1.05 + .05) for i in range(m + 1)], [misch(c, c2, .5 + .5 * math.sin(i * 1.3)) for i in range(m + 1)], 9, MATT, g)


def seestern(F, p, n, r, c, g, dreh=0.0):
    n = n.normalized(); q = Z.cross(n).normalized(); h = n.cross(q)
    for k in range(5):
        a = dreh + 2 * math.pi * k / 5; d = q * math.sin(a) + h * math.cos(a); F.wurst([p + n * r * .20, p + d * r * .5 + n * r * .20, p + d * r + n * r * .05], [(r * .30, r * .24), (r * .22, r * .18), (r * .07, r * .06)], c, 8, 3, MATT, g, quer=tuple(n.cross(d)))
        for t in (.25, .50, .75): F.kugel(p + d * r * t + n * r * (.42 - .22 * t), r * .055, misch(c, WEISS, .65), 5, 3, MATT, g)


@neu("Bart", "J")
@bart
def muschelbart(F, gew):
    """Langer Vollbart, in dem sich Muscheln, Schneckenhäuser und ein Seestern verfangen haben."""
    H = E.Baart(F, 23, gew)
    def kurve(az):
        a = E.aussen(az); lang = E.linie(abs(az), (0, 1.215), (22, 1.235), (45, 1.305), (70, 1.395), (100, 1.50))
        return E.ansatz(az), E.haut_bei(az, 1.47) + a * .040 + Vector((0, -.012 * (1 - abs(az) / 100), -.012)), Vector((a.x * .152, vor(az, -.170, .150), lang + .10)), Vector((a.x * .098, vor(az, -.192, .10), lang))
    H.flaeche(-100, 100, 84, 13, kurve, .034, .0030, (.18, .86), .016, .006); H.darueber(-92, 92, 46, kurve, .0100, .0060, .006, (.62, 1.03), .006, .005, (.30, .98))
    E.schnauzer(H, (((.066, -.178, 1.528), (.104, -.140, 1.492)), ((.050, -.178, 1.468), (.074, -.158, 1.442))), .0092, 12, welle=.002)
    rosa, rosa2, creme, braun = farbe("#ee7a62"), farbe("#a83a36"), farbe("#f0c078"), farbe("#8a4a20")
    for art, az, t, r, dreh, c, c2 in (("m", -20, .50, .0190, .25, rosa, rosa2), ("s", 17, .42, .0165, .4, creme, braun), ("m", 30, .70, .0150, -.35, creme, farbe("#d59a4c")), ("st", 2, .74, .0215, .2, farbe("#e8713a"), None), ("s", -40, .72, .0135, 2.0, farbe("#7cc4be"), farbe("#1f6a70")), ("m", 50, .46, .0130, -.5, farbe("#7fb0d8"), farbe("#2c5a88")), ("m", -8, .93, .0125, .1, creme, rosa2)):
        p = bez([Vector(x) for x in kurve(az)], 21)[round(t * 20)]; n = E.aussen(az); g = gew(p); p = p + n * .013; r *= 1.55
        if art == "m": jakobsmuschel(F, p, n, r, c, c2, g, dreh)
        elif art == "s": schneckenhaus(F, p, n, r, c, c2, g, dreh)
        else: seestern(F, p, n, r, c, g, dreh)


@neu("Bart", "K")
@bart
def windbart(F, gew):
    """Langer Bart, den der Wind zu seiner linken Seite trägt, mit losen Strähnen an der Spitze."""
    H = E.Baart(F, 31, gew)
    def kurve(az):
        a, q = E.aussen(az), abs(az); lang = E.linie(q, (0, 1.235), (24, 1.250), (46, 1.315), (70, 1.400), (100, 1.500)); weg = E.glatt(104, 40, q); hoch = .055 * E.glatt(-40, 60, az) * weg
        return E.ansatz(az), E.haut_bei(az, 1.47) + a * .040 + Vector((.012 * weg, -.012, -.010)), Vector((a.x * .140 + .062 * weg, vor(az, -.182, .150), lang + .105 + hoch * .3)), Vector((a.x * .070 + .172 * weg, vor(az, -.196, .115), lang + .015 + hoch))
    H.flaeche(-100, 100, 84, 14, kurve, .034, .0036, (.14, .84), .034, .010); H.darueber(-96, 96, 64, kurve, .0098, .0060, .008, (.62, 1.32), .010, .010, (.22, .98))
    H.faecher([(.060, -.205, 1.300), (.110, -.215, 1.275), (.165, -.205, 1.290), (.225, -.185, 1.325)], [(.050, -.200, 1.265), (.105, -.212, 1.225), (.155, -.200, 1.225), (.215, -.180, 1.245)], 6, .0085, .0055, .010, hell=(.5, 1), welle=.012, quer=(0, 0, 1))
    for s, sp in ((1, ((.075, -.182, 1.520), (.132, -.150, 1.520), (.056, -.186, 1.470), (.118, -.160, 1.470))), (-1, ((-.050, -.186, 1.516), (-.066, -.172, 1.470), (-.036, -.190, 1.466), (-.030, -.196, 1.432)))):
        H.faecher([(s * .003, -.172, 1.522), (s * .024, -.196, 1.526), *sp[:2]], [(s * .003, -.172, 1.507), (s * .020, -.190, 1.496), *sp[2:]], 12, .0092, .007, .003, hell=(.38, .98), quer=(0, 0, 1), gew=K, welle=.005)


@neu("Bart", "L")
@bart
def zwirbelbart(F, gew):
    """Großer gewachster Schnauzer mit eingerollten Spitzen, dazu ein kurzer spitzer Kinnbart. Die Wangen sind rasiert."""
    H = E.Baart(F, 41, gew)
    def kurve(az):
        a = E.aussen(az); q = abs(az) / 30; lang = 1.356 + .066 * q ** 1.5
        return E.haut_bei(az, 1.468 - .010 * q, -.004), E.haut_bei(az, 1.450, .016), Vector((a.x * .110, vor(az, -.176, .10), lang + .035)), Vector((a.x * .030, vor(az, -.184, .10), lang))
    H.flaeche(-30, 30, 40, 11, kurve, .026, .0024, (.18, .86), .008); H.darueber(-28, 28, 26, kurve, .0070, .0045, .004, (.75, 1.06), .003, .002, (.30, .96))
    H.faecher([(-.007, -.150, 1.474), (-.007, -.160, 1.468), (-.006, -.164, 1.460), (-.004, -.166, 1.452)], [(.007, -.150, 1.474), (.007, -.160, 1.468), (.006, -.164, 1.460), (.004, -.166, 1.452)], 5, .0050, .0040, .001, hell=(.3, .8), quer=(1, 0, 0), gew=K)
    for s in (1, -1):
        L = [Vector((s * x, y, z)) for x, y, z in ((.002, -.176, 1.516), (.030, -.200, 1.512), (.066, -.196, 1.490), (.108, -.172, 1.484), (.146, -.150, 1.506), (.160, -.142, 1.540), (.146, -.146, 1.566), (.124, -.154, 1.562), (.118, -.156, 1.542), (.131, -.152, 1.532), (.138, -.150, 1.543))]
        Q = [Vector(q) for q in catmull([tuple(q) for q in L], 5)]; n = len(Q) - 1; prof = [.0195 * min(1, .55 + 2.2 * i / n) * (1 - i / n) ** .72 + .0022 for i in range(n + 1)]; r = random.Random(9 + s)
        F.schlauch(Q, [p * .82 for p in prof], [E.ton(.30 + .4 * i / n) for i in range(n + 1)], 9, MATT, K)
        for k in range(11):      # feine gewachste Strähnen laufen mit leichtem Drall mit
            w0 = 2 * math.pi * k / 11; st = r.uniform(-.13, .13); R = rahmen(Q)
            F.schlauch([q + (u * math.cos(w0 + i * .055) + v * math.sin(w0 + i * .055)) * prof[i] * .78 for i, (q, u, v) in enumerate(R)], [(p * .34, p * .26) for p in prof], [E.ton(.36 + .55 * i / n + st) for i in range(n + 1)], 5, MATT, K)


# ---------------------------------------------------------------- Kopfschmuck
@neu("Kopfschmuck", "I")
def taucherhelm(F):
    """Alter Taucherhelm aus Kupfer. Das runde Fenster ist nach oben geklappt, der Bart fällt über den Rand."""
    m = Vector((0, .022, 1.715)); fz = 1.690; rf = .163
    def schale(d):
        r = math.hypot(d.x, d.y); e = 3.0 if d.z < 0 else 2.15; b = .235 if d.z < 0 else .262
        return m + d * ((r / .268) ** e + (abs(d.z) / b) ** e) ** (-1 / e)
    # Punkte in Ringen um die Blickachse, von der Fensteröffnung bis zum Hinterkopf
    n = 48; th0 = math.radians(40)
    def P(i, j, m_=22): th = th0 + (math.pi - th0) * (i / m_); a = 2 * math.pi * j / n; q = schale(Vector((math.sin(th) * math.cos(a), -math.cos(th), math.sin(th) * math.sin(a)))); q.z = max(q.z, 1.500); return q
    alt = lambda q: misch(misch(KUPFER, farbe("#e59a62"), .5 * E.glatt(1.80, 1.96, q.z)), misch(KUPFER2, PATINA2, .6), .55 * E.glatt(1.60, 1.50, q.z) + .22 * max(0, math.sin(q.x * 31 + q.z * 23) * math.sin(q.y * 27 + 1)))
    R = [[P(i, j) for j in range(n)] for i in range(23)]; R[-1] = [q.lerp(sum(R[-1], Vector()) / n, 0) for q in R[-1]]
    F.ringe(R, [alt(q) for r in R for q in r], GLANZ, K, deckel=(False, True)); innen = [[m + (q - m) * .955 for q in r] for r in R[:9]]; F.ringe([list(reversed(r)) for r in innen], KUPFER2, MATT, K, deckel=(False, False))
    # Fensterrahmen: ein Rohrstutzen, oben tief, unten flach, damit der Bart darüber fällt
    def ring(r, tief):
        aus = []
        for j in range(n): a = 2 * math.pi * j / n; o = E.glatt(-1, .5, math.sin(a)); y0 = P(0, j).y; aus.append(Vector((math.cos(a) * r, y0 + (.030 - (.060 + .045 * o) * tief), fz + math.sin(a) * r)))
        return aus
    F.ringe([ring(rf - .010, 0), ring(rf + .012, 0), ring(rf + .012, .72), ring(rf + .026, .76), ring(rf + .026, .98), ring(rf + .018, 1.04), ring(rf - .004, 1.04), ring(rf - .010, .98), ring(rf - .010, 0)], [KUPFER2, KUPFER, KUPFER, GOLD2, GOLD, GOLD, GOLD, GOLD2, KUPFER2], GLANZ, K, deckel=(False, False))
    vorn = ring(rf + .019, 1.05); nieten(F, vorn[2::6], .0085, GOLD2, K)
    # Hochgeklapptes Fenster mit Gitter
    sch = Vector((0, vorn[n // 4].y + .010, fz + rf + .020)); h = Vector((0, -.50, .866)).normalized(); o = sch + h * (.150); nn = X.cross(h).normalized()
    F.schlauch([sch - X * .045, sch + X * .045], .0125, GOLD2, 10, GLANZ, K); [F.kugel(sch + X * s * .047, .0140, GOLD, 9, 6, GLANZ, K) for s in (1, -1)]
    K_ = lambda r, t: kreis(o + nn * t, X, h, r, 32); F.ringe([K_(.118, -.012), K_(.142, -.012), K_(.146, -.004), K_(.146, .008), K_(.138, .014), K_(.118, .012), K_(.118, -.012)], [GOLD2, GOLD, GOLD, GOLD, GOLD, GOLD2, GOLD2], GLANZ, K, deckel=(False, False))
    F.ringe([K_(.120, -.006), K_(.120, .002), K_(.060, .008), K_(.003, .010)], [farbe("#1c5560"), farbe("#2f8a92"), farbe("#6fc4c2"), farbe("#c9f2ea")], GLANZ, K)
    for k in (-1, 0, 1):
        l = math.sqrt(.122 ** 2 - (.052 * k) ** 2)
        for t in (1, -1): F.schlauch([o + X * .052 * k - h * l + nn * .016 * t, o + X * .052 * k + nn * .022 * t, o + X * .052 * k + h * l + nn * .016 * t], .0058, GOLD, 6, GLANZ, K); F.schlauch([o + h * .052 * k - X * l + nn * .016 * t, o + h * .052 * k + nn * .024 * t, o + h * .052 * k + X * l + nn * .016 * t], .0058, GOLD, 6, GLANZ, K)
    # Seitenfenster mit Gitter
    for s in (1, -1):
        d = Vector((s, .10, .10)).normalized(); o = schale(d) - d * .010; u = Z.cross(d).normalized(); v = d.cross(u); C_ = lambda r, t: kreis(o + d * t, u, v, r, 22)
        F.ringe([C_(.072, -.02), C_(.074, .014), C_(.070, .026), C_(.056, .026), C_(.054, .016), C_(.030, .020), C_(.002, .022)], [KUPFER2, GOLD, GOLD, GOLD2, farbe("#1c5560"), farbe("#2f8a92"), farbe("#8fd8d2")], GLANZ, K)
        for w in (0, math.pi / 2): e = u * math.cos(w) + v * math.sin(w); F.schlauch([o - e * .062 + d * .026, o + d * .036, o + e * .062 + d * .026], .0052, GOLD, 6, GLANZ, K)
        nieten(F, [o + d * .024 + (u * math.cos(a) + v * math.sin(a)) * .064 for a in (math.pi / 4 + math.pi * i / 2 for i in range(4))], .0062, GOLD2, K)
    # Halsring mit Flügelmuttern, Ventil und Schlauchanschluss
    oval_ = lambda r, z: [Vector((math.cos(a) * r, m.y + math.sin(a) * r * (.97 if math.sin(a) > 0 else .90), z)) for a in (2 * math.pi * i / 40 for i in range(40))]
    F.ringe([oval_(.205, 1.492), oval_(.250, 1.490), oval_(.258, 1.498), oval_(.258, 1.516), oval_(.250, 1.524), oval_(.226, 1.528)], [KUPFER2, GOLD2, GOLD, GOLD, GOLD2, KUPFER2], GLANZ, K)
    for i in range(8):
        a = math.radians(-22 + 224 * i / 7); q = Vector((math.cos(a) * .242, m.y + math.sin(a) * .234, 1.528)); t = Vector((-math.sin(a), math.cos(a), 0)); F.schlauch([q, q + Z * .016], .0075, GOLD2, 8, GLANZ, K); F.schlauch([q + Z * .014 - t * .016, q + Z * .009, q + Z * .014 + t * .016], [(.007, .004), (.006, .005), (.007, .004)], GOLD, 7, GLANZ, K, quer=(0, 0, 1))
    top = schale(Vector((0, .25, .97)).normalized()); drehteil(F, top, (0, .25, .97), [(-.01, .040), (.006, .040), (.010, .026), (.028, .026), (.030, .034), (.040, .034), (.046, .020)], [KUPFER2, GOLD, GOLD2, GOLD2, GOLD, GOLD, GOLD], GLANZ, K, 16)
    b = schale(Vector((-.55, .80, -.10)).normalized()); d = Vector((-.55, .80, .10)).normalized(); drehteil(F, b, d, [(-.02, .034), (.014, .034), (.016, .026), (.040, .026), (.042, .032), (.056, .032), (.058, .018)], [KUPFER2, GOLD, GOLD2, GOLD2, GOLD, GOLD, DUNKEL], GLANZ, K, 14)


@neu("Kopfschmuck", "J")
def oelkapuze(F):
    """Schwere Kapuze aus geölter Wolle, dicker Wulst am Gesicht, kurzer Kragen über den Schultern, hinten ein Zipfel."""
    c1, c2, inn = farbe("#3f6d6a"), farbe("#1e3a3d"), farbe("#5a3a22")
    form = [(1.492, .318, .236, .012, 34), (1.512, .300, .236, .014, 37), (1.535, .262, .234, .016, 42), (1.565, .240, .232, .016, 47), (1.62, .236, .238, .016, 51), (1.70, .240, .246, .014, 53), (1.78, .238, .244, .014, 50), (1.835, .226, .236, .016, 42), (1.875, .200, .218, .022, 27), (1.905, .170, .192, .032, 9), (1.935, .130, .150, .052, 1), (1.962, .082, .095, .086, 1), (1.975, .034, .040, .120, 1), (1.974, .004, .004, .136, 1)]
    gew = lambda z: {"kopf": E.glatt(1.505, 1.60, z), "brust": 1 - E.glatt(1.505, 1.60, z)} if z < 1.60 else K; fal = lambda w, z: .020 * math.sin(w * 9 + z * 8) * E.glatt(1.66, 1.52, z) + .014 * math.sin(z * 62 + 2 * math.cos(w * 2)) * E.glatt(.2, .9, math.sin(w)) * E.glatt(1.50, 1.60, z) * E.glatt(1.86, 1.72, z)
    strick = lambda w, z: .5 + .5 * math.sin(w * 38) * math.sin(z * 210)
    offen(F, form, lambda w, z, t: misch(misch(c1, c2, .10 + .42 * strick(w, z) + .35 * max(0, -math.sin(w * 9 + z * 8)) * E.glatt(1.66, 1.52, z)), farbe("#8fb8a8"), .16 * E.glatt(1.80, 1.93, z)), inn, gew, fal, .016, 2.2, 4, 76)
    # Wulst rund um das Gesicht, folgt der offenen Kante
    Q = weich(form, 4); kante = []
    for s in (1, -1):
        k = [];
        for z, rx, ry, cy, o in Q:
            if o < 4 or z < 1.50: continue
            a = math.radians(-90 + s * o); x, y = ecke(a, 2.2); k.append(Vector((x * rx, cy + y * ry - .004, z)))
        kante.append(k)
    p = dicht([tuple(q) for q in kante[0][::4]] + [tuple((kante[0][-1] + kante[1][-1]) / 2 + Vector((0, -.006, .004)))] + [tuple(q) for q in kante[1][::4][::-1]], .014)
    F.schlauch(p, .0185, [misch(c1, c2, .15 + .55 * (i % 2)) for i in range(len(p))], 10, MATT, [gew(q.z) for q in p])
    # Saum des Kragens und Kordel mit Holzperlen
    s_ = [auf(form, -90 + 35 + 290 * i / 40, 1.494, .002)[0] for i in range(41)]; F.schlauch(s_, .012, TAU, 7, MATT, {"brust": 1})
    # Langer Zipfel, der hinten herunterhängt, und die grob genähte Naht darunter: So bleibt es auch von hinten eine Kapuze
    zi = bez([Vector((0, .150, 1.925)), Vector((0, .330, 1.965)), Vector((.030, .420, 1.800)), Vector((.055, .372, 1.600))], 15)
    F.schlauch(zi, [(.118 * (1 - i / 14) ** .8 + .016, .092 * (1 - i / 14) ** .8 + .016) for i in range(15)], [misch(c1, c2, .15 + .5 * (i % 2)) for i in range(15)], 18, MATT, K, quer=(1, 0, 0))
    tau(F, [zi[-2] + Vector((math.cos(a) * .030, math.sin(a) * .030, 0)) for a in (2 * math.pi * i / 10 for i in range(11))], .0075, K)
    for i in range(9): a = 2 * math.pi * i / 9; F.schlauch([zi[-1], zi[-1] + Vector((math.cos(a) * .018, math.sin(a) * .018, -.030)), zi[-1] + Vector((math.cos(a) * .024, math.sin(a) * .024, -.078))], [.008, .010, .005], TAU, 6, MATT, K)
    for i in range(9):
        z = 1.545 + .030 * i; q = auf(form, 90, z, .006)[0]; g = gew(z); F.schlauch([q + Vector((-.020, 0, .006)), q + Vector((0, .006, 0)), q + Vector((.020, 0, -.006))], .0045, TAU, 6, MATT, g)
    for s in (1, -1): a = kante[0 if s > 0 else 1][5]; q = [a, a + Vector((s * .004, -.026, -.030)), a + Vector((s * .010, -.030, -.100))]; tau(F, q, .0062, BR); F.kugel(q[-1] - Z * .012, (.013, .013, .016), HOLZ, 10, 7, GLANZ, BR); F.schlauch([q[-1] - Z * .026, q[-1] - Z * .050], [.007, .010], TAU, 6, MATT, BR)


# ---------------------------------------------------------------- Oberteile
AERMEL = [.050, .088, .112, .126, .130, .122, .106, .104, .114, .121, .106]


@neu("Oberteil", "I")
def oelmantel(F):
    """Schwerer dunkler Ölmantel, halb geschlossen mit Holzknebeln an Tauschlaufen, Schulterkoller und tiefen Taschen."""
    c1, c2, fu = farbe("#33505c"), farbe("#152733"), farbe("#b06a24"); hell = farbe("#7fa3a8"); strickrumpf(F, CREME, farbe("#a8906a")); kragen(F, CREME, farbe("#a8906a"))
    enge = [(.425, 26), (.93, 17), (1.02, 13), (1.30, 15), (1.385, 26), (1.485, 50)]
    def oeff(z): return next(a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]) for a, b in zip(enge, enge[1:]) if z <= b[0] + 1e-6)
    form = [(z, rx + .004, ry + .004, cy, oeff(z)) for z, rx, ry, cy, _ in MF]; fal = lambda a, z: .048 * math.sin(a * 6 + .4) * E.glatt(.90, .48, z)
    glanz = lambda a, z: .30 * max(0, math.sin(a * 6 + .4)) ** 3 * E.glatt(.92, .60, z) + .16 * max(0, math.sin(a * 3 + z * 9)) ** 6
    P = jacke(F, form, [.425, .445, .50, .58, .66, .74, .83, .93, 1.02, 1.12, 1.22, 1.30, 1.36, 1.41, 1.45, 1.485], lambda a, z: misch(misch(misch(c1, c2, .15 + .6 * max(0, -math.sin(a * 6 + .4)) * E.glatt(.92, .55, z)), hell, glanz(a, z)), c2, .6 * (z < .45)), fu, fal, schoss, 44)
    for s in (1, -1):
        k = lambda z, d: -90 + s * (P.offen(z) + d); linie(F, P, [(k(z, 1.2), z, .002) for z in (.43, .52, .62, .72, .83, .93, 1.03, 1.14, 1.24, 1.32, 1.38, 1.43)], (.010, .006), c2, schoss)
        # Tasche mit Klappe
        w = -90 + s * 62; T_ = lambda u, v, h=0.0: P(w + (u - .5) * 34, .745 + .125 * v, .010 + .010 * math.sin(math.pi * u) + h); g = lambda u, v: schoss(T_(u, v))
        F.tuch(T_, lambda u, v: misch(c1, c2, .55 if min(u, 1 - u, v) < .1 else .1), 10, 7, .018, MATT, g); F.tuch(lambda u, v: T_(-.05 + 1.1 * u, .74 + .36 * v, .012), lambda u, v: misch(misch(c1, c2, .35), hell, .12 if v < .2 else 0), 10, 3, .012, MATT, lambda u, v: g(u, .8))
        p = T_(.5, .84, .028); q = (T_(.7, .84) - T_(.3, .84)).normalized(); F.wurst([p - q * .022, p - q * .010, p + q * .010, p + q * .022], [.0045, .0085, .0085, .0045], HOLZ, 8, 3, GLANZ, schoss(p))
    # Knebel: links Tauschlaufe, rechts Holz an kurzer Schnur, dazu Lederflicken
    for z in (.985, 1.085, 1.185, 1.285):
        o = P.offen(z); q = lambda d, h: P(-90 + d, z, h); G_ = RG(z)
        for s in (1, -1):
            a = q(s * (o + 15), .006); n = (q(s * (o + 15), .03) - q(s * (o + 15), 0)).normalized(); M = Matrix((Z.cross(n).normalized(), n, Z)).transposed(); F.kasten(a, (.040, .010, .046), LEDER, .006, MATT, G_, M); nieten(F, [a + n * .006 + Z * d for d in (-.014, .014)], .0045, GOLD, G_)
            for dz in (.009, -.009): tau(F, [q(s * (o + 13), .014) + Z * dz, q(s * (o + 4), .022) + Z * dz, q(s * 3, .030) + Z * dz * .8], .0052, G_)
        m = q(0, .036); F.wurst([m - X * .046, m - X * .034, m, m + X * .034, m + X * .046], [.0070, .0125, .0150, .0125, .0070], [HOLZ2, HOLZ, misch(HOLZ, WEISS, .12), HOLZ, HOLZ2], 10, 4, GLANZ, G_); F.schlauch([m - X * .006, m + X * .006], .0172, TAU2_, 10, MATT, G_)
    # Schulterkoller, zweite Lage Öltuch
    kf = [(1.270, .304, .243, -.006, 24), (1.285, .305, .241, -.005, 23), (1.33, .299, .226, -.002, 25), (1.385, .287, .212, .002, 30), (1.425, .262, .197, .004, 37), (1.460, .218, .172, .004, 46)]
    offen(F, kf, lambda w, z, t: misch(misch(c1, c2, .30 if z < 1.283 else 0), hell, .10 + .14 * max(0, math.sin(w * 5)) ** 3), c2, RG, None, .010, 2.4, 2, 40)
    for w in range(-60, 241, 20): p, n = auf(kf, w, 1.290, .003, 2.4); q = Z.cross(n).normalized(); F.schlauch([p - q * .022, p + q * .022], (.0022, .0018), hell, 4, MATT, BR)
    KG = {"brust": .8, "hals": .2}      # Kragen, hochgestellt
    kr = [(1.450, .188, 38), (1.505, .204, 42), (1.565, .226, 50), (1.578, .222, 51), (1.566, .208, 50), (1.505, .184, 42), (1.450, .168, 38)]; F.ringe([[(math.cos(a) * r, .012 + math.sin(a) * r * .88, z + .016 * math.sin(a)) for a in (math.radians(-90 + o + (360 - 2 * o) * j / 27) for j in range(28))] for z, r, o in kr], [c2, c1, c1, misch(c1, hell, .4), fu, fu, fu], MATT, KG, deckel=(False, False))
    v0 = len(F.p); fa = lambda w, t: math.sin(t * 40 + math.cos(w) * 1.5) * E.glatt(.45, .6, t) * E.glatt(.92, .75, t)
    aermel(F, AERMEL, lambda w, t: misch(misch(c1, c2, .10 + .55 * max(0, -fa(w, t))), hell, .28 * max(0, fa(w, t)) ** 2 + .10 * max(0, math.cos(w - 2)) ** 4), lambda w, t: .034 * fa(w, t), 3, 24)
    rohr(F, [A + Vector((-.060, 0, .036)), A + Vector((-.020, 0, .020)), A + R1 * .12, A + R1 * .34, A + R1 * .37], [.108, .130, .138, .139, .128], lambda w, t: misch(misch(c1, c2, .4 * (t > .85)), hell, .12), [{"brust": .5, "oberarm.L": .5}, {"brust": .25, "oberarm.L": .75}, OA, OA, OA], None, 3, 24)
    F.schlauch([B + R2 * .54, B + R2 * .56, B + R2 * .78, B + R2 * .80], [.112, .130, .138, .118], [c2, c1, c1, fu], 22, MATT, UA); reif(F, B + R2 * .60, R2, .1335, .006, LEDER, UA, 20, hoch=.013); d = Vector((.55, -.83, 0)).normalized(); F.kugel(B + R2 * .60 + d * .140, .0115, HOLZ, 9, 6, GLANZ, UA)
    buendchen(F, CREME, farbe("#a8906a")); F.spiegeln(v0, len(F.p))


def bueschel(F, p, n, ab, l, b, c, c2, g, r):
    """Kurzes Fellbüschel an p: erst nach außen, dann in Richtung `ab`."""
    d = (ab + n * r.uniform(.25, .55) + Vector((r.uniform(-.2, .2), r.uniform(-.2, .2), 0))).normalized(); q = n.cross(ab); F.schlauch([p - ab * l * .15, p + d * l * .45 + n * l * .12, p + d * l], [(b, b * .45), (b * .9, b * .4), (b * .08, b * .08)], [c2, misch(c, c2, .35), c], 4, MATT, g, quer=tuple(q if q.length > .01 else X), eck=1.7)


@neu("Oberteil", "J")
def felljacke(F):
    """Dicke Jacke aus geflecktem grauem Fell mit hohem Kragen, vorn mit Lederriemen verschnürt."""
    c1, c2, hell = farbe("#93a1ad"), farbe("#47535f"), farbe("#dfe3e2"); strickrumpf(F, WEIN, WEIN2); kragen(F, WEIN, WEIN2)
    form = [(.800, .300, .264, .001, 17), (.815, .305, .268, .001, 15), (.86, .296, .258, -.001, 13), (.93, .278, .241, -.006, 11)] + [(z, rx + .008, ry + .008, cy, o) for (z, rx, ry, cy, _), o in zip(MF[7:], (11, 11, 13, 17, 25, 34, 42, 50))]
    r = random.Random(12); fl = [(r.uniform(-80, 260), r.uniform(.84, 1.44), r.uniform(.016, .036), r.uniform(.6, 1.6)) for _ in range(60)]
    def fleck(w, z): w = math.degrees(w); return max((E.glatt(1, .55, math.hypot(((w - a + 180) % 360 - 180) * .0048 / b / e, (z - h) / b)) for a, h, b, e in fl), default=0)
    st = lambda w, z: .5 + .5 * math.sin(w * 61 + 5 * math.sin(z * 31)) * math.sin(z * 120 + w * 7)
    P = jacke(F, form, [.800, .815] + [.84 + .026 * i for i in range(24)] + [1.460, 1.485], lambda a, z: misch(misch(misch(c1, hell, .32 * st(a, z)), c2, .26 * (1 - st(a, z))), c2, .85 * fleck(a, z)), farbe("#6b4a35"), lambda a, z: .012 * math.sin(a * 11 + z * 24), schoss, 84)
    gz = lambda p: schoss(p) if p.z < .93 else RG(p.z)
    for i in range(210):         # Büschel lockern den Umriss auf
        w, z = r.uniform(-90 + 18, 270 - 18), .83 + .60 * i / 210; o = P.offen(z) + 4; w = min(max(w, -90 + o), 270 - o); p = P(w, z, .000); n = (P(w, z, .03) - p).normalized(); f = fleck(math.radians(w), z); bueschel(F, p, n, -Z, r.uniform(.026, .038), .0120, misch(misch(c1, hell, .45), c2, .8 * f), misch(c1, c2, .35 + .5 * f), gz(p), r)
    for i in range(64):          # Saum
        w = -90 + 18 + 324 * (i + r.uniform(-.3, .3)) / 63; p = P(w, .822, .002); n = (P(w, .822, .03) - P(w, .822)).normalized(); bueschel(F, p, n, -Z, r.uniform(.036, .052), .0155, hell, c1, schoss(p), r)
    for s in (1, -1):
        for i in range(26): z = .84 + .56 * i / 25; p = P(-90 + s * (P.offen(z) + .5), z, .001); bueschel(F, p, (P(-90 + s * 20, z, .03) - P(-90 + s * 20, z)).normalized(), Vector((-s * .8, 0, -.6)).normalized(), .030, .0125, hell, c1, gz(p), r)
    for z in (.955, 1.045, 1.135, 1.225):      # Riemen mit Knochenknebel
        o = P.offen(z); G_ = RG(z); a, b = P(-90 - o - 10, z, .016), P(-90 + o + 10, z, .016); m = P(-90, z, .030); F.wurst([a, a.lerp(m, .55) - Y * .010, m, b.lerp(m, .55) - Y * .010, b], (.0095, .0038), LEDER, 8, 4, MATT, G_, quer=(0, 0, 1), eck=3); [F.kugel(q - Y * .004, (.016, .008, .016), LEDER2, 10, 6, MATT, G_) for q in (a, b)]
        F.wurst([m + Vector((-.030, -.008, .006)), m + Vector((-.012, -.010, .001)), m + Vector((.012, -.010, -.001)), m + Vector((.030, -.008, .004))], [.0050, .0090, .0090, .0050], CREME, 8, 4, GLANZ, G_)
    # Hoher Kragen, rundum dick mit Fell
    KG = {"brust": .8, "hals": .2}; kr = [(1.440, .198, 36), (1.500, .216, 40), (1.560, .234, 47), (1.584, .224, 49), (1.560, .204, 47), (1.500, .182, 40), (1.440, .170, 36)]; ring = lambda z, q, o, m=30: [Vector((math.cos(a) * q, .012 + math.sin(a) * q * .90, z + .018 * math.sin(a))) for a in (math.radians(-90 + o + (360 - 2 * o) * j / (m - 1)) for j in range(m))]
    F.ringe([ring(*q) for q in kr], [c2, c1, hell, hell, hell, c1, c1], MATT, KG, deckel=(False, False))
    for z, q, o, l, m in ((1.575, .226, 48, .040, 54), (1.548, .232, 46, .040, 50), (1.515, .222, 42, .038, 46)):
        for i, p in enumerate(ring(z, q, o, m)): n = Vector((p.x, p.y, 0)).normalized(); bueschel(F, p, n, (-Z + n * .5 + Vector((r.uniform(-.3, .3), r.uniform(-.3, .3), 0))).normalized(), l * r.uniform(.8, 1.2), .0145, WEISS if z > 1.57 else hell, misch(c1, hell, .3), KG, r)
    for i, p in enumerate(ring(1.582, .216, 49, 40)): n = Vector((p.x, p.y, 0)).normalized(); bueschel(F, p, n, (Z + n * .6).normalized(), .026, .0125, WEISS, hell, KG, r)
    v0 = len(F.p); aermel(F, [q + .004 for q in AERMEL], lambda w, t: misch(misch(misch(c1, hell, .32 * st(w, t)), c2, .25 * (1 - st(w, t))), c2, .8 * E.glatt(.35, .8, math.sin(w * 3 + t * 21) * math.sin(w * 2 - t * 33))), lambda w, t: .012 * math.sin(w * 7 + t * 30), 4, 34)
    for i in range(70):
        t = r.uniform(.05, .95); w = r.uniform(0, 6.28); a, q_, rad = (A + R1 * t, R1, .121 - .018 * t) if i % 2 else (B + R2 * t * .7, R2, .106 + .012 * t); e = q_.normalized(); v = (Y - e * e.y).normalized(); u = e.cross(v); n = v * math.cos(w) + u * math.sin(w)
        if t < .25 and n.x < 0 and i % 2: continue
        bueschel(F, a + n * rad, n, e, r.uniform(.024, .034), .0115, misch(c1, hell, .5), misch(c1, c2, .4), OA if i % 2 else UA, r)
    e = R2.normalized(); v = (Y - e * e.y).normalized(); u = e.cross(v); rohr(F, [B + R2 * .62, B + R2 * .66, B + R2 * .80, B + R2 * .84], [.108, .132, .134, .108], hell, [UA] * 4, None, 2, 20)
    for k in range(2):
        for i in range(24): w = 2 * math.pi * (i + .5 * k) / 24; n = v * math.cos(w) + u * math.sin(w); bueschel(F, B + R2 * (.68 + .07 * k) + n * .130, n, e, .034 * r.uniform(.8, 1.2), .0145, WEISS, misch(hell, c1, .4), UA, r)
    buendchen(F, WEIN, WEIN2); F.spiegeln(v0, len(F.p))


# ---------------------------------------------------------------- Unterteile
BEIN_ = [(.004, .92, .118, .141), (.002, .80, .127, .142), (-.004, .64, .120, .129), (-.006, .52, .111, .118), (-.004, .44, .112, .117), (.002, .39, .105, .109), (.004, .34, .096, .100)]


@neu("Unterteil", "I")
def flickenoelhose(F):
    """Dunkle Ölhose, mit hellen Flicken aus Segeltuch und dickem Garn ausgebessert."""
    c1, c2, hell = farbe("#4c4638"), farbe("#221f1a"), farbe("#a89c7a"); garn = farbe("#d8402f"); huefte(F, misch(c1, c2, .2), .004); guertel(F, LEDER, LEDER2); F.kasten((0, -.222, .950), (.086, .022, .068), EISEN, .010, GLANZ, HUE); F.kasten((0, -.233, .950), (.048, .010, .034), LEDER2, .003, MATT, HUE)
    P_ = lambda w, z, h=0.0: huelle([(.80, .208, .150, 0), (.86, .219, .170, 0), (.92, .221, .182, 0)])(w, z, h); F.tuch(lambda u, v: P_(-90 - 52 + 26 * u, .835 + .070 * v, .006), lambda u, v: misch(SEGEL, SEGEL2, .8 if min(u, 1 - u, v, 1 - v) < .12 else 0), 8, 6, .012, MATT, lambda u, v: HUE)
    fal = lambda w, t: .036 * math.sin(w * 3 + t * 13) * E.glatt(.05, .3, t) + .042 * math.sin(t * 52 + math.cos(w) * 1.4) * E.glatt(.60, .72, t) * E.glatt(.98, .85, t)
    v0 = len(F.p); bein(F, BEIN_, lambda w, t: misch(misch(c1, c2, .10 + .6 * max(0, -math.sin(w * 3 + t * 13)) * E.glatt(.05, .3, t)), hell, .42 * max(0, math.sin(w * 3 + t * 13 - .4)) ** 5 + .25 * max(0, math.sin(t * 52 + math.cos(w) * 1.4)) ** 4 * E.glatt(.6, .72, t)), fal, 6, 30); F.spiegeln(v0, len(F.p))
    liste = {1: ((-84, .525, .150, .135, SEGEL), (-52, .715, .095, .105, misch(SEGEL, BLAU, .55)), (80, .600, .090, .100, SEGEL)), -1: ((-60, .645, .120, .150, misch(SEGEL, TAU, .5)), (-104, .465, .100, .085, SEGEL), (95, .480, .100, .090, misch(SEGEL, ROST, .45)))}
    for s, l in liste.items():
        v0, f0 = len(F.p), len(F.f)
        for w, z, b, h, c in l: knieflicken(F, BEIN_, w, z, b, h, c, misch(c, SEGEL2, .75), .012, garn, 8, 8)
        if s < 0:        # gehört ans rechte Bein: spiegeln und das Vorbild wieder entfernen
            bis = len(F.p); F.p[v0:] = [Vector((-q.x, q.y, q.z)) for q in F.p[v0:]]; F.w[v0:] = [{k.replace(".L", ".R"): x for k, x in w.items()} for w in F.w[v0:]]; F.f[f0:] = [tuple(reversed(f)) for f in F.f[f0:]]


@neu("Unterteil", "J")
def tampenhose(F):
    """Weite rotbraune Hose aus Segeltuch, gehalten von einem breiten Tampen mit großem Knoten."""
    c1, c2 = farbe("#a04a34"), farbe("#5a2420"); huefte(F, misch(c1, c2, .2), .004); v0 = len(F.p); fal = lambda w, t: .050 * math.sin(w * 4 + 1 + t * 3) * E.glatt(.03, .3, t) * E.glatt(1, .85, t) + .034 * math.sin(t * 48 + math.cos(w)) * E.glatt(.66, .78, t) * E.glatt(1, .88, t)
    bein(F, [(.004, .92, .118, .142), (.002, .80, .132, .150), (-.004, .64, .130, .146), (-.006, .52, .124, .138), (-.004, .45, .122, .134), (.002, .39, .108, .112), (.004, .34, .096, .100)], lambda w, t: misch(c1, c2, .08 + .75 * max(0, -math.sin(w * 4 + 1 + t * 3)) * E.glatt(.03, .3, t) + .10 * (math.sin(w * 30) > 0)), fal, 5, 32)
    F.schlauch([(BX(z), .002, z) for z in (.445, .440, .412, .406)], [(.120, .112), (.128, .120), (.126, .118), (.112, .106)], [c2, misch(c1, WEISS, .12), misch(c1, WEISS, .12), c2], 24, MATT, BGZ(.42), quer=(0, 1, 0)); F.spiegeln(v0, len(F.p))
    G = huelle([(.90, .226, .194, -.010), (.95, .236, .206, -.012), (1.00, .238, .210, -.016)])
    for k in range(3): z = .920 + .0265 * k; tau(F, [G(-90 + 360 * i / 24, z + .003 * math.sin(i + k), .006) for i in range(25)], .0150, HUE, TAU, TAU2_, 6)
    # Knoten vorn: zwei Buchten, die sich umschlingen, darunter zwei schwere Enden mit Takling
    o = Vector((.030, -.240, .946)); oo = lambda x, y, z: o + Vector((x, y, z))
    tau(F, [oo(-.056, .006, .016), oo(-.018, -.022, .026), oo(.026, -.028, .004), oo(.018, -.022, -.030), oo(-.026, -.024, -.024), oo(-.034, -.016, .012), oo(.010, -.034, .022), oo(.056, .004, -.010)], .0150, HUE, TAU, TAU2_, 6)
    for dx, l, dy in ((.040, .215, 0), (-.012, .165, -.010)):
        q = [oo(dx * .3, -.020, -.020), oo(dx * .8 + .010, -.030 + dy, -.060), oo(dx + .018, -.032 + dy, -.60 * l), oo(dx + .020, -.032 + dy, -l)]; g = lambda p: haengt(p, "haenge", E.glatt(.925, .885, p.z)); tau(F, q, .0140, g, TAU, TAU2_, 6)
        e = q[-1]; F.schlauch([e + Z * z for z in (.016, .012, -.006, -.010)], [.0150, .0172, .0172, .0150], ROT, 10, MATT, g(e)); [F.schlauch([e - Z * .008, e + Vector((math.cos(a) * .012, math.sin(a) * .012, -.030)), e + Vector((math.cos(a) * .016, math.sin(a) * .016, -.052))], [.0062, .0070, .0030], [TAU2_, TAU, TAU], 5, MATT, g(e)) for a in (2 * math.pi * i / 6 for i in range(6))]


# ---------------------------------------------------------------- Schuhe, nur links gebaut
@neu("Schuhe", "I")
def gummistiefel(F):
    """Hohe schwarze Gummistiefel, blank, mit breit umgeschlagenem rotem Rand und Profilsohle."""
    c1, c2, hell, r1, r2 = farbe("#27343c"), farbe("#10171c"), farbe("#7d98a4"), farbe("#d23a2c"), farbe("#7d1a1e")
    prof = [(.122, .036, .13), (.104, .068, .17), (.060, .084, .205), (.000, .088, .212), (-.060, .092, .172), (-.125, .099, .150), (-.185, .096, .132), (-.232, .070, .106), (-.256, .024, .080)]
    schuhleib(F, FX, prof, lambda y, s: misch(misch(c1, c2, .5 * (1 - s)), hell, .55 * E.glatt(.75, 1, s) * E.glatt(-.10, -.18, y)), S, [(.0, .000, c2), (.006, .009, c2), (.026, .010, c2), (.028, .007, r1), (.044, .007, r1), (.048, .001, r2)], 3, 24, mat=GLANZ)
    for i in range(9): y = -.215 + .036 * i; b = .102 if -.20 < y < -.02 else .086; [F.kasten((FX + s * b, y, .013), (.014, .018, .024), c2, .004, MATT, S) for s in (1, -1)]
    schaft(F, [(.094, .088), (.097, .092), (.103, .100), (.112, .109), (.116, .113)], lambda w, t: misch(misch(c1, c2, .35 * max(0, -math.sin(t * 24 + math.cos(w)))), hell, .45 * max(0, math.cos(w - 2.4)) ** 10 + .16 * max(0, math.sin(t * 24 + math.cos(w))) ** 3), lambda w, t: .022 * math.sin(t * 24 + math.cos(w)) * E.glatt(.75, .4, t), .398, 5, 28)
    # Umschlag: außen Gummi von innen, rot, mit Wulst und Naht
    K_ = lambda z, rx, ry: [(.149 + math.cos(a) * rx * (1 + .012 * math.sin(a * 4)), .005 + math.sin(a) * ry * (1 + .012 * math.sin(a * 4)), z + .010 * math.sin(a * 2 + 1) * (z < .34)) for a in (2 * math.pi * j / 28 for j in range(28))]
    F.ringe([K_(.322, .114, .118), K_(.312, .134, .138), K_(.320, .140, .144), K_(.345, .139, .143), K_(.400, .134, .138), K_(.413, .128, .132), K_(.408, .114, .118)], [r2, misch(r1, r2, .5), misch(r1, WEISS, .10), r1, r1, misch(r1, WEISS, .16), r2], MATT, U)
    for i in range(24): a = 2 * math.pi * i / 24; F.schlauch([(.149 + math.cos(a + d) * .1405, .005 + math.sin(a + d) * .1445, .336 + .008 * math.sin((a + d) * 2 + 1)) for d in (-.07, .07)], .0024, CREME, 4, MATT, U)
    F.schlauch([(FX - .004, .122, .13), (FX - .004, .126, .10), (FX - .004, .124, .07)], (.034, .006), r1, 8, GLANZ, S, quer=(1, 0, 0), eck=3)


@neu("Schuhe", "J")
def korkstiefel(F):
    """Blaue Lederstiefel auf dicker heller Korksohle, mit Tau geschnürt."""
    c1, c2, k2 = farbe("#3f6390"), farbe("#223a5a"), farbe("#8d5a30"); r = random.Random(4)
    prof = [(.120, .034, .14), (.102, .066, .175), (.060, .082, .208), (.000, .086, .218), (-.060, .089, .182), (-.125, .096, .160), (-.185, .092, .142), (-.232, .066, .118), (-.254, .022, .092)]
    schuhleib(F, FX, prof, lambda y, s: misch(misch(c1, c2, .55 * (1 - s)), farbe("#8fb0cf"), .28 * E.glatt(-.13, -.21, y) * s), S, [(.0, -.004, k2), (.004, .008, misch(KORK, k2, .5)), (.012, .012, KORK), (.054, .012, misch(KORK, CREME, .18)), (.060, .008, misch(KORK, k2, .3)), (.062, .009, LEDER), (.070, .009, LEDER), (.073, -.002, LEDER2)], 3, 24, .066)
    Q = catmull([tuple(q) for q in prof], 4); um = [(s * (b + .0125), y) for s in (1, -1) for y, b, _ in Q]     # Korkkrümel in der Sohle
    for _ in range(80): x, y = r.choice(um); F.kugel((FX + x, y + r.uniform(-.006, .006), r.uniform(.012, .052)), (r.uniform(.0025, .0040), r.uniform(.004, .009), r.uniform(.0025, .0050)), misch(k2, LEDER2, r.random() * .7) if r.random() < .7 else CREME, 5, 3, MATT, S)
    schaft(F, [(.092, .088), (.097, .093), (.105, .102), (.118, .115), (.124, .121)], lambda w, t: misch(c1, c2, .12 + .5 * max(0, -math.sin(t * 22 + math.cos(w) * 1.2)) * E.glatt(.8, .3, t)), lambda w, t: .028 * math.sin(t * 22 + math.cos(w) * 1.2) * E.glatt(.8, .3, t), .402, 4, 26)
    ringnaht(F, (.149, .004, .392), (0, 0, 1), (.126, .123), .013, LEDER, U, 24, hoch=.020); L = [(-.085, .200), (-.098, .232), (-.110, .266), (-.120, .300), (-.128, .334), (-.132, .366)]
    F.schlauch([(.151, y + .004, z) for y, z in [(-.068, .176)] + L], (.030, .008), c2, 8, MATT, U, quer=(1, 0, 0), eck=3)
    for (y0, z0), (y1, z1) in zip(L, L[1:]): [tau(F, [(.151 - s * .032, y0 + .004, z0), (.151, (y0 + y1) / 2 - .010, (z0 + z1) / 2), (.151 + s * .032, y1 + .004, z1)], .0052, U) for s in (1, -1)]
    for y, z in L: nieten(F, [(.151 + s * .036, y + .006, z) for s in (1, -1)], .0072, GOLD, U)
    y, z = L[-1]; kn = Vector((.151, y - .012, z + .004)); F.kugel(kn, (.013, .010, .011), TAU, 8, 5, MATT, U)
    for s in (1, -1): tau(F, [kn, kn + Vector((s * .024, -.008, .010)), kn + Vector((s * .040, .002, -.004)), kn + Vector((s * .018, -.002, -.008))], .0048, U); tau(F, [kn, kn + Vector((s * .012, -.010, -.022)), kn + Vector((s * .020, .000, -.062))], .0048, U)
    spann(F, prof, -.020, -.112, .006, .015, LEDER, math.radians(36))


# ---------------------------------------------------------------- Waffe: am Ende der Kette
@neu("Waffe", "I")
@waffe
def schiffsglocke(F, m, hoch, W):
    """Schwere Schiffsglocke aus Messing, innen glimmt das Licht um den Klöppel."""
    ri, q, p = achsen(hoch); rund = lambda a, r, h: m + ri * h + (q * math.cos(a) + p * math.sin(a)) * r; hell = farbe("#ffe08a"); glut, glut2 = farbe("#ffb84a"), farbe("#fff0b0", 1.4)
    stapel(F, m, ri, [(-.196, .122), (-.204, .142), (-.200, .148), (-.186, .142), (-.168, .128), (-.150, .118), (-.146, .121), (-.136, .121), (-.132, .114), (-.080, .099), (-.020, .090), (.030, .086), (.034, .090), (.046, .089), (.050, .083), (.074, .070), (.092, .044), (.098, .020)], [GOLD2, GOLD, hell, GOLD, GOLD, GOLD, hell, hell, GOLD2, GOLD, GOLD, GOLD, hell, hell, GOLD2, GOLD, GOLD, GOLD], GLANZ, W, 32)
    stapel(F, m, ri, [(-.2045, .140), (-.198, .118), (-.185, .080), (-.178, .004)], [GOLD2, glut, glut2, glut2], LICHT, W, 24)
    stapel(F, m, ri, [(-.170, .010), (-.200, .012), (-.214, .030), (-.234, .034), (-.250, .022), (-.254, .004)], [EISEN, EISEN, misch(EISEN, SILBER, .4), EISEN, EISEN, EISEN], GLANZ, W, 14)
    # Krone, an der die Kette hängt
    for a in (0, math.pi / 2): F.schlauch([rund(a + (0 if t > 0 else math.pi), abs(t) * .034, .094 + .050 * math.sqrt(max(0, 1 - t * t))) for t in (-1, -.8, -.4, 0, .4, .8, 1)], .0095, GOLD2, 7, GLANZ, W)
    F.kugel(m + ri * .142, .0135, GOLD, 10, 6, GLANZ, W)
    for a0 in (math.radians(90), math.radians(-90)): anker(F, lambda x, z, a0=a0: rund(a0 + x / .096, .100 - .010 * ((z + .046 + .08) / .08) + .003, -.050 + z), .054, W, hell, 1.15)
    for i in range(16): F.kugel(rund(2 * math.pi * i / 16, .1255, -.159), .0060, hell, 6, 4, GLANZ, W)
    for a in (0, math.pi): [F.schlauch([rund(a + d, .100 - .010 * (h + .08) / .06, h - .018), rund(a + d, .100 - .010 * (h + .08) / .06, h + .018)], .0032, PATINA2, 4, MATT, W) for h in (-.075, -.020) for d in (-.35, 0, .35)]


@neu("Waffe", "J")
@waffe
def kugelfisch(F, m, hoch, W):
    """Laterne aus dem Panzer eines Kugelfischs: runde Augen, Stacheln, durch Mund, Augen und Löcher leuchtet es."""
    ri, q, p = achsen(hoch); o = m - ri * .062; vorn = -p if (-p).y < 0 else p; quer = ri.cross(vorn).normalized(); c1, c2, bauch = farbe("#e0a24a"), farbe("#8a5424"), farbe("#fbe6b8"); glut, glut2 = farbe("#ffb03a"), farbe("#fff0b0", 1.4)
    def R_(d): return .126 * (1 + .10 * max(0, d.dot(vorn)) ** 6 - .05 * abs(d.dot(ri)) ** 3)
    pt = lambda d, k=1.0: o + d * R_(d) * k; n, k = 30, 18; R, C_ = [], []
    for i in range(k + 1):
        b = math.pi * min(max(i / k, .004), .996); r = []
        for j in range(n): a = 2 * math.pi * j / n; d = ri * math.cos(b) + (quer * math.cos(a) + vorn * math.sin(a)) * math.sin(b); r.append(pt(d)); t = E.glatt(.25, -.35, d.dot(ri)); C_.append(misch(misch(c1, c2, .75 * E.glatt(.3, .6, math.sin(a * 5 + 2 * math.sin(b * 4)) * math.sin(b * 9)) * (1 - t)), bauch, t))
        R.append(r)
    F.ringe(R, C_, MATT, W); gold = (1 + 5 ** .5) / 2
    for i in range(58):       # Stacheln und kleine Lichtlöcher, gleichmäßig verteilt
        h = 1 - 2 * (i + .5) / 58; a = 2 * math.pi * i / gold; s = math.sqrt(1 - h * h); d = ri * h + (quer * math.cos(a) + vorn * math.sin(a)) * s
        if h > .86 or (d.dot(vorn) > .62 and h > -.55): continue
        if i % 5 == 2: u = d.cross(ri).normalized(); F.ringe([kreis(pt(d, .99), u, d.cross(u), .0165, 12), kreis(pt(d, 1.035), u, d.cross(u), .0135, 12), kreis(pt(d, 1.040), u, d.cross(u), .002, 12)], [glut, glut2, glut2], LICHT, W)
        else: e = (d + ri * .22).normalized(); F.schlauch([pt(d, .97), pt(d, 1.0) + e * .012, pt(d) + e * .038], [.0120, .0068, .0008], [c2, bauch, WEISS], 6, MATT, W)
    for s in (1, -1):         # Augen
        d = (vorn * .74 + quer * s * .58 + ri * .30).normalized(); u = d.cross(ri).normalized(); v = d.cross(u); K_ = lambda r, t: kreis(pt(d) + d * t, u, v, r, 18)
        F.ringe([K_(.040, -.012), K_(.043, .004), K_(.040, .012), K_(.033, .015)], [c2, c1, misch(c1, bauch, .5), c2], MATT, W); F.ringe([K_(.034, .010), K_(.031, .018), K_(.020, .024), K_(.002, .027)], [glut, glut2, glut2, glut2], LICHT, W); F.kugel(pt(d) + d * .0255 + vorn * .003, .0125, DUNKEL, 10, 7, GLANZ, W)
        f = (quer * s + vorn * -.08).normalized(); FL = lambda a_, b_: pt(f, .98) + (f * .75 - vorn * .55).normalized() * (.066 * a_) + ri * (b_ - .5) * (.052 + .050 * a_) - ri * .012; F.tuch(FL, lambda a_, b_: misch(c1, c2, .15 + .6 * (int(b_ * 7.9) % 2)), 5, 8, .006, MATT, lambda a_, b_: W)
    # Mund, Schwanz, Aufhängung
    mu = pt((vorn - ri * .16).normalized()); reifen(F, mu + vorn * .004, quer, ri, .022, (.0085, .0090), misch(c1, ROT, .35), W, MATT, 18, 7); F.ringe([kreis(mu + vorn * .002, quer, ri, .019, 14), kreis(mu + vorn * .007, quer, ri, .002, 14)], [glut2, glut2], LICHT, W)
    SW = lambda a_, b_: pt(-vorn, .97) - vorn * (.075 * a_) + ri * (b_ - .5) * (.030 + .085 * a_) ; F.tuch(SW, lambda a_, b_: misch(c1, c2, .15 + .6 * (int(b_ * 7.9) % 2)), 6, 8, .007, MATT, lambda a_, b_: W)
    stapel(F, m, ri, [(.040, .058), (.044, .074), (.056, .074), (.064, .050), (.084, .030), (.104, .026), (.124, .024), (.142, .012)], [GOLD2, GOLD, GOLD, GOLD2, GOLD, GOLD2, GOLD, GOLD], GLANZ, W, 18)


# ---------------------------------------------------------------- Rücken
GP = huelle([(z, rx + .008, ry + .008, cy) for z, rx, ry, cy, _ in MF])
def gurte(F, c=LEDER, c2=LEDER2, x=.150, y=.250, unten=1.050, seil=False):
    """Zwei Schultergurte: vorn über die Brust, unter dem Arm hindurch nach hinten. Weit genug für jeden Mantel."""
    for s in (1, -1):
        G = [Vector((s * x, y, 1.400)), Vector((s * .200, .140, 1.518)), Vector((s * .224, .010, 1.548)), Vector((s * .226, -.090, 1.510)), GP(-90 + s * 52, 1.420, .014), GP(-90 + s * 49, 1.310, .008), GP(-90 + s * 53, 1.200, .008), GP(-90 + s * 72, 1.100, .008), GP(-90 + s * 112, 1.050, .010), Vector((s * x, y, unten))]
        Q = [Vector(q) for q in catmull([tuple(q) for q in G], 5)]; g = [BR if q.z > 1.21 else RG(max(q.z, 1.08)) for q in Q]
        if seil: tau(F, [tuple(q) for q in G], .0125, lambda q: BR if q.z > 1.21 else RG(max(q.z, 1.08)), seg=6); continue
        F.schlauch(Q, (.0215, .0058), [misch(c, c2, .12 * (i % 2)) for i in range(len(Q))], 8, MATT, g, quer=(1, 0, .15 * s), eck=3)
        p = GP(-90 + s * 50, 1.300, .017); n = (GP(-90 + s * 50, 1.300, .05) - p).normalized(); M = Matrix((Z.cross(n).normalized(), n, Z)).transposed(); F.kasten(p, (.056, .010, .034), GOLD, .005, GLANZ, BR, M); F.kasten(p + n * .004, (.034, .009, .016), c2, .002, MATT, BR, M)


@neu("Ruecken", "I")
def rettungsring(F):
    """Weißer Rettungsring mit roten Bändern und umlaufendem Tau, an Seilen getragen."""
    m = Vector((0, .305, 1.235)); h = Vector((0, .06, 1)).normalized(); R_, r_ = .186, .055; n = 72
    P = lambda a, b, k=1.0: m + (X * math.cos(a) + h * math.sin(a)) * (R_ + r_ * k * math.cos(b)) + X.cross(h) * (-r_ * .86 * k * math.sin(b))
    rot = lambda a: abs(((a - math.pi / 4) % (math.pi / 2)) - math.pi / 4) > math.pi / 4 - .24; c1, c2 = farbe("#f6f0e2"), farbe("#b9ab92")
    F.ringe([[P(2 * math.pi * i / n, 2 * math.pi * j / 18) for j in range(18)] for i in range(n + 1)], [misch(misch(ROT, ROT2, .15) if rot(2 * math.pi * i / n) else c1, ROT2 if rot(2 * math.pi * i / n) else c2, .10 + .30 * max(0, math.sin(i * 2.7 + j)) ** 6 + .35 * max(0, -math.cos(2 * math.pi * j / 18)) ** 3) for i in range(n + 1) for j in range(18)], MATT, RAST, deckel=(False, False))
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        for d in (-.245, .245): F.schlauch([P(a + d, 2 * math.pi * j / 18, 1.03) for j in range(19)], (.0048, .0030), CREME, 5, MATT, RAST)
        q = P(a, 0, 1.06); F.kugel(q, .0165, GOLD, 10, 7, GLANZ, RAST); b = a + math.pi / 2; tau(F, [P(a + (b - a) * t, .15 * math.sin(math.pi * t), 1.10 + .62 * math.sin(math.pi * t) ** .8) for t in (0, .12, .3, .5, .7, .88, 1)], .0085, RAST)
    # Kreuz aus Tau in der Mitte hält ihn am Rücken, in der Mitte ein Knoten
    for a in (math.pi / 4, 3 * math.pi / 4): tau(F, [P(a, math.pi, .9) - Y * .030, m - Y * .030, P(a + math.pi, math.pi, .9) - Y * .030], .0095, RAST)
    F.kugel(m - Y * .022, (.026, .020, .026), TAU, 10, 7, MATT, RAST); gurte(F, x=.140, y=.262, seil=True)


@neu("Ruecken", "J")
def fischernetz(F):
    """Dickes zusammengerolltes Fischernetz mit Korken, ein loses Stück hängt herunter und schwingt."""
    m = Vector((0, .322, 1.330)); L = .250; r0 = .078; grund, garn, garn2 = farbe("#2f6b66"), farbe("#6fb0a2"), farbe("#1c4442")
    rad = lambda t: r0 * (1 - .20 * abs(t) ** 6) * (1 - .15 * math.exp(-((abs(t) - .52) / .07) ** 2)); lage = lambda t: m + X * t * L - Z * .020 * t * t; P = lambda t, a, k=1.0: lage(t) + (Y * math.cos(a) + Z * math.sin(a)) * rad(t) * k
    n = 34; F.ringe([[P(-1 + 2 * i / n, 2 * math.pi * j / 24, 1 + .035 * math.sin(j * 2.6 + i * .9)) for j in range(24)] for i in range(n + 1)], [misch(grund, garn2, .25 + .6 * max(0, math.sin(j * 2.6 + i * .9))) for i in range(n + 1) for j in range(24)], MATT, RAST)
    for s in (1, -1):        # Maschen auf der Rolle
        for k in range(9): F.schlauch([P(t, 2 * math.pi * k / 9 + s * 3.4 * t, 1.05) for t in (-1 + 2 * i / 26 for i in range(27))], .0052, misch(garn, grund, .15 if s > 0 else .4), 5, MATT, RAST)
        sp = [lage(s) + X * s * .004 + (Y * math.cos(a) + Z * math.sin(a)) * rad(1) * .95 * (1 - a / 16) for a in (i * .5 for i in range(29))]; F.schlauch(sp, .0085, [misch(garn, grund, .5 * (i % 2)) for i in range(29)], 6, MATT, RAST)
    for t in (-.52, .52): [F.schlauch([P(t + d, a, 1.09) for a in (2 * math.pi * i / 24 for i in range(25))], .0082, [misch(TAU, TAU2_, .6 * (i % 2)) for i in range(25)], 7, MATT, RAST) for d in (-.045, .015, .075)]
    # Hängendes Netz: Maschen auf einer gebogenen Fläche
    def gew(p):
        frei = E.glatt(1.30, 1.10, p.z); k = min(1, abs(p.x) / .26); aus = {}
        for a, q in (("umhang_m", 1 - k), ("umhang_l" if p.x > 0 else "umhang_r", k)):
            for b, x in haengt(p, a, frei, "brust").items(): aus[b] = aus.get(b, 0) + x * q
        return aus
    unten = lambda u: .905 + .055 * math.cos(u * 2.6 + .5); N = lambda u, v: Vector((u * (.215 + .030 * v), .372 + .040 * math.sin(v * 1.9) + .014 * math.sin(u * 7 + v * 3) * v - .050 * u * u, 1.300 + (unten(u) - 1.300) * v))
    nu, nv = 8, 9
    for s in (1, -1):
        for i in range(-nv, 2 * nu + nv + 1):
            q = [(-1 + (i + s * j) / nu, j / nv) for j in range(nv + 1)]; q = [N(u, v) for u, v in q if -1.001 <= u <= 1.001]
            if len(q) > 1: F.schlauch(q, .0045, misch(garn, grund, .1 if s > 0 else .35), 5, MATT, [gew(x) for x in q])
    for i in range(-nu, nu + 1):
        for j in range(1, nv):
            if (i + nu + j) % 2 == 0: p = N(i / nu, j / nv); F.kugel(p, .0085, garn2, 6, 4, MATT, gew(p))
    R_ = [N(-1 + 2 * i / 30, 1) for i in range(31)]; tau(F, R_, .0078, gew); [tau(F, [N(s, v) for v in (0, .25, .5, .75, 1)], .0065, gew) for s in (1, -1)]
    for i, u in enumerate((-.86, -.52, -.17, .17, .52, .86)): p = N(u, 1) + Y * .010; g = gew(p); F.schlauch([p - X * .030, p - X * .024, p + X * .024, p + X * .030], [.016, .024, .024, .016], [ROST2, KORK if i % 2 else ROT, KORK if i % 2 else ROT, ROST2], 12, MATT, g)
    gurte(F, y=.262)


@neu("Ruecken", "K")
def rueckenanker(F):
    """Alter eiserner Anker mit Holzstock, vom Rost gefleckt, ein Tau hängt um den Schaft."""
    e1, e2, rost = farbe("#56636f"), farbe("#2b333c"), farbe("#9a4c26"); o = Vector((0, .272, 1.200)); M = Matrix.Rotation(math.radians(9), 3, "Y"); P = lambda x, y, z: o + M @ Vector((x, y, z)); r = random.Random(6)
    ton_ = lambda n, k=.35: [misch(misch(e1, e2, .5 * r.random()), rost, k * r.random() ** 2) for _ in range(n)]
    def stange(p, rad, je_=5, seg=10): q = [Vector(x) for x in p]; n = (len(q) - 1) * je_ + 1; F.wurst(q, rad, e1, seg, je_, GLANZ, RAST, quer=tuple(M @ Y), eck=2.7); F.c[-n * seg:] = ton_(n * seg, .75)
    stange([P(0, 0, z) for z in (-.285, -.20, 0, .16, .215)], [(.024, .034), (.021, .029), (.017, .023), (.016, .020), (.018, .020)]); stange([P(x, 0, z) for x, z in ((-.200, -.105), (-.160, -.205), (-.085, -.270), (0, -.292), (.085, -.270), (.160, -.205), (.200, -.105))], [(.010, .010), (.020, .018), (.025, .025), (.028, .032), (.025, .025), (.020, .018), (.010, .010)])
    for s in (1, -1):         # Flunken
        um = [(.216, -.070), (.236, -.150), (.196, -.180), (.142, -.160), (.128, -.118), (.170, -.110)]; mi = P(s * .182, 0, -.132); f = lambda k, d: [mi + (P(s * x, 0, z) - mi) * k + (M @ Y) * d for x, z in um]; F.ringe([f(.80, -.017), f(1, -.007), f(1, .007), f(.80, .017)], [e2, misch(e1, SILBER, .35), misch(e1, SILBER, .35), e1], GLANZ, RAST)
    # Stock aus Holz mit Eisenbändern, Ring oben
    F.wurst([P(-.180, 0, .150), P(-.160, 0, .150), P(0, 0, .150), P(.160, 0, .150), P(.180, 0, .150)], [.013, .020, .027, .020, .013], [HOLZ2, HOLZ, misch(HOLZ, HOLZ2, .4), HOLZ, HOLZ2], 10, 4, MATT, RAST, eck=2.8)
    for x in (-.120, -.045, .045, .120): t = abs(x); F.schlauch([P(x - .008, 0, .150), P(x + .008, 0, .150)], .0300 - .040 * t, e1, 12, GLANZ, RAST, eck=2.8)
    reifen(F, P(0, 0, .252), M @ X, M @ Z, .034, .0095, misch(e1, SILBER, .25), RAST, GLANZ, 22, 8); nieten(F, [P(0, .022, z) for z in (-.255, -.225)], .0090, SILBER, RAST)
    tau(F, [P((.031 + .004 * math.sin(a)) * math.cos(a), .036 * math.sin(a), .060 - .014 * a / 6.283) for a in (2 * math.pi * 4 * i / 48 for i in range(49))], .0085, RAST)
    tau(F, [P(.030, .024, .008), P(.070, .036, -.030), P(.100, .034, -.110), P(.060, .038, -.180), P(.022, .040, -.235)], .0085, RAST); tau(F, [P(0, .010, .284), P(-.024, .024, .268), P(-.052, .030, .200), P(-.020, .038, .080)], .0085, RAST); gurte(F, x=.120, y=.252)


@neu("Ruecken", "L")
def segelumhang(F):
    """Altes Ersatzsegel als Umhang: rote Bahnen, Reffbändsel, Ösen, Tau im Saum, vorn mit einem Schäkel geschlossen."""
    c1, c2, r1 = farbe("#e2d2a8"), farbe("#a18a5c"), farbe("#b8402e"); breit = lambda v: 78 - 8 * v; fa = lambda s, v: math.sin(s * 10 + .4) * E.glatt(.08, .8, v)
    tab = lambda T_, x: next(a[1] + (b[1] - a[1]) * E.glatt(a[0], b[0], x) for a, b in zip(T_, T_[1:]) if x <= b[0] + 1e-6); unten = lambda s: .800 + .045 * s * s + .010 * math.sin(s * 9)
    def P(s, v, ab=0.0):
        z = 1.545 + (unten(s) - 1.545) * v; w = math.radians(90 - s * breit(v)); rx = tab([(0, .205), (.08, .262), (.18, .335), (.45, .362), (1, .385)], v) + .020 * fa(s, v) + ab; ry = tab([(0, .205), (.08, .222), (.18, .262), (.45, .318), (1, .405)], v) + .020 * fa(s, v) + ab; return Vector((math.cos(w) * rx, .010 + math.sin(w) * ry, z - .010 * abs(s) * E.glatt(0, .1, v)))
    def gew(p, s):
        frei = E.glatt(1.45, 1.22, p.z); k = min(1, abs(s) * 1.15); aus = {}
        for n, q in (("umhang_m", 1 - k), ("umhang_l" if s > 0 else "umhang_r", k)):
            for a, x in haengt(p, n, frei, "brust").items(): aus[a] = aus.get(a, 0) + x * q
        return aus
    bahnen = (-.72, -.24, .24, .72); naht_ = lambda s: min(abs(s - b) for b in bahnen) < .018; rot = lambda s: abs(abs(s) - .48) < .235
    F.tuch(lambda u, v: P(2 * u - 1, v), lambda u, v: misch(misch(misch(r1, c1, .10) if rot(2 * u - 1) else c1, ROT2 if rot(2 * u - 1) else c2, .06 + .55 * max(0, -fa(2 * u - 1, v)) + .30 * E.glatt(.90, 1, v)), c2, .75 if naht_(2 * u - 1) else 0), 88, 26, .010, MATT, lambda u, v: gew(P(2 * u - 1, v), 2 * u - 1))
    S_ = [-1 + 2 * i / 70 for i in range(71)]; k = {}
    def sg(p): s = min(S_, key=lambda q: (P(q, k["v"]) - p).length); return gew(p, s)
    k["v"] = 1; tau(F, [P(s, 1) for s in S_], .0105, sg, glatt_=False)
    for s in [-.93 + .186 * i for i in range(11)]: q, n = P(s, .950, .008), (P(s, .95, .03) - P(s, .95)).normalized(); u = Z.cross(n).normalized(); reifen(F, q, u, n.cross(u), .0125, .0045, GOLD, gew(q, s), GLANZ, 14, 6); F.kugel(q - n * .002, .0085, DUNKEL, 8, 5, MATT, gew(q, s))
    # Reffbändsel: kurze Tauenden in einer Reihe
    for s in [-.84 + .24 * i for i in range(8)]:
        q = P(s, .60, .009); g = gew(q, s); F.kugel(q, .0100, TAU2_, 8, 5, MATT, g); [tau(F, [q, P(s + d, .64, .014), P(s + d * 1.4, .70, .010)], .0055, g) for d in (.012, -.014)]
    A_ = lambda x, z: P(x / .345 * .80, .345 - z / .745, .010); anker(F, A_, .085, gew(P(0, .345), 0), farbe("#2b4870"), .95)
    F.tuch(lambda u, v: P(.40 + .26 * u + .03 * v, .74 + .13 * v, .010), misch(farbe("#6d8aa8"), c1, .25), 7, 6, .008, MATT, lambda u, v: gew(P(.53, .80), .53)); [F.schlauch([P(.40 + .26 * u + .03 * v, .74 + .13 * v, .017) for u, v in l], .0030, WEISS, 4, MATT, gew(P(.53, .80), .53)) for l in [((i / 6, -.05), (i / 6, .10)) for i in range(7)] + [((i / 6, .90), (i / 6, 1.05)) for i in range(7)]]
    # Wulst im Nacken und Tau vorn über die Brust
    KR = [P(s, .012, .010) for s in [-1 + 2 * i / 24 for i in range(25)]]; F.schlauch(KR, (.026, .020), [misch(c1, c2, .15 + .4 * (i % 3 == 0)) for i in range(25)], 9, MATT, BR)
    a, b = KR[0], KR[-1]; T_ = [a, Vector((-.200, -.120, 1.500)) if a.x < 0 else Vector((.200, -.120, 1.500))]; T_ += [GP(-90 + (-1 if a.x < 0 else 1) * w, 1.395, .012) for w in (44, 24)]; m_ = GP(-90, 1.355, .020); T2 = [Vector((-q.x, q.y, q.z)) for q in T_]
    tau(F, [tuple(q) for q in T_] + [tuple(m_)] + [tuple(q) for q in T2[::-1]], .0105, BR); reifen(F, m_ - Y * .010, X, Z, .022, .0070, GOLD, BR)


@neu("Ruecken", "M")
def seesack(F):
    """Praller Seesack aus Segeltuch, schräg auf dem Rücken, oben mit Tau zugezogen, voller Flicken."""
    c1, c2 = farbe("#5b7a94"), farbe("#30475c"); a, e = Vector((-.090, .335, .985)), Vector((.095, .342, 1.455)); d = (e - a).normalized(); n = (Y - d * d.y).normalized(); q = d.cross(n); L = (e - a).length
    prof = [(0, .060), (.012, .092), (.05, .106), (.15, .110), (.28, .106), (.38, .100), (.435, .082), (.462, .046), (.480, .044), (.505, .066), (.520, .072)]; Q = [(max(0, h), max(.003, r)) for h, r in catmull(prof, 4)]
    fal = lambda w, h: .030 * math.sin(w * 8 + 2 * math.sin(h * 9)) * (.35 + E.glatt(.33, .45, h)) + .020 * math.sin(h * 44 + math.cos(w * 2) * 1.8); rad = lambda h: next(x[1] + (y[1] - x[1]) * (h - x[0]) / max(1e-6, y[0] - x[0]) for x, y in zip(Q, Q[1:]) if h <= y[0] + 1e-6)
    P = lambda w, h, ab=0.0: a + d * h + (q * math.cos(w) + n * math.sin(w)) * (rad(h) * (1 + fal(w, h)) + ab); s = 36
    F.ringe([[P(2 * math.pi * j / s, h) for j in range(s)] for h, _ in Q], [misch(misch(c1, c2, .15 + .8 * max(0, -fal(2 * math.pi * j / s, h) * 22)), CREME, .55 if .070 < h < .092 else 0) for h, _ in Q for j in range(s)], MATT, RAST)
    F.ringe([[P(2 * math.pi * j / s, .519) - d * t + (P(2 * math.pi * j / s, .519) - (a + d * .519)) * f for j in range(s)] for t, f in ((0, -.05), (.030, -.35), (.045, -.98))], [c2, DUNKEL, DUNKEL], MATT, RAST)
    tau(F, [P(2 * math.pi * i / 20, .470 + .010 * i / 40, .010) for i in range(41)], .0088, RAST); nieten(F, [P(2 * math.pi * i / 10, .505, .004) for i in range(10)], .0085, GOLD, RAST)
    k = P(math.radians(110), .470, .022); F.kugel(k, .0165, TAU, 9, 6, MATT, RAST); [tau(F, [k, k + n * .018 - Z * .030 + X * x * .5, k + n * .012 - Z * l + X * x], .0072, RAST) for x, l in ((.018, .095), (-.022, .070))]
    for w0, h0, b, h_, c, dreh in ((100, .245, .100, .105, ROT, .10), (58, .150, .080, .070, SEGEL, -.15), (150, .335, .070, .075, OLIV, .20), (150, .135, .062, .080, GELB, -.05)):
        def T_(u, v, ab=.006): x, y = (u - .5) * b, (v - .5) * h_; x, y = x * math.cos(dreh) - y * math.sin(dreh), x * math.sin(dreh) + y * math.cos(dreh); return P(math.radians(w0) + x / .106, h0 + y, ab)
        F.tuch(T_, lambda u, v: misch(c, DUNKEL, .30 if min(u, 1 - u, v, 1 - v) < .08 else .05 * ((int(u * 9) + int(v * 9)) % 2)), 9, 9, .008, MATT, lambda u, v: RAST)
        for i in range(20): e_, t = divmod(i, 5); t = (t + .5) / 5; u, v = ((t, 0), (1, t), (1 - t, 1), (0, 1 - t))[e_]; F.schlauch([T_(u + (.5 - u) * .20, v + (.5 - v) * .20, .012), T_(u - (.5 - u) * .16, v - (.5 - v) * .16, .005)], .0028, CREME, 4, MATT, RAST)
    w = math.radians(100); anker(F, lambda x, z: P(w + x / .106, .245 + z, .015), .036, RAST, CREME, .9); gurte(F, x=.130, y=.262)


# ---------------------------------------------------------------- Accessoires
@neu("Extra", "I")
def pfeife(F):
    """Brusttasche mit einer alten Pfeife, im Kopf glimmt noch Tabak."""
    w = -90 + 47; z0 = 1.262; p = GP(w, z0, -.004); n = (GP(w, z0, .05) - GP(w, z0)).normalized(); q = Z.cross(n).normalized(); h = n.cross(q); h = h if h.z > 0 else -h; q = h.cross(n); M = Matrix((q, n, h)).transposed(); W = BR; O_ = lambda x, y, z: p + q * x + n * y + h * z
    F.kasten(p, (.092, .046, .094), LEDER, .012, MATT, W, M); F.kasten(O_(0, .003, .034), (.098, .050, .022), LEDER2, .007, MATT, W, M); nieten(F, [O_(x, .026, -.030) for x in (-.034, .034)] + [O_(x, .030, .034) for x in (-.038, .038)], .0055, GOLD, W)
    for i in range(7): F.schlauch([O_(-.034 + .0113 * i, .0235, -.040), O_(-.028 + .0113 * i, .0235, -.040)], .0018, CREME, 4, MATT, W)
    c1, c2 = farbe("#7a3418"), farbe("#c06a34"); b = O_(-.020, .008, .088)      # Pfeifenkopf oben, Stiel steckt schräg in der Tasche
    drehteil(F, b, h * .96 - q * .28, [(-.034, .012), (-.026, .024), (-.006, .030), (.016, .029), (.030, .025), (.034, .022), (.032, .017), (.020, .015)], [c1, c1, c2, c2, c1, DUNKEL, DUNKEL, DUNKEL], GLANZ, W, 18); drehteil(F, b, h * .96 - q * .28, [(.016, .0165), (.024, .0160), (.027, .003)], [farbe("#ff5a1a"), farbe("#ff9a3a", 1.3), farbe("#ffd27a", 1.3)], LICHT, W, 12)
    st = [b - h * .026 + q * .004, b - h * .030 + q * .026, b - h * .012 + q * .048, O_(.046, .008, .108)]; F.wurst(st, [.0125, .0105, .0085, .0070], [c1, c2, GOLD, DUNKEL], 10, 5, GLANZ, W); e = st[-1]; F.wurst([e, e + h * .022 + q * .003, e + h * .040 - q * .003], [(.0072, .0072), (.0085, .0055), (.0095, .0040)], DUNKEL, 8, 4, GLANZ, W); reifen(F, st[2], (st[3] - st[1]).cross(n).normalized(), n, .0088, .0028, GOLD, W, GLANZ, 12, 5)


@neu("Extra", "J")
def kompass(F):
    """Offener Messingkompass an einer Kette um den Hals, pendelt vor dem Bauch."""
    FP = huelle([(z, rx + .030, ry + .030, cy) for z, rx, ry, cy in PF]); g = lambda p: haengt(p, "anhang", E.glatt(1.185, 1.150, p.z), "brust")
    for s in (1, -1): kettchen(F, [(s * .150, -.060, 1.500), (s * .135, -.150, 1.455), tuple(FP(-90 + s * 26, 1.360, .004)), tuple(FP(-90 + s * 13, 1.250, .004)), (0, -.256, 1.120)], .0100, .0032, GOLD, g, GOLD2)
    m = Vector((0, -.270, 1.050)); W = g(m); n = Vector((0, -1, .10)).normalized(); v = Vector((0, .10, 1)).normalized(); R_ = lambda r, t: kreis(m + n * t, X, v, r, 30)
    F.ringe([R_(.034, -.014), R_(.046, -.011), R_(.050, -.002), R_(.050, .006), R_(.046, .012), R_(.041, .012), R_(.040, .005)], [GOLD2, GOLD, GOLD, GOLD, farbe("#ffe9a8"), GOLD, GOLD2], GLANZ, W); F.ringe([R_(.0405, .004), R_(.0405, .006), R_(.002, .0062)], [farbe("#e8dcc0"), farbe("#f6eed8"), farbe("#fbf6e8")], MATT, W)
    pt = lambda a, r, t=.008: m + n * t + (X * math.sin(a) + v * math.cos(a)) * r
    for k in range(16): a = 2 * math.pi * k / 16; F.schlauch([pt(a, .038), pt(a, .031 if k % 4 == 0 else .034)], .0016 if k % 4 == 0 else .0010, NACHT, 4, MATT, W)
    for k in range(4): a = math.pi / 2 * k; F.teil([pt(a, .027, .0072), pt(a + .8, .007, .0072), pt(a, 0, .0105), pt(a - .8, .007, .0072), pt(a, 0, .006)], [(0, 1, 2), (0, 2, 3), (0, 4, 1), (0, 3, 4), (1, 4, 2), (2, 4, 3)], misch(BLAU, CREME, .35), MATT, W)
    a = .55
    for s, c in ((0, ROT), (math.pi, SILBER)): F.teil([pt(a + s, .031, .0125), pt(a + s + math.pi / 2, .0055, .0120), pt(a + s, 0, .0165), pt(a + s - math.pi / 2, .0055, .0120), pt(a + s, 0, .0100)], [(0, 1, 2), (0, 2, 3), (0, 4, 1), (0, 3, 4), (1, 4, 2), (2, 4, 3)], c, GLANZ, W)
    F.kugel(pt(0, 0, .0165), .0040, GOLD, 8, 5, GLANZ, W); drehteil(F, m + v * .050, v, [(-.004, .009), (.006, .009), (.008, .006), (.014, .006)], [GOLD2, GOLD, GOLD, GOLD2], GLANZ, W, 12); reifen(F, m + v * .068, X, v, .0100, .0030, GOLD, W, GLANZ, 14, 6)
    # Deckel, nach unten aufgeklappt
    u = Vector((0, -.62, -.78)).normalized(); mi = m - v * .050 + n * .006 + u * .046; nn = X.cross(u).normalized(); D = lambda r, t: kreis(mi + nn * t, X, u, r, 26); F.ringe([D(.040, -.004), D(.046, -.002), D(.046, .003), D(.032, .008), D(.004, .010)], [GOLD2, GOLD, GOLD, GOLD, farbe("#ffe9a8")], GLANZ, W); F.schlauch([m - v * .050 + n * .006 - X * .012, m - v * .050 + n * .006 + X * .012], .0045, GOLD2, 7, GLANZ, W)


@neu("Extra", "K")
def schluesselbund(F):
    """Großer Eisenring mit den Schlüsseln vom Leuchtturm, hängt am Gürtel und schwingt."""
    x0 = .088; g = lambda z: haengt((x0, -.268, z), "haenge", E.glatt(.915, .890, z)); r_ = .052; m = Vector((x0, -.274, .838)); st = farbe("#6d7b88")
    F.wurst([(x0, -.215, .985), (x0, -.252, .968), (x0, -.262, .925), (x0, -.268, .895), (x0, -.258, .885)], (.0190, .0050), LEDER, 8, 4, MATT, [g(.99)] * 9 + [g(.90)] * 8, quer=(1, 0, 0), eck=3); F.kugel((x0, -.266, .945), .0085, GOLD, 9, 6, GLANZ, HUE); W0 = g(.86)
    reifen(F, m, X, Z, r_, .0075, st, W0, GLANZ, 28, 8)
    def schluessel(w, l, c, art, dick, dy):
        o = m + Vector((math.sin(w) * r_, dy, -math.cos(w) * r_)); d = Vector((math.sin(w) * .45, 0, -1)).normalized(); q = d.cross(Y).normalized(); W = g(o.z - l * .5); R = o + d * .012
        if art == "klee": [reifen(F, R + d * .006 + (q * math.cos(a) + d * math.sin(a)) * .0145, q, d, .0120, .0042, c, W, GLANZ, 14, 6) for a in (0, math.pi, -math.pi / 2)]
        elif art == "herz": F.schlauch([R + q * x + d * y for x, y in ((0, .030), (.022, .008), (.018, -.012), (.006, -.012), (0, -.002), (-.006, -.012), (-.018, -.012), (-.022, .008), (0, .030))], .0045, c, 6, GLANZ, W, quer=(0, 1, 0))
        else: reifen(F, R + d * .010, q, d, .0215, .0050, c, W, GLANZ, 18, 6)
        a, b = R + d * .024, R + d * (.024 + l); F.schlauch([a, a.lerp(b, .5), b], dick, c, 8, GLANZ, W); drehteil(F, a + d * .004, d, [(-.005, dick * 1.1), (-.002, dick * 1.8), (.003, dick * 1.8), (.006, dick * 1.1)], misch(c, WEISS, .2), GLANZ, W, 10); M = Matrix((q, Y, d)).transposed(); s = 1 if w > 0 else -1
        for t, bb, hh in ((.97, .026, .0100), (.80, .020, .0085), (.88, .013, .012)): F.kasten(a + d * l * t + q * s * (bb / 2 + dick * .5), (bb, dick * 1.1, hh), c, .0016, GLANZ, W, M)
        F.kugel(b, dick * 1.15, c, 8, 5, GLANZ, W)
    for q in ((-.95, .062, GOLD, "ring", .0055, .012), (-.42, .092, st, "klee", .0068, -.006), (.02, .078, GOLD2, "herz", .0060, .010), (.45, .100, misch(st, ROST, .45), "ring", .0072, -.008), (.98, .066, GOLD, "klee", .0055, .010)): schluessel(*q)
    # Anhänger: kleiner rot-weißer Leuchtturm
    W = g(.75); o = m + Vector((-r_ * .98, -.012, -.012)); F.schlauch([o + Z * .008, o - Z * .014], .0025, GOLD, 5, GLANZ, W); drehteil(F, o - Z * .020, -Z, [(-.004, .003), (.004, .015), (.006, .015)], [ROT2, ROT, ROT], GLANZ, W, 12); drehteil(F, o - Z * .026, -Z, [(0, .010), (.012, .010)], farbe("#ffe08a", 1.3), LICHT, W, 12); [drehteil(F, o - Z * .038, -Z, [(.013 * i, .012 + .0016 * i), (.013 * (i + 1), .012 + .0016 * (i + 1))], WEISS if i % 2 else ROT, MATT, W, 14) for i in range(4)]


@neu("Extra", "L")
def perlenohrring(F):
    """Breiter Goldring im linken Ohr, daran eine große Perle."""
    g = lambda z: haengt((OHR.x, OHR.y, z), "ohr", 1, "kopf"); haut = misch(O.HAUT, O.HAUT2, .25)
    F.kugel(OHR + Vector((-.014, .002, .012)), (.015, .013, .021), haut, 12, 8, MATT, K); u = Vector((.25, 1, 0)).normalized(); m = OHR - Z * .024
    F.schlauch([m + (u * math.cos(a) + Z * math.sin(a)) * .0265 for a in (2 * math.pi * i / 26 for i in range(27))], [.0036 + .0030 * (.5 - .5 * math.sin(2 * math.pi * i / 26)) for i in range(27)], GOLD, 9, GLANZ, g(m.z))
    b = m - Z * .030; drehteil(F, b, -Z, [(-.002, .0045), (.004, .0095), (.009, .0115), (.012, .0090)], [GOLD2, GOLD, GOLD, GOLD2], GLANZ, g(b.z - .02), 14); p = b - Z * .026; perl = lambda t: misch(farbe("#cfd3e6"), farbe("#fffaf0"), E.glatt(-1, .6, t)); F.kugel(p, .0175, [misch(perl(math.cos(math.pi * i / 12)), farbe("#f3c9d0"), .30 * math.sin(math.pi * i / 12) ** 4) for i in range(13)], 18, 12, GLANZ, g(p.z)); F.kugel(p + Vector((.008, -.011, .009)), (.0034, .0030, .0040), WEISS, 7, 5, LICHT, g(p.z))


@neu("Extra", "M")
def moewe(F):
    """Eine Möwe sitzt auf seiner linken Schulter und schaut nach vorn."""
    W = {"brust": .62, "oberarm.L": .38}; o = Vector((.348, .010, 1.493)); weiss, grau, grau2, schw, gelb, gelb2 = farbe("#fbf8f0"), farbe("#8fa2b4"), farbe("#5c6e80"), farbe("#2a2c34"), farbe("#ffb426"), farbe("#d07a12"); dr = Matrix.Rotation(math.radians(10), 3, "Z"); P = lambda x, y, z: o + dr @ Vector((x, y, z)); r = random.Random(3)
    # Beine und Füße
    for s in (1, -1):
        F.wurst([P(s * .026, .004, .064), P(s * .028, .000, .034), P(s * .028, -.004, .010)], [.0080, .0052, .0055], gelb, 7, 3, MATT, W)
        for w in (-.6, 0, .6): F.schlauch([P(s * .028, -.002, .010), P(s * .028 + math.sin(w) * .024, -.002 - math.cos(w) * .022, .008), P(s * .028 + math.sin(w) * .040, -.002 - math.cos(w) * .036, -.004)], [.0058, .0050, .0022], gelb, 6, MATT, W)
        F.teil([P(s * .028, -.004, .009), P(s * .028 - .024, -.032, .001), P(s * .028, -.040, .002), P(s * .028 + .024, -.032, .001), P(s * .028, -.024, -.006)], [(0, 1, 2), (0, 2, 3), (4, 2, 1), (4, 3, 2), (0, 4, 1), (0, 3, 4)], gelb2, MATT, W)
    # Körper, Hals und Kopf aus einem Zug
    zug = [(P(0, .150, .070), .010, .008), (P(0, .110, .080), .034, .026), (P(0, .055, .094), .056, .048), (P(0, .000, .108), .064, .060), (P(0, -.045, .128), .055, .058), (P(0, -.066, .162), .040, .043), (P(0, -.070, .194), .036, .038), (P(0, -.074, .222), .039, .042), (P(0, -.074, .248), .030, .032), (P(0, -.072, .262), .010, .010)]
    F.wurst([q for q, _, _ in zug], [(a, b) for _, a, b in zug], [weiss] * 10, 20, 5, MATT, W, quer=tuple(dr @ X)); kp = lambda x, y, z: P(x, -.074 + y, .226 + z)
    # Schnabel mit rotem Fleck, Augen
    F.wurst([kp(0, -.030, .000), kp(0, -.052, -.001), kp(0, -.078, -.005), kp(0, -.090, -.016)], [(.0140, .0135), (.0110, .0115), (.0085, .0090), (.0015, .0020)], [gelb, gelb, gelb, gelb2], 10, 4, GLANZ, W, quer=tuple(dr @ X)); F.wurst([kp(0, -.030, -.010), kp(0, -.055, -.012), kp(0, -.077, -.013)], [(.0115, .0065), (.0085, .0060), (.0025, .0020)], gelb2, 8, 4, GLANZ, W, quer=tuple(dr @ X))
    for s in (1, -1): F.kugel(kp(s * .0065, -.066, -.012), (.0040, .0065, .0050), ROT, 7, 5, GLANZ, W); F.kugel(kp(s * .0315, -.016, .010), (.0060, .0098, .0098), gelb, 12, 8, GLANZ, W); F.kugel(kp(s * .0350, -.017, .010), (.0040, .0068, .0070), schw, 10, 7, GLANZ, W); F.kugel(kp(s * .0385, -.0195, .0135), .0021, WEISS, 5, 4, LICHT, W); F.schlauch([kp(s * .031, -.030, .017), kp(s * .036, -.017, .0225), kp(s * .032, .000, .020)], [.0015, .0038, .0015], weiss, 6, MATT, W)
    # Flügel angelegt: Schulter, zwei Lagen Decken und die dunklen Handschwingen, die sich hinten kreuzen
    for s in (1, -1):
        F.wurst([P(s * .036, -.050, .128), P(s * .060, -.026, .124), P(s * .064, .030, .112), P(s * .050, .090, .096), P(s * .028, .135, .086)], [(.010, .020), (.017, .040), (.018, .046), (.014, .034), (.006, .014)], [misch(grau, weiss, .35), grau, grau, misch(grau, grau2, .3), grau2], 14, 5, MATT, W, quer=(1, 0, 0))
        for lage, (n, z0, l) in enumerate(((7, .118, .050), (6, .092, .064))):
            for i in range(n): t = i / (n - 1); a = P(s * (.070 + .008 * math.sin(math.pi * t) - .014 * t), -.036 + .100 * t, z0 - .010 * t + .012 * (1 - lage)); b = a + dr @ Vector((-s * .012, l, -.016)); F.schlauch([a, a.lerp(b, .55) + dr @ Vector((s * .004, 0, 0)), b], [(.0125, .0035), (.0150, .0040), (.0030, .0020)], [grau, misch(grau, weiss, .18 * (i % 2)), misch(grau, weiss, .75)], 7, MATT, W, quer=(0, .25, 1), eck=2.4)
        for i in range(4): a = P(s * (.050 - .006 * i), .070 + .012 * i, .098 - .004 * i); b = P(-s * (.004 + .006 * i), .176 + .012 * i, .082 - .006 * i); F.schlauch([a, a.lerp(b, .6), b], [(.0110, .0035), (.0105, .0035), (.0020, .0015)], [grau2, schw, schw], 7, MATT, W, quer=(0, 0, 1), eck=2.4); F.kugel(a.lerp(b, .88) + Z * .003, (.0050, .0070, .0028), weiss, 7, 4, MATT, W)
    for i in range(5): x = (i - 2) * .013; F.schlauch([P(x * .5, .120, .072), P(x, .170, .064), P(x * 1.3, .192, .060)], [(.010, .004), (.013, .004), (.008, .003)], weiss, 7, MATT, W, quer=(1, 0, 0), eck=3)
