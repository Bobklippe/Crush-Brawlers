// Gemeinsamer Ablauf für alles, was das Team in den Editoren baut: Entwurf, wartet auf den Chef, zurück an den Ersteller, bei Claude, fertig.
// Zuerst für den Musik-Editor: ganze Lieder (`lied`) und Wünsche zu einer Stelle (`stelle`, hängen unter ihrem Lied oder stehen allein).
// Jede Änderung wird eine neue Fassung, die alten bleiben zum Vergleich. An Claude geht nur, was der Clan-Chef schickt.

/** So lange kann der Chef das Abschicken zurücknehmen. Erst danach kommt es in den Briefkasten der Werkstatt. */
export const BEDENKZEIT = 60_000;
const ARTEN = ['lied', 'stelle'], FASSUNGEN = 10, JE_KOPF = 80, GROSS = 14_000;
const fehler = (grund, status = 400) => ({ status, daten: { fehler: grund } });
const sauber = (t, lang) => (typeof t === 'string' ? t.replace(/[^\P{C}\n]/gu, '').trim().slice(0, lang) : '');

export const TAFELN = `
  CREATE TABLE IF NOT EXISTS werk (id INTEGER PRIMARY KEY AUTOINCREMENT, clan TEXT NOT NULL, wer TEXT NOT NULL, art TEXT NOT NULL, eltern INTEGER NOT NULL, ort TEXT NOT NULL, name TEXT NOT NULL, text TEXT NOT NULL, stand TEXT NOT NULL, grund TEXT NOT NULL DEFAULT '', fassung INTEGER NOT NULL DEFAULT 1, zeit INTEGER NOT NULL, ab INTEGER NOT NULL DEFAULT 0, post INTEGER NOT NULL DEFAULT 0);
  CREATE TABLE IF NOT EXISTS werkfassung (werk INTEGER NOT NULL, nr INTEGER NOT NULL, wer TEXT NOT NULL, text TEXT NOT NULL, daten TEXT NOT NULL, zeit INTEGER NOT NULL, PRIMARY KEY (werk, nr));
`;

/** `l` ist das Objekt aus `liste.js` mit Datenbank und Namen. */
export function eingang(l, ich, k) {
  if (!l.imTeam(ich.id)) return fehler('nurTeam', 403);
  const c = l.eine('SELECT c.id, c.chef FROM mitglied m JOIN clan c ON c.id = m.clan WHERE m.wer = ?', ich.id), chef = c.chef === ich.id, jetzt = Date.now();
  const hole = (id) => (Number.isInteger(id) ? l.eine('SELECT * FROM werk WHERE id = ? AND clan = ?', id, c.id) : undefined);
  const sieht = (w) => w && (w.stand !== 'entwurf' || w.wer === ich.id), setze = (id, stand, grund = '', ab = 0) => l.sql.exec('UPDATE werk SET stand = ?, grund = ?, ab = ?, zeit = ? WHERE id = ?', stand, grund, ab, jetzt, id);
  if (k.tat === 'hole') {
    const w = hole(k.id);
    if (!sieht(w)) return fehler('unbekannt', 404);
    const f = l.sql.exec('SELECT nr, wer, zeit FROM werkfassung WHERE werk = ? ORDER BY nr DESC', w.id).toArray(), nr = Number.isInteger(k.fassung) ? k.fassung : w.fassung;
    const d = l.eine('SELECT text, daten FROM werkfassung WHERE werk = ? AND nr = ?', w.id, nr);
    return d ? { status: 200, daten: { ...d, fassung: nr, fassungen: f.map((x) => ({ nr: x.nr, von: l.nameVon(x.wer), zeit: x.zeit })) } } : fehler('unbekannt', 404);
  }
  let neu = 0;
  if (k.tat !== undefined) {
    if (!l.darf(`werk ${ich.id}`, 200, 600_000)) return fehler('zuoft', 429);
    if (k.tat === 'lege') {
      const alt = k.id === undefined ? null : hole(k.id), text = sauber(k.text, 1500), name = sauber(k.name, 40).replaceAll('\n', ' '), stand = k.stand === 'chef' ? 'chef' : 'entwurf';
      if (!ARTEN.includes(k.art) || !/^[a-z]{2,20}$/.test(k.ort) || !name || typeof k.daten !== 'string' || k.daten.length > GROSS || /\p{C}/u.test(k.daten)) return fehler('eingabe');
      try { if (typeof JSON.parse(k.daten) !== 'object') return fehler('eingabe'); } catch { return fehler('eingabe'); }
      if (k.id !== undefined) {
        if (!alt || alt.fassung !== k.fassung || alt.art !== k.art || ['claude', 'fertig'].includes(alt.stand)) return fehler('veraltet', 409);
        if (!chef && alt.wer !== ich.id) return fehler('nurChef', 403);
        // Hat der Chef etwas Fremdes geändert, bleibt es bei ihm liegen und wird kein Entwurf
        const wohin = alt.wer === ich.id ? stand : alt.stand;
        l.sql.exec('UPDATE werk SET name = ?, text = ?, stand = ?, grund = ?, fassung = fassung + 1, zeit = ? WHERE id = ?', name, text, wohin, wohin === 'zurueck' ? alt.grund : '', jetzt, alt.id);
        neu = alt.id;
      } else {
        const eltern = hole(k.eltern);
        if (l.eine('SELECT COUNT(*) AS n FROM werk WHERE wer = ?', ich.id).n >= JE_KOPF) return fehler('zuoft', 429);
        l.sql.exec('INSERT INTO werk (clan, wer, art, eltern, ort, name, text, stand, zeit) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', c.id, ich.id, k.art, k.art === 'stelle' && eltern?.art === 'lied' ? eltern.id : 0, k.ort, name, text, stand, jetzt);
        neu = l.eine('SELECT last_insert_rowid() AS id').id;
      }
      const w = hole(neu);
      l.sql.exec('INSERT OR REPLACE INTO werkfassung VALUES (?, ?, ?, ?, ?, ?)', w.id, w.fassung, ich.id, text, k.daten, jetzt);
      // Die erste Fassung bleibt immer, damit man sieht, wo der Ersteller angefangen hat
      l.sql.exec('DELETE FROM werkfassung WHERE werk = ? AND nr > 1 AND nr <= ?', w.id, w.fassung - FASSUNGEN);
    } else if (k.tat === 'claude' || k.tat === 'doch') {
      if (!chef) return fehler('nurChef', 403);
      const alle = Array.isArray(k.ids) ? k.ids.slice(0, 50).map(hole) : [];
      if (!alle.length || alle.some((w) => !w || w.stand !== (k.tat === 'doch' ? 'claude' : 'chef') || (k.tat === 'doch' && w.post))) return fehler('veraltet', 409);
      for (const w of alle) if (k.tat === 'claude') setze(w.id, 'claude', '', jetzt + BEDENKZEIT); else setze(w.id, 'chef');
    } else {
      const w = hole(k.id);
      if (!sieht(w)) return fehler('veraltet', 409);
      if (!chef && (w.wer !== ich.id || k.tat === 'zurueck')) return fehler('nurChef', 403);
      if (k.tat === 'weg') {
        if (w.stand === 'claude') return fehler('veraltet', 409);
        for (const x of [w.id, ...l.sql.exec('SELECT id FROM werk WHERE eltern = ? AND stand IN (?, ?) AND wer = ?', w.id, 'entwurf', 'zurueck', w.wer).toArray().map((y) => y.id)]) { l.sql.exec('DELETE FROM werkfassung WHERE werk = ?', x); l.sql.exec('DELETE FROM werk WHERE id = ?', x); }
        l.sql.exec('UPDATE werk SET eltern = 0 WHERE eltern = ?', w.id);
      } else if (k.tat === 'zurueck') {
        const grund = sauber(k.grund, 400);
        if (w.stand !== 'chef') return fehler('veraltet', 409);
        if (!grund) return fehler('eingabe');
        setze(w.id, 'zurueck', grund);
      } else if (k.tat === 'vorlegen') { if (!['entwurf', 'zurueck'].includes(w.stand)) return fehler('veraltet', 409); setze(w.id, 'chef'); } else if (k.tat === 'fertig') { if (w.stand !== 'claude' || !w.post) return fehler('veraltet', 409); setze(w.id, 'fertig'); } else return fehler('eingabe');
    }
  }
  const werke = l.sql.exec("SELECT * FROM werk WHERE clan = ? AND (stand != 'entwurf' OR wer = ?) ORDER BY zeit DESC LIMIT 400", c.id, ich.id).toArray();
  return { status: 200, daten: { chef, ...(neu && { id: neu }), werke: werke.map((w) => ({ id: w.id, art: w.art, eltern: w.eltern, ort: w.ort, name: w.name, von: l.nameVon(w.wer), mein: w.wer === ich.id, text: w.text, stand: w.stand, grund: w.grund, fassung: w.fassung, zeit: w.zeit, doch: w.stand === 'claude' && !w.post })) } };
}

/** Legt in den Briefkasten, was der Chef vor mehr als einer Minute geschickt hat. Läuft, sobald die Werkstatt nachsieht. */
export function stelleZu(l) {
  for (const w of l.sql.exec("SELECT * FROM werk WHERE stand = 'claude' AND post = 0 AND ab <= ? ORDER BY ab, id", Date.now()).toArray()) {
    const d = l.eine('SELECT daten FROM werkfassung WHERE werk = ? AND nr = ?', w.id, w.fassung), eltern = w.eltern ? l.eine('SELECT name FROM werk WHERE id = ?', w.eltern) : null;
    const kopf = w.art === 'lied' ? `Musik-Editor, ganzes Lied „${w.name}“ für ${w.ort}, Fassung ${w.fassung}` : `Musik-Editor, Stellenwunsch zu ${w.ort}${eltern ? `, Lied „${eltern.name}“` : ''}: ${w.name}`;
    l.sql.exec('INSERT INTO post (wer, name, text, zeit) VALUES (?, ?, ?, ?)', w.wer, l.nameVon(w.wer), `${kopf}${w.text ? `\n„${w.text}“` : ''}\n#${d?.daten ?? '{}'}`, Date.now());
    l.sql.exec('UPDATE werk SET post = (SELECT MAX(nr) FROM post) WHERE id = ?', w.id);
  }
}
/** Claude meldet über den Briefkasten, dass etwas eingebaut ist. */
export function erledigt(l, post, grund) {
  const w = l.eine('SELECT id FROM werk WHERE post = ?', post);
  if (!w) return false;
  l.sql.exec("UPDATE werk SET stand = 'fertig', grund = ?, zeit = ? WHERE id = ?", sauber(grund, 400), Date.now(), w.id);
  return true;
}
export function loescheWerke(l, wer) { l.sql.exec('DELETE FROM werkfassung WHERE werk IN (SELECT id FROM werk WHERE wer = ?1) OR wer = ?1', wer); l.sql.exec('UPDATE werk SET eltern = 0 WHERE eltern IN (SELECT id FROM werk WHERE wer = ?)', wer); l.sql.exec('DELETE FROM werk WHERE wer = ?', wer); }
/** Alle Texte, in denen ein Anhang stehen kann, damit er nicht aufgeräumt wird. */
export const werktexte = (l) => l.sql.exec("SELECT text || ' ' || daten AS t FROM werkfassung").toArray();
