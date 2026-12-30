/**
 * Einfacher Computergegner. Er sieht nur den Spielzustand und liefert Eingaben wie ein Mensch.
 * Nur ganze Zahlen. Was er in der Runde lernt, steht in `lernen.ts`: Gleiche Runden ergeben immer gleiche Eingaben.
 */
import { GESCHOSSE, Schlag, Wurfding } from './angriffe';
import { zerteilt, type Arena, type Plattform } from './arena';
import { Antwort, Masche, wurf, type Gedaechtnis, type Staerke } from './lernen';
import { FLUT, rettung, SCHEIBE, stelle } from './leuchtturm';
import { giftstand, HAENDE, istNacht, Spuk, spukdauer, spukzeit, TAG, Teil as Burgteil, zyklus } from './burg';
import { GREIFER } from './greifer';
import { ABLAUF, dauerVon, flugrichtung, imSchatten, jaeger, neigung, sonnenstand, Teil, teilVon } from './traeger';
import { schwerelos } from './traummond';
import { boe, KEINE_EINGABE, Lage, Taste, type Eingabe, type Kaempfer, type Zustand, fussVon, mondRadius, reitet, unverwundbar } from './spiel';
import { BLITZ, FIGUREN, GRIFF, KAMPF, SCHILD, STRAHL, SUPER, type FigurWerte } from './werte';

/** Wie gut der Gegner spielt. Alle Anteile in Prozent. */
interface Koennen {
  /** So viele Schritte lang gilt eine Entscheidung. */
  takt: number;
  /** Wie oft er nur dasteht. */
  untaetig: number;
  lauf: number;
  /** Wie oft er zuschlägt, wenn jemand in Reichweite ist, und wenn der gerade offen steht. */
  angriff: number;
  strafe: number;
  wucht: number;
  /** Wie oft er vor einem Schlag den Schild hebt. */
  schild: number;
  /** Wie oft er aus dem Schild heraus zurückschlägt. */
  konter: number;
  /** Wie oft er greift: einen Schild und einfach so. */
  griffSchild: number;
  griff: number;
  /** Wie oft er einem Griff ausweicht. */
  ausweichen: number;
  /** Wie sicher er zur Arena zurückfindet. */
  rueckkehr: number;
  /** Wie oft er im Flug gegenlenkt. */
  lenkt: number;
  /** Wie oft er aus der Ferne wirft oder heranstürmt. */
  spezial: number;
  /** Wie oft er dem Blitz ausweicht. */
  blitz: number;
  /** Wie oft er den vollen Superangriff einsetzt, wenn es gerade passt. */
  super: number;
  /** So weit verschätzt er sich beim Mondritt höchstens, und so groß lässt er den Mond. */
  daneben: number;
  mond: number;
}
/** Gemessen mit `werkzeuge/staerke.vorlage.ts`: Die Stufen teilen gegen Menschen ein Viertel weniger aus als zuerst. */
export const KOENNEN: Record<Staerke, Koennen> = {
  sehrleicht: { takt: 17, untaetig: 26, lauf: 66, angriff: 11, strafe: 9, wucht: 8, schild: 9, konter: 20, griffSchild: 8, griff: 1, ausweichen: 0, rueckkehr: 65, lenkt: 25, spezial: 1, blitz: 25, super: 1, daneben: 2200, mond: 165 },
  leicht: { takt: 12, untaetig: 12, lauf: 83, angriff: 17, strafe: 16, wucht: 12, schild: 17, konter: 38, griffSchild: 16, griff: 2, ausweichen: 0, rueckkehr: 80, lenkt: 50, spezial: 2, blitz: 45, super: 4, daneben: 1600, mond: 150 },
  mittel: { takt: 8, untaetig: 0, lauf: 100, angriff: 15, strafe: 15, wucht: 12, schild: 29, konter: 75, griffSchild: 20, griff: 2, ausweichen: 0, rueckkehr: 100, lenkt: 100, spezial: 3, blitz: 80, super: 10, daneben: 800, mond: 125 },
  schwer: { takt: 7, untaetig: 0, lauf: 100, angriff: 16, strafe: 21, wucht: 11, schild: 38, konter: 75, griffSchild: 23, griff: 2, ausweichen: 29, rueckkehr: 100, lenkt: 100, spezial: 3, blitz: 95, super: 20, daneben: 300, mond: 95 },
};

/** In so vielen Schritten trifft das nächste fremde Geschoss, sonst 999. */
export function ankunft(z: Zustand, wer: number): number {
  const k = z.kaempfer[wer];
  let t = 999;
  if (k) for (const g of z.geschosse) {
    const dx = k.x - g.x;
    if (g.wer === wer || g.liegt >= 0 || g.vx * dx <= 0) continue;
    const n = (Math.max(0, Math.abs(dx) - 500) / Math.abs(g.vx)) | 0, y = g.y + g.vy * n - (((GESCHOSSE[g.art]?.schwerkraft ?? 0) * n * n) >> 1);
    if (y > k.y - 300 && y < k.y + 2200) t = Math.min(t, n);
  }
  // Wer gerade ausholt, wirft gleich: Das sieht auch ein Mensch kommen
  if (k) for (const o of z.kaempfer) {
    const dx = k.x - o.x, weit = Math.abs(dx);
    if (o === k || o.lage !== Lage.Angriff || o.angriff !== Schlag.SpezialStand || o.zeit > 17 || dx * o.blick < 0 || weit > 7000 || Math.abs(k.y - o.y) > 1200) continue;
    t = Math.min(t, 17 - o.zeit + (Math.max(0, weit - 1300) / 190 | 0));
  }
  return t;
}

/** Hinter dem Schild: halten, solange es gefährlich ist, und die Lücke danach nutzen. */
function hinterSchild(k: Kaempfer, ziel: Kaempfer, haupt: Plattform, ruhig: number, konter: boolean, frisch: (t: number) => number, naht: boolean, wirbel: number): Eingabe {
  const dx = ziel.x - k.x, weit = Math.abs(dx), zu = dx >= 0 ? 1 : -1;
  const halten = { x: 0, y: 0, tasten: Taste.Schild as number };
  if (k.lage === Lage.Senken) return KEINE_EINGABE;
  if (k.betaeubt > 0 || naht) return halten;
  if (ziel.lage === Lage.Greifen && weit < 1700) return { x: 0, y: -100, tasten: Taste.Schild };
  // Sein Schlag ist vorbei und er steht noch lange genug offen
  const spez = ziel.angriff >= Schlag.SpezialStand;
  const offen = wirbel ? ziel.zeit > wirbel && ziel.zeit < wirbel + 12 : ziel.lage === Lage.Angriff && ziel.laedt === 0 && ziel.zeit > (spez ? 23 : 9) && ziel.zeit < (spez ? 42 : ziel.angriff >= Schlag.WuchtSeite ? 30 : 19);
  if (konter && ziel.boden === k.boden && weit < 1550 && (ziel.lage === Lage.Schild || offen)) return { x: zu * 45, y: 0, tasten: Taste.Schild | frisch(Taste.Angriff) };
  // Schild fast leer: wegrollen, am liebsten zur Mitte
  if (k.schild < 1300) return { x: (k.x > haupt.rechts - 3500 ? -1 : k.x < haupt.links + 3500 ? 1 : -zu) * 100, y: 0, tasten: Taste.Schild };
  const gefahr = weit < 2300 && Math.abs(ziel.y - k.y) < 2600 && (ziel.lage === Lage.Angriff || k.zeit < 12 + (ruhig >> 2));
  return gefahr ? halten : KEINE_EINGABE;
}

/** Wirbelt der andere gerade am Boden um sich (Spezial nach unten, der selbst trifft)? Dann das letzte Einzelbild, das noch trifft, sonst 0. Onnos Laterne zählt nicht. */
function wirbelBis(ziel: Kaempfer, w: FigurWerte | undefined): number {
  const s = ziel.lage === Lage.Angriff && ziel.angriff === Schlag.SpezialTief ? w?.spezial[3] : undefined;
  return s && s.schaden > 0 ? s.anlauf + s.aktiv : 0;
}

/** Gezielte Antwort auf eine erkannte Masche. Ohne Ergebnis spielt er wie gewohnt weiter. */
function antworte(g: Gedaechtnis, k: Kaempfer, ziel: Kaempfer, haupt: Plattform, frisch: (t: number) => number, naht: number, w: FigurWerte, wirbel: number): Eingabe | null {
  const dx = ziel.x - k.x, dy = ziel.y - k.y, weit = Math.abs(dx), zu = dx >= 0 ? 1 : -1;
  const schlag = (x: number, y: number): Eingabe => ({ x, y, tasten: frisch(Taste.Angriff) });
  const lauf = (x: number): Eingabe => ({ x: (k.x > haupt.rechts - 900 && x > 0) || (k.x < haupt.links + 900 && x < 0) ? 0 : x, y: 0, tasten: 0 });
  /** Abstand und Höhe des anderen in sechs Schritten. */
  const bald = Math.abs(dx + (ziel.vx - k.vx) * 6), hoch = dy + (ziel.vy - k.vy) * 6;

  if (g.masche === Masche.Fern) {
    if (k.boden < 0) return null;
    if (w.spezial[3]?.spiegelt && naht < 12) return naht > 3 ? { x: 0, y: -100, tasten: frisch(Taste.Spezial) } : { x: 0, y: 0, tasten: Taste.Schild };
    if (g.antwort === Antwort.Drueberspringen) return naht < 15 ? { x: zu * 100, y: 0, tasten: Taste.Springen } : lauf(zu * 100);
    if (g.antwort === Antwort.Abblocken) return naht < 9 ? { x: 0, y: 0, tasten: Taste.Schild } : lauf(zu * 100);
    return naht < 5 && naht > 1 ? schlag(zu * 100, 0) : lauf(zu * 100);
  }
  if (g.masche === Masche.VonUnten) {
    if (k.boden >= 0) return lauf(g.seite * 100);
    if (g.antwort === Antwort.LuftAusweichen && k.vy < 0 && dy > -2600 && k.luftAusweichenFrei > 0) return { x: g.seite * 100, y: 0, tasten: frisch(Taste.Schild) };
    if (g.antwort === Antwort.Wegspringen && k.vy < 0 && k.doppelsprungFrei > 0) return { x: g.seite * 100, y: 0, tasten: frisch(Taste.Springen) };
    if (g.antwort === Antwort.Tritt && k.vy < 0) {
      const hoehe = -dy + k.vy * 11 - 700;
      return hoehe < 2700 && weit < 700 ? schlag(0, -100) : { x: weit > 250 ? zu * 60 : 0, y: 0, tasten: 0 };
    }
    // Erst schnell herunter, wenn man seitlich schon heraus ist
    if (g.antwort === Antwort.Schnellfall && k.vy < 0 && weit > 900) return { x: g.seite * 100, y: k.seitUnten === 0 ? -100 : 0, tasten: 0 };
    return { x: g.seite * 100, y: 0, tasten: 0 };
  }
  if (g.masche === Masche.AmBoden) {
    if (k.boden < 0) {
      const springt = k.doppelsprungFrei > 0 && k.vy < 60 && bald < 2300;
      if (g.antwort === Antwort.Zurueckweichen) return { x: g.seite * 100, y: 0, tasten: springt ? frisch(Taste.Springen) : 0 };
      if (g.antwort === Antwort.Ueberspringen && springt) return { x: zu * 100, y: 0, tasten: frisch(Taste.Springen) };
      if (bald < 1700 && hoch > -1500) return g.antwort === Antwort.Fussfeger ? schlag(0, 0) : schlag(zu * 100, 0);
      return { x: zu * 40, y: 0, tasten: 0 };
    }
    if (ziel.lage === Lage.Angriff && ziel.angriff === Schlag.SpezialSeite && ziel.zeit < 26) return weit < 3400 ? (g.antwort === Antwort.Ueberspringen && ziel.zeit > 7 ? { x: zu * 100, y: 0, tasten: Taste.Springen } : { x: 0, y: 0, tasten: Taste.Schild }) : null;
    // Er wirbelt noch: nicht hineinlaufen, sondern abwarten
    if (wirbel && ziel.zeit <= wirbel) return weit < 2400 ? { x: 0, y: 0, tasten: Taste.Schild } : KEINE_EINGABE;
    // Sein Schlag ging ins Leere: jetzt ist er offen
    if (ziel.lage === Lage.Angriff && ziel.zeit > 10 && weit < 1900) return schlag(zu * 100, 0);
    if (g.antwort === Antwort.Blocken) return bald < 1900 ? { x: 0, y: 0, tasten: Taste.Schild } : null;
    if (g.antwort === Antwort.Rollen) {
      // Erst Schild hoch, hinter ihn rollen, dann zuschlagen
      return bald < 1700 && k.muede < 2 ? { x: k.lage === Lage.Schild ? zu * 100 : 0, y: 0, tasten: Taste.Schild } : null;
    }
    if (g.antwort === Antwort.Zuvorkommen) return bald < 1750 ? schlag(zu * 100, 0) : null;
    if (g.antwort === Antwort.Fussfeger) return bald < 1600 ? schlag(0, -100) : null;
    if (g.antwort === Antwort.Ueberspringen) return bald < 2300 ? { x: zu * 100, y: 0, tasten: Taste.Springen } : null;
    return bald < 2300 ? lauf(-zu * 100) : null;
  }
  if (g.masche === Masche.Schild) {
    if (k.boden < 0) return null;
    if (g.antwort === Antwort.Abwarten) return weit < 1900 ? lauf(-zu * 62) : { x: 0, y: 0, tasten: 0 };
    return weit < 1350 ? { x: zu * 45, y: 0, tasten: Taste.Schild | frisch(Taste.Angriff) } : lauf(zu * 100);
  }
  if (g.masche === Masche.Griff) {
    if (k.boden < 0) return null;
    if (g.antwort === Antwort.Draufhauen) return bald < 1850 ? schlag(zu * 100, 0) : null;
    if (g.antwort === Antwort.Weghuepfen) return bald < 1700 ? { x: -zu * 100, y: 0, tasten: Taste.Springen } : null;
    return bald < 1600 && k.muede < 3 ? { x: 0, y: k.lage === Lage.Schild ? -100 : 0, tasten: Taste.Schild } : null;
  }
  if (g.antwort === Antwort.Abschirmen && k.boden >= 0) return bald < 1800 && hoch < 2600 ? { x: 0, y: 0, tasten: Taste.Schild } : null;
  if (k.boden < 0) return g.antwort === Antwort.Entgegenspringen && bald < 900 && hoch > 0 ? schlag(0, 100) : null;
  if (g.antwort === Antwort.Abfangen) return bald < 1050 && hoch > 200 && hoch < 2350 ? schlag(0, 100) : { x: bald > 1050 ? 0 : zu * 40, y: 0, tasten: 0 };
  if (g.antwort === Antwort.Entgegenspringen) return weit < 2200 && hoch > 900 ? { x: 0, y: 0, tasten: Taste.Springen } : null;
  return lauf((g.antwort === Antwort.Unterlaufen ? zu : g.seite) * 100);
}

/** Leuchtturm: Auf welcher Fläche ist er gerade zu Hause? Bei Flut zählt nur die Scheibe, in der Luft die nächste Klippe. */
function insel(arena: Arena, k: Kaempfer, z: Zustand): number {
  if (k.boden >= 0) return k.boden;
  const r = z.flutLage ? rettung(arena) : null;
  if (r) return arena.plattformen.indexOf(r);
  const weg = (p: Plattform) => Math.max(p.links - k.x, k.x - p.rechts, 0) + (k.y < p.oben - 2500 ? 4000 : 0);
  let b = 0;
  arena.plattformen.forEach((p, i) => { if ((!p.durchlaessig || (p.scheibe && !p.weg && k.y > p.oben - 1500)) && weg(p) < weg(arena.plattformen[b]!)) b = i; });
  return b;
}

const festDrunter = (arena: Arena, x: number): boolean => arena.plattformen.some((q) => !q.durchlaessig && x > q.links + 400 && x < q.rechts - 400);

/** Kann er sich hier von einer Insel fallen lassen? Bei Flut nur, wenn gerade ein Stück der Drehscheibe darunter ist. */
const sicherDrunter = (z: Zustand, arena: Arena, x: number): boolean =>
  giftstand(z) === null && (z.flutLage === 0 ? festDrunter(arena, x) : arena.plattformen.some((q) => q.scheibe && !q.weg && x > q.links + 1000 && x < q.rechts - 1000));

/** Leuchtturm: Weg über die Abgründe und bei Flut rechtzeitig hinauf auf die Scheibe. Ohne Ergebnis kämpft er ganz normal. */
function wegweiser(z: Zustand, wer: number, arena: Arena, k: Kaempfer, ziel: Kaempfer, haupt: Plattform, frisch: (t: number) => number, flink: boolean, laune: number): Eingabe | null {
  if (k.lage === Lage.Angriff || k.lage === Lage.Hochziehen || k.lage === Lage.LuftAusweichen) return null;
  if (arena.schiff && unterwegs(z)) { const e = deckgefahr(z, wer, arena, k, ziel, frisch, laune, flink); if (e) return e; }
  if (arena.burg && z.drache > 0 && z.drache <= GREIFER.warnung + GREIFER.greift) { const e = drachengefahr(z, wer, arena, k, laune, flink, frisch); if (e) return e; }
  if (arena.burg) { const e = nachtgefahr(z, wer, arena, k, ziel, frisch, laune, flink); if (e) return e; }
  // Obere Etage: Ist unten fester Boden, kämpft er dort ganz normal. Sonst erst dorthin, wo welcher ist
  const auf = arena.plattformen[k.boden];
  if (auf?.hoch) {
    // Steht der andere auf einer anderen Insel, hinunter, sonst warten beide ewig aufeinander
    if (ziel.boden !== k.boden && ziel.y < k.y + 1500 && Math.abs(ziel.x - k.x) > 1800 && sicherDrunter(z, arena, k.x) && (k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen))
      return { x: 0, y: k.seitUnten === 0 ? -100 : 0, tasten: 0 };
    if (ziel.boden === k.boden || ziel.y > k.y + 1500 || festDrunter(arena, k.x)) return null;
    const p = arena.plattformen.filter((q) => !q.durchlaessig).sort((a, b) => Math.abs(a.links + a.rechts - 2 * k.x) - Math.abs(b.links + b.rechts - 2 * k.x))[0]!;
    return { x: (p.links + p.rechts) / 2 > k.x ? 100 : -100, y: 0, tasten: 0 };
  }
  // An der Kante einer Insel, der andere ist woanders und unten ist fester Boden: loslassen und fallen, nicht immer wieder hinaufklettern
  const an = k.boden < 0 && ziel.y < k.y + 1500 && sicherDrunter(z, arena, k.x) ? arena.plattformen.find((q) => q.hoch && !q.weg && k.x > q.links - 1100 && k.x < q.rechts + 1100 && k.y > q.oben - 3000 && k.y < q.oben + 3500) : undefined;
  if (an && arena.plattformen[ziel.boden] !== an && Math.abs(ziel.x - k.x) > 1800) {
    if (k.lage === Lage.Haengen) return { x: 0, y: k.seitUnten === 0 ? -100 : 0, tasten: 0 };
    if (k.lage === Lage.Luft) { const raus = k.x > (an.links + an.rechts) / 2 ? 1 : -1; return { x: sicherDrunter(z, arena, k.x + raus * 900) ? raus * 100 : 0, y: k.vy < 0 && k.seitUnten === 0 ? -100 : 0, tasten: 0 }; }
  }
  // Einer steht auf der Zugbrücke, der andere gleich daneben auf dem Hof: hingehen und zuschlagen, die Naht ist keine Kante
  if (arena.burg && auf && ziel.boden >= 0 && ziel.boden !== k.boden && (k.boden === Burgteil.Bruecke || ziel.boden === Burgteil.Bruecke) && k.boden !== Burgteil.Turmrest && k.boden !== Burgteil.Torbogen && Math.abs(ziel.y - k.y) < 500 && Math.abs(ziel.x - k.x) < 4500
    && (k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen)) {
    const s = ziel.x > k.x ? 100 : -100;
    return { x: s, y: 0, tasten: Math.abs(ziel.x - k.x) < 1500 ? frisch(Taste.Angriff) : 0 };
  }
  const unter = auf, scheibe = rettung(arena), nach = (x: number) => (Math.abs(x - k.x) < 150 ? 0 : x > k.x ? 100 : -100);
  /** Erst im Doppelsprung hinauf, dann mit dem Spezial nach oben. */
  const steige = (x: number, oben: number): Eingabe => {
    const r = nach(x);
    if (k.y >= oben) return { x: r, y: 0, tasten: 0 };
    if (k.vy < 60 && k.doppelsprungFrei > 0 && k.hilflos === 0) return { x: r, y: 0, tasten: frisch(Taste.Springen) };
    if (k.vy < 0 && k.y < oben - 250 && k.doppelsprungFrei === 0 && k.hilflos === 0) return { x: Math.abs(r) ? r : 0, y: 100, tasten: frisch(Taste.Spezial) };
    return { x: r, y: 0, tasten: k.vy > 0 ? Taste.Springen : 0 };
  };
  /** Zu dieser Stelle laufen und am Rand abspringen. */
  const lauf = (x: number, rand: Plattform): Eingabe => {
    const amRand = x > k.x ? k.x > rand.rechts - 500 : k.x < rand.links + 500;
    return { x: nach(x), y: 0, tasten: amRand && (x > rand.rechts || x < rand.links) ? Taste.Springen : 0 };
  };
  if (unter?.scheibe) {
    // Dreht sie sich links hinaus, rechtzeitig über die Lücke auf die nächste springen. In der Mitte ist die Lücke am schmalsten
    if (unter.rechts < 2200 && unter.links <= -SCHEIBE.halb + 300) {
      const folgt = arena.plattformen.find((p) => p.scheibe && !p.weg && p !== unter && p.links > unter.rechts);
      if (folgt) return lauf(Math.min(folgt.links + 900, folgt.rechts), unter);
    }
    // Mit der Fahrtrichtung mitdenken: Rechts holt einen die Kante ein, links schiebt einen das Tor hinunter
    if (k.x > unter.rechts - (unter.rechts < SCHEIBE.halb ? 900 + Math.abs(unter.ecken?.[1] ?? 0) * 25 : 800)) return { x: -100, y: 0, tasten: 0 };
    if (k.x < unter.links + 700 && unter.rechts > -3500) return { x: 100, y: 0, tasten: 0 };
    return null;
  }
  // Mond: Steht der andere oben auf dem Mobile, über den nächsten Bauklotz hinterher
  const dort = arena.plattformen[ziel.boden];
  if (arena.mond && dort?.hoch && z.schwebeLage !== 2 && k.boden !== 2 && k.boden !== 3 && Math.abs(k.x) < 6000 && (flink || wurf(laune + (z.schritt >> 9), wer + 320, 100) < 60)) {
    if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
    if (k.lage === Lage.Schild || k.lage === Lage.Senken || k.lage === Lage.Getroffen) return null;
    const b = arena.plattformen[k.x < 0 ? 4 : 5]!, mitte = (b.links + b.rechts) >> 1, hin = Math.max(dort.links + 300, Math.min(ziel.x, dort.rechts - 300)), nah = Math.abs(hin - k.x) < 2800 && dort.oben - k.y < 4300;
    if (k.boden >= 4) return nah ? { x: nach(hin), y: 0, tasten: Taste.Springen } : { x: Math.abs((unter!.links + unter!.rechts) / 2 - k.x) > 300 ? nach((unter!.links + unter!.rechts) / 2) : 0, y: 0, tasten: 0 };
    if (unter) return Math.abs(mitte - k.x) < 700 ? { x: nach(mitte), y: 0, tasten: Taste.Springen } : { x: nach(mitte), y: 0, tasten: 0 };
    return nah ? steige(hin, dort.oben + 100) : steige(mitte, b.oben + 100);
  }
  // Wie früh er losrennt, hängt von der Stufe und etwas Zufall ab
  const spaet = wurf(laune + (z.schritt >> 9), wer + 260, flink ? 60 : 200);
  const flut = (z.flutLage === 1 && z.flutRest < FLUT.warnung - spaet) || (z.flutLage === 2 && z.flutRest > FLUT.sinkt - 60);
  if (flut && scheibe) {
    // In der Luft zählt das nächste Stück, nicht das breiteste. Was links gleich verschwindet, nur im Notfall
    let nahe = scheibe;
    // Bis zur Landung fährt die rechte Kante noch ein Stück nach links weg
    const vor = unter ? 0 : k.vy > 0 ? 1000 : 500;
    const fehlt = (p: Plattform) => Math.max(p.links + 500 - k.x, k.x - p.rechts + 500 + vor, 0) + (p.rechts < -4500 ? 4000 : p.rechts < 1500 ? 1200 : 0);
    if (!unter) for (const p of arena.plattformen) if (p.scheibe && !p.weg && fehlt(p) < fehlt(nahe)) nahe = p;
    const rand = Math.min(600, (nahe.rechts - nahe.links) >> 1), x = Math.max(Math.min(Math.max(k.x, nahe.links + rand), nahe.rechts - rand - vor), nahe.links + 300);
    if (k.lage === Lage.Haengen) return { x: 0, y: 100, tasten: 0 };
    if (!unter) return steige(x, SCHEIBE.oben + 100);
    if (k.lage === Lage.Schild || k.lage === Lage.Senken) return KEINE_EINGABE;
    return Math.abs(x - k.x) < 700 ? { x: nach(x), y: 0, tasten: Taste.Springen } : lauf(x, unter);
  }
  if (flut && unter && !unter.durchlaessig) return lauf(Math.min(4000, unter.rechts - 500), unter);
  if (unter && !unter.durchlaessig) {
    // Der andere steht auf einer anderen Klippe: hinüber
    const da = arena.plattformen[ziel.boden];
    // In der Burg auch dann, wenn er drüben auf dem Turmrest oder Torbogen steht
    const oben = arena.burg && (ziel.boden === Burgteil.Turmrest || ziel.boden === Burgteil.Torbogen) && ziel.x * k.x < 0;
    if (da && da !== unter && (!da.durchlaessig || oben) && z.flutLage === 0 && (k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen || k.lage === Lage.Absprung)) return lauf(ziel.x, unter);
    return null;
  }
  // Aufzug oder Bauklotz. Steht der andere auch darauf, wird dort gekämpft
  // Unter den äußeren Klötzen ist fester Boden, unter dem mittleren ein Krater
  if (unter && arena.mond && (ziel.boden === k.boden || k.boden < 6)) return null;
  // Auf den Dächern über dem festen Deck kämpft er ganz normal
  if (unter && arena.schiff && (ziel.boden === k.boden || k.boden < 6)) return null;
  // Vom Turmrest oder Torbogen hinunter, wenn der andere drüben oder unten steht. Bei Giftnebel bleibt er oben
  if (unter && (k.boden === Burgteil.Turmrest || k.boden === Burgteil.Torbogen) && arena.burg && giftstand(z) === null && k.lage !== Lage.Schild && k.lage !== Lage.Senken && ziel.boden >= 0 && (ziel.x * k.x < 0 || ziel.y < k.y - 1200)) return { x: 0, y: k.seitUnten === 0 ? -100 : 0, tasten: 0 };
  if (unter && arena.burg && (ziel.boden === k.boden || k.boden === Burgteil.Turmrest || k.boden === Burgteil.Torbogen || k.boden === Burgteil.Bruecke)) return null;
  if (unter) return { x: nach(ziel.x), y: 0, tasten: ziel.y > k.y + 1500 || arena.mond ? Taste.Springen : 0 };
  // Über dem Abgrund: weiter in Flugrichtung, solange es noch reicht
  if (k.x < haupt.links || k.x > haupt.rechts) {
    const drueben = Math.abs(ziel.x - k.x) > 500 && k.vx * (ziel.x - k.x) > 0 && k.y > haupt.oben - 300 && Math.abs(k.x) < (arena.mond ? 8000 : 7000);
    if (drueben) return { x: nach(ziel.x), y: 0, tasten: k.vy < 0 && k.doppelsprungFrei > 0 ? frisch(Taste.Springen) : k.vy > 0 ? Taste.Springen : 0 };
  }
  return null;
}

/** Burgruine: von den Geistermauern herunter, bevor es Tag wird, weg von dunklen Blumen, bei Giftnebel nach oben. */
function nachtgefahr(z: Zustand, wer: number, arena: Arena, k: Kaempfer, ziel: Kaempfer, frisch: (t: number) => number, laune: number, flink: boolean): Eingabe | null {
  if (!istNacht(z) || k.lage === Lage.Schild || k.lage === Lage.Getroffen || k.lage === Lage.Erscheinen) return null;
  const p = arena.plattformen[k.boden], merkt = flink || wurf(laune + z.naechte * 7 + (z.schritt >> 8), wer + 370, 100) < 50;
  if (!merkt) return null;
  if (z.uhr > zyklus(z) - TAG.kraeht + 25 && p?.geist) {
    const hin = k.x < 0 ? -3000 : 3000, rand = hin > k.x ? k.x > p.rechts - 500 : k.x < p.links + 500;
    return { x: hin > k.x ? 100 : -100, y: 0, tasten: rand && k.boden !== Burgteil.Bruecke ? Taste.Springen : 0 };
  }
  if (z.handAuf >= 0 && k.boden === z.handAuf && p) {
    const r = spukzeit(z, Spuk.Haende) % HAENDE.takt, weg = k.x - z.handX;
    if (r > 22 && r < HAENDE.warnung + HAENDE.greift && Math.abs(weg) < HAENDE.halb + 350) {
      const s = k.x > p.rechts - 900 ? -1 : k.x < p.links + 900 ? 1 : weg >= 0 ? 1 : -1;
      return { x: s * 100, y: 0, tasten: r > HAENDE.warnung - 12 ? frisch(Taste.Springen) : 0 };
    }
  }
  const gift = giftstand(z);
  if (gift !== null && gift > -1200 && spukzeit(z, Spuk.Gift) < spukdauer(z) - 110 && k.y < 1700) {
    // Auf den nächsten Turmrest oder Torbogen hinauf. Dort wird weitergekämpft
    const q = arena.plattformen[k.x < 0 ? Burgteil.Turmrest : Burgteil.Torbogen]!, x = Math.max(q.links + 500, Math.min(k.x, q.rechts - 500)), r = Math.abs(x - k.x) < 150 ? 0 : x > k.x ? 100 : -100;
    if (Math.abs(ziel.x - k.x) < 1200 && Math.abs(ziel.y - k.y) < 800 && k.giftig === 0) return null;
    if (p) return { x: r, y: 0, tasten: Math.abs(x - k.x) < 900 ? Taste.Springen : 0 };
    if (k.lage === Lage.Luft) return { x: r, y: 0, tasten: k.vy < 50 && k.doppelsprungFrei > 0 ? frisch(Taste.Springen) : k.vy > 0 ? Taste.Springen : 0 };
  }
  return null;
}

/** Dem Schatten des Drachen davonlaufen, sobald er stehen bleibt. Wer nicht flink ist, übersieht ihn öfter. */
function drachengefahr(z: Zustand, wer: number, arena: Arena, k: Kaempfer, laune: number, flink: boolean, frisch: (t: number) => number): Eingabe | null {
  const p = arena.plattformen[k.boden], rest = GREIFER.warnung - z.drache, weg = k.x - z.dracheX;
  if (!p || rest > GREIFER.steht + 6 || Math.abs(weg) > GREIFER.halb + 350 || Math.abs(k.y - z.dracheY) > 1600) return null;
  if (wurf(laune + z.naechte * 5 + (z.dracheX & 255), wer + 390, 100) >= (flink ? 62 : 34)) return null;
  const s = k.x > p.rechts - 1100 ? -1 : k.x < p.links + 1100 ? 1 : weg >= 0 ? 1 : -1;
  // Im letzten Moment ausweichen, sonst rennen
  return rest < 3 && rest > -4 ? { x: s * 100, y: 0, tasten: frisch(Taste.Schild) } : { x: s * 100, y: 0, tasten: 0 };
}

const boeVon = (z: Zustand): boolean => z.windLage === 2;
const unterwegs = (z: Zustand): boolean => teilVon(z) !== Teil.Ruhe && teilVon(z) !== Teil.Parkt;
/** Trägerschiff: dem Jäger ausweichen, bei Sonne in den Schatten, bei Schräglage dagegenhalten. */
function deckgefahr(z: Zustand, wer: number, arena: Arena, k: Kaempfer, ziel: Kaempfer, frisch: (t: number) => number, laune: number, flink: boolean): Eingabe | null {
  const t = teilVon(z), p = arena.plattformen[k.boden];
  if (k.lage === Lage.Schild || k.lage === Lage.Getroffen || k.lage === Lage.Erscheinen) return null;
  // Manchmal passt er nicht auf, je nach Stufe
  const merkt = flink || wurf(laune + z.ablauf * 7 + (z.schritt >> 8), wer + 310, 100) < 45;
  if ((t === Teil.Startet || t === Teil.Landet) && merkt) {
    const j = jaeger(z)!, nah = (k.x - j.x) * flugrichtung(z);
    if (nah > 1500 && nah < (t === Teil.Landet ? 7600 : 5200) && k.y < 2100 && j.y < 2500) return { x: 0, y: 0, tasten: k.boden >= 0 ? frisch(Taste.Springen) : k.vy < 40 && k.doppelsprungFrei > 0 ? frisch(Taste.Springen) : k.vy > 0 ? Taste.Springen : 0 };
  }
  if ((t === Teil.SonneWarnt && z.ablaufRest < 110) || t === Teil.Sonne) {
    if (!p || !merkt) return null;
    // Wo ist gleich Schatten? Etwas vorausdenken, denn er wandert
    const sonne = ABLAUF.findIndex((q) => q[0] === Teil.Sonne), vor = { ...z, ablauf: sonne, ablaufRest: t === Teil.Sonne ? Math.max(1, z.ablaufRest - 24) : dauerVon(z, sonne) };
    const stand = sonnenstand(vor)!, kuehl = (x: number) => imSchatten(arena, vor, x, k.y + 700, stand) && imSchatten(arena, vor, x - 350, k.y + 700, stand) && imSchatten(arena, vor, x + 350, k.y + 700, stand);
    if (kuehl(k.x)) return null;
    let hin: number | null = null;
    for (const q of p.durchlaessig ? [p] : arena.plattformen.slice(0, 3)) for (let x = q.links + 500; x <= q.rechts - 500; x += 300) {
      const weg = (v: number) => Math.abs(v - k.x) + (v < p.links || v > p.rechts ? 1500 : 0);
      if ((hin === null || weg(x) < weg(hin)) && kuehl(x)) hin = x;
    }
    // Kein Schatten in Reichweite: von Dach oder Aufzug hinunter, sonst weiterkämpfen
    if (hin === null) return p.durchlaessig && Math.abs(k.x) < 3500 ? { x: 0, y: k.seitUnten === 0 ? -100 : 0, tasten: 0 } : null;
    if (Math.abs(ziel.x - k.x) < 1300 && Math.abs(ziel.y - k.y) < 900 && Math.abs(hin - k.x) > 2500) return null;
    const amRand = hin > k.x ? k.x > p.rechts - 500 : k.x < p.links + 500;
    return { x: hin > k.x ? 100 : -100, y: 0, tasten: amRand && (hin > p.rechts || hin < p.links) ? Taste.Springen : 0 };
  }
  if (t === Teil.Rollt && p) {
    const n = neigung(z), b = n > 0 ? 1 : -1, rand = n > 0 ? p.rechts - k.x : k.x - p.links;
    if (Math.abs(n) > 250 && rand < (flink ? 3600 : 2200) && !(Math.abs(ziel.x - k.x) < 1000 && rand > 2200)) return { x: -b * 100, y: 0, tasten: 0 };
  }
  return null;
}

/** Traummond ohne Schwerkraft: Brocken ausweichen, dem anderen entgegenschweben und zuschlagen, am Ende rechtzeitig hinunter. */
function schwebeweg(z: Zustand, wer: number, arena: Arena, k: Kaempfer, ziel: Kaempfer, w: FigurWerte, frisch: (t: number) => number, laune: number, kann: (typeof KOENNEN)[keyof typeof KOENNEN], eifer: number, flink: number): Eingabe | null {
  if (k.lage === Lage.Angriff || k.lage === Lage.Getroffen || k.lage === Lage.Erscheinen) return null;
  // Wie früh er ans Landen denkt, hängt von der Stufe und etwas Zufall ab. Manchmal zu spät
  const landet = z.schwebeRest < 90 + kann.rueckkehr * 2 + wurf(laune + z.schwebeLage + (z.schritt >> 10), wer + 280, 90) - 45;
  const luft = k.boden < 0;
  if (landet) {
    if (!luft) return Math.abs(ziel.y - k.y) > 1500 || Math.abs(ziel.x - k.x) > 2500 ? KEINE_EINGABE : null;
    let x = 0, nah = 1e9;
    for (const p of arena.plattformen) {
      if (p.oben > k.y + 200) continue;
      const hin = Math.min(Math.max(k.x, p.links + 500), p.rechts - 500), weit = Math.abs(hin - k.x) + (k.y - p.oben) / 2;
      if (weit < nah) { nah = weit; x = hin - k.x; }
    }
    // Aus einem Krater erst wieder heraus
    if (nah > 1e8) return { x: k.x > 0 ? -40 : 40, y: 100, tasten: 0 };
    return { x: Math.abs(x) < 150 ? 0 : x > 0 ? 100 : -100, y: Math.abs(x) > 2500 ? -30 : -100, tasten: 0 };
  }
  for (const b of z.brocken) {
    const bx = b.x - k.x, by = b.y - k.y - 900, wann = b.vx ? (-bx / b.vx) | 0 : 0;
    if (wann < 0 || wann > 40 || b.getroffen & (1 << wer)) continue;
    const daneben = by + b.vy * wann;
    if (Math.abs(daneben) > 2000 || wurf(b.vx + b.art * 7 + laune, wer + 290, 100) >= kann.blitz) continue;
    if (!luft && daneben < 1500) return wann < 12 ? { x: 0, y: 0, tasten: Taste.Schild } : KEINE_EINGABE;
    if (wann < 7 && k.luftAusweichenFrei > 0) return { x: 0, y: daneben > 0 ? -100 : 100, tasten: frisch(Taste.Schild) };
    return { x: 0, y: daneben > 0 ? -100 : 100, tasten: 0 };
  }
  const dx = ziel.x - k.x, dy = ziel.y - k.y, weit = Math.abs(dx), zu = dx >= 0 ? 1 : -1, reich = w.angriffe[Schlag.Seite]!.kasten[1];
  if (!luft) return dy > 1300 ? { x: 0, y: 100, tasten: 0 } : null;
  const draussen = Math.abs(k.x) > 11500 || k.y < -300;
  if (draussen) return { x: k.x > 0 ? -100 : 100, y: k.y < 300 ? 100 : 0, tasten: 0 };
  const offen = ziel.schutz < 20 && ziel.lage !== Lage.Erscheinen && ziel.lage !== Lage.Liegen;
  if (offen && flink < eifer) {
    if (weit < reich && Math.abs(dy) < 1100) return { x: zu * 100, y: 0, tasten: frisch(Taste.Angriff) };
    if (weit < 700 && dy > 0 && dy < 2300) return { x: 0, y: 100, tasten: frisch(Taste.Angriff) };
  }
  // Nicht ganz genau, sonst hingen beide wie Magnete aneinander
  const hoch = (wurf((z.schritt >> 5) + laune, wer + 300, 1200) - 600);
  return { x: weit > reich - 500 ? zu * Math.min(100, kann.lauf) : offen ? 0 : -zu * 60, y: Math.abs(dy + hoch) < 400 ? 0 : dy + hoch > 0 ? 90 : -90, tasten: 0 };
}

/** Düsenflug: über dem Abgrund heim zur nächsten Fläche, sonst zum Gegner hinauf. Ohne Ergebnis denkt er wie immer. */
function flugweg(z: Zustand, wer: number, bau: Arena, k: Kaempfer, w: FigurWerte, laune: number, sicher: number): Eingabe | null {
  if (!w.flug || k.boden >= 0 || k.lage !== Lage.Luft || k.hilflos > 0 || k.flugWeg >= w.flug.voll - 2 || k.vy > w.flug.hoch || schwerelos(z)) return null;
  const arena = stelle(bau, z), r = z.flutLage ? rettung(arena) : null, da = arena.plattformen.filter((p) => !p.weg && (!r || p.scheibe));
  if (da.some((p) => k.x > p.links + 200 && k.x < p.rechts - 200 && p.oben <= k.y + 100)) return null;
  // Erst die Sprünge verbrauchen, die Energie ist für den Rest
  if (k.doppelsprungFrei > 0 && k.y > -1500) return null;
  if (wurf((z.schritt >> 7) + laune, wer + 330, 100) >= sicher) return null;
  let ziel: Plattform | null = null, nah = 1e9;
  for (const p of da) {
    const weg = Math.max(p.links - k.x, k.x - p.rechts, 0) + Math.max(0, p.oben - k.y) * 2;
    if (weg < nah) { nah = weg; ziel = p; }
  }
  if (!ziel) return null;
  const hin = Math.min(Math.max(k.x, ziel.links + 500), ziel.rechts - 500);
  return { x: hin > k.x ? 100 : -100, y: k.y < ziel.oben + 250 ? 100 : 0, tasten: Taste.Springen };
}

function strahlweg(k: Kaempfer, haupt: Plattform, ziel: Kaempfer, weit: number, dx: number, dy: number, arena: Arena, sicher: boolean): Eingabe {
  const boden = arena.plattformen.some((p) => !p.weg && k.x > p.links && k.x < p.rechts && p.oben <= k.y + 100 && p.oben > k.y - 1500);
  // Von der Schulter auf die Körpermitte des anderen
  const hoch = dy + 900 - STRAHL.start[1], laengs = Math.max(weit, Math.abs(hoch), 1);
  const an = boden && !sicher && ziel.lage !== Lage.Schild && laengs > 500 && laengs < 9500 && Math.abs(k.x) < Math.abs(haupt.rechts) + 6000;
  if (k.lage !== Lage.Angriff) return { x: Math.sign(dx) * (an ? 45 : 100), y: 0, tasten: an ? Taste.Spezial : 0 };
  return { x: (dx * 100 / laengs) | 0, y: (hoch * 100 / laengs) | 0, tasten: an ? Taste.Spezial : 0 };
}

/** `laune` ist der Startwert der Runde, damit sich nicht jede gleich spielt. `alle` sind die Werte aller Kämpfer: Damit erkennt er, was der andere gerade tut. */
export function denke(z: Zustand, wer: number, bau: Arena, laune = 0, g?: Gedaechtnis, w: FigurWerte = FIGUREN.tilda, alle?: readonly FigurWerte[]): Eingabe {
  const k = z.kaempfer[wer];
  let e = (k && z.phase === 1 ? flugweg(z, wer, bau, k, w, laune, KOENNEN[g?.stufe ?? 'mittel'].rueckkehr) : null) ?? ueberlege(z, wer, bau, laune, g, w, alle);
  // Wer beim Landen noch die Sprungtaste hält, muss erst loslassen, sonst springt er nie wieder ab
  if (zerteilt(bau) && k && e.tasten === Taste.Springen && k.letzteTasten & Taste.Springen && (k.lage === Lage.Stehen || k.lage === Lage.Gehen || k.lage === Lage.Rennen)) e = { ...e, tasten: 0 };
  // Kurz bevor die Schwerkraft zurückkommt, hebt er nicht mehr ab
  if (schwerelos(z) && k && k.boden >= 0 && z.schwebeRest < 90 + KOENNEN[g?.stufe ?? 'mittel'].rueckkehr) e = { ...e, y: e.tasten & Taste.Angriff ? e.y : Math.min(e.y, 40), tasten: e.tasten & ~Taste.Springen };
  // Bei Flut nicht aus Versehen durch die Scheibe hinunter ins Wasser
  return bau.dreht && z.flutLage && k && k.boden >= 0 && e.y < 0 && !(e.tasten & Taste.Schild) && k.lage !== Lage.Schild && !(e.tasten & ~k.letzteTasten & (Taste.Angriff | Taste.Spezial)) ? { ...e, y: Math.max(e.y, -40) } : e;
}
function ueberlege(z: Zustand, wer: number, bau: Arena, laune = 0, g?: Gedaechtnis, w: FigurWerte = FIGUREN.tilda, alle?: readonly FigurWerte[]): Eingabe {
  const k = z.kaempfer[wer];
  if (!k || z.phase !== 1) return KEINE_EINGABE;
  let ziel = null;
  for (const o of z.kaempfer) if (z.teams[z.kaempfer.indexOf(o)] !== z.teams[wer] && o.leben > 0 && (!ziel || Math.abs(o.x - k.x) < Math.abs(ziel.x - k.x))) ziel = o;
  const arena = stelle(bau, z), hier = zerteilt(arena) ? insel(arena, k, z) : 0, haupt = arena.plattformen[hier];
  if (!ziel || !haupt) return KEINE_EINGABE;
  const mitte = (haupt.links + haupt.rechts) / 2 | 0;
  const kann = KOENNEN[g?.stufe ?? 'mittel'];
  const stufe = { sehrleicht: 0, leicht: 0, mittel: 1, schwer: 2 }[g?.stufe ?? 'mittel'] as 0 | 1 | 2;
  /** Schwere Figuren treffen härter, dafür schlägt der Computer mit ihnen seltener zu als mit leichten. */
  const eifer = (n: number) => (n * ((arena.dreht ? w.eiferTurm?.[stufe] : arena.mond ? w.eiferMond?.[stufe] : arena.schiff ? w.eiferSchiff?.[stufe] : arena.burg ? w.eiferBurg?.[stufe] : w.eiferDach?.[stufe]) ?? w.eifer ?? 10000 / w.gewicht) / 100) | 0;
  /** Entscheidung, die eine halbe Sekunde lang gilt, und eine schnelle. */
  const ruhig = wurf((z.schritt >> 5) + laune, wer, 100);
  const flink = wurf(((z.schritt / kann.takt) | 0) + laune, wer + 40, 100);
  const frisch = (t: number) => (k.letzteTasten & t ? 0 : t);
  const zurMitte = k.x > mitte ? -1 : 1;
  const naht = ankunft(z, wer);

  // Festgehalten oder benommen: zappeln, aber nicht so schnell wie ein Uhrwerk
  if (k.lage === Lage.Gehalten || k.lage === Lage.Benommen) return { x: 0, y: 0, tasten: ((z.schritt >> 2) + (flink > 70 ? 1 : 0)) & 1 ? Taste.Angriff : 0 };
  if (k.lage === Lage.Halten) {
    if (k.zeit < GRIFF.mindestens + (ruhig >> 3)) return KEINE_EINGABE;
    if (ziel.amEnde === 0 && ziel.prozent > 25 && k.halteRest > 30 && k.zeit < 40) return { x: 0, y: 0, tasten: frisch(Taste.Angriff) };
    // Am Rand oder bei viel Schaden nach draußen, sonst abwechselnd
    if (Math.abs(k.x) > 4000 || ziel.prozent > 70) return { x: -zurMitte * 100, y: 0, tasten: 0 };
    return ruhig < 35 ? { x: 0, y: 100, tasten: 0 } : ruhig < 60 ? { x: 0, y: -100, tasten: 0 } : { x: -zurMitte * 100, y: 0, tasten: 0 };
  }

  if (k.lage === Lage.Haengen) return k.zeit > 14 + (ruhig >> 2) ? { x: 0, y: 100, tasten: 0 } : KEINE_EINGABE;
  if (schwerelos(z)) {
    const weg = schwebeweg(z, wer, arena, k, ziel, w, frisch, laune, kann, eifer(kann.angriff), flink);
    if (weg) return weg;
  } else if (zerteilt(arena) && k.lage !== Lage.Getroffen) {
    const weg = wegweiser(z, wer, arena, k, ziel, haupt, frisch, wurf((z.schritt >> 7) + laune, wer + 80, 100) < kann.rueckkehr, laune);
    if (weg) return weg;
  }
  // Im Flug zur Mitte lenken, oder weg von dem, der unten schon wartet
  if (k.lage === Lage.Getroffen) return ruhig >= kann.lenkt ? KEINE_EINGABE : { x: (g?.masche === Masche.VonUnten && Math.abs(k.x) < 6500 ? g.seite : zurMitte) * 100, y: 0, tasten: 0 };

  // Zurück zur Arena
  const draussen = k.x < haupt.links || k.x > haupt.rechts;
  if (k.boden < 0 && draussen) {
    // Beim Mondritt über der Tiefe: erst die Luftsprünge, dann platzen lassen, das wirft sie noch einmal hinauf
    if (reitet(k)) return { x: zurMitte * 100, y: 0, tasten: k.vy < 0 && k.y < haupt.oben + 200 ? frisch(k.doppelsprungFrei > 0 ? Taste.Springen : Taste.Angriff) : 0 };
    const springen = k.vy <= 0 && k.y < haupt.oben - 400 && k.doppelsprungFrei > 0 && wurf((z.schritt >> 7) + laune, wer + 80, 100) < kann.rueckkehr;
    // Erst der Doppelsprung, dann zur Seite, zuletzt nach oben
    if (k.lage === Lage.Luft && k.doppelsprungFrei === 0 && k.hilflos === 0 && k.vy < 0 && wurf((z.schritt >> 6) + laune, wer + 90, 100) < kann.rueckkehr) {
      const fehlt = Math.abs(k.x - mitte) - (haupt.rechts - mitte), tief = k.y - haupt.oben;
      if (k.seiteFrei > 0 && fehlt > 2600 && tief > -1800) return { x: zurMitte * 100, y: 0, tasten: frisch(Taste.Spezial) };
      if (tief < -1300 || (fehlt > 1200 && tief < 300)) return { x: zurMitte * 100, y: 100, tasten: frisch(Taste.Spezial) };
    }
    return { x: zurMitte * 100, y: 0, tasten: springen ? frisch(Taste.Springen) : 0 };
  }

  const dx = ziel.x - k.x, dy = ziel.y - k.y;
  const seite = dx >= 0 ? 1 : -1, weit = Math.abs(dx);

  if (k.lage === Lage.Angriff) {
    // Unter dem Dach: hinlaufen und unter ihm auftauchen
    if (k.versteckt > 0) return { x: weit > 250 ? seite * 100 : 0, y: 0, tasten: weit < 550 && Math.abs(dy) < 1500 ? frisch(Taste.Angriff) : 0 };
    // Mondritt: überrollen, wer im Weg steht, und platzen lassen, sobald es sich lohnt oder unter ihm nichts mehr ist
    if (reitet(k)) {
      const r = mondRadius(k), fehlt = dx + (wurf((z.schritt >> 5) + laune, wer + 230, 201) - 100) * (kann.daneben / 100 | 0);
      const fester = arena.plattformen.some((p) => !p.weg && k.x > p.links - 300 && k.x < p.rechts + 300 && k.y > p.oben - 200);
      const amRand = k.boden >= 0 && (k.zielX > 0 ? haupt.rechts - k.x : k.x - haupt.links) < 1500 && (ziel.x - k.x) * k.zielX > 0 && (ziel.x > haupt.rechts || ziel.x < haupt.links);
      const lohnt = ziel.lage !== Lage.Getroffen && !unverwundbar(ziel) && weit < r + 600 && Math.abs(dy - r) < r + 700 && k.zielRest < 110 && ruhig < kann.konter;
      if (!fester && k.vy < 0) return { x: zurMitte * 100, y: 0, tasten: frisch(k.doppelsprungFrei > 0 ? Taste.Springen : Taste.Angriff) };
      const y = k.zielGross < kann.mond - 4 ? 100 : k.zielGross > kann.mond + 4 ? -100 : 0;
      return { x: amRand ? -seite * 100 : fehlt > 0 ? 100 : -100, y, tasten: lohnt ? frisch(Taste.Angriff) : dy > r * 2 && weit < 2600 && k.boden >= 0 ? frisch(Taste.Springen) : 0 };
    }
    // Dauerstrahl: draufhalten und nachführen, solange er festen Boden unter sich hat
    if (k.angriff === Schlag.Super && w.spezial[4]?.strahl) return strahlweg(k, haupt, ziel, weit, dx, dy + ((wurf((z.schritt >> 4) + laune, wer + 260, 201) - 100) * weit * kann.daneben / 200000 | 0), arena, unverwundbar(ziel));
    // Schrei: je weiter weg der andere ist, desto tiefer der Atemzug
    if (k.angriff === Schlag.SpezialStand && w.spezial[0]?.halten) return { x: 0, y: 0, tasten: weit > 2600 && k.ladung < ruhig * 45 / 100 ? Taste.Spezial : 0 };
    // Im Schweben weiterschießen und zuschlagen
    if (k.fliegt > 0 && !boeVon(z)) return { x: seite * 40, y: dy > 500 ? 100 : dy < -500 ? -100 : 0, tasten: Taste.Springen };
    // Aufladen: je nach Laune früher oder später loslassen
    // Beim gezielten Kontern bleibt keine Zeit zum Aufladen
    // und bei vollem Balken des anderen genügt jeder schnelle Treffer
    const halten = !(g && g.masche >= 0) && ziel.amEnde === 0 && ((k.laedt > 0 && k.ladung < 4 + ((ruhig * KAMPF.ladenHoechstens) / 220 | 0)) || (k.laedt === 0 && k.gehalten > 0 && ruhig < kann.wucht));
    return { x: seite * 100, y: 0, tasten: halten ? Taste.Angriff : 0 };
  }

  // Weg von der Stelle, an der es gleich einschlägt
  const vomBlitz = k.x - z.blitzX;
  if (z.blitzRest > 0 && z.blitzRest < BLITZ.warnung - 14 && Math.abs(vomBlitz) < BLITZ.halb + 700 && k.lage !== Lage.Greifen && wurf(z.blitzX + laune, wer + 200, 100) < kann.blitz) {
    if (z.blitzRest < 7 && k.boden >= 0 && Math.abs(vomBlitz) < BLITZ.halb + 450) return { x: 0, y: 0, tasten: Taste.Schild };
    const r = k.x > haupt.rechts - 1800 ? -1 : k.x < haupt.links + 1800 ? 1 : vomBlitz >= 0 ? 1 : -1;
    return { x: r * 100, y: 0, tasten: 0 };
  }
  // Ein Mond rollt heran: Schild hoch oder darüberspringen und sie herunterholen
  const reiter = z.kaempfer.find((o, i) => z.teams[i] !== z.teams[wer] && reitet(o) && (k.x - o.x) * o.zielX > -400 && Math.abs(k.x - o.x) < mondRadius(o) + 1500 && Math.abs(k.y - o.y) < 2600);
  if (reiter && k.lage !== Lage.Greifen && wurf((z.schritt >> 6) + laune, wer + 240, 100) < kann.blitz) {
    const hoch = wurf((z.schritt >> 6) + laune, wer + 250, 100) < 55, zu = reiter.x > k.x ? 100 : -100;
    if (k.boden >= 0 && !hoch) return { x: 0, y: 0, tasten: Taste.Schild };
    if (k.boden >= 0) return { x: zu, y: 0, tasten: frisch(Taste.Springen) };
    if (k.vy < 80 && k.y < fussVon(reiter) && k.doppelsprungFrei > 0 && k.hilflos === 0) return { x: zu, y: 0, tasten: frisch(Taste.Springen) };
    if (Math.abs(k.x - reiter.x) < 1300 && k.y > fussVon(reiter) - 1200) return { x: zu, y: 0, tasten: frisch(Taste.Angriff) };
  }
  // Lawine über dem Kopf oder Leuchtfeuer voraus: Schild hoch
  const ueberMir = z.geschosse.some((q) => (q.art === Wurfding.Hagel || q.art === Wurfding.Schornstein) && z.teams[q.wer] !== z.teams[wer] && Math.abs(q.x - k.x) < 1100 && q.y > k.y && q.y - k.y < 4200);
  const superDroht = ziel.lage === Lage.Angriff && ziel.angriff === Schlag.Super && !reitet(ziel) && dx * ziel.blick < 0 && dy > -2600 && dy < 1500;
  if ((ueberMir || superDroht) && k.boden >= 0 && k.schild > 600 && wurf((z.schritt >> 6) + laune, wer + 210, 100) < kann.schild + 30) return { x: 0, y: 0, tasten: Taste.Schild };

  const wirbel = wirbelBis(ziel, alle?.[z.kaempfer.indexOf(ziel)]);
  // Rollen und Wegducken beginnen im Schild, deshalb kommt die Antwort hier zuerst dran
  const blockt = k.lage === Lage.Schild || k.lage === Lage.Senken;
  const ausSchild = g && ((g.masche === Masche.AmBoden && g.antwort === Antwort.Rollen) || (g.masche === Masche.Griff && g.antwort === Antwort.Wegducken) || (g.masche === Masche.Schild && g.antwort === Antwort.Packen));
  if (blockt && !(ausSchild && k.schild > SCHILD.voll / 5 && k.betaeubt === 0)) return hinterSchild(k, ziel, haupt, ruhig, ruhig < kann.konter, frisch, naht < 16, wirbel);

  if (g && g.masche >= 0) {
    const a = antworte(g, k, ziel, haupt, frisch, naht, w, wirbel);
    if (a) return a;
  }

  const unangreifbar = ziel.schutz > 20 || ziel.versteckt > 0 || ziel.lage === Lage.Erscheinen || ziel.lage === Lage.Liegen;
  // Superangriff, wenn der andere davor steht und sich nicht schon schützt
  if (k.strahlRest > 0 && k.lage !== Lage.Schild && k.hilflos === 0) {
    const e = strahlweg(k, haupt, ziel, weit, dx, dy, arena, unverwundbar(ziel));
    if (e.tasten) return e;
  }
  if (k.super >= SUPER.voll && k.boden >= 0 && !unangreifbar && ziel.amEnde < 2 && ziel.lage !== Lage.Schild && ziel.lage !== Lage.Haengen && weit > 900 && weit < 7500 && dy > -1200 && dy < 1900
    && wurf((z.schritt / 14 | 0) + laune, wer + 170, 100) < kann.super) return { x: seite * 45, y: 0, tasten: Taste.Schild | frisch(Taste.Spezial) };
  const stuermt = ziel.lage === Lage.Angriff && ziel.angriff === Schlag.SpezialSeite;
  const wirft = ziel.lage === Lage.Angriff && (ziel.angriff === Schlag.SpezialStand ? ziel.zeit > 18 || weit < 1100 : ziel.angriff === Schlag.SpezialTief && !wirbel);
  // Er stampft von oben herab: Schild hoch
  const stampft = ziel.lage === Lage.Angriff && ziel.boden < 0 && (ziel.angriff === Schlag.LuftTief || ziel.angriff === Schlag.SpezialSturz);
  if (stampft && k.boden >= 0 && k.schild > 600 && weit < 2300 && dy > 200 && dy < 7000 && wurf((z.schritt >> 6) + laune, wer + 260, 100) < kann.schild + 25) return { x: 0, y: 0, tasten: Taste.Schild };
  // Selbst stampfen: wenn er unter einem steht und dort wirklich Boden ist
  const boden = arena.plattformen.some((p) => !p.weg && k.x > p.links + 300 && k.x < p.rechts - 300 && p.oben <= k.y && (!z.flutLage || !!p.scheibe));
  const lust = wurf((z.schritt / 12 | 0) + laune, wer + 270, 100), heilt = !!w.spezial[5]?.sturz?.heilt;
  if (k.boden < 0 && k.lage === Lage.Luft && k.hilflos === 0 && boden) {
    if (heilt && k.trost === 0 && k.prozent > 30 && weit > 3200 && lust < kann.spezial * 12) return { x: 0, y: -100, tasten: frisch(Taste.Spezial) };
    if (!unangreifbar && dy < -900 && weit < 750 && lust < eifer(kann.angriff) * 2) return { x: 0, y: -100, tasten: frisch(!heilt && ruhig < 50 ? Taste.Spezial : Taste.Angriff) };
  }
  // Zum Heilen erst einmal in die Luft
  if (heilt && k.boden >= 0 && k.trost === 0 && k.prozent > 30 && weit > 4000 && !z.flutLage && lust < kann.spezial * 6) return { x: 0, y: 0, tasten: frisch(Taste.Springen) };
  /** Er kann sich gerade nicht wehren. */
  const offen = ziel.lage === Lage.Benommen || ziel.lage === Lage.Landen || (ziel.lage === Lage.Angriff && ziel.laedt === 0 && (stuermt ? ziel.zeit > 26 : wirbel ? ziel.zeit > wirbel : ziel.zeit > 12 || wirft));
  const reich = w.angriffe[Schlag.Seite]!.kasten[1] - 50;
  const nah = weit < reich && dy > -900 && dy < 1500;
  const kontert = !!w.spezial[0]?.kontert, konterlust = wurf((z.schritt / 14 | 0) + laune, wer + 360, 100);
  // Er wartet mit erhobener Klinge: nicht hineinschlagen, sondern greifen oder abwarten
  if (ziel.wartet > 0 && k.boden >= 0 && weit < 2600 && konterlust < kann.griffSchild + 25) {
    return ziel.boden === k.boden && weit < 1250 ? { x: seite * 45, y: 0, tasten: Taste.Schild | frisch(Taste.Angriff) } : KEINE_EINGABE;
  }
  if (kontert && k.boden >= 0 && !unangreifbar && k.lage !== Lage.Schild && konterlust < kann.schild * 2 / 3 && weit < 2400 && Math.abs(dy) < 1800
    && ziel.lage === Lage.Angriff && (ziel.laedt > 0 ? ziel.ladung > 4 : ziel.zeit < 5)) return { x: 0, y: 0, tasten: frisch(Taste.Spezial) };
  // Wirbel: wenn er ganz nah ist oder neben ihr landet
  if (kontert && k.boden >= 0 && !unangreifbar && k.lage !== Lage.Schild && weit < 1700 && Math.abs(dy) < 1300 && konterlust >= 100 - kann.spezial * 2) return { x: 0, y: -100, tasten: frisch(Taste.Spezial) };
  if (k.boden >= 0 && !unangreifbar) {
    if (ziel.lage === Lage.Greifen && weit < 1700 && flink < kann.ausweichen) return { x: 0, y: k.lage === Lage.Schild ? -100 : 0, tasten: k.lage === Lage.Schild ? Taste.Schild : frisch(Taste.Springen) };
    // Er holt gerade aus: manchmal rechtzeitig den Schild heben
    const holtAus = ziel.lage === Lage.Angriff && (ziel.laedt > 0 ? ziel.ladung > 4 : ziel.zeit < (wirbel || 6));
    if (stuermt && ziel.zeit < 26 && weit < 3300 && dx * ziel.blick < 0 && flink < kann.schild + 25) return { x: 0, y: 0, tasten: Taste.Schild };
    if (holtAus && !wirft && weit < 2300 && Math.abs(dy) < 2200 && flink < kann.schild) return { x: 0, y: 0, tasten: Taste.Schild };
    // Nicht in den Wirbel hineinlaufen: Abstand halten, bis er vorbei ist
    if (wirbel && ziel.zeit <= wirbel && weit < 2700 && flink < kann.schild + 45) return { x: Math.abs(k.x - seite * 900 - mitte) < (haupt.rechts - haupt.links) / 2 - 600 ? -seite * 100 : 0, y: 0, tasten: 0 };
    // Den Schild hebelt man mit einem Griff aus
    if (ziel.boden === k.boden && weit < 1250 && ziel.griffSperre === 0 && flink < (ziel.lage === Lage.Schild ? kann.griffSchild : kann.griff)) return { x: seite * 45, y: 0, tasten: Taste.Schild | frisch(Taste.Angriff) };
  }
  if (k.boden >= 0 && naht < 13 && !(wirft && nah) && flink < kann.schild + 25) {
    if (w.spezial[3]?.spiegelt && naht > 3) return { x: 0, y: -100, tasten: frisch(Taste.Spezial) };
    return ruhig < 50 ? { x: seite * 100, y: 0, tasten: Taste.Springen } : { x: 0, y: 0, tasten: Taste.Schild };
  }
  if (kann.untaetig && k.boden >= 0 && wurf((z.schritt >> 6) + laune, wer + 120, 100) < kann.untaetig) return KEINE_EINGABE;
  if (nah && !unangreifbar && flink < eifer(offen ? kann.strafe : kann.angriff)) {
    const y = dy > 700 ? 100 : flink < 9 && k.boden >= 0 ? -100 : 0;
    const x = y ? 0 : flink % 3 === 0 && k.boden >= 0 ? 0 : seite * 100;
    return { x, y, tasten: frisch(Taste.Angriff) };
  }

  if (k.boden >= 0 && !unangreifbar && Math.abs(dy) < 1000 && k.blick === seite) {
    const eigene = (art: number) => z.geschosse.some((q) => q.wer === wer && q.art === art);
    const lust = wurf((z.schritt / 14 | 0) + laune, wer + 160, 100), fern = w.spezial[0]?.wirft, falle = w.spezial[3]?.wirft;
    if (weit > 2700 && weit < 7500 && fern !== undefined && !eigene(fern) && lust < kann.spezial * (w.schiesst ?? 2)) return { x: 0, y: 0, tasten: frisch(Taste.Spezial) };
    // Nicht über die Kante hinausstürmen
    if (weit > 1500 && weit < 3300 && Math.abs(k.x + seite * 3600) < haupt.rechts + 600 && lust >= 50 && lust < 50 + kann.spezial * (ziel.lage === Lage.Schild ? 0 : 1)) return { x: seite * 100, y: 0, tasten: frisch(Taste.Spezial) };
    if (falle !== undefined && weit > 2300 && weit < 6000 && !eigene(falle) && lust >= 90 && lust < 90 + kann.spezial) return { x: 0, y: -100, tasten: frisch(Taste.Spezial) };
    // Eine fremde Falle auf dem Weg: drüber
    if (z.geschosse.some((q) => q.wer !== wer && q.liegt === k.boden && (q.x - k.x) * seite > 0 && Math.abs(q.x - k.x) < 1500) && ruhig < kann.schild + 45) return { x: seite * 100, y: 0, tasten: Taste.Springen };
  }

  // Mit Düsen abheben, wenn der andere weiter weg ist, und von oben schießen
  if (w.flug && k.boden >= 0 && k.flugWeg < 20 && k.hilflos === 0 && !unangreifbar && weit > 2600 && weit < 8000 && z.windLage === 0 && !z.flutLage && Math.abs(k.x) < haupt.rechts - 700 && wurf((z.schritt >> 6) + laune, wer + 350, 100) < 38) return { x: seite * 60, y: 0, tasten: frisch(Taste.Springen) };
  // Mit Düsen: aus der Luft schießen und Höhe halten, solange der andere weiter weg oder über ihm ist
  if (w.flug && k.boden < 0 && k.lage === Lage.Luft && k.hilflos === 0 && k.vy <= w.flug.hoch && k.flugWeg < w.flug.voll && z.windLage === 0) {
    const auf = wurf((z.schritt >> 6) + laune, wer + 340, 100);
    if (!unangreifbar && Math.abs(dy) < 1100 && weit > 2000 && weit < 7500 && k.blick === seite && !z.geschosse.some((q) => q.wer === wer && q.art === w.spezial[0]!.wirft) && auf < 70) return { x: 0, y: 0, tasten: Taste.Springen | frisch(Taste.Spezial) };
    if (k.doppelsprungFrei === 0 && dy > 700 && weit < 4000 && auf < 80) return { x: weit > 400 ? seite * 100 : 0, y: 100, tasten: Taste.Springen };
    if (weit > 2000 && Math.abs(dy) < 2600 && auf < 65) return { x: seite * 60, y: 0, tasten: Taste.Springen };
  }

  /** Weht es zu dieser Seite hinaus, hält er mehr Abstand vom Rand. */
  const b = boe(z), rand = b * k.x > 0 || (z.windLage === 1 && z.windRichtung * k.x > 0) ? 1300 : 0;
  /** Im Sturm: wie weit er schon zur Seite geweht ist, zu der es hinausgeht. Sonst weit weg vom Rand. */
  const verweht = z.windLage ? z.windRichtung * k.x : -99999;
  let x = 0, y = 0, tasten = 0;
  const abstand = unangreifbar ? 3200 : reich - 400;
  if (weit > abstand + 200) x = seite * Math.min(kann.lauf, weit > 2400 ? 100 : 62);
  else if (unangreifbar && weit < abstand - 600) x = -seite * 62;
  // Nicht hinter jemandem her in die Tiefe springen
  if (k.boden === hier && ((k.x > haupt.rechts - 1200 - rand && x > 0) || (k.x < haupt.links + 1200 + rand && x < 0))) x = 0;
  if (k.boden < 0 && ((k.x > haupt.rechts - 1500 - rand && x >= 0) || (k.x < haupt.links + 1500 + rand && x <= 0))) x = zurMitte * 100;

  // Gegen den Sturm: am Boden zurück zur sicheren Seite, in der Luft sofort dagegenhalten und gar nicht erst abspringen
  if (verweht > (k.boden < 0 ? -2500 : 3800)) x = -z.windRichtung * 100;
  if (k.boden >= 0 && verweht > -3500) return { x, y, tasten };

  if (k.boden >= 0 && dy > 1700 && weit < 3200 && ruhig < 70) tasten = frisch(Taste.Springen) || Taste.Springen;
  else if (k.boden < 0 && dy > 900 && k.vy < 40 && k.doppelsprungFrei > 0) tasten = frisch(Taste.Springen);
  else if (k.boden > 0 && arena.plattformen[k.boden]?.durchlaessig && (!zerteilt(arena) || (arena.plattformen[k.boden]!.hoch ? z.flutLage === 0 && festDrunter(arena, k.x) : false) || (z.flutLage === 0 && Math.abs(k.x) < (arena.schiff ? 3500 : 4300) && !arena.plattformen[k.boden]!.hoch && (!arena.mond || k.boden !== 6))) && dy < -1200 && k.seitUnten === 0) y = -100;
  else if (k.boden >= 0 && weit > 1500 && weit < 3000 && flink < 5) tasten = frisch(Taste.Springen);
  return { x, y, tasten };
}
