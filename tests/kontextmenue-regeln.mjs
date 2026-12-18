// Allgemeine Prüfung der Kontextmenüs (AppDesign/tests/kontextmenue.mjs, R-4.2) – verschiedene Listenlängen, iPad und iPhone.
// Aufruf im Repo-Ordner: node tests/kontextmenue-regeln.mjs. Meldet Fehler mit Rückgabewert (seit 3.12.0, pruefe.mjs).
// Seit 3.69.1 (AppDesign 5.12.1, APD-135/B-3.3 Möglichkeit b, Nachweis-Tabelle arbeit/APD-135 0043 Baustein-Anteil Nachweis-Tabelle.md in AppDesign): ohne die
// Liste mit 3 Einträgen – die prüft die Prüfseite von AppDesign (Teil menue, 3 Einträge in 4 Ansichten) mit Gegenprobe pruefseite:listeRueckt (APD-135/T-25);
// es bleiben die Kacheln der App in Listen mit 6 bis 12 Einträgen (Liste rollt, Kachel am Rand).
import * as pw from 'playwright';
import { pruefung, textSeite } from '../../AppDesign/fassung/5.12.1/tests/pruefe.mjs';
import { checkContextMenus } from '../../AppDesign/fassung/5.12.1/tests/kontextmenue.mjs';
const t = pruefung('kontextmenue-regeln', pw, { out: new URL('out/', import.meta.url) });
const b = await t.browser();
// Teilbar nach Gerät (Lauf-Werkzeug, Testfall-Liste APD-5/B-5): PRUEF_GERAET=iPad oder iPhone, ohne Angabe beide.
const geraet = process.env.PRUEF_GERAET || '';
for (const [w, h, dev] of [[393, 852, 'iPhone hoch'], [852, 393, 'iPhone quer'], [1180, 820, 'iPad quer'], [820, 1180, 'iPad hoch']]) for (const n of [6, 8, 9, 12]) {   // 3 Einträge: abgedeckt durch Prüfseite menue, Gegenprobe pruefseite:listeRueckt (APD-135/B-3.3)
  if (geraet && !dev.startsWith(geraet)) continue;
  t.ort = `${dev}, ${n} Einträge`;
  const trips = Array.from({ length: n }, (_, i) => ({ id: 't' + i, title: 'Reise ' + (i + 1), participants: 'A', start: `${2026 - i}-06-01`, end: `${2026 - i}-06-10`, transport: ['pkw'], days: {} }));
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true, isMobile: w < 700 || h < 500 });
  p.on('pageerror', e => t.fehler('', `Skriptfehler der Seite: ${e.message}`));
  await textSeite(p);   // seit 3.50.0: Gegenproben der Maße und Texte (AppDesign APD-40/B-3, B-4)
  await p.clock.setFixedTime(new Date('2026-06-05T10:00:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300);
  // iPhone: Start in der Startliste (R-7.2, seit 3.15.0)
  if (!(w < 700 || h < 500) && (await p.locator('#side').isHidden())) { await p.click('[data-side-toggle]'); await p.waitForTimeout(250); }
  t.liste(await checkContextMenus(p, t.ort));
  await p.close();
}
await t.ende(b);
