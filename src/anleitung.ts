/** Anleitung in den Einstellungen: alle Angriffe und Kombos der gespielten Figur, passend zum benutzten Gerät. */
import { Schlag } from './regeln/angriffe';
import { FIGUREN, GRIFF as WERTE_GRIFF } from './regeln/werte';
import { beschrifte, type TextSchluessel } from './texte';

export type FigurName = keyof typeof FIGUREN;
export type Geraet = 'tastatur' | 'links' | 'rechts' | 'controller' | 'finger';
export const GERAETE = ['tastatur', 'links', 'rechts', 'controller', 'finger'] as const;

type Zeichen = 'hoch' | 'runter' | 'vor' | 'zurueck' | 'springen' | 'angriff' | 'schild';
/** Was man zugleich drückt. */
type Druck = readonly Zeichen[];

interface Zug { name: TextSchluessel; druck: readonly Druck[]; schlag?: number; halten?: boolean; luft?: boolean }
export interface Kombo {
  name: TextSchluessel;
  druck: readonly Druck[];
  schlaege: readonly number[];
  /** Zwischen diesen Prozentzahlen des Gegners trifft alles. `tests/anleitung.test.ts` spielt es nach. */
  ab: number;
  bis: number;
  /** Für den Test: erster Schlag und Folgen aus `tests/kombos.ts`. */
  probe: readonly [string, ...string[]];
}
interface Anleitung { titel: TextSchluessel; stil: TextSchluessel; boden: readonly Zug[]; wucht: readonly Zug[]; luft: readonly Zug[]; griff: readonly Zug[]; kombos: readonly Kombo[] }

const GRIFF: Druck = ['schild', 'angriff'];

/** Jede neue Figur braucht hier einen Eintrag, sonst meldet sich die Typprüfung. */
export const ANLEITUNGEN: Record<FigurName, Anleitung> = {
  tilda: {
    titel: 'tildaTitel', stil: 'tildaStil',
    boden: [
      { name: 'zugLeicht', druck: [['angriff']], schlag: Schlag.Leicht },
      { name: 'zugSeite', druck: [['vor', 'angriff']], schlag: Schlag.Seite },
      { name: 'zugHoch', druck: [['hoch', 'angriff']], schlag: Schlag.Hoch },
      { name: 'zugTief', druck: [['runter', 'angriff']], schlag: Schlag.Tief },
      { name: 'zugLauf', druck: [['vor'], ['angriff']], schlag: Schlag.Lauf },
    ],
    wucht: [
      { name: 'zugWuchtSeite', druck: [['vor', 'angriff']], schlag: Schlag.WuchtSeite, halten: true },
      { name: 'zugWuchtHoch', druck: [['hoch', 'angriff']], schlag: Schlag.WuchtHoch, halten: true },
      { name: 'zugWuchtTief', druck: [['runter', 'angriff']], schlag: Schlag.WuchtTief, halten: true },
    ],
    luft: [
      { name: 'zugLuftNeutral', druck: [['angriff']], schlag: Schlag.LuftNeutral, luft: true },
      { name: 'zugLuftVorn', druck: [['vor', 'angriff']], schlag: Schlag.LuftVorn, luft: true },
      { name: 'zugLuftHinten', druck: [['zurueck', 'angriff']], schlag: Schlag.LuftHinten, luft: true },
      { name: 'zugLuftHoch', druck: [['hoch', 'angriff']], schlag: Schlag.LuftHoch, luft: true },
      { name: 'zugLuftTief', druck: [['runter', 'angriff']], schlag: Schlag.LuftTief, luft: true },
    ],
    griff: [
      { name: 'zugWurfVorn', druck: [GRIFF, ['vor']], schlag: Schlag.WurfVorn },
      { name: 'zugWurfZurueck', druck: [GRIFF, ['zurueck']], schlag: Schlag.WurfZurueck },
      { name: 'zugWurfHoch', druck: [GRIFF, ['hoch']], schlag: Schlag.WurfHoch },
      { name: 'zugWurfTief', druck: [GRIFF, ['runter']], schlag: Schlag.WurfTief },
    ],
    kombos: [
      { name: 'komboDoppel', druck: [['angriff'], ['angriff']], schlaege: [Schlag.Leicht, Schlag.Nachschlag], ab: 0, bis: 60, probe: ['Leicht', 'Nachschlag'] },
      { name: 'komboKette', druck: [['hoch', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Hoch, Schlag.Hoch], ab: 0, bis: 45, probe: ['Hoch', 'Hoch'] },
      { name: 'komboHimmel', druck: [GRIFF, ['hoch'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftHoch], ab: 15, bis: 105, probe: ['WurfHoch', 'LuftHoch'] },
      { name: 'komboWurfHaken', druck: [GRIFF, ['runter'], ['hoch', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Hoch], ab: 30, bis: 105, probe: ['WurfTief', 'Hoch'] },
      { name: 'komboFeger', druck: [['runter', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Tief, Schlag.Hoch], ab: 60, bis: 105, probe: ['Tief', 'Hoch'] },
      { name: 'komboDachstuhl', druck: [GRIFF, ['runter'], ['hoch', 'angriff'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Hoch, Schlag.LuftHoch], ab: 60, bis: 90, probe: ['WurfTief', 'Hoch', 'LuftHoch'] },
      { name: 'komboSturm', druck: [['runter', 'angriff'], ['hoch', 'angriff'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.Tief, Schlag.Hoch, Schlag.LuftHoch], ab: 75, bis: 105, probe: ['Tief', 'Hoch', 'LuftHoch'] },
    ],
  },
};

const PFEILE = { hoch: '↑', runter: '↓', vor: '→', zurueck: '←' };
/** Aufschrift je Gerät. Namen aus der Texttabelle stehen mit @ davor. */
const TASTEN: Record<Geraet, Record<Zeichen, string>> = {
  tastatur: { hoch: 'W', runter: 'S', vor: 'D', zurueck: 'A', springen: '@leertaste', angriff: 'J', schild: 'L' },
  links: { hoch: 'W', runter: 'S', vor: 'D', zurueck: 'A', springen: '@leertaste', angriff: 'F', schild: 'H' },
  rechts: { ...PFEILE, springen: 'M', angriff: ',', schild: '@minustaste' },
  controller: { ...PFEILE, springen: 'Y', angriff: 'A', schild: 'RB' },
  finger: { ...PFEILE, springen: '@springen', angriff: '@angriff', schild: '@schild' },
};

function el(art: string, klasse = '', inhalt = ''): HTMLElement {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (inhalt) e.textContent = inhalt;
  return e;
}
const et = (art: string, klasse: string, s: TextSchluessel) => beschrifte(el(art, klasse), s);

/** Baut die beiden Bereiche und gibt zurück, wie die Figur heißt. */
export function baueAnleitung(ziel: HTMLElement, figur: FigurName, geraet: Geraet, immer: boolean, schalte: () => void): TextSchluessel {
  const a = ANLEITUNGEN[figur], w = FIGUREN[figur];
  const taste = (z: Zeichen) => {
    const s = TASTEN[geraet][z], k = `taste ${z}`;
    return s.startsWith('@') ? et('kbd', k, s.slice(1) as TextSchluessel) : el('kbd', k, s);
  };
  const folge = (druck: readonly Druck[], halten = false) => {
    const f = el('span', 'folge');
    druck.forEach((d, i) => {
      if (i) f.append(el('i', 'dann', '›'));
      const g = el('span', 'zugleich');
      d.forEach((z, n) => { if (n) g.append(el('i', '', '+')); g.append(taste(z)); });
      f.append(g);
    });
    if (halten) f.append(et('em', '', 'halten'));
    return f;
  };
  const schaden = (n: number) => (n >= Schlag.WurfVorn ? w.wuerfe[n - Schlag.WurfVorn]! : w.angriffe[n]!).schaden;
  /** Bereich zum Auf- und Zuklappen. Was offen ist, bleibt es auch beim Wechsel des Geräts. */
  const bereich = (name: 'moves' | 'kombos', ueber: TextSchluessel, offen: boolean) => {
    const d = document.createElement('details'), s = et('summary', '', ueber);
    d.className = `bereiche ${name}`;
    d.open = ziel.querySelector<HTMLDetailsElement>(`details.${name}`)?.open ?? offen;
    d.append(s);
    return d;
  };
  const moves = bereich('moves', 'teilMoves', true), kombos = bereich('kombos', 'teilKombos', false);
  const teil = (ueber: TextSchluessel, hinweis: TextSchluessel | null, zeilen: HTMLElement[]) => {
    moves.append(et('h3', '', ueber));
    if (hinweis) moves.append(et('p', 'hilfe', hinweis));
    moves.append(...zeilen);
  };
  const reihe = (name: TextSchluessel, druck: readonly Druck[], zahl = '', halten = false) => {
    const r = el('div', 'zug');
    r.append(et('span', 'wie', name), folge(druck, halten), el('b', '', zahl));
    return r;
  };
  const zug = (z: Zug) => reihe(z.name, z.druck, `${schaden(z.schlag!)}${z.halten ? '+' : ''} %`, z.halten);

  ziel.replaceChildren(moves, kombos);
  moves.append(et('p', 'hilfe', a.stil), et('p', 'hilfe', 'lesehilfe'));
  if (geraet === 'links' || geraet === 'rechts') moves.append(et('p', 'hilfe', 'hilfeZwei'));
  // Der Schalter sagt selbst, was gerade gilt
  const schalter = document.createElement('button');
  schalter.type = 'button';
  schalter.className = 'schalter';
  schalter.setAttribute('role', 'switch');
  schalter.setAttribute('aria-checked', String(immer));
  schalter.append(et('span', '', immer ? 'kombosImmer' : 'kombosSchaden'), el('i'));
  schalter.addEventListener('click', schalte);
  kombos.append(schalter, et('p', 'hilfe', immer ? 'hilfeImmer' : 'hilfeSchaden'), et('p', 'hilfe', 'hilfeKombos'), ...a.kombos.map((k) => {
    const r = reihe(k.name, k.druck, `${k.schlaege.reduce((s, n) => s + schaden(n), 0)} %`);
    r.classList.add('kombo');
    if (immer) return r;
    // Derselbe Farbverlauf wie im Balken über dem Kopf, hell ist der passende Bereich
    const b = el('span', 'bereich');
    b.style.setProperty('--ab', `${(k.ab * 100) / w.rauswurfAb}%`);
    b.style.setProperty('--bis', `${(k.bis * 100) / w.rauswurfAb}%`);
    const g = el('span', 'wann');
    g.append(b, el('span', '', `${k.ab}–${k.bis} %`));
    r.append(g);
    return r;
  }));
  teil('teilBoden', null, a.boden.map(zug));
  teil('teilGriff', 'hilfeGriff', [reihe('zugPacken', [GRIFF]), reihe('zugStoss', [GRIFF, ['angriff']], `${WERTE_GRIFF.stossSchaden} %`), ...a.griff.map(zug)]);
  teil('teilAbwehr', null, [
    reihe('zugSchild', [['schild']], '', true),
    reihe('zugRolle', [['schild', 'vor']]),
    reihe('zugStelle', [['schild', 'runter']]),
  ]);
  moves.append(et('p', 'hilfe', 'hilfeSchild'), et('p', 'hilfe', 'hilfeAusweichen'));
  teil('teilWucht', 'hilfeWucht', a.wucht.map(zug));
  teil('teilLuft', 'hilfeLuft', a.luft.map(zug));
  teil('teilBewegung', null, [
    reihe('zugSprung', [['springen'], ['springen']]),
    reihe('zugFallen', [['runter']]),
    reihe('zugHochziehen', [['hoch']]),
  ]);
  moves.append(et('p', 'hilfe', 'hilfeKante'), et('p', 'hilfe', 'hilfeBalken'));
  return a.titel;
}
