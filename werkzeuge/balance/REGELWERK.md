# Regelwerk fürs Balancing

Ziel: das beste Ergebnis in kurzer Zeit und mit wenig Aufwand. Deshalb steht vor jedem Balancing die Voranalyse, und gemessen wird nur, was die Änderung wirklich betrifft.

## Ablauf, immer in dieser Reihenfolge

1. **Eintragen:** Neue Figur oder Arena in `tabelle.json` mit ihren Eigenschaften (0 bis 100). Ohne Eintrag bricht das Werkzeug ab. Die lesbaren Übersichten in den Notizen gleich mit ergänzen.
2. **Voranalyse:** `node werkzeuge/balance.mjs plan` vergleicht alle Werte mit dem zuletzt gemessenen Stand (`stand.json`) und sagt, wer gegen wen, wo, in welchen Modi antreten muss und wie lange das dauert.
3. **Unfaires zuerst:** `unfair <figur>` bei neuer Figur und bei geänderten Angriffen. Das Spiel ist vor allem für mehrere Menschen da.
4. **Messen:** `klein` führt den Plan aus. `gross` nur auf Ansage, gern über Nacht. Die Zahl dahinter sind die Stunden, die Stichprobe wächst mit.
5. **Ursache suchen,** wenn eine Figur zu stark oder zu schwach ist: `node werkzeuge/balance/ursache.mjs <figur> 800` ändert je eine Eigenschaft und zeigt, welche wirklich zählt. Mit `2000 einzeln` schwächt es jeden Angriff für sich (Geschosse haben ihren Schaden an anderer Stelle und fehlen dort).
6. **Nachstellen** in der Reihenfolge unten, danach nur das Geänderte neu messen.
7. **Merken:** Tests laufen lassen, dann `merke`. Danach meldet `plan` keine Änderung mehr.

## Welcher Fall braucht was

| Was ist neu? | Frage | Wer wird geprüft | Wo und wie | Umfang |
| --- | --- | --- | --- | --- |
| Neue Figur | Passt sie zu den anderen? | nur sie, gegen bis zu 6 möglichst verschiedene | Dachgarten, ihre Heimat, eine ganz andere Arena; Duell, 4, 2 gegen 2, 6; dazu `unfair` | Minuten |
| Figur stark geändert (Gewicht, Tempo oder mehr als zwei Angriffe) | wie neue Figur | nur sie | wie neue Figur | Minuten |
| Ein oder zwei Angriffe geändert | Ist sie gekippt? | nur sie, gegen 4 | 2 Arenen, Duell und 4; dazu `unfair` | unter 2 Minuten |
| Nur Gruppenwerte (`steckt`) | Stimmen die Gruppen? | nur sie | nur Gruppen, keine Duelle | unter 2 Minuten |
| Nur Computereifer (`eifer`) | Spielt der Computer sie passend? | nur sie | nur die betroffene Arena, Duell | 1 Minute |
| Neue Arena | Bevorzugt sie jemanden? Kommen Computer zurecht? | alle Figuren | nur diese Arena, alle Modi | Minuten |
| Arena an einer Stelle geändert | dasselbe | alle Figuren | nur diese Arena, halber Umfang | unter 2 Minuten |
| Gefahren oder obere Etagen | Stimmt noch alles grob? | alle | alle Arenen, kurze Stichprobe | Minuten |
| Kampfregeln oder Computer | Hat sich alles verschoben? | alle | Stichprobe über alles | Minuten |
| Auf Ansage oder halber Bestand neu | Alles genau | alle | `gross`: Stichproben, Nachstellen, Gegenprobe | über Nacht |

Kämpfe kosten nur Rechenzeit. Gelesen wird nur der kurze Bericht in `.werkzeuge/balance/`. Gemessen wird in Portionen, und Schluss ist, sobald das Urteil feststeht.

## Zwei Zahlen je Figur

- **Figur selbst:** Alle Computer spielen gleich angriffslustig und sehen den Gegner erst nach menschlicher Reaktionszeit. Das zählt für Kämpfe zwischen Menschen.
- **Im Spiel:** So, wie der Computer die Figur wirklich spielt. Das zählt für Kämpfe gegen Computer.

## Ziele

- Im Schnitt 45 bis 55 %, in einer einzelnen Arena oder einem Modus 42 bis 58 %.
- Kein Duell schlimmer als 35 zu 65.
- Kombos: höchstens 4 Treffer oder 35 Schaden am Stück, wenn der Getroffene gegenlenkt, höchstens 6 Treffer oder 50 Schaden, wenn nicht.
- Eine stur wiederholte Masche gewinnt höchstens 55 % insgesamt und 70 % gegen eine einzelne Figur.

Dafür sorgt im Spiel die Kettenregel (`KAMPF.ketteFrei` und folgende in `werte.ts`): Je länger eine Schlagfolge, desto kürzer ist man wehrlos, derselbe Schlag zählt doppelt.

## Reihenfolge beim Nachstellen

1. **Angriffe** der Figur (Anlauf, Ende, Rückstoß, Schaden, Reichweite). Das hilft Menschen und Computern zugleich.
2. **Verteidigung des Computers,** wenn nur er gegen eine Masche hilflos ist, ein Mensch aber nicht.
3. **`steckt`** für Gruppen. Die beiden letzten Stellen gelten für 2 gegen 2 und 3 gegen 3, die stellt `node werkzeuge/balance/teams.mjs 8000 5` ein (Werte der letzten Runden mitteln und von Hand eintragen). Im Duell gilt immer 100.
4. **`eifer`** als letzter Schliff, betrifft nur Computer.

Stärken und Schwächen bleiben: Ein Nahkämpfer wird nicht zum Fernkämpfer. Lieber die Schwäche deutlicher machen als die Stärke wegnehmen.

## So machen es große Studios, und was wir daraus übernehmen

- **Smash Bros.:** Ist ein Angriff zu stark oder zu schwach, wird unter anderem sein Anlauf Bild für Bild verändert. Ein Team wertet Kampfdaten aus. Ziel sind einzigartige, nicht gleiche Figuren. Zuletzt lagen online alle zwischen 47,18 und 51,43 %.
- **League of Legends:** Siegquote und Sperrquote zeigen, wer auffällt, getrennt nach Können der Spieler. Die Zahl sagt nur, dass etwas nicht stimmt, nicht, was man ändern soll. Nach jeder Änderung wird geprüft, ob sie zu weit ging.
- **Brawlhalla:** Zu starke Waffen bekommen mehr Risiko und Lücken zum Ausweichen, zu schwache bessere Anschlussschläge und mehr Lohn beim Treffen.
- **Für uns:** erst die Figur finden, dann den einzelnen Angriff (`ursache.mjs <figur> 2000 einzeln`), dann ihn klein verändern, neu messen und selbst spielen. `gross` stellt nur `steckt` und `eifer` nach, also die letzten beiden Schritte. Seine Vorschläge deshalb nie übernehmen, bevor die Angriffe stimmen.

## Vorgehen beim Ändern (nach gründlicher Recherche, 31.12.2026)

1. **Tabelle jeder gegen jeden** ansehen, nicht nur den Schnitt ([Sirlin](https://www.sirlin.net/articles/balancing-multiplayer-games-part-3-fairness)).
2. **Erst die klar zu Starken, dann die klar zu Schwachen,** dann den Rest zusammenrücken. Im Zweifel lieber Schwache stärken als Starke kürzen, aber darauf achten, dass nicht alles immer stärker wird ([Riot](https://www.leagueoflegends.com/en-us/news/dev/dev-balance-framework-update/)).
3. **Getrennt nach Können:** zu stark ist, wer in einer Könnensstufe herausragt, zu schwach nur, wer in allen zurückliegt. Bei uns: Figur selbst auf leicht, mittel und schwer messen. „Figur selbst“ misst bisher nur schwer, das fehlt noch.
4. **Den tragenden Angriff ändern,** je Figur nur eine Sache auf einmal. Vorher aufschreiben, was es bringen soll, nachher vergleichen.
5. **Keine Sonderregel für ein einzelnes Duell** und kein Ausgleich über Computereifer, solange die Figur selbst schief ist.
6. **Eigenart schärfen:** einen Schweren schwerer und langsamer, einen Leichten schneller und verletzlicher machen, nicht alle zur Mitte ([Fornace](https://fornace.medium.com/dan-fornaces-10-tips-for-making-a-fighting-game-e2c982da2396), nur als Auszug gelesen).
7. **Frust zählt auch:** Wogegen man nichts tun kann, wird geändert, selbst wenn die Quote stimmt.
8. **Mehrere Abende spielen,** bevor man urteilt. Der erste Eindruck nach einer Änderung täuscht oft.

Computerkämpfe sind ein guter Hinweis, aber kein Ersatz für Menschen.

## Echte Kämpfe

Der Server schreibt Online-Kämpfe mit, in denen alle ein Konto haben: Figuren, Arena, Plätze, Dauer und Punktzahlen, aber keine Namen. `echt` vergleicht die Siege mit dem, was die Punktzahlen erwarten ließen. Unter 100 Vergleichen je Figur ist das nur ein Hinweis. Was die drei beim Spielen sagen, zählt mehr.

## Grenzen

Kein Verfahren garantiert Fairness in jeder Lage. Computer spielen anders als Menschen, und eine Masche kann verdächtig aussehen, nur weil der Computer sie schlecht kontert. Verdächtiges deshalb immer erst selbst ansehen, bevor sich ein Wert ändert.
