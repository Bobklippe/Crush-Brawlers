// Sehen wie ein Mensch: Den eigenen Kämpfer spürt man sofort, alle anderen erst nach der Reaktionszeit. Bewegungen denkt man voraus,
// einen neuen Schlag aber sieht man eben erst, wenn er schon läuft.
import type { Kaempfer, Zustand } from './spiel';
import { Lage, Taste, type Eingabe, type Ereignis } from './spiel';
import { Schlag } from './angriffe';
import { wurf } from './lernen';

/**
 * Reaktionszeit in Schritten (48 je Sekunde, ein Schritt sind 21 Millisekunden), ohne den Tastendruck: Der kommt in `haende` mit rund 2 Schritten dazu.
 * Zusammen etwa 230, 300, 350 und 400 ms. Belege: 230 ms bei Profis im Kampfspiel (arXiv 1904.03821), 250 bis 350 ms bei Spielern und Ungeübten (Claypool 2020).
 */
export const REAKTION = { sehrleicht: 17, leicht: 15, mittel: 12, schwer: 9 } as const;
export type Stufe = keyof typeof REAKTION;
const LAENGE = 32;
/** Reaktionszeiten sind schief verteilt: meist knapp darunter, manchmal deutlich länger. */
const WACH = [-3, -2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2, 3, 5, 8];
/** Der Tastendruck streut um rund 37 ms (Lee und Oulasvirta 2016, Tastatur und Touch). */
const DRUCK = [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6];
/**
 * Eigene Annahmen in Prozent, dafür gibt es keine Messwerte: wie falsch man Abstände schätzt, wie oft eine Eingabe misslingt,
 * wie oft man nach einem Treffer mit dem Nachschlag weitermacht und wie oft man wiederholt, was eben geklappt hat.
 */
export const FEHLER: Record<Stufe, { abstand: number; patzer: number; nachsetzen: number; gewohnheit: number }> = {
  sehrleicht: { abstand: 12, patzer: 12, nachsetzen: 10, gewohnheit: 45 },
  leicht: { abstand: 9, patzer: 7, nachsetzen: 25, gewohnheit: 35 },
  mittel: { abstand: 6, patzer: 4, nachsetzen: 50, gewohnheit: 25 },
  schwer: { abstand: 4, patzer: 2, nachsetzen: 75, gewohnheit: 15 },
};

/** Was ein Mensch im Kampf mit sich herumträgt. Einer je Kämpfer. `saat` macht jeden Kampf anders. */
export interface Kopf {
  saat: number; um: number;
  /** Beschlossen, aber der Finger ist noch unterwegs. */
  plan: { x: number; y: number; tasten: number; ab: number } | null;
  /** Taste ist unten und bleibt es kurz. */
  halt: { x: number; y: number; tasten: number; bis: number } | null;
  sperre: number; nach: boolean;
  letzter: { zu: number; y: number; luft: boolean } | null;
  gewohnt: { zu: number; y: number; luft: boolean } | null;
  /** Auf wen er es abgesehen hat, seit wann, und wer ihn zuletzt wann getroffen hat. */
  ziel: number; zielSeit: number; groll: number; grollSeit: number;
}
export const neuerKopf = (saat: number): Kopf => ({ saat, um: 0, plan: null, halt: null, sperre: 0, nach: false, letzter: null, gewohnt: null, ziel: -1, zielSeit: -999, groll: -1, grollSeit: -999 });

/** Spielart dieses Menschen für einen Kampf: vorsichtig bis draufgängerisch, in Prozent der üblichen Angriffslust. */
export const spielart = (saat: number): number => [70, 85, 100, 100, 115, 135][wurf(saat, 401, 6)]!;

/** Gleitet zwischen zufälligen Werten von -100 bis 100, damit sich eine Fehleinschätzung nicht ruckartig ändert. */
function schwankt(schritt: number, saat: number): number {
  const i = schritt >> 5, r = schritt & 31, v = (n: number) => wurf(n + saat, 402, 201) - 100;
  return ((v(i) * (32 - r) + v(i + 1) * r) / 32) | 0;
}

/** Die letzten Bilder, die alle gesehen haben. Einmal je Kampf, nicht je Computer. */
export interface Rueckblick { bilder: { kaempfer: Kaempfer[]; geschosse: Zustand['geschosse'] }[]; schritt: number }
export const neuerRueckblick = (): Rueckblick => ({ bilder: [], schritt: -1 });

/** Einmal je Schritt vor dem Rechnen aufrufen. */
export function merkeBild(r: Rueckblick, z: Zustand): void {
  if (z.schritt === r.schritt) return;
  if (z.schritt < r.schritt) r.bilder.length = 0;
  r.schritt = z.schritt;
  r.bilder.push({ kaempfer: z.kaempfer.map((k) => ({ ...k })), geschosse: z.geschosse.map((g) => ({ ...g })) });
  if (r.bilder.length > LAENGE) r.bilder.shift();
}

/** Der Zustand, wie ihn dieser Kämpfer gerade wahrnimmt. */
export function sieht(r: Rueckblick, z: Zustand, wer: number, stufe: Stufe, h: Kopf): Zustand {
  // Mal ist man wacher, mal nicht. Die Zeit läuft dabei nie rückwärts: Wer unaufmerksam wird, bleibt kurz am letzten Bild hängen
  h.um = Math.min(REAKTION[stufe] + WACH[wurf((z.schritt >> 5) + h.saat, 400, 16)]!, h.um + 1, r.bilder.length - 1);
  const um = h.um, irrt = schwankt(z.schritt, h.saat) * FEHLER[stufe].abstand;
  const alt = r.bilder[r.bilder.length - 1 - um];
  if (um <= 0 || !alt || alt.kaempfer.length !== z.kaempfer.length) return z;
  const kaempfer = z.kaempfer.map((k, i) => {
    const a = alt.kaempfer[i]!;
    // Neu erschienen oder ausgeschieden: Das bekommt jeder mit
    if (i === wer || a.leben !== k.leben || k.lage === Lage.Erscheinen || a.lage === Lage.Erscheinen) return k;
    const y = a.boden >= 0 ? a.y : a.y + a.vy * um - ((15 * um * um) >> 1);
    const x = a.x + a.vx * um, ich = z.kaempfer[wer]!.x;
    return { ...a, x: x + (((x - ich) * irrt / 10000) | 0), y: a.boden >= 0 ? y : Math.max(y, Math.min(a.y, k.y)), zeit: a.lage === Lage.Angriff ? a.zeit + um : a.zeit, leben: k.leben, prozent: k.prozent, amEnde: k.amEnde };
  });
  // Geschosse fliegen gerade, nur neue übersieht man noch
  const geschosse = z.geschosse.filter((g) => g.wer === wer || alt.geschosse.some((a) => a.art === g.art && a.wer === g.wer));
  return { ...z, kaempfer, geschosse };
}

const KNOEPFE = Taste.Springen | Taste.Angriff | Taste.Spezial | Taste.Schild;

/**
 * Aus dem Willen werden Tastendrücke: etwas verspätet, einmal Beschlossenes wird gedrückt, auch wenn es schon falsch ist,
 * eine Taste bleibt mindestens drei Schritte unten, und unter Druck misslingt etwas.
 */
export function haende(h: Kopf, will: Eingabe, z: Zustand, wer: number, stufe: Stufe): Eingabe {
  const k = z.kaempfer[wer], n = z.schritt, f = FEHLER[stufe];
  if (!k || z.phase !== 1 || k.leben <= 0) { h.plan = h.halt = null; return will; }
  const w = (salz: number, zahl: number) => wurf(n + h.saat, salz, zahl), unten = k.letzteTasten & KNOEPFE, weiter = will.tasten & unten;
  if (h.halt) {
    if (n < h.halt.bis) return { x: h.halt.x, y: h.halt.y, tasten: h.halt.tasten | weiter };
    h.halt = null;
  }
  if (!h.plan) {
    const leicht = k.lage === Lage.Angriff && k.angriff === Schlag.Leicht;
    let neu = will.tasten & ~unten & KNOEPFE, { x, y } = will;
    if (!leicht) h.nach = false;
    else if (!h.nach && k.getroffen !== 0) { h.nach = true; if (w(403, 100) < f.nachsetzen) { neu = Taste.Angriff; x = y = 0; } }
    if (neu && n >= h.sperre) {
      const luft = k.boden < 0, er = z.kaempfer.reduce((a, o, i) => (z.teams[i] !== z.teams[wer] && o.leben > 0 ? Math.min(a, Math.abs(o.x - k.x) + Math.abs(o.y - k.y)) : a), 99999);
      // Was eben getroffen hat, macht man gern noch einmal
      if (neu === Taste.Angriff && !leicht && h.gewohnt?.luft === luft && w(404, 100) < f.gewohnheit) { const s = x || k.blick; x = h.gewohnt.zu * (s > 0 ? 100 : -100); y = h.gewohnt.y; }
      let spaet = DRUCK[w(405, 16)]!;
      const druck = 1 + (er < 1800 ? 1 : 0) + (k.prozent > 90 || k.amEnde > 0 ? 1 : 0);
      if (w(406, 100) < f.patzer * druck) {
        const art = w(407, 4);
        if (art === 0) { h.sperre = n + 6; neu = 0; } else if (art === 1) spaet += 5; else if (y) { y = 0; x = x || (w(408, 2) ? 100 : 0); } else x = 0;
      }
      if (neu) h.plan = { x, y, tasten: neu, ab: n + spaet };
    }
  }
  const p = h.plan;
  if (p && n >= p.ab) {
    h.plan = null;
    if (p.tasten & Taste.Angriff && !(p.tasten & Taste.Schild)) h.letzter = { zu: p.x ? (p.x * k.blick > 0 ? 1 : -1) : 0, y: p.y, luft: k.boden < 0 };
    h.halt = { x: p.x, y: p.y, tasten: p.tasten, bis: n + 3 };
    return { x: p.x, y: p.y, tasten: p.tasten | weiter };
  }
  // Der Stick geht schon hin, nach oben und unten erst mit der Taste
  return { x: will.x, y: p || will.tasten & ~unten ? 0 : will.y, tasten: weiter };
}

/**
 * Wen nimmt er sich vor? Menschen gehen nicht stur auf den Nächsten: Sie zahlen heim (BotPrize 2012), gehen auf den Führenden los
 * und setzen nach, wenn einer fast fällt oder gerade mit einem Mitspieler beschäftigt ist. Wer mehr kann, denkt eher an den Sieg, wer weniger kann, an die Rache.
 * Die Zahlen sind Umwege in Spielmaßen, die ihm das wert ist: eigene Annahmen, eine Figur ist rund 1800 hoch.
 */
const ZIEL: Record<Stufe, { groll: number; fuehrt: number; faellt: number; hilft: number }> = {
  sehrleicht: { groll: 3200, fuehrt: 0, faellt: 0, hilft: 0 }, leicht: { groll: 2800, fuehrt: 400, faellt: 600, hilft: 400 },
  mittel: { groll: 2200, fuehrt: 900, faellt: 1400, hilft: 900 }, schwer: { groll: 1400, fuehrt: 1400, faellt: 2200, hilft: 1500 },
};
export function waehle(h: Kopf, z: Zustand, wer: number, stufe: Stufe): number {
  if (z.kaempfer.length < 3) return -1;
  const ich = z.kaempfer[wer]!, t = z.teams, w = ZIEL[stufe], n = z.schritt, lebt = (i: number) => i !== wer && t[i] !== t[wer] && z.kaempfer[i]!.leben > 0;
  const weg = (a: Kaempfer, b: Kaempfer) => Math.abs(a.x - b.x) + (Math.abs(a.y - b.y) >> 1), stand = (k: Kaempfer) => k.leben * 200 - k.prozent;
  // Bei einem Entschluss bleibt man etwa eine Sekunde, außer es steht plötzlich ein anderer direkt vor einem
  const da = h.ziel >= 0 && lebt(h.ziel) ? weg(ich, z.kaempfer[h.ziel]!) : 99999, bedraengt = da > 3000 && z.kaempfer.some((o, i) => lebt(i) && weg(ich, o) < 1500);
  if (da < 99999 && n - h.zielSeit < 40 + wurf(h.saat + h.zielSeit, 410, 30) && !bedraengt) return h.ziel;
  let best = -1, wert = 1e9, vorn = -1;
  z.kaempfer.forEach((o, i) => { if (lebt(i) && (vorn < 0 || stand(o) > stand(z.kaempfer[vorn]!))) vorn = i; });
  z.kaempfer.forEach((o, i) => {
    if (!lebt(i)) return;
    let v = weg(ich, o) + wurf(n + h.saat, 411 + i, 900);
    if (i === h.ziel) v -= 700;
    if (i === h.groll && n - h.grollSeit < 240) v -= w.groll;
    if (i === vorn && stand(o) > stand(ich)) v -= w.fuehrt;
    if (o.prozent > 90 || o.amEnde > 0) v -= w.faellt;
    if (o.schutz > 20 || o.lage === Lage.Erscheinen) v += 3000;
    if (z.kaempfer.some((p, j) => j !== wer && t[j] === t[wer] && p.leben > 0 && weg(p, o) < 1800)) v -= w.hilft;
    if (v < wert) { wert = v; best = i; }
  });
  h.zielSeit = n;
  return (h.ziel = best);
}

/** Nach jedem Schritt: Was trifft, wird zur Gewohnheit. Was abgewehrt wird oder nur Prügel bringt, nicht. */
export function erlebe(h: Kopf, ereignisse: readonly Ereignis[], wer: number, schritt = 0): void {
  for (const e of ereignisse) {
    if (e.art === 'treffer' && e.wer === wer && e.von !== wer) { h.groll = e.von; h.grollSeit = schritt; }
    if (e.art === 'treffer' && e.von === wer && e.angriff < Schlag.WurfVorn && h.letzter) h.gewohnt = h.letzter;
    else if ((e.art === 'treffer' && e.wer === wer) || (e.art === 'block' && e.von === wer)) h.gewohnt = null;
  }
}
