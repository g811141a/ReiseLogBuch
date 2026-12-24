// Reiselogbuch-Test: ablauf-bedienung – Bedienungshilfen (seit 3.33.0, AppDesign APD-43 Teil 1, RLB-100; Testfall-Liste AppDesign
// arbeit/APD-43 Teil 1 Testfall-Liste.md): VoiceOver (Namen, Rollen, Fokus, Sperre, Ansagen), Hardware-Tastatur, ‚Kontrast erhöhen‘ und
// ‚Bewegung reduzieren‘. Die Seiten öffnen mit beiden Bedienungshilfen (Bewegungswächter, pruefe.mjs). Dieselbe Prüfung läuft für die
// Gegenprobe der Bedienungshilfen (node tests/alle.mjs --gegenprobe bedienung): je eingeschleustem Fehler wird genau seine Meldung rot.
// Aufruf im Repo-Ordner: node tests/ablauf-bedienung.mjs
import * as pw from 'playwright';
import { fingerTipp } from '../../AppDesign/fassung/5.26.0/tests/tippen.mjs';
import { pruefung } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.26.0/tests/hig.mjs';
import { checkFokus, checkFokusZurueck, checkKontrast, checkRuhig, checkFieldErrors, ansage, sucheAuf } from '../../AppDesign/fassung/5.26.0/tests/ablauf.mjs';
const t = pruefung('ablauf-bedienung', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const days = {};
for (let i = 0; i < 30; i++) { const d = new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10); days[d] = { weather: '☀️', program: i === 20 ? 'Fahrt nach Sydney' : 'Programm ' + i, comment: '😉 ok', place: i % 3 ? 'Hafen' : 'Sydney' }; }
const trips = [{ id: 'a', title: 'Australien', participants: 'G & A', start: '2026-08-24', end: '2026-09-22', transport: ['flug'], foodColumn: true, moodColumn: true, quarterColumn: true, days },
  { id: 'b', title: 'Toskana', participants: 'G', start: '2027-05-03', end: '2027-05-17', transport: ['pkw'], days: {} }];
const b = await t.browser();
const errs = m => m.forEach(x => t.fehler('', x));
const G = (p, name, fn = async () => {}) => t.schritt(p, name, fn);
const warte = (p, ms = 250) => p.waitForTimeout(ms);
const settings = p => async () => { await p.click('#mainMore'); await warte(p, 150); await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); };

for (const ansicht of ['iPad quer', 'iPad hoch', 'iPhone hoch']) {
  const p = await t.seite(b, ansicht, { contrast: 'more', reducedMotion: 'reduce' });
  if (!t.ort.includes('Kontrast')) t.ort += ' · Kontrast · ruhig';
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() - 864e5 * 2 }, trips: x })), trips);
  await G(p, 'Start', async () => { await p.reload(); await warte(p, 400); });
  // bricht ein Ablauf ab (z. B. in der Gegenprobe), zählen die Meldungen bis dahin – die übrigen Ansichten laufen weiter
  try {

  if (ansicht === 'iPad quer') {
    // V1, V3, V7: Menü offen – Namen, ‚öffnet Menü‘, alles daneben gesperrt; V4: Untermenü mit Häkchen (seit 3.41.0 ‚Darstellung‘ im
    // Mehr-Menü der Seitenleiste, RLB-108)
    await G(p, 'Mehr-Menü offen', async () => { await p.click('#mainMore'); await warte(p, 200); });
    await p.keyboard.press('Escape'); await warte(p, 200);
    // RLB-136 (seit 3.70.0, Möglichkeit a): Esc muss das Menü schließen – sonst melden (Gegenprobe bedienung:esc) und über die Ebene schließen wie checkFokus,
    // damit die folgenden Schritte laufen
    if (await p.evaluate(() => !!document.querySelector('.menu:not(.submenu)'))) {
      t.fehler('', 'Mehr-Menü `#mainMore`: R-4.7 Esc schließt das Menü nicht');
      await p.evaluate(() => document.querySelector('.layer')?.click()); await warte(p, 200);
    }
    await G(p, 'Mehr-Menü der Seitenleiste offen', async () => { await p.click('#sideMore'); await warte(p, 200); });
    await G(p, 'Untermenü Darstellung', async () => { await p.locator('.menu .mi', { hasText: 'Darstellung' }).click(); await warte(p, 200); });
    await G(p, 'Menü daneben geschlossen', async () => { await p.evaluate(() => document.querySelector('.layer')?.click()); await warte(p, 200); });
    // V2, V8: Fenster mit Titel, modal
    await G(p, 'Fenster Reiselogbuch einstellen', settings(p));
    await p.evaluate(() => AD.dlg.close()); await warte(p);
    // V11: ‚Automatisch gespeichert‘ steht im Fensterkopf, wird nicht angesagt
    await G(p, 'Tag erfassen, automatisch gespeichert', async () => {
      await p.evaluate(() => openDayDialog(db.trips.find(x => x.id === 'a'), '2026-08-25')); await warte(p, 300);
      await p.locator('#dlg textarea').first().focus(); await p.keyboard.type(' mehr'); await p.locator('#dlg textarea').first().blur(); await warte(p, 10500); });   // automatisch gespeichert nach 10 s
    t.wahr('‚Automatisch gespeichert‘ steht im Fensterkopf', /gespeichert um/.test(await p.textContent('#dlgSub')), 'R-1.8');
    await p.evaluate(() => AD.dlg.close()); await warte(p);
    // K1–K6, K9, V5, V6
    errs(await checkFokus(p, { menue: '#sideMore', untermenue: 'Darstellung', felder: [],
      fenster: { open: settings(p), change: () => p.locator('#fTitle').fill('Australien 2'), feld: '#fTitle' } }));
    // K9: Textfelder im Fenster nie mit Fokus-Rahmen (antippen)
    await settings(p)(); await warte(p, 300);
    errs(await checkFokus(p, { felder: ['#fTitle', '#fPeople'], tab: false, where: 'Fenster' }));
    await G(p, 'Feld im Fenster angetippt', () => fingerTipp(p, '#fPeople'));
    await p.evaluate(() => AD.dlg.close()); await warte(p);
    // V10: Fehlermeldung hörbar, Häkchen → Fokus aufs Feld
    errs(await checkFieldErrors(p, { open: settings(p), field: '#fTitle' }));
    // V9: Ansagen der Suche
    await sucheAuf(p); await warte(p, 200);
    await p.locator('#search').pressSequentially('Programm', { delay: 30 });
    const n = await p.evaluate(() => tripSearch.resultCount);
    const a1 = await ansage(p, 1100);
    if (a1 !== `${n} Treffer`) t.fehler('R-1.8', `Suche: Ansage ‚${a1}‘ statt ‚${n} Treffer‘ (nach der Tipp-Pause)`);
    t.wahr(`Suche findet mehrere Treffer (${n})`, n > 1);
    if (n > 1) await p.click('#snext');
    const a2 = await ansage(p, 300);
    if (n > 1 && a2 !== `Treffer 2 von ${n}`) t.fehler('R-1.8', `Suche: Ansage ‚${a2}‘ statt ‚Treffer 2 von ${n}‘`);
    await p.locator('#search').fill('Xyzzy'); await p.locator('#search').dispatchEvent('input');
    const a3 = await ansage(p, 1100);
    if (a3 !== 'Keine Treffer') t.fehler('R-1.8', `Suche: Ansage ‚${a3}‘ statt ‚Keine Treffer‘`);
    await p.click('#sclose'); await warte(p, 200);
    // Seitenleiste filtern: ‚1 von 2 Reiselogbüchern‘
    await sucheAuf(p, '#sideMore'); await warte(p, 200);
    await p.locator('#lsearch').pressSequentially('Sydney', { delay: 30 });
    const a4 = await ansage(p, 1100);
    if (a4 !== '1 von 2 Reiselogbüchern') t.fehler('R-1.8', `Seitenleiste: Ansage ‚${a4}‘ statt ‚1 von 2 Reiselogbüchern‘`);
    await p.click('#lsclose'); await warte(p, 200);
    // V13: offline und wieder online – angesagt, auch bei offenem Fenster (dort im Fenster)
    await p.evaluate(() => dispatchEvent(new Event('offline')));
    const a5 = await ansage(p, 200);
    if (!/offline/.test(a5 || '')) t.fehler('R-1.8', `Offline: Ansage ‚${a5}‘ statt ‚Du bist offline …‘`);
    await settings(p)(); await warte(p, 300);
    await p.evaluate(() => dispatchEvent(new Event('online')));
    const a6 = await ansage(p, 200);
    if (a6 !== 'Wieder online') t.fehler('R-1.8', `Wieder online bei offenem Fenster: Ansage ‚${a6}‘ im Fenster statt ‚Wieder online‘`);
    await p.evaluate(() => AD.dlg.close()); await warte(p);
    // H1–H5: zweite Farbtabelle, Ausgabe hell, Umschalten ohne Neuaufbau
    errs(await checkKontrast(p, {
      vorschau: async () => { await p.click('#shareBtn'); await warte(p, 150); await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); },
      fenster: { open: settings(p), feld: '#fPeople' } }));
    await G(p, 'nach dem Umschalten');
    // M2, M4: ‚Nach oben / Ans Ende‘ springen, Mikrofon ruhig
    errs(await checkRuhig(p, { fab: true, mic: true }));
    await G(p, 'nach ‚Nach oben / Ans Ende‘');
    // APD-112 F-1 bis F-6, F-8, F-10 bis F-12 (seit 3.48.1, AppDesign 4.50.1, R-1.8): nach dem Schließen Fokus zurück auf die Schaltfläche bzw. die
    // Zeile, die das Fenster öffnete (auch neu aufgebaut), sonst auf die Kopfzeile; ohne Rollen; Ring nur mit der Tastatur – gegen 3.48.0 rot
    const tasteAuf = sel => async () => { await p.focus(sel); await p.keyboard.press('Enter'); };
    const esc = () => p.keyboard.press('Escape');
    const TAG = '#app [data-day="2026-09-12"]', vp = p.viewportSize();
    errs(await checkFokusZurueck(p, [
      { name: 'F-1 ‚Neues Reiselogbuch‘ mit der Tastatur, Esc', auf: tasteAuf('#newTrip'), zu: esc, knopf: '#newTrip' },
      { name: 'F-2/F-10 ‚Neues Reiselogbuch‘ angetippt, x', auf: () => p.click('#newTrip'), zu: () => p.click('#dlgX'), knopf: '#newTrip', tastatur: false },
      { name: 'F-4 Mehr → Reiselogbuch einstellen, Esc', auf: settings(p), zu: esc, knopf: '#mainMore' },
      { name: 'F-5/F-11 Tag weiter unten, Esc', auf: async () => { await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), TAG); await warte(p, 200);
        await p.locator(TAG).click({ position: { x: 24, y: 16 } }); }, zu: esc, knopf: TAG, rolle: '#rolle' },
      { name: 'F-8 Meldung über eine Schaltfläche, App baut neu auf', auf: async () => { await p.focus('#mainMore'); await p.evaluate(() => { AD.presentation.present('alert', { title: 'Backup', message: 'Text' }); render(); }); }, zu: esc, knopf: '#mainMore' },
      { name: 'F-12 Fenster offen, drehen, dann schließen', auf: tasteAuf('#newTrip'), zu: async () => {
        await p.setViewportSize({ width: vp.height, height: vp.width }); await warte(p, 500); await esc(); }, knopf: '#newTrip' },
      { name: 'F-6 Schaltfläche gibt es nicht mehr (Reiselogbuch gelöscht)', auf: () => p.evaluate(() => { AD.sourcehighlight.sourceItem = '#side .side-row[data-id="b"]'; openTripDialog(db.trips.find(x => x.id === 'b')); }),
        zu: async () => { await p.evaluate(() => { db.trips = db.trips.filter(x => x.id !== 'b'); save(); render(); }); await warte(p, 200); await esc(); }, knopf: null },
      { name: 'F-3 ‚Neues Reiselogbuch‘ mit dem Häkchen sichern', auf: async () => { await p.evaluate(() => { db.settings.lastBackup = Date.now(); save(); }); await tasteAuf('#newTrip')(); }, zu: async () => { await p.fill('#fTitle', 'Neu'); await p.fill('#fPeople', 'X'); await p.fill('#fStart', '2027-01-10'); await p.fill('#fEnd', '2027-01-12');
        await p.click('#transport button >> nth=0'); await p.click('#dlgOk'); }, knopf: '#newTrip', tastatur: false },
    ], { where: 'APD-112' }));
    await G(p, 'nach APD-112 Fokus zurück (hoch)');   // F-12: nach dem Drehen die Grundregeln, dann zurück quer
    await p.setViewportSize(vp); await warte(p, 500);
    await G(p, 'nach APD-112 Fokus zurück');
  }

  if (ansicht === 'iPad hoch') {
    // K7 (seit 3.43.0, AppDesign APD-97): hoch steht die Seitenleiste fest wie quer – Esc lässt sie stehen, ohne Abdunkelung
    await p.locator('#side .side-row').first().focus();
    await p.keyboard.press('Escape'); await warte(p, 600);
    t.ist('Esc lässt die feste Seitenleiste stehen', await p.evaluate(() => !!side.getClientRects().length && !side.hidden), true, 'R-4.7');
  }

  if (ansicht === 'iPhone hoch') {
    // V12: Eintrag öffnen → Fokus auf den Seitentitel; zurück → auf die blaue Zeile bzw. den Titel der Startliste
    await G(p, 'Eintrag öffnen', async () => { await p.click('#side .side-row[data-id="a"]'); await warte(p, 500); });
    t.ist('Fokus nach dem Öffnen auf dem Seitentitel', await p.evaluate(() => !!document.activeElement?.matches('.ad-navigationbar')), true, 'R-1.8');
    await G(p, 'zurück', async () => { await p.click('#back'); await warte(p, 500); });
    t.ist('Fokus nach dem Zurück auf der blauen Zeile bzw. dem Titel', await p.evaluate(() => !!document.activeElement?.closest('#side') && document.activeElement.matches('.current, h2, .pnav-head')), true, 'R-1.8');
    // M5: Blatt ohne Verkleinerung der Seite
    await p.click('#side .side-row[data-id="a"]'); await warte(p, 500);
    errs(await checkRuhig(p, { fab: false, fenster: settings(p) }));
    await G(p, 'Blatt geschlossen');
    // APD-112 F-7 (seit 3.48.1, R-1.8): Blatt nach unten ziehen schließt – Fokus zurück auf den Kasten bzw. die Schaltfläche ‚Mehr‘
    const ziehZu = async () => { const k = await p.locator('#dlg .dlg-head h3').boundingBox(); const x = k.x + k.width / 2, y = k.y + k.height / 2;
      await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 40, { steps: 3 }); await p.mouse.move(x, y + 520, { steps: 8 }); await p.mouse.up(); await warte(p, 600); };
    const KASTEN = '#app [data-day="2026-08-26"]';
    errs(await checkFokusZurueck(p, [
      { name: 'F-7 Tag antippen, Blatt nach unten ziehen', auf: () => p.locator(KASTEN).click({ position: { x: 12, y: 12 } }), zu: ziehZu, knopf: KASTEN, tastatur: false },
      { name: 'F-7 Mehr → Reiselogbuch einstellen, Blatt nach unten ziehen', auf: settings(p), zu: ziehZu, knopf: '#mainMore', tastatur: false },
    ], { where: 'APD-112' }));
    await G(p, 'nach APD-112 Blatt');
  }
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}
await t.ende(b);
