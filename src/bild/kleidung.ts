import { BufferAttribute, Color, SkinnedMesh, SRGBColorSpace, type Object3D } from 'three';
import type { FigurName } from './figur';

/** Haarfarbe ab der dritten Ausführung: Farbton, Sättigung, Helligkeit im Verhältnis. */
const HAAR = [[0.62, 0.14, 0.42], [0.09, 0.10, 1.75], [0.055, 0.45, 0.55], [0.975, 0.62, 0.85], [0.12, 0.85, 1.35], [0.07, 0.2, 0.75]] as const;

/** Zweite Ausführung, wenn beide dieselbe Figur spielen. Tilda: blaues Tuch, weinrote Weste, helles Haar. Onno: blauer Ölmantel, roter Pullover. Adnaya: grünes Hemd, pflaumenblaue Hose, gelbe Stiefel.
 * Ab der dritten trägt jeder seine Spielerfarbe, `ton` ist ihr Farbton. */
export function faerbeUm(figur: Object3D, name: FigurName, art = 1, ton = 0): void {
  const haarfarbe = art > 1 ? HAAR[(art - 2) % HAAR.length]! : null;
  figur.traverse((o) => {
    if (!(o instanceof SkinnedMesh)) return;
    const alt = o.geometry.getAttribute('color'), haut = o.geometry.getAttribute('skinIndex'), gew = o.geometry.getAttribute('skinWeight');
    const n = alt.itemSize, neu = new Float32Array(alt.count * n);
    const c = new Color(), h = { h: 0, s: 0, l: 0 }, bemalt = o.geometry.userData.bemalt as Uint8Array | undefined;
    for (let i = 0; i < alt.count; i++) {
      if (bemalt?.[i]) { for (let k = 0; k < n; k++) neu[i * n + k] = k > 2 ? 1 : alt.getComponent(i, k); continue; }
      c.setRGB(alt.getX(i), alt.getY(i), alt.getZ(i)).getHSL(h, SRGBColorSpace);
      let staerkster = 0;
      for (let j = 1; j < 4; j++) if (gew.getComponent(i, j) > gew.getComponent(i, staerkster)) staerkster = j;
      const knochen = o.skeleton.bones[haut.getComponent(i, staerkster)]?.name ?? '';
      const rot = h.h < 0.016 || h.h > 0.93;
      if (name === 'adnaya') {
        const amKopf = /^(kopf|hals|haar|mund|lid|braue)/.test(knochen);
        if (/^haar|^kopf/.test(knochen) && haarfarbe && h.h > 0.03 && h.h < 0.13 && h.s > 0.72 && h.l < 0.54) c.setHSL(haarfarbe[0], haarfarbe[1], Math.min(0.86, h.l * haarfarbe[2]), SRGBColorSpace);
        else if (!amKopf && h.h > 0.66 && h.h < 0.78 && h.s > 0.3) c.setHSL(art > 1 ? ton : 0.44, art > 1 ? 0.6 : 0.52, h.l * 0.86, SRGBColorSpace);
        else if (!amKopf && h.h > 0.52 && h.h < 0.63 && h.s > 0.3) c.setHSL(art > 1 ? ton + 0.5 : 0.86, 0.34, h.l * 0.92, SRGBColorSpace);
        else if (!amKopf && rot && h.s > 0.45) c.setHSL(art > 1 ? ton + 0.12 : 0.125, 0.86, h.l * 1.02, SRGBColorSpace);
        neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
        if (n > 3) neu[i * n + 3] = 1;
        continue;
      }
      if (name === 'kai') {
        // Türkis leuchtet bei jedem Design gleich, nur das Metall bekommt einen Anflug von Farbe. Zweites Design: helles Titan
        const leuchtet = h.h > 0.44 && h.h < 0.56 && h.s > 0.45, rahmen = h.l < 0.17;
        if (!leuchtet && art === 1) c.setHSL(0.58, 0.05, rahmen ? h.l * 1.1 : Math.min(0.82, h.l * 1.9), SRGBColorSpace);
        else if (!leuchtet) c.setHSL(ton, rahmen ? 0.10 : 0.24, h.l * (rahmen ? 1 : 0.92), SRGBColorSpace);
        neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
        if (n > 3) neu[i * n + 3] = 1;
        continue;
      }
      if (name === 'sojina') {
        // Nur das Kleid wechselt die Farbe, Krone, Haar und Augen bleiben. Zweites Design: weinrot
        if (!/^(kopf|lid|braue|mund|haar|flecht|ohr)/.test(knochen) && h.h > 0.42 && h.h < 0.54 && h.s > 0.35) c.setHSL(art > 1 ? ton : 0.965, art > 1 ? 0.58 : 0.66, h.l * (art > 1 ? 1.02 : 1.0), SRGBColorSpace);
        // Blaugrün hat sie schon, dafür gibt es ein festliches Weiß
        if (art > 1 && ton > 0.42 && ton < 0.52 && !/^(kopf|lid|braue|mund|haar|flecht|ohr)/.test(knochen) && h.h > 0.42 && h.h < 0.54 && h.s > 0.35) c.setHSL(0.12, 0.22, Math.min(0.9, 0.42 + h.l * 1.1), SRGBColorSpace);
        neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
        if (n > 3) neu[i * n + 3] = 1;
        continue;
      }
      if (name === 'onno') {
        // Drittes Design: Gelb trägt er schon von Haus aus, deshalb hier anthrazit mit sonnengelbem Pullover
        const dunkel = art === 2;
        const amMann = !/^(hammer|horn|mund|lid|braue)/.test(knochen);
        if (amMann && h.h > 0.078 && h.h < 0.14 && h.s > 0.6) c.setHSL(dunkel ? 0.64 : art > 1 ? ton : 0.545, dunkel ? 0.2 : art > 1 ? 0.72 : 0.62, h.l * (dunkel ? 0.42 : 0.72), SRGBColorSpace);
        else if (amMann && h.h > 0.57 && h.h < 0.64 && h.s > 0.4) c.setHSL(dunkel ? 0.125 : art > 1 ? ton + 0.45 : 0.005, dunkel ? 0.75 : art > 1 ? 0.4 : 0.62, h.l * (dunkel ? 1.5 : 1.15), SRGBColorSpace);
        neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
        if (n > 3) neu[i * n + 3] = 1;
        continue;
      }
      if (/^(kopf|zopf|pony|locke)/.test(knochen) && !rot && h.h < 0.09 && h.s > 0.6 && h.l < 0.6) {
        if (haarfarbe) c.setHSL(haarfarbe[0], haarfarbe[1], Math.min(0.86, h.l * haarfarbe[2] + (haarfarbe[2] > 1 ? 0.15 : 0.02)), SRGBColorSpace);
        else c.setHSL(0.105 + h.h * 0.3, 0.72, Math.min(0.80, 0.22 + h.l * 1.05), SRGBColorSpace);
      }
      else if (rot && h.s > 0.6 && !/^(kopf|mund|lid|braue)/.test(knochen)) c.setHSL(art > 1 ? ton : 0.575, 0.88, h.l * 1.06, SRGBColorSpace);
      else if (h.h > 0.47 && h.h < 0.57 && h.s > 0.5) c.setHSL(art > 1 ? ton + 0.04 : 0.95, art > 1 ? 0.5 : 0.62, h.l * (art > 1 ? 0.8 : 1.12), SRGBColorSpace);
      else if (h.h > 0.57 && h.h < 0.68 && h.s > 0.35 && !/^(kopf|mund|lid|braue)/.test(knochen)) c.setHSL(0.07, 0.24, h.l * 1.05, SRGBColorSpace);
      neu[i * n] = c.r; neu[i * n + 1] = c.g; neu[i * n + 2] = c.b;
      if (n > 3) neu[i * n + 3] = 1;
    }
    o.geometry = o.geometry.clone();
    o.userData.eigen = true;
    o.geometry.setAttribute('color', new BufferAttribute(neu, n));
  });
}
