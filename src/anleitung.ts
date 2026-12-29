/** Anleitung in den Einstellungen: alle Angriffe und Kombos der gespielten Figur, passend zum benutzten Gerät. */
import { GESCHOSSE, Schlag, Wurfding } from './regeln/angriffe';
import { MOND, FIGUREN, GRIFF as WERTE_GRIFF, STRAHL } from './regeln/werte';

/** Echte Sekunde beim Spieltempo von 80 %. */
const SCHRITTE_JE_SEKUNDE = 48;
import { beschrifte, type TextSchluessel } from './texte';

export type FigurName = keyof typeof FIGUREN;
export type Geraet = 'tastatur' | 'links' | 'rechts' | 'controller' | 'finger';
export const GERAETE = ['tastatur', 'links', 'rechts', 'controller', 'finger'] as const;

type Zeichen = 'hoch' | 'runter' | 'vor' | 'zurueck' | 'springen' | 'angriff' | 'spezial' | 'schild';
/** Was man zugleich drückt. */
type Druck = readonly Zeichen[];

interface Zug { name: TextSchluessel; druck: readonly Druck[]; schlag?: number; halten?: boolean; luft?: boolean }
export interface Kombo {
  name: TextSchluessel;
  druck: readonly Druck[];
  schlaege: readonly number[];
  /** Zwischen diesen Prozentzahlen trifft alles, je Gegner. `null`: klappt nie. `tests/anleitung.test.ts` spielt es nach. */
  gegen: Record<FigurName, readonly [number, number] | null>;
  /** Geht über Adnaya hinweg, auch mit „Kombos klappen immer“. */
  zuKlein?: true;
  /** Für den Test: erster Schlag und Folgen aus `tests/kombos.ts`. */
  probe: readonly [string, ...string[]];
}
interface Anleitung { titel: TextSchluessel; kurz: TextSchluessel; stil: TextSchluessel; boden: readonly Zug[]; wucht: readonly Zug[]; luft: readonly Zug[]; stampfer: readonly (Zug & { hilfe: TextSchluessel })[]; griff: readonly Zug[]; spezial: readonly (Zug & { hilfe: TextSchluessel })[]; kombos: readonly Kombo[] }

const GRIFF: Druck = ['schild', 'angriff'];

/** Jede neue Figur braucht hier einen Eintrag, sonst meldet sich die Typprüfung. */
export const ANLEITUNGEN: Record<FigurName, Anleitung> = {
  tilda: {
    titel: 'tildaTitel', kurz: 'tilda', stil: 'tildaStil',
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
    ],
    stampfer: [
      { name: 'zugDachnagel', druck: [['runter', 'angriff']], schlag: Schlag.LuftTief, luft: true, hilfe: 'hilfeDachnagel' },
      { name: 'zugDachluke', druck: [['runter', 'spezial']], schlag: Schlag.SpezialSturz, luft: true, hilfe: 'hilfeDachluke' },
    ],
    griff: [
      { name: 'zugWurfVorn', druck: [GRIFF, ['vor']], schlag: Schlag.WurfVorn },
      { name: 'zugWurfZurueck', druck: [GRIFF, ['zurueck']], schlag: Schlag.WurfZurueck },
      { name: 'zugWurfHoch', druck: [GRIFF, ['hoch']], schlag: Schlag.WurfHoch },
      { name: 'zugWurfTief', druck: [GRIFF, ['runter']], schlag: Schlag.WurfTief },
    ],
    spezial: [
      { name: 'zugZiegel', druck: [['spezial']], schlag: Schlag.SpezialStand, hilfe: 'hilfeZiegel' },
      { name: 'zugSchlittern', druck: [['vor', 'spezial']], schlag: Schlag.SpezialSeite, hilfe: 'hilfeSchlittern' },
      { name: 'zugHaken', druck: [['hoch', 'spezial']], schlag: Schlag.SpezialHoch, hilfe: 'hilfeHaken' },
      { name: 'zugBlech', druck: [['runter', 'spezial']], schlag: Schlag.SpezialTief, hilfe: 'hilfeBlech' },
      { name: 'zugLawine', druck: [['schild', 'spezial']], schlag: Schlag.Super, hilfe: 'hilfeLawine' },
    ],
    kombos: [
      { name: 'komboDoppel', druck: [['angriff'], ['angriff']], schlaege: [Schlag.Leicht, Schlag.Nachschlag], gegen: { tilda: [0, 60], onno: [0, 105], adnaya: [0, 45], kai: [0, 90], sojina: [0, 75] }, probe: ['Leicht', 'Nachschlag'] },
      { name: 'komboKette', zuKlein: true, druck: [['hoch', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Hoch, Schlag.Hoch], gegen: { tilda: [0, 45], onno: [45, 105], adnaya: null, kai: [30, 105], sojina: [15, 75] }, probe: ['Hoch', 'Hoch'] },
      { name: 'komboHimmel', druck: [GRIFF, ['hoch'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftHoch], gegen: { tilda: [15, 105], onno: [90, 105], adnaya: [0, 90], kai: [60, 105], sojina: [45, 105] }, probe: ['WurfHoch', 'LuftHoch'] },
      { name: 'komboWurfHaken', druck: [GRIFF, ['runter'], ['hoch', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Hoch], gegen: { tilda: [30, 105], onno: [75, 105], adnaya: [0, 30], kai: [45, 105], sojina: [0, 15] }, probe: ['WurfTief', 'Hoch'] },
      { name: 'komboFeger', druck: [['runter', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Tief, Schlag.Hoch], gegen: { tilda: [60, 105], onno: null, adnaya: [30, 90], kai: [105, 105], sojina: [90, 105] }, probe: ['Tief', 'Hoch'] },
      { name: 'komboDachstuhl', druck: [GRIFF, ['runter'], ['hoch', 'angriff'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Hoch, Schlag.LuftHoch], gegen: { tilda: [60, 90], onno: null, adnaya: [15, 30], kai: [90, 105], sojina: [90, 105] }, probe: ['WurfTief', 'Hoch', 'LuftHoch'] },
      { name: 'komboSturm', druck: [['runter', 'angriff'], ['hoch', 'angriff'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.Tief, Schlag.Hoch, Schlag.LuftHoch], gegen: { tilda: [75, 105], onno: null, adnaya: [45, 60], kai: null, sojina: [90, 105] }, probe: ['Tief', 'Hoch', 'LuftHoch'] },
    ],
  },
  onno: {
    titel: 'onnoTitel', kurz: 'onno', stil: 'onnoStil',
    boden: [
      { name: 'zugLeicht', druck: [['angriff']], schlag: Schlag.Leicht },
      { name: 'zugSeite', druck: [['vor', 'angriff']], schlag: Schlag.Seite },
      { name: 'zugHoch', druck: [['hoch', 'angriff']], schlag: Schlag.Hoch },
      { name: 'zugLaterneFeger', druck: [['runter', 'angriff']], schlag: Schlag.Tief },
      { name: 'zugSchulter', druck: [['vor'], ['angriff']], schlag: Schlag.Lauf },
    ],
    wucht: [
      { name: 'zugLaterneSeite', druck: [['vor', 'angriff']], schlag: Schlag.WuchtSeite, halten: true },
      { name: 'zugLaterneHoch', druck: [['hoch', 'angriff']], schlag: Schlag.WuchtHoch, halten: true },
      { name: 'zugLaterneTief', druck: [['runter', 'angriff']], schlag: Schlag.WuchtTief, halten: true },
    ],
    luft: [
      { name: 'zugLaterneRund', druck: [['angriff']], schlag: Schlag.LuftNeutral, luft: true },
      { name: 'zugLaterneVorn', druck: [['vor', 'angriff']], schlag: Schlag.LuftVorn, luft: true },
      { name: 'zugLuftHinten', druck: [['zurueck', 'angriff']], schlag: Schlag.LuftHinten, luft: true },
      { name: 'zugLuftHoch', druck: [['hoch', 'angriff']], schlag: Schlag.LuftHoch, luft: true },
    ],
    stampfer: [
      { name: 'zugAnkerschlag', druck: [['runter', 'angriff']], schlag: Schlag.LuftTief, luft: true, hilfe: 'hilfeAnkerschlag' },
      { name: 'zugBlitzableiter', druck: [['runter', 'spezial']], schlag: Schlag.SpezialSturz, luft: true, hilfe: 'hilfeBlitzableiter' },
    ],
    griff: [
      { name: 'zugWurfVorn', druck: [GRIFF, ['vor']], schlag: Schlag.WurfVorn },
      { name: 'zugWurfZurueck', druck: [GRIFF, ['zurueck']], schlag: Schlag.WurfZurueck },
      { name: 'zugWurfHoch', druck: [GRIFF, ['hoch']], schlag: Schlag.WurfHoch },
      { name: 'zugWurfTief', druck: [GRIFF, ['runter']], schlag: Schlag.WurfTief },
    ],
    spezial: [
      { name: 'zugLicht', druck: [['spezial']], schlag: Schlag.SpezialStand, hilfe: 'hilfeLicht' },
      { name: 'zugSturm', druck: [['vor', 'spezial']], schlag: Schlag.SpezialSeite, hilfe: 'hilfeSturm' },
      { name: 'zugHorn', druck: [['hoch', 'spezial']], schlag: Schlag.SpezialHoch, hilfe: 'hilfeHorn' },
      { name: 'zugFalle', druck: [['runter', 'spezial']], schlag: Schlag.SpezialTief, hilfe: 'hilfeFalle' },
      { name: 'zugLeuchtfeuer', druck: [['schild', 'spezial']], schlag: Schlag.Super, hilfe: 'hilfeLeuchtfeuer' },
    ],
    kombos: [
      { name: 'komboDoppel', druck: [['angriff'], ['angriff']], schlaege: [Schlag.Leicht, Schlag.Nachschlag], gegen: { tilda: [0, 60], onno: [0, 105], adnaya: [0, 15], kai: [0, 105], sojina: [0, 75] }, probe: ['Leicht', 'Nachschlag'] },
      { name: 'komboHimmel', druck: [GRIFF, ['hoch'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftHoch], gegen: { tilda: [0, 105], onno: [0, 105], adnaya: null, kai: [0, 105], sojina: [0, 105] }, probe: ['WurfHoch', 'LuftHoch'] },
      { name: 'komboWirbel', zuKlein: true, druck: [GRIFF, ['hoch'], ['springen'], ['angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftNeutral], gegen: { tilda: [0, 60], onno: [0, 105], adnaya: null, kai: [0, 105], sojina: [0, 105] }, probe: ['WurfHoch', 'LuftNeutral'] },
      { name: 'komboAbraeumer', druck: [GRIFF, ['runter'], ['vor', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Seite], gegen: { tilda: [0, 45], onno: [0, 105], adnaya: null, kai: [0, 105], sojina: [0, 105] }, probe: ['WurfTief', 'Seite'] },
    ],
  },
  adnaya: {
    titel: 'adnayaTitel', kurz: 'adnaya', stil: 'adnayaStil',
    boden: [
      { name: 'zugBa', druck: [['angriff']], schlag: Schlag.Leicht },
      { name: 'zugRufVorn', druck: [['vor', 'angriff']], schlag: Schlag.Seite },
      { name: 'zugRufHoch', druck: [['hoch', 'angriff']], schlag: Schlag.Hoch },
      { name: 'zugStampfer', druck: [['runter', 'angriff']], schlag: Schlag.Tief },
      { name: 'zugBauchklatscher', druck: [['vor'], ['angriff']], schlag: Schlag.Lauf },
    ],
    wucht: [
      { name: 'zugSchreiVorn', druck: [['vor', 'angriff']], schlag: Schlag.WuchtSeite, halten: true },
      { name: 'zugSchreiHoch', druck: [['hoch', 'angriff']], schlag: Schlag.WuchtHoch, halten: true },
      { name: 'zugTrommeln', druck: [['runter', 'angriff']], schlag: Schlag.WuchtTief, halten: true },
    ],
    luft: [
      { name: 'zugKreisel', druck: [['angriff']], schlag: Schlag.LuftNeutral, luft: true },
      { name: 'zugRufVorn', druck: [['vor', 'angriff']], schlag: Schlag.LuftVorn, luft: true },
      { name: 'zugPopo', druck: [['zurueck', 'angriff']], schlag: Schlag.LuftHinten, luft: true },
      { name: 'zugRufHoch', druck: [['hoch', 'angriff']], schlag: Schlag.LuftHoch, luft: true },
    ],
    stampfer: [
      { name: 'zugPopoklatscher', druck: [['runter', 'angriff']], schlag: Schlag.LuftTief, luft: true, hilfe: 'hilfePopoklatscher' },
      { name: 'zugSchlummermond', druck: [['runter', 'spezial']], schlag: Schlag.SpezialSturz, luft: true, hilfe: 'hilfeSchlummermond' },
    ],
    griff: [
      { name: 'zugWurfVorn', druck: [GRIFF, ['vor']], schlag: Schlag.WurfVorn },
      { name: 'zugWurfZurueck', druck: [GRIFF, ['zurueck']], schlag: Schlag.WurfZurueck },
      { name: 'zugWurfHoch', druck: [GRIFF, ['hoch']], schlag: Schlag.WurfHoch },
      { name: 'zugWurfTief', druck: [GRIFF, ['runter']], schlag: Schlag.WurfTief },
    ],
    spezial: [
      { name: 'zugSchrei', druck: [['spezial']], schlag: Schlag.SpezialStand, halten: true, hilfe: 'hilfeSchrei' },
      { name: 'zugLachanfall', druck: [['vor', 'spezial']], schlag: Schlag.SpezialSeite, hilfe: 'hilfeLachanfall' },
      { name: 'zugMondschaukel', druck: [['hoch', 'spezial']], schlag: Schlag.SpezialHoch, hilfe: 'hilfeMondschaukel' },
      { name: 'zugTrotz', druck: [['runter', 'spezial']], schlag: Schlag.SpezialTief, hilfe: 'hilfeTrotz' },
      { name: 'zugMondritt', druck: [['schild', 'spezial']], schlag: Schlag.Super, hilfe: 'hilfeMondritt' },
    ],
    kombos: [
      { name: 'komboDoppel', druck: [['angriff'], ['angriff']], schlaege: [Schlag.Leicht, Schlag.Nachschlag], gegen: { tilda: [0, 75], onno: [0, 105], adnaya: [0, 60], kai: [0, 105], sojina: [0, 90] }, probe: ['Leicht', 'Nachschlag'] },
      { name: 'komboHopser', druck: [['hoch', 'angriff'], ['springen'], ['angriff']], schlaege: [Schlag.Hoch, Schlag.LuftNeutral], gegen: { tilda: [30, 75], onno: [75, 105], adnaya: [15, 45], kai: [60, 105], sojina: [45, 105] }, probe: ['Hoch', 'LuftNeutral'] },
      { name: 'komboMondflug', druck: [GRIFF, ['hoch'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftHoch], gegen: { tilda: [15, 105], onno: [30, 45], adnaya: [0, 105], kai: [75, 105], sojina: [45, 105] }, probe: ['WurfHoch', 'LuftHoch'] },
      { name: 'komboNeinDoch', druck: [['runter', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Tief, Schlag.Hoch], gegen: { tilda: [60, 105], onno: null, adnaya: [0, 90], kai: [75, 105], sojina: [45, 105] }, probe: ['Tief', 'Hoch'] },
      { name: 'komboQuengeln', druck: [GRIFF, ['runter'], ['hoch', 'angriff'], ['springen'], ['angriff']], schlaege: [Schlag.WurfTief, Schlag.Hoch, Schlag.LuftNeutral], gegen: { tilda: [30, 105], onno: [90, 105], adnaya: [45, 75], kai: [60, 105], sojina: [45, 105] }, probe: ['WurfTief', 'Hoch', 'LuftNeutral'] },
      { name: 'komboKannNichtSchlafen', druck: [['runter', 'angriff'], ['hoch', 'angriff'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.Tief, Schlag.Hoch, Schlag.LuftHoch], gegen: { tilda: [75, 105], onno: null, adnaya: [45, 90], kai: [90, 105], sojina: [75, 75] }, probe: ['Tief', 'Hoch', 'LuftHoch'] },
    ],
  },
  kai: {
    titel: 'kaiTitel', kurz: 'kai', stil: 'kaiStil',
    boden: [
      { name: 'zugBbStoss', druck: [['angriff']], schlag: Schlag.Leicht },
      { name: 'zugBbHieb', druck: [['vor', 'angriff']], schlag: Schlag.Seite },
      { name: 'zugBbHoch', druck: [['hoch', 'angriff']], schlag: Schlag.Hoch },
      { name: 'zugBbFeger', druck: [['runter', 'angriff']], schlag: Schlag.Tief },
      { name: 'zugBbRutsch', druck: [['vor'], ['angriff']], schlag: Schlag.Lauf },
    ],
    wucht: [
      { name: 'zugBbSpalter', druck: [['vor', 'angriff']], schlag: Schlag.WuchtSeite, halten: true },
      { name: 'zugBbFontaene', druck: [['hoch', 'angriff']], schlag: Schlag.WuchtHoch, halten: true },
      { name: 'zugBbRund', druck: [['runter', 'angriff']], schlag: Schlag.WuchtTief, halten: true },
    ],
    luft: [
      { name: 'zugBbKreisel', druck: [['angriff']], schlag: Schlag.LuftNeutral, luft: true },
      { name: 'zugBbLuftspalter', druck: [['vor', 'angriff']], schlag: Schlag.LuftVorn, luft: true },
      { name: 'zugBbStiefel', druck: [['zurueck', 'angriff']], schlag: Schlag.LuftHinten, luft: true },
      { name: 'zugBbStrahl', druck: [['hoch', 'angriff']], schlag: Schlag.LuftHoch, luft: true },
    ],
    stampfer: [
      { name: 'zugBbKlingensturz', druck: [['runter', 'angriff']], schlag: Schlag.LuftTief, luft: true, hilfe: 'hilfeBbKlingensturz' },
      { name: 'zugBbTriebwerk', druck: [['runter', 'spezial']], schlag: Schlag.SpezialSturz, luft: true, hilfe: 'hilfeBbTriebwerk' },
    ],
    griff: [
      { name: 'zugWurfVorn', druck: [GRIFF, ['vor']], schlag: Schlag.WurfVorn },
      { name: 'zugWurfZurueck', druck: [GRIFF, ['zurueck']], schlag: Schlag.WurfZurueck },
      { name: 'zugWurfHoch', druck: [GRIFF, ['hoch']], schlag: Schlag.WurfHoch },
      { name: 'zugWurfTief', druck: [GRIFF, ['runter']], schlag: Schlag.WurfTief },
    ],
    spezial: [
      { name: 'zugBbPlasma', druck: [['spezial']], schlag: Schlag.SpezialStand, halten: true, hilfe: 'hilfeBbPlasma' },
      { name: 'zugBbDuese', druck: [['vor', 'spezial']], schlag: Schlag.SpezialSeite, hilfe: 'hilfeBbDuese' },
      { name: 'zugBbStart', druck: [['hoch', 'spezial']], schlag: Schlag.SpezialHoch, hilfe: 'hilfeBbStart' },
      { name: 'zugBbWirbel', druck: [['runter', 'spezial']], schlag: Schlag.SpezialTief, hilfe: 'hilfeBbWirbel' },
      { name: 'zugBbDauer', druck: [['schild', 'spezial']], schlag: Schlag.Super, hilfe: 'hilfeBbDauer' },
    ],
    kombos: [
      { name: 'komboDoppel', druck: [['angriff'], ['angriff']], schlaege: [Schlag.Leicht, Schlag.Nachschlag], gegen: { tilda: [0, 75], onno: [0, 105], adnaya: [0, 45], kai: [0, 105], sojina: [0, 75] }, probe: ['Leicht', 'Nachschlag'] },
      { name: 'komboBbStart', druck: [GRIFF, ['hoch'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftHoch], gegen: { tilda: [0, 105], onno: [90, 105], adnaya: [0, 90], kai: [60, 105], sojina: [30, 105] }, probe: ['WurfHoch', 'LuftHoch'] },
      { name: 'komboBbSchub', druck: [GRIFF, ['hoch'], ['springen'], ['vor', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftVorn], gegen: { tilda: [15, 105], onno: [105, 105], adnaya: [0, 60], kai: [75, 105], sojina: [45, 105] }, probe: ['WurfHoch', 'LuftVorn'] },
      { name: 'komboBbNeustart', druck: [GRIFF, ['runter'], ['vor', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Seite], gegen: { tilda: [0, 105], onno: [75, 105], adnaya: [0, 30], kai: [30, 105], sojina: [0, 105] }, probe: ['WurfTief', 'Seite'] },
      { name: 'komboBbUpdate', zuKlein: true, druck: [['hoch', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Hoch, Schlag.Hoch], gegen: { tilda: [45, 60], onno: [75, 105], adnaya: null, kai: [75, 105], sojina: [60, 90] }, probe: ['Hoch', 'Hoch'] },
      { name: 'komboBbAbsturz', zuKlein: true, druck: [['hoch', 'angriff'], ['hoch', 'angriff'], ['springen'], ['angriff']], schlaege: [Schlag.Hoch, Schlag.Hoch, Schlag.LuftNeutral], gegen: { tilda: [60, 60], onno: null, adnaya: null, kai: [105, 105], sojina: [90, 90] }, probe: ['Hoch', 'Hoch', 'LuftNeutral'] },
    ],
  },
  sojina: {
    titel: 'sojinaTitel', kurz: 'sojina', stil: 'sojinaStil',
    boden: [
      { name: 'zugSoSchnitt', druck: [['angriff']], schlag: Schlag.Leicht },
      { name: 'zugSoHieb', druck: [['vor', 'angriff']], schlag: Schlag.Seite },
      { name: 'zugSoHoch', druck: [['hoch', 'angriff']], schlag: Schlag.Hoch },
      { name: 'zugSoSense', druck: [['runter', 'angriff']], schlag: Schlag.Tief },
      { name: 'zugSoAusfall', druck: [['vor'], ['angriff']], schlag: Schlag.Lauf },
    ],
    wucht: [
      { name: 'zugSoRichter', druck: [['vor', 'angriff']], schlag: Schlag.WuchtSeite, halten: true },
      { name: 'zugSoHimmel', druck: [['hoch', 'angriff']], schlag: Schlag.WuchtHoch, halten: true },
      { name: 'zugSoKreis', druck: [['runter', 'angriff']], schlag: Schlag.WuchtTief, halten: true },
    ],
    luft: [
      { name: 'zugSoLuftkreis', druck: [['angriff']], schlag: Schlag.LuftNeutral, luft: true },
      { name: 'zugSoFallhieb', druck: [['vor', 'angriff']], schlag: Schlag.LuftVorn, luft: true },
      { name: 'zugSoRueckstich', druck: [['zurueck', 'angriff']], schlag: Schlag.LuftHinten, luft: true },
      { name: 'zugSoBogen', druck: [['hoch', 'angriff']], schlag: Schlag.LuftHoch, luft: true },
    ],
    stampfer: [
      { name: 'zugSoVoran', druck: [['runter', 'angriff']], schlag: Schlag.LuftTief, luft: true, hilfe: 'hilfeSoVoran' },
      { name: 'zugSoKrone', druck: [['runter', 'spezial']], schlag: Schlag.SpezialSturz, luft: true, hilfe: 'hilfeSoKrone' },
    ],
    griff: [
      { name: 'zugWurfVorn', druck: [GRIFF, ['vor']], schlag: Schlag.WurfVorn },
      { name: 'zugWurfZurueck', druck: [GRIFF, ['zurueck']], schlag: Schlag.WurfZurueck },
      { name: 'zugWurfHoch', druck: [GRIFF, ['hoch']], schlag: Schlag.WurfHoch },
      { name: 'zugWurfTief', druck: [GRIFF, ['runter']], schlag: Schlag.WurfTief },
    ],
    spezial: [
      { name: 'zugSoKonter', druck: [['spezial']], schlag: Schlag.SpezialStand, hilfe: 'hilfeSoKonter' },
      { name: 'zugSoStich', druck: [['vor', 'spezial']], schlag: Schlag.SpezialSeite, hilfe: 'hilfeSoStich' },
      { name: 'zugSoAuf', druck: [['hoch', 'spezial']], schlag: Schlag.SpezialHoch, hilfe: 'hilfeSoAuf' },
      { name: 'zugSoWirbel', druck: [['runter', 'spezial']], schlag: Schlag.SpezialTief, hilfe: 'hilfeSoWirbel' },
      { name: 'zugSoRitter', druck: [['schild', 'spezial']], schlag: Schlag.Super, hilfe: 'hilfeSoRitter' },
    ],
    kombos: [
      { name: 'komboDoppel', druck: [['angriff'], ['angriff']], schlaege: [Schlag.Leicht, Schlag.Nachschlag], gegen: { tilda: [0, 75], onno: [0, 105], adnaya: [0, 45], kai: [0, 105], sojina: [0, 75] }, probe: ['Leicht', 'Nachschlag'] },
      { name: 'komboSoHimmel', druck: [GRIFF, ['hoch'], ['springen'], ['hoch', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftHoch], gegen: { tilda: [15, 105], onno: [90, 105], adnaya: [0, 105], kai: [75, 105], sojina: [45, 105] }, probe: ['WurfHoch', 'LuftHoch'] },
      { name: 'komboSoWurf', druck: [GRIFF, ['hoch'], ['springen'], ['vor', 'angriff']], schlaege: [Schlag.WurfHoch, Schlag.LuftVorn], gegen: { tilda: [15, 105], onno: [105, 105], adnaya: [0, 75], kai: [90, 105], sojina: [45, 105] }, probe: ['WurfHoch', 'LuftVorn'] },
      { name: 'komboSoFall', zuKlein: true, druck: [GRIFF, ['runter'], ['runter', 'angriff']], schlaege: [Schlag.WurfTief, Schlag.Tief], gegen: { tilda: [15, 90], onno: [15, 105], adnaya: null, kai: [0, 75], sojina: [60, 105] }, probe: ['WurfTief', 'Tief'] },
      { name: 'komboSoKette', zuKlein: true, druck: [['hoch', 'angriff'], ['hoch', 'angriff']], schlaege: [Schlag.Hoch, Schlag.Hoch], gegen: { tilda: [15, 60], onno: [60, 105], adnaya: null, kai: [45, 105], sojina: [30, 90] }, probe: ['Hoch', 'Hoch'] },
      { name: 'komboSoSense', druck: [['runter', 'angriff'], ['runter', 'angriff']], schlaege: [Schlag.Tief, Schlag.Tief], gegen: { tilda: [45, 105], onno: null, adnaya: [15, 45], kai: null, sojina: [90, 105] }, probe: ['Tief', 'Tief'] },
      { name: 'komboSoKrieg', zuKlein: true, druck: [['hoch', 'angriff'], ['hoch', 'angriff'], ['springen'], ['angriff']], schlaege: [Schlag.Hoch, Schlag.Hoch, Schlag.LuftNeutral], gegen: { tilda: [60, 60], onno: null, adnaya: null, kai: [105, 105], sojina: [90, 90] }, probe: ['Hoch', 'Hoch', 'LuftNeutral'] },
    ],
  },
};

/** Hinweise unter den Kombos, je Gegner. */
const GEGEN: Record<FigurName, TextSchluessel> = { tilda: 'gegenTilda', onno: 'gegenOnno', adnaya: 'gegenAdnaya', kai: 'gegenKai', sojina: 'gegenSojina' };
const NIE: Record<FigurName, TextSchluessel> = { tilda: 'nieTilda', onno: 'nieOnno', adnaya: 'nieAdnaya', kai: 'nieKai', sojina: 'nieSojina' };

const PFEILE = { hoch: '↑', runter: '↓', vor: '→', zurueck: '←' };
/** Aufschrift je Gerät. Namen aus der Texttabelle stehen mit @ davor. */
const TASTEN: Record<Geraet, Record<Zeichen, string>> = {
  tastatur: { hoch: 'W', runter: 'S', vor: 'D', zurueck: 'A', springen: '@leertaste', angriff: 'J', spezial: 'K', schild: 'L' },
  links: { hoch: 'W', runter: 'S', vor: 'D', zurueck: 'A', springen: '@leertaste', angriff: 'F', spezial: 'G', schild: 'H' },
  rechts: { ...PFEILE, springen: 'M', angriff: ',', spezial: '.', schild: '@minustaste' },
  controller: { ...PFEILE, springen: 'Y', angriff: 'A', spezial: 'B', schild: 'RB' },
  finger: { ...PFEILE, springen: '@springen', angriff: '@angriff', spezial: '@spezial', schild: '@schild' },
};

function el(art: string, klasse = '', inhalt = ''): HTMLElement {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (inhalt) e.textContent = inhalt;
  return e;
}
const et = (art: string, klasse: string, s: TextSchluessel) => beschrifte(el(art, klasse), s);

/** Baut die beiden Bereiche und gibt zurück, wie die Figur heißt. */
export function baueAnleitung(ziel: HTMLElement, figur: FigurName, gegner: FigurName, geraet: Geraet, immer: boolean, schalte: () => void): TextSchluessel {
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
  const schaden = (n: number) => {
    const st = (w.spezial[n - Schlag.SpezialStand] ?? w.angriffe[n])?.sturz;
    if (st) return (w.spezial[n - Schlag.SpezialStand] ?? w.angriffe[n])!.schaden + st.aufprall.schaden;
    const s = w.spezial[n - Schlag.SpezialStand];
    if (s?.folge) return s.schaden + Math.floor((s.aktiv - 1) / s.folge.alle) * s.folge.schaden;
    if (s?.lawine) return GESCHOSSE[Wurfding.Schornstein]!.schaden;
    // Eine Sekunde im Strahl
    if (s?.strahl) return Math.floor(SCHRITTE_JE_SEKUNDE / STRAHL.takt) * STRAHL.schaden;
    if (s?.reitet) return MOND.platzt.schaden;
    return s ? s.schaden || (s.wirft !== undefined ? GESCHOSSE[s.wirft]!.schaden : 0) : schlagschaden(n);
  };
  const schlagschaden = (n: number) => (n >= Schlag.WurfVorn ? w.wuerfe[n - Schlag.WurfVorn]! : w.angriffe[n]!).schaden;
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
  const zug = (z: Zug) => reihe(z.name, z.druck, `${schaden(z.schlag!)}${z.halten || (z.schlag === Schlag.Super && figur !== 'adnaya') ? '+' : ''} %`, z.halten);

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
  kombos.append(schalter, et('p', 'hilfe', immer ? 'hilfeImmer' : 'hilfeSchaden'), et('p', 'hilfe', 'hilfeKombos'), et('p', 'hilfe', GEGEN[gegner]), ...a.kombos.map((k) => {
    const r = reihe(k.name, k.druck, `${k.schlaege.reduce((s, n) => s + schaden(n), 0)} %`);
    r.classList.add('kombo');
    if (k.zuKlein && gegner === 'adnaya') { r.append(et('span', 'wann nie', 'nieAdnaya')); return r; }
    if (immer) return r;
    const passt = k.gegen[gegner];
    if (!passt) {
      r.append(et('span', 'wann nie', NIE[gegner]));
      return r;
    }
    // Derselbe Farbverlauf wie im Balken über dem Kopf, hell ist der passende Bereich
    const b = el('span', 'bereich');
    b.style.setProperty('--ab', `${(passt[0] * 100) / FIGUREN[gegner].rauswurfAb}%`);
    b.style.setProperty('--bis', `${(passt[1] * 100) / FIGUREN[gegner].rauswurfAb}%`);
    const g = el('span', 'wann');
    g.append(b, el('span', '', `${passt[0]}–${passt[1]} %`));
    r.append(g);
    return r;
  }));
  teil('teilBoden', 'hilfeUmdrehen', a.boden.map(zug));
  const mitHilfe = (superangriff: boolean) => a.spezial.filter((z) => (z.schlag === Schlag.Super) === superangriff).flatMap((z) => [zug(z), et('p', 'hilfe wozu', z.hilfe)]);
  teil('teilSpezial', null, mitHilfe(false));
  teil('teilSuper', 'hilfeSuper', mitHilfe(true));
  teil('teilGriff', 'hilfeGriff', [reihe('zugPacken', [GRIFF]), reihe('zugStoss', [GRIFF, ['angriff']], `${WERTE_GRIFF.stossSchaden} %`), ...a.griff.map(zug)]);
  teil('teilAbwehr', null, [
    reihe('zugSchild', [['schild']], '', true),
    reihe('zugRolle', [['schild', 'vor']]),
    reihe('zugStelle', [['schild', 'runter']]),
  ]);
  moves.append(et('p', 'hilfe', 'hilfeSchild'), et('p', 'hilfe', 'hilfeAusweichen'));
  teil('teilWucht', 'hilfeWucht', a.wucht.map(zug));
  teil('teilLuft', 'hilfeLuft', a.luft.map(zug));
  teil('teilStampfer', 'hilfeStampfer', a.stampfer.flatMap((z) => [zug(z), et('p', 'hilfe wozu', z.hilfe)]));
  teil('teilBewegung', null, [
    w.luftspruenge > 1 ? reihe('zugDreifach', [['springen'], ['springen'], ['springen']]) : reihe('zugSprung', [['springen'], ['springen']]),
    ...('flug' in w ? [reihe('zugBbFlug', [['springen'], ['springen']], '', true), et('p', 'hilfe wozu', 'hilfeBbFlug')] : []),
    reihe('zugFallen', [['runter']]),
    reihe('zugHochziehen', [['hoch']]),
  ]);
  moves.append(et('p', 'hilfe', 'hilfeKante'), et('p', 'hilfe', 'hilfeBalken'), et('p', 'hilfe', 'hilfeBlitz'));
  return a.titel;
}
