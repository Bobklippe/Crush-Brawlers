import {
  Color, DepthTexture, LessEqualCompare, LinearFilter, Matrix4, MeshBasicMaterial, NearestFilter, OrthographicCamera,
  Scene, UnsignedIntType, Vector2, Vector3, Vector4, WebGLRenderTarget, DoubleSide, type Texture, type WebGLRenderer,
} from 'three';

/** Richtung zur Sonne, wie sie die Figuren und Häuser beleuchtet. */
export const SONNE = new Vector3(-0.78, 0.56, 0.36).normalize();
/** Wo die Sonne am Himmel steht (weiter hinten, für Gegenlicht und Strahlen). */
export const SONNE_HIMMEL = new Vector3(-0.305, 0.158, -1).normalize();

/** Werte, die alle Materialien gemeinsam benutzen. */
export const gemeinsam = {
  uZeit: { value: 0 },
  uWind: { value: 0.35 },
  /** Sturmböe von -1 (nach links) bis 1 (nach rechts). */
  uBoe: { value: 0 },
  /** Nässe nach dem Regen, 0 bis 1. Trocknet langsam. */
  uNass: { value: 0 },
  /** Weg, den der Wind schon zurückgelegt hat, in Metern. */
  uWeg: { value: 0 },
  uSonne: { value: SONNE },
  uSonneHimmel: { value: SONNE_HIMMEL },
  uSonnenfarbe: { value: new Color(2.55, 1.16, 0.42) },
  uHimmelslicht: { value: new Color(0.115, 0.19, 0.55) },
  uBodenlicht: { value: new Color(0.20, 0.075, 0.15) },
  uRand: { value: new Color(3.2, 1.45, 0.55) },
  uDunstWarm: { value: new Color(1.02, 0.34, 0.13) },
  uDunstKalt: { value: new Color(0.060, 0.070, 0.225) },
  uBlitz: { value: 0 },
  /** Im Kampf 1: Der Hintergrund tritt zurück, jeder Kämpfer bekommt Licht in seiner Farbe. */
  uKampf: { value: 0 },
  /** 0 Dachgarten, 1 die anderen. */
  uOrt: { value: 0 },
  /** 1 auf dem Mond: graue Schatten statt violetter, dazu gerechnete kleine Krater. */
  uGrau: { value: 0 },
  /** Richtung des Leuchtfeuers (x, z) und seine Stärke. Es hat drei Strahlen, je 120 Grad auseinander. */
  uStrahl: { value: new Vector3(0, 1, 0) },
  /** Licht von Treffern und Explosionen: Ort und Stärke, dazu die Farbe. */
  uKnall: { value: [new Vector4(), new Vector4(), new Vector4()] },
  uKnallfarbe: { value: [new Color(), new Color(), new Color()] },
  uPinsel: { value: null as Texture | null },
  uSchattenFest: { value: null as Texture | null },
  uSchattenFestM: { value: new Matrix4() },
  uSchattenNah: { value: null as Texture | null },
  uSchattenNahM: { value: new Matrix4() },
  uSchattenPixel: { value: new Vector2(1 / 2048, 1 / 512) },
};

/** GLSL: nimmt dem Hintergrund im Kampf etwas Farbe und Helligkeit, `k` ist der Anteil. */
export const RUHIG = 'uniform float uKampf; vec3 ruhig(vec3 c,float k){ return mix(c,mix(vec3(dot(c,vec3(.3,.55,.15))),c,.66)*vec3(.60,.60,.68),k*uKampf); }';

/** Lichtstimmung je Arena: Abendsonne über den Dächern, Mondnacht am Leuchtturm. */
const STIMMUNG = {
  dachgarten: { am: SONNE_HIMMEL.toArray(), sonne: [2.55, 1.16, 0.42], himmel: [0.115, 0.19, 0.55], boden: [0.20, 0.075, 0.15], rand: [3.2, 1.45, 0.55], warm: [1.02, 0.34, 0.13], kalt: [0.060, 0.070, 0.225] },
  leuchtturm: { am: [-0.27, 0.245, -1], sonne: [0.74, 1.02, 1.72], himmel: [0.135, 0.215, 0.50], boden: [0.045, 0.10, 0.17], rand: [1.0, 1.7, 3.1], warm: [0.125, 0.225, 0.40], kalt: [0.018, 0.045, 0.110] },
  traummond: { am: [-0.42, 0.40, -1], sonne: [2.15, 2.05, 1.90], himmel: [0.105, 0.120, 0.170], boden: [0.070, 0.068, 0.072], rand: [2.1, 2.1, 2.4], warm: [0.066, 0.062, 0.062], kalt: [0.050, 0.050, 0.056] },
  traeger: { am: [-0.42, 0.40, -1], sonne: [1.75, 1.72, 1.70], himmel: [0.12, 0.17, 0.27], boden: [0.055, 0.11, 0.20], rand: [1.5, 1.9, 2.6], warm: [0.030, 0.050, 0.095], kalt: [0.020, 0.034, 0.070] },
  // Nur der Anfang, danach stellt `stelleTageszeit` in burghimmel.ts alles nach der Uhr
  burgruine: { am: [-0.42, 0.20, -1], sonne: [2.25, 1.62, 1.02], himmel: [0.22, 0.30, 0.52], boden: [0.15, 0.13, 0.11], rand: [2.4, 1.8, 1.2], warm: [0.95, 0.72, 0.48], kalt: [0.30, 0.38, 0.52] },
} as const;

export function stimmeEin(ort: keyof typeof STIMMUNG): void {
  const s = STIMMUNG[ort];
  SONNE_HIMMEL.fromArray(s.am).normalize();
  gemeinsam.uSonnenfarbe.value.fromArray(s.sonne);
  gemeinsam.uHimmelslicht.value.fromArray(s.himmel);
  gemeinsam.uBodenlicht.value.fromArray(s.boden);
  gemeinsam.uRand.value.fromArray(s.rand);
  gemeinsam.uDunstWarm.value.fromArray(s.warm);
  gemeinsam.uDunstKalt.value.fromArray(s.kalt);
  gemeinsam.uOrt.value = ort === 'dachgarten' ? 0 : 1;
  // Trägerschiff knapp unter der Hälfte: graue Schatten, aber ohne Krater
  gemeinsam.uGrau.value = ort === 'traummond' ? 1 : ort === 'traeger' ? 0.49 : ort === 'burgruine' ? 0.3 : 0;
  if (ort !== 'dachgarten' && ort !== 'leuchtturm') gemeinsam.uStrahl.value.z = 0;
}

/** Die Achsen der Schattenkamera. */
const QUER = new Vector3(0, 1, 0).cross(SONNE).normalize(), AUF = SONNE.clone().cross(QUER);

export const EBENE_WELT = 0;
export const EBENE_FIGUR = 1;
export const EBENE_WEICH = 2;
/** Nur im Hauptmenü: was dort vor der Kamerafahrt steht, also die Figur und der Hintergrund als Bild. */
export const EBENE_BUEHNE = 3;

function ziel(groesse: number): WebGLRenderTarget {
  const t = new WebGLRenderTarget(groesse, groesse, { minFilter: NearestFilter, magFilter: NearestFilter });
  const d = new DepthTexture(groesse, groesse, UnsignedIntType);
  d.compareFunction = LessEqualCompare;
  d.minFilter = LinearFilter;
  d.magFilter = LinearFilter;
  t.depthTexture = d;
  return t;
}

const VERSATZ = new Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);

/**
 * Zwei Schattenkarten: Die Arena wird nur einmal gerechnet, die Figur in jedem Bild,
 * aber nur in einem kleinen Ausschnitt. Das spart auf dem Handy sehr viel Zeit.
 */
export class Schatten {
  private readonly fest: WebGLRenderTarget;
  private readonly nah: WebGLRenderTarget;
  private readonly kFest = new OrthographicCamera(-13, 13, 10, -10, 1, 60);
  private readonly kNah = new OrthographicCamera(-1.7, 1.7, 1.7, -1.7, 1, 60);
  private readonly hilf = new Vector3();
  private readonly mitte = new Vector3();
  private readonly material = new MeshBasicMaterial({ colorWrite: false, side: DoubleSide });

  constructor(gross: number, klein: number) {
    this.fest = ziel(gross);
    this.nah = ziel(klein);
    gemeinsam.uSchattenPixel.value.set(1 / gross, 1 / klein);
    gemeinsam.uSchattenFest.value = this.fest.depthTexture;
    gemeinsam.uSchattenNah.value = this.nah.depthTexture;
    this.kFest.layers.set(EBENE_WELT);
    this.kNah.layers.set(EBENE_FIGUR);
  }

  private zeichne(r: WebGLRenderer, szene: Scene, k: OrthographicCamera, z: WebGLRenderTarget, m: Matrix4, mitte: Vector3) {
    k.position.copy(mitte).addScaledVector(SONNE, 30);
    k.lookAt(mitte);
    k.updateMatrixWorld();
    const davor = szene.overrideMaterial;
    szene.overrideMaterial = this.material;
    r.setRenderTarget(z);
    r.clear();
    r.render(szene, k);
    r.setRenderTarget(null);
    szene.overrideMaterial = davor;
    m.copy(VERSATZ).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);
  }

  arena(r: WebGLRenderer, szene: Scene): void {
    this.zeichne(r, szene, this.kFest, this.fest, gemeinsam.uSchattenFestM.value, new Vector3(0, 0.5, 0));
  }

  /**
   * Der Ausschnitt umfasst alle Figuren und wird aus Sicht der Sonne so knapp wie möglich gewählt, sonst werden die Schatten grob und zackig, sobald die Kämpfer weit auseinanderstehen.
   */
  figur(r: WebGLRenderer, szene: Scene, orte: readonly Vector3[]): void {
    const k = this.kNah, mitte = this.mitte.copy(orte[0]!);
    let q0 = 0, q1 = 0, a0 = 0, a1 = 0;
    for (const o of orte) {
      const d = this.hilf.copy(o).sub(orte[0]!), q = d.dot(QUER), a = d.dot(AUF);
      q0 = Math.min(q0, q); q1 = Math.max(q1, q); a0 = Math.min(a0, a); a1 = Math.max(a1, a);
    }
    mitte.addScaledVector(QUER, (q0 + q1) / 2).addScaledVector(AUF, (a0 + a1) / 2);
    const quer = Math.min(9, (q1 - q0) / 2 + 1.7), auf = Math.min(9, (a1 - a0) / 2 + 1.7);
    k.left = -quer; k.right = quer;
    k.bottom = -auf; k.top = auf;
    k.updateProjectionMatrix();
    this.zeichne(r, szene, this.kNah, this.nah, gemeinsam.uSchattenNahM.value, mitte);
  }

  /** Legt beide Karten leer an. Sonst meckert der Grafiktreiber, wenn im Menü schon vor dem ersten Schatten gezeichnet wird. */
  leere(r: WebGLRenderer): void {
    for (const t of [this.fest, this.nah]) { r.setRenderTarget(t); r.clear(); }
    r.setRenderTarget(null);
  }

  weg(): void {
    for (const t of [this.fest, this.nah]) {
      t.depthTexture?.dispose();
      t.dispose();
    }
  }
}
