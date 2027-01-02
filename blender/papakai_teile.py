"""Baukasten für Beepbobs Exo-Anzug: Skelett, Formen aus Platten und Rohren, dazu die zehn Entwürfe A bis J für
Anzug, Helm, Flügel, Kanone und Schwert. Jedes Teil passt zu jedem anderen.

Statt fertiger Farben trägt jeder Punkt eine Nummer (rot = Farbplatz, grün = Helligkeit). Die Farben setzt erst die
Dia-Show ein, so lässt sich auch der Anstrich frei wählen. Vorn ist -Y, links ist +X.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

HAUPT, HAUPT2, ZWEIT, ZWEIT2, GOLD, SCHMUCK, RAHMEN, STAHL, ENERGIE, KERN, SCHWARZ, SCHEIN = range(12)
def ton(slot, hell=1.0): return ((slot + .5) / 16, hell * .5, 0.0)
def stoff(slot): return LICHT if slot in (ENERGIE, KERN, SCHEIN) else GLANZ

# Kopf und Helm sind weiter oben gezeichnet, als sie sitzen: Der Hals war zu lang. Knochen stehen gleich richtig, die Formen schiebt `senke` vor dem Ausgeben
TIEFER = .06
AM_KOPF = ("kopf", "kabel", "faser", "lid", "braue", "mund")
def senke(F):
    for i, w in enumerate(F.w):
        if w: F.p[i] = Vector(F.p[i]) - Vector((0, 0, TIEFER * sum(g for k, g in w.items() if k.split(".")[0].rstrip("0123456789") in AM_KOPF) / sum(w.values())))
    return F


GELENKE = {
    "huefte": ((0, 0, 1.16), (0, 0, 1.26), None), "bauch": ((0, 0, 1.26), (0, 0, 1.44), "huefte"), "brust": ((0, 0, 1.44), (0, 0, 1.84), "bauch"),
    "hals": ((0, .01, 1.84), (0, 0, 1.93 - TIEFER), "brust"), "kopf": ((0, 0, 1.93 - TIEFER), (0, 0, 2.25 - TIEFER), "hals"),
    "schulter.L": ((.33, 0, 1.76), (.45, 0, 1.78), "brust"),
    "oberarm.L": ((.37, 0, 1.75), (.43, 0, 1.41), "brust"), "unterarm.L": ((.43, 0, 1.41), (.46, -.02, 1.07), "oberarm.L"), "hand.L": ((.46, -.02, 1.07), (.47, -.03, .94), "unterarm.L"),
    "oberschenkel.L": ((.155, 0, 1.12), (.175, -.01, .65), "huefte"), "unterschenkel.L": ((.175, -.01, .65), (.19, .02, .13), "oberschenkel.L"), "fuss.L": ((.19, .02, .13), (.20, -.20, .05), "unterschenkel.L"),
    "duese.L": ((.195, -.01, .0), (.195, -.01, -.2), "fuss.L"),
    "fluegel.L": ((.13, .24, 1.70), (.23, .24, 1.75), "brust"),
}
# Vier Federgruppen je Flügel und ihr Winkel im ausgebreiteten Zustand
FAECHER = {"fa": 64, "fb": 36, "fc": 8, "fd": -22}
WURZEL_F = Vector((.13, .24, 1.70))
for n, w in [(n + m, w) for m in "123" for n, w in FAECHER.items()]:
    a = math.radians(w); GELENKE[n + ".L"] = (tuple(WURZEL_F), tuple(WURZEL_F + Vector((math.cos(a), 0, math.sin(a))) * .3), "fluegel.L")
for n in [n for n in GELENKE if n.endswith(".L")]:
    a, b, e = GELENKE[n]; GELENKE[n[:-1] + "R"] = ((-a[0], *a[1:]), (-b[0], *b[1:]), e.replace(".L", ".R"))
UNTERARM = (Vector(GELENKE["hand.R"][0]) - Vector(GELENKE["unterarm.R"][0])).normalized()
MUENDUNG = Vector(GELENKE["unterarm.R"][0]) + UNTERARM * .86 + Vector((-.075, -.055, 0))
GRIFF = Vector((.475, -.05, .985))
GELENKE |= {"griff": (tuple(GRIFF), tuple(GRIFF + Vector((0, -.15, 0))), "hand.L"), "klinge": (tuple(GRIFF + Vector((0, -.17, 0))), tuple(GRIFF + Vector((0, -1.4, 0))), "griff"),
            "muendung": (tuple(MUENDUNG), tuple(MUENDUNG + UNTERARM * .2), "unterarm.R"), "kugel": (tuple(MUENDUNG), tuple(MUENDUNG + UNTERARM * .2), None)}


class Bau(Form):
    """Form mit Farbplätzen und starrer Bindung an je einen Knochen."""
    bein = 1

    def huelle(self, ringe, slot, b, eck=4.0, n=12, hell=1.0, deckel=(True, True)):
        """Körper aus waagerechten Ringen: (z, x, y, halbe Breite, Tiefe vorn, Tiefe hinten). `eck` 2 ist rund, 6 fast kantig."""
        R = []
        for z, cx, cy, hx, vf, vb in ringe:
            r = []
            for j in range(n):
                a = 2 * math.pi * (j + .5) / n; ca, sa = math.cos(a), math.sin(a); e = 2 / eck
                r.append(Vector((cx + math.copysign(abs(ca) ** e, ca) * hx, cy + math.copysign(abs(sa) ** e, sa) * (vb if sa > 0 else vf), z)))
            R.append(r)
        self.ringe(R, ton(slot, hell), stoff(slot), {b: 1}, deckel)

    def rohr(self, a, richt, prof, slot, b, n=12, hell=1.0, zieh=1.0):
        """Drehteil: prof = (Weg, Radius). slot auch als Liste je Abschnitt: dann einzelne Ringe."""
        a, d = Vector(a), Vector(richt).normalized(); q = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized(); w = d.cross(q)
        ring = lambda t, r: [a + d * t + (q * math.cos(2 * math.pi * j / n) + w * math.sin(2 * math.pi * j / n) * zieh) * max(r, .0008) for j in range(n)]
        self.ringe([ring(t, r) for t, r in prof], ton(slot, hell), stoff(slot), {b: 1})

    def platte(self, umriss, o, u, v, dick, slot, b, fase=.012, hell=1.0, bauch=0.0, hinten=0.0):
        """Panzerplatte: Umriss in den Richtungen u und v, dick nach u x v, mit gebrochener Kante. `bauch` wölbt sie quer."""
        o, u, v = Vector(o), Vector(u), Vector(v); N = u.cross(v).normalized()
        cx, cy = (sum(p[i] for p in umriss) / len(umriss) for i in (0, 1))
        def ring(ein, h):
            r = []
            for x, y in umriss:
                dx, dy = cx - x, cy - y; l = math.hypot(dx, dy) or 1; k = min(ein / l, .8)
                x2, y2 = x + dx * k, y + dy * k
                r.append(o + u * x2 + v * y2 + N * (h - bauch * x2 * x2))
            return r
        if slot in (ENERGIE, KERN, SCHEIN): self.ringe([ring(0, -hinten), ring(0, max(dick - fase, dick * .3)), ring(fase * 1.5, dick)], ton(slot, hell), stoff(slot), {b: 1}); return
        # Rumpf der Platte, blank gescheuerte Kante, darauf eine abgesetzte zweite Lage mit Schattenfuge
        # Alles ein geschlossener Körper, sonst stimmt die Außenseite nicht. An Farbgrenzen liegt der Ring doppelt.
        gross = min(math.hypot(x - cx, y - cy) for x, y in umriss); f = fase * 1.5; k = len(umriss); grund, blank = ton(slot, hell), ton(STAHL, 1.35)
        a, b2, c = ring(0, -hinten), ring(0, max(dick - fase, dick * .3)), ring(f, dick)
        R = [(a, grund), (b2, grund), None, (b2, blank), (c, blank), None, (c, grund)]
        if gross > .05 and dick > .015: R += [(r, grund) for r in (ring(f + .010, dick), ring(f + .011, dick - .006), ring(f + .015, dick - .006), ring(f + .018, dick + .003))]
        else: R.append((ring(f + .3 * gross, dick), grund))
        punkte, farben, fl, davor = [], [], [tuple(reversed(range(k)))], None
        for r in R:
            if r is None: davor = None; continue
            n = len(punkte); punkte += r[0]; farben += [r[1]] * k
            if davor is not None: fl += [(davor + q, davor + (q + 1) % k, n + (q + 1) % k, n + q) for q in range(k)]
            davor = n
        fl.append(tuple(range(davor, davor + k))); self.teil(punkte, fl, farben, GLANZ, {b: 1})

    def leiste(self, punkte, breit, slot, b, hoch=.008, hell=1.0):
        """Schmale Licht- oder Zierleiste entlang einer Linie."""
        self.schlauch(punkte, [(breit, hoch)] * len(punkte), ton(slot, hell), 6, stoff(slot), {b: 1})

    def spiegle(self, von): self.spiegeln(von, len(self.p))


X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
VOR = -Y
def dreh(v, w, achse="X"): return Matrix.Rotation(math.radians(w), 3, achse) @ Vector(v)
def eck5(b, h, s=.35): return [(-b, h * .55), (-b * s, h), (b * s, h), (b, h * .55), (b * .72, -h), (-b * .72, -h)]
def raute(b, h): return [(0, h), (b, 0), (0, -h), (-b, 0)]
def vieleck(n, r, w=0): return [(math.cos(2 * math.pi * i / n + w) * r, math.sin(2 * math.pi * i / n + w) * r) for i in range(n)]


# ---------------------------------------------------------------- Anzug
def anzug(F, breit=1.0, bein=1.0, eck=4.5, kern="sechs", schulter="kante", schien="kante", schurz=True, brustform="keil", streifen=False):
    """Gemeinsamer Aufbau. Die Entwürfe unterscheiden sich in Wucht, Rundung, Schultern, Schienbeinen, Brust und Lichtern."""
    B, E = breit, eck
    # Becken und Taille: dunkler Rahmen mit Rippen, darüber Panzer
    F.huelle([(1.02, 0, .0, .10, .09, .10), (1.10, 0, 0, .17, .12, .13), (1.20, 0, 0, .18, .13, .13), (1.25, 0, 0, .14, .11, .11)], RAHMEN, "huefte", E)
    F.platte([(-.085, .07), (.085, .07), (.055, -.10), (0, -.15), (-.055, -.10)], (0, -.125, 1.15), X, Z, .045, ZWEIT, "huefte", .014)
    F.platte([(-.035, .035), (.035, .035), (.0, -.05)], (0, -.172, 1.165), X, Z, .012, GOLD, "huefte", .004)
    for i in range(4):
        z = 1.265 + i * .045; F.huelle([(z, 0, .005, .135 + .008 * i, .105, .11), (z + .018, 0, .005, .150 + .008 * i, .118, .12), (z + .036, 0, .005, .137 + .008 * i, .106, .11)], RAHMEN, "bauch", 3.5, hell=.85 + .3 * (i % 2))
    F.platte([(-.055, .075), (.055, .075), (.04, -.07), (-.04, -.07)], (0, -.115, 1.36), X, Z, .035, HAUPT2, "bauch", .01)
    s = len(F.p)
    F.platte([(-.03, .07), (.03, .055), (.025, -.06), (-.03, -.07)], (.115, -.085, 1.355), dreh(X, 42, "Z"), Z, .03, HAUPT2, "bauch", .008); F.spiegle(s)
    # Brustkorb
    F.huelle([(1.43, 0, .01, .17 * B, .11, .13), (1.50, 0, .01, .23 * B, .15, .16), (1.64, 0, .01, .30 * B, .17, .18), (1.76, 0, .01, .30 * B, .15, .17), (1.83, 0, .02, .20 * B, .10, .13)], HAUPT2, "brust", E)
    s = len(F.p)
    if brustform == "keil":
        F.platte([(.02, .13), (.17, .15), (.27, .06), (.25, -.07), (.10, -.11), (.02, -.05)], (.01, -.165, 1.67), dreh(X * B, -14, "Z"), dreh(Z, 10), .065, HAUPT, "brust", .022)
        F.platte([(.03, .03), (.20, .06), (.18, -.03), (.06, -.05)], (.01, -.165, 1.515), dreh(X * B, -20, "Z"), dreh(Z, -18), .05, ZWEIT, "brust", .014)
        for i in range(3): F.platte([(0, .012), (.10, .018), (.10, .004), (0, -.004)], (.115 * B, -.253, 1.665 + .030 * i), dreh(X, -14, "Z"), dreh(Z, 10), .008, SCHWARZ if i % 2 else GOLD, "brust", .003)
    elif brustform == "rund":
        F.huelle([(1.55, .13 * B, -.10, .07, .05, .05), (1.60, .135 * B, -.115, .115, .09, .06), (1.69, .14 * B, -.12, .128, .10, .06), (1.76, .13 * B, -.10, .10, .07, .06), (1.80, .12 * B, -.07, .05, .04, .05)], HAUPT, "brust", 2.6)
        F.leiste([(.05, -.20, 1.545), (.14 * B, -.195, 1.53), (.23 * B, -.13, 1.55)], .012, ENERGIE, "brust")
    elif brustform == "lamellen":
        for i in range(4): F.platte([(0, .03), (.24 - .02 * i, .045), (.23 - .02 * i, -.012), (0, -.03)], (.012, -.17 - .012 * (3 - i), 1.755 - .068 * i), dreh(X * B, -17, "Z"), dreh(Z, 12), .035, HAUPT if i % 2 == 0 else ZWEIT, "brust", .010); F.leiste([(.03, -.215 - .012 * (3 - i), 1.733 - .068 * i), (.22 * B, -.16, 1.738 - .068 * i)], .005, GOLD, "brust", .005)
    elif brustform == "schale":
        F.platte([(.0, .16), (.12, .17), (.25, .09), (.28, -.02), (.16, -.16), (.0, -.20)], (0, -.165, 1.66), dreh(X * B, -12, "Z"), dreh(Z, 6), .07, HAUPT, "brust", .03)
        F.leiste([(.04, -.248, 1.53), (.15 * B, -.222, 1.60), (.235 * B, -.185, 1.70)], .007, SCHEIN, "brust")
    # Kragen und Rücken
    F.platte([(.0, -.02), (.10, .0), (.13, .10), (.09, .13), (.0, .05)], (.055, -.08, 1.83), dreh(X, 38, "Z"), dreh(Z, -20), .03, ZWEIT, "brust", .010); F.spiegle(s)
    F.huelle([(1.80, 0, .015, .085, .075, .08), (1.90, 0, .012, .072, .065, .07)], RAHMEN, "hals", 2.4)
    F.huelle([(1.46, 0, .19, .10, .05, .06), (1.54, 0, .20, .15, .06, .09), (1.74, 0, .20, .16, .06, .10), (1.82, 0, .19, .11, .05, .06)], ZWEIT2, "brust", E)
    s = len(F.p)
    F.rohr((.085, .27, 1.52), (.12, .55, -1), [(-.02, .03), (0, .045), (.09, .055), (.12, .062), (.12, .046), (.06, .035)], STAHL, "brust", 12); F.rohr((.085, .27, 1.52), (.12, .55, -1), [(.075, .001), (.076, .038), (.085, .001)], ENERGIE, "brust", 10); F.spiegle(s)
    # Kern in der Brust
    o = Vector((0, -.215, 1.60))
    if kern == "sechs": F.platte(vieleck(6, .062), o, X, Z, .03, STAHL, "brust", .008); F.platte(vieleck(6, .042), o + VOR * .026, X, Z, .014, ENERGIE, "brust", .006)
    elif kern == "ring": F.rohr(o, VOR, [(0, .075), (.03, .075), (.04, .062), (.03, .050), (0, .05)], GOLD, "brust", 18); F.rohr(o, VOR, [(0, .046), (.018, .044), (.03, .03), (.034, .001)], ENERGIE, "brust", 14)
    elif kern == "v": F.leiste([(-.15, -.232, 1.725), (0, -.262, 1.565), (.15, -.232, 1.725)], .013, ENERGIE, "brust", .010)
    elif kern == "raute": F.platte(raute(.055, .095), o, X, Z, .04, GOLD, "brust", .008); F.platte(raute(.036, .066), o + VOR * .036, X, Z, .02, ENERGIE, "brust", .014)
    elif kern == "schirm":
        F.platte([(-.10, .055), (.10, .055), (.10, -.045), (-.10, -.045)], o + VOR * .01, X, dreh(Z, 4), .035, STAHL, "brust", .008); F.platte([(-.085, .042), (.085, .042), (.085, -.034), (-.085, -.034)], o + VOR * .042, X, dreh(Z, 4), .006, SCHWARZ, "brust", .002)
        for i, h in enumerate((.02, .045, .03, .06, .038, .052, .025)): F.platte([(0, h), (.015, h), (.015, 0), (0, 0)], o + Vector((-.072 + .021 * i, -.049, -.028)), X, Z, .004, ENERGIE if i % 3 else SCHEIN, "brust", .001)

    s = len(F.p)
    # Schultern: folgen halb dem Arm
    F.kugel((.355, 0, 1.75), .075, ton(RAHMEN), 12, 8, GLANZ, {"schulter.L": 1})
    if schulter == "kante":
        F.huelle([(1.62, .43, 0, .055, .10, .10), (1.69, .435, 0, .105, .135, .135), (1.80, .42, 0, .125, .14, .14), (1.87, .395, 0, .09, .10, .10)], HAUPT, "schulter.L", E)
        F.platte([(-.10, .09), (.10, .09), (.075, -.10), (0, -.155), (-.075, -.10)], (.535, 0, 1.76), Y, dreh(Z, -8, "Y"), .035, ZWEIT, "schulter.L", .012); F.platte([(-.05, .03), (.05, .03), (0, -.05)], (.572, 0, 1.775), Y, dreh(Z, -8, "Y"), .012, GOLD, "schulter.L", .004)
        F.rohr((.45, -.13, 1.74), VOR, [(0, .03), (.02, .03), (.02, .02), (.008, .018)], SCHWARZ, "schulter.L", 10)
    elif schulter == "kuppel":
        F.kugel((.44, 0, 1.75), (.185, .20, .175), ton(HAUPT), 18, 11, GLANZ, {"schulter.L": 1}, lambda d, q: q if d.z > -.35 else Vector((q.x, q.y, -.35 * .175 + (q.z + .35 * .175) * .15)))
        F.rohr((.44, 0, 1.692), Z, [(0, .19), (.0, .215), (.035, .215), (.045, .20)], GOLD, "schulter.L", 20)
        for w in range(6): a = math.radians(-75 + 30 * w); F.rohr((.44 + math.cos(a) * .213, math.sin(a) * .213, 1.71), (math.cos(a), math.sin(a), 0), [(0, .014), (.008, .012), (.010, .001)], STAHL, "schulter.L", 7)
        F.platte(vieleck(6, .06), (.612, 0, 1.79), Y, dreh(Z, -28, "Y"), .02, ZWEIT, "schulter.L", .006)
    elif schulter == "spitz":
        for i in range(3): F.platte([(-.12 + .02 * i, .02), (-.05, .12), (.05, .12), (.12 - .02 * i, .02), (.04, -.17), (-.04, -.17)], (.415 + .042 * i, 0, 1.845 - .058 * i), Y, dreh(Z, -62 + 25 * i, "Y"), .03, [ZWEIT, HAUPT, HAUPT2][i], "schulter.L", .012)
        F.platte([(-.045, 0), (.045, 0), (.012, .30), (-.012, .30)], (.47, .0, 1.86), Y, dreh(Z, 38, "Y"), .03, HAUPT, "schulter.L", .012, hinten=.02); F.leiste([(.50, 0, 1.88), (.665, 0, 2.09)], .006, ENERGIE, "schulter.L")
    elif schulter == "sode":
        for i in range(5): F.platte([(-.135, .035), (.135, .035), (.145, -.035), (-.145, -.035)], (.435 + .028 * i, 0, 1.845 - .064 * i), Y, dreh(Z, -34 + 5 * i, "Y"), .025, HAUPT if i % 2 == 0 else ZWEIT, "schulter.L", .008, bauch=1.6); F.leiste([(.462 + .031 * i, -.13, 1.823 - .064 * i), (.478 + .031 * i, 0, 1.823 - .064 * i), (.462 + .031 * i, .13, 1.823 - .064 * i)], .006, GOLD, "schulter.L", .005)
        F.huelle([(1.78, .38, 0, .07, .10, .10), (1.86, .38, 0, .08, .11, .11), (1.89, .37, 0, .05, .07, .07)], HAUPT2, "schulter.L", 3)
    elif schulter == "ei":
        F.kugel((.43, 0, 1.755), (.135, .145, .165), ton(HAUPT), 18, 12, GLANZ, {"schulter.L": 1}); F.rohr((.43, 0, 1.755), (1, 0, .12), [(.11, .07), (.135, .07), (.143, .058), (.135, .048)], SCHEIN, "schulter.L", 18)
    elif schulter == "kristall":
        for w, l, q in ((-28, .30, 0), (6, .36, .02), (40, .26, .0)): d = dreh(Z, 52 - w * .4, "Y"); F.rohr(Vector((.41, w * .0028, 1.74)), d + Y * w * .010, [(0, .05), (.06, .072), (l * .7, .05), (l, .002)], SCHEIN if w == 6 else HAUPT, "schulter.L", 6)
        F.huelle([(1.63, .43, 0, .06, .10, .10), (1.72, .43, 0, .11, .13, .13), (1.80, .41, 0, .10, .12, .12)], ZWEIT, "schulter.L", 5, 8)
    # Arme
    F.rohr((.40, 0, 1.68), (.06, 0, -.34), [(0, .062), (.03, .072), (.20, .066), (.24, .052)], RAHMEN, "oberarm.L", 12); F.huelle([(1.47, .42, 0, .068, .068, .068), (1.52, .415, 0, .084, .082, .08), (1.60, .405, 0, .080, .080, .078)], HAUPT, "oberarm.L", E)
    F.kugel((.43, 0, 1.41), .066, ton(RAHMEN), 12, 8, GLANZ, {"unterarm.L": 1}); F.rohr((.355, 0, 1.41), X, [(0, .035), (.01, .045), (.14, .045), (.15, .035)], STAHL, "unterarm.L", 12); F.platte(raute(.045, .065), (.435, .06, 1.42), -X, Z, .03, ZWEIT, "unterarm.L", .01)
    k = 1.08 if schien != "rund" else 1.0
    F.huelle([(1.08, .458, -.02, .062, .060, .060), (1.13, .457, -.018, .083 * k, .078, .078), (1.26, .448, -.008, .096 * k, .092, .096), (1.35, .438, 0, .080, .078, .085)], HAUPT, "unterarm.L", E)
    F.platte([(-.045, .10), (.045, .10), (.05, -.05), (.03, -.13), (-.03, -.13), (-.05, -.05)], (.545, -.012, 1.23), Y, dreh(Z, -5, "Y"), .024, ZWEIT, "unterarm.L", .009)
    # Hände: gepanzerte Faust
    F.huelle([(.93, .470, -.035, .034, .045, .035), (.97, .470, -.032, .045, .055, .045), (1.04, .464, -.024, .046, .052, .046), (1.075, .46, -.02, .040, .042, .042)], RAHMEN, "hand.L", 4)
    F.platte([(-.042, .038), (.042, .038), (.036, -.04), (-.036, -.04)], (.507, -.028, 1.01), Y, Z, .018, HAUPT, "hand.L", .006)
    for i in range(4): F.rohr((.488, -.070 + .025 * i, .955), (-1, 0, -.25), [(0, .012), (.012, .0145), (.06, .0145), (.072, .010)], STAHL, "hand.L", 7)
    # Schurz
    if schurz:
        F.platte([(-.055, .04), (.06, .05), (.075, -.10), (.02, -.20), (-.06, -.13)], (.115, -.135, 1.13), dreh(X, 22, "Z"), dreh(Z, -9), .03, HAUPT, "huefte", .011); F.platte([(-.07, .05), (.07, .05), (.08, -.14), (0, -.22), (-.08, -.14)], (.205, .0, 1.15), Y, dreh(Z, -14, "Y"), .034, ZWEIT, "huefte", .012); F.platte([(-.07, .05), (.05, .05), (.06, -.10), (-.03, -.21), (-.08, -.12)], (.10, .14, 1.13), dreh(-X, -16, "Z"), dreh(Z, 10), .03, HAUPT2, "huefte", .011)
    else: F.kugel((.17, 0, 1.12), (.075, .10, .10), ton(HAUPT), 12, 8, GLANZ, {"huefte": 1})
    # Beine
    L = bein
    F.kugel((.155, 0, 1.10), .085, ton(RAHMEN), 12, 8, GLANZ, {"oberschenkel.L": 1})
    F.huelle([(.70, .175, -.008, .066, .066, .064), (.76, .174, -.008, .086 * L, .088, .080), (.92, .166, -.004, .100 * L, .106, .098), (1.04, .158, 0, .086, .092, .090)], HAUPT, "oberschenkel.L", E); F.platte([(-.05, .11), (.05, .11), (.042, -.12), (-.042, -.12)], (.168, -.105, .90), X, dreh(Z, -3), .02, HAUPT2, "oberschenkel.L", .009)
    F.rohr((.10, -.005, .65), X, [(0, .045), (.012, .062), (.138, .062), (.15, .045)], STAHL, "unterschenkel.L", 14)
    if schien == "kante":
        F.huelle([(.12, .19, .02, .058, .055, .060), (.17, .19, .02, .098 * L, .085, .110), (.30, .187, .02, .112 * L, .098, .140), (.46, .182, .005, .100 * L, .100, .120), (.58, .177, -.005, .080, .085, .085)], HAUPT, "unterschenkel.L", E)
        F.platte([(-.055, .20), (.055, .20), (.075, .02), (.045, -.21), (-.045, -.21), (-.075, .02)], (.186, -.092, .37), X, dreh(Z, -1), .034, ZWEIT, "unterschenkel.L", .014); F.platte([(-.06, .04), (0, .12), (.06, .04), (.045, -.07), (-.045, -.07)], (.176, -.078, .655), X, dreh(Z, 6), .045, HAUPT, "unterschenkel.L", .016); F.platte([(-.024, .02), (0, .06), (.024, .02), (0, -.04)], (.176, -.122, .66), X, dreh(Z, 6), .012, GOLD, "unterschenkel.L", .004)
        F.platte([(-.05, .16), (.05, .14), (.08, -.10), (.02, -.15), (-.06, -.08)], (.292, .045, .36), Y, dreh(Z, 6, "Y"), .025, HAUPT2, "unterschenkel.L", .010)
    elif schien == "rund":
        F.huelle([(.12, .19, .02, .060, .058, .060), (.20, .19, .02, .082 * L, .080, .092), (.34, .187, .02, .092 * L, .095, .122), (.50, .18, .0, .084, .096, .100), (.60, .177, -.005, .068, .075, .075)], HAUPT, "unterschenkel.L", 2.4, 14); F.kugel((.176, -.055, .655), (.068, .062, .085), ton(ZWEIT), 14, 9, GLANZ, {"unterschenkel.L": 1}); F.leiste([(.155, -.075, .56), (.187, -.088, .40), (.19, -.066, .20)], .009, ENERGIE, "unterschenkel.L")
    elif schien == "klotz":
        F.huelle([(.12, .19, .02, .07, .065, .07), (.16, .195, .02, .135, .125, .14), (.34, .195, .02, .140, .130, .150), (.50, .187, .01, .115, .115, .125), (.58, .18, 0, .085, .09, .09)], HAUPT, "unterschenkel.L", 5); F.platte([(-.075, .09), (.075, .09), (.085, -.06), (-.085, -.06)], (.18, -.085, .65), X, dreh(Z, 5), .06, ZWEIT, "unterschenkel.L", .018)
        for z in (.22, .45): F.huelle([(z, .195, .02, .142, .134, .152), (z + .035, .195, .02, .142, .134, .150)], GOLD, "unterschenkel.L", 5)
        F.rohr((.33, .06, .46), (.1, 0, -1), [(0, .02), (.01, .034), (.20, .034), (.22, .02)], STAHL, "unterschenkel.L", 10)
    elif schien == "dorn":
        F.huelle([(.12, .19, .02, .055, .055, .055), (.18, .19, .02, .085 * L, .080, .100), (.32, .187, .02, .095 * L, .092, .130), (.48, .18, 0, .082, .092, .105), (.59, .177, -.005, .066, .075, .075)], HAUPT2, "unterschenkel.L", E); F.platte([(-.05, .10), (0, .34), (.05, .10), (.062, -.06), (.03, -.26), (-.03, -.26), (-.062, -.06)], (.184, -.088, .45), X, dreh(Z, -2), .038, HAUPT, "unterschenkel.L", .016); F.leiste([(.186, -.132, .22), (.183, -.135, .64)], .007, ENERGIE, "unterschenkel.L")
        F.platte([(-.02, .10), (.05, .06), (.16, .16), (.05, -.10), (-.02, -.14)], (.205, .11, .42), Y, dreh(Z, 0), .028, ZWEIT, "unterschenkel.L", .010)
    # Wadendüse und Füße
    F.rohr((.19, .13, .40), (0, .35, -1), [(0, .028), (.02, .042), (.12, .050), (.15, .055), (.15, .040), (.08, .03)], STAHL, "unterschenkel.L", 10); F.kugel((.19, .02, .125), .055, ton(RAHMEN), 10, 7, GLANZ, {"fuss.L": 1})
    v = 1.18 if schien == "klotz" else 1.0
    F.huelle([(.012, .20, -.02, .088 * v, .235, .125), (.035, .20, -.02, .098 * v, .25, .135), (.07, .20, -.01, .092 * v, .20, .125), (.115, .195, .01, .072, .09, .09)], ZWEIT, "fuss.L", 3.2 if schien == "rund" else 4.5)
    F.platte([(-.055, .05), (.055, .05), (.066, -.07), (.03, -.12), (-.03, -.12), (-.066, -.07)], (.20, -.13, .068), X, dreh(Y, 14), .03, HAUPT, "fuss.L", .012); F.huelle([(0, .20, -.02, .080 * v, .22, .11), (.014, .20, -.02, .080 * v, .22, .11)], SCHWARZ, "fuss.L", 3.5)
    for y in (-.13, .05): F.rohr((.20, y, .012), -Z, [(-.01, .030), (0, .040), (.012, .040), (.012, .028), (.002, .024)], STAHL, "fuss.L", 10); F.rohr((.20, y, .010), -Z, [(0, .001), (.001, .024), (.005, .001)], ENERGIE, "fuss.L", 8)
    if streifen: F.leiste([(.262, -.055, 1.03), (.262, -.06, .80)], .006, ENERGIE, "oberschenkel.L"); F.leiste([(.483, -.075, 1.33), (.505, -.08, 1.14)], .006, ENERGIE, "unterarm.L")
    # Flammen der Düsen, im Stehen unsichtbar klein
    for y in (-.13, .05): F.rohr((.20, y, .0), -Z, [(0, .030), (.09, .062), (.26, .046), (.62, .001)], ENERGIE, "duese.L", 8); F.rohr((.20, y, -.002), -Z, [(0, .036), (.08, .066), (.15, .040), (.30, .001)], KERN, "duese.L", 8)
    F.spiegle(s)


ANZUEGE = {
    "A": dict(kern="raute", schulter="kante", schien="kante"),
    "B": dict(breit=.94, bein=.92, eck=6, kern="v", schulter="spitz", schien="dorn", brustform="schale"),
    "C": dict(breit=1.16, bein=1.14, eck=4, kern="ring", schulter="kuppel", schien="klotz", brustform="rund"),
    "D": dict(breit=.96, bein=.94, eck=3, kern="v", schulter="ei", schien="kante", brustform="keil", streifen=True),
    "E": dict(eck=6, kern="raute", schulter="kristall", schien="dorn", brustform="keil"),
    "F": dict(breit=1.04, eck=4.5, kern="ring", schulter="sode", schien="kante", brustform="lamellen"),
    "G": dict(eck=3.4, kern="ring", schulter="kante", schien="dorn", brustform="lamellen"),
    "H": dict(breit=1.05, eck=5, kern="schirm", schulter="kuppel", schien="kante", brustform="keil"),
    "I": dict(breit=.98, bein=.9, eck=2.6, kern="sechs", schulter="ei", schien="dorn", brustform="schale", schurz=False, streifen=True),
    "J": dict(breit=.98, eck=2.4, kern="ring", schulter="ei", schien="rund", brustform="rund", schurz=False, streifen=True),
}
def zusatz(F, k):
    """Was nur dieser Anzug hat."""
    if k == "B":
        s = len(F.p); F.platte([(0, .02), (.05, .0), (.16, .30), (.10, .24)], (.10, -.02, 1.84), X, dreh(Z, -20), .02, HAUPT, "brust", .008); F.spiegle(s)
    if k == "C":
        s = len(F.p)
        for i in range(5): F.platte([(0, 0), (.024, 0), (.044, .04), (.02, .04)], (.05 + .044 * i, -.225 + .010 * i, 1.475), dreh(X, 14, "Z"), Z, .012, GOLD if i % 2 else SCHWARZ, "brust", .003)
        F.rohr((.20, .23, 1.62), Z, [(0, .03), (.02, .055), (.30, .055), (.34, .04), (.42, .04), (.42, .03)], STAHL, "brust", 12); F.spiegle(s)
    if k == "D": F.platte([(-.02, 0), (.02, 0), (.012, .34), (-.012, .30)], (0, .27, 1.68), X, dreh(Z, -34), .03, ZWEIT, "brust", .01)
    if k == "F": F.schlauch([(-.20, -.10, 1.22), (0, -.165, 1.235), (.20, -.10, 1.22), (.21, .10, 1.22), (0, .16, 1.23), (-.21, .10, 1.22), (-.20, -.10, 1.22)], .026, ton(GOLD), 8, GLANZ, {"huefte": 1})
    if k == "G":
        for i in range(9): a = math.radians(-64 + 16 * i); F.platte([(-.022, .0), (.022, .0), (.026, -.13), (0, -.16), (-.026, -.13)], (math.sin(a) * .235, -math.cos(a) * .205 + .01, 1.835 - .035 * math.cos(a)), (math.cos(a), math.sin(a), 0), dreh(dreh(Z, -34), math.degrees(a), "Z"), .016, GOLD if i % 2 == 0 else SCHMUCK, "brust", .005)
        F.platte([(-.05, .06), (.05, .06), (.066, -.40), (-.066, -.40)], (0, -.178, 1.09), X, dreh(Z, -4), .014, SCHMUCK, "huefte", .005); F.leiste([(0, -.198, 1.12), (0, -.225, .74)], .012, GOLD, "huefte")
    if k == "H":      # Basteleien: Antennen, Kabel, Werkzeug, Flicken
        F.rohr((-.20, .22, 1.78), (-.1, .1, 1), [(0, .02), (.03, .012), (.05, .006), (.55, .004)], STAHL, "brust", 6); F.kugel((-.255, .275, 2.33), .02, ton(SCHEIN), 8, 6, LICHT, {"brust": 1}); F.rohr((.21, .24, 1.78), (.15, .05, 1), [(0, .03), (.05, .02), (.16, .02)], STAHL, "brust", 8); F.rohr((.236, .245, 1.95), (.25, -.75, .5), [(0, .02), (.01, .07), (.05, .125), (.055, .12), (.02, .05), (.03, .008), (.09, .008)], GOLD, "brust", 14)
        for q in (-1, 1): F.schlauch([(q * .12, -.20, 1.52), (q * .21, -.19, 1.44), (q * .19, -.10, 1.32), (q * .13, -.02, 1.27)], .013, ton(GOLD if q > 0 else SCHMUCK), 7, GLANZ, {"bauch": 1})
        F.platte([(-.05, .04), (.05, .05), (.045, -.04), (-.05, -.05)], (-.19, -.215, 1.705), dreh(X, 12, "Z"), dreh(Z, 10), .012, SCHMUCK, "brust", .003); F.kasten((.245, -.05, 1.03), (.09, .12, .13), ton(ZWEIT2), .015, GLANZ, {"huefte": 1}); F.rohr((.245, -.06, 1.09), (0.1, -.2, 1), [(0, .012), (.08, .012), (.085, .03), (.11, .03), (.115, .012)], STAHL, "huefte", 6)
    if k == "I":
        s = len(F.p)
        for i in range(4): F.leiste([(.03, -.128 - .004 * i, 1.29 + .045 * i), (.12, -.092, 1.30 + .045 * i)], .008, SCHEIN if i % 2 else ENERGIE, "bauch")
        F.platte([(0, .0), (.06, .02), (.15, .20), (.03, .11)], (.42, .08, 1.38), Y, dreh(Z, -10, "Y"), .025, ZWEIT, "unterarm.L", .010); F.spiegle(s)
