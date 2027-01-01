/** Charaktersammlung: Figur aussuchen und ihr ein Design anziehen. Daneben steht sie groß auf dem Titelbild und lässt sich drehen. */
import { ANLEITUNGEN } from './anleitung';
import { bildnis } from './bildnisse';
import { hinterlege } from './skinfoto';
import { aendere, einstellungen, WAHL, type Wahl } from './einstellungen';
import { KLEIDER } from './farben';
import { begruesse } from './klang/geschehen';
import { Schlag } from './regeln/angriffe';
import { FIGUREN, type FigurWerte } from './regeln/werte';
import { grundbild, grundskinsVon } from './grundskins';
import { skinCode, skinsVon, trage } from './skins';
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

/** Kommt man aus dem Editor zurück, geht die Charaktersammlung wieder auf. */
const ZURUECK = 'crush-sammlung';
export function kamAusEditor(): boolean {
  try { const da = !!sessionStorage.getItem(ZURUECK); sessionStorage.removeItem(ZURUECK); return da; } catch { return false; }
}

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
  private readonly skins = el('div', 'skinwahl');
  private readonly name = el('h2');
  private readonly stil = el('p', 'stil');
  private readonly balken = WERTE.map(([s]) => { const d = el('div', 'wert'); d.append(el('span', '', s), el('i')); return d; });

  constructor(fertig: () => void) {
    const reihe = el('div', 'reihe'), werte = el('div', 'werte'), designs = el('div', 'designs'), los = el('button', 'kampflos', 'sammlungFertig');
    reihe.append(...this.karten, los);
    werte.append(...this.balken);
    designs.append(el('span', '', 'farbe'), ...this.designs);
    los.type = 'button';
    los.addEventListener('click', fertig);
    // Aus dem Konto sind Skins angekommen
    window.addEventListener('skins-neu', () => void this.maleSkins(einstellungen.figuren[0]));
    this.el.append(reihe, this.name, this.stil, el('span', 'skintitel', 'skin'), this.skins, designs, werte);
    this.male();
  }

  male(): void {
    const f = einstellungen.figuren[0], kleid = einstellungen.kleid[f];
    this.karten.forEach((k, i) => {
      k.setAttribute('aria-pressed', String(WAHL[i] === f));
      hinterlege(k.querySelector('i')!, WAHL[i]!, einstellungen.kleid[WAHL[i]!], WAHL[i] === f ? skinCode(f) : '');
    });
    this.designs.forEach((k, n) => {
      k.setAttribute('aria-pressed', String(n === kleid));
      k.setAttribute('aria-label', `${text('farbe')} ${n + 1}`);
      // Jede Farbe zeigt, wie der Skin darin aussieht, den man gerade trägt
      hinterlege(k, f, n, skinCode(f));
    });
    this.designs[0]!.parentElement?.classList.toggle('mitSkin', !!skinCode(f));
    void this.maleSkins(f);
    beschrifte(this.name, ANLEITUNGEN[f].titel);
    beschrifte(this.stil, ANLEITUNGEN[f].stil);
    this.balken.forEach((d, i) => {
      const wert = WERTE[i]![1], hoechster = Math.max(...WAHL.map((w) => wert(FIGUREN[w])));
      d.querySelector('i')!.style.setProperty('--w', `${(100 * wert(FIGUREN[f])) / hoechster}%`);
    });
  }

  /** Grundskins für alle, dann die selbst gebauten. Ein Tipp zieht sie genau so an, wie sie gespeichert wurden. */
  private async maleSkins(f: Wahl): Promise<void> {
    const liste = await skinsVon(f);
    if (einstellungen.figuren[0] !== f) return;
    const an = einstellungen.skin[f]?.id ?? '', weit = this.skins.scrollLeft;
    const knopf = (bild: string | ((i: HTMLElement) => void), name: string | null, s: TextSchluessel | null, tu: () => void, gedrueckt?: boolean) => {
      const k = el('button', 'skin'), i = el('i'), n = s ? el('span', '', s) : el('span');
      k.type = 'button';
      if (name) n.textContent = name;
      if (typeof bild === 'function') bild(i); else if (bild) i.style.backgroundImage = bild; else i.textContent = '+';
      if (gedrueckt !== undefined) k.setAttribute('aria-pressed', String(gedrueckt));
      k.append(i, n);
      k.addEventListener('click', tu);
      return k;
    };
    const knoepfe = [knopf(bildnis(f, an ? 0 : einstellungen.kleid[f]), null, 'skinNormal', () => { trage(f, null); this.male(); }, !an),
      ...grundskinsVon(f).map((g) => knopf(`url(${grundbild(g)})`, einstellungen.sprache === 'de' ? g.de : g.en, null, () => { trage(f, g); this.male(); }, g.id === an)),
      ...liste.map((s) => knopf(s.bild ? `url(${s.bild})` : (i) => hinterlege(i, f, 0, s.code), s.name, null, () => { trage(f, s); this.male(); }, s.id === an))];
    // Umbauen darf jeder. Im Editor steht dann genau der Skin, den die Figur gerade trägt
    knoepfe.push(knopf('', null, 'skinBauen', () => { try { sessionStorage.setItem(ZURUECK, '1'); } catch { /* dann eben ins Hauptmenü */ } location.href = `diashow.html?figur=${f}&bauen&skin=${encodeURIComponent(an)}`; }));
    // In der Lobby fehlt er, der Editor würde sie verlassen
    knoepfe.at(-1)!.classList.add('bauen');
    this.skins.replaceChildren(...knoepfe);
    this.skins.scrollLeft = weit;
  }
}
