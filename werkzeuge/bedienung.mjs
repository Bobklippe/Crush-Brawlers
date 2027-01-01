// Bedient das laufende Spiel wie ein Mensch: Tastatur, Controller und mehrere Finger. Aufruf: node werkzeuge/bedienung.mjs <adresse>
import './knapp.mjs';
import { starteBrowser } from './browser.mjs';
const adresse = `${process.argv[2] ?? 'http://localhost:5173/'}?beobachten`;
const br = await starteBrowser(false);
let schlecht = 0;
const pruefe = (n, ok, mehr = '') => { console.log(ok ? 'ok    ' : 'FEHLER', n, mehr); if (!ok) schlecht++; };
const oeffne = async (o) => {
  const s = await (await br.newContext(o)).newPage();
  s.on('pageerror', (e) => pruefe('Seite ohne Fehler', false, e.message));
  s.on('console', (m) => { if (m.type() === 'error') pruefe('Konsole ohne Fehler', false, m.text()); });
  return s;
};
const f = (s) => s.evaluate(() => window.figur());
const hoechste = (s, ms) => s.evaluate((d) => new Promise((r) => { let m = -1e9; const e = performance.now() + d; const g = () => { m = Math.max(m, window.figur().y); performance.now() < e ? requestAnimationFrame(g) : r(m); }; g(); }), ms);

async function tasten() {
  const s = await oeffne({ viewport: { width: 1280, height: 720 } });
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 40000 });
  await s.click('.titel .ueben'); pruefe('Vor dem Kampf kommt die Figurenwahl', await s.isVisible('.besetzung .kampflos')); await s.click('.kampflos'); await s.waitForTimeout(300);
  let a = await f(s);
  await s.keyboard.down('KeyD'); await s.waitForTimeout(500); await s.keyboard.up('KeyD');
  let b = await f(s); pruefe('D läuft nach rechts', b.x > a.x + 2000);
  await s.waitForTimeout(400);
  const sprung = hoechste(s, 1100); await s.keyboard.press('Space', { delay: 150 }); pruefe('Leertaste springt', (await sprung) > 2500);
  await s.waitForTimeout(700);
  await s.keyboard.press('Space', { delay: 120 }); await s.waitForTimeout(180); await s.keyboard.press('Space', { delay: 120 });
  pruefe('Zweimal Leertaste springt doppelt', (await hoechste(s, 600)) > 4600);
  // Rechts über die Kante laufen, zurücklenken, festhalten, hochziehen
  await s.keyboard.down('KeyD'); await s.waitForFunction(() => window.figur().boden < 0 && window.figur().x > 9000, null, { timeout: 6000 }); await s.keyboard.up('KeyD');
  await s.keyboard.down('KeyA'); const haengt = await s.waitForFunction(() => window.figur().lage === 8, null, { timeout: 2500 }).then(() => true, () => false); await s.keyboard.up('KeyA');
  pruefe('Hält sich an der Kante fest', haengt);
  await s.waitForTimeout(700); pruefe('Bleibt hängen', (await f(s)).lage === 8);
  await s.keyboard.press('KeyW', { delay: 80 }); await s.waitForTimeout(900); b = await f(s); pruefe('W zieht hoch', b.boden >= 0 && b.y === 0);
  await s.keyboard.press('KeyR'); await s.waitForTimeout(150); await s.keyboard.press('Digit2'); await s.keyboard.press('Digit2');
  const dreissig = await s.waitForFunction(() => window.figur(1).prozent === 30, null, { timeout: 2000 }).then(() => true, () => false);
  pruefe('Übungsfigur bekommt 30 % auf Tastendruck', dreissig, await s.evaluate(() => window.figur(1).prozent));
  await s.keyboard.down('ShiftLeft'); await s.keyboard.down('KeyD'); await s.waitForFunction(() => Math.abs(window.figur(0).x - window.figur(1).x) < 1000, null, { timeout: 9000 }).catch(() => {});
  await s.keyboard.up('KeyD'); await s.keyboard.up('ShiftLeft'); await s.waitForTimeout(150);
  await s.keyboard.press('KeyJ', { delay: 40 }); await s.waitForFunction(() => window.figur(1).prozent > 30, null, { timeout: 1500, polling: 'raf' }).catch(() => {}); await s.keyboard.press('KeyJ', { delay: 40 });
  pruefe('Kombozähler zeigt den Doppelschlag', await s.waitForFunction(() => /^2 hits · 9/.test(document.querySelector('.zaehler.an')?.textContent ?? ''), null, { timeout: 1500 }).then(() => true, () => false));
  await s.waitForTimeout(700);
  const lage = (n) => s.waitForFunction((l) => window.figur().lage === l, n, { timeout: 1500 }).then(() => true, () => false);
  await s.keyboard.down('KeyL'); pruefe('L hebt den Schild', await lage(15));
  await s.keyboard.down('KeyA'); pruefe('Schild und A rollt', await lage(19)); await s.keyboard.up('KeyA');
  await lage(15); await s.waitForTimeout(80); await s.keyboard.down('KeyS'); pruefe('Schild und S weicht aus', await lage(18)); await s.keyboard.up('KeyS'); await s.keyboard.up('KeyL');
  await lage(0); await s.keyboard.press('Space', { delay: 150 }); await s.keyboard.down('KeyL'); pruefe('Schild weicht in der Luft aus', await lage(20)); await s.keyboard.up('KeyL'); await lage(0);
  await s.click('.rad'); await s.click('.pause .optionen'); pruefe('Browser übersetzt das Spiel nicht', await s.evaluate(() => document.documentElement.translate === false && !!document.querySelector('meta[name=google][content=notranslate]')));
  pruefe('Englisch ist voreingestellt', (await s.textContent('.menue h2')) === 'Settings');
  await s.selectOption('select.sprache', 'de'); pruefe('Deutsch gilt sofort', (await s.textContent('.menue h2')) === 'Einstellungen');
  await s.selectOption('select.sprache', 'en'); pruefe('Und zurück auf Englisch', (await s.textContent('.menue h2')) === 'Settings' && (await s.evaluate(() => document.documentElement.lang)) === 'en');
  a = await f(s); await s.keyboard.down('KeyA'); await s.waitForTimeout(300); await s.keyboard.up('KeyA'); b = await f(s);
  pruefe('Menü hält das Spiel an', a.x === b.x && a.y === b.y);
}
async function handy() {
  const s = await oeffne({ viewport: { width: 851, height: 393 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 40000 });
  await s.tap('.titel .ueben'); await s.tap('.crushes .onno'); await s.tap('.platzwahl.t2'); await s.tap('.crushes .tilda');
  pruefe('Figurenwahl passt aufs Handy', await s.evaluate(() => [...document.querySelectorAll('.besetzung button')].filter((k) => k.checkVisibility()).every((k) => { const r = k.getBoundingClientRect(); return r.width >= 44 && r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; })));
  for (const g of ['tilda', 'onno', 'adnaya', 'kai', 'sojina']) {
    for (const t of [1, 2]) { await s.tap(`.platzwahl.t${t}`); await s.tap(`.crushes .karte.${g}`); }
    pruefe(`${g} kann gegen sich selbst antreten`, await s.evaluate((g) => document.querySelector(`.crushes .karte.${g}`).matches('.istIch.istEr'), g));
  }
  await s.tap('.platzwahl.t1'); await s.tap('.crushes .onno'); await s.tap('.platzwahl.t2'); await s.tap('.crushes .tilda');
  await s.tap('.kampflos'); await s.waitForTimeout(900);
  pruefe('Gewählte Figuren stehen in der Arena', (await s.evaluate(() => window.runde().figuren.join())) === 'onno,tilda');
  pruefe('Gamepad erscheint', await s.evaluate(() => document.querySelector('.gamepad').classList.contains('an')));
  const c = await s.context().newCDPSession(s);
  const t = (type, ...p) => c.send('Input.dispatchTouchEvent', { type, touchPoints: p.map(([x, y, id]) => ({ x, y, id })) });
  const m = await s.evaluate(() => Object.fromEntries([...document.querySelectorAll('.knopf')].map((k) => { const r = k.getBoundingClientRect(); return [k.classList[1], [r.x + r.width / 2, r.y + r.height / 2, r.width]]; })));
  pruefe('Tasten mindestens 56 Pixel', Object.values(m).every((k) => k[2] >= 56), Math.round(m.springen[2]));
  pruefe('Tasten im Bild', Object.values(m).every(([x, y, w]) => x + w / 2 <= 851 && y + w / 2 <= 393 && y - w / 2 >= 0));
  let a = await f(s);
  // Der Stick hat einen festen Platz: Wer daneben aufsetzt, verschiebt ihn nicht, und ganz am Rand geht es nach links
  const mitte = () => s.evaluate(() => { const r = document.querySelector('.stick').getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y)]; });
  const [X, Y] = await mitte();
  await t('touchStart', [4, Y, 1]); await s.waitForTimeout(450); let b = await f(s); pruefe('Daumen ganz am linken Rand läuft nach links', b.vx < -50 || b.x < a.x - 500, `${a.x} -> ${b.x}`);
  pruefe('Stick bleibt an seinem Platz', (await mitte()).join() === `${X},${Y}`); await t('touchEnd'); await s.waitForTimeout(400); a = await f(s);
  await t('touchStart', [X, Y, 1]); await t('touchMove', [X + 60, Y, 1]); await s.waitForFunction((x) => window.figur().lage === 2 && window.figur().x > x + 1000, a.x, { timeout: 3000 }).catch(() => {});
  b = await f(s); pruefe('Stick rennt', b.lage === 2 && b.x > a.x + 1000);
  const beides = hoechste(s, 900); await t('touchStart', [X + 60, Y, 1], [m.springen[0], m.springen[1], 2]);
  const h = await beides; b = await f(s); pruefe('Laufen und Springen zugleich', h > 2300 && b.vx > 80, `Höhe ${h}, Tempo ${b.vx}, x ${b.x}`);
  const gedr = () => s.evaluate(() => [...document.querySelectorAll('.gedrueckt')].map((k) => k.classList[1]).sort().join('+'));
  await t('touchMove', [X + 60, Y, 1], [m.angriff[0], m.angriff[1], 2]); pruefe('Daumen rutscht zu Angriff', (await gedr()) === 'angriff');
  await t('touchMove', [X + 60, Y, 1], [(m.angriff[0] + m.schild[0]) / 2, (m.angriff[1] + m.schild[1]) / 2, 2]); pruefe('Zwischen Schild und Angriff gelten beide', (await gedr()) === 'angriff+schild');
  await t('touchEnd'); pruefe('Loslassen löst alles', (await gedr()) === '');
  await s.waitForFunction(() => window.figur().boden >= 0 && window.figur().lage === 0, null, { timeout: 8000 });
  await t('touchStart', [(m.angriff[0] + m.schild[0]) / 2, (m.angriff[1] + m.schild[1]) / 2, 3]);
  pruefe('Ein Daumen zwischen Schild und Angriff greift', await s.waitForFunction(() => window.figur().lage === 21, null, { timeout: 1500 }).then(() => true, () => false)); await t('touchEnd');
  await s.waitForFunction(() => window.figur().lage === 0, null, { timeout: 4000 });
  await t('touchStart', [X, Y, 1]); await t('touchMove', [X + 24, Y, 1]); await s.waitForTimeout(300); b = await f(s); pruefe('Leichtes Neigen geht', b.lage === 1, `Lage ${b.lage}`); await t('touchEnd');
  await s.keyboard.press('KeyA'); await s.waitForTimeout(50); pruefe('Tastatur blendet das Gamepad aus', await s.evaluate(() => !document.querySelector('.gamepad').classList.contains('an')));
  // Tasten einstellen: Das Gamepad scheint durch das Menü
  await s.tap('.rad'); await s.waitForTimeout(200); pruefe('Pause ganz im Bild, Tasten groß genug', await s.evaluate(() => { const d = document.querySelector('.pause'), r = d.getBoundingClientRect(); return d.open && r.top >= 0 && r.bottom <= innerHeight && d.scrollHeight <= d.clientHeight + 1 && [...d.querySelectorAll('.pausewahl button')].filter((k) => k.offsetParent).every((k) => k.offsetHeight >= 56); })); await s.screenshot({ path: 'pruefbilder/pause_handy.png' });
  await s.tap('.pause .optionen'); await s.waitForTimeout(200);
  const stelle = (name, wert) => s.evaluate(([n, w]) => { const r = [...document.querySelectorAll('.menue .zeile')].find((z) => z.textContent === n).querySelector('input'); if (r.type === 'checkbox') r.click(); else { r.value = w; r.dispatchEvent(new Event('input', { bubbles: true })); } }, [name, wert]);
  await stelle('Button size', '1.2'); await s.waitForTimeout(350);
  pruefe('Beim Einstellen sieht man die Tasten', await s.evaluate(() => +getComputedStyle(document.querySelector('.gamepad')).opacity > 0.5 && document.querySelector('.knopf.springen').getBoundingClientRect().width > 75));
  await stelle('Button size', '1'); await stelle('Show frame rate'); await s.waitForTimeout(1400);
  pruefe('Danach ist das Menü wieder da', await s.evaluate(() => !document.querySelector('.probe')));
  await s.tap('.menue[open] .zurueckknopf'); await s.waitForTimeout(200); await s.tap('.pause .weiter'); await s.waitForTimeout(1300);
  pruefe('Bildrate wird angezeigt', /^\d+ fps/.test(await s.textContent('.rate')), await s.textContent('.rate'));
  // Digipad: acht Richtungen, der Daumen gleitet ohne Absetzen, kurzes Antippen zählt
  const auswahl = async () => { await s.tap('.rad'); await s.waitForTimeout(200); await s.tap('.pause .optionen'); await s.waitForTimeout(200); await s.locator('.menue button', { hasText: 'Choose and move' }).tap(); await s.waitForSelector('.verschieben .kasten'); await s.waitForTimeout(400); };
  const zu = async () => { await s.locator('.verschieben .haupt').tap(); await s.waitForTimeout(200); await s.tap('.menue[open] .zurueckknopf'); await s.waitForTimeout(200); await s.tap('.pause .weiter'); await s.waitForTimeout(500); };
  await auswahl(); await s.locator('.verschieben .wahl button').nth(1).tap(); await s.waitForTimeout(200);
  pruefe('Digipad ersetzt den Stick', await s.evaluate(() => getComputedStyle(document.querySelector('.knauf')).display === 'none' && document.querySelector('.digikreuz').getBoundingClientRect().width > 100));
  // Mit dem Finger verschieben: Es folgt dem Daumen genau, bleibt im Bild und kommt mit „Reset“ zurück
  await t('touchStart', [X + 20, Y - 10, 1]); await t('touchMove', [X + 60, Y - 40, 1]); await t('touchMove', [X + 100, Y - 90, 1]); await t('touchEnd');
  let [px, py] = await mitte(); pruefe('Digipad folgt dem Finger', Math.abs(px - X - 80) <= 1 && Math.abs(py - Y + 80) <= 1, `${px - X}, ${py - Y}`);
  await s.screenshot({ path: 'pruefbilder/digipad_menue.png' });
  await t('touchStart', [px, py, 1]); await t('touchMove', [840, -50, 1]); await t('touchEnd'); [px, py] = await mitte(); pruefe('Bleibt ganz im Bild und auf seiner Hälfte', px <= 851 / 2 - 69 && py >= 69, `${px}, ${py}`);
  await s.locator('.verschieben .fuss button').first().tap(); pruefe('Zurücksetzen stellt den alten Platz her', (await mitte()).join() === `${X},${Y}`); await zu();
  const an = () => s.evaluate(() => [...document.querySelectorAll('.digikreuz [data-r].an')].map((p) => p.dataset.r).join('+'));
  const soll = ['0', '0+1+2', '2', '2+3+4', '4', '4+5+6', '6', '0+6+7'], ist = [];
  await t('touchStart', [X, Y, 1]);
  for (let i = 0; i < 8; i++) { await t('touchMove', [X + Math.cos(i * Math.PI / 4) * 45, Y - Math.sin(i * Math.PI / 4) * 45, 1]); ist.push(await an()); if (i === 1) await s.screenshot({ path: 'pruefbilder/digipad_schraeg.png' }); }
  pruefe('Digipad: acht Richtungen ohne Absetzen', ist.join() === soll.join(), ist.join()); await t('touchEnd'); pruefe('Digipad: Loslassen löst alles', (await an()) === '');
  await s.waitForFunction(() => window.figur().lage === 0 && window.figur().boden >= 0, null, { timeout: 6000 }).catch(() => {});
  a = await f(s); const hin = a.x > 0 ? -1 : 1; await t('touchStart', [X + hin * 40, Y, 1]); await t('touchEnd'); await s.waitForTimeout(400); b = await f(s);
  pruefe('Digipad: Antippen macht einen kleinen Schritt', (b.x - a.x) * hin > 0 && Math.abs(b.x - a.x) < 1500, b.x - a.x);
  await t('touchStart', [X + hin * 40, Y - 40, 1]); await s.waitForTimeout(350); b = await f(s); pruefe('Digipad: schräg hoch rennt', b.lage === 2, `Lage ${b.lage}`); await t('touchEnd');
  await auswahl(); await s.locator('.verschieben .wahl button').first().tap(); await zu(); pruefe('Der Stick ist wieder da', await s.evaluate(() => getComputedStyle(document.querySelector('.knauf')).display !== 'none'));
  // Hochkant steht der Kampf still
  await t('touchStart', [X, Y, 1]); await t('touchMove', [X - 60, Y, 1]); await s.waitForTimeout(200);
  await s.setViewportSize({ width: 393, height: 851 }); pruefe('Hochkant kommt der Hinweis', await s.isVisible('.drehen'));
  await s.waitForTimeout(200); a = await f(s); await s.waitForTimeout(500); b = await f(s); pruefe('Hochkant steht das Spiel still', a.x === b.x && a.zeit === b.zeit);
  await t('touchEnd');
  await s.setViewportSize({ width: 851, height: 393 }); await s.waitForTimeout(900);
  await s.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  pruefe('App-Wechsel öffnet die Pause', await s.evaluate(() => document.querySelector('.pause').open));
}
async function pad() {
  const s = await oeffne({ viewport: { width: 1280, height: 720 } });
  await s.addInitScript(() => { window.pad = { connected: true, axes: [0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }; navigator.getGamepads = () => [window.pad]; });
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 40000 });
  const k = (i, an) => s.evaluate(([n, w]) => { window.pad.buttons[n] = { pressed: w, value: +w }; }, [i, an]);
  /** So lange halten, dass das Spiel den Knopf in mehreren Bildern sieht, auch wenn es gerade noch lädt. */
  const bilder = () => s.evaluate(() => new Promise((r) => { let n = 0; const g = () => (++n > 5 ? r() : requestAnimationFrame(g)); g(); }));
  // Vom großen Knopf zweimal nach unten und einmal nach rechts: „Gegen den Computer“, „Zu zweit“, „Frei üben“
  for (const [achse, w] of [[1, 1], [1, 1], [0, 1]]) { await s.evaluate(([a, w]) => { window.pad.axes[a] = w; }, [achse, w]); await bilder(); await s.waitForTimeout(80); await s.evaluate((a) => { window.pad.axes[a] = 0; }, achse); await bilder(); await s.waitForTimeout(80); }
  pruefe('Controller wandert zu „Frei üben“', await s.evaluate(() => document.activeElement.classList.contains('ueben')));
  for (let i = 0; i < 2; i++) { await k(0, true); await bilder(); await s.waitForTimeout(100); await k(0, false); await bilder(); await s.waitForTimeout(100); }
  pruefe('Controller startet das Spiel', await s.evaluate(() => document.querySelector('#spiel').classList.contains('spielt')));
  const st = async (n) => { await k(n, true); await bilder(); await k(n, false); await bilder(); await s.waitForTimeout(200); return s.evaluate(() => document.querySelector('.pause').open); };
  pruefe('Start am Controller öffnet die Pause', await st(9)); pruefe('A auf „Weiterspielen“ schließt sie', !(await st(0))); pruefe('Start öffnet und schließt', (await st(9)) && !(await st(9))); await s.waitForTimeout(600);
  const a = await f(s); await s.evaluate(() => { window.pad.axes[0] = -0.95; });
  // Fünf Seiten laufen gleichzeitig: Zeit messen statt fest warten, damit ein kurzer Ruckler nicht als Fehler zählt
  const dauer = await s.evaluate((x) => new Promise((r) => { const t = performance.now(), g = () => { const d = performance.now() - t; window.figur().x < x - 1500 || d > 2000 ? r(Math.round(d)) : requestAnimationFrame(g); }; g(); }), a.x);
  pruefe('Linker Stick rennt', dauer < 1500, `${dauer} ms`);
  await s.evaluate(() => { window.pad.axes[0] = 0; }); const hoehe = hoechste(s, 1000); await k(3, true); pruefe('Y springt', (await hoehe) > 2500); await k(3, false);
  await s.waitForFunction(() => window.figur().boden >= 0 && window.figur().lage === 0, null, { timeout: 6000 }); await k(1, true);
  pruefe('B wirft den Dachziegel', await s.waitForFunction(() => window.runde().geschosse === 1 || window.figur(1).prozent > 0, null, { timeout: 5000 }).then(() => true, () => false));
}
/** Zu zweit an einer Tastatur: beide laufen, beide schlagen, eine ganze Runde bis zum Siegerbild und zurück. */
async function zweit() {
  const s = await oeffne({ viewport: { width: 1280, height: 720 } });
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 40000 });
  await s.focus('.auswahl .zwei'); await s.keyboard.press('Space'); await s.waitForTimeout(80); await s.keyboard.press('Space'); await s.waitForTimeout(300);
  const g = (i) => s.evaluate((n) => window.figur(n), i);
  const a0 = await g(0), b0 = await g(1);
  await s.waitForFunction(() => window.runde().phase === 1, null, { timeout: 8000 });
  await s.keyboard.down('KeyD'); await s.keyboard.down('ArrowLeft'); const beide = await s.waitForFunction(([a, b]) => window.figur(0).x > a + 1000 && window.figur(1).x < b - 1000, [a0.x, b0.x], { timeout: 3000 }).then(() => true, () => false); await s.keyboard.up('KeyD'); await s.keyboard.up('ArrowLeft');
  pruefe('Zu zweit: beide laufen gleichzeitig', beide);
  await s.keyboard.press('Period', { delay: 60 }); pruefe('Punkt: Spieler 2 schickt den Lichtstoß', await s.waitForFunction(() => window.runde().geschosse === 1 || window.figur(0).prozent > 0, null, { timeout: 5000 }).then(() => true, () => false)); await s.waitForTimeout(1500);
  const heran = async (taste, langsam) => { // langsam gehen, bis der Schlag reicht
    await s.keyboard.down(langsam); await s.keyboard.down(taste);
    await s.waitForFunction(() => Math.abs(window.figur(0).x - window.figur(1).x) < 1050, null, { timeout: 5000 }).catch(() => {});
    await s.keyboard.up(taste); await s.keyboard.up(langsam); await s.waitForTimeout(250);
  };
  await heran('KeyD', 'ShiftLeft');
  await s.keyboard.press('KeyF', { delay: 50 }); await s.waitForTimeout(600);
  const b2 = await g(1); pruefe('F trifft Spieler 2', b2.prozent > 0, `${b2.prozent}%`);
  await heran('ArrowLeft', 'ShiftRight');
  await s.keyboard.press('Comma', { delay: 50 }); await s.waitForTimeout(600); pruefe('Komma trifft Spieler 1', (await g(0)).prozent > 0);
  pruefe('Anzeige zeigt den Schaden', (await s.textContent('.tafel.t2 .zahl')) === `${(await g(1)).prozent}%`);
  const balken = await s.evaluate(() => [...document.querySelectorAll('.schadensbalken')].slice(0, 2).map((b, i) => ({ soll: Math.min(100, window.figur(i).prozent / 1.2), ist: parseFloat(b.style.getPropertyValue('--voll')), an: b.style.opacity === '1', breite: b.offsetWidth })));
  pruefe('Balken über beiden Köpfen passen zum Schaden', balken.length === 2 && balken.every((b) => b.an && b.breite >= 30 && Math.abs(b.soll - b.ist) < 0.2), balken.map((b) => `${b.ist}%`).join(' '));
  await s.waitForTimeout(300); await s.keyboard.down('KeyF'); await s.waitForTimeout(350); pruefe('Halten lädt den Wuchtschlag auf', (await g(0)).laedt === 1); await s.keyboard.up('KeyF');
  await s.waitForFunction(() => [0, 1].every((i) => window.figur(i).lage === 0), null, { timeout: 5000 }).catch(() => {});
  await heran('KeyD', 'ShiftLeft'); await s.keyboard.down('Slash'); await s.waitForTimeout(200); const p0 = (await g(1)).prozent;
  await s.keyboard.down('KeyH'); await s.keyboard.press('KeyF', { delay: 60 }); await s.keyboard.up('KeyH');
  pruefe('H und F packen Spieler 2 durch den Schild', await s.waitForFunction(() => window.figur(1).lage === 23, null, { timeout: 1500 }).then(() => true, () => false));
  await s.keyboard.up('Slash'); await s.keyboard.down('KeyD'); await s.waitForTimeout(700); await s.keyboard.up('KeyD'); pruefe('Danach wirft eine Richtung', (await g(1)).prozent >= p0 + 8);
  // Spieler 2 läuft dreimal in die Tiefe
  await s.keyboard.down('ArrowRight');
  const ende = await s.waitForSelector('.geschafft .ende h2', { timeout: 40000 }).then((e) => e.textContent(), () => '');
  await s.keyboard.up('ArrowRight'); pruefe('Nach drei Leben kommt das Siegerbild', ende === 'Player 1 wins!', ende);
  await s.waitForTimeout(500); await s.keyboard.press('Enter'); await s.waitForTimeout(300);
  const r = await s.evaluate(() => window.runde()); pruefe('Nochmal startet neu', r.phase === 0 && (await g(1)).leben === 3);
  // Pause mit der Tastatur: Escape hält an, jedes Zurück führt eine Ebene höher, danach drückt die Leertaste nicht den Menüknopf
  const pz = () => s.evaluate(() => [...document.querySelectorAll('dialog[open]')].map((d) => (d.classList.contains('pause') ? 'pause' : 'menue')).join());
  await s.waitForTimeout(3500); await s.keyboard.press('Escape'); await s.waitForTimeout(200); pruefe('Escape öffnet die Pause', (await pz()) === 'pause', await pz());
  const z1 = await f(s); await s.waitForTimeout(400); pruefe('In der Pause steht der Kampf', (await f(s)).zeit === z1.zeit, z1.zeit); await s.screenshot({ path: 'pruefbilder/pause_pc.png' });
  await s.keyboard.press('ArrowDown'); await s.keyboard.press('Enter'); await s.waitForTimeout(200); pruefe('Angriffe öffnen sich aus der Pause', (await pz()) === 'menue' && (await s.isVisible('.kombo, .zug'))); await s.screenshot({ path: 'pruefbilder/pause_angriffe.png' });
  await s.keyboard.press('Escape'); await s.waitForTimeout(200); pruefe('Escape führt zur Pause zurück', (await pz()) === 'pause', await pz());
  await s.keyboard.press('Escape'); await s.waitForTimeout(400); pruefe('Noch einmal Escape spielt weiter', (await pz()) === '' && (await f(s)).zeit > z1.zeit);
  await s.keyboard.press('Space'); await s.waitForTimeout(200); pruefe('Leertaste öffnet danach kein Menü', (await pz()) === '', await pz());
  await s.click('.rad'); await s.click('.pause .neustart'); await s.waitForTimeout(300); const nz = await s.evaluate(() => window.runde()); pruefe('Neu starten beginnt von vorn', nz.phase === 0 && (await pz()) === '', nz.phase);
  await s.click('.rad'); await s.click('.pause .hauptmenue'); await s.waitForTimeout(300); pruefe('Zum Titelbild', !(await s.evaluate(() => document.querySelector('#spiel').classList.contains('spielt'))));
}
async function computer() {
  const s = await oeffne({ viewport: { width: 851, height: 393 }, hasTouch: true, isMobile: true });
  await s.goto(adresse); await s.waitForSelector('.titel.bereit', { timeout: 40000 });
  pruefe('Am Handy nur sinnvolle Knöpfe', !(await s.isVisible('.auswahl .zwei')));
  const s2 = await oeffne({ viewport: { width: 1280, height: 720 } });
  await s2.addInitScript(() => { if (!localStorage.length) localStorage.setItem('crush-brawlers-einstellungen', '{"sprache":"de","ruhig":true}'); });
  await s2.goto(adresse); await s2.waitForSelector('.titel.bereit', { timeout: 40000 });
  pruefe('Alte Einstellung hält nicht auf Deutsch fest', (await s2.textContent('.titel .computer')) === 'Versus Computer');
  const wo = () => s2.evaluate(() => document.activeElement.className);
  const stufe = () => s2.evaluate(() => document.querySelector('.staerke [aria-pressed=true]').className);
  await s2.keyboard.press('Enter'); pruefe('Mittel und Kampf sind vorgewählt', (await stufe()) === 'mittel' && (await wo()) === 'kampflos');
  await s2.keyboard.press('Escape'); pruefe('Escape führt zurück', (await wo()) === 'spielen');
  await s2.keyboard.press('Enter'); await s2.focus('.staerke .mittel'); await s2.keyboard.press('ArrowRight'); pruefe('Pfeil nach rechts geht zur nächsten Stufe', (await wo()) === 'schwer'); await s2.keyboard.press('Space');
  await s2.keyboard.press('ArrowDown'); pruefe('Pfeil nach unten geht eine Zeile tiefer', (await wo()).startsWith('platzwahl t2'), await wo()); await s2.keyboard.press('ArrowDown'); await s2.keyboard.press('ArrowDown'); pruefe('Und weiter bis zu den Arenen', (await wo()).startsWith('ort '), await wo());
  await s2.keyboard.press('ArrowDown'); pruefe('Ganz unten liegt der Kampfknopf', (await wo()) === 'kampflos', await wo()); await s2.keyboard.press('Enter'); await s2.waitForTimeout(400);
  pruefe('Schwer startet mit der Tastatur', (await s2.evaluate(() => window.runde().gegner)) === 'schwer' && (await s2.textContent('.tafel.t2 .name')) === 'Hard');
  await s2.click('.rad'); await s2.click('.pause .optionen'); await s2.selectOption('select.sprache', 'de'); await s2.reload(); await s2.waitForSelector('.titel.bereit', { timeout: 40000 });
  await s2.keyboard.press('Enter'); pruefe('Stufe und Sprache bleiben gemerkt', (await stufe()) === 'schwer' && (await s2.textContent('.staerke .schwer')) === 'Schwer');
  await s2.click('.rad'); await s2.click('.reiterwahl button:nth-child(2)');
  const zt = () => s2.evaluate(() => [document.querySelectorAll('.kombo').length, document.querySelector('.kombo .taste.angriff')?.textContent].join());
  const offen = () => s2.evaluate(() => [...document.querySelectorAll('.bereiche')].map((d) => +d.open).join());
  pruefe('Moves sind aufgeklappt, Kombos zugeklappt', (await offen()) === '1,0' && await s2.isVisible('.moves .zug') && !(await s2.isVisible('.kombo')));
  await s2.click('.kombos summary'); await s2.click('.moves summary'); pruefe('Beide lassen sich umklappen', (await offen()) === '0,1' && await s2.isVisible('.kombo'));
  pruefe('Kein Fehlalarm wegen Übersetzung', !(await s2.$('.uebersetzer')));
  pruefe('Anleitung zeigt Kombos für die Tastatur', (await zt()) === '7,J', await zt());
  await s2.click('.schalter'); pruefe('Schalter „Kombos klappen immer“', (await s2.textContent('.schalter')) === 'Kombos klappen immer' && !(await s2.$('.bereich')) && (await s2.evaluate(() => JSON.parse(localStorage.getItem('crush-brawlers-einstellungen')).kombosImmer)));
  await s2.click('.schalter'); pruefe('Unmögliche Kombos sind markiert', (await s2.locator('.nie').count()) === 3); pruefe('Und wieder aus', (await s2.textContent('.schalter')) === 'Kombos brauchen passenden Schaden' && !!(await s2.$('.bereich')));
  await s2.selectOption('select.geraet', 'controller'); pruefe('Und auf Wunsch für den Controller', (await zt()) === '7,A' && (await offen()) === '0,1');
  await s2.evaluate(() => { document.querySelector('.menue h2').textContent = 'Fremd'; });
  pruefe('Hinweis, wenn der Browser mitübersetzt', await s2.waitForSelector('.uebersetzer', { timeout: 5000 }).then(() => true, () => false)); await s2.close();
  await s.tap('.titel .computer'); await s.tap('.staerke .mittel'); await s.tap('.kampflos');
  const getroffen = await s.waitForFunction(() => window.figur(0).prozent > 0, null, { timeout: 25000 }).then(() => true, () => false);
  pruefe('Der Computer greift an', getroffen);
}
await Promise.all([tasten(), handy(), pad(), zweit(), computer()]);
await br.close();
process.exit(schlecht ? 1 : 0);
