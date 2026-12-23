// Reiselogbuch-Test: ablauf-iphone – Aufruf im Repo-Ordner: node tests/ablauf-iphone.mjs (Bildschirmfotos landen in tests/out/)
// iPhone-Ansicht (AppDesign html.phone): Startliste, Reiselogbuch öffnen, Suche unten, Tag erfassen und speichern,
// Blättern, Kontextmenü, Löschen zurück zur Startliste, neues Reiselogbuch, Wechsel iPhone ↔ iPad. Hell und dunkel.
// Meldet Fehler mit Rückgabewert, Grundregeln nach den Schritten (seit 3.12.0, pruefe.mjs).
import * as pw from 'playwright';
import { pruefung, rolle, navFertig } from '../../AppDesign/fassung/5.23.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.23.0/tests/hig.mjs';
import { langDruecken, sucheAuf } from '../../AppDesign/fassung/5.23.0/tests/ablauf.mjs';
const t = pruefung('ablauf-iphone', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a'] }), out: new URL('out/', import.meta.url) });
const APP = new URL('../index.html', import.meta.url).href;
const OUT = new URL('./out/', import.meta.url).pathname;
const trips = [
  { id: 'a', title: 'Australien', participants: 'Anna', start: '2026-08-24', end: '2026-09-05', transport: ['flug'], foodColumn: true, moodColumn: true, quarterColumn: true,
    days: { '2026-08-24': { weather: '☀️', program: 'Ankunft Sydney', comment: '🙂 super', quarter: 'Hotel Rocks', place: 'Sydney' } } },
  { id: 'b', title: 'Toskana', participants: 'Anna', start: '2027-05-03', end: '2027-05-17', transport: ['pkw'], days: {} },
];
const check = (ok, text) => t.wahr(text, ok);
const b = await t.browser();
for (const theme of ['light', 'dark']) {
const p = await t.seite(b, 'iPhone hoch', { theme });
const G = name => t.schritt(p, name, async () => {});   // Grundregeln im aktuellen Zustand
const SHOT = n => OUT + n.replace('.png', `-${theme}-${t.browserName}.png`);
await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
await p.goto(APP);
await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
await p.reload(); await p.waitForTimeout(300);
const db = () => p.evaluate(() => JSON.parse(localStorage.getItem('reiselogbuch.v1')));

check(await p.evaluate(() => document.documentElement.classList.contains('phone')), 'html.phone fehlt');
// Seit 3.15.0 (R-7.2): Start in der Startliste ohne blauen Eintrag; das laufende Reiselogbuch wird daraus geöffnet.
check(await p.locator('#side.page').isVisible(), 'Start nicht in der Startliste');
check(await p.locator('#side .side-row.current').count() === 0, 'Eintrag in der Startliste beim Start blau');
await G('Startliste beim Start');
await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await p.waitForTimeout(300); await navFertig(p);
check(await p.locator('.ad-navigationbar-title').textContent() === 'Australien', 'Laufendes Reiselogbuch öffnet nicht');
check(await p.locator('#side').isHidden(), 'Seitenleiste sichtbar');
check(await p.locator('#pdays .box.gap').count() === 1, 'erster offener Tag nicht markiert');
check(await p.locator('.ad-navigationbar .grp button[aria-label="Suchen"]').count() === 0, 'eigene Lupe in der Kapsel (seit 3.41.0 im Mehr-Menü, APD-91)');
await G('Start');

// Suche wie am iPad: ‚Suchen‘ im Mehr-Menü, Suchzeile unter der Leiste, ‚1 von n‘, ⌃ ⌄, ⓧ; x ‚Suche beenden‘ schließt
await sucheAuf(p); await p.waitForTimeout(150);
check(await p.evaluate(() => document.activeElement?.id === 'search'), 'Suchfeld hat keinen Fokus');
await p.locator('#search').pressSequentially('Rocks'); await p.waitForTimeout(700);
check(await p.locator('#pdays .box').count() === 1, 'Suche filtert nicht');
check(await p.evaluate(() => document.activeElement?.id === 'search'), 'Suchfeld verliert den Fokus');
check((await p.locator('#scount').textContent()) === '1 von 1', 'Trefferanzeige fehlt');
await G('Suche Rocks');
await p.click('#sclear'); check(await p.locator('#search').inputValue() === '', 'ⓧ leert nicht');
await p.click('#sclose'); await p.waitForTimeout(150);
check(await p.locator('#search').count() === 0, 'Suche nicht beendet');

// Großer Titel wandert beim Hochschieben in die Leiste
await rolle(p, 0); await p.waitForTimeout(100);
check(await p.locator('.ad-navigationbar').evaluate(e => e.classList.contains('titled')), 'Name des Reiselogbuchs nicht in der Leiste');
check(await p.locator('.ltitle').count() === 0, 'großer Titel noch da');
check(await p.locator('.meta.trip dt').first().textContent() === 'Reiseteilnehmer:', 'Bezeichnungen fehlen');
await rolle(p, 0); await p.waitForTimeout(100);
check((await p.locator('#pdays .box .k.word').first().textContent()) === 'Verlauf', 'Begriff Verlauf fehlt');
await p.screenshot({ path: SHOT('iphone-1-reiselogbuch.png') });

// Tag erfassen: seit 3.60.0 (AppDesign 5.0.0, APD-151, R-4.6) wie am iPad in der Mitte, ganz sichtbar (oben und unten mindestens 10 px), Breite wie
// ‚wide‘ (R-4.8) – 3.30.0 bis 3.59.3 als Blatt von 10 px unter der Statusleiste bis zum unteren Rand; kurzer Titel, Kasten bleibt blau,
// Speichern mit Häkchen, Blättern
await p.locator('#pdays [data-day="2026-08-25"]').click(); await p.waitForTimeout(300); await navFertig(p);
check(await p.evaluate(() => document.activeElement?.id !== 'dlgX'), 'x hat den Fokus');
check(await p.evaluate(() => document.documentElement.classList.contains('locked')), 'Seite hinter dem Fenster nicht gesperrt');
const box = await p.locator('#dlg').boundingBox();
check(Math.round(box.width) === 402 - 24 && Math.abs(box.x - (402 - box.x - box.width)) <= 2 && Math.round(box.y) >= 10 && Math.round(box.y + box.height) <= 812 - 10,
  `Fenster nicht in der Mitte, ganz sichtbar und ${402 - 24} px breit (R-4.6, APD-151): ${JSON.stringify(box)}`);
check((await p.locator('#dlg h3').textContent()) === 'Di, 25.08.', 'Titel nicht kurz (seit 3.80.0 ohne Jahr, APD-139)');
await G('Tag 25.08. offen');
check(await p.locator('#pdays [data-day="2026-08-25"]').evaluate(e => e.classList.contains('on')), 'Kasten nicht blau');
await p.locator('#wx button').nth(1).click();
check(await p.locator('#dlg .mic').count() === 0, 'Mikrofon-Schaltfläche noch da');
// Großschreibung durch die App: erster Buchstabe der Zeile, auch nach einem Smiley
await p.locator('#moods [data-m]').first().click(); await p.keyboard.type('nett. sehr gut');
check((await p.locator('#fComment').inputValue()).endsWith('Nett. Sehr gut'), `Großschreibung: ${await p.locator('#fComment').inputValue()}`);
await p.fill('#fComment', '');
// Nach einem Vorschlag geht es klein weiter (‚Freetour sydney‘, seit 3.55.0 – R-5.2, AppDesign APD-126/W-3, W-4)
await p.fill('#fProgram', ''); await p.locator('#suggest button', { hasText: 'Freetour' }).click(); await p.keyboard.type('sydney');
check((await p.locator('#fProgram').inputValue()) === 'Freetour sydney', `Vorschlag: ${await p.locator('#fProgram').inputValue()}`);
await p.fill('#fProgram', 'Hafenrundfahrt');
await p.locator('[data-nav="1"]').click(); await p.waitForTimeout(300);
check((await db()).trips[0].days['2026-08-25']?.program === 'Hafenrundfahrt', 'Blättern speichert nicht');
check(await p.locator('#pdays [data-day="2026-08-26"]').evaluate(e => e.classList.contains('on')), 'Markierung wandert nicht mit');
await p.fill('#fProgram', 'Blue Mountains');
await p.click('#dlgOk'); await p.waitForTimeout(300);
check((await db()).trips[0].days['2026-08-26']?.program === 'Blue Mountains', 'Häkchen speichert nicht');
check(await p.locator('#pdays [data-day="2026-08-26"]').textContent().then(t => t.includes('Blue Mountains')), 'Kasten nicht aktualisiert');

// Mehr-Menü mit Icons und Häkchen (RLB-24), Nur erfasste Tage
await p.click('#mainMore'); await p.waitForTimeout(150);
check(await p.locator('.menu .mi', { hasText: 'Alle Tage' }).locator('svg').count() === 2, 'Alle Tage ohne Häkchen und Icon');
await p.locator('.menu .mi', { hasText: 'Nur erfasste Tage' }).click(); await p.waitForTimeout(150);
check(await p.locator('#pdays .box').count() === 3, 'Nur erfasste Tage filtert nicht');
await G('Nur erfasste Tage');

// Zurück zur Startliste, Kontextmenü, Reiselogbuch einstellen
await p.click('#back'); await p.waitForTimeout(200); await navFertig(p);   // seit 3.28.0: Seitenwechsel als Schieben (APD-61)
// Startliste = derselbe Baustein wie die Seitenleiste am iPad (R-1.1)
check((await p.locator('#side.page .side-head h2').textContent()) === 'Reiselogbücher', 'Startliste fehlt (Seitenleiste als ganze Seite)');
check(await p.locator('#side.page .side-list .side-row').count() === 2, 'Kacheln fehlen');
check(!(await p.locator('#sideHide').isVisible()), 'Seitenleisten-Schaltfläche auf dem iPhone sichtbar');
// Kopf steht fest, die Kacheln laufen unter der Backup-Kachel durch (wie am iPad)
await p.evaluate(() => { const l = document.querySelector('#side .side-list'); const f = document.createElement('div'); f.id = 'filler'; f.style.height = '2000px'; l.append(f); l.scrollTop = 600; }); await p.waitForTimeout(150);
check(await p.locator('#side .side-head').evaluate(e => Math.round(e.getBoundingClientRect().top)) === 0, 'Kopf der Startliste bewegt sich beim Wischen');
check(await p.evaluate(() => document.querySelector('#side .side-list').getBoundingClientRect().bottom >= document.querySelector('#side .side-foot').getBoundingClientRect().bottom - 2), 'Kacheln verschwinden nicht hinter der Backup-Kachel');
check(await p.evaluate(() => getComputedStyle(document.documentElement).overscrollBehaviorY) === 'none', 'Seite federt nach');
await p.evaluate(() => { document.getElementById('filler').remove(); document.querySelector('#side .side-list').scrollTop = 0; });
check(await p.locator('.side-row.current').textContent().then(t => t.includes('Australien')), 'zuletzt geöffnetes nicht blau');
check(await p.locator('#side .side-head .grp #newTrip').count() === 1, 'plus nicht in der Kapsel oben');
check(await p.locator('#side .side-foot .bhint').count() === 1, 'Backup-Kachel unten fehlt');
check((await p.locator('#side .side-head small').textContent()) === '2 Reiselogbücher', 'Anzahl unter dem Titel fehlt');
check(!(await p.evaluate(() => document.documentElement.classList.contains('locked'))), 'Seite nach dem Schließen noch gesperrt');
await p.screenshot({ path: SHOT('iphone-2-startliste.png') });
const row = p.locator('.side-row', { hasText: 'Toskana' });
const rb = await row.boundingBox();
{ const m = await langDruecken(p, { x: rb.x + 40, y: rb.y + 20 }, { ms: 700, offen: '.menu' }); check(!m, m); }   // seit 3.56.3 (AppDesign APD-85 Teil 6): Warten auf die Endlage statt fester Pause
check(await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).count() === 1, 'Kontextmenü fehlt');
await G('Kontextmenü Toskana');
await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); await p.waitForTimeout(300);
check(await row.evaluate(e => e.classList.contains('on')), 'Zeile nicht blau bei Reiselogbuch einstellen');
// Bezeichnung gehört zum Feld: ‚Bis‘ steht mit seinem Datum unter ‚Von‘
const [von, bis] = await p.locator('.dates .pair').evaluateAll(els => els.map(e => e.getBoundingClientRect().top));
check(bis > von + 20, 'Bis nicht unter Von');
await G('Reiselogbuch einstellen Toskana');
check(await p.evaluate(() => getComputedStyle(document.querySelector('#transport button')).touchAction) === 'manipulation', 'Doppeltippen kann zoomen');
await p.click('#dlgX'); await p.waitForTimeout(200);

// Reiselogbuch öffnen und löschen → zurück zur Startliste (seit 3.59.0, RLB-126: ohne Abfrage nach ‚Zuletzt gelöscht‘)
await row.click(); await p.waitForTimeout(250); await navFertig(p);
check((await p.locator('.ad-navigationbar-title').textContent()) === 'Toskana', 'Öffnen aus der Liste geht nicht');
await p.click('#mainMore'); await p.locator('.menu .mi', { hasText: 'löschen' }).click(); await p.waitForTimeout(400);
check(!(await p.locator('.pop').count()), 'Löschen fragt (soll ohne Abfrage nach ‚Zuletzt gelöscht‘, R-4.12)');
check(!!(await db()).recentlyDeleted?.some(x => x.item.title === 'Toskana'), 'Toskana nicht in ‚Zuletzt gelöscht‘');
check((await p.locator('#side.page .side-head h2').textContent()) === 'Reiselogbücher', 'Nach dem Löschen nicht in der Startliste');
check((await db()).trips.length === 1, 'nicht gelöscht');
await G('Startliste nach dem Löschen');

// Neues Reiselogbuch über plus
await p.click('#newTrip'); await p.waitForTimeout(300);
await p.fill('#fTitle', 'Island'); await p.fill('#fPeople', 'Anna');
await p.fill('#fStart', '2027-07-01'); await p.fill('#fEnd', '2027-07-10');
await p.locator('#transport button').first().click();
await p.click('#dlgOk'); await p.waitForTimeout(300); await navFertig(p);   // seit 3.35.0: bei großer Schrift dauert der Aufbau länger
check((await p.locator('.ad-navigationbar-title').textContent()) === 'Island', 'Neues Reiselogbuch nicht geöffnet');
await G('Island angelegt');

// Wechsel iPhone → iPad hoch → iPhone quer
await p.setViewportSize({ width: 834, height: 1162 }); await p.waitForTimeout(300);
// seit 3.35.0 (RLB-101): bei großer Schrift zeigt auch das iPad die Tage als Kästen (#pdays) statt der Tabelle
check(!(await p.evaluate(() => document.documentElement.classList.contains('phone'))) && await p.locator('table.days, #pdays').count() === 1, 'iPad-Ansicht fehlt nach Wechsel');
await p.setViewportSize({ width: 874, height: 402 }); await p.waitForTimeout(300);
check(await p.locator('#pdays').count() === 1, 'iPhone quer nicht kompakt');
await G('iPhone quer');
await p.screenshot({ path: SHOT('iphone-3-quer.png') });
// Backup laden: Text mit ‚Reiselogbüchern‘ und Zeilenumbruch; ‚Letztes Backup‘ bleibt das dieses Geräts
await p.setViewportSize({ width: 402, height: 812 }); await p.waitForTimeout(200);
await p.evaluate(() => { db.settings.lastBackup = new Date('2026-08-20T10:00:00').getTime(); save(); AD.splitview.show('primary', null, { animated: false }); render(); });
const other = { settings: { lastBackup: new Date('2026-08-01T09:00:00').getTime() }, trips };
await p.click('#sideMore'); await p.waitForTimeout(150);
const [chooser] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(other)) }); await p.waitForTimeout(300);
const popText = await p.locator('.pop > p').innerHTML();
check(popText.includes('mit 2 Reiselogbüchern.') && popText.includes('Es ist <b>'), `Text der Abfrage: ${popText}`);
check((await p.locator('.pop button').allTextContents()).join('|') === 'Abgleichen|Ersetzen|Abbrechen' && await p.locator('.pop .tile').count() === 2, 'Schaltflächen bzw. Kacheln der Abfrage');
await G('Abfrage Backup laden');
await p.locator('.pop button', { hasText: 'Ersetzen' }).click(); await p.waitForTimeout(300);
check((await db()).settings.lastBackup === new Date('2026-08-20T10:00:00').getTime(), 'Letztes Backup vom anderen Gerät übernommen');
await p.close();
}
// APD-149/S-65 (seit 3.75.0, AppDesign 5.18.0, AD-Bean splitview): iPad-Fenster von 1194 auf 690 px und zurück, Eintrag offen – erst der iPhone-Aufbau mit dem
// Eintrag, dann wieder beide Spalten; oben steht derselbe Tag (R-8.1)
{
  const p = await t.seite(b, 'iPad quer', { theme: 'light' });
  await p.goto(APP);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastTrip: 'b' }, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(400); await navFertig(p);
  const stand = () => p.evaluate(() => [AD.isPhone(), AD.splitview.topColumn, !side.hidden, document.querySelector('.ad-navigationbar-title')?.textContent.trim()]);
  const oben = () => p.evaluate(() => { const k = document.querySelector('#bar').getBoundingClientRect().bottom + (document.querySelector('table.days thead')?.offsetHeight || 0);
    return [...document.querySelectorAll('#app [data-day]')].find(e => e.getBoundingClientRect().bottom > k + 4)?.dataset.day; });
  await p.evaluate(() => { const e = document.querySelector('#app [data-day="2027-05-08"]'); AD.scrollview.open(e); }); await p.waitForTimeout(300);
  const tag = await oben();
  t.ist('APD-149/S-65 breit: beide Spalten', await stand(), [false, 'secondary', true, 'Toskana'], 'R-8.1');
  await t.schritt(p, 'APD-149/S-65 Fenster 690 px', async () => { await p.setViewportSize({ width: 690, height: 802 }); await p.waitForTimeout(600); await navFertig(p); });
  t.ist('APD-149/S-65 schmal: iPhone-Aufbau mit dem Eintrag, derselbe Tag oben', [...await stand(), await oben()], [true, 'secondary', false, 'Toskana', tag], 'R-8.1');
  await t.schritt(p, 'APD-149/S-65 Fenster 1194 px', async () => { await p.setViewportSize({ width: 1194, height: 802 }); await p.waitForTimeout(600); await navFertig(p); });
  t.ist('APD-149/S-65 wieder breit: beide Spalten, derselbe Tag oben', [...await stand(), await oben()], [false, 'secondary', true, 'Toskana', tag], 'R-8.1');
  await p.close();
}
await t.ende(b);
