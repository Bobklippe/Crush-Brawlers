"""Stellt Adnayas ausgesuchte, fertig geschnittene Aufnahmen im Klang-Editor bereit, für jede Bewegung dieselben.
Aufruf: python klang/vorhandene.py <Ordner aus zuordnung.py>. Nimmt nur, was in auswahl.txt unter „Behalten“ steht.
Schreibt public/klangvorschlaege/adnaya.mp3 und adnaya.json. Rohaufnahmen und Aussortiertes bleiben auf dem PC."""
import json
import os
import re
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
import bpy  # noqa: E402,F401  (aud gibt es nur zusammen mit bpy)
import aud  # noqa: E402
from baukasten import AUS, R, VORLAUF, mit_marke, schreibe  # noqa: E402

RUFE = {"stehen": "Stehen", "sprung": "Sprung", "luftsprung": "Luftsprung", "schild": "Schild", "ausweichen": "Ausweichen", "leicht": "Schlag", "nach": "zweiter Schlag", "seite": "Schlag zur Seite",
        "hoch": "Schlag nach oben", "tief": "Schlag nach unten", "lauf": "Laufangriff", "luft": "Luftschlag", "wuchtladen": "Aufladen", "wseite": "Wucht zur Seite", "whoch": "Wucht nach oben", "wtief": "Wucht nach unten",
        "sstand": "Spezial", "sseite": "Spezial zur Seite", "shoch": "Spezial nach oben", "stief": "Spezial nach unten", "super": "Super", "ltief": "Luftschlag nach unten", "sturz": "Stampfer", "griff": "Griff", "wurf": "Wurf",
        "aua": "Aua", "auaschwer": "starkes Aua", "raus": "Hinausfliegen", "tschuess": "Abschied", "wieder": "Wiederkommen", "sieg": "Sieg", "gewaehlt": "Auswahl"}
ordner = os.path.abspath(sys.argv[1])
behalten = [int(x) for x in re.search(r"Behalten: ([\d, ]+)", open(os.path.join(ordner, "auswahl.txt"), encoding="utf-8").read())[1].split(",")]
wo = {}
for ruf, liste in re.findall(r"(\w+)=([\d@+]+)", open(os.path.join(ordner, "zuordnung.txt"), encoding="utf-8").read().split("Wunsch:")[0]):
    for t in liste.split("+"):
        wo.setdefault(int(t.split("@")[0]), []).append(RUFE[ruf])
teile, eintraege, ort = [], [], VORLAUF
for nr in behalten:
    s = aud.Sound.file(os.path.join(ordner, f"{nr:03d}.wav"))
    assert int(s.specs[0]) == R
    x = np.asarray(s.data(), dtype=np.float64).mean(1)
    eintraege.append({"name": f"Aufnahme {nr}" + (f" (jetzt: {', '.join(wo[nr])})" if nr in wo else ""), "ab": round(ort, 4), "dauer": round(len(x) / R, 4)})
    teile += [x, np.zeros(R // 10)]
    ort += (len(x) + R // 10) / R
ziel = os.path.join(AUS, "..", "klangvorschlaege")
os.makedirs(ziel, exist_ok=True)
schreibe(os.path.join("..", "klangvorschlaege", "adnaya.mp3"), mit_marke(np.concatenate(teile)[:, None]), 80000)
json.dump({"*": eintraege}, open(os.path.join(ziel, "adnaya.json"), "w", encoding="utf8", newline="\n"), ensure_ascii=False)
print(len(eintraege), "Aufnahmen,", round(ort), "Sekunden")
