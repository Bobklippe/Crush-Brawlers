"""Mischt ein Arenalied so, wie es im Spiel klingt: ruhig, mittel, eng, dann Rauswurf. Aufruf: python werkzeuge/liedmischung.py turm 51.43 0.5357
Der Traummond braucht noch die Schläge der Belohnung: mond 41.538 0.28846 12
Ergibt pruefbilder/lieder/<name>-{ruhig,mittel,eng}.wav und <name>-hoerprobe.mp3 zum Verschicken (steigert sich über die Schleife, am Ende die Belohnung)."""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "klang"))
import bpy  # noqa: F401,E402
import aud  # noqa: E402
from baukasten import AUS, R, VORLAUF  # noqa: E402

kurz, laenge, schlag = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
JUBEL = int(sys.argv[4]) if len(sys.argv) > 4 else 8    # Schläge der Belohnungsmelodie, wie `takte` in STUECKE
ZIEL = os.path.abspath("pruefbilder/lieder")
os.makedirs(ZIEL, exist_ok=True)


def lies(n):
    x = aud.Sound.file(os.path.abspath(os.path.join(AUS, n + ".mp3"))).data()
    x = x[int(np.argmax(np.abs(x[:int(.085 * R), 0]))) + int((VORLAUF - 0.02) * R):]
    return np.repeat(x, 2, 1) if x.shape[1] == 1 else x


n = int(laenge * R)
v = "" if kurz == "kampf" else kurz + "-"
S = {s: lies(v + s)[int(.15 * R):][:n] for s in ("takt", "grund", "streicher", "gitarre", "wild")}


def raus(name, x, art=""):
    x = np.ascontiguousarray(np.tanh(x * 0.75), dtype=np.float32)
    mp3 = name.endswith("mp3")
    aud.Sound.buffer(x, R).write(os.path.join(ZIEL, name), R, 2, aud.FORMAT_S16, aud.CONTAINER_MP3 if mp3 else aud.CONTAINER_WAV, aud.CODEC_MP3 if mp3 else aud.CODEC_PCM, 160000, 4096)


raus(f"{kurz}-ruhig.wav", S["takt"] + S["grund"])
raus(f"{kurz}-mittel.wav", S["takt"] + S["grund"] + S["streicher"])
raus(f"{kurz}-eng.wav", sum(S.values()))
t = np.arange(n) / n
alles = S["takt"] + S["grund"]
for s, ab in (("streicher", 0.12), ("gitarre", 0.3), ("wild", 0.62)):
    alles = alles + S[s] * np.clip((t - ab) / 0.05, 0, 1)[:, None]
if os.path.exists(os.path.join(AUS, v + "nacht.mp3")):    # Burgruine: eigene Hörprobe für die Nacht
    x = lies(v + "nacht")[int(.15 * R):][:n]
    raus(f"{kurz}-nacht.wav", S["takt"] + S["grund"] + S["streicher"] + x)
    raus(f"{kurz}-nacht-hoerprobe.mp3", (S["takt"] + S["grund"] + S["streicher"] + x + S["gitarre"] * np.clip((t - 0.5) / 0.05, 0, 1)[:, None])[:int(48 * schlag * R)])
b = lies((v if os.path.exists(os.path.join(AUS, v + "belohnung.mp3")) else "") + "belohnung")
ende = np.zeros((max(len(b), int(JUBEL * schlag * R)), 2))
ende[:len(b)] += b
ende[:int(JUBEL * schlag * R)] += S["takt"][:int(JUBEL * schlag * R)]
raus(f"{kurz}-hoerprobe.mp3", np.concatenate([alles, ende, sum(S.values())[int(JUBEL * schlag * R):int(24 * schlag * R)]]))
