# Regelwerk fürs Balancing

Ziel: das beste Ergebnis in kurzer Zeit und mit wenig Aufwand. Deshalb steht vor jedem Balancing die Voranalyse, und gemessen wird nur, was die Änderung wirklich betrifft.

## Ablauf, immer in dieser Reihenfolge

1. **Eintragen:** Neue Figur oder Arena in `tabelle.json` mit ihren Eigenschaften (0 bis 100). Ohne Eintrag bricht das Werkzeug ab. Die lesbaren Übersichten in den Notizen gleich mit ergänzen.
2. **Voranalyse:** `node werkzeuge/balance.mjs plan` vergleicht alle Werte mit dem zuletzt gemessenen Stand (`stand.json`) und sagt, wer gegen wen, wo, in welchen Modi antreten muss und wie lange das dauert.
3. **Unfaires zuerst:** `unfair <figur>` bei neuer Figur und bei geänderten Angriffen. Das Spiel ist vor allem für mehrere Menschen da.
4. **Messen:** `klein` führt den Plan aus. `gross` nur auf Ansage, gern über Nacht. Die Zahl dahinter sind die Stunden, die Stichprobe wächst mit.
5. **Ursache suchen,** wenn eine Figur zu stark oder zu schwach ist: `node werkzeuge/balance/ursache.mjs <figur> 800` ändert je eine Eigenschaft und zeigt, welche wirklich zählt.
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

## Echte Kämpfe

Der Server schreibt Online-Kämpfe mit, in denen alle ein Konto haben: Figuren, Arena, Plätze, Dauer und Punktzahlen, aber keine Namen. `echt` vergleicht die Siege mit dem, was die Punktzahlen erwarten ließen. Unter 100 Vergleichen je Figur ist das nur ein Hinweis. Was die drei beim Spielen sagen, zählt mehr.

## Grenzen

Kein Verfahren garantiert Fairness in jeder Lage. Computer spielen anders als Menschen, und eine Masche kann verdächtig aussehen, nur weil der Computer sie schlecht kontert. Verdächtiges deshalb immer erst selbst ansehen, bevor sich ein Wert ändert.
