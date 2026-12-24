// Reiselogbuch-Test: ablauf-gesamt – Gesamtablauf: Seitenleiste, Mehr-Menüs (Suchen, Filter; Darstellung in der Seitenleiste), Reiselogbuch einstellen mit
// ‚Änderungen verwerfen‘, Tag erfassen (Textfeld wächst, Blättern speichert), Smiley-Abfrage, Fazit, Teilen/Vorschau, Suche,
// Seitenleiste ein/aus, Löschen, neues Reiselogbuch, leerer Start, hoch; dazu Kosten, Statistik, Backup aus dem Menü.
// Aufruf im Repo-Ordner: node tests/ablauf-gesamt.mjs. Meldet Fehler (seit 3.12.0, pruefe.mjs).
import * as pw from 'playwright';
import { pruefung, warteBis } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.26.0/tests/hig.mjs';
import { sucheAuf, checkDateiname, checkFilterAlle } from '../../AppDesign/fassung/5.26.0/tests/ablauf.mjs';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
// seit 3.48.1 (AppDesign APD-85 Teil 5): keine festen Pausen mehr – jede Stelle wartet mit warteBis auf den Zustand danach (Ruhe = keine
// laufende Bewegung); nur das lange Drücken hält den Finger eine feste Zeit (die Handlung selbst)
const RUHE = '!document.getAnimations().some(a => a.playState === "running")';
// bei Zeitablauf: was offen ist und welche Bewegung noch läuft
const zustand = p => p.evaluate(() => `Fenster ${document.getElementById('dlg')?.open ? 'offen' : 'zu'}, Meldung ${document.getElementById('msg')?.open ? 'offen' : 'zu'}, laufend: ${document.getAnimations().filter(a => a.playState === 'running').map(a => a.animationName || a.transitionProperty || a.effect?.target?.className || '?').join(', ') || '–'}`).catch(() => '?');
const bis = async (p, bedingung, was) => { const m = await warteBis(p, bedingung, { was, max: 10000 }); if (m) throw new Error(`${m} (${await zustand(p)})`); };
const t = pruefung('ablauf-gesamt', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const APP_VERSION = html.match(/APP_VERSION = '([\d.]+)'/)[1], AD_NEEDED = html.match(/AD_NEEDED = '([\d.]+)'/)[1];
const days = { '2026-08-24': { weather: '☀️', program: 'Anreise nach Wien\nRundgang durch die Altstadt', comment: '😉 Nett', food: '😋 Schnitzel', quarter: 'Prize by Radisson', place: 'Wien' },
  '2026-08-25': { weather: '🌤', program: 'Weiterfahrt nach Sydney', comment: '😊 Oper', food: '👍 Fisch', quarter: 'Cambridge Hotel', place: 'Sydney, Australien' },
  '2026-08-26': { weather: '🌦', program: 'Freetour Sydney\nBesichtigung Opera House', comment: '👍 Guide', sameQuarter: true } };
const trips = [{ id: 'a', title: 'Australien', participants: 'Gerhild & Arnold', start: '2026-08-24', end: '2026-11-11', transport: ['flug', 'leihwagen'], foodColumn: true, days, fazit: '😊 Eine wunderbare Reise.' },
  { id: 'b', title: 'Toskana', participants: 'Gerhild & Arnold', start: '2027-05-03', end: '2027-05-17', transport: ['pkw'], days: {} },
  { id: 'c', title: 'Wien Kurztrip', participants: 'Gerhild & Arnold', start: '2026-03-12', end: '2026-03-15', transport: ['zug'], days: {} }];
const b = await t.browser();
// seit 3.57.6 (AppDesign APD-135/Z-16, R-7.9): Gegenprobe PRUEF_GEGENPROBE=filter – Prüfkopie der App ohne ‚db.settings.hideEmpty = false‘ in showTrip
// (neben index.html, damit die Pfade stimmen; am Ende gelöscht) – checkFilterAlle muss rot werden
const GP_FILTER = process.env.PRUEF_GEGENPROBE === 'filter' && new URL('../index-gegenprobe-filter.html', import.meta.url);
if (GP_FILTER) {
  const alt = '  db.settings.hideEmpty = false;\n  // RLB-92';
  if (html.split(alt).length !== 2) throw new Error('Gegenprobe filter: Stelle in showTrip nicht gefunden');
  writeFileSync(GP_FILTER, html.replace(alt, '  // RLB-92'));
  process.on('exit', () => rmSync(GP_FILTER, { force: true }));
}
async function page(ansicht, o = {}) {
  const p = await t.seite(b, ansicht, { theme: o.theme || 'light', deviceScaleFactor: 1 });
  // Unter file:// darf WebKit die manifest.json nicht laden (Origin null) – nur in der Testumgebung, auf GitHub Pages nicht.
  p.on('console', m => { if (m.type() === 'error' && !/Origin null is not allowed/.test(m.text())) t.fehler('', `Fehler in der Konsole: ${m.text()}`); });
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto((GP_FILTER || new URL('../index.html', import.meta.url)).href);
  await p.evaluate(([x, s]) => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: s, trips: x })), [o.empty ? [] : trips, o.settings || {}]);
  await t.schritt(p, 'Start', async () => { await p.reload(); await bis(p, `document.readyState === 'complete' && !!document.querySelector('#side .side-row, #side .leer') && ${RUHE}`, 'App aufgebaut'); });
  return p;
}
const cls = (p, sel, c) => p.evaluate(([s, c]) => document.querySelector(s).classList.contains(c), [sel, c]);
// seit 3.55.0 (AppDesign APD-116, R-10.8, APD-116/B-1 bis B-7): Dateiname im Fenster ‚Ausgabe V…‘ – HTML (geteilt, abgebrochen, Fehler, ohne
// Teilen-Menü) und PDF (Drucken-Menü), Textgröße l, xxxl, ax3; der Name ‚… 2026.08.24-2026.11.11 V….html‘ bricht nur nach einem Leerzeichen.
// gegenprobe: die Texte bis AppDesign 4.56.0 (Name im Satz) – B-1 muss rot werden
const AUSGABE_NAME = /^Reiselogbuch Australien 2026\.08\.24-2026\.11\.11 V\d{3}\.(html|pdf)$/;
async function ausgabeDateiname(p, lage, gegenprobe = false, name = AUSGABE_NAME) {
  await p.evaluate(() => { window.print = () => {}; });
  const menue = async punkt => { await p.click('#shareBtn'); await bis(p, `!!document.querySelector('.menu') && ${RUHE}`, 'Teilen-Menü offen'); await p.click(`.menu .mi:has-text("${punkt}")`); };
  const o = { name, text: '#msg[open] #msgText > .step:first-child', schliessen: '#msg[open] [data-x]' };   // seit 3.58.4 (P-123/F-2) im Hinweisfenster
  t.liste(await checkDateiname(p, { ...o, ausloesen: () => menue('HTML'), where: `${lage} Ausgabe HTML` }));
  t.liste(await checkDateiname(p, { ...o, faelle: ['print'], ausloesen: () => menue('PDF'), where: `${lage} Ausgabe PDF` }));
  if (!gegenprobe) return;
  await p.evaluate(() => { window.__sr = { ...AD.SHARE_RESULT }; AD.SHARE_RESULT.aborted = name => `Teilen-Menü abgebrochen – <b>${AD.esc(name)}</b> wurde nicht gespeichert.`; });
  const gp = await checkDateiname(p, { ...o, faelle: ['aborted'], groessen: ['l', 'ax3'], ausloesen: () => menue('HTML'), where: 'Gegenprobe' });
  await p.evaluate(() => Object.assign(AD.SHARE_RESULT, window.__sr));
  t.wahr(`APD-116/B-7 Gegenprobe: Name im Satz wird gemeldet (${gp.filter(x => x.includes('B-1')).length}× B-1, ${gp.filter(x => x.includes('B-2')).length}× B-2)`, gp.some(x => /APD-116\/B-[12]\)/.test(x)), 'R-10.8');
  // seit 3.58.4 (P-123/F-2): im schmalen Hinweisfenster beginnt der Name im Satz je nach Schrift (WebKit) zufällig am Zeilenanfang – dann meldet B-2
  // den Umbruch im Namen statt B-1; beides heißt: der Name steht nicht allein in einer Zeile (R-10.8)
}
const S = (p, name, fn) => t.schritt(p, name, fn);

for (const theme of ['light', 'dark']) {
  let p = await page('iPad quer', { theme });
  t.ist('Seitenleiste sichtbar, 3 Kacheln, Australien gewählt', [await p.isVisible('#side'), await p.locator('.side-row').count(), await p.textContent('.side-row.current b')], [true, 3, 'Australien'], 'R-7.1');
  t.ist('Titel und angedockte Seitenleiste', [await p.textContent('.ad-navigationbar-title'), await p.evaluate(() => document.body.classList.contains('docked'))], ['Australien', true], 'R-2.2');
  // Mehr-Menü
  await S(p, 'Mehr-Menü', () => p.click('#mainMore'));
  // seit 3.41.0: ‚Suchen‘ zuerst (AppDesign APD-91), ‚Darstellung‘ nicht mehr hier (RLB-108, APD-92/D-3)
  t.ist('Mehr-Menü', await p.locator('.menu .mi').allTextContents(), ['Suchen', 'Alle Tage', 'Nur erfasste Tage', 'Reiselogbuch einstellen', 'Reiselogbuch sperren', 'Reiselogbuch löschen'], 'R-4.1');   // seit 3.58.0 mit ‚Reiselogbuch sperren‘ (RLB-125)
  t.ist('Mehr bleibt blau', await cls(p, '#mainMore', 'on'), true, 'R-3.3');
  await S(p, 'Nur erfasste Tage', () => p.click('.menu .mi:has-text("Nur erfasste Tage")'));
  t.ist('Kacheln nur erfasste Tage', await p.locator('#pdays .box.day').count(), 3);
  await S(p, 'Alle Tage', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Alle Tage")'); });
  t.ist('Kacheln alle Tage', await p.locator('#pdays .box.day').count(), 80);
  // APD-92/D-1, APD-92/D-4 (RLB-108): ‚Darstellung ›‘ im Mehr-Menü der Seitenleiste nach Backup, Strich davor und danach, rechts grau der Wert
  await S(p, 'Mehr-Menü der Seitenleiste', () => p.click('#sideMore'));
  t.ist('Mehr-Menü der Seitenleiste', await p.evaluate(() => [...document.querySelector('.menu').children].map(e => e.matches('.mi') ? e.textContent.trim() : e.className)
    .filter(x => x !== 'sub' && x !== 'note' && x !== 'note halten')), ['Suchen', 'line', 'Backup erstellen', 'Backup laden', 'sep', 'DarstellungAutomatisch', 'line'], 'R-1.2');
  await p.keyboard.press('Escape');
  await S(p, 'Darstellung Dunkel', async () => { await p.click('#sideMore'); await p.click('.menu .mi:has-text("Darstellung")'); await p.click('.submenu .mi:has-text("Dunkel")'); });
  t.ist('Darstellung dunkel', await p.evaluate(() => ['light', 'dark'].find(x => document.documentElement.classList.contains('ad-appearance-' + x))), 'dark', 'R-1.2');
  await S(p, 'Untermenü Darstellung', async () => { await p.click('#sideMore'); await p.click('.menu .mi:has-text("Darstellung")'); });
  t.ist('Wert im Menü grau: Dunkel', await p.textContent('.menu:not(.submenu) .mi:has-text("Darstellung") .val'), 'Dunkel', 'R-1.2');
  t.ist('Häkchen bei Dunkel', await p.evaluate(() => [...document.querySelectorAll('.submenu .mi')].map(b => b.getAttribute('aria-checked'))), ['false', 'false', 'true', 'true'], 'R-1.2');   // seit 3.52.0 (AppDesign APD-120): dazu der Schalter ‚Glas‘ (ein)
  t.ist('Untermenü Darstellung', await p.locator('.submenu .mi').allTextContents(), ['Automatisch', 'Hell', 'Dunkel', 'Glas'], 'R-1.2');
  await S(p, 'Darstellung Automatisch', () => p.click('.submenu .mi:has-text("Automatisch")'));
  // Reiselogbuch einstellen (seit 3.44.0, RLB-113)
  await S(p, 'Reiselogbuch einstellen', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Reiselogbuch einstellen")'); });
  t.ist('Fenster Reiselogbuch einstellen, Häkchen grau, Mehr blau', [await p.textContent('#dlg h3'), await cls(p, '#dlgOk', 'primary'), await cls(p, '#mainMore', 'on')], ['Reiselogbuch einstellen', false, true], 'R-4.4');
  t.ist('Datumsfelder so breit wie das Datum (px)', await p.evaluate(() => [fStart.offsetWidth, fEnd.offsetWidth]), x => x.every(v => v >= 120 && v <= 220), 'R-5.1');
  await S(p, 'Teilnehmer ändern', () => p.fill('#fPeople', 'Gerhild, Arnold & Lisa'));
  t.ist('Häkchen blau nach der Änderung', await cls(p, '#dlgOk', 'primary'), true, 'R-4.4');
  await S(p, 'x mit Änderung', () => p.click('#dlgX'));
  t.ist('Abfrage beim x', await p.locator('#dlg .pop button').allTextContents(), ['Änderungen verwerfen', 'Weiter bearbeiten'], 'R-4.4');
  await S(p, 'Weiter bearbeiten', () => p.click('#dlg .pop button:has-text("Weiter bearbeiten")'));
  t.ist('Fenster bleibt offen mit der Eingabe', [await p.evaluate(() => AD.dlg.open), await p.inputValue('#fPeople')], [true, 'Gerhild, Arnold & Lisa'], 'R-4.4');
  await S(p, 'Änderungen verwerfen', async () => { await p.click('#dlgX'); await p.click('#dlg .pop button:has-text("Änderungen verwerfen")'); });
  t.ist('verworfen', [await p.evaluate(() => !AD.dlg.open), await p.evaluate(() => db.trips[0].participants)], [true, 'Gerhild & Arnold'], 'R-4.4');
  // seit 3.51.0: vor dem ersten Klick ins Blatt warten, bis es ruht – unter Last klickte Playwright das Häkchen, während das Blatt noch
  // hereinglitt, und traf daneben (WebKit, Sitzung 0085)
  await S(p, 'Reiselogbuch einstellen speichern', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Reiselogbuch einstellen")'); await bis(p, `dlg.open && ${RUHE}`, 'Fenster offen und ruhig'); await p.fill('#fPeople', 'G & A'); await p.click('#dlgOk'); await bis(p, `!dlg.open && ${RUHE}`, 'Fenster zu'); });
  t.ist('gespeichert und zu', [await p.evaluate(() => db.trips[0].participants), await p.evaluate(() => !AD.dlg.open)], ['G & A', true]);
  await S(p, 'Häkchen ohne Änderung', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Reiselogbuch einstellen")'); await bis(p, `dlg.open && ${RUHE}`, 'Fenster offen und ruhig'); await p.click('#dlgOk'); await bis(p, `!dlg.open && ${RUHE}`, 'Fenster zu'); });
  t.ist('Häkchen ohne Änderung schließt', await p.evaluate(() => !AD.dlg.open), true, 'R-4.4');
  // Tag
  await S(p, 'Tag 25.08. öffnen', async () => { await p.click('#pdays [data-day="2026-08-25"]'); await bis(p, `dlg.open && ${RUHE}`, 'Fenster Tag offen'); });
  t.ist('Fenster Tag, Häkchen grau', [await p.textContent('#dlg h3'), await p.evaluate(() => AD.dlg.querySelector('#dlgOk').classList.contains('primary'))], ['Dienstag, 25.08.2026', false], 'R-4.4');
  const h0 = await p.evaluate(() => fProgram.offsetHeight);
  await S(p, 'Programm 12 Zeilen', () => p.evaluate(() => { fProgram.value = Array.from({ length: 12 }, (_, i) => 'Zeile ' + i).join('\n'); fProgram.dispatchEvent(new Event('input', { bubbles: true })); }));
  t.ist('Textfeld wächst mit (ohne Scrollen darin)', await p.evaluate(() => [fProgram.offsetHeight, fProgram.scrollHeight]), ([o, s]) => o > h0 * 2 && s <= o, 'R-5.2');
  t.ist('Häkchen blau', await p.evaluate(() => AD.dlg.querySelector('#dlgOk').classList.contains('primary')), true, 'R-4.4');
  await S(p, 'nächster Tag', async () => { await p.click('[data-nav="1"]'); await bis(p, `dlg.querySelector('h3')?.textContent !== 'Dienstag, 25.08.2026' && ${RUHE}`, 'nächster Tag'); });
  t.ist('Blättern speichert', [await p.textContent('#dlg h3'), await p.evaluate(() => db.trips[0].days['2026-08-25'].program.split('\n').length)], ['Mittwoch, 26.08.2026', 12]);
  await S(p, 'Smiley lange drücken', async () => { const box = await p.locator('#moods [data-m]').nth(1).boundingBox(); await p.mouse.move(box.x + 10, box.y + 10); await p.mouse.down(); await p.waitForTimeout(1200); await p.mouse.up(); });   // seit 3.46.1: Entfernen nach 1 s (APD-106)
  t.ist('Abfrage Smiley entfernen', [await p.locator('#dlg .pop').count(), await p.locator('#dlg .pop p').textContent()], [1, '😊 aus der Schnellauswahl entfernen?'], 'R-4.3');
  await S(p, 'Abbrechen', () => p.click('#dlg .pop button:has-text("Abbrechen")'));
  await S(p, 'Zurücksetzen', () => p.click('#moods .reset'));
  t.ist('Abfrage Zurücksetzen', await p.locator('#dlg .pop button').allTextContents(), ['Zurücksetzen', 'Abbrechen'], 'R-4.3');
  // seit 3.57.0 (AppDesign APD-30/V-7, R-1.4): daneben tippen ändert bei der Sprechblase nichts – sie bleibt offen, ‚Abbrechen‘ schließt sie
  await S(p, 'daneben tippen ändert nichts', () => p.click('#dlg .layer'));
  t.ist('Sprechblase bleibt nach dem Tipp daneben', await p.locator('#dlg .pop').count(), 1, 'R-1.4');
  await S(p, 'Abbrechen, Tag schließen', async () => { await p.click('#dlg .pop button:has-text("Abbrechen")'); await p.click('#dlgX'); });
  t.ist('Tag ohne Änderung zu', await p.evaluate(() => !AD.dlg.open), true, 'R-4.4');
  // Fazit, Teilen, Vorschau
  await S(p, 'Fazit', () => p.click('#fazit'));
  t.ist('Fazit ohne Untertitel', await p.textContent('#dlgSub'), '');
  await S(p, 'Fazit schließen', () => p.click('#dlgX'));
  await S(p, 'Teilen-Menü', () => p.click('#shareBtn'));
  t.ist('Teilen-Menü', [await p.locator('.menu .mi').allTextContents(), await p.locator('.menu .note').first().textContent()],
    [['Vorschau', 'HTML', 'PDF (mit iOS 27 zurzeit nicht möglich)'], '3 erfasste Tage · Dateiname: Reiselogbuch Australien 2026.08.24-2026.11.11 V001'], 'R-6.4');
  await S(p, 'Vorschau', () => p.click('.menu .mi:has-text("Vorschau")'));
  t.ist('Vorschau offen, Teilen bleibt blau', [await p.textContent('#dlg h3'), await cls(p, '#shareBtn', 'on')], ['Vorschau', true], 'R-3.3');
  await S(p, 'Vorschau schließen', () => p.click('#dlgX'));
  t.ist('Teilen danach nicht mehr blau', await cls(p, '#shareBtn', 'on'), false, 'R-3.3');
  await ausgabeDateiname(p, `iPad quer ${theme === 'dark' ? 'dunkel' : 'hell'}`, theme === 'light');
  // Suche
  await S(p, 'Suche Sydney', async () => { await sucheAuf(p); await p.fill('#search', 'Sydney'); await bis(p, `/ von /.test(document.querySelector('#scount')?.textContent || '')`, 'Treffer gezählt'); });
  t.ist('Treffer', await p.textContent('#scount'), '1 von 3', 'R-2.3');
  await S(p, 'nächster Treffer', () => p.click('#snext'));
  t.ist('nächster Treffer', await p.textContent('#scount'), '2 von 3', 'R-2.3');
  await S(p, 'Suche schließen', () => p.click('#sclose'));
  t.ist('Suchfeld weg', await p.locator('#search').count(), 0, 'R-2.3');
  // Seitenleiste
  await S(p, 'Seitenleiste ausblenden', () => p.click('#sideHide'));
  t.ist('ausgeblendet, Schaltfläche in der Leiste', [await p.isHidden('#side'), await p.locator('#bar [data-side-toggle]').count()], [true, 1]);
  await S(p, 'Seitenleiste einblenden', () => p.click('#bar [data-side-toggle]'));
  t.ist('wieder da', await p.isVisible('#side'), true);
  await S(p, 'Toskana öffnen', () => p.click('.side-row:has-text("Toskana")'));
  t.ist('Toskana offen', await p.textContent('.ad-navigationbar-title'), 'Toskana');
  await S(p, 'Menü der Seitenleiste', () => p.click('#sideMore'));
  t.ist('Menü der Seitenleiste', [await p.locator('.menu .mi').allTextContents(), await p.locator('.menu .note').first().textContent(), await p.locator('.menu .sub').first().textContent()],
    [['Suchen', 'Backup erstellen', 'Backup laden', 'DarstellungAutomatisch'], new RegExp(`^Reiselogbuch · Version ${APP_VERSION.replace(/\./g, '\\.')} · .+ · AppDesign ${AD_NEEDED.replace(/\./g, '\\.')}$`), 'Noch kein Backup erstellt.'], 'R-9.1');
  await S(p, 'daneben tippen', () => p.click('.layer'));
  t.ist('Backup-Kachel da', await p.locator('.bhint').count(), 1, 'R-9.1');
  // Löschen – seit 3.59.0 (RLB-126) ohne Abfrage nach ‚Zuletzt gelöscht‘
  await S(p, 'Löschen', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Reiselogbuch löschen")'); await p.waitForTimeout(300); });
  t.ist('Löschen ohne Abfrage', await p.locator('.pop').count(), 0, 'R-4.12');
  t.ist('gelöscht, Australien offen, Toskana in ‚Zuletzt gelöscht‘', [await p.evaluate(() => db.trips.length), await p.textContent('.ad-navigationbar-title'), await p.evaluate(() => recentlyDeleted.items.map(x => x.item.title).join())], [2, 'Australien', 'Toskana'], 'R-7.10');
  // Neu
  await S(p, 'Neues Reiselogbuch', () => p.click('#newTrip'));
  t.ist('Fenster Neues Reiselogbuch, plus blau', [await p.textContent('#dlg h3'), await cls(p, '#newTrip', 'on')], ['Neues Reiselogbuch', true], 'R-3.3');
  await S(p, 'Häkchen ohne Eingabe', () => p.click('#dlgOk'));
  t.ist('Häkchen ohne Änderung schließt', await p.evaluate(() => !AD.dlg.open), true, 'R-4.4');
  await p.close();

  // Leerer Start
  p = await page('iPad quer', { theme, empty: true });
  t.ist('leer: Fenster Neues Reiselogbuch öffnet sich', [await p.evaluate(() => AD.dlg.open), await p.textContent('#dlg h3')], [true, 'Neues Reiselogbuch']);
  await S(p, 'x', () => p.click('#dlgX'));
  // seit 3.48.0 (AppDesign APD-30, R-7.7): der leere Zustand S-1 statt des grauen Hinweises
  t.ist('leere Hauptansicht', [await p.textContent('#app .leer'), await p.evaluate(() => !AD.dlg.open)], ['Noch kein ReiselogbuchEin neues mit ‚plus‘ in der Seitenleiste anlegen.Neues Reiselogbuch', true], 'R-7.7');
  await S(p, 'anlegen', async () => { await p.click('#newTrip'); await bis(p, `dlg.open && ${RUHE}`, 'Fenster offen und ruhig'); await p.fill('#fTitle', 'Neu'); await p.fill('#fPeople', 'X'); await p.click('#transport button >> nth=0'); await p.click('#dlgOk'); await bis(p, `!dlg.open && ${RUHE}`, 'Fenster zu'); });
  t.ist('angelegt', await p.textContent('.ad-navigationbar-title'), 'Neu');
  await p.close();

  // Hoch (seit 3.43.0, AppDesign APD-97): Seitenleiste fest neben dem Inhalt, ohne Abdunkelung; die Auswahl lässt sie stehen; Tage als Kacheln (R-6.6)
  p = await page('iPad hoch', { theme });
  t.ist('hoch: Seitenleiste fest ', [await p.evaluate(() => AD.splitview.displayMode), await p.evaluate(() => document.body.classList.contains('docked'))], ['twoBesideSecondary', true], 'R-8.1');
  await ausgabeDateiname(p, `iPad hoch ${theme === 'dark' ? 'dunkel' : 'hell'}`);   // APD-116: Australien ist gewählt
  await S(p, 'Wien antippen', () => p.click('.side-row:has-text("Wien")'));
  t.ist('Seitenleiste bleibt, Wien offen, Kacheln', [await p.isVisible('#side'), await p.textContent('.ad-navigationbar-title'), await p.locator('#app table').count() === 0], [true, 'Wien Kurztrip', true], 'R-6.6');
  await p.close();

  // Kosten, Statistik, Backup aus dem Menü
  p = await page('iPad quer', { theme, settings: { hideEmpty: true } });
  t.ist('‚Nur erfasste Tage‘ gilt nicht nach dem Start', [await p.evaluate(() => db.settings.hideEmpty), await p.locator('#pdays .box.day').count()], [false, 80], 'R-7.9');
  const k = p.locator('#kosten');
  await S(p, 'Kosten 4850', async () => { await k.click(); await k.pressSequentially('4850'); });
  t.ist('beim Tippen mit Tausenderpunkt', await k.inputValue(), '4.850', 'R-5.1');
  await S(p, 'Kosten verlassen', () => p.click('.progress'));
  t.ist('danach mit Komma und gespeichert', [await k.inputValue(), await p.evaluate(() => db.trips[0].kosten)], ['4.850,00', 4850], 'R-5.1');
  await S(p, 'Kosten 1234,5', async () => { await k.fill(''); await k.pressSequentially('1234,5'); });
  t.ist('beim Tippen', await k.inputValue(), '1.234,5', 'R-5.1');
  await S(p, 'Kosten verlassen', () => p.click('.progress'));
  t.ist('danach', await k.inputValue(), '1.234,50', 'R-5.1');
  // seit 3.55.0 (RLB-122): Wetter und Smileys als Liste der Einträge (Aufzählung in statHtml)
  t.ist('Statistik', await p.evaluate(() => tripStats(db.trips[0]).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' · ') : v}`).join(' | ')), 'Reisetage: 80, davon erfasst 3 | Quartiere: 2 | Nächte: 3 | Wetter: 1×☀️ · 1×🌤 · 1×🌦 | Smileys: 2×😊 · 1×😉 · 1×👍');
  t.ist('Betrag in der Ausgabe', await p.evaluate(() => AD.formatEuro(db.trips[0].kosten)), '1.234,50 €', 'R-5.1');
  t.ist('Bezeichnung in der Kachel 17 px halbfett', await p.evaluate(() => { const s = getComputedStyle(document.querySelector('#pdays .kv .k .w, #pdays .kv .k.word')); return s.fontSize + ' ' + s.fontWeight; }), '17px 600');
  t.ist('Seitenleiste schwebt', await p.evaluate(() => { const s = getComputedStyle(side); return [s.borderRadius, s.left, s.top, s.boxShadow]; }), ['22px', '10px', '10px', / 0px 9px 16px -7px(,|$)/], 'R-3.2');   // seit 3.78.0 der gemeinsame Schatten, Höhe 1 (AppDesign 5.21.0, APD-186)
  t.ist('Backup-Kachel', (await p.textContent('.bhint')).replace(/\s+/g, ' ').trim(), 'Noch kein Backup erstellt. Backup erstellen', 'R-9.1');
  await S(p, 'Menü der Seitenleiste', () => p.click('#sideMore'));
  t.ist('Menü', [await p.locator('.menu .mi').allTextContents(), await p.locator('.menu .sub').first().textContent()], [['Suchen', 'Backup erstellen', 'Backup laden', 'DarstellungAutomatisch'], 'Noch kein Backup erstellt.'], 'R-9.1');   // seit 3.38.0 ‚Messung starten‘ erst nach langem Drücken auf die Versionszeile (AppDesign APD-77, R-1.6)
  await S(p, 'Backup erstellen', async () => { await p.click('.menu .mi:has-text("Backup erstellen")'); await bis(p, `msg.open && ${RUHE}`, 'Meldung offen'); });
  t.ist('Meldung offen, Mehr bleibt blau', [await p.evaluate(() => AD.msg.open), await cls(p, '#sideMore', 'on')], [true, true], 'R-3.3');
  await S(p, 'Meldung schließen', async () => { await p.click('#msg [data-x]'); await bis(p, `!msg.open && ${RUHE}`, 'Meldung zu'); });
  // seit 3.32.0 (RLB-105, AppDesign APD-74): nach dem Backup ist die Kachel weg, ‚Letztes Backup …‘ steht im Mehr-Menü
  t.ist('Mehr nicht mehr blau, Backup-Kachel weg', [await cls(p, '#sideMore', 'on'), await p.locator('.bhint').count()], [false, 0], 'R-9.1');
  await S(p, 'Menü der Seitenleiste nach dem Backup', () => p.click('#sideMore'));
  t.ist('Letztes Backup im Menü', await p.locator('.menu .sub').first().textContent(), /^Letztes Backup erstellt am \d\d\.\d\d\.\d{4} um \d\d:\d\d$/, 'R-9.1');
  await S(p, 'daneben tippen', () => p.click('.layer'));
  await S(p, 'Reiselogbuch einstellen', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Reiselogbuch einstellen")'); });
  t.ist('Datumsfelder mit Kalender-Icon', await p.locator('#dlg .ad-datepicker .ic').count(), 2, 'R-5.1');
  await p.close();
  // R-7.9 (seit 3.57.6, AppDesign APD-135/Z-15): Filter setzen, neu starten → ‚Alle Tage‘; Filter setzen, ein anderes Reiselogbuch öffnen → ‚Alle Tage‘
  if (theme === 'light') {
    p = await page('iPad quer', { theme });
    t.liste(await checkFilterAlle(p, { where: 'iPad quer',
      setzen: () => S(p, 'Nur erfasste Tage', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Nur erfasste Tage")'); await bis(p, `db.settings.hideEmpty && ${RUHE}`, 'Filter gesetzt'); }),
      neustart: () => S(p, 'neu starten', async () => { await p.reload(); await bis(p, `document.readyState === 'complete' && !!document.querySelector('#side .side-row') && ${RUHE}`, 'App aufgebaut'); }),
      oeffnen: () => S(p, 'Toskana öffnen', async () => { await p.click('.side-row:has-text("Toskana")'); await bis(p, `document.querySelector('.ad-navigationbar-title')?.textContent === 'Toskana' && ${RUHE}`, 'Toskana offen'); }),
      alle: () => p.evaluate(() => !db.settings.hideEmpty) }));
    await p.close();
  }
}
await t.ende(b);
