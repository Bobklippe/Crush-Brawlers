// Macht bebilderte Anleitungen für alle Editoren im Clan-Fenster, als Bilder zum Verschicken: .werkzeuge/anleitungen/<name>_<seite>.png.
// Jeder Schritt wird wirklich im Editor ausgeführt und fotografiert. Nach Änderungen an einem Editor einfach neu laufen lassen.
// Aufruf: node werkzeuge/anleitungen.mjs [arena,rueckblick,musik,figur,skin,klang,liste] (Seite 5173, Server 8787, anders mit SEITE und SERVER, nur lokal).
import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, readdirSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const S = process.env.SERVER ?? 'http://localhost:8787', H = (process.env.SEITE ?? 'http://localhost:5173').replace(/\/$/, ''), O = '.werkzeuge/anleitungen', nur = process.argv[2]?.split(',');
mkdirSync(O, { recursive: true });
const ruf = async (k, weg, d) => (await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: H, Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d ?? {}) })).json();
const neu = async (name, figur) => { const geheim = randomBytes(32).toString('hex'), r = await ruf(null, 'neu', { name, mail: randomBytes(32).toString('hex'), geheim, bild: { figur, kleid: 1 } }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { ...r, geheim }; };
const chef = await neu('Mondkatze', 'adnaya'), max = await neu('Blitzfuchs', 'onno');
const br = await starteBrowser(true, false, ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${process.cwd().replace(/\\/g, '/')}/pruefbilder/diktat.wav`]);
const seite = async (wer = max) => {
  const s = await (await br.newContext({ viewport: { width: 780, height: 380 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, permissions: ['microphone'] })).newPage();
  if (S !== 'http://localhost:8787') await s.route('http://localhost:8787/**', (r) => r.continue({ url: r.request().url().replace('http://localhost:8787', S) }));
  s.setDefaultTimeout(20000); s.on('pageerror', (e) => console.log('FEHLER', e.message)); s.on('dialog', (d) => void d.accept());
  await s.addInitScript((z) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'hoch', sprache: 'de' })); }, wer.zeichen);
  return s;
};
let schritte = [];
/** Ein Schritt: rote Ringe mit A, B, C um `ringe` (Auswahl oder Rechteck), dann das Foto. Im Text verweist (A) auf den Ring. */
async function schritt(s, titel, text, ringe = []) {
  for (const w of ringe) if (typeof w === 'string') await s.locator(w).first().scrollIntoViewIfNeeded().catch(() => console.log('fehlt', titel, w));
  await s.waitForTimeout(350);
  await s.evaluate((liste) => {
    document.querySelectorAll('.zeigring').forEach((e) => e.remove());
    liste.forEach((w, i) => {
      const e = typeof w === 'string' ? document.querySelector(w) : null, r = e ? e.getBoundingClientRect() : { left: w[0], top: w[1], width: w[2], height: w[3] };
      const x0 = Math.max(3, r.left - 5), y0 = Math.max(3, r.top - 5), x1 = Math.min(innerWidth - 3, r.left + r.width + 5), y1 = Math.min(innerHeight - 3, r.top + r.height + 5);
      const k = document.createElement('i'), b = document.createElement('i'); k.className = b.className = 'zeigring';
      k.style.cssText = `position:fixed;z-index:99998;pointer-events:none;left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px;box-sizing:border-box;border:3.5px solid #ff3b2b;border-radius:14px;box-shadow:0 0 0 1.5px #fff,inset 0 0 0 1.5px #fff`;
      b.textContent = 'ABCDEF'[i];
      b.style.cssText = `position:fixed;z-index:99999;pointer-events:none;left:${Math.max(2, Math.min(innerWidth - 28, x0 - 11))}px;top:${Math.max(2, Math.min(innerHeight - 28, y0 - 11))}px;width:26px;height:26px;border-radius:50%;background:#ff3b2b;color:#fff;border:2px solid #fff;box-sizing:border-box;font:700 16px/22px sans-serif;text-align:center`;
      ([...document.querySelectorAll('dialog[open]')].at(-1) ?? document.body).append(k, ...(liste.length > 1 ? [b] : []));
    });
  }, ringe);
  schritte.push({ titel, text, bild: (await s.screenshot()).toString('base64') });
  await s.evaluate(() => document.querySelectorAll('.zeigring').forEach((e) => e.remove()));
}
/** Ein Rechteck um mehrere Teile. */
const umfasse = (s, w) => s.locator(w).evaluateAll((l) => { const r = l.map((e) => e.getBoundingClientRect()), x = Math.min(...r.map((q) => q.left)), y = Math.min(...r.map((q) => q.top)); return [x, y, Math.max(...r.map((q) => q.right)) - x, Math.max(...r.map((q) => q.bottom)) - y]; });
const clan = async (knopf, titel, text, wer) => { const s = await seite(wer); await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.click('.titel .clanknopf'); await s.waitForSelector('.editoren'); await s.waitForTimeout(700); await schritt(s, titel, text, [`.editoren button:nth-child(${1 + await s.locator('.editoren button').evaluateAll((l, n) => l.findIndex((b) => b.textContent.includes(n)), knopf)})`]); return s; };
const schrift = (n) => `data:font/woff2;base64,${readFileSync(n).toString('base64')}`;
/** Drei Schritte je Seite, so bleibt die Schrift auch nach dem Verkleinern im Messenger lesbar. */
async function seiten(datei, titel, unter, tipps) {
  for (const f of readdirSync(O)) if (f.startsWith(`${datei}_`)) rmSync(`${O}/${f}`);
  const p = await (await br.newContext({ viewport: { width: 1200, height: 800 } })).newPage(), n = Math.ceil(schritte.length / 3);
  const text = (t) => t.replace(/\(([A-F])\)/g, '<i>$1</i>').replace(/„([^“]+)“/g, '<em>„$1“</em>');
  for (let i = 0; i < n; i++) {
    await p.setContent(`<style>@font-face{font-family:T;src:url(${schrift('node_modules/@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2')})}@font-face{font-family:B;src:url(${schrift('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2')})}
    *{box-sizing:border-box;margin:0}body{width:1200px;padding:36px 34px;background:#1d1233;color:#fff3df;font:41px/1.2 B}header{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:24px}h1{font:400 58px/1.05 T;color:#ffc861}header p{margin-top:10px}header>b{flex:none;padding:10px 22px;border-radius:40px;background:#43306b;font-size:36px}
    section{background:#2d1f4e;border-radius:26px;padding:16px;margin-bottom:22px}img{width:100%;border-radius:16px;display:block}.t{display:flex;gap:20px;padding:18px 6px 6px}.t>b{flex:none;width:78px;height:78px;border-radius:50%;background:#ffc861;color:#2a1740;font:400 40px/78px T;text-align:center}h2{font:52px/1.05 B;color:#ffc861;margin-bottom:6px}
    em{font-style:normal;color:#ffe2a6}i{display:inline-block;width:44px;height:44px;border-radius:50%;background:#ff3b2b;border:2px solid #fff;color:#fff;font:700 27px/40px sans-serif;text-align:center;vertical-align:4px}
    footer{padding:22px 30px;border-radius:26px;background:#ffc861;color:#2a1740}footer h2{color:#2a1740}footer em{color:#7a2a10}ul{padding-left:36px}</style>
    <header><div><h1>${titel}</h1><p>${unter}</p></div>${n > 1 ? `<b>${i + 1} von ${n}</b>` : ''}</header>${schritte.slice(i * 3, i * 3 + 3).map((x, j) => `<section><img src="data:image/png;base64,${x.bild}"><div class="t"><b>${i * 3 + j + 1}</b><div><h2>${x.titel}</h2>${text(x.text)}</div></div></section>`).join('')}
    ${i === n - 1 ? `<footer><h2>Gut zu wissen</h2><ul>${tipps.map((x) => `<li>${text(x)}</li>`).join('')}</ul></footer>` : ''}`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${O}/${datei}_${i + 1}.png`, fullPage: true });
  }
  await p.context().close(); console.log(datei, schritte.length, 'Schritte,', n, 'Seiten'); schritte = [];
}
const dran = (n) => !nur || nur.includes(n);
const FREIGABE = 'Alle im Clan sehen den Wunsch. Umgesetzt wird er erst, wenn der Clan-Chef ihn freigibt.', GERAET = 'Angefangenes bleibt auf deinem Gerät gespeichert, bis du es abschickst.';
try {
  const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 }); if (!c.clan) throw new Error(`Clan gibt es schon: ${JSON.stringify(c)}`);
  await ruf(chef, 'clan', { tat: 'lade', name: 'Blitzfuchs' }); await ruf(max, 'clan', { tat: 'ja', id: (await ruf(max, 'clan')).ladungen[0].id });

  if (dran('arena')) {
    let s = await clan('Arena-Editor', 'Editor öffnen', 'Melde dich im Spiel an, tippe auf „Clan“ und dann oben auf „Arena-Editor“.'); await s.context().close();
    s = await seite(); await s.goto(`${H}/arena.html`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(3500);
    await schritt(s, 'Zurechtfinden', '(A) Hier wählst du die Arena, ganz unten in der Liste geht es zurück zum Spiel. (B) Der Zeitbalken. (C) Die Werkzeuge. (D) Am Griff ziehst du die Leiste größer oder tippst sie zu.', ['.ortwahl', '.balken', '.werkzeug', '.griff svg']);
    const b = await s.locator('#bild').boundingBox();
    await s.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.55); for (let i = 0; i < 14; i++) { await s.mouse.wheel(0, -300); await s.waitForTimeout(120); } await s.waitForTimeout(900);
    await schritt(s, 'Alles genau ansehen', 'Mit einem Finger verschiebst du das Bild. Mit zwei Fingern holst du es heran und drehst es. „Ganze Arena“ zeigt wieder alles.', ['[data-tu=uebersicht]']);
    await s.click('[data-tu=uebersicht]');
    const zu = await s.locator('.sprung option').nth(2).getAttribute('value'); await s.selectOption('.sprung', zu); await s.waitForTimeout(3000);
    await schritt(s, 'Gefahren ansehen', '(A) „Abspielen“ lässt die Zeit laufen, „Zeitlupe“ macht sie langsam. (B) „Springe zu“ bringt dich direkt zu einer Gefahr, hier zum Sturm. Oder zieh den Punkt auf (C).', ['[data-tu=spielen]', '.sprung', '.balken']);
    await s.selectOption('.ortwahl', 'burgruine'); await s.waitForTimeout(3500); for (const f of ['tilda', 'kai', 'sojina']) { await s.click(`[data-neu=${f}]`); await s.waitForTimeout(700); }
    await schritt(s, 'Kämpfer hereinsetzen', '(A) Tippe eine Figur an, schon steht sie in der Arena. Bis zu acht passen hinein. (B) Tippst du hier auf eine, geht sie wieder.', ['.figuren.neu', '.figuren.da']);
    await s.click('[data-tu=kampf]'); await s.waitForTimeout(6500);
    await schritt(s, 'Kämpfen lassen', 'Ab zwei Figuren kannst du sie gegeneinander kämpfen lassen. Mit „Kampf beenden“ hältst du an und kannst danach alles vor- und zurückspulen.', ['[data-tu=kampf]']);
    await s.click('[data-tu=kampf]'); await s.selectOption('.ortwahl', 'dachgarten'); await s.waitForTimeout(3500); await s.click('[data-tu=kreisen]');
    const p = await s.evaluate(() => { const r = document.querySelector('#bild').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }), k = [p[0] + p[2] * 0.42, p[1] + p[3] * 0.6];
    await s.mouse.move(k[0] + 38, k[1]); await s.mouse.down(); for (let i = 1; i <= 30; i++) await s.mouse.move(k[0] + 38 * Math.cos(i * 0.21), k[1] + 20 * Math.sin(i * 0.21)); await s.mouse.up(); await s.waitForSelector('.wunsch textarea'); await s.waitForTimeout(600);
    await schritt(s, 'Einkreisen', '(A) Tippe auf „Einkreisen“ und zieh mit dem Finger einen Kreis um das, was dir auffällt. (B) Der Kreis bekommt eine Nummer. Du kannst beliebig viele ziehen.', ['[data-tu=kreisen]', [k[0] - 48, k[1] - 36, 96, 66]]);
    await s.fill('.wunsch textarea', 'Diese Plattform größer machen und mit Blumen schmücken.'); await s.waitForTimeout(500);
    await schritt(s, 'Wunsch dazu schreiben', '(A) Schreib auf, was sich ändern soll. (B) Oder sprich es ein. (C) Hier hängst du ein eigenes Bild an.', ['.wunsch textarea', '.wunsch .mikro', '.wunsch :is(.bildknopf, .foto, button[aria-label*="Bild"], button[title*="Bild"])']);
    await s.click('[data-tu=senden]'); await s.waitForFunction(() => /in der Wunschliste/.test(document.querySelector('.melde').textContent)); await s.waitForTimeout(400);
    await schritt(s, 'Abschicken', '(A) „In die Wunschliste legen“, fertig. (B) Die Meldung bestätigt, dass dein Wunsch angekommen ist.', ['[data-tu=senden]', '.melde']);
    await s.context().close();
    await seiten('1_arena-editor', 'Arena-Editor', 'Arenen ansehen, ausprobieren und Wünsche dazu abgeben', [FREIGABE, GERAET, 'Je genauer der Kreis, desto klarer ist, was du meinst.', '„Flächen zeigen“ macht sichtbar, worauf man stehen kann.']);
  }

  if (dran('rueckblick')) {
    let s = await clan('Rückblick', 'Rückblick öffnen', 'Erst kämpfen, dann im Spiel auf „Clan“ und auf „Kampf-Rückblick“ tippen. Schneller geht es direkt nach dem Kampf: Am Ende steht derselbe Knopf.'); await s.context().close();
    s = await seite(); await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 120000 }); await s.click('.titel .computer'); await s.click('.staerke .mittel'); await s.click('.kampflos'); await s.waitForTimeout(8000);
    for (const t of ['KeyD', 'KeyJ', 'KeyA', 'KeyJ', 'KeyD', 'KeyJ', 'KeyA', 'KeyJ']) { await s.keyboard.down(t); await s.waitForTimeout(t === 'KeyJ' ? 120 : 500); await s.keyboard.up(t); await s.waitForTimeout(900); } await s.waitForTimeout(9000);
    await s.keyboard.press('Escape'); await s.waitForTimeout(400); await s.getByText(/Hauptmenü|Zum Titel/i).first().click(); await s.waitForTimeout(1500);
    await s.goto(`${H}/arena.html?rueckblick`); await s.waitForSelector('.bereit', { timeout: 120000 }); await s.waitForTimeout(5000);
    await schritt(s, 'Kampf ansehen', 'Dein letzter Kampf läuft von selbst los. (A) Hier wählst du einen anderen, die letzten zwölf bleiben auf deinem Gerät. (B) Anhalten und weiter. (C) „Zeitlupe“ macht alles langsam.', ['.ortwahl', '[data-tu=spielen]', '[data-tu=langsam]']);
    await s.click('[data-tu=spielen]'); await s.waitForTimeout(800);
    await schritt(s, 'Die Stelle finden', '(A) Zieh den Punkt dorthin, wo etwas war. (B) Hier gehst du ein einzelnes Bild zurück oder vor. (C) „Springe zu“ kennt jeden Rauswurf und jeden Super.', ['.balken', '.schritt', '.sprung']);
    await s.click('[data-tu=kamera]'); await s.waitForTimeout(1500);
    await schritt(s, 'Kamera wählen', '(A) „Spielkamera“ zeigt alles wie im Kampf. Schaltest du sie aus, verschiebst du das Bild selbst. (B) „Ganze Arena“ zeigt alles auf einmal.', ['[data-tu=kamera]', '[data-tu=uebersicht]']);
    await s.click('[data-tu=kreisen]'); const b = await s.locator('#bild').boundingBox(); await s.mouse.click(b.x + b.width / 2, b.y + b.height * 0.6); await s.waitForSelector('.wunsch textarea'); await s.locator('.wunsch textarea').first().fill('Hier hat mich der Schlag getroffen, obwohl er weit weg war.'); await s.waitForTimeout(500);
    await schritt(s, 'Stelle einkreisen und beschreiben', '(A) „Einkreisen“ antippen und einen Kreis um die Stelle ziehen. (B) Aufschreiben oder einsprechen, was dich stört.', ['[data-tu=kreisen]', '.wunsch textarea']);
    await s.click('[data-tu=senden]'); await s.waitForFunction(() => /in der Wunschliste/.test(document.querySelector('.melde').textContent)); await s.waitForTimeout(400);
    await schritt(s, 'Abschicken', '„In die Wunschliste legen“, fertig. Der Kampf geht mit, und alle im Clan sehen genau diesen Moment.', ['[data-tu=senden]']);
    await s.context().close();
    await seiten('6_rueckblick', 'Kampf-Rückblick', 'Eigene Kämpfe noch einmal ansehen und die Stelle zeigen', [FREIGABE, 'Nach einem Update kann ein alter Kampf anders ablaufen. Dann steht ein Hinweis da.', 'Das Üben wird nicht aufgezeichnet.']);
  }

  if (dran('musik')) {
    let s = await clan('Musik-Editor', 'Editor öffnen', 'Melde dich im Spiel an, tippe auf „Clan“ und dann oben auf „Musik-Editor“. Zieh am besten Kopfhörer auf.'); await s.context().close();
    const auf = async (wer) => { const x = await seite(wer); await x.goto(`${H}/musik.html`); await x.waitForSelector('#schau.bereit', { timeout: 90000 }); await x.waitForTimeout(1500); return x; };
    const melde = (x, w) => x.waitForFunction((y) => document.querySelector('.melde').textContent.includes(y), w);
    s = await auf(max);
    await s.click('[data-tu=spielen]'); await s.waitForTimeout(3500);
    await schritt(s, 'Lied anhören', '(A) Abspielen und Pause, die Musik bleibt an der Stelle stehen. (B) Stopp geht zurück an den Anfang. Schieb die Leiste nach links: „Ganzer Kampf“ spielt alles hintereinander, wie in einem echten Kampf. „Rauswurf“ spielt den Jubel.', ['[data-tu=spielen]', '[data-tu=stopp]']);
    await schritt(s, 'Melodie und Tempo', '(A) Such dir eine Melodie aus. (B) Mit Minus und Plus wird das Lied langsamer oder schneller. (C) So wird es tiefer oder höher.', ['#w-mel', '.werte > div:nth-child(2)', '.werte > div:nth-child(3)']);
    await s.locator('[data-genre]').nth(1).click(); await s.waitForTimeout(500); await s.locator('[data-genre]').nth(3).click(); await s.waitForTimeout(700);
    await schritt(s, 'Musikrichtung mischen', '(A) Tippe eine Musikrichtung an. Tippst du noch eine zweite und dritte an, mischen sie sich. Nochmal tippen nimmt sie weg. (B) „Neu mischen“ verteilt sie anders. (C) „Würfeln“ überrascht dich. (D) „Zurück“ macht das Letzte rückgängig.', [await umfasse(s, '[data-genre]:nth-child(n+3):nth-child(-n+5)'), '[data-tu=mischen]', '[data-tu=wuerfeln]', '[data-tu=rueck]']);
    await s.locator('[data-zeile=melodie]').scrollIntoViewIfNeeded();
    await schritt(s, 'Die drei Abschnitte', '(A) Belauern ist der ruhige Anfang, Schlagabtausch die Mitte, Finale das Ende. Tippe einen an, dann wechselt die Musik am nächsten Takt dorthin. (B) Diese Balken sagen, wie wild eine Zeile dort spielt. Antippen ändert es: nichts, ruhig, mittel, wild.', [await umfasse(s, '.pult .oben [data-teil]'), await umfasse(s, '[data-zeile=melodie] .zelle')]);
    await schritt(s, 'Zeilen an und aus', 'Jede Zeile ist ein Teil der Musik, zum Beispiel Melodie oder Bass. (A) „M“ macht sie stumm. (B) „S“ lässt nur sie spielen. (C) Das Schloss hält sie fest, wenn du die Musikrichtung wechselst.', ['[data-zeile=melodie] [data-tat=stumm]', '[data-zeile=melodie] [data-tat=solo]', '[data-zeile=melodie] [data-tat=schloss]']);
    // Höher, damit Textfeld und Knöpfe zusammen ins Bild passen
    await s.setViewportSize({ width: 780, height: 560 }); await s.click('[data-zeile=begleitung] .name'); await s.locator('[data-feld=instr]').evaluate((e) => e.scrollIntoView({ block: 'start' })); await s.waitForTimeout(600);
    const [ix, iy, iw] = await umfasse(s, '[data-feld=instr]'), [, unten] = await umfasse(s, 'aside .unten');
    await schritt(s, 'Instrument wählen', '(A) Tippe auf den Namen einer Zeile. (B) Rechts geht alles zu dieser Zeile auf. Hier wählst du das Instrument. Weiter unten kommen Spielweise, Lautstärke und Effekte wie Hall.', ['[data-zeile=begleitung] .name', [ix, Math.max(8, iy), iw, unten - Math.max(8, iy) - 12]]);
    await s.fill('.reden textarea', 'statt Harfe lieber Ukulele, etwas leiser'); await s.locator('.reden textarea').blur(); await s.click('[data-tu=machen]'); await s.waitForTimeout(300); await s.locator('.reden').evaluate((e) => e.scrollIntoView({ block: 'start' })); await s.waitForTimeout(300);
    await schritt(s, 'Einfach sagen, was du willst', '(A) Schreib oder sprich, was anders werden soll. (B) „Gleich machen“ ändert es sofort. Versteht der Editor es nicht, tippst du auf (C), dann geht es als Wunsch an den Clan-Chef.', ['.reden textarea', '[data-tu=machen]', '[data-tu=wuenschen]']);
    await s.click('[data-zeile=schlagzeug] .name'); await s.click('[data-tu=markieren]'); await s.click('[data-tu=loop]'); await s.waitForTimeout(500);
    await schritt(s, 'Eine Stelle markieren und wiederholen', '(A) „Markieren“ legt einen Bereich an die Abspielstelle. (B) Zieh die gelben Griffe an Anfang und Ende, in der Mitte verschiebst du alles. (C) Die zwei Pfeile im Kreis wiederholen den Bereich endlos. (D) Näher heran mit Plus, dem Mausrad oder zwei Fingern.', ['[data-tu=markieren]', '.spur', '[data-tu=loop]', '[data-tu=naeher]']);
    await s.click('[data-tu=doppelt]'); await s.waitForTimeout(500);
    await schritt(s, 'Nur dort schneller, langsamer oder mit Effekt', '(A) Für welche Spur gilt es? (B) ½ spielt die Spur dort halb so schnell, 2× doppelt so schnell. Das Lied bleibt gleich lang. (C) „Effekte“ gelten dann nur in diesem Bereich. (D) Die kleinen Pfeile rücken den Anfang genau zurecht, weiter rechts auch das Ende.', ['[data-bereich=spur]', await umfasse(s, '[data-tu=halb], [data-tu=doppelt]'), '[data-tu=bereichfx]', '[data-ruck="von-"]']);
    await s.click('[data-tu=bandweg]'); await s.click('[data-tu=markieren]');
    await s.click('[data-zeile=melodie] .name'); await s.waitForTimeout(600);
    await schritt(s, 'Melodie vorsummen', '(A) Antippen und deine Melodie auf „na na na“ summen, danach auf „Fertig gesummt“. Dein Lied spielt sie nach, mit jedem Instrument. (B) Oder nimm einen Klang als Beispiel auf. Aufnahmen kommen nie ins Spiel.', ['[data-tu=summen]', '[data-tu=ton]']);
    // Nadeln hängen an einem gespeicherten Lied
    await s.fill('.unten input', 'Burgtanz'); await s.click('[data-tu=sichern]'); await melde(s, 'Fassung 1');
    const sp = await s.locator('.spur').boundingBox(); await s.mouse.click(sp.x + sp.width * 0.4, sp.y + sp.height / 2); await s.waitForTimeout(400);
    await s.click('[data-zeile=bass] .name'); await s.fill('.reden textarea', 'Hier soll der Bass kräftiger sein'); await s.locator('.reden textarea').blur(); await s.locator('.reden').evaluate((e) => e.scrollIntoView({ block: 'start' })); await s.waitForTimeout(400);
    await schritt(s, 'Wunsch für eine Stelle', '(A) Tippe auf die Stelle im Lied. Oder markiere einen Bereich, dann gilt er für den ganzen Bereich. (B) Hier steht, für welche Stelle dein Wunsch gilt. Aufschreiben und (C) antippen.', ['.spur', '.reden .wo', '[data-tu=wuenschen]']);
    await s.click('[data-tu=wuenschen]'); await s.waitForSelector('.spur .nadel[data-nadel]');
    await s.waitForTimeout(400);
    await schritt(s, 'Speichern und abschicken', '(A) Gib deinem Lied einen Namen. (B) „Speichern“ hebt es auf, du kannst später weitermachen. (C) Gefällt es dir, schickst du es an den Clan-Chef.', ['.unten input', '[data-tu=sichern]', '[data-tu=schicken]']);
    await s.click('[data-tu=schicken]'); await melde(s, 'beim Chef'); await s.click('[data-tu=lieder]'); await s.waitForSelector('.eingang article'); await s.waitForTimeout(600);
    await schritt(s, 'Sehen, wo dein Lied ist', 'Unter „Lieder“ siehst du alle Lieder und bei wem sie gerade liegen. Gibt der Clan-Chef dir eins zurück, steht der Grund dabei.', ['.eingang article.lied .schild']);
    await s.context().close();
    s = await auf(chef); await s.click('[data-tu=lieder]'); await s.waitForSelector('.eingang article.lied > .taten'); await s.waitForTimeout(600);
    await schritt(s, 'Nur für den Clan-Chef', 'Unter „Lieder“ liegt alles, was das Team schickt. Du kannst es anhören und ändern, mit einem Grund zurückgeben oder an Claude schicken.', ['.eingang article.lied > .taten']);
    await s.context().close();
    await seiten('7_musik-editor', 'Musik-Editor', 'Eigene Lieder für die Arenen bauen, ohne Vorkenntnisse', ['Bisher gibt es das Lied der Burgruine. Im Spiel selbst klingt sie noch wie vorher.', 'Dein Stand bleibt auf deinem Gerät, auch wenn du die Seite schließt.', 'Probier einfach alles aus. Mit „Zurück“ geht nichts kaputt.']);
  }

  if (dran('figur')) {
    let s = await clan('Charaktereditor', 'Editor öffnen', 'Tippe im Spiel auf „Clan“ und dann oben auf „Charaktereditor“. Oder in der Charakterauswahl auf „Umbauen“.'); await s.context().close();
    s = await seite(); await s.goto(`${H}/diashow.html?figur=sojina&bauen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(2500);
    await schritt(s, 'Zurechtfinden', '(A) Hier wählst du die Figur. (B) Unter „Bauen“ entstehen deine Skins. Die Buchstaben daneben zeigen fertige Entwürfe. (C) Hier oben bewegst du die Figur.', ['.ortwahl', '[data-seite=mischen]', '.werkzeug']);
    await s.locator('details[data-id=kopf] summary').click(); await s.waitForTimeout(700); await s.locator('[data-idee=kopf]').nth(1).click(); await s.waitForTimeout(500);
    await schritt(s, 'Teile aussuchen', '(A) Tippe einen Abschnitt an, hier den Kopfschmuck. (B) Tippe auf ein Teil, die Figur trägt es sofort. „Wie im Spiel“ zieht es wieder aus.', ['details[data-id=kopf] summary', '[data-idee=kopf][aria-pressed=true], [data-idee=kopf]:nth-child(3)']);
    await s.evaluate(() => { for (const [id, n] of [['ober', 1], ['unter', 0], ['farbe', 1]]) document.querySelectorAll(`[data-idee=${id}]`)[n].click(); });
    await s.fill('[data-feld=name]', 'Waldkönigin'); await s.click('[data-skin=speichern]'); await s.waitForTimeout(1200);
    await schritt(s, 'Speichern', '(A) Gib deinem Skin einen Namen. (B) Speichern. (C) Hier liegen alle deine Skins, zehn je Figur, im Clan so viele ihr wollt. Antippen holt einen zurück.', ['[data-feld=name]', '[data-skin=speichern]', '.meine']);
    await s.click('[data-skin=tragen]'); await s.waitForTimeout(700);
    await schritt(s, 'Im Spiel tragen', 'Mit „Im Spiel tragen“ zieht die Figur den Skin im Kampf an. Noch einmal tippen zieht ihn wieder aus.', ['[data-skin=tragen]']);
    await s.evaluate(() => { const e = JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')); e.figuren = ['sojina', 'tilda']; localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify(e)); });
    await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForTimeout(5000); await s.locator('.held button').first().click(); await s.waitForTimeout(1500);
    await schritt(s, 'In der Charakterauswahl', 'Auch hier stehen alle deine Skins. Ein Tipp genügt zum Umziehen. „Normal“ ist der Look aus dem Spiel.', ['.skinwahl']);
    await s.context().close();
    await seiten('2_charaktereditor', 'Charaktereditor', 'Eigene Skins bauen, speichern und im Spiel tragen', [GERAET, 'Ein Skin ändert nur das Aussehen, nie die Stärke.', 'Licht, Teilchen und Schlageffekte gibt es bisher nur im Editor, noch nicht im Kampf.', 'Fehlt dir ein Teil? Wie du neue vorschlägst, steht in der Anleitung „Neue Teile vorschlagen“.']);
  }

  if (dran('skin')) {
    let s = await seite(); await s.goto(`${H}/diashow.html?figur=sojina&bauen`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1500);
    await s.fill('[data-feld=name]', 'Eiskönigin'); await s.fill('[data-feld=thema]', 'Herrscherin über einen gefrorenen See'); await s.waitForTimeout(300);
    await schritt(s, 'Name und Thema', 'Gib deinem Skin ganz oben einen Namen. Beschreib dann ganz unten die Idee in einem Satz. Daran richten sich später alle Teile.', ['[data-feld=thema]']);
    await s.locator('details[data-id=waffe] summary').click(); await s.waitForTimeout(700); await s.locator('[data-idee=waffe]').nth(1).click(); await s.waitForTimeout(300);
    await schritt(s, 'Vorschlag aussuchen', 'Tippe einen Abschnitt an, hier die Waffe. Oben stehen fertige Teile als Bilder, darunter Ideen, die noch gebaut werden. Einmal antippen genügt.', ['details[data-id=waffe] .wahl']);
    await s.locator('details[data-id=ober] summary').click(); await s.waitForTimeout(700); await s.fill('[data-feld=ober]', 'Mantel aus Schneefell mit silbernen Knöpfen'); await s.waitForTimeout(300);
    await schritt(s, 'Oder eigene Ideen', '(A) Schreib ins Feld, wie das Teil aussehen soll. (B) Oder sprich es ein. (C) Häng ein Bild als Vorlage an, auch eine Zeichnung.', ['[data-feld=ober]', 'details[data-id=ober] .mikro', 'details[data-id=ober] :is(.bildknopf, .foto, button[aria-label*="Bild"], button[title*="Bild"])']);
    await s.locator('details[data-id=treffer] summary').click(); await s.waitForTimeout(700); await s.locator('.skin [data-fx=treffer][data-wert=C]').click(); await s.waitForTimeout(900);
    await schritt(s, 'Licht und Effekte', 'Licht, Teilchen und Schlageffekte siehst du sofort an der Figur. Probier ruhig alle durch.', ['details[data-id=treffer] .wahl']);
    await s.locator('[data-skin=neu]').scrollIntoViewIfNeeded(); await s.locator('[data-skin=neu]').click(); await s.waitForFunction(() => /unter „Skins“/.test(document.querySelector('.gesendet').textContent)); await s.waitForTimeout(400);
    await schritt(s, 'Abschicken', '(A) „Als neuen Skin“ legt alles in die Wunschliste. (B) Die Meldung bestätigt es. Was du leer lässt, bleibt wie im Spiel.', ['[data-skin=neu]', '.gesendet']);
    await s.context().close();
    s = await seite(); await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.click('.titel .clanknopf'); await s.waitForSelector('.editoren'); await s.click('.editoren button:first-child'); await s.waitForSelector('.wunschliste article, .wunschliste .hilfe'); await s.click('.wunschliste .reiterwahl button:nth-child(4)'); await s.waitForSelector('.wunschliste article'); await s.locator('.wunschliste article .zeile1').first().click(); await s.waitForTimeout(500);
    await schritt(s, 'Später wiederfinden', 'Im Clan-Fenster stehen unter „Wunschliste“ und dann „Skins“ alle Entwürfe. „Im Charaktereditor öffnen“ holt einen zurück.', ['.wunschliste article .taten button']);
    await s.locator('.wunschliste article .taten button').first().click(); await s.waitForSelector('.bereit [data-skin=aendern]', { timeout: 60000 }); await s.waitForTimeout(1500);
    await schritt(s, 'Ändern oder abwandeln', '(A) Deinen eigenen Skin änderst du direkt mit „Änderung speichern“. (B) Oder du machst daraus einen neuen. Mit den Skins der anderen geht nur das.', ['[data-skin=aendern]', '[data-skin=neu]']);
    await s.context().close();
    await seiten('3_neue-teile', 'Neue Teile vorschlagen', 'Im Charaktereditor eigene Ideen für Kleidung und Effekte abgeben', [FREIGABE, GERAET, 'Ein Skin ändert nur das Aussehen, nie die Stärke.', 'Neue Teile siehst du noch nicht an der Figur. Sie werden erst nach der Freigabe gebaut.']);
  }

  if (dran('klang')) {
    let s = await clan('Klang-Editor', 'Editor öffnen', 'Melde dich im Spiel an, tippe auf „Clan“ und dann oben auf „Klang-Editor“.'); await s.context().close();
    s = await seite(); await s.goto(`${H}/klang.html#tilda`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForSelector('[data-quelle="3"]'); await s.waitForTimeout(1500);
    await schritt(s, 'Figur und Bewegung wählen', '(A) Hier wählst du die Figur. (B) Hier die Bewegung, mit den Pfeilen geht es weiter. (C) „Abspielen“ zeigt sie mit Klang. Schalte den Ton am Handy ein.', ['.ortwahl', '.wahl', '[data-tu=spielen]']);
    await schritt(s, 'Zwei Klänge pro Bewegung', 'Jede Bewegung hat Platz für zwei Klänge. Klang 1 ist der Hauptklang. Drückt man schnell hintereinander, kommt im Wechsel Klang 2, so klingt es nie eintönig. Tippe an, welchen du gerade aussuchst.', ['.plaetze']);
    await s.locator('[data-quelle="1"]').click(); await s.waitForTimeout(700);
    await schritt(s, 'Vorschlag anhören', 'Antippen spielt den Klang ab und wählt ihn aus. „Wie bisher im Spiel“ lässt alles beim Alten.', ['.quellen']);
    await s.locator('.regler').scrollIntoViewIfNeeded(); await s.waitForTimeout(300);
    await schritt(s, 'Zurechtschneiden', '(A) Zieh die gelben Griffe, um Anfang und Ende zu kürzen. (B) Darunter stellst du Lautstärke, Tonhöhe und Einsatz ein. Einsatz heißt: etwas früher oder später.', ['.welle', '.regler']);
    await s.click('[data-platz="1"]'); await s.locator('[data-tu=aufnehmen]').scrollIntoViewIfNeeded(); await s.click('[data-tu=aufnehmen]'); await s.waitForTimeout(1400);
    await schritt(s, 'Selbst aufnehmen', '(A) Tippe auf „Selbst aufnehmen“, mach das Geräusch und tippe noch einmal. Mit dem Mund geht es auch. (B) Oder nimm eine Ton- oder Videodatei.', ['[data-tu=aufnehmen]', '[data-tu=datei]']);
    await s.click('[data-tu=aufnehmen]'); await s.waitForSelector('.zweck:not([hidden])'); await s.waitForTimeout(500);
    await schritt(s, 'Vorlage oder genau so?', '(A) „Genau so verwenden“ bringt deine Aufnahme selbst ins Spiel. (B) „Nur als Vorlage“: Daraus entstehen fünf fertige Klänge, die ähnlich verlaufen.', ['[data-zweck=so]', '[data-zweck=vorlage]']);
    await s.locator('.text textarea').scrollIntoViewIfNeeded(); await s.locator('.text textarea').fill('Wie ein nasser Lappen auf Holz'); await s.waitForTimeout(300);
    await schritt(s, 'Beschreiben', '(A) Schreib dazu, wonach es klingen soll. Das geht auch ganz ohne Aufnahme. (B) Oder sprich es ein.', ['.text textarea', '.text .mikro']);
    await schritt(s, 'In Dauerschleife hören', '(A) „Loop“ wiederholt den Klang, bis du noch einmal darauf tippst. Hast du zwei Klänge gewählt, wechseln sie sich ab. Was du währenddessen änderst, hörst du sofort.', ['[data-tu=loop]']);
    await s.click('[data-tu=senden]'); await s.waitForFunction(() => /unter „Klänge“/.test(document.querySelector('.melde').textContent)); await s.waitForTimeout(500);
    await schritt(s, 'Ausprobieren und abschicken', '(A) „Zweimal wie im Spiel“ spielt die Bewegung zweimal schnell hintereinander. (B) Passt es, dann „In die Wunschliste legen“.', ['[data-tu=zweimal]', '[data-tu=senden]']);
    await s.context().close();
    await seiten('4_klang-editor', 'Klang-Editor', 'Geräusche aussuchen, selbst aufnehmen oder beschreiben', [FREIGABE, GERAET, 'Fertige Klänge zu deiner Vorlage erscheinen später hier in der Liste. Das geht nicht sofort.', 'Eigene Aufnahmen hört vor der Freigabe nur das Team. „Genau so“ kommt danach für alle hörbar ins Spiel.', 'Adnaya behält ihre echten Aufnahmen, du verteilst sie nur neu.']);
  }

  if (dran('liste')) {
    await ruf(max, 'post', { text: 'Bitte einen Modus, in dem drei gegen einen kämpfen.', art: 'allgemein' });
    let s = await clan('Wunschliste', 'Wunschliste öffnen', 'Melde dich im Spiel an, tippe auf „Clan“ und dann oben auf „Wunschliste“.');
    await s.click('.editoren button:first-child'); await s.waitForSelector('.wunschliste article'); await s.waitForTimeout(500);
    await schritt(s, 'Alles auf einen Blick', 'Hier landen die Wünsche aus allen Editoren, sortiert nach Reitern. Die rote Zahl zeigt, wie viele noch offen sind.', ['.wunschliste .reiterwahl']);
    await s.fill('.wunschliste .neu textarea', 'Ein Konfettiregen, wenn man gewinnt.'); await s.waitForTimeout(300);
    await schritt(s, 'Allgemeiner Wunsch', 'Für alles, was in keinen Editor passt: (A) hier hineinschreiben, dann (B) „Wunsch hinzufügen“.', ['.wunschliste .neu textarea', '.wunschliste .neu .haupt']);
    await s.click('.wunschliste .neu .haupt'); await s.waitForTimeout(1500); await s.click('.wunschliste .neu .mikro'); await s.waitForSelector('.diktat .haupt:enabled'); await s.waitForTimeout(2600);
    await schritt(s, 'Einfach sprechen', 'Tippe auf das Mikrofon und erzähl deinen Wunsch. Mit „Fertig“ steht er als Text im Feld. Das geht in allen Editoren.', ['.diktat .haupt']);
    await s.click('.diktat button:not(.haupt)'); await s.waitForTimeout(500); await s.locator('.wunschliste article', { hasText: 'drei gegen einen' }).locator('.zeile1').click(); await s.locator('.wunschliste article textarea').first().fill('Bitte einen Modus, in dem drei gegen einen kämpfen. Der eine ist dafür stärker!'); await s.waitForTimeout(400);
    await schritt(s, 'Ändern oder löschen', 'Tippe einen Wunsch an, dann klappt er auf. (A) Deine eigenen kannst du jederzeit ändern. (B) Darunter speicherst oder löschst du sie.', ['.wunschliste article textarea', '.wunschliste article .taten']);
    await s.context().close();
    s = await seite(chef); await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.click('.titel .clanknopf'); await s.waitForSelector('.editoren'); await s.click('.editoren button:first-child'); await s.waitForSelector('.wunschliste article'); await s.locator('.wunschliste article .zeile1').first().click(); await s.waitForSelector('.wunschliste article .ja'); await s.waitForTimeout(500);
    await schritt(s, 'Nur für den Clan-Chef: freigeben', 'Der Clan-Chef sieht bei jedem aufgeklappten Wunsch „An Claude geben“. Erst damit wird er umgesetzt. Vorher kann er den Text noch berichtigen.', ['.wunschliste article .ja']);
    await s.locator('.wunschliste article .zeile1').first().click(); await s.click('.wunschliste [data-alle]'); await s.waitForTimeout(400);
    await schritt(s, 'Mehrere zugleich freigeben', 'Nur beim Clan-Chef: (A) „Alle“ hakt alles in diesem Reiter an, noch einmal hakt alles ab. Einzelne hakst du am Kästchen davor an oder ab. (B) Der Knopf unten gibt alles Angehakte zusammen frei, auch aus anderen Reitern.', ['.wunschliste .wahl.alle', '.wunschliste .sammelleiste button']);
    await s.context().close();
    await seiten('5_wunschliste', 'Wunschliste', 'Hier kommen alle Wünsche zusammen', ['Alle im Clan sehen alle Wünsche.', 'Freigegebene Wünsche stehen unten unter „An Claude gegeben“ und lassen sich nicht mehr ändern.', 'Zu Arena-Wünschen gibt es den Knopf „In der Arena ansehen“, er zeigt genau die eingekreiste Stelle.']);
  }
} finally { await br.close(); await ruf(chef, 'clan', { tat: 'verlassen' }).catch(() => {}); for (const k of [max, chef]) { const w = await ruf(k, 'weg', { geheim: k.geheim }); if (w.fehler) console.log('Testkonto nicht gelöscht', w.fehler); } }
