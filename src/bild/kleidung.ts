import { BufferAttribute, Color, SkinnedMesh, SRGBColorSpace, type Object3D } from 'three';

/** Zweite Ausführung, wenn beide dieselbe Figur spielen. Tilda: blaues Tuch, weinrote Weste, helles Haar. Onno: blauer Ölmantel, roter Pullover. */
export function faerbeUm(figur: Object3D, name: 'tilda' | 'onno'): void {
  figur.traverse((o) => {
    if (!(o instanceof SkinnedMesh)) return;
    const alt = o.geometry.getAttribute('color'), haut = o.geometry.getAttribute('skinIndex'), gew = o.geometry.getAttribute('skinWeight');
    const n = alt.itemSize, neu = new Float32Array(alt.count * n);
    const c = new Color(), h = { h: 0, s: 0, l: 0 };
    for (let i = 0; i < alt.count; i++) {
      c.setRGB(alt.getX(i), alt.getY(i), alt.getZ(i)).getHSL(h, SRGBColorSpace);
      let staerkster = 0;
      for (let j = 1; j < 4; j++) if (gew.getComponent(i, j) > gew.getComponent(i, staerkster)) staerkster = j;
      const knochen = o.skeleton.bones[haut.getComponent(i, staerkster)]?.name ?? '';
      const rot = h.h < 0.016 || h.h > 0.93;
      if (name === 'onno') {
        const amMann = !/^(hammer|horn|mund|lid|braue)/.test(knochen);
        if (amMann && h.h > 0.078 && h.h < 0.14 && h.s > 0.6) c.setHSL(0.545, 0.62, h.l * 0.72, SRGBColorSpace);
        else if (amMann && h.h > 0.57 && h.h < 0.64 && h.s > 0.4) c.setHSL(0.005, 0.62, h.l * 1.15, SRGBColorSpace);
        neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
        if (n > 3) neu[i * n + 3] = 1;
        continue;
      }
      if (/^(kopf|zopf|pony|locke)/.test(knochen) && !rot && h.h < 0.09 && h.s > 0.6 && h.l < 0.6) c.setHSL(0.105 + h.h * 0.3, 0.72, Math.min(0.80, 0.22 + h.l * 1.05), SRGBColorSpace);
      else if (rot && h.s > 0.6 && !/^(kopf|mund|lid|braue)/.test(knochen)) c.setHSL(0.575, 0.88, h.l * 1.06, SRGBColorSpace);
      else if (h.h > 0.47 && h.h < 0.57 && h.s > 0.5) c.setHSL(0.95, 0.62, h.l * 1.12, SRGBColorSpace);
      else if (h.h > 0.57 && h.h < 0.68 && h.s > 0.35 && !/^(kopf|mund|lid|braue)/.test(knochen)) c.setHSL(0.07, 0.24, h.l * 1.05, SRGBColorSpace);
      neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
      if (n > 3) neu[i * n + 3] = 1;
    }
    o.geometry = o.geometry.clone();
    o.geometry.setAttribute('color', new BufferAttribute(neu, n));
  });
}
