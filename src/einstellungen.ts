import { gueltigerRing } from './ringe';
import { ARENA_WAHL, type ArenaName } from './regeln/arena';
import { KLEIDER } from './farben';
import { STICK_WEITESTES } from './eingabe/daumen';
import { LERNEN, type Staerke } from './regeln/lernen';
import { gueltigeSchau, neueSchau, type Schau } from './schau';

export const STICK_VORGABE = { stickWeit: 0.25, stickHoch: 0.25 } as const;
export const STAERKEN = Object.keys(LERNEN) as Staerke[];
export type Wahl = 'tilda' | 'onno' | 'adnaya' | 'kai' | 'sojina';
export const WAHL: readonly Wahl[] = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'];
export type Modus = 'computer' | 'zwei' | 'ueben' | 'online' | 'zuschauen';
export const MODI: readonly Modus[] = ['computer', 'online', 'zwei', 'ueben', 'zuschauen'];
export type Stufe = 'niedrig' | 'mittel' | 'hoch' | 'sehrhoch';

export interface Einstellungen {
  qualitaet: 'auto' | Stufe;
  ruhig: boolean;
  knopfGroesse: number;
  knopfDeckkraft: number;
  gespiegelt: boolean;
  /** Digipad mit acht festen Richtungen statt des Sticks. */
  digipad: boolean;
  /** Fester Platz des Sticks oder Digipads: 0 ganz außen und unten, größer heißt weiter zur Mitte und nach oben. Umrechnung in `daumen.ts`. */
  stickWeit: number;
  stickHoch: number;
  /** Sichtbarkeit der Schadensbalken über den Figuren, 0 blendet sie aus. */
  balken: number;
  /** Lautstärke von 0 bis 1. */
  musikLaut: number;
  geraeuschLaut: number;
  /** Zeigt oben links, wie flüssig das Spiel läuft. */
  bildrate: boolean;
  /** Kleine Karte oben, wenn jemand außerhalb des Bildes ist. */
  fernkarte: boolean;
  sprache: 'de' | 'en';
  /** Zuletzt gespielte Art. Der große Spielen-Knopf führt wieder dorthin. */
  zuletzt: Modus;
  /** Zuletzt gewählter Computergegner. */
  gegner: Staerke;
  /** Zuletzt gewählte Figuren: deine und die des Gegners. */
  figuren: [Wahl, Wahl];
  /** Wer bei „Nur Computer“ antritt. */
  schau: Schau<Wahl>;
  /** Design, das jede Figur trägt, siehe `farben.ts`. */
  kleid: Record<Wahl, number>;
  /** Selbst gebauter Skin, den eine Figur trägt, siehe `skins.ts`. */
  skin: Partial<Record<Wahl, { id: string; code: string }>>;
  /** Ringlicht am Boden, 1 bis 10, siehe `ringe.ts`. */
  ring: number;
  /** Zuletzt gewählte Arena. Online entscheidet der Anführer. */
  arena: ArenaName;
  /** Kombos klappen bei jedem Schaden des Gegners. */
  kombosImmer: boolean;
  /** Sturmböen im Kampf. Online entscheidet der Anführer. */
  wind: boolean;
  /** Fassung der gespeicherten Werte. */
  fassung: number;
}

const SCHLUESSEL = 'crush-brawlers-einstellungen';
const STANDARD: Einstellungen = { qualitaet: 'auto', ruhig: false, knopfGroesse: 1, knopfDeckkraft: 0.75, gespiegelt: false, digipad: false, ...STICK_VORGABE, balken: 0.75, musikLaut: 0.6, geraeuschLaut: 0.8, bildrate: false, fernkarte: true, sprache: 'en', zuletzt: 'computer', gegner: 'mittel', figuren: ['tilda', 'onno'], schau: neueSchau(WAHL), kleid: { tilda: 0, onno: 0, adnaya: 0, kai: 0, sojina: 0 }, skin: {}, ring: 1, arena: 'dachgarten', kombosImmer: false, wind: true, fassung: 2 };

function lade(): Einstellungen {
  try {
    const roh: unknown = JSON.parse(localStorage.getItem(SCHLUESSEL) ?? '{}');
    const e = { ...STANDARD };
    if (roh && typeof roh === 'object') {
      const r = roh as Record<string, unknown>;
      if (['auto', 'niedrig', 'mittel', 'hoch', 'sehrhoch'].includes(String(r.qualitaet))) e.qualitaet = r.qualitaet as Einstellungen['qualitaet'];
      if (typeof r.ruhig === 'boolean') e.ruhig = r.ruhig;
      if (typeof r.kombosImmer === 'boolean') e.kombosImmer = r.kombosImmer;
      if (typeof r.wind === 'boolean') e.wind = r.wind;
      if (typeof r.bildrate === 'boolean') e.bildrate = r.bildrate;
      if (typeof r.fernkarte === 'boolean') e.fernkarte = r.fernkarte;
      if (typeof r.gespiegelt === 'boolean') e.gespiegelt = r.gespiegelt;
      if (typeof r.digipad === 'boolean') e.digipad = r.digipad;
      // Bis Fassung 1 wurde Deutsch ungefragt mitgespeichert, das war keine Wahl
      if (r.fassung === 2 && (r.sprache === 'de' || r.sprache === 'en')) e.sprache = r.sprache;
      e.zuletzt = MODI.find((m) => m === r.zuletzt) ?? e.zuletzt;
      e.gegner = STAERKEN.find((s) => s === r.gegner) ?? e.gegner;
      if (Array.isArray(r.figuren) && r.figuren.length === 2 && r.figuren.every((f) => WAHL.includes(f as Wahl))) e.figuren = [...r.figuren] as [Wahl, Wahl];
      e.schau = gueltigeSchau(r.schau, WAHL);
      const kleid = r.kleid as Partial<Record<Wahl, unknown>> | undefined;
      e.kleid = Object.fromEntries(WAHL.map((f) => { const n = Number(kleid?.[f]); return [f, Number.isInteger(n) && n > 0 && n < KLEIDER ? n : 0]; })) as Record<Wahl, number>;
      const skin = r.skin as Partial<Record<Wahl, { id?: unknown; code?: unknown }>> | undefined;
      e.skin = Object.fromEntries(WAHL.flatMap((f) => { const s = skin?.[f]; return typeof s?.id === 'string' && typeof s.code === 'string' ? [[f, { id: s.id, code: s.code }]] : []; }));
      e.ring = gueltigerRing(r.ring);
      e.arena = ARENA_WAHL.find((a) => a === r.arena) ?? e.arena;
      if (typeof r.stickWeit === 'number') e.stickWeit = Math.min(STICK_WEITESTES, Math.max(0, r.stickWeit));
      if (typeof r.stickHoch === 'number') e.stickHoch = Math.min(STICK_WEITESTES, Math.max(0, r.stickHoch));
      if (typeof r.balken === 'number') e.balken = Math.min(1, Math.max(0, r.balken));
      if (typeof r.musikLaut === 'number') e.musikLaut = Math.min(1, Math.max(0, r.musikLaut));
      if (typeof r.geraeuschLaut === 'number') e.geraeuschLaut = Math.min(1, Math.max(0, r.geraeuschLaut));
      if (typeof r.knopfGroesse === 'number') e.knopfGroesse = Math.min(1.5, Math.max(0.9, r.knopfGroesse));
      if (typeof r.knopfDeckkraft === 'number') e.knopfDeckkraft = Math.min(1, Math.max(0.2, r.knopfDeckkraft));
    }
    return e;
  } catch {
    return { ...STANDARD };
  }
}

export const einstellungen = lade();
const hoerer = new Set<() => void>();

export function beiAenderung(f: () => void): void {
  hoerer.add(f);
}

export function aendere(neu: Partial<Einstellungen>): void {
  Object.assign(einstellungen, neu);
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(einstellungen));
  } catch {
    // Privater Modus: gilt dann nur bis zum Schließen.
  }
  hoerer.forEach((f) => f());
}
