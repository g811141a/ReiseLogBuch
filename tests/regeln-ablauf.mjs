// Ablauf-Prüfungen der allgemeinen Regeln (AppDesign/tests/ablauf.mjs): R-2.3 Suche, R-4.4 Fenster-Kopfzeile, R-5.2 Texteingabe,
// R-5.3 Fehlermeldungen, R-5.5 Eingabetaste (seit 3.17.0), R-6.4 Vorschau, seit 3.25.0 (AppDesign APD-28/APD-29) Suche nach oben (APD-28/F-3/F-4),
// Nach oben / Ans Ende im Rollbereich (APD-28/F-12) und Drucken der ganzen Liste (APD-28/F-16), seit 3.27.0 R-5.6 ⓧ in Feldern (AppDesign APD-63), seit 3.39.0 auch mehrzeilig (APD-81) – iPad und iPhone quer und hoch, Vorschau hell und dunkel. Aufruf im Repo-Ordner: node tests/regeln-ablauf.mjs
// Seit 3.69.1 (AppDesign 5.12.1, APD-135/B-3.3 Möglichkeit b, Nachweis-Tabelle arbeit/APD-135 0043 Baustein-Anteil Nachweis-Tabelle.md in AppDesign): die reinen
// Doppelungen der Bausteine laufen nur noch in iPad quer – iPhone hoch prüfen die Prüfseite von AppDesign (Teile felder, fenster) mit Gegenprobe;
// checkFieldErrors am Titel steht nur noch in ablauf-bedienung (APD-135/T-17 bis APD-135/T-22).
import * as pw from 'playwright';
import { readFileSync } from 'node:fs';
import { pruefung, textSeite, navFertig } from '../../AppDesign/fassung/5.19.3/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.19.3/tests/hig.mjs';
// Meldet Fehler mit Rückgabewert, Grundregeln nach den Schritten (seit 3.12.0, pruefe.mjs).
const t = pruefung('regeln-ablauf', pw, { hig: createCheck({ skipTargets: ['table.days .ln:not(.q) a', '.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const G = (p, name) => t.schritt(p, name, async () => {});   // Grundregeln im aktuellen Zustand
import { checkSearch, checkDialogHead, checkCapital, checkSpaces, checkPreview, checkEnterDone, checkSearchTop, checkFab, checkPrint, checkClear, checkSearchClearTouch, sucheAuf } from '../../AppDesign/fassung/5.19.3/tests/ablauf.mjs';
const days = {}; for (let i = 0; i < 40; i++) { const d = new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10); days[d] = { weather: '☀️', program: i >= 30 && i < 34 ? 'Fahrt nach Sydney' : 'Programm ' + i, comment: '😉 ok ' + 'sehr schöner Tag mit viel Sonne '.repeat(i % 3 + 1), food: '😋 Restaurant Zum Hafen – Fisch', quarter: 'Hotel Bellevue am Meer', place: 'Hafenviertel' }; }
const trips = [{ id: 'a', title: 'Australien', participants: 'G & A', start: '2026-08-24', end: '2026-11-11', transport: ['flug'], foodColumn: true, moodColumn: true, quarterColumn: true, days }];
const b = await t.browser(); const errs = { push: (...m) => m.forEach(x => t.fehler('', x)) };
for (const [w, h, scheme, dev] of [[1180, 820, 'light', 'iPad quer'], [393, 852, 'light', 'iPhone hoch'], [1180, 820, 'dark', 'iPad quer dunkel'], [393, 852, 'dark', 'iPhone hoch dunkel'],
  [820, 1180, 'light', 'iPad hoch'], [852, 393, 'light', 'iPhone quer']]) {   // seit 3.11.7 auch iPad hoch und iPhone quer (R-6.4 Vorschau seitlich wischen, APD-28/F-4)
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true, isMobile: w < 700, colorScheme: scheme });
  p.on('pageerror', e => errs.push(`${dev}: Skriptfehler ${e.message}`));
  await textSeite(p);   // seit 3.50.0: Gegenproben (AppDesign APD-40/B-5, C-5, C-6)
  // seit 3.55.0: PRUEF_V=alt – Gegenprobe APD-124/B-11 mit ui.js der Fassung 4.56.0 (als 4.57.0 gemeldet): checkClear muss rot werden. Die Route trifft
  // nur eine App, die fassung/4.57.0 lädt; seit 3.60.0 (AppDesign 5.0.0, Namensraum AD, APD-145) ohne den Nachbau der Aufzählung aus 4.57.0.
  if (process.env.PRUEF_V === 'alt') await p.route(/fassung\/4\.57\.0\/ui\.js$/, r => r.fulfill({ contentType: 'text/javascript',
    body: readFileSync(new URL('../../AppDesign/fassung/4.56.0/ui.js', import.meta.url), 'utf8').replace(/AD_VERSION = '4\.56\.0'/, "AD_VERSION = '4.57.0'") }));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300);
  if (!await p.locator('#mainMore').count() || await p.evaluate(() => side.classList.contains('over'))) { await p.locator('.irow, .side-row', { hasText: 'Australien' }).first().click(); await p.waitForTimeout(300); await navFertig(p); }
  const where = dev; t.ort = dev;   // iPad hoch: die Seitenleiste lag beim Start über dem Inhalt – deshalb oben das Reiselogbuch antippen
  errs.push(...await checkPreview(p, { where, open: async () => { await p.click('#shareBtn'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); } }));
  // P-32/4 (seit 3.11.6): Spalten der Ausgabe mit festen Anteilen 28 : 28 : 22 : 22 – unabhängig von der Textmenge; Tag so schmal wie das Datum.
  await p.click('#shareBtn'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); await p.waitForTimeout(400);
  const cw = await p.evaluate(() => [...document.querySelectorAll('#dlg .ad-quicklook table.grid')][0].querySelectorAll('thead th').length && [...[...document.querySelectorAll('#dlg .ad-quicklook table.grid')][0].querySelectorAll('thead th')].map(th => th.getBoundingClientRect().width));
  const txt = cw.slice(1), sum = txt.reduce((a, x) => a + x, 0), want = [28, 28, 22, 22];
  if (txt.length === 4 && txt.some((x, i) => Math.abs(x / sum * 100 - want[i]) > 1.5)) errs.push(`${where}: P-32/4 Spalten der Vorschau nicht 28 : 28 : 22 : 22 (${txt.map(x => Math.round(x / sum * 100)).join(' : ')})`);
  if (await p.evaluate(() => /Gesamtkosten/.test(document.getElementById('dlg').textContent))) errs.push(`${where}: Vorschau nennt noch ‚Gesamtkosten‘ statt ‚Gesamtausgaben‘`);
  await G(p, 'Vorschau offen');
  await p.evaluate(() => AD.dlg.close()); await p.waitForTimeout(200);
  if (await p.evaluate(() => /Gesamtkosten/.test(document.getElementById('app').textContent) || !/Gesamtausgaben/.test(document.getElementById('app').textContent))) errs.push(`${where}: App nennt nicht ‚Gesamtausgaben‘`);
  if (scheme === 'dark' || /iPad hoch|iPhone quer/.test(dev)) {
    // AppDesign APD-81/C10–C12 (seit 3.39.0): ⓧ im mehrzeiligen Feld auch dunkel, iPad hoch und iPhone quer (Sprechblase ganz zu sehen)
    errs.push(...await checkClear(p, { where, open: () => p.evaluate(() => openDayDialog(db.trips[0], '2026-08-26')), fields: [{ sel: '#fProgram' }] }));
    await G(p, 'nach dem ⓧ im Verlauf');
    await p.evaluate(() => AD.dlg.open && AD.dlg.close()); await p.waitForTimeout(200);
  }
  if (scheme === 'light' && !/iPad hoch|iPhone quer/.test(dev)) {   // iPad hoch und iPhone quer: nur Vorschau und Spalten
    errs.push(...await checkSearch(p, { where, term: 'Sydney', item: w < 700 ? '#pdays [data-day]' : 'table.days tbody [data-day]' }));
    await G(p, 'nach der Suche');
    // APD-29 (seit 3.25.0): Lupe und ⓧ rollen den Inhalt ganz nach oben; APD-28: Kapsel und Drucken mit dem Rollbereich
    errs.push(...await checkSearchTop(p, { where, term: 'Sydney' }));
    await G(p, 'nach Suche nach oben');
    // seit 3.76.2 (P-154/5): ⓧ des Suchfelds mit dem Finger, auch wenn Safari das Loslassen nicht meldet; am iPad auch in der Seitenleiste
    await sucheAuf(p, '#mainMore'); errs.push(...await checkSearchClearTouch(p, { input: '#search', clear: '#sclear', text: 'Sydney', where: `${where}, Suche` })); await p.click('#sclose'); await p.waitForTimeout(300);
    if (await p.locator('#sideMore').isVisible()) { await sucheAuf(p, '#sideMore'); errs.push(...await checkSearchClearTouch(p, { input: '#lsearch', clear: '#lsclear', text: 'Sydney', where: `${where}, Suche in der Seitenleiste` })); await p.click('#lsclose'); await p.waitForTimeout(300); }
    await G(p, 'nach dem ⓧ des Suchfelds');
    errs.push(...await checkFab(p, { where }));
    errs.push(...await checkPrint(p, { where, orientation: 'landscape', print: async () => { await p.click('#shareBtn'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'PDF' }).first().click(); } }));
    // seit 3.58.4 (P-123/F-2): das Ergebnis steht im Hinweisfenster (#msg) – mit x schließen
    await p.click('#msg[open] [data-x]').catch(() => {}); await p.evaluate(() => AD.dlg.open && AD.dlg.close()); await p.waitForTimeout(200);
    const iPq = w >= 700;   // APD-135/B-3.3: die Fälle mit ‚if (iPq)‘ prüft in iPhone hoch die Prüfseite von AppDesign mit Gegenprobe
    const settings = async () => { await p.click('#mainMore'); await p.waitForTimeout(150); await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); };
    // iPhone hoch: abgedeckt durch Prüfseite fenster APD-135/Q-6, Gegenprobe pruefseite:haekchenGrau (APD-135/B-3.3, APD-135/T-18)
    if (iPq) errs.push(...await checkDialogHead(p, { where, open: settings, change: () => p.locator('#fTitle').fill('Australien 2') }));
    // checkFieldErrors am Titel: abgedeckt durch ablauf-bedienung (dasselbe Fenster und Feld, Gegenprobe bedienung:beschreibung) und Prüfseite felder
    // APD-135/F-4, Gegenprobe pruefseite:ohneInvalid (APD-135/B-3.3, APD-135/T-17)
    // R-5.5 (seit 3.17.0, RLB-87 / AppDesign APD-14): Eingabetaste schließt die Tastatur in einzeiligen Feldern, das Fenster bleibt offen.
    // iPhone hoch: abgedeckt durch Prüfseite felder APD-135/F-8, Gegenprobe pruefseite:enterBleibt (APD-135/B-3.3, APD-135/T-19)
    if (iPq) errs.push(...await checkEnterDone(p, { where, open: settings, fields: [{ sel: '#fTitle', text: ' X' }, { sel: '#fPeople', text: ' Y' }] }));
    // R-5.6 (seit 3.27.0, AppDesign APD-63 C3): ⓧ in einzeiligen Feldern – Titel (Pflichtfeld) und Teilnehmer
    // iPhone hoch: abgedeckt durch Prüfseite felder APD-135/F-2, Gegenprobe pruefseite:keinX (APD-135/B-3.3, APD-135/T-20)
    if (iPq) {
      errs.push(...await checkClear(p, { where, open: settings, fields: [{ sel: '#fTitle', warn: true }, { sel: '#fPeople' }], ohne: ['#fStart', '#fEnd'] }));   // APD-81/C14: Datum ohne ⓧ
      await G(p, 'nach dem ⓧ im Fenster Reiselogbuch einstellen');
    }
    await p.evaluate(() => AD.dlg.open && AD.dlg.close()); await p.waitForTimeout(200);
    // R-10.1 (RLB-83): gleiche Sache, gleiche Bezeichnung – die Feldnamen im Abgleichbericht heißen wie im Fenster ‚Reiselogbuch einstellen‘.
    await settings(); await p.waitForTimeout(300);
    for (const [k, l] of await p.evaluate(() => { const shown = [...AD.dlg.querySelectorAll('.step > label')].map(x => x.textContent.trim());
      return ['title', 'participants', 'transport'].map(k => [k, sync.config.labels[k]]).filter(([, l]) => !shown.includes(l)); }))
      errs.push(`${where}: R-10.1 Abgleichbericht nennt das Feld ${k} ‚${l}‘ – im Fenster heißt es anders`);
    await p.evaluate(() => AD.dlg.close()); await p.waitForTimeout(200);
    // P-32/1 (seit 3.11.6): Werte im Abgleichbericht wie in der App – Reisemittel mit Namen, nicht als Kürzel (R-10.1).
    await p.locator(w < 700 ? '#back' : '#sideMore').first().click(); await p.waitForTimeout(250); await navFertig(p);
    if (w < 700) { await p.click('#sideMore'); await p.waitForTimeout(150); }
    const later = Date.now() + 9e5, remote = trips.map(x => ({ ...x, transport: ['flug', 'pkw'], metaAt: { transport: later }, changedAt: later, changedOn: 'iPad' }));
    const [ch] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
    await ch.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ settings: {}, trips: remote, savedAt: later, savedOn: 'iPad' })) });
    await p.waitForTimeout(300); await p.locator('.pop button', { hasText: 'Abgleichen' }).click(); await p.waitForTimeout(400);
    await p.click('#msg [data-act]'); await p.waitForTimeout(400);
    const row = await p.evaluate(() => [...document.querySelectorAll('#dlg .sync-report tr')].map(r => [...r.cells].map(c => c.textContent.trim())).find(c => c.includes('Reisemittel')));
    await G(p, 'Abgleichbericht');
    if (!row) errs.push(`${where}: P-32/1 Abgleichbericht ohne Zeile ‚Reisemittel‘`);
    else if (!row.some(c => c.includes('✈️ Flugzeug')) || row.some(c => /\bflug\b|\bpkw\b/.test(c))) errs.push(`${where}: R-10.1 Abgleichbericht zeigt Reisemittel nicht wie in der App: ${row.join(' · ')}`);
    await p.evaluate(() => AD.dlg.close()); await p.waitForTimeout(200);
    if (w < 700 && await p.locator('.irow', { hasText: 'Australien' }).count()) { await p.locator('.irow', { hasText: 'Australien' }).click(); await p.waitForTimeout(300); await navFertig(p); }
    if (w >= 700) { await p.locator('.side-row', { hasText: 'Australien' }).click(); await p.waitForTimeout(300); await navFertig(p); }
    // APD-135/B-3.3: die Fälle bis ‚nach dem ⓧ im Fazit‘ nur in iPad quer – iPhone hoch abgedeckt durch die Prüfseite, Teil felder (je Aufruf genannt)
    if (iPq) {
      // iPhone hoch: abgedeckt durch Prüfseite felder APD-135/F-5, Gegenprobe pruefseite:kleinAmAnfang (APD-135/B-3.3, APD-135/T-21)
      errs.push(...await checkCapital(p, { where, open: () => p.evaluate(() => openDayDialog(db.trips[0], '2026-08-25')), field: '#fProgram' }));
      // iPhone hoch: abgedeckt durch Prüfseite felder APD-135/F-6, Gegenprobe pruefseite:doppelLeer; das Suchfeld bleibt hier in iPad quer (APD-135/B-3.3, APD-135/T-22)
      errs.push(...await checkSpaces(p, { where, open: () => p.evaluate(() => openDayDialog(db.trips[0], '2026-08-25')), field: '#fProgram',
        search: '#search', openSearch: async () => {
          if (!await p.locator('#mainMore').count()) { await p.locator('.irow, .side-row', { hasText: 'Australien' }).first().click(); await p.waitForTimeout(300); await navFertig(p); }
          if (!await p.locator('#search').isVisible()) await sucheAuf(p); } }));
      // iPhone hoch: abgedeckt durch Prüfseite felder APD-135/F-8, Gegenprobe pruefseite:enterBleibt (APD-135/B-3.3, APD-135/T-19)
      errs.push(...await checkEnterDone(p, { where, open: () => p.evaluate(() => openDayDialog(db.trips[0], '2026-08-25')),
        fields: [{ sel: '#fQuarter', text: ' X' }, { sel: '#fPlace', text: ' Y' }], multi: '#fProgram' }));
      // iPhone hoch (auch die beiden ⓧ-Fälle danach): abgedeckt durch Prüfseite felder APD-135/F-2, Gegenprobe pruefseite:keinX (APD-135/B-3.3, APD-135/T-20)
      errs.push(...await checkClear(p, { where, open: () => p.evaluate(() => openDayDialog(db.trips[0], '2026-08-25')), fields: [{ sel: '#fQuarter' }, { sel: '#fPlace' }] }));
      await G(p, 'nach dem ⓧ im Fenster Tag');
      // R-5.6 (seit 3.39.0, AppDesign APD-81/C16): ⓧ auch in den mehrzeiligen Feldern – Verlauf (Programm), ‚Wie war was?‘, Essen und Trinken, Fazit
      errs.push(...await checkClear(p, { where, open: () => p.evaluate(() => { AD.dlg.open && AD.dlg.close(); openDayDialog(db.trips[0], '2026-08-26'); }),
        fields: [{ sel: '#fProgram' }, { sel: '#fComment' }, { sel: '#fFoodText' }] }));
      await G(p, 'nach dem ⓧ in den mehrzeiligen Feldern');
      errs.push(...await checkClear(p, { where, open: () => p.evaluate(() => { AD.dlg.open && AD.dlg.close(); openFazitDialog(db.trips[0]); }), fields: [{ sel: '#fFazit' }] }));
      await G(p, 'nach dem ⓧ im Fazit');
    }
    // E1: Gesamtausgaben – Eingabetaste schließt die Tastatur, Betrag wird formatiert und gespeichert.
    if (await p.evaluate(() => AD.dlg.open)) { await p.evaluate(() => AD.dlg.close()); await p.waitForTimeout(200); }
    if (w < 700 && await p.evaluate(() => AD.splitview.topColumn === 'primary')) { await p.locator('.irow, .side-row', { hasText: 'Australien' }).first().click(); await p.waitForTimeout(300); await navFertig(p); }
    await p.locator('#kosten').scrollIntoViewIfNeeded(); await p.locator('#kosten').fill('');
    errs.push(...await checkEnterDone(p, { where, fields: [{ sel: '#kosten', text: '4850' }] }));
    const betrag = await p.evaluate(() => ({ v: document.getElementById('kosten').value, k: db.trips[0].kosten }));
    if (betrag.v !== '4.850,00' || betrag.k !== 4850) errs.push(`${where}: R-5.5 Gesamtausgaben nach der Eingabetaste ‚${betrag.v}‘ (${betrag.k}) statt ‚4.850,00‘`);
    // APD-63/X-5: rechtsbündig – iPhone hoch: abgedeckt durch Prüfseite felder APD-135/F-2, Gegenprobe pruefseite:keinX (APD-135/B-3.3, APD-135/T-20)
    if (iPq) errs.push(...await checkClear(p, { where, fields: [{ sel: '#kosten', text: '12' }] }));
    // R-7.3 Liste steht still: seit 3.21.2 in tests/ablauf-liste-still.mjs (mit Lücke, Tastatur wie Safari, ‹ ›).
    await G(p, 'nach dem Fenster Tag');
  }
  await p.close();
}
await t.ende(b);
