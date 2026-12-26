import { CanvasTexture, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping } from 'three';

/** Kachelbare Pinselstriche. Sie geben allen Flächen den Eindruck eines gemalten Bildes. */
export function pinselstruktur(): CanvasTexture {
  const G = 256;
  const c = document.createElement('canvas');
  c.width = c.height = G;
  const x = c.getContext('2d')!;
  x.fillStyle = '#808080';
  x.fillRect(0, 0, G, G);
  let s = 9;
  const z = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 620; i++) {
    const px = z() * G, py = z() * G, w = (z() - 0.5) * 1.1 + 0.5, l = 24 + z() * 52, b = 3 + z() * 11;
    const hell = z() > 0.5;
    for (const ox of [-G, 0, G]) for (const oy of [-G, 0, G]) {
      if (px + ox < -90 || px + ox > G + 90 || py + oy < -90 || py + oy > G + 90) continue;
      x.save();
      x.translate(px + ox, py + oy);
      x.rotate(w);
      for (let k = 0; k < 5; k++) {   // einzelne Borsten
        x.fillStyle = hell ? `rgba(255,255,255,${0.05 + 0.02 * (k % 3)})` : `rgba(0,0,0,${0.05 + 0.02 * (k % 3)})`;
        x.beginPath();
        x.ellipse(k * 2 - 4, (k - 2) * b * 0.4, l * (0.4 + 0.12 * ((k * 7) % 4)), b * 0.28, 0, 0, 7);
        x.fill();
      }
      x.restore();
    }
  }
  const t = new CanvasTexture(c);
  t.colorSpace = NoColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.anisotropy = 4;
  return t;
}
