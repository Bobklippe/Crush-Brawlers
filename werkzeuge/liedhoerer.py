"""Lässt das Prüfmodell CLAP Mischungen aus liedmischung.py einordnen (Ersatz für fehlende Ohren, nur ein Hinweis).
Aufruf: .werkzeuge/moss/umgebung/Scripts/python.exe werkzeuge/liedhoerer.py datei.wav … -- "a sea shanty" "rock music" …"""
import sys

import numpy as np
import soundfile
import torch
from transformers import ClapModel, ClapProcessor

i = sys.argv.index("--")
ORT = ".werkzeuge/moss/hoerer"
m, p = ClapModel.from_pretrained(ORT).eval(), ClapProcessor.from_pretrained(ORT)
texte = sys.argv[i + 1:]


def fest(x):
    x = x if torch.is_tensor(x) else x.pooler_output
    return x / x.norm(dim=-1, keepdim=True)


with torch.no_grad():
    t = fest(m.get_text_features(**p(text=texte, return_tensors="pt", padding=True)))
    for d in sys.argv[1:i]:
        x, r = soundfile.read(d)
        x = x.mean(1)
        x = np.interp(np.arange(0, len(x) / r, 1 / 48000), np.arange(len(x)) / r, x).astype(np.float32)
        stuecke = [x[k:k + 480000] for k in range(0, len(x) - 470000, 480000)]
        try:
            e = p(audio=stuecke, sampling_rate=48000, return_tensors="pt")
        except (TypeError, ValueError):
            e = p(audios=stuecke, sampling_rate=48000, return_tensors="pt")
        a = fest(m.get_audio_features(**e))
        w = (a @ t.T).mean(0).tolist()
        print(d.split("/")[-1], "|", ", ".join(f"{s} {v:.2f}" for v, s in sorted(zip(w, texte), reverse=True)))
