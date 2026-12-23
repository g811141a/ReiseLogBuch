// Reiselogbuch-Test: ablauf-gefuehrt (seit 3.80.0, AppDesign 5.23.0, APD-139, R-5.2, R-5.6, R-5.10, R-1.8) – einen Tag geführt erfassen (AD-Bean guidedform).
// APD-139/T-7 alle Seiten ausfüllen (Vorschläge, Smileys, ⓧ und Rückgängig, Kilometer, Preis), mit dem Häkchen schließen, normal öffnen: alle Werte da, die Maske sieht aus wie
// ohne geführte Erfassung · APD-139/T-8 ausgeblendete Spalten fehlen als Seiten, ‚Quartier wie Vortag‘ passt sich an, Preis nur auf Wunsch · APD-139/T-9 Ansage je Seite, dazu:
// x auf einer späteren Seite über Escape fragt ‚Änderungen verwerfen‘, danach steht alles wie vorher. iPhone hoch und quer, iPad quer.
// Aufruf im Repo-Ordner: node tests/ablauf-gefuehrt.mjs
import * as pw from 'playwright';
import { pruefung, warteBis, navFertig } from '../../AppDesign/fassung/5.23.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.23.0/tests/hig.mjs';
const t = pruefung('ablauf-gefuehrt', pw, { hig: createCheck({ skipTargets: ['table.days .ln:not(.q) a', '.box.day .ln:not(.q) a'] }), out: new URL('out/', import.meta.url) });
const TAG = '2026-05-05', WEITER = '.ad-guidedform-foot button', ICON = '.ad-guidedform-toggle';
const basis = { participants: 'A', start: '2026-05-03', end: '2026-05-09', transport: ['pkw'] };
const vortag = { '2026-05-04': { program: 'Ankunft', quarter: 'Oaks Hotel', place: 'Sydney, Australien' } };
const TRIPS = [{ ...basis, id: 'a', title: 'Alles', moodColumn: true, foodColumn: true, quarterColumn: true, kmColumn: true, priceOn: true, days: vortag },
  { ...basis, id: 'b', title: 'Wenig', moodColumn: false, foodColumn: false, quarterColumn: false, kmColumn: false, days: {} }];
const b = await t.browser();
for (const [ansicht, theme] of [['iPhone hoch', 'light'], ['iPhone quer', 'dark'], ['iPad quer', 'light']]) {
  const p = await t.seite(b, ansicht, { theme }); t.ort = `${ansicht} ${theme === 'dark' ? 'dunkel' : 'hell'}`;
  p.on('pageerror', e => t.fehler('', `${t.ort}: Skriptfehler ${e.message}`));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), TRIPS);
  await p.reload(); await p.waitForTimeout(500);
  const ruhig = () => warteBis(p, () => !document.getAnimations().some(a => a.playState === 'running'), { max: 3000 });
  const tu = (was, fn) => t.schritt(p, was, async () => { await fn(); await p.waitForTimeout(60); await ruhig(); });
  const auf = async (id, name) => { await tu(name, async () => { await p.evaluate(([id, d]) => openDayDialog(db.trips.find(x => x.id === id), d), [id, TAG]); await navFertig(p); await p.waitForTimeout(300); }); };
  const seite = () => p.evaluate(() => { const h = document.querySelector('.ad-guidedform-title h4'); return [h?.getClientRects().length ? h.textContent : 'Übersicht', document.querySelector('.ad-guidedform-step').textContent, document.querySelector('.ad-guidedform-foot').textContent]; });
  const tag = id => p.evaluate(([id, d]) => db.trips.find(x => x.id === id).days[d] || null, [id, TAG]);
  const maske = () => p.evaluate(() => { const d = document.querySelector('#dlg'); return { text: d.querySelector('.dlg-body').innerText, felder: [...d.querySelectorAll('input, textarea')].filter(f => f.getClientRects().length).map(f => f.id), knoepfe: [...d.querySelectorAll('.dlg-head button')].filter(x => x.getClientRects().length).length }; });

  // APD-139/T-7: geführt ausfüllen
  await auf('a', 'Tag öffnen (APD-139/T-7)');
  const vorher = await maske();
  await tu('‚Geführt erfassen‘ (APD-139/T-7)', () => p.click(ICON));
  t.ist('APD-139/T-7 erste Seite', await seite(), ['Wetter', 'Schritt 1 von 6', 'Überspringen'], 'R-4.6');
  await tu('Wetter wählen', () => p.click('#wx [data-w="☀️"]'));
  t.ist('APD-139/T-7 ausgefüllt heißt es ‚Weiter‘', (await seite())[2], 'Weiter');
  await tu('zu Verlauf', () => p.click(WEITER));
  t.ist('APD-139/T-9 Ansage', await warteBis(p, () => [...document.querySelectorAll('[aria-live]')].some(e => e.textContent === 'Schritt 2 von 6, Verlauf'), { max: 2000 }), null, 'R-1.8');
  await tu('Vorschlag antippen', () => p.locator('#suggest button', { hasText: 'Rundgang durch' }).click());
  t.wahr('APD-139/T-7 der Vorschlag steht im Feld', /^Rundgang durch/.test(await p.inputValue('#fProgram')), 'R-5.2');
  await tu('Verlauf schreiben', () => p.fill('#fProgram', 'Blue Mountains\nSeilbahn'));
  await tu('ⓧ leert das Feld', async () => { await p.focus('#fProgram'); await p.click('.ad-field-clear'); });
  t.ist('APD-139/T-7 nach ⓧ leer', await p.inputValue('#fProgram'), '', 'R-5.6');
  await tu('Rückgängig', () => p.click('.ad-field-clear'));
  t.ist('APD-139/T-7 Rückgängig holt den Text zurück', await p.inputValue('#fProgram'), 'Blue Mountains\nSeilbahn', 'R-5.6');
  await tu('zu Wie war was?', () => p.click(WEITER));
  t.ist('APD-139/T-7 mit dem Cursor im Feld geht er mit ins nächste Feld', await p.evaluate(() => document.activeElement?.id), 'fComment', 'R-4.5');
  await tu('Smiley antippen', () => p.click('#moods [data-m="😊"]'));
  // klein getippt: der Großbuchstabe nach dem Smiley (R-5.2) gilt auch hier
  await tu('Kommentar schreiben', async () => { await p.focus('#fComment'); await p.evaluate(() => { const f = document.querySelector('#fComment'); f.setSelectionRange(f.value.length, f.value.length); }); await p.keyboard.type('schön'); });
  await tu('zu Kilometer', () => p.click(WEITER));
  t.ist('APD-139/T-7 Kilometer', (await seite())[0], 'Gegangene Kilometer');
  await tu('Kilometer eingeben', () => p.fill('#fKmDay', '12,5'));
  await tu('Eingabetaste: zu Essen', () => p.press('#fKmDay', 'Enter'));
  t.ist('APD-139/T-7 Eingabetaste geht weiter', (await seite())[0], 'Essen und Trinken', 'R-5.5');
  await tu('Essen schreiben', () => p.fill('#fFoodText', 'Hard Rock Café – gut'));
  await tu('zu Quartier', () => p.click(WEITER));
  t.ist('APD-139/T-7 letzte Seite', (await seite()).slice(0, 2), ['Quartier', 'Schritt 6 von 6']);
  await tu('Quartier schreiben', async () => { await p.fill('#fQuarter', 'Cambridge Hotel'); await p.fill('#fPlace', 'Katoomba'); await p.fill('#fPrice', '120,00'); });
  await tu('zur Übersicht', () => p.click(WEITER));
  t.ist('APD-139/T-7 Übersicht', await p.evaluate(() => [...document.querySelectorAll('.ad-guidedform-list .irow')].map(z => `${z.querySelector('b').textContent}: ${z.querySelector('small').textContent}`)),
    ['Wetter: ☀️', 'Verlauf: Blue Mountains · Seilbahn', 'Wie war was?: 😊 Schön', 'Gegangene Kilometer: 12,5 km', 'Essen und Trinken: Hard Rock Café – gut', 'Quartier: Cambridge Hotel, Katoomba, 120,00']);
  await tu('Häkchen schließt und speichert', async () => { await p.click('#dlgOk'); await warteBis(p, () => !document.querySelector('#dlg').open, { max: 3000 }); });
  const soll = { weather: '☀️', program: 'Blue Mountains\nSeilbahn', comment: '😊 Schön', sameQuarter: false, quarter: 'Cambridge Hotel', place: 'Katoomba', noMap: false, food: 'Hard Rock Café – gut', price: 120, km: 12.5 };
  t.ist('APD-139/T-7 gespeichert', await tag('a'), x => x && Object.entries(soll).every(([k, v]) => (x[k] ?? false) === v), 'R-5.10');
  await auf('a', 'Tag normal öffnen (APD-139/T-7)');
  const nachher = await maske();
  t.ist('APD-139/T-7 normal geöffnet: die gewohnte Maske mit allen Werten', [nachher.felder, nachher.knoepfe, await p.inputValue('#fProgram'), await p.inputValue('#fComment'), await p.inputValue('#fKmDay'), await p.inputValue('#fPrice')],
    [vorher.felder, vorher.knoepfe, soll.program, soll.comment, '12,5', '120,00'], 'R-5.10');

  // APD-139/T-8: ‚Quartier wie Vortag‘ in der geführten Erfassung
  await tu('geführt, zur Seite Quartier (APD-139/T-8)', async () => { await p.click(ICON); await p.click('.ad-guidedform-step'); await p.locator('.ad-guidedform-list .irow', { hasText: 'Quartier' }).click(); });
  await tu('‚Quartier wie Vortag‘ (APD-139/T-8)', () => p.locator('.check.chip', { hasText: 'Quartier wie Vortag' }).click());
  t.ist('APD-139/T-8 ‚Quartier wie Vortag‘: Werte vom Vortag, gesperrt, ohne Preis', await p.evaluate(() => { const q = document.querySelector('#fQuarter'); return [q.value, q.disabled, document.querySelector('#qPrice').getClientRects().length]; }), ['Oaks Hotel', true, 0], 'R-5.4');
  // APD-139/T-9: Escape wirkt auch auf einer späteren Seite wie das x und fragt; Verwerfen stellt den Tag wieder her
  await tu('Escape auf der sechsten Seite', async () => { await p.evaluate(() => document.activeElement?.blur()); await p.keyboard.press('Escape'); await warteBis(p, () => !!document.querySelector('.pop'), { max: 2000 }); });
  t.ist('APD-139/T-9 Escape fragt, das Fenster bleibt offen', [await p.locator('.pop').count(), await p.evaluate(() => document.querySelector('#dlg').open)], [1, true], 'R-4.4');
  await tu('‚Änderungen verwerfen‘', async () => { await p.locator('.pop button', { hasText: 'Änderungen verwerfen' }).click(); await warteBis(p, () => !document.querySelector('#dlg').open, { max: 3000 }); });
  t.ist('APD-139/T-9 nach ‚Änderungen verwerfen‘ steht der Tag wie vorher', await tag('a'), x => x && x.quarter === 'Cambridge Hotel' && !x.sameQuarter, 'R-5.10');

  // APD-139/T-8: ausgeblendete Spalten fehlen
  await auf('b', 'Tag ohne Zusatzspalten öffnen (APD-139/T-8)');
  await tu('geführt ohne Zusatzspalten (APD-139/T-8)', async () => { await p.click(ICON); await p.click('.ad-guidedform-step'); });
  t.ist('APD-139/T-8 nur die Seiten der gezeigten Spalten', await p.evaluate(() => [...document.querySelectorAll('.ad-guidedform-list .irow b')].map(x => x.textContent)), ['Wetter', 'Verlauf'], 'R-5.4');
  await p.close();
}
await t.ende(b);
