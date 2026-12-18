# Reiselogbuch-`CLAUDE.md` – Versionsgeschichte

Versionsgeschichte von `CLAUDE.md`, neueste oben; ausgelagert, weil die `CLAUDE.md` in jeder Sitzung geladen wird (Designrichtlinie
allgemein 11). Jede neue Version bekommt hier eine Zeile.

| Version | Datum | Inhalt |
|---|---|---|
| 3.13.0 | 18.12.2026 | Bedienung im Code: Schnittstelle zu ui.js nur noch `onDialogOpen()`; Darstellung und Glas über die AD-Bean `appearance` (`AD.appearance.on('change', render)`) (AppDesign 5.13.0, APD-135 Schritt 4) (Wortlaut freigegeben 18.12.2026, Sitzung AppDesign 0047, im Fenster). |
| 3.12.0 | 12.12.2026 | Bedienung im Code: Speichern und Backup über die AD-Beans `storage` und `backup`; die Schnittstelle zu ui.js ist nur noch `render()` und `onDialogOpen()` (AppDesign 5.11.0, APD-142 Schritt 4) (Wortlaut freigegeben 12.12.2026, Sitzung AppDesign 0040, im Fenster). |
| 3.11.0 | 05.12.2026 | Gemeinsame Bausteine: `sw.js` lädt sie über `AD_FASSUNG` und die AD-Bean `serviceworker` (AppDesign 5.5.0, APD-142) (Wortlaut bestätigt 05.12.2026, Sitzung AppDesign 0026, im Fenster) |
| 3.10.0 | 18.11.2026 | APD-135 Pakete 1 und 3: Prüfablauf nur als Verweis (W-17); Versionsgeschichte in `CLAUDE Versionsgeschichte.md` (W-31) (Wortlaut bestätigt 17.11.2026, Sitzung 0124) |
| 3.9.0 | 30.10.2026 | AppDesign APD-85 Teil 1: Prüflauf bricht erst ab dem dritten roten Lauf ab, rote Läufe am Ende einmal allein (‚wackelt‘) |
| 3.8.0 | 26.10.2026 | AppDesign APD-84: zu Beginn die ganze Zusammenarbeit (Kasten ‚Jede Antwort‘) |
| 3.7.0 | 25.10.2026 | AppDesign APD-78 Nummernschema: Themen RLB-n, Usertest, Testfälle P-n, Testfall-Liste |
| 3.6.0 | 21.10.2026 | AppDesign APD-39 Konsolidierung: Verpflichtendes und Einrichten der Tests nur noch in der Zusammenarbeit bzw. der AppDesign-`CLAUDE.md`; App-Richtlinie enthält nur Abweichungen |
| 3.5.0 | 20.10.2026 | Zu Beginn Abschnitte 0 und 1 der Zusammenarbeit (Sprache und Ton: per du) – AppDesign Zusammenarbeit 2.14.0 |
| 3.4.0 | 16.10.2026 | Startfrage zu Beginn einer Sitzung ohne Auftrag (Zusammenarbeit 0 Nr. 19) |
| 3.3.0 | 15.10.2026 | Gezielt lesen (nur Abschnitt 0 und Überschriften), ein voller Prüflauf je Version (AppDesign APD-7) |
| 3.2.0 | 14.10.2026 | Feste AppDesign-Fassung `fassung/X.Y.Z/` statt `v4/…?v=`, Versionen mit dem Veröffentlichungs-Skript (APD-5 Version B) |
| 3.1.0 | 14.10.2026 | Prüfen mit `node tests/alle.mjs` (APD-5 Version A: parallel, Chromium und WebKit) |
| 3.0.0 | 14.10.2026 | Neu gefasst (APD-2 Schritt 4): zuerst UEBERGABE.md, Regeln nur als Verweis auf AppDesign (ohne ‚etwa 5 Punkte‘, Antwortzeile und ‚Gesamt‘ in der Zeitzeile), Einbindung mit `?v=`, Prüfung mit `sh tests/alle.sh` |
| 2.1.0 | 10.10.2026 | Pflicht: Zeitmessung je Aktion |
| 2.0.0 | 09.10.2026 | Allgemeine Regeln und Bausteine im Design-Repo AppDesign |
| 1.7.0 | 09.10.2026 | Verpflichtend: erst Usertests, dann Neues; Auswahlfenster immer wieder |
| 1.6.0 | 09.10.2026 | Pflicht: Antwortvorschläge im Auswahlfenster und als Antwortzeile |
| 1.5.1 | 09.10.2026 | Darstellung `settings.appearance`, HIG-Prüfskript |
| 1.5.0 | 09.10.2026 | Pflicht: Apple-Abgleich vor Mustern, Apple-Review nach Versionen |
| 1.4.0 | 09.10.2026 | Verpflichtend: Sammelversionen |
| 1.3.0 | 08.10.2026 | Verpflichtend: nie ohne Freigabe bauen |
| 1.2.0 | 08.10.2026 | BACKLOG.md in die Liste „Zuerst lesen“ |
| 1.1.0 | 08.10.2026 | Hinweise zur Bedienung ab Reiselogbuch 2.0.0 |
| 1.0.0 | 07.10.2026 | erste Fassung |
