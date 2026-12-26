import { aendere, einstellungen } from './einstellungen';
import { text, type TextSchluessel } from './texte';

function el<K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', inhalt = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (inhalt) e.textContent = inhalt;
  return e;
}

export class Oberflaeche {
  private readonly titel = el('div', 'titel');
  private readonly start = el('p', 'start');
  private readonly balken = el('i');
  private readonly menue = el('dialog', 'menue');
  offen = false;

  constructor(private readonly wurzel: HTMLElement, beiQualitaet: () => void) {
    const [a = '', b = ''] = text('titel').split(' ');
    const logo = el('h1');
    logo.append(el('span', 'zeile', a), el('span', 'zeile zwei', b));
    const lade = el('div', 'balken');
    lade.append(this.balken);
    this.start.textContent = text('laedt');
    this.titel.append(logo, el('p', 'unter', text('untertitel')), this.start, lade);
    const drehen = el('div', 'drehen');
    drehen.innerHTML = '<svg viewBox="0 0 64 64"><rect x="20" y="8" width="24" height="44" rx="4"/><path d="M50 40a22 22 0 01-14 18m0 0l1-7m-1 7l7 1"/></svg>';
    drehen.append(el('p', '', text('drehen')));
    const rad = el('button', 'rad');
    rad.type = 'button';
    rad.setAttribute('aria-label', text('einstellungen'));
    rad.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg>';
    rad.addEventListener('click', () => this.oeffne());
    this.baueMenue(beiQualitaet);
    wurzel.append(this.titel, rad, this.menue, drehen);
  }

  fortschritt(t: number): void { this.balken.style.transform = `scaleX(${t})`; }

  bereit(): void {
    this.start.textContent = text(matchMedia('(pointer: coarse)').matches ? 'startTouch' : 'startTasten');
    this.titel.classList.add('bereit');
    this.wurzel.classList.add('bereit');
  }

  spielt(): void { this.wurzel.classList.add('spielt'); }

  fehler(): void {
    this.start.textContent = text('fehler');
    this.titel.classList.add('fehler');
  }

  oeffne(): void {
    if (this.offen) return;
    this.offen = true;
    this.menue.showModal();
  }

  schliesse(): void { this.menue.close(); }

  private baueMenue(beiQualitaet: () => void): void {
    const m = this.menue;
    m.append(el('h2', '', text('einstellungen')));
    const zeile = (s: TextSchluessel, ...kinder: HTMLElement[]) => {
      const l = el('label', 'zeile');
      l.append(el('span', '', text(s)), ...kinder);
      m.append(l);
    };
    const wahl = el('select');
    for (const q of ['auto', 'niedrig', 'mittel', 'hoch'] as const) {
      const o = el('option', '', text(q));
      o.value = q;
      o.selected = einstellungen.qualitaet === q;
      wahl.append(o);
    }
    wahl.addEventListener('change', () => {
      aendere({ qualitaet: wahl.value as typeof einstellungen.qualitaet });
      beiQualitaet();
    });
    zeile('qualitaet', wahl);
    const haken = (s: TextSchluessel, k: 'ruhig' | 'gespiegelt') => {
      const h = el('input');
      h.type = 'checkbox';
      h.checked = einstellungen[k];
      h.addEventListener('change', () => aendere({ [k]: h.checked }));
      zeile(s, h);
    };
    haken('ruhig', 'ruhig');
    const regler = (s: TextSchluessel, k: 'knopfGroesse' | 'knopfDeckkraft', min: number, max: number) => {
      const r = el('input');
      Object.assign(r, { type: 'range', min: String(min), max: String(max), step: '0.05' });
      r.value = String(einstellungen[k]);
      r.addEventListener('input', () => aendere({ [k]: Number(r.value) }));
      zeile(s, r);
    };
    regler('knopfGroesse', 'knopfGroesse', 0.9, 1.5);
    regler('knopfDeckkraft', 'knopfDeckkraft', 0.2, 1);
    haken('gespiegelt', 'gespiegelt');
    m.append(el('h3', '', text('steuerung')), el('p', 'hilfe', text('hilfeTasten')), el('p', 'hilfe', text('hilfeController')), el('p', 'hilfe', text('hilfeTouch')));
    const fuss = el('div', 'fuss');
    if ('requestFullscreen' in document.documentElement) {
      const v = el('button', '', text('vollbild'));
      v.type = 'button';
      v.addEventListener('click', () => void vollbild(true));
      fuss.append(v);
    }
    const zu = el('button', 'haupt', text('schliessen'));
    zu.type = 'button';
    zu.addEventListener('click', () => this.schliesse());
    fuss.append(zu);
    m.append(fuss);
    m.addEventListener('close', () => { this.offen = false; });
  }
}

export async function vollbild(wechseln = false): Promise<void> {
  try {
    if (document.fullscreenElement) {
      if (wechseln) await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.('landscape');
  } catch {
    // Auf dem iPhone und manchen PCs nicht möglich. Das Spiel läuft trotzdem.
  }
}
