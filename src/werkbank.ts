/**
 * Was alle Editoren gemeinsam haben. Aufbau, den jedes neue Werkzeug übernimmt: links unten ein Aufklappmenü mit der Auswahl
 * und „Zum Spiel“ am Ende (`MENUE`), rechts oben die Werkzeuge, unten die Leiste, und eine Seitenleiste mit Griff (quer rechts, hochkant unten).
 */
import './werkbank.css';

export const GRIFF = '<button class="griff" aria-label="Leiste größer oder kleiner ziehen, Antippen klappt sie ein und aus"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9.5 12 4.5l5 5M7 14.5l5 5 5-5"/></svg></button>';

/** Aufklappmenü für Arena oder Figur, eingeklappt steht das Gewählte da. Der letzte Eintrag führt zurück ins Spiel. */
export const MENUE = (was: string, liste: readonly (readonly [string, string])[], jetzt = ''): string =>
  `<select class="ortwahl" aria-label="${was} wählen oder zurück zum Spiel">${liste.map(([w, n]) => `<option value="${w}"${w === jetzt ? ' selected' : ''}>${n}</option>`).join('')}<option value="spiel">‹ Zum Spiel</option></select>`;
/** Zurück oben links wie in jedem Menü des Spiels: dorthin, woher man kam, sonst ins Hauptmenü. */
function setzeZurueck(): void {
  const kopf = document.querySelector('header');
  if (!kopf || kopf.querySelector('.raus')) return;
  const k = document.createElement('button');
  k.className = 'raus';
  k.title = 'Zurück';
  k.setAttribute('aria-label', 'Zurück');
  k.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  k.addEventListener('click', () => {
    if (history.length > 1 && document.referrer.startsWith(location.origin)) history.back(); else location.href = './';
  });
  kopf.prepend(k);
}
export function amMenue(menue: HTMLSelectElement, jetzt: () => string, nimm: (wert: string) => void): void {
  setzeZurueck();
  menue.addEventListener('change', () => {
    const w = menue.value;
    menue.blur();
    // Kommt jemand mit „Zurück“ wieder, steht im Menü das Gewählte und nicht „Zum Spiel“
    if (w === 'spiel') { menue.value = jetzt(); location.href = './'; } else nimm(w);
  });
}

/** Ziehen verstellt die Leiste stufenlos, Antippen klappt sie ein und aus. Größen sind Anteile von `raum`. */
export function ziehgriff(griff: HTMLElement, raum: HTMLElement, h: { neben(): boolean; groesse(): number; setze(t: number): void; klappe(): void; merke(): void }): void {
  let zug: { x: number; y: number; start: number; weit: number } | null = null;
  griff.addEventListener('pointerdown', (e) => {
    griff.setPointerCapture(e.pointerId);
    // Vom sichtbaren Rand aus rechnen, damit der Griff am Finger bleibt
    zug = { x: e.clientX, y: e.clientY, start: h.groesse(), weit: 0 };
  });
  griff.addEventListener('pointermove', (e) => {
    if (!zug) return;
    const dx = zug.x - e.clientX, dy = zug.y - e.clientY;
    zug.weit = Math.max(zug.weit, Math.hypot(dx, dy));
    if (zug.weit > 6) h.setze(zug.start + (h.neben() ? dx / raum.clientWidth : dy / raum.clientHeight));
  });
  griff.addEventListener('pointerup', () => { if (!zug) return; const tipp = zug.weit <= 6; zug = null; if (tipp) h.klappe(); h.merke(); });
  griff.addEventListener('pointercancel', () => { zug = null; });
  griff.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') h.klappe();
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') h.setze(h.groesse() + 0.08);
    else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') h.setze(h.groesse() - 0.08);
    else return;
    e.preventDefault(); e.stopPropagation(); h.merke();
  });
}
