"""Bewegungen für Onno. Baut auf tilda_bewegung.py auf: gleiche Knochennamen, aber breiter Stand, schwere Schläge
und die Laterne an der Kette fast immer in der rechten Hand. Hier ist die Kette gestreckt, im Spiel schwingt sie. Zeiten wie ONNO_ANGRIFFE in src/regeln/angriffe.ts."""
import math
import tilda_bewegung as B
from tilda_bewegung import RUHE, SIN, COS, WUT, folge, weich

AUSGEHOLT = 10
FACKEL = {"armR": (14, 24, 0), "ellR": 66, "handR": (44, 0, 0), "hammer": 1}      # Griff schräg nach vorn, die Laterne hängt daran


def spiegel(h):
    """Links und rechts vertauschen."""
    n = {}
    for k, v in h.items():
        z = k[:-1] + ("R" if k[-1] == "L" else "L") if k[-1] in "LR" else k
        if k == "lage": v = (-v[0], *v[1:])
        elif k in ("dreh", "bauch", "brust", "hals", "kopf"): v = (v[0], -v[1], -v[2])
        n[z] = v
    return n


def breit(h, traegt=None): return B.auch(h, lambda k: breit_(k, traegt))


def breit_(h, traegt=None):
    """Tildas Haltung für Onno: Füße weiter, Knie weniger tief, Arme vom Mantel weg."""
    h = {**RUHE, **h}
    for s in "LR":
        f = h["fuss" + s]; h["fuss" + s] = (f[0] + .035, f[1] * .92, *f[2:])
        a = h["arm" + s]; h["arm" + s] = (a[0], a[1] + (8 if abs(a[0]) < 80 else 3), a[2])
    l = h["lage"]; h["lage"] = (l[0], l[1], l[2] * .86)
    if traegt is not None and h["hammer"] == 0: h.update(traegt)
    return h


def zeit(f, alt, neu, traegt=None):
    """Tildas Bewegung auf Onnos Zeiten dehnen: Stützstellen (Einzelbild alt → neu), die letzte ist die Dauer."""
    def g(t):
        z = t * neu[-1]
        for a0, a1, b0, b1 in zip(alt, alt[1:], neu, neu[1:]):
            if z <= b1: return breit(f((a0 + (a1 - a0) * (z - b0) / (b1 - b0)) / alt[-1]), traegt)
        return breit(f(1), traegt)
    return g


def G(**x): return {**B.GARDE, "lage": (0, 0, -.09), "dreh": (9, 0, -22), "fussL": (.12, .22, 0, 0), "fussR": (.12, -.22, 0, 12), "armL": (40, 24, 0), "ellL": 92, "kopf": (-7, 0, 10), **FACKEL, **x}
def FLUG(**x): return {**B.FLUG(), "armL": (50, 34, 0), **FACKEL, **x}


def stehen(t):
    """Breitbeinig und wach: Gewicht rechts unter der Laterne, Brust heraus, linke Faust locker bereit."""
    a = lambda spaet=0: SIN(t, .06 * SIN(t, -spaet) - spaet); w = lambda spaet=0: SIN(t, .3 - spaet); blinz = max(0, 1 - abs(t - .55) * 26)
    return {**G(), "lage": (-.045 + .012 * w(), .015, -.048 + .009 * a()), "dreh": (3, 5 + .9 * w(), -18), "bauch": (0 + .8 * a(.02), -4 - .5 * w(.04), 4), "brust": (-1 - 2.8 * a(.03), -5 - .5 * w(.08), 9), "hals": (-2, 1, 2), "kopf": (-3 + 1.5 * a(.12), 3 - .6 * w(.12), 6 + 3 * w(.2)),
            "fussL": (.115, .20, 0, 0), "fussR": (.085, -.15, 0, 0), "armL": (4 + 2.4 * a(.09), 17 + 1.4 * a(.07), -4), "ellL": 42 + 3.5 * a(.15), "armR": (15 + 1.6 * a(.09), 18 + 1.2 * a(.07), 0), "ellR": 64 - 2.6 * a(.14), "lid": 62 * min(blinz, 1), "braue": 10}


def rennen(t):
    """Stürmt entschlossen los: Brust und Kinn vorn, kurze kräftige Schritte, linke Faust pumpt, die Rechte hält die Laterne ruhig."""
    c = lambda spaet=0: COS(t, -.02 - spaet); x = .022 * SIN(t, .02); hoch = B.takt(t, (0, -.045), (.20, -.125), (.40, -.085), (.74, -.005)); stoss = lambda sp: B.takt(t - sp, (0, 0), (.18, 1), (.40, -.2), (.64, 0))
    f = B.beine([(.42, (-.50, .32, 78)), (.56, (-.24, .48, 76)), (.72, (.24, .44, 22)), (.88, (.44, .20, -16))], .28, .36, 3.1, .020, x, heben=.10, zehen=48)
    return {**RUHE, **FACKEL, "geradeaus": 1.0, "lage": (x, -.04, hoch), "dreh": (15 + 2 * stoss(0), -4 * SIN(t, .05), -12 * c()), "bauch": (4, 2 * SIN(t, .03), 8 * c(.02)), "brust": (3 + 4 * stoss(.03), 4 * SIN(t, .01), 18 * c(.04)),
            "hals": (-5, 0, -6 * c(.05)), "kopf": (-12 + 3 * stoss(.06), 0, -8 * c(.06)), "fussL": f(t, 1), "fussR": f(t + .5, -1), "armL": (0 - 50 * c(.04), 18 + 4 * c(.04), -8), "ellL": 92 - 18 * c(.10),
            "armR": (14 + 13 * c(.06), 22, 0), "ellR": 62 + 6 * stoss(.06), "braue": 16, "lid": 4}


def gehen(t):
    """Seemannsgang: breit, kräftig und zielstrebig, wiegt mit den Schultern, der Boden könnte ja schwanken."""
    c = lambda spaet=0: COS(t, -.01 - spaet); x = .044 * SIN(t); hoch = B.takt(t, (0, -.050), (.17, -.092), (.34, -.070), (.66, -.022)); stoss = lambda sp: B.takt(t - sp, (0, 0), (.17, 1), (.38, -.2), (.62, 0))
    f = B.beine([(.60, (-.27, .15, 42)), (.74, (.06, .16, 16)), (.88, (.35, .10, -12))], .51, .36, 1.4, .030, x, zehen=36)
    return {**RUHE, **FACKEL, "geradeaus": 1.0, "lage": (x, 0, hoch), "dreh": (4, -3 * SIN(t, -.01), -9 * c()), "bauch": (0, 3 * SIN(t, -.04), 6 * c(.02)), "brust": (0 + 2.5 * stoss(.03), 6 * SIN(t, -.06), 14 * c(.04)),
            "hals": (-2, -2 * SIN(t, -.07), -4 * c(.05)), "kopf": (-5 + 2 * stoss(.06), -4 * SIN(t, -.09), -7 * c(.06)), "fussL": f(t, 1), "fussR": f(t + .5, -1), "armL": (4 - 30 * c(.05), 14, -6), "ellL": 40 - 15 * c(.11),
            "armR": (14 + 7 * c(.06), 20, 0), "ellR": 62 + 4 * stoss(.07), "braue": 8}


def traegt(f, **x): return lambda t: B.auch(breit(f(t), FACKEL), lambda h: {**h, **x})


leicht0 = folge(25, (0, G(), ""),
    (4, G(lage=(0, .06, -.12), dreh=(4, 0, 34), brust=(0, 0, 14), kopf=(-6, 0, -44), armL=(-46, 30, 0), ellL=118, braue=20), "aus"),
    (7, G(lage=(0, -.14, -.14), dreh=(16, 0, -34), brust=(8, 0, -24), kopf=(-12, 0, 50), armL=(90, 4, 0), ellL=4, fussL=(.12, .36, 0, 0), fussR=(.12, -.30, 0, 34), **WUT), "zu"),
    (11, G(lage=(0, -.14, -.14), dreh=(16, 0, -37), brust=(8, 0, -26), kopf=(-12, 0, 52), armL=(92, 2, 0), ellL=6, fussL=(.12, .36, 0, 0), fussR=(.12, -.30, 0, 34), **WUT), ""), (25, G(), ""))
# Nachschlag: die Laterne von unten nach vorn oben
nach = folge(26, (0, G(armL=(60, 10, 0)), ""),
    (3, G(lage=(0, .04, -.20), dreh=(20, 0, -40), kopf=(-14, 0, 44), armR=(-24, 30, 0), ellR=44, handR=(14, 0, 0)), "aus"),
    (6, G(lage=(0, -.14, -.12), dreh=(8, 0, 26), brust=(-4, 0, 20), kopf=(-12, 0, -36), armR=(88, 4, 0), ellR=8, handR=(56, 0, 0), armL=(-30, 34, 0), ellL=60, gross=1.12, fussL=(.12, .36, 0, 0), fussR=(.12, -.30, 0, 36), **WUT), "zu"),
    (10, G(lage=(0, -.14, -.08), dreh=(2, 0, 36), brust=(-10, 0, 22), kopf=(-12, 0, -46), armR=(124, 4, 0), ellR=14, handR=(50, 0, 0), armL=(-34, 34, 0), ellL=60, gross=1.12, fussL=(.12, .36, 0, 0), fussR=(.12, -.30, 0, 36), **WUT), "aus"), (26, G(), ""))
# Tief: Laterne am Boden entlang
UNTEN = dict(lage=(0, .02, -.36), bauch=(14, 0, 0), brust=(12, 0, 0), fussL=(.17, .26, 0, 0), fussR=(.17, -.24, 0, 18))
tief = folge(31, (0, G(**UNTEN, dreh=(26, 0, -20), kopf=(-26, 0, 8)), ""),
    (5, G(**UNTEN, dreh=(20, 0, -64), kopf=(-16, 0, 56), armR=(52, 62, 0), ellR=14, handR=(72, 0, 85)), "aus"),
    (9, G(**UNTEN, dreh=(22, 0, 4), kopf=(-20, 0, -8), armR=(54, 58, 0), ellR=6, handR=(72, 0, 85), armL=(-30, 50, 0), ellL=40, gross=1.15, **WUT), "zu"),
    (13, G(**UNTEN, dreh=(22, 0, 56), kopf=(-20, 0, -52), armR=(54, 50, 0), ellR=10, handR=(72, 0, 85), armL=(-30, 50, 0), ellL=40, gross=1.15, **WUT), "aus"), (31, G(), ""))
# Laufangriff: Schulterstoß mit dem linken Oberarm
STOSS = dict(lage=(0, -.12, -.20), bauch=(10, 0, 0), brust=(10, 0, 12), fussL=(.10, .46, 0, 0), fussR=(.12, -.40, 0, 44))
lauf = folge(36, (0, G(dreh=(18, 0, 0)), ""), (5, G(lage=(0, .04, -.16), dreh=(10, 0, 20), armL=(30, 20, 0), ellL=110, fussL=(.10, .20, .16, 0), fussR=(.12, -.10, 0, 20)), "aus"),
    (9, G(**STOSS, dreh=(26, 0, 58), kopf=(-20, 0, -62), armL=(56, 6, 0), ellL=124, armR=(-20, 40, 0), ellR=70, **WUT), "zu"),
    (17, G(**STOSS, dreh=(28, 0, 62), kopf=(-20, 0, -66), armL=(58, 6, 0), ellL=124, armR=(-24, 40, 0), ellR=70, **WUT), ""), (36, G(), ""))


def sieg(t):
    """Laterne hoch, linke Faust in die Hüfte, tiefes Lachen."""
    a, l = SIN(t), abs(SIN(2 * t))
    return {**G(), "lage": (0, 0, -.03 + .012 * l), "dreh": (-2, 2 * a, -26), "bauch": (-4 + 2 * l, 0, 2), "brust": (-6 - 4 * l, 0, 6), "kopf": (-10 - 6 * l, 3 * a, 6), "fussL": (.13, .08, 0, 0), "fussR": (.13, -.08, 0, 4),
            "armR": (150 + 6 * a, 22, 0), "ellR": 14, "handR": (134, 0, 0), "gross": 1.15, "armL": (-14, 46, 0), "ellL": 100, "braue": -4, "lid": 14, "mund": .7}


def schild(t):
    """Laterne quer vor dem Körper, beide Hände an der Stange."""
    a = SIN(t)
    return G(lage=(0, .06, -.20 - .010 * a), dreh=(14, 0, -30), bauch=(8, 0, 4), brust=(6 + 1.5 * a, 0, 8), kopf=(-16 - a, 0, 20), armR=(60, 12, 0), ellR=70, handR=(84, 0, 30), beide=1,
             fussL=(.14, .26, 0, 0), fussR=(.14, -.26, 0, 12), braue=22, lid=14)


# ---- Spezialangriffe ----
# Lichtstoß: Laterne an die Brust ziehen, dann mit beiden Händen nach vorn stoßen
sstand = folge(54, (0, G(), ""),
    (11, G(lage=(0, .14, -.18), dreh=(-6, 0, -44), brust=(-8, 0, -18), kopf=(-2, 0, 54), armR=(-14, 40, 0), ellR=96, handR=(14, 0, 0), gross=1.25, fussL=(.14, .30, 0, 0), fussR=(.14, -.32, 0, 6), braue=22, lid=16), "aus"),
    (18, G(lage=(0, -.18, -.20), dreh=(18, 0, 10), brust=(8, 0, 10), kopf=(-14, 0, -14), armR=(74, 4, 0), ellR=8, handR=(8, 0, 0), beide=1, gross=1.45, fussL=(.14, .46, 0, 0), fussR=(.14, -.38, 0, 44), braue=24, mund=.9), "zu"),
    (28, G(lage=(0, -.12, -.20), dreh=(14, 0, 8), brust=(4, 0, 8), kopf=(-12, 0, -12), armR=(80, 4, 0), ellR=16, handR=(8, 0, 0), beide=1, gross=1.3, fussL=(.14, .44, 0, 0), fussR=(.14, -.36, 0, 40), **WUT), "aus"), (54, G(), ""))


def sseite(t):
    """Gepanzerter Sturm: Laterne voraus, Kopf tief, stampfende Schritte."""
    z = t * 61
    VOR = dict(armR=(76, 6, 0), ellR=14, handR=(4, 0, 0), beide=1, gross=1.4, braue=24, lid=8, mund=.6)
    h = folge(61, (0, G(), ""),
        (10, G(lage=(0, .16, -.26), dreh=(16, 0, -40), brust=(6, 0, -10), kopf=(-20, 0, 46), armR=(-6, 30, 0), ellR=90, gross=1.2, fussL=(.14, .30, 0, 0), fussR=(.14, -.34, 0, 14), braue=24, lid=14), "aus"),
        (16, G(lage=(0, -.10, -.18), dreh=(34, 0, 4), kopf=(-32, 0, -4), **VOR), "zu"), (31, G(lage=(0, -.10, -.18), dreh=(34, 0, 4), kopf=(-32, 0, -4), **VOR), ""),
        (40, G(lage=(0, .08, -.24), dreh=(4, 0, -6), kopf=(-10, 0, 4), fussL=(.14, .40, 0, -10), fussR=(.14, -.20, 0, 10), armR=(60, 12, 0), ellR=30), "aus"), (61, G(), ""))(t)
    if 15 < z < 32:
        r = B.rennen((z - 16) / 11 % 1); u = min((z - 15) / 2, (32 - z) / 2, 1)
        for s in "LR": h["fuss" + s] = tuple(a + (b - a) * u for a, b in zip(h["fuss" + s][:4], (r["fuss" + s][0] + .05, *r["fuss" + s][1:4])))
        h["lage"] = (0, -.10, -.18 + .05 * u * math.cos(4 * math.pi * ((z - 16) / 11 - .43)))
    return h


# Nebelhorn: mit links nach unten halten, der Stoß hebt ihn hoch
shoch = folge(41, (0, FLUG(), ""),
    (8, FLUG(lage=(0, .02, -.14), dreh=(22, 0, 14), bauch=(12, 0, 0), kopf=(-6, 0, -10), armL=(76, 16, 0), ellL=70, handL=(40, 0, 0), horn=1, fussL=(.08, .16, .16, 10, 1), fussR=(.08, -.12, .10, 20, 1), braue=20, lid=30, mund=.1), "aus"),
    (13, FLUG(dreh=(10, 0, 6), bauch=(6, 0, 0), brust=(4, 0, 0), kopf=(14, 0, 0), armL=(48, 14, 0), ellL=6, handL=(128, 0, 0), horn=1.5, armR=(130, 30, 0), ellR=20, handR=(50, 0, 0), fussL=(.14, .30, .34, 10, 1), fussR=(.14, -.30, .30, 50, 1), braue=24, mund=.9), "zu"),
    (24, FLUG(dreh=(4, 0, 4), brust=(-4, 0, 0), kopf=(2, 0, 0), armL=(40, 18, 0), ellL=8, handL=(124, 0, 0), horn=1.35, armR=(146, 30, 0), ellR=16, handR=(56, 0, 0), fussL=(.12, .20, .24, 30, 1), fussR=(.12, -.24, .20, 56, 1), braue=20, mund=.6), ""),
    (34, FLUG(horn=.02), ""), (41, FLUG(), ""))
# Laterne abstellen: tief bücken, eine kleine Laterne vor sich hinsetzen
stief = folge(34, (0, G(), ""),
    (6, G(lage=(0, .06, -.10), dreh=(8, 0, 16), kopf=(6, 0, -10), armL=(30, 30, 0), ellL=100), "aus"),
    (13, G(lage=(0, -.04, -.40), dreh=(44, 0, -12), bauch=(16, 0, 0), brust=(12, 0, -8), kopf=(-20, 0, 10), armL=(64, 4, 0), ellL=6, armR=(-10, 40, 0), ellR=60, fussL=(.16, .30, 0, 0), fussR=(.16, -.26, 0, 26), braue=16), "zu"),
    (18, G(lage=(0, .0, -.34), dreh=(36, 0, -10), bauch=(12, 0, 0), brust=(10, 0, -6), kopf=(-20, 0, 10), armL=(56, 10, 0), ellL=24, armR=(-10, 40, 0), ellR=60, fussL=(.16, .30, 0, 0), fussR=(.16, -.26, 0, 26), braue=16), ""), (34, G(), ""))

# Leuchtfeuer: Er stemmt die Laterne hoch über den Kopf, holt Licht, und hält dann mit beiden Händen gegen den Strahl
_halt = dict(lage=(0, -.10, -.26), bauch=(8, 0, 0), brust=(6, 0, 8), armR=(78, 4, 0), ellR=12, handR=(6, 0, 0), beide=1, fussL=(.15, .50, 0, 0), fussR=(.15, -.44, 0, 44), braue=26, lid=4, mund=1)
def super_(t):
    z = t * 111
    h = folge(111, (0, G(), ""),
        (9, G(lage=(0, .08, -.30), dreh=(16, 0, -30), brust=(8, 0, -8), kopf=(-10, 0, 30), armR=(-20, 34, 0), ellR=70, handR=(10, 0, 0), armL=(20, 34, 0), ellL=70, gross=1.1, fussL=(.15, .28, 0, 0), fussR=(.15, -.28, 0, 8), braue=22, lid=20), "aus"),
        (19, G(lage=(0, .02, .0), dreh=(-8, 0, -10), bauch=(-6, 0, 0), brust=(-12, 0, 0), kopf=(-30, 0, 6), armR=(158, 14, 0), ellR=10, handR=(132, 0, 0), armL=(150, 40, 0), ellL=16, gross=1.35, fussL=(.15, .18, 0, 0), fussR=(.15, -.18, 0, 6), braue=24, mund=.7), "aus"),
        (30, G(lage=(0, .06, -.06), dreh=(-12, 0, -16), bauch=(-8, 0, 0), brust=(-14, 0, -4), kopf=(-24, 0, 12), armR=(164, 16, 0), ellR=14, handR=(134, 0, 0), armL=(154, 40, 0), ellL=18, gross=1.55, fussL=(.15, .22, 0, 0), fussR=(.15, -.24, 0, 8), braue=26, mund=1), ""),
        (37, G(**_halt, dreh=(20, 0, 8), kopf=(-20, 0, -12), gross=1.7), "zu"),
        (80, G(**{**_halt, "lage": (0, .10, -.30), "fussR": (.15, -.40, 0, 30)}, dreh=(8, 0, 8), kopf=(-10, 0, -12), gross=1.7), ""),
        (90, G(lage=(0, .04, -.22), dreh=(20, 0, 0), kopf=(6, 0, 0), armR=(44, 14, 0), ellR=20, handR=(20, 0, 0), armL=(24, 24, 0), ellL=30, fussL=(.15, .36, 0, 0), fussR=(.15, -.28, 0, 10), braue=4, lid=30, mund=.5), "aus"), (111, G(), ""))(t)
    if 37 < z < 81:      # der Strahl rüttelt an ihm
        r = math.sin(z * 2.4); l = h["lage"]; h["lage"] = (l[0] + .008 * r, l[1], l[2] + .010 * math.sin(z * 1.7)); b = h["brust"]; h["brust"] = (b[0] + 1.6 * r, b[1], b[2])
    return h

# Ankerschlag: Er reißt die Laterne hoch und stürzt mit ihr voran. Bild 21 ist der Aufprall.
ANKER = dict(dreh=(36, 0, 0), bauch=(16, 0, 0), brust=(16, 0, 0), kopf=(-6, 0, 0), armR=(48, -2, 0), ellR=4, handR=(20, 0, 0), armL=(46, 2, 0), ellL=20, beide=1, gross=1.6, fussL=(.13, -.10, .56, 50, 1), fussR=(.13, -.26, .48, 60, 1), braue=28, lid=4, mund=.9)
ltief = folge(51, (0, FLUG(), ""),
    (13, FLUG(lage=(0, .08, .10), dreh=(-20, 0, 0), bauch=(-12, 0, 0), brust=(-18, 0, 0), kopf=(26, 0, 0), armR=(172, 10, 0), ellR=20, handR=(140, 0, 0), armL=(160, 24, 0), ellL=30, gross=1.45, fussL=(.14, .24, .56, 10, 1), fussR=(.14, .12, .50, 20, 1), braue=24, lid=18, mund=.3), "aus"),
    (16, FLUG(**ANKER), "zu"), (21, FLUG(**ANKER), ""),
    (22, G(lage=(0, -.06, -.46), dreh=(42, 0, 0), bauch=(16, 0, 0), brust=(14, 0, 0), kopf=(-34, 0, 0), armR=(56, -2, 0), ellR=4, handR=(26, 0, 0), armL=(52, 2, 0), ellL=20, beide=1, gross=1.6, fussL=(.20, .32, 0, 0), fussR=(.20, -.28, 0, 30), braue=28, lid=0, mund=1), "zu"),
    (32, G(lage=(0, -.04, -.42), dreh=(38, 0, 0), bauch=(14, 0, 0), brust=(12, 0, 0), kopf=(-24, 0, 0), armR=(52, 0, 0), ellR=10, handR=(26, 0, 0), armL=(48, 6, 0), ellL=26, beide=1, gross=1.3, fussL=(.19, .32, 0, 0), fussR=(.19, -.28, 0, 26), braue=18, lid=20, mund=.4), ""), (51, G(), ""))
# Blitzableiter: Laterne steil nach oben, bis der Blitz hineinfährt. Bild 20 ist der Aufprall.
RUTE = dict(armR=(166, 8, 0), ellR=4, handR=(140, 0, 0), gross=1.4)
FALLT = dict(dreh=(4, 0, 0), brust=(-6, 0, 0), kopf=(14, 0, 0), armL=(40, 66, 0), ellL=20, fussL=(.13, .10, .12, 20, 1), fussR=(.13, -.12, .06, 34, 1), braue=26, lid=6, mund=.8)
sturz = folge(52, (0, FLUG(), ""),
    (12, FLUG(lage=(0, .04, .04), dreh=(12, 0, -10), bauch=(8, 0, 0), kopf=(-20, 0, 6), armR=(100, 30, 0), ellR=70, handR=(100, 0, 0), gross=1.2, armL=(50, 40, 0), ellL=60, fussL=(.13, .24, .54, 10, 1), fussR=(.13, .10, .48, 20, 1), braue=20, lid=14), "aus"),
    (15, FLUG(**RUTE, **FALLT), "zu"), (20, FLUG(**RUTE, **FALLT), ""),
    (21, G(**RUTE, lage=(0, 0, -.50), dreh=(10, 0, -14), brust=(-4, 0, 0), kopf=(-24, 0, 10), armL=(20, 60, 0), ellL=30, fussL=(.20, .34, 0, 0), fussR=(.20, -.30, 0, 40), braue=28, lid=0, mund=1.1), "zu"),
    (33, G(**{**RUTE, "gross": 1.6}, lage=(0, 0, -.46), dreh=(4, 0, -14), brust=(-8, 0, 0), kopf=(-28, 0, 10), armL=(24, 66, 0), ellL=26, fussL=(.20, .34, 0, 0), fussR=(.20, -.30, 0, 38), braue=26, lid=0, mund=1), ""),
    (40, G(lage=(0, .04, -.26), dreh=(18, 0, 0), kopf=(4, 0, 0), armR=(50, 14, 0), ellR=26, fussL=(.15, .28, 0, 0), fussR=(.15, -.24, 0, 10), braue=2, lid=30, mund=.4), "aus"), (52, G(), ""))

W = lambda f, a, akt, ende, a1, akt1, ende1: zeit(f, (0, 7, a, a + akt, a + akt + ende), (0, AUSGEHOLT, a1, a1 + akt1, a1 + akt1 + ende1), FACKEL)
S = lambda f, a, akt, ende, a1, akt1, ende1, tr=FACKEL: zeit(f, (0, a, a + akt, a + akt + ende), (0, a1, a1 + akt1, a1 + akt1 + ende1), tr)
KAMPF = (("leicht", leicht0, 25), ("nach", nach, 26), ("seite", S(B.seite, 6, 4, 14, 11, 4, 22), 37), ("hoch", S(B.hoch, 5, 5, 13, 10, 4, 26), 40), ("tief", tief, 31), ("lauf", lauf, 36),
         ("lneutral", S(B.lneutral, 5, 10, 9, 8, 9, 12), 29), ("lvorn", S(B.lvorn, 7, 5, 13, 11, 5, 17), 33), ("lhinten", S(B.lhinten, 7, 4, 14, 10, 4, 17), 31),
         ("lhoch", S(B.lhoch, 5, 6, 13, 8, 6, 16), 30), ("ltief", ltief, 51),
         ("wseite", W(B.wseite, 13, 4, 24, 20, 4, 30), 54), ("whoch", W(B.whoch, 13, 6, 25, 20, 6, 30), 56), ("wtief", W(B.wtief, 11, 5, 24, 18, 5, 30), 53),
         ("getroffen", traegt(B.getroffen), 20), ("liegen", traegt(B.liegen, hammer=0), 26))
SPEZIAL = (("sturz", sturz, 52), ("super", super_, 111), ("sstand", sstand, 54), ("sseite", sseite, 61), ("shoch", shoch, 41), ("stief", stief, 34))
wurf = lambda f, a, e, a1, e1: zeit(f, (0, a, a + e), (0, a1, a1 + e1))
ABWEHR = (("rolle", lambda t: breit(B.rolle(t)), 31), ("ausweichen", traegt(B.ausweichen), 26), ("luftweichen", lambda t: breit(B.luftweichen(t)), 44), ("greifen", lambda t: breit(B.greifen(t)), 34),
          ("stossen", lambda t: breit(B.stossen(t)), 12), ("wurfvorn", wurf(B.wurfvorn, 13, 16, 16, 18), 34), ("wurfzurueck", wurf(B.wurfzurueck, 16, 17, 19, 19), 38),
          ("wurfhoch", wurf(B.wurfhoch, 14, 18, 17, 19), 36), ("wurftief", wurf(B.wurftief, 17, 16, 20, 18), 38))
ABWEHR_KREIS = (("schild", schild, 60), ("halten", lambda t: breit(B.halten(t)), 40), ("gehalten", lambda t: breit(B.gehalten(t)), 18), ("benommen", traegt(B.benommen, armR=(24, 20, 0), ellR=20), 54))
TRIFFT = dict(super=38, leicht=7, nach=6, seite=11, hoch=10, tief=9, lauf=9, lneutral=11, lvorn=11, lhinten=10, lhoch=8, ltief=21, sturz=20, wseite=20, whoch=20, wtief=19, getroffen=2, liegen=3, sstand=18, sseite=18, shoch=14, stief=13,
              rolle=12, ausweichen=5, luftweichen=8, greifen=7, stossen=3, wurfvorn=16, wurfzurueck=19, wurfhoch=17, wurftief=20)


def landen(t):
    T_ = breit(B.TIEF, FACKEL); return T_ if t < .32 else {**T_, "mit": ({**RUHE, **stehen(0)}, 1 - B.sanft((t - .32) / .68))}


_taumeln = B.taumeln
def taumeln(t): return breit(_taumeln(t))


ALLE = (("stehen", stehen, 84, True), ("gehen", gehen, 32, True), ("rennen", rennen, 24, True), ("absprung", lambda t: {**breit(B.HOCKE, FACKEL), "mit": ({**RUHE, **stehen(0)}, B.sanft(t * 1.4))}, 5, False),
        ("steigen", traegt(B.steigen), 12, True), ("gipfel", traegt(B.gipfel), 12, True), ("fallen", traegt(B.fallen), 14, True), ("landen", landen, 20, False),
        ("salto", lambda t: breit(B.salto(t)), 16, False), ("wenden", traegt(B.wenden), 4, True), ("haengen", B.haengen, 60, True), ("hochziehen", B.hochziehen, 17, False),
        ("taumeln", taumeln, 24, True), ("sieg", sieg, 60, True), *((n, f, d, False) for n, f, d in KAMPF + ABWEHR + SPEZIAL), *((n, f, d, True) for n, f, d in ABWEHR_KREIS))
# Export und Prüfbilder aus tilda_bewegung.py arbeiten damit weiter
for n in ("ALLE", "KAMPF", "ABWEHR", "ABWEHR_KREIS", "SPEZIAL", "TRIFFT", "sieg"): setattr(B, n, globals()[n])
B.taumeln = taumeln
alle, pruefen_kampf = B.alle, B.pruefen_kampf
def pruefen(ar): B.pruefen(ar, "onno")
