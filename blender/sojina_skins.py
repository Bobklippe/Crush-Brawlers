"""Weitere Einzelteile für Sojinas Skins: alles aus src/diashow/vorschlaege.ts, was es in den Entwürfen A bis G noch nicht gab.

Jede Funktion baut ein Teil und meldet sich mit @neu("Teil", "Buchstabe") an. sojina.py exportiert sie zusammen mit den Entwürfen.
Dazu zwei neue Abschnitte: Ruecken und Extra, beide ohne A (A heißt: nichts, wie im Spiel). Mantel, Vogelflügel und was am Gürtel hängt schwingen
im Browser (SOJINAS_SKINS in src/bild/weich.ts).
Vorbilder: Helm aus Ciumeşti mit beweglichem Bronzevogel, Schild aus Battersea, gedrehte Halsreife der Kelten. Nur die Machart, eigene Formen.
"""
from sojina_teile import *
import sojina_teile as ST

# ---------------------------------------------------------------- Neue Knochen
for _s, _q in (("l", 1), ("m", 0), ("r", -1)):
    KETTEN["mantel_" + _s] = kette("mantel_" + _s, [(_q * .15, .135 - .03 * abs(_q), 1.34), (_q * .18, .175 - .04 * abs(_q), 1.02), (_q * .23, .290 - .10 * abs(_q), .66), (_q * .28, .350 - .11 * abs(_q), .26)], "brust")
for _s, _q in (("l", 1), ("r", -1)):
    KETTEN["vogel_" + _s] = kette("vogel_" + _s, [KT((_q * .016, .000, 1.858)), KT((_q * .075, .012, 1.900)), KT((_q * .165, .030, 1.930))], "kopf")
_h = lambda z: tuple(BUND.punkt(-.74, (BUND.oben - z) / (BUND.oben - .30), .026))
KETTEN["haenge"] = kette("haenge", [_h(1.075), _h(.955), _h(.82)], "huefte")

BLAU = farbe("#0f2f78"); HOLZ, HOLZ2 = farbe("#7a4d2a"), farbe("#4e2f19"); WOLF = [farbe(h) for h in ("#3b3836", "#6b655f", "#a39a8d", "#d2c8b8")]
BRUST = {"brust": 1}


def neu(teil, b): return lambda f: ST.NEU.__setitem__((teil, b), f) or f


_ort = kronenort
def kronenort(w, hoch=0.0, neig=.30):
    """Wie bisher, aber hinter der Stirn weiter außen: Dort liegt das Haar dicker, sonst verschwindet der Reif darin."""
    p, aus, auf = _ort(w, hoch, neig); return p + aus * .024 * glatt(14, 46, abs(w)), aus, auf


def tabelle(T, z):
    """Weiche Werte zwischen Stützstellen, erste Spalte fallend."""
    z = min(max(z, T[-1][0]), T[0][0]); i = max(k for k in range(len(T) - 1) if T[k][0] >= z); a, b = T[i], T[i + 1]; t = (a[0] - z) / (a[0] - b[0]); return a[1] + (b[1] - a[1]) * t


def knotenband(F, P, n, wellen, hub, dick, slot, gew, hoch=.6, seg=5, ab=.0035):
    """Zwei Bänder flechten sich umeinander. P(t, quer, ab) liefert den Ort, `gew(t)` das Gewicht oder ist fest."""
    for ph in (0, math.pi):
        p, g = [], []
        for i in range(n + 1):
            t = i / n; w = ph + math.pi * wellen * t; p.append(P(t, hub * math.sin(w), dick * hoch + ab * (.5 + .5 * math.cos(w * 1.0 + ph)) * (1 if ph else -1) * .5 + ab * .5)); g.append(gew(t) if callable(gew) else gew)
        F.schlauch(p, dick, ton(slot, 1.12 if ph else .92), seg, GLANZ if metallisch(slot) else MATT, g)


def zotte(F, o, d, l, b, grund, gew, fall=.30):
    """Ein Fellbüschel: breit am Ansatz, spitz am Ende, zur Spitze heller."""
    o, d = Vector(o), Vector(d).normalized(); quer = d.cross(Vector((0, .1, 1))); quer = quer.normalized() if quer.length > .05 else X; h = (o.x * 91.7 + o.z * 57.3 + o.y * 33.1) % 1
    for k, (weg, l2) in enumerate(((-.55, .82 + .2 * h), (.05, 1.08 - .16 * h), (.60, .74 + .3 * h))):       # drei schmale Spitzen aus einem Ansatz
        e = (d + quer * (weg * .42 + (h - .5) * .2)).normalized(); p = o + quer * weg * b * .75; g = misch(grund, WOLF[(k + int(h * 7)) % 3], .30); m = l * l2
        F.schlauch([p - d * m * .10, p + e * m * .45 + Z * .003, p + e * m - Z * l * fall], [(b * .46, b * .36), (b * .48, b * .30), (.0010, .0010)], [misch(g, WOLF[0], .6), g, misch(g, WOLF[3], .42)], 4, MATT, gew, quer=tuple(quer))


# ---------------------------------------------------------------- Gesichter: das aus dem Spiel mit Bemalung
def bemalt(F, male=None, **anders):
    v = {**GESICHTER["G"], **anders}; G = Kleidform(); KO.gesicht(G, {**v, "haar": BRAUEN})
    auf = lambda x, z, ab=.0010: KO.vorn(x, z, v, ab)
    def strich(punkte, breit, c, mat=MATT, n=14, hoch=.0011):
        p = glaetten([(x, z, 0) for x, z in punkte], n); prof = [min(1, .25 + 4 * min(i, n - 1 - i) / (n - 1)) for i in range(n)]
        bahn = [auf(q.x, q.y) for q in p]; quer = [Vector((-(p[min(i + 1, n - 1)] - p[max(i - 1, 0)]).y, 0, (p[min(i + 1, n - 1)] - p[max(i - 1, 0)]).x)) for i in range(n)]
        R = []
        for o, q, k in zip(bahn, quer, prof):
            q = q.normalized() * breit * k; a, b = auf(o.x + q.x, o.z + q.z, .0006), auf(o.x - q.x, o.z - q.z, .0006); R.append([a, o - Y * hoch, b, o + Y * .003])
        G.ringe(R, c, mat, KOPFG)
    def punkt(x, z, r, c, mat=MATT): G.kugel(auf(x, z, 0), (r, .0018, r), c, 14, 6, mat, KOPFG)
    if male: male(G, strich, punkt, auf)
    G.p = [KT(p) for p in G.p]; anhaengen(F, G)


@neu("Gesicht", "I")
def kriegsbemalung(F):
    """Waidblau: über beide Wangen ein geflochtenes Band, auf der Stirn ein Winkel, am Kinn ein Strich."""
    def m(G, strich, punkt, auf):
        for q in (1, -1):
            for ph in (0, math.pi): strich([(q * (.026 + .080 * i / 16), 1.531 + .010 * i / 16 + .0085 * math.sin(ph + i * math.pi / 4)) for i in range(17)], .0030, BLAU, n=40)
            for d in (-.0165, .0165): strich([(q * .024, 1.531 + d), (q * .064, 1.536 + d), (q * .106, 1.541 + d)], .0022, BLAU)
            strich([(0, 1.668), (q * .022, 1.684), (q * .050, 1.698)], .0046, BLAU); strich([(0, 1.652), (q * .017, 1.665), (q * .037, 1.676)], .0030, BLAU)
        strich([(0, 1.473), (0, 1.462), (0, 1.446)], .0034, BLAU)
    bemalt(F, m, sprossen=0)


@neu("Gesicht", "J")
def goldlinien(F):
    def m(G, strich, punkt, auf):
        for q in (1, -1):
            strich([(q * .022, 1.552), (q * .042, 1.5400), (q * .064, 1.5375), (q * .088, 1.5440)], .0020, GOLD, GLANZ, 18, .0016)
            strich([(q * .036, 1.5315), (q * .054, 1.5265), (q * .074, 1.5285)], .0016, GOLD, GLANZ, 16, .0016)
            for x, z, r in ((.055, 1.5155, .0026), (.055, 1.5065, .0020), (.094, 1.5475, .0025)): punkt(q * x, z, r, GOLD, GLANZ)
    bemalt(F, m, sprossen=0)


@neu("Gesicht", "K")
def narbe(F):
    def m(G, strich, punkt, auf):
        hell, rot = misch(HAUT, (1, .86, .80), .55), misch(HAUT2, KO.ROUGE, .55); p = [(-.086, 1.549), (-.073, 1.532), (-.064, 1.515), (-.049, 1.494)]
        strich(p, .0050, rot, hoch=.0006); strich(p, .0025, hell, hoch=.0019)
        for x, z in ((-.0765, 1.537), (-.0580, 1.506)): strich([(x + .0085, z + .0050), (x, z), (x - .0085, z - .0050)], .0015, rot, hoch=.0017, n=8)
    bemalt(F, m)


@neu("Gesicht", "L")
def smaragdaugen(F): bemalt(F, None, iris="#00c763", irisgross=.98, oben=GESICHTER["G"]["oben"] + 3, unten=GESICHTER["G"]["unten"] + 2)


@neu("Gesicht", "M")
def stirnpunkte(F):
    def m(G, strich, punkt, auf):
        for x, z, r in ((0, 1.703, .0072), (.0160, 1.680, .0060), (-.0160, 1.680, .0060)): punkt(x, z, r, BLAU)
    bemalt(F, m)


# ---------------------------------------------------------------- Haare
@neu("Haare", "I")
def zoepfchen(F): sparsam(F, "I")


def sparsam(F, b):
    """Haare mit weniger Ecken wie im Spiel, damit das Modell klein bleibt."""
    SPAR[0] = True; haare(F, b); SPAR[0] = False


@neu("Haare", "J")
def hochgesteckt(F):
    """Vorn zurückgenommen, am Hinterkopf ein Knoten, davor eine Spange mit Flechtwerk."""
    sparsam(F, "J"); G = Kleidform(); o = Vector((0, .178, 1.722)); r = random.Random(8)
    # Der Knoten: Strähnen, die sich im Kreis legen
    for i in range(16):
        w0 = 2 * math.pi * i / 16; h = r.uniform(-.10, .12); rad = .030 + .012 * (i % 3)
        G.schlauch([o + Vector((math.cos(w0 + a) * rad, .020 + .016 * math.sin(a * 1.1) - .004 * (i % 3), math.sin(w0 + a) * rad * .92 + .012)) for a in (.24 * k for k in range(10))], [(.013 * k, .009 * k) for k in (.4, .8, 1, 1, 1, 1, 1, .9, .7, .3)], [haarfarbe(.25 + .05 * k, h) for k in range(10)], 6, MATT, KOPFG, eck=1.6)
    G.kugel(o + Y * .010 + Z * .012, (.036, .024, .034), haarfarbe(.2, 0), 12, 8, MATT, KOPFG)
    m = o + Vector((0, .040, -.050)); u, v = X, Vector((0, .10, 1)).normalized(); n = v.cross(u); n = n if n.y > 0 else -n; oval = lambda f, t: [m + u * math.cos(a) * .056 * f + v * math.sin(a) * .026 * f + n * t for a in (2 * math.pi * i / 28 for i in range(28))]
    G.ringe([oval(.9, -.004), oval(1, .000), oval(1, .006), oval(.86, .009), oval(.80, .006), oval(.05, .008)], [ton(METALL2), ton(METALL2), ton(METALL, 1.15), ton(METALL, 1.15), ton(METALL2, .8), ton(METALL2, .8)], GLANZ, KOPFG)
    for ph in (0, math.pi): G.schlauch([m + u * math.cos(a) * (.033 + .007 * math.cos(3 * a + ph)) + v * math.sin(a) * (.0135 + .005 * math.cos(3 * a + ph)) + n * (.0115 + .002 * math.sin(3 * a + ph)) for a in (2 * math.pi * i / 48 for i in range(49))], .0024, ton(METALL, 1.25), 5, GLANZ, KOPFG)
    G.juwel(m + n * .011, u, v, .008, .008, .005, KOPFG, rund=True)
    G.schlauch([m - u * .085 + v * .014 - n * .002, m + n * .004, m + u * .085 - v * .014 - n * .002], .0030, ton(METALL, 1.1), 6, GLANZ, KOPFG); G.kugel(m - u * .087 + v * .014, .0065, ton(METALL, 1.2), 8, 6, GLANZ, KOPFG)
    G.p = [KT(p) for p in G.p]; anhaengen(F, G)


def dickzopf(F, leit, m, g, name):
    """Dicker Zopf aus drei Strängen. Jeder Strang besteht aus feinen flachen Strähnen, sonst sähe er aus wie Wurst."""
    n = m * 6; p = glaetten(leit, n + 1); r = random.Random(6)
    for k in range(3):
        for f in range(7):
            q, dick, farb, w = [], [], [], []; h = r.uniform(-.12, .13); fx, fy = math.cos(f * .9) * (1 if f else 0), math.sin(f * .9) * (1 if f else 0)
            for i in range(n + 1):
                o = p[i]; t = (p[min(i + 1, n)] - p[max(i - 1, 0)]).normalized(); aus = Vector((o.x * 1.1, o.y - .02, 0)).normalized(); e = t.cross(aus).normalized(); aus = e.cross(t); a = 2 * math.pi * (i / 12 + k / 3); s = g * (1 - .30 * i / n) * min(1, .55 + i / 8)
                q.append(o + e * (math.sin(a) * .62 + fx * .27) * s + aus * (math.sin(2 * a) * .36 + fy * .25) * s); dick.append((.0098 * s / g, .0056 * s / g)); farb.append(haarfarbe(.30 + .5 * i / n + .10 * math.sin(2 * a), h)); w.append(an_kette(o, name, glatt(1.70, 1.60, o.z)))
            F.schlauch(q, dick, farb, 5, MATT, w, eck=1.6)


@neu("Haare", "K")
def seitenzopf(F):
    """Alles Haar läuft hinter das linke Ohr und fällt als dicker Zopf über die Schulter nach vorn, gehalten von Lederband."""
    r = random.Random(11); G = Kleidform(); H = KO.Frisur(G, 11); ort = Vector((.70, .62, -.42)).normalized(); H.haube(ort, KO.rand_glatt(1.724), 84, 10, .020, .0034)
    # Vom ganzen Haaransatz laufen flache Strähnen erst nach oben hinten, dann hinter das linke Ohr
    rand = [Vector(p) - KO.KOPF for p in KO.rand_glatt(1.724)]; rand = [p.normalized() for p in rand]
    for lage, m, off in ((0, 54, 0), (.0065, 40, .5)):
        for i in range(m):
            x = (i + off) / m * len(rand); a = rand[int(x) % len(rand)].lerp(rand[(int(x) + 1) % len(rand)], x % 1).normalized(); vorn = glatt(.35, -.55, a.y); a = KO.slerp(a, Vector((0, .3, 1)).normalized(), lage * 14 * r.uniform(.4, 1.6)).normalized() if lage else a; rechts = glatt(.25, -.35, a.x)
            mitte = (a * .55 + Vector((0, .75, .30 + .55 * vorn)) * (.25 + .75 * max(vorn, rechts * .75))).normalized(); streu = r.uniform(-.13, .14); p = []
            for j in range(13):
                t = j / 12; u = KO.slerp(KO.slerp(a, mitte, t * .999 + .0005).normalized(), KO.slerp(mitte, ort, t * .999 + .0005).normalized(), t * .999 + .0005).normalized(); s = KO.schaedel(u); p.append(KO.KOPF + s + s.normalized() * (.001 + lage + .024 * math.sin(math.pi * min(.70, .03 + t * .85))))
            G.schlauch(p, [(.0165 * k, .0068 * k) for k in (.55, .85, 1, 1, 1, 1, 1, 1, .95, .88, .80, .72, .6)], [haarfarbe(.06 + .035 * j, streu) for j in range(13)], 6, MATT, KOPFG, quer=tuple((p[12] - p[0]).cross(p[6] - KO.KOPF).normalized()), eck=1.5)
    G.p = [KT(p) for p in G.p]; anhaengen(F, G)
    leit = [KT((.100, .110, 1.560)), KT((.132, .085, 1.505)), Vector((.172, .030, 1.560)), Vector((.182, -.062, 1.500)), Vector((.158, -.150, 1.400)), Vector((.142, -.180, 1.270)), Vector((.136, -.176, 1.130)), Vector((.134, -.164, 1.010))]
    dickzopf(F, leit, 13, .0330, "haar_vl"); p = glaetten(leit, 20); K = lambda o: an_kette(o, "haar_vl", glatt(1.70, 1.60, o.z))
    # Lederband: oben eng gewickelt, im Zopf überkreuz, unten verknotet
    for i0, n, g in ((2, 4, .036), (18, 4, .024)):
        o, t = p[i0], (p[min(i0 + 1, 19)] - p[i0 - 1]).normalized(); e = t.cross(Y).normalized(); f = t.cross(e); F.schlauch([o + t * (.010 * a / (2 * math.pi) - .018) + (e * math.cos(a) + f * math.sin(a)) * g for a in (2 * math.pi * n * k / (n * 12) for k in range(n * 12 + 1))], (.0058, .0042), ton(LEDER, 1.2), 6, MATT, K(o), quer=tuple(t))
    e = p[-1]; w = K(e); F.schlauch([e + Z * .030, e - Z * .010, e - Z * .055, e - Z * .085], [(.024, .021), (.027, .021), (.018, .013), (.002, .002)], [haarfarbe(k, .05) for k in (.6, .8, .95, 1)], 10, MATT, w)
    for q in (1, -1): F.schlauch([p[18] - Y * .024, p[18] + Vector((q * .016, -.030, -.030)), p[18] + Vector((q * .022, -.028, -.075))], (.0042, .0022), ton(LEDER, 1.2), 5, MATT, w); F.kugel(p[18] + Vector((q * .022, -.028, -.080)), .0072, ton(METALL, 1.2), 8, 6, GLANZ, w)
    for q, x in ((1, .110), (-1, .118)):      # zwei weiche Strähnen rahmen das Gesicht
        for i in range(3):
            b = glaetten([KT((q * .040, -.120, 1.738)), KT((q * x, -.118, 1.672)), KT((q * (x + .034), -.108, 1.590)), KT((q * (x + .030), -.120, 1.520)), KT((q * (x + .016 - .006 * i), -.126, 1.455 - .016 * i))], 10); F.schlauch([c + X * q * .004 * i for c in b], [(.0095 * k, .0050 * k) for k in (.4, .8, 1, 1, 1, .95, .85, .7, .45, .06)], [haarfarbe(.2 + .06 * j, .04 * i) for j in range(10)], 6, MATT, [an_kette(c, "haar_v" + ("l" if q > 0 else "r"), .35 * glatt(1.68, 1.58, c.z)) for c in b], quer=(q * .5, .8, 0), eck=1.5)


# ---------------------------------------------------------------- Kopfschmuck
def kopfteil(f):
    def bau(F): G = Kleidform(); f(G); G.p = [KT(p) for p in G.p]; anhaengen(F, G); ohrringe(F, "A")
    return bau


def reif(G, von, bis, h, breit, slot, hoch=.004, n=41): G.band([kronenort(von + (bis - von) * i / (n - 1), h)[0] for i in range(n)], breit, slot, KOPFG, hoch, quer=(0, 0, 1))


@neu("Krone", "I")
@kopfteil
def vogelhelm(G):
    """Eiserne Glocke mit Bronzerand, Wangenklappen und Nackenschutz. Obenauf ein Vogel, dessen Flügel an eigenen Knochen hängen."""
    n = 40; W = [2 * math.pi * j / n for j in range(n)]; rand = lambda w: 1.698 - .058 * abs(math.sin(w)) ** 1.6 - (.105 if math.cos(w) < 0 else 0) * max(0, -math.cos(w)) ** .8
    def haut(w, t, ab):
        z0 = (rand(w) - KO.KOPF.z) / .172; q = math.sqrt(max(.02, 1 - z0 * z0)); d0 = Vector((math.sin(w) * q, -math.cos(w) * q, z0)).normalized(); d = KO.slerp(d0, Vector((0, .02, 1)).normalized(), min(t, .985)).normalized(); s = KO.schaedel(d); return KO.KOPF + s + s.normalized() * (ab - .010 + (.004 + .037 * glatt(1, .25, t)) * (.46 + .54 * glatt(.97, .45, math.cos(w))) + .008 * glatt(.3, 1, t)) + Z * .016 * t ** 2
    T_ = [0, .06, .15, .28, .42, .56, .70, .84, .95, 1]; R = [[haut(w, 0, .018) for w in W]] + [[haut(w, t, .034 + .003 * math.sin(t * 3)) for w in W] for t in T_]
    G.ringe(R, [ton(EISEN, .7)] * n + [ton(EISEN, 1.0 + .10 * math.sin(j * 2.2 + i)) for i in range(len(T_)) for j in range(n)], GLANZ, KOPFG)
    zu = W + W[:1]
    for t, b, h, c in ((.02, .0085, .0060, 1.05), (.105, .0030, .0045, 1.2)): G.schlauch([haut(w, t, .037) for w in zu], (b, h), ton(BRONZE, c), 8, GLANZ, KOPFG, quer=(0, 0, 1))
    for w in range(0, 360, 20): G.kugel(haut(math.radians(w), .020, .044), .0040, ton(BRONZE, 1.35), 8, 5, GLANZ, KOPFG)
    for w in (0, 90, 180, 270): G.schlauch([haut(math.radians(w), .10 + .085 * i, .037) for i in range(11)], [(.0085, .0045)] * 11, ton(BRONZE, 1.0), 6, GLANZ, KOPFG, quer=tuple(Vector((math.cos(math.radians(w)), math.sin(math.radians(w)), 0))))
    # Ranken auf den Feldern
    for q in (1, -1):
        for w, d in ((34, 1), (62, -1), (118, 1), (148, -1)):
            o = haut(math.radians(q * w), .36, .039); aus = (o - KO.KOPF).normalized(); u = Z.cross(aus).normalized(); G.ranke(o, u, aus.cross(u), .019, KOPFG, d * q, BRONZE, .0028)
    G.juwel(haut(0, .12, .046), X, Vector((0, .25, 1)), .0125, .0175, .008, KOPFG, fassung=BRONZE)
    # Nackenschutz
    k = 15; WN = [math.radians(180 - 62 + 124 * i / (k - 1)) for i in range(k)]; G.ringe([[haut(w, 0, .034) + Z * .004 for w in WN] + [haut(w, 0, .026) + Z * .004 for w in reversed(WN)], [haut(w, 0, .050) - Z * .016 for w in WN] + [haut(w, 0, .042) - Z * .016 for w in reversed(WN)], [haut(w, 0, .074) - Z * .030 for w in WN] + [haut(w, 0, .070) - Z * .034 for w in reversed(WN)]], [ton(EISEN, 1.0), ton(EISEN, 1.1), ton(BRONZE, 1.1)], GLANZ, KOPFG)
    # Wangenklappen
    for q in (1, -1):
        F_ = [(1.652, .000, .028), (1.620, -.006, .033), (1.580, -.020, .030), (1.540, -.036, .024), (1.508, -.050, .008)]; R = []
        for z, y, b in F_: x = .212 - .34 * max(0, 1.62 - z); R.append([Vector((q * (x + dx - .10 * abs(dy) ), y + dy * b / .03, z)) for dx, dy in ((.000, -.03), (.007, -.015), (.009, 0), (.007, .015), (.000, .03), (-.005, .015), (-.005, -.015))])
        G.ringe(R, [ton(BRONZE, 1.1)] + [ton(EISEN, 1.05)] * 3 + [ton(BRONZE, 1.1)], GLANZ, KOPFG); G.kugel((q * .220, .000, 1.640), .0085, ton(BRONZE, 1.3), 10, 6, GLANZ, KOPFG)
        G.ranke((q * .211, -.014, 1.590), Y, Z, .013, KOPFG, q, BRONZE, .0024)
    # Der Vogel: schaut nach vorn, breite Brust, gegabelter Schwanz
    o = Vector((0, .004, 1.832)); G.schlauch([(0, .004, 1.800), (0, .004, 1.818)], [.030, .018], ton(BRONZE, .9), 14, GLANZ, KOPFG)
    G.wurst([o + Vector(p) for p in ((0, .060, .006), (0, .034, .012), (0, .002, .018), (0, -.030, .028), (0, -.046, .046), (0, -.058, .056), (0, -.074, .054))], [(.008, .006), (.020, .017), (.026, .024), (.022, .022), (.014, .015), (.016, .015), (.007, .008)], [ton(BRONZE, h) for h in (.8, .9, 1, 1.1, 1.1, 1.2, 1.1)], 12, 4, GLANZ, KOPFG, quer=(1, 0, 0))
    G.schlauch([o + Vector(p) for p in ((0, -.072, .056), (0, -.090, .051), (0, -.098, .038))], [(.006, .008), (.004, .006), (.0008, .001)], ton(GOLD, 1.1), 8, GLANZ, KOPFG, quer=(1, 0, 0))
    for q in (1, -1):
        G.kugel(o + Vector((q * .013, -.062, .060)), .0042, farbe("#c22a1a"), 8, 5, LICHT, KOPFG)
        G.schlauch([o + Vector((q * .006, .050, .006)), o + Vector((q * .016, .085, .010)), o + Vector((q * .030, .122, .022))], [(.010, .004), (.014, .003), (.004, .002)], ton(BRONZE, .95), 6, GLANZ, KOPFG, quer=(1, 0, 0))
        k1, k2 = KETTEN["vogel_l" if q > 0 else "vogel_r"]; a = o + Vector((q * .016, -.004, .026))
        G.kugel(a, (.010, .016, .010), ton(BRONZE, 1.25), 10, 6, GLANZ, {k1: 1})
        G.wurst([a, a + Vector((q * .040, -.010, .034)), a + Vector((q * .086, -.012, .048)), a + Vector((q * .140, .000, .072))], [(.012, .008), (.011, .007), (.008, .006), (.002, .002)], ton(BRONZE, 1.1), 8, 3, GLANZ, [({k1: 1} if i < 5 else {k1: .5, k2: .5} if i < 7 else {k2: 1}) for i in range(10)], quer=(0, 1, 0))
        for i in range(8):        # Schwungfedern, außen länger
            t = i / 7; s = a + Vector((q * (.016 + .118 * t), -.004 + .004 * t, .014 + .052 * t)); l = .062 + .040 * math.sin(math.pi * (.30 + .55 * t)); d = Vector((q * (.10 + .85 * t), .50 - .22 * t, -.62 + .62 * t)).normalized(); g = {k1: 1} if t < .35 else {k2: 1} if t > .6 else {k1: .5, k2: .5}
            G.schlauch([s, s + d * l * .45, s + d * l * .85, s + d * l], [(.0065, .0024), (.0100, .0026), (.0080, .0020), (.0012, .0010)], ton(BRONZE, .82 + .5 * (i % 2)), 6, GLANZ, g, quer=(q * .6, 0, .6))


def eichenblatt(G, o, laengs, aus, l, slot, hell=1.0):
    """Ein Eichenblatt mit runden Lappen und erhabener Mittelrippe."""
    o, e = Vector(o), Vector(laengs).normalized(); aus = Vector(aus); aus = (aus - e * aus.dot(e)).normalized(); q = e.cross(aus); R, n = [], 17
    for i in range(n):
        t = i / (n - 1); b = l * .30 * math.sin(math.pi * min(1, .10 + t * .92)) ** .7 * (.56 + .44 * abs(math.sin(math.pi * (3.5 * t + .08)))) * (.55 + .6 * t if t < .75 else 1) + .0006; c = o + e * l * t + aus * l * .16 * math.sin(math.pi * t); R.append([c + q * b + aus * .001, c + q * b * .5 + aus * .0035, c + aus * .0014, c - q * b * .5 + aus * .0035, c - q * b + aus * .001, c - aus * .0015])
    G.ringe(R, [ton(slot, hell * h) for _ in range(n) for h in (1.3, .95, 1.4, .95, 1.3, .7)], GLANZ, KOPFG)


@neu("Krone", "J")
@kopfteil
def eichenkrone(G):
    G.schlauch([kronenort(-150 + 300 * i / 60, .002 + .004 * math.sin(i * .9))[0] for i in range(61)], [.0042] * 61, ton(GOLD, .85), 6, GLANZ, KOPFG); r = random.Random(3)
    for q in (1, -1):
        for i in range(10):
            w = 5 + 14 * i; p, aus, auf = kronenort(q * w, .002); quer = auf.cross(aus) * (1 if auf.cross(aus).x * q * math.cos(math.radians(w)) >= 0 else -1); nach = Vector((math.cos(math.radians(w)) * q, math.sin(math.radians(w)), 0)); l = .066 * (1 - .035 * i)
            for h, k in ((.95, 1), (.10, .82)): eichenblatt(G, p + aus * (.004 if h > .5 else .008), nach * (.62 if h > .5 else 1.0) + auf * h + aus * .10, aus, l * k * r.uniform(.92, 1.08), GOLD, .95 + .2 * (i % 2))
            if i % 3 == 1:        # Eicheln
                e = p + aus * .015 + auf * .004; G.kugel(e, (.0068, .0068, .0085), ton(GOLD, 1.35), 10, 7, GLANZ, KOPFG); G.kugel(e + auf * .006, (.0082, .0082, .0050), ton(GOLD, .65), 10, 5, GLANZ, KOPFG)
    p, aus, auf = kronenort(0, .014); eichenblatt(G, p + aus * .006, auf + aus * .15, aus, .084, GOLD, 1.15); G.juwel(p + aus * .012 - auf * .010, auf.cross(aus), auf, .0085, .0120, .006, KOPFG, fassung=GOLD)


@neu("Krone", "K")
@kopfteil
def geweih(G):
    reif(G, -180, 180, .002, .0100, BRONZE, .0045, 49); reif(G, -180, 180, .014, .0026, GOLD, .006, 49); reif(G, -180, 180, -.010, .0026, GOLD, .006, 49)
    knotenband(G, lambda t, q, ab: kronenort(-100 + 200 * t, .002 + q)[0] + kronenort(-100 + 200 * t)[1] * (.0035 + ab), 100, 20, .0055, .0017, GOLD, KOPFG)
    G.juwel(kronenort(0, .004)[0] + kronenort(0)[1] * .008, X, Z, .0125, .0170, .008, KOPFG, fassung=GOLD)
    for q in (1, -1):
        a = kronenort(q * 52, .008)[0]; P = lambda x, y, z: a + Vector((q * x, y, z)); knolle = lambda i: ton(BRONZE, 1.0 + .16 * (i % 2)); stange = [P(-.012, .010, -.004), P(.012, .020, .040), P(.052, .040, .085), P(.098, .046, .130), P(.128, .030, .185), P(.126, .004, .240), P(.104, -.014, .285)]
        G.kugel(P(-.004, .012, .010), (.018, .018, .011), ton(BRONZE, .85), 12, 7, GLANZ, KOPFG); G.wurst(stange, [.0130, .0118, .0108, .0100, .0088, .0066, .0012], [knolle(i) for i in range(7)], 9, 5, GLANZ, KOPFG)
        for i, (d1, d2) in enumerate((((-.012, -.050, .020), (-.022, -.078, .062)), ((-.018, -.038, .030), (-.034, -.050, .078)), ((.036, .012, .030), (.052, .010, .078)), ((-.034, -.004, .034), (-.050, -.012, .078)))):
            s = Vector(stange[i + 1]); G.wurst([s, s + Vector((q * d1[0], d1[1], d1[2])), s + Vector((q * d2[0], d2[1], d2[2]))], [.0090 - .0008 * i, .0070 - .0006 * i, .0009], ton(BRONZE, 1.15), 8, 5, GLANZ, KOPFG)
        for i in range(2): G.schlauch([stange[1] + Vector(((math.cos(k * .7)) * .0140, math.sin(k * .7) * .0140, .010 * i + .0008 * k)) for k in range(10)], .0024, ton(GOLD, 1.1), 5, GLANZ, KOPFG)


@neu("Krone", "L")
@kopfteil
def mondstein(G):
    reif(G, -180, 180, .000, .0046, SILBER, .0036, 49); reif(G, -76, 76, .0105, .0022, SILBER, .0032)
    for q in (1, -1):
        for i in range(4): p, aus, auf = kronenort(q * (22 + 15 * i), .0055); G.kugel(p + aus * .003, .0040 - .0004 * i, farbe("#c9dcff"), 8, 6, GLANZ, KOPFG)
        p, aus, auf = kronenort(q * 11.5, .010); G.ranke(p + aus * .003, auf.cross(aus) * -q, auf, .0100, KOPFG, 1, SILBER, .0024)
    p, aus, auf = kronenort(0, .012); u = auf.cross(aus); o = p + aus * .006
    G.ringe([[o + u * math.cos(a) * .0165 * f + auf * math.sin(a) * .0165 * f + aus * t for a in (2 * math.pi * i / 24 for i in range(24))] for f, t in ((.8, -.005), (1.18, -.002), (1.18, .003), (.98, .005))], ton(SILBER, 1.1), GLANZ, KOPFG)
    G.kugel(o + aus * .002, (.0160, .0095, .0160), [misch(farbe("#7f9fe0"), farbe("#eaf2ff"), .5 + .5 * math.cos(i * .55)) for i in range(11) for _ in range(18)], 18, 10, LICHT, KOPFG)
    # Mondsichel über dem Stein
    n = 17; R = []
    for i in range(n): a = math.radians(-60 + 300 * i / (n - 1)) ; b = .0005 + .0062 * math.sin(math.pi * i / (n - 1)); c = o + (u * math.cos(a - math.radians(0)) + auf * math.sin(a)) * .0265; d = (u * math.cos(a) + auf * math.sin(a)); R.append([c + d * b, c + aus * .003, c - d * b, c - aus * .002])
    # Öffnung oben: Die Sichel liegt wie eine Schale um den Stein
    M = Matrix.Rotation(math.radians(180), 3, aus); R = [[o + M @ (x - o) for x in r] for r in R]; G.ringe(R, ton(SILBER, 1.2), GLANZ, KOPFG)
    G.juwel(p - auf * .034 + aus * .003, u, auf, .0050, .0085, .004, KOPFG, slot=farbe("#c9dcff"), fassung=SILBER)


# ---------------------------------------------------------------- Oberteile
RUND = lambda a: 1.432 - .072 * math.exp(-(a / .62) ** 2) + .010 * math.exp(-((abs(a) - 1.2) / .4) ** 2)
UNTEN = lambda a: 1.098 - .105 * max(0, 1 - abs(a) / .85) ** 1.25


def huelle(a, z, d):
    """Oberfläche des Mieders samt Rockbund, um d abgehoben."""
    q = rumpf(z, a, d)
    if z < BUND.oben:
        k = BUND.punkt(a, (BUND.oben - z) / (BUND.oben - .30), d)
        if k.x ** 2 + k.y ** 2 > q.x ** 2 + q.y ** 2: q = Vector((k.x, k.y, z))
    return q


@neu("Oberteil", "I")
def gestickt(F):
    """Mieder mit hellem Knotenmuster: Mittelbahn, Kranz um den Ausschnitt, Schleifen auf der Brust."""
    p = mieder(F, RUND, UNTEN, STOFF, rock=BUND, hell=lambda a, z: .78 if abs(a) < .34 else 1.0); kante(F, p, RUND, METALL, .0045, .006); kante(F, p, UNTEN, METALL, .0045, .005, .010); G_ = lambda t: rumpfgewicht(1.02 + .32 * t)
    knotenband(F, lambda t, q, ab: p(q / .115, 1.022 + .325 * t, .008 + ab), 84, 10, .017, .0030, SPITZE, G_)
    for s in (1, -1): F.schlauch([p(s * .235 + s * .10 * i / 16, 1.030 + .335 * i / 16, .0095) for i in range(17)], .0026, ton(METALL), 5, GLANZ, [rumpfgewicht(1.03 + .335 * i / 16) for i in range(17)])
    knotenband(F, lambda t, q, ab: p(math.radians(-118 + 236 * t), RUND(math.radians(-118 + 236 * t)) - .022 + q, .008 + ab), 120, 22, .0085, .0022, SPITZE, BRUST)
    for s in (1, -1):
        for z, w, r in ((1.255, .60, .024), (1.175, .62, .020)):          # Dreierknoten an den Seiten
            o = p(s * w, z, .0095); aus = Vector((o.x, o.y, 0)).normalized(); u = Z.cross(aus); g = rumpfgewicht(z); F.schlauch([o + (u * math.sin(a) + Z * math.cos(a)) * r * (.55 + .45 * math.cos(3 * a)) + aus * .0016 * math.sin(4.5 * a) for a in (2 * math.pi * i / 54 for i in range(55))], .0024, ton(SPITZE, 1.05), 5, MATT, g); F.schlauch([o + (u * math.sin(a) + Z * math.cos(a)) * r * .62 + aus * .001 for a in (2 * math.pi * i / 24 for i in range(25))], .0020, ton(METALL, 1.1), 5, GLANZ, g)
    s = len(F.p); puff(F); a, r1, _, _ = armpunkte(); F.spiegle(s)


def geflecht(F, P, m, n, gew, hell=1.0):
    """Kettengeflecht auf einer Fläche P(i/m, j/n, ab), rundum geschlossen in j: jede Masche ein kleiner Buckel, Reihen versetzt."""
    R, C, G = [], [], []
    for i in range(m + 1):
        reihe = [P(i / m, j / n, .0042 if (i + j) % 2 else .0004) for j in range(n)]; R.append(reihe); C += [ton(EISEN, hell * (1.75 if (i + j) % 2 else .50)) for j in range(n)]; G += [gew(i / m, q) for q in reihe]
    F.ringe(R, C, GLANZ, G)


@neu("Oberteil", "J")
def kettenhemd(F):
    herz = lambda a: 1.372 - .030 * math.exp(-(a / .20) ** 2) + .012 * math.exp(-((abs(a) - .60) / .3) ** 2)
    p = mieder(F, herz, UNTEN, STOFF, .011, rock=BUND, hell=lambda a, z: .92); strahlen(F, p, herz, UNTEN, METALL, (0, 20, 42)); kante(F, p, herz, LEDER, .0070, .006, .012); kante(F, p, UNTEN, METALL, .0050, .005, .013)
    z = [1.325, 1.498]; geflecht(F, lambda t, u, ab: rumpf(z[0] + (z[1] - z[0]) * t, 2 * math.pi * u, .0035 + .0135 * glatt(1.38, 1.43, z[0] + (z[1] - z[0]) * t) + ab), 24, 88, lambda t, q: BRUST)
    F.schlauch([rumpf(1.496, 2 * math.pi * i / 32, .018) for i in range(33)], (.0070, .0055), ton(LEDER), 6, MATT, {"brust": .7, "hals": .3}, quer=(0, 0, 1))
    F.juwel(p(0, 1.318, .019), X, Z, .012, .018, .008, BRUST)
    for q in (1, -1): F.band([p(q * .62, 1.375, .010)] + [rumpf(1.40 + .022 * i, q * (.66 + .10 * i), .021) for i in range(4)] + [rumpf(1.462, q * 1.65, .023), rumpf(1.44, q * 2.2, .021), rumpf(1.38, q * 2.5, .015)], .0145, LEDER, BRUST, .0045, quer=(1, 0, 0)); F.kugel(p(q * .62, 1.382, .018), .0085, ton(METALL, 1.2), 10, 6, GLANZ, BRUST)
    s = len(F.p); a, r1, b, r2 = armpunkte(); d1, d2 = r1.normalized(), r2.normalized()
    def arm(t, u, ab):
        x = -.32 + 1.84 * t; o = a + r1 * x if x < 1 else b + r2 * (x - 1); d = d1.lerp(d2, glatt(.85, 1.15, x)).normalized(); e = d.cross(Y).normalized(); r = tabelle([(.32, .060), (.12, .078), (0, .078), (-.12, .073), (-.5, .062), (-1, .054), (-1.3, .062), (-1.62, .064)], -x) + ab; w = 2 * math.pi * u; return o + (Y * math.cos(w) + e * math.sin(w)) * r + Z * .012 * glatt(.1, -.1, x)
    def ag(t, q): x = -.32 + 1.84 * t; k = glatt(.82, 1.16, x); v = glatt(.12, -.10, x); return {"brust": v * .6, "oberarm.L": (1 - k) * (1 - v * .6), "unterarm.L": k}
    geflecht(F, arm, 50, 32, ag); F.schlauch([arm(1.0, i / 24, .003) for i in range(25)], (.0060, .0050), ton(LEDER), 6, MATT, UG, quer=tuple(d2)); armschiene(F, LEDER, True, (.50, .90)); F.spiegle(s)


def kragen(w, u, ab=0.0, weit=1.0):
    """Schultertuch: w rundum (0 = vorn), u vom Hals (0) bis zur Kante (1). Liegt über Schultern und Puffärmeln."""
    s, c = math.sin(w), math.cos(w); v = max(c, 0); h = max(-c, 0); N = Vector((s * .080, .012 - c * .074, 1.496 - .024 * v)); M = Vector((s * .200, .010 - c * (.112 + .010 * h), 1.482 - .050 * v - .030 * h)); O = Vector((s * (.200 + .080 * weit), .012 - c * (.150 + .012 * h), 1.482 - (.125 + .015 * v + .035 * h) * weit)); K = M * 2 - (N + O) * .5; p = N * (1 - u) ** 2 + K * 2 * u * (1 - u) + O * u * u
    return p + (Vector((s, -c, .8)).normalized()) * ab


def kragengewicht(w, u): k = .55 * glatt(.45, 1, u) * abs(math.sin(w)) ** 2; return {"brust": 1 - k, "oberarm.L" if math.sin(w) > 0 else "oberarm.R": k}


def tuchkragen(F, slot, futter=FUTTER, weit=1.0, n=60, falten=0):
    W = [2 * math.pi * j / n for j in range(n)]; U = [0, .12, .28, .45, .62, .78, .92, 1.0]; f = lambda w, u: .006 * math.sin(falten * w) * glatt(.3, 1, u)
    R = [[kragen(w, u, .004 + f(w, u), weit) for w in W] for u in U] + [[kragen(w, u, -.006 + f(w, u), weit) for w in W] for u in reversed(U)]; F.ringe(R, [ton(slot, 1 + .22 * math.sin(falten * w)) for _ in U for w in W] + [ton(futter, .8)] * n * len(U), MATT, [kragengewicht(w, u) for u in U for w in W] + [kragengewicht(w, u) for u in reversed(U) for w in W])


def fellkragen(F, reihen, je, weit=1.0, saat=5, lang=.066, breit=.0150, offen=.0):
    """Reihen großer Büschel, die von unten nach oben übereinander liegen. `offen` lässt vorn einen Spalt."""
    r = random.Random(saat)
    for k in range(reihen):
        u = 1.02 - .92 * k / max(reihen - 1, 1); m = int(je * (.62 + .38 * u))
        for i in range(m):
            w = offen + (2 * math.pi - 2 * offen) * (i + .5 * (k % 2) + r.uniform(-.18, .18)) / m; o = kragen(w, u, .004, weit); d = kragen(w, u + .12, .010, weit) - kragen(w, u - .05, .0, weit); aus = Vector((math.sin(w), -math.cos(w), 0)); grund = misch(WOLF[0], WOLF[1], r.random()) if r.random() < .62 else misch(WOLF[1], WOLF[2], r.random() * .8)
            zotte(F, o, d.normalized() + aus * .30 + X * r.uniform(-.22, .22), lang * r.uniform(.75, 1.2) * (.8 + .3 * u), breit * r.uniform(.8, 1.15), grund, kragengewicht(w, min(1, u)))


@neu("Oberteil", "K")
def wolfsfell(F):
    herz = lambda a: 1.392 - .030 * math.exp(-(a / .16) ** 2); p = mieder(F, herz, UNTEN, STOFF, .008, rock=BUND, hell=lambda a, z: .9); schnuerung(F, p); kante(F, p, UNTEN, METALL, .0050, .005, .011)
    tuchkragen(F, WOLF[0], WOLF[0], .92); fellkragen(F, 8, 38, .95, offen=.10, lang=.058, breit=.0200)
    for q in (1, -1): o = kragen(q * .34, .62, .022); F.kugel(o, (.019, .010, .019), ton(METALL, 1.05), 14, 7, GLANZ, BRUST); F.juwel(o - Y * .008, X, Z, .0085, .0085, .006, BRUST, rund=True)
    a, b = kragen(-.34, .62, .026), kragen(.34, .62, .026)
    for h, k in ((.018, 13), (.036, 15)):
        q = [a.lerp(b, i / k) - Z * h * math.sin(math.pi * i / k) - Y * .010 * math.sin(math.pi * i / k) for i in range(k + 1)]
        for i in range(k): F.schlauch([q[i], q[i].lerp(q[i + 1], .5), q[i + 1]], [(.0032, .0018), (.0045, .0024), (.0032, .0018)], ton(METALL, 1.2 if i % 2 else .8), 6, GLANZ, BRUST, quer=(0, 0, 1) if i % 2 else (0, 1, .1))
    s = len(F.p); puff(F, AKZENT, .078, .36, False, .11, LEDER); armschiene(F, LEDER, False); F.spiegle(s)


@neu("Oberteil", "L")
def drachenpanzer(F):
    p = mieder(F, RUND, UNTEN, EISEN, .011, rock=BUND, mat=GLANZ, hell=lambda a, z: .95 + .15 * math.cos(a)); g = lambda z: rumpfgewicht(z)
    kante(F, p, RUND, METALL2, .0070, .007, .014); kante(F, p, UNTEN, METALL2, .0070, .007, .014)
    P = lambda x, z, ab: p(x / .125, z, .012 + ab)       # x in Metern quer über die Brust
    # Ein geringelter Drache: Schwanz unten in der Spitze, Leib in Schlingen, Kopf auf der Brust, eine Schwinge
    leib = glaetten([(0, 1.035, 0), (.020, 1.062, 0), (.044, 1.100, 0), (.010, 1.140, 0), (-.050, 1.165, 0), (-.050, 1.215, 0), (.010, 1.232, 0), (.056, 1.262, 0), (.034, 1.312, 0), (-.012, 1.330, 0), (-.040, 1.352, 0)], 46); D = lambda i: (.003 + .0165 * math.sin(math.pi * min(1, i / 45 * .72 + .06)) ** 1.1)
    F.schlauch([P(q.x, q.y, D(i) * .45) for i, q in enumerate(leib)], [(D(i), D(i) * .8) for i in range(46)], [ton(GOLD, .85 + .35 * (i % 2)) for i in range(46)], 9, GLANZ, [g(q.y) for q in leib], quer=(.3, 0, 1))
    for i in range(3, 44, 2):      # Zacken auf dem Rücken
        q, t = leib[i], leib[i + 1] - leib[i - 1]; n = Vector((-t.y, t.x, 0)).normalized(); e = D(i); F.schlauch([P(q.x + n.x * e * .7, q.y + n.y * e * .7, e * .5), P(q.x + n.x * (e + .0085), q.y + n.y * (e + .0085), e * .4)], [.0060, .0010], ton(GOLD, 1.3), 5, GLANZ, g(q.y))
    k = leib[-1]; K = lambda x, z, ab: P(k.x - x * 1.5, k.y + z * 1.5, ab); w = g(k.y)
    for z0, h in ((.003, 1.15), (-.009, .9)): F.schlauch([K(-.012, .000, .010), K(.010, z0 * 1.2, .012), K(.030, z0 * 1.6, .009), K(.044, z0 * 1.4 + (.004 if z0 > 0 else -.004), .006)], [(.0165, .012), (.0135, .011), (.0088, .008), (.0018, .0018)], ton(GOLD, h), 8, GLANZ, w, quer=(0, 0, 1))
    F.kugel(K(.008, .009, .0215), .0056, ton(JUWEL, 1.6), 8, 6, LICHT, w)
    for a_, b_ in ((.020, .020), (.006, .026)): F.schlauch([K(-.010, .008, .012), K(-.026, a_, .012), K(-.044, b_, .006)], [.0070, .0052, .0008], ton(GOLD, 1.2), 6, GLANZ, w)
    s0 = Vector((.040, 1.262, 0)); spitzen = [(.098, 1.372), (.128, 1.330), (.134, 1.276), (.116, 1.216)]       # Schwinge
    for x, z in spitzen: F.schlauch([P(s0.x, s0.y, .010), P((s0.x + x) / 2 + .004, (s0.y + z) / 2 + .008, .012), P(x, z, .004)], [.0066, .0050, .0010], ton(GOLD, 1.2), 6, GLANZ, g(z))
    for (x0, z0), (x1, z1) in zip(spitzen, spitzen[1:]):
        R = []
        for i in range(6): t = i / 5; a, b = Vector((s0.x, s0.y, 0)).lerp(Vector((x0, z0, 0)), t), Vector((s0.x, s0.y, 0)).lerp(Vector((x1, z1, 0)), t); m = (a + b) * .5 - (Vector((x0 + x1, z0 + z1, 0)) * .5 - s0) * .16 * t; R.append([P(a.x, a.y, .006), P(m.x, m.y, .004), P(b.x, b.y, .006), P(m.x, m.y, -.004)])
        F.ringe(R, ton(BRONZE, .95), GLANZ, g(1.29))
    s = len(F.p); schulterplatte(F, 3, EISEN, spitz=.020); armschiene(F, EISEN); F.spiegle(s)


@neu("Oberteil", "M")
def goldaermel(F):
    p = mieder(F, RUND, UNTEN, STOFF, rock=BUND, hell=lambda a, z: 1.0 if abs(a) > .30 else .75); kante(F, p, RUND, GOLD, .0085, .006); kante(F, p, UNTEN, GOLD, .0060, .005, .010)
    knotenband(F, lambda t, q, ab: p(q / .115, 1.022 + .325 * t, .008 + ab), 70, 8, .015, .0030, GOLD, lambda t: rumpfgewicht(1.02 + .32 * t)); F.juwel(p(0, 1.352, .018), X, Z, .010, .015, .007, BRUST, fassung=GOLD)
    s = len(F.p); glocke(F); _, _, b, r2 = armpunkte(); d = r2.normalized(); a, r1, _, _ = armpunkte()
    def rand(t, r):       # gleiche Form wie der Glockenärmel
        o = b + r2 * t; q = ringum(o, d, r, 48, 1); q.append(q[0]); return [x - Z * max(0, (x - o).y) * .9 * glatt(.3, 1, t) for x in q]
    for t, r, br in ((.800, .127, .0070), (.965, .1505, .0085)): F.schlauch(rand(t, r), (br, .0040), ton(GOLD, 1.1), 6, GLANZ, UG, quer=tuple(d))
    M = [rand(t, r) for t, r in ((.84, .1345), (.885, .1405), (.93, .1465))]
    for ph in (0, math.pi):
        q = []
        for i in range(97): u = i / 2; j = min(int(u), 47); f = u - j; k = .5 + .5 * math.sin(ph + i * math.pi / 6); lo, hi = M[0][j].lerp(M[0][j + 1], f), M[2][j].lerp(M[2][j + 1], f); x = lo.lerp(hi, k); o = b + r2 * (.84 + .09 * k); q.append(x + (x - o).normalized() * (.0025 + .0025 * math.cos(ph + i * math.pi / 6)))
        F.schlauch(q, .0030, ton(GOLD, 1.25 if ph else .95), 5, GLANZ, UG)
    F.schlauch([a + r1 * .60, a + r1 * .66], [.0635, .0625], ton(GOLD, 1.05), 20, GLANZ, OG); F.spiegle(s)


# ---------------------------------------------------------------- Unterteile
MUSTER = ((1.00, 3), (.16, 2), (.62, 3), (.16, 2))       # Breite und Punkte je Streifen: breit, schmal, mittel, schmal


def karofolge(anzahl):
    """Stellen von 0 bis 1 mit doppelten Punkten an jeder Farbgrenze und dazu die Nummer des Streifens."""
    summe = sum(b for b, _ in MUSTER) * anzahl; aus, x = [], 0
    for _ in range(anzahl):
        for k, (b, n) in enumerate(MUSTER):
            for i in range(n): aus.append(((x + b * i / (n - 1)) / summe, k))
            x += b
    return aus


def karoton(i, j):
    """Wie gewebt: Wo sich Streifen kreuzen, mischen sich die Farben."""
    if 1 in (i, j): return ton(SPITZE, 1.05 if i == j else .72)
    if 3 in (i, j): return ton(METALL, 1.0 if i == j else .72)
    return ton(AKZENT, 1.35) if i == j == 2 else ton(AKZENT, .78) if 2 in (i, j) else ton(STOFF2, 1.05)


def karotuch(F, P, nu, nv, gew, ein=None):
    """Kariertes Tuch auf P(u, v, ab). Mit `ein` (Dicke) zweiseitig, sonst nur die Außenseite."""
    U, V = karofolge(nu), karofolge(nv); m, k = len(U), len(V); R = [[P(u, v, 0) for v, _ in V] for u, _ in U]; C = [[karoton(i, j) for _, j in V] for _, i in U]; W = [[gew(u, v, q) for (v, _), q in zip(V, r)] for (u, _), r in zip(U, R)]
    if ein is None:
        F.teil([q for r in R for q in r], [(i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j) for i in range(m - 1) for j in range(k - 1)], [c for r in C for c in r], MATT, [w for r in W for w in r]); return
    F.ringe([r + [P(u, v, -ein) for v, _ in reversed(V)] for r, (u, _) in zip(R, U)], [c for r in C for c in r + r[::-1]], MATT, [w for r in W for w in r + r[::-1]])


@neu("Unterteil", "I")
def karorock(F):
    R = Rock(.12, .385, 12, .050); Rock(.12, .385, 12, .050, ab=-.009).bau(F, STOFF2, stufen=12); w = lambda u: -math.pi + 2 * math.pi * u
    karotuch(F, lambda v, u, ab: R.punkt(w(u), .02 + .945 * v, .0022), 5, 14, lambda v, u, q: rockgewicht(q, w(u), .02 + .945 * v)); R.linie(F, .975, .0085, LEDER, hoch=.0045); R.linie(F, .958, .0030, METALL)


@neu("Unterteil", "J")
def lederstreifen(F):
    """Zwei Lagen Lederstreifen mit Nieten über einem kurzen Unterrock."""
    U = Rock(.60, .245, 14, .04); U.bau(F, STOFF, stufen=7); U.linie(F, .95, .0045, AKZENT)
    for lage, (lang, m, ab) in enumerate(((.40, 20, .014), (.27, 20, .026))):
        R = Rock(1.115 - lang - .06, .262, 1, 0, ab=ab)
        for i in range(m):
            a = 2 * math.pi * (i + .5 * lage) / m; b = .138; n = 6; Rg, C, G = [], [], []
            for j in range(n):
                t = .10 + .88 * j / (n - 1); br = b * (1 if j < n - 1 else .55); q = [R.punkt(a + br * k, t, .004 * (1 - k * k)) for k in (-1, -.5, 0, .5, 1)]; Rg.append(q + [R.punkt(a + br * k, t, -.005) for k in (1, 0, -1)]); C += [ton(LEDER if lage else LEDER2, h * (1.25 if lage else 1.5)) for h in (1.35, 1, .95, 1, 1.35, .7, .7, .7)]; G += [rockgewicht(q[2], a, t * .8)] * 8
            F.ringe(Rg, C, MATT, G)
            for t in (.45, .68, .90): o = R.punkt(a, t, .006); F.kugel(o, (.0075, .0075, .0075), ton(METALL, 1.15), 8, 5, GLANZ, rockgewicht(o, a, t * .8))
    F.schlauch([huelle(2 * math.pi * i / 48, 1.082 - .020 * math.exp(-(((i / 48 * 2 * math.pi + math.pi) % (2 * math.pi) - math.pi) / .8) ** 2), .030) for i in range(49)], [(.022, .007)] * 49, ton(LEDER2, 1.2), 8, MATT, {"huefte": .7, "bauch": .3}, quer=(0, 0, 1), eck=3)


@neu("Unterteil", "K")
def dreilagen(F):
    for i, (lang, weit, slot, ab) in enumerate(((.24, .355, STOFF2, 0), (.50, .350, STOFF, .014), (.76, .345, AKZENT, .028))):
        R = Rock(lang, weit, 11, .050, ab=ab); s = (1.115 - lang); R.bau(F, slot, stufen=11 - 2 * i, hell=lambda a, t: 1.0); breit = .062 / s
        R.linie(F, .992, .0045, METALL); R.linie(F, .992 - breit, .0036, METALL); R.knoten(F, .992 - breit / 2, .017 / s, METALL, breit=.0036)


@neu("Unterteil", "L")
def kurzgepanzert(F):
    R = Rock(.66, .275, 14, .085, saum=BOGEN(28, .018)); R.bau(F, saumslot=AKZENT, saumab=.86, stufen=9); R.linie(F, .86, .0042, METALL)
    s = len(F.p); beinplatten(F)
    # Zweite Lage auf dem Oberschenkel und Riemen dahinter
    for z, x, y in ((.70, .083, .091), (.63, .075, .083)):
        F.schlauch([Vector((.098 + math.sin(w) * x, -.002 - math.cos(w) * y, z + .012 * math.cos(w))) for w in (math.radians(-110 + 220 * i / 14) for i in range(15))], (.0085, .0050), ton(METALL2, 1.1), 6, GLANZ, {"oberschenkel.L": 1}, quer=(0, 0, 1)); F.schlauch([Vector((.098 + math.sin(w) * x * .97, .000 - math.cos(w) * y * .97, z)) for w in (math.radians(100 + 160 * i / 10) for i in range(11))], (.0085, .0040), ton(LEDER), 6, MATT, {"oberschenkel.L": 1}, quer=(0, 0, 1))
    F.juwel((.112, -.096, .672), X, Z, .011, .017, .007, {"oberschenkel.L": 1}); F.spiegle(s)


# ---------------------------------------------------------------- Schwerter
@neu("Schwert", "I")
def drachenknauf(F):
    griff(F, LEDER2); parier(F, .110, .030, .013, .020); klinge(F, [(-.012, .032, 0), (.04, .035, 0), (.55, .034, 0), (.78, .029, 0), (.93, .0008, 0)], .011, .36)
    B = lambda y, z, x=0: SO(-y, z, x)         # y vom Griff weg
    F.wurst([B(.070, 0), B(.088, 0), B(.106, .006), B(.124, .010), B(.142, .004), B(.160, -.006), B(.172, -.012)], [(.014, .014), (.015, .016), (.020, .022), (.021, .021), (.015, .013), (.012, .009), (.005, .004)], [ton(BRONZE, .9 + .2 * (i % 2)) for i in range(7)], 12, 4, GLANZ, SG, quer=(1, 0, 0))
    F.wurst([B(.116, -.010), B(.138, -.018), B(.156, -.024), B(.164, -.026)], [(.013, .006), (.011, .005), (.007, .004), (.002, .002)], ton(BRONZE, .85), 8, 3, GLANZ, SG, quer=(1, 0, 0))
    for q in (1, -1):
        F.kugel(B(.133, .014, q * .0165), .0052, ton(JUWEL, 1.7), 8, 6, LICHT, SG); F.schlauch([B(.122, .022, q * .012), B(.138, .023, q * .017), B(.148, .015, q * .015)], [.0035, .0045, .0012], ton(BRONZE, 1.25), 6, GLANZ, SG)
        F.wurst([B(.112, .022, q * .010), B(.096, .038, q * .019), B(.074, .046, q * .025), B(.058, .042, q * .028)], [.0068, .0056, .0038, .0006], ton(GOLD, 1.05), 7, 4, GLANZ, SG)
        F.wurst([B(.108, .000, q * .019), B(.092, -.002, q * .031), B(.078, -.008, q * .038)], [.0058, .0040, .0006], ton(GOLD, .95), 6, 4, GLANZ, SG); F.kugel(B(.168, -.004, q * .006), .0026, ton(BRONZE, .4), 6, 4, MATT, SG)
        for i in range(4): F.schlauch([B(.146 + .007 * i, -.010 - .002 * i, q * (.0105 - .0015 * i)), B(.147 + .007 * i, -.0195 - .002 * i, q * (.0095 - .0015 * i))], [.0019, .0003], farbe("#e8dfc8"), 5, GLANZ, SG)
    for i in range(4): F.schlauch([B(.118 - .012 * i, .028 - .003 * i), B(.108 - .012 * i, .043 - .003 * i)], [(.0022, .0055), (.0004, .0006)], ton(GOLD, 1.2), 6, GLANZ, SG, quer=(1, 0, 0))


@neu("Schwert", "J")
def bronzeblatt(F):
    """Blattklinge mit breitem Bauch, kräftiger Mittelrippe und Rillen, die der Schneide folgen."""
    griff(F, LEDER, schnoerkel=False); F.schlauch([SO(-.074), SO(-.088), SO(-.100)], [(.014, .014), (.030, .017), (.024, .012)], ton(BRONZE, 1.1), 14, GLANZ, SG, quer=(0, 0, 1))
    F.schlauch([SO(.098, -.066), SO(.080, -.044), SO(.074, 0), SO(.080, .044), SO(.098, .066)], [(.005, .007), (.013, .012), (.016, .015), (.013, .012), (.005, .007)], ton(BRONZE, .95), 10, GLANZ, SG, quer=(0, 1, 0))
    prof = [(-.012, .034, 0), (.03, .029, 0), (.16, .027, 0), (.30, .036, 0), (.44, .052, 0), (.54, .057, 0), (.64, .050, 0), (.74, .031, 0), (.82, .0008, 0)]; klinge(F, prof, .012, .24, slot=farbe("#b87c42"))
    weite = lambda y: tabelle([(-a, b) for a, b, _ in prof], -y)
    for q in (1, -1):
        F.schlauch([SO(.085 + .72 * i / 12, 0, q * .0060) for i in range(13)], [(.0058 * (1 - .75 * i / 12), .0040 * (1 - .6 * i / 12)) for i in range(13)], ton(GOLD, 1.1), 7, GLANZ, SG, quer=(0, 0, 1))
        for s in (1, -1):
            for f in (.62, .76): F.schlauch([SO(.10 + (y0 := .60 * i / 20), s * weite(.015 + y0) * f, q * .0105 * (1 - f) ** .75 * 1.1) for i in range(21)], .0013, ton(BRONZE, .55), 4, GLANZ, SG)
        for i in (0, 1): F.ranke(SO(.118 + .036 * i, 0, q * .0105), -Y, Z, .012, SG, 1 if i else -1, GOLD, .0019)


@neu("Schwert", "K")
def kristallklinge(F):
    """Grüner Kristall, unregelmäßig gewachsen, innen glimmend, am Heft kleine Splitter."""
    KR = [farbe(h) for h in ("#0a5c38", "#15a060", "#3fe08e", "#0d7a48")]; griff(F, LEDER2); knauf(F, .019, .028, KR[2]); parier(F, .096, .040, .012, .010, stein=False)
    prof = [(-.014, .022, 0), (.05, .038, .002), (.20, .034, -.003), (.215, .040, -.002), (.42, .035, .003), (.435, .040, .003), (.62, .032, 0), (.78, .024, -.002), (.95, .0008, 0)]; R, C = [], []
    for i, (y, w, v) in enumerate(prof):
        d = .016 * min(1, .3 + w / .034); Q = [(0, w), (d * .62, w * .50), (d, -w * .10), (d * .55, -w * .62), (0, -w), (-d * .62, -w * .50), (-d, w * .10), (-d * .55, w * .62)]; R.append([SO(.085 + y, z + v, x) for x, z in Q])
    # Jede Facette für sich gefärbt, damit die Kanten hart bleiben
    for i in range(len(R) - 1):
        for j in range(8): a, b, c, e = R[i][j], R[i][(j + 1) % 8], R[i + 1][(j + 1) % 8], R[i + 1][j]; f = KR[(i * 3 + j * 5) % 4]; n = len(F.p); F.p += [a, b, c, e]; F.f.append((n + 3, n + 2, n + 1, n)); F.c += [f, misch(f, KR[2], .3), misch(f, KR[2], .5), f]; F.m += [GLANZ] * 4; F.w += [SG] * 4
    for q in (1, -1): F.schlauch([SO(.10, .004, q * .0125), SO(.32, -.004, q * .0145), SO(.55, .003, q * .0135), SO(.82, 0, q * .0085)], [(.0050, .0022), (.0036, .0022), (.0030, .0020), (.0006, .0006)], farbe("#b8ffd8"), 5, LICHT, SG, quer=(0, 0, 1))
    r = random.Random(4)
    for i in range(12):
        q = 1 if i % 2 else -1; z = q * r.uniform(.012, .060); a = SO(.082 + .3 * abs(z), z, r.uniform(-.008, .008)); e = a + Vector((r.uniform(-.014, .014), -r.uniform(.035, .075), q * r.uniform(.004, .026))); d = (e - a).normalized(); u = d.cross(X).normalized(); v = d.cross(u); g = r.uniform(.0050, .0085); ring = lambda o, f: [o + (u * math.cos(k * math.pi / 3) + v * math.sin(k * math.pi / 3)) * g * f for k in range(6)]
        F.ringe([ring(a, .8), ring(a.lerp(e, .7), 1), ring(e, .05)], [KR[(k + i) % 3 + (0 if k % 2 else 0)] for _ in range(3) for k in range(6)], GLANZ, SG)


@neu("Schwert", "L")
def knotenklinge(F):
    knauf(F, .022, .030); griff(F); parier(F, .115, .024, .014, .022); klinge(F, [(-.012, .040, 0), (.04, .042, 0), (.62, .040, 0), (.82, .033, 0), (.96, .0008, 0)], .010, .52)
    for q in (1, -1):
        knotenband(F, lambda t, z, ab: SO(.105 + .62 * t, z, q * (.0040 + ab)), 132, 22, .0135, .0027, GOLD, SG)
        for s in (1, -1): F.schlauch([SO(.100, s * .0205, q * .0078), SO(.700, s * .0205, q * .0074), SO(.755, 0, q * .0062)], .0017, ton(GOLD, 1.1), 4, GLANZ, SG)


# ---------------------------------------------------------------- Rücken
RUECKEN = [(1.47, .088), (1.40, .122), (1.30, .138), (1.15, .142), (1.02, .176), (.85, .262), (.60, .350), (.30, .402), (.10, .420)]
SEITEN = [(1.47, .13), (1.42, .180), (1.30, .195), (1.00, .225), (.60, .305), (.10, .380)]
VORNE = [(1.47, .05), (1.30, .102), (1.00, .112), (.60, .165), (.10, .215)]


def mantelpunkt(s, z, ab=0.0, falten=0.0):
    """Stoffbahn hinter dem Körper: s von -1 (rechts) bis 1 (links), über Rock und Hüfte geführt."""
    f = falten * glatt(1.35, .75, z) * (math.sin(s * 13 + .6) + .4 * math.sin(s * 23)); y = tabelle(RUECKEN, z); y -= (y - tabelle(VORNE, z)) * abs(s) ** 2.2; return Vector((s * tabelle(SEITEN, z), y + ab + f, z))


def mantelgewicht(p, s):
    frei = glatt(1.36, 1.12, p.z); aus = {}; k = abs(s)
    for n, g in (("mantel_m", 1 - k), ("mantel_l" if s > 0 else "mantel_r", k)):
        for a, x in an_kette(p, n, frei, "brust").items(): aus[a] = aus.get(a, 0) + x * g
    return aus


def mantelbahn(F, unten, slot, futter, falten=.012, n=57, stufen=18, saum=None, hell=1.0):
    S = [-1 + 2 * i / (n - 1) for i in range(n)]; R, C, G = [], [], []
    for i in range(stufen + 1):
        zz = [1.44 + (unten(s) - 1.44) * i / stufen for s in S]; a = [mantelpunkt(s, z, .006, falten) for s, z in zip(S, zz)]; b = [mantelpunkt(s, z, -.005, falten) for s, z in zip(S, zz)]; R.append(a + b[::-1]); C += [ton(slot, hell * (1 + .26 * math.sin(s * 13 + .6) * glatt(0, .5, i / stufen))) for s in S] + [ton(futter, .95)] * n; w = [mantelgewicht(p, s) for p, s in zip(a, S)]; G += w + w[::-1]
    F.ringe(R, C, MATT, G)


def riemen(F, breit=.013, slot=LEDER, von=1):
    """Gurt quer über die Brust und den Rücken, `von` ist die Schulterseite."""
    p, g = [], []
    for i in range(49):
        a = 2 * math.pi * i / 48; z = 1.285 + .165 * math.sin(a) if math.sin(a) > 0 else 1.285 + .165 * math.sin(a); q = huelle(von * a, max(z, 1.12), .016) if z < 1.40 else rumpf(z, von * a, .018); p.append(q); g.append(rumpfgewicht(q.z))
    F.schlauch(p, (breit, .0045), ton(slot, 1.1), 6, MATT, g, quer=(0, 0, 1))


@neu("Ruecken", "I")
def mantel(F):
    """Schwerer Wollmantel mit Schulterkragen, Knotenborte am Saum und großer runder Brosche."""
    unten = lambda s: .24 + .10 * abs(s) ** 2; mantelbahn(F, unten, AKZENT, FUTTER, .013); tuchkragen(F, AKZENT, FUTTER, 1.0, 72, 14)
    P = lambda s, z, ab: mantelpunkt(s, z, .008 + ab, .013)
    for h, b in ((.012, .0060), (.080, .0040)): q = [(-1 + 2 * i / 64) for i in range(65)]; F.schlauch([P(s, unten(s) + h, 0) for s in q], (b, .0035), ton(METALL), 6, GLANZ, [mantelgewicht(P(s, unten(s) + h, 0), s) for s in q], quer=(0, 0, 1))
    knotenband(F, lambda t, q, ab: P(-1 + 2 * t, unten(-1 + 2 * t) + .046 + q, ab), 170, 30, .021, .0042, METALL, lambda t: mantelgewicht(P(-1 + 2 * t, unten(-1 + 2 * t) + .046, 0), -1 + 2 * t))
    F.schlauch([kragen(2 * math.pi * i / 72, .985, .010 + .006 * math.sin(14 * 2 * math.pi * i / 72)) for i in range(73)], (.0055, .0038), ton(METALL), 6, GLANZ, [kragengewicht(2 * math.pi * i / 72, 1) for i in range(73)], quer=(0, 0, 1))
    # Gerollte Halskante
    F.schlauch([kragen(2 * math.pi * i / 40, .10, .006) for i in range(41)], (.017, .012), ton(AKZENT, .85), 8, MATT, {"brust": .8, "hals": .2}, quer=(0, 0, 1))
    brosche(F, kragen(-.42, .56, .016), .040)


def brosche(F, o, r):
    """Offener Ring mit Knoten an den Enden, quer hindurch die lange Nadel."""
    n = Vector((o.x * 1.2, -1, .55)).normalized(); u = n.cross(Z).normalized(); u = u if u.x > 0 else -u; v = u.cross(n); v = v if v.z > 0 else -v; w = [math.radians(-64 + 308 * i / 40) for i in range(41)]
    F.schlauch([o + (u * math.cos(a) + v * math.sin(a)) * r for a in w], [(.0072, .0058)] * 41, [ton(METALL, 1.25 if i % 3 else .75) for i in range(41)], 8, GLANZ, BRUST)
    for a in (w[0], w[-1]): m = o + (u * math.cos(a) + v * math.sin(a)) * r; F.kugel(m, .0125, ton(METALL, 1.15), 12, 8, GLANZ, BRUST); F.kugel(m + n * .009, .0062, ton(JUWEL, 1.3), 8, 6, GLANZ, BRUST)
    F.schlauch([o + (u * .35 + v) * r * 1.35 + n * .006, o + n * .012, o - (u * .35 + v) * r * 1.75 + n * .004], [(.0055, .0045), (.0045, .0040), (.0010, .0010)], ton(METALL, 1.35), 7, GLANZ, BRUST); F.kugel(o + (u * .35 + v) * r * 1.38 + n * .006, .0090, ton(METALL, 1.2), 10, 6, GLANZ, BRUST)


@neu("Ruecken", "J")
def schild(F):
    """Ovaler Holzschild aus Brettern mit Bronzerand, Buckel und drei verbundenen Spiralen."""
    M = Vector((0, .312, 1.175)); u, v = X, Vector((0, -.09, 1)).normalized(); n = Vector((0, 1, .09)).normalized(); B, H = .205, .335; g = BRUST
    P = lambda x, y, ab=0: M + u * x * B + v * y * H + n * (ab - .030 * (x * x + y * y * .6)); k = 48; W = [2 * math.pi * i / k for i in range(k)]
    # Bretter als senkrechte Bahnen, an den Grenzen doppelte Punkte
    r = random.Random(2)
    for i in range(7):
        x0, x1 = -1 + 2 * i / 7 + .004, -1 + 2 * (i + 1) / 7 - .004; c = misch(HOLZ, HOLZ2, r.uniform(0, .55)); R, C = [], []
        for j in range(13): t = math.cos(math.pi * (1 - j / 12)); a, b = (P(x, t * math.sqrt(max(0, 1 - x * x)) * .985, .008) for x in (x0, x1)); m = P((x0 + x1) / 2, t * math.sqrt(max(0, 1 - ((x0 + x1) / 2) ** 2)) * .985, .0105); R.append([a, m, b, b - n * .018, a - n * .018]); C += [misch(c, HOLZ2, .5), misch(c, (.45, .28, .15), .15 * (j % 2)), misch(c, HOLZ2, .5), HOLZ2, HOLZ2]
        F.ringe(R, C, MATT, g)
    F.schlauch([P(math.cos(a), math.sin(a), 0) for a in W + W[:1]], (.0130, .0125), ton(BRONZE, 1.0), 8, GLANZ, g)
    for i in range(0, k, 3): F.kugel(P(math.cos(W[i]), math.sin(W[i]), .012), .0050, ton(GOLD, 1.1), 8, 5, GLANZ, g)
    # Buckel
    kr = lambda f, ab: [M + (u * math.cos(a) + v * math.sin(a)) * f + n * ab for a in (2 * math.pi * i / 28 for i in range(28))]; F.ringe([kr(.066, .004), kr(.066, .012), kr(.050, .014), kr(.046, .026), kr(.034, .042), kr(.016, .050), kr(.001, .052)], [ton(BRONZE, h) for h in (.8, 1.1, .8, 1.05, 1.15, 1.25, 1.3)], GLANZ, g); F.juwel(M + n * .054, u, v, .012, .012, .008, g, rund=True, fassung=GOLD)
    # Spiralen: drei um den Buckel, je eine Doppelspirale oben und unten, bemalt und mit Bronze gefasst
    def spirale(x, y, rad, d, st, weit=1.9, s=.0062):
        q = []
        for i in range(44): t = i / 43; a = st + d * 2 * math.pi * weit * t; f = rad * (1 - .90 * t); X_, Y_ = (x + math.cos(a) * f) / B, (y + math.sin(a) * f) / H; q.append(P(X_, Y_, .0125))
        F.schlauch(q, [(s * (1 - .55 * i / 43), .0040) for i in range(44)], ton(SPITZE, 1.1), 6, MATT, g, quer=None); F.kugel(q[-1], .0060, ton(GOLD, 1.1), 8, 5, GLANZ, g)
    for i in range(3): a = math.pi / 2 + 2 * math.pi * i / 3; spirale(math.cos(a) * .108, math.sin(a) * .118, .050, 1, a + math.pi)
    for s in (1, -1):
        for q in (1, -1): spirale(q * .052, s * .222, .040, q * s, math.pi if q > 0 else 0, 1.6, .0052)
    riemen(F)


@neu("Ruecken", "K")
def scheide(F):
    """Leere Schwertscheide schräg über dem Rücken, dunkles Leder mit Goldbeschlägen."""
    a, e = Vector((-.150, .250, 1.500)), Vector((.205, .315, .640)); d = (e - a).normalized(); n = Vector((0, 1, .10)); n = (n - d * n.dot(d)).normalized(); q = d.cross(n); L = (e - a).length; g = {"brust": .8, "bauch": .2}; O = lambda t, x=0, ab=0: a + d * L * t + q * x + n * ab
    def huls(t0, t1, b0, b1, dick, slot, hell=1.0, mat=None): F.schlauch([O(t0), O(t0 + .004), O(t1 - .004), O(t1)], [(b0 * .96, dick * .9), (b0, dick), (b1, dick), (b1 * .96, dick * .9)], ton(slot, hell), 16, (GLANZ if metallisch(slot) else MATT) if mat is None else mat, g, quer=tuple(q), eck=2.8)
    huls(0, .96, .040, .030, .0145, LEDER2, 1.7); huls(-.012, .115, .0445, .0435, .0185, GOLD, 1.0); huls(.40, .455, .0405, .0400, .0172, GOLD, 1.0); huls(-.0125, -.0105, .034, .034, .009, LEDER2, .3)
    F.schlauch([O(.845), O(.88), O(.955), O(1.0), O(1.035)], [(.0330, .0165), (.0345, .0175), (.0320, .0170), (.0200, .0130), (.0030, .0030)], ton(GOLD, 1.0), 16, GLANZ, g, quer=tuple(q), eck=2.6)
    for t in (-.006, .108, .404, .450, .850): F.schlauch([O(t), O(t + .008)], (.046 if t < .2 else .0425 if t < .6 else .0365, .0205), ton(GOLD, 1.3), 16, GLANZ, g, quer=tuple(q), eck=2.8)
    for s in (1, -1):
        knotenband(F, lambda t, z, ab: O(.135 + .245 * t, z, s * (.0125 + ab)), 60, 10, .019, .0030, GOLD, g)
        knotenband(F, lambda t, z, ab: O(.475 + .345 * t, z, s * (.0125 + ab)), 78, 14, .0155, .0026, GOLD, g)
        F.juwel(O(.052, 0, s * .021), q, d, .013, .021, .008, g, fassung=GOLD); F.ranke(O(.905, .008, s * .0185), q, d, .012, g, s, GOLD, .0024)
        F.juwel(O(.428, 0, s * .019), q, d, .008, .011, .006, g, fassung=GOLD)
    riemen(F, .0125, LEDER, -1)
    for t in (.06, .43): F.schlauch([O(t, 0, -.012), O(t, 0, -.050), O(t, 0, -.085)], (.012, .006), ton(LEDER), 6, MATT, g, quer=tuple(q))
    p = rumpf(1.33, -.42, .024); F.juwel(p, X, Z, .013, .013, .008, BRUST, fassung=GOLD, rund=True)


@neu("Ruecken", "L")
def fellumhang(F):
    """Kurzer Umhang aus Wolfsfell bis zur Hüfte, Reihe über Reihe große Büschel."""
    unten = lambda s: 1.045 + .070 * abs(s) ** 2; mantelbahn(F, unten, WOLF[0], LEDER2, .004, 33, 8); tuchkragen(F, WOLF[0], WOLF[0], .95); r = random.Random(12)
    for k in range(9):
        z0 = 1.050 + .040 * k; m = 15
        for i in range(m):
            s = -1 + 2 * (i + .5 * (k % 2) + r.uniform(-.2, .2)) / (m - 1)
            if abs(s) > 1.04: continue
            s = max(-1, min(1, s)); o = mantelpunkt(s, z0 + .060 * abs(s) ** 2, .006, .004); grund = misch(WOLF[0], WOLF[1], r.random()) if r.random() < .6 else misch(WOLF[1], WOLF[2], r.random() * .8); zotte(F, o, Vector((s * .25 + r.uniform(-.18, .18), .34, -1)), r.uniform(.070, .100), .0250 * r.uniform(.85, 1.15), grund, mantelgewicht(o, s), .05)
    fellkragen(F, 8, 38, .98, 9, .060, .0205)
    for q in (1, -1): o = kragen(q * .30, .60, .024); F.kugel(o, (.017, .010, .017), ton(METALL, 1.1), 12, 7, GLANZ, BRUST)
    a, b = kragen(-.30, .60, .030), kragen(.30, .60, .030); F.schlauch([a.lerp(b, i / 12) - Z * .014 * math.sin(math.pi * i / 12) - Y * .008 * math.sin(math.pi * i / 12) for i in range(13)], (.0060, .0035), ton(LEDER, 1.3), 6, MATT, BRUST, quer=(0, 0, 1))


@neu("Ruecken", "M")
def schultertuch(F):
    """Kariertes Tuch: von der rechten Hüfte über die Brust zur linken Schulter und hinten lang herab."""
    p = lambda w, z, ab: huelle(math.radians(w), z, .028 + ab)
    leit = [(-168, 1.090), (-140, 1.080), (-112, 1.085), (-86, 1.108), (-62, 1.150), (-34, 1.215), (-6, 1.285), (20, 1.350), (42, 1.405)]; bahn = [p(w, z, 0) for w, z in leit] + [Vector((.128, -.052, 1.478)), Vector((.134, .020, 1.500)), Vector((.128, .090, 1.462)), Vector((.118, .136, 1.380)), Vector((.110, .152, 1.250)), Vector((.105, .160, 1.120)), Vector((.105, .182, 1.000)), Vector((.112, .248, .850)), Vector((.122, .312, .680)), Vector((.128, .346, .500))]
    B = glaetten(bahn, 61); TS = min(range(61), key=lambda i: (B[i] - Vector((.134, .020, 1.500))).length) / 60; breit = lambda t: .048 + .012 * glatt(TS - .16, TS, t) + .064 * glatt(TS + .04, 1, t)
    def ort(t, s, ab):
        x = t * 60; i = min(int(x), 59); o = B[i].lerp(B[i + 1], x - i); e = (B[min(i + 2, 60)] - B[max(i - 1, 0)]).normalized(); hinten = glatt(TS - .02, TS + .14, t); aus = Vector((o.x * (1 - hinten), o.y, .55 * math.exp(-((t - TS) / .09) ** 2))).normalized(); q = e.cross(aus).normalized(); q = q if q.x * glatt(TS - .16, TS - .04, t) + q.z * (1.01 - glatt(TS - .16, TS - .04, t)) > 0 else -q
        c = o + q * s * breit(t); fern = Vector((o.x, o.y - .01, 0))
        # Vorn dem Körper folgen, hinten frei fallen mit Falten
        k = 1 - glatt(TS - .10, TS - .03, t)
        if k > 0: c = c.lerp(huelle(math.atan2(c.x, -c.y + .004), c.z, .028), k)
        return c + aus * (ab + .0045 * math.sin(s * 7) * (1 + 1.6 * hinten) - .020 * hinten * s * s * (1 - glatt(.8, 1, t)))
    def gew(t, s, q): return mantelgewicht(q, .55 + .25 * s) if t > TS + .12 else ({"brust": .85, "oberarm.L": .15} if t > TS - .08 else rumpfgewicht(q.z))
    karotuch(F, lambda t, u, ab: ort(t, -1 + 2 * u, ab), 10, 2, gew, .008)
    for i in range(18):      # Fransen am Ende
        s = -.97 + 1.94 * i / 17; o = ort(1, s, 0); F.schlauch([o + Z * .006, o - Z * .022, o + Vector((0, .004, -.046))], [.0042, .0036, .0016], ton(SPITZE if i % 2 else AKZENT, .95), 5, MATT, mantelgewicht(o, .55 + .25 * s))
    brosche(F, p(43, 1.395, .020), .028)


# ---------------------------------------------------------------- Accessoires
@neu("Extra", "I")
def goldreif(F):
    """Halsreif aus zwei gedrehten Goldsträngen, vorn offen, mit verzierten Kugeln."""
    g = {"brust": .7, "hals": .3}; n = 72; p = [Vector((math.sin(w) * .112, .010 - math.cos(w) * .096, 1.476 - .026 * math.cos(w))) for w in (math.radians(17 + 326 * i / n) for i in range(n + 1))]
    for ph in range(3): F.schlauch([q + Vector((q.x, q.y, 0)).normalized() * .0060 * math.cos(ph * 2.094 + i * .62) + Z * .0060 * math.sin(ph * 2.094 + i * .62) for i, q in enumerate(p)], .0056, ton(GOLD, (1.2, .95, 1.05)[ph]), 7, GLANZ, g)
    for q, e in ((p[0], 1), (p[-1], -1)): F.kugel(q, .0165, ton(GOLD, 1.1), 14, 9, GLANZ, g); F.schlauch([q + X * .013 * e, q + X * .018 * e], [.0125, .0105], ton(GOLD, .8), 12, GLANZ, g); F.ranke(q - Y * .0165, X, Z, .0085, g, e, GOLD, .0018)


def hueftgurt(F, slot=LEDER, breit=.015):
    k = lambda a: 1.090 - .030 * math.exp(-(a / .8) ** 2) - .012 * math.sin(a); W = [2 * math.pi * i / 56 - math.pi for i in range(57)]; F.schlauch([huelle(a, k(a), .021) for a in W], [(breit, .0060)] * 57, ton(slot, 1.15), 8, MATT, [rumpfgewicht(k(a)) for a in W], quer=(0, 0, 1), eck=3); return k


@neu("Extra", "J")
def knotenguertel(F):
    k = hueftgurt(F, LEDER, .021); W = [2 * math.pi * i / 56 - math.pi for i in range(57)]
    for v in (1, -1): F.schlauch([huelle(a, k(a) + v * .0195, .026) for a in W], .0030, ton(METALL), 5, GLANZ, [rumpfgewicht(k(a)) for a in W])
    for i in range(18):
        a = math.radians(30 + 300 * i / 17); F.kugel(huelle(a, k((a + math.pi) % (2 * math.pi) - math.pi), .027), .0062, ton(METALL, 1.2), 8, 5, GLANZ, rumpfgewicht(1.09))
    # Schnalle: Kreis mit vierfachem Knoten
    o = huelle(0, k(0), .034); g = rumpfgewicht(k(0)); n = -Y; kr = lambda f, ab: [o + (X * math.cos(a) + Z * math.sin(a)) * f + n * ab for a in (2 * math.pi * i / 36 for i in range(36))]
    F.ringe([kr(.040, -.008), kr(.046, -.002), kr(.046, .004), kr(.038, .007), kr(.036, .002), kr(.001, .003)], [ton(METALL2), ton(METALL, 1.1), ton(METALL, 1.25), ton(METALL, 1.1), ton(METALL2, .7), ton(METALL2, .7)], GLANZ, g)
    F.schlauch([o + (X * math.cos(a) + Z * math.sin(a)) * (.0225 + .0105 * math.cos(4 * a * 1.25)) + n * (.0075 + .0030 * math.sin(4 * a * 1.25 * 1.0 + a)) for a in (2 * math.pi * 4 * i / 160 for i in range(161))], .0030, ton(METALL, 1.35), 6, GLANZ, g); F.juwel(o + n * .011, X, Z, .0085, .0085, .006, g, rund=True)
    F.schlauch([o + Vector((.030, .012, -.030)), o + Vector((.046, -.004, -.090)), o + Vector((.044, -.024, -.165))], [(.017, .004)] * 3, ton(LEDER, 1.15), 6, MATT, [{"huefte": 1}, {"huefte": .6, "rock_vl1": .4}, {"huefte": .3, "rock_vl1": .7}], quer=(1, 0, 0), eck=3); F.schlauch([o + Vector((.044, -.024, -.160)), o + Vector((.044, -.028, -.182))], [(.018, .006), (.004, .003)], ton(METALL, 1.1), 8, GLANZ, {"huefte": .3, "rock_vl1": .7}, quer=(1, 0, 0))


@neu("Extra", "K")
def schlangenreife(F):
    """An jedem Oberarm windet sich eine Schlange, der Kopf liegt außen auf."""
    s = len(F.p); a, r1, _, _ = armpunkte(); d = r1.normalized(); e = d.cross(Y).normalized(); e = e if e.x > 0 else -e; n = 74; t0, t1 = .90, .60
    def ort(i, r): w = -1.2 + 2 * math.pi * 2.6 * i / n; return a + r1 * (t0 + (t1 - t0) * i / n) + (e * math.cos(w) - Y * math.sin(w)) * r
    dick = [.0012 + .0066 * min(1, i / 16) for i in range(n + 1)]; F.schlauch([ort(i, tabelle([(0, .050), (-n, .054)], -i) + dick[i] * .5) for i in range(n + 1)], [(q, q * .85) for q in dick], [ton(GOLD, .75 + .55 * (i % 2)) for i in range(n + 1)], 8, GLANZ, OG)
    k, v = ort(n, .058), (ort(n, .058) - ort(n - 3, .058)).normalized(); aus = (k - (a + r1 * t1)).normalized(); q = v.cross(aus)
    F.wurst([k - v * .004, k + v * .008 + aus * .003, k + v * .020 + aus * .004, k + v * .032 + aus * .001], [(.0070, .0062), (.0120, .0078), (.0098, .0064), (.0030, .0026)], ton(GOLD, 1.15), 10, 4, GLANZ, OG, quer=tuple(q))
    for u in (1, -1): F.kugel(k + v * .014 + aus * .0095 + q * u * .0070, .0030, ton(JUWEL, 1.7), 8, 5, LICHT, OG)
    F.spiegle(s)


HK = lambda p: an_kette(p, "haenge", .9 * glatt(1.09, 1.03, Vector(p).z), "huefte")


@neu("Extra", "L")
def trinkhorn(F):
    """Horn mit Goldrand an zwei Lederschlaufen, es schaukelt beim Laufen."""
    hueftgurt(F); o = Vector(GELENKE["haenge1"][0]); aus = Vector((o.x, o.y, 0)).normalized(); q = Z.cross(aus); P = lambda x, z, ab=0: o + q * x + Z * z + aus * (.026 + ab)
    leit = [P(-.075, -.045, .008), P(-.058, -.100, .012), P(-.012, -.142, .014), P(.045, -.142, .012), P(.092, -.100, .008), P(.112, -.045, .004)]; dick = [.034, .030, .0245, .0180, .0105, .0030]; h = [farbe(x) for x in ("#e0cda6", "#c9ac7c", "#9a7550", "#5e4230", "#33231a", "#1e1510")]
    F.wurst(leit, dick, h, 14, 5, GLANZ, HK(P(0, -.12)))
    m, d = leit[0], (leit[0] - leit[1]).normalized(); K = HK(m)
    for t, r, c in ((.004, .0385, 1.15), (-.014, .0350, .9), (-.024, .0360, 1.2)): F.schlauch([m + d * (t - .0045), m + d * (t + .0045)], r, ton(GOLD, c), 18, GLANZ, K)
    F.schlauch([m + d * .0088, m + d * .0092], [.030, .030], farbe("#2a1610"), 16, MATT, K); knotenband(F, lambda t, z, ab: m + d * (-.013 + z * .4) + (aus * math.cos(2 * math.pi * t) + d.cross(aus) * math.sin(2 * math.pi * t)) * (.0350 + ab), 48, 10, .010, .0016, GOLD, K)
    F.kugel(leit[-1], .0075, ton(GOLD, 1.2), 10, 7, GLANZ, HK(leit[-1])); F.schlauch([leit[4] - (leit[5] - leit[4]).normalized() * .004, leit[4] + (leit[5] - leit[4]).normalized() * .006], .0130, ton(GOLD, 1.1), 12, GLANZ, HK(leit[4]))
    for i, x in ((1, -.030), (4, .055)):
        c = leit[i]; b = P(x, .014, -.012); F.schlauch([b, b.lerp(c, .5) + aus * .004, c + Z * dick[i] * .9 + aus * .004], (.0060, .0028), ton(LEDER, 1.3), 6, MATT, [{"huefte": 1}, HK(b.lerp(c, .5)), HK(c)], quer=tuple(q)); e = (leit[min(i + 1, 5)] - leit[i - 1]).normalized(); F.schlauch([c - e * .006, c + e * .006], dick[i] * 1.12, ton(LEDER, 1.3), 12, MATT, HK(c))


@neu("Extra", "M")
def runenbeutel(F):
    """Lederbeutel mit Zugband, davor baumeln drei Steine mit leuchtenden Runen."""
    hueftgurt(F); o = Vector(GELENKE["haenge1"][0]); aus = Vector((o.x, o.y, 0)).normalized(); q = Z.cross(aus); P = lambda x, z, ab=0: o + q * x + Z * z + aus * (.026 + ab); n = 20
    prof = [(-.012, .030), (-.024, .020), (-.034, .017), (-.046, .030), (-.070, .045), (-.098, .050), (-.122, .042), (-.138, .022), (-.142, .002)]; R, C, G = [], [], []
    for z, r in prof: R.append([P(math.cos(w) * r * (1 + .07 * math.sin(6 * w) * (1 if z > -.09 else .3)), z, .012 + math.sin(w) * r * .72) for w in (2 * math.pi * i / n for i in range(n))]); C += [ton(LEDER, 1.35 + .30 * math.sin(6 * 2 * math.pi * i / n)) for i in range(n)]; G += [HK(P(0, z))] * n
    F.ringe(R, C, MATT, G)
    F.schlauch([P(math.cos(w) * .0195, -.034, .012 + math.sin(w) * .015) for w in (2 * math.pi * i / 20 for i in range(21))], .0034, ton(SPITZE, .9), 6, MATT, HK(P(0, -.034)))
    F.schlauch([P(0, .010, -.008), P(0, -.010, .006)], (.013, .005), ton(LEDER, 1.1), 6, MATT, {"huefte": 1}, quer=tuple(q)); F.juwel(P(0, -.094, .050), q, Z, .012, .015, .006, HK(P(0, -.094)))
    runen = [[(0, -1, 0, 1), (0, 1, .8, .3), (0, .3, .8, -.3)], [(-.6, -1, .6, 1), (.6, -1, -.6, 1)], [(0, -1, 0, 1), (0, 1, .7, .4), (0, 1, -.7, .4)]]; stein = farbe("#2e3338")
    for i, (x, l) in enumerate(((-.052, .105), (.056, .090), (.082, .135))):
        c = P(x, -.020 - l, .020 + .006 * i); w = HK(c); b = P(x * .55, .000, .000); F.schlauch([b, b.lerp(c, .5) + aus * .008, c + Z * .020], .0020, ton(SPITZE, .8), 5, MATT, [{"huefte": 1}, HK(b.lerp(c, .5)), w])
        F.kugel(c, (.0175, .0175, .0220), [misch(stein, (.03, .03, .035), .35 * (k % 3) / 2) for k in range(8) for _ in range(12)], 12, 7, MATT, w)
        for x0, z0, x1, z1 in runen[i]: F.schlauch([c + aus * .0168 + q * x0 * .0075 + Z * z0 * .0105, c + aus * .0186 + q * (x0 + x1) * .00375 + Z * (z0 + z1) * .00525, c + aus * .0168 + q * x1 * .0075 + Z * z1 * .0105], .0019, ton(JUWEL, 1.7), 5, LICHT, w)
