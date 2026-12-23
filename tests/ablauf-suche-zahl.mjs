// Reiselogbuch-Test: ablauf-suche-zahl (seit 3.79.0, AppDesign 5.22.0, APD-189, R-2.3, RLB-92, RLB-93) – seit die AD-Bean searchfield sucht, filtert und zählt,
// bleiben Treffer und Tage gleich wie bis 3.78.0. Die alte Rechnung (tripFinds, matchesSearch, hitCount, dayText aus 3.78.0) steht hier als Vergleich.
// APD-189/T-1 ‚N Treffer‘ je Reiselogbuch · APD-189/T-2 gezeigte Tage – 60 gewürfelte Reiselogbücher (feste Folge) × 78 Begriffe: mehrere Wörter, „genaue Folge“, Akzente,
// Smileys (Hautton, Familie), Uhrzeiten, Links, &, <, ausgeblendete Spalten · APD-189/T-3 am Bildschirm: ‚1 von N‘ im Reiselogbuch = ‚N Treffer‘ in der Liste = Markierungen ·
// APD-189/T-4 ⌘F und ‚Suchen‘ im Menü · APD-189/T-5 Gegenprobe: zählt die Bean im gespeicherten statt im gezeichneten Text (html fehlt), wird T-1 rot.
// Aufruf im Repo-Ordner: node tests/ablauf-suche-zahl.mjs
import * as pw from 'playwright';
import { pruefung, navFertig } from '../../AppDesign/fassung/5.23.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.23.0/tests/hig.mjs';
const t = pruefung('ablauf-suche-zahl', pw, { hig: createCheck({ skipTargets: ['table.days .ln:not(.q) a', '.box.day .ln:not(.q) a'] }), out: new URL('out/', import.meta.url) });
const W = ['Rundgang', 'Hafen', 'Café', 'Cafe', 'São Paulo', 'Straße', 'Strasse', '9:30', '14:05 Uhr', '09.30', 'Müller', 'Ärger', 'ab 10 Uhr', '10-12 Uhr', '😊', '👍', '👍🏽', '🥘', '☕️', 'Hotel', 'am See',
  'A & B', '<b>', '"Zitat"', '1.234,50', 'km', 'https://www.example.org/pfad?q=see', 'Freetour', 'Weiterfahrt nach', 'Ωmega', 'e\u0301te\u0301', 'été', '👨‍👩‍👧', '– Pause', '- Punkt', '• Liste', '5 €',
  'Donaudampfschifffahrtsgesellschaftskapitänsmütze'];
const TERMS = [...new Set([...W, ...W.map(w => [...w].slice(0, 2).join('')), 'hafen see', '"am See"', '„am See“', 'cafe hotel', 'uhr 9', 'e', 'a', '30', ':', '.', 'see hotel "a & b"', 'amp', 'br', '„', 'quot', 'schifffahrt'].map(x => x.trim()).filter(Boolean))];
let seed = 7; const rnd = n => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) >>> 9) % n;
const satz = () => Array.from({ length: 1 + rnd(6) }, () => W[rnd(W.length)]).join([' ', ' ', ', ', '\n', '; '][rnd(5)]);
const TRIPS = Array.from({ length: 60 }, (_, i) => { const x = { id: 't' + i, title: 'Reise ' + i, participants: 'A', start: `${1960 + i}-05-03`, end: `${1960 + i}-05-09`, transport: ['pkw'],
  moodColumn: rnd(3) > 0, foodColumn: rnd(3) > 0, quarterColumn: rnd(3) > 0, days: {} };
  for (let d = 3; d <= 9; d++) if (rnd(4)) x.days[`${1960 + i}-05-0${d}`] = { program: satz(), comment: satz(), food: satz(), quarter: rnd(2) ? satz().replace(/\n/g, ' ') : '', place: rnd(2) ? W[rnd(W.length)] : '' };
  return x; });
// Vergleich in der Seite; alt: die Rechnung von 3.78.0
const vergleich = ({ terms, ohneHtml }) => {
  const dayText = (trip, iso) => { const e = rawEntry(trip, iso), q = quarterOf(trip, iso), c = cols(trip);
    return [e.program, c.mood && e.comment, c.food && e.food, c.quarter && q.name, c.quarter && q.place].filter(Boolean).join('\n'); };
  const finds = (trip, term) => AD.findsAll(tripDays(trip).map(iso => dayText(trip, iso)).join('\n'), AD.searchWords(term));
  const tage = (trip, term) => finds(trip, term) ? tripDays(trip).filter(iso => AD.findsAny(dayText(trip, iso), AD.searchWords(term))) : [];
  const zahl = (trip, term) => { const c = cols(trip); let html = '';
    for (const iso of tage(trip, term)) { const e = rawEntry(trip, iso), q = quarterOf(trip, iso);
      html += linesHtml(programItems(e.program), term) + (c.mood ? linesHtml(commentItems(e.comment), term) : '') + (c.food ? foodHtml(foodItems(e.food, q.place), term) : '') + (c.quarter ? quarterHtml(q, term) : ''); }
    return (html.match(/<mark>/g) || []).length; };
  const s = ohneHtml ? AD.createSearchfield(document.createElement('div'), { ...searched, fields: (trip, iso) => searched.fields(trip, iso).map(f => f.text) }) : AD.createSearchfield(document.createElement('div'), searched);
  s.active = true;
  const out = { n: 0, treffer: 0, zahl: [], tage: [] };
  for (const raw of terms) { s.text = raw; const term = raw.trim().toLocaleLowerCase('de');
    for (const trip of db.trips) { const a = zahl(trip, term), n = s.resultCountOf(trip), ta = tage(trip, term).join(), tn = s.visibleEntries(trip).join();
      out.n++; if (a) out.treffer++;
      if (a !== n) out.zahl.push(`${trip.id} ‚${raw}‘: ${n} statt ${a}`);
      if (ta !== tn) out.tage.push(`${trip.id} ‚${raw}‘: ${tn} statt ${ta}`); } }
  return { ...out, zahl: out.zahl.slice(0, 5), tage: out.tage.slice(0, 5), falsch: out.zahl.length };
};
const b = await t.browser();
for (const [ansicht, theme] of [['iPad quer', 'light'], ['iPhone hoch', 'dark']]) {
  const p = await t.seite(b, ansicht, { theme }); t.ort = `${ansicht} ${theme === 'dark' ? 'dunkel' : 'hell'}`;
  p.on('pageerror', e => t.fehler('', `${t.ort}: Skriptfehler ${e.message}`));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 't1' }, trips: x })), TRIPS);
  await p.reload(); await p.waitForTimeout(500);
  const phone = await p.evaluate(() => AD.isPhone());
  if (!phone) {
    const r = await p.evaluate(vergleich, { terms: TERMS });
    t.ist(`APD-189/T-1 ‚N Treffer‘ wie bis 3.78.0 (${r.n} Vergleiche, ${r.treffer} mit Treffern)`, r.zahl, [], 'R-2.3');
    t.ist('APD-189/T-2 gezeigte Tage wie bis 3.78.0', r.tage, [], 'R-2.3');
    t.wahr('APD-189/T-1 genug Vergleiche mit Treffern', r.treffer > 500);
    t.wahr('APD-189/T-5 Gegenprobe: im gespeicherten Text gezählt weicht die Zahl ab', (await p.evaluate(vergleich, { terms: TERMS, ohneHtml: true })).falsch > 0);
  }
  // APD-189/T-3: am Bildschirm – Liste filtern, das erste Reiselogbuch öffnen: ‚1 von N‘ = ‚N Treffer‘ = gelbe Stellen in den Tagen
  for (const term of ['cafe', '„am See“ hotel', '👍', '30 uhr', 'a & b']) {
    if (phone && await p.locator('#back').isVisible()) { await p.click('#back'); await navFertig(p); }
    // APD-189/T-4: ⌘F öffnet in der Startliste (iPhone) die Suche in allen, am iPad über das Menü
    if (!await p.locator('#lsearch').isVisible()) {
      if (phone) await p.keyboard.press('Meta+f'); else { await p.click('#sideMore'); await p.locator('.menu .mi').first().click(); }
      await p.waitForTimeout(400);
      t.wahr(`APD-189/T-4 ${phone ? '⌘F in der Startliste' : '‚Suchen‘ zuerst im Menü der Seitenleiste'} öffnet die Suche in allen`, await p.locator('#lsearch').isVisible(), 'R-4.7');
    }
    await p.locator('#lsearch').fill(term); await p.waitForTimeout(400);
    const row = p.locator('#side .side-row').first(), n = parseInt(await row.locator('.hits').textContent(), 10);
    if (term === 'cafe') await t.schritt(p, 'Suche in der Liste', async () => {});
    await row.click(); await navFertig(p); await p.waitForTimeout(700);
    const d = await p.evaluate(() => ({ zahl: document.querySelector('#scount').textContent, marks: document.querySelectorAll('table.days:not(.static) mark, #pdays mark').length }));
    t.ist(`APD-189/T-3 ‚${term}‘: ‚1 von N‘ = ‚N Treffer‘ = Markierungen`, d, { zahl: `1 von ${n}`, marks: n }, 'R-2.3');
  }
  // APD-189/T-4: im offenen Reiselogbuch gilt ⌘F der Suche im Reiselogbuch, nicht der Liste
  await p.click('#sclose'); await p.waitForTimeout(300); await p.keyboard.press('Meta+f'); await p.waitForTimeout(300);
  t.ist('APD-189/T-4 ⌘F im offenen Reiselogbuch', await p.evaluate(() => document.activeElement?.id), 'search', 'R-4.7');
  await p.close();
}
await t.ende(b);
