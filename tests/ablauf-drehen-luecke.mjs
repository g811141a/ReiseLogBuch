// Reiselogbuch-Test: ablauf-drehen-luecke (seit 3.56.3) – AppDesign APD-133 ‚Nach dem Drehen steht der Inhalt am Ende‘ (Befund und Testfall-Liste
// AppDesign arbeit/APD-133 Befund Drehen.md, APD-133/B-1 bis B-4; B-5 Gegenprobe: gegen AppDesign 4.59.2 wird B-1 rot; B-6 prüfen die
// bestehenden Abläufe zu R-8.1). Die Lücke: das Fenster hat schon die neue Größe, das Ereignis resize dafür ist noch nicht angekommen, und das
// von der Zwischengröße geplante Wiederherstellen (restoreTop, ui.js) läuft genau dazwischen – im WebKit der Prüfumgebung unter Last gemessen
// (Sitzung 0119). Fest nachgebildet: resize zurückhalten, Größe ändern, restoreTop wie der Zeitgeber aufrufen, resize nachliefern.
// Aufruf im Repo-Ordner: node tests/ablauf-drehen-luecke.mjs
import * as pw from 'playwright';
import { pruefung, navFertig } from '../../AppDesign/fassung/5.22.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.22.0/tests/hig.mjs';
import { textGroesseSetzen } from '../../AppDesign/fassung/5.22.0/tests/ablauf.mjs';
const t = pruefung('ablauf-drehen-luecke', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', 'table.days .ln:not(.q) a', '.ilist .ln.q a'] }), out: new URL('out/', import.meta.url) });
const tage = {}; for (let i = 0; i < 30; i++) tage[new Date(Date.UTC(2026, 7, 1 + i)).toISOString().slice(0, 10)] = { weather: '☀️', program: 'Programm ' + i, quarter: 'Hotel ' + (i >> 2), place: 'Cairns', km: i % 5 };
const trips = [{ id: 'a', title: 'Australien', participants: 'G & A', start: '2026-08-01', end: '2026-08-30', transport: ['flug'], foodColumn: true, moodColumn: true, quarterColumn: true, kmColumn: true, quarterList: true, days: tage }];
const APP = new URL('../index.html', import.meta.url).href;
const start = async p => {
  // resize zurückhalten: der Hörer wird vor allen Skripten der Seite angemeldet (addInitScript) – er läuft vor den Hörern der App und von ui.js
  // (Chromium ruft die Hörer am Fenster in der Reihenfolge der Anmeldung, auch die der Einfangphase)
  await p.addInitScript(() => { window.__halt = false; window.__gehalten = 0; addEventListener('resize', e => { if (window.__halt) { window.__gehalten++; e.stopImmediatePropagation(); } }, true); });
  await p.clock.setFixedTime(new Date('2026-08-12T10:00:00'));
  await p.goto(APP);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await p.waitForTimeout(400); await navFertig(p);
};
const lage = p => p.evaluate(() => {
  const a = document.querySelector('#app'), edge = document.querySelector('#bar')?.getBoundingClientRect().bottom ?? 0;
  const kante = x => { const th = x.closest('table')?.tHead?.querySelector('th'); return th && getComputedStyle(th).position === 'sticky' ? Math.max(edge, th.getBoundingClientRect().bottom) : edge; };
  const oben = [...a.querySelectorAll('[data-day]')].find(x => x.getClientRects().length && x.getBoundingClientRect().bottom > kante(x) + 2)?.dataset.day ?? null;
  return { tabelle: !!a.querySelector('table.days:not(.static)'), oben, y: Math.round(AD.scrollview.y), rest: Math.round(AD.scrollview.remaining), fenster: [innerWidth, innerHeight] };
});
const rolleZu = (p, iso) => p.evaluate(iso => { const e = document.querySelector(`#app [data-day="${iso}"]`); const r = document.querySelector('#app > .rolle');
  r.scrollTop += e.getBoundingClientRect().top - document.querySelector('#bar').getBoundingClientRect().bottom - 2; }, iso);
// Drehen mit Lücke: Zwischengröße wie gewohnt (resize kommt an, ihre Zeitgeber laufen ab); dann die Zielgröße ohne resize, das geplante
// Wiederherstellen läuft in der Lücke, erst danach kommt resize an. Gibt zurück, ob die Lücke bestand (Größe neu, App noch nicht umgebaut).
const dreheMitLuecke = async (p, ziel) => {
  await p.setViewportSize({ width: 1000, height: 1000 }); await p.waitForTimeout(600);
  const vorher = (await lage(p)).tabelle;
  await p.evaluate(() => { window.__halt = true; window.__gehalten = 0; });
  await p.setViewportSize(ziel);
  await p.waitForFunction(w => innerWidth === w, ziel.width);
  await p.waitForTimeout(150);
  const l = await lage(p), gehalten = await p.evaluate(() => window.__gehalten);
  await p.evaluate(() => AD.restoreTop());   // wie der Zeitgeber von ui.js (zwei Bilder bzw. 350 ms nach dem resize der Zwischengröße)
  await p.waitForTimeout(100);
  await p.evaluate(() => { window.__halt = false; dispatchEvent(new Event('resize')); });
  await p.waitForTimeout(800);
  return gehalten > 0 && l.fenster[0] === ziel.width && l.tabelle === vorher;
};
const QUER = { width: 1194, height: 802 }, HOCH = { width: 834, height: 1162 };
const b = await t.browser();
{ // B-1, B-2: 20.08. oben, Seitenleiste aus und ein (APD-97/L-3), dann drehen mit Lücke nach quer und zurück
  const p = await t.seite(b, 'iPad hoch', { theme: 'light' }); t.ort = 'iPad hoch hell';
  await start(p);
  await rolleZu(p, '2026-08-20'); await p.waitForTimeout(300);
  await p.locator('#sideHide').click(); await p.waitForTimeout(700); await navFertig(p);
  await p.locator('[data-side-toggle]').first().click(); await p.waitForTimeout(700); await navFertig(p);
  const vor = (await lage(p)).oben;
  t.ist('APD-133/B-1 Vorbereitung: oben steht der 20.08.', vor, '2026-08-20', 'R-8.1');
  let luecke; await t.schritt(p, 'B-1 drehen mit Lücke nach quer', async () => { luecke = await dreheMitLuecke(p, QUER); });
  let l = await lage(p);
  t.ist('APD-133/B-1 Vorbereitung: Lücke bestand (neue Größe ohne resize, App noch nicht umgebaut)', luecke, true, 'R-8.1');
  t.ist('APD-133/B-1 quer nach der Lücke: Tabelle, oberster Tag bleibt', [l.tabelle, l.oben], [true, vor], 'R-8.1');
  await t.schritt(p, 'B-2 drehen mit Lücke nach hoch', async () => { luecke = await dreheMitLuecke(p, HOCH); });
  l = await lage(p);
  t.ist('APD-133/B-2 Vorbereitung: Lücke bestand', luecke, true, 'R-8.1');
  t.ist('APD-133/B-2 hoch nach der Lücke: Kästen, oberster Tag bleibt', [l.tabelle, l.oben], [false, vor], 'R-8.1');
  // danach ohne Lücke weiterdrehen: das Gedächtnis ist nicht hängen geblieben
  await t.schritt(p, 'B-2 danach drehen ohne Lücke', async () => { await p.setViewportSize(QUER); await p.waitForTimeout(700); });
  l = await lage(p);
  t.ist('APD-133/B-2 danach ohne Lücke nach quer: oberster Tag bleibt', [l.tabelle, l.oben], [true, vor], 'R-8.1');
  await p.close();
}
{ // APD-192 (seit 3.77.0, Wackler hig Text 23 in WebKit): bei Text 23 schaltet die neue Breite den Aufbau um (ts-um, ResizeObserver → keepPlace), bevor resize
  // ankommt – oben bleibt der gemerkte Tag, nicht der, der in der schon gedrehten Seite gerade oben liegt. APD-192/T-1 hoch → quer, APD-192/T-2 zurück
  const p = await t.seite(b, 'iPad hoch', { theme: 'dark' }); t.ort = 'iPad hoch dunkel, Text 23';
  await start(p); await textGroesseSetzen(p, 'xxxl'); await p.waitForTimeout(500);
  await p.addStyleTag({ content: '* { overflow-anchor: none !important; }' });   // wie Safari: kein Rollanker des Browsers
  const um = () => p.evaluate(() => document.documentElement.classList.contains('ts-um'));
  for (const [nr, ziel, soll] of [['APD-192/T-1', QUER, false], ['APD-192/T-2', HOCH, true]]) {
    await rolleZu(p, '2026-08-20'); await p.waitForTimeout(400);
    const vor = (await lage(p)).oben;
    t.ist(`${nr} Vorbereitung: Aufbau untereinander`, await um(), !soll, 'R-1.10');
    let frueh, gehalten;
    await t.schritt(p, `${nr} drehen, der Aufbau schaltet vor resize um`, async () => {
      await p.evaluate(() => { window.__halt = true; window.__gehalten = 0; });
      await p.setViewportSize(ziel); await p.waitForFunction(w => innerWidth === w, ziel.width); await p.waitForTimeout(250);
      frueh = await um(); gehalten = await p.evaluate(() => window.__gehalten);
      await p.evaluate(() => { window.__halt = false; dispatchEvent(new Event('resize')); }); await p.waitForTimeout(800);
    });
    t.ist(`${nr} Vorbereitung: umgeschaltet, bevor resize ankam`, [frueh, gehalten > 0], [soll, true], 'R-8.1');
    t.ist(`${nr} oberster Tag bleibt`, (await lage(p)).oben, vor, 'R-8.1');
  }
  await p.close();
}
{ // B-3: am Ende des Inhalts – Ende bleibt Ende
  const p = await t.seite(b, 'iPad hoch', { theme: 'light' }); t.ort = 'iPad hoch hell, am Ende';
  await start(p);
  await p.evaluate(() => AD.scrollview.to(1e6)); await p.waitForTimeout(400);
  let luecke; await t.schritt(p, 'B-3 am Ende drehen mit Lücke nach quer', async () => { luecke = await dreheMitLuecke(p, QUER); });
  let l = await lage(p);
  t.ist('APD-133/B-3 quer: Lücke bestand, Ende bleibt Ende', [luecke, l.rest <= 2, l.y > 0], [true, true, true], 'R-8.1');
  await t.schritt(p, 'B-3 am Ende drehen mit Lücke nach hoch', async () => { luecke = await dreheMitLuecke(p, HOCH); });
  l = await lage(p);
  t.ist('APD-133/B-3 hoch: Lücke bestand, Ende bleibt Ende', [luecke, l.rest <= 2, l.y > 0], [true, true, true], 'R-8.1');
  await p.close();
}
{ // B-4: ganz oben – bleibt ganz oben
  const p = await t.seite(b, 'iPad hoch', { theme: 'light' }); t.ort = 'iPad hoch hell, ganz oben';
  await start(p);
  await p.evaluate(() => AD.scrollview.to(0)); await p.waitForTimeout(400);
  let luecke; await t.schritt(p, 'B-4 ganz oben drehen mit Lücke nach quer', async () => { luecke = await dreheMitLuecke(p, QUER); });
  let l = await lage(p);
  t.ist('APD-133/B-4 quer: Lücke bestand, bleibt ganz oben', [luecke, l.y], [true, 0], 'R-8.1');
  await t.schritt(p, 'B-4 ganz oben drehen mit Lücke nach hoch', async () => { luecke = await dreheMitLuecke(p, HOCH); });
  l = await lage(p);
  t.ist('APD-133/B-4 hoch: Lücke bestand, bleibt ganz oben', [luecke, l.y], [true, 0], 'R-8.1');
  await p.close();
}
// Seit 3.78.0 (AppDesign APD-136/Y-46): viele Einträge bei großer Schrift – 30 Tage, Text xxxl und ax5 (ab AX1 auch quer Kästen): in der Mitte bleibt der
// oberste Tag beim Drehen oben, auch nach dem Zurückdrehen; am Ende bleibt Ende. iPad und iPhone.
for (const [name, dev, groessen] of [['iPad', 'iPad hoch', [QUER, HOCH]], ['iPhone', 'iPhone hoch', [{ width: 874, height: 402 }, { width: 402, height: 812 }]]]) for (const stufe of ['xxxl', 'ax5']) {
  const p = await t.seite(b, dev, { theme: 'light' }); t.ort = `${name} hell, Text ${stufe}`;
  await start(p); await textGroesseSetzen(p, stufe); await navFertig(p);
  t.ist('APD-136/Y-46 Vorbereitung: Textgröße gesetzt', await p.evaluate(() => document.documentElement.dataset.ts), stufe, 'R-8.1');
  if (name === 'iPhone' && !(await p.locator('#app [data-day]').first().isVisible())) { await p.locator('#side .side-row').first().click(); await p.waitForTimeout(700); await navFertig(p); }
  await rolleZu(p, '2026-08-20'); await p.waitForTimeout(400);
  const vor = (await lage(p)).oben;
  t.ist('APD-136/Y-46 Vorbereitung: oben steht der 20.08.', vor, '2026-08-20', 'R-8.1');
  for (const [i, ziel] of [...groessen, ...groessen].entries()) {
    await t.schritt(p, `Y-46 Text ${stufe}, Drehen ${i + 1}`, async () => { await p.setViewportSize(ziel); await p.waitForTimeout(800); });
    t.ist(`APD-136/Y-46 nach Drehen ${i + 1} (${ziel.width} × ${ziel.height}): oberster Tag bleibt`, (await lage(p)).oben, vor, 'R-8.1');
  }
  await p.evaluate(() => AD.scrollview.to(1e6)); await p.waitForTimeout(400);
  for (const [i, ziel] of groessen.entries()) {
    await p.setViewportSize(ziel); await p.waitForTimeout(800);
    const l = await lage(p); t.ist(`APD-136/Y-46 am Ende, Drehen ${i + 1}: Ende bleibt Ende`, [l.rest <= 2, l.y > 0], [true, true], 'R-8.1');
  }
  await p.close();
}
await t.ende(b);
