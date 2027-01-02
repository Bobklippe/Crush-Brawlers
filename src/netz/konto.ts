import type { Anleitung, Arbeitspunkt, Jetzt } from '../arbeitsliste';
import type { Wahl } from '../einstellungen';
import type { Kuerzel } from '../namen';
import type { EigenerSkin } from '../skins';
import { SERVER } from './adresse';

export interface Wert { punkte: number; siege: number; niederlagen: number }
/** Womit sich ein Spieler zeigt, unabhängig davon, wen er gerade spielt. */
export interface Spielerbild { figur: Wahl; kleid: number }
export interface Profil { name: string; bild: Spielerbild; werte: Record<Wahl, Wert>; platz: number; /** Durchschnitt aller gespielten Figuren. */ schnitt: number; clan: Kuerzel | null; /** Vorher geht Umbenennen nicht. 0 heißt: jederzeit. */ umbenennenAb: number; }
export interface ClanLadung extends Kuerzel { id: string; name: string; von: string }
export interface ClanZeile { nr: number; name: string; text: string; zeit: number }
export interface ClanStand {
  clan: (Kuerzel & { name: string; chef: boolean; leute: { name: string; bild: Spielerbild; chef: boolean; da: boolean; /** Wann zuletzt online, 0 oder nichts: unbekannt oder gerade da. */ zuletzt?: number }[]; geladen: string[] }) | null;
  ladungen: ClanLadung[]; chat: ClanZeile[];
  /** Woran gerade gearbeitet wird, nur für das Team. Ein älterer Server schickt es nicht. */
  arbeit?: { punkte: Arbeitspunkt[]; zeit: number; jetzt?: Jetzt | null; anleitungen?: Anleitung[] } | null;
}
export type ClanTat = ({ tat: 'neu' | 'aendere'; name: string } & Kuerzel) | { tat: 'ja' | 'nein'; id: string } | { tat: 'verlassen' } | { tat: 'hefte'; punkt: string; an: boolean } | { tat: 'lade' | 'ladeNicht' | 'raus' | 'chef'; name: string };
export interface Zeile { name: string; clan: Kuerzel | null; figur: Wahl; /** Nur in der Liste über alle Figuren. */ bild?: Spielerbild; punkte: number; siege: number; niederlagen: number }
/** Gründe, aus denen der Server ablehnt. `netz` heißt: nicht erreichbar. */
export type Grund = 'eingabe' | 'name' | 'gesperrt' | 'mail' | 'passwort' | 'vergeben' | 'konto' | 'falsch' | 'zuoft' | 'abgemeldet' | 'netz' | 'zufrueh' | 'kuerzel' | 'clanVergeben' | 'kuerzelVergeben' | 'schonClan' | 'schonDrin' | 'clanVoll' | 'unbekannt' | 'nurTeam' | 'nurChef' | 'veraltet' | 'leer';
/** Ein Wunsch in der gemeinsamen Liste des Teams. `frei` ist der Zeitpunkt der Freigabe oder 0, `hand` wer ihn für den anderen geändert hat. */
export type WunschArt = 'allgemein' | 'arena' | 'figur' | 'skin' | 'klang' | 'idee';
export interface TeamWunsch { nr: number; art: WunschArt; name: string; mein: boolean; text: string; /** Nur bei Ideen von Claude, sie gibt es in beiden Sprachen. */ en?: string; bild: string; zeit: number; fassung: number; frei: number; hand: string; /** Claudes Meldungen, die neueste zuletzt, und wann der Wunsch erledigt war (0: noch nicht). Ein älterer Server schickt beides nicht. */ antworten?: { de: string; en: string; zeit: number }[]; fertig?: number; /** Claudes Kurzfassung, je Sprache `Stichwort|Zusammenfassung`. */ kurz?: { de: string; en: string } | null }
export interface WunschStand { chef: boolean; wuensche: TeamWunsch[] }
export type WunschTat = { tat: 'aendere' | 'frei'; nr: number; fassung: number; text: string; zeile?: string } | { tat: 'weg'; nr: number; fassung: number } | { tat: 'fertig' | 'offen'; nr: number } | { tat: 'freiAlle'; alle: { nr: number; fassung: number; text: string }[] };
/** Was im Musik-Editor entsteht, mit gemeinsamem Ablauf: ganzes Lied oder Wunsch zu einer Stelle. Der Server dazu steht in `server/eingang.js`. */
export type Werkstand = 'entwurf' | 'chef' | 'zurueck' | 'claude' | 'fertig';
export interface Werk { id: number; art: 'lied' | 'stelle'; eltern: number; ort: string; name: string; von: string; mein: boolean; text: string; stand: Werkstand; grund: string; fassung: number; zeit: number; /** Kann der Chef das Abschicken noch zurücknehmen? */ doch: boolean }
export interface Werkliste { chef: boolean; id?: number; werke: Werk[] }
export type Werktat = { tat: 'lege'; id?: number; fassung?: number; art: Werk['art']; eltern?: number; ort: string; name: string; text: string; daten: string; stand: 'entwurf' | 'chef' } | { tat: 'weg' | 'vorlegen' | 'fertig'; id: number } | { tat: 'zurueck'; id: number; grund: string } | { tat: 'claude' | 'doch'; ids: number[] };
/** Ein gespeicherter Kopf aus dem Gesichtseditor. Alle im Clan sehen ihn, der Server dazu steht in `server/koepfe.js`. */
export interface Kopfwerk { id: number; figur: string; name: string; von: string; mein: boolean; fassung: number; zeit: number; daten: string; /** Diese Fassung gilt gerade im Spiel, 0: keine. */ spiel: number }
export interface Kopfliste { chef: boolean; id?: number; koepfe: Kopfwerk[] }
export type Kopftat = { tat: 'lege'; id?: number; fassung?: number; figur: string; name: string; daten: string } | { tat: 'weg'; id: number } | { tat: 'spiel'; id: number; fassung: number } | { tat: 'alt'; figur: string };
export class Ablehnung extends Error { constructor(readonly grund: Grund) { super(grund); } }

const SCHLUESSEL = 'crush-brawlers-konto';
const bytes = (t: string) => new TextEncoder().encode(t);
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

/** Weder Adresse noch Passwort verlassen das Gerät, nur diese daraus berechneten Werte. */
async function pruefwerte(mail: string, passwort: string): Promise<{ mail: string; geheim: string }> {
  const m = mail.trim().toLowerCase(), roh = await crypto.subtle.importKey('raw', bytes(passwort.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  return {
    mail: hex(await crypto.subtle.digest('SHA-256', bytes(`crush-brawlers mail ${m}`))),
    geheim: hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(`crush-brawlers ${m}`), iterations: 600_000 }, roh, 256)),
  };
}

/** Das Spielerkonto auf diesem Gerät. */
class Konto {
  profil: Profil | null = null;
  zeichen = '';
  private mail = '';

  constructor() {
    try {
      const r = JSON.parse(localStorage.getItem(SCHLUESSEL) ?? '{}') as { zeichen?: unknown; mail?: unknown };
      if (typeof r.zeichen === 'string') this.zeichen = r.zeichen;
      if (typeof r.mail === 'string') this.mail = r.mail;
    } catch { /* kein Speicher: nur bis zum Schließen angemeldet */ }
  }
  get angemeldet(): boolean { return this.zeichen !== ''; }
  /** Unterscheidet auf einem gemeinsam benutzten Gerät, wem ein Skin gehört. Leer heißt: niemand angemeldet. */
  get kennung(): string { if (!this.angemeldet) return ''; let h = 2166136261; for (const c of this.mail) h = Math.imul(h ^ c.codePointAt(0)!, 16777619); return (h >>> 0).toString(36); }

  private async ruf<T>(weg: string, k: object | Blob = {}, frist = 12_000): Promise<T> {
    let r: Response;
    try {
      r = await fetch(`${SERVER.replace(/^ws/, 'http')}/konto/${weg}`, { method: 'POST', headers: { Authorization: `Bearer ${this.zeichen}` }, body: k instanceof Blob ? k : JSON.stringify(k), signal: AbortSignal.timeout(frist) });
    } catch { throw new Ablehnung('netz'); }
    const daten = await r.json().catch(() => ({})) as T & { fehler?: Grund };
    if (r.ok) return daten;
    if (r.status === 401) this.merke('', '');
    throw new Ablehnung(daten.fehler ?? 'netz');
  }
  private merke(zeichen: string, mail: string): void {
    this.zeichen = zeichen;
    this.mail = mail;
    if (!zeichen) this.profil = null;
    try { if (zeichen) localStorage.setItem(SCHLUESSEL, JSON.stringify({ zeichen, mail })); else localStorage.removeItem(SCHLUESSEL); } catch { /* siehe oben */ }
  }

  async anmelden(mail: string, passwort: string, name?: string, bild?: Spielerbild): Promise<void> {
    const w = await pruefwerte(mail, passwort);
    const r = await this.ruf<Profil & { zeichen: string }>(name === undefined ? 'an' : 'neu', { ...w, name, bild });
    this.merke(r.zeichen, mail.trim().toLowerCase());
    this.profil = r;
  }
  async lade(): Promise<void> { if (this.angemeldet) this.profil = await this.ruf<Profil>('ich'); }
  async abmelden(): Promise<void> { await this.ruf('ab').catch(() => undefined); this.merke('', ''); }
  async loesche(passwort: string): Promise<void> { await this.ruf('weg', { geheim: (await pruefwerte(this.mail, passwort)).geheim }); this.merke('', ''); }
  async nenneUm(name: string): Promise<void> { this.profil = await this.ruf<Profil>('name', { name }); }
  async setzeBild(b: Spielerbild): Promise<void> { this.profil = await this.ruf<Profil>('bild', b); }
  /** Legt einen Wunsch aus einem Editor in die Wunschliste. Geht nur für das Team. */
  async schicke(text: string, art?: WunschArt): Promise<void> { await this.ruf('post', { text, art }); }
  /** Schreibt eine Aufnahme auf. Geht nur für das Team. */
  /** Ist heute noch etwas vom Kontingent übrig? Sonst schreibt der Browser mit. */
  async diktatFrei(): Promise<void> { await this.ruf('diktat', {}, 5000); }
  async diktat(wav: Blob, sprache: 'de' | 'en'): Promise<string> { return (await this.ruf<{ text: string }>(`diktat?s=${sprache}`, wav, 60_000)).text; }
  /** Legt ein Bild, einen Ton oder einen Kampf für einen Wunsch ab und gibt die Nummer zurück. Geht nur für das Team. */
  async schickeAnhang(art: 'bild' | 'ton' | 'kampf', b: Blob): Promise<number> { return (await this.ruf<{ nr: number }>(`w${art}`, b, 60_000)).nr; }
  /** Klänge, die nach Wünschen des Teams für diese Figur entstanden sind. */
  async fassungen(figur: string): Promise<{ nr: number; b: string; n: string; post: number }[]> { return (await this.ruf<{ fassungen: { nr: number; b: string; n: string; post: number }[] }>('klang', { figur })).fassungen; }
  async holeAnhang(art: 'bild' | 'ton' | 'kampf', nr: number): Promise<Blob> {
    const { daten } = await this.ruf<{ daten: string }>(`w${art}`, { nr }, 30_000);
    return new Blob([Uint8Array.from(atob(daten), (c) => c.charCodeAt(0))], { type: { bild: 'image/jpeg', ton: 'audio/wav', kampf: 'application/gzip' }[art] });
  }
  /** Eigene Skins im Konto: was fehlt hier, was fehlt dort? Siehe `skins.ts`. */
  skinstand(stand: [string, number][]): Promise<{ neu: EigenerSkin[]; weg: [string, number][]; mehr: boolean; fehlt: string[] }> { return this.ruf('skins', { stand }, 30_000); }
  async legeSkin(skin: EigenerSkin): Promise<void> { await this.ruf('skin', { skin }, 30_000); }
  /** Die Wunschliste des Teams. Ohne `t` nur nachsehen. */
  wuensche(t?: WunschTat): Promise<WunschStand> { return this.ruf('wunsch', t); }
  werke(t?: Werktat): Promise<Werkliste> { return this.ruf('werk', t); }
  /** Die Köpfe aus dem Gesichtseditor, die im Spiel gelten. Geht ohne Anmeldung. */
  spielkoepfe(): Promise<Record<string, unknown>> { return this.ruf('koepfe', {}, 6000); }
  /** Gespeicherte Köpfe des Clans. Ohne `t` nur nachsehen. */
  koepfe(t?: Kopftat): Promise<Kopfliste> { return this.ruf('kopf', t); }
  holeKopf(id: number, fassung: number): Promise<{ daten: string }> { return this.ruf('kopf', { tat: 'hole', id, fassung }); }
  holeWerk(id: number, fassung?: number): Promise<{ text: string; daten: string; fassung: number; fassungen: { nr: number; von: string; zeit: number }[] }> { return this.ruf('werk', { tat: 'hole', id, ...(fassung ? { fassung } : {}) }); }
  /** Ohne `t` nur nachsehen. */
  /** Volle Adresse einer PDF auf dem Team-Server. */
  blatt(pfad: string): string { return `${SERVER.replace(/^ws/, 'http')}/${pfad}`; }
  clan(t?: ClanTat): Promise<ClanStand> { return this.ruf('clan', t); }
  liste(figur: Wahl | 'alle'): Promise<{ zeilen: Zeile[]; spieler: number }> { return this.ruf('liste', { figur }); }
  suche(figur: Wahl, fassung: string, ende = false): Promise<{ raum?: string; suchen?: number }> { return this.ruf('suche', { figur, fassung, ende }); }
}
export const konto = new Konto();
