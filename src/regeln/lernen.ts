/**
 * Der Computergegner lernt innerhalb einer Runde.
 *
 * 1. Erkennen: Jeder Treffer macht ihn mit dieser Art Angriff vertrauter, Wiederholungen besonders.
 *    Andere Treffer und die Zeit lassen ihn wieder vergessen. Je vertrauter, desto öfter reagiert er gezielt.
 * 2. Antworten: Gegen jede Masche kennt er mehrere Antworten und merkt sich, welche geholfen hat.
 *    Was schiefgeht, versucht er seltener. So lässt er sich auch nicht auf eine einzige Antwort festnageln.
 *
 * Nur ganze Zahlen und kein echter Zufall: Gleiche Runden ergeben immer das gleiche Gedächtnis.
 */
import { Schlag } from './angriffe';
import { Lage, type Ereignis, type Kaempfer, type Zustand } from './spiel';

/** Maschen des Gegners, zugleich die Lagen, in denen sie drohen. */
export const Masche = {
  /** Er wartet unter mir und schlägt nach oben. */
  VonUnten: 0,
  /** Er kommt am Boden und schlägt nach vorn. */
  AmBoden: 1,
  /** Er springt mich an. */
  AusDerLuft: 2,
  /** Er hält ständig den Schild. */
  Schild: 3,
  /** Er greift und wirft. */
  Griff: 4,
  /** Er wirft aus der Ferne. */
  Fern: 5,
} as const;

/** Antworten je Masche, die Zahl ist der Platz in der jeweiligen Liste. */
export const Antwort = {
  Weglenken: 0, Wegspringen: 1, Tritt: 2, Schnellfall: 3, LuftAusweichen: 4,
  Zurueckweichen: 0, Ueberspringen: 1, Zuvorkommen: 2, Fussfeger: 3, Blocken: 4, Rollen: 5,
  Abfangen: 0, Ausweichen: 1, Unterlaufen: 2, Entgegenspringen: 3, Abschirmen: 4,
  Packen: 0, Abwarten: 1,
  Drueberspringen: 0, Abblocken: 1, Zerschlagen: 2,
  Draufhauen: 0, Weghuepfen: 1, Wegducken: 2,
} as const;

export interface LernWerte {
  /** So viel vertrauter wird er durch einen Treffer. */
  neu: number;
  /** Und so viel, wenn dieselbe Masche direkt noch einmal trifft. */
  wieder: number;
  /** Verlust je 240 Schritte. */
  vergisst: number;
  /** Öfter als so viel Prozent reagiert er nie richtig. */
  hoechstens: number;
}
/** Leicht fällt lange auf dieselbe Masche herein, schwer hat sie nach etwa zwei Treffern durchschaut. */
export const LERNEN = {
  sehrleicht: { neu: 4, wieder: 10, vergisst: 9, hoechstens: 30 },
  leicht: { neu: 9, wieder: 22, vergisst: 7, hoechstens: 58 },
  mittel: { neu: 15, wieder: 35, vergisst: 6, hoechstens: 85 },
  schwer: { neu: 22, wieder: 42, vergisst: 4, hoechstens: 92 },
} satisfies Record<string, LernWerte>;
export type Staerke = keyof typeof LERNEN;

export interface Gedaechtnis {
  stufe: Staerke;
  /** Je Masche 0 bis 100. */
  vertraut: number[];
  /** Je Masche und Antwort 0 bis 100. */
  erfolg: number[][];
  letzte: number;
  /** Laufende Antwort: gegen welche Masche, welche, seit wann. -1 heißt keine. */
  masche: number;
  antwort: number;
  seit: number;
  /** Schritte, seit die Lage nicht mehr besteht. */
  vorbei: number;
  /** Fluchtrichtung der laufenden Antwort. */
  seite: number;
  /** In dieser Lage hat er sich schon entschieden, nichts Besonderes zu tun. */
  entschieden: number;
  /** 1, wenn er im Schritt davor am Boden stand. */
  stand: number;
  /** Auf wen er es abgesehen hat, Platz im Kampf. -1: auf den Nächsten. */
  ziel: number;
}

/** Für jede Runde ein frisches. */
export function neuesGedaechtnis(stufe: Staerke = 'mittel'): Gedaechtnis {
  return {
    stufe, vertraut: [0, 0, 0, 0, 0, 0], erfolg: [[60, 55, 45, 40, 50], [50, 45, 50, 45, 55, 40], [55, 45, 45, 40, 50], [65, 40], [55, 45, 50], [55, 50, 40]],
    letzte: -1, masche: -1, antwort: -1, seit: 0, vorbei: 0, seite: 1, entschieden: -1, stand: 1, ziel: -1,
  };
}

/** Wiederholbarer Wurf von 0 bis n-1. */
export function wurf(a: number, b: number, n: number): number {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 17, 0xc2b2ae35);
  h ^= h >>> 13;
  h = Math.imul(h, 0x27d4eb2f);
  return ((h ^ (h >>> 15)) >>> 0) % n;
}

/** `wirbelt`: Er schlägt gerade selbst mit dem Spezial nach unten zu. Sonst war es etwas Geworfenes, etwa Onnos Laterne. */
function mascheVon(angriff: number, beideUnten: boolean, wirbelt: boolean): number {
  if (angriff === Schlag.SpezialStand || (angriff === Schlag.SpezialTief && !wirbelt)) return Masche.Fern;
  if (angriff === Schlag.SpezialTief) return Masche.AmBoden;
  if (angriff === Schlag.SpezialSturz) return Masche.AusDerLuft;
  if (beideUnten) return Masche.AmBoden;
  if (angriff === Schlag.Hoch || angriff === Schlag.LuftHoch || angriff === Schlag.WuchtHoch || angriff === Schlag.SpezialHoch) return Masche.VonUnten;
  return angriff >= Schlag.LuftNeutral && angriff <= Schlag.LuftTief ? Masche.AusDerLuft : Masche.AmBoden;
}

/** Welche Masche könnte jetzt kommen? */
function drohend(g: Gedaechtnis, ich: Kaempfer, er: Kaempfer, z: Zustand): number {
  const weit = Math.abs(er.x - ich.x), hoch = ich.y - er.y;
  if (er.leben <= 0 || er.schutz > 60) return -1;
  if (ich.boden >= 0 && z.geschosse.some((q) => q.liegt < 0 && z.kaempfer[q.wer] === er && (ich.x - q.x) * q.vx > 0 && Math.abs(ich.x - q.x) < 6000)) return Masche.Fern;
  const beideUnten = ich.boden >= 0 && er.boden >= 0 && Math.abs(hoch) < 900;
  if (beideUnten && (er.lage === Lage.Schild || er.lage === Lage.Senken) && weit < 2200) return Masche.Schild;
  // Knapp über dem Boden drohen Schläge nach vorn und nach oben: Es zählt, was er öfter erlebt hat
  if (ich.boden < 0 && er.boden >= 0 && hoch > -900 && weit < 2700 && (hoch <= 500 || (hoch < 1900 && g.vertraut[Masche.AmBoden]! > g.vertraut[Masche.VonUnten]!))) return Masche.AmBoden;
  if (ich.boden < 0 && hoch > 500 && weit < 2400) return Masche.VonUnten;
  if (er.boden < 0 && hoch < 400 && weit < 3400) return Masche.AusDerLuft;
  const stuermt = er.lage === Lage.Angriff && er.angriff === Schlag.SpezialSeite;
  if (beideUnten && weit < (stuermt ? 3800 : 2700)) return g.vertraut[Masche.Griff]! > g.vertraut[Masche.AmBoden]! ? Masche.Griff : Masche.AmBoden;
  return -1;
}

/** Der Gegner, um den es gerade geht: der ausgesuchte, sonst der nächste. Mitspieler und Ausgeschiedene zählen nie. */
export function gegnerVon(z: Zustand, wer: number, ziel = -1): Kaempfer | null {
  const ich = z.kaempfer[wer]!, geht = (i: number) => i !== wer && z.teams[i] !== z.teams[wer] && z.kaempfer[i]!.leben > 0;
  if (ziel >= 0 && ziel < z.kaempfer.length && geht(ziel)) return z.kaempfer[ziel]!;
  let er: Kaempfer | null = null;
  z.kaempfer.forEach((o, i) => { if (geht(i) && (!er || Math.abs(o.x - ich.x) < Math.abs(er.x - ich.x))) er = o; });
  return er;
}

function rege(liste: number[], i: number, um: number): void {
  liste[i] = Math.max(0, Math.min(100, (liste[i] ?? 0) + um));
}

/** Nach jedem Schritt aufrufen. `wer` ist der Computer. */
export function beobachte(g: Gedaechtnis, z: Zustand, ereignisse: readonly Ereignis[], wer: number): void {
  const ich = z.kaempfer[wer], er = ich ? gegnerVon(z, wer, g.ziel) : null;
  if (!ich || !er || z.phase !== 1) return;
  const w = LERNEN[g.stufe];
  if (z.schritt % 240 === 0) g.vertraut.forEach((_, m) => rege(g.vertraut, m, -w.vergisst));
  const ende = () => { g.masche = g.antwort = -1; };

  for (const e of ereignisse) {
    // Aus Blitzen lernt niemand etwas über den Gegner
    if ('angriff' in e && e.angriff >= Schlag.Blitz) continue;
    // Mein Schlag blieb am Schild hängen, oder ich habe seinen abgefangen
    const abgeprallt = e.art === 'block' && e.wer !== wer;
    if (e.art === 'block' && !abgeprallt && g.masche >= 0) rege(g.erfolg[g.masche]!, g.antwort, 8);
    // Würfe zählen schon beim Packen
    if (!abgeprallt && e.art !== 'treffer' && e.art !== 'gepackt') continue;
    if (e.art === 'treffer' && e.wer === wer && e.angriff >= Schlag.WurfVorn && e.angriff <= Schlag.WurfTief) continue;
    if (!abgeprallt && e.wer !== wer) {
      if (g.masche >= 0) rege(g.erfolg[g.masche]!, g.antwort, 20);
      continue;
    }
    const m = abgeprallt ? Masche.Schild : e.art === 'gepackt' ? Masche.Griff : e.art === 'treffer' ? mascheVon(e.angriff, g.stand > 0 && er.boden >= 0, er.lage === Lage.Angriff && er.angriff === Schlag.SpezialTief) : -1;
    if (m < 0) continue;
    if (g.masche >= 0) rege(g.erfolg[g.masche]!, g.antwort, -30);
    ende();
    g.entschieden = -1;
    g.vertraut.forEach((_, i) => { if (i !== m) rege(g.vertraut, i, -4); });
    rege(g.vertraut, m, m === g.letzte ? w.wieder : w.neu);
    g.letzte = m;
  }

  g.stand = ich.boden >= 0 ? 1 : 0;
  const droht = ich.leben > 0 ? drohend(g, ich, er, z) : -1;
  if (g.masche >= 0) {
    g.seit++;
    g.vorbei = droht === g.masche ? 0 : g.vorbei + 1;
    if (g.vorbei > 14 || g.seit > 150) {
      rege(g.erfolg[g.masche]!, g.antwort, 10);   // heil herausgekommen
      ende();
    }
    return;
  }
  if (droht !== g.entschieden) g.entschieden = -1;
  if (droht < 0 || g.entschieden === droht) return;
  g.entschieden = droht;
  if (wurf(z.schritt, 7 + wer, 100) >= Math.min(g.vertraut[droht]!, w.hoechstens)) return;
  let beste = 0, wert = -1;
  g.erfolg[droht]!.forEach((s, i) => {
    const n = s + wurf(z.schritt, 20 + i, 30);
    if (n > wert) { wert = n; beste = i; }
  });
  g.masche = droht;
  g.antwort = beste;
  g.seit = g.vorbei = 0;
  // Weg vom Gegner, aber nicht über den Rand hinaus
  const weg = ich.x === er.x ? (wurf(z.schritt, 31, 2) ? 1 : -1) : ich.x > er.x ? 1 : -1;
  g.seite = ich.x * weg > 5500 ? -weg : weg;
}
