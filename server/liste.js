// Konten und Rangliste. Von der E-Mail-Adresse kommt nur ein Prüfwert an, vom Passwort nur ein daraus berechneter Schlüssel.
import { DurableObject } from 'cloudflare:workers';
import { eingang, erledigt, loescheWerke, stelleZu, TAFELN, werktexte } from './eingang.js';
import { koepfe, KOPFTAFELN, loescheKoepfe, spielkoepfe } from './koepfe.js';
import { melde, pruefeAbo } from './push.js';
import { pruefeText } from './filter.js';
import { gleichform, istFirma, istGesperrt, pruefeKuerzel, pruefeName, schlicht, START, werte } from './wertung.js';
/** Pfad einer PDF, wie ihn `legeBlatt` vergibt. */
const BLATT = /^blatt\/[A-Za-z0-9_-]{12,64}\/[\w-]{3,60}\.pdf$/;

/** Verfasser der Ideen, die Claude selbst einträgt. Kennungen von Spielern sind nie so kurz. */
const CLAUDE = 'claude';
const FIGUREN = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'];
const TAG = 86_400_000;
/** So lange muss man nach einem neuen Namen warten. In der Testphase gar nicht. Bevor Fremde mitspielen: 30 * TAG. */
const NAMENSPERRE = 0;
/** Kostenlose Sekunden zum Diktieren je Tag (Weltzeit). Cloudflare gibt für das ganze Spiel gut 210 Minuten. Ein gemeinsamer Topf, wer zuerst kommt, mahlt zuerst (Wunsch des Nutzers). */
const DIKTAT_ALLE = 195 * 60;
/** Designs je Figur, wie `KLEIDER` in `src/farben.ts`. */
const KLEIDER = 8;
/** Spielerbild als Text für die Datenbank, zum Beispiel „onno 3“. */
const pruefeBild = (b) => (FIGUREN.includes(b?.figur) && Number.isInteger(b.kleid) && b.kleid >= 0 && b.kleid < KLEIDER ? `${b.figur} ${b.kleid}` : null);
/** So viele Farben und Schriften gibt es für Kürzel, siehe `src/namen.ts`. */
const FARBEN = 12, SCHRIFTEN = 6, CLANGROESSE = 50;
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const summe = async (t) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const zufall = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const istHex = (s) => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const gleich = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length); return d === 0; };
/** Anhänge zu Wünschen. `anfang`: erste Bytes der Datei, `steht`: Kommt die Nummer in einem Wunsch vor? */
const ANHANG = {
  bild: { tafel: 'wunschbild', groesst: 400_000, anfang: [0xff, 0xd8, 0xff], steht: (t, nr) => t.includes(`[Bild ${nr}]`) },
  ton: { tafel: 'wunschton', groesst: 1_300_000, anfang: [0x52, 0x49, 0x46, 0x46], steht: (t, nr) => new RegExp(`"t":${nr}[,}]`).test(t) },
  // Gepackter Kampf aus dem Rückblick, siehe src/mitschnitt.ts
  kampf: { tafel: 'wunschkampf', groesst: 300_000, anfang: [0x1f, 0x8b], steht: (t, nr) => new RegExp(`"r":${nr}[,}]`).test(t) },
};
const fehler = (grund, status = 400) => ({ status, daten: { fehler: grund } });

const SCHNITT = 'CAST(ROUND(AVG(punkte)) AS INTEGER)';

export class Liste extends DurableObject {
  constructor(ctx, umgebung) {
    super(ctx, umgebung);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS spieler (id TEXT PRIMARY KEY, mail TEXT UNIQUE NOT NULL, name TEXT NOT NULL, form TEXT UNIQUE NOT NULL, salz TEXT NOT NULL, schluessel TEXT NOT NULL, seit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS sitzung (zeichen TEXT PRIMARY KEY, wer TEXT NOT NULL, bis INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS wert (wer TEXT NOT NULL, figur TEXT NOT NULL, punkte INTEGER NOT NULL, siege INTEGER NOT NULL, niederlagen INTEGER NOT NULL, PRIMARY KEY (wer, figur));
      CREATE INDEX IF NOT EXISTS nachPunkten ON wert (punkte DESC);
      CREATE TABLE IF NOT EXISTS duell (paar TEXT NOT NULL, tag INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (paar, tag));
      CREATE TABLE IF NOT EXISTS versuch (was TEXT PRIMARY KEY, n INTEGER NOT NULL, bis INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS suche (wer TEXT PRIMARY KEY, punkte INTEGER NOT NULL, fassung TEXT NOT NULL, seit INTEGER NOT NULL, zuletzt INTEGER NOT NULL, raum TEXT);
      CREATE TABLE IF NOT EXISTS freund (a TEXT NOT NULL, b TEXT NOT NULL, ja INTEGER NOT NULL, PRIMARY KEY (a, b));
      CREATE INDEX IF NOT EXISTS freundB ON freund (b);
      CREATE TABLE IF NOT EXISTS einladung (an TEXT NOT NULL, von TEXT NOT NULL, raum TEXT NOT NULL, bis INTEGER NOT NULL, PRIMARY KEY (an, raum));
      CREATE TABLE IF NOT EXISTS abo (url TEXT PRIMARY KEY, wer TEXT NOT NULL, sitzung TEXT NOT NULL, p256dh TEXT NOT NULL, auth TEXT NOT NULL, sprache TEXT NOT NULL, seit INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS aboWer ON abo (wer);
    `);
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS kampf (nr INTEGER PRIMARY KEY AUTOINCREMENT, woche INTEGER NOT NULL, karte TEXT NOT NULL, dauer INTEGER NOT NULL, abbruch INTEGER NOT NULL, wer TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS umbau (n INTEGER PRIMARY KEY);
      CREATE TABLE IF NOT EXISTS skin (wer TEXT NOT NULL, id TEXT NOT NULL, figur TEXT NOT NULL, zeit INTEGER NOT NULL, daten TEXT NOT NULL, PRIMARY KEY (wer, id));
      CREATE TABLE IF NOT EXISTS clan (id TEXT PRIMARY KEY, name TEXT NOT NULL, form TEXT UNIQUE NOT NULL, kuerzel TEXT NOT NULL, kform TEXT UNIQUE NOT NULL, farbe INTEGER NOT NULL, schrift INTEGER NOT NULL, chef TEXT NOT NULL, stand INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS mitglied (wer TEXT PRIMARY KEY, clan TEXT NOT NULL, seit INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS mitgliedClan ON mitglied (clan);
      CREATE TABLE IF NOT EXISTS clanladung (an TEXT NOT NULL, clan TEXT NOT NULL, von TEXT NOT NULL, PRIMARY KEY (an, clan));
      CREATE TABLE IF NOT EXISTS clanchat (nr INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, text TEXT NOT NULL, zeit INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS chatClan ON clanchat (clan, nr);
      CREATE TABLE IF NOT EXISTS post (nr INTEGER PRIMARY KEY AUTOINCREMENT, wer TEXT NOT NULL, name TEXT NOT NULL, text TEXT NOT NULL, zeit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS wunschbild (nr INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, daten BLOB NOT NULL, zeit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS wunschkampf (nr INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, daten BLOB NOT NULL, zeit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS wunschton (nr INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, daten BLOB NOT NULL, zeit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS blatt (id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, daten BLOB NOT NULL, zeit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS arbeit (nr INTEGER PRIMARY KEY, punkte TEXT NOT NULL, zeit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS fassung (ton INTEGER PRIMARY KEY, clan TEXT NOT NULL, figur TEXT NOT NULL, zug TEXT NOT NULL, name TEXT NOT NULL, post INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS wunsch (nr INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, text TEXT NOT NULL, bild TEXT NOT NULL, zeit INTEGER NOT NULL, fassung INTEGER NOT NULL DEFAULT 0, frei INTEGER NOT NULL DEFAULT 0, hand TEXT NOT NULL DEFAULT '');
      ${TAFELN}
      ${KOPFTAFELN}
    `);
    // Umbau 1: Namen dürfen Sonderzeichen haben und einmal im Monat geändert werden
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 1')) ctx.storage.transactionSync(() => {
      this.sql.exec("ALTER TABLE spieler ADD COLUMN umbenannt INTEGER NOT NULL DEFAULT 0");
      this.sql.exec("ALTER TABLE spieler ADD COLUMN schlicht TEXT NOT NULL DEFAULT ''");
      for (const s of this.sql.exec('SELECT id, name FROM spieler').toArray()) this.sql.exec('UPDATE spieler SET form = ?, schlicht = ? WHERE id = ?', gleichform(s.name), schlicht(s.name), s.id);
      this.sql.exec('CREATE INDEX nachSchlicht ON spieler (schlicht)');
      this.sql.exec('INSERT INTO umbau VALUES (1)');
    });
    // Umbau 2: Jeder hat ein Spielerbild. Leer heißt: noch keins ausgesucht
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 2')) ctx.storage.transactionSync(() => {
      this.sql.exec("ALTER TABLE spieler ADD COLUMN bild TEXT NOT NULL DEFAULT ''");
      this.sql.exec('INSERT INTO umbau VALUES (2)');
    });
    // Umbau 3: Wünsche sind nach allgemein, Arena und Figur sortiert
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 3')) ctx.storage.transactionSync(() => {
      this.sql.exec("ALTER TABLE wunsch ADD COLUMN art TEXT NOT NULL DEFAULT 'figur'");
      this.sql.exec("UPDATE wunsch SET art = 'arena' WHERE bild != ''");
      this.sql.exec('INSERT INTO umbau VALUES (3)');
    });
    // Umbau 4: Unter jedem freigegebenen Wunsch steht Claudes Antwort. `post` verbindet ihn mit dem Briefkasten, bei älteren verrät es der gemeinsame Zeitpunkt
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 4')) ctx.storage.transactionSync(() => {
      this.sql.exec('ALTER TABLE wunsch ADD COLUMN post INTEGER NOT NULL DEFAULT 0');
      this.sql.exec("ALTER TABLE wunsch ADD COLUMN antwort TEXT NOT NULL DEFAULT ''");
      this.sql.exec('UPDATE wunsch SET post = COALESCE((SELECT MAX(p.nr) FROM post p WHERE p.wer = wunsch.wer AND p.zeit = wunsch.frei), 0) WHERE frei > 0');
      this.sql.exec('INSERT INTO umbau VALUES (4)');
    });
    // Umbau 5: `antwort` ist eine Liste von Meldungen, `fertig` der Zeitpunkt, zu dem der Wunsch als erledigt markiert wurde
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 5')) ctx.storage.transactionSync(() => {
      this.sql.exec('ALTER TABLE wunsch ADD COLUMN fertig INTEGER NOT NULL DEFAULT 0');
      this.sql.exec("UPDATE wunsch SET antwort = '[' || antwort || ']' WHERE antwort != ''");
      this.sql.exec('INSERT INTO umbau VALUES (5)');
    });
    // Umbau 6: Kurzfassung für die eingeklappte Zeile, je Sprache `Stichwort|Zusammenfassung`
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 6')) ctx.storage.transactionSync(() => {
      this.sql.exec("ALTER TABLE wunsch ADD COLUMN kurz TEXT NOT NULL DEFAULT ''");
      this.sql.exec('INSERT INTO umbau VALUES (6)');
    });
    // Umbau 7: Ideen, die Claude einträgt (`wer` ist CLAUDE), gibt es auch auf Englisch
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 7')) ctx.storage.transactionSync(() => {
      this.sql.exec("ALTER TABLE wunsch ADD COLUMN en TEXT NOT NULL DEFAULT ''");
      this.sql.exec('INSERT INTO umbau VALUES (7)');
    });
    // Umbau 8: Wann jemand zuletzt online war. 0 heißt: seitdem noch nicht da gewesen
    if (!this.eine('SELECT 1 AS da FROM umbau WHERE n = 8')) ctx.storage.transactionSync(() => {
      this.sql.exec('ALTER TABLE spieler ADD COLUMN zuletzt INTEGER NOT NULL DEFAULT 0');
      this.sql.exec('INSERT INTO umbau VALUES (8)');
    });
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('?', '!'));
  }

  eine(sql, ...w) { return this.sql.exec(sql, ...w).toArray()[0]; }

  /** Bremst Durchprobieren. Gibt false zurück, wenn es zu viel war. */
  darf(was, hoechstens, dauer) {
    const jetzt = Date.now();
    this.sql.exec('DELETE FROM versuch WHERE bis < ?', jetzt);
    this.sql.exec('INSERT INTO versuch VALUES (?, 1, ?) ON CONFLICT (was) DO UPDATE SET n = n + 1', was, jetzt + dauer);
    return this.eine('SELECT n FROM versuch WHERE was = ?', was).n <= hoechstens;
  }

  async sitzung(wer) {
    const zeichen = zufall(32), jetzt = Date.now();
    this.sql.exec('DELETE FROM sitzung WHERE bis < ?', jetzt);
    this.sql.exec('INSERT INTO sitzung VALUES (?, ?, ?)', await summe(zeichen), wer, jetzt + 180 * TAG);
    return zeichen;
  }
  async wer(zeichen) {
    if (!istHex(zeichen)) return null;
    return this.eine('SELECT s.id, s.name, s.umbenannt FROM sitzung t JOIN spieler s ON s.id = t.wer WHERE t.zeichen = ? AND t.bis > ?', await summe(zeichen), Date.now()) ?? null;
  }

  werteVon(wer) {
    return Object.fromEntries(FIGUREN.map((f) => [f, this.eine('SELECT punkte, siege, niederlagen FROM wert WHERE wer = ? AND figur = ?', wer, f) ?? { punkte: START, siege: 0, niederlagen: 0 }]));
  }
  /** Das Spielerbild. Wer noch keins gewählt hat, zeigt seine stärkste Figur. */
  bildVon(wer) {
    const [figur, kleid] = (this.eine('SELECT bild FROM spieler WHERE id = ?', wer)?.bild || '').split(' ');
    if (figur) return { figur, kleid: Number(kleid) };
    return { figur: this.eine('SELECT figur FROM wert WHERE wer = ? ORDER BY punkte DESC LIMIT 1', wer)?.figur ?? 'tilda', kleid: 0 };
  }
  profil(s) {
    const w = this.werteVon(s.id), gespielt = FIGUREN.filter((f) => w[f].siege + w[f].niederlagen > 0);
    // Gesamtwertung: Durchschnitt aller Figuren, mit denen schon gewertet gekämpft wurde
    const schnitt = gespielt.length ? this.eine(`SELECT ${SCHNITT} AS p FROM wert WHERE wer = ?`, s.id).p : 0;
    const platz = schnitt ? this.eine(`SELECT COUNT(*) AS n FROM (SELECT ${SCHNITT} AS p FROM wert GROUP BY wer) WHERE p > ?`, schnitt).n + 1 : 0;
    return { name: s.name, bild: this.bildVon(s.id), werte: w, platz, schnitt, clan: this.clanVon(s.id), umbenennenAb: this.namensperre(s) };
  }

  /** Alle Anfragen außer den Räumen. */
  async anfrage(weg, k, zeichen, netz) {
    if (weg === 'liste') return { status: 200, daten: this.liste(k.figur) };
    if (weg === 'koepfe') return { status: 200, daten: spielkoepfe(this) };
    if (weg === 'neu') return this.neu(k, netz);
    if (weg === 'an') return this.an(k, netz);
    const ich = await this.wer(zeichen);
    if (!ich) return fehler('abgemeldet', 401);
    if (weg === 'ich') return { status: 200, daten: this.profil(ich) };
    if (weg === 'ab') { const s = await summe(zeichen); this.sql.exec('DELETE FROM sitzung WHERE zeichen = ?', s); this.sql.exec('DELETE FROM abo WHERE sitzung = ?', s); return { status: 200, daten: {} }; }
    if (weg === 'weg') return this.loesche(ich, k, netz);
    if (weg === 'name') return this.nenneUm(ich, k);
    if (weg === 'bild') return this.setzeBild(ich, k);
    if (weg === 'clan') return this.clan(ich, k);
    if (weg === 'post') return this.wirfEin(ich, k);
    if (weg === 'wunsch') return this.wunsch(ich, k);
    if (weg === 'wbild') return this.zeigAnhang('bild', ich, k);
    if (weg === 'wton') return this.zeigAnhang('ton', ich, k);
    if (weg === 'wkampf') return this.zeigAnhang('kampf', ich, k);
    if (weg === 'werk') return eingang(this, ich, k);
    if (weg === 'kopf') return koepfe(this, ich, k);
    if (weg === 'klang') return this.fassungen(ich, k);
    if (weg === 'skins') return this.skinstand(ich, k);
    if (weg === 'skin') return this.legeSkin(ich, k.skin);
    if (weg === 'suche') return { status: 200, daten: this.suche(ich, k) };
    return fehler('unbekannt', 404);
  }

  /**
   * Eigene Skins liegen auch im Konto. Das Gerät schickt, was es hat (`stand`: Nummer und Zeit), und erfährt, was ihm fehlt und was es
   * hochladen soll. Die neuere Fassung gilt. Gelöschte bleiben als leere Zeile stehen, sonst brächte ein anderes Gerät sie zurück.
   */
  skinstand(ich, k) {
    if (!this.darf(`skins ${ich.id}`, 200, 600_000)) return fehler('zuoft', 429);
    const hier = new Map((Array.isArray(k.stand) ? k.stand : []).filter((s) => Array.isArray(s) && typeof s[0] === 'string' && Number.isSafeInteger(s[1])).slice(0, 2000));
    const da = new Map(), holen = [], weg = [];
    let lang = 0, mehr = false;
    for (const r of this.sql.exec('SELECT id, zeit, LENGTH(daten) AS lang FROM skin WHERE wer = ? ORDER BY zeit DESC', ich.id).toArray()) {
      da.set(r.id, r.zeit);
      if ((hier.get(r.id) ?? -1) >= r.zeit) continue;
      if (!r.lang) { if (hier.has(r.id)) weg.push([r.id, r.zeit]); }
      else if (lang && lang + r.lang > 1_500_000) mehr = true;
      else { lang += r.lang; holen.push(r.id); }
    }
    const neu = holen.map((id) => JSON.parse(this.eine('SELECT daten FROM skin WHERE wer = ? AND id = ?', ich.id, id).daten));
    return { status: 200, daten: { neu, weg, mehr, fehlt: [...hier].filter(([id, zeit]) => (da.get(id) ?? -1) < zeit).map(([id]) => id) } };
  }
  legeSkin(ich, s) {
    const kurz = (t, n) => typeof t === 'string' && t.length <= n;
    if (!s || !/^[\w-]{1,40}$/.test(s.id) || !FIGUREN.includes(s.figur) || !Number.isSafeInteger(s.zeit) || s.zeit < 0) return fehler('eingabe');
    let daten = '';
    if (!s.weg) {
      if (!kurz(s.name, 200) || !kurz(s.thema, 3000) || !kurz(s.nach, 500) || !/^[A-Za-z0-9_.]{0,2000}$/.test(s.code) || !kurz(s.bild, 200_000) || !/^(data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]*)?$/.test(s.bild)) return fehler('eingabe');
      if (!s.teile || typeof s.teile !== 'object' || Object.entries(s.teile).some(([a, t]) => !/^\w{1,30}$/.test(a) || !kurz(t, 2000))) return fehler('eingabe');
      daten = JSON.stringify({ id: s.id, figur: s.figur, name: s.name, thema: s.thema, nach: s.nach, teile: s.teile, code: s.code, bild: s.bild, zeit: s.zeit });
    }
    if (!this.darf(`skin ${ich.id}`, 400, 600_000)) return fehler('zuoft', 429);
    const alt = this.eine('SELECT zeit FROM skin WHERE wer = ? AND id = ?', ich.id, s.id);
    if (alt && alt.zeit >= s.zeit) return { status: 200, daten: {} };
    // Zehn Plätze je Figur prüft das Gerät. Hier ist Luft, falls zwei Geräte zusammenkommen, die beide schon voll waren
    if (!alt && this.eine("SELECT COUNT(*) AS n FROM skin WHERE wer = ? AND figur = ? AND (daten != '' OR ?)", ich.id, s.figur, s.weg ? 1 : 0).n >= (s.weg ? 1000 : this.imTeam(ich.id) ? 300 : 40)) return fehler('zuoft', 429);
    this.sql.exec('INSERT INTO skin VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (wer, id) DO UPDATE SET zeit = ?4, daten = ?5', ich.id, s.id, s.figur, s.zeit, daten);
    return { status: 200, daten: {} };
  }

  /** Wünsche aus den Editoren kommen erst in die gemeinsame Liste des Teams. In den Briefkasten der Werkstatt (`post`) gelangt nur, was der Clan-Chef freigibt. */
  wirfEin(ich, k) {
    if (!this.imTeam(ich.id)) return fehler('nurTeam', 403);
    const text = typeof k.text === 'string' ? k.text.replace(/[^\P{C}\n]/gu, '').trim() : '';
    if (!text || text.length > 1500) return fehler('eingabe');
    if (!this.darf(`post ${ich.id}`, 20, 600_000)) return fehler('zuoft', 429);
    const clan = this.eine('SELECT clan FROM mitglied WHERE wer = ?', ich.id).clan;
    if (this.eine('SELECT COUNT(*) AS n FROM wunsch WHERE clan = ? AND frei = 0', clan).n >= 200) return fehler('zuoft', 429);
    // Die letzte Zeile eines Arena-Wunsches beschreibt das Bild. Sie bleibt für sich, damit niemand sie beim Ändern beschädigt
    const i = text.lastIndexOf('\n#{'), bild = i > 0 ? text.slice(i + 1) : '';
    const art = bild ? (k.art === 'klang' ? 'klang' : 'arena') : ['allgemein', 'skin', 'idee'].includes(k.art) ? k.art : 'figur';
    this.sql.exec('INSERT INTO wunsch (clan, wer, text, bild, zeit, art) VALUES (?, ?, ?, ?, ?, ?)', clan, ich.id, bild ? text.slice(0, i) : text, bild, Date.now(), art);
    return { status: 200, daten: {} };
  }
  clanNr(wer) { return this.eine('SELECT clan FROM mitglied WHERE wer = ?', wer)?.clan; }
  /** Nimmt ein Bild, einen Ton oder einen Kampf für einen Wunsch an, siehe `ANHANG`. Nur das Team sieht und hört es. */
  async nimmAnhang(art, zeichen, puffer) {
    const ich = await this.wer(zeichen), b = new Uint8Array(puffer), { tafel, groesst, anfang } = ANHANG[art];
    if (!ich) return fehler('abgemeldet', 401);
    if (!this.imTeam(ich.id)) return fehler('nurTeam', 403);
    if (b.length > groesst || anfang.some((x, i) => b[i] !== x)) return fehler('eingabe');
    if (!this.darf(`${tafel} ${ich.id}`, 40, 600_000)) return fehler('zuoft', 429);
    this.raeumeAnhang(art);
    if (this.eine(`SELECT COUNT(*) AS n FROM ${tafel}`).n >= 800) return fehler('zuoft', 429);
    this.sql.exec(`INSERT INTO ${tafel} (clan, wer, daten, zeit) VALUES (?, ?, ?, ?)`, this.clanNr(ich.id), ich.id, puffer, Date.now());
    return { status: 200, daten: { nr: this.eine('SELECT last_insert_rowid() AS nr').nr } };
  }
  /** Was nach einer Woche in keinem Wunsch und keiner Post steht, verschwindet. So lange dürfen angefangene Wünsche auf den Geräten liegen. */
  raeumeAnhang(art) {
    const { tafel, steht } = ANHANG[art], texte = [...this.sql.exec("SELECT text || ' ' || bild AS t FROM wunsch").toArray(), ...this.sql.exec('SELECT text AS t FROM post').toArray(), ...werktexte(this)].map((w) => w.t).join(' ');
    for (const { nr } of this.sql.exec(`SELECT nr FROM ${tafel} WHERE zeit < ?`, Date.now() - 7 * TAG).toArray()) if (!steht(texte, nr) && !(art === 'ton' && this.eine('SELECT 1 AS da FROM fassung WHERE ton = ?', nr))) this.sql.exec(`DELETE FROM ${tafel} WHERE nr = ?`, nr);
  }
  zeigAnhang(art, ich, k) {
    if (!this.imTeam(ich.id)) return fehler('nurTeam', 403);
    const b = Number.isInteger(k.nr) && this.eine(`SELECT daten FROM ${ANHANG[art].tafel} WHERE nr = ? AND clan = ?`, k.nr, this.clanNr(ich.id));
    if (!b) return fehler('unbekannt', 404);
    const d = new Uint8Array(b.daten);
    let t = '';
    for (let i = 0; i < d.length; i += 24_576) t += btoa(String.fromCharCode(...d.subarray(i, i + 24_576)));
    return { status: 200, daten: { daten: t } };
  }
  /** Die Werkstatt legt einen fertigen Klang ab, den sie nach dem freigegebenen Wunsch `post` gemacht hat. Er bleibt beim Team wie die Aufnahme selbst. */
  legeFassung(post, figur, zug, name, puffer) {
    const p = this.eine('SELECT wer FROM post WHERE nr = ?', post), clan = p && this.clanNr(p.wer), b = new Uint8Array(puffer), { groesst, anfang } = ANHANG.ton;
    if (!clan) return fehler('unbekannt', 404);
    if (!FIGUREN.includes(figur) || !/^[a-z]{2,20}(-\d{1,3})?$/.test(zug) || !name || name.length > 30 || b.length < 100 || b.length > groesst || anfang.some((x, i) => b[i] !== x)) return fehler('eingabe');
    this.sql.exec('INSERT INTO wunschton (clan, wer, daten, zeit) VALUES (?, ?, ?, ?)', clan, p.wer, puffer, Date.now());
    const nr = this.eine('SELECT last_insert_rowid() AS nr').nr;
    this.sql.exec('INSERT INTO fassung VALUES (?, ?, ?, ?, ?, ?)', nr, clan, figur, zug, name, post);
    // Je Bewegung bleiben die letzten 15. Ältere verschwinden, sobald sie in keinem Wunsch mehr stehen
    this.sql.exec('DELETE FROM fassung WHERE clan = ?1 AND figur = ?2 AND zug = ?3 AND ton NOT IN (SELECT ton FROM fassung WHERE clan = ?1 AND figur = ?2 AND zug = ?3 ORDER BY ton DESC LIMIT 15)', clan, figur, zug);
    this.raeumeAnhang('ton');
    return { status: 200, daten: { nr } };
  }
  fassungen(ich, k) {
    if (!this.imTeam(ich.id)) return fehler('nurTeam', 403);
    return { status: 200, daten: { fassungen: this.sql.exec('SELECT f.ton AS nr, f.zug AS b, f.name AS n, f.post FROM fassung f JOIN wunschton t ON t.nr = f.ton WHERE f.clan = ? AND f.figur = ? ORDER BY f.post DESC, f.ton', this.clanNr(ich.id), String(k.figur)).toArray() } };
  }
  /** Für die Werkstatt: nur, was in einem Wunsch steht, den der Clan-Chef freigegeben hat. */
  freierAnhang(art, nr) {
    if (!this.sql.exec('SELECT text FROM post').toArray().some((p) => ANHANG[art].steht(p.text, nr))) return null;
    return this.eine(`SELECT daten FROM ${ANHANG[art].tafel} WHERE nr = ?`, nr)?.daten ?? null;
  }
  /** Ein Wunsch geht an Claude: Er kommt in den Briefkasten und steht in der Liste unter „An Claude gegeben“. */
  gibFrei(w, text, hand) {
    const jetzt = Date.now(), idee = w.art === 'idee' ? 1 : 0;
    this.sql.exec('UPDATE wunsch SET bild = ?, text = ?, hand = ?, fassung = fassung + 1, frei = ? WHERE nr = ?', w.bild, text, hand, jetzt, w.nr);
    this.sql.exec('INSERT INTO post (wer, name, text, zeit) VALUES (?, ?, ?, ?)', w.wer, this.nameVon(w.wer), w.bild ? `${text}\n${w.bild}` : w.art === 'allgemein' ? `Allgemeiner Wunsch: ${text}` : idee ? `Idee für später: ${text}` : text, jetzt);
    this.sql.exec('UPDATE wunsch SET post = (SELECT MAX(nr) FROM post) WHERE nr = ?', w.nr);
    this.sql.exec('DELETE FROM post WHERE nr <= (SELECT MAX(nr) FROM post) - 200');
    // Die Liste bleibt kurz, aber Erledigtes fällt zuerst heraus, sonst verdrängen viele auf einmal etwas, das noch offen ist
    this.sql.exec("DELETE FROM wunsch WHERE clan = ?1 AND frei > 0 AND wer != 'claude' AND (art = 'idee') = ?2 AND nr NOT IN (SELECT nr FROM wunsch WHERE clan = ?1 AND frei > 0 AND wer != 'claude' AND (art = 'idee') = ?2 ORDER BY fertig > 0, frei DESC LIMIT 120)", w.clan, idee);
  }
  /** Die Wunschliste, mit der Art `idee` auch die Ideenliste: Alle im Team sehen alles, jeder ändert seine eigenen Wünsche, der Chef alle. Freigeben kann nur der Chef. */
  wunsch(ich, k) {
    if (!this.imTeam(ich.id)) return fehler('nurTeam', 403);
    const c = this.eine('SELECT c.id, c.chef FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', ich.id), chef = c.chef === ich.id;
    if (k.tat !== undefined) {
      if (!this.darf(`wunsch ${ich.id}`, 120, 600_000)) return fehler('zuoft', 429);
      const hole = (nr) => Number.isInteger(nr) && this.eine('SELECT * FROM wunsch WHERE nr = ? AND clan = ?', nr, c.id), saubere = (t) => typeof t === 'string' ? t.replace(/[^\P{C}\n]/gu, '').trim() : '';
      // Mehrere zugleich freigeben: erst alle prüfen, dann alle setzen, damit nie nur ein Teil hinausgeht
      if (k.tat === 'freiAlle') {
        if (!chef) return fehler('nurChef', 403);
        if (!Array.isArray(k.alle) || !k.alle.length || k.alle.length > 50 || new Set(k.alle.map((x) => x?.nr)).size !== k.alle.length) return fehler('eingabe');
        const alle = k.alle.map((x) => ({ w: hole(x?.nr), fassung: x?.fassung, text: saubere(x?.text) }));
        if (alle.some(({ w, fassung }) => !w || w.frei || w.fassung !== fassung)) return fehler('veraltet', 409);
        if (alle.some(({ text }) => !text || text.length > 1500)) return fehler('eingabe');
        for (const { w, text } of alle) this.gibFrei(w, text, text === w.text ? w.hand : ich.id);
        return this.wunsch(ich, {});
      }
      const w = hole(k.nr);
      // Den Haken setzen und nehmen Verfasser und Chef, auch wenn der Wunsch schon bei Claude liegt
      if (k.tat === 'fertig' || k.tat === 'offen') {
        if (!w || !w.frei) return fehler('veraltet', 409);
        if (!chef && w.wer !== ich.id) return fehler('nurChef', 403);
        this.sql.exec('UPDATE wunsch SET fertig = ? WHERE nr = ?', k.tat === 'fertig' ? Date.now() : 0, w.nr);
        return this.wunsch(ich, {});
      }
      // Wer etwas ändert oder freigibt, muss den neuesten Stand gesehen haben
      if (!w || w.frei || w.fassung !== k.fassung) return fehler('veraltet', 409);
      if (!chef && (w.wer !== ich.id || k.tat === 'frei')) return fehler('nurChef', 403);
      if (k.tat === 'weg') this.sql.exec('DELETE FROM wunsch WHERE nr = ?', w.nr);
      else if (k.tat === 'aendere' || k.tat === 'frei') {
        const text = saubere(k.text);
        if (!text || text.length > 1500) return fehler('eingabe');
        // Bei Klängen steckt die Auswahl in der letzten Zeile, auch sie lässt sich vor der Freigabe berichtigen
        const neu = w.art === 'klang' && typeof k.zeile === 'string' ? k.zeile.replace(/\p{C}/gu, '') : w.bild;
        if (neu !== w.bild && (!/^#\{.+\}$/.test(neu) || neu.length > 1400)) return fehler('eingabe');
        w.bild = neu;
        const hand = text === w.text && k.zeile === undefined ? w.hand : ich.id;
        if (k.tat === 'frei') this.gibFrei(w, text, hand);
        else this.sql.exec('UPDATE wunsch SET bild = ?, text = ?, hand = ?, fassung = fassung + 1 WHERE nr = ?', w.bild, text, hand, w.nr);
      } else return fehler('eingabe');
    }
    const liste = this.sql.exec('SELECT * FROM wunsch WHERE clan = ? ORDER BY frei > 0, frei DESC, nr', c.id).toArray();
    return { status: 200, daten: { chef, wuensche: liste.map((w) => ({ nr: w.nr, art: w.art, name: w.wer === CLAUDE ? 'Claude' : this.nameVon(w.wer), mein: w.wer === ich.id, text: w.text, ...(w.en && { en: w.en }), bild: w.bild, zeit: w.zeit, fassung: w.fassung, frei: w.frei, hand: w.hand && w.hand !== w.wer ? this.nameVon(w.hand) : '', antworten: w.antwort ? JSON.parse(w.antwort) : [], fertig: w.fertig, kurz: w.kurz ? JSON.parse(w.kurz) : null })) } };
  }
  /**
   * Darf jemand jetzt diktieren, und reicht das Kontingent? `sekunden` werden dabei gleich abgezogen, 0 heißt nur nachsehen.
   * Bei „leer“ nimmt das Gerät die Spracherkennung des Browsers.
   */
  async darfDiktieren(zeichen, sekunden) {
    const ich = await this.wer(zeichen);
    if (!ich) return 'abgemeldet';
    if (!this.imTeam(ich.id)) return 'nurTeam';
    if (!this.darf(`diktat ${ich.id}`, 120, 600_000)) return 'zuoft';
    const tag = Math.floor(Date.now() / TAG), alle = `diktat-tag ${tag}`, n = this.eine('SELECT n FROM versuch WHERE was = ?', alle)?.n ?? 0;
    // Beim Nachsehen muss noch eine ganze Aufnahme hineinpassen, sonst wäre sie am Ende umsonst gesprochen
    const braucht = sekunden || 120;
    if (n + braucht > DIKTAT_ALLE + (sekunden ? 360 : 0)) return 'leer';
    if (sekunden) this.sql.exec('INSERT INTO versuch VALUES (?1, ?2, ?3) ON CONFLICT (was) DO UPDATE SET n = n + ?2', alle, sekunden, (tag + 1) * TAG);
    return 'ja';
  }
  /** Cloudflare selbst meldet: für heute verbraucht. */
  diktatLeer() { const tag = Math.floor(Date.now() / TAG); this.sql.exec('INSERT OR REPLACE INTO versuch VALUES (?, ?, ?)', `diktat-tag ${tag}`, DIKTAT_ALLE * 2, (tag + 1) * TAG); }
  nameVon(wer) { return this.eine('SELECT name FROM spieler WHERE id = ?', wer)?.name ?? '?'; }
  briefe(nach) { stelleZu(this); return this.sql.exec('SELECT nr, name, text, zeit FROM post WHERE nr > ? ORDER BY nr LIMIT 50', nach).toArray(); }

  async neu(k, netz) {
    const name = pruefeName(k.name);
    if (!istHex(k.mail) || !istHex(k.geheim)) return fehler('eingabe');
    if (!name) return fehler(istGesperrt(k.name) ? 'gesperrt' : 'name');
    if (netz !== 'lokal' && !this.darf(`neu ${netz}`, 8, 3_600_000)) return fehler('zuoft', 429);
    if (this.eine('SELECT 1 AS da FROM spieler WHERE form = ?', gleichform(name))) return fehler('vergeben', 409);
    const id = zufall(12), salz = zufall(16), schluessel = await summe(salz + k.geheim);
    try { this.sql.exec('INSERT INTO spieler (id, mail, name, form, salz, schluessel, seit, schlicht, bild) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', id, await summe(`mail ${k.mail}`), name, gleichform(name), salz, schluessel, Date.now(), schlicht(name), pruefeBild(k.bild) ?? ''); }
    catch { return fehler('konto', 409); }
    return { status: 200, daten: { zeichen: await this.sitzung(id), ...this.profil({ id, name }) } };
  }

  async an(k, netz) {
    if (!istHex(k.mail) || !istHex(k.geheim)) return fehler('eingabe');
    if (!this.darf(`an ${netz}`, 30, 600_000) || !this.darf(`konto ${k.mail}`, 10, 600_000)) return fehler('zuoft', 429);
    const s = this.eine('SELECT * FROM spieler WHERE mail = ?', await summe(`mail ${k.mail}`));
    if (!s || !gleich(await summe(s.salz + k.geheim), s.schluessel)) return fehler('falsch', 403);
    this.sql.exec('DELETE FROM versuch WHERE was = ?', `konto ${k.mail}`);
    return { status: 200, daten: { zeichen: await this.sitzung(s.id), ...this.profil(s) } };
  }

  nenneUm(ich, k) {
    const name = pruefeName(k.name);
    if (!name) return fehler(istGesperrt(k.name) ? 'gesperrt' : 'name');
    if (!this.darf(`name ${ich.id}`, 20, 600_000)) return fehler('zuoft', 429);
    if (Date.now() < this.namensperre(ich)) return fehler('zufrueh', 429);
    if (this.eine('SELECT 1 AS da FROM spieler WHERE form = ? AND id != ?', gleichform(name), ich.id)) return fehler('vergeben', 409);
    if (name === ich.name) return { status: 200, daten: this.profil(ich) };
    this.sql.exec('UPDATE spieler SET name = ?, form = ?, schlicht = ?, umbenannt = ? WHERE id = ?', name, gleichform(name), schlicht(name), Date.now(), ich.id);
    this.zeigeFreunde(ich.id);
    this.zeigeLage(ich.id);
    this.clanNeu(this.eine('SELECT clan FROM mitglied WHERE wer = ?', ich.id)?.clan);
    return { status: 200, daten: this.profil(this.eine('SELECT * FROM spieler WHERE id = ?', ich.id)) };
  }

  /** Neues Spielerbild. Freunde und Clan sehen es sofort. */
  setzeBild(ich, k) {
    const bild = pruefeBild(k);
    if (!bild) return fehler('eingabe');
    if (!this.darf(`bild ${ich.id}`, 30, 600_000)) return fehler('zuoft', 429);
    this.sql.exec('UPDATE spieler SET bild = ? WHERE id = ?', bild, ich.id);
    this.zeigeLage(ich.id);
    this.clanNeu(this.eine('SELECT clan FROM mitglied WHERE wer = ?', ich.id)?.clan);
    return { status: 200, daten: this.profil(ich) };
  }

  // ---- Clans: Jeder ist in höchstens einem. Das Kürzel steht überall vor dem Namen.

  /** Ab wann ein neuer Name geht. 0 heißt: jederzeit. */
  namensperre(s) { return NAMENSPERRE && s.umbenannt && !this.imTeam(s.id) ? s.umbenannt + NAMENSPERRE : 0; }
  /** Der Chef des Firmen-Clans hat in jeder Lobby das letzte Wort. Chefs anderer Clans nicht, den Namen gibt es nur einmal. */
  istTeamchef(wer) { return this.sql.exec('SELECT name FROM clan WHERE chef = ?', wer).toArray().some((c) => istFirma(c.name)); }
  /** Wer im Clan der Firma ist, entwickelt mit und darf seinen Namen jederzeit ändern. Hinein kommt nur, wen der Chef einlädt. */
  imTeam(wer) { const c = this.eine('SELECT c.name FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', wer); return !!c && istFirma(c.name); }
  /** Was andere davon sehen. */
  clanVon(wer) { return this.eine('SELECT c.kuerzel, c.farbe, c.schrift FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', wer) ?? null; }
  /** Etwas am Clan ist neu: Mitglieder, Eingeladene und deren Freunde sehen es sofort. */
  clanNeu(id, ...auch) {
    if (id) this.sql.exec('UPDATE clan SET stand = stand + 1 WHERE id = ?', id);
    const wer = new Set(auch);
    if (id) for (const m of this.sql.exec('SELECT wer FROM mitglied WHERE clan = ?', id).toArray()) wer.add(m.wer);
    for (const w of [...wer]) for (const f of this.freundeVon(w)) wer.add(f.id);
    for (const w of wer) this.zeigeFreunde(w);
  }
  clanStand(ich) {
    const c = this.eine('SELECT c.* FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', ich.id);
    return {
      status: 200, daten: {
        clan: c ? {
          name: c.name, kuerzel: c.kuerzel, farbe: c.farbe, schrift: c.schrift, chef: c.chef === ich.id,
          leute: this.sql.exec('SELECT s.id, s.name FROM mitglied m JOIN spieler s ON s.id = m.wer WHERE m.clan = ? ORDER BY m.wer != ?, m.seit', c.id, c.chef).toArray().map((s) => ({ name: s.name, bild: this.bildVon(s.id), chef: s.id === c.chef, da: this.lage(s.id) !== 'weg', zuletzt: this.zuletzt(s.id) })),
          geladen: this.sql.exec('SELECT s.name FROM clanladung l JOIN spieler s ON s.id = l.an WHERE l.clan = ?', c.id).toArray().map((s) => s.name),
        } : null,
        ladungen: this.clanLadungen(ich.id),
        arbeit: c && istFirma(c.name) ? this.arbeit() : null,
        chat: c ? this.sql.exec('SELECT t.nr, s.name, t.text, t.zeit FROM clanchat t JOIN spieler s ON s.id = t.wer WHERE t.clan = ? AND t.zeit > ? ORDER BY t.nr DESC LIMIT 100', c.id, Date.now() - 30 * TAG).toArray().reverse() : [],
      },
    };
  }
  clanLadungen(wer) { return this.sql.exec('SELECT c.id, c.name, c.kuerzel, c.farbe, c.schrift, s.name AS von FROM clanladung l JOIN clan c ON c.id = l.clan JOIN spieler s ON s.id = l.von WHERE l.an = ?', wer).toArray(); }

  /** Eine Meldung von Claude unter einem freigegebenen Wunsch, `post` ist die Nummer aus dem Briefkasten. `fertig` setzt oder nimmt den Haken, `neu` ersetzt alle früheren Meldungen. `kurz` ist die Zeile für den eingeklappten Wunsch und geht auch ohne Meldung. */
  beantworte(k) {
    const satz = (t) => typeof t === 'string' && t.trim().length > 0 && t.length <= 1200;
    const zeile = (t) => typeof t === 'string' && /^[^|\n]{2,24}\|[^|\n]{2,90}$/.test(t), nurKurz = !!k?.kurz && k.de === undefined && k.en === undefined;
    if (!Number.isInteger(k?.post) || k.post < 1 || (!nurKurz && (!satz(k.de) || !satz(k.en))) || (k.kurz !== undefined && !(zeile(k.kurz?.de) && zeile(k.kurz?.en)))) return fehler('eingabe');
    const w = this.eine('SELECT nr, antwort, fertig FROM wunsch WHERE post = ? AND frei > 0', k.post), jetzt = Date.now();
    // Ein Lied oder Stellenwunsch aus dem Musik-Editor: Die Meldung steht dann dort
    if (!w) return !nurKurz && erledigt(this, k.post, k.de) ? { status: 200, daten: {} } : fehler('unbekannt', 404);
    if (k.kurz) this.sql.exec('UPDATE wunsch SET kurz = ? WHERE nr = ?', JSON.stringify({ de: k.kurz.de, en: k.kurz.en }), w.nr);
    if (nurKurz) return { status: 200, daten: {} };
    const alle = [...(w.antwort && k.neu !== true ? JSON.parse(w.antwort) : []), { de: k.de.trim(), en: k.en.trim(), zeit: jetzt }].slice(-12);
    this.sql.exec('UPDATE wunsch SET antwort = ?, fertig = ? WHERE nr = ?', JSON.stringify(alle), k.fertig === true ? w.fertig || jetzt : k.fertig === false ? 0 : w.fertig, w.nr);
    return { status: 200, daten: {} };
  }
  /** Claudes Ideen im Fenster „Ideen“, schon freigegeben. */
  ideen() { return this.sql.exec("SELECT nr, kurz, text, en, frei, fertig FROM wunsch WHERE wer = ? AND art = 'idee' ORDER BY frei DESC, nr", CLAUDE).toArray().map(({ kurz, ...w }) => ({ ...w, ...JSON.parse(kurz) })); }
  /** Gleicht Claudes Ideen mit der ganzen Liste ab: Neues kommt dazu, was fehlt, fällt weg. Erkannt wird eine Idee an ihrer deutschen Zeile, Nummer, Zeitpunkt und Haken bleiben dann. Ideen der Spieler rührt das nicht an. */
  setzeIdeen(liste) {
    const zeile = (t) => typeof t === 'string' && /^[^|\n]{2,24}\|[^|\n]{2,90}$/.test(t), lang = (t) => typeof t === 'string' && t.trim().length > 0 && t.length <= 3000, jetzt = Date.now();
    if (!Array.isArray(liste) || !liste.length || liste.length > 200 || !liste.every((p) => zeile(p?.de) && zeile(p.en) && lang(p.mehrDe) && lang(p.mehrEn)) || new Set(liste.map((p) => p.de)).size !== liste.length) return fehler('eingabe');
    const clan = this.sql.exec('SELECT id, name FROM clan').toArray().find((c) => istFirma(c.name));
    if (!clan) return fehler('unbekannt', 404);
    this.ctx.storage.transactionSync(() => {
      const alt = this.ideen();
      for (const a of alt) if (!liste.some((p) => p.de === a.de)) this.sql.exec('DELETE FROM wunsch WHERE nr = ?', a.nr);
      for (const p of liste) {
        const a = alt.find((x) => x.de === p.de), kam = Number.isInteger(p.kam) && p.kam > 0 && p.kam <= jetzt ? p.kam : a?.frei ?? jetzt, kurz = JSON.stringify({ de: p.de, en: p.en });
        if (a) this.sql.exec('UPDATE wunsch SET text = ?, en = ?, kurz = ?, zeit = ?, frei = ? WHERE nr = ?', p.mehrDe, p.mehrEn, kurz, kam, kam, a.nr);
        else this.sql.exec("INSERT INTO wunsch (clan, wer, text, en, bild, zeit, frei, art, kurz) VALUES (?, ?, ?, ?, '', ?, ?, 'idee', ?)", clan.id, CLAUDE, p.mehrDe, p.mehrEn, kam, kam, kurz);
      }
    });
    return { status: 200, daten: this.ideen() };
  }
  /** Was am Spiel gerade in Bearbeitung ist. Sieht nur das Team im Clan-Fenster, geschrieben wird es mit dem geheimen Schlüssel. */
  arbeit() { const a = this.eine('SELECT punkte, zeit FROM arbeit WHERE nr = 1'); const j = this.eine('SELECT punkte FROM arbeit WHERE nr = 2'), l = this.eine('SELECT punkte FROM arbeit WHERE nr = 3'); return { ...(a ? { punkte: JSON.parse(a.punkte), zeit: a.zeit } : { punkte: [], zeit: 0 }), jetzt: j ? JSON.parse(j.punkte) : null, anleitungen: l ? JSON.parse(l.punkte) : [] }; }
  /** Das grüne Feld „Jetzt gerade“. Die vorige Meldung rutscht in den Verlauf, `null` leert alles. */
  setzeJetzt(k) {
    if (k === null) { this.sql.exec('DELETE FROM arbeit WHERE nr = 2'); return { status: 200, daten: this.arbeit() }; }
    const satz = (t, n) => typeof t === 'string' && t.trim().length > 0 && t.length <= n, minuten = (n) => Number.isInteger(n) && n > 0 && n <= 100_000, d = k?.dauer;
    if (!['laeuft', 'wartet', 'pause'].includes(k?.lage) || !satz(k.de, 200) || !satz(k.en, 200) || (k.mehrDe === undefined) !== (k.mehrEn === undefined) || (k.mehrDe !== undefined && !(satz(k.mehrDe, 3000) && satz(k.mehrEn, 3000))) || (d !== undefined && !(minuten(d?.von) && minuten(d.bis) && d.von <= d.bis))) return fehler('eingabe');
    const alt = this.arbeit().jetzt, jetzt = Date.now(), gleich = alt?.de === k.de;
    const verlauf = [...(alt && !gleich ? [{ de: alt.de, en: alt.en, zeit: alt.zeit }] : []), ...(alt?.verlauf ?? [])].slice(0, 12);
    const neu = { lage: k.lage, de: k.de.trim(), en: k.en.trim(), zeit: gleich ? alt.zeit : jetzt, verlauf, ...(k.mehrDe ? { mehrDe: k.mehrDe, mehrEn: k.mehrEn } : {}), ...(d ? { dauer: { von: d.von, bis: d.bis, unklar: d.unklar === true, seit: k.lage === 'laeuft' ? (gleich && alt.dauer?.seit && alt.dauer.von === d.von && alt.dauer.bis === d.bis ? alt.dauer.seit : jetzt) : 0 } } : {}) };
    this.sql.exec('INSERT OR REPLACE INTO arbeit VALUES (2, ?, ?)', JSON.stringify(neu), jetzt);
    return { status: 200, daten: this.arbeit() };
  }
  /** Das Fenster „Anleitungen“: Name und kurze Erklärung in beiden Sprachen, dazu der Pfad der PDF aus `legeBlatt`. Die Liste ersetzt die alte ganz. */
  setzeAnleitungen(liste) {
    const satz = (t, n) => typeof t === 'string' && t.trim().length > 0 && t.length <= n;
    if (!Array.isArray(liste) || liste.length > 60 || !liste.every((a) => satz(a?.de, 60) && satz(a.en, 60) && satz(a.mehrDe, 300) && satz(a.mehrEn, 300) && typeof a.pfad === 'string' && BLATT.test(a.pfad))) return fehler('eingabe');
    this.sql.exec('INSERT OR REPLACE INTO arbeit VALUES (3, ?, ?)', JSON.stringify(liste.map(({ de, en, mehrDe, mehrEn, pfad }) => ({ de, en, mehrDe, mehrEn, pfad }))), Date.now());
    return { status: 200, daten: this.arbeit() };
  }
  setzeArbeit(punkte) {
    const satz = (t) => typeof t === 'string' && t.trim().length > 0 && t.length <= 160;
    if (!Array.isArray(punkte) || punkte.length > 500 || !punkte.every((p) => satz(p?.de) && satz(p?.en))) return fehler('eingabe');
    // Geschätzte Dauer in Minuten. Steht derselbe Punkt mit derselben Schätzung schon da, läuft seine Uhr weiter
    const minuten = (n) => Number.isInteger(n) && n > 0 && n <= 100_000, alt = this.arbeit().punkte, jetzt = Date.now();
    if (!punkte.every((p) => p.dauer === undefined || (minuten(p.dauer?.von) && minuten(p.dauer.bis) && p.dauer.von <= p.dauer.bis))) return fehler('eingabe');
    const dauer = (p) => { const { von, bis, unklar, wartet } = p.dauer, a = alt.find((x) => x.de === p.de)?.dauer; return { von, bis, unklar: unklar === true, seit: wartet === true ? 0 : a?.seit && a.von === von && a.bis === bis ? a.seit : jetzt }; };
    // Wann ein Punkt dazukam, bleibt beim erneuten Setzen gleich
    const kam = (p) => (Number.isInteger(p.kam) && p.kam > 0 && p.kam <= jetzt ? p.kam : alt.find((x) => x.de === p.de)?.kam ?? jetzt);
    // Was der Clan-Chef angeheftet oder gelöst hat, gilt weiter. `fest` heftet nur an, was neu dazukommt
    const fest = (p) => { const a = alt.find((x) => x.de === p.de); return a ? a.fest === true : p.fest === true; };
    const blatt = (b) => typeof b?.pfad === 'string' && BLATT.test(b.pfad) && satz(b.de) && satz(b.en);
    if (!punkte.every((p) => p.blatt === undefined || blatt(p.blatt))) return fehler('eingabe');
    this.sql.exec('INSERT OR REPLACE INTO arbeit VALUES (1, ?, ?)', JSON.stringify(punkte.map(({ de, en, mehrDe, mehrEn, ...p }) => ({ de, en, art: ['idee', 'news'].includes(p.art) ? p.art : 'umbau', kam: kam({ de, ...p }), ...(fest({ de, ...p }) ? { fest: true } : {}), ...(p.blatt ? { blatt: { pfad: p.blatt.pfad, de: p.blatt.de, en: p.blatt.en } } : {}), ...(p.dauer ? { dauer: dauer({ de, ...p }) } : {}), ...(typeof mehrDe === 'string' && typeof mehrEn === 'string' ? { mehrDe: mehrDe.slice(0, 3000), mehrEn: mehrEn.slice(0, 3000) } : {}) }))), jetzt);
    return { status: 200, daten: this.arbeit() };
  }

  /** Eine PDF fürs Team. Gleicher Name ersetzt den Inhalt, der Link bleibt. Ohne die zufällige Kennung findet sie niemand. */
  legeBlatt(name, daten) {
    if (!/^[\w-]{3,60}\.pdf$/.test(name) || new TextDecoder().decode(new Uint8Array(daten, 0, 5)) !== '%PDF-') return fehler('eingabe');
    const id = this.eine('SELECT id FROM blatt WHERE name = ?', name)?.id ?? zufall(24);
    this.sql.exec('INSERT OR REPLACE INTO blatt VALUES (?, ?, ?, ?)', id, name, daten, Date.now());
    return { status: 200, daten: { pfad: `blatt/${id}/${name}` } };
  }
  blatt(id, name) { return this.eine('SELECT daten FROM blatt WHERE id = ? AND name = ?', id, name)?.daten ?? null; }

  /** Austreten. Geht der Chef, übernimmt, wer am längsten dabei ist. Ohne Mitglieder löst sich der Clan auf. */
  verlasseClan(wer) {
    const id = this.eine('SELECT clan FROM mitglied WHERE wer = ?', wer)?.clan;
    if (!id) return;
    this.sql.exec('DELETE FROM mitglied WHERE wer = ?', wer);
    const erbe = this.eine('SELECT wer FROM mitglied WHERE clan = ? ORDER BY seit LIMIT 1', id)?.wer, auch = [wer];
    if (erbe) this.sql.exec('UPDATE clan SET chef = ? WHERE id = ? AND chef = ?', erbe, id, wer);
    else {
      auch.push(...this.sql.exec('SELECT an FROM clanladung WHERE clan = ?', id).toArray().map((x) => x.an));
      this.sql.exec('DELETE FROM clanladung WHERE clan = ?', id);
      this.sql.exec('DELETE FROM clanchat WHERE clan = ?', id);
      this.sql.exec('DELETE FROM wunsch WHERE clan = ?', id);
      this.sql.exec('DELETE FROM clan WHERE id = ?', id);
    }
    this.clanNeu(id, ...auch);
  }

  /** Clanchat: geht sofort an alle Mitglieder, die da sind. Die letzten 100 Nachrichten bleiben höchstens 30 Tage. */
  chatte(w, a, roh) {
    const id = this.eine('SELECT clan FROM mitglied WHERE wer = ?', a.wer)?.clan, text = pruefeText(roh);
    if (!id || !text) return;
    if (!this.darf(`chat ${a.wer}`, 8, 12_000)) return this.sage(w, { art: 'chatZuSchnell' });
    const zeit = Date.now();
    this.sql.exec('INSERT INTO clanchat (clan, wer, text, zeit) VALUES (?, ?, ?, ?)', id, a.wer, text, zeit);
    this.sql.exec('DELETE FROM clanchat WHERE clan = ?1 AND (zeit < ?2 OR nr <= (SELECT nr FROM clanchat WHERE clan = ?1 ORDER BY nr DESC LIMIT 1 OFFSET 100))', id, zeit - 30 * TAG);
    const n = { art: 'clanChat', nr: this.eine('SELECT MAX(nr) AS n FROM clanchat').n, name: this.eine('SELECT name FROM spieler WHERE id = ?', a.wer).name, text, zeit };
    for (const m of this.sql.exec('SELECT wer FROM mitglied WHERE clan = ?', id).toArray()) this.anIhn(m.wer, n);
  }

  clan(ich, k) {
    if (k.tat === undefined) return this.clanStand(ich);
    if (!this.darf(`clan ${ich.id}`, 60, 600_000)) return fehler('zuoft', 429);
    const c = this.eine('SELECT c.* FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', ich.id), chef = c?.chef === ich.id;
    if (k.tat === 'neu' || k.tat === 'aendere') {
      if (k.tat === 'neu' ? c : !chef) return fehler(k.tat === 'neu' ? 'schonClan' : 'eingabe', 409);
      const name = pruefeName(k.name, true), kuerzel = pruefeKuerzel(k.kuerzel), id = k.tat === 'neu' ? zufall(12) : c.id;
      if (!name) return fehler(istGesperrt(k.name, true) ? 'gesperrt' : 'name');
      if (!kuerzel) return fehler('kuerzel');
      if (![[k.farbe, FARBEN], [k.schrift, SCHRIFTEN]].every(([n, bis]) => Number.isInteger(n) && n >= 0 && n < bis)) return fehler('eingabe');
      // Den Namen der Firma gibt es nur einmal, auch nicht verziert wie „→HenSoKai←“
      const doppelt = istFirma(name) && this.sql.exec('SELECT name FROM clan WHERE id != ?', id).toArray().some((x) => istFirma(x.name));
      if (doppelt || this.eine('SELECT 1 AS da FROM clan WHERE form = ? AND id != ?', gleichform(name), id)) return fehler('clanVergeben', 409);
      if (this.eine('SELECT 1 AS da FROM clan WHERE kform = ? AND id != ?', gleichform(kuerzel), id)) return fehler('kuerzelVergeben', 409);
      if (k.tat === 'neu') {
        this.sql.exec('INSERT INTO clan VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)', id, name, gleichform(name), kuerzel, gleichform(kuerzel), k.farbe, k.schrift, ich.id);
        this.sql.exec('INSERT INTO mitglied VALUES (?, ?, ?)', ich.id, id, Date.now());
      } else this.sql.exec('UPDATE clan SET name = ?, form = ?, kuerzel = ?, kform = ?, farbe = ?, schrift = ? WHERE id = ?', name, gleichform(name), kuerzel, gleichform(kuerzel), k.farbe, k.schrift, id);
      this.clanNeu(id);
    } else if (k.tat === 'ja' || k.tat === 'nein') {
      const l = typeof k.id === 'string' && this.eine('SELECT 1 AS da FROM clanladung WHERE an = ? AND clan = ?', ich.id, k.id);
      if (!l) return this.clanStand(ich);
      if (k.tat === 'ja' && c) return fehler('schonClan', 409);
      if (k.tat === 'ja' && this.clanGroesse(k.id) >= CLANGROESSE) return fehler('clanVoll', 409);
      this.sql.exec('DELETE FROM clanladung WHERE an = ? AND clan = ?', ich.id, k.id);
      if (k.tat === 'ja') this.sql.exec('INSERT INTO mitglied VALUES (?, ?, ?)', ich.id, k.id, Date.now());
      this.clanNeu(k.id, ich.id);
    } else if (k.tat === 'verlassen') this.verlasseClan(ich.id);
    else if (k.tat === 'hefte') {
      if (!chef || !istFirma(c.name)) return fehler('nurChef', 403);
      const a = this.arbeit(), p = a.punkte.find((x) => x.de === k.punkt);
      if (!p) return fehler('veraltet', 409);
      if (k.an === true) p.fest = true; else delete p.fest;
      this.sql.exec('UPDATE arbeit SET punkte = ? WHERE nr = 1', JSON.stringify(a.punkte));
      this.clanNeu(c.id);
    }
    else if (chef) {
      const er = this.sucheName(k.name), drin = er && this.eine('SELECT 1 AS da FROM mitglied WHERE wer = ? AND clan = ?', er.id, c.id);
      if (!er) return fehler('unbekannt', 404);
      if (k.tat === 'lade') {
        if (drin) return fehler('schonDrin', 409);
        if (this.clanGroesse(c.id) + this.eine('SELECT COUNT(*) AS n FROM clanladung WHERE clan = ?', c.id).n >= CLANGROESSE) return fehler('clanVoll', 409);
        this.sql.exec('INSERT OR REPLACE INTO clanladung VALUES (?, ?, ?)', er.id, c.id, ich.id);
      } else if (k.tat === 'ladeNicht') this.sql.exec('DELETE FROM clanladung WHERE an = ? AND clan = ?', er.id, c.id);
      else if (k.tat === 'raus' && drin && er.id !== ich.id) this.sql.exec('DELETE FROM mitglied WHERE wer = ?', er.id);
      else if (k.tat === 'chef' && drin) this.sql.exec('UPDATE clan SET chef = ? WHERE id = ?', er.id, c.id);
      this.clanNeu(c.id, er.id);
    }
    return this.clanStand(ich);
  }
  clanGroesse(id) { return this.eine('SELECT COUNT(*) AS n FROM mitglied WHERE clan = ?', id).n; }

  /** Löscht wirklich alles zu diesem Konto. */
  async loesche(ich, k, netz) {
    if (netz !== 'lokal' && !this.darf(`weg ${netz}`, 10, 600_000)) return fehler('zuoft', 429);
    const s = this.eine('SELECT * FROM spieler WHERE id = ?', ich.id);
    if (!istHex(k.geheim) || !gleich(await summe(s.salz + k.geheim), s.schluessel)) return fehler('falsch', 403);
    this.verlasseClan(ich.id);
    loescheWerke(this, ich.id);
    loescheKoepfe(this, ich.id);
    this.sql.exec('DELETE FROM clanladung WHERE an = ?1 OR von = ?1', ich.id);
    this.sql.exec('DELETE FROM clanchat WHERE wer = ?', ich.id);
    for (const t of ['skin', 'sitzung', 'wert', 'suche', 'abo', 'wunsch', 'post']) this.sql.exec(`DELETE FROM ${t} WHERE wer = ?`, ich.id);
    this.sql.exec('DELETE FROM duell WHERE paar LIKE ?', `%${ich.id}%`);
    const freunde = this.sql.exec('SELECT a, b FROM freund WHERE a = ?1 OR b = ?1', ich.id).toArray().map((f) => (f.a === ich.id ? f.b : f.a));
    this.sql.exec('DELETE FROM freund WHERE a = ?1 OR b = ?1', ich.id);
    this.sql.exec('DELETE FROM einladung WHERE an = ?1 OR von = ?1', ich.id);
    this.sql.exec('DELETE FROM spieler WHERE id = ?', ich.id);
    for (const w of this.geraete(ich.id)) w.close(4002, 'abgemeldet');
    for (const f of freunde) this.zeigeFreunde(f);
    return { status: 200, daten: {} };
  }

  liste(figur) {
    const eine = FIGUREN.includes(figur);
    // Bei „Alle“ zählt der Durchschnitt der gespielten Figuren, dazu die Kämpfe mit allen. Daneben steht das Spielerbild
    const zeilen = this.sql.exec(`SELECT w.wer, s.name, w.figur, ${SCHNITT} AS punkte, SUM(w.siege) AS siege, SUM(w.niederlagen) AS niederlagen FROM wert w JOIN spieler s ON s.id = w.wer ${eine ? 'WHERE w.figur = ?' : ''} GROUP BY w.wer ORDER BY 4 DESC, 5 DESC LIMIT 100`, ...(eine ? [figur] : [])).toArray().map(({ wer, ...z }) => ({ ...z, clan: this.clanVon(wer), ...(eine ? {} : { bild: this.bildVon(wer) }) }));
    return { zeilen, spieler: this.eine('SELECT COUNT(*) AS n FROM spieler').n };
  }

  /** Gegnersuche: Der Browser fragt alle paar Sekunden nach, bis jemand Passendes da ist. */
  suche(ich, k) {
    const jetzt = Date.now(), fassung = String(k.fassung ?? '').slice(0, 60);
    this.sql.exec('DELETE FROM suche WHERE zuletzt < ?', jetzt - 9000);
    if (k.ende) { this.sql.exec('DELETE FROM suche WHERE wer = ?', ich.id); return {}; }
    const figur = FIGUREN.includes(k.figur) ? k.figur : 'tilda', punkte = this.werteVon(ich.id)[figur].punkte;
    const da = this.eine('SELECT * FROM suche WHERE wer = ?', ich.id);
    if (da?.raum) { this.sql.exec('DELETE FROM suche WHERE wer = ?', ich.id); return { raum: da.raum }; }
    const seit = da?.seit ?? jetzt;
    // Je länger man wartet, desto weiter darf der andere entfernt sein
    const weit = 150 + (jetzt - seit) / 40;
    const er = this.eine('SELECT * FROM suche WHERE wer != ? AND raum IS NULL AND fassung = ? AND ABS(punkte - ?) <= ? ORDER BY ABS(punkte - ?) LIMIT 1', ich.id, fassung, punkte, weit, punkte);
    if (er) {
      const zeichen = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', raum = [...crypto.getRandomValues(new Uint8Array(10))].map((b) => zeichen[b % 32]).join('');
      this.sql.exec('UPDATE suche SET raum = ? WHERE wer = ?', raum, er.wer);
      this.sql.exec('DELETE FROM suche WHERE wer = ?', ich.id);
      return { raum };
    }
    this.sql.exec('INSERT INTO suche VALUES (?, ?, ?, ?, ?, NULL) ON CONFLICT (wer) DO UPDATE SET punkte = excluded.punkte, zuletzt = excluded.zuletzt, fassung = excluded.fassung', ich.id, punkte, fassung, seit, jetzt);
    return { suchen: this.eine('SELECT COUNT(*) AS n FROM suche').n };
  }

  /** Vom Raum: Wer ist das? */
  async ausweis(zeichen) {
    const s = await this.wer(zeichen);
    return s && { id: s.id, name: s.name, clan: this.clanVon(s.id), werte: this.werteVon(s.id), teamchef: this.istTeamchef(s.id) };
  }

  /** Vom Raum: Ein Kampf ist entschieden. `leute`: { id, figur, platz, gruppe }. Gibt je Person alte und neue Punktzahl zurück. */
  gewertet(leute) {
    // Wer sein Konto inzwischen gelöscht hat, fällt heraus
    const da = leute.filter((s) => FIGUREN.includes(s.figur) && this.eine('SELECT 1 AS da FROM spieler WHERE id = ?', s.id)).map((s) => ({ ...s, ...this.werteVon(s.id)[s.figur] }));
    if (new Set(da.map((s) => s.gruppe)).size < 2 || new Set(da.map((s) => s.platz)).size < 2) return null;
    const tag = Math.floor(Date.now() / TAG), paar = (i, j) => [da[i].id, da[j].id].sort().join(' ');
    this.sql.exec('DELETE FROM duell WHERE tag < ?', tag);
    const neu = werte(da, (i, j) => this.eine('SELECT n FROM duell WHERE paar = ? AND tag = ?', paar(i, j), tag)?.n ?? 0);
    da.forEach((s, i) => {
      for (let j = i + 1; j < da.length; j++) if (da[j].gruppe !== s.gruppe) this.sql.exec('INSERT INTO duell VALUES (?, ?, 1) ON CONFLICT (paar, tag) DO UPDATE SET n = n + 1', paar(i, j), tag);
      const sieg = Number(s.platz === 1);
      this.sql.exec('INSERT INTO wert VALUES (?, ?, ?, ?, ?) ON CONFLICT (wer, figur) DO UPDATE SET punkte = excluded.punkte, siege = excluded.siege, niederlagen = excluded.niederlagen', s.id, s.figur, neu[i], s.siege + sieg, s.niederlagen + 1 - sieg);
    });
    return leute.map((s) => { const i = da.findIndex((x) => x.id === s.id); return i < 0 ? null : [da[i].punkte, neu[i]]; });
  }

  /** Vom Raum: fürs Balancing. Ohne Namen, Konto und Uhrzeit, nur Figuren, Arena, Plätze und wie gut die Spieler laut Punktzahl sind. */
  merkeKampf(k) {
    if (!k.figur.every((f) => FIGUREN.includes(f))) return;
    this.sql.exec('INSERT INTO kampf (woche, karte, dauer, abbruch, wer) VALUES (?, ?, ?, ?, ?)', Math.floor(Date.now() / TAG / 7), String(k.karte).slice(0, 20), k.dauer, Number(k.abbruch), JSON.stringify({ figur: k.figur, gruppe: k.gruppe, platz: k.platz, punkte: k.punkte, leben: k.leben }));
    this.sql.exec('DELETE FROM kampf WHERE nr <= (SELECT MAX(nr) FROM kampf) - 5000');
  }
  kaempfe() { return this.sql.exec('SELECT karte, dauer, abbruch, wer FROM kampf ORDER BY nr').toArray(); }

  // ---- Freundesliste: Jedes angemeldete Gerät hält eine Leitung offen. Darüber sieht man, wer da ist.

  async fetch() {
    const [aussen, innen] = Object.values(new WebSocketPair());
    // Der Ausweis kommt als erste Nachricht, damit er nie in einer Adresse steht
    this.ctx.acceptWebSocket(innen);
    return new Response(null, { status: 101, webSocket: aussen });
  }
  sage(w, n) { try { w.send(JSON.stringify(n)); } catch { /* gerade weg */ } }
  geraete(wer) { return this.ctx.getWebSockets().filter((w) => w.readyState === 1 && w.deserializeAttachment()?.wer === wer); }
  anIhn(wer, n) { for (const w of this.geraete(wer)) this.sage(w, n); }

  /** Kämpft jemand auf einem Gerät, gilt das. Sonst zählt, dass er da ist. */
  lage(wer) {
    const l = this.geraete(wer).map((w) => w.deserializeAttachment().lage);
    return !l.length ? 'weg' : l.includes('kampf') ? 'kampf' : l.includes('lobby') ? 'lobby' : 'da';
  }
  /** Wann jemand zuletzt online war, 0 solange er da ist oder wenn es niemand weiß. Geht nur an Freunde und den eigenen Clan. */
  zuletzt(wer) { return this.lage(wer) === 'weg' ? this.eine('SELECT zuletzt FROM spieler WHERE id = ?', wer)?.zuletzt ?? 0 : 0; }
  merkeZuletzt(wer, zeit = Date.now()) { this.sql.exec('UPDATE spieler SET zuletzt = MAX(zuletzt, ?) WHERE id = ?', zeit, wer); }
  /** Hat er das Spiel gerade vor Augen? Dann reicht der Hinweis im Spiel. */
  schautHin(wer) { return this.geraete(wer).some((w) => w.deserializeAttachment().wach); }
  abos(wer) { return this.sql.exec('SELECT a.* FROM abo a JOIN sitzung t ON t.zeichen = a.sitzung WHERE a.wer = ? AND t.bis > ?', wer, Date.now()).toArray(); }
  async meldeEinladung(wer, von, raum) {
    if (this.schautHin(wer) || !this.darf(`meldung ${wer} ${von}`, 5, 600_000)) return;
    await Promise.all(this.abos(wer).map(async (a) => {
      const da = await melde(a, { art: 'einladung', von, raum, sprache: a.sprache }, raum, this.env.PUSH_GEHEIM).catch(() => true);
      if (!da) this.sql.exec('DELETE FROM abo WHERE url = ?', a.url);
    }));
  }
  freundeVon(wer) { return this.sql.exec('SELECT s.id, s.name FROM freund f JOIN spieler s ON s.id = CASE WHEN f.a = ?1 THEN f.b ELSE f.a END WHERE (f.a = ?1 OR f.b = ?1) AND f.ja = 1', wer).toArray(); }
  /** Leute aus dem eigenen Clan, mit denen man nicht befreundet ist. Auch die darf man einladen. */
  clanLeute(wer) {
    const schon = new Set(this.freundeVon(wer).map((f) => f.id));
    return this.sql.exec('SELECT s.id, s.name FROM mitglied ich JOIN mitglied m ON m.clan = ich.clan JOIN spieler s ON s.id = m.wer WHERE ich.wer = ?1 AND m.wer != ?1', wer).toArray().filter((m) => !schon.has(m.id));
  }
  zeigeFreunde(wer) {
    if (!this.geraete(wer).length) return;
    const jetzt = Date.now();
    this.sql.exec('DELETE FROM einladung WHERE bis < ?', jetzt);
    const zeile = (f) => ({ name: f.name, bild: this.bildVon(f.id), clan: this.clanVon(f.id), lage: this.lage(f.id), zuletzt: this.zuletzt(f.id), meldung: this.abos(f.id).length > 0 });
    this.anIhn(wer, {
      art: 'freunde',
      freunde: this.freundeVon(wer).map(zeile),
      clanLeute: this.clanLeute(wer).map(zeile),
      anfragen: this.sql.exec('SELECT s.name FROM freund f JOIN spieler s ON s.id = f.a WHERE f.b = ? AND f.ja = 0', wer).toArray().map((f) => f.name),
      gefragt: this.sql.exec('SELECT s.name FROM freund f JOIN spieler s ON s.id = f.b WHERE f.a = ? AND f.ja = 0', wer).toArray().map((f) => f.name),
      // Ändert sich, sobald sich am eigenen Clan etwas ändert
      clan: this.eine('SELECT c.id, c.stand FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', wer) ?? null,
      clanLadungen: this.clanLadungen(wer),
      einladungen: this.sql.exec('SELECT s.name AS von, e.raum FROM einladung e JOIN spieler s ON s.id = e.von WHERE e.an = ?', wer).toArray(),
    });
  }
  /** Meine Lage hat sich geändert: Das sehen alle Freunde und der eigene Clan. */
  zeigeLage(wer) { for (const f of [...this.freundeVon(wer), ...this.clanLeute(wer)]) this.zeigeFreunde(f.id); }

  async webSocketMessage(w, t) {
    if (typeof t !== 'string' || t.length > 2000) return;
    let n;
    try { n = JSON.parse(t); } catch { return; }
    const a = w.deserializeAttachment();
    if (n?.art === '#ich') {
      const s = await this.wer(n.zeichen);
      if (!s) return w.close(4002, 'abgemeldet');
      const davor = this.lage(s.id);
      w.serializeAttachment({ wer: s.id, name: s.name, lage: ['lobby', 'kampf'].includes(n.lage) ? n.lage : 'da', wach: n.wach !== false, sitzung: await summe(n.zeichen) });
      // Schon beim Kommen: Startet der Server neu, erfährt er vom Gehen nichts
      this.merkeZuletzt(s.id);
      this.zeigeFreunde(s.id);
      if (davor !== this.lage(s.id)) this.zeigeLage(s.id);
      return;
    }
    if (!a?.wer || !this.eine('SELECT 1 AS da FROM spieler WHERE id = ?', a.wer)) return;
    if (n?.art === '#lage' && ['da', 'lobby', 'kampf'].includes(n.lage)) {
      const davor = this.lage(a.wer);
      w.serializeAttachment({ ...a, lage: n.lage, wach: n.wach !== false });
      if (davor !== this.lage(a.wer)) this.zeigeLage(a.wer);
    } else if (n?.art === '#clanChat') this.chatte(w, a, n.text);
    else if (n?.art === '#abo') {
      const abo = pruefeAbo(n.abo);
      if (!abo) return;
      const neu = !this.abos(a.wer).length;
      // Höchstens zehn Geräte je Konto. Meldet sich auf einem Gerät jemand anderes an, gehört es ihm.
      this.sql.exec('INSERT OR REPLACE INTO abo VALUES (?, ?, ?, ?, ?, ?, ?)', abo.url, a.wer, a.sitzung, abo.p256dh, abo.auth, n.sprache === 'de' ? 'de' : 'en', Date.now());
      this.sql.exec('DELETE FROM abo WHERE wer = ?1 AND url NOT IN (SELECT url FROM abo WHERE wer = ?1 ORDER BY seit DESC LIMIT 10)', a.wer);
      if (neu) this.zeigeLage(a.wer);
    } else if (n?.art === '#aboWeg') {
      this.sql.exec('DELETE FROM abo WHERE wer = ? AND sitzung = ?', a.wer, a.sitzung);
      this.zeigeLage(a.wer);
    } else if (n?.art === '#freund') this.frage(w, a, n.name);
    else if (n?.art === '#freundWeg') {
      const er = this.sucheName(n.name);
      if (!er) return;
      this.sql.exec('DELETE FROM freund WHERE (a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1)', a.wer, er.id);
      this.zeigeFreunde(a.wer);
      this.zeigeFreunde(er.id);
    } else if (n?.art === '#absage' && typeof n.raum === 'string') {
      const da = this.eine('SELECT 1 AS da FROM einladung WHERE an = ? AND raum = ?', a.wer, n.raum);
      this.sql.exec('DELETE FROM einladung WHERE an = ? AND raum = ?', a.wer, n.raum);
      this.zeigeFreunde(a.wer);
      if (da && n.nein) await this.env.RAEUME.get(this.env.RAEUME.idFromName(n.raum)).abgesagt(a.wer);
    }
  }
  /** Erst der genaue Name. Sonst reichen die Buchstaben und Ziffern, wenn nur einer passt: Pfeile kann kaum jemand tippen. */
  sucheName(name) {
    if (typeof name !== 'string' || name.length > 200) return null;
    const genau = this.eine('SELECT id, name FROM spieler WHERE form = ?', gleichform(name.trim())), kern = schlicht(name);
    if (genau || !kern) return genau ?? null;
    const l = this.sql.exec('SELECT id, name FROM spieler WHERE schlicht = ? LIMIT 2', kern).toArray();
    return l.length === 1 ? l[0] : null;
  }

  /** Freundschaft anfragen. Hat der andere schon gefragt, seid ihr sofort Freunde. */
  frage(w, a, name) {
    const nein = (grund) => this.sage(w, { art: 'freundFehler', grund });
    if (!this.darf(`freund ${a.wer}`, 30, 600_000)) return nein('zuoft');
    const er = this.sucheName(name);
    if (!er) return nein('unbekannt');
    if (er.id === a.wer) return nein('selbst');
    if (this.eine('SELECT 1 AS da FROM freund WHERE a = ?1 AND b = ?2 OR (a = ?2 AND b = ?1 AND ja = 1)', a.wer, er.id)) return nein('schon');
    if (this.eine('SELECT COUNT(*) AS n FROM freund WHERE a = ?1 OR b = ?1', a.wer).n >= 100) return nein('voll');
    if (this.eine('SELECT 1 AS da FROM freund WHERE a = ? AND b = ?', er.id, a.wer)) this.sql.exec('UPDATE freund SET ja = 1 WHERE a = ? AND b = ?', er.id, a.wer);
    else this.sql.exec('INSERT INTO freund VALUES (?, ?, 0)', a.wer, er.id);
    this.sage(w, { art: 'freundOk', name: er.name });
    this.zeigeFreunde(a.wer);
    this.zeigeFreunde(er.id);
  }

  webSocketClose(w, code, grund, sauber) {
    const a = w.deserializeAttachment();
    // Bei einem Funkloch kommt das Ende oft viel später an, dann gilt das letzte Lebenszeichen
    if (a?.wer) this.merkeZuletzt(a.wer, sauber ? undefined : this.ctx.getWebSocketAutoResponseTimestamp(w)?.getTime());
    w.serializeAttachment(null);
    try { w.close(1000); } catch { /* schon zu */ }
    if (a?.wer) this.zeigeLage(a.wer);
  }
  webSocketError(w) { this.webSocketClose(w); }

  /** Vom Raum: Einladung an einen Freund oder jemanden aus dem eigenen Clan. */
  lade(von, name, raum) {
    const er = this.sucheName(name);
    if (!er || ![...this.freundeVon(von), ...this.clanLeute(von)].some((f) => f.id === er.id)) return null;
    this.sql.exec('INSERT OR REPLACE INTO einladung VALUES (?, ?, ?, ?)', er.id, von, raum, Date.now() + 600_000);
    this.zeigeFreunde(er.id);
    this.ctx.waitUntil(this.meldeEinladung(er.id, this.eine('SELECT name FROM spieler WHERE id = ?', von).name, raum));
    return { wer: er.id, name: er.name };
  }
  ladeNicht(wer, raum) { this.sql.exec('DELETE FROM einladung WHERE an = ? AND raum = ?', wer, raum); this.zeigeFreunde(wer); }
  raumZu(raum) {
    const an = this.sql.exec('SELECT an FROM einladung WHERE raum = ?', raum).toArray();
    this.sql.exec('DELETE FROM einladung WHERE raum = ?', raum);
    for (const x of an) this.zeigeFreunde(x.an);
  }
}
