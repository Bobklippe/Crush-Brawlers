import { describe, expect, it } from 'vitest';
import { ABSCHNITTE, alsText, ausText, fehlend, HAUPT, leererSkin } from '../src/diashow/abschnitte';
import { ideen } from '../src/diashow/vorschlaege';
import { WIRKUNG } from '../src/diashow/wirkung';
import { SAMMLUNGEN } from '../src/diashow/sammlung';

describe('Abschnitte der Figuren', () => {
  it('jeder Hauptabschnitt ist bei jeder Figur da: mit Varianten oder als Wunsch', () => {
    for (const s of SAMMLUNGEN) {
      const netze = s.teile.map((t) => t.netz), da = ABSCHNITTE.filter((a) => a.netze.some((n) => netze.includes(n))), fehlt = fehlend(netze);
      for (const h of HAUPT) expect([...da, ...fehlt].some((a) => a.id === h), `${s.name}: ${h}`).toBe(true);
    }
  });
  it('jedes Teil im Modell gehört zu einem Abschnitt', () => {
    // Beepbobs Anzug ist noch nicht in Ober- und Unterteil getrennt
    for (const s of SAMMLUNGEN) for (const t of s.teile) expect(t.netz === 'Anzug' || ABSCHNITTE.some((a) => a.netze.includes(t.netz)), `${s.name}: ${t.netz}`).toBe(true);
  });
});
describe('Licht und Effekte', () => {
  it('jede Auswahl gehört zu einem Abschnitt und A ist der Stand im Spiel', () => {
    for (const [id, w] of Object.entries(WIRKUNG)) { expect(ABSCHNITTE.some((a) => a.id === id), id).toBe(true); expect(Object.keys(w)[0]).toBe('A'); }
  });
});
describe('Vorschläge', () => {
  it('jede Figur hat zu jedem Abschnitt fünf verschiedene, und keiner beginnt wie ein anderer', () => {
    for (const s of SAMMLUNGEN) for (const a of ABSCHNITTE) {
      const v = ideen(s.figur, a.id);
      expect(new Set(v).size, `${s.name}: ${a.name}`).toBe(5);
      for (const x of v) expect(v.filter((y) => y.startsWith(x)), x).toHaveLength(1);
    }
  });
});
describe('Skin als Text', () => {
  const skin = { ...leererSkin(), name: 'Eiskönigin', thema: 'gefrorener See: still und kalt', teile: { ober: 'Mantel\nmit Fell', waffe: 'Zapfen, Farbe: blau' } };
  it('kommt unverändert zurück', () => {
    const { figur, skin: neu } = ausText(alsText('Sojina', skin));
    expect(figur).toBe('Sojina');
    expect(neu).toEqual({ ...skin, teile: { ober: 'Mantel mit Fell', waffe: 'Zapfen, Farbe: blau' } });
  });
  it('verliert nichts, wenn der Chef von Hand etwas dazuschreibt', () => {
    expect(ausText(`${alsText('Onno', skin)}\nund bitte mit Glitzer`).skin.teile.waffe).toBe('Zapfen, Farbe: blau und bitte mit Glitzer');
    expect(ausText('einfach nur Text').skin.thema).toBe('einfach nur Text');
  });
});
