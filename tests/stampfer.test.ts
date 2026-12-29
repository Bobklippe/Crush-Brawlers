import { describe, expect, it } from 'vitest';
import { Schlag } from '../src/regeln/angriffe';
import { DACHGARTEN } from '../src/regeln/arena';
import { Lage, neuesSpiel, Phase, rechneSchritt, Taste, unverwundbar, type Eingabe, type Ereignis } from '../src/regeln/spiel';
import { FIGUREN, TAUCHEN, TROST } from '../src/regeln/werte';

const RUHE: Eingabe = { x: 0, y: 0, tasten: 0 };
const namen = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'] as const;
/** Figur in der Luft, der andere steht `weg` daneben am Boden. Drückt einmal runter und die Taste. */
function stampfe(name: (typeof namen)[number], taste: number, weg = 0, vorher: (k: ReturnType<typeof neuesSpiel>['kaempfer'][number]) => void = () => {}, folge: (i: number) => Eingabe = () => RUHE, schritte = 160) {
  const W = [FIGUREN[name], FIGUREN.tilda], z = neuesSpiel(DACHGARTEN, 5, 2, { wind: false });
  z.phase = Phase.Kampf;
  for (let i = 0; i < 90; i++) rechneSchritt(z, [RUHE, RUHE], DACHGARTEN, W);
  const k = z.kaempfer[0]!, o = z.kaempfer[1]!;
  Object.assign(k, { x: 0, y: 2600, boden: -1, vx: 0, vy: 0, lage: Lage.Luft, zeit: 0, blick: 1, schutz: 0 });
  Object.assign(o, { x: weg, schutz: 0 });
  vorher(k);
  const e: (Ereignis & { schritt: number })[] = [], bahn: number[][] = [];
  for (let i = 0; i < schritte; i++) {
    for (const x of rechneSchritt(z, [i === 0 ? { x: 0, y: -100, tasten: taste } : folge(i), RUHE], DACHGARTEN, W)) e.push({ ...x, schritt: i });
    bahn.push([k.x, k.y]);
  }
  return { z, k, o, e, bahn, auf: e.find((x) => x.art === 'aufprall') };
}
const trifft = (e: Ereignis[]) => e.filter((x) => x.art === 'treffer' && x.wer === 1).length;

describe('Stampfer', () => {
  for (const name of namen) for (const [was, taste, schlag] of [['Angriff', Taste.Angriff, Schlag.LuftTief], ['Spezial', Taste.Spezial, Schlag.SpezialSturz]] as const) {
    const a = schlag === Schlag.LuftTief ? FIGUREN[name].angriffe[schlag]! : FIGUREN[name].spezial[schlag - Schlag.SpezialStand]!;
    it(`${name} mit ${was}: fällt senkrecht, egal wie schnell sie vorher flog`, () => {
      const { bahn, auf } = stampfe(name, taste, 6000, (k) => { k.vx = 190; k.vy = 200; });
      expect(auf).toMatchObject({ angriff: schlag });
      const fall = bahn.slice(a.anlauf + 1, auf!.schritt);
      expect(new Set(fall.map((p) => p[0])).size).toBe(1);
      expect(fall.length).toBeGreaterThan(3);
    });
    it(`${name} mit ${was}: endet wieder ganz normal`, () => {
      const { k } = stampfe(name, taste, 6000);
      expect(k.lage).toBe(Lage.Stehen);
      expect(k.versteckt).toBe(0);
    });
    it(`${name} mit ${was}: neben der Arena bricht der Sturz ab`, () => {
      const { e, k } = stampfe(name, taste, 0, (q) => { q.x = DACHGARTEN.plattformen[0]!.rechts + 900; q.y = 1200; }, () => RUHE, a.anlauf + 12);
      expect(e.some((x) => x.art === 'aufprall')).toBe(false);
      expect(k.lage).toBe(Lage.Luft);
    });
  }
  for (const name of namen) it(`${name}: trifft im Fallen und beim Aufprall`, () => {
    expect(trifft(stampfe(name, Taste.Angriff).e)).toBeGreaterThanOrEqual(1);
    expect(trifft(stampfe(name, Taste.Angriff, 1050).e)).toBe(1);
  });
  it('Onnos Ankerschlag reicht am Boden am weitesten', () => {
    expect(trifft(stampfe('onno', Taste.Angriff, 2100).e)).toBe(1);
    expect(trifft(stampfe('tilda', Taste.Angriff, 2100).e)).toBe(0);
  });
  it('Onnos Blitz trifft auch jemanden hoch über ihm', () => {
    const { e } = stampfe('onno', Taste.Spezial, 0, () => {}, () => RUHE, 60);
    expect(e.some((x) => x.art === 'aufprall')).toBe(true);
    const oben = FIGUREN.onno.spezial[5]!.sturz!.aufprall.kasten[3];
    expect(oben).toBeGreaterThan(6000);
  });
  it('Tilda ist unter dem Dach sicher, kann laufen und taucht auf Knopfdruck auf', () => {
    const { e, auf, bahn, k } = stampfe('tilda', Taste.Spezial, 4000, () => {}, (i) => (i < 60 ? { x: 100, y: 0, tasten: 0 } : { x: 0, y: 0, tasten: Taste.Angriff }));
    const raus = e.find((x) => x.art === 'auftauchen')!;
    expect(raus.schritt - auf!.schritt).toBeGreaterThanOrEqual(TAUCHEN.mindestens);
    expect(raus.schritt).toBeLessThan(80);
    expect(bahn[raus.schritt]![0]!).toBeGreaterThan(3000);
    expect(unverwundbar(k)).toBe(false);
  });
  it('Tilda kommt von allein wieder heraus', () => {
    const { e, auf } = stampfe('tilda', Taste.Spezial, 6000);
    expect(e.find((x) => x.art === 'auftauchen')!.schritt - auf!.schritt).toBe(FIGUREN.tilda.spezial[5]!.sturz!.taucht);
  });
  it('Adnaya hüpft nach dem Popoklatscher wieder hoch', () => {
    const { bahn, auf } = stampfe('adnaya', Taste.Angriff, 6000);
    expect(Math.max(...bahn.slice(auf!.schritt).map((p) => p[1]!))).toBeGreaterThan(900);
  });
  it('Adnayas Schlummermond heilt, aber nicht zweimal hintereinander', () => {
    const erst = stampfe('adnaya', Taste.Spezial, 6000, (k) => { k.prozent = 40; });
    expect(erst.k.prozent).toBe(28);
    expect(erst.k.trost).toBeGreaterThan(TROST.pause / 2);
    expect(stampfe('adnaya', Taste.Spezial, 6000, (k) => { k.prozent = 40; k.trost = 500; }).k.prozent).toBe(40);
    const voll = stampfe('adnaya', Taste.Spezial, 6000, (k) => { k.prozent = FIGUREN.adnaya.rauswurfAb; k.amEnde = 1; });
    expect(voll.k.amEnde).toBe(0);
  });
  it('Am Boden bleibt „runter + Spezial“, wie es war', () => {
    const { e } = stampfe('onno', Taste.Spezial, 6000, (k) => { k.y = 0; k.boden = 0; k.lage = Lage.Stehen; }, () => RUHE, 5);
    expect(e).toContainEqual(expect.objectContaining({ art: 'schlag', angriff: Schlag.SpezialTief }));
  });
});
