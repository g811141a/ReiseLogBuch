// Ablauf-Test: Seitenleiste (iPad) bzw. Startliste (iPhone) behält ihre Position, der gewählte Eintrag bleibt sichtbar
// (P-21/2); auf dem iPhone schließt das erste Wischen bei offener Suche nur die Tastatur, die Seite bleibt stehen (R-2.1).
// Aufruf im Repo-Ordner: node tests/ablauf-seitenleiste-position.mjs
import * as pw from 'playwright';
import { pruefung, navFertig, ruhe } from '../../AppDesign/fassung/5.19.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.19.0/tests/hig.mjs';
import { langDruecken, sucheAuf, checkGleiten, gleitenGegenprobe } from '../../AppDesign/fassung/5.19.0/tests/ablauf.mjs';
// Seit 3.55.0 (AppDesign APD-127, R-1.12; Testfall-Liste AppDesign arbeit/4.57.0 Testfall-Liste.md APD-127/B-4, B-8): iPad quer und hoch – die Seitenleiste
// gleitet ein mit der Feder (Antwortzeit 0,35 s), aus ease-in-out 0,25 s, Endlagen wie ohne Bewegung (checkGleiten). Gegenprobe APD-127/B-10:
// PRUEF_V=heute – APD-127/B-4 rot.
// Meldet Fehler mit Rückgabewert, Grundregeln nach den Schritten (seit 3.12.0, pruefe.mjs).
const t = pruefung('ablauf-seitenleiste-position', pw, { hig: createCheck({ skipTargets: ['table.days .ln:not(.q) a', '.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const G = (p, name) => t.schritt(p, name, async () => {});   // Grundregeln im aktuellen Zustand

const APP = new URL('../index.html', import.meta.url).href;
const trips = Array.from({ length: 14 }, (_, i) => ({ id: 't' + i, title: 'Reise ' + (i + 1), participants: 'A', start: `${2026 - i}-06-01`, end: `${2026 - i}-06-10`, transport: ['pkw'], days: { [`${2026 - i}-06-02`]: { program: 'Stadt ' + i } } }));
const errors = { push: (...m) => m.forEach(x => t.fehler('', x)) };   // Meldungen werden Fehler (pruefe.mjs)
const check = (ok, text) => { if (!ok) errors.push(text); };
const b = await t.browser();
// Sichtbar = ganz innerhalb der Liste und über der Backup-Kachel
const visible = p => p.evaluate(() => {
  const list = document.querySelector('#side .side-list'), cur = list?.querySelector('.side-row.current');
  if (!cur) return false;
  const lr = list.getBoundingClientRect(), r = cur.getBoundingClientRect(), t = document.querySelector('#side .bhint').getBoundingClientRect();
  return r.top >= lr.top - 1 && r.bottom <= Math.min(lr.bottom, t.top) + 1;
});
for (const [w, h, dev] of [[1180, 820, 'iPad quer'], [820, 1180, 'iPad hoch'], [393, 852, 'iPhone']]) {
  // seit 3.57.6 (AppDesign APD-135/Z-17, C-31): t.seite – erst damit wirken die Bedienungshilfen des Teils ‚Bedienungshilfen‘ (Kontrast, ‚Bewegung
  // reduzieren‘, Bewegungswächter R-1.9) und die Textgröße (PRUEF_TEXT); vorher öffnete b.newPage die Seite ohne sie
  const p = await t.seite(b, { viewport: { width: w, height: h }, isMobile: w < 700 });
  await gleitenGegenprobe(p);   // APD-127/B-10, nur mit PRUEF_V=heute
  p.on('pageerror', e => errors.push(`${dev}: ${e.message}`));
  await p.clock.setFixedTime(new Date('2026-06-05T10:00:00'));
  await p.goto(APP);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300);   // iPhone: Start in der Startliste (R-7.2, seit 3.15.0)
  if (dev === 'iPad hoch' && await p.locator('#side').isHidden()) { await p.click('#sideShow, [aria-label="Seitenleiste einblenden"]'); await p.waitForTimeout(250); }
  // Ganz nach unten wischen und den untersten Eintrag wählen
  await p.locator('#side .side-list').evaluate(l => { l.scrollTop = l.scrollHeight; });
  await p.waitForTimeout(150);
  await p.locator('#side .side-row', { hasText: 'Reise 14' }).click(); await p.waitForTimeout(350); await navFertig(p);
  if (w < 700) { await p.click('#back'); await p.waitForTimeout(250); }
  // seit 3.43.0 (AppDesign APD-97): auch hoch bleibt die Seitenleiste nach der Auswahl stehen (fest neben dem Inhalt)
  check(await p.locator('#side').isVisible(), `${dev}: Seitenleiste nach der Auswahl nicht mehr da`);
  check(await p.locator('#side .side-row.current').textContent().then(t => t.includes('Reise 14')), `${dev}: gewählter Eintrag nicht blau`);
  check(await visible(p), `${dev}: gewählter Eintrag nach dem Öffnen nicht mehr sichtbar (Liste nach oben gesprungen)`);
  t.ort = dev; await G(p, 'Reise 14 gewählt');
  // APD-127/B-4, B-8 (R-1.12): Seitenleiste aus und wieder ein
  if (w >= 700) { errors.push(...await checkGleiten(p, { seitenleiste: { aus: '[aria-label="Seitenleiste ausblenden"]', ein: '[aria-label="Seitenleiste einblenden"]' }, where: dev }));
    await G(p, 'APD-127/B-4 Seitenleiste aus und ein'); }
  await p.close();
}
// iPhone: Kontextmenü (lange drücken) linksbündig unter der Kachel, reicht der Platz nicht, darüber – ganz sichtbar über der Backup-Kachel (R-8.1) –
// für die oberste und die unterste sichtbare Kachel; seit 3.57.10 (AppDesign APD-143/L-9) bleibt die Liste dabei stehen, die Erwartung ‚unter der
// Kachel‘ ist ‚unter oder über‘.
{
  const p = await t.seite(b, { viewport: { width: 393, height: 852 }, isMobile: true });   // seit 3.57.6: t.seite (APD-135/Z-17, C-31)
  await p.clock.setFixedTime(new Date('2026-06-05T10:00:00'));
  await p.goto(APP);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300); await ruhe(p);   // Start in der Startliste (R-7.2); seit 3.57.6 warten, bis die Seite ruht (mit Bedienungshilfen, APD-135/Z-17)
  for (const which of ['oberste', 'unterste']) {
    const id = await p.evaluate(w => { const t = document.querySelector('#side .bhint').getBoundingClientRect().top, lt = document.querySelector('#side .side-list').getBoundingClientRect().top;
      let rows = [...document.querySelectorAll('#side .side-row')].filter(r => { const b = r.getBoundingClientRect(); return b.top >= lt - 1 && b.bottom <= t; });
      // seit 3.35.0: bei großer Schrift passt womöglich keine Kachel ganz hinein – dann zählt, wessen Anfang zu sehen ist
      if (!rows.length) rows = [...document.querySelectorAll('#side .side-row')].filter(r => { const b = r.getBoundingClientRect(); return b.top >= lt - 1 && b.top < t - 20; });
      return (w === 'oberste' ? rows[0] : rows[rows.length - 1]).dataset.id; }, which);
    const row = p.locator(`#side .side-row[data-id="${id}"]`), rb = await row.boundingBox();
    { const m = await langDruecken(p, { x: rb.x + 40, y: rb.y + 20 }, { ms: 700, offen: '.menu' }); if (m) t.fehler('R-4.2', m, `Kontextmenü (${which})`); }   // seit 3.56.3 (AppDesign APD-85 Teil 6): Warten auf die Endlage statt fester Pause
    const g = await p.evaluate(id => { const r = document.querySelector(`#side .side-row[data-id="${id}"]`).getBoundingClientRect(), m = document.querySelector('.menu').getBoundingClientRect(),
      t = document.querySelector('#side .bhint').getBoundingClientRect(), l = document.querySelector('#side .side-list').getBoundingClientRect();
      // seit 3.35.0 (AppDesign APD-43 Teil 2): bei großer Schrift ist das Menü so breit wie der Bildschirm minus Rand (B1) – dann zählt das
      // als linksbündig; passen Kachel und Menü zusammen nicht über die Backup-Kachel, darf die Kachel oben hinausrücken
      const breit = m.width >= innerWidth - 2 * r.left - 1, passt = r.height + m.height <= t.top - l.top;
      return { below: m.top >= r.bottom - 1 || m.bottom <= r.top + 1, left: Math.abs(m.left - r.left) < 2 || breit, aboveTile: m.bottom <= t.top + 1, rowVisible: r.top >= l.top - 1 || !passt, inView: m.top >= 0 && m.bottom <= innerHeight }; }, id);
    check(g.below, `iPhone: Kontextmenü (${which} Kachel) weder unter noch über der Kachel`);
    check(g.left, `iPhone: Kontextmenü (${which} Kachel) nicht linksbündig`);
    check(g.aboveTile && g.inView, `iPhone: Kontextmenü (${which} Kachel) nicht ganz über der Backup-Kachel sichtbar`);
    check(g.rowVisible, `iPhone: Kachel (${which}) nach dem Verschieben nicht mehr sichtbar`);
    t.ort = 'iPhone hoch'; await G(p, `Kontextmenü ${which} Kachel`);
    if (which === 'unterste') await p.screenshot({ path: new URL('out/iphone-kontextmenue-unten.png', import.meta.url).pathname });
    await p.mouse.click(380, 840); await p.waitForTimeout(200);
  }
  await p.close();
}
// iPhone: Suche offen, Inhalt wischen → Tastatur schließt (Suchfeld verliert den Fokus), Leiste bleibt stehen
{
  const p = await t.seite(b, { viewport: { width: 393, height: 852 }, isMobile: true });   // seit 3.57.6: t.seite (APD-135/Z-17, C-31)
  await p.clock.setFixedTime(new Date('2026-06-05T10:00:00'));
  await p.goto(APP);
  await p.evaluate(t => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: {}, trips: t })), trips);
  await p.reload(); await p.waitForTimeout(300); await ruhe(p);   // seit 3.57.6 warten, bis die Seite ruht (APD-135/Z-17)
  // Start in der Startliste (R-7.2, seit 3.15.0) – das Startreiselogbuch daraus öffnen
  await p.locator(`#side .side-row[data-id="${await p.evaluate(() => pickStartTrip().id)}"]`).click(); await p.waitForTimeout(300); await navFertig(p);
  await sucheAuf(p); await p.waitForTimeout(150); await p.fill('#search', 'Stadt'); await p.waitForTimeout(300);
  check(await p.evaluate(() => document.activeElement?.id === 'search'), 'iPhone: Suchfeld hat keinen Fokus');
  const top0 = await p.locator('.ad-navigationbar').evaluate(e => e.getBoundingClientRect().top);
  const blocked = await p.evaluate(() => { const t = document.querySelector('#pdays') || document.getElementById('app'); // WebKit unter Linux kennt new Touch() nicht – dann ein touchmove-Ereignis ohne Touch-Liste (die App braucht nur das Ereignis).
    let ev; try { const touch = new Touch({ identifier: 1, target: t, clientX: 200, clientY: 500 }); ev = new TouchEvent('touchmove', { bubbles: true, cancelable: true, touches: [touch], changedTouches: [touch] }); }
    catch { ev = new Event('touchmove', { bubbles: true, cancelable: true }); }
    return !t.dispatchEvent(ev); });
  await p.waitForTimeout(100);
  check(blocked, 'iPhone: erstes Wischen bei offener Tastatur bewegt die Seite (R-2.1)');
  check(await p.evaluate(() => document.activeElement?.id !== 'search'), 'iPhone: Wischen bei offener Suche schließt die Tastatur nicht');
  check(await p.locator('.ad-navigationbar').evaluate(e => e.getBoundingClientRect().top) === top0, 'iPhone: Leiste bewegt sich');
  await p.close();
}
await t.ende(b);
