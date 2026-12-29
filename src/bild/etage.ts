/**
 * Die oberen Etagen: Blumengondeln und Heißluftballon, Rettungsboote und Turmsteg, das große Mobile, Lastdrohnen und Andockplattform.
 * Wo sie sind und wer darauf steht, sagen allein die Regeln (`src/regeln/etage.ts`). Die Modelle kommen aus `blender/etagen.py`.
 */
import { BoxGeometry, BufferAttribute, type BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Group, MathUtils, Mesh, type ShaderMaterial, Vector3 } from 'three';
import type { ArenaName } from '../regeln/arena';
import { type Ort, orte, WARNT } from '../regeln/etage';
import type { Zustand } from '../regeln/spiel';
import { Form, type Teilchensystem } from './effekte';
import { EBENE_WEICH } from './licht';
import { gemaelde } from './material';

/** Welche Modelle zu welchem Ort gehören, in derselben Reihenfolge wie in den Regeln. */
const MODELLE: Record<ArenaName, readonly string[]> = {
  dachgarten: ['gondel', 'gondel', 'ballon'], leuchtturm: ['boot', 'boot', 'steg'], traummond: ['wolke', 'stern', 'flieger', 'sichel'], traeger: ['drohne', 'drohne', 'dock'], burgruine: ['stein', 'stein', 'turmstueck'],
};
/** So stark neigt sich ein Teil unter dem Gewicht und so tief sinkt es ein. */
const WEICH: Record<string, readonly [number, number]> = {
  gondel: [0.035, 0.05], ballon: [0.03, 0.09], boot: [0.04, 0.05], steg: [0, 0.02], wolke: [0.05, 0.08], stern: [0.05, 0.08], flieger: [0.05, 0.08], sichel: [0.05, 0.07], drohne: [0.03, 0.09], dock: [0.012, 0.05], stein: [0.03, 0.07], turmstueck: [0.015, 0.06],
};
const KRAN = 14.2, TRAGSEIL = 9.42, DUESEN = [[-1.62, 0.35], [1.62, 0.35], [-1.62, -0.75], [1.62, -0.75]] as const;
const SCHUB = new Color(0.25, 1.3, 1.5), GLUT = new Color(2.4, 1.0, 0.25);

interface Teil { gruppe: Group; name: string; stoff: ShaderMaterial; neigt: number; sinkt: number; tief: number; vx: number; huelle: Mesh | null; seile: Mesh[] }

function einfarbig(g: BufferGeometry, r: number, gr: number, b: number): BufferGeometry {
  const n = g.getAttribute('position').count;
  g.setAttribute('color', new Float32BufferAttribute(Array.from({ length: n }, () => [r, gr, b]).flat(), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2).map((_, i) => (i % 2 ? 0 : 1)), 2));
  return g;
}

export class EtagenBild {
  readonly gruppe = new Group();
  private readonly je = new Map<ArenaName, { gruppe: Group; teile: Teil[] }>();
  private modelle: Map<string, BufferGeometry> | null = null;
  private pufft = 0;

  constructor(private readonly guete: number, private readonly teilchen: Teilchensystem) {}

  moebliere(teile: Map<string, BufferGeometry>): void {
    this.modelle = teile;
    for (const { gruppe } of this.je.values()) this.gruppe.remove(gruppe);
    this.je.clear();
  }

  zeige(ort: ArenaName): void {
    if (!this.je.has(ort)) this.baue(ort);
    for (const [name, { gruppe }] of this.je) gruppe.visible = name === ort;
  }

  private baue(ort: ArenaName): void {
    const alles = new Group(), fest = gemaelde('fest', this.guete), m = this.modelle;
    const netz = (g: BufferGeometry | undefined, s: ShaderMaterial, wo: Group) => {
      const n = new Mesh(g ?? einfarbig(new BoxGeometry(2, 0.2, 1.6).translate(0, -0.1, 0), 0.3, 0.2, 0.12), s);
      n.layers.set(EBENE_WEICH);
      wo.add(n);
      return n;
    };
    const teile = MODELLE[ort].map((name): Teil => {
      const gruppe = new Group(), stoff = gemaelde('fest', this.guete), t: Teil = { gruppe, name, stoff, neigt: 0, sinkt: 0, tief: 0, vx: 0, huelle: null, seile: [] };
      netz(m?.get(name), stoff, gruppe);
      if (m && name === 'ballon') t.huelle = netz(m.get('huelle'), stoff, gruppe);
      if (name === 'boot') for (const s of [-1, 1]) {
        const r = netz(einfarbig(new CylinderGeometry(0.028, 0.028, 1, 6).translate(0, 0.5, 0), 0.42, 0.31, 0.17), fest, alles);
        r.userData.seite = s;
        t.seile.push(r);
      }
      alles.add(gruppe);
      return t;
    });
    if (ort === 'dachgarten') {
      const seil = netz(einfarbig(new CylinderGeometry(0.035, 0.035, 60, 6).rotateZ(Math.PI / 2), 0.035, 0.04, 0.055), fest, alles);
      seil.position.set(0, TRAGSEIL, -1.45);
    }
    if (ort === 'leuchtturm' && m) netz(m.get('kran'), fest, alles).position.set(0, KRAN, 0);
    this.gruppe.add(alles);
    this.je.set(ort, { gruppe: alles, teile });
  }

  schritt(dt: number, z: Zustand, a: number, ort: ArenaName, zeit: number): void {
    const da = this.je.get(ort);
    if (!da) return;
    const jetzt = orte(ort, z.schritt), davor = orte(ort, z.schritt - 1), nahe = 1 - Math.exp(-dt * 7);
    this.pufft -= dt;
    da.teile.forEach((t, i) => {
      const o = jetzt[i]!, v = davor[i]!, misch = (w: 'x' | 'y' | 'z') => (Math.abs(o[w] - v[w]) > 2000 ? o[w] : v[w] + (o[w] - v[w]) * a) / 1000;
      const x = misch('x'), y = misch('y'), tief = misch('z'), [neigt, sinkt] = WEICH[t.name]!;
      let last = 0, seite = 0, verdeckt = false;
      for (const k of z.kaempfer) {
        if (k.leben <= 0) continue;
        const dx = (k.x - o.x) / o.halb;
        if (Math.abs(dx) > 1.25 || o.z !== 0) continue;
        if (k.boden >= 0 && Math.abs(k.y - o.y) < 60) { last++; seite += dx; }
        else if (k.y < o.y - 80 && k.y > o.y - 2500) verdeckt = true;
      }
      t.neigt += (MathUtils.clamp(-seite, -1.5, 1.5) * neigt - t.neigt) * nahe;
      t.sinkt += (Math.min(last, 2) * sinkt - t.sinkt) * nahe;
      // Wer darunter kämpft, soll nie hinter dem Teil verschwinden
      t.tief += ((verdeckt && !last ? -1.35 : 0) - t.tief) * (1 - Math.exp(-dt * 12));
      t.vx += ((o.x - v.x) / 1000 * 60 - t.vx) * (1 - Math.exp(-dt * 3));
      const wippt = Math.sin(zeit * 1.1 + i * 2.1), bald = o.z === 0 && o.rest !== undefined && o.rest < WARNT, haengt = t.name !== 'steg' && t.name !== 'dock';
      // Der Ballon schwebt über das Tragseil der Gondeln herein
      const bogen = t.name === 'ballon' ? 2.6 * MathUtils.smoothstep(-tief, 0, 3.5) : 0;
      t.gruppe.position.set(x + (bald ? Math.sin(zeit * 46) * 0.018 : 0), y - t.sinkt + bogen, tief + t.tief);
      t.gruppe.rotation.set(0, haengt && ort === 'traummond' ? wippt * 0.10 : 0, t.neigt + (haengt ? wippt * 0.012 : 0) - (t.name === 'drohne' ? t.vx * 0.035 : 0));
      t.stoff.uniforms.uTreffer!.value = bald ? (0.5 + 0.5 * Math.sin(zeit * (o.rest! < 45 ? 26 : 13))) * 0.38 : 0;
      if (t.huelle) { t.huelle.rotation.z = -t.neigt - t.vx * 0.012 + wippt * 0.014; t.huelle.rotation.y = Math.sin(zeit * 0.12) * 0.3; }
      for (const s of t.seile) {
        const l = s.userData.seite as number, ort = new Vector3(l * 1.38, 0.66, -0.2).applyEuler(t.gruppe.rotation).add(t.gruppe.position), oben = new Vector3(o.x / 1000 + l * 1.30, KRAN + 0.85, 0);
        s.position.copy(ort);
        s.scale.y = ort.distanceTo(oben);
        s.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), oben.sub(ort).normalize());
      }
      if (this.pufft < 0) this.hauch(t, o, x, y, tief);
    });
    if (this.pufft < 0) this.pufft = 0.07;
  }

  /** Triebwerke und Brenner. */
  private hauch(t: Teil, o: Ort, x: number, y: number, tief: number): void {
    if (t.name === 'dock' && tief > -22) for (const s of [-1, 1]) this.teilchen.neu({ x: x + s * 0.82, y: y - 1.05, z: tief - 0.25, vy: -2.2, form: Form.Weich, zug: 1.5, g0: 0.24, g1: 0.05, dauer: 0.35 }, SCHUB, 0.55);
    if (t.name === 'drohne' && tief > -14) for (const [dx, dz] of DUESEN) this.teilchen.neu({ x: x + dx, y: y - 0.68, z: tief + dz, vy: -1.8, form: Form.Weich, zug: 1.5, g0: 0.2, g1: 0.04, dauer: 0.24 }, SCHUB, 0.5);
    if (t.name === 'ballon' && o.rest === 0 && tief > -20) this.teilchen.neu({ x, y: y + 3.1 + 2.6 * MathUtils.smoothstep(-tief, 0, 3.5), z: tief - 0.9, vy: 1.6, form: Form.Weich, zug: 1, g0: 0.22, g1: 0.04, dauer: 0.3 }, GLUT, 0.8);
  }
}
