"""Zehn Helme, Flügel, Kanonen und Lichtschwerter für Beepbop, je Buchstabe A bis J. Baukasten in papakai_teile.py."""
from papakai_teile import *


# ---------------------------------------------------------------- Helme
def auge(F, umriss, o, w=12, slot=ENERGIE, neig=0, dick=.012):
    F.platte(umriss, o, dreh(X, w, "Z"), dreh(Z, neig), dick, slot, "kopf", .004)


def visier(F, w, z0, z1, r, slot, n=10, y=.004, flach=1.0):
    """Gebogenes Sichtband von -w bis w Grad."""
    winkel = [math.radians(-w + 2 * w * i / n) for i in range(n + 1)]
    ring = lambda d: [Vector((math.sin(a) * (r + d), -math.cos(a) * (r + d + y) * flach, z0)) for a in winkel] + [Vector((math.sin(a) * (r + d - .003), -math.cos(a) * (r + d + y - .003) * flach, z1)) for a in reversed(winkel)]
    F.ringe([ring(-.03), ring(.006)], ton(slot), stoff(slot), {"kopf": 1})


def helm_a(F):      # Erzengel: Strahlenkranz statt Krone, ruhiges Gesicht mit Mundschutz
    F.huelle([(1.93, 0, .0, .070, .075, .08), (1.98, 0, -.005, .098, .105, .105), (2.08, 0, 0, .118, .125, .13), (2.17, 0, .005, .108, .115, .125), (2.235, 0, .012, .062, .07, .08)], HAUPT, "kopf", 3.4)
    F.platte([(-.075, .035), (.075, .035), (.058, -.03), (-.058, -.03)], (0, -.108, 2.06), X, dreh(Z, 2), .018, SCHWARZ, "kopf", .006)
    F.platte([(-.052, .055), (0, .075), (.052, .055), (.046, -.03), (.018, -.065), (-.018, -.065), (-.046, -.03)], (0, -.100, 1.99), X, dreh(Z, -8), .034, ZWEIT, "kopf", .012)
    s = len(F.p); auge(F, [(.0, -.004), (.052, .014), (.056, .026), (.004, .010)], (.012, -.128, 2.058), 14)
    F.platte([(-.02, .05), (.04, .07), (.05, -.05), (.0, -.10), (-.025, -.04)], (.108, -.02, 2.04), dreh(X, 76, "Z"), Z, .022, HAUPT2, "kopf", .008)
    for w, l in ((14, .27), (34, .24), (54, .20), (73, .17)):
        d = Vector((math.sin(math.radians(w)), .16, math.cos(math.radians(w))))
        F.platte([(-.013, 0), (.013, 0), (.017, l * .7), (0, l), (-.017, l * .7)], Vector((0, -.055, 2.115)) + d * .10, -d.cross(Y).normalized(), d, .014, GOLD, "kopf", .005, hinten=.004)
    F.spiegle(s); F.platte(raute(.026, .042), (0, -.120, 2.155), X, dreh(Z, -18), .024, GOLD, "kopf", .006); F.platte(raute(.015, .027), (0, -.143, 2.148), X, dreh(Z, -18), .012, ENERGIE, "kopf", .006)


def helm_b(F):      # Nachtfalke: Raubvogelhaube mit Schnabel, ganz schmale Augen
    F.huelle([(1.93, 0, .005, .062, .06, .08), (1.99, 0, 0, .092, .10, .11), (2.07, 0, .005, .108, .115, .14), (2.15, 0, .02, .092, .10, .14), (2.21, 0, .04, .05, .06, .09)], HAUPT, "kopf", 4.5, 10)
    F.platte([(0, .115), (.05, .06), (.034, -.03), (0, -.085), (-.034, -.03), (-.05, .06)], (0, -.088, 2.07), X, dreh(Z, 24), .05, ZWEIT, "kopf", .024)
    s = len(F.p); auge(F, [(.0, 0), (.074, .030), (.084, .046), (.012, .012)], (.022, -.118, 2.052), 26, dick=.010)
    for i, (l, w) in enumerate(((.30, 30), (.25, 46), (.19, 64))):
        d = Vector((.30 + .08 * i, 1, 0)).normalized(); d = (d + Z * math.tan(math.radians(78 - w))).normalized()
        F.platte([(-.022, 0), (.020, 0), (.014, l * .7), (0, l)], (.075, .02 + .012 * i, 2.16 - .04 * i), d.cross(X).normalized(), d, .014, [HAUPT, ZWEIT, HAUPT2][i], "kopf", .005, hinten=.005)
    F.platte([(-.02, .05), (.05, .05), (.02, -.09), (-.02, -.06)], (.088, -.05, 2.0), dreh(X, 55, "Z"), Z, .02, HAUPT2, "kopf", .008); F.spiegle(s)
    F.leiste([(0, -.135, 2.145), (0, -.10, 2.20), (0, .02, 2.235), (0, .13, 2.19)], .007, ENERGIE, "kopf")


def helm_c(F):      # Titan: Taucherglocke, ein breites Sichtband
    F.huelle([(1.90, 0, .0, .13, .13, .13), (1.93, 0, 0, .15, .15, .15), (1.96, 0, 0, .13, .13, .14)], GOLD, "kopf", 2.2, 20)
    F.kugel((0, 0, 2.06), (.148, .152, .158), ton(HAUPT), 20, 13, GLANZ, {"kopf": 1})
    for z, r in ((2.030, .158), (2.110, .150)): F.huelle([(z - .008, 0, -.006, r, r + .006, r - .03), (z + .008, 0, -.006, r - .001, r + .005, r - .03)], STAHL, "kopf", 2, 20)
    visier(F, 62, 2.042, 2.098, .1535, ENERGIE)
    F.platte([(-.055, .03), (.055, .03), (.065, -.03), (.04, -.06), (-.04, -.06), (-.065, -.03)], (0, -.135, 1.985), X, dreh(Z, -10), .035, STAHL, "kopf", .010)
    for i in range(5): F.platte([(-.005, .022), (.005, .022), (.005, -.03), (-.005, -.03)], (-.036 + .018 * i, -.168, 1.98), X, dreh(Z, -10), .008, SCHWARZ, "kopf", .002)
    s = len(F.p); F.rohr((.135, 0, 2.05), X, [(0, .055), (.03, .055), (.04, .04), (.055, .04), (.055, .02)], ZWEIT, "kopf", 14)
    F.rohr((.09, -.075, 2.185), VOR, [(0, .02), (.02, .032), (.05, .032), (.05, .024)], STAHL, "kopf", 12); F.rohr((.09, -.075, 2.185), VOR, [(.03, .001), (.044, .024), (.050, .001)], SCHEIN, "kopf", 10); F.spiegle(s)
    F.huelle([(2.20, 0, .02, .03, .10, .10), (2.235, 0, .02, .022, .08, .08)], ZWEIT, "kopf", 4)


def helm_d(F):      # Komet: Rennfahrerhelm mit Heckflosse und Spiegelvisier
    F.huelle([(1.93, 0, .0, .070, .08, .08), (1.98, 0, -.01, .105, .125, .11), (2.06, 0, 0, .120, .130, .15), (2.14, 0, .02, .112, .115, .16), (2.20, 0, .04, .085, .085, .14), (2.235, 0, .06, .04, .05, .09)], HAUPT, "kopf", 2.4, 18)
    visier(F, 78, 2.022, 2.105, .120, SCHWARZ, y=.012)
    s = len(F.p); auge(F, [(0, .0), (.06, .020), (.062, .030), (.0, .012)], (.016, -.137, 2.052), 22, dick=.008)
    F.platte([(-.05, .03), (.08, .04), (.10, -.01), (-.05, -.03)], (.112, .02, 2.03), Y, Z, .016, ZWEIT, "kopf", .006); F.spiegle(s)
    F.platte([(0, 0), (.16, .02), (.30, .17), (.20, .15), (.04, .07)], (0, .0, 2.20), Y, Z, .010, ZWEIT, "kopf", .004, hinten=.010); F.leiste([(0, .06, 2.275), (0, .20, 2.355), (0, .295, 2.375)], .005, ENERGIE, "kopf")
    F.platte([(-.04, .02), (.04, .02), (.025, -.03), (-.025, -.03)], (0, -.128, 1.978), X, dreh(Z, -14), .016, ZWEIT, "kopf", .005)


def helm_e(F):      # Kristallritter: Topfhelm mit Kreuzschlitz und Kristallkamm
    F.huelle([(1.925, 0, -.005, .075, .085, .08), (1.97, 0, -.01, .098, .115, .10), (2.07, 0, 0, .112, .122, .125), (2.16, 0, .005, .108, .112, .12), (2.21, 0, .01, .072, .075, .085)], HAUPT, "kopf", 3.2, 14)
    F.platte([(0, .13), (.075, .08), (.066, -.05), (0, -.12), (-.066, -.05), (-.075, .08)], (0, -.098, 2.045), X, dreh(Z, 3), .036, ZWEIT, "kopf", .020)
    s = len(F.p); auge(F, [(.0, -.006), (.066, .010), (.064, .024), (.0, .008)], (.002, -.131, 2.070), 16)
    for z in (1.975, 1.998, 2.021): F.platte([(0, .004), (.030, .007), (.030, .001), (0, -.003)], (.010, -.136, z), dreh(X, 14, "Z"), Z, .004, SCHWARZ, "kopf", .001)
    F.rohr((.105, .01, 2.10), (.75, .45, .75), [(0, .026), (.05, .030), (.17, .001)], SCHEIN, "kopf", 6); F.spiegle(s)
    for i, (y, l) in enumerate(((-.07, .12), (-.015, .20), (.045, .17), (.095, .11))): F.rohr((0, y, 2.185 - .012 * i), (0, .18 + .2 * i, 1), [(0, .022), (l * .35, .027), (l, .001)], SCHEIN, "kopf", 6)
    F.leiste([(0, -.140, 1.95), (0, -.142, 2.05)], .005, GOLD, "kopf")


def helm_f(F):      # Samurai: Nackenschirm aus Lamellen, Halbmond, grimmige Maske
    F.huelle([(1.935, 0, 0, .066, .07, .07), (1.99, 0, -.01, .088, .10, .09), (2.07, 0, -.005, .098, .108, .11), (2.12, 0, 0, .098, .10, .11)], SCHWARZ, "kopf", 3)
    F.kugel((0, .005, 2.11), (.125, .135, .118), ton(HAUPT), 18, 10, GLANZ, {"kopf": 1}, lambda d, q: Vector((q.x, q.y, max(q.z, -.01))))
    F.platte([(-.115, .0), (-.06, .034), (.06, .034), (.115, .0), (.08, -.022), (-.08, -.022)], (0, -.118, 2.108), X, dreh(Z, 38), .016, ZWEIT, "kopf", .006, bauch=2.5)
    n = 11
    for i in range(3):
        r, z = .135 + .026 * i, 2.075 - .042 * i
        ring = lambda dr, dz: [Vector((math.sin(a) * (r + dr), -math.cos(a) * (r + dr) + .01, z + dz)) for a in (math.radians(68 + 224 * j / n) for j in range(n + 1))]
        dicker = lambda l: l + [Vector((p.x * 1.05, p.y * 1.05, p.z + .008)) for p in reversed(l)]
        F.ringe([dicker(ring(-.012, .020)), dicker(ring(.022, -.026))], ton(HAUPT if i % 2 == 0 else ZWEIT), GLANZ, {"kopf": 1})
    s = len(F.p); auge(F, [(.0, -.008), (.052, .016), (.054, .028), (.004, .010)], (.014, -.110, 2.062), 18)
    F.platte([(-.0, .03), (.05, .035), (.045, -.02), (.02, -.05), (0, -.03)], (.004, -.098, 1.995), dreh(X, 16, "Z"), dreh(Z, -8), .026, ZWEIT, "kopf", .009); F.platte([(0, .012), (.016, .014), (.012, -.018)], (.020, -.128, 1.975), dreh(X, 16, "Z"), Z, .010, GOLD, "kopf", .003)
    P = [Vector((math.sin(math.radians(w)) * .185, -.135 - .01 * w / 60, 2.315 - math.cos(math.radians(w)) * .165)) for w in (0, 22, 44, 66, 88, 108)]
    F.schlauch(P, [(.030 * (1 - i / 5.6), .008) for i in range(6)], ton(GOLD), 6, GLANZ, {"kopf": 1}); F.spiegle(s)
    F.platte(vieleck(8, .026), (0, -.142, 2.160), X, dreh(Z, -12), .016, ENERGIE, "kopf", .006)


def helm_g(F):      # Sonnenfalke: Falkengesicht, gestreiftes Kopftuch aus Metall, Sonnenscheibe
    F.huelle([(1.93, 0, 0, .064, .07, .08), (1.99, 0, -.01, .086, .105, .10), (2.07, 0, -.005, .100, .118, .12), (2.15, 0, 0, .094, .105, .12), (2.21, 0, .01, .055, .065, .08)], SCHMUCK, "kopf", 2.6, 14)
    F.platte([(0, .09), (.030, .035), (.026, -.03), (0, -.085), (-.026, -.03), (-.030, .035)], (0, -.108, 2.035), X, dreh(Z, 16), .055, GOLD, "kopf", .022)
    s = len(F.p); auge(F, [(.0, -.002), (.030, .016), (.064, .010), (.030, -.010)], (.026, -.112, 2.062), 24); F.leiste([(.034, -.112, 2.046), (.060, -.100, 2.005), (.072, -.085, 1.975)], .006, SCHWARZ, "kopf")
    for i in range(7): F.platte([(-.030, .011), (.034, .011), (.034, -.011), (-.030, -.011)], (.108 + .012 * math.sin(i / 6 * 3.1), -.020 - .006 * i, 2.165 - .034 * i), dreh(X, 58, "Z"), Z, .022, GOLD if i % 2 == 0 else HAUPT, "kopf", .005)
    F.platte([(-.032, .05), (.030, .05), (.026, -.13), (-.018, -.13)], (.112, -.075, 1.885), dreh(X, 22, "Z"), dreh(Z, 5), .018, GOLD, "kopf", .006); F.spiegle(s)
    F.huelle([(2.155, 0, .0, .112, .118, .13), (2.175, 0, .0, .110, .116, .128)], GOLD, "kopf", 2.4, 16)
    F.rohr((0, .02, 2.345), VOR, [(0, .10), (.012, .108), (.020, .10), (.022, .001)], ENERGIE, "kopf", 22); F.rohr((0, .024, 2.345), VOR, [(-.004, .105), (-.004, .124), (.018, .124), (.018, .105)], GOLD, "kopf", 22)


def helm_h(F):      # Bastler: zwei verschieden große Linsen, Kopfhörer, Antenne
    F.huelle([(1.93, 0, 0, .075, .08, .08), (1.97, 0, -.005, .108, .115, .11), (2.08, 0, 0, .120, .122, .13), (2.17, 0, .005, .112, .11, .12), (2.22, 0, .01, .07, .07, .08)], HAUPT, "kopf", 4.5, 14)
    F.platte([(-.098, .045), (.098, .045), (.09, -.04), (-.09, -.04)], (0, -.110, 2.075), X, Z, .022, SCHWARZ, "kopf", .008)
    for x, r, sl in ((-.048, .043, ENERGIE), (.050, .030, SCHEIN)):
        F.rohr((x, -.125, 2.077), VOR, [(0, r + .010), (.032, r + .008), (.036, r - .004), (.024, r - .006)], GOLD if sl == ENERGIE else STAHL, "kopf", 16); F.rohr((x, -.125, 2.077), VOR, [(.010, .001), (.012, r - .005), (.026, r * .6), (.030, .001)], sl, "kopf", 14)
    F.rohr((.050, -.118, 2.123), (.2, -1, .5), [(0, .012), (.05, .014), (.05, .009)], STAHL, "kopf", 8)
    F.platte([(-.05, .028), (.05, .028), (.042, -.035), (-.042, -.035)], (0, -.108, 1.995), X, dreh(Z, -6), .026, ZWEIT, "kopf", .008)
    for i in range(3): F.platte([(-.034, .004), (.034, .004), (.034, -.004), (-.034, -.004)], (0, -.134, 2.012 - .016 * i), X, dreh(Z, -6), .005, SCHWARZ, "kopf", .001)
    s = len(F.p); F.rohr((.110, .0, 2.06), X, [(0, .062), (.025, .066), (.04, .052), (.048, .052), (.048, .03)], ZWEIT, "kopf", 14); F.spiegle(s)
    F.schlauch([(math.sin(math.radians(w)) * .152, .0, 2.07 + math.cos(math.radians(w)) * .165) for w in range(-90, 91, 20)], [(.022, .011)] * 10, ton(ZWEIT), 8, GLANZ, {"kopf": 1}, quer=Y)
    F.rohr((.162, .02, 2.10), (.12, .10, 1), [(0, .010), (.02, .005), (.30, .003)], STAHL, "kopf", 5); F.kugel((.198, .052, 2.41), .014, ton(ENERGIE), 8, 5, LICHT, {"kopf": 1})
    F.platte([(-.028, .02), (.03, .024), (.026, -.022), (-.03, -.02)], (-.055, -.10, 2.165), X, dreh(Z, -28), .010, SCHMUCK, "kopf", .003)


def helm_i(F):      # Skarabäus: vier Augen, Kieferzangen, Horn, Fühler
    F.huelle([(1.93, 0, .0, .058, .06, .08), (1.98, 0, -.01, .084, .105, .10), (2.06, 0, 0, .110, .118, .13), (2.14, 0, .02, .105, .10, .14), (2.20, 0, .04, .06, .06, .10)], HAUPT, "kopf", 2.3, 16)
    s = len(F.p); F.kugel((.068, -.082, 2.090), (.046, .042, .036), ton(ENERGIE), 9, 6, LICHT, {"kopf": 1}); F.rohr((.058, -.068, 2.090), (.5, -.85, .0), [(0, .046), (.034, .047), (.038, .040)], ZWEIT, "kopf", 14); F.kugel((.038, -.112, 2.030), (.020, .018, .017), ton(ENERGIE), 8, 5, LICHT, {"kopf": 1})
    F.schlauch([(.055, -.085, 1.975), (.075, -.135, 1.955), (.055, -.180, 1.945), (.018, -.195, 1.955)], [.020, .018, .012, .004], ton(GOLD), 7, GLANZ, {"kopf": 1})
    F.schlauch([(.045, -.03, 2.18), (.09, -.07, 2.29), (.16, -.06, 2.38), (.24, -.0, 2.41)], [.008, .007, .005, .003], ton(STAHL), 5, GLANZ, {"kopf": 1}); F.kugel((.243, .0, 2.412), .013, ton(SCHEIN), 7, 5, LICHT, {"kopf": 1}); F.spiegle(s)
    F.schlauch([(0, -.10, 2.12), (0, -.165, 2.20), (0, -.185, 2.31), (0, -.15, 2.41)], [(.034, .030), (.026, .024), (.018, .018), (.004, .004)], ton(ZWEIT), 8, GLANZ, {"kopf": 1}); F.leiste([(0, -.02, 2.215), (0, .08, 2.225), (0, .165, 2.15)], .010, ENERGIE, "kopf")


def helm_j(F):      # Astronaut: gläserne Kugel, das Gesicht erscheint als Leuchtpunkte
    F.huelle([(1.91, 0, 0, .10, .10, .10), (1.935, 0, 0, .125, .125, .125), (1.965, 0, 0, .115, .115, .12)], ZWEIT, "kopf", 2, 20)
    F.kugel((0, .012, 2.075), (.142, .140, .150), ton(HAUPT), 22, 14, GLANZ, {"kopf": 1}); F.kugel((0, -.026, 2.072), (.126, .122, .112), ton(SCHWARZ), 22, 12, GLANZ, {"kopf": 1})
    def punkt(x, z, g=.0068):
        tief = math.sqrt(max(0, 1 - (x / .126) ** 2 - ((z - 2.072) / .112) ** 2)) * .122
        F.platte([(-g, g), (g, g), (g, -g), (-g, -g)], (x, -.026 - tief - .002, z), dreh(X, math.degrees(math.asin(x / .13)), "Z"), Z, .005, ENERGIE, "kopf", .001)
    for q in (-1, 1):
        for i, sp in enumerate(("0110", "1111", "1111", "0110")):
            for j, c in enumerate(sp):
                if c == "1": punkt(q * (.022 + .0165 * j), 2.113 - .0165 * i)
        F.rohr((q * .136, .01, 2.07), (q, 0, 0), [(0, .04), (.016, .04), (.022, .03)], SCHEIN, "kopf", 16); F.rohr((q * .150, .01, 2.07), (q, 0, 0), [(0, .026), (.016, .022)], ZWEIT, "kopf", 14)
    for i, h in enumerate((1, 0, 0, 0, 1)): punkt(-.033 + .0165 * i, 2.014 + .0165 * h)
    F.rohr((0, .035, 2.215), (0, .1, 1), [(0, .034), (.02, .030), (.026, .010), (.10, .006)], ZWEIT, "kopf", 12); F.kugel((0, .046, 2.325), .017, ton(ENERGIE), 9, 6, LICHT, {"kopf": 1})


# ---------------------------------------------------------------- Flügel
def richtung(g, w=0, krumm=.10):
    a = math.radians(FAECHER[g] + w); return Vector((math.cos(a), krumm, math.sin(a))).normalized(), Vector((-math.sin(a), 0, math.cos(a)))


def feder(F, g, weg, l, b, y, slot, w=0, spitz=.18, licht=None, krumm=.10, hell=1.0, dick=.012, form=None):
    """Metallfeder in der Ebene des Flügels. `weg`: Beginn ab der Wurzel, w: Abweichung vom Winkel der Gruppe."""
    u, q = richtung(g, w, krumm); k = g + ".L"
    um = form or [(0, -b * .30), (0, b * .30), (l * .22, b * .5), (l * (1 - spitz), b * .46), (l, -b * .10), (l * (1 - spitz * 1.1), -b * .46), (l * .22, -b * .5)]
    o = WURZEL_F + Y * y + u * weg
    F.platte(um, o, u, q, dick, slot, k, dick * .45, hell, hinten=dick)
    if licht is not None:
        for s in (-1, 1): F.leiste([o + u * (l * .10) + Y * s * (dick + .004), o + u * (l * (.94 - spitz)) + Y * s * (dick + .004)], .006, licht, k, .004)


def wurzel(F, slot=STAHL, r=.055):
    F.rohr(WURZEL_F + Vector((-.02, -.02, 0)), Y, [(-.03, r * .7), (0, r), (.05, r), (.07, r * .6)], slot, "fluegel.L", 14); F.rohr(WURZEL_F + Vector((-.02, .05, 0)), Y, [(0, r * .5), (.010, r * .5), (.016, .001)], ENERGIE, "fluegel.L", 10)


def fl_a(F):        # Schwanenfedern aus Perlmutt-Metall in drei Lagen
    wurzel(F, GOLD)
    for i, g in enumerate(FAECHER):
        for j in range(3):
            feder(F, g, .10, 1.42 - .10 * i - .045 * j, .125, .022 * i + .007 * j, HAUPT, 9 - 9 * j, .16, hell=1.0 - .05 * j); feder(F, g, .06, .80 - .05 * i, .115, -.022 + .010 * i + .003 * j, ZWEIT, 9 - 9 * j, .22, SCHEIN if j == 1 else None)
            feder(F, g, .03, .42, .10, -.040 + .008 * i, GOLD if j == 1 else HAUPT, 8 - 8 * j, .3)


def fl_b(F):        # Rabenschwingen: schmale Klingen mit glühendem Kiel
    wurzel(F, SCHWARZ)
    for i, g in enumerate(FAECHER):
        for j in range(3): feder(F, g, .12, 1.52 - .12 * i - .10 * j, .085, .020 * i + .007 * j, HAUPT if j != 1 else ZWEIT, 9 - 8 * j, .34, SCHEIN if j == 0 else None)
        for j in range(2): feder(F, g, .05, .62, .10, -.024 + .010 * i, HAUPT2, 6 - 11 * j, .45)


def fl_c(F):        # Titan: vier schwere Klappen mit eigenen Triebwerken
    wurzel(F, STAHL, .085)
    for i, g in enumerate(FAECHER):
        l, y = (1.12, 1.06, .92, .76)[i], .040 * i; feder(F, g, .16, l, .30, y, HAUPT, dick=.024, form=[(0, -.07), (0, .07), (.16, .14), (l * .86, .14), (l, .08), (l, -.09), (l * .86, -.14), (.16, -.14)])
        feder(F, g, .30, l * .55, .19, y - .028, ZWEIT, dick=.014, form=[(0, -.09), (0, .09), (l * .5, .10), (l * .55, .05), (l * .55, -.05), (l * .5, -.10)])
        for q in (-1, 1): feder(F, g, .36, .30, .02, y - .045, GOLD if q > 0 else SCHWARZ, form=[(0, q * .045 - .012), (.03, q * .045 + .012), (.30, q * .045 + .012), (.27, q * .045 - .012)])
        u, _ = richtung(g); o = WURZEL_F + Y * y + u * (.13 + l); F.rohr(o, u, [(0, .05), (.06, .062), (.10, .070), (.10, .052), (.03, .04)], STAHL, g + ".L", 12); F.rohr(o, u, [(.05, .001), (.055, .046), (.07, .001)], SCHEIN, g + ".L", 10)


def fl_d(F):        # Komet: gepfeilte Tragflächen wie bei einem Rennjet
    wurzel(F, ZWEIT)
    for g, l, b, y in (("fa", 1.30, .17, 0), ("fb", 1.62, .25, .03), ("fc", .86, .15, .06), ("fd", .66, .12, .09)):
        feder(F, g, .08, l, b, y, HAUPT, dick=.018, krumm=.22, form=[(0, -b * .45), (.10, b * .5), (l * .55, b * .28), (l, -b * .18), (l * .93, -b * .42), (l * .45, -b * .55)])
        feder(F, g, .20, l * .56, b * .3, y - .022, ZWEIT, krumm=.22, form=[(0, -b * .12), (.05, b * .22), (l * .45, b * .12), (l * .56, -b * .10)])
        u, q = richtung(g, 0, .22); o = WURZEL_F + Y * y; F.leiste([o + u * .16 - q * b * .50, o + u * (.08 + l * .45) - q * b * .57, o + u * (.08 + l * .95) - q * b * .43], .010, SCHEIN, g + ".L", .010)


def fl_e(F):        # Kristallschwingen: lange geschliffene Prismen
    wurzel(F, GOLD)
    for i, g in enumerate(FAECHER):
        for j in range(3):
            u, _ = richtung(g, 10 - 10 * j); l = 1.34 - .12 * i - .16 * (j != 1); o = WURZEL_F + Y * (.030 * i + .012 * j); m = j == 1
            F.rohr(o + u * .06, u, [(0, .020), (.12, .030), (.16, .024)], ZWEIT, g + ".L", 6); F.rohr(o + u * .20, u, [(0, .018), (.10, .050 if m else .036), (l * .62, .040 if m else .028), (l, .001)], SCHEIN if m else HAUPT, g + ".L", 6, zieh=.45)


def fl_f(F):        # Fächer: goldene Rippen, dazwischen Lackplatten
    wurzel(F, GOLD, .07)
    for i, g in enumerate(FAECHER):
        l, y = 1.16 - .06 * i, .016 * i
        for j in range(2): feder(F, g, .10, l, .20, y + .006 * j, HAUPT if (i + j) % 2 == 0 else ZWEIT, 7 - 14 * j, form=[(0, -.02), (0, .02), (l * .82, .115), (l * .95, .098), (l, .0), (l * .95, -.098), (l * .82, -.115)])
        for j in range(3): feder(F, g, .04, 1.36 - .06 * i, .030, y - .018, GOLD, 14 - 14 * j, .10, dick=.009)
        for w in (7, -7): feder(F, g, .92 - .05 * i, .09, .1, y - .022, SCHEIN, w, form=vieleck(10, .045))


def fl_g(F):        # Falkenschwingen in drei Farbbändern
    wurzel(F, GOLD, .065)
    for i, g in enumerate(FAECHER):
        for j in range(3):
            w = 8 - 8 * j; feder(F, g, .10, 1.44 - .11 * i - .03 * j, .105, .024 * i + .006 * j, GOLD if j != 1 else HAUPT, w, .13, hell=1 - .06 * j); feder(F, g, .08, .96 - .08 * i, .105, -.018 + .016 * i, SCHMUCK, w, .16)
            feder(F, g, .05, .56 - .04 * i, .10, -.034 + .012 * i, ZWEIT, w, .2, SCHEIN if j == 1 else None)


def fl_h(F):        # Bastler: Sonnensegel vom Satelliten
    wurzel(F, GOLD, .06)
    for i, g in enumerate(FAECHER):
        l, y = 1.24 - .12 * i, .036 * i; feder(F, g, .08, l + .06, .03, y, STAHL, 0, .05)
        for k in range(4 - (i > 1)):
            o = .20 + .27 * k; feder(F, g, o, .25, .24, y - .014, GOLD, form=[(0, -.115), (0, .115), (.25, .115), (.25, -.115)])
            for q in (-.055, .055):
                feder(F, g, o + .015, .22, .1, y - .030, SCHMUCK if (k + i) % 3 else SCHWARZ, form=[(0, q - .046), (0, q + .046), (.22, q + .046), (.22, q - .046)], dick=.008); feder(F, g, o + .118, .01, .1, y - .040, SCHEIN, form=[(0, q - .046), (0, q + .046), (.008, q + .046), (.008, q - .046)], dick=.004)
        u, _ = richtung(g); F.kugel(WURZEL_F + Y * y + u * (l + .17), .022, ton(ENERGIE if i % 2 else SCHEIN), 8, 6, LICHT, {g + ".L": 1})


def fl_i(F):        # Libellenflügel: glühendes Adernetz in dunklem Rahmen
    wurzel(F, ZWEIT)
    for g, l, b, y in (("fa", 1.10, .20, .05), ("fb", 1.55, .27, 0), ("fc", 1.36, .25, .03), ("fd", .92, .18, .07)):
        um = [(0, -.015), (0, .015), (l * .25, b * .34), (l * .6, b * .52), (l * .88, b * .42), (l, .0), (l * .9, -b * .36), (l * .6, -b * .46), (l * .25, -b * .28)]
        feder(F, g, .08, l, b, y, HAUPT2, dick=.006, form=um); u, q = richtung(g); o = WURZEL_F + Y * y + u * .08; k = g + ".L"
        p = lambda s, t, d=0: o + u * s + q * t + Y * d
        F.schlauch([p(*x) for x in um + um[:1]], .010, ton(GOLD), 5, GLANZ, {k: 1})
        for d in (-.010, .010):
            F.leiste([p(.04, 0, d), p(l * .5, .01, d), p(l * .97, 0, d)], .007, SCHEIN, k, .004)
            for j in range(6):
                s, h = l * (.18 + .13 * j), .24 + .19 * math.sin(j / 5 * 2.6)
                for v in (1, -.9): F.leiste([p(s, 0, d), p(s + l * .10, b * h * v, d)], .004, SCHEIN, k, .003)


def fl_j(F):        # Lichtfedern: schweben frei vor kleinen Metallspitzen
    wurzel(F, HAUPT, .07)
    for i, g in enumerate(FAECHER):
        for j in range(2):
            w = 6 - 13 * j; feder(F, g, .14 + .05 * j, .24, .070, .024 * i, HAUPT, w, .3, dick=.016)
            feder(F, g, .42 + .05 * j, .84 - .07 * i - .10 * j, .085, .024 * i, SCHEIN, w, .4, dick=.008); feder(F, g, 1.29 - .07 * i - .05 * j, .10, .05, .024 * i, ZWEIT, w, .5, dick=.010)


# ---------------------------------------------------------------- Kanonen am rechten Unterarm
K = UNTERARM; KU = K.cross(X).normalized(); KQ = K.cross(KU).normalized()      # Rohrrichtung, davor, seitlich
def kp(t, vor=0.0, seite=0.0): return MUENDUNG + K * (t - .86) + KU * vor + KQ * seite
def strahl(a): return KU * math.cos(a) + KQ * math.sin(a)
def kr(F, t, prof, slot, vor=0, seite=0, n=14, **x): F.rohr(kp(t, vor, seite), K, prof, slot, "unterarm.R", n, **x)
def krumm(F, bahn, radien, slot): F.schlauch(bahn, radien, ton(slot), 6, stoff(slot), {"unterarm.R": 1})


def halter(F, slot=RAHMEN):
    for z, r in ((1.16, 0), (1.31, -.002)): F.huelle([(z - .035, -.452, -.012, .098 + r, .094, .096), (z, -.450, -.010, .112 + r, .106, .108), (z + .035, -.446, -.008, .098 + r, .094, .096)], slot, "unterarm.R", 4)


def schuss(F, r=.10, form="kugel"):
    """Mündungslicht und das fliegende Geschoss mit Schweif."""
    o = MUENDUNG; F.kugel(o, r * .9, ton(KERN), 12, 8, LICHT, {"muendung": 1})
    for i in range(6): d = strahl(i * math.pi / 3) * .9 + K * .5; F.rohr(o + d * .05, d, [(0, .035), (.10, .022), (.34, .001)], ENERGIE, "muendung", 5)
    if form == "kugel": F.kugel(o, r * 1.15, ton(KERN), 14, 9, LICHT, {"kugel": 1}); F.rohr(o + K * .06, -K, [(0, .02), (.06, r * 1.25), (.16, r * 1.45), (.5, r * .9), (1.3, .001)], ENERGIE, "kugel", 12)
    elif form == "lanze": F.rohr(o + K * .5, -K, [(0, .001), (.18, r * .55), (1.7, r * .30), (2.1, .001)], KERN, "kugel", 8); F.rohr(o + K * .4, -K, [(0, .02), (.15, r * 1.0), (1.4, r * .55), (2.4, .001)], ENERGIE, "kugel", 10)
    elif form == "salve":
        for i in range(4): F.rohr(o + K * (.3 - .42 * i) + KU * (.05 if i % 2 else -.05), -K, [(0, .001), (.08, r * .55), (.30, r * .35), (.55, .001)], ENERGIE if i % 2 else KERN, "kugel", 8)
    elif form == "ring":
        for i in range(3): q = r * (1.9 - .35 * i); F.rohr(o - K * .26 * i, K, [(0, q), (.05, q + .015), (.08, q), (.04, q - .03), (0, q)], ENERGIE, "kugel", 18)
        F.kugel(o, r * .8, ton(KERN), 12, 8, LICHT, {"kugel": 1})
    elif form == "splitter":
        for i in range(7): F.rohr(o + strahl(i * 2.4) * (.12 if i else 0) - K * .07 * i, K, [(-.24, .001), (-.05, r * .42), (.06, r * .36), (.26, .001)], SCHEIN if i % 2 else KERN, "kugel", 6)


def seite(F, um, t, v, s, slot, dick, fase):
    """Platte seitlich am Lauf, Umriss in (Rohrrichtung, davor)."""
    F.platte(um, kp(t, v, s), K, KU, dick, slot, "unterarm.R", fase, hinten=dick)


def ka_a(F):        # Zwillingsschiene: zwei Schwingen, dazwischen lädt das Licht
    halter(F); kr(F, .12, [(0, .05), (.03, .085), (.30, .085), (.34, .06)], HAUPT); kr(F, .20, [(0, .088), (.02, .094), (.06, .094), (.08, .088)], GOLD)
    for q in (-1, 1): seite(F, [(0, q * -.02), (.08, q * .055), (.38, q * .040), (.50, .0), (.38, q * -.018)], .36, q * .056, 0, HAUPT, .034, .010); seite(F, [(0, -.008), (.30, -.008), (.34, .0), (.30, .008), (0, .008)], .44, q * .032, 0, SCHEIN, .012, .003)
    kr(F, .46, [(0, .024), (.16, .020), (.20, .001)], ENERGIE); schuss(F, .10, "lanze")


def ka_b(F):        # Klauenkanone: drei Krallen um einen dunklen Schlund
    halter(F, SCHWARZ); kr(F, .12, [(0, .05), (.05, .080), (.40, .070), (.46, .078), (.46, .055), (.38, .04)], HAUPT, n=8)
    for i in range(3): d = strahl(i * math.pi * 2 / 3); krumm(F, [kp(.40) + d * .07, kp(.56) + d * .125, kp(.72) + d * .115, kp(.86) + d * .045], [.026, .024, .018, .003], ZWEIT)
    kr(F, .44, [(0, .045), (.08, .040), (.14, .001)], ENERGIE); F.leiste([kp(.16, .082), kp(.50, .076)], .006, SCHEIN, "unterarm.R"); schuss(F, .11, "splitter")


def ka_c(F):        # Drehkanone mit sechs Läufen und Trommel
    halter(F, STAHL); kr(F, .06, [(0, .07), (.03, .115), (.26, .115), (.29, .09)], HAUPT, n=16); kr(F, .10, [(0, .114), (0, .124), (.04, .124), (.04, .114)], GOLD, n=16)
    for i in range(6): a = i * math.pi / 3; kr(F, .33, [(0, .024), (.50, .024), (.52, .028), (.55, .028), (.55, .018), (.50, .016)], STAHL, math.cos(a) * .062, math.sin(a) * .062, 8)
    for t in (.42, .66): kr(F, t, [(0, .070), (0, .096), (.035, .096), (.035, .070)], ZWEIT, n=16)
    kr(F, .33, [(0, .03), (.48, .026), (.52, .001)], ENERGIE, n=8); F.rohr(kp(.18, .06, -.02), KQ, [(-.10, .05), (-.09, .085), (.12, .085), (.13, .05)], ZWEIT2, "unterarm.R", 14); schuss(F, .10, "salve")


def ka_d(F):        # Schlankes Triebwerk mit Finnen
    halter(F, ZWEIT); kr(F, .06, [(0, .03), (.08, .075), (.28, .092), (.52, .074), (.74, .060), (.80, .064), (.80, .048), (.70, .04)], HAUPT, n=18); kr(F, .52, [(0, .074), (.0, .082), (.03, .080), (.03, .070)], ZWEIT, n=18)
    for i in range(3): d = strahl(math.radians(60 + 120 * i)); F.platte([(0, 0), (.26, 0), (.10, .10), (-.03, .11)], kp(.16) + d * .078, K, d, .008, ZWEIT, "unterarm.R", .003, hinten=.008)
    F.leiste([kp(.22, .094), kp(.40, .090), kp(.62, .074)], .008, SCHEIN, "unterarm.R"); kr(F, .74, [(0, .042), (.08, .036), (.11, .001)], ENERGIE); schuss(F, .11)


def ka_e(F):        # Prisma zwischen vier Haltern
    halter(F, GOLD); kr(F, .10, [(0, .05), (.04, .085), (.28, .075), (.34, .05)], HAUPT, n=8); kr(F, .42, [(0, .015), (.10, .060), (.24, .052), (.42, .001)], SCHEIN, n=6)
    for i in range(4): d = strahl(math.radians(45 + 90 * i)); krumm(F, [kp(.34) + d * .055, kp(.46) + d * .105, kp(.64) + d * .098, kp(.74) + d * .06], [.018, .016, .014, .005], ZWEIT)
    schuss(F, .11, "splitter")


def ka_f(F):        # Drachenmaul
    halter(F, GOLD); kr(F, .08, [(0, .05), (.04, .082), (.34, .076), (.40, .088)], HAUPT, n=12)
    for i in range(3): kr(F, .13 + .09 * i, [(0, .078), (0, .092), (.03, .090), (.03, .076)], GOLD, n=12)
    for q in (1, -1):
        seite(F, [(0, q * -.045), (0, q * .035), (.10, q * .070), (.24, q * .050), (.36, q * .030), (.38, 0), (.20, q * -.018)], .46, q * .050, 0, HAUPT if q > 0 else ZWEIT, .055, .018)
        for s in (-.035, .035): seite(F, [(0, 0), (.03, -.05 * q), (.05, 0)], .74, q * .040, s, STAHL, .008, .002)
        krumm(F, [kp(.52, .10, q * .045), kp(.40, .16, q * .07), kp(.24, .19, q * .075)], [.016, .011, .002], GOLD); F.kugel(kp(.60, .092, q * .055), .017, ton(SCHEIN), 8, 6, LICHT, {"unterarm.R": 1})
    kr(F, .50, [(0, .042), (.12, .036), (.18, .001)], ENERGIE); schuss(F, .12)


def ka_g(F):        # Sonnenscheibe vor einem Säulenlauf
    halter(F, GOLD); kr(F, .08, [(0, .055), (.03, .078), (.10, .070), (.42, .062), (.52, .080), (.56, .092), (.58, .080)], HAUPT, n=16)
    for i in range(8): d = strahl(i * math.pi / 4); F.leiste([kp(.20) + d * .070, kp(.48) + d * .064], .006, GOLD, "unterarm.R")
    kr(F, .62, [(0, .10), (0, .122), (.03, .128), (.06, .122), (.06, .10), (.03, .095), (0, .10)], GOLD, n=22); kr(F, .60, [(.03, .001), (.032, .094), (.050, .08), (.07, .001)], ENERGIE, n=20)
    for i in range(10): d = strahl(i * math.pi / 5); F.platte([(-.014, 0), (.014, 0), (0, .058)], kp(.65) + d * .125, K, d, .006, GOLD, "unterarm.R", .002, hinten=.006)
    schuss(F, .10, "ring")


def ka_h(F):        # Selbst gebaut: Spulen, Glaskolben, Kabel
    halter(F, SCHMUCK); kr(F, .06, [(0, .05), (.02, .075), (.20, .075), (.22, .055)], ZWEIT, n=10); kr(F, .26, [(0, .034), (.42, .034), (.44, .055), (.52, .070), (.54, .070), (.46, .040)], STAHL)
    for i in range(6): kr(F, .31 + .055 * i, [(0, .030), (.008, .062), (.026, .062), (.034, .030)], GOLD if i % 2 else SCHMUCK)
    kr(F, .10, [(0, .02), (.03, .040), (.17, .040), (.20, .02)], SCHEIN, .095, .02, 12)
    for t in (.08, .28): kr(F, t, [(0, .03), (.01, .045), (.03, .045), (.04, .03)], STAHL, .095, .02, 12)
    krumm(F, [kp(.31, .10, .02), kp(.40, .15, .03), kp(.54, .12, .03), kp(.64, .05, .02)], .011, HAUPT); krumm(F, [kp(.08, .04, -.07), kp(.24, .05, -.115), kp(.44, .02, -.09), kp(.66, .02, -.045)], .009, SCHMUCK)
    kr(F, .70, [(0, .035), (.08, .045), (.11, .001)], ENERGIE); F.rohr(kp(.46, .062), KU, [(0, .010), (.05, .010), (.05, .024), (.06, .024)], STAHL, "unterarm.R", 8); schuss(F, .13)


def ka_i(F):        # Stachel: Hinterleib eines Skorpions
    halter(F, GOLD)
    for i in range(6): kr(F, .06 + .095 * i, [(0, .045), (.02, .088 - .007 * i), (.08, .080 - .007 * i), (.10, .05)], HAUPT if i % 2 == 0 else ZWEIT, .012 * math.sin(i), 0, 12)
    kr(F, .62, [(0, .040), (.06, .058), (.14, .036), (.27, .014), (.27, .006)], GOLD, n=12)
    for q in (-1, 1): krumm(F, [kp(.56, .0, q * .05), kp(.68, .0, q * .115), kp(.82, .0, q * .075)], [.014, .012, .003], ZWEIT); F.leiste([kp(.12, .05, q * .076), kp(.54, .04, q * .055)], .007, SCHEIN, "unterarm.R")
    schuss(F, .10, "salve")


def ka_j(F):        # Drei Ringe schweben frei um einen Lichtkern
    halter(F, HAUPT); kr(F, .08, [(0, .05), (.03, .088), (.24, .088), (.30, .070), (.30, .05)], HAUPT, n=20); kr(F, .28, [(0, .05), (.02, .048), (.50, .012), (.56, .001)], ENERGIE, n=12)
    for i in range(3): r = .100 - .014 * i; kr(F, .44 + .13 * i, [(0, r), (.012, r + .014), (.045, r + .014), (.057, r), (.045, r - .010), (.012, r - .010), (0, r)], HAUPT if i != 1 else ZWEIT, n=20); kr(F, .462 + .13 * i, [(0, r + .010), (0, r + .018), (.013, r + .018), (.013, r + .010)], SCHEIN, n=20)
    schuss(F, .10, "ring")


# ---------------------------------------------------------------- Lichtschwerter in der linken Hand
def gr(F, t, prof, slot, n=12, **x): F.rohr(GRIFF + VOR * t, VOR, prof, slot, "griff", n, **x)
def zier(F, um, t, slot, dick=.012, h=1, b="griff"): F.platte(um, GRIFF + VOR * t, VOR, Z * h, dick, slot, b, .005, hinten=dick)


def knauf(F, slot, z):
    gr(F, -.20, [(0, .012), (.01, .026), (.04, .026), (.05, .019)], z); gr(F, -.15, [(0, .0185), (.28, .0185)], slot)
    for i in range(6): gr(F, -.13 + .042 * i, [(0, .017), (.004, .0225), (.018, .0225), (.022, .017)], SCHWARZ, 10)


def klinge(F, um, kern=None, dick=.013, d2=.020):
    """Leuchtklinge: farbiger Mantel, weißer Kern. Umriss in (Länge, Höhe) ab dem Parier."""
    zier(F, um, .17, ENERGIE, dick, b="klinge"); m = sum(p[1] for p in um) / len(um)
    zier(F, kern or [(x * .965 + .01, m + (y - m) * .42) for x, y in um], .17, KERN, d2, b="klinge")


def sw_a(F):        # Engelsklinge: breite gerade Schneide, Schwingen als Parier
    knauf(F, STAHL, GOLD)
    for q in (-1, 1):
        for i in range(3): zier(F, [(0, .015), (.035, .015), (.05 + .03 * i, .165 - .035 * i), (.015 + .03 * i, .125 - .03 * i)], .12 + .012 * i, GOLD if i % 2 == 0 else HAUPT, h=q)
    klinge(F, [(0, -.045), (0, .045), (1.05, .055), (1.25, 0), (1.05, -.055)])


def sw_b(F):        # Sichelschwinge: geschwungen mit gezacktem Rücken
    knauf(F, SCHWARZ, ZWEIT); zier(F, [(0, -.09), (.03, -.05), (.05, .05), (.02, .10), (-.02, .04)], .13, HAUPT, .014)
    klinge(F, [(0, -.035), (.35, -.055), (.75, -.045), (1.05, .02), (1.28, .16), (1.02, .115), (.80, .07), (.78, .10), (.55, .045), (.53, .075), (.30, .030), (0, .040)], [(.02, -.012), (.36, -.028), (.75, -.014), (1.04, .055), (1.18, .118), (1.0, .075), (.70, .022), (.35, .0), (.02, .015)])


def sw_c(F):        # Hackbeil: Stahlrücken mit glühender Schneide
    knauf(F, STAHL, GOLD); gr(F, .11, [(0, .03), (.01, .055), (.05, .055), (.06, .03)], ZWEIT, 8); zier(F, [(0, .0), (0, .12), (.98, .15), (1.10, .10), (1.10, .0)], .17, STAHL, .020, b="klinge")
    for i in range(3): zier(F, [(0, .03), (.02, .10), (.20, .108), (.20, .035)], .27 + .28 * i, ZWEIT, .026, b="klinge")
    klinge(F, [(0, -.075), (0, .012), (1.11, .012), (1.11, -.03), (1.00, -.10)], [(.02, -.045), (.02, -.005), (1.08, -.005), (1.0, -.06)])


def sw_k(F):        # Eure Mischung: Hackbeil, doppelt so lang, am breitesten bei zwei Dritteln, zur Spitze wieder etwas schmaler
    knauf(F, STAHL, GOLD); gr(F, .105, [(0, .034), (.012, .066), (.060, .066), (.072, .034)], ZWEIT, 8)
    for q in (-1, 1): zier(F, [(0, .02), (.05, .02), (.075, .15), (.035, .13)], .10, STAHL, .022, h=q)
    zier(F, [(0, .012), (0, .115), (.70, .148), (1.46, .190), (1.50, .186), (2.13, .118), (2.20, .055), (2.20, .012)], .17, STAHL, .022, b="klinge")
    # Rückenverstärkung mit Aussparungen und eine dünne Lichtader
    for i in range(6):
        a = .12 + .315 * i; h = (.112 + .052 * min(1, a / 1.46)) * (1 if a < 1.45 else .80); zier(F, [(0, .038), (.025, h), (.235, h + .004), (.260, .038)], .17 + a, ZWEIT, .029, b="klinge")
    zier(F, [(.10, .022), (.10, .030), (2.06, .030), (2.06, .022)], .17, ENERGIE, .031, b="klinge")
    klinge(F, [(0, -.072), (0, .012), (2.20, .012), (2.20, -.020), (2.08, -.078), (1.48, -.132), (.70, -.100)], [(.02, -.042), (.02, -.004), (2.16, -.004), (2.05, -.046), (1.47, -.088), (.70, -.062)])


def sw_d(F):        # Florett: nadelschlank, dazu ein Lichtring
    knauf(F, ZWEIT, HAUPT); gr(F, .115, [(0, .075), (.008, .088), (.024, .088), (.032, .075), (.016, .066), (0, .075)], ZWEIT, 20); gr(F, .12, [(0, .068), (.012, .064), (.013, .02)], SCHEIN, 18)
    klinge(F, [(0, -.028), (0, .028), (.9, .022), (1.34, 0), (.9, -.022)], dick=.016)


def sw_e(F):        # Kristallschwert: versetzte Splitter
    knauf(F, GOLD, SCHEIN); F.rohr(GRIFF + VOR * .14 - Z * .10, Z, [(0, .004), (.05, .024), (.15, .024), (.20, .004)], ZWEIT, "griff", 6)
    for t, l, z, r, sl in ((.17, .60, 0, .055, ENERGIE), (.50, .56, .022, .048, SCHEIN), (.82, .58, -.004, .040, ENERGIE), (.30, .34, -.055, .026, SCHEIN), (.62, .30, .070, .024, ENERGIE)): F.rohr(GRIFF + VOR * t + Z * z, VOR + Z * z * .8, [(0, .012), (l * .22, r), (l * .7, r * .8), (l, .001)], sl, "klinge", 6, zieh=.45)
    F.rohr(GRIFF + VOR * .17, VOR, [(0, .022), (1.05, .016), (1.2, .001)], KERN, "klinge", 6)


def sw_f(F):        # Katana: leicht gebogen, runde Glocke
    knauf(F, ZWEIT, GOLD); gr(F, .125, [(0, .03), (.002, .066), (.014, .066), (.016, .03)], GOLD, 18); o = [(t, .126 * (t / 1.35) ** 2) for t in (0, .3, .6, .9, 1.15)]
    klinge(F, [(t, z - .032) for t, z in o] + [(1.36, .150)] + [(t, z + .030) for t, z in reversed(o)], [(t + .01, z - .012) for t, z in o] + [(1.28, .125)] + [(t + .01, z + .012) for t, z in reversed(o)])


def sw_g(F):        # Sichelschwert mit goldenem Rücken
    knauf(F, SCHMUCK, GOLD); F.rohr(GRIFF + VOR * .13, VOR, [(0, .024), (.36, .022)], GOLD, "klinge", 8)
    F.schlauch([GRIFF + VOR * (.13 + t) + Z * z for t, z in ((.34, .0), (.46, .10), (.66, .165), (.88, .14), (1.06, .03), (1.14, -.12))], [.020, .020, .018, .016, .012, .004], ton(GOLD), 7, GLANZ, {"klinge": 1})
    klinge(F, [(.30, -.03), (.42, .07), (.62, .14), (.84, .115), (1.01, .015), (1.10, -.125), (.98, -.10), (.88, -.02), (.76, .03), (.62, .035), (.50, -.01), (.40, -.07)], [(.36, -.02), (.46, .05), (.63, .105), (.82, .085), (.97, .0), (1.05, -.09), (.90, .012), (.76, .058), (.62, .065), (.48, .02)])


def sw_h(F):        # Leuchtröhre: Neonstab mit Schellen, Kabel und Schalter
    knauf(F, SCHMUCK, HAUPT); gr(F, .10, [(0, .03), (.01, .048), (.07, .048), (.08, .036)], GOLD, 10); F.rohr(GRIFF + Z * .018, Z, [(0, .014), (.018, .014)], ENERGIE, "griff", 8)
    F.rohr(GRIFF + VOR * .17, VOR, [(0, .034), (.02, .040), (1.12, .040), (1.17, .026), (1.18, .001)], ENERGIE, "klinge", 14); F.rohr(GRIFF + VOR * .17, VOR, [(1.10, .001), (1.10, .046), (1.17, .046), (1.19, .03), (1.21, .001)], STAHL, "klinge", 12)
    for i in range(3): F.rohr(GRIFF + VOR * (.40 + .30 * i), VOR, [(0, .036), (0, .047), (.035, .047), (.035, .036)], HAUPT if i % 2 == 0 else SCHMUCK, "klinge", 12)
    F.schlauch([GRIFF + VOR * -.17, GRIFF + VOR * -.24 - Z * .07, GRIFF + VOR * -.12 - Z * .15, GRIFF + VOR * .08 - Z * .06], .008, ton(SCHWARZ), 6, GLANZ, {"griff": 1})


def sw_i(F):        # Fangzahn: doppelte Klinge wie Kieferzangen
    knauf(F, GOLD, ZWEIT); F.kugel(GRIFF + VOR * .14, (.05, .05, .062), ton(HAUPT), 12, 8, GLANZ, {"griff": 1})
    um, kern = [(0, .02), (.12, .10), (.5, .125), (.9, .085), (1.22, .012), (.88, .045), (.5, .066), (.18, .05)], [(.05, .035), (.14, .082), (.5, .104), (.88, .068), (1.10, .030), (.5, .084), (.18, .064)]
    for q in (-1, 1): klinge(F, [(x, q * y) for x, y in um], [(x, q * y) for x, y in kern])


def sw_j(F):        # Ringklinge: schwebt vor dem Griff, umgeben von Ringen
    knauf(F, HAUPT, ZWEIT); gr(F, .10, [(0, .02), (.012, .050), (.045, .050), (.055, .03)], HAUPT, 18); gr(F, .118, [(0, .045), (0, .054), (.012, .054), (.012, .045)], SCHEIN, 18)
    klinge(F, [(.06, 0), (.16, .046), (1.10, .046), (1.24, 0), (1.10, -.046), (.16, -.046)])
    for t in (.36, .62, .88): F.rohr(GRIFF + VOR * (.17 + t), VOR, [(0, .062), (.004, .074), (.018, .074), (.022, .062), (.011, .058), (0, .062)], HAUPT, "klinge", 18)


# K ist die gewählte Mischung: Helm B, Anzug A, Flügel D, Kanone D, eigenes Schwert
MISCHUNG = {"Helm": "b", "Anzug": "A", "Fluegel": "d", "Kanone": "d", "Schwert": "k"}
MECHANIK = dict(zip("ABCDEFGHIJK", "13232132123"))
def rucksack(F, m):
    """Gehäuse am Rücken, in dem die Flügel stecken."""
    o = WURZEL_F + Vector((-.01, .085, -.02))
    if m == "1": F.platte([(-.05, .13), (.05, .10), (.07, -.10), (.02, -.24), (-.05, -.20)], o, -X, Z, .035, HAUPT2, "brust", .012, hinten=.05)
    elif m == "2": F.huelle([(1.44, .14, .24, .055, .06, .05), (1.50, .14, .25, .085, .07, .075), (1.76, .14, .25, .090, .07, .080), (1.83, .13, .24, .060, .05, .05)], HAUPT2, "brust", 5)
    else: F.rohr((.15, .27, 1.42), (.10, .04, 1), [(0, .03), (.02, .050), (.42, .050), (.44, .030)], HAUPT2, "brust", 10)


BUCHSTABEN = "ABCDEFGHIJK"
_g = globals()
TEILE = {t: {b: _g[v + (MISCHUNG[t] if b == "K" else b.lower())] for b in BUCHSTABEN} for t, v in (("Helm", "helm_"), ("Fluegel", "fl_"), ("Kanone", "ka_"), ("Schwert", "sw_"))}


def baue(teil, b):
    F = Bau()
    if teil == "Anzug":
        if b == "K": b = MISCHUNG[teil]
        anzug(F, **ANZUEGE[b]); zusatz(F, b)
    else:
        TEILE[teil][b](F)
        if teil == "Fluegel":
            # Kleiner als gezeichnet, und jeder Flügel hängt an seiner Klappmechanik: 1 Fächer, 2 Teleskop, 3 Schere
            m = MECHANIK[b]
            for i, w in enumerate(F.w):
                k = next(iter(w))
                if k[:2] in FAECHER: F.p[i] = WURZEL_F + (Vector(F.p[i]) - WURZEL_F) * .64; F.w[i] = {k[:2] + m + k[2:]: 1}
            rucksack(F, m); F.spiegle(0)
    return F
