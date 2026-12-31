"""Erfindet Klangvorschläge aus Text und auf Wunsch aus einer Vorlage (Mundgeräusch oder Zahlenverlauf).
Rechnet nur auf dem eigenen PC mit MOSS-SoundEffect v2.0 (Apache 2.0). Aufruf mit `.werkzeuge/moss/umgebung/Scripts/python klang/erfinde.py`:

  (ohne alles)                      alle Figuren, macht dort weiter, wo der letzte Lauf aufgehört hat
  tilda                             nur eine Figur
  tilda boden-0                     nur eine Bewegung
  tilda boden-0 --neu               andere Fassungen (neue Startwerte)
  tilda boden-0 --vorlage mund.wav --naehe 60 --text "wooden hammer hit" --aus ergebnis
                                    fünf Fassungen nach einer Vorlage in einen Ordner, die Vorschlagsliste bleibt unberührt
  --pruefe                          misst die gepackten Dateien: Einsatz, Lautheit, Dauer, Passung zum Text, Ähnlichkeit der fünf
  --packe                           nur die Dateien in public/klangvorschlaege neu packen

Eine Vorlage ist eine Tondatei (WAV, FLAC, OGG, MP3) oder JSON mit einem Verlauf aus Zahlen:
{"ms": 20, "werte": "zk0yj0…"}, je Zeitstück drei Zeichen (siehe `entziffere`), oder {"schritt": 0.02, "lautstaerke": [0..1], "helligkeit": [Hz], "tonhoehe": [Hz oder 0]}.
Adnaya fehlt mit Absicht, sie hat echte Aufnahmen. Die Texte stehen in klang/vorschlaege.json."""
import argparse
import gc
import hashlib
import json
import os
import subprocess
import sys
import time

os.environ["TORCHDYNAMO_DISABLE"] = "1"
import numpy as np  # noqa: E402

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.dirname(HIER)
MOSS = os.path.join(WURZEL, ".werkzeuge", "moss")
MODELL, ROH, TEXTE = (os.path.join(MOSS, n) for n in ("modell", "roh", "texte"))
AUS = os.path.join(WURZEL, "public", "klangvorschlaege")
BLENDER = os.path.join(WURZEL, ".werkzeuge", "bpy313", "Scripts", "python.exe")
R = 48000
HUB = 960                       # so viele Abtastwerte je Schritt des Modells, wird beim Laden geprüft
# So viele Sekunden malt das Modell. Kürzer geht nicht gut: Bei 3 s entsteht ein Dauergeräusch ohne Anschlag, bei 5 s teils auch.
# Bei 10 s kommen einzelne saubere Schläge mit Ausklang, meist mehrere hintereinander. Davon wird der passendste ausgeschnitten.
FENSTER = 10.0
SCHRITTE, FUEHRUNG, STAPEL = 18, 4.0, 4   # 100 Schritte klangen im Vergleich mit dem Hörer nicht besser
LAUT = -17.0                    # Lautheit der lautesten 100 ms in dB
VORLAUF = 0.1                   # wie in baukasten.py: Knacks nach 0,02 s, Inhalt ab 0,1 s
PAUSE = 0.1


# ---------------------------------------------------------------- Modell

class Modell:
    def __init__(self):
        self.dit = self.vae = None

    def _quelle(self):
        p = os.path.join(MOSS, "quelle")
        if p not in sys.path:
            sys.path.insert(0, p)

    def kodiere(self, texte):
        """Texte in Zahlen. Der Textteil (8 GB in voller Genauigkeit) wird nur geladen, wenn etwas fehlt, und danach wieder entladen."""
        import torch
        os.makedirs(TEXTE, exist_ok=True)
        ort = {t: os.path.join(TEXTE, hashlib.sha1(t.encode()).hexdigest() + ".pt") for t in set(texte)}
        fehlt = [t for t, p in ort.items() if not os.path.exists(p)]
        if fehlt:
            from transformers import AutoModel, AutoTokenizer
            if self.dit is not None:
                self.dit.to("cpu"); self.vae.to("cpu"); torch.cuda.empty_cache()
            z = AutoTokenizer.from_pretrained(os.path.join(MODELL, "tokenizer"))
            # AutoModel lässt den Sprachkopf weg, die letzte Schicht (mit Norm) ist dieselbe wie im Original
            m = AutoModel.from_pretrained(os.path.join(MODELL, "text_encoder"), torch_dtype=torch.float32).to("cuda").eval()
            fehlt.sort(key=len)
            with torch.no_grad():
                for i in range(0, len(fehlt), 16):
                    t = fehlt[i:i + 16]
                    e = z(t, return_tensors="pt", padding=True, padding_side="right", truncation=True, max_length=512).to("cuda")
                    h = m(**e, use_cache=False).last_hidden_state
                    for k, n in enumerate(e.attention_mask.sum(1).tolist()):
                        x = h[k, :n].cpu().clone()
                        assert torch.isfinite(x).all(), "Textteil liefert keine Zahlen"
                        torch.save(x, ort[t[k]])
            del m; gc.collect(); torch.cuda.empty_cache()
            if self.dit is not None:
                self.dit.to("cuda"); self.vae.to("cuda")
        return [torch.load(ort[t]) for t in texte]

    def lade(self, art="float16"):
        import torch
        if self.dit is not None:
            return
        self._quelle()
        from safetensors.torch import load_file
        from moss_soundeffect_v2.diffsynth.models.dac_vae import DAC
        from moss_soundeffect_v2.diffsynth.models.wan_audio_dit import WanAudioModel
        from moss_soundeffect_v2.diffsynth.pipelines.wan_audio import _convert_hf_dit_state_dict
        torch.backends.cudnn.benchmark = False
        c = json.load(open(os.path.join(MODELL, "transformer", "config.json")))
        c = {k: v for k, v in c.items() if k[0] != "_"}
        c["patch_size"] = tuple(c["patch_size"])
        with torch.device("meta"):
            leer = WanAudioModel(**c)
        # Das Drehmuster wird im Bauplan berechnet, deshalb einmal klein und echt bauen
        klein = WanAudioModel(**{**c, "num_layers": 1, "ffn_dim": 8})
        s = _convert_hf_dit_state_dict(load_file(os.path.join(MODELL, "transformer", "diffusion_pytorch_model.safetensors")))
        self.art = getattr(torch, art)
        leer.load_state_dict({k: v.to(self.art) for k, v in s.items()}, strict=True, assign=True)
        for n in ("freqs_cis_0", "freqs_cis_1", "freqs_cis_2"):
            setattr(leer, n, getattr(klein, n))
        self.dit = leer.eval().requires_grad_(False).to("cuda")
        self.vae = DAC.load(os.path.join(MODELL, "vae", "vae_128d_48k.pth")).float().eval().requires_grad_(False).to("cuda")
        assert int(self.vae.hop_length) == HUB, self.vae.hop_length
        gc.collect(); torch.cuda.empty_cache()

    def male(self, texte, starts, fenster=FENSTER, schritte=SCHRITTE, fuehrung=FUEHRUNG, vorlage=None, rauschen=1.0, dauer=None):
        """Mehrere Klänge zugleich. `vorlage`: Ton bei 48 kHz, `rauschen` 0 bis 1 sagt, wie viel davon übermalt wird."""
        import torch
        sek = dauer or fenster
        k = self.kodiere([f"{t.strip()} duration: {sek:.1f}s" for t in texte])
        self.lade()
        laenge = int(fenster * R) // HUB
        x = torch.stack([torch.randn(128, laenge, generator=torch.Generator().manual_seed(int(s))) for s in starts]).to("cuda")
        # Rauschstärken wie im Original (Verschiebung 5). Mit Vorlage beginnt es weiter unten
        u = rauschen / (5 - 4 * rauschen)
        sig = torch.linspace(u, 0, schritte + 1)
        sig = (5 * sig / (1 + 4 * sig)).tolist()
        with torch.no_grad():
            if vorlage is not None:
                v = np.zeros(laenge * HUB, np.float32); v[:len(vorlage)] = vorlage[:len(v)]
                z = self.vae.encode(torch.from_numpy(v)[None, None].to("cuda"))[0].mode()
                x = (1 - sig[0]) * z + sig[0] * x
            merk = self.merke([*k, *[e[:0] for e in k]])       # die zweite Hälfte ist ohne Text
            alt = None
            for i, (a, b) in enumerate(zip(sig[:-1], sig[1:])):
                p, q = self.schritt(torch.cat([x, x]), a, merk).chunk(2)
                d = q + fuehrung * (p - q)
                # Mehrschrittverfahren zweiter Ordnung: nutzt die Richtung des letzten Schritts mit, kommt so mit halb so vielen Schritten aus
                w = (b - a) / (a - sig[i - 1]) / 2 if alt is not None and b > 0 else 0
                x = x + (d + w * (d - alt) if w else d) * (b - a)
                alt = d
            # Einzeln, denn mehrere zugleich sprengen die 11 GB und rechnen dann hundertmal so lange
            return np.stack([self.vae.decode(y[None])[0, 0].cpu().numpy() for y in x])

    def merke(self, k):
        """Rechnet den Textteil der Aufmerksamkeit einmal statt in jedem Schritt. Das Original füllt mit 512 gleichen Leerstellen auf,
        hier steht eine einzige mit passendem Gewicht (Logarithmus der Anzahl). Das Ergebnis ist dasselbe."""
        import torch
        n = max(len(e) for e in k) + 1
        c, g = torch.zeros(len(k), n, 2048), torch.full((len(k), n), -torch.inf)
        for i, e in enumerate(k):
            c[i, :len(e)] = e
            g[i, :len(e)] = 0
            g[i, -1] = np.log(512 - len(e))
        c = self.dit.text_embedding(c.to("cuda", self.art))
        teile = []
        for block in self.dit.blocks:
            m = block.cross_attn
            teile.append([q.unflatten(-1, (m.num_heads, -1)).transpose(1, 2) for q in (m.norm_k(m.k(c)), m.v(c))])
        return teile, g[:, None, None].to("cuda", self.art)

    def schritt(self, x, sigma, merk):
        """Ein Rechenschritt des Netzes, wie `model_fn_wan_video` im Original, nur mit vorgemerktem Text."""
        import torch
        import torch.nn.functional as F
        from moss_soundeffect_v2.diffsynth.models.wan_audio_dit import modulate, sinusoidal_embedding_1d
        d, (teile, gewicht) = self.dit, merk
        t = d.time_embedding(sinusoidal_embedding_1d(d.freq_dim, torch.tensor([sigma * 1000], device="cuda")).to(self.art)).expand(len(x), -1)
        tm = d.time_projection(t).unflatten(1, (6, d.dim))
        x = d.patch_embedding(x.to(self.art)).transpose(1, 2)
        drehung = torch.cat([f[:x.shape[1]] for f in d.freqs], -1).reshape(x.shape[1], 1, -1)
        for block, (k, v) in zip(d.blocks, teile):
            s1, m1, g1, s2, m2, g2 = (block.modulation + tm).chunk(6, 1)
            x = x + g1 * block.self_attn(modulate(block.norm1(x), s1, m1), drehung)
            c = block.cross_attn
            q = c.norm_q(c.q(block.norm3(x))).unflatten(-1, (c.num_heads, -1)).transpose(1, 2)
            x = x + c.o(F.scaled_dot_product_attention(q, k, v, attn_mask=gewicht).transpose(1, 2).flatten(2))
            x = x + g2 * block.ffn(modulate(block.norm2(x), s2, m2))
        return d.head(x, t).transpose(1, 2).float()


# ---------------------------------------------------------------- Vorlage

def lies(pfad):
    import soundfile as sf
    import torch
    import torchaudio.functional as F
    x, r = sf.read(pfad, dtype="float32", always_2d=True)
    x = x.mean(1)
    return x if r == R else F.resample(torch.from_numpy(x), r, R).numpy()


def band(x, tief=0.0, hoch=24000.0):
    f = np.fft.rfftfreq(len(x), 1 / R)
    g = 1 / (1 + (tief / np.maximum(f, 1)) ** 6) if tief else np.ones_like(f)
    return np.fft.irfft(np.fft.rfft(x) * np.sqrt(g / (1 + (f / hoch) ** 6)), len(x))


def entziffere(v):
    """Verlauf in Kurzform, je Zeitstück drei Zeichen 0 bis z. Lautstärke: z ist am lautesten, je Stufe 1,5 dB leiser. Helligkeit und Tonhöhe: 50 Hz mal 2 hoch (Stufe / 4), 0 heißt kein Ton."""
    z = np.array([int(c, 36) for c in v["werte"]], float).reshape(-1, 3)
    hz = lambda s: np.where(s > 0, 50 * 2 ** (s / 4), 0)  # noqa: E731
    return {"schritt": v["ms"] / 1000, "lautstaerke": np.where(z[:, 0] > 0, 10 ** ((z[:, 0] - 35) * 1.5 / 20), 0), "helligkeit": hz(z[:, 1]).tolist(), "tonhoehe": hz(z[:, 2]).tolist()}


def geruest(v):
    """Aus einem Verlauf aus Zahlen ein grobes Klanggerüst: Rauschen in der richtigen Helligkeit und ein Ton mit Obertönen."""
    if "werte" in v:
        v = entziffere(v)
    dt = float(v.get("schritt", 0.02))
    laut = np.asarray(v["lautstaerke"], float)
    n = int(len(laut) * dt * R)
    t, m = np.arange(n) / R, (np.arange(len(laut)) + 0.5) * dt
    huell = np.interp(t, m, laut)
    hell = np.interp(t, m, np.clip(np.asarray(v.get("helligkeit") or [2000] * len(laut), float), 120, 14000))
    roh = np.asarray(v.get("tonhoehe") or [0] * len(laut), float)
    da = roh > 0
    g = np.random.default_rng(1)
    r = g.standard_normal(n + 1)
    # Rauschen in Bändern, überblendet nach der verlangten Helligkeit
    mitten = 120 * 2 ** np.arange(0, 7.5, 0.5)
    ton = np.zeros(n)
    for f in mitten:
        b = band(r[:n], f / 1.5, f * 1.5)
        ton += b / (np.sqrt(np.mean(b ** 2)) + 1e-9) * np.exp(-0.5 * (np.log2(hell / f) / 0.7) ** 2)
    ton /= np.sqrt(np.mean(ton ** 2)) + 1e-9
    if da.any():
        hoehe = np.interp(t, m[da], roh[da])
        an = np.interp(t, m, da.astype(float))
        ph = 2 * np.pi * np.cumsum(hoehe) / R
        s = sum(np.sin(k * ph) / k * (k * hoehe < np.maximum(hell * 2, hoehe * 1.5)) for k in range(1, 9))
        s /= np.sqrt(np.mean(s ** 2)) + 1e-9
        ton = ton * (1 - 0.75 * an) + s * an
    x = ton * huell
    return (x / (np.max(np.abs(x)) + 1e-9) * 0.7).astype(np.float32)


def vorlage(pfad):
    if pfad.lower().endswith(".json"):
        return geruest(json.load(open(pfad, encoding="utf8")))
    x = band(lies(pfad), 60).astype(np.float32)
    h = pegel(x)
    laut = np.flatnonzero(h > h.max() * 0.06)
    x = x[max(0, laut[0] - 2) * SCHNITT:(laut[-1] + 4) * SCHNITT]
    return (x / (np.max(np.abs(x)) + 1e-9) * 0.7).astype(np.float32)


# ---------------------------------------------------------------- Schneiden, prüfen, angleichen

SCHNITT = R // 200              # 5 ms


def pegel(x, n=SCHNITT):
    k = max(1, len(x) // n)
    x = np.pad(x, (0, max(0, k * n - len(x))))
    return np.sqrt(np.mean(x[:k * n].reshape(k, n) ** 2, 1) + 1e-14)


def lautheit(x):
    """Lauteste 100 ms, Tiefes unter 200 Hz zählt kaum: So hört es das Ohr und erst recht ein Handylautsprecher."""
    p = pegel(band(x, 200, 12000)) ** 2
    k = min(20, len(p))
    return 10 * np.log10(np.convolve(p, np.ones(k) / k, "valid").max() + 1e-14)


def stellen(roh, dauer, locker=False):
    """Sucht alle brauchbaren Anschläge. Gibt (Stellen in Abtastwerten, Grund) zurück. `locker`: nimmt notfalls den lautesten Schwung, auch ohne Ruhe davor."""
    if not np.isfinite(roh).all():
        return [], "keine Zahlen"
    if np.mean(np.abs(roh) > 0.995) > 0.002:
        return [], "übersteuert"
    x = band(roh, 60)
    p = pegel(x)
    if p.max() < 0.012:
        return [], "Stille"
    fern = int(dauer * 200)
    if locker:
        platz = p[:max(1, len(p) - fern)]
        g = int(np.argmax(np.convolve(platz, np.ones(10) / 10, "same")))
        a = max(0, g - int(min(0.15, dauer * 0.35) * 200))
        return [(a + int(np.argmin(p[a:g + 1]))) * SCHNITT], ""             # leiseste Stelle kurz davor
    if dauer < 0.8 and np.percentile(p, 90) < 1.6 * np.percentile(p, 10):
        return [], "nur gleichförmiges Rauschen"
    da = p > p.max() * 0.08
    gut = []
    for s in np.flatnonzero(da & ~np.concatenate([[False], da[:-1]])):
        davor = p[max(0, s - 5):s]             # 25 ms vorher muss es ruhig sein, sonst ist es nur ein Nachklappern
        teil = p[s:s + fern]
        if s < 2 or (len(davor) and davor.max() > teil.max() * 0.15) or teil.max() < p.max() * 0.3:
            continue
        if s + fern > len(p) and teil[-4:].max() > teil.max() * 0.05:
            continue                           # am Ende des Fensters abgeschnitten
        if gut and s < gut[-1] + fern * 0.6:
            continue
        gut.append(int(s))
    return [s * SCHNITT for s in gut], "" if gut else "kein sauberer Anschlag"


def schneide(roh, dauer, ab):
    """Schneidet ab dem Anschlag, blendet aus und gleicht die Lautheit an."""
    x = band(roh, 60)
    a = max(0, ab - SCHNITT)
    stueck = np.abs(x[a:a + 4 * SCHNITT])
    a = max(0, a + int(np.argmax(stueck > stueck.max() * 0.15)) - int(0.002 * R))
    y = x[a:a + int(dauer * R)].copy()
    q = pegel(y)
    noch = np.flatnonzero(q > q.max() * 0.012)          # danach ist es praktisch still
    y = y[:min(len(y), (int(noch[-1]) + 3) * SCHNITT)]
    if len(y) < max(0.06, 0.25 * dauer) * R:
        return None                                     # nur ein Knacks
    # Klingt der Ton am Schnitt noch laut, wird länger ausgeblendet, sonst nur knapp
    rest = pegel(y)[-6:].mean() / q.max()
    aus = int(len(y) * (0.45 if rest > 0.2 else 0.3 if rest > 0.05 else 0.12))
    y[-aus:] *= np.cos(np.linspace(0, np.pi / 2, aus)) ** 2
    y[:48] *= np.linspace(0, 1, 48)
    # Handylautsprecher geben unter 300 Hz nichts wieder: mindestens 40 % der Kraft darüber, wie in effekte.py
    hell = band(y, 300)
    o, u = np.sum(hell ** 2), np.sum((y - hell) ** 2)
    if o < 0.4 * (o + u):
        y = (y - hell) + hell * min(4, np.sqrt(0.4 / 0.6 * u / (o + 1e-12)))
    for _ in range(3):
        y = y * 10 ** ((LAUT - lautheit(y)) / 20)
        m = np.abs(y)                          # Spitzen weich abrunden statt abschneiden
        y = np.where(m > 0.6, np.sign(y) * (0.6 + 0.35 * np.tanh((m - 0.6) / 0.35)), y)
    return y.astype(np.float32)


def alle_schnitte(roh, dauer, locker=False):
    orte, grund = stellen(roh, dauer, locker)
    gut = [y for y in (schneide(roh, dauer, o) for o in orte[:6]) if y is not None]
    return gut, grund or ("" if gut else "zu kurz")


def folge(y, v, naehe):
    """Zieht die Lautstärke des Ergebnisses zum Verlauf der Vorlage, umso stärker, je näher es sein soll."""
    n = min(len(y), len(v))
    y = y[:n].copy()
    glatt = lambda p: np.convolve(np.pad(p, 2, "edge"), np.ones(5) / 5, "valid")  # noqa: E731
    a, b = glatt(pegel(y)), glatt(pegel(v[:n]))
    g = np.clip((b / b.max() + 0.003) / (a / a.max() + 0.003), 0.05, 6) ** min(1, naehe / 70)
    return y * np.interp(np.arange(n), (np.arange(len(g)) + 0.5) * SCHNITT, g)


# ---------------------------------------------------------------- Hörer

class Hoerer:
    """CLAP (Apache 2.0) vergleicht Klang und Text. Damit wird aus mehreren Fassungen die passendste gewählt."""
    def __init__(self):
        self.m = None
        self.ort = os.path.join(MOSS, "hoerer")

    def da(self):
        return os.path.exists(os.path.join(self.ort, "pytorch_model.bin"))

    def passt(self, klaenge, texte):
        import torch
        import torch.nn.functional as F
        from transformers import ClapModel, ClapProcessor
        if self.m is None:
            self.m = ClapModel.from_pretrained(self.ort).eval().to("cuda")
            self.p = ClapProcessor.from_pretrained(self.ort)
        with torch.no_grad():
            t = self.p(text=list(texte), return_tensors="pt", padding=True).to("cuda")
            k = self.p(audio=[np.pad(x, (0, max(0, R - len(x)))) for x in klaenge], sampling_rate=R, return_tensors="pt").to("cuda")
            a, b = self.m.get_audio_features(**k), self.m.get_text_features(**t)
        a, b = F.normalize(a, dim=-1), F.normalize(b, dim=-1)
        return (a * b).sum(-1).cpu().numpy(), a.cpu().numpy()


# ---------------------------------------------------------------- Ablauf

def start(*was):
    return int(hashlib.sha1("|".join(map(str, was)).encode()).hexdigest()[:8], 16)


def schreibe_wav(pfad, x):
    import soundfile as sf
    os.makedirs(os.path.dirname(pfad), exist_ok=True)
    zwischen = pfad[:-4] + ".teil.wav"
    sf.write(zwischen, x, R, subtype="PCM_16")
    os.replace(zwischen, pfad)                 # erst ganz fertig, dann gültig: Ein Abbruch hinterlässt nichts Halbes


def erzeuge(auftraege, modell, hoerer, fassungen=1, versuche=9, je=None):
    """`auftraege`: Liste aus dict(pfad, text, dauer, lauf). Malt je Klang `fassungen` Fenster, schneidet alle Anschläge heraus und behält den passendsten."""
    offen = [dict(a, gut=[], nr=0, malte=0) for a in auftraege]
    modell.kodiere([f"{a['text']} duration: {fenster_fuer(a['dauer']):.1f}s" for a in offen])
    beginn, fertig, ausschuss = time.time(), 0, {}
    while offen:
        w = fenster_fuer(offen[0]["dauer"])
        stapel = []
        for a in offen:
            if fenster_fuer(a["dauer"]) == w:
                for _ in range(fassungen - a["malte"]):
                    if len(stapel) < STAPEL:
                        a["nr"] += 1
                        stapel.append((a, start(a["pfad"].replace(ROH, ""), a["lauf"], a["nr"])))
        toene = modell.male([a["text"] for a, _ in stapel], [s for _, s in stapel], fenster=w)
        for (a, s), roh in zip(stapel, toene):
            teile, grund = alle_schnitte(roh, a["dauer"], locker=a["nr"] > 4)
            if teile:
                a["malte"] += 1
                a["gut"] += [(x, s) for x in teile]
            else:
                ausschuss[grund] = ausschuss.get(grund, 0) + 1
        for a in [a for a in offen if a["malte"] >= fassungen or a["nr"] >= fassungen + versuche]:
            offen.remove(a)
            if not a["gut"]:
                print("  NICHTS BRAUCHBARES:", a["pfad"], flush=True)
                continue
            wert = [0.0] * len(a["gut"])
            if hoerer.da():
                wert = hoerer.passt([x for x, _ in a["gut"]], [a["nackt"]] * len(a["gut"]))[0]
            b = int(np.argmax(wert))
            schreibe_wav(a["pfad"], a["gut"][b][0])
            json.dump({"text": a["text"], "start": a["gut"][b][1], "passt": round(float(wert[b]), 3), "versuche": a["nr"], "auswahl": len(a["gut"]), "locker": a["nr"] > 4}, open(a["pfad"][:-4] + ".json", "w", encoding="utf8"), ensure_ascii=False)
            fertig += 1
        if je:
            je()
        t = time.time() - beginn
        print(f"{fertig} fertig, {len(offen)} offen, {t / max(1, fertig):.1f} s je Klang, noch etwa {t / max(1, fertig) * len(offen) / 60:.0f} min, Ausschuss {ausschuss}", flush=True)


def fenster_fuer(dauer):
    return FENSTER


def packe(figur, liste):
    """Alle fertigen Bewegungen einer Figur in eine MP3 mit Verzeichnis. Halbe Bewegungen warten auf den nächsten Durchgang."""
    import soundfile as sf
    import torch
    import torchaudio.functional as F
    teile, buch, ab = [], {}, VORLAUF
    for b, e in liste.items():
        orte = [os.path.join(ROH, figur, b, f"{i}.wav") for i in range(5)]
        if not all(map(os.path.exists, orte)):
            continue
        buch[b] = []
        for v, o in zip(e["vorschlaege"], orte):
            x = sf.read(o, dtype="float32")[0]
            # Der Einsatz soll sofort zu hören sein: Leises davor kommt weg, bis auf 2 ms
            q = pegel(x, 48)
            x = x[max(0, int(np.argmax(q > q.max() * 0.1)) - 2) * 48:].copy()
            x[:48] *= np.linspace(0, 1, 48)
            x = F.resample(torch.from_numpy(x * 0.8), R, 44100).numpy()     # MP3 schwingt über, deshalb etwas Luft nach oben
            buch[b].append({"name": v["name"], "ab": round(ab, 4), "dauer": round(len(x) / 44100, 4)})
            x = np.concatenate([x, np.zeros(int(PAUSE * 44100), np.float32)])
            teile.append(x)
            ab += len(x) / 44100
    if not teile:
        return 0
    os.makedirs(AUS, exist_ok=True)
    zwischen = os.path.join(ROH, figur + ".npy")
    np.save(zwischen, np.concatenate(teile))
    # Kodieren wie alle anderen Klänge: baukasten.schreibe, mit Knacks am Anfang zum Ausrichten
    subprocess.run([BLENDER, "-c", "import sys, os, numpy as np; sys.path.insert(0, sys.argv[1]); import baukasten as b; b.AUS = sys.argv[3]; b.schreibe(sys.argv[4], b.mit_marke(np.load(sys.argv[2]).astype(float)[:, None]), 80000)",
                    HIER, zwischen, AUS, figur + ".neu.mp3"], check=True, env={**os.environ, "PYTHONIOENCODING": "utf8"})
    os.replace(os.path.join(AUS, figur + ".neu.mp3"), os.path.join(AUS, figur + ".mp3"))
    with open(os.path.join(AUS, figur + ".neu.json"), "w", encoding="utf8", newline="\n") as f:
        json.dump(buch, f, ensure_ascii=False)
    os.replace(os.path.join(AUS, figur + ".neu.json"), os.path.join(AUS, figur + ".json"))
    os.remove(zwischen)
    return len(buch)


def pruefe(figur, liste, hoerer):
    import soundfile as sf
    import torch
    import torchaudio.functional as F
    b = json.load(open(os.path.join(AUS, figur + ".json"), encoding="utf8"))
    x, r = sf.read(os.path.join(AUS, figur + ".mp3"), dtype="float32")
    versatz = np.argmax(np.abs(x[:int(0.09 * r)]) > 0.4) / r - 0.02
    x = F.resample(torch.from_numpy(x), r, R).numpy()
    m = {k: [] for k in ("Einsatz ms", "Lautheit dB", "Dauer s", "passt zum Text", "fremder Text", "Ähnlichkeit")}
    fast_gleich = []
    for i, l in b.items():
        k = [x[int((e["ab"] + versatz) * R):int((e["ab"] + versatz + e["dauer"]) * R)] for e in l]
        for e, y in zip(l, k):
            q = pegel(y, 48)
            m["Einsatz ms"].append(np.argmax(q > q.max() * 0.1)); m["Lautheit dB"].append(lautheit(y)); m["Dauer s"].append(e["dauer"])
        w, a = hoerer.passt(k, [v["text"] for v in liste[i]["vorschlaege"]])
        paare = (a @ a.T)[np.triu_indices(5, 1)]
        m["passt zum Text"] += list(w); m["Ähnlichkeit"].append(paare.mean())
        m["fremder Text"] += list(hoerer.passt(k, ["person talking", "music", "engine", "bird", "rain"])[0])
        if paare.max() > 0.97:
            fast_gleich.append(i)
    print(figur, len(b), "Bewegungen, je 5 / 50 / 95 %:", {n: np.round(np.percentile(v, [5, 50, 95]), 2).tolist() for n, v in m.items()}, "spätester Einsatz", int(max(m["Einsatz ms"])), "ms, fast gleiche Paare in", fast_gleich)


def rauschen_fuer(naehe):
    """Nähe 0: nur der Text zählt. Nähe 100: fast nur die Vorlage."""
    return float(np.interp(naehe, [0, 25, 50, 75, 100], [1.0, 0.93, 0.85, 0.72, 0.45]))


def nach_vorlage(a, buch):
    e = buch["figuren"].get(a.figur, {}).get(a.bewegung or "", None)
    texte = [a.text] * 5 if a.text else [v["text"] for v in e["vorschlaege"]] if e else None
    assert texte, "Zur Vorlage gehört --text oder Figur und Bewegung."
    v = vorlage(a.vorlage)
    v = v[:int(4 * R)]
    dauer = len(v) / R + 0.08
    # Die Vorlage steht mehrmals im Fenster, jede Wiederholung wird etwas anders übermalt. Die passendste gewinnt
    takt = int((len(v) / R + 0.5) * R)
    orte = [int(0.1 * R) + i * takt for i in range(int((FENSTER - 0.1) * R) // takt)]
    muster = np.zeros(int(FENSTER * R), np.float32)
    for o in orte:
        muster[o:o + len(v)] = v
    ziel = os.path.abspath(a.aus or os.path.join(ROH, "vorlage"))
    m, h, lauf = Modell(), Hoerer(), time.time_ns() if a.neu else 0
    toene = []
    for i in range(0, 5, STAPEL):
        t = texte[i:i + STAPEL]
        toene += list(m.male([f"{x}. {buch['anhang']}" for x in t], [start(x, i + k, lauf) for k, x in enumerate(t)], vorlage=muster, rauschen=rauschen_fuer(a.naehe)))
    for i, roh in enumerate(toene):
        gut = []
        if np.isfinite(roh).all():
            for o in orte:
                teil = folge(roh[o:o + int(dauer * R)], np.pad(v, (0, int(0.08 * R))), a.naehe)
                y = schneide(teil, dauer, 0) if pegel(teil).max() > 0.004 else None
                if y is not None:
                    gut.append(y)
        if not gut:
            print(i, "nichts Brauchbares")
            continue
        wert = h.passt(gut, [texte[i]] * len(gut))[0] if h.da() else [0]
        schreibe_wav(os.path.join(ziel, f"{i}.wav"), gut[int(np.argmax(wert))])
    print("fertig:", ziel)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("figur", nargs="?"); p.add_argument("bewegung", nargs="?")
    p.add_argument("--vorlage"); p.add_argument("--naehe", type=float, default=60); p.add_argument("--text"); p.add_argument("--aus")
    p.add_argument("--neu", action="store_true"); p.add_argument("--packe", action="store_true"); p.add_argument("--pruefe", action="store_true"); p.add_argument("--fassungen", type=int, default=1)
    a = p.parse_args()
    sys.stdout.reconfigure(encoding="utf8")
    buch = json.load(open(os.path.join(HIER, "vorschlaege.json"), encoding="utf8"))
    if a.vorlage or a.text:
        if not a.vorlage:
            a.naehe = 0
            a.vorlage = None
            return nur_text(a, buch)
        return nach_vorlage(a, buch)
    figuren = [a.figur] if a.figur else list(buch["figuren"])
    assert all(f in buch["figuren"] for f in figuren), f"Figur unbekannt, es gibt {list(buch['figuren'])}"
    modell, hoerer = Modell(), Hoerer()
    for f in figuren:
        liste = buch["figuren"][f]
        if a.pruefe:
            pruefe(f, liste, hoerer)
            continue
        if not a.packe:
            auf = [dict(pfad=os.path.join(ROH, f, b, f"{i}.wav"), text=f"{v['text']}. {e.get('anhang', buch['anhang'])}", nackt=v["text"], dauer=v.get("dauer", e["dauer"]), lauf=time.time_ns() if a.neu else 0)
                   for b, e in liste.items() if not a.bewegung or b == a.bewegung for i, v in enumerate(e["vorschlaege"]) if "stimme" not in v]     # die spricht klang/rufstimme.py
            auf = [x for x in auf if a.neu or not os.path.exists(x["pfad"])]
            stand = [time.time()]

            def zwischendurch():
                if time.time() - stand[0] > 600:
                    stand[0] = time.time()
                    packe(f, liste)
            if auf:
                print(f, len(auf), "Klänge", flush=True)
                erzeuge(auf, modell, hoerer, a.fassungen, je=zwischendurch)
        print(f, packe(f, liste), "Bewegungen gepackt", flush=True)


def nur_text(a, buch):
    e = buch["figuren"].get(a.figur or "", {}).get(a.bewegung or "")
    ziel = os.path.abspath(a.aus or os.path.join(ROH, "text"))
    erzeuge([dict(pfad=os.path.join(ziel, f"{i}.wav"), text=f"{a.text}. {buch['anhang']}", nackt=a.text, dauer=e["dauer"] if e else 1.0, lauf=time.time_ns() if a.neu else 0) for i in range(5)], Modell(), Hoerer(), a.fassungen)
    print("fertig:", ziel)


if __name__ == "__main__":
    main()
