declare module 'three/examples/jsm/libs/meshopt_simplifier.module.js' {
  export const MeshoptSimplifier: {
    ready: Promise<void>;
    simplify(index: Uint32Array, orte: Float32Array, schritt: number, ziel: number, fehler: number): [Uint32Array, number];
  };
}
