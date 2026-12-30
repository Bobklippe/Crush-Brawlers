import { beschrifte, type TextSchluessel } from './texte';
import { zurueckKnopf } from './zurueck';

function knopf(klasse: string, s: TextSchluessel, tu: () => void): HTMLButtonElement {
  const k = document.createElement('button');
  k.type = 'button';
  k.className = klasse;
  beschrifte(k, s);
  k.addEventListener('click', tu);
  return k;
}
const zeile = (art: 'h2' | 'p', s: TextSchluessel) => { const e = document.createElement(art); beschrifte(e, s); return e; };

/** Spiel verlassen: erst nachfragen, dann schließen. Die meisten Browser erlauben das nur bei installierten Apps, sonst verabschiedet sich das Spiel und ruht. */
export function verlasse(ort: HTMLElement, h: { offen(an: boolean): void; raus(): void; zurueck(): void }): void {
  const d = document.createElement('dialog'), fuss = document.createElement('div');
  d.className = 'menue abschied';
  fuss.className = 'fuss';
  const zu = () => d.close();
  let weg = false;
  const ja = async () => {
    weg = true;
    h.raus();
    try { if (document.fullscreenElement) await document.exitFullscreen(); } catch { /* dann eben im Vollbild */ }
    window.close();
    // Läuft das hier noch, durfte sich das Spiel nicht selbst schließen
    setTimeout(() => {
      d.classList.add('ruht');
      const k = knopf('haupt', 'verlassenDochNicht', zu);
      d.replaceChildren(zeile('h2', 'verlassenTschuess'), zeile('p', 'verlassenHinweis'), k);
      k.focus();
    }, 250);
  };
  const nein = knopf('', 'verlassenBleiben', zu);
  fuss.append(nein, knopf('haupt', 'verlassen', () => void ja()));
  d.append(zeile('h2', 'verlassenFrage'), fuss, zurueckKnopf(zu));
  d.addEventListener('keydown', (e) => e.stopPropagation());
  d.addEventListener('close', () => { d.remove(); h.offen(false); if (weg) h.zurueck(); });
  ort.append(d);
  h.offen(true);
  d.showModal();
  nein.focus();
}
