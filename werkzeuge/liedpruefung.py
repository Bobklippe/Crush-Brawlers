"""Misst ein Arenalied nach, ohne es zu hören. Aufruf: python werkzeuge/liedpruefung.py turm 'musik_leuchtturm' [bild]
Prüft Oktavlage und Stimmung der benutzten Instrumente, je Takt die Töne gegen den Akkord, Lautheit und Höhenanteil je Spur, die Naht der Schleife. Mit `bild` ein Klangbild."""
import importlib
import os
import sys

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "klang"))
from baukasten import AUS, R  # noqa: E402
from aufnahmen import Instrument  # noqa: E402
import aud  # noqa: E402

kurz, modul = sys.argv[1:3]
m = importlib.import_module(modul)


def grundton(x):
    """YIN: erste deutliche Senke im Unterschied zum verschobenen Selbst."""
    y = x[int(.06 * R):int(.06 * R) + 4096 * 2]
    if len(y) < 4000:
        y = np.pad(x, (0, 8192))[:8192]
    n, b = len(y) // 2, R // 30
    b = min(b, n)
    d = np.array([np.sum((y[:n] - y[k:k + n]) ** 2) for k in range(b)])
    c = np.concatenate([[1], d[1:] * np.arange(1, b) / np.maximum(np.cumsum(d[1:]), 1e-12)])
    k = next((k for k in range(20, b - 1) if c[k] < 0.2 and c[k] <= c[k + 1]), 20 + int(np.argmin(c[20:])))
    return 69 + 12 * np.log2(R / k / 440)


if hasattr(m, "baue"):
    m.baue()
for q in (m, sys.modules.get("musik")):
    for name, i in sorted(vars(q).items()):
        if isinstance(i, Instrument) and (q is m):
            t = [n for n in sorted(i.toene) if 28 <= n <= 88]
            print(f"{name:10}", " ".join(f"{n}:{grundton(i.spiele(n, 0.6)) - n:+.1f}" for n in t[::max(1, len(t) // 7)]))
spuren = {}
for s in ("takt", "grund", "streicher", "gitarre", "wild") + (("nacht",) if os.path.exists(os.path.join(AUS, f"{kurz}-nacht.mp3")) else ()):
    x = aud.Sound.file(os.path.abspath(os.path.join(AUS, f"{kurz}-{s}.mp3" if kurz != "kampf" else f"{s}.mp3"))).data()
    ab = int(np.argmax(np.abs(x[:int(.085 * R), 0]))) + int(.23 * R)
    spuren[s] = x[ab:].mean(1)
laenge = m.TAKTE * m.TAKTLAENGE
takt = int(m.TAKTLAENGE * R)
for s, x in spuren.items():
    f = np.abs(np.fft.rfft(x)) ** 2
    q = np.fft.rfftfreq(len(x), 1 / R)
    teile = [10 * np.log10(np.sqrt(np.mean(x[i * takt:(i + 8) * takt] ** 2)) + 1e-9) * 2 for i in range(0, m.TAKTE, 8)]
    n = int(laenge * R)
    naht = np.max(np.abs(x[n - 200:n + 200])) if len(x) > n + 200 else 0
    print(f"{s:10} dB je Teil", " ".join(f"{t:.0f}" for t in teile), f"| unter 150 Hz {100 * f[q < 150].sum() / f.sum():.0f} %, 1 bis 5 kHz {100 * f[(q > 1000) & (q < 5000)].sum() / f.sum():.0f} %, über 5 kHz {100 * f[q > 5000].sum() / f.sum():.0f} %")
import musik as M  # noqa: E402
schief = []
for s in ("grund", "streicher", "gitarre"):
    treffer = []
    for i, a in enumerate(m.FOLGE):
        y = spuren[s][i * takt:(i + 1) * takt]
        f, q = np.abs(np.fft.rfft(y * np.hanning(len(y)))) ** 2, np.fft.rfftfreq(len(y), 1 / R)
        c = np.zeros(12)
        ok = (q > 70) & (q < 1500)
        np.add.at(c, np.round(69 + 12 * np.log2(q[ok] / 440)).astype(int) % 12, f[ok])
        will = {(M.TON[t[0]] + ("#" in t)) % 12 for t in M.AKKORD[a][1:]}
        anteil = sum(c[w] for w in will) / c.sum()
        treffer.append(anteil)
        if anteil < 0.55:
            schief.append(f"{s} Takt {i + 1} ({a}) {anteil:.0%}")
    print(f"{s}: Akkordtöne im Schnitt {np.mean(treffer):.0%}")
print("Auffällig (Durchgangstöne der Melodie sind normal):", "; ".join(schief) or "nichts")
