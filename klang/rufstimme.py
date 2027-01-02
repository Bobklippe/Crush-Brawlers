"""Spricht Rufe (`gepackt`, `verlust`) mit dem Sprachmodell Kokoro-82M (Apache-2.0) auf dem eigenen PC und biegt sie zum Schreck oder Quatsch.
Vorteil gegenüber klang/erfinde.py: Jede Figur behält eine menschliche, immer gleiche Stimme.
Aufruf: .werkzeuge/hoerer/Scripts/python klang/rufstimme.py   schreibt jeden Vorschlag mit `stimme` dorthin, wo ihn klang/erfinde.py --packe findet.
Einstellungen je Vorschlag in vorschlaege.json unter `stimme`: `wer` (Sprecher), `sagt`, `tempo`, `hoehe`, `bogen` (Tonhöhe im Verlauf), `zittern`, `triller` (Opernbeben), `helm`,
`weg` (fliegt davon: wird leiser, dumpfer und hallt nach), `dazu` (Beigabe aus `BEIGABE`).
Lange Schreie: `hz` (Tonhöhe im Verlauf in Hertz), `lang` (Sekunden), `dehnt` (welcher Anteil gehalten wird), `rau`. Unbekannte Wörter lässt das Modell weg: kurze echte
Ausrufe nehmen (Ah, Whoa, No, Oh, Aargh, Wah, Eek) und hier strecken, nie „Aaaaah“ schreiben. Braucht `pip install pyworld` (MIT).
Nur eine Figur oder Sparte: klang/rufstimme.py [figur] [sparte]
Das Modell liegt in .werkzeuge/kokoro (kokoro-multi-lang-v1_0 aus den Veröffentlichungen von k2-fsa/sherpa-onnx, tts-models)."""
import json
import os
import sys
import wave

import numpy as np
import pyworld as pw
import sherpa_onnx as so

HIER = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(HIER, "..", ".werkzeuge", "kokoro", "kokoro-multi-lang-v1_0")
R = 48000
WER = {"jessica": 4, "bella": 2, "nova": 7, "fenrir": 14, "onyx": 17, "santa": 19, "alice": 20, "emma": 21, "isabella": 22, "lily": 23, "george": 26, "lewis": 27, "puck": 18}


def biege(x, hoehe, bogen, zittern, triller=0):
    """Spielt verschieden schnell ab wie ein Tonband. `bogen`: Tonhöhe von Anfang bis Ende, gleichmäßig verteilt."""
    v = hoehe * np.interp(np.linspace(0, 1, len(x)), np.linspace(0, 1, len(bogen)), bogen)
    if zittern:
        v = v * (1 + zittern * np.sin(2 * np.pi * 11 * np.arange(len(x)) / R))
    if triller:
        v = v * (1 + triller * np.sin(2 * np.pi * 6 * np.arange(len(x)) / R))
    ort = np.cumsum(1 / v)         # höher heißt: dasselbe Stück Ton in weniger Zeit
    return np.interp(np.arange(0, ort[-1]), ort, x)


def schrei(x, hz, lang, dehnt=(.3, .7), rau=.25, triller=0, kehle=1.06):
    """Macht aus einem kurzen Ausruf einen langen Schrei: WORLD trennt Tonhöhe und Klangfarbe, der Vokal wird gehalten und folgt dem Verlauf `hz`."""
    f0, t = pw.harvest(x, R, f0_floor=60, f0_ceil=700, frame_period=5)
    sp, ap = pw.cheaptrick(x, f0, t, R), pw.d4c(x, f0, t, R)
    stimmhaft = np.flatnonzero(f0 > 0)
    a, e = stimmhaft[0], stimmhaft[-1]
    kopf, lauf = np.arange(0, a), int(lang * 200)
    von, bis = a + dehnt[0] * (e - a), a + dehnt[1] * (e - a)
    vorn, hinten = von - a, e - bis
    mitte = max(10, lauf - vorn - hinten)
    # Im gehaltenen Teil langsam hin und her, sonst friert der Klang ein
    hin = von + (bis - von) * (.5 - .5 * np.cos(np.pi * np.linspace(0, 1, int(mitte))))
    weg = np.concatenate([np.arange(a, von), hin, np.arange(bis, e)])
    g = np.random.default_rng(len(x))
    n = len(weg)
    zufall = np.convolve(g.standard_normal(n + 8), np.ones(9) / 3, "valid")
    f = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(hz)), hz)
    f = np.convolve(np.pad(f, 8, "edge"), np.ones(17) / 17, "valid") * (1 + .012 * zufall) * (1 + triller * np.sin(2 * np.pi * 6 * np.arange(n) / 200) * np.clip(np.arange(n) / 50, 0, 1))
    hole = lambda m: np.array([np.interp(weg, np.arange(len(m)), m[:, k]) for k in range(m.shape[1])]).T  # noqa: E731
    S, A = np.exp(hole(np.log(sp))), hole(ap)
    achse = np.arange(S.shape[1])
    S = np.array([np.interp(achse / kehle, achse, z) for z in S])           # offener Mund: alles rückt etwas höher
    hell = achse / S.shape[1] * R / 2
    S *= (1 + (hell / 1400) ** 1.3 / (1 + (hell / 5000) ** 3)) ** 1.1 * (1 - .75 / (1 + (hell / 450) ** 4))   # wer schreit, klingt heller und schärfer, nicht nur höher
    A = np.clip(A + .05 + .16 * rau, 0, 1)
    f0neu, Sneu, Aneu = np.concatenate([np.zeros(a), f]), np.concatenate([sp[kopf] * .6, S]), np.concatenate([ap[kopf], A])
    y = pw.synthesize(f0neu, np.ascontiguousarray(Sneu), np.ascontiguousarray(Aneu), R, 5)
    # Kratzen: jede zweite Schwingung etwas schwächer
    halb = np.interp(np.arange(len(y)), np.arange(len(f0neu)) * R / 200, np.where(f0neu > 0, f0neu, 200)) / 2
    return y * (1 - .35 * rau * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(halb) / R)))


def band(x, tief, hoch):
    s, f = np.fft.rfft(x), np.fft.rfftfreq(len(x), 1 / R)
    return np.fft.irfft(s / (1 + (tief / np.maximum(f, 1)) ** 4) / (1 + (f / hoch) ** 4), len(x))


def im_helm(x):
    """Eng, blechern und mit einem tiefen Summen dazwischen, als käme es aus dem Lautsprecher am Anzug."""
    t = np.arange(len(x)) / R
    y = band(np.tanh(3 * band(x, 260, 3200)), 220, 3000)
    y = .55 * y + .6 * y * np.sin(2 * np.pi * 47 * t)
    k = int(.011 * R)
    return y + .45 * np.concatenate([np.zeros(k), y[:-k]])


def fliegt_weg(x):
    """Ab der Mitte leiser und dumpfer, dazu ein kurzer Nachhall: So klingt jemand, der in die Ferne stürzt."""
    t = np.linspace(0, 1, len(x))
    fern = np.clip((t - .45) / .55, 0, 1)
    y = x * (1 - fern) + band(x, 150, 1500) * fern
    y *= 1 - .62 * fern
    for s, g in ((.09, .30), (.17, .20), (.29, .11)):
        k = int(s * R)
        y = np.concatenate([y, np.zeros(max(0, len(x) + int(.3 * R) - len(y)))])
        y[k:k + len(x)] += g * band(x, 200, 2200) * np.linspace(.2, 1, len(x))
    return y


def ton(f, form=1.0):
    """Ton mit Obertönen zum Höhenverlauf `f` in Hertz."""
    ph = 2 * np.pi * np.cumsum(f) / R
    return sum(np.sin(k * ph) * k ** -(1 + form) for k in range(1, 8))


def pfeife(n):
    t = np.linspace(0, 1, n)
    f = np.interp(t, [0, .15, 1], [1500, 1900, 420]) * (1 + .012 * np.sin(2 * np.pi * 7 * t * n / R))
    return ton(f, 2) * np.interp(t, [0, .05, .8, 1], [0, 1, .8, 0]) * .30


def alarm(n):
    """Warnton, der immer schneller piept."""
    t = np.arange(n) / R
    takt = np.cumsum(np.interp(t, [0, n / R], [5, 13])) / R
    return ton(np.where(takt % 2 < 1, 1250., 940.), .6) * np.clip(np.sin(2 * np.pi * takt) * 5, 0, 1) * .22


def aus(n):
    """Der Anzug fährt herunter: sinkendes Heulen mit Stottern."""
    t = np.linspace(0, 1, n)
    return ton(np.interp(t, [0, .1, 1], [700, 900, 70]), .5) * np.interp(t, [0, .05, .9, 1], [0, 1, .7, 0]) * (.75 + .25 * np.sign(np.sin(2 * np.pi * np.cumsum(np.interp(t, [0, 1], [9, 30])) / R))) * .26


def blubber(n):
    """Blasen: viele kurze Töne, die nach oben rutschen, dichter zum Ende hin."""
    g, y = np.random.default_rng(4), np.zeros(n)
    for p in np.sort(g.beta(3.2, 1.3, 26)) * (n - .10 * R):
        m = int(g.uniform(.035, .085) * R)
        t = np.linspace(0, 1, m)
        y[int(p):int(p) + m] += np.sin(2 * np.pi * np.cumsum(g.uniform(260, 620) * (1 + 1.1 * t ** 2)) / R) * np.sin(np.pi * t) ** 1.5 * g.uniform(.5, 1)
    return y * .55


def horn(n):
    """Horn, dem die Luft ausgeht."""
    t = np.linspace(0, 1, n)
    f = np.interp(t, [0, .5, 1], [233, 228, 130]) * (1 + .01 * np.sin(2 * np.pi * 5.5 * t * n / R))
    return band(np.tanh(1.6 * ton(f, .1)), 120, 1600) * np.interp(t, [0, .06, .55, 1], [0, 1, .8, 0]) * .30


BEIGABE = {"pfeife": pfeife, "alarm": alarm, "aus": aus, "blubber": blubber, "horn": horn}


def fertig(x, dauer):
    p = np.abs(x) / np.abs(x).max()
    da = np.flatnonzero(np.convolve(p, np.ones(240) / 240, "same") > .02)
    x = x[max(0, da[0] - 96):da[-1] + 480][:int(dauer * R)].copy()
    n = min(len(x) // 3, int(.06 * R))
    x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
    x[:96] *= np.linspace(0, 1, 96)
    x = np.tanh(1.6 * x / np.abs(x).max())
    q = band(x, 200, 12000)
    k = min(len(q), int(.1 * R))
    x *= 10 ** (-17 / 20) / np.sqrt(np.convolve(q ** 2, np.ones(k) / k, "valid").max())     # gleich laut wie erfinde.py
    return np.where(np.abs(x) > .6, np.sign(x) * (.6 + .35 * np.tanh((np.abs(x) - .6) / .35)), x)


if __name__ == "__main__":
    p = lambda n: os.path.relpath(os.path.join(M, n))  # noqa: E731
    k = so.OfflineTtsKokoroModelConfig(model=p("model.onnx"), voices=p("voices.bin"), tokens=p("tokens.txt"), data_dir=p("espeak-ng-data"), lexicon=p("lexicon-us-en.txt"), dict_dir=p("dict"))
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=k, num_threads=6)))
    buch = json.load(open(os.path.join(HIER, "vorschlaege.json"), encoding="utf8"))["figuren"]
    nur = sys.argv[1:]
    for f, zug in ((f, z) for f in buch for z in ("gepackt", "verlust") if all(n in (f, z) for n in nur)):
        for nr, v in enumerate(buch[f][zug]["vorschlaege"]):
            s = v.get("stimme")
            if not s:
                continue
            a = tts.generate(s["sagt"], sid=WER[s["wer"]], speed=s.get("tempo", 1))
            x = np.asarray(a.samples, dtype=np.float64)
            x = np.interp(np.arange(0, len(x), a.sample_rate / R), np.arange(len(x)), x)
            laut = np.flatnonzero(np.convolve(np.abs(x), np.ones(480) / 480, "same") > .03 * np.abs(x).max())
            if s.get("weg"):
                x = x[laut[0]:laut[-1]]                       # der Bogen soll auf dem Schrei liegen, nicht auf der Stille
            if s.get("hz"):
                x = schrei(x, s["hz"], s["lang"], s.get("dehnt", (.3, .7)), s.get("rau", .25), s.get("triller", 0), s.get("kehle", 1.06))
            else:
                x = biege(x, s.get("hoehe", 1), s.get("bogen", [1]), s.get("zittern", 0), s.get("triller", 0))
            x = im_helm(x) if s.get("helm") else x
            x = x / np.abs(x).max()
            if s.get("dazu"):
                n = int((v["dauer"] - .25) * R)
                x = np.concatenate([x, np.zeros(max(0, n - len(x)))])
                x[:n] += BEIGABE[s["dazu"]](n)
            x = fertig(fliegt_weg(x) if s.get("weg") else x, v["dauer"])
            ziel = os.path.join(HIER, "..", ".werkzeuge", "moss", "roh", f, zug)
            os.makedirs(ziel, exist_ok=True)
            with wave.open(os.path.join(ziel, f"{nr}.wav"), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype("<i2").tobytes())
            print(f, zug, nr, v["name"], f"{len(x) / R:.2f} s", flush=True)
