import { Mesh, type Object3D } from 'three';

/**
 * Vereinfacht große Netze gleich nach dem Laden, damit schwächere Geräte weniger zeichnen müssen. Die Punkte bleiben,
 * nur die Dreiecke werden weniger. Netze mit weniger als `ab` Ecken bleiben, wie sie sind. `fehler` ist die erlaubte Abweichung im Verhältnis zur Größe des Netzes.
 */
export async function machLeichter(teile: readonly { wurzel: Object3D; fehler: number }[], anteil: number, ab = 12000): Promise<void> {
  if (anteil >= 1) return;
  const { MeshoptSimplifier: M } = await import('three/examples/jsm/libs/meshopt_simplifier.module.js');
  await M.ready;
  for (const { wurzel, fehler } of teile) {
    wurzel.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const index = o.geometry.index, p = o.geometry.attributes.position;
      if (!index || !p || index.count < ab) return;
      const orte = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) orte.set([p.getX(i), p.getY(i), p.getZ(i)], i * 3);
      const [neu] = M.simplify(new Uint32Array(index.array), orte, 3, Math.floor((index.count * anteil) / 3) * 3, fehler);
      o.geometry.setIndex([...neu]);
    });
  }
}
