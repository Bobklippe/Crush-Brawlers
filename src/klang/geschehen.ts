import { Teil } from '../regeln/traeger';
import type { Wahl } from '../einstellungen';
import { Schlag, Wurfding } from '../regeln/angriffe';
import { Lage, Phase, strahlt, type Ereignis, type Zustand } from '../regeln/spiel';
import { FIGUREN } from '../regeln/werte';
import { schwerelos } from '../regeln/traummond';
import type { Klang } from './marken';
import type { Packruf } from './rufe';
import type { Ruf } from './stimmen';
import { ton, type Art } from './ton';

/** Wie viele Fassungen es von einem Klang gibt. */
const FASSUNGEN = { brandung: 3, moewe: 2, spieluhr: 3, schwung: 4, wucht: 3, kette: 3, leicht: 5, mittel: 4, schwer: 3, schritt: 5, block: 3, saebel: 3, stahl: 3 } as const;
const zuletzt: Partial<Record<keyof typeof FASSUNGEN, number>> = {};
/** Eine zufällige Fassung, aber nie dieselbe zweimal hintereinander. */
const einer = (name: keyof typeof FASSUNGEN): Klang => {
  const n = FASSUNGEN[name], i = ((zuletzt[name] ?? 0) + 1 + Math.floor(Math.random() * (n - 1))) % n;
  zuletzt[name] = i;
  return `${name}${i}` as Klang;
};
/** Leicht verschiedene Tonhöhe, damit nichts nach Maschine klingt. */
const streue = (mitte = 1, um = 0.06) => mitte * (1 + (Math.random() * 2 - 1) * um);

/** Tonhöhe je Figur: Onno ist schwer, Adnaya winzig. Das hört man an jeder Bewegung. Dazu die Schrittlänge. */
const KOERPER: Record<Wahl, { hoehe: number; laut: number; schritt: number }> = { tilda: { hoehe: 1, laut: 0.9, schritt: 1300 }, onno: { hoehe: 0.8, laut: 1.15, schritt: 1500 }, adnaya: { hoehe: 1.32, laut: 0.65, schritt: 800 }, kai: { hoehe: 0.86, laut: 1.1, schritt: 1700 }, sojina: { hoehe: 1.04, laut: 0.9, schritt: 1400 } };

/** Was Adnaya bei welchem Schlag ruft. Der Schrei kommt erst, wenn er losfliegt, der Mondritt mit dem Mond. */
const RUFE: Partial<Record<number, Ruf>> = {
  [Schlag.Leicht]: 'leicht', [Schlag.Nachschlag]: 'nach', [Schlag.Seite]: 'seite', [Schlag.Hoch]: 'hoch', [Schlag.Tief]: 'tief', [Schlag.Lauf]: 'lauf',
  [Schlag.LuftNeutral]: 'luft', [Schlag.LuftVorn]: 'luft', [Schlag.LuftHinten]: 'luft', [Schlag.LuftHoch]: 'luft', [Schlag.LuftTief]: 'ltief',
  [Schlag.WuchtSeite]: 'wseite', [Schlag.WuchtHoch]: 'whoch', [Schlag.WuchtTief]: 'wtief', [Schlag.SpezialSeite]: 'sseite', [Schlag.SpezialHoch]: 'shoch', [Schlag.SpezialTief]: 'stief', [Schlag.SpezialSturz]: 'sturz',
};
type Packart = Exclude<Packruf, 'verlust'>;
/** Adnaya ruft auch hochgehoben nur mit ihren echten Aufnahmen: erst ein kurzer Schreck, dann Trotz. */
const ADNAYA_GEPACKT: Record<Packart, readonly Ruf[]> = { schreck: ['luftsprung', 'sprung'], lustig: ['stief', 'schild'] };
/** Nach so vielen Sekunden in fremden Händen kommt der erste lustige Laut, danach in diesem Abstand der nächste. */
const PROTEST = { erst: 0.75, dann: 1.5 };
/** Sie hat nur einen Mund: Wichtigeres unterbricht, Unwichtigeres wartet nicht, sondern entfällt. */
const RANG = { brabbeln: 0, bewegung: 1, schlag: 2, schmerz: 3, gross: 4 } as const;

/** Figur ausgesucht: Adnaya meldet sich. */
let wahlRuf: (() => void) | null = null;
let gewaehlt: Wahl | null = null;
export function begruesse(f: Wahl): void {
  wahlRuf?.();
  wahlRuf = null;
  gewaehlt = f;
  if (f === 'adnaya') void ton.holeStimme().then(() => { if (gewaehlt === 'adnaya') { wahlRuf?.(); wahlRuf = ton.rufe('gewaehlt').stopp; } });
}

/** Name eines Ereignisses in `zuege.ts`. */
export const zugklang = (e: Ereignis): string => ('angriff' in e && (e.art === 'schlag' || e.art === 'wurf') ? `${e.art}-${e.angriff}` : e.art);

/** Übersetzt, was in den Regeln passiert, in Klänge. Spielt nur ab, entscheidet nichts. */
export class Geschehen {
  private readonly weg: number[] = [];
  private readonly voll: boolean[] = [];
  private readonly laden: ((() => void) | null)[] = [];
  /** So lange steht sie schon still, dann brabbelt sie vor sich hin. */
  private readonly ruhe: number[] = [];
  private readonly brummt: number[] = [];
  /** Sojinas Runen: Zeit bis zum nächsten Stück Summen, und ob die Klinge schon aufgesungen hat. */
  private readonly summt: number[] = [];
  private readonly sang: boolean[] = [];
  private readonly mund: ({ stopp: () => void; rang: number; bis: number } | undefined)[] = [];
  /** Zeit bis zum nächsten Protest dessen, der gerade gehalten wird. */
  private readonly protest: number[] = [];
  private packnr = 0;
  /** Wer wen zuletzt getroffen hat und wann. */
  private readonly schuld: ({ von: number; wann: number } | undefined)[] = [];

  /** `danach`: erst, wenn sie ausgeredet hat. */
  private rufe(wer: number, ruf: Ruf, rang: number, x: number, nach = 0, danach = false): void { this.sprich(wer, rang, nach, danach, (spaet) => ton.rufe(ruf, { ort: x / 19000, hoehe: streue(1, 0.025), nach: spaet })); }

  /** Wer gepackt wird, erschrickt hörbar, und wer oben hängt, schimpft auf seine Art. */
  private gepackt(wer: number, f: Wahl, art: Packart, x: number): void {
    if (f === 'adnaya') { const l = ADNAYA_GEPACKT[art]; this.rufe(wer, l[this.packnr++ % l.length]!, RANG.schmerz, x); return; }
    this.sprich(wer, RANG.schmerz, 0, false, (nach) => ton.rufeGepackt(f, art, { ort: x / 19000, hoehe: streue(1, 0.05), nach }));
  }

  private sprich(wer: number, rang: number, nach: number, danach: boolean, los: (nach: number) => { stopp: () => void; dauer: number }): void {
    const m = this.mund[wer], jetzt = performance.now() / 1000;
    if (m && jetzt < m.bis && danach) nach += m.bis - jetzt;
    else if (m && jetzt < m.bis) { if (rang < m.rang) return; m.stopp(); }
    const r = los(nach);
    this.mund[wer] = { stopp: r.stopp, rang, bis: jetzt + r.dauer };
  }

  /** Der Kampf ist entschieden. */
  jubel(sieger: number, f: Wahl | undefined): void { if (f === 'adnaya') this.rufe(sieger, 'sieg', RANG.gross, 0, 0.7); }

  /** Bei jeder neuen Runde. */
  neu(): void {
    this.laden.forEach((f) => f?.());
    this.mund.forEach((m) => m?.stopp());
    this.mund.length = this.schuld.length = this.protest.length = 0;
    this.weg.length = this.voll.length = this.laden.length = this.ruhe.length = this.summt.length = this.sang.length = 0;
    ton.hitze(0);
  }

  hoere(liste: readonly Ereignis[], z: Zustand, figur: (i: number) => Wahl): void {
    for (const e of liste) {
      const k = z.kaempfer[e.wer];
      if (e.art === 'kampf') { ton.spiele('los', { laut: 0.35 }); ton.ducke(0.3, 0.5); continue; }
      if (e.art === 'vorbei') { ton.spiele('vorbei'); continue; }
      if (e.art === 'wind') {
        if (e.was) ton.spiele(e.was === 1 ? 'boewarnung' : 'boe', { ort: e.richtung * -0.35 });
        continue;
      }
      if (e.art === 'flut') {
        if (e.was) ton.spiele(e.was === 1 ? 'flutwarnung' : 'flut', { ort: e.richtung * -0.35 });
        if (e.was === 2) ton.ducke(0.5, 1.6);
        continue;
      }
      if (e.art === 'schwebe') {
        if (e.was === 1) ton.spiele('mondwarnung');
        else if (e.was === 2) { ton.spiele('schwerelos'); ton.ducke(0.4, 1.4); }
        else if (e.was === 3) { ton.spiele('mondalarm'); ton.ducke(0.6, 1); }
        else { ton.spiele('mondkracht'); ton.ducke(0.4, 0.9); }
        continue;
      }
      if (e.art === 'traeger') {
        // Alles dumpf und kurz: im Weltall rauscht nichts, und Hohes sticht in den Ohren
        if (e.was === Teil.Anflug || e.was === Teil.Zuendet) ton.spiele('deckhupe', { ort: e.seite * (e.was === Teil.Anflug ? -0.4 : 0.4) });
        else if (e.was === Teil.Landet || e.was === Teil.Startet) { ton.spiele('triebwerk', { ort: e.seite * (e.was === Teil.Landet ? -0.3 : 0.3), hoehe: e.was === Teil.Startet ? 1.12 : 0.92 }); ton.ducke(0.7, 0.6); }
        else if (e.was === Teil.SonneWarnt) ton.spiele('sonnengong');
        else if (e.was === Teil.Sonne) ton.spiele('sonnenglut');
        else if (e.was === Teil.RollWarnt) ton.spiele('rumpf');
        else if (e.was === Teil.Rollt) { ton.spiele('rumpf', { hoehe: 0.8 }); ton.ducke(0.7, 0.8); }
        continue;
      }
      if (e.art === 'tageszeit') {
        if (e.was === 1) ton.spiele('nachtruf'); else if (e.was === 2) { ton.spiele('mauergeist'); ton.ducke(0.5, 1.4); } else if (e.was === 3) ton.spiele('hahn', { ort: 0.3 }); else { ton.spiele('zerfall'); ton.ducke(0.6, 0.8); }
        continue;
      }
      if (e.art === 'drache') {
        const o = e.x / 19000;
        if (e.was === 'naht') { ton.spiele('drache', { ort: o }); ton.ducke(0.6, 0.9); }
        else if (e.was === 'packt') { ton.spiele('handgriff', { ort: o, hoehe: 0.8 }); ton.spiele('drache', { ort: o, hoehe: 1.5, laut: 0.6 }); }
        else if (e.was === 'befreit') { ton.spiele('panzer', { ort: o, hoehe: 1.2 }); ton.spiele('drache', { ort: o, hoehe: 1.8, laut: 0.45 }); }
        else ton.spiele('schwinge', { ort: o });
        continue;
      }
      if (e.art === 'spuk') {
        const o = e.x / 19000;
        if (e.was === 'handDroht') ton.spiele('handdroht', { ort: o });
        else if (e.was === 'handGreift') ton.spiele('handgriff', { ort: o, hoehe: streue() });
        else if (e.was === 'geistSucht') ton.spiele('nachtruf', { hoehe: 1.3, laut: 0.7 });
        else if (e.was === 'geistDrin' || e.was === 'geistWeiter') ton.spiele('besessen', { ort: o, hoehe: streue() });
        else if (e.was === 'geistFort') ton.spiele('bluete', { ort: o, hoehe: 0.8, laut: 0.5 });
        else if (e.was === 'gift') ton.spiele('giftnebel');
        else if (e.was === 'glocke') ton.spiele('turmglocke', { ort: -0.5, laut: 0.6 + e.zahl * 0.035 });
        else if (e.was === 'tausch') { ton.spiele('tausch'); ton.ducke(0.4, 0.8); }
        continue;
      }
      if (e.art === 'bluete') { ton.spiele('bluete', { ort: e.x / 19000, hoehe: streue() }); continue; }
      if (e.art === 'dornen') { ton.spiele('dornen', { hoehe: streue() }); continue; }
      if (e.art === 'versengt') { ton.spiele('versengt', { hoehe: streue(1, 0.08) }); continue; }
      if (e.art === 'platsch') { ton.spiele('platsch', { ort: e.x / 19000, hoehe: streue() }); continue; }
      if (e.art === 'blitz') {
        ton.spiele(e.was === 1 ? 'blitzwarnung' : 'blitz', { ort: e.x / 19000, hoehe: streue() });
        if (e.was === 2) ton.ducke(0.4, 0.5);
        continue;
      }
      if (!k) continue;
      const wer = figur(e.wer), klein = wer === 'adnaya', ort = ('x' in e ? e.x : k.x) / 19000;
      const spiele = (n: Klang, a: Art = {}) => ton.spiele(n, { ort, hoehe: streue(), ...a }), schwer = KOERPER[wer].hoehe;
      const rufe = (r: Ruf, rang: number, nach = 0) => { if (klein) this.rufe(e.wer, r, rang, 'x' in e ? e.x : k.x, nach); };
      // Hat die Bewegung im Klang-Editor eigene Klänge bekommen, ersetzen sie die üblichen
      const eigen = ton.spieleZug(wer, zugklang(e), { ort });
      if (eigen) { if (e.art === 'schlag') this.laden[e.wer]?.(); if (e.art !== 'treffer' && e.art !== 'hinaus' && e.art !== 'gepackt') continue; }
      switch (e.art) {
        case 'sprung': spiele('sprung', { hoehe: streue(schwer) }); rufe('sprung', RANG.bewegung); break;
        case 'doppelsprung': spiele('doppelsprung', { hoehe: streue(schwer) }); rufe('luftsprung', RANG.bewegung); break;
        case 'landung': spiele(e.hart ? 'hart' : 'landung', { hoehe: streue(schwer), laut: KOERPER[wer].laut }); break;
        case 'wende': case 'durchfall': spiele(einer('schritt'), { laut: 1.3, hoehe: streue(0.85) }); break;
        case 'schnellfall': spiele(einer('schwung'), { laut: 0.6, hoehe: streue(1.3) }); break;
        case 'kante': case 'hochziehen': spiele('kante', { hoehe: streue(schwer), laut: e.art === 'kante' ? 1 : 0.6 }); break;
        case 'erscheinen': if (z.phase === Phase.Kampf) { spiele('erscheinen', { hoehe: 1 }); if (klein) this.rufe(e.wer, 'wieder', RANG.gross, k.x, 0.15, true); } break;
        case 'schlag': {
          this.schlag(e.angriff, wer, spiele);
          const r = RUFE[e.angriff];
          if (r) rufe(r, RANG.schlag);
          break;
        }
        case 'superbereit': if (z.phase === Phase.Kampf) spiele('superbereit', { hoehe: 1 }); break;
        case 'laden':
          this.laden[e.wer]?.();
          this.laden[e.wer] = spiele('laden', { hoehe: schwer });
          rufe('wuchtladen', RANG.schlag, 0.12);
          break;
        case 'treffer': {
          const kraft = Math.min(1, e.wucht / 560);
          this.schuld[e.wer] = { von: e.von, wann: z.schritt };
          if (e.angriff === Schlag.WurfVorn) { const n = figur(e.von); if (n === 'adnaya') spiele('schrei', { hoehe: streue(1.12), laut: 0.75 }); else if (n === 'kai') spiele('plasma', { hoehe: streue(1.12), laut: 0.75 }); }
          if (kraft > 0.2 && !e.raus) rufe(kraft > 0.6 ? 'auaschwer' : 'aua', RANG.schmerz);
          if (e.raus) { spiele('voll', { hoehe: 1 }); ton.ducke(0.25, 0.8); break; }
          spiele(kraft > 0.6 ? einer('schwer') : kraft > 0.3 ? einer('mittel') : einer('leicht'), { laut: 0.75 + kraft * 0.4, hoehe: streue(1.08 - Math.min(0.2, e.schaden * 0.012)) });
          if (kraft > 0.6) ton.ducke(0.55, 0.3);
          break;
        }
        case 'panzer': spiele('panzer'); break;
        case 'griffstoss': spiele(einer('leicht')); break;
        case 'schild': spiele('schild', { hoehe: schwer }); rufe('schild', RANG.bewegung); break;
        case 'block': spiele(e.perfekt ? 'perfekt' : einer('block'), { laut: e.perfekt ? 1 : 0.7 + Math.min(0.5, e.schaden * 0.03) }); break;
        case 'schildbruch': spiele('schildbruch', { hoehe: 1 }); ton.ducke(0.4, 0.6); break;
        case 'ausweichen': spiele('ausweichen', { hoehe: streue(schwer) }); rufe('ausweichen', RANG.bewegung); break;
        case 'griff': spiele(einer('schwung'), { laut: 0.7, hoehe: streue(0.8) }); rufe('griff', RANG.schlag); break;
        case 'gepackt': spiele('griff'); if (!eigen) this.gepackt(e.wer, wer, 'schreck', k.x); break;
        case 'losgerissen': spiele('griff', { hoehe: streue(1.3) }); break;
        case 'wurf': spiele('wurf', { hoehe: streue(schwer) }); rufe('wurf', RANG.schlag); break;
        case 'flug': spiele('schub', { hoehe: streue(1.05), laut: 0.6 }); break;
        case 'strahl':
          if (e.was === 'an') { spiele('sonnenschuss', { hoehe: streue(1.05), laut: 0.75 }); ton.ducke(0.5, 0.5); }
          else spiele('griff', { hoehe: 0.55, laut: 0.8 });
          break;
        case 'geworfen':
          if (e.was === Wurfding.Ritter) { spiele('geisterritt', { hoehe: 1 }); ton.ducke(0.35, 2); }
          if (e.was === Wurfding.Wache) spiele('wache', { hoehe: streue(1.06 - k.ladung * 0.004), laut: 0.8 + k.ladung * 0.008 });
          if (e.was === Wurfding.Plasma) spiele('plasma', { hoehe: streue(1.12 - k.ladung * 0.009), laut: 0.7 + k.ladung * 0.012 });
          if (e.was === Wurfding.Schall) { spiele('schrei', { hoehe: streue(1.12 - k.ladung * 0.005), laut: 0.7 + k.ladung * 0.012 }); rufe('sstand', RANG.schlag); if (k.ladung > 24) ton.ducke(0.5, 0.4); }
          if (e.was < 3) spiele((['ziegel', 'licht', 'falle'] as const)[e.was] ?? 'ziegel'); break;
        case 'aufprall': {
          const spezial = e.angriff === Schlag.SpezialSturz;
          if (wer === 'sojina') { spiele(spezial ? 'kronenschlag' : 'nagel', { hoehe: streue(spezial ? 1 : 0.9) }); ton.ducke(0.45, 0.5); } else if (wer === 'kai') { spiele(spezial ? 'triebstampfer' : 'klingensturz'); ton.ducke(0.45, 0.5); } else if (wer === 'onno') { spiele(spezial ? 'blitz' : 'anker'); ton.ducke(0.35, 0.6); } else if (wer === 'tilda') spiele(spezial ? 'luke' : 'nagel'); else spiele('plumps', { hoehe: streue(spezial ? 0.8 : 1), laut: spezial ? 0.6 : 1 });
          break;
        }
        case 'auftauchen': spiele('luke', { hoehe: streue(1.15) }); spiele(einer('wucht')); break;
        case 'heilung': spiele('schlummer', { hoehe: 1 }); break;
        case 'mondritt': spiele('mondfall', { hoehe: 1, laut: 0.8 }); rufe('super', RANG.gross); ton.ducke(0.4, 1.2); break;
        case 'mond': spiele('mondsturz', { hoehe: 1.1 - e.gross * 0.0009 }); ton.ducke(0.25, 0.9); break;
        case 'geschossEnde': {
          if (e.was === Wurfding.Schall) { if (e.wie !== 1) spiele(einer('leicht'), { hoehe: streue(1.3), laut: 0.6 }); break; }
          if (e.was >= Wurfding.Plasma) { if (e.was === Wurfding.Plasma && e.wie !== 1) spiele('plasmatreffer'); break; }
          const hagel = e.was === Wurfding.Hagel;
          if (hagel && e.wie === 1) break;
          spiele(e.wie === 1 ? 'zisch' : hagel || e.was === Wurfding.Ziegel ? 'ziegelbruch' : e.was === Wurfding.Laterne ? 'explosion' : e.was === Wurfding.Schornstein ? 'schornstein' : 'zisch', hagel ? { laut: 0.55, hoehe: streue(1, 0.15) } : {});
          if (e.was === Wurfding.Schornstein) ton.ducke(0.4, 0.5);
          break;
        }
        case 'gespiegelt': spiele('spiegel'); break;
        case 'hinaus': {
          // Wer ein Leben verliert, schreit auf seine Art. Die Musik macht so lange Platz
          if (!ton.spieleZug(wer, 'verlust', { ort })) { if (klein) rufe('raus', RANG.gross); else this.sprich(e.wer, RANG.gross, 0.06, false, (nach) => ton.rufeGepackt(wer, 'verlust', { ort, hoehe: streue(1, 0.03), nach })); }
          // Hat Adnaya nachgeholfen, verabschiedet sie sich
          const s = this.schuld[e.wer], t = s && s.von !== e.wer && z.schritt - s.wann < 360 ? z.kaempfer[s.von] : undefined;
          if (t && figur(s!.von) === 'adnaya') this.rufe(s!.von, 'tschuess', RANG.gross, t.x, 0.2);
          this.schuld[e.wer] = undefined;
          spiele('hinaus', { hoehe: 1, laut: 0.8 }); ton.ducke(0.3, 1.5); break;
        }
      }
    }
  }

  /** Zeit bis zum nächsten Geräusch der Umgebung: Brandung, Möwen, Boje, Schiff, Wal. */
  private readonly warte = [1, 5, 8, 17, 26];
  /** Was man am Leuchtturm immer hört, leise und an wechselnden Stellen. */
  meer(dt: number): void { this.umgebung(dt, [['brandung', 3.2, 3], ['moewe', 7, 9], ['bojenglocke', 9, 7], ['schiffshorn', 26, 22], ['walgesang', 30, 25]]); }
  /** Auf dem Traummond: Spieluhr, Eisenbahn, Funk und Quietscheente. */
  mond(dt: number): void { this.umgebung(dt, [['spieluhr', 6, 7], ['holzbahn', 19, 14], ['funk', 15, 16], ['quietsch', 24, 20]]); }

  /** In der Burgruine: am Tag Vögel und Raben, nachts Eule, Wind in den Mauern und Grillen. */
  burg(dt: number, nacht: boolean): void { this.umgebung(dt, nacht ? [['eule', 9, 8], ['mauerwind', 13, 9], ['eule', 21, 16]] : [['waldvogel', 5, 5], ['rabe', 14, 12], ['waldvogel', 9, 8]]); }

  private umgebung(dt: number, dran: readonly (readonly [Klang | 'brandung' | 'moewe' | 'spieluhr', number, number])[]): void {
    dran.forEach(([n, mindestens, dazu], i) => {
      if ((this.warte[i]! -= dt) > 0) return;
      this.warte[i] = mindestens + Math.random() * dazu;
      ton.spiele(n === 'brandung' || n === 'moewe' || n === 'spieluhr' ? einer(n) : n, { ort: n === 'bojenglocke' ? 0.5 : Math.random() * 1.4 - 0.7, laut: n === 'brandung' ? 0.55 : 0.5, hoehe: streue(1, 0.08) });
    });
  }

  private schlag(a: number, wer: Wahl, spiele: (n: Klang, art?: Art) => void): void {
    if (a === Schlag.LuftTief || a === Schlag.SpezialSturz) { spiele('sturz', { hoehe: streue(KOERPER[wer].hoehe) }); return; }
    if (wer === 'adnaya') {
      if (a === Schlag.Super || a === Schlag.SpezialStand) return;      // kommt mit `mondritt` und `geworfen`
      if (a === Schlag.SpezialHoch) return spiele('sichel', { hoehe: 1 });
      if (a === Schlag.SpezialTief) return spiele('trotz');
      const w = a >= Schlag.WuchtSeite && a <= Schlag.WuchtTief;
      if (w) spiele('schrei', { hoehe: streue(1.15, 0.09), laut: 0.8 }); else spiele(einer('schwung'), { hoehe: streue(1.3), laut: 0.7 });
      return;
    }
    if (wer === 'kai') {
      if (a === Schlag.SpezialStand) return;      // kommt mit `geworfen`
      if (a === Schlag.Super) { spiele('sonneladen', { hoehe: 1 }); ton.ducke(0.5, 1); return; }
      if (a === Schlag.SpezialHoch || a === Schlag.SpezialSeite) return spiele('schub', { hoehe: streue(a === Schlag.SpezialHoch ? 0.85 : 1.1) });
      if (a === Schlag.SpezialTief) { spiele(einer('saebel'), { hoehe: streue(0.9) }); spiele(einer('saebel'), { hoehe: streue(0.95), nach: 0.22 }); return; }
      if (a === Schlag.LuftHoch || a === Schlag.WuchtHoch) return spiele('plasma', { hoehe: streue(a === Schlag.WuchtHoch ? 0.75 : 1), laut: a === Schlag.WuchtHoch ? 1.1 : 0.8 });
      if (a === Schlag.Leicht || a === Schlag.Nachschlag || a === Schlag.Tief || a === Schlag.Lauf || a === Schlag.LuftHinten) return spiele(einer('schwung'), { hoehe: streue(0.85), laut: 0.9 });
      spiele(einer('saebel'), { hoehe: streue(a === Schlag.WuchtSeite || a === Schlag.WuchtTief ? 0.82 : 1.05) });
      return;
    }
    if (wer === 'sojina') {
      if (a === Schlag.SpezialStand) return spiele('griff', { hoehe: 0.8, laut: 0.7 });
      if (a === Schlag.Super) { spiele('geisterruf', { hoehe: 1 }); ton.ducke(0.4, 1.4); return; }
      const schwer = (a >= Schlag.WuchtSeite && a <= Schlag.WuchtTief) || a === Schlag.SpezialSeite;
      spiele(einer('stahl'), { hoehe: streue(schwer ? 0.8 : a === Schlag.Leicht || a === Schlag.Nachschlag ? 1.15 : 1), laut: schwer ? 1.15 : 0.85 });
      if (a === Schlag.SpezialTief || a === Schlag.SpezialHoch) spiele(einer('stahl'), { hoehe: streue(1.05), nach: 0.2 });
      return;
    }
    const onno = wer === 'onno';
    if (a === Schlag.Super) { spiele(onno ? 'leuchtfeuer' : 'lawine', { hoehe: 1 }); ton.ducke(0.4, 1.2); return; }
    if (a === Schlag.SpezialSeite) return spiele(onno ? 'sturm' : 'schlittern');
    if (a === Schlag.SpezialHoch) return spiele(onno ? 'horn' : 'haken', { hoehe: 1 });
    if (a === Schlag.SpezialTief && !onno) return spiele('blech');
    if (a >= Schlag.SpezialStand) return;
    const wucht = a >= Schlag.WuchtSeite && a <= Schlag.WuchtTief;
    if (wucht) { spiele(einer('wucht'), { hoehe: streue(onno ? 0.8 : 1.05) }); if (onno) spiele(einer('kette')); return; }
    // Onno schwingt die Laterne, Tilda schlägt mit der Hand
    spiele(onno && a >= Schlag.Seite ? einer('kette') : einer('schwung'), { hoehe: streue(onno ? 0.85 : 1), laut: 0.9 });
  }

  /** Je Bild: Schritte, abgebrochenes Aufladen, voller Balken und wie heiß es hergeht. `glut`: wie stark die Waffe leuchtet, 0 bis 1. */
  begleite(z: Zustand, ab: (i: number) => number, figur: (i: number) => Wahl, kampf: boolean, dt: number, glut: (i: number) => number = () => 0): void {
    let eng = 0;
    z.kaempfer.forEach((k, i) => {
      if (figur(i) === 'adnaya') void ton.holeStimme();
      const laeuft = k.lage === Lage.Rennen || k.lage === Lage.Gehen;
      this.weg[i] = laeuft ? (this.weg[i] ?? 0) + Math.abs(k.vx) * dt * 60 : 700;
      if (this.weg[i]! > KOERPER[figur(i)].schritt) {
        this.weg[i] = 0;
        if (!ton.spieleZug(figur(i), 'schritt', { ort: k.x / 19000 })) ton.spiele(einer('schritt'), { ort: k.x / 19000, laut: k.lage === Lage.Rennen ? 0.9 : 0.45, hoehe: streue(figur(i) === 'onno' ? 0.72 : KOERPER[figur(i)].hoehe, 0.1) });
      }
      // Der Dauerstrahl brummt in Stücken, die ineinander übergehen. Endet der Strahl, klingt er sofort aus
      const feuert = strahlt(k, FIGUREN[figur(i)]);
      this.brummt[i] = feuert ? (this.brummt[i] ?? 0) - dt : 0;
      if (feuert && this.brummt[i]! <= 0) { this.brummt[i] = 0.3; ton.spiele('strahl', { ort: k.x / 19000 }); }
      // Man hört, was man sieht: Je heller die Runen auf Sojinas Klinge, desto höher und voller summen sie
      if (figur(i) === 'sojina') {
        const g = k.lage === Lage.Besiegt ? 0 : glut(i);
        this.summt[i] = g > 0.1 ? (this.summt[i] ?? 0) - dt : 0;
        if (g > 0.1 && this.summt[i]! <= 0) { this.summt[i] = 0.7; ton.spiele('runensummen', { ort: k.x / 19000, hoehe: 0.84 + g * 0.28, laut: 0.10 + g * 0.32 }); }
        if (g > 0.95 && !this.sang[i]) { this.sang[i] = true; ton.spiele('klingensang', { ort: k.x / 19000, laut: 0.7 }); }
        else if (g < 0.7) this.sang[i] = false;
      }
      const hoch = k.lage === Lage.Gehalten && z.kaempfer[k.partner]?.lage === Lage.Halten;
      this.protest[i] = hoch ? (this.protest[i] ?? PROTEST.erst) - dt : PROTEST.erst;
      if (hoch && this.protest[i]! <= 0) { this.protest[i] = PROTEST.dann; this.gepackt(i, figur(i), 'lustig', k.x); }
      this.ruhe[i] = k.lage === Lage.Stehen ? (this.ruhe[i] ?? 0) + dt : 0;
      if (this.ruhe[i]! > 3.2 && figur(i) === 'adnaya') { this.ruhe[i] = -2 - Math.random() * 4; this.rufe(i, 'stehen', RANG.brabbeln, k.x); }
      if (this.laden[i] && !(k.lage === Lage.Angriff && k.laedt > 0)) { this.laden[i]!(); this.laden[i] = null; }
      const voll = k.prozent >= ab(i) && k.lage !== Lage.Besiegt;
      if (voll && this.voll[i] === false && kampf) ton.spiele('warnung', { ort: k.x / 19000 });
      this.voll[i] = voll;
      if (kampf && k.leben > 0) eng = Math.max(eng, Math.min(1, k.prozent / ab(i)) + (k.leben === 1 ? 0.2 : 0));
    });
    // Steht die Flut auf der Insel, toben die Trommeln wie die Brandung, egal wie voll die Balken sind
    if (kampf && z.flutLage === 2) eng = Math.max(eng, 0.9);
    // Schwerelos summen die Kinder und die Klangstäbe hallen, auch wenn die Balken noch leer sind
    if (kampf && schwerelos(z)) eng = Math.max(eng, 0.5);
    ton.hitze(z.phase === Phase.Kampf ? Math.min(1, eng) : 0);
  }
}
