// Reiselogbuch-Test: ablauf-fenster – Seitenleiste beim Start (quer fest, hoch darübergelegt), Titel, Abstand unten; seit 3.57.7 Fenster nach resize (APD-135/S-8).
// Seit 3.60.0 (AppDesign 5.0.0, APD-151/M-20, Testfall-Liste AppDesign arbeit/APD-149 0008 Testfall-Listen v5.md Abschnitt 5): die Tageserfassung am
// iPhone hoch und quer steht wie am iPad in der Mitte – zu hoher Inhalt rollt, der Fensterkopf steht still (M-3); das Feld ‚Ort‘ steht bei offener
// Tastatur 16 px über ihr (M-8, checkFieldVisible), Kopf und Leisten stehen still (checkTastaturStill); dazu checkSheet für die Tageserfassung
// (M-1 bis M-19 wie ablauf-blatt).
// Aufruf im Repo-Ordner: node tests/ablauf-fenster.mjs (Bildschirmfotos in tests/out/). Meldet Fehler (seit 3.12.0, pruefe.mjs).
import * as pw from 'playwright';
import { pruefung, navFertig } from '../../AppDesign/fassung/5.10.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.10.0/tests/hig.mjs';
import { checkSheet, checkFieldVisible, checkTastaturStill, STILL_LEISTEN, STILL_LINKS } from '../../AppDesign/fassung/5.10.0/tests/ablauf.mjs';
import { safariModell } from '../../AppDesign/fassung/5.10.0/tests/safari.mjs';
const t = pruefung('ablauf-fenster', pw, { hig: createCheck(), out: new URL('out/', import.meta.url) });
const trips = [{ id: 'a', title: 'Australien', participants: 'G', start: '2026-08-24', end: '2026-11-11', transport: ['flug'], days: {} },
  { id: 'b', title: 'Toskana', participants: 'G', start: '2027-05-03', end: '2027-05-17', transport: ['pkw'], days: {} }];
const b = await t.browser();
// seit 3.43.0 (AppDesign APD-97): auch hoch fest neben dem Inhalt, nie darübergelegt
for (const [ansicht, over] of [['iPad quer', false], ['iPad hoch', false]]) for (const theme of ['light', 'dark']) {
  const p = await t.seite(b, ansicht, { theme, deviceScaleFactor: 2 });
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: x })), trips);
  await t.schritt(p, 'Start', async () => { await p.reload(); await p.waitForTimeout(300); });
  t.ist('Seitenleiste sichtbar', await p.isVisible('#side'), true);
  t.ist('Seitenleiste fest neben dem Inhalt (quer und hoch, APD-97)', await p.evaluate(() => side.classList.contains('over')), over, 'R-8.1');
  t.ist('gewählter Eintrag', await p.textContent('.side-row.current b'), 'Australien', 'R-7.1');
  t.ist('Titel in der Leiste', await p.textContent('.nb-title'), 'Australien', 'R-2.2');
  t.ist('Abstand der Seitenleiste zum unteren Rand (px)', await p.evaluate(() => Math.round(innerHeight - side.getBoundingClientRect().bottom)), 4);
  // seit 3.57.7 (AppDesign APD-135/S-7, S-8): ui.js stellt offene Fenster bei jedem resize selbst neu (placeDialogs; bis 3.57.6 der resize-Hörer der App) –
  // das Hinweisfenster absichtlich verschoben, nach resize wieder an seinem Platz
  await p.evaluate(() => { AD.inform('Hinweis', 'Prüfung'); }); await p.waitForSelector('#msg[open]'); await p.waitForTimeout(300);
  const platz = await p.evaluate(async () => { const vor = AD.msg.style.top; AD.msg.style.top = '0px'; dispatchEvent(new Event('resize'));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return { vor, nach: AD.msg.style.top }; });
  t.wahr(`APD-135/S-8 Hinweisfenster nach resize wieder an seinem Platz: top ${platz.nach} (vorher ${platz.vor})`, !!platz.vor && platz.vor !== '0px' && platz.nach === platz.vor, 'R-8.1');
  await p.click('#msg [data-x]'); await p.waitForTimeout(300);
  await p.screenshot({ path: new URL(`out/S212-${t.ort.replace(/ /g, '-')}-${t.browserName}.png`, import.meta.url).pathname }); await p.close();
}
// APD-151/M-20: Tageserfassung am iPhone hoch und quer (Tage mit viel Text – der Inhalt ist höher als der Bildschirm)
const tage = {}; for (let i = 0; i < 10; i++) tage[new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10)] = { weather: '☀️', program: `Programm ${i + 1}\nzweite Zeile\ndritte Zeile`,
  comment: '😉 schöner Tag', quarter: 'Hotel Bellevue', place: 'Hafen' };
const reise = [{ ...trips[0], end: '2026-09-02', foodColumn: true, moodColumn: true, quarterColumn: true, days: tage }];
const erfassen = p => p.evaluate(() => openDayDialog(db.trips[0], '2026-08-26'));
const ortUnten = p => p.evaluate(() => { const f = document.querySelector('#dlg #fPlace'), b = f.closest('.dlg-body');
  b.scrollTop += f.getBoundingClientRect().bottom - (b.getBoundingClientRect().bottom - 8); });
const laden = async (p, theme) => {
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), reise);
  await p.reload(); await p.waitForTimeout(400);
  if (await p.locator('#side .side-row[data-id="a"]').isVisible()) { await p.locator('#side .side-row[data-id="a"]').click(); await p.waitForTimeout(400); await navFertig(p); }
};
for (const ansicht of ['iPhone hoch', 'iPhone quer']) {
  let p = await t.seite(b, ansicht, { theme: 'light' });
  const where = `APD-151/M-20 ${t.ort}`;
  await laden(p, 'light');
  await t.schritt(p, 'Tageserfassung', async () => { await erfassen(p); await p.waitForSelector('#dlg[open] #fPlace'); await p.waitForTimeout(700); });
  // M-3: in der Mitte, oben und unten mindestens 10 px bzw. die sicheren Ränder; zu hoher Inhalt rollt, der Kopf steht still
  const l = await p.evaluate(() => { const d = document.getElementById('dlg'), r = d.getBoundingClientRect(), b = d.querySelector('.dlg-body'), k = d.querySelector('.dlg-head').getBoundingClientRect();
    const probe = document.body.appendChild(document.createElement('i')); probe.style.cssText = 'position:fixed;visibility:hidden;padding:var(--safe-top) 0 var(--safe-bottom)';
    const c = getComputedStyle(probe), s = { top: parseFloat(c.paddingTop) || 0, bottom: parseFloat(c.paddingBottom) || 0 }; probe.remove();
    return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), w: innerWidth, h: innerHeight, kopf: Math.round(k.top),
      oben: Math.max(10, s.top), unten: Math.max(10, s.bottom), rollt: b.scrollHeight > b.clientHeight + 1 }; });
  t.wahr(`${where}: Tageserfassung ganz sichtbar in der Mitte (${l.left}–${l.right} × ${l.top}–${l.bottom} px von ${l.w} × ${l.h}, Rand ${l.oben}/${l.unten} px)`,
    Math.abs(l.left - (l.w - l.right)) <= 2 && l.top >= l.oben - 1 && l.bottom <= l.h - l.unten + 1, 'R-4.6');
  t.wahr(`${where}: der Inhalt der Tageserfassung ist höher als der Bildschirm und rollt`, l.rollt, 'R-4.6');
  await t.schritt(p, 'Inhalt rollen', async () => { await p.evaluate(() => { document.querySelector('#dlg .dlg-body').scrollTop = 300; }); await p.waitForTimeout(300); });
  const n = await p.evaluate(() => ({ top: Math.round(document.getElementById('dlg').getBoundingClientRect().top), kopf: Math.round(document.querySelector('#dlg .dlg-head').getBoundingClientRect().top),
    y: document.querySelector('#dlg .dlg-body').scrollTop }));
  t.wahr(`${where}: beim Rollen (${n.y} px) stehen Fensterkopf und Fenster still (${l.kopf} → ${n.kopf}, ${l.top} → ${n.top} px)`, n.y > 0 && n.kopf === l.kopf && n.top === l.top, 'R-4.6');
  // M-8: das Feld ‚Ort‘ (unten im Fenster) steht bei offener Tastatur 16 px über ihr
  await safariModell(p, ansicht);
  t.liste(await checkFieldVisible(p, { field: '#fPlace', vorher: () => ortUnten(p), where }));
  await t.schritt(p, 'nach Ort mit Tastatur zu', async () => {});
  await p.close();
  // M-8: Kopf und Leisten stehen in jedem Bild still (wie ablauf-tastatur-still, Feld ‚Ort‘ unten im Fenster)
  p = await t.seite(b, ansicht, { theme: 'light' });
  await laden(p, 'light');
  await erfassen(p); await p.waitForSelector('#dlg[open] #fPlace'); await p.waitForTimeout(700);
  await safariModell(p, ansicht, { auto: true, leisten: STILL_LEISTEN, links: STILL_LINKS });
  t.liste(await checkTastaturStill(p, { field: '#fPlace', vorher: () => ortUnten(p), where }));
  await p.evaluate(() => window.__safari?.aus()); await p.waitForTimeout(300);
  await p.evaluate(() => document.getElementById('dlg').close()); await p.waitForTimeout(400);
  // M-1 bis M-19 für die Tageserfassung mit langem Inhalt (wie ablauf-blatt)
  t.liste(await checkSheet(p, { where: `${t.ort} · Tageserfassung, langer Inhalt`, open: () => erfassen(p), field: '#fPlace', ok: '#dlg #dlgOk',
    change: () => p.locator('#fProgram').fill('Programm neu'), rebuild: () => p.evaluate(() => render()) }));
  await p.close();
}
await t.ende(b);
