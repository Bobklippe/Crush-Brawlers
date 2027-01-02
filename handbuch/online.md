# Online

- `src/netz/gleichlauf.ts` rechnet zwei bis sechs Geräte im Gleichlauf: nur Eingaben gehen hin und her, Falschgeratenes wird neu
  gerechnet. Jeder neue Wert im Spielzustand gehört in `kopiere` und `pruefsumme`, sonst laufen die Geräte auseinander.
- `server/` läuft bei Cloudflare: `raum.js` ist die Lobby und bestimmt alles darin (Anführer, Regeln, Start), `liste.js` führt Konten,
  Rangliste, Freunde und Einladungen, `push.js` schickt Meldungen. Öffentlich ist nur der Spielername. E-Mail und Passwort
  verlassen das Gerät nie, der Server kennt nur daraus berechnete Prüfwerte.
- Für die Rangliste zählt jeder Online-Kampf mit mindestens zwei Konten gegeneinander, egal wie viele mitspielen und mit welchen Regeln. Jedes Gerät
  meldet die Plätze (`plaetze` in `spiel.ts`), es gilt die Mehrheit. Gerechnet wird in `server/wertung.js`.
- Namen dürfen Sonderzeichen enthalten und stehen immer in einer Zeile, das Kürzel darüber: immer mit `schreibeName` und `einsetzen` aus `src/namen.ts` anzeigen, nie als HTML.
  Umbenennen geht in der Testphase jederzeit (`NAMENSPERRE` in `liste.js`, später 30 Tage, der Clan HenSoKai bleibt frei). Namen, Clans und jeder Chat laufen durch `server/filter.js` (Beleidigungen, Hass, rechtsextreme Parolen). Neue Wörter dort eintragen.
- Lokal: in `server/` `npm install`, dann `npm run lokal`. Die Adresse steht in `src/netz/adresse.ts`. Server und Seite zusammen online stellen.
- Zugangsdaten und Kontonummer kommen nie ins Repository. Der geheime Push-Schlüssel `PUSH_GEHEIM` liegt in `server/.dev.vars`
  (nur lokal) und bei Cloudflare (`wrangler secret`). Der öffentliche steht in `server/push.js` und `src/netz/adresse.ts`.
- Prüfen: `tests/netz.test.ts`, `node werkzeuge/online.mjs <adresse> direkt|server|schlecht`, `lobby.mjs`, `clan.mjs`, `rangliste.mjs` und `meldung.mjs`.
  Testkonten danach löschen.
- **Lobby-Karten und Schnellchat:** Karten in `platz` (`src/lobby.ts`), Bilder `src/bild/ganz-*.webp` aus `node werkzeuge/ganzbild.mjs` (nach jeder Änderung am Aussehen einer Figur neu erzeugen, wie `bildnis.mjs`). Schnellchat: Fenster und Sätze in `src/schnellchat.ts`, erlaubte Kennungen in `server/schnell.js`, Wortlaut `schnell_…` in `src/texte.ts`. Neuer Satz: alle drei Stellen, dann Server mit veröffentlichen. Es reist nur die Kennung, nie Text. Freischaltungen: Feld `frei` je Mitglied, fehlt es, hat er alle Crushes. Prüfen: `node werkzeuge/schnellchat.mjs` und `tests/schnellchat.test.ts`.
- **Gegner suchen** steht seit 02.01.2027 in der Lobby auf der Seite „Leute“ (`suchknopf`, `suche`, `sucheEnde` in `src/lobby.ts`), nur solange man dort allein ist, nicht mehr im Profil. Der Server (`suche` in `liste.js`) paart nach Punkten und vergibt einen neuen Raum, der gleich bei „Kampf“ beginnt. Die Suche endet beim Verlassen, oder wenn jemand hereinkommt. Prüfen mit zwei Testkonten: eigener Server auf 8795, dann `node werkzeuge/gegnersuche.mjs`.
- **Abstimmen über Arena und Spielart:** Regeln in `server/abstimmung.js`, Fenster in `src/abstimmung.ts`, Nachricht `#stimme`. Antippen darf jeder: beim Anführer gilt es sofort, sonst zählt es als Stimme. Der Chef des Firmen-Clans (`istTeamchef` in `liste.js`, erkannt am angemeldeten Konto) hat in jeder Lobby das letzte Wort, seine Wahl gilt bis zum nächsten Start (`fest`). Wechselt etwas, müssen alle neu auf „Bereit“. Neue Arena: auch in `WERTE` eintragen, ein Test vergleicht. Prüfen: `node werkzeuge/abstimmen.mjs` und `tests/abstimmung.test.ts`.
- **Eigene Skins im Konto:** Tabelle `skin`, Wege `/konto/skins` (Abgleich) und `/konto/skin` (einer hoch), `skinstand` und `legeSkin` in `server/liste.js`. Höchstens 40 je Figur, im Team 300, Bild höchstens 200 kB. Nur der Besitzer bekommt sie, beim Löschen des Kontos verschwinden sie.
