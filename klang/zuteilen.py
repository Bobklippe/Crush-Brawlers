"""Bringt ausgesuchte Klänge aus dem Klang-Editor ins Spiel: je Bewegung zwei, nach einer Pause Klang 1, bei schnellen Wiederholungen im Wechsel.
Aufruf: python klang/zuteilen.py '<Zeile ab #{ aus dem freigegebenen Wunsch>'   (ohne Zeile: nur neu bauen)
Merkt sich alles in klang/zuteilung.json und schreibt public/klang/zuege.mp3 und src/klang/zuege.ts.
Eigene Aufnahmen holt vorher `node .werkzeuge/post.mjs` nach .werkzeuge/wunschtoene/. Fertige Klänge aus Vorlagen macht vorher klang/erfinde.py."""
import json
import os
import sys

import numpy as np

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import bpy  # noqa: E402,F401  (aud gibt es nur zusammen mit bpy)
import aud  # noqa: E402
from baukasten import R, mit_marke, schreibe  # noqa: E402

LISTE, VOR = os.path.join(HIER, "zuteilung.json"), os.path.join(HIER, "..", "public", "klangvorschlaege")
alles = json.load(open(LISTE, encoding="utf8")) if os.path.exists(LISTE) else {}


def ereignis(b):
    """Kennung im Editor -> Ereignis im Spiel, siehe `zugklang` in src/klang/geschehen.ts."""
    if "-" in b:
        g, nr = b.split("-")
        return f"{'wurf' if g == 'griff' else 'schlag'}-{nr}"
    return {"rennen": "schritt", "getroffen": "treffer"}.get(b, b)


def lade(pfad):
    s = aud.Sound.file(pfad).resample(R, aud.RESAMPLE_QUALITY_HIGH) if hasattr(aud, "RESAMPLE_QUALITY_HIGH") else aud.Sound.file(pfad).resample(R, 3)
    return np.asarray(s.data(), dtype=np.float64).mean(1)


if len(sys.argv) > 1:
    w = json.loads(sys.argv[1].strip().lstrip("#"))
    fuenf = json.load(open(os.path.join(VOR, f"{w['f']}.json"), encoding="utf8"))
    fuenf = fuenf.get(w["b"]) or fuenf.get("*") or []
    neu = []
    for p in w["k"]:
        if not p:
            neu.append(None)      # „wie bisher“: hier spielt weiter der übliche Klang
            continue
        if p["q"] == "eigen":
            datei = os.path.join(HIER, "..", ".werkzeuge", "wunschtoene", f"{p.get('t')}.wav")
            if p.get("m") or not os.path.exists(datei):
                sys.exit("Nur Vorlage: erst mit klang/erfinde.py --vorlage einen Klang daraus machen." if p.get("m") else f"{datei} fehlt: node .werkzeuge/post.mjs ton {p.get('t')}")
            neu.append({"datei": f".werkzeuge/wunschtoene/{p['t']}.wav", "ab": p["a"], "dauer": round(p["e"] - p["a"], 4), "laut": p["l"], "hoehe": p["h"], "nach": p["s"] / 1000, "name": p["n"]})
            continue
        neu.append({"quelle": f"{w['f']}.mp3", "ab": round(fuenf[p["q"]]["ab"] + p["a"], 4), "dauer": round(p["e"] - p["a"], 4), "laut": p["l"], "hoehe": p["h"], "nach": p["s"] / 1000, "name": p["n"]})
    alles.setdefault(w["f"], {})[w["b"]] = neu
    if not any(neu):
        del alles[w["f"]][w["b"]]
teile, ort, zeilen, ton = [], 0.0, [], {}
for f, zuege in sorted(alles.items()):
    if not zuege:
        continue
    zeilen.append(f"  {f}: {{")
    for b, paar in sorted(zuege.items()):
        stellen = []
        for p in paar:
            if not p:
                stellen.append("null")
                continue
            pfad = os.path.join(HIER, "..", p["datei"]) if p.get("datei") else os.path.join(VOR, p["quelle"])
            if pfad not in ton:
                ton[pfad] = lade(pfad)
                # Der Knacks steht bei 0,02 s, MP3 kann ihn verschieben
                ton[pfad + "um"] = 0 if p.get("datei") else int(np.argmax(np.abs(ton[pfad][:int(0.09 * R)]) > 0.4)) - int(0.02 * R)
            a = max(0, int(p["ab"] * R) + ton[pfad + "um"])
            x = ton[pfad][a:a + int(p["dauer"] * R)].copy()
            n = min(len(x) // 4, int(0.012 * R))
            x[-n:] *= np.linspace(1, 0, n)
            x[:int(0.002 * R)] *= np.linspace(0, 1, int(0.002 * R))      # wie im Klang-Editor, sonst knackt ein Schnitt mitten im Ton
            stellen.append(f"[{ort:.4f}, {len(x) / R:.4f}, {p['laut']:g}, {p['hoehe']:g}, {p['nach']:g}]")
            teile += [x, np.zeros(int(0.06 * R))]
            ort += len(x) / R + int(0.06 * R) / R
        zeilen.append(f"    '{ereignis(b)}': [{', '.join(stellen)}],")
    zeilen.append("  },")
json.dump(alles, open(LISTE, "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1)
if teile:
    schreibe("zuege.mp3", mit_marke(np.concatenate(teile)[:, None]), 96000)
ts = os.path.join(HIER, "..", "src", "klang", "zuege.ts")
kopf = open(ts, encoding="utf8").read().split("export const ZUEGE")[0]
rumpf = "{\n" + "\n".join(zeilen) + "\n}" if zeilen else "{}"
open(ts, "w", encoding="utf8", newline="\n").write(kopf + "export const ZUEGE: Partial<Record<string, Readonly<Record<string, readonly [Zugklang | null, (Zugklang | null)?]>>>> = " + rumpf + ";\n")
print(sum(len(z) for z in alles.values()), "Bewegungen mit eigenem Klang")
