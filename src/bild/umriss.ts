import { BackSide, Color, ShaderMaterial, SkinnedMesh, Vector2, type Object3D } from 'three';
import { EBENE_WEICH, gemeinsam } from './licht';

const VERTEX = /* glsl */ `
uniform vec2 uBild; uniform float uDick; varying vec3 vWelt;
#include <common>
#include <skinning_pars_vertex>
void main() {
  vec3 objectNormal = normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vec3 transformed = position;
  #include <skinning_vertex>
  vec4 w = modelMatrix * vec4(transformed, 1.0);
  vWelt = w.xyz;
  vec4 v = viewMatrix * w;
  gl_Position = projectionMatrix * v;
  // Überall gleich viele Bildpunkte breit, ob nah oder fern
  vec2 n = (projectionMatrix * vec4(mat3(viewMatrix) * mat3(modelMatrix) * objectNormal, 0.0)).xy * uBild;
  gl_Position.xy += n / max(length(n), 1e-5) * uDick * 2.0 / uBild * gl_Position.w;
  // Etwas weiter hinten als die Figur: So bleibt nur der äußere Rand übrig, keine Linien im Gesicht
  vec4 h = projectionMatrix * (v - vec4(0.0, 0.0, 0.5, 0.0));
  gl_Position.z = h.z / h.w * gl_Position.w;
}`;

const FRAGMENT = /* glsl */ `
uniform vec3 uFarbe; uniform float uZeit; varying vec3 vWelt;
void main() {
  // Ein heller Schimmer wandert schräg nach oben um den Körper
  float s = pow(0.5 + 0.5 * sin(vWelt.y * 3.4 + vWelt.x * 1.6 - uZeit * 3.6), 6.0);
  gl_FragColor = vec4(uFarbe * (0.62 + 0.06 * sin(uZeit * 2.3) + 0.55 * s) + 0.08 * s, 1.0);
}`;

/** Größe des Bildes in Bildpunkten und Breite des Umrisses darin, setzt `welt.ts`. */
export const umrissBild = { uBild: { value: new Vector2(1, 1) }, uDick: { value: 3 } };

/** Schimmernder Umriss in der Farbe des Spielers. So findet jeder seine Figur auch vor buntem Hintergrund. */
export class Umriss {
  private readonly netze: SkinnedMesh[] = [];
  /** Im Kampf an, auf dem Titelbild aus. */
  an = false;
  readonly material: ShaderMaterial;

  constructor(figur: Object3D, farbe: Color) {
    this.material = new ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, side: BackSide, uniforms: { ...umrissBild, uZeit: gemeinsam.uZeit, uFarbe: { value: farbe } } });
    const vorbild: SkinnedMesh[] = [];
    figur.traverse((o) => { if (o instanceof SkinnedMesh) vorbild.push(o); });
    for (const v of vorbild) {
      const n = new SkinnedMesh(v.geometry, this.material);
      n.bind(v.skeleton, v.bindMatrix);
      n.position.copy(v.position); n.quaternion.copy(v.quaternion); n.scale.copy(v.scale);
      n.frustumCulled = false;
      n.layers.set(EBENE_WEICH);
      n.visible = false;
      v.parent!.add(n);
      this.netze.push(n);
    }
  }

  /** `nah`: Beim Jubeln fährt die Kamera heran, da stört der Rand nur. */
  zeige(nah: boolean): void { for (const n of this.netze) n.visible = this.an && !nah; }
}
