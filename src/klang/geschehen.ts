import type { Wahl } from '../einstellungen';
import { Schlag, Wurfding } from '../regeln/angriffe';
import { Lage, Phase, type Ereignis, type Zustand } from '../regeln/spiel';
import type { Klang } from './marken';
import { ton, type Art } from './ton';

/** Wie viele Fassungen es von einem Klang gibt. */
const FASSUNGEN = { schwung: 4, wucht: 3, kette: 3, leicht: 5, mittel: 4, schwer: 3, schritt: 5, block: 3 } as const;
const zuletzt: Partial<Record<keyof typeof FASSUNGEN, number>> = {};
/** Eine zufällige Fassung, aber nie dieselbe zweimal hintereinander. */
const einer = (name: keyof typeof FASSUNGEN): Klang => {
  const n = FASSUNGEN[name], i = ((zuletzt[name] ?? 0) + 1 + Math.floor(Math.random() * (n - 1))) % n;
  zuletzt[name] = i;
  return `${name}${i}` as Klang;
};
/** Leicht verschiedene Tonhöhe, damit nichts nach Maschine klingt. */
const streue = (mitte = 1, um = 0.06) => mitte * (1 + (Math.random() * 2 - 1) * um);

/** Übersetzt, was in den Regeln passiert, in Klänge. Spielt nur ab, entscheidet nichts. */
export class Geschehen {
  private readonly weg: number[] = [];
  private readonly voll: boolean[] = [];
  private readonly laden: ((() => void) | null)[] = [];

  /** Bei jeder neuen Runde. */
  neu(): void {
    this.laden.forEach((f) => f?.());
    this.weg.length = this.voll.length = this.laden.length = 0;
    ton.hitze(0);
  }

  hoere(liste: readonly Ereignis[], z: Zustand, figur: (i: number) => Wahl): void {
    for (const e of liste) {
      const k = z.kaempfer[e.wer];
      if (e.art === 'kampf') { ton.spiele('los'); ton.ducke(0.3, 0.5); continue; }
      if (e.art === 'vorbei') { ton.spiele('vorbei'); continue; }
      if (e.art === 'wind') {
        if (e.was) ton.spiele(e.was === 1 ? 'boewarnung' : 'boe', { ort: e.richtung * -0.35 });
        continue;
      }
      if (e.art === 'blitz') {
        ton.spiele(e.was === 1 ? 'blitzwarnung' : 'blitz', { ort: e.x / 19000, hoehe: streue() });
        if (e.was === 2) ton.ducke(0.4, 0.5);
        continue;
      }
      if (!k) continue;
      const onno = figur(e.wer) === 'onno', ort = ('x' in e ? e.x : k.x) / 19000;
      // Onno ist schwerer, das hört man an jeder Bewegung
      const spiele = (n: Klang, a: Art = {}) => ton.spiele(n, { ort, hoehe: streue(), ...a }), schwer = onno ? 0.8 : 1;
      switch (e.art) {
        case 'sprung': spiele('sprung', { hoehe: streue(schwer) }); break;
        case 'doppelsprung': spiele('doppelsprung', { hoehe: streue(schwer) }); break;
        case 'landung': spiele(e.hart ? 'hart' : 'landung', { hoehe: streue(schwer), laut: onno ? 1.15 : 0.9 }); break;
        case 'wende': case 'durchfall': spiele(einer('schritt'), { laut: 1.3, hoehe: streue(0.85) }); break;
        case 'schnellfall': spiele(einer('schwung'), { laut: 0.6, hoehe: streue(1.3) }); break;
        case 'kante': case 'hochziehen': spiele('kante', { hoehe: streue(schwer), laut: e.art === 'kante' ? 1 : 0.6 }); break;
        case 'erscheinen': if (z.phase === Phase.Kampf) spiele('erscheinen', { hoehe: 1 }); break;
        case 'schlag': this.schlag(e.angriff, onno, spiele); break;
        case 'superbereit': if (z.phase === Phase.Kampf) spiele('superbereit', { hoehe: 1 }); break;
        case 'laden':
          this.laden[e.wer]?.();
          this.laden[e.wer] = spiele('laden', { hoehe: schwer });
          break;
        case 'treffer': {
          const kraft = Math.min(1, e.wucht / 560);
          if (e.raus) { spiele('voll', { hoehe: 1 }); ton.ducke(0.25, 0.8); break; }
          spiele(kraft > 0.6 ? einer('schwer') : kraft > 0.3 ? einer('mittel') : einer('leicht'), { laut: 0.75 + kraft * 0.4, hoehe: streue(1.08 - Math.min(0.2, e.schaden * 0.012)) });
          if (kraft > 0.6) ton.ducke(0.55, 0.3);
          break;
        }
        case 'panzer': spiele('panzer'); break;
        case 'griffstoss': spiele(einer('leicht')); break;
        case 'schild': spiele('schild', { hoehe: schwer }); break;
        case 'block': spiele(e.perfekt ? 'perfekt' : einer('block'), { laut: e.perfekt ? 1 : 0.7 + Math.min(0.5, e.schaden * 0.03) }); break;
        case 'schildbruch': spiele('schildbruch', { hoehe: 1 }); ton.ducke(0.4, 0.6); break;
        case 'ausweichen': spiele('ausweichen', { hoehe: streue(schwer) }); break;
        case 'griff': spiele(einer('schwung'), { laut: 0.7, hoehe: streue(0.8) }); break;
        case 'gepackt': spiele('griff'); break;
        case 'losgerissen': spiele('griff', { hoehe: streue(1.3) }); break;
        case 'wurf': spiele('wurf', { hoehe: streue(schwer) }); break;
        case 'geworfen': if (e.was < 3) spiele((['ziegel', 'licht', 'falle'] as const)[e.was] ?? 'ziegel'); break;
        case 'geschossEnde': {
          const hagel = e.was === Wurfding.Hagel;
          if (hagel && e.wie === 1) break;
          spiele(e.wie === 1 ? 'zisch' : hagel || e.was === Wurfding.Ziegel ? 'ziegelbruch' : e.was === Wurfding.Laterne ? 'explosion' : e.was === Wurfding.Schornstein ? 'schornstein' : 'zisch', hagel ? { laut: 0.55, hoehe: streue(1, 0.15) } : {});
          if (e.was === Wurfding.Schornstein) ton.ducke(0.4, 0.5);
          break;
        }
        case 'gespiegelt': spiele('spiegel'); break;
        case 'hinaus': spiele('hinaus', { hoehe: 1 }); ton.ducke(0.4, 0.5); if (z.phase === Phase.Kampf) ton.belohne(); break;
      }
    }
  }

  private schlag(a: number, onno: boolean, spiele: (n: Klang, art?: Art) => void): void {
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

  /** Je Bild: Schritte, abgebrochenes Aufladen, voller Balken und wie heiß es hergeht. */
  begleite(z: Zustand, ab: (i: number) => number, figur: (i: number) => Wahl, kampf: boolean, dt: number): void {
    let eng = 0;
    z.kaempfer.forEach((k, i) => {
      const laeuft = k.lage === Lage.Rennen || k.lage === Lage.Gehen;
      this.weg[i] = laeuft ? (this.weg[i] ?? 0) + Math.abs(k.vx) * dt * 60 : 700;
      if (this.weg[i]! > (figur(i) === 'onno' ? 1500 : 1300)) {
        this.weg[i] = 0;
        ton.spiele(einer('schritt'), { ort: k.x / 19000, laut: k.lage === Lage.Rennen ? 0.9 : 0.45, hoehe: streue(figur(i) === 'onno' ? 0.72 : 1, 0.1) });
      }
      if (this.laden[i] && !(k.lage === Lage.Angriff && k.laedt > 0)) { this.laden[i]!(); this.laden[i] = null; }
      const voll = k.prozent >= ab(i) && k.lage !== Lage.Besiegt;
      if (voll && this.voll[i] === false && kampf) ton.spiele('warnung', { ort: k.x / 19000 });
      this.voll[i] = voll;
      if (kampf && k.leben > 0) eng = Math.max(eng, Math.min(1, k.prozent / ab(i)) + (k.leben === 1 ? 0.2 : 0));
    });
    ton.hitze(z.phase === Phase.Kampf ? Math.min(1, eng) : 0);
  }
}
