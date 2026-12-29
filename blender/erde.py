"""Erdkarte für den Himmel über dem Trägerschiff: Rot ist Land, Grün Wüste. Küsten von Natural Earth (gemeinfrei, naturalearthdata.com).

Aufruf: python blender/erde.py <ne_110m_land.geojson>
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFilter
B, H = 1024, 512


def ort(p, g=4):
    return ((p[0] + 180) / 360 * B * g, (90 - p[1]) / 180 * H * g)


land = Image.new("L", (B * 4, H * 4)); z = ImageDraw.Draw(land)
for f in json.load(open(sys.argv[1], encoding="utf-8"))["features"]:
    g = f["geometry"]
    for poly in g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]:
        z.polygon([ort(p) for p in poly[0]], fill=255)
        for loch in poly[1:]:
            z.polygon([ort(p) for p in loch], fill=0)
# Wüsten grob als Ellipsen: Länge, Breite, halbe Ausdehnung
trocken = Image.new("L", (B, H)); w = ImageDraw.Draw(trocken)
for l, b, dl, db in [(8, 23, 27, 9), (46, 24, 14, 10), (60, 34, 12, 7), (62, 42, 14, 5), (88, 40, 14, 5), (104, 43, 11, 4), (132, -25, 14, 8),
                     (20, -24, 7, 6), (-110, 34, 9, 7), (-69, -24, 4, 10), (-68, -42, 4, 8), (72, 27, 5, 4)]:
    x, y = ort((l, b), 1); w.ellipse([x - dl * B / 360, y - db * H / 180, x + dl * B / 360, y + db * H / 180], fill=255)
bild = Image.merge("RGB", (land.resize((B, H), Image.LANCZOS), trocken.filter(ImageFilter.GaussianBlur(9)), Image.new("L", (B, H))))
ziel = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "erde.webp")
bild.save(ziel, quality=72, method=6)
print(os.path.getsize(ziel) // 1024, "KB")
