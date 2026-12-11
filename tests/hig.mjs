// HIG-Prüfskript des Reiselogbuchs: geht alle Ansichten durch und misst sie mit der HIG-Prüfung aus AppDesign
// (AppDesign/tests/hig.mjs, Designrichtlinie allgemein Abschnitte 16 und 17 – jede Meldung mit ihrer Regelnummer R-x.y).
// Aufruf im Repo-Ordner: node tests/hig.mjs   (braucht Playwright; AppDesign liegt daneben)
// Seit 3.12.0: Browser über PRUEF_BROWSER (chromium | webkit), Teilung für den parallelen Lauf über PRUEF_DARSTELLUNG
// (light | dark, ohne Angabe beide) – der Gerätevergleich iPad ↔ iPhone (R-1.1) bleibt in jedem Teil vollständig.
// Geprüft wird jede Ansicht in hell und dunkel, quer und hoch – auf dem iPad und dem iPhone: Antippflächen, Schriftgrößen, Kontraste,
// doppelte Anführungszeichen, Löschen am Ende von Menüs und ob die auslösende Schaltfläche blau bleibt.
// Bewusste Abweichungen (Abschnitt 16) werden nicht gezählt. Ergebnis: Abweichungsliste, Exit-Code 1 bei Funden.
import * as pw from 'playwright';
import { pruefung, rolle, textSeite, navFertig } from '../../AppDesign/fassung/5.10.0/tests/pruefe.mjs';
import { createCheck, rotateCountercheck } from '../../AppDesign/fassung/5.10.0/tests/hig.mjs';
import { sucheAuf, langDruecken, menueZu } from '../../AppDesign/fassung/5.10.0/tests/ablauf.mjs';

const APP = new URL('../index.html', import.meta.url).href;
const long = 'a'.repeat(100); // R-6.3: zu lange Wörter müssen im Wort umbrechen
const smileys = '😊😊😉👍😋😌😏😳🤪🥶🤷🏻‍♂️☹️🤮🙂'.repeat(3);
const trips = [
  { id: 'a', title: 'Australien', participants: 'Anna, Ben', start: '2026-08-24', end: '2026-09-05', transport: ['flug', 'leihwagen'], quarterList: true, foodColumn: true, moodColumn: true, quarterColumn: true, fazit: 'Schön',
    days: { '2026-08-24': { weather: '☀️', program: 'Ankunft Sydney\nOper', mood: '🙂 super', food: '🍽️ Fischmarkt – gut\n😋 Harrys Café – Pie', quarter: 'Hotel Rocks', place: 'Sydney' },
      '2026-08-25': { program: 'Anreise ' + long, comment: '😉 ' + long, food: '😋 ' + long, quarter: long, place: 'Wien' },
      // R-6.3: Reihen von Smileys ohne Leerzeichen (wie im echten Reiselogbuch, P-21/3)
      '2026-08-26': { program: 'Rundgang', comment: smileys + ' À' + 'a'.repeat(60), food: '🕛☕😉 Auer Bäckerei Graz-Nord - perfektes Frühstücken ' + '😳'.repeat(30) + '\n' + '😕🤮🤮🤮🤮🤮👎⭐🍕👌🍕👌🥩'.repeat(4) } } },
  { id: 'c', title: 'Rundreise ' + 'b'.repeat(60), participants: long, start: '2024-05-03', end: '2024-05-17', transport: ['pkw'], days: {} },
  { id: 'b', title: 'Toskana', participants: 'Anna', start: '2027-05-03', end: '2027-05-17', transport: ['pkw'], days: {} },
];

// Bewusste Abweichung (Reiselogbuch, 09.10.2026): Essen-Links in der Tabelle (iPhone: in den Kästen) bleiben so eng
// wie der Text – sonst trifft man beim Antippen eines Tages zu leicht einen Link.
// Links in der Vorschau gehören zum ausgegebenen Dokument (HTML/PDF), nicht zur Bedienung der App.
// Seit 3.59.0 (RLB-126): ebenso die Links der Vorschau eines gelöschten Reiselogbuchs (#app .lockpage).
// Seit 3.60.0 (AppDesign 5.0.0, APD-154, R-8.1): Seitenleiste am iPad mit vielen Einträgen (14 Reiselogbücher, 14 gelöschte) – measure dreht die gerollte
// Liste (topKeep auch für die Seitenleiste: APD-154/T-6 Reiselogbücher, APD-154/T-7 ‚Zuletzt gelöscht‘) sowie Kontextmenü und Sprechblase neben einer
// Kachel (rotate, ‚beside‘: APD-154/T-1 oberste Kachel, APD-154/T-2 Sprechblase ‚Endgültig löschen‘, APD-154/T-3 unterste Kachel, APD-154/T-8 unterste
// sichtbare Kachel der gerollten Liste; APD-154/T-4 und APD-154/T-5 je nach Textgröße). Gegenproben: PRUEF_GEGENPROBE=drehen:beside bzw. drehen:oben (AppDesign ROTATE_COUNTERCHECKS, APD-154/T-9, T-10) und drehen:springt
// (APD-154/T-11: keepSideScroll rollt beim Drehen wie bis 3.59.0 zum gewählten Eintrag) – dann läuft nur dieser Teil, iPad quer und hoch.
const viele = (pre, name) => Array.from({ length: 14 }, (_, i) => ({ id: pre + i, title: `${name} ${i + 1}`, participants: 'A', start: `${2026 - i}-06-01`, end: `${2026 - i}-06-10`,
  transport: ['pkw'], days: { [`${2026 - i}-06-02`]: { program: 'Stadt ' + i } } }));
const VIELE = viele('v', 'Reise'), VIELE_GELOESCHT = viele('z', 'Gelöscht');
const drehenGp = /^drehen:(beside|oben|springt)$/.exec(process.env.PRUEF_GEGENPROBE || '')?.[1] || '';
// Stelle: sideRestore (nach dem Drehen am iPad) – statt oben denselben Eintrag zu halten, rollt die Liste zum gewählten Eintrag
const SPRUNG = ['  sideTopHold(list);\n  sideFollowInView(list);\n', "  { const c = list.querySelector('.side-row.current'); if (c) sideRowInView(list, c); }\n  sideFollowInView(list);\n"];
async function drehenGegenprobe(p) {
  await rotateCountercheck(p);
  if (drehenGp !== 'springt') return;
  const { readFileSync } = await import('node:fs');
  await p.route(u => /\/index\.html$/.test(u.pathname), r => {
    const text = readFileSync(decodeURIComponent(new URL(r.request().url()).pathname), 'utf8');
    if (text.split(SPRUNG[0]).length !== 2) throw new Error('Gegenprobe drehen:springt: Stelle in index.html nicht gefunden');
    return r.fulfill({ body: text.replace(SPRUNG[0], SPRUNG[1]), contentType: 'text/html' });
  });
}
async function sideMany(p, M) {
  await p.evaluate(([trips, del]) => { const jetzt = Date.now(); localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: jetzt, lastTrip: 'v0' }, trips,
    deleted: del.map((x, i) => ({ id: x.id, at: jetzt - (i + 1) * 60000, on: 'iPad' })), recentlyDeleted: del.map((x, i) => ({ id: x.id, item: x, at: jetzt - (i + 1) * 60000, on: 'iPad' })) })); }, [VIELE, VIELE_GELOESCHT]);
  await p.reload(); await p.waitForTimeout(400); await navFertig(p);
  if (!await p.locator('#side .side-list').isVisible().catch(() => false)) { await p.click('[data-side-toggle]'); await p.waitForTimeout(400); await navFertig(p); }
  const rolle = async y => { await p.locator('#side .side-list').evaluate((l, y) => { l.scrollTop = y; l.dispatchEvent(new Event('scroll')); }, y); await p.waitForTimeout(250); };
  // ganz sichtbare Kacheln der Liste (zwischen Kopf und Backup-Kachel); bei großer Schrift, wenn keine ganz passt, die zum Teil sichtbaren
  const sichtbar = () => p.evaluate(() => { const l = document.querySelector('#side .side-list'), lr = l.getBoundingClientRect(), k = document.querySelector('#side .side-foot .bhint')?.getBoundingClientRect();
    const unten = Math.min(lr.bottom, k && k.height ? k.top : lr.bottom), rows = [...l.querySelectorAll('[data-id]')];
    const ganz = rows.filter(r => { const b = r.getBoundingClientRect(); return b.height && b.top >= lr.top - 1 && b.bottom <= unten + 1; });
    return (ganz.length ? ganz : rows.filter(r => { const b = r.getBoundingClientRect(); return b.height && Math.min(b.bottom, unten) - Math.max(b.top, lr.top) > 40; })).map(r => r.dataset.id); });
  const kontext = async id => { const m = await langDruecken(p, `#side .side-list [data-id="${id}"]`, { offen: '.menu' }); if (m) throw new Error(m); await navFertig(p); };
  const zu = async () => { await p.keyboard.press('Escape'); await p.waitForTimeout(300); await menueZu(p); await navFertig(p); };
  await rolle(400);
  await M('APD-154 Reiselogbücher gerollt');   // APD-154/T-6
  let ids = await sichtbar();
  await kontext(ids.at(-1)); await M('APD-154 Kontextmenü an der untersten sichtbaren Kachel'); await zu();   // APD-154/T-8
  await p.click('#side .ad-recentlydeleted-entry'); await p.waitForTimeout(400); await navFertig(p);
  await rolle(400);
  await M('APD-154 Zuletzt gelöscht gerollt');   // APD-154/T-7
  ids = await sichtbar();
  await kontext(ids[0]); await M('APD-154 Kontextmenü an der obersten Kachel');   // APD-154/T-1
  await p.locator('.menu:not(.zu-geist) .mi', { hasText: 'Endgültig löschen' }).first().click(); await p.waitForTimeout(400); await navFertig(p);
  await M('APD-154 Sprechblase Endgültig löschen'); await p.locator('.pop:not(.zu-geist) button', { hasText: 'Abbrechen' }).click(); await p.waitForTimeout(300); await navFertig(p);   // APD-154/T-2
  await kontext(ids.at(-1)); await M('APD-154 Kontextmenü an der untersten Kachel'); await zu();   // APD-154/T-3
}

const hig = createCheck({ skipTargets: ['table.days .ln:not(.q) a', '.box.day .ln:not(.q) a', '.dlg-body.preview a', '#app .lockpage a'] });
const { measure, note } = hig;

// Seit 3.57.6 (AppDesign APD-135/Z-7, C-29): hig meldet seine Ansichten für --abdeckung (t.ort je Seite, t.abdeckung() am Ende)
const t = pruefung('hig', pw, { out: new URL('out/', import.meta.url) });
const browser = await t.browser();
// Seit 3.33.0 (AppDesign APD-43 P1): PRUEF_BEDIENUNG=beide – alle Ansichten mit ‚Kontrast erhöhen‘ und ‚Bewegung reduzieren‘ (4,5 : 1 ohne Ausnahmen)
const hilfen = process.env.PRUEF_BEDIENUNG === 'beide' ? { contrast: 'more', reducedMotion: 'reduce' } : {}, hilfenTag = hilfen.contrast ? ' Bedienungshilfen' : '';
const darstellungen = process.env.PRUEF_DARSTELLUNG ? [process.env.PRUEF_DARSTELLUNG] : ['light', 'dark'];
for (const scheme of darstellungen) for (const [w, h] of [[1180, 820], [820, 1180]]) {
  const tag0 = `${scheme === 'light' ? 'hell' : 'dunkel'} ${w > h ? 'quer' : 'hoch'}${hilfenTag}`;
  const p = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: true, colorScheme: scheme, ...hilfen });
  if (drehenGp) await drehenGegenprobe(p);
  // Seit 3.35.0 (AppDesign APD-43 Teil 2 P1): PRUEF_TEXT – Textgröße des Geräts nachgebildet
  const tag = tag0 + await textSeite(p);
  t.ort = tag;
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(APP);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300);
  const M = s => measure(p, `${s} (${tag})`);
  const away = async () => { if (await p.locator('.layer').count()) { await p.mouse.click(w - 4, h - 4); await p.waitForTimeout(150); } };
  const stays = (sel, s) => hig.stays(p, sel, `${s} (${tag})`);

  try {
  if (drehenGp) { await sideMany(p, M); throw new Error('Gegenprobe: nur Seitenleiste mit vielen Einträgen'); }
  await M('Start');
  if (w > h) await hig.shape(p, '#side', 'Seitenleiste / Startliste', 'iPad', ['#sideHide']);
  await p.click('#sideMore'); await p.waitForTimeout(150); await stays('#sideMore', 'Menü Seitenleiste'); await M('Menü Seitenleiste'); await away();
  // Abfrage beim Laden eines Backups (RLB-3): Abgleichen · Ersetzen · Abbrechen
  await p.click('#sideMore'); await p.waitForTimeout(150);
  const [chooser] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
  await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ settings: {}, trips, savedAt: Date.now(), savedOn: 'iPhone' })) });
  await p.waitForTimeout(300); await stays('#sideMore', 'Abfrage Backup laden'); await M('Abfrage Backup laden');
  await p.locator('.pop button', { hasText: 'Abbrechen' }).click(); await p.waitForTimeout(150);
  // R-9.4 (seit 3.11.0): Abgleichen mit einem neuen Reiselogbuch im Backup – kurzes Fenster mit Schaltfläche, dann der Abgleichbericht
  await p.click('#sideMore'); await p.waitForTimeout(150);
  const [ch2] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
  await ch2.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ settings: {}, savedAt: Date.now(), savedOn: 'iPhone',
    trips: [...trips, { id: 'hig-neu', title: 'Kreta', participants: 'A', start: '2027-05-01', end: '2027-05-03', transport: ['pkw'], days: { '2027-05-01': { program: 'Anreise' } }, changedAt: Date.now(), changedOn: 'iPhone' }] })) });
  await p.waitForTimeout(300); await p.locator('.pop button', { hasText: 'Abgleichen' }).click(); await p.waitForTimeout(400);
  await M('Abgleichen Ergebnis');
  await p.click('#msg [data-act]'); await p.waitForTimeout(400); await M('Abgleichbericht');
  await p.evaluate(() => { const b = document.querySelector('#dlg .dlg-body'); b.scrollLeft = b.scrollWidth; }); await p.waitForTimeout(200); await M('Abgleichbericht rechts');
  await p.click('#dlgX'); await p.waitForTimeout(250);
  // seit 3.41.0 (RLB-108, AppDesign APD-92, R-1.2): ‚Darstellung‘ im Mehr-Menü der Seitenleiste
  // Untermenü nur quer gemessen: hoch dreht die Messung zurück, die Seitenleiste baut ihre Abdunkelung neu und die ist nicht gesperrt
  // (APD-94, offen im Backlog) – das Untermenü selbst prüft hoch ablauf-preis-km
  await p.click('#sideMore'); await p.waitForTimeout(150); await stays('#sideMore', 'Mehr-Menü der Seitenleiste'); await M('Mehr-Menü der Seitenleiste');
  if (w > h) { await p.locator('.menu .mi', { hasText: 'Darstellung' }).click(); await p.waitForTimeout(150); await M('Untermenü Darstellung'); }
  await away();
  await p.locator('.side-row', { hasText: 'Australien' }).click(); await p.waitForTimeout(250); await navFertig(p);
  await M('Hauptansicht');
  await hig.barStill(p, `Hauptansicht (${tag})`);
  await p.click('#mainMore'); await p.waitForTimeout(150); await stays('#mainMore', 'Mehr-Menü'); await M('Mehr-Menü');
  await away();
  await p.click('#shareBtn'); await p.waitForTimeout(150); await stays('#shareBtn', 'Teilen-Menü'); await M('Teilen-Menü');
  await away();
  await sucheAuf(p); await p.waitForTimeout(150); await p.fill('#search', 'Oper'); await p.waitForTimeout(700); await M('Suche');
  await hig.barStill(p, `Suche (${tag})`);
  // R-2.1 (seit 3.11.5): auch bei offener Tastatur (nachgebildet: sichtbarer Bereich etwa halb so hoch) stehen die Leisten fest.
  await p.setViewportSize({ width: w, height: Math.round(h * 0.55) }); await p.waitForTimeout(250); await hig.barStill(p, `Suche mit Tastatur (${tag})`);
  await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(250);
  if (await p.locator('#search').evaluate(e => e === document.activeElement && getComputedStyle(e).outlineStyle !== 'none')) note('Regel', 'R-3.4 Suchfeld mit blauem Fokus-Rahmen', `Suche (${tag})`);
  await p.click('#sclose').catch(() => {}); await p.waitForTimeout(150);
  const dialog = async (open, s, opener) => {
    await open(); await p.waitForTimeout(350);
    if (opener) await stays(opener, s);
    await M(s);
    await p.click('#dlgX'); await p.waitForTimeout(200);
    if (await p.locator('.pop').count()) { await p.locator('.pop button').first().click(); await p.waitForTimeout(200); }
  };
  await dialog(async () => { await p.click('#mainMore'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); }, 'Fenster Reiselogbuch einstellen', '#mainMore');
  // seit 3.35.0 (RLB-101): ab AX1 stehen die Tage auch am iPad als Kästen
  // seit 3.43.0 (APD-97): oben links antippen (Datum bzw. Kopf des Kastens) – im schmalen Inhalt am iPad hoch liegt in der Mitte des
  // Kastens der Link ‚Fischmarkt‘, der Google Maps öffnet statt des Fensters
  await dialog(() => p.locator('#app [data-day="2026-08-24"]').first().click({ position: { x: 12, y: 12 } }), 'Fenster Tag', '#app [data-day="2026-08-24"]');
  await dialog(async () => { await p.locator('#fazit').scrollIntoViewIfNeeded(); await p.click('#fazit'); }, 'Fenster Fazit', '#fazit');
  await dialog(() => p.evaluate(() => openTripDialog(null)), 'Fenster Neues Reiselogbuch');
  // seit 3.59.0 (RLB-126, R-7.10): ‚Reiselogbuch löschen‘ fragt nicht mehr – gemessen wird ‚Zuletzt gelöscht‘ (Liste und Vorschau). Seit 3.60.0 (APD-154)
  // misst die Drehprüfung von measure die Sprechblase ‚Endgültig löschen‘ auch neben der Kachel am iPad (sideMany, unten).
  await p.click('#mainMore'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'löschen' }).click(); await p.waitForTimeout(400); await navFertig(p);
  if (!await p.locator('#side .ad-recentlydeleted-entry').isVisible().catch(() => false)) { await p.click('[data-side-toggle]'); await p.waitForTimeout(400); await navFertig(p); }
  await p.click('#side .ad-recentlydeleted-entry'); await p.waitForTimeout(400); await navFertig(p); await M('Zuletzt gelöscht');
  // seit 3.60.0 (APD-154), vorerst nur in der Standard-Textgröße: bei großer Schrift (Text 33, 53) stehen Liste und Kachel nach dem Drehen anders,
  // das klärt die Hauptsitzung (Bericht Auftrag 4, ‚Offen‘)
  if (!process.env.PRUEF_TEXT) await sideMany(p, M);
  } catch (e) { if (!/^Gegenprobe: nur/.test(e.message)) note('Ablauf', `bricht ab: ${e.message.split('\n')[0]}`, tag); }
  for (const e of errors) note('Skriptfehler', e, tag);
  await p.close();
}
// iPhone (AppDesign html.phone): hoch und quer, hell und dunkel.
for (const scheme of drehenGp ? [] : darstellungen) for (const [w, h] of [[393, 852], [852, 393]]) {
  const tag0 = `iPhone ${scheme === 'light' ? 'hell' : 'dunkel'} ${w > h ? 'quer' : 'hoch'}${hilfenTag}`;
  const p = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme, ...hilfen });
  // Seit 3.35.0 (AppDesign APD-43 Teil 2 P1): PRUEF_TEXT – Textgröße des Geräts nachgebildet
  const tag = tag0 + await textSeite(p);
  t.ort = tag;
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(APP);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300);
  const M = s => measure(p, `${s} (${tag})`);
  const away = async () => { if (await p.locator('.layer').count()) { await p.mouse.click(4, h - 4); await p.waitForTimeout(150); } };
  const stays = (sel, s) => hig.stays(p, sel, `${s} (${tag})`);
  // liegt die Kachel unten hinter der Backup-Kachel, zuerst nach oben rollen (größte Schrift, quer: der Hinweis zur Frist steht in der Liste davor)
  const longPress = async sel => { await p.locator(sel).first().evaluate(e => { if (e.getBoundingClientRect().top > innerHeight - 200) e.scrollIntoView({ block: 'start' }); }); const r = await p.locator(sel).first().boundingBox(); await p.mouse.move(r.x + 40, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(750); await p.mouse.up();
    await p.waitForSelector('.menu .mi', { timeout: 4000 }); await p.waitForTimeout(450); };   // seit 3.59.0 (RLB-126)
  try {
  // Seit 3.15.0 (R-7.2): Start in der Startliste; das laufende Reiselogbuch wird daraus geöffnet.
  await M('Startliste beim Start');
  // seit 3.41.0 (RLB-108, AppDesign APD-92, R-1.2): ‚Darstellung‘ im Mehr-Menü der Startliste
  await p.click('#sideMore'); await p.waitForTimeout(150); await stays('#sideMore', 'Mehr-Menü der Startliste'); await M('Mehr-Menü der Startliste');
  await p.locator('.menu .mi', { hasText: 'Darstellung' }).click(); await p.waitForTimeout(150); await M('Untermenü Darstellung');
  await away();
  await p.locator(`#side .side-row[data-id="${await p.evaluate(() => pickStartTrip().id)}"]`).click(); await p.waitForTimeout(300); await navFertig(p);
  await M('Hauptansicht');
  await hig.barStill(p, `Hauptansicht (${tag})`);
  await p.click('#mainMore'); await p.waitForTimeout(150); await stays('#mainMore', 'Mehr-Menü'); await M('Mehr-Menü');
  await away();
  await p.click('#shareBtn'); await p.waitForTimeout(150); await stays('#shareBtn', 'Teilen-Menü'); await M('Teilen-Menü');
  await away();
  await sucheAuf(p); await p.waitForTimeout(150); await p.fill('#search', 'Oper'); await p.waitForTimeout(700); await M('Suche');
  await hig.barStill(p, `Suche (${tag})`);
  // R-2.1 (seit 3.11.5): auch bei offener Tastatur (nachgebildet: sichtbarer Bereich etwa halb so hoch) stehen die Leisten fest.
  await p.setViewportSize({ width: w, height: Math.round(h * 0.55) }); await p.waitForTimeout(250); await hig.barStill(p, `Suche mit Tastatur (${tag})`);
  await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(250);
  await p.click('#sclose'); await p.waitForTimeout(200);
  await rolle(p, 600); await p.waitForTimeout(150); await M('Titel in der Leiste'); await rolle(p, 0);
  const dialog = async (open, s, opener) => {
    await open(); await p.waitForTimeout(350);
    if (opener) await stays(opener, s);
    await M(s);
    // Fenster: kein Fokus-Rahmen am x, Seite dahinter gesperrt (AppDesign 4.2.0)
    if (await p.evaluate(() => document.activeElement?.id === 'dlgX')) note('Regel', 'R-3.4 x hat beim Öffnen den Fokus (blauer Rahmen)', `${s} (${tag})`);
    if (!(await p.evaluate(() => document.documentElement.classList.contains('locked')))) note('Regel', 'R-1.4 Seite hinter dem Fenster nicht gesperrt', `${s} (${tag})`);
    await p.click('#dlgX'); await p.waitForTimeout(200);
    if (await p.locator('.pop').count()) { await p.locator('.pop button').first().click(); await p.waitForTimeout(200); }
  };
  await dialog(async () => { await p.click('#mainMore'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); }, 'Fenster Reiselogbuch einstellen', '#mainMore');
  await dialog(async () => { await p.click('#shareBtn'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); }, 'Fenster Vorschau', '#shareBtn');
  // auf den Kopf des Kastens tippen – bei großer Schrift läge in der Mitte womöglich der Maps-Link des Quartiers (seit 3.35.0)
  await dialog(() => p.locator('#pdays [data-day="2026-08-24"] .h').click(), 'Fenster Tag', '#pdays [data-day="2026-08-24"]');
  // Seit 3.13.2 (P-37/2): Folgetag – im Kopf ‚Quartier‘ stehen zwei Schaltflächen (‚Quartier wie Vortag‘, ‚keinen Google-Maps Link‘).
  await dialog(() => p.locator('#pdays [data-day="2026-08-27"] .h').click(), 'Fenster Folgetag', '#pdays [data-day="2026-08-27"]');
  await dialog(async () => { await p.locator('#fazit').scrollIntoViewIfNeeded(); await p.click('#fazit'); }, 'Fenster Fazit', '#fazit');
  // seit 3.59.0 (RLB-126, R-7.10): ‚Reiselogbuch löschen‘ fragt nicht mehr, danach die Startliste – gemessen werden ‚Zuletzt gelöscht‘ (Liste, Vorschau) und die
  // Sprechblase ‚Endgültig löschen‘; danach der Speicher wie vorher und neu geladen (Startliste) – Wiederherstellen schriebe ‚geändert am …‘ in die Kachel,
  // und der Gerätevergleich (R-1.1) mit der iPad-Liste vom Start stimmte nicht mehr
  const vorher = await p.evaluate(() => localStorage.getItem('reiselogbuch.v1'));
  await p.click('#mainMore'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'löschen' }).click(); await p.waitForTimeout(400); await navFertig(p);
  await p.click('#side .ad-recentlydeleted-entry'); await p.waitForTimeout(400); await navFertig(p); await M('Zuletzt gelöscht');
  await p.click('#side .side-row[data-id]'); await p.waitForTimeout(400); await navFertig(p); await M('Zuletzt gelöscht Vorschau');
  await p.click('#back'); await p.waitForTimeout(400); await navFertig(p);
  await longPress('#side .side-row[data-id]'); await p.locator('.menu .mi', { hasText: 'Endgültig löschen' }).click(); await p.waitForTimeout(250);
  await M('Sprechblase Endgültig löschen'); await p.locator('.pop button', { hasText: 'Abbrechen' }).click(); await p.waitForTimeout(150);
  await p.evaluate(v => localStorage.setItem('reiselogbuch.v1', v), vorher); await p.reload(); await p.waitForTimeout(400); await navFertig(p);
  await M('Startliste');
  // Abfrage beim Laden eines Backups (RLB-3), auch iPhone quer: muss ganz auf den Bildschirm passen (R-4.5)
  await p.evaluate(() => db.trips.forEach(t => { t.changedAt = Date.now(); t.changedOn = 'iPhone'; }));   // mit Vergleich ‚neuer/älter‘ wie im Alltag
  await p.click('#sideMore'); await p.waitForTimeout(150);
  const [chooser] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
  await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ settings: {}, trips, savedAt: Date.now(), savedOn: 'iPad' })) });
  await p.waitForTimeout(300); await M('Abfrage Backup laden');
  await p.locator('.pop button', { hasText: 'Abbrechen' }).click(); await p.waitForTimeout(150);
  await hig.barStill(p, `Startliste (${tag})`);
  await hig.shape(p, '#side', 'Seitenleiste / Startliste', `iPhone ${w > h ? 'quer' : 'hoch'}`, ['#sideHide']);
  try {
    await p.click('#sideMore', { timeout: 3000 }); await p.waitForTimeout(150); await stays('#sideMore', 'Menü Startliste'); await M('Menü Startliste'); await away();
    await dialog(() => p.click('#newTrip', { timeout: 3000 }), 'Fenster Neues Reiselogbuch', '#newTrip');
  } catch (e) { note('Ablauf', 'Startliste nicht bedienbar (Mehr/plus fehlen)', tag); }
  // R-9.4 (seit 3.11.2 auch am iPhone): Ergebnisfenster und Abgleichbericht, links und ganz nach rechts gewischt
  await p.click('#sideMore'); await p.waitForTimeout(150);
  const [ch2] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
  await ch2.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ settings: {}, savedAt: Date.now(), savedOn: 'iPad',
    trips: [...trips.map(t => ({ ...t, days: { ...t.days, '2026-08-24': { program: 'Geändert am iPad', weather: '🌤' } }, metaAt: {}, dayAt: { '2026-08-24': { program: Date.now() + 9e5, weather: Date.now() + 9e5 } }, changedAt: Date.now() + 9e5, changedOn: 'iPad' })),
      { id: 'hig-neu', title: 'Kreta', participants: 'A', start: '2027-05-01', end: '2027-05-03', transport: ['pkw'], days: { '2027-05-01': { program: 'Anreise' } }, changedAt: Date.now() + 9e5, changedOn: 'iPad' }] })) });
  await p.waitForTimeout(300); await p.locator('.pop button', { hasText: 'Abgleichen' }).click(); await p.waitForTimeout(400);
  await M('Abgleichen Ergebnis');
  await p.click('#msg [data-act]'); await p.waitForTimeout(400); await M('Abgleichbericht');
  await p.evaluate(() => { const b = document.querySelector('#dlg .dlg-body'); b.scrollLeft = b.scrollWidth; }); await p.waitForTimeout(200); await M('Abgleichbericht rechts');
  await p.click('#dlgX'); await p.waitForTimeout(250);
  } catch (e) { note('Ablauf', `bricht ab: ${e.message.split('\n')[0]}`, tag); }
  for (const e of errors) note('Skriptfehler', e, tag);
  await p.close();
}
await browser.close();

// Gegenprobe (AppDesign/tests/pruefe.mjs): mit PRUEF_GEGENPROBE=1 muss die Prüfung rot werden.
if (process.env.PRUEF_GEGENPROBE === '1') note('Gegenprobe', 'absichtlich eingefügte Abweichung', 'Gegenprobe');
console.log(`Browser: ${process.env.PRUEF_BROWSER || 'chromium'} · Darstellung: ${darstellungen.join(', ')}`);
t.abdeckung();
process.exit(hig.report());
