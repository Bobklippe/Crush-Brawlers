import { EtagenBild } from './etage';
import { Color, type Group, type Object3D, MathUtils, Mesh, NoToneMapping, LinearSRGBColorSpace, PerspectiveCamera, Raycaster, Scene, ShaderMaterial, SkinnedMesh, Vector2, Vector3, WebGLRenderer, type BufferGeometry } from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { einstellungen, type Stufe } from '../einstellungen';
import { Lage, boe, Phase, verbuendet, type Ereignis, type Zustand, reitet } from '../regeln/spiel';
import { Schlag, Wurfding } from '../regeln/angriffe';
import { FIGUREN, type FigurWerte } from '../regeln/werte';
import { FARBTON, LEUCHTFARBEN, REINFARBEN, verteileKleider } from '../farben';
import { faerbeUm } from './kleidung';
import { skinCode } from '../skins';
import { Atelier, type Fotoart } from './atelier';
import { baueArena, type ArenaBild } from './arena';
import { rauch, regne, sturm, Teilchensystem, treibgut } from './effekte';
import { aufschlag, platsche } from './regen';
import { Himmel, ladeWolken } from './himmel';
import { druck } from './druck';
import { EBENE_BUEHNE, EBENE_FIGUR, EBENE_WEICH, EBENE_WELT, gemeinsam, Schatten, stimmeEin } from './licht';
import { Menuekamera, type Heldenlupe } from './kamerafahrt';
import { Nachbearbeitung } from './nachbearbeitung';
import { pinselstruktur } from './pinsel';
import { machLeichter } from './leichter';
import { Ringlicht } from './ringlicht';
import { GUETE, schaetze, sinke, steige, STUFEN, Waechter } from './qualitaet';
import { baueStadt } from './stadt';
import { FigurBild, flaechen, type FigurName } from './figur';
import { griffpaar } from './griff';
import { LeuchtturmBild } from './leuchtturm';
import { BurgBild } from './burgruine';
import { krallentiefe, Drachenschau, type Drachenlaut, type Szene as Drachenszene } from './drache';
import { spiegelgeist } from '../regeln/spiel';
import { TraegerBild } from './traeger';
import { TraummondBild } from './traummond';
import { ARENEN, type ArenaName } from '../regeln/arena';
import { stelle } from '../regeln/leuchtturm';
import { holeKoepfe, spielkopf } from '../spielkopf';
import { Spezialbild } from './spezial';
import { BLITZLICHT, Gewalten } from './gewalten';

/** Hält alles zusammen, was man sieht. Bekommt nur fertige Zustände aus den Regeln. */
const PERFEKT = new Color(4.6, 3.4, 1.5);
const WEISS = new Color(5, 4.6, 3.8);

/** So steht die Figur auf dem Titelbild, bis jemand sie dreht. */
const HELD_VORN = -0.42;
/** Welche Arena zu welcher Figur gehört. Dort steht sie im Hauptmenü. */
export const HEIMAT: Record<FigurName, ArenaName> = { tilda: 'dachgarten', onno: 'leuchtturm', adnaya: 'traummond', kai: 'traeger', sojina: 'burgruine' };

/** So hoch sieht man die Figur, ihre Trefferfläche kann größer sein. */
const sichtHoehe = (f: keyof typeof FIGUREN): number => { const w: FigurWerte = FIGUREN[f]; return w.bildHoehe ?? w.hoehe; };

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
  /** Entsteht erst, wenn jemand die Arena wählt. */
  private turm: LeuchtturmBild | null = null;
  private mond: TraummondBild | null = null;
  /** Schwerelosigkeit, 0 bis 1. */
  private schwebt = 0;
  /** Modelle des Leuchtturms, sobald sie geladen sind. */
  private turmteile: Map<string, BufferGeometry> | null = null;
  private mondteile: Map<string, BufferGeometry> | null = null;
  private schiffteile: Map<string, BufferGeometry> | null = null;
  private burgteile: Map<string, BufferGeometry> | null = null;
  private wesen: Map<string, BufferGeometry> | null = null;
  private dach: Object3D[] = [];
  private ort: ArenaName = 'dachgarten';
  private figuren: FigurBild[] = [];
  /** Schon gebaute Figuren je Platz, damit eine neue Runde nicht stockt. */
  private readonly gebaut = new Map<string, FigurBild>();
  private vorlagen: Partial<Record<FigurName, GLTF>> = {};
  private gewaehlt: { wahl: readonly FigurName[]; farben: readonly number[]; wunsch: readonly number[]; skins: readonly string[] } = { wahl: [], farben: [], wunsch: [], skins: [] };
  /** Modelle mit allen Einzelteilen, nur für Figuren, die einen Skin tragen. */
  private readonly skinmodelle = new Map<FigurName, Object3D | null>();
  private skinwerk?: typeof import('./skinmodell');
  private skinlader!: GLTFLoader;
  private readonly skinladung = new Map<FigurName, Promise<void>>();
  private atelier: Atelier | null = null;
  /** Fertig, wenn alle Figuren da sind. */
  nachgeladen: Promise<void> = Promise.resolve();
  private spezial!: Spezialbild;
  private gewalten!: Gewalten;
  private aktiv = 1;
  private teilchen!: Teilchensystem;
  private zeit = 0;
  private schattenAlt = true;
  private schattenArt = '';
  private ruck = 0;
  private einflug = 0;
  private gestartet = false;
  private readonly blick = new Vector3(0, 2, 0);
  private abstand = 17;
  private dunkel = 0;
  private nacht = 0;
  private boe = 0;
  private readonly blicke = Array.from({ length: 8 }, () => new Vector3());
  private sturm!: Group;
  private platsch!: Group;
  private readonly mitte = new Vector3();
  private readonly wellen = [0, 1, 2].map(() => ({ ort: new Vector3(), alter: 9, kraft: 0 }));
  private readonly lichter = [0, 1, 2].map(() => ({ alter: 9, dauer: 1, kraft: 0 }));
  private einschlagZeit = 0;
  private readonly einschlagOrt = new Vector3();
  /** Nahaufnahme beim entscheidenden Treffer: Restzeit und Ort. */
  private nahZeit = 0;
  /** Drehung der Figur auf dem Titelbild und ihr Schwung nach dem Loslassen. */
  heldDreh = HELD_VORN;
  private heldSchwung = 0;
  /** Wie fest die Kamera die eigene Figur schon hält, 0 bis 1. */
  private halt = 0;
  /** Wie sehr jeder den Ausschnitt mitbestimmt, 0 bis 1, und wie lange er schon zu weit weg ist. */
  private readonly zaehlt: number[] = Array(8).fill(1);
  private readonly fernseit: number[] = Array(8).fill(0);
  /** Wessen Bildschirm das ist. -1: zwei Leute an einem Gerät, dann zählen alle gleich viel. */
  ich = -1;
  /** Zwei Leute an einem Gerät: Beide Ringe sind „eigene“. */
  zuZweit = false;
  readonly ringe: Ringlicht;
  private readonly nahOrt = new Vector3();
  /** Am Handy: Bereich, den die Tasten nicht verdecken (Anteile der Breite). */
  frei: { von: number; bis: number; oben: number } | null = null;
  /** Arena-Editor: Die Kämpfer sind da, aber nicht zu sehen. */
  ohneFiguren = false;
  /** Hauptmenü: ruhige Kamera für die Figur, die andere fliegt durch ihre Arena. */
  private readonly heldkamera = new PerspectiveCamera(30, 16 / 9, 0.5, 60);
  private readonly menuekamera = new Menuekamera();
  private misch = 1;
  private readonly fertig = new Set<ArenaName>(['dachgarten']);
  /** Das Hauptmenü zeigt jetzt diese Arena. */
  beiKulisse: ((ort: ArenaName) => void) | null = null;
  /** Vorschau im Charaktereditor: Nur der Kampfplatz zählt, die Heimat-Arena der Figur wird nicht geladen. */
  ohneHeimat = false;
  /** Wird gerade ein Modell für einen Skin geholt? Bis dahin steht die Figur im normalen Look da. */
  get skinLaedt(): boolean { return [...this.skinmodelle.values()].includes(null); }
  get funken(): Teilchensystem { return this.teilchen; }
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
      const tiefer = einstellungen.qualitaet === 'auto' ? sinke(this.stufe) : null;
      if (tiefer) this.stufe = tiefer;
      return tiefer !== null;
    }, () => this.passeAn());
    this.kamera.layers.enable(EBENE_WELT);
    this.kamera.layers.enable(EBENE_FIGUR);
    this.kamera.layers.enable(EBENE_WEICH);
    this.szene.matrixWorldAutoUpdate = true;
    this.heldkamera.layers.set(EBENE_FIGUR);
    this.heldkamera.layers.enable(EBENE_BUEHNE);
    this.szene.add(this.nach.kulisse);
    this.ringe = new Ringlicht(this.szene);
  }

  async lade(fortschritt: (t: number) => void): Promise<void> {
    const lader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const pfad = import.meta.env.BASE_URL;
    let fertig = 0;
    const mit = <T>(p: Promise<T>, w: number) => p.then((x) => { fertig += w; fortschritt(fertig); return x; });
    const koepfe = holeKoepfe();
    const [wolken, stadt, arena, tilda, onno, dinge] = await Promise.all([
      mit(ladeWolken(`${pfad}wolken.webp`), 0.1),
      mit(lader.loadAsync(`${pfad}modelle/stadt.glb`), 0.2),
      mit(lader.loadAsync(`${pfad}modelle/arena.glb`), 0.3),
      mit(lader.loadAsync(`${pfad}modelle/tilda.glb`), 0.18),
      mit(lader.loadAsync(`${pfad}modelle/onno.glb`), 0.18),
      mit(lader.loadAsync(`${pfad}modelle/dinge.glb`), 0.02),
    ]);
    const g = GUETE[this.stufe];
    await koepfe;
    await this.kopfFuer('tilda', tilda); await this.kopfFuer('onno', onno);
    await machLeichter([{ wurzel: arena.scene, fehler: 0.0005 }, { wurzel: tilda.scene, fehler: 0.004 }, { wurzel: onno.scene, fehler: 0.004 }], g.dreiecke);
    gemeinsam.uPinsel.value = pinselstruktur();
    this.himmel = new Himmel(wolken);
    this.szene.add(this.himmel.netz);
    const teile = new Map<string, BufferGeometry>();
    stadt.scene.traverse((o) => { if (o instanceof Mesh) teile.set(o.name, o.geometry as BufferGeometry); });
    const s = baueStadt(teile, g.stadt);
    s.gruppe.traverse((o) => o.layers.set(EBENE_WEICH));
    this.szene.add(s.gruppe);
    const kamine = [new Vector3(5.65, 3.6, -4.2), new Vector3(0, 2.6, -4.4), ...s.kamine];
    const qualm = rauch(kamine.slice(0, this.stufe === 'niedrig' ? 9 : 16), 7);
    this.szene.add(qualm);
    this.arena = baueArena(arena.scene, g.schatten);
    this.szene.add(this.arena.gruppe);
    this.teilchen = new Teilchensystem(Math.max(...STUFEN.map((q) => GUETE[q].teilchen)));
    this.sturm = sturm(Math.max(...STUFEN.map((q) => GUETE[q].regen)));
    this.platsch = aufschlag(Math.max(...STUFEN.map((q) => GUETE[q].regen)));
    const blaetter = treibgut(g.treibgut);
    this.szene.add(this.teilchen.netz, blaetter, this.sturm, this.platsch);
    this.etagen = new EtagenBild(g.schatten, this.teilchen);
    this.szene.add(this.etagen.gruppe);
    this.etagen.zeige(this.ort);
    this.dach = [s.gruppe, qualm, this.arena.gruppe, blaetter];
    this.vorlagen = { tilda, onno };
    void this.ladeEtagen(lader, g.dreiecke);
    // Die Lieblingsfigur zuerst, die anderen danach
    this.nachgeladen = [...(['adnaya', 'kai', 'sojina'] as const)].sort((a, b) => Number(b === einstellungen.figuren[0]) - Number(a === einstellungen.figuren[0])).reduce((p, n) => p.then(() => this.ladeNach(lader, n, g.dreiecke)), Promise.resolve());
    for (const o of ['leuchtturm', 'traummond', 'traeger'] as const) this.lader[o] = () => this.ladeArena(lader, o, g.dreiecke);
    this.lader.burgruine = async () => { await this.ladeArena(lader, 'burgruine', g.dreiecke); void this.ladeArena(lader, 'burgwesen', g.dreiecke).then(() => this.ladeDrachen(lader)); };
    const sachen = new Map<string, BufferGeometry>();
    dinge.scene.traverse((o) => { if (o instanceof Mesh) sachen.set(o.name, o.geometry as BufferGeometry); });
    this.spezial = new Spezialbild(sachen, g.schatten, this.teilchen);
    this.gewalten = new Gewalten(this.teilchen);
    this.szene.add(this.spezial.gruppe, this.gewalten.gruppe);
    // Steht die Lieblingsfigur auf dem Titelbild, muss sie vorher da sein
    if (!this.vorlagen[einstellungen.figuren[0]]) await this.nachgeladen;
    this.skinlader = lader;
    this.besetze([einstellungen.figuren[0]], [0], [einstellungen.kleid[einstellungen.figuren[0]]], [skinCode(einstellungen.figuren[0])]);
    for (const m of [this.himmel.netz, this.teilchen.netz]) m.layers.set(EBENE_WEICH);
    this.teilchen.netz.layers.enable(EBENE_BUEHNE);
    this.szene.traverse((o) => { if (o.renderOrder >= 60) o.layers.set(EBENE_WEICH); });
    this.passeAn();
    this.passeStoffe();
    void this.zeigeHeimat();
    fortschritt(1);
  }

  /** Stellt die gewählten Figuren auf. Spielen mehrere dieselbe, trägt jede andere Farben. */
  private besetze(wahl: readonly FigurName[], farben: readonly number[] = wahl.map((_, i) => i), wunsch: readonly number[] = [], skins: readonly string[] = []): void {
    // Nicht mehr gebrauchte Figuren wegräumen, sonst wächst der Speicher mit jeder neuen Aufstellung
    if (this.gebaut.size > 14) for (const [s, f] of this.gebaut) { this.szene.remove(f.gruppe); f.raeumeAuf(); this.gebaut.delete(s); }
    this.gewaehlt = { wahl, farben, wunsch, skins };
    const kleider = verteileKleider(wahl, wunsch, skins);
    this.figuren = wahl.map((soll, i) => {
      const name = this.vorlagen[soll] ? soll : 'tilda';
      const code = name === soll ? skins[i] ?? '' : '', modell = code ? this.skinmodelle.get(name) : null;
      if (code && modell === undefined) void this.holeSkins(name);
      const art = kleider[i]!, farbe = farben[i]!, s = `${name} ${art} ${farbe}${name === soll ? '' : ` ${i}`}${modell ? ` ${code}` : ''}`;
      let f = this.gebaut.get(s);
      if (!f) {
        const v = this.vorlagen[name]!, figur = clone(v.scene), skin = modell ? this.skinwerk!.zieheAn(figur, modell, name, code, art, spielkopf(name)) : null;
        f = new FigurBild(name, figur, v.animations, GUETE[this.stufe].schatten, this.teilchen, new Color(...LEUCHTFARBEN[farbe]!), new Color(...REINFARBEN[farbe]!), skin);
        if (art && !skin) faerbeUm(figur, name, art, FARBTON[art]);
        // Weiches an der Figur steht im Hauptmenü mit ihr vorn
        f.gruppe.traverse((o) => { if (o.layers.isEnabled(EBENE_WEICH)) o.layers.enable(EBENE_BUEHNE); });
        this.gebaut.set(s, f);
        this.szene.add(f.gruppe);
      }
      return f;
    });
    for (const f of this.gebaut.values()) f.gruppe.visible = this.figuren.includes(f);
  }

  /** Bis die Teile da sind, steht die Figur im normalen Look da. */
  private holeSkins(name: FigurName): Promise<void> {
    let p = this.skinladung.get(name);
    if (!p) this.skinladung.set(name, p = this.ladeSkins(name).finally(() => this.skinladung.delete(name)));
    return p;
  }
  /** Bild einer Figur mit Skin und Farbe für die Menüs. Während eines Kampfes wartet es, damit nichts stockt. */
  async foto(name: FigurName, kleid: number, code: string, art: Fotoart): Promise<string> {
    if (!this.vorlagen[name]) await this.nachgeladen;
    if (code && !this.skinmodelle.get(name)) await this.holeSkins(name);
    while (this.gestartet) await new Promise((r) => setTimeout(r, 1000));
    const v = this.vorlagen[name], modell = this.skinmodelle.get(name);
    if (!v || (code && !modell)) return '';
    const figur = clone(v.scene), skin = code ? this.skinwerk!.zieheAn(figur, modell!, name, code, kleid, spielkopf(name)) : null;
    if (kleid && !skin) faerbeUm(figur, name, kleid, FARBTON[kleid]!);
    this.atelier ??= new Atelier(this.r, this.nach);
    return this.atelier.mache(new FigurBild(name, figur, v.animations, GUETE[this.stufe].schatten, this.teilchen, new Color(...LEUCHTFARBEN[0]), new Color(...REINFARBEN[0]), skin), art, code ? 1.17 : 1);
  }
  private async ladeSkins(name: FigurName): Promise<void> {
    this.skinmodelle.set(name, null);
    try {
      this.skinwerk ??= await import('./skinmodell');
      this.skinmodelle.set(name, await this.skinwerk.ladeSkinmodell(this.skinlader, name, GUETE[this.stufe].dreiecke));
      this.besetzeNeu(name);
    } catch (f) { console.warn('Skin fehlt', name, f); setTimeout(() => this.skinmodelle.delete(name), 5000); }
  }
  /** Ein Modell kam später dazu: dieselbe Aufstellung noch einmal, jetzt damit. */
  private besetzeNeu(name: FigurName): void {
    const g = this.gewaehlt;
    if (!g.wahl.includes(name)) return;
    const alt = this.figuren.map((f) => ({ da: f.gruppe.visible, ort: f.gruppe.position.clone() }));
    this.besetze(g.wahl, g.farben, g.wunsch, g.skins);
    this.figuren.forEach((f, i) => { f.gruppe.visible = alt[i]?.da ?? false; if (alt[i]) f.gruppe.position.copy(alt[i].ort); });
    this.schattenAlt = true;
  }

  /** Größe, Auflösung und Stufe übernehmen. */
  passeAn(): void {
    const g = GUETE[this.stufe], schattenArt = `${g.schattenFest} ${g.schattenNah}`;
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, g.feiner), g.aufloesung) * this.waechter.faktor;
    const b = Math.max(2, Math.round(this.flaeche.clientWidth * dpr));
    const h = Math.max(2, Math.round(this.flaeche.clientHeight * dpr));
    this.r.setSize(b, h, false);
    this.nach.groesse(b, h, g, dpr / (window.devicePixelRatio || 1));
    this.kamera.aspect = this.heldkamera.aspect = b / h;
    // Ändert sich nur die Auflösung, bleiben die Schatten. Neu rechnen würde mitten im Kampf stocken.
    if (schattenArt === this.schattenArt) return;
    this.schattenArt = schattenArt;
    this.schatten?.weg();
    this.schatten = new Schatten(g.schattenFest, g.schattenNah);
    this.schatten.leere(this.r);
    this.schattenAlt = true;
  }

  neueStufe(): void {
    this.stufe = einstellungen.qualitaet === 'auto' ? schaetze() : einstellungen.qualitaet;
    this.waechter.zurueck();
    this.passeAn();
    this.passeStoffe();
  }

  /** Lief es lange flüssig, kommt die nächste Stufe, aber nie mitten im Kampf. */
  private steigeAuf(): void {
    const hoeher = einstellungen.qualitaet === 'auto' && this.waechter.reif ? steige(this.stufe) : null;
    if (!hoeher) return;
    this.stufe = hoeher;
    this.waechter.zurueck();
    this.passeAn();
  }

  /** Was der Grafiktreiber neu übersetzen muss, wechselt nur im Menü. Im Kampf würde es stocken. */
  private passeStoffe(): void {
    const g = GUETE[this.stufe];
    this.teilchen.grenze = g.teilchen;
    regne(this.sturm, g.regen);
    platsche(this.platsch, g.regen);
    this.szene.traverse((o) => {
      const m = (o as Mesh).material;
      if (m instanceof ShaderMaterial && 'SCHATTEN' in m.defines && m.defines.SCHATTEN !== g.schatten) { m.defines.SCHATTEN = g.schatten; m.needsUpdate = true; }
    });
  }

  private schiff: TraegerBild | null = null;
  private burg: BurgBild | null = null;
  private etagen!: EtagenBild;
  private bereitet: ArenaName | null = null;
  /** Baut die gewählte Arena schon im Menü in kleinen Stücken, damit der Kampf ohne Hänger beginnt. */
  bereite(ort: ArenaName): void {
    if (this.bereitet === ort) return;
    this.bereitet = ort;
    if (ort === 'dachgarten') setTimeout(() => void this.probiere(ort), 300);
    else void this.hole(ort).then(() => { if (this.bereitet === ort) return this.probiere(ort); });
  }

  /** Holt nach und nach alle Heimat-Arenen, damit eine andere Figur im Menü sofort in ihrer steht. Nicht auf schwachen Geräten und nicht bei Datensparen. */
  async waermeVor(dazu: (ort: ArenaName) => Promise<void>): Promise<void> {
    if (this.stufe === 'niedrig' || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    for (const ort of Object.values(HEIMAT)) {
      while (this.gestartet) await new Promise((r) => setTimeout(r, 1500));
      await dazu(ort);
      if (this.fertig.has(ort)) continue;
      await this.hole(ort).catch(() => undefined);
      await this.probiere(ort);
      if (!this.gestartet) this.fertig.add(ort);
    }
  }

  /** Hauptmenü: Die gewählte Figur steht in ihrer Heimat. Bis die geladen ist, bleibt sie in der bisherigen Arena stehen. */
  async zeigeHeimat(): Promise<void> {
    const f = einstellungen.figuren[0], ort = HEIMAT[f], gilt = () => !this.gestartet && HEIMAT[einstellungen.figuren[0]] === ort;
    if (this.ohneHeimat || (ort === this.ort && !this.gestartet)) return;
    if (!this.fertig.has(ort)) {
      // Sobald sie da ist, sofort zeigen: Ein winziger Ruck stört weniger als eine Figur in der falschen Arena
      await this.hole(ort);
      if (!gilt()) return;
      this.fertig.add(ort);
    }
    if (ort === this.ort) return;
    this.nach.schneide();
    this.zeigeArena(ort);
    this.menuekamera.blendeUm();
    this.beiKulisse?.(ort);
  }
  /** Welche Arena gerade zu sehen ist. */
  get schauplatz(): ArenaName { return this.ort; }

  /** Ein unsichtbares Bild der Arena. Sonst stünde das erste Bild im Kampf still, bis der Grafikchip alles eingerichtet hat. */
  private async probiere(ort: ArenaName): Promise<void> {
    if (this.gestartet) return;
    let vorher = this.ort;
    const k = this.kamera.clone();
    k.position.set(0, 4, 26);
    k.lookAt(0, 3, 0);
    k.updateMatrixWorld();
    await this.nach.probe(this.szene, k, () => { if (this.gestartet) return false; vorher = this.ort; this.zeigeArena(ort); return true; }, () => this.zeigeArena(vorher)).catch(() => { /* dann eben beim ersten Bild */ });
  }

  /** Wechselt den Schauplatz. */
  private zeigeArena(ort: ArenaName): void {
    if (ort === this.ort) return;
    this.ort = ort;
    stimmeEin(ort);
    this.himmel.zeige(ort);
    gemeinsam.uNass.value = 0;
    void this.hole(ort);
    if (ort === 'traeger' && !this.schiff) {
      this.schiff = new TraegerBild(GUETE[this.stufe].schatten, this.stufe, this.teilchen);
      this.szene.add(this.schiff.gruppe);
      if (this.schiffteile) this.schiff.moebliere(this.schiffteile);
    }
    if (this.schiff) this.schiff.gruppe.visible = ort === 'traeger';
    if (ort === 'burgruine' && !this.burg) {
      this.burg = new BurgBild(GUETE[this.stufe].schatten, this.stufe, this.teilchen);
      this.szene.add(this.burg.gruppe);
      if (this.burgteile) this.burg.moebliere(this.burgteile);
      if (this.wesen) this.burg.belebe(this.wesen);
    }
    if (this.burg) this.burg.gruppe.visible = ort === 'burgruine';
    if (this.drachen) this.drachen.gruppe.visible = ort === 'burgruine';
    if (ort !== 'burgruine') for (const s of this.spiegel) if (s) s.bild.gruppe.visible = false;
    if (ort === 'traummond' && !this.mond) {
      this.mond = new TraummondBild(GUETE[this.stufe].schatten, this.stufe, this.teilchen);
      this.szene.add(this.mond.gruppe);
      if (this.mondteile) this.mond.moebliere(this.mondteile);
    }
    if (this.mond) this.mond.gruppe.visible = ort === 'traummond';
    if (ort === 'leuchtturm' && !this.turm) {
      this.turm = new LeuchtturmBild(GUETE[this.stufe].schatten, this.stufe, this.teilchen);
      this.szene.add(this.turm.gruppe);
      if (this.turmteile) this.turm.moebliere(this.turmteile);
    }
    if (this.turm) this.turm.gruppe.visible = ort === 'leuchtturm';
    this.etagen.zeige(ort);
    for (const o of this.dach) o.visible = ort === 'dachgarten';
    this.schattenAlt = true;
  }


  /** Neue Runde mit so vielen Figuren. */
  starte(anzahl = 1, wahl: readonly FigurName[] = ['tilda', 'onno'], farben?: readonly number[], ort: ArenaName = 'dachgarten', kleider?: readonly number[], skins?: readonly string[], ringe: readonly number[] = []): void {
    this.steigeAuf();
    this.zeigeArena(ort);
    this.besetze(wahl, farben, kleider, skins);
    this.ringe.stelleAuf(this.gewaehlt.farben, ringe);
    this.boe = gemeinsam.uNass.value = 0;
    this.gestartet = true;
    this.nach.ohneFahrt();
    this.aktiv = anzahl;
    this.nahZeit = 0;
    this.figuren.forEach((f, i) => { f.gruppe.visible = i < anzahl; });
  }

  /** Lädt im Hintergrund, was der erste Start nicht braucht. Bis dahin steht Tilda für die fehlende Figur da. */
  /** Hat der Clan-Chef im Gesichtseditor einen Kopf für diese Figur gewählt, bekommt ihn schon die Vorlage. */
  private async kopfFuer(name: FigurName, g: GLTF): Promise<void> {
    const k = spielkopf(name);
    if (!k) return;
    try { (await import('./gesichtsnetz')).formeSpielfigur(g.scene, name, k); } catch (f) { console.warn('Kopf fehlt', name, f); }
  }
  private async ladeNach(lader: GLTFLoader, name: FigurName, dreiecke: number): Promise<void> {
    for (let versuch = 0; versuch < 4; versuch++) {
      try {
        const g = await lader.loadAsync(`${import.meta.env.BASE_URL}modelle/${name}.glb`);
        await this.kopfFuer(name, g);
        await machLeichter([{ wurzel: g.scene, fehler: 0.004 }], dreiecke);
        this.vorlagen[name] = g;
        this.besetzeNeu(name);
        return;
      } catch { await new Promise((r) => setTimeout(r, 1500 * (versuch + 1))); }
    }
  }

  private readonly lader: Partial<Record<ArenaName, () => Promise<void>>> = {};
  private readonly geholt: Partial<Record<ArenaName, Promise<void>>> = {};
  /** Holt die Modelle einer Arena, sobald jemand sie wählt oder das Hauptmenü sie zeigt. Beim ersten Start wäre alles auf einmal zu viel. */
  private hole(ort: ArenaName): Promise<void> { return this.geholt[ort] ??= this.lader[ort]?.() ?? Promise.resolve(); }

  /** Durchscheinende Doppelgänger der Kämpfer in der Burgnacht. Sie entstehen am Tag nacheinander, damit nichts stockt. */
  private readonly spiegel: ({ bild: FigurBild; stoff: ShaderMaterial; zu: FigurBild; da: number } | undefined)[] = [];
  private zeigeSpiegel(dt: number, alt: Zustand, neu: Zustand, a: number): void {
    let gebaut = false;
    const hoechstens = this.stufe === 'niedrig' ? 2 : 4;
    this.figuren.slice(0, Math.min(this.aktiv, hoechstens)).forEach((f, i) => {
      let s = this.spiegel[i];
      if (s?.zu !== f) {
        if (gebaut || !this.gestartet || neu.uhr < 500 + i * 40) return;
        gebaut = true;
        if (s) { this.szene.remove(s.bild.gruppe); s.bild.raeumeAuf(); s.stoff.dispose(); }
        const v = this.vorlagen[f.name]!, bild = new FigurBild(f.name, clone(v.scene), v.animations, 1, new Teilchensystem(1), f.farbe), stoff = BurgBild.spiegelstoff();
        (stoff.uniforms.uSpieler!.value as Color).copy(f.farbe).multiplyScalar(0.4);
        bild.gruppe.traverse((o) => { if (o instanceof SkinnedMesh) { o.material = stoff; o.renderOrder = 76; o.layers.set(EBENE_WEICH); } else if (o instanceof Mesh) o.layers.disableAll(); });
        this.szene.add(bild.gruppe);
        this.spiegel[i] = s = { bild, stoff, zu: f, da: 0 };
      }
      const g = spiegelgeist(neu, i), v = spiegelgeist(alt, i);
      s.da = MathUtils.damp(s.da, g ? 1 : 0, g ? 3 : 8, dt);
      // Steht er genau auf seinem Kämpfer, verblasst er, sonst sähe man die Figur nicht mehr
      const k = neu.kaempfer[i]!, weg = g ? Math.hypot(g.x - k.x, g.y - k.y) / 1000 : 9;
      s.stoff.uniforms.uDa!.value = s.da * MathUtils.clamp((weg - 0.35) / 1.1, 0.06, 1);
      if (g) s.bild.schritt(dt, this.zeit, v ?? g, g, a);
      s.bild.gruppe.visible = !!g && s.da > 0.02;
    });
  }

  private async ladeEtagen(lader: GLTFLoader, dreiecke: number): Promise<void> {
    for (let versuch = 0; versuch < 4; versuch++) {
      try {
        const g = await lader.loadAsync(`${import.meta.env.BASE_URL}modelle/etagen.glb`);
        await machLeichter([{ wurzel: g.scene, fehler: 0.002 }], dreiecke);
        const teile = new Map<string, BufferGeometry>();
        g.scene.traverse((o) => { if (o instanceof Mesh) teile.set(o.name, o.geometry as BufferGeometry); });
        this.etagen.moebliere(teile);
        this.etagen.zeige(this.ort);
        return;
      } catch { await new Promise((r) => setTimeout(r, 1500 * (versuch + 1))); }
    }
  }

  /** Lädt die Modelle einer Arena. Wer schneller ist, kämpft so lange auf einfachen Felsen. */
  private drachen: Drachenschau | null = null;
  /** Laute von Drache und Adler, die Lautstärke hängt an der Entfernung. */
  drachenlaut: ((was: Drachenlaut, laut: number) => void) | null = null;
  /** Reiner Schmuck: Schlägt das Laden fehl, bleibt der Himmel eben leer. */
  private async ladeDrachen(lader: GLTFLoader): Promise<void> {
    try {
      const g = await lader.loadAsync(`${import.meta.env.BASE_URL}modelle/drache.glb`), hol = (n: string) => g.scene.getObjectByName(n)!;
      const d = this.drachen = new Drachenschau(hol('drache_skelett'), hol('adler_skelett'), this.teilchen);
      d.laut = (was, laut) => this.drachenlaut?.(was, laut);
      d.ueber = () => { druck.stoss(this.kamera.position.x, 5, 9, 9); if (!einstellungen.ruhig) this.ruck = Math.max(this.ruck, 0.16); };
      d.gruppe.visible = this.ort === 'burgruine';
      this.szene.add(d.gruppe);
    } catch { /* ohne Drachen geht es auch */ }
  }
  zeigeDrachen(was: Drachenszene): void { this.drachen?.starte(was, this.kamera); }

  private async ladeArena(lader: GLTFLoader, ort: 'leuchtturm' | 'traummond' | 'traeger' | 'burgruine' | 'burgwesen', dreiecke: number): Promise<void> {
    for (let versuch = 0; versuch < 4; versuch++) {
      try {
        const g = await lader.loadAsync(`${import.meta.env.BASE_URL}modelle/${ort}.glb`);
        await machLeichter([{ wurzel: g.scene, fehler: 0.0006 }], dreiecke);
        const teile = new Map<string, BufferGeometry>();
        g.scene.traverse((o) => { if (o instanceof Mesh) teile.set(o.name, o.geometry as BufferGeometry); });
        if (ort === 'leuchtturm') { this.turmteile = teile; this.turm?.moebliere(teile); }
        else if (ort === 'burgruine') { this.burgteile = teile; this.burg?.moebliere(teile); }
        else if (ort === 'burgwesen') { this.wesen = teile; this.burg?.belebe(teile); }
        else if (ort === 'traeger') { this.schiffteile = teile; this.schiff?.moebliere(teile); }
        else { this.mondteile = teile; this.mond?.moebliere(teile); }
        this.schattenAlt = true;
        return;
      } catch { await new Promise((r) => setTimeout(r, 1500 * (versuch + 1))); }
    }
  }

  private scheuche(x: number, y: number): void {
    if (this.ort === 'leuchtturm') this.turm!.aufscheuchen(x, y);
    else if (this.ort === 'burgruine') this.burg!.aufscheuchen();
    else if (this.ort === 'dachgarten') this.arena.aufscheuchen(x, y);
  }

  /** Neue Figur oder neues Design für das Titelbild. */
  zeigeHeld(): void {
    if (this.gestartet) return;
    const f = einstellungen.figuren[0], x = this.figuren[0]!.gruppe.position.x;
    // Ein anderer Crush zeigt sich erst ganz. Skin und Farbe wechselt man auch ganz nah
    if (f !== this.figuren[0]!.name) this.lupe.zurueck();
    this.besetze([f], [0], [einstellungen.kleid[f]], [skinCode(f)]);
    const hoch = sichtHoehe(f) / 1000;
    this.teilchen.ring(new Vector3(x, hoch * 0.5, 0.3), new Color(4.2, 2.5, 0.8), 2.2 * hoch, 0.4);
    this.teilchen.staub(x, 0, 14, 1.1);
    // Umziehen dreht sie nicht: Sie bleibt so stehen, wie der Finger sie hingedreht hat
    this.heldSchwung = 0;
    this.schattenAlt = true;
    void this.zeigeHeimat();
  }
  /** Die Figur auf dem Titelbild mit dem Finger drehen, `weg` in Anteilen der Bildbreite. */
  dreheHeld(weg: number, dt: number): void {
    // Ganz nah dreht sie feiner
    weg *= 9 / Math.sqrt(this.lupe.nah);
    this.heldDreh += weg;
    // Solange der Finger zieht, dreht nur er. Der Schwung zählt erst, wenn er loslässt
    this.heldSchwung = dt > 0 ? MathUtils.clamp(weg / dt, -14, 14) * 0.35 : 0;
  }
  /** Wie nah und wie hoch man die Figur im Menü ansieht. */
  get lupe(): Heldenlupe { return this.menuekamera.lupe; }

  zumTitel(): void {
    const f = einstellungen.figuren[0], ort = HEIMAT[f];
    this.starte(1, [f], [0], this.fertig.has(ort) ? ort : 'dachgarten', [einstellungen.kleid[f]], [skinCode(f)]);
    this.gestartet = false;
    this.einflug = 0;
    this.lupe.zurueck();
    this.passeStoffe();
    void this.zeigeHeimat();
  }

  /** Kamera ganz nah an den entscheidenden Treffer. */
  finale(x: number, y: number): void {
    if (einstellungen.ruhig) return;
    this.nahZeit = 0.95;
    this.nahOrt.set(x / 1000, y / 1000, 0);
  }

  /** Wo auf dem Bildschirm (0..1) ist die Stelle über dem Kopf? Null, wenn die Figur nicht zu sehen ist. */
  /** Was das Bild in der Kampfebene zeigt, in Einheiten der Regeln. */
  sicht(): { links: number; rechts: number; unten: number; oben: number } {
    const k = this.kamera, h = k.position.z * Math.tan(MathUtils.degToRad(k.fov / 2)), b = h * k.aspect, { x, y } = this.blick;
    return { links: (x - b) * 1000, rechts: (x + b) * 1000, unten: (y - h) * 1000, oben: (y + h) * 1000 };
  }

  ueberKopf(i: number): { x: number; y: number; breite: number } | null {
    const f = this.figuren[i];
    if (!f || !f.da || i >= this.aktiv) return null;
    const p = this.t.copy(f.mitte);
    p.y += f.aussehen.kopf;
    const weit = -p.clone().applyMatrix4(this.kamera.matrixWorldInverse).z;
    p.project(this.kamera);
    // Schulterbreite in Anteilen der Bildbreite
    const breite = f.aussehen.breite / (2 * weit * Math.tan(MathUtils.degToRad(this.kamera.fov / 2)) * this.kamera.aspect);
    return { x: p.x * 0.5 + 0.5, y: 0.5 - p.y * 0.5, breite };
  }
  private readonly t = new Vector3();

  private druckwelle(x: number, y: number, kraft: number): void {
    druck.stoss(x, y, 16 + kraft * 750, 2.6 + kraft * 70);     // Haare, Stoff und Ketten fliegen immer mit
    if (einstellungen.ruhig) return;
    // Die älteste macht Platz
    const w = this.wellen.reduce((a, b) => (b.alter > a.alter ? b : a));
    w.ort.set(x, y, 0);
    w.alter = 0;
    w.kraft = kraft;
  }

  /** Lichtblitz, der die Umgebung wirklich beleuchtet. */
  private leuchte(x: number, y: number, farbe: Color, kraft: number, dauer: number): void {
    const i = this.lichter.reduce((b, l, j) => (l.alter / l.dauer > this.lichter[b]!.alter / this.lichter[b]!.dauer ? j : b), 0), l = this.lichter[i]!;
    l.alter = 0; l.dauer = dauer; l.kraft = kraft * (einstellungen.ruhig ? 0.3 : 1);
    gemeinsam.uKnall.value[i]!.set(x, y, 0.9, l.kraft);
    gemeinsam.uKnallfarbe.value[i]!.copy(farbe);
  }

  ereignisse(liste: readonly Ereignis[], z: Zustand): void {
    this.spezial.merke(z, this.figuren);
    for (const e of liste) {
      if (this.ort === 'burgruine') this.burg!.ereignis(e, z);
      if (e.art === 'bluete') { this.leuchte(e.x / 1000, e.y / 1000 + 0.8, BLITZLICHT, 2.2, 0.5); this.druckwelle(e.x / 1000, e.y / 1000 + 0.8, 0.015); continue; }
      if (e.art === 'tageszeit') continue;
      if (e.art === 'spuk') { if (e.was === 'tausch') { this.druckwelle(0, 2, 0.04); if (!einstellungen.ruhig) this.ruck = Math.max(this.ruck, 0.2); } continue; }
      if (e.art === 'wind') {
        // Vögel spüren es zuerst
        if (e.was === 1) for (const x of [-6, 0, 6]) this.scheuche(x, 3);
        if (e.was === 2 && !einstellungen.ruhig) this.ruck = Math.max(this.ruck, 0.1);
        continue;
      }
      if (e.art === 'blitz') {
        if (e.was === 1) continue;       // die Warnung malt `Gewalten` aus dem Spielstand
        const x = e.x / 1000;
        this.gewalten.schlageEin(x);
        this.himmel.einschlag();
        this.leuchte(x, 1.2, BLITZLICHT, 1.8, 0.45);
        this.druckwelle(x, 0.3, 0.04);
        this.scheuche(x, 0);
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.3);
        continue;
      }
      if (e.art === 'schwebe') {
        // Ein Ruck geht durch die Welt, und wenn die Schwerkraft zurück ist, kracht alles herunter
        if (e.was === 2 || e.was === 0) { this.druckwelle(0, 1.5, e.was ? 0.02 : 0.045); if (!einstellungen.ruhig) this.ruck = Math.max(this.ruck, e.was ? 0.12 : 0.36); }
        if (e.was === 0) for (let x = -11; x <= 11; x += 2) if (Math.abs(Math.abs(x) - 6) > 1.1) this.teilchen.staub(x, Math.abs(x) > 6 ? 0.5 : 0, 5, 1.2);
        continue;
      }
      if (e.art === 'flut') { if (e.was === 2 && !einstellungen.ruhig) this.ruck = Math.max(this.ruck, 0.16); continue; }
      const k = z.kaempfer[e.wer];
      if (!k) continue;
      if (e.art === 'platsch') { const x = e.x / 1000, y = e.y / 1000; for (const s of [-1, 0, 1]) this.teilchen.staub(x + s * 0.5, y, 12, 1.5, s); this.teilchen.streifen(x, y + 0.3, 12, WEISS, 0.7, 0.4); continue; }
      const f = this.figuren[e.wer];
      if (!f) continue;
      f.ereignis(e, k);
      if (e.art === 'aufprall' && e.angriff === Schlag.SpezialSturz && f.name === 'onno') { this.gewalten.schlageEin(e.x / 1000, e.y / 1000); this.leuchte(e.x / 1000, e.y / 1000 + 1, BLITZLICHT, einstellungen.ruhig ? 1.4 : 4, 0.45); }
      let s = this.spezial.ereignis(e, k, f.farbe);
      if (e.art === 'treffer' && e.angriff === Schlag.WurfVorn) {
        // Adnaya schreit ihn weg, Beepbob drückt mit der Kanone ab
        const wirft = this.figuren[e.von], kw = z.kaempfer[e.von], was = wirft?.name === 'adnaya' ? Wurfding.Schall : wirft?.name === 'kai' ? Wurfding.Plasma : -1;
        if (wirft && kw && was >= 0) s = this.spezial.ereignis({ art: 'geworfen', wer: e.von, was }, kw, wirft.farbe) ?? s;
      }
      if (s) {
        if (s.welle > 0) this.druckwelle(s.x, s.y, s.welle);
        if (s.licht) this.leuchte(s.x, s.y, s.licht, s.hell ?? 2, s.dauer ?? 0.35);
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : s.ruck);
      }
      if (e.art === 'treffer') {
        const x = e.x / 1000, y = e.y / 1000, kraft = Math.min(1, e.wucht / 560);
        const von = e.angriff === Schlag.Blitz ? BLITZLICHT : this.figuren[e.von]?.farbe ?? f.farbe;
        if (e.angriff < Schlag.SpezialStand) this.figuren[e.von]?.trifft(kraft);
        if (e.angriff !== Schlag.Blitz) this.figuren[e.von]?.glut.treffer();
        const gross = e.angriff !== Schlag.Blitz;      // Beim Blitz macht schon der Einschlag das ganze Licht
        this.teilchen.einschlag(x, y, gross ? kraft : 0.2, e.stossX, e.stossY, von, einstellungen.ruhig);
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.03 + kraft * 0.30);
        // Der Treffer mit vollem Balken: Die Welt wird kurz dunkel, noch bevor die Figur hinausfliegt
        if (e.raus) {
          this.dunkel = einstellungen.ruhig ? 0.25 : 0.8;
          if (!einstellungen.ruhig) {
            this.einschlagZeit = 0.11;
            this.einschlagOrt.set(x, y, 0);
            const c = von, m = Math.max(c.r, c.g, c.b, 0.01);
            this.nach.einschlagFarbe.setRGB(c.r / m, c.g / m, c.b / m).multiplyScalar(1.1);
            this.nach.einschlag.w = Math.random();
          }
        }
        if (gross) this.leuchte(x, y, von, 0.5 + kraft * 2.4, 0.16 + kraft * 0.3);
        if (gross && (kraft > 0.5 || e.raus)) {
          const g = e.raus ? 1 : kraft;
          this.teilchen.feuer(x, y, 0.42 + g * 0.5, von, 0.34 + g * 0.2, 5);
          this.teilchen.glut(x, y, Math.round(8 + g * 14), von, 1.2);
          if (!einstellungen.ruhig) {
            this.teilchen.streifen(x, y, 6 + g * 12, von, 0.8, 0.22);
            this.teilchen.streifen(x, y, 3 + g * 6, WEISS, 0.9, 0.16);
          }
        }
        if (!gross) continue;
        if (kraft > 0.36) this.druckwelle(x, y, 0.012 + kraft * 0.03);
        else druck.stoss(x, y, 7 + kraft * 26, 1.9);
        if (kraft > 0.5) this.scheuche(x, y);
      }
      if (e.art === 'block') {
        const x = e.x / 1000, y = e.y / 1000, r = einstellungen.ruhig;
        this.teilchen.einschlag(x, y, e.perfekt ? 0.42 : 0.10 + e.schaden * 0.012, (k.x - (z.kaempfer[e.von]?.x ?? 0)) * -1, 260, e.perfekt ? PERFEKT : f.farbe, r);
        this.ruck = Math.max(this.ruck, r ? 0 : 0.03 + e.schaden * 0.004);
        if (e.perfekt) { this.druckwelle(x, y, 0.02); if (!r) this.teilchen.streifen(x, y, 9, PERFEKT, 0.9, 0.24); }
        this.leuchte(x, y, e.perfekt ? PERFEKT : f.farbe, e.perfekt ? 2.5 : 0.7, 0.25);
      }
      if (e.art === 'schildbruch') {
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.28);
        this.druckwelle(k.x / 1000, f.mitte.y, 0.03);
        this.leuchte(k.x / 1000, f.mitte.y, f.farbe, 3, 0.45);
        this.teilchen.glut(k.x / 1000, f.mitte.y, 14, f.farbe, 1.3);
      }
      if (e.art === 'griffstoss') {
        this.figuren[e.von]?.stosse();
        this.teilchen.einschlag(k.x / 1000, f.mitte.y, 0.04, k.blick * -100, 60, this.figuren[e.von]?.farbe ?? f.farbe, einstellungen.ruhig);
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.025);
      }
      if (e.art === 'landung' && e.hart) {
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.13);
        this.scheuche(k.x / 1000, k.y / 1000);
      }
      if (e.art === 'hinaus') {
        z.kaempfer.forEach((o, i) => { if (i !== e.wer && o.leben > 0 && !verbuendet(z, i, e.wer)) this.figuren[i]?.freue(); });
        this.dunkel = einstellungen.ruhig ? 0.3 : 1;
        // Die Säule kommt vom Bildrand herein, dort wo sie verschwunden ist
        const x = MathUtils.clamp(e.x / 1000, -14.5, 14.5), y = MathUtils.clamp(e.y / 1000, -5.5, 11);
        const l = Math.hypot(-x, 2 - y) || 1;
        this.teilchen.rauswurf(x, y, -x / l, (2 - y) / l, f.farbe, einstellungen.ruhig);
        this.ruck = Math.max(this.ruck, einstellungen.ruhig ? 0 : 0.34);
        this.druckwelle(x, y, 0.045);
        this.leuchte(MathUtils.clamp(x, -9, 9), MathUtils.clamp(y, 0.5, 7), f.farbe, 9, 0.9);
        const rx = -x / l, ry = (2 - y) / l;
        this.teilchen.feuer(x + rx * 1.5, y + ry * 1.5, 1.7, f.farbe, 0.8, 8);
        this.teilchen.glut(x + rx * 2, y + ry * 2, 34, f.farbe, 2.6);
      }
    }
  }

  /** `tempo` unter 1 ist Zeitlupe: Figuren und Funken langsamer, die Kamera nicht. */
  zeichne(dt: number, alt: Zustand, neu: Zustand, a: number, messen = true, tempo = 1): void {
    if (messen) this.waechter.bild(dt);
    const echt = Math.min(dt, 0.1), t = echt * tempo;
    this.zeit += t;
    gemeinsam.uZeit.value = this.zeit;
    // Die Böe schwillt weich an. Schon während der Warnung frischt es auf.
    const ziel = this.ort === 'traeger' ? 0 : boe(neu) / 100 + (neu.windLage === 1 ? neu.windRichtung * 0.13 : 0);
    this.boe = MathUtils.damp(this.boe, ziel, 5, t);
    const s = Math.abs(this.boe) < 0.004 ? 0 : this.boe;
    gemeinsam.uBoe.value = s;
    gemeinsam.uWind.value = (0.34 + 0.13 * Math.sin(this.zeit * 0.43) + 0.07 * Math.sin(this.zeit * 1.1)) * (1 - Math.abs(s)) + s * 1.25;
    const n = gemeinsam.uNass;
    n.value = Math.abs(s) > 0.3 ? Math.min(1, n.value + t * 0.75) : n.value < 0.01 ? 0 : n.value * Math.exp(-t / 11);
    gemeinsam.uWeg.value += t * (1.78 * (1 - Math.abs(s)) + s * 15);
    this.sturm.visible = Math.abs(s) > 0.16;
    this.platsch.visible = this.ort === 'dachgarten' && (this.sturm.visible || n.value > 0.05);
    const jubelt = neu.kaempfer.some((k, i) => i < this.aktiv && k.lage === Lage.Sieg);
    const kampf = this.gestartet && this.aktiv > 1 && !jubelt ? 1 : 0;
    gemeinsam.uKampf.value = Math.abs(gemeinsam.uKampf.value - kampf) < 0.004 ? kampf : MathUtils.damp(gemeinsam.uKampf.value, kampf, 2.5, echt);
    this.himmel.schritt(t, einstellungen.ruhig);
    if (this.ort === 'dachgarten') this.arena.schritt(t, this.zeit, neu.windLage, neu.windRichtung);
    druck.schritt(t);
    const gestellt = stelle(ARENEN[this.ort], neu);
    const titel = !this.gestartet && !this.fest;
    flaechen.jetzt = gestellt.plattformen;
    this.etagen.schritt(t, neu, a, this.ort, this.zeit);
    if (this.ort === 'leuchtturm') {
      this.turm!.schritt(t, neu, a, einstellungen.ruhig, this.kamera);
      n.value = this.turm!.nass;
      this.himmel.unruhig = neu.flutLage > 0;
    }
    if (this.ort === 'traummond') this.mond!.schritt(t, neu, a);
    if (this.ort === 'burgruine') { this.burg!.schritt(t, neu, a); this.drachen?.schritt(t, this.kamera, true, neu, a); this.zeigeSpiegel(t, alt, neu, a); }
    if (this.ort === 'traeger') {
      const s = this.schiff!;
      s.schritt(t, neu, a);
      this.himmel.lage(-s.schraeg * (einstellungen.ruhig ? 0.12 : 0.30), s.sonnenort, s.sonne);
      gemeinsam.uSonnenfarbe.value.setRGB(1.75 + s.sonne * 1.1, 1.72 + s.sonne * 0.2, 1.70 - s.sonne * 0.6);
    }
    this.schwebt = MathUtils.damp(this.schwebt, neu.schwebeLage === 2 ? 1 : 0, neu.schwebeLage === 2 ? 2 : 9, t);
    if (this.schwebt > 0.3) neu.kaempfer.forEach((k, i) => {
      const v = alt.kaempfer[i], dx = v ? k.vx - v.vx : 0, dy = v ? k.vy - v.vy : 0;
      if (i < this.aktiv && k.boden < 0 && k.lage === Lage.Luft && Math.abs(dx) + Math.abs(dy) > 4 && Math.random() < t * 45) this.mond?.schub(k.x / 1000, k.y / 1000, Math.sign(dx), Math.sign(dy));
    });
    this.heldDreh += this.heldSchwung * echt;
    this.heldSchwung *= Math.exp(-echt * 2.6);
    this.figuren.forEach((f, i) => {
      f.fest = this.gestartet || i ? null : this.heldDreh;
      f.schwebt = this.schwebt;
      f.vor = MathUtils.damp(f.vor, neu.beute === i ? krallentiefe(neu.kaempfer[i]!.x / 1000) : 0, neu.beute === i ? 17 : 7, t);
      // Jeder sieht den nächsten Gegner an
      let nah = 1e9;
      f.schau = null;
      this.figuren.forEach((o, j) => {
        if (i === j || j >= this.aktiv || !o.gruppe.visible || verbuendet(neu, i, j)) return;
        const d = f.mitte.distanceTo(o.mitte);
        if (d < nah) { nah = d; f.schau = this.blicke[i]!.copy(o.mitte); f.schau.y += 0.55; }
      });
    });
    // Wer greift wen? Beide müssen es wissen, bevor sich einer bewegt
    const dabei = this.figuren.slice(0, this.aktiv), masse = dabei.map((f) => f.griff.mass), wert = dabei.map((f) => f.werte), namen = dabei.map((f) => f.name);
    for (const f of dabei) f.packt = f.gehaltenVon = null;
    dabei.forEach((f, i) => {
      const g = neu.kaempfer[i] && griffpaar(neu, alt, a, i, masse, wert, namen), k = neu.kaempfer[i];
      if (!g || !k) return;
      f.packt = g.paar;
      if (k.lage !== Lage.Greifen) dabei[g.mit]!.gehaltenVon = g.paar;
    });
    for (const f of dabei) f.wehre(t);
    neu.kaempfer.forEach((kn, i) => {
      if (i < this.aktiv) this.figuren[i]?.schritt(t, this.zeit, alt.kaempfer[i] ?? kn, kn, a);
    });
    if (this.ohneFiguren) { for (const f of this.figuren) f.gruppe.visible = false; for (const s of this.spiegel) if (s) s.bild.gruppe.visible = false; }
    this.ringe.schritt(t, this.zeit, this.figuren, neu, this.aktiv, this.ich >= 0 ? [this.ich] : this.zuZweit ? [0, 1] : [], this.gestartet && this.aktiv > 1 ? gemeinsam.uKampf.value : 0);
    this.spezial.schritt(t, this.zeit, neu, a, this.figuren);
    // Solange das Dach herunterkommt, wird es düster und die Erde bebt
    if (neu.geschosse.some((g) => g.art === Wurfding.Hagel || g.art === Wurfding.Schornstein)) {
      this.dunkel = Math.max(this.dunkel, einstellungen.ruhig ? 0.12 : 0.36);
      if (!einstellungen.ruhig) this.ruck = Math.max(this.ruck, 0.022);
    }
    // Solange jemand auf dem Mond reitet, liegt die Welt im Mondlicht. Etwas heller als früher, damit alle gut zu sehen sind.
    const mond = neu.kaempfer.some(reitet);
    this.nacht = MathUtils.damp(this.nacht, mond ? (einstellungen.ruhig ? 0.4 : 0.68) : 0, mond ? 6 : 3.2, t);
    this.dunkel = Math.max(this.dunkel, this.gewalten.schritt(t, neu, a, this.figuren.slice(0, this.aktiv)));
    this.teilchen.schritt(t);
    this.fuehreKamera(echt, neu);
    this.wellen.forEach((o, i) => {
      o.alter += t;
      const w = o.alter / 0.42, ziel = this.nach.wellen[i]!;
      if (w >= 1) { ziel.w = 0; return; }
      const p = this.t.copy(o.ort).project(this.kamera);
      ziel.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, 0.05 + w * 0.42, o.kraft * (1 - w) ** 1.5);
    });
    this.lichter.forEach((l, i) => {
      l.alter += t;
      gemeinsam.uKnall.value[i]!.w = l.alter < l.dauer ? l.kraft * (1 - l.alter / l.dauer) ** 2 : 0;
    });
    // Läuft in echter Zeit, sonst stünde das Bild in der Zeitlupe
    if (this.einschlagZeit > 0) {
      this.einschlagZeit -= echt;
      const p = this.t.copy(this.einschlagOrt).project(this.kamera);
      this.nach.einschlag.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, this.einschlagZeit > 0 ? Math.min(1, this.einschlagZeit / 0.045) : 0, this.nach.einschlag.w);
    } else this.nach.einschlag.z = 0;
    this.dunkel *= Math.exp(-t * 5);

    this.szene.updateMatrixWorld();
    if (this.schattenAlt) {
      this.schatten.arena(this.r, this.szene);
      this.schattenAlt = false;
    }
    const da = this.figuren.filter((f, i) => i < this.aktiv && f.gruppe.visible);
    if (da.length) this.schatten.figur(this.r, this.szene, da.map((f) => f.mitte));
    if (titel) this.kamera.layers.disable(EBENE_FIGUR); else this.kamera.layers.enable(EBENE_FIGUR);
    this.nach.zeichne(this.szene, this.kamera, this.zeit, this.dunkel, this.nacht, titel ? { kamera: this.heldkamera, misch: this.misch, nah: this.menuekamera.nah } : null);
  }

  /** Ausschnitt für mehrere Figuren: alle im Bild, unten Platz für die Anzeige. */
  private rahmen(dt: number, neu: Zustand): void {
    const k = this.kamera, tan = Math.tan(MathUtils.degToRad(k.fov / 2));
    const sieger = neu.phase === Phase.Vorbei && neu.phaseZeit > 40 ? this.figuren[neu.sieger] : undefined;
    const meine = !sieger && this.ich >= 0 && this.ich < this.aktiv ? this.figuren[this.ich] : undefined, ich = meine?.da ? this.imBild(meine) : null;
    // Die eigene Figur bleibt in der Mitte des Bildes: höchstens so weit rückt sie zum Rand, in Anteilen der halben Bildbreite und -höhe
    const zone = 0.5, seite = 2.9, hoch = 2.7, weiteste = ich ? (k.aspect < 1.6 ? 29 : 25) : 36;
    const fern = weiteste * tan * (1 + zone), fernX = fern * k.aspect - seite, fernY = fern - hoch;
    let x0 = 99, x1 = -99, y0 = 99, y1 = -99;
    this.figuren.forEach((f, i) => {
      if (sieger ? f !== sieger : i >= this.aktiv || !f.da) { this.zaehlt[i] = 1; this.fernseit[i] = 0; return; }
      let { x, y } = this.imBild(f);
      // Nur wer nah ist, zählt: Passt jemand seitlich länger nicht ins Bild, geht die Kamera wieder nah heran. Zurück kommt er schon
      // ein Stück vor der Grenze, sonst pumpt das Bild
      if (ich && f !== meine) {
        const weg = Math.abs(x - ich.x), raus = this.fernseit[i]! > 0.7;
        this.fernseit[i] = weg > fernX + 0.5 ? this.fernseit[i]! + dt : raus && weg > fernX * 0.86 ? 1 : 0;
        this.zaehlt[i] = MathUtils.damp(this.zaehlt[i] ?? 1, this.fernseit[i]! > 0.7 ? 0 : 1, this.fernseit[i]! > 0.7 ? 1.6 : 4, dt);
        x = ich.x + (MathUtils.clamp(x, ich.x - fernX, ich.x + fernX) - ich.x) * this.zaehlt[i]!;
        y = ich.y + (MathUtils.clamp(y, ich.y - fernY, ich.y + fernY) - ich.y) * this.zaehlt[i]!;
      }
      // Über dem Gepackten braucht der Drache Platz im Bild
      if (i === neu.beute) y += 2.6;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    });
    if (x0 > x1) return;
    // Am Leuchtturm muss man von unten immer sehen, wo die Scheibe gerade ist
    if (this.ort === 'leuchtturm' && !sieger) y1 = Math.max(y1, 4.6);
    let halbX = (x1 - x0) / 2 + seite, halbY = (y1 - y0) / 2 + hoch;
    if (ich) {
      halbX = Math.max(halbX, (Math.max(x1 - ich.x, ich.x - x0) + seite) / (1 + zone));
      halbY = Math.max(halbY, (Math.max(y1 - ich.y, ich.y - y0) + hoch) / (1 + zone));
    }
    let abstand = Math.max(halbY, halbX / k.aspect) / tan;
    // Unten verdecken die Prozentanzeigen ein Stück, oben steht der Name über dem Kopf
    if (!sieger) abstand = Math.max(abstand, (y1 - y0 + 3.4) / (2 * tan * 0.80));
    const frei = sieger ? null : this.frei;
    if (frei) abstand = Math.max(abstand, (x1 - x0 + 1.5) / (2 * k.aspect * tan * (frei.bis - frei.von)));
    abstand = sieger ? 8.2 : MathUtils.clamp(abstand, 11.6, weiteste);
    const H = abstand * tan, W = H * k.aspect;
    let x = (x0 + x1) / 2, y = (y0 + y1) / 2 + (sieger ? 0.25 : 0.35) - (sieger ? 0 : abstand * 0.022);
    if (sieger) x -= 1.5;     // Platz für die Schrift
    if (!sieger) { x *= 0.93; y = Math.max(y, 0.9 - abstand * 0.02); y = Math.max(Math.min(y, y0 - 1.2 + 0.64 * H), y1 + 2.2 - 0.96 * H); }
    if (frei) {
      // Die Kamera schwenkt so weit, dass möglichst alle neben den Tasten stehen
      x = Math.max(x, x1 + 0.75 - (frei.bis - 0.5) * 2 * W);
      x = Math.min(x, x0 - 0.75 + (0.5 - frei.von) * 2 * W);
    }
    if (ich) {
      x = MathUtils.clamp(x, ich.x - zone * W, ich.x + zone * W);
      y = MathUtils.clamp(y, ich.y - zone * H, ich.y + zone * H);
    }
    if (frei) {
      const links = ich?.x ?? x0, rechts = ich?.x ?? x1;
      x = Math.max(x, rechts + 0.75 - (frei.bis - 0.5) * 2 * W);
      x = Math.min(x, links - 0.75 + (0.5 - frei.von) * 2 * W);
      // Steht jemand außen auf der Tastenseite, rutscht das Bild hoch, bis die Füße über den Tasten sind. Aber nie so weit, dass oben jemand verschwindet
      const aussen = 0.5 + (frei.von < 1 - frei.bis ? x1 - x : x - x0) / (2 * W), fuss = y0 - 0.95 - (0.5 - frei.oben) * 2 * H;
      y -= Math.min(Math.max(0, y - fuss) * MathUtils.smoothstep(aussen, 0.52, 0.68), Math.max(0, y + H - y1 - 2.2));
    }
    let flink = abstand > this.abstand ? 5.5 : 2.2;
    const nah = this.nahZeit > 0;
    if (nah) {
      this.nahZeit -= dt;
      ({ x, y } = this.nahOrt);
      abstand = 7.2;
      flink = 13;
    }
    this.abstand = MathUtils.damp(this.abstand, abstand, flink, dt);
    this.blick.x = MathUtils.damp(this.blick.x, x, flink + 1, dt);
    this.blick.y = MathUtils.damp(this.blick.y, y, flink + 1, dt);
    // Egal wie schnell sie fliegt: Die eigene Figur bleibt im Bild. Nach dem Wiedererscheinen gleitet die Kamera erst hin
    this.halt = ich && !nah ? Math.min(1, this.halt + dt / 0.7) : 0;
    if (ich && this.halt > 0) {
      const g = MathUtils.lerp(4, 0.68, this.halt) * this.abstand * tan;
      this.blick.x = MathUtils.clamp(this.blick.x, ich.x - g * k.aspect, ich.x + g * k.aspect);
      this.blick.y = MathUtils.clamp(this.blick.y, ich.y - g, ich.y + g);
    }
  }

  /** Stelle einer Figur für die Kamera, begrenzt auf die Arena. */
  private imBild(f: FigurBild): { x: number; y: number } {
    const g = ARENEN[this.ort].grenze;
    return { x: MathUtils.clamp(f.mitte.x, g.links / 1000 + 3, g.rechts / 1000 - 3), y: MathUtils.clamp(f.mitte.y, -7, 13) };
  }

  /** Von hier aus steht die eigene Figur groß rechts neben dem Menü. */
  private heldenblick(): { x: number; y: number; vorn: number } {
    const k = this.kamera, s = this.zeit, tan = Math.tan(MathUtils.degToRad(k.fov / 2)), o = this.figuren[0]!.gruppe.position;
    const halb = sichtHoehe(this.figuren[0]!.name) / 1000 * 1.12 / 1.14, vorn = Math.max(halb / tan, 3.4), sicht = vorn * tan;
    return { x: o.x - (k.aspect > 1.2 ? 0.5 : 0) * sicht * k.aspect + Math.sin(s * 0.16) * 0.05, y: o.y + sicht * 0.56 + Math.sin(s * 0.21) * 0.03, vorn };
  }

  /** Hauptmenü: Figur und Arena sieht dieselbe Kamera, aber in zwei Bildern, damit nur die Arena dunkler wird. */
  private fuehreMenue(dt: number): void {
    const k = this.kamera, h = this.heldkamera, f = this.figuren[0]!;
    this.misch = this.menuekamera.schritt(dt, this.zeit, k, this.ort, f.gruppe.position, sichtHoehe(f.name) / 1000, einstellungen.ruhig);
    h.position.copy(k.position); h.quaternion.copy(k.quaternion); h.fov = k.fov;
    h.updateProjectionMatrix();
  }

  private fuehreKamera(dt: number, neu: Zustand): void {
    const k = this.kamera;
    if (this.fest) {
      k.position.copy(this.fest.auge);
      k.lookAt(this.fest.ziel);
      k.updateProjectionMatrix();
      return;
    }
    if (!this.gestartet) return this.fuehreMenue(dt);
    if (k.fov !== 30) k.fov = 30;
    const p = this.mitte.copy(this.figuren[0]!.mitte), vx = neu.kaempfer[0]!.vx * 0.06;
    const schmal = MathUtils.clamp(1.78 / k.aspect, 0.8, 1.7);
    if (this.aktiv > 1) this.rahmen(dt, neu);
    else {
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
    }
    this.einflug = Math.min(1, this.einflug + dt / 1.9);
    const e = 1 - (1 - this.einflug) ** 3;
    const s = this.zeit;
    // Ein Kampf beginnt nah an der eigenen Figur, dann fährt die Kamera zurück
    const { x: tx, y: ty, vorn } = this.heldenblick();
    const nx = this.blick.x + Math.sin(s * 0.31) * 0.12, ny = this.blick.y + 0.75 + Math.sin(s * 0.43) * 0.06;
    this.ruck *= Math.exp(-dt * 11);
    const rx = Math.sin(s * 91) * this.ruck, ry = Math.cos(s * 77) * this.ruck;
    k.position.set(MathUtils.lerp(tx, nx, e) + rx, MathUtils.lerp(ty, ny, e) + ry, MathUtils.lerp(vorn, this.abstand, e));
    // Bei Flut bleibt die Kamera über dem Wasser
    if (this.ort === 'leuchtturm') k.position.y = Math.max(k.position.y, this.turm!.pegel + 2.6);
    k.lookAt(MathUtils.lerp(tx, this.blick.x, e) + rx * 0.6, MathUtils.lerp(ty + 0.12, this.blick.y, e) + ry * 0.6, 0);
    // Das Trägerschiff rollt: Das Deck kippt, und die Erde kippt dahinter noch weiter
    if (this.ort === 'traeger') k.rotateZ(this.schiff!.schraeg * (einstellungen.ruhig ? 0.09 : 0.27));
    k.updateProjectionMatrix();
  }

  /** Arena-Editor: was an dieser Stelle des Bildes (-1 bis 1) zu sehen ist und wo es im Raum liegt. Himmel, Funken und Nebel zählen nicht. */
  sucheBei(x: number, y: number): { ort: Vector3; name: string } | null {
    const strahl = new Raycaster();
    strahl.setFromCamera(new Vector2(x, y), this.kamera);
    strahl.layers.set(EBENE_WELT);
    strahl.layers.enable(EBENE_FIGUR);
    const sichtbar = (o: Object3D | null): boolean => !o || (o.visible && sichtbar(o.parent));
    const da: Mesh[] = [];
    this.szene.traverse((o) => { if (o instanceof Mesh && o !== this.himmel.netz && sichtbar(o)) da.push(o); });
    const t = strahl.intersectObjects(da, false)[0];
    if (!t) return null;
    let o: Object3D | null = t.object;
    while (o && !o.name) o = o.parent;
    return { ort: t.point, name: o?.name ?? '' };
  }

  /** Nur für Prüfungen: Zeichenaufrufe und Dreiecke des letzten Bildes. */
  info(): { stufe: Stufe; faktor: number; aufrufe: number; dreiecke: number; pixel: [number, number] } {
    return { stufe: this.stufe, faktor: this.waechter.faktor, aufrufe: this.r.info.render.calls, dreiecke: this.r.info.render.triangles, pixel: [this.flaeche.width, this.flaeche.height] };
  }

  /** Die erste Figur, für Prüfbilder. */
  /** Wie stark die Waffe gerade leuchtet, 0 bis 1. Der Ton richtet sich danach. */
  waffenglut(i: number): number { return this.figuren[i]?.glut.hitze.zeigt ?? 0; }
  get tilda(): FigurBild { return this.figuren[0]!; }
  get himmelbild(): Himmel { return this.himmel; }
  get zeichner(): WebGLRenderer { return this.r; }
}
