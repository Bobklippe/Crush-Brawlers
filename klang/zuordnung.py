"""Schneidet die behaltenen Schnipsel so zu, wie es auf der Seite zum Aussortieren festgelegt wurde, und baut die Seite zum Zuordnen.

Aufruf: python klang/zuordnung.py <Ordner der Schnipsel> <Ordner mit auswahl.txt, dort landet auch das Ergebnis>
Ergebnis: NNN.wav (geschnitten, für das Spiel) und zuordnen.html (eine Datei). Enthält Aufnahmen: nie ins Repository, nie online.
"""
import base64
import json
import os
import re
import sys

import numpy as np

import bpy  # noqa: F401  (aud gibt es nur zusammen mit bpy)
import aud

HIER = os.path.dirname(os.path.abspath(__file__))
LAUT = 0.32
ZUEGE = [
    ("Leise Momente", [("stehen", "Steht herum und brabbelt"), ("sprung", "Springt"), ("luftsprung", "Zweiter und dritter Sprung"), ("schild", "Schild: hält sich die Ohren zu"), ("ausweichen", "Weicht aus")]),
    ("Schläge (Angriff)", [("leicht", "Leichter Angriff im Stehen"), ("nach", "Nachschlag"), ("seite", "Ruf nach vorn"), ("hoch", "Ruf nach oben"), ("tief", "Aufstampfen"), ("lauf", "Bauchklatscher aus dem Rennen"), ("luft", "Schläge in der Luft")]),
    ("Große Schläge (Angriff halten)", [("wuchtladen", "Holt Luft für den Wuchtschlag"), ("wseite", "Wuchtschrei nach vorn"), ("whoch", "Wuchtschrei nach oben"), ("wtief", "Trommeln auf den Boden")]),
    ("Spezial", [("sstand", "Schrei"), ("sseite", "Lachanfall"), ("shoch", "Mondschaukel"), ("stief", "Trotzanfall"), ("super", "Super: Mondritt")]),
    ("Stampfer (in der Luft nach unten)", [("ltief", "Popoklatscher (mit Angriff)"), ("sturz", "Schlummermond (mit Spezial)")]),
    ("Greifen", [("griff", "Greift zu"), ("wurf", "Wirft")]),
    ("Pech und Glück", [("aua", "Wird getroffen"), ("auaschwer", "Wird schwer getroffen"), ("raus", "Fliegt aus dem Bild"), ("tschuess", "Wirft jemanden hinaus, zum Beispiel „Tschüss!“"), ("wieder", "Kommt wieder"), ("sieg", "Gewinnt"), ("gewaehlt", "Wird in der Figurenwahl ausgesucht")]),
]


def main():
    ein, aus = map(os.path.abspath, sys.argv[1:3])
    text = open(os.path.join(aus, "auswahl.txt"), encoding="utf-8").read()
    nummern = [int(n) for n in re.findall(r"\d+", re.search(r"^Behalten:(.*)$", text, re.M)[1])]
    schnitt = {int(n): (float(a), float(b)) for n, a, b in re.findall(r"(\d+)=([\d.]+)-([\d.]+)", text)}
    dauern = {e["nr"]: e["dauer"] for e in json.load(open(os.path.join(ein, "liste.json"), encoding="utf-8"))}
    liste = []
    for nr in nummern:
        s = aud.Sound.file(os.path.join(ein, f"{nr:03d}.mp3")); rate = int(s.specs[0]); x = np.asarray(s.data(), dtype=np.float64).mean(1)
        if abs(len(x) / rate - dauern[nr]) > 0.06: print(f"Nr. {nr}: {len(x) / rate:.3f} s statt {dauern[nr]} s")
        a, b = schnitt.get(nr, (0, dauern[nr])); x = x[round(a * rate):round(b * rate)].copy()
        # Alle gleich laut machen, gemessen an der lautesten Zehntelsekunde. Die Datei ist der Stand bei 100, die Mitte (70) liegt 3 dB darunter
        n = rate // 10; stark = max(np.sqrt(np.square(x[i:i + n]).mean()) for i in range(0, max(1, len(x) - n), n // 10))
        x *= LAUT / stark; g = np.abs(x) > .7; x[g] = np.sign(x[g]) * (.7 + .25 * np.tanh((np.abs(x[g]) - .7) / .25))
        # Nur ein Hauch Blende gegen Knackser an den Schnittstellen
        v, h = round(rate * .004), round(rate * .012); x[:v] *= np.linspace(0, 1, v); x[-h:] *= np.linspace(1, 0, h)
        for endung, form, behaelter, codec in (("wav", aud.FORMAT_S16, aud.CONTAINER_WAV, aud.CODEC_PCM), ("mp3", aud.FORMAT_S16, aud.CONTAINER_MP3, aud.CODEC_MP3)):
            p = os.path.join(aus, f"{nr:03d}.{endung}"); aud.Sound.buffer(np.stack([x], 1).astype(np.float32), rate).write(p, rate, 1, form, behaelter, codec, 128000, 4096)
        teile = np.array_split(np.abs(x), 32); m = max(t.max() for t in teile) or 1
        liste.append(dict(nr=nr, dauer=round(len(x) / rate, 2), welle=[round(float(t.max() / m), 2) for t in teile], ton="data:audio/mpeg;base64," + base64.b64encode(open(p, "rb").read()).decode()))
    # Schon Entschiedenes steht in zuordnung.txt: bewegung=nummer@lautstärke+nummer@lautstärke
    p = os.path.join(aus, "zuordnung.txt"); start = {}
    if os.path.exists(p):
        for k, v in re.findall(r"(\w+)=([\d@+]+)", open(p, encoding="utf-8").read().split("Wunsch:")[0]):
            start[k] = [[int(x) for x in (t + "@70").split("@")[:2]] for t in v.split("+")]
    daten = json.dumps(dict(start=start, schnipsel=liste, zuege=ZUEGE), ensure_ascii=False).replace("</", "<\\/")
    ziel = os.path.join(aus, "Adnayas-Stimme-zuordnen.html")
    open(ziel, "w", encoding="utf-8").write(open(os.path.join(HIER, "zuordnung.html"), encoding="utf-8").read().replace("/*DATEN*/null", daten))
    print(f"{len(liste)} Töne, zusammen {sum(e['dauer'] for e in liste):.1f} s, {len(schnitt)} geschnitten. {os.path.getsize(ziel) / 1e6:.1f} MB")


main()
