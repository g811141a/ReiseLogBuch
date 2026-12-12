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
import { pruefung, warteBis, ruhe, rotateTo, ANIMATION_ACTIVE } from '../../AppDesign/fassung/5.11.0/tests/pruefe.mjs';
import { createCheck, checkGlas } from '../../AppDesign/fassung/5.11.0/tests/hig.mjs';
import { langDruecken } from '../../AppDesign/fassung/5.11.0/tests/ablauf.mjs';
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
  for (const [von, nach] of [[[820, 1180], [1180, 820]], [[1180, 820], [820, 1180]]]) {
    const wie = von[0] < von[1] ? 'hoch → quer' : 'quer → hoch';
    await rotate(p, { width: von[0], height: von[1] });
    await t.schritt(p, `Mehr offen, dann drehen (${wie})`, async () => { await p.click('#mainMore'); await wait(p, MENU_OPEN, 'Mehr-Menü offen');
      await rotate(p, { width: nach[0], height: nach[1] }); });
    t.ist(`APD-87 APD-87/E-7: nach dem Drehen (${wie}) mit offenem Menü noch senkrecht`, await senkrecht(), true, 'R-4.1');
    t.ist(`AppDesign APD-94: nach dem Drehen (${wie}) mit offenem Menü keine Abdunkelung`, await p.evaluate(() => !document.querySelector('.side-shade')), true, 'R-1.4');
    await p.keyboard.press('Escape'); await wait(p, ALL_CLOSED, 'Menü zu');
    t.ist(`APD-87 APD-87/E-7: nach dem Schließen (${wie}) wieder waagrecht`, await waagrecht(), true, 'R-4.1');
  }
  await p.close();
}
await t.ende(b);
