// Reiselogbuch-Test: ablauf-fehlersuche (Sitzung AppDesign 0069) – Nachstellungen der bei der Fehlersuche in AppDesign 5.24.0 / Reiselogbuch 3.81.0 gefundenen Fehler.
// 0069/F-1 Text geschrieben, dann Häkchen bzw. ‚keinen Google-Maps Link‘ mit Zeiger bei geschlossener Tastatur (iPad mit angeschlossener Tastatur): der erste Tipp wirkt.
// 0069/F-2 ⓧ in einem langen Text, der Inhalt rückt nach: der Klick derselben Berührung löst nichts anderes aus (↺ der Smiley-Leiste, Häkchen), kurz und lang getippt.
// 0069/F-3 App in den Hintergrund, bevor 10 s um sind: das Geschriebene ist gespeichert (Tag, Fazit); ‚Änderungen verwerfen‘ stellt danach den Stand beim Öffnen wieder her.
// 0069/F-4 Tag öffnen, ohne etwas zu ändern: nichts wird gespeichert, keine Meldung – auch bei ‚Quartier wie Vortag‘ am ersten Tag (Beginn nach hinten gerückt) und bei Wetter in anderer Schreibweise.
// 0069/F-5 Abgleich: drüben ‚Quartier wie Vortag‘, hier danach ein anderes Quartier – das neuere Quartier gilt, auf beiden Geräten.
// 0069/F-6 Abgleich: drüben gelöscht, hier vorher geändert – in ‚Zuletzt gelöscht‘ steht der ganze Inhalt samt den Änderungen von hier.
// 0069/F-7 Abgleich: hier geändert und gelöscht, drüben danach geändert – der Eintrag bleibt mit den Änderungen beider Geräte; hier entsperrt und gelöscht, drüben noch gesperrt: gelöscht.
// Viele Reihenfolgen: ablauf-abgleich-gewuerfelt.
// 0069/F-8 Backup mit einem Reiselogbuch ohne brauchbares Datum: nach dem Laden und nach einem Neustart sind alle Reiselogbücher da (vorher blieb die App bei jedem Start leer).
// 0069/F-9 große Schrift (AX2): ⓧ im Textfeld und in beiden Suchen wirkt mit dem Finger, Rückgängig ebenso (seit 5.20.0 Skriptfehler beim Aufsetzen).
// 0069/F-10 Betragsfeld: Cursor gleich hinter bzw. vor dem Tausenderpunkt, Rücktaste bzw. Entfernen löscht die Ziffer daneben.
// Aufruf im Repo-Ordner: node tests/ablauf-fehlersuche.mjs · nur ein Fund: PRUEF_FUND=F-1
import * as pw from 'playwright';
import { pruefung, navFertig, warteBis } from '../../AppDesign/fassung/5.25.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.25.0/tests/hig.mjs';
import { textGroesseSetzen } from '../../AppDesign/fassung/5.25.0/tests/ablauf.mjs';
const t = pruefung('ablauf-fehlersuche', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const APP = new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href, KEY = 'reiselogbuch.v1';
const nur = process.env.PRUEF_FUND, fund = async (nr, fn) => { if (!nur || nur === nr) await fn(); };
const REISE = { id: 'a', title: 'Donau', participants: 'Anna', start: '2026-02-01', end: '2026-02-06', transport: ['pkw'], foodColumn: true, moodColumn: false, quarterColumn: false, kmColumn: false, days: {} };
const b = await t.browser();
const lade = async (ansicht, trips, { settings = {}, ...opts } = {}) => {
  const p = await t.seite(b, ansicht, { theme: 'light', ...opts });
  await p.goto(APP);
  await p.evaluate(([k, d]) => { localStorage.clear(); localStorage.setItem(k, JSON.stringify(d)); }, [KEY, { settings: { lastBackup: Date.now(), ...settings }, trips }]);
  await p.reload(); await p.waitForTimeout(400); await navFertig(p);
  return p;
};
const ruhig = async p => { await navFertig(p); await warteBis(p, () => !document.getAnimations().some(a => a.playState === 'running'), { max: 3000 }); await p.waitForTimeout(80); };
const daten = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
const tag = async (p, d, id = 'a') => { await p.evaluate(([id, d]) => { showTrip(id); openDayDialog(db.trips.find(x => x.id === id), d); }, [id, d]); await ruhig(p); };

await fund('F-1', async () => {
  for (const [was, ziel] of [['Häkchen', '#dlgOk'], ['‚keinen Google-Maps Link‘', 'label:has(#noLink)']]) {
    const p = await lade('iPad hoch', [REISE]);
    // Safari nimmt dem Feld beim Klick auf eine Schaltfläche den Fokus (gemessen, safari.mjs APD-27 2); die Prüfumgebung lässt ihn dort
    await p.evaluate(() => document.addEventListener('mousedown', e => { if (e.target.closest?.('button')) document.activeElement?.blur(); }, true));
    await tag(p, '2026-02-02');
    await p.click('#fFoodText'); await p.waitForTimeout(800);
    await p.keyboard.insertText('Gasthof Post\nCafé am Markt\nEisdiele\nBrauhaus'); await ruhig(p);
    const r = await p.locator(ziel).boundingBox();
    await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(120); await p.mouse.up(); await ruhig(p);
    if (ziel === '#dlgOk') t.ist(`0069/F-1 ${was} nach dem Schreiben: das Fenster schließt beim ersten Tipp`, await p.evaluate(() => AD.dlg.open), false, 'R-4.4');
    else t.ist(`0069/F-1 ${was} nach dem Schreiben: der erste Tipp wirkt`, await p.inputValue('#fFoodText'), 'Gasthof Post\nCafé am Markt\nEisdiele\n⊘ Brauhaus', 'R-4.4');
    if (await p.evaluate(() => AD.dlg.open)) t.ist('0069/F-1 danach steht das Fenster in der Mitte', await p.evaluate(() => { const r = AD.dlg.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2) < 3 || document.activeElement.matches('textarea'); }), true, 'R-4.6');
    await t.schritt(p, was, async () => {});
    await p.close();
  }
});
await fund('F-2', async () => {
  // Berührung mit echter Dauer: Zeiger-Ereignisse auf dem Ziel, danach die Maus-Ereignisse an derselben Stelle – dort, wo jetzt etwas liegt (so schickt sie der Browser)
  const finger = (p, sel, ms) => p.evaluate(async ([s, ms]) => {
    const k = document.querySelector(s), r = k.getBoundingClientRect(), o = { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true, cancelable: true, composed: true };
    const z = { ...o, pointerId: 71, pointerType: 'touch', isPrimary: true };
    k.dispatchEvent(new PointerEvent('pointerdown', { ...z, buttons: 1 })); await new Promise(f => setTimeout(f, ms)); k.dispatchEvent(new PointerEvent('pointerup', z));
    const e = document.elementFromPoint(o.clientX, o.clientY); for (const typ of ['mousedown', 'mouseup', 'click']) e.dispatchEvent(new MouseEvent(typ, o));
    return e === k || k.contains(e);
  }, [sel, ms]);
  const lang = Array.from({ length: 24 }, (_, i) => `Zeile ${i + 1} am Fluss entlang`).join('\n');
  for (const [ansicht, ms] of [['iPhone hoch', 120], ['iPhone hoch', 420], ['iPhone quer', 120], ['iPad quer', 120]]) {
    const p = await lade(ansicht, [{ ...REISE, fazit: lang }]);
    await p.evaluate(() => { showTrip('a'); openFazitDialog(db.trips[0]); }); await ruhig(p);
    await p.evaluate(() => { const c = document.querySelector('.dlg-body'); c.scrollTop = 0; document.querySelector('#fFazit').focus({ preventScroll: true }); }); await p.waitForTimeout(900);
    // jede Lage des Inhalts, in der ⓧ zu sehen ist: ↺ bzw. eine andere Schaltfläche kommt danach irgendwo unter den Finger
    let daneben = 0;
    for (let y = 0; y <= 140; y += 14) {
      await p.evaluate(([y, v]) => { const f = document.querySelector('#fFazit'); f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); f.focus({ preventScroll: true }); document.querySelector('.dlg-body').scrollTop = y; }, [y, lang]);
      await p.waitForTimeout(80);
      const da = await p.evaluate(() => { const x = document.querySelector('.ad-field-clear'), r = x?.getBoundingClientRect(); return !!r && x.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); });
      if (!da) continue;
      if (!await finger(p, '.ad-field-clear', ms)) daneben++;
      await p.waitForTimeout(150);
      const st = await p.evaluate(() => ({ text: document.querySelector('#fFazit')?.value, offen: AD.dlg.open, blase: document.querySelector('.pop')?.innerText || '' }));
      if (!t.ist(`0069/F-2 ⓧ (${ms} ms, Inhalt um ${y} px gerollt): nur der Text ist weg`, st, { text: '', offen: true, blase: '' }, 'R-5.6')) break;
      await p.waitForTimeout(750);
    }
    t.wahr(`0069/F-2 (${ms} ms): in keiner Lage lag danach etwas anderes unter dem Finger, die Prüfung sagt nichts aus`, daneben > 0 || ansicht === 'iPad quer');
    await p.close();
  }
});
await fund('F-3', async () => {
  const hintergrund = p => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  const p = await lade('iPhone hoch', [{ ...REISE, fazit: 'Schön', days: { '2026-02-02': { program: 'Alt' } } }]);
  await tag(p, '2026-02-02');
  await p.fill('#fProgram', 'Neu geschrieben'); await hintergrund(p);
  t.ist('0069/F-3 Tag: gespeichert, sobald die App in den Hintergrund geht', (await daten(p)).trips[0].days['2026-02-02'].program, 'Neu geschrieben', 'R-5.10');
  await p.click('#dlgX'); await ruhig(p); await p.locator('.pop button', { hasText: 'verwerfen' }).click(); await ruhig(p);
  const d = (await daten(p)).trips[0];
  t.ist('0069/F-3 Tag: ‚Änderungen verwerfen‘ stellt den Stand beim Öffnen wieder her', [d.days['2026-02-02'].program, d.dayAt?.['2026-02-02']], ['Alt', undefined], 'R-5.10');
  await p.evaluate(() => openFazitDialog(db.trips[0])); await ruhig(p);
  await p.fill('#fFazit', 'Sehr schön'); await hintergrund(p);
  t.ist('0069/F-3 Fazit: gespeichert, sobald die App in den Hintergrund geht', (await daten(p)).trips[0].fazit, 'Sehr schön', 'R-5.10');
  await p.click('#dlgOk'); await ruhig(p);
  await p.evaluate(() => { db.trips[0].fazit = 'von anderswo'; }); await hintergrund(p);
  t.ist('0069/F-3 nach dem Schließen speichert der alte Hörer nichts mehr', [(await daten(p)).trips[0].fazit, await p.evaluate(() => db.trips[0].fazit)], ['Sehr schön', 'von anderswo'], 'R-5.10');
  await p.close();
});

await fund('F-4', async () => {
  // Uhr der Prüfung: das automatische Speichern kommt nach 10 s
  const tage = { '2026-02-01': { program: 'Anreise', quarter: 'Hotel Seeblick', place: 'Lindau' }, '2026-02-02': { program: 'Wandern', sameQuarter: true }, '2026-02-03': { program: 'Kurz' }, '2026-02-04': { weather: '\u{1F324}\uFE0F', program: 'Sonne' } };
  const p = await lade('iPad quer', [{ ...REISE, start: '2026-02-02', quarterColumn: true, days: tage }]);
  const vorher = await daten(p);
  for (const [d, was] of [['2026-02-02', 'erster Tag mit ‚Quartier wie Vortag‘'], ['2026-02-03', 'Tag mit nur einem Feld (z. B. umgewandeltes Tagebuch)'], ['2026-02-04', 'Wetter mit Darstellungszeichen']]) {
    await p.clock.install(); await tag(p, d); await p.clock.runFor(11000);
    t.ist(`0069/F-4 ${was}: ohne Änderung keine Meldung ‚Automatisch gespeichert‘`, await p.evaluate(() => document.querySelector('#dlgSub').textContent), '', 'R-5.10');
    await p.evaluate(() => document.querySelector('#dlgOk').click()); await p.clock.runFor(1500); await p.clock.resume(); await ruhig(p);
    t.ist(`0069/F-4 ${was}: ohne Änderung bleibt der Tag, wie er war`, (await daten(p)).trips[0].days[d], vorher.trips[0].days[d], 'R-5.10');
  }
  // mit Änderung bleibt das, was die Maske nicht zeigt
  await tag(p, '2026-02-02'); await p.fill('#fProgram', 'Wandern am See'); await p.click('#dlgOk'); await ruhig(p);
  await p.evaluate(() => { const x = db.trips[0]; x.start = '2026-02-01'; save(); render(); });
  t.ist('0069/F-4 Beginn wieder nach vorn: der Tag hat sein Quartier vom Vortag noch', await p.evaluate(() => [quarterOf(db.trips[0], '2026-02-02').name, db.trips[0].days['2026-02-02'].program]), ['Hotel Seeblick', 'Wandern am See'], 'R-5.10');
  await tag(p, '2026-02-04');
  t.ist('0069/F-4 Wetter mit Darstellungszeichen ist in der Maske gewählt', await p.evaluate(() => [...document.querySelectorAll('#wx [aria-pressed=true]')].map(b => b.dataset.w)), ['\u{1F324}'], 'R-5.10');
  await p.fill('#fProgram', 'Sonne und Wind'); await p.click('#dlgOk'); await ruhig(p);
  t.ist('0069/F-4 Wetter mit Darstellungszeichen bleibt nach einer Änderung', [...((await daten(p)).trips[0].days['2026-02-04'].weather || '')][0], '\u{1F324}', 'R-5.10');
  await t.schritt(p, 'nach dem Schließen', async () => {});
  await p.close();
});

// zwei Geräte über sync.merge, danach wie beim Laden (storage.replace) durch normalize
await fund('F-5', async () => {
  const p = await lade('iPad quer', []);
  const r = await p.evaluate(() => {
    const tag = (e, at) => ({ trips: [{ id: 'a', title: 'Donau', start: '2026-02-01', end: '2026-02-06', transport: ['pkw'], days: { '2026-02-01': { quarter: 'Hotel Seeblick' }, '2026-02-02': e }, dayAt: { '2026-02-02': at }, metaAt: {}, changedAt: Math.max(...Object.values(at)), changedOn: 'x' }] });
    const eins = () => normalize(structuredClone(tag({ sameQuarter: true }, { quarter: 2000, sameQuarter: 2000 }))), zwei = () => normalize(structuredClone(tag({ quarter: 'Gasthof Post' }, { quarter: 3000 })));
    const zeigt = d => { const x = normalize(structuredClone(d)).trips[0]; return quarterOf(x, '2026-02-02').name; };
    const a = sync.merge(eins(), zwei()).data, b = sync.merge(zwei(), eins()).data;
    const nochmal = sync.merge(normalize(structuredClone(a)), normalize(structuredClone(b))).data;
    const frueher = sync.merge(normalize(structuredClone(tag({ sameQuarter: true }, { quarter: 4000, sameQuarter: 4000 }))), zwei()).data;
    return [zeigt(a), zeigt(b), zeigt(nochmal), zeigt(frueher)];
  });
  t.ist('0069/F-5 das neuere Quartier gilt (hier, drüben, noch einmal abgeglichen; ‚wie Vortag‘ neuer: der Vortag)', r, ['Gasthof Post', 'Gasthof Post', 'Gasthof Post', 'Hotel Seeblick'], 'R-9.3');
  await p.close();
});

await fund('F-6', async () => {
  const p = await lade('iPad quer', []);
  const r = await p.evaluate(() => {
    const jetzt = Date.now(), alt = { id: 'a', title: 'Donau', start: '2026-02-01', end: '2026-02-06', transport: ['pkw'], days: { '2026-02-01': { program: 'Anreise' } }, dayAt: {}, metaAt: {}, changedAt: jetzt - 9000, changedOn: 'iPad' };
    const hier = structuredClone(alt); hier.days['2026-02-02'] = { program: 'Nur hier geschrieben' }; hier.dayAt['2026-02-02'] = { program: jetzt - 5000 }; hier.changedAt = jetzt - 5000;
    const iphone = () => normalize({ trips: [structuredClone(hier)] }), ipad = () => normalize({ trips: [], deleted: [{ id: 'a', at: jetzt - 1000, on: 'iPad' }], recentlyDeleted: [{ id: 'a', item: structuredClone(alt), at: jetzt - 1000, on: 'iPad' }] });
    const inhalt = d => [d.trips.length, d.recentlyDeleted.length, Object.values(d.recentlyDeleted[0]?.item.days || {}).map(e => e.program).join()];
    return [inhalt(sync.merge(iphone(), ipad()).data), inhalt(sync.merge(ipad(), iphone()).data)];
  });
  t.ist('0069/F-6 in ‚Zuletzt gelöscht‘ steht auch, was nur auf dem anderen Gerät geschrieben war (beide Richtungen)', r, [[0, 1, 'Anreise,Nur hier geschrieben'], [0, 1, 'Anreise,Nur hier geschrieben']], 'R-7.10');
  await p.close();
});
await fund('F-7', async () => {
  const p = await lade('iPad quer', []);
  const r = await p.evaluate(() => {
    const jetzt = Date.now(), eintrag = (days, dayAt, changedAt, mehr = {}) => ({ id: 'a', title: 'Donau', start: '2026-02-01', end: '2026-02-06', transport: ['pkw'], days, dayAt, metaAt: {}, changedAt, changedOn: 'x', ...mehr });
    const geloescht = item => normalize({ trips: [], deleted: [{ id: 'a', at: jetzt - 3000, on: 'iPhone' }], recentlyDeleted: [{ id: 'a', item, at: jetzt - 3000, on: 'iPhone' }] });
    const iphone = () => geloescht(eintrag({ '2026-02-02': { program: 'Am iPhone' } }, { '2026-02-02': { program: jetzt - 5000 } }, jetzt - 5000));
    const ipad = () => normalize({ trips: [eintrag({ '2026-02-03': { program: 'Am iPad' } }, { '2026-02-03': { program: jetzt - 1000 } }, jetzt - 1000)] });
    const inhalt = d => [d.trips.map(x => Object.values(x.days).map(e => e.program).join()).join('|'), d.recentlyDeleted.length];
    const entsperrt = () => geloescht(eintrag({ '2026-02-02': { program: 'x' } }, {}, jetzt - 4000, { metaAt: { locked: jetzt - 4000 } })), gesperrt = () => normalize({ trips: [eintrag({ '2026-02-02': { program: 'x' } }, {}, jetzt - 9000, { locked: true, metaAt: { locked: jetzt - 9000 } })] });
    return [inhalt(sync.merge(iphone(), ipad()).data), inhalt(sync.merge(ipad(), iphone()).data), inhalt(sync.merge(entsperrt(), gesperrt()).data), inhalt(sync.merge(gesperrt(), entsperrt()).data)];
  });
  t.ist('0069/F-7 Änderungen beider Geräte bleiben; entsperrt und gelöscht bleibt gelöscht (je beide Richtungen)', r, [['Am iPhone,Am iPad', 0], ['Am iPhone,Am iPad', 0], ['', 1], ['', 1]], 'R-9.3');
  await p.close();
});
await fund('F-8', async () => {
  const kaputt = [{ id: 'q', title: 'Ohne Datum', participants: 'Anna', transport: ['pkw'], days: { '2026-06-03': { program: 'Da' }, '2026-06-05': { program: 'Dort' } } }, { id: 'r', title: 'Falsches Datum', participants: 'Anna', start: '1.7.2026', end: '3.7.2026', transport: ['pkw'], days: {} }];
  for (const wie of ['Abgleichen', 'Ersetzen']) {
    const p = await lade('iPad quer', [REISE]);
    const laden = async trips => { await p.click('#sideMore'); await p.waitForSelector('.menu .mi'); await ruhig(p);
      const [ch] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
      await ch.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ trips, savedAt: Date.now() })) }); await p.waitForSelector('.pop, #msg[open]'); await ruhig(p); };
    const titel = () => p.evaluate(() => [...document.querySelectorAll('#side .side-row[data-id]')].map(r => r.querySelector('b').textContent).sort());
    await laden([null, 'x']);
    t.ist(`0069/F-8 ${wie}: eine Datei mit unlesbaren Einträgen wird abgelehnt`, await p.evaluate(() => [AD.msg.open, !!document.querySelector('.pop')]), [true, false], 'R-9.2');
    await p.click('#msg [data-x]'); await ruhig(p);
    await laden(kaputt); await p.locator('.pop button', { hasText: wie }).click(); await ruhig(p); await p.waitForTimeout(200);
    const soll = [...(wie === 'Abgleichen' ? ['Donau'] : []), 'Falsches Datum', 'Ohne Datum'].sort();
    t.ist(`0069/F-8 ${wie}: alle Reiselogbücher stehen in der Liste`, await titel(), soll, 'R-9.2');
    await p.reload(); await p.waitForTimeout(400); await ruhig(p);
    t.ist(`0069/F-8 ${wie}: ebenso nach einem Neustart`, await titel(), soll, 'R-9.2');
    t.ist(`0069/F-8 ${wie}: der Zeitraum kommt aus den erfassten Tagen`, await p.evaluate(() => { const x = db.trips.find(y => y.id === 'q'); return [x.start, x.end]; }), ['2026-06-03', '2026-06-05'], 'R-9.2');
    await t.schritt(p, `${wie}, nach dem Neustart`, async () => {});
    await p.close();
  }
});
await fund('F-9', async () => {
  for (const ansicht of ['iPhone hoch', 'iPad quer']) {
    const p = await lade(ansicht, [{ ...REISE, fazit: 'Schön' }]);
    await textGroesseSetzen(p, 'ax2');
    await p.evaluate(() => { showTrip('a'); openFazitDialog(db.trips[0]); }); await ruhig(p);
    await p.tap('#fFazit'); await p.waitForTimeout(800);
    await p.tap('.ad-field-clear'); await p.waitForTimeout(200);
    t.ist('0069/F-9 ⓧ im Textfeld leert', await p.inputValue('#fFazit'), '', 'R-5.6');
    await p.waitForTimeout(500); await p.tap('.ad-field-clear.undo', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(200);
    t.ist('0069/F-9 Rückgängig holt den Text zurück', await p.inputValue('#fFazit'), 'Schön', 'R-5.6');
    await p.click('#dlgX'); await ruhig(p);
    await p.evaluate(() => tripSearch.present()); await ruhig(p); await p.fill('#search', 'Fluss'); await p.waitForTimeout(700);
    await p.tap('#sclear'); await p.waitForTimeout(200);
    t.ist('0069/F-9 ⓧ der Suche im Reiselogbuch leert', await p.inputValue('#search'), '', 'R-2.3');
    if (ansicht === 'iPhone hoch') await p.evaluate(() => AD.splitview.show('primary', null, { animated: false }));
    await p.evaluate(() => listSearch.present()); await ruhig(p); await p.fill('#lsearch', 'Donau'); await p.waitForTimeout(300);
    await p.tap('#lsclear'); await p.waitForTimeout(200);
    t.ist('0069/F-9 ⓧ der Suche in allen leert', await p.inputValue('#lsearch'), '', 'R-2.3');
    await p.close();
  }
});
await fund('F-10', async () => {
  const p = await lade('iPad quer', [{ ...REISE, kosten: 123456.78 }]);
  await p.click('#kosten'); await p.waitForTimeout(800);
  const taste = async (pos, k) => { await p.evaluate(x => document.querySelector('#kosten').setSelectionRange(x, x), pos); await p.keyboard.press(k); return p.evaluate(() => { const f = document.querySelector('#kosten'); return [f.value, f.selectionStart, db.trips[0].kosten]; }); };
  t.ist('0069/F-10 Rücktaste hinter dem Punkt (123.|456,78)', await taste(4, 'Backspace'), ['12.456,78', 2, 12456.78], 'R-5.1');
  t.ist('0069/F-10 Entfernen vor dem Punkt (12|.456,78)', await taste(2, 'Delete'), ['1.256,78', 3, 1256.78], 'R-5.1');
  await p.close();
});
// RLB-142 (seit 3.82.0): zwei Reisen im selben Zeitraum – der Titel lässt sich ändern, der Zeitraum wird weiter geprüft · Einzahl ‚1 Tag‘
await fund('RLB-142', async () => {
  const p = await lade('iPhone hoch', [REISE, { ...REISE, id: 'b', title: 'Rhein' }]);
  await p.evaluate(() => { showTrip('a'); openTripDialog(db.trips[0]); }); await ruhig(p);
  await p.fill('#fTitle', 'Donau neu'); await p.click('#dlgOk'); await ruhig(p);
  t.ist('RLB-142/T-1 Titel trotz Überschneidung geändert', [(await daten(p)).trips[0].title, await p.evaluate(() => AD.dlg.open)], ['Donau neu', false], 'R-5.3');
  await p.evaluate(() => openTripDialog(db.trips[0])); await ruhig(p);
  await p.fill('#fEnd', '2026-02-07'); await p.click('#dlgOk'); await ruhig(p);
  t.ist('RLB-142/T-2 geänderter Zeitraum: Überschneidung wird gemeldet', [await p.evaluate(() => AD.dlg.open), /überschneidet/.test(await p.textContent('#tripWarn'))], [true, true], 'R-5.3');
  t.ist('RLB-142/T-3 Fortschritt in der Einzahl', await p.evaluate(() => { const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
    const x = (a, b) => progressText({ start: plus(a), end: plus(b), days: {} }); return [x(1, 3), x(2, 3), x(-5, -5), x(-5, -4)]; }),
    ['Reise beginnt in 1 Tag · 0 erfasst', 'Reise beginnt in 2 Tagen · 0 erfasst', 'Reise beendet · 1 Tag · 0 erfasst', 'Reise beendet · 2 Tage · 0 erfasst'], 'R-10.1');
  await p.close();
});
await t.ende(b);
