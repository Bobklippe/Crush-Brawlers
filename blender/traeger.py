"""Beepbobs Arena: Flugdeck eines Trägerschiffs im Erdorbit. Deck mit Rumpf, Aufzug, Raumschiffe, Aufbauten mit Scanner, Radar und Hangars.
Aufruf: python blender/traeger.py [bilder | schiffe], danach node werkzeuge/traeger.mjs packe

Alle Maße stehen hier wie im Spiel: x nach rechts, y nach oben, z zur Kamera. `O` rechnet sie in Blenders Achsen um.
Begehbare Flächen müssen zu TRAEGER in src/regeln/arena.ts und LIFT in src/regeln/traeger.ts passen.
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import *

R = random.Random(21)
STAHL, HELL, PANZER, DUNKEL, SCHWARZ = farbe("#434d62"), farbe("#6d7990"), farbe("#98a3b6"), farbe("#222938"), farbe("#0e1118")
ORANGE, GELB, ROT, KUPFER, BLAU = farbe("#c65f1f"), farbe("#cf9a1d"), farbe("#a52a22"), farbe("#9a5a34"), farbe("#2c4f86")
TUERKIS, WARM, GLUTROT, KNOPFGRUEN, EISBLAU, WEISS = farbe("#22d8e2"), farbe("#ffb45e"), farbe("#ff3a22"), farbe("#58e06a"), farbe("#5aa8ff"), farbe("#dfe6f0")
KNOEPFE = (TUERKIS, TUERKIS, WARM, GLUTROT, KNOPFGRUEN, EISBLAU)


def O(x, y, z): return Vector((x, -z, y))


def ton(c, s=.12):
    k = 1 + R.uniform(-s, s)
    return tuple(x * k for x in c)


class B(Form):
    def k(self, x0, x1, y0, y1, z0, z1, c, mat=MATT, f=.02):
        if sorted((abs(x1 - x0), abs(y1 - y0), abs(z1 - z0)))[1] < .15: f = 0   # an dünnen Teilen sieht man die Fase nie
        self.kasten(O((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (abs(x1 - x0), abs(z1 - z0), abs(y1 - y0)), c, f, mat)

    def r(self, punkte, d, c, mat=GLANZ, seg=8):
        self.schlauch([O(*p) for p in punkte], d, c, seg, mat)

    def kreis(self, m, r, d, c, mat=GLANZ, achse="z", n=28, seg=6):
        p = []
        for i in range(n + 1):
            a = i / n * 2 * math.pi; u, v = math.cos(a) * r, math.sin(a) * r
            p.append((m[0] + u, m[1] + v, m[2]) if achse == "z" else (m[0] + u, m[1], m[2] + v) if achse == "y" else (m[0], m[1] + u, m[2] + v))
        self.r(p, d, c, mat, seg)

    def prisma(self, umriss, z0, z1, c, mat=MATT, klein=1.0):
        """Umriss in der Bildebene (x, y), von z0 hinten bis z1 vorn. Vorn um `klein` verkleinert."""
        mx = sum(p[0] for p in umriss) / len(umriss); my = sum(p[1] for p in umriss) / len(umriss)
        self.ringe([[O(x, y, z0) for x, y in umriss], [O(mx + (x - mx) * klein, my + (y - my) * klein, z1) for x, y in umriss]], c, mat)

    def eck(self, punkte, c, mat=MATT):
        """Einzelne flache Marke. Sie muss gegen den Uhrzeigersinn zum Betrachter zeigen, sonst dreht `hin` sie um."""
        P = [O(*p) for p in punkte]; n = (P[1] - P[0]).cross(P[2] - P[0])
        if n.z < -1e-9 or (abs(n.z) <= 1e-9 and n.y > 0): P = P[::-1]
        a = len(self.p); self.p += P; self.f.append(tuple(range(a, a + len(P)))); self.c += [c] * len(P); self.m += [mat] * len(P); self.w += [{}] * len(P)

    def keil(self, unten, oben, c, mat=MATT):
        """Körper zwischen zwei gleich langen Umrissen."""
        n = len(unten); self.teil([O(*p) for p in unten + oben], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)], c, mat)


LEDS, STROM, SCHIRM = B(), B(), B()   # blinkende Lämpchen, pulsierende Energieleitungen, Bildschirme: eigene Shader im Spiel


def led(x, y, z, c=None, g=.05, blinkt=False, F=None):
    (LEDS if blinkt or F is None else F).k(x - g / 2, x + g / 2, y - g / 2, y + g / 2, z - .02, z + .02, c or R.choice(KNOEPFE), LICHT, 0)


def platten(F, x0, x1, y0, y1, z, tief=.10, c=STAHL, art=1.0, gross=1.3):
    """Teilt eine Wand in unregelmäßige Panzerplatten mit Gittern, Klappen, Knopffeldern und Rohrstücken."""
    b, h = x1 - x0, y1 - y0
    if (b > gross or h > gross * .75) and (b > .5 or h > .5):
        t = R.uniform(.36, .64)
        if b > h * 1.15:
            platten(F, x0, x0 + b * t, y0, y1, z, tief, c, art, gross); platten(F, x0 + b * t, x1, y0, y1, z, tief, c, art, gross)
        else:
            platten(F, x0, x1, y0, y0 + h * t, z, tief, c, art, gross); platten(F, x0, x1, y0 + h * t, y1, z, tief, c, art, gross)
        return
    g = .018; d = tief * R.uniform(.35, 1); w = R.random() / art; mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    farb = ton(misch(c, R.choice((HELL, DUNKEL, STAHL, PANZER)), R.uniform(0, .45)))
    if w < .16 and b > .35 and h > .28:       # Lüftungsgitter, manchmal glüht es dahinter
        F.k(x0 + g, x1 - g, y0 + g, y1 - g, z - .02, z + .02, SCHWARZ, MATT, 0); n = max(3, int(h / .10))
        if R.random() < .35: F.k(x0 + .06, x1 - .06, y0 + .05, y1 - .05, z + .02, z + .034, ORANGE, LICHT, 0)
        for i in range(n):
            y = y0 + g + (h - 2 * g) * (i + .5) / n; F.k(x0 + .03, x1 - .03, y - .022, y + .022, z, z + d + .03, STAHL, GLANZ, 0)
    elif w < .30 and b > .3 and h > .22:      # Knopffeld
        F.k(x0 + g, x1 - g, y0 + g, y1 - g, z, z + d, DUNKEL, GLANZ, .02); nx, ny = min(7, int(b / .11)), min(4, int(h / .11))
        grund = R.choice((TUERKIS, TUERKIS, EISBLAU, WARM)); schirm_ = b > .6 and h > .35     # Anzeige links, Tasten rechts, eine Farbe je Feld
        if schirm_: SCHIRM.k(x0 + .07, x0 + b * .52, y0 + .08, y1 - .08, z + d, z + d + .045, TUERKIS, LICHT, 0)   # dünner flackert es nach dem Packen
        for i in range(nx):
            for j in range(ny):
                if (schirm_ and i < nx * .58) or R.random() < .30: continue
                led(x0 + b * (i + .7) / (nx + .4), y0 + h * (j + .7) / (ny + .4), z + d + .012, GLUTROT if R.random() < .08 else grund, .036, R.random() < .3, F)
    elif w < .42 and h > .3:                   # Rohrstücke in einer Nische
        F.k(x0 + g, x1 - g, y0 + g, y1 - g, z - .02, z + .01, SCHWARZ, MATT, 0)
        for i in range(max(2, int(h / .14))):
            y = y0 + .08 + i * .14; F.r([(x0 + .02, y, z + .06), (x1 - .02, y, z + .06)], R.uniform(.025, .05), R.choice((KUPFER, HELL, PANZER, ORANGE)), GLANZ, 6)
    else:
        F.k(x0 + g, x1 - g, y0 + g, y1 - g, z - .02, z + d, farb, GLANZ if R.random() < .4 else MATT, .03)
        if R.random() < .4 and b > .4 and h > .3: F.k(mx - b * .28, mx + b * .28, my - h * .26, my + h * .26, z + d, z + d + .025, ton(farb), MATT, .012)
        if R.random() < .3: led(x0 + .09, y1 - .09, z + d + .01, None, .05, True)
        if R.random() < .12 and b > .5: F.k(x0 + .08, x1 - .08, y0 + .06, y0 + .10, z + d, z + d + .035, ORANGE, MATT, 0)


def strom(p, d=.035): STROM.schlauch([O(*q) for q in p], d, TUERKIS, 6, LICHT)


def buendel(F, p, n=4, d=.035, weit=.05):
    """Kabelbündel: mehrere Kabel nebeneinander."""
    for i in range(n):
        a = i / n * 6.283; F.r([(x + math.cos(a) * weit, y + math.sin(a) * weit + R.uniform(-.01, .01), z + math.sin(a) * weit * .5) for x, y, z in p], d, R.choice((SCHWARZ, DUNKEL, ROT, BLAU, KUPFER)), MATT, 5)


def schraffur(F, x, s, y0, y1, z, n, weit=.13):
    """Schräge Warnstreifen auf einer Vorderkante, von x aus in Richtung s."""
    for i in range(n):
        q = x + s * (.05 + i * weit); F.eck([(q, y0, z), (q + s * weit * .5, y0, z), (q + s * weit * .9, y1, z), (q + s * weit * .4, y1, z)], GELB)


def pult(F, x, z, b=1.0):
    """Bedienpult mit schrägem Bildschirm und Knöpfen."""
    F.k(x - b / 2 + .04, x + b / 2 - .04, 0, .60, z - .28, z + .06, STAHL, GLANZ, .03)
    F.k(x - b / 2 - .04, x + b / 2 + .04, 0, .09, z - .36, z + .16, DUNKEL, MATT, .02)
    F.keil([(x - b / 2, .50, z + .08), (x - b / 2, .58, z + .16), (x - b / 2, .92, z - .24), (x - b / 2, .84, z - .32)], [(x + b / 2, .50, z + .08), (x + b / 2, .58, z + .16), (x + b / 2, .92, z - .24), (x + b / 2, .84, z - .32)], HELL, GLANZ)

    def auf(u0, u1, v0, v1): return [(x + (u - .5) * b, .592 + .34 * v, z + .168 - .40 * v) for u, v in ((u0, v0), (u1, v0), (u1, v1), (u0, v1))]
    SCHIRM.eck(auf(.08, .60, .42, .94), TUERKIS, LICHT)
    n = int(b * 9)
    for i in range(n):
        for j in range(2):
            u, v = .08 + .84 * i / n, .10 + j * .16; (LEDS if R.random() < .5 else F).eck(auf(u, u + .05, v, v + .10), R.choice(KNOEPFE), LICHT)
    for j in range(3): F.eck(auf(.68, .92, .45 + j * .17, .54 + j * .17), R.choice(KNOEPFE), LICHT)


MARKE = .018   # Höhe aufgemalter Linien. Beim Packen wird auf 4 mm gerundet, dünner aufgetragen flackern sie (werkzeuge/deckungsgleich.mjs)


def deckteil(F, a, b):
    m = (a + b) / 2; nx = round((b - a) / 1.2); dx = (b - a) / nx; dz = 9.05 / 8
    F.k(a + .02, b - .02, -.30, -.035, -7.5, 1.80, SCHWARZ, MATT, 0)
    for i in range(nx):                 # Deckplatten mit Fugen, jede etwas anders
        for j in range(8):
            x0, z0 = a + dx * i, -7.5 + dz * j; g = .014
            F.k(x0 + g, x0 + dx - g, -.10, 0, z0 + g, z0 + dz - g, ton(misch(STAHL, HELL if (i + j) % 3 == 0 else DUNKEL, R.uniform(.0, .35)), .14), MATT, .012)
            if R.random() < .22: F.k(x0 + .15, x0 + .55, 0, .006, z0 + .2, z0 + .5, DUNKEL, GLANZ, 0)
            if j > 2:
                for q in (.07, dx - .07): F.eck([(x0 + q - .018, .004, z0 + .05), (x0 + q + .018, .004, z0 + .05), (x0 + q + .018, .004, z0 + .086), (x0 + q - .018, .004, z0 + .086)], HELL)
    for z in (-3.05, 1.18):             # eingelassene Lichtleisten der Startbahn
        F.k(a + .45, b - .45, -.01, .006, z - .05, z + .05, SCHWARZ, MATT, 0); x = a + .55
        while x < b - .9: F.k(x, x + .42, .0, MARKE, z - .022, z + .022, TUERKIS, LICHT, 0); x += .72
    x = a + .55
    while x < b - .9: F.k(x, x + .55, 0, .005, -1.62, -1.52, PANZER, MATT, 0); x += 1.1
    for s, x in ((1, a), (-1, b)):      # Schachtkanten: schwarz-gelb schraffiert, mit Leitlicht
        F.k(min(x, x + s * .34), max(x, x + s * .34), 0, .006, -7.2, 1.45, SCHWARZ, MATT, 0)
        for i in range(17):
            z = -7.1 + i * .5; F.eck([(x + s * .03, MARKE, z), (x + s * .31, MARKE, z + .16), (x + s * .31, MARKE, z + .38), (x + s * .03, MARKE, z + .22)], GELB)
        F.k(x + s * .39 - .02, x + s * .39 + .02, 0, MARKE, -7.1, 1.4, ORANGE, LICHT, 0)
    # Vorderkante: gerundeter Stoßfänger, Lichtleiste in einer Nut, Schraffur nur an den Ecken
    F.k(a, b, -.34, 0, 1.55, 1.90, misch(PANZER, STAHL, .45), GLANZ, .05); F.k(a + .05, b - .05, -.46, -.34, 1.5, 1.76, SCHWARZ, MATT, 0); F.k(a + .1, b - .1, -.42, -.385, 1.76, 1.775, TUERKIS, LICHT, 0)
    x = a + .95
    while x < b - .9:
        F.k(x, x + .012, -.33, .004, 1.54, 1.905, DUNKEL, MATT, 0); F.k(x + .3, x + .62, -.22, -.10, 1.895, 1.91, DUNKEL, MATT, 0)
        for q in range(3): led(x + .37 + q * .09, -.16, 1.915, TUERKIS if q else WARM, .04, q == 1, F)
        x += 1.18
    schraffur(F, a, 1, -.30, -.05, 1.908, 4, .19); schraffur(F, b, -1, -.30, -.05, 1.908, 4, .19)
    # Rumpf darunter: Panzerplatten, eine Nische voller Rohre, dann verjüngt er sich zum Kiel
    F.k(a + .10, b - .10, -5.2, -.46, -7.4, 1.12, DUNKEL, MATT, 0)
    platten(F, a + .12, b - .12, -1.30, -.52, 1.14, .16, STAHL)
    F.k(a + .1, b - .1, -2.12, -1.36, .92, 1.13, SCHWARZ, MATT, 0)
    for i, (y, d, c) in enumerate(((-1.48, .055, KUPFER), (-1.63, .075, PANZER), (-1.83, .045, ORANGE), (-1.96, .06, HELL))):
        F.r([(a + .12, y, 1.21), (m - .7, y, 1.21), (m - .5, y - .05 * (i % 2), 1.27), (m + .5, y - .05 * (i % 2), 1.27), (m + .7, y, 1.21), (b - .12, y, 1.21)], d, c)
    strom([(a + .15, -2.08, 1.24), (m, -2.08, 1.24), (b - .15, -2.08, 1.24)], .032)
    x = a + .5
    while x < b - .3: F.k(x - .06, x + .06, -2.14, -1.34, 1.14, 1.32, STAHL, GLANZ, .02); x += 1.05
    platten(F, a + .12, b - .12, -3.45, -2.18, 1.12, .18, misch(STAHL, DUNKEL, .3), .8)
    F.k(a + .1, b - .1, -3.60, -3.46, 1.0, 1.36, PANZER, GLANZ, .04)
    platten(F, a + .5, b - .5, -4.4, -3.62, 1.02, .10, DUNKEL, 1.2, 1.2)
    F.ringe([[O(x, y, z) for x, z in ((a + e, -7.0 + e), (b - e, -7.0 + e), (b - e, 1.2 - e * .8), (a + e, 1.2 - e * .8))] for y, e in ((-3.6, .1), (-4.6, .45), (-5.8, 1.1), (-6.2, 1.5))], [STAHL, misch(STAHL, DUNKEL, .5), DUNKEL, SCHWARZ])
    for s in ((-1, 0, 1) if b - a > 6 else (-.6, .6)):   # Schwebetriebwerke am Kiel
        x = m + s * (b - a) * .30; F.r([(x, -4.7, .55), (x, -5.5, .6), (x, -6.0, .62)], [.34, .42, .52], STAHL, GLANZ, 16)
        F.r([(x, -5.98, .62), (x, -6.03, .62)], .44, EISBLAU, LICHT, 16); F.kreis((x, -5.5, .6), .46, .04, ORANGE, GLANZ, "y", 18, 5)
    for s, x in ((1, a), (-1, b)):      # Seitenwände der Schächte
        for i in range(5): F.k(min(x + s * .05, x + s * .12), max(x + s * .05, x + s * .12), -4.4, -.4, -6.6 + i * 1.6, -6.2 + i * 1.6, HELL, GLANZ, .02)
        for y in (-1.2, -2.3): F.r([(x + s * .04, y, -7), (x + s * .04, y, 1.0)], .06, KUPFER, GLANZ, 6)
        F.k(min(x, x + s * .08), max(x, x + s * .08), -.62, -.56, -7, 1.0, TUERKIS, LICHT, 0)
    F.r([(b - .16, -.5, 1.3), (b - .16, -1.4, 1.42), (b - .16, -3.5, 1.40), (b - .5, -4.4, 1.2)], .07, SCHWARZ, MATT, 7)


def tonne(F, x, z, c, h=.62, r=.24):
    F.r([(x, 0, z), (x, .05, z), (x, h - .05, z), (x, h, z)], [r * .92, r, r, r * .9], c, GLANZ, 14)
    for y in (h * .3, h * .7): F.kreis((x, y, z), r + .01, .022, STAHL, GLANZ, "y", 14, 5)


def kiste(F, x, z, b, h, c, y=0):
    F.k(x - b / 2, x + b / 2, y, y + h, z - b * .4, z + b * .4, c, MATT, .04)
    for s in (-1, 1): F.k(x + s * b * .36 - .035, x + s * b * .36 + .035, y - .001, y + h + .012, z - b * .41, z + b * .41, DUNKEL, GLANZ, .01)
    F.k(x - .09, x + .09, y + h * .5, y + h * .5 + .05, z + b * .4, z + b * .4 + .012, TUERKIS, LICHT, 0)


def deck():
    F = B()
    for a, b in ((-3.6, 3.6), (-11.6, -6.2), (6.2, 11.6)): deckteil(F, a, b)
    for s in (-1, 1):                   # Landekreise
        for i in range(24):
            w = i / 24 * 6.283; F.eck([(s * 9 + math.cos(q) * r, .011, -.85 + math.sin(q) * r) for r, q in ((1.45, w), (1.45, w + .17), (1.62, w + .17), (1.62, w))], GELB if i % 2 else PANZER)
        F.k(s * 9 - .5, s * 9 + .5, 0, .010, -.93, -.77, PANZER, MATT, 0)
        for d in (-.5, .5): F.k(s * 9 + d - .07, s * 9 + d + .07, 0, .011, -1.35, -.35, PANZER, MATT, 0)
    # Dächer (y 2,7) und Brücke (y 4,9): Kragarme mit Leitungen, sie kommen von Masten hinter der Kampfebene
    for a, b, y in ((-3.5, -1.3, 2.7), (1.3, 3.5, 2.7), (-1.3, 1.3, 4.9)):
        for i in range(3):
            for j in range(3):
                x0, w = a + (b - a) * i / 3, (b - a) / 3; F.k(x0 + .012, x0 + w - .012, y - .09, y, -3.3 + j * 1.38, -3.3 + (j + 1) * 1.38 - .02, ton(misch(STAHL, HELL, R.random() * .4)), MATT, .012)
        F.k(a, b, y - .20, y - .01, .78, .92, PANZER, GLANZ, .03); F.k(a + .06, b - .06, y - .27, y - .09, -3.35, .80, DUNKEL, MATT, .02); F.k(a + .12, b - .12, y - .262, y - .235, .80, .815, TUERKIS, LICHT, 0)
        schraffur(F, a, 1, y - .17, y - .04, .928, 3); schraffur(F, b, -1, y - .17, y - .04, .928, 3)
        for x in (a + .35, b - .35):    # Träger darunter
            F.prisma([(x - .06, y - .27), (x + .06, y - .27), (x + .06, y - .52), (x - .06, y - .52)], -3.3, .3, STAHL, GLANZ, .8)
            F.r([(x + .11, y - .33, -3.3), (x + .11, y - .33, .1), (x + .11, y - .22, .4)], .03, KUPFER)
        F.k((a + b) / 2 - .5, (a + b) / 2 + .5, y - .31, y - .27, -1.6, -.9, WARM, LICHT, 0)
    for s in (-1, 1):                   # Masten: tragen Dach und Brücke, daran Kabel und Rohre
        F.ringe([[O(s * 2.5 + u * w, y, -3.95 + v * t) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for y, w, t in ((0, .42, .5), (.5, .34, .42), (2.45, .24, .32))], STAHL, GLANZ)
        F.k(s * 2.5 - .52, s * 2.5 + .52, 0, .16, -4.6, -3.3, DUNKEL, MATT, .04); platten(F, s * 2.5 - .24, s * 2.5 + .24, .55, 2.1, -3.56, .06, HELL, .55, .5)
        F.r([(s * 2.2, 2.4, -3.9), (s * 1.75, 3.6, -3.9), (s * 1.15, 4.6, -3.4)], [.16, .13, .15], HELL, GLANZ, 10); F.r([(s * 2.6, 2.6, -3.7), (s * 2.0, 3.9, -3.7), (s * 1.1, 4.75, -3.2)], .05, ORANGE)
        buendel(F, [(s * 2.92, .1, -3.6), (s * 2.86, 1.2, -3.55), (s * 2.78, 2.3, -3.4), (s * 2.3, 2.62, -3.3)], 4, .028, .05); F.kreis((s * 1.75, 3.6, -3.9), .17, .05, STAHL, GLANZ, "y", 16)
        led(s * 3.42, 2.80, -3.2, GLUTROT, .10, True); led(s * 1.24, 5.0, -3.2, GLUTROT, .10, True)
    # Was auf dem Deck steht, immer hinter der Kampfebene
    pult(F, -1.35, -6.4, .95); pult(F, 3.02, -6.3, .9); pult(F, -10.5, -5.0, 1.3); pult(F, 7.2, -5.6, 1.1)
    tonne(F, -7.0, -5.4, ORANGE); tonne(F, -7.5, -5.8, ORANGE); tonne(F, -7.05, -5.95, BLAU, .8); tonne(F, 10.9, -5.2, BLAU); tonne(F, 10.4, -5.6, ORANGE, .8)
    kiste(F, -8.4, -6.2, .9, .62, BLAU); kiste(F, -8.3, -6.2, .6, .42, PANZER, .62); kiste(F, 8.6, -6.2, 1.0, .7, KUPFER); kiste(F, 9.5, -6.3, .7, .5, PANZER)
    for p in ([(-6.9, .05, -5.0), (-7.6, .05, -4.6), (-8.6, .05, -4.9), (-9.4, .05, -4.5), (-9.9, .3, -4.95)], [(10.8, .05, -4.9), (10.0, .05, -4.5), (9.0, .05, -4.8), (8.0, .05, -4.5), (7.6, .2, -5.3)]): F.r(p, .045, SCHWARZ, MATT, 6)
    for s in (-1, 1):
        for x in (3.42, 6.38): F.r([(s * x, 0, -4.6), (s * x, .34, -4.6)], .06, STAHL); led(s * x, .40, -4.6, GLUTROT, .12, True)
    return F


def lift():
    F = B(); h = 1.3
    for i in range(3):
        for j in range(4): x0, z0 = -h + 2 * h * i / 3, -4.3 + 1.45 * j; F.k(x0 + .012, x0 + 2 * h / 3 - .012, -.09, 0, z0 + .012, z0 + 1.45 - .012, ton(misch(STAHL, HELL, .25)), MATT, .012)
    F.k(-h, h, -.20, -.01, 1.5, 1.68, PANZER, GLANZ, .03); F.k(-h + .05, h - .05, -.34, -.09, -4.3, 1.5, DUNKEL, MATT, .02); F.k(-h + .1, h - .1, -.30, -.26, 1.5, 1.52, TUERKIS, LICHT, 0)
    schraffur(F, -h, 1, -.17, -.04, 1.688, 12, .205)
    for s in (-1, 1): F.k(s * (h - .10) - .02, s * (h - .10) + .02, 0, MARKE, -4.1, 1.35, ORANGE, LICHT, 0); F.k(s * 1.12 - .16, s * 1.12 + .16, -.5, .1, -4.6, -4.25, HELL, GLANZ, .04)
    for z in (-2.6, .2): F.r([(-1.0, -.38, z), (1.0, -.38, z)], .07, HELL); F.kreis((0, -.36, z), .3, .05, KUPFER, GLANZ, "y", 18)
    F.kreis((0, .004, -1.0), .62, .016, PANZER, MATT, "y", 24, 4)
    return F


def schacht():
    F = B()
    for s in (-1, 1):
        F.k(s * 1.12 - .10, s * 1.12 + .10, -5.6, 3.0, -4.90, -4.66, STAHL, GLANZ, .03)
        for i in range(17): F.k(s * 1.12 - .07, s * 1.12 + .07, -5.4 + i * .49, -5.3 + i * .49, -4.67, -4.60, HELL, GLANZ, 0)
        strom([(s * 1.27, -5.4, -4.7), (s * 1.27, -1, -4.7), (s * 1.27, 2.9, -4.7)], .022); led(s * 1.12, 3.24, -4.75, WARM, .10, True)
    F.k(-1.32, 1.32, 2.95, 3.15, -5.0, -4.6, PANZER, GLANZ, .05); F.r([(-.5, 3.05, -4.55), (.5, 3.05, -4.55)], .13, KUPFER, GLANZ, 12)
    F.k(-1.3, 1.3, -6, -.3, -7.4, -7.2, SCHWARZ, MATT, 0); platten(F, -1.2, 1.2, -5.8, -.5, -7.2, .16, DUNKEL, .8)
    for i in range(4): F.k(-1.1, 1.1, -5.0 + i * 1.2, -4.95 + i * 1.2, -7.05, -7.0, ORANGE, LICHT, 0)
    return F


def hangar(F, x, offen):
    """Sechseckiges Tor mit Lichtbögen. Offen sieht man hinein, zu hat es verzahnte Torblätter."""
    b, h = 2.35, 3.1; tor = [(x - b, 0), (x - b, h * .55), (x - b * .62, h), (x + b * .62, h), (x + b, h * .55), (x + b, 0)]
    bogen_ = lambda k, z, d, c, mat, seg: [F.schlauch([O(x + (xa - x) * k, ya * k, z), O(x + (xb - x) * k, yb * k, z)], d, c, seg, mat, quer=(0, 1, 0)) for (xa, ya), (xb, yb) in zip(tor, tor[1:])]
    bogen_(1, -7.55, .22, PANZER, GLANZ, 6); bogen_(1, -7.95, .14, STAHL, GLANZ, 6); bogen_(.90, -7.40, .035, WARM if offen else TUERKIS, LICHT, 5)
    if offen:
        for i in range(4): bogen_(1 - i * .035, -8.6 - i * 1.3, .16, DUNKEL, MATT, 5); bogen_((1 - i * .035) * .93, -8.4 - i * 1.3, .028, WARM, LICHT, 4)
        F.prisma(tor, -13.6, -13.4, DUNKEL); platten(F, x - 1.6, x + 1.6, .1, 2.6, -13.38, .1, STAHL, .7, .9)
        for s in (-1, 1):
            F.k(x + s * 2.2 - .12, x + s * 2.2 + .12, 0, 1.9, -13.4, -7.8, DUNKEL, MATT, 0); F.r([(x + s * 1.95, .9, -13), (x + s * 1.95, .9, -8)], .06, KUPFER)
            for i in range(2): F.k(x + s * 1.7 - .35, x + s * 1.7 + .35, 0, .5 + .3 * (i % 2), -12.6 + i * 1.5, -11.7 + i * 1.5, R.choice((BLAU, KUPFER, PANZER)), MATT, .04)
        F.k(x - 2.3, x + 2.3, -.1, .01, -13.5, -7.4, STAHL, MATT, 0)
        for s in (-.7, .7): F.k(x + s - .03, x + s + .03, .01, .02, -13, -7.4, WARM, LICHT, 0)
    else:
        F.prisma(tor, -8.3, -8.1, DUNKEL)
        for i in range(5):
            y = i * .6; o = 2.15 - max(0, y - 1.4) * .55; F.prisma([(x - 2.15, y), (x + 2.15, y), (x + o, y + .56), (x - o, y + .56)], -8.1, -7.72 + .06 * (i % 2), ton(HELL), GLANZ, .985)
        for i in range(8): q = x - .84 + i * .22; F.eck([(q, .72, -7.64), (q + .11, .72, -7.64), (q + .22, 1.08, -7.64), (q + .11, 1.08, -7.64)], GELB)
        for s in (-1, 1): F.k(x + s * 1.7 - .1, x + s * 1.7 + .1, 1.35, 1.5, -7.68, -7.6, GLUTROT, LICHT, 0)
    for s in (-1, 1): platten(F, x + s * 2.95 - .42, x + s * 2.95 + .42, .1, 2.9, -7.6, .18, STAHL, .6, .7); led(x + s * 2.6, 2.55, -7.30, GLUTROT if not offen else KNOPFGRUEN, .12, True)
    F.k(x - 3.4, x + 3.4, 3.15, 3.5, -13.6, -7.5, STAHL, MATT, .06); platten(F, x - 3.35, x + 3.35, 3.18, 3.48, -7.5, .10, HELL, .8, 1.0)
    F.prisma([(x - 3.4, 0), (x + 3.4, 0), (x + 3.4, 3.2), (x - 3.4, 3.2)], -13.8, -13.6, DUNKEL)
    for s in (-1, 1): F.k(x + s * 3.4 - .03, x + s * 3.4 + .03, 0, 3.2, -13.7, -7.6, STAHL, MATT, 0)


def hinten():
    F = B()
    # Mitte: flacher Technikgraben mit Leitungen, dahinter der Sockel des Scanners. Darüber bleibt die Erde frei
    F.k(-4.4, 4.4, -5, -.12, -16, -7.5, DUNKEL, MATT, 0); F.k(-4.3, 4.3, -.12, 0, -15, -7.5, STAHL, MATT, .02)
    platten(F, -3.35, 3.35, .02, .72, -10.1, .2, STAHL, .5, .85); F.k(-3.4, 3.4, 0, .75, -12, -10.12, DUNKEL, MATT, .04)
    F.r([(0, 0, -11.8), (0, .5, -11.8), (0, .9, -11.8), (0, 1.55, -11.8), (0, 1.75, -11.8)], [1.75, 1.6, 1.15, .95, 1.1], [DUNKEL, STAHL, HELL, STAHL, PANZER], GLANZ, 20); F.kreis((0, 1.72, -11.8), 1.10, .045, TUERKIS, LICHT, "y", 30, 6); F.kreis((0, .78, -11.8), 1.42, .05, ORANGE, GLANZ, "y", 30, 6)
    for i in range(10): w = i * .628 + .3; X, Z = math.cos(w) * 1.2, -11.8 + math.sin(w) * 1.2; F.k(X - .06, X + .06, .75, 1.3, Z - .06, Z + .06, PANZER, GLANZ, .02)
    for s in (-1, 1):
        F.k(s * 3.9 - .5, s * 3.9 + .5, 0, 1.9, -13, -9.2, STAHL, MATT, .06); platten(F, s * 3.9 - .48, s * 3.9 + .48, .05, 1.85, -9.2, .16, HELL, .45, .7); F.r([(s * 3.9, 1.9, -10.5), (s * 3.9, 2.25, -10.5)], [.36, .30], PANZER, GLANZ, 14); F.kreis((s * 3.9, 2.05, -10.5), .37, .03, TUERKIS, LICHT, "y", 18, 5)
        for y, d, c in ((.95, .10, KUPFER), (1.2, .08, PANZER), (1.42, .06, ORANGE)): F.r([(s * 3.5, y, -10.6), (s * 2.2, y, -10.6), (s * 1.9, y + .15, -10.9), (s * .9, y + .15, -11.3)], d, c)
        F.r([(s * 1.35, 1.6, -11.8), (s * 2.0, 2.5, -11.8), (s * 2.12, 3.6, -11.8), (s * 1.95, 4.2, -11.8)], [.17, .15, .12, .16], PANZER, GLANZ, 10); F.r([(s * 1.3, 1.7, -11.6), (s * 1.9, 2.5, -11.62), (s * 2.02, 3.4, -11.65)], .035, ORANGE)
        strom([(s * 3.45, .84, -10.05), (s * 1.5, .84, -10.05), (s * 1.25, 1.2, -10.6), (s * .85, 1.7, -10.75)], .045)
        F.k(min(s * 4.3, s * 40), max(s * 4.3, s * 40), -5, -.03, -16, -7.5, DUNKEL, MATT, 0)
    hangar(F, -7.7, True); hangar(F, 7.7, False)
    # Links oben: Sockel der großen Radarschüssel, dazu Sensorkuppeln und Antennenwald
    F.r([(-7.6, 3.5, -11.2), (-7.6, 3.75, -11.2), (-7.6, 4.0, -11.2), (-7.6, 4.9, -11.2)], [1.15, 1.1, .6, .42], [STAHL, HELL, STAHL, PANZER], GLANZ, 18); F.kreis((-7.6, 3.8, -11.2), 1.10, .04, TUERKIS, LICHT, "y", 26, 5)
    for x, z, r in ((-10.2, -10.2, .62), (-5.1, -9.6, .42), (4.95, -9.8, .46), (10.6, -9.6, .5)):
        F.r([(x, 3.45, z), (x, 3.72, z)], [r * 1.05, r * .9], STAHL, GLANZ, 16); F.kugel(O(x, 3.75, z), r, PANZER, 18, 12, GLANZ); F.kreis((x, 3.78, z), r * 1.01, .025, TUERKIS, LICHT, "y", 22, 5)
        for a in range(4): t = a * .785; F.r([(x + math.cos(t) * r * math.cos(q / 10 * 3.14159) * 1.005, 3.75 + r * math.sin(q / 10 * 3.14159) * 1.005, z + math.sin(t) * r * math.cos(q / 10 * 3.14159) * 1.005) for q in range(11)], .012, STAHL, GLANZ, 4)
    for x, z, h in ((-10.9, -9.0, 3.2), (-10.6, -9.3, 2.2), (-4.75, -10.6, 2.6), (4.55, -10.8, 2.9), (11.0, -9.2, 3.4), (10.8, -10.4, 2.3)):
        F.r([(x, 3.4, z), (x, 3.4 + h * .5, z), (x, 3.4 + h, z)], [.055, .035, .015], PANZER, GLANZ, 6); led(x, 3.45 + h, z, GLUTROT, .10, True)
        for i in range(3): F.k(x - .28 + .07 * i, x + .28 - .07 * i, 3.4 + h * (.45 + i * .14), 3.43 + h * (.45 + i * .14), z - .015, z + .015, HELL, GLANZ, 0)
    # Rechts oben: die Kommandobrücke, flacher Keil mit schräger Fensterfront statt Turm
    bx, bz = 7.7, -11.0
    F.ringe([[O(bx + u * w, y, bz + v * t) for u, v in ((-1, -1), (1, -1), (1, .3), (.62, 1), (-.62, 1), (-1, .3))] for y, w, t in ((3.5, 3.1, 1.7), (3.95, 3.0, 1.75), (4.05, 2.75, 1.6), (4.62, 2.5, 1.7), (4.75, 2.35, 1.95), (5.38, 1.95, 1.45), (5.46, 1.7, 1.2), (5.75, 1.0, .6))], [STAHL, HELL, STAHL, HELL, PANZER, PANZER, HELL, STAHL], GLANZ)
    vorn = [(-1, .3), (-.62, 1), (.62, 1), (1, .3)]
    for (ua, va), (ub, vb) in zip(vorn, vorn[1:]):
        n = 5 if abs(ua - ub) > 1 else 2
        for i in range(n):
            p, q = [(ua + (ub - ua) * t, va + (vb - va) * t) for t in ((i + .10) / n, (i + .90) / n)]
            SCHIRM.eck([(bx + u * w * 1.012, y, bz + v * t * 1.015) for (u, v), y, w, t in ((p, 4.88, 2.27, 1.85), (q, 4.88, 2.27, 1.85), (q, 5.26, 2.03, 1.55), (p, 5.26, 2.03, 1.55))], farbe("#ffc070"), LICHT)
    F.k(bx - 1.55, bx + 1.55, 4.0, 4.05, bz + 1.66, bz + 1.72, TUERKIS, LICHT, 0); platten(F, bx - 1.5, bx + 1.5, 4.1, 4.58, bz + 1.62, .12, HELL, .5, .7)
    for s in (-1, 1): F.keil([(bx + s * 1.9, 4.0, bz - 1.4), (bx + s * 2.1, 4.0, bz + .4), (bx + s * 1.95, 4.0, bz + .4)], [(bx + s * 2.6, 6.6, bz - 1.6), (bx + s * 2.66, 6.6, bz - .9), (bx + s * 2.56, 6.6, bz - .9)], PANZER, GLANZ); led(bx + s * 2.6, 6.66, bz - 1.0, GLUTROT, .12, True)
    F.r([(bx + .4, 5.6, bz), (bx + .4, 7.3, bz)], [.10, .04], PANZER, GLANZ, 8); F.r([(bx - .7, 5.9, bz), (bx - .7, 6.35, bz)], [.2, .16], STAHL, GLANZ, 12)
    # Mutterschiff: langer Bug und Heck mit Panzerdecks und vielen kleinen Lichtern
    for s, lang in ((-1, 34), (1, 40)):
        for k, (hoch, t0, t1) in enumerate(((1.7, -20, -11.6), (3.1, -19, -13.2), (4.0, -18, -14.8))):
            a, b = 11.2 + k * 2.2, lang - k * 8; F.ringe([[O(s * x, y, z) for y, z in ((-4 * q, t0), (hoch * q, t0 * .98), (hoch * q, t1 - .5 * (1 - q)), (hoch * q - .5, t1 + .6), (-4 * q, t1 + 1.2))] for x, q in ((a, 1), (a + (b - a) * .55, .86), (b, .35))], [STAHL, STAHL, DUNKEL])
        for i in range(70):
            x = 11.6 + R.random() ** 1.3 * (lang - 17); y = R.choice((-2.4, -1.5, -.7, .4)) * (1 - (x - 11) / 60); F.k(s * x, s * x + R.uniform(.08, .35), y, y + .07, -10.7, -10.42, R.choice((WARM, WARM, TUERKIS, WEISS)), LICHT, 0)
        for i in range(9): x = 12.5 + i * 2.1; h = R.uniform(.4, 1.4); F.k(s * x - .7, s * x + .7, 1.2, 1.7 + h, -15.5, -13.5, ton(STAHL), MATT, .08); led(s * x, 1.9 + h, -13.6, GLUTROT, .14, True)
        platten(F, *sorted((s * 11.3, s * 20)), -2.0, 1.0, -10.75, .22, STAHL, 1.0, 1.9); platten(F, *sorted((s * 11.3, s * 21)), -5.6, -2.1, -10.8, .3, misch(STAHL, DUNKEL, .4), 2.4, 3.4)
        platten(F, *sorted((s * 13.6, s * 21)), 1.1, 2.5, -12.5, .22, HELL, .9, 1.5); F.k(*sorted((s * 11.3, s * 22)), 1.02, 1.08, -10.7, -10.5, TUERKIS, LICHT, 0)
        for i in range(3): X = s * (14.5 + i * 3.4); F.r([(X, 1.6, -13.6), (X, 2.2, -13.6)], [.75, .6], HELL, GLANZ, 12); F.k(X - .5, X + .5, 2.1, 2.7, -14.2, -13.1, STAHL, GLANZ, .1); [F.r([(X + d, 2.45, -13.2), (X + d + s * 1.7, 3.1, -11.9)], .07, HELL, GLANZ, 8) for d in (-.2, .2)]
    return F


def schuessel():
    """Drehbarer Kopf der Radarschüssel, Nullpunkt im Gelenk, schaut nach vorn."""
    F = B(); n, r = 32, 1.75; f = lambda q: .42 * q * q
    ring_ = lambda q, d: [O(math.cos(i / n * 6.283) * r * q, math.sin(i / n * 6.283) * r * q, .35 + f(q) * r * .9 + d) for i in range(n)]
    F.ringe([ring_(q, -.06) for q in (.05, .35, .65, .9, 1)] + [ring_(q, 0) for q in (1, .9, .65, .35, .05)], [STAHL, STAHL, STAHL, HELL, PANZER, PANZER, WEISS, PANZER, WEISS, PANZER], GLANZ)
    for i in range(8): w = i * .785; F.r([(math.cos(w) * r * q, math.sin(w) * r * q, .30 + f(q) * r * .9 - .06) for q in (.1, .5, .95)], .035, STAHL, GLANZ, 5)
    for q in (.5, .98): F.kreis((0, 0, .36 + f(q) * r * .9), r * q, .025, TUERKIS if q > .9 else HELL, LICHT if q > .9 else GLANZ, "z", 36, 5)
    for i in range(3): w = i * 2.094 + .52; F.r([(math.cos(w) * r * .8, math.sin(w) * r * .8, .75), (0, 0, 1.65)], .03, PANZER, GLANZ, 6)
    F.r([(0, 0, 1.5), (0, 0, 1.62), (0, 0, 1.8)], [.10, .15, .06], ORANGE, GLANZ, 12); F.kugel(O(0, 0, 1.48), .08, GLUTROT, 10, 7, LICHT)
    F.k(-.42, .42, -.42, .42, -.55, .28, STAHL, GLANZ, .08); F.k(-.3, .3, -.2, .2, -.95, -.5, DUNKEL, GLANZ, .05); F.r([(-.62, 0, 0), (.62, 0, 0)], .20, HELL, GLANZ, 14)
    return F


def ring(r, d, viele, c):
    """Ring des Scanners, liegt in der Bildebene."""
    F = B(); F.kreis((0, 0, 0), r, d, c, GLANZ, "z", 48, 8); F.kreis((0, 0, 0), r - d * 1.05, d * .22, TUERKIS, LICHT, "z", 48, 5)
    for i in range(viele): w = i / viele * 6.283; F.kasten(O(math.cos(w) * r, math.sin(w) * r, 0), (d * 3.4, d * 3.0, d * 2.6), R.choice((STAHL, ORANGE, PANZER)), .02, GLANZ, dreh=Matrix.Rotation(-w, 3, "Y"))
    return F


def roboter():
    """Wartungsroboter auf Raupen, etwa einen Meter hoch, mit Schweißarm nach rechts."""
    F = B()
    for s in (-1, 1):
        F.k(-.36, .36, 0, .20, s * .27 - .08, s * .27 + .08, SCHWARZ, MATT, .07)
        for x in (-.22, 0, .22): F.r([(x, .10, s * .27 - .09), (x, .10, s * .27 + .09)], .075, HELL, GLANZ, 10)
    F.k(-.27, .27, .18, .52, -.22, .22, ORANGE, MATT, .06); F.k(-.20, .20, .26, .42, .22, .235, DUNKEL, GLANZ, 0)
    for i in range(4): led(-.13 + i * .09, .34, .245, None, .045, i % 2 == 0, F)
    F.r([(0, .5, 0), (0, .66, 0)], .05, STAHL); F.ringe([[O(u * b, y, v * .17) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for y, b in ((.64, .17), (.72, .23), (.88, .23), (.93, .17))], PANZER, GLANZ)
    for x in (-.09, .09): F.r([(x, .80, .16), (x, .80, .20)], .06, TUERKIS, LICHT, 12)
    F.r([(-.15, .9, 0), (-.2, 1.12, 0)], .012, HELL); F.kugel(O(-.2, 1.13, 0), .03, GLUTROT, 8, 5, LICHT)
    F.r([(.25, .42, 0), (.50, .62, 0), (.74, .48, 0)], .045, HELL, GLANZ, 7); F.kugel(O(.5, .62, 0), .07, STAHL, 10, 7, GLANZ); F.r([(.72, .49, 0), (.86, .40, 0)], [.05, .02], KUPFER, GLANZ, 8)
    return F


# --- Raumschiffe. Alle eigene Entwürfe, Bug nach links, Boden bei y = 0. Nichts daran braucht Luft: keine Tragflächen, kein Leitwerk,
# keine Räder. Jedes gibt Rumpf und Landegestell getrennt zurück, im Flug bleibt das Gestell weg.
KOBALT, SAND, KERAMIK = farbe("#3f7ab5"), farbe("#e0b678"), farbe("#d3d9e2")


def platte(F, umriss, b, c, z=0, klein=.86, mat=GLANZ):
    """Dicke Panzerplatte: Umriss von der Seite, mit gebrochenen Kanten zu beiden Seiten. b = halbe Breite."""
    mx = sum(p[0] for p in umriss) / len(umriss); my = sum(p[1] for p in umriss) / len(umriss)
    F.ringe([[O(mx + (x - mx) * k, my + (y - my) * k, z + t) for x, y in umriss] for t, k in ((-b, klein), (-b * .6, 1), (b * .6, 1), (b, klein))], c, mat)


def duese(F, x, y, z, r, l=.3, richtung=1, licht=EISBLAU):
    """Schubglocke, öffnet sich nach hinten und glüht innen."""
    s = richtung
    F.r([(x, y, z), (x + s * l * .3, y, z), (x + s * l, y, z)], [r * .62, r * .7, r], [STAHL, DUNKEL, DUNKEL], GLANZ, 12)
    F.kreis((x + s * l, y, z), r * .96, r * .12, KUPFER, GLANZ, "x", 12, 4); F.r([(x + s * (l - .02), y, z), (x + s * (l + .012), y, z)], r * .8, licht, LICHT, 12)


def lage(F, x, y, z, g=.07):
    """Steuerdüsen in alle Richtungen an einem Block."""
    F.k(x - g, x + g, y - g, y + g, z - g, z + g, DUNKEL, GLANZ, 0)
    for a, b in ((0, 1), (0, -1), (1, 0), (-1, 0)): F.r([(x, y + b * g, z + a * g), (x, y + b * g * 1.9, z + a * g * 1.9)], [g * .35, g * .7], KUPFER, GLANZ, 6)


def rippen(F, x0, x1, y0, y1, z, n, c=DUNKEL, tief=.05):
    """Kühlrippen, senkrecht nebeneinander."""
    for i in range(n):
        x = x0 + (x1 - x0) * (i + .5) / n; F.k(x - .018, x + .018, y0, y1, z - tief, z + tief, c, GLANZ, 0)


def kufe(K, x, z, y, l=.45):
    """Magnetklammer: Federbein mit breitem Fuß."""
    K.r([(x, y, z), (x, .10, z)], [.055, .035], [PANZER, STAHL], GLANZ, 6); K.k(x - l / 2, x + l / 2, 0, .09, z - .13, z + .13, DUNKEL, GLANZ, .03); K.k(x - l * .3, x + l * .3, .09, .12, z - .09, z + .09, TUERKIS, LICHT, 0)


def zange():
    """Jäger 1: ein offener Kiefer. Zwei Waffenträger übereinander, dazwischen glüht der Kern, der Pilot sitzt seitlich in einer Kugel."""
    F, K = B(), B()
    platte(F, [(.95, .98), (1.0, 1.36), (.35, 1.50), (-.75, 1.42), (-1.80, 1.20), (-1.74, 1.08), (-.70, 1.16), (.1, 1.02)], .27, KERAMIK)
    platte(F, [(.95, .62), (.1, .58), (-.45, .44), (-1.25, .42), (-1.32, .32), (-.5, .20), (.45, .18), (1.0, .32)], .25, PANZER)
    for z in (-1, 1):
        F.k(-.5, .3, 1.24, 1.34, z * .25 - .03, z * .25 + .03, ORANGE, GLANZ, 0); F.k(-1.35, -.7, 1.215, 1.245, z * .235 - .02, z * .235 + .02, TUERKIS, LICHT, 0); F.k(-.3, .6, .30, .40, z * .235 - .03, z * .235 + .03, ORANGE, GLANZ, 0)
    F.r([(-1.7, 1.14, 0), (-2.0, 1.14, 0)], [.05, .035], DUNKEL, GLANZ, 6); F.r([(-1.2, .37, 0), (-1.6, .37, 0)], [.06, .045], DUNKEL, GLANZ, 6); F.r([(-1.58, .37, 0), (-1.62, .37, 0)], .035, GLUTROT, LICHT, 6)
    F.r([(.15, .80, 0), (.3, .80, 0), (1.05, .80, 0), (1.2, .80, 0)], [.24, .36, .38, .30], [DUNKEL, HELL, KERAMIK, DUNKEL], GLANZ, 14)
    F.kugel(O(.02, .80, 0), .17, TUERKIS, 10, 7, LICHT)
    for x in (.45, .68, .91): F.kreis((x, .80, 0), .385, .025, DUNKEL, GLANZ, "x", 14, 4)
    duese(F, 1.18, .80, 0, .31, .36)
    for y in (1.2, .42): duese(F, .95, y, 0, .11, .24)
    F.kugel(O(-.12, .84, .47), (.30, .24, .25), PANZER, 14, 8, GLANZ); F.kugel(O(-.21, .86, .53), (.25, .21, .20), farbe("#1fa9c4"), 12, 7, GLANZ); F.kreis((-.12, .84, .47), .27, .025, ORANGE, GLANZ, "z", 16, 4)
    F.r([(.3, .82, .25), (.0, .84, .40)], .10, DUNKEL, GLANZ, 8); F.r([(.6, 1.0, -.3), (.2, 1.0, -.46), (-.6, .98, -.46)], [.05, .09, .07], DUNKEL, GLANZ, 8); F.r([(-.58, .98, -.46), (-.62, .98, -.46)], .05, GLUTROT, LICHT, 6)
    for x, y in ((.75, 1.46), (-1.0, 1.42)): lage(F, x, y, 0, .055)
    for x in (.62, -.25):
        for z in (-.34, .34): K.r([(x, .32, z * .5), (x, .28, z)], .04, STAHL, GLANZ, 6); kufe(K, x, z, .28, .40)
    return F, K


def dreizack():
    """Jäger 2: gedrungene Trommel, drei Triebwerksgondeln an Auslegern im Dreieck, vorn ein einziges großes Auge."""
    F, K = B(), B(); y0 = .92
    F.r([(-.82, y0, 0), (-.70, y0, 0), (-.30, y0, 0), (.42, y0, 0), (.62, y0, 0)], [.26, .36, .44, .44, .30], [DUNKEL, KOBALT, KOBALT, KERAMIK, STAHL], GLANZ, 12)
    F.kugel(O(-.76, y0, 0), .24, farbe("#1fa9c4"), 12, 8, GLANZ); F.kreis((-.72, y0, 0), .30, .045, PANZER, GLANZ, "x", 14, 5); F.kreis((-.30, y0, 0), .45, .03, TUERKIS, LICHT, "x", 16, 4); F.kreis((.2, y0, 0), .455, .035, DUNKEL, GLANZ, "x", 16, 4)
    duese(F, .60, y0, 0, .24, .26)
    for a in (90, 215, 325):
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a)); q = lambda r, x: (x, y0 + s * r, c * r)
        for x in (.0, .30): F.r([q(.38, x), q(.86 if a == 90 else .92, x + .15)], [.075, .05], STAHL, GLANZ, 6)
        F.r([q(.42, .15), q(.80, .26)], .03, KUPFER, GLANZ, 5); R0 = .72 if a == 90 else .88
        y, z = y0 + s * R0, c * R0
        F.r([(-.62, y, z), (-.52, y, z), (-.1, y, z), (.55, y, z), (.80, y, z)], [.15, .22, .24, .22, .15], [DUNKEL, KERAMIK, KERAMIK, KOBALT, DUNKEL], GLANZ, 8); F.r([(-.61, y, z), (-.65, y, z)], .10, WARM, LICHT, 8)
        F.k(-1.0, -.2, y - .30, y - .20, z - .05, z + .05, DUNKEL, GLANZ, 0); F.kreis((-.12, y, z), .245, .022, ORANGE, GLANZ, "x", 12, 4); duese(F, .78, y, z, .16, .24)
        rippen(F, .1, .5, y - .23, y + .23, z, 5, DUNKEL, .05); lage(F, .66, y, z, .05)
        if a != 90: kufe(K, .2, z, y - .1, .55)
    kufe(K, -.45, 0, .55, .34)
    return F, K


def bomber():
    """Schwerer Bomber: Panzerkopf, dahinter ein offener Gitterträger voller Ladungen, hinten ein Bündel aus fünf Triebwerken."""
    F, K = B(), B()
    platte(F, [(-1.30, .62), (-1.30, 1.52), (-1.75, 1.66), (-2.55, 1.42), (-2.80, 1.02), (-2.62, .62), (-2.0, .46)], .62, SAND, 0, .88)
    platte(F, [(-1.42, 1.50), (-1.5, 1.74), (-2.05, 1.72), (-2.35, 1.48)], .40, DUNKEL, .06)
    for z in (-.36, -.12, .12, .36): F.k(-2.76, -2.62, 1.10, 1.24, z - .09, z + .09, WARM, LICHT, 0)
    for z in (-1, 1): F.k(-2.42, -1.75, 1.16, 1.24, z * .60 - .03, z * .60 + .03, WARM, LICHT, 0); F.k(-2.2, -1.4, .70, .86, z * .60 - .03, z * .60 + .03, GELB, GLANZ, 0)
    for y in (.66, 1.44):
        for z in (-.34, .34): F.r([(-1.35, y, z), (1.25, y, z)], .055, PANZER, GLANZ, 6)
    for i in range(5):
        x = -1.25 + i * .60
        for z in (-.34, .34): F.r([(x, .66, z), (x, 1.44, z)], .035, PANZER, GLANZ, 5)
        if i < 4:
            for z in (-.34, .34): F.r([(x, .66 if i % 2 else 1.44, z), (x + .60, 1.44 if i % 2 else .66, z)], .028, STAHL, GLANZ, 5)
    for i in range(4):
        x = -.95 + i * .60
        for z in (-.62, .62):
            F.k(x - .05, x + .05, .98, 1.06, min(0, z), max(0, z), DUNKEL, GLANZ, 0)
            F.kugel(O(x, .84, z), (.24, .24, .27), ROT if (i + (z > 0)) % 3 == 0 else DUNKEL, 10, 7, GLANZ); F.kreis((x, .84, z), .245, .025, GELB, GLANZ, "z", 14, 4); F.kugel(O(x, .84, z * 1.36), .055, GLUTROT, 6, 4, LICHT)
    rippen(F, -1.0, 1.0, 1.50, 1.92, 0, 13, STAHL, .30); F.k(-1.1, 1.1, 1.46, 1.53, -.10, .10, KUPFER, GLANZ, 0)
    platte(F, [(1.2, .48), (1.2, 1.60), (1.45, 1.74), (2.0, 1.56), (2.0, .54), (1.45, .38)], .66, SAND, 0, .9); F.k(1.45, 1.75, .6, 1.5, -.67, .67, ORANGE, GLANZ, .02)
    for y, z in ((1.08, 0), (1.36, .34), (1.36, -.34), (.80, .34), (.80, -.34)): duese(F, 1.95, y, z, .23, .40)
    F.r([(-1.6, 1.7, -.2), (-1.6, 2.05, -.2)], .05, DUNKEL, GLANZ, 6); F.kugel(O(-1.6, 2.05, -.2), .14, STAHL, 10, 6, GLANZ); F.r([(-1.68, 2.1, -.2), (-2.1, 2.16, -.2)], .035, DUNKEL, GLANZ, 6)
    for x, y, z in ((-1.5, .6, .62), (1.6, 1.72, .3)): lage(F, x, y, z, .07)
    for x in (-1.9, 1.55):
        for z in (-.5, .5): kufe(K, x, z, .6, .62)
    return F, K


def faehre():
    """Fähre: stumpfe Kapsel, offener Rahmen mit Frachtbehälter, vier schwenkbare Triebwerke an den Ecken."""
    F, K = B(), B()
    q = lambda x, h, b, y=.80: [O(x, y + math.sin(math.radians(a)) * h, math.cos(math.radians(a)) * b) for a in range(22, 382, 45)]
    F.ringe([q(-1.82, .20, .22), q(-1.66, .40, .42), q(-1.20, .52, .54), q(-1.00, .52, .54), q(-.90, .30, .32)], [DUNKEL, KERAMIK, KERAMIK, KERAMIK, STAHL], GLANZ)
    F.kreis((-1.84, .80, 0), .16, .05, KUPFER, GLANZ, "x", 12, 5); F.r([(-1.86, .80, 0), (-1.89, .80, 0)], .09, TUERKIS, LICHT, 8)
    for a, b in ((-.36, -.05), (.05, .36)): F.k(-1.57, -1.44, 1.10, 1.20, a, b, farbe("#1fa9c4"), LICHT, 0)
    for z in (-1, 1): F.k(-1.42, -1.0, .82, 1.00, z * .51 - .03, z * .51 + .03, farbe("#1fa9c4"), GLANZ, 0); F.k(-1.45, -1.0, .58, .66, z * .50 - .03, z * .50 + .03, ORANGE, GLANZ, 0)
    F.r([(-1.0, .80, 0), (-.5, .80, 0)], .20, DUNKEL, GLANZ, 8); F.kreis((-.75, .80, 0), .21, .035, KUPFER, GLANZ, 'x', 10, 4); F.k(-.60, 1.25, 1.10, 1.22, -.14, .14, STAHL, GLANZ, .03); F.k(-.60, 1.25, .26, .36, -.40, .40, DUNKEL, GLANZ, .03)
    for x in (-.56, 1.18): F.k(x - .06, x + .06, .30, 1.20, -.50, .50, PANZER, GLANZ, .03)
    F.k(-.42, 1.04, .38, 1.06, -.46, .46, ORANGE, MATT, .05)
    for i in range(8): x = -.32 + i * .182; F.k(x - .03, x + .03, .44, 1.0, -.49, .49, farbe("#a24d18"), MATT, 0)
    F.k(.12, .50, .58, .86, -.505, .505, KERAMIK, MATT, 0); F.k(.18, .44, .69, .75, -.515, .515, DUNKEL, MATT, 0)
    for x in (-.45, 1.25):
        for z in (-1, 1):
            F.r([(x, 1.10, z * .4), (x + .05, 1.40, z * .74)], .06, STAHL, GLANZ, 6); F.kugel(O(x + .05, 1.40, z * .76), .12, DUNKEL, 8, 6, GLANZ)
            F.r([(x - .36, 1.42, z * .92), (x - .26, 1.42, z * .92), (x + .22, 1.42, z * .92), (x + .34, 1.42, z * .92)], [.14, .22, .22, .16], [DUNKEL, KERAMIK, ORANGE, DUNKEL], GLANZ, 10); F.kreis((x - .02, 1.42, z * .92), .225, .025, TUERKIS, LICHT, "x", 12, 4); duese(F, x + .32, 1.42, z * .92, .17, .24)
    F.r([(1.24, .80, 0), (1.42, .80, 0)], [.34, .26], DUNKEL, GLANZ, 10); duese(F, 1.40, .80, 0, .22, .26)
    F.r([(-1.15, 1.28, .2), (-1.15, 1.58, .2)], .02, STAHL, GLANZ, 5); F.kugel(O(-1.15, 1.60, .2), .04, GLUTROT, 6, 4, LICHT)
    for x in (-1.15, .95):
        for z in (-.36, .36): kufe(K, x, z, .42, .5)
    return F, K


def ringschiff():
    """Ringschiff: schräg stehender Antriebsring, der Kern schwebt an drei Speichen, die Kabine hängt einseitig außen am Ring."""
    F, K = B(), B(); y0, kipp = 1.16, math.radians(24)
    q = lambda u, v, w=0: (u, y0 + v * math.sin(kipp) + w * math.cos(kipp), v * math.cos(kipp) - w * math.sin(kipp))
    rad = lambda a, r, w=0: q(math.cos(a) * r, math.sin(a) * r, w)
    for i in range(6):          # sechs Segmente mit Leuchtfugen
        a0, a1 = i * math.pi / 3 + .06, (i + 1) * math.pi / 3 - .06
        F.r([rad(a0 + (a1 - a0) * j / 5, 1.42) for j in range(6)], [.19, .24, .25, .25, .24, .19], [STAHL, PANZER, KERAMIK, KERAMIK, PANZER, STAHL] if i % 2 else [STAHL, KUPFER, ORANGE, ORANGE, KUPFER, STAHL], GLANZ, 8)
        m = (a0 + a1) / 2; F.r([rad(m - .25 + .1 * j, 1.60, .10) for j in range(6)], .035, TUERKIS, LICHT, 4)
    F.r([rad(i / 24 * 2 * math.pi, 1.42) for i in range(25)], .15, TUERKIS, LICHT, 6)
    F.r([rad(i / 24 * 2 * math.pi, 1.13) for i in range(25)], .035, DUNKEL, GLANZ, 5)
    for i in range(3): a = math.radians(30 + i * 120); F.r([rad(a, .3), rad(a, 1.25)], [.07, .05], PANZER, GLANZ, 6)
    F.kugel(O(*q(0, 0)), .33, TUERKIS, 14, 9, LICHT); F.r([rad(i / 16 * 2 * math.pi, .35, -.12) for i in range(17)], .04, DUNKEL, GLANZ, 5); F.r([rad(i / 16 * 2 * math.pi, .35, .12) for i in range(17)], .04, DUNKEL, GLANZ, 5); F.r([rad(i / 16 * 2 * math.pi, .37) for i in range(17)], .05, KERAMIK, GLANZ, 5)
    m = q(-1.75, .25, .10); F.kugel(O(*m), (.42, .30, .27), KERAMIK, 14, 8, GLANZ); F.kugel(O(m[0] - .12, m[1] + .05, m[2] + .06), (.34, .26, .22), farbe("#1fa9c4"), 12, 7, GLANZ); F.r([(m[0] + .1, m[1], m[2]), rad(math.pi - .15, 1.3)], .13, DUNKEL, GLANZ, 8)
    for a in (-.35, .35): p = rad(a, 1.62); F.r([rad(a, 1.45), p], .10, STAHL, GLANZ, 6); duese(F, *p, .16, .26)
    for a in (1.4, -1.7): lage(F, *rad(a, 1.70), .06)
    for a in (.6, 2.5, 4.1, 5.3): p = rad(a, 1.38); K.r([p, (p[0], .3, p[2] * .9)], .05, STAHL, GLANZ, 6); kufe(K, p[0], p[2] * .9, .32, .42)
    return F, K


def geleit():
    """Begleitschiff für die Ferne, etwa zehn Meter: langes Rückgrat, Wohnring, Tanks, Kühlgitter und ein Triebwerksblock."""
    F = B()
    F.r([(-4.0, 0, 0), (3.2, 0, 0)], .20, STAHL, GLANZ, 6); F.r([(-5.0, 0, 0), (-4.7, 0, 0), (-3.7, 0, 0), (-3.5, 0, 0)], [.35, .62, .66, .4], [DUNKEL, KERAMIK, HELL, DUNKEL], GLANZ, 8)
    F.kreis((-1.9, 0, 0), 1.45, .24, HELL, GLANZ, "x", 20, 6); F.kreis((-2.12, 0, 0), 1.45, .05, WARM, LICHT, "x", 20, 4)
    for i in range(4): a = i * math.pi / 2 + .4; F.r([(-1.9, 0, 0), (-1.9, math.sin(a) * 1.4, math.cos(a) * 1.4)], .08, PANZER, GLANZ, 5)
    for i in range(6): a = i * math.pi / 3; y, z = math.sin(a) * .55, math.cos(a) * .55; F.r([(-.6, y, z), (-.4, y, z), (1.1, y, z), (1.3, y, z)], [.12, .28, .28, .12], KUPFER if i % 2 else PANZER, GLANZ, 7)
    for s in (-1, 1): rippen(F, 1.5, 2.9, min(s * .2, s * 1.5), max(s * .2, s * 1.5), 0, 9, STAHL, .16)
    F.k(3.0, 4.3, -.75, .75, -.75, .75, HELL, GLANZ, .15); F.k(3.5, 3.8, -.78, .78, -.78, .78, ORANGE, GLANZ, 0)
    for y in (-.4, .4):
        for z in (-.4, .4): duese(F, 4.25, y, z, .30, .55)
    return F


SCHIFFE = (("zange", zange), ("dreizack", dreizack), ("bomber", bomber), ("faehre", faehre), ("ringschiff", ringschiff))


def zeige_schiffe():
    """Prüfbilder: alle Schiffe nebeneinander, bunt und als schwarze Schatten."""
    x, a = 0, []
    for n, f in SCHIFFE + (("geleit", geleit),):
        r = f(); r = r if isinstance(r, tuple) else (r,)
        for i, t in enumerate(r):
            if not t.p: continue
            o = t.netz(f"{n}{i}", kante=44, schatten=.9, strahlen=12); a.append(o)
            o.scale = (.42,) * 3 if n == "geleit" else (1,) * 3; o.location = O(x * 5.2 % 15.6, 3.0 * (x < 3) + (1 if n == "geleit" else 0), 0)
        print(n, sum(len(fl) - 2 for t in r for fl in t.f), "Dreiecke"); x += 1
    studio(1800, 1000, 24)
    for name, auge in (("tr_schiffe_seite", (5.2, -30, 3.2)), ("tr_schiffe_schraeg", (-9, -25, 9))): kamera(auge, (5.2, 0, 2.3), 58); bild(name)
    m = bpy.data.materials.new("Schwarz"); m.use_nodes = True; m.node_tree.nodes.clear(); e = m.node_tree.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (0, 0, 0, 1); u = m.node_tree.nodes.new("ShaderNodeOutputMaterial"); m.node_tree.links.new(e.outputs[0], u.inputs[0])
    for o in list(bpy.context.scene.objects):
        if o in a: o.data.materials.clear(); o.data.materials.append(m)
        elif o.type == "MESH": o.hide_render = True
    w = bpy.context.scene.world; w.use_nodes = True; w.node_tree.nodes.clear(); h = w.node_tree.nodes.new("ShaderNodeBackground"); h.inputs[0].default_value = (1, 1, 1, 1); h.inputs[1].default_value = 3; u = w.node_tree.nodes.new("ShaderNodeOutputWorld"); w.node_tree.links.new(h.outputs[0], u.inputs[0])
    kamera((5.2, -30, 3.2), (5.2, 0, 2.3), 58); bild("tr_schatten")


if __name__ == "__main__":
    leeren(); bilder = "bilder" in sys.argv; ob = {}
    if "schiffe" in sys.argv: zeige_schiffe(); sys.exit()
    for n, f in (("deck", deck), ("hinten", hinten), ("schacht", schacht), ("lift", lift), ("schuessel", schuessel), ("ring_0", lambda: ring(1.62, .10, 8, PANZER)), ("ring_1", lambda: ring(1.28, .07, 6, HELL)), ("ring_2", lambda: ring(.95, .05, 4, KUPFER)), ("roboter", roboter), ("geleit", geleit)):
        vor = [len(q.p) for q in (LEDS, STROM)]; ob[n] = f().netz(n, kante=44, schatten=.9, strahlen=18)
        if n in ("schacht", "roboter"):      # Was sich bewegt oder doppelt vorkommt, bekommt eigene Lämpchen
            for q, v, name in ((LEDS, vor[0], "leds"), (STROM, vor[1], "strom")):
                if len(q.p) == v: continue
                T = Form(); T.p, T.c, T.m, T.w = q.p[v:], q.c[v:], q.m[v:], q.w[v:]; T.f = [tuple(i - v for i in fl) for fl in q.f if fl[0] >= v]; T.netz(f"{n}_{name}", ao=[1] * len(T.p), glatt=False)
                q.f = [fl for fl in q.f if fl[0] < v]
                for l in (q.p, q.c, q.m, q.w): del l[v:]
    for n, f in SCHIFFE:
        F, K = f(); F.netz(n, kante=44, schatten=.9, strahlen=18); K.netz(n + "_kufen", kante=44, schatten=.9, strahlen=8)
    for q, n in ((LEDS, "leds"), (STROM, "strom"), (SCHIRM, "schirm")): q.netz(n, ao=[1] * len(q.p), glatt=False)
    if not bilder: ausgeben("traeger")
    else:
        ob["lift"].location = O(-4.9, 1.2, 0); ob["schuessel"].location = O(-7.6, 5.3, -11.2); ob["roboter"].location = O(-1, 0, -5); ob["geleit"].location = O(-6, 13, -18)
        for i in range(3): ob[f"ring_{i}"].location = O(0, 3.6, -11.8)
        studio(2000, 1100, 20); kamera((0, -24, 5), (0, 0, 2.2), 32); bild("tr_vorn"); kamera((9, -15, 5), (-3, 4, 2), 30); bild("tr_schraeg")
