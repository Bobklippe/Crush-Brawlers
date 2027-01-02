/**
 * Zieht einer Figur im Spiel einen selbst gebauten Skin an. Die Teile kommen aus dem Modell des Editors, das dasselbe Skelett hat,
 * nur um Knochen für Umhang, Zöpfe und Anhänger erweitert. Alle Teile werden zu einem Netz verschmolzen, damit der Skin kaum mehr kostet als die Figur selbst.
 * Lädt erst, wenn wirklich jemand einen Skin trägt.
 */
import { Bone, BufferAttribute, BufferGeometry, Color, Matrix4, Skeleton, SkinnedMesh, Vector3, type Object3D } from 'three';
import type { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ausCode, stand, trageweise, zeigt, type Trageweise } from '../diashow/anprobe';
import { PALETTEN } from '../diashow/farbideen';
import { SAMMLUNGEN, type Sammlung } from '../diashow/sammlung';
import { FARBTON } from '../farben';
import { streiche } from './anstrich';
import type { FigurName } from './figur';
import type { Kopf } from './gesichtsform';
import { formeTeile } from './gesichtsnetz';
import { faerbeUm } from './kleidung';
import { machLeichter } from './leichter';

const sammlung = (name: FigurName): Sammlung => SAMMLUNGEN.find((s) => s.figur === name)!;
export async function ladeSkinmodell(lader: GLTFLoader, name: FigurName, dreiecke: number): Promise<Object3D> {
  const { scene } = await lader.loadAsync(import.meta.env.BASE_URL + sammlung(name).modell);
  // Für die Nahansicht im Editor sind die Teile sehr fein. Im Kampf reicht ein Bruchteil, sonst wiegt ein Skin so viel wie sieben Figuren
  await machLeichter([{ wurzel: scene, fehler: 0.012 }], 0.26 * dreiecke, 1500);
  scene.updateMatrixWorld(true);
  return scene;
}

/** `figur` steht in Ruhehaltung, also vor der ersten Bewegung. `art` ist das Farbdesign, 0 lässt die Farben des Skins. */
export function zieheAn(figur: Object3D, modell: Object3D, name: FigurName, code: string, art: number, kopf: Kopf | null = null): Trageweise {
  const s = sammlung(name), wahl = ausCode(s, code), netze = s.teile.map((t) => t.netz);
  figur.updateMatrixWorld(true);
  const knochen = new Map<string, Bone>(), eigene: SkinnedMesh[] = [], teile: SkinnedMesh[] = [];
  figur.traverse((o) => { if ((o as Bone).isBone) knochen.set(o.name, o as Bone); if (o instanceof SkinnedMesh) eigene.push(o); });
  modell.traverse((o) => {
    if ((o as Bone).isBone && !knochen.has(o.name)) {
      const b = new Bone(), eltern = knochen.get(o.parent!.name);
      if (!eltern) return;
      b.name = o.name; b.position.copy(o.position); b.quaternion.copy(o.quaternion); b.scale.copy(o.scale);
      eltern.add(b); b.updateMatrixWorld(true); knochen.set(b.name, b);
    }
    if (o instanceof SkinnedMesh && zeigt(s.figur, wahl, netze, o.name)) teile.push(o);
  });

  if (kopf) formeTeile(modell, teile, name, kopf);

  // Die acht Farben des Spiels setzen auf dem gewohnten Anstrich auf. Auf einem Farbvorschlag fänden sie den Stoff nicht, und alle acht sähen gleich aus
  const weinrot = name === 'sojina' && wahl.Farbe === 'idee1' && art === 1;
  if (art && s.figurweise && /^idee/.test(wahl.Farbe ?? '')) wahl.Farbe = stand(s).Farbe!;
  const palette = (/^idee(\d)$/.exec(wahl.Farbe ?? '') ? PALETTEN[name]?.[Number(wahl.Farbe![4])] : s.figurweise?.farben[wahl.Farbe!])?.map((c) => new Color(c));
  const namen = [...knochen.keys()], platz = new Map(namen.map((n, i) => [n, i]));
  const punkte = teile.reduce((a, t) => a + t.geometry.getAttribute('position').count, 0), ecken = teile.reduce((a, t) => a + t.geometry.index!.count, 0);
  const ort = new Float32Array(punkte * 3), normal = new Float32Array(punkte * 3), uv = new Float32Array(punkte * 2), farbe = new Float32Array(punkte * 3), haut = new Uint16Array(punkte * 4), gewicht = new Float32Array(punkte * 4), index = new Uint32Array(ecken);
  const m = new Matrix4(), v = new Vector3();
  // Was der gewählte Kopf bemalt hat, lässt `faerbeUm` in Ruhe, sonst hielte es dunkle Haut für Haare
  const bemalt = kopf ? new Uint8Array(punkte) : null;
  let p0 = 0, e0 = 0;
  /** Leuchtbogen, Mündungslicht und Plasmakugel hat nur die Vorführung im Editor, im Kampf malt das Spiel seine eigenen. */
  const nurSchau = (t: SkinnedMesh, i: number) => /^(bogen|kugel|muendung)$/.test(t.skeleton.bones[t.geometry.getAttribute('skinIndex').getComponent(i, 0)]?.name ?? '');
  for (const t of teile) {
    // Zum Färben ein eigenes Netz, die Vorlage bleibt unberührt
    const n = new SkinnedMesh(t.geometry); n.name = t.name; n.skeleton = t.skeleton;
    if (!palette) streiche(n, name, art ? 'ABCDEFGH'[art]! : wahl.Farbe ?? 'A');
    const g = n.geometry, P = t.geometry.getAttribute('position'), N = t.geometry.getAttribute('normal'), U = t.geometry.getAttribute('uv'), F = g.getAttribute('color'), H = t.geometry.getAttribute('skinIndex'), G = t.geometry.getAttribute('skinWeight');
    // Die Punkte sind platzsparend gepackt, die Umrechnung steckt in den Bindematrizen
    m.multiplyMatrices(t.skeleton.bones[0]!.matrixWorld, t.skeleton.boneInverses[0]!);
    // Im Kampf klappen alle Flügel über dieselben Federknochen (`FEDERN` in exo.ts), die anderen Klappweisen gibt es nur im Editor
    const wo = t.skeleton.bones.map((b) => platz.get(b.name.replace(/^(f[a-d])[12]([LR])$/, (_, f: string, q: string) => `${f}3${q}`)) ?? 0);
    for (let i = 0; i < P.count; i++) {
      const j = p0 + i;
      v.fromBufferAttribute(P, i).applyMatrix4(m).toArray(ort, j * 3);
      v.fromBufferAttribute(N, i).transformDirection(m).toArray(normal, j * 3);
      uv[j * 2] = U.getX(i); uv[j * 2 + 1] = U.getY(i);
      const r = F.getX(i), h = F.getY(i), b = F.getZ(i), q = palette && b < 0.004 ? palette[Math.floor(r * 16)] : undefined;
      if (q) { farbe[j * 3] = q.r * h * 2; farbe[j * 3 + 1] = q.g * h * 2; farbe[j * 3 + 2] = q.b * h * 2; } else { farbe[j * 3] = r; farbe[j * 3 + 1] = h; farbe[j * 3 + 2] = b; }
      for (let k = 0; k < 4; k++) { haut[j * 4 + k] = wo[H.getComponent(i, k)] ?? 0; gewicht[j * 4 + k] = G.getComponent(i, k); }
    }
    const I = t.geometry.index!;
    for (let i = 0; i < I.count; i += 3) if (!nurSchau(t, I.getX(i))) for (let k = 0; k < 3; k++) index[e0++] = p0 + I.getX(i + k);
    if (bemalt && t.geometry.userData.bemalt) bemalt.set(t.geometry.userData.bemalt as Uint8Array, p0);
    if (g !== t.geometry) g.dispose();
    p0 += P.count;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(ort, 3)); g.setAttribute('normal', new BufferAttribute(normal, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setAttribute('color', new BufferAttribute(farbe, 3));
  g.setAttribute('skinIndex', new BufferAttribute(haut, 4)); g.setAttribute('skinWeight', new BufferAttribute(gewicht, 4)); g.setIndex(new BufferAttribute(index.slice(0, e0), 1));
  if (bemalt) g.userData.bemalt = bemalt;
  const netz = new SkinnedMesh(g), alle = namen.map((x) => knochen.get(x)!);
  netz.name = eigene[0]?.name ?? 'Skin'; netz.userData.eigen = true;
  (eigene[0]?.parent ?? figur).add(netz);
  netz.bind(new Skeleton(alle, alle.map((b) => b.matrixWorld.clone().invert())), new Matrix4());
  // Ihr zweites Design ist selbst weinrot, ein weinroter Skin trägt dort deshalb das gewohnte Blaugrün
  if (palette && art && !weinrot) { faerbeUm(netz, name, art, FARBTON[art]); g.dispose(); }
  for (const e of eigene) e.removeFromParent();
  return trageweise(name, wahl);
}
