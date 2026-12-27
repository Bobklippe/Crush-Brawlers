"""Baukasten für alle Klänge: Töne, Rauschen, Saiten, Metall, Hall. Alles selbst berechnet, keine fremden Aufnahmen."""
import os
import numpy as np

R = 44100
AUS = os.path.join(os.path.dirname(__file__), "..", "public", "klang")
zufall = np.random.default_rng(7)


def zeit(d):
    return np.arange(int(d * R)) / R


def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def huelle(n, an=0.003, ab=0.03):
    """Weiches An- und Abschwellen, damit nichts knackst."""
    e = np.ones(n)
    a, b = min(n, max(1, int(an * R))), min(n, max(1, int(ab * R)))
    e[:a] *= np.linspace(0, 1, a)
    e[-b:] *= np.linspace(1, 0, b) ** 1.5
    return e


def band(x, tief=0.0, hoch=22050.0, flanke=2.0):
    """Bandpass über das Spektrum, `flanke` bestimmt die Steilheit."""
    n = len(x) + R // 10
    f = np.fft.rfftfreq(n, 1 / R)
    g = np.ones(len(f))
    if tief > 0:
        g *= 1 / np.sqrt(1 + (tief / np.maximum(f, 1e-3)) ** (2 * flanke))
    if hoch < 22050:
        g *= 1 / np.sqrt(1 + (f / hoch) ** (2 * flanke))
    return np.fft.irfft(np.fft.rfft(x, n) * g, n)[:len(x)]


def rauschen(d):
    return zufall.standard_normal(int(d * R)) * 0.35


def wisch(d, von, bis, breit=0.6, spitze=0.4):
    """Luftzug: Rauschen, dessen Tonlage von `von` nach `bis` wandert."""
    r, n = rauschen(d), int(d * R)
    t = np.linspace(0, 1, n)
    aus, lagen = np.zeros(n), np.geomspace(von, bis, 9)
    for i, f in enumerate(lagen):
        w = np.clip(1 - np.abs(t * 8 - i), 0, 1)
        aus += band(r, f * (1 - breit / 2), f * (1 + breit), 3) * w
    form = np.where(t < spitze, (t / spitze) ** 1.8, np.clip((1 - t) / (1 - spitze), 0, 1) ** 1.6)
    return norm(aus * form)


def gleiten(d, von, bis, k=8.0, form="sinus"):
    """Ton, der schnell von `von` nach `bis` fällt oder steigt."""
    t = zeit(d)
    ph = 2 * np.pi * np.cumsum(bis + (von - bis) * np.exp(-k * t)) / R
    return np.sin(ph) if form == "sinus" else np.tanh(3 * np.sin(ph))


def abkling(x, k):
    return x * np.exp(-k * zeit(1)[0:1] - k * np.arange(len(x)) / R)


def metall(d, grund, teile, k, streu=0.0):
    """Angeschlagenes Metall oder Glas aus unharmonischen Teiltönen."""
    t, aus = zeit(d), np.zeros(int(d * R))
    for i, v in enumerate(teile):
        f = grund * v * (1 + streu * zufall.uniform(-1, 1))
        if f < 18000:
            aus += np.sin(2 * np.pi * f * t + zufall.uniform(0, 6)) * np.exp(-t * k * (0.6 + 0.35 * v)) / (1 + 0.45 * i)
    return aus


GLOCKE = (1, 2.0, 2.41, 3.01, 4.2, 5.43, 6.8)
BLECH = (1, 1.47, 2.09, 2.56, 3.39, 4.08, 5.21, 6.37, 7.9)


def saite(note, d, hell=0.5, k=0.996):
    """Gezupfte Saite: ein Rauschstoß, der im Kreis läuft und dabei weicher wird."""
    f = hz(note)
    p = R / f - 0.5
    n, bruch = int(p), p - int(p)
    m = int(d * R)
    start = band(zufall.uniform(-1, 1, n + 1), 0, 1500 + 9000 * hell, 1)
    start -= np.roll(start, max(1, int(n * 0.18)))      # Anschlag nahe am Steg
    y = np.zeros(m + 2 * n + 4)
    y[1:n + 2] = start
    i = n + 2
    while i < m + n:
        b = min(n - 1, m + n - i)
        a = y[i - n - 2:i - n + b]
        y[i:i + b] = k * (0.5 * (1 - bruch) * (a[2:] + a[1:-1]) + 0.5 * bruch * (a[1:-1] + a[:-2]))
        i += b
    return y[1:m + 1] * huelle(m, 0.0005, min(0.08, d / 3))


def obertoene(note, d, anzahl, neigung=1.0, dumpf=0.0, vib=0.0, verstimmt=0.0, nur_ungerade=False, oeffne=0.0):
    """Klang aus Obertönen. `dumpf` lässt hohe Töne schneller verklingen, `oeffne` lässt sie später einsetzen."""
    t = zeit(d)
    f = hz(note) * 2 ** (verstimmt / 1200)
    wackel = vib * np.sin(2 * np.pi * 5.4 * t) * np.clip((t - 0.12) * 5, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * (1 + wackel)) / R + zufall.uniform(0, 6)
    aus = np.zeros(len(t))
    for h in range(1, anzahl + 1, 2 if nur_ungerade else 1):
        if h * f > 15000:
            break
        a = h ** -neigung * np.exp(-dumpf * (h - 1) * t)
        if oeffne:
            a = a * (1 - np.exp(-t / (oeffne * h * 0.12 + 1e-4)))
        aus += np.sin(h * ph) * a
    return aus


def norm(x, spitze=1.0):
    m = np.max(np.abs(x))
    return x * (spitze / m) if m > 0 else x


def zusammen(*teile):
    """Mischt (Klang, Beginn in Sekunden, Lautstärke)."""
    n = max(int(b * R) + len(x) for x, b, _ in teile)
    aus = np.zeros(n)
    for x, b, v in teile:
        i = int(b * R)
        aus[i:i + len(x)] += x * v
    return aus


def saettige(x, k=1.5):
    return np.tanh(x * k) / np.tanh(k)


_raum = {}


def hall(x, anteil=0.2, dauer=0.7, tief=250, hoch=6000, spur=0):
    """Raum aus abklingendem Rauschen. Verlängert den Klang um `dauer`."""
    s = (dauer, tief, hoch, spur)
    if s not in _raum:
        g = np.random.default_rng(100 + spur)
        n = int(dauer * R)
        r = g.standard_normal(n) * np.exp(-6.5 * np.arange(n) / n)
        r[:int(0.008 * R)] = 0
        r = band(r, tief, hoch, 1)
        _raum[s] = r / np.sqrt(np.sum(r ** 2))
    r = _raum[s]
    n = len(x) + len(r)
    nass = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(r, n), n)
    aus = nass * anteil
    aus[:len(x)] += x
    return aus


def schreibe(name, x, rate):
    """`x` hat eine Spalte je Kanal. MP3, weil es wirklich jeder Browser kann."""
    import bpy  # noqa: F401  (aud gibt es nur zusammen mit bpy)
    import aud
    os.makedirs(AUS, exist_ok=True)
    pfad = os.path.abspath(os.path.join(AUS, name))
    x = np.ascontiguousarray(np.clip(x, -0.99, 0.99), dtype=np.float32)
    aud.Sound.buffer(x, R).write(pfad, R, x.shape[1], aud.FORMAT_S16, aud.CONTAINER_MP3, aud.CODEC_MP3, rate, 4096)
    zurueck = aud.Sound.file(pfad).data()
    print(f"{name}: {len(x) / R:.1f} s, {os.path.getsize(pfad) // 1024} KB, Spitze {np.max(np.abs(zurueck)):.2f}, Lautheit {20 * np.log10(np.sqrt(np.mean(zurueck ** 2))):.1f} dB")
    return pfad


# Jede Datei beginnt mit einem Knacks. MP3 verschiebt den Anfang je nach Browser um einige Hundertstel, daran richtet sich das Spiel aus.
VORLAUF = 0.1


def mit_marke(x):
    v = np.zeros((int(VORLAUF * R), x.shape[1]))
    v[int(0.02 * R):int(0.02 * R) + 40] = 0.95
    return np.concatenate([v, x])
