import {
  AnimationMixer, CircleGeometry, Mesh, ShaderMaterial, ArrayCamera, Color, Raycaster, Vector2, Group, LinearSRGBColorSpace, NoToneMapping, PerspectiveCamera, Scene, SkinnedMesh, Vector3, Vector4, WebGLRenderer,
  type AnimationAction, type AnimationClip, type Bone, type Object3D,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { Himmel, ladeWolken } from '../bild/himmel';
import { gemeinsam, Schatten } from '../bild/licht';
import { gemaelde } from '../bild/material';
import { Nachbearbeitung } from '../bild/nachbearbeitung';
import { pinselstruktur } from '../bild/pinsel';
import { GUETE, schaetze } from '../bild/qualitaet';
import { druck } from '../bild/druck';
import { AUSSEHEN } from '../bild/figur';
import { streiche } from '../bild/anstrich';
import { trageweise, zeigt } from './anprobe';
import { Gesichtsnetz } from '../bild/gesichtsnetz';
import { Kette } from '../bild/kette';
import { weichFuer, Weiches } from '../bild/weich';
import { ohneWirkung, randlicht, Wirkung, type Wirkungswahl } from './wirkung';
import { PALETTEN } from './farbideen';
import type { Sammlung, Zug } from './sammlung';

export type Wahl = Record<string, string>;
/** Ohne Auswahl leuchtet der Rand so wie bisher. */
const KANTE = new Color(0.75, 0.5, 0.75), KANTE_GANZ = new Color(0.62, 0.55, 0.85);
/** Rechteck in CSS-Pixeln, von oben links gemessen. */
export interface Feld { x: number; y: number; b: number; h: number; /** So viel ist unten von Knöpfen verdeckt. */ unten?: number }
export const KOPFZUEGE = [['stehen', 'Stehen'], ['rennen', 'Rennen'], ['sieg', 'Jubeln']] as const;

interface Figur { gruppe: Group; weiches: Weiches | null; kette: Kette | null; mixer: AnimationMixer; akt: Map<string, AnimationAction>; kamera: PerspectiveCamera; netze: Object3D[]; plaetze: Color[]; feld: Feld }

const ABSTAND = 40;
const ABENDLICHT = { uSonnenfarbe: new Color(2.55, 1.16, 0.42), uHimmelslicht: new Color(0.115, 0.19, 0.55), uBodenlicht: new Color(0.2, 0.075, 0.15) };
const TAGESLICHT = { uSonnenfarbe: new Color(1.15, 1.08, 0.98), uHimmelslicht: new Color(0.5, 0.56, 0.68), uBodenlicht: new Color(0.34, 0.27, 0.25) };

/** Zeigt eine oder mehrere Figuren in eigenen Bildfeldern, mit Licht und Farben aus dem Spiel. */
export class Buehne {
  private readonly r: WebGLRenderer;
  private readonly szene = new Scene();
  private readonly nach: Nachbearbeitung;
  private readonly guete = { ...GUETE[schaetze()], strahlen: 0, glanzStufen: 3 };
  private readonly vielfach = new ArrayCamera([]);
  private readonly alle: Figur[] = [];
  private himmel!: Himmel;
  private vorlage?: Object3D;
  private clips: AnimationClip[] = [];
  private teile: string[] = [];
  private s!: Sammlung;
  private seite = 1;
  private bewegung = 'stehen';
  private sichtbar = 0;
  private angezogen: Wahl = {};
  private zeit = 0;
  private readonly wind = new Vector3();
  private naehe = 1;
  private bildfeld: Zug | null = null;
  private readonly wirkung = new Wirkung();
  private wahl = ohneWirkung();
  /** Drehung und Kopfnähe (1 = nur der Kopf, 0 = ganze Figur). */
  winkel = 0.45;
  neigung = 0.04;
  nah = 1;
  /** Gesichtseditor: eine Stelle am Kopf (in Ruhehaltung) und wie viele Meter davon zu sehen sind. Die Kamera gleitet hin. */
  fokus: { ort: readonly [number, number, number]; hoch: number } | null = null;
  private ruhig = false;
  private blick: { ort: [number, number, number]; hoch: number } | null = null;

  constructor(private readonly flaeche: HTMLCanvasElement) {
    this.r = new WebGLRenderer({ canvas: flaeche, antialias: false, alpha: false, stencil: false });
    this.r.toneMapping = NoToneMapping;
    this.r.outputColorSpace = LinearSRGBColorSpace;
    this.r.autoClear = false;
    this.r.setPixelRatio(1);
    this.nach = new Nachbearbeitung(this.r);
  }

  async lade(s: Sammlung): Promise<void> {
    this.s = s;
    if (s.figurweise) { this.bildfeld = { ...s.figurweise.zuege[0]! }; this.nah = this.naehe = 0; }
    const pfad = import.meta.env.BASE_URL;
    const lader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const [wolken, m] = await Promise.all([ladeWolken(`${pfad}wolken.webp`), lader.loadAsync(pfad + s.modell)]);
    this.teile = s.teile.map((t) => t.netz);
    const vorlage = m.scene;
    this.clips = m.animations;
    gemeinsam.uPinsel.value = pinselstruktur();
    this.himmel = new Himmel(wolken);
    this.himmel.netz.layers.enableAll();
    this.wirkung.teilchen.netz.layers.enableAll();
    this.szene.add(this.himmel.netz, this.wirkung.teilchen.netz);
    new Schatten(16, 16).arena(this.r, new Scene());   // leere Schattenkarte: nichts verdeckt die Sonne
    const material = gemaelde('figur', 1, { uKante: { value: KANTE.clone() } });
    vorlage.traverse((o) => {
      if (o instanceof SkinnedMesh) { o.material = material; o.frustumCulled = false; }
    });
    this.vorlage = vorlage;
  }

  private figur(i: number): Figur {
    const da = this.alle[i];
    if (da) return da;
    const innen = clone(this.vorlage!);
    const gruppe = new Group();
    gruppe.position.x = i * ABSTAND;
    gruppe.add(innen);
    this.szene.add(gruppe);
    if (this.s.figurweise) {
      // Heller Kreis am Boden mit Schatten: so sieht man, ob er steht, rutscht oder fliegt
      const boden = new Mesh(new CircleGeometry(1.5, 48), new ShaderMaterial({ transparent: true, depthWrite: false,
        vertexShader: 'varying vec2 v; void main() { v = position.xy / 1.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'varying vec2 v; void main() { float r = length(v), a = 0.62 * smoothstep(0.62, 0.0, r); float ring = smoothstep(0.03, 0.0, abs(r - 0.93)); gl_FragColor = vec4(mix(vec3(0.03, 0.015, 0.07), vec3(1.3, 0.8, 0.35), ring), a + ring * 0.7); }' }));
      boden.rotation.x = -Math.PI / 2;
      gruppe.add(boden);
    }
    const knochen = new Map<string, Bone>();
    innen.traverse((o) => { if ((o as Bone).isBone) knochen.set(o.name, o as Bone); });
    const art = this.s.figur, ganz = this.s.figurweise;
    const weiches = new Weiches(knochen, weichFuer(art, (n) => knochen.has(n)));
    const kt = art === 'kai' || art === 'sojina' ? undefined : AUSSEHEN[art].kette, k = (n: string) => knochen.get(n)!;
    const kette = kt ? new Kette(kt.glieder.map(k), kt.ende, kt.dick, kt.koerper.map(([n, r]) => ({ knochen: k(n), r })), gruppe) : null;
    const mixer = new AnimationMixer(innen);
    const akt = new Map(this.clips.map((c) => [c.name, mixer.clipAction(c)]));
    akt.get(this.bewegung)?.play();
    const netze: Object3D[] = [];
    innen.traverse((o) => { if (o instanceof SkinnedMesh) netze.push(o); });
    // Jede Figur braucht ihren eigenen Anstrich
    const plaetze = Array.from({ length: 12 }, () => new Color());
    if (ganz) {
      const m = gemaelde('figur', 1, { uKante: { value: KANTE_GANZ.clone() }, uPlaetze: { value: plaetze } });
      m.defines.FARBPLAETZE = 12;
      for (const n of netze) (n as SkinnedMesh).material = m;
    }
    const kamera = new PerspectiveCamera(16, 1, 0.15, 200);
    kamera.viewport = new Vector4();
    const f = { gruppe, weiches, kette, mixer, akt, kamera, netze, plaetze, feld: { x: 0, y: 0, b: 1, h: 1 } };
    this.alle.push(f);
    return f;
  }

  /** Die Netze der großen Figur zum Verformen, erst nach `zeige`. */
  gesicht(): Gesichtsnetz {
    const f = this.alle[0]!, knochen = new Map<string, Bone>();
    f.gruppe.traverse((o) => { if ((o as Bone).isBone) knochen.set(o.name, o as Bone); });
    return new Gesichtsnetz(this.s.figur, f.netze as SkinnedMesh[], knochen, this.vorlage!);
  }
  /** Was liegt unter diesem Punkt des Bildes? */
  triff(x: number, y: number): { netz: SkinnedMesh; punkt: number } | null {
    const f = this.alle[0];
    if (!f) return null;
    const strahl = new Raycaster();
    strahl.setFromCamera(new Vector2(((x - f.feld.x) / f.feld.b) * 2 - 1, 1 - ((y - f.feld.y) / f.feld.h) * 2), f.kamera);
    const t = strahl.intersectObjects(f.netze.filter((n) => n.visible), false)[0];
    return t?.face ? { netz: t.object as SkinnedMesh, punkt: t.face.a } : null;
  }

  /** Zieht die eine große Figur um, Ausschnitt und Zoom bleiben. */
  ziehAn(w: Wahl): void { const f = this.alle[0]; if (f && this.sichtbar === 1) this.zeige([w], [f.feld]); }

  /** Jede Wahl bekommt ein Feld. */
  zeige(wahlen: Wahl[], felder: Feld[]): void {
    // Dreht jemand das Handy schon beim Laden, ist noch keine Figur da
    if (!this.vorlage) return;
    this.sichtbar = wahlen.length;
    this.angezogen = wahlen[0]!;
    wahlen.forEach((w, i) => {
      const f = this.figur(i);
      f.feld = felder[i]!; if (f.weiches) { Object.assign(f.weiches, trageweise(this.s.figur, w)); }
      const idee = /^idee(\d)$/.exec(w.Farbe ?? '');
      (idee ? PALETTEN[this.s.figur]?.[Number(idee[1])] : this.s.figurweise?.farben[w.Farbe!])?.forEach((q, j) => f.plaetze[j]!.set(q));
      for (const n of f.netze) {
        n.visible = zeigt(this.s.figur, w, this.teile, n.name);
        if (n.visible && !this.s.figurweise && w.Farbe) this.faerbe(n as SkinnedMesh, w.Farbe);
      }
    });
    this.alle.forEach((f, i) => { f.gruppe.visible = i < this.sichtbar; });
    this.vielfach.cameras = this.alle.slice(0, this.sichtbar).map((f) => f.kamera);
    this.passeAn();
  }

  /** Farbdesign aus dem Spiel oder ein Farbvorschlag. */
  private faerbe(n: SkinnedMesh, b: string): void {
    const u = n.userData as { grund?: SkinnedMesh['geometry']; farbe?: string };
    if ((u.farbe ?? 'A') === b) return;
    if (n.geometry !== (u.grund ??= n.geometry)) n.geometry.dispose();
    n.geometry = u.grund;
    u.farbe = b;
    streiche(n, this.s.figur, b);
  }

  /** Kleines Bild vom Oberkörper für die Liste der Skins. */
  foto(w: Wahl): string {
    const f = this.figur(0), vorher = { feld: f.feld, nah: this.nah, naehe: this.naehe, winkel: this.winkel, neigung: this.neigung, wahl: this.angezogen, sichtbar: this.sichtbar };
    const seite = Math.min(this.flaeche.clientWidth, this.flaeche.clientHeight), dpr = this.flaeche.width / this.flaeche.clientWidth, c = document.createElement('canvas');
    this.nah = this.naehe = 0.6; this.winkel = 0.35; this.neigung = 0.04;
    this.zeige([w], [{ x: 0, y: 0, b: seite, h: seite }]);
    this.zeichne(0.001);
    c.width = c.height = 176;
    c.getContext('2d')!.drawImage(this.flaeche, 0, 0, seite * dpr, seite * dpr, 0, 0, 176, 176);
    Object.assign(this, { nah: vorher.nah, naehe: vorher.naehe, winkel: vorher.winkel, neigung: vorher.neigung });
    if (vorher.sichtbar === 1) this.zeige([vorher.wahl], [vorher.feld]);
    this.zeichne(0.001);
    return c.toDataURL('image/webp', 0.82);
  }

  /** Kleines Bild einer Stelle am Kopf, ohne die Ansicht zu verändern. */
  aufnahme(fokus: NonNullable<Buehne['fokus']>, winkel: number, gross: number): string {
    const feld = this.alle[0]!.feld, vor = { fokus: this.fokus, blick: this.blick, winkel: this.winkel, neigung: this.neigung, ruhig: this.ruhig }, seite = Math.min(this.flaeche.clientWidth, this.flaeche.clientHeight), dpr = this.flaeche.width / this.flaeche.clientWidth, c = document.createElement('canvas');
    this.ruhig = true; this.fokus = fokus; this.blick = null; this.winkel = winkel; this.neigung = 0.04;
    this.lege([{ x: 0, y: 0, b: seite, h: seite }]); this.zeichne(0.0001);
    c.width = c.height = gross; c.getContext('2d')!.drawImage(this.flaeche, 0, 0, seite * dpr, seite * dpr, 0, 0, gross, gross);
    Object.assign(this, vor);
    this.lege([feld]); this.zeichne(0.0001);
    return c.toDataURL('image/webp', 0.82);
  }

  /** Bild eines einzelnen Teils für die Auswahl, erzeugt von `werkzeuge/teilebilder.mjs`. Der Ausschnitt richtet sich nach der Größe des Teils, `rand` lässt Platz drumherum, `blickhoehe` sagt, welche Stelle in die Mitte kommt (0 oben). */
  teilbild(w: Wahl, netz: string, winkel: number, rand: number, blickhoehe = 0.5): string {
    const seite = Math.min(this.flaeche.clientWidth, this.flaeche.clientHeight), dpr = this.flaeche.width / this.flaeche.clientWidth, c = document.createElement('canvas');
    this.nah = this.naehe = 0; this.winkel = winkel; this.neigung = 0.04;
    this.zeige([w], [{ x: 0, y: 0, b: seite, h: seite }]);
    for (let i = 0; i < 40; i++) this.zeichne(0.02);
    const f = this.alle[0]!, n = f.netze.find((x) => x.name === netz) as SkinnedMesh | undefined, r = [seite, seite, 0, 0], v = new Vector3();
    if (n) for (let i = 0, P = n.geometry.getAttribute('position'); i < P.count; i += 3) {
      n.getVertexPosition(i, v).applyMatrix4(n.matrixWorld).project(f.kamera);
      const x = (v.x * 0.5 + 0.5) * seite, y = (0.5 - v.y * 0.5) * seite;
      r[0] = Math.min(r[0]!, x); r[1] = Math.min(r[1]!, y); r[2] = Math.max(r[2]!, x); r[3] = Math.max(r[3]!, y);
    }
    const da = r[2]! > r[0]!, weit = da ? Math.max(r[2]! - r[0]!, r[3]! - r[1]!) * rand : seite, mal = Math.min(7, Math.max(1, seite / weit)), g = seite * mal;
    const mitte = (u: number, o: number) => Math.min(0, Math.max(seite - g, seite / 2 - (da ? (u + o) / 2 : seite / 2) * mal));
    this.zeige([w], [{ x: mitte(r[0]!, r[2]!), y: mitte(r[1]!, r[1]! + (r[3]! - r[1]!) * 2 * blickhoehe), b: g, h: g }]);
    f.mixer.setTime(0.1);          // Augen offen, nicht mitten im Blinzeln
    this.zeichne(0.001);
    c.width = c.height = 160;
    c.getContext('2d')!.drawImage(this.flaeche, 0, 0, seite * dpr, seite * dpr, 0, 0, 160, 160);
    return c.toDataURL('image/webp', 0.8);
  }

  /** Licht und Teilchen der ersten Figur. */
  wirke(w: Wirkungswahl): void {
    this.wahl = { ...w };
    const m = (this.alle[0]?.netze[0] as SkinnedMesh | undefined)?.material as ShaderMaterial | undefined;
    if (m) randlicht(w, this.s.figurweise ? KANTE_GANZ : KANTE, m.uniforms.uKante!.value as Color);
  }
  private hoehe(): number { return (this.s.mitte ?? 1.02) * 1.75; }

  /** Neue Lage der Bildfelder, etwa beim Hineinzoomen. */
  lege(felder: Feld[]): void {
    felder.forEach((q, i) => { const f = this.alle[i]; if (f) f.feld = q; });
    this.passeAn();
  }

  passeAn(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, this.guete.aufloesung);
    const b = Math.max(2, Math.round(this.flaeche.clientWidth * dpr));
    const h = Math.max(2, Math.round(this.flaeche.clientHeight * dpr));
    if (this.flaeche.width !== b || this.flaeche.height !== h || !this.zeit) {
      this.r.setSize(b, h, false);
      this.nach.groesse(b, h, this.guete);
    }
    for (const f of this.alle) {
      const { x, y, b: fb, h: fh } = f.feld;
      f.kamera.viewport!.set(Math.round(x * dpr), Math.round(h - (y + fh) * dpr), Math.round(fb * dpr), Math.round(fh * dpr));
      f.kamera.aspect = fb / fh;
    }
  }

  /** Eine Druckwelle, abwechselnd von links und von rechts. */
  windstoss(): void {
    this.seite = -this.seite;
    for (const f of this.alle.slice(0, this.sichtbar)) druck.stoss(f.gruppe.position.x + this.seite * 1.3, 1.25, 32, 5);
  }

  /** Ruhehaltung, ganz ohne Bewegung und Wind: Nur so sitzt der Kopf gerade, wenn man ihn formt. */
  halteStill(an: boolean): void {
    this.ruhig = an;
    for (const f of this.alle) {
      f.mixer.stopAllAction();
      if (!an) { f.akt.get(this.bewegung)?.reset().play(); continue; }
      // Auch Haare und Stoff kehren in ihre Ruhelage zurück
      f.gruppe.traverse((o) => { const q = (o as Bone).isBone ? this.vorlage!.getObjectByName(o.name) : undefined; if (q) { o.position.copy(q.position); o.quaternion.copy(q.quaternion); o.scale.copy(q.scale); } });
    }
  }

  bewege(b: string): void {
    if (b === this.bewegung) return;
    for (const f of this.alle) {
      f.akt.get(this.bewegung)?.fadeOut(0.25);
      f.akt.get(b)?.reset().fadeIn(0.25).play();
    }
    this.bewegung = b;
  }

  licht(tag: boolean): void {
    const q = tag ? TAGESLICHT : ABENDLICHT;
    gemeinsam.uSonnenfarbe.value.copy(q.uSonnenfarbe);
    gemeinsam.uHimmelslicht.value.copy(q.uHimmelslicht);
    gemeinsam.uBodenlicht.value.copy(q.uBodenlicht);
  }

  zeichne(dt: number): void {
    this.zeit += dt;
    gemeinsam.uZeit.value = this.zeit;
    this.naehe += (this.nah - this.naehe) * (1 - Math.exp(-dt * 9));
    const t = this.naehe * this.naehe * (3 - 2 * this.naehe);
    this.himmel.schritt(dt, true);
    // Bildausschnitt und Blickwinkel gleiten zur gewählten Bewegung
    const z = this.bildfeld, zu = this.s.figurweise?.zuege.find((q) => q.id === this.bewegung);
    if (z && zu) for (const q of ['blick', 'mitte', 'hoch', 'breit'] as const) z[q] += (zu[q] - z[q]) * (1 - Math.exp(-dt * 7));
    if (!this.fokus) this.blick = null;
    else if (!this.blick) this.blick = { ort: [...this.fokus.ort], hoch: this.fokus.hoch };
    else { const g = 1 - Math.exp(-dt * 8), b = this.blick, q = this.fokus; b.hoch += (q.hoch - b.hoch) * g; for (let i = 0; i < 3; i++) b.ort[i]! += (q.ort[i]! - b.ort[i]!) * g; }
    druck.schritt(dt);
    this.wirkung.schritt(dt, this.wahl, 0, this.hoehe());
    const ziel = new Vector3();
    for (const f of this.alle.slice(0, this.sichtbar)) {
      f.mixer.update(dt);
      f.gruppe.rotation.y = this.winkel + (z?.blick ?? 0) * (1 - t);
      f.gruppe.updateMatrixWorld(true);
      // Beim Rennen auf der Stelle kommt der Fahrtwind von vorn
      const fahrt = this.bewegung === 'rennen' ? 7 : 0;
      if (!this.ruhig) f.weiches?.schritt(dt, this.zeit, this.wind.set(-Math.sin(this.winkel) * fahrt + 0.4, 0, -Math.cos(this.winkel) * fahrt));
      if (!this.ruhig) f.kette?.schritt(dt, 0, () => 0, 0.3);
      const k = f.kamera, gr = this.s.gross;
      const fo = this.blick;
      const ganz = z?.hoch ?? this.s.ganz ?? 2.5, mitte = z?.mitte ?? this.s.mitte ?? 1.02, voll = z?.breit ?? ganz * 0.6, hoch = fo?.hoch ?? ganz + (0.92 * gr - ganz) * t;      // sichtbare Höhe in Metern
      const breit = fo ? fo.hoch * 1.1 : voll + (0.80 * gr - voll) * t;
      const frei = 1 - (f.feld.unten ?? 0) / f.feld.h;
      const sicht = Math.max(hoch / frei, breit / k.aspect);
      const weit = sicht / 2 / Math.tan((k.fov * Math.PI) / 360);
      // Hohe schmale Felder: Kopf etwas nach oben rücken
      ziel.set(f.gruppe.position.x, mitte + (1.54 + this.s.kopf - mitte) * t - (sicht * (1 - frei)) / 2 - Math.max(0, sicht * frei - hoch) * 0.22 * t, 0);
      if (fo) {
        // Die Stelle geht mit, wenn sich der Kopf bewegt
        const jetzt = f.gruppe.getObjectByName('kopf')!, ruhe = this.vorlage!.getObjectByName('kopf')!;
        ziel.set(...fo.ort).applyMatrix4(ruhe.matrixWorld.clone().invert()).applyMatrix4(jetzt.matrixWorld);
        ziel.y -= (sicht * (1 - frei)) / 2; ziel.z = 0;
      }
      k.position.set(ziel.x, ziel.y + Math.sin(this.neigung) * weit, Math.cos(this.neigung) * weit);
      k.lookAt(ziel);
      k.updateProjectionMatrix();
      k.updateMatrixWorld();
    }
    const erste = this.alle[0];
    if (!erste) return;
    this.vielfach.position.copy(erste.kamera.position);
    this.vielfach.projectionMatrix.copy(erste.kamera.projectionMatrix);
    this.nach.zeichne(this.szene, this.vielfach, this.zeit, 0);
  }
}
