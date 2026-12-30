"""Sojinas Arena: Burgruine im Märchenwald. Burghof auf zwei Felsen, Turmrest, Torbogen, Rosengarten, Klostergiebel, Glockenturm, fernes Schloss, Tannen
und alles, was nur nachts erscheint (Brücke, Balkon, Wehrgang, Mauerstücke, Hände). Aufruf: python blender/burgruine.py [bilder]

Blender: X nach rechts, Z nach oben, -Y zur Kamera, gekämpft wird bei y = 0. Maße der Flächen stehen in src/regeln/arena.ts und burg.ts.
Vorbilder: Tintern Abbey (großes Giebelfenster), Heisterbach (gestufte Bögen), Raglan (Zinnen auf Kragsteinen), Hohenzollern (Türme auf bewaldetem Berg).
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(21)
STEIN = [farbe(h) for h in ("#a39a86", "#958c7b", "#b0a58d", "#878274", "#9c8f78", "#8a8a80")]
DUNKEL, FUGE, FELS, FELS2 = farbe("#4f4c49"), farbe("#5d584f"), farbe("#6d675f"), farbe("#4c4a4c")
MOOS, MOOS2, GRAS, GRAS2 = farbe("#5b7434"), farbe("#7d9440"), farbe("#4f7a33"), farbe("#86a645")
EFEU, EFEU2 = farbe("#2f5a2c"), farbe("#5c8a38")
TANNE, TANNE2, RINDE = farbe("#1d4032"), farbe("#35614a"), farbe("#4a3527")
SCHIEFER, SCHIEFER2, HOLZ, EISEN = farbe("#4b5770"), farbe("#36405a"), farbe("#6b4a30"), farbe("#2b2f38")
ROSE, ROSE2, KNOSPE, DORN = farbe("#c41f3a"), farbe("#ef5a6c"), farbe("#6f8f63"), farbe("#3b4a26")
BLAU, BLAU2, HELL, GOLD = farbe("#2f7dff"), farbe("#7cc4ff"), farbe("#d8f1ff"), farbe("#d9a441")
WARM = farbe("#ffc064")
BRONZE = farbe("#8d6a35")
WEISS_ = farbe("#e8e0cc")


def ton(c, s=.12):
    k = 1 + R.uniform(-s, s)
    return tuple(min(1, x * k) for x in c)


def stein(): return ton(R.choice(STEIN), .13)


def dreh_y(w): return Matrix.Rotation(w, 3, "Y")


def quader(F, m, g, c, dreh=None, fase=.035, wackel=.012, mat=MATT):
    if fase: F.kasten(m, g, c, fase, mat, dreh=dreh, wackel=wackel, rnd=R); return
    # Weit hinten reichen acht Ecken, die Rückseite sieht nie jemand
    M = Vector(m); q = dreh or Matrix.Identity(3); w = lambda: R.uniform(-wackel, wackel)
    F.teil([M + q @ Vector((sx * g[0] / 2 + w(), sy * g[1] / 2 + w(), sz * g[2] / 2 + w())) for sz in (-1, 1) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))],
           [(0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], c, mat)


def wand(F, x0, x1, y, z0, z1, dick=.7, oben=None, loch=None, h=.42, b=.78, moos=.0, fein=True):
    """Mauer aus versetzten Quadern. `oben(x)` ist die zerfallene Oberkante, `loch(x, z)` spart Fenster aus."""
    z, i = z0, 0
    while z < z1 - .05:
        hh = min(h * R.uniform(.88, 1.12), z1 - z); x = x0 - (b * .5 if i % 2 else 0)
        while x < x1 - .02:
            bb = b * R.uniform(.75, 1.3); a, e = max(x, x0), min(x + bb, x1); x += bb
            m = (a + e) / 2
            if e - a < .12 or (oben and z + hh * .6 > oben(m) + R.uniform(-.12, .12)) or (loch and loch(m, z + hh / 2)): continue
            c = stein()
            if R.random() < moos: c = misch(c, MOOS, R.uniform(.35, .75))
            c = misch(c, FUGE, .25 if R.random() < .15 else 0)
            quader(F, (m, y + R.uniform(-.03, .03), z + hh / 2), (e - a - .02, dick, hh - .02), c, fase=.04 if fein else 0, wackel=.018)
        z += hh; i += 1


def offen(F, p, fl, c, mat=MATT):
    """Dünne Fläche ohne Rückseite, muss zur Kamera (-Y) zeigen."""
    n = len(F.p); F.p += [Vector(q) for q in p]; F.c += [c] * len(p) if isinstance(c, tuple) else c; F.m += [mat] * len(p); F.w += [{}] * len(p)
    for f in fl:
        q = [Vector(p[i]) for i in f]; nor = (q[1] - q[0]).cross(q[2] - q[0]); F.f.append(tuple(n + i for i in (f if nor.y <= 0 else reversed(f))))


def blatt(F, o, g, c, fein=False):
    """Ein einfaches Efeublatt."""
    x, y, z = o; w = R.uniform(-.7, .7); s, k = math.sin(w) * g, math.cos(w) * g
    if fein:  # fünf Lappen wie echter Efeu, die Adern bleiben hell
        q = [(0, .32), (-.50, .58), (-.66, .05), (-.30, -.16), (0, -1.0), (.30, -.16), (.66, .05), (.50, .58)]
        p = [(x, y - .05, z)] + [(x + (u * k + v * s) * 1.1, y - (.0 if i % 2 else .03), z + (v * k - u * s) * 1.1) for i, (u, v) in enumerate(q)]
        offen(F, p, [(0, 1, 2, 3), (0, 3, 4, 5), (0, 5, 6, 7), (0, 7, 8, 1)], [ton(misch(c, EFEU2, .5), .1)] + [ton(misch(c, EFEU, .35), .1)] * 8); return
    p = [(x, y, z + g * .5), (x - k * .6, y - .05, z + s * .3), (x - s * .5, y - .02, z - g * .75), (x + k * .6, y - .05, z - s * .3)]
    offen(F, p, [(0, 1, 2, 3)], c)


def efeu(F, x, y, z, lang, breit=.5, dicht=16):
    """Hängender oder kletternder Efeu von (x, z) abwärts: ein paar Ranken, daran erst dunkle große, zuletzt helle kleine Blätter."""
    ranken = []
    for k in range(2 if lang < 1.6 else 3):
        a = x + (k - 1) * breit * .45 + R.uniform(-.08, .08); ph = R.uniform(0, 6); L = lang * R.uniform(.7, 1.05)
        ranken.append(lambda t, a=a, ph=ph, L=L: (a + math.sin(ph + t * 5) * breit * .30 * (1 - t * .4), z - t * L))
        q = [ranken[-1](.08 + .92 * i / 5) for i in range(6)]; F.schlauch([(u, y - .03, v) for u, v in q], [.022, .02, .017, .014, .010, .004], misch(RINDE, EFEU, .35), 4)
    for i in range(int(lang * dicht)):
        t = R.random() ** .8; u, v = R.choice(ranken)(t); w = breit * (.55 - t * .40); jung = min(1, t * .7 + R.random() * .45)
        blatt(F, (u + R.uniform(-w, w), y - R.uniform(.02, .06) - .07 * jung, v), .20 - .12 * jung + R.uniform(-.02, .03), ton(misch(EFEU, EFEU2, jung ** 1.3), .15), True)


def gras(F, x, y, z, n=5, g=.22):
    for _ in range(n + 2):
        a = x + R.uniform(-.17, .17); q = y + R.uniform(-.12, .12); s = R.uniform(-.14, .14); h = g * R.uniform(.55, 1.5); c = misch(GRAS, GRAS2, R.random()); u = ton(misch(GRAS, EFEU, .4))
        offen(F, [(a - .024, q, z), (a + .024, q, z), (a + s * .35 + .017, q - .02, z + h * .6), (a + s * .35 - .017, q - .02, z + h * .6), (a + s, q - .05, z + h)], [(0, 1, 2, 3), (3, 2, 4)], [u, u, ton(misch(u, c, .6)), ton(misch(u, c, .6)), ton(misch(c, GRAS2, .5))])


def wiesenblume(F, x, y, z):
    """Gänseblümchen, Butterblume oder Glockenblume, jede nur ein paar Dreiecke."""
    h = R.uniform(.13, .27); s = R.uniform(-.05, .05); c, m, g = R.choice(((farbe("#fff6e2"), farbe("#f2b32c"), .055), (farbe("#ffd23c"), farbe("#e08a1c"), .045), (farbe("#e58ad0"), farbe("#fff0c0"), .05), (farbe("#fff6e2"), farbe("#f2b32c"), .06)))
    offen(F, [(x - .008, y, z), (x + .008, y, z), (x + s, y - .01, z + h)], [(0, 1, 2)], GRAS)
    p = [(x + s, y - .05, z + h)] + [(x + s + math.cos(.6283 * j) * g * (1.25 if j % 2 else .5), y - .03, z + h + math.sin(.6283 * j) * g * (1.25 if j % 2 else .5)) for j in range(10)]
    offen(F, p, [(0, 1 + j, 1 + (j + 1) % 10) for j in range(10)], [m] + [c] * 10)


def felsen(F, x0, x1, y0, y1, z0, z1, n=17, seg=30, schmal=.55):
    """Klippe: unregelmäßige Ringe, nach unten schmaler und zerklüftet."""
    ph = [R.uniform(0, 6.28) for _ in range(6)]; ringe, farb = [], []
    for i in range(n + 1):
        t = i / n; z = z0 + (z1 - z0) * t; k = 1 - (1 - schmal) * t ** 1.3; ring = []
        stufe = .07 * (1 if i % 3 == 0 else -.6 if i % 3 == 1 else .1) + .05 * math.sin(t * 19 + ph[0])
        for j in range(seg):
            a = 6.2832 * j / seg; e = .42
            cx = math.copysign(abs(math.cos(a)) ** e, math.cos(a)); cy = math.copysign(abs(math.sin(a)) ** e, math.sin(a))
            w = 1 + (.10 * math.sin(a * 5 + ph[1] + t * 3) + .07 * math.sin(a * 9 + ph[2] - t * 7) + stufe + R.uniform(-.055, .055)) * min(1, t * 4)
            p = ((x0 + x1) / 2 + cx * (x1 - x0) / 2 * k * w, (y0 + y1) / 2 + cy * (y1 - y0) / 2 * k * w, z + R.uniform(-.12, .12) * min(1, t * 5))
            ring.append(p); farb.append(ton(misch(misch(FELS, FELS2, t), MOOS, max(0, .5 - t * 2.2) * R.random()), .16))
        ringe.append(ring)
    F.ringe(ringe, farb)


def spitzbogen(F, x, y, z, weite, hoch, dick=.42, tief=.8, n=7, col=None):
    """Zwei Bögen aus Keilsteinen, die sich oben treffen. z ist der Kämpfer, hoch der Stich."""
    w = weite / 2; r = (w * w + hoch * hoch) / (2 * w)
    for s in (-1, 1):
        mx = x - s * (r - w)
        a1 = math.asin(min(1, hoch / r))
        for i in range(n):
            a = a1 * (i + .5) / n; rr = r + dick / 2
            quader(F, (mx + s * math.cos(a) * rr, y, z + math.sin(a) * rr), (dick, tief, a1 * r / n * 1.12), col or stein(), dreh_y(-s * a), .03)
    quader(F, (x, y - .03, z + hoch + dick * .55), (dick * .8, tief + .08, dick * 1.1), stein(), None, .04)


def im_bogen(x, z, mx, z0, weite, hoch, unten):
    """Liegt der Punkt in einem Spitzbogenfenster?"""
    w = weite / 2; d = abs(x - mx)
    if z < unten or d > w: return False
    if z <= z0: return True
    r = (w * w + hoch * hoch) / (2 * w); return (d + r - w) ** 2 + (z - z0) ** 2 < r * r


def zinnen(F, x0, x1, y, z, b=.55, h=.6, tief=.4, kaputt=0.0):
    n = max(1, int((x1 - x0) / (b * 1.7))); s = (x1 - x0) / n
    for i in range(n):
        if R.random() < kaputt: continue
        quader(F, (x0 + s * (i + .5), y, z + h / 2), (b, tief, h), stein()); quader(F, (x0 + s * (i + .5), y, z + h + .05), (b + .1, tief + .1, .1), stein(), fase=.03)


def kragsteine(F, x0, x1, y, z, n):
    for i in range(n):
        x = x0 + (x1 - x0) * (i + .5) / n
        quader(F, (x, y, z - .14), (.24, .5, .28), stein()); quader(F, (x, y + .1, z - .38), (.2, .32, .24), stein())


def platten(F, x0, x1, y0, y1, z, b=.95, dick=.24, moos=.25, rand=.06):
    y = y0
    while y < y1 - .1:
        t = min(R.uniform(.7, 1.05), y1 - y); x = x0 + R.uniform(-.4, 0)
        while x < x1 - .02:
            bb = b * R.uniform(.7, 1.35); a, e = max(x, x0), min(x + bb, x1); x += bb
            if e - a < .1: continue
            c = stein()
            if R.random() < moos: c = misch(c, MOOS2 if R.random() < .4 else MOOS, R.uniform(.3, .8))
            quader(F, ((a + e) / 2, y + t / 2, z - dick / 2 - R.uniform(0, .012)), (e - a - .025, t - .025, dick), c, fase=.03, wackel=0)
        y += t


# ---------------------------------------------------------------- Burghof
def hof(s):
    F = Form(); a, b = (-7.6, -1.7) if s < 0 else (1.7, 7.6)
    platten(F, a, b, -1.75, 4.2, 0)
    F.kasten(((a + b) / 2, 1.25, -.32), (b - a - .1, 5.8, .3), FUGE)
    # Zur Schlucht hin bricht die Mauer schräg ab
    wand(F, a + .06, b - .06, -1.55, -2.7, -.24, .5, moos=.3, oben=None, loch=lambda x, z: z < -1.2 - .9 * math.sin(x * 2.1 + 1) ** 2 - .5 * R.random())
    felsen(F, a + .05, b - .05, -1.45, 4.6, -.5, -13)
    innen = b if s < 0 else a
    for i in range(6): quader(F, (innen + s * R.uniform(.0, .3), R.uniform(-1.4, 1.5), -.5 - i * .42), (R.uniform(.4, .8), R.uniform(.5, .9), .4), stein(), wackel=.05)
    for x, l, w in ((a + .5, 1.9, .45), (a + 2.1, 1.1, .5), (a + 3.4, 2.3, .4), (b - 1.6, 1.6, .5), (b - 1.0, 2.2, .3)): efeu(F, x, -1.83, -.02, l, w)
    for i in range(46): gras(F, R.uniform(a + .1, b - .1), R.choice((R.uniform(-1.72, -1.55), R.uniform(1.4, 4))), 0, 5, .2)
    for i in range(26): wiesenblume(F, R.uniform(a + .1, b - .1), R.choice((R.uniform(-1.72, -1.5), R.uniform(1.4, 3.6))), 0)
    # Trümmer im hinteren Teil des Hofs
    for i in range(12): quader(F, (R.uniform(a + .6, b - .6), R.uniform(2.6, 4), .16), (R.uniform(.35, .7), R.uniform(.35, .6), .34), misch(stein(), MOOS, R.uniform(0, .5)), Matrix.Rotation(R.uniform(0, 3), 3, "Z") @ dreh_y(R.uniform(-.3, .3)), wackel=.04)
    # Rückwand mit Spitzbogenfenstern, zur Schlucht hin zerfallen
    fen = [(a + 1.0 + i * 1.95) for i in range(3)]
    hoch = lambda x: 3.6 + .5 * math.sin(x * 1.7) - 2.9 * max(0, 1 - abs(x - innen) / 2.6)
    wand(F, a + .1, b - .1, 4.35, 0, 4.4, .6, oben=hoch, loch=lambda x, z: any(im_bogen(x, z, f, 1.9, 1.0, .8, .9) for f in fen), moos=.12, h=.38, b=.62)
    for f in fen:
        if hoch(f) > 3.1: spitzbogen(F, f, 4.2, 1.9, .95, .8, .2, .5, 5); F.schlauch([(f, 4.2, .9), (f, 4.2, 2.5)], .05, stein(), 6)
    for f in fen:
        if hoch(f + .9) > 2.6: efeu(F, f + .9, 4.0, hoch(f + .9), 1.8, .45, 18)
    return F


def turmrest():
    F = Form(); mx, my, r = -5.65, 4.4, 2.35
    z, i = -.1, 0
    while z < 9.4:
        hh = R.uniform(.38, .5); n = 22
        for j in range(n):
            w = 6.2832 * (j + (.5 if i % 2 else 0)) / n; vorn = -math.sin(w)
            if vorn < -.75: continue
            # Schräg abgebrochen, links hoch, rechts tief
            if z > 5.2 - 3.9 * math.cos(w) + R.uniform(-.3, .3): continue
            x, y = mx + math.cos(w) * r, my + math.sin(w) * r
            if vorn > .75 and abs(x - mx - .3) < .3 and (4.4 < z < 5.6): continue
            quader(F, (x, y, z + hh / 2), (.6, 6.2832 * r / n - .02, hh - .02), misch(stein(), MOOS, .5 if R.random() < .15 else 0), Matrix.Rotation(w, 3, "Z"), .04, .02)
        z += hh; i += 1
    F.schlauch([(mx, my, -.1), (mx, my, 1.0)], 2.05, DUNKEL, 16)
    platten(F, -7.0, -4.3, -.95, 2.3, 2.9, .85, .26, .35); kragsteine(F, -6.95, -4.35, -.5, 2.66, 5)
    quader(F, (-5.65, 1.1, 2.55), (2.5, 2.2, .2), DUNKEL)
    for x in (-6.75, -4.55): quader(F, (x, 1.5, 1.2), (.42, .5, 2.7), stein(), wackel=.03); quader(F, (x, 1.5, 2.5), (.6, .66, .2), stein())
    spitzbogen(F, -5.65, 1.5, 1.45, 1.8, .9, .24, .45, 6)
    for x, l in ((-6.8, 1.5), (-5.9, .8), (-4.6, 1.8)): efeu(F, x, -1.0, 2.86, l, .35)
    efeu(F, -7.2, 2.6, 8.2, 5.2, .8, 22)
    for _ in range(12): gras(F, R.uniform(-6.9, -4.4), R.uniform(.6, 2.1), 2.9, 5, .2)
    for _ in range(9): wiesenblume(F, R.uniform(-6.9, -4.4), R.uniform(-.9, 2.0), 2.9)
    return F


def torbogen():
    F = Form(); platten(F, 4.3, 7.0, -.95, 1.9, 2.9, .85, .26, .3); kragsteine(F, 4.35, 6.95, -.5, 2.66, 5); quader(F, (5.65, .6, 2.55), (2.5, 2.3, .2), DUNKEL)
    for x in (4.5, 6.8):
        for i in range(6): quader(F, (x + R.uniform(-.03, .03), 1.5, .22 + i * .43), (.62, .9, .42), stein(), wackel=.02)
    spitzbogen(F, 5.65, 1.5, 1.0, 1.75, 1.25, .3, .8, 7)
    zinnen(F, 4.35, 6.95, 1.95, 2.9, .5, .55, .35, .15)
    # Zerbrochene Rundtürmchen auf Kragsteinen links und rechts dahinter
    for x, h in ((3.9, 3.9), (7.4, 6.2)):
        z = 0
        while z < h:
            hh = .45
            for j in range(12):
                w = 6.2832 * (j + (z % .9 > .4) * .5) / 12
                if math.sin(w) > .4 or (z > h - 1.1 and R.random() < .45): continue
                quader(F, (x + math.cos(w) * .78, 3.4 + math.sin(w) * .78, z + .22), (.36, .42, .43), stein(), Matrix.Rotation(w, 3, "Z"), .03)
            z += hh
        F.schlauch([(x, 3.4, 0), (x, 3.4, h - 1.2)], .68, DUNKEL, 12); efeu(F, x - .2, 2.55, h - .8, h * .6, .5, 18)
    wasserspeier(F, (7.9, 2.7, 4.9), -.6, .85); wasserspeier(F, (3.3, 2.7, 3.0), math.pi + .6, .7)
    for x, l in ((4.5, 1.6), (5.5, .7), (6.8, 2.0)): efeu(F, x, -1.0, 2.86, l, .35)
    return F


# ---------------------------------------------------------------- Rosengarten
def rosenfels():
    F = Form(); platten(F, 8.5, 11.7, -1.3, 2.6, -1.3, .8, .3, .6); felsen(F, 8.45, 11.75, -1.35, 3.0, -1.55, -13, 15, 24, .35)
    for x, l in ((8.8, 1.4), (10.2, 1.9), (11.4, 1.2)): efeu(F, x, -1.45, -1.35, l, .5)
    return F


def rosen(auf):
    F = Form()
    for i in range(26):
        x0, y0 = R.uniform(8.7, 11.5), R.uniform(-1.0, 1.9); h = R.uniform(.45, .8); d = R.uniform(-.6, .6)
        p = [(x0 + d * t, y0, -1.3 + h * 4 * t * (1 - t) * (1 if auf else .75)) for t in (0, .25, .5, .75, 1)]
        F.schlauch(p, [.035, .03, .028, .022, .014], DORN, 5)
        if auf:
            for t in (.2, .35, .5, .65, .8): x = x0 + d * t; z = -1.3 + h * 4 * t * (1 - t); q = R.uniform(-1, 1); F.schlauch([(x, y0, z), (x + q * .06, y0 - .05, z + .12)], [.018, .002], farbe("#8d7a4a"), 4)
        for _ in range(7): t = R.random(); blatt(F, (x0 + d * t, y0 - .04, -1.3 + h * 4 * t * (1 - t)), R.uniform(.07, .13), ton(misch(EFEU, MOOS2, R.random() * .6)))
    for i in range(30):
        x, y, z = R.uniform(8.65, 11.55), R.uniform(-1.15, 1.6), -1.3 + R.uniform(.28, .75)
        if auf:
            g = R.uniform(.11, .17); F.kugel((x, y, z), g * .55, ROSE, 7, 5)
            for k, (n, q) in enumerate(((5, 1.25), (4, .85))):
                for j in range(n):
                    w = 6.2832 * (j + k * .5) / n; dx, dz = math.cos(w), math.sin(w); c = ton(misch(ROSE2, ROSE, k * .6 + R.random() * .3)); s = g * q; u = y - .06 - k * .05
                    offen(F, [(x, u + .02, z), (x + (dx - dz * .55) * s * .75, u - .05, z + (dz + dx * .55) * s * .75), (x + dx * s * 1.1, u, z + dz * s * 1.1), (x + (dx + dz * .55) * s * .75, u - .05, z + (dz - dx * .55) * s * .75)], [(0, 1, 2, 3)], [misch(c, ROSE, .7), c, c, c])
        else: F.schlauch([(x, y, z - .15), (x, y, z - .08), (x, y, z + .02), (x, y, z + .1)], [.02, .06, .05, .004], [KNOSPE, KNOSPE, ton(farbe("#7a3550")), farbe("#7a3550")], 6)
    return F


# ---------------------------------------------------------------- Hintergrund
def giebel():
    """Der große Klostergiebel hinter der Schlucht, nach dem Vorbild von Tintern: Man sieht durch das Fenster in den Himmel."""
    F = Form(); y = 0
    oben = lambda x: 15.2 - abs(x) * 1.55 if -3.9 < x < 2.6 else 7.4 + 1.2 * math.sin(x * 2.6) - (abs(x) - 3) * 1.25
    loch = lambda x, z: im_bogen(x, z, 0, 5.2, 5.2, 4.6, .8) or (x * x + (z - 11.6) ** 2 < .62)
    felsen(F, -6.2, 6.0, -1.9, 3.2, -1.1, -15, 13, 26, .5); efeu(F, -3, -2.2, -1.2, 4, 1.2, 14); efeu(F, 2.6, -2.2, -1.2, 5, 1.0, 14)
    for i in range(16): quader(F, (R.uniform(2.2, 5.4), R.uniform(-1.8, -.6), -1.1 + R.uniform(.1, .5)), (R.uniform(.5, 1), R.uniform(.5, .9), .5), misch(stein(), MOOS, R.uniform(0, .6)), Matrix.Rotation(R.uniform(0, 3), 3, 'Z'), .04, .05)
    wand(F, -5.0, 4.6, y, -1.3, 15, .9, oben=oben, loch=loch, h=.52, b=.95, moos=.06, fein=False)
    spitzbogen(F, 0, y - .1, 5.2, 5.2, 4.6, .42, 1.15, 13)
    c = ton(STEIN[2]); s = .085
    for x in (-1.3, 0, 1.3): F.schlauch([(x, y, .8), (x, y, 5.4 if x else 6.0)], s * 1.2, c, 6)
    for x in (-1.95, -.65, .65, 1.95):
        F.schlauch([(x - .65, y, 5.0), (x - .5, y, 5.6), (x, y, 6.15), (x + .5, y, 5.6), (x + .65, y, 5.0)], s, c, 6)
    for m, r in (((0, 7.65), 1.25), ((-1.35, 6.75), .42), ((1.35, 6.75), .42)):
        F.schlauch([(m[0] + math.cos(6.2832 * i / 20) * r, y, m[1] + math.sin(6.2832 * i / 20) * r) for i in range(21)], s * 1.1, c, 6)
    for i in range(6): w = i * 1.0472; F.schlauch([(math.cos(6.2832 * j / 12) * .4 + math.cos(w) * .74, y, 7.65 + math.sin(6.2832 * j / 12) * .4 + math.sin(w) * .74) for j in range(13)], s * .8, c, 5)
    # Ein paar Scherben Buntglas sind noch im Maßwerk
    glas = lambda mx, mz, r, a0, a1, f: offen(F, [(mx, y + .02, mz)] + [(mx + math.cos(a0 + (a1 - a0) * i / 5) * r, y + .02, mz + math.sin(a0 + (a1 - a0) * i / 5) * r) for i in range(6)], [(0, i + 1, i + 2) for i in range(5)], [misch(f, WEISS_, .25)] + [ton(f, .2) for _ in range(6)], LICHT)
    ROT_, BLAU_, BERN, GRUEN = farbe("#8f1f2c"), farbe("#234f96"), farbe("#b9762a"), farbe("#2f7053")
    for i, (f, a, b) in enumerate(((BLAU_, .2, 4.4), (ROT_, 1.6, 6.9), (BERN, 0, 6.2832), (BLAU_, 2.6, 5.2), (None, 0, 0), (GRUEN, 3.0, 7.4))):
        w = i * 1.0472
        if f: glas(math.cos(w) * .74, 7.65 + math.sin(w) * .74, .37, a, b, f)
    glas(0, 7.65, .33, .4, 5.0, ROT_); glas(-1.35, 6.75, .38, 1.2, 5.6, BERN); glas(1.35, 6.75, .38, 3.4, 6.6, BLAU_)
    for x, h, f in ((-1.95, 1.0, GRUEN), (-.65, .8, BERN), (.65, 1.05, ROT_)): offen(F, [(x - .60, y + .02, 5.05), (x - .1, y + .02, 6.0 - h * .7), (x + .55, y + .02, 5.15), (x + .46, y + .02, 5.6), (x, y + .02, 6.08), (x - .46, y + .02, 5.6)], [(1, 2, 3, 4), (0, 1, 4, 5)], [ton(f, .2) for _ in range(6)], LICHT)
    for x, h in ((-4.5, 10.5), (4.4, 5.6)):
        for i in range(round((h + 1.3) / .55)): quader(F, (x, y - .35, -1.3 + (i + .5) * (h + 1.3) / round((h + 1.3) / .55)), (.95, 1.5, .56), stein(), fase=0, wackel=.03)
        F.ringe([[(x + sx * .5, y - .35 + sy * .7, h - .1) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(x + sx * .03, y - .35 + sy * .03, h + 1.9) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]], [stein(), stein()])
    for x, z, l, b in ((-4.5, 9.4, 7, .7), (-3.6, 9, 4.5, .7), (3.4, 9.2, 3.6, .6), (4.4, 5.2, 5, .7)):
        for i in range(int(l * 16)): t = R.random(); blatt(F, (x + R.uniform(-b, b) * (1 - t * .5), y - 1.15 if abs(x) > 4 else y - .55, z - t * l), R.uniform(.2, .36), ton(misch(EFEU, EFEU2, R.random())))
    return F


def uhrturm():
    F = Form(); b = 1.75
    for s, dx, dy in ((0, 0, -b), (1, b, 0), (2, -b, 0)):
        G = Form(); wand(G, -b, b, 0, -8, 12.5, .5, h=.5, b=.8, moos=.08, fein=False, loch=lambda x, z: im_bogen(x, z, 0, 10.6, 1.7, 1.0, 9.4) or im_bogen(x, z, 0, 3.4, .5, .5, 2.4))
        w = 0 if s == 0 else math.pi / 2
        F.teil([(dx + q.x * math.cos(w) - q.y * math.sin(w), dy + q.x * math.sin(w) + q.y * math.cos(w), q.z) for q in G.p], G.f, G.c)
    spitzbogen(F, 0, -b - .1, 10.6, 1.7, 1.0, .24, .6, 6)
    for x in (-b, b): F.schlauch([(x, -b, -8), (x, -b, 13)], .22, stein(), 6)
    F.kasten((0, 0, 9.1), (2 * b, 2 * b, .3), DUNKEL); F.kasten((0, -b, 12.65), (2 * b + .7, .9, .35), stein(), .05); F.kasten((0, 0, 12.9), (2 * b + .5, 2 * b + .5, .3), stein(), .05)
    for s in (-1, 1): wasserspeier(F, (s * 1.9, -1.95, 12.7), -.5 if s > 0 else math.pi + .5, 1.25)
    # Spitzdach mit Löchern
    e = [(-b - .3, -b - .3), (b + .3, -b - .3), (b + .3, b + .3), (-b - .3, b + .3)]
    F.ringe([[(x, y, 13) for x, y in e], [(x * .45, y * .45, 15.8) for x, y in e], [(x * .02, y * .02, 19) for x, y in e]], [SCHIEFER2, SCHIEFER, SCHIEFER])
    F.schlauch([(0, 0, 18.9), (0, 0, 20)], [.05, .02], GOLD, 5, GLANZ)
    # Glocke im offenen Stock
    F.schlauch([(0, -.9, 11.3), (0, -.9, 11.1), (0, -.9, 10.6), (0, -.9, 10.1), (0, -.9, 9.95)], [.08, .32, .42, .62, .68], BRONZE, 14, GLANZ)
    # Zifferblatt
    F.schlauch([(0, -b - .28, 7.2), (0, -b - .42, 7.2)], 1.32, stein(), 28); F.schlauch([(0, -b - .40, 7.2), (0, -b - .46, 7.2)], 1.08, farbe("#2a3350"), 28)
    F.kasten((.0, -b - .5, 7.55), (.08, .04, .75), GOLD, 0, GLANZ); F.kasten((.0, -b - .5, 7.45), (.10, .04, .52), GOLD, 0, GLANZ, dreh=dreh_y(.25)); F.kugel((0, -b - .5, 7.2), .1, GOLD, 8, 5, GLANZ)
    for i in range(150): t = R.random(); blatt(F, (-1.2 + R.uniform(-.7, .9) * (1 - t * .4), -b - .32, 6 - t * 10), R.uniform(.2, .34), ton(misch(EFEU, EFEU2, R.random())))
    return F


def wasserspeier(F, o, w, g=1.0):
    """Geflügelter Wasserspeier: hockt auf dem Sims und reckt den Hals waagerecht hinaus. w ist die Richtung in der Fläche."""
    G = Form(); c = misch(STEIN[2], WEISS_, .22); k = lambda: ton(c, .08)
    G.kasten((-.1, 0, -.12), (.9, .5, .2), k(), .04)
    G.schlauch([(-.35, 0, .10), (-.1, 0, .30), (.25, 0, .40), (.6, 0, .42), (.85, 0, .40)], [(.20, .19), (.24, .25), (.19, .19), (.12, .13), (.13, .13)], k(), 9)
    G.kugel((.98, 0, .43), (.20, .15, .16), k(), 9, 6); G.schlauch([(1.05, 0, .45), (1.27, 0, .43), (1.36, 0, .40)], [(.10, .07), (.09, .05), (.05, .03)], k(), 7); G.schlauch([(1.02, 0, .34), (1.26, 0, .28)], [(.09, .04), (.05, .025)], k(), 6)
    for s in (-1, 1):
        G.schlauch([(.92, s * .10, .55), (.80, s * .17, .70), (.68, s * .19, .74)], [.045, .03, .006], k(), 6); G.schlauch([(.9, s * .13, .48), (.78, s * .27, .54)], [.05, .008], k(), 5)
        G.schlauch([(.12, s * .22, .22), (.32, s * .27, .02), (.46, s * .26, -.03)], [.09, .07, .05], k(), 7); G.schlauch([(-.32, s * .2, .15), (-.1, s * .30, .12), (-.12, s * .28, -.02)], [.13, .10, .07], k(), 7)
        G.teil([(.05, s * .14, .44), (-.10, s * .30, .95), (-.42, s * .42, 1.20), (-.62, s * .46, .85), (-.52, s * .34, .62), (-.70, s * .36, .42), (-.35, s * .18, .28)] + [(.05, s * .18, .44), (-.10, s * .34, .95), (-.42, s * .46, 1.20), (-.62, s * .50, .85), (-.52, s * .38, .62), (-.70, s * .40, .42), (-.35, s * .22, .28)],
               [(0, 1, 2, 3, 4, 5, 6), tuple(range(13, 6, -1))] + [(i, 7 + i, 7 + (i + 1) % 7, (i + 1) % 7) for i in range(7)], k())
    co, si = math.cos(w), math.sin(w); F.teil([(o[0] + g * (q.x * co - q.y * si), o[1] + g * (q.x * si + q.y * co), o[2] + g * q.z) for q in G.p], G.f, [misch(q, MOOS2, .55) if len(q) == 3 and R.random() < .12 else q for q in G.c])


def eiche():
    """Kahle, knorrige Eiche wie auf den Bildern der Romantiker."""
    F = Form(); c = farbe("#40352f")
    def ast(p, d, l, r, n):
        b = [Vector(p)]; ra = [r]
        for i in range(4):
            d = (Vector(d) + Vector((R.uniform(-.38, .38), R.uniform(-.25, .25), R.uniform(-.12, .30)))).normalized(); b.append(b[-1] + d * l / 4); ra.append(r * (1 - .13 * (i + 1)))
        if n == 0: ra[-1] = .008
        F.schlauch(b, ra, ton(c, .2), 7 if n > 2 else 5 if n > 1 else 4)
        if n:
            for i in range(3 if n > 1 else 2): q = R.choice(b[2:]) if i else b[-1]; ast(q, d + Vector((R.uniform(-1.1, 1.1), R.uniform(-.5, .5), R.uniform(-.25, .5))), l * R.uniform(.55, .8), ra[-1] * .72, n - 1)
    for w in range(5): F.schlauch([(math.cos(w * 1.3) * .9, math.sin(w * 1.3) * .6, -.3), (math.cos(w * 1.3) * .4, math.sin(w * 1.3) * .3, .1), (0, 0, .7)], [.05, .16, .22], c, 6)
    ast((0, 0, 0), (.12, 0, 1), 3.6, .42, 4); return F


KUPPE = (11, 74, 5.5)   # Hier steht das ferne Schloss, wie in src/bild/burgruine.ts


def kamm(x, y, basis, hoch, ph):
    """Höhe eines Höhenzugs. Der hinterste trägt eine breite Felskuppe für das Schloss."""
    u = x / (y + 20)
    k = basis + hoch * (.55 + .45 * abs(u) ** .8 + .22 * math.sin(u * 4.1 + ph) + .10 * math.sin(u * 11 + ph * 3))
    return k + (10 * math.exp(-((x - KUPPE[0]) / 17.5) ** 4) if y > 70 else 0)


def gelaende(x, y):
    """Boden unter dem Schloss, gemessen von dessen Nullpunkt aus."""
    k = kamm(x + KUPPE[0], KUPPE[1], -12, 14, 4.1) - KUPPE[2]
    return k - (max(0, -y) / 3.2) ** 1.5 * 1.5 - max(0, y) * .4


def tiefster(x0, x1, y0, y1):
    return min(gelaende(x0 + (x1 - x0) * a / 4, y0 + (y1 - y0) * b / 2) for a in range(5) for b in range(3)) - 1.2


def turm(F, G, x, y, z, r, h, dach, seg=10):
    """`z` und `h` geben nur die Höhe der Zinne an. Unten reicht der Turm bis in den Fels und wird dort breiter."""
    b = tiefster(x - r, x + r, y - r, y + r); o = z + h; fuss = min(b + 4.2, o - 3)
    F.schlauch([(x, y, b), (x, y, b + (fuss - b) * .45), (x, y, fuss), (x, y, fuss), (x, y, fuss + .3), (x, y, fuss + .3), (x, y, o), (x, y, o), (x, y, o + .5)], [r * 1.55, r * 1.30, r * 1.10, r * 1.18, r * 1.18, r, r, r * 1.22, r * 1.22], [ton(STEIN[3], .06)] * 3 + [ton(STEIN[0], .04)] * 2 + [ton(STEIN[2], .06)] * 4, seg)
    F.schlauch([(x, y, o + .5), (x, y, o + .5 + dach * .35), (x, y, o + .5 + dach)], [r * 1.35, r * .72, .03], [SCHIEFER2, SCHIEFER, SCHIEFER], seg)
    for i in range(max(1, int(h / 2.6))):
        w = o - 1 - i * 2.4
        if w > fuss + .8: G.kasten((x + R.uniform(-.3, .3) * r, y - r * .98, w), (.34, .1, .75), WARM, 0, LICHT)


def sockel(F, x0, x1, y0, y1, oben, breiter=.9):
    """Schräger Mauerfuß: steht im Fels und läuft nach oben schmaler zu."""
    b = tiefster(x0, x1, y0, y1); ring = lambda d, z: [(x0 - d, y0 - d, z), (x1 + d, y0 - d, z), (x1 + d, y1 + d, z), (x0 - d, y1 + d, z)]
    F.ringe([ring(breiter, b), ring(.12, oben), ring(.28, oben), ring(.28, oben + .3), ring(0, oben + .3), ring(0, oben + .6)], [ton(STEIN[3], .05), ton(STEIN[3], .05), STEIN[0], STEIN[0], STEIN[2], STEIN[2]])


def schloss(licht):
    """Das ferne Schloss auf dem Berg. Jeder Teil reicht bis in den Fels, die Ringmauer folgt in Stufen dem Hang. Fenster sind ein eigenes Teil, sie leuchten nur nachts."""
    F, G = Form(), Form()
    for x, y, b, t, h in ((0, 0, 11, 6, 9), (-7, 1, 6, 5, 6.5), (7.5, 1, 7, 5, 7.5), (2, -3, 7, 3, 5)):
        u = tiefster(x - b / 2, x + b / 2, y - t / 2, y + t / 2)
        F.kasten((x, y, (h + u) / 2), (b, t, h - u), ton(STEIN[2], .05), .1); sockel(F, x - b / 2, x + b / 2, y - t / 2, y + t / 2, .2)
        F.ringe([[(x - b / 2 - .3, y - t / 2 - .3, h), (x + b / 2 + .3, y - t / 2 - .3, h), (x + b / 2 + .3, y + t / 2 + .3, h), (x - b / 2 - .3, y + t / 2 + .3, h)], [(x - b / 2 + 1, y - .05, h + t * .75), (x + b / 2 - 1, y - .05, h + t * .75), (x + b / 2 - 1, y + .05, h + t * .75), (x - b / 2 + 1, y + .05, h + t * .75)]], [SCHIEFER2, SCHIEFER])
        for i in range(int(b / 1.3)):
            for k in range(int(h / 2.6)): G.kasten((x - b / 2 + .9 + i * 1.3, y - t / 2 - .05, 1.4 + k * 2.4), (.38, .1, .9), WARM, 0, LICHT)
    for a in ((-10.5, 0, -4, 1.5, 12, 5), (-4, -2, -2, 1.3, 14, 6), (1, 2, 0, 1.8, 19, 8), (5, -2.5, -2, 1.2, 12, 5), (11.5, 0, -4, 1.6, 14.5, 6), (-7.5, -2.4, -4, .9, 9, 4), (8.5, -2.6, -3, .9, 10, 4)): turm(F, G, *a)
    # Ringmauer: Jedes Stück steht auf seinem eigenen Stück Hang, zu den Seiten geht es in Stufen hinab. An den Enden runde Ecktürme
    n = 9; x0, x1 = -16.2, 16.2; breit = (x1 - x0) / n; mauer = lambda x: -5.6 + 2.6 * (abs(x) / 16.2) ** 2.2
    for i in range(n):
        a, b = x0 + i * breit, x0 + (i + 1) * breit; m = (a + b) / 2; y = mauer(m); u = tiefster(a, b, y - .5, y + .5); o = -.4 - 2.3 * max(0, abs(m) / 16.2 - .28) ** 1.3
        F.kasten((m, y, (o + u) / 2), (breit + .12, 1.0, o - u), ton(STEIN[i % 3], .05), .06); F.kasten((m, y - .5, u + (o - u) * .28), (breit + .12, .7, (o - u) * .56), ton(STEIN[3], .05), .12); zinnen(F, a, b, y - .2, o, .62, .7, .5)
    for s in (-1, 1): turm(F, G, s * 16.4, mauer(16.4), -8, 1.35, 7.6, 3.6)
    # Felsrippen treten rund um den Mauerfuß aus dem Hang, dazwischen Moos und Gebüsch
    p, farb, m, k = [], [], 7, 44
    for a in range(m + 1):
        for b in range(k + 1):
            x = -21.5 + 43 * b / k; v = a / m; y = mauer(min(16.4, abs(x))) + .6 - v * 6.2 - 1.4 * max(0, abs(x) / 21.5 - .75)
            rippe = max(0, math.sin(x * 1.05 + 1.3 * math.sin(v * 4)) * .6 + math.sin(x * 2.3 + v * 3) * .4) ; rand_ = min(1, (21.5 - abs(x)) / 4.5)
            hoch = (1.5 * (1 - v) ** 1.2 * (.35 + rippe) + R.uniform(-.22, .22)) * rand_ - 1.1 * v ** 3 - .5 * (1 - rand_)
            p.append((x + R.uniform(-.25, .25), y, gelaende(x, y) + hoch)); farb.append(ton(misch(misch(FELS2, FELS, min(1, rippe * 1.4)), farbe("#2c4a48"), min(1, v * .75 + (.35 if rippe < .15 else 0))), .10))
    F.teil(p, [(a * (k + 1) + b, (a + 1) * (k + 1) + b, (a + 1) * (k + 1) + b + 1, a * (k + 1) + b + 1) for a in range(m) for b in range(k)], farb)
    for i in range(34):
        x = R.uniform(-20, 20); y = mauer(min(16.4, abs(x))) - R.uniform(1.2, 5.5); z = gelaende(x, y); g = R.uniform(.7, 1.25); c = ton(misch(TANNE, TANNE2, R.random() * .7), .1)
        for e in range(3): F.schlauch([(x, y, z + .1 + e * .75 * g), (x, y, z + (1.35 + e * .75) * g)], [(.85 - e * .22) * g, .02], [misch(c, TANNE, .5), c], 6)
    return G if licht else F


def huegel():
    """Drei bewaldete Höhenzüge hintereinander, in der Mitte offen für den Blick zum Schloss."""
    F = Form()
    for y, basis, hoch, c, ph in ((24, -14, 6, "#2c4a2e", .4), (46, -13, 9, "#2a4838", 2.0), (74, -12, 14, "#2c4a48", 4.1)):
        n = 110 if y > 70 else 60; ringe, farb = [], []
        for t in range(5):
            r = []
            for i in range(n + 1):
                x = (i / n - .5) * (y * 2.6 + 60); hoehe = kamm(x, y, basis, hoch, ph)
                r.append((x, y - (4 - t) * 3.2, hoehe - (4 - t) ** 1.5 * 1.5)); farb.append(ton(farbe(c), .2))
            ringe.append(r)
        p = [q for r in ringe for q in r]; k = n + 1
        F.p += [Vector(q) for q in p]; o = len(F.c); F.c += farb; F.m += [MATT] * len(p); F.w += [{}] * len(p)
        F.f += [(o + a * k + b, o + a * k + b + 1, o + (a + 1) * k + b + 1, o + (a + 1) * k + b) for a in range(4) for b in range(n)]
    return F


def tanne(etagen, seg, hoch=6.0):
    F = Form(); F.schlauch([(0, 0, -1), (0, 0, hoch * .9)], [.16, .03], RINDE, 5)
    for i in range(etagen):
        t = i / etagen; z = .7 + t * (hoch - 1.1); r = 1.75 * (1 - t) ** .85 + .18; h = hoch / etagen * 1.55; w0 = R.uniform(0, 3)
        aussen = [(math.cos(6.2832 * j / seg + w0) * r * (1.0 if j % 2 else .62) * R.uniform(.9, 1.1), math.sin(6.2832 * j / seg + w0) * r * (1.0 if j % 2 else .62), z - (.28 if j % 2 else .05) * r * .6) for j in range(seg)]
        n = len(F.p); c = misch(TANNE, TANNE2, t * .6 + R.random() * .3)
        F.p += [Vector(q) for q in aussen] + [Vector((0, 0, z + h)), Vector((0, 0, z + .1))]; F.c += [ton(misch(c, TANNE2, .5), .15) for _ in aussen] + [misch(c, TANNE, .5), TANNE]; F.m += [MATT] * (seg + 2); F.w += [{}] * (seg + 2)
        F.f += [(n + j, n + (j + 1) % seg, n + seg) for j in range(seg)] + [(n + (j + 1) % seg, n + j, n + seg + 1) for j in range(seg)]
    return F


def tanne_nah(hoch=6.0):
    """Tanne aus hängenden Wedeln: Jeder Ast ist ein Grat mit kurzen Zweigen zu beiden Seiten, die Spitzen heller als innen."""
    F = Form(); F.schlauch([(0, 0, -1), (.03, 0, hoch * .5), (0, 0, hoch * .97)], [.19, .12, .02], RINDE, 6); n = 23
    for i in range(n):
        t = i / n; z = .45 + t * (hoch - .62); l = 1.95 * (1 - t) ** .85 + .14; zahl = 11 if i < 9 else 8 if i < 17 else 5; m = 5 if i < 14 else 4
        for j in range(zahl):
            w = 6.2832 * (j + .5 * (i % 2)) / zahl + R.uniform(-.22, .22); L = l * R.uniform(.80, 1.12); dx, dy = math.cos(w), math.sin(w); b = L * .36 + .07
            c = misch(TANNE, TANNE2, min(1, t * .45 + R.random() * .55)); fall = .50 + .30 * (1 - t) + R.uniform(-.06, .06); o = len(F.p); P, C = [], []
            grat = lambda u: z + .16 * L * math.sin(u * 2.6) - fall * L * u * u + .10 * L * u ** 4
            for k in range(m + 1): u = k / m; P.append((dx * L * u, dy * L * u, grat(u))); C.append(ton(misch(c, TANNE, .75 * (1 - u)), .1))
            for q in (-1, 1):
                for k in range(m):
                    u = (k + .95) / m; v = b * (math.sin(math.pi * min(1, .22 + .78 * u) ** .8) * .85 + .34) * R.uniform(.88, 1.12); r = min(1.02, u + .06)
                    P.append((dx * L * r - dy * q * v, dy * L * r + dx * q * v, grat(u) - .30 * v - .05)); C.append(ton(misch(c, TANNE2, .35 + .55 * u), .14))
            f = [((k, m + 1 + k, k + 1) if q else (k + 1, 2 * m + 1 + k, k)) for q in (1, 0) for k in range(m)]
            F.p += [Vector(x) for x in P]; F.c += C; F.m += [MATT] * len(P); F.w += [{}] * len(P); F.f += [tuple(o + x for x in y) for y in f]
    return F


def flechtwerk(F, straenge, breite, oben, unten, auf=-.012):
    """Keltisches Flechtband: Jeder Strang läuft abwechselnd über und unter den anderen. Unten durch heißt: Dort ist er unterbrochen.
    `straenge`: Listen von Punkten (x, z), geschlossen, wenn der letzte gleich dem ersten ist."""
    teile = [(s, i, Vector(b[i]), Vector(b[i + 1])) for s, b in enumerate(straenge) for i in range(len(b) - 1)]; kreuz = {s: [] for s in range(len(straenge))}; nr = 0
    for a in range(len(teile)):
        for b in range(a + 1, len(teile)):
            s, i, p, q = teile[a]; t, k, u, v = teile[b]
            if s == t and (abs(i - k) < 2 or abs(i - k) == len(straenge[s]) - 2): continue
            r, w = q - p, v - u; n = r.x * w.y - r.y * w.x
            if abs(n) < 1e-9: continue
            e = u - p; x, y = (e.x * w.y - e.y * w.x) / n, (e.x * r.y - e.y * r.x) / n
            if 0 <= x < 1 and 0 <= y < 1: kreuz[s].append((i + x, nr)); kreuz[t].append((k + y, nr)); nr += 1
    lage = {}
    for s in kreuz:
        folge = sorted(kreuz[s]); start = 0
        for m, (_, c) in enumerate(folge):
            if c in lage: start = (not lage[c][1] if lage[c][0] != s else start) ^ (m % 2); break
        for m, (_, c) in enumerate(folge):
            if c not in lage: lage[c] = (s, bool((start + m) % 2))
    for s, b in enumerate(straenge):
        P = [Vector(q) for q in b]; laenge = [0]
        for i in range(len(P) - 1): laenge.append(laenge[-1] + (P[i + 1] - P[i]).length)
        zu = (P[0] - P[-1]).length < 1e-6
        wo = lambda t: laenge[int(t)] + (laenge[min(int(t) + 1, len(P) - 1)] - laenge[int(t)]) * (t - int(t))
        luecken = [wo(t) for t, c in kreuz[s] if (lage[c][1] if lage[c][0] == s else not lage[c][1])]; schritte = max(8, int(laenge[-1] / .022)); punkte = []
        for m in range(schritte + 1):
            l = laenge[-1] * m / schritte; i = next((k for k in range(len(P) - 1) if laenge[k + 1] >= l - 1e-9), len(P) - 2); f = (l - laenge[i]) / max(1e-9, laenge[i + 1] - laenge[i]); punkte.append((l, P[i].lerp(P[i + 1], f)))
        for w, c, y in ((breite * .5 + .012, unten, auf), (breite * .5, oben, auf * 2)):
            for m in range(schritte):
                (l, a), (_, e) = punkte[m], punkte[m + 1]; mitte = l + laenge[-1] / schritte / 2
                if any(min(abs(mitte - g), laenge[-1] - abs(mitte - g) if zu else 9) < breite * .5 + .020 for g in luecken): continue
                def quer(k):
                    v = punkte[(k - 1) % schritte if zu else max(0, k - 1)][1]; h = punkte[(k + 1) % schritte if zu else min(schritte, k + 1)][1]; d = (h - v).normalized(); return Vector((-d.y, d.x)) * w
                q0, q1 = quer(m), quer(m + 1); offen(F, [(a.x - q0.x, y, a.y - q0.y), (a.x + q0.x, y, a.y + q0.y), (e.x + q1.x, y, e.y + q1.y), (e.x - q1.x, y, e.y - q1.y)], [(0, 1, 2, 3)], [c] * 4)


def banner():
    """Zerschlissenes Hausbanner in altem Blau, hängt von z = 0 nach unten. Das Spiel lässt es wehen.
    Wappen: Krone, darunter ein dreisträngiger Flechtring mit Dreifaltigkeitsknoten, darunter eine Triskele, an beiden Seiten eine Flechtborte."""
    F = Form(); nx, nz = 12, 18; blau, blau2, borte = farbe("#33475f"), farbe("#1c2839"), farbe("#7d6c4a"); gold, dunkel = farbe("#b39a66"), farbe("#141b28"); p, c = [], []
    for k in range(nz + 1):
        for i in range(nx + 1):
            u, v = i / nx - .5, k / nz; fetzen = (.16 * abs(math.sin(i * 1.9)) + .10 * math.sin(i * 4.1)) if k == nz else 0
            p.append((u * 1.3 * (1 - .05 * math.sin(v * 9)), 0, -v * 2.9 + fetzen - (.22 * (1 - abs(u) * 2) if k > nz - 3 else 0)))
            c.append(ton(borte if abs(u) > .47 else misch(blau, blau2, min(1, v * .6 + .3 * abs(math.sin(i * 1.3)))), .08))
    n = nx + 1; offen(F, p, [(k * n + i, k * n + i + 1, (k + 1) * n + i + 1, (k + 1) * n + i) for k in range(nz) for i in range(nx)], c)
    T = 2 * math.pi; m = -1.12
    # Der Ring: ein einziger Strang, der dreimal herumläuft und sich dabei selbst verflicht
    flechtwerk(F, [[(math.cos(3 * T * j / 240) * (.385 + .085 * math.cos(8 * T * j / 240)), m + math.sin(3 * T * j / 240) * (.385 + .085 * math.cos(8 * T * j / 240))) for j in range(240)] + [(.47, m)]], .034, gold, dunkel)
    # Innen der Dreifaltigkeitsknoten, ebenfalls ein Strang ohne Ende
    knoten = [((math.sin(T * j / 90) + 2 * math.sin(2 * T * j / 90)) * .082, m - .01 - (math.cos(T * j / 90) - 2 * math.cos(2 * T * j / 90)) * .082) for j in range(90)]; flechtwerk(F, [knoten + [knoten[0]]], .040, gold, dunkel)
    # Borten: je zwei Stränge umeinander
    for s in (-1, 1): flechtwerk(F, [[(s * .555 + q * .034 * math.sin(j * .42), -.16 - j * .0285) for j in range(80)] for q in (-1, 1)], .020, gold, dunkel)
    # Triskele: drei Spiralen aus einer Mitte
    for w in range(3):
        a = w * T / 3 + math.pi / 2; mx, mz = math.cos(a) * .125, -1.93 + math.sin(a) * .125
        flechtwerk(F, [[(mx + math.cos(a + math.pi - j * .30) * (.128 - .0036 * j), mz + math.sin(a + math.pi - j * .30) * (.128 - .0036 * j)) for j in range(32)]], .030, gold, dunkel)
    # Krone mit fünf Zacken
    z0 = -.50; zack = [(-.24, z0), (-.29, z0 + .20), (-.16, z0 + .11), (-.12, z0 + .25), (0, z0 + .13), (.12, z0 + .25), (.16, z0 + .11), (.29, z0 + .20), (.24, z0)]
    offen(F, [(x, -.02, z) for x, z in zack] + [(0, -.02, z0)], [(9, i + 1, i) for i in range(8)], [gold] * 10); offen(F, [(-.25, -.02, z0 - .03), (.25, -.02, z0 - .03), (.25, -.02, z0 - .075), (-.25, -.02, z0 - .075)], [(0, 1, 2, 3)], [gold] * 4)
    F.schlauch([(-.76, 0, .02), (.76, 0, .02)], .035, HOLZ, 6); return F


# ---------------------------------------------------------------- Nur nachts
def bruecke():
    F = Form(); platten(F, -1.7, 1.7, -1.25, 1.6, 0, .6, .22, 0)
    for s in (-1.1, 1.45):
        for i in range(9): a = math.pi * (i + .5) / 9; quader(F, (math.cos(a) * 1.75, s, -.95 + math.sin(a) * .62), (.3, .3, .64), stein(), dreh_y(math.pi - a))
    for x in (-1.35, -.45, .45, 1.35): quader(F, (x, 1.5, .4), (.16, .2, .8), stein())
    quader(F, (0, 1.5, .85), (3.3, .3, .14), stein())
    for s in (-1, 1): F.schlauch([(s * .3, 1.75, .1), (s * 1.0, 1.9, 1.4), (s * 1.7, 2.0, 2.9)], .045, EISEN, 6)
    return F


def balkon():
    F = Form(); platten(F, -11.3, -8.1, -1.0, 1.9, 2.2, .7, .24, 0); kragsteine(F, -11.2, -8.2, -.5, 1.96, 6)
    for i in range(9): x = -11.15 + i * .36; F.schlauch([(x, 1.8, 2.2), (x, 1.8, 2.45), (x, 1.8, 2.75), (x, 1.8, 3.0)], [.09, .05, .09, .05], stein(), 6)
    quader(F, (-9.7, 1.8, 3.07), (3.2, .28, .14), stein())
    # Turm mit Wendeltreppe dahinter, nach oben offen
    for k, z in enumerate([i * .5 for i in range(-6, 13)]):
        for j in range(11): w = math.pi + math.pi * (j + .5 * (k % 2)) / 11; quader(F, (-9.7 + math.cos(w) * 1.5, 3.6 + math.sin(w) * 1.3, z), (.3, .42, .48), stein(), Matrix.Rotation(w, 3, "Z"), 0) if not (abs(math.cos(w)) < .35 and 2.2 < z < 4.2) else None
    zinnen(F, -11.1, -8.3, 2.3, 6.2, .45, .5, .4)
    for i in range(9): quader(F, (-8.0 + i * .13, .9, 2.0 - i * .22), (.42, 1.2, .2), stein())
    return F


def wehrgang():
    F = Form(); platten(F, 8.0, 11.8, -1.0, 1.7, 2.3, .7, .24, 0); kragsteine(F, 8.1, 11.7, -.5, 2.06, 7); zinnen(F, 8.05, 11.75, 1.6, 2.3, .55, .7, .4)
    for x in (8.4, 9.9, 11.4):
        for i in range(8): quader(F, (x, 1.3, -1.1 + i * .42), (.4, .6, .4), stein(), fase=0)
    for x in (9.15, 10.65): spitzbogen(F, x, 1.3, .7, 1.1, .8, .22, .55, 5)
    return F


def mauerstueck():
    F = Form(); platten(F, -1.05, 1.05, -.85, 1.2, 0, .55, .22, 0)
    for i in range(7): quader(F, (-.8 + i * .27, R.uniform(-.4, .5), -.36 - .12 * math.sin(i * 1.4) ** 2), (.34, R.uniform(.6, 1), .36), stein(), wackel=.05)
    wand(F, -1.0, 1.0, 1.1, 0, 1.9, .3, oben=lambda x: 1.75 - .7 * abs(x), loch=lambda x, z: im_bogen(x, z, 0, .85, .7, .55, .25), h=.3, b=.4); spitzbogen(F, 0, 1.05, .85, .7, .55, .14, .36, 5)
    return F


def hand():
    F = Form(); F.schlauch([(0, 0, -.7), (.02, 0, 0), (0, 0, .42), (0, 0, .55)], [(.10, .09), (.085, .07), (.075, .055), (.13, .06)], HELL, 8)
    F.kugel((0, 0, .66), (.16, .07, .17), HELL, 8, 6)
    for i in range(4):
        x = -.12 + i * .08; s = (i - 1.5) * .10; l = (.9, 1.05, 1.0, .85)[i]
        F.schlauch([(x, 0, .76), (x + s * .6, -.03, .76 + .20 * l), (x + s * 1.1, -.12, .76 + .34 * l), (x + s * 1.2, -.24, .76 + .36 * l)], [.038, .034, .028, .008], HELL, 6)
    F.schlauch([(.13, 0, .60), (.27, -.04, .70), (.32, -.13, .84)], [.04, .034, .008], HELL, 6); return F


# ---------------------------------------------------------------- Leuchtblumen
def blume():
    """Großes blaues Blumenbüschel. Blüten sind leuchtend, das Spiel dimmt sie am Tag."""
    F = Form()
    for i in range(9):
        w = i * .7; x, y = math.cos(w) * .2, math.sin(w) * .14; F.schlauch([(x * .3, y, 0), (x * 1.2, y - .03, .22), (x * 2.3, y - .08, .15)], [(.05, .012), (.075, .012), (.006, .004)], ton(misch(GRAS, EFEU2, .5)), 5)
    for i, (x, y, h) in enumerate(((0, 0, 1.0), (-.24, .05, .72), (.25, .03, .80), (-.12, -.10, .48), (.15, -.12, .44))):
        F.schlauch([(x * .3, y, 0), (x * .8, y, h * .5), (x, y, h)], [.022, .016, .012], GRAS, 5)
        g = .17 if i == 0 else .13
        for k, (n, q, c) in enumerate(((6, 1.0, BLAU), (5, .6, BLAU2))):
            for j in range(n):
                a = 6.2832 * (j + k * .5) / n + .3 * i; dx, dz = math.cos(a), math.sin(a)
                F.teil([(x + dx * .02, y - .03 - k * .02, h + dz * .02), (x + (dx - dz * .56) * g * q * .74, y - .05 - k * .03, h + (dz + dx * .56) * g * q * .74), (x + dx * g * q * 1.35, y - .10, h + dz * g * q * 1.35), (x + (dx + dz * .56) * g * q * .74, y - .05 - k * .03, h + (dz - dx * .56) * g * q * .74), (x + dx * g * q * .6, y - .005, h + dz * g * q * .6)],
                       [(0, 1, 2, 3), (0, 4, 1), (1, 4, 2), (2, 4, 3), (3, 4, 0)], [HELL, c, c, c, c], LICHT)
        F.kugel((x, y - .06, h), .035, WARM, 6, 4, LICHT)
    return F


TEILE = (("hof_l", lambda: hof(-1), .8), ("hof_r", lambda: hof(1), .8), ("turmrest", turmrest, .8), ("torbogen", torbogen, .8), ("rosenfels", rosenfels, .8), ("rosen_auf", lambda: rosen(1), .3), ("rosen_zu", lambda: rosen(0), .3),
         ("giebel", giebel, .8), ("uhrturm", uhrturm, .8), ("schloss", lambda: schloss(0), 2), ("fenster", lambda: schloss(1), .1), ("huegel", huegel, .1), ("eiche", eiche, .4), ("tanne", tanne_nah, .5), ("banner", banner, .3), ("tanne_fern", lambda: tanne(5, 8), .6),
         ("bruecke", bruecke, .4), ("balkon", balkon, .4), ("wehrgang", wehrgang, .4), ("mauerstueck", mauerstueck, .4), ("hand", hand, .2), ("blume", blume, .15))
if __name__ == "__main__":
    leeren(); bilder = "bilder" in sys.argv
    for n, f, s in TEILE:
        if "schloss" in sys.argv and n not in ("schloss", "fenster", "huegel"): continue
        if n == "fenster": R.seed(99)
        if n == "schloss": R.seed(99)
        o = f().netz(n, kante=35, schatten=s, strahlen=10 if bilder else 20)
        if bilder:
            o.location = {"giebel": (-2.6, 17, 0), "uhrturm": (-12.5, 12, 0), "schloss": (17, 74, 5), "fenster": (17, 74, 5), "tanne": (12.5, 7, -2), "tanne_fern": (15, 9, -2), "mauerstueck": (-3, 0, 5.3), "hand": (-3, 0, 0), "eiche": (-14.5, 5, -2), "blume": (3.3, 0, 0)}.get(n, (0, 0, 0))
            if n == "rosen_zu": o.hide_render = True
    if "schloss" in sys.argv:   # nur das ferne Schloss auf seinem Berg
        studio(1500, 800, 24)
        for o in bpy.data.objects:
            if o.type == "MESH": o.hide_render = o.name not in ("schloss", "fenster", "huegel"); o.location = KUPPE if o.name in ("schloss", "fenster") else (0, 0, 0)
        kamera((4, -20, 6), (11, 74, 7), 75); bild("schloss_nah"); sys.exit()
    if not bilder: ausgeben("burgruine")
    else: studio(1600, 900, 24); kamera((0, -26, 5.5), (0, 0, 2.6), 36); bild("burg_vorn"); kamera((-9, -13, 5), (-4, 1, 1.5), 34); bild("burg_nah")
