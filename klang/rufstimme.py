"""Spricht Rufe mit dem Sprachmodell Kokoro-82M (Apache-2.0) auf dem eigenen PC und biegt sie zum Schreck oder Quatsch.
Vorteil gegenüber klang/erfinde.py: Jede Figur behält eine menschliche, immer gleiche Stimme.
Aufruf: .werkzeuge/hoerer/Scripts/python klang/rufstimme.py   schreibt jeden Vorschlag mit `stimme` dorthin, wo ihn klang/erfinde.py --packe findet.
Einstellungen je Vorschlag in vorschlaege.json unter `stimme`: `wer` (Sprecher), `sagt`, `tempo`, `hoehe`, `bogen` (Tonhöhe im Verlauf), `zittern`, `helm`.
Das Modell liegt in .werkzeuge/kokoro (kokoro-multi-lang-v1_0 aus den Veröffentlichungen von k2-fsa/sherpa-onnx, tts-models)."""
import json
import os
import wave

import numpy as np
import sherpa_onnx as so

HIER = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(HIER, "..", ".werkzeuge", "kokoro", "kokoro-multi-lang-v1_0")
R = 48000
WER = {"jessica": 4, "bella": 2, "nova": 7, "fenrir": 14, "onyx": 17, "santa": 19, "alice": 20, "emma": 21, "isabella": 22, "lily": 23, "george": 26, "lewis": 27, "puck": 18}


def biege(x, hoehe, bogen, zittern):
    """Spielt verschieden schnell ab wie ein Tonband. `bogen`: Tonhöhe von Anfang bis Ende, gleichmäßig verteilt."""
    v = hoehe * np.interp(np.linspace(0, 1, len(x)), np.linspace(0, 1, len(bogen)), bogen)
    if zittern:
        v = v * (1 + zittern * np.sin(2 * np.pi * 11 * np.arange(len(x)) / R))
    ort = np.cumsum(1 / v)         # höher heißt: dasselbe Stück Ton in weniger Zeit
    return np.interp(np.arange(0, ort[-1]), ort, x)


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
    for f, zuege in buch.items():
        for nr, v in enumerate(zuege["gepackt"]["vorschlaege"]):
            s = v.get("stimme")
            if not s:
                continue
            a = tts.generate(s["sagt"], sid=WER[s["wer"]], speed=s.get("tempo", 1))
            x = np.asarray(a.samples, dtype=np.float64)
            x = np.interp(np.arange(0, len(x), a.sample_rate / R), np.arange(len(x)), x)
            x = biege(x, s.get("hoehe", 1), s.get("bogen", [1]), s.get("zittern", 0))
            x = fertig(im_helm(x) if s.get("helm") else x, v["dauer"])
            ziel = os.path.join(HIER, "..", ".werkzeuge", "moss", "roh", f, "gepackt")
            os.makedirs(ziel, exist_ok=True)
            with wave.open(os.path.join(ziel, f"{nr}.wav"), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype("<i2").tobytes())
            print(f, nr, v["name"], f"{len(x) / R:.2f} s", flush=True)
