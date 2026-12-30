"""Onnos Arena: Leuchtturm auf Basaltklippen, Lampenhaus, Aufzug, Schiffe, Wal, Möwe. Aufruf: python blender/leuchtturm.py [bilder]

Blender: X nach rechts, Z nach oben, -Y zur Kamera. Die Maße der Klippen stehen in src/regeln/arena.ts, die der Scheibe in leuchtturm.ts.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arena as A
from gemeinsam import *

R = random.Random(23)
A.R = R
BASALT = [farbe(h) for h in ("#4b5168", "#565c74", "#424860", "#626a80", "#3b4158")]
NASS, ALGE, SEEPOCKE = farbe("#1d2233"), farbe("#2f5a4a"), farbe("#c9c3b4")
GELBGRUEN = farbe("#a9c45a")
MOOS = [farbe(h) for h in ("#5d8f45", "#4d7f48", "#74a350", "#3f6f4a")]
PLATTE = [farbe(h) for h in ("#a59b95", "#968c8a", "#b3a99e", "#8a8284")]
ROT, ROT2, KALK, KALK2 = farbe("#c8382f"), farbe("#9d2a2b"), farbe("#f0e6d2"), farbe("#cdbfae")
HOLZ = [farbe(h) for h in ("#8b5e3d", "#7a5136", "#9c6c47", "#6b4630")]
EISEN, ROST, SEIL = farbe("#39435a"), farbe("#8a4a32"), farbe("#d8b47e")
WARM, GLUT = farbe("#ffb648"), farbe("#ff8a2e")
STRAND = [farbe(h) for h in ("#5a8a52", "#47784f", "#7da35c", "#3b6848", "#93b06a")]
NELKE = [farbe(h) for h in ("#ff7fb0", "#ffa3c8", "#f45b9a", "#fff0f6")]
ton, aus, streu = A.ton, A.aus, A.streu
S3 = math.sqrt(3)


def saeule(F, x, y, r, oben, unten, art, x0=-99, x1=99):
    """Sechseckige Basaltsäule mit Querrissen. Außerhalb von x0 bis x1 wird sie glatt abgeschnitten."""
    c = ton(aus(BASALT), .10)
    h = oben - unten
    z, ringe, farb = [oben], [], []
    while z[-1] > unten + 1.2:
        z.append(z[-1] - R.uniform(.9, 1.9))
    z.append(unten)
    dr = R.uniform(-.05, .05)

    def ring(zz, k, vx=0, vy=0):
        return [(min(max(x + math.cos(a + dr) * r * k + vx, x0), x1), y + math.sin(a + dr) * r * k + vy, zz) for a in (math.pi * (j / 3 + 1 / 6) for j in range(6))]
    kopf = {"moos": ton(aus(MOOS), .12), "platte": ton(aus(PLATTE), .08)}.get(art, misch(c, (1, 1, 1), .16))
    ringe += [ring(oben, .93), ring(oben - .07, .995)]
    farb += [kopf, misch(kopf, c, .55)]
    for i, t in enumerate(z[1:]):
        f = misch(c, (0, 0, 0), .10 * (i % 2))
        if t < -3.2: f = misch(f, ALGE, min(1, (-3.2 - t) / 1.6) * .55)
        if t < -4.3: f = misch(f, NASS, min(1, (-4.3 - t) / 1.2) * .8)
        if i < len(z) - 2 and h > 1.5:      # Riss: kleiner Absatz im Stein
            vx, vy = streu(.018), streu(.018)
            ringe += [ring(t + .035, .985), ring(t, .93, vx, vy), ring(t - .035, .985, vx, vy)]
            farb += [f, misch(f, (0, 0, 0), .5), f]
        else:
            ringe.append(ring(t, .985)); farb.append(f)
    F.ringe(ringe, farb, deckel=(True, False))


# Eigener Zufall fürs Grün, damit sich am übrigen Modell nichts verschiebt
G = random.Random(7)
wirr = lambda s: G.uniform(-s, s)
def gruen(s): k = 1 + wirr(s); return tuple(min(1, x * k) for x in G.choice(MOOS))


def halme(F, x, y, z, breit, zahl, h):
    """Grasbüschel, zur Kamera gewandt: jeder Halm zwei Knicke, unten dunkel, oben hell, alle leicht vom Seewind gebeugt."""
    for _ in range(zahl):
        a, q = x + wirr(breit), y + wirr(breit * .55); l = h * G.uniform(.55, 1.35); w = .07 + wirr(.13); d = G.uniform(.012, .022); g = gruen(.14)
        n = len(F.p); F.p += [Vector(v) for v in ((a - d, q, z - .02), (a + d, q, z - .02), (a + w * .4 + d * .8, q + l * .22, z + l * .6), (a + w * .4 - d * .8, q + l * .22, z + l * .6), (a + w, q + l * .5, z + l))]
        F.f += [(n, n + 1, n + 2, n + 3), (n + 3, n + 2, n + 4)]; g = misch(g, GELBGRUEN, .35); F.c += [g, g, misch(g, GELBGRUEN, .5), misch(g, GELBGRUEN, .5), misch(GELBGRUEN, (1, 1, 1), .25)]; F.m += [0] * 5; F.w += [{}] * 5


def polster(F, x, y, z, b):
    """Moospolster, das über die Kante quillt und in Zipfeln herunterhängt."""
    g = gruen(.12)
    F.kugel((x, y, z - .035), (b, .15, .085), [misch(misch(g, GELBGRUEN, .16), (0, 0, 0), .09 * i) for i in range(6)], 9, 5)
    for _ in range(G.randint(2, 4)):
        a = x + wirr(b * .8); l = G.uniform(.12, .42); F.schlauch([(a, y - .07, z - .05), (a + wirr(.03), y - .10, z - .05 - l * .5), (a + wirr(.05), y - .07, z - .05 - l)], [.055, .042, .006], [g, misch(g, (0, 0, 0), .2), misch(g, (0, 0, 0), .4)], 5)


def klippe(F, x0, x1, oben, vorn, hinten, belag, weit=2.4, r=.56):
    """Säulenfeld: Die Bühne liegt genau auf `oben`, ringsum fallen die Säulen zum Meer ab. y: vorn < hinten."""
    dx, dy = r * S3, r * 1.5
    for j in range(int((vorn - weit * 1.4) / dy) - 1, int((hinten + weit) / dy) + 2):
        for i in range(int((x0 - weit) / dx) - 1, int((x1 + weit) / dx) + 2):
            x, y = i * dx + (j % 2) * dx / 2, j * dy
            if x0 - .30 * r <= x <= x1 + .30 * r and vorn <= y <= hinten:
                # Mitten im Feld sieht man nur die Köpfe der Säulen
                art = belag(x, y); rand = y - dy < vorn or x - dx < x0 or x + dx > x1
                saeule(F, x, y, r, oben - (R.uniform(0, .025) if y < 1.2 else R.uniform(-.02, .12)), -7 if rand and y < 4.5 else oben - .5, art, x0, x1)
                if art == "moos" or G.random() < .25:
                    halme(F, x, y, oben, r * .7, 13 if y > 1.0 else 3, .19 if y > 1.0 else .10)
                if y - dy < vorn and (art == "moos" or G.random() < .4): polster(F, min(max(x + wirr(.1), x0 + .4), x1 - .4), y - r * .80, oben, G.uniform(.34, .52))
                continue
            d = math.hypot(max(x0 - x, x - x1, 0), max(vorn - y, y - hinten, 0) * .8)
            if y > min(hinten, 3.6) or d > weit * (.75 + .35 * math.sin(i * 1.7 + j * 2.3)): continue
            # Neben der Kante bleibt es tief, damit man die Hände und die hängende Figur sieht
            seite = max(x0 - x, x - x1) > 0
            hoch = oben - (3.3 if seite else 1.1) - d * R.uniform(.9, 1.7) - R.uniform(0, .8)
            if hoch > -6: saeule(F, x, y, r, hoch, -7, "moos" if R.random() < .16 and hoch > -2.5 else "")


def seil(F, bahn, d=.035, c=SEIL):
    F.schlauch(bahn, d, c, 6)


def laterne(F, x, y, z, h=1.7, arm=.32):
    """Pfosten mit Arm und Laterne, wie Onno sie trägt."""
    F.schlauch([(x, y, z - .1), (x + streu(.03), y, z + h * .6), (x, y, z + h)], [.075, .06, .05], ton(aus(HOLZ)), 7)
    F.schlauch([(x, y, z + h - .06), (x + arm * .6, y, z + h + .06), (x + arm, y, z + h - .02)], [.03, .028, .02], EISEN, 6, GLANZ)
    X, Z = x + arm, z + h - .32
    F.kasten((X, y, Z), (.17, .17, .22), WARM, .03, LICHT)
    F.schlauch([(X, y, Z + .11), (X, y, Z + .24)], [.15, .02], EISEN, 8, GLANZ)
    F.kasten((X, y, Z - .13), (.22, .22, .05), EISEN, .01, GLANZ)
    for sx in (-1, 1):
        for sy in (-1, 1): F.kasten((X + sx * .095, y + sy * .095, Z), (.022, .022, .24), EISEN, 0, GLANZ)


def fass(F, x, y, z, r=.30, h=.78, c=None):
    c = c or aus(HOLZ)
    F.schlauch([(x, y, z + h * t) for t in (0, .2, .5, .8, 1)], [r * .84, r * .97, r * 1.03, r * .97, r * .84], [ton(c, .08) for _ in range(5)], 12, rippen=.22)
    for t in (.14, .5, .86): F.schlauch([(x, y, z + h * t - .03), (x, y, z + h * t + .03)], r * (1.05 if t == .5 else .96), EISEN, 12, GLANZ)


def kiste(F, x, y, z, g=.62, dreh=0.0):
    m = Matrix.Rotation(dreh, 3, "Z")
    F.kasten((x, y, z + g / 2), (g * .92, g * .92, g * .92), ton(aus(HOLZ)), .01, dreh=m)
    for s in (-1, 1):
        for a in ((s * g / 2, 0), (0, s * g / 2)):
            o = m @ Vector((*a, 0)); quer = a[0] == 0
            for zz in (.08, .92): F.kasten((x + o.x, y + o.y, z + g * zz), (g, .05, .10) if quer else (.05, g, .10), ton(HOLZ[2]), .01, dreh=m)


def boot(F, x, y, z, g=1.0, dreh=0.0, c=ROT):
    """Umgedrehtes Ruderboot mit Planken."""
    m = Matrix.Rotation(dreh, 3, "Z"); ringe, farb = [], []
    for i in range(11):
        t = i / 10; b = .50 * math.sin(math.pi * min(max(t * .94 + .05, 0), 1)) ** .55 * g; h = (.50 - .10 * math.sin(math.pi * t)) * g
        ringe.append([Vector((x, y, z)) + m @ Vector(((t - .5) * 2.9 * g, math.cos(math.pi * j / 8) * b, math.sin(math.pi * j / 8) ** .8 * h)) for j in range(9)])
        farb.append(ton(c if 0 < i < 10 else KALK, .06))
    F.ringe(ringe, farb)
    F.schlauch([Vector((x, y, z + .50 * g)) + m @ Vector(((t - .5) * 2.9 * g, 0, .02)) for t in (0, .25, .5, .75, 1)], .045 * g, KALK2, 6)


def gelaender(F, a, b, z, n):
    a, b = Vector((*a, 0)), Vector((*b, 0))
    p = [a.lerp(b, i / n) for i in range(n + 1)]
    for q in p: F.schlauch([(q.x, q.y, z - .1), (q.x + streu(.02), q.y, z + .82)], [.07, .055], ton(aus(HOLZ)), 7)
    for h in (.74, .42):
        for u, v in zip(p, p[1:]):
            m = u.lerp(v, .5); seil(F, [(u.x, u.y, z + h), (m.x, m.y, z + h - .12), (v.x, v.y, z + h)])


def haus(F, L):
    """Onnos Häuschen neben dem Turm: Bruchstein, Schieferdach, warme Fenster."""
    x, y, b, t, h = -3.15, 5.0, 2.7, 3.0, 2.1
    F.kasten((x, y, h / 2), (b, t, h), KALK, .05)
    for k in range(5):
        for i in range(8):
            F.kasten((x - b / 2 + .17 + i * b / 8 + (k % 2) * .08, y - t / 2 - .01, .2 + k * .40), (R.uniform(.24, .34), .07, R.uniform(.24, .34)), ton(misch(KALK2, aus(PLATTE), R.random() * .7), .08), .05, wackel=.02, rnd=R)
    F.kasten((x, y - .02, .06), (b + .2, t + .2, .22), aus(BASALT), .05)
    first = h + 1.25
    w = math.atan2(first - h + .1, b / 2 + .28)
    for s in (-1, 1):
        for q in range(7):
            u = q / 7
            for i in range(9):
                F.kasten((x + s * (b / 2 + .28) * (1 - u) - s * .10, y - t / 2 - .16 + (i + .5 + (q % 2) * .3) * (t + .3) / 9.3, h - .04 + (first - h + .1) * u), (.40, (t + .3) / 9.3 - .02, .045),
                         ton(aus(A.SCHIEFER), .14), .008, dreh=Matrix.Rotation(s * w, 3, "Y"), wackel=.012, rnd=R)
    v, r_ = y - t / 2 + .01, y + t / 2
    F.teil([(x - b / 2, v, h - .05), (x + b / 2, v, h - .05), (x, v, first), (x - b / 2, r_, h - .05), (x + b / 2, r_, h - .05), (x, r_, first)], [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (0, 3, 4, 1)], KALK)
    A.fenster(F, L, x - .42, y - t / 2 - .02, 1.18, .72, .82, ladenfarbe=farbe("#2f6f8c"))
    F.kasten((x + .02, y - t / 2 + .02, h + .55), (.34, .06, .34), WARM, 0, LICHT)
    for s in (-1, 1):
        F.kasten((x + .02 + s * .2, y - t / 2 - .02, h + .55), (.05, .10, .44), KALK, .01)
        F.kasten((x + .02, y - t / 2 - .02, h + .55 + s * .2), (.44, .10, .05), KALK, .01)
    F.kasten((x - .75, y + .7, first - .1), (.42, .42, 1.3), ton(aus(A.BACK)), .03)
    F.kasten((x - .75, y + .7, first + .56), (.54, .54, .12), aus(PLATTE), .02)


def turm(F, L):
    y0 = 5.0
    r = lambda z: 2.02 - .098 * max(z, 0) + .28 * max(0, .5 - z) ** 2
    for k in range(2):      # Sockel aus Quadern
        for i in range(18):
            a = 2 * math.pi * (i + (k % 2) * .5) / 18
            F.kasten((math.cos(a) * (2.10 - k * .05), y0 + math.sin(a) * (2.10 - k * .05), .16 + k * .32), (.30, .70, .31), ton(aus(PLATTE), .1), .04, dreh=a, wackel=.015, rnd=R)
    # Ringe: rot und weiß gekalkt, mit abgeblätterten Stellen
    seg, ringe, farb, hoch = 36, [], [], 23
    for i in range(hoch + 1):
        z = -.2 + 5.62 * i / hoch
        band = int((z + .2) / 5.62 * 5.999)
        ringe.append([(math.cos(2 * math.pi * j / seg) * r(z), y0 + math.sin(2 * math.pi * j / seg) * r(z), z) for j in range(seg)])
        for j in range(seg):
            c = ton(ROT if band % 2 else KALK, .045)
            fleck = math.sin(j * 1.9 + i * .7) * math.sin(i * 1.3 - j * .6) + R.uniform(-.25, .25)
            if fleck > .86: c = misch(c, ROST if band % 2 == 0 else KALK2, .5)
            farb.append(misch(c, ALGE, max(0, .8 - z) * .28))
    F.ringe(ringe, farb)
    for i in range(1, 6):
        z = -.2 + 5.62 * i / 6; F.schlauch([(0, y0, z - .05), (0, y0, z + .05)], r(z) + .045, KALK2, 36)
    # Tür mit Vordach, Stufen, Lampe
    v = y0 - r(1) - .02
    F.kasten((.05, v, .98), (1.0, .30, 1.96), KALK2, .05)
    F.kasten((.05, v - .10, .92), (.76, .18, 1.70), farbe("#2b6379"), .03)
    for s in (-1, 1): F.kasten((.05 + s * .17, v - .20, .92), (.27, .04, 1.5), farbe("#37809a"), .02)
    F.kasten((.05, v - .21, 1.45), (.30, .05, .34), WARM, .02, LICHT)
    F.kugel((.33, v - .24, .88), .045, A.MESSING, 8, 5, GLANZ)
    for s in (-1, 1): F.kasten((.05 + s * .52, v - .40, 1.93), (.09, .75, .09), HOLZ[1], .015, dreh=Matrix.Rotation(-.42, 3, "X"))
    for i in range(6): F.kasten((.05, v - .10 - i * .13, 2.30 - i * .058), (1.38, .16, .05), ton(aus(A.SCHIEFER)), .01, dreh=Matrix.Rotation(.42, 3, "X"))
    F.kasten((.05, v - .45, .07), (1.35, .55, .16), aus(PLATTE), .03)
    F.kasten((.05, v - .30, .20), (1.15, .35, .14), aus(PLATTE), .03)
    F.kugel((.05, v - .42, 1.90), .085, WARM, 8, 6, LICHT)
    F.schlauch([(.05, v - .42, 1.96), (.05, v - .42, 2.12)], [.10, .02], EISEN, 8, GLANZ)
    # Fenster, die sich um den Turm hochziehen
    for a, z in ((-2.05, 2.55), (-1.25, 3.55), (-1.95, 4.55), (-.85, 2.2)):
        d = Vector((math.cos(a), math.sin(a), 0)); p = Vector((0, y0, z)) + d * r(z); m = Matrix.Rotation(a, 3, "Z")
        F.kasten(p, (.12, .36, .60), WARM, .02, LICHT, dreh=m)
        for s in (-1, 1): F.kasten(p + d * .05 + m @ Vector((0, s * .23, 0)), (.16, .10, .78), KALK2, .02, dreh=m)
        F.kasten(p + d * .06 + Vector((0, 0, .37)), (.18, .60, .12), KALK2, .02, dreh=m)
        F.kasten(p + d * .08 - Vector((0, 0, .37)), (.24, .62, .10), KALK2, .02, dreh=m)
        F.kasten(p + d * .06, (.05, .04, .60), KALK, 0, dreh=m)
        F.kasten(p + d * .06, (.05, .36, .04), KALK, 0, dreh=m)
    for a in (-2.6, -.35):      # Efeu
        L.ranke([(math.cos(a + .1 * math.sin(z * 2)) * (r(z) + .04), y0 + math.sin(a + .1 * math.sin(z * 2)) * (r(z) + .04), z) for z in (.2, .9, 1.6, 2.3, 3.0, 3.6)], 26, .19, .24)


def felstor(F, L, s):
    """Hier taucht die Scheibe auf und verschwindet wieder: Säulenbündel mit Zahnrad und Schranke."""
    for i in range(22):
        x, y = s * R.uniform(9.35, 11.4), R.uniform(1.3, 4.2)
        d = abs(x - s * 10.3) + abs(y - 2.6) * .6
        saeule(F, x, y, R.uniform(.42, .60), 9.6 - d * 1.9 + R.uniform(-.7, .5), .6, "moos" if R.random() < .4 else "", *((9.15, 99) if s > 0 else (-99, -9.15)))
    X, Y, Z = s * 9.35, 1.05, 5.55      # Zahnrad im Fels, das die Scheibe dreht
    for k, (rr, t, c) in enumerate(((.78, .16, EISEN), (.62, .22, ROST), (.20, .34, A.MESSING))): F.schlauch([(X, Y - t / 2, Z), (X, Y + t / 2, Z)], rr, c, 24 if k < 2 else 12, GLANZ, quer=(1, 0, 0))
    for i in range(14):
        a = 2 * math.pi * i / 14; F.kasten((X + math.cos(a) * .85, Y, Z + math.sin(a) * .85), (.20, .16, .17), EISEN, .02, GLANZ, dreh=Matrix.Rotation(-a, 3, "Y"))
    X = s * 8.05      # Schranke, an der man aufgehalten wird
    for i in range(5): F.kasten((X, .10, 6.18 + i * .56), (.20, 2.3, .54), ton(KALK if i % 2 else ROT, .05), .03)
    for yy in (-1.05, 1.25): F.schlauch([(X, yy, 5.95), (X, yy, 9.1)], .10, EISEN, 8, GLANZ)
    F.kugel((X, -1.05, 9.22), .17, GLUT, 10, 7, LICHT)
    F.schlauch([(X, -1.05, 9.36), (X, -1.05, 9.5)], [.20, .03], EISEN, 8, GLANZ)
    for za, zb in ((8.95, 8.7), (6.3, 5.7)): F.schlauch([(X, 1.25, za), (s * 9.9, 2.4, zb)], .11, EISEN, 8, GLANZ)
    for z in (7.2, 8.2, 3.4): L.ranke([(s * 9.3, 1.2, z), (s * 9.45, 1.1, z - .8), (s * 9.35, 1.05, z - 1.5)], 16, .20, .20)


def alles():
    F, L = Form(), A.Laub()
    weg = lambda x, y: "platte" if abs(x - .05) < .62 + .25 * math.sin(y * 1.7) and y < 3 or R.random() < .16 else "moos"
    klippe(F, -4.6, 4.6, 0, -1.35, 8.0, weg)
    for s in (-1, 1):
        a, b = sorted((s * 6.8, s * 11.8))
        klippe(F, a, b, .9, -1.35, 3.6, lambda x, y: "platte" if R.random() < .25 else "moos")
        felstor(F, L, s)
    haus(F, L); turm(F, L)
    # Rechts neben dem Turm: Boot, Kisten, Fässer, Anker
    boot(F, 3.15, 4.6, .02, .92, .35)
    kiste(F, 2.35, 2.75, 0, .62, .2); kiste(F, 2.98, 2.95, 0, .52, -.25); kiste(F, 2.55, 2.85, .61, .46, .5)
    fass(F, 3.72, 3.0, 0); fass(F, 4.08, 3.55, 0, .26, .66)
    F.schlauch([(1.72, 2.62, 1.42), (1.72, 2.62, .18), (1.60, 2.62, .10)], [.055, .07, .07], EISEN, 8, GLANZ)
    F.schlauch([(1.72 + math.cos(a) * .52, 2.60, .52 + math.sin(a) * .46) for a in (math.pi * (1 + i / 10) for i in range(11))], [.03, .05, .06, .07, .075, .08, .075, .07, .06, .05, .03], EISEN, 7, GLANZ)
    F.kasten((1.72, 2.60, 1.22), (.62, .08, .09), HOLZ[1], .02)
    F.schlauch([(1.72 + math.cos(a) * .10, 2.62, 1.52 + math.sin(a) * .10) for a in (2 * math.pi * i / 10 for i in range(11))], .025, EISEN, 6, GLANZ)
    # Links: Bank und Holzstoß
    F.kasten((-3.75, 2.75, .46), (1.25, .40, .07), HOLZ[2], .02); F.kasten((-3.75, 2.96, .82), (1.25, .06, .30), HOLZ[0], .02)
    for s in (-1, 1): F.kasten((-3.75 + s * .48, 2.78, .22), (.09, .36, .44), HOLZ[1], .02)
    for i in range(5):
        for k in range(5 - i):
            X = -2.30 + k * .17 + i * .085
            F.schlauch([(X, 2.75, .10 + i * .15), (X, 3.25, .10 + i * .15)], .085, [ton(HOLZ[0]), ton(HOLZ[2])], 7, quer=(1, 0, 0))
    # Laternen auf allen Klippen, hinter der Kampffläche
    for x, y, z, h, arm in ((-4.25, 1.75, 0, 1.75, .34), (4.25, 1.75, 0, 1.75, -.34), (-7.15, 1.7, .9, 1.7, -.3), (7.15, 1.7, .9, 1.7, .3)): laterne(F, x, y, z, h, arm)
    gelaender(F, (-9.1, 1.0), (-7.5, 1.55), .9, 2); gelaender(F, (7.5, 1.55), (9.1, 1.0), .9, 2)
    # Hummerkörbe und Bojen links außen, Glocke rechts außen
    for x, y, z in ((-8.5, 2.6, .9), (-7.9, 2.9, .9), (-8.2, 2.75, 1.36)):
        for i in range(5): F.schlauch([(x - .28 + i * .14, y + math.cos(a) * .24, z + math.sin(a) * .40) for a in (math.pi * k / 6 for k in range(7))], .022, HOLZ[2], 5)
        F.kasten((x, y, z + .03), (.66, .50, .05), HOLZ[1], .01)
        for a in (0, .9, 1.57, 2.2, 3.14): seil(F, [(x + q, y + math.cos(a) * .24, z + math.sin(a) * .40 + .02) for q in (-.30, .30)], .012)
    for x, z, c in ((-9.0, 1.9, ROT), (-9.16, 1.6, KALK), (-8.92, 1.45, GLUT)): F.kugel((x, .98, z), (.13, .13, .17), c, 9, 7, GLANZ)
    F.schlauch([(8.35, 2.7, .8), (8.35, 2.7, 2.5)], [.09, .07], HOLZ[1], 7); F.schlauch([(8.35, 2.7, 2.42), (8.85, 2.7, 2.48)], .05, HOLZ[1], 6)
    F.schlauch([(8.8, 2.7, z) for z in (2.40, 2.30, 2.08, 1.98)], [.05, .13, .17, .23], A.MESSING, 12, GLANZ)
    # Hölzerne Führungen der Aufzüge, im Wasser verankert
    for s in (-1, 1):
        for d in (-.55, .55):
            F.schlauch([(s * 5.7 + d, 1.75, -8), (s * 5.7 + d, 1.75, 5.0)], .10, ton(aus(HOLZ)), 7)
            F.schlauch([(s * 5.7 + d, 1.75, -4.2), (s * 5.7 + d, 1.75, -3.7)], .15, SEEPOCKE, 7)
        F.kasten((s * 5.7, 1.75, 4.95), (1.5, .26, .24), HOLZ[1], .03)
        F.schlauch([(s * 5.7, 1.52, 5.02), (s * 5.7, 1.68, 5.02)], .27, EISEN, 14, GLANZ, quer=(1, 0, 0))
        for zz in (-3, -.6, 2.4): F.kasten((s * 5.7, 1.86, zz), (1.4, .10, .16), ton(HOLZ[3]), .02)
        for k in range(26): F.kasten((s * 5.7 - .10, 1.50, 4.6 - k * .36), (.05 if k % 2 else .10, .10 if k % 2 else .04, .22), ROST, .01, GLANZ)

    # Strandgras und Grasnelken an den Rändern und hinten
    def buesche(x0, x1, z, hinten, n):
        for _ in range(n):
            x, y = R.uniform(x0 + .3, x1 - .3), R.uniform(1.3, hinten)
            if abs(x) < 1.6 and 1.5 < y < 7.4 or (-4.7 < x < -1.7 and 3 < y < 6.7): continue
            for _ in range(R.randint(9, 16)): L.blatt((x + streu(.10), y + streu(.10), z), (R.gauss(0, .35), R.gauss(-.1, .3), 1), R.uniform(.28, .62), ton(aus(STRAND)), R.uniform(.6, 1), .22)
            if R.random() < .5:
                for _ in range(R.randint(3, 7)): L.bluete((x + streu(.16), y + streu(.14) - .05, z + R.uniform(.18, .34)), (streu(.3), -.6, .8), .085, aus(NELKE))
    buesche(-4.6, 4.6, 0, 7.6, 70)
    for s in (-1, 1): buesche(*sorted((s * 6.8, s * 11.8)), .9, 3.4, 34)
    for x0, x1, z in ((-4.5, 4.5, -.02), (-11.7, -6.9, .88), (6.9, 11.7, .88)):      # Polster, die vorn über die Kante hängen
        x = x0 + .5
        while x < x1 - .5:
            if R.random() < .6:
                for _ in range(8): L.blatt((x + streu(.16), -1.82 + streu(.05), z - .02), (streu(.5), -.8, -.35 + streu(.3)), R.uniform(.16, .30), ton(aus(STRAND)), R.uniform(.55, 1), .34)
                if R.random() < .5: L.bluete((x, -1.95, z - .10), (0, -1, .3), .09, aus(NELKE))
            x += R.uniform(.35, .8)
    return F, L


def rund(rad, z, n=24):
    return [(math.cos(2 * math.pi * i / n) * rad, math.sin(2 * math.pi * i / n) * rad, z) for i in range(n + 1)]


def lampenhaus():
    """Dreht sich mit der Scheibe. Ursprung auf der Achse, Höhe wie im Spiel."""
    F, o = Form(), 5.8
    F.schlauch([(0, 0, o + z) for z in (-.46, -.36, -.04, .02)], [1.75, 2.28, 2.34, 2.20], [EISEN, EISEN, A.KUPFER, EISEN], 36, GLANZ)
    F.schlauch([(0, 0, o + z) for z in (0, .62, .74, .84)], [1.55, 1.46, 1.72, 1.72], [KALK, KALK, KALK2, KALK2], 24)
    for x, y, _ in rund(1.64, 0)[:-1]: F.schlauch([(x, y, o + .84), (x, y, o + 1.22)], .022, EISEN, 5, GLANZ)
    F.schlauch(rund(1.64, o + 1.22), .034, A.MESSING, 6, GLANZ)
    for i in range(12):
        a = 2 * math.pi * i / 12; F.kasten((math.cos(a) * 1.26, math.sin(a) * 1.26, o + 1.75), (.08, .08, 1.9), EISEN, .015, GLANZ, dreh=a)
    for z in (1.40, 2.05): F.schlauch(rund(1.27, o + z), .028, EISEN, 5, GLANZ)
    for i in range(7):      # Fresnel-Linse: gläserne Ringe um die Glut
        z = o + 1.18 + i * .18; w = .52 + .16 * math.sin(math.pi * i / 6)
        F.schlauch([(0, 0, z - .06), (0, 0, z), (0, 0, z + .06)], [w - .07, w, w - .07], farbe("#ffe2a0"), 18, LICHT)
    kup = [(1.62, 2.66), (1.72, 2.74), (1.60, 2.95), (1.30, 3.35), (.86, 3.72), (.40, 3.98), (.16, 4.10), (.13, 4.24)]
    F.schlauch([(0, 0, o + z) for _, z in kup], [r for r, _ in kup], [A.KUPFER, A.KUPFER, ROT, ROT, ROT, ROT2, A.KUPFER, A.MESSING], 24, GLANZ, rippen=.10)
    F.kugel((0, 0, o + 4.36), .19, A.MESSING, 12, 8, GLANZ)
    F.schlauch([(0, 0, o + 4.4), (0, 0, o + 5.3)], [.035, .012], EISEN, 6, GLANZ)
    for n in range(3):      # Zugstangen zu den drei Plattformen. Winkel wie im Spiel: 0 zeigt zur Kamera
        for w in (.16, .785, 1.41):
            a = w + n * 2 * math.pi / 3; d = Vector((math.sin(a), -math.cos(a), 0))
            F.schlauch([Vector((0, 0, o + 2.72)) + d * 1.6, Vector((0, 0, o + .05)) + d * 4.3], .035, EISEN, 6, GLANZ)
            F.kugel(Vector((0, 0, o + .08)) + d * 4.3, .11, A.MESSING, 8, 6, GLANZ)
    return F


def korb():
    """Aufzug: Bohlen, Eisenrahmen, Laterne darunter. Oberkante bei 0, Breite 1,9."""
    F = Form()
    for i in range(7): F.kasten((-.95 + (i + .5) * 1.9 / 7, 0, -.07), (1.9 / 7 - .02, 2.3, .13), ton(aus(HOLZ), .1), .015)
    for s in (-1, 1):
        F.kasten((0, s * 1.12, -.16), (1.9, .10, .16), EISEN, .02, GLANZ); F.kasten((s * .88, 0, -.17), (.10, 2.2, .14), EISEN, .02, GLANZ)
        F.schlauch([(s * .55, 1.3, -.1), (s * .55, 1.55, .25)], .05, EISEN, 6, GLANZ)
    F.kasten((0, -1.19, -.10), (1.9, .05, .12), GLUT, .01, LICHT)
    F.schlauch([(0, 0, -.2), (0, 0, -.42)], .02, EISEN, 5, GLANZ)
    F.kugel((0, 0, -.55), (.13, .13, .16), WARM, 9, 7, LICHT)
    F.schlauch([(0, 0, -.40), (0, 0, -.46)], [.05, .14], EISEN, 8, GLANZ)
    return F


def rumpf(F, l, b, h, c, c2, bug=.9, heck=.55):
    """Schiffsrumpf entlang X, Bug nach +X, Wasserlinie bei 0."""
    ringe, farb = [], []
    for i in range(15):
        t = i / 14; x = (t - .5) * l
        w = b / 2 * (min(1, (t + heck * .35) * 3.2) ** .5 if t < .3 else 1 if t < .55 else max(.03, 1 - ((t - .55) / .45) ** 2.2))
        spr = h * (1 + .55 * max(0, (t - .55) / .45) ** 2 + .30 * max(0, (.25 - t) / .25) ** 2)
        ringe.append([(x + bug * max(0, t - .7) * z / h, y * w, z) for y, z in ((-.05, -.9), (-.72, -.5), (-.98, .1), (-1.0, spr * .72), (-1.03, spr), (1.03, spr), (1.0, spr * .72), (.98, .1), (.72, -.5), (.05, -.9))])
        farb += [ton(q, .04) for q in (c2, c2, c, c, KALK, KALK, c, c, c2, c2)]
    F.ringe(ringe, farb)


def segel(F, x, z0, z1, b0, b1, bauch, c):
    """Geblähtes Rahsegel quer zur Fahrtrichtung."""
    ringe, farb = [], []
    for i in range(7):
        t = i / 6; z = z0 + (z1 - z0) * t; b = b0 + (b1 - b0) * t
        q = [(x + bauch * math.sin(math.pi * t) * math.cos(math.pi * (j / 6 - .5)), (j / 6 - .5) * b) for j in range(7)]
        ringe.append([(u + .04, y, z) for u, y in q] + [(u - .04, y, z) for u, y in reversed(q)]); farb.append(ton(c, .06))
    F.ringe(ringe, farb)


def segler():
    """Alter Dreimaster unter vollen Segeln, mit Hecklaterne."""
    F = Form(); rumpf(F, 12, 3.0, 1.7, farbe("#4a2b2a"), farbe("#27181f"), 1.6)
    F.kasten((-4.9, 0, 2.3), (2.0, 2.5, 1.2), farbe("#6b3a30"), .1)
    for y in (-.75, 0, .75): F.kasten((-5.93, y, 2.4), (.06, .44, .5), WARM, 0, LICHT)
    for i in range(6):
        for s in (-1, 1): F.kasten((-3.2 + i * 1.25, s * 1.48, .82), (.42, .10, .34), GLUT if i % 2 else WARM, 0, LICHT)
    F.schlauch([(5.6, 0, 2.2), (8.6, 0, 3.6)], [.14, .05], HOLZ[0], 6)
    tuch = farbe("#e8d3b0")
    for x, h, b in ((-3.4, 8.2, 3.6), (.2, 10.6, 4.6), (3.6, 9.2, 4.0)):
        F.schlauch([(x, 0, 1), (x, 0, h + .8)], [.16, .06], HOLZ[1], 7)
        for k, (u, o) in enumerate(((.24, .52), (.55, .78), (.81, .96))):
            segel(F, x + .15, h * u + .6, h * o + .5, b * (1.05 - k * .20), b * (.90 - k * .20), .75 - k * .12, misch(tuch, ROT, .55 if (k == 1 and x == .2) else 0))
            F.schlauch([(x + .1, -b * (.48 - k * .09), h * o + .55), (x + .1, b * (.48 - k * .09), h * o + .55)], .06, HOLZ[1], 5, quer=(0, 0, 1))
    F.teil([(4.0, 0, 8.6), (8.3, 0, 3.6), (4.2, 0, 3.0), (4.0, .06, 8.6), (8.3, .06, 3.6), (4.2, .06, 3.0)], [(0, 1, 2), (3, 5, 4), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)], tuch)
    F.kugel((-6.1, 0, 3.6), .26, WARM, 8, 6, LICHT); F.kugel((.2, 0, 11.6), .15, WARM, 7, 5, LICHT)
    return F


def dampfer():
    """Kleiner Küstendampfer mit hellen Fenstern und zwei Schornsteinen."""
    F = Form(); rumpf(F, 15, 3.4, 1.9, farbe("#28405c"), farbe("#7a2b2b"), 1.0)
    F.kasten((-1, 0, 2.6), (8.6, 2.7, 1.3), KALK, .08); F.kasten((-.4, 0, 3.75), (5.6, 2.2, 1.0), KALK, .08); F.kasten((2.2, 0, 4.7), (1.7, 1.9, .95), HOLZ[2], .08)
    for s in (-1, 1):
        for i in range(10): F.kasten((-4.6 + i * .80, s * 1.37, 2.65), (.40, .06, .46), WARM, 0, LICHT)
        for i in range(7): F.kasten((-2.7 + i * .74, s * 1.12, 3.8), (.38, .06, .42), WARM, 0, LICHT)
        for i in range(7): F.kugel((-5.4 + i * 1.65, s * 1.62, 1.05), .17, GLUT, 7, 5, LICHT)
    for x in (-2.4, .1):
        F.schlauch([(x, 0, 4), (x - .25, 0, 6.6)], [.48, .44], [ROT, ROT], 14); F.schlauch([(x - .25, 0, 6.6), (x - .29, 0, 7.1)], .46, farbe("#1c1a24"), 14)
    F.schlauch([(4.8, 0, 2), (4.8, 0, 7.6)], [.10, .04], HOLZ[1], 6); F.kugel((4.8, 0, 7.7), .17, WARM, 7, 5, LICHT)
    return F


def kutter():
    """Fischkutter mit Netzbaum und Positionslicht."""
    F = Form(); rumpf(F, 6.4, 2.2, 1.2, farbe("#2f7a6a"), farbe("#8a3a2c"), .7)
    F.kasten((-1.0, 0, 1.9), (1.7, 1.4, 1.5), KALK, .06); F.kasten((-1.0, 0, 2.75), (2.0, 1.7, .14), ROT, .04)
    for s in (-1, 1): F.kasten((-1.0, s * .72, 2.1), (1.1, .05, .5), WARM, 0, LICHT)
    F.kasten((-.13, 0, 2.1), (.05, 1.0, .5), WARM, 0, LICHT)
    F.schlauch([(.7, 0, 1), (.7, 0, 5.0)], [.09, .04], HOLZ[0], 6); F.schlauch([(.7, 0, 2), (-2.6, 0, 4.0)], [.07, .04], HOLZ[0], 6)
    F.schlauch([(.7, 0, 4.8), (-2.6, 0, 4.0), (-3.0, 0, 1.4)], .025, SEIL, 5); F.schlauch([(.7, 0, 4.8), (3.4, 0, 1.9)], .025, SEIL, 5)
    F.kugel((.7, 0, 5.1), .16, WARM, 7, 5, LICHT); F.kugel((3.1, 0, 2.1), .11, farbe("#53ff9a"), 6, 5, LICHT)
    return F


def boje():
    F = Form()
    F.schlauch([(0, 0, z) for z in (-.7, -.1, .30, .42)], [.35, .85, .85, .55], [ROT2, ROT, ROT, KALK], 14, GLANZ)
    for i in range(4):
        a = math.pi / 4 + i * math.pi / 2; F.schlauch([(math.cos(a) * .50, math.sin(a) * .50, .4), (math.cos(a) * .16, math.sin(a) * .16, 2.0)], .045, EISEN, 6, GLANZ)
    F.schlauch([(0, 0, z) for z in (1.55, 1.46, 1.22, 1.12)], [.04, .13, .18, .24], A.MESSING, 10, GLANZ)
    F.kasten((0, 0, 2.02), (.46, .46, .07), KALK, .02); F.kugel((0, 0, 2.20), .17, farbe("#ff4a35"), 9, 7, LICHT)
    return F


def wal():
    """Buckelwal, Kopf nach +X. Springt ab und zu weit draußen."""
    F = Form(); o, u = farbe("#2c4668"), farbe("#c9d4dc")
    ringe, farb = [], []
    for x, z, b, h in ((-5.2, .50, .10, .10), (-4.4, .35, .30, .28), (-3.0, .15, .62, .60), (-1.2, 0, 1.12, 1.05), (.6, 0, 1.42, 1.30), (2.2, .02, 1.36, 1.18), (3.6, .06, 1.02, .82), (4.6, .10, .58, .42), (5.0, .12, .12, .10)):
        for j in range(16):
            a = 2 * math.pi * j / 16; farb.append(misch(o, u, max(0, min(1, -math.sin(a) * 2.2 - .5)) * (.55 if j % 2 == 0 and x > -1 else 1)))
        ringe.append([(x, math.cos(2 * math.pi * j / 16) * b, z + math.sin(2 * math.pi * j / 16) * h) for j in range(16)])
    F.ringe(ringe, farb)
    for s in (-1, 1):
        F.schlauch([(1.8, s * 1.1, -.4), (1.3, s * 2.4, -.7), (.3, s * 3.9, -.5)], [(.55, .14), (.48, .10), (.10, .03)], [o, misch(o, u, .4), u], 8, quer=(1, 0, 0))
        F.schlauch([(-5.0, 0, .5), (-5.7, s * .9, .62), (-6.3, s * 2.0, .75)], [(.45, .12), (.50, .09), (.10, .03)], [o, o, misch(o, u, .5)], 8, quer=(1, 0, 0))
        F.kugel((3.3, s * .98, .05), .09, farbe("#0b0e18"), 7, 5, GLANZ)
    F.schlauch([(-1.6, 0, 1.0), (-2.2, 0, 1.45)], [(.45, .10), (.10, .03)], o, 6, quer=(1, 0, 0))
    return F


def moewe():
    F = Form(); w, g, s_ = farbe("#f7f4f2"), farbe("#a9b4c8"), farbe("#2b2c3c")
    F.schlauch([(-.27, 0, .0), (-.12, 0, .02), (.01, 0, .04), (.12, 0, .10), (.19, 0, .15), (.24, 0, .14), (.31, 0, .12)], [(.055, .012), (.055, .05), (.09, .095), (.07, .08), (.056, .058), (.02, .02), (.006, .006)], [w, w, w, w, w, A.MESSING, GLUT], 7, quer=(0, 1, 0))
    for s in (-1, 1):
        F.ringe([[(v, s * y, .03), (h, s * y, .03), (h, s * y, .03 + d), (v, s * y, .03 + d)] for v, h, y, d in ((.08, -.06, .03, .015), (.08, -.07, .22, .01), (.0, -.08, .42, .005), (-.07, -.10, .52, .002))], [g, g, g, s_])
    return F


def riff(n):
    """Einzelne Felsnadeln im Meer, Wasserlinie bei 0."""
    F = Form()
    for i in range(n):
        a = R.uniform(0, 6.28); d = R.uniform(0, 1.7) * (.4 + n / 16)
        saeule(F, math.cos(a) * d, math.sin(a) * d * .8, R.uniform(.40, .62), R.uniform(2.4, 4.6) * (1 - d / 3.6) - 4.6, -9, "moos" if R.random() < .3 else "")
    for q in F.p: q.z += 5.2
    return F


def insel():
    """Ferne Steilküste, auf der ein Dorf Platz hat."""
    F = Form(); ringe, farb = [], []
    for i in range(29):
        t = i / 28; x = (t - .5) * 78; h = (6.5 + 5.5 * math.sin(t * 7.1 + 1) * math.sin(t * 3.0) + 2.0 * math.sin(t * 23)) * math.sin(math.pi * min(max(t, .02), .98)) ** .45
        ringe.append([(x, y, z) for y, z in ((-11, -2), (-9.2 + R.uniform(-.7, .7), h * .32), (-8.4 + R.uniform(-.6, .6), h * .66), (-7.6, h), (-2, h * 1.18), (8, h * 1.35), (12, -2))])
        farb += [ton(c, .12) for c in (NASS, BASALT[2], BASALT[3], MOOS[1], MOOS[3], MOOS[3], NASS)]
    F.ringe(ringe, farb)
    for _ in range(46):      # Dorf: dicht am Hafen, nach außen lockerer
        i = min(26, max(2, int(R.gauss(15, 5.5)))); ring = ringe[i]; t = R.random()
        a, b = Vector(ring[3]), Vector(ring[4]); p = a.lerp(b, t); g = R.uniform(.9, 1.5); x = p.x + R.uniform(-1.2, 1.2)
        F.kasten((x, p.y, p.z + g * .6), (g * 1.5, g * 1.2, g * 1.8), ton(misch(KALK, aus(PLATTE), R.random() * .5), .1), .03)
        F.teil([(x - g * .85, p.y - g * .7, p.z + g * 1.4), (x + g * .85, p.y - g * .7, p.z + g * 1.4), (x, p.y - g * .7, p.z + g * 2.3), (x - g * .85, p.y + g * .7, p.z + g * 1.4), (x + g * .85, p.y + g * .7, p.z + g * 1.4), (x, p.y + g * .7, p.z + g * 2.3)],
               [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (0, 3, 4, 1)], ton(aus((ROT2, A.SCHIEFER[0], HOLZ[1])), .1))
        for k in (-1, 0, 1):
            if R.random() < .72: F.kasten((x + k * g * .45, p.y - g * .61, p.z + g * R.choice((.45, .95))), (g * .24, .08, g * .34), aus((WARM, WARM, GLUT)), 0, LICHT)
    return F


EINZELN = (("lampenhaus", lampenhaus, .8), ("korb", korb, .5), ("segler", segler, 1.5), ("dampfer", dampfer, 1.2), ("kutter", kutter, .8), ("boje", boje, .4), ("wal", wal, 1.0), ("moewe", moewe, .1),
           ("riff_a", lambda: riff(9), 1.4), ("riff_b", lambda: riff(5), 1.2), ("insel", insel, 5))

if __name__ == "__main__":
    leeren()
    F, L = alles()
    F.netz("klippen", kante=32, schatten=1.3, strahlen=26); L.netz("laub_klippen")
    if "bilder" not in sys.argv:
        for n, f, s in EINZELN: f().netz(n, kante=35, schatten=s, strahlen=24)
        ausgeben("leuchtturm")
    else:
        h = lampenhaus().netz("lampenhaus", kante=35, schatten=.8); h.location = (0, 5, 0)
        for s in (-1, 1): k = korb().netz("korb"); k.location = (s * 5.7, 0, 1.6 + s)
        x = -40
        for n, f, s in EINZELN[2:10]:
            o = f().netz(n, kante=35, schatten=s, strahlen=16); o.location = (x, 60, 0); x += 11
        studio(1500, 860, 32)
        for n, auge, ziel, br in (("vorn", (0, -22, 4.5), (0, 0, 3.2), 32), ("seite", (-19, -9, 6), (0, 2, 2), 34), ("schraeg", (9, -11, 5), (1, 3, 2.4), 38)):
            kamera(auge, ziel, br); bild("turm_" + n)
        kamera((0, 20, 10), (0, 60, 3), 30); bild("turm_dinge")
