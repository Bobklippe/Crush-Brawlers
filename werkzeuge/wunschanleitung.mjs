// Macht die bebilderte Anleitung für die Wunschliste als ein Bild für WhatsApp: pruefbilder/wunschanleitung.png. Nur lokal (Seite 5173, Server 8787).
import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { starteBrowser } from './browser.mjs';
const S = 'http://localhost:8787', H = 'http://localhost:5173', O = 'pruefbilder/anleitung'; mkdirSync(O, { recursive: true });
const ruf = async (k, weg, d) => (await fetch(`${S}/konto/${weg}`, { method: 'POST', headers: { Origin: H, Authorization: `Bearer ${k?.zeichen ?? ''}` }, body: JSON.stringify(d ?? {}) })).json();
const neu = async (name, figur) => { const geheim = randomBytes(32).toString('hex'), r = await ruf(null, 'neu', { name, mail: randomBytes(32).toString('hex'), geheim, bild: { figur, kleid: 1 } }); if (!r.zeichen) throw new Error(JSON.stringify(r)); return { ...r, geheim }; };
const chef = await neu('Mondkatze', 'adnaya'), max = await neu('Blitzfuchs', 'onno');
try {
  const c = await ruf(chef, 'clan', { tat: 'neu', name: 'HenSoKai', kuerzel: 'HSK', farbe: 1, schrift: 0 }); if (!c.clan) throw new Error(JSON.stringify(c));
  await ruf(chef, 'clan', { tat: 'lade', name: 'Blitzfuchs' }); await ruf(max, 'clan', { tat: 'ja', id: (await ruf(max, 'clan')).ladungen[0].id });
  await ruf(chef, 'post', { text: 'Bitte einen Modus, in dem drei gegen einen kämpfen.', art: 'allgemein' });
  const br = await starteBrowser(true, false, ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${process.cwd().replace(/\\/g, '/')}/pruefbilder/diktat.wav`]);
  const seite = async () => {
    const s = await (await br.newContext({ viewport: { width: 740, height: 360 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, permissions: ['microphone'] })).newPage(); s.on('pageerror', (e) => console.log('FEHLER', e.message));
    await s.addInitScript((z) => { localStorage.setItem('crush-brawlers-konto', JSON.stringify({ zeichen: z, mail: 'pruefung@example.com' })); localStorage.setItem('crush-brawlers-einstellungen', JSON.stringify({ fassung: 2, qualitaet: 'hoch', sprache: 'de' })); }, max.zeichen);
    return s;
  };
  const bild = (s, n) => s.screenshot({ path: `${O}/${n}.png` });
  /** Gelber Ring um das, was man antippen soll. */
  const zeig = (s, wo) => s.evaluate((w) => { document.querySelectorAll('.zeigring').forEach((e) => e.remove()); for (const x of [w].flat()) { const e = document.querySelector(x), r = e.getBoundingClientRect(), k = document.createElement('i'); k.className = 'zeigring'; k.style.cssText = `position:fixed;z-index:99999;pointer-events:none;left:${r.left - 7}px;top:${r.top - 7}px;width:${r.width + 14}px;height:${r.height + 14}px;box-sizing:border-box;border:4px solid #ff4d3d;border-radius:20px;box-shadow:0 0 0 2px #fff`; (e.closest('dialog[open]') ?? document.body).append(k); } }, wo);
  let s = await seite();
  await s.goto(H); await s.waitForSelector('.titel.bereit', { timeout: 60000 }); await s.waitForTimeout(3000); await zeig(s, '.titel .clanknopf'); await bild(s, 1);
  await s.click('.titel .clanknopf'); await s.waitForSelector('.editoren'); await s.waitForTimeout(700); await zeig(s, ['.editoren']); await bild(s, 2);
  await s.click('.editoren button:first-child'); await s.waitForSelector('.wunschliste article'); await s.waitForTimeout(400); await zeig(s, '.wunschliste .neu .mikro'); await bild(s, 3);
  await s.click('.wunschliste .neu .mikro'); await s.waitForSelector('.diktat .haupt:enabled'); await s.waitForTimeout(3200); await zeig(s, '.diktat .haupt'); await bild(s, 4);
  await s.context().close(); s = await seite();
  await s.goto(`${H}/arena.html`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.waitForTimeout(3500); await s.click('[data-tu=kreisen]');
  const k = [338, 171]; await s.mouse.move(k[0] + 34, k[1]); await s.mouse.down(); for (let i = 1; i <= 30; i++) await s.mouse.move(k[0] + 34 * Math.cos(i * 0.21), k[1] + 17 * Math.sin(i * 0.21)); await s.mouse.up();
  await s.waitForSelector('.wunsch textarea'); await s.fill('.wunsch textarea', 'Diese Plattform größer machen und mit Blumen schmücken.'); await s.waitForTimeout(700); await zeig(s, ['[data-tu=senden]']); await bild(s, 5);
  await s.context().close(); s = await seite();
  await s.goto(`${H}/diashow.html?figur=sojina`); await s.waitForSelector('.bereit', { timeout: 90000 }); await s.click('[data-seite=mischen]'); await s.waitForTimeout(3000); await bild(s, 6);
  await s.context().close();
  const p = await (await br.newContext({ viewport: { width: 1500, height: 2000 } })).newPage();
  const schrift = (n) => `data:font/woff2;base64,${readFileSync(n).toString('base64')}`, foto = (n) => `data:image/png;base64,${readFileSync(`${O}/${n}.png`).toString('base64')}`;
  const T = [['Spiel öffnen, auf „Clan“', 'Du musst angemeldet sein.'], ['Oben einen Knopf wählen', 'Wunschliste oder einer der Editoren.'], ['Allgemeiner Wunsch', 'Eintippen oder aufs Mikrofon tippen.'], ['Einfach sprechen', '„Fertig“, dann „Wunsch hinzufügen“.'], ['Arena-Editor', '„Einkreisen“, Kreis ziehen, Wunsch dazu.'], ['Charaktereditor', 'Teile mischen, Wunsch dazu, „Abschicken“.']];
  await p.setContent(`<style>@font-face{font-family:T;src:url(${schrift('node_modules/@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2')})}@font-face{font-family:B;src:url(${schrift('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2')})}
  *{box-sizing:border-box;margin:0}body{width:1500px;height:2000px;padding:44px 40px;background:#1d1233;color:#fff3df;font:42px/1.15 B;display:flex;flex-direction:column}h1{font:400 74px/1 T;color:#ffc861}h1+p{margin:14px 0 26px;font-size:46px}
  main{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:24px 26px}section{background:#2d1f4e;border-radius:26px;padding:16px;display:flex;flex-direction:column}img{width:100%;border-radius:16px;display:block}.t{display:flex;gap:18px;align-items:center;flex:1;padding:10px 4px 0}b{flex:none;width:76px;height:76px;border-radius:50%;background:#ffc861;color:#2a1740;font:400 40px/76px T;text-align:center}h2{font:50px/1.05 B;color:#ffc861}
  footer{margin-top:26px;padding:22px 30px;border-radius:26px;background:#ffc861;color:#2a1740;font-size:44px;text-align:center}</style>
  <h1>So wünscht ihr euch was!</h1><p>Das Wünsche-Werkzeug für Crush Brawlers</p><main>${T.map(([a, b], i) => `<section><img src="${foto(i + 1)}"><div class="t"><b>${i + 1}</b><div><h2>${a}</h2>${b}</div></div></section>`).join('')}</main><footer>Alle sehen alle Wünsche. An Claude geht nur, was der Clan-Chef freigibt.</footer>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); console.log('Höhe', await p.evaluate(() => document.documentElement.scrollHeight));
  await p.screenshot({ path: 'pruefbilder/wunschanleitung.png' }); await br.close();
} finally { for (const k of [chef, max]) await ruf(k, 'weg', { geheim: k.geheim }); }
