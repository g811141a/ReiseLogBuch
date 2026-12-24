// Reiselogbuch-Test: ablauf-abspielen – AppDesign APD-31 (seit 3.26.0; Testfall-Liste AppDesign arbeit/APD-26 APD-31 APD-34 Testfall-Liste.md
// Abschnitt 2.3, APD-34/M-1 bis APD-34/M-6, und Abschnitt 10, APD-34/F-11): jede Messdatei des Reiselogbuchs in AppDesign/tests/messungen/ wird
// nachgespielt (tests/abspielen.mjs) – Kopf- und Suchzeile und Fokus wie am Gerät gemessen; nach ‚tippen kosten‘ steht das Feld
// Gesamtausgaben über der Tastatur (APD-35, am Gerät bis 3.25.1 darunter). APD-34/M-5: dieselbe Messung um 20 px verschoben muss rot werden.
// Aufruf im Repo-Ordner: node tests/ablauf-abspielen.mjs
import * as pw from 'playwright';
import { readFileSync, readdirSync } from 'node:fs';
import { fingerTipp } from '../../AppDesign/fassung/5.24.0/tests/tippen.mjs';
import { pruefung } from '../../AppDesign/fassung/5.24.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.24.0/tests/hig.mjs';
import { safariModell } from '../../AppDesign/fassung/5.24.0/tests/safari.mjs';
import { lies, ansicht, spieleAb, schritte } from '../../AppDesign/fassung/5.24.0/tests/abspielen.mjs';
import { sucheAuf, textGroesseSetzen } from '../../AppDesign/fassung/5.24.0/tests/ablauf.mjs';
import { navFertig, ruhe } from '../../AppDesign/fassung/5.24.0/tests/pruefe.mjs';
// seit 3.57.6 (AppDesign APD-135/Z-14, W-54): Grundregeln nach jedem Schritt (hig) – vorher prüfte t.schritt hier keine
const t = pruefung('ablauf-abspielen', pw, { hig: createCheck(), out: new URL('out/', import.meta.url) });
const APP = new URL('../index.html', import.meta.url).href, ORDNER = new URL('../../AppDesign/tests/messungen/', import.meta.url);
const days = {}; for (let i = 0; i < 40; i++) days[new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10)] = { weather: '☀️', program: 'Programm ' + i, quarter: 'Hotel ' + i, ...(i % 3 ? {} : { place: 'Sydney' }) };   // Suche ‚Sydne…‘ findet jeden 3. Tag
const trips = [{ id: 'a', title: 'Australien', participants: 'Anna', start: '2026-08-24', end: '2026-10-02', transport: ['flug'], days }];
// Je Messdatei: bis wohin nachgespielt wird (danach nur noch das Beenden der Messung im Menü); aufbau = seit der Messung geänderter
// Aufbau – seit 3.26.1 (AppDesign 4.28.1, R-2.4) ist die Kopfzeile am iPhone quer niedrig, die Suchzeile steht 29 px höher (33 statt 62)
// Seit 3.36.0 (RLB-103): das Beenden der Messung im Menü spielt spieleAb nicht mehr nach – bis nur noch, wo die Messung vorher endet
const EINSTELLUNG = { '2026-10-19 iPhone quer Suche Fenster Gesamtausgaben.txt': { bis: 133000, aufbau: { such: -29 } },
  // seit 3.30.2: Messung einer Geste (P-69/3) – das Feld bekam den Fokus ohne ‚tippen‘-Zeile, Zeigerbewegungen spielt abspielen.mjs
  // nicht nach; der gemessene Zug am Rand ist in checkSheet B19 nachgebaut (‚erst nach oben, dann nach unten‘)
  '2026-10-24 iPhone hoch Blatt Zug am Rand.txt': { aus: true },
  // seit 3.47.1 (AppDesign APD-109, P-90): Messung ‚Titel antippen‘ am iPad – ‚tippen -‘ ist dort der Titel, kein Tag; der Ablauf ist in
  // bausteine-pruefseite (Teil titel-oben) im Safari-Modell ‚Klick nur mit Hörer‘ nachgebaut
  '2026-11-02 iPad quer Titel antippen Messmodus.txt': { aus: true },
  // seit 3.52.0: P-97/6 – zeigt Tipps auf die Sperrschicht (nachgespielt in bausteine-pruefseite, Teil schicht-oben, AppDesign APD-118/X-8); Kopf- und Suchzeile stehen
  // darin still (die ersten 30 s nur die Startliste – die Gegenprobe APD-34/M-5 fände nichts)
  '2026-11-06 iPhone quer Mehr-Menü oberer Rand.txt': { aus: true },
  // seit 3.69.0 (AppDesign APD-169/T-7): Messung der Tastatur quer (Verzug, Höhe, Verschiebung) – das Modell prüft der eigene Block unten; die Fenster des Tages
  // öffnet sie über Tage, die mit den eigenen Daten anders liegen (‚tippen -‘), und wischt im Fenster (nicht aufgezeichnet)
  '2026-12-13 iPhone quer Tastatur Ort Programm.txt': { aus: true } };
// Ziele ohne id: ‚button‘ = Reiselogbuch in der Liste, ‚-‘ = ein sichtbarer Tag (öffnet das Fenster des Tages). Ist mit den eigenen
// Daten kein Tag zu sehen (am Gerät endete der Inhalt kürzer), wird der letzte Tag in den Inhalt gerollt – inh wird nicht verglichen.
const tagSichtbar = async p => {
  const sel = await p.evaluate(() => { const r = document.querySelector('#app > .rolle').getBoundingClientRect();
    const d = [...document.querySelectorAll('#app [data-day]')].find(e => { const b = e.getBoundingClientRect(); return b.height && b.top >= r.top && b.bottom <= r.bottom; });
    const e = d || [...document.querySelectorAll('#app [data-day]')].filter(x => x.getClientRects().length).at(-1);
    if (!d) e?.scrollIntoView({ block: 'end' });
    return e ? `#app [data-day="${e.dataset.day}"]` : null; });
  if (sel) await p.click(sel);
};
// seit 3.36.0 (RLB-103) je Messung der Reihe nach: ‚button‘ auch ‚Änderungen verwerfen‘, ‚-‘ auch die Fläche hinter einem Menü
const schliesseMenue = p => p.evaluate(() => document.querySelector('.layer')?.click());
// seit 3.41.0 (AppDesign APD-91): die Lupe der Messungen (searchBtn) gibt es nicht mehr – nachgespielt öffnet ‚Suchen‘ im Mehr-Menü die
// Suche, ist sie offen, schließt sie das x ‚Suche beenden‘ (wie früher das zweite Antippen der Lupe)
const lupe = async p => (await p.locator('#search').count()) ? p.click('#sclose') : sucheAuf(p);
const ZIELE = { '2026-10-26 iPhone quer Blatt Ort Quartier.txt': { button: ['#side .side-row[data-id="a"]', '.pop button.danger'], '-': [tagSichtbar, schliesseMenue]  },
  // seit 3.52.0 (AppDesign APD-118): P-97/6 – ‚-‘ ist die Fläche hinter dem Mehr-Menü (den Tipp ohne Klick am oberen Rand spielt bausteine-pruefseite, Teil schicht-oben, nach)
  '2026-11-06 iPhone quer Mehr-Menü oberer Rand.txt': { button: ['#side .side-row[data-id="a"]'], '-': [schliesseMenue] } };
const ziele = datei => ({ button: ['#side .side-row[data-id="a"]'], '-': [tagSichtbar], searchBtn: lupe, ...ZIELE[datei] });
const woerter = { search: 'Sydney', fPlace: 'Perth', kosten: '4850123456' };
// APD-34/F-11: nach dem Antippen von Gesamtausgaben (und jeder Eingabe dort) steht das Feld ganz über der Tastatur
const nachSchritt = async (p, s) => {
  if (!/^(tippen kosten|eingabe )/.test(s.ereignis) || !await p.evaluate(() => document.activeElement?.id === 'kosten')) return [];
  const r = await p.evaluate(() => { const o = visualViewport.offsetTop, k = document.getElementById('kosten').getBoundingClientRect(), re = document.querySelector('#app > .rolle').getBoundingClientRect();
    return { oben: Math.round(k.top - o), unten: Math.round(k.bottom - o), rolle: Math.round(re.top - o), kb: Math.round(visualViewport.height) }; });
  // R-4.5: 16 px über der Tastatur; reicht der Platz nicht (Suchzeile offen), ganz sichtbar direkt unter der Suchzeile
  const eng = r.unten - r.oben > r.kb - 16 - r.rolle;
  return (eng ? r.unten > r.kb || Math.abs(r.oben - r.rolle) > 1 : r.unten > r.kb - 16 + 1)
    ? [`APD-34/F-11 Gesamtausgaben nicht ganz über der Tastatur (${r.oben}–${r.unten} px, Inhalt ab ${r.rolle} px, Tastatur ab ${r.kb} px), R-4.5`] : [];
};
// RLB-103 (AppDesign APD-77/F-12 bis APD-77/F-14): spieleAb erkennt das Beenden der Messung im Mehr-Menü – nur am Ende, mit der Marke
// ‚! messung beendet‘ genau dort
{ const kopf = '# Messung · Reiselogbuch 3.36.0 · AppDesign 4.38.0 · iPhone · Home-Bildschirm · 402×874 @3 · hell · 2026-10-26T00:00:00.000Z · Kontrast normal · Bewegung normal · Text l 17\n'
    + 't      sy     inh    sh     ih     vh     vt     vvtop  kopf   such   tag    lkopf  lsuch  lroll  fokus  lage\n';
  const zeile = (t, e) => `${t} 0 - 402 402 402 0 0 0 - - - - - - quer${e ? '   ! ' + e : ''}`;
  const datei = (...e) => lies(kopf + [zeile(1, 'start'), ...e.map((x, i) => zeile(1000 * (i + 1), x))].join('\n') + '\n# Ende nach 9 s\n');
  const nach = (...e) => schritte(datei(...e)).map(s => s.ereignis).join(' · ') || '–';
  t.ist('APD-77/F-12 Ende der Messung (tippen sideMore, tippen button) wird nicht nachgespielt', nach('tippen back', 'tippen sideMore', 'tippen button'), 'tippen back', 'RLB-103');
  t.ist('APD-77/F-13 Menü mitten in der Messung wird nachgespielt', nach('tippen sideMore', 'tippen button', 'tippen back', 'tippen sideMore', 'tippen button'), 'tippen sideMore · tippen button · tippen back', 'RLB-103');
  t.ist('APD-77/F-14 Ende mit ‚! messung beendet‘', nach('tippen back', 'tippen sideMore', 'tippen button', 'messung beendet', 'tippen back'), 'tippen back', 'RLB-103');
  t.ist('APD-77/F-14 Marke ohne Menü davor', nach('tippen back', 'messung beendet', 'tippen dlgX'), 'tippen back', 'RLB-103');
  t.ist('RLB-103 ‚klick unterdrückt … (Feld fPlace)‘ zählt wie ‚tippen fPlace‘', nach('neu fokussiert fPlace', 'klick unterdrückt div (Feld fPlace)'), 'tippen fPlace', 'RLB-103'); }
const b = await t.browser();
const dateien = readdirSync(ORDNER).filter(f => f.endsWith('.txt')).sort();
for (const datei of dateien) {
  const m = lies(readFileSync(new URL(encodeURIComponent(datei), ORDNER), 'utf8'));
  if (!m.app.startsWith('Reiselogbuch')) continue;
  // Seit 3.28.0: Messungen ohne Kopf- und Suchzeile (z. B. ‚Ränder‘ aus P-63/9 – nur Startliste und Menü, für die sicheren Ränder)
  // haben nichts nachzuspielen; ihr Schritt ‚button‘ ist ‚Messung beenden‘ im Menü, nicht eine Kachel
  if (!m.zeilen.some(z => z.kopf != null || z.such != null) || EINSTELLUNG[datei]?.aus) continue;
  for (const gegenprobe of [false, true]) {
    const p = await t.seite(b, ansicht(m));
    t.ort = `${datei.replace(/\.txt$/, '')}${gegenprobe ? ' (Gegenprobe APD-34/M-5)' : ''}`;
    await p.goto(APP);
    await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: x })), trips);
    await p.reload(); await p.waitForTimeout(400);
    await safariModell(p, m.lage === 'quer' ? 'iPhone quer' : 'iPhone hoch');
    const { bis = Infinity, aufbau = {} } = EINSTELLUNG[datei] || {};
    if (gegenprobe) {   // APD-34/M-5: Suchzeile (ohne Suche in der Messung: Kopfzeile) 20 px verschoben – das Nachspielen muss das finden
      const k = m.zeilen.some(z => z.such != null) ? 'such' : 'kopf';
      const f = await spieleAb(p, m, { ziele: ziele(datei), woerter, bis: Math.min(bis ?? Infinity, 30000), verschiebe: { ...aufbau, [k]: (aufbau[k] ?? 0) + 20 } });
      t.wahr('APD-31/M-5 Gegenprobe: eine um 20 px verschobene Messung bleibt beim Nachspielen grün', f.some(x => x.includes(k === 'such' ? 'Suchzeile' : 'Kopfzeile')), 'APD-31');
    } else {
      t.liste(await spieleAb(p, m, { ziele: ziele(datei), woerter, bis, verschiebe: aufbau, nachSchritt: s => nachSchritt(p, s), where: t.ort }));
      await t.schritt(p, 'nach dem Nachspielen', async () => {});
    }
    await p.close();
  }
}
// APD-169/T-7 (seit 3.69.0, AppDesign 5.12.0; Messung AppDesign arbeit/APD-169/messung-2026-12-13-0007.txt, als tests/messungen/2026-12-13 iPhone quer
// Tastatur Ort Programm.txt, Auswertung arbeit/APD-169 0041 Auswertung Messung quer.md): das Safari-Modell iPhone quer ergibt die Werte der Messung – je
// ‚focus fPlace‘ die erste ‚vv resize‘ danach: Verzug (gemessen 99–128 ms, Modell aufVerzug 100), sichtbare Höhe (110 = 402 − 292) und Safaris Verschiebung
// (scrollY und offsetTop 37 px, Regel ‚bis zur Mitte‘); danach steht die Kopfzeile wie gemessen bei 0 und --vv-top gleicht die Verschiebung aus. Wie am
// Gerät: 874 × 402, Text xl, Feld beim Antippen dort, wo der Finger aufsetzte (‚zeiger down … touch fPlace‘). ‚Programm‘ (26 px) nicht: wie hoch das Feld am
// Gerät war, zeigt die Messung nicht. Seit 3.78.0 (AppDesign APD-186) zweimal: mit dem Schatten des Felds vom Tag der Messung (28 px weich; sein Rand nach oben bestimmt, wie weit
// das Feld vor der Tastatur rollt, fokusRand in ui.js) gelten die gemessenen Werte unverändert; mit dem heutigen Schatten steht das Feld ganz sichtbar über der Tastatur und
// Safari verschiebt höchstens so weit wie gemessen.
for (const heute of [false, true]) { const datei = '2026-12-13 iPhone quer Tastatur Ort Programm.txt', m = lies(readFileSync(new URL(encodeURIComponent(datei), ORDNER), 'utf8'));
  const gemessen = [];
  m.zeilen.forEach((z, i) => { if (z.ereignis !== 'focus fPlace') return;
    const v = m.zeilen.slice(i + 1).find(x => x.ereignis === 'vv resize'), d = m.zeilen.slice(0, i).reverse().find(x => /^zeiger down \d+ \d+ touch fPlace/.test(x.ereignis));
    if (v && d) gemessen.push({ dt: v.t - z.t, vh: v.vh, sy: v.sy, y: +d.ereignis.split(' ')[3] }); });
  t.wahr(`APD-169/T-7 ${datei}: Messung mit ‚focus fPlace‘ und ‚vv resize‘ gefunden`, gemessen.length >= 3, 'R-4.5');
  const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
  const soll = { dt: median(gemessen.map(g => g.dt)), vh: median(gemessen.map(g => g.vh)), sy: median(gemessen.map(g => g.sy)), y: median(gemessen.map(g => g.y)) };
  const p = await t.seite(b, { viewport: { width: Math.max(m.breite, m.hoehe), height: Math.min(m.breite, m.hoehe) }, isMobile: true, hasTouch: true });
  t.ort = `APD-169/T-7 ${datei.replace(/\.txt$/, '')}${heute ? ' · heutiger Schatten' : ''}`;
  try {
    await p.goto(APP);
    await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
    await p.reload(); await p.waitForTimeout(400);
    await textGroesseSetzen(p, (m.zusatz || '').match(/Text (\w+)/)?.[1] || null);
    if (await p.locator('#side .side-row[data-id="a"]').isVisible()) { await p.locator('#side .side-row[data-id="a"]').click(); await navFertig(p); }
    await p.locator('#app [data-day]').first().click(); await p.waitForSelector('#dlg[open] #fPlace'); await p.waitForTimeout(700); await ruhe(p);
    if (!heute) await p.addStyleTag({ content: '#dlg #fPlace { box-shadow: 0 3px 28px rgba(0,0,0,.16) !important; }' });
    await safariModell(p, 'iPhone quer', { auto: true });
    await p.evaluate(y => { const f = document.getElementById('fPlace'), c = f.closest('.dlg-body'), r = f.getBoundingClientRect(); c.scrollTop += (r.top + r.height / 2) - y;
      const L = window.__t7 = []; document.addEventListener('focusin', e => { if (e.target === f) L.push({ e: 'focus', t: performance.now() }); }, true);
      visualViewport.addEventListener('resize', () => L.push({ e: 'vv resize', t: performance.now(), vh: Math.round(visualViewport.height), sy: Math.round(scrollY) })); }, soll.y);
    await p.waitForTimeout(300);
    // ohne Grundregeln: bei offener Tastatur hat Safari die Seite absichtlich verschoben (scrollY 37, wie gemessen) – R-2.1 meldete das als Rollen der Seite
    await fingerTipp(p, '#fPlace'); await p.waitForTimeout(900);
    const ist = await p.evaluate(() => { const L = window.__t7, f = L.find(x => x.e === 'focus'), v = L.find(x => x.e === 'vv resize'), o = visualViewport.offsetTop;
      return { dt: f && v ? Math.round(v.t - f.t) : null, vh: v?.vh ?? null, sy: v?.sy ?? null, kopf: Math.round(document.querySelector('#app .ad-navigationbar').getBoundingClientRect().top - o),
        vvtop: Math.round(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--vv-top')) || 0), oben: Math.round(o), feld: (r => r.top - o >= 0 && r.bottom - o <= visualViewport.height)(document.getElementById('fPlace').getBoundingClientRect()) }; });
    // ± 60 ms (seit dem 3. Start des Prüflaufs 3.69.0, Möglichkeit b im Fenster gewählt 17.12.2026, AppDesign arbeit/APD-169 0042 Ursache Prüflauf.md): nach dem Fokus
    // ist der Hauptthread 30–50 ms beschäftigt, jeder Zeitgeber kommt so viel später – mit ± 30 ms wackelte APD-169/T-7 an der Grenze (126–142 ms)
    t.ist(`APD-169/T-7 Verzug Fokus → Tastatur wie gemessen (${gemessen.map(g => g.dt).join(', ')} ms) ± 60 ms (ist ${ist.dt} ms)`, ist.dt != null && Math.abs(ist.dt - soll.dt) <= 60, true, 'R-4.5');
    t.ist('APD-169/T-7 sichtbare Höhe bei offener Tastatur wie gemessen', ist.vh, soll.vh, 'R-4.5');
    if (heute) t.ist(`APD-169/T-7 Feld ganz über der Tastatur, Verschiebung höchstens wie gemessen (${ist.sy} von ${soll.sy} px)`, { feld: ist.feld, sy: ist.sy != null && ist.sy <= soll.sy + 2 }, { feld: true, sy: true }, 'R-4.5');
    else t.ist(`APD-169/T-7 Safaris Verschiebung (scrollY) wie gemessen ± 2 px (${soll.sy} px)`, ist.sy != null && Math.abs(ist.sy - soll.sy) <= 2, true, 'R-4.5');
    t.ist('APD-169/T-7 danach Kopfzeile bei 0 und --vv-top gleich der Verschiebung (wie gemessen)', { kopf: ist.kopf, vvtop: ist.vvtop === ist.oben }, { kopf: 0, vvtop: true }, 'R-4.5');
  } finally { await p.close(); }
}
t.wahr('APD-31/M-6 keine Messdatei des Reiselogbuchs gefunden', dateien.length > 0, 'APD-31');
await t.ende(b);
