// Allgemeine Prüfung ‚Backup erstellen‘ und ‚Backup laden‘ (AppDesign/tests/backup.mjs, R-9.1, R-9.2) – iPad und iPhone, hell und dunkel.
// Aufruf im Repo-Ordner: node tests/backup-regeln.mjs. Meldet Fehler mit Rückgabewert (seit 3.12.0, pruefe.mjs).
import * as pw from 'playwright';
import { pruefung } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.26.0/tests/hig.mjs';
import { checkBackup, checkBackupAlt, checkBackupGeraet, checkSpeicherVoll, checkSpeicherUnlesbar, checkZweiFenster, backupLaden } from '../../AppDesign/fassung/5.26.0/tests/backup.mjs';
import { checkHinweisBreite } from '../../AppDesign/fassung/5.26.0/tests/ablauf.mjs';
const trips = [{ id: 'a', title: 'Australien', participants: 'Anna', start: '2026-08-24', end: '2026-09-05', transport: ['flug'], days: { '2026-08-24': { program: 'Sydney' } } }];
const hig = createCheck();
const t = pruefung('backup-regeln', pw, { hig, out: new URL('out/', import.meta.url) });
const b = await t.browser();
// seit 3.55.0 (AppDesign APD-116, R-10.8: Dateiname im Fenster ‚Backup‘, checkDateiname in checkBackup) auch iPad hoch – vier Lagen
// seit 3.57.7 (AppDesign APD-138): am iPad steht der Name in einer Zeile (D-1, D-2, D-7, D-8 in checkDateiname), dazu checkHinweisBreite (iPad quer hell)
for (const [w, h, dev] of [[1194, 802, 'iPad quer'], [834, 1162, 'iPad hoch'], [402, 812, 'iPhone hoch'], [874, 402, 'iPhone quer']]) for (const cs of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: w < 700 || h < 500, colorScheme: cs, acceptDownloads: true });
  const p = await ctx.newPage(); t.ort = `${dev} ${cs === 'light' ? 'hell' : 'dunkel'}`;
  p.on('pageerror', e => t.fehler('', `Skriptfehler der Seite: ${e.message}`));
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300);
  t.liste(await checkBackup(p, { menu: '#sideMore', list: 'trips', where: t.ort }));
  // seit 3.57.7 (AppDesign APD-138/D-3 bis D-6, D-9, D-10, R-10.8): Breite nach Dateiname am iPad – kurz, sehr lang, Text 53, schmal, drehen, Gegenprobe
  if (dev === 'iPad quer' && cs === 'light') t.liste(await checkHinweisBreite(p, { where: t.ort }));
  // seit 3.57.7 (AppDesign APD-135/S-9, S-10, R-3.3): Backup aus dem Mehr-Menü – nach dem Teilen baut renderSide die Seitenleiste neu auf, während das
  // Fenster ‚Backup‘ offen ist; die gehaltene Mehr-Schaltfläche bleibt blau (AD-Bean sourcehighlight, refresh) und ist nach dem Schließen nicht mehr blau
  if (dev === 'iPad quer' && cs === 'light') {
    await p.evaluate(() => { localStorage.setItem('reiselogbuch.v1', JSON.stringify({ ...JSON.parse(localStorage.getItem('reiselogbuch.v1')), settings: {} })); });
    await p.reload(); await p.waitForTimeout(400);
    await p.evaluate(() => { const n = navigator; Object.defineProperty(n, 'canShare', { value: () => true, configurable: true, writable: true });
      Object.defineProperty(n, 'share', { value: () => Promise.resolve(), configurable: true, writable: true }); document.querySelector('#sideMore').__alt = true; });
    await p.click('#sideMore'); await p.locator('.menu .mi', { hasText: 'Backup erstellen' }).click();
    await p.waitForSelector('#msg[open]', { timeout: 4000 }).catch(() => {});
    const r = await p.evaluate(() => { const m = document.querySelector('#sideMore'); return { offen: AD.msg.open, neu: !!m && !m.__alt, blau: !!m?.classList.contains('on') }; });
    t.wahr(`APD-135/S-9 Backup aus dem Mehr-Menü: Fenster offen ${r.offen}, Seitenleiste neu aufgebaut ${r.neu}, Mehr-Schaltfläche blau ${r.blau}`, r.offen && r.neu && r.blau, 'R-3.3');
    if (r.offen) { await p.click('#msg [data-x]'); await p.waitForTimeout(400); }
    t.wahr('APD-135/S-9 nach dem Schließen ist die Mehr-Schaltfläche nicht mehr blau', !await p.evaluate(() => document.querySelector('#sideMore')?.classList.contains('on')), 'R-3.3');
  }
  // seit 3.60.0 (AppDesign 5.0.0, APD-145/T-8): ein Backup aus Reiselogbuch 3.59.3 (AppDesign 4.71.1) lädt mit ‚Ersetzen‘ mit denselben Daten
  if (dev === 'iPad quer' && cs === 'light') t.liste(await checkBackupAlt(p, { list: 'trips', schluessel: 'reiselogbuch.v1', vorlage: new URL('alt-3.59.3.json', import.meta.url), where: t.ort }));
  // seit 3.68.0 (AppDesign 5.11.0, APD-142/T-27, T-32; AD-Beans backup und storage): ‚Letztes Backup‘ bleibt beim Laden (Abgleichen und Ersetzen);
  // Speicher voll – ‚Speichern fehlgeschlagen‘, false, der Speicher bleibt
  if (dev === 'iPad quer' && cs === 'light') {
    t.liste(await checkBackupGeraet(p, { list: 'trips', schluessel: 'reiselogbuch.v1', where: t.ort }));
    t.liste(await checkSpeicherVoll(p, { schluessel: 'reiselogbuch.v1', where: t.ort }));
    // seit 3.76.3 (0072): ein unlesbarer Speicher wird nie still überschrieben
    t.liste(await checkSpeicherUnlesbar(p, { list: 'trips', schluessel: 'reiselogbuch.v1', where: t.ort }));
    // seit 3.82.0 (AppDesign APD-196): zwei offene Fenster überschreiben sich nicht
    t.liste(await checkZweiFenster(p, { list: 'trips', sub: 'days', schluessel: 'reiselogbuch.v1', where: t.ort }));
  }
  await t.schritt(p, 'nach Backup erstellen und laden', async () => {});   // Grundregeln im Endzustand
  await ctx.close();
}
// seit 3.68.0 (AppDesign 5.11.0, APD-142/T-28, Ereignis load der AD-Bean backup): nach dem Laden bleibt ‚Abgleichen‘ in der Ansicht (Reiselogbuch und
// Rollstand des Inhalts bleiben), ‚Ersetzen‘ beginnt wie beim Start (Rollstand wie nach dem Neuladen – Sprung zum ersten offenen Tag). iPad quer hell,
// ein laufendes Reiselogbuch mit 61 Tagen, Inhalt ans Ende gerollt.
{
  const lang = { id: 'l', title: 'Sommerreise', participants: 'Anna', start: '2026-07-01', end: '2026-08-30', transport: ['pkw'],
    days: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`2026-07-${String(i + 1).padStart(2, '0')}`, { program: `Tag ${i + 1}` }])) };
  const ctx = await b.newContext({ viewport: { width: 1194, height: 802 }, hasTouch: true, colorScheme: 'light', acceptDownloads: true });
  const p = await ctx.newPage(); t.ort = 'iPad quer hell · APD-142/T-28';
  p.on('pageerror', e => t.fehler('', `Skriptfehler der Seite: ${e.message}`));
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: t })), [lang, ...trips]);
  await p.reload(); await p.waitForTimeout(500);
  const lage = () => p.evaluate(() => ({ titel: document.querySelector('#bar .ad-navigationbar-title')?.textContent.trim() || '', top: Math.round(document.querySelector('#rolle')?.scrollTop ?? -1) }));
  const start = await lage();
  await p.evaluate(() => { const r = document.querySelector('#rolle'); r.scrollTop = r.scrollHeight; r.dispatchEvent(new Event('scroll')); }); await p.waitForTimeout(400);
  const unten = await lage();
  t.wahr(`APD-142/T-28 Ausgang: ‚Sommerreise‘ offen und ans Ende gerollt (Start ${JSON.stringify(start)}, unten ${JSON.stringify(unten)})`, start.titel === 'Sommerreise' && unten.top - start.top > 200, 'R-9.2');
  const datei = await p.evaluate(() => JSON.stringify({ ...JSON.parse(localStorage.getItem('reiselogbuch.v1')), savedAt: Date.now() - 3600e3, savedOn: 'iPhone' }));
  t.wahr('APD-142/T-28 Abgleichen: Abfrage', await backupLaden(p, { content: datei, wahl: 'Abgleichen' }), 'R-9.2');
  const nachAbgleich = await lage();
  t.ist('APD-142/T-28 nach ‚Abgleichen‘ bleibt die Ansicht (Reiselogbuch, Rollstand)', nachAbgleich, x => x.titel === 'Sommerreise' && Math.abs(x.top - unten.top) <= 2, 'R-9.2');
  t.wahr('APD-142/T-28 Ersetzen: Abfrage', await backupLaden(p, { content: datei, wahl: 'Ersetzen' }), 'R-9.2');
  const nachErsetzen = await lage();
  t.ist(`APD-142/T-28 nach ‚Ersetzen‘ wie beim Start (Rollstand ${start.top} wie nach dem Neuladen)`, nachErsetzen, x => x.titel === 'Sommerreise' && Math.abs(x.top - start.top) <= 2, 'R-9.2');
  await t.schritt(p, 'nach Abgleichen und Ersetzen', async () => {});
  await ctx.close();
}
await t.ende(b);
