import { aendere, einstellungen } from './einstellungen';
import { ringbild, RINGE } from './ringe';
import { beschrifte, text } from './texte';

/** Aufklappmenü „Ring“ im Spielerprofil. Ein normales `<select>` kann keine Bilder zeigen, deshalb ein eigenes, für Finger und Tasten. */
export function ringwahl(): HTMLElement {
  const wurzel = document.createElement('div'), name = document.createElement('span'), auf = document.createElement('button'), liste = document.createElement('div');
  wurzel.className = 'ringwahl';
  name.id = 'ringname';
  beschrifte(name, 'ring');
  auf.type = 'button';
  auf.className = 'waehlt';
  auf.setAttribute('aria-haspopup', 'listbox');
  liste.className = 'ringliste';
  liste.setAttribute('role', 'listbox');
  liste.setAttribute('aria-labelledby', name.id);
  const fuelle = (k: HTMLElement, n: number) => {
    const bild = document.createElement('i'), wort = document.createElement('span');
    bild.style.backgroundImage = ringbild(n);
    beschrifte(wort, RINGE[n - 1]!);
    k.replaceChildren(bild, wort);
  };
  const knoepfe = RINGE.map((_, i) => {
    const k = document.createElement('button');
    k.type = 'button';
    k.setAttribute('role', 'option');
    fuelle(k, i + 1);
    k.addEventListener('click', () => { aendere({ ring: i + 1 }); zeige(); klappe(false); auf.focus({ preventScroll: true }); });
    return k;
  });
  const klappe = (an: boolean) => {
    liste.hidden = !an;
    auf.setAttribute('aria-expanded', String(an));
    if (an) { knoepfe[einstellungen.ring - 1]!.focus({ preventScroll: true }); wurzel.scrollIntoView({ block: 'start' }); knoepfe[einstellungen.ring - 1]!.scrollIntoView({ block: 'nearest' }); }
  };
  const zeige = () => {
    fuelle(auf, einstellungen.ring);
    auf.setAttribute('aria-label', `${text('ring')}: ${text(RINGE[einstellungen.ring - 1]!)}`);
    knoepfe.forEach((k, i) => k.setAttribute('aria-selected', String(i + 1 === einstellungen.ring)));
  };
  auf.addEventListener('click', () => klappe(!!liste.hidden));
  wurzel.addEventListener('keydown', (e) => {
    const i = knoepfe.indexOf(document.activeElement as HTMLButtonElement), weg = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (liste.hidden) { if (e.key !== 'ArrowDown') return; klappe(true); }
    // Escape schließt zuerst nur das Menü, nicht gleich das ganze Fenster
    else if (e.key === 'Escape') { klappe(false); auf.focus(); }
    else if (weg && i >= 0) (knoepfe[i + weg] ?? knoepfe[i])!.focus();
    else return;
    e.preventDefault();
    e.stopPropagation();
  });
  liste.append(...knoepfe);
  liste.hidden = true;
  auf.setAttribute('aria-expanded', 'false');
  zeige();
  const zeile = document.createElement('div');
  zeile.className = 'zeile';
  zeile.append(name, auf);
  wurzel.append(zeile, liste);
  return wurzel;
}
