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
pruefe('Falsches Passwort wird abgelehnt', (await ruf('an', { mail: A.mail, geheim: hex() })).s === 403);
const a2 = await ruf('an', A); pruefe('Anmelden klappt', a2.s === 200 && a2.zeichen !== a.zeichen);
pruefe('Fremde Seiten dürfen nicht', (await ruf('liste', {}, '', 'https://example.com')).s === 403);
pruefe('Ohne Anmeldung kein Profil', (await ruf('ich', {}, hex())).s === 401);
const antworten = JSON.stringify([a, a2, await ruf('ich', {}, a.zeichen), await ruf('liste')]);
pruefe('Prüfwerte verlassen den Server nie', !antworten.includes(A.mail) && !antworten.includes(A.geheim));

const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const rein = (raum, ich) => new Promise((ok) => { const w = new WebSocket(`${server.replace('http', 'ws')}/raum/${raum}?ich=${ich}`, { headers: { Origin } }); w.post = []; w.onmessage = (e) => { if (typeof e.data === 'string') w.post.push(JSON.parse(e.data)); }; w.sage = (n) => w.send(JSON.stringify(n)); w.onopen = () => ok(w); });
const letzte = (w, art) => w.post.filter((n) => n.art === art).at(-1);
let zaehler = 0;
const lobby = (w) => letzte(w, 'lobby');
const hallo = async (raum, ich, zeichen, figur = 'tilda', mehr = {}) => { const w = await rein(raum, ich); w.zu = null; w.onclose = (e) => { w.zu = e.code; }; w.sage({ art: '#hallo', zeichen, figur, fassung: 'f', ...mehr }); await warte(200); return w; };
const neuerRaum = () => `TEST${String(nr).padStart(5, '0')}${'ABCDEFGHJK'[zaehler++]}`.replace(/[01]/g, 'X');
async function kampf(za, zb) {
  const raum = neuerRaum(), x = await hallo(raum, 'x', za), y = await hallo(raum, 'y', zb, 'onno');
  y.sage({ art: '#setze', bereit: true }); await warte(120); x.sage({ art: '#start' }); await warte(200);
  return { x, y, id: letzte(x, 'start')?.startwert, raum, zu: () => { x.close(); y.close(); } };
}
let k = await kampf(a.zeichen, b.zeichen);
pruefe('Beide Namen stehen in der Lobby, Kampf zählt', lobby(k.y)?.wertet && lobby(k.y).leute[0].name === A.name && lobby(k.y).chef === 0, k.y.post);
pruefe('Startschuss kommt bei beiden gleich an', k.id > 0 && JSON.stringify(letzte(k.x, 'start')) === JSON.stringify(letzte(k.y, 'start')));
k.x.sage({ art: '#ende', kampf: k.id, sieger: 0 }); await warte(150);
pruefe('Ein behaupteter Sieg allein zählt nicht', !letzte(k.x, 'gewertet'));
k.y.sage({ art: '#ende', kampf: k.id, sieger: 0 }); await warte(200);
pruefe('Bestätigt: Sieger plus, Verlierer minus', JSON.stringify(letzte(k.x, 'gewertet')?.punkte) === '[[1000,1024],[1000,976]]', letzte(k.x, 'gewertet'));
k.y.sage({ art: '#ende', kampf: k.id, sieger: 0 }); await warte(150);
pruefe('Derselbe Kampf zählt nur einmal', k.x.post.filter((n) => n.art === 'gewertet').length === 1); k.zu();
k = await kampf(a.zeichen, b.zeichen);
k.x.sage({ art: '#ende', kampf: k.id, sieger: 0 }); k.y.sage({ art: '#ende', kampf: k.id, sieger: 1 }); await warte(200);
pruefe('Behaupten beide den Sieg, zählt es nicht', !letzte(k.x, 'gewertet') && !letzte(k.y, 'gewertet')); k.zu();
k = await kampf(a.zeichen, a2.zeichen);
pruefe('Gegen sich selbst zählt es nicht', lobby(k.x)?.wertet === false); k.zu();
k = await kampf(a.zeichen, '');
pruefe('Ohne Anmeldung des anderen zählt es nicht', lobby(k.x)?.wertet === false); k.zu();

// Lobby mit acht Leuten
{
  const raum = neuerRaum(), l = [];
  for (let i = 0; i < 8; i++) l.push(await hallo(raum, `p${i}`, i ? '' : a.zeichen, i % 2 ? 'onno' : 'tilda'));
  pruefe('Acht passen hinein, der erste ist Anführer', lobby(l[0]).leute.length === 8 && lobby(l[7]).chef === 0 && lobby(l[7]).ich === 7);
  const neunter = await hallo(raum, 'p8', ''); pruefe('Der Neunte nicht', neunter.zu === 4000, neunter.zu);
  l[1].sage({ art: '#regeln', leben: 5 }); await warte(80); pruefe('Nur der Anführer stellt ein', lobby(l[0]).leben === 3);
  l[0].sage({ art: '#regeln', leben: 2, modus: 'teams', schritt: 'kampf' }); await warte(80); pruefe('Regeln kommen bei allen an', lobby(l[5]).leben === 2 && lobby(l[5]).modus === 'teams' && lobby(l[5]).schritt === 'kampf');
  l[0].sage({ art: '#start' }); await warte(80); pruefe('Start erst, wenn alle bereit sind', !letzte(l[0], 'start'));
  l[0].sage({ art: '#krone', sitz: 3 }); await warte(80); pruefe('Krone ist nur angeboten', lobby(l[3]).krone === 3 && lobby(l[3]).chef === 0);
  l[3].sage({ art: '#kroneAntwort', ja: false }); await warte(80); pruefe('Ablehnen lässt alles beim Alten', lobby(l[0]).chef === 0 && lobby(l[0]).krone === -1 && letzte(l[0], 'hinweis')?.was === 'kroneNein');
  l[0].sage({ art: '#krone', sitz: 3 }); await warte(80); l[3].sage({ art: '#kroneAntwort', ja: true }); await warte(80); pruefe('Annehmen macht zum Anführer', lobby(l[0]).chef === 3);
  l[3].sage({ art: '#raus', sitz: 7 }); await warte(150); pruefe('Anführer kann entfernen', l[7].zu === 4003 && lobby(l[0]).leute.length === 7);
  for (const i of [0, 1, 2, 4, 5, 6]) l[i].sage({ art: '#setze', bereit: true }); await warte(150);
  l[3].sage({ art: '#start' }); await warte(150);
  const s = letzte(l[6], 'start'); pruefe('Teams stehen beisammen', s && s.teams.join() === [...s.teams].sort().join() && new Set(s.teams).size === 2 && s.leben === 2, s);
  l[3].sage({ art: '#tschuess' }); await warte(150);
  pruefe('Geht der Anführer, übernimmt der Dienstälteste', lobby(l[1]).chef === 0 && lobby(l[1]).leute.length === 6 && letzte(l[1], 'hinweis')?.was === 'neuerChef');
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
pruefe('Rangliste ist sortiert und zeigt nur Namen', l.zeilen.findIndex((z) => z.name === A.name) < l.zeilen.findIndex((z) => z.name === B.name) && Object.keys(l.zeilen[0]).sort().join() === 'clan,figur,name,niederlagen,punkte,siege', l);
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
