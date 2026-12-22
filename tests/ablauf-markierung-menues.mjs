// Reiselogbuch-Test: ablauf-markierung-menues – blaue Markierung bleibt, solange Menü oder Fenster offen ist, und geht danach weg;
// Menü der Seitenleiste mit eingerücktem Strich und Zusatzinfos. Hell und dunkel, quer und hoch. Seit 3.40.0 (AppDesign APD-87, R-4.1):
// Mehr-Schaltfläche offen senkrecht und hervorgehoben (APD-87/E-1 bis APD-87/E-11, iPad, iPhone, ‚Bewegung reduzieren‘, Drehen mit offenem Menü).
// Aufruf im Repo-Ordner: node tests/ablauf-markierung-menues.mjs. Meldet Fehler (seit 3.12.0, pruefe.mjs).
// Seit 3.48.0 (AppDesign APD-85 Teil 4, Testfall-Liste AppDesign arbeit/APD-85 Teil 4 Testfall-Liste.md V-1 bis V-3): R-3.1 erkennt einen Schalter an
// [switch] bzw. role="switch" – im halb hereingeglittenen Fenster (98 %) kein Fund für #fPriceOn (V-1), ein Kästchen 30 × 30 ohne switch braucht 44
// (V-2), ein Schalter mit 26 px Höhe meldet ‚mind. 28‘ (V-3). Rot gegen 3.47.1: V-1, V-3.
// Seit 3.51.0 (AppDesign APD-38/T-16, R-4.13, Testfall-Liste AppDesign arbeit/APD-62 Bewegung Testfall-Liste.md APD-62/M-1 bis M-8, M-10, M-11):
// Menü, Untermenü ‚Darstellung‘, Kontextmenü einer Kachel und Sprechblase ‚Reiselogbuch löschen‘ wachsen aus ihrer Schaltfläche und schrumpfen dorthin
// zurück (iPad quer und hoch, hell und dunkel, Drehen beim Wachsen), iPhone hoch und quer, ‚Bewegung reduzieren‘ nur Überblenden. Dazu APD-38/T-37
// (R-3.9, APD-62/L-1, L-2, L-4, L-5, L-10): Menü aus Glas, schon beim Wachsen, mit ‚Transparenz reduzieren‘ deckend (nur Chromium bildet es nach).
// Seit 3.57.8 auf der Prüfseite (AppDesign APD-135/B-3.3, APD-135/Q-10): die Mehr-Schaltfläche (checkMehrKnopf, APD-87/E-1 bis E-6, E-8, E-11) und das
// Wachsen von Menü, Untermenü, Kontextmenü und Sprechblase (checkWachsen, APD-62/M-1 bis M-8, M-11) prüft bausteine-pruefseite (Teile ‚menue‘ und
// ‚sprechblase‘); hier bleiben die Anteile der App – Markierung, Inhalt der Menüs, Glas, APD-85/V-1 bis V-3 und Drehen mit offenem Menü (APD-87/E-7, APD-94).
// Seit 3.65.0 (AppDesign 5.7.0, APD-157/T-1, APD-147/W-3): vor jeder Messung Warten auf den Zustand statt fester Pausen – Menü da und ausgewachsen, alles zu,
// Fenster offen bzw. zu, nach dem Drehen neue Größe angekommen und Lage über zwei Bilder gleich (rotateTo). Unter Volllast in WebKit maß die Prüfung
// nach 150 ms das Mehr-Menü der Seitenleiste mitten im Wachsen (82 bzw. 268 statt 340 px). Gegenprobe APD-157/T-2: lauf.mjs --gegenprobe masse, Fall menue300.
import * as pw from 'playwright';
import { pruefung, warteBis, ruhe, rotateTo, navFertig, ANIMATION_ACTIVE } from '../../AppDesign/fassung/5.21.0/tests/pruefe.mjs';
import { createCheck, checkGlas } from '../../AppDesign/fassung/5.21.0/tests/hig.mjs';
import { langDruecken, checkMenuPosition } from '../../AppDesign/fassung/5.21.0/tests/ablauf.mjs';
import { presentationGegenprobe } from '../../AppDesign/fassung/5.21.0/tests/presentation.mjs';
import { readFileSync } from 'node:fs';
const t = pruefung('ablauf-markierung-menues', pw, { hig: createCheck(), out: new URL('out/', import.meta.url) });
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const APP_VERSION = html.match(/APP_VERSION = '([\d.]+)'/)[1], AD_NEEDED = html.match(/AD_NEEDED = '([\d.]+)'/)[1];
const trips = [{ id: 'a', title: 'Australien', participants: 'G', start: '2026-08-24', end: '2026-11-11', transport: ['flug'], days: {}, fazit: 'Schön' },
  { id: 'b', title: 'Toskana', participants: 'G', start: '2027-05-03', end: '2027-05-17', transport: ['pkw'], days: {} },
  { id: 'c', title: 'Wien Kurztrip', participants: 'G', start: '2026-03-12', end: '2026-03-15', transport: ['zug'], days: {} }];
// Zustände, auf die gewartet wird (höchstens 10 s – es geht weiter, sobald der Zustand da ist; die Grenze greift nur, wenn er nie kommt)
const RUHIG = `!(${ANIMATION_ACTIVE})`;   // auch eine beendete Animation, deren Endmaß WebKit unter Last noch nicht gezeichnet hat (APD-157)
const MENU_OPEN = `!!document.querySelector('.menu:not(.submenu) .mi') && !document.querySelector('.zu-geist') && ${RUHIG}`;
const ALL_CLOSED = `!document.querySelector('.menu, .pop, .zu-geist, .layer') && ${RUHIG}`;
const DIALOG_OPEN = `!!document.querySelector('dialog[open]') && ${RUHIG}`;
const DIALOG_CLOSED = `!document.querySelector('dialog[open], .blatt-geist') && ${RUHIG}`;
const APP_READY = `!!document.querySelector('#side .side-row') && ${RUHIG}`;
const wait = async (p, condition, what) => { const m = await warteBis(p, condition, { was: what, max: 10000 }); if (m) throw new Error(m); };
const rotate = async (p, size) => { const m = await rotateTo(p, size, { max: 10000 }); if (m) throw new Error(m); };
const b = await t.browser();
for (const ansicht of ['iPad quer', 'iPad hoch']) for (const theme of ['light', 'dark']) {
  const p = await t.seite(b, ansicht, { theme, deviceScaleFactor: 2 });
  const { width: w, height: h } = p.viewportSize(), tag = `${t.ort.replace(/ /g, '-')}-${t.browserName}`;
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: x })), trips);
  await p.reload(); await wait(p, APP_READY, 'App aufgebaut'); await ruhe(p);
  const row = n => p.locator('.side-row', { hasText: n });
  const on = l => l.evaluate(e => e.classList.contains('on'));
  // Mehr-Schaltfläche (APD-87/E-1, E-2, E-5, E-6, E-11) und Wachsen (APD-62/M-1 bis M-6, M-8, M-11): seit 3.57.8 auf der Prüfseite (AppDesign APD-135/B-3.3)
  // AppDesign APD-62/L-1, L-2, L-4, L-5, L-10 (R-3.9): Menü und Kapsel aus Glas, schon beim Wachsen; ‚Transparenz reduzieren‘ deckend (Chromium)
  await t.schritt(p, 'Menü aus Glas', async () => t.liste(await checkGlas(p, { menue: '#sideMore', where: `Glas ${theme === 'dark' ? 'dunkel' : 'hell'}` })));
  await t.schritt(p, 'Mehr-Menü der Seitenleiste', async () => { await p.click('#sideMore'); await wait(p, MENU_OPEN, 'Mehr-Menü der Seitenleiste da und ausgewachsen'); });
  // seit 3.24.0: Backup · Strich · Messung (eigene Gruppe, R-4.1) · Strich · graue Zeilen; seit 3.38.0 (AppDesign APD-77) die Messung erst nach
  // langem Drücken auf die Versionszeile; seit 3.41.0 ‚Suchen‘ mit Strich zuerst (APD-91) und ‚Darstellung‘ nach Backup (RLB-108) –
  // Suchen · Strich · Backup · Strich · Darstellung · Strich · graue Zeilen
  t.ist('Menü: Striche nach Suchen, Backup und Darstellung (Messung versteckt)', [await p.locator('.menu .line').count(), await p.locator('.menu .sep').count()], [2, 1], 'R-4.1');
  t.ist('Menü: graue Zusatzinfos unten', await p.locator('.menu .note').allTextContents(), [
    new RegExp(`^Reiselogbuch · Version ${APP_VERSION.replace(/\./g, '\\.')} · erstellt am .+ · AppDesign ${AD_NEEDED.replace(/\./g, '\\.')}$`),
    'Safari kann die Daten bei Speichermangel löschen – bitte regelmäßig ein Backup erstellen.'], 'R-4.1');
  await p.screenshot({ path: new URL(`out/R221-menue-${tag}.png`, import.meta.url).pathname });
  await p.mouse.click(w - 20, h - 20); await wait(p, ALL_CLOSED, 'Menü zu');
  await t.schritt(p, 'Kontextmenü Toskana → Reiselogbuch einstellen', async () => {
    const bx = await row('Toskana').boundingBox();
    { const m = await langDruecken(p, { x: bx.x + 40, y: bx.y + 20 }, { offen: '.menu' }); if (m) throw new Error(m); }   // seit 3.56.3 (AppDesign APD-85 Teil 6): Warten auf die Endlage statt fester Pause
    await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); await wait(p, DIALOG_OPEN, 'Fenster ‚Reiselogbuch einstellen‘ offen');
  });
  t.ist('Kachel blau, solange ihr Fenster offen ist', await on(row('Toskana')), true, 'R-3.3');
  // APD-85 Teil 4: V-1 bis V-3 – je Fall eine eigene Messung (createCheck().funde())
  { const miss = async (wie, vorbereiten) => { await p.evaluate(vorbereiten); const h2 = createCheck(); await h2.measure(p, wie, { schnell: true });
      await p.evaluate(() => { const d = document.getElementById('dlg'); d.style.scale = ''; document.getElementById('fPriceOn').style.height = ''; document.getElementById('v2box')?.remove(); });
      return h2.funde().filter(f => /R-3\.1|Antipp|mind\./.test(f)); };
    await p.evaluate(() => document.getElementById('fPriceOn').scrollIntoView({ block: 'center' })); await ruhe(p);
    const v1 = await miss('V-1', () => { document.getElementById('dlg').style.scale = '0.98'; });
    t.wahr(`APD-85/V-1 Fenster halb hereingeglitten (98 %): kein R-3.1 für den Schalter${v1.length ? ` (${v1.join(' · ')})` : ''}`, !v1.some(f => f.includes('fPriceOn')), 'R-3.1');
    const v2 = await miss('V-2', () => { const c = document.createElement('input'); c.type = 'checkbox'; c.id = 'v2box'; c.style.cssText = 'width:30px;height:30px;margin:0';
      document.getElementById('fPriceOn').closest('.swlist').prepend(c); });
    t.wahr('APD-85/V-2 Gegenprobe: Kästchen ohne switch, 30 × 30 – R-3.1 mit mind. 44', v2.some(f => f.includes('v2box') && f.includes('mind. 44')), 'R-3.1');
    const v3 = await miss('V-3', () => { document.getElementById('fPriceOn').style.height = '26px'; });
    t.wahr(`APD-85/V-3 Gegenprobe: Schalter 26 px hoch – R-3.1 mit mind. 28${v3.length ? ` (${v3.join(' · ')})` : ''}`, v3.some(f => f.includes('fPriceOn') && f.includes('mind. 28')), 'R-3.1'); }
  await t.schritt(p, 'Fenster schließen', async () => { await p.click('#dlgX'); await wait(p, DIALOG_CLOSED, 'Fenster zu'); });
  t.ist('Kachel nach dem Schließen nicht mehr blau', await on(row('Toskana')), false, 'R-3.3');
  await t.schritt(p, 'Australien öffnen', async () => { await row('Australien').click(); await wait(p, `!!document.querySelector('#app table.days tbody tr, #app .box.day') && ${RUHIG}`, 'Reiselogbuch offen'); });
  await t.schritt(p, 'Tag öffnen', async () => { await p.locator('#app table.days tbody tr, #app .box.day').nth(2).click(); await wait(p, DIALOG_OPEN, 'Tag offen'); });
  t.ist('gewählter Tag gelb markiert', await p.locator('#app table.days tbody tr.on, #app .box.day.on').evaluateAll(es => es.map(e => e.dataset.day)), ['2026-08-26'], 'R-3.3');
  await t.schritt(p, 'nächster Tag', async () => { const vor = await p.evaluate(() => document.querySelector('#dlg')?.innerText);
    await p.locator('dialog [data-nav="1"]').click(); await wait(p, `!!document.querySelector('dialog[open]') && document.querySelector('#dlg')?.innerText !== ${JSON.stringify(vor ?? '')} && ${RUHIG}`, 'nächster Tag offen'); });
  t.ist('Markierung wandert mit', await p.locator('#app table.days tbody tr.on, #app .box.day.on').evaluateAll(es => es.map(e => e.dataset.day)), ['2026-08-27'], 'R-3.3');
  await t.schritt(p, 'Tag schließen', async () => { await p.click('#dlgX'); await wait(p, `(!!document.querySelector('.pop') || !document.querySelector('dialog[open], .blatt-geist')) && ${RUHIG}`, 'Tag zu oder Sprechblase offen');
    if (await p.locator('.pop').count()) { await p.locator('.pop button').first().click(); await wait(p, `!document.querySelector('.pop') && ${DIALOG_CLOSED}`, 'Sprechblase und Tag zu'); } });
  t.ist('keine Markierung nach dem Schließen', await p.locator('#app table.days tbody tr.on, #app .box.day.on').count(), 0, 'R-3.3');
  await t.schritt(p, 'Fazit öffnen', async () => { await p.locator('#fazit').scrollIntoViewIfNeeded(); await p.click('#fazit'); await wait(p, DIALOG_OPEN, 'Fazit offen'); });
  t.ist('Fazit blau, solange offen', await on(p.locator('#fazit')), true, 'R-3.3');
  await t.schritt(p, 'Fazit schließen', async () => { await p.click('#dlgX'); await wait(p, DIALOG_CLOSED, 'Fazit zu'); });
  t.ist('Fazit danach nicht mehr blau', await on(p.locator('#fazit')), false, 'R-3.3');
  await p.close();
}
// Seit 3.78.0 (AppDesign 5.21.0, APD-187/T-1, APD-187/T-2, APD-188/T-1): Lage der beiden Mehr-Menüs am iPad quer, getippt wie mit einem echten Finger. Sollwerte aus zwei
// Bildschirmfotos des Nutzers (22.12.2026, Seite 1194 × 802): Kopfzeile endet bei 64,5 px, Kopf der Seitenleiste bei 75 px – weicht die Nachbildung ab, wird es rot
{
  const p = await t.seite(b, 'iPad quer', { theme: 'light' });
  t.ort = `${t.ort} · Lage wie am Gerät`;
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await wait(p, `!!document.querySelector('#mainMore') && ${RUHIG}`, 'App aufgebaut (Reiselogbuch offen)'); await ruhe(p);
  await t.schritt(p, 'APD-188/T-1 Mehr-Menü der Kopfzeile', async () => t.liste(await checkMenuPosition(p, { sel: '#mainMore', bar: '.ad-navigationbar', barEnd: 64.5, where: 'Kopfzeile' })));
  await t.schritt(p, 'APD-188/T-1 Mehr-Menü der Seitenleiste', async () => t.liste(await checkMenuPosition(p, { sel: '#sideMore', bar: '.side-head', barEnd: 75, where: 'Seitenleiste' })));
  await p.close();
}
// APD-87/E-7 Drehen mit offenem Menü (iPad quer, ‚Bewegung reduzieren‘); APD-87/E-3, E-8 und APD-62/M-1, M-7 am iPhone und mit ‚Bewegung reduzieren‘
// seit 3.57.8 auf der Prüfseite (AppDesign APD-135/B-3.3, Teil ‚menue‘)
{
  const p = await t.seite(b, 'iPad quer', { theme: 'light', reducedMotion: 'reduce' });
  t.ort = `${t.ort} Bewegung reduzieren · Mehr-Schaltfläche`;
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await wait(p, `!!document.querySelector('#mainMore') && ${RUHIG}`, 'App aufgebaut (Reiselogbuch offen)'); await ruhe(p);
  // in beide Richtungen drehen, das Menü offen (seit 3.43.0, APD-97: die Seitenleiste steht dabei fest daneben). Quer → hoch ist der
  // Fall aus AppDesign APD-94 (bis 3.42.1 lag hoch die Seitenleiste mit nicht gesperrter Abdunkelung darüber, R-1.4 nach jedem Schritt)
  const senkrecht = () => p.evaluate(() => { const c = [...document.querySelectorAll('#mainMore > svg circle')]; return c.length === 3 && new Set(c.map(k => k.getAttribute('cx'))).size === 1; });
  const waagrecht = () => p.evaluate(() => { const c = [...document.querySelectorAll('#mainMore > svg circle')]; return c.length === 3 && new Set(c.map(k => k.getAttribute('cy'))).size === 1; });
  for (const [von, nach] of [[[834, 1162], [1194, 802]], [[1194, 802], [834, 1162]]]) {
    const wie = von[0] < von[1] ? 'hoch → quer' : 'quer → hoch';
    await rotate(p, { width: von[0], height: von[1] });
    await t.schritt(p, `Mehr offen, dann drehen (${wie})`, async () => { await p.click('#mainMore'); await wait(p, MENU_OPEN, 'Mehr-Menü offen');
      await rotate(p, { width: nach[0], height: nach[1] }); });
    t.ist(`APD-87 APD-87/E-7: nach dem Drehen (${wie}) mit offenem Menü noch senkrecht`, await senkrecht(), true, 'R-4.1');
    t.ist(`AppDesign APD-94: nach dem Drehen (${wie}) mit offenem Menü steht die Seitenleiste neben dem Inhalt`, await p.evaluate(() => AD.splitview.displayMode), 'twoBesideSecondary', 'R-1.4');
    await p.keyboard.press('Escape'); await wait(p, ALL_CLOSED, 'Menü zu');
    t.ist(`APD-87 APD-87/E-7: nach dem Schließen (${wie}) wieder waagrecht`, await waagrecht(), true, 'R-4.1');
  }
  await p.close();
}
// Seit 3.71.0 (AppDesign 5.14.0, APD-149/S-20, APD-150): Mehr-Menü offen, die App baut neu auf – die neue Schaltfläche ist getönt, trägt
// aria-expanded="true" und das gekippte Mehr-Icon; nach dem Schließen ist sie frei und hat den Fokus. iPad quer (Seitenleiste und Kopfzeile), iPad hoch
// (Kopfzeile), iPhone hoch (Kopfzeile). Rot gegen 3.70.0 (AppDesign 5.13.0): aria-expanded und Mehr-Icon der neuen Schaltfläche. Gegenprobe APD-149/S-25
// (AppDesign --gegenprobe presentation, Fall ableitung) macht S-20 rot.
for (const [ansicht, knopf, neu] of [['iPad quer', '#sideMore', 'renderSide'], ['iPad quer', '#mainMore', 'render'], ['iPad hoch', '#mainMore', 'render'], ['iPhone hoch', '#mainMore', 'render']]) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  await presentationGegenprobe(p);
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await wait(p, `!!document.querySelector('#side .side-row, #mainMore') && ${RUHIG}`, 'App aufgebaut'); await ruhe(p);
  if (!await p.locator(knopf).isVisible() && await p.locator('#side.page').isVisible()) {
    await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await navFertig(p); await wait(p, `!!document.querySelector('${knopf}') && ${RUHIG}`, 'Reiselogbuch offen');
  }
  const where = `APD-149/S-20 ${knopf} (${neu}())`;
  const st = () => p.evaluate(k => { const e = document.querySelector(k), c = e ? [...e.querySelectorAll(':scope > svg circle')] : [];
    return e ? { neu: !e.dataset.s20, on: e.classList.contains('on'), exp: e.getAttribute('aria-expanded'), senkrecht: c.length === 3 && new Set(c.map(x => x.getAttribute('cx'))).size === 1,
      fokus: document.activeElement === e, menu: !!document.querySelector('.menu:not(.submenu)') } : null; }, knopf);
  await t.schritt(p, `${where}: Mehr öffnen`, async () => { await p.click(knopf); await wait(p, MENU_OPEN, 'Mehr-Menü offen'); });
  await p.evaluate(k => { document.querySelector(k).dataset.s20 = '1'; }, knopf);
  await t.schritt(p, `${where}: neu aufbauen bei offenem Menü`, async () => { await p.evaluate(f => window[f](), neu); await ruhe(p); await wait(p, RUHIG, 'Neuaufbau fertig'); });
  let s = await st();
  t.wahr(`${where}: die Schaltfläche ist neu aufgebaut, das Menü bleibt offen (${JSON.stringify(s)})`, s?.neu && s.menu, 'R-8.1');
  t.wahr(`${where}: neue Schaltfläche getönt`, s?.on, 'R-3.3');
  t.ist(`${where}: aria-expanded der neuen Schaltfläche`, s?.exp, 'true', 'R-1.8');
  t.wahr(`${where}: Mehr-Icon der neuen Schaltfläche senkrecht`, s?.senkrecht, 'R-4.1');
  await t.schritt(p, `${where}: Escape schließt`, async () => { await p.keyboard.press('Escape'); await wait(p, ALL_CLOSED, 'Menü zu'); });
  s = await st();
  t.wahr(`${where}: nach dem Schließen frei – nicht getönt, aria-expanded="false", Mehr-Icon waagrecht, Fokus auf ihr (${JSON.stringify(s)})`, s && !s.on && s.exp === 'false' && !s.senkrecht && s.fokus, 'R-3.3');
  await p.close();
}
// Seit 3.71.0 (AppDesign 5.14.0, APD-149/S-21, S-22 – Gleichheit, die alten Wege liegen jetzt auf dem Stapel): S-21 Fenster aus einem Menü (‚Reiselogbuch
// einstellen‘ aus Mehr, ‚Vorschau‘ aus Teilen), geschlossen mit x, Escape bzw. Häkchen – das Menü ist zu, die Schaltfläche getönt, solange das Fenster offen
// ist, danach frei mit dem Fokus (iPad quer, iPhone hoch). S-22 (iPad quer) Meldung zur Ausgabe – nach Teilen › HTML ist Teilen getönt, bis die Meldung
// schließt; über der Vorschau ist ‚Teilen‘ der Vorschau getönt, Teilen der Kopfzeile bleibt es als Quelle der Vorschau (P-122/F-1, P-124/F-2) – ohne
// Tönen und Freigeben in der App (sourceItem der Meldung).
for (const ansicht of ['iPad quer', 'iPhone hoch']) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await wait(p, `!!document.querySelector('#side .side-row, #mainMore') && ${RUHIG}`, 'App aufgebaut'); await ruhe(p);
  if (!await p.locator('#mainMore').isVisible() && await p.locator('#side.page').isVisible()) {
    await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await navFertig(p); await wait(p, `!!document.querySelector('#mainMore') && ${RUHIG}`, 'Reiselogbuch offen');
  }
  const zustand = k => p.evaluate(k => { const e = document.querySelector(k);
    return { on: !!e?.classList.contains('on'), fokus: !!e && document.activeElement === e, stack: AD.presentation.stack.map(h => h.kind).join(' › '), menu: !!document.querySelector('.menu') }; }, k);
  for (const [knopf, punkt, wege] of [['#mainMore', 'Reiselogbuch einstellen', ['x', 'Escape', 'Häkchen']], ['#shareBtn', 'Vorschau', ['x', 'Escape']]]) for (const weg of wege) {
    const where = `APD-149/S-21 ${punkt} (${knopf}) · ${weg}`;
    await t.schritt(p, `${where}: öffnen`, async () => { await p.click(knopf); await wait(p, MENU_OPEN, 'Menü offen');
      await p.locator('.menu .mi', { hasText: punkt }).click(); await wait(p, `${DIALOG_OPEN} && !document.querySelector('.menu')`, 'Fenster offen'); });
    let s = await zustand(knopf);
    t.wahr(`${where}: Menü zu, Schaltfläche getönt, solange das Fenster offen ist (${JSON.stringify(s)})`, !s.menu && s.on && s.stack === 'sheet', 'R-3.3');
    await t.schritt(p, `${where}: schließen`, async () => { if (weg === 'x') await p.click('#dlgX'); else if (weg === 'Escape') await p.keyboard.press('Escape'); else await p.click('#dlgOk');
      await wait(p, DIALOG_CLOSED, 'Fenster zu'); await warteBis(p, k => document.activeElement === document.querySelector(k), { arg: knopf, max: 2000 }); });
    s = await zustand(knopf);
    t.wahr(`${where}: danach frei, Stapel leer, Fokus auf der Schaltfläche (${JSON.stringify(s)})`, !s.on && !s.stack && s.fokus, 'R-3.3');
  }
  if (ansicht === 'iPad quer') {
    const kl = () => p.evaluate(() => ({ share: !!document.querySelector('#shareBtn.on'), prv: !!document.querySelector('#dlg [data-command="output.share"].on'), msg: AD.msg.open, dlg: AD.dlg.open,
      stack: AD.presentation.stack.map(h => h.kind).join(' › '), held: AD.sourcehighlight.heldItems.length }));
    t.wahr('APD-149/S-22 ohne Code in der App: index.html tönt und gibt nicht von Hand frei (AD.sourcehighlight.hold bzw. release)', !/sourcehighlight\.(hold|release)\b/.test(html), 'R-3.3');
    await t.schritt(p, 'APD-149/S-22 Teilen › HTML', async () => { await p.click('#shareBtn'); await wait(p, MENU_OPEN, 'Menü offen');
      await p.locator('.menu .mi', { hasText: 'HTML' }).click(); await wait(p, `AD.msg.open && ${RUHIG}`, 'Meldung offen'); });
    let s = await kl();
    t.wahr(`APD-149/S-22 Meldung nach Teilen › HTML: Teilen getönt, solange sie offen ist (${JSON.stringify(s)})`, s.msg && s.share && s.stack === 'alert', 'R-3.3');
    await t.schritt(p, 'APD-149/S-22 Meldung schließen', async () => { await p.click('#msg [data-x]'); await wait(p, `!AD.msg.open && ${RUHIG}`, 'Meldung zu'); });
    s = await kl();
    t.wahr(`APD-149/S-22 nach der Meldung: Teilen frei, nichts gehalten (${JSON.stringify(s)})`, !s.msg && !s.share && !s.stack && !s.held, 'R-3.3');
    await t.schritt(p, 'APD-149/S-22 Vorschau › Teilen', async () => { await p.click('#shareBtn'); await wait(p, MENU_OPEN, 'Menü offen');
      await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); await wait(p, `${DIALOG_OPEN} && !document.querySelector('.menu')`, 'Vorschau offen');
      await p.click('#dlg [data-command="output.share"]'); await wait(p, `AD.msg.open && ${RUHIG}`, 'Meldung über der Vorschau offen'); });
    s = await kl();
    t.wahr(`APD-149/S-22 Meldung über der Vorschau: ‚Teilen‘ der Vorschau getönt, Teilen der Kopfzeile bleibt getönt (${JSON.stringify(s)})`, s.msg && s.dlg && s.prv && s.share && s.stack === 'sheet › alert', 'R-3.3');
    await t.schritt(p, 'APD-149/S-22 Meldung über der Vorschau schließen', async () => { await p.click('#msg [data-x]'); await wait(p, `!AD.msg.open && ${RUHIG}`, 'Meldung zu'); });
    s = await kl();
    t.wahr(`APD-149/S-22 danach sieht die Vorschau aus wie beim Öffnen: ‚Teilen‘ der Vorschau frei, Teilen der Kopfzeile getönt (${JSON.stringify(s)})`, !s.msg && s.dlg && !s.prv && s.share && s.stack === 'sheet', 'R-3.3');
    await t.schritt(p, 'APD-149/S-22 Vorschau schließen', async () => { await p.click('#dlgX'); await wait(p, DIALOG_CLOSED, 'Vorschau zu'); });
    s = await kl();
    t.wahr(`APD-149/S-22 nach der Vorschau alles frei (${JSON.stringify(s)})`, !s.dlg && !s.share && !s.stack && !s.held, 'R-3.3');
  }
  await p.close();
}
// Seit 3.72.0 (AppDesign 5.15.0, APD-149/J-13, Stufe 1; Testfall-Liste AppDesign arbeit/APD-149 0052 Stufe 1 Schnittstelle Testfall-Liste Bau-Frage.md 3):
// alles über die AD-Beans commands und presentation. Das Teilen-Menü ist nachgebildet (navigator.share bleibt offen, bis die Prüfung ‚gesichert‘ bzw.
// ‚abgebrochen‘ meldet), print tut nichts.
//   APD-149/T-1 (iPad quer) Teilen › ‚HTML‘ mit offenem Teilen-Menü: App-Menü zu, Teilen getönt, Stapel ‚activity‘; nach ‚gesichert‘ die Meldung ‚Ausgabe V…‘, Teilen
//       weiter getönt; danach frei. Rot gegen 3.71.0 (P-142/4: Teilen war während des Teilen-Menüs nicht getönt). APD-149/T-2 wie T-1, abgebrochen.
//   APD-149/T-3 Vorschau › ‚Teilen‘: ‚Teilen‘ der Vorschau getönt, Teilen der Kopfzeile bleibt (Quelle der Vorschau); danach wie beim Öffnen. T-4 iPhone hoch wie T-1.
//   APD-149/T-6 navigator.share läuft im selben Antippen. T-8 Mehr offen, Teilen antippen – ein Tipp (iPad quer, iPhone hoch).
//   APD-149/T-9 (iPad quer) Mehr, Teilen-Menü, Mehr der Seitenleiste, Kontextmenü und Wischen (normal, gesperrt, ‚Zuletzt gelöscht‘): Einträge, Reihenfolge, Häkchen,
//       Untertitel, graue Zeile, Rot zuletzt wie in 3.71.0 (die Bilder unten sind mit 3.71.0 aufgenommen); Mehr der Seitenleiste links bündig.
//   APD-149/T-13 Smiley entfernen bzw. Smileys zurücksetzen: Sprechblase auf dem Stapel, Schaltfläche getönt, Ergebnis wie bisher.
//   APD-149/T-14 PDF auf der gesperrten Seite und in der Vorschau: #pdfBtn bzw. #dlg [data-command="output.pdf"] getönt, bis die Meldung zu ist; die Quelle der Vorschau bleibt.
const T_TRIPS = [...trips, { id: 'd', title: 'Rom gesperrt', participants: 'G', start: '2025-04-01', end: '2025-04-05', transport: ['flug'], days: {}, locked: true }];
const T_GELOESCHT = { id: 'z', title: 'Paris alt', participants: 'G', start: '2024-06-01', end: '2024-06-04', transport: ['zug'], days: {} };
// Menübild: je Eintrag Häkchen (✓), rot (!), gedimmt (~), Icon (#Länge des Icons), Name, Untertitel [..]; Abstand —, Strich ―, graue Zeile „…“; Versionen neutral
const menuBild = p => p.evaluate(() => { const m = document.querySelector('.menu:not(.submenu):not(.zu-geist)'); if (!m) return null;
  const neutral = s => s.replace(/Version [\d.]+/g, 'Version X').replace(/AppDesign [\d.]+/g, 'AppDesign X').replace(/erstellt am [^·]+/g, 'erstellt am X');
  return [...m.children].map(e => e.classList.contains('mi') ? `${e.getAttribute('aria-checked') === 'true' ? '✓' : ''}${e.classList.contains('red') ? '!' : ''}${e.disabled ? '~' : ''}#${
      e.querySelector(':scope > svg:not(.chev)')?.innerHTML.length || 0} ${neutral(e.textContent.trim())}${e.hasAttribute('aria-haspopup') ? ' ›' : ''}`
    : e.classList.contains('sub') ? `  [${neutral(e.textContent.trim())}]` : e.classList.contains('sep') ? '—' : e.classList.contains('line') ? '―'
    : e.classList.contains('note') ? `„${neutral(e.textContent.trim())}“${e.classList.contains('halten') ? ' (halten)' : ''}` : '?' + e.className).filter(Boolean); });
// mit 3.71.0 aufgenommen (APD-149/T-9, T9_AUFNEHMEN=1 gibt die Bilder aus)
const T9_SOLL = {
  "Mehr": ["#73 Suchen", "―", "✓#137 Alle Tage", "#220 Nur erfasste Tage", "—", "#384 Reiselogbuch einstellen", "#105 Reiselogbuch sperren", "—", "!#191 Reiselogbuch löschen"],
  "Teilen": ["#158 Vorschau", "#244 HTML", "  [Im Teilen-Menü ‚In Dateien sichern‘ wählen]", "#246 PDF (mit iOS 27 zurzeit nicht möglich)", "  [Im Drucken-Menü Teilen, dann ‚In Dateien sichern‘]", "―", "„0 erfasste Tage · Dateiname: Reiselogbuch Australien 2026.08.24-2026.11.11 V003“"],
  "Mehr der Seitenleiste": ["#73 Suchen", "―", "#215 Backup erstellen", "  [Letztes Backup erstellt am X]", "#195 Backup laden", "—", "#299 DarstellungAutomatisch ›", "―", "„Reiselogbuch · Version X · erstellt am X· AppDesign X“ (halten)", "„Safari kann die Daten bei Speichermangel löschen – bitte regelmäßig ein Backup erstellen.“"],
  "Kontextmenü Toskana": ["#384 Reiselogbuch einstellen", "#105 Reiselogbuch sperren", "—", "!#191 Reiselogbuch löschen"],
  "Kontextmenü gesperrt": ["#104 Reiselogbuch entsperren"],
  "Wischen Toskana": ["Reiselogbuch einstellen / Einstellen", "Reiselogbuch sperren / Sperren", "!Reiselogbuch löschen / Löschen"],
  "Wischen gesperrt": ["Reiselogbuch entsperren / Entsperren"],
  "Kontextmenü Zuletzt gelöscht": ["#93 Wiederherstellen", "—", "!#191 Endgültig löschen"],
  "Wischen Zuletzt gelöscht": ["Wiederherstellen / Wiederherstellen", "!Endgültig löschen / Löschen"],
};
const tZug = (p, sel, dx) => p.evaluate(async ([s, dx]) => {
  const k = document.querySelector(s); if (!k) return 'fehlt';
  const r = k.getBoundingClientRect(), x0 = r.left + r.width * 0.7, y0 = r.top + r.height / 2, ev = (typ, x) => k.dispatchEvent(new PointerEvent(typ, { pointerId: 4700, pointerType: 'touch',
    isPrimary: true, clientX: x, clientY: y0, button: 0, buttons: typ === 'pointerup' ? 0 : 1, bubbles: true, cancelable: true }));
  ev('pointerdown', x0);
  for (let i = 1; i <= 12; i++) { await new Promise(r => setTimeout(r, 16)); ev('pointermove', x0 + dx * i / 12); }
  ev('pointerup', x0 + dx); await new Promise(r => setTimeout(r, 4)); if (k.isConnected) k.click(); return 'ok';
}, [sel, dx]).then(async x => { await warteBis(p, () => !document.getAnimations().some(a => a.playState === 'running'), { max: 3000 }); await p.waitForTimeout(80); return x; });
const tKapseln = p => p.evaluate(() => [...document.querySelectorAll('.ad-swipeactions-button')].map(c => `${c.classList.contains('destructive') ? '!' : ''}${c.getAttribute('aria-label')} / ${c.parentElement.querySelector('.ad-swipeactions-title')?.textContent.trim()}`));
for (const ansicht of ['iPad quer', 'iPhone hoch']) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  // Teilen-Menü nachgebildet: offen, bis window.__shareEnde('gesichert' | 'abgebrochen'); __shareImKlick: navigator.share lief im Antippen (APD-149/T-6)
  await p.addInitScript(() => {
    let imKlick = false;
    addEventListener('click', () => { imKlick = true; setTimeout(() => { imKlick = false; }, 0); }, true);
    window.__shareAufrufe = [];
    navigator.canShare = () => true;
    navigator.share = () => { window.__shareAufrufe.push(imKlick); return new Promise((res, rej) => { window.__shareEnde = w => { window.__shareEnde = null; if (w === 'gesichert') res(); else rej(new DOMException('abgebrochen', 'AbortError')); }; }); };
    window.print = () => {};
  });
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(([x, z]) => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: new Date('2026-08-27T09:15:00').getTime(), lastTrip: 'a' }, trips: x,
    deleted: [{ id: 'z', at: new Date('2026-08-20T10:00:00').getTime(), on: 'iPad' }], recentlyDeleted: [{ id: 'z', item: z, at: new Date('2026-08-20T10:00:00').getTime(), on: 'iPad' }] })), [T_TRIPS, T_GELOESCHT]);
  await p.reload(); await wait(p, `!!document.querySelector('#side .side-row, #mainMore') && ${RUHIG}`, 'App aufgebaut'); await ruhe(p);
  const zuAustralien = async () => { if (!await p.locator('#mainMore').isVisible() && await p.locator('#side.page').isVisible()) {
    await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await navFertig(p); await wait(p, `!!document.querySelector('#mainMore') && ${RUHIG}`, 'Reiselogbuch offen'); } };
  await zuAustralien();
  const kl = () => p.evaluate(() => ({ share: !!document.querySelector('#shareBtn.on'), prv: !!document.querySelector('#dlg [data-command="output.share"].on'), pdf: !!document.querySelector('#pdfBtn.on'), prvPdf: !!document.querySelector('#dlg [data-command="output.pdf"].on'),
    more: !!document.querySelector('#mainMore.on'), menu: !!document.querySelector('.menu:not(.zu-geist)'), msg: AD.msg.open, titel: AD.msg.open ? document.getElementById('msgTitel')?.textContent : '',
    dlg: AD.dlg.open, stack: AD.presentation.stack.map(h => h.kind).join(' › '), held: AD.sourcehighlight.heldItems.length, aufrufe: window.__shareAufrufe.slice() }));
  const ort = ansicht === 'iPad quer' ? '' : ` (${ansicht})`;
  // APD-149/T-1, T-2, T-4, T-6: Teilen › HTML, Teilen-Menü offen, dann gesichert bzw. abgebrochen
  for (const [nr, ende] of ansicht === 'iPad quer' ? [['APD-149/T-1', 'gesichert'], ['APD-149/T-2', 'abgebrochen']] : [['APD-149/T-4', 'gesichert']]) {
    const where = `${nr}${ort} Teilen › HTML, ${ende}`;
    await t.schritt(p, `${where}: Teilen-Menü offen`, async () => { await p.click('#shareBtn'); await wait(p, MENU_OPEN, 'Menü offen');
      await p.locator('.menu .mi', { hasText: 'HTML' }).click(); await wait(p, `!!window.__shareEnde && !document.querySelector('.menu') && ${RUHIG}`, 'Teilen-Menü offen'); });
    let s = await kl();
    t.wahr(`${where}: während des Teilen-Menüs App-Menü zu, Teilen getönt, Stapel ‚activity‘ (${JSON.stringify(s)})`, !s.menu && s.share && s.stack === 'activity' && !s.msg, 'R-3.3');
    t.wahr(`APD-149/T-6${ort}: navigator.share läuft im selben Antippen (${JSON.stringify(s.aufrufe)})`, s.aufrufe.at(-1) === true, 'R-3.3');
    await t.schritt(p, `${where}: ${ende}`, async () => { await p.evaluate(w => window.__shareEnde?.(w), ende); await wait(p, `AD.msg.open && ${RUHIG}`, 'Meldung offen'); });
    s = await kl();
    t.wahr(`${where}: Meldung ‚Ausgabe V…‘, Teilen getönt (${JSON.stringify(s)})`, s.msg && /^Ausgabe V\d{3}$/.test(s.titel) && s.share && s.stack === 'alert', 'R-3.3');
    await t.schritt(p, `${where}: Meldung schließen`, async () => { await p.click('#msg [data-x]'); await wait(p, `!AD.msg.open && ${RUHIG}`, 'Meldung zu'); });
    s = await kl();
    t.wahr(`${where}: danach frei, nichts gehalten (${JSON.stringify(s)})`, !s.msg && !s.share && !s.stack && !s.held, 'R-3.3');
  }
  // APD-149/T-8: Mehr offen, Teilen antippen – ein Tipp schließt Mehr und öffnet das Teilen-Menü (Durchlass in der Kapsel)
  { const where = `APD-149/T-8${ort} Mehr offen, Teilen antippen`;
    await t.schritt(p, `${where}: Mehr öffnen`, async () => { await p.click('#mainMore'); await wait(p, MENU_OPEN, 'Mehr offen'); });
    // an der Stelle von Teilen tippen – liegt eine Ebene darüber (bis 3.71.0), trifft der Tipp sie
    await t.schritt(p, `${where}: Teilen antippen`, async () => { const r = await p.locator('#shareBtn').boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await ruhe(p); await wait(p, RUHIG, 'ruhig'); });
    const s = await kl(), punkte = await menuBild(p);
    t.wahr(`${where}: ein Tipp – Mehr zu, Teilen-Menü offen (${JSON.stringify({ ...s, punkte: punkte?.slice(0, 2) })})`, s.menu && s.share && !s.more && s.stack === 'menu' && /Vorschau/.test(punkte?.[0] || ''), 'R-1.4');
    if (s.menu) await p.keyboard.press('Escape');
    // bis 3.71.0 schluckt die Ebene nach ihrem Schließen den nächsten Klick an derselben Stelle (klickVerschlucken, 700 ms) – sonst träfe APD-149/T-3 ins Leere
    await wait(p, ALL_CLOSED, 'Menü zu'); await p.waitForTimeout(800); }
  if (ansicht === 'iPad quer') {
    // APD-149/T-3: Vorschau › Teilen mit Teilen-Menü
    const where = 'APD-149/T-3 Vorschau › Teilen';
    await t.schritt(p, `${where}: Teilen-Menü offen`, async () => { await p.click('#shareBtn'); await wait(p, MENU_OPEN, 'Menü offen');
      await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); await wait(p, `${DIALOG_OPEN} && !document.querySelector('.menu')`, 'Vorschau offen');
      await p.click('#dlg [data-command="output.share"]'); await wait(p, `!!window.__shareEnde && ${RUHIG}`, 'Teilen-Menü offen'); });
    let s = await kl();
    t.wahr(`${where}: ‚Teilen‘ der Vorschau getönt, Teilen der Kopfzeile bleibt (${JSON.stringify(s)})`, s.dlg && s.prv && s.share && s.stack === 'sheet › activity', 'R-3.3');
    await t.schritt(p, `${where}: gesichert`, async () => { await p.evaluate(() => window.__shareEnde?.('gesichert')); await wait(p, `AD.msg.open && ${RUHIG}`, 'Meldung offen'); });
    s = await kl();
    t.wahr(`${where}: Meldung über der Vorschau, beide getönt (${JSON.stringify(s)})`, s.msg && s.dlg && s.prv && s.share && s.stack === 'sheet › alert', 'R-3.3');
    await t.schritt(p, `${where}: Meldung schließen`, async () => { await p.click('#msg [data-x]'); await wait(p, `!AD.msg.open && ${RUHIG}`, 'Meldung zu'); });
    s = await kl();
    t.wahr(`${where}: danach wie beim Öffnen – ‚Teilen‘ der Vorschau frei, Teilen der Kopfzeile getönt (${JSON.stringify(s)})`, !s.msg && s.dlg && !s.prv && s.share && s.stack === 'sheet', 'R-3.3');
    // APD-149/T-14 Vorschau › PDF
    await t.schritt(p, 'APD-149/T-14 Vorschau › PDF', async () => { await p.click('#dlg [data-command="output.pdf"]'); await wait(p, `AD.msg.open && ${RUHIG}`, 'Meldung offen'); });
    s = await kl();
    t.wahr(`APD-149/T-14 Vorschau › PDF: ‚PDF‘ der Vorschau getönt, Teilen der Kopfzeile bleibt (${JSON.stringify(s)})`, s.msg && s.dlg && s.prvPdf && !s.prv && s.share && s.stack === 'sheet › alert', 'R-3.3');
    await t.schritt(p, 'APD-149/T-14 Meldung schließen', async () => { await p.click('#msg [data-x]'); await wait(p, `!AD.msg.open && ${RUHIG}`, 'Meldung zu'); });
    s = await kl();
    t.wahr(`APD-149/T-14 danach ‚PDF‘ frei, Teilen der Kopfzeile getönt (${JSON.stringify(s)})`, !s.msg && s.dlg && !s.prvPdf && s.share && s.stack === 'sheet', 'R-3.3');
    await t.schritt(p, `${where}: Vorschau schließen`, async () => { await p.click('#dlgX'); await wait(p, DIALOG_CLOSED, 'Vorschau zu'); });
    s = await kl();
    t.wahr(`${where}: nach der Vorschau alles frei (${JSON.stringify(s)})`, !s.dlg && !s.share && !s.stack && !s.held, 'R-3.3');
    // APD-149/T-13 Smileys im Tag-Fenster: entfernen (lange drücken) und zurücksetzen (↺), je Abbrechen und Bestätigen
    await t.schritt(p, 'APD-149/T-13 Tag öffnen', async () => { await p.locator('#app table.days tbody tr, #app .box.day').nth(2).click(); await wait(p, DIALOG_OPEN, 'Tag offen'); });
    const smileys = () => p.evaluate(() => [...document.querySelectorAll('#moods [data-m]')].map(b => b.dataset.m));
    const pop = () => p.evaluate(() => ({ pop: document.querySelector('.pop p')?.textContent || '', stack: AD.presentation.stack.map(h => h.kind).join(' › '),
      on: [...document.querySelectorAll('#moods .on')].map(b => b.dataset.m || b.className).join() }));
    const vorher = await smileys(), erster = vorher[0];
    await p.locator('#moods [data-m]').first().scrollIntoViewIfNeeded();
    for (const [weg, knopf] of [['Abbrechen', 1], ['Entfernen', 0]]) {
      await t.schritt(p, `APD-149/T-13 ${erster} lange drücken (${weg})`, async () => { const m = await langDruecken(p, `#moods [data-m="${erster}"]`, { ms: 1300, offen: '.pop' }); if (m) throw new Error(m); await wait(p, RUHIG, 'ruhig'); });
      const q = await pop();
      t.wahr(`APD-149/T-13 Smiley entfernen: Sprechblase auf dem Stapel, Smiley getönt (${JSON.stringify(q)})`, /aus der Schnellauswahl entfernen\?$/.test(q.pop) && q.stack === 'sheet › popover' && q.on === erster, 'R-3.3');
      await t.schritt(p, `APD-149/T-13 ${weg}`, async () => { await p.click(`.pop [data-i="${knopf}"]`); await wait(p, `!document.querySelector('.pop') && ${RUHIG}`, 'Sprechblase zu'); });
      const n = await smileys(), q2 = await pop();
      t.wahr(`APD-149/T-13 ${weg}: ${weg === 'Abbrechen' ? 'nichts geändert' : `${erster} entfernt`}, nichts getönt (${n.slice(0, 4).join(' ')} … · ${JSON.stringify(q2)})`,
        (weg === 'Abbrechen' ? n.join() === vorher.join() : !n.includes(erster)) && !q2.on && q2.stack === 'sheet', 'R-3.3');
    }
    await t.schritt(p, 'APD-149/T-13 Smileys zurücksetzen (↺)', async () => { await p.click('#moods .reset'); await wait(p, `!!document.querySelector('.pop') && ${RUHIG}`, 'Sprechblase offen'); });
    let q = await pop();
    t.wahr(`APD-149/T-13 Zurücksetzen: Sprechblase auf dem Stapel, ↺ getönt (${JSON.stringify(q)})`, /^Standard-Smileys wiederherstellen/.test(q.pop) && q.stack === 'sheet › popover' && /reset/.test(q.on), 'R-3.3');
    await t.schritt(p, 'APD-149/T-13 Zurücksetzen bestätigen', async () => { await p.click('.pop [data-i="0"]'); await wait(p, `!document.querySelector('.pop') && ${RUHIG}`, 'Sprechblase zu'); });
    q = await pop();
    t.wahr(`APD-149/T-13 nach dem Zurücksetzen: ${erster} wieder da, nichts getönt (${JSON.stringify(q)})`, (await smileys()).includes(erster) && !q.on && q.stack === 'sheet', 'R-3.3');
    await t.schritt(p, 'APD-149/T-13 Tag schließen', async () => { await p.click('#dlgX'); await wait(p, `(!!document.querySelector('.pop') || !document.querySelector('dialog[open], .blatt-geist')) && ${RUHIG}`, 'Tag zu oder Sprechblase offen');
      if (await p.locator('.pop').count()) { await p.locator('.pop button').first().click(); await wait(p, `!document.querySelector('.pop') && ${DIALOG_CLOSED}`, 'Sprechblase und Tag zu'); } });
    // APD-149/T-9 Menübilder wie in 3.71.0
    const bilder = {};
    const bild = async (name, oeffnen, schliessen = async () => { await p.keyboard.press('Escape'); await wait(p, ALL_CLOSED, 'Menü zu'); }) => {
      await t.schritt(p, `APD-149/T-9 ${name}`, async () => { await oeffnen(); await wait(p, MENU_OPEN, 'Menü offen'); });
      bilder[name] = await menuBild(p); await schliessen(); };
    const kontext = sel => async () => { const m = await langDruecken(p, sel, { offen: '.menu' }); if (m) throw new Error(m); };
    const wischZu = async () => { await p.click('#side .side-head h2'); await ruhe(p); await wait(p, `!document.querySelector('.ad-swipeactions-button') && ${RUHIG}`, 'Kapseln zu'); };
    await bild('Mehr', () => p.click('#mainMore'));
    await bild('Teilen', () => p.click('#shareBtn'));
    await bild('Mehr der Seitenleiste', () => p.click('#sideMore'));
    await t.schritt(p, 'APD-149/T-9 Mehr der Seitenleiste: links bündig', async () => { await p.click('#sideMore'); await wait(p, MENU_OPEN, 'Menü offen'); });
    const lage = await p.evaluate(() => { const m = document.querySelector('.menu').getBoundingClientRect(), a = document.querySelector('#sideMore').getBoundingClientRect(); return { links: Math.round(m.left - a.left), m: Math.round(m.left) }; });
    t.wahr(`APD-149/T-9 Mehr der Seitenleiste links bündig an der Schaltfläche (${JSON.stringify(lage)})`, Math.abs(lage.links) <= 1, 'R-4.1');
    await p.keyboard.press('Escape'); await wait(p, ALL_CLOSED, 'Menü zu');
    await bild('Kontextmenü Toskana', kontext('#side .side-row[data-id="b"]'));
    await bild('Kontextmenü gesperrt', kontext('#side .side-row[data-id="d"]'));
    for (const [name, id] of [['Wischen Toskana', 'b'], ['Wischen gesperrt', 'd']]) {
      await t.schritt(p, `APD-149/T-9 ${name}`, async () => { await tZug(p, `#side .side-row[data-id="${id}"]`, -150); });
      bilder[name] = await tKapseln(p);
      await wischZu();
    }
    await t.schritt(p, 'APD-149/T-9 Zuletzt gelöscht öffnen', async () => { await p.click('#side .ad-recentlydeleted-entry'); await navFertig(p); await wait(p, `!!document.querySelector('#side [data-id="z"]') && ${RUHIG}`, 'Zuletzt gelöscht offen'); });
    await bild('Kontextmenü Zuletzt gelöscht', kontext('#side [data-id="z"]'));
    await t.schritt(p, 'APD-149/T-9 Wischen Zuletzt gelöscht', async () => { await tZug(p, '#side [data-id="z"]', -150); });
    bilder['Wischen Zuletzt gelöscht'] = await tKapseln(p);
    await wischZu();
    if (process.env.T9_AUFNEHMEN) console.log('T9_BILDER ' + JSON.stringify(bilder));
    if (!T9_SOLL) t.fehler('R-4.1', 'APD-149/T-9 Menübilder aus 3.71.0 fehlen (T9_SOLL)');
    else for (const [name, soll] of Object.entries(T9_SOLL)) t.ist(`APD-149/T-9 ${name} wie in 3.71.0`, bilder[name], soll, 'R-4.1');
    // APD-149/T-14 gesperrte Seite › PDF
    await t.schritt(p, 'APD-149/T-14 gesperrtes Reiselogbuch öffnen', async () => { await p.evaluate(() => closeDeletedView()); await ruhe(p);
      await p.locator('#side .side-row[data-id="d"]').click(); await navFertig(p); await wait(p, `!!document.querySelector('#pdfBtn') && ${RUHIG}`, 'gesperrte Seite offen'); });
    await t.schritt(p, 'APD-149/T-14 PDF', async () => { await p.click('#pdfBtn'); await wait(p, `AD.msg.open && ${RUHIG}`, 'Meldung offen'); });
    s = await kl();
    t.wahr(`APD-149/T-14 gesperrte Seite › PDF: ‚PDF‘ getönt, Teilen nicht (${JSON.stringify(s)})`, s.msg && s.pdf && !s.share && s.stack === 'alert', 'R-3.3');
    await t.schritt(p, 'APD-149/T-14 Meldung schließen', async () => { await p.click('#msg [data-x]'); await wait(p, `!AD.msg.open && ${RUHIG}`, 'Meldung zu'); });
    s = await kl();
    t.wahr(`APD-149/T-14 danach frei (${JSON.stringify(s)})`, !s.msg && !s.pdf && !s.stack && !s.held, 'R-3.3');
  }
  await p.close();
}
await t.ende(b);
