import {
  AnimationMixer, CircleGeometry, Mesh, ShaderMaterial, ArrayCamera, Color, Group, LinearSRGBColorSpace, NoToneMapping, PerspectiveCamera, Scene, SkinnedMesh, SRGBColorSpace, Vector3, Vector4, WebGLRenderer,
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
import { faerbeUm } from '../bild/kleidung';
import { FARBTON } from '../farben';
import { Kette } from '../bild/kette';
import { weichFuer, Weiches } from '../bild/weich';
import { einstellungen } from '../einstellungen';
import { ohneWirkung, randlicht, Wirkung, type Wirkungswahl } from './wirkung';
import { PALETTEN, ZWEIFARBIG } from './farbideen';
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
    const weiches = art === 'kai' ? null : new Weiches(knochen, weichFuer(art, (n) => knochen.has(n)));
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
    const kamera = new PerspectiveCamera(16, 1, 0.5, 200);
    kamera.viewport = new Vector4();
    const f = { gruppe, weiches, kette, mixer, akt, kamera, netze, plaetze, feld: { x: 0, y: 0, b: 1, h: 1 } };
    this.alle.push(f);
    return f;
  }

  /** Zieht die eine große Figur um, Ausschnitt und Zoom bleiben. */
  ziehAn(w: Wahl): void { const f = this.alle[0]; if (f && this.sichtbar === 1) this.zeige([w], [f.feld]); }

  /** Jede Wahl bekommt ein Feld. */
  zeige(wahlen: Wahl[], felder: Feld[]): void {
    // Dreht jemand das Handy schon beim Laden, ist noch keine Figur da
    if (!this.vorlage) return;
    this.sichtbar = wahlen.length;
    wahlen.forEach((w, i) => {
      const f = this.figur(i);
      f.feld = felder[i]!; if (f.weiches) { f.weiches.haube = !!w.Kopfschmuck && w.Kopfschmuck !== 'A' && this.s.figur !== 'sojina'; f.weiches.gepaeck = (w.Ruecken && w.Ruecken !== 'A' ? w.Ruecken : '') + (this.s.figur === 'tilda' && (w.Waffe === 'J' || w.Waffe === 'K') ? 'w' : ''); }
      const idee = /^idee(\d)$/.exec(w.Farbe ?? '');
      (idee ? PALETTEN[this.s.figur]?.[Number(idee[1])] : this.s.figurweise?.farben[w.Farbe!])?.forEach((q, j) => f.plaetze[j]!.set(q));
      for (const n of f.netze) {
        const teil = this.teile.find((t) => n.name.startsWith(`${t}_`));
        n.visible = !teil || n.name === `${teil}_${w[teil]}`;
        if (n.visible && !this.s.figurweise && w.Farbe) this.faerbe(n as SkinnedMesh, w.Farbe);
      }
    });
    this.alle.forEach((f, i) => { f.gruppe.visible = i < this.sichtbar; });
    this.vielfach.cameras = this.alle.slice(0, this.sichtbar).map((f) => f.kamera);
    this.passeAn();
  }

  /** Farbdesign aus dem Spiel. Neue Kleidung kennt das Spiel noch nicht, sie bekommt den Farbton auf alles, was nicht Leder, Metall oder Weiß ist. */
  private faerbe(n: SkinnedMesh, b: string): void {
    const u = n.userData as { grund?: SkinnedMesh['geometry']; farbe?: string };
    if ((u.farbe ?? 'A') === b) return;
    if (n.geometry !== (u.grund ??= n.geometry)) n.geometry.dispose();
    n.geometry = u.grund;
    u.farbe = b;
    const paar = b.startsWith('idee') ? ZWEIFARBIG[this.s.figur]?.[Number(b[4])] : undefined;
    if (paar) { this.zweifarbig(n, paar); return; }
    const art = 'ABCDEFGH'.indexOf(b);
    if (art < 1) return;
    faerbeUm(n, this.s.figur, art, FARBTON[art]);
    if (!/^(Kopfschmuck|Oberteil|Unterteil|Schuhe)_[^A]/.test(n.name)) return;
    const f = n.geometry.getAttribute('color'), alt = u.grund.getAttribute('color'), c = new Color(), h = { h: 0, s: 0, l: 0 };
    for (let i = 0; i < f.count; i++) {
      c.setRGB(alt.getX(i), alt.getY(i), alt.getZ(i)).getHSL(h, SRGBColorSpace);
      if (h.s < 0.22 || (h.h > 0.016 && h.h < 0.1)) continue;
      c.setHSL(FARBTON[art]!, Math.min(0.85, h.s) * (n.name.startsWith('Unterteil') ? 0.5 : 1), h.l, SRGBColorSpace);   // unten ruhiger, sonst ist alles eine Farbe
      f.setXYZ(i, c.r, c.g, c.b);
    }
  }

  /** Farbvorschlag: oben die erste, unten die zweite Farbe. Licht und Schatten im Stoff bleiben erhalten. */
  private zweifarbig(n: SkinnedMesh, [oben, unten]: readonly [string, string]): void {
    const unterm = /^(Unterteil|Schuhe)_/.test(n.name);
    if (!unterm && !/^(Kopfschmuck|Oberteil)_/.test(n.name)) return;
    n.geometry = n.geometry.clone();
    const f = n.geometry.getAttribute('color').clone(), c = new Color(), h = { h: 0, s: 0, l: 0 }, ziel = new Color(unterm ? unten : oben).getHSL({ h: 0, s: 0, l: 0 }, SRGBColorSpace);
    // Haut, Leder, Metall und Weiß bleiben, dazu alles, was an der Haut sitzt
    const stoff: [number, number][] = [];
    for (let i = 0; i < f.count; i++) {
      c.setRGB(f.getX(i), f.getY(i), f.getZ(i)).getHSL(h, SRGBColorSpace);
      if (h.s >= 0.22 && h.l < 0.8 && !(h.h > 0.016 && h.h < (this.s.figur === 'onno' ? 0.078 : 0.1))) stoff.push([i, h.l]);
    }
    const mittel = stoff.reduce((a, [, l]) => a + l, 0) / Math.max(1, stoff.length);
    for (const [i, l] of stoff) { c.setHSL(ziel.h, ziel.s, Math.min(0.93, (ziel.l * l) / mittel), SRGBColorSpace); f.setXYZ(i, c.r, c.g, c.b); }
    n.geometry.setAttribute('color', f);
  }

  /** Licht und Teilchen der ersten Figur. `zeig` lässt einen Treffer aufblitzen. */
  wirke(w: Wirkungswahl, zeig = false): void {
    this.wahl = { ...w };
    const m = (this.alle[0]?.netze[0] as SkinnedMesh | undefined)?.material as ShaderMaterial | undefined;
    if (m) randlicht(w, this.s.figurweise ? KANTE_GANZ : KANTE, m.uniforms.uKante!.value as Color);
    if (zeig) this.wirkung.treffer(w.treffer!, 0, this.hoehe(), einstellungen.ruhig);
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
    druck.schritt(dt);
    this.wirkung.schritt(dt, this.wahl, 0, this.hoehe());
    const ziel = new Vector3();
    for (const f of this.alle.slice(0, this.sichtbar)) {
      f.mixer.update(dt);
      f.gruppe.rotation.y = this.winkel + (z?.blick ?? 0) * (1 - t);
      f.gruppe.updateMatrixWorld(true);
      // Beim Rennen auf der Stelle kommt der Fahrtwind von vorn
      const fahrt = this.bewegung === 'rennen' ? 7 : 0;
      f.weiches?.schritt(dt, this.zeit, this.wind.set(-Math.sin(this.winkel) * fahrt + 0.4, 0, -Math.cos(this.winkel) * fahrt));
      f.kette?.schritt(dt, 0, 0, 0.3);
      const k = f.kamera, gr = this.s.gross;
      const ganz = z?.hoch ?? this.s.ganz ?? 2.5, mitte = z?.mitte ?? this.s.mitte ?? 1.02, voll = z?.breit ?? ganz * 0.6, hoch = ganz + (0.92 * gr - ganz) * t;      // sichtbare Höhe in Metern
      const breit = voll + (0.80 * gr - voll) * t;
      const frei = 1 - (f.feld.unten ?? 0) / f.feld.h;
      const sicht = Math.max(hoch / frei, breit / k.aspect);
      const weit = sicht / 2 / Math.tan((k.fov * Math.PI) / 360);
      // Hohe schmale Felder: Kopf etwas nach oben rücken
      ziel.set(f.gruppe.position.x, mitte + (1.54 + this.s.kopf - mitte) * t - (sicht * (1 - frei)) / 2 - Math.max(0, sicht * frei - hoch) * 0.22 * t, 0);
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
