// Prüft alle Werkzeuge hochkant, quer und am PC: Kein Knopf verdeckt oder abgeschnitten, der Griff zieht und klappt, Diktat und Wunschliste gehen auf.
// Aufruf: node werkzeuge/werkbank.mjs [arena|rueckblick|figur|klang|liste] [hoch,quer,klein,kleinquer,pc] (Seite 5173, Server 8787, anders mit SEITE und SERVER). Für `rueckblick` vorher `rueckblick.mjs`, das legt den Kampf ab.
// Wer dabei weiterbauen will: npm run fertig, dann SEITE=http://localhost:4199/Crush-Brawlers/ davorsetzen. Bilder: pruefbilder/bank_*.png. Jedes neue Werkzeug hier eintragen.
import './knapp.mjs';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const S = process.env.SERVER ?? 'http://localhost:8787', H = process.env.SEITE ?? 'http://localhost:5173/', nur = process.argv[2] ?? '';
let fehler = 0;
const pruefe = (n, ok, m = '') => { if (!ok) fehler++; console.log(ok ? 'ok    ' : 'FEHLER', n, ok ? '' : m); };
const ruf = async (z, weg, d) => (await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: new URL(H).origin, Authorization: `Bearer ${z}` }, body: JSON.stringify(d ?? {}) })).json();
const geheim = randomBytes(32).toString('hex'), ich = await ruf('', 'neu', { name: `Bank ${Date.now() % 100000}`, mail: randomBytes(32).toString('hex'), geheim });
const GROESSEN = { hoch: [411, 850], quer: [890, 411], klein: [360, 640], kleinquer: [640, 360], pc: [1440, 810] };
/** Knöpfe, die man sieht, aber nicht treffen kann. In rollenden Bereichen zählt nur, was gerade ins Fenster passt. */
const versteckt = (s) => s.evaluate(() => {
  const wurzel = [...document.querySelectorAll('dialog[open]')].at(-1) ?? document, aus = [];
  for (const k of wurzel.querySelectorAll('button, a[href], select, textarea, input')) {
    if (!k.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || k.matches('.streifen *, .feld')) continue;
    const q = k.getBoundingClientRect(); if (!q.width) continue;
    let drin = true, klebt = false; for (let e = k.parentElement; e; e = e.parentElement) { const st = getComputedStyle(e); if (st.position === 'sticky') klebt = true; if (/auto|scroll/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 1) { const r = e.getBoundingClientRect(); if (!klebt && (q.top < r.top || q.bottom > r.bottom - (r.height > 230 ? 70 : 0))) drin = false; } if (/auto|scroll/.test(st.overflowX) && e.scrollWidth > e.clientWidth + 1) { const r = e.getBoundingClientRect(); if (q.left < r.left - 1 || q.right > r.right + 1) drin = false; } }
    const y = q.top + q.height / 2, name = (k.textContent || k.getAttribute('aria-label') || k.className).trim().slice(0, 22);
    if (!drin) continue;
    if (q.left < -1 || q.right > innerWidth + 1 || q.top < -1 || q.bottom > innerHeight + 1) { aus.push(`${name} ragt hinaus`); continue; }
    for (const x of [q.left + Math.min(8, q.width / 3), q.left + q.width / 2, q.right - Math.min(8, q.width / 3)]) { const o = document.elementFromPoint(x, y); if (o && !k.contains(o) && !o.closest('.mikro')) { aus.push(`${name} verdeckt von ${o.className || o.tagName}`); break; } }
  }
  return aus;
});
const br = await starteBrowser(true, false, ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']);
try {
  const team = await ruf(ich.zeichen, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 });
  // Ein abgebrochener Lauf lässt seinen Clan auf dem lokalen Testserver liegen, dann schlägt danach alles mit dem Team fehl
  if (team.fehler) throw new Error(`Team-Clan geht nicht (${team.fehler}): Auf dem lokalen Server liegt noch ein HenSoKai aus einem abgebrochenen Lauf`);
  await ruf(ich.zeichen, 'post', { text: 'Ein Wunsch zum Prüfen', art: 'allgemein' });
  for (const [g, [width, height]] of Object.entries(GROESSEN)) {
    if (process.argv[3] && !process.argv[3].split(',').includes(g)) continue;
    const handy = g !== 'pc', neu = async () => {
      const s = await (await br.newContext({ viewport: { width, height }, deviceScaleFactor: handy ? 2 : 1, hasTouch: handy, isMobile: handy, permissions: ['microphone'] })).newPage();
      s.on('pageerror', (e) => pruefe(`${g}: kein Absturz`, false, e.message));
      await s.addInitScript((z) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'niedrig', sprache: 'de' })); }, ich.zeichen);
      return s;
    };
    const sieh = async (s, n) => { await s.waitForTimeout(500); await s.screenshot({ path: `pruefbilder/bank_${g}_${n}.png` }); const v = await versteckt(s); pruefe(`${g} ${n}: alles erreichbar`, !v.length, v.join(' | ')); };
    /** Griff ziehen und antippen. `mass` misst die Leiste. */
    const zieh = async (s, n, wo) => {
      const mass = () => s.evaluate((w) => { const q = document.querySelector(w).getBoundingClientRect(); return q.width < innerWidth * 0.9 ? q.width : q.height; }, wo), quer = await s.evaluate((w) => document.querySelector(w).getBoundingClientRect().width < innerWidth * 0.9, wo);
      const mitte = async () => { const q = await s.locator('.griff').boundingBox(); return [q.x + q.width / 2, q.y + q.height / 2]; };
      const vor = await mass(); let [x, y] = await mitte(); await s.mouse.move(x, y); await s.mouse.down(); await s.mouse.move(x - (quer ? 60 : 0), y - (quer ? 0 : 60), { steps: 5 }); await s.mouse.up(); await s.waitForTimeout(300);
      const gross = await mass(); const voll = await s.evaluate(() => { const f = document.querySelector('.fach'); return !!f && f.scrollHeight <= f.clientHeight + 1; }); pruefe(`${g} ${n}: Griff zieht auf`, gross > vor + 30 || voll, `${vor} -> ${gross}`); await sieh(s, `${n}_weit`);
      [x, y] = await mitte(); await s.mouse.click(x, y); await s.waitForTimeout(300); const zu = await mass(); pruefe(`${g} ${n}: Antippen klappt zu`, zu < 60 || zu < vor - 60, `${gross} -> ${zu}`); await sieh(s, `${n}_zu`);
      [x, y] = await mitte(); await s.mouse.click(x, y); await s.waitForTimeout(300); pruefe(`${g} ${n}: Antippen klappt auf`, Math.abs(await mass() - gross) < 4, `${await mass()} statt ${gross}`);
    };
    let s;
    if (!nur || nur === 'arena') {
      s = await neu(); await s.goto(`${H}arena.html`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(3000); await sieh(s, 'arena');
      await s.click('[data-neu=tilda]'); await s.click('[data-neu=onno]'); await s.click('[data-tu=kampf]'); await s.waitForTimeout(2500); await s.click('[data-tu=spielen]');
      await zieh(s, 'arena', 'aside');
      const b = await s.locator('#bild').boundingBox(); await s.click('[data-tu=kreisen]'); await s.mouse.click(b.x + b.width / 2, b.y + b.height * 0.62); await s.waitForSelector('.wunsch textarea'); await s.locator('.wunsch input[type=file]').setInputFiles('pruefbilder/probe.png'); pruefe(`${g} arena: Bild eingefügt`, await s.waitForSelector('.wunsch .bilderreihe img[src]', { timeout: 8000 }).then(() => true, () => false)); await sieh(s, 'arena_bild'); await s.locator('.wunsch .bilderreihe .weg').click(); pruefe(`${g} arena: Bild entfernt`, await s.locator('.wunsch .bilderreihe img').count() === 0); await s.fill('.wunsch textarea', 'Probe'); await sieh(s, 'arena_wunsch');
      pruefe(`${g} arena: Kreis und Wunsch`, await s.locator('.wunsch').count() === 1);
      await s.locator('.wunsch .mikro').click(); await s.waitForSelector('.diktat .haupt:enabled'); await sieh(s, 'arena_diktat'); await s.click('.diktat button:not(.haupt)');
      await s.click('[data-tu=senden]'); pruefe(`${g} arena: Wunsch kommt in die Liste`, await s.waitForFunction(() => /in der Wunschliste/.test(document.querySelector('.melde').textContent), null, { timeout: 8000 }).then(() => true, () => false));
      await s.selectOption('.ortwahl', 'spiel'); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); pruefe(`${g} arena: Zum Spiel`, true); await s.context().close();
    }
    if ((!nur || nur === 'rueckblick') && existsSync('pruefbilder/rueckblick.kampf')) {
      s = await neu(); await s.addInitScript((k) => { window.kampfdatei = k; }, readFileSync('pruefbilder/rueckblick.kampf').toString('base64'));
      await s.goto(`${H}arena.html${readFileSync('pruefbilder/rueckblick_wunsch.txt', 'utf8').replace(/^#(.*)$/s, (_, j) => `#${encodeURIComponent(j)}`)}`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(3000); await s.locator('.wunsch').scrollIntoViewIfNeeded(); await sieh(s, 'rueckblick');
      pruefe(`${g} rueckblick: Kampf offen`, await s.locator('.schritt').isVisible() && !(await s.locator('[data-tu=kampf]').isVisible())); await s.context().close();
    }
    if (!nur || nur === 'figur') for (const f of handy && g !== 'hoch' && g !== 'quer' ? ['sojina'] : ['sojina', 'kai', 'adnaya', 'onno', 'tilda']) {
      s = await neu(); await s.goto(`${H}diashow.html?figur=${f}`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(1200); await sieh(s, `figur_${f}`);
      await s.click('[data-seite=mischen]'); await s.waitForTimeout(800); await sieh(s, `figur_${f}_mischen`);
      if (f === 'sojina' || f === 'onno') await zieh(s, `figur_${f}`, '.tafel');
      if (f === 'sojina' || f === 'tilda' || f === 'kai') {
        await sieh(s, `skin_${f}`); await s.fill('[data-feld=name]', 'Eiskönigin'); await s.fill('[data-feld=thema]', 'Herrscherin über einen gefrorenen See');
        for (const [id, t] of [['ober', 'Mantel mit Fellkragen'], ['schuhe', 'Stiefel aus Eis']]) { await s.locator(`details[data-id=${id}] summary`).click(); await s.waitForTimeout(500); await s.fill(`[data-feld=${id}]`, t); await sieh(s, `skin_${f}_${id}`); }
        await s.locator('details[data-id=waffe] summary').click(); await s.waitForTimeout(400); await s.locator('[data-idee=waffe]').nth(1).click(); pruefe(`${g} ${f}: Vorschlag kommt ins Feld`, (await s.inputValue('[data-feld=waffe]')) === await s.locator('[data-idee=waffe]').nth(1).textContent()); await sieh(s, `skin_${f}_waffe`);
        await s.locator('details[data-id=treffer] summary').click(); await s.waitForTimeout(400); await s.locator('.skin [data-fx=treffer][data-wert=C]').click(); await sieh(s, `skin_${f}_effekt`);
        pruefe(`${g} ${f}: nur ein Abschnitt offen`, await s.locator('.skin details[open]').count() === 1); await s.locator('[data-skin=speichern]').click(); pruefe(`${g} ${f}: Skin gespeichert`, await s.waitForSelector('.meine [data-oeffne]:nth-child(2) img', { timeout: 8000 }).then(() => true, () => false)); await s.locator('[data-skin=neu]').click();
        pruefe(`${g} ${f}: Skin kommt in die Liste`, await s.waitForFunction(() => /unter „Skins“/.test(document.querySelector('.gesendet').textContent), null, { timeout: 8000 }).then(() => true, () => false));
      }
      if (f === 'sojina') { await s.locator('.vorschlag .mikro').scrollIntoViewIfNeeded(); await s.locator('.vorschlag .mikro').click(); await s.waitForSelector('.diktat .haupt:enabled'); await s.click('.diktat button:not(.haupt)'); }
      await s.selectOption('.ortwahl', 'spiel'); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); pruefe(`${g} ${f}: Zum Spiel`, true); await s.context().close();
    }
    if (!nur || nur === 'klang') {
      s = await neu(); s.on('dialog', (d) => d.accept()); await s.goto(`${H}klang.html#adnaya`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForSelector('[data-quelle="3"]', { timeout: 15000 }); await sieh(s, 'klang_adnaya');
      pruefe(`${g} klang: Adnayas 72 Aufnahmen`, await s.locator('.quellen [data-quelle]').count() === 73);
      await s.locator('[data-quelle="3"]').click(); await s.locator('[data-platz="1"]').click(); await s.locator('[data-quelle="5"]').click(); pruefe(`${g} klang: zwei Klänge zugewiesen`, /2 von 2/.test(await s.locator('.wahl option:checked').textContent()));
      const strich = await s.locator('.welle canvas').evaluate((c) => c.width); pruefe(`${g} klang: Welle gezeichnet`, strich > 50);
      await s.locator('.welle').scrollIntoViewIfNeeded(); const q = await s.locator('[data-griff=von]').boundingBox(), links = () => s.locator('[data-griff=von]').evaluate((k) => parseFloat(k.style.left)), vorher = await links();
      await s.mouse.move(q.x + 17, q.y + 37); await s.mouse.down(); await s.mouse.move(q.x + 70, q.y + 37, { steps: 4 }); await s.mouse.up(); pruefe(`${g} klang: Schnittgriff`, await links() > vorher + 5, `${vorher} -> ${await links()}`); await sieh(s, 'klang_schnitt');
      await s.click('[data-tu=zweimal]'); await s.waitForTimeout(600); pruefe(`${g} klang: spielt vor`, Number(await s.locator('.balken input').inputValue()) > 0);
      await zieh(s, 'klang', 'aside');
      await s.locator('[data-tu=aufnehmen]').scrollIntoViewIfNeeded(); await s.click('[data-tu=aufnehmen]'); await s.waitForTimeout(1500); await s.click('[data-tu=aufnehmen]'); pruefe(`${g} klang: Aufnahme da`, await s.waitForSelector('.zweck:not([hidden])', { timeout: 6000 }).then(() => true, () => false)); await sieh(s, 'klang_eigen');
      await s.locator('.text textarea').fill('Wie ein nasser Lappen'); await s.click('[data-tu=senden]'); pruefe(`${g} klang: Wunsch kommt in die Liste`, await s.waitForFunction(() => /unter „Klänge“/.test(document.querySelector('.melde').textContent), null, { timeout: 8000 }).then(() => true, () => false), await s.locator('.melde').textContent());
      for (const f of ['tilda', 'onno', 'kai', 'sojina']) { await s.selectOption('.ortwahl', f); await s.waitForTimeout(500); await s.locator('[data-tu=danach]').scrollIntoViewIfNeeded(); for (let i = 0; i < 3; i++) await s.click('[data-tu=danach]'); await sieh(s, `klang_${f}`); }
      await s.selectOption('.ortwahl', 'spiel'); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); pruefe(`${g} klang: Zum Spiel`, true); await s.context().close();
    }
    if (!nur || nur === 'liste') {
      // Das Spiel selbst gibt es nur quer. Wer die Liste offen hat, darf das Handy aber drehen
      s = await neu(); if (height > width) await s.setViewportSize({ width: height, height: width }); await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.click('.titel .clanknopf'); await s.waitForSelector('.editoren'); if (width > height) await sieh(s, 'clan');
      await s.click('.editoren button:first-child'); await s.waitForSelector('.wunschliste article'); await s.setViewportSize({ width, height }); for (const [i, n] of [[1, 'allgemein'], [2, 'arenen'], [3, 'figuren'], [4, 'skins'], [5, 'klaenge']]) { await s.click(`.wunschliste .reiterwahl button:nth-child(${i})`); await sieh(s, `liste_${n}`); }
      await s.click('.wunschliste .reiterwahl button:nth-child(1)'); await s.click('.wunschliste .neu .mikro'); await s.waitForSelector('.diktat .haupt:enabled'); await sieh(s, 'liste_diktat'); await s.click('.diktat button:not(.haupt)');
      if (!(await ruf(ich.zeichen, 'wunsch')).wuensche.some((w) => w.art === 'skin')) await ruf(ich.zeichen, 'post', { art: 'skin', text: 'Skin „Nordwind“ für Onno\nThema: Sturm\nWaffe: Anker statt Laterne' });
      await s.waitForTimeout(8500); await s.click('.wunschliste .reiterwahl button:nth-child(4)'); await s.locator('.wunschliste article .zeile1').first().click(); await s.locator('.wunschliste article .taten button').first().click(); await s.waitForSelector('.bereit [data-skin=aendern]', { timeout: 60000 }); await s.waitForTimeout(800); await sieh(s, 'skin_aus_liste');
      await s.fill('[data-feld=thema]', `Thema aus ${g}`); await s.locator('[data-skin=aendern]').click(); await s.waitForFunction(() => /Gespeichert/.test(document.querySelector('.gesendet').textContent), null, { timeout: 8000 }).catch(() => {});
      pruefe(`${g}: Skin aus der Liste geändert`, (await ruf(ich.zeichen, 'wunsch')).wuensche.some((w) => w.text.includes(`Thema: Thema aus ${g}`))); await s.context().close();
    }
  }
} finally { await br.close(); const w = await ruf(ich.zeichen, 'weg', { geheim }); pruefe('Testkonto gelöscht', !w.fehler, w.fehler); }
console.log(fehler ? `${fehler} Fehler` : 'Alles gut'); process.exit(fehler ? 1 : 0);
