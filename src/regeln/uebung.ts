/** Die Übungsfigur in „Frei üben“: Verhalten und Schaden sind einstellbar, Leben verliert niemand. */
import { stelle } from './leuchtturm';
import { schwerelos } from './traummond';
import { zerteilt, type Arena } from './arena';
import { denke } from './computer';
import type { Gedaechtnis } from './lernen';
import { KEINE_EINGABE, Lage, Taste, type Eingabe, type Ereignis, type Zustand } from './spiel';
import { KAMPF, SUPER, type FigurWerte } from './werte';

export const VERHALTEN = ['steht', 'lenkt', 'schildet', 'springt', 'kaempft'] as const;
export type Verhalten = (typeof VERHALTEN)[number];
/** Schaden, auf dem die Figur bleibt. -1: Er steigt wie im Kampf. */
export const SCHAEDEN = [-1, 0, 30, 60, 90, 120] as const;
export const TEMPI = [100, 75, 50] as const;

export interface Uebung {
  verhalten: Verhalten;
  schaden: number;
  tempo: number;
  /** Treffer am Stück, bei denen sie sich nicht wehren konnte, und ihr Schaden. */
  treffer: number;
  summe: number;
  /** Schritte seit dem letzten Treffer. */
  ruhe: number;
}

export function neueUebung(alt?: Uebung): Uebung {
  return { verhalten: alt?.verhalten ?? 'steht', schaden: alt?.schaden ?? -1, tempo: alt?.tempo ?? 100, treffer: 0, summe: 0, ruhe: 9999 };
}

/** Was die Übungsfigur in diesem Schritt drückt. */
export function uebe(u: Uebung, z: Zustand, arena: Arena, laune: number, g: Gedaechtnis, w?: FigurWerte, alle?: readonly FigurWerte[]): Eingabe {
  // Auf dem Mond ist die rechte innere Fläche ihr Zuhause, denn in der Mitte klafft ein Krater, in der Burgruine der rechte Hof
  const k = z.kaempfer[1], du = z.kaempfer[0], heim = arena.mond || arena.burg ? 1 : 0, haupt = arena.plattformen[heim];
  if (!k || !du || !haupt) return KEINE_EINGABE;
  const mitte = (haupt.links + haupt.rechts) / 2, zurMitte = (x: number) => (x > mitte ? -1 : 1);
  if (u.verhalten === 'kaempft') return denke(z, 1, arena, laune, g, w, alle);
  if (schwerelos(z) && k.lage !== Lage.Getroffen && k.lage !== Lage.Haengen) {
    // Schwebt ruhig vor sich hin und landet rechtzeitig, bevor die Schwerkraft zurückkommt
    if (z.schwebeRest < 300) return k.boden >= 0 ? KEINE_EINGABE : { ...denke(z, 1, arena, laune, g, w, alle), tasten: 0 };
    if (Math.abs(k.x - mitte) > (arena.mond ? 1200 : 4000) && k.boden < 0) return { x: zurMitte(k.x) * 60, y: k.y < 1500 ? 60 : 0, tasten: 0 };
    return KEINE_EINGABE;
  }
  if (zerteilt(arena) && k.lage !== Lage.Getroffen) {
    const unter = stelle(arena, z).plattformen[k.boden];
    // Bei Flut rettet sie sich auf die Scheibe und bleibt dort, bis das Wasser weg ist
    if (z.flutLage) {
      if (unter?.hoch && !unter.weg) return KEINE_EINGABE;
      if (!unter?.scheibe) return denke(z, 1, arena, laune, g, w, alle);
      const m = (unter.links + unter.rechts) / 2;
      if (Math.abs(k.x - m) > 1200) return { x: k.x > m ? -62 : 62, y: 0, tasten: 0 };
    } else if (unter && k.boden !== heim && u.ruhe > 60 && !(unter.durchlaessig && (arena.mond ? k.boden === 5 : arena.burg ? k.boden !== 2 && Math.abs(k.x) > 1900 && Math.abs(k.x) < 7400 : Math.abs(k.x) < 4300))) {
      // Vom Aufzug oder der Nachbarklippe hinüber zur Mitte, von der Scheibe erst hinunter, wenn Fels darunter ist
      return { x: zurMitte(k.x) * 100, y: 0, tasten: !unter.scheibe && (k.x > mitte ? k.x < unter.links + 500 : k.x > unter.rechts - 500) ? Taste.Springen : 0 };
    }
  }
  if (k.lage === Lage.Getroffen) return u.verhalten === 'lenkt' ? { x: k.x >= du.x ? 100 : -100, y: 0, tasten: 0 } : KEINE_EINGABE;
  // Immer zurück zur Arena, damit man weiterüben kann
  if (k.lage === Lage.Haengen) return { x: 0, y: k.zeit > 20 ? 100 : 0, tasten: 0 };
  if (k.boden < 0 && (k.x < haupt.links || k.x > haupt.rechts)) {
    return { x: zurMitte(k.x) * 100, y: 0, tasten: k.vy <= 0 && k.y < -400 && k.doppelsprungFrei > 0 && !(k.letzteTasten & Taste.Springen) ? Taste.Springen : 0 };
  }
  if (k.boden >= 0 && k.boden !== heim && u.ruhe > 60 && !z.flutLage) return { x: 0, y: k.zeit % 40 < 20 ? -100 : 0, tasten: 0 };
  if (k.boden === heim && u.ruhe > 90 && Math.abs(k.x - mitte) > (arena.mond || arena.burg ? 1400 : 5000)) return { x: zurMitte(k.x) * 62, y: 0, tasten: 0 };
  if (u.verhalten === 'schildet') return { x: 0, y: 0, tasten: Taste.Schild };
  if (u.verhalten === 'springt') return { x: 0, y: 0, tasten: k.boden >= 0 && z.schritt % 50 < 8 ? Taste.Springen : 0 };
  return KEINE_EINGABE;
}

/** Nach jedem Schritt: zählt Kombos, hält den gewählten Schaden und füllt Leben und Schild auf. */
export function werteAus(u: Uebung, davor: Zustand, z: Zustand, ereignisse: readonly Ereignis[]): void {
  const k = z.kaempfer[1], alt = davor.kaempfer[1];
  if (!k || !alt) return;
  u.ruhe++;
  for (const e of ereignisse) {
    if (e.art !== 'treffer' || e.wer !== 1) continue;
    const wehrlos = alt.lage === Lage.Getroffen && alt.betaeubt > 0;
    u.treffer = wehrlos ? u.treffer + 1 : 1;
    u.summe = wehrlos ? u.summe + e.schaden : e.schaden;
    u.ruhe = 0;
  }
  // Zum Üben ist der Superangriff immer bereit
  for (const x of z.kaempfer) { x.leben = KAMPF.leben; if (x.lage !== Lage.Angriff) x.super = SUPER.voll; }
  if (u.schaden >= 0 && k.lage !== Lage.Getroffen && k.starre === 0 && k.prozent !== u.schaden) {
    k.prozent = u.schaden;
    k.amEnde = 0;
  }
}
