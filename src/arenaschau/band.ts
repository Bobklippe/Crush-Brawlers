/**
 * Zeitband des Arena-Editors: ein ganzer Zyklus einer Arena, in dem man vor- und zurückspulen kann. Das Spiel rechnet immer genau
 * gleich, deshalb genügen einzelne gemerkte Zustände, von dort wird bis zur gesuchten Stelle nachgerechnet.
 */
import { abend, daemmert, graut, istNacht, Spuk, spukzeit } from '../regeln/burg';
import { ARENEN, type Arena, type ArenaName, type Plattform } from '../regeln/arena';
import { Schlag } from '../regeln/angriffe';
import { denke } from '../regeln/computer';
import { GREIFER } from '../regeln/greifer';
import { beobachte, neuesGedaechtnis, type Gedaechtnis } from '../regeln/lernen';
import { stelle } from '../regeln/leuchtturm';
import { type Eingabe, type Ereignis, KEINE_EINGABE, kopiere, neuesSpiel, Phase, pruefsumme, rechneSchritt, type Zustand } from '../regeln/spiel';
import { Teil, teilVon } from '../regeln/traeger';
import { SCHWEBEN } from '../regeln/traummond';
import { FIGUREN, SCHRITTE_PRO_SEKUNDE, SPIELTEMPO } from '../regeln/werte';
import type { Wahl } from '../einstellungen';
import { type Kampf, tastenBei } from '../mitschnitt';

/** So viele Schritte zeigt das Spiel in einer Sekunde. */
export const JE_SEKUNDE = (SCHRITTE_PRO_SEKUNDE * SPIELTEMPO) / 100;
/** Alle so viele Schritte wird ein Zustand gemerkt. */
const RASTER = 24;
/** Ein ganzer Zyklus. In der Burgruine zwei Tage und Nächte, denn erst dann waren alle vier Gefahren der Nacht einmal da. */
export const ZYKLUS: Record<ArenaName, number> = { dachgarten: 2760, leuchtturm: 2900, traummond: 3000, traeger: 4800, burgruine: 9960 };
/** Länger darf ein Kampf das Band nicht machen: zehn Minuten. */
export const LAENGSTENS = 600 * JE_SEKUNDE;

const NAMEN: Record<ArenaName, readonly string[]> = {
  dachgarten: ['Hauptfläche (Dach)', 'linke Plattform', 'rechte Plattform', 'obere Etage links', 'obere Etage rechts', 'oberste Fläche, die aus der Tiefe kommt'],
  leuchtturm: ['mittlere Klippe', 'linke Klippe', 'rechte Klippe', 'linker Aufzug', 'rechter Aufzug', 'Drehscheibe', 'Drehscheibe', 'Drehscheibe', 'obere Etage links', 'obere Etage rechts', 'oberste Fläche, die aus der Tiefe kommt'],
  traummond: ['innere Mondfläche links', 'innere Mondfläche rechts', 'äußere Mondfläche links', 'äußere Mondfläche rechts', 'Bauklotz links', 'Bauklotz rechts', 'Bauklotz Mitte', 'obere Etage 1', 'obere Etage 2', 'obere Etage 3', 'oberste Fläche'],
  traeger: ['Flugdeck Mitte', 'Flugdeck links', 'Flugdeck rechts', 'Hangardach links', 'Hangardach rechts', 'Brücke', 'linker Aufzug', 'rechter Aufzug', 'geparktes Raumschiff', 'obere Etage links', 'obere Etage rechts', 'oberste Fläche, die aus der Tiefe kommt'],
  burgruine: ['Burghof links', 'Burghof rechts', 'Rosengarten', 'Turmrest', 'Torbogen', 'Geisterbrücke', 'Geisterbalkon', 'Geister-Wehrgang', 'Mauerstück im Mondschein links', 'Mauerstück im Mondschein rechts', 'obere Etage links', 'obere Etage rechts', 'oberste Fläche, die aus der Tiefe kommt'],
};
export const flaechen = (arena: Arena, z: Zustand): { nr: number; name: string; p: Plattform }[] =>
  stelle(arena, z).plattformen.map((p, nr) => ({ nr, name: NAMEN[arena.name][nr] ?? `Fläche ${nr}`, p })).filter((f) => !f.p.weg);

/** Was gerade geschieht, in Worten. Leer heißt ruhig. */
export function lage(arena: Arena, z: Zustand): string {
  if (arena.dreht) return ['', 'Flut kündigt sich an', 'Flut'][z.flutLage] ?? '';
  if (arena.mond) return z.schwebeLage === 2 ? (z.schwebeRest <= SCHWEBEN.zurueck ? 'Schwerkraft kommt zurück' : 'Schwerelos') : z.schwebeLage ? 'Schwerelosigkeit naht' : '';
  if (arena.schiff) {
    const namen: Record<number, string> = {
      [Teil.Anflug]: 'Raumschiff fliegt an', [Teil.Landet]: 'Raumschiff landet', [Teil.Parkt]: 'Raumschiff parkt', [Teil.SonneWarnt]: 'Sonne geht auf', [Teil.Sonne]: 'Sonne brennt',
      [Teil.Zuendet]: 'Triebwerke zünden', [Teil.Startet]: 'Raumschiff startet', [Teil.RollWarnt]: 'Schräglage naht', [Teil.Rollt]: 'Schiff rollt',
    };
    return namen[teilVon(z)] ?? '';
  }
  if (arena.burg) {
    if (z.beute >= 0) return 'Drache trägt jemanden';
    if (z.drache > 0) return z.drache <= GREIFER.warnung ? 'Drache greift an' : 'Drache fliegt ab';
    if (graut(z)) return 'Morgengrauen';
    if (istNacht(z)) {
      const da = (s: number) => spukzeit(z, s) >= 0;
      return da(Spuk.Haende) ? 'Nacht: Geisterhände' : da(Spuk.Besessen) ? 'Nacht: Geist' : da(Spuk.Gift) ? 'Nacht: Giftnebel' : da(Spuk.Glocke) ? 'Nacht: Glocke' : 'Nacht';
    }
    return daemmert(z) ? 'Dämmerung' : z.uhr > abend(z) - 500 ? 'Abend' : '';
  }
  return ['', 'Sturm kündigt sich an', 'Sturm mit Blitzen'][z.windLage] ?? '';
}

export interface Abschnitt { von: number; bis: number; name: string }
/** Von wann bis wann die Kämpfer gekämpft haben. */
export type Kampfzeit = [von: number, bis: number];

/** Was im Rückblick auf dem Zeitbalken steht. */
export interface Marke { schritt: number; art: 'hinaus' | 'super' | 'vorbei'; wer: number }

export class Band {
  readonly arena: Arena;
  /** Wer in den Regeln mitmacht. Ohne gewählte Kämpfer stehen zwei unsichtbare da, sonst hätten die Gefahren kein Ziel. */
  readonly figuren: readonly Wahl[];
  readonly werte;
  private gemerkt: Zustand[] = [];
  private tasten: (readonly Eingabe[] | null)[] = [];
  private lagen: string[] = [];
  private ende: Zustand;
  private lese: Zustand;
  private koepfe: Gedaechtnis[] = [];
  kaempfe: Kampfzeit[] = [];
  readonly marken: Marke[] = [];
  /** Falsch: Seit diesem Kampf haben sich die Regeln geändert, er verläuft jetzt anders als damals. */
  stimmt = true;

  /** `film`: ein aufgezeichneter Kampf. Dann gelten seine Tasten von Anfang bis Ende, und nichts lässt sich anhängen. */
  constructor(readonly ort: ArenaName, gewaehlt: readonly Wahl[], kaempfe: readonly Kampfzeit[] = [], readonly film: Kampf | null = null) {
    this.arena = ARENEN[ort];
    this.figuren = gewaehlt.length ? gewaehlt : ['tilda', 'onno'];
    this.werte = this.figuren.map((f) => FIGUREN[f]);
    this.ende = film ? neuesSpiel(this.arena, film.start, film.figuren.length, film.regeln) : neuesSpiel(this.arena, 20261229, this.figuren.length, { wind: true });
    if (!film) this.ende.phase = Phase.Kampf;
    this.gemerkt.push(kopiere(this.ende));
    this.lagen.push(lage(this.arena, this.ende));
    this.lese = kopiere(this.ende);
    if (film) {
      while (this.laenge < film.laenge) {
        this.stell(this.ende);
        if (this.laenge === film.pruef[0]) this.stimmt = (pruefsumme(this.ende) | 0) === film.pruef[1];
        const s = this.laenge, vorher = this.ende.kaempfer.map((k) => k.angriff), was = this.haenge(true);
        this.ende.kaempfer.forEach((k, i) => { if (k.angriff === Schlag.Super && vorher[i] !== Schlag.Super) this.marken.push({ schritt: s, art: 'super', wer: i }); });
        for (const x of was) if (x.art === 'hinaus' || x.art === 'vorbei') this.marken.push({ schritt: s, art: x.art, wer: x.wer });
      }
      return;
    }
    for (const [von, bis] of kaempfe) {
      while (this.laenge < von) this.haenge(false);
      while (this.laenge < bis) this.haenge(true);
    }
    this.fuelle();
  }

  /** Letzter Schritt, den es schon gibt. */
  get laenge(): number { return this.tasten.length; }

  /** Im Rückblick gelten die Einstellungen von damals. */
  private stell(z: Zustand): void { for (const [ab, kombos, wind] of this.film!.stellung) if (ab <= z.schritt) { z.kombosImmer = kombos; z.windAn = wind; } }

  /** Rechnet einen Schritt. Niemand scheidet aus, und wer nur dasteht, sammelt keinen Schaden. */
  private rechne(z: Zustand, e: readonly Eingabe[] | null): Ereignis[] {
    if (this.film) {
      this.stell(z);
      return rechneSchritt(z, e ?? [], this.arena, this.werte);
    }
    const was = rechneSchritt(z, e ?? this.figuren.map(() => KEINE_EINGABE), this.arena, this.werte);
    for (const k of z.kaempfer) { k.leben = 3; if (!e) k.prozent = 0; }
    return was;
  }

  /** Hängt hinten einen Schritt an. */
  haenge(kampf: boolean): Ereignis[] {
    const s = this.laenge;
    let e: Eingabe[] | null = null;
    if (this.film) e = tastenBei(this.film, s);
    else if (kampf) {
      const letzter = this.kaempfe[this.kaempfe.length - 1];
      if (letzter?.[1] === s) letzter[1] = s + 1;
      else { this.kaempfe.push([s, s + 1]); this.koepfe = this.figuren.map(() => neuesGedaechtnis('mittel')); }
      e = this.figuren.map((_, i) => denke(this.ende, i, this.arena, 7 + i * 31, this.koepfe[i], this.werte[i], this.werte));
    }
    const was = this.rechne(this.ende, e);
    if (kampf && !this.film) this.koepfe.forEach((g, i) => beobachte(g, this.ende, was, i));
    this.tasten.push(e);
    this.lagen.push(lage(this.arena, this.ende));
    if (this.laenge % RASTER === 0) this.gemerkt.push(kopiere(this.ende));
    return was;
  }

  /** Bis zum Ende des Zyklus stehen alle nur da. */
  fuelle(): void { if (!this.film) while (this.laenge < ZYKLUS[this.ort]) this.haenge(false); }

  /** Vergisst alles nach dieser Stelle, damit es von dort neu weitergeht. */
  schneide(s: number): void {
    if (s >= this.laenge || this.film) return;
    this.ende = kopiere(this.bei(s));
    this.tasten.length = s;
    this.lagen.length = s + 1;
    this.gemerkt.length = Math.floor(s / RASTER) + 1;
    this.kaempfe = this.kaempfe.filter((k) => k[0] < s).map(([von, bis]) => [von, Math.min(bis, s)]);
    // Ein abgeschnittener Kampf beginnt mit frischem Gedächtnis, sonst ließe er sich nicht wiederholen
    this.koepfe = [];
    const letzter = this.kaempfe[this.kaempfe.length - 1];
    if (letzter?.[1] === s) this.naht = s;
  }
  private naht = -1;
  /** Beginnt ein neuer Kampf genau an der Schnittstelle, bleibt ein Schritt Pause dazwischen. */
  beginneKampf(): void { if (this.naht === this.laenge) this.haenge(false); this.naht = -1; }

  /** Der Zustand an dieser Stelle. Er gehört dem Band und darf nicht verändert werden. */
  bei(s: number, ereignisse?: Ereignis[]): Readonly<Zustand> {
    const soll = Math.max(0, Math.min(this.laenge, Math.round(s)));
    if (soll < this.lese.schritt || soll - this.lese.schritt > RASTER) this.lese = kopiere(this.gemerkt[Math.floor(soll / RASTER)]!);
    while (this.lese.schritt < soll) {
      const was = this.rechne(this.lese, this.tasten[this.lese.schritt] ?? null);
      ereignisse?.push(...was);
    }
    return this.lese;
  }

  /** Was der Reihe nach geschieht, für den Zeitbalken. Ruhige Zeiten fehlen. */
  abschnitte(): Abschnitt[] {
    const liste: Abschnitt[] = [];
    this.lagen.forEach((name, s) => {
      const l = liste[liste.length - 1];
      if (l && l.name === name) l.bis = s;
      else liste.push({ von: s, bis: s, name });
    });
    return liste.filter((a) => a.name);
  }
  name(s: number): string { return this.lagen[Math.max(0, Math.min(this.laenge, Math.round(s)))] ?? ''; }
}
