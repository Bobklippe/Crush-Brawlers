import { einstellungen, WAHL, type Wahl } from './einstellungen';
import { ANLEITUNGEN } from './anleitung';
import { Ablehnung, konto, type Grund, type Zeile } from './netz/konto';
import { gibSkinsFrei, gleicheAb } from './skins';
import { einsetzen, schreibeName } from './namen';
import { FASSUNG } from './netz/spielraum';
import { beschrifte, text, type TextSchluessel } from './texte';
import { bildnis } from './bildnisse';
import { KLEIDER } from './farben';
import { ringwahl } from './ringwahl';
import { zurueckKnopf } from './zurueck';

export const GRUND: Record<Grund, TextSchluessel> = {
  zufrueh: 'fehlerZufrueh', nurTeam: 'fehlerNurTeam', nurChef: 'fehlerNurChef', leer: 'fehlerZuoft', veraltet: 'fehlerVeraltet', kuerzel: 'fehlerKuerzel', clanVergeben: 'fehlerClanVergeben', kuerzelVergeben: 'fehlerKuerzelVergeben', schonClan: 'fehlerSchonClan', schonDrin: 'fehlerSchonDrin', clanVoll: 'fehlerClanVoll', unbekannt: 'freundUnbekannt',
  eingabe: 'fehlerEingabe', name: 'fehlerName', gesperrt: 'fehlerGesperrt', mail: 'fehlerMail', passwort: 'fehlerPasswort', vergeben: 'fehlerVergeben', konto: 'fehlerKonto', falsch: 'fehlerFalsch', zuoft: 'fehlerZuoft', abgemeldet: 'fehlerAbgemeldet', netz: 'fehlerNetz' };

/** Antworten auf eine Freundschaftsanfrage. */
export const ANTWORT = { ok: 'freundOk', zuoft: 'fehlerZuoft', unbekannt: 'freundUnbekannt', selbst: 'freundSelbst', schon: 'freundSchon', voll: 'freundVoll' } as const;

export function el<K extends keyof HTMLElementTagNameMap>(art: K, klasse = '', s?: TextSchluessel): HTMLElementTagNameMap[K] {
  const e = document.createElement(art);
  if (klasse) e.className = klasse;
  if (s) beschrifte(e as HTMLElement, s);
  return e;
}
export function knopf(klasse: string, s: TextSchluessel, tu: () => void): HTMLButtonElement {
  const k = el('button', klasse, s);
  k.type = 'button';
  k.addEventListener('click', tu);
  return k;
}

/** Eine Meldung nützt nur, wenn man sie sieht: ins Bild rollen, auch über die feste Fußzeile hinweg. */
export function zeigeMeldung(m: HTMLElement, s: TextSchluessel): void {
  beschrifte(m, s);
  m.scrollIntoView({ block: 'center' });
}

/** Fenster mit Rangliste, Konto und Gegnersuche. */
export class Rangliste {
  readonly fenster = el('dialog', 'menue rang');
  private readonly tafel = el('ol', 'plaetze');
  private readonly konto = el('section', 'konto');
  private readonly reiter: HTMLButtonElement[] = [];
  private figur: Wahl | 'alle' = 'alle';
  private neu = false;
  private sucht = 0;
  private zuletzt = konto.zeichen;

  constructor(private readonly h: { offen(an: boolean): void; raum(code: string): void; konto(): void }) {
    const wahl = el('div', 'reiterwahl');
    for (const f of ['alle', ...WAHL] as const) {
      const k = knopf('', 'alle', () => { this.figur = f; void this.ladeListe(); });
      if (f !== 'alle') beschrifte(k, ANLEITUNGEN[f].kurz);
      this.reiter.push(k);
      wahl.append(k);
    }
    const links = el('section', 'tabelle');
    links.append(wahl, this.tafel);
    const beide = el('div', 'spalten');
    beide.append(links, this.konto);
    this.fenster.append(el('h2', '', 'rangliste'), beide, zurueckKnopf(() => { if (this.konto.querySelector('.unterseite')) this.male(); else this.fenster.close(); }));
    this.fenster.addEventListener('close', () => { this.beende(); h.offen(false); });
  }

  oeffne(): void {
    this.h.offen(true);
    this.fenster.showModal();
    this.male();
    void this.ladeListe();
    if (konto.angemeldet) konto.lade().then(() => { if (!this.konto.querySelector('form')) this.male(); }, (e: unknown) => { if (!konto.angemeldet) this.male(); else this.melde(e); });
  }

  private async ladeListe(): Promise<void> {
    const f = this.figur;
    this.reiter.forEach((k, i) => k.setAttribute('aria-selected', String((['alle', ...WAHL] as const)[i] === f)));
    let zeilen: Zeile[];
    try { zeilen = (await konto.liste(f)).zeilen; } catch { this.tafel.replaceChildren(el('p', 'leer', 'fehlerNetz')); return; }
    if (f !== this.figur) return;
    this.tafel.replaceChildren(...zeilen.map((z, i) => {
      const li = el('li', `p${i + 1}${z.name === konto.profil?.name ? ' ich' : ''}`), bild = el('i'), name = el('span', 'name'), zahl = el('b'), bilanz = el('small'), platz = el('em');
      platz.textContent = String(i + 1);
      bild.style.backgroundImage = z.bild ? bildnis(z.bild.figur, z.bild.kleid) : bildnis(z.figur);
      schreibeName(name, z.name, z.clan);
      zahl.textContent = String(z.punkte);
      bilanz.textContent = `${z.siege}–${z.niederlagen}`;
      li.append(platz, bild, name, bilanz, zahl);
      return li;
    }));
    if (!zeilen.length) this.tafel.append(el('p', 'leer', 'rangLeer'));
  }

  private readonly meldung = el('p', 'meldung');
  private melde(e: unknown): void { zeigeMeldung(this.meldung, GRUND[e instanceof Ablehnung ? e.grund : 'netz']); }

  private male(): void {
    this.meldung.textContent = this.meldung.dataset.text = '';
    this.konto.replaceChildren(...(konto.angemeldet ? this.profil() : [...this.formular(), ringwahl()]));
    if (konto.zeichen !== this.zuletzt) { this.zuletzt = konto.zeichen; this.h.konto(); }
  }

  private profil(): HTMLElement[] {
    const p = konto.profil, name = el('h3'), platz = el('p', 'hilfe'), werte = el('div', 'werte');
    schreibeName(name, p?.name ?? '…', p?.clan);
    if (p) {
      if (p.platz) platz.textContent = `${text('platz')} ${p.platz} · Ø ${p.schnitt}`; else beschrifte(platz, 'nochKeinPlatz');
      for (const f of WAHL) {
        const w = p.werte[f], d = el('div'), i = el('i'), b = el('b'), s = el('small');
        i.style.backgroundImage = bildnis(f);
        b.textContent = String(w.punkte);
        s.textContent = `${w.siege}–${w.niederlagen}`;
        d.append(i, b, s);
        werte.append(d);
      }
    }
    const suche = knopf('haupt suche', 'gegnerSuchen', () => { if (this.sucht) this.beende(); else this.suche(suche); });
    const unten = el('div', 'klein');
    unten.append(knopf('', 'nameAendern', () => this.frageName()), knopf('', 'abmelden', () => { this.beende(); void konto.abmelden().then(() => { this.male(); void this.ladeListe(); }); }), knopf('', 'kontoLoeschen', () => this.frageLoeschen()));
    const bild = el('button', 'meinBild'), kopf = el('div', 'kopf'), wer = el('div');
    bild.type = 'button';
    bild.title = text('bildAendern');
    bild.setAttribute('aria-label', text('bildAendern'));
    bild.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z"/></svg>';
    if (p) { bild.style.backgroundImage = bildnis(p.bild.figur, p.bild.kleid); bild.addEventListener('click', () => this.waehleBild()); }
    bild.disabled = !p;
    wer.append(name, platz);
    kopf.append(bild, wer);
    return [kopf, werte, ringwahl(), suche, this.meldung, el('p', 'hilfe', 'rangHilfe'), unten];
  }

  /** Spielerbild aussuchen: erst die Figur, dann ihr Design. Oben sieht man es so, wie es die anderen sehen. */
  private waehleBild(): void {
    if (!konto.profil) return;
    this.beende();
    const p = konto.profil, jetzt = { ...p.bild }, f = el('form', 'bildwahl unterseite'), kopf = el('div', 'kopf'), gross = el('i', 'meinBild'), wer = el('div'), figuren = el('div', 'figuren'), designs = el('div', 'designs'), ja = el('button', 'haupt', 'clanSpeichern');
    const rund = (ort: HTMLElement, name: () => string, tu: () => void) => {
      const k = el('button', 'rund');
      k.type = 'button';
      k.setAttribute('aria-label', name());
      k.addEventListener('click', () => { tu(); zeige(); });
      ort.append(k);
      return k;
    };
    const fk = WAHL.map((w) => { const k = rund(figuren, () => text(ANLEITUNGEN[w].kurz), () => { if (jetzt.figur !== w) Object.assign(jetzt, { figur: w, kleid: einstellungen.kleid[w] }); }); k.append(el('i'), el('span', '', ANLEITUNGEN[w].kurz)); return k; });
    const dk = Array.from({ length: KLEIDER }, (_, n) => rund(designs, () => `${text('design')} ${n + 1}`, () => { jetzt.kleid = n; }));
    const zeige = () => {
      gross.style.backgroundImage = bildnis(jetzt.figur, jetzt.kleid);
      fk.forEach((k, i) => { const w = WAHL[i]!; k.setAttribute('aria-pressed', String(w === jetzt.figur)); k.querySelector('i')!.style.backgroundImage = bildnis(w, w === jetzt.figur ? jetzt.kleid : einstellungen.kleid[w]); });
      dk.forEach((k, n) => { k.setAttribute('aria-pressed', String(n === jetzt.kleid)); k.style.backgroundImage = bildnis(jetzt.figur, n); });
    };
    zeige();
    wer.append(schreibeName(el('h3'), p.name, p.clan), el('p', 'hilfe', 'bildHilfe'));
    kopf.append(gross, wer);
    f.append(kopf, figuren, designs, this.meldung, ja);
    this.meldung.textContent = this.meldung.dataset.text = '';
    this.sende(f, ja, () => konto.setzeBild(jetzt));
    this.konto.replaceChildren(f);
  }

  private frageName(): void {
    this.beende();
    const f = el('form', 'unterseite'), n = this.feld('spielername', 'text', 'off'), ja = el('button', 'haupt', 'nameAendern'), ab = konto.profil?.umbenennenAb ?? 0;
    n.ein.maxLength = 48;
    n.ein.value = konto.profil?.name ?? '';
    f.append(el('p', 'hilfe', 'nameHilfe'), n.zeile, this.meldung, ja);
    if (ab > Date.now()) {
      // Kein toter Knopf: gleich sagen, ab wann es wieder geht
      const wann = el('p', 'meldung');
      wann.textContent = einsetzen(text('nameWieder'), new Date(ab).toLocaleDateString(einstellungen.sprache, { day: 'numeric', month: 'long', year: 'numeric' }));
      f.replaceChildren(wann);
      this.konto.replaceChildren(f);
      return;
    }
    this.sende(f, ja, async () => { await konto.nenneUm(n.ein.value); this.h.konto(); });
    this.konto.replaceChildren(f);
    n.ein.select();
  }

  private frageLoeschen(): void {
    this.beende();
    const f = el('form', 'unterseite'), p = this.feld('passwort', 'password', 'current-password'), ja = el('button', 'haupt', 'kontoLoeschen');
    f.append(el('p', 'hilfe', 'loeschFrage'), p.zeile, this.meldung, ja);
    this.sende(f, ja, async () => { const wer = konto.kennung; await konto.loesche(p.ein.value); await gibSkinsFrei(wer); });
    this.konto.replaceChildren(f);
    p.ein.focus();
  }

  private feld(s: TextSchluessel, art: string, merkt: AutoFill): { zeile: HTMLElement; ein: HTMLInputElement } {
    const zeile = el('label', 'feld'), ein = el('input');
    Object.assign(ein, { type: art, autocomplete: merkt, required: true });
    zeile.append(el('span', '', s), ein);
    return { zeile, ein };
  }

  private formular(): HTMLElement[] {
    const f = el('form'), neu = this.neu;
    const wahl = el('div', 'reiterwahl');
    for (const [n, s] of [[false, 'anmelden'], [true, 'kontoNeu']] as const) {
      const k = knopf('', s, () => { this.neu = n; this.male(); });
      k.setAttribute('aria-selected', String(n === neu));
      wahl.append(k);
    }
    const name = this.feld('spielername', 'text', 'off'), mail = this.feld('email', 'email', 'username'), pass = this.feld('passwort', 'password', neu ? 'new-password' : 'current-password');
    name.ein.maxLength = 48;
    const los = el('button', 'haupt', neu ? 'kontoAnlegen' : 'anmelden');
    if (neu) f.append(name.zeile, el('p', 'hilfe', 'nameHilfe'));
    f.append(mail.zeile, pass.zeile, ...(neu ? [el('p', 'hilfe', 'passwortHilfe')] : []), this.meldung, los, el('p', 'hilfe', neu ? 'datenschutz' : 'kontoWozu'));
    this.sende(f, los, async () => {
      const halt = (grund: Grund, ein: HTMLInputElement): never => { ein.focus({ preventScroll: true }); throw new Ablehnung(grund); };
      if (neu && !name.ein.value.trim()) halt('name', name.ein);
      if (!mail.ein.value.trim() || !mail.ein.checkValidity()) halt('mail', mail.ein);
      if (neu && pass.ein.value.length < 8) halt('passwort', pass.ein);
      if (!pass.ein.value) halt('falsch', pass.ein);
      await konto.anmelden(mail.ein.value, pass.ein.value, neu ? name.ein.value : undefined, neu ? { figur: einstellungen.figuren[0], kleid: einstellungen.kleid[einstellungen.figuren[0]] } : undefined);
      void gleicheAb();
    });
    return [wahl, f];
  }

  /** Formular abschicken: Knopf sperren, warten, Fehler verständlich zeigen. */
  private sende(f: HTMLFormElement, k: HTMLButtonElement, tu: () => Promise<void>): void {
    // Die Hinweise des Browsers sieht man nicht überall. Deshalb prüft das Spiel selbst und sagt, was fehlt
    f.noValidate = true;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (k.disabled) return;
      k.disabled = true;
      beschrifte(this.meldung, 'moment');
      tu().then(() => { this.male(); void this.ladeListe(); }, (e: unknown) => { k.disabled = false; this.melde(e); });
    });
  }

  private suche(k: HTMLButtonElement): void {
    const seit = Date.now(), lauf = ++this.lauf;
    const frage = async (): Promise<void> => {
      try {
        const r = await konto.suche(einstellungen.figuren[0], FASSUNG);
        if (lauf !== this.lauf) return;
        if (r.raum) { this.sucht = 0; this.lauf++; this.fenster.close(); this.h.raum(r.raum); return; }
        const s = Math.round((Date.now() - seit) / 1000);
        k.dataset.text = '';
        k.textContent = `${text('sucht')} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        beschrifte(this.meldung, 'suchtHinweis');
        this.sucht = window.setTimeout(() => void frage(), 2500);
      } catch (e) { if (lauf === this.lauf) { this.beende(); this.male(); this.melde(e); } }
    };
    this.sucht = -1;
    void frage();
  }
  private lauf = 0;
  private beende(): void {
    if (!this.sucht) return;
    clearTimeout(this.sucht);
    this.sucht = 0;
    this.lauf++;
    void konto.suche('tilda', FASSUNG, true).catch(() => undefined);
    if (konto.angemeldet) this.male();
  }
}
