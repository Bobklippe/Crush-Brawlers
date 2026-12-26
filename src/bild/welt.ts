import { MathUtils, Mesh, NoToneMapping, LinearSRGBColorSpace, PerspectiveCamera, Scene, Vector3, WebGLRenderer, type BufferGeometry } from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { einstellungen, type Stufe } from '../einstellungen';
import type { Ereignis, Zustand } from '../regeln/spiel';
import { baueArena, type ArenaBild } from './arena';
import { rauch, Teilchensystem, treibgut } from './effekte';
import { Himmel, ladeWolken } from './himmel';
import { EBENE_FIGUR, EBENE_WEICH, EBENE_WELT, gemeinsam, Schatten } from './licht';
import { Nachbearbeitung } from './nachbearbeitung';
import { pinselstruktur } from './pinsel';
import { GUETE, schaetze, Waechter } from './qualitaet';
import { baueStadt } from './stadt';
import { TildaBild } from './tilda';

const STUFEN: Stufe[] = ['niedrig', 'mittel', 'hoch'];

/** Hält alles zusammen, was man sieht. Bekommt nur fertige Zustände aus den Regeln. */
export class Welt {
  stufe: Stufe;
  readonly kamera = new PerspectiveCamera(30, 16 / 9, 0.5, 400);
  private readonly r: WebGLRenderer;
  private readonly szene = new Scene();
  private readonly nach: Nachbearbeitung;
  private readonly waechter: Waechter;
  private schatten!: Schatten;
  private himmel!: Himmel;
  private arena!: ArenaBild;
  private tilda!: TildaBild;
  private teilchen!: Teilchensystem;
  private zeit = 0;
  private schattenAlt = true;
  private ruck = 0;
  private einflug = 0;
  private gestartet = false;
  private readonly blick = new Vector3(0, 2, 0);
  private abstand = 17;
  private dunkel = 0;
  /** Für Prüfbilder: feste Kamera. */
  fest: { auge: Vector3; ziel: Vector3 } | null = null;

  constructor(private readonly flaeche: HTMLCanvasElement) {
    this.r = new WebGLRenderer({ canvas: flaeche, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
    this.r.toneMapping = NoToneMapping;
    this.r.outputColorSpace = LinearSRGBColorSpace;   // Farbraum macht die Nachbearbeitung selbst
    this.r.autoClear = false;
    this.r.setPixelRatio(1);
    this.r.debug.checkShaderErrors = import.meta.env.DEV;
    this.stufe = einstellungen.qualitaet === 'auto' ? schaetze() : einstellungen.qualitaet;
    this.nach = new Nachbearbeitung(this.r);
    this.waechter = new Waechter(() => {
      const i = STUFEN.indexOf(this.stufe);
      if (einstellungen.qualitaet !== 'auto' || i <= 0) return false;
      this.stufe = STUFEN[i - 1]!;
      return true;
    }, () => this.passeAn());
    this.kamera.layers.enable(EBENE_WELT);
    this.kamera.layers.enable(EBENE_FIGUR);
    this.kamera.layers.enable(EBENE_WEICH);
    this.szene.matrixWorldAutoUpdate = true;
  }

  async lade(fortschritt: (t: number) => void): Promise<void> {
    const lader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const pfad = import.meta.env.BASE_URL;
    let fertig = 0;
    const mit = <T>(p: Promise<T>, w: number) => p.then((x) => { fertig += w; fortschritt(fertig); return x; });
    const [wolken, stadt, arena, tilda] = await Promise.all([
      mit(ladeWolken(`${pfad}wolken.webp`), 0.1),
      mit(lader.loadAsync(`${pfad}modelle/stadt.glb`), 0.2),
      mit(lader.loadAsync(`${pfad}modelle/arena.glb`), 0.45),
      mit(lader.loadAsync(`${pfad}modelle/tilda.glb`), 0.2),
    ]);
    const g = GUETE[this.stufe];
    gemeinsam.uPinsel.value = pinselstruktur();
    this.himmel = new Himmel(wolken);
    this.szene.add(this.himmel.netz);
    const teile = new Map<string, BufferGeometry>();
    stadt.scene.traverse((o) => { if (o instanceof Mesh) teile.set(o.name, o.geometry as BufferGeometry); });
    const s = baueStadt(teile, g.stadt);
    s.gruppe.traverse((o) => o.layers.set(EBENE_WEICH));
    this.szene.add(s.gruppe);
    const kamine = [new Vector3(5.65, 3.6, -4.2), new Vector3(0, 2.6, -4.4), ...s.kamine];
    this.szene.add(rauch(kamine.slice(0, this.stufe === 'niedrig' ? 9 : 16), 7));
    this.arena = baueArena(arena.scene, g.schatten);
    this.szene.add(this.arena.gruppe);
    this.teilchen = new Teilchensystem(g.teilchen);
    this.szene.add(this.teilchen.netz, treibgut(Math.round(g.teilchen * 0.42)));
    this.tilda = new TildaBild(tilda.scene, tilda.animations, g.schatten, this.teilchen);
    this.szene.add(this.tilda.gruppe);
    for (const m of [this.himmel.netz, this.teilchen.netz]) m.layers.set(EBENE_WEICH);
    this.szene.traverse((o) => { if (o.renderOrder >= 60) o.layers.set(EBENE_WEICH); });
    this.passeAn();
    fortschritt(1);
  }

  /** Größe, Auflösung und Stufe übernehmen. */
  passeAn(): void {
    const g = GUETE[this.stufe];
    const dpr = Math.min(window.devicePixelRatio || 1, g.aufloesung) * this.waechter.faktor;
    const b = Math.max(2, Math.round(this.flaeche.clientWidth * dpr));
    const h = Math.max(2, Math.round(this.flaeche.clientHeight * dpr));
    this.r.setSize(b, h, false);
    this.nach.groesse(b, h, g);
    this.kamera.aspect = b / h;
    this.schatten?.weg();
    this.schatten = new Schatten(g.schattenFest, g.schattenNah);
    this.schattenAlt = true;
  }

  neueStufe(): void {
    this.stufe = einstellungen.qualitaet === 'auto' ? schaetze() : einstellungen.qualitaet;
    this.waechter.zurueck();
    this.passeAn();
  }

  starte(): void { this.gestartet = true; }

  ereignisse(liste: readonly Ereignis[], z: Zustand): void {
    for (const e of liste) {
      const k = z.kaempfer[e.wer];
      if (!k) continue;
      this.tilda.ereignis(e, k);
      if (e.art === 'landung' && e.hart) {
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.13);
        this.arena.aufscheuchen(k.x / 1000, k.y / 1000);
      }
      if (e.art === 'hinaus') this.dunkel = einstellungen.ruhig ? 0.3 : 1;
    }
  }

  zeichne(dt: number, alt: Zustand, neu: Zustand, a: number, messen = true): void {
    if (messen) this.waechter.bild(dt);
    const t = Math.min(dt, 0.1);
    this.zeit += t;
    gemeinsam.uZeit.value = this.zeit;
    gemeinsam.uWind.value = 0.34 + 0.13 * Math.sin(this.zeit * 0.43) + 0.07 * Math.sin(this.zeit * 1.1);
    this.himmel.schritt(t, einstellungen.ruhig);
    this.arena.schritt(t, this.zeit);
    const ka = alt.kaempfer[0]!, kn = neu.kaempfer[0]!;
    this.tilda.schritt(t, this.zeit, ka, kn, a);
    this.teilchen.schritt(t);
    this.fuehreKamera(t, kn.vx * 0.06);
    this.dunkel *= Math.exp(-t * 5);

    this.szene.updateMatrixWorld();
    if (this.schattenAlt) {
      this.schatten.arena(this.r, this.szene);
      this.schattenAlt = false;
    }
    this.schatten.figur(this.r, this.szene, this.tilda.mitte);
    this.nach.zeichne(this.szene, this.kamera, this.zeit, this.dunkel);
  }

  private fuehreKamera(dt: number, vx: number): void {
    const k = this.kamera;
    if (this.fest) {
      k.position.copy(this.fest.auge);
      k.lookAt(this.fest.ziel);
      k.updateProjectionMatrix();
      return;
    }
    const p = this.tilda.mitte;
    const schmal = MathUtils.clamp(1.78 / k.aspect, 0.8, 1.7);
    const rand = Math.max(0, Math.abs(p.x) - 7) * 0.35 + Math.max(0, -p.y) * 0.6 + Math.max(0, p.y - 5) * 0.35;
    const zielAbstand = (15.4 + rand) * schmal;
    this.abstand = MathUtils.damp(this.abstand, zielAbstand, 2.4, dt);
    this.blick.x = MathUtils.damp(this.blick.x, MathUtils.clamp(p.x * 0.66 + vx * 0.10, -13, 13), 3.4, dt);
    this.blick.y = MathUtils.damp(this.blick.y, MathUtils.clamp(2.75 + (p.y - 0.95) * 0.50, -6, 12), 3.6, dt);
    // Egal wie schnell sie fällt: Die Figur bleibt immer im Bild
    const hh = Math.tan(MathUtils.degToRad(k.fov / 2)) * this.abstand;
    const luftY = Math.max(0.5, hh - 1.9), luftX = Math.max(0.5, hh * k.aspect - 1.6);
    this.blick.y = MathUtils.clamp(this.blick.y, p.y - luftY, p.y + luftY);
    this.blick.x = MathUtils.clamp(this.blick.x, p.x - luftX, p.x + luftX);
    if (this.gestartet) this.einflug = Math.min(1, this.einflug + dt / 1.9);
    const e = 1 - (1 - this.einflug) ** 3;
    const s = this.zeit;
    // Titelbild: langsam schwebend, näher und tiefer, mit viel Himmel
    const tx = -3.6 + Math.sin(s * 0.16) * 1.5, ty = 1.1 + Math.sin(s * 0.21) * 0.25;
    const nx = this.blick.x + Math.sin(s * 0.31) * 0.12, ny = this.blick.y + 0.75 + Math.sin(s * 0.43) * 0.06;
    this.ruck *= Math.exp(-dt * 11);
    const rx = Math.sin(s * 91) * this.ruck, ry = Math.cos(s * 77) * this.ruck;
    k.position.set(MathUtils.lerp(tx, nx, e) + rx, MathUtils.lerp(ty, ny, e) + ry, MathUtils.lerp(11.5 * schmal, this.abstand, e));
    k.lookAt(MathUtils.lerp(-0.2, this.blick.x, e) + rx * 0.6, MathUtils.lerp(3.0, this.blick.y, e) + ry * 0.6, 0);
    k.updateProjectionMatrix();
  }

  /** Nur für Prüfungen: Zeichenaufrufe und Dreiecke des letzten Bildes. */
  info(): { stufe: Stufe; faktor: number; aufrufe: number; dreiecke: number; pixel: [number, number] } {
    return { stufe: this.stufe, faktor: this.waechter.faktor, aufrufe: this.r.info.render.calls, dreiecke: this.r.info.render.triangles, pixel: [this.flaeche.width, this.flaeche.height] };
  }

  get himmelbild(): Himmel { return this.himmel; }
  get zeichner(): WebGLRenderer { return this.r; }
}
