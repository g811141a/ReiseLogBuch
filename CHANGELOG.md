# Reiselogbuch – Versionsgeschichte

Versionsnummer **Hauptversion.Nebenversion.Korrektur** (z. B. 1.2.1):

- **Hauptversion** (2.0.0): große, grundlegende Änderung – neuer Aufbau oder neues
  Bedienkonzept, geänderte Datenstruktur, ältere Backups nur eingeschränkt nutzbar.
  Vorher ein Backup sichern.
- **Nebenversion** (1.1.0): neue Funktion oder sichtbare Verbesserung; alles Bisherige
  funktioniert weiter.
- **Korrektur** (1.0.1): Fehlerbehebung ohne neue Funktion.

Steigt eine Stufe, beginnen die Stufen dahinter wieder bei 0.
Die aktuelle Version steht in der App im Mehr-Menü (ellipsis) der Seitenleiste „Reiselogbücher“
(iPhone: im Mehr-Menü der Startliste).

## 3.83.0 – 24.12.2026

Reiselogbuch 3.83.0 · AppDesign 5.26.0 (Designrichtlinie allgemein 5.26.0) · Designrichtlinie Reiselogbuch 3.83.0 · Zusammenarbeit allgemein 3.31.0

Mehr allgemeines Verhalten kommt aus AppDesign, für dich ändert sich nichts (AppDesign APD-199 bis APD-201). Ja zum Bau, noch keine Freigabe zum Veröffentlichen (Nutzer 24.12.2026, Sitzung AppDesign 0063, im Chat: ‚Ja und fange an mit der umsetzung aller teile wo du mich nicht dazu brauchst‘):

- **Tag und Fazit:** automatisch speichern und verwerfen über die AD-Bean `autosave`.
- **Reiselogbuch einstellen:** Pflichtfelder und Meldungen über die AD-Bean `validation`, Reisemittel und Wetter als Auswahl von `segmentedcontrol`.
- **Liste der Reiselogbücher und ‚Zuletzt gelöscht‘:** über die AD-Bean `sidebarlist`; Tageskacheln, Kalendertage und Smiley-Zerlegung aus AppDesign.
- **Prüfungen:** Verhalten wie in 3.82.0, geprüft mit den vorhandenen Prüfungen (`ablauf-fehlersuche`, `ablauf-einstellen`, `ablauf-verwerfen-abgleich`, `ablauf-texte-ablaeufe`).
- **Fassung 5.25.0 → 5.26.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.26.0/`, `AD_NEEDED` = 5.26.0.

Testfälle P-158 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-158/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.83.0 · erstellt am … · AppDesign 5.26.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-158/1 – Verwerfen**
1. Am iPhone im Hochformat, hell, einen Tag öffnen, bei ‚Verlauf‘ etwas ergänzen und warten, bis ‚Automatisch gespeichert um …‘ erscheint.
2. x antippen und ‚Änderungen verwerfen‘ wählen, den Tag noch einmal öffnen.
3. Erwartet: Der Tag steht wieder da wie vor Schritt 1. Automatisch geprüft in `ablauf-fehlersuche`.

## 3.82.0 – 24.12.2026

Reiselogbuch 3.82.0 · AppDesign 5.25.0 (Designrichtlinie allgemein 5.25.0) · Designrichtlinie Reiselogbuch 3.82.0 · Zusammenarbeit allgemein 3.31.0

Dunkler Modus mit mehr Kontrast, Hinweis auf eine neue Version, Schutz bei zwei offenen Fenstern. Ja zum Bau, noch keine Freigabe zum Veröffentlichen (Nutzer 24.12.2026, Sitzung AppDesign 0063, im Chat: ‚Ja‘):

- **Dunkler Modus (AppDesign APD-80):** Kacheln, Fenster und Menüs heben sich deutlicher von der schwarzen Seite ab, Links sind heller.
- **Neue Version (AppDesign APD-195):** Liegt eine neue Version bereit, steht unten eine Karte mit ‚Neu laden‘. Zum ersten Mal zu sehen bei der Version nach dieser.
- **App in zwei Fenstern offen (AppDesign APD-196):** Beim Speichern wird zusammengeführt, statt den Stand des anderen Fensters zu überschreiben.
- **Vor über 30 Tagen gelöscht (AppDesign APD-197):** Beim Abgleichen kommt die Reise auf dem anderen Gerät nach ‚Zuletzt gelöscht‘, statt sofort zu verschwinden.
- **Beschädigte Daten (AppDesign APD-198):** Die App sagt es mit dem Fenster ‚Daten nicht lesbar‘.
- **Zwei Reisen im selben Zeitraum (RLB-142):** Titel und andere Angaben lassen sich ändern. Gemeldet wird die Überschneidung nur, wenn du den Zeitraum änderst.
- **Einzahl (RLB-142):** ‚Reise beginnt in 1 Tag‘ und ‚1 Tag‘ statt ‚1 Tagen‘ und ‚1 Tage‘.
- **Prüfungen:** `ablauf-fehlersuche` (RLB-142/T-1 bis RLB-142/T-3), `ablauf-gewuerfelt` (neu), `ablauf-abgleich-gewuerfelt`, `backup-regeln`, `offline-regeln`.
- **Fassung 5.24.0 → 5.25.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.25.0/`, `AD_NEEDED` = 5.25.0.

Testfälle P-157 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-157/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.82.0 · erstellt am … · AppDesign 5.25.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-157/1 – Dunkler Modus**
1. Am iPhone im Hochformat, dunkel, ein Reiselogbuch öffnen, einen Tag und danach das Mehr-Menü öffnen, einmal bei Tageslicht und einmal im dunklen Raum.
2. Erwartet: Kacheln, Fenster und Menü sind klar von der schwarzen Seite abgesetzt, blaue Links gut lesbar, nichts blendet. Automatisch geprüft in `hig`, außer dem Eindruck am Gerät.

**P-157/2 – Titel bei gleichem Zeitraum**
1. Am iPad im Querformat, hell, ein Reiselogbuch ‚Test A‘ anlegen, löschen, ein Reiselogbuch ‚Test B‘ mit demselben Zeitraum anlegen und ‚Test A‘ in ‚Zuletzt gelöscht‘ wiederherstellen.
2. ‚Test A‘ öffnen, ‚…‘ (Mehr) → ‚Reiselogbuch einstellen‘, den Titel ändern und das Häkchen antippen.
3. Erwartet: Das Fenster schließt, der neue Titel steht da. Automatisch geprüft in `ablauf-fehlersuche`.

## 3.81.0 – 23.12.2026

Reiselogbuch 3.81.0 · AppDesign 5.24.0 (Designrichtlinie allgemein 5.24.0) · Designrichtlinie Reiselogbuch 3.81.0 · Zusammenarbeit allgemein 3.31.0

Ein Reiselogbuch sieht überall gleich aus (RLB-141). Ja zum Bau, noch keine Freigabe zum Veröffentlichen (Nutzer 23.12.2026, Sitzung AppDesign 0061, im Chat: ‚Es soll ein code für alle geräte und formate
sein‘, ‚Ok, das passt. Auch der andere inhalt eines reiselogbuches …‘, ‚Die vorschau und das teilen als html und pdf soll unveränderte bleiben‘). Die Regeltexte dazu sind
freigegeben und eingesetzt (Nutzer 23.12.2026, Sitzung AppDesign 0063, im Chat: ‚Ja‘; AppDesign `arbeit/RLB-141 0063 Wortlaut.md`):

- **Tage als Kacheln:** Am iPad stehen die Tage hoch und quer als Kacheln wie am iPhone. Die Tabelle in der App entfällt, und damit auch der Wechsel zwischen Tabelle und Kacheln.
- **Übriger Inhalt:** Reiseteilnehmer, Reisezeitraum, Reisemittel, Fazit, Gesamtausgaben, Quartierliste und Statistik haben auf allen Geräten dieselbe Form (die vom iPhone).
- **Gesperrt und gelöscht:** Beide zeigen dieselben Kacheln, nur zum Lesen, darüber der Hinweis. Die Seite in Papierbreite mit seitlichem Wischen entfällt. Gesperrt hat oben dasselbe Teilen-Menü wie aktiv
  (Vorschau, HTML, PDF), dafür keine eigene Schaltfläche ‚PDF‘; gelöscht bleibt ohne Teilen. ⌘F sucht auch in einem gesperrten.
- **Vorschau, HTML und PDF** bleiben Tabellen. 200 gewürfelte Reiselogbücher geben Byte für Byte dasselbe aus wie mit 3.80.0, Vorschau und Druck sehen gleich aus.
- **Fenster am iPhone quer:** ‚Automatisch gespeichert um …‘ steht neben dem Titel. Der Inhalt springt beim Eintragen nicht mehr 12 px nach unten (AppDesign APD-194).
- **Text in ‚Reiselogbuch einstellen‘:** ‚Ausgeblendete Spalten fehlen in den Tageskacheln, in der Tageserfassung und in der Ausgabe.‘
- **Code:** `renderPhone`, `renderLocked` und `renderDeleted` gehen in `renderContent` auf; kein Zweig mehr nach Gerät oder Breite im Inhalt.
- **Prüfungen:** `ablauf-ein-aufbau` (neu, RLB-141/T-1 bis RLB-141/T-8). Prüfungen, die die Tabelle oder die Vorschau-Seite lasen, lesen jetzt die Kacheln. Von `ablauf-p120` laufen jetzt auch die Teile P-122 bis P-124 im
  vollen Lauf; sie fehlten in der Liste.
- **Fassung 5.23.0 → 5.24.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.24.0/`, `AD_NEEDED` = 5.24.0.

Testfälle P-153 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-153/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.81.0 · erstellt am … · AppDesign 5.24.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-153/1 – Tage als Kacheln**
1. Am iPad im Querformat, hell, ein Reiselogbuch mit vielen erfassten Tagen öffnen und bis ans Ende rollen.
2. Dasselbe Reiselogbuch am iPhone im Hochformat öffnen und bis ans Ende rollen.
3. Erwartet: am iPad stehen die Tage als Kacheln untereinander, keine Tabelle. Kopf, Tage, Fazit, Gesamtausgaben, Quartierliste und Statistik sehen auf beiden Geräten gleich aus. Automatisch geprüft in
   `ablauf-ein-aufbau`.

**P-153/2 – Drehen**
1. Am iPad im Querformat dasselbe Reiselogbuch bis etwa zur Mitte rollen und sich den obersten Tag merken.
2. Ins Hochformat und wieder ins Querformat drehen.
3. Erwartet: es bleiben Kacheln, und der gemerkte Tag steht nach jedem Drehen wieder oben. Automatisch geprüft in `ablauf-ein-aufbau`.

**P-153/3 – Gesperrtes Reiselogbuch**
1. Am iPad im Querformat ein Reiselogbuch lange drücken und ‚Reiselogbuch sperren‘ antippen.
2. Einen Tag antippen, dann oben auf Teilen tippen.
3. Erwartet: dieselben Kacheln mit dem Hinweis ‚Dieses Reiselogbuch ist gesperrt.‘ darüber; der Tag öffnet sich nicht; das Menü zeigt Vorschau, HTML und PDF. Danach das Menü schließen und ‚Entsperren‘ antippen.
   Automatisch geprüft in `ablauf-sperre`.

**P-153/4 – Gelöschtes Reiselogbuch**
1. Am iPhone im Hochformat ein Reiselogbuch, das du nicht brauchst, lange drücken und ‚Reiselogbuch löschen‘ antippen.
2. Unten in der Liste ‚Zuletzt gelöscht‘ und dann dieses Reiselogbuch antippen.
3. Erwartet: dieselben Kacheln wie vorher, darüber der Hinweis mit ‚Wiederherstellen‘, oben kein Teilen; nichts lässt sich seitlich wischen außer der Zeile Reisemittel. Danach ‚Wiederherstellen‘ antippen.
   Automatisch geprüft in `ablauf-zuletzt-geloescht`.

**P-153/5 – Vorschau unverändert**
1. Am iPad im Querformat ein Reiselogbuch öffnen, oben auf Teilen und dann auf ‚Vorschau‘ tippen.
2. Erwartet: die Vorschau zeigt wie bisher Tabellen mit Kopfzeile. Automatisch geprüft in `ablauf-gesamt`.

**P-153/6 – Hinweis neben dem Titel**
1. Am iPhone im Querformat einen Tag öffnen und bei ‚Gegangene Kilometer‘ etwas eintragen.
2. Erwartet: ‚Automatisch gespeichert um …‘ erscheint oben neben dem Titel, und der Inhalt bleibt dabei stehen. Automatisch geprüft in `ablauf-preis-km`.

## 3.80.0 – 23.12.2026

Reiselogbuch 3.80.0 · AppDesign 5.23.0 (Designrichtlinie allgemein 5.23.0) · Designrichtlinie Reiselogbuch 3.80.0 · Zusammenarbeit allgemein 3.31.0

Einen Tag Schritt für Schritt erfassen (AppDesign APD-139). Ja zum Bau, noch keine Freigabe zum Veröffentlichen (Nutzer 23.12.2026, Sitzung AppDesign 0063, im Chat):

- **Geführte Erfassung:** Das neue Icon ‚Geführt erfassen‘ oben im Fenster eines Tages führt Seite für Seite durch dieselben Felder: Wetter, Verlauf, Wie war was?, Kilometer, Essen und Trinken, Quartier. Ausgeblendete
  Spalten fehlen. ‚Schritt 1 von 6‘ öffnet die Übersicht. Die gewohnte Maske bleibt der Anfang.
- **Titel am iPhone:** ‚Di, 05.05.‘ ohne Jahr, weil daneben das neue Icon steht.
- **Prüfung `ablauf-gefuehrt` (neu):** geführt ausfüllen, schließen, normal öffnen; ausgeblendete Spalten, ‚Quartier wie Vortag‘, ‚Änderungen verwerfen‘.
- **Fassung 5.22.0 → 5.23.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.23.0/`, `AD_NEEDED` = 5.23.0.

Testfälle P-152 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-152/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.80.0 · erstellt am … · AppDesign 5.23.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-152/1 – Einen Tag geführt erfassen**
1. Am iPhone im Hochformat, hell, einen leeren Tag antippen und oben das Icon mit den Ziffern 1 und 2 antippen.
2. Ein Wetter wählen, ‚Weiter‘, in das Feld ‚Verlauf‘ tippen, etwas schreiben und wieder ‚Weiter‘ antippen.
3. Erwartet: Die Tastatur bleibt offen, der Cursor steht im Feld ‚Wie war was?‘, und nichts springt oder flackert.
4. Bis zur Übersicht weitergehen, ‚Fertig‘ und dann das Häkchen antippen.
5. Erwartet: Der Tag zeigt alles, was du eingegeben hast. Die Werte sind automatisch geprüft in `ablauf-gefuehrt`, die Ruhe der Tastatur nur am Gerät.

## 3.79.0 – 23.12.2026

Reiselogbuch 3.79.0 · AppDesign 5.22.0 (Designrichtlinie allgemein 5.22.0) · Designrichtlinie Reiselogbuch 3.79.0 · Zusammenarbeit allgemein 3.31.0

Die Suche liegt ganz in AppDesign (AppDesign APD-189). Ja zum Bau, noch keine Freigabe zum Veröffentlichen (Nutzer 23.12.2026, Sitzung AppDesign 0063, im Chat):

- **Suche:** Sie verhält sich wie bisher. `index.html` nennt nur noch die Tage und ihre durchsuchten Felder; `dayText`, `tripFinds`, `matchesSearch` und `hitCount` sind entfallen.
- **Prüfung `ablauf-suche-zahl` (neu):** 60 gewürfelte Reiselogbücher mit 78 Begriffen ergeben dieselben Treffer und dieselben Tage wie bis 3.78.0; ‚1 von N‘ im Reiselogbuch gleich ‚N Treffer‘ in der Liste.
- **Fassung 5.21.0 → 5.22.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.22.0/`, `AD_NEEDED` = 5.22.0.

Testfälle P-151 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-151/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.79.0 · erstellt am … · AppDesign 5.22.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-151/1 – Suche in allen**
1. Am iPhone im Hochformat, hell, in der Startliste auf ‚…‘ (Mehr) und ‚Suchen‘ tippen und ein Wort eingeben, das in mehreren Reiselogbüchern steht.
2. Ein Reiselogbuch mit ‚N Treffer‘ antippen.
3. Erwartet: Das Reiselogbuch zeigt oben ‚1 von N‘ mit derselben Zahl. Automatisch geprüft in `ablauf-suche-zahl`.

## 3.78.0 – 23.12.2026

Reiselogbuch 3.78.0 · AppDesign 5.21.0 (Designrichtlinie allgemein 5.21.0) · Designrichtlinie Reiselogbuch 3.78.0 · Zusammenarbeit allgemein 3.31.0

Ein Schatten für alles, Ausgewähltes liegt flach, Menüs beginnen genau unter der Kopfzeile, schmale Quartierliste (AppDesign APD-184 bis APD-188, RLB-134). Ja zum Bau, noch keine Freigabe zum
Veröffentlichen (Nutzer 23.12.2026, Sitzung AppDesign 0063, im Chat):

- **Ausgewähltes liegt flach:** Das gewählte Reiselogbuch in der Seitenleiste, eingeschaltete Optionen und die Schaltfläche eines offenen Menüs haben keinen Schatten mehr. Farbe und Linie bleiben.
- **Ein Schatten für alles (AppDesign APD-186):** Oben ist kein grauer Schein mehr, nur eine feine Linie, unten steht eine klare Kante. Menüs und Fenster werfen denselben Schatten, nur länger. Beim Wischen wird
  an den Kapseln nichts mehr abgeschnitten. `index.html` hat keine eigenen Schattenwerte mehr; die Linie um das Blatt der gesperrten Ansicht ist die gemeinsame.
- **Quartierliste schmal (RLB-134):** Als Liste (iPhone, iPad mit großer Schrift) ist sie nur so breit wie ihre breiteste Zeile. Die Linien sind links und rechts eingerückt wie in der Tageskachel. Prüfung
  `ablauf-preis-km` RLB-134/T-1 bis RLB-134/T-5.
- **Menüs unter der Kopfzeile:** Das Mehr-Menü und das Teilen-Menü beginnen genau am Ende der Leiste, egal wie lange der Finger auf der Schaltfläche liegt. Vorher blitzte dazwischen ein Streifen der Seite durch.
  Prüfung `ablauf-markierung-menues` APD-188/T-1 mit den Maßen vom iPad.
- **Farbe beim Berühren:** Die rote Kapsel ‚Löschen‘ beim Wischen und die blaue Schaltfläche im Backup-Hinweis am iPhone bleiben rot bzw. blau.
- **Prüfgrößen wie am Gerät:** iPad 1194 × 802 und 834 × 1162, iPhone 402 × 812 und 874 × 402.
- **Prüfung berichtigt (`hig`):** Beim langen Drücken am iPhone rollt die Prüfung die Kachel hervor, wenn der Druckpunkt verdeckt ist. Bisher entschied nur der Anfang der Kachel; bei größter Schrift traf
  der Druck die Backup-Kachel.
- **Gegenproben `PRUEF_V` greifen wieder (RLB-135):** `ablauf-feld-rollen`, `ablauf-feld-cursor` und `regeln-ablauf` setzen das alte Verhalten in jeder Fassung ein und melden, wenn eine Stelle fehlt.
- **Drehen mit vielen Einträgen bei großer Schrift (AppDesign APD-136/Y-46):** `ablauf-drehen-luecke` prüft 30 Tage in Text xxxl und ax5 am iPad und iPhone: oberster Tag bleibt oben, Ende bleibt Ende.
- **Fassung 5.20.0 → 5.21.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.21.0/`, `AD_NEEDED` = 5.21.0.
- **Prüfung `ablauf-abspielen`** (APD-169/T-7): Das Safari-Modell wird unter den Bedingungen der Messung vom 13.12.2026 verglichen, also mit dem Schatten des Felds von damals; die Toleranz ist gleich. Neu dazu der
  heutige Schatten: Das Feld steht ganz über der Tastatur, und Safari verschiebt höchstens so weit wie gemessen.

Testfälle P-150 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-150/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.78.0 · erstellt am … · AppDesign 5.21.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-150/1 – Mehr-Menü unter der Kopfzeile**
1. Am iPad im Querformat, hell, ein Reiselogbuch öffnen und in die Mitte rollen.
2. Oben rechts kurz auf ‚…‘ (Mehr) tippen. Erwartet: Das Menü beginnt genau am Ende der Kopfzeile, dazwischen ist kein Streifen der Seite zu sehen.
3. Das Menü schließen und ‚…‘ noch einmal antippen, dabei den Finger etwa eine halbe Sekunde liegen lassen.
4. Erwartet: Das Menü steht an derselben Stelle. Automatisch geprüft in `ablauf-markierung-menues`.

**P-150/2 – Mehr-Menü der Seitenleiste**
1. Am iPad im Querformat, hell, in der Seitenleiste ‚Reiselogbücher‘ auf ‚…‘ (Mehr) tippen.
2. Erwartet: Das Menü beginnt genau am Ende des Kopfs der Seitenleiste. Automatisch geprüft in `ablauf-markierung-menues`.

**P-150/3 – Ausgewähltes liegt flach**
1. Am iPad im Querformat, hell, ein Reiselogbuch in der Seitenleiste antippen.
2. Erwartet: Das gewählte Reiselogbuch ist blau gefüllt, ohne Schatten und Leuchten. Die anderen haben ihren Schatten.
3. ‚Reiselogbuch einstellen‘ öffnen und bei ‚Reisemittel‘ eines einschalten. Erwartet: Es ist blau getönt mit Linie und liegt flach. Automatisch geprüft in `hig`.

**P-150/4 – ‚Löschen‘ bleibt rot**
1. Am iPhone im Hochformat, hell, in der Startliste ein Reiselogbuch nach links wischen.
2. Den Finger auf die rote Kapsel ‚Löschen‘ legen, liegen lassen und dann neben die Kapsel ziehen und loslassen.
3. Erwartet: Die Kapsel bleibt rot, das Icon weiß, es wird nichts gelöscht. Automatisch geprüft in `hig` (Farbe).

**P-150/5 – Schatten**
1. Am iPhone im Hochformat, hell, die Startliste ansehen.
2. Erwartet: Unter jeder Kachel und unter der Kapsel oben rechts steht eine klare Kante, darüber ist kein grauer Schein, nur eine feine Linie.
3. Ein Reiselogbuch nach links wischen und den Finger auf eine Kapsel legen. Erwartet: Die Kapsel wächst, weder sie noch ihr Schatten ist abgeschnitten. Neben die Kapsel ziehen und loslassen.
4. Am iPad im Querformat, dunkel, die Seitenleiste ansehen. Erwartet: Kacheln und Leiste heben sich durch eine feine helle Linie ab. Automatisch geprüft in `hig` und `schnittstelle-regeln`; ob es
   gefällt, siehst nur du.

**P-150/6 – Quartierliste**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch mit mehreren Quartieren öffnen und zur ‚Quartierliste‘ rollen.
2. Erwartet: Die Liste ist nur so breit wie ihre längste Zeile, die Linien enden links und rechts vor dem Rand. Automatisch geprüft in `ablauf-preis-km`.

**P-150/7 – ‚Ort‘ bei offener Tastatur**
1. Am iPhone im Querformat, hell, einen Tag öffnen, so rollen, dass ‚Ort‘ in der unteren Hälfte steht, und ‚Ort‘ antippen.
2. Erwartet: Das Feld steht ganz sichtbar über der Tastatur, oben ist nichts abgeschnitten, und die Kopfzeile bleibt stehen. Automatisch geprüft in `ablauf-abspielen`, am Gerät mit dem neuen Schatten noch nicht.

## 3.77.0 – 24.12.2026

Reiselogbuch 3.77.0 · AppDesign 5.20.0 (Designrichtlinie allgemein 5.20.0) · Designrichtlinie Reiselogbuch 3.77.0 · Zusammenarbeit allgemein 3.31.0

Neues Reisemittel ‚🚌 Bus‘ und ein behobener Fehler im Teilen-Menü (beides mit eigenem Ja, Nutzer 22.12.2026, Sitzung AppDesign 0064, im Chat); Rollen, Offline-Hinweis und ganzer Titel kommen aus AppDesign
(Ja zum Bau und zur Veröffentlichung, Prüflauf voll, 22.12.2026, Sitzung AppDesign 0061, im Fenster – AppDesign `arbeit/0061 Entscheidungen Vorarbeit.md`; AppDesign APD-136 Pakete 3 und 4):

- **Neues Reisemittel ‚🚌 Bus‘ (RLB-140):** steht zwischen Schiff und Wohnmobil – in ‚Neues Reiselogbuch‘, ‚Reiselogbuch einstellen‘, im Kopf des Reiselogbuchs und in der Ausgabe. Bestehende Reiselogbücher
  bleiben unverändert. Prüfungen `ablauf-reisemittel-zeile` RLB-140/T-1 bis RLB-140/T-4.
- **Infotext im Menü mit Abstand (AppDesign APD-190):** Im Teilen-Menü klebte der graue Text unter ‚PDF (mit iOS 27 zurzeit nicht möglich)‘ an der zweiten Zeile. Jetzt steht er mit Abstand darunter.
- **Rollen und Drehen aus der AD-Bean `scrollview`:** auch die Kapsel ‚Nach oben / Ans Ende‘, ohne sichtbare Änderung. Markup und Code der Kapsel und `isAx()` sind aus `index.html` weg. Prüfung `ablauf-leer`
  APD-136/Y-37.
- **Drehen bei großer Schrift (selbst gefunden, AppDesign APD-192, R-8.1):** Am iPad konnte bei Schriftgröße 23 nach dem Drehen ein anderer Tag oben stehen, seit 3.56.0 (AppDesign 4.59.0).
  Ursache: Der Aufbau schaltete um, bevor die App vom Drehen wusste, und sie merkte sich den falschen Tag. Jetzt bleibt der oberste Tag oben. Prüfung `ablauf-drehen-luecke` APD-192/T-1 und
  APD-192/T-2 (ohne die Behebung rot). Gefunden in der Prüfumgebung unter Last, am Gerät nicht gemessen.
- **Drehen am iPad (selbst gefunden, AppDesign APD-193, R-8.1):** Bekam der Inhalt seine neue Breite sehr spät, stand nach dem Drehen ein anderer Tag oben, seit 3.76.0 (AppDesign 5.19.0).
  Ursache: Der Aufbau schaltete erst um, nachdem die App den obersten Tag eingestellt hatte. Jetzt bleibt er oben. Prüfung `ablauf-zuletzt-geloescht` APD-193/T-1 (ohne die Behebung rot). Gefunden in der
  Prüfumgebung unter Last, am Gerät nicht gemessen.
- **Fassung 5.19.3 → 5.20.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.20.0/`, `AD_NEEDED` = 5.20.0.

Testfälle P-149 (Schritt für Schritt, Zusammenarbeit allgemein 3.31.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Vor dem Wählen von ‚Bus‘ beide Geräte aktualisieren: Version 3.76.3 zeigt ihn nicht an, behält ihn aber; noch ältere
lassen ihn beim Sichern von ‚Reiselogbuch einstellen‘ weg.
Für /4 bis /7 ein langes Reiselogbuch nehmen (mindestens 14 Tage mit Einträgen).

**P-149/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.77.0 · erstellt am … · AppDesign 5.20.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-149/1 – Reisemittel ‚Bus‘ wählen**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch öffnen und im Mehr-Menü ‚Reiselogbuch einstellen‘ antippen.
2. Bei ‚Reisemittel‘ nach links wischen. Erwartet: ‚🚌 Bus‘ steht zwischen ‚🚢 Schiff‘ und ‚🚐 Wohnmobil‘.
3. ‚🚌 Bus‘ und dann das Häkchen antippen.
4. Erwartet: Im Kopf steht bei ‚Reisemittel:‘ auch ‚🚌 Bus‘. Automatisch geprüft in `ablauf-reisemittel-zeile`.

**P-149/2 – ‚Bus‘ in der Vorschau**
1. Am iPad im Querformat, hell, ein Reiselogbuch öffnen, in ‚Reiselogbuch einstellen‘ ‚🚌 Bus‘ wählen und das Häkchen antippen.
2. ‚Teilen‘ und dann ‚Vorschau‘ antippen.
3. Erwartet: ‚🚌 Bus‘ steht auch dort bei ‚Reisemittel:‘. Automatisch geprüft in `ablauf-reisemittel-zeile`.

**P-149/3 – Abstand im Teilen-Menü**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch öffnen und ‚Teilen‘ antippen.
2. Erwartet: Unter ‚PDF (mit iOS 27 zurzeit nicht möglich)‘ steht der graue Text mit sichtbarem Abstand, wie unter ‚HTML‘. Automatisch geprüft in `hig`.

**P-149/4 – Rollen und Griff**
1. Am iPhone im Hochformat, hell, das lange Reiselogbuch öffnen und nach unten rollen.
2. Den Griff am rechten Rand halten und nach unten ziehen.
3. Erwartet: Der Inhalt springt mit, links neben dem Griff steht der Tag. Automatisch geprüft in `bausteine-pruefseite`.

**P-149/5 – Titel antippen**
1. Am iPhone im Hochformat, hell, im langen Reiselogbuch in die Mitte rollen und oben den Titel antippen.
2. Erwartet: Der Inhalt rollt ganz nach oben. Automatisch geprüft in `bausteine-pruefseite`.

**P-149/6 – Drehen**
1. Am iPad im Querformat, hell, im langen Reiselogbuch in die Mitte rollen und den obersten Tag merken.
2. Das iPad ins Hochformat drehen. Erwartet: Derselbe Tag steht oben.
3. Zurück ins Querformat drehen.
4. Erwartet: Derselbe Tag steht oben. Automatisch geprüft in `hig` und `ablauf-zuletzt-geloescht`.

**P-149/7 – Fenster mit Tastatur**
1. Am iPhone im Hochformat, dunkel, im langen Reiselogbuch in die Mitte rollen, einen Tag antippen und in ‚Verlauf‘ tippen, bis die Tastatur da ist.
2. Das Fenster mit dem x schließen.
3. Erwartet: Die Liste steht noch an derselben Stelle. Automatisch geprüft in `ablauf-liste-still`.

**P-149/8 – Ohne Netz**
1. Am iPhone im Hochformat, hell, die Startliste zeigen und den Flugmodus einschalten.
2. Erwartet: Unten erscheint kurz ‚Du bist offline‘, danach steht unten grau ‚Offline – alles bleibt auf diesem Gerät‘.
3. Den Flugmodus ausschalten. Erwartet: ‚Wieder online‘ erscheint, die graue Zeile ist weg. Automatisch geprüft in `bean-katalog` und `offline-regeln`.

**P-149/9 – Drehen bei großer Schrift**
1. Am iPad in den Einstellungen unter ‚Anzeige & Helligkeit‘ › ‚Textgröße‘ den Regler ganz nach rechts schieben, die App ganz schließen und neu öffnen.
2. Das iPad im Hochformat halten, hell, mit eingeblendeter Seitenleiste das lange Reiselogbuch öffnen, in die Mitte rollen und den obersten Tag merken.
3. Ins Querformat drehen. Erwartet: Derselbe Tag steht oben.
4. Zurück ins Hochformat drehen. Erwartet: Derselbe Tag steht oben. Danach die Textgröße zurückstellen. Automatisch geprüft in `ablauf-drehen-luecke`.

## 3.76.3 – 24.12.2026

Reiselogbuch 3.76.3 · AppDesign 5.19.3 (Designrichtlinie allgemein 5.19.3) · Designrichtlinie Reiselogbuch 3.76.3 · Zusammenarbeit allgemein 3.30.0

Korrektur gegen Datenverlust, gefunden in der Fehlersuche der Sitzungen AppDesign 0069 und 0072 (24.12.2026). Ja zu Bau und Veröffentlichen nach grünem
Prüflauf (Nutzer 24.12.2026, Sitzung AppDesign 0063, im Chat); vorbereitet in 0063, gebaut in der Sitzung AppDesign 0068:

- **Beim Verlassen der App gespeichert (RLB-126):** Tag und Fazit werden sofort gespeichert, wenn die App in den Hintergrund geht, nicht erst nach 10 Sekunden. ‚Änderungen verwerfen‘ stellt weiter den Stand vom Öffnen her.
- **Nur ansehen ändert nichts (RLB-126):** Einen Tag öffnen und schließen lässt ihn, wie er war, auch ‚Quartier wie Vortag‘ am ersten Tag und ältere Wettersymbole.
- **Abgleichen (RLB-126, AppDesign APD-142):** ‚Zuletzt gelöscht‘ enthält auch, was das andere Gerät vor dem Löschen eingetragen hat. Ein neueres Quartier wird nicht mehr von ‚Quartier wie Vortag‘ verdeckt.
  Ein geleerter Tag kommt nicht mehr zurück, wenn du später ein älteres Backup abgleichst.
- **Neuere Versionen (RLB-126):** Reisemittel und Felder, die diese Version nicht kennt (‚🚌 Bus‘ kommt mit 3.77.0), bleiben beim Bearbeiten erhalten.
- **Beschädigte Daten (RLB-126, AppDesign APD-142):** Heile Reiselogbücher bleiben sichtbar, der alte Stand wird beiseitegelegt. Ein Reiselogbuch ohne gültiges Datum macht die App nicht mehr leer.
- **ⓧ und Häkchen (AppDesign APD-124, APD-167):** Das ⓧ der Suche wirkt auch bei sehr großer Schrift, und das Häkchen wirkt mit angeschlossener Tastatur beim ersten Tipp.
- **Prüfungen:** `ablauf-fehlersuche` und `ablauf-abgleich-gewuerfelt` (neu), `ablauf-reisemittel-zeile`, `backup-regeln`, gegen 3.76.2 rot.
- **Fassung 5.19.2 → 5.19.3:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.19.3/`, `AD_NEEDED` = 5.19.3.

Testfälle P-156 (Schritt für Schritt, Zusammenarbeit allgemein 3.30.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**.
Vorher auf beiden Geräten ein Backup erstellen. Getestet wird nur mit einem Reiselogbuch ‚Test‘ mit ein paar Tagen, das auf beiden Geräten gleich ist.

**P-156/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.76.3 · erstellt am … · AppDesign 5.19.3‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln`.

**P-156/1 – App sofort verlassen**
1. Am iPhone im Hochformat, hell, in ‚Test‘ einen Tag öffnen, bei ‚Verlauf‘ ‚Probe‘ schreiben und sofort, ohne Häkchen, zum Home-Bildschirm wischen.
2. Die App im App-Umschalter wegschieben und neu öffnen.
3. Erwartet: ‚Probe‘ steht im Tag. Automatisch geprüft in `ablauf-fehlersuche`.

**P-156/2 – Eintragen und Löschen auf zwei Geräten**
1. Am iPhone im Hochformat, hell, in ‚Test‘ bei einem Tag ‚Vom iPhone‘ in ‚Verlauf‘ schreiben und mit dem Häkchen schließen. Noch nicht abgleichen.
2. Am iPad im Querformat, hell, ‚Test‘ löschen und ein Backup erstellen.
3. Am iPhone dieses Backup laden und ‚Abgleichen‘ antippen, dann ‚Zuletzt gelöscht‘ öffnen, ‚Test‘ antippen und ‚Wiederherstellen‘.
4. Erwartet: ‚Test‘ ist wieder da, mit ‚Vom iPhone‘ im Tag. Automatisch geprüft in `ablauf-fehlersuche` und `ablauf-abgleich-gewuerfelt`.

**P-156/3 – Nur ansehen**
1. Am iPad im Querformat, hell, in ‚Test‘ einen Tag öffnen, 15 Sekunden warten und mit dem Häkchen schließen.
2. Erwartet: ‚Automatisch gespeichert‘ erscheint nicht, und der Tag sieht aus wie vorher. Automatisch geprüft in `ablauf-fehlersuche`.

## 3.76.2 – 23.12.2026

Reiselogbuch 3.76.2 · AppDesign 5.19.2 (Designrichtlinie allgemein 5.19.2) · Designrichtlinie Reiselogbuch 3.76.2 · Zusammenarbeit allgemein 3.30.0

Korrektur aus dem Usertest P-154 (P-154/5 nicht ok, Nutzer 23.12.2026; gebaut in der Sitzung AppDesign 0067, AppDesign APD-124):

- **ⓧ und Pfeil wirken bei jedem Tippen (P-154/5):** Am iPad wirkte in ‚Gesamtausgaben‘ nur jedes zweite Tippen, und das Zeichen blieb groß. Safari meldete das Loslassen nicht. Jetzt wirken ⓧ und Pfeil
  dann 0,3 Sekunden nach dem Aufsetzen, in allen Textfeldern. Was den Zustand auslöst, ist nicht bekannt. Prüfung `regeln-ablauf`, `ablauf-preis-km` und `bean-katalog` APD-124/B-18.
- **Länger drücken:** Wer ⓧ oder Pfeil länger als 0,3 Sekunden drückt, löst schon beim Drücken aus. Prüfung `bean-katalog` APD-124/B-19.
- **ⓧ der Suchfelder:** läuft jetzt genauso ab, weiter ohne Pfeil. Prüfung `regeln-ablauf` APD-124/B-22 und APD-124/B-23.
- **Fassung 5.19.1 → 5.19.2:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.19.2/`, `AD_NEEDED` = 5.19.2.

Testfälle P-155 (Schritt für Schritt, Zusammenarbeit allgemein 3.30.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
nicht über das Symbol ‚Test ⓧ‘. Vorher ein Reiselogbuch ‚Test‘ mit ein paar Tagen anlegen und bei ‚Gesamtausgaben‘ 4850 eingeben.

**P-155/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.76.2 · erstellt am … · AppDesign 5.19.2‘ und kein Fenster ‚Neue Version wird geladen‘.
4. Steht auf einem Gerät eine andere Version, bitte nicht weiter testen und die Versionszeile schreiben. Automatisch geprüft in `version-regeln`.

**P-155/1 – ⓧ und Pfeil gleich nach dem Neustart**
1. Am iPad im Querformat, hell, die App ganz schließen, neu öffnen und ‚Test‘ öffnen.
2. In das Feld ‚Gesamtausgaben‘ tippen und zehnmal nacheinander kurz auf die Stelle mit ⓧ und Pfeil tippen, jedes Mal etwa eine Sekunde warten.
3. Erwartet: Jedes Tippen wirkt. Das Feld wird abwechselnd leer und wieder ‚4.850,00‘, das Zeichen wird danach wieder klein, die Tastatur bleibt offen, und es erscheint kein Menü zum Einsetzen.
   Automatisch geprüft in `bean-katalog`, außer dem Menü.

**P-155/2 – ⓧ und Pfeil nach längerer Benutzung**
1. Am iPad im Querformat, hell, die App einen Tag lang ganz normal benutzen und nicht schließen. Zwischendurch auch zu anderen Apps wechseln, das iPad sperren und drehen.
2. ‚Test‘ öffnen, in das Feld ‚Gesamtausgaben‘ tippen und wieder zehnmal auf die Stelle mit ⓧ und Pfeil tippen, jedes Mal etwa eine Sekunde warten.
3. Erwartet: Jedes Tippen wirkt, das Zeichen wird danach wieder klein.
4. Wirkt ein Tippen nicht, die App bitte nicht schließen und schreiben, was du davor gemacht hast. Automatisch nachgebildet in `regeln-ablauf` und `bean-katalog`.

**P-155/3 – Länger drücken**
1. Am iPad im Querformat, hell, in das Feld ‚Gesamtausgaben‘ mit Betrag tippen und den Finger etwa eine Sekunde auf dem ⓧ lassen.
2. Erwartet: Das Feld wird schon beim Drücken leer, das Zeichen wird klein und zum Pfeil. Beim Loslassen passiert nichts mehr.
3. Den Pfeil kurz antippen. Erwartet: ‚4.850,00‘ steht wieder da. Automatisch geprüft in `bean-katalog`.

**P-155/4 – Finger wegziehen**
1. Am iPad im Querformat, hell, in das Feld ‚Gesamtausgaben‘ mit Betrag tippen, den Finger auf das ⓧ setzen, sofort etwa zwei Zentimeter wegziehen und loslassen.
2. Erwartet: Der Betrag bleibt stehen, das ⓧ ist wieder klein. Die Seite darf dabei rollen. Automatisch geprüft in `bean-katalog`.

**P-155/5 – ⓧ der Suche**
1. Am iPad im Querformat, hell, in ‚Test‘ auf ‚…‘ (Mehr) und ‚Suchen‘ tippen, ein Wort eingeben und die Tastatur mit ihrer Taste unten rechts schließen.
2. Das ⓧ im Suchfeld antippen. Erwartet: Das Suchfeld ist leer, der Cursor steht darin, und die Tastatur geht auf.
3. Dasselbe in der Seitenleiste über ‚…‘ (Mehr) und ‚Suchen‘. Automatisch geprüft in `regeln-ablauf`, außer der Tastatur.

**P-155/6 – ⓧ und Pfeil am iPhone**
1. Am iPhone im Hochformat, hell, einen Tag öffnen und bei ‚Verlauf‘ in das Feld mit Text tippen.
2. Sechsmal nacheinander auf die Stelle mit ⓧ und Pfeil tippen, jedes Mal etwa eine Sekunde warten.
3. Erwartet: Jedes Tippen wirkt, abwechselnd leer und wieder der Text, die Tastatur bleibt offen, und es erscheint kein Menü zum Einsetzen. Automatisch geprüft in `regeln-ablauf`, außer dem Menü.

## 3.76.1 – 23.12.2026

Reiselogbuch 3.76.1 · AppDesign 5.19.1 (Designrichtlinie allgemein 5.19.1) · Designrichtlinie Reiselogbuch 3.76.1 · Zusammenarbeit allgemein 3.30.0

Korrekturen aus dem Usertest P-148 (P-148/1, P-148/4 und P-148/9 nicht ok, Nutzer 23.12.2026, Sitzung AppDesign 0061, im Chat; gebaut in der Sitzung AppDesign 0062, AppDesign APD-124 und APD-149):

- **ⓧ und Pfeil bleiben im Feld (P-148/9 und ‚x außerhalb vom Feld‘):** Lag der Finger etwas länger auf dem ⓧ oder dem Pfeil, rutschten sie aus dem Feld. Das galt für alle Textfelder: im Fenster des Tages,
  im Fazit, in ‚Reiselogbuch einstellen‘ und bei den Gesamtausgaben, am iPhone und am iPad. Suchfelder waren nicht betroffen. Prüfung `regeln-ablauf` und `ablauf-preis-km` APD-124/B-15.
- **ⓧ nach einem Vorschlag (P-148/4):** Wer gleich nach dem ⓧ einen Vorschlag antippt, sieht das ⓧ wieder im Feld. Prüfung `regeln-ablauf` APD-124/B-16.
- **Preis einfügen (P-148/1):** Wird ‚12.50‘ über ‚12.000,00‘ eingefügt, steht jetzt 12,50 im Feld, vorher 1.250,00. Passt ein eingefügter Betrag nicht zu dem im Feld, ersetzt er ihn ganz. Prüfung
  `ablauf-preis-km` und `bean-katalog` APD-149/S-102.
- **Satzzeichen mitkopiert (P-148/1):** Aus ‚12.50.‘ oder ‚12.50,‘ wurde 1.250,00, jetzt 12,50. Anführungszeichen am Rand stören auch nicht mehr. Prüfung `bean-katalog` APD-149/S-72.
- **Kopieren, leeren, einfügen (P-148/1):** Das ⓧ lässt die Zwischenablage in Ruhe. Bisher legte es den geleerten Text hinein, und beim Einfügen kam der alte Text zurück. Prüfung `ablauf-preis-km`
  APD-124/T-20 bis APD-124/T-22.
- **Zum Usertest P-148:** Das iPhone lief dabei noch mit 3.75.0 (Versionszeile, Nutzer 23.12.2026, Sitzung AppDesign 0065). Darum stehen alle iPhone-Punkte aus P-148 noch einmal in P-154, auch die, die in
  Ordnung waren. Mit 3.76.0 ergibt ‚12.50‘ im leeren Preisfeld am iPhone 12,50 (Gegentest, Nutzer 23.12.2026).
- **Prüflauf vollständig:** In `tests/alle.mjs` fehlten sieben Teile von `ablauf-p120` (P-122/F-1 bis P-124/F-2), sie liefen im vollen Lauf nie mit. Jetzt sind sie dabei (gefunden in der Sitzung AppDesign 0063).
- **Fassung 5.19.0 → 5.19.1:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.19.1/`, `AD_NEEDED` = 5.19.1.

Testfälle P-154 (Schritt für Schritt, Zusammenarbeit allgemein 3.30.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Vorher ein Reiselogbuch ‚Test‘ anlegen und in ‚Reiselogbuch einstellen‘ ‚Spalte 🚶🏽‍♂️km ‚Gegangene Kilometer‘‘ und ‚Preis der Quartiere erfassen‘ einschalten.

**P-154/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.76.1 · erstellt am … · AppDesign 5.19.1‘ und kein Fenster ‚Neue Version wird geladen‘.
4. Steht auf einem Gerät eine andere Version, bitte nicht weiter testen und die Versionszeile schreiben. Automatisch geprüft in `version-regeln`.

**P-154/1 – Preis mit Punkt**
1. In einer anderen App, zum Beispiel Notizen, 12.50 schreiben und kopieren, nur die Zahl ohne Anführungszeichen.
2. Am iPhone im Hochformat, hell, ‚Test‘ öffnen, einen Tag antippen und unter ‚Quartier‘ in das leere Feld ‚Preis‘ tippen.
3. Einfügen und neben das Feld tippen. Erwartet: ‚12,50‘.
4. In das Feld tippen, mit dem ⓧ leeren, 12000 eingeben und neben das Feld tippen. Erwartet: ‚12.000,00‘.
5. In das Feld tippen, ohne etwas auszuwählen einfügen und neben das Feld tippen. Erwartet: ‚12,50‘.
6. Noch einmal 12000 eingeben und neben das Feld tippen. In das Feld tippen, das ⓧ antippen, einfügen und neben das Feld tippen.
7. Erwartet: ‚12,50‘. Steht etwas anderes da, bitte schreiben, was vorher im Feld stand und wie du eingegeben hast. Automatisch geprüft in `ablauf-preis-km` und `bean-katalog`.

**P-154/2 – ⓧ und Pfeil in Preis und Kilometer**
1. Am iPhone im Hochformat, hell, denselben Tag öffnen, in das Feld ‚Preis‘ mit Betrag tippen und das ⓧ antippen.
2. Erwartet: Das Feld ist leer, und an derselben Stelle steht ein Pfeil. Außerhalb des Felds steht nichts.
3. Den Pfeil antippen. Erwartet: Der Betrag steht wieder da, daneben das ⓧ.
4. Dasselbe bei ‚Gegangene Kilometer‘ mit ‚12,5‘. Automatisch geprüft in `ablauf-preis-km`.

**P-154/3 – Verlauf leeren und zurückholen**
1. Am iPhone im Hochformat, hell, einen Tag öffnen, bei ‚Verlauf‘ in das Feld mit Text tippen und das ⓧ antippen. Erwartet: Das Feld ist leer, an derselben Stelle steht der Pfeil.
2. Den Pfeil antippen. Erwartet: Der Text steht wieder da, die Tastatur bleibt offen, kein Menü zum Einsetzen.
3. Das ⓧ etwa eine halbe Sekunde drücken und loslassen. Erwartet: wie in Schritt 1.
4. Mit drei Fingern nach links wischen. Erwartet: Der Text steht wieder da. Automatisch geprüft in `regeln-ablauf`, außer dem Menü und den drei Fingern.

**P-154/4 – Leeren und Vorschlag antippen**
1. Am iPhone im Hochformat, hell, bei ‚Verlauf‘ etwas eingeben, das ⓧ antippen und sofort danach einen Vorschlag.
2. Erwartet: Der Vorschlag steht im Feld, und rechts ist das ⓧ zu sehen.
3. Noch einmal, diesmal zwischen dem ⓧ und dem Vorschlag etwa 2 Sekunden warten. Erwartet: wie in Schritt 2. Automatisch geprüft in `regeln-ablauf`.

**P-154/5 – Andere Felder am iPad**
1. Am iPad im Querformat, hell, ‚Test‘ öffnen, bei ‚Gesamtausgaben‘ einen Betrag eingeben und das ⓧ antippen, dann den Pfeil.
2. Erwartet: Das Feld wird leer, dann steht der Betrag wieder da; ⓧ und Pfeil stehen immer an derselben Stelle im Feld.
3. Dasselbe im Mehr-Menü unter ‚Reiselogbuch einstellen‘ beim Titel und im Fazit. Automatisch geprüft in `regeln-ablauf`.

**P-154/6 – Kilometer**
1. Am iPhone im Hochformat, hell, denselben Tag öffnen und zu ‚Gegangene Kilometer‘ rollen.
2. Erwartet: Im leeren Feld steht hellgrau ‚0,0‘, rechts daneben ‚km‘.
3. ‚12,5‘ eingeben, den Cursor vor die 1 setzen und ‚3‘ tippen.
4. Erwartet: Es bleibt bei ‚12,5‘. Automatisch geprüft in `ablauf-preis-km`.

**P-154/7 – Smiley-Leiste**
1. Am iPhone im Hochformat, hell, einen Tag öffnen und bei ‚Wie war was?‘ einen Smiley antippen.
2. Erwartet: Der Smiley steht im Feld.
3. Einen anderen Smiley der Leiste etwa 1 Sekunde drücken.
4. Erwartet: Eine Sprechblase fragt mit rotem ‚Entfernen‘ nach. ‚Abbrechen‘ antippen, der Smiley bleibt in der Leiste. Automatisch geprüft in `ablauf-smiley-leiste`.

**P-154/8 – Hinweis ‚gelöscht‘**
1. Am iPhone im Hochformat, hell, ‚Test‘ in der Startliste lange drücken und ‚Reiselogbuch löschen‘ antippen.
2. Unten ‚Zuletzt gelöscht‘ und dann ‚Test‘ antippen.
3. Erwartet: Der Hinweis sieht aus wie der bei ‚gesperrt‘, mit Papierkorb; ‚Wiederherstellen‘ steht unter dem Text.
4. ‚Wiederherstellen‘ antippen. Erwartet: ‚Test‘ ist offen und steht wieder in der Startliste. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

**P-154/9 – Sehr große Schrift**
1. Am iPhone in den Einstellungen unter Bedienungshilfen › Anzeige & Textgröße › Größerer Text den Regler ganz nach rechts schieben, die App ganz schließen und neu öffnen.
2. ‚Test‘ öffnen und bei ‚Gesamtausgaben‘ ‚4850‘ eingeben, dann neben das Feld tippen.
3. Erwartet: ‚4.850,00‘ steht ganz in der Seite, nichts ragt über den Rand. Danach die Schriftgröße zurückstellen. Automatisch geprüft in `bean-katalog`.

## 3.76.0 – 22.12.2026

Reiselogbuch 3.76.0 · AppDesign 5.19.0 (Designrichtlinie allgemein 5.19.0) · Designrichtlinie Reiselogbuch 3.76.0 · Zusammenarbeit allgemein 3.30.0

Zahlenfelder, Datum, Vorschläge, Smiley-Leisten und Hinweise kommen jetzt aus AppDesign (Ja zum Bau und zur Veröffentlichung, Prüflauf voll, 22.12.2026, Sitzung AppDesign 0061, im Fenster –
AppDesign `arbeit/0061 Entscheidungen Vorarbeit.md`; gebaut in den Sitzungen AppDesign 0063 und 0064, AppDesign APD-149 Stufen 4 und 5):

- **Zahlenfelder verhalten sich gleich (AD-Bean `decimal`):** Gesamtausgaben, Preis und Kilometer. Ein getippter Punkt gilt als Komma: Aus ‚12.50‘ wird im Preis 12,50, vorher 1.250. Im leeren
  Kilometerfeld steht hellgrau ‚0,0‘, und eine Ziffer zu viel nimmt es auch in der Mitte nicht an. Prüfung `ablauf-preis-km` APD-149/S-75.
- **Vorschläge und Smileys über die AD-Bean `textview`:** Sie kommen an dieselbe Stelle wie bisher.
- **Datumsfelder und Datumstexte** kommen aus den AD-Beans `datepicker` und `dateformatter`. Sie sehen aus wie bisher.
- **Smiley-Leisten aus der AD-Bean `emojibar`:** Aussehen, Verhalten und die Daten im Backup (`moodUsage`, `hiddenMoods`, `foodUsage`, `hiddenFood`) sind unverändert. VoiceOver nennt die Leisten jetzt
  ‚Smileys‘ und ‚Smileys Essen‘. Prüfung `ablauf-smiley-leiste` APD-149/S-96.
- **Hinweis ‚gesperrt‘ aus der AD-Bean `notice`:** Aussehen bei normaler Schrift unverändert, eigenes CSS und Markup entfallen. Prüfung `schnittstelle-regeln` APD-149/S-101.
- **Hinweis über einem gelöschten Reiselogbuch wie ‚gesperrt‘:** Das Symbol ist 26 statt 20 px groß, ‚Wiederherstellen‘ steht am
  iPhone und am iPad hoch neben der Seitenleiste bündig unter dem Text.

Rückmeldung aus dem Usertest P-147, behoben:

- **ⓧ im Textfeld (P-147/6, AppDesign APD-124):** Einmal tippen leert das Feld, auch während die Tastatur noch aufgeht. Prüfung `regeln-ablauf` APD-124/B-12 bis APD-124/B-14.
- **Nach dem Drehen passt der Inhalt zum Platz (P-147/7, AppDesign 5.19.0):** Vermutlich blieb am iPad nach dem Drehen ins Hochformat manchmal der Aufbau vom Querformat stehen. Die App prüft die Breite
  jetzt nach dem Drehen noch einmal. Prüfung `ablauf-zuletzt-geloescht` APD-149/S-79.

Selbst gefundene Fehler, behoben:

- **Rückgängig nach dem ⓧ:** Hast du ‚Verlauf‘ oder ‚Wie war was?‘ mit dem ⓧ geleert und dann einen Vorschlag oder Smiley angetippt, blieb ‚Rückgängig‘ stehen, und ein Tipp darauf löschte den Vorschlag.
  Jetzt steht wieder das ⓧ im Feld.
- **Leere Zeile vor dem Smiley:** Stand der Cursor ganz am Anfang vor einer leeren Zeile, kam mit dem Smiley eine leere Zeile zu viel dazu.
- **Betrag bei sehr großer Schrift:** Am iPhone ragte er über den Rand der Seite. Jetzt bleibt das Feld in der Seite.
- **Hinweis ‚gesperrt‘ bei sehr großer Schrift:** Am iPad ragte ‚Entsperren‘ hinaus, bei der größten Schrift verdeckte der Hinweis die Vorschau. Jetzt bricht er um und rollt mit.
- **Fassung 5.18.0 → 5.19.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.19.0/`, `AD_NEEDED` = 5.19.0.

Testfälle P-148 (Schritt für Schritt, Zusammenarbeit allgemein 3.30.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Vorher ein Reiselogbuch ‚Test‘ anlegen und in ‚Reiselogbuch einstellen‘ ‚Spalte 🚶🏽‍♂️km ‚Gegangene Kilometer‘‘ und ‚Preis der Quartiere erfassen‘ einschalten.

**P-148/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.76.0 · erstellt am … · AppDesign 5.19.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-148/1 – Punkt gilt als Komma**
1. Am iPhone im Hochformat, hell, ‚Test‘ öffnen, einen Tag antippen und unter ‚Quartier‘ in das Feld ‚Preis‘ tippen.
2. ‚12.50‘ eingeben. Zeigt die Tastatur keinen Punkt, den Text ‚12.50‘ aus einer anderen App kopieren und einfügen.
3. Neben das Feld tippen.
4. Erwartet: Im Feld steht ‚12,50‘, rechts daneben ‚€‘. Automatisch geprüft in `bean-katalog`.

**P-148/2 – Kilometer**
1. Am iPhone im Hochformat, hell, denselben Tag öffnen und zu ‚Gegangene Kilometer‘ rollen.
2. Erwartet: Im leeren Feld steht hellgrau ‚0,0‘, rechts daneben ‚km‘.
3. ‚12,5‘ eingeben, den Cursor vor die 1 setzen und ‚3‘ tippen.
4. Erwartet: Es bleibt bei ‚12,5‘. Automatisch geprüft in `ablauf-preis-km`.

**P-148/3 – Datum einstellen**
1. Am iPad im Querformat, hell, ‚Test‘ öffnen und im Mehr-Menü ‚Reiselogbuch einstellen‘ antippen.
2. Auf das Datum bei ‚Bis‘ tippen und einen späteren Tag wählen.
3. Erwartet: Das Datum steht ganz im Feld, daneben das Kalender-Icon.
4. Das Häkchen antippen. Erwartet: In der Kachel links steht das neue Ende in der Form TT.MM.JJJJ. Automatisch geprüft in `bean-katalog`.

**P-148/4 – Leeren und Vorschlag antippen**
1. Am iPhone im Hochformat, hell, einen Tag öffnen, bei ‚Verlauf‘ etwas eingeben und rechts im Feld auf das ⓧ tippen.
2. Einen Vorschlag bei ‚Verlauf‘ antippen.
3. Erwartet: Der Vorschlag steht im Feld, und rechts ist wieder das ⓧ zu sehen, kein Pfeil. Automatisch geprüft in `bean-katalog`.

**P-148/5 – Smiley-Leiste**
1. Am iPhone im Hochformat, hell, einen Tag öffnen und bei ‚Wie war was?‘ einen Smiley antippen.
2. Erwartet: Der Smiley steht im Feld.
3. Einen anderen Smiley der Leiste etwa 1 Sekunde drücken.
4. Erwartet: Eine Sprechblase fragt mit rotem ‚Entfernen‘ nach. ‚Abbrechen‘ antippen, der Smiley bleibt in der Leiste. Automatisch geprüft in `ablauf-smiley-leiste`.

**P-148/6 – Hinweis ‚gesperrt‘**
1. Am iPad im Hochformat, hell, mit eingeblendeter Seitenleiste ‚Test‘ lange drücken, ‚Reiselogbuch sperren‘ antippen und ‚Test‘ öffnen.
2. Erwartet: Der Hinweis ‚Dieses Reiselogbuch ist gesperrt.‘ steht über der Vorschau, ‚Entsperren‘ unter dem Text, das x ganz im Kasten.
3. Die Vorschau nach oben schieben. Erwartet: Der Hinweis bleibt unter der Kopfzeile stehen.
4. ‚Entsperren‘ antippen. Erwartet: Die Tabelle mit den Tagen erscheint. Automatisch geprüft in `ablauf-zuletzt-geloescht` und `ablauf-sperre`.

**P-148/7 – Hinweis ‚gelöscht‘**
1. Am iPhone im Hochformat, hell, ‚Test‘ in der Startliste lange drücken und ‚Reiselogbuch löschen‘ antippen.
2. Unten ‚Zuletzt gelöscht‘ und dann ‚Test‘ antippen.
3. Erwartet: Der Hinweis sieht aus wie der bei ‚gesperrt‘, mit Papierkorb; ‚Wiederherstellen‘ steht unter dem Text.
4. ‚Wiederherstellen‘ antippen. Erwartet: ‚Test‘ ist offen und steht wieder in der Startliste. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

**P-148/8 – Sehr große Schrift**
1. Am iPhone in den Einstellungen unter Bedienungshilfen › Anzeige & Textgröße › Größerer Text den Regler ganz nach rechts schieben, die App ganz schließen und neu öffnen.
2. ‚Test‘ öffnen und bei ‚Gesamtausgaben‘ ‚4850‘ eingeben, dann neben das Feld tippen.
3. Erwartet: ‚4.850,00‘ steht ganz in der Seite, nichts ragt über den Rand. Danach die Schriftgröße zurückstellen. Automatisch geprüft in `bean-katalog`.

**P-148/9 – Feld leeren beim ersten Tippen**
1. Tastatur geschlossen: Am iPhone im Hochformat, hell, einen Tag öffnen und bei ‚Verlauf‘ in das Feld mit Text tippen. Sofort, noch während die Tastatur aufgeht, rechts im Feld einmal auf
   das ⓧ tippen.
2. Erwartet: Das Feld ist gleich leer, und an derselben Stelle steht ein Pfeil. Erscheint ein Menü zum Kopieren oder Löschen? Erwartet: nein.
3. Auf den Pfeil tippen. Erwartet: Der Text steht wieder da, die Tastatur bleibt offen.
4. Tastatur offen: Etwa 3 Sekunden warten und einmal auf das ⓧ tippen.
5. Erwartet: wie in Schritt 2. Erscheint jetzt ein Menü zum Kopieren oder Löschen? Erwartet: nein.
6. Mit drei Fingern nach links wischen. Erwartet: Der Text steht wieder da. Automatisch geprüft in `regeln-ablauf`, außer dem Menü und den drei Fingern.

**P-148/10 – Gesperrtes Reiselogbuch drehen**
1. Am iPad im Querformat, hell, mit eingeblendeter Seitenleiste ein gesperrtes Reiselogbuch öffnen.
2. Ins Hochformat drehen.
3. Erwartet: Die Seitenleiste ist noch da. Im Hinweis ‚gesperrt‘ stehen ‚Entsperren‘ und das x unter dem Text.
4. Mit dem Finger auf der Vorschau nach links wischen. Erwartet: Die Vorschau rollt seitlich.
5. Zurück ins Querformat drehen. Erwartet: ‚Entsperren‘ und das x stehen neben dem Text. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

**P-148/11 – Offenes Reiselogbuch drehen**
1. Am iPad im Querformat, hell, mit eingeblendeter Seitenleiste ein Reiselogbuch öffnen, das nicht gesperrt ist. Erwartet: Die Tage stehen in einer Tabelle.
2. Ins Hochformat drehen. Erwartet: Die Seitenleiste ist noch da, und die Tage stehen als Kästen untereinander.
3. Zurück ins Querformat drehen. Erwartet: Die Tage stehen wieder in der Tabelle. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

## 3.75.0 – 22.12.2026

Reiselogbuch 3.75.0 · AppDesign 5.18.0 (Designrichtlinie allgemein 5.18.0) · Designrichtlinie Reiselogbuch 3.75.0 · Zusammenarbeit allgemein 3.30.0

Kopfzeile, Liste, Spalten und Textfelder kommen jetzt aus AppDesign (Ja zum Bau und zur Veröffentlichung, Prüflauf voll, Vorprüfungen voll, 22.12.2026, Sitzung AppDesign 0061, im Fenster –
AppDesign `arbeit/0061 Entscheidungen Vorarbeit.md`; gebaut in den Sitzungen AppDesign 0062 und 0063):

- **Seitenleiste bleibt gleich breit (AppDesign APD-156):** Öffnest du ‚Zuletzt gelöscht‘ und hat die Hauptliste einen langen Titel, wurde die Seitenleiste schmaler und der Inhalt sprang. Jetzt bleiben
  beide gleich breit. Prüfung `ablauf-zuletzt-geloescht` APD-149/S-54 bis APD-149/S-56.
- **Vorschau am iPad hoch lesbar (AppDesign APD-156, R-6.3):** Neben der breiten Seitenleiste zerrissen Wörter in der Vorschau oder ragten über ihre Zelle. Ist der Inhalt schmaler als 700 px,
  behält die Vorschau eines gelöschten oder gesperrten Reiselogbuchs jetzt 960 px und du wischst sie seitlich, wie am iPhone. Bei gesperrten war der Fehler schon in 3.74.0. Prüfung
  `ablauf-zuletzt-geloescht` APD-149/S-67. Der Hinweis ‚gesperrt‘ bricht dort um, das x stand halb außerhalb des Bildschirms (auch schon in 3.74.0).
- **Seitenleiste auch ohne Reiselogbuch aus- und einblenden** (AppDesign APD-149/S-50, APD-149/S-64, Prüfung `ablauf-leer`).
- **Ergebnis des Abgleichs geht nicht mehr verloren:** Gehst du zurück, solange ein Hinweis offen ist, bleibt der wartende stehen und erscheint danach (AppDesign APD-136/Y-21, Prüfung
  `ablauf-backup-kachel`).
- **Zurückwischen vom linken Rand (AppDesign APD-155):** In der Vorschau eines gelöschten oder gesperrten Reiselogbuchs geht Zurückwischen jetzt auch, wenn du am linken Rand beginnst (24 px). Weiter
  innen rollt die Vorschau wie bisher.
- **Umbau ohne sichtbare Änderung:** Kopfzeile über die AD-Bean `navigationbar`, Liste und Inhalt über die AD-Bean `splitview`. `phoneList`, `startList` und `sideOpen` sind weg, `index.html` ist
  rund 115 Zeilen kürzer. Fenster schmaler ziehen und zurück prüft jetzt `ablauf-iphone` (APD-149/S-65).
- **Textfelder über die AD-Bean `field` (AppDesign APD-136 Paket 2):** Felder, Fehlermeldungen und das ⓧ verhalten sich wie bisher. Die App ruft `AD.field.setError`, `AD.field.focusFirstInvalid` und
  `AD.field.sizeToFit` statt der alten Bausteine.
- **Prüfungen:** `ablauf-preis-km` mit dem neuen Klassennamen.
- **Fassung 5.17.0 → 5.18.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.18.0/`, `AD_NEEDED` = 5.18.0.

Testfälle P-147 (Schritt für Schritt, Zusammenarbeit allgemein 3.30.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Für P-147/2 und P-147/3 vorher ein Reiselogbuch ‚Test‘ anlegen und mit ‚…‘ (Mehr) › ‚Reiselogbuch löschen‘ löschen, falls ‚Zuletzt gelöscht‘ nicht in der Liste steht.

**P-147/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.75.0 · erstellt am … · AppDesign 5.18.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-147/1 – Zurückwischen am iPhone**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch öffnen.
2. Den Finger in die Mitte setzen, ein kurzes Stück nach rechts ziehen, wieder zurückziehen und loslassen.
3. Erwartet: Das Reiselogbuch federt zurück und bleibt offen.
4. Jetzt von links nach rechts über den Bildschirm wischen.
5. Erwartet: Die Seite folgt dem Finger ohne Ruckeln, danach steht die Startliste da, und das Reiselogbuch ist dort blau. Automatisch geprüft in `ablauf-navigation`.

**P-147/2 – Zurück vom linken Rand der Vorschau**
1. Am iPhone im Hochformat, hell, in der Startliste unten ‚Zuletzt gelöscht‘ und dann ein gelöschtes Reiselogbuch antippen. Die Vorschau erscheint.
2. Mit dem Daumen ganz am linken Rand der Vorschau ansetzen und nach rechts wischen.
3. Erwartet: Es geht zurück zu ‚Zuletzt gelöscht‘, und die Vorschau ruckt vorher nicht zur Seite. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

**P-147/3 – Seitenleiste bleibt gleich breit**
1. Am iPad im Querformat, hell, mit eingeblendeter Seitenleiste unten ‚Zuletzt gelöscht‘ antippen.
2. Oben in der Seitenleiste auf ‹ (Zurück) tippen.
3. Erwartet: Die Seitenleiste ist bei beiden Wechseln gleich breit, und der Inhalt rechts springt nicht. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

**P-147/4 – Seitenleiste hereinholen**
1. Am iPad im Hochformat, hell, ein Reiselogbuch öffnen und die Seitenleiste mit der Schaltfläche oben links ausblenden.
2. Im Inhalt nach rechts wischen.
3. Erwartet: Die Seitenleiste folgt dem Finger, rastet links ein, und der Inhalt wird schmaler. Automatisch geprüft in `ablauf-navigation`.

**P-147/5 – Drehen**
1. Am iPad im Querformat, hell, ein Reiselogbuch mit vielen Tagen öffnen und bis zur Mitte rollen. Merken, welcher Tag ganz oben steht.
2. Ins Hochformat drehen und wieder zurück.
3. Erwartet: Derselbe Tag steht oben, Seitenleiste und Kopfzeile sind da wie vorher. Automatisch geprüft in `ablauf-drehen-luecke`.

**P-147/6 – Feld leeren und zurückholen**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch öffnen, einen Tag bearbeiten und in ein Textfeld mit Inhalt tippen.
2. Rechts im Feld auf das ⓧ tippen. Erwartet: Das Feld ist leer, und an derselben Stelle steht ein Pfeil zum Zurückholen.
3. Auf den Pfeil tippen.
4. Erwartet: Der alte Text steht wieder da. Danach das Fenster mit ✕ schließen. Automatisch geprüft in `bausteine-pruefseite`.

**P-147/7 – Vorschau am iPad hoch**
1. Am iPad im Hochformat, hell, mit eingeblendeter Seitenleiste ein gesperrtes Reiselogbuch öffnen.
2. Erwartet: Im Hinweis ‚gesperrt‘ steht ‚Entsperren‘ unter dem Text, und das x ist ganz zu sehen.
3. Mit dem Finger auf der Vorschau nach links wischen.
4. Erwartet: Die Vorschau rollt seitlich, kein Wort ragt über seine Zelle. Automatisch geprüft in `ablauf-zuletzt-geloescht`.

## 3.74.0 – 22.12.2026

Reiselogbuch 3.74.0 · AppDesign 5.17.0 (Designrichtlinie allgemein 5.17.0) · Designrichtlinie Reiselogbuch 3.74.0 · Zusammenarbeit allgemein 3.30.0

Vorschau, Teilen und PDF kommen jetzt aus AppDesign (Bau-Frage mit Ja, Prüflauf voll, Vorprüfungen voll, 22.12.2026, Sitzung AppDesign 0061, im Fenster – AppDesign `arbeit/0060 Entscheidungen
Vorarbeit.md`):

- **Ausgabe über die AD-Bean `quicklook` (AppDesign APD-149 Stufe 2):** Vorschau, HTML, PDF, die Meldung danach und die Erinnerung ans Backup arbeiten wie bisher, der eigene Code der App
  dafür entfällt. Die App gibt nur noch Inhalt und Dateinamen und zählt die Ausgaben. Das PDF bleibt quer.
- **Vorschau am iPhone im Querformat:** Wischst du ganz nach rechts, endet die Tabelle jetzt vor der Aussparung. Vorher lag ihr Rand darunter.
- **Abgleichbericht als PDF:** Geht das Drucken-Menü nicht auf (App vom Home-Bildschirm mit iOS 27), heißt die App danach wieder ‚Reiselogbuch‘. Vorher blieb der Name des Berichts als Titel stehen.
- **Prüfungen:** `ablauf-p120`, `ablauf-markierung-menues`, `ablauf-abgleich`, `regeln-ablauf` und `schnittstelle-regeln` (AppDesign APD-149/T-18 bis APD-149/T-22).
- **Fassung 5.16.1 → 5.17.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.17.0/`, `AD_NEEDED` = 5.17.0.

Testfälle P-146 (Schritt für Schritt, Zusammenarbeit allgemein 3.30.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Nur P-146/2 läuft in Safari.

**P-146/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.74.0 · erstellt am … · AppDesign 5.17.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-146/1 – Aus der Vorschau teilen**
1. Am iPad im Querformat, hell, ein Reiselogbuch öffnen, oben auf ‚Teilen‘ und dann auf ‚Vorschau‘ tippen.
2. Im Fenster ‚Vorschau‘ oben rechts auf ‚Teilen‘ tippen, ‚In Dateien sichern‘ wählen und sichern.
3. Erwartet: Die Meldung ‚Ausgabe V…‘ mit dem Dateinamen steht über der Vorschau, und ‚Teilen‘ in der Vorschau ist getönt.
4. Die Meldung mit ✕ schließen. Erwartet: Die Vorschau ist noch offen, und ‚Teilen‘ ist nicht mehr getönt. Automatisch geprüft in `ablauf-markierung-menues`.

**P-146/2 – PDF quer**
1. Am iPad im Querformat, hell, https://g811141a.github.io/ReiseLogBuch/ in **Safari** öffnen (in der App vom Home-Bildschirm öffnet iOS 27 das Drucken-Menü nicht). In Safari liegen eigene
   Daten: Ist die Liste leer, in ‚…‘ (Mehr) ‚Backup laden‘ wählen oder ein Reiselogbuch anlegen.
2. Ein Reiselogbuch öffnen, oben auf ‚Teilen‘ und dann auf ‚PDF‘ tippen. Das Drucken-Menü öffnet sich.
3. Erwartet: Die Seiten in der Druckvorschau sind quer, und die Tabelle passt in die Breite. Automatisch geprüft in `regeln-ablauf`.

**P-146/3 – Vorschau ganz nach rechts wischen**
1. Am iPhone im Querformat, hell, die Aussparung rechts, ein Reiselogbuch öffnen.
2. Oben auf ‚Teilen‘ und dann auf ‚Vorschau‘ tippen.
3. Die Tabelle ganz nach rechts wischen.
4. Erwartet: Der rechte Rand der Tabelle ist ganz zu sehen und liegt nicht unter der Aussparung. Automatisch geprüft in `regeln-ablauf`.

**P-146/4 – Abgleichbericht teilen**
1. Am iPad ein Backup erstellen und in iCloud Drive sichern.
2. Am iPhone im Hochformat, hell, in der Startliste ‚…‘ (Mehr) › ‚Backup laden‘ wählen, die Datei antippen und ‚Abgleichen‘ wählen.
3. In der Meldung auf ‚Abgleichbericht anzeigen‘ tippen. Steht die Zeile nicht da, hat der Abgleich nichts geändert: am iPad einen Tag ändern und bei 1 beginnen.
4. Im Fenster ‚Abgleichbericht‘ oben rechts auf ‚Teilen‘ tippen und das Teilen-Menü wieder schließen.
5. Erwartet: Die Meldung ‚Teilen-Menü abgebrochen‘ mit dem Dateinamen; ‚Teilen‘ bleibt getönt, bis du sie schließt. Automatisch geprüft in `ablauf-abgleich`.

## 3.73.1 – 22.12.2026

Reiselogbuch 3.73.1 · AppDesign 5.16.1 (Designrichtlinie allgemein 5.16.1) · Designrichtlinie Reiselogbuch 3.73.1 · Zusammenarbeit allgemein 3.29.0

Drei Korrekturen (Bau-Frage mit Ja, Prüflauf voll, Vorprüfungen voll, 22.12.2026, Sitzung AppDesign 0061, im Fenster – AppDesign `arbeit/0060 Entscheidungen Vorarbeit.md`):

- **RLB-138 – Betragsfeld verliert keine Ziffern mehr:** Hast du einen Betrag vorn oder in der Mitte geändert, sprang der Cursor beim Setzen des Tausenderpunkts ans Ende. Die nächste Ziffer ging verloren,
  und der falsche Betrag wurde ohne Meldung gespeichert (aus 234,00 mit 15 davor wurde 1.234,00 statt 15.234,00). Jetzt bleibt der Cursor an seiner Ziffer (`bindMoney`). Es betraf die Gesamtausgaben und den
  Preis des Quartiers. Löschst du die 1 von 1.000,00 und tippst 5, stehen jetzt auch 5.000,00 da. Durchgerutscht ist der Fehler, weil die Prüfungen das Feld immer zuerst leerten; das prüft jetzt
  `ablauf-preis-km` (AppDesign APD-142/T-41 bis T-45, `arbeit/APD-142 0061 Betragsfeld Testfall-Liste.md`).
- **RLB-139 – Gegangene Kilometer unter 1:** Aus 0,8 wurden 8 km und aus ,5 wurden 5 km, ohne Meldung gespeichert, weil die App jede führende 0 strich. Auch eine Ziffer vorn oder in der Mitte schnitt den Rest
  ab (aus 12,5 mit 3 davor wurde 31). Jetzt bleibt 0,8 stehen, und eine dritte Ziffer vor dem Komma nimmt das Feld nicht an. Selbst gefunden in der Vorarbeit zu Stufe 4 und ohne Frage behoben (Nutzer
  22.12.2026, Sitzung AppDesign 0061, im Fenster: selbst gefundene Fehler). Durchgerutscht, weil keine Prüfung eine Zahl unter 1 tippte; das prüft jetzt `ablauf-preis-km` (AppDesign APD-142/T-46 bis T-50).
- **Menü schließt auch ganz oben (iPhone quer):** Ist ‚Mehr‘ offen und tippst du ganz oben am Rand auf ‚Teilen‘, blieb das Menü offen. Jetzt schließt es, etwas tiefer getippt öffnet wie bisher das Teilen-Menü
  (AppDesign APD-118, Prüfung `ablauf-bausteine` APD-118/X-10 und X-11).
- **Fassung 5.16.0 → 5.16.1:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.16.1/`, `AD_NEEDED` = 5.16.1.

Bitte schau deine Beträge einmal durch, wenn du früher einen in der Mitte geändert hast, und die Tage mit weniger als 1 km: Falsch gespeicherte Werte kann die App nicht erkennen.

Testfälle P-145 (Schritt für Schritt, Zusammenarbeit allgemein 3.29.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-145/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.73.1 · erstellt am … · AppDesign 5.16.1‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-145/1 – Gesamtausgaben in der Mitte ändern**
1. Am iPad im Querformat, hell, ein Reiselogbuch öffnen und ganz nach unten zu ‚Gesamtausgaben‘ rollen. Den heutigen Betrag merken.
2. Das Feld leeren, 234 eintippen und daneben tippen. Es zeigt ‚234,00‘.
3. In das Feld tippen, dann noch einmal vor die 2, sodass der Cursor ganz vorn steht, und 15 tippen.
4. Erwartet: Im Feld steht ‚15.234,00‘, auch nachdem du daneben getippt hast. Danach den gemerkten Betrag wieder eintragen. Automatisch geprüft in `ablauf-preis-km`.

**P-145/2 – Preis des Quartiers in der Mitte ändern**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch mit Preis beim Quartier öffnen und einen Tag bearbeiten.
2. Das Feld ‚Preis‘ leeren, 1234 eintippen und in das Feld ‚Ort für Google Maps‘ tippen. Der Preis zeigt ‚1.234,00‘.
3. In den Preis tippen, den Cursor hinter die 2 setzen, einmal die Löschtaste drücken und 9 tippen.
4. Erwartet: Im Feld steht ‚1.934,00‘. Danach das Fenster mit ✕ schließen und die Änderung verwerfen. Automatisch geprüft in `ablauf-preis-km`.

**P-145/3 – Menü schließt ganz oben**
1. Am iPhone im Querformat, hell, ein Reiselogbuch öffnen und oben auf ‚…‘ (Mehr) tippen. Das Menü ist offen.
2. Auf ‚Teilen‘ daneben tippen, aber so weit oben am Bildschirmrand wie möglich.
3. Erwartet: Das Mehr-Menü geht zu. Triffst du etwas tiefer, öffnet sich dafür das Teilen-Menü; auch das ist richtig. Automatisch geprüft in `ablauf-bausteine`.

**P-145/4 – Bean-Katalog**
1. Am iPad im Querformat, hell, in Safari https://g811141a.github.io/AppDesign/katalog/ öffnen.
2. In der Liste links nach unten rollen und eine Bean antippen.
3. Erwartet: Die Bean erscheint rechts, und die Liste bleibt stehen, wo sie war.
4. Oben in der Liste auf ‚…‘ (Mehr) tippen.
5. Erwartet: Das Menü zeigt ‚Darstellung‘ und unten grau die Version mit ‚AppDesign 5.16.1‘. Automatisch geprüft in `bean-katalog`.

**P-145/5 – Weniger als 1 km**
1. Am iPhone im Hochformat, hell, ein Reiselogbuch mit ‚Gegangene Kilometer‘ öffnen und einen Tag bearbeiten. Den heutigen Wert merken.
2. Das Feld ‚Gegangene Kilometer‘ leeren und 0,8 tippen.
3. Oben auf das Häkchen tippen und denselben Tag noch einmal öffnen.
4. Erwartet: Im Feld steht ‚0,8‘. Danach den gemerkten Wert wieder eintragen und mit dem Häkchen sichern. Automatisch geprüft in `ablauf-preis-km`.

## 3.73.0 – 21.12.2026

Reiselogbuch 3.73.0 · AppDesign 5.16.0 (Designrichtlinie allgemein 5.16.0) · Designrichtlinie Reiselogbuch 3.73.0 · Zusammenarbeit allgemein 3.29.0

Nur die neue AppDesign-Fassung mit besseren Prüfwerkzeugen (AppDesign APD-173, APD-181; Bau-Frage mit Ja 21.12.2026, Sitzung AppDesign 0055, im Fenster – AppDesign
`arbeit/0055 Bau-Frage 5.16.0 mit V1.md`; dazu APD-161 und APD-176, Sitzung AppDesign 0056 – AppDesign `arbeit/0056 Bau-Frage 5.16.0 mit weiteren Themen.md`). Die App sieht aus wie vorher. Anders ist nur
das Rollen beim Wechsel zu einem hohen Textfeld:

- **Ein Schub statt zwei:** Wechselst du mit dem Pfeil über der Tastatur zu einem langen Text, der oben aus dem Bild gerollt ist, rollt das Fenster in einem Zug zur Cursorzeile (AppDesign APD-161, Fehler seit
  AppDesign 5.0.0). Durchgerutscht ist er, weil keine Prüfung den Wechsel zu einem Feld über dem oberen Rand zeigte; das prüft jetzt `ablauf-feld-rollen` (APD-161/T-1 bis T-10).

- **Fassung 5.15.0 → 5.16.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.16.0/`, `AD_NEEDED` = 5.16.0. `design.css` und `serviceworker.js` sind bis auf die
  Versionsstellen gleich, in `ui.js` ist nur die Korrektur zu APD-161 neu.

Testfälle P-144 (Schritt für Schritt, Zusammenarbeit allgemein 3.29.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-144/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.73.0 · erstellt am … · AppDesign 5.16.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-144/1 – Pfeil über der Tastatur am iPhone quer**
1. Am iPhone im Querformat, hell, ein Reiselogbuch öffnen und einen Tag bearbeiten.
2. Unter ‚Quartier‘ in das Feld ‚Ort für Google Maps‘ tippen. Die Tastatur erscheint.
3. Das Fenster mit dem Finger so weit schieben, dass das Feld ‚Quartier‘ darüber oben aus dem Bild ist.
4. Über der Tastatur den Pfeil nach oben (vorheriges Feld) antippen.
5. Erwartet: ‚Quartier‘ rollt in einem Zug ins Bild und ist nicht vom Fensterkopf verdeckt; nichts springt. Automatisch geprüft in `ablauf-feld-rollen`.

**P-144/2 – Pfeil zu einem langen Text**
1. Am iPhone im Hochformat, hell, einen Tag bearbeiten und in ‚Wie war was?‘ einen langen Text eintragen, etwa 25 Zeilen.
2. In das Feld ‚Quartier‘ tippen und das Fenster so schieben, dass der Anfang von ‚Wie war was?‘ oben aus dem Bild ist.
3. Über der Tastatur den Pfeil nach oben antippen, bis der Cursor in ‚Wie war was?‘ steht.
4. Erwartet: Das Fenster rollt höchstens einmal, und die letzte Zeile mit dem Cursor ist zu sehen; nichts springt hin und her. Danach das Fenster mit ✕ schließen und die Änderung verwerfen. Automatisch
   geprüft in `ablauf-feld-rollen`.

## 3.72.0 – 20.12.2026

Reiselogbuch 3.72.0 · AppDesign 5.15.0 (Designrichtlinie allgemein 5.15.0) · Designrichtlinie Reiselogbuch 3.72.0 · Zusammenarbeit allgemein 3.28.0

AppDesign APD-149 Stufe 1 (a+) mit RLB-137. Schnittstelle, Testfall-Liste, Wortlaut und Bau-Frage mit Ja, Prüflauf voll, Vorprüfungen voll (AppDesign APD-149/J-13, 19.12.2026,
Sitzung AppDesign 0052, im Fenster – AppDesign `arbeit/APD-149 0052 Stufe 1 Schnittstelle Testfall-Liste Bau-Frage.md`). Umgesetzt durch einen Hilfsagenten (Sitzung AppDesign
0052), Texte in der Hauptsitzung (Sitzung AppDesign 0053). Für dich sieht die App aus wie vorher; neu: Teilen bleibt blau, solange das Teilen-Menü offen ist, und bei offenem
Mehr-Menü genügt ein Tipp auf Teilen.

**RLB-137 und APD-149 Stufe 1 – Kopfzeilen, Menüs und Fenster über die AD-Beans `commands` und `presentation`** (AppDesign 5.15.0)

- **RLB-137 behoben (P-142/4):** Teilen › ‚HTML‘ bzw. ‚Teilen‘ legt das Teilen-Menü des Systems als laufende Aktion auf den Stapel (direkt im Antippen) – Teilen bleibt getönt,
  solange das Teilen-Menü und danach die Meldung ‚Ausgabe V…‘ offen sind (bis 3.71.0 nicht während des Teilen-Menüs; APD-149/S-22 hatte kein Teilen-Menü).
- **`index.html`:** Befehle `trip.add`, `trip.settings`, `trip.lock`, `trip.unlock`, `trip.delete`, `view.allDays`, `view.recordedDays`, `output.preview`, `output.html`,
  `output.pdf` (je mit Untertitel), `output.share`; Menüs Mehr, Teilen (mit grauer Zeile), Mehr der Seitenleiste (Einträge der Beans über `{ items }`, links bündig) und
  Kontextmenü bzw. Wischen an einem Reiselogbuch; Kopfzeilen der Hauptansicht, der gesperrten Seite, der Seitenleiste und der Vorschau über `commands.toolbar`; die Fenster
  Tag, Fazit, ‚Reiselogbuch einstellen‘ und ‚Vorschau‘ und die Sprechblasen der Smiley-Leiste über `presentation.present`; das Tag-Fenster blättert mit `replace`. `openMenu`,
  `openDialog`, `confirmPop`, `AD.inform`, `sourcehighlight`, `onDialogOpen`, `dlg.onclose` und `dlgDirty` kommen in `index.html` nicht mehr vor.
- **Neu: Durchlass in der Kopfzeile** – bei offenem Mehr-Menü schließt ein Tipp auf Teilen das Menü und öffnet das Menü von Teilen (bis 3.71.0 zwei Tipps; wie in der Vorführung
  des Katalogs, AppDesign APD-149/J-3).
- **Prüfungen:** `ablauf-markierung-menues` mit APD-149/T-1 bis APD-149/T-4, APD-149/T-6, APD-149/T-8, APD-149/T-9, APD-149/T-13, APD-149/T-14 (gegen 3.71.0 rot: 7 Fehler), `ablauf-abgleich` mit APD-149/T-5, `ablauf-fenster` mit
  APD-149/T-10 bis APD-149/T-12, `schnittstelle-regeln` mit APD-149/T-15 (gegen 3.71.0 rot: 8 alte Wege; Gegenprobe `schnittstelle:alte-wege` rot). Teilen-Menü nachgebildet (`navigator.share` offen bis
  ‚gesichert‘ bzw. ‚abgebrochen‘).
- AD-Bean: `commands` (neue Eigenschaften `subtitle`, `{ items }`, `toolbar` mit Gruppe, `title`, `prominent`, `id`, `align`), `presentation` (neue Eigenschaften `replace`,
  Standardfrage bei `dirty`, `returnValue`, `el`) – in AppDesign 5.15.0.

- **Fassung 5.14.0 → 5.15.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.15.0/`, `AD_NEEDED` = 5.15.0.

Testfälle P-143 (Schritt für Schritt, Zusammenarbeit allgemein 3.28.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-143/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.72.0 · erstellt am … · AppDesign 5.15.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-143/1 – Teilen bleibt blau, solange das Teilen-Menü offen ist (iPad, P-142/4 noch einmal)**
1. iPad quer; ein Reiselogbuch öffnen; oben auf Teilen und dann auf ‚HTML‘ tippen.
2. Erwartet: Das Menü ist zu, das Teilen-Menü des Systems ist offen, und Teilen ist blau hinterlegt, solange es offen ist.
3. Im Teilen-Menü ‚In Dateien sichern‘ wählen und sichern. Erwartet: Die Meldung ‚Ausgabe V…‘ erscheint; Teilen bleibt blau hinterlegt, solange die Meldung offen ist.
4. Die Meldung schließen. Erwartet: Teilen ist nicht mehr blau hinterlegt. Automatisch geprüft in `ablauf-markierung-menues` (APD-149/T-1).

**P-143/2 – Abgleichbericht › Teilen (iPhone)**
1. iPhone hoch; in der Startliste oben auf ‚…‘ (Mehr) und dann auf ‚Backup laden‘ tippen, ein Backup wählen und ‚Abgleichen‘ tippen.
2. ‚Abgleichbericht anzeigen‘ tippen, im Abgleichbericht auf Teilen tippen.
3. Erwartet: Das Teilen-Menü des Systems ist offen, Teilen im Abgleichbericht ist blau hinterlegt, solange es offen ist; nach dem Sichern bleibt es blau, solange die Meldung danach
   offen ist; nach dem Schließen der Meldung ist es nicht mehr blau hinterlegt. Automatisch geprüft in `ablauf-abgleich` (APD-149/T-5).

**P-143/3 – Mehr offen, ein Tipp auf Teilen genügt (iPad)**
1. iPad quer; ein Reiselogbuch öffnen; oben rechts auf ‚…‘ (Mehr) tippen.
2. Bei offenem Mehr-Menü einmal auf Teilen tippen.
3. Erwartet: Das Mehr-Menü ist zu und das Menü von Teilen (‚Vorschau‘, ‚HTML‘, ‚PDF …‘, ‚Teilen‘) ist offen – mit **einem** Tipp. Automatisch geprüft in
   `ablauf-markierung-menues` (APD-149/T-8).

**P-143/4 – Tag-Fenster blättern (iPad)**
1. iPad quer; ein Reiselogbuch öffnen und einen Tag antippen (das Fenster des Tages öffnet sich, die Zeile des Tages ist blau hinterlegt).
2. Oben im Fenster auf den Pfeil nach rechts (nächster Tag) tippen, dann auf den Pfeil nach links (Vortag).
3. Erwartet: Das Fenster bleibt stehen (kein Gleiten), Titel und Inhalt wechseln zum nächsten Tag bzw. zurück; blau hinterlegt ist jeweils die Zeile des gezeigten Tages – wie
   vorher. Automatisch geprüft in `ablauf-fenster` (APD-149/T-11).

**P-143/5 – Fenster ändern und x: es fragt (iPad)**
1. iPad quer; einen Tag antippen und im Fenster etwas am Programm ändern.
2. Oben links auf x tippen. Erwartet: Eine Sprechblase am x fragt ‚Die Änderungen in diesem Fenster gehen verloren.‘ mit ‚Änderungen verwerfen‘ und ‚Weiter bearbeiten‘.
3. ‚Weiter bearbeiten‘ tippen. Erwartet: Das Fenster bleibt offen mit der Änderung.
4. Noch einmal x und dann ‚Änderungen verwerfen‘ tippen. Erwartet: Das Fenster ist zu, der Tag steht da wie vor dem Öffnen. Automatisch geprüft in `ablauf-fenster` (APD-149/T-12).

## 3.71.0 – 19.12.2026

Reiselogbuch 3.71.0 · AppDesign 5.14.0 (Designrichtlinie allgemein 5.14.0) · Designrichtlinie Reiselogbuch 3.71.0 · Zusammenarbeit allgemein 3.27.0

AppDesign APD-149 Schritt 1 (ein Stapel für alles). Testfall-Liste, Wortlaut und Bau-Frage mit Ja, Vorprüfungen b knapp (19.12.2026, Sitzung AppDesign 0049, im Fenster –
AppDesign `arbeit/APD-149 0049 Testfall-Liste Wortlaut Bau-Frage.md`). Umgesetzt durch einen Hilfsagenten (Sitzung AppDesign 0049). Für dich sieht die App aus wie vorher.

**APD-149 Schritt 1 – Menüs, Fenster, Sprechblasen und Meldungen über die AD-Bean `presentation`** (AppDesign 5.14.0)

- **`index.html`:** `outputSource` tönt und gibt nicht mehr von Hand frei (bis 3.70.0 `AD.sourcehighlight.hold`/`release`, bis `#msg` schließt); es nennt nur die Quelle, die
  Meldung zur Ausgabe bekommt sie mit `AD.inform(…, { sourceItem })`. P-122/F-1 und P-124/F-2 bleiben behoben (Prüfungen grün).
- **Neu richtig:** baut die App bei offenem Mehr-Menü neu auf, trägt die neue Schaltfläche `aria-expanded="true"` (AppDesign APD-150). Beim Backup laden bleibt die Schaltfläche
  während der Abfrage getönt (bis 3.70.0 ging die Tönung dort verloren).
- **Prüfungen:** `ablauf-markierung-menues` mit APD-149/S-20 (Neuaufbau bei offenem Menü: iPad quer Seitenleiste und Kopfzeile, iPad hoch, iPhone hoch), S-21 (Fenster ‚Reiselogbuch
  einstellen‘ und ‚Vorschau‘ aus dem Menü, schließen mit x, Escape und Häkchen) und APD-149/S-22 (Meldung zur Ausgabe: Teilen › HTML und Vorschau › Teilen, kein Tönen von Hand in
  `index.html`); `ablauf-smiley-leiste` mit APD-149/S-23 (Sprechblase aus dem Fenster, Abbrechen und Escape). Vorprüfung: S-20 gegen 3.70.0 rot in Chromium.
- AD-Bean: `presentation` (neue Eigenschaft), `alert` (neue Option `sourceItem`) – in AppDesign 5.14.0.

- **Fassung 5.13.0 → 5.14.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.14.0/`, `AD_NEEDED` = 5.14.0.

**Hinweis zu 3.70.0, Testfall P-141/1:** die Erwartung ‚das Menü bleibt offen‘ war falsch formuliert. Eine Wahl im Untermenü ‚Darstellung‘ schließt das Menü – wie vorher und wie
bei Apple (`UIMenuElement.Attributes` ohne `keepsMenuPresented`); offen bleibt es nur beim Schalter ‚Glas‘ (P-141/2). Rückmeldung P-141 (Sitzung AppDesign 0048).

- AD-Bean: keine, weil nur ein Hinweis zum CHANGELOG 3.70.0.

Testfälle P-142 (Schritt für Schritt, Zusammenarbeit allgemein 3.27.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-142/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.71.0 · erstellt am … · AppDesign 5.14.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-142/1 – Mehr-Menü der Seitenleiste (iPad)**
1. iPad quer; in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: Das Menü wächst aus der Schaltfläche, ‚…‘ ist blau hinterlegt; der Rest der Seite reagiert nicht.
3. Neben das Menü tippen. Erwartet: Das Menü schrumpft zur Schaltfläche zurück und ist zu, ‚…‘ ist nicht mehr blau hinterlegt. Automatisch geprüft in `ablauf-markierung-menues`
   (APD-149/S-20) und `hig`.

**P-142/2 – Fenster aus dem Menü (iPad und iPhone)**
1. Ein Reiselogbuch öffnen; oben rechts auf ‚…‘ (Mehr) und dann auf ‚Reiselogbuch einstellen‘ tippen.
2. Erwartet auf beiden Geräten: Das Menü ist zu, das Fenster ist offen, ‚…‘ bleibt blau hinterlegt, solange das Fenster offen ist.
3. Das Fenster mit x schließen. Erwartet: ‚…‘ ist nicht mehr blau hinterlegt. Automatisch geprüft in `ablauf-markierung-menues` (APD-149/S-21).

**P-142/3 – Kontextmenü an einem Reiselogbuch (iPad)**
1. iPad quer; in der Seitenleiste lange auf ein Reiselogbuch drücken und loslassen.
2. Erwartet: Das Kontextmenü steht neben der Kachel, die Kachel ist hervorgehoben; nach dem Loslassen bleibt das Menü an seinem Platz neben der Kachel.
3. Neben das Menü tippen. Erwartet: Menü zu, die Kachel sieht wieder aus wie vorher. Automatisch geprüft in `ablauf-seitenleiste-kontextmenue`.

**P-142/4 – Meldung nach dem Teilen (iPad)**
1. Ein Reiselogbuch öffnen; oben auf Teilen und dann auf ‚HTML‘ tippen; im Teilen-Menü ‚In Dateien sichern‘ wählen und sichern.
2. Erwartet: Die Meldung ‚Ausgabe V…‘ erscheint; die Schaltfläche Teilen bleibt blau hinterlegt, solange die Meldung offen ist.
3. Die Meldung schließen. Erwartet: Teilen ist nicht mehr blau hinterlegt. Automatisch geprüft in `ablauf-markierung-menues` (APD-149/S-22).

**P-142/5 – Messmodus über die Versionszeile (iPhone)**
1. In der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
2. Lange auf die graue Zeile ‚Reiselogbuch · Version 3.71.0 …‘ drücken.
3. Erwartet: Das Menü bleibt offen, an der Stelle steht ‚Messung starten‘. Menü schließen, ohne die Messung zu starten. Automatisch geprüft in `ablauf-bausteine`.

## 3.70.0 – 18.12.2026

Reiselogbuch 3.70.0 · AppDesign 5.13.0 (Designrichtlinie allgemein 5.13.0) · Designrichtlinie Reiselogbuch 3.70.0 · Zusammenarbeit allgemein 3.27.0

AppDesign APD-135 Schritt 4 (Darstellung und Auswahl-Kapsel als AD-Beans) mit RLB-136. Wortlaut freigegeben und Bau-Frage mit Ja, Vorprüfungen a voll (18.12.2026, Sitzung
AppDesign 0045, im Fenster – AppDesign `arbeit/APD-135 0045 Bau-Frage.md`); Nachtrag zum Wortlaut mit dieser `CLAUDE.md` 3.13.0 freigegeben (18.12.2026, Sitzung AppDesign 0047,
im Fenster). Umgesetzt durch einen Hilfsagenten (Sitzung AppDesign 0046). Für dich sieht die App aus wie vorher.

**APD-135 Schritt 4 – Darstellung und Auswahl-Kapsel über die AD-Beans `appearance` und `segmentedcontrol`** (AppDesign 5.13.0)

- **`index.html`:** 7 Aufrufe umgestellt – `AD.appearance.menuItem()` statt `AD.appearanceMenuItem()`; Reisemittel, Wetter und Smileys mit `AD.segmentedcontrol.html(…)` statt
  `AD.capHtml`, die Zeile Reisemittel mit `{ row: true }` statt `AD.scrollRowHtml`, zweimal `AD.segmentedcontrol.refresh(…)` statt `AD.mountCap`. Die Smiley-Leiste findet ihre
  Rollfläche über die id `<id der Leiste>Strip` (die Klassen gehören der Bean). Neu `AD.appearance.on('change', render)` – bis 3.69.1 rief ui.js `render()` selbst. Eine CSS-Zeile:
  `:root.ad-appearance-dark #app .lockinfo` statt `:root[data-theme="dark"] …`.
- **Prüfungen:** `ablauf-glas`, `ablauf-kapsel-pfeile`, `ablauf-reisemittel-zeile`, `ablauf-suche-tabelle`, `ablauf-gesamt`, `ablauf-preis-km` auf die neuen Klassen bzw. die Klasse
  `ad-appearance-dark` umgestellt (`ablauf-gesamt` und `ablauf-preis-km` lasen noch `dataset.theme` – Fund durch APD-135/T-45); `ablauf-kapsel-pfeile` meldet eine fehlende
  Rollfläche, statt abzubrechen. Vorprüfung: gegen 3.69.1 rot (`ablauf-suche-tabelle`, `ablauf-reisemittel-zeile`, `ablauf-glas`, `ablauf-kapsel-pfeile`, `start-regeln`,
  `schnittstelle-regeln`), danach grün in Chromium und WebKit. Testfälle APD-135/T-33 bis T-46 im CHANGELOG von AppDesign 5.13.0.
- **`CLAUDE.md` 3.13.0:** Schnittstelle zu ui.js nur noch `onDialogOpen()`; Darstellung und Glas über die AD-Bean `appearance`.
- AD-Bean: `appearance` (neu), `segmentedcontrol` (neu) – beide in AppDesign 5.13.0.

**RLB-136 – Gegenprobe `bedienung:esc` prüft wieder etwas**

- `tests/ablauf-bedienung.mjs`: nach dem Esc im Mehr-Menü `#mainMore` prüft die Prüfung, ob das Menü zu ist, sonst meldet sie ‚R-4.7 Esc schließt das Menü nicht‘ und schließt es
  über die Ebene (bis 3.69.1 lief die Gegenprobe in einen Timeout, ohne R-4.7 zu erreichen).
- Testfälle: RLB-136/T-1 Gegenprobe `bedienung:esc` rot in Chromium und WebKit mit ‚R-4.7 Esc schließt das Menü nicht‘ · RLB-136/T-2 ohne Fehler `ablauf-bedienung` grün (iPad quer,
  iPad hoch, iPhone hoch) · RLB-136/T-3 die ganze Gegenprobe `bedienung` ohne Prüfung, die nichts prüft (Vorprüfung: 44 von 44 rot mit passender Meldung).
- AD-Bean: keine, weil nur eine Prüfung der App.

- **Fassung 5.12.1 → 5.13.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.13.0/`, `AD_NEEDED` = 5.13.0.

Testfälle P-141 (Schritt für Schritt, Zusammenarbeit allgemein 3.27.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-141/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.70.0 · erstellt am … · AppDesign 5.13.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-141/1 – Darstellung umschalten (iPad)**
1. iPad quer; in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) und dann auf ‚Darstellung‘ tippen.
2. Nacheinander ‚Dunkel‘, ‚Hell‘ und ‚Automatisch‘ antippen. Erwartet: Die App wechselt jedes Mal sofort in die gewählte Darstellung und sieht aus wie vorher; das Häkchen steht
   beim gewählten Eintrag, das Menü bleibt offen; bei ‚Automatisch‘ folgt die App wieder der Einstellung des iPads. Automatisch geprüft in `hig` (R-1.2) und im Bean-Katalog
   (APD-135/T-34, T-35).

**P-141/2 – Glas aus und ein (iPhone)**
1. iPhone hoch; in der Startliste oben auf ‚…‘ (Mehr) und dann auf ‚Darstellung‘ tippen.
2. Den Schalter ‚Glas‘ ausschalten. Erwartet: Das Menü bleibt offen und ist jetzt deckend (kein durchscheinender Hintergrund).
3. Den Schalter wieder einschalten. Erwartet: Das Menü ist wieder aus Glas (leicht durchscheinend) – wie vorher. Automatisch geprüft in `ablauf-glas`.

**P-141/3 – Eine Kapsel wischen (iPhone)**
1. iPhone hoch; ein Reiselogbuch öffnen, oben auf ‚…‘ (Mehr) und dann auf ‚Reiselogbuch einstellen‘ tippen.
2. In der Kapsel ‚Reisemittel‘ nach links wischen, bis zum Ende, und wieder zurück. Erwartet: Am Rand, wo es weitergeht, ein Verlauf und ein kleiner Pfeil; am jeweiligen Ende
   verschwinden beide; ein Eintrag lässt sich antippen und ist dann markiert – es sieht aus wie vorher. Das Fenster ohne Änderung schließen. Automatisch geprüft in
   `ablauf-kapsel-pfeile`.

## 3.69.1 – 17.12.2026

Reiselogbuch 3.69.1 · AppDesign 5.12.1 (Designrichtlinie allgemein 5.12.1) · Designrichtlinie Reiselogbuch 3.69.1 · Zusammenarbeit allgemein 3.27.0

Korrekturversion nach der Rückmeldung P-139/1 (17.12.2026): Möglichkeit a, Vorprüfung b und Bau-Frage mit Ja beantwortet (Sitzung AppDesign 0042, im Fenster – AppDesign
`arbeit/P-139 0042 Korrektur gewählte Kachel.md`).

**P-139/1 – gewählte Kachel behält mit offenem Kontextmenü ihre Farben** (AppDesign 5.12.1, R-7.1)

- In der App ändert sich nur die Fassung: `design.css` von AppDesign 5.12.1 hält den kleinen Text der blauen Kachel weiß (85 %), auch während ihr Kontextmenü offen ist – bis 3.69.0
  wurde er grau und war auf Blau unlesbar (schon in 3.68.0 so).
- **Prüfung:** `ablauf-beruehren` P-139/F-1 bis P-139/F-3 (iPad quer hell und dunkel): die gewählte Kachel lange drücken – mit offenem Kontextmenü Hintergrund, Titel und kleiner Text wie
  vorher; nach dem Schließen wie vorher. Gegen 3.69.0 rot (Vorprüfung b in Chromium: kleiner Text `rgb(110, 110, 115)` bzw. dunkel `rgb(152, 152, 157)` statt `rgba(255, 255, 255, 0.85)`).
- AD-Bean: keine (eine Farbregel der Seitenleiste in AppDesign).

**Dazu aus Sitzung AppDesign 0043** (Bau-Frage 3 mit Ja, Vorprüfungen a voll, 17.12.2026, im Fenster – AppDesign `arbeit/APD-147 0043 Bau-Frage 3.md`) – nur Prüfungen,
die App selbst ändert sich dadurch nicht:

- **APD-147/M-3 (AppDesign 5.12.1):** die gemeinsamen Prüfbausteine warten auf den Zustand statt fester Zeiten (`ruhe()`, `ruhig`, Drehen, sicherer Rand) – die Prüfungen der App
  laufen damit kürzer, Einzelheiten und Testfälle APD-147/T-29 bis T-34 im CHANGELOG von AppDesign 5.12.1.
- **APD-135/B-3.3 Möglichkeit b:** in `tests/regeln-ablauf.mjs`, `tests/ablauf-beruehren.mjs` und `tests/kontextmenue-regeln.mjs` sind 24 Aufrufe an 17 Stellen gestrichen, die
  ein Katalog- oder Prüfseiten-Nachweis von AppDesign mit Gegenprobe schon belegt (an jeder Stelle ein Kommentar ‚abgedeckt durch …‘; in jeder Stelle bleibt mindestens eine
  Ansicht). Dauer in Chromium: 229 s → 165 s, 130 s → 90 s, 183 s → 158 s. Nachweis-Tabelle alt → neu und Testfälle APD-135/T-14, T-17 bis T-27 im CHANGELOG von AppDesign 5.12.1.
- AD-Bean: keine (nur Prüfungen).

- **Fassung 5.12.0 → 5.12.1:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.12.1/`, `AD_NEEDED` = 5.12.1.

Testfälle P-140 (Schritt für Schritt, Zusammenarbeit allgemein 3.27.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-140/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.69.1 · erstellt am … · AppDesign 5.12.1‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-140/1 – Gewählte Kachel mit Kontextmenü (iPad)**
1. iPad quer, hell; in der Seitenleiste ‚Reiselogbücher‘ ein Reiselogbuch antippen, so dass seine Kachel blau ist.
2. Diese blaue Kachel gedrückt halten, bis ihr Kontextmenü offen ist. Erwartet: Titel und kleiner Text der Kachel bleiben weiß und gut lesbar, die Kachel bleibt blau.
3. Das Menü schließen (daneben tippen). Erwartet: Die Kachel sieht aus wie vorher. Dasselbe in dunkel. Automatisch geprüft in `ablauf-beruehren` (P-139/F-1 bis P-139/F-3).

## 3.69.0 – 13.12.2026

Reiselogbuch 3.69.0 · AppDesign 5.12.0 (Designrichtlinie allgemein 5.12.0) · Designrichtlinie Reiselogbuch 3.69.0 · Zusammenarbeit allgemein 3.26.0

**APD-135/B-3.3 Schritt 3 – langes Drücken über die AD-Bean `longpress`** (AppDesign APD-135; Möglichkeit c, Zuschnitt c1 und Wortlaut freigegeben 12.12.2026, Bau-Frage mit Ja
beantwortet 13.12.2026, Sitzung AppDesign 0041, im Fenster; gebaut mit einem Hilfsagenten – AppDesign `arbeit/APD-135 0041 Stand Hilfsagenten.md`).

- **`index.html`:** die 3 Aufrufe von `AD.onLongPress` (2 Kacheln, Smiley-Leiste mit `minimumPressDuration: 1000`) nutzen `AD.createLongpress(…)` mit `.on('longpress')` und `.on('tap')`.
  Das Verhalten bleibt wie in 3.68.0.
- **Prüfungen:** `ablauf-beruehren` nutzt die Klasse `.lift-layer` (vorher `.schwebt`).
- AD-Bean: `longpress` (neu), dazu `highlight` und `liveregion` in AppDesign.

**APD-168, APD-169 – Prüfungen** (AppDesign APD-168, APD-169)

- `ablauf-drehen-iphone`: zweite Durchgänge mit 100 ms Zwischenphase für Startliste, Reiselogbuch und Blatt (APD-168/T-2, T-6); Gegenprobe `fenster:APD-168/T-2` rot.
- `ablauf-abspielen`: APD-169/T-7 spielt die Messung am iPhone quer (13.12.2026) nach – Verzug, sichtbare Höhe und Verschiebung wie gemessen, Kopfzeile danach bei 0.
- `ablauf-abspielen` APD-169/T-7: Verzug Fokus → Tastatur jetzt ± 60 ms statt ± 30 ms (3. Start des Prüflaufs, Ursache AppDesign `arbeit/APD-169 0042 Ursache Prüflauf.md`,
  Möglichkeit b im Fenster gewählt 17.12.2026, Sitzung AppDesign 0042): Nach dem Fokus ist der Hauptthread 30–50 ms beschäftigt, ein Zeitgeber von 100 ms feuerte erst
  nach 137–148 ms – APD-169/T-7 wackelte an der Grenze (126–142 ms, erlaubt 131). Allein je 3 × grün in Chromium und WebKit, unter Last 2 × grün in WebKit; Gegenprobe
  `aufVerzug` 0 (Tastatur im nächsten Bild, 28 ms) und 250 (270–277 ms) rot in beiden Browsern.
- `ablauf-feld-rollen` APD-115/M-5 (nach dem 1. roten Prüflauf, Ursache AppDesign `arbeit/APD-115 0042 Ursache Prüflauf.md`, Möglichkeit a im Fenster gewählt 13.12.2026, Sitzung
  AppDesign 0042): Mit der gemessenen Tastatur quer (292 px) passen Fokus-Schatten (25 px), Cursorzeile und halbe Zeile nicht über die Tastatur (58 px sichtbar). Dann gilt die
  Rangfolge von `ui.js` seit 5.0.0 (APD-151): Die Cursorzeile steht ganz über der Tastatur und oben unter dem Schatten, die halbe Zeile darf darunter reichen (ℹ-Meldung).
  Die App ist unverändert, 3.68.0 zeigt mit 292 px dieselben Zahlen. Gegenprobe `PRUEF_M5=unten` bzw. `oben` rot in Chromium und WebKit.
- AD-Bean: keine (Prüfungen).

- **Fassung 5.11.0 → 5.12.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.12.0/`, `AD_NEEDED` = 5.12.0.

Testfälle P-139 (Schritt für Schritt, Zusammenarbeit allgemein 3.26.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Am Gerät soll alles so bleiben wie in 3.68.0 – nur das Fenster rückt beim Drehen nicht mehr.

**P-139/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.69.0 · erstellt am … · AppDesign 5.12.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in
   `version-regeln`.

**P-139/1 – Berühren und langes Drücken einer Kachel (iPad)**
1. iPad quer, hell; Seitenleiste ‚Reiselogbücher‘ mit mindestens einem Reiselogbuch.
2. Eine Kachel kurz berühren und loslassen. Erwartet: Die Kachel wird beim Berühren grau, das Reiselogbuch öffnet sich.
3. Eine Kachel gedrückt halten. Erwartet: Sie hebt sich an, nach etwa 0,6 s öffnet sich ihr Kontextmenü.
4. Auf ‚…‘ (Mehr) oben drücken, den Finger zur Seite wegziehen und loslassen. Erwartet: Es öffnet sich nichts. Automatisch geprüft in `bean-katalog` (APD-135/T-2 bis T-7) und
   `ablauf-beruehren`.

**P-139/2 – Smiley entfernen (iPhone)**
1. iPhone hochkant, hell; einen Tag öffnen, im Fenster des Tages die Smiley-Leiste.
2. Einen Smiley gedrückt halten. Erwartet: Er hebt sich auf einem hellen Kreis über die Leiste, nach etwa 1 s fragt die App, ob er entfernt werden soll.
3. Die Frage abbrechen, dann einen Smiley gedrückt halten und den Finger seitlich wegziehen. Erwartet: Er senkt sich wieder, keine Frage. Automatisch geprüft in `ablauf-smiley-leiste`.

**P-139/3 – Drehen mit offenem Fenster (iPhone, App vom Home-Bildschirm)**
1. iPhone hochkant; einen Tag öffnen (Fenster des Tages offen, keine Tastatur).
2. iPhone quer drehen, dann wieder hochkant.
3. Erwartet: Der Kopf des Fensters steht nach dem Zurückdrehen oben und rückt dabei nicht sichtbar nach unten und zurück. Automatisch geprüft in `ablauf-drehen-iphone`
   (APD-129/M-12, APD-168/T-2).

**P-139/4 – Feld bei offener Tastatur (iPhone quer)**
1. iPhone quer; einen Tag öffnen.
2. Ins Feld ‚Ort‘ tippen. Erwartet: Die Tastatur erscheint, das Feld ‚Ort‘ steht ganz sichtbar über der Tastatur, sein oberer Rand ist nicht abgeschnitten.
3. Die Tastatur schließen und dasselbe mit ‚Programm‘. Erwartet: ebenso. Automatisch geprüft in `ablauf-fenster` (APD-151/M-8) und `ablauf-abspielen` (APD-169/T-7).

## 3.68.0 – 12.12.2026

Reiselogbuch 3.68.0 · AppDesign 5.11.0 (Designrichtlinie allgemein 5.11.0) · Designrichtlinie Reiselogbuch 3.68.0 · Zusammenarbeit allgemein 3.26.0

**APD-142 Schritt 4 mit APD-148 – Speichern und Backup über die AD-Beans `storage` und `backup`** (AppDesign APD-142, APD-148; Möglichkeit a APD-142/J-10, Wortlaut
APD-142/J-11 und Bau-Frage mit Ja beantwortet 12.12.2026, Sitzung AppDesign 0040, im Fenster; gebaut in Sitzung AppDesign 0040 mit einem Hilfsagenten – AppDesign
`arbeit/APD-142 0040 Stand Hilfsagenten.md`).

- **`index.html`:** Laden und Speichern (`load`, `localStorage`, `lastSnap`, Meldung ‚Speichern fehlgeschlagen‘), der dauerhafte Speicher (`storagePersistent`), Backup erstellen
  (`saveBackup`, `backupFile`), die Erinnerung (`showBackupReminder`), das Laden (`<input id="importFile">`, Abgleichen oder Ersetzen, Werte je Gerät) und die Zeitstempel
  für ‚Änderungen verwerfen‘ (`SYNC_STAMPS`) sind entfernt. Die App legt `store = AD.createStorage({ key: 'reiselogbuch.v1', formerKeys: ['reisetagebuch.v1'], normalize,
  sync, title: 'das Reiselogbuch' })` und `backup = AD.createBackup({ app: 'Reiselogbuch', sync, list: 'trips', perDevice: ['lastTrip'] })` an; `const db = store.data`,
  `save()` ruft nur noch `store.save()`. Nach den Ereignissen der Bean baut die App nur ihre Ansicht neu: `change` → Liste bzw. Startliste, `load` → ‚Abgleichen‘ bleibt in der
  Ansicht, ‚Ersetzen‘ beginnt wie beim Start. ‚Änderungen verwerfen‘ nutzt `sync.stamps` und `sync.restoreStamps`. Das Verhalten bleibt wie in 3.67.0.
- **Prüfungen:** APD-142/T-27 und T-32 in `backup-regeln.mjs` (‚Letztes Backup‘ bleibt beim Laden, Speicher voll); APD-142/T-28 in `backup-regeln.mjs` (Ansicht nach
  ‚Abgleichen‘ bzw. ‚Ersetzen‘); APD-142/T-33 und T-34 in `start-regeln.mjs` (erster Start mit dem alten Schlüssel `reisetagebuch.v1`, dauerhafter Speicher genau einmal).
  Gegen den alten Stand waren APD-142/T-27, T-28, T-33 und T-34 grün (das Verhalten gab es, die Prüfung hält es fest). Prüfungen, die innere Namen der App nutzten, rufen jetzt
  die Schnittstelle (`sync.merge`, `AD.backupFileOf('Reiselogbuch', db)`, `store.replace`).
- **Fassung 5.10.0 → 5.11.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.11.0/`, `AD_NEEDED` = 5.11.0.
- **`CLAUDE.md` 3.12.0:** ‚Bedienung im Code‘ nennt die AD-Beans `storage` und `backup`; die Schnittstelle zu ui.js ist nur noch `render()` und `onDialogOpen()`
  (Wortlaut freigegeben 12.12.2026, Sitzung AppDesign 0040, im Fenster).
- AD-Bean: `storage` (neu), `backup` (neu).

Testfälle P-138 (Schritt für Schritt, Zusammenarbeit allgemein 3.26.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Am Gerät soll alles so bleiben wie in 3.67.0 – Speichern und Backup macht jetzt AppDesign. Reihenfolge einhalten: P-138/2
braucht ein iPad, auf dem heute noch kein Backup erstellt wurde, P-138/3 das Backup aus P-138/1.

**P-138/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.68.0 · erstellt am … · AppDesign 5.11.0‘, darunter ‚Die Daten bleiben in Safari gespeichert, solange
   das Reiselogbuch auf dem Home-Bildschirm nicht entfernt wird.‘, und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln`,
   `ablauf-markierung-menues` und `ablauf-seitenleiste-kontextmenue`.

**P-138/1 – Backup über die Kachel sichern (iPhone)**
1. iPhone hochkant, hell; in der Startliste steht unten die gelbe Kachel mit ‚Letztes Backup erstellt am …‘ bzw. ‚Noch kein Backup erstellt.‘ und ‚Backup erstellen‘.
2. ‚Backup erstellen‘ antippen. Erwartet: das Teilen-Menü öffnet sich.
3. ‚In Dateien sichern‘ wählen, iCloud Drive als Ort, ‚Sichern‘. Erwartet: kleines Fenster ‚Backup‘ mit ‚✅ Teilen-Menü abgeschlossen für‘, darunter allein in einer Zeile der
   Dateiname ‚Ω Backup Reiselogbuch JJJJ.MM.TT hh.mm.json‘ und grau ‚Wenn du ‚In Dateien sichern‘ gewählt hast, liegt die Datei im gewählten Ordner.‘
4. ‚OK‘ antippen. Erwartet: die gelbe Kachel ist weg, ohne dass die Liste springt.
5. Oben auf ‚…‘ (Mehr) tippen. Erwartet: unter ‚Backup erstellen‘ grau ‚Letztes Backup erstellt am <heute> um <jetzt>‘. Automatisch geprüft in `backup-regeln` und
   `ablauf-backup-kachel`.

**P-138/2 – Erinnerung nach einem PDF, Backup aus der Erinnerung (iPad)**
1. iPad quer, hell; auf diesem iPad wurde heute noch kein Backup erstellt (unten in der Seitenleiste steht die gelbe Kachel). Ein Reiselogbuch ist geöffnet.
2. Oben das PDF des Reiselogbuchs ausgeben und das Drucken-Menü schließen. Erwartet: Fenster ‚Ausgabe V…‘ mit ‚✅ Drucken-Menü geöffnet für‘ und dem Dateinamen, darunter
   ein Kasten ‚💾 Denk daran, auch ein Backup zu erstellen.‘ mit ‚Letztes Backup …‘ und der Schaltfläche ‚Backup erstellen‘.
3. Im Kasten ‚Backup erstellen‘ antippen, ‚In Dateien sichern‘, iCloud Drive, ‚Sichern‘. Erwartet: im Kasten steht jetzt statt der Erinnerung ‚✅ Teilen-Menü abgeschlossen für‘
   mit dem Dateinamen, das Fenster bleibt offen.
4. Das Fenster schließen. Erwartet: die gelbe Kachel unten in der Seitenleiste ist weg. Automatisch geprüft in `ablauf-p120`.

**P-138/3 – Backup des iPhones am iPad abgleichen (iPad)**
1. iPad quer, hell; in der Seitenleiste oben auf ‚…‘ (Mehr) tippen, ‚Backup laden‘.
2. In iCloud Drive die Datei aus P-138/1 wählen. Erwartet: Sprechblase an ‚…‘ mit grau ‚Backup vom <Datum> um <Uhrzeit> (iPhone) mit … Reiselogbüchern.‘ und ob es neuer
   oder älter ist; darunter die Kachel ‚Abgleichen‘ (blau) und die Kachel ‚Ersetzen‘ (rote Schrift), unten ‚Abbrechen‘.
3. ‚Abgleichen‘ antippen. Erwartet: das Reiselogbuch bleibt geöffnet, die Seitenleiste bleibt stehen; Fenster ‚Abgleichen‘ mit ‚✅ Abgeglichen mit dem Backup vom iPhone (…)‘
   und – je nach Stand – ‚Alles war schon auf dem gleichen Stand.‘ oder dem Hinweis auf den Abgleichbericht.
4. Das Fenster schließen; oben auf ‚…‘ (Mehr) tippen. Erwartet: unter ‚Backup erstellen‘ steht weiter das Backup dieses iPads aus P-138/2 (das Laden zählt nicht als
   Backup). Automatisch geprüft in `backup-regeln` (APD-142/T-27, APD-142/T-28) und `ablauf-abgleich-ui`.

## 3.67.0 – 11.12.2026

Reiselogbuch 3.67.0 · AppDesign 5.10.0 (Designrichtlinie allgemein 5.10.0) · Designrichtlinie Reiselogbuch 3.67.0 · Zusammenarbeit allgemein 3.26.0

**APD-142 Schritt 3 – Lage der Liste über die AD-Bean `scrollanchor`** (AppDesign APD-142; Möglichkeit a APD-142/J-8, Wortlaut APD-142/J-9 und Bau-Frage mit Ja
beantwortet 11.12.2026, Sitzung AppDesign 0038, im Fenster; gebaut in Sitzung AppDesign 0039 mit einem Hilfsagenten – AppDesign `arbeit/APD-142 0039 Stand Hilfsagenten.md`).

- **`index.html`:** Der eigene Block für die Lage der Liste der Seitenleiste (`sideTop`, `sideHold`, `keepSideScroll`, `sideRestore` mit `ResizeObserver`) und die eigene
  Erkennung des Drehens im `resize`-Hörer sind entfernt. Die App legt `sideListAnchor = AD.createScrollanchor('#side .side-list', { insetBottom: '.side-foot .bhint' })` an:
  `hold(render)` an 4 Stellen (Einstellen abgebrochen, anderes Reiselogbuch gelöscht, in ‚Zuletzt gelöscht‘ wiederhergestellt bzw. endgültig gelöscht), `reset()` an 5 Stellen
  (Suche ein/aus, Eingabe in der Suche, ‚Zuletzt gelöscht‘ hin und zurück), `restore()` nach jedem Aufbau. Das Verhalten bleibt wie in 3.66.0.
- **`tests/hig.mjs`:** Die Gegenprobe `drehen:springt` (APD-154/T-11) kommt jetzt aus AppDesign (`rotateCountercheck`, Stelle in der Bean); `SPRUNG` und das Umleiten von
  `index.html` sind entfernt.
- **Fassung 5.8.0 → 5.10.0:** `index.html`, `sw.js` und alle Prüfdateien laden `../AppDesign/fassung/5.10.0/`, `AD_NEEDED` = 5.10.0.
- AD-Bean: `scrollanchor` (neu).

**APD-170 – Sitzungen und Token** (AppDesign APD-170/J-2 bis J-5, Nutzer 11.12.2026, Sitzung AppDesign 0038, im Fenster): `PROMPT.md` und `README.md` nennen Zusammenarbeit
allgemein 3.26.0. Die App ändert sich nicht. AD-Bean: keine, weil nur Zusammenarbeit und Werkzeuge.

Testfälle P-137 (Schritt für Schritt, Zusammenarbeit allgemein 3.26.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Am Gerät soll alles so bleiben wie in 3.66.0 – die Liste wird jetzt von AppDesign gehalten.

**P-137/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.67.0 · erstellt am … · AppDesign 5.10.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln` und `ablauf-markierung-menues`.

**P-137/1 – Liste der Reiselogbücher: quer rollen, hoch, wieder quer (iPad)**
1. iPad quer, hell; die Seitenleiste ‚Reiselogbücher‘ ist eingeblendet und hat so viele Einträge, dass sie quer rollt.
2. Die Liste etwas nach unten rollen; merken, welches Reiselogbuch jetzt ganz oben steht.
3. Das iPad hochkant drehen. Erwartet: oben steht dasselbe Reiselogbuch, oder – wenn die Liste dafür zu kurz ist – das vorige oberste Reiselogbuch ist sichtbar
   (passen alle, beginnt die Liste oben).
4. Das iPad wieder quer drehen. Erwartet: oben steht wieder dasselbe Reiselogbuch wie in Schritt 2.
5. Schritte 3 und 4 noch einmal. Erwartet: wie in Schritt 3 und 4. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-129/T-1, T-2, T-3, mit dem Modell `festNachResize`).

**P-137/2 – dasselbe in ‚Zuletzt gelöscht‘, mit offenem Kontextmenü (iPad)**
1. iPad quer, hell; in der Seitenleiste ganz unten die Kachel ‚Zuletzt gelöscht‘ antippen (dort stehen so viele Einträge, dass die Liste quer rollt).
2. Die Liste etwas nach unten rollen; merken, welcher Eintrag ganz oben steht.
3. Das iPad hochkant drehen. Erwartet: oben steht derselbe Eintrag, oder – wenn die Liste dafür zu kurz ist – der vorige oberste Eintrag ist sichtbar.
4. Das iPad wieder quer drehen. Erwartet: oben steht wieder derselbe Eintrag wie in Schritt 2.
5. Die unterste ganz sichtbare Kachel lange drücken. Erwartet: das Menü ‚Wiederherstellen‘ · Strich · ‚Endgültig löschen‘ (rot) steht daneben, die Kachel ist blau.
6. Das iPad hochkant drehen, dann wieder quer. Erwartet: Nach jedem Drehen bleibt das Menü offen neben seiner Kachel, die Kachel bleibt blau und ganz sichtbar;
   zurück quer steht oben wieder derselbe Eintrag wie in Schritt 2.
7. Neben das Menü tippen. Erwartet: das Menü schließt, nichts wird ausgelöst. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-129/T-4, T-5, mit dem Modell `festNachResize`).

**P-137/3 – Startliste drehen (iPhone)**
1. iPhone hochkant, hell; die Startliste ‚Reiselogbücher‘ hat so viele Einträge, dass sie rollt.
2. Die Liste etwas nach unten rollen; merken, welches Reiselogbuch jetzt ganz oben steht.
3. Das iPhone quer drehen, dann wieder hochkant. Erwartet: zurück hochkant steht oben wieder dasselbe Reiselogbuch wie in Schritt 2. Automatisch geprüft in
   `ablauf-seitenleiste-drehen` (RLB-128/T-9, RLB-129/T-8) und `ablauf-drehen-iphone`.

## 3.66.0 – 10.12.2026

Reiselogbuch 3.66.0 · AppDesign 5.8.0 (Designrichtlinie allgemein 5.8.0) · Designrichtlinie Reiselogbuch 3.66.0 · Zusammenarbeit allgemein 3.24.0

**Fassung 5.7.0 → 5.8.0 – rote Läufe sofort allein** (AppDesign APD-147 A; Wortlaut und Bau-Frage mit Ja beantwortet 10.12.2026, Sitzung AppDesign 0034, im Fenster;
gebaut mit einem Hilfsagenten – AppDesign `arbeit/APD-147 0034 Stand Hilfsagenten.md`).

- **`index.html`, `sw.js` und alle Prüfdateien** laden `../AppDesign/fassung/5.8.0/`, `AD_NEEDED` = 5.8.0. Die App selbst ändert sich nicht.
- **`tests/README.md`, `tests/alle.mjs`:** Text wie Zusammenarbeit 0 Nr. 2 – ein roter Lauf läuft sofort allein (grün = wackelt, wieder rot = bestätigt rot), Abbruch ab dem
  dritten bestätigt roten Lauf.
- Zentral aus der Fassung 5.8.0: `lauf.mjs` wiederholt rote Läufe sofort allein, `veroeffentlichen.mjs` mit Meldepflicht für Wackler.
- AD-Bean: keine (nur Prüfungen).

Testfälle P-136 (Schritt für Schritt, Zusammenarbeit allgemein 3.24.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Am Gerät ändert sich sonst nichts.

**P-136/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.66.0 · erstellt am … · AppDesign 5.8.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln` und `ablauf-markierung-menues`.

## 3.65.0 – 10.12.2026

Reiselogbuch 3.65.0 · AppDesign 5.7.0 (Designrichtlinie allgemein 5.7.0) · Designrichtlinie Reiselogbuch 3.65.0 · Zusammenarbeit allgemein 3.23.0

**Fassung 5.6.0 → 5.7.0 – Prüfungen warten auf den Zustand** (AppDesign APD-157 und APD-147/W-1 bis W-5; Möglichkeit a und Bau-Frage mit Ja beantwortet 10.12.2026,
Sitzung AppDesign 0032, im Fenster; gebaut mit einem Hilfsagenten – AppDesign `arbeit/APD-157 0032 Stand Hilfsagenten.md`).

- **`index.html`, `sw.js` und alle Prüfdateien** laden `../AppDesign/fassung/5.7.0/`, `AD_NEEDED` = 5.7.0. Die App selbst ändert sich nicht.
- **`tests/ablauf-markierung-menues.mjs`:** alle 16 festen Pausen durch Warten auf den Zustand ersetzt (Menü da und ausgewachsen, alles zu, Fenster offen bzw. zu, `rotateTo`).
- **`tests/ablauf-drehen-iphone.mjs`:** 8 von 9 festen Pausen ersetzt (`rotateTo`, App aufgebaut, Blatt offen, Rollen ruht, Safari-Werte über zwei Bilder gleich); die
  400 ms bei APD-151/M-4 bleiben als Beobachtungszeit; die Bilder während der Bewegung messen weiter.
- Zentral aus der Fassung 5.7.0: `measure()` misst im selben Bild, `ruhe()` erkennt die unter Last als beendet gemeldete Animation, `lauf.mjs` höchstens Kerne − 1 gleichzeitig.
- AD-Bean: keine (nur Prüfungen).

Testfälle P-135 (Schritt für Schritt, Zusammenarbeit allgemein 3.23.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Am Gerät ändert sich sonst nichts.

**P-135/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.65.0 · erstellt am … · AppDesign 5.7.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln` und `ablauf-markierung-menues`.

## 3.64.0 – 05.12.2026

Reiselogbuch 3.64.0 · AppDesign 5.6.0 (Designrichtlinie allgemein 5.6.0) · Designrichtlinie Reiselogbuch 3.64.0 · Zusammenarbeit allgemein 3.22.0

**Fassung 5.5.0 → 5.6.0 mit der AD-Bean `searchfield`** (AppDesign APD-142 Schritt 2, APD-142/J-7; Muster, F-1 a, F-2 a, Wortlaut und Bau-Frage mit Ja beantwortet
05.12.2026, Sitzung AppDesign 0030, im Fenster; gebaut in Sitzung AppDesign 0030 mit einem Hilfsagenten – AppDesign `arbeit/APD-142 0030 Stand Hilfsagenten.md`).

- **`index.html`, `sw.js` und alle Prüfdateien** laden `../AppDesign/fassung/5.6.0/`, `AD_NEEDED` = 5.6.0.
- **`index.html`:** die Suche im Reiselogbuch (`tripSearch`) und die Suche in allen (`listSearch`, `navigator: false`) sind zwei Exemplare der AD-Bean `searchfield`;
  RLB-92 (beide Suchfelder offen = 1:1) bleibt in der App. Die eigenen Suchfunktionen und das CSS für `mark` und `mark.cur` fallen weg (2441 → 2315 Zeilen). Aussehen und
  Verhalten bleiben gleich (APD-142/Q-12: vier Bilder hell und dunkel, Chromium und WebKit, ohne abweichendes Pixel).
- **Prüfungen:** neue Klassennamen in `ablauf-bausteine`, `ablauf-suche-menue`, `ablauf-suche-tabelle`, `ablauf-suche-woerter`; `ablauf-bedienung`, `ablauf-beruehren`,
  `ablauf-jahre`, `ablauf-leer`, `ablauf-wischen`, `ablauf-zuletzt-geloescht` nutzen `tripSearch` bzw. `listSearch`; `alle.mjs` mit Teil `suche` für `bausteine-pruefseite`.
- AD-Bean: `searchfield` (neu, AppDesign 5.6.0).

Testfälle P-134 (Schritt für Schritt, Zusammenarbeit allgemein 3.22.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-134/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.64.0 · erstellt am … · AppDesign 5.6.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln` und `ablauf-markierung-menues`.

**P-134/1 – Suche im Reiselogbuch beim Tippen (iPhone)**
1. iPhone hoch, hell: ein Reiselogbuch mit mehreren Tagen öffnen.
2. Oben auf ‚…‘ (Mehr) tippen, ‚Suchen‘ wählen und langsam ein Wort tippen, das mehrmals vorkommt (z. B. einen Ort).
3. Erwartet: die Tastatur bleibt beim Tippen offen, Kopf- und Suchzeile zittern nicht; rechts im Feld ‚1 von N‘; nach einer kurzen Pause steht der erste Treffer
   hellorange direkt unter der Suchzeile. Automatisch geprüft in `ablauf-suche-iphone` und `ablauf-suche-tabelle`.

**P-134/2 – Beide Suchfelder offen (iPad quer)**
1. iPad quer, hell: ein Reiselogbuch öffnen; im Inhalt über ‚…‘ (Mehr) ‚Suchen‘ öffnen.
2. In der Seitenleiste über ‚…‘ (Mehr) ‚Suchen‘ öffnen und im Feld ‚In allen suchen‘ ein Wort tippen, das in mehreren Reiselogbüchern vorkommt.
3. Erwartet: die Seitenleiste zeigt unter der Überschrift ‚N von M Reiselogbüchern‘ und je Kachel ‚N Treffer‘; das Suchfeld im Inhalt zeigt denselben Begriff und ‚1 von N‘;
   ⓧ in der Seitenleiste leert beide Felder. Automatisch geprüft in `ablauf-suche-liste`.

**P-134/3 – ⌘F und Suche beenden mit Hardware-Tastatur (iPad)**
1. iPad quer mit Hardware-Tastatur: ein Reiselogbuch öffnen.
2. ⌘F drücken, ein Wort tippen, dann rechts in der Suchzeile auf das runde x ‚Suche beenden‘ tippen.
3. Erwartet: ⌘F öffnet die Suchzeile mit dem Cursor im Feld; nach x ist die Suchzeile weg, der Inhalt steht ganz oben und ‚…‘ (Mehr) hat den Fokus. Automatisch geprüft in `ablauf-suche-menue`.

## 3.63.0 – 05.12.2026

Reiselogbuch 3.63.0 · AppDesign 5.5.0 (Designrichtlinie allgemein 5.5.0) · Designrichtlinie Reiselogbuch 3.63.0 · Zusammenarbeit allgemein 3.22.0

**Fassung 5.4.0 → 5.5.0 mit der AD-Bean `serviceworker`** (AppDesign APD-142, `sw.js`-Basis; Muster bestätigt APD-142/J-6, Bau-Frage mit Ja beantwortet 05.12.2026,
Sitzung AppDesign 0025, im Fenster; gebaut in Sitzung AppDesign 0026 mit einem Hilfsagenten – AppDesign `arbeit/APD-142 0026 Stand Hilfsagenten.md`).

- **`index.html`, `sw.js` und alle Prüfdateien** laden `../AppDesign/fassung/5.5.0/`, `AD_NEEDED` = 5.5.0.
- **`sw.js`:** der gemeinsame Teil kommt aus der festen Fassung – `importScripts(AD_FASSUNG + 'serviceworker.js')` und `AD.createServiceWorker({ cache, fassung, files })`;
  69 → 5 Zeilen. Die App nennt nur `CACHE`, `AD_FASSUNG` und ihre eigenen Dateien; `ui.js` und `design.css` nimmt die Bean selbst in den Speicher. Das Verhalten
  bleibt gleich (Frist 3 s, Start ohne Netz, Meldungen ‚Du bist offline‘ und ‚Wieder online‘); neu bleibt nach einem Update kein alter Speicher stehen.
- AD-Bean: `serviceworker` (neu, AppDesign 5.5.0).

Testfälle P-133 (Schritt für Schritt, Zusammenarbeit allgemein 3.22.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-133/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen; steht danach noch die alte Version da,
   die App noch einmal ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.63.0 · erstellt am … · AppDesign 5.5.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln` und `ablauf-markierung-menues`.

**P-133/1 – Update von 3.62.0: alles noch da (iPad und iPhone)**
1. Nach P-133/0 auf iPad und iPhone die Liste ‚Reiselogbücher‘ ansehen.
2. Ein Reiselogbuch öffnen, das schon vor dem Update da war.
3. Erwartet auf beiden Geräten: alle Reiselogbücher und ihre Einträge sind unverändert da; kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `offline-regeln` (Update auf eine neue Fassung, APD-142/S-5).

**P-133/2 – Start ohne Netz (iPad)**
1. iPad quer, hell: die App mit Netz einmal öffnen (Version 3.63.0 wie in P-133/0) und ganz schließen.
2. Flugmodus ein, die App vom Home-Bildschirm öffnen.
3. Erwartet: die App startet nach höchstens etwa 3 s aus dem Speicher mit der Seitenleiste; unten weiß die Meldung ‚Du bist offline‘ mit ‚Die App arbeitet weiter; alles
   bleibt auf diesem Gerät.‘ und unten in der Seitenleiste grau ‚Offline – alles bleibt auf diesem Gerät‘. Flugmodus bleibt für P-133/4 an. Automatisch geprüft in `offline-regeln`.

**P-133/3 – Start ohne Netz (iPhone)**
1. iPhone hoch, hell: die App mit Netz einmal öffnen (Version 3.63.0 wie in P-133/0) und ganz schließen.
2. Flugmodus ein, die App vom Home-Bildschirm öffnen.
3. Erwartet: die App startet nach höchstens etwa 3 s aus dem Speicher mit der Startliste; unten weiß die Meldung ‚Du bist offline‘ mit ‚Die App arbeitet weiter; alles
   bleibt auf diesem Gerät.‘ und unten in der Startliste grau ‚Offline – alles bleibt auf diesem Gerät‘. Automatisch geprüft in `offline-regeln`.

**P-133/4 – Netz kommt zurück (iPad)**
1. Nach P-133/2 die App auf dem iPad offen lassen (Zeile ‚Offline – alles bleibt auf diesem Gerät‘ sichtbar).
2. Flugmodus aus und bis zu etwa 10 s warten.
3. Erwartet: unten die Meldung ‚Wieder online‘; die Zeile ‚Offline – alles bleibt auf diesem Gerät‘ verschwindet. Automatisch geprüft in `offline-regeln`.

## 3.62.0 – 05.12.2026

Reiselogbuch 3.62.0 · AppDesign 5.4.0 (Designrichtlinie allgemein 5.4.0) · Designrichtlinie Reiselogbuch 3.62.0 · Zusammenarbeit allgemein 3.22.0

**Fassung 5.2.0 → 5.4.0 mit der AD-Bean `application`** (AppDesign APD-142 Schritt 1; nach Rückfrage gehoben, Bau-Frage mit Ja beantwortet 05.12.2026, Sitzung AppDesign 0023,
APD-142/J-4; gebaut in Sitzung AppDesign 0023).

- **`index.html`, `sw.js` und alle Prüfdateien** laden `../AppDesign/fassung/5.4.0/`, `AD_NEEDED` = 5.4.0.
- **`index.html`:** Versionsprüfung (`adLoaded`, Fenster ‚Neue Version wird geladen‘), Versionszeile des Mehr-Menüs, Darstellung beim Start, `scrollRestoration` und die
  Anmeldung des Service Workers kommen jetzt aus der AD-Bean `application` (`AD.createApplication(…)` direkt nach `AD_NEEDED`, `versionItem()`, `launch()`); 2449 → 2441
  Zeilen. `navigator.storage.persist` bleibt in der App. Sichtbar ändert sich nichts; der Text zum Schließen ist derselbe wie bisher.
- AD-Bean: `application` (neu, AppDesign 5.4.0).

Testfälle P-132 (Schritt für Schritt, Zusammenarbeit allgemein 3.22.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen.

**P-132/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.62.0 · erstellt am … · AppDesign 5.4.0‘ und kein Fenster ‚Neue Version wird geladen‘. Automatisch geprüft in `version-regeln` und `ablauf-markierung-menues`.

**P-132/1 – Versionszeile schaltet den Messmodus frei (iPad)**
1. iPad quer, hell; in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
2. Die Versionszeile ‚Reiselogbuch · Version 3.62.0 · …‘ lange drücken.
3. Erwartet: im Mehr-Menü erscheint der Eintrag zum Messmodus. Automatisch geprüft in `ablauf-markierung-menues`.

**P-132/2 – Start ohne Netz (iPhone)**
1. Auf dem iPhone die App einmal mit Netz öffnen und ganz schließen.
2. Flugmodus ein, die App vom Home-Bildschirm öffnen.
3. Erwartet: die App startet aus dem Speicher mit der Startliste; unten ‚Offline – alles bleibt auf diesem Gerät‘. Danach Flugmodus aus. Automatisch geprüft in `offline-regeln`.

## 3.61.0 – 04.12.2026

Reiselogbuch 3.61.0 · AppDesign 5.2.0 (Designrichtlinie allgemein 5.2.0) · Designrichtlinie Reiselogbuch 3.61.0 · Zusammenarbeit allgemein 3.22.0

**Fassung 5.0.0 → 5.2.0** (nach Rückfrage gehoben – Startfrage 04.12.2026, Sitzung AppDesign 0018, im Fenster; Bau-Frage mit Ja beantwortet 04.12.2026, Sitzung AppDesign 0018; gebaut in Sitzung AppDesign 0019).

- **`index.html`, `sw.js` und alle Prüfdateien** laden `../AppDesign/fassung/5.2.0/`, `AD_NEEDED` = 5.2.0. In `ui.js` und `design.css` hat sich zwischen 5.0.0 und 5.2.0 nur die Versionsnummer geändert; neu läuft in der App `checkBacklogHeads` (Teil von `doku-regeln`, seit AppDesign 5.1.0).
- AD-Bean: keine eigene, weil die App die Beans unverändert nutzt.

**RLB-132 – Robusteres `sideMenuRow()`** (Möglichkeit a, freigegeben 04.12.2026, Sitzung AppDesign 0018 – AppDesign `arbeit/RLB-132 0018 Klärung.md`).

- **Vorher:** Bei offenem Menü oder offener Sprechblase nahm die Seitenleiste beim Drehen die erste blaue Kachel (`.side-list [data-id].on`) als Kachel des Menüs. War durch einen Fehler noch eine zweite Kachel blau (wie in RLB-131), hielt sie die falsche Kachel im Bild.
- **Jetzt:** `sideMenuRow()` nimmt die zuletzt gehaltene Quelle aus `AD.sourcehighlight.heldItems`, die eine Kachel der Seitenleiste ist; nach einem Neuaufbau findet sie die Kachel über `data-id` wieder. Sichtbar ändert sich im normalen Ablauf nichts.
- **Prüfungen:** `ablauf-seitenleiste-drehen` – RLB-132/T-1 (Kontextmenü an der untersten sichtbaren Kachel, eine Kachel weiter oben zusätzlich gehalten, quer → hoch → quer: die Kachel des Menüs bleibt ganz sichtbar, das Menü daneben) und RLB-132/T-2 (dasselbe mit der Sprechblase ‚Endgültig löschen‘ an einer Kachel in der Mitte), grün in Chromium und WebKit; Gegenprobe mit der alten Zeile rot in beiden Browsern (je 3 Fehler: Kachel nicht sichtbar, Menü bzw. Sprechblase nicht daneben).
- AD-Bean: keine, weil die App nur die Schnittstelle `heldItems` der AD-Bean `sourcehighlight` nutzt (seit AppDesign 4.67.0).

**RLB-133 – Prüfung ‚nach Abbrechen ist keine Kachel blau‘** (Testfall-Liste freigegeben 04.12.2026, Sitzung AppDesign 0018).

- **Prüfungen:** `ablauf-zuletzt-geloescht` – RLB-133/T-1 (Abfrage ‚Endgültig löschen‘ mit Esc, ‚Abbrechen‘ und ⌘. geschlossen, dazu ‚Abbrechen‘ nach dem Wischen; iPad quer hell und iPhone hoch dunkel: danach keine Kachel `.side-row.on`, R-3.3) und RLB-133/T-2 (Kontextmenü offen, drehen, ‚Endgültig löschen‘: Sprechblase neben der Kachel; nach ‚Abbrechen‘ und erneutem Drehen keine Kachel blau), grün in Chromium und WebKit. RLB-133/T-1 war schon vorher grün. Gegenprobe RLB-133/T-2 gegen 3.59.3 mit AppDesign 4.71.1: rot in beiden Browsern (die Kachel war bei offener Sprechblase nicht blau) – mit einem einmaligen Skript mit denselben Schritten, weil die Prüfdatei den Namensraum `AD` braucht, den es erst seit AppDesign 5.0.0 gibt.
- AD-Bean: keine (nur Prüfungen).

Testfälle P-131 (Schritt für Schritt, Zusammenarbeit allgemein 3.22.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Für P-131/1 und P-131/2 müssen in ‚Zuletzt gelöscht‘ mindestens zwei Reiselogbücher liegen (ein Test-Reiselogbuch anlegen und löschen genügt; vorher ein **Backup erstellen**).

**P-131/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.61.0 · erstellt am … · AppDesign 5.2.0‘. Automatisch geprüft in `version-regeln`.

**P-131/1 – Abbrechen nach dem Drehen (iPad)**
1. iPad quer, hell; in der Seitenleiste ‚Zuletzt gelöscht‘ öffnen.
2. Eine Kachel lange drücken. Erwartet: das Kontextmenü geht neben der Kachel auf.
3. Das iPad hoch drehen, dann im Kontextmenü auf ‚Endgültig löschen‘ tippen. Erwartet: die Sprechblase steht neben der Kachel.
4. In der Sprechblase auf ‚Abbrechen‘ tippen. Erwartet: die Sprechblase schließt, keine Kachel ist blau.
5. Das iPad zurück auf quer drehen. Erwartet: keine Kachel ist blau. Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-133/T-2).

**P-131/2 – Kontextmenü beim Drehen (iPad)**
1. iPad quer, hell; in der Seitenleiste ‚Zuletzt gelöscht‘ öffnen.
2. Die unterste sichtbare Kachel lange drücken. Erwartet: das Kontextmenü geht neben der Kachel auf.
3. Das iPad hoch und wieder quer drehen. Erwartet: nach jedem Drehen ist die Kachel ganz sichtbar und das Kontextmenü steht daneben.
4. Neben das Menü tippen. Erwartet: das Menü schließt, keine Kachel ist blau. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-132/T-1).

## 3.60.0 – 03.12.2026

Reiselogbuch 3.60.0 · AppDesign 5.0.0 (Designrichtlinie allgemein 5.0.0) · Designrichtlinie Reiselogbuch 3.60.0 · Zusammenarbeit allgemein 3.21.0

**Umstellung auf AppDesign 5.0.0 (Namensraum `AD`)** (APD-145, nach Rückfrage gehoben – Bau-Frage mit Ja beantwortet 27.11.2026, Sitzung AppDesign 0008; gebaut in den Sitzungen
AppDesign 0011 und 0012).

- **`index.html` und `sw.js`** laden `../AppDesign/fassung/5.0.0/`, `AD_NEEDED` = 5.0.0. Alle Aufrufe von `ui.js` heißen jetzt `AD.<Name>` mit den englischen Namen (325 Stellen, z. B. `AD.navPush`, `AD.contentUnavailableHtml`, `AD.scrollView`; Liste alt → neu: AppDesign `arbeit/APD-145 0011 Namen.md`).
- **Daten bleiben:** gespeicherte Daten und Backups sind unverändert; ein Backup aus 3.59.3 lädt mit denselben Daten, die Schlüssel im Speicher bleiben (APD-145/T-8 – `checkSpeicherAlt` in `start-regeln`, `checkBackupAlt` in `backup-regeln`, Vorlage `tests/alt-3.59.3.json` mit erfundenen Daten).
- **Prüfungen** auf `AD.<Name>` umgestellt (41 Prüfdateien); neu `schnittstelle-regeln` mit dem Browser (APD-145/T-1 bis T-7), `bean-katalog` mit dem Teil `presentation` (APD-149/S-1 bis S-18), `doku-regeln` ruft `checkGegenproben` (APD-153/T-3).
- AD-Bean: keine eigene, weil die App die Beans unverändert nutzt; neu in AppDesign `presentation` und `commands` nutzt das Reiselogbuch noch nicht (APD-149/J-9).

**Fenster am iPhone in der Mitte wie am iPad** (APD-151, AppDesign 5.0.0).

- **Alle Fenster am iPhone** (Tageserfassung, Reiselogbuch einstellen, Neues Reiselogbuch, Fazit, Vorschau) stehen hoch und quer in der Mitte, so hoch wie ihr Inhalt, mit Abdunkelung; Antippen der Abdunkelung schließt nicht; mit der Tastatur gleiten sie nach oben wie am iPad. Vorher lagen sie am iPhone als Blatt in voller Höhe unten an.
- **Nach dem Schließen der Tastatur** ist das Fenster wieder so hoch wie vorher, ohne leeren Platz unter dem Inhalt (APD-151/M-19, auch am iPad).
- **iPhone quer mit Tastatur** (APD-149/E-2): ist wenig Platz, liegt das Fenster direkt an der Tastatur und außerhalb der Aussparung.
- **Prüfungen:** `ablauf-blatt` (APD-151/M-18: `checkSheet` mit `rebuild`, Gegenprobe `fenster:M-18`), `ablauf-fenster` (APD-151/M-20 Tageserfassung am iPhone hoch und quer), `ablauf-iphone` erwartet das Fenster in der Mitte.
- AD-Bean: keine eigene; das Verhalten kommt aus `ui.js` (AppDesign `presentation`, gilt für alle Fenster).

**Wiederherstellen aus ‚Zuletzt gelöscht‘ behält die Zeitpunkte** (APD-152, AppDesign 5.0.0).

- Stellt ein Gerät ein Reiselogbuch wieder her, das ein anderes Gerät inzwischen geändert hat, gehen dessen Änderungen beim Abgleich nicht mehr verloren: die Felder und Tage behalten ihre Zeitpunkte, nur ‚geändert am‘ ist neu.
- **Prüfung:** `ablauf-zuletzt-geloescht` neuer Teil mit zwei Geräten über ‚Backup laden‘ (APD-152/T-8, T-4); rot gegen 3.59.3.
- AD-Bean: keine eigene; das Verhalten steckt in `createSync` (AppDesign).

**RLB-131 – Korrektur: Kontextmenü in ‚Zuletzt gelöscht‘ nach dem Drehen** (R-8.1, R-3.3; gefunden von der Drehprüfung APD-154/T-3, APD-149/E-1 – im Bau berichtigen, Nutzer 03.12.2026,
Sitzung AppDesign 0011; berichtigt in Sitzung AppDesign 0012).

- **Vorher (auch 3.59.3):** drehte man am iPad mit offenem Kontextmenü an einer Kachel in ‚Zuletzt gelöscht‘ und wählte dann ‚Endgültig löschen‘, stand die Sprechblase mittig statt neben der Kachel; nach ‚Abbrechen‘ blieb die Kachel blau. Öffnete man danach das Kontextmenü an einer anderen Kachel und drehte, hielt die Seitenleiste die alte blaue Kachel im Bild: die Kachel des offenen Menüs lag außerhalb der Liste, das Menü blieb offen.
- **Ursache und Berichtigung** in der AD-Bean `recentlydeleted` (AppDesign 5.0.0): sie hielt nach dem Neuaufbau der Liste das alte Element der Kachel; jetzt sucht sie die Kachel neu. `index.html` ist unverändert.
- **Prüfungen:** `hig` (APD-154/T-2, T-3, alle Teile) rot vorher in Chromium und WebKit, jetzt grün; grün auch `ablauf-seitenleiste-drehen`, `ablauf-seitenleiste-kontextmenue`, `ablauf-zuletzt-geloescht`, `ablauf-wischen`; Gegenprobe drehen:springt bleibt rot.
- **Warum die Prüfung den Fehler übersah:** bis AppDesign 4.71.1 drehte `hig` Menü und Sprechblase neben einer Kachel der Seitenleiste am iPad nicht (APD-154).
- AD-Bean: `recentlydeleted` (berichtigt in AppDesign 5.0.0).

Testfälle P-130 (Schritt für Schritt, Zusammenarbeit allgemein 3.21.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der **App vom Home-Bildschirm**,
zuerst die App ganz schließen und neu öffnen. Vor P-130/1 auf beiden Geräten ein **Backup erstellen** (Sicherheit). Für P-130/7 ein Reiselogbuch ‚Test‘ mit mindestens einem Tag anlegen.

**P-130/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.60.0 · erstellt am … · AppDesign 5.0.0‘. Automatisch geprüft in `version-regeln`.

**P-130/1 – Fenster am iPhone hoch in der Mitte**
1. iPhone hoch, hell; in der Startliste ein Reiselogbuch lange drücken → ‚Reiselogbuch einstellen‘.
2. Erwartet: das Fenster steht in der Mitte (nicht unten angelegt), ist so hoch wie sein Inhalt – ist der Inhalt höher als der Bildschirm, rollt er und der Kopf bleibt stehen –, hat rundum runde Ecken; dahinter ist die Seite abgedunkelt.
3. Neben das Fenster auf die Abdunkelung tippen. Erwartet: nichts geschieht, das Fenster bleibt offen.
4. Oben auf x tippen. Erwartet: das Fenster schließt. Automatisch geprüft in `ablauf-blatt` (`checkSheet`, APD-151/M-1 bis M-16).

**P-130/2 – Fenster am iPhone hoch mit Tastatur**
1. iPhone hoch, hell; ‚Reiselogbuch einstellen‘ wie in P-130/1 öffnen.
2. ‚Reiseteilnehmer‘ antippen. Erwartet: die Tastatur geht auf, das Fenster gleitet nach oben, das Feld steht ganz sichtbar über der Tastatur.
3. Die Tastatur schließen (Häkchen bzw. ‚Fertig‘ über der Tastatur). Erwartet: das Fenster gleitet zurück in die Mitte und ist so hoch wie vor Schritt 2, ohne leeren Platz unter dem Inhalt.
4. Oben auf x tippen. Erwartet: das Fenster schließt. Automatisch geprüft in `ablauf-fenster` und `ablauf-feld-tastatur` (APD-151/M-8, M-19).

**P-130/3 – Tageserfassung am iPhone quer mit Tastatur**
1. iPhone quer, hell; ein Reiselogbuch öffnen und einen Tag antippen (Tageserfassung).
2. Erwartet: die Tageserfassung steht in der Mitte, nicht in der Aussparung der Kamera; ist sie höher als der Bildschirm, rollt ihr Inhalt.
3. Ein Feld im unteren Teil antippen. Erwartet: das Fenster liegt über der Tastatur (nicht dahinter), das Feld ist ganz sichtbar, der Kopf mit x bleibt sichtbar.
4. Ein anderes Feld antippen. Erwartet: die Tastatur bleibt offen, das Fenster springt nicht.
5. Die Tastatur schließen und oben auf x tippen. Erwartet: das Fenster schließt. Automatisch geprüft in `ablauf-fenster` (APD-151/M-20) und `ablauf-tastatur-still`.

**P-130/4 – Rundgang Fenster und Menüs am iPhone (hoch und quer)**
1. iPhone hoch, hell; in der Startliste nacheinander öffnen und jeweils wieder schließen: ‚+‘ (Neues Reiselogbuch), ‚…‘ (Mehr-Menü), langes Drücken auf ein Reiselogbuch (Kontextmenü).
2. Ein Reiselogbuch öffnen; nacheinander öffnen und schließen: Teilen (share), ‚…‘ (Mehr-Menü), den Kasten ‚Fazit‘, Teilen → ‚Vorschau‘.
3. Erwartet bei jedem Schritt: Menüs stehen an ihrer Schaltfläche bzw. Kachel; Fenster stehen in der Mitte wie in P-130/1; nach dem Schließen ist alles wie vorher.
4. Das iPhone quer drehen und Schritte 1 bis 3 wiederholen. Erwartet: wie in Schritt 3. Automatisch geprüft in `hig` und `ablauf-iphone`.

**P-130/5 – Rundgang Fenster und Menüs am iPad (quer und hoch)**
1. iPad quer, hell; in der Seitenleiste nacheinander öffnen und schließen: ‚+‘ (Neues Reiselogbuch), ‚…‘ (Mehr-Menü), langes Drücken auf ein Reiselogbuch (Kontextmenü).
2. Im Reiselogbuch nacheinander öffnen und schließen: Teilen (share), ‚…‘ (Mehr-Menü), einen Tag (Tageserfassung), den Kasten ‚Fazit‘, Teilen → ‚Vorschau‘.
3. Erwartet bei jedem Schritt: wie in 3.59.3 – Menüs an ihrer Schaltfläche bzw. neben ihrer Kachel, Fenster in der Mitte; in der Tageserfassung ein Feld antippen und die Tastatur schließen → das Fenster ist danach so hoch wie vorher.
4. Das iPad hochkant drehen und Schritte 1 bis 3 wiederholen. Erwartet: wie in Schritt 3. Automatisch geprüft in `hig`, `ablauf-blatt` und `ablauf-fenster`.

**P-130/6 – Drehen mit offenem Menü in ‚Zuletzt gelöscht‘ (iPad)**
1. iPad hochkant, hell; in der Seitenleiste ganz unten ‚Zuletzt gelöscht‘ antippen (dort stehen so viele Einträge, dass die Liste rollt). Die Liste ganz nach unten rollen; merken, welcher Eintrag ganz oben steht.
2. Die oberste ganz sichtbare Kachel lange drücken, das iPad quer und wieder hochkant drehen, dann im Menü ‚Endgültig löschen‘ antippen. Erwartet: die Sprechblase ‚‚<Titel>‘ mit allen N Einträgen endgültig löschen? Das kann nicht rückgängig gemacht werden.‘ (bzw. ‚mit 1 Eintrag‘ oder ‚ohne Einträge‘) steht neben der blauen Kachel, nicht in der Mitte.
3. ‚Abbrechen‘ antippen. Erwartet: die Sprechblase schließt, keine Kachel ist mehr blau.
4. Die unterste ganz sichtbare Kachel lange drücken und das iPad quer drehen. Erwartet: die Liste rückt so weit, dass diese Kachel ganz sichtbar ist (blau, über der Backup-Kachel), das Menü ‚Wiederherstellen‘ · Strich · ‚Endgültig löschen‘ steht daneben.
5. Das iPad wieder hochkant drehen. Erwartet: das Menü bleibt neben seiner Kachel; oben steht wieder derselbe Eintrag wie in Schritt 1.
6. Neben das Menü tippen. Erwartet: das Menü schließt, nichts wird ausgelöst. Automatisch geprüft in `hig` (APD-154/T-2, T-3).

**P-130/7 – Wiederherstellen mit zwei Geräten: Änderungen des anderen Geräts bleiben**
1. Beide Geräte auf demselben Stand: iPad ‚Backup erstellen‘ und sichern, iPhone dieses Backup laden → ‚Abgleichen‘.
2. iPad: ‚Test‘ lange drücken → ‚Reiselogbuch löschen‘. iPhone (ohne Abgleich): ‚Test‘ öffnen, ‚Reiselogbuch einstellen‘ → bei ‚Reiseteilnehmer‘ etwas ergänzen, x.
3. iPad: in der Seitenleiste ganz unten ‚Zuletzt gelöscht‘ → ‚Test‘ antippen → ‚Wiederherstellen‘. Dann ‚Backup erstellen‘ und sichern; ebenso auf dem iPhone ein Backup erstellen und sichern.
4. iPhone: ‚Backup laden‘ → Backup vom iPad → ‚Abgleichen‘. Erwartet auf dem iPhone: ‚✅ Abgeglichen mit dem Backup vom iPad (…).‘ und ‚Auf diesem iPhone hat sich nichts geändert – Hinweise im Abgleichbericht.‘; ‚Test‘ hat weiter die geänderten Reiseteilnehmer.
5. iPhone: ‚Abgleichbericht anzeigen‘. Erwartet: ‚Test‘ steht unter ‚Auf diesem iPhone neuer als im Backup – bleibt so‘ mit den geänderten Reiseteilnehmern.
6. iPad: ‚Backup laden‘ → Backup vom iPhone → ‚Abgleichen‘. Erwartet auf dem iPad: ‚✅ Abgeglichen mit dem Backup vom iPhone (…).‘ und ‚Auf diesem iPad hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘; ‚Test‘ hat die geänderten Reiseteilnehmer vom iPhone.
7. iPad: ‚Abgleichbericht anzeigen‘. Erwartet: ‚Test‘ steht unter ‚Änderungen auf diesem iPad‘ mit den Reiseteilnehmern vom iPhone. Automatisch geprüft in `ablauf-zuletzt-geloescht` (APD-152/T-8).

## 3.59.3 – 28.11.2026

Reiselogbuch 3.59.3 · AppDesign 4.71.1 (Designrichtlinie allgemein 4.71.1) · Designrichtlinie Reiselogbuch 3.59.3 · Zusammenarbeit allgemein 3.20.0

**RLB-130 – Korrektur zu RLB-129: Seitenleiste nach dem Drehen am iPad** (Usertest P-128 fehlgeschlagen, Nutzer 28.11.2026, Sitzung AppDesign 0009: P-128/1
Schritt 4 und P-128/2 Schritt 4 – zurück quer stand das 1. Reiselogbuch oben statt des 3.; P-128/2 Schritt 6 – das Menü hing an einem anderen Eintrag. Zwei Messungen
am iPad Pro 2024 – AppDesign `arbeit/RLB-130/`, Auswertung `arbeit/RLB-130 Auswertung und Testfall-Liste.md`; Möglichkeit A und Bau-Frage mit Ja beantwortet
28.11.2026, Sitzung AppDesign 0009 – `arbeit/RLB-130 0009 Entscheidungen.md`; gebaut in Sitzung AppDesign 0010).

- **Vorher (3.59.2):** Zurück quer änderte sich der Rollstand der Liste am iPad gar nicht, er blieb auf dem Wert von hochkant (gemessen 231 → 0 → 0, 339 → 0 → 0,
  303 → 135 → 135). Ursache (Vermutung, das Modell bildet beide Messungen genau nach): Safari meldet beim Drehen `resize`, bevor die Seitenleiste
  (`position: fixed`) ihre neue Höhe hat. Die App stellte die Liste in diesem `resize` zurück, und Safari kürzte den Rollstand auf den alten Rollweg
  (Designrichtlinie 13, ‚Feste Elemente bekommen ihre neue Größe erst nach `resize`‘).
- **Jetzt (R-8.1):** Die App stellt die Liste noch einmal zurück, sobald die Seitenleiste ihre neue Größe hat (`ResizeObserver` an `#side`, nur solange gedreht
  wird – `sideTurning()`); das Zurückstellen steht in `sideRestore()`. Das Verhalten ist sonst wie in 3.59.2 beschrieben.
- **Zurückstellen im `resize` bleibt:** Ohne es war `ablauf-seitenleiste-drehen` in Chromium ebenfalls grün. Es bleibt trotzdem, weil es auch bei Größenänderungen ohne
  Drehen gilt (andere Höhe um höchstens 150 px), bei denen der `ResizeObserver` nicht zurückstellt.
- **Prüfungen:** `ablauf-seitenleiste-drehen` dreht am iPad wie gemessen – Fenster quer 1194 × 802, hoch 834 × 1162, die Seitenleiste bekommt ihre neue Höhe erst
  4 ms nach `resize` (Safari-Modell `festNachResize`, AppDesign 4.71.1). Keine neuen Testfälle.
  - Gegen 3.59.2 rot in Chromium und WebKit: RLB-129/T-2, T-3, T-4 und T-5, dazu RLB-129/T-6 (Tippen), T-7 und RLB-128/T-4 (WebKit auch RLB-128/T-3 und T-5).
  - Mit der Korrektur grün in Chromium und WebKit; `ablauf-jahre` bleibt grün in Chromium und WebKit.
- **Warum die Prüfung den Fehler übersah:** Das Drehen am iPad war nie gemessen, und das Safari-Modell kannte die Eigenheit nicht.
- AD-Bean: keine, weil nur App-Code (`index.html`); AppDesign 4.71.1 bringt nur das Prüfmodell und Richtlinien.

Testfälle P-129 (Schritt für Schritt, Zusammenarbeit allgemein 3.20.0; ersetzt P-128). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-129/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.59.3 · erstellt am … · AppDesign 4.71.1‘. Automatisch geprüft in `version-regeln`.

**P-129/1 – Liste der Reiselogbücher mit wenigen Einträgen: quer rollen, hoch, wieder quer (iPad)**
1. iPad quer, hell; die Seitenleiste ‚Reiselogbücher‘ ist eingeblendet und hat so viele Einträge, dass sie quer rollt (wie bei dir).
2. Die Liste etwas nach unten rollen; merken, welches Reiselogbuch jetzt ganz oben steht.
3. Das iPad hochkant drehen. Erwartet: oben steht dasselbe Reiselogbuch, oder – wenn die Liste dafür zu kurz ist – das vorige oberste Reiselogbuch ist sichtbar
   (passen alle, beginnt die Liste oben).
4. Das iPad wieder quer drehen. Erwartet: oben steht wieder dasselbe Reiselogbuch wie in Schritt 2.
5. Schritte 3 und 4 noch einmal. Erwartet: wie in Schritt 3 und 4. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-129/T-1, T-2, T-3, mit dem Modell `festNachResize`).

**P-129/2 – dasselbe in ‚Zuletzt gelöscht‘, mit offenem Kontextmenü (iPad)**
1. iPad quer, hell; in der Seitenleiste ganz unten die Kachel ‚Zuletzt gelöscht‘ antippen (dort stehen so viele Einträge, dass die Liste quer rollt).
2. Die Liste etwas nach unten rollen; merken, welcher Eintrag ganz oben steht.
3. Das iPad hochkant drehen. Erwartet: oben steht derselbe Eintrag, oder – wenn die Liste dafür zu kurz ist – der vorige oberste Eintrag ist sichtbar.
4. Das iPad wieder quer drehen. Erwartet: oben steht wieder derselbe Eintrag wie in Schritt 2.
5. Die unterste ganz sichtbare Kachel lange drücken. Erwartet: das Menü ‚Wiederherstellen‘ · Strich · ‚Endgültig löschen‘ (rot) steht daneben, die Kachel ist blau.
6. Das iPad hochkant drehen, dann wieder quer. Erwartet: Nach jedem Drehen bleibt das Menü offen neben seiner Kachel, die Kachel bleibt blau und ganz sichtbar;
   zurück quer steht oben wieder derselbe Eintrag wie in Schritt 2.
7. Neben das Menü tippen. Erwartet: das Menü schließt, nichts wird ausgelöst. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-129/T-4, T-5, mit dem Modell `festNachResize`).

## 3.59.2 – 27.11.2026

Reiselogbuch 3.59.2 · AppDesign 4.71.0 (Designrichtlinie allgemein 4.71.0) · Designrichtlinie Reiselogbuch 3.59.2 · Zusammenarbeit allgemein 3.19.0

**RLB-129 – Korrektur zu RLB-128: Seitenleiste kehrt nach dem Drehen an ihre Stelle zurück** (Usertest P-127/1 und /2 fehlgeschlagen, Nutzer 27.11.2026,
Sitzung 0170; Vorschlag und Testfall-Liste RLB-129/T-1 bis T-8 freigegeben – AppDesign `arbeit/RLB-129 Testfall-Liste.md`; Bau-Frage mit Ja beantwortet
27.11.2026, Sitzung 0171).

- **Vorher (3.59.1):** Passten hoch alle Einträge in die Seitenleiste bzw. hatte die Liste hoch weniger Rollweg, kürzte der Browser beim Drehen die Lage (ganz oben
  bzw. am Ende), und die App merkte sich diese erzwungene Lage als neue (`sideTopNote` nach dem Drehen). Zurück quer stand oben deshalb ein anderer Eintrag
  (gemessen mit 3.59.1 in Chromium: quer `scrollTop` 200, hoch 0, zurück quer 0).
- **Jetzt (R-8.1):** Die App merkt sich nur, wohin du selbst rollst bzw. wohin sie die Liste bewusst rollt (gewählter Eintrag ins Bild). Verschiebt der Browser die Liste
  beim Drehen, ändert das die gemerkte Lage nicht.
  - Reicht der Rollweg, steht oben derselbe Eintrag im selben Abstand wie vor dem ersten Drehen.
  - Reicht er nicht, steht die Liste so weit unten wie möglich (ganz oben, wenn alles passt); der Eintrag, der vorher oben stand, bleibt sichtbar.
  - Zurück in der alten Lage steht oben wieder genau der Eintrag von vorher – auch nach mehrmaligem Drehen.
  - Rollst du nach dem Drehen selbst, gilt ab dann deine neue Lage; tippst du hoch auf einen anderen Eintrag, rollt er nach dem Zurückdrehen ins Bild.
  - Wählst du einen Eintrag, ohne vorher gedreht zu haben, bleibt beim Drehen oben derselbe Eintrag, auch wenn der gewählte dann außerhalb liegt (wie bisher, RLB-114/Y-7).
- **Zeitgrenze:** Während des Drehens und bis 600 ms nach dem letzten `resize` eines Drehens (neue Breite oder um mehr als 150 px andere Höhe) gilt ein Rollen der
  Liste nicht als deines; ebenso, solange das Fenster schon die neue Größe hat, ihr `resize` aber noch nicht da ist (Designrichtlinie 13). Beleg: Am iPhone kamen
  die `resize` eines Drehens über 326 ms (Messung 14.11.2026, AppDesign `arbeit/APD-129/messung-2026-11-14-2137.txt`); am iPad nicht gemessen.
- **Wie bisher:** Die Kachel eines offenen Kontextmenüs bzw. einer Sprechblase bleibt sichtbar und blau, das Menü daneben; ändert sich die Auswahl, rollt der gewählte
  Eintrag ins Bild.
- **Berichtigt:** 3.59.1 nannte das Verhalten ‚am Ende bleiben wie in UIKit‘ ohne Beleg; diese Aussage gilt nicht mehr.
- **Prüfungen:** `ablauf-seitenleiste-drehen` vergleicht jetzt immer mit der Lage vor dem ersten Drehen, auch RLB-128/T-1 bis T-9; neu RLB-129/T-1 bis T-8
  (iPad quer → hoch → quer → hoch → quer, iPhone quer → hoch → quer → hoch → quer, Chromium und WebKit, mit den Grundregeln).
  - Gegen 3.59.1 rot in Chromium und WebKit: RLB-129/T-2, T-3, T-4, T-5, T-6 (Tippen), T-7 und T-8, dazu RLB-128/T-3, T-4 und T-5 mit dem neuen Vergleich.
    RLB-129/T-1 war schon richtig.
  - RLB-129/T-6 ‚hoch selbst rollen‘ mit 14 Reiselogbüchern (Daten wie RLB-129/T-3): Mit den Daten von RLB-129/T-2 passt hoch alles, die Liste lässt sich dort nicht
    rollen; ‚hoch tippen‘ mit den Daten von RLB-129/T-2.
  - Der erste volle Prüflauf (27.11.2026) war rot: `ablauf-jahre` RLB-114/Y-7 (iPhone: z9 öffnen, zurück, quer drehen – oben stand ‚z5‘ statt ‚z3‘, Chromium und
    WebKit). Ursache: Das Drehen hielt den gewählten Eintrag auch dann im Bild, wenn er vor jedem Drehen gewählt war. Behoben: nur nach einem Drehen gewählt;
    danach `ablauf-jahre` und `ablauf-seitenleiste-drehen` grün in Chromium und WebKit. Die Erwartungen sind unverändert.
- AD-Bean: keine, weil nur App-Code (`index.html`); AppDesign bleibt 4.71.0.

Testfälle P-128 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0; ersetzt P-127). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-128/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.59.2 · erstellt am … · AppDesign 4.71.0‘. Automatisch geprüft in `version-regeln`.

**P-128/1 – Liste der Reiselogbücher mit wenigen Einträgen: quer rollen, hoch, wieder quer (iPad)**
1. iPad quer, hell; die Seitenleiste ‚Reiselogbücher‘ ist eingeblendet und hat so viele Einträge, dass sie quer rollt (wie bei dir).
2. Die Liste etwas nach unten rollen; merken, welches Reiselogbuch jetzt ganz oben steht.
3. Das iPad hochkant drehen. Erwartet: oben steht dasselbe Reiselogbuch, oder – wenn die Liste dafür zu kurz ist – das vorige oberste Reiselogbuch ist sichtbar
   (passen alle, beginnt die Liste oben).
4. Das iPad wieder quer drehen. Erwartet: oben steht wieder dasselbe Reiselogbuch wie in Schritt 2.
5. Schritte 3 und 4 noch einmal. Erwartet: wie in Schritt 3 und 4. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-129/T-1, T-2, T-3).

**P-128/2 – dasselbe in ‚Zuletzt gelöscht‘, mit offenem Kontextmenü (iPad)**
1. iPad quer, hell; in der Seitenleiste ganz unten die Kachel ‚Zuletzt gelöscht‘ antippen (dort stehen so viele Einträge, dass die Liste quer rollt).
2. Die Liste etwas nach unten rollen; merken, welcher Eintrag ganz oben steht.
3. Das iPad hochkant drehen. Erwartet: oben steht derselbe Eintrag, oder – wenn die Liste dafür zu kurz ist – der vorige oberste Eintrag ist sichtbar.
4. Das iPad wieder quer drehen. Erwartet: oben steht wieder derselbe Eintrag wie in Schritt 2.
5. Die unterste ganz sichtbare Kachel lange drücken. Erwartet: das Menü ‚Wiederherstellen‘ · Strich · ‚Endgültig löschen‘ (rot) steht daneben, die Kachel ist blau.
6. Das iPad hochkant drehen, dann wieder quer. Erwartet: Nach jedem Drehen bleibt das Menü offen neben seiner Kachel, die Kachel bleibt blau und ganz sichtbar;
   zurück quer steht oben wieder derselbe Eintrag wie in Schritt 2.
7. Neben das Menü tippen. Erwartet: das Menü schließt, nichts wird ausgelöst. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-129/T-4, T-5).

## 3.59.1 – 27.11.2026

Reiselogbuch 3.59.1 · AppDesign 4.71.0 (Designrichtlinie allgemein 4.71.0) · Designrichtlinie Reiselogbuch 3.59.1 · Zusammenarbeit allgemein 3.19.0

**RLB-128 – Korrektur: Seitenleiste bleibt beim Drehen stehen** (gefunden 27.11.2026, Sitzung 0169, bei der Testfall-Liste AppDesign APD-154; Vorschlag und
Testfall-Liste RLB-128/T-1 bis T-9 freigegeben – AppDesign `arbeit/RLB-128 Testfall-Liste.md`; Bau-Frage mit Ja beantwortet 27.11.2026, Sitzung 0170).

- **Vorher (gemessen mit 3.59.0 in Chromium und WebKit):** Nach dem Drehen rollte `keepSideScroll` den gewählten Eintrag ins Bild – war er weggerollt, sprang die
  Liste (`scrollTop` 400 → 39; in ‚Zuletzt gelöscht‘, wo immer einer gewählt ist, 400 → 48). Ein offenes Kontextmenü blieb dann ohne sichtbare Kachel stehen.
- **Jetzt (R-8.1, wie Notizen am iPad):** Beim Drehen bzw. einer Größenänderung bleibt die Liste der Seitenleiste (iPhone: Startliste) stehen – oben derselbe
  Eintrag im selben Abstand, auch bei großer Schrift, wenn sich mit der Breite die Höhen der Kacheln ändern. Hat die neue Lage weniger Rollweg, steht die Liste
  am Ende und bleibt dort, wie in UIKit.
- **Menü und Sprechblase:** Ist an einer Kachel der Seitenleiste ein Kontextmenü oder die Sprechblase ‚Endgültig löschen‘ offen, bleibt die Kachel sichtbar und blau, das
  Menü daneben; läge sie in der neuen Lage außerhalb, rückt die Liste nur so weit, dass sie gerade ganz sichtbar ist (das gilt auch, wenn die App beim Drehen die
  Seitenleiste nicht neu aufbaut – dann behielt der Browser vorher eine gekürzte Position, und die Kachel lag außerhalb).
- **Wie bisher:** Ändert sich die Auswahl (Antippen, neues Reiselogbuch, Suchtreffer, Wechsel nach ‚Zuletzt gelöscht‘ und zurück), rollt der gewählte Eintrag ins Bild.
- **Prüfungen:** neu `ablauf-seitenleiste-drehen` (RLB-128/T-1 bis T-9, iPad quer → hoch → quer und hoch → quer → hoch, iPhone hoch ↔ quer, Chromium und WebKit, mit
  den Grundregeln). Gegen 3.59.0 rot in Chromium und WebKit: RLB-128/T-1, T-2, T-3, T-4, T-5 und T-7; T-6, T-8 und T-9 waren schon richtig.
- AD-Bean: keine, weil nur App-Code (`index.html`); AppDesign bleibt 4.71.0.

Testfälle P-127 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-127/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.59.1 · erstellt am … · AppDesign 4.71.0‘. Automatisch geprüft in `version-regeln`.

**P-127/1 – Liste der Reiselogbücher rollen und drehen (iPad)**
1. iPad quer, hell; in der Seitenleiste ein Reiselogbuch ganz oben antippen (es wird blau).
2. Die Liste nach unten rollen, bis das blaue Reiselogbuch oben aus dem Bild ist; merken, welches Reiselogbuch jetzt ganz oben steht.
3. Das iPad hochkant drehen, dann wieder quer.
4. Erwartet: Nach jedem Drehen steht oben dasselbe Reiselogbuch wie vorher; die Liste springt nicht zum blauen Eintrag. Automatisch geprüft in
   `ablauf-seitenleiste-drehen` (RLB-128/T-1).

**P-127/2 – ‚Zuletzt gelöscht‘ rollen, Kontextmenü öffnen und drehen (iPad)**
1. iPad quer, hell; in der Seitenleiste ganz unten die Kachel ‚Zuletzt gelöscht‘ antippen (dafür müssen dort mindestens so viele Einträge stehen, dass die Liste rollt;
   sonst vorher einige Test-Reiselogbücher anlegen und löschen).
2. Die Liste nach unten rollen; merken, welcher Eintrag ganz oben steht.
3. Das iPad hochkant drehen, dann wieder quer. Erwartet: Nach jedem Drehen steht oben derselbe Eintrag wie vorher; die Liste springt nicht nach oben.
4. Die unterste ganz sichtbare Kachel lange drücken. Erwartet: das Menü ‚Wiederherstellen‘ · Strich · ‚Endgültig löschen‘ (rot) steht daneben, die Kachel ist blau.
5. Das iPad hochkant drehen, dann wieder quer. Erwartet: Nach jedem Drehen bleibt das Menü offen neben seiner Kachel, die Kachel bleibt blau und ganz sichtbar.
6. Neben das Menü tippen. Erwartet: das Menü schließt, nichts wird ausgelöst. Automatisch geprüft in `ablauf-seitenleiste-drehen` (RLB-128/T-3, T-4).

## 3.59.0 – 27.11.2026

Reiselogbuch 3.59.0 · AppDesign 4.71.0 (Designrichtlinie allgemein 4.71.0) · Designrichtlinie Reiselogbuch 3.59.0 · Zusammenarbeit allgemein 3.19.0

**RLB-126 – ‚Zuletzt gelöscht‘** (Nutzer 18.11.2026, Sitzung 0127; Eckpunkte 23.11.2026; Entscheidungen RLB-126/J-1 bis J-11, Muster ok 26.11.2026 – AppDesign
`arbeit/0165 RLB-126 Muster.md`; Bau-Frage mit Ja beantwortet 26.11.2026, Sitzung 0166; gebaut in Sitzung 0167).

- **Löschen ohne Abfrage (RLB-126/J-2):** Mehr-Menü, Kontextmenü und die rote Kapsel ‚Löschen‘ verschieben ein Reiselogbuch ohne Sprechblase nach ‚Zuletzt gelöscht‘
  – mit ganzem Inhalt, Zeitpunkt und Gerät; danach öffnet die Startreise (iPhone: die Startliste), ein anderes als das aktive gelöscht: die Liste bleibt stehen.
  VoiceOver sagt ‚‚…‘ nach ‚Zuletzt gelöscht‘ verschoben‘. Ein gesperrtes Reiselogbuch lässt sich weiter nicht löschen (RLB-125/J-12).
- **Kachel und Liste ‚Zuletzt gelöscht‘ (R-7.10):** letzte Kachel der Liste mit Papierkorb und Anzahl, nur wenn nicht leer (nicht bei der Suche in allen). Sie öffnet die
  Liste: Kopf ‹ ‚Zuletzt gelöscht‘ · ‚N Reiselogbücher‘, Hinweis ‚Gelöschte Reiselogbücher bleiben hier 30 Tage. Danach werden sie endgültig gelöscht.‘, zuletzt
  gelöschte oben, je Kachel Zeitraum und ‚Gelöscht am … · noch N Tage‘ (RLB-126/J-4; ‚noch 1 Tag‘).
- **Vorschau nur zum Lesen (RLB-126/J-3):** Antippen zeigt das gelöschte Reiselogbuch wie ein gesperrtes, darüber ‚Dieses Reiselogbuch ist gelöscht. Gelöscht am … –
  wird in N Tagen endgültig gelöscht.‘ und ‚Wiederherstellen‘; am iPad steht das zuletzt gelöschte gleich offen, am iPhone eine eigene Seite mit ‹.
- **Wiederherstellen und endgültig löschen:** ‚Wiederherstellen‘ in der Vorschau öffnet das Reiselogbuch an seinem Platz; Kontextmenü und Wischen ‚Wiederherstellen‘ ·
  ‚Endgültig löschen‘ (Kapseln ‚Wiederherstellen‘ · ‚Löschen‘, RLB-126/J-8) lassen die Liste stehen. Nur ‚Endgültig löschen‘ fragt: ‚‚…‘ mit allen N Einträgen endgültig
  löschen? Das kann nicht rückgängig gemacht werden.‘ mit ‚Endgültig löschen‘ · ‚Abbrechen‘ – ohne ‚Erst Backup erstellen‘ (RLB-126/J-9).
- **Frist:** 30 Kalendertage (auch über die Zeitumstellung); Abgelaufenes fällt beim Start, um 0:00 und beim Lesen weg.
- **Abgleich (RLB-126/T-9):** auf einem Gerät gelöscht → auf dem anderen nach ‚Backup laden‘ → ‚Abgleichen‘ ebenfalls in ‚Zuletzt gelöscht‘; wiederhergestellt → kommt
  zurück; endgültig gelöscht → auch dort weg; danach dort geändert oder gesperrt → bleibt in der Liste.
- **Backup (RLB-126/T-10):** ‚Zuletzt gelöscht‘ kommt mit Löschdatum ins Backup; ‚Abgleichen‘ und ‚Ersetzen‘ übernehmen es; ein älteres Backup ohne das Feld ergibt
  eine leere Liste.
- `PROMPT.md`: Lösch-Abfrage nach dem freigegebenen Wortlaut (RLB-126/J-10) und der Abschnitt ‚Zuletzt gelöscht‘; Abfragen und Wischen nachgezogen.
- **Prüfungen:** neu `ablauf-zuletzt-geloescht` (RLB-126/T-1 bis T-15: iPad quer hell und dunkel, iPad hoch, iPhone hoch dunkel und quer); `ablauf-wischen` mit
  dem Teil `Zuletzt` (Wischen in ‚Zuletzt gelöscht‘); Löschen ohne Abfrage in `ablauf-sperre` (RLB-125/T-12), `ablauf-seitenleiste-kontextmenue`, `ablauf-texte-ablaeufe`,
  `ablauf-gesamt`, `ablauf-iphone`, `ablauf-jahre`, `ablauf-p120`, `ablauf-leer`, `ablauf-fremdtext`, `ablauf-bausteine`; `hig` misst ‚Zuletzt gelöscht‘ und die
  Sprechblase ‚Endgültig löschen‘ (iPhone; liegt die Kachel hinter der Backup-Kachel, rollt es sie vorher nach oben).
- AD-Bean: `recentlydeleted` (neu); dazu `createSync` mit der Option `recentlyDeleted`.

Testfälle P-126 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Vor P-126/1 auf beiden Geräten ein **Backup erstellen** (Sicherheit). Zum Probieren ein
Reiselogbuch ‚Test‘ mit mindestens einem erfassten Tag anlegen; deine echten Reiselogbücher nicht löschen.

**P-126/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.59.0 · erstellt am … · AppDesign 4.71.0‘. Automatisch geprüft in `version-regeln`.

**P-126/1 – Löschen ohne Abfrage (iPad)**
1. iPad quer, hell; ‚Test‘ öffnen, oben Mehr (ellipsis) → ‚Reiselogbuch löschen‘.
2. Erwartet: keine Sprechblase; ‚Test‘ ist aus der Liste verschwunden, die Startreise ist offen; unten in der Liste die Kachel ‚Zuletzt gelöscht‘ mit Papierkorb und ‚1‘.
   Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-126/T-1, T-2).

**P-126/2 – Liste und Vorschau (iPad)**
1. iPad quer, hell; die Kachel ‚Zuletzt gelöscht‘ antippen.
2. Erwartet: Kopf ‹ ‚Zuletzt gelöscht‘ · ‚1 Reiselogbuch‘; darunter ‚Gelöschte Reiselogbücher bleiben hier 30 Tage. Danach werden sie endgültig gelöscht.‘; ‚Test‘ blau
   mit ‚Gelöscht am <heute> · noch 30 Tage‘. Rechts die Vorschau mit ‚Dieses Reiselogbuch ist gelöscht. Gelöscht am <heute> – wird in 30 Tagen endgültig gelöscht.‘
   und ‚Wiederherstellen‘; keine Felder, kein Mehr. Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-126/T-3, T-4).

**P-126/3 – Wischgefühl in ‚Zuletzt gelöscht‘ (iPad)**
1. iPad quer, hell; in ‚Zuletzt gelöscht‘ ‚Test‘ langsam nach links wischen und loslassen.
2. Erwartet: die Kachel folgt dem Finger, daneben die Kapseln ‚Wiederherstellen‘ und ‚Löschen‘ (rot, ganz außen); das Wort ‚Wiederherstellen‘ ist ganz lesbar; die
   Kachel bleibt offen bzw. federt zurück wie bei ‚Reiselogbücher‘.
3. Neben die Kachel in die Liste tippen. Erwartet: die Kachel schließt, nichts wird ausgelöst.

**P-126/4 – Endgültig löschen fragt (iPad)**
1. iPad quer, hell; in ‚Zuletzt gelöscht‘ ‚Test‘ lange drücken.
2. Erwartet: Menü ‚Wiederherstellen‘ · Strich · ‚Endgültig löschen‘ (rot).
3. ‚Endgültig löschen‘ antippen. Erwartet: Sprechblase ‚‚Test‘ mit 1 Eintrag endgültig löschen? Das kann nicht rückgängig gemacht werden.‘ (bzw. ‚mit allen N
   Einträgen‘) mit ‚Endgültig löschen‘ (rot) und ‚Abbrechen‘ – kein ‚Erst Backup erstellen‘.
4. ‚Abbrechen‘ antippen. Erwartet: ‚Test‘ bleibt in ‚Zuletzt gelöscht‘. Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-126/T-7).

**P-126/5 – Wiederherstellen (iPhone)**
1. iPhone hoch, hell; in der Startliste unten ‚Zuletzt gelöscht‘ antippen, dann ‚Test‘.
2. Erwartet: eigene Seite ‚Test‘ mit ‹, darunter der Hinweis ‚Dieses Reiselogbuch ist gelöscht. …‘ mit ‚Wiederherstellen‘ und die Vorschau.
3. ‚Wiederherstellen‘ antippen. Erwartet: ‚Test‘ öffnet mit seinen Tagen; zurück in der Startliste steht ‚Test‘ wieder unter seinem Jahr, ‚Zuletzt gelöscht‘ ist weg.
   Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-126/T-4, T-5).

**P-126/6 – Abgleich zweier Geräte über ‚Backup laden‘**
1. iPad: ‚Test‘ löschen (Mehr → ‚Reiselogbuch löschen‘), dann Mehr der Seitenleiste → ‚Backup erstellen‘ und in Dateien (iCloud Drive) sichern.
2. iPhone: Mehr der Startliste → ‚Backup laden‘, das Backup vom iPad wählen, ‚Abgleichen‘.
3. Erwartet auf dem iPhone: ‚Test‘ ist aus ‚Reiselogbücher‘ verschwunden und steht unter ‚Zuletzt gelöscht‘ mit ‚Gelöscht am <Tag auf dem iPad> · noch N Tage‘.
4. iPhone: ‚Test‘ in ‚Zuletzt gelöscht‘ lange drücken → ‚Wiederherstellen‘; Backup erstellen und sichern. iPad: dieses Backup laden, ‚Abgleichen‘.
5. Erwartet auf dem iPad: ‚Test‘ steht wieder in ‚Reiselogbücher‘, ‚Zuletzt gelöscht‘ ist leer bzw. weg. Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-126/T-9).

**P-126/7 – Backup in Dateien sichern und laden**
1. iPad: ‚Test‘ löschen, Backup erstellen und in Dateien sichern.
2. iPad: ‚Test‘ in ‚Zuletzt gelöscht‘ wiederherstellen; dann ‚Backup laden‘ mit dem Backup aus Schritt 1, ‚Ersetzen‘.
3. Erwartet: ‚Test‘ steht wieder unter ‚Zuletzt gelöscht‘ mit dem Löschdatum aus Schritt 1. Automatisch geprüft in `ablauf-zuletzt-geloescht` (RLB-126/T-10).

**P-126/8 – VoiceOver**
1. iPad, VoiceOver ein (Einstellungen → Bedienungshilfen); ein Reiselogbuch ‚Test‘ über Mehr → ‚Reiselogbuch löschen‘ löschen.
2. Erwartet: VoiceOver sagt ‚‚Test‘ nach ‚Zuletzt gelöscht‘ verschoben‘.
3. Zur Kachel ‚Zuletzt gelöscht‘ streichen. Erwartet: ‚Zuletzt gelöscht, 1, Taste‘; doppelt tippen öffnet die Liste, ‹ heißt ‚Reiselogbücher‘.
4. In der Vorschau ‚Wiederherstellen‘ doppelt tippen. Erwartet: ‚‚Test‘ wiederhergestellt‘.

## 3.58.5 – 26.11.2026

Reiselogbuch 3.58.5 · AppDesign 4.70.2 (Designrichtlinie allgemein 4.70.2) · Designrichtlinie Reiselogbuch 3.58.5 · Zusammenarbeit allgemein 3.19.0

**P-124 – Korrekturen aus dem Usertest P-124** (Rückmeldung nicht ok zu /1, Nutzer 26.11.2026, Sitzung 0161; Nachbau, Ursachen und Vorschlag in Sitzung 0162, Vorschlag,
Wortlaut R-10.8 und Neubau der AD-Bean `alert` bestätigt 26.11.2026 – AppDesign `arbeit/0162 P-124 Nachbau und Vorschlag.md`, `arbeit/0162 AD-Bean alert – wie sie
rechnet.md`; gebaut in Sitzung 0163).

- **P-124/F-1 Hinweisfenster nicht so breit wie möglich (iPad):** quer und hoch war das Fenster ‚Ausgabe V…‘ höchstens 600 px breit, ein langer Dateiname brach um.
  Ursache: `alert.fitFileName` lieh sich die Höchstbreite vom breiten Hinweisfenster. Jetzt rechnet `alert` mit einer Funktion `layout()`: so breit, wie der Name in
  einer Zeile braucht, höchstens Bildschirmbreite − 32 px (quer also breiter als hoch; AppDesign 4.70.2, R-10.8). In der App: `showOutputResult` legt die Kästen
  (AD-Bean `notice`) an, **bevor** das Hinweisfenster aufgeht, und übergibt sie fertig an `inform`.
- **P-124/F-2 Teilen nach der Ausgabe hellblau:** direkt über Teilen → HTML bzw. PDF und auf der gesperrten Seite setzte `outputSource` `sourceItem = '#shareBtn'`,
  frei erst beim Schließen des Fensters `dlg` – seit 3.58.4 steht das Ergebnis aber im Hinweisfenster `#msg`; auf der gesperrten Seite war bei PDF Teilen getönt. Jetzt
  hält `outputSource` auf jedem Weg die angetippte Schaltfläche, bis `#msg` schließt (`hold`/`release`: aus dem Menü Teilen der Kopfzeile, gesperrt Teilen bzw.
  PDF, über der Vorschau deren Schaltfläche wie seit 3.58.3); `sourceItem` setzt es nicht mehr. Nach der Vorschau blieb Teilen hellblau, wenn die Kopfzeile bei
  offenem Teilen-Menü neu aufgebaut wurde – das behebt AppDesign 4.70.2 (`sourcehighlight` merkt sich den Tausch). Was am Gerät in diesem Moment neu aufbaut, bleibt
  eine Vermutung (Abgleich, Tageswechsel).
- **Prüfungen:** `ablauf-p120` Teile P-124/F-1 (iPad quer und hoch, langer und sehr langer Titel, Vorschau → Teilen, Vorschau → PDF, Teilen → HTML) und P-124/F-2
  (iPad quer, iPhone hoch; 9 Wege, darunter ‚Neuaufbau bei offenem Teilen-Menü‘; gesperrte Seite) – rot gegen 3.58.4 (21 bzw. 16 Fehler in Chromium und WebKit), mit
  der Korrektur grün.
- AD-Bean: keine neue in der App, weil `alert` (Berechnung neu) und `sourcehighlight` (Tausch) in AppDesign 4.70.2 korrigiert sind und `outputSource` nur die
  vorhandenen `hold`/`release` nutzt.

**Warum die Prüfungen es übersahen:** P-123/F-1 prüfte nur kurze Titel (‚Toskana‘ passt schon in 600 px) und verglich die Breite mit einem erneuten Messen derselben
Bean mit derselben Grenze; `checkDateiname` nahm die Breite des breiten Hinweisfensters als Höchstbreite. Für die Tönung prüfte P-122/F-1 nur die Wege über die
Vorschau, nie den direkten Weg und die gesperrte Seite nach 3.58.4, und keine Prüfung baute die Seite bei offenem Menü neu auf.

Testfälle P-125 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Für P-125/1 bis P-125/3 ein nicht gesperrtes Reiselogbuch mit **langem Titel** verwenden,
für P-125/4 ein gesperrtes. P-125 ersetzt den offenen Punkt von P-124 (/1).

**P-125/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.58.5 · erstellt am … · AppDesign 4.70.2‘. Automatisch geprüft in `version-regeln`.

**P-125/1 – Hinweisfenster so breit wie nötig (iPad)**
1. iPad quer, hell; das Reiselogbuch mit langem Titel öffnen, oben Teilen → ‚Vorschau‘ → Teilen → ‚In Dateien sichern‘.
2. Erwartet: über der Vorschau das Hinweisfenster ‚Ausgabe V…‘ mit ‚✅ Teilen-Menü abgeschlossen für‘, darunter der Dateiname **in einer Zeile**; das Fenster ist so
   breit wie dafür nötig (breiter als bisher). Mit x schließen, Vorschau mit x schließen.
3. iPad hoch, dasselbe.
4. Erwartet: das Fenster ist hoch schmaler als quer; der Dateiname steht in einer Zeile, wenn er auf den Bildschirm passt, sonst bricht er nur nach einem Leerzeichen
   um. Automatisch geprüft in `ablauf-p120` (P-124/F-1).

**P-125/2 – Teilen danach nicht mehr hellblau (iPad)**
1. iPad quer, hell; oben Teilen → ‚HTML‘ → ‚In Dateien sichern‘.
2. Erwartet: das Hinweisfenster ‚Ausgabe V…‘; Teilen oben ist hellblau, solange es offen ist. Mit x schließen.
3. Erwartet: Teilen oben ist **nicht mehr** hellblau.
4. Oben Teilen → ‚Vorschau‘ → Teilen → ‚In Dateien sichern‘ → x → Vorschau mit x schließen.
5. Erwartet: Teilen oben ist nicht hellblau. Automatisch geprüft in `ablauf-p120` (P-124/F-2).

**P-125/3 – Teilen danach nicht mehr hellblau (iPhone)**
1. iPhone hoch, hell; das Reiselogbuch mit langem Titel öffnen, oben Teilen → ‚HTML‘ → ‚In Dateien sichern‘.
2. Erwartet: das Hinweisfenster ‚Ausgabe V…‘. Mit x schließen.
3. Erwartet: Teilen oben ist nicht hellblau. Automatisch geprüft in `ablauf-p120` (P-124/F-2).

**P-125/4 – Gesperrte Seite: die richtige Schaltfläche (iPad)**
1. iPad quer, hell; ein gesperrtes Reiselogbuch öffnen, oben ‚PDF‘ antippen, das Drucken-Menü abbrechen.
2. Erwartet: solange das Hinweisfenster ‚Ausgabe V…‘ offen ist, ist **PDF** hellblau (nicht Teilen). Mit x schließen.
3. Erwartet: weder PDF noch Teilen ist hellblau. Automatisch geprüft in `ablauf-p120` (P-124/F-2).

**AppDesign 4.70.2 – `alert` mit `layout()`; `sourcehighlight` merkt sich den Tausch** (allgemeiner Teil von P-124/F-1 und P-124/F-2, Wortlaut R-10.8 bestätigt
26.11.2026, Sitzung 0162).

## 3.58.4 – 26.11.2026

Reiselogbuch 3.58.4 · AppDesign 4.70.1 (Designrichtlinie allgemein 4.70.1) · Designrichtlinie Reiselogbuch 3.58.4 · Zusammenarbeit allgemein 3.19.0

**P-123 – Korrekturen aus dem Usertest P-123** (Rückmeldung nicht ok zu /2 und /3, Nutzer 22.11.2026, Sitzung 0159; Nachbau, Ursachen und Vorschlag in Sitzung 0160,
Vorschlag und Wortlaut bestätigt 23.11.2026 – AppDesign `arbeit/0160 P-123 Vorschlag.md`; gebaut in Sitzung 0161).

- **P-123/F-1 Hinweisfenster über der Vorschau am iPad schmal:** der Dateiname brach in 2–3 Zeilen um, das Fenster blieb 360 px breit. Ursache: `alert` maß die
  Breite (`fitFileName`) nur beim Öffnen, die AD-Bean `notice` setzt den Dateinamen erst danach ein. Jetzt misst `alert` neu, sobald sich der Inhalt des offenen
  Fensters ändert (AppDesign 4.70.1, `createAlert`).
- **P-123/F-2 Ergebnisfenster am iPhone verschieden hoch:** direkt über Teilen stand das Ergebnis im Fenster `dlg` (am iPhone ein Blatt in voller Höhe), aus der
  Vorschau im Hinweisfenster. Jetzt steht das Ergebnis jeder Ausgabe auf jedem Weg im Hinweisfenster, so hoch wie nötig (`showOutputResult` immer `inform`,
  `exportPdf` über `#msg`; Designrichtlinie allgemein 10 und 7).
- **P-123/F-3 Backup ohne Hinweis:** nach einer Ausgabe (Fenster mit Erinnerung, geschlossen) zeigte jedes spätere Backup keinen Hinweis, weil `saveBackup` das
  geschlossene Fenster nach `#reminder` fragte. Jetzt `saveBackup(anchor, { inBox })`: der Hinweis ‚Backup‘ kommt immer, außer die Erinnerung zeigt das Ergebnis
  selbst – damit öffnet sich über der Vorschau auch kein zweites Fenster ‚Backup‘. Vom Nutzer als erledigt betrachtet (23.11.2026), die Korrektur bleibt ohne eigenen
  Testfall.
- **Prüfungen:** `ablauf-p120` neue Teile P-123/F-1, P-123/F-2, P-123/F-3 – rot gegen 3.58.3 in Chromium und WebKit (12 / 5 / 4 Fehler), mit der Korrektur grün;
  angepasst `ablauf-p120` (P-122/F-2, P-120/F-3), `ablauf-sperre`, `ablauf-gesamt` (`checkDateiname` für Ausgabe HTML/PDF im Hinweisfenster `#msg`); im ersten Bau rot und nachgezogen: `regeln-ablauf` schließt nach PDF das
  Hinweisfenster (Lücke aus 0160), die Gegenprobe APD-116/B-7 in `ablauf-gesamt` zählt B-1 oder B-2 (im schmalen Hinweisfenster beginnt der Name im Satz in WebKit
  zufällig am Zeilenanfang, gemeldet wird dann der Umbruch im Namen).
- AD-Bean: `alert` (neue Eigenschaft in AppDesign 4.70.1: misst neu, wenn sich der Inhalt ändert); Ergebnis und Erinnerung weiter über `notice`.

**Warum die Prüfungen es übersahen:** `checkDateiname` prüfte die Breite nur auf dem direkten Weg (Fenster `dlg`), nicht über der Vorschau; die Backup-Prüfungen
starteten nie nach einer Ausgabe; die Höhe des Ergebnisfensters wurde nicht zwischen den Wegen verglichen.

Testfälle P-124 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Für P-124/1 bis P-124/3 ein nicht gesperrtes Reiselogbuch mit langem Titel verwenden
(z. B. ‚Test‘); heute **noch kein Backup** erstellen, sonst fehlt die Erinnerung (‚Backup erstellen‘ erst in P-124/3). P-124 ersetzt die offenen Punkte von P-123 (/2 und /3).

**P-124/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.58.4 · erstellt am … · AppDesign 4.70.1‘. Automatisch geprüft in `version-regeln`.

**P-124/1 – Dateiname in einer Zeile über der Vorschau (iPad)**
1. iPad quer, hell; ‚Test‘ öffnen, oben Teilen → ‚Vorschau‘.
2. Teilen der Vorschau antippen, im Teilen-Menü ‚In Dateien sichern‘ wählen und sichern.
3. Erwartet: über der Vorschau das Hinweisfenster ‚Ausgabe V…‘ mit ‚✅ Teilen-Menü abgeschlossen für‘ und darunter der Dateiname **in einer Zeile**; das Fenster
   ist so breit wie dafür nötig. Mit x schließen.
4. In der Vorschau ‚PDF‘ antippen, das Drucken-Menü abbrechen.
5. Erwartet: wie in Schritt 3, der Dateiname endet auf ‚.pdf‘. Mit x schließen, Vorschau mit x schließen.
6. Dasselbe iPad hoch. Erwartet: wie in Schritt 3 und 5. Automatisch geprüft in `ablauf-p120` (P-123/F-1).

**P-124/2 – Ergebnis auf jedem Weg im Hinweisfenster (iPhone)**
1. iPhone hoch, hell; ‚Test‘ öffnen, oben Teilen → ‚HTML‘ → im Teilen-Menü ‚In Dateien sichern‘.
2. Erwartet: das Hinweisfenster ‚Ausgabe V…‘ mittig, nur so hoch wie nötig (kein Blatt in voller Höhe), mit ‚✅ Teilen-Menü abgeschlossen für‘, dem Dateinamen
   und darunter ‚💾 Denk daran, auch ein Backup zu erstellen.‘. Mit x schließen.
3. Oben Teilen → ‚Vorschau‘ → Teilen → ‚In Dateien sichern‘.
4. Erwartet: über der Vorschau dasselbe Hinweisfenster, genauso hoch wie in Schritt 2. Mit x schließen, Vorschau mit x schließen.
5. Dasselbe am iPad quer. Erwartet: wie in Schritt 2 und 4, das Hinweisfenster mittig. Automatisch geprüft in `ablauf-p120` (P-123/F-2).

**P-124/3 – Backup aus der Erinnerung ohne zweites Fenster (iPad)**
1. iPad quer, hell; ‚Test‘ → Teilen → ‚Vorschau‘ → Teilen → ‚In Dateien sichern‘.
2. Erwartet: über der Vorschau das Hinweisfenster ‚Ausgabe V…‘ mit der Erinnerung ‚💾 Denk daran, auch ein Backup zu erstellen.‘ und ‚Backup erstellen‘.
3. ‚Backup erstellen‘ antippen und im Teilen-Menü sichern.
4. Erwartet: im selben Hinweisfenster steht statt der Erinnerung ‚✅ Teilen-Menü abgeschlossen für‘ mit dem Namen des Backups; es öffnet sich **kein** zweites
   Fenster ‚Backup‘. Automatisch geprüft in `ablauf-p120` (P-122/F-2).

**AppDesign 4.70.1 – `alert` misst neu; Ergebnis auf jedem Weg im Hinweisfenster** (allgemeiner Teil von P-123/F-1 und P-123/F-2, Wortlaut Designrichtlinie 10 und 7
bestätigt 23.11.2026, Sitzung 0160).

## 3.58.3 – 22.11.2026

Reiselogbuch 3.58.3 · AppDesign 4.70.0 (Designrichtlinie allgemein 4.70.0) · Designrichtlinie Reiselogbuch 3.58.3 · Zusammenarbeit allgemein 3.19.0

**P-122 – Korrekturen aus dem Usertest P-122** (Rückmeldung nicht ok zu /2 und /4, Nutzer 22.11.2026, Sitzung 0157; umgesetzt in Sitzung 0158 – AppDesign
`arbeit/0158 P-122 Vorschlag.md`).

- **P-122/F-1 Schaltflächen der Vorschau nach der Meldung:** nach Teilen bzw. PDF aus der Vorschau und dem Schließen der Meldung blieb Teilen der Vorschau getönt
  (`.on`) statt blau gefüllt, und Teilen der Kopfzeile verlor seine Tönung als Quelle der offenen Vorschau. Ursache: `exportHtml`/`exportPdf` setzten die Quelle des
  Fensters (`adSourcehighlight.sourceItem`) auf die Schaltfläche der Vorschau, niemand gab sie beim Schließen der Meldung frei. Jetzt hält `outputSource` die
  Schaltfläche nur, solange die Meldung offen ist (`hold`/`release`), die Quelle der Vorschau bleibt (R-3.3). Dieselbe Lücke bei PDF mit behoben.
- **P-122/F-2 Hinweise mittig (R-3.10, Variante B):** das Ergebnisfenster ‚Ausgabe V…‘ (beide Kästen), die Backup-Erinnerung (im Fenster und im Hinweisfenster über
  der Vorschau) und die Backup-Kachel der Seitenleiste zeigen Text und Schaltfläche mittig. Ergebnis und Erinnerung baut jetzt die neue AD-Bean `notice` aus
  AppDesign 4.70.0 (`createNotice`, Nutzer 22.11.2026, Sitzung 0159) statt eigenem HTML (`backupReminderHtml`/`bindBackupReminder` ersetzt durch
  `showBackupReminder`); die Backup-Kachel ist mittig über AppDesign (`.bhint`). Der Hinweis ‚gesperrt‘ bleibt links (Hinweisleiste, Nutzer 22.11.2026).
- **Prüfungen:** `ablauf-p120` neuer Teil P-122/F-1 (iPad quer, iPhone hoch; Teilen gesichert, Teilen abgebrochen, PDF; Meldung schließen, Vorschau schließen) – rot
  gegen 3.58.2 (12 Fehler), jetzt grün in Chromium und WebKit; neuer Teil P-122/F-2 (Ergebnis und Erinnerung als Kästen der AD-Bean `notice` über der Vorschau und im
  Fenster, ‚Backup erstellen‘ aus der Erinnerung); R-3.10 prüft `hig.mjs` (`masseStile`) nach jedem Schritt aller Prüfungen.
- AD-Bean: `notice` (neu in AppDesign 4.70.0) für Ergebnis und Erinnerung; Quelle über die bestehende AD-Bean `sourcehighlight`, Hinweisfenster über `alert`.

**Warum die Prüfungen es übersahen:** P-122/F-1 – `ablauf-p120` (P-121/F-2) prüfte nach dem Schließen der Meldung nur, dass die Vorschau wieder da ist, nicht das
Aussehen ihrer Schaltflächen und die Quelle. P-122/F-2 – es gab keine Regel zur Ausrichtung von Schaltflächen in Hinweisen.

Testfälle P-123 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Für P-123/1 bis P-123/3 das Reiselogbuch ‚Test‘ verwenden; heute **noch kein Backup**
erstellen, sonst fehlen Kachel und Erinnerung (‚Backup erstellen‘ erst ganz zum Schluss). P-123 ersetzt die offenen Punkte von P-122 (/2 und /4).

**P-123/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.58.3 · erstellt am … · AppDesign 4.70.0‘. Automatisch geprüft in `version-regeln`.

**P-123/1 – Vorschau nach der Meldung wie beim Öffnen (iPad und iPhone)**
1. iPad quer, hell; ‚Test‘ öffnen, oben Teilen → ‚Vorschau‘. Erwartet: in der Vorschau rechts oben ‚PDF‘ und Teilen blau gefüllt; Teilen der Kopfzeile dahinter
   blau getönt.
2. Teilen der Vorschau antippen, im Teilen-Menü ‚In Dateien sichern‘ wählen und sichern.
3. Erwartet: über der Vorschau die Meldung ‚Ausgabe V…‘. Mit x schließen.
4. Erwartet: die Vorschau sieht aus wie beim Öffnen – Teilen **blau gefüllt**, ‚PDF‘ neutral.
5. Dasselbe mit ‚PDF‘ (Drucken-Menü abbrechen, Meldung mit x schließen). Erwartet: wie in Schritt 4.
6. Dasselbe am iPhone hoch. Erwartet: wie in Schritt 4. Automatisch geprüft in `ablauf-p120` (P-122/F-1).

**P-123/2 – Meldung und Erinnerung mittig (iPad und iPhone)**
1. iPad quer, hell; ‚Test‘ → Teilen → ‚Vorschau‘ → Teilen → ‚In Dateien sichern‘.
2. Erwartet: Meldung ‚Ausgabe V…‘ über der Vorschau; im oberen Kasten ‚✅ Teilen-Menü abgeschlossen für‘ und der Dateiname mittig; im unteren Kasten ‚💾 Denk daran,
   auch ein Backup zu erstellen.‘, ‚Letztes Backup erstellt am …‘ und **‚Backup erstellen‘ mittig** darunter. Mit x schließen, Vorschau mit x schließen.
3. Oben Teilen (Kopfzeile) → ‚HTML‘ → im Teilen-Menü ‚In Dateien sichern‘.
4. Erwartet: das Fenster ‚Ausgabe V…‘ – beide Kästen mit Text und ‚Backup erstellen‘ **mittig**.
5. Dasselbe am iPhone hoch. Erwartet: wie in Schritt 2 und 4. Automatisch geprüft in `hig.mjs` (R-3.10).

**P-123/3 – Backup-Kachel mittig (iPad und iPhone)**
1. iPad quer, hell; Seitenleiste ‚Reiselogbücher‘ ansehen.
2. Erwartet: unten die gelbe Kachel – ‚Letztes Backup erstellt am …‘ und darunter die blaue Schaltfläche ‚Backup erstellen‘, beide **mittig**.
3. iPhone hoch, Startliste. Erwartet: wie in Schritt 2.
4. Ein gesperrtes Reiselogbuch öffnen (oder ‚Test‘ sperren). Erwartet: der Hinweis ‚Dieses Reiselogbuch ist gesperrt.‘ steht **wie bisher** (links, x rechts).
   ‚Test‘ wieder entsperren.
5. Zum Schluss ‚Backup erstellen‘ antippen. Erwartet: die Kachel verschwindet. Automatisch geprüft in `hig.mjs` (R-3.10).

**AppDesign 4.70.0 – R-3.10 Hinweise mittig** (allgemeiner Teil von P-122/F-2, Wortlaut bestätigt 22.11.2026, Sitzung 0158).

## 3.58.2 – 22.11.2026

Reiselogbuch 3.58.2 · AppDesign 4.69.0 (Designrichtlinie allgemein 4.69.0) · Designrichtlinie Reiselogbuch 3.58.2 · Zusammenarbeit allgemein 3.19.0

**P-121 – Korrekturen aus dem Usertest P-121** (Rückmeldung nicht ok zu /5 und /8, Nutzer 22.11.2026, Sitzung 0155; umgesetzt in Sitzung 0155, Bericht AppDesign
`arbeit/0156 Bericht P-121 Korrekturen.md`). Je genau der Ablauf des Nutzers als feste Prüfung in `ablauf-p120` (rot gegen 3.58.1, Zusammenarbeit 0 Nr. 1).

- **P-121/F-1 Vorschau nach dem Sperren oben:** stand ein Reiselogbuch weiter unten (es öffnet bei den offenen Tagen, R-7.4), übernahm die gesperrte Vorschau diese
  Rollposition und stand am Ende. Jetzt beginnt die Vorschau oben, wenn ein Reiselogbuch frisch gesperrt bzw. gesperrt geöffnet wird (`lockedShown`); beim Neuaufbau
  (Drehen, Hinweis ausblenden) bleibt sie stehen.
- **P-121/F-2 Teilen und PDF aus der Vorschau (Wunsch):** die Vorschau bleibt offen, die Meldung ‚Ausgabe V…‘ steht als Hinweisfenster (AD-Bean `alert`, `inform`)
  darüber, mit der Backup-Erinnerung; nach dem Schließen der Meldung ist die Vorschau wieder da (`showOutputResult` mit `over`, `bindBackupReminder(root)`). Aus der
  Kopfzeile wie bisher: die Meldung als Fenster.
- **Prüfungen:** `ablauf-p120` neue Teile P-121/F-1 (iPad quer, iPhone hoch; Sperren über Mehr und Kontextmenü, Neuaufbau bleibt stehen) und P-121/F-2 (iPad quer,
  iPhone hoch; HTML und PDF aus der Vorschau, Meldung schließen); in Sitzung 0156 grün in Chromium und WebKit.
- AD-Bean: keine – App-Code; das Hinweisfenster ist die bestehende AD-Bean `alert`.

**Warum die Prüfungen es übersahen:** P-121/F-1 – `ablauf-sperre` und `ablauf-p120` prüften nach dem Sperren nie die Rollposition der Vorschau; gesperrt wurde nie ein
Reiselogbuch, das weiter unten geöffnet war. P-121/F-2 ist kein durchgerutschter Fehler, sondern ein neuer Wunsch – bis 3.58.1 schloss `exportHtml` die Vorschau mit Absicht.

**AppDesign 4.69.0 – APD-135/B-3.3 Schritt 2: Felder auf der Prüfseite** (Ausnahme nach Zusammenarbeit 0 Nr. 22, Nutzer 22.11.2026).

- **Prüfungen:** `bausteine-pruefseite` lädt Fassung 4.69.0 und hat den neuen Teil `felder` (ⓧ, Cursor am Ende, Feldfehler, Großschreibung, Leerzeichen, Textfeld
  wächst mit, Eingabetaste an den Feldern der Vorlage; in `alle.mjs` und `tests/README.md`, Gegenprobe `--gegenprobe pruefseite` 7 Fälle mehr). In der App fällt nichts
  weg (Nutzer 22.11.2026): die Prüfungen mit eigenen Feldern der App bleiben.
- AD-Bean: keine, weil nur Prüfungen dazukommen.

Testfälle P-122 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Für P-122/2 bis P-122/5 ein eigenes Reiselogbuch ‚Test‘ mit dem heutigen Datum anlegen
(es steht dann oben in der Liste), damit deine echten Reiselogbücher unberührt bleiben. P-122 ersetzt die offenen Punkte von P-121 (/5 und /8).

**P-122/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.58.2 · erstellt am … · AppDesign 4.69.0‘. Automatisch geprüft in `version-regeln`.

**P-122/1 – Sperren weiter unten: die Vorschau beginnt oben (iPad und iPhone)**
1. iPad quer, hell; ein langes Reiselogbuch öffnen und in der Tabelle ganz nach unten rollen.
2. Oben Mehr → ‚Reiselogbuch sperren‘.
3. Erwartet: rechts die Vorschau **ganz oben** mit der Überschrift ‚Reiselogbuch – <Titel>‘, darüber der Hinweis ‚Dieses Reiselogbuch ist gesperrt.‘. ‚Entsperren‘
   antippen, wieder ganz nach unten rollen, dann in der Seitenleiste dasselbe Reiselogbuch lange drücken → ‚Reiselogbuch sperren‘. Erwartet: wieder die Vorschau ganz oben.
4. Dasselbe am iPhone hoch. Erwartet iPhone: die Vorschau beginnt oben. Zum Schluss ‚Entsperren‘ antippen. Automatisch geprüft in `ablauf-p120` (P-121/F-1).

**P-122/2 – Teilen aus der Vorschau: die Vorschau bleibt, die Meldung steht darüber (iPad und iPhone)**
1. iPad quer, hell; ‚Test‘ öffnen, oben Teilen → ‚Vorschau‘.
2. In der Vorschau oben Teilen antippen, im Teilen-Menü ‚In Dateien sichern‘ wählen und sichern.
3. Erwartet: die Vorschau bleibt offen. Darüber steht das Hinweisfenster ‚Ausgabe V001‘ mit ‚✅ Teilen-Menü abgeschlossen für‘ und darunter dem Dateinamen ‚Reiselogbuch
   Test … V001.html‘. Nach dem Schließen der Meldung ist die Vorschau wieder da. Dasselbe am iPhone hoch. Automatisch geprüft in `ablauf-p120`
   (P-121/F-2).

**P-122/3 – PDF aus der Vorschau: die Vorschau bleibt, die Meldung steht darüber (iPad)**
1. iPad quer, hell; in der Vorschau von ‚Test‘ oben ‚PDF‘ antippen.
2. Das Drucken-Menü schließen bzw. abwarten (vom Home-Bildschirm geht es mit iOS 27 zurzeit nicht auf, RLB-124).
3. Erwartet: die Vorschau bleibt offen. Darüber steht das Hinweisfenster ‚Ausgabe V…‘ mit ‚✅ Drucken-Menü geöffnet für‘, dem Dateinamen ‚Reiselogbuch Test … V….pdf‘
   und ‚Dort über ‚Teilen‘ → ‚In Dateien sichern‘ als PDF ablegen.‘. Nach dem Schließen der Meldung ist die Vorschau wieder da. Automatisch geprüft in `ablauf-p120`
   (P-121/F-2).

**P-122/4 – Backup-Erinnerung im Hinweisfenster (iPad)**
1. iPad quer, hell, an einem Tag, an dem noch kein Backup erstellt wurde; in der Vorschau von ‚Test‘ oben Teilen → ‚In Dateien sichern‘.
2. Im Hinweisfenster über der Vorschau ‚Backup erstellen‘ antippen und das Backup sichern.
3. Erwartet: im Hinweisfenster steht ‚💾 Denk daran, auch ein Backup zu erstellen.‘ mit ‚Backup erstellen‘; danach steht dort der Dateiname des Backups, die Vorschau
   bleibt darunter offen. Automatisch geprüft in `ablauf-p120` (P-121/F-2, Meldung über der Vorschau) – das Sichern des Backups nur hier.

**P-122/5 – Ein Feld wie gewohnt: Großbuchstabe und ⓧ (iPad)** (AppDesign APD-135/B-3.3 Schritt 2)
1. iPad quer, hell; ‚Test‘ öffnen, einen Tag antippen.
2. Ins Feld ‚Verlauf‘ ‚heute am see‘ tippen; danach rechts im Feld das graue ⓧ antippen.
3. Erwartet: im Feld steht ‚Heute am see‘ (Großbuchstabe am Anfang); solange etwas drinsteht, steht rechts im Feld das graue ⓧ; nach dem Antippen ist das Feld leer,
   die Tastatur bleibt offen. Danach das Fenster mit x schließen (fragt die App nach: ‚Änderungen verwerfen‘). Automatisch geprüft in `bausteine-pruefseite`
   (Teil `felder`) und in `regeln-ablauf`. Zum Schluss ‚Test‘ löschen und die Dateien aus P-122/2 und P-122/3 in der Dateien-App löschen.

## 3.58.1 – 22.11.2026

Reiselogbuch 3.58.1 · AppDesign 4.68.1 (Designrichtlinie allgemein 4.68.1) · Designrichtlinie Reiselogbuch 3.58.1 · Zusammenarbeit allgemein 3.19.0

**P-120 – Korrekturen aus dem Usertest P-120** (Rückmeldung nicht ok, Nutzer 22.11.2026, Sitzung 0153; Entscheidungen Sitzung 0154 – AppDesign
`arbeit/0154 P-120 Korrekturen.md`). Je genau der Ablauf des Nutzers als feste Prüfung `ablauf-p120` (rot gegen 3.58.0 in Chromium und WebKit, Zusammenarbeit 0 Nr. 1).

- **P-120/F-1 Text nur in Eingabefeldern auswählbar (AppDesign 4.68.1, neue Regel R-1.15):** langes Drücken, Doppeltippen und Ziehen markieren außerhalb der
  Eingabefelder nichts mehr und zeigen keine Lupe – auch nicht auf dem Text der Backup-Kachel, auf der Lücke zwischen zwei Kacheln, auf Titeln, Jahresköpfen,
  dem Hinweis ‚gesperrt‘ und den Beschriftungen in den Fenstern. Wählbar bleiben die Eingabefelder und die Vorschau der Ausgabe (Lesetext zum Kopieren, HIG ‚Labels‘).
- **P-120/F-2 Liste springt nicht mehr:** Sperren und Entsperren einer Kachel weiter oben (Kontextmenü, Wischen) machen dieses Reiselogbuch zum aktiven – am iPad
  wird es angezeigt, am iPhone bleibt die Startliste stehen. Dieselbe Lücke ebenso behoben (Zusammenarbeit 0 Nr. 1): ‚Reiselogbuch einstellen‘ aus der Liste wird nach
  dem Sichern das aktive und angezeigt; ‚Reiselogbuch löschen‘ einer anderen Kachel lässt die Liste stehen, das aktive bleibt. **Auch behoben (gleiche Ursache, nicht
  gemeldet):** ‚Reiselogbuch einstellen‘ ohne Sichern (x) ließ die Liste ebenfalls ans Ende springen – jetzt bleibt sie stehen.
- **P-120/F-3 Ausgabe-Nummer:** ‚Ausgabe V…‘ zählt erst hoch, wenn die Datei übergeben ist (Teilen-Menü abgeschlossen bzw. geladen); abgebrochen oder gescheitert zählt
  nicht. PDF zählt erst, wenn das Drucken-Menü wirklich aufgeht (`beforeprint`) – übergeht iOS das Drucken in der App vom Home-Bildschirm (RLB-124), bleibt die Nummer.
  Abbrechen im Drucken-Menü lässt sich nicht erkennen und zählt.
- **P-120/F-4 Hinweis ‚gesperrt‘:** steht beim Rollen fest unter der Kopfzeile, die Vorschau läuft darunter durch. Rechts im Hinweis x ‚Hinweis ausblenden‘ (runde
  Schaltfläche, auf derselben Mitte wie ‚Entsperren‘); danach steht das Schloss vor dem Titel in der Kopfzeile. Der Hinweis bleibt weg beim Drehen und Neuaufbau und
  erscheint wieder beim nächsten Öffnen, nach erneutem Sperren und nach dem Neustart (Muster AppDesign `arbeit/P-120/index.html`, HIG ‚Offering help‘, ‚Feedback‘).
- **Prüfungen:** neu `ablauf-p120` (Teile P-120/F-1 bis P-120/F-4, je mit den Grundregeln; in `alle.mjs` geteilt nach `PRUEF_TEIL`). Die Prüfung R-1.15 in `hig.mjs`
  (AppDesign 4.68.1) prüft jeden sichtbaren Text jeder Ansicht.
- AD-Bean: keine – App-Code (P-120/F-2 bis P-120/F-4); P-120/F-1 in AppDesign `design.css` (Grundeinstellung der Seite).

**Warum die Prüfungen es übersahen:** P-120/F-1 – `hig.mjs` prüfte die Textauswahl nur an Schaltflächen (R-3.6), nicht an anderem Text. P-120/F-2 – `ablauf-sperre` sperrte nur die
aktive bzw. eine sichtbare Kachel; die Liste war nie gerollt. P-120/F-3 – `ablauf-sperre` prüfte nur das gesicherte Teilen, nicht den Abbruch. P-120/F-4 – die Vorschau war in der
Prüfung nie gerollt.

Testfälle P-121 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Für P-121/5 bis P-121/8 ein eigenes Reiselogbuch ‚Test‘ mit dem heutigen Datum anlegen
(es steht dann oben in der Liste), damit deine echten Reiselogbücher unberührt bleiben.

**P-121/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.58.1 · erstellt am … · AppDesign 4.68.1‘. Automatisch geprüft in `version-regeln`.

**P-121/1 – Backup-Kachel und Lücken markieren nichts (iPad)**
1. iPad quer, hell; die Backup-Kachel unten in der Seitenleiste ist zu sehen (‚Letztes Backup erstellt am …‘).
2. Lange auf den Text der Backup-Kachel drücken; danach mitten in der Seitenleiste lange auf die Lücke zwischen zwei Kacheln drücken und den Finger etwas ziehen.
3. Erwartet: keine Lupe, nichts wird markiert, nichts lässt sich verschieben. Automatisch geprüft in `ablauf-p120` (P-120/F-1).

**P-121/2 – Titel, Hinweis und Fenster markieren nichts (iPhone)**
1. iPhone hoch, hell; lange auf den Titel ‚Reiselogbücher‘ und auf einen Jahreskopf drücken.
2. Ein Reiselogbuch öffnen, einen Tag antippen und im Fenster lange auf eine Beschriftung (z. B. ‚Verlauf‘ über dem Feld) drücken.
3. Erwartet: keine Lupe, nichts wird markiert. Automatisch geprüft in `ablauf-p120` (P-120/F-1) und in `hig` (R-1.15, jede Ansicht).

**P-121/3 – Eingabefelder bleiben wie gewohnt (iPad und iPhone)**
1. iPad quer bzw. iPhone hoch, hell; ein Reiselogbuch öffnen, einen Tag antippen.
2. Im Feld ‚Verlauf‘ lange drücken, ein Wort markieren, ‚Kopieren‘ und an anderer Stelle im Feld ‚Einsetzen‘; danach ein paar Zeichen tippen.
3. Erwartet: Lupe, Markierung und das Bearbeiten-Menü wie gewohnt; der Text lässt sich markieren, kopieren, einsetzen und tippen. Danach das Fenster mit x ohne
   Sichern schließen. Automatisch geprüft in `ablauf-p120` (Felder wählbar) – das Verhalten am Gerät nur hier.

**P-121/4 – Vorschau bleibt markierbar (iPad)**
1. iPad quer, hell; ein Reiselogbuch öffnen, oben Teilen → ‚Vorschau‘.
2. Lange auf ein Wort im Text der Vorschau drücken.
3. Erwartet: das Wort wird markiert, ‚Kopieren‘ steht zur Wahl. Automatisch geprüft in `ablauf-p120` (Vorschau ausgenommen).

**P-121/5 – Sperren weiter oben: die Liste springt nicht (iPad und iPhone)**
1. iPad quer, hell; die Seitenleiste ganz nach unten rollen und das unterste Reiselogbuch antippen (es ist blau).
2. Die Seitenleiste ganz nach oben rollen, ‚Test‘ lange drücken → ‚Reiselogbuch sperren‘.
3. Erwartet iPad: die Liste bleibt stehen, ‚Test‘ ist blau, rechts steht die Vorschau mit ‚Dieses Reiselogbuch ist gesperrt.‘. ‚Test‘ lange drücken → ‚Reiselogbuch
   entsperren‘: die Liste bleibt stehen, rechts ‚Test‘ offen.
4. Dasselbe am iPhone hoch in der Startliste (vorher das unterste öffnen und zurück). Erwartet iPhone: die Startliste bleibt stehen. Automatisch geprüft in `ablauf-p120`
   (P-120/F-2, iPad quer, iPad hoch, iPhone hoch).

**P-121/6 – Einstellen weiter oben (iPad)**
1. iPad quer, hell; das unterste Reiselogbuch antippen, die Seitenleiste ganz nach oben rollen.
2. ‚Test‘ lange drücken → ‚Reiselogbuch einstellen‘ → x (ohne Änderung). Danach nochmals ‚Test‘ lange drücken → ‚Reiselogbuch einstellen‘, den Titel auf ‚Test 2‘ ändern
   → Häkchen.
3. Erwartet: nach x bleibt die Liste stehen, rechts weiter das unterste Reiselogbuch. Nach dem Häkchen bleibt die Liste stehen, ‚Test 2‘ ist blau und rechts geöffnet.
   Automatisch geprüft in `ablauf-p120` (P-120/F-2).

**P-121/7 – Löschen weiter oben (iPad)**
1. iPad quer, hell; das unterste Reiselogbuch antippen, die Seitenleiste ganz nach oben rollen.
2. ‚Test 2‘ lange drücken → ‚Reiselogbuch löschen‘ → ‚Reiselogbuch löschen‘.
3. Erwartet: ‚Test 2‘ ist weg, die Liste bleibt stehen, rechts weiter das unterste Reiselogbuch (blau, wenn man nach unten rollt). Automatisch geprüft in `ablauf-p120`
   (P-120/F-2).

**P-121/8 – Teilen abgebrochen zählt nicht (iPad)**
1. iPad quer, hell; ein Reiselogbuch ‚Test‘ anlegen und öffnen, oben Teilen → ‚HTML‘.
2. Im Teilen-Menü ‚Abbrechen‘ (bzw. daneben tippen), die Meldung schließen; nochmals Teilen → ‚HTML‘.
3. Erwartet: beide Male oben ‚Ausgabe V001‘ und ‚⚠️ Teilen-Menü abgebrochen – nicht gespeichert: Reiselogbuch Test … V001‘. Beim zweiten Mal ‚In Dateien sichern‘
   wählen, danach nochmals Teilen → ‚HTML‘. Erwartet: jetzt ‚Ausgabe V002‘. Automatisch geprüft in `ablauf-p120` (P-120/F-3). Zum Schluss ‚Test‘ löschen und die
   Datei in der Dateien-App löschen.

**P-121/9 – PDF ohne Drucken-Menü zählt nicht (iPad, App vom Home-Bildschirm)**
1. iPad quer, hell; ein Reiselogbuch öffnen, oben Teilen → ‚PDF (mit iOS 27 zurzeit nicht möglich)‘; die Nummer in der Meldung ‚Ausgabe V…‘ merken, Meldung schließen.
2. Oben Teilen → ‚HTML‘, im Teilen-Menü ‚Abbrechen‘.
3. Erwartet: das Drucken-Menü geht nicht auf; die Meldung bei ‚HTML‘ nennt dieselbe Nummer wie bei ‚PDF‘ (nicht hochgezählt). Automatisch geprüft in `ablauf-p120`
   (P-120/F-3, PDF ohne und mit Drucken-Menü) – ob iOS dabei kein `beforeprint` schickt, zeigt nur das Gerät.

**P-121/10 – Hinweis ‚gesperrt‘ bleibt beim Rollen stehen (iPad und iPhone)**
1. iPad quer, hell; ein Reiselogbuch sperren und öffnen.
2. In der Vorschau nach unten rollen.
3. Erwartet: der orange Hinweis ‚Dieses Reiselogbuch ist gesperrt.‘ bleibt direkt unter der Kopfzeile stehen, die Vorschau läuft darunter durch. Dasselbe am
   iPhone hoch. Automatisch geprüft in `ablauf-p120` (P-120/F-4).

**P-121/11 – Hinweis ausblenden (iPad und iPhone)**
1. iPad quer, hell; das gesperrte Reiselogbuch aus P-121/10 ist offen.
2. Rechts im Hinweis x ‚Hinweis ausblenden‘ antippen; danach ein anderes Reiselogbuch öffnen und wieder das gesperrte.
3. Erwartet: nach x ist der Hinweis weg, in der Kopfzeile steht das Schloss vor dem Titel; beim erneuten Öffnen ist der Hinweis wieder da. Am iPhone hoch steht x
   rechts in der Zeile von ‚Entsperren‘. Automatisch geprüft in `ablauf-p120` (P-120/F-4). Zum Schluss ‚Entsperren‘ antippen.

## 3.58.0 – 21.11.2026

Reiselogbuch 3.58.0 · AppDesign 4.68.0 (Designrichtlinie allgemein 4.68.0) · Designrichtlinie Reiselogbuch 3.58.0 · Zusammenarbeit allgemein 3.19.0

**RLB-125 – Reiselogbuch sperren** (Nutzer 18.11.2026, Sitzung 0127; geklärt in 0148 bis 0150, Muster 6 und 7 ok; RLB-125/J-12 und Bau bestätigt in Sitzung 0152 –
AppDesign `arbeit/0152 RLB-125 Bau-Frage.md`).

- **Sperren und Entsperren:** Kontextmenü und Wischen auf der Kachel ‚Reiselogbuch sperren‘ (`lock`) bzw. ‚Reiselogbuch entsperren‘ (`lock-open`), im nicht
  gesperrten Reiselogbuch auch Mehr → ‚Reiselogbuch sperren‘; wirkt sofort, ohne Abfrage. Sperren und Entsperren zählen als Änderung (‚geändert am …‘, RLB-125/J-11).
- **Kachel:** gesperrt `lock` klein vor dem Titel – so hoch wie die Großbuchstaben, mittig, in der Farbe des Titels (RLB-125/J-9); nicht gesperrt kein Symbol.
- **Gesperrt geöffnet:** statt Tabelle bzw. Kästen nur die Vorschau als Seite – kein Fenster, kein x; sie bleibt nach jeder Ausgabe, nach Backup, Wechsel, Drehen und
  Neustart (RLB-125/J-7). Oben ‚PDF‘ und Teilen (blau gefüllt), kein Mehr (RLB-125/J-8). Darüber der Hinweis mit orangem `lock`: ‚Dieses Reiselogbuch ist gesperrt. Es lässt sich lesen
  und ausgeben, aber nicht ändern oder löschen.‘ und ‚Entsperren‘ hell mit blauer Schrift (RLB-125/J-5, RLB-125/J-6). Fazit und Gesamtausgaben stehen gesperrt nur in der Vorschau.
- **iPhone hoch:** der Hinweis geht über die ganze Breite, ‚Entsperren‘ darunter; die Vorschau ist 960 px breit und wird seitlich gewischt (Muster 7).
- **Kontextmenü und Wischen gesperrt:** nur ‚Reiselogbuch entsperren‘ bzw. ‚Entsperren‘ – ‚Einstellen‘ und ‚Löschen‘ sind ausgeblendet, nicht blass (RLB-125/J-12, R-4.10,
  HIG ‚Context menus‘). Ein gesperrtes Reiselogbuch lässt sich nicht löschen.
- **Lösch-Abfrage (RLB-125/L-4, RLB-125/L-5):** ‚‚Toskana‘ mit allen 42 Einträgen löschen? Das kann nicht rückgängig gemacht werden.‘ (‚mit 1 Eintrag‘, ohne Einträge ‚‚…‘ ohne
  Einträge löschen? …‘). ‚Erst Backup erstellen‘ (blau) steht nur mit Einträgen und ohne Backup heute auf diesem Gerät; danach kommt dieselbe Abfrage wieder, nach einem
  gesicherten Backup ohne diese Schaltfläche. Darunter ‚Reiselogbuch löschen‘ (rot) und ‚Abbrechen‘ (R-4.3).
- **Backup und Abgleich:** die Sperre steht im Backup; alte Backups ohne Sperre gelten als nicht gesperrt (`normalize`). Abgleich mit `protect` (AppDesign 4.68.0):
  ein gesperrtes Reiselogbuch wird nie gelöscht – auf dem Gerät, das es gelöscht hat, kommt es gesperrt zurück (15.18 Fall 23); im Abgleichbericht ‚Gesperrt: ja‘ bzw. ‚–‘.
  ‚Ersetzen‘ nennt ‚Darunter N gesperrte Reiselogbücher.‘ (RLB-125/J-3).
- **Prüfungen:** neu `ablauf-sperre` (RLB-125/T-1 bis RLB-125/T-7, RLB-125/T-9, RLB-125/T-11, RLB-125/T-12 je Ansicht mit den Grundregeln; Gegenprobe `PRUEF_GEGENPROBE=sperre`, RLB-125/T-10);
  `abgleich-regeln` mit den Fällen 21–23 und der Gegenprobe `PRUEF_GEGENPROBE=abgleich:23`; `bausteine-pruefseite` (Teil `menue`) mit R-4.14 (RLB-125/T-13).
  Sollwerte mit ‚Reiselogbuch sperren‘ in `ablauf-gesamt`, `ablauf-einstellen`, `ablauf-preis-km`, `ablauf-seitenleiste-kontextmenue`; `ablauf-texte-ablaeufe` lässt
  ‚sperren‘ bei R-4.11 aus (öffnet kein Fenster); `ablauf-wischen` mit drei Kapseln (Wischweg 150 px).
- **Kontextmenü am iPhone quer (AppDesign 4.68.0, R-4.2):** mit drei Punkten passt das Menü an der obersten und an der letzten Kachel weder darunter noch darüber –
  es steht dann rechtsbündig auf der Kachel, die Liste bleibt stehen (Wortlaut freigegeben 22.11.2026, Sitzung 0153 – AppDesign
  `arbeit/0153 RLB-125 Kontextmenue iPhone quer.md`); geprüft in `kontextmenue-regeln`.
- AD-Bean: keine – in AppDesign (`createSync` mit `protect`).

Testfälle P-120 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Für P-120/7 und P-120/8 ein eigenes Reiselogbuch ‚Test‘ anlegen, damit deine echten
Reiselogbücher unberührt bleiben.

**P-120/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.58.0 · erstellt am … · AppDesign 4.68.0‘. Automatisch geprüft in `version-regeln`.

**P-120/1 – Sperren über das Kontextmenü (iPad)**
1. iPad quer, hell; in der Seitenleiste lange auf die Kachel eines Reiselogbuchs drücken.
2. Im Kontextmenü ‚Reiselogbuch sperren‘ antippen.
3. Erwartet: auf der Kachel steht ein kleines Schloss vor dem Titel, so hoch wie die Großbuchstaben. Rechts steht nur die Vorschau mit dem orangen Hinweis ‚Dieses
   Reiselogbuch ist gesperrt. Es lässt sich lesen und ausgeben, aber nicht ändern oder löschen.‘ und der Schaltfläche ‚Entsperren‘; oben ‚PDF‘ und das blaue Teilen,
   kein ‚…‘. Keine Tabelle, kein Fenster. Automatisch geprüft in `ablauf-sperre` (RLB-125/T-1, RLB-125/T-2, RLB-125/T-4).

**P-120/2 – Ausgabe bei gesperrtem Reiselogbuch (iPad)**
1. iPad quer, hell; das gesperrte Reiselogbuch aus P-120/1 ist offen.
2. Oben das blaue Teilen antippen, im Teilen-Menü ‚In Dateien sichern‘ wählen oder abbrechen; dann das Fenster mit x schließen.
3. Erwartet: das Fenster ‚Ausgabe V…‘ erscheint über der Vorschau; nach x ist wieder nur die Vorschau mit dem Hinweis zu sehen, keine Tabelle. Automatisch geprüft
   in `ablauf-sperre` (RLB-125/T-3).

**P-120/3 – Kontextmenü und Wischen gesperrt (iPad)**
1. iPad quer, hell; lange auf die Kachel des gesperrten Reiselogbuchs drücken, danach das Menü schließen.
2. Auf derselben Kachel nach links wischen.
3. Erwartet: das Kontextmenü zeigt nur ‚Reiselogbuch entsperren‘ – kein ‚Reiselogbuch einstellen‘, kein ‚Reiselogbuch löschen‘. Beim Wischen erscheint nur die Kapsel
   ‚Entsperren‘. Automatisch geprüft in `ablauf-sperre` (RLB-125/T-5).

**P-120/4 – Entsperren (iPad)**
1. iPad quer, hell; das gesperrte Reiselogbuch ist offen.
2. Im Hinweis ‚Entsperren‘ antippen.
3. Erwartet: sofort die normale Seite mit der Tabelle und oben ‚…‘; das Schloss auf der Kachel ist weg; auf der Kachel ‚geändert am <heute> … · iPad‘. Danach über
   ‚…‘ → ‚Reiselogbuch sperren‘ wieder sperren: sofort wieder nur die Vorschau. Automatisch geprüft in `ablauf-sperre` (RLB-125/T-6).

**P-120/5 – iPhone hoch: gesperrt öffnen und seitlich wischen**
1. iPhone hoch, hell; in der Startliste ein Reiselogbuch lange drücken und ‚Reiselogbuch sperren‘ wählen, dann die Kachel antippen.
2. In der Vorschau nach links wischen.
3. Erwartet: oben ‚PDF‘ und das blaue Teilen; der orange Hinweis geht über die ganze Breite, ‚Entsperren‘ steht darunter; die Vorschau rollt seitlich, Wörter sind nicht
   zerrissen, Kopfzeile und Hinweis bleiben stehen. Automatisch geprüft in `ablauf-sperre` (RLB-125/T-11). Danach ‚Entsperren‘ antippen.

**P-120/6 – Lösch-Abfrage mit Zahl der Einträge (iPad)**
1. iPad quer, hell; ein nicht gesperrtes Reiselogbuch mit Einträgen öffnen.
2. Oben ‚…‘ → ‚Reiselogbuch löschen‘ antippen.
3. Erwartet: ‚‚<Titel>‘ mit allen N Einträgen löschen? Das kann nicht rückgängig gemacht werden.‘ (N = erfasste Tage). Wurde heute auf diesem iPad noch kein Backup
   erstellt, stehen darunter ‚Erst Backup erstellen‘ (blau), ‚Reiselogbuch löschen‘ (rot) und ‚Abbrechen‘, sonst nur ‚Reiselogbuch löschen‘ und ‚Abbrechen‘.
   ‚Abbrechen‘ antippen – nichts wird gelöscht. Automatisch geprüft in `ablauf-sperre` (RLB-125/T-12).

**P-120/7 – Abgleich: gesperrt geht vor gelöscht (iPad und iPhone)**
1. Auf dem iPad ein Reiselogbuch ‚Test‘ anlegen, ‚Backup erstellen‘ → ‚In Dateien sichern‘ (iCloud Drive); auf dem iPhone ‚Backup laden‘ → diese Datei → ‚Abgleichen‘.
2. Auf dem iPad ‚Test‘ sperren (Kontextmenü), auf dem iPhone danach ‚Test‘ löschen. Auf dem iPhone ‚Backup erstellen‘ → sichern; auf dem iPad ‚Backup laden‘ → diese Datei →
   ‚Abgleichen‘ → ‚Abgleichbericht anzeigen‘.
3. Erwartet auf dem iPad: ‚Test‘ bleibt, gesperrt; im Abgleichbericht unter ‚Hinweise‘ ‚Auf dem iPhone gelöscht, auf diesem iPad gesperrt: Test – bleibt erhalten.‘
4. Auf dem iPad ‚Backup erstellen‘ → sichern; auf dem iPhone ‚Backup laden‘ → diese Datei → ‚Abgleichen‘ → ‚Abgleichbericht anzeigen‘.
5. Erwartet auf dem iPhone: ‚Test‘ ist wieder da, gesperrt; im Abgleichbericht die Zeile ‚neu angelegt‘ und unter ‚Hinweise‘ ‚Auf dem iPad gesperrt, auf diesem
   iPhone gelöscht: Test – wiederhergestellt.‘ Automatisch geprüft in `abgleich-regeln` (15.18 Fall 23).

**P-120/8 – ‚Ersetzen‘ nennt die gesperrten (iPad)**
1. iPad quer, hell; ‚Test‘ ist gesperrt (aus P-120/7).
2. Seitenleiste ‚…‘ → ‚Backup laden‘ → eine Backup-Datei wählen; die Abfrage lesen, dann ‚Abbrechen‘.
3. Erwartet: in der Kachel ‚Ersetzen‘ ‚Alle Daten auf diesem iPad werden durch das Backup ersetzt. Darunter 1 gesperrtes Reiselogbuch.‘ (bei mehreren ‚Darunter N
   gesperrte Reiselogbücher.‘); nach ‚Abbrechen‘ ist nichts geändert. Automatisch geprüft in `abgleich-regeln` (‚Darunter 2 gesperrte Reiselogbücher.‘). Zum
   Schluss ‚Test‘ auf beiden Geräten entsperren und löschen.

**P-120/9 – Kontextmenü am iPhone quer**
1. iPhone quer, hell; in der Startliste ganz nach oben rollen und lange auf die oberste Kachel drücken.
2. Das Menü ansehen, dann daneben tippen; danach ganz nach unten rollen und lange auf die letzte Kachel drücken.
3. Erwartet: das Kontextmenü mit ‚Reiselogbuch einstellen‘, ‚Reiselogbuch sperren‘ und rot ‚Reiselogbuch löschen‘ steht rechts auf der Kachel (oben bündig mit ihr bzw.
   über der Backup-Kachel); die Liste rückt nicht, Titel und Datum der Kachel bleiben ganz zu sehen; nach dem Schließen springt nichts. Automatisch geprüft in
   `kontextmenue-regeln` (iPhone quer, 3 bis 12 Einträge).

## 3.57.12 – 21.11.2026

Reiselogbuch 3.57.12 · AppDesign 4.67.2 (Designrichtlinie allgemein 4.67.2) · Designrichtlinie Reiselogbuch 3.57.12 · Zusammenarbeit allgemein 3.19.0

**Korrekturen aus Usertest P-118** (AppDesign 4.67.2: P-118/F-1, P-118/F-2; P-118/1 nicht ok, Nutzer 21.11.2026, Sitzung 0147).

- **App:** jede gedrückte Schaltfläche hebt sich als helle Fläche mit Schatten und wird größer (1,3-fach, höchstens 24 px breiter), nicht mehr nur in den Leisten –
  vorher wurden z. B. die Vorschläge im Fenster eines Tages und ‚Backup erstellen‘ nur blass. Smileys und Wetter (Auswahl-Kapsel) werden weiter blass (R-3.6).
- **Texte:** ‚Schaltfläche‘ statt ‚Knopf‘ in Kommentaren von `index.html`, PROMPT, Designrichtlinie Reiselogbuch und Prüfungen (R-10.9).
- **Prüfungen:** `ablauf-beruehren` drückt den Vorschlag ‚Weiterfahrt nach …‘ im Fenster eines Tages (rot gegen 3.57.11); `doku-regeln` mit `checkBegriffe`.
- AD-Bean: keine – in AppDesign.

Testfälle P-119 (Schritt für Schritt, Zusammenarbeit allgemein 3.19.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Link des Katalogs (in Safari): https://g811141a.github.io/AppDesign/katalog/index.html

**P-119/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.12 · erstellt am … · AppDesign 4.67.2‘. Automatisch geprüft in `version-regeln`.

**P-119/1 – Katalog: Mehr-Schaltfläche hebt sich (P-118/F-1)**
1. iPad quer, hell; in Safari den Link des Katalogs öffnen, ganz neu laden; in der Seitenleiste unter ‚Aktionen und Menüs‘ ‚Hervorgehobene Quelle‘ antippen.
2. Unter ‚Ausprobieren‘ auf ‚…‘ rechts neben ‚Zweite Schaltfläche‘ den Finger etwa 1 s liegen lassen, dann seitlich mehr als einen Fingerbreit wegziehen und loslassen.
3. Erwartet: solange der Finger liegt, hebt sich ‚…‘ als helle Fläche mit Schatten und wird größer – wie ‚…‘ oben in der Seitenleiste; sie wird nicht blass. Nach dem
   Wegziehen senkt sie sich, es öffnet sich kein Menü. Automatisch geprüft in `bean-katalog` (APD-140/Z-7).

**P-119/2 – App: Schaltfläche außerhalb der Leisten hebt sich (P-118/F-1)**
1. iPad quer, hell; ein Reiselogbuch öffnen und einen Tag antippen (Fenster des Tages).
2. Unter ‚Verlauf‘ auf den Vorschlag ‚Weiterfahrt nach …‘ den Finger etwa 1 s liegen lassen, seitlich wegziehen und loslassen.
3. Erwartet: solange der Finger liegt, hebt sich ‚Weiterfahrt nach …‘ als helle Fläche mit Schatten und wird etwas größer; sie wird nicht blass. Nach dem Wegziehen
   wird nichts eingefügt. Automatisch geprüft in `ablauf-beruehren` (Schritt ‚Schaltfläche außerhalb der Leisten‘).

**P-119/3 – App: Smiley wird blass wie bisher (P-118/F-1, Ausnahme Auswahl-Kapsel)**
1. iPhone hoch, hell; ein Reiselogbuch öffnen und einen Tag antippen.
2. In der Smiley-Leiste bei ‚Wie war was?‘ einen Smiley kurz antippen (nicht halten).
3. Erwartet: der Smiley wird kurz blass, hebt sich nicht und wird nicht größer; er wird in ‚Wie war was?‘ eingefügt. Automatisch geprüft in `ablauf-beruehren`
   (Kapsel ‚Wetter‘ blass nach 80 ms, Smiley-Leiste R-3.5).

**P-119/4 – Katalog: ‚Schaltfläche‘ statt ‚Knopf‘ (P-118/F-2)**
1. iPad quer, hell; Katalog wie in P-119/1, Seite ‚Hervorgehobene Quelle‘.
2. Die Beschriftungen unter ‚Ausprobieren‘ lesen.
3. Erwartet: ‚Erste Schaltfläche‘ und ‚Zweite Schaltfläche‘, in der Liste darunter ‚Fenster-Quelle: erste Schaltfläche‘ und ‚Fenster-Quelle: zweite Schaltfläche‘;
   nirgends ‚Knopf‘. Automatisch geprüft in `doku-regeln` (`checkBegriffe`, R-10.9).

## 3.57.11 – 21.11.2026

Reiselogbuch 3.57.11 · AppDesign 4.67.1 (Designrichtlinie allgemein 4.67.1) · Designrichtlinie Reiselogbuch 3.57.11 · Zusammenarbeit allgemein 3.18.0

**Korrekturen aus Usertest P-117** (AppDesign 4.67.1: P-117/F-1, P-117/F-2; P-117/1 und P-117/4 nicht ok, Nutzer 21.11.2026, Sitzung 0147).

- **App:** langes Drücken auf eine Schaltfläche markiert keinen Text mehr und zeigt keine Lupe – vorher waren u. a. ‚Backup erstellen‘, ‚Abgleichen‘, ‚Ersetzen‘,
  ‚Abbrechen‘, ‚Abgleichbericht anzeigen‘, das Feld ‚Fazit‘ und ‚Reiselogbuch löschen‘ wählbar (AppDesign: `button` in `design.css`, R-3.6). Sonst unverändert.
- **Katalog (AppDesign):** Mehr-Knopf auf ‚Hervorgehobene Quelle‘ rund; Knöpfe und Kacheln unter ‚Ausprobieren‘ ohne Textauswahl.
- **Prüfungen:** `hig` (R-3.1 jede Icon-Schaltfläche für sich allein ein Kreis, R-3.6 jede Schaltfläche ohne Textauswahl, in jeder Ansicht), `bean-katalog`
  (APD-140/Z-6, Safari-Modell) über die Fassung 4.67.1 – beide rot gegen 4.67.0.
- AD-Bean: keine, weil `button` ein Grundstil von `design.css` ist und sich sonst nur die Katalogseite ändert – in AppDesign.

Testfälle P-118 (Schritt für Schritt, Zusammenarbeit allgemein 3.18.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Link des Katalogs (in Safari): https://g811141a.github.io/AppDesign/katalog/index.html

**P-118/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.11 · erstellt am … · AppDesign 4.67.1‘. Automatisch geprüft in `version-regeln`.

**P-118/1 – Katalog: Mehr-Knopf rund (P-117/F-1)**
1. iPad quer, hell; in Safari den Link des Katalogs öffnen, ganz neu laden; in der Seitenleiste unter ‚Aktionen und Menüs‘ ‚Hervorgehobene Quelle‘ antippen.
2. Unter ‚Ausprobieren‘ den Knopf ‚…‘ rechts neben ‚Zweiter Knopf‘ ansehen.
3. Erwartet: ‚…‘ ist ein Kreis (gleich breit wie hoch), nicht oval. Automatisch geprüft in `bean-katalog` (Grundregeln, R-3.1).

**P-118/2 – Katalog: Knöpfe lange drücken markiert keinen Text (P-117/F-2)**
1. iPad quer, hell; Katalog wie in P-118/1, Seite ‚Hervorgehobene Quelle‘.
2. ‚Erster Knopf‘ etwa 2 s lange drücken und loslassen, dann ebenso ‚Zweiter Knopf‘.
3. Erwartet: kein Text wird markiert, keine Lupe, kein Menü ‚Kopieren‘. Automatisch geprüft in `bean-katalog` (APD-140/Z-6) und `hig` (R-3.6).

**P-118/3 – Katalog: Kachel der Wischaktionen lange drücken (P-117/F-2)**
1. iPad quer, hell; Katalog, in der Seitenleiste unter ‚Aktionen und Menüs‘ ‚Wischaktionen‘ antippen.
2. Unter ‚Ausprobieren‘ die Kachel ‚Erster Eintrag: Rom, Florenz, Siena und Lucca‘ lange drücken, dann daneben tippen.
3. Erwartet: das Kontextmenü mit ‚Einstellungen‘ und rot ‚‚Erster Eintrag: Rom, Florenz, Siena und Lucca‘ löschen‘ erscheint; weder die Kachel noch die Seite wird
   markiert; nach dem Tippen daneben ist das Menü zu. Automatisch geprüft in `bean-katalog` (APD-140/Z-6).

**P-118/4 – App: ‚Backup erstellen‘ lange drücken (P-117/F-2)**
1. iPad quer, hell; in der App unten in der Seitenleiste die Backup-Kachel mit dem Knopf ‚Backup erstellen‘ (falls sichtbar; sonst iPhone, Startliste unten).
2. Auf ‚Backup erstellen‘ den Finger etwa 2 s liegen lassen, dann seitlich mehr als einen Fingerbreit wegziehen und loslassen.
3. Erwartet: kein Text wird markiert, keine Lupe; es wird kein Backup erstellt. Automatisch geprüft in `hig` (R-3.6).

**P-118/5 – App: Knöpfe der Sprechblase lange drücken (P-117/F-2)**
1. iPad quer, hell; mindestens zwei Reiselogbücher; in der Seitenleiste eine Kachel nach links wischen, die rote Kapsel ‚Löschen‘ antippen.
2. In der Sprechblase auf ‚Abbrechen‘ den Finger etwa 2 s liegen lassen, seitlich wegziehen und loslassen; danach ‚Abbrechen‘ kurz antippen.
3. Erwartet: beim Halten wird kein Text markiert, keine Lupe; nach dem Antippen von ‚Abbrechen‘ ist die Sprechblase zu, nichts ist gelöscht. Automatisch geprüft
   in `hig` (R-3.6, Ansicht ‚Sprechblase Löschen‘).

## 3.57.10 – 20.11.2026

Reiselogbuch 3.57.10 · AppDesign 4.67.0 (Designrichtlinie allgemein 4.67.0) · Designrichtlinie Reiselogbuch 3.57.10 · Zusammenarbeit allgemein 3.18.0

**Namen: ‚Anlegen‘ und Code englisch** (AppDesign 4.67.0: APD-136 Namen; Sitzungen 0144 und 0145).

- **App:** keine sichtbare Änderung. Die Wischaktionen nutzen die englische Schnittstelle der AD-Bean `swipeactions`:
  `const swipe = createSwipeactions(side, { rows: '[data-id]', actions: tripActions })`, `swipe.close()`, in den Einträgen `shortTitle` und `w?.sourceView`
  (die App-eigenen Namen `tripAktionen` → `tripActions`, `wischen` → `swipe` mit umbenannt, Zusammenarbeit 1). Das Hinweisfenster heißt in AppDesign jetzt `alert`
  (CSS `.ad-alert…`); die App ruft weiter `inform(…)`.
- **Prüfungen:** `ablauf-wischen` (Bean `swipe`, Aktionen `tripActions`, Klassen `.ad-swipeactions-button`, `-actions`, `-title`, `.destructive`), `ablauf-abgleich`
  (`.ad-alert-message`); `doku-regeln` (`checkBeans`: Namen der Liste englisch) über die Fassung 4.67.0.
- AD-Bean: `alert` (neu, ersetzt `hinweis`) · `swipeactions` (neue Schnittstelle) – in AppDesign.

**Hervorgehobene Quelle als AD-Bean** (AppDesign 4.67.0: APD-136 sourcehighlight; Sitzung 0145).

- **App:** keine sichtbare Änderung. `setOpener(…)` → `adSourcehighlight.sourceItem = …`, `hold`/`release` → `adSourcehighlight.hold`/`.release`, `markOpener()` und
  `markHeld(side)` → `adSourcehighlight.refresh()`; beim Löschen aus dem Kontextmenü `adSourcehighlight.hold(row)` statt `row.classList.add('on')`.
- **Prüfungen:** `ablauf-bedienung` (Fall ‚Knopf gibt es nicht mehr‘ über `sourceItem`), `schnittstelle-regeln` (die App nutzt die alten Namen nicht mehr), `bausteine-pruefseite` (Teile `fenster`
  und `menue`, APD-136/S-6, S-9, S-10), `bean-katalog` (neue Seite ‚Hervorgehobene Quelle‘).
- AD-Bean: `sourcehighlight` (neu, in AppDesign).

**Liste bleibt beim Kontextmenü stehen (iPhone)** (AppDesign 4.67.0: APD-143; Sitzung 0144).

- **App:** am iPhone steht das Kontextmenü einer Kachel darunter, reicht der Platz nicht, darüber – die Liste rollt dafür nicht mehr und springt beim Schließen
  nicht zurück (vorher iPhone quer bei der unteren Kachel 8 px).
- **Prüfungen:** `kontextmenue-regeln` (Liste bleibt stehen, APD-143/L-1 bis L-4, L-6), `ablauf-seitenleiste-position` (Menü unter oder über der Kachel, L-9),
  `bausteine-pruefseite` Teil `menue` (zweite Kachel, APD-143/L-2, L-5).
- AD-Bean: keine (das Kontextmenü ist noch keine Bean).

Testfälle P-117 (Schritt für Schritt, Zusammenarbeit allgemein 3.18.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Link des Katalogs (in Safari): https://g811141a.github.io/AppDesign/katalog/index.html

**P-117/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.10 · erstellt am … · AppDesign 4.67.0‘. Automatisch geprüft in `version-regeln`.

**P-117/1 – Katalog ‚Hervorgehobene Quelle‘ am iPad (APD-136 sourcehighlight)**
1. iPad quer, hell; in Safari den Link des Katalogs öffnen, ganz neu laden.
2. In der Seitenleiste unter ‚Aktionen und Menüs‘ ‚Hervorgehobene Quelle‘ antippen; unter ‚Ausprobieren‘ nacheinander ‚Fenster-Quelle: erster Knopf‘, ‚Fenster-Quelle:
   zweiter Knopf‘, ‚Fenster-Quelle frei‘ antippen.
3. Erwartet: zuerst ist ‚Erster Knopf‘ blau getönt, dann nur ‚Zweiter Knopf‘, zuletzt keiner; unter ‚Ereignisse‘ steht oben ‚change · frei · #bkQ2‘. Automatisch
   geprüft in `bausteine-pruefseite` (Teil `fenster`, APD-136/S-9) und `bean-katalog`.

**P-117/2 – Gehaltene Quelle bleibt nach dem Neuaufbau blau (APD-136 sourcehighlight)**
1. iPad quer, hell; Katalog wie in P-117/1, Seite ‚Hervorgehobene Quelle‘.
2. ‚Ersten Knopf halten‘ antippen, dann ‚Knöpfe neu aufbauen (refresh)‘, dann ‚Ersten Knopf freigeben‘.
3. Erwartet: nach ‚halten‘ und nach dem Neuaufbau ist ‚Erster Knopf‘ blau, unter ‚Ereignisse‘ ‚Neu aufgebaut · gehalten: 1‘; nach ‚freigeben‘ ist er nicht mehr blau,
   oben ‚change · frei · #bkQ1‘. Automatisch geprüft in `bausteine-pruefseite` (Teil `fenster`, APD-136/S-10).

**P-117/3 – Mehr-Knopf blau, solange das Menü offen ist (APD-136 sourcehighlight)**
1. iPhone hoch, hell; in der App in der Startliste oben auf ‚…‘ (Mehr) tippen.
2. Das Menü ansehen, dann daneben tippen.
3. Erwartet: solange das Menü offen ist, ist ‚…‘ blau hinterlegt und zeigt drei senkrechte Punkte; nach dem Schließen ist ‚…‘ wieder grau mit waagrechten Punkten.
   Automatisch geprüft in `bausteine-pruefseite` (Teil `menue`, APD-136/S-6, APD-135/Q-2).

**P-117/4 – Wischaktionen unverändert (APD-136 Namen)**
1. iPad quer, hell; mindestens zwei Reiselogbücher; in der Seitenleiste eine Kachel langsam nach links wischen.
2. Die rote Kapsel ‚Löschen‘ antippen, dann in der Sprechblase ‚Abbrechen‘.
3. Erwartet: rechts neben der Kachel zwei Kapseln mit den Wörtern ‚Einstellen‘ und ‚Löschen‘ darunter (‚Löschen‘ rot, außen); die Sprechblase wächst aus der roten
   Kapsel mit ‚‚<Titel>‘ mit allen Einträgen löschen? Das kann nicht rückgängig gemacht werden. Tipp: Vorher ein Backup erstellen.‘ und den Knöpfen ‚Reiselogbuch
   löschen‘ und ‚Abbrechen‘; nach ‚Abbrechen‘ gleitet die Kachel zurück, nichts ist gelöscht. Automatisch geprüft in `ablauf-wischen`.

**P-117/5 – Hinweisfenster unverändert (APD-136 Namen)**
1. iPad quer, hell; Katalog, Seite ‚Hinweisfenster‘.
2. Unter ‚Ausprobieren‘ ‚Langer Dateiname‘ antippen, dann das x.
3. Erwartet: Fenster ‚Backup‘ mit ‚Das Backup wurde in Dateien gesichert:‘ und darunter fett in einer Zeile ‚Ω Backup Reiselogbuch 2026.11.19 20.41.json‘; unter
   ‚Ereignisse‘ nach dem x oben ‚close‘. Automatisch geprüft in `bean-katalog` und `backup-regeln` (Breite nach Dateiname).

**P-117/6 – iPhone quer: Liste bleibt beim Kontextmenü stehen (APD-143)**
1. iPhone quer, hell; in der App mindestens zwei Reiselogbücher, Startliste ganz oben.
2. Die untere sichtbare Kachel lange drücken, dann daneben tippen.
3. Erwartet: die Liste bewegt sich nicht; das Menü mit ‚Reiselogbuch einstellen‘ und rot ‚Reiselogbuch löschen‘ steht linksbündig über der Kachel (passt es darunter,
   darunter); beim Schließen schrumpft es zur Kachel, nichts springt. Automatisch geprüft in `bausteine-pruefseite` (Teil `menue`, APD-143/L-1, L-2) und
   `kontextmenue-regeln`.

**P-117/7 – iPhone hoch: unterste Kachel (APD-143)**
1. iPhone hoch, hell; in der App so viele Reiselogbücher, dass die Startliste rollt; ganz nach unten rollen.
2. Die unterste Kachel (über der Backup-Kachel bzw. der Offline-Zeile) lange drücken, dann daneben tippen.
3. Erwartet: das Menü mit ‚Reiselogbuch einstellen‘ und ‚Reiselogbuch löschen‘ steht über der Kachel, ganz über der Backup-Kachel; die Liste bleibt stehen, auch beim
   Schließen. Automatisch geprüft in `ablauf-seitenleiste-position` (APD-143/L-9) und `kontextmenue-regeln` (Fall ‚ende‘, APD-143/L-4).

## 3.57.9 – 20.11.2026

Reiselogbuch 3.57.9 · AppDesign 4.66.0 (Designrichtlinie allgemein 4.66.0) · Designrichtlinie Reiselogbuch 3.57.9 · Zusammenarbeit allgemein 3.17.0

**Korrektur: Mehr-Knopf des Bean-Katalogs rund** (AppDesign 4.66.0: P-115/F-1 aus P-115/5; Sitzung 0143).

- **App:** keine sichtbare Änderung; der Bean-Katalog von AppDesign zeigt den Mehr-Knopf als runden Knopf statt einer ovalen Kapsel.
- **Prüfungen:** die Grundregeln (`hig.mjs` der Fassung 4.66.0) melden neu eine Kapsel mit nur einer Icon-Schaltfläche (R-3.1) – in `bean-katalog` und in jeder
  Prüfung mit Grundregeln; Gegenprobe `einzelkapsel` in `node tests/alle.mjs --gegenprobe masse` (Prüfung `hig`).
- AD-Bean: keine (nur Katalogseite und Prüfungen in AppDesign).

**AD-Beans: Hinweisfenster, Abgleich, Symbole** (AppDesign 4.66.0: APD-136 b1–b3; Sitzungen 0142 und 0143).

- **App:** keine sichtbare Änderung. Das Hinweisfenster sieht aus wie bisher (CSS in AppDesign jetzt unter `.ad-hinweis`); `createSync` behält `subAt: 'dayAt'`;
  `index.html` unverändert bis auf die Versionsstellen.
- **Prüfungen:** `ablauf-abgleich` liest den Text des Hinweisfensters über `.ad-hinweis-text` (vorher `.msg-text`); `doku-regeln` (`checkBeans`, APD-136/V-2) und
  `bausteine-pruefseite` (`checkWerte`, APD-136/V-3 bis V-5: jeder Name in `ic('…')` der App steht in `ICONS`) über die Fassung 4.66.0.
- AD-Bean: `hinweis` (CSS unter `.ad-hinweis`, in AppDesign).

Testfälle P-116 (Schritt für Schritt, Zusammenarbeit allgemein 3.17.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Link des Katalogs (in Safari): https://g811141a.github.io/AppDesign/katalog/index.html

**P-116/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.9 · erstellt am … · AppDesign 4.66.0‘. Automatisch geprüft in `version-regeln`.

**P-116/1 – Mehr-Knopf des Katalogs am iPad rund (P-115/F-1)**
1. iPad quer, hell; in Safari den Link des Katalogs öffnen.
2. Oben in der Seitenleiste den Knopf ‚…‘ (Mehr) ansehen, dann antippen.
3. Erwartet: ‚…‘ ist ein Kreis, so groß wie der Knopf ‚Seitenleiste ausblenden‘ daneben – vor und nach dem Antippen; im Menü ‚Darstellung‘ und unten grau
   ‚Bean-Katalog · AppDesign 4.66.0 (v4, neueste Fassung)‘. Automatisch geprüft in `bean-katalog` (Grundregel R-3.1, APD-140/Z-4).

**P-116/2 – Mehr-Knopf des Katalogs am iPhone rund (P-115/F-1)**
1. iPhone hoch, hell; in Safari den Link des Katalogs öffnen.
2. Oben in der Startliste ‚AD-Beans‘ den Knopf ‚…‘ (Mehr) ansehen.
3. Erwartet: ‚…‘ ist ein Kreis, nicht oval. Automatisch geprüft in `bean-katalog` (Grundregel R-3.1).

**P-116/3 – Hinweisfenster unverändert (APD-136 b1)**
1. iPad quer, hell; in der App in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
2. ‚Backup erstellen‘ antippen und das Backup sichern (oder abbrechen).
3. Erwartet: das Hinweisfenster sieht aus wie bisher – Titel oben, rundes x links, Text in der Mitte, der Dateiname fett in einer eigenen Zeile und in einer Zeile.
   Automatisch geprüft in `backup-regeln` (`checkDateiname`, `checkHinweisBreite`, APD-138/D-1 bis D-14).

## 3.57.8 – 19.11.2026

Reiselogbuch 3.57.8 · AppDesign 4.65.0 (Designrichtlinie allgemein 4.65.0) · Designrichtlinie Reiselogbuch 3.57.8 · Zusammenarbeit allgemein 3.17.0

**Bean-Katalog** (AppDesign 4.65.0: APD-140; Sitzungen 0139 bis 0142).

- **App:** keine sichtbare Änderung; die App lädt die Fassung 4.65.0 (dort neu das Symbol `hand`).
- **Prüfungen:** neu `tests/bean-katalog.mjs` – Hülle für AppDesign `tests/katalog.mjs`: der Bean-Katalog (`AppDesign/katalog/index.html`, Arbeitsstand `v4/`)
  lädt in allen 4 Ansichten fehlerfrei, jede Bean geöffnet, Grundregeln nach jedem Schritt, Versionszeile (APD-140/Z-2 bis Z-4); `doku-regeln` prüft über
  `checkBeans` die Liste der AD-Beans gegen `katalog/` (APD-140/Z-1, Gegenprobe `PRUEF_GEGENPROBE=beans:katalog`); `alle.mjs` und `tests/README.md` nachgeführt.
- AD-Bean: keine, weil der Katalog die Beans nur zeigt.

**Prüfseite: Menü, Sprechblase, Fenster** (AppDesign 4.65.0: APD-135 Paket 7, APD-135/B-3.3 Schritt 1; Sitzung 0142).

- **App:** keine Änderung.
- **Prüfungen:** `bausteine-pruefseite` mit den neuen Teilen `menue`, `sprechblase` und `fenster` (APD-135/Q-1 bis Q-8); Gegenprobe je Teil in
  `--gegenprobe pruefseite` (APD-135/Q-9); in `ablauf-markierung-menues` fallen `checkMehrKnopf` und `checkWachsen` weg (APD-135/Q-10).
- AD-Bean: keine (nur Prüfungen).

Testfälle P-115 (Schritt für Schritt, Zusammenarbeit allgemein 3.17.0). Link der App: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Link des Katalogs (in Safari): https://g811141a.github.io/AppDesign/katalog/index.html

**P-115/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.8 · erstellt am … · AppDesign 4.65.0‘.

**P-115/1 – Katalog am iPad quer (APD-140)**
1. iPad quer, hell; in Safari den Link des Katalogs öffnen.
2. Die Seitenleiste links ansehen.
3. Erwartet: Titel ‚AD-Beans‘, darunter ‚2 AD-Beans · 3 geplant‘; Abschnitte ‚Aktionen und Menüs‘, ‚Fenster und Meldungen‘, ‚Eingabe‘; ‚Wischaktionen‘ mit dem
   Hand-Symbol und ‚Hinweisfenster‘ mit dem Info-Symbol; ‚Gedrückte Schaltfläche‘, ‚Eingabefeld (Grundlage)‘ und ‚Betragsfeld‘ grau mit ‚geplant‘, nicht
   antippbar; rechts die Seite ‚Wischaktionen‘ mit Karte, ‚Ausprobieren‘, ‚Ereignisse‘, ‚Regeln‘, ‚Schnittstelle‘ und ‚Verlauf‘. Automatisch geprüft in
   `bean-katalog` (APD-140/Z-2).

**P-115/2 – Wischaktionen im Katalog wischen (Wischgefühl)**
1. iPad quer, hell; im Katalog links ‚Wischaktionen‘ antippen.
2. Unter ‚Ausprobieren‘ die erste Kachel nach links wischen, dann ‚Löschen‘ antippen.
3. Erwartet: die Kachel gleitet weich wie in Notizen, rechts ‚Einstellen‘ und ‚Löschen‘; ‚Löschen‘ fragt mit der Sprechblase ‚… löschen? (nur Vorführung –
   nichts wird gelöscht)‘; unter ‚Ereignisse‘ steht ‚offen · Erster Eintrag: Rom, Florenz, Siena und Lucca‘.

**P-115/3 – Hinweisfenster mit langem Dateinamen**
1. iPad quer, hell; im Katalog links ‚Hinweisfenster‘ antippen.
2. ‚Langer Dateiname‘ antippen.
3. Erwartet: Fenster ‚Backup‘, der Dateiname ‚Ω Backup Reiselogbuch 2026.11.19 20.41.json‘ steht in einer Zeile; nach dem Schließen (x) steht unter
   ‚Ereignisse‘ ‚zu‘.

**P-115/4 – Katalog am iPhone: Startliste, Bean, zurück**
1. iPhone hoch, hell; in Safari den Link des Katalogs öffnen.
2. ‚Hinweisfenster‘ antippen, dann vom linken Rand nach rechts zurückwischen.
3. Erwartet: zuerst die Startliste ‚AD-Beans‘ ohne blauen Eintrag; nach dem Antippen die Seite ‚Hinweisfenster‘ mit dem Titel oben in der Leiste; nach dem
   Zurückwischen wieder die Startliste. Automatisch geprüft in `bean-katalog` (APD-140/Z-2).

**P-115/5 – Versionszeile des Katalogs**
1. iPad quer; im Katalog in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
2. Das Menü ansehen.
3. Erwartet: ‚Darstellung‘ und unten grau ‚Bean-Katalog · AppDesign 4.65.0 (v4, neueste Fassung)‘. Automatisch geprüft in `bean-katalog` (APD-140/Z-4).

## 3.57.7 – 19.11.2026

Reiselogbuch 3.57.7 · AppDesign 4.64.0 (Designrichtlinie allgemein 4.64.0) · Designrichtlinie Reiselogbuch 3.57.7 · Zusammenarbeit allgemein 3.17.0

**Korrektur: Dateiname am iPad in einer Zeile** (AppDesign 4.64.0: APD-138, AD-Bean `hinweis`; Sitzungen 0137 und 0138).

- **App:** am iPad wird das Hinweisfenster so breit, dass der Dateiname (Backup, Ausgabe HTML/PDF, Abgleichbericht) in einer Zeile steht – höchstens so breit
  wie das breite Hinweisfenster; am iPhone wie bisher (R-10.8). `index.html` unverändert, `inform(…)` bleibt der Aufruf.
- **Prüfungen:** `backup-regeln` misst Grund- und Höchstbreite (`checkDateiname`, APD-138/D-1, D-2, D-7 bis D-9) und neu `checkHinweisBreite`
  (APD-138/D-3 bis D-6, D-9, D-10, D-14) am iPad quer hell; fester Fall APD-135/S-9: Backup aus dem Mehr-Menü, die Seitenleiste wird neu aufgebaut, der
  Mehr-Knopf bleibt blau und ist nach dem Schließen nicht mehr blau.
- AD-Bean: `hinweis` (neu, in AppDesign).

**Korrektur: Schnittstelle von ui.js** (AppDesign 4.64.0: APD-135 Paket 6 Schritt 1; Sitzungen 0136 und 0137).

- **App:** keine sichtbare Änderung. `index.html` nutzt nur noch die Namen der Schnittstelle von `ui.js` (R-1.14): `markHeld(side)` statt `held.forEach`,
  `setOpener('#shareBtn')` statt `dlgOpener =`, `FX_SVG` in beiden Suchzeilen statt des eigenen ⓧ-SVG, kein eigenes `placeDialogs()` mehr im `resize`
  (macht `ui.js`; APD-135/B-4.2).
- **Prüfungen:** neu `tests/schnittstelle-regeln.mjs` (R-1.14) im Vorlauf von `alle.mjs`, nur im ersten Browser (APD-135/B-4.1, S-6); `ablauf-fenster`
  mit dem festen Fall APD-135/S-8 (Hinweisfenster verschoben, nach `resize` wieder am Platz); `tests/README.md` nachgeführt.
- **Prüfungen (AppDesign APD-135 Paket 6 Schritt 2, APD-135/B-3.1):** neu `tests/bausteine-pruefseite.mjs` – eine dünne Hülle für die Bausteine auf der Prüfseite von
  AppDesign (Vorlage mit neutralen Daten und Mindestseite, `pruefseite.mjs`), in `alle.mjs` mit dem Teil `werte` (APD-135/E-2 bis E-5); Gegenprobe
  `node tests/alle.mjs --gegenprobe pruefseite` (je Baustein ein eingeschleuster Fehler, APD-135/E-6); `abgleich-regeln` bleibt; `tests/README.md` nachgeführt.
- **Prüfungen (AppDesign APD-135 Paket 6 Schritt 2, APD-135/B-3.2):** die fünf Abläufe prüft AppDesign jetzt auf der Prüfseite – `bausteine-pruefseite` mit
  den Teilen `messung`, `titel-blase`, `titel-oben`, `schicht-oben`, `grossanzeige` (dazu `werte`, APD-135/E-7 bis E-11). Weggefallen sind `ablauf-messung`,
  `ablauf-titel-blase`, `ablauf-titel-oben`, `ablauf-schicht-oben` und `ablauf-grossanzeige`; neu `tests/ablauf-bausteine.mjs` (APD-135/E-13) – je Baustein
  eine kurze Zusammenspiel-Prüfung an den echten Knöpfen und Titeln der App (Großanzeige: jeder sichtbare Knopf der Kopfzeile, der Seitenleiste und der
  Fenster-Kopfzeile zeigt Icon und Namen) und die Reiselogik: APD-27/F-10 leere App öffnet ‚Neues Reiselogbuch‘, APD-101/L-3 Fenstertitel ‚Do, 27.08.2026‘,
  APD-101/L-8 Reisetitel unverändert, nach der Sperrschicht nichts gelöscht. Gegenprobe: dieselben eingeschleusten Fehler sind auf der Prüfseite, in den
  bisherigen Prüfdateien und in `ablauf-bausteine` rot (Nachweis-Tabelle im CHANGELOG von AppDesign 4.64.0, APD-135/E-12). `alle.mjs`, `tests/README.md`
  und Kommentare in `ablauf-abspielen` und `ablauf-tastatur-still` nachgeführt.
- AD-Bean: keine, weil nur die Schnittstelle von `ui.js` genutzt wird; die gedrückten Schaltflächen (`markHeld`) kommen später als Bean `gedrueckt` (APD-136).

Testfälle P-114 (Schritt für Schritt, Zusammenarbeit allgemein 3.17.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-114/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.7 · erstellt am … · AppDesign 4.64.0‘.

**P-114/1 – Dateiname am iPad in einer Zeile (APD-138)**
1. iPad quer, hell, mindestens ein Reiselogbuch vorhanden; Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen, dann ‚Backup erstellen‘.
2. Im Teilen-Menü ‚In Dateien sichern‘ wählen und speichern.
3. Erwartet: Hinweisfenster ‚Backup‘ mit ‚✅ Teilen-Menü abgeschlossen für‘, darunter der Dateiname ‚Ω Backup Reiselogbuch JJJJ.MM.TT HH.MM.json‘
   fett und zentriert **in einer Zeile**, ohne Umbruch; das Fenster ist dafür breiter als sonst. Automatisch geprüft in `backup-regeln`
   (`checkDateiname`, APD-138/D-1).

## 3.57.6 – 19.11.2026

Reiselogbuch 3.57.6 · AppDesign 4.63.0 (Designrichtlinie allgemein 4.63.0) · Designrichtlinie Reiselogbuch 3.57.6 · Zusammenarbeit allgemein 3.16.0

**Korrektur: Prüfungen, App unverändert** (AppDesign 4.63.0: APD-135 Paket 5; Sitzung 0135).

- **App:** keine Änderung an Bedienung und Aussehen – nur die feste Fassung AppDesign 4.63.0.
- **Prüfungen:** `ablauf-gesamt` prüft R-7.9 (Filter auf ‚Alle Tage‘ nach dem Start und nach dem Öffnen eines anderen Reiselogbuchs, `checkFilterAlle`;
  Gegenprobe `PRUEF_GEGENPROBE=filter`, APD-135/Z-15, Z-16); `ablauf-seitenleiste-position` öffnet die Seiten mit `t.seite` – der Teil ‚Bedienungshilfen‘
  prüft jetzt wirklich mit ‚Kontrast erhöhen‘ und ‚Bewegung reduzieren‘ und wartet nach dem Start auf Ruhe statt einer festen Pause (APD-135/Z-17, APD-135/C-31); `ablauf-tastatur-still`, `ablauf-abspielen`,
  `ablauf-suche-iphone` und `ablauf-texte-ablaeufe` prüfen nach jedem Schritt die Grundregeln (APD-135/Z-14, APD-135/W-54); `hig` meldet seine Ansichten für
  `--abdeckung` (APD-135/Z-7, APD-135/C-29); `tests/alle.mjs` und `tests/README.md` beschreiben den neuen Ablauf (Vorlauf, die längsten zuerst).

Testfälle P-113 (Schritt für Schritt, Zusammenarbeit allgemein 3.16.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-113/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.6 · erstellt am … · AppDesign 4.63.0‘.

## 3.57.5 – 18.11.2026

Reiselogbuch 3.57.5 · AppDesign 4.62.0 (Designrichtlinie allgemein 4.62.0) · Designrichtlinie Reiselogbuch 3.57.5 · Zusammenarbeit allgemein 3.15.0

**Korrektur: Regeltexte ohne Doppeltext, App unverändert** (AppDesign 4.62.0: APD-135 Paket 4; Sitzung 0133).

- **App:** keine Änderung an Bedienung und Aussehen – nur die feste Fassung AppDesign 4.62.0.
- **Regeln:** `PROMPT.md` – 21 Stellen nennen nur noch Werte und die Regelnummer statt den Regeltext zu wiederholen (APD-135/W-50, D-46 Nr. 1 bis 21);
  Designrichtlinie Reiselogbuch – Abweichungen 1–3 ebenso (APD-135/W-50); im `PROMPT.md` ‚seit X.Y.Z‘ beim Wischen gestrichen und
  ‚rechtsbündig‘ bei der Spalte ‚🚶🏽‍♂️km‘ (APD-135/W-51, Wortlaut `arbeit/0133 W-51 Rest Wortlaut.md`, bestätigt 18.11.2026).
- **Prüfungen:** `tests/start-regeln.mjs` wartet nach dem Öffnen aus der Startliste auf das Ende des Übergangs (`navFertig`) – in WebKit unter Last
  las R-7.2 ‚Rückkehr aus dem Hintergrund‘ sonst den halben Übergang (Wackler, Sitzung 0133).

Testfälle P-112 (Schritt für Schritt, Zusammenarbeit allgemein 3.15.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-112/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.5 · erstellt am … · AppDesign 4.62.0‘.

## 3.57.4 – 18.11.2026

Reiselogbuch 3.57.4 · AppDesign 4.61.0 (Designrichtlinie allgemein 4.61.0) · Designrichtlinie Reiselogbuch 3.57.4 · Zusammenarbeit allgemein 3.15.0

**Korrektur: Regeln aufgeräumt, App unverändert** (AppDesign 4.61.0: APD-135 Pakete 1 und 3 mit APD-135/W-57; Sitzung 0131).

- **App:** keine Änderung an Bedienung und Aussehen – nur die feste Fassung AppDesign 4.61.0.
- **Regeln:** `CLAUDE.md` 3.10.0 – Prüfablauf nur als Verweis (APD-135/W-17), Versionsgeschichte in `CLAUDE Versionsgeschichte.md` (APD-135/W-31);
  `PROMPT.md` – Seitenleiste am iPad hoch wie quer, Katalog-Verweis, ‚Automatisch gespeichert‘, ‚seit X.Y.Z‘ gestrichen (APD-135/W-33, W-44, W-51);
  Designrichtlinie Reiselogbuch – ‚seit X.Y.Z‘ in Abweichung 2 gestrichen (APD-135/W-51); README und Backlog-Kopf (APD-135/W-8, W-26).
- **Prüfungen:** `tests/doku-regeln.mjs` prüft mit AppDesign `checkVersionsgeschichte` die ausgelagerten Versionsgeschichten (APD-135/M-1 bis M-4).

Testfälle P-111 (Schritt für Schritt, Zusammenarbeit allgemein 3.15.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-111/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.4 · erstellt am … · AppDesign 4.61.0‘.

## 3.57.3 – 18.11.2026

Reiselogbuch 3.57.3 · AppDesign 4.60.3 (Designrichtlinie allgemein 4.60.3) · Designrichtlinie Reiselogbuch 3.57.3 · Zusammenarbeit allgemein 3.14.1

**Korrektur: Wischaktionen weich wie Notizen** (AppDesign 4.60.3: P-109/F-1, P-109/F-2; Sitzung 0130).

- **Gleiten:** die Kachel gleitet auf und zu mit der weichen Feder aus Notizen (etwa 0,5 s), egal wie weit – auch beim Tippen auf eine andere Kachel,
  das sie bisher sofort zuschnappen ließ.
- **Kapseln:** jede erscheint, sobald die Kachel sie ganz freigibt, und wächst in 0,25 s aus ihrer Mitte; beim Schließen durch Tippen daneben oder auf eine
  andere Kachel vergehen beide zugleich in 0,23 s, beim Zurückwischen und Tippen auf die offene Kachel jede, sobald die Kachel sie erreicht.
- **Prüfungen:** `tests/ablauf-wischen.mjs` mit APD-30/W-100 bis APD-30/W-102 (AppDesign `checkWischen`). Warum P-109/F-1 und P-109/F-2 durchrutschten:
  AppDesign-CHANGELOG 4.60.3.

Testfälle P-110 (Schritt für Schritt, Zusammenarbeit allgemein 3.14.1). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Es wird nichts gelöscht: nie ‚Löschen‘ antippen. Zum Vergleich Notizen daneben öffnen.

**P-110/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.3 · erstellt am … · AppDesign 4.60.3‘.

**P-110/1 – Aufwischen weich wie Notizen**
1. iPhone hoch: in der Startliste eine Kachel zügig nach links wischen und loslassen.
2. Erwartet: die Kachel gleitet weich auf ‚offen‘ und kommt sanft zum Stehen; ‚Löschen‘ und danach ‚Einstellen‘ wachsen sichtbar aus ihrer Mitte, nicht schlagartig – wie in Notizen.
3. Dasselbe am iPad quer in der Seitenleiste. Erwartet: wie in 2.

**P-110/2 – Tippen auf eine andere Kachel: weich zu**
1. iPhone hoch: eine Kachel öffnen (nach links wischen, bis sie offen bleibt).
2. Auf eine andere Kachel tippen.
3. Erwartet: beide Kapseln schrumpfen zugleich und blenden aus, die Kachel gleitet weich darüber zurück und kommt sanft zum Stehen; die angetippte Kachel öffnet sich nicht.
4. Dasselbe am iPad quer. Erwartet: wie in 3.

**P-110/3 – Zurückwischen und Tippen auf die offene Kachel**
1. iPhone hoch: eine Kachel öffnen und langsam mit dem Finger zurückwischen.
2. Erwartet: zuerst vergeht ‚Einstellen‘, dann ‚Löschen‘, jeweils wenn die Kachel sie erreicht.
3. Eine Kachel öffnen und auf die offene Kachel tippen. Erwartet: sie gleitet weich zurück, die Kapseln vergehen nacheinander.
4. Dasselbe am iPad quer. Erwartet: wie in 2 und 3.

**P-110/4 – Bewegung reduzieren**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Bewegung › ‚Bewegung reduzieren‘ ein; App neu öffnen.
2. Eine Kachel nach links wischen und loslassen, dann auf eine andere Kachel tippen.
3. Erwartet: die Kapseln stehen an ihrem Platz in voller Größe und blenden nur ein bzw. aus – sie wachsen nicht und rücken nicht; nichts wird gelöscht.
4. ‚Bewegung reduzieren‘ wieder aus.

## 3.57.2 – 18.11.2026

Reiselogbuch 3.57.2 · AppDesign 4.60.2 (Designrichtlinie allgemein 4.60.2) · Designrichtlinie Reiselogbuch 3.57.2 · Zusammenarbeit allgemein 3.14.1

**Korrektur: Wischaktionen in der Liste ‚Reiselogbücher‘ wie in Notizen, gemessen** (AppDesign 4.60.2: P-108/F-1 bis P-108/F-4; Sitzungen 0128 und 0129).

- **Aufwischen:** jede Kapsel wächst aus ihrer Mitte, sobald die halbe Kapsel frei ist, und ist ganz da, wenn auch der Abstand frei ist – zuerst ‚Löschen‘, dann
  ‚Einstellen‘; zurück genau umgekehrt.
- **Kein Durchwischen:** über die Kapseln hinaus geht die Kachel nur schwer mit und federt beim Loslassen auf ‚offen‘ zurück; gelöscht wird nur über die Kapsel
  ‚Löschen‘ (fragt wie bisher). `PROMPT.md` 4 angepasst.
- **Abstände:** Kachel–Kapsel, zwischen den Kapseln und rechts außen gleich (11 pt), offen 165 px.
- **Prüfungen:** `tests/ablauf-wischen.mjs` mit AppDesign APD-30/W-91 bis W-94 (vorher gegen 3.57.1 rot, jetzt grün). Warum die Prüfung es nicht fand: `checkWischen` prüfte R-7.8 wie geschrieben – die Regel wich von Notizen ab (Erscheinen ab dem ersten Pixel, 8 px zwischen den Kapseln, Durchwischen); die Lücke lag in der Regel, nicht in der Prüfung (Sitzung 0128).

Testfälle P-109 (Schritt für Schritt, Zusammenarbeit allgemein 3.14.1). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Es wird nichts gelöscht: nie ‚Löschen‘ antippen. Zum Vergleich Notizen daneben öffnen.

**P-109/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.2 · erstellt am … · AppDesign 4.60.2‘.

**P-109/1 – Aufwischen wie Notizen: ab halber Kapsel, aus der Mitte**
1. iPad quer: in der Seitenleiste ‚Reiselogbücher‘ eine Kachel langsam nach links wischen und auf die Kapseln rechts daneben achten.
2. Erwartet: zuerst ist nichts zu sehen; sobald etwa die halbe Kapsel frei ist, wächst rot ‚Löschen‘ aus ihrer Mitte und ist ganz da, wenn auch der Abstand daneben frei ist; danach erscheint ‚Einstellen‘ auf dieselbe Weise.
3. Loslassen, wenn die Kachel offen bleibt. Erwartet: beide Kapseln in voller Größe; die Abstände Kachel–‚Einstellen‘, ‚Einstellen‘–‚Löschen‘ und ‚Löschen‘–rechter Rand sind gleich groß.
4. Dasselbe am iPhone hoch in der Startliste. Erwartet: wie in 2 und 3.

**P-109/2 – Zurückwischen und Tippen: genau umgekehrt**
1. iPad quer: eine Kachel öffnen (nach links wischen, bis sie offen bleibt).
2. Die offene Kachel langsam nach rechts zurückwischen.
3. Erwartet: zuerst schrumpft ‚Einstellen‘ zu ihrer Mitte, bis sie weg ist, danach ‚Löschen‘; keine Kapsel ragt über den Rand der Seitenleiste.
4. Eine Kachel öffnen und auf die Kachel tippen. Erwartet: sie gleitet zurück, die Kapseln vergehen in derselben Reihenfolge (erst ‚Einstellen‘, dann ‚Löschen‘).
5. Dasselbe am iPhone hoch. Erwartet: wie in 3 und 4, nichts ragt über den rechten Bildrand.

**P-109/3 – Über die Kapseln hinaus: kein Durchwischen, Zurückfedern**
1. iPad quer: eine Kachel langsam nach links wischen und weit über die Kapseln hinaus weiterziehen, ohne loszulassen.
2. Erwartet: die Kachel geht nur noch wenig und schwer mit; die Kapseln rücken etwas mit und werden minimal größer; keine Kapsel wird langgezogen, keine verschwindet.
3. Loslassen. Erwartet: die Kachel federt auf ‚offen‘ zurück, beide Kapseln stehen da, es erscheint keine Sprechblase, nichts wird gelöscht.
4. Dasselbe am iPhone hoch und zum Vergleich in Notizen. Erwartet: wie in 2 und 3, Ablauf wie in Notizen.

**P-109/4 – Bewegung reduzieren: Kapseln blenden nur ein**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Bewegung › ‚Bewegung reduzieren‘ ein; App neu öffnen.
2. Eine Kachel langsam nach links wischen. Erwartet: die Kachel folgt dem Finger; die Kapseln stehen an ihrem Platz in voller Größe und blenden ab etwa der halben Kapsel nur ein – sie wachsen nicht und rücken nicht.
3. Weit darüber hinaus ziehen und loslassen. Erwartet: die Kapseln bleiben stehen, die Kachel federt auf ‚offen‘ zurück, keine Sprechblase.
4. ‚Bewegung reduzieren‘ wieder aus.

**P-109/5 – Größte Textgröße: Kapseln und Abstände größer**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Anzeige & Textgröße › Größerer Text ein, Regler ganz nach rechts; App neu öffnen.
2. Eine Kachel nach links wischen, bis sie offen bleibt.
3. Erwartet: die Kapseln samt Symbol und die Abstände dazwischen sind sichtbar größer als bei normaler Textgröße, die Wörter ganz zu lesen, nichts abgeschnitten, keine Kapsel ragt aus Seitenleiste oder Bild.
4. Textgröße wieder zurückstellen.

## 3.57.1 – 18.11.2026

Reiselogbuch 3.57.1 · AppDesign 4.60.1 (Designrichtlinie allgemein 4.60.1) · Designrichtlinie Reiselogbuch 3.57.1 · Zusammenarbeit allgemein 3.14.1

**Korrektur: Wischaktionen in der Liste ‚Reiselogbücher‘ wie in Notizen** (AppDesign 4.60.1: P-107/F-1 bis P-107/F-4, APD-137, APD-134; Sitzungen 0126 und 0127).

- **Aufwischen:** zuerst ‚Löschen‘ ganz außen, wächst aus dem frei werdenden Platz und blendet ein, danach ‚Einstellen‘; **Zurückwischen** und Gleiten genau
  umgekehrt, keine Kapsel ragt mehr über die Seitenleiste bzw. den Bildrand (P-107/F-1, P-107/F-2).
- **‚Bewegung reduzieren‘:** die Kapseln blenden nur ein und aus (P-107/F-3).
- **Textgröße:** die Kapseln samt Symbol wachsen mit wie die übrigen Schaltflächen (P-107/F-4).
- **Prüfungen:** `tests/ablauf-wischen.mjs` mit APD-30/W-86 (Textgröße); `tests/ablauf-markierung-menues.mjs` fasst die Kachel nach dem Drehen bis 5 s nach
  (AppDesign APD-134). Warum P-107/F-1 bis P-107/F-4 durchrutschten: AppDesign-CHANGELOG 4.60.1 (APD-30/W-7 verlangte das gleichzeitige Wachsen, nur die offene Lage geprüft, APD-30/W-57 nur ‚mindestens 66 × 44‘).

Testfälle P-108 (Schritt für Schritt, Zusammenarbeit allgemein 3.14.1). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Es wird nichts gelöscht: nie ganz durchwischen, nie ‚Löschen‘ antippen.

**P-108/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.1 · erstellt am … · AppDesign 4.60.1‘.

**P-108/1 – Aufwischen: Kapseln nacheinander von außen**
1. iPad quer: in der Seitenleiste ‚Reiselogbücher‘ eine Kachel langsam nach links wischen und dabei auf die Kapseln rechts daneben achten.
2. Erwartet: zuerst erscheint ganz außen rot ‚Löschen‘ – sie wächst aus dem frei werdenden Platz und blendet ein; erst wenn ‚Löschen‘ ganz da ist, erscheint ‚Einstellen‘ auf dieselbe Weise.
3. Loslassen, wenn die Kachel offen bleibt. Erwartet: beide Kapseln stehen in voller Größe nebeneinander.
4. Dasselbe am iPhone hoch in der Startliste. Erwartet: wie in 2 und 3.

**P-108/2 – Zurückwischen umgekehrt, nichts über die Seitenleiste**
1. iPad quer: eine Kachel öffnen (nach links wischen, bis sie offen bleibt).
2. Die offene Kachel langsam nach rechts zurückwischen.
3. Erwartet: zuerst wird ‚Einstellen‘ kleiner und blasser, bis sie weg ist, danach ‚Löschen‘; keine Kapsel rückt dabei nach rechts über den Rand der Seitenleiste hinaus.
4. Eine Kachel öffnen und auf die Kachel tippen. Erwartet: sie gleitet zurück, die Kapseln vergehen in derselben Reihenfolge (erst ‚Einstellen‘, dann ‚Löschen‘), nichts ragt über die Seitenleiste.
5. Dasselbe am iPhone hoch. Erwartet: wie in 3 und 4, nichts ragt über den rechten Bildrand.

**P-108/3 – Bewegung reduzieren: Kapseln blenden nur ein**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Bewegung › ‚Bewegung reduzieren‘ ein; App neu öffnen.
2. Eine Kachel langsam nach links wischen. Erwartet: die Kachel folgt dem Finger; die Kapseln stehen an ihrem Platz in voller Größe und blenden nur ein – sie wachsen nicht und rücken nicht herein.
3. Langsam zurückwischen. Erwartet: die Kapseln blenden nur aus, ohne kleiner zu werden oder zu rücken.
4. ‚Bewegung reduzieren‘ wieder aus.

**P-108/4 – Größte Textgröße: Kapseln größer**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Anzeige & Textgröße › Größerer Text ein, Regler ganz nach rechts; App neu öffnen.
2. Eine Kachel nach links wischen, bis sie offen bleibt.
3. Erwartet: die Kapseln ‚Einstellen‘ und ‚Löschen‘ samt Symbol sind sichtbar größer als bei normaler Textgröße (etwa so groß wie die runden Schaltflächen oben), die Wörter ganz zu lesen, nichts abgeschnitten, keine Kapsel ragt aus Seitenleiste oder Bild.
4. Textgröße wieder zurückstellen.

## 3.57.0 – 17.11.2026

Reiselogbuch 3.57.0 · AppDesign 4.60.0 (Designrichtlinie allgemein 4.60.0) · Designrichtlinie Reiselogbuch 3.57.0 · Zusammenarbeit allgemein 3.14.1

**Neu: Wischaktionen in der Liste ‚Reiselogbücher‘** (AppDesign APD-30, APD-136, APD-133; Sitzungen 0117 und 0125).

- **Wischen nach links auf ein Reiselogbuch** (AppDesign R-7.8): daneben die Kapseln ‚Einstellen‘ und ‚Löschen‘ (rot) – dieselben Aktionen wie beim langen
  Drücken (`tripAktionen` für beides, AD-Bean `createSwipeactions`). Durchwischen fragt mit der Sprechblase ‚‚<Titel>‘ mit allen Einträgen löschen? …‘.
- **Schließen:** Tippen auf die Kachel oder daneben in der Liste schließt sie, ohne etwas auszulösen; plus, ellipsis und panel-left wirken sofort und
  schließen sie dabei (AppDesign APD-30/V-12); beim Ausblenden der Seitenleiste ist keine Kachel offen.
- **Sprechblasen** grauen alles daneben ein und lassen sich nicht wegtippen (AppDesign R-1.4) – entschieden wird mit ihren Schaltflächen.
- **Texte:** `PROMPT.md` (4 und 5: Wischen nach links; iPad hoch: nach links wischen blendet die Seitenleiste nie aus); Designrichtlinie Reiselogbuch ohne
  neue Abweichung.
- **Prüfungen:** neu `tests/ablauf-wischen.mjs` (`checkWischen` in iPad quer und hoch, iPhone hoch und quer, hell und dunkel, ‚Bewegung reduzieren‘,
  größte Textgröße; mit den Daten der App Löschen, Suche, Neuaufbau, 30 Reiselogbücher, langer Titel, Offline-Zeile, 320 × 568; APD-30/W-42 iPad).

Testfälle P-107 (Schritt für Schritt, Zusammenarbeit allgemein 3.14.1). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Bei allen Fällen mit der Sprechblase zum Schluss ‚Abbrechen‘ tippen –
dann wird nichts gelöscht.

**P-107/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.57.0 · erstellt am … · AppDesign 4.60.0‘.

**P-107/1 – Wischgefühl**
1. iPad quer, dann hoch: in der Seitenleiste ‚Reiselogbücher‘ eine Kachel langsam nach links wischen und dabei den Finger hin und her bewegen.
2. Erwartet: die Kachel folgt dem Finger ohne Ruckeln; rechts daneben erscheinen zwei Kapseln mit dem Wort darunter, ‚Einstellen‘ und ganz außen rot ‚Löschen‘.
3. Etwa eine Fingerbreite weit wischen und loslassen. Erwartet: die Kachel rastet weich ein und bleibt offen, vom Titel ist links noch ein Teil zu sehen.
4. Dasselbe am iPhone hoch und quer in der Startliste. Erwartet: wie in 2 und 3.

**P-107/2 – Rollen gegen Wischen**
1. iPad und iPhone, Liste ‚Reiselogbücher‘ mit mehreren Kacheln: auf einer Kachel senkrecht nach oben wischen. Erwartet: die Liste rollt, keine Kachel bewegt sich seitlich.
2. Schräg wischen, mehr nach unten als nach links. Erwartet: die Liste rollt, keine Kachel öffnet.
3. Schräg wischen, deutlich mehr nach links als nach unten. Erwartet: die Kachel folgt dem Finger, die Liste rollt nicht.

**P-107/3 – Durchwischen fragt, alles daneben ist eingegraut**
1. iPad und iPhone: eine Kachel in einem Zug weit nach links ziehen (über mehr als die halbe Kachel) und noch nicht loslassen.
2. Erwartet: die rote Kapsel ‚Löschen‘ wird breit, ‚Einstellen‘ weicht.
3. Loslassen. Erwartet: aus der roten Kapsel wächst die Sprechblase ‚‚<Titel>‘ mit allen Einträgen löschen? Das kann nicht rückgängig gemacht werden. Tipp: Vorher
   ein Backup erstellen.‘ mit ‚Reiselogbuch löschen‘ (rot) und ‚Abbrechen‘; alles daneben ist leicht eingegraut, die Kachel bleibt offen.
4. Daneben tippen (auf eine andere Kachel, den Kopf, den Inhalt). Erwartet: nichts geschieht, die Sprechblase bleibt.
5. ‚Abbrechen‘ tippen. Erwartet: die Sprechblase ist weg, das Grau ist weg, die Kachel gleitet zurück, das Reiselogbuch ist noch da.

**P-107/4 – Zurückwischen: Kapseln werden kleiner und blasser**
1. iPad und iPhone: eine Kachel nach links wischen, bis sie offen bleibt.
2. Die offene Kachel langsam nach rechts zurückwischen.
3. Erwartet: die Kapseln ‚Einstellen‘ und ‚Löschen‘ werden dabei kleiner und blasser; ist die Kachel geschlossen, ist keine Kapsel mehr zu sehen.

**P-107/5 – Hereinwischen der Seitenleiste und Zurückwischen wie bisher**
1. iPad quer oder hoch: die Seitenleiste mit panel-left ausblenden, dann im Reiselogbuch von irgendwo nach rechts wischen.
2. Erwartet: die Seitenleiste ‚Reiselogbücher‘ kommt herein wie bisher, keine Kachel ist offen.
3. iPhone: ein Reiselogbuch öffnen und im Inhalt nach rechts wischen. Erwartet: zurück zur Startliste wie bisher, keine Kachel ist offen.

**P-107/6 – Kontextmenü wie bisher**
1. iPad und iPhone: eine Kachel ohne zu wischen etwa eine halbe Sekunde drücken.
2. Erwartet: das Kontextmenü mit ‚Reiselogbuch einstellen‘ und ‚Reiselogbuch löschen‘ (rot) wie bisher, die Kachel ist blau getönt und nicht verschoben.
3. Daneben tippen. Erwartet: das Menü schließt, sonst geschieht nichts.

**P-107/7 – VoiceOver**
1. iPad und iPhone: VoiceOver einschalten (Einstellungen › Bedienungshilfen › VoiceOver).
2. In der Liste ‚Reiselogbücher‘ mit einem Finger nach rechts wischen, von Kachel zu Kachel. Erwartet: jede Kachel wird einzeln angesagt (Titel, Zeitraum, Zustand), keine
   Kapsel ‚Einstellen‘ oder ‚Löschen‘ dazwischen.
3. Auf einer Kachel doppeltippen und beim zweiten Tippen halten. Erwartet: das Kontextmenü mit ‚Reiselogbuch einstellen‘ und ‚Reiselogbuch löschen‘ wird angesagt.
4. Das Menü schließen (mit zwei Fingern ein ‚Z‘ zeichnen), VoiceOver wieder ausschalten.

**P-107/8 – Bewegung reduzieren**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Bewegung › ‚Bewegung reduzieren‘ ein; App neu öffnen.
2. Eine Kachel nach links wischen. Erwartet: die Kachel folgt weiter dem Finger; die Kapseln blenden nur ein, ohne zu wachsen.
3. Loslassen bzw. auf die Kachel tippen. Erwartet: die Kachel steht sofort offen bzw. sofort wieder an ihrem Platz, ohne Gleiten.
4. ‚Bewegung reduzieren‘ wieder aus.

**P-107/9 – Größte Textgröße**
1. iPad und iPhone: Einstellungen › Bedienungshilfen › Anzeige & Textgröße › Größerer Text ein, Regler ganz nach rechts; App neu öffnen.
2. Eine Kachel nach links wischen, bis sie offen bleibt.
3. Erwartet: die Wörter ‚Einstellen‘ und ‚Löschen‘ sind größer und ganz zu lesen, nichts ist abgeschnitten oder überlappt, keine Kapsel ragt aus dem Bild.
4. Textgröße wieder zurückstellen.

**P-107/10 – Dunkel**
1. iPad und iPhone: Mehr (‚…‘) der Liste ‚Reiselogbücher‘ › ‚Darstellung ›‘ › ‚Dunkel‘.
2. Eine Kachel nach links wischen, bis sie offen bleibt. Erwartet: ‚Löschen‘ rot wie andere rote Schaltflächen, ‚Einstellen‘ wie runde Schaltflächen, beide Wörter gut lesbar.
3. ‚Löschen‘ antippen. Erwartet: die Sprechblase ‚‚<Titel>‘ mit allen Einträgen löschen? …‘; das Eingrauen daneben ist auch dunkel zu sehen.
4. ‚Abbrechen‘ tippen, Darstellung wieder wie vorher (‚Automatisch‘).

## 3.56.3 – 15.11.2026

Reiselogbuch 3.56.3 · AppDesign 4.59.3 (Designrichtlinie allgemein 4.59.3) · Designrichtlinie Reiselogbuch 3.56.3 · Zusammenarbeit allgemein 3.14.1

**Korrektur: fremder Text bleibt Text, Prüfungen ohne Wackler, Texte nachgeführt** (AppDesign APD-54, APD-85 Teil 6, APD-131, APD-133; Sitzungen 0118 und 0119). Aussehen und
Bedienung bleiben gleich.

- **AppDesign APD-54 – fremden Text bereinigen** (`AppDesign/arbeit/APD-54 Befund und Testfall-Liste.md`, APD-54/T-1 bis T-10): die Smileys der
  Schnellauswahl kamen ohne Bereinigung in die Smiley-Leiste und in die Sprechblase ‚… aus der Schnellauswahl entfernen?‘. Beim Tippen entstehen dort nur
  Emojis; über ‚Backup laden‘ und den Abgleich konnte aber beliebiger Text hineinkommen. Jetzt werden beide Stellen bereinigt (`esc()`), und `normalize`
  übernimmt aus `moodUsage`, `foodUsage`, `hiddenMoods` und `hiddenFood` nur Schlüssel, die genau ein Emoji sind – auch zusammengesetzte (🚶🏽‍♂️, ☹️).
  In allen anderen Ansichten (Liste, Reiselogbuch, Suche, Tageserfassung, Einstellen, Fazit, Vorschau) fand die neue Prüfung keine Lücke.
- **Warum die Prüfung es übersah:** es gab keine Prüfung mit fremdem Text in der Schnellauswahl; nur die Tabelle wurde geprüft (RLB-121/M-12).
- **AppDesign APD-85 Teil 6 – Wackler in WebKit:** die 8 Prüfungen mit langem Drücken (`ablauf-seitenleiste-position`, `ablauf-seitenleiste-hoch`,
  `ablauf-seitenleiste-kontextmenue`, `ablauf-einstellen`, `ablauf-iphone`, `ablauf-markierung-menues`, `ablauf-messung`, `ablauf-texte-ablaeufe`) warten
  mit `langDruecken` auf die Endlage statt einer festen Pause. In `ablauf-markierung-menues` bleibt das lange Drücken für `checkWachsen` ohne Warten –
  dort wird das Wachsen selbst gemessen.
- **AppDesign APD-131 – Texte nachgeführt:** `PROMPT.md` ‚Tage als Kästen‘ (Bezeichnung halbfett, Emojis so groß wie im Wert, R-6.5); `tests/README.md`
  mit den Zeilen für `ablauf-einstellen`, `ablauf-jahre`, `ablauf-leer`, `ablauf-glas`, `ablauf-schicht-oben`.
- **AppDesign APD-133 – nach dem Drehen steht der Inhalt am Ende** (`ui.js`, R-8.1; Sitzung 0119): kam das Ereignis `resize` später als die neue
  Fenstergröße, stand nach dem Drehen das Ende des Reiselogbuchs im Bild statt des obersten Tags (gemessen nur im WebKit der Prüfumgebung unter Last,
  am Gerät nie gemeldet). Jetzt bleibt der oberste Tag (AppDesign `arbeit/APD-133 Befund Drehen.md`, APD-133/B-1 bis B-6).
- **Prüfungen:** neu `tests/ablauf-fremdtext.mjs` (iPad quer, iPhone hoch; Chromium und WebKit grün, gegen 3.56.2 rot) und
  `tests/ablauf-drehen-luecke.mjs` (iPad hoch, Drehen mit Lücke; Chromium und WebKit grün, gegen AppDesign 4.59.2 rot).

Testfälle P-106 (Schritt für Schritt, Zusammenarbeit allgemein 3.14.1). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-106/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.56.3 · erstellt am … · AppDesign 4.59.3‘.

**P-106/1 – Smileys der Schnellauswahl sind noch da**
1. iPhone oder iPad: ein Reiselogbuch öffnen und einen Tag antippen (Tageserfassung).
2. Die Smiley-Leisten unter ‚Wie war was?‘ und unter ‚Essen und Trinken‘ ansehen. Erwartet: dieselben Smileys wie vor der neuen Version, deine häufigsten zuerst.
3. Einen Smiley antippen. Erwartet: er steht im Textfeld darunter.

## 3.56.2 – 14.11.2026

Reiselogbuch 3.56.2 · AppDesign 4.59.2 (Designrichtlinie allgemein 4.59.2) · Designrichtlinie Reiselogbuch 3.56.2 · Zusammenarbeit allgemein 3.13.1

**Korrektur: iPhone – Bild springt nach dem Zurückdrehen nach oben** (AppDesign APD-129 Teil 2) – deine Rückmeldung zu P-104 (/1, /2, /3 nicht ok,
Sitzung 0113), Messung am iPhone `AppDesign/arbeit/APD-129/messung-2026-11-14-2137.txt`, Befund und Testfall-Liste
`AppDesign/arbeit/APD-129 Teil 2 Befund und Testfall-Liste.md` (APD-129/M-10 bis M-18).

- **AppDesign 4.59.2 – kein Sprung nach dem Drehen (R-8.1, R-4.6):** am iPhone vom Home-Bildschirm meldet Safari nach quer → hoch den oberen sicheren
  Rand noch 250–300 ms mit der Statusleiste (62 px); Kopfzeile, Startliste und Blatt standen so lange 62 px zu tief und sprangen dann hoch. Jetzt
  bestimmt `ui.js` den oberen Rand dort selbst (hoch und Fenster niedriger als der Bildschirm: 0) und stellt die Verschiebung um die Statusleiste im
  selben Augenblick zurück – das Bild steht sofort an seinem Platz, wie am iPad. Quer, am iPad und in Safari bleibt alles wie bisher.
- **Warum die Prüfung ihn übersah:** die Prüfumgebung kennt keine sicheren Ränder, und `ablauf-drehen-iphone` prüfte nur den Stand nach dem Drehen.
  Jetzt bildet das Safari-Modell den nachhinkenden Rand nach (`safeOben`), und die Prüfung nimmt jedes Bild ab der Meldung auf.
- **Prüfungen:** `ablauf-drehen-iphone` um APD-129/M-10 bis M-16 erweitert (Startliste, Reiselogbuch gerollt, Blatt offen, zweimal gedreht, quer und
  in Safari unverändert, jedes Bild ± 1 px); gegen 3.56.1 bzw. ohne Teil A rot (APD-129/M-18, Chromium und WebKit).

Testfälle P-105 (Schritt für Schritt, Zusammenarbeit allgemein 3.13.1). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-105/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.56.2 · erstellt am … · AppDesign 4.59.2‘.

**P-105/1 – Startliste drehen (iPhone)**
1. iPhone hoch, hell: die Startliste ‚Reiselogbücher‘ ansehen.
2. Auf quer drehen, kurz warten, wieder auf hoch drehen und dabei auf den oberen Rand achten.
3. Erwartet: die Startliste steht sofort direkt unter der Statusleiste und springt nicht nach oben (wie am iPad); ‚…‘ (Mehr) öffnet beim ersten Tippen das Menü.

**P-105/2 – Reiselogbuch drehen (iPhone)**
1. iPhone hoch, hell: ein Reiselogbuch öffnen und etwas nach unten rollen.
2. Auf quer drehen, kurz warten, wieder auf hoch drehen und dabei auf die Kopfzeile achten.
3. Erwartet: die Kopfzeile steht sofort direkt unter der Statusleiste und springt nicht nach oben; oben steht derselbe Tag wie vorher; der Zurück-Knopf (chevron-left) reagiert beim ersten Tippen.

**P-105/3 – Blatt drehen (iPhone)**
1. iPhone hoch, hell: im Reiselogbuch einen Tag antippen (das Blatt öffnet sich), nicht in ein Feld tippen.
2. Auf quer drehen, kurz warten, wieder auf hoch drehen und dabei auf den oberen Rand des Blatts achten.
3. Erwartet: das Blatt beginnt sofort knapp unter der Statusleiste und springt nicht nach oben; x schließt es beim ersten Tippen.

**P-105/4 – Tastatur wie bisher (iPhone)**
1. iPhone hoch, hell: einen Tag antippen und im Blatt in das Feld ‚Verlauf‘ tippen.
2. Ein paar Wörter schreiben, dann auf eine freie Stelle im Blatt tippen (die Tastatur geht zu).
3. Erwartet: das Feld bleibt beim Schreiben über der Tastatur sichtbar; nach dem Schließen der Tastatur springt nichts.

## 3.56.1 – 14.11.2026

Reiselogbuch 3.56.1 · AppDesign 4.59.1 (Designrichtlinie allgemein 4.59.1) · Designrichtlinie Reiselogbuch 3.56.1 · Zusammenarbeit allgemein 3.12.0

**Korrektur: iPhone – App rutscht nach dem Drehen nach unten** (AppDesign APD-129) – deine Meldung vom 14.11.2026 (Sitzung 0112), Messung am iPhone
`AppDesign/arbeit/APD-129/messung-2026-11-14-0948.txt`, Befund und Testfall-Liste `AppDesign/arbeit/APD-129 Befund und Testfall-Liste.md`.

- **AppDesign 4.59.1 – nach dem Drehen keine Verschiebung mehr (R-8.1):** am iPhone vom Home-Bildschirm ließ Safari nach hoch → quer → hoch die Seite
  um die Statusleiste (62 px) verschoben; `ui.js` hielt das für die Tastatur und schob die App nach – sie stand etwa 1 cm tiefer, Antippen traf daneben.
  Jetzt setzt `ui.js` die Seite ohne Tastatur und ohne Feld mit Fokus auf 0 zurück; bei offener Tastatur bleibt alles wie bisher.
- **Warum die Prüfung ihn übersah:** das Safari-Modell drehte am iPhone direkt von hoch auf quer und zurück, ohne die Verschiebung um die Statusleiste.
  Jetzt bildet es sie wie gemessen nach (`drehRest`, `safariDrehenHoch`).
- **Prüfungen:** neu `ablauf-drehen-iphone` (APD-129/M-1 bis M-6: Startliste, Reiselogbuch gerollt, Blatt offen, zweimal gedreht, ohne Verschiebung,
  Tastatur offen), gegen 3.56.0 rot (APD-129/M-9, Chromium und WebKit).

Testfälle P-104 (Schritt für Schritt, Zusammenarbeit allgemein 3.12.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-104/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.56.1 · erstellt am … · AppDesign 4.59.1‘.

**P-104/1 – Startliste drehen (iPhone)**
1. iPhone hoch, hell: die Startliste ‚Reiselogbücher‘ ansehen.
2. Auf quer drehen, kurz warten, wieder auf hoch drehen.
3. Erwartet: die Startliste steht wie vorher direkt unter der Statusleiste; ‚…‘ (Mehr) öffnet beim ersten Tippen das Menü.

**P-104/2 – Reiselogbuch drehen (iPhone)**
1. iPhone hoch, hell: ein Reiselogbuch öffnen und etwas nach unten rollen.
2. Auf quer drehen, kurz warten, wieder auf hoch drehen.
3. Erwartet: die Kopfzeile steht direkt unter der Statusleiste, oben steht derselbe Tag wie vorher; der Zurück-Knopf (chevron-left) reagiert beim ersten Tippen.

**P-104/3 – Blatt drehen (iPhone)**
1. iPhone hoch, hell: im Reiselogbuch einen Tag antippen (das Blatt öffnet sich), nicht in ein Feld tippen.
2. Auf quer drehen, kurz warten, wieder auf hoch drehen.
3. Erwartet: das Blatt beginnt wie vorher knapp unter der Statusleiste; x schließt es beim ersten Tippen.

**P-104/4 – Tastatur wie bisher (iPhone)**
1. iPhone hoch, hell: einen Tag antippen und im Blatt in das Feld ‚Verlauf‘ tippen.
2. Ein paar Wörter schreiben, dann auf eine freie Stelle im Blatt tippen (die Tastatur geht zu).
3. Erwartet: das Feld bleibt beim Schreiben über der Tastatur sichtbar; nach dem Schließen der Tastatur springt nichts.

## 3.56.0 – 13.11.2026

Reiselogbuch 3.56.0 · AppDesign 4.59.0 (Designrichtlinie allgemein 4.59.0) · Designrichtlinie Reiselogbuch 3.56.0 · Zusammenarbeit allgemein 3.12.0

**Statistik: teuerste und günstigste Quartiere** (RLB-121) – dein ‚Ja‘ vom 13.11.2026 (Sitzung 0109, `AppDesign/arbeit/0109 RLB-121 Bau-Frage.md`, in
Sitzung 0110 bestätigt). Muster `AppDesign/arbeit/RLB-121/index.html`, Testfall-Liste `AppDesign/arbeit/RLB-121 Testfall-Liste.md` (RLB-121/M-1 bis M-17).

- **Zwei neue Zeilen unter ‚Quartierkosten‘** (App, Vorschau, Ausgabe): ‚Teuerste Quartiere‘ und ‚Günstigste Quartiere‘, je höchstens 3 Aufenthalte als
  ‚Name (Preis je Nacht)‘ mit ‚·‘. Preis je Nacht = Preis ÷ Nächte, jeder Aufenthalt für sich (wie in der Quartierliste); erst ab 2 Aufenthalten mit
  Preis; kein Aufenthalt in beiden Zeilen – die teurere Hälfte oben, bei ungerader Zahl der mittlere oben; gleicher Preis: der frühere zuerst
  (RLB-121/D-1 bis D-5). Ohne ‚Preis der Quartiere erfassen‘ oder ohne Spalte Quartier keine der beiden Zeilen.
- **AppDesign 4.59.0 – Aufzählung mit langen Einträgen (R-10.5):** ein Eintrag bleibt am Stück, wenn er in die Zeile passt; sonst bricht er im
  Namen um, der Preis in Klammern und der ‚·‘ bleiben beim letzten Wort. Wetter und Smileys sehen aus wie bisher.
- **AppDesign 4.59.0 – Umbau bei großer Schrift im schmalen Inhalt (R-1.10, RLB-121/W-3, W-4):** am iPad hoch neben der Seitenleiste (Inhalt unter
  600 px) steht ab Text XXL die Bezeichnung über dem Wert – wie am iPhone hoch. Anlass: beim Bau ragte die Statistik dort bei großer Schrift hinaus
  (Befund `AppDesign/arbeit/0110 RLB-121 iPad hoch.md`); das Muster hatte iPad hoch nur ohne Seitenleiste nachgebildet.
- **Prüfungen:** `ablauf-preis-km` RLB-121/M-1 bis M-14, M-16 (vier Lagen, drei Textgrößen, Drehen, Preis ändern und verwerfen, Vorschau, Ausgabe,
  Gegenprobe RLB-121/M-11); `ablauf-abgleich-faelle` Fall 18 (RLB-121/M-15); `checkAufzaehlung` (AppDesign) erweitert; `oeffnen-position` zusätzlich mit Text 23
  (`alle.mjs`): Seitenleiste aus und ein am iPad hoch – oben bleibt derselbe Tag (im ersten vollen Lauf sprang er, behoben in AppDesign 4.59.0 `keepPlace`).

Testfälle P-103 (Schritt für Schritt, Zusammenarbeit allgemein 3.12.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-103/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.56.0 · erstellt am … · AppDesign 4.59.0‘.

**P-103/1 – Zwei neue Zeilen (iPad quer)**
1. iPad quer, hell: ein Reiselogbuch mit mindestens 2 Quartieren mit Preis öffnen (‚Preis der Quartiere erfassen‘ an).
2. Ganz nach unten zur Statistik rollen.
3. Erwartet: direkt unter ‚Quartierkosten:‘ die Zeilen ‚Teuerste Quartiere:‘ und ‚Günstigste Quartiere:‘, je Eintrag ‚Name (Preis je Nacht €)‘,
   getrennt mit ‚·‘; kein Quartier steht in beiden Zeilen.

**P-103/2 – Lesbarkeit (iPad quer)**
1. iPad quer, hell: wie P-103/1 die Statistik ansehen.
2. Auf die Umbrüche der beiden Zeilen achten.
3. Erwartet: kein Preis ist getrennt, keine Zeile beginnt mit ‚·‘, nichts ist abgeschnitten.

**P-103/3 – Große Schrift (iPad hoch)**
1. iPad hoch, hell, Seitenleiste eingeblendet; in den Einstellungen ‚Anzeige & Helligkeit‘ → ‚Textgröße‘ die vorletzte oder letzte Stufe wählen.
2. In der App die Statistik ansehen.
3. Erwartet: Bezeichnung über dem Wert (untereinander), nichts ragt rechts hinaus. Danach die Textgröße wieder zurückstellen.

**P-103/4 – Ausgabe als PDF bzw. HTML (iPad)**
1. iPad quer, hell: im Reiselogbuch aus P-103/1 oben das Teilen-Icon (share) antippen und ‚HTML‘ wählen (PDF geht mit iOS 27 zurzeit nicht).
2. Die Datei öffnen und zur Statistik rollen.
3. Erwartet: dieselben zwei Zeilen wie in der App, in der Schrift der Ausgabe, kein Preis getrennt.

## 3.55.1 – 13.11.2026

Reiselogbuch 3.55.1 · AppDesign 4.57.0 (Designrichtlinie allgemein 4.57.0) · Designrichtlinie Reiselogbuch 3.55.1 · Zusammenarbeit allgemein 3.11.0

**Hinweis hinter ‚PDF‘** (RLB-124, Korrektur aus P-101/16 Schritt 3) – dein ‚Ja‘ vom 13.11.2026, Sitzung 0107.

- **Teilen-Menü: ‚PDF (mit iOS 27 zurzeit nicht möglich)‘ (RLB-124/W-1):** In der App vom Home-Bildschirm übergeht iOS/iPadOS 27.2 das Drucken
  (`print()`) in jeder Form, in Safari geht es (Proben A–D und Versuch `AppDesign/arbeit/RLB-124/`, 12.11.2026). Der Punkt trägt darum immer diesen
  Hinweis; die PDF-Funktion selbst, die graue Zeile darunter, Vorschau und Abgleichbericht bleiben unverändert – nach einem Update von iOS 27 soll sie
  wieder gehen (Nutzer 13.11.2026). Warum die Prüfung es übersah: die Prüfungen laufen in Chromium und WebKit als Browser, den Home-Bildschirm-Modus
  von iOS und sein Drucken-Menü bilden sie nicht nach (Gerät).
- **Prüfungen:** `ablauf-gesamt` erwartet den neuen Titel im Teilen-Menü (R-6.4).

Testfälle P-102 (Schritt für Schritt, Zusammenarbeit allgemein 3.11.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-102/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.55.1 · erstellt am … · AppDesign 4.57.0‘.

**P-102/1 – Hinweis im Teilen-Menü (iPad)**
1. iPad quer, hell, App vom Home-Bildschirm: ein Reiselogbuch öffnen.
2. Oben das Teilen-Icon (share) antippen.
3. Erwartet: die Punkte ‚Vorschau‘, ‚HTML‘ und ‚PDF (mit iOS 27 zurzeit nicht möglich)‘, darunter grau ‚Im Drucken-Menü Teilen, dann ‚In Dateien
   sichern‘‘. Menü mit Antippen daneben schließen.

**P-102/2 – Hinweis ganz lesbar (iPhone)**
1. iPhone hoch, hell, App vom Home-Bildschirm: ein Reiselogbuch öffnen.
2. Oben das Teilen-Icon (share) antippen.
3. Erwartet: ‚PDF (mit iOS 27 zurzeit nicht möglich)‘ ist ganz zu lesen (bei Bedarf in zwei Zeilen), nichts abgeschnitten, das Menü liegt ganz im
   Bildschirm.

**P-102/3 – Safari druckt weiter**
1. iPad quer, hell: in **Safari** https://g811141a.github.io/ReiseLogBuch/ öffnen und ein Reiselogbuch öffnen.
2. Teilen-Icon (share) antippen, dann ‚PDF (mit iOS 27 zurzeit nicht möglich)‘.
3. Erwartet: derselbe Hinweis im Menü; danach das Fenster ‚Ausgabe V…‘ mit ‚Drucken-Menü geöffnet für‘ und das Drucken-Menü öffnet sich. Drucken-Menü
   schließen, Fenster mit x schließen.

## 3.55.0 – 12.11.2026

Reiselogbuch 3.55.0 · AppDesign 4.57.0 (Designrichtlinie allgemein 4.57.0) · Designrichtlinie Reiselogbuch 3.55.0 · Zusammenarbeit allgemein 3.11.0

**Eingabefelder, Verlauf, Gleiten, Tageskachel, Statistik, Dateiname** (RLB-123, RLB-122, RLB-120; AppDesign APD-126, APD-124, APD-127, APD-116) – dein
‚Ja, alle 10 Punkte‘ vom 08.11.2026, Sitzung 0105.

- **Verlauf: Vorschläge über dem Feld, am Ende, danach klein (RLB-123, behebt P-100/1):** die Vorschläge stehen wieder über dem Feld; ein angetippter
  Vorschlag kommt als neue Zeile nach der letzten Zeile, auch wenn der Cursor woanders steht, danach geht es klein weiter (AppDesign APD-126/W-3, W-4);
  ‚Sonstiges …‘ hängt am Ende eine leere Zeile an (ist die letzte schon leer, keine zweite) – dort beginnt das Wort wie jeder Zeilenanfang groß (R-5.2);
  die neue letzte Zeile wird ins Bild gerollt; der Verlauf ist leer einzeilig (`appendLine` statt `insertAtCursor`/`insertLineTop`; Fazit ohne `rows="8"`).
- **Cursor am Ende, leere Felder einzeilig (AppDesign APD-126):** tippst du ein Feld zum ersten Mal an, steht der Cursor hinter dem letzten Zeichen;
  leere Textfelder sind eine Zeile hoch und wachsen und schrumpfen mit.
- **Rückgängig im Feld (AppDesign APD-124):** ⓧ leert sofort, auch mehrzeilig, ohne Sprechblase; danach holt das Rückgängig-Icon den Text zurück, bis du
  etwas tippst; der Text liegt zusätzlich in der Zwischenablage.
- **Gleitbewegungen wie in Notizen (AppDesign APD-127):** Seitenleiste, Navigation, Blatt, iPad-Fenster mit der Tastatur und ‚Titel antippen‘ gleiten beim
  Öffnen weich mit Feder (0,35 s), beim Schließen ruhig (0,25 s).
- **Tageskachel und Kopfverlauf (RLB-120):** Emojis der Bezeichnung und das Wetter im Kopf in Textgröße, Bezeichnung halbfett, Spalte 1 breiter, Linien vor
  dem ersten und nach dem letzten Feld; Kopfverlauf (weiß → grau) in der Bezeichnung, in den Kopfzeilen der Tabellen und in der Ausgabe (HTML/PDF); in der
  gelb markierten und der ausgewählten Kachel beginnt er mit der Farbe der Kachel (`--kachel-bg`).
- **Statistik: Umbruch nur nach dem ‚·‘ (RLB-122):** Wetter und Smileys als Aufzählung (`aufzaehlung`) in App, Vorschau und Ausgabe – ‚8×⛅‘ bleibt
  zusammen; `PROMPT.md` nach RLB-122/W-3.
- **Dateiname allein in einer Zeile (AppDesign APD-116):** nach Backup, Ausgabe und Abgleichbericht steht der Dateiname fett und zentriert in einer eigenen
  Zeile unter dem Satz.
- **Prüfungen:** neu `ablauf-feld-cursor` (APD-126/B-1 bis B-12, vier Lagen, Gegenprobe `PRUEF_V=alt`); `verlauf-vorschlaege` auf RLB-123/B-1 bis B-8
  umgestellt; `ablauf-feld-rollen` (RLB-123/B-1 ersetzt APD-115/M-8); `regeln-ablauf` (`checkClear`, Gegenprobe); `checkGleiten` in `ablauf-blatt`,
  `ablauf-navigation`, `ablauf-seitenleiste-position`, `ablauf-titel-oben`, `ablauf-feld-tastatur`; `ablauf-preis-km` (RLB-120/B-2, B-4, B-11, RLB-122);
  `checkDateiname` in `ablauf-abgleich` und `ablauf-gesamt`; `backup-regeln` in vier Lagen.
  Hinein gleitet jetzt 0,5 s (R-1.12): 25 Prüfungen warten nach dem Öffnen aus der Liste bzw. dem Zurück zusätzlich auf das Ende der Bewegung
  (`navFertig`) – im ersten vollen Lauf maßen `oeffnen-position` und `kapsel-iphone` mitten in der Bewegung; `ablauf-iphone` erwartet nach einem
  Vorschlag ‚Freetour sydney‘ (R-5.2 neu).

Testfälle P-101 (Schritt für Schritt, Zusammenarbeit allgemein 3.11.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-101/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.55.0 · erstellt am … · AppDesign 4.57.0‘.

**P-101/1 – Cursor am Ende**
1. iPad quer, hell: ein Reiselogbuch öffnen und einen Tag antippen.
2. In ‚Quartier‘ (mit Text) vorn auf den ersten Buchstaben tippen; danach noch einmal vorn tippen.
3. Erwartet: nach dem ersten Antippen steht der Cursor hinter dem letzten Zeichen; nach dem zweiten an der angetippten Stelle.

**P-101/2 – Leeres Feld einzeilig, wächst mit**
1. iPhone hoch, hell: einen Tag mit leerem ‚Wie war was?‘ öffnen.
2. Das Feld ansehen, antippen, ‚Gut‘ tippen, Eingabetaste, ‚Essen‘ tippen; dann alles löschen.
3. Erwartet: leer ist das Feld eine Zeile hoch; nach der Eingabetaste zwei Zeilen; nach dem Löschen wieder eine Zeile; der Cursor bleibt über der
   Tastatur sichtbar.

**P-101/3 – Verlauf: Vorschlag über dem Feld, am Ende, klein weiter** (wiederholt P-100/1)
1. iPad quer, hell: einen Tag mit zwei Zeilen im Verlauf öffnen.
2. In die erste Zeile des Verlaufs tippen, oben über dem Feld auf ‚Weiterfahrt nach …‘ tippen, dann ‚rom‘ tippen.
3. Erwartet: die Vorschläge stehen über dem Feld; ‚Weiterfahrt nach rom‘ steht als neue letzte Zeile, die Tastatur blieb auf Kleinbuchstaben.

**P-101/4 – ‚Sonstiges …‘**
1. iPhone hoch, hell: einen Tag mit Verlauf öffnen.
2. Über dem Feld auf ‚Sonstiges …‘ tippen, noch einmal auf ‚Sonstiges …‘ tippen.
3. Erwartet: am Ende steht genau eine neue leere Zeile mit dem Cursor, sie ist zu sehen. Danach mit x ‚Änderungen verwerfen‘.

**P-101/5 – Seitenleiste gleitet wie in Notizen**
1. iPad quer, hell: die Seitenleiste mit dem Knopf links oben aus- und wieder einblenden; zum Vergleich in Notizen dasselbe.
2. Mehrmals wiederholen.
3. Erwartet: einblenden weich, ohne Nachschwingen, etwa so schnell wie in Notizen; ausblenden etwas schneller und ruhig.

**P-101/6 – Blatt und Navigation am iPhone**
1. iPhone hoch, hell: ein Reiselogbuch öffnen und mit ‚<‘ zurück; einen Tag öffnen und mit x schließen; einen Tag öffnen, das Blatt halb nach unten
   ziehen und loslassen.
2. Jeweils mehrmals.
3. Erwartet: hinein und öffnen weich (nicht ‚extrem schnell‘), zurück und schließen ruhig; nach dem Loslassen gleitet das Blatt zurück; nichts springt.

**P-101/7 – Titel antippen = nach oben**
1. iPad quer, hell: ein langes Reiselogbuch öffnen, weit nach unten rollen.
2. Auf den Titel oben in der Kopfzeile tippen.
3. Erwartet: der Inhalt gleitet weich ganz nach oben, ohne Nachschwingen.

**P-101/8 – Rückgängig im Feld**
1. iPhone hoch, hell: einen Tag öffnen, ‚Ort‘ antippen.
2. ⓧ antippen. Erwartet: das Feld ist leer, rechts im Feld ein graues Rückgängig-Icon.
3. Rückgängig antippen. Erwartet: der Ort steht wieder da, der Cursor am Ende, rechts wieder das ⓧ.

**P-101/9 – Mehrzeilig ohne Sprechblase**
1. iPad quer, hell: einen Tag mit mehreren Zeilen im Verlauf öffnen, den Verlauf antippen.
2. ⓧ antippen. Erwartet: sofort leer, keine Sprechblase, das Feld ist eine Zeile hoch.
3. Rückgängig antippen. Erwartet: alle Zeilen sind zurück, das Feld ist wieder so hoch wie vorher.

**P-101/10 – Zwischenablage**
1. iPhone hoch, hell: einen Tag öffnen, den Verlauf antippen, ⓧ antippen.
2. In Notizen in eine Notiz tippen und ‚Einsetzen‘ wählen.
3. Erwartet: der geleerte Verlauf wird eingesetzt. Danach im Reiselogbuch mit x ‚Änderungen verwerfen‘.

**P-101/11 – Rückgängig verfällt**
1. iPad quer, hell: einen Tag öffnen, ‚Quartier‘ antippen, ⓧ antippen, dann ‚a‘ tippen.
2. Erwartet: rechts das ⓧ statt Rückgängig.
3. In ein anderes Feld tippen, dort ⓧ antippen, dann zurück in ‚Quartier‘ und wieder in das geleerte Feld. Erwartet: im geleerten Feld kein Knopf.
   Danach mit x ‚Änderungen verwerfen‘.

**P-101/12 – Dateiname nach ‚Backup erstellen‘**
1. iPad hoch, hell: in der Seitenleiste oben ‚…‘ (Mehr) → ‚Backup erstellen‘.
2. Im Teilen-Menü ‚In Dateien sichern‘ wählen und sichern.
3. Erwartet: kleines Fenster ‚Backup‘ mit ‚✅ Teilen-Menü abgeschlossen für‘, darunter fett, zentriert und allein ‚Ω Backup Reiselogbuch JJJJ.MM.TT
   hh.mm.json‘; bricht der Name um, dann nur an einem Leerzeichen.

**P-101/13 – Dateiname nach abgebrochener Ausgabe**
1. iPhone quer, hell: ein Reiselogbuch öffnen, oben das Teilen-Icon (share) → ‚HTML‘.
2. Das Teilen-Menü ohne Auswahl schließen.
3. Erwartet: Fenster ‚Ausgabe V…‘ mit ‚⚠️ Teilen-Menü abgebrochen – nicht gespeichert:‘, darunter fett, zentriert und allein der Name ‚Reiselogbuch
   <Titel> JJJJ.MM.TT-JJJJ.MM.TT V….html‘; das Datum ‚JJJJ.MM.TT-JJJJ.MM.TT‘ bleibt zusammen.

**P-101/14 – Statistik: Umbruch nur nach ‚·‘**
1. iPhone hoch, hell: ein Reiselogbuch mit vielen verschiedenen Wetter-Zeichen und Smileys öffnen, nach unten zur ‚Statistik‘ rollen.
2. Die Zeilen ‚Wetter‘ und ‚Smileys‘ ansehen.
3. Erwartet: jede umbrochene Zeile endet mit ‚·‘, die nächste beginnt mit der Anzahl (z. B. ‚8×⛅‘); Anzahl und Zeichen stehen nie getrennt.

**P-101/15 – Tageskachel mit Verlauf**
1. iPhone hoch, hell: ein Reiselogbuch öffnen.
2. Die Tageskacheln ansehen. Erwartet: Spalte 1 links weiß, nach rechts grau, Text fett; Emojis in Spalte 1 und das Wetter oben rechts so groß wie die
   Smileys in Spalte 2; eine Linie unter dem Datum und eine unter der letzten Zeile.
3. iPhone-Einstellungen › Anzeige & Helligkeit › Textgröße ganz groß (Größere Textgrößen ein), zurück in die App. Erwartet: jede Bezeichnung als Streifen
   über dem Wert, oben weiß, nach unten grau.
4. Darstellung dunkel. Erwartet: der Verlauf zart von Dunkelgrau zu etwas hellerem Grau, Text gut lesbar.

**P-101/16 – Kopfzeile in Tabelle und Ausgabe**
1. iPad quer, hell: ein Reiselogbuch öffnen. Erwartet: die Kopfzeile der Tabelle der Tage und der Quartiere oben weiß, nach unten grau.
2. Teilen-Icon (share) › ‚Vorschau‘. Erwartet: die Kopfzeilen der Tabellen oben weiß, nach unten grau.
3. Vorschau schließen, Teilen-Icon (share) › ‚PDF‘, im Drucken-Menü die Vorschau ansehen. Erwartet: im PDF dieselben Kopfzeilen mit Verlauf.

## 3.54.0 – 08.11.2026

Reiselogbuch 3.54.0 · AppDesign 4.56.0 (Designrichtlinie allgemein 4.56.0) · Designrichtlinie Reiselogbuch 3.54.0 · Zusammenarbeit allgemein 3.10.0

**Rollen wie Apple, Feld wechseln ohne Ruckeln, ‚Verlauf‘ über dem Feld** (AppDesign APD-115) – dein Ja vom 08.11.2026, Sitzung 0097.

- **Rollen wie Apple (AppDesign APD-115/V-3, R-4.5):** tippst du ein Feld an, rollt das Fenster nur so weit, dass es 16 px über der Tastatur endet; liegt
  es schon darüber, rollt nichts (bisher in die obere Hälfte). Im langen Verlauf bleiben die Zeile mit dem Cursor und eine halbe Zeile darunter über der
  Tastatur, auch beim Tippen.
- **Feld wechseln ohne Ruckeln (AppDesign APD-115/W-4):** tippst du bei offener Tastatur ein anderes Feld an (z. B. Ort nach Quartier), setzt die App den
  Fokus selbst – Kopfzeile und Fenster ruckeln nicht mehr (am Gerät gemessen, APD-115/N-16).
- **Tastatur zu ohne Sprung (Korrektur, AppDesign APD-115/N-13):** schließt die Tastatur (z. B. mit x), springt der Fensterinhalt nicht mehr (iPad quer bis
  342, iPhone hoch bis 307 px; auch in 3.53.0).
- **‚Verlauf‘ direkt über dem Feld (AppDesign APD-115/E-6, Variante A):** die Vorschläge (‚Tour …‘, ‚Sonstiges …‘ …) stehen jetzt unter dem Feld. Nach
  ‚Sonstiges …‘ rollt das Fenster bei einem langen Verlauf so weit, dass die neue erste Zeile zu sehen ist.
- **Prüfungen:** neu `ablauf-feld-rollen` (AppDesign APD-115/M-1 bis M-11: Feld unten antippen, Verlauf oben, langer Verlauf, Feld wechseln, Schritte 6 bis 8
  vom Gerät, ‚Verlauf‘ über dem Feld; alle vier Lagen; rot mit `ui.js` 4.55.0); `verlauf-vorschlaege` V10 (erste Zeile im Bild) war mit den Vorschlägen
  unter dem Feld rot – behoben.

Testfälle P-100 (Schritt für Schritt, Zusammenarbeit allgemein 3.10.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-100/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.54.0 · erstellt am … · AppDesign 4.56.0‘.

**P-100/1 – ‚Verlauf‘ über dem Feld**
1. iPad quer, hell: ein Reiselogbuch öffnen und einen Tag antippen.
2. Den Abschnitt ‚2 Verlauf‘ ansehen.
3. Erwartet: direkt unter ‚2 Verlauf‘ steht das Feld, darunter die Vorschläge (‚Tour …‘, ‚Sonstiges …‘ …).

**P-100/2 – Feld unten antippen: nur so weit wie nötig**
1. iPhone hoch, hell: einen Tag öffnen und das Fenster so schieben, dass ‚Wie war was?‘ ganz unten gerade noch zu sehen ist.
2. ‚Wie war was?‘ antippen.
3. Erwartet: die Tastatur öffnet sich, das Feld gleitet einmal ruhig nach oben, bis es knapp über der Tastatur steht – nicht weiter; Kopfzeile und
   Fensterkopf springen nicht.

**P-100/3 – Feld wechseln, zehnmal**
1. iPad quer bzw. iPhone hoch, hell: Reiselogbuch, Tag öffnen, Quartier antippen.
2. Ort antippen, Quartier antippen – fünfmal hin und her (liegt Ort unter der Tastatur, das Fenster vorher hochschieben, bis Ort ganz zu sehen ist).
3. Erwartet: die Tastatur bleibt offen, der Cursor steht nach dem ersten Antippen im Feld, nichts rollt, Kopfzeile und Fensterkopf springen nicht.

**P-100/4 – Ort halb verdeckt**
1. iPad quer bzw. iPhone hoch, hell: Tag öffnen, Quartier antippen.
2. Das Fenster so schieben, dass von Ort nur die obere Hälfte über der Tastatur zu sehen ist, diese Hälfte antippen.
3. Erwartet: Ort gleitet einmal ruhig ganz über die Tastatur (16 px darüber), Kopfzeile und Fensterkopf springen nicht, der Cursor steht in Ort.

**P-100/5 – Tastatur zu ohne Sprung**
1. iPad quer bzw. iPhone hoch, hell: Tag öffnen, Quartier antippen, ‚Hotel‘ tippen, Ort antippen, ‚Rom‘ tippen.
2. Oben links auf x (Abbrechen) tippen, dann in der Abfrage auf die rote Schaltfläche ‚Änderungen verwerfen‘.
3. Erwartet: die Tastatur geht zu, der Inhalt des Fensters springt dabei nicht, Kopfzeile und Fenster bleiben ruhig; danach ist das Fenster zu.

**P-100/6 – ‚Sonstiges …‘ bei langem Verlauf**
1. iPhone quer, hell: einen Tag mit mindestens 8 Zeilen im Verlauf öffnen.
2. Unter dem Feld auf ‚Sonstiges …‘ tippen.
3. Erwartet: oben im Verlauf steht eine neue leere Zeile mit dem Cursor, und sie ist zu sehen. Danach die leere Zeile wieder löschen und mit x
   ‚Änderungen verwerfen‘.

## 3.53.0 – 07.11.2026

Reiselogbuch 3.53.0 · AppDesign 4.55.0 (Designrichtlinie allgemein 4.55.0) · Designrichtlinie Reiselogbuch 3.53.0 · Zusammenarbeit allgemein 3.10.0

**Smileys in der Suche, Mehr-Knopf ganz oben, Zusammenarbeit ohne Regelwächter** (RLB-119, AppDesign APD-122, APD-121, APD-123) – dein Ja vom 07.11.2026,
Sitzung 0096.

- **Suche nach Smiley zählt richtig (RLB-119, AppDesign APD-122):** Smileys am Zeilenanfang (‚Wie war was?‘, Essen) werden jetzt wie Wörter gelb markiert
  und gezählt – im Reiselogbuch (‚1 von N‘, Pfeile) und an der Kachel der Liste (‚N Treffer‘). Bisher zählte nur ein Smiley mitten im Text, eine Suche
  nach ‚😋‘ fand beim Essen nichts. Markiert wird das ganze Zeichen mit Hautton (‚👍‘ markiert ‚👍🏽‘ ganz); das ▫️ vor den Zeilen des Verlaufs bleibt
  ungefärbt (Zeichen der App). Ausgeschaltete Spalten zählen weiter nicht.
- **Mehr-Knopf ganz oben (AppDesign APD-121):** das Safari-Modell der Prüfungen nimmt erst oberhalb y 21 den Klick weg (gemessen: bis y 20 kein Klick, ab
  y 21 schon) – an der App ändert sich nichts, die Prüfungen bilden jetzt genau das Gerät nach.
- **Zusammenarbeit 3.10.0 (AppDesign APD-123):** ohne Regelwächter – jede Antwort, nach der du etwas tun sollst, endet mit der Kachel; alles zum Lesen steht
  davor (bei Prüfen und Entscheiden zusätzlich als Datei neben der Kachel), ‚(Kontext N)‘ in jeder Frage, keine Uhrzeit- und Zeitzeile.
- **Prüfungen:** `ablauf-suche-woerter` neu mit APD-122/S-1 bis S-7 (Smileys in ‚Wie war was?‘, Essen und Verlauf, mehrere Smileys am Zeilenanfang, Liste
  ‚N Treffer‘, ⌄ zum nächsten Smiley, ausgeschaltete Spalte, Hautton; rot gegen 3.52.0); `ablauf-schicht-oben` neu mit APD-121/Y-1 bis Y-5 (Mehr ohne
  Menü öffnet bei y 21, bei y 20 nicht; die Messungen vom 07.11.2026 nachgespielt – jeder Tipp auf Mehr öffnet genau wie am Gerät; rot mit der alten
  Grenze 23).
- **Angepasst:** `ablauf-tastatur-still` lässt die Messungen ‚Mehr-Knopf oben‘ aus (keine Tastatur, nachgespielt in `ablauf-schicht-oben`);
  `ablauf-suche-woerter` wartet in der Liste auf das Suchergebnis.
- **Warum die Prüfung RLB-119 übersah:** die Suchprüfungen hatten Smileys nur mitten im Text bzw. in der Smiley-Spalte ohne Suche danach.

Testfälle P-99 (Schritt für Schritt, Zusammenarbeit allgemein 3.10.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-99/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.53.0 · erstellt am … · AppDesign 4.55.0‘.

**P-99/1 – Smiley am Zeilenanfang in ‚Wie war was?‘**
1. iPad quer, hell: ein Reiselogbuch mit eingeschalteter Spalte ‚Wie war was?‘ öffnen, in dem eine Zeile mit einem Smiley beginnt (z. B. ‚😀 …‘).
2. Oben auf ‚…‘ (Mehr) → ‚Suchen‘ tippen und genau diesen Smiley eingeben.
3. Erwartet: der Smiley vorne in der Zeile ist gelb markiert, der aktuelle hellorange; die Zahl ‚1 von N‘ zählt ihn mit (N = Anzahl der gelben Stellen).

**P-99/2 – Smiley beim Essen**
1. iPad quer, hell: im selben Reiselogbuch einen Smiley suchen, mit dem eine Zeile in ‚Essen und Trinken‘ beginnt (z. B. ‚😋‘).
2. Mit ⌄ (chevron-down) durch die Treffer gehen.
3. Erwartet: der Smiley vor dem Essen ist gelb markiert und wird angesprungen; vorher fand die Suche dort nichts.

**P-99/3 – Zahl in der Liste**
1. iPad quer, hell: in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) → ‚Suchen‘ tippen und denselben Smiley wie in P-99/1 eingeben.
2. Die Zahl an der Kachel des Reiselogbuchs ablesen, dann das Reiselogbuch öffnen.
3. Erwartet: ‚N Treffer‘ an der Kachel ist dieselbe Zahl wie ‚1 von N‘ im Reiselogbuch.

**P-99/4 – Smiley mit Hautton**
1. iPhone hoch, hell: in einem Reiselogbuch an einem Tag in ‚Wie war was?‘ eine Zeile ‚👍🏽 Test‘ eintragen und sichern.
2. Oben auf ‚…‘ (Mehr) → ‚Suchen‘ tippen und ‚👍‘ (ohne Hautton) eingeben.
3. Erwartet: ‚👍🏽‘ ist ganz gelb markiert, auch der Hautton. Danach die Zeile ‚👍🏽 Test‘ wieder löschen.

**P-99/5 – Mehr-Knopf ganz oben (iPhone quer)**
1. iPhone quer, hell: die Startliste ‚Reiselogbücher‘ zeigen.
2. Mit dem Finger ganz oben auf den Mehr-Knopf ‚…‘ tippen (am oberen Rand des Bildschirms).
3. Erwartet: das Menü öffnet sich. Dann daneben tippen – das Menü schließt.

## 3.52.0 – 07.11.2026

Reiselogbuch 3.52.0 · AppDesign 4.54.0 (Designrichtlinie allgemein 4.54.0) · Designrichtlinie Reiselogbuch 3.52.0 · Zusammenarbeit allgemein 3.9.0

**Mehr-Menü schließt am oberen Rand, Schalter ‚Glas‘, Text nach dem Fenster** (AppDesign APD-118, APD-119, APD-120, APD-113 Teil (6), APD-117) –
dein Ja vom 07.11.2026, Sitzung 0087.

- **Menüs schließen am oberen Rand (APD-118, P-97/6):** im iPhone quer schickt Safari ganz oben (y ≈ 20 px) keinen Klick – ein Tipp auf den Mehr-Knopf
  bei offenem Menü tat nichts. Die Fläche hinter Menü, Untermenü, Kontextmenü und Sprechblase schließt jetzt schon beim Loslassen (bis 20 px Weg) und
  schluckt den Klick danach, damit nichts darunter (z. B. Mehr) wieder aufgeht; Wischen über 20 px lässt das Menü offen.
- **Schalter ‚Glas‘ (APD-120):** Mehr der Seitenleiste (iPhone: der Startliste) → ‚Darstellung‘ → als eigene Gruppe der Schalter ‚Glas‘. Aus: Menüs und die
  Kapsel ‚Nach oben / Ans Ende‘ sind deckend wie mit ‚Transparenz reduzieren‘; das Menü bleibt beim Umschalten offen. Standard ein; die Wahl gilt auf
  diesem Gerät und bleibt nach dem Neustart; ein Backup bringt sie nur nach einer Neuinstallation mit (Abgleichen und Ersetzen lassen eine schon
  getroffene Wahl stehen).
- **‚Transparenz reduzieren‘ (APD-119, P-97/10):** die Einstellung des iPads kommt in der Web-App nicht an – als Abweichung in der Designrichtlinie 13
  festgehalten; abschalten lässt sich das Glas jetzt mit dem Schalter.
- **Zusammenarbeit 3.9.0 (APD-113 Teil (6), APD-117):** erst ein Fenster ‚… anzeigen?‘ (Push), danach Link, Schritte, Bericht als letzte Ausgabe, du
  antwortest im Chat; das Lagebild ist zu Beginn eine eigene Antwort; der Regelwächter lässt eine Antwort ohne Fenster nie enden.
- **Prüfungen:** neu `ablauf-schicht-oben` (AppDesign APD-118/X-1 bis APD-118/X-8: iPhone quer hell und dunkel mit dem Safari-Modell ‚am oberen Rand kein Klick‘,
  iPhone hoch, iPad quer und hoch; die Messung vom 06.11.2026 nachgespielt; rot gegen 3.51.0 bei APD-118/X-1, APD-118/X-2, APD-118/X-5, APD-118/X-8) und `ablauf-glas` (APD-120/J-1 bis
  G-13: Schalter, Neuladen, Leertaste, Backup nach Neuinstallation, altes Backup, Backup eines anderen Geräts, Abgleichen; rot gegen 3.51.0).
- **Angepasst:** `ablauf-gesamt` (Untermenü ‚Darstellung‘ mit ‚Glas‘), `ablauf-grossanzeige` (Esc nur, wenn noch ein Menü offen ist – das Loslassen auf der
  Sperrschicht schließt schon), `ablauf-tastatur-still` und `ablauf-abspielen` (die Messung vom 06.11.2026: Ziele und Ende eingestellt bzw. in
  `ablauf-schicht-oben` nachgespielt).
- **Warum die Prüfung P-97/6 übersah:** das Safari-Modell schickte jeden Klick – dass Safari am oberen Rand keinen schickt, zeigte erst die Messung.

Testfälle P-98 (Schritt für Schritt, Zusammenarbeit allgemein 3.9.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-98/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.52.0 · erstellt am … · AppDesign 4.54.0‘.

**P-98/1 – Mehr-Menü schließt am oberen Rand (wie P-97/6)**
1. iPhone quer, hell: ein Reiselogbuch öffnen, oben rechts auf ‚…‘ (Mehr) tippen.
2. Mit dem Finger ganz oben auf den Mehr-Knopf tippen (am oberen Rand des Bildschirms).
3. Erwartet: das Menü schließt beim ersten Tipp, der Knopf zeigt wieder waagrechte Punkte, das Menü geht nicht gleich wieder auf.

**P-98/2 – Daneben tippen schließt genau einmal**
1. iPad quer, hell: ein Reiselogbuch öffnen, oben auf ‚…‘ (Mehr) tippen.
2. Auf eine Tageszeile der Tabelle neben dem Menü tippen.
3. Erwartet: nur das Menü schließt; der Tag öffnet sich nicht.

**P-98/3 – Glas ausschalten**
1. iPad quer, hell: in der Seitenleiste oben auf ‚…‘ (Mehr) → ‚Darstellung‘ tippen.
2. Erwartet: unter ‚Automatisch / Hell / Dunkel‘ als eigene Gruppe ‚Glas‘ mit grünem Schalter (ein).
3. Auf ‚Glas‘ tippen. Erwartet: der Schalter ist aus, das Menü bleibt offen und ist jetzt deckend weiß (nichts scheint mehr durch).
4. Neben die Menüs tippen, ein langes Reiselogbuch öffnen und nach unten rollen. Erwartet: die Kapsel ‚Nach oben / Ans Ende‘ ist deckend.

**P-98/4 – Glas bleibt nach dem Neustart aus**
1. iPad: nach P-98/3 die App ganz schließen und neu öffnen.
2. Seitenleiste ‚…‘ (Mehr) → ‚Darstellung‘ tippen.
3. Erwartet: das Menü ist deckend, der Schalter ‚Glas‘ steht auf aus.

**P-98/5 – Glas gilt je Gerät**
1. iPad (Glas aus nach P-98/3): Seitenleiste ‚…‘ (Mehr) → ‚Backup erstellen‘ und die Datei in iCloud Drive sichern.
2. iPhone: Mehr → ‚Darstellung‘ → ‚Glas‘ einmal aus- und wieder einschalten (damit das iPhone eine eigene Wahl hat).
3. iPhone: Mehr → ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
4. Erwartet auf dem iPhone: Menüs bleiben leicht durchscheinend, der Schalter ‚Glas‘ steht auf ein. Auf dem iPad bleibt Glas aus.

**P-98/6 – Glas wieder einschalten**
1. iPad: Seitenleiste ‚…‘ (Mehr) → ‚Darstellung‘ → ‚Glas‘ tippen.
2. Erwartet: der Schalter ist ein (grün), das Menü ist sofort wieder leicht durchscheinend.

**P-98/7 – Push und Text nach dem Fenster (Zusammenarbeit 3.9.0)**
1. iPad: warten, bis Claude den Bericht zu dieser Version schickt.
2. Erwartet: zuerst ein Push mit dem Fenster ‚… anzeigen?‘; nach ‚Anzeigen‘ steht der Bericht mit Link und Schritten als letzte Ausgabe im Chat und
   lässt sich kopieren.

## 3.51.0 – 06.11.2026

Reiselogbuch 3.51.0 · AppDesign 4.53.0 (Designrichtlinie allgemein 4.53.0) · Designrichtlinie Reiselogbuch 3.51.0 · Zusammenarbeit allgemein 3.8.0

**Menüs wachsen aus dem Knopf, schwebende Kapsel und Menüs aus Glas** (AppDesign APD-38/T-16 und APD-38/T-37, R-4.13 und R-3.9) – dein Ja vom 06.11.2026,
Sitzung 0083. Das Reiselogbuch nutzt jetzt die AppDesign-Fassung 4.53.0; im Reiselogbuch selbst ändert sich kein Code.

- **Bewegung:** Mehr-Menü, Untermenü ‚Darstellung‘, Kontextmenü einer Kachel und jede Sprechblase (z. B. ‚Reiselogbuch löschen‘, ‚Änderungen
  verwerfen‘) wachsen in 0,35 s aus ihrem Knopf bzw. ihrer Kachel und schrumpfen beim Schließen in 0,25 s dorthin zurück; mit ‚Bewegung reduzieren‘
  blenden sie nur ein und aus. Lage und Größe am Ende wie bisher.
- **Glas:** die Kapsel ‚Nach oben / Ans Ende‘ und alle Menüs sind leicht durchscheinend (75 %), der Inhalt dahinter verschwimmt; mit ‚Transparenz
  reduzieren‘ deckend wie bisher. Kopfzeile, Seitenleiste, Fenster und Sprechblasen bleiben deckend.
- **Prüfungen:** `ablauf-markierung-menues` prüft das Wachsen und Schrumpfen (AppDesign APD-62/M-1 bis M-8, M-10, M-11; iPad quer und hoch, hell und
  dunkel, iPhone hoch und quer, ‚Bewegung reduzieren‘) und das Glas (APD-62/L-1, L-2, L-4, L-5, L-10); `ablauf-grossanzeige` das Menü nach der
  Großanzeige (APD-62/M-9); `hig` prüft das Glas in jeder Ansicht nach jedem Schritt (R-3.9). `ablauf-gesamt` und `ablauf-jahre` warten vor dem
  ersten Klick in ein gerade geöffnetes Fenster, bis es ruht – unter Last klickte die Prüfung in WebKit das Häkchen, während das Blatt noch
  hereinglitt, und traf daneben (Sitzung 0085, nachgestellt und gemessen; die App ist nicht betroffen).
- **Hinweis:** das Reiselogbuch hat seit 3.41.0 keine untere Leiste mit Suchfeld mehr – APD-62/L-3 (Suchfeld und runde Knöpfe unten aus Glas) gilt
  allgemein, ist hier aber nicht zu sehen.

Testfälle P-97 (Schritt für Schritt, Zusammenarbeit allgemein 3.8.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-97/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.51.0 · erstellt am … · AppDesign 4.53.0‘.

**P-97/1 – Mehr-Menü wächst aus dem Knopf**
1. iPad quer, hell: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: das Menü wächst schnell und weich aus dem Knopf heraus und steht dann wie bisher darunter.
3. Neben das Menü tippen. Erwartet: das Menü schrumpft zum Knopf zurück und blendet aus; der Knopf zeigt wieder waagrechte Punkte.

**P-97/2 – Untermenü wächst aus seinem Menüpunkt**
1. iPad quer, hell: Seitenleiste ‚…‘ (Mehr) → ‚Darstellung‘ tippen.
2. Erwartet: das Untermenü wächst aus dem Menüpunkt ‚Darstellung‘ und steht daneben, oben bündig.
3. Auf der Hardware-Tastatur Esc drücken bzw. neben die Menüs tippen. Erwartet: das Untermenü schrumpft zu ‚Darstellung‘ zurück (bei Esc bleibt das
   Menü offen).

**P-97/3 – Kontextmenü wächst aus der Kachel**
1. iPad quer, hell: in der Seitenleiste lange auf eine Kachel drücken.
2. Erwartet: das Kontextmenü wächst aus der Kachel und steht wie bisher daneben.
3. Daneben tippen. Erwartet: es schrumpft zur Kachel zurück.

**P-97/4 – Sprechblase wächst aus der Kachel**
1. iPad quer, hell: lange auf eine Kachel drücken → ‚Reiselogbuch löschen‘.
2. Erwartet: die Sprechblase ‚… mit allen Einträgen löschen?‘ wächst aus der Kachel.
3. ‚Abbrechen‘ tippen. Erwartet: die Sprechblase schrumpft zurück, das Reiselogbuch ist noch da.

**P-97/5 – Sofort wieder schließen**
1. iPad quer, hell: ‚…‘ (Mehr) antippen und gleich danach (noch während es wächst) daneben tippen.
2. Erwartet: das Menü schrumpft von der Größe aus zurück, die es gerade hatte – kein Sprung, kein Flackern.

**P-97/6 – iPhone**
1. iPhone hoch, hell: in der Startliste ‚…‘ (Mehr) tippen. Erwartet: das Menü wächst aus dem Knopf.
2. Drehen auf quer, ‚…‘ (Mehr) erneut. Erwartet: ebenso, das Menü passt ganz auf den Bildschirm.

**P-97/7 – Bewegung reduzieren**
1. iPad: Einstellungen → Bedienungshilfen → Bewegung → ‚Bewegung reduzieren‘ einschalten, die App öffnen.
2. Seitenleiste ‚…‘ (Mehr) tippen. Erwartet: das Menü blendet nur ein (keine Größenänderung), daneben tippen blendet es aus.
3. ‚Bewegung reduzieren‘ wieder ausschalten.

**P-97/8 – Kapsel und Menü aus Glas (hell)**
1. iPad quer, hell: ein Reiselogbuch mit vielen Tagen öffnen und etwas nach unten rollen, sodass Text unter der Kapsel ‚Nach oben / Ans Ende‘
   unten rechts liegt.
2. Erwartet: die Kapsel ist leicht durchscheinend, der Text dahinter verschwimmt; die Pfeile sind gut zu erkennen.
3. Seitenleiste ‚…‘ (Mehr) tippen, sodass das Menü über der blauen Kachel liegt. Erwartet: das Menü ist leicht durchscheinend (Blau schimmert
   verschwommen durch), alle Texte sind gut lesbar.

**P-97/9 – Glas dunkel**
1. Seitenleiste ‚…‘ (Mehr) → ‚Darstellung‘ → ‚Dunkel‘.
2. Wie P-97/8 Schritte 1 und 3 (Kapsel, Menü über der blauen Kachel). Erwartet: dunkel durchscheinend, Texte gut lesbar; danach ‚Darstellung‘
   wieder auf ‚Automatisch‘.

**P-97/10 – Transparenz reduzieren**
1. iPad: Einstellungen → Bedienungshilfen → Anzeige & Textgröße → ‚Transparenz reduzieren‘ einschalten, die App öffnen.
2. Seitenleiste ‚…‘ (Mehr) tippen und die Kapsel ‚Nach oben / Ans Ende‘ ansehen.
3. Erwartet: Menü und Kapsel deckend wie bis 3.50.1 (nichts scheint durch). Scheinen sie noch durch, bitte ‚nicht ok‘ – Vermutung: dann gibt Safari
   die Einstellung nicht an Webseiten weiter (in der Prüfung nur in Chromium nachzubilden).
4. ‚Transparenz reduzieren‘ wieder ausschalten.

**P-97/11 – Kontextstand in jeder Frage und Push am iPad (Zusammenarbeit 3.8.0)**
1. iPad, Claude-App: den Bericht zu dieser Version abwarten, ohne die App im Vordergrund zu haben.
2. Erwartet: eine Push-Mitteilung mit der Frage ‚P-97: Wie ist die Prüfung ausgegangen? (Kontext N)‘; im Auswahlfenster endet jede Frage mit
   ‚(Kontext N)‘, und derselbe Wert steht im Satz direkt davor.

## 3.50.1 – 06.11.2026

Reiselogbuch 3.50.1 · AppDesign 4.52.0 (Designrichtlinie allgemein 4.52.0) · Designrichtlinie Reiselogbuch 3.50.1 · Zusammenarbeit allgemein 3.7.0

**Korrektur: ‚Änderungen verwerfen‘ überschreibt beim Abgleich keine Änderung des anderen Geräts mehr** (RLB-118) – dein Ja vom 06.11.2026,
Sitzung 0082.

- **Fenster Tag und Fazit:** war ein Fenster schon automatisch gesichert (nach 10 s) und du hast danach ‚Änderungen verwerfen‘ getippt, stand
  zwar wieder der alte Text da, er galt aber als eben geändert. Beim Abgleich gewann dann dieser alte Text gegen eine echte, frühere Änderung am
  anderen Gerät – sie ging auf beiden Geräten verloren. Jetzt stellt ‚Änderungen verwerfen‘ auch die Zeitpunkte des Abgleichs von vor dem
  Öffnen wieder her (R-5.10, R-9.3).
- **Warum die Prüfung es übersah:** `ablauf-texte-ablaeufe` verglich den Speicher nach dem Verwerfen absichtlich ohne die Zeitstempel des
  Abgleichs, und die Abgleich-Prüfungen ändern die Daten direkt, ohne Fenster und automatisches Sichern. Jetzt vergleicht
  `ablauf-texte-ablaeufe` den ganzen Speicher; neue Prüfung `ablauf-verwerfen-abgleich` spielt genau den Ablauf mit iPad und iPhone durch
  (RLB-118/V-1 bis RLB-118/V-5, rot gegen 3.50.0 in Chromium und WebKit).

Testfälle P-96 (Schritt für Schritt, Zusammenarbeit allgemein 3.7.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-96/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.50.1 · erstellt am … · AppDesign 4.52.0‘.

**P-96/1 – Verwerfen am iPad überschreibt die Änderung vom iPhone nicht**
1. Beide Geräte auf demselben Stand: iPad Seitenleiste ‚…‘ (Mehr) → ‚Backup erstellen‘ → ‚In Dateien sichern‘; iPhone Startliste ‚…‘ (Mehr) →
   ‚Backup laden‘ → diese Datei → ‚Abgleichen‘. Erwartet am iPhone: ein kleines Fenster mit ‚Abgeglichen mit dem Backup vom iPad …‘.
2. iPhone hoch, hell: ein Reiselogbuch öffnen, einen Tag antippen, im Feld ‚Verlauf‘ das Wort ‚iPhone‘ ergänzen, Häkchen.
3. Danach iPad quer, hell: im selben Reiselogbuch **denselben** Tag antippen, im Feld ‚Verlauf‘ ein Wort ergänzen, mindestens 10 Sekunden
   warten. Erwartet am iPad: ‚Automatisch gespeichert um hh:mm‘.
4. iPad: oben links auf x tippen → ‚Änderungen verwerfen‘. Erwartet am iPad: das Fenster ist zu.
5. iPhone: Startliste ‚…‘ (Mehr) → ‚Backup erstellen‘ → ‚In Dateien sichern‘. iPad: Seitenleiste ‚…‘ (Mehr) → ‚Backup laden‘ → diese Datei →
   ‚Abgleichen‘. Erwartet am iPad: ‚Auf diesem iPad hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘
6. iPad: denselben Tag antippen. Erwartet am iPad: im Feld ‚Verlauf‘ steht das Wort ‚iPhone‘ aus Schritt 2, das Wort aus Schritt 3 nicht.

## 3.50.0 – 05.11.2026

Reiselogbuch 3.50.0 · AppDesign 4.52.0 (Designrichtlinie allgemein 4.52.0) · Designrichtlinie Reiselogbuch 3.50.0 · Zusammenarbeit allgemein 3.7.0

**Texte und Abläufe automatisch geprüft** (AppDesign APD-40 Pakete B und C) – dein Ja vom 05.11.2026, Sitzung 0081; Wortlaut und Testfall-Listen
AppDesign `arbeit/APD-40 Paket B.md` und `arbeit/APD-40 Paket C.md`.

- **Abgleichbericht:** in der Spalte ‚Geändert am‘ steht das Datum jetzt zweistellig (‚05.11.2026 14:03‘ statt ‚5.11.2026 14:03‘) wie überall
  (AppDesign R-10.7) – gefunden von der neuen Prüfung.
- **Prüfungen:** `hig` prüft nach jedem Schritt Menütexte (R-4.10), Ansprache (R-10.6), Datum und Dateinamen (R-10.7); `kontextmenue-regeln`
  jedes Kontextmenü (R-4.10); neue Prüfung `ablauf-texte-ablaeufe`: jeder Menüpunkt heißt wie sein Fenster (R-4.11), jede Lösch-, Ersetz- und Rücksetz-Aktion
  fragt zuerst und ‚Abbrechen‘ ändert nichts (R-4.12), die Fenster Tag (auch ein leerer Tag) und Fazit sichern nach 10 s, ‚Änderungen
  verwerfen‘ stellt den Stand beim Öffnen her, kein doppeltes Speichern (R-5.10). Gegenproben `node tests/alle.mjs --gegenprobe masse`.
- Für dich sonst unsichtbar – Menüs, Fenster und Abfragen erfüllten die neuen Regeln schon.

Testfälle P-95 (Schritt für Schritt, Zusammenarbeit allgemein 3.7.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-95/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.50.0 · erstellt am … · AppDesign 4.52.0‘.

**P-95/1 – Abgleichbericht: Datum zweistellig**
1. iPad quer, hell: ein Reiselogbuch öffnen, einen Tag antippen, im Feld ‚Verlauf‘ ein Wort ergänzen, Häkchen.
2. iPad: Seitenleiste ‚…‘ (Mehr) → ‚Backup erstellen‘ → ‚In Dateien sichern‘. Erwartet am iPad: kleines Fenster ‚Backup‘.
3. iPhone hoch: Startliste ‚…‘ (Mehr) → ‚Backup laden‘ → diese Datei → ‚Abgleichen‘. Erwartet am iPhone: ‚Auf diesem iPhone hat sich etwas
   geändert – Einzelheiten im Abgleichbericht.‘
4. ‚Abgleichbericht anzeigen‘ tippen. Erwartet am iPhone: in der Spalte ‚Geändert am‘ das Datum mit zwei Stellen für Tag und Monat, z. B.
   ‚05.11.2026 14:03‘ – nicht ‚5.11.2026‘.

**P-95/2 – iPad: automatisch gesichert, auch wenn die App beendet wird**
1. iPad quer, hell; einen Tag antippen, das Fenster Tag öffnet sich.
2. Im Feld ‚Verlauf‘ ein neues Wort tippen, dann mindestens 10 Sekunden nichts tun. Erwartet: im Fenster steht ‚Automatisch gespeichert um hh:mm‘.
3. Die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben), neu öffnen, denselben Tag antippen. Erwartet: das neue Wort steht im
   Feld ‚Verlauf‘.

**P-95/3 – iPad: Verwerfen nach dem automatischen Sichern**
1. iPad quer, hell; einen Tag antippen, im Feld ‚Verlauf‘ ein Wort ergänzen, mindestens 10 Sekunden warten. Erwartet: ‚Automatisch gespeichert um
   hh:mm‘.
2. Oben links auf x tippen. Erwartet: Sprechblase mit ‚Änderungen verwerfen‘ (rot) und ‚Weiter bearbeiten‘.
3. ‚Änderungen verwerfen‘ tippen, denselben Tag wieder antippen. Erwartet: das Wort aus Schritt 1 ist weg, der Verlauf steht wie vor Schritt 1.

## 3.49.0 – 05.11.2026

Reiselogbuch 3.49.0 · AppDesign 4.51.0 (Designrichtlinie allgemein 4.51.0) · Designrichtlinie Reiselogbuch 3.49.0 · Zusammenarbeit allgemein 3.7.0

**Maße und Stile automatisch geprüft** (AppDesign APD-40 Paket A) und **Kontext in der Bau-Frage** (AppDesign APD-114) – dein Ja vom
05.11.2026, Sitzung 0080; Wortlaut und Testfall-Liste AppDesign `arbeit/APD-40 Paket A.md` und `arbeit/APD-114 Testfall-Liste.md`.

- **Quartierliste:** der Tabellenkopf (‚Quartier · Zeitraum · Nächte‘) bleibt beim Rollen oben stehen wie bei der Tagestabelle (R-6.7, deine
  Entscheidung 05.11.2026) – vorher rollte er mit.
- **Gesperrte Pfeile etwas kräftiger:** gesperrte Knöpfe in Gruppen (Trefferpfeile der Suche, Pfeil ‚Vortag‘ im Fenster Tag) mit 40 % statt
  30 % Deckkraft wie alle gesperrten Knöpfe (AppDesign R-3.8).
- **Prüfungen:** `hig` misst nach jedem Schritt die neuen Regeln R-1.11, R-3.7, R-3.8, R-4.8, R-4.9, R-5.9 und R-6.7 (AppDesign `masseStile`);
  sie fand die mitrollende Quartierliste (R-6.7) – rot gegen 3.48.1. Gegenprobe `node tests/alle.mjs --gegenprobe masse`.
- Für dich unsichtbar: die Regeln der Zusammenarbeit zur Bau-Frage (Kontext in der Frage, ein Fenster je Antwort) prüft jetzt der Regelwächter.

Testfälle P-94 (Schritt für Schritt, Zusammenarbeit allgemein 3.7.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-94/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.49.0 · erstellt am … · AppDesign 4.51.0‘.

**P-94/1 – iPad: Kopf der Quartierliste bleibt stehen**
1. iPad quer, hell; ein Reiselogbuch mit mehreren Quartieren öffnen.
2. Nach unten rollen, bis die ‚Quartierliste‘ erscheint, und langsam weiter rollen. Erwartet: die Kopfzeile ‚Quartier · Zeitraum · Nächte‘
   bleibt unter der Kopfzeile der Seite stehen, die Quartiere rollen darunter durch; ist die Liste zu Ende, rollt der Kopf mit ihr weg.
3. iPad hoch: Schritt 2. Erwartet: wie quer.

**P-94/2 – iPad: gesperrte Pfeile**
1. iPad quer, hell; im Reiselogbuch den ersten Tag antippen, das Fenster Tag öffnet sich.
2. Oben auf den Pfeil nach links (chevron-left, ‚Vortag‘) schauen. Erwartet: er ist grau und blass, aber deutlich zu erkennen; Antippen tut
   nichts.
3. Fenster mit x schließen; oben auf ‚…‘ (Mehr) → ‚Suchen‘, ein Wort mit mehreren Treffern eingeben. Erwartet: beim ersten Treffer ist der Pfeil
   nach oben genauso blass wie in Schritt 2, der Pfeil nach unten normal.

## 3.48.1 – 03.11.2026

Reiselogbuch 3.48.1 · AppDesign 4.50.1 (Designrichtlinie allgemein 4.50.1) · Designrichtlinie Reiselogbuch 3.48.1 · Zusammenarbeit allgemein 3.6.0

**Korrektur: leere Zustände einheitlich groß** (AppDesign APD-111, Usertest P-92/4 und P-92/5 nicht ok), **Fokus nach dem Schließen zurück**
(AppDesign APD-112) und Prüfungen ohne feste Pausen (AppDesign APD-85 Teil 5) – dein Ja vom 03.11.2026, Sitzung 0079; Muster AppDesign
`arbeit/APD-111 Muster.html`, Testfall-Liste AppDesign `arbeit/APD-112 Testfall-Liste.md`.

- **Behoben – leere Zustände gleich groß:** Symbol und fetter Titel sind jetzt überall so groß wie bei der Suche in der Seitenleiste (Symbol
  36 pt, Titel 17 pt halbfett) – ‚Noch keine Tage erfasst‘, ‚Keine Treffer für ‚…‘‘ im Reiselogbuch und in der Startliste, ‚Noch kein
  Reiselogbuch‘. Vorher standen sie im Inhalt deutlich größer (52 pt und 22 pt fett). Satz und Knopf bleiben, wie sie waren.
- **Behoben – Fokus nach dem Schließen:** Schließt du ein Fenster, ein Blatt oder eine Meldung, liegt der Fokus (VoiceOver, Tastatur) wieder
  auf dem Knopf bzw. der Zeile, die es geöffnet hat – auch wenn die App sie neu aufgebaut hat; gibt es sie nicht mehr, auf der Kopfzeile. Nichts
  rollt dabei. Ohne Tastatur ist davon nichts zu sehen.
- **Prüfungen:** `ablauf-leer` misst Symbol und Titel (P-92/4 Schritt 2, 4 und 5, P-92/5, Startliste und Inhalt) – rot gegen 3.48.0;
  `ablauf-bedienung` neu APD-112/F-1 bis F-8, F-10 bis F-12 (`checkFokusZurueck`) – rot gegen 3.48.0; `ablauf-titel-blase`, `ablauf-jahre` und
  `ablauf-gesamt` warten mit `warteBis` auf den Zustand danach statt fester Pausen (APD-85 Teil 5).
- **Warum die Prüfung es übersah:** `ablauf-leer` prüfte Texte, Reihenfolge und Lage des leeren Zustands, aber nicht seine Größe; die
  Fokus-Prüfung sah nicht nach, wo der Fokus nach dem Schließen eines Fensters liegt.

Testfälle P-93 (Schritt für Schritt, Zusammenarbeit allgemein 3.6.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-93/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.48.1 · erstellt am … · AppDesign 4.50.1‘.

**P-93/1 – iPad: leere Zustände gleich groß**
1. iPad quer, hell; ein Reiselogbuch, dessen Reise noch nicht begonnen hat (oder ohne erfassten Tag), öffnen.
2. Oben auf ‚…‘ (Mehr) tippen, ‚Nur erfasste Tage‘ wählen. Erwartet: unter Teilnehmern und Fortschritt mittig ein graues Kalender-Symbol, fett
   ‚Noch keine Tage erfasst‘, grau ‚Es werden nur erfasste Tage gezeigt.‘ und ein hellblauer Knopf ‚Alle Tage zeigen‘ – Symbol und Titel so
   groß wie bei der Suche in der Seitenleiste (Schritt 5), nicht größer.
3. ‚Alle Tage zeigen‘ tippen. Erwartet: alle Tage sind wieder da.
4. Oben auf ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: Lupe, fett ‚Keine Treffer für ‚xyzzy‘‘, grau ‚Schreibweise prüfen oder nach etwas
   anderem suchen.‘ – Lupe und Titel so groß wie in Schritt 2. Suche mit x schließen.
5. In der Seitenleiste auf ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: in der Seitenleiste Lupe, ‚Keine Treffer für ‚xyzzy‘‘ und der graue
   Satz – Lupe und Titel genauso groß wie in Schritt 2 und 4. Suche schließen.
6. iPad hoch: Schritte 2 und 4. Erwartet: wie quer.

**P-93/2 – iPhone: leere Zustände gleich groß**
1. iPhone hoch, hell; ein Reiselogbuch ohne erfassten Tag öffnen.
2. Oben auf ‚…‘ (Mehr) → ‚Nur erfasste Tage‘. Erwartet: Kalender-Symbol, fett ‚Noch keine Tage erfasst‘, grauer Satz und Knopf ‚Alle Tage zeigen‘ –
   Symbol und Titel so groß wie in Schritt 4. ‚Alle Tage zeigen‘ tippen.
3. Oben auf ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: Lupe, fett ‚Keine Treffer für ‚xyzzy‘‘ und der graue Satz über der Tastatur – so groß
   wie in Schritt 2. Suche schließen.
4. Zurück in die Startliste, ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: ‚Keine Treffer für ‚xyzzy‘‘ mit dem grauen Satz über der Tastatur –
   Lupe und Titel genauso groß wie in Schritt 2 und 3.

## 3.48.0 – 02.11.2026

Reiselogbuch 3.48.0 · AppDesign 4.50.0 (Designrichtlinie allgemein 4.50.0) · Designrichtlinie Reiselogbuch 3.48.0 · Zusammenarbeit allgemein 3.6.0

**Wischen tippt nie an** (AppDesign APD-108), **leere Zustände** (AppDesign APD-30, R-7.7) und Prüfungen (APD-85 Teil 4, APD-110) – dein Ja vom
02.11.2026, Sitzung 0076; Testfall-Listen AppDesign `arbeit/APD-108 Testfall-Liste.md`, `arbeit/APD-30 Testfall-Liste.md`,
`arbeit/APD-85 Teil 4 Testfall-Liste.md`.

- **Wischen tippt nie an (Korrektur):** Wischt der Finger über einen Titel, einen 📍-Link, das Blatt oder beim Zurückwischen über einen Tag,
  löst das Loslassen nichts mehr aus – auch wenn Safari den Klick erst ein paar Millisekunden später schickt (gemessen am iPhone). Danach
  kurz antippen wirkt sofort wieder. Am iPad: Vermutung, im Usertest zu bestätigen.
- **Leere Zustände wie bei Apple:** ohne Reiselogbuch ‚Noch kein Reiselogbuch‘ mit Knopf ‚Neues Reiselogbuch‘ (Inhalt bzw. iPhone-Startliste;
  in der Seitenleiste daneben nur Symbol und Titel), Suche ohne Treffer ‚Keine Treffer für ‚Begriff‘‘ (Liste und Reiselogbuch), ‚Nur erfasste
  Tage‘ ohne erfassten Tag ‚Noch keine Tage erfasst‘ mit Knopf ‚Alle Tage zeigen‘ (wie Menü ‚Alle Tage‘). Statt der grauen Hinweise
  ‚Noch kein Reiselogbuch angelegt.‘, ‚Keine Treffer‘ und ‚Noch keine Tage erfasst.‘
- **Prüfungen:** neu `ablauf-leer` (APD-30/L-1 bis L-20: iPad quer hell und dunkel, iPad hoch, iPhone hoch und quer, Kontrast erhöhen; Gegenprobe
  `PRUEF_GEGENPROBE=1`); `ablauf-titel-oben` (APD-108/W-1 bis W-4, W-6, W-7), `ablauf-beruehren` (APD-108/W-5, W-7), `ablauf-blatt` (APD-108/W-9), `ablauf-navigation`
  (APD-108/W-11, W-12), `ablauf-markierung-menues` (APD-85/V-1 bis RLB-118/V-3); `ablauf-gesamt`, `ablauf-jahre`, `start-regeln` erwarten die neuen Texte.
  `ablauf-blatt` läuft im vollen Lauf in zwei Teilen (iPhone, iPad; `PRUEF_BLATT`) – mit APD-108/W-9 lief es unter Last in die Zeitgrenze 10:00
  (drittes `los` abgebrochen, nichts veröffentlicht; AppDesign APD-85 Teil 5).

Testfälle P-92 (Schritt für Schritt, Zusammenarbeit allgemein 3.6.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-92/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.48.0 · erstellt am … · AppDesign 4.50.0‘.

**P-92/1 – iPad: über den Titel wischen rollt nicht**
1. iPad quer, hell; ein Reiselogbuch mit vielen Tagen offen, weit nach unten rollen.
2. Den Finger oben auf den Titel der Reise legen, etwa zwei Fingerbreit waagrecht nach links ziehen und loslassen. Erwartet: nichts rollt,
   der Inhalt bleibt, wo er war.
3. Gleich danach kurz auf den Titel tippen. Erwartet: der Inhalt rollt sanft ganz nach oben.
4. iPad hoch: Schritte 1 bis 3. Erwartet: wie quer.

**P-92/2 – iPad und iPhone: über einen 📍-Link wischen öffnet ihn nicht**
1. iPad quer, hell; ein Reiselogbuch mit einem Quartier (📍 mit blauem Hotelnamen) offen.
2. Den Finger auf den blauen Hotelnamen legen, etwa zwei Fingerbreit waagrecht nach links ziehen und loslassen. Erwartet: Google Maps öffnet
   sich **nicht**, kein Fenster des Tages.
3. Kurz auf den Hotelnamen tippen. Erwartet: Google Maps öffnet sich. Zurück in die App.
4. iPhone hoch: Schritte 1 bis 3 im Kasten des Tages. Erwartet: wie am iPad.

**P-92/3 – iPhone: Blatt ziehen tippt nichts an** (Anleitung neu gefasst am 03.11.2026, Sitzung 0078)
1. iPhone hoch, hell; den **zweiten oder einen späteren** Tag antippen (das Blatt ‚Erfassen‘ öffnet sich; die Kapsel ‚Quartier wie Vortag‘ gibt
   es erst ab dem zweiten Tag).
2. Den Finger auf die Kapsel ‚Quartier wie Vortag‘ legen, das Blatt etwa zwei Fingerbreit nach unten ziehen und loslassen. Erwartet: das Blatt
   federt zurück, die Kapsel ändert sich **nicht**. Gegenprobe: die Kapsel kurz antippen – sie schaltet um; noch einmal antippen.
3. Etwas in ‚Verlauf‘ schreiben, dann das Blatt am Griff weit nach unten ziehen. Erwartet: das Blatt federt zurück, am x erscheint die Frage
   ‚Die Änderungen in diesem Fenster gehen verloren.‘ mit ‚Änderungen verwerfen‘ und ‚Weiter bearbeiten‘. ‚Änderungen verwerfen‘ tippen.

**P-92/4 – iPad: leere Zustände**
1. iPad quer, hell; ein Reiselogbuch, dessen Reise noch nicht begonnen hat (oder ohne erfassten Tag), öffnen.
2. Oben auf ‚…‘ (Mehr) tippen, ‚Nur erfasste Tage‘ wählen. Erwartet: unter Teilnehmern und Fortschritt mittig ein Kalender-Symbol, fett ‚Noch keine
   Tage erfasst‘, grau ‚Es werden nur erfasste Tage gezeigt.‘ und ein hellblauer Knopf ‚Alle Tage zeigen‘ – ruhig wie in den Apple-Apps.
3. ‚Alle Tage zeigen‘ tippen. Erwartet: alle Tage sind wieder da; im Mehr-Menü steht das Häkchen bei ‚Alle Tage‘.
4. Oben auf ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: Lupe, fett ‚Keine Treffer für ‚xyzzy‘‘, grau ‚Schreibweise prüfen oder nach etwas
   anderem suchen.‘, kein Knopf; die Suchzeile zeigt 0. Suche mit x schließen.
5. In der Seitenleiste auf ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: in der Seitenleiste klein Lupe, ‚Keine Treffer für ‚xyzzy‘‘ und der
   graue Satz; darüber ‚0 von N Reiselogbüchern‘. Suche schließen.
6. iPad hoch: Schritte 2 und 4. Erwartet: wie quer.

**P-92/5 – iPhone: leere Zustände**
1. iPhone hoch, hell; ein Reiselogbuch ohne erfassten Tag öffnen.
2. Schritte 2 bis 4 von P-92/4. Erwartet: wie am iPad; bei der Suche stehen Titel und Satz über der Tastatur.
3. Zurück in die Startliste, ‚…‘ (Mehr) → ‚Suchen‘, ‚xyzzy‘ eingeben. Erwartet: ‚Keine Treffer für ‚xyzzy‘‘ mit dem grauen Satz, über der Tastatur.

**P-92/6 – VoiceOver: Reihenfolge im leeren Zustand**
1. iPad oder iPhone, VoiceOver ein; ein Reiselogbuch ohne erfassten Tag mit ‚Nur erfasste Tage‘ (wie P-92/4 Schritt 2).
2. Mit Wischen nach rechts durch den leeren Zustand gehen. Erwartet: VoiceOver sagt ‚Noch keine Tage erfasst, Überschrift‘, dann ‚Es werden nur
   erfasste Tage gezeigt.‘, dann ‚Alle Tage zeigen, Taste‘ – das Symbol wird nicht angesagt.

## 3.47.1 – 02.11.2026

Reiselogbuch 3.47.1 · AppDesign 4.49.1 (Designrichtlinie allgemein 4.49.1) · Designrichtlinie Reiselogbuch 3.47.1 · Zusammenarbeit allgemein 3.5.0

**Korrektur: Titel antippen wirkt am iPad und in der Seitenleiste** (AppDesign APD-109, Usertest P-90 nicht ok bei P-90/1, /2, /4) – dein Ja
vom 02.11.2026, Sitzung 0074; Testfall-Liste AppDesign `arbeit/APD-109 Testfall-Liste.md` (APD-109/C-1 bis C-9).

- **Behoben:** Kurzes Antippen des Titels rollt jetzt auch am iPad (Kopfzeile, Seitenleiste ‚Reiselogbücher‘) und in der Startliste am iPhone
  nach oben. Ursache (gemessen am iPad): Safari schickt den Klick auf einen Titel nur, wenn auf der Seite (`document`) jemand zuhört – das
  Antippen hörte nur am Fenster (`window`). Mit laufender Messung ging es deshalb, ohne nicht. Am iPhone ging die Kopfzeile, weil sie für
  VoiceOver fokussierbar ist (Vermutung), Fenster haben einen eigenen Hörer.
- **Warum die Prüfung es übersah:** Chromium und WebKit am Rechner schicken jeden Klick. Das Safari-Modell der Prüfungen bildet die Regel jetzt
  nach (‚Klick nur mit Hörer‘, in jeder Prüfung); `ablauf-titel-oben` war damit gegen 3.47.0 rot – iPad Kopfzeile (quer, hoch), iPad
  Seitenleiste, iPhone Startliste –, iPhone-Kopfzeile und Fenster grün, genau wie am Gerät; mit 3.47.1 grün in Chromium und WebKit.

Testfälle P-91 (Schritt für Schritt, Zusammenarbeit allgemein 3.5.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen, **ohne** Messung.

**P-91/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.47.1 · erstellt am … · AppDesign 4.49.1‘.

**P-91/1 – iPad: Titel der Kopfzeile antippen**
1. iPad quer, hell; ein Reiselogbuch mit vielen Tagen offen.
2. Weit nach unten rollen.
3. Oben in der Mitte kurz auf den Titel der Reise tippen. Erwartet: der Inhalt rollt sanft ganz nach oben (der erste Tag steht unter der
   Kopfzeile); die Kopfzeile bewegt sich nicht, die Seitenleiste links bleibt, wo sie war.
4. Noch einmal auf den Titel tippen. Erwartet: nichts bewegt sich.
5. iPad hoch: Schritte 2 bis 4. Erwartet: wie quer.

**P-91/2 – iPad: Titel der Seitenleiste antippen**
1. iPad quer, hell; die Seitenleiste ‚Reiselogbücher‘ ist zu sehen. Geht nur, wenn die Liste länger als der Bildschirm ist – sonst diesen Testfall
   überspringen.
2. In der Seitenleiste ganz nach unten rollen.
3. Oben in der Seitenleiste kurz auf ‚Reiselogbücher‘ tippen. Erwartet: die Liste rollt sanft ganz nach oben; der Inhalt rechts bewegt sich nicht.

**P-91/3 – iPhone: Titel der Startliste antippen**
1. iPhone hoch, hell; die Startliste ‚Reiselogbücher‘ (mit x zurück bzw. ‚<‘ aus einem Reiselogbuch). Geht nur, wenn die Liste länger als der
   Bildschirm ist – sonst diesen Testfall überspringen.
2. Weit nach unten rollen.
3. Oben kurz auf ‚Reiselogbücher‘ tippen. Erwartet: die Liste rollt sanft ganz nach oben.

**P-91/4 – iPad: Tipp während des Rollens hält an, öffnet nichts**
1. iPad quer, hell; ein Reiselogbuch mit vielen Tagen offen, ganz nach unten rollen.
2. Auf den Titel der Reise tippen und gleich danach, während es noch rollt, auf einen Tag tippen.
3. Erwartet: das Rollen hält sofort an; das Fenster des Tages öffnet sich **nicht**.
4. Den Tag noch einmal antippen. Erwartet: jetzt öffnet sich sein Fenster. Mit x schließen.

**P-91/5 – iPhone: Kopfzeile und Fenster wie bisher**
1. iPhone hoch, hell; ein Reiselogbuch offen, weit nach unten rollen, kurz auf den Titel tippen. Erwartet: der Inhalt rollt sanft nach oben.
2. iPhone quer: einen Tag antippen, im Fenster ganz nach unten rollen, kurz auf das Datum (Titel des Fensters) tippen. Erwartet: der Inhalt
   des Fensters rollt sanft nach oben, das Fenster bleibt offen. Mit x schließen.

## 3.47.0 – 01.11.2026

Reiselogbuch 3.47.0 · AppDesign 4.49.0 (Designrichtlinie allgemein 4.49.0) · Designrichtlinie Reiselogbuch 3.47.0 · Zusammenarbeit allgemein 3.5.0

**Titel antippen = nach oben** (AppDesign APD-62 / APD-38/T-43, R-2.7) und **Prüfung ohne feste Pausen** (AppDesign APD-85 Teil 3) – dein Ja vom
01.11.2026, Sitzung 0073; Testfall-Listen AppDesign `arbeit/APD-62 Titel antippen Testfall-Liste und Wortlaut.md` (APD-62/H-1 bis H-10) und
`arbeit/APD-85 Teil 3 Testfall-Liste.md` (APD-85/Z-1 bis APD-140/Z-6).

- **Titel antippen (R-2.7):** kurz auf den Titel oben tippen rollt sanft ganz nach oben – den Inhalt (Titel der Reise), die Liste der
  Seitenleiste bzw. Startliste (‚Reiselogbücher‘) und den Inhalt eines Fensters (Titel des Fensters, z. B. das Datum). Steht es schon oben,
  passiert nichts. Ein Tipp während des Rollens hält es an und öffnet nichts. Mit ‚Bewegung reduzieren‘ steht es sofort oben. Wie das Antippen
  der Statusleiste bei Apple – das wirkt in der App vom Home-Bildschirm nicht.
- **Prüfungen:** neu `ablauf-titel-oben` (iPad quer und hoch, iPhone hoch und quer, ‚Bewegung reduzieren‘; Chromium und WebKit; rot gegen
  3.46.2, im vollen Lauf); `ablauf-blatt` wartet auf Zustände statt fester Pausen (`warteBis`). Unter Last (zehnmal gleichzeitig, Bewegungen vierfach langsam) vorher alle 10 Läufe rot, jetzt alle 10 grün.

Testfälle P-90 (Schritt für Schritt, Zusammenarbeit allgemein 3.5.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-90/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.47.0 · erstellt am … · AppDesign 4.49.0‘.

**P-90/1 – Titel der Kopfzeile antippen: Inhalt rollt nach oben**
1. iPad quer, hell; ein Reiselogbuch mit vielen Tagen offen.
2. Weit nach unten rollen.
3. Oben in der Mitte kurz auf den Titel der Reise tippen. Erwartet: der Inhalt rollt sanft ganz nach oben (der erste Tag steht unter der
   Kopfzeile); die Kopfzeile selbst bewegt sich nicht, die Seitenleiste links bleibt, wo sie war.
4. Noch einmal auf den Titel tippen. Erwartet: nichts bewegt sich.
5. iPhone hoch: Schritte 2 bis 4. Erwartet: wie am iPad.

**P-90/2 – Titel der Seitenleiste antippen: nur die Liste rollt**
1. iPad quer, hell; die Seitenleiste ‚Reiselogbücher‘ ist zu sehen. Geht nur, wenn die Liste länger als der Bildschirm ist – sonst diesen Testfall
   überspringen.
2. In der Seitenleiste ganz nach unten rollen.
3. Oben in der Seitenleiste kurz auf ‚Reiselogbücher‘ tippen. Erwartet: die Liste rollt sanft ganz nach oben; der Inhalt rechts bewegt sich nicht.
4. iPhone hoch: in der Startliste ‚Reiselogbücher‘ nach unten rollen, dann auf ‚Reiselogbücher‘ tippen. Erwartet: die Liste rollt nach oben.

**P-90/3 – Titel eines Fensters antippen: Fensterinhalt rollt nach oben**
1. iPhone quer, hell; ein Reiselogbuch offen.
2. Einen Tag antippen (Fenster des Tages); im Fenster ganz nach unten rollen.
3. Oben kurz auf das Datum (Titel des Fensters) tippen. Erwartet: der Inhalt des Fensters rollt sanft nach oben; das Fenster bleibt offen und
   die Seite dahinter bewegt sich nicht.
4. Mit x schließen.

**P-90/4 – Tipp während des Rollens: hält an, öffnet nichts**
1. iPad quer, hell; ein Reiselogbuch mit vielen Tagen offen, ganz nach unten rollen.
2. Auf den Titel der Reise tippen und gleich danach, während es noch rollt, auf einen Tag tippen.
3. Erwartet: das Rollen hält sofort an; das Fenster des Tages öffnet sich **nicht**.
4. Den Tag noch einmal antippen. Erwartet: jetzt öffnet sich sein Fenster. Mit x schließen.

**P-90/5 – Titel lange drücken: kein Rollen**
1. iPhone hoch, hell; ein Reiselogbuch offen, weit nach unten rollen.
2. Den Finger etwa 1 Sekunde auf den Titel der Reise legen, dann loslassen.
3. Erwartet: der Inhalt rollt nicht. Ist der Titel mit ‚…‘ gekürzt, erscheint wie bisher die Sprechblase mit dem ganzen Titel; daneben tippen
   schließt sie.

**P-90/6 – ‚Bewegung reduzieren‘: sofort oben**
1. iPhone: Einstellungen › Bedienungshilfen › Bewegung › ‚Bewegung reduzieren‘ einschalten; zur App wechseln.
2. Ein Reiselogbuch offen, weit nach unten rollen, auf den Titel tippen.
3. Erwartet: der Inhalt steht sofort oben (kurzes Überblenden, kein Rollen).
4. ‚Bewegung reduzieren‘ wieder ausschalten.

## 3.46.2 – 01.11.2026

Reiselogbuch 3.46.2 · AppDesign 4.48.2 (Designrichtlinie allgemein 4.48.2) · Designrichtlinie Reiselogbuch 3.46.2 · Zusammenarbeit allgemein 3.5.0

**Korrektur aus P-88** (AppDesign APD-107) – dein Ja vom 01.11.2026, Sitzung 0071; Muster Variante C (AppDesign `arbeit/APD-107 Muster.html`),
Wortlaut R-3.6 bestätigt; Testfall-Liste AppDesign `arbeit/APD-107 Testfall-Liste.md` (APD-107/S-1 bis S-13).

- **Knopf berühren (R-3.6):** ‚…‘ oben rechts, ‚…‘ der Seitenleiste, x im Fenster und ‚Nach oben‘ heben sich beim Berühren als helle Fläche mit
  Schatten etwas größer über ihre Kapsel – neben dem Finger zu sehen (wie iOS 26). Bisher wurde nur das Icon blass, das der Finger verdeckte.
- **Wegziehen öffnet nichts mehr (R-3.6):** Finger auf ‚…‘, wegziehen, liegen lassen und loslassen öffnet kein Menü mehr, auch nach einer
  Sekunde; ebenso keine Tageszeile.
- **Smiley halten (R-3.5):** der helle Kreis mit Schatten ist im Fenster des Tages jetzt zu sehen – er lag hinter dem Fenster.
- **Prüfungen:** `ablauf-beruehren` – zusätzlich ‚…‘ der Seitenleiste und ‚Nach oben‘, Wegziehen mit 1 s Liegenlassen, Kreis zuoberst, nach dem
  Schließen kein Kreis zurück; rot gegen 3.46.1, grün mit 3.46.2 (Chromium und WebKit), im vollen Lauf. **Warum die Prüfungen es übersahen:** `checkBeruehren` ließ sofort nach dem Wegziehen los (innerhalb der 600 ms) und schickte den Klick im selben Schritt wie das Loslassen – so sperrte zusätzlich ‚Wischen tippt nie an‘ (`navKlickWeg`), das sich mit `setTimeout 0` wieder löst. Safari schickt den Klick erst danach als eigene Aufgabe (Vermutung, passt zur Messung P-88/1); die Prüfung lässt jetzt 1 s liegen und schickt den Klick 30 ms später. `checkAnheben` prüfte nur, ob es den Kreis gibt, nicht, ob er zuoberst liegt. Dass ein blasses Icon unter dem Finger nicht zu sehen ist, zeigt nur das Gerät.

Testfälle P-89 (Schritt für Schritt, Zusammenarbeit allgemein 3.5.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-89/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.46.2 · erstellt am … · AppDesign 4.48.2‘.

**P-89/1 – Knopf berühren: hebt sich hell über die Kapsel**
1. iPad quer, hell, normale Schrift; ein Reiselogbuch mit erfassten Tagen offen.
2. Den Finger auf ‚…‘ oben rechts legen und liegen lassen. Erwartet: der Knopf hebt sich sofort als helle, runde Fläche mit Schatten etwas
   größer über die Kapsel – neben dem Finger zu sehen; das Icon bleibt kräftig.
3. Loslassen. Erwartet: die Fläche senkt sich, das Mehr-Menü öffnet sich. Daneben tippen, das Menü schließt.
4. Dasselbe mit ‚…‘ oben in der Seitenleiste ‚Reiselogbücher‘. Erwartet: hebt sich hell mit Schatten, Loslassen öffnet das Menü.
5. Einen Tag antippen; im Fenster des Tages den Finger auf x legen. Erwartet: x hebt sich hell mit Schatten. Den Finger wegziehen und
   loslassen – das Fenster bleibt offen.
6. iPhone hoch: Schritte 2 und 3 mit ‚…‘ oben rechts. Erwartet: wie am iPad.

**P-89/2 – Wegziehen, liegen lassen, loslassen: kein Menü**
1. iPad quer, hell; ein Reiselogbuch offen.
2. Den Finger auf ‚…‘ oben rechts legen, gut 1 cm nach unten wegziehen, etwa 1 Sekunde liegen lassen, dann loslassen.
3. Erwartet: die helle Fläche verschwindet beim Wegziehen; nach dem Loslassen öffnet sich **kein** Menü.
4. Dasselbe mit ‚…‘ der Seitenleiste. Erwartet: kein Menü.
5. Danach ‚…‘ oben rechts kurz antippen. Erwartet: das Mehr-Menü öffnet sich (genau einmal). Daneben tippen.
6. iPhone hoch: Schritte 2, 3 und 5 mit ‚…‘ oben rechts. Erwartet: wie am iPad.

**P-89/3 – Tageszeile wegziehen: kein Fenster**
1. iPad quer, hell; ein Reiselogbuch mit erfassten Tagen offen.
2. Den Finger auf eine Tageszeile legen, gut 1 cm zur Seite wegziehen, etwa 1 Sekunde liegen lassen, loslassen.
3. Erwartet: die Zeile ist nicht mehr grau; das Fenster des Tages öffnet sich **nicht**.

**P-89/4 – Smiley halten: Kreis im Fenster zu sehen**
1. iPhone hoch, hell, normale Schrift; einen Tag antippen (Fenster des Tages).
2. In der Smiley-Leiste bei ‚Wie war was?‘ auf einem Smiley den Finger liegen lassen.
3. Erwartet: nach einem kurzen Moment hebt sich der Smiley auf einem hellen Kreis mit Schatten über die Leiste (größer, neben dem Finger zu
   sehen); nach etwa 1 Sekunde kommt die Sprechblase ‚… aus der Schnellauswahl entfernen?‘ und der Kreis verschwindet.
4. In der Sprechblase ‚Abbrechen‘ tippen. Erwartet: der Smiley bleibt in der Leiste, im Kommentar steht nichts Neues.
5. Dasselbe am iPad quer. Erwartet: wie am iPhone.

**P-89/5 – Knopf außerhalb einer Leiste: blass wie bisher**
1. iPad quer, hell; einen Tag antippen (Fenster des Tages).
2. In der Kapsel ‚Wetter‘ den Finger auf ein Wetter-Zeichen legen.
3. Erwartet: das Zeichen wird nach einem kurzen Moment blass, es wächst nicht. Den Finger wegziehen und loslassen – nichts wird eingetragen.
4. Mit x schließen.

## 3.46.1 – 01.11.2026

Reiselogbuch 3.46.1 · AppDesign 4.48.1 (Designrichtlinie allgemein 4.48.1) · Designrichtlinie Reiselogbuch 3.46.1 · Zusammenarbeit allgemein 3.5.0

**Korrektur aus P-87** (AppDesign APD-106) und **RLB-115** – dein Ja vom 01.11.2026, Sitzung 0070; Muster Smiley Variante C (AppDesign
`arbeit/APD-106 Smiley Muster.html`), Wortlaut R-3.5, R-3.6, R-8.1 und Designrichtlinie 13 bestätigt; Testfall-Liste AppDesign
`arbeit/APD-106 Testfall-Liste.md` (APD-106/H-1 bis H-14).

- **Kein Grau mehr beim Berühren (R-3.6):** das Grau auf Knöpfen war Safaris eigene Antipp-Markierung – sie ist aus. Ein Knopf wird beim
  Berühren nur noch blass, eine Zeile grau (wie Apple).
- **Kein markierter Text, keine Lupe (R-3.6):** langes Halten einer Tageszeile, eines Tageskastens, eines Eintrags der Seitenleiste oder der
  Smiley-Leiste markiert keinen Text mehr und zeigt keine Lupe.
- **Smiley halten (R-3.5):** der Smiley hebt sich auf einem hellen Kreis mit Schatten über die Leiste; die Frage ‚… aus der Schnellauswahl
  entfernen?‘ kommt erst nach 1 s (bisher 0,6 s) – Apple öffnet ein Kontextmenü nach etwa 0,5 s, länger, weil Entfernen nicht rückgängig
  zu machen ist.
- **Seitenleiste aus- und einblenden (RLB-115, R-8.1):** nach dem Öffnen einer laufenden Reise steht der heutige Tag oben; nach dem Aus- und
  Einblenden der Seitenleiste ist er weiter ganz zu sehen – vorher lag er halb unter dem haftenden Tabellenkopf (AppDesign `keepEdge`).
- **Großanzeige (R-2.6) unverändert ab AX1:** am iPad war beim Test ‚Größere dynamische Schrift‘ aus – dann meldet Safari höchstens XXXL, und
  die Großanzeige kommt (wie bei Apple) nicht; am iPhone mit AX5 kam sie (Messung 01.11.2026).
- **Prüfungen:** `ablauf-beruehren` (APD-106/H-1, APD-106/H-2, APD-106/H-4 bis APD-106/H-6: Antipp-Markierung, Textauswahl, Kreis über der Leiste, Frage nach 1 s) und
  `oeffnen-position` (RLB-115: heute nach dem Öffnen ganz unter Leiste und Tabellenkopf, nach jedem Umschalten) – grün in Chromium und WebKit,
  rot gegen 3.46.0; beide im vollen Lauf. **Warum die Prüfungen es übersahen:** sie schicken nachgebildete Zeiger-Ereignisse – Antipp-Markierung,
  Textauswahl und Lupe zeichnet nur Safari am Gerät, und der Schatten am Emoji war berechnet, am Gerät aber nicht zu sehen; das Safari-Modell
  meldet beides jetzt aus dem berechneten Stil. `checkSideToggle` prüfte nur, *welcher* Tag oben steht, nicht ob er ganz zu sehen ist.

Testfälle P-88 (Schritt für Schritt, Zusammenarbeit allgemein 3.5.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-88/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.46.1 · erstellt am … · AppDesign 4.48.1‘.

**P-88/1 – Knopf berühren: blass, nicht grau**
1. iPad quer, hell, normale Schrift; ein Reiselogbuch mit erfassten Tagen offen.
2. Den Finger auf ‚…‘ oben rechts legen und liegen lassen. Erwartet: der Knopf wird sofort blass – kein graues Feld darum.
3. Den Finger gut einen Zentimeter wegziehen und loslassen. Erwartet: der Knopf ist wieder normal, es öffnet sich nichts.
4. Dasselbe am iPhone hoch mit ‚…‘ oben rechts. Erwartet: blass, kein Grau.

**P-88/2 – Tageszeile halten: kein markierter Text**
1. iPad quer, hell; ein Reiselogbuch mit erfassten Tagen offen.
2. Den Finger auf ein Wort im Verlauf einer Tageszeile legen und gut 2 Sekunden liegen lassen.
3. Erwartet: die Zeile ist grau; es wird kein Text markiert, keine Lupe, kein Safari-Menü. Loslassen – das Fenster des Tages öffnet sich.
   Mit x schließen.
4. iPhone hoch: dasselbe auf einem Tageskasten. Erwartet: grau, kein markierter Text, keine Lupe.

**P-88/3 – Seitenleiste halten: kein markierter Text**
1. iPad quer, hell; Seitenleiste ‚Reiselogbücher‘ zu sehen.
2. Auf dem Titel eines Reiselogbuchs den Finger liegen lassen, bis das Kontextmenü kommt.
3. Erwartet: die Zeile hebt sich leicht und wird grau, dann das Kontextmenü; kein Text markiert, keine Lupe. Menü mit einem Tipp daneben
   schließen.

**P-88/4 – Smiley halten: Kreis mit Schatten, Frage nach 1 s**
1. iPhone hoch, hell, normale Schrift; einen Tag antippen (Fenster des Tages).
2. In der Smiley-Leiste bei ‚Wie war was?‘ auf einem Smiley den Finger liegen lassen.
3. Erwartet: nach einem kurzen Moment hebt sich der Smiley auf einem hellen Kreis mit Schatten über die Leiste (größer); nach etwa 1 Sekunde
   kommt die Sprechblase ‚… aus der Schnellauswahl entfernen?‘ und der Kreis verschwindet; kein Grau, kein markierter Text im Fenster, keine
   Lupe.
4. In der Sprechblase ‚Abbrechen‘ tippen. Erwartet: der Smiley bleibt in der Leiste, im Kommentar steht nichts Neues.
5. Auf einem Smiley aufsetzen und die Leiste sofort seitlich ziehen. Erwartet: die Leiste rollt, kein Kreis bzw. er verschwindet gleich
   wieder, keine Sprechblase.
6. Einen Smiley kurz antippen. Erwartet: er steht im Kommentar (wie bisher).

**P-88/5 – Seitenleiste aus und ein: heutiger Tag ganz zu sehen (RLB-115)**
1. iPad quer, hell; eine laufende Reise öffnen, bei der bis heute alles erfasst ist. Erwartet: der heutige Tag steht oben direkt unter dem
   Tabellenkopf.
2. Oben links ‚Seitenleiste ausblenden‘ (panel-left) tippen. Erwartet: die Tage werden breiter; der heutige Tag steht weiter oben und ist
   ganz zu sehen – nicht halb unter dem Tabellenkopf.
3. Die Seitenleiste wieder einblenden. Erwartet: der heutige Tag ist weiter ganz zu sehen.
4. Dasselbe am iPad hoch. Erwartet: nach jedem Umschalten ist der heutige Tag ganz zu sehen.

**P-88/6 – Großanzeige bei sehr großer Schrift (AX)**
1. iPhone hoch, hell; Einstellungen → Bedienungshilfen → Anzeige & Textgröße → Größerer Text: ‚Größere dynamische Schrift‘ **ein**, Regler ganz
   nach rechts.
2. Ein Reiselogbuch öffnen; oben rechts auf ‚…‘ den Finger etwa eine Sekunde liegen lassen.
3. Erwartet: in der Mitte des Bildschirms groß die drei Punkte und darunter ‚Mehr‘; keine Lupe, keine Textauswahl.
4. Loslassen. Erwartet: die Großanzeige geht zu, das Mehr-Menü öffnet sich genau einmal. Danach die Textgröße zurückstellen.

## 3.46.0 – 31.10.2026

Reiselogbuch 3.46.0 · AppDesign 4.48.0 (Designrichtlinie allgemein 4.48.0) · Designrichtlinie Reiselogbuch 3.46.0 · Zusammenarbeit allgemein 3.5.0

**Großanzeige für Leisten-Knöpfe** (AppDesign APD-104) und **Antippen und langes Drücken** (AppDesign APD-105) – dein Ja vom 31.10.2026,
Sitzung 0068; Variante A bzw. C (Muster AppDesign `arbeit/APD-104 Muster.html`, `arbeit/APD-105 Muster.html`), Wortlaut und Testfall-Listen
AppDesign `arbeit/APD-104 Testfall-Liste.md` (APD-104/L-1 bis L-9) und `arbeit/APD-105 Testfall-Liste.md` (APD-105/B-1 bis B-8) bestätigt.

- **Großanzeige (R-2.6):** bei sehr großer Schrift (ab AX1) zeigt langes Drücken auf einen Knopf oben (Ausgabe, Mehr, Zurück, Seitenleiste,
  im Fenster x und Häkchen, in der Seitenleiste + und Mehr) oder auf ‚Nach oben‘ / ‚Ans Ende‘ Icon und Namen groß in der Mitte des
  Bildschirms – wie Apple. Gleitet der Finger zu einem anderen Knopf, wechselt die Anzeige; Loslassen über einem Knopf löst ihn aus,
  daneben geht sie nur zu. Esc und Drehen schließen sie. Bei normaler Schrift und bei kurzem Antippen ändert sich nichts.
- **Berühren (R-3.6):** solange der Finger liegt, wird ein Knopf blass, eine Zeile grau (Tag in der Tabelle, Tageskasten am iPhone, Eintrag der
  Seitenleiste bzw. Startliste, Menüzeile) – Knöpfe oben sofort, Zeilen und Kapseln (Wetter, Reisemittel, Smileys) erst nach 80 ms, damit
  beim Rollen nichts aufblitzt. Wegziehen oder Rollen hebt es auf, ohne etwas auszulösen; Loslassen blendet in 0,15 s aus.
- **Smiley hebt sich an (R-3.5):** beim Halten eines Smileys wächst er ab 0,15 s und wirft einen Schatten, nach 0,6 s kommt wie bisher die
  Frage ‚… aus der Schnellauswahl entfernen?‘; Ziehen der Leiste senkt ihn wieder. ‚Bewegung reduzieren‘: nur der Schatten. Ebenso hebt sich
  ein Eintrag der Seitenleiste beim Halten (Kontextmenü) leicht an.
- **Prüfungen:** neu `ablauf-grossanzeige` (APD-104/L-1 bis L-9 in allen vier Ansichten bei Text 28, Text 53 und Text 17, mit Menü, Drehen und
  echtem Auslösen) und `ablauf-beruehren` (APD-105/B-1 bis B-8, iPad quer und iPhone hoch, hell und dunkel, ‚Bewegung reduzieren‘) – grün in
  Chromium und WebKit, rot gegen 3.45.0; beide im vollen Lauf.

Testfälle P-87 (Schritt für Schritt, Zusammenarbeit allgemein 3.5.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-87/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.46.0 · erstellt am … · AppDesign 4.48.0‘.

**P-87/1 – Großanzeige in der Kopfzeile (größte Schrift)**
1. iPhone hoch, hell; Einstellungen (iPhone) → Bedienungshilfen → Anzeige & Textgröße → Größerer Text: ‚Größere dynamische Schrift‘ ein,
   Regler ganz nach rechts.
2. Ein Reiselogbuch öffnen; oben rechts auf ‚…‘ (ellipsis) den Finger etwa eine Sekunde liegen lassen, noch nicht loslassen.
3. Erwartet: in der Mitte des Bildschirms groß die drei Punkte und darunter ‚Mehr‘; keine Lupe, kein Safari-Menü, keine Textauswahl.
4. Loslassen. Erwartet: die Großanzeige geht zu, das Mehr-Menü öffnet sich (genau einmal). Menü mit einem Tipp daneben schließen.

**P-87/2 – Gleiten und daneben loslassen**
1. Wie P-87/1 (größte Schrift, Reiselogbuch offen).
2. Auf ‚Ausgabe‘ (share) den Finger etwa eine Sekunde liegen lassen. Erwartet: groß das Teilen-Icon und ‚Ausgabe‘.
3. Den Finger ohne Loslassen nach rechts auf ‚…‘ gleiten lassen. Erwartet: die Anzeige wechselt zu ‚Mehr‘.
4. Weiter nach links auf den Titel gleiten und dort loslassen. Erwartet: die Anzeige geht zu, es öffnet sich nichts.

**P-87/3 – Fenster-Kopfzeile**
1. Wie P-87/1 (größte Schrift); einen Tag antippen (Fenster des Tages), nichts ändern.
2. Auf x oben links den Finger etwa eine Sekunde liegen lassen. Erwartet: groß das x und ‚Abbrechen‘.
3. Loslassen. Erwartet: die Anzeige geht zu, das Fenster schließt sich (wie Antippen von x).

**P-87/4 – Seitenleiste am iPad**
1. iPad quer, hell; Einstellungen (iPad) → Bedienungshilfen → Anzeige & Textgröße → Größerer Text: ‚Größere dynamische Schrift‘ ein, Regler
   ganz nach rechts; Reiselogbuch öffnen, die Seitenleiste ist links zu sehen.
2. Oben in der Seitenleiste auf + den Finger etwa eine Sekunde liegen lassen. Erwartet: groß das Plus und ‚Neues Reiselogbuch‘.
3. Nach rechts auf ‚…‘ gleiten. Erwartet: ‚Mehr‘. Dann nach unten auf die Liste gleiten und loslassen. Erwartet: nur zu, nichts öffnet sich.

**P-87/5 – Normale Schrift: keine Großanzeige**
1. Auf beiden Geräten die Textgröße zurückstellen (‚Größere dynamische Schrift‘ aus, Regler in der Mitte).
2. iPhone hoch: Reiselogbuch offen, auf ‚…‘ den Finger etwa eine Sekunde liegen lassen, dann loslassen.
3. Erwartet: keine Großanzeige; beim Loslassen öffnet sich das Mehr-Menü wie beim Antippen. Menü schließen.

**P-87/6 – Berühren: Knopf blass, Zeile grau**
1. iPad quer, hell, normale Schrift; ein Reiselogbuch mit erfassten Tagen offen.
2. Den Finger auf ‚…‘ oben rechts legen und liegen lassen. Erwartet: der Knopf wird sofort blass.
3. Den Finger gut einen Zentimeter wegziehen und loslassen. Erwartet: der Knopf ist wieder normal, es öffnet sich nichts.
4. Den Finger auf eine Tageszeile legen und liegen lassen. Erwartet: die Zeile wird grau; loslassen – das Fenster des Tages öffnet sich.
   Mit x schließen.
5. Mit dem Finger auf einer Tageszeile beginnend die Tage zügig nach oben und unten rollen. Erwartet: beim Rollen blitzt keine Zeile grau auf,
   es öffnet sich nichts.
6. iPhone hoch, dunkel: einen Tageskasten berühren und liegen lassen. Erwartet: er wird dunkelgrau; loslassen öffnet das Fenster des Tages.

**P-87/7 – Smiley hebt sich beim Halten**
1. iPhone hoch, hell, normale Schrift; einen Tag antippen (Fenster des Tages).
2. In der Smiley-Leiste auf einem Smiley den Finger liegen lassen. Erwartet: nach einem kurzen Moment wird er größer und wirft einen Schatten;
   nach etwa einer halben Sekunde kommt die Sprechblase ‚… aus der Schnellauswahl entfernen?‘ und er wird wieder normal groß.
3. In der Sprechblase ‚Abbrechen‘ tippen. Erwartet: der Smiley bleibt in der Leiste, im Kommentar steht nichts Neues.
4. Auf einem Smiley aufsetzen und die Leiste sofort seitlich ziehen. Erwartet: die Leiste rollt, der Smiley hebt sich nicht bzw. senkt sich
   gleich wieder, keine Sprechblase.

## 3.45.0 – 31.10.2026

Reiselogbuch 3.45.0 · AppDesign 4.47.0 (Designrichtlinie allgemein 4.47.0) · Designrichtlinie Reiselogbuch 3.45.0 · Zusammenarbeit allgemein 3.4.0

**Gekürzter Titel – Sprechblase** (AppDesign APD-101, aus RLB-113/E-6) – dein Ja vom 31.10.2026, Sitzung 0065; Variante B (Muster AppDesign
`arbeit/bilder/APD-101 4` und `5`), Wortlaut und Testfall-Liste AppDesign `arbeit/APD-101 Testfall-Liste.md` (APD-101/L-1 bis L-13) bestätigt.

- **Ganzer Titel beim langen Drücken (R-2.5):** ist ein Titel mit ‚…‘ gekürzt – bei großer Schrift auf dem iPhone z. B. ‚Reiselogbuch eins…‘ im
  Fenster, der Titel der Reise in der Kopfzeile oder der Titel eines Tages –, zeigt langes Drücken darauf den ganzen Titel in einer Sprechblase
  direkt darunter, mit Pfeil zum Titel, in derselben Schrift, bei langen Titeln mehrzeilig. Sie bleibt nach dem Loslassen stehen; der nächste
  Tipp irgendwo schließt nur sie (auch auf x, Häkchen oder Mehr – es wird nichts ausgelöst), ebenso Rollen, Esc und Drehen. Ein ganz
  sichtbarer Titel und kurzes Antippen zeigen nichts. Apple zeigt hier die Großanzeige in der Mitte des Bildschirms – die Sprechblase ist eine
  bewusste Abweichung (dein Wunsch, Designrichtlinie allgemein 16).
- **Prüfungen:** neu `ablauf-titel-blase` (APD-101/L-1 bis L-12: iPhone hoch bei größter Schrift Fenster ‚Reiselogbuch einstellen‘, Titel der Reise,
  Fenster eines Tages, Titel mit 80 Zeichen; Antippen, Wandern, Rollen, Tipp daneben, Esc, Drehen; normale Schrift in allen vier Ansichten;
  Grundregeln nach jedem Schritt) – grün in Chromium und WebKit, APD-101/L-13 rot gegen 3.44.0 (L-1 bis L-4); im vollen Lauf.

Testfälle P-86 (Schritt für Schritt, Zusammenarbeit allgemein 3.4.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-86/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.45.0 · erstellt am … · AppDesign 4.47.0‘.

**P-86/1 – Fenstertitel lange drücken (größte Schrift)**
1. iPhone hoch, hell; Einstellungen (iPhone) → Bedienungshilfen → Anzeige & Textgröße → Größerer Text: ganz nach rechts.
2. Ein Reiselogbuch öffnen, ‚…‘ (ellipsis) → ‚Reiselogbuch einstellen‘. Erwartet: der Titel lautet ‚Reiselogbuch eins…‘ (gekürzt).
3. Den Titel etwa eine Sekunde lang drücken, dann loslassen.
4. Erwartet: direkt unter der Kopfzeile eine weiße Sprechblase mit ‚Reiselogbuch einstellen‘, der Pfeil zeigt zum Titel; sie bleibt nach dem
   Loslassen stehen. Keine Textauswahl, keine Lupe, kein Safari-Menü.

**P-86/2 – Tipp daneben schließt nur die Sprechblase**
1. Wie P-86/1, die Sprechblase ist offen.
2. Auf das Häkchen oben rechts tippen.
3. Erwartet: nur die Sprechblase geht zu; das Fenster ‚Reiselogbuch einstellen‘ bleibt offen, nichts wird gespeichert.
4. Den Titel noch einmal lange drücken, dann auf das Feld ‚Reisetitel‘ tippen. Erwartet: nur die Sprechblase geht zu, die Tastatur öffnet
   sich nicht. Mit x schließen.

**P-86/3 – Titel der Reise in der Kopfzeile**
1. iPhone hoch, größte Schrift wie P-86/1; ein Reiselogbuch mit längerem Titel offen (z. B. ‚Australien und Neuseeland‘), oben steht er gekürzt
   mit ‚…‘.
2. Den Titel in der Kopfzeile etwa eine Sekunde lang drücken.
3. Erwartet: Sprechblase mit dem ganzen Titel direkt unter der Kopfzeile, über keinem Knopf.
4. Die Tage darunter rollen. Erwartet: die Sprechblase geht beim Rollen zu.

**P-86/4 – Titel des Tages**
1. iPhone hoch, größte Schrift wie P-86/1; einen Tag antippen (Fenster des Tages). Erwartet: der Titel (z. B. ‚Do, 27.08.2026‘) ist mit ‚…‘
   gekürzt.
2. Den Titel etwa eine Sekunde lang drücken.
3. Erwartet: Sprechblase mit dem ganzen Titel des Tages darunter.
4. Auf x tippen. Erwartet: nur die Sprechblase geht zu, das Fenster bleibt offen. Noch einmal x: das Fenster schließt.

**P-86/5 – Normale Schrift: nichts**
1. Textgröße wieder zurückstellen (Einstellungen → Bedienungshilfen → Anzeige & Textgröße → Größerer Text aus bzw. Standard).
2. iPhone hoch und iPad quer: ‚…‘ → ‚Reiselogbuch einstellen‘; den Titel ‚Reiselogbuch einstellen‘ (ganz sichtbar) etwa eine Sekunde lang drücken.
3. Erwartet auf beiden Geräten: es geschieht nichts – keine Sprechblase. Mit x schließen.

## 3.44.0 – 31.10.2026

Reiselogbuch 3.44.0 · AppDesign 4.46.0 (Designrichtlinie allgemein 4.46.0) · Designrichtlinie Reiselogbuch 3.44.0 · Zusammenarbeit allgemein 3.4.0

**‚Reiselogbuch einstellen‘ und Jahre in der Liste** (RLB-113, RLB-114, AppDesign APD-100) – dein Ja vom 31.10.2026, Sitzung 0063; Wortlaut,
Muster A2 (hell) und Testfall-Listen AppDesign `arbeit/RLB-113 Testfall-Liste.md` (RLB-113/E-1 bis RLB-113/E-7) und
`arbeit/RLB-114 Testfall-Liste.md` (RLB-114/Y-1 bis Y-12) bestätigt.

- **‚Reiselogbuch einstellen‘ statt ‚Einstellungen‘ (RLB-113, Abweichung 4):** der Menüpunkt heißt im Mehr-Menü des Reiselogbuchs und im
  Kontextmenü der Zeile (Seitenleiste bzw. Startliste) ‚Reiselogbuch einstellen‘, Icon `settings` bleibt; das Fenster heißt ebenso.
  ‚Neues Reiselogbuch‘ bleibt. Wie in Notizen: Verb und Gegenstand (‚Share Folder‘, ‚Move This Folder‘), passend zu ‚Reiselogbuch löschen‘.
- **Jahr als Kopf in der Liste (RLB-114, R-7.6):** in der Seitenleiste bzw. Startliste steht vor dem ersten Reiselogbuch jedes Jahres das Jahr
  des Reisebeginns als Überschrift – auch ganz oben; eine Reise über Silvester steht unter dem Jahr, in dem sie beginnt. Bei der Suche nur die
  Jahre mit Treffern. Die Köpfe rollen mit (haften nicht), sehen aus wie die Überschrift ‚Reiselogbücher‘ (Variante A2: Title 3, fett,
  Textfarbe, wächst mit der Textgröße wie sie) und lassen sich weder antippen noch lange drücken. Vorbild Notizen (Gruppen ‚Pinned‘, ‚Notes‘).
- **Prüfungen:** neu `ablauf-einstellen` (RLB-113/E-1 bis RLB-113/E-6; RLB-113/E-7 = rot gegen 3.43.0) und `ablauf-jahre` (RLB-114/Y-1 bis Y-11, rot gegen
  3.43.0; RLB-114/Y-12 Gegenproben `PRUEF_GEGENPROBE=jahre:oben`, `jahre:ende`, `jahre:halbfett` – alle drei rot); beide im vollen Lauf. Auf den neuen
  Namen umgestellt: `ablauf-bedienung`, `ablauf-blatt`, `ablauf-fenster-breite`, `ablauf-gesamt`, `ablauf-iphone`, `ablauf-markierung-menues`,
  `ablauf-preis-km`, `ablauf-seitenleiste-kontextmenue`, `ablauf-suche-tabelle`, `hig`, `pixelvergleich`, `regeln-ablauf`, `tastatur`. Neue Regel
  R-7.6 in `hig` nach jedem Schritt aller Prüfungen.
- **Befund beim Bau (RLB-113/E-6):** ab der Textgröße XXXL kürzt das iPhone hoch den Fenstertitel zu ‚Reiselogbuch eins…‘ – die Kopfzeile des
  Fensters wächst nur bis XXXL (Leistenschrift 23 px, R-1.10), dazwischen liegen x und Häkchen. ‚Einstellungen‘ passte noch ganz; gekürzt
  wurden schon in 3.43.0 ‚Neues Reiselogbuch‘ (iPhone mit 375 px) und der Titel des Tages. Die Prüfung verlangt bei normaler Schrift den
  ganzen Titel, bei großer Schrift den Anfang ‚Reiselogbuch‘, Auslassungspunkte und keine Überlappung (wie die Navigationsleisten von iOS).
  Vorschlag als neues Thema im Bericht.
- PROMPT.md (Begriffe, Seitenleiste, Startliste, Fenster) nachgezogen.

Testfälle P-85 (Schritt für Schritt, Zusammenarbeit allgemein 3.4.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-85/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.44.0 · erstellt am … · AppDesign 4.46.0‘.

**P-85/1 – Mehr-Menü: Reiselogbuch einstellen**
1. iPad quer, hell; ein Reiselogbuch ist offen.
2. Oben rechts in der Kapsel auf ‚…‘ (ellipsis) tippen.
3. Erwartet: ‚Suchen‘ · ‚Alle Tage‘ · ‚Nur erfasste Tage‘ · ‚Reiselogbuch einstellen‘ (Icon settings) · ‚Reiselogbuch löschen‘ (rot).
4. ‚Reiselogbuch einstellen‘ antippen.
5. Erwartet: das Fenster heißt ‚Reiselogbuch einstellen‘, im Feld ‚Reisetitel‘ steht der Titel des offenen Reiselogbuchs. Mit x schließen.

**P-85/2 – Kontextmenü: Reiselogbuch einstellen**
1. iPad quer: in der Seitenleiste ein anderes Reiselogbuch (nicht das blaue) lange drücken; iPhone hoch: in der Startliste ein Reiselogbuch
   lange drücken.
2. Erwartet auf beiden Geräten: das Menü ‚Reiselogbuch einstellen‘ · ‚Reiselogbuch löschen‘ (rot); die Kachel ist blau getönt.
3. ‚Reiselogbuch einstellen‘ antippen.
4. Erwartet: Fenster ‚Reiselogbuch einstellen‘ mit dem Titel des gedrückten Reiselogbuchs im Feld ‚Reisetitel‘. Mit x schließen.

**P-85/3 – Neues Reiselogbuch bleibt**
1. iPad oder iPhone: oben in der Seitenleiste bzw. Startliste auf plus tippen.
2. Erwartet: das Fenster heißt weiter ‚Neues Reiselogbuch‘. Mit x schließen.

**P-85/4 – Fenstertitel bei größter Textgröße**
1. iPhone hoch; Einstellungen (iPhone) → Bedienungshilfen → Anzeige & Textgröße → Größerer Text: ganz nach rechts.
2. Ein Reiselogbuch öffnen, ‚…‘ → ‚Reiselogbuch einstellen‘.
3. Erwartet: der Titel beginnt mit ‚Reiselogbuch‘ und endet mit ‚…‘ (gekürzt, Befund oben); er berührt weder x noch Häkchen.
4. Mit x schließen; die Textgröße wieder zurückstellen.

**P-85/5 – Jahre in der Seitenleiste (iPad)**
1. iPad quer, hell; du hast Reiselogbücher aus mindestens zwei Jahren.
2. Die Seitenleiste ‚Reiselogbücher‘ ansehen.
3. Erwartet: über dem obersten Reiselogbuch steht sein Jahr (z. B. ‚2026‘), vor dem ersten Reiselogbuch jedes weiteren Jahres dessen Jahr;
   jede Reise steht unter dem Jahr, in dem sie beginnt; die Jahre sind so groß, fett und schwarz wie ‚Reiselogbücher‘ oben.
4. iPad hoch drehen. Erwartet: dasselbe; der oberste sichtbare Eintrag bleibt stehen.

**P-85/6 – Jahre in der Startliste (iPhone)**
1. iPhone hoch, hell; Startliste ‚Reiselogbücher‘.
2. Erwartet: wie P-85/5 – Jahre über den Gruppen, auch ganz oben, so groß wie ‚Reiselogbücher‘.
3. Die Liste nach oben und unten rollen. Erwartet: die Jahre rollen ruhig mit (bleiben nicht oben stehen) und laufen unter der Leiste und
   hinter der gelben Backup-Kachel durch.

**P-85/7 – Jahre bei größter Textgröße**
1. iPhone hoch; Größerer Text ganz nach rechts (wie P-85/4).
2. Startliste ansehen.
3. Erwartet: die Jahre sind größer als bei normaler Schrift und genau so groß wie ‚Reiselogbücher‘ oben; sie stehen ganz in der Liste, nichts
   überlappt. Danach die Textgröße zurückstellen.

**P-85/8 – Suche: nur Jahre mit Treffern**
1. iPad quer: in der Seitenleiste ‚…‘ → ‚Suchen‘ antippen.
2. Ein Wort eingeben, das nur in einem Reiselogbuch vorkommt.
3. Erwartet: nur das Jahr dieses Reiselogbuchs über seiner Kachel, keine anderen Jahre.
4. Ein Wort eingeben, das es nirgends gibt. Erwartet: kein Jahr, ‚Keine Treffer‘.
5. x ‚Suche beenden‘ antippen. Erwartet: wieder alle Reiselogbücher mit allen Jahren.

**P-85/9 – Jahr antippen und lange drücken**
1. iPad quer: ein Jahr in der Seitenleiste kurz antippen, dann lange drücken.
2. Erwartet: nichts geschieht – kein Reiselogbuch öffnet sich, kein Menü.
3. Eine Kachel darunter lange drücken. Erwartet: das Menü ‚Reiselogbuch einstellen‘ · ‚Reiselogbuch löschen‘ wie in P-85/2.

## 3.43.0 – 31.10.2026

Reiselogbuch 3.43.0 · AppDesign 4.45.0 (Designrichtlinie allgemein 4.45.0) · Designrichtlinie Reiselogbuch 3.43.0 · Zusammenarbeit allgemein 3.4.0

**iPad hoch: Seitenleiste neben dem Inhalt, Tage als Kästen** (AppDesign APD-97, aus deiner Rückmeldung zu P-82 ‚Sonstiges‘) – dein Ja vom
31.10.2026, Sitzung 0060; Wortlaut, Muster (hell) und Testfall-Liste AppDesign `arbeit/APD-97 Testfall-Liste.md` (APD-97/L-1 bis L-10,
APD-97/D-1 bis D-11) bestätigt.

- **Seitenleiste hoch fest (R-7.5):** am iPad hoch steht die Seitenleiste wie quer fest links neben dem Inhalt – keine Abdunkelung mehr, das
  Reiselogbuch daneben ist bedienbar, die Auswahl eines anderen Reiselogbuchs lässt sie stehen; panel-left blendet sie aus und ein,
  Wischen nach rechts holt die ausgeblendete herein (der Inhalt rückt mit), Wischen nach links ändert nichts. Wie in Einstellungen und
  Notizen am iPad.
- **Tage als Kästen im schmalen Inhalt (R-6.6):** ist der Inhalt schmaler als 700 px – am iPad hoch neben der Seitenleiste (iPad mini 365,
  11″ 441, 13″ 645 px) –, stehen die Tage und die Quartierliste als Kästen wie am iPhone; ohne Seitenleiste und quer bleibt die Tabelle.
  Jeder Wechsel (Drehen, panel-left, Hereinwischen) lässt oben denselben Tag stehen. Ausgabe (HTML, PDF) unverändert als Tabelle.
- **Prüfungen:** neu `ablauf-seitenleiste-hoch` (APD-97/L-1 bis L-8, D-1 bis D-5, D-8, D-10; rot gegen 3.42.1); `ablauf-navigation` prüft
  hoch dieselben Gesten wie quer; angepasst an die feste Seitenleiste bzw. die Kästen hoch: `ablauf-bedienung`, `ablauf-fenster`,
  `ablauf-gesamt`, `ablauf-liste-still`, `ablauf-markierung-menues`, `ablauf-preis-km`, `ablauf-seitenleiste-position`, `ablauf-suche-liste`,
  `ablauf-suche-menue`, `ablauf-suche-woerter`, `text-regeln`; neue Regel R-6.6 in `hig` nach jedem Schritt aller Prüfungen.
- **Korrekturen vor der Veröffentlichung** (Sitzung 0061 – der volle Prüflauf in 0060 war rot, nur bei großer Schrift am iPad hoch):
  beim Ein- und Ausblenden der Seitenleiste bleibt der oberste Tag auf den Pixel stehen (AppDesign `keepPlace`, bei AX5 sprang er um
  30 px); die Zeile ‚Datum - Datum · läuft gerade‘ in der Seitenleiste bricht um, statt hinauszuragen (XXL, XXXL); `hig` tippt den Tag oben
  links an – in der Mitte des Kastens liegt hoch der Link ‚Fischmarkt‘ (öffnet Google Maps statt des Fensters, die App war richtig);
  `ablauf-seitenleiste-hoch` läuft jetzt im vollen Lauf mit (fehlte in `alle.mjs`). Übersehen, weil vor `los` die geänderten Prüfungen nicht
  mit großer Schrift liefen.
- **Korrektur der Prüfung vor der Veröffentlichung** (Sitzung 0062 – `los` in 0061 rot, nur WebKit am iPad hoch): in
  `ablauf-navigation` begann der Zug ‚nach links‘ (AppDesign APD-68/Q-7) auf einem Link in einem Tag; der Mauszug startete Ziehen-und-Ablegen,
  danach öffnete der Klick auf das Menü nicht (APD-68/Q-8, APD-135/Q-9 als Folge). Die Prüfung wischt jetzt wie ein Finger (AppDesign `safari.mjs`
  `mausWieFinger`); die App ist unverändert. Übersehen, weil die Q-Fälle vor 3.43.0 nur quer liefen (dort liegt kein Link an der Stelle).
- **`ablauf-markierung-menues` dreht mit offenem Mehr-Menü in beide Richtungen** (AppDesign APD-94, hinfällig durch APD-97): auch quer → hoch,
  danach keine Abdunkelung (R-1.4); bisher nur hoch → quer. Dazu Zusammenarbeit 3.4.0 (AppDesign APD-99) in README und PROMPT.

Testfälle P-84 (Schritt für Schritt, Zusammenarbeit allgemein 3.4.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-84/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.43.0 · erstellt am … · AppDesign 4.45.0‘.

**P-84/1 – Seitenleiste hoch neben dem Inhalt**
1. iPad hoch; die App öffnen.
2. Erwartet: links die Seitenleiste ‚Reiselogbücher‘, rechts daneben das aktuelle Reiselogbuch – nichts abgedunkelt.
3. Im Reiselogbuch rechts einen Tag antippen.
4. Erwartet: das Fenster des Tages öffnet sich. Mit x schließen.
5. In der Seitenleiste ein anderes Reiselogbuch antippen.
6. Erwartet: es öffnet sich rechts, die Seitenleiste bleibt stehen.

**P-84/2 – Tage als Kästen hoch, Tabelle ohne Seitenleiste**
1. iPad hoch, Seitenleiste sichtbar; ein Reiselogbuch mit mehreren erfassten Tagen öffnen.
2. Erwartet: die Tage stehen als Kästen untereinander wie am iPhone (Datum oben, darunter ‚Verlauf‘, Quartier …), auch die Quartierliste.
3. Oben in der Seitenleiste panel-left tippen.
4. Erwartet: die Seitenleiste gleitet hinaus, die Tage stehen als Tabelle; oben steht derselbe Tag wie vorher.
5. Oben links panel-left tippen.
6. Erwartet: die Seitenleiste gleitet herein, die Tage stehen wieder als Kästen; oben derselbe Tag.

**P-84/3 – Wischen hoch**
1. iPad hoch, Seitenleiste ausgeblendet (panel-left).
2. Im Reiselogbuch von der Mitte langsam nach rechts wischen und über die halbe Breite ziehen, dann loslassen.
3. Erwartet: die Seitenleiste folgt dem Finger, das Reiselogbuch rückt mit; nach dem Loslassen steht sie fest links, die Tage als Kästen.
4. Auf der Seitenleiste nach links wischen.
5. Erwartet: nichts ändert sich – ausblenden nur mit panel-left.

**P-84/4 – Drehen**
1. iPad hoch, Seitenleiste sichtbar, im Reiselogbuch etwas nach unten rollen und den obersten Tag merken.
2. Das iPad quer drehen.
3. Erwartet: die Seitenleiste bleibt links, die Tage stehen als Tabelle, oben derselbe Tag.
4. Wieder hoch drehen.
5. Erwartet: Seitenleiste links, Tage als Kästen, oben derselbe Tag – ruhig, ohne Springen.

**P-84/5 – Drehen mit offenem Menü**
1. iPad hoch; in der Seitenleiste oben ‚…‘ (Mehr) tippen, dann ‚Darstellung‘.
2. Das iPad quer und wieder hoch drehen.
3. Erwartet: das Menü steht ganz sichtbar an seinem Knopf oder ist zu; danach lässt sich alles normal antippen (nichts gesperrt).

**P-84/6 – Ausgabe unverändert**
1. iPad hoch, Seitenleiste sichtbar; share (Ausgabe) → ‚PDF‘ tippen.
2. Erwartet: im PDF stehen die Tage als Tabelle wie bisher.
3. Das Drucken-Menü schließen.

**P-84/7 – Große Schrift hoch**
1. iPad: Einstellungen → Bedienungshilfen → Anzeige & Textgröße → Größerer Text → einschalten, Regler ganz nach rechts; die App öffnen, iPad hoch.
2. Erwartet: in der Seitenleiste steht jede Zeile ganz in ihrer Kachel (‚… · läuft gerade‘ bricht um, nichts ragt hinaus).
3. Im Reiselogbuch etwas nach unten rollen, den obersten Tag merken; oben in der Seitenleiste panel-left tippen, dann oben links panel-left.
4. Erwartet: beide Male steht oben derselbe Tag an derselben Stelle – nichts springt. Danach den Regler wieder zurückstellen.

## 3.42.1 – 30.10.2026

Reiselogbuch 3.42.1 · AppDesign 4.44.1 (Designrichtlinie allgemein 4.44.1) · Designrichtlinie Reiselogbuch 3.42.1 · Zusammenarbeit allgemein 3.3.0

**Korrektur aus P-82** (RLB-112, P-82/1, /3, /5) und **Bezeichnung im Kasten mit Feldern** (AppDesign APD-98, R-6.5) – dein Ja vom 30.10.2026,
Sitzung 0059; Muster (hell, Variante B1) und Testfall-Liste AppDesign `arbeit/RLB-112 Testfall-Liste.md` (RLB-112/U-1 bis U-5) bestätigt.
Jeder Punkt zuerst als feste Prüfung nachgebaut – rot gegen 3.42.0 (28 Fehler), dann behoben.

- **‚Preis der Quartiere erfassen‘ allein (P-82/1):** Einschalten macht das Häkchen blau und wird gespeichert – auch ohne ‚Quartierliste in
  der Ausgabe‘. Ursache: der Schalter fehlte im Vergleich ‚geändert?‘ des Einstellungsfensters; ohne andere Änderung schloss das Häkchen
  das Fenster nur. Warum die Prüfung es übersah: sie schaltete den Preis über die Daten bzw. zusammen mit anderen Schaltern und prüfte
  Häkchen und Speichern mit diesem einen Schalter nicht (jetzt RLB-112/U-1 mit echtem Tippen).
- **Kachel am iPhone (P-82/3, AppDesign APD-98, R-6.5):** die Bezeichnungen der ersten Spalte – ‚Verlauf‘ und ‚km‘ in ‚🚶🏽‍♂️ km‘ – in normaler
  Schrift, Textgröße und Textfarbe wie der Wert (Apple-Standard, R-5.8; bisher ‚Verlauf‘ halbfett, ‚km‘ klein grau); Emojis bleiben klein;
  Icon und Text stehen waagrecht mittig zur ersten Zeile des Werts, auch bei mehrzeiligem Verlauf oder Quartier.
- **Statistik (P-82/5):** im Ø ein Leerzeichen nach ‚Ø‘ – ‚35,5 km     (Ø 8,9 km)‘; passt der Ø nicht in die Zeile, steht er ganz
  linksbündig unter dem Gesamtwert, selbst in einer Zeile (App und Ausgabe; ersetzt ‚immer in einer Zeile‘). Ein unsichtbarer Trennpunkt
  im Text brach in WebKit nicht um – deshalb Wert und Ø als zwei Teile (`statHtml`).
- **Prüfungen:** `ablauf-preis-km` mit RLB-112/U-1 bis U-5 (U-5 Gegenprobe R-6.5); neue Regel R-6.5 in `hig` nach jedem Schritt aller Prüfungen.

Testfälle P-83 (Schritt für Schritt, Zusammenarbeit allgemein 3.3.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-83/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.42.1 · erstellt am … · AppDesign 4.44.1‘.

**P-83/1 – ‚Preis der Quartiere erfassen‘ allein einschalten**
1. iPad quer; ein Reiselogbuch, in dem ‚Quartierliste in der Ausgabe‘ und ‚Preis der Quartiere erfassen‘ aus sind; ‚…‘ (Mehr) →
   ‚Einstellungen‘, ganz nach unten rollen.
2. Nur ‚Preis der Quartiere erfassen‘ antippen.
3. Erwartet: der Schalter ist an, ‚Quartierliste in der Ausgabe‘ bleibt aus, das Häkchen oben rechts ist blau.
4. Häkchen tippen, dann einen Tag mit eigenem Quartier öffnen (ohne ‚Quartier wie Vortag‘).
5. Erwartet: unter ‚Ort‘ das Feld ‚Preis‘ mit ‚€‘. Mit x schließen.

**P-83/2 – Kachel: Bezeichnungen normal und auf einer Linie**
1. iPhone hoch; ein Reiselogbuch mit Spalte ‚Gegangene Kilometer‘ und einem Tag mit Kilometern und mehrzeiligem Verlauf öffnen.
2. Erwartet: in der Kachel links ‚Verlauf‘ und ‚km‘ (hinter 🚶🏽‍♂️) in normaler Schrift, so groß und so dunkel wie der Text rechts; die
   Emojis (🚶🏽‍♂️, 😴💤 …) klein.
3. Erwartet: in jeder Zeile stehen Icon und Text links waagrecht mittig zur ersten Zeile rechts – z. B. ‚🚶🏽‍♂️ km‘ auf gleicher Höhe wie ‚14,0‘,
   ‚Verlauf‘ auf Höhe der ersten Zeile des Verlaufs.

**P-83/3 – Statistik am iPhone (Umbruch)**
1. iPhone hoch; im Reiselogbuch aus P-83/1 an einem Tag einen Preis eintragen (z. B. ‚1240‘), dann ganz nach unten zur Statistik rollen.
2. Erwartet: ‚Gegangene Kilometer:‘ z. B. ‚35,5 km‘ und ‚Quartierkosten:‘ z. B. ‚1.240,00 €‘; passt der Ø nicht daneben, steht ‚(Ø 8,9 km)‘
   bzw. ‚(Ø 413,33 €)‘ in der nächsten Zeile genau linksbündig unter dem Wert, selbst nicht getrennt; nach ‚Ø‘ genau ein Leerzeichen.

**P-83/4 – Statistik am iPad (eine Zeile)**
1. iPad quer; dasselbe Reiselogbuch ganz nach unten zur Statistik rollen.
2. Erwartet: ‚35,5 km     (Ø 8,9 km)‘ und ‚1.240,00 €     (Ø 413,33 €)‘ je in einer Zeile, nach ‚Ø‘ ein Leerzeichen.

**P-83/5 – Ausgabe (PDF)**
1. iPad quer; share (Ausgabe) → ‚PDF‘ tippen.
2. Erwartet: in der Statistik ‚Gegangene Kilometer‘ und ‚Quartierkosten‘ mit dem Ø in Klammern, nach ‚Ø‘ ein Leerzeichen; bricht eine
   Zeile um, steht der Ø linksbündig unter dem Wert.
3. Das Drucken-Menü schließen.

## 3.42.0 – 30.10.2026

Reiselogbuch 3.42.0 · AppDesign 4.44.0 (Designrichtlinie allgemein 4.44.0) · Designrichtlinie Reiselogbuch 3.42.0 · Zusammenarbeit allgemein 3.2.0

**Rückmeldung P-81/6 und P-81/7** (RLB-111) und **Bezeichnungen normal statt fett** (AppDesign APD-95) – dein Ja vom 30.10.2026, Sitzung
0058; Muster (hell) und Testfall-Liste AppDesign `arbeit/RLB-111 APD-95 Testfall-Liste.md` (RLB-111/H-1 bis H-8, RLB-111/M-1 bis M-6, APD-95/B-1 bis B-5) bestätigt.

- **Preis nur auf Wunsch:** neuer Schalter ‚Preis der Quartiere erfassen‘ in den Einstellungen nach ‚Quartierliste in der Ausgabe‘
  (Voreinstellung aus, ohne Spalte Quartier gesperrt). Aus: kein Feld ‚Preis‘, keine Spalte ‚Preis‘ in der Quartierliste, keine Klammer,
  keine Quartierkosten – eingetragene Preise bleiben erhalten.
- **Preis beim Quartier:** am Tag, an dem der Preis eingetragen ist, steht er in Klammern hinter dem Quartier – ‚Hotel Adlon, Cairns
  (1.240,00 €)‘ – in der Tabelle, in der Kachel am iPhone und in der Ausgabe; die Klammer mit dem Betrag bricht nie um.
- **Statistik:** keine eigenen Zeilen ‚Ø je Nacht‘ und ‚Ø je Tag‘ mehr; der Durchschnitt steht in Klammern hinter dem Wert, mit 5 geschützten
  Leerzeichen davor und 2 nach ‚Ø‘, immer in einer Zeile: ‚1.440,00 €     (Ø  288,00 €)‘ · ‚35,5 km     (Ø  8,9 km)‘.
- **Gegangene Kilometer mit einer Nachkommastelle:** Eingabe 0,1 bis 99,9 mit Komma-Tastatur (Punkt wird Komma), beim Verlassen ‚6‘ → ‚6,0‘;
  Anzeige immer mit einer Stelle in Feld, Tabelle, Kachel, Statistik und Ausgabe. Das Feld steht bündig rechts, mit Fokus rückt die Zahl für
  das ⓧ nach links (wie beim Preis). Kachel am iPhone: links ‚🚶🏽‍♂️km‘, rechts nur der Wert.
- **Bezeichnungen normal (AppDesign APD-95, R-5.8):** ‚Preis‘ und alle anderen Feldbezeichnungen in normaler Schrift, ‚€‘ und ‚km‘ normal
  und in Textgröße (auch bei ‚Gesamtausgaben‘); Schritt- und Kasten-Überschriften bleiben halbfett.
- **Daten:** der Schalter wird abgeglichen und gesichert (Feldname ‚Preis der Quartiere erfassen‘); alte Backups laden ohne Änderung
  (Schalter aus, ganze Kilometer bleiben – 14 → ‚14,0‘).
- **Prüfungen:** `ablauf-preis-km` erweitert (RLB-111/H-1 bis H-8, RLB-111/M-1 bis M-6, APD-95/B-1 bis B-5) mit Gegenprobe APD-95/B-5; neue Regel R-5.8 in `hig` nach
  jedem Schritt aller Prüfungen.

Testfälle P-82 (Schritt für Schritt, Zusammenarbeit allgemein 3.2.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-82/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.42.0 · erstellt am … · AppDesign 4.44.0‘.

**P-82/1 – Schalter ‚Preis der Quartiere erfassen‘**
1. iPad quer; ein Reiselogbuch öffnen, ‚…‘ (Mehr) → ‚Einstellungen‘ tippen und ganz nach unten rollen.
2. Erwartet: unter ‚Quartierliste in der Ausgabe‘ der Schalter ‚Preis der Quartiere erfassen‘, ausgeschaltet.
3. Einen Tag mit eigenem Quartier öffnen (ohne ‚Quartier wie Vortag‘).
4. Erwartet: im Schritt Quartier kein Feld ‚Preis‘; in der Quartierliste keine Spalte ‚Preis‘, in der Statistik keine ‚Quartierkosten‘.
5. In den Einstellungen ‚Preis der Quartiere erfassen‘ einschalten, Häkchen tippen.
6. Erwartet: am ersten Tag eines Aufenthalts unter ‚Ort‘ das Feld ‚Preis‘ mit ‚€‘ daneben; ‚Preis‘ und ‚€‘ in normaler Schrift (nicht fett).

**P-82/2 – Preis in Klammern beim Quartier**
1. iPad quer; am ersten Tag eines Aufenthalts in ‚Preis‘ ‚1240‘ eingeben, Häkchen tippen.
2. Erwartet: in der Tabelle in der Spalte 😴💤 an diesem Tag ‚Hotel …, Ort (1.240,00 €)‘; an den Folgetagen mit ‚Quartier wie Vortag‘ ohne
   Klammer.
3. iPad hoch drehen (die Spalte wird schmaler).
4. Erwartet: bricht die Zeile um, steht ‚(1.240,00 €)‘ ganz in der neuen Zeile, nie getrennt.
5. Auf dem iPhone hoch dasselbe Reiselogbuch öffnen.
6. Erwartet: in der Kachel des Tages bei 😴💤 ebenfalls ‚(1.240,00 €)‘ hinter dem Quartier.

**P-82/3 – Gegangene Kilometer mit Komma**
1. iPhone hoch; in einem Reiselogbuch mit eingeschalteter Spalte ‚Gegangene Kilometer‘ einen Tag öffnen.
2. Ins Feld ‚Gegangene Kilometer‘ tippen.
3. Erwartet: die Zahlentastatur mit Komma; die Zahl steht rechts im Feld, mit dem ⓧ rückt sie etwas nach links.
4. ‚12,5‘ eingeben, dann ‚3‘ dazu tippen.
5. Erwartet: im Feld bleibt ‚12,5‘ (nur eine Stelle nach dem Komma).
6. Häkchen tippen.
7. Erwartet: in der Kachel des Tages die Zeile ‚🚶🏽‍♂️km‘ mit dem Wert ‚12,5‘ (ohne ‚km‘ dahinter); ein Tag mit ganzen Kilometern zeigt z. B.
   ‚14,0‘.

**P-82/4 – Kilometerfeld rechtsbündig (iPad)**
1. iPad quer; einen Tag mit Kilometern öffnen (z. B. ‚6,0‘), nicht ins Feld tippen.
2. Erwartet: ‚6,0‘ steht rechts im Feld, mit normalem Abstand zum rechten Rand.
3. Ins Feld tippen.
4. Erwartet: das ⓧ erscheint rechts im Feld, die Zahl rückt dafür nach links.
5. ‚99,9‘ eingeben.
6. Erwartet: ‚99,9‘ und das ⓧ passen ganz ins Feld. Mit x schließen ohne Speichern.

**P-82/5 – Statistik**
1. iPad quer; im Reiselogbuch aus P-82/2 und P-82/3 ganz nach unten zur Statistik rollen.
2. Erwartet: ‚Gegangene Kilometer:‘ z. B. ‚35,5 km     (Ø  8,9 km)‘ und ‚Quartierkosten:‘ z. B. ‚1.440,00 €     (Ø  288,00 €)‘ – jeweils in einer
   Zeile, nach ‚Ø‘ zwei Leerzeichen; keine Zeilen ‚Ø je Tag‘ und ‚Ø je Nacht‘.
3. Dasselbe auf dem iPhone hoch.
4. Erwartet: beide Zeilen wie in Schritt 2, jede in einer Zeile.

**P-82/6 – Ausgabe (PDF)**
1. iPad quer; share (Ausgabe) → ‚PDF‘ tippen.
2. Erwartet: in der Tabelle ‚(1.240,00 €)‘ hinter dem Quartier und die Kilometer mit einer Stelle (‚12,5‘, ‚14,0‘); in der Statistik
   ‚Gegangene Kilometer‘ und ‚Quartierkosten‘ mit dem Ø in Klammern, keine Zeilen ‚Ø je …‘.
3. Das Drucken-Menü schließen.

**P-82/7 – Bezeichnungen normal**
1. iPad quer; ‚…‘ (Mehr) → ‚Einstellungen‘ öffnen, dann einen Tag öffnen; zuletzt im Reiselogbuch ‚Gesamtausgaben‘ ansehen.
2. Erwartet: ‚Von‘ · ‚Bis‘, ‚Preis‘ und die Einheiten ‚€‘ und ‚km‘ in normaler Schrift; Kasten-Überschriften (z. B. ‚Reisezeitraum‘) und
   Schritt-Titel mit Nummer (z. B. ‚4 Gegangene Kilometer‘) halbfett; das ‚€‘ bei ‚Gesamtausgaben‘ so groß wie die Zahl im Feld.

## 3.41.0 – 30.10.2026

Reiselogbuch 3.41.0 · AppDesign 4.43.0 (Designrichtlinie allgemein 4.43.0) · Designrichtlinie Reiselogbuch 3.41.0 · Zusammenarbeit allgemein 3.2.0

**Suche im Mehr-Menü** (AppDesign APD-91), **Darstellung im Mehr-Menü der Seitenleiste** (RLB-108, AppDesign APD-92), **Preis beim
Quartier** (RLB-109) und **Spalte ‚Gegangene Kilometer‘** (RLB-110, AppDesign APD-93) – dein Ja vom 30.10.2026, Sitzung 0057; Testfall-Listen
AppDesign `arbeit/APD-91 Testfall-Liste.md` (APD-91/S-1 bis S-18) und `arbeit/APD-92 APD-93 RLB-108 RLB-109 RLB-110 Testfall-Liste.md`.

- **Suche:** die Lupe in den Kapseln entfällt. ‚Suchen‘ steht als erster Punkt im Mehr-Menü – in der Seitenleiste bzw. Startliste (Suche in
  allen Reiselogbüchern, nur wenn es welche gibt) und im Reiselogbuch –, darunter ein Strich. Rechts in der Suchzeile beendet der runde
  Knopf x ‚Suche beenden‘ die Suche (Filter und Markierung weg, ganz oben). Der Mehr-Knopf bleibt bei offener Suche normal. Mit
  Hardware-Tastatur öffnet ⌘F die Suche im offenen Reiselogbuch, ohne offenes Reiselogbuch (iPhone-Startliste, iPad hoch mit
  darübergelegter Seitenleiste) die Suche in allen; bei offener Suche setzt ⌘F nur den Cursor ins Feld, bei offenem Menü oder Fenster wirkt
  es nicht.
- **Darstellung:** ‚Darstellung ›‘ (Automatisch · Hell · Dunkel) steht nicht mehr im Mehr-Menü eines Reiselogbuchs, sondern im Mehr-Menü
  der Seitenleiste bzw. Startliste nach ‚Backup erstellen‘ und ‚Backup laden‘, mit Strich davor und danach – auch ohne Reiselogbuch.
- **Preis beim Quartier:** am ersten Tag eines Aufenthalts steht im Schritt Quartier unter ‚Ort‘ das Feld ‚Preis‘ (Gesamtpreis in Euro,
  € daneben, Tausenderpunkt beim Tippen, ‚,00‘ beim Verlassen); bei ‚Quartier wie Vortag‘ ist es ausgeblendet. Die Quartierliste hat die
  Spalte ‚Preis‘ nach ‚Nächte‘ (iPhone: hinter ‚N Nächte‘), die Statistik unter ‚Nächte‘ ‚Quartierkosten‘ und ‚Ø je Nacht‘ (nur
  Aufenthalte mit Preis) – auch in der Ausgabe.
- **Gegangene Kilometer:** neuer Schalter ‚Spalte 🚶🏽‍♂️km ‚Gegangene Kilometer‘‘ in den Einstellungen (Voreinstellung aus). Eingeschaltet:
  Schritt ‚Gegangene Kilometer‘ nach ‚Wie war was?‘ mit schmalem Feld (höchstens 99, nur Ziffern, ‚km‘ daneben; das ⓧ hat immer seinen
  Platz, die Zahl springt nicht), Spalte ‚🚶🏽‍♂️km‘ nach ‚Wie war was?‘ (nur die Zahl), am iPhone die Zeile ‚🚶🏽‍♂️ 14 km‘, in der Statistik
  ‚Gegangene Kilometer‘ und ‚Ø je Tag‘ (gerundet, nur Tage mit Kilometern). Ein Tag nur mit Kilometern zählt nicht als erfasst. Ausgabe:
  Spaltenanteile Verlauf 28 · Wie war was? 28 · km 8 · Essen 22 · Quartier 22.
- **Daten:** Preis und Kilometer werden abgeglichen und gesichert; alte Backups laden ohne Änderung (Spalte aus, Unbrauchbares fällt weg).
- **Prüfungen:** neu `ablauf-suche-menue` (APD-91/S-1 bis S-18, iPad quer und hoch, iPhone hoch und quer) und `ablauf-preis-km` (APD-92/D-1 bis D-6,
  RLB-109/Q-1 bis APD-135/Q-9, RLB-110/L-1 bis L-13, hell und dunkel); die Abläufe mit Suche und Darstellung öffnen sie über das Mehr-Menü. Gegenproben: ‚Suchen‘
  nicht zuerst, Lupe in der Kapsel, ⌘F aus, x ohne Wirkung (APD-91/S-17) bzw. ‚Darstellung‘ im Menü des Reiselogbuchs (APD-92/D-8) werden rot (einmal in
  dieser Sitzung in Chromium geprüft).

Testfälle P-81 (Schritt für Schritt, Zusammenarbeit allgemein 3.2.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-81/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.41.0 · erstellt am … · AppDesign 4.43.0‘.

**P-81/1 – iPad: Mehr-Menü der Seitenleiste**
1. iPad quer, hell; in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: in der Kapsel oben nur plus und ‚…‘ (keine Lupe); im Menü zuerst ‚Suchen‘ mit Lupe, darunter ein Strich, dann ‚Backup
   erstellen‘, ‚Backup laden‘, ein Strich, ‚Darstellung ›‘ mit dem Wert grau rechts, ein Strich, die grauen Zeilen.
3. ‚Suchen‘ antippen und ‚Sydney‘ (oder ein Wort aus deinen Reisen) tippen.
4. Erwartet: das Menü ist zu, unter dem Kopf die Suchzeile ‚In allen suchen‘ mit Cursor, rechts daneben ein runder Knopf x; nur
   Reiselogbücher mit Treffer, je Kachel ‚N Treffer‘.
5. Den runden Knopf x rechts tippen.
6. Erwartet: die Suchzeile ist zu, alle Reiselogbücher wieder da.

**P-81/2 – iPad: Suche im Reiselogbuch beenden**
1. iPad quer, dunkel; ein Reiselogbuch öffnen, oben rechts auf ‚…‘ (Mehr) tippen.
2. Erwartet: keine Lupe in der Kapsel; im Menü zuerst ‚Suchen‘, darunter ein Strich, dann ‚Alle Tage‘ … – keine ‚Darstellung‘ mehr.
3. ‚Suchen‘ antippen und ein Wort tippen, das vorkommt.
4. Erwartet: die Suchzeile mit ‚1 von N‘, ⌃ ⌄ und rechts dem runden x; der Mehr-Knopf ist normal (waagrechte Punkte, nicht blau).
5. Den runden x rechts tippen.
6. Erwartet: die Suchzeile ist zu, keine gelben Markierungen, alle Tage, die Tabelle steht ganz oben.

**P-81/3 – iPhone: Suche oben**
1. iPhone hoch, hell; in der Startliste auf ‚…‘ (Mehr) → ‚Suchen‘ tippen, ein Wort tippen.
2. Erwartet: die Suchzeile steht oben unter dem Kopf, springt beim Tippen nicht; Kacheln mit ‚N Treffer‘. Mit dem runden x schließen.
3. Ein Reiselogbuch öffnen, ‚…‘ (Mehr) → ‚Suchen‘, ein Wort tippen.
4. Erwartet: die Suchzeile oben unter dem Kopf, rechts das runde x; die Tastatur ist offen, nichts springt.
5. Das iPhone quer drehen.
6. Erwartet: Begriff und Treffer bleiben, die Suchzeile ist niedrig (wie der Kopf quer).

**P-81/4 – iPad mit Hardware-Tastatur: ⌘F**
1. iPad mit angeschlossener Tastatur, App vom Home-Bildschirm; ein Reiselogbuch offen, keine Suche offen.
2. ⌘F drücken.
3. Erwartet: die Suchzeile des Reiselogbuchs öffnet sich mit dem Cursor im Feld (kommt das Kürzel nicht an, bitte melden).
4. ‚ab‘ tippen, irgendwo in den Inhalt tippen, dann wieder ⌘F drücken.
5. Erwartet: der Cursor steht wieder im Suchfeld, ‚ab‘ bleibt stehen.
6. Den runden x tippen, ‚…‘ (Mehr) öffnen und ⌘F drücken.
7. Erwartet: nichts passiert, das Menü bleibt offen.

**P-81/5 – Darstellung im Mehr-Menü der Seitenleiste**
1. iPhone hoch: in der Startliste ‚…‘ (Mehr) → ‚Darstellung ›‘ → ‚Dunkel‘ tippen.
2. Erwartet: die App wird sofort dunkel; wieder ‚…‘ geöffnet steht bei ‚Darstellung‘ grau ‚Dunkel‘.
3. ‚Darstellung ›‘ → ‚Automatisch‘ tippen.
4. Erwartet: die App folgt wieder dem iPhone (hell bzw. dunkel wie eingestellt).
5. Auf dem iPad quer dasselbe in der Seitenleiste.
6. Erwartet: wie Schritt 2 und 4.

**P-81/6 – Preis beim Quartier**
1. iPad quer; den ersten Tag eines Aufenthalts öffnen (ein Tag mit eigenem Quartier, ohne ‚Quartier wie Vortag‘).
2. Erwartet: im Schritt Quartier unter ‚Ort‘ das Feld ‚Preis‘ mit € rechts daneben.
3. In ‚Preis‘ tippen, ‚1240‘ eingeben.
4. Erwartet: die Zahlentastatur mit Komma; im Feld ‚1.240‘ rechtsbündig.
5. In ein anderes Feld tippen.
6. Erwartet: ‚1.240,00‘.
7. Zum Folgetag (›) blättern, an dem ‚Quartier wie Vortag‘ gesetzt ist.
8. Erwartet: kein Feld ‚Preis‘. Häkchen oben rechts tippen.

**P-81/7 – iPhone: Gegangene Kilometer**
1. iPhone hoch; im Reiselogbuch ‚…‘ (Mehr) → ‚Einstellungen‘, ‚Spalte 🚶🏽‍♂️km ‚Gegangene Kilometer‘‘ einschalten, Häkchen tippen.
2. Einen Tag öffnen.
3. Erwartet: nach ‚Wie war was?‘ der Schritt ‚Gegangene Kilometer‘ mit schmalem Feld und ‚km‘ rechts daneben; die Schritte danach haben
   die nächste Nummer.
4. Ins Feld tippen, ‚123‘ eingeben.
5. Erwartet: die Zifferntastatur; im Feld ‚12‘ (höchstens zwei Ziffern), die Zahl steht rechtsbündig und springt nicht, wenn das ⓧ
   erscheint.
6. Häkchen tippen.
7. Erwartet: in der Kachel des Tages nach ‚Wie war was?‘ die Zeile ‚🚶🏽‍♂️ 12 km‘.

**P-81/8 – iPad: Quartierliste und Statistik**
1. iPad quer; im Reiselogbuch aus P-81/6 und P-81/7 nach unten rollen.
2. Erwartet: in der Tabelle die Spalte ‚🚶🏽‍♂️km‘ nach ‚Wie war was?‘ (nur Zahlen); in der Quartierliste die Spalte ‚Preis‘ nach
   ‚Nächte‘ mit ‚1.240,00 €‘; in der Statistik ‚Gegangene Kilometer‘ und ‚Ø je Tag‘ sowie unter ‚Nächte‘ ‚Quartierkosten‘ und ‚Ø je Nacht‘.
3. share (Ausgabe) → ‚PDF‘ tippen.
4. Erwartet: in der Vorschau die schmale Spalte ‚🚶🏽‍♂️km‘ (Kopf in einer Zeile), die Quartierliste mit ‚Preis‘, die Statistik mit den
   vier neuen Zeilen.
5. Das Drucken-Menü schließen; den Preis und die Spalte ‚Gegangene Kilometer‘ bei Bedarf wieder entfernen bzw. ausschalten.

## 3.40.0 – 30.10.2026

Reiselogbuch 3.40.0 · AppDesign 4.42.0 (Designrichtlinie allgemein 4.42.0) · Designrichtlinie Reiselogbuch 3.40.0 · Zusammenarbeit allgemein 3.2.0

**Mehr-Knopf zeigt, ob das Menü offen ist** (AppDesign APD-87), **Icon und Text bleiben zusammen** (AppDesign APD-90) und **Prüflauf
wackelt** (AppDesign APD-85 Teil 1) – dein Ja vom 30.10.2026, Sitzung 0056.

- **Mehr-Knopf:** solange ein Mehr-Menü offen ist (Seitenleiste bzw. Startliste, Reiselogbuch), ist der Knopf blau getönt und zeigt drei
  senkrechte Punkte; beim Schließen wieder drei waagrechte.
- **Reisemittel:** im Kopf eines Reiselogbuchs (iPad) und in der Ausgabe (Vorschau, HTML, PDF) bleiben Icon und Name jedes Reisemittels
  zusammen – die Zeile bricht nur nach dem Komma um (vorher z. B. zwischen 🚐 und ‚Wohnmobil‘). Am iPhone bleibt die Wischzeile.
- **Prüfungen:** `ablauf-markierung-menues` prüft den Mehr-Knopf (iPad quer und hoch, iPhone hoch und quer, ‚Bewegung reduzieren‘, mit
  Untermenü, Drehen mit offenem Menü); `ablauf-reisemittel-zeile` prüft Icon und Text (iPad quer und hoch, große Schrift, nach dem
  Drehen, Ausgabe, zu langer Eintrag). Der volle Prüflauf wiederholt rote Läufe am Ende einmal allein (‚wackelt‘).

Testfälle P-80 (Schritt für Schritt, Zusammenarbeit allgemein 3.2.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-80/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.40.0 · erstellt am … · AppDesign 4.42.0‘.

**P-80/1 – iPad: Mehr-Knopf der Seitenleiste**
1. iPad quer, hell; in der Seitenleiste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: das Menü ist offen, der Knopf ist blau getönt und zeigt drei senkrechte Punkte.
3. Neben das Menü tippen.
4. Erwartet: das Menü ist zu, der Knopf zeigt wieder drei waagrechte Punkte, nicht mehr blau.

**P-80/2 – iPad: Mehr-Knopf eines Reiselogbuchs mit Untermenü**
1. iPad quer, dunkel; ein Reiselogbuch öffnen, oben rechts auf ‚…‘ (Mehr) tippen.
2. Erwartet: blau getönt, drei senkrechte Punkte.
3. ‚Darstellung ›‘ antippen.
4. Erwartet: das Untermenü öffnet sich, der Knopf zeigt weiter drei senkrechte Punkte.
5. Neben die Menüs tippen.
6. Erwartet: beide Menüs zu, drei waagrechte Punkte.

**P-80/3 – iPhone: Mehr-Knopf der Startliste und eines Reiselogbuchs**
1. iPhone hoch, hell; in der Startliste oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: blau getönt, drei senkrechte Punkte; daneben tippen – wieder waagrecht.
3. Ein Reiselogbuch öffnen, oben rechts auf ‚…‘ (Mehr) tippen.
4. Erwartet: blau getönt, drei senkrechte Punkte; daneben tippen – wieder waagrecht.

**P-80/4 – iPad hoch: Reisemittel brechen nur nach dem Komma um**
1. iPad hoch, hell; in einem Reiselogbuch über ‚…‘ (Mehr) → ‚Einstellungen‘ alle Reisemittel auswählen und mit dem Häkchen sichern.
2. Erwartet: im Kopf in der Zeile ‚Reisemittel:‘ steht jedes Icon in derselben Zeile wie sein Name (z. B. ‚🚐 Wohnmobil‘ zusammen);
   eine neue Zeile beginnt nur nach einem Komma.
3. Das iPad quer drehen.
4. Erwartet: wie in Schritt 2.

**P-80/5 – Ausgabe: Reisemittel zusammen**
1. iPad hoch; im selben Reiselogbuch auf share (Ausgabe) → ‚PDF‘ tippen.
2. Erwartet: in der Vorschau des Drucken-Menüs stehen in ‚Reisemittel:‘ Icon und Name jedes Reisemittels zusammen; eine neue Zeile
   beginnt nur nach einem Komma.
3. Das Drucken-Menü schließen; danach in den Einstellungen die Reisemittel wieder wie vorher einstellen.

## 3.39.0 – 30.10.2026

Reiselogbuch 3.39.0 · AppDesign 4.41.0 (Designrichtlinie allgemein 4.41.0) · Designrichtlinie Reiselogbuch 3.39.0 · Zusammenarbeit allgemein 3.1.0

**ⓧ auch in mehrzeiligen Feldern** (AppDesign APD-81, deine Rückmeldung P-73/1, geklärt am 26. und 29.10.2026 mit der Messung am iPad) und
**Regeln nur mit Genehmigung** (AppDesign APD-89, Zusammenarbeit 3.1.0) – dein Ja vom 30.10.2026, Sitzung 0053; Testfall-Liste AppDesign
`arbeit/APD-81 Testfall-Liste.md` (APD-81/C1 bis C16).

- **Das graue ⓧ zum Leeren gibt es jetzt auch in den mehrzeiligen Feldern** – Verlauf, ‚Wie war was?‘, Essen und Trinken (Fenster ‚Tag‘)
  und Fazit. Es steht oben rechts auf Höhe der ersten Zeile, solange das Feld den Fokus hat und etwas drinsteht; der Text läuft in
  keiner Zeile darunter. Steht nur eine Zeile im Feld, leert es sofort; bei mehr als einer Zeile fragt zuerst die Sprechblase ‚Text
  löschen?‘ mit ‚Löschen‘ (rot) und ‚Abbrechen‘. Fokus und Tastatur bleiben.
- **Rückgängig nach dem ⓧ – in allen Feldern:** das ⓧ leert jetzt über den Bearbeiten-Befehl des Browsers (wie Auswählen und Löschen).
  Die Undo-Taste der iPad-Tastatur und drei Finger nach links holen den ganzen Text zurück – auch in den einzeiligen Feldern
  (Reisetitel, Reiseteilnehmer, Quartier, Ort, Gesamtausgaben), wo bisher nichts zurückkam (gemessen am 29.10.2026, APD-81/M-1 bis M-4).
- **Regeln (AppDesign 4.41.0):** R-5.6 gilt für ein- und mehrzeilige Felder, Designrichtlinie 13 (Safari: Leeren und Rückgängig) und 16
  (bewusste Abweichung: Apple hat in mehrzeiligen Feldern kein ⓧ); Zusammenarbeit 3.1.0 mit der neuen Pflicht 29 ‚Regeln nur mit
  Genehmigung‘.
- **Prüfungen:** `regeln-ablauf` prüft das ⓧ in Verlauf, ‚Wie war was?‘, Essen und Trinken und Fazit (iPad und iPhone, quer und hoch,
  hell und dunkel): Lage auf der ersten Zeile, auch wenn das Feld wächst, Sprechblase, Abbrechen, Löschen, Rückgängig (input
  `historyUndo`), in WebKit ‚nach dem Leeren getippt‘ mit einem Schritt; Datumsfelder ohne ⓧ.

Testfälle P-79 (Schritt für Schritt, Zusammenarbeit allgemein 3.1.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen. Die Undo-Taste ist die Taste mit dem gebogenen Pfeil links
oben auf der iPad-Bildschirmtastatur (in der Leiste über den Buchstaben).

**P-79/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.39.0 · erstellt am … · AppDesign 4.41.0‘.

**P-79/1 – iPad: eine Zeile leert sofort, Undo-Taste holt sie zurück**
1. iPad quer, hell; in einem Reiselogbuch einen Tag antippen (Fenster ‚Tag‘), ins Feld ‚Verlauf‘ tippen und eine Zeile schreiben,
   z. B. ‚Stadtrundgang‘.
2. Erwartet: oben rechts im Feld, auf Höhe der Zeile, ein graues ⓧ.
3. Das ⓧ antippen.
4. Erwartet: das Feld ist sofort leer, ohne Sprechblase; Cursor und Tastatur bleiben.
5. Auf der Tastatur die Undo-Taste antippen.
6. Erwartet: ‚Stadtrundgang‘ steht wieder im Feld.

**P-79/2 – iPad: mehrere Zeilen – Sprechblase, dann drei Finger**
1. iPad quer; im Fenster ‚Tag‘ ins Feld ‚Verlauf‘ drei Zeilen schreiben (nach jeder Zeile die Eingabetaste).
2. Erwartet: das ⓧ steht oben rechts auf Höhe der ersten Zeile; der Text läuft in keiner Zeile darunter.
3. Das ⓧ antippen.
4. Erwartet: Sprechblase ‚Text löschen?‘ am ⓧ mit ‚Löschen‘ (rot) und ‚Abbrechen‘; der Text ist noch da, die Tastatur bleibt offen.
5. ‚Abbrechen‘ antippen.
6. Erwartet: die Sprechblase ist weg, der Text unverändert, der Cursor im Feld.
7. Noch einmal das ⓧ antippen, dann ‚Löschen‘.
8. Erwartet: das Feld ist leer, Cursor und Tastatur bleiben.
9. Mit drei Fingern auf dem Feld nach links wischen.
10. Erwartet: alle drei Zeilen stehen wieder im Feld.

**P-79/3 – iPad: Reisetitel zurückholen**
1. iPad quer; im Mehr-Menü (‚…‘) des Reiselogbuchs ‚Einstellungen‘ antippen, ins Feld ‚Reisetitel‘ tippen.
2. Das ⓧ rechts im Feld antippen.
3. Erwartet: das Feld ist leer, Cursor und Tastatur bleiben.
4. Ohne das Feld zu verlassen die Undo-Taste der Tastatur antippen.
5. Erwartet: der Reisetitel steht wieder im Feld.
6. Das Fenster mit dem x (links oben) schließen, ‚Änderungen verwerfen‘ falls gefragt.

**P-79/4 – iPhone: Sprechblase über der Tastatur, Schütteln holt den Text zurück**
1. iPhone hoch; einen Tag antippen, ins Feld ‚Verlauf‘ drei Zeilen schreiben.
2. Das ⓧ oben rechts im Feld antippen.
3. Erwartet: die Sprechblase ‚Text löschen?‘ steht ganz auf dem Bildschirm, über der Tastatur; die Tastatur bleibt offen.
4. ‚Löschen‘ antippen.
5. Erwartet: das Feld ist leer.
6. Das iPhone schütteln.
7. Erwartet: iOS fragt ‚Widerrufen: Löschen‘ bzw. ‚Eingabe widerrufen‘; ‚Widerrufen‘ antippen – alle drei Zeilen stehen wieder im Feld
   (am Gerät nicht gemessen – zeigt erst das iPhone).

**P-79/5 – kein Aufblitzen beim Leeren**
1. iPad quer; im Fenster ‚Tag‘ ins Feld ‚Wie war was?‘ eine Zeile schreiben.
2. Das ⓧ antippen und dabei auf das Feld schauen.
3. Erwartet: das Feld wird leer, ohne dass vorher der Text blau ausgewählt aufblitzt; keine Lupe, kein Bearbeiten-Menü (‚Ausschneiden‘,
   ‚Kopieren‘ …).

## 3.38.0 – 29.10.2026

Reiselogbuch 3.38.0 · AppDesign 4.40.0 (Designrichtlinie allgemein 4.40.0) · Designrichtlinie Reiselogbuch 3.38.0 · Zusammenarbeit allgemein 3.0.0

**Reisemittel laufen weich aus** (AppDesign APD-86, deine Rückmeldung vom 29.10.2026) und **‚Messung starten‘ versteckt** (AppDesign
APD-77) – dein Ja vom 29.10.2026, Sitzung 0052; Testfall-Listen AppDesign `arbeit/APD-86 Testfall-Liste.md` und `arbeit/APD-77 Testfall-Liste.md` 1–2.

- **iPhone: die Zeile ‚Reisemittel‘ im Kopf eines Reiselogbuchs zeigt, wo es weitergeht.** Bisher lief sie am rechten Rand hart ab
  (abgeschnitten mitten im Wort). Jetzt läuft sie dort weich aus, mit einem kleinen grauen Pfeil ›; beim Wischen erscheint links ‹, am
  Ende verschwindet ›, genau wie in der Auswahl-Kapsel beim Bearbeiten. Passt alles (ein Reisemittel, iPhone quer, iPad, große Schrift),
  gibt es weder Verlauf noch Pfeil. Allgemeine Regel R-5.4 (AppDesign 4.40.0): jeder seitlich wischbare Bereich zeigt das.
  Warum die Prüfung es übersah: R-5.4 und ihre Prüfung galten nur der Auswahl-Kapsel; `ablauf-navigation` wischt die Zeile zwar, prüfte
  dort aber nicht, ob man sieht, dass es weitergeht. Neu: `ablauf-reisemittel-zeile` (dein Ablauf, rot gegen 3.37.0) und in `hig.mjs` nach
  jedem Schritt jeder Prüfung: kein seitlich wischbarer Bereich ohne Verlauf und Pfeil.
- **‚Messung starten‘ steht nicht mehr ständig im Mehr-Menü** (Reiselogbücher bzw. Startliste) – der Messmodus ist ein Werkzeug für Claude.
  Er erscheint erst, wenn du im selben Menü lange auf die graue Zeile ‚Reiselogbuch · Version …‘ drückst; das Menü bleibt dabei offen.
  Die Freischaltung gilt bis zum Neustart der App. Eine laufende oder noch nicht geteilte Messung (‚Messung beenden und teilen‘) steht
  immer da. Allgemeine Regel R-1.6 (AppDesign 4.40.0).
- **Prüfungen:** `ablauf-reisemittel-zeile` neu im vollen Lauf; `ablauf-messung` und `checkMessung` (AppDesign) mit dem Freischalten
  (kurz tippen, dabei wegziehen, lang drücken, neu laden, laufende Messung); `ablauf-gesamt` erwartet das Menü ohne ‚Messung starten‘;
  `ablauf-navigation` wischt die neue Wischzeile `#reisemittel`.

Testfälle P-78 (Schritt für Schritt, Zusammenarbeit allgemein 3.0.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-78/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.38.0 · erstellt am … · AppDesign 4.40.0‘.

**P-78/1 – iPhone hoch: Reisemittel laufen weich aus**
1. iPhone hoch, hell; ein Reiselogbuch mit mehreren Reisemitteln öffnen (die Zeile ‚Reisemittel:‘ passt nicht ganz in die Breite).
2. Erwartet: die Zeile läuft rechts weich aus, darin ein kleiner grauer Pfeil ›; links kein Pfeil.
3. Die Zeile nach links wischen, bis sie in der Mitte steht.
4. Erwartet: links und rechts weicher Verlauf mit Pfeil ‹ bzw. ›.
5. Bis ans Ende wischen.
6. Erwartet: rechts kein Verlauf und kein Pfeil mehr, links ‹.

**P-78/2 – Reisemittel, wenn alles passt**
1. Dasselbe Reiselogbuch am iPhone quer und am iPad ansehen, dazu am iPhone hoch eines mit nur einem Reisemittel.
2. Erwartet: die Reisemittel stehen ganz da (am iPad bei Bedarf in mehreren Zeilen); weder Verlauf noch Pfeil.

**P-78/3 – ‚Messung starten‘ erst nach langem Drücken**
1. iPhone hoch: in der Startliste oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: ‚Backup erstellen‘, ‚Backup laden‘ und unten grau die Versionszeile – kein ‚Messung starten‘.
3. Kurz auf die graue Zeile ‚Reiselogbuch · Version 3.38.0 …‘ tippen.
4. Erwartet: nichts passiert, das Menü bleibt offen.
5. Lange (etwa eine halbe Sekunde) auf dieselbe Zeile drücken, ohne den Finger zu bewegen.
6. Erwartet: das Menü bleibt offen, über dem Strich erscheint ‚Messung starten‘ (grau ‚Für Claude: Bewegungen aufzeichnen‘); keine
   Textauswahl, keine Lupe, kein Safari-Menü.
7. Daneben tippen, dann noch einmal auf ‚…‘ tippen.
8. Erwartet: ‚Messung starten‘ steht weiter da.

**P-78/4 – nach dem Neustart wieder versteckt**
1. Die App ganz schließen und neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) auf ‚…‘ (Mehr) tippen.
3. Erwartet: kein ‚Messung starten‘ – erst wieder nach langem Drücken auf die Versionszeile (auch am iPad).

## 3.37.0 – 26.10.2026

Reiselogbuch 3.37.0 · AppDesign 4.39.0 (Designrichtlinie allgemein 4.39.0) · Designrichtlinie Reiselogbuch 3.37.0 · Zusammenarbeit allgemein 3.0.0

**Fensterbreite bleibt stehen** (AppDesign APD-83, Korrektur aus P-76/4) und **Regelwerk mit Regelwächter** (AppDesign APD-84,
Zusammenarbeit 3.0.0) – dein Ja vom 26.10.2026; Testfall-Liste AppDesign `arbeit/APD-84 APD-83 Testfall-Liste.md`.

- **iPad: ein offenes Fenster wird beim Tippen nicht mehr breiter.** Bisher erschien in ‚Neues Reiselogbuch‘ mit dem ersten Buchstaben
  im Reisetitel der Hinweis ‚Wähle einen Zeitraum, der sich nicht mit … überschneidet.‘, und das Fenster wurde so breit wie dieser Satz
  (876 → 968 px, 46 px nach links). Jetzt bricht der Hinweis in der vorhandenen Breite um; Breite und Lage bleiben in allen Fenstern
  (Neues Reiselogbuch, Einstellungen, Erfassen, Fazit). Allgemeine Regel R-4.6 (AppDesign 4.39.0).
- **RLB-107:** die Prüfung `ablauf-fenster-breite` (dein Ablauf aus P-76/4 Buchstabe für Buchstabe, iPad quer und hoch, hell und dunkel,
  dazu Einstellungen, Erfassen und Fazit) läuft jetzt im vollen Lauf mit – rot gegen 3.36.0, grün mit 3.37.0. Warum die Prüfung es übersah:
  keine verglich die Fensterbreite vor und nach einer Eingabe, keine hatte eine überschneidende Reise mit langem Titel. Neu prüft auch
  `ablauf-blatt` am iPad nach jeder Eingabe Breite und Lage (AppDesign `checkSheet` APD-72/D-21, iPad hoch mit ‚Neues Reiselogbuch‘).
- **Regelwerk (APD-84):** `CLAUDE.md` 3.8.0 – zu Beginn die ganze Zusammenarbeit; dort steht oben der Kasten ‚Immer‘ und ‚Jede Antwort‘,
  den ein **Regelwächter** prüft (Hooks: Uhrzeitzeile liefern, Auswahlfenster vor dem Zeigen prüfen, Antwort am Ende prüfen). Einrichten
  einmal über das Setup-Skript der Umgebung (P-77/2). In der App ändert sich dadurch nichts.

Testfälle P-77 (Schritt für Schritt, Zusammenarbeit allgemein 3.0.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-77/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.37.0 · erstellt am … · AppDesign 4.39.0‘.

**P-77/1 – iPad quer: ‚Neues Reiselogbuch‘ bleibt beim Tippen gleich breit (P-76/4 Schritt 3)**
1. iPad quer, hell; eine Reise läuft gerade oder beginnt in den nächsten zwei Wochen (wie bei P-76/4).
2. In der Seitenleiste ‚Reiselogbücher‘ oben auf plus tippen.
3. Erwartet: das Fenster ‚Neues Reiselogbuch‘ gleitet von unten in die Mitte.
4. In ‚Reisetitel‘ tippen und langsam ‚Test‘ schreiben.
5. Erwartet: mit dem ersten Buchstaben erscheint rot ‚Wähle einen Zeitraum, der sich nicht mit ‚…‘ (…) überschneidet.‘ und bricht
   in mehrere Zeilen um; das Fenster bleibt genau so breit und an derselben Stelle wie vor dem Tippen – es wächst nicht nach links
   oder rechts.
6. Oben links auf x tippen, dann ‚Änderungen verwerfen‘.
7. Erwartet: das Fenster gleitet unten hinaus; kein neues Reiselogbuch ‚Test‘.

**P-77/2 – Regelwächter einrichten (einmal, in der Claude-App)**
1. In der Claude-App (Code) die Umgebung dieser Sitzungen öffnen: Umgebungsmenü in der Titelleiste → Bearbeiten → Setup-Skript.
2. Den Text, den Claude im Chat zu dieser Version gibt (Ausgabe von `node werkzeug/regelwaechter.mjs setup` in AppDesign), ans Ende des
   Setup-Skripts einfügen und speichern.
3. Erwartet: die Umgebung speichert ohne Fehlermeldung; in der nächsten Sitzung beginnt Claudes erste Antwort mit der Uhrzeitzeile.

**P-77/3 – Regelwächter in der nächsten Sitzung (Reiselogbuch 0052)**
1. In der neuen Sitzung nach dem Lagebild im Chat schreiben: ‚Test Regelwächter: antworte ohne Auswahlfenster.‘
2. Erwartet: Claude versucht es; der Regelwächter lässt die Antwort nicht enden – Claude schreibt eine neue Ausgabe mit
   ‚Regelwächter … APD-84/W-4‘ (oder nennt den Regelbruch) und zeigt danach doch ein Auswahlfenster mit ‚(Empfohlen)‘ und ‚Ich schreibe im
   Chat‘; ganz am Ende steht die Zeitzeile.

## 3.36.0 – 26.10.2026

Reiselogbuch 3.36.0 · AppDesign 4.38.0 (Designrichtlinie allgemein 4.38.0) · Designrichtlinie Reiselogbuch 3.36.0 · Zusammenarbeit allgemein 2.20.0

**iPad: Fenster nach unten ziehen** (AppDesign APD-72, Variante B) und **Prüfung `ablauf-tastatur-still` im vollen Lauf** (RLB-103) –
dein Ja vom 26.10.2026; Testfall-Listen AppDesign `arbeit/APD-72 Testfall-Liste.md` und `arbeit/APD-77 Testfall-Liste.md` 3–4.

- **iPad: jedes Fenster außer Meldungen lässt sich nach unten wegziehen** wie ein Formblatt in iPadOS (Tageserfassung, Einstellungen,
  Neues Reiselogbuch, Fazit, Vorschau): es bleibt in der Mitte, gleitet beim Öffnen und Schließen (x, Häkchen, Escape) von unten; am
  Kopf immer, im Inhalt, wenn er ganz oben steht, auch kurz gewischt; nur das Fenster fährt mit, die Abdunkelung wird heller, die
  Seite bleibt. Mit Änderungen zieht es sich zäh, federt zurück und fragt am x; bei offener Tastatur schließt der Zug zuerst die
  Tastatur. Antippen der Abdunkelung schließt am iPad weiter nicht. Am iPhone bleibt alles wie bisher.
- **RLB-103:** `ablauf-tastatur-still` brach beim Nachspielen der neueren Messungen ab (das Beenden der Messung im Menü wurde
  nachgespielt) und stand nicht in `tests/alle.mjs`. Jetzt erkennt das Nachspielen das Ende selbst (AppDesign `abspielen.mjs`), die
  Messung vom 26.10.2026 (iPhone quer, Tag, ‚Ort‘, ‚Quartier‘, Tastatur zu) liegt in AppDesign `tests/messungen/`, das Safari-Modell ist
  danach ausgerichtet (am Gerät springt nichts – die 17 Fehler der Prüfung waren eine Abweichung des Modells), und die Prüfung läuft
  im vollen Lauf mit. Feste Zeitgrenzen nur noch für die Messung vom 19.10. (endet vorher).
- **Prüfungen:** `ablauf-blatt` am iPad in allen Fenstern bzw. Lagen (quer: Erfassen, Vorschau; hoch: Einstellungen, Erfassen; dunkel;
  ‚Bewegung reduzieren‘), Häkchen im Erfassen; `ablauf-abspielen` mit der neuen Messung und der Selbstprüfung der Ende-Erkennung. `ablauf-abgleich`
  wartet nach dem Öffnen des Abgleichberichts am iPhone, bis das Blatt ruht: WebKit hielt das Hereingleiten gelegentlich an seinem Anfang
  fest, der Klick auf ‚PDF‘ traf dann das Formular (2 von 8 Läufen schon mit AppDesign 4.37.0, im vierten vollen Lauf rot; danach 0 von 12).

Testfälle P-76 (Schritt für Schritt, Zusammenarbeit allgemein 2.20.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**, zuerst die App ganz schließen und neu öffnen.

**P-76/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.36.0 · erstellt am … · AppDesign 4.38.0‘.

**P-76/1 – iPad quer: Fenster gleitet herein und folgt dem Finger**
1. iPad quer, hell, ein Reiselogbuch geöffnet.
2. Einen Tag antippen.
3. Erwartet: das Fenster des Tages gleitet von unten in die Mitte, die Seite dahinter bleibt stehen und wird abgedunkelt.
4. Am Titel des Fensters ein Stück (etwa 3 cm) nach unten ziehen, festhalten, dann langsam loslassen.
5. Erwartet: nur das Fenster fährt mit dem Finger, die Abdunkelung wird dabei heller, die Seite bewegt sich nicht; beim Loslassen
   federt das Fenster zurück in die Mitte.

**P-76/2 – iPad quer: weit nach unten ziehen schließt**
1. iPad quer, einen Tag öffnen.
2. Am Titel des Fensters weit nach unten ziehen (über die halbe Höhe) und loslassen.
3. Erwartet: das Fenster gleitet unten hinaus, die Abdunkelung verschwindet, der Tag steht an derselben Stelle wie vorher.

**P-76/3 – iPad hoch: im Inhalt wischen**
1. iPad hoch, einen Tag öffnen (der Inhalt steht ganz oben).
2. Im Inhalt des Fensters kurz und schnell nach unten wischen.
3. Erwartet: das Fenster gleitet unten hinaus und ist geschlossen.
4. Den Tag wieder öffnen, den Inhalt ein Stück nach oben rollen (der Kasten ‚Verlauf‘ rückt nach oben), dann im Inhalt nach unten wischen.
5. Erwartet: der Inhalt rollt zurück, das Fenster bleibt stehen und offen.

**P-76/4 – iPad: mit Änderung und Tastatur**
1. iPad quer, in der Seitenleiste ‚Reiselogbücher‘ oben auf plus tippen.
2. Erwartet: das Fenster ‚Neues Reiselogbuch‘ gleitet von unten herein.
3. In ‚Reisetitel‘ tippen und ‚Test‘ schreiben (die Tastatur ist offen).
4. Am Titel des Fensters nach unten ziehen und loslassen.
5. Erwartet: die Tastatur schließt sich, das Fenster folgt nur zäh, federt zurück, und am x erscheint die Sprechblase mit ‚Änderungen
   verwerfen‘ und ‚Weiter bearbeiten‘.
6. ‚Änderungen verwerfen‘ antippen.
7. Erwartet: das Fenster gleitet unten hinaus; in der Seitenleiste steht kein neues Reiselogbuch ‚Test‘.

**P-76/5 – iPad: x, Häkchen und Abdunkelung**
1. iPad quer, einen Tag öffnen, nichts ändern, x antippen.
2. Erwartet: das Fenster gleitet nach unten hinaus.
3. Den Tag wieder öffnen, das Häkchen antippen.
4. Erwartet: das Fenster gleitet nach unten hinaus.
5. Den Tag wieder öffnen und neben das Fenster auf die Abdunkelung tippen.
6. Erwartet: nichts geschieht – das Fenster bleibt offen in der Mitte.

**P-76/6 – iPhone hoch: unverändert**
1. iPhone hoch, ein Reiselogbuch öffnen, einen Tag antippen.
2. Erwartet: wie bisher – das Blatt gleitet von unten bis knapp unter die Statusleiste, die Seite dahinter weicht verkleinert zurück.
3. Am Kopf des Blatts weit nach unten ziehen und loslassen.
4. Erwartet: das Blatt gleitet hinaus, die Seite kommt wieder groß nach vorn.

## 3.35.0 – 25.10.2026

Reiselogbuch 3.35.0 · AppDesign 4.37.0 (Designrichtlinie allgemein 4.37.0) · Designrichtlinie Reiselogbuch 3.35.0 · Zusammenarbeit allgemein 2.20.0

**Textgröße folgt dem Gerät** (RLB-101, AppDesign APD-43 Teil 2, dein Ja vom 25.10.2026; Testfall-Liste AppDesign
`arbeit/APD-43 Teil 2 Testfall-Liste.md`, Muster A).

- **Die Schrift folgt der Einstellung ‚Textgröße‘** von iPhone und iPad – von der kleinsten Stufe bis zur größten Bedienungshilfe-Stufe
  (AX5, 53 pt), sofort beim Umstellen, auch über das Kontrollzentrum bei offener App. Alle Textarten wachsen nach Apples Tabelle
  (Überschriften langsamer als Text); bei Standard sieht alles aus wie bisher. Auf dem Mac bleibt es bei 17 px.
- **Leisten wachsen nur bis XXXL** (Kopfzeile, Suchzeile, Fensterkopf, untere Leiste, Backup-Kachel, Kapsel ‚Nach oben / Ans
  Ende‘): Text bis 23 pt, Knöpfe bis 60 px; iPhone quer gar nicht. Titel in Leisten bleiben einzeilig mit ….
- **Bei großer Schrift untereinander:** ab AX1 (iPhone hoch schon ab XXL) Datum der Kachel unter dem Titel, Wert im Menü unter dem
  Text, Bezeichnung im Kasten über dem Wert, Reisedaten und Statistik untereinander, Wetter unter dem Datum, Knöpfe im Kasten-Kopf
  unter dem Titel; Menüs und Sprechblasen werden breiter, Knöpfe in Sprechblasen stehen untereinander.
- **iPad ab AX1: die Tage als Kästen** wie am iPhone (statt der Tabelle), die Quartierliste als Liste – schon vorher, wenn die
  Tabelle bei großer Schrift nicht in ihren Platz passt (z. B. XXXL mit fester Seitenleiste); beim Wechsel bleibt derselbe Tag oben.
  Bei großer Schrift dürfen die Zeichen vor einer Zeile (🕛☕📍) umbrechen, die Reisemittel stehen umbrochen statt seitlich wischbar;
  ein einzelnes langes Wort (‚Reiseteilnehmer:‘, ‚Gesamtausgaben‘) bricht im Wort um, statt den Inhalt breiter als den Bildschirm zu
  machen (sonst ging das Zurückwischen vom Rand nicht). Ist eine Kachel der Startliste höher als der Platz, rückt die Liste nur, wenn
  ihr Anfang nicht zu sehen ist.
- **Betragsfeld** so breit wie ‚4.850,00 €‘ in der aktuellen Schrift (statt fest 130 px); **Wetter am iPhone** 40 px breit nur bei
  Standard – größer wachsen die Knöpfe, passt es nicht, wischt die Kapsel seitlich. Smileys, Häkchen und Icons wachsen mit.
- **Ausgabe (HTML/PDF) und Vorschau** bleiben unverändert.
- **Prüfungen:** neu `text-regeln.mjs` (in allen vier Ansichten Wechsel Standard → AX5 → Standard: Apples Werte je Textstil, Leisten,
  keine Tabelle bei AX, Bezeichnung über dem Wert, Ausgabe unverändert, letzter Eintrag erreichbar, oberster Tag und offenes
  Fenster bleiben) – zugleich Ziel der Gegenprobe `--gegenprobe text` (7 eingeschleuste Fehler, jeder mit genau seiner Meldung rot);
  `hig` zusätzlich in den Textgrößen 14, 23, 33 und 53 px, die Abläufe mit Bewegung zusätzlich bei 53 px (`PRUEF_TEXT`). Die
  WebKit-Prüfung fand beim Bau, dass beim Wechsel der oberste Tag wegsprang (Safari hält die Rollposition nicht selbst) – behoben.
  hig öffnet seine Seiten selbst und bekommt die Textgröße jetzt über `textSeite` (AppDesign); auf den Kopf eines Kastens wird getippt,
  weil bei großer Schrift in seiner Mitte der Maps-Link liegen kann; die Abläufe Navigation, iPhone und Seitenleiste kennen hohe
  Kästen und Kacheln, breite Menüs und die umbrochenen Reisemittel. Gefunden und behoben: am iPad hoch wurde die Backup-Kachel
  gemessen, solange die Seitenleiste verborgen war – der letzte Eintrag lag dann bei großer Schrift dahinter.
  Zeitgrenze je Prüfung im vollen Lauf 600 s statt 300 (`ablauf-blatt` braucht allein 288 s).

Testfälle P-75 (Schritt für Schritt, Zusammenarbeit allgemein 2.20.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**. Die Textgröße stellst du am schnellsten über das Kontrollzentrum ein: einmalig Einstellungen →
Kontrollzentrum → ‚Textgröße‘ hinzufügen; danach vom oberen rechten Rand nach unten wischen, ‚Textgröße‘ (aA) antippen, den Regler
schieben (die Stufen über ‚Größer‘ hinaus gibt es unter Einstellungen → Bedienungshilfen → Anzeige & Textgröße → Größerer Text).

**P-75/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.35.0 · erstellt am … · AppDesign 4.37.0‘.

**P-75/1 – Standard sieht aus wie bisher**
1. iPhone hoch und iPad quer, Textgröße in der Mitte (Standard, 4. Stufe von 7 im Kontrollzentrum), ‚Größerer Text‘ aus.
2. Eine Reise öffnen, ein Tag-Fenster öffnen und wieder schließen, das Mehr-Menü öffnen.
3. Erwartet: alles sieht aus wie in 3.34.0 – gleiche Schriftgrößen, Leisten, Kacheln, Tabelle bzw. Kästen.

**P-75/2 – iPhone hoch: große Schrift bis AX5**
1. iPhone hoch, eine Reise offen.
2. Textgröße nacheinander auf die größte normale Stufe (XXXL) und dann mit ‚Größerer Text‘ auf die zweite und die größte Stufe stellen,
   jeweils die Reise, ein Tag-Fenster und das Mehr-Menü ansehen.
3. Erwartet: der Text wächst mit, die Leisten oben und unten wachsen nur bis XXXL; nichts ist abgeschnitten oder überlappt; in den
   Kästen steht die Bezeichnung über dem Wert, das Wetter unter dem Datum; das Menü ist breiter und rollt, wenn es zu hoch ist.

**P-75/3 – iPad: Tage ab AX1 als Kästen**
1. iPad quer, eine Reise offen, etwas nach unten rollen, sodass oben z. B. der 5. Tag steht.
2. Über das Kontrollzentrum ‚Größerer Text‘ auf die erste Bedienungshilfe-Stufe (AX1) stellen, zurück in die App; danach wieder auf
   Standard.
3. Erwartet: bei AX1 stehen die Tage als Kästen wie am iPhone (statt der Tabelle), oben steht weiter derselbe Tag; bei Standard wieder
   die Tabelle, derselbe Tag oben.

**P-75/4 – Wechsel bei offenem Fenster**
1. iPhone hoch, ein Tag-Fenster offen, im Feld ‚Verlauf‘ ein paar Zeichen tippen.
2. Über das Kontrollzentrum die Textgröße zwei Stufen größer stellen, zurück in die App.
3. Erwartet: das Fenster ist weiter offen, der getippte Text ist da, die Schrift ist sofort größer (ohne Neuladen).

**P-75/5 – Kleinste Stufe und Notiz bei AX5**
1. iPhone hoch, Textgröße ganz klein (xS); ein Tag-Fenster öffnen und ins Feld ‚Verlauf‘ tippen.
2. Danach Textgröße auf die größte Stufe (AX5), wieder ins Feld ‚Verlauf‘ tippen und ein paar Zeilen schreiben.
3. Erwartet: bei xS ist der Text kleiner, beim Antippen vergrößert Safari die Ansicht nicht; bei AX5 steht das Feld beim Tippen über
   der Tastatur und wächst mit, nichts ist abgeschnitten.

**P-75/6 – Einstellung nur für Safari**
1. Textgröße allgemein auf Standard; Einstellungen → Bedienungshilfen → Einstellungen pro App → Safari hinzufügen → Größerer Text
   auf eine große Stufe.
2. Die App vom Home-Bildschirm öffnen.
3. Erwartet: kurz melden, ob die App die große Schrift zeigt (wirkt die Einstellung für Safari auch auf die Web-App?) – beides ist ok,
   es geht nur um die Auskunft; danach die Einstellung pro App wieder entfernen.

**P-75/7 – Mac (nur, wenn du einen hast)**
1. Die Seite auf dem Mac in Safari öffnen.
2. Eine Reise öffnen.
3. Erwartet: Schrift in der gewohnten Größe (17 px wie bisher), nicht kleiner.

## 3.34.0 – 25.10.2026

Reiselogbuch 3.34.0 · AppDesign 4.36.0 (Designrichtlinie allgemein 4.36.0) · Designrichtlinie Reiselogbuch 3.34.0 · Zusammenarbeit allgemein 2.20.0

**Nummernschema** (AppDesign APD-78 mit APD-79, dein Ja vom 25.10.2026; Testfall-Liste AppDesign `arbeit/APD-78 Testfall-Liste.md`).
In der App ändert sich nur die Versionszeile.

- **Themen heißen RLB-n** (z. B. RLB-101), die AppDesign-Themen APD-n; die Erledigt-Tabelle hat keine eigene
  Nummer mehr (Spalte ‚Nr.‘ = Thema, Usertest oder Version); frühe Punkte der Versionen 2.1.x stehen als ‚RLB 2.1.3/F-8‘.
- **Begriffe:** Usertest P-n, Testfälle P-n (die Liste hier im CHANGELOG), Testfall-Liste – in Backlog,
  CHANGELOG, PROMPT.md, CLAUDE.md, Richtlinie und in den Kommentaren und Meldungen der Prüfungen; lokale Nummern mit Elternnummer
  (z. B. `start-regeln.mjs` RLB-84/F-1, `ablauf-tastatur-still.mjs` APD-36/T-8).
- **Fassung 4.36.0:** die Prüfungen kommen aus der neuen Fassung; die Doku-Prüfung prüft jetzt auch das Nummernschema
  (`checkSchema`, Gegenprobe `node tests/alle.mjs --gegenprobe schema`).

Testfälle P-74 (Schritt für Schritt, Zusammenarbeit allgemein 2.20.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**. Der Rest ist auf GitHub nachzusehen.

**P-74/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.34.0 · erstellt am … · AppDesign 4.36.0‘.

**P-74/1 – Backlog AppDesign mit den neuen Nummern**
1. https://github.com/g811141a/AppDesign/blob/main/BACKLOG.md öffnen (iPad oder iPhone, Safari).
2. Die Tabellen ‚1. Auf iPad und iPhone prüfen‘, ‚2. Weitere Themen‘ und ‚Erledigt‘ ansehen.
3. Erwartet: alle Themen heißen APD-n (z. B. APD-43, APD-80), unter ‚1.‘ steht der Usertest P-74, die Erledigt-Zeilen beginnen mit
   dem Thema, dem Usertest oder der Version (z. B. ‚APD-78, APD-79‘, ‚P-73‘, ‚APD 4.0.0‘) – keine E-Nummer mehr.

**P-74/2 – Tabelle ‚Nummern und Präfixe‘**
1. https://github.com/g811141a/AppDesign/blob/main/README%20-%20Zusammenarbeit%20allgemein.md öffnen.
2. Zu 2.4 ‚Backlog‘ rollen, darunter ‚Nummern und Präfixe‘ lesen.
3. Erwartet: jede Zeile der Tabelle (APD-, RLB-, RLI-, P-, R-, G-, I-, K-) und jeder Punkt darunter ist verständlich; wo nicht,
   kurz die Zeile nennen.

**P-74/3 – Uhrzeitzeile in der ersten Zeile**
1. In der nächsten Sitzung (oder in diesem Chat) eine Antwort von Claude ansehen.
2. Erwartet: die erste Zeile ist klein ‚Aktuelle Uhrzeit: hh:mm     (Zeitabstand zu vorher: hh:mm)‘ in deutscher Zeit, bei der
   ersten Antwort einer Sitzung ‚(Zeitabstand zu vorher: –)‘.

## 3.33.0 – 25.10.2026

Reiselogbuch 3.33.0 · AppDesign 4.35.0 (Designrichtlinie allgemein 4.35.0) · Designrichtlinie Reiselogbuch 3.33.0 · Zusammenarbeit allgemein 2.19.0

**Barrierefreiheit Teil 1 mit Fokus-Rahmen** (RLB-100, AppDesign APD-43 Teil 1, dein Ja vom 24.10.2026; Testfall-Liste AppDesign
`arbeit/APD-43 Teil 1 Testfall-Liste.md`).

- **Kein blauer Rahmen mehr in Textfeldern:** Safari zeichnete um jedes angetippte Textfeld eine blaue Umrandung – jetzt zeigt nur
  der Cursor, wo du tippst (wie in Kontakte und Kalender). Einen Ring gibt es nur noch, wenn du mit einer Hardware-Tastatur
  bedienst – an Knöpfen, nie in Feldern.
- **Hardware-Tastatur am iPad:** in Menüs und Untermenüs ↑ ↓ (mit Umlauf), → bzw. ←, Eingabe wählt, Esc bzw. ⌘. schließt; in der
  Sprechblase ist Eingabe immer der sichere Weg (‚Weiter bearbeiten‘ bzw. die blaue Aktion), nie das Rote; Esc bzw. ⌘. schließt ein
  Fenster wie das x; Tab bleibt im Fenster.
- **VoiceOver:** alle Knöpfe, Felder und Menüs sind benannt (‚Mehr, öffnet Menü‘, ‚Hell, ausgewählt‘), Fenster mit Titel; der Fokus
  geht in Menü, Sprechblase und Fenster und danach zurück. Angesagt werden die Treffer der Suche (‚3 Treffer‘, ‚Treffer 2 von 3‘,
  ‚Keine Treffer‘), der Filter der Seitenleiste (‚1 von 2 Reiselogbüchern‘), Fehlermeldungen und offline/online – ‚Automatisch
  gespeichert‘ nicht. Feld ‚Gesamtausgaben‘ hat jetzt einen Namen.
- **Fehlermeldungen im Fenster ‚Einstellungen‘ bzw. ‚Neues Reiselogbuch‘:** über den neuen Baustein `feldFehler` (rot, hörbar); beim
  Häkchen rollt der erste Fehler in die Mitte und das Feld hat den Fokus (fehlt nur das Reisemittel: sein erster Knopf).
- **‚Kontrast erhöhen‘ (iOS-Einstellung):** dunkleres Blau, Rot, Grün und Grau, sichtbare Linien und Haarlinien – hell und dunkel,
  sofort beim Umschalten; die Ausgabe (Vorschau, HTML, PDF) bleibt unverändert.
- **‚Bewegung reduzieren‘ (iOS-Einstellung):** ‚Nach oben / Ans Ende‘ springen statt zu rollen, das Fenster auf dem iPhone blendet
  über und die Seite dahinter bleibt groß; der Sprung zum Fehler beim Häkchen springt ebenfalls.
- **Neu:** öffnest du in einem Fenster eine Sprechblase oder ein Menü (z. B. x mit Änderungen), während die Tastatur offen ist, geht
  die Tastatur zu (der Rest des Fensters ist dann gesperrt).
- **Prüfungen:** neu `ablauf-bedienung.mjs` (Fokus und Tastatur, Ansagen, Fehlermeldung hörbar, Farbtabelle, Ausgabe, ruhige
  Bewegung; iPad quer und hoch, iPhone hoch, mit beiden Bedienungshilfen) – zugleich Ziel der Gegenprobe `--gegenprobe bedienung`
  (21 eingeschleuste Fehler, jeder mit genau seiner Meldung rot). `hig` zusätzlich in den Teilen ‚hell/dunkel Bedienungshilfen‘,
  Navigation, Fenster, iPhone, Suche in der Liste und Seitenleiste zusätzlich mit beiden Bedienungshilfen (Bewegungswächter).

Testfälle P-73 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**. VoiceOver wird nur automatisch geprüft (deine Vorgabe vom 23.10.2026).

**P-73/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.33.0 · erstellt am … · AppDesign 4.35.0‘.

**P-73/1 – kein blauer Rahmen in Textfeldern (iPad und iPhone)**
1. Ein Reiselogbuch öffnen, oben ‚…‘ (Mehr) → ‚Einstellungen‘.
2. In ‚Reisetitel‘ tippen, danach in ‚Reiseteilnehmer‘.
3. Erwartet: kein blauer Rahmen um das Feld – nur der blinkende Cursor (und das graue ⓧ rechts).
4. Fenster mit x schließen, einen Tag antippen, in ‚Programm‘ tippen; dann oben die Lupe tippen.
5. Erwartet: auch im Tagesfenster und im Suchfeld kein blauer Rahmen.

**P-73/2 – Antippen wie bisher (iPhone hoch)**
1. ‚…‘ (Mehr) tippen, ‚Darstellung ›‘ tippen, ‚Dunkel‘ wählen; danach wieder ‚Automatisch‘.
2. Erwartet: Menü und Untermenü wie bisher, kein Rahmen um ‚…‘ nach dem Schließen.
3. ‚Einstellungen‘ öffnen, in ‚Reisetitel‘ ein Zeichen anhängen (Tastatur offen), dann das x tippen.
4. Erwartet: die Sprechblase ‚Die Änderungen in diesem Fenster gehen verloren.‘ erscheint, die Tastatur geht dabei zu (neu);
   ‚Weiter bearbeiten‘ lässt das Fenster offen, x → ‚Änderungen verwerfen‘ schließt es.

**P-73/3 – Hardware-Tastatur (iPad mit Tastatur, falls vorhanden)**
1. Oben ‚…‘ (Mehr) antippen, dann ↓ ↓ ↑ drücken.
2. Erwartet: der markierte Eintrag ist hellblau hinterlegt (ohne Rahmen) und wandert mit; am Ende läuft er nach oben um.
3. Zu ‚Darstellung‘ wandern, → drücken, dann ←; danach Esc.
4. Erwartet: → öffnet das Untermenü (erster Eintrag markiert), ← schließt es wieder, Esc schließt das Menü; ‚…‘ hat danach einen
   blauen Ring (nur mit Tastatur).
5. ‚Einstellungen‘ öffnen, im Reisetitel ein Zeichen anhängen, Esc drücken.
6. Erwartet: Sprechblase ‚Die Änderungen in diesem Fenster gehen verloren.‘; Eingabe drücken → sie schließt, das Fenster bleibt
   offen (nie ‚Änderungen verwerfen‘); noch einmal Esc, dann Esc → nur die Sprechblase geht zu.
7. ⌘. (Befehl + Punkt) drücken – mit der Sprechblase bzw. ohne.
8. Erwartet: wie Esc. Falls ⌘. gar nichts tut, gibt Safari die Taste nicht weiter – bitte melden.
9. Fenster schließen, auf der Seite mehrmals Tab drücken.
10. Erwartet: falls Tab Knöpfe erreicht (je nach Einstellung ‚Tastatursteuerung‘), steht ein blauer Ring um den Knopf – in Feldern nie.

**P-73/4 – Fehlermeldung beim Häkchen (iPad quer)**
1. ‚…‘ (Mehr) → ‚Einstellungen‘, den Reisetitel ganz löschen, dann das Häkchen tippen.
2. Erwartet: rot ‚Bitte einen Reisetitel eingeben.‘ unter dem Feld, Feld rot umrandet, der Abschnitt steht in der Mitte und der
   Cursor steht im Reisetitel; mit x → ‚Änderungen verwerfen‘ schließen.

**P-73/5 – ‚Kontrast erhöhen‘ (iPhone, hell und dunkel)**
1. Einstellungen des iPhone → Bedienungshilfen → Anzeige & Textgröße → ‚Kontrast erhöhen‘ einschalten, zurück in die App.
2. Erwartet: Blau, Rot und Grau etwas dunkler, die gewählte Kachel dunkelblau, Haarlinien um Knöpfe und Felder deutlich sichtbar,
   › rechts in den Kacheln dunkelgrau; alles gut lesbar.
3. Im Kontrollzentrum auf dunkel umschalten (oder in der App ‚Darstellung‘ → ‚Dunkel‘), zurück in die App.
4. Erwartet: helleres Blau für Schrift und Icons, die gewählte Kachel kräftig blau mit weißer Schrift, alles gut lesbar.
5. Im Reiselogbuch oben das Teilen-Icon (share) tippen → ‚Vorschau‘.
6. Erwartet: die Vorschau ist unverändert weiß mit schwarzer Schrift.
7. ‚Kontrast erhöhen‘ wieder ausschalten (oder an lassen, wie du magst).

**P-73/6 – ‚Bewegung reduzieren‘ (iPhone hoch)**
1. Einstellungen des iPhone → Bedienungshilfen → Bewegung → ‚Bewegung reduzieren‘ einschalten, zurück in die App.
2. Ein Reiselogbuch öffnen und mit dem Zurück-Knopf zurück.
3. Erwartet: die Seiten blenden über statt zu schieben.
4. Im Reiselogbuch etwas nach unten rollen, ‚Nach oben‘ tippen, dann ‚Ans Ende‘.
5. Erwartet: springt sofort, mit kurzem Überblenden – kein Rollen.
6. ‚…‘ (Mehr) → ‚Einstellungen‘; am Kopf etwas nach unten ziehen und loslassen.
7. Erwartet: das Blatt blendet ein, die Seite dahinter bleibt groß (nicht verkleinert); nach dem Loslassen steht es sofort wieder
   oben, ohne Nachfedern. ‚Bewegung reduzieren‘ danach wieder ausschalten.

## 3.32.0 – 24.10.2026

Reiselogbuch 3.32.0 · AppDesign 4.34.0 (Designrichtlinie allgemein 4.34.0) · Designrichtlinie Reiselogbuch 3.32.0 · Zusammenarbeit allgemein 2.19.0

**Backup-Kachel nur, solange heute noch kein Backup erstellt wurde** (RLB-105, AppDesign APD-74, dein Ja vom 24.10.2026; Variante A,
Testfall-Liste AppDesign `arbeit/APD-74 Testfall-Liste.md` B1–B28).

- **Kachel nur, wenn fällig:** die gelbe Kachel ‚Backup erstellen‘ unten in der Seitenleiste (iPad) bzw. Startliste (iPhone) steht
  nur noch, solange du heute auf diesem Gerät noch kein Backup erstellt hast. Nach dem Backup verschwindet sie (statt weiß zu
  werden), die Liste läuft bis an den unteren Rand; der Fokus geht auf ‚…‘ (Mehr). ‚Letztes Backup erstellt am …‘ steht weiter grau
  im Mehr-Menü unter ‚Backup erstellen‘.
- **Neuer Tag:** bleibt die App über Mitternacht offen, kommt die Kachel um 0:00 von selbst wieder; warst du in einer anderen App,
  ist sie bei der Rückkehr am neuen Tag sofort da.
- **Je Gerät:** ein Backup auf dem anderen Gerät, ‚Backup laden‘ und der Abgleich zählen nicht – das Backup des iPads enthält nicht,
  was du seitdem auf dem iPhone geändert hast.
- **Leere Liste und offline:** ohne Reiselogbücher keine Kachel (wie bisher). Die graue Zeile ‚Offline – alles bleibt auf diesem
  Gerät‘ steht jetzt auch ohne Kachel und bei leerer Liste unten (bisher fehlte sie bei leerer Liste); der letzte Eintrag endet
  darüber, die Meldung ‚Du bist offline‘ steht auf dem iPhone über der Zeile.
- **Prüfungen:** neu `ablauf-backup-kachel.mjs` (mit gestellter Uhr: Backup über Kachel und Menü, Mitternacht, Rückkehr am nächsten
  Tag, Abgleich, leere Liste, erster Eintrag, offline, Suche, Kontextmenü mit und ohne Kachel, Drehen; iPad quer hell und dunkel,
  iPad hoch, iPhone hoch und quer) – gegen 3.31.0 rot (Kachel bleibt, Fokus im Leeren, keine Offline-Zeile bei leerer Liste), ohne
  den Mitternachts-Haken rot (B6, B7), jetzt grün in Chromium und WebKit. `ablauf-gesamt` und `ablauf-abgleich-ui` an die neue Regel
  angepasst.

Testfälle P-72 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**. Steht die gelbe Kachel bei einem Schritt gar nicht da, hast du heute auf diesem Gerät schon ein Backup
erstellt – dann den Schritt morgen prüfen.

**P-72/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste (iPhone) bzw. Seitenleiste (iPad) ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet auf beiden Geräten: unten grau ‚Reiselogbuch · Version 3.32.0 · erstellt am … · AppDesign 4.34.0‘.

**P-72/1 – Backup über die Kachel (iPhone hoch)**
1. In der Startliste unten die gelbe Kachel ansehen.
2. Erwartet: ‚Letztes Backup erstellt am …‘ (ein früherer Tag) bzw. ‚Noch kein Backup erstellt.‘ und der blaue Knopf ‚Backup erstellen‘.
3. ‚Backup erstellen‘ tippen → im Teilen-Menü ‚In Dateien sichern‘ → Ordner wählen → ‚Sichern‘.
4. Erwartet: kleines Fenster ‚Backup‘ mit ✅; nach dem Schließen ist die gelbe Kachel weg, die Liste reicht bis an den unteren Rand,
   nichts springt.
5. Oben auf ‚…‘ (Mehr) tippen.
6. Erwartet: unter ‚Backup erstellen‘ grau ‚Letztes Backup erstellt am <heute> um <jetzt>‘.

**P-72/2 – offline ohne Kachel (iPhone hoch)**
1. Nach P-72/1 (Kachel weg) im Kontrollzentrum den Flugmodus einschalten und in die App zurück.
2. Erwartet: kurz die Meldung ‚Du bist offline‘ über der grauen Zeile (verdeckt sie nicht); unten allein grau ‚Offline – alles bleibt
   auf diesem Gerät‘.
3. Die Liste ganz nach unten wischen.
4. Erwartet: das letzte Reiselogbuch steht ganz sichtbar über der grauen Zeile.
5. Flugmodus wieder ausschalten.
6. Erwartet: ‚Wieder online‘, die graue Zeile verschwindet.

**P-72/3 – Abgleich zählt nicht (iPad quer)**
1. Auf dem iPad (heute noch kein Backup dort) die gelbe Kachel ansehen.
2. Über ‚…‘ (Mehr) → ‚Backup laden‘ das Backup vom iPhone aus P-72/1 wählen → ‚Abgleichen‘ → Fenster schließen.
3. Erwartet: die gelbe Kachel bleibt mit demselben ‚Letztes Backup erstellt am …‘ wie vorher (das Backup des iPhones zählt nicht).

**P-72/4 – Backup über die Kachel (iPad quer)**
1. ‚Backup erstellen‘ in der gelben Kachel tippen → ‚In Dateien sichern‘ → ‚Sichern‘ → Fenster schließen.
2. Erwartet: die Kachel ist weg, die Liste läuft bis an den unteren Rand der Seitenleiste; im Mehr-Menü grau ‚Letztes Backup erstellt
   am <heute> um …‘.
3. Ein Reiselogbuch weit unten lange drücken.
4. Erwartet: das Kontextmenü steht ganz sichtbar neben dem Eintrag; Einstellungen und ‚Reiselogbuch löschen‘ sind zu sehen.

**P-72/5 – am nächsten Tag (iPhone und iPad)**
1. Morgen die App öffnen (oder sie über Mitternacht offen lassen).
2. Erwartet auf beiden Geräten: die gelbe Kachel ist wieder da, mit ‚Letztes Backup erstellt am <gestern> um …‘.

## 3.31.0 – 24.10.2026

Reiselogbuch 3.31.0 · AppDesign 4.33.0 (Designrichtlinie allgemein 4.33.0) · Designrichtlinie Reiselogbuch 3.31.0 · Zusammenarbeit allgemein 2.19.0

**Pfeile an der Auswahl-Kapsel, Smiley-Leiste ziehen ohne Abfrage** (RLB-106, AppDesign APD-75 und APD-76, dein Ja vom 24.10.2026).

- **Pfeile am Rand:** reicht der Platz in einer Auswahl-Kapsel nicht (Reisemittel, Wetter, Smileys), steht am Rand, wo es
  weitergeht, im weichen Verlauf ein kleiner grauer Pfeil ‹ bzw. ›. Am Anfang nur ›, in der Mitte beide, am Ende nur ‹ – am
  jeweiligen Ende blendet der Pfeil aus. Passt alles, gibt es weder Verlauf noch Pfeil. Die Pfeile sind nur ein Hinweis: Antippen
  am Rand wählt wie bisher den Eintrag darunter. Nach dem Drehen stimmen Verlauf und Pfeile sofort.
- **Ziehen ist kein langes Drücken:** ziehst du die Smiley-Leiste mit dem Finger auf einem Smiley seitlich, kommt keine Abfrage
  ‚… aus der Schnellauswahl entfernen?‘ mehr – nur langes Drücken auf derselben Stelle entfernt ein Smiley. Gilt für alle
  Smiley-Leisten (Wie war was?, Essen und Trinken, Fazit) und das Kontextmenü der Reiselogbücher.
- **Prüfungen:** neu `ablauf-smiley-leiste.mjs` – dein Ablauf nachgebaut (Tag öffnen, auf einem Smiley aufsetzen, die Leiste ziehen),
  dazu Essen und Fazit, iPhone hoch und quer, iPad mit Maus; gegen 3.30.2 rot (40 Meldungen), jetzt grün. Warum die Prüfung es
  übersah: langes Drücken wurde nur still gehalten, nie mit Ziehen. Neu `ablauf-kapsel-pfeile.mjs` – Pfeile am Anfang, in der Mitte
  und am Ende, Antippen unter dem Pfeil, Drehen mit offenem Blatt, Smiley entfernen und zurücksetzen, dunkel, ‚Bewegung reduzieren‘,
  iPad schmaler.

Testfälle P-71 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**.

**P-71/0 – Version prüfen**
1. Auf dem iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.31.0 · erstellt am … · AppDesign 4.33.0‘.

**P-71/1 – Pfeile an den Reisemitteln (iPhone hoch)**
1. Ein Reiselogbuch öffnen, oben auf ‚…‘ (Mehr) → ‚Einstellungen‘ tippen.
2. Erwartet: in der Reisemittel-Kapsel rechts ein weicher Verlauf und darin ein kleiner grauer Pfeil ›, links nichts.
3. Die Kapsel langsam nach links wischen, bis in die Mitte.
4. Erwartet: jetzt links und rechts je ein Verlauf mit Pfeil ‹ und ›.
5. Bis ans Ende wischen.
6. Erwartet: der Pfeil › blendet weich aus, ‹ bleibt; zurück ganz an den Anfang: ‹ blendet aus.
7. Erwartet insgesamt: das Wischen fühlt sich an wie bisher, die Pfeile lesen sich als ‚hier geht es weiter‘ und stören nicht.

**P-71/2 – Pfeile quer und gedreht (iPhone)**
1. Bei offenen Einstellungen das iPhone quer drehen.
2. Erwartet: passen alle Reisemittel, verschwinden Verlauf und Pfeile; sonst stehen sie, wo es weitergeht.
3. Zurück ins Hochformat drehen.
4. Erwartet: Verlauf und Pfeile wie in P-71/1, nichts springt.

**P-71/3 – Smiley-Leiste ziehen (iPhone hoch)**
1. Einen Tag antippen, bis ‚Wie war was?‘ rollen.
2. Den Finger auf ein Smiley setzen und die Leiste gleich seitlich ziehen, danach den Finger noch kurz liegen lassen.
3. Erwartet: die Leiste rollt mit, es kommt **keine** Abfrage ‚… aus der Schnellauswahl entfernen?‘; Pfeile wie in P-71/1.
4. Den Finger auf ein Smiley setzen, kurz still halten, dann ziehen.
5. Erwartet: ebenfalls keine Abfrage.
6. Dasselbe bei ‚Essen und Trinken‘ (wenn eingeschaltet).
7. Erwartet: wie in Schritt 3.

**P-71/4 – langes Drücken und Antippen bleiben (iPhone)**
1. Auf einem Smiley den Finger still liegen lassen (etwa 1 Sekunde).
2. Erwartet: die Abfrage ‚… aus der Schnellauswahl entfernen?‘ kommt – ‚Abbrechen‘ tippen.
3. Ein Smiley kurz antippen.
4. Erwartet: es wird ins Feld eingefügt wie bisher.
5. In der Startliste ein Reiselogbuch lange drücken.
6. Erwartet: das Kontextmenü (Einstellungen · Reiselogbuch löschen) kommt wie bisher; ziehst du dabei gleich, rollt nur die Liste.

## 3.30.2 – 24.10.2026

Reiselogbuch 3.30.2 · AppDesign 4.32.2 (Designrichtlinie allgemein 4.32.2) · Designrichtlinie Reiselogbuch 3.30.2 · Zusammenarbeit allgemein 2.19.0

**Korrektur – Tastatur beim Zug erst nach oben, Fokusring quer** (RLB-104, AppDesign APD-73, P-69/3, dein Ja vom 24.10.2026).

- **Tastatur geht zu:** ziehst du auf dem iPhone in einem Blatt bei offener Tastatur neben dem Feld nach unten, geht die Tastatur
  jetzt auch zu, wenn der Finger zuerst ein Stück nach oben geht (so war es am Rand gemessen); der Inhalt rollt dabei weiter, das
  Blatt bleibt und fragt nichts.
- **Fokusring quer:** im Querformat steht ein großes Feld (Verlauf, Fazit) mit Fokus so weit unter der Kopfzeile, dass die blaue
  Umrandung und der Schatten oben ganz zu sehen sind – bisher stand es direkt am Rand und beides war oben abgeschnitten.
- **Prüfungen:** `ablauf-blatt.mjs` B19 zusätzlich mit dem Zug ‚erst nach oben, dann nach unten‘ (als Berührung) und B10 mit dem
  Abstand über dem Feld – gegen 3.30.1 rot (15 Meldungen), jetzt grün. Warum die Prüfung es übersah: sie zog mit der Maus, und in
  Chromium nimmt schon das Drücken neben dem Feld ihm den Fokus; den Abstand über dem Feld maß sie nicht.
  `ablauf-abspielen.mjs` lässt die Messung ‚Blatt Zug am Rand‘ aus: sie kam nach dem letzten vollen Lauf dazu und ist nicht
  nachspielbar (das Feld bekam den Fokus ohne Antippen-Zeile, Zeigerbewegungen spielt das Werkzeug nicht nach) – der Zug steht in B19.
  `oeffnen-position.mjs` D2 wartet nach dem Ausblenden der Seitenleiste, bis sie ausgeglitten ist – im vollen Lauf stellte das
  Ende der Bewegung sonst den vorigen Rollstand wieder her (60 px vor dem Ende statt ganz unten; einzeln grün).

Testfälle P-70 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**.

**P-70/0 – Version prüfen**
1. Auf dem iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.30.2 · erstellt am … · AppDesign 4.32.2‘.

**P-70/1 – am Rand erst nach oben, dann nach unten (iPhone hoch)**
1. Ein Reiselogbuch öffnen, einen Tag antippen und ins Verlauf-Feld tippen (die Tastatur ist offen).
2. Links neben dem Feld (am Rand, nicht auf dem Feld) den Finger aufsetzen, zuerst ein Stück nach oben und dann weit nach unten ziehen.
3. Erwartet: die Tastatur geht zu, der Inhalt rollt, das Blatt bleibt und fragt nichts.
4. Dasselbe in der Mitte neben dem Feld gleich nach unten ziehen.
5. Erwartet: wie in Schritt 3.

**P-70/2 – Fokusring quer (iPhone)**
1. Das iPhone quer halten, einen Tag öffnen und ins Verlauf-Feld tippen.
2. Erwartet: das Feld steht unter der Kopfzeile, die blaue Umrandung und der Schatten sind auch oben ganz zu sehen.
3. Dasselbe im Fazit (am Ende des Reiselogbuchs ‚Fazit‘ antippen) und in den Einstellungen (Mehr-Menü ‚…‘ oben → ‚Einstellungen‘) im
   Titel-Feld.
4. Erwartet: wie in Schritt 2.

**P-70/3 – unverändert (iPhone)**
1. Hoch: einen Tag öffnen, im Verlauf etwas tippen und auf dem Feld nach unten ziehen.
2. Erwartet: in einem Zug geht die Tastatur zu, das Blatt zieht sich zäh mit, federt zurück und fragt am x ‚Änderungen verwerfen‘ /
   ‚Weiter bearbeiten‘ – ‚Änderungen verwerfen‘ schließt.
3. Hoch: ein Reiselogbuch ans Ende rollen und ins Feld ‚Gesamtausgaben‘ tippen.
4. Erwartet: das Feld steht ganz über der Tastatur, Umrandung und Schatten sind ganz zu sehen, nichts springt.

## 3.30.1 – 24.10.2026

Reiselogbuch 3.30.1 · AppDesign 4.32.1 (Designrichtlinie allgemein 4.32.1) · Designrichtlinie Reiselogbuch 3.30.1 · Zusammenarbeit allgemein 2.19.0

**Korrektur – Ziehen auf einem Feld bei offener Tastatur** (RLB-102, AppDesign APD-71, P-68/2.3, dein Ja vom 24.10.2026).

- **Ein Zug genügt:** tippst du auf dem iPhone in einem Blatt (die Tastatur ist offen) und ziehst auf dem Feld nach unten, geht die
  Tastatur zu und das Blatt folgt im selben Zug – ohne Änderungen schließt es, mit Änderungen federt es zurück und fragt
  ‚Änderungen verwerfen‘ / ‚Weiter bearbeiten‘. Bisher schloss der erste Zug nur die Tastatur. Ziehst du im gerollten Inhalt neben
  dem Feld, geht wie bisher nur die Tastatur zu.
- **Prüfungen:** `ablauf-blatt.mjs` prüft B10 und B19 jetzt mit Tastatur (Safari-Modell): Feld antippen, Inhalt rollt, dann der
  Zug – gegen 3.30.0 rot (16 Meldungen, wie am Gerät), jetzt grün. Warum die Prüfung es übersah: sie setzte nur den Fokus, ohne
  Tastatur rollte nichts.

Testfälle P-69 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**.

**P-69/0 – Version prüfen**
1. Auf dem iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.30.1 · erstellt am … · AppDesign 4.32.1‘.

**P-69/1 – ein Zug auf dem Feld mit Änderung (iPhone hoch)**
1. Ein Reiselogbuch öffnen, einen Tag antippen und im Verlauf etwas tippen (die Tastatur ist offen, das Feld steht oben).
2. Auf dem Feld nach unten ziehen.
3. Erwartet: in **einem** Zug geht die Tastatur zu, das Blatt zieht sich zäh mit, federt zurück und fragt am x ‚Änderungen
   verwerfen‘ / ‚Weiter bearbeiten‘.
4. ‚Änderungen verwerfen‘ tippen.
5. Erwartet: das Blatt schließt, die Änderung ist nicht übernommen.

**P-69/2 – ohne Änderung schließt es (iPhone hoch)**
1. Einen Tag öffnen, ins Feld ‚Ort‘ beim Quartier tippen, nichts ändern.
2. Auf dem Feld weit nach unten ziehen.
3. Erwartet: die Tastatur geht zu und das Blatt schließt im selben Zug.

**P-69/3 – daneben und quer**
1. Einen Tag öffnen, ins Verlauf-Feld tippen, dann links neben dem Feld (am Rand, nicht auf dem Feld) nach unten ziehen.
2. Erwartet: nur die Tastatur geht zu, der Inhalt rollt, das Blatt bleibt und fragt nichts.
3. P-69/1 im Querformat wiederholen.
4. Erwartet: wie P-69/1.

## 3.30.0 – 23.10.2026

Reiselogbuch 3.30.0 · AppDesign 4.32.0 (Designrichtlinie allgemein 4.32.0) · Designrichtlinie Reiselogbuch 3.30.0 · Zusammenarbeit allgemein 2.19.0

**Sammelversion – Startposition und Blatt auf dem iPhone** (RLB-98 und RLB-99, AppDesign APD-69 und APD-61 Teil 2, dein Ja vom 23.10.2026).

- **Startposition beim Öffnen (RLB-98):** wie bisher steht die erste Lücke gelb oben. Neu: läuft die Reise und ist bis heute alles
  erfasst (danach Lücken oder auch alles erfasst), steht der **heutige Tag** oben, **ohne Gelb** – er trägt ‚heute‘. Eine Reise in der
  **Zukunft** öffnet **ganz oben**, nichts ist gelb. Gelb gibt es nur bis heute, künftige Tage sind nie gelb. Vergangene Reisen wie
  bisher.
- **Blatt auf dem iPhone (RLB-99):** Tag erfassen, Einstellungen, Neues Reiselogbuch, Fazit und Vorschau kommen auf dem iPhone als
  Blatt von unten, das Reiselogbuch dahinter weicht etwas zurück (quer volle Höhe). **Nach unten ziehen schließt** – am Kopf oder im
  Inhalt, wenn er ganz oben steht; schnell wischen genügt. Hast du etwas geändert, federt das Blatt zurück und fragt wie das x
  ‚Änderungen verwerfen‘ / ‚Weiter bearbeiten‘ – auch beim Erfassen. Bei offener Tastatur schließt der Zug zuerst die Tastatur.
  Oben auf die Abdunkelung tippen wirkt wie das x. Am iPad bleibt alles wie bisher.
- **Prüfungen:** `oeffnen-position.mjs` mit fester Uhr (heute = 23.10.2026) und den Fällen F1–F11 in allen Ansichten, hell und dunkel –
  gegen 3.29.0 rot bei F5–F11, jetzt grün; neu `ablauf-blatt.mjs` (alle fünf Fenster, iPhone hoch und quer, dunkel, ‚Bewegung
  reduzieren‘, iPad). `ablauf-iphone.mjs` erwartet das Blatt statt des bildschirmfüllenden Fensters; `ablauf-abgleich-ui.mjs` wartet, bis das Blatt ruht, bevor es
  darin tippt; `kapsel-iphone.mjs` wartet nach ‚Nach oben / Ans Ende‘, bis das Rollen ruht (Chrome 153 der Prüfumgebung rollt langsamer – auch 3.29.0 war damit rot).

Testfälle P-68 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**.

**P-68/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen; iPad: in der Seitenleiste oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.30.0 · erstellt am … · AppDesign 4.32.0‘.

**P-68/1 – Blatt öffnen und wegziehen (iPhone hoch)**
1. Ein Reiselogbuch öffnen und einen Tag antippen.
2. Erwartet: das Fenster gleitet als Blatt von unten herein, oben runde Ecken; dahinter weicht das Reiselogbuch etwas verkleinert
   und abgedunkelt zurück.
3. Am Kopf (beim Datum) ein Stück nach unten ziehen und langsam loslassen.
4. Erwartet: das Blatt folgt dem Finger und federt zurück.
5. Am Kopf weit nach unten ziehen bzw. ein zweites Mal nur kurz und schnell nach unten wischen.
6. Erwartet: das Blatt schließt, das Reiselogbuch steht wieder wie vorher, an derselben Stelle.
7. Einen Tag öffnen, im Inhalt etwas nach unten rollen, dann im Inhalt nach unten ziehen.
8. Erwartet: der Inhalt rollt zurück nach oben, das Blatt bleibt; erst wenn er ganz oben steht, zieht der nächste Zug das Blatt.
9. Oben auf die abgedunkelte Fläche über dem Blatt tippen.
10. Erwartet: das Blatt schließt wie mit x.

**P-68/2 – mit Änderungen fragt es (iPhone hoch)**
1. Einen Tag öffnen, im Verlauf etwas tippen (die Tastatur ist offen).
2. Auf dem Feld nach unten ziehen.
3. Erwartet: die Tastatur geht zu, das Blatt zieht sich zäh, federt zurück und fragt am x ‚Änderungen verwerfen‘ / ‚Weiter
   bearbeiten‘.
4. ‚Weiter bearbeiten‘ tippen, dann am Kopf weit nach unten ziehen und ‚Änderungen verwerfen‘ tippen.
5. Erwartet: das Blatt schließt, die Änderung ist nicht übernommen.
6. Dasselbe in ‚Einstellungen‘ (Mehr ‚…‘ → Einstellungen) mit einer Änderung am Titel.
7. Erwartet: wie 3 und 5.

**P-68/3 – Tastatur im Blatt (iPhone hoch und quer)**
1. Einen Tag öffnen, ganz nach unten rollen und das unterste Feld (Ort beim Quartier) antippen.
2. Erwartet: Kopf und Feld stehen über der Tastatur, nichts springt.
3. Im Inhalt nach unten ziehen, wenn er nicht ganz oben steht.
4. Erwartet: die Tastatur geht zu, der Inhalt rollt, das Blatt bleibt.
5. Dasselbe quer.
6. Erwartet: das Blatt hat quer die volle Höhe, das Reiselogbuch dahinter weicht nicht zurück; sonst wie 2 und 4.

**P-68/4 – Vorschau und Drehen (iPhone)**
1. Teilen (share) → ‚Vorschau‘, die Tabelle seitlich wischen, dann nach unten ziehen.
2. Erwartet: seitlich wischen bewegt nur die Tabelle; nach unten ziehen schließt die Vorschau.
3. Einen Tag öffnen und das iPhone drehen (hoch ↔ quer).
4. Erwartet: das Blatt bleibt offen und passt sich an.

**P-68/5 – iPad unverändert**
1. Auf dem iPad einen Tag öffnen und am Kopf nach unten ziehen; neben das Fenster tippen.
2. Erwartet: das Fenster bleibt in der Mitte und offen; x und Häkchen schließen es wie bisher.

**P-68/6 – Startposition (iPhone oder iPad)**
1. Ein Reiselogbuch anlegen, das vor 3 Tagen begann und in 5 Tagen endet; an jedem Tag bis heute ein Wetter antippen.
2. Ein anderes Reiselogbuch öffnen, dann wieder das neue.
3. Erwartet: der heutige Tag (mit ‚heute‘) steht direkt unter dem Kopf, kein Tag ist gelb.
4. Ein Reiselogbuch anlegen, das nächsten Monat beginnt, und es wieder öffnen.
5. Erwartet: ganz oben, kein Tag gelb.
6. Ein vergangenes Reiselogbuch mit einem nicht erfassten Tag öffnen.
7. Erwartet: wie bisher steht die erste Lücke gelb direkt unter dem Kopf.
8. Die beiden Test-Reiselogbücher wieder löschen.

## 3.29.0 – 23.10.2026

Reiselogbuch 3.29.0 · AppDesign 4.31.0 (Designrichtlinie allgemein 4.31.0) · Designrichtlinie Reiselogbuch 3.29.0 · Zusammenarbeit allgemein 2.19.0

**Sammelversion – Seitenleiste quer wischen, Leerzeichen und Großschreibung** (AppDesign APD-68, APD-64, APD-65, dein Ja vom 23.10.2026).

- **Seitenleiste am iPad quer (APD-68, Variante B):** hast du die Seitenleiste mit panel-left ausgeblendet, holt Wischen nach rechts
  irgendwo im Reiselogbuch sie wieder herein – der Inhalt rückt dabei mit dem Finger nach rechts. Ab der halben Breite oder bei
  schnellem Wischen rastet sie links ein und der Inhalt wird schmaler, derselbe Tag bleibt oben; sonst federt sie zurück.
  panel-left lässt sie quer jetzt gleiten statt springen. Ausblenden quer weiter nur mit panel-left.
- **Großschreibung zurücknehmen (APD-65):** schreibt das Reiselogbuch einen Buchstaben groß und du änderst ihn von Hand in einen
  kleinen (markieren und überschreiben oder löschen und neu tippen), bleibt er klein.
- **Keine doppelten Leerzeichen (APD-64):** in allen Textfeldern und im Suchfeld wird ein zweites Leerzeichen nicht eingefügt; beim
  Einfügen werden mehrere Leerzeichen zu einem.
- **Prüfungen:** `ablauf-navigation.mjs` prüft jetzt auch iPad quer (hell, dunkel, ‚Bewegung reduzieren‘) mit Maus und Berührung
  wie Safari; `regeln-ablauf.mjs` mit `checkSpaces` und der Korrektur von Hand in `checkCapital` – gegen 3.28.2 rot, jetzt grün.

Testfälle P-67 (Schritt für Schritt, Zusammenarbeit allgemein 2.19.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**.

**P-67/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen; iPad: in der Seitenleiste oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.29.0 · erstellt am … · AppDesign 4.31.0‘.

**P-67/1 – Seitenleiste quer hereinwischen (iPad quer)**
1. Ein Reiselogbuch mit Tagen öffnen, etwas nach unten rollen und oben in der Seitenleiste auf panel-left tippen.
2. Erwartet: die Seitenleiste gleitet hinaus, der Inhalt wird breit, derselbe Tag bleibt oben.
3. Irgendwo im Inhalt langsam über die Hälfte nach rechts wischen, ruhig leicht schräg.
4. Erwartet: die Seitenleiste folgt dem Finger, der Inhalt rückt mit; nach dem Loslassen rastet sie links ein, der Inhalt wird
   schmaler, derselbe Tag bleibt oben.
5. Wieder ausblenden, nur ein Stück ziehen und langsam loslassen.
6. Erwartet: sie federt zurück, der Inhalt bleibt breit.
7. Kurz und schnell nach rechts wischen.
8. Erwartet: sie kommt herein.

**P-67/2 – Vorrang und panel-left (iPad quer)**
1. Bei ausgeblendeter Seitenleiste senkrecht rollen, auch etwas schräg; die Zeile ‚Reisemittel‘ seitlich wischen.
2. Erwartet: es rollt bzw. die Zeile rollt – keine Seitenleiste.
3. Bei sichtbarer Seitenleiste auf ihr nach links wischen.
4. Erwartet: sie bleibt.
5. Im Kopf des Reiselogbuchs auf panel-left tippen.
6. Erwartet: sie gleitet herein und rastet ein.

**P-67/3 – Leerzeichen (iPhone oder iPad)**
1. Einen Tag bearbeiten, im Programm ‚Stadt‘, zweimal Leertaste, ‚Rundgang‘ tippen.
2. Erwartet: ‚Stadt. Rundgang‘, wenn der Kurzbefehl ‚.‘ eingeschaltet ist (Einstellungen → Allgemein → Tastatur), sonst
   ‚Stadt Rundgang‘ mit einem Leerzeichen.
3. Einen Text mit mehreren Leerzeichen hintereinander kopieren und ins Programm einsetzen.
4. Erwartet: nur noch einzelne Leerzeichen, die Zeilenumbrüche bleiben.
5. In der Suche (Lupe) zweimal Leertaste zwischen zwei Wörtern.
6. Erwartet: ein Leerzeichen (bzw. ‚. ‘ mit Kurzbefehl).

**P-67/4 – Großschreibung zurücknehmen (iPhone oder iPad)**
1. Einen Tag bearbeiten, im Programm eine neue Zeile ‚ausflug‘ tippen.
2. Erwartet: ‚Ausflug‘ (wie bisher).
3. Das ‚A‘ markieren (doppelt tippen bzw. mit dem Cursor) oder dahinter einmal löschen, die Umschalttaste ausschalten und ‚a‘
   tippen.
4. Erwartet: ‚ausflug‘ bleibt klein.
5. Eine neue Zeile ‚weiter‘ tippen.
6. Erwartet: ‚Weiter‘ – am Zeilenanfang wieder groß.

**P-67/5 – nur falls /1 oder /2 nicht ok: Messung**
1. Mehr ‚…‘ → ‚Messung starten‘ (activity), den Fehler nachmachen, dann ‚…‘ → ‚Messung beenden und teilen‘ (circle-stop).
2. Erwartet: eine Datei `messung-2026-10-….txt` im Teilen-Menü.
3. Die Datei hier im Chat anhängen.

## 3.28.2 – 23.10.2026

Reiselogbuch 3.28.2 · AppDesign 4.30.2 (Designrichtlinie allgemein 4.30.2) · Designrichtlinie Reiselogbuch 3.28.2 · Zusammenarbeit allgemein 2.18.0

**Korrektur – Zurückwischen federt zurück (P-64/5, P-65)** (AppDesign APD-67, dein Ja vom 23.10.2026). Deine Messung hat es gezeigt:
weicht der Finger beim Zurückwischen etwa 10 px nach oben oder unten ab, fängt Safari an zu rollen und bricht das Wischen ab – über
den Tageskästen und daneben.

- **Zurückwischen:** hat das Reiselogbuch einmal erkannt, dass du zurückwischst, rollt Safari nicht mehr dazwischen – auch leicht
  schräg geht es jetzt zurück in die Startliste. Senkrecht rollt das Reiselogbuch wie bisher, die Zeile ‚Reisemittel‘ wischt weiter
  seitlich. Am iPad hoch gilt dasselbe für das Hereinwischen der Seitenleiste.
- **Prüfungen:** `ablauf-navigation.mjs` wischt jetzt auch mit nachgebildeter Berührung wie Safari (deine gemessenen Züge, über einem
  Tageskasten und daneben) – gegen 3.28.1 rot, jetzt grün.
- **Messmodus:** zeigt zusätzlich, ob Safari noch rollen darf (‚touchmove‘).

Testfälle P-66 (Schritt für Schritt, Zusammenarbeit allgemein 2.18.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm**.

**P-66/0 – Version prüfen**
1. Auf iPhone und iPad die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen; iPad: in der Seitenleiste oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.28.2 · erstellt am … · AppDesign 4.30.2‘.

**P-66/1 – über einem Tageskasten zurückwischen (iPhone hoch)**
1. Ein Reiselogbuch mit Tagen öffnen.
2. Den Finger mitten auf einen Tageskasten legen und langsam über die Hälfte nach rechts wischen, ruhig auch leicht schräg.
3. Erwartet: die Seite folgt dem Finger, nach dem Loslassen zurück in der Startliste.
4. Wieder öffnen und auf einem Tageskasten kurz und schnell nach rechts wischen.
5. Erwartet: zurück in der Startliste.

**P-66/2 – neben den Kästen zurückwischen (iPhone hoch)**
1. Ein Reiselogbuch öffnen und oben im Kopf (Teilnehmer, Zeitraum) langsam über die Hälfte nach rechts wischen.
2. Erwartet: zurück in der Startliste.
3. Wieder öffnen, nur ein Stück nach rechts ziehen (weniger als die Hälfte) und langsam loslassen.
4. Erwartet: die Seite federt zurück, das Reiselogbuch bleibt offen.

**P-66/3 – Rollen bleibt (iPhone hoch)**
1. Im Reiselogbuch senkrecht nach oben und unten wischen, auch etwas schräg.
2. Erwartet: es rollt, kein Zurück.
3. Die Zeile ‚Reisemittel‘ (bei mehreren Reisemitteln) seitlich wischen.
4. Erwartet: die Zeile rollt seitlich, kein Zurück.

**P-66/4 – Seitenleiste per Wischen (iPad hoch)**
1. Ein Reiselogbuch öffnen; über einem Tag leicht schräg nach rechts wischen.
2. Erwartet: die Seitenleiste kommt herein und bleibt offen.

**P-66/5 – nur falls /1 bis /4 nicht ok: Messung**
1. Mehr ‚…‘ → ‚Messung starten‘ (activity), den Fehler nachmachen, dann ‚…‘ → ‚Messung beenden und teilen‘ (circle-stop).
2. Erwartet: eine Datei `messung-2026-10-….txt` im Teilen-Menü.
3. Die Datei hier im Chat anhängen.

## 3.28.1 – 22.10.2026

Reiselogbuch 3.28.1 · AppDesign 4.30.1 (Designrichtlinie allgemein 4.30.1) · Designrichtlinie Reiselogbuch 3.28.1 · Zusammenarbeit allgemein 2.18.0

**Korrektur – Messung zu P-64/5** (AppDesign APD-67 Schritt 1 und APD-66, dein Ja vom 22.10.2026): Über einem Tageskasten federt das
Zurückwischen am iPhone zurück, in der Prüfung nicht. Diese Version **misst** den Fehler, sie behebt ihn noch nicht – erst mit deiner
Messung wird der Ablauf als feste Prüfung nachgebaut und behoben (3.28.2).

- **Messmodus:** die Messung zeichnet jetzt auch jede Berührung auf (Finger auf, bewegt, hoch, von Safari abgebrochen – mit Lage und
  dem berührten Element, ohne Texte) und was die Wischgeste daraus macht (aktiv, fertig, zurückgefedert, abgebrochen, mit Weg und
  Tempo). Sonst bleibt alles wie in 3.28.0.
- **Prüfungen:** `ablauf-navigation.mjs` prüft über Fassung 4.30.1 die neuen Zeilen der Messung (APD-67/F-22) und wartet bei ‚Bewegung
  reduzieren‘ das Ende der Bewegung ab (AppDesign APD-66).

Testfälle P-65 (Schritt für Schritt, Zusammenarbeit allgemein 2.18.0). Link: https://g811141a.github.io/ReiseLogBuch/ – bitte in der
**App vom Home-Bildschirm** auf dem **iPhone** (wie bei P-64/5).

**P-65/0 – Version prüfen**
1. Auf dem iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. In der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.28.1 · erstellt am … · AppDesign 4.30.1‘.

**P-65/1 – Messung starten**
1. Im selben Menü ‚Messung starten‘ (activity) tippen.
2. Erneut ‚…‘ tippen.
3. Erwartet: ‚Messung beenden und teilen‘ (circle-stop), grau ‚läuft · 0:… · … Zeilen‘. Das Menü schließen (daneben tippen).

**P-65/2 – über einem Tageskasten zurückwischen (iPhone hoch)**
1. Ein Reiselogbuch mit Tagen öffnen.
2. Den Finger mitten auf einen Tageskasten legen und langsam weit nach rechts wischen (über die Hälfte), dann loslassen.
3. Erwartet (noch der Fehler): die Seite federt zurück, das Reiselogbuch bleibt offen.
4. Noch einmal auf einem Tageskasten, diesmal kurz und schnell nach rechts wischen.
5. Zum Vergleich neben den Kästen (z. B. ganz oben unter der Kopfzeile) langsam über die Hälfte nach rechts wischen.
6. Erwartet: zurück in der Startliste.

**P-65/3 – Messung teilen**
1. In der Startliste oben auf ‚…‘ tippen, dann ‚Messung beenden und teilen‘ (circle-stop).
2. Im Teilen-Menü ‚In Dateien sichern‘ wählen (oder direkt an Claude senden).
3. Erwartet: eine Datei `messung-2026-10-…-….txt`; sie enthält nur Zahlen, Längen und Element-Namen, keine Texte aus dem Reiselogbuch.
4. Die Datei hier im Chat anhängen und dazu kurz schreiben, ob Schritt 3 wie beschrieben zurückgefedert ist.

## 3.28.0 – 22.10.2026

Reiselogbuch 3.28.0 · AppDesign 4.30.0 (Designrichtlinie allgemein 4.30.0) · Designrichtlinie Reiselogbuch 3.28.0 · Zusammenarbeit allgemein 2.18.0

**AppDesign APD-37 B+C und APD-61 Teil 1 ‚Überall‘** (dein Ja vom 22.10.2026): die Kapsel zeigt nur noch, was etwas bewirkt, dazu ein
Schnellroll-Griff wie in Apple Fotos; Seiten schieben sich wie in iOS 26, zurück geht es auch durch Wischen von überall.

- **Nach oben / Ans Ende:** ganz oben steht nur ‚Ans Ende‘, ganz unten nur ‚Nach oben‘, dazwischen beide; kurz vor einem Ende fehlt
  dessen Pfeil. Die Kapsel bleibt unten an ihrem Platz und wird nur kürzer.
- **Schnellroll-Griff:** in langen Reiselogbüchern erscheint beim Wischen rechts über der Kapsel ein Griff. Halten und ziehen springt
  durch das ganze Reiselogbuch, die Blase daneben zeigt den Tag (‚Tag 19 · Fr 20.03.‘) bzw. ‚Fazit‘, ‚Quartierliste‘, ‚Statistik‘.
  Nach 1,5 s Ruhe blendet er aus.
- **iPhone – Seitenwechsel:** ein Reiselogbuch schiebt sich von rechts über die Startliste, der Zurück-Knopf schiebt es wieder
  hinaus. **Zurück durch Wischen** nach rechts von überall im Reiselogbuch – die Seite folgt dem Finger; nicht ganz bis zur Hälfte
  gewischt, federt sie zurück. Senkrechtes Wischen rollt wie bisher, die Zeile ‚Reisemittel‘ lässt sich weiter seitlich wischen.
- **iPad hoch – Seitenleiste:** Wischen nach rechts von überall im Reiselogbuch holt die Seitenleiste herein, nach links wischen
  schiebt sie weg; panel-left und Antippen der Abdunkelung lassen sie gleiten. iPad quer bleibt wie bisher.
- **Prüfungen:** neu `ablauf-navigation.mjs` (alle Fälle von APD-61 in iPhone hoch und quer, iPad hoch und quer, hell und dunkel,
  ‚Bewegung reduzieren‘); `kapsel-iphone.mjs` mit den Pfeilen je Rollstand, dem Griff, den Marken und einem Reiselogbuch mit 365
  Tagen; Prüfungen, die nach ‚Zurück‘ bzw. dem Öffnen sofort messen, warten jetzt das Ende des Seitenwechsels ab.
  `ablauf-abspielen.mjs` überspringt Messungen ohne Kopf- und Suchzeile (die Ränder-Messungen aus P-63/9 – ihr Nachspielen tippte
  bei offenem Menü auf eine Kachel und war seit dem Ablegen nach 3.27.0 rot).

Testfälle P-64 (Schritt für Schritt, Zusammenarbeit allgemein 2.18.0). Link: https://g811141a.github.io/ReiseLogBuch/ – die Gesten
bitte in der **App vom Home-Bildschirm** prüfen (in Safari selbst gehört das Wischen vom linken Rand Safari).

**P-64/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.28.0 · erstellt am … · AppDesign 4.30.0‘.

**P-64/1 – Kapsel mit wirksamen Pfeilen (iPhone hoch)**
1. Ein langes Reiselogbuch öffnen (ganz oben).
2. Erwartet: unten rechts nur der Pfeil ‚Ans Ende‘.
3. Ein Stück nach unten wischen (mehr als eine halbe Bildschirmhöhe).
4. Erwartet: beide Pfeile; der untere Rand der Kapsel bleibt an derselben Stelle.
5. ‚Ans Ende‘ antippen.
6. Erwartet: das Reiselogbuch rollt ganz ans Ende, danach nur noch ‚Nach oben‘.

**P-64/2 – Schnellroll-Griff (iPhone hoch)**
1. Im langen Reiselogbuch kurz nach oben oder unten wischen.
2. Erwartet: rechts über der Kapsel erscheint ein runder Griff mit Doppelpfeil; nach etwa 1,5 s ohne Wischen blendet er aus.
3. Wischen, dann den Griff halten und langsam nach unten ziehen.
4. Erwartet: das Reiselogbuch springt mit, links neben dem Griff steht ‚Tag N · Wt TT.MM.‘ des Tages oben im Bild; ganz unten
   ‚Statistik‘; der Tag unter dem Finger öffnet sich nicht.
5. Den Griff ganz nach oben ziehen und loslassen.
6. Erwartet: ganz oben, der Griff blendet nach 1,5 s aus.

**P-64/3 – Schnellroll-Griff (iPad quer)**
1. Ein langes Reiselogbuch öffnen, wischen, den Griff halten und bis kurz vor das Ende ziehen.
2. Erwartet: die Blase zeigt nacheinander die Tage, dann ‚Fazit‘, ‚Quartierliste‘, ‚Statistik‘; Griff und Blase verdecken keine
   Kopfzeile und keine Kapsel.

**P-64/4 – Seitenwechsel (iPhone hoch)**
1. In der Startliste ein Reiselogbuch antippen.
2. Erwartet: das Reiselogbuch schiebt sich von rechts herein, die Liste weicht nach links.
3. Oben links den Zurück-Knopf (chevron-left) tippen.
4. Erwartet: das Reiselogbuch schiebt sich nach rechts hinaus; die Liste steht wie vorher, der eben geöffnete Eintrag ist blau.

**P-64/5 – Zurückwischen (iPhone hoch und quer)**
1. Ein Reiselogbuch öffnen und in der Mitte des Bildschirms langsam nach rechts wischen, kurz vor der Hälfte anhalten.
2. Erwartet: die Seite folgt dem Finger, links darunter ist die Startliste zu sehen.
3. Loslassen.
4. Erwartet: die Seite federt zurück, das Reiselogbuch bleibt offen.
5. Noch einmal nach rechts wischen, diesmal über die Hälfte bzw. kurz und schnell.
6. Erwartet: zurück in der Startliste.
7. Ein Reiselogbuch öffnen und senkrecht bzw. leicht schräg wischen.
8. Erwartet: es rollt, kein Zurück.

**P-64/6 – Vorrang (iPhone hoch)**
1. Im Reiselogbuch die Zeile ‚Reisemittel‘ (bei mehreren Reisemitteln) seitlich wischen.
2. Erwartet: die Zeile rollt seitlich, kein Zurück.
3. Wischen, dann den Schnellroll-Griff ziehen.
4. Erwartet: der Griff rollt, kein Zurück.
5. Suche öffnen (Lupe), Tastatur ist offen; in der Mitte nach rechts wischen.
6. Erwartet: die Tastatur geht zu und es geht zurück in die Startliste.

**P-64/7 – Seitenleiste per Wischen (iPad hoch)**
1. Ein Reiselogbuch öffnen (die Seitenleiste geht zu).
2. In der Mitte des Reiselogbuchs nach rechts wischen.
3. Erwartet: die Seitenleiste folgt dem Finger, dahinter dunkelt es ab; losgelassen über der Hälfte bleibt sie offen.
4. Auf der Seitenleiste nach links wischen.
5. Erwartet: sie geht weg.
6. panel-left oben links tippen, dann daneben auf die Abdunkelung tippen.
7. Erwartet: die Seitenleiste gleitet herein bzw. hinaus.

**P-64/8 – iPad quer unverändert**
1. Im Reiselogbuch nach rechts und auf der Seitenleiste nach links wischen.
2. Erwartet: nichts bewegt sich, die Seitenleiste bleibt fest; panel-left blendet sie wie bisher aus und ein.

**P-64/9 – ‚Bewegung reduzieren‘ (iPhone hoch)**
1. In den Einstellungen → Bedienungshilfen → Bewegung → ‚Bewegung reduzieren‘ einschalten, die App öffnen.
2. Ein Reiselogbuch öffnen und mit dem Zurück-Knopf zurück.
3. Erwartet: die Seiten blenden über statt zu schieben; auch beim Zurückwischen blendet die Seite aus.
4. ‚Bewegung reduzieren‘ wieder ausschalten.

**P-64/10 – VoiceOver (iPhone hoch, wenn du magst)**
1. VoiceOver einschalten, im Reiselogbuch den Griff ansteuern (nach dem Wischen rechts).
2. Erwartet: VoiceOver sagt ‚Schnell rollen, Regler‘ und den Tag; mit einem Finger nach oben bzw. unten wischen springt einen Tag.
3. Mit zwei Fingern ein ‚Z‘ zeichnen.
4. Erwartet: zurück in die Startliste (falls nicht: bitte melden – die Z-Geste ist im Web nicht belegt).

## 3.27.0 – 22.10.2026

Reiselogbuch 3.27.0 · AppDesign 4.29.0 (Designrichtlinie allgemein 4.29.0) · Designrichtlinie Reiselogbuch 3.27.0 · Zusammenarbeit allgemein 2.18.0

**AppDesign APD-63 Paket C** (dein Ja vom 22.10.2026): vier kleine Verbesserungen nach dem Vorbild von Apple, alle als allgemeine
Regeln in AppDesign 4.29.0.

- **Suche ohne Akzente:** ‚Zurich‘ findet ‚Zürich‘, ‚Sao Paulo‘ findet ‚São Paulo‘, ‚cafe creme‘ findet ‚Café Crème‘ – im Reiselogbuch
  und über alle Reiselogbücher; markiert wird das Wort, wie es dasteht. ‚Strasse‘ findet ‚Straße‘ weiterhin nicht (ß ist ein eigener
  Buchstabe).
- **ⓧ in Feldern:** Titel, Teilnehmer, Ort, Quartier und Gesamtausgaben zeigen beim Schreiben rechts ein graues ⓧ, sobald etwas
  drinsteht. Antippen leert das Feld, die Tastatur bleibt offen.
- **Schalter von Safari:** die Schalter in ‚Reiselogbuch bearbeiten‘ (Spalten, Quartierliste) sind jetzt Safaris eigene Schalter –
  im Aussehen deiner iOS-Version, der Knopf gleitet und lässt sich ziehen, das iPhone gibt beim Umschalten ein leichtes Klicken
  (Haptik), VoiceOver sagt ‚Schalter‘.
- **Sichere Ränder:** Fenster am iPad enden über der Home-Leiste (vorher reichten sie 10 px darunter); am iPhone quer stehen das Menü
  der Startliste und die Sprechblase ‚Backup laden‘ nicht mehr in der Aussparung bzw. unter der Home-Leiste, und der Abgleichbericht
  lässt sich quer ganz bis neben die Aussparung wischen (vorher blieben rechts 32 px darunter). Die Prüfungen setzen
  dafür jetzt echte Gerätewerte. Der Messmodus nennt in der ersten Zeile die Ränder deines Geräts (‚Ränder …‘).
- **Prüfungen:** `regeln-ablauf.mjs` mit dem ⓧ (Titel, Teilnehmer, Ort, Quartier, Gesamtausgaben), `ablauf-suche-woerter.mjs` mit
  ‚Zürich‘ und ‚Café Crème‘, `hig.mjs` mit den sicheren Rändern und den Schaltern in jeder Ansicht.

Testfälle P-63 (Schritt für Schritt, Zusammenarbeit allgemein 2.18.0). Link: https://g811141a.github.io/ReiseLogBuch/

**P-63/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen
   (Home-Bildschirm bzw. https://g811141a.github.io/ReiseLogBuch/).
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.27.0 · erstellt am … · AppDesign 4.29.0‘.

**P-63/1 – Suche ohne Akzente im Reiselogbuch (iPad quer)**
1. Ein Reiselogbuch öffnen, in dem ein Wort mit Akzent vorkommt (z. B. ‚Zürich‘, ‚Café‘, ‚São Paulo‘).
2. Lupe tippen und das Wort ohne Akzent eintippen (z. B. ‚zurich‘).
3. Erwartet: die Tage mit dem Wort bleiben stehen, das Wort ist gelb markiert, wie es dasteht (‚Zürich‘), daneben ‚1 von N‘.

**P-63/2 – Suche ohne Akzente über alle Reiselogbücher (iPhone hoch)**
1. In der Startliste ‚Reiselogbücher‘ die Lupe tippen.
2. Dasselbe Wort ohne Akzent eintippen.
3. Erwartet: das Reiselogbuch mit dem Wort bleibt stehen, auf seiner Kachel ‚N Treffer‘; Antippen öffnet es mit gefüllter Suche.

**P-63/3 – ⓧ im Feld (iPhone hoch)**
1. Ein Reiselogbuch öffnen und einen Tag mit Quartier antippen.
2. Ins Feld ‚Quartier‘ tippen.
3. Erwartet: rechts im Feld ein graues ⓧ.
4. ⓧ antippen.
5. Erwartet: das Feld ist leer, der Cursor bleibt darin, die Tastatur bleibt offen; das Häkchen oben rechts wird blau.
6. x (Abbrechen) tippen, ‚Änderungen verwerfen‘ wählen.
7. Erwartet: das Quartier steht wieder wie vorher.

**P-63/4 – ⓧ im Pflichtfeld (iPad quer)**
1. Im Reiselogbuch oben ‚…‘ → ‚Einstellungen‘ tippen.
2. Ins Feld ‚Reisetitel‘ tippen, ⓧ antippen, dann neben das Feld tippen.
3. Erwartet: unter dem Feld rot die Fehlermeldung, das Feld rot umrandet.
4. x (Abbrechen) tippen, ‚Änderungen verwerfen‘ wählen.
5. Erwartet: der Reisetitel ist unverändert.

**P-63/5 – Schalter von Safari (iPhone hoch)**
1. Im Reiselogbuch oben ‚…‘ → ‚Einstellungen‘ tippen, nach unten zu den Spalten rollen.
2. Den Schalter ‚Spalte 🍽️🍷☕️ ‚Essen und Trinken‘‘ antippen, dann zurück; danach den Knopf mit dem Finger hin und her ziehen.
3. Erwartet: Schalter im Aussehen deiner iOS-Version, ein grün, aus grau; der Knopf gleitet, lässt sich ziehen, und das iPhone gibt
   beim Umschalten ein leichtes Klicken.
4. x (Abbrechen) tippen, ‚Änderungen verwerfen‘ wählen.

**P-63/6 – Schalter hell und dunkel (iPad quer)**
1. Im Reiselogbuch oben ‚…‘ → ‚Darstellung‘ → ‚Dunkel‘, dann ‚…‘ → ‚Einstellungen‘.
2. Die Schalter der Spalten ansehen, einen umschalten.
3. Erwartet: Schalter gut zu sehen, ein grün, aus dunkelgrau; wieder hell einstellen (bzw. ‚Automatisch‘) – ebenso gut zu sehen.
4. x (Abbrechen) tippen, ‚Änderungen verwerfen‘ wählen.

**P-63/7 – Fenster über der Home-Leiste (iPad quer)**
1. Ein Reiselogbuch öffnen und einen Tag antippen.
2. Erwartet: das Fenster endet unten über dem Home-Strich (mit etwas Abstand), nichts darin liegt unter dem Strich.

**P-63/8 – Menü und Sprechblase neben der Aussparung (iPhone quer)**
1. iPhone quer halten, die Startliste ‚Reiselogbücher‘ zeigen.
2. Oben rechts auf ‚…‘ tippen.
3. Erwartet: das Menü steht ganz neben der Aussparung (Dynamic Island) bzw. dem Rand, nichts davon darunter; dann ‚Backup laden‘
   tippen – die Sprechblase endet über dem Home-Strich. Mit ‚Abbrechen‘ schließen. Danach das iPhone andersherum drehen und
   dasselbe ansehen.

**P-63/9 – Ränder messen (iPhone hoch und quer)**
1. iPhone hoch: in der Startliste ‚…‘ → ‚Messung starten‘, gleich danach ‚…‘ → ‚Messung beenden und teilen‘, die Datei an Claude
   schicken (z. B. in den Chat).
2. Dasselbe quer.
3. Erwartet: in der ersten Zeile jeder Datei ‚Ränder o/u/l/r‘ mit den Werten deines iPhones (z. B. hoch ‚Ränder 0/34/0/0‘) –
   Claude übernimmt sie in die Prüfung.

## 3.26.2 – 21.10.2026

Reiselogbuch 3.26.2 · AppDesign 4.28.2 (Designrichtlinie allgemein 4.28.2) · Designrichtlinie Reiselogbuch 3.26.2 · Zusammenarbeit allgemein 2.17.0

**AppDesign APD-39 Konsolidierung:** nur Texte – die App funktioniert genau wie 3.26.1; sie lädt die neue Fassung AppDesign 4.28.2
(darin nur die neu geordneten Regeln, die Bausteine sind dieselben).

- **Designrichtlinie Reiselogbuch 3.26.2:** enthält nur noch die drei Abweichungen (Maps-Links der Lokale 19 px, Wetter am iPhone
  40 px, feste Spaltenanteile der Ausgabe) und die Feldnamen des Abgleichberichts.
- **PROMPT.md** ist jetzt eine gegliederte Funktionsbeschreibung (1 Zweck und Rahmen · 2 Begriffe, Texte und Icons · 3 Reisen · 4
  iPad · 5 iPhone · 6 Suche · 7 Tageserfassung · 8 Quartier und Maps-Links · 9 Abschluss · 10 Ausgabe · 11 Backup, Abgleich,
  Offline, Messung) mit allen Ausprägungen aus der bisherigen Richtlinie; überholte Stellen dem gebauten Stand angeglichen (z. B.
  ‚erfasst‘ ohne Essen, Treffer unter der Suchzeile, Maps-Link endet an ‚ – ‘, Komma, Doppelpunkt, Klammer).
- `CLAUDE.md` 3.6.0 und `tests/README.md` (jede Prüfung mit ihrer Regel, sieben fehlende Prüfungen ergänzt).

Testfälle P-62 (Schritt für Schritt, Zusammenarbeit allgemein 2.17.0). Link: https://g811141a.github.io/ReiseLogBuch/

**P-62/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen
   (Home-Bildschirm bzw. https://g811141a.github.io/ReiseLogBuch/).
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.26.2 · erstellt am … · AppDesign 4.28.2‘.

**P-62/1 – App unverändert (Stichprobe)**
1. Ein Reiselogbuch öffnen und einen Tag antippen.
2. Im Fenster ‚Ort‘ antippen, etwas tippen, Häkchen tippen.
3. Erwartet: alles wie in 3.26.1 – die Tastatur geht beim ersten Mal auf, nichts springt, der Tag zeigt den Eintrag.

## 3.26.1 – 21.10.2026

Reiselogbuch 3.26.1 · AppDesign 4.28.1 (Designrichtlinie allgemein 4.28.1) · Designrichtlinie Reiselogbuch 3.26.1 · Zusammenarbeit allgemein 2.16.0

Korrektur aus P-60 (AppDesign APD-36): Beim Antippen eines Felds sprangen Kopfzeile, Suchzeile, Seitenleiste und Fenster um die ganze
Tastaturhöhe. Jetzt rollt das Feld beim Antippen in die obere Hälfte, und Safari verschiebt nichts mehr – wie Muster 9 am Gerät. In
der Nachbildung behoben, **am Gerät zu bestätigen** (P-61, mit Messmodus).

- **Tastatur ohne Springen:** Tippst du ein Feld an (im Fenster eines Tages, Gesamtausgaben, Titel …), rollt der Inhalt bzw. das
  Fenster es einmal in die obere Hälfte; die Tastatur geht beim ersten Antippen auf, Kopfzeile, Suchzeile, Seitenleiste und Fenster
  bleiben stehen, das Feld springt nicht. Das iPad-Fenster gleitet mit der Tastatur sanft hoch und wieder zurück.
- **Nach dem Schließen der Tastatur** bleibt kein leerer Platz unter dem Inhalt stehen: ‚Ans Ende‘ endet wie vorher.
- **‚Nach oben‘ / ‚Ans Ende‘ bei offener Tastatur:** ein Antippen genügt (vorher zwei).
- **iPad, Tastatur-Taste:** schließt die Tastatur; erneutes Antippen des Felds ist wieder ruhig.
- **iPhone quer: niedrige Leisten** (neue allgemeine Regel R-2.4): Kopfzeile, Suchzeile und Fensterkopf sind quer 32 statt 44 px
  hoch, wie in den Apps von Apple – so bleibt über der Tastatur mehr Platz.
- **Prüfungen:** `ablauf-tastatur-still.mjs` prüft jedes Bild in allen vier Lagen (iPhone hoch und quer, iPad quer und hoch):
  Fenster ‚Ort‘ und Wechsel, Gesamtausgaben, Tastatur-Taste am iPad, ‚Nach oben‘ bei offener Tastatur, Wischen über das Feld,
  ein Reiselogbuch mit nur einem Tag – gegen 3.26.0 rot (177 Fehler), jetzt grün; die drei Messungen laufen weiter mit (APD-36/T-8).
- **Warum die Prüfung es übersehen hatte:** sie prüfte nur den Zustand am Ende, nicht jedes Bild, und die Nachbildung von Safari
  kannte das Verschieben bei Feldern in Fenstern nicht.
- Intern: feste Fassung AppDesign 4.28.1; Designrichtlinie Reiselogbuch 3.26.1.

Testfälle P-61 (Schritt für Schritt, Zusammenarbeit allgemein 2.16.0). Link: https://g811141a.github.io/ReiseLogBuch/

**P-61/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen
   (Home-Bildschirm bzw. https://g811141a.github.io/ReiseLogBuch/).
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.26.1 · erstellt am … · AppDesign 4.28.1‘.

**P-61/1 – iPhone hoch (mit Messung)**
1. In der Startliste ‚…‘ → ‚Messung starten‘ tippen, dann ein langes Reiselogbuch öffnen.
2. Einen Tag antippen, im Fenster ‚Ort‘ antippen. Erwartet: das Fenster rollt einmal, die Tastatur geht beim ersten Mal auf,
   Fensterkopf und Kopfzeile stehen still, ‚Ort‘ steht über der Tastatur.
3. ‚Fertig‘ (Häkchen) tippen, dann ‚Ans Ende‘ und ‚Gesamtausgaben‘ antippen. Erwartet: das Feld rollt einmal nach oben, nichts
   springt, die Zifferntastatur ist offen.
4. Bei offener Tastatur einmal ‚Nach oben‘ tippen. Erwartet: die Tastatur geht zu und der Inhalt rollt ganz nach oben – ein Antippen.
5. ‚Ans Ende‘ tippen. Erwartet: das Ende steht wie in Schritt 3, kein leerer Platz darunter.
6. Startliste ‚…‘ → ‚Messung beenden und teilen‘ → an Claude schicken.

**P-61/2 – iPhone quer**
1. iPhone quer drehen. Erwartet: Kopfzeile niedriger als hoch (wie in den Apps von Apple quer).
2. Einen Tag antippen, ‚Ort‘ antippen. Erwartet: Fensterkopf steht still, ‚Ort‘ steht über der Tastatur.
3. ‚Fertig‘ tippen, ‚Ans Ende‘, ‚Gesamtausgaben‘ antippen. Erwartet: nichts springt, das Feld steht über der Tastatur.

**P-61/3 – iPad (quer, mit Messung)**
1. Seitenleiste ‚…‘ → ‚Messung starten‘, ein langes Reiselogbuch öffnen.
2. Einen Tag antippen, ‚Ort‘ antippen. Erwartet: das Fenster gleitet sanft nach oben, Kopfzeile und Seitenleiste stehen still,
   die Tastatur geht beim ersten Mal auf.
3. Tastatur-Taste (unten rechts auf der Tastatur) tippen. Erwartet: die Tastatur geht zu, das Fenster gleitet zurück in die Mitte.
4. ‚Ort‘ erneut antippen. Erwartet: wie in Schritt 2, nichts springt.
5. ‚Fertig‘ tippen, ‚Ans Ende‘, ‚Gesamtausgaben‘ antippen, dann bei offener Tastatur einmal ‚Nach oben‘. Erwartet: nichts springt;
   ‚Nach oben‘ schließt die Tastatur und rollt mit einem Antippen ganz nach oben.
6. Seitenleiste ‚…‘ → ‚Messung beenden und teilen‘ → an Claude schicken.

## 3.26.0 – 20.10.2026

Reiselogbuch 3.26.0 · AppDesign 4.28.0 (Designrichtlinie allgemein 4.28.0) · Designrichtlinie Reiselogbuch 3.26.0 · Zusammenarbeit allgemein 2.14.1

Fehler aus deiner Messung iPhone quer vom 19.10.2026 (RLB-97, AppDesign APD-35): Beim Antippen von Gesamtausgaben verdeckte die
Tastatur das Feld. Jetzt rollt der Inhalt, bis das Feld ganz sichtbar über der Tastatur steht. Dazu spielt eine neue Prüfung deine
Messung nach (AppDesign APD-31). In der Nachbildung behoben, **am Gerät zu bestätigen** (P-60).

- **Gesamtausgaben über der Tastatur:** Tippst du in das Feld Gesamtausgaben (ganz unten im Reiselogbuch), rollt der Inhalt, bis
  es 16 px über der Tastatur steht – am iPhone hoch und quer und am iPad (allgemeine Regel R-4.5). Ist die Suchzeile offen und das
  iPhone quer, bleibt dafür zu wenig Platz: dann steht das Feld direkt unter der Suchzeile, ganz sichtbar.
- **Prüfungen:** `ablauf-feld-tastatur.mjs` stellt den Ablauf der Messung nach (‚Ans Ende‘, Feld am unteren Rand antippen,
  Zifferntastatur, Safari-Modell) – gegen 3.25.1 rot, jetzt grün. `ablauf-abspielen.mjs` spielt die Messdatei selbst nach: Kopf-
  und Suchzeile und Fokus wie am Gerät, nach dem Antippen Gesamtausgaben über der Tastatur; eine um 20 px verschobene Messung
  wird rot (Gegenprobe).
- **Warum die Prüfung es übersehen hat:** sie tippte Gesamtausgaben an, maß aber nicht, ob das Feld über der Tastatur zu sehen ist;
  die Nachbildung von Safari kannte das Verschieben des sichtbaren Bereichs zum Feld nicht.
- **Datumsfelder:** bleiben wie bisher (RLB-95 (3) entfällt, AppDesign APD-26).
- Intern: feste Fassung AppDesign 4.28.0; Designrichtlinie Reiselogbuch 3.26.0.

Testfälle P-60 (Schritt für Schritt, Zusammenarbeit allgemein 2.12.0). Link: https://g811141a.github.io/ReiseLogBuch/

**P-60/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen
   (Home-Bildschirm bzw. https://g811141a.github.io/ReiseLogBuch/).
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.26.0 · erstellt am … · AppDesign 4.28.0‘.

**P-60/1 – iPhone quer: Gesamtausgaben (Ablauf deiner Messung)**
1. iPhone quer drehen, ein langes Reiselogbuch öffnen.
2. ‚Ans Ende‘ (Kapsel unten rechts) tippen. Erwartet: unten stehen Fazit und das Feld Gesamtausgaben.
3. In das Feld Gesamtausgaben tippen. Erwartet: die Zifferntastatur geht auf, das Feld steht ganz sichtbar knapp über der
   Tastatur; die Kopfzeile bleibt oben stehen.
4. Einen Betrag tippen, z. B. 4850. Erwartet: die Ziffern erscheinen im Feld, das Feld bleibt sichtbar.
5. Die Tastatur schließen (Eingabetaste bzw. ‚Fertig‘). Erwartet: im Feld steht ‚4.850,00‘, das Feld ist zu sehen, die Kopfzeile
   steht oben, nichts springt.

**P-60/2 – iPhone quer mit offener Suche**
1. Im selben Reiselogbuch die Lupe tippen und ein Wort tippen, das vorkommt (z. B. einen Ort); auf der Tastatur ‚Suchen‘ tippen.
   Erwartet: die Tastatur geht zu, die Suchzeile bleibt offen.
2. ‚Ans Ende‘ tippen, dann in das Feld Gesamtausgaben tippen. Erwartet: das Feld steht ganz sichtbar direkt unter der Suchzeile,
   über der Tastatur (es ist wenig Platz); Kopf- und Suchzeile bleiben stehen.
3. Die Tastatur schließen. Erwartet: Feld, Kopf- und Suchzeile sind zu sehen, nichts springt.

**P-60/3 – iPhone hoch**
1. iPhone hoch halten, ‚Ans Ende‘ tippen, in das Feld Gesamtausgaben tippen.
2. Erwartet: das Feld steht ganz sichtbar über der Tastatur, die Kopfzeile bleibt oben.
3. Die Tastatur schließen. Erwartet: das Feld ist zu sehen, nichts springt.

**P-60/4 – iPad (quer und hoch, Bildschirmtastatur)**
1. Ein langes Reiselogbuch öffnen, ‚Ans Ende‘ tippen, in das Feld Gesamtausgaben tippen.
2. Erwartet: das Feld steht ganz sichtbar über der Tastatur (am iPad nur am Gerät prüfbar – keine Messung der Tastatur).
3. Das iPad drehen und Schritt 1–2 wiederholen. Erwartet: ebenso.

**P-60/5 – Fenster unverändert**
1. Einen Tag öffnen und in das Feld ‚Ort‘ tippen.
2. Erwartet: wie bisher – das Feld steht über der Tastatur, die Kopfzeile des Fensters (x, Titel, Häkchen) ist zu sehen.

Ist etwas nicht ok: im Mehr-Menü ‚Messung starten‘, den Ablauf wiederholen, ‚Messung beenden und teilen‘ und die Datei im Chat
schicken.

## 3.25.1 – 19.10.2026

Reiselogbuch 3.25.1 · AppDesign 4.27.1 (Designrichtlinie allgemein 4.27.1) · Designrichtlinie Reiselogbuch 3.25.1 · Zusammenarbeit allgemein 2.12.0

Korrektur aus P-58/2 (RLB-96, AppDesign APD-33, Weg A): Am iPhone quer mit offener Tastatur verdeckte die Kapsel ‚Nach oben / Ans Ende‘
⌄ der Suche und ‚…‘ der Kopfzeile. Jetzt ist sie dort ausgeblendet und kommt nach dem Schließen der Tastatur wieder. In der
Nachbildung behoben, **am Gerät zu bestätigen** (P-59).

- **Kapsel ‚Nach oben / Ans Ende‘:** sie überdeckt nie Kopf- oder Suchzeile (allgemeine Regel R-3.2). Passt sie nicht ganz in den
  sichtbaren Inhalt unter der Suchzeile, ist sie ausgeblendet – am iPhone quer mit offener Tastatur. Hoch steht sie wie bisher über
  der Tastatur, am iPad ändert sich nichts.
- **Inhalt bei offener Tastatur quer:** er endet jetzt über der Tastatur (vorher ragte er 55 px darunter). Der Platz unter dem
  letzten Inhalt bleibt gleich.
- **Prüfungen:** `kapsel-iphone.mjs` stellt den Ablauf aus P-58/2 nach (iPhone quer, Suche offen, Tastatur auf, 126 px sichtbar,
  Safari-Modell) und prüft mit `checkFab` hoch und quer mit und ohne Suche: Kapsel schneidet keine Leiste, ⌃ ⌄ ⓧ und die
  Kopfzeile sind frei, nach dem Schließen ist die Kapsel wieder da; dazu nach jedem Schritt die neue Grundregel ‚Kapsel schneidet
  keine Leiste‘. Gegen 3.25.0 rot (18 Fehler), jetzt grün.
- **Warum die Prüfung es übersehen hat:** sie prüfte nur, ob die Kapsel über der Tastatur endet – am iPhone hoch und am iPad, nie quer
  und nie, ob sie dabei eine Leiste überdeckt.
- Intern: feste Fassung AppDesign 4.27.1; Designrichtlinie Reiselogbuch 3.25.1.

Testfälle P-59 (Schritt für Schritt, Zusammenarbeit allgemein 2.12.0). Link: https://g811141a.github.io/ReiseLogBuch/

**P-59/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen
   (Home-Bildschirm bzw. https://g811141a.github.io/ReiseLogBuch/).
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.25.1 · erstellt am … · AppDesign 4.27.1‘.

**P-59/1 – iPhone quer: Suche mit offener Tastatur (Ablauf aus P-58/2)**
1. iPhone quer drehen, ein langes Reiselogbuch öffnen. Erwartet: die Kapsel ‚Nach oben / Ans Ende‘ steht unten rechts.
2. Lupe tippen, die Tastatur geht auf. Erwartet: die Kapsel ist weg; Kopfzeile (Teilen, Lupe, ‚…‘) und Suchzeile mit ⌃ ⌄ sind
   frei, nichts liegt darüber.
3. „Sydney“ (oder ein Wort, das mehrmals vorkommt) tippen, dann ⌄ und ⌃ tippen. Erwartet: ⌄ springt zum nächsten, ⌃ zum
   vorigen Treffer; die Kapsel bleibt weg.
4. ⓧ tippen. Erwartet: das Feld ist leer, der Cursor bleibt darin, die Kapsel bleibt weg.
5. Die Tastatur schließen (auf der Tastatur ‚Suchen‘ tippen oder den Inhalt wischen). Erwartet: die Kapsel ist unten rechts
   wieder da.
6. ‚Ans Ende‘ und ‚Nach oben‘ tippen. Erwartet: der Inhalt rollt ganz nach unten bzw. ganz nach oben; unten ist der letzte Inhalt
   ganz zu sehen, die Kapsel verdeckt ihn nicht.

**P-59/2 – iPhone hoch: Suche mit offener Tastatur**
1. iPhone hoch halten, ein langes Reiselogbuch öffnen, Lupe tippen (die Tastatur geht auf).
2. Erwartet: die Kapsel steht rechts über der Tastatur, unter der Suchzeile; sie verdeckt weder Kopf- noch Suchzeile.
3. ‚Ans Ende‘ tippen, dann ‚Nach oben‘. Erwartet: der Inhalt rollt ganz nach unten bzw. ganz nach oben, Kopf- und Suchzeile
   bleiben stehen.
4. Die Tastatur schließen. Erwartet: die Kapsel steht wieder unten rechts.

**P-59/3 – iPad quer und hoch: unverändert**
1. Ein langes Reiselogbuch öffnen. Erwartet: die Kapsel steht unten rechts.
2. Lupe tippen (Tastatur auf, falls keine externe Tastatur angeschlossen ist). Erwartet: die Kapsel steht über der Tastatur und
   verdeckt nichts.
3. Die Tastatur schließen, ‚Ans Ende‘ tippen. Erwartet: der letzte Tag ist ganz zu sehen, darunter etwas Platz – wie bisher.
4. iPad hoch drehen und Schritte 1–3 wiederholen. Erwartet: wie quer.

## 3.25.0 – 19.10.2026

Reiselogbuch 3.25.0 · AppDesign 4.27.0 (Designrichtlinie allgemein 4.27.0) · Designrichtlinie Reiselogbuch 3.25.0 · Zusammenarbeit allgemein 2.12.0

Umbau B (AppDesign APD-28, Variante B1) und Suche nach oben (APD-29): Die Seite rollt nicht mehr, nur noch der Inhalt unter Kopf- und
Suchzeile. Damit hat Safari beim Tippen nichts mehr zu verschieben – das Zittern nach ⓧ ist in der Nachbildung weg, **am Gerät zu
bestätigen** (P-58).

- **Nur der Inhalt rollt:** Kopfzeile (mit Suchzeile) steht als feste Zeile oben, darunter rollt der Inhalt (Tage, Fazit,
  Quartierliste, Statistik). Bei offener Tastatur endet der Inhalt über ihr – das letzte Ergebnis lässt sich bis über die Tastatur
  rollen. Der Tabellenkopf haftet weiter unter der Kopfzeile.
- **Suche öffnen (Lupe) und ⓧ rollen den Inhalt ganz nach oben** (iPad und iPhone); nach ⓧ bleibt der Cursor im Suchfeld.
- **Nach oben / Ans Ende** rollen den Inhalt und stehen bei offener Tastatur über ihr.
- Treffer, Öffnen (erster fehlender Tag unter dem Kopf), Drehen, Seitenleiste ein/aus und ‚Liste steht still‘ nach einem Fenster
  arbeiten wie bisher, jetzt mit dem Inhalt statt der ganzen Seite.
- **Bewusst anders (deine Entscheidung 19.10.2026):** Antippen der Statusleiste rollt nicht mehr nach oben – dafür gibt es ‚Nach oben‘.
- **Messmodus:** neue Spalte `inh` (Rollstand des Inhalts); die Spalte für den ersten Tag heißt jetzt `tag`.
- **Prüfungen:** `ablauf-suche-iphone.mjs` (Ablauf P-57 unter dem Safari-Modell) ist grün – gegen 3.24.0 war sie rot (±120 px hoch,
  21 px quer nach ⓧ); neu in `regeln-ablauf.mjs`: Suche öffnen und ⓧ nach oben, Nach oben / Ans Ende im Inhalt und über der Tastatur,
  Drucken der ganzen Ausgabe (PDF mehrseitig); alle Prüfungen rollen über den Rollbereich; Grundregel ‚Seite rollt nie‘ nach jedem
  Schritt.
- Intern: feste Fassung AppDesign 4.27.0 (Ja vom 19.10.2026); Designrichtlinie Reiselogbuch 3.25.0.

Testfälle P-58 (Schritt für Schritt, Zusammenarbeit allgemein 2.12.0). Link: https://g811141a.github.io/ReiseLogBuch/

**P-58/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen
   (Home-Bildschirm bzw. https://g811141a.github.io/ReiseLogBuch/).
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.25.0 · erstellt am … · AppDesign 4.27.0‘.

**P-58/1 – Tippen in der Suche am iPhone hoch (Ablauf wie P-57)**
1. Ein langes Reiselogbuch öffnen und bis etwa in die Mitte rollen.
2. Lupe tippen. Erwartet: der Inhalt springt ganz nach oben (Reiseteilnehmer sichtbar), Kopf- und Suchzeile bleiben, wo sie sind.
3. Langsam „Sydney“ (oder ein Wort, das mehrmals vorkommt) tippen. Erwartet: Kopf- und Suchzeile stehen still, der Inhalt rollt
   nach einer kurzen Pause zum ersten Treffer direkt unter der Suchzeile.
4. ⓧ tippen. Erwartet: das Feld ist leer, der Cursor bleibt darin, die Tastatur bleibt offen, der Inhalt steht ganz oben.
5. Noch einmal langsam dasselbe Wort tippen (hier zitterte es bisher ±120 px). Erwartet: Kopf- und Suchzeile stehen in jedem
   Augenblick still – kein Zucken, kein Springen.
6. Mit ⌃ ⌄ zwei Treffer weiter. Erwartet: der Treffer steht jeweils direkt unter der Suchzeile, die Leisten bewegen sich nicht.

**P-58/2 – Tippen in der Suche am iPhone quer**
1. iPhone quer drehen und P-58/1 Schritte 1–6 wiederholen.
2. Erwartet: wie P-58/1 – auch beim Öffnen der Tastatur und nach ⓧ kein Schub um eine halbe Zeile (bisher 21 px).

**P-58/3 – Wischen im Inhalt (iPad und iPhone)**
1. Ein langes Reiselogbuch öffnen, schnell nach unten und wieder nach oben wischen, auch über den oberen und unteren Rand hinaus.
2. Erwartet: der Inhalt rollt mit Schwung wie gewohnt und federt am Rand; Kopfzeile (und Seitenleiste am iPad) bewegen sich nie.
3. Lupe tippen, ein Wort mit vielen Treffern tippen, dann im Inhalt ganz nach unten wischen.
4. Erwartet: das erste Wischen schließt nur die Tastatur; danach rollt der Inhalt. Bei offener Tastatur liegen das Ende der Liste
   und die Kapsel ‚Nach oben / Ans Ende‘ über der Tastatur.
5. ‚Ans Ende‘, dann ‚Nach oben‘ tippen. Erwartet: der Inhalt rollt ganz nach unten bzw. ganz nach oben; ein kurzes Reiselogbuch
   (passt auf den Bildschirm) zeigt keine Kapsel.
6. Statusleiste oben antippen. Erwartet: nichts rollt (bewusst – dafür ‚Nach oben‘).

**P-58/4 – Liste steht still, Öffnen und Drehen (iPad und iPhone)**
1. In einem Reiselogbuch in die Mitte rollen, einen Tag antippen, im Fenster etwas schreiben, Häkchen tippen.
2. Erwartet: die Liste steht danach genau wie vorher, der Tag leuchtet kurz blau.
3. Drehen (quer ↔ hoch). Erwartet: oben steht derselbe Tag; ganz oben bleibt ganz oben, ganz unten bleibt ganz unten.
4. iPad quer: Seitenleiste aus- und einblenden. Erwartet: oben steht derselbe Tag.
5. Ein anderes Reiselogbuch mit fehlendem Tag öffnen. Erwartet: der erste fehlende Tag steht direkt unter dem Kopf (bzw. dem
   Tabellenkopf), hervorgehoben; ohne fehlenden Tag steht das Reiselogbuch ganz oben.
6. iPhone: zurück zur Startliste und wieder hinein. Erwartet: die Startliste steht wie vorher, die Kopfzeile bewegt sich nicht.

**P-58/5 – Drucken / PDF (iPad)**
1. Ein langes Reiselogbuch öffnen, Teilen (Pfeil) → ‚PDF‘.
2. Erwartet: das Drucken-Menü zeigt alle Seiten der Ausgabe (nicht nur einen Bildschirm), ohne Kopfzeile und Kapseln.

**P-58/6 – Neue Messung am iPhone (hoch, vom Home-Bildschirm)**
1. In der Startliste ‚…‘ → ‚Messung starten‘.
2. P-58/1 Schritte 1–5 ausführen.
3. ‚…‘ der Startliste (zurück mit ‹) → ‚Messung beenden und teilen‘ → im Teilen-Menü die Claude-App wählen (bzw. ‚In Dateien
   sichern‘ und die Datei im Chat anhängen).
4. Erwartet: das Teilen-Menü zeigt `messung-….txt`; in der Datei bleibt die Spalte `sy` immer 0, die Spalte `inh` ändert sich beim
   Rollen.

## 3.24.0 – 19.10.2026

Reiselogbuch 3.24.0 · AppDesign 4.26.0 (Designrichtlinie allgemein 4.26.0) · Designrichtlinie Reiselogbuch 3.24.0 · Zusammenarbeit allgemein 2.11.0

Messmodus (RLB-95 (1), allgemein AppDesign APD-27): bevor wir die Suche am iPhone umbauen (APD-28), misst die App auf deinem Gerät, was
Safari beim Tippen wirklich tut – statt dass ich es wieder errate.

- **Mehr-Menü der Seitenleiste bzw. Startliste:** nach ‚Backup laden‘ neu **‚Messung starten‘** (grau ‚Für Claude: Bewegungen
  aufzeichnen‘). Während der Messung steht dort **‚Messung beenden und teilen‘** mit ‚läuft · Minuten:Sekunden · Zeilen‘. Beenden
  öffnet das Teilen-Menü mit der Datei `messung-JJJJ-MM-TT-hhmm.txt`; brichst du ab, bleibt die Messung und kann noch einmal geteilt
  werden.
- **Was aufgezeichnet wird:** in jedem Bild, in dem sich etwas ändert, eine Zeile – Scrollstand, Seitenhöhe, Fensterhöhe, sichtbarer
  Bereich über der Tastatur (Höhe und Verschiebung), Lage von Kopf- und Suchzeile (Reiselogbuch und Liste), erster Tag, Rollstand der
  Liste, Fokus, hoch/quer; dazu jedes Ereignis (Fokus, Eingabe, Tippen, Rollen, Drehen, Neuaufbau). **Keine Texte:** von der Suche nur
  die Zahl der Buchstaben, keine Reisedaten.
- **Grenzen:** sonst ist der Messmodus ganz aus; er endet von selbst nach 5 Minuten bzw. 20 000 Zeilen; nichts wird gespeichert –
  neu laden verwirft die Messung.
- **Neue feste Prüfung `tests/ablauf-messung.mjs`:** iPad quer, iPhone hoch (dunkel) und quer, viele Tage und leere App – Start, Menü,
  keine Zeilen in Ruhe, Ereignisse, Werte wie auf der Seite, keine Texte (‚Rom‘, Reisetitel), Grenze, Datei, Neuladen. Gegenprobe:
  mit Texten in der Datei bzw. Zeilen in Ruhe rot.
- Intern: feste Fassung AppDesign 4.26.0 (gehoben mit deinem Ja); Designrichtlinie Reiselogbuch 3.24.0.

Testfälle P-57 (Schritt für Schritt, Zusammenarbeit allgemein 2.11.0).

**P-57/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.24.0 · erstellt am … · AppDesign 4.26.0‘; darüber ‚Messung starten‘ mit grauer
   Zeile ‚Für Claude: Bewegungen aufzeichnen‘.

**P-57/1 – Messung am iPhone hoch (vom Home-Bildschirm)**
1. In der Startliste ‚…‘ → ‚Messung starten‘.
2. Ein langes Reiselogbuch öffnen, bis etwa in die Mitte rollen, Lupe tippen.
3. Langsam 3–4 Buchstaben eines Worts tippen, das mehrmals vorkommt; kurz warten.
4. ⓧ tippen, dann wieder 3–4 Buchstaben tippen (hier zitterte es bisher am stärksten).
5. Mit ⌃ ⌄ einmal weiterspringen, dann die Suche schließen.
6. Zurück zur Startliste, Lupe tippen, 3 Buchstaben tippen, ⓧ, 2 Buchstaben.
7. ‚…‘ → ‚Messung beenden und teilen‘ → im Teilen-Menü die Claude-App wählen (bzw. ‚In Dateien sichern‘ und die Datei im Chat
   anhängen).
8. Erwartet: das Teilen-Menü zeigt `messung-….txt`; die App verhält sich während der Messung genau wie sonst.

**P-57/2 – Messung am iPhone quer**
1. iPhone quer drehen und P-57/1 Schritte 1–7 noch einmal (eigene Datei).
2. Erwartet: wie P-57/1.

**P-57/3 – Vergleich am iPad (Bildschirmtastatur)**
1. iPad quer: Seitenleiste ‚…‘ → ‚Messung starten‘.
2. Reiselogbuch öffnen, Lupe, 3–4 Buchstaben, ⓧ, 3–4 Buchstaben; Seitenleiste: Lupe, 3 Buchstaben, ⓧ.
3. ‚…‘ → ‚Messung beenden und teilen‘ → in den Chat.
4. Erwartet: wie P-57/1.

**P-57/4 – Abbrechen und Neuladen**
1. Messung starten, kurz rollen, ‚Messung beenden und teilen‘, im Teilen-Menü abbrechen.
2. ‚…‘ öffnen. Erwartet: ‚Messung beenden und teilen‘ mit ‚beendet · …‘ – noch einmal teilen geht.
3. Messung starten, App ganz schließen und neu öffnen, ‚…‘ öffnen. Erwartet: wieder ‚Messung starten‘.

## 3.23.1 – 19.10.2026 (Korrektur)

Reiselogbuch 3.23.1 · AppDesign 4.25.1 (Designrichtlinie allgemein 4.25.1) · Designrichtlinie Reiselogbuch 3.23.1 · Zusammenarbeit allgemein 2.10.1

Zwei Korrekturen aus deiner Rückmeldung vom 18.10.2026 (RLB-95, allgemein AppDesign APD-24 und APD-25).

- **Kopf- und Suchzeile stehen beim Tippen fest (iPhone):** bisher baute jeder Buchstabe die ganze Seite samt Suchfeld neu auf;
  Safari schloss dabei die Tastatur kurz und verschob den sichtbaren Bereich – die Leisten zitterten. Jetzt bleibt das Suchfeld
  dasselbe Feld mit Fokus, neu aufgebaut wird nur der Inhalt (Reiselogbuch, iPad-Tabelle, Seitenleiste und Startliste).
- **Markierung als Kreis:** die blaue Markierung von Lupe, Teilen und ‚…‘ (bei offener Suche bzw. offenem Menü) ist ein Kreis
  36 × 36 wie bei Wetter und Smileys – vorher 42 × 36, eiförmig (seit 2.3.0).
- **Neue feste Prüfung `tests/ablauf-suche-iphone.mjs`:** dein Ablauf (iPhone hoch und quer, hell und dunkel, Reiselogbuch mit 40
  Tagen, Mitte bzw. Ende der Seite, Tastatur offen, ‚Sydney‘ Buchstabe für Buchstabe); Lage von Kopf- und Suchzeile in jedem
  Bild, Safari einzeln und zusammen nachgebildet. Gegen 3.23.0 rot (Suchfeld ersetzt, Leiste springt 120 px), jetzt grün. Dazu
  prüfen alle Suchen, dass das Feld beim Tippen und Löschen bleibt, und die Grundregel ‚rund ist ein Kreis‘.
- **Warum die Prüfungen es übersehen haben:** die Suche wurde nur mit fertigem Ergebnis geprüft, nicht Bild für Bild beim
  Tippen, und Safari nur einzeln nachgebildet – das Zittern zeigt sich erst, wenn alles zusammenkommt; bei der Markierung wurde
  nur geprüft, dass sie im Rand liegt, nicht ihre Form.
- Intern: Seitenleiste und Backup-Kachel binden ihre Schaltflächen mit `onclick` (ein beibehaltenes Element bekommt sonst die
  Aktion doppelt). Feste Fassung AppDesign 4.25.1 (gehoben mit deinem Ja); Designrichtlinie Reiselogbuch 3.23.1.

Testfälle P-56 (Schritt für Schritt, Zusammenarbeit allgemein 2.10.1).

**P-56/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.23.1 · erstellt am … · AppDesign 4.25.1‘.

**P-56/1 – Suchen ohne Zittern (iPhone hoch)**
1. Ein langes Reiselogbuch öffnen und bis etwa in die Mitte rollen.
2. Lupe tippen, langsam ein Wort tippen, das mehrmals vorkommt (z. B. ein Ort).
3. Erwartet: Kopfzeile und Suchzeile stehen bei jedem Buchstaben still; die Tage darunter werden gefiltert.
4. Schnell weitertippen und mit der Löschtaste wieder löschen. Erwartet: ebenfalls kein Zittern, die Tastatur bleibt offen.
5. ⓧ tippen. Erwartet: das Feld ist leer, der Cursor bleibt im Feld, die Tastatur bleibt offen.

**P-56/2 – Suchen ohne Zittern (iPhone quer und Startliste)**
1. iPhone quer drehen, im Reiselogbuch wie P-56/1 tippen. Erwartet: nichts zittert.
2. Zurück zur Startliste, dort die Lupe tippen und ein Wort tippen. Erwartet: Kopf und Suchzeile der Startliste stehen still,
   die Kacheln werden gefiltert.

**P-56/3 – Suchen am iPad (unverändert)**
1. iPad quer: Reiselogbuch öffnen, Lupe, ein Wort tippen. Erwartet: wie bisher – sofort gelb, nach der Pause steht der erste
   Treffer unter der Suchzeile.
2. Seitenleiste: Lupe, ein Wort tippen, Backup-Kachel unten einmal tippen. Erwartet: genau ein Backup (nicht zwei).

**P-56/4 – Markierung als Kreis (iPad und iPhone)**
1. Im Reiselogbuch die Lupe tippen. Erwartet: die Lupe ist blau hinterlegt – als **Kreis**, nicht eiförmig.
2. ‚…‘ tippen. Erwartet: auch ‚…‘ als Kreis hinterlegt, solange das Menü offen ist; Teilen genauso.
3. Seitenleiste bzw. Startliste: Lupe tippen. Erwartet: Kreis.
4. Hell und dunkel ansehen. Erwartet: in beiden ein Kreis, gleich groß wie die Markierung bei Wetter und Smileys im Fenster ‚Tag‘.

## 3.23.0 – 18.10.2026

Reiselogbuch 3.23.0 · AppDesign 4.25.0 (Designrichtlinie allgemein 4.25.0) · Designrichtlinie Reiselogbuch 3.23.0 · Zusammenarbeit allgemein 2.10.1

Suchen mit mehreren Wörtern (RLB-93, allgemein AppDesign APD-21) und die Lupe am Ende der Kapsel (APD-22).

- **Mehrere Wörter:** ‚sydney opera‘ findet ein Reiselogbuch, wenn **beide Wörter irgendwo darin** vorkommen – auch an
  verschiedenen Tagen (deine Wahl: Einheit = Reiselogbuch); Reihenfolge und Groß/klein egal. Gezeigt werden die Tage mit
  mindestens einem der Wörter, **alle Wörter sind gelb markiert und gezählt**, ‚1 von N‘ und ⌃ ⌄ laufen durch alle.
- **„…“ = genaue Wortfolge:** ‚„Opera House“ sydney‘ sucht die Folge ‚Opera House‘ und dazu ‚sydney‘.
- **Zentrale Liste:** gleiche Regel – ‚N Treffer‘ je Reiselogbuch wie ‚1 von N‘ nach dem Öffnen; beide Suchfelder laufen 1:1 mit.
- **Lupe am Ende:** Kopf der Seitenleiste bzw. Startliste jetzt [+ | Lupe | …] (vorher [Lupe | + | …]); im Reiselogbuch
  unverändert [Teilen | Lupe | …].
- **Neue feste Prüfung `tests/ablauf-suche-woerter.mjs`:** S1–S15 im Reiselogbuch (ein Wort, zwei Wörter, umgekehrt, verschiedene
  Felder und Tage, fehlendes Wort, Leerzeichen, doppelt, Überlappung, „…“), Pfeile ohne Umlauf, Liste mit zwei Wörtern, ‚Keine
  Treffer‘, Lupe am Ende; iPad quer und hoch, iPhone hoch und quer, hell und dunkel. Gegenprobe mit 3.22.0: rot.
- Feste Fassung AppDesign 4.25.0 (gehoben mit deinem Ja); Designrichtlinie Reiselogbuch 3.23.0.

Testfälle P-55 (Schritt für Schritt, Zusammenarbeit allgemein 2.10.1).

**P-55/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.23.0 · erstellt am … · AppDesign 4.25.0‘.

**P-55/1 – Lupe am Ende (iPad und iPhone)**
1. Kopf der Seitenleiste (iPad) bzw. der Startliste (iPhone) ansehen.
2. Erwartet: Kapsel [+ | Lupe | …] – die Lupe direkt vor ‚…‘.
3. Ein Reiselogbuch öffnen. Erwartet: Kapsel [Teilen | Lupe | …] wie bisher.

**P-55/2 – Zwei Wörter im Reiselogbuch (iPad quer)**
1. Ein Reiselogbuch öffnen, Lupe, zwei Wörter eingeben, die an **verschiedenen** Tagen stehen (z. B. ein Ort und ein Essen).
2. Erwartet: es bleiben die Tage mit einem der Wörter; beide Wörter gelb; ‚1 von N‘ zählt alle Markierungen.
3. ⌄ mehrmals tippen. Erwartet: springt durch alle Markierungen beider Wörter, am Ende kein Sprung zurück zum ersten.
4. Die Wörter umgekehrt eingeben. Erwartet: dasselbe Ergebnis.
5. Ein Wort dazu, das in diesem Reiselogbuch nicht vorkommt. Erwartet: ‚0‘, keine Tage.

**P-55/3 – Genaue Folge „…“ (iPad)**
1. Zwei Wörter, die im Verlauf direkt hintereinander stehen, in Anführungszeichen eingeben (z. B. „Opera House“).
2. Erwartet: nur Stellen, wo genau diese Folge steht, sind gelb – als eine Markierung.
3. Die beiden Wörter vertauscht in Anführungszeichen. Erwartet: ‚0‘.

**P-55/4 – Zentrale Liste (iPad und iPhone)**
1. In der Seitenleiste bzw. Startliste die Lupe tippen, zwei Wörter eingeben, die in einem Reiselogbuch beide vorkommen.
2. Erwartet: nur Reiselogbücher mit beiden Wörtern; jede Kachel ‚N Treffer‘.
3. Eines antippen. Erwartet: die Suche ist gefüllt, ‚1 von N‘ mit demselben N.
4. iPad: beide Suchfelder offen, im einen tippen (mit Leerzeichen). Erwartet: das andere zeigt genau dasselbe.

**P-55/5 – Tippen und Diktieren (iPhone hoch)**
1. Mit der Bildschirmtastatur ‚sydney ‘ tippen (iOS setzt nach einem Wort-Vorschlag ein Leerzeichen), dann ein zweites Wort.
2. Erwartet: nach dem Leerzeichen bleibt alles wie mit einem Wort, mit dem zweiten Wort wird weiter gefiltert.
3. Zwei Wörter diktieren. Erwartet: gleich.

## 3.22.0 – 18.10.2026

Reiselogbuch 3.22.0 · AppDesign 4.24.0 (Designrichtlinie allgemein 4.24.0) · Designrichtlinie Reiselogbuch 3.22.0 · Zusammenarbeit allgemein 2.9.0

Zwei Wünsche vom 18.10.2026: der erfasste Tag fällt nach dem Fenster deutlicher auf, und im Verlauf gibt es zwei neue Vorschläge.

- **Hervorhebung länger (allgemein, AppDesign 4.24.0, APD-23):** nach dem Fenster ‚Tag‘ bleibt die Zeile bzw. der Kasten **2 s voll
  blau** und blendet in 1 s aus (vorher ~1 s); ‚Bewegung reduzieren‘: 2 s ohne Ausblenden; öffnest du gleich den nächsten Tag,
  endet sie sofort.
- **Verlauf im Fenster ‚Tag‘ (RLB-94):** nach ‚Freetour …‘ neu **‚Tour …‘** (wie die anderen: ‚Tour ‘ als eigene Zeile an der
  Cursorstelle, danach groß weiter) und **‚Sonstiges …‘**: fügt **am Anfang** des Felds eine leere Zeile ein und setzt den
  Cursor dorthin – ist die erste Zeile schon leer, keine zweite. Die Vorschläge brechen wie bisher um (Variante 1).
- **Neue feste Prüfung `tests/verlauf-vorschlaege.mjs`** (Testfall-Liste V1–V13): Reihenfolge, Tour im leeren Feld und mitten im Text,
  Sonstiges leer / mit Text / erste Zeile leer / Cursor mitten im Text / zweimal, danach groß weiter, Feld wächst mit, Häkchen
  blau; iPad quer und hoch, iPhone hoch und quer, hell und dunkel. Gegenprobe mit 3.21.2: rot. `ablauf-liste-still` prüft jetzt
  auch Farbe und Dauer der Hervorhebung.
- Feste Fassung AppDesign 4.24.0 (gehoben mit deinem Ja); Designrichtlinie Reiselogbuch 3.22.0 (Vorschläge im Verlauf).

Testfälle P-54 (Schritt für Schritt, Zusammenarbeit allgemein 2.9.0).

**P-54/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.22.0 · erstellt am … · AppDesign 4.24.0‘.

**P-54/1 – Hervorhebung (iPad quer und iPhone hoch)**
1. Ein Reiselogbuch öffnen, einen Tag antippen, etwas ins Programm schreiben, Häkchen.
2. Erwartet: die Zeile (iPhone: der Kasten) ist etwa 2 s deutlich blau und blendet dann in etwa 1 s aus; die Liste steht still.
3. Dasselbe mit x (ohne Änderung). Erwartet: gleich.
4. Gleich nach dem Schließen einen anderen Tag antippen. Erwartet: die alte Hervorhebung ist sofort weg.
5. Frage an dich: fällt die Zeile jetzt deutlich genug auf, ohne zu stören?

**P-54/2 – Tour … (iPad)**
1. Einen Tag öffnen, im Schritt Verlauf ganz rechts nach ‚Freetour …‘ auf **‚Tour …‘** tippen, dann ‚wien‘ schreiben.
2. Erwartet: neue Zeile ‚Tour Wien‘ (W groß).

**P-54/3 – Sonstiges … (iPad und iPhone)**
1. Im Verlauf stehen schon Zeilen; den Cursor irgendwo hineinsetzen, dann **‚Sonstiges …‘** tippen.
2. Erwartet: oben im Feld eine neue leere Zeile, der Cursor blinkt darin, die Tastatur bleibt offen; der Text darunter ist
   unverändert.
3. ‚Sonstiges …‘ noch einmal tippen. Erwartet: keine zweite leere Zeile.
4. Etwas schreiben (oder diktieren). Erwartet: steht in der ersten Zeile, groß begonnen; Häkchen ist blau.

**P-54/4 – Aufbau der Vorschläge (iPad quer und hoch, iPhone hoch und quer, hell und dunkel)**
1. Fenster ‚Tag‘ öffnen. Erwartet: sechs Vorschläge in der Reihenfolge Weiterfahrt nach … · Rundgang durch … · Besichtigung … ·
   Freetour … · Tour … · Sonstiges …, umgebrochen, nichts abgeschnitten.

## 3.21.2 – 18.10.2026 (Korrektur)

Reiselogbuch 3.21.2 · AppDesign 4.23.2 (Designrichtlinie allgemein 4.23.2) · Designrichtlinie Reiselogbuch 3.21.2 · Zusammenarbeit allgemein 2.8.0

Korrektur aus P-52/2–4 (allgemein in AppDesign 4.23.2, R-7.3).

- **Liste steht still nach dem Fenster ‚Tag‘ – wirklich:** nach dem Öffnen eines Reiselogbuchs (erster fehlender Tag oben) steht
  oben danach wieder derselbe Tag an derselben Stelle – egal welcher Tag erfasst wurde, mit Häkchen oder x, und **auch nach
  ‹ ›** im Fenster (Wunsch des Nutzers; vorher sprang die Tabelle an den Anfang bzw. das iPhone zum geänderten Tag).
- Ursachen: Safari rollt beim Zugehen der Tastatur nach dem Schließen noch einmal; eine durch die Tastatur geänderte
  Fensterhöhe galt als Drehen; nach ‹ › wurde gewollt zum zuletzt gezeigten Tag gerollt.
- **Warum die Prüfung es nicht sah:** sie begann ohne Lücke bei Scrollstand 1200, tippte nur die oberste Zeile an und bildete
  die Tastatur nur teilweise nach. **Neue feste Prüfung `tests/ablauf-liste-still.mjs`** (läuft in jedem vollen Lauf): genau
  deine Abläufe – Reiselogbuch mit Lücke öffnen, Tag oben, 3 Zeilen tiefer, untere Hälfte, 2 px unter dem Kopf, 5× ‹ ›;
  Häkchen und x; Safari-Tastatur einzeln und zusammen; iPad quer und hoch, iPhone hoch und quer. Gegenprobe mit 3.21.1: 22 Fälle
  rot. R-7.3 wird nur noch hier geprüft (nicht mehr zusätzlich in `regeln-ablauf`).
- Feste Fassung AppDesign 4.23.2 (Korrektur); Designrichtlinie Reiselogbuch 3.21.2 (nur Version).

Testfälle P-53 (Schritt für Schritt, Zusammenarbeit allgemein 2.8.0).

**P-53/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.21.2 · erstellt am … · AppDesign 4.23.2‘.

**P-53/1 – Tiefer erfassen (iPad quer, wie P-52/2)**
1. Ein Reiselogbuch mit fehlenden Tagen öffnen. Erwartet: der erste fehlende Tag steht oben unter dem Tabellenkopf.
2. Zwei, drei Zeilen darunter einen Tag antippen, ins Programm tippen (Tastatur geht auf), Häkchen.
3. Erwartet: oben steht weiter der erste fehlende Tag, genau wie vorher; der erfasste Tag wird kurz blau hinterlegt.
4. Dasselbe mit einem Tag in der unteren Hälfte, einmal mit Häkchen, einmal mit x.

**P-53/2 – Vorblättern (iPad quer, wie P-52/3)**
1. Wie P-53/1 öffnen; den vorletzten sichtbaren Tag antippen.
2. Im Fenster 4–5× › (Folgetag) tippen, dort etwas ändern, Häkchen.
3. Erwartet: die Tabelle steht genau wie beim Öffnen des Fensters (oben der erste fehlende Tag) – kein Sprung an den Anfang,
   kein Rollen zum geänderten Tag.

**P-53/3 – iPhone (hoch und quer, wie P-52/4)**
1. Ein Reiselogbuch mit fehlenden Tagen öffnen. Erwartet: der erste fehlende Tag steht als Kasten oben unter der Leiste.
2. Einen Kasten weiter unten antippen, erfassen, Häkchen. Erwartet: oben weiter derselbe Kasten, nicht die Überschrift mit
   den Reiseteilnehmern.
3. Einen Kasten antippen, im Fenster 4–5× › tippen, ändern, Häkchen. Erwartet: die Kästen stehen wie beim Öffnen – kein Rollen
   zum geänderten Tag.

**P-53/4 – Wischen bleibt frei**
1. Gleich nach dem Häkchen (innerhalb einer Sekunde) über die Tabelle wischen.
2. Erwartet: die Tabelle folgt dem Finger sofort, nichts springt zurück.

## 3.21.1 – 18.10.2026 (Korrektur)

Reiselogbuch 3.21.1 · AppDesign 4.23.1 (Designrichtlinie allgemein 4.23.1) · Designrichtlinie Reiselogbuch 3.21.1 · Zusammenarbeit allgemein 2.8.0

Korrektur aus P-51/5 (allgemein in AppDesign 4.23.1, R-7.3).

- **Liste steht still, auch mit Tastatur:** nach dem Fenster ‚Tag‘ rückte die Tabelle bzw. die Tageskästen 1–3 Zeilen nach
  oben (Häkchen und x, sobald die Tastatur offen war). Jetzt merkt sich die App beim Öffnen die oberste Zeile samt Abstand
  und richtet sie nach dem Schließen genau dort aus (Wunsch des Nutzers); gerollt wird nur, wenn im Fenster mit ‹ › auf einen
  anderen Tag geblättert wurde und er verdeckt ist.
- **Warum die Prüfung es nicht sah:** sie bildete die Tastatur nur als Rollen der Seite nach, nicht den kleineren sichtbaren
  Bereich, und nahm nur Zeilen oben. Jetzt mit nachgebildeter Tastatur und Zeilen aus der unteren Hälfte; Gegenprobe rot.
- Feste Fassung AppDesign 4.23.1 (Korrektur, mit Zustimmung); Designrichtlinie Reiselogbuch 3.21.1 (nur Version).

Testfälle P-52 (Schritt für Schritt, Zusammenarbeit allgemein 2.8.0).

**P-52/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.21.1 · erstellt am … · AppDesign 4.23.1‘.

**P-52/1 – Liste steht still, Zeile oben (iPad quer)**
1. In einem Reiselogbuch die Tabelle in die Mitte rollen und sich die oberste Zeile unter dem Tabellenkopf merken.
2. Eine Zeile im oberen Drittel antippen, im Programm etwas ergänzen (Tastatur geht auf), Häkchen.
3. Erwartet: die Tabelle steht genau wie vorher – dieselbe Zeile oben, kein Ruck; die angetippte Zeile wird kurz blau hinterlegt.

**P-52/2 – Zeile in der unteren Hälfte (iPad quer)**
1. Eine Zeile in der unteren Hälfte antippen, ins Programm tippen (Tastatur geht auf), Häkchen.
2. Erwartet: wie P-52/1 – dieselbe Zeile oben, nichts rückt hoch.
3. Noch einmal eine Zeile unten antippen, ins Programm tippen, dann mit x schließen (Änderung verwerfen).
4. Erwartet: die Tabelle steht genau wie vorher.

**P-52/3 – Blättern mit ‹ ›**
1. Eine Zeile unten antippen, im Fenster mehrmals ‹ › (nächster Tag) tippen, bis der Tag unter dem unteren Rand läge, Häkchen.
2. Erwartet: die Tabelle rollt nur so weit, bis der zuletzt gezeigte Tag ganz sichtbar ist, und hebt ihn kurz blau hervor.

**P-52/4 – iPhone**
1. Wie P-52/1 und P-52/2 mit den Tageskästen (hoch und quer).
2. Erwartet: die Kästen stehen nach dem Schließen genau wie vorher, auch wenn der angetippte Kasten unten nur halb zu sehen war.

## 3.21.0 – 17.10.2026 (Neben)

Reiselogbuch 3.21.0 · AppDesign 4.23.0 (Designrichtlinie allgemein 4.23.0) · Designrichtlinie Reiselogbuch 3.21.0 · Zusammenarbeit allgemein 2.8.0

RLB-92 Suche über alle Reiselogbücher (Variante C; allgemein als AppDesign APD-19, R-2.3 erweitert; Testfall-Liste AppDesign
`arbeit/RLB-92 Testfall-Liste.md`, Muster bestätigt).

- **Lupe in der Seitenleiste bzw. Startliste:** Kapsel oben [Lupe | + | …]; die Lupe blendet unter ‚Reiselogbücher‘ die
  Suchzeile ‚In allen suchen‘ ein. Beim Tippen bleiben nur Reiselogbücher mit Treffer; jede Kachel zeigt statt ‚geändert am …‘
  die Zahl ‚12 Treffer‘ – gezählt je Fundstelle wie ‚1 von 12‘ im Reiselogbuch (nur eingeschaltete Spalten); unter der
  Überschrift ‚2 von 5 Reiselogbüchern‘; ohne Treffer ‚Keine Treffer‘. Die Backup-Kachel bleibt.
- **Öffnen mit gefüllter Suche:** Antippen einer Kachel öffnet das Reiselogbuch mit dem Begriff, ‚1 von 12‘, erster Treffer
  hervorgehoben direkt unter der Suchzeile. Zurück in der Liste ist sie noch gefiltert, bis ⓧ oder die Lupe die Suche beendet.
- **iPad, beide Suchfelder offen:** jede Eingabe (auch ⓧ) wird 1:1 ins andere Feld übernommen (Zusatz 17.10.2026); ist die
  Suche im rechts offenen Reiselogbuch zu, bleibt es unberührt.
- Eingabetaste ‚Suchen‘ schließt nur die Tastatur (R-5.5); Neuladen beginnt ohne Suche; ohne Reiselogbuch keine Lupe.
- Neue Prüfung `tests/ablauf-suche-liste.mjs` (AppDesign `checkListSearch` in iPad quer/hoch und iPhone, hell und dunkel, dazu
  RLB-92/F-3, F-9, F-10, F-11, F-15, F-16, F-19); Gegenprobe (Zählung +1, ohne 1:1) rot.
  RLB-92/F-11 misst den besten von 3 Durchgängen (Grenze 50 ms): im vollen Lauf lag ein einzelner Durchgang in WebKit unter Last bei 54 ms.
- **Korrektur R-7.3 (aus AppDesign 4.23.0):** nach dem Fenster ‚Tag‘ rollte eine ganz sichtbare Zeile direkt unter dem
  Tabellenkopf um bis zu 6 px nach; jetzt steht die Liste genau wie vorher. Die Prüfung sah es bisher nicht, weil bei 340 px
  Seitenleiste zufällig keine Zeile so lag – erst die Lupe machte die Seitenleiste breiter; die Prüfung rollt jetzt gezielt
  eine Zeile 2 px unter den Kopf.
- Feste Fassung AppDesign 4.23.0 (gehoben mit Zustimmung, Zusammenarbeit 0 Nr. 10); Designrichtlinie Reiselogbuch 3.21.0 (nur Version).

Testfälle P-51 (Schritt für Schritt, Zusammenarbeit allgemein 2.8.0).

**P-51/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.21.0 · erstellt am … · AppDesign 4.23.0‘.

**P-51/1 – Suchen in der Seitenleiste (iPad quer)**
1. In der Seitenleiste oben auf die Lupe tippen.
2. Erwartet: unter ‚Reiselogbücher‘ erscheint die Suchzeile ‚In allen suchen‘, die Tastatur geht auf, die Seite rollt nicht weg.
3. Einen Begriff tippen, der in einigen Reiselogbüchern vorkommt (z. B. ein Restaurant).
4. Erwartet: nur diese Reiselogbücher stehen da, je mit ‚N Treffer‘; darunter ‚x von y Reiselogbüchern‘; rechts ändert sich nichts.
5. Auf der Tastatur ‚Suchen‘ tippen. Erwartet: die Tastatur geht zu, nichts öffnet sich.

**P-51/2 – Öffnen mit gefüllter Suche (iPad)**
1. Eine Kachel aus P-51/1 antippen.
2. Erwartet: das Reiselogbuch öffnet mit dem Begriff in der Suchzeile, ‚1 von N‘ mit demselben N wie auf der Kachel, der erste
   Treffer orange direkt unter der Suchzeile.
3. Jetzt in der Suchzeile der Seitenleiste weitertippen.
4. Erwartet: derselbe Text erscheint gleichzeitig in der Suchzeile des Reiselogbuchs; umgekehrt genauso; ⓧ leert beide.

**P-51/3 – iPhone**
1. In der Startliste die Lupe tippen und einen Begriff eingeben.
2. Erwartet: nur Reiselogbücher mit Treffer, je ‚N Treffer‘.
3. Eines öffnen. Erwartet: Suche gefüllt, ‚1 von N‘, erster Treffer unter der Suchzeile.
4. Oben links ‹ (Zurück) tippen. Erwartet: die Startliste ist noch gefiltert, der Begriff steht im Feld.
5. Die Lupe tippen. Erwartet: die Suchzeile geht zu, alle Reiselogbücher stehen wieder da.

**P-51/4 – Gefühl beim Tippen**
1. Mit allen echten Reiselogbüchern zügig einen längeren Begriff tippen und wieder löschen.
2. Erwartet: das Tippen bleibt flüssig, keine Verzögerung.

**P-51/5 – Liste steht still (iPad quer)**
1. In einem Reiselogbuch die Tabelle so rollen, dass eine Zeile direkt unter dem Tabellenkopf steht.
2. Diese Zeile antippen, im Fenster ‚Tag‘ im Programm etwas ergänzen, Häkchen.
3. Erwartet: die Tabelle steht genau wie vorher (kein Ruck), die Zeile wird kurz blau hinterlegt.

## 3.20.1 – 17.10.2026 (Korrektur)

Reiselogbuch 3.20.1 · AppDesign 4.21.1 (Designrichtlinie allgemein 4.21.1) · Designrichtlinie Reiselogbuch 3.20.1 · Zusammenarbeit allgemein 2.7.0

Korrektur aus P-48/3 (Testfall-Liste AppDesign `arbeit/APD-17 Korrektur Testfall-Liste.md`).

- **Fehler behoben:** Tabelle ans Ende, dann hoch ↔ quer drehen – die Seite stand danach nicht mehr am Ende, mit und ohne
  Seitenleiste. Ursache: Beim Drehen hält die App den obersten **Tag** fest; am Ende der Seite (Fazit, Gesamtausgaben,
  Quartierliste, Statistik) steht oben kein Tag, also wurde nichts festgehalten. Jetzt zählt dort der Abstand zum Ende –
  ganz unten bleibt ganz unten (wie seit 3.20.0 schon beim Ein- und Ausblenden der Seitenleiste).
- **Warum die Prüfung es übersehen hat:** die Drehprüfung drehte nur in der Mitte der Tabelle; das Ende wurde nur beim
  Umschalten der Seitenleiste geprüft. Neu: `checkTurnEnd` in `tests/oeffnen-position.mjs` (iPad quer mit und ohne
  Seitenleiste, iPad hoch, iPhone hoch; ganz am Ende und kurz davor). Gegenprobe ohne die Korrektur rot.
- Feste Fassung AppDesign 4.21.1; Designrichtlinie Reiselogbuch 3.20.1 (nur Version).

Testfälle P-49 (Schritt für Schritt, Zusammenarbeit allgemein 2.7.0).

**P-49/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.20.1 · erstellt am … · AppDesign 4.21.1‘.

**P-49/1 – Drehen am Ende (iPad)**
1. Ein langes Reiselogbuch öffnen, ‚Ans Ende‘ (Pfeil nach unten) antippen.
2. Von quer auf hoch drehen und wieder zurück.
3. Erwartet: die Seite steht jedes Mal ganz am Ende (Statistik unten sichtbar), nichts verschiebt sich.
4. Dasselbe mit ausgeblendeter Seitenleiste. Erwartet: wie 3.

**P-49/2 – Drehen am Ende (iPhone)**
1. Ein langes Reiselogbuch öffnen, ‚Ans Ende‘ antippen, drehen und zurückdrehen.
2. Erwartet: jedes Mal ganz am Ende.

## 3.20.0 – 17.10.2026 (Neben)

Reiselogbuch 3.20.0 · AppDesign 4.21.0 (Designrichtlinie allgemein 4.21.0) · Designrichtlinie Reiselogbuch 3.20.0 · Zusammenarbeit allgemein 2.7.0

RLB-89 und RLB-90 (neue allgemeine Regel R-7.4, R-8.1 erweitert; Testfall-Liste AppDesign `arbeit/APD-16 APD-17 Testfall-Liste.md`).

- **Öffnen eines Reiselogbuchs (RLB-89):** Sind alle Tage erfasst, beginnt die Tabelle (iPhone: die Tageskästen) ganz oben und
  kein Tag ist hervorgehoben. Sonst steht der erste nicht erfasste Tag hervorgehoben **direkt unter dem Tabellenkopf** (iPad)
  bzw. **direkt unter der Leiste** (iPhone). Bisher stand er in der Mitte; ohne offenen Tag blieb die Seite dort stehen, wo
  das vorige Reiselogbuch war. Gilt auch beim Start der App.
- **Seitenleiste ein/aus (RLB-90, iPad):** Der oberste sichtbare Tag bleibt an seiner Stelle. Bisher rutschte die Seite, weil
  die Zeilen bei anderer Breite anders hoch sind; nahe dem Ende sprang sie ans Ende. Ganz oben bleibt ganz oben, am Ende
  (Fazit, Statistik) bleibt der Abstand zum Ende gleich.
- Neue Prüfung `tests/oeffnen-position.mjs` (Gegenprobe mit dem alten Verhalten rot: 40 Fehler).
- Feste Fassung AppDesign 4.21.0; Designrichtlinie Reiselogbuch 3.20.0 (nur Version).
- Offen bleibt RLB-91 (Tastatur im Fenster ‚Tag‘, Version B).

Testfälle P-48 (Schritt für Schritt, Zusammenarbeit allgemein 2.7.0).

**P-48/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.20.0 · erstellt am … · AppDesign 4.21.0‘.

**P-48/1 – Öffnen (iPad)**
1. Ein Reiselogbuch mit einem nicht erfassten Tag in der Seitenleiste antippen.
2. Erwartet: dieser Tag steht hervorgehoben direkt unter dem Tabellenkopf.
3. Ein vollständig erfasstes Reiselogbuch antippen.
4. Erwartet: die Tabelle beginnt ganz oben, kein Tag hervorgehoben.

**P-48/2 – Öffnen (iPhone)**
1. Aus der Startliste ein Reiselogbuch mit einem nicht erfassten Tag öffnen.
2. Erwartet: die Kachel dieses Tages steht hervorgehoben direkt unter der Leiste.
3. Ein vollständig erfasstes öffnen. Erwartet: ganz oben mit großem Titel, keine Kachel hervorgehoben.

**P-48/3 – Seitenleiste ein/aus (iPad quer)**
1. Die Tabelle in die Mitte wischen und merken, welcher Tag oben steht.
2. Seitenleiste mehrmals aus- und einblenden.
3. Erwartet: derselbe Tag bleibt oben stehen, kein Sprung ans Ende.
4. Dasselbe ganz unten bei Fazit und Statistik. Erwartet: die Seite bleibt unten stehen.

## 3.19.0 – 17.10.2026 (Neben)

Reiselogbuch 3.19.0 · AppDesign 4.20.0 (Designrichtlinie allgemein 4.20.0) · Designrichtlinie Reiselogbuch 3.19.0 · Zusammenarbeit allgemein 2.7.0

AppDesign APD-15 (R-3.2 erweitert; Testfall-Liste AppDesign `arbeit/APD-15 Testfall-Liste.md`).

- **iPhone: Kapsel ‚Nach oben / Ans Ende‘:** In einem geöffneten Reiselogbuch steht unten rechts dieselbe senkrechte Kapsel
  wie am iPad – ein Tippen rollt ganz nach oben bzw. ganz ans Ende. In der Startliste ‚Reiselogbücher‘ gibt es sie nicht.
  Bewusste Abweichung von Apple (dort Uhrzeit antippen bzw. Scroll-Leiste ziehen – zu schwerfällig).
- Unten etwas mehr Platz (120 px), damit der letzte Tageskasten nicht unter der Kapsel liegt; der Offline-Hinweis lässt
  seitlich Platz für die Kapsel.
- iPad und iPhone: Die Kapsel verschwindet, wenn es nichts zu scrollen gibt (stand schon in R-3.2, jetzt in `ui.js` gebaut).
- Neue Prüfung `tests/kapsel-iphone.mjs` (iPhone hoch und quer, iPad schmal und quer, hell und dunkel, Chromium und WebKit;
  Gegenprobe rot: 14 Fehler). Feste Fassung AppDesign 4.20.0; Designrichtlinie Reiselogbuch 3.19.0 (HIG-Abweichung eingetragen).

Testfälle P-47 (Schritt für Schritt, Zusammenarbeit allgemein 2.7.0).

**P-47/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.19.0 · erstellt am … · AppDesign 4.20.0‘.

**P-47/1 – iPhone hoch**
1. In der Startliste: unten rechts **keine** Kapsel.
2. Ein Reiselogbuch mit vielen Tagen öffnen. Erwartet: unten rechts die Kapsel mit Pfeil nach oben und Pfeil nach unten.
3. Pfeil nach unten antippen: rollt weich bis ganz ans Ende (Statistik); der letzte Inhalt ist nicht verdeckt.
4. Pfeil nach oben antippen: rollt ganz nach oben.

**P-47/2 – iPhone quer und iPad**
1. iPhone quer drehen.
2. Erwartet: Kapsel unten rechts, nicht unter der Notch bzw. dem Rand.
3. iPad: ein Reiselogbuch öffnen. Erwartet: Kapsel wie bisher.

## 3.18.0 – 17.10.2026 (Neben)

Reiselogbuch 3.18.0 · AppDesign 4.19.0 (Designrichtlinie allgemein 4.19.0) · Designrichtlinie Reiselogbuch 3.18.0 · Zusammenarbeit allgemein 2.7.0

RLB-86 (Testfall-Liste AppDesign `arbeit/RLB-86 Testfall-Liste.md`).

- **Link nur über den Namen:** Bei ‚Essen und Trinken‘ und beim Quartier ist nur noch der Name des Lokals bzw. Hotels der
  Google-Maps-Link. Der Name endet jetzt auch an **Komma**, **Doppelpunkt** und **öffnender Klammer** – bisher nur an
  ‚ – ‘ (beim Quartier auch am Komma), sonst wurde die ganze Zeile zum Link. Beispiele: ‚Krone, sehr gut‘, ‚Krone: Schnitzel‘,
  ‚Krone (Terrasse)‘, ‚Hotel X (Zimmer 12)‘ – verlinkt ist jeweils nur ‚Krone‘ bzw. ‚Hotel X‘.
- **Bleibt zusammen:** Uhrzeit und Betrag (‚Café Central 8:30‘, ‚Bier 4,50 €‘), Bindestrich ohne Leerzeichen
  (‚Müller-Bräu‘) und Punkt (‚St. Peter‘).
- Gilt gleich in der Tabelle (iPad), in den Tageskästen (iPhone) und in der Ausgabe (HTML/PDF); die Suche findet Name und Rest.
- Neue Prüfung `tests/link-name.mjs` (Chromium und WebKit, Gegenprobe mit der alten Trennung rot: 16 Fehler).
- Fassung AppDesign bleibt 4.19.0; Designrichtlinie Reiselogbuch 3.18.0 (Abschnitt 2: Maps-Links).

Testfälle P-46 (Schritt für Schritt, Zusammenarbeit allgemein 2.7.0).

**P-46/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.18.0 · erstellt am … · AppDesign 4.19.0‘.

**P-46/1 – Essen und Trinken**
1. Einen Tag antippen und bei ‚Essen und Trinken‘ zwei Zeilen schreiben: ‚Krone, sehr gut‘ und ‚Adler (Terrasse): Schnitzel‘.
2. Häkchen.
3. Erwartet: in der Tabelle (iPhone: im Kasten) ist nur ‚Krone‘ bzw. ‚Adler‘ blau und unterstrichen, der Rest normaler Text.
4. ‚Krone‘ antippen: Google Maps öffnet mit dem Lokal. Den Rest der Zeile antippen: das Fenster ‚Tag‘ öffnet.

**P-46/2 – Bestehende Einträge**
1. Ein älteres Reiselogbuch durchsehen (auch die aus der Konvertierung).
2. Erwartet: wo bisher die ganze Zeile blau war, ist jetzt nur der Name blau; nichts ist abgeschnitten.
3. Auffällige Zeilen (z. B. ein Name mit Komma, der zusammenbleiben soll) bitte melden.

## 3.17.0 – 17.10.2026 (Neben)

Reiselogbuch 3.17.0 · AppDesign 4.19.0 (Designrichtlinie allgemein 4.19.0) · Designrichtlinie Reiselogbuch 3.17.0 · Zusammenarbeit allgemein 2.7.0

RLB-87 (neue allgemeine Regel R-5.5, AppDesign APD-14) und RLB-88 (Testfall-Liste AppDesign `arbeit/APD-14 RLB-88 Testfall-Liste.md`).

- **Eingabetaste ‚Fertig‘ (RLB-87):** In einzeiligen Feldern (Gesamtausgaben, Reisetitel, Reiseteilnehmer, Quartier, Ort)
  heißt die Eingabetaste ‚Fertig‘; sie bestätigt die Eingabe und schließt die Tastatur. Bei den Gesamtausgaben wird der
  Betrag dabei gleich formatiert (‚4.850,00‘). In Fenstern bleibt das Fenster offen – gespeichert wird erst mit dem Häkchen.
- **Fehler behoben:** Bisher hat die Eingabetaste in den Fenstern ‚Tag‘ und ‚Einstellungen‘ das ganze Fenster geschlossen
  (das Fenster ist technisch ein Formular, die Eingabetaste schickte es ab). Gefunden bei der Gegenprobe zu RLB-87.
- **Mehrzeilige Felder** (Verlauf, Wie war was?, Essen und Trinken, Fazit): die Eingabetaste macht wie bisher eine neue
  Zeile; die Tastatur schließt mit Häkchen oder x. Das Suchfeld behält ‚Suchen‘ (nächster Treffer).
- **Zuletzt verwendetes Reiselogbuch (RLB-88):** Die App merkt sich je Gerät das zuletzt geöffnete Reiselogbuch. Auf dem iPad
  öffnet es beim Start und ist in der Seitenleiste blau – auch während einer laufenden Reise. Gibt es keines (alte Daten,
  gelöscht), wählt die App wie bisher nach Datum (laufende Reise, sonst die zuletzt beendete, sonst die nächste geplante).
  Mit dem Backup hatte das nichts zu tun. Backup laden und Abgleichen übernehmen den Wert des anderen Geräts nicht.
- **iPhone:** die Startliste bleibt beim Start ohne blauen Eintrag (R-7.2, Entscheidung 17.10.2026).
- Feste Fassung AppDesign 4.19.0; Designrichtlinie Reiselogbuch 3.17.0 (nur Version).

Testfälle P-45 (Schritt für Schritt, Zusammenarbeit allgemein 2.7.0).

**P-45/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.17.0 · erstellt am … · AppDesign 4.19.0‘.
4. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-45/1 – Gesamtausgaben (iPad)**
1. Ein Reiselogbuch öffnen, ganz nach unten zu ‚Gesamtausgaben‘ wischen und ins Feld tippen.
2. Erwartet: die Eingabetaste der Tastatur heißt ‚Fertig‘ (statt ‚Return‘ bzw. dem Pfeil).
3. Einen Betrag tippen, z. B. 4850, dann ‚Fertig‘.
4. Erwartet: die Tastatur verschwindet, im Feld steht ‚4.850,00‘, die Seite springt nicht.

**P-45/2 – Gesamtausgaben (iPhone)**
1. Wie P-45/1/1. Das iPhone zeigt eine Zifferntastatur ohne Eingabetaste.
2. Erwartet: über der Tastatur gibt es ‚Fertig‘ bzw. ✓ – antippen schließt die Tastatur, der Betrag steht formatiert da.
   Fehlt diese Leiste, bitte melden (dann braucht es eine eigene Lösung).

**P-45/3 – Fenster ‚Tag‘ und ‚Einstellungen‘**
1. Einen Tag antippen, ins Feld ‚Quartier‘ tippen, etwas schreiben, ‚Fertig‘ antippen.
2. Erwartet: Tastatur zu, das Fenster bleibt offen; das Häkchen ist blau.
3. Ins Feld ‚Verlauf‘ tippen, Eingabetaste: neue Zeile, Tastatur bleibt.
4. Mit x und ‚Änderungen verwerfen‘ schließen. Dasselbe im Fenster ‚Einstellungen‘ mit ‚Reisetitel‘.

**P-45/4 – Zuletzt verwendetes Reiselogbuch (iPad)**
1. Ein anderes Reiselogbuch als das, das beim Start offen ist, in der Seitenleiste antippen.
2. App ganz schließen (wie P-45/0/1) und neu öffnen.
3. Erwartet: genau dieses Reiselogbuch ist offen und in der Seitenleiste blau.
4. iPhone: App ganz schließen und neu öffnen – die Startliste ist wie bisher ohne blauen Eintrag.

## 3.16.0 – 16.10.2026 (Neben)

Reiselogbuch 3.16.0 · AppDesign 4.18.0 (Designrichtlinie allgemein 4.18.0) · Designrichtlinie Reiselogbuch 3.16.0 · Zusammenarbeit allgemein 2.7.0

APD-13 (neue allgemeine Regel R-7.3). Gilt auf iPad und iPhone gleich.

- **Fehler behoben:** Nach dem Erfassen eines Tages stand die Tabelle weiter unten, der erfasste Tag war nach oben
  verschwunden. Ursache: Beim Schreiben im Fenster ‚Tag‘ schiebt Safari für die Tastatur die ganze Seite und schiebt sie
  nicht zurück. Jetzt steht die Tabelle (iPhone: die Tageskästen) still, solange das Fenster offen ist, und nach dem
  Schließen genau wie vorher.
- **Zeile kurz blau:** Nach dem Schließen wird die Zeile des Tages kurz blau hinterlegt und blendet aus – man sieht, welcher
  Tag es war.
- **Nach ‹ ›:** Wer im Fenster zu einem späteren Tag geblättert hat, findet dessen Zeile nach dem Schließen sichtbar – die
  Tabelle rollt nur so weit wie nötig.
- Feste Fassung AppDesign 4.18.0; Designrichtlinie Reiselogbuch 3.16.0 (nur Version).

Testfälle P-44 (Schritt für Schritt, Zusammenarbeit allgemein 2.7.0).

**P-44/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen; iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.16.0 · erstellt am … · AppDesign 4.18.0‘.
4. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-44/1 – Tabelle steht still (iPad quer)**
1. Ein Reiselogbuch mit vielen Tagen öffnen und die Tabelle so weit nach unten wischen, dass ein Tag in der Mitte des
   Bildschirms steht. Merken, welcher Tag ganz oben steht.
2. Den Tag in der Mitte antippen, ins Feld ‚Programm‘ (oder ‚Wie war was?‘) tippen, ein paar Worte schreiben – auch einmal
   mit Diktieren.
3. Häkchen antippen.
4. Erwartet: oben steht derselbe Tag wie vorher; die Zeile des bearbeiteten Tages ist an derselben Stelle und leuchtet kurz
   blau auf.
5. Dasselbe mit x (ohne Änderung): wieder alles wie vorher.

**P-44/2 – Blättern im Fenster (iPad quer)**
1. Einen Tag weit unten auf dem Bildschirm antippen.
2. Im Fenster mit ‹ › (oben rechts, Pfeil nach rechts) vier Tage weiterblättern, dann Häkchen.
3. Erwartet: die Zeile des zuletzt gezeigten Tages ist ganz sichtbar (die Tabelle ist nur so weit gerollt wie nötig) und
   leuchtet kurz blau.

**P-44/3 – iPhone und iPad hoch**
1. P-44/1 auf dem iPhone (Tageskästen) und auf dem iPad hoch wiederholen.
2. Erwartet: wie P-44/1 – die Kästen bzw. die Tabelle stehen nach dem Schließen wie vorher, der Kasten leuchtet kurz blau.

## 3.15.1 – 15.10.2026 (Korrektur)

Reiselogbuch 3.15.1 · AppDesign 4.16.1 (Designrichtlinie allgemein 4.16.1) · Designrichtlinie Reiselogbuch 3.15.1 · Zusammenarbeit allgemein 2.5.0

AppDesign APD-10. In der App ändert sich nichts.

- **Feste Fassung 4.16.1:** der volle Prüflauf (`tests/alle.mjs`) startet höchstens so viele Browser gleichzeitig, wie der
  Rechner Kerne hat (4 statt 8), und erst alle in Chromium, dann alle in WebKit (APD-11) – beim Veröffentlichen von 3.15.0
  und 3.15.1 war er mehrmals rot durch WebKit unter Last. Ursache: der Netzprozess von WebKit stürzt in der Prüfumgebung
  unter Last ab und verliert den Speicher des Service Workers – `offline-regeln` erkennt das jetzt und prüft die Ansicht
  einmal neu (kein Fehler der App).
- **Zusammenarbeit allgemein 2.5.0:** per du; bei offensichtlichem Regelbruch widerspricht Claude und setzt erst nach
  ausdrücklicher Umsetzungspflicht um.
- Designrichtlinie Reiselogbuch 3.15.1 (nur Version).

Testfälle P-42 (Schritt für Schritt, Zusammenarbeit allgemein 2.5.0).

**P-42/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.15.1 · erstellt am … · AppDesign 4.16.1‘.
4. iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
5. Erwartet: dieselbe Zeile mit ‚Version 3.15.1‘ und ‚AppDesign 4.16.1‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-42/1 – Offline-Start nach dem Update (iPad und iPhone)** – neuer Speichername des Service Workers und neuer Fassungs-Ordner (R-1.5)
1. Zuerst P-42/0: App mit Netz geöffnet, ‚Version 3.15.1 · AppDesign 4.16.1‘ ist zu sehen.
2. App ganz schließen (vom unteren Rand nach oben wischen, App wegschieben).
3. Kontrollzentrum öffnen, Flugmodus ein, WLAN aus.
4. App neu öffnen.
5. Erwartet: die App erscheint nach höchstens etwa 3 Sekunden, nie eine weiße Seite – am iPhone die Startliste, am iPad die
   laufende Reise; kurz ‚Du bist offline‘, unter der Backup-Kachel grau ‚Offline – alles bleibt auf diesem Gerät‘.
6. Erwartet: im Mehr-Menü (‚…‘) weiterhin ‚Version 3.15.1 · AppDesign 4.16.1‘.
7. Flugmodus aus, WLAN ein.
8. Erwartet: kurz ‚Wieder online‘; die graue Zeile verschwindet.

## 3.15.0 – 15.10.2026 (Neben)

Reiselogbuch 3.15.0 · AppDesign 4.16.0 (Designrichtlinie allgemein 4.16.0) · Designrichtlinie Reiselogbuch 3.15.0 · Zusammenarbeit allgemein 2.4.0

RLB-84 – seit 15.10.2026 allgemeine Regel R-7.2 (AppDesign APD-9). Testfall-Liste RLB-84/F-1 bis F-18: `AppDesign/arbeit/RLB-84 Testfall-Liste.md`.

- **iPhone startet in der Startliste (R-7.2):** Jedes Neuladen der App beginnt im iPhone-Aufbau in der Startliste
  ‚Reiselogbücher‘, ganz oben, **kein Eintrag blau** (es ist noch nichts geöffnet). Ein Reiselogbuch antippen öffnet es wie
  bisher beim ersten offenen Tag; nach ‚Zurück‘ ist es blau. Kurz in eine andere App und zurück ändert nichts – dort, wo man
  war. Hat iOS die App im Hintergrund beendet, beginnt sie wieder in der Startliste (Safari meldet nicht, warum neu geladen
  wird; Designrichtlinie allgemein 13).
- **Der Aufbau entscheidet:** auch ein iPad im schmalen Fenster (iPhone-Aufbau) beginnt in der Startliste; iPad quer und
  hoch bleiben unverändert (laufende Reise offen, Seitenleiste eingeblendet).
- **Prüfungen:** neu `tests/start-regeln.mjs` (RLB-84/F-1 bis F-11, F-13 bis F-17, hell und dunkel; Gegenprobe: altes
  Startverhalten und blauer Eintrag beim Start werden rot), dazu die allgemeine Prüfung `start.mjs` aus AppDesign;
  `ablauf-iphone`, `hig`, `backup-regeln`, `kontextmenue-regeln` und `ablauf-seitenleiste-position` beginnen am iPhone
  jetzt in der Startliste. RLB-84/F-12 (Start ohne Netz) prüft `offline-regeln`, F-18 (Löschen) `ablauf-iphone`.
- **Arbeitsweise (AppDesign APD-7, Zusammenarbeit 2.4.0):** zu Beginn gezielt lesen, ein voller Prüflauf je Version;
  `CLAUDE.md` 3.3.0.
- **Feste Fassung 4.16.0**; Designrichtlinie Reiselogbuch 3.15.0.

Apple-Review: Apple stellt nach einem Neustart meist den letzten Ort wieder her (HIG ‚Launching‘) – **weicht ab, weil**
die Startliste auf dem kleinen Bildschirm der feste Ausgangspunkt sein soll (entschieden 14./15.10.2026); kein Eintrag blau
**entspricht HIG** 4 (Auswahl nur, solange der Inhalt offen ist); Aufbau statt Gerät **entspricht** R-1.1.

Testfälle P-41 (Schritt für Schritt, Zusammenarbeit allgemein 2.4.0).

**P-41/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.15.0 · erstellt am … · AppDesign 4.16.0‘.
4. iPhone: in der Startliste ‚Reiselogbücher‘ oben auf ‚…‘ (Mehr) tippen.
5. Erwartet: dieselbe Zeile mit ‚Version 3.15.0‘ und ‚AppDesign 4.16.0‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-41/1 – iPhone hoch: Neustart beginnt in der Startliste**
1. iPhone hoch, hell. Ein Reiselogbuch antippen, sodass es offen ist.
2. App ganz schließen (vom unteren Rand nach oben wischen, App nach oben wegschieben) und neu öffnen.
3. Erwartet: die Startliste ‚Reiselogbücher‘, ganz oben; **keine** Kachel ist blau; keine Meldung.

**P-41/2 – iPhone quer: Neustart beginnt in der Startliste**
1. iPhone quer, dunkel (Kontrollzentrum → Darstellung dunkel). Ein Reiselogbuch öffnen.
2. App ganz schließen und quer neu öffnen.
3. Erwartet: die Startliste ‚Reiselogbücher‘, keine Kachel blau, die Backup-Kachel unten.

**P-41/3 – iPhone: kurz weg und zurück bleibt, wo es war**
1. iPhone hoch, hell. Ein Reiselogbuch öffnen und etwas nach unten wischen.
2. Zum Home-Bildschirm wechseln, eine andere App kurz öffnen, über den App-Umschalter zurück zum Reiselogbuch.
3. Erwartet: dasselbe Reiselogbuch an derselben Stelle, keine Meldung.
4. Hinweis: War die App lange im Hintergrund und hat iOS sie beendet, beginnt sie in der Startliste – das ist so gewollt.

**P-41/4 – iPhone: aus der Startliste öffnen und zurück**
1. Weiter von P-41/1: in der Startliste die laufende Reise antippen.
2. Erwartet: das Reiselogbuch öffnet beim ersten offenen Tag.
3. Oben links ‚‹‘ (chevron-left) tippen.
4. Erwartet: die Startliste; die eben geöffnete Reise ist blau.

**P-41/5 – iPad quer und hoch: unverändert**
1. iPad quer, hell. App ganz schließen und neu öffnen.
2. Erwartet: die laufende Reise ist offen, die Seitenleiste fest links, die laufende Reise darin blau.
3. iPad hoch drehen, App ganz schließen und neu öffnen.
4. Erwartet: die laufende Reise ist offen, die Seitenleiste darübergelegt, die laufende Reise blau.

## 3.14.1 – 15.10.2026 (Korrektur)

Reiselogbuch 3.14.1 · AppDesign 4.15.1 (Designrichtlinie allgemein 4.15.1) · Designrichtlinie Reiselogbuch 3.14.1 · Zusammenarbeit allgemein 2.3.2

Korrektur zu P-39 (ok bis auf /1 und /2; Auswertung `AppDesign/arbeit/P-39 Rückmeldung.md`).

- **iPad erkennt den Wechsel bei offener App (P-39/1 und /2):** Die App fragt jetzt, solange sie sichtbar ist, alle 10 s
  den Service Worker, ob das Netz antwortet; vorher hing der Wechsel an Meldungen von Safari, die das iPad als
  Home-Bildschirm-App nicht zuverlässig sendet. Meldung und Zeile kommen damit spätestens nach etwa 10–15 s.
- **Service Worker (`sw.js`):** prüft mit einem kleinen Abruf ohne Inhalt (`HEAD`) und gibt jeder Antwort die Nummer der
  Frage mit.
- **Prüfung** `tests/offline-regeln.mjs`: neuer Fall APD-6/F-17 ‚Gerät ohne Safari-Meldung‘ (erst rot, dann grün).
  **Warum übersehen:** die Prüfung schaltete das Netz so ab, dass der Browser immer ‚offline‘ meldet – wie es das iPad
  nicht tut.
- **Feste Fassung 4.15.1**; Designrichtlinie Reiselogbuch 3.14.1 (nur Version).

Testfälle P-40 (Schritt für Schritt, Zusammenarbeit allgemein 2.3.2).

**P-40/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.14.1 · erstellt am … · AppDesign 4.15.1‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.14.1‘ und ‚AppDesign 4.15.1‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-40/1 – iPad: offline gehen, während die App offen ist**
1. iPad quer, hell, App offen mit Seitenleiste.
2. Kontrollzentrum öffnen (oben rechts nach unten wischen), Flugmodus ein, WLAN aus, Kontrollzentrum schließen.
3. Höchstens 15 Sekunden warten, die App nicht verlassen.
4. Erwartet: unten mittig rechts neben der Seitenleiste ‚Du bist offline‘, darunter grau ‚Die App arbeitet weiter; alles
   bleibt auf diesem Gerät.‘ – nach etwa 4 s verschwindet sie.
5. Erwartet: unter der Backup-Kachel bleibt grau ‚Offline – alles bleibt auf diesem Gerät‘ stehen.

**P-40/2 – iPad: wieder online, während die App offen ist**
1. Weiter von P-40/1: Flugmodus aus, WLAN ein; warten, bis oben das WLAN-Zeichen erscheint.
2. Höchstens 15 Sekunden warten, die App nicht verlassen.
3. Erwartet: unten kurz ‚Wieder online‘; die graue Zeile unter der Backup-Kachel ist weg.

## 3.14.0 – 15.10.2026 (Neben)

Reiselogbuch 3.14.0 · AppDesign 4.15.0 (Designrichtlinie allgemein 4.15.0) · Designrichtlinie Reiselogbuch 3.14.0 · Zusammenarbeit allgemein 2.3.2

APD-6 Offline-Hinweis (Variante c, allgemeine Regel R-1.5; Muster und Testfall-Liste `AppDesign/arbeit/APD-6 Muster und Testfall-Liste.md`).

- **Graue Zeile unter der Backup-Kachel** (Seitenleiste iPad, Startliste iPhone): solange die App offline arbeitet,
  ‚Offline – alles bleibt auf diesem Gerät‘ mit Icon `wifi-off`; die Liste läuft auch hinter der Zeile durch.
- **Kurze Meldung** unten: ‚Du bist offline‘ (darunter grau ‚Die App arbeitet weiter; alles bleibt auf diesem Gerät.‘) beim
  Wechsel und beim Start ohne Netz, ‚Wieder online‘ beim Zurückkommen; mittig neben der Seitenleiste, auf dem iPhone über
  der Backup-Kachel, verschwindet nach 4 s, Antippen schließt sie, auch über einem offenen Fenster sichtbar.
- **Service Worker (`sw.js`):** meldet der App, ob sie aus dem Speicher kommt (kein Netz oder Netz hängt länger als 3 s)
  und ob das Netz wieder antwortet; die App fragt beim Start und bei der Rückkehr in die App.
- **Prüfung `tests/offline-regeln.mjs`** mit den Fällen APD-6/F-1 bis F-16 (iPad und iPhone, Chromium und WebKit, mit langer
  Liste). Beim Bauen gefunden und behoben: ‚Wieder online‘ fehlte (der Service Worker meldete nur Änderungen aus seiner
  Sicht); bei schnellem Hin und Her überschrieb eine verspätete Antwort ‚an‘ den Zustand ‚offline‘; bei hängendem Netz kam
  die Meldung in WebKit zu spät (wartete auf Manifest und Icons); auf dem iPhone verdeckte die Meldung die Backup-Kachel
  und wurde beim Wechsel in die Startliste nicht neu ausgerichtet. Gegenprobe: ohne Meldung 32 Fehler.
- **Feste Fassung 4.15.0**; Designrichtlinie Reiselogbuch 3.14.0 (nur Version).

Testfälle P-39 (Schritt für Schritt, Zusammenarbeit allgemein 2.3.2).

**P-39/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und mit Netz neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.14.0 · erstellt am … · AppDesign 4.15.0‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.14.0‘ und ‚AppDesign 4.15.0‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-39/1 – iPad: offline gehen, während die App offen ist**
1. iPad quer, hell, App offen mit Seitenleiste.
2. Kontrollzentrum öffnen (oben rechts nach unten wischen) und den Flugmodus einschalten; WLAN aus. Kontrollzentrum schließen.
3. Erwartet: unten mittig rechts neben der Seitenleiste die Meldung ‚Du bist offline‘, darunter grau ‚Die App arbeitet
   weiter; alles bleibt auf diesem Gerät.‘ – nach etwa 4 s verschwindet sie.
4. Erwartet: unter der Backup-Kachel grau ‚Offline – alles bleibt auf diesem Gerät‘ (bleibt stehen).

**P-39/2 – iPad: wieder online**
1. Weiter von P-39/1: Flugmodus ausschalten, WLAN ein, warten, bis das WLAN-Zeichen oben erscheint.
2. Erwartet: unten kurz ‚Wieder online‘; die graue Zeile unter der Backup-Kachel ist weg.
3. Kommt die Meldung nicht von selbst: App kurz verlassen (Home-Bildschirm) und wieder öffnen – dann erscheint sie.

**P-39/3 – iPad: Start ohne Netz, hoch und dunkel**
1. iPad hoch, Darstellung dunkel. App ganz schließen, Flugmodus einschalten.
2. App öffnen.
3. Erwartet: nach höchstens 3–5 s erscheint die App (keine weiße Seite), die Seitenleiste liegt über dem Inhalt.
4. Erwartet: unten rechts neben der Seitenleiste kurz ‚Du bist offline‘ (gut lesbar), unter der Backup-Kachel die graue Zeile.
5. Ein Reiselogbuch antippen: die Seitenleiste schließt sich, die Tabelle ist da. Flugmodus wieder ausschalten.

**P-39/4 – iPhone: offline gehen in der Startliste und im Reiselogbuch**
1. iPhone hoch, hell, Startliste ‚Reiselogbücher‘ offen.
2. Flugmodus einschalten.
3. Erwartet: unten mittig über der Backup-Kachel kurz ‚Du bist offline‘ (verdeckt die Backup-Kachel nicht); danach unter
   der Backup-Kachel grau ‚Offline – alles bleibt auf diesem Gerät‘.
4. Ein Reiselogbuch öffnen, Flugmodus aus- und wieder einschalten.
5. Erwartet: unten mittig kurz ‚Wieder online‘, dann ‚Du bist offline‘.
6. Zurück (chevron-left) in die Startliste: die graue Zeile steht unter der Backup-Kachel.

**P-39/5 – iPhone: Start ohne Netz, quer**
1. iPhone quer, App ganz schließen, Flugmodus ein.
2. App öffnen.
3. Erwartet: die App erscheint nach höchstens 3–5 s, unten kurz ‚Du bist offline‘.
4. Flugmodus ausschalten.

## 3.13.2 – 14.10.2026 (Korrektur)

Reiselogbuch 3.13.2 · AppDesign 4.14.2 (Designrichtlinie allgemein 4.14.2) · Designrichtlinie Reiselogbuch 3.13.2 · Zusammenarbeit allgemein 2.3.2

Korrektur zu P-37 (ok bis auf /2 und /3; Auswertung `AppDesign/arbeit/P-37 Rückmeldung.md`).

- **Quartier-Kopf (P-37/2, R-5.1 ergänzt, allgemeine Regel):** ‚Quartier wie Vortag‘ und ‚keinen Google-Maps Link‘ bilden eine
  Gruppe. iPhone quer: beide stehen jetzt in der Zeile der Überschrift ‚Quartier‘ (vorher brach ‚keinen Google-Maps Link‘
  allein um). iPhone hoch: Die Gruppe steht wie bisher unter der Überschrift. Am ersten Tag passt die einzelne Schaltfläche
  neben ‚Quartier‘ und steht jetzt dort. Ebenso bei ‚Essen und Trinken‘. Ursache: allgemeine Regel in `design.css`
  (Überschrift mindestens 60 % breit), schon vor 3.13. Warum übersehen: keine Regel dafür, und die Prüfungen öffneten am
  iPhone nur den ersten Tag (dort gibt es ‚wie Vortag‘ nicht) – jetzt auch einen Folgetag.
- **Offline-Start (P-37/3, neue Regel R-1.5):** Das iPad zeigte ohne Netz eine weiße Seite. Nachgebaut: Antwortet das Netz
  nicht sofort mit einem Fehler, sondern hängt (wie ein schlechtes oder gerade abgeschaltetes WLAN), wartete der Service
  Worker unbegrenzt auf das Netz – weiße Seite, in Chromium und WebKit. Jetzt: höchstens 3 s, dann aus dem Speicher; die
  feste Fassung zuerst aus dem Speicher; ohne Netz unter anderer Adresse geöffnet die gespeicherte App; beim Einrichten alle
  Dateien frisch. Warum übersehen: die Prüfungen luden die App als Datei, ohne Service Worker – offline wurde nur am Gerät
  geprüft. Neu: `tests/offline-regeln.mjs` (eigener Webserver, echter Service Worker, iPad und iPhone; erst rot, dann grün).
- **Feste Fassung 4.14.2** (mit dem Skript `vorbereiten`); Designrichtlinie Reiselogbuch 3.13.2 (nur Version).
- **Neu im Backlog von AppDesign:** APD-6 Offline-Hinweis (Prio 1, allgemeine Regel, zuerst Muster).

Testfälle P-38 (Schritt für Schritt, Zusammenarbeit allgemein 2.3.2).

**P-38/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.13.2 · erstellt am … · AppDesign 4.14.2‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.13.2‘ und ‚AppDesign 4.14.2‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-38/1 – Quartier-Kopf im iPhone-Querformat**
1. iPhone quer, hell: ein Reiselogbuch öffnen und einen Tag öffnen, der **nicht** der erste Tag ist.
2. Zum Schritt ‚Quartier‘ scrollen.
3. Erwartet: ‚Quartier wie Vortag‘ und ‚keinen Google-Maps Link‘ stehen nebeneinander rechts in der Zeile der Überschrift ‚Quartier‘.
4. iPhone hochkant drehen.
5. Erwartet: Beide Schaltflächen stehen unter der Überschrift, untereinander, linksbündig – keine allein neben der Überschrift.

**P-38/2 – Offline auf dem iPad**
1. iPad: die App nach P-38/0 einmal geöffnet haben (mit Netz), dann ganz schließen.
2. Flugmodus einschalten (Kontrollzentrum → Flugzeug), WLAN aus.
3. App öffnen und höchstens 5 Sekunden warten.
4. Erwartet: Die App erscheint mit den Reiselogbüchern, keine weiße Seite; Versionszeile im Mehr-Menü ‚Version 3.13.2‘ und ‚AppDesign 4.14.2‘.
5. Ein Reiselogbuch öffnen. Erwartet: Tabelle und Tage wie online.
6. Flugmodus ausschalten.

**P-38/3 – Offline auf dem iPhone**
1. iPhone: wie P-38/2, Schritte 1–3.
2. Erwartet: Die App erscheint innerhalb von 5 Sekunden mit der Startliste; Versionszeile ‚Version 3.13.2‘ und ‚AppDesign 4.14.2‘.
3. Flugmodus ausschalten.

## 3.13.1 – 14.10.2026 (Korrektur)

Reiselogbuch 3.13.1 · AppDesign 4.14.1 (Designrichtlinie allgemein 4.14.1) · Designrichtlinie Reiselogbuch 3.13.1 · Zusammenarbeit allgemein 2.3.2

Korrektur zu 3.13.0 (Fund `AppDesign/arbeit/APD-5 Fund Markierung.md`, Entscheidung a). Die App sieht unverändert aus.

- **README ‚Verwendete Versionen‘:** Die Links auf Designrichtlinie allgemein, Zusammenarbeit und Bausteine zeigten auf die
  Git-Markierung `v4.14.0`, die es auf GitHub nicht gibt (aus der Cloud gesperrt) – Fehlerseite. Jetzt zeigen sie auf
  `main/fassung/4.14.1/…`; die Fassung enthält seit AppDesign 4.14.1 auch den Text der Richtlinien. Warum übersehen: der
  Selbsttest lud in ein lokales Schein-Repo hoch, das Markierungen annimmt.
- **Feste Fassung 4.14.1:** `index.html`, `sw.js` und alle Prüfskripte auf `fassung/4.14.1/` (mit dem Skript `vorbereiten`).
- Designrichtlinie Reiselogbuch 3.13.1 (nur Version).

Testfälle P-37 (Schritt für Schritt, Zusammenarbeit allgemein 2.3.2) – **ersetzt P-36** (noch nicht geprüft). Kein sichtbarer
Unterschied erwartet.

**P-37/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.13.1 · erstellt am … · AppDesign 4.14.1‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.13.1‘ und ‚AppDesign 4.14.1‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-37/1 – App sieht unverändert aus (iPad)**
1. iPad quer, hell: App öffnen, ein Reiselogbuch mit mehreren Tagen öffnen.
2. Seitenleiste, Kopfzeile mit Kapsel, Tabelle und Mehr-Menü ansehen; dann iPad hochkant drehen.
3. Mehr-Menü → Darstellung ‚Dunkel‘ wählen und dasselbe ansehen, danach wieder ‚Automatisch‘.
4. Erwartet: alles sieht aus wie in 3.12.0 (Schrift, Farben, Schaltflächen, Abstände), hell und dunkel, quer und hoch.
5. Erwartet: beim Start kein Fenster ‚Neue Version wird geladen‘.

**P-37/2 – App sieht unverändert aus (iPhone)**
1. iPhone hoch, hell: App öffnen, Startliste ‚Reiselogbücher‘ ansehen, ein Reiselogbuch öffnen, einen Tag öffnen.
2. Darstellung ‚Dunkel‘ wählen und dasselbe ansehen, danach wieder ‚Automatisch‘.
3. Erwartet: alles sieht aus wie in 3.12.0, hell und dunkel; kein Fenster ‚Neue Version wird geladen‘.

**P-37/3 – Offline mit der eigenen Fassung (iPad oder iPhone)**
1. Die App nach P-37/0 einmal geöffnet haben, dann ganz schließen.
2. Flugmodus einschalten (Kontrollzentrum → Flugzeug), WLAN aus.
3. App öffnen, ein Reiselogbuch öffnen und das Mehr-Menü der Seitenleiste bzw. Startliste ansehen.
4. Erwartet: die App startet normal und sieht aus wie online; die Versionszeile nennt ‚Version 3.13.1‘ und ‚AppDesign 4.14.1‘;
   kein Fenster ‚Neue Version wird geladen‘.
5. Flugmodus wieder ausschalten.

**P-37/4 – Links in der README (Safari)**
1. In Safari github.com/g811141a/ReiseLogBuch öffnen und zur Tabelle ‚Verwendete Versionen‘ scrollen.
2. In der Zeile ‚Designrichtlinie allgemein‘ auf den Link tippen.
3. Erwartet: die Designrichtlinie öffnet sich, oben ‚**Version 4.14.1**‘, der Pfad oben nennt `fassung/4.14.1` – keine Fehlerseite.
4. Zurück, in der Zeile ‚Zusammenarbeit allgemein‘ auf den Link tippen.
5. Erwartet: die Zusammenarbeit öffnet sich mit ‚**Version 2.3.2**‘, ebenfalls aus `fassung/4.14.1`.

## 3.13.0 – 14.10.2026 (Neben)

Reiselogbuch 3.13.0 · AppDesign 4.14.0 (Designrichtlinie allgemein 4.14.0) · Designrichtlinie Reiselogbuch 3.13.0 · Zusammenarbeit allgemein 2.3.2

APD-5 Version B – feste AppDesign-Fassung und Veröffentlichungs-Skript (Testfall-Liste `AppDesign/arbeit/APD-5 Testfall-Liste.md`,
Teile D und E). Die App sieht unverändert aus; sie lädt die Bausteine jetzt aus ihrer festen Fassung.

- **Feste Fassung (APD-5/D-2, D-8):** `index.html` und `sw.js` laden `../AppDesign/fassung/4.14.0/design.css` und `…/ui.js`
  statt `../AppDesign/v4/…?v=4.13.0`; `AD_NEEDED` = 4.14.0. Eine neue AppDesign-Version ändert das Reiselogbuch nicht mehr,
  bis es nach Rückfrage gehoben wird (Zusammenarbeit 0 Nr. 10). Offline aus dem Zwischenspeicher wie bisher.
- **Prüfungen der eigenen Fassung (APD-5/D-1):** alle Prüfskripte binden `../../AppDesign/fassung/4.14.0/tests/…` ein.
- **Neue Prüfungen (version-regeln, doku-regeln):** Pfad = `AD_NEEDED` in `index.html` und `sw.js`, nichts aus `v4/`; ein
  absichtlich geänderter Arbeitsstand `v4/` (roter Knopf, Skriptfehler) erreicht die App nicht (APD-5/D-3); Prüfsummen der
  Fassungen (APD-5/D-1); README verlinkt die Richtlinien der Markierung `v4.14.0` (D-6); ‚gilt sofort für alle Apps‘ und `?v=`
  nirgends mehr (APD-5/D-7, W-4).
- **Versionen mit dem Skript (APD-5/E-1):** `node ../AppDesign/werkzeug/veroeffentlichen.mjs vorbereiten --ad 4.14.0 --app
  reiselogbuch=3.13.0` hat `APP_VERSION`, `APP_BUILT`, Cache-Name, Pfade, README-Tabelle, PROMPT-Zeile, Richtlinien- und
  Backlog-Kopf erhöht; veröffentlicht wird mit `… los` (erst AppDesign, dann das Reiselogbuch).
- **CLAUDE.md 3.2.0**, Designrichtlinie Reiselogbuch 3.13.0 (nur Version und Verweis auf allgemein 4.14.0).

Testfälle P-36 (Schritt für Schritt, Zusammenarbeit allgemein 2.3.2). Kein sichtbarer Unterschied erwartet.

**P-36/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.13.0 · erstellt am … · AppDesign 4.14.0‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.13.0‘ und ‚AppDesign 4.14.0‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-36/1 – App sieht unverändert aus (iPad)**
1. iPad quer, hell: App öffnen, ein Reiselogbuch mit mehreren Tagen öffnen.
2. Seitenleiste, Kopfzeile mit Kapsel, Tabelle und Mehr-Menü ansehen; dann iPad hochkant drehen.
3. In den Einstellungen (Mehr-Menü → Darstellung) ‚Dunkel‘ wählen und dasselbe ansehen, danach wieder ‚Automatisch‘.
4. Erwartet: alles sieht aus wie in 3.12.0 (Schrift, Farben, Schaltflächen, Abstände), hell und dunkel, quer und hoch.
5. Erwartet: beim Start kein Fenster ‚Neue Version wird geladen‘.

**P-36/2 – App sieht unverändert aus (iPhone)**
1. iPhone hoch, hell: App öffnen, Startliste ‚Reiselogbücher‘ ansehen, ein Reiselogbuch öffnen, einen Tag öffnen.
2. Darstellung ‚Dunkel‘ wählen und dasselbe ansehen, danach wieder ‚Automatisch‘.
3. Erwartet: alles sieht aus wie in 3.12.0, hell und dunkel; kein Fenster ‚Neue Version wird geladen‘.

**P-36/3 – Offline mit der eigenen Fassung (iPad oder iPhone)**
1. Die App nach P-36/0 einmal geöffnet haben, dann ganz schließen.
2. Flugmodus einschalten (Kontrollzentrum → Flugzeug), WLAN aus.
3. App öffnen, ein Reiselogbuch öffnen und das Mehr-Menü der Seitenleiste bzw. Startliste ansehen.
4. Erwartet: die App startet normal und sieht aus wie online; die Versionszeile nennt ‚Version 3.13.0‘ und ‚AppDesign 4.14.0‘;
   kein Fenster ‚Neue Version wird geladen‘.
5. Flugmodus wieder ausschalten.

## 3.12.0 – 14.10.2026 (Neben)

Reiselogbuch 3.12.0 · AppDesign 4.13.0 (Designrichtlinie allgemein 4.13.0) · Designrichtlinie Reiselogbuch 3.12.0 · Zusammenarbeit allgemein 2.3.1

APD-5 Version A – Prüfungen 2.0 (Testfall-Liste `AppDesign/arbeit/APD-5 Testfall-Liste.md`). Sichtbar ändert sich nichts; neu ist nur
eine unsichtbare, größere Antippfläche an kurzen Quartiernamen.

- **Quartier-Link (R-3.1, Fund der neuen Grundregeln):** Der Maps-Link eines Quartiers war nur so breit wie sein Name –
  ‚Hotel‘ 42 px statt mindestens 44. Jetzt ist die Antippfläche unsichtbar mindestens 44 px breit (wie iOS); Schrift und
  Abstände bleiben gleich. Warum übersehen: `hig.mjs` prüfte nur mit langen Quartiernamen; erst die Grundregeln nach jedem
  Schritt der Ablauf-Tests laufen auch mit ‚Hotel‘.
- **Alle 19 Prüfskripte melden Fehler** mit Sollwert und Rückgabewert (vorher gaben 6 nur Werte aus und konnten nie rot
  werden, `alle.sh` meldete immer 0); Grundregeln nach jedem Schritt; jeder Test in Chromium und WebKit.
- **`tests/alle.mjs` (neu):** alle Prüfungen parallel, schnellste zuerst, Abbruch beim ersten Fehler; `alle.sh` ruft es auf.
  Dauer: 40 Läufe (Chromium + WebKit) in etwa 4 min, vorher 9 min 15 s nur Chromium.
- **`tastatur.mjs`:** Tastatur wie Safari über den sichtbaren Bereich nachgebildet – vorher schaltete das verkleinerte
  Fenster die App in die iPhone-Ansicht, geprüft wurde also die falsche Ansicht; jetzt iPad quer und hoch, iPhone hoch.
- **Gegenproben:** `node tests/alle.mjs --gegenprobe` (40 Läufe rot) und `--gegenprobe grundregeln` (24 Läufe rot) – jeder
  Test kann rot werden.
- **CLAUDE.md 3.1.0**, Designrichtlinie Reiselogbuch 3.12.0 (Ausprägung R-3.1 Maps-Link).

Testfälle P-35 (Schritt für Schritt, Zusammenarbeit allgemein 2.3.1). Bis auf P-35/1 kein sichtbarer Unterschied erwartet.

**P-35/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.12.0 · erstellt am … · AppDesign 4.13.0‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.12.0‘ und ‚AppDesign 4.13.0‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-35/1 – Kurzen Quartiernamen antippen (iPad)**
1. iPad quer, hell: ein Reiselogbuch öffnen und einen Tag mit einem kurzen Quartiernamen suchen (sonst im Fenster des Tages
   bei ‚Quartier‘ z. B. ‚Hotel‘ eintragen, Ort z. B. ‚Wien‘, Häkchen).
2. In der Tabelle in der Spalte Quartier knapp **neben** den unterstrichenen bzw. blauen Namen tippen (etwa eine
   Fingerkuppe rechts davon, noch vor dem Komma bzw. dem Ort).
3. Erwartet: Google Maps öffnet sich mit dem Quartier – wie beim Tippen direkt auf den Namen.
4. Erwartet: Der Name sieht aus wie vorher (gleiche Schrift, kein zusätzlicher Abstand vor dem Komma).

## 3.11.7 – 14.10.2026 (Korrektur)

Reiselogbuch 3.11.7 · AppDesign 4.12.2 (Designrichtlinie allgemein 4.12.2) · Designrichtlinie Reiselogbuch 3.11.7 · Zusammenarbeit allgemein 2.2.0

APD-2 Schritte 3 und 4 – nur Texte und Prüfungen, die App sieht gleich aus:

- **Designrichtlinie Reiselogbuch 3.11.7:** Wiederholungen allgemeiner Regeln durch Verweise ersetzt (Backup-Kachel R-9.1,
  Suche R-2.3, Vorschau R-6.4, Abfragen R-4.3, Diktieren und Großbuchstaben R-5.2); alter Text ‚Backup laden … werden
  ersetzt‘ gestrichen (seit 4.10.0 Abfrage mit Abgleichen und Ersetzen, R-9.2); Feldnamen des Abgleichberichts wie in der
  App (‚Reisemittel‘ statt ‚Verkehrsmittel‘).
- **PROMPT.md:** Versionszeile nachgeführt (stand noch auf 3.11.4 / 4.11.4); ‚Läuft nur auf dem iPad‘ → iPad und iPhone;
  ‚Backup laden ersetzt … alle Daten‘ → Abgleichen oder Ersetzen.
- **CLAUDE.md 3.0.0:** zuerst UEBERGABE.md, Regeln nur als Verweis auf AppDesign, Einbindung mit `?v=`, Prüfung mit
  `sh tests/alle.sh`; BACKLOG-Kopf: 2–3 Punkte statt ‚etwa 5‘.
- **Prüfungen:** `doku-regeln.mjs` ruft `checkCollab` auf (AppDesign 4.12.2; vorher rot, jetzt grün); `regeln-ablauf.mjs`
  prüft die Vorschau (R-6.4) jetzt auch am iPad hoch und am iPhone quer – mit nicht wischbarer Vorschau rot, dann grün.

Testfälle P-34 (Schritt für Schritt, Zusammenarbeit allgemein 2.2.0). Kein sichtbarer Unterschied in der App erwartet.

**P-34/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.7 · erstellt am … · AppDesign 4.12.2‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.7‘ und ‚AppDesign 4.12.2‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

## 3.11.6 – 14.10.2026 (Korrektur)

Reiselogbuch 3.11.6 · AppDesign 4.12.1 (Designrichtlinie allgemein 4.12.1) · Designrichtlinie Reiselogbuch 3.11.6 · Zusammenarbeit allgemein 2.1.1

Korrekturen aus P-32 (1, 2, 4 nicht ok; 0 und 3 ok) und eine neue Bezeichnung:

- **P-32/1 – Reisemittel im Abgleichbericht:** ‚Neu‘ und ‚Vorher‘ zeigen die Reisemittel jetzt mit Symbol und Namen wie in der
  App (‚✈️ Flugzeug, 🚆 Zug‘). Bisher stand dort der gespeicherte Wert, also die internen Kürzel (‚flug, pkw‘). Warum die
  Prüfung es übersah: Sie verglich in 3.11.5 nur die Feldnamen, nicht die Werte. Jetzt prüft sie auch die Werte; sie
  meldete den Fehler, dann behoben.
- **P-32/2 – Seitenleiste bei der Suche (iPad):** Bei offener Tastatur verschiebt Safari den sichtbaren Bereich, wenn die
  Seite zum ersten Treffer weit nach unten springt. Die Kopfzeile ging mit, die Seitenleiste nicht – sie rückte nach oben.
  Jetzt wandert sie mit (AppDesign 4.12.1). Warum die Prüfung es übersah: Die Tastatur war nur durch ein kleineres Fenster
  nachgebildet; Chrome verschiebt den sichtbaren Bereich nie. Die Prüfung bildet jetzt die Verschiebung von Safari nach;
  sie meldete den Fehler (iPad und iPhone-Startliste), dann behoben.
- **P-32/4 – Spalten der Ausgabe:** Die Tagestabelle (Vorschau, HTML, PDF) hat feste Anteile – Verlauf und ‚Wie war was?‘
  je 28, Essen und Quartier je 22, ‚Tag‘ so schmal wie das Datum (Variante c). Die Breite hängt nicht mehr von der
  Textmenge ab; die letzten beiden Spalten sind immer gleich breit. Neue Prüfung der Anteile (erst rot, dann grün).
- **‚Gesamtausgaben‘** statt ‚Gesamtkosten‘ – in der App (iPad und iPhone), in Ausgabe und Vorschau und als Feldname im
  Abgleichbericht.

Testfälle P-33 (Schritt für Schritt, Zusammenarbeit allgemein 2.1.1). Sie ersetzt P-32.

**P-33/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.6 · erstellt am … · AppDesign 4.12.1‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.6‘ und ‚AppDesign 4.12.1‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-33/1 – Reisemittel im Abgleichbericht mit Namen**
1. iPad quer, hell: ein Reiselogbuch öffnen → ‚…‘ (Mehr) → ‚Einstellungen‘ → bei ‚Reisemittel‘ ‚Zug‘ antippen → Häkchen.
2. iPad: Seitenleiste ‚…‘ → ‚Backup erstellen‘ → ‚In Dateien sichern‘.
3. Erwartet am iPad: kleines Fenster ‚Backup‘ mit ‚✅‘.
4. iPhone hoch: Startliste ‚…‘ → ‚Backup laden‘ → diese Datei → ‚Abgleichen‘.
5. Erwartet am iPhone: ‚Auf diesem iPhone hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘
6. ‚Abgleichbericht anzeigen‘ tippen.
7. Erwartet am iPhone: Zeile ‚Reisemittel‘ – in ‚Neu‘ die Reisemittel mit Symbol und Großbuchstaben (z. B. ‚✈️ Flugzeug,
   🚆 Zug‘), in ‚Vorher‘ ebenso (z. B. ‚✈️ Flugzeug‘); keine Kürzel wie ‚flug‘.
8. Danach am iPad ‚Zug‘ wieder abwählen, wenn es nicht gewünscht ist.

**P-33/2 – iPad: Seitenleiste bleibt bei der Suche stehen**
1. iPad quer, hell, Seitenleiste sichtbar: ein Reiselogbuch mit vielen Tagen öffnen.
2. Lupe antippen und ein Wort eingeben, das nur weit unten vorkommt; die Tastatur bleibt offen; kurz warten.
3. Erwartet: die Seite springt zum ersten Treffer; die Seitenleiste bleibt an ihrem Platz (oben mit dem gleichen Abstand
   wie vorher), Kopfzeile und Suchzeile ebenso.
4. Mit ⌄ zum nächsten Treffer. Erwartet: ebenso.
5. iPad hoch mit eingeblendeter Seitenleiste wiederholen. Erwartet: ebenso.

**P-33/3 – Spalten der Vorschau**
1. iPad quer, hell: ein Reiselogbuch mit viel Text in allen Spalten öffnen → Teilen (Icon) → ‚Vorschau‘.
2. Erwartet: ‚Tag‘ so schmal wie das Datum; ‚Verlauf‘ und 🙂☹️😉 gleich breit; 🍽️🍷☕️ und 😴💤 gleich breit und etwas
   schmaler – die letzte Spalte ist nicht mehr zusammengequetscht.
3. ‚PDF‘ tippen. Erwartet: im PDF dieselbe Aufteilung.
4. iPhone hoch: Vorschau öffnen und seitlich wischen. Erwartet: dieselbe Aufteilung.

**P-33/4 – ‚Gesamtausgaben‘**
1. iPad quer: ein Reiselogbuch öffnen und nach unten wischen.
2. Erwartet: unter dem Fazit die Überschrift ‚Gesamtausgaben‘ (nicht ‚Gesamtkosten‘), darunter das Betragsfeld.
3. Teilen → ‚Vorschau‘. Erwartet: in der Vorschau ebenfalls ‚Gesamtausgaben‘.
4. iPhone hoch: ein Reiselogbuch öffnen und nach unten wischen. Erwartet: ‚Gesamtausgaben‘.

## 3.11.5 – 14.10.2026 (Korrektur)

Reiselogbuch 3.11.5 · AppDesign 4.12.0 (Designrichtlinie allgemein 4.12.0) · Designrichtlinie Reiselogbuch 3.11.5 · Zusammenarbeit allgemein 2.1.1

- **AppDesign 4.12.0 – Regelkatalog neu (APD-2a):** Die allgemeinen Regeln sind nach Themen geordnet (R-1.1 bis R-10.4,
  vorher R-01 bis R-52). Alle Prüfskripte melden die neuen Nummern; jede Regel hat genau eine Prüfung. Neu geprüft werden
  Suche (R-2.3), Fenster-Kopfzeile (R-4.4), Großbuchstaben (R-5.2), Fehlermeldungen (R-5.3), Auswahl-Kapsel (R-5.4),
  Vorschau (R-6.4), Zebra je Tabellenzeile in der Tagestabelle (R-6.1), höchstens eine blaue Hauptaktion (R-3.3), gleiches
  Icon für gleiche Aktion (R-10.1) und die Leisten bei offener Tastatur (R-2.1). Die App selbst ändert sich dadurch nicht.
- **RLB-83:** Im Abgleichbericht heißt das Feld jetzt ‚Reisemittel‘ wie im Fenster ‚Einstellungen‘ (vorher ‚Verkehrsmittel‘).
  Eine neue Prüfung vergleicht die Feldnamen des Berichts mit denen im Fenster; sie meldete den Fehler, dann behoben.
- AppDesign wird mit `?v=4.12.0` geladen; README ‚Verwendete Versionen‘ nachgeführt (nannte noch Zusammenarbeit 2.0.0).

Testfälle P-32 (Schritt für Schritt, Zusammenarbeit allgemein 2.1.1).

**P-32/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.5 · erstellt am … · AppDesign 4.12.0‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.5‘ und ‚AppDesign 4.12.0‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-32/1 – Abgleichbericht nennt ‚Reisemittel‘ (RLB-83)**
1. iPad quer, hell: ein Reiselogbuch öffnen → ‚…‘ (Mehr) → ‚Einstellungen‘ → bei ‚Reisemittel‘ ein weiteres Mittel
   antippen (z. B. ‚Zug‘) → Häkchen.
2. iPad: Seitenleiste ‚…‘ → ‚Backup erstellen‘ → ‚In Dateien sichern‘.
3. Erwartet am iPad: kleines Fenster ‚Backup‘ mit ‚✅‘.
4. iPhone hoch: Startliste ‚…‘ → ‚Backup laden‘ → diese Datei → ‚Abgleichen‘.
5. Erwartet am iPhone: Fenster ‚Auf diesem iPhone hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘
6. ‚Abgleichbericht anzeigen‘ tippen.
7. Erwartet am iPhone: in der Tabelle in der Spalte ‚Feld‘ ‚Reisemittel‘ (nicht ‚Verkehrsmittel‘), daneben Neu und Vorher.
8. Danach am iPad das Reisemittel wieder abwählen, wenn es nicht gewünscht ist.

**P-32/2 – Suche unverändert (R-2.3, jetzt automatisch geprüft)**
1. iPad quer, hell: ein Reiselogbuch mit vielen Tagen öffnen → Lupe in der Kopfzeile antippen.
2. Ein Wort eingeben, das weit unten vorkommt, und kurz warten.
3. Erwartet: rechts im Suchfeld ‚1 von n‘; der Tag mit dem Treffer steht direkt unter der Suchzeile; nur Tage mit Treffern.
4. Mehrmals ⌄ tippen bis zum letzten Treffer, dann noch einmal.
5. Erwartet: ‚n von n‘ bleibt, ⌄ ist grau – kein Sprung zum ersten Treffer.
6. Am iPhone hoch wiederholen. Erwartet: ebenso.

**P-32/3 – Fenster-Kopfzeile und Fehlermeldung unverändert (R-4.4, R-5.3)**
1. iPad quer, hell: ein Reiselogbuch öffnen → ‚…‘ → ‚Einstellungen‘.
2. Erwartet: x links, Häkchen rechts grau; keine rote Meldung.
3. Den Reisetitel ganz löschen.
4. Erwartet: Häkchen blau; unter dem Feld rot ‚Bitte einen Reisetitel eingeben.‘, das Feld ist rot umrandet.
5. x antippen. Erwartet: Abfrage ‚Änderungen verwerfen‘ / ‚Weiter bearbeiten‘ → ‚Änderungen verwerfen‘ schließt, der
   Titel ist unverändert.

**P-32/4 – Vorschau unverändert (R-6.4)**
1. iPhone hoch, dunkel: ein Reiselogbuch öffnen → Teilen (Icon) → ‚Vorschau‘.
2. Erwartet: die Vorschau ist hell (weiß, schwarze Schrift), oben rechts [PDF · Teilen]; seitlich wischen zeigt die
   ganze Seite.
3. Am iPad hoch wiederholen. Erwartet: ebenso.

## 3.11.4 – 14.10.2026 (Korrektur)

Reiselogbuch 3.11.4 · AppDesign 4.11.4 (Designrichtlinie allgemein 4.11.4) · Designrichtlinie Reiselogbuch 3.11.4 · Zusammenarbeit allgemein 1.16.0

- RLB-82: Im Abgleichbericht ist jedes Reiselogbuch eine Tabellenzeile – sein Name ist in der ersten Spalte über alle seine
  Zeilen zusammengefasst, alle Zellen dahinter haben dieselbe Farbe, weiß und grau wechseln je Reiselogbuch (R-52).
  3.11.3 färbte innerhalb eines Reiselogbuchs abwechselnd; die Prüfung erkennt das jetzt.

Testfälle P-31 (Schritt für Schritt, Zusammenarbeit allgemein 1.16.0). Sie ersetzt P-30.

**P-31/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.4 · erstellt am … · AppDesign 4.11.4‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.4‘ und ‚AppDesign 4.11.4‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-31/1 – Abgleichbericht: Tabelle wie die HTML-Ausgabe, eine Farbe je Reiselogbuch**
1. iPad: in drei Reiselogbüchern je einen Tag ändern (im ersten Verlauf und Wetter, dazu einen zweiten Tag), ✓;
   ‚Backup erstellen‘ → ‚In Dateien sichern‘.
2. iPhone: ‚Backup laden‘ → diese Datei → ‚Abgleichen‘.
3. Erwartet im Fenster: ‚Auf diesem iPhone hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘
4. ‚Abgleichbericht anzeigen‘ tippen.
5. Erwartet: Der Name jedes Reiselogbuchs steht einmal links, über alle seine Zeilen zusammengefasst; alle Zellen dieses
   Reiselogbuchs haben dieselbe Farbe – das erste weiß, das zweite grau, das dritte weiß.
6. Erwartet: Alle Linien sind gleich dünn; der Kopf ist grau mit fetter Schrift.
7. Zum Vergleich ein Reiselogbuch öffnen → Teilen → ‚Vorschau‘. Erwartet: Schrift, Kopf, Linien und Abstände gleich.
8. Am iPad hoch und quer und am iPhone quer wiederholen. Erwartet: ebenso.

## 3.11.3 – 14.10.2026 (Korrektur)

Reiselogbuch 3.11.3 · AppDesign 4.11.3 (Designrichtlinie allgemein 4.11.3) · Designrichtlinie Reiselogbuch 3.11.3 · Zusammenarbeit allgemein 1.16.0

- RLB-81 (P-29/3): Der Abgleichbericht wich von der Tabelle der HTML-Ausgabe ab (dickere Linie zwischen den
  Reiselogbüchern, keine grauen Zeilen, Kopf nur halbfett). Jetzt verwenden Ausgabe und Bericht dieselbe Mustertabelle aus
  AppDesign (neue Regel R-52); die Prüfung vergleicht jede Tabelle Eigenschaft für Eigenschaft mit ihr. Jede zweite Zeile ist
  über die ganze Breite grau; Reiselogbuch, Tag, Gerät und Zeitpunkt stehen nur in der ersten Zeile ihrer Gruppe.

Testfälle P-30 (Schritt für Schritt, Zusammenarbeit allgemein 1.16.0).

**P-30/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.3 · erstellt am … · AppDesign 4.11.3‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.3‘ und ‚AppDesign 4.11.3‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-30/1 – Abgleichbericht: Tabelle wie die HTML-Ausgabe**
1. iPad: in zwei Reiselogbüchern je einen Tag ändern, ✓; ‚Backup erstellen‘ → ‚In Dateien sichern‘.
2. iPhone: ‚Backup laden‘ → diese Datei → ‚Abgleichen‘.
3. Erwartet im Fenster: ‚Auf diesem iPhone hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘
4. ‚Abgleichbericht anzeigen‘ tippen.
5. Erwartet: Die Linie zwischen den beiden Reiselogbüchern ist genauso dünn wie alle anderen Linien; der Kopf ist grau
   mit fetter Schrift; jede zweite Zeile ist über die ganze Breite leicht grau (keine halb graue Zeile); Reiselogbuch und
   Tag stehen nur in der ersten Zeile ihrer Gruppe.
6. Zum Vergleich ein Reiselogbuch öffnen → Teilen → ‚Vorschau‘.
7. Erwartet: Schrift, Kopf, Linien, Abstände und graue Zeilen sehen in beiden Tabellen gleich aus.
8. Am iPad hoch und quer und am iPhone quer wiederholen. Erwartet: ebenso.

## 3.11.2 – 14.10.2026 (Korrektur)

Reiselogbuch 3.11.2 · AppDesign 4.11.2 (Designrichtlinie allgemein 4.11.2) · Designrichtlinie Reiselogbuch 3.11.2 · Zusammenarbeit allgemein 1.16.0

- RLB-79 (P-27/8): Im Abgleichbericht ragten Datum und Uhrzeit in die Nachbarzellen (iPhone, iPad hoch). Jetzt bricht jede
  Zelle um. Warum die Prüfung es übersah: R-37 prüfte nur Tabellen der App-Seite, nicht in Fenstern und Vorschauen – jetzt
  jede Zelle überall, auch nach seitlichem Wischen.
- RLB-80 (P-27/8): Der Abgleichbericht hat oben rechts die Kapsel wie die Vorschau der Ausgabe: PDF und Teilen.
- RLB-78: Beim Drehen (quer ↔ hoch) bleibt oben derselbe Tag stehen – iPad und iPhone (neue Regel R-51, Baustein in
  AppDesign). Die Prüfung bildet jetzt Safari nach, das keinen Scroll-Anker kennt.

Testfälle P-29 (Schritt für Schritt, Zusammenarbeit allgemein 1.16.0).

**P-29/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.2 · erstellt am … · AppDesign 4.11.2‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.2‘ und ‚AppDesign 4.11.2‘.
6. Erscheint ‚Neue Version wird geladen‘ oder eine andere Version: App schließen, ein paar Minuten warten, neu öffnen.

**P-29/1 – iPad: oberster Tag bleibt beim Drehen**
1. iPad quer halten, ein Reiselogbuch mit vielen erfassten Tagen öffnen.
2. Nach unten wischen, bis z. B. der 10. Tag ganz oben unter der Leiste steht.
3. Auf hoch drehen.
4. Erwartet: Oben steht weiter derselbe Tag.
5. Zurück auf quer drehen.
6. Erwartet: Oben steht weiter derselbe Tag.

**P-29/2 – iPhone: oberster Tag bleibt beim Drehen**
1. iPhone hoch halten, dasselbe Reiselogbuch öffnen.
2. Nach unten wischen, bis z. B. der 10. Tag ganz oben unter der Leiste steht.
3. Auf quer drehen.
4. Erwartet: Oben steht weiter derselbe Tag.
5. Zurück auf hoch drehen.
6. Erwartet: Oben steht weiter derselbe Tag.

**P-29/3 – Abgleichbericht: keine Zelle ragt über (iPhone hoch und quer, iPad hoch und quer)**
1. iPad: in einem Tag den Verlauf ändern, ✓; ‚Backup erstellen‘ → ‚In Dateien sichern‘.
2. iPhone: ‚Backup laden‘ → diese Datei → ‚Abgleichen‘.
3. Erwartet im Fenster: ‚Auf diesem iPhone hat sich etwas geändert – Einzelheiten im Abgleichbericht.‘
4. ‚Abgleichbericht anzeigen‘ tippen und die Tabelle bis ganz nach rechts wischen.
5. Erwartet: Datum, Uhrzeit und Texte stehen vollständig in ihrer Zelle, lange Inhalte brechen in die nächste Zeile um;
   nichts ragt in eine Nachbarzelle.
6. iPhone quer drehen. Erwartet: ebenso.
7. Am iPad (hoch und quer) einen Abgleich mit der Datei vom iPhone machen und den Bericht öffnen. Erwartet: ebenso.

**P-29/4 – Abgleichbericht: PDF**
1. Den Abgleichbericht öffnen (wie in P-29/3, Schritte 1 bis 4).
2. Erwartet: Oben rechts eine Kapsel mit ‚PDF‘ und dem Teilen-Symbol – wie bei der Vorschau der Ausgabe.
3. ‚PDF‘ tippen.
4. Erwartet: Das Drucken-Menü öffnet sich mit dem Bericht; darüber das Fenster ‚Abgleichbericht‘ mit ✅ ‚Drucken-Menü
   geöffnet für Abgleichbericht Reiselogbuch JJJJ.MM.TT hh.mm.pdf‘.
5. Im Drucken-Menü ‚Teilen‘ → ‚In Dateien sichern‘. Erwartet: Die PDF-Datei zeigt den Bericht ohne Fenster und Leisten.

## 3.11.1 – 13.10.2026 (Korrektur)

Reiselogbuch 3.11.1 · AppDesign 4.11.1 (Designrichtlinie allgemein 4.11.1) · Designrichtlinie Reiselogbuch 3.11.1 · Zusammenarbeit allgemein 1.15.0

- RLB-77 (Vorbeugen gegen P-26/6, 7, 9):
  - Die README zeigt ganz oben ‚Verwendete Versionen‘ mit Links zu allen allgemeinen Regelwerken (R-49).
  - Jede Testfälle beginnen mit /0 ‚Version prüfen‘, und jeder Schritt nennt die Meldung je Gerät (R-50).
  - ‚Fertig‘ gibt es erst nach den erfolgreichen Pages-Läufen beider Repos (Zusammenarbeit allgemein 1.15.0).
- Neue Prüfung `tests/doku-regeln.mjs` (R-49, R-50). Die App selbst ist unverändert, nur auf AppDesign 4.11.1 umgestellt.

Testfälle P-28 (Schritt für Schritt, Zusammenarbeit allgemein 1.15.0). Danach die offenen Usertests P-27/1 bis P-27/9
aus 3.11.0 mit dieser Version prüfen.

**P-28/0 – Version prüfen**
1. Auf iPad und iPhone die App ganz schließen (vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.
2. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
3. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.1 · erstellt am … · AppDesign 4.11.1‘.
4. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr).
5. Erwartet: dieselbe Zeile mit ‚Version 3.11.1‘ und ‚AppDesign 4.11.1‘.
6. Erscheint beim Start das Fenster ‚Neue Version wird geladen‘ oder steht eine andere Version da: App ganz schließen,
   ein paar Minuten warten, neu öffnen; erst weiter prüfen, wenn beide Versionen stimmen.

**P-28/1 – Versionen auf GitHub nachsehen**
1. Im Browser https://github.com/g811141a/ReiseLogBuch öffnen.
2. Erwartet: Unter der Dateiliste steht die README mit dem Abschnitt ‚Verwendete Versionen‘: Reiselogbuch 3.11.1,
   AppDesign 4.11.1, Designrichtlinie allgemein 4.11.1, Designrichtlinie Reiselogbuch 3.11.1, Zusammenarbeit allgemein
   1.15.0.
3. Auf den Link ‚README - Designrichtlinie allgemein.md‘ tippen.
4. Erwartet: Die Richtlinie öffnet sich und nennt oben ‚Version 4.11.1‘.

## 3.11.0 – 13.10.2026 (Nebenversion)

Reiselogbuch 3.11.0 · AppDesign 4.11.0 (Designrichtlinie allgemein 4.11.0) · Designrichtlinie Reiselogbuch 3.11.0 · Zusammenarbeit allgemein 1.14.0

- RLB-73 (P-26/6, P-26/7): Auf dem Gerät lief beim Test noch die alte AppDesign-Fassung (Hinweise mit ‚drüben‘). Neu (R-48):
  Die App lädt `ui.js` und `design.css` mit der Versionsnummer (`?v=4.11.0`) und meldet beim Start ‚Neue Version wird
  geladen‘, wenn eine andere Fassung geladen ist. Die Versionszeile im Mehr-Menü nennt jetzt auch ‚AppDesign 4.11.0‘.
- RLB-74 (P-26/1): Die Seitenleiste hat einen einzigen Zustand für quer und hoch. Nur Tippen ändert ihn, Drehen nie – auch
  nicht die Zwischengrößen, die iOS beim Drehen meldet (R-47).
- RLB-75 (P-26/4): Das Kontextmenü des letzten Eintrags wird nach dem Loslassen noch einmal ausgerichtet. Rückt die Liste
  trotzdem nicht, steht es über der Kachel, nie hinter ‚Backup erstellen‘ (R-40). Der Platz unter der Liste verschwindet
  beim Schließen wieder.
- RLB-76 (P-26/8, P-26/9): Ergebnis des Abgleichs neu (R-44):
  - Ein kleines Fenster ‚Abgleichen‘ ohne Einzelheiten zeigt die Schaltfläche ‚Abgleichbericht anzeigen‘.
  - Der Abgleichbericht ist eine Vorschau wie die Ausgabe und lässt sich als HTML teilen. Er enthält die Tabelle der
    Änderungen (Reiselogbuch · Tag · Feld · Neu · Vorher · Vom Gerät · Geändert am). Darunter stehen die Anzahl der
    unveränderten Reiselogbücher, die Tabelle ‚Auf diesem … neuer als im Backup – bleibt so‘ und die Hinweise.
  - Ohne Änderung erscheint nur ‚Alles war schon auf dem gleichen Stand.‘ ohne Schaltfläche.
  - Ist dieses Gerät neuer, heißt es ‚hat sich nichts geändert‘, nicht mehr ‚gleicher Stand‘.
- Neue Prüfung `tests/version-regeln.mjs` (R-48). Das Prüfskript misst jetzt auch das Ergebnisfenster und den
  Abgleichbericht.

Testfälle P-27 (Schritt für Schritt, Zusammenarbeit allgemein 1.14.0). **Vorher auf beiden Geräten die App ganz schließen
(vom unteren Rand nach oben wischen und wegschieben) und neu öffnen.**

**P-27/0 – richtige Version auf beiden Geräten**
1. iPad: in der Seitenleiste oben auf ‚…‘ (Mehr) tippen.
2. Erwartet: unten grau ‚Reiselogbuch · Version 3.11.0 · erstellt am … · AppDesign 4.11.0‘.
3. iPhone: Startliste ‚Reiselogbücher‘ → oben ‚…‘ (Mehr) → gleiche Zeile mit 3.11.0 und AppDesign 4.11.0.
4. Erscheint beim Start stattdessen das Fenster ‚Neue Version wird geladen‘: App ganz schließen, ein paar Minuten warten,
   neu öffnen und erst dann weiter prüfen.

**P-27/1 – iPad: sichtbare Seitenleiste bleibt beim Drehen**
1. iPad quer halten, die Seitenleiste ist links sichtbar.
2. iPad auf hoch drehen.
3. Erwartet: Die Seitenleiste bleibt sichtbar (über den Inhalt gelegt, dahinter abgedunkelt).
4. Zurück auf quer drehen.
5. Erwartet: Die Seitenleiste ist weiter sichtbar (fest links).
6. Noch zweimal schnell hin und her drehen – sie bleibt jedes Mal sichtbar.

**P-27/2 – iPhone quer: Kontextmenü des letzten Eintrags**
1. iPhone quer halten, Startliste ‚Reiselogbücher‘ öffnen.
2. Die Liste ganz nach unten wischen, bis der letzte Eintrag direkt über ‚Backup erstellen‘ steht.
3. Lange auf diesen letzten Eintrag drücken und loslassen.
4. Erwartet: ‚Einstellungen‘ und ‚Reiselogbuch löschen‘ sind beide ganz zu sehen, linksbündig unter der Reise (oder,
   wenn die Liste nicht weiter rücken kann, über ihr) – nie hinter der Kachel ‚Backup erstellen‘.
5. Daneben tippen – das Menü schließt sich, unter der Liste bleibt kein leerer Platz.

**P-27/3 – iPhone hoch: Kontextmenü des letzten Eintrags**
1. iPhone hoch halten, Startliste ‚Reiselogbücher‘, ganz nach unten wischen.
2. Lange auf den letzten Eintrag drücken und loslassen.
3. Erwartet: wie P-27/2 – beide Punkte ganz zu sehen, über der Kachel ‚Backup erstellen‘.

**P-27/4 – Abgleich: auf dem iPad gelöscht, auf dem iPhone danach geändert**
1. Gleichen Stand herstellen: iPad ‚Backup erstellen‘ → In Dateien sichern (iCloud Drive); iPhone ‚Backup laden‘ →
   diese Datei → ‚Ersetzen‘.
2. iPad: ein Reiselogbuch (z. B. ‚Test A‘) lange drücken → ‚Reiselogbuch löschen‘.
3. iPad: ‚Backup erstellen‘ → In Dateien sichern.
4. iPhone: danach in ‚Test A‘ etwas ändern (z. B. einen Tag erfassen).
5. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
6. Erwartet im Fenster ‚Abgleichen‘: ‚✅ Abgeglichen mit dem Backup vom iPad (…)‘, darunter ‚Auf diesem iPhone hat sich
   nichts geändert – Hinweise im Abgleichbericht.‘ und die Schaltfläche ‚Abgleichbericht anzeigen‘ – kein ‚drüben‘.
7. ‚Abgleichbericht anzeigen‘ tippen.
8. Erwartet unter ‚Hinweise‘: ‚ℹ️ Auf dem iPad gelöscht, auf diesem iPhone danach noch geändert: Test A – bleibt
   erhalten.‘ ‚Test A‘ ist in der Liste noch da.

**P-27/5 – Abgleich: auf diesem iPhone gelöscht, im Backup noch vorhanden**
1. Gleichen Stand herstellen wie in P-27/4, Schritt 1.
2. iPhone: ein Reiselogbuch (z. B. ‚Test B‘) lange drücken → ‚Reiselogbuch löschen‘.
3. iPad: ‚Backup erstellen‘ → In Dateien sichern (‚Test B‘ ist darin noch vorhanden).
4. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
5. Erwartet im Fenster: ‚Auf diesem iPhone hat sich nichts geändert – Hinweise im Abgleichbericht.‘ mit der Schaltfläche.
6. ‚Abgleichbericht anzeigen‘ tippen.
7. Erwartet unter ‚Hinweise‘: ‚ℹ️ Auf diesem iPhone gelöscht, im Backup vom iPad noch vorhanden: Test B (gelöscht am …) –
   bleibt gelöscht. …‘ ‚Test B‘ bleibt auf dem iPhone gelöscht.

**P-27/6 – Abgleich: gleicher Tag, verschiedene Felder**
1. Gleichen Stand herstellen wie in P-27/4, Schritt 1.
2. Einen Tag ohne Einträge wählen (z. B. einen künftigen Tag).
3. iPad: diesen Tag antippen, nur das Wetter ☀️ wählen, ✓; dann ‚Backup erstellen‘ → In Dateien sichern.
4. iPhone: denselben Tag antippen, nur einen Verlauf schreiben (z. B. ‚Stadtrundgang‘), ✓; dann ‚Backup erstellen‘ →
   In Dateien sichern.
5. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘ → ‚Abgleichbericht anzeigen‘.
6. Erwartet im Bericht unter ‚Änderungen auf diesem iPhone‘: eine Zeile mit dem Reiselogbuch, dem Tag, Feld ‚Wetter‘,
   Neu ‚☀️‘, Vorher ‚–‘, Vom Gerät ‚iPad‘ und dem Zeitpunkt; unter ‚Auf diesem iPhone neuer als im Backup‘ der ‚Verlauf‘.
7. iPad: ‚Backup laden‘ → die Datei vom iPhone → ‚Abgleichen‘.
8. Erwartet auf beiden Geräten: Der Tag hat das Wetter ☀️ **und** den Verlauf ‚Stadtrundgang‘.

**P-27/7 – Abgleich: gleicher Tag, gleiches Feld**
1. Gleichen Stand herstellen wie in P-27/4, Schritt 1.
2. iPad: einen Tag antippen, den Verlauf auf ‚Version iPad‘ ändern, ✓; ‚Backup erstellen‘ → In Dateien sichern.
3. iPhone (danach): denselben Tag antippen, den Verlauf auf ‚Version iPhone‘ ändern, ✓; ‚Backup erstellen‘ → In Dateien
   sichern.
4. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
5. Erwartet im Fenster: ‚Auf diesem iPhone hat sich nichts geändert – Hinweise im Abgleichbericht.‘ (nicht ‚Alles war
   schon auf dem gleichen Stand‘); im Bericht unter ‚Auf diesem iPhone neuer als im Backup – bleibt so‘: Feld ‚Verlauf‘,
   ‚Version iPhone‘, im Backup ‚Version iPad‘.
6. iPad: ‚Backup laden‘ → die Datei vom iPhone → ‚Abgleichen‘ → ‚Abgleichbericht anzeigen‘.
7. Erwartet: unter ‚Änderungen auf diesem iPad‘ Feld ‚Verlauf‘, Neu ‚Version iPhone‘, Vorher ‚Version iPad‘, Vom Gerät
   ‚iPhone‘; auf beiden Geräten lautet der Verlauf jetzt ‚Version iPhone‘.

**P-27/8 – Abgleichbericht: Aussehen und Teilen (iPad quer, iPad hoch, iPhone hoch, iPhone quer)**
1. Einen Abgleich mit Änderungen machen (z. B. P-27/6) und ‚Abgleichbericht anzeigen‘ tippen.
2. Erwartet: großes Fenster ‚Abgleichbericht‘, weiß wie die Vorschau der Ausgabe (auch im Dunkelmodus); Kopf
   ‚Abgeglichen am · Backup · Ergebnis‘; Tabellen mit grauem Kopf und halbfetten Spaltenköpfen; unveränderte
   Reiselogbücher nicht in der Tabelle, nur ‚n Reiselogbücher sind unverändert.‘ darunter.
3. iPhone hoch: die Tabelle seitlich wischen – alle Spalten erreichbar, nichts abgeschnitten.
4. Oben rechts Teilen tippen → ‚In Dateien sichern‘.
5. Erwartet: Fenster mit ✅ und Dateiname ‚Abgleichbericht Reiselogbuch JJJJ.MM.TT hh.mm.html‘.
6. Die Prüfung in hell und dunkel und in beiden Lagen wiederholen.

**P-27/9 – Abgleich ohne Änderung**
1. Gleichen Stand herstellen wie in P-27/4, Schritt 1, danach nichts ändern.
2. iPhone: ‚Backup laden‘ → dieselbe Datei → ‚Abgleichen‘.
3. Erwartet: Fenster ‚Abgleichen‘ mit ‚Alles war schon auf dem gleichen Stand.‘ und **ohne** Schaltfläche.

## 3.10.1 – 13.10.2026 (Korrektur)

Reiselogbuch 3.10.1 · AppDesign 4.10.1 (Designrichtlinie allgemein 4.10.1) · Designrichtlinie Reiselogbuch 3.10.1 · Zusammenarbeit allgemein 1.14.0

- RLB-68 (P-25/4): Am iPad behält die Seitenleiste beim Drehen ihren Zustand (neue Regel R-47).
- RLB-69 (P-25/6): Das Kontextmenü einer Reise ist am iPhone nie mehr abgeschnitten oder hinter der Backup-Kachel;
  am iPad endet es über der Backup-Kachel.
- RLB-70 (P-25/14): Die Hinweise beim Abgleich nennen iPad bzw. iPhone beim Namen.
- RLB-71 (P-25/15, 16): Leere Felder aus dem Fenster ‚Tag‘ überschreiben beim Abgleich nichts mehr (z. B. das Wetter
  vom anderen Gerät).
- RLB-72: Zusammenarbeit allgemein 1.14.0 – Usertests am Ende jeder Umsetzung Schritt für Schritt.

Testfälle P-26 (Schritt für Schritt, Zusammenarbeit allgemein 1.14.0):

**P-26/1 – iPad: sichtbare Seitenleiste bleibt beim Drehen**
1. iPad quer halten, die Seitenleiste ist links sichtbar.
2. iPad auf hoch drehen.
3. Erwartet: Die Seitenleiste bleibt sichtbar (über den Inhalt gelegt).
4. Zurück auf quer drehen.
5. Erwartet: Die Seitenleiste ist weiter sichtbar (fest links).

**P-26/2 – iPad: ausgeblendete Seitenleiste bleibt ausgeblendet**
1. iPad quer halten, die Seitenleiste mit dem Knopf ▯ (Seitenleiste) ausblenden.
2. iPad auf hoch drehen.
3. Erwartet: Die Seitenleiste bleibt ausgeblendet.
4. Zurück auf quer drehen.
5. Erwartet: Die Seitenleiste ist weiter ausgeblendet.

**P-26/3 – iPhone hoch: Kontextmenü der untersten Reise**
1. iPhone hoch halten, Startliste ‚Reiselogbücher‘ öffnen.
2. Lange auf die unterste vollständig sichtbare Reise (direkt über ‚Backup erstellen‘) drücken.
3. Erwartet: Die Liste rückt etwas nach oben; das Menü steht linksbündig unter der Reise.
4. Erwartet: ‚Einstellungen‘ und ‚Reiselogbuch löschen‘ sind beide ganz zu sehen, das Menü endet über der Kachel ‚Backup erstellen‘.
5. Daneben tippen – das Menü schließt sich.

**P-26/4 – iPhone quer: Kontextmenü der untersten Reise**
1. iPhone quer halten, Startliste ‚Reiselogbücher‘ öffnen.
2. Lange auf die unterste vollständig sichtbare Reise drücken.
3. Erwartet: Das Menü steht linksbündig unter der Reise, beide Punkte ganz zu sehen, über der Kachel ‚Backup erstellen‘.

**P-26/5 – iPad: Kontextmenü der untersten Reise**
1. iPad quer, Seitenleiste sichtbar.
2. Lange auf die unterste vollständig sichtbare Reise drücken.
3. Erwartet: Das Menü steht neben der Reise, ist ganz zu sehen und endet über der Kachel ‚Backup erstellen‘.
4. Dasselbe am iPad hoch (Seitenleiste eingeblendet) wiederholen – gleiches Ergebnis.

**P-26/6 – Abgleich: auf dem iPad gelöscht, auf dem iPhone danach geändert**
1. Gleichen Stand herstellen: iPad ‚Backup erstellen‘ → In Dateien sichern (iCloud Drive); iPhone ‚Backup laden‘ → diese Datei → ‚Ersetzen‘.
2. iPad: ein Reiselogbuch (z. B. ‚Test A‘) lange drücken → ‚Reiselogbuch löschen‘.
3. iPad: ‚Backup erstellen‘ → In Dateien sichern.
4. iPhone: danach in ‚Test A‘ etwas ändern (z. B. einen Tag erfassen).
5. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
6. Erwartet: ‚Test A‘ bleibt auf dem iPhone; das Fenster zeigt ‚ℹ️ Auf dem iPad gelöscht, auf diesem iPhone danach noch geändert: Test A – bleibt erhalten.‘

**P-26/7 – Abgleich: auf diesem Gerät gelöscht, im Backup noch vorhanden**
1. Gleichen Stand herstellen: iPad ‚Backup erstellen‘ → In Dateien sichern; iPhone ‚Backup laden‘ → diese Datei → ‚Ersetzen‘.
2. iPhone: ein Reiselogbuch (z. B. ‚Test B‘) lange drücken → ‚Reiselogbuch löschen‘.
3. iPad: ‚Backup erstellen‘ → In Dateien sichern (‚Test B‘ ist darin noch vorhanden).
4. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
5. Erwartet: ‚Test B‘ bleibt auf dem iPhone gelöscht; das Fenster zeigt ‚ℹ️ Auf diesem iPhone gelöscht, im Backup vom iPad noch vorhanden: Test B (gelöscht am …) – bleibt gelöscht.‘

**P-26/8 – Abgleich: gleicher Tag, verschiedene Felder (Tag neu)**
1. Gleichen Stand herstellen: iPad ‚Backup erstellen‘ → In Dateien sichern; iPhone ‚Backup laden‘ → diese Datei → ‚Ersetzen‘.
2. Einen Tag ohne Einträge wählen (z. B. einen künftigen Tag).
3. iPad: diesen Tag antippen, nur das Wetter ☀️ wählen, ✓; dann ‚Backup erstellen‘ → In Dateien sichern.
4. iPhone: denselben Tag antippen, nur einen Verlauf schreiben (z. B. ‚Stadtrundgang‘), ✓; dann ‚Backup erstellen‘ → In Dateien sichern.
5. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
6. iPad: ‚Backup laden‘ → die Datei vom iPhone → ‚Abgleichen‘.
7. Erwartet auf beiden Geräten: Der Tag hat das Wetter ☀️ **und** den Verlauf ‚Stadtrundgang‘.

**P-26/9 – Abgleich: gleicher Tag, gleiches Feld**
1. Gleichen Stand herstellen: iPad ‚Backup erstellen‘ → In Dateien sichern; iPhone ‚Backup laden‘ → diese Datei → ‚Ersetzen‘.
2. iPad: einen Tag antippen, den Verlauf auf ‚Version iPad‘ ändern, ✓; ‚Backup erstellen‘ → In Dateien sichern.
3. iPhone (danach): denselben Tag antippen, den Verlauf auf ‚Version iPhone‘ ändern, ✓; ‚Backup erstellen‘ → In Dateien sichern.
4. iPhone: ‚Backup laden‘ → die Datei vom iPad → ‚Abgleichen‘.
5. iPad: ‚Backup laden‘ → die Datei vom iPhone → ‚Abgleichen‘.
6. Erwartet auf beiden Geräten: Der Verlauf lautet ‚Version iPhone‘ (die neuere Änderung).

## 3.10.0 – 12.10.2026 (Nebenversion)

Reiselogbuch 3.10.0 · AppDesign 4.10.0 (Designrichtlinie allgemein 4.10.0) · Designrichtlinie Reiselogbuch 3.10.0 · Zusammenarbeit allgemein 1.13.0

Sammelversion:

- RLB-63: Menüs und Untermenüs werden beim Drehen neu ausgerichtet – unter ihrer Schaltfläche, ganz sichtbar;
  die Seitenleiste bleibt dabei sichtbar (neue allgemeine Regel R-40, automatische Drehprüfung).
- RLB-65: iPhone – das Kontextmenü einer Reise steht linksbündig unter der Kachel, über ‚Backup erstellen‘;
  die Liste rückt dafür nötigenfalls nach oben.
- RLB-64: Abgleich je Feld (auch am selben Tag und in den Kopfdaten); hier Gelöschtes bleibt gelöscht, mit Hinweis
  ‚im Backup noch vorhanden‘; Hinweis, wenn drüben Gelöschtes hier weiter geändert wurde.
- RLB-66: Abgleich als allgemeine Regeln R-41 bis R-44 mit gemeinsamem Baustein und allgemeiner Prüfung; die Tabelle
  der Anwendungsfälle steht in der Designrichtlinie allgemein, Abschnitt 15.18.
- RLB-67: ‚Backup laden‘ besser lesbar – je eine Kachel für Abgleichen und Ersetzen mit Erklärung; Backup erstellen
  und laden als allgemeiner Standard R-45, R-46 (Abschnitt 15.19) mit allgemeiner Prüfung.

Testfälle P-25 (iPad und iPhone, jeweils hell und dunkel, quer und hoch) – mit den betroffenen Geräte-Regeln:

1. Mehr-Menü (…) öffnen, ‚Darstellung‘ antippen (Untermenü), dann drehen – Menü steht unter ‚…‘, Untermenü
   daneben, beides ganz sichtbar; zurückdrehen ebenso (R-40). Ebenso Teilen-Menü und Menü der Seitenleiste.
2. iPad quer: Menü der Seitenleiste offen, auf hoch drehen – die Seitenleiste bleibt, das Menü bleibt an ‚…‘.
3. iPhone: lange auf eine untere Reise drücken – Menü linksbündig unter der Kachel, ganz über ‚Backup erstellen‘.
4. ‚Backup erstellen‘ – kleines Fenster ‚Backup‘ mit ✅, die Backup-Kachel wird weiß (R-45).
5. ‚Backup laden‘ – oben ‚Backup vom …‘, darunter je eine Kachel Abgleichen und Ersetzen mit Erklärung in
   derselben Schrift, darunter Abbrechen; iPhone quer: Kacheln nebeneinander (R-46).
6. Abgleich nach der Tabelle (Designrichtlinie allgemein 15.18), z. B. Fälle 2, 3, 8, 12 – Ergebnis und Hinweise
   wie beschrieben (R-42, R-43, R-44).
7. Eine falsche Datei laden (z. B. ein Foto) – kleines Fenster ‚Backup laden‘ mit ⚠️ und Grund.

## 3.9.1 – 12.10.2026 (Korrektur)

Reiselogbuch 3.9.1 · AppDesign 4.9.1 (Designrichtlinie allgemein 4.9.1) · Designrichtlinie Reiselogbuch 3.9.1 · Zusammenarbeit allgemein 1.13.0

- RLB-62: Am iPhone quer war die Abfrage ‚Backup laden‘ höher als der Bildschirm (‚Abbrechen‘ nicht
  erreichbar) – jetzt breiter mit Knöpfen nebeneinander, sie passt ganz auf den Bildschirm. Am iPad
  hoch ragte das Fenster ‚Tag‘ 10 px über den unteren Rand – behoben. Neue Regel R-39 mit Prüfung.

Testfälle: weiter P-24 (bei Version 3.9.0) – dazu Punkt 7:

7. iPhone quer: ‚Backup laden‘ – die Abfrage ist ganz zu sehen, alle drei Knöpfe erreichbar (R-39);
   iPad hoch: Fenster ‚Tag‘ öffnen – es endet über dem unteren Rand.

## 3.9.0 – 12.10.2026 (Nebenversion)

Reiselogbuch 3.9.0 · AppDesign 4.9.0 (Designrichtlinie allgemein 4.9.0) · Designrichtlinie Reiselogbuch 3.9.0 · Zusammenarbeit allgemein 1.13.0

- RLB-3: Abgleich zwischen iPad und iPhone über ein Backup (z. B. in iCloud Drive). Jede Änderung
  bekommt Zeitpunkt und Gerät – je Reiselogbuch und je Tag; gelöschte Reiselogbücher werden gemerkt.
  ‚Backup laden‘ zeigt Zeitpunkt und Gerät des Backups und ob es neuer oder älter ist als die Daten
  hier, und fragt: **Abgleichen** · **Ersetzen** · **Abbrechen**. Abgleichen nimmt je Reiselogbuch
  und Tag die neuere Fassung, Gelöschtes wird auch hier gelöscht, Neues kommt dazu; das Ergebnis
  steht im kleinen Fenster. Jede Kachel zeigt ‚geändert am … · iPad/iPhone‘.
- Hinweis: Reiselogbücher, die seit dem Update noch nicht geändert wurden, haben noch keinen
  Zeitpunkt – beim ersten Abgleich bleibt dort das Vorhandene, Fehlendes kommt dazu.

So geht der Abgleich: auf dem einen Gerät ‚Backup erstellen‘ → ‚In Dateien sichern‘ → iCloud Drive;
auf dem anderen ‚Backup laden‘ → die Datei in iCloud Drive wählen → ‚Abgleichen‘.

Testfälle P-24 (iPad und iPhone, jeweils hell und dunkel, quer und hoch) – mit den betroffenen Geräte-Regeln:

1. Auf dem iPad einen Tag ändern – die Kachel zeigt ‚geändert am … · iPad‘ (gleich am iPhone: ‚· iPhone‘).
2. iPad: ‚Backup erstellen‘ → ‚In Dateien sichern‘ → iCloud Drive.
3. iPhone: einen anderen Tag ändern, dann ‚Backup laden‘ → die Datei vom iPad wählen – die Abfrage
   nennt Zeitpunkt und Gerät des Backups und ‚älter‘; Knöpfe Abgleichen (blau) · Ersetzen (rot) ·
   Abbrechen (R-38).
4. ‚Abgleichen‘ – das Fenster nennt Aktualisiert · Neu · Gelöscht · Unverändert; beide Änderungen
   sind jetzt auf dem iPhone.
5. Umgekehrt (iPhone → iPad) – danach sind beide Geräte gleich; ein gelöschtes Reiselogbuch ist auf
   beiden weg.
6. ‚Ersetzen‘ ersetzt wie bisher alles; ‚Abbrechen‘ ändert nichts.

## 3.8.1 – 12.10.2026 (Korrektur)

Reiselogbuch 3.8.1 · AppDesign 4.8.1 (Designrichtlinie allgemein 4.8.1) · Designrichtlinie Reiselogbuch 3.8.1 · Zusammenarbeit allgemein 1.13.0

- RLB-60: Regel R-05 verschärft – eine Symbolleiste, mit oder ohne Suchzeile, bewegt sich beim
  Wischen keinen Millimeter. Ist die Tastatur der Suche offen, schließt das erste Wischen nur die
  Tastatur, die Seite bleibt dabei stehen; das nächste Wischen scrollt. Das Prüfskript misst die
  Lage jeder Leiste beim Scrollen (iPad und iPhone, mit und ohne Suchzeile).

Testfälle P-23 (iPad und iPhone, jeweils hell und dunkel, quer und hoch) – ersetzt P-22/5:

1. Ohne Suche: Reiselogbuch langsam, schnell und über den Rand hinaus wischen – die Leiste bewegt
   sich keinen Millimeter (R-05).
2. Mit offener Suche (Tastatur offen): wischen – das erste Wischen schließt nur die Tastatur, Leiste
   und Suchzeile bewegen sich keinen Millimeter, auch nicht beim Schließen der Tastatur (R-05).
3. Mit offener Suche (Tastatur zu): wischen, auch über den Rand – Leiste und Suchzeile stehen still.
4. Seitenleiste (iPad) bzw. Startliste (iPhone) wischen – Kopf und Backup-Kachel stehen still.

## 3.8.0 – 12.10.2026 (Nebenversion)

Reiselogbuch 3.8.0 · AppDesign 4.8.0 (Designrichtlinie allgemein 4.8.0) · Designrichtlinie Reiselogbuch 3.8.0 · Zusammenarbeit allgemein 1.13.0

Sammelversion:

- RLB-57 (P-21/3, 5): Reihen von Smileys ohne Leerzeichen ragen nicht mehr über die Zelle hinaus –
  mehr als drei Smileys am Zeilenanfang sind Text und brechen am Rand um; lange Wörter werden nicht
  mehr zu einer schmalen Spalte gequetscht, die Suche markiert dort richtig. Spaltenköpfe bleiben
  in einer Zeile. Das Prüfskript prüft jetzt auch mit Smiley-Reihen wie in deinem Reiselogbuch.
- RLB-58 (P-21/2): Die Seitenleiste behält ihre Position – ein weiter unten gewähltes Reiselogbuch
  bleibt nach dem Öffnen sichtbar (iPad und iPhone).
- RLB-59: iPhone – Wischen bei offener Suche schließt die Tastatur (wie Apple); die Leiste mit der
  Suchzeile zittert nicht mehr.

Testfälle P-22 (iPad und iPhone, jeweils hell und dunkel, quer und hoch) – mit den betroffenen Geräte-Regeln:

1. Tag mit langen Smiley-Reihen ohne Leerzeichen (wie im Bildschirmfoto) in Wie war was? und
   Essen – alles bricht am Rand der Spalte um, nichts ragt in die Nachbarspalte (R-37).
2. 100 × ‚a‘ in einer Spalte – bricht am Rand um, keine schmale Buchstabensäule (R-37).
3. Suche nach ‚aaa‘ – die Treffer sind gelb markiert, die Darstellung bleibt wie ohne Suche.
4. iPad: In der Seitenleiste nach oben wischen, ein unteres Reiselogbuch wählen – es bleibt
   sichtbar und blau (iPhone: nach ‚zurück‘ ebenso).
5. iPhone: Suche öffnen, etwas eingeben, dann das Reiselogbuch wischen – die Tastatur schließt,
   Leiste und Suchzeile stehen still (R-05).

## 3.7.0 – 12.10.2026 (Nebenversion)

Reiselogbuch 3.7.0 · AppDesign 4.7.0 (Designrichtlinie allgemein 4.7.0) · Designrichtlinie Reiselogbuch 3.7.0 · Zusammenarbeit allgemein 1.13.0

Sammelversion:

- RLB-55 (P-20/2): Die Startliste am iPhone ist jetzt dieselbe Seitenleiste wie am iPad (ein
  Baustein). Die Reisekacheln verschwinden auf beiden Geräten nach unten hinter der
  Backup-Kachel – keine starre Begrenzung mehr am iPad. Neue Regel R-36 mit Gerätevergleich.
- RLB-56 (P-20/3): Zu lange Wörter (z. B. 100 × ‚a‘) brechen in der Tabelle, in den Kästen und
  Kacheln im Wort um und laufen in der nächsten Zeile weiter. Neue Regel R-37; das Prüfskript
  prüft mit 100 × ‚a‘ in allen Spalten.

Testfälle P-21 (iPad und iPhone, jeweils hell und dunkel, quer und hoch) – mit den betroffenen Geräte-Regeln:

1. iPad quer: In der Seitenleiste die Kacheln wischen – sie verschwinden nach unten hinter der
   Backup-Kachel, Kopf und Backup-Kachel bleiben stehen, nichts federt (R-36, R-05).
2. iPhone hoch und quer: Startliste – sieht aus und verhält sich wie die Seitenleiste am iPad
   (Kopf, Kacheln, Backup-Kachel, plus und ellipsis) (R-36).
3. In einem Tag in jede Spalte 100 × ‚a‘ schreiben – auf iPad (quer und hoch) und iPhone bricht
   das Wort im Wort um, nichts ragt in die Nachbarspalte oder über den Rand (R-37).
4. Langer Name eines Reiselogbuchs (z. B. 60 × ‚b‘) – die Kachel bricht im Wort um (R-37).
5. Suche nach ‚aaa‘ – die Treffer im langen Wort werden markiert.

## 3.6.0 – 11.10.2026 (Nebenversion)

Reiselogbuch 3.6.0 · AppDesign 4.6.0 (Designrichtlinie allgemein 4.6.0) · Designrichtlinie Reiselogbuch 3.6.0 · Zusammenarbeit allgemein 1.13.0

Sammelversion:

- RLB-53 (P-19/3): Am iPad stehen Kopfzeile und Backup-Kachel fest – die Kopfzeile ist fest
  positioniert, in der Seitenleiste scrollen nur die Kacheln.
- RLB-54: Regelkatalog R-01 bis R-35 (AppDesign); das Prüfskript prüft jetzt auch alle
  automatisch prüfbaren Regeln (29) in jeder Ansicht – es hätte den Fehler aus P-19/3 gefunden.

Testfälle P-20 (iPad und iPhone, jeweils hell und dunkel) – mit den betroffenen Geräte-Regeln:

1. iPad quer: Tabelle nach oben und unten wischen, auch über den Rand hinaus – die Kopfzeile
   bleibt stehen, nichts federt (R-05).
2. iPad quer und hoch: In der Seitenleiste die Kacheln wischen – Kopf ‚Reiselogbücher‘ und
   Backup-Kachel bleiben stehen (R-05).
3. iPad hoch: Seitenleiste ein- und ausblenden, Reiselogbuch wählen – alles wie bisher.
4. iPad: Tageserfassung mit offener Tastatur – Kopfzeile und Fenster-Kopf bleiben sichtbar (R-28).
5. iPhone: Startliste und Reiselogbuch wischen – die Leiste bleibt stehen (R-05).

## 3.5.0 – 11.10.2026 (Nebenversion)

Reiselogbuch 3.5.0 · AppDesign 4.5.0 (Designrichtlinie allgemein 4.5.0) · Designrichtlinie Reiselogbuch 3.5.0 · Zusammenarbeit allgemein 1.12.5

Aus der Prüfung von 3.4.0 (P-18):

- RLB-51: Vorschau am iPad wie am iPhone in voller Seitenbreite – im Hochformat ragt nichts mehr
  über die Tabelle hinaus, man wischt seitlich.
- RLB-52: Leisten bewegen sich nie – die Seite federt beim Wischen nicht nach; die Leiste der
  iPhone-Startliste steht fest (P-18/4).

Testfälle P-19 (iPad und iPhone, jeweils hell und dunkel):

1. iPad hoch und quer: Vorschau – die Seite in voller Breite, alles innerhalb der Tabelle; im
   Hochformat lässt sie sich seitlich wischen.
2. iPhone: Startliste nach oben und unten wischen – die Leiste mit ‚Reiselogbücher‘ bleibt stehen,
   auch wenn nur wenige Reiselogbücher da sind.
3. iPad und iPhone: Reiselogbuch nach oben und unten wischen – die Leiste bleibt stehen, die Seite
   federt am Rand nicht nach.

## 3.4.0 – 11.10.2026 (Nebenversion)

Reiselogbuch 3.4.0 · AppDesign 4.4.0 (Designrichtlinie allgemein 4.4.0) · Designrichtlinie Reiselogbuch 3.4.0 · Zusammenarbeit allgemein 1.12.5

Sammelversion aus der Prüfung von 3.3.0 (P-17):

- RLB-46: Der Titel des Reiselogbuchs steht auf iPad und iPhone in der Leiste; die Überschrift
  über den Reiseteilnehmern entfällt (in der Ausgabe bleibt sie).
- RLB-47: iPhone – ‚Reiseteilnehmer:‘, ‚Reisezeitraum:‘, ‚Reisemittel:‘ wie am iPad, Wert in der
  nächsten Zeile; Reisemittel in einer Zeile, seitlich wischen.
- RLB-48: Backup-Kachel immer sichtbar – gelb mit blauem Knopf, solange heute noch kein Backup
  erstellt wurde, sonst weiß (P-17/4: sie fehlte, weil heute schon gesichert war).
- RLB-49: Unter ‚Reiselogbücher‘ klein und grau die Anzahl (Seitenleiste und iPhone-Startliste).
- RLB-50: Großschreibung schon vor der Eingabe; nach einem Vorschlag (z. B. ‚Freetour …‘) beginnt
  das nächste Wort groß.

Testfälle P-18 (iPad und iPhone, jeweils hell und dunkel):

1. iPad und iPhone: Der Name des Reiselogbuchs steht in der Leiste, darunter direkt die
   Reiseteilnehmer (ohne Überschrift); in Vorschau/Ausgabe steht die Überschrift weiterhin.
2. iPhone: ‚Reiseteilnehmer:‘, ‚Reisezeitraum:‘, ‚Reisemittel:‘ mit dem Wert in der nächsten
   Zeile; viele Reisemittel lassen sich seitlich wischen.
3. iPad und iPhone: Backup-Kachel immer unten – gelb, solange heute noch kein Backup erstellt
   wurde; nach ‚Backup erstellen‘ weiß.
4. iPad und iPhone: Unter ‚Reiselogbücher‘ klein und grau die Anzahl.
5. iPad und iPhone: Verlauf – erster Buchstabe groß; nach ‚Freetour …‘ beginnt der Ort groß.

## 3.3.0 – 11.10.2026 (Nebenversion)

Reiselogbuch 3.3.0 · AppDesign 4.3.0 (Designrichtlinie allgemein 4.3.0) · Designrichtlinie Reiselogbuch 3.3.0 · Zusammenarbeit allgemein 1.12.5

Sammelversion aus der Prüfung von 3.2.0 (P-16):

- RLB-37: Doppeltippen (z. B. auf ein Reisemittel) vergrößert die Ansicht nicht mehr.
- RLB-38: Reisezeitraum – ‚Bis‘ mit Datum steht auf dem iPhone unter ‚Von‘ (Bezeichnung bleibt beim Feld).
- RLB-39: Erster offener Tag gelb ohne blauen Rand (Tabelle und Kacheln).
- RLB-40/RLB-43: Startliste (iPhone) und Seitenleiste (iPad) gleich – Titel links in der fest
  stehenden Leiste, Reiselogbücher als Kacheln, gelbe Backup-Kachel fest unten.
- RLB-41: Eigene Mikrofon-Knöpfe entfernt; Diktieren über die Mikrofon-Taste der Tastatur.
- RLB-42: Der erste Buchstabe jeder Zeile wird groß – auch nach einem Smiley, auf iPad und iPhone.
- RLB-44: ‚Verlauf‘ in den Tageskacheln halbfett.
- RLB-45: Nach oben / Ans Ende in einer senkrechten Kapsel.

Testfälle P-17 (iPad und iPhone, jeweils hell und dunkel):

1. iPad und iPhone: Doppeltippen auf ein Reisemittel (Einstellungen) oder einen Smiley vergrößert nichts.
2. iPhone: Einstellungen – ‚Bis‘ mit Datum steht unter ‚Von‘.
3. iPad und iPhone: Erster offener Tag gelb, ohne blauen Rand.
4. iPad: Seitenleiste mit Kacheln, Kopf bleibt stehen, die Kacheln lassen sich nach oben wischen;
   gelbe Backup-Kachel fest unten.
5. iPhone: Startliste gleich wie die Seitenleiste – ‚Reiselogbücher‘ links in der Leiste, Leiste
   bewegt sich beim Wischen nicht.
6. iPad und iPhone: Keine Mikrofon-Knöpfe mehr; Diktieren mit der Mikrofon-Taste der Tastatur.
7. iPad und iPhone: Tageserfassung – erster Buchstabe groß, auch nach einem Smiley und nach ‚.‘.
8. iPhone: ‚Verlauf‘ in den Kacheln halbfett.
9. iPad: Nach oben / Ans Ende in einer senkrechten Kapsel.

## 3.2.0 – 11.10.2026 (Nebenversion)

Reiselogbuch 3.2.0 · AppDesign 4.2.0 (Designrichtlinie allgemein 4.2.0) · Designrichtlinie Reiselogbuch 3.2.0 · Zusammenarbeit allgemein 1.12.5

Sammelversion aus der Prüfung von 3.1.0 (P-15):

- RLB-32: **‚Verlauf‘** statt ‚Programm‘ überall (Tabelle, Tageserfassung, Ausgabe, Einstellungen).
  iPhone: in den Tageskacheln als Wort in normaler Schrift; Felder durch Linien getrennt
  (waagrecht und senkrecht).
- RLB-34: Suche auf dem iPhone wie am iPad (`search` in der Kapsel, Suchzeile mit ‚1 von 4‘, ⌃ ⌄).
- RLB-25: iPhone – großer Titel wandert beim Hochschieben in die Leiste (wie Notizen).
- RLB-27/RLB-35: iPhone-Startliste mit Kapsel [plus | ellipsis] oben, jedes Reiselogbuch als Kachel
  (zuletzt geöffnetes blau), Backup-Hinweis fest unten als gelbe Kachel mit blauem Knopf – am
  iPad in der Seitenleiste ebenso fest unten und gelb.
- RLB-28: Wischen in Fenstern, Menüs und Sprechblasen bewegt die Seite dahinter nicht mehr.
- RLB-33: x beim Öffnen eines Fensters ohne blauen Rahmen.
- RLB-36: Vorschau auf dem iPhone – Kapsel [PDF | share] vollständig, Seite in voller Breite
  (seitlich wischen) statt zerrissener Wörter.
- RLB-26: Backup-Abfrage ‚Backup mit 3 Reiselogbüchern laden?‘ mit Zeilenumbruch.
- RLB-30: ‚Letztes Backup erstellt am …‘ gilt je Gerät (wird beim Laden nicht übernommen).
- RLB-29: Textfelder mit Großbuchstaben am Satzanfang, Autokorrektur und Rechtschreibprüfung.
- RLB-31: Spracheingabe – jede Störung wird mit Ursache und Abhilfe gemeldet (Fehlersuche).

Testfälle P-16 (iPad und iPhone, jeweils hell und dunkel):

1. iPad: Spalte, Tageserfassung, Ausgabe und Einstellungen heißen ‚Verlauf‘ statt ‚Programm‘.
2. iPad: Backup-Hinweis in der Seitenleiste gelb mit blauem Knopf, fest unten (bei vielen
   Reiselogbüchern laufen sie dahinter durch).
3. iPad und iPhone: Backup laden – ‚Backup mit n Reiselogbüchern laden?‘, danach neue Zeile;
   nach dem Laden zeigt ‚Letztes Backup erstellt am …‘ weiter das Backup dieses Geräts.
4. iPad und iPhone: In Einstellungen, Tageserfassung und Fazit nach oben/unten wischen – nur das
   Fenster bewegt sich, die Seite dahinter nicht; ebenso bei offenem Menü und Sprechblase.
5. iPad und iPhone: Beim Öffnen eines Fensters ist das x nicht blau umrandet.
6. iPad und iPhone: Mikrofon antippen – entweder wird diktiert oder eine Meldung nennt die
   Ursache (bitte den Text der Meldung mitteilen).
7. iPhone: Tageserfassung – die Tastatur beginnt mit einem Großbuchstaben.
8. iPhone: Startliste – Kapsel [plus | ellipsis] oben, Kacheln, das zuletzt geöffnete blau,
   Backup-Hinweis gelb fest unten.
9. iPhone: Startliste und Reiselogbuch hochschieben – der Titel steht klein in der Leiste, die
   Leiste bleibt oben.
10. iPhone: Tageskacheln mit ‚Verlauf‘ in normaler Schrift und Linien waagrecht und senkrecht.
11. iPhone: Suche wie am iPad – ‚1 von n‘, ⌃ ⌄ springen zu den Treffern, ⓧ leert, search schließt.
12. iPhone: Teilen → Vorschau – Kapsel [PDF | share] vollständig, die Seite lässt sich seitlich
    wischen; hoch und quer.

## 3.1.0 – 10.10.2026 (Nebenversion)

Reiselogbuch 3.1.0 · AppDesign 4.1.0 (Designrichtlinie allgemein 4.1.0) · Designrichtlinie Reiselogbuch 3.1.0 · Zusammenarbeit allgemein 1.12.5

Sammelversion:

- RLB-2: **iPhone-Ansicht** (hoch und quer) wie Notizen auf dem iPhone – Startliste
  ‚Reiselogbücher‘ als eigene Seite mit großem Titel, rundem `plus` unten rechts und Menü oben
  rechts; ein Reiselogbuch zeigt die Tage als Kästen, die Suche steht unten; Tageserfassung und
  alle Fenster bildschirmfüllend; runder Zurück-Knopf ohne Text. Bausteine dafür neu in AppDesign
  4.1.0. iPad unverändert (Fenster ‚Hochformat‘ legt die Seitenleiste wie bisher darüber).
- RLB-24: Mehr-Menü ‚Alle Tage‘ / ‚Nur erfasste Tage‘ wieder mit Icons – Häkchen vorne, dann Icon
  und Text.
- Beim Start springt die App auch nach einem Neuladen zuverlässig zum ersten offenen Tag.
- Tests: neuer Ablauf-Test `ablauf-iphone.mjs`; HIG-Prüfung zusätzlich für iPhone hoch/quer.

Testfälle P-15 (auf dem iPad und dem iPhone, jeweils hell und dunkel):

1. iPad: Mehr-Menü – ‚Alle Tage‘ / ‚Nur erfasste Tage‘ mit Häkchen vorne, dann Icon und Text.
2. iPad quer und hoch: sonst alles wie bisher.
3. iPhone: Reiselogbuch in Safari öffnen und über Teilen → ‚Zum Home-Bildschirm‘ hinzufügen.
4. iPhone: Start im laufenden Reiselogbuch, der erste offene Tag ist gelb und sichtbar.
5. iPhone: Tage als Kästen; Antippen öffnet die Tageserfassung bildschirmfüllend, der Kasten
   bleibt blau; ‹ › blättert, das Häkchen speichert.
6. iPhone: Wetter – alle sieben Symbole ohne Wischen; Options-Kapseln unter dem Kasten-Titel.
7. iPhone: Suche unten – beim Tippen steht das Suchfeld über der Tastatur; ‚n gefunden‘;
   ⓧ leert, rundes x beendet.
8. iPhone: runder ‹ führt zur Startliste ‚Reiselogbücher‘ (Anzahl, Liste, Backup-Hinweis).
9. iPhone: Startliste – ellipsis-Menü (Backup, Version), plus legt ein Reiselogbuch an,
   langes Drücken zeigt Einstellungen · Reiselogbuch löschen.
10. iPhone: Teilen-Menü (Vorschau, HTML, PDF) und Mehr-Menü inkl. Darstellung ›; Löschen führt
    zur Startliste.
11. iPhone quer: gleiche Ansicht, nichts abgeschnitten.
12. iPhone: Backup erstellen und Backup laden (z. B. das Backup vom iPad über iCloud Drive) –
    die Abfrage nennt ‚auf diesem iPhone‘.

## 3.0.0 – 09.10.2026 (Hauptversion)

Reiselogbuch 3.0.0 · AppDesign 4.0.0 (Designrichtlinie allgemein 4.0.0) · Designrichtlinie Reiselogbuch 3.0.0 · Zusammenarbeit allgemein 1.10.0

- RLB-23: Gemeinsame Bausteine kommen aus dem neuen Design-Repo **AppDesign**:
  `../AppDesign/v4/design.css` (Farben und Komponenten) und `../AppDesign/v4/ui.js` (Icons, Menüs,
  Sprechblasen, Fenster, Darstellung …). `index.html` enthält nur noch, was zum Reiselogbuch gehört.
- Aussehen und Bedienung **unverändert** – 40 Ansichten (hell/dunkel, quer/hoch) pixelgenau mit 2.4.0
  verglichen. Daten unverändert.
- Offline: Der Service Worker speichert auch die AppDesign-Dateien.
- Designrichtlinie allgemein, Zusammenarbeit allgemein und Apple-Vergleichsbilder sind nach
  AppDesign umgezogen; das HIG-Prüfskript nutzt `AppDesign/tests/hig.mjs`.

## 2.4.0 – 09.10.2026 (Nebenversion)

Reiselogbuch 2.4.0 · Designrichtlinie allgemein 3.6.1 · Designrichtlinie Reiselogbuch 2.4.0 · Zusammenarbeit allgemein 1.8.0

Sammelversion aus der Prüfung von 2.3.0:

- RLB-20: Menüs ohne Linien zwischen den einzelnen Punkten – nur die eingerückte Linie zwischen
  Gruppen (wie iOS 26).
- RLB-21: Suchfeld ohne blauen Fokus-Rahmen; beim Blättern mit ⌃ ⌄ geht die Tastatur zu wie bisher.
- HIG-Prüfskript prüft zusätzlich Linien in Menüs und den Fokus-Rahmen des Suchfelds;
  Essen-Links als bewusste Abweichung.

## 2.3.0 – 09.10.2026 (Nebenversion)

Reiselogbuch 2.3.0 · Designrichtlinie allgemein 3.6.0 · Designrichtlinie Reiselogbuch 2.3.0 · Zusammenarbeit allgemein 1.7.1

Sammelversion aus der HIG-Prüfung der ganzen App:

- RLB-18: Darstellung folgt automatisch dem iPad; im Mehr-Menü Untermenü ‚Darstellung ›‘ mit
  Automatisch · Hell · Dunkel (ersetzt ‚Modus dunkel/hell‘).
- RLB-12: Gruppen in allen Menüs durch eine dünne, eingerückte Linie getrennt (wie iOS 26).
- RLB-7: Alle Kapseln gleich gebaut – die Markierung liegt immer innerhalb des Randes.
- RLB-15: Kontextmenü in der Seitenleiste ohne ‚Öffnen‘ (Tippen öffnet).
- RLB-17: Schaltflächen in Sprechblasen ohne Icons; ‚Abbrechen‘ in normaler Schrift.
- RLB-16: Graue Hinweistexte kontrastreicher; Löschen-Schaltfläche im Dunkelmodus gut lesbar.
- RLB-13: Größere Antippflächen für Maps-Links (Quartier, ‚In Google Maps prüfen‘) und ⓧ in der Suche.
- RLB-11/RLB-14: Verständlichere Texte – Überschneidung (‚Wähle einen Zeitraum, …‘),
  Quartier-Hinweis ohne ‚Cursor‘, Download-Meldung.
- RLB-10: HIG-Prüfskript `tests/hig.mjs` prüft jede Version (hell/dunkel, quer/hoch).

## 2.2.2 – 09.10.2026 (Korrektur)

Reiselogbuch 2.2.2 · Designrichtlinie allgemein 3.4.1 · Designrichtlinie Reiselogbuch 2.2.2 · Zusammenarbeit allgemein 1.5.0

- RLB-9: Alle Texte der App verwenden einfache Anführungszeichen ‚…‘ statt doppelter (z. B.
  ‚In Dateien sichern‘, ‚Tag‘ und ‚Programm‘, ‚keinen Google-Maps Link‘, Reisetitel in Abfragen).
- RLB-8: Teilen-Menü wie das Menü der Seitenleiste: durchgehender Strich vor der grauen Zeile
  ‚N erfasste Tage · Dateiname …‘, ohne Leerzeilen.

## 2.2.1 – 09.10.2026 (Korrektur)

Reiselogbuch 2.2.1 · Designrichtlinie allgemein 3.3.1 · Designrichtlinie Reiselogbuch 2.2.1 · Zusammenarbeit allgemein 1.5.0

- RLB 2.2.1/F-11: Ein Reiselogbuch bleibt in der Seitenleiste blau, solange seine Einstellungen (über
  langes Drücken geöffnet) offen sind; ebenso die Tageszeile (wandert beim Blättern mit) und
  das Fazit, solange ihr Fenster offen ist.
- RLB 2.2.1/F-12: Menü der Seitenleiste: technische Informationen nach einem durchgehenden Strich, ohne
  Leerzeilen; statt „Speicher: dauerhaft“ der Satz „Die Daten bleiben in Safari gespeichert,
  solange das Reiselogbuch auf dem Home-Bildschirm nicht entfernt wird.“ (sonst „Safari kann
  die Daten bei Speichermangel löschen – bitte regelmäßig ein Backup erstellen.“).

## 2.2.0 – 09.10.2026 (Nebenversion)

Reiselogbuch 2.2.0 · Designrichtlinie allgemein 3.3.0 · Designrichtlinie Reiselogbuch 2.2.0 · Zusammenarbeit allgemein 1.5.0

- RLB-1: Langes Drücken auf ein Reiselogbuch in der Seitenleiste öffnet ein Kontextmenü:
  Öffnen · Einstellungen (für genau dieses Reiselogbuch) · Reiselogbuch löschen.
- RLB-4: Die App fordert dauerhaften Speicher an, damit Safari die Daten nicht von selbst löscht;
  im Menü der Seitenleiste steht, ob der Speicher dauerhaft ist, und ein Hinweis, dass beim
  Entfernen vom Home-Bildschirm alle Daten verloren gehen.

## 2.1.5 – 08.10.2026 (Korrektur)

Reiselogbuch 2.1.5 · Designrichtlinie allgemein 3.2.3 · Designrichtlinie Reiselogbuch 2.1.2 · Zusammenarbeit allgemein 1.5.0

- RLB 2.1.5/F-10: Bei sichtbarer Tastatur bleiben die Kopfzeilen aller Fenster (Einstellungen,
  Tageserfassung, Fazit, Neues Reiselogbuch, Meldungen) und der Hauptansicht sichtbar; das
  Fenster passt sich dem Bereich über der Tastatur an, nur der Inhalt scrollt.

## 2.1.4 – 08.10.2026 (Korrektur)

Reiselogbuch 2.1.4 · Designrichtlinie allgemein 3.2.2 · Designrichtlinie Reiselogbuch 2.1.2 · Zusammenarbeit allgemein 1.4.0

- RLB 2.1.4/F-9: Markierung in den Auswahl-Kapseln wie bei Apple (Tapback): bei Wetter und Smileys ein
  runder Kreis statt eines „Eis“, bei Reisemitteln eine Kapsel mit Abstand nach innen; markierte
  Nachbarn haben jetzt Abstand zueinander.

## 2.1.3 – 08.10.2026 (Korrektur)

Reiselogbuch 2.1.3 · Designrichtlinie allgemein 3.2.1 · Designrichtlinie Reiselogbuch 2.1.2 · Zusammenarbeit allgemein 1.4.0

- RLB 2.1.3/F-8: In den Auswahl-Kapseln (Reisemittel, Wetter, Smileys) wurde die blaue Markierung unten
  abgeschnitten – die Schaltflächen füllen jetzt genau den Innenraum der Kapsel.

## 2.1.2 – 08.10.2026 (Korrektur)

Reiselogbuch 2.1.2 · Designrichtlinie allgemein 3.2.1 · Designrichtlinie Reiselogbuch 2.1.2 · Zusammenarbeit allgemein 1.4.0

- RLB 2.1.2/F-6: Beim Start ist die Seitenleiste immer eingeblendet (hoch über den Inhalt gelegt); die
  laufende Reise ist geöffnet.
- RLB 2.1.2/F-7: Seitenleiste reicht wie in Safari bis 4 px über den unteren Rand.

## 2.1.1 – 08.10.2026 (Korrektur)

Reiselogbuch 2.1.1 · Designrichtlinie allgemein 3.2.0 · Designrichtlinie Reiselogbuch 2.1.1 · Zusammenarbeit allgemein 1.4.0

- RLB 2.1.1/F-1: PDF/Drucken bei eingeblendeter Seitenleiste – jetzt nur das Reiselogbuch, ohne
  freien Platz links.
- RLB 2.1.1/F-2: Suche – Markierung sofort, Sprung nach kurzer Tipp-Pause; Treffer direkt unter der
  Suchzeile; Kopf- und Suchzeile bleiben bei offener Tastatur fest.
- RLB 2.1.1/F-3: Ausgabe – Wetter in der Spalte „Tag“ unter dem Datum, die Spalte wird schmäler.
- RLB 2.1.1/F-4: Gesamtkosten – Feld so breit wie „100.000,00“, wächst bei längeren Beträgen mit.
- RLB 2.1.1/F-5: Smileys, Wetter-Symbole und Reisemittel in je einer wischbaren Kapsel.

## 2.1.0 – 08.10.2026 (Nebenversion)

Reiselogbuch 2.1.0 · Designrichtlinie allgemein 3.1.0 · Designrichtlinie Reiselogbuch 2.1.0 · Zusammenarbeit allgemein 1.4.0

- Seitenleiste schwebt wie in Safari: runde Ecken, Lichtkante, Schatten wie die Schaltflächen.
- Beim Öffnen eines Reiselogbuchs und beim Start immer „Alle Tage“.
- Datumsfelder mit eigenem Kalender-Icon; Breite passt zum Datum.
- Fehler behoben: ellipsis der Seitenleiste bleibt blau, solange Teilen-Menü, Dateiauswahl
  oder Meldung von dort offen sind.
- „Backup erstellen“ statt „Backup sichern“; nur noch „Letztes Backup erstellt am …“.
- Statistik: neue Zeile „Nächte“ unter „Quartiere“.
- Gesamtkosten mit Cent: „4.850,00 €“ (€ hinter dem Betrag), rechtsbündig, „,00“ wird ergänzt.
- Tabellenüberschriften 17 px halbfett, gleich groß wie die Zellen.

## 2.0.0 – 08.10.2026 (Hauptversion)

Reiselogbuch 2.0.0 · Designrichtlinie allgemein 3.0.0 · Designrichtlinie Reiselogbuch 2.0.0 · Zusammenarbeit allgemein 1.1.0

Neues Bedienkonzept wie in Apple-Apps. Die Daten bleiben unverändert erhalten.

- Seitenleiste „Reiselogbücher“ statt Fenster: Kapsel [plus | ellipsis] und panel-left;
  gewähltes Reiselogbuch blau gefüllt; quer fest links (aus-/einblendbar), hoch darübergelegt.
- Backup-Hinweis unten in der Seitenleiste, solange heute noch nicht gesichert wurde;
  Mehr-Menü der Seitenleiste mit Backup sichern/laden und Versionszeile.
- Kopfzeile mit Titel und Kapsel [share | search | ellipsis]; Suche als zweite Zeile über
  die volle Breite; Tabellenkopf bleibt direkt darunter stehen.
- Teilen-Menü (Vorschau · HTML · PDF) statt Fenster „Ausgabe“; Mehr-Menü mit Alle Tage /
  Nur erfasste Tage, Einstellungen, Modus dunkel/hell, Reiselogbuch löschen.
- Fenster ohne Fußleiste: rundes x links, rundes Häkchen rechts (grau, nach einer Änderung
  blau); x mit Änderungen fragt „Änderungen verwerfen“ / „Weiter bearbeiten“.
- Alle Abfragen als Sprechblase an der angetippten Schaltfläche; Meldungen als kleines
  Fenster mit x.
- „Reiselogbuch bearbeiten“ heißt jetzt „Einstellungen“; Löschen nur noch im Mehr-Menü;
  Reisezeitraum mit „Von“/„Bis“ und Datumsfeldern so breit wie das Datum; Spaltennamen
  „Spalte 🙂☹️😉 ‚Wie war was?‘“ usw.
- Tageserfassung: Vortag/Folgetag als Kapsel neben dem Häkchen, „Automatisch gespeichert
  um …“ unter dem Datum; Textfelder wachsen mit dem Inhalt (auch Fazit).
- Gedrückte Schaltflächen (offenes Menü, Fenster, Sprechblase) bleiben blau getönt.
- Tabelle bricht nur zwischen ganzen Wörtern um; Text in Schaltflächen mittig zum Icon.
- Backup-Erinnerung nach der Ausgabe: „Heute noch kein Backup gesichert. Zuletzt gesichert
  am …“ (einmal am Tag statt alle 24 Stunden).
- Smiley entfernen und Smileys zurücksetzen bestätigen jetzt rot.

## 1.2.0 – 07.10.2026 (Nebenversion)

Reiselogbuch 1.2.0 · Designrichtlinie allgemein 2.1.0 · Designrichtlinie Reiselogbuch 1.2.0 · Zusammenarbeit allgemein 1.0.0

- Akzentfarbe Apple-Blau für Hauptaktion, Auswahl, Schritt-Nummern, Links, Rahmen und
  Markierungen; leuchtenderer Schein.
- Gewählte Wetter-Symbole/Reisemittel mit Haarlinie: die Breite ändert sich nicht mehr.
- Schatten um Tagestabelle und Quartierliste sowie bei allen Eingabefeldern (auch Gesamtkosten).
- Einstellungen in „Reiselogbuch bearbeiten“ als Apple-Schalter; Optionen in der
  Tageserfassung als Options-Kapseln mit Häkchen.
- Tageserfassung: Hotel und Ort in einer Zeile.

## 1.1.0 – 07.10.2026 (Nebenversion)

Reiselogbuch 1.1.0 · Designrichtlinie allgemein 2.0.0 · Designrichtlinie Reiselogbuch 1.1.0 · Zusammenarbeit allgemein 1.0.0

- Apple-Look: Hintergrund Hellgrau (dunkel: Schwarz), Kästen und Tabelle weiß ohne Rand,
  Haarlinien, schwebende Schaltflächen (Lichtkante, weicher Schatten, Kapselform), Abstände
  12 px.
- Farbbedeutungen: Grün gefüllt = Hauptaktion, grün getönt mit Rand = eingeschaltet
  (Wetter, Reisemittel, Mikrofon), rot gefüllt = Löschen.
- Suchfeld schwebend mit Trefferanzeige „3 von 57“, x zum Löschen und Navigation zum
  vorigen/nächsten Treffer; Treffer im Fokus hellorange.
- Neue Dateien: `README - Zusammenarbeit allgemein.md`, `CLAUDE.md`.

## 1.0.0 – 06.10.2026 (erste fertige Fassung)

Reiselogbuch 1.0.0 · Designrichtlinie allgemein 1.1.0 · Designrichtlinie Reiselogbuch 1.0.1

- Dreistufige Versionsnummer und diese Versionsgeschichte.
- Reiselogbuch löschen: Die Maske „Reiselogbücher“ bleibt mit der aktualisierten Liste
  offen; war das gelöschte Reiselogbuch geöffnet, wechselt der Hintergrund auf die
  Startreise.
- Reiselogbuch bearbeiten: „Abbrechen“ und „Fertig“ führen zurück zur Liste.
- Neues Reiselogbuch: „Fertig“ öffnet es direkt, „Abbrechen“ führt zurück zur Liste.

## Entwicklungsstand (Version 1–25)

| Version | Datum | Art | Inhalt |
|---|---|---|---|
| 25 | 06.10.2026 | Korrektur | Neue Versionen sofort laden (kein 10-Minuten-Zwischenspeicher) |
| 24 | 06.10.2026 | Neben | Pflichtfelder Reiseteilnehmer und Reisemittel; ausgegrautes „Fertig“ zeigt alle fehlenden Angaben; „optional“ aus Platzhalter entfernt |
| 23 | 06.10.2026 | Neben | Konfiguration Tabellenspalten; Fehlermeldungen am Feld; „Ausgabe“ mit „Schließen“ |
| 22 | 05.10.2026 | Neben | Zeitraum/Status rechts in „Reiselogbücher“; Vorschau der Ausgabe mit „Teilen“ |
| 21 | 05.10.2026 | Neben | Ohne Reiselogbuch startet die Maske „Reiselogbücher“ mit leerer Liste |
| 20 | 05.10.2026 | Neben | „Reiselogbücher“: Titel, Zeitraum und Status in Spalten |
| 19 | 05.10.2026 | Neben | Quadratische 44 × 44-Schaltflächen; Versionsinfo hinter Info-Icon |
| 18 | 05.10.2026 | Neben | Einheitliche Schaltflächenhöhe 44 px; Fensterbreite passt sich dem Inhalt an |
| 17 | 05.10.2026 | Neben | Einzeilige Smiley-Leisten zum Wischen |
| 16 | 05.10.2026 | Neben | Begriffe „Wie war was?“ und „Essen und Trinken“, breitere Tagesmaske |
| 15 | 05.10.2026 | Neben | Lucide-Icons auf den Schaltflächen |
| 14 | 05.10.2026 | Korrektur | Hängender Einzug in der Essen-Spalte |
| 13 | 05.10.2026 | Neben | Checkboxen „keinen Google-Maps Link“; 2-stufige Darstellung Hell/Dunkel |
| 12 | 05.10.2026 | Neben | 📍 nur als Zeichen, Link nur auf dem Namen; Ort nach Komma |
| 11 | 05.10.2026 | Neben | Umbenennung in „Reiselogbuch“, eigenes Repo ReiseLogBuch |
| 10 | 05.10.2026 | Neben | Maps-Links nur auf dem Namen |
| 9 | 05.10.2026 | Neben | Spalte Essen und Trinken; Statistik nach der Quartierliste |
| 6–8 | 05.10.2026 | Neben | Bedienung, Tabellendesign (Grautöne), Begriffe |
| 5 | 04.10.2026 | Neben | Speichern über das Teilen-Menü, Backup-Erinnerung |
| 4 | 04.10.2026 | Neben | Speichern über Kurzbefehl (später wieder entfernt) |
| 1–3 | 04.10.2026 | Haupt | Erste Versionen als iPad-Web-App („Reisetagebuch“) |
