/**
 * Musikrichtungen als reine Regeln: Schlagzeug, Bass und Begleitung als kurze Muster, dazu Instrumente und Effekte.
 * Melodie und Akkorde bleiben immer gleich, nur alles darum herum wechselt. Je Rolle getrennt abgelegt, damit sich bis zu drei mischen lassen.
 *
 * Muster: ein Zeichen je Teilschlag, Leerzeichen trennen Schläge. `r` Teile je Schlag (4 gerade, 3 triolisch), `ms` Schläge je Takt, mehrere Takte hintereinander erlaubt.
 * Trommeln: `X` laut, `x` normal, `o` leise. Bass: 1 Grundton, 3, 5, 6, 7, 8 Oktave, `a` leitet zum nächsten Akkord. Begleitung: `X` `x` Akkord, 1 bis 4 einzelne Akkordtöne, `m` abgedämpft.
 * Überall: `-` hält den Ton, `.` ist Pause.
 */
export type ZeilenId = 'melodie' | 'antwort' | 'begleitung' | 'bass' | 'schlagzeug' | 'geraeusche' | 'chor' | 'hoehepunkt' | 'uebergaenge' | 'belohnung';
export type Rolle = 'antrieb' | 'begleitung' | 'klang';
export const ROLLE: Record<ZeilenId, Rolle> = { schlagzeug: 'antrieb', bass: 'antrieb', uebergaenge: 'antrieb', geraeusche: 'begleitung', begleitung: 'begleitung', antwort: 'begleitung', chor: 'begleitung', melodie: 'klang', hoehepunkt: 'klang', belohnung: 'klang' };
/** Eingestellte Effekte: je Effekt die Reglerwerte in der Reihenfolge aus `EFFEKTE`. Was fehlt, ist aus. */
export type Fx = Record<string, number[]>;
export type Trommeln = Partial<Record<'k' | 's' | 'g' | 'h' | 'o' | 'c' | 'r' | 't' | 'l' | 'b', string>>;
type Drei<T> = [T, T, T];
export interface Genre {
  id: string; name: string; was: string;
  tempo: number;
  /** Schläge je Takt und gerade oder triolisch. Fehlt es, gilt die Melodie. */
  s?: number; drei?: boolean;
  /** Melodie doppelt so lang, sonst klänge sie gehetzt. */
  dehnung?: number;
  /** In welchem Raster die Muster stehen. */
  r: 3 | 4; ms: number;
  satz: string; trommeln: Drei<Trommeln>;
  bass: string; bassmuster: Drei<string>;
  begleitung: string; griffe: Drei<string>; sieben?: boolean;
  antwort: [string, string]; chor: [string, string]; melodie: [string, string]; hoehepunkt: [string, string]; belohnung: string; uebergang: string; geraeusch: string;
  fx: Partial<Record<ZeilenId, Fx>>;
}

const KLAR: Partial<Record<ZeilenId, Fx>> = { melodie: { hall: [22] }, antwort: { hall: [30] }, begleitung: { hall: [18] }, chor: { hall: [40] }, hoehepunkt: { hall: [25] }, belohnung: { hall: [25] }, geraeusche: { hall: [45] } };
const mit = (f: Partial<Record<ZeilenId, Fx>>): Partial<Record<ZeilenId, Fx>> => ({ ...KLAR, ...f });

export const GENRES: Genre[] = [
  { id: 'original', name: 'Original', was: 'Keltischer Tanz wie in der Burgruine', tempo: 0, r: 3, ms: 4, satz: 'fell',
    trommeln: [{ k: 'X.. ... x.. ...', s: '..o ..o ..o ..o' }, { k: 'X.. ..x x.. ...', s: '.oo xo. .oo xox', b: '... x.. ... x..' }, { k: 'X.x x.. X.x x..', s: 'oox xox oox xxx', b: 'xoo Xoo xoo Xoo' }],
    bass: 'zupfbass', bassmuster: ['1-- --- 5-- ---', '1-- --1 5-- 1--', '1-1 5-1 1-1 8-5'],
    begleitung: 'harfe', griffe: ['1-- 3-- 2-- 3--', '1.2 3.2 4.3 2.3', '123 432 123 432'],
    antwort: ['tieffloete', 'ruf'], chor: ['streicher', 'halten'], melodie: ['floete', 'pur'], hoehepunkt: ['geige', 'oktave'], belohnung: 'trompete', uebergang: 'wirbel', geraeusch: 'burg', fx: KLAR },
  { id: 'pop', name: 'Pop', was: 'Eingängig, Klatschen auf zwei und vier', tempo: 116, s: 4, drei: false, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... .... x... ....', l: '.... x... .... x...' }, { k: 'X... .... x.x. ....', s: '.... X... .... X...', h: 'x.o. x.o. x.o. x.o.' }, { k: 'X... ..x. x.x. ....', s: '.... X... .... X..o', l: '.... x... .... x...', h: 'xoxo xoxo xoxo xoxo', b: '..x. ..x. ..x. ..x.' }],
    bass: 'bass', bassmuster: ['1--- ---- 1--- ----', '1--- --1- 5--- 1---', '1-1- 1-1- 5-5- 1-8-'],
    begleitung: 'klavier', griffe: ['X--- ---- x--- ----', 'X--- x--- x--- x---', 'X--x --x- -x-- x---'],
    antwort: ['gitarre', 'ruf'], chor: ['flaeche', 'halten'], melodie: ['saege', 'pur'], hoehepunkt: ['glockenspiel', 'oktave'], belohnung: 'saege', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ schlagzeug: { kompressor: [35] }, antwort: { echo: [30, 30, 75], hall: [25] } }) },
  { id: 'rock', name: 'Rock', was: 'Gerade Achtel, E-Gitarre, kräftige Trommeln', tempo: 126, s: 4, drei: false, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... .... x... ....', h: 'x.o. x.o. x.o. x.o.', g: '.... x... .... x...' }, { k: 'X... .... x.x. ....', s: '.... X... .... X...', h: 'x.x. x.x. x.x. x.x.' }, { k: 'X..x ..x. x.x. ..x.', s: '.... X... .... X..o', r: 'X.x. X.x. X.x. X.x.' }],
    bass: 'bass', bassmuster: ['1--- ---- 1--- --1-', '1-1- 1-1- 1-1- 1-1-', '1-1- 1-1- 1-5- 8-5-'],
    begleitung: 'kraft', griffe: ['X--- ---- ---- ----', 'X--- --x- x--- x---', 'X-x- x-X- -.x- x-x-'],
    antwort: ['gitarre', 'ruf'], chor: ['orgel', 'halten'], melodie: ['verzerrt', 'pur'], hoehepunkt: ['verzerrt', 'terz'], belohnung: 'verzerrt', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ schlagzeug: { kompressor: [40], hall: [8] }, melodie: { echo: [18, 25, 50], hall: [18] }, begleitung: { hall: [8] } }) },
  { id: 'heavy', name: 'Heavy Metal', was: 'Galopp: eine Achtel, zwei Sechzehntel', tempo: 144, s: 4, drei: false, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... x... X... x...', h: 'x... x... x... x...' }, { k: 'X.xx ..xx X.xx ..xx', s: '.... X... .... X...', h: 'x.x. x.x. x.x. x.x.' }, { k: 'X.xx X.xx X.xx X.xx', s: '.... X... .... X...', r: 'X.x. X.x. X.x. X.x.', c: 'X... .... .... .... .... .... .... ....' }],
    bass: 'bass', bassmuster: ['1--- 1--- 1--- 1---', '1-11 1-11 1-11 1-11', '1-11 1-11 1-11 5-88'],
    begleitung: 'kraft', griffe: ['X--- ---- x--- ----', 'X-mm m-mm X-mm m-mm', 'X-mm X-mm X-mm X-X-'],
    antwort: ['verzerrt', 'terz'], chor: ['orgel', 'quinte'], melodie: ['verzerrt', 'pur'], hoehepunkt: ['verzerrt', 'terz'], belohnung: 'verzerrt', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ schlagzeug: { kompressor: [45], hall: [10] }, melodie: { echo: [20, 30, 50], hall: [20] }, begleitung: { equalizer: [2, -2, -1, 2, 1], hall: [6] } }) },
  { id: 'metal', name: 'Metal', was: 'Doppelbass und abgehackte, gedämpfte Gitarren', tempo: 160, s: 4, drei: false, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... .... X..x ....', s: '.... .... X... ....', h: 'x... x... x... x...' }, { k: 'X.xX x.X. X.xX x.X.', s: '.... X... .... X...', c: 'x... x... x... x...' }, { k: 'XxXx XxXx XxXx XxXx', s: '.... X... .... X...', c: 'X... x... x... x...', r: '..x. ..x. ..x. ..x.' }],
    bass: 'bass', bassmuster: ['1--- ---- 1--1 ----', '1-11 1-1- 1-11 1-1-', '1111 1111 1111 1111'],
    begleitung: 'kraft', griffe: ['X--- ---- X--m m---', 'X.mm m.X- .mmm m.X-', 'mmmm X-mm mmmm X-X-'],
    antwort: ['verzerrt', 'gegen'], chor: ['chor', 'quinte'], melodie: ['verzerrt', 'pur'], hoehepunkt: ['verzerrt', 'terz'], belohnung: 'verzerrt', uebergang: 'feuer', geraeusch: 'keine', fx: mit({ schlagzeug: { kompressor: [60], equalizer: [3, -3, -2, 3, 2] }, begleitung: { equalizer: [3, -3, -3, 2, 1] }, melodie: { echo: [16, 25, 50], hall: [14] } }) },
  { id: 'techno', name: 'Techno', was: 'Große Trommel auf jedem Schlag, Bass dazwischen', tempo: 132, s: 4, drei: false, r: 4, ms: 4, satz: 'elektro',
    trommeln: [{ k: 'X... X... X... X...' }, { k: 'X... X... X... X...', o: '..x. ..x. ..x. ..x.', l: '.... x... .... x...' }, { k: 'X... X... X... X...', o: '..X. ..X. ..X. ..X.', h: 'xoxo xoxo xoxo xoxo', l: '.... X... .... X...', t: '...x .... ..x. .x..' }],
    bass: 'synthbass', bassmuster: ['..1- ..1- ..1- ..1-', '.111 .111 .111 .111', '.111 .118 .111 .1a1'],
    begleitung: 'zupfe', griffe: ['.... ..x. .... ..x.', '1.2. 3.2. 1.3. 4.3.', '1234 2343 1234 3432'],
    antwort: ['pieps', 'gegen'], chor: ['flaeche', 'halten'], melodie: ['saege', 'pur'], hoehepunkt: ['zupfe', 'wirbel'], belohnung: 'saege', uebergang: 'anlauf', geraeusch: 'keine', fx: mit({ melodie: { echo: [28, 40, 75], hall: [22] }, begleitung: { echo: [30, 45, 75], filter: [1, 3200, 4] }, chor: { phaser: [45, 20], hall: [40] }, schlagzeug: { kompressor: [40] } }) },
  { id: 'house', name: 'House', was: 'Vier auf den Boden, offene Becken, Klavierakkorde', tempo: 124, s: 4, drei: false, r: 4, ms: 4, satz: 'elektro',
    trommeln: [{ k: 'X... X... X... X...', h: '..o. ..o. ..o. ..o.' }, { k: 'X... X... X... X...', l: '.... X... .... X...', o: '..x. ..x. ..x. ..x.' }, { k: 'X... X... X... X...', l: '.... X... .... X...', o: '..X. ..X. ..X. ..X.', b: 'xoox xoox xoox xoox', h: 'x..x x..x x..x x..x' }],
    bass: 'synthbass', bassmuster: ['1--- ..1- ..1- ....', '..1- ..8- ..1- .18-', '.11- 8.1- .11- 8.5a'],
    begleitung: 'klavier', griffe: ['X--- ---- .... ....', 'X--x --x- -..x --x-', 'X-.X -.X- .X-. X-X-'], sieben: true,
    antwort: ['epiano', 'ruf'], chor: ['flaeche', 'halten'], melodie: ['saege', 'pur'], hoehepunkt: ['streicher', 'oktave'], belohnung: 'klavier', uebergang: 'anlauf', geraeusch: 'keine', fx: mit({ begleitung: { kompressor: [35], hall: [22] }, melodie: { echo: [22, 35, 75], hall: [20] }, antwort: { chorus: [40, 20], hall: [25] } }) },
  { id: 'hiphop', name: 'Hip-Hop', was: 'Langsam, schwer, kopfnickend', tempo: 90, s: 4, drei: false, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... .... ..x. ....', s: '.... x... .... x...' }, { k: 'X..x .... ..x. ....', s: '.... X... .... X...', h: 'x.o. x.o. x.o. x.o.' }, { k: 'X..x ..x. ..xx ....', s: '.... X..o .o.. X...', h: 'xoxo xoxo xoxx xoxo', l: '.... x... .... x...' }],
    bass: 'acht', bassmuster: ['1--- ---- ..1- ----', '1--1 --.. ..1- 5---', '1--1 --8- ..1- 5-7-'],
    begleitung: 'epiano', griffe: ['X--- ---- ---- ----', 'X--- --x- ---- ....', 'X--. ..x- -..x --..'], sieben: true,
    antwort: ['floete', 'ruf'], chor: ['streicher', 'halten'], melodie: ['klavier', 'pur'], hoehepunkt: ['streicher', 'stoss'], belohnung: 'trompete', uebergang: 'stopp', geraeusch: 'keine', fx: mit({ begleitung: { filter: [1, 2600, 1], tremolo: [25, 4] }, schlagzeug: { kompressor: [50], verzerrer: [12] }, melodie: { echo: [20, 30, 50], hall: [18] } }) },
  { id: 'trap', name: 'Trap', was: 'Tiefer 808-Bass, ratternde Becken', tempo: 140, s: 4, drei: false, r: 4, ms: 4, satz: 'trap',
    trommeln: [{ k: 'X... .... .... ....', s: '.... .... X... ....', h: 'x... x... x... x...' }, { k: 'X... ..x. .... ..x.', s: '.... .... X... ....', h: 'x.x. x.x. x.x. xxx.' }, { k: 'X..x ..x. ...x ..x.', s: '.... .... X... ...o', h: 'xoxo xxxx xoxo xxxx', o: '.... ..x. .... ....' }],
    bass: 'acht', bassmuster: ['1--- ---- ---- ----', '1--- --1- ---- --5-', '1--1 --8- ---1 --5-'],
    begleitung: 'glockenspiel', griffe: ['1--- ---- 3--- ----', '1.3. 4.3. 2.3. 4.3.', '1.34 .3.4 2.34 .342'],
    antwort: ['floete', 'ruf'], chor: ['chor', 'halten'], melodie: ['klavier', 'pur'], hoehepunkt: ['streicher', 'wirbel'], belohnung: 'hoerner', uebergang: 'anlauf', geraeusch: 'keine', fx: mit({ melodie: { echo: [26, 35, 75], hall: [35] }, begleitung: { hall: [35] }, bass: { verzerrer: [14] } }) },
  { id: 'dnb', name: 'Drum and Bass', was: 'Rasende Trommeln, die Melodie schwebt darüber', tempo: 172, s: 4, drei: false, dehnung: 2, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... .... ..x. ....', s: '.... x... .... x...', h: 'x.o. x.o. x.o. x.o.' }, { k: 'X... .... ..X. ....', s: '.... X... .... X...', h: 'x.xo x.xo x.xo x.xo', g: '...x .... .x.. ...x' }, { k: 'X.x. .... ..X. ..x. X... ..x. ..X. ....', s: '.... X... .... X... .... X..x .... X...', h: 'xoxo xoxo xoxo xoxo', g: '...x ..x. .x.. ..x.', r: 'x.x. x.x. x.x. x.x.' }],
    bass: 'knurr', bassmuster: ['1--- ---- ---- ----', '1--- --.. ..1- --5-', '1--1 .8.1 ..1- 5-7-'],
    begleitung: 'epiano', griffe: ['X--- ---- ---- ----', 'X--- --.. ..x- ----', 'X--x --.. ..x- x---'], sieben: true,
    antwort: ['pieps', 'ruf'], chor: ['flaeche', 'halten'], melodie: ['saege', 'pur'], hoehepunkt: ['chor', 'oktave'], belohnung: 'saege', uebergang: 'feuer', geraeusch: 'keine', fx: mit({ bass: { filter: [1, 1800, 5], phaser: [30, 25] }, melodie: { echo: [28, 40, 75], hall: [32] }, schlagzeug: { kompressor: [50], equalizer: [2, 0, -1, 2, 3] } }) },
  { id: 'reggae', name: 'Reggae', was: 'Die Eins bleibt frei, Gitarre auf dem Gegenschlag', tempo: 148, s: 4, drei: true, r: 3, ms: 4, satz: 'rock',
    trommeln: [{ k: '... ... X.. ...', g: '... ... X.. ...', h: 'x.. x.. x.. x..' }, { k: '... ... X.. ...', s: '... ... x.. ...', h: 'x.o x.o x.o x.o' }, { k: 'x.. x.. X.. x..', s: '... ... X.. ..o', h: 'x.x x.x x.x x.x', o: '... ..x ... ...' }],
    bass: 'bass', bassmuster: ['1-- --- ... 5--', '1-- 1-- ..3 5--', '1-1 3-- ..5 8-5'],
    begleitung: 'gitarre', griffe: ['... x.. ... x..', '... X.. ... X..', '... X.x ... X.x'],
    antwort: ['orgel', 'ruf'], chor: ['orgel', 'puls'], melodie: ['mundharmonika', 'pur'], hoehepunkt: ['posaune', 'stoss'], belohnung: 'trompete', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ begleitung: { echo: [24, 35, 75], equalizer: [-8, -3, 1, 3, 1] }, melodie: { echo: [26, 40, 75], hall: [20] }, bass: { equalizer: [3, 2, -2, -6, -8] } }) },
  { id: 'funk', name: 'Funk', was: 'Sechzehntel, leise Zwischenschläge, schwere Eins', tempo: 106, s: 4, drei: false, r: 4, ms: 4, satz: 'rock',
    trommeln: [{ k: 'X... ..x. .... ....', s: '.... x... .... x...', h: 'x.x. x.x. x.x. x.x.' }, { k: 'X.x. .... ..x. .x..', s: '.... X... .... X...', g: '...o .o.o .o.. ...o', h: 'xoxo xoxo xoxo xoxo' }, { k: 'X.x. ...x ..x. .x..', s: '.... X..x .... X...', g: '.o.o .o.. .o.o .o.o', h: 'xoxx xoxx xoxx xo.x', o: '.... .... .... ..x.' }],
    bass: 'bass', bassmuster: ['1--. .... ..1- ....', '1-.1 .8.. ..1. 7.8.', '1.18 .1.8 ..57 .8.a'],
    begleitung: 'gitarre', griffe: ['.... x... .... x...', '..x. X..x ..x. X...', '.xx. X.xx .xx. X.xx'], sieben: true,
    antwort: ['posaune', 'ruf'], chor: ['orgel', 'halten'], melodie: ['trompete', 'pur'], hoehepunkt: ['trompete', 'stoss'], belohnung: 'trompete', uebergang: 'stopp', geraeusch: 'keine', fx: mit({ begleitung: { filter: [3, 1300, 5], kompressor: [40] }, bass: { kompressor: [45], equalizer: [2, 1, -1, 3, 1] }, melodie: { hall: [14] } }) },
  { id: 'orchester', name: 'Orchester', was: 'Filmmusik mit Kriegstrommeln und Hörnern', tempo: 126, r: 3, ms: 4, satz: 'gross',
    trommeln: [{ k: 'X.. ... ... ...' }, { k: 'X.. ..x x.. ...', g: '..x ..x ..x ..x', c: 'x.. ... ... ... ... ... ... ... ... ... ... ... ... ... ... ...' }, { k: 'X.x x.x X.x xxx', s: 'x.o x.o x.o xoo', c: 'X.. ... ... ... ... ... ... ...' }],
    bass: 'cello', bassmuster: ['1-- --- --- ---', '1-- 1-- 5-- 1--', '1-1 1-1 1-1 5-5'],
    begleitung: 'geigenkurz', griffe: ['1-- 2-- 3-- 2--', '1.1 2.2 3.3 2.2', '112 334 433 221'],
    antwort: ['klarinette', 'gegen'], chor: ['chor', 'halten'], melodie: ['hoerner', 'pur'], hoehepunkt: ['trompete', 'terz'], belohnung: 'trompete', uebergang: 'feuer', geraeusch: 'burg', fx: mit({ melodie: { hall: [38] }, schlagzeug: { hall: [25] }, begleitung: { hall: [28] } }) },
  { id: 'walzer', name: 'Walzer', was: 'Drei Schläge: hm-ta-ta', tempo: 168, s: 3, drei: false, r: 4, ms: 3, satz: 'gross',
    trommeln: [{ k: 'x... .... ....' }, { k: 'X... .... ....', g: '.... x... x...' }, { k: 'X... .... ....', s: '.... x... x.o.', b: '.... x... x...', c: 'X... .... .... .... .... .... .... .... .... .... .... ....' }],
    bass: 'zupfbass', bassmuster: ['1--- ---- ----', '1--- .... .... 5--- .... ....', '1--- .... 5--- 8--- .... 5---'],
    begleitung: 'streicher', griffe: ['.... x--- x---', '.... x-.. x-..', '.... X-.. X-X-'],
    antwort: ['klarinette', 'gegen'], chor: ['hoerner', 'halten'], melodie: ['geige', 'pur'], hoehepunkt: ['floete', 'oktave'], belohnung: 'trompete', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ melodie: { hall: [32] } }) },
  { id: 'blues', name: 'Shuffle-Blues', was: 'Schaukelnde Achtel, Gitarre und Mundharmonika', tempo: 118, s: 4, drei: true, r: 3, ms: 4, satz: 'rock',
    trommeln: [{ k: 'x.. ... x.. ...', h: 'x.o x.o x.o x.o', g: '... x.. ... x..' }, { k: 'X.. ... X.x ...', s: '... X.. ... X..', h: 'x.x x.x x.x x.x' }, { k: 'X.x ..x X.x ...', s: '..o X.o ..o X.x', r: 'X.x X.x X.x X.x' }],
    bass: 'bass', bassmuster: ['1-- 3-- 5-- 3--', '1-1 3-3 5-5 6-5', '1-1 3-3 5-6 8-a'],
    begleitung: 'gitarre', griffe: ['X-- --- x-- ---', 'X-x ..x X-x ..x', 'X-x x-x X-x x-x'], sieben: true,
    antwort: ['mundharmonika', 'ruf'], chor: ['orgel', 'halten'], melodie: ['verzerrt', 'pur'], hoehepunkt: ['mundharmonika', 'terz'], belohnung: 'verzerrt', uebergang: 'stopp', geraeusch: 'keine', fx: mit({ melodie: { hall: [16] }, begleitung: { tremolo: [30, 5] }, antwort: { verzerrer: [18], hall: [18] } }) },
  { id: 'swing', name: 'Swing', was: 'Laufender Bass, tanzendes Becken, Bläser', tempo: 160, s: 4, drei: true, r: 3, ms: 4, satz: 'rock',
    trommeln: [{ r: 'x.. x.o x.. x.o', h: '... x.. ... x..' }, { k: 'o.. o.. o.. o..', r: 'X.. X.x X.. X.x', h: '... x.. ... x..', g: '... ... ..x ...' }, { k: 'X.. o.. X.. o.x', r: 'X.. X.x X.. X.x', h: '... X.. ... X..', s: '..x ... .x. ..x' }],
    bass: 'zupfbass', bassmuster: ['1-- --- 5-- ---', '1-- 3-- 5-- a--', '1-- 3-- 5-- 7-a 8-- 7-- 5-- a--'],
    begleitung: 'klavier', griffe: ['x-- --- ... ...', '..x ... x-- ...', 'x.. ..x ... x.x'], sieben: true,
    antwort: ['klarinette', 'ruf'], chor: ['posaune', 'puls'], melodie: ['trompete', 'pur'], hoehepunkt: ['posaune', 'stoss'], belohnung: 'trompete', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ melodie: { hall: [18] }, schlagzeug: { hall: [12] } }) },
  { id: 'jig', name: 'Irischer Jig', was: 'Hüpfende Achtel zu dritt, Geige und Laute', tempo: 118, s: 2, drei: true, r: 3, ms: 2, satz: 'fell',
    trommeln: [{ k: 'X.. x..', s: '..o ..o' }, { k: 'X.. x..', s: '.ox .ox', b: '... x..' }, { k: 'X.x X.x', s: 'oxx oxx', b: 'x.x x.x', l: '... x..' }],
    bass: 'zupfbass', bassmuster: ['1-- ---', '1-- 5--', '1-1 5-8'],
    begleitung: 'laute', griffe: ['x-- x--', 'X.x X.x', 'Xxx Xxx'],
    antwort: ['tieffloete', 'terz'], chor: ['cello', 'quinte'], melodie: ['geige', 'pur'], hoehepunkt: ['floete', 'oktave'], belohnung: 'geige', uebergang: 'wirbel', geraeusch: 'keine', fx: mit({ melodie: { hall: [18] } }) },
];
export const genre = (id: string): Genre => GENRES.find((g) => g.id === id) ?? GENRES[0]!;

/** Spielweisen der Zeilen, deren Noten aus der Melodie oder den Akkorden gerechnet werden. Schlagzeug, Bass und Begleitung nehmen stattdessen die Muster der Genres. */
export const ARTEN: Partial<Record<ZeilenId, readonly (readonly [string, string])[]>> = {
  melodie: [['pur', 'Wie geschrieben'], ['tief', 'Eine Oktave tiefer'], ['hoch', 'Eine Oktave höher'], ['terz', 'Mit zweiter Stimme'], ['kurz', 'Kurz und frech']],
  antwort: [['ruf', 'Antwortet in den Pausen'], ['terz', 'Singt darunter mit'], ['gegen', 'Ruhige Gegenstimme'], ['echo', 'Spielt das Letzte nach']],
  chor: [['halten', 'Lange Akkorde'], ['quinte', 'Tiefer Dauerton'], ['puls', 'Auf jeden zweiten Schlag'], ['wiegen', 'Wiegt hin und her']],
  hoehepunkt: [['oktave', 'Melodie doppelt'], ['terz', 'Zweite Stimme darüber'], ['stoss', 'Kurze Akkordstöße'], ['wirbel', 'Schnelles Auf und Ab']],
  uebergaenge: [['wirbel', 'Trommelwirbel'], ['feuer', 'Trommelfeuer'], ['anlauf', 'Rauschen, das anschwillt'], ['stopp', 'Kurzer Halt und Schlag'], ['keine', 'Nichts']],
  geraeusche: [['burg', 'Klingen und Turmglocke'], ['schmiede', 'Amboss'], ['wind', 'Nur Wind'], ['gong', 'Gong'], ['keine', 'Nichts']],
  belohnung: [['fanfare', 'Fanfare'], ['lauf', 'Lauf nach oben'], ['stoesse', 'Drei Schläge']],
};
/** Womit eine Zeile spielen darf. */
export const INSTRUMENTE: Record<'melodisch' | 'bass' | 'trommeln', [string, string[]][]> = {
  melodisch: [['Gezupft', ['harfe', 'laute', 'ukulele', 'gitarre', 'daempfer']], ['Tasten und Glocken', ['klavier', 'epiano', 'orgel', 'glockenspiel']], ['Streicher', ['geige', 'streicher', 'geigenkurz', 'cello']], ['Bläser', ['floete', 'tieffloete', 'klarinette', 'mundharmonika', 'hoerner', 'trompete', 'posaune']], ['Laut', ['verzerrt', 'kraft']], ['Stimmen', ['chor']], ['Elektronisch', ['saege', 'zupfe', 'pieps', 'flaeche']]],
  bass: [['Bass', ['bass', 'zupfbass', 'acht', 'synthbass', 'knurr']], ['Andere', ['cello', 'posaune', 'klavier', 'orgel', 'kraft']]],
  trommeln: [['Trommeln', ['rock', 'elektro', 'trap', 'fell', 'gross']]],
};
