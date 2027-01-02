import { kopfbild } from './bildnisse';
import { Chat } from './chat';
import { einstellungen } from './einstellungen';
import { ton } from './klang/ton';
import { CLANFARBEN, CLANSCHRIFTEN, einsetzen, kuerzel, schreibeName, type Kuerzel } from './namen';
import { Ablehnung, konto, type ClanStand, type ClanTat } from './netz/konto';
import { freunde } from './netz/freunde';
import { zeigeZuletzt } from './zuletzt';
import { ANTWORT, el, GRUND, knopf, zeigeMeldung } from './rangliste';
import { istTeam } from './clan-name';
import { text, type TextSchluessel } from './texte';
import { gruppiere, ORDNUNGEN, ordne, stichwort, vorWieLange, type Arbeitspunkt, type Ordnung } from './arbeitsliste';
import { restzeit, zeitsatz, type Dauer } from './restzeit';
import { Wunschliste } from './wunschliste';
import { zurueckKnopf } from './zurueck';

/** Nur dieser Clan entwickelt mit und darf aus den Editoren Post schicken, das prüft auch der Server. */
const TEAM = 'crush-brawlers-team';
/** Ob dieses Gerät zum Team gehört, gemerkt beim letzten Blick ins Clan-Fenster. Nur für Knöpfe, was jemand darf, prüft der Server. */
export const merktTeam = (): boolean => { try { return localStorage.getItem(TEAM) === '1'; } catch { return false; } };
export { istTeam } from './clan-name';

/** Eine Pinnnadel, kein P: Das P steht im Englischen schon für „Progress“. */
function nadel(): SVGSVGElement {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), w = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'nadel'); s.setAttribute('aria-hidden', 'true');
  w.setAttribute('d', 'M7 2h10v2.5l-1.5 1V11l3.5 3.5V17h-6v4.5L12 23l-1-1.5V17H5v-2.5L8.5 11V5.5L7 4.5z');
  s.append(w);
  return s;
}

/** Der Clan-Bildschirm: Mitglieder, Chat, Einladungen, und für den Chef die Einstellungen. */
/** Der Newsletter steht in seinem eigenen Feld, nicht unter „In Bearbeitung“. */
const ohneNews = (p: readonly Arbeitspunkt[]) => p.filter((x) => x.art !== 'news');

export class ClanFenster {
  readonly fenster = el('dialog', 'menue rang clanfenster');
  private readonly inhalt = el('div', 'konto');
  private readonly meldung = el('p', 'meldung');
  private readonly chat = new Chat((t) => freunde.sageClan(t));
  private readonly wunschliste = new Wunschliste();
  private readonly ideen = new Wunschliste('idee');
  private readonly anleitungen = el('dialog', 'menue rang anleitungen');
  private readonly name = el('input');
  private stand: ClanStand | null = null;
  private bearbeitet = false;
  private gesehen = '';
  private clanId = '';
  private bekannte = '';

  constructor(private readonly h: { offen(an: boolean): void; anmelden(): void; geaendert(): void }) {
    this.fenster.append(el('h2', '', 'clan'), this.inhalt, this.wunschliste.fenster, this.ideen.fenster, this.anleitungen, zurueckKnopf(() => { if (this.bearbeitet) { this.bearbeitet = false; this.male(); } else this.fenster.close(); }));
    // Sonst hielte das Clan-Fenster sich selbst für geschlossen
    this.anleitungen.addEventListener('close', (e) => e.stopPropagation());
    this.fenster.addEventListener('close', () => { this.bearbeitet = false; h.offen(false); });
    setInterval(() => { if (this.fenster.open && !document.hidden) this.ticke(); }, 1000);
    // Das Feld „Jetzt gerade“ soll fast sofort zeigen, was sich tut
    setInterval(() => { if (this.fenster.open && !document.hidden) void this.frischeAuf(); }, 15_000);
    this.name.autocomplete = 'off';
    Object.assign(this.suche, { type: 'search', autocomplete: 'off', maxLength: 60, spellcheck: false });
    const neuGeordnet = () => { this.malePunkte(this.stand?.arbeit?.punkte ?? []); this.punkte.scrollTop = 0; };
    this.suche.addEventListener('input', neuGeordnet);
    this.suche.addEventListener('keydown', (e) => { if (e.key === 'Enter') { this.klappe(false); this.ordnungKnopf.focus(); } });
    this.ordnungKnopf.type = 'button';
    this.ordnungKnopf.addEventListener('click', () => { this.klappe(!!this.ordnungListe.hidden); if (!this.ordnungListe.hidden && matchMedia('(pointer: fine)').matches) this.suche.focus(); });
    this.ordnungListe.append(this.suche, ...ORDNUNGEN.map((o) => { const k = knopf('', `ordnung${o}`, () => { this.ordnung = o; this.klappe(false); neuGeordnet(); this.ordnungKnopf.focus(); }); k.dataset.ordnung = o; return k; }));
    this.klappe(false);
    this.fenster.addEventListener('pointerdown', (e) => { if (!(e.target as Element).closest('.ordnen')) this.klappe(false); });
    // Escape schließt zuerst nur die Auswahl, nicht gleich den ganzen Bildschirm
    this.fenster.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !this.ordnungListe.hidden) { e.preventDefault(); e.stopPropagation(); this.klappe(false); this.ordnungKnopf.focus(); } });
    this.name.spellcheck = false;
    this.name.maxLength = 48;
    freunde.horche(() => {
      const id = freunde.clan?.id ?? '', neu = `${id} ${freunde.clan?.stand} ${freunde.clanLadungen.map((l) => l.id).join()}`;
      // Freundschaft angefragt, angenommen oder abgelehnt: Die Knöpfe an den Mitgliedern ändern sich
      const bekannte = JSON.stringify([freunde.freunde.map((f) => f.name), freunde.gefragt, freunde.anfragen]), zeigt = this.fenster.open && !this.bearbeitet && !!this.stand?.clan;
      if (bekannte !== this.bekannte) { this.bekannte = bekannte; if (zeigt) this.male(); }
      if (zeigt && freunde.antwort && freunde.antwort !== 'ok') { const a = freunde.antwort; freunde.antwort = null; zeigeMeldung(this.meldung, ANTWORT[a]); }
      if (id !== this.clanId) { this.clanId = id; this.chat.leere(); }
      if (neu === this.gesehen) return;
      this.gesehen = neu;
      h.geaendert();
      if (this.fenster.open && !this.bearbeitet) void this.lade();
    });
    freunde.beiClanChat = (z) => {
      if (!z) return this.chat.zuSchnell();
      const ich = z.name === konto.profil?.name;
      if (this.chat.dazu([{ ...z, ich }])) ton.spiele('meldung', { laut: 0.6 });
      if (!this.fenster.open && !ich) freunde.ungelesen(freunde.clanUngelesen + 1);
    };
  }

  oeffne(): void {
    this.h.offen(true);
    this.fenster.showModal();
    this.stand = null;
    this.bearbeitet = false;
    this.meldung.textContent = '';
    freunde.antwort = null;
    this.suche.value = '';
    this.klappe(false);
    freunde.ungelesen(0);
    this.male();
    void this.lade();
  }

  private lade(): Promise<void> { return konto.angemeldet ? this.tu() : Promise.resolve(); }

  /** Fragt den Server und zeigt, was danach gilt. */
  private async tu(t?: ClanTat): Promise<void> {
    try {
      this.stand = await konto.clan(t);
      delete this.meldung.dataset.text;
      this.meldung.textContent = '';
      this.bearbeitet = false;
      if (t?.tat === 'lade') this.name.value = '';
      this.chat.dazu(this.stand.chat.map((z) => ({ ...z, ich: z.name === konto.profil?.name })));
      this.male();
    } catch (e) {
      zeigeMeldung(this.meldung, GRUND[e instanceof Ablehnung ? e.grund : 'netz']);
      if (!konto.angemeldet) this.male();
    }
  }

  private male(): void {
    const tippt = [this.chat.ein, this.name, this.suche].find((e) => e === document.activeElement), c = this.stand?.clan, rollte = this.punkte.scrollTop;
    if (!konto.angemeldet) this.inhalt.replaceChildren(el('p', 'hilfe', 'clanOhneKonto'), knopf('haupt', 'kontoAnmelden', () => { this.fenster.close(); this.h.anmelden(); }));
    else if (!this.stand) this.inhalt.replaceChildren(el('p', 'hilfe', 'moment'), this.meldung);
    else if (c && !this.bearbeitet) this.inhalt.replaceChildren(...this.uebersicht());
    else this.inhalt.replaceChildren(...this.ladungen(), this.formular());
    this.punkte.scrollTop = rollte;
    this.chat.richteAus();
    this.chat.ansEnde();
    tippt?.focus({ preventScroll: true });
  }

  private ladungen(): HTMLElement[] {
    return this.stand!.ladungen.map((l) => {
      const z = el('div', 'freund neu'), wer = el('span', 'wer'), von = el('small');
      von.textContent = einsetzen(text('clanVon'), l.von);
      wer.append(schreibeName(el('span', 'name'), l.name, l, true), von);
      z.append(wer, knopf('ja', 'clanBeitreten', () => void this.tu({ tat: 'ja', id: l.id })), knopf('', 'ablehnen', () => void this.tu({ tat: 'nein', id: l.id })));
      return z;
    });
  }

  /** Gründen oder ändern, mit Vorschau. */
  private formular(): HTMLElement {
    const c = this.stand!.clan, f = el('form'), jetzt: Kuerzel = c ? { kuerzel: c.kuerzel, farbe: c.farbe, schrift: c.schrift } : { kuerzel: '', farbe: 0, schrift: 0 };
    const feld = (s: TextSchluessel, wert: string, laenge: number) => {
      const z = el('label', 'feld'), ein = el('input');
      Object.assign(ein, { type: 'text', autocomplete: 'off', required: true, maxLength: laenge, value: wert });
      ein.spellcheck = false;
      z.append(el('span', '', s), ein);
      return { z, ein };
    };
    const name = feld('clanName', c?.name ?? '', 48), kurz = feld('clanKuerzel', c?.kuerzel ?? '', 6), oben = el('div', 'zweifelder');
    oben.append(name.z, kurz.z);
    const vorschau = el('div', 'vorschau'), farben = el('div', 'farbwahl'), schriften = el('div', 'schriftwahl');
    const zeige = () => {
      const k = kurz.ein.value.trim() || 'ABC';
      schreibeName(vorschau, konto.profil?.name ?? '…', { ...jetzt, kuerzel: k });
      [...farben.children].forEach((e, i) => e.setAttribute('aria-pressed', String(i === jetzt.farbe)));
      [...schriften.children].forEach((e, i) => {
        e.setAttribute('aria-pressed', String(i === jetzt.schrift));
        e.replaceChildren(kuerzel({ kuerzel: k, farbe: jetzt.farbe, schrift: i }));
      });
    };
    const wahl = (ort: HTMLElement, s: TextSchluessel, i: number, tu: () => void) => {
      const k = el('button');
      k.type = 'button';
      k.setAttribute('aria-label', `${text(s)} ${i + 1}`);
      k.addEventListener('click', () => { tu(); zeige(); });
      ort.append(k);
      return k;
    };
    CLANFARBEN.forEach((farbe, i) => { wahl(farben, 'clanFarbe', i, () => { jetzt.farbe = i; }).style.background = farbe; });
    CLANSCHRIFTEN.forEach((_, i) => wahl(schriften, 'clanSchrift', i, () => { jetzt.schrift = i; }));
    kurz.ein.addEventListener('input', zeige);
    zeige();
    f.append(el('p', 'hilfe', c ? 'clanAendern' : 'clanWozu'), oben, farben, schriften, vorschau, this.meldung, el('button', 'haupt', c ? 'clanSpeichern' : 'clanGruenden'));
    if (c) f.append(knopf('', 'abbrechen', () => { this.bearbeitet = false; this.male(); }));
    f.noValidate = true;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      void this.tu({ tat: c ? 'aendere' : 'neu', name: name.ein.value, kuerzel: kurz.ein.value, farbe: jetzt.farbe, schrift: jetzt.schrift });
    });
    return f;
  }

  /** Aus dem Clan heraus Freunde werden. Der Knopf zeigt immer, wie es gerade steht. */
  private freundKnopf(name: string): HTMLElement[] {
    if (name === konto.profil?.name) return [];
    if (freunde.freunde.some((f) => f.name === name)) return [el('span', 'istFreund', 'clanFreundIst')];
    if (freunde.gefragt.includes(name)) return [el('span', 'istFreund wartet', 'clanFreundGefragt')];
    return [knopf('ja', freunde.anfragen.includes(name) ? 'clanFreundJa' : 'clanFreundDazu', () => { delete this.meldung.dataset.text; this.meldung.textContent = ''; freunde.frage(name); })];
  }

  /** Welche Punkte gerade die Langform zeigen, damit sie beim Neuzeichnen offen bleiben. */
  private readonly ausgeklappt = new Set<string>();
  /** Laufende Schätzungen im Fenster, jede Sekunde neu geschrieben. */
  private uhren: { ziel: HTMLElement; d: Dauer; lang: boolean }[] = [];
  private ticke(): void {
    const s = einstellungen.sprache, jetzt = Date.now();
    this.uhren = this.uhren.filter((u) => u.ziel.isConnected);
    for (const { ziel, d, lang } of this.uhren) { const t = (lang ? zeitsatz : restzeit)(d, s, jetzt); if (ziel.textContent !== t) ziel.textContent = t; }
    this.seiten = this.seiten.filter((u) => u.ziel.isConnected);
    for (const { ziel, zeit } of this.seiten) { const t = vorWieLange(zeit, s, jetzt); if (ziel.textContent !== t) ziel.textContent = t; }
  }
  private seiten: { ziel: HTMLElement; zeit: number }[] = [];
  private seit(ziel: HTMLElement, zeit: number): HTMLElement { ziel.textContent = vorWieLange(zeit, einstellungen.sprache, Date.now()); this.seiten.push({ ziel, zeit }); return ziel; }
  private uhr(el: HTMLElement, d: Dauer, lang: boolean): HTMLElement {
    el.textContent = (lang ? zeitsatz : restzeit)(d, einstellungen.sprache, Date.now());
    this.uhren.push({ ziel: el, d, lang });
    return el;
  }

  /** Bleiben beim Neuzeichnen dieselben, damit Suchtext, Sortierung und Rollstand nicht zurückspringen. */
  private readonly punkte = el('ul');
  private readonly suche = el('input');
  private ordnung: Ordnung = 'zeit';
  private readonly ordnungKnopf = el('button', 'waehlt');
  private readonly ordnungListe = el('div', 'auswahlliste');

  /** „In Bearbeitung“: Damit niemand etwas wünscht, das gerade umgebaut wird. Je Punkt eine Zeile, antippen zeigt mehr. */
  private arbeit(): HTMLElement[] {
    const a = this.stand!.arbeit;
    // Fehlt nur bei einem älteren Server
    if (!a) return [];
    this.maleJetzt(); this.maleBrief();
    const kasten = el('div', 'arbeit'), wann = el('small');
    if (a.zeit) wann.textContent = einsetzen(text('arbeitStand'), new Date(a.zeit).toLocaleString(einstellungen.sprache, { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }));
    const kopf = el('div', 'arbeitskopf'), oben = el('div', 'ordnen');
    kopf.append(el('b', '', 'arbeitTitel'), wann);
    kasten.append(kopf);
    if (!ohneNews(a.punkte).length) { kasten.append(el('p', '', 'arbeitNichts')); return [this.jetzt, this.brief, kasten]; }
    this.ordnungKnopf.title = text('arbeitOrdnung');
    this.suche.placeholder = this.suche.ariaLabel = text('arbeitSuche');
    oben.append(this.ordnungKnopf, this.ordnungListe);
    kopf.append(oben);
    kasten.append(this.punkte);
    this.malePunkte(a.punkte);
    return [this.jetzt, this.brief, kasten];
  }

  /** Holt neu, wer gerade da ist, und die Arbeitsanzeige. Alles andere im Fenster bleibt unberührt stehen. */
  private async frischeAuf(): Promise<void> {
    if (!konto.angemeldet || this.bearbeitet || !this.stand?.clan) return;
    const vorher = this.stand, frisch = await konto.clan().catch(() => null), neu = frisch?.arbeit;
    if (this.stand === vorher && !this.bearbeitet && vorher.clan && frisch?.clan && JSON.stringify(frisch.clan.leute) !== JSON.stringify(vorher.clan.leute)) { vorher.clan.leute = frisch.clan.leute; this.male(); }
    if (!neu || this.stand !== vorher || !vorher.arbeit) return;
    const alt = vorher.arbeit;
    vorher.arbeit = neu;
    if (JSON.stringify(neu.jetzt) !== JSON.stringify(alt.jetzt)) this.maleJetzt();
    if (neu.zeit !== alt.zeit) { if (!ohneNews(neu.punkte).length || !ohneNews(alt.punkte).length) this.male(); else { this.maleBrief(); this.malePunkte(neu.punkte); } }
  }

  private readonly jetzt = el('div', 'jetzt');
  private jetztOffen = false;
  /** Das grüne Feld ganz oben. Ein älterer Server schickt es nicht, dann bleibt es weg. */
  private maleJetzt(): void {
    const j = this.stand?.arbeit?.jetzt, s = einstellungen.sprache;
    this.jetzt.hidden = !j;
    if (!j) return;
    this.jetzt.className = `jetzt ${j.lage}`;
    const kopf = el('div', 'jetztkopf'), wann = this.seit(el('small'), j.zeit), zeile = el('p', 'jetztzeile'), lang = s === 'de' ? j.mehrDe : j.mehrEn;
    kopf.append(el('i', 'punkt'), el('b', '', 'jetztTitel'), el('span', 'lage', `jetzt${j.lage}`), wann);
    zeile.textContent = j[s];
    if (j.dauer) zeile.append(' ', this.uhr(el('span', 'restzeit'), j.dauer, false));
    if (!lang && !j.verlauf.length) { this.jetzt.replaceChildren(kopf, zeile); return; }
    const d = el('details'), auf = el('summary');
    d.open = this.jetztOffen;
    d.addEventListener('toggle', () => { this.jetztOffen = d.open; });
    auf.append(kopf, zeile); d.append(auf);
    if (lang) { const t = el('p', 'lang'); t.textContent = lang; d.append(t); }
    if (j.verlauf.length) {
      const l = el('ul');
      for (const v of j.verlauf) { const z = el('li'), u = el('time'); u.textContent = new Date(v.zeit).toLocaleString(s, { ...(new Date(v.zeit).toDateString() === new Date().toDateString() ? {} : { day: 'numeric', month: 'numeric' }), hour: '2-digit', minute: '2-digit' }); z.append(u, v[s]); l.append(z); }
      d.append(el('p', 'davor', 'jetztVerlauf'), l);
    }
    this.jetzt.replaceChildren(d);
  }

  private klappe(auf: boolean): void {
    this.ordnungListe.hidden = !auf;
    this.ordnungKnopf.setAttribute('aria-expanded', String(auf));
    // Auf kleinen Handys steht die Liste weit unten, dann rückt die Auswahl ganz ins Bild
    if (auf) this.ordnungListe.scrollIntoView({ block: 'nearest' });
  }

  private readonly brief = el('div', 'brief');
  private briefOffen = false;
  /** Der Newsletter hat ein eigenes Feld zum Auf- und Zuklappen, der neueste steht oben. */
  private maleBrief(): void {
    const s = einstellungen.sprache, alle = (this.stand?.arbeit?.punkte ?? []).filter((p) => p.art === 'news').sort((a, b) => (b.kam ?? 0) - (a.kam ?? 0));
    this.brief.hidden = !alle.length;
    if (!alle.length) return;
    const d = el('details'), auf = el('summary'), zeile = el('p', 'briefzeile');
    zeile.textContent = alle[0]![s];
    auf.append(el('b', '', 'briefTitel'), zeile); d.append(auf);
    d.open = this.briefOffen;
    d.addEventListener('toggle', () => { this.briefOffen = d.open; });
    alle.forEach((p, i) => {
      const lang = s === 'de' ? p.mehrDe : p.mehrEn;
      if (i) { const t = el('p', 'briefzeile'); t.textContent = p[s]; d.append(t); }
      if (lang) { const t = el('p'); t.textContent = lang; d.append(t); }
      if (p.blatt) d.append(this.blatt(p.blatt));
    });
    this.brief.replaceChildren(d);
  }
  private blatt(b: NonNullable<Arbeitspunkt['blatt']>): HTMLElement {
    const l = el('a', 'blatt');
    l.href = konto.blatt(b.pfad); l.target = '_blank'; l.rel = 'noopener'; l.textContent = b[einstellungen.sprache];
    return l;
  }

  /** Alle Anleitungen an einem Ort. Jede Zeile öffnet ihre PDF in einem eigenen Fenster. */
  private oeffneAnleitungen(): void {
    const de = einstellungen.sprache === 'de', liste = this.stand?.arbeit?.anleitungen ?? [], reihe = el('div', 'reihe');
    for (const a of liste) {
      const l = el('a'), name = el('b'), mehr = el('span');
      l.href = konto.blatt(a.pfad); l.target = '_blank'; l.rel = 'noopener';
      name.textContent = de ? a.de : a.en; mehr.textContent = de ? a.mehrDe : a.mehrEn;
      l.append(name, mehr); reihe.append(l);
    }
    this.anleitungen.replaceChildren(el('h2', '', 'anleitungen'), el('p', 'hilfe', liste.length ? 'anleitungenWozu' : 'anleitungenLeer'), reihe, zurueckKnopf(() => this.anleitungen.close()));
    this.anleitungen.showModal();
  }

  private malePunkte(mitNews: readonly Arbeitspunkt[]): void {
    const alle = ohneNews(mitNews);
    const liste = this.punkte, passende = ordne(alle, this.suche.value, this.ordnung, einstellungen.sprache);
    // Ist die Suche zugeklappt, sieht man am Knopf trotzdem, wonach gefiltert ist
    const sucht = this.suche.value.trim();
    this.ordnungKnopf.textContent = `${text('arbeitOrdnung')}: ${sucht ? `„${sucht}“` : text(`ordnung${this.ordnung}`).replace(': ', ', ')}`;
    this.ordnungKnopf.classList.toggle('sucht', !!sucht);
    for (const k of this.ordnungListe.querySelectorAll('button')) k.setAttribute('aria-pressed', String(k.dataset.ordnung === this.ordnung));
    // Ideen stehen im eigenen Fenster. Ohne sie gibt es nichts andersherum zu ordnen
    this.ordnungListe.querySelector<HTMLElement>('[data-ordnung=artab]')!.hidden = !alle.some((p) => p.art === 'idee');
    liste.replaceChildren();
    if (!passende.length) liste.append(el('li', 'ohne', 'arbeitOhneTreffer'));
    const { frei, gruppen } = gruppiere(passende, this.ordnung);
    liste.append(...frei.map((p) => this.punktzeile(p)));
    for (const g of gruppen) {
      const z = el('li', `gruppe ${g.art === 'idee' ? 'idee' : 'fortschritt'}`), d = el('details'), s = el('summary'), titel = el('strong', '', g.art === 'idee' ? 'arbeitIdeen' : 'arbeitFortschritt'), worte = el('span', 'stichworte'), innen = el('ul');
      titel.textContent += ` (${g.punkte.length})`;
      worte.textContent = g.punkte.map((p) => stichwort(p[einstellungen.sprache])).join(' · ');
      // Wer sucht, will die Treffer sehen
      d.open = !!sucht || this.gruppeOffen.has(g.art);
      d.addEventListener('toggle', () => { if (this.suche.value.trim()) return; if (d.open) this.gruppeOffen.add(g.art); else this.gruppeOffen.delete(g.art); });
      innen.append(...g.punkte.map((p) => this.punktzeile(p)));
      s.append(titel, worte); d.append(s, innen); z.append(d); liste.append(z);
    }
  }

  private readonly gruppeOffen = new Set<string>();
  /** Ein einzelner Punkt, eingeklappt eine Zeile, angetippt die Langform. */
  private punktzeile(p: Arbeitspunkt): HTMLElement {
    const [art, klasse]: [TextSchluessel, string] = p.art === 'idee' ? ['arbeitIdee', 'idee'] : ['arbeitFortschritt', 'fortschritt'], z = el('li', klasse), schild = el('span', 'schild'), kurz = p[einstellungen.sprache], lang = einstellungen.sprache === 'de' ? p.mehrDe : p.mehrEn;
    // Das Schild sitzt an der Stelle des Aufzählungspunkts, das ganze Wort steht erst ausgeklappt da
    schild.textContent = text(art).charAt(0); schild.title = text(art); schild.setAttribute('role', 'img'); schild.setAttribute('aria-label', text(art));
    if (lang) {
      const d = el('details'), s = el('summary'), t = el('p');
      s.textContent = kurz; t.textContent = lang; d.open = this.ausgeklappt.has(p.de);
      d.addEventListener('toggle', () => { if (d.open) this.ausgeklappt.add(p.de); else this.ausgeklappt.delete(p.de); });
      if (p.dauer) { s.append(' ', this.uhr(el('span', `restzeit${p.dauer.seit ? ' an' : ''}`), p.dauer, false)); d.append(s, el('p', 'artwort', art), this.uhr(el('p', 'zeitsatz'), p.dauer, true), t); } else d.append(s, el('p', 'artwort', art), t);
      if (p.blatt) t.after(this.blatt(p.blatt));
      if (this.stand?.clan?.chef) {
        const h = knopf('hefter', p.fest ? 'arbeitLoesen' : 'arbeitHeften', () => void this.tu({ tat: 'hefte', punkt: p.de, an: !p.fest }));
        // Nur das Zeichen ist zu sehen, der Name steht für Vorleser und beim Zeigen da
        h.title = h.ariaLabel = text(p.fest ? 'arbeitLoesen' : 'arbeitHeften'); h.replaceChildren(nadel()); h.setAttribute('aria-pressed', String(!!p.fest));
        d.append(h);
      }
      if (p.fest) { const n = nadel(); n.setAttribute('class', 'nadel fest'); s.prepend(n); }
      z.append(d);
    } else { z.textContent = kurz; if (p.dauer) z.append(' ', this.uhr(el('span', `restzeit${p.dauer.seit ? ' an' : ''}`), p.dauer, false)); }
    z.prepend(schild);
    return z;
  }

  private uebersicht(): HTMLElement[] {
    const c = this.stand!.clan!, titel = schreibeName(el('h3'), c.name, c, true), spalten = el('div', 'spalten'), links = el('section', 'leute'), rechts = el('section');
    const frage = (s: TextSchluessel, name: string, t: ClanTat) => { if (confirm(einsetzen(text(s), name))) void this.tu(t); };
    for (const m of c.leute) {
      const z = el('div', `freund ${m.da ? 'da' : 'weg'}${c.chef && !m.chef ? ' viele' : ''}`), wer = el('span', 'wer');
      const lage = el('small'), wann = el('span', '', m.da ? 'freundDa' : 'freundWeg');
      if (!m.da && m.zuletzt) { delete wann.dataset.text; zeigeZuletzt(wann, m.zuletzt); }
      if (m.chef) lage.append(el('span', '', 'clanChef'), ', ');
      lage.append(wann);
      wer.classList.add('mitBild');
      wer.append(kopfbild(m.bild), schreibeName(el('span', 'name'), m.name), lage);
      z.append(wer, ...this.freundKnopf(m.name));
      if (c.chef && !m.chef) z.append(knopf('', 'clanBefoerdern', () => frage('clanFrageChef', m.name, { tat: 'chef', name: m.name })), knopf('', 'entfernen', () => frage('clanFrageRaus', m.name, { tat: 'raus', name: m.name })));
      links.append(z);
    }
    for (const n of c.geladen) {
      const z = el('div', 'freund weg'), wer = el('span', 'wer');
      wer.append(schreibeName(el('span', 'name'), n), el('small', '', 'eingeladen'));
      z.append(wer, ...this.freundKnopf(n));
      if (c.chef) z.append(knopf('', 'entfernen', () => void this.tu({ tat: 'ladeNicht', name: n })));
      links.append(z);
    }
    if (c.chef) {
      const f = el('form', 'neuerFreund');
      this.name.placeholder = text('freundName');
      f.append(this.name, el('button', '', 'einladen'));
      f.addEventListener('submit', (e) => { e.preventDefault(); if (this.name.value.trim()) void this.tu({ tat: 'lade', name: this.name.value }); });
      links.append(f);
    }
    const klein = el('div', 'klein');
    if (c.chef) klein.append(knopf('', 'clanBearbeiten', () => { this.bearbeitet = true; this.male(); }));
    klein.append(knopf('', 'clanVerlassen', () => frage(c.leute.length > 1 ? 'clanFrageWeg' : 'clanFrageEnde', c.name, { tat: 'verlassen' })));
    links.append(this.meldung, klein);
    rechts.append(this.chat.el);
    spalten.append(links, rechts);
    try { if (istTeam(c.name)) localStorage.setItem(TEAM, '1'); else localStorage.removeItem(TEAM); } catch { /* egal */ }
    if (istTeam(c.name)) {
      // Im selben Fenster, sonst fehlt in der App die Anmeldung
      const w = el('div', 'editoren');
      w.append(knopf('', 'wunschliste', () => this.wunschliste.oeffne()), knopf('', 'ideen', () => this.ideen.oeffne()), knopf('', 'anleitungen', () => this.oeffneAnleitungen()), knopf('', 'arenaEditor', () => { location.href = 'arena.html'; }), knopf('', 'rueckblick', () => { location.href = 'arena.html?rueckblick'; }), knopf('', 'figurenEditor', () => { location.href = 'diashow.html'; }), knopf('', 'klangEditor', () => { location.href = 'klang.html'; }), knopf('', 'gesichtEditor', () => { location.href = 'gesicht.html'; }), knopf('', 'musikEditor', () => { location.href = 'musik.html'; }));
      titel.append(w);
      return [titel, ...this.arbeit(), spalten];
    }
    return [titel, spalten];
  }
}
