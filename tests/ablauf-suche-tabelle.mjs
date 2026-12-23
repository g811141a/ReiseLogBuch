// Reiselogbuch-Test: ablauf-suche-tabelle – Kostenfeld, Suche springt erst nach der Pause, Treffer direkt unter der Leiste (seit 3.81.0 Kacheln statt Tabelle, RLB-141),
// Ausgabe-Zelle, Druck ohne Seitenleisten-Abstand, Reisemittel und Wetter wählen.
// Aufruf im Repo-Ordner: node tests/ablauf-suche-tabelle.mjs. Meldet Fehler (seit 3.12.0, pruefe.mjs).
// Seit 3.64.0 (AppDesign 5.6.0, APD-142/Q-13) Gegenprobe: PRUEF_GEGENPROBE=suche:sprung (die AD-Bean searchfield springt ohne Tipp-Pause) – ‚Inhalt bleibt
// während des Tippens stehen‘ wird rot.
import * as pw from 'playwright';
import { pruefung, rolle, rollstand } from '../../AppDesign/fassung/5.24.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.24.0/tests/hig.mjs';
import { sucheAuf, searchfieldGegenprobe } from '../../AppDesign/fassung/5.24.0/tests/ablauf.mjs';
const t = pruefung('ablauf-suche-tabelle', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a'] }), out: new URL('out/', import.meta.url) });
const days = {}; for (let i = 0; i < 40; i++) { const d = new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10); days[d] = { weather: '☀️', program: i === 30 ? 'Fahrt nach Sydney' : 'Programm ' + i, comment: '😉 ok', quarter: 'Hotel', place: 'Ort' }; }
const trips = [{ id: 'a', title: 'Australien', participants: 'G & A', start: '2026-08-24', end: '2026-11-11', transport: ['flug'], foodColumn: true, days, kosten: 4850 }];
const b = await t.browser();
for (const theme of ['light', 'dark']) {
  const p = await t.seite(b, 'iPad quer', { theme });
  await p.clock.install({ time: new Date('2026-08-27T14:32:00') });
  await searchfieldGegenprobe(p);   // APD-142/Q-13 (nur mit PRUEF_GEGENPROBE=suche:sprung)
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: x })), trips);
  await t.schritt(p, 'Start', async () => { await p.reload(); await p.waitForTimeout(300); });
  t.ist('Kostenfeld so breit wie der Betrag (px)', await p.evaluate(() => document.getElementById('kosten').offsetWidth), w => w >= 100 && w <= 150, 'R-5.1');
  await rolle(p, 0);
  // Hier ohne Grundregeln direkt nach dem Tippen: deren Messung wartet, und die Pause der Suche (R-2.3) wäre schon vorbei.
  // Seit 3.64.0 (APD-142/Q-13): beim Tippen steht die Uhr (pauseAt) – die Zeitgeber laufen nur mit runFor; sonst sprang eine Bean ohne Pause schon vor
  // der ersten Messung und die Gegenprobe suche:sprung blieb grün
  await sucheAuf(p); await p.clock.pauseAt(await p.evaluate(() => Date.now() + 50)); await p.locator('#search').pressSequentially('Sydney');
  const y0 = (await rollstand(p)).y;
  await p.clock.runFor(200);
  t.ist('Inhalt bleibt während des Tippens stehen', (await rollstand(p)).y === y0, true, 'R-2.3');
  await p.clock.runFor(600); await p.clock.resume(); await p.waitForTimeout(100);
  const lage = await p.evaluate(() => ({ row: Math.round(document.querySelector('mark.ad-searchfield-current').closest('.kv').getBoundingClientRect().top), th: Math.round(document.querySelector('#bar').getBoundingClientRect().bottom) }));
  t.ist('Zeile mit dem Treffer nach der Pause direkt unter der Leiste (12 px Abstand, wie am iPhone)', lage.row - lage.th, d => Math.abs(d - 12) <= 1, 'R-2.3');
  await t.schritt(p, 'Suche Sydney – Treffer', async () => {});
  t.ist('Tag in der Ausgabe (Datum und Wetter in einer Zelle)', await p.evaluate(() => outputBody(db.trips[0], 1).match(/<td class="nw">[^<]*<br>[^<]*<\/td>/)?.[0]), '<td class="nw">Mo, 24.08.<br>☀️</td>');
  await p.emulateMedia({ media: 'print' });
  t.ist('Druck: kein Abstand für die Seitenleiste', await p.evaluate(() => getComputedStyle(document.body).paddingLeft), '0px');
  t.ist('Seitenleiste angedockt', await p.evaluate(() => document.body.classList.contains('docked')), true);
  await p.emulateMedia({ media: 'screen' });
  await t.schritt(p, 'Reiselogbuch einstellen: Reisemittel Pkw', async () => { await p.click('#mainMore'); await p.click('.menu .mi:has-text("Reiselogbuch einstellen")'); await p.click('#transport [data-t="pkw"]'); });
  t.ist('Reisemittel Pkw gewählt', await p.getAttribute('#transport [data-t="pkw"]', 'aria-pressed'), 'true', 'R-5.4');
  t.ist('Reisemittel in einer Auswahl-Kapsel', await p.locator('#dlg .chips .ad-segmentedcontrol').count(), 1, 'R-5.4');
  t.ist('Reisemittel passen quer ohne Wischen', await p.evaluate(() => { const s = document.getElementById('transport'); return s.scrollWidth <= s.clientWidth + 1; }), true, 'R-5.4');
  await t.schritt(p, 'Änderungen verwerfen', async () => { await p.click('#dlgX'); await p.click('.pop button:has-text("Änderungen verwerfen")'); });
  await t.schritt(p, 'Tag öffnen, Wetter wählen', async () => { await p.click('#sclose'); await p.click('#pdays [data-day="2026-08-25"]'); await p.waitForTimeout(200); await p.click('#wx [data-w="🌧"]'); });
  t.ist('Wetter 🌧 gewählt', await p.getAttribute('#wx [data-w="🌧"]', 'aria-pressed'), 'true', 'R-5.4');
  await p.close();
}
await t.ende(b);
