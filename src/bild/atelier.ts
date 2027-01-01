/**
 * Macht im laufenden Menü Bilder von Figuren in jedem Skin und jeder Farbe, auch von denen der Mitspieler. Gleiche Haltung und gleiches Licht wie
 * die fertigen Bilder aus `werkzeuge/bildnis.mjs` und `werkzeuge/ganzbild.mjs`. Gezeichnet wird neben dem Bildschirm, man sieht davon nichts.
 */
import { Color, PerspectiveCamera, Scene, Vector3, type WebGLRenderer } from 'three';
import { DACHGARTEN } from '../regeln/arena';
import { neuesSpiel } from '../regeln/spiel';
import type { FigurBild, FigurName } from './figur';
import { EBENE_FIGUR, EBENE_WEICH, gemeinsam, SONNE_HIMMEL, stimmeEin } from './licht';
import type { Nachbearbeitung } from './nachbearbeitung';

export type Fotoart = 'kopf' | 'ganz';
/** Weit weg von jeder Arena, dort fällt kein fremder Schatten auf die Figur. */
const WEIT = 90;
const HOCH: Record<FigurName, number> = { tilda: 1.75, onno: 2.0, adnaya: 1.05, kai: 2.35, sojina: 1.95 };
/** Porträt: Höhe über der Körpermitte, Abstand, Drehung. */
const KOPF: Record<FigurName, readonly [number, number, number]> = { tilda: [0.52, 0.95, 1], onno: [0.62, 1.22, 1], adnaya: [0.27, 0.66, 1], kai: [0.80, 0.84, 1.7], sojina: [0.58, 0.64, 1.7] };

/** Merkt sich das Licht der Arena und stellt es danach wieder her. */
function merkeLicht(): () => void {
  const alt = Object.values(gemeinsam).map((u) => { const w = u.value as unknown; return [u, w && typeof w === 'object' && 'clone' in w && 'copy' in w && !('isTexture' in w) ? (w as Color).clone() : w] as const; }), himmel = SONNE_HIMMEL.clone();
  return () => {
    for (const [u, w] of alt) if (w !== u.value && w && typeof w === 'object') (u.value as Color).copy(w as Color); else (u as { value: unknown }).value = w;
    SONNE_HIMMEL.copy(himmel);
  };
}

export class Atelier {
  private readonly szene = new Scene();
  private readonly kamera = new PerspectiveCamera(30, 1, 0.1, 60);
  /** Die vorige Figur bleibt bis zum nächsten Bild, sonst übersetzt der Grafikchip jedes Mal alles neu. */
  private alt: FigurBild | null = null;
  constructor(private readonly r: WebGLRenderer, private readonly nach: Nachbearbeitung) { for (const e of [EBENE_FIGUR, EBENE_WEICH]) this.kamera.layers.enable(e); }

  /** `luft` rückt die Kamera zurück, damit auch hohe Hüte und Kronen ganz im Bild sind. */
  async mache(f: FigurBild, art: Fotoart, luft = 1): Promise<string> {
    const b = art === 'ganz' ? 330 : 224, h = art === 'ganz' ? 440 : 224, k = { ...neuesSpiel(DACHGARTEN, 1).kaempfer[0]!, x: WEIT * 1000, y: 0, blick: 1 as const };
    const zurueck = merkeLicht(), farbe = this.r.getClearColor(new Color()), deckt = this.r.getClearAlpha();
    let fertig: Promise<Uint8Array>;
    try {
      stimmeEin('dachgarten');
      gemeinsam.uBoe.value = gemeinsam.uNass.value = gemeinsam.uKampf.value = gemeinsam.uBlitz.value = 0;
      this.szene.add(f.gruppe);
      f.gruppe.visible = true;
      // Haare und Stoff hängen sich erst aus
      for (let i = 1; i <= 40; i++) f.schritt(1 / 60, i / 60, k, { ...k, zeit: i }, 1);
      const o = new Vector3(), m = f.name in KOPF ? KOPF[f.name] : KOPF.tilda;
      if (art === 'kopf') {
        o.copy(f.mitte);
        this.kamera.position.set(o.x + m[2] * m[1] * luft, o.y + m[0] * luft + 0.12, o.z + 1.75 * m[1] * luft);
        this.kamera.lookAt(o.x + (f.name === 'adnaya' ? 0.06 : 0), o.y + m[0] * luft, o.z);
      } else {
        const g = HOCH[f.name] * luft;
        o.copy(f.gruppe.position);
        this.kamera.position.set(o.x + g * 0.88, o.y + g * 0.6, o.z + g * 2.05);
        this.kamera.lookAt(o.x, o.y + g * 0.5, o.z);
      }
      this.kamera.aspect = b / h;
      this.kamera.updateProjectionMatrix();
      this.szene.updateMatrixWorld();
      this.r.setClearColor(0x4a3478, 1);
      fertig = this.nach.foto(this.szene, this.kamera, b, h);
    } finally {
      this.r.setClearColor(farbe, deckt);
      zurueck();
      this.szene.remove(f.gruppe);
      this.alt?.raeumeAuf();
      this.alt = f;
    }
    const roh = await fertig, c = document.createElement('canvas'), x = c.getContext('2d')!, bild = x.createImageData(b, h);
    c.width = b; c.height = h;
    // Der Grafikchip zählt die Zeilen von unten
    for (let y = 0; y < h; y++) bild.data.set(roh.subarray((h - 1 - y) * b * 4, (h - y) * b * 4), y * b * 4);
    x.putImageData(bild, 0, 0);
    return c.toDataURL('image/webp', 0.86);
  }
}
