import { beschrifte } from './texte';

/**
 * Der Zurück-Knopf sieht in jedem Menü gleich aus und sitzt immer an derselben Stelle: oben links am Bildschirm, gegenüber dem Einstellungsknopf.
 * In einem Fenster gehört er als letztes Kind hinein, dann springt die Auswahl beim Öffnen nicht auf ihn.
 */
export function zurueckKnopf(tu: () => void): HTMLButtonElement {
  const k = document.createElement('button'), s = document.createElement('span');
  k.type = 'button';
  k.className = 'zurueckknopf';
  k.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  beschrifte(s, 'zurueck');
  k.append(s);
  k.addEventListener('click', tu);
  return k;
}
