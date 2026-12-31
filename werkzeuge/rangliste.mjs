import './knapp.mjs';
// Prüft Konten, Wertung, Lobby, Freunde, Abbruch und Betrugsversuche am Server. Aufruf: node werkzeuge/rangliste.mjs [http://localhost:8787]
// Nur lokal benutzen: Es entstehen Testkonten, die am Ende wieder gelöscht werden.
const [server = 'http://localhost:8787'] = process.argv.slice(2);
const Origin = 'http://localhost:5173';
let fehler = 0;
const pruefe = (n, ok, mehr = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : JSON.stringify(mehr)); if (!ok) fehler++; };
const hex = () => [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, '0')).join('');
const ruf = async (weg, k = {}, zeichen = '', herkunft = Origin) => { const r = await fetch(`${server}/konto/${weg}`, { method: 'POST', headers: { Origin: herkunft, Authorization: `Bearer ${zeichen}` }, body: JSON.stringify(k) }); return { s: r.status, ...(r.headers.get('content-type')?.includes('json') ? await r.json() : {}) }; };
const nr = Date.now() % 100000;
const A = { mail: hex(), geheim: hex(), name: `Test A${nr}` }, B = { mail: hex(), geheim: hex(), name: `Test B${nr}` };
const a = await ruf('neu', A), b = await ruf('neu', B);
pruefe('Zwei Konten entstehen', a.s === 200 && b.s === 200 && a.name === A.name, [a, b]);
pruefe('Name ist vergeben, auch anders geschrieben', (await ruf('neu', { ...A, mail: hex(), name: A.name.toUpperCase().replace(' ', '') })).fehler === 'vergeben');
pruefe('Zweites Konto mit derselben E-Mail geht nicht', (await ruf('neu', { ...A, name: `Neu ${nr}` })).fehler === 'konto');
pruefe('Schlechter Name wird abgelehnt', (await ruf('neu', { mail: hex(), geheim: hex(), name: 'a\u200bb' })).fehler === 'name');
{ const r = await ruf('an', { mail: A.mail, geheim: hex() }); pruefe('Falsches Passwort wird abgelehnt', r.s === 403, r); }
const a2 = await ruf('an', A); pruefe('Anmelden klappt', a2.s === 200 && a2.zeichen !== a.zeichen);
pruefe('Fremde Seiten dürfen nicht', (await ruf('liste', {}, '', 'https://example.com')).s === 403);
pruefe('Ohne Anmeldung kein Profil', (await ruf('ich', {}, hex())).s === 401);
const antworten = JSON.stringify([a, a2, await ruf('ich', {}, a.zeichen), await ruf('liste')]);
pruefe('Prüfwerte verlassen den Server nie', !antworten.includes(A.mail) && !antworten.includes(A.geheim));

const warte = (ms) => new Promise((r) => setTimeout(r, ms * 2));   // reichlich, der Server am PC ist mal langsam
const rein = (raum, ich) => new Promise((ok) => { const w = new WebSocket(`${server.replace('http', 'ws')}/raum/${raum}?ich=${ich}`, { headers: { Origin } }); w.post = []; w.onmessage = (e) => { if (typeof e.data === 'string') w.post.push(JSON.parse(e.data)); }; w.sage = (n) => w.send(JSON.stringify(n)); w.onopen = () => ok(w); });
const letzte = (w, art) => w.post.filter((n) => n.art === art).at(-1);
let zaehler = 0;
const lobby = (w) => letzte(w, 'lobby');
const hallo = async (raum, ich, zeichen, figur = 'tilda', mehr = {}) => { const w = await rein(raum, ich); w.zu = null; w.onclose = (e) => { w.zu = e.code; }; w.sage({ art: '#hallo', zeichen, figur, fassung: 'f', ...mehr }); await warte(200); return w; };
const neuerRaum = () => `TEST${String(nr).padStart(5, '0')}${'ABCDEFGHJKLMNPQRSTUVWXYZ'[zaehler++]}`.replace(/[01]/g, 'X');
async function kampf(za, zb) {
  const raum = neuerRaum(), x = await hallo(raum, 'x', za), y = await hallo(raum, 'y', zb, 'onno');
  y.sage({ art: '#setze', bereit: true }); await warte(120); x.sage({ art: '#start' }); await warte(200);
  return { x, y, id: letzte(x, 'start')?.startwert, raum, zu: () => { x.close(); y.close(); } };
}
let k = await kampf(a.zeichen, b.zeichen);
pruefe('Beide Namen stehen in der Lobby, Kampf zählt', lobby(k.y)?.wertet && lobby(k.y).leute[0].name === A.name && lobby(k.y).chef === 0, k.y.post);
pruefe('Startschuss kommt bei beiden gleich an', k.id > 0 && JSON.stringify(letzte(k.x, 'start')) === JSON.stringify(letzte(k.y, 'start')));
k.x.sage({ art: '#ende', kampf: k.id, plaetze: [1, 2] }); await warte(150);
pruefe('Ein behaupteter Sieg allein zählt nicht', !letzte(k.x, 'gewertet'));
k.y.sage({ art: '#ende', kampf: k.id, plaetze: [1, 2] }); await warte(200);
pruefe('Bestätigt: Sieger plus, Verlierer minus', JSON.stringify(letzte(k.x, 'gewertet')?.punkte) === '[[1000,1024],[1000,976]]', letzte(k.x, 'gewertet'));
k.y.sage({ art: '#ende', kampf: k.id, plaetze: [1, 2] }); await warte(150);
pruefe('Derselbe Kampf zählt nur einmal', k.x.post.filter((n) => n.art === 'gewertet').length === 1); k.zu();
k = await kampf(a.zeichen, b.zeichen);
k.x.sage({ art: '#ende', kampf: k.id, plaetze: [1, 2] }); k.y.sage({ art: '#ende', kampf: k.id, plaetze: [2, 1] }); await warte(200);
pruefe('Behaupten beide den Sieg, zählt es nicht', !letzte(k.x, 'gewertet') && !letzte(k.y, 'gewertet')); k.zu();
k = await kampf(a.zeichen, a2.zeichen);
pruefe('Gegen sich selbst zählt es nicht', lobby(k.x)?.wertet === false); k.zu();
k = await kampf(a.zeichen, '');
pruefe('Ohne Anmeldung des anderen zählt es nicht', lobby(k.x)?.wertet === false); k.zu();

// Spielerbild
{
  pruefe('Ohne Wahl zeigt das Bild die stärkste Figur', JSON.stringify((await ruf('ich', {}, b.zeichen)).bild) === '{"figur":"onno","kleid":0}', (await ruf('ich', {}, b.zeichen)).bild);
  const r = await ruf('bild', { figur: 'adnaya', kleid: 3 }, a.zeichen); pruefe('Bild lässt sich setzen', r.s === 200 && r.bild?.figur === 'adnaya' && r.bild.kleid === 3 && r.name === A.name, r);
  for (const x of [{ figur: 'adnaya', kleid: 8 }, { figur: 'tilda', kleid: -1 }, { figur: 'tilda', kleid: '1' }, { figur: 'x 1', kleid: 1 }, {}]) pruefe(`Unsinn als Bild wird abgelehnt ${JSON.stringify(x)}`, (await ruf('bild', x, a.zeichen)).fehler === 'eingabe');
  pruefe('Ohne Anmeldung kein Bild', (await ruf('bild', { figur: 'tilda', kleid: 1 })).s === 401);
  const alle = (await ruf('liste', { figur: 'alle' })).zeilen.find((z) => z.name === A.name), nur = (await ruf('liste', { figur: 'tilda' })).zeilen.find((z) => z.name === A.name);
  pruefe('„Alle“ zeigt das gewählte Bild, der Figurenreiter die Figur', alle?.bild?.figur === 'adnaya' && alle.bild.kleid === 3 && nur && !nur.bild && nur.figur === 'tilda', [alle, nur]);
}

// Große Runden: alle zählen, egal wie viele und mit welchen Regeln
{
  const C = { mail: hex(), geheim: hex(), name: `Test C${nr}` }, c = await ruf('neu', C);
  const punkteVon = async (x) => { const w = (await ruf('ich', {}, x.zeichen)).werte.tilda; return [w.punkte, w.siege, w.niederlagen]; };
  const gross = async (wer, regeln = {}, teams = []) => {
    const raum = neuerRaum(), l = [];
    for (let i = 0; i < wer.length; i++) l.push(await hallo(raum, `g${i}`, wer[i]));
    l[0].sage({ art: '#regeln', ...regeln }); await warte(80);
    for (let i = 0; i < l.length; i++) l[i].sage({ art: '#setze', bereit: i > 0, ...(regeln.modus === 'teams' ? { team: teams[i] } : {}) });
    await warte(150); const zaehlt = lobby(l[0]).wertet; l[0].sage({ art: '#start' }); await warte(200);
    const id = letzte(l[0], 'start')?.startwert;
    return { l, id, zaehlt, melde: async (i, plaetze) => { l[i].sage({ art: '#ende', kampf: id, plaetze }); await warte(120); }, aus: () => letzte(l[0], 'gewertet')?.punkte, zu: async () => { for (const x of l) if (x.zu === null) x.sage({ art: '#tschuess' }); await warte(150); } };
  };
  const vor = [await punkteVon(a), await punkteVon(b), await punkteVon(c)];
  let g = await gross([a.zeichen, b.zeichen, c.zeichen, ''], { leben: 2 });
  pruefe('Zu viert mit einem Gast und zwei Leben zählt', g.zaehlt && letzte(g.l[0], 'start').wertet);
  await g.melde(0, [1, 2, 4, 3]); pruefe('Einer allein entscheidet nicht', !g.aus());
  await g.melde(2, [4, 2, 1, 3]); await g.melde(3, [4, 3, 2, 1]); pruefe('Gäste stimmen nicht mit', !g.aus());
  await g.melde(1, [1, 2, 4, 3]); const p = g.aus();
  pruefe('Die Mehrheit gilt: Erster plus, Letzter minus, Gast ohne Punkte', p?.[0][1] > p?.[0][0] && p[2][1] < p[2][0] && p[3] === null, p);
  const nach = [await punkteVon(a), await punkteVon(b), await punkteVon(c)];
  pruefe('Siege und Niederlagen stimmen', nach[0][1] === vor[0][1] + 1 && nach[1][2] === vor[1][2] + 1 && nach[2][2] === vor[2][2] + 1, [vor, nach]); await g.zu();
  g = await gross([a.zeichen, b.zeichen, c.zeichen]);
  g.l[2].sage({ art: '#tschuess' }); await warte(150); pruefe('Geht einer, kämpfen die anderen weiter', !g.aus());
  await g.melde(0, [2, 1, 3]); await g.melde(1, [2, 1, 3]); pruefe('Und er wird Letzter', g.aus()?.[2]?.[1] < g.aus()?.[2]?.[0], g.aus()); await g.zu();
  g = await gross([a.zeichen, b.zeichen, c.zeichen]);
  await g.melde(0, [1, 2, 3]); await g.melde(1, [2, 1, 3]); await g.melde(2, [3, 2, 1]); await g.melde(1, [1, 2, 3]);
  pruefe('Sagen alle etwas anderes, zählt es nicht', !g.aus()); await g.zu();
  g = await gross([a.zeichen, b.zeichen, c.zeichen, ''], { modus: 'teams' }, [0, 0, 1, 1]);
  const s = letzte(g.l[0], 'start'), team = s.teams.map((t) => (t === s.teams[0] ? 1 : 2));
  g.l[0].sage({ art: '#raus', sitz: 2 }); await warte(120); pruefe('Mitten im Kampf kann niemand hinausgeworfen werden', g.l[2].zu === null);
  g.l[1].sage({ art: '#tschuess' }); await warte(120); await g.melde(0, team); await g.melde(2, team); const q = g.aus();
  pruefe('Teams zählen, wer sein Team im Stich lässt, verliert', g.zaehlt && q?.[0][1] >= q?.[0][0] && q[1][1] < q[1][0], q); await g.zu();
  g = await gross([a.zeichen, b.zeichen, ''], { modus: 'teams' }, [0, 0, 1]); pruefe('Alle Konten in einem Team zählt nicht', g.zaehlt === false, lobby(g.l[0]).leute.map((m) => [m.name, m.team])); await g.zu();
  await ruf('weg', { mail: C.mail, geheim: C.geheim }, c.zeichen);
}

// Lobby mit sechs Leuten
{
  const raum = neuerRaum(), l = [];
  for (let i = 0; i < 6; i++) l.push(await hallo(raum, `p${i}`, i ? '' : a.zeichen, i % 2 ? 'onno' : 'tilda'));
  pruefe('Sechs passen hinein, der erste ist Anführer', lobby(l[0]).leute.length === 6 && lobby(l[5]).chef === 0 && lobby(l[5]).ich === 5);
  const siebter = await hallo(raum, 'p8', ''); pruefe('Der Siebte nicht', siebter.zu === 4000, siebter.zu);
  l[1].sage({ art: '#regeln', leben: 5 }); await warte(80); pruefe('Nur der Anführer stellt ein', lobby(l[0]).leben === 3);
  l[0].sage({ art: '#regeln', leben: 2, modus: 'teams', schritt: 'kampf' }); await warte(80); pruefe('Regeln kommen bei allen an', lobby(l[5]).leben === 2 && lobby(l[5]).modus === 'teams' && lobby(l[5]).schritt === 'kampf');
  l[0].sage({ art: '#start' }); await warte(80); pruefe('Start erst, wenn alle bereit sind', !letzte(l[0], 'start'));
  l[0].sage({ art: '#krone', sitz: 3 }); await warte(80); pruefe('Krone ist nur angeboten', lobby(l[3]).krone === 3 && lobby(l[3]).chef === 0);
  l[3].sage({ art: '#kroneAntwort', ja: false }); await warte(80); pruefe('Ablehnen lässt alles beim Alten', lobby(l[0]).chef === 0 && lobby(l[0]).krone === -1 && letzte(l[0], 'hinweis')?.was === 'kroneNein');
  l[0].sage({ art: '#krone', sitz: 3 }); await warte(80); l[3].sage({ art: '#kroneAntwort', ja: true }); await warte(80); pruefe('Annehmen macht zum Anführer', lobby(l[0]).chef === 3);
  l[3].sage({ art: '#raus', sitz: 5 }); await warte(150); pruefe('Anführer kann entfernen', l[5].zu === 4003 && lobby(l[0]).leute.length === 5);
  for (const i of [0, 1, 2, 4]) l[i].sage({ art: '#setze', bereit: true }); await warte(150);
  l[3].sage({ art: '#start' }); await warte(150);
  const s = letzte(l[4], 'start'); pruefe('Teams stehen beisammen', s && s.teams.join() === [...s.teams].sort().join() && new Set(s.teams).size === 2 && s.leben === 2, s);
  l[3].sage({ art: '#tschuess' }); await warte(150);
  pruefe('Geht der Anführer, übernimmt der Dienstälteste', lobby(l[1]).chef === 0 && lobby(l[1]).leute.length === 4 && letzte(l[1], 'hinweis')?.was === 'neuerChef');
  const raus = { art: '#ausstieg', kampf: s.startwert, wer: s.sitze.indexOf(3), ab: 40, letzte: [[0, 0, 0]] };
  l[0].sage(raus); l[1].sage({ ...raus, ab: 44 }); await warte(150);
  pruefe('Nur ein Ausscheiden gilt', l[2].post.filter((n) => n.art === 'ausstieg').length === 1 && letzte(l[2], 'ausstieg').ab === 40);
  // Spielpaket über den Server an zwei Sitze zugleich
  let kam = []; for (const i of [1, 2]) { l[i].binaryType = 'arraybuffer'; const alt = l[i].onmessage; l[i].onmessage = (e) => (typeof e.data === 'string' ? alt(e) : kam.push([i, ...new Uint8Array(e.data)].join())); }
  l[0].send(new Uint8Array([1, 0, 2, 7, 8, 2, 0, 1, 9])); await warte(100); pruefe('Bündel wird richtig verteilt', kam.sort().join(' ') === '1,0,7,8 2,0,9', kam);
  // Funkloch: grau, dann wieder da
  l[4].close(); await warte(150); pruefe('Leitung weg heißt erst einmal nur grau', lobby(l[0]).leute.find((m) => m.sitz === 4)?.da === false);
  const wieder = await hallo(raum, 'p4', ''); pruefe('Nach dem Funkloch derselbe Platz, Startschuss kommt nach', lobby(wieder).ich === 4 && letzte(wieder, 'start')?.startwert === s.startwert && !!letzte(wieder, 'ausstieg'));
  for (const w of [...l, wieder]) if (w.zu === null) w.sage({ art: '#tschuess' });
}

// Freunde
{
  const freunde = async (zeichen) => { const w = new WebSocket(`${server.replace('http', 'ws')}/freunde`, { headers: { Origin } }); w.post = []; w.zu = null; w.onclose = (e) => { w.zu = e.code; }; w.onmessage = (e) => w.post.push(JSON.parse(e.data)); w.sage = (n) => w.send(JSON.stringify(n)); await new Promise((r) => { w.onopen = r; }); w.sage({ art: '#ich', zeichen }); await warte(200); return w; };
  const stand = (w) => letzte(w, 'freunde');
  const falsch = await freunde(hex()); pruefe('Ohne Konto keine Freundesliste', falsch.zu === 4002, falsch.zu);
  const fa = await freunde(a.zeichen); let fb = await freunde(b.zeichen);
  fa.sage({ art: '#freund', name: 'Gibt es nicht' }); await warte(100); pruefe('Unbekannter Name', letzte(fa, 'freundFehler')?.grund === 'unbekannt');
  fa.sage({ art: '#freund', name: A.name }); await warte(100); pruefe('Nicht mit sich selbst', letzte(fa, 'freundFehler')?.grund === 'selbst');
  const raum = neuerRaum(), x = await hallo(raum, 'x', a.zeichen);
  x.sage({ art: '#lade', name: B.name }); await warte(150); pruefe('Fremde kann man nicht einladen', lobby(x).geladen.length === 0 && !stand(fb).einladungen.length);
  fa.sage({ art: '#freund', name: B.name.toLowerCase() }); await warte(150);
  pruefe('Anfrage kommt an, man ist noch nicht befreundet', stand(fb).anfragen[0] === A.name && !stand(fb).freunde.length && stand(fa).gefragt[0] === B.name);
  fb.sage({ art: '#freund', name: A.name }); await warte(150);
  pruefe('Angenommen: beide sehen sich online', stand(fa).freunde[0]?.lage === 'da' && stand(fb).freunde[0]?.name === A.name, stand(fa));
  fb.sage({ art: '#lage', lage: 'kampf' }); await warte(100); pruefe('Freunde sehen, wer kämpft', stand(fa).freunde[0].lage === 'kampf');
  fb.close(); await warte(200); pruefe('Freunde sehen, wer geht', stand(fa).freunde[0].lage === 'weg');
  x.sage({ art: '#lade', name: B.name }); await warte(150); pruefe('Eingeladener steht grau in der Lobby', lobby(x).geladen[0] === B.name);
  fb = await freunde(b.zeichen); pruefe('Einladung wartet, bis er online kommt', stand(fb).einladungen[0]?.raum === raum && stand(fb).einladungen[0].von === A.name);
  fb.sage({ art: '#absage', raum, nein: true }); await warte(200); pruefe('Absage nimmt ihn aus der Lobby', lobby(x).geladen.length === 0 && letzte(x, 'hinweis')?.was === 'absage' && !stand(fb).einladungen.length);
  x.sage({ art: '#lade', name: B.name }); await warte(150); const y = await hallo(raum, 'y', b.zeichen); fb.sage({ art: '#absage', raum }); await warte(100);
  pruefe('Annehmen: beide in derselben Lobby', lobby(x).leute.length === 2 && lobby(x).geladen.length === 0 && lobby(y).leute[0].name === A.name);
  y.sage({ art: '#tschuess' }); await warte(80); x.sage({ art: '#lade', name: B.name }); await warte(100); x.sage({ art: '#tschuess' }); await warte(200); pruefe('Ist die Lobby leer, verfällt die Einladung', !stand(fb).einladungen.length);
  pruefe('Freundesliste verrät keine Prüfwerte', !JSON.stringify([fa.post, fb.post]).match(/[0-9a-f]{24}/));
  fb.sage({ art: '#freundWeg', name: A.name }); await warte(150); pruefe('Freund entfernen gilt für beide', !stand(fa).freunde.length && !stand(fb).freunde.length);
  fa.close(); fb.close();
}
const l = await ruf('liste'), lo = await ruf('liste', { figur: 'onno' });
for (const [wer, zeichen] of [[A.name, a.zeichen], [B.name, b.zeichen]]) {
  const p = await ruf('ich', {}, zeichen), g = Object.values(p.werte).filter((w) => w.siege + w.niederlagen > 0), soll = Math.round(g.reduce((n, w) => n + w.punkte, 0) / g.length), z = (await ruf('liste', { figur: 'alle' })).zeilen;
  pruefe(`„Alle“ zeigt den Durchschnitt aus ${g.length} Figuren`, p.schnitt === soll && z.find((q) => q.name === wer)?.punkte === soll && p.platz === z.filter((q) => q.punkte > soll).length + 1, [g, soll, p.schnitt, p.platz]);
}
pruefe('Rangliste ist sortiert und zeigt nur Namen', l.zeilen.findIndex((z) => z.name === A.name) < l.zeilen.findIndex((z) => z.name === B.name) && Object.keys(l.zeilen[0]).sort().join() === 'bild,clan,figur,name,niederlagen,punkte,siege', l);
pruefe('Je Figur eine eigene Liste', lo.zeilen.some((z) => z.name === B.name) && !lo.zeilen.some((z) => z.name === A.name), lo);
// Gegnersuche
const s1 = await ruf('suche', { figur: 'tilda', fassung: 'x' }, a.zeichen), s2 = await ruf('suche', { figur: 'onno', fassung: 'y' }, b.zeichen);
pruefe('Verschiedene Fassungen finden sich nicht', s1.suchen === 1 && !s2.raum, [s1, s2]);
const s3 = await ruf('suche', { figur: 'onno', fassung: 'x' }, b.zeichen), s4 = await ruf('suche', { figur: 'tilda', fassung: 'x' }, a.zeichen);
pruefe('Gegnersuche bringt beide in denselben Raum', /^[A-Z0-9]{10}$/.test(s3.raum) && s3.raum === s4.raum, [s3, s4]);
// Abbruch: erst kurz weg, dann ganz
k = await kampf(a.zeichen, b.zeichen); k.y.close(); await warte(400);
const y2 = await hallo(k.raum, 'y', b.zeichen, 'onno', { kampf: k.id }); y2.close();
await warte(16500);
pruefe('Wer abbricht, verliert Punkte', letzte(k.x, 'gewertet')?.abbruch === true && letzte(k.x, 'gewertet').punkte[1][1] < 976, k.x.post.slice(-3)); k.x.close();
for (const [k2, z] of [[A, a.zeichen], [B, b.zeichen]]) { if (k2 === A) pruefe('Löschen nur mit Passwort', (await ruf('weg', { geheim: hex() }, z)).s === 403); pruefe('Konto löschen', (await ruf('weg', { geheim: k2.geheim }, z)).s === 200); }
pruefe('Nach dem Löschen ist nichts mehr da', !(await ruf('liste')).zeilen.some((z) => z.name.endsWith(String(nr))) && (await ruf('ich', {}, a.zeichen)).s === 401);
let gebremst = false; for (let i = 0; i < 13; i++) gebremst ||= (await ruf('an', { mail: A.mail, geheim: hex() })).s === 429;
pruefe('Durchprobieren wird gebremst', gebremst);
process.exit(fehler ? 1 : 0);
