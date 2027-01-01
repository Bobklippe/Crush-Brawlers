"""Bewegungen für Adnaya. Baut auf tilda_bewegung.py auf: Alle Haltungen stehen in Tildas Maßen, `klein` rechnet sie am Ende auf
ihre kurzen Beine um. Sie tapst, hüpft und schreit. Zeiten wie ADNAYA_ANGRIFFE in src/regeln/angriffe.ts."""
import math
import tilda_bewegung as B
import wuerfe
from tilda_bewegung import RUHE, SIN, COS, folge, weich, kurve

B.TIEFE, B.ABSTAND = .78, .23      # wie `kante` in werte.ts
RUHE["lehn"] = 0.0
BEIN, LAGE = .31, .33


def klein(h): return B.auch(h, klein_)


def klein_(h):
    h = {**RUHE, **h}
    l = h["lage"]; h["lage"] = (l[0] * LAGE, l[1] * LAGE, l[2] * LAGE)
    for s in "LR":
        f = h["fuss" + s]
        h["fuss" + s] = (f[0] * .36, f[1] * BEIN, f[2] * BEIN, *f[3:])
        if h["greif" + s] is not None:
            g = h["greif" + s]; h["greif" + s] = (g[0] * .5, g[1], g[2])
    h["schulter"] *= .30
    h["hammer"] = h["beide"] = 0
    return h


ZU = 74      # Augen ganz zu
SCHREI = {"braue": 24, "lid": 26, "mund": 1.15}
BAH = {"braue": 18, "lid": 6, "mund": .95}
FROH = {"braue": -8, "lid": 22, "mund": .8}
GARDE = {**B.GARDE, "lage": (0, 0, -.10), "dreh": (3, 0, -18), "bauch": (-3, 0, 3), "brust": (2, 0, 6), "hals": (0, 0, 3), "kopf": (-3, 0, 8), "fussL": (.10, .14, 0, 0), "fussR": (.10, -.14, 0, 6),
         "armL": (30, 38, 0), "ellL": 72, "armR": (14, 42, 0), "ellR": 76, "braue": 10, "lid": 2}
def G(**x): return {**GARDE, **x}
def FLUG(**x): return {**GARDE, "lage": (0, 0, .03), "dreh": (4, 0, -8), "fussL": (.10, .20, .36, 20, 1), "fussR": (.10, -.16, .22, 40, 1), "armL": (60, 70, 0), "armR": (40, 76, 0), "ellL": 34, "ellR": 34, **x}


def stehen(t):
    """Verträumt: wiegt sich hin und her, schaut mal hoch zum Mond, die Arme pendeln."""
    a, b = SIN(t), SIN(2 * t)
    blinz = max(0, 1 - abs(t - .30) * 24) + max(0, 1 - abs(t - .82) * 24)
    traum = max(0, SIN(t, -.35))
    return {"lage": (.075 * a, 0, -.055 - .035 * abs(a)), "dreh": (-1, 5.5 * a, -14 + 6 * a), "bauch": (-5, -4 * a, 3), "brust": (1 - 2 * b, -3 * a, 5 + 5 * a), "hals": (0, -3 * a, 0), "kopf": (-2 - 11 * traum, 8 * a, 6 - 6 * a),
            "fussL": (.10, .06, 0, 0), "fussR": (.10, -.04, 0, 5 + 9 * max(0, a)), "armL": (4 + 14 * a, 22 + 5 * b, 0), "ellL": 34 + 6 * b, "armR": (4 - 14 * a, 22 - 5 * b, 0), "ellR": 34 - 6 * b,
            "lid": 64 * min(blinz, 1) + 8 * traum, "braue": -5, "mund": .12 + .20 * max(0, SIN(3 * t)) * (1 - traum)}


def gehen(t):
    """Tapsen: breite Beine, der ganze Körper kippt von Fuß zu Fuß, Arme zum Balancieren."""
    fuss = [(0, (.42, .02, -6)), (.10, (.26, 0, 0)), (.38, (-.21, 0, 0)), (.52, (-.44, .06, 18)), (.70, (-.06, .24, 6)), (.88, (.38, .16, -8))]
    def bein(q):
        y, z, zeh = kurve(fuss, q); return (.13, y, max(z, 0), zeh)
    s, c = SIN(t, .06), COS(t)
    return {"lage": (.13 * s, 0, -.05 + .035 * math.cos(4 * math.pi * (t - .32))), "geradeaus": .7, "dreh": (2, 10 * s, -13 * c), "bauch": (-4, -5 * s, 6 * c), "brust": (0, -4 * SIN(t, .03), 10 * COS(t, -.03)), "hals": (0, -2 * s, -2 * c), "kopf": (-3 + 3 * math.cos(4 * math.pi * (t - .05)), -8 * SIN(t, -.05), -4 * COS(t, -.07)),
            "fussL": bein(t), "fussR": bein(t + .5), "armL": (24 - 14 * c, 56 + 12 * s, 0), "ellL": 36, "armR": (24 + 14 * c, 56 - 12 * s, 0), "ellR": 36, "braue": -4, "mund": .3}


def rennen(t):
    """Flitzt mit ausgestreckten Armen los, hopst dabei, der große Kopf wackelt hinterher."""
    fuss = [(0, (.36, .03, -14)), (.12, (.14, 0, 0)), (.25, (-.24, 0, 14)), (.36, (-.46, .14, 46)), (.50, (-.46, .46, 80)), (.66, (-.02, .52, 46)), (.82, (.46, .40, 0)), (.93, (.48, .18, -14))]
    def bein(q):
        y, z, zeh = kurve(fuss, q); return (.07, y, max(z, 0), zeh)
    s, c = SIN(t, .05), COS(t, -.02); h = math.cos(4 * math.pi * (t - .43))
    return {"lage": (.05 * s, -.02, -.05 + .095 * h), "geradeaus": .8, "dreh": (15, 9 * s, -14 * c), "bauch": (3, -4 * s, 8 * c), "brust": (3, -3 * s, 14 * COS(t, -.05)), "hals": (-7, 0, -4 * c), "kopf": (-13 + 5 * math.cos(4 * math.pi * (t - .20)), -7 * SIN(t, -.08), -5 * COS(t, -.08)),
            "fussL": bein(t), "fussR": bein(t + .5), "armL": (-34 - 14 * c, 58 + 8 * h, 0), "ellL": 26, "armR": (-34 + 14 * c, 58 + 8 * h, 0), "ellR": 26, **FROH, "lid": 10}


def steigen(t):
    f = SIN(t); return FLUG(dreh=(-2, 0, -6), brust=(-6, 0, 4), kopf=(-10, 0, 4), armL=(150 + 6 * f, 34, 0), ellL=14, armR=(146 - 6 * f, 36, 0), ellR=14, fussL=(.08, .10, .20, 40, 1), fussR=(.08, -.12, .06, 54, 1), **FROH)
def gipfel(t):
    f = SIN(t); return FLUG(dreh=(8, 0, -6), armL=(80 + 8 * f, 78, 0), armR=(74 - 8 * f, 80, 0), fussL=(.12, .24, .50, 10, 1), fussR=(.12, .12, .44, 20, 1), **FROH)
def fallen(t):
    f = SIN(2 * t)
    return FLUG(dreh=(-4, 3 * SIN(t), -8), brust=(4, 0, 0), kopf=(10, 0, 4), armL=(120 + 24 * f, 74, 0), ellL=20, armR=(120 - 24 * f, 74, 0), ellR=20, fussL=(.12, .18 + .10 * f, .30, 20, 1), fussR=(.12, .04 - .10 * f, .24, 30, 1), braue=-16, lid=-8, mund=.7)


HOCKE = G(lage=(0, .04, -.34), dreh=(24, 0, -6), bauch=(8, 0, 0), brust=(8, 0, 0), kopf=(-22, 0, 4), fussL=(.12, .08, 0, 0), fussR=(.12, -.08, 0, 8), armL=(-50, 34, 0), ellL=20, armR=(-54, 34, 0), ellR=20, braue=6, lid=12)
TIEF = G(lage=(0, .10, -.42), dreh=(22, 0, -8), bauch=(10, 0, 0), brust=(6, 0, 0), kopf=(-16, 0, 4), fussL=(.17, .14, 0, 0), fussR=(.17, -.10, 0, 6), armL=(60, 56, 0), ellL=14, armR=(50, 60, 0), ellR=14, braue=-8, lid=20, mund=.35)
def absprung(t): return weich({**RUHE, **stehen(0)}, {**RUHE, **HOCKE}, t * 1.6)
def landen(t):
    """Plumpst in die Hocke und wackelt sich wieder zurecht."""
    if t < .12: return weich({**RUHE, **fallen(0)}, {**RUHE, **TIEF}, t / .12)
    if t < .34: return {**RUHE, **TIEF}
    h = weich({**RUHE, **TIEF}, {**RUHE, **stehen(0)}, (t - .34) / .60)
    w = math.sin((t - .34) * 16) * (1 - t) * 14; d = h["dreh"]; h["dreh"] = (d[0], d[1] + w, d[2]); return h
def wenden(t): return G(lage=(0, .16, -.18), dreh=(-16, 6, -20), kopf=(6, 0, 10), fussL=(.14, .30, 0, -12), fussR=(.14, -.12, 0, 4), armL=(70, 80, 0), ellL=20, armR=(40, 84, 0), ellR=20, braue=-12, mund=.5)
def salto(t):
    h = B.salto(t); h.update(FROH); return h


def haengen(t):
    a, b = SIN(t), SIN(t, .2)
    return {"schulter": .16, "lage": (.02 * a, -.26 + .02 * b, .26), "dreh": (2 + 2 * b, 3 * a, 0), "bauch": (-3, 0, 0), "brust": (3, 0, 2), "kopf": (-20 + 2 * a, 0, -5),
            "fussL": (.05, .10 + .18 * b, .16, 24, 1), "fussR": (.05, -.06 - .18 * b, .10, 36, 1), "greifL": (.19, B.ABSTAND + .015, B.TIEFE + .015), "greifR": (.16, B.ABSTAND + .015, B.TIEFE + .015), "braue": -14, "mund": .35, "lid": -6}
B.haengen = haengen


def puff(vor, brust=0, dreh=0, **x):
    """Ruft mit dem ganzen Körper: Kopf und Bauch nach vorn, Arme nach hinten."""
    return G(**{**dict(lage=(0, -.16 * vor, -.14), dreh=(12 * vor, 0, dreh), bauch=(6 * vor, 0, 0), brust=(8 * vor + brust, 0, 0), hals=(2, 0, 0), kopf=(-14 * vor, 0, -dreh * .8), armL=(-52 * vor, 34, 0), ellL=12, armR=(-52 * vor, 34, 0), ellR=12,
                       fussL=(.12, .26, 0, 0), fussR=(.12, -.24, 0, 28)), **BAH, **x})
LUFTHOLEN = dict(lage=(0, .12, -.10), dreh=(-12, 0, -10), bauch=(-8, 0, 0), brust=(-14, 0, 0), kopf=(-12, 0, 6), armL=(-20, 60, 0), ellL=60, armR=(-20, 60, 0), ellR=60, braue=-14, lid=10, mund=.35)

leicht = folge(16, (0, G(), ""), (2, G(dreh=(-6, 0, -20), kopf=(-10, 0, 14), mund=.1), "aus"), (4, puff(1), "zu"), (7, puff(1.05), ""), (16, G(), ""))
nach = folge(20, (0, puff(.5), ""), (2, G(**LUFTHOLEN), "aus"),
    (4, puff(1.15, armL=(96, 14, 0), armR=(96, 14, 0), ellL=8, ellR=8), "zu"), (7, puff(1.2, armL=(96, 18, 0), armR=(96, 18, 0), ellL=8, ellR=8), ""), (20, G(), ""))
# Hände als Trichter vor dem Mund
TRICHTER = dict(armL=(112, -8, 0), ellL=78, armR=(112, -8, 0), ellR=78)
seite = folge(25, (0, G(), ""), (4, G(**LUFTHOLEN), "aus"), (7, puff(1.25, **TRICHTER), "zu"), (11, puff(1.3, **TRICHTER), ""), (25, G(), ""))
hoch = folge(23, (0, G(), ""), (3, G(lage=(0, .02, -.34), dreh=(20, 0, -8), kopf=(-6, 0, 0), armL=(-40, 30, 0), armR=(-40, 30, 0)), "aus"),
    (5, G(lage=(0, 0, .06), dreh=(-6, 0, 0), bauch=(-6, 0, 0), brust=(-10, 0, 0), kopf=(-34, 0, 0), armL=(160, 24, 0), ellL=6, armR=(160, 24, 0), ellR=6, fussL=(.08, .06, 0, 28), fussR=(.08, -.06, 0, 28), **BAH), "zu"),
    (10, G(lage=(0, 0, .06), dreh=(-6, 0, 0), bauch=(-6, 0, 0), brust=(-10, 0, 0), kopf=(-36, 0, 0), armL=(166, 34, 0), ellL=6, armR=(166, 34, 0), ellR=6, fussL=(.08, .06, 0, 28), fussR=(.08, -.06, 0, 28), **BAH), ""), (23, G(), ""))
def stampf(hoch_, unten, seite_=1, **x):
    """Ein Bein hoch und auf den Boden damit."""
    k = dict(lage=(.05 * seite_, .02, -.10 - .22 * unten), dreh=(6 + 10 * unten, 8 * seite_ * hoch_, -8), kopf=(-8, 0, 4), armL=(-30 + 60 * hoch_, 40, 0), ellL=40, armR=(-30 + 60 * hoch_, 40, 0), ellR=40, fussL=(.14, .06, 0, 0), fussR=(.14, -.02, 0, 0), **SCHREI)
    k["fussR" if seite_ > 0 else "fussL"] = (.14, .12, .62 * hoch_, -10 * hoch_)
    return G(**{**k, **x})
tief = folge(21, (0, G(lage=(0, .02, -.24)), ""), (3, stampf(1, 0), "aus"), (5, stampf(0, 1), "zu"), (9, stampf(0, .95), ""), (21, G(), ""))
# Lauf: stolpert, macht einen Bauchklatscher und rutscht
BAUCH = G(lage=(0, -.10, -.62), dreh=(74, 0, 0), bauch=(-6, 0, 0), brust=(-10, 0, 0), kopf=(-46, 0, 0), armL=(168, 20, 0), ellL=8, armR=(168, 20, 0), ellR=8, fussL=(.10, -.44, .20, 60, 1), fussR=(.10, -.50, .08, 64, 1), braue=-16, lid=30, mund=1)
lauf = folge(32, (0, G(dreh=(16, 0, 0)), ""), (3, G(lage=(0, 0, .02), dreh=(30, 0, 0), kopf=(-20, 0, 0), armL=(120, 40, 0), ellL=10, armR=(120, 40, 0), ellR=10, fussL=(.08, -.30, .20, 40), braue=-14, mund=.6), "aus"),
    (6, BAUCH, "zu"), (18, BAUCH, ""), (25, G(lage=(0, .06, -.44), dreh=(28, 0, 0), kopf=(-20, 0, 0), braue=-6), ""), (32, G(), ""))


def kreisel(t):
    """Dreht sich mit ausgebreiteten Armen und quietscht."""
    z = t * 25
    h = folge(25, (0, FLUG(), ""), (4, FLUG(dreh=(4, 0, -30), armL=(80, 84, 0), ellL=4, armR=(80, 84, 0), ellR=4, **FROH), "aus"), (17, FLUG(dreh=(4, 0, 0), armL=(84, 90, 0), ellL=2, armR=(84, 90, 0), ellR=2, fussL=(.16, .10, .30, 30, 1), fussR=(.16, -.10, .30, 30, 1), **FROH), ""), (25, FLUG(), ""))(t)
    u = min(max((z - 3) / 14, 0), 1); d = h["dreh"]; h["dreh"] = (d[0], d[1], d[2] + 720 * u); h["kreis"] = 720 * u; return h
lvorn = folge(24, (0, FLUG(), ""), (4, FLUG(**LUFTHOLEN), "aus"), (7, FLUG(dreh=(22, 0, 0), brust=(12, 0, 0), kopf=(-26, 0, 0), fussL=(.10, -.10, .30, 40, 1), fussR=(.10, -.24, .24, 50, 1), **{**TRICHTER, **BAH}), "zu"),
    (12, FLUG(dreh=(24, 0, 0), brust=(12, 0, 0), kopf=(-28, 0, 0), fussL=(.10, -.10, .30, 40, 1), fussR=(.10, -.24, .24, 50, 1), **{**TRICHTER, **BAH}), ""), (24, FLUG(), ""))
# Nach hinten: Popo-Stupser
lhinten = folge(25, (0, FLUG(), ""), (4, FLUG(lage=(0, -.10, .03), dreh=(-20, 0, 0), kopf=(0, 0, -30), fussL=(.12, .30, .40, 10, 1), fussR=(.12, .30, .40, 10, 1)), "aus"),
    (7, FLUG(lage=(0, .42, .10), dreh=(58, 0, 0), bauch=(20, 0, 0), brust=(10, 0, 0), kopf=(-30, 0, -46), armL=(110, 30, 0), armR=(110, 30, 0), fussL=(.12, .44, .60, 0, 1), fussR=(.12, .44, .60, 0, 1), **FROH), "zu"),
    (11, FLUG(lage=(0, .42, .10), dreh=(56, 0, 0), bauch=(20, 0, 0), brust=(10, 0, 0), kopf=(-30, 0, -46), armL=(110, 30, 0), armR=(110, 30, 0), fussL=(.12, .44, .60, 0, 1), fussR=(.12, .44, .60, 0, 1), **FROH), ""), (25, FLUG(), ""))
lhoch = folge(23, (0, FLUG(), ""), (3, FLUG(dreh=(20, 0, 0), kopf=(-4, 0, 0), fussL=(.10, .20, .60, 10, 1), fussR=(.10, .20, .60, 10, 1)), "aus"),
    (5, FLUG(dreh=(-10, 0, 0), brust=(-12, 0, 0), kopf=(-36, 0, 0), armL=(170, 26, 0), ellL=4, armR=(170, 26, 0), ellR=4, fussL=(.12, .04, .06, 56, 1), fussR=(.12, -.04, .06, 56, 1), **BAH), "zu"),
    (11, FLUG(dreh=(-12, 0, 0), brust=(-12, 0, 0), kopf=(-36, 0, 0), armL=(172, 40, 0), ellL=4, armR=(172, 40, 0), ellR=4, fussL=(.12, .04, .06, 56, 1), fussR=(.12, -.04, .06, 56, 1), **BAH), ""), (23, FLUG(), ""))
# Popoklatscher: Beine hoch, Hintern voran, danach federt sie wieder ab. Bild 16 ist der Aufprall.
PLATSCH = dict(lage=(0, .10, -.10), dreh=(-14, 0, 0), bauch=(14, 0, 0), brust=(10, 0, 0), kopf=(-4, 0, 0), armL=(150, 50, 0), ellL=6, armR=(150, 50, 0), ellR=6, fussL=(.20, .66, .50, -30, 1), fussR=(.20, .62, .50, -30, 1))
ltief = folge(30, (0, FLUG(), ""),
    (8, FLUG(lage=(0, .02, .10), dreh=(24, 0, 0), bauch=(12, 0, 0), kopf=(-20, 0, 0), armL=(90, 40, 0), ellL=80, armR=(90, 40, 0), ellR=80, fussL=(.12, .24, .76, 0, 1), fussR=(.12, .20, .72, 0, 1), **FROH), "aus"),
    (11, FLUG(**PLATSCH, **FROH), "zu"), (16, FLUG(**PLATSCH, **FROH), ""),
    (19, FLUG(lage=(0, .02, .10), dreh=(-8, 0, 0), brust=(-10, 0, 0), kopf=(-20, 0, 0), armL=(140, 80, 0), ellL=4, armR=(140, 80, 0), ellR=4, fussL=(.24, .10, .10, 30, 1), fussR=(.24, -.10, .10, 30, 1), **FROH), "aus"),
    (25, FLUG(lage=(0, .02, .08), dreh=(-6, 0, 0), brust=(-8, 0, 0), kopf=(-16, 0, 0), armL=(120, 84, 0), ellL=6, armR=(120, 84, 0), ellR=6, fussL=(.20, .10, .16, 30, 1), fussR=(.20, -.10, .16, 30, 1), **FROH), ""), (30, FLUG(), ""))

# Wuchtschläge: bis Bild 7 ganz viel Luft holen, dort hält das Bild beim Aufladen an
TIEFLUFT = {**LUFTHOLEN, "lage": (0, .20, -.08), "dreh": (-22, 0, -8), "bauch": (-14, 0, 0), "brust": (-20, 0, 0), "kopf": (-18, 0, 4), "lid": 40, "braue": 14, "armL": (-60, 60, 0), "armR": (-60, 60, 0), "ellL": 90, "ellR": 90}
wseite = folge(43, (0, G(), ""), (7, G(**TIEFLUFT), "aus"), (12, G(**{**TIEFLUFT, "lage": (0, .24, -.10)}), ""), (15, puff(1.7, **SCHREI), "zu"), (20, puff(1.75, **SCHREI), ""), (30, puff(1.2, **SCHREI), ""), (43, G(), ""))
whoch = folge(45, (0, G(), ""), (7, G(lage=(0, .02, -.50), dreh=(30, 0, 0), bauch=(12, 0, 0), brust=(10, 0, 0), kopf=(-10, 0, 0), armL=(-60, 30, 0), ellL=30, armR=(-60, 30, 0), ellR=30, fussL=(.15, .10, 0, 0), fussR=(.15, -.10, 0, 0), braue=16, lid=40), "aus"),
    (14, G(lage=(0, 0, .12), dreh=(-12, 0, 0), bauch=(-10, 0, 0), brust=(-18, 0, 0), kopf=(-44, 0, 0), armL=(150, 60, 0), ellL=4, armR=(150, 60, 0), ellR=4, fussL=(.10, .06, .03, 34), fussR=(.10, -.06, .03, 34), **SCHREI), "zu"),
    (22, G(lage=(0, 0, .10), dreh=(-14, 0, 0), bauch=(-10, 0, 0), brust=(-18, 0, 0), kopf=(-46, 0, 0), armL=(146, 74, 0), ellL=4, armR=(146, 74, 0), ellR=4, fussL=(.10, .06, .02, 30), fussR=(.10, -.06, .02, 30), **SCHREI), ""), (45, G(), ""))
# Wirft sich auf den Popo und trommelt
SITZ = dict(lage=(0, .10, -.74), dreh=(-6, 0, 0), fussL=(.24, .74, .06, -40), fussR=(.24, .70, .06, -40))
wtief = folge(41, (0, G(), ""), (7, G(lage=(0, 0, .10), dreh=(10, 0, 0), kopf=(-10, 0, 0), armL=(160, 30, 0), ellL=20, armR=(160, 30, 0), ellR=20, fussL=(.14, .14, .16, 0), fussR=(.14, .10, .16, 0), braue=20, lid=30), "aus"),
    (12, G(**SITZ, brust=(16, 0, 0), kopf=(-20, 0, 0), armL=(36, 60, 0), ellL=4, armR=(36, 60, 0), ellR=4, **SCHREI), "zu"), (20, G(**SITZ, brust=(10, 0, 0), kopf=(-26, 0, 0), armL=(40, 64, 0), ellL=10, armR=(40, 64, 0), ellR=10, **SCHREI), ""),
    (32, G(lage=(0, .06, -.44), dreh=(20, 0, 0), kopf=(-14, 0, 0)), ""), (41, G(), ""))

# ---- Spezialangriffe ----
# Schrei: tief Luft holen (Bild 8 bleibt beim Halten stehen), dann alles raus
sstand = folge(35, (0, G(), ""), (8, G(**TIEFLUFT), "aus"), (12, puff(1.5, **{**TRICHTER, **SCHREI}), "zu"), (20, puff(1.55, **{**TRICHTER, **SCHREI}), ""), (35, G(), ""))


def sseite(t):
    """Lachanfall: drei Hopser nach vorn, bei jedem „Ha!“ wirft sie den Kopf zurück."""
    z = t * 57
    h = folge(57, (0, G(), ""), (7, G(lage=(0, .06, -.30), dreh=(14, 0, 0), kopf=(-6, 0, 0), armL=(90, -6, 0), ellL=120, armR=(90, -6, 0), ellR=120, **FROH), "aus"),
        (10, G(**FROH), ""), (35, G(**FROH), ""), (44, G(lage=(0, .04, -.26), dreh=(20, 0, 0), kopf=(-4, 0, 0), armL=(60, 0, 0), ellL=110, armR=(60, 0, 0), ellR=110, **FROH), ""), (57, G(), ""))(t)
    if 8 <= z <= 35:
        q = (z - 8) / 9; i = int(q); u = q - i; hop = math.sin(math.pi * u); s = 1 if i % 2 else -1; m = min((z - 8) / 2, (35 - z) / 2, 1)
        zu = {**RUHE, **G(lage=(.05 * s, -.06, -.16 + .44 * hop), dreh=(16 - 30 * hop, 10 * s * hop, 12 * s), brust=(6 - 18 * hop, 0, 0), kopf=(4 - 34 * hop, 8 * s, 0), armL=(30 + 90 * hop, 50, 0), ellL=30, armR=(30 + 90 * hop, 50, 0), ellR=30,
            fussL=(.12, .10 + .14 * s, .50 * hop, 20 * hop), fussR=(.12, -.10 - .14 * s, .50 * hop, 20 * hop), braue=-14, lid=50, mund=.35 + .9 * hop)}
        h = weich({**RUHE, **h}, zu, m)
    return h


# Mondsichel: hält sich mit beiden Händen daran fest und schaukelt
shoch = folge(36, (0, FLUG(), ""), (6, FLUG(lage=(0, .02, -.12), dreh=(12, 0, 0), kopf=(-30, 0, 0), armL=(120, 10, 0), ellL=40, armR=(120, 10, 0), ellR=40, braue=-10, mund=.4), "aus"),
    (9, FLUG(dreh=(-14, 0, 0), kopf=(-20, 0, 0), armL=(174, 0, 0), ellL=2, armR=(174, 0, 0), ellR=2, schulter=.16, fussL=(.08, -.30, .10, 50, 1), fussR=(.08, -.36, .16, 56, 1), **FROH), "zu"),
    (17, FLUG(dreh=(16, 0, 0), kopf=(-26, 0, 0), armL=(176, 0, 0), ellL=2, armR=(176, 0, 0), ellR=2, schulter=.16, fussL=(.08, .46, .30, 10, 1), fussR=(.08, .40, .24, 14, 1), **FROH), ""),
    (26, FLUG(dreh=(-4, 0, 0), kopf=(-20, 0, 0), armL=(172, 6, 0), ellL=8, armR=(172, 6, 0), ellR=8, schulter=.10, fussL=(.08, -.10, .16, 40, 1), fussR=(.08, -.16, .20, 40, 1), **FROH), ""), (36, FLUG(), ""))


def stief(t):
    """Trotzanfall: stampft dreimal abwechselnd, die Fäuste fliegen, der Kopf schüttelt „Nein!“."""
    z = t * 50
    if z < 9: return folge(9, (0, G(), ""), (9, stampf(1, 0), "aus"))(z / 9)
    if z > 31: return folge(19, (0, stampf(0, 1, -1), ""), (6, G(lage=(0, .02, -.16), braue=22, mund=.3, armL=(6, 14, 0), armR=(6, 14, 0), ellL=6, ellR=6), ""), (19, G(), ""))((z - 31) / 19)
    q = (z - 9) / 7; i = int(q); u = q - i; s = 1 if i % 2 == 0 else -1
    ab = min(u / .16, 1); auf = max(0, (u - .45) / .55)
    a, b = {**RUHE, **stampf(1 - ab, ab, s)}, {**RUHE, **stampf(1, 0, -s)}
    h = weich(a, b, auf) if i < 2 else a
    h["kopf"] = (-6, 0, 26 * math.sin(z * 1.35)); h["armL"] = (20 + 60 * auf, 34, 0); h["armR"] = (20 + 60 * auf, 34, 0); return h


# Schlummermond: gähnt, plumpst auf den Mond wie auf ein Kissen und nickt ein. Bild 16 ist der Aufprall, bei Bild 42 heilt er.
KISSEN = dict(armL=(112, -14, 0), ellL=122, armR=(104, -14, 0), ellR=122)
SCHLAF = dict(lage=(0, .08, -.56), dreh=(8, 12, 0), bauch=(10, 0, 0), brust=(10, 4, 0), kopf=(14, 22, 0), fussL=(.20, .60, .10, -30), fussR=(.20, .52, .08, -30), braue=-14, lid=ZU, mund=.12, **KISSEN)
sturz = folge(66, (0, FLUG(), ""),
    (8, FLUG(lage=(0, .04, .06), dreh=(-14, 0, 0), brust=(-14, 0, 0), kopf=(-24, 0, 0), armL=(164, 40, 0), ellL=30, armR=(130, 60, 0), ellR=70, fussL=(.12, .10, .24, 30, 1), fussR=(.12, -.04, .20, 36, 1), braue=-16, lid=52, mund=1.1), "aus"),
    (11, FLUG(**{**SCHLAF, "lage": (0, .08, 0), "fussL": (.18, .44, .44, 0, 1), "fussR": (.18, .38, .42, 0, 1)}), ""), (16, FLUG(**{**SCHLAF, "lage": (0, .08, 0), "fussL": (.18, .44, .44, 0, 1), "fussR": (.18, .38, .42, 0, 1)}), ""),
    (18, G(**{**SCHLAF, "lage": (0, .08, -.66)}), "zu"), (24, G(**SCHLAF), "aus"), (34, G(**{**SCHLAF, "lage": (0, .08, -.59), "kopf": (18, 24, 0)}), ""), (44, G(**SCHLAF), ""),
    (53, G(lage=(0, .02, -.16), dreh=(-10, 0, 0), brust=(-14, 0, 0), kopf=(-22, 0, 0), armL=(168, 30, 0), ellL=8, armR=(168, 30, 0), ellR=8, fussL=(.12, .10, 0, 0), fussR=(.12, -.10, 0, 0), **FROH), "aus"), (66, G(), ""))


def ohren(z_, **x):
    """Hände auf die Ohren, Augen zugekniffen. z_: Höhe der Hüfte in Tildas Maßen."""
    h = G(**{**dict(lage=(0, .02, z_), dreh=(6, 0, -6), bauch=(4, 0, 0), brust=(4, 0, 2), hals=(0, 0, 0), kopf=(4, 0, 2), schulter=.22, lehn=-1.6, braue=26, lid=ZU, mund=.1), **x})
    y = .020 + math.sin(math.radians(h["dreh"][0] + h["bauch"][0] + h["brust"][0])) * .16
    h["greifL"] = h["greifR"] = (.345, y, .655 + h["lage"][2] * LAGE)
    return h


def schild(t):
    a = SIN(t); return ohren(-.24 - .015 * a, kopf=(8 + 2 * a, 2 * SIN(2 * t), 2), fussL=(.12, .08, 0, 0), fussR=(.12, -.08, 0, 0))


def wut(z, takt=6):
    """Ohren zu, stampfen und brüllen."""
    q = z / takt; i = int(q); u = q - i; s = 1 if i % 2 == 0 else -1; hub = math.sin(math.pi * u) ** 1.4
    h = ohren(-.14 - .12 * (1 - hub), dreh=(8, 7 * s * hub, 5 * s), kopf=(-16 + 8 * hub, -6 * s * hub, 10 * math.sin(z * .9)), braue=28, lid=ZU, mund=1.25, fussL=(.14, .06, 0, 0), fussR=(.14, -.02, 0, 0))
    h["fussL" if s > 0 else "fussR"] = (.14, .10, .55 * hub, -8 * hub); return h


def zielen(t):
    """Läuft im Kreis, solange sie zielt: brüllt und stampft, ein Auge blinzelt zum Mond hinauf."""
    h = wut(t * 24, 6); h["lid"] = 40; h["kopf"] = (-24, h["kopf"][1], h["kopf"][2]); return h


def super_(t):
    """Mondsturz: Ohren zu und brüllen, weit ins Hohlkreuz mit den Armen zum Mond, dann alles nach vorn auf den Boden."""
    z = t * 71
    if z < 20: return weich({**RUHE, **G(), "greifL": None, "greifR": None}, {**RUHE, **wut(z)}, z / 5)
    BOGEN = G(lage=(0, -.16, -.12), dreh=(-26, 0, 0), bauch=(-22, 0, 0), brust=(-28, 0, 0), hals=(-6, 0, 0), kopf=(-26, 0, 0), armL=(176, 30, 0), ellL=4, armR=(176, 30, 0), ellR=4, schulter=.12, fussL=(.16, .10, 0, 0), fussR=(.16, -.10, 0, 0), braue=-10, lid=0, mund=.7)
    WURF = G(lage=(0, .14, -.46), dreh=(50, 0, 0), bauch=(20, 0, 0), brust=(16, 0, 0), hals=(-6, 0, 0), kopf=(-34, 0, 0), armL=(70, 14, 0), ellL=2, armR=(70, 14, 0), ellR=2, fussL=(.18, .14, 0, 0), fussR=(.18, -.10, 0, 14), **SCHREI)
    return folge(51, (0, {**wut(20), "greifL": None, "greifR": None, "armL": (150, 30, 0), "armR": (150, 30, 0), "ellL": 110, "ellR": 110, "lehn": 0}, ""), (9, BOGEN, "aus"), (18, {**BOGEN, "lage": (0, -.20, -.10), "brust": (-32, 0, 0), "kopf": (-30, 0, 0)}, ""), (24, WURF, "zu"),
                 (36, {**WURF, "dreh": (60, 0, 0), "mund": .6}, ""), (51, G(), ""))((z - 20) / 51)


def getroffen(t): return {**B.getroffen(t), "braue": -24, "lid": 40, "mund": 1}
def taumeln(t): return {**_taumeln(t), "braue": -24, "lid": 30, "mund": 1.1}
_taumeln = B.taumeln
def liegen(t): return {**B.liegen(t), "braue": -22}


def sieg(t):
    """Hopst im Kreis und klatscht."""
    u = (t * 4) % 1; hop = math.sin(math.pi * u); k = abs(SIN(2 * t))
    return G(lage=(0, 0, -.20 + .50 * hop), dreh=(-4, 6 * SIN(2 * t), 360 * t - 20), kreis=360 * t, brust=(-6, 0, 0), kopf=(-12, 7 * SIN(2 * t, .2), 0), armL=(120, 6 + 46 * k, 0), ellL=30, armR=(120, 6 + 46 * k, 0), ellR=30,
             fussL=(.12, .06, .40 * hop, 24 * hop), fussR=(.12, -.06, .40 * hop, 24 * hop), **FROH)


def benommen(t): return {**B.benommen(t), "lage": (.12 * SIN(t), .06 * COS(t), -.16), "mund": .4}


KAMPF = (("leicht", leicht, 16), ("nach", nach, 20), ("seite", seite, 25), ("hoch", hoch, 23), ("tief", tief, 21), ("lauf", lauf, 32), ("lneutral", kreisel, 25), ("lvorn", lvorn, 24), ("lhinten", lhinten, 25), ("lhoch", lhoch, 23), ("ltief", ltief, 30),
         ("wseite", wseite, 43), ("whoch", whoch, 45), ("wtief", wtief, 41), ("getroffen", getroffen, 20), ("liegen", liegen, 26))
SPEZIAL = (("sturz", sturz, 66), ("super", super_, 71), ("sstand", sstand, 35), ("sseite", sseite, 57), ("shoch", shoch, 36), ("stief", stief, 50))
ABWEHR = B.ABWEHR[:-4] + wuerfe.fuer("adnaya", folge, G, B.HALT, B.WUT)
ABWEHR_KREIS = (("schild", schild, 60), ("halten", B.halten, 40), ("gehalten", B.gehalten, 18), ("benommen", benommen, 54), ("zielen", zielen, 24))
TRIFFT = {**B.TRIFFT, **dict(super=44, leicht=5, nach=5, seite=9, hoch=7, tief=6, lauf=9, lneutral=9, lvorn=9, lhinten=8, lhoch=7, ltief=16, sturz=24, wseite=17, whoch=16, wtief=14, sstand=14, sseite=13, shoch=13, stief=12, schild=2)}
auf_klein = lambda l: tuple((n, (lambda f: lambda t: klein(f(t)))(f), *r) for n, f, *r in l)
KAMPF, SPEZIAL, ABWEHR, ABWEHR_KREIS = map(auf_klein, (KAMPF, SPEZIAL, ABWEHR, ABWEHR_KREIS))
ALLE = auf_klein((("stehen", stehen, 120, True), ("gehen", gehen, 24, True), ("rennen", rennen, 16, True), ("absprung", absprung, 5, False), ("steigen", steigen, 12, True), ("gipfel", gipfel, 12, True), ("fallen", fallen, 14, True), ("landen", landen, 20, False),
        ("salto", salto, 16, False), ("wenden", wenden, 4, True), ("haengen", haengen, 60, True), ("hochziehen", B.hochziehen, 17, False), ("taumeln", taumeln, 24, True), ("sieg", sieg, 80, True))) \
    + tuple((n, f, d, False) for n, f, d in KAMPF + ABWEHR + SPEZIAL) + tuple((n, f, d, True) for n, f, d in ABWEHR_KREIS)
for n in ("ALLE", "KAMPF", "ABWEHR", "ABWEHR_KREIS", "SPEZIAL", "TRIFFT"): setattr(B, n, globals()[n])
_je_name = {n: f for n, f, *_ in ALLE}
B.taumeln, B.sieg = _je_name["taumeln"], _je_name["sieg"]
# Prüfkamera näher heran
_kamera = B.kamera
B.kamera = lambda auge, ziel, brenn: _kamera(auge, (ziel[0], ziel[1] * .6, .42 + max(0, ziel[2] - 1.0) * .9), brenn * 1.75)
B.HAELT_IN = None
alle, pruefen_kampf = B.alle, B.pruefen_kampf
def pruefen(ar): B.pruefen(ar, "adnaya")
