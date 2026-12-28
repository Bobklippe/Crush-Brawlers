/** Charaktersammlung: Figur aussuchen und ihr ein Design anziehen. Daneben steht sie groß auf dem Titelbild und lässt sich drehen. */
import { ANLEITUNGEN } from './anleitung';
import { bildnis } from './bildnisse';
import { aendere, einstellungen, WAHL } from './einstellungen';
import { KLEIDER } from './farben';
import { begruesse } from './klang/geschehen';
import { Schlag } from './regeln/angriffe';
import { FIGUREN, type FigurWerte } from './regeln/werte';
import { beschrifte, text, type TextSchluessel } from './texte';

function el<K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', s?: TextSchluessel): HTMLElementTagNameMap[K] {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (s) beschrifte(e as HTMLElement, s);
  return e;
}

/** Was die Balken zeigen, jeweils im Verhältnis zur stärksten Figur. */
const WERTE: readonly (readonly [TextSchluessel, (w: FigurWerte) => number])[] = [
  ['wertTempo', (w) => w.lauftempo],
  ['wertKraft', (w) => w.angriffe[Schlag.WuchtSeite]!.schaden],
  ['wertGewicht', (w) => w.gewicht],
  ['wertSpruenge', (w) => w.luftspruenge + 1],
];

export class Sammlung {
  readonly el = el('div', 'sammlung auswahl');
  private readonly karten = WAHL.map((f) => {
    const k = el('button', `karte ${f}`);
    k.type = 'button';
    k.append(el('i'), el('span', '', ANLEITUNGEN[f].kurz));
    k.addEventListener('click', () => { aendere({ figuren: [f, einstellungen.figuren[1]] }); begruesse(f); this.male(); });
    return k;
  });
  private readonly designs = Array.from({ length: KLEIDER }, (_, n) => {
    const k = el('button', 'design');
    k.type = 'button';
    k.addEventListener('click', () => { aendere({ kleid: { ...einstellungen.kleid, [einstellungen.figuren[0]]: n } }); this.male(); });
    return k;
  });
  private readonly name = el('h2');
  private readonly stil = el('p', 'stil');
  private readonly balken = WERTE.map(([s]) => { const d = el('div', 'wert'); d.append(el('span', '', s), el('i')); return d; });

  constructor(fertig: () => void) {
    const reihe = el('div', 'reihe'), werte = el('div', 'werte'), designs = el('div', 'designs'), los = el('button', 'kampflos', 'sammlungFertig');
    reihe.append(...this.karten, los);
    werte.append(...this.balken);
    designs.append(el('span', '', 'design'), ...this.designs);
    los.type = 'button';
    los.addEventListener('click', fertig);
    this.el.append(reihe, this.name, this.stil, werte, designs);
    this.male();
  }

  male(): void {
    const f = einstellungen.figuren[0], kleid = einstellungen.kleid[f];
    this.karten.forEach((k, i) => {
      k.setAttribute('aria-pressed', String(WAHL[i] === f));
      k.querySelector('i')!.style.backgroundImage = bildnis(WAHL[i]!, einstellungen.kleid[WAHL[i]!]);
    });
    this.designs.forEach((k, n) => {
      k.setAttribute('aria-pressed', String(n === kleid));
      k.setAttribute('aria-label', `${text('design')} ${n + 1}`);
      k.style.backgroundImage = bildnis(f, n);
    });
    beschrifte(this.name, ANLEITUNGEN[f].titel);
    beschrifte(this.stil, ANLEITUNGEN[f].stil);
    this.balken.forEach((d, i) => {
      const wert = WERTE[i]![1], hoechster = Math.max(...WAHL.map((w) => wert(FIGUREN[w])));
      d.querySelector('i')!.style.setProperty('--w', `${(100 * wert(FIGUREN[f])) / hoechster}%`);
    });
  }
}
