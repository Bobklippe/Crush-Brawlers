// Prüft die Bilder in Wünschen gegen den lokalen Server: Nur das Team legt ab und sieht, die Werkstatt bekommt nur Freigegebenes. Aufruf: node werkzeuge/wunschbild.mjs (Server 8787)
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
const S = 'http://localhost:8787', H = { Origin: 'http://localhost:5173' }, hex = () => randomBytes(32).toString('hex');
let fehler = 0;
const pruefe = (n, ok, m = '') => { if (!ok) fehler++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); };
const ruf = async (z, weg, d = {}) => { const r = await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { ...H, Authorization: `Bearer ${z}`, ...(d instanceof Uint8Array ? { 'Content-Type': weg === 'wton' ? 'audio/wav' : 'image/jpeg' } : {}) }, body: d instanceof Uint8Array ? d : JSON.stringify(d) }); return { status: r.status, ...await r.json() }; };
const neu = async (n) => { const geheim = hex(), k = await ruf('', 'neu', { name: `${n} ${Date.now() % 100000}`, mail: hex(), geheim }); return { ...k, geheim }; };
const bild = new Uint8Array(200_000); bild.set([0xff, 0xd8, 0xff, 0xe0]); for (let i = 4; i < bild.length; i++) bild[i] = i * 7;
const chef = await neu('Bildchef'), fremd = await neu('Fremder'), mit = await neu('Mitglied');
try {
  const c = await ruf(chef.zeichen, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 }); pruefe('Testclan angelegt', c.status === 200, JSON.stringify(c));
  const a = await ruf(chef.zeichen, 'wbild', bild); pruefe('Bild abgelegt', a.nr > 0, JSON.stringify(a));
  const z = await ruf(chef.zeichen, 'wbild', { nr: a.nr }), b = Buffer.from(z.daten ?? '', 'base64'); pruefe('Bild kommt unverändert zurück', b.equals(Buffer.from(bild)), b.length);
  pruefe('Fremder darf nicht ablegen', (await ruf(fremd.zeichen, 'wbild', bild)).status === 403);
  pruefe('Fremder sieht es nicht', (await ruf(fremd.zeichen, 'wbild', { nr: a.nr })).status === 403);
  pruefe('Ohne Anmeldung nichts', (await ruf('', 'wbild', { nr: a.nr })).status === 401 && (await ruf('', 'wbild', bild)).status === 401);
  pruefe('Kein Bild wird abgelehnt', (await ruf(chef.zeichen, 'wbild', new Uint8Array(500))).status === 400);
  pruefe('Zu großes wird abgelehnt', (await ruf(chef.zeichen, 'wbild', new Uint8Array(500_000).fill(255))).status === 413);
  const datei = new URL('../server/.dev.vars', import.meta.url), geheim = existsSync(datei) ? readFileSync(datei, 'utf8').match(/POST_GEHEIM=(\w+)/)?.[1] : '';
  const hole = (k) => fetch(`${S}/bild?nr=${a.nr}`, { headers: { Authorization: `Bearer ${k}` } });
  pruefe('Werkstatt nur mit Schlüssel', (await hole('falsch')).status === 403);
  await ruf(chef.zeichen, 'post', { text: `Schau mal [Bild ${a.nr}]`, art: 'allgemein' });
  if (geheim) pruefe('Werkstatt sieht nichts vor der Freigabe', (await hole(geheim)).status === 404);
  const w = (await ruf(chef.zeichen, 'wunsch')).wuensche.at(-1); await ruf(chef.zeichen, 'wunsch', { tat: 'frei', nr: w.nr, fassung: w.fassung, text: w.text });
  if (geheim) { const r = await hole(geheim); pruefe('Werkstatt sieht es nach der Freigabe', r.status === 200 && (await r.arrayBuffer()).byteLength === bild.length); }
  // Aufnahmen: dieselben Regeln wie bei Bildern
  const wav = new Uint8Array(300_000); wav.set([0x52, 0x49, 0x46, 0x46]); const tn = await ruf(chef.zeichen, 'wton', wav), ton = (k) => fetch(`${S}/ton?nr=${tn.nr}`, { headers: { Authorization: `Bearer ${k}` } }); pruefe('Ton abgelegt', tn.nr > 0, JSON.stringify(tn));
  pruefe('Team hört ihn', Buffer.from((await ruf(chef.zeichen, 'wton', { nr: tn.nr })).daten ?? '', 'base64').length === wav.length);
  pruefe('Fremder hört ihn nicht und legt keinen ab', (await ruf(fremd.zeichen, 'wton', { nr: tn.nr })).status === 403 && (await ruf(fremd.zeichen, 'wton', wav)).status === 403);
  await ruf(chef.zeichen, 'post', { text: `Tilda\n#{"f":"tilda","b":"boden-0","k":[{"q":"eigen","t":${tn.nr}},null]}`, art: 'klang' }); if (geheim) pruefe('Werkstatt hört vor der Freigabe nichts', (await ton(geheim)).status === 404);
  const tw = (await ruf(chef.zeichen, 'wunsch')).wuensche.find((x) => x.art === 'klang'); await ruf(chef.zeichen, 'wunsch', { tat: 'frei', nr: tw.nr, fassung: tw.fassung, text: tw.text }); if (geheim) pruefe('Werkstatt hört ihn nach der Freigabe', (await ton(geheim)).status === 200);
  // Auch Klänge gehen nur über den Chef hinaus, und er kann sie vorher berichtigen
  const zeile = '#{"f":"tilda","b":"boden-0","k":[null,null]}', neuzeile = zeile.replace('tilda', 'onno');
  await ruf(chef.zeichen, 'clan', { tat: 'lade', name: mit.name }); const l = (await ruf(mit.zeichen, 'clan')).ladungen; await ruf(mit.zeichen, 'clan', { tat: 'ja', id: l[0].id });
  await ruf(mit.zeichen, 'post', { text: `Tilda\n${zeile}`, art: 'klang' }); let v = (await ruf(mit.zeichen, 'wunsch')).wuensche.find((x) => x.art === 'klang' && !x.frei); pruefe('Klang-Wunsch in der Liste', v?.bild === zeile, JSON.stringify(v));
  pruefe('Mitglied kann nicht an Claude schicken', (await ruf(mit.zeichen, 'wunsch', { tat: 'frei', nr: v.nr, fassung: v.fassung, text: v.text })).status === 403);
  pruefe('Kaputte Zeile abgelehnt', (await ruf(chef.zeichen, 'wunsch', { tat: 'aendere', nr: v.nr, fassung: v.fassung, text: 'Onno', zeile: 'kaputt' })).status === 400);
  await ruf(chef.zeichen, 'wunsch', { tat: 'aendere', nr: v.nr, fassung: v.fassung, text: 'Onno', zeile: neuzeile }); v = (await ruf(chef.zeichen, 'wunsch')).wuensche.find((x) => x.nr === v.nr); pruefe('Chef berichtigt Text und Klang', v.text === 'Onno' && v.bild === neuzeile);
  const post = async () => (await (await fetch(`${S}/post?nach=0`, { headers: { Authorization: `Bearer ${geheim}` } })).json()).at(-1)?.text;
  if (geheim) pruefe('Vor der Freigabe kommt nichts an', await post() !== `Onno\n${neuzeile}`);
  await ruf(chef.zeichen, 'wunsch', { tat: 'frei', nr: v.nr, fassung: v.fassung, text: v.text }); if (geheim) pruefe('Nach der Freigabe kommt die berichtigte Fassung an', await post() === `Onno\n${neuzeile}`, await post());
} finally { for (const k of [mit, chef, fremd]) if (k.zeichen) await ruf(k.zeichen, 'weg', { geheim: k.geheim }); }
console.log(fehler ? `${fehler} Fehler` : 'Alles gut'); process.exitCode = fehler ? 1 : 0;
