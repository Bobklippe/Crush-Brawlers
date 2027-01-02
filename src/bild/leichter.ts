import { Mesh, SkinnedMesh, Vector3, Matrix4, type Object3D } from 'three';

/**
 * Vereinfacht große Netze gleich nach dem Laden, damit schwächere Geräte weniger zeichnen müssen. Die Punkte bleiben,
 * nur die Dreiecke werden weniger. Netze mit weniger als `ab` Ecken bleiben, wie sie sind. `fehler` ist die erlaubte Abweichung im Verhältnis zur Größe des Netzes.
 * Augen und Mund bleiben bei Figuren ganz: Ihre Farbringe liegen auf einer glatten Fläche, der Vereinfacher sähe sie nicht und die Augen verschwämmen.
 */
export async function machLeichter(teile: readonly { wurzel: Object3D; fehler: number }[], anteil: number, ab = 12000): Promise<void> {
  if (anteil >= 1) return;
  const { MeshoptSimplifier: M } = await import('three/examples/jsm/libs/meshopt_simplifier.module.js');
  await M.ready;
  for (const { wurzel, fehler } of teile) {
    wurzel.updateMatrixWorld(true);
    wurzel.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const index = o.geometry.index, p = o.geometry.attributes.position, farbe = o.geometry.attributes.color;
      if (!index || !p || index.count < ab) return;
      const orte = new Float32Array(p.count * 3), ziel = Math.floor((index.count * anteil) / 3) * 3, alt = new Uint32Array(index.array);
      for (let i = 0; i < p.count; i++) orte.set([p.getX(i), p.getY(i), p.getZ(i)], i * 3);
      const fest = o instanceof SkinnedMesh && farbe ? gesichtsmitte(o, orte) : null;
      let neu: Uint32Array;
      if (fest) {
        const farben = new Float32Array(p.count * 3), g = o.name.startsWith('Gesicht') ? 1 : 0;
        for (let i = 0; i < p.count; i++) farben.set([farbe!.getX(i), farbe!.getY(i), farbe!.getZ(i)], i * 3);
        [neu] = M.simplifyWithAttributes(alt, orte, 3, farben, 3, [g, g, g], fest, ziel, fehler);
      } else [neu] = M.simplify(alt, orte, 3, ziel, fehler);
      o.geometry.setIndex([...neu]);
    });
  }
}

/** Welche Punkte zu Augen und Mund gehören. Ohne Lidknochen (Beepbob) gibt es nichts zu schützen. */
function gesichtsmitte(netz: SkinnedMesh, orte: Float32Array): Uint8Array | null {
  const ort = (...n: string[]) => netz.skeleton.bones.find((b) => n.includes(b.name))?.getWorldPosition(new Vector3());
  const l = ort('lidL', 'lid.L'), r = ort('lidR', 'lid.R'), mund = ort('mund');
  if (!l || !r || !mund) return null;
  const weit = l.distanceTo(r), m = new Matrix4().multiplyMatrices(netz.skeleton.bones[0]!.matrixWorld, netz.skeleton.boneInverses[0]!), v = new Vector3(), fest = new Uint8Array(orte.length / 3);
  for (let i = 0; i < fest.length; i++) {
    v.fromArray(orte, i * 3).applyMatrix4(m);
    fest[i] = +(Math.min(v.distanceTo(l), v.distanceTo(r)) < 0.42 * weit || (Math.abs(v.x - mund.x) < 0.45 * weit && Math.abs(v.y - mund.y) < 0.22 * weit && Math.abs(v.z - mund.z) < 0.5 * weit));
  }
  return fest;
}
