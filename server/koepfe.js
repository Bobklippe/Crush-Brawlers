// Köpfe aus dem Gesichtseditor: speichern für den ganzen Clan, ältere Fassungen, und welcher Kopf im Spiel gilt.
// Anders als im Eingang (`eingang.js`) gibt es keine versteckten Entwürfe: Jeder im Team sieht und lädt alles. Ändern darf nur, wer ihn gemacht hat, und der Clan-Chef.
const FIGUREN = ['tilda', 'onno', 'adnaya', 'kai', 'sojina'], FASSUNGEN = 10, JE_KOPF = 100;
const fehler = (grund, status = 400) => ({ status, daten: { fehler: grund } });
const ganz = (z, a, b) => Number.isInteger(z) && z >= a && z <= b;

export const KOPFTAFELN = `
  CREATE TABLE IF NOT EXISTS kopf (id INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, figur TEXT NOT NULL, name TEXT NOT NULL, daten TEXT NOT NULL, fassung INTEGER NOT NULL DEFAULT 1, zeit INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS kopffassung (kopf INTEGER NOT NULL, nr INTEGER NOT NULL, daten TEXT NOT NULL, PRIMARY KEY (kopf, nr));
  CREATE TABLE IF NOT EXISTS spielkopf (figur TEXT PRIMARY KEY, kopf INTEGER NOT NULL, fassung INTEGER NOT NULL, daten TEXT NOT NULL, zeit INTEGER NOT NULL);
`;

/** Ein Kopf ist nur eine kurze Liste ganzer Zahlen. Alles andere fliegt raus, denn er landet auf den Geräten aller Spieler. */
export function pruefeKopfdaten(roh) {
  let k;
  try { k = JSON.parse(typeof roh === 'string' && roh.length <= 6000 ? roh : ''); } catch { return null; }
  if (!k || k.fassung !== 1 || !k.werte || typeof k.werte !== 'object' || Array.isArray(k.werte) || !/^[a-z]{0,20}$/.test(k.stil) || !ganz(k.staerke, 0, 100)) return null;
  const w = Object.entries(k.werte);
  if (w.length > 200 || w.some(([id, z]) => !/^[A-Za-z]{2,30}$/.test(id) || !ganz(z, -100, 100))) return null;
  return JSON.stringify({ fassung: 1, werte: Object.fromEntries(w), stil: k.stil, staerke: k.staerke });
}

/** Was jedes Gerät beim Start holt, auch ohne Konto. */
export const spielkoepfe = (l) => Object.fromEntries(l.sql.exec('SELECT figur, daten FROM spielkopf').toArray().map((s) => [s.figur, JSON.parse(s.daten)]));

/** `l` ist das Objekt aus `liste.js` mit Datenbank und Namen. */
export function koepfe(l, ich, k) {
  if (!l.imTeam(ich.id)) return fehler('nurTeam', 403);
  const c = l.eine('SELECT c.id, c.chef FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', ich.id), chef = c.chef === ich.id, jetzt = Date.now();
  const hole = (id) => (Number.isInteger(id) ? l.eine('SELECT * FROM kopf WHERE id = ? AND clan = ?', id, c.id) : undefined);
  if (k.tat === 'hole') {
    const d = hole(k.id) && ganz(k.fassung, 1, 1e9) && l.eine('SELECT daten FROM kopffassung WHERE kopf = ? AND nr = ?', k.id, k.fassung);
    return d ? { status: 200, daten: d } : fehler('unbekannt', 404);
  }
  let neu = 0;
  if (k.tat !== undefined) {
    if (!l.darf(`kopf ${ich.id}`, 200, 600_000)) return fehler('zuoft', 429);
    if (k.tat === 'lege') {
      const daten = pruefeKopfdaten(k.daten), name = typeof k.name === 'string' ? k.name.replace(/\p{C}/gu, '').trim().slice(0, 40) : '';
      if (!FIGUREN.includes(k.figur) || !name || !daten) return fehler('eingabe');
      if (k.id !== undefined) {
        const alt = hole(k.id);
        if (!alt || alt.fassung !== k.fassung || alt.figur !== k.figur) return fehler('veraltet', 409);
        if (!chef && alt.wer !== ich.id) return fehler('nurChef', 403);
        l.sql.exec('UPDATE kopf SET name = ?, daten = ?, fassung = fassung + 1, zeit = ? WHERE id = ?', name, daten, jetzt, alt.id);
        neu = alt.id;
      } else {
        if (l.eine('SELECT COUNT(*) AS n FROM kopf WHERE wer = ?', ich.id).n >= JE_KOPF) return fehler('zuoft', 429);
        l.sql.exec('INSERT INTO kopf (clan, wer, figur, name, daten, zeit) VALUES (?, ?, ?, ?, ?, ?)', c.id, ich.id, k.figur, name, daten, jetzt);
        neu = l.eine('SELECT last_insert_rowid() AS id').id;
      }
      const nr = hole(neu).fassung;
      l.sql.exec('INSERT OR REPLACE INTO kopffassung VALUES (?, ?, ?)', neu, nr, daten);
      // Die erste Fassung bleibt immer, und die, die im Spiel gilt
      l.sql.exec('DELETE FROM kopffassung WHERE kopf = ?1 AND nr > 1 AND nr <= ?2 AND nr NOT IN (SELECT fassung FROM spielkopf WHERE kopf = ?1)', neu, nr - FASSUNGEN);
    } else if (k.tat === 'weg') {
      const w = hole(k.id);
      if (!w) return fehler('veraltet', 409);
      if (!chef && w.wer !== ich.id) return fehler('nurChef', 403);
      // Was gerade im Spiel gilt, muss erst heraus
      if (l.eine('SELECT 1 AS da FROM spielkopf WHERE kopf = ?', w.id)) return fehler('veraltet', 409);
      l.sql.exec('DELETE FROM kopffassung WHERE kopf = ?', w.id); l.sql.exec('DELETE FROM kopf WHERE id = ?', w.id);
    } else if (k.tat === 'spiel') {
      if (!chef) return fehler('nurChef', 403);
      const w = hole(k.id), d = w && ganz(k.fassung, 1, 1e9) && l.eine('SELECT daten FROM kopffassung WHERE kopf = ? AND nr = ?', w.id, k.fassung);
      if (!d) return fehler('veraltet', 409);
      // Eine Abschrift: Wer den Kopf später weiter verändert, ändert damit nicht das Spiel
      l.sql.exec('INSERT OR REPLACE INTO spielkopf VALUES (?, ?, ?, ?, ?)', w.figur, w.id, k.fassung, d.daten, jetzt);
    } else if (k.tat === 'alt') {
      if (!chef) return fehler('nurChef', 403);
      if (!FIGUREN.includes(k.figur)) return fehler('eingabe');
      l.sql.exec('DELETE FROM spielkopf WHERE figur = ?', k.figur);
    } else return fehler('eingabe');
  }
  const gilt = new Map(l.sql.exec('SELECT kopf, fassung FROM spielkopf').toArray().map((s) => [s.kopf, s.fassung]));
  return { status: 200, daten: { chef, ...(neu && { id: neu }), koepfe: l.sql.exec('SELECT * FROM kopf WHERE clan = ? ORDER BY zeit DESC LIMIT 300', c.id).toArray().map((w) => ({ id: w.id, figur: w.figur, name: w.name, von: l.nameVon(w.wer), mein: w.wer === ich.id, fassung: w.fassung, zeit: w.zeit, daten: w.daten, spiel: gilt.get(w.id) ?? 0 })) } };
}
/** Beim Löschen eines Kontos gehen auch seine Köpfe. Ein Kopf, der im Spiel gilt, bleibt als namenlose Abschrift. */
export function loescheKoepfe(l, wer) { l.sql.exec('DELETE FROM kopffassung WHERE kopf IN (SELECT id FROM kopf WHERE wer = ?)', wer); l.sql.exec('DELETE FROM kopf WHERE wer = ?', wer); }
