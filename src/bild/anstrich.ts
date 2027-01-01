import { Color, SRGBColorSpace, type SkinnedMesh } from 'three';
import { ZWEIFARBIG } from '../diashow/farbideen';
import { FARBTON } from '../farben';
import type { FigurName } from './figur';
import { faerbeUm } from './kleidung';

/** Farbdesign B bis H oder ein Farbvorschlag (`idee0` …) für ein einzelnes Teil von Tilda, Onno oder Adnaya. Legt dafür eine eigene Form an. */
export function streiche(n: SkinnedMesh, figur: FigurName, b: string): void {
  const paar = b.startsWith('idee') ? ZWEIFARBIG[figur]?.[Number(b[4])] : undefined;
  if (paar) { zweifarbig(n, figur, paar); return; }
  const art = 'ABCDEFGH'.indexOf(b), roh = n.geometry;
  if (art < 1) return;
  faerbeUm(n, figur, art, FARBTON[art]);
  if (!/^(Kopfschmuck|Oberteil|Unterteil|Schuhe)_[^A]/.test(n.name)) return;
  // Neue Kleidung bekommt den Farbton auf alles, was nicht Leder, Metall oder Weiß ist
  const f = n.geometry.getAttribute('color'), alt = roh.getAttribute('color'), c = new Color(), h = { h: 0, s: 0, l: 0 };
  for (let i = 0; i < f.count; i++) {
    c.setRGB(alt.getX(i), alt.getY(i), alt.getZ(i)).getHSL(h, SRGBColorSpace);
    if (h.s < 0.22 || (h.h > 0.016 && h.h < 0.1)) continue;
    c.setHSL(FARBTON[art]!, Math.min(0.85, h.s) * (n.name.startsWith('Unterteil') ? 0.5 : 1), h.l, SRGBColorSpace);   // unten ruhiger, sonst ist alles eine Farbe
    f.setXYZ(i, c.r, c.g, c.b);
  }
}

/** Farbvorschlag: oben die erste, unten die zweite Farbe. Licht und Schatten im Stoff bleiben erhalten. */
function zweifarbig(n: SkinnedMesh, figur: FigurName, [oben, unten]: readonly [string, string]): void {
  const unterm = /^(Unterteil|Schuhe)_/.test(n.name);
  if (!unterm && !/^(Kopfschmuck|Oberteil)_/.test(n.name)) return;
  n.geometry = n.geometry.clone();
  const f = n.geometry.getAttribute('color').clone(), c = new Color(), h = { h: 0, s: 0, l: 0 }, ziel = new Color(unterm ? unten : oben).getHSL({ h: 0, s: 0, l: 0 }, SRGBColorSpace);
  // Haut, Leder, Metall und Weiß bleiben, dazu alles, was an der Haut sitzt
  const stoff: [number, number][] = [];
  for (let i = 0; i < f.count; i++) {
    c.setRGB(f.getX(i), f.getY(i), f.getZ(i)).getHSL(h, SRGBColorSpace);
    if (h.s >= 0.22 && h.l < 0.8 && !(h.h > 0.016 && h.h < (figur === 'onno' ? 0.078 : 0.1))) stoff.push([i, h.l]);
  }
  const mittel = stoff.reduce((a, [, l]) => a + l, 0) / Math.max(1, stoff.length);
  for (const [i, l] of stoff) { c.setHSL(ziel.h, ziel.s, Math.min(0.93, (ziel.l * l) / mittel), SRGBColorSpace); f.setXYZ(i, c.r, c.g, c.b); }
  n.geometry.setAttribute('color', f);
}
