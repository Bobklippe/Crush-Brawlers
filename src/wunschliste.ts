import { einsetzen, schreibeName } from './namen';
import { Ablehnung, konto, type TeamWunsch, type WunschStand, type WunschTat } from './netz/konto';
import { el, GRUND, knopf, zeigeMeldung } from './rangliste';
import { text } from './texte';

/** Gemeinsame Wunschliste des Teams. Was wer darf, entscheidet der Server, hier fehlen nur die Knöpfe dazu. */
export class Wunschliste {
  readonly fenster = el('dialog', 'menue rang wunschliste');
  private readonly inhalt = el('div');
  private readonly meldung = el('p', 'meldung');
  private stand: WunschStand | null = null;
  private gezeigt = '';
  private uhr = 0;

  constructor() {
    const fuss = el('div', 'fuss');
    fuss.append(knopf('haupt', 'zurueck', () => this.fenster.close()));
    this.fenster.append(el('h2', '', 'wunschliste'), el('p', 'hilfe', 'wunschWozu'), this.meldung, this.inhalt, fuss);
    this.fenster.addEventListener('close', (e) => { e.stopPropagation(); clearInterval(this.uhr); });
  }

  oeffne(): void {
    this.leereMeldung();
    this.stand = null;
    this.male();
    this.fenster.showModal();
    void this.tu();
    clearInterval(this.uhr);
    // Neue Wünsche der anderen von selbst zeigen, aber niemandem den Text unter den Fingern austauschen
    this.uhr = window.setInterval(() => { if (!document.hidden && !this.tippt()) void this.tu(undefined, true); }, 8000);
  }

  private leereMeldung(): void { delete this.meldung.dataset.text; this.meldung.textContent = ''; }
  private tippt(): boolean { return [...this.inhalt.querySelectorAll('textarea')].some((t) => t === document.activeElement || t.value !== t.defaultValue); }

  private async tu(t?: WunschTat, leise = false): Promise<void> {
    try {
      const neu = await konto.wuensche(t);
      if (leise && this.tippt()) return;
      this.stand = neu;
      if (t) this.leereMeldung();
      this.male(t?.nr);
    } catch (e) {
      if (leise) return;
      const grund = e instanceof Ablehnung ? e.grund : 'netz';
      if (grund === 'veraltet') { this.stand = await konto.wuensche().catch(() => this.stand); this.male(t?.nr); }
      zeigeMeldung(this.meldung, GRUND[grund]);
    }
  }

  /** `erledigt`: Dessen Textfeld gilt als gespeichert, angefangene Änderungen an den anderen bleiben stehen. */
  private male(erledigt?: number): void {
    const s = this.stand, neu = JSON.stringify(s);
    if (s && neu === this.gezeigt && erledigt === undefined) return;
    this.gezeigt = neu;
    if (!s) return this.inhalt.replaceChildren(el('p', 'hilfe', 'moment'));
    const angefangen = new Map([...this.inhalt.querySelectorAll('textarea')].filter((t) => t.value !== t.defaultValue && Number(t.dataset.nr) !== erledigt).map((t) => [t.dataset.nr, t]));
    const offen = s.wuensche.filter((w) => !w.frei), frei = s.wuensche.filter((w) => w.frei);
    this.inhalt.replaceChildren(
      ...(s.wuensche.length ? [] : [el('p', 'hilfe', 'wunschLeer')]),
      ...(offen.length ? [el('h3', '', 'wunschOffen'), ...offen.map((w) => this.karte(w, s.chef))] : []),
      ...(frei.length ? [el('h3', '', 'wunschFrei'), ...frei.map((w) => this.karte(w, s.chef))] : []),
    );
    for (const t of this.inhalt.querySelectorAll('textarea')) {
      const a = angefangen.get(t.dataset.nr);
      // Hat inzwischen jemand anders gespeichert, gilt dessen Text
      if (a && a.defaultValue === t.defaultValue) { t.value = a.value; t.dispatchEvent(new Event('input')); }
    }
  }

  private karte(w: TeamWunsch, chef: boolean): HTMLElement {
    const k = el('article', w.frei ? 'frei' : ''), kopf = el('header'), wann = el('small'), taten = el('div', 'taten'), darf = !w.frei && (chef || w.mein);
    wann.textContent = new Date(w.zeit).toLocaleString(document.documentElement.lang || undefined, { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) + (w.hand ? `, ${einsetzen(text('wunschHand'), w.hand)}` : '');
    kopf.append(schreibeName(el('span', 'name'), w.name), wann);
    k.append(kopf);
    if (w.bild) taten.append(knopf('', 'wunschAnsehen', () => { location.href = `arena.html#${encodeURIComponent(w.bild.slice(1))}`; }));
    if (darf) {
      const feld = el('textarea'), sichern = knopf('', 'wunschSpeichern', () => void this.tu({ tat: 'aendere', nr: w.nr, fassung: w.fassung, text: feld.value }));
      feld.maxLength = 1500;
      feld.defaultValue = w.text;
      feld.dataset.nr = String(w.nr);
      feld.addEventListener('input', () => { sichern.hidden = feld.value === feld.defaultValue; });
      sichern.hidden = true;
      k.append(feld);
      taten.append(knopf('', 'wunschLoeschen', () => { if (confirm(einsetzen(text('wunschFrageWeg'), w.name))) void this.tu({ tat: 'weg', nr: w.nr, fassung: w.fassung }); }), sichern);
      if (chef) taten.append(knopf('ja', 'wunschFreigeben', () => void this.tu({ tat: 'frei', nr: w.nr, fassung: w.fassung, text: feld.value })));
    } else {
      const p = el('p');
      p.textContent = w.text;
      k.append(p);
    }
    if (taten.childElementCount) k.append(taten);
    return k;
  }
}
