"""Eigene Würfe für jede Figur: vorn, zurück, hoch, tief. Hier steht die Körperbewegung des Werfenden, die Bahn des Gegners und wann
Hände und Füße an ihm anliegen in `src/bild/wuerfe.ts`. Die zweite Zahl in `ZEITEN` ist die ganze Dauer, die erste das Loslassen:
`anlauf` und `anlauf + ende` aus `src/regeln/angriffe.ts`. Haltungen in Tildas Maßen, die Skripte der Figuren rechnen sie um."""

ZEITEN = dict(
    tilda=((22, 38), (28, 45), (24, 42), (26, 42)),
    onno=((26, 44), (36, 55), (28, 39), (30, 37)),
    adnaya=((26, 42), (26, 43), (36, 54), (30, 46)),
    kai=((26, 43), (30, 48), (26, 43), (28, 42)),
    sojina=((26, 42), (26, 43), (30, 47), (28, 42)))
NAMEN = ("wurfvorn", "wurfzurueck", "wurfhoch", "wurftief")
SCHREIT = dict(braue=24, lid=26, mund=1.15)
FROH = dict(braue=-8, lid=18, mund=.8)


def fuer(wer, folge, G, HALT, WUT, **mehr):
    """Die vier Einträge für `ABWEHR`. `mehr`: Zusätzliche Werte, die in jeder Haltung stehen müssen (Klinge, Kanone)."""
    H = {**HALT, **mehr}
    def P(**x): return {**G(**mehr), **x}
    # Rolle über den Rücken: Beine im Hüftraum, `z` ist die Höhe des Fußes über dem Stand
    def bein(vor, z, zeh=0, aus=.06): return (aus, vor, z, zeh, 1)
    BREIT = dict(fussL=(.12, .24, 0, 0), fussR=(.12, -.24, 0, 14))

    def tilda():
        LINKS = dict(armL=(96, -4, 0), ellL=4)
        HOLT = P(lage=(0, .08, -.12), dreh=(-2, 0, -44), brust=(-2, 0, -22), kopf=(-6, 0, 52), **LINKS, armR=(-44, 26, 0), ellR=118, **BREIT, braue=22, lid=10, mund=.1)
        boxt = ((0, H, ""), (6, P(lage=(0, 0, -.06), dreh=(0, 0, -20), kopf=(-10, 0, 22), **LINKS, armR=(20, 20, 0), ellR=90, **BREIT, **WUT), "aus"), (12, HOLT, "aus"),
                (17, {**HOLT, "dreh": (-6, 0, -56), "armR": (-54, 30, 0), "ellR": 126}, ""),
                (20, P(lage=(0, -.20, -.18), dreh=(20, 0, 42), brust=(8, 0, 30), kopf=(-14, 0, -54), armL=(20, 40, 0), ellL=90, armR=(92, 4, 0), ellR=2, fussL=(.10, .38, 0, 0), fussR=(.10, -.34, 0, 44), braue=24, lid=0, mund=.9), "zu"),
                (26, P(lage=(0, -.20, -.18), dreh=(22, 0, 50), brust=(8, 0, 32), kopf=(-14, 0, -60), armL=(10, 40, 0), ellL=96, armR=(94, -4, 0), ellR=6, fussL=(.10, .38, 0, 0), fussR=(.10, -.34, 0, 44), **WUT), "aus"), (38, P(), ""))
        ROLLT = dict(bauch=(26, 0, 0), brust=(22, 0, 0), hals=(20, 0, 0), kopf=(20, 0, 0))
        rolle = ((0, H, ""), (6, P(lage=(0, .06, -.44), dreh=(-6, 0, 0), kopf=(-8, 0, 0), armL=(80, 4, 0), ellL=20, armR=(80, 4, 0), ellR=20, fussL=(.10, .22, 0, 0), fussR=(.10, .10, 0, 0), **WUT), "aus"),
                 (12, P(lage=(0, .28, -.74), dreh=(-54, 0, 0), **ROLLT, armL=(100, 4, 0), ellL=20, armR=(100, 4, 0), ellR=20, fussL=bein(.52, .56), fussR=bein(.52, .56), **WUT), ""),
                 (19, P(lage=(0, .44, -.70), dreh=(-104, 0, 0), **ROLLT, armL=(130, 6, 0), ellL=14, armR=(130, 6, 0), ellR=14, fussL=bein(.40, .60), fussR=bein(.40, .60), braue=24, lid=8, mund=.2), ""),
                 (25, P(lage=(0, .46, -.58), dreh=(-128, 0, 0), bauch=(10, 0, 0), brust=(16, 0, 0), hals=(24, 0, 0), kopf=(24, 0, 0), armL=(60, 50, 0), ellL=10, armR=(60, 50, 0), ellR=10, fussL=bein(.80, .74, 20), fussR=bein(.80, .74, 20), braue=24, lid=0, mund=1), "zu"),
                 (29, P(lage=(0, .44, -.54), dreh=(-150, 0, 0), bauch=(14, 0, 0), brust=(20, 0, 0), hals=(26, 0, 0), kopf=(26, 0, 0), armL=(90, 40, 0), ellL=30, armR=(90, 40, 0), ellR=30, fussL=bein(.74, .60, 30), fussR=bein(.74, .60, 30), **WUT), "aus"),
                 (34, P(lage=(0, .34, -.48), dreh=(-250, 0, 0), **ROLLT, armL=(110, 20, 0), ellL=60, armR=(110, 20, 0), ellR=60, fussL=bein(.26, .52, 20), fussR=bein(.26, .52, 20), **WUT), ""),
                 (39, P(lage=(0, .10, -.46), dreh=(-330, 0, -10), kopf=(-20, 0, 0), armL=(50, 30, 0), ellL=40, armR=(-20, 40, 0), ellR=40, fussL=(.12, .20, 0, 0), fussR=(.12, -.20, 0, 24), braue=6, lid=4, mund=.5), ""),
                 (45, P(dreh=(-347, 0, -24)), ""))
        salto = ((0, H, ""), (6, P(lage=(0, .02, -.42), dreh=(24, 0, 0), kopf=(-24, 0, 0), armL=(140, 4, 0), ellL=50, armR=(140, 4, 0), ellR=50, **BREIT, braue=22, lid=12), "aus"),
                 (11, P(lage=(0, .02, .06), dreh=(-10, 0, 0), brust=(-12, 0, 0), kopf=(-34, 0, 0), armL=(174, 6, 0), ellL=2, armR=(174, 6, 0), ellR=2, fussL=(.09, .10, 0, 34), fussR=(.09, -.10, 0, 38), **WUT), "zu"),
                 (16, P(lage=(0, .10, .22), dreh=(-46, 0, 0), brust=(-14, 0, 0), kopf=(-20, 0, 0), armL=(150, 40, 0), ellL=14, armR=(150, 40, 0), ellR=14, fussL=bein(.10, .10, 50), fussR=bein(-.20, .24, 50), **WUT), "aus"),
                 (21, P(lage=(0, .16, .34), dreh=(-108, 0, 0), brust=(-6, 0, 0), kopf=(-10, 0, 0), armL=(120, 60, 0), ellL=10, armR=(120, 60, 0), ellR=10, fussL=bein(.30, .46, 30), fussR=bein(.86, .82, 40), braue=24, lid=0, mund=.9), "zu"),
                 (25, P(lage=(0, .18, .30), dreh=(-170, 0, 0), kopf=(-10, 0, 0), armL=(120, 60, 0), ellL=10, armR=(120, 60, 0), ellR=10, fussL=bein(.30, .40, 40), fussR=bein(.60, .50, 50), **WUT), ""),
                 (32, P(lage=(0, .10, .10), dreh=(-310, 0, 0), bauch=(12, 0, 0), brust=(12, 0, 0), armL=(80, 50, 0), ellL=30, armR=(80, 50, 0), ellR=30, fussL=bein(.18, .36, 10), fussR=bein(.10, .34, 20), **WUT), ""),
                 (36, P(lage=(0, .04, -.40), dreh=(-330, 0, -10), kopf=(-22, 0, 6), armL=(30, 50, 0), ellL=40, armR=(30, 50, 0), ellR=40, **BREIT, braue=6, mund=.5), "aus"), (42, P(dreh=(-347, 0, -24)), ""))
        HOCH = dict(hammer=1, gross=1.5, armR=(176, 6, 0), ellR=50, handR=(30, 0, 0), armL=(150, -10, 0), ellL=60)
        nagel = ((0, H, ""), (7, P(lage=(0, -.06, -.26), dreh=(24, 0, 0), kopf=(-14, 0, 0), armL=(56, 4, 0), ellL=10, armR=(56, 4, 0), ellR=10, **BREIT, braue=4), "aus"),
                 (12, P(lage=(0, .06, -.08), dreh=(0, 0, -30), kopf=(-4, 0, 30), armL=(70, 10, 0), ellL=20, armR=(120, 40, 0), ellR=90, hammer=1, gross=1.2, **BREIT, braue=-4, lid=8, mund=.3), "aus"),
                 (19, P(lage=(0, .10, .02), dreh=(-16, 0, -6), bauch=(-8, 0, 0), brust=(-12, 0, 0), kopf=(16, 0, 6), **HOCH, fussL=(.10, .20, 0, 20), fussR=(.10, -.16, 0, 30), braue=20, lid=6), ""),
                 (23, P(lage=(0, -.10, .02), dreh=(10, 0, 4), bauch=(4, 0, 0), brust=(6, 0, 0), kopf=(-10, 0, -4), hammer=1, gross=1.7, armR=(142, 0, 0), ellR=8, handR=(0, 0, 0), armL=(130, -10, 0), ellL=30, fussL=(.10, .26, 0, 10), fussR=(.10, -.20, 0, 34), braue=24, lid=0, mund=.9), "zu"),
                 (28, P(lage=(0, -.12, -.30), dreh=(40, 0, 6), bauch=(12, 0, 0), brust=(12, 0, 0), kopf=(-28, 0, -6), hammer=1, gross=1.7, armR=(92, 0, 0), ellR=4, handR=(10, 0, 0), armL=(84, -10, 0), ellL=24, **BREIT, braue=24, lid=0, mund=.9), ""),
                 (31, P(lage=(0, -.12, -.32), dreh=(42, 0, 6), bauch=(12, 0, 0), brust=(12, 0, 0), kopf=(-28, 0, -6), hammer=1, gross=1.4, armR=(84, 0, 0), ellR=10, handR=(10, 0, 0), armL=(76, -10, 0), ellL=30, **BREIT, **WUT), "aus"), (42, P(), ""))
        return boxt, rolle, salto, nagel

    def onno():
        bauch = ((0, H, ""), (8, P(lage=(0, .04, -.10), dreh=(2, 0, 0), kopf=(-4, 0, 0), armL=(70, 6, 0), ellL=40, armR=(70, 6, 0), ellR=40, **BREIT, braue=6, mund=.3), "aus"),
                 (17, P(lage=(0, .20, -.20), dreh=(24, 0, 0), bauch=(20, 0, 0), brust=(8, 0, 0), kopf=(-26, 0, 0), armL=(84, 4, 0), ellL=6, armR=(84, 4, 0), ellR=6, **BREIT, braue=22, lid=16, mund=.1), ""),
                 (24, P(lage=(0, -.30, -.04), dreh=(-26, 0, 0), bauch=(-20, 0, 0), brust=(-10, 0, 0), kopf=(14, 0, 0), armL=(-30, 70, 0), ellL=50, armR=(-30, 70, 0), ellR=50, fussL=(.12, .16, 0, 20), fussR=(.12, -.30, 0, 40), braue=20, lid=4, mund=1), "zu"),
                 (31, P(lage=(0, -.26, -.06), dreh=(-22, 0, 0), bauch=(-18, 0, 0), brust=(-8, 0, 0), kopf=(10, 0, 0), armL=(-24, 60, 0), ellL=60, armR=(-24, 60, 0), ellR=60, fussL=(.12, .16, 0, 10), fussR=(.12, -.30, 0, 30), braue=-6, lid=10, mund=.8), ""), (44, P(), ""))
        def dreh(z, w, **x):
            return P(**{**dict(lage=(0, .06, -.18), dreh=(-16, 0, w), kreis=w, brust=(-6, 0, 0), kopf=(-4, 0, 0), armL=(84, -6, 0), ellL=2, armR=(84, -6, 0), ellR=2, fussL=(.12, .22, 0, 0), fussR=(.12, -.14, 0, 20), braue=22, lid=14, mund=.7), **x})
        karussell = ((0, H, ""), (7, P(lage=(0, .02, -.34), dreh=(26, 0, 0), kreis=0, kopf=(-20, 0, 0), armL=(70, 0, 0), ellL=10, armR=(70, 0, 0), ellR=10, **BREIT, **WUT), "aus"),
                     (12, dreh(12, 36), ""), (20, dreh(20, 190, fussL=(.12, .14, .10, 0), fussR=(.12, -.10, 0, 10)), "lin"), (28, dreh(28, 370, fussL=(.12, .16, 0, 0), fussR=(.12, -.10, .10, 10)), "lin"),
                     (36, dreh(36, 540, mund=1), "lin"), (42, dreh(42, 650, lage=(.05, .02, -.12), dreh=(-4, 6, 650), armL=(50, 60, 0), ellL=20, armR=(50, 60, 0), ellR=20, fussL=(.12, .10, .08, 0), fussR=(.12, -.10, 0, 0), braue=-10, lid=30, mund=.5), "aus"),
                     (48, dreh(48, 720, lage=(-.06, .02, -.10), dreh=(6, -8, 714), armL=(30, 50, 0), ellL=30, armR=(30, 50, 0), ellR=30, braue=-12, lid=34, mund=.4), ""), (55, P(dreh=(9, 0, 698), kreis=720), ""))
        laterne = ((0, H, ""), (6, P(lage=(0, .02, -.36), dreh=(18, 0, 0), kopf=(-24, 0, 0), armL=(130, 4, 0), ellL=60, armR=(130, 4, 0), ellR=60, **BREIT, braue=20, lid=10), "aus"),
                   (10, P(lage=(0, 0, .02), dreh=(-8, 0, 0), brust=(-8, 0, 0), kopf=(-28, 0, 0), armL=(172, 6, 0), ellL=4, armR=(168, 6, 0), ellR=6, fussL=(.12, .12, 0, 20), fussR=(.12, -.12, 0, 26), **WUT), "zu"),
                   (18, P(lage=(0, .10, -.40), dreh=(20, 0, -50), bauch=(8, 0, -6), brust=(8, 0, -14), kopf=(-40, 0, 58), hammer=1, gross=1.2, armR=(-50, 24, 0), ellR=14, handR=(20, 0, 0), armL=(70, 30, 0), ellL=40, **BREIT, braue=24, lid=12, mund=.2), ""),
                   (25, P(lage=(0, -.10, .02), dreh=(-14, 0, 30), bauch=(-8, 0, 0), brust=(-14, 0, 16), kopf=(-26, 0, -34), hammer=1, gross=1.4, armR=(140, 0, 0), ellR=4, handR=(30, 0, 0), armL=(-30, 50, 0), ellL=60, fussL=(.12, .26, 0, 0), fussR=(.12, -.20, 0, 44), braue=24, lid=0, mund=1), "zu"),
                   (31, P(lage=(0, -.10, 0), dreh=(-16, 0, 36), bauch=(-8, 0, 0), brust=(-14, 0, 18), kopf=(-26, 0, -38), hammer=1, gross=1.2, armR=(176, 10, 0), ellR=14, handR=(40, 0, 0), armL=(-30, 50, 0), ellL=60, fussL=(.12, .26, 0, 0), fussR=(.12, -.20, 0, 36), **WUT), "aus"), (39, P(), ""))
        OBEN = dict(armL=(172, 4, 0), ellL=8, armR=(172, 4, 0), ellR=8)
        SITZT = dict(lage=(0, .06, -.74), dreh=(-4, 0, 0), bauch=(12, 0, 0), brust=(12, 0, 0), kopf=(-10, 0, 0), armL=(50, 6, 0), ellL=6, armR=(50, 6, 0), ellR=6, fussL=(.26, .72, .06, -40), fussR=(.26, .72, .06, -40))
        bombe = ((0, H, ""), (7, P(lage=(0, .02, -.38), dreh=(20, 0, 0), kopf=(-16, 0, 0), **OBEN, **BREIT, braue=22, lid=12), "aus"),
                 (17, P(lage=(0, -.02, .42), dreh=(-14, 0, 0), brust=(-12, 0, 0), kopf=(-14, 0, 0), **OBEN, fussL=bein(-.10, .30, 50, .12), fussR=bein(-.20, .40, 60, .12), **WUT), "aus"),
                 (21, P(lage=(0, 0, .34), dreh=(8, 0, 0), kopf=(-20, 0, 0), armL=(150, 4, 0), ellL=6, armR=(150, 4, 0), ellR=6, fussL=bein(.40, .46, 0, .2), fussR=bein(.40, .46, 0, .2), braue=24, lid=0, mund=.8), ""),
                 (28, P(**SITZT, braue=24, lid=0, mund=1), "zu"), (31, P(**SITZT, braue=-4, lid=10, mund=.6), ""), (37, P(lage=(0, .02, -.30), dreh=(18, 0, -14), **BREIT), ""))
        return bauch, karussell, laterne, bombe

    def adnaya():
        HO = dict(armL=(170, 10, 0), ellL=10, armR=(170, 10, 0), ellR=10)
        schrei = ((0, H, ""), (7, P(lage=(0, -.04, -.30), dreh=(26, 0, 0), kopf=(-20, 0, 0), armL=(80, 4, 0), ellL=6, armR=(80, 4, 0), ellR=6, **BREIT, braue=10, mund=.1), "aus"),
                  (13, P(lage=(0, .06, 0), dreh=(-10, 0, 0), brust=(-8, 0, 0), kopf=(-14, 0, 0), armL=(-20, 60, 0), ellL=60, armR=(-20, 60, 0), ellR=60, **BREIT, braue=-6, lid=0, mund=.7), "aus"),
                  (20, P(lage=(0, .18, .06), dreh=(-24, 0, 0), bauch=(-8, 0, 0), brust=(-16, 0, 0), kopf=(-16, 0, 0), armL=(-50, 60, 0), ellL=80, armR=(-50, 60, 0), ellR=80, fussL=(.12, .16, 0, 0), fussR=(.12, -.10, 0, 0), braue=14, lid=74, mund=.5), ""),
                  (24, P(lage=(0, -.26, -.24), dreh=(30, 0, 0), bauch=(10, 0, 0), brust=(6, 0, 0), kopf=(-40, 0, 0), armL=(-60, 50, 0), ellL=6, armR=(-60, 50, 0), ellR=6, fussL=(.14, .24, 0, 0), fussR=(.14, -.26, 0, 30), **SCHREIT), "zu"),
                  (34, P(lage=(0, -.24, -.24), dreh=(28, 0, 0), bauch=(10, 0, 0), brust=(6, 0, 0), kopf=(-38, 0, 6), armL=(-54, 54, 0), ellL=10, armR=(-54, 54, 0), ellR=10, fussL=(.14, .24, 0, 0), fussR=(.14, -.26, 0, 30), **SCHREIT), ""), (42, P(braue=-6, mund=.3), ""))
        plumps = ((0, H, ""), (6, P(lage=(.10, -.06, -.10), dreh=(4, 8, 0), kopf=(-10, 0, 0), **HO, **BREIT, braue=-14, mund=.4), "aus"), (12, P(lage=(-.08, .16, -.06), dreh=(-14, -8, 0), kopf=(-10, 0, 0), **HO, fussL=(.12, .18, .20, -10), fussR=(.12, -.06, 0, 0), braue=-20, lid=-6, mund=.9), ""),
                  (21, P(lage=(0, .50, -.56), dreh=(-46, 0, 0), bauch=(10, 0, 0), kopf=(6, 0, 0), armL=(176, 12, 0), ellL=4, armR=(176, 12, 0), ellR=4, fussL=bein(.60, .50, 0, .16), fussR=bein(.66, .56, 0, .16), braue=-22, lid=-6, mund=1), "zu"),
                  (26, P(lage=(0, .60, -.64), dreh=(-86, 0, 0), kopf=(20, 0, 0), armL=(176, 30, 0), ellL=4, armR=(176, 30, 0), ellR=4, fussL=bein(.56, .70, 0, .18), fussR=bein(.70, .60, 0, .18), braue=-18, lid=20, mund=.8), "aus"),
                  (34, P(lage=(0, .34, -.62), dreh=(-20, 0, 0), kopf=(-4, 0, 0), armL=(20, 50, 0), ellL=20, armR=(20, 50, 0), ellR=20, fussL=bein(.62, .50, 0, .16), fussR=bein(.62, .50, 0, .16), **FROH), ""), (43, P(**{"braue": -6, "mund": .5}), ""))
        LIEGT = dict(lage=(0, .10, -.62), dreh=(-90, 0, 0), bauch=(6, 0, 0), hals=(10, 0, 0), kopf=(24, 0, 0))
        def lieg(i, vor, z): s = 1 if i % 2 else -1; return P(**LIEGT, armL=(60 + 30 * s, 70, 0), ellL=20, armR=(60 - 30 * s, 70, 0), ellR=20, fussL=bein(vor, z, 0, .1), fussR=bein(vor, z, 0, .1), **FROH)
        tramp = ((0, H, ""), (7, P(**LIEGT, armL=(100, 10, 0), ellL=20, armR=(100, 10, 0), ellR=20, fussL=bein(.50, .66, 0, .1), fussR=bein(.50, .66, 0, .1), braue=-4, mund=.3), ""),
                 (11, lieg(1, .40, .62), ""), (15, lieg(2, .90, .80), "zu"), (20, lieg(3, .40, .62), ""), (24, lieg(4, .90, .80), "zu"), (29, lieg(5, .36, .62), ""), (35, lieg(6, .95, .84), "zu"), (41, lieg(7, .80, .80), ""),
                 (48, P(lage=(0, .20, -.56), dreh=(-20, 0, 0), kopf=(-4, 0, 0), armL=(90, 60, 0), ellL=20, armR=(90, 60, 0), ellR=20, fussL=bein(.62, .46, 0, .16), fussR=bein(.62, .46, 0, .16), **FROH), ""), (54, P(braue=-6, mund=.5), ""))
        def hops(y, z, **x): return P(**{**dict(lage=(0, y, z), dreh=(-6, 0, 0), bauch=(8, 0, 0), kopf=(-4, 0, 0), armL=(120, 60, 0), ellL=16, armR=(120, 60, 0), ellR=16, fussL=bein(.62, .56, 0, .14), fussR=bein(.62, .56, 0, .14), **FROH), **x})
        po = ((0, H, ""), (9, P(lage=(0, -.10, -.34), dreh=(44, 0, 0), kopf=(-24, 0, 0), armL=(70, 4, 0), ellL=4, armR=(70, 4, 0), ellR=4, **BREIT, braue=20, mund=.8), "zu"),
              (14, P(lage=(0, 0, -.44), dreh=(20, 0, 0), kopf=(-20, 0, 0), armL=(-50, 40, 0), ellL=20, armR=(-50, 40, 0), ellR=20, **BREIT, **FROH), ""),
              (21, hops(-1.0, 1.9, braue=-14, lid=0, mund=1), "aus"), (28, hops(-1.75, .36, armL=(160, 50, 0), armR=(160, 50, 0)), "zu"), (31, hops(-1.75, .44), "aus"),
              (38, hops(-.8, .8, dreh=(6, 0, 0), fussL=bein(.2, .3, 20, .1), fussR=bein(.1, .3, 20, .1)), ""), (42, P(lage=(0, 0, -.36), dreh=(16, 0, 0), **BREIT, **FROH), ""), (46, P(braue=-6, mund=.5), ""))
        return schrei, plumps, tramp, po

    def kai():
        VOR = dict(zielt=1.0, wohin=(0, -1, 0))
        kanone = ((0, H, ""), (7, P(lage=(0, 0, -.06), dreh=(2, 0, -14), kopf=(-6, 0, 14), armL=(88, 0, 0), ellL=10, armR=(20, 14, 0), ellR=70, **BREIT), "aus"),
                  (15, P(lage=(0, .06, -.14), dreh=(4, 0, -30), brust=(0, 0, -10), kopf=(-4, 0, 38), armL=(90, 0, 0), ellL=6, armR=(-10, 12, 0), ellR=90, zielt=1.0, wohin=(.10, -1, .06), **BREIT, braue=20), ""),
                  (22, P(lage=(0, .04, -.16), dreh=(6, 0, -20), brust=(0, 0, -4), kopf=(-6, 0, 24), armL=(90, 0, 0), ellL=6, armR=(14, 10, 0), ellR=76, zielt=1.0, wohin=(.10, -1, .06), **BREIT, braue=24), "aus"),
                  (26, P(lage=(0, .16, -.14), dreh=(-12, 0, -34), brust=(-10, 0, -14), kopf=(-2, 0, 40), armL=(50, 50, 0), ellL=40, armR=(8, 14, 0), ellR=84, zielt=1.0, wohin=(.06, -1, .30), fussL=(.12, .34, 0, -10), fussR=(.12, -.30, 0, 0), braue=26), "zu"),
                  (33, P(lage=(0, .14, -.14), dreh=(-8, 0, -30), brust=(-6, 0, -12), kopf=(-4, 0, 36), armL=(40, 40, 0), ellL=50, armR=(6, 14, 0), ellR=80, zielt=.6, wohin=(.06, -1, .10), fussL=(.12, .34, 0, -6), fussR=(.12, -.30, 0, 0), braue=20), "aus"), (43, P(), ""))
        def kran(w, **x): return P(**{**dict(lage=(0, .02, -.10), dreh=(0, 0, w * .20), bauch=(0, 0, w * .40), brust=(0, 0, w * .40), kopf=(-2, 0, 0), armL=(88, -2, 0), ellL=4, armR=(88, -2, 0), ellR=4, fussL=(.14, .16, 0, 0), fussR=(.14, -.16, 0, 0), geradeaus=0.0, braue=16), **x})
        dreht = ((0, H, ""), (8, kran(0), "aus"), (12, kran(7), ""), (23, kran(180), ""), (26, kran(180, lage=(0, .04, -.16), ellL=30, ellR=30), ""), (30, kran(180, armL=(92, 30, 0), armR=(92, 30, 0), braue=24), "zu"), (34, kran(180, armL=(80, 40, 0), armR=(80, 40, 0)), ""), (46, kran(10, armL=(40, 20, 0), ellL=50, armR=(20, 20, 0), ellR=60), ""), (48, P(), ""))
        HO = dict(armL=(172, 2, 0), ellL=10, armR=(172, 2, 0), ellR=10)
        start = ((0, H, ""), (10, P(lage=(0, .02, -.46), dreh=(18, 0, 0), kopf=(-20, 0, 0), **HO, **BREIT, braue=20), "aus"), (15, P(lage=(0, .02, -.40), dreh=(12, 0, 0), kopf=(-20, 0, 0), **HO, **BREIT, braue=24), ""),
                 (24, P(lage=(0, 0, .74), dreh=(-4, 0, 0), brust=(-8, 0, 0), kopf=(-30, 0, 0), **HO, fussL=bein(-.04, .02, 60, .06), fussR=bein(-.10, .10, 66, .06), braue=24), "zu"),
                 (28, P(lage=(0, 0, .80), dreh=(-6, 0, 0), brust=(-10, 0, 0), kopf=(-34, 0, 0), armL=(176, 16, 0), ellL=4, armR=(176, 16, 0), ellR=4, fussL=bein(-.04, .04, 60, .06), fussR=bein(-.12, .14, 66, .06), braue=20), "aus"),
                 (36, P(lage=(0, .02, -.40), dreh=(24, 0, 0), kopf=(-20, 0, 0), armL=(30, 50, 0), ellL=30, armR=(30, 50, 0), ellR=30, **BREIT, braue=14), "zu"), (43, P(), ""))
        HEBT = dict(lage=(-.06, .10, -.02), dreh=(-10, 6, 0), kopf=(14, 0, 0), armL=(10, 56, 0), ellL=40, armR=(10, 56, 0), ellR=40, fussL=(.10, -.06, 0, 0))
        stampf = ((0, H, ""), (9, P(lage=(0, -.08, -.36), dreh=(46, 0, 0), kopf=(-20, 0, 0), armL=(64, 0, 0), ellL=6, armR=(64, 0, 0), ellR=6, **BREIT), "zu"), (13, P(lage=(-.04, .04, -.12), dreh=(10, 4, 0), kopf=(4, 0, 0), armL=(30, 40, 0), ellL=30, armR=(30, 40, 0), ellR=30, fussL=(.10, -.04, 0, 0), fussR=(.06, .20, .30, 0)), ""),
                  (20, P(**HEBT, fussR=(.04, .46, .72, -10), braue=24), "aus"), (22, P(**HEBT, fussR=(.04, .48, .74, -10), braue=24), ""),
                  (26, P(lage=(-.02, -.18, -.20), dreh=(18, 0, 0), kopf=(6, 0, 0), armL=(-20, 50, 0), ellL=50, armR=(-20, 50, 0), ellR=50, fussL=(.10, -.10, 0, 20), fussR=(.04, .58, .20, 0), braue=26), "zu"),
                  (34, P(lage=(-.02, -.16, -.18), dreh=(18, 0, 0), kopf=(4, 0, 0), armL=(-14, 44, 0), ellL=54, armR=(-14, 44, 0), ellR=54, fussL=(.10, -.10, 0, 16), fussR=(.04, .54, .06, 0), braue=20), ""), (42, P(), ""))
        return kanone, dreht, start, stampf

    def sojina():
        def walzer(w, **x): return P(**{**dict(lage=(0, .02, .0), dreh=(-6, 0, w), kreis=w, brust=(-4, 0, 0), kopf=(-4, 8, 0), armL=(84, 0, 0), ellL=26, armR=(84, 0, 0), ellR=26, fussL=(.03, .06, 0, 36), fussR=(.02, -.08, .16, 50), braue=0, lid=20, mund=.1), **x})
        tanz = ((0, H, ""), (6, P(lage=(0, .02, -.12), dreh=(4, 0, 0), kreis=0, kopf=(-4, 0, 0), armL=(84, 0, 0), ellL=30, armR=(84, 0, 0), ellR=30, **BREIT, braue=0, lid=14), "aus"), (9, walzer(50), ""), (16, walzer(195), "lin"), (22, walzer(320), "lin"),
                (26, walzer(384, lage=(0, -.12, -.14), dreh=(14, 0, 384), armL=(90, 10, 0), ellL=6, armR=(90, 10, 0), ellR=4, fussL=(.10, .30, 0, 0), fussR=(.08, -.30, 0, 40), braue=14, lid=4, mund=.5), "aus"),
                (33, walzer(384, lage=(0, -.10, -.14), dreh=(10, 0, 384), armL=(70, 60, 0), ellL=10, armR=(96, 6, 0), ellR=6, fussL=(.10, .30, 0, 0), fussR=(.08, -.30, 0, 36), braue=0, lid=16, mund=.1), ""), (42, P(dreh=(13, 0, 336), kreis=360), ""))
        KNIET = dict(fussL=(.10, .30, 0, 0), fussR=(.10, -.36, 0, 60))
        schulter = ((0, H, ""), (7, P(lage=(0, .02, -.18), dreh=(6, 0, 0), kopf=(-6, 0, 0), armL=(84, 0, 0), ellL=40, armR=(84, 0, 0), ellR=40, **BREIT, braue=14), "aus"),
                    (14, P(lage=(0, -.10, -.50), dreh=(18, 0, -10), bauch=(8, 0, 0), kopf=(6, 0, 0), armL=(160, 4, 0), ellL=30, armR=(160, 4, 0), ellR=30, **KNIET, braue=20, lid=10), ""),
                    (20, P(lage=(0, -.06, -.54), dreh=(20, 0, 0), brust=(-10, 0, 0), kopf=(10, 0, 0), armL=(196, 4, 0), ellL=16, armR=(196, 4, 0), ellR=16, **KNIET, braue=22, lid=6), ""),
                    (25, P(lage=(0, -.04, -.52), dreh=(-6, 0, 0), brust=(-20, 0, 0), kopf=(8, 0, 0), armL=(226, 8, 0), ellL=4, armR=(226, 8, 0), ellR=4, **KNIET, braue=24, lid=0, mund=.8), "zu"),
                    (32, P(lage=(0, -.04, -.50), dreh=(4, 0, 14), brust=(-6, 0, 10), kopf=(-6, 0, -10), armL=(30, 40, 0), ellL=30, armR=(150, 60, 0), ellR=10, **KNIET, braue=4, lid=18), ""), (43, P(), ""))
        FREI = dict(armL=(20, 78, 0), ellL=16, fussL=(.03, .06, 0, 36), fussR=(.05, -.20, .24, 60))
        def eins(z, a=0, **x): return P(**{**dict(lage=(0, 0, z), dreh=(-4, a, 6), brust=(-6, 0, 4), kopf=(-28, 0, -4), armR=(176, 0, 0), ellR=4, **FREI, braue=-4, lid=16, mund=.2), **x})
        kreisel = ((0, H, ""), (6, P(lage=(0, .02, -.16), dreh=(6, 0, 0), kopf=(-20, 0, 0), armL=(170, 4, 0), ellL=20, armR=(174, 0, 0), ellR=20, **BREIT, braue=6), "aus"), (12, eins(.03), ""), (20, eins(.02, 3), ""),
                   (25, P(lage=(0, .02, -.26), dreh=(8, 0, 0), kopf=(-30, 0, 0), armL=(20, 70, 0), ellL=20, armR=(174, 0, 0), ellR=50, **BREIT, braue=16, lid=8), ""),
                   (30, eins(.06, fussL=(.03, .02, 0, 44), braue=10, lid=0, mund=.6), "zu"), (37, eins(.04, armR=(170, 20, 0), braue=-4), ""), (47, P(), ""))
        ZIEHT = dict(hammer=1.0)
        knauf = ((0, H, ""), (6, P(lage=(0, .02, -.10), dreh=(4, 0, -20), kopf=(-6, 0, 20), armL=(84, 0, 0), ellL=24, armR=(84, 0, 0), ellR=24, **BREIT, braue=14), "aus"),
                 (10, P(lage=(0, .06, -.20), dreh=(-6, 0, 30), kopf=(-4, 0, -30), armL=(70, 10, 0), ellL=20, armR=(60, 20, 0), ellR=40, fussL=(.10, -.10, 0, 0), fussR=(-.06, .56, .08, -10), braue=20, lid=6), "zu"),
                 (14, P(lage=(0, -.02, -.24), dreh=(26, 0, 10), kopf=(-10, 0, -10), armL=(60, 0, 0), ellL=6, armR=(10, 30, 0), ellR=90, fussL=(.10, .20, 0, 0), fussR=(.10, -.10, 0, 10), braue=14), ""),
                 (20, P(lage=(0, .02, .02), dreh=(-10, 0, -6), brust=(-10, 0, 0), kopf=(18, 0, 6), **ZIEHT, armR=(150, 0, 0), ellR=50, klinge=(0, .10, 1), armL=(140, -8, 0), ellL=60, fussL=(.10, .20, 0, 16), fussR=(.10, -.16, 0, 26), braue=20, lid=4), "aus"),
                 (26, P(lage=(0, -.16, -.46), dreh=(36, 0, 0), bauch=(12, 0, 0), brust=(10, 0, 0), kopf=(-14, 0, 0), **ZIEHT, armR=(60, 0, 0), ellR=14, klinge=(0, .06, 1), armL=(60, -8, 0), ellL=20, fussL=(.12, .34, 0, 0), fussR=(.12, -.30, 0, 50), braue=24, lid=0, mund=.8), "zu"),
                 (33, P(lage=(0, -.16, -.46), dreh=(36, 0, 0), bauch=(12, 0, 0), brust=(8, 0, 0), kopf=(-14, 0, 0), **ZIEHT, armR=(60, 0, 0), ellR=16, klinge=(0, .06, 1), armL=(50, 0, 0), ellL=26, fussL=(.12, .34, 0, 0), fussR=(.12, -.30, 0, 50), **WUT), ""),
                 (42, P(hammer=1.0, klinge=(-.45, .62, .45)), ""))
        return tanz, schulter, kreisel, knauf

    tab = {"tilda": tilda, "onno": onno, "adnaya": adnaya, "kai": kai, "sojina": sojina}[wer]()
    for t, (los, ende) in zip(tab, ZEITEN[wer]): assert t[-1][0] == ende, (wer, t[-1][0], ende)
    return tuple((n, folge(ende, *t), ende) for n, t, (los, ende) in zip(NAMEN, tab, ZEITEN[wer]))


def trifft(wer): return {n: los for n, (los, _) in zip(NAMEN, ZEITEN[wer])}
