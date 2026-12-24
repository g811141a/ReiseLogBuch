// Reiselogbuch-Test: ablauf-reisemittel-zeile – AppDesign APD-86 (seit 3.38.0, R-5.4; Testfall-Liste AppDesign arbeit/APD-86 Testfall-Liste.md
// W1–W9): die Zeile ‚Reisemittel‘ im Kopf eines Reiselogbuchs wischt am iPhone seitlich – wo es weitergeht, Verlauf und kleiner Pfeil am
// Rand wie in der Auswahl-Kapsel, am jeweiligen Ende verschwinden beide; passt alles bzw. bricht die Zeile um (iPad, große Schrift), weder
// Verlauf noch Pfeil und nichts abgeschnitten. Ablauf des Nutzers (29.10.2026): iPhone hoch, Reiselogbuch mit vielen Reisemitteln öffnen.
// Grundregeln nach jedem Schritt (mit hig.mjs: jeder seitlich wischbare Bereich zeigt, wo es weitergeht).
// Seit 3.40.0 (AppDesign APD-90, R-10.5; Testfall-Liste U-1 bis U-6): auf dem iPad, mit großer Schrift, nach dem Drehen und in der Ausgabe
// bleiben Icon und Text jedes Reisemittels zusammen, die Zeile bricht nur nach dem Komma; ein zu langer Eintrag bricht im Text.
// Aufruf im Repo-Ordner: node tests/ablauf-reisemittel-zeile.mjs
import * as pw from 'playwright';
import { pruefung, navFertig } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.26.0/tests/hig.mjs';
import { checkKapsel, checkIconText } from '../../AppDesign/fassung/5.26.0/tests/ablauf.mjs';
const t = pruefung('ablauf-reisemittel-zeile', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a'] }), out: new URL('out/', import.meta.url) });
const iso = i => new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10);
const days = {}; for (let i = 0; i < 6; i++) days[iso(i)] = { weather: '☀️', program: `Programm ${i + 1}`, place: 'Hafen' };
const ALLE = ['pkw', 'zug', 'rad', 'flug', 'leihwagen', 'schiff', 'bus', 'wohnmobil', 'fuss'];
const reise = transport => [{ id: 'a', title: 'Australien', participants: 'G & A', start: iso(0), end: iso(5), transport, foodColumn: true, moodColumn: true, days }];
// Die Zeile ‚Reisemittel‘: die Rollfläche darin (dd selbst oder ein Kind, das seitlich überläuft) mit Verlauf und Pfeilen daneben
const zeile = p => p.evaluate(() => {
  const dt = [...document.querySelectorAll('#app .meta.trip dt')].find(d => d.textContent.startsWith('Reisemittel')), dd = dt?.nextElementSibling;
  if (!dd) return null;
  const roll = [dd, ...dd.querySelectorAll('*')].find(e => /auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 2);
  const abgeschnitten = [dd, ...dd.querySelectorAll('*')].some(e => e !== roll && !roll?.contains(e) && e.scrollWidth > e.clientWidth + 2);
  if (!roll) return { wischt: false, abgeschnitten, rechts: Math.round(dd.getBoundingClientRect().right), breite: innerWidth };
  const cs = getComputedStyle(roll), mask = (cs.maskImage || cs.webkitMaskImage || 'none') !== 'none';
  const pf = x => roll.parentElement.querySelector(`:scope > .ad-segmentedcontrol-arrow.${x}`);   // seit 3.70.0 Klassen der AD-Bean segmentedcontrol
  return { wischt: true, abgeschnitten, mask, l: !!pf('leading')?.classList.contains('visible'), r: !!pf('trailing')?.classList.contains('visible'), pfeile: !!pf('leading') && !!pf('trailing'),
    sl: Math.round(roll.scrollLeft), max: Math.round(roll.scrollWidth - roll.clientWidth),
    sel: roll.id ? `#${roll.id}` : null };
});
// RLB-140 (seit 3.77.0): Reisemittel ‚🚌 Bus‘ zwischen Schiff und Wohnmobil – Ablauf des Nutzers: ein altes Reiselogbuch ohne Bus einstellen, Bus wählen, sichern,
// neu starten; Reihenfolge im Fenster, im Kopf und in der Ausgabe. Ein altes Reiselogbuch bleibt beim Sichern ohne Wahl unverändert (RLB-140/T-4).
const NAMEN = ['🚗 PKW', '🚆 Zug', '🚲 Fahrrad', '✈️ Flugzeug', '🚙 Leihwagen', '🚢 Schiff', '🚌 Bus', '🚐 Wohnmobil', '🚶 Fuß'];
async function checkBus(b, ansicht, theme) {
  const p = await t.seite(b, ansicht, { theme });
  t.ort = `${t.ort} · RLB-140 Bus`;
  const gespeichert = () => p.evaluate(() => JSON.parse(localStorage.getItem('reiselogbuch.v1')).trips[0].transport);
  const kopf = () => p.evaluate(() => [...document.querySelectorAll('#app .meta.trip dt')].find(d => d.textContent.startsWith('Reisemittel'))?.nextElementSibling.textContent.replace(/\s+/g, ' ').trim());
  const oeffnen = async () => { if (await p.locator('#side.page').isVisible()) { await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await p.waitForTimeout(600); await navFertig(p); } };
  const einstellen = async () => { await p.click('#mainMore'); await p.locator('.menu .mi', { hasText: 'Reiselogbuch einstellen' }).click(); await p.waitForSelector('#dlg[open] #transport'); await p.waitForTimeout(500); };
  const sichern = async () => { await p.click('#dlgOk'); await p.waitForTimeout(700); };
  await p.clock.setFixedTime(new Date('2026-09-02T10:00:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), reise(['schiff', 'wohnmobil']));
  await p.reload(); await p.waitForTimeout(400); await oeffnen();
  await t.schritt(p, 'RLB-140/T-1 Reiselogbuch einstellen', async () => {
    await einstellen();
    t.ist('RLB-140/T-1 Reisemittel im Fenster', await p.locator('#transport button').evaluateAll(l => l.map(x => x.textContent.trim())), NAMEN, 'R-5.4');
  });
  await t.schritt(p, 'RLB-140/T-4 Titel ändern, ohne Bus sichern', async () => {
    await p.fill('#fTitle', 'Australien 2'); await sichern();
    t.ist('RLB-140/T-4 altes Reiselogbuch unverändert', await gespeichert(), ['schiff', 'wohnmobil'], 'R-9.1');
  });
  const bus = p.locator('#transport button[data-t="bus"]');
  await t.schritt(p, 'RLB-140/T-2 Bus wählen und sichern', async () => {
    await einstellen();
    if (!t.wahr('RLB-140/T-2: ‚🚌 Bus‘ fehlt im Fenster ‚Reiselogbuch einstellen‘', await bus.count() === 1, 'R-5.4')) return;
    await bus.click();
    t.ist('RLB-140/T-2 Bus gewählt', await bus.getAttribute('aria-pressed'), 'true', 'R-5.4');
    await sichern();
    t.ist('RLB-140/T-2 gespeichert', await gespeichert(), ['schiff', 'bus', 'wohnmobil'], 'R-9.1');
    t.ist('RLB-140/T-2 Kopf des Reiselogbuchs', await kopf(), '🚢 Schiff, 🚌 Bus, 🚐 Wohnmobil', 'R-10.5');
  });
  await t.schritt(p, 'RLB-140/T-3 neu starten, Vorschau', async () => {
    await p.reload(); await p.waitForTimeout(500); await oeffnen();
    t.ist('RLB-140/T-3 Kopf nach dem Neustart', await kopf(), '🚢 Schiff, 🚌 Bus, 🚐 Wohnmobil', 'R-10.5');
    await p.evaluate(() => quicklook.preview()); await p.waitForTimeout(600);
    t.ist('RLB-140/T-3 Ausgabe', await p.evaluate(() => [...document.querySelectorAll('.rt td')].find(d => d.textContent.trim() === 'Reisemittel:')?.nextElementSibling.textContent.replace(/\s+/g, ' ').trim()), '🚢 Schiff, 🚌 Bus, 🚐 Wohnmobil', 'R-10.5');
  });
  await p.close();
}
const b = await t.browser();
for (const [ansicht, theme, ruhig, transport, soll, gross] of [
  ['iPhone hoch', 'light', false, ALLE, 'wischt'],              // W1–W4, W6: der Ablauf des Nutzers
  ['iPhone hoch', 'dark', false, ALLE, 'wischt'],               // W7
  ['iPhone hoch', 'light', true, ALLE, 'wischt'],               // W8 ‚Bewegung reduzieren‘
  ['iPhone quer', 'light', false, ALLE, 'egal'],                // W5 quer: wischt nur, wenn es nicht passt
  ['iPhone hoch', 'light', false, ['flug'], 'passt'],           // W5 ein Reisemittel passt
  // W9 iPad: seit 3.81.0 (RLB-141, ein Aufbau für alle Geräte) dieselbe Zeile wie am iPhone; quer wischt sie nur, wenn es nicht passt
  ['iPad quer', 'light', false, ALLE, 'egal'],
  ['iPad hoch', 'dark', false, ALLE, 'wischt'],
  ['iPad quer', 'light', false, ['pkw', 'zug', 'flug'], 'passt'],
  ['iPhone hoch', 'light', false, ALLE, 'passt', true],         // U-2 große Schrift: umbrochen, nichts abgeschnitten – seit 3.81.0 auch am iPhone geprüft
  ['iPad quer', 'light', false, ALLE, 'passt', true]]) {
  const p = await t.seite(b, ansicht, { theme, ...(ruhig ? { reducedMotion: 'reduce' } : {}) });
  t.ort = `${t.ort}${ruhig ? ' Bewegung reduzieren' : ''}${gross ? ' · große Schrift' : ''} · ${transport.length} Reisemittel`;
  if (gross) await p.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.id = 'pruef-text'; s.textContent = 'html { font-size: 28px !important; }'; document.head.append(s); }));
  await p.clock.setFixedTime(new Date('2026-09-02T10:00:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), reise(transport));
  await p.reload(); await p.waitForTimeout(400);
  if (await p.locator('#side.page').isVisible()) { await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await p.waitForTimeout(600); await navFertig(p); }
  await t.schritt(p, 'Reiselogbuch offen', async () => {
    const z = await zeile(p);
    if (!t.wahr('Zeile ‚Reisemittel‘ fehlt im Kopf des Reiselogbuchs', z, 'R-5.4')) return;
    t.wahr(`W9: in der Zeile ‚Reisemittel‘ ist Text abgeschnitten, ohne dass sie wischt`, !z.abgeschnitten, 'R-5.4');
    if (soll === 'passt') {
      t.wahr(`W5/W9: Zeile ‚Reisemittel‘ soll ganz passen, wischt aber (${z.max} px mehr)`, !z.wischt, 'R-5.4');
      // APD-90 U-1, U-2, U-5: Icon und Text bleiben zusammen (große Schrift: umbrochen); U-6 nach dem Drehen; U-3 in der Ausgabe (Vorschau)
      if (ansicht.startsWith('iPad') || gross) {
        const dd = '#app .meta.trip dd[data-pruef]';
        await p.evaluate(() => [...document.querySelectorAll('#app .meta.trip dt')].find(d => d.textContent.startsWith('Reisemittel')).nextElementSibling.dataset.pruef = '');
        t.liste(await checkIconText(p, { sel: dd, lang: gross, where: 'Reisemittel' }));
        if (!gross) {
          const [w, h] = ansicht === 'iPad hoch' ? [1194, 802] : [834, 1162];
          await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(500);
          await p.evaluate(() => [...document.querySelectorAll('#app .meta.trip dt')].find(d => d.textContent.startsWith('Reisemittel')).nextElementSibling.dataset.pruef = '');
          t.liste(await checkIconText(p, { sel: dd, where: 'Reisemittel nach dem Drehen' }));
          await p.evaluate(() => quicklook.preview()); await p.waitForTimeout(500);
          await p.evaluate(() => { const td = [...document.querySelectorAll('.rt td')].find(d => d.textContent.trim() === 'Reisemittel:'); if (td) td.nextElementSibling.dataset.pruef = ''; });
          t.liste(await checkIconText(p, { sel: '.rt td[data-pruef]', where: 'Reisemittel in der Ausgabe' }));
        }
      }
      return;
    }
    if (soll === 'wischt' && !t.wahr('W1: Zeile ‚Reisemittel‘ mit allen Reisemitteln soll seitlich wischen', z.wischt, 'R-5.4')) return;
    if (!z.wischt) return;
    t.wahr('W1: Zeile ‚Reisemittel‘ geht rechts weiter, aber ohne Verlauf am Rand (läuft hart ab)', z.mask, 'R-5.4');
    t.wahr('W2: Zeile ‚Reisemittel‘ geht rechts weiter, aber ohne kleinen Pfeil › am Rand', z.r, 'R-5.4');
    t.wahr('W2: am Anfang der Zeile ‚Reisemittel‘ steht links ein Pfeil ‹', !z.l, 'R-5.4');
    // W3, W4, W6–W8: Mitte, Ende, zurück, Drehen – dieselbe Prüfung wie die Auswahl-Kapsel (K1–K3, K5, K6, K12)
    if (z.pfeile && z.sel) t.liste(await checkKapsel(p, { sel: z.sel, drehen: ansicht === 'iPhone hoch', where: 'Reisemittel-Zeile' }));
    else t.wahr('W3: Zeile ‚Reisemittel‘ ohne Pfeile ‹ › bzw. ohne id der Rollfläche', false, 'R-5.4');
  });
  await p.close();
}
for (const [ansicht, theme] of [['iPhone hoch', 'light'], ['iPhone quer', 'dark'], ['iPad quer', 'light'], ['iPad hoch', 'dark']]) await checkBus(b, ansicht, theme);
// 0072 (Datensicherheit, seit 3.81.0): Reisemittel und Felder eines Tages aus einer neueren Version, die diese nicht kennt, bleiben beim Bearbeiten erhalten
// (3.76.2 löschte ‚Bus‘, wenn nur der Titel geändert wurde).
async function checkUnbekannt(b, ansicht) {
  const p = await t.seite(b, ansicht, { theme: 'light' }); t.ort = `${ansicht} · unbekannte Felder`;
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), [{ id: 'a', title: 'Alt', participants: 'Anna', start: '2026-08-24', end: '2026-08-26', transport: ['zug', 'rakete'], days: { '2026-08-24': { program: 'Alt', neuesFeld: 'bleibt' } } }]);
  await p.reload(); await p.waitForTimeout(400);
  const ok = async () => { await p.waitForTimeout(300); await p.locator('dialog[open] button[value=ok]').first().click(); await p.waitForTimeout(600); };
  await t.schritt(p, 'Titel ändern', async () => { await p.evaluate(() => openTripDialog(getTrip('a'))); await p.fill('#fTitle', 'Neu'); await ok(); });
  await t.schritt(p, 'Tag ändern', async () => { await p.evaluate(() => openDayDialog(getTrip('a'), '2026-08-24')); await p.fill('#fProgram', 'Neu'); await ok(); });
  const r = await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('reiselogbuch.v1')).trips[0]; return [x.title, x.transport.join(), x.days['2026-08-24'].program, x.days['2026-08-24'].neuesFeld]; });
  t.ist('0072 Titel und Verlauf geändert, unbekanntes Reisemittel und unbekanntes Feld erhalten', r, ['Neu', 'zug,rakete', 'Neu', 'bleibt'], 'R-9.3');
  await p.close();
}
for (const ansicht of ['iPad quer', 'iPhone hoch']) await checkUnbekannt(b, ansicht);
await t.ende(b);
