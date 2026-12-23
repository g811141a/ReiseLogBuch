// Reiselogbuch-Test: ablauf-blatt – RLB-99 (seit 3.30.0, AppDesign APD-61 Teil 2, R-4.6; Testfall-Liste AppDesign arbeit/APD-61 Teil 2 Testfall-Liste.md):
// im iPhone-Aufbau ist jedes Fenster außer Meldungen ein Blatt – Erfassen, Reiselogbuch einstellen, Neues Reiselogbuch, Fazit und
// Vorschau; Ziehen schließt, mit Änderungen fragt es wie x (B8–B10 für jedes Fenster mit Eingaben); iPhone hoch und quer, hell und
// dunkel, ‚Bewegung reduzieren‘. Seit 3.47.0 (AppDesign APD-85 Teil 3, Testfall-Liste AppDesign arbeit/APD-85 Teil 3 Testfall-Liste.md
// Z-3): keine festen Pausen mehr – jede Stelle wartet mit warteBis auf ihren Zustand (Menü offen, App aufgebaut, Seitenwechsel fertig,
// Blatt ruht); unter Last waren die Pausen zu kurz (Wackler Sitzung 0061). Seit 3.36.0 (AppDesign APD-72, Testfall-Liste AppDesign arbeit/APD-72 Testfall-Liste.md D-1 bis D-20): am iPad
// dieselben Fälle mit dem Fenster in der Mitte (quer und hoch, hell und dunkel, ‚Bewegung reduzieren‘, Tastatur im Erfassen), Häkchen im
// Erfassen (D-11). Seit 3.37.0 (AppDesign APD-83, APD-72/D-21): am iPad ändert eine Eingabe Breite und Lage nicht – iPad hoch auch
// ‚Neues Reiselogbuch‘ (die Meldung zum überschneidenden Zeitraum erscheint). Aufruf im Repo-Ordner: node tests/ablauf-blatt.mjs
// Seit 3.48.0 (AppDesign APD-85 Teil 5): PRUEF_BLATT=iPhone bzw. iPad prüft nur diese Ansichten (alle.mjs teilt so; ohne: alle).
// Seit 3.60.0 (AppDesign 5.0.0, APD-151 ‚Fenster am iPhone wie am iPad‘; Testfall-Liste AppDesign arbeit/APD-151 Testfall-Liste.md APD-151/M-1 bis M-16,
// arbeit/APD-149 0008 Testfall-Listen v5.md Abschnitt 5 M-17 bis M-19): am iPhone steht jedes Fenster wie am iPad in der Mitte – iPad und iPhone haben
// eine Prüfung (checkSheet): Lage und Höhe, Gleiten, Ziehen, Abdunkelung (Antippen schließt nicht), Meldung darüber, Neuaufbau der Seite (render),
// Drehen hin und zurück, Tastatur (Höhe nach dem Schließen, M-19). Gegenprobe APD-151/M-18: PRUEF_GEGENPROBE=fenster:M-18 – am iPhone wieder unten
// angesetzt, APD-151/M-1 bzw. M-10 rot (fensterGegenprobe).
import * as pw from 'playwright';
import { pruefung, warteBis, navFertig, ruhe } from '../../AppDesign/fassung/5.23.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.23.0/tests/hig.mjs';
import { checkSheet, checkGleiten, gleitenGegenprobe, fensterGegenprobe } from '../../AppDesign/fassung/5.23.0/tests/ablauf.mjs';
// Seit 3.55.0 (AppDesign APD-127, R-1.12; Testfall-Liste AppDesign arbeit/4.57.0 Testfall-Liste.md APD-127/B-1, B-6, B-8): iPhone hoch und iPad quer
// hell – öffnen mit der Feder (Antwortzeit 0,35 s), x ease-in-out 0,25 s (Blatt, Abdunkelung, Seite), nach dem Loslassen der Rest anteilig, Endlagen
// wie ohne Bewegung; ‚Bewegung reduzieren‘: nichts bewegt sich über 200 ms (checkGleiten). Gegenprobe APD-127/B-10: PRUEF_V=heute – APD-127/B-1 rot.
const t = pruefung('ablauf-blatt', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', 'table.days .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const iso = i => new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10);
// APD-85 Teil 3: die Zustände, auf die gewartet wird (statt 150, 400, 600 und 700 ms)
const ruht = sel => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); return !!e && e.getBoundingClientRect().height > 0
  && !document.getAnimations().some(a => a.playState === 'running') && !/(^|\\s)(nav-|sheet-gliding|sheet-dragging)/.test(document.documentElement.className); })()`;
// Höchstzeit 10 s: es geht weiter, sobald der Zustand erreicht ist – die Grenze greift nur, wenn er nie kommt (unter Volllast dauert ein Aufbau Sekunden)
const warte = async (p, bedingung, was) => { const m = await warteBis(p, bedingung, { was, max: 10000 }); if (m) throw new Error(m); };
const days = {}; for (let i = 0; i < 20; i++) days[iso(i)] = { weather: '☀️', program: `Programm ${i + 1}\nzweite Zeile`, comment: '😉 schöner Tag', quarter: 'Hotel Bellevue', place: 'Hafen' };
const trips = [{ id: 'a', title: 'Australien', participants: 'G & A', start: iso(0), end: iso(29), transport: ['flug'], foodColumn: true, moodColumn: true, quarterColumn: true, days }];
const FENSTER = [
  ['Erfassen', p => p.evaluate(d => openDayDialog(db.trips[0], d), iso(2)), '#fProgram', p => p.locator('#fProgram').fill('Programm neu'), '#dlg #dlgOk'],
  ['Reiselogbuch einstellen', p => p.evaluate(() => openTripDialog(db.trips[0])), '#fTitle', p => p.locator('#fTitle').fill('Australien 2')],
  ['Neues Reiselogbuch', p => p.evaluate(() => openTripDialog(null)), '#fTitle', p => p.locator('#fTitle').fill('Japan')],
  ['Fazit', p => p.evaluate(() => openFazitDialog(db.trips[0])), '#fFazit', p => p.locator('#fFazit').fill('Schön war es')],
  ['Vorschau', async p => { await p.click('#shareBtn');
    await warte(p, () => [...document.querySelectorAll('.menu .mi')].some(e => /Vorschau/.test(e.textContent) && e.getBoundingClientRect().height > 0)
      && !document.getAnimations().some(a => a.playState === 'running'), 'Menü ‚Teilen‘ mit ‚Vorschau‘ offen und ruhig'); await p.locator('.menu .mi', { hasText: 'Vorschau' }).click(); }, null, null],
];
const b = await t.browser();
for (const [ansicht, theme, ruhig, auswahl] of [['iPhone hoch', 'light', false, null], ['iPhone quer', 'light', false, null], ['iPhone hoch', 'dark', false, ['Erfassen', 'Vorschau']],
  ['iPhone hoch', 'light', true, ['Erfassen']], ['iPad quer', 'light', false, ['Erfassen', 'Vorschau']], ['iPad hoch', 'light', false, ['Reiselogbuch einstellen', 'Erfassen', 'Neues Reiselogbuch']],
  ['iPad quer', 'dark', false, ['Erfassen']], ['iPad quer', 'light', true, ['Erfassen']]].filter(([a]) => !process.env.PRUEF_BLATT || a.startsWith(process.env.PRUEF_BLATT))) {
  const p = await t.seite(b, ansicht, { theme, ...(ruhig ? { reducedMotion: 'reduce' } : {}) });
  await gleitenGegenprobe(p);   // APD-127/B-10, nur mit PRUEF_V=heute
  await fensterGegenprobe(p);   // APD-151/M-18, nur mit PRUEF_GEGENPROBE=fenster:M-18
  const where = `${t.ort}${ruhig ? ' Bewegung reduzieren' : ''}`; t.ort = where;
  await p.clock.setFixedTime(new Date('2026-09-02T10:00:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await warte(p, `${ruht('#side .side-row')} || ${ruht('#shareBtn')}`, 'App aufgebaut (Seitenleiste oder Reiselogbuch)'); await ruhe(p);
  if (await p.locator('#side.page').isVisible()) { await p.locator('#side .side-row', { hasText: 'Australien' }).click(); await navFertig(p);
    await warte(p, ruht('#shareBtn'), 'Reiselogbuch offen (Seitenwechsel fertig)'); }
  for (const [name, open, field, change, ok] of FENSTER) {
    if (auswahl && !auswahl.includes(name)) continue;
    t.liste(await checkSheet(p, { where: `${where} · ${name}`, open: () => open(p), field, ok, change: change && (() => change(p)), rebuild: () => p.evaluate(() => render()) }));
  }
  // APD-127/B-1, B-6, B-8 (R-1.12): Erfassen ohne Eingaben – iPhone hoch und iPad quer hell, dazu iPhone hoch mit ‚Bewegung reduzieren‘
  if (theme === 'light' && (ansicht === 'iPad quer' ? !ruhig : ansicht === 'iPhone hoch')) await t.schritt(p, 'APD-127 Gleiten', async () =>
    t.liste(await checkGleiten(p, { blatt: () => FENSTER[0][1](p), where })));
  await t.schritt(p, 'Fenster offen', async () => { await FENSTER[0][1](p); await warte(p, ruht('dialog[open]'), 'Fenster offen und ruhig'); });
  await p.screenshot({ path: new URL(`out/blatt-${where.replace(/ /g, '-')}-${t.browserName}.png`, import.meta.url).pathname });
  await p.close();
}
await t.ende(b);
