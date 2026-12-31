"""Holt die freien Aufnahmen (alle CC0), aus denen effekte.py und musik.py mischen. Aufruf: python klang/hole.py
Sie landen in .werkzeuge/klangquellen/ und kommen nicht ins Repository. Herkunft: klang/QUELLEN.md."""
import io
import json
import os
import re
import urllib.parse
import urllib.request
import zipfile
from concurrent.futures import ThreadPoolExecutor

ZIEL = os.path.join(os.path.dirname(__file__), "..", ".werkzeuge", "klangquellen")
T = "Samples/"
# Kurzname: (Projekt bei GitHub, feste Fassung, Muster der benötigten Dateien)
QUELLEN = {
    "orchester": ("sgossner/VSCO-2-CE", "52ceb8232052f43e60090dbdccc6eff7d0252ac2",
                  r"Strings/(Violin|Viola|Cello) Section/(Spic|spic)/.*_v2_|Strings/Violin Section/susVib/.*_v2|Strings/Cello Section/susvib/.*_v3|"
                  r"Brass/(F Horn|Tenor Trombone|Trumpet)/(sus|stac)/.*_v[23]_|Timpani/Timpani\d_Hit_v4|Timpani[13]_Roll_v5|giant/(mallet|sticks)/.*_f+_|"
                  r"clash/crash_hit_f+_loose|susp/susp_hit_softmall_roll2_cresc|Gong/.*|"
                  r"Solo Violin/(Arco Vib/.*_f|spic/.*_v2_)|Solo Contrabass/Pizz/.*_v[13]_|Tuba/(sus|stac)/.*_v2_|"
                  r"Woodwinds/Clarinet/(stac|susLong)/.*_v[23]_|Woodwinds/Bassoon/stac/.*_v2_|Strings/Violin Section/Pizz/.*_v2_|Strings/Cello Section/pizzT/.*_v2_"),
    # Volkstümliches: Mundharmonika (daraus wird das Akkordeon), Klatschen, Rahmentrommel, Schellen, Amboss, Strumstick (gezupft wie eine kleine Gitarre), Holzblock, Xylofon.
    # Kinderzimmer: Glockenspiel, Röhrenglockenspiel (klingt wie ein Spielzeugklavier), Klangstäbe, Okarina, Blockflöte, Ratsche (Aufziehfeder), Marschtrommel, Rassel, Triangel, Schlittenglocken
    "volk": ("sgossner/VCSL", "7f9e4b50cf48d03092cbcb8091c77bc67cd81409",
             r"Super64/Sustains/(Normal|Accented)/|Struck Idiophones/Claps/|Frame Drum/|Tambourine 1/|Hand Bells|/Anvil/|"
             r"Strumstick/Finger/.*_vl[23]_|Woodblock/|Xylophone/Medium Mallets/.*_ff_|"
             r"/Glockenspiel/.*loud|Tubular Glockenspiel/|Hand Chimes/|Ocarina, Typical/Sustains/Sus/|Ocarina, Small/Staccato/|Soprano Recorder/S|Tenor Recorder/SusVib/|"
             r"/Ratchet/|drum3_marching/|Shaker, Small/|Triangles/Triangle1|Sleigh Bells/|Slapstick/|Bass Drum 1/|Folk Harp/.*_v2_RR1"),
    "schlagzeug": ("sfzinstruments/karoryfer.big-rusty-drums", "f07ce00df34a46b6b08375be56fe116cf15782bc",
                   T + r"(kick_24/kick/(kick|oh)/k_vl(8|9|10|11)_|snare_14/rimshot/(top|oh)/.*_vl[456]_|snare_14/center/(top|oh)/.*_vl[2-9]_|hihat_14/cl/cl/.*_vl[246]_|"
                       r"hihat_14/ho/cl/.*_vl[34]_|(crash_17/cr|china_18/cn)/oh/.*_vl[45]_|ride_22/(bl|rd)/oh/.*_vl[468]_|tom_(14|15|18)/[^/]+/(cl|top|oh)/t1[458]_(vl|s_vl|c_vl|center_vl|sn_vl)[4-9]_)"),
    "gitarre": ("sfzinstruments/karoryfer.black-and-green-guitars", "b3b3249d37dc977a1a297bd2dc053e6d9b6b805c",
                T + r"green/(ord/twang_[a-g]b?[345]_f_rr[12]|stac/staccato_[a-g]b?[345]_rr\d)\."),
    "bass": ("sfzinstruments/karoryfer.growlybass", "4f483268fc66b5a6d5781d421c0d11b8d08d3fc6", r"sustain/.*_ff_rr[123]|staccato/"),
    "wisch": ("RBYHNDRDS/sfx-kit", "9926396f400c7011bad0678172c475278f1cf87d", r"sounds/(whooshes|swishes-and-zips|cinematic-hits|impacts|risers-and-fallers|booms-and-bass|reverse-whooshes)/.*wav"),
    "stoff": ("pigdevstudio/assets", "65228c9234b16ae842597b239a6f284ad7ce6a4a", r"rpg_sfx/.*\.ogg$"),
    "weltraum": ("ignition-bench/sound-library", "HEAD", r"sounds/(EXPLOSIONS|METAL|DESIGNED)/.*\.ogg$"),
}
PAKETE = {
    "kenney": "https://raw.githubusercontent.com/mge372585-png/kenney-audio-packs/HEAD/kenney_impact-sounds.zip",
    "sammlung": "https://github.com/wandeber/sukuna-sounds/releases/latest/download/sfx.zip",
}


def lies(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "klang-hole"}), timeout=90) as a:
        return a.read()


def hole(auftrag):
    url, pfad = auftrag
    if not os.path.exists(pfad):
        d = lies(url)
        with open(pfad, "wb") as f:
            f.write(d)


if __name__ == "__main__":
    alle = []
    for kurz, (projekt, stand, muster) in QUELLEN.items():
        baum = json.loads(lies(f"https://api.github.com/repos/{projekt}/git/trees/{stand}?recursive=1"))["tree"]
        pfade = [(b["path"], b["size"]) for b in baum if b["type"] == "blob" and re.search(muster, b["path"]) and re.search(r"\.(wav|flac|ogg)$", b["path"])]
        os.makedirs(os.path.join(ZIEL, kurz), exist_ok=True)
        print(kurz, len(pfade), "Dateien", sum(g for _, g in pfade) >> 20, "MB")
        # Der Pfad wird zum Dateinamen, so bleiben gleichnamige Aufnahmen getrennt
        alle += [(f"https://raw.githubusercontent.com/{projekt}/{stand}/{urllib.parse.quote(p)}", os.path.join(ZIEL, kurz, p.replace("/", "~").replace("#", "s"))) for p, _ in pfade]
    with ThreadPoolExecutor(8) as g:
        list(g.map(hole, alle))
    for kurz, url in PAKETE.items():
        ordner = os.path.join(ZIEL, kurz)
        if not os.path.exists(ordner):
            os.makedirs(ordner)
            with zipfile.ZipFile(io.BytesIO(lies(url))) as z:
                for n in z.namelist():
                    if re.search(r"\.(wav|ogg)$", n) and "/." not in n:
                        with open(os.path.join(ordner, os.path.basename(n)), "wb") as f:
                            f.write(z.read(n))
        print(kurz, len(os.listdir(ordner)), "Dateien")
