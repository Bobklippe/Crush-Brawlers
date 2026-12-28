"""Schneidet aus Videos oder Tonaufnahmen alle Stellen, an denen jemand etwas von sich gibt, und baut daraus eine Seite zum
Anhören, Aussortieren und Zuordnen. Das Bild der Videos bleibt unbeachtet. Alles bleibt auf diesem PC.

Aufruf: python klang/schnipsel.py [Ordner, sonst aufnahmen/] [Ausgabe, sonst .werkzeuge/schnipsel/]
Liegt in der Ausgabe eine urteil.json ({"datei@sekunde": [Stufe 1 bis 3, Punkte]}), ordnet sie die Schnipsel: 1 Kind, 2 vielleicht, 3 bleibt weg.
Ergebnis: stimme.html (eine einzige Datei mit allen Schnipseln), dazu die Schnipsel als MP3 und liste.json.
"""
import base64
import json
import os
import sys

import numpy as np

import bpy  # noqa: F401  (aud gibt es nur zusammen mit bpy)
import aud
from baukasten import R, huelle

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.dirname(HIER)
ENDUNGEN = (".mp4", ".mov", ".m4v", ".3gp", ".mkv", ".webm", ".avi", ".mts", ".wav", ".mp3", ".m4a", ".aac", ".ogg", ".opus", ".flac")
SCHRITT = 441              # 10 ms
FENSTER = 2048


def lade(pfad):
    s = aud.Sound.file(pfad)
    rate = s.specs[0]
    x = np.asarray(s.data(), dtype=np.float64).mean(1)
    if abs(rate - R) > 1:
        if rate > R:
            f = np.fft.rfft(x); f[int(len(f) * R / rate * 0.97):] = 0; x = np.fft.irfft(f, len(x))
        x = np.interp(np.arange(0, len(x) - 1, rate / R), np.arange(len(x)), x)
    return x - x.mean()


def entrausche(x):
    """Zieht das gleichmäßige Grundrauschen ab (Raum, Mikrofon). Stückweise, damit auch lange Videos in den Speicher passen."""
    n, h = FENSTER, FENSTER // 4
    w = np.hanning(n)
    x = np.concatenate([np.zeros(n), x, np.zeros(n * 2)])
    zahl = (len(x) - n) // h
    freq = np.fft.rfftfreq(n, 1 / R)
    probe = np.array([np.abs(np.fft.rfft(x[i * h:i * h + n] * w)) for i in range(0, zahl, max(1, zahl // 3000))])
    grund = np.percentile(probe, 15, axis=0) * 1.6
    aus, vor = np.zeros(len(x)), np.ones(len(freq))
    tief = 1 / np.sqrt(1 + (130 / np.maximum(freq, 1)) ** 6)
    for i in range(zahl):
        f = np.fft.rfft(x[i * h:i * h + n] * w)
        g = np.clip(1 - (grund / np.maximum(np.abs(f), 1e-9)) ** 1.5, 0.06, 1)
        vor = np.maximum(g, vor * 0.6)          # langsam schließen, sonst zwitschert es
        aus[i * h:i * h + n] += np.fft.irfft(f * vor * tief, n) * w
    return aus[n:-2 * n] / 1.5


def tonhoehe(s):
    """Grundton und wie deutlich er ist (0 bis 1), für ein kurzes Stück."""
    s = s - s.mean()
    e = np.dot(s, s)
    if e < 1e-9:
        return 0, 0
    f = np.fft.rfft(s, 2 * len(s)); a = np.fft.irfft(f * np.conj(f))[:len(s)] / e
    a = a / np.maximum(1 - np.arange(len(s)) / len(s), 0.2)
    von, bis = R // 1300, R // 85
    spitzen = [k for k in range(von + 1, min(bis, len(a) - 1)) if a[k] > a[k - 1] and a[k] >= a[k + 1]]
    if not spitzen:
        return 0, 0
    hoch = max(a[k] for k in spitzen)
    k = next(k for k in spitzen if a[k] > hoch * 0.88)      # erste deutliche Spitze, sonst landet man eine Oktave zu tief
    return R / k, float(min(a[k], 1))


def stellen(x):
    """Anfang und Ende jeder lauten Stelle in Schritten von 10 ms."""
    n = len(x) // SCHRITT
    if n < 20:
        return []
    db = 10 * np.log10(np.square(x[:n * SCHRITT]).reshape(n, SCHRITT).mean(1) + 1e-12)
    db = np.convolve(db, np.ones(3) / 3, "same")
    laut = np.percentile(db, 99.5)
    # Leise Aufnahmen und Dauerlärm vertragen: Die Schwelle richtet sich nach der Umgebung, 8 Sekunden um jede Stelle
    umfeld = np.array([np.percentile(db[max(0, i - 400):i + 400], 20) for i in range(0, n, 50)])
    schwelle = np.maximum(np.interp(np.arange(n), np.arange(0, n, 50), umfeld) + 9, laut - 34)
    an = db > schwelle
    roh, i = [], 0
    while i < n:
        if an[i]:
            j = i
            while j < n and an[j]: j += 1
            roh.append([i, j]); i = j
        else: i += 1
    eins = []
    for a, b in roh:            # Silben eines Wortes gehören zusammen
        if eins and a - eins[-1][1] < 22: eins[-1][1] = b
        else: eins.append([a, b])
    aus = []
    def teile(a, b):            # Zu Langes an der leisesten Stelle trennen
        if b - a <= 350: aus.append((a, b)); return
        m = a + 60 + int(np.argmin(db[a + 60:b - 60])); teile(a, m); teile(m, b)
    for a, b in eins:
        if b - a >= 9: teile(a, b)
    return aus


def beurteile(s):
    """Wie hoch und wie sehr klingt es nach Stimme? Ein Kleinkind spricht meist über 250 Hz, Erwachsene darunter."""
    t = [tonhoehe(s[i:i + 1764]) for i in range(0, max(1, len(s) - 1764), 882)]
    klar = [h for h, d in t if d > 0.55]
    return (float(np.median(klar)) if klar else 0.0), len(klar) / max(1, len(t))


ZUEGE = [
    ("Leise Momente", [("stehen", "Steht herum und brabbelt"), ("sprung", "Springt"), ("luftsprung", "Zweiter und dritter Sprung"), ("schild", "Schild: hält sich die Ohren zu"), ("ausweichen", "Weicht aus")]),
    ("Schläge", [("leicht", "Leichter Angriff: „Ba!“"), ("nach", "Nachschlag"), ("seite", "Ruf nach vorn"), ("hoch", "Ruf nach oben"), ("tief", "Aufstampfen"), ("lauf", "Bauchklatscher aus dem Rennen"), ("luft", "Schläge in der Luft")]),
    ("Große Schläge", [("wuchtladen", "Wuchtschlag: Luft holen"), ("wseite", "Wuchtschrei nach vorn"), ("whoch", "Wuchtschrei nach oben"), ("wtief", "Trommeln auf den Boden")]),
    ("Spezial", [("sstand", "Schrei"), ("sseite", "Lachanfall"), ("shoch", "Mondschaukel"), ("stief", "Trotzanfall"), ("super", "Super: Mondritt")]),
    ("Greifen", [("griff", "Greift zu"), ("wurf", "Wirft")]),
    ("Pech und Glück", [("aua", "Wird getroffen"), ("auaschwer", "Wird schwer getroffen"), ("raus", "Fliegt aus dem Bild"), ("tschuess", "Wirft jemanden hinaus, zum Beispiel „Tschüss!“"), ("wieder", "Kommt wieder"), ("sieg", "Gewinnt"), ("gewaehlt", "Wird in der Figurenwahl ausgesucht")]),
]


def main():
    arg = sys.argv[1:]
    ein = os.path.abspath(arg[0] if arg else os.path.join(WURZEL, "aufnahmen"))
    aus = os.path.abspath(arg[1] if len(arg) > 1 else os.path.join(WURZEL, ".werkzeuge", "schnipsel"))
    os.makedirs(aus, exist_ok=True)
    dateien = sorted(os.path.join(o, d) for o, _, ds in os.walk(ein) for d in ds if d.lower().endswith(ENDUNGEN))
    if not dateien:
        sys.exit(f"Keine Aufnahmen in {ein}")
    liste = []
    for pfad in dateien:
        name = os.path.relpath(pfad, ein)
        try: x = lade(pfad)
        except Exception as e:
            print("FEHLER", name, "hat keine lesbare Tonspur:", e); continue
        x = entrausche(x); gefunden = stellen(x)
        for a, b in gefunden:
            s = x[max(0, a * SCHRITT - 2205):b * SCHRITT + 4410].copy()
            hoehe, klar = beurteile(x[a * SCHRITT:b * SCHRITT])
            s *= huelle(len(s), 0.02, 0.08)
            s *= min(0.89 / max(np.abs(s).max(), 1e-6), 0.16 / max(np.sqrt(np.square(s).mean()), 1e-6))
            liste.append(dict(quelle=name, von=round(a / 100, 2), dauer=round(len(s) / R, 2), hoehe=round(hoehe), klar=round(klar, 2), kind=bool(hoehe >= 250 and klar >= 0.25), ton=s))
        print(f"{name}: {len(x) / R:.0f} s, {len(gefunden)} Stellen")
    urteil = os.path.join(aus, "urteil.json")
    if os.path.exists(urteil):
        u = json.load(open(urteil, encoding="utf-8"))
        for e in liste: e["stufe"], e["punkte"] = u.get(f"{e['quelle']}@{e['von']}", [3, 0])
        liste = sorted((e for e in liste if e["stufe"] < 3), key=lambda e: (e["stufe"], -e["punkte"]))
        for e in liste: e["kind"] = e["stufe"] == 1
    else: liste.sort(key=lambda e: not e["kind"])     # Vermutlich das Kind zuerst, sonst in der Reihenfolge der Videos
    for i, e in enumerate(liste, 1):
        s = e.pop("ton"); e["nr"] = i; p = os.path.join(aus, f"{i:03d}.mp3")
        aud.Sound.buffer(np.stack([s], 1).astype(np.float32), R).write(p, R, 1, aud.FORMAT_S16, aud.CONTAINER_MP3, aud.CODEC_MP3, 96000, 4096)
        teile = np.array_split(np.abs(s), 40); m = max(t.max() for t in teile) or 1
        e["welle"] = [round(float(t.max() / m), 2) for t in teile]
        e["ton"] = "data:audio/mpeg;base64," + base64.b64encode(open(p, "rb").read()).decode()
    json.dump([{k: v for k, v in e.items() if k not in ("ton", "welle")} for e in liste], open(os.path.join(aus, "liste.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    seite = open(os.path.join(HIER, "schnipsel.html"), encoding="utf-8").read()
    daten = json.dumps(dict(schnipsel=liste, zuege=ZUEGE), ensure_ascii=False).replace("</", "<\\/")
    ziel = os.path.join(aus, "stimme.html")
    open(ziel, "w", encoding="utf-8").write(seite.replace("/*DATEN*/null", daten))
    print(f"{len(liste)} Schnipsel, davon {sum(e['kind'] for e in liste)} vermutlich vom Kind. {ziel} {os.path.getsize(ziel) / 1e6:.1f} MB")


main()
