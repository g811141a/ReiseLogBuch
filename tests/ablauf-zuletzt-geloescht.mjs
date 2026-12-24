// Reiselogbuch-Test: ablauf-zuletzt-geloescht (seit 3.59.0) – RLB-126 ‚Zuletzt gelöscht‘ (R-7.10, R-4.12 Ausnahme; Testfall-Liste RLB-126/T-1 bis T-15 in
// AppDesign arbeit/0165 RLB-126 Muster.md, Abschnitt 4). Die allgemeine Prüfung checkRecentlyDeleted (AppDesign ablauf.mjs, AD-Bean recentlydeleted) in
// iPad quer hell und iPhone hoch dunkel, dazu App-Eigenes: RLB-126/T-1 Löschen aus Mehr, Kontextmenü und Wischen ohne Abfrage, danach Startreise bzw.
// Startliste, ein anderes als das aktive gelöscht → die Liste bleibt · RLB-126/T-2 Kachel bei der Suche ausgeblendet, ohne Reiselogbücher unter dem leeren
// Zustand · RLB-126/T-3 Seitenleiste nicht breiter, Backup-Kachel unten · RLB-126/T-4 iPad: das zuletzt gelöschte gleich offen, nur die Vorschau; iPhone eigene
// Seite, ‹ und Zurückwischen zur Liste · RLB-126/T-5 Wiederherstellen öffnet, an seinem Platz (Jahr), ‚geändert am …‘ · RLB-126/T-6 aus Kontextmenü und Wischen
// bleibt die Liste, beim letzten zurück zu ‚Reiselogbücher‘ · RLB-126/T-7 Abfrage mit der Zahl der Einträge, Kachel bleibt bis zur Entscheidung offen ·
// RLB-126/T-9 Abgleich (sync.merge) · RLB-126/T-10 Backup und normalize, Laden (Abgleichen, Ersetzen) · RLB-126/T-11 Drehen, Seitenleiste aus und ein, Textgröße ·
// RLB-126/T-12 Esc und ⌘. schließen Kontextmenü und Sprechblase, Eingabe löst nichts aus, ⌘F wirkt nicht · RLB-126/T-13 gesperrt nie nach ‚Zuletzt gelöscht‘ ·
// RLB-126/T-14 langer Titel, 20 gelöschte: die Liste rollt, der Kopf steht (iPad quer dunkel). Stichproben iPad hoch hell und iPhone quer hell. Grundregeln nach
// jedem Schritt; Laufzeit gut 2 min je Browser.
// RLB-126/T-15 Gegenprobe: PRUEF_GEGENPROBE=zuletzt:frage (Löschen fragt erst) bzw. zuletzt:frist (Frist 31 Tage) – RLB-126/T-1 bzw. RLB-126/T-8 werden rot.
// Seit 3.60.0 (AppDesign 5.0.0, APD-152/T-8 und T-4, 15.18 Fall 24): zwei Geräte über ‚Backup laden‘ – das iPad löscht Wien, das iPhone ändert inzwischen
// Reiseteilnehmer und den ersten Tag, das iPad stellt Wien wieder her; jedes lädt das Backup des anderen → die Änderungen vom iPhone bleiben, mit
// Abgleichbericht (APD-152/T-8). Kannte das iPhone die Löschung schon, kommt Wien dort zurück und ‚Zuletzt gelöscht‘ ist leer (APD-152/T-4). Grundregeln nach jedem Schritt.
// Seit 3.61.0 (RLB-133, AppDesign arbeit/RLB-132 0018 Klärung.md): RLB-133/T-1 nach Esc, ‚Abbrechen‘ und ⌘. in der Abfrage ‚Endgültig löschen‘ und nach
// ‚Abbrechen‘ nach dem Wischen ist keine Kachel der Liste blau (.side-row.on, R-3.3; die gewählte trägt current) – iPad quer hell und iPhone hoch dunkel ·
// RLB-133/T-2 Kontextmenü an einer Kachel, drehen, ‚Endgültig löschen‘: Sprechblase neben der Kachel, nach ‚Abbrechen‘ keine Kachel blau, auch nach dem
// Zurückdrehen nicht (iPad quer hell). Gegen Reiselogbuch 3.59.3 mit AppDesign 4.71.1 rot (RLB-133/T-2): PRUEF_APP=../<Datei mit 3.59.3>.
// Aufruf im Repo-Ordner: node tests/ablauf-zuletzt-geloescht.mjs
import * as pw from 'playwright';
import { pruefung, navFertig, ruhe, warteBis } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.26.0/tests/hig.mjs';
import { checkRecentlyDeleted, recentlyDeletedGegenprobe, langDruecken, menueZu, ansage, textGroesseSetzen } from '../../AppDesign/fassung/5.26.0/tests/ablauf.mjs';
import { mausWieFinger, mausKlickSpaet } from '../../AppDesign/fassung/5.26.0/tests/safari.mjs';
const t = pruefung('ablauf-zuletzt-geloescht', pw, { hig: createCheck(), out: new URL('out/', import.meta.url) });
const APP = new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href;
const KEY = 'reiselogbuch.v1', NOUNS = ['Reiselogbuch', 'Reiselogbücher'];
const iso = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
const tage = (y, m, d, n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [iso(y, m, d + i), { weather: '☀️', program: `Programm ${i + 1}` }]));
const TRIPS = [
  { id: 'a', title: 'Australien', participants: 'G und M', start: iso(2026, 8, 24), end: iso(2026, 9, 6), transport: ['flug'], days: tage(2026, 8, 24, 3), fazit: 'Schön' },
  { id: 'b', title: 'Toskana', participants: 'G und M', start: iso(2027, 5, 3), end: iso(2027, 5, 10), transport: ['pkw'], days: {} },
  { id: 'c', title: 'Wien', participants: 'G', start: iso(2026, 3, 12), end: iso(2026, 3, 15), transport: ['zug'], days: tage(2026, 3, 12, 2) },
  { id: 'd', title: 'Ostsee', participants: 'G', start: iso(2025, 7, 1), end: iso(2025, 7, 7), transport: ['pkw'], days: tage(2025, 7, 2, 1) },
  { id: 'e', title: 'Schottland', participants: 'G', start: iso(2024, 6, 1), end: iso(2024, 6, 10), transport: ['flug'], days: tage(2024, 6, 1, 1), locked: true }];
const ruhig = async p => { await navFertig(p); await ruhe(p); };
const lade = async (p, trips = TRIPS, settings = {}) => {
  await recentlyDeletedGegenprobe(p);   // RLB-126/T-15 (nur mit PRUEF_GEGENPROBE=zuletzt:…)
  await p.goto(APP);
  await p.evaluate(([k, trips, s]) => { localStorage.clear(); localStorage.setItem(k, JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a', ...s }, trips })); }, [KEY, trips, settings]);
  await p.reload(); await p.waitForTimeout(400); await ruhig(p);
};
const daten = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
const papierkorb = async p => ((await daten(p)).recentlyDeleted || []).map(x => x.id);
const popDa = p => p.evaluate(() => !!document.querySelector('.pop:not(.zu-geist)'));
const zu = async p => { for (let n = 0; n < 4 && await p.evaluate(() => !!document.querySelector('.menu, .pop') || AD.msg.open || AD.dlg.open); n++) { await p.keyboard.press('Escape'); await p.waitForTimeout(350); } await menueZu(p); await ruhig(p); };
const lang = async (p, sel) => { const m = await langDruecken(p, sel); if (m) throw new Error(m); };
const menuePunkt = async (p, text) => { await p.locator('.menu:not(.zu-geist) .mi', { hasText: text }).first().click(); await p.waitForTimeout(400); await ruhig(p); };
const menueTexte = p => p.evaluate(() => [...document.querySelectorAll('.menu:not(.zu-geist):not(.submenu) .mi')].map(m => m.textContent.trim()));
const zeile = id => `#side .side-row[data-id="${id}"]`;
const kopf = p => p.evaluate(() => [side.querySelector('.side-head h2')?.textContent.trim() || '', side.querySelector('.side-head .ttl small')?.textContent.trim() || '']);
const reihen = p => p.evaluate(() => [...side.querySelectorAll('.side-list [data-id]')].map(r => r.dataset.id).join());
const titel = p => p.evaluate(() => document.querySelector('#app .ad-navigationbar-title')?.textContent.trim() || '');
const kachelZl = p => p.evaluate(() => { const e = side.querySelector('.ad-recentlydeleted-entry'); if (!e) return null;
  return { letzte: e.parentElement.lastElementChild === e, zahl: e.querySelector('.ad-recentlydeleted-count')?.textContent.trim() }; });
// RLB-133 (seit 3.61.0): keine Kachel der Liste blau (Klasse on, R-3.3) – die gewählte in ‚Zuletzt gelöscht‘ trägt current, nicht on
const blaue = p => p.evaluate(() => [...document.querySelectorAll('#side .side-row.on')].map(r => r.dataset.id || r.className));
const keineBlau = async (p, nr, wie) => t.ist(`${nr} ${wie}: danach ist keine Kachel der Liste blau`, await blaue(p), [], 'R-3.3');
const oeffneZl = async p => { await p.click('#side .ad-recentlydeleted-entry'); await p.waitForTimeout(400); await ruhig(p); };
// Wischen wie mit dem Finger (Zeiger-Ereignisse, wie ablauf-wischen) und die Kapseln der offenen Kachel
const zug = (p, sel, dx) => p.evaluate(async ([s, dx]) => {
  const k = document.querySelector(s); if (!k) return 'fehlt';
  const r = k.getBoundingClientRect(), x0 = r.left + r.width * 0.7, y0 = r.top + r.height / 2, ev = (typ, x) => k.dispatchEvent(new PointerEvent(typ, { pointerId: 4600, pointerType: 'touch',
    isPrimary: true, clientX: x, clientY: y0, button: 0, buttons: typ === 'pointerup' ? 0 : 1, bubbles: true, cancelable: true }));
  ev('pointerdown', x0);
  for (let i = 1; i <= 12; i++) { await new Promise(r => setTimeout(r, 16)); ev('pointermove', x0 + dx * i / 12); }
  ev('pointerup', x0 + dx); await new Promise(r => setTimeout(r, 4)); if (k.isConnected) k.click(); return 'ok';
}, [sel, dx]).then(async x => { await warteBis(p, () => !document.getAnimations().some(a => a.playState === 'running'), { max: 3000 }); await p.waitForTimeout(80); return x; });
const kapseln = p => p.evaluate(() => [...document.querySelectorAll('.ad-swipeactions-button')].map(c => [c.getAttribute('aria-label'), c.parentElement.querySelector('.ad-swipeactions-title')?.textContent.trim(), c.classList.contains('destructive')]));
const loeschenMehr = async p => { await p.click('#mainMore'); await p.waitForSelector('.menu .mi', { timeout: 4000 }); await p.waitForTimeout(350); await menuePunkt(p, 'Reiselogbuch löschen'); };
const loeschenKontext = async (p, id) => { await lang(p, zeile(id)); await menuePunkt(p, 'Reiselogbuch löschen'); };
const loeschenWischen = async (p, id) => { await zug(p, zeile(id), -150); await p.click('.ad-swipeactions-button.destructive', { timeout: 5000 }); await p.waitForTimeout(400); await ruhig(p); };
// RLB-126/T-1: keine Sprechblase, Eintrag in ‚Zuletzt gelöscht‘
const geloescht = async (p, id, wie) => {
  t.ist(`RLB-126/T-1 ${wie}: keine Sprechblase`, await popDa(p), false, 'R-4.12');
  if (await popDa(p)) await zu(p);
  const d = await daten(p), x = (d.recentlyDeleted || []).find(y => y.id === id);
  t.ist(`RLB-126/T-1 ${wie}: in ‚Zuletzt gelöscht‘ mit Inhalt, Zeitpunkt und Gerät, nicht mehr in der Liste`,
    [!!x, x?.item?.title === TRIPS.find(y => y.id === id).title && Object.keys(x?.item?.days || {}).length === Object.keys(TRIPS.find(y => y.id === id).days).length,
      Number.isFinite(x?.at), typeof x?.on === 'string' && !!x?.on, d.trips.some(y => y.id === id)], [true, true, true, true, false], 'R-7.10');
};

const b = await t.browser();

// ---------- Hauptfälle iPad quer hell ----------
{
  const p = await t.seite(b, 'iPad quer', { theme: 'light' });
  try {
    await lade(p);
    await t.schritt(p, 'RLB-126/T-2 Start: keine Kachel ‚Zuletzt gelöscht‘', async () => {});
    t.ist('RLB-126/T-2 nichts gelöscht: keine Kachel ‚Zuletzt gelöscht‘', await kachelZl(p), null, 'R-7.10');
    // allgemeine Prüfung (AppDesign): RLB-126/T-1 bis T-8 über das Kontextmenü; danach steht der Speicher wieder wie vorher
    t.liste(await checkRecentlyDeleted(p, { key: KEY, list: 'trips', ids: ['b', 'd'], nouns: NOUNS, messe: name => t.schritt(p, name, async () => {}), where: t.ort }));
    // RLB-126/T-1 aus Mehr (offenes Reiselogbuch): danach die Startreise; Ansage
    t.ist('RLB-126/T-1 Australien ist offen', await titel(p), 'Australien', 'R-7.10');
    await t.schritt(p, 'RLB-126/T-1 Mehr → ‚Reiselogbuch löschen‘', () => loeschenMehr(p));
    await geloescht(p, 'a', 'aus Mehr');
    t.ist('RLB-126/T-1 danach die Startreise (pickStartTrip)', await p.evaluate(() => [currentTripId === pickStartTrip()?.id, document.querySelector('.ad-navigationbar-title')?.textContent.trim() === getTrip(currentTripId)?.title]), [true, true], 'R-7.10');
    t.wahr(`RLB-126/T-1 Ansage für VoiceOver nach dem Löschen (${await ansage(p, 200)})`, /‚Australien‘ nach ‚Zuletzt gelöscht‘ verschoben/.test(await ansage(p) || ''), 'R-1.8');
    const aktiv = await p.evaluate(() => currentTripId), aktivTitel = await titel(p);
    // RLB-126/T-1 aus dem Kontextmenü und mit Wischen: ein anderes als das aktive – die Liste bleibt stehen, das aktive bleibt
    await t.schritt(p, 'RLB-126/T-1 Toskana lange drücken → ‚Reiselogbuch löschen‘', () => loeschenKontext(p, 'b'));
    await geloescht(p, 'b', 'aus dem Kontextmenü');
    t.ist('RLB-126/T-1 aus dem Kontextmenü: das aktive bleibt offen', [await p.evaluate(() => currentTripId), await titel(p)], [aktiv, aktivTitel], 'R-7.10');
    await t.schritt(p, 'RLB-126/T-1 Ostsee wischen → rote Kapsel ‚Löschen‘', () => loeschenWischen(p, 'd'));
    await geloescht(p, 'd', 'mit Wischen');
    t.ist('RLB-126/T-1 mit Wischen: das aktive bleibt, keine Kachel offen', [await p.evaluate(() => currentTripId), await titel(p), await p.evaluate(() => swipe.openRow)], [aktiv, aktivTitel, null], 'R-7.8');
    // RLB-126/T-2 Kachel: letzte der Liste, Anzahl; bei der Suche in allen ausgeblendet
    t.ist('RLB-126/T-2 Kachel ‚Zuletzt gelöscht‘ als letzte der Liste mit ‚3‘', await kachelZl(p), { letzte: true, zahl: '3' }, 'R-7.10');
    await t.schritt(p, 'RLB-126/T-2 Suche in allen', async () => { await p.evaluate(() => listSearch.present()); await p.fill('#lsearch', 'Wien'); await p.waitForTimeout(400); await p.evaluate(() => document.activeElement?.blur()); await ruhig(p); });
    t.ist('RLB-126/T-2 bei der Suche in allen ist die Kachel ausgeblendet', await kachelZl(p), null, 'R-7.10');
    await t.schritt(p, 'RLB-126/T-2 Suche beenden', async () => { await p.click('#lsclose'); await ruhig(p); });
    // RLB-126/T-3 Liste
    const breite = await p.evaluate(() => side.offsetWidth);
    await t.schritt(p, 'RLB-126/T-3 ‚Zuletzt gelöscht‘ antippen', () => oeffneZl(p));
    t.ist('RLB-126/T-3 Kopf ‚Zuletzt gelöscht‘ · ‚3 Reiselogbücher‘, zuletzt gelöschte oben', [await kopf(p), await reihen(p)], [['Zuletzt gelöscht', '3 Reiselogbücher'], 'd,b,a'], 'R-7.10');
    t.ist('RLB-126/T-3 Seitenleiste nicht breiter; Backup-Kachel bzw. Offline-Zeile unten (R-1.5)', await p.evaluate(w => { const f = side.querySelector('.side-foot'), l = side.querySelector('.side-list');
      return [side.offsetWidth <= w + 1, !!f && l.compareDocumentPosition(f) === Node.DOCUMENT_POSITION_FOLLOWING && f.getBoundingClientRect().bottom >= l.getBoundingClientRect().bottom - 1]; }, breite), [true, true], 'R-1.5');
    // RLB-126/T-4 iPad: das zuletzt gelöschte gleich offen – seit 3.81.0 (RLB-141) dieselben Kacheln, nur zum Lesen, mit Hinweis
    const vorschau = () => p.evaluate(() => ({ offen: deletedOpen, blau: side.querySelector('.side-row.current')?.dataset.id || null, titel: document.querySelector('#app .ad-navigationbar-title')?.textContent.trim(),
      hinweis: !!document.querySelector('#app .ad-recentlydeleted-notice .ad-notice-buttons button'), seite: !!document.querySelector('#app #kostenText') && !!document.querySelector('#app #pdays .box.day'),
      ohne: !document.querySelector('#app #mainMore, #app #shareBtn, #app #pdfBtn, #app table, #app textarea, #app input, #app #rolle [role=button]') }));
    t.ist('RLB-126/T-4 iPad: das zuletzt gelöschte (Ostsee) gleich offen, blau; dieselben Kacheln nur zum Lesen mit Hinweis, keine Felder, kein Mehr, keine Ausgabe',
      await vorschau(), { offen: 'd', blau: 'd', titel: 'Ostsee', hinweis: true, seite: true, ohne: true }, 'R-7.10');
    await t.schritt(p, 'RLB-126/T-4 Toskana antippen', async () => { await p.click(zeile('b')); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-4 Toskana in der Vorschau', await vorschau(), { offen: 'b', blau: 'b', titel: 'Toskana', hinweis: true, seite: true, ohne: true }, 'R-7.10');
    // RLB-126/T-7 Abfrage mit der Zahl der Einträge; RLB-126/T-12 Esc, ⌘. und Abbrechen schließen, Eingabe löst nichts aus
    const frage = async (id, weg) => { await lang(p, zeile(id)); await menuePunkt(p, 'Endgültig löschen');
      const r = await p.evaluate(() => { const q = document.querySelector('.pop:not(.zu-geist)'); return q ? [q.querySelector('p')?.textContent.trim(), [...q.querySelectorAll('button')].map(x => x.textContent.trim())] : null; });
      if (weg === 'Enter') { await p.keyboard.press('Enter'); await p.waitForTimeout(400); t.ist('RLB-126/T-12 Eingabe löst ‚Endgültig löschen‘ nicht aus (R-4.7)', (await papierkorb(p)).includes(id), true, 'R-4.7'); weg = 'Escape'; }
      if (weg === 'Abbrechen') await p.locator('.pop:not(.zu-geist) button', { hasText: /^Abbrechen$/ }).click(); else await p.keyboard.press(weg);
      await p.waitForTimeout(400); await ruhig(p);
      t.ist(`RLB-126/T-12 ${weg} schließt die Sprechblase, nichts gelöscht`, [await popDa(p), (await papierkorb(p)).includes(id)], [false, true], 'R-4.12');
      await keineBlau(p, 'RLB-133/T-1', `iPad quer hell, Abfrage ‚Endgültig löschen‘ mit ${weg === 'Meta+Period' ? '⌘.' : weg === 'Escape' ? 'Esc' : `‚${weg}‘`} geschlossen`);
      return r; };
    const ENDE = 'endgültig löschen? Das kann nicht rückgängig gemacht werden.', KNOEPFE = ['Endgültig löschen', 'Abbrechen'];
    t.ist('RLB-126/T-7 viele Einträge (ohne ‚Erst Backup erstellen‘)', await frage('a', 'Escape'), [`‚Australien‘ mit allen 3 Einträgen ${ENDE}`, KNOEPFE], 'R-4.12');
    t.ist('RLB-126/T-7 1 Eintrag', await frage('d', 'Abbrechen'), [`‚Ostsee‘ mit 1 Eintrag ${ENDE}`, KNOEPFE], 'R-4.12');
    t.ist('RLB-126/T-7 ohne Einträge', await frage('b', 'Meta+Period'), [`‚Toskana‘ ohne Einträge ${ENDE}`, KNOEPFE], 'R-4.12');
    await frage('d', 'Enter');
    await t.schritt(p, 'RLB-126/T-12 Kontextmenü mit Esc schließen', async () => { await lang(p, zeile('a')); await p.keyboard.press('Escape'); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-12 Esc schließt das Kontextmenü', await p.evaluate(() => !!document.querySelector('.menu:not(.zu-geist)')), false, 'R-4.7');
    // RLB-126/T-7 mit Wischen: die Kachel bleibt bis zur Entscheidung offen (R-7.8)
    await t.schritt(p, 'RLB-126/T-7 Australien wischen → ‚Löschen‘', async () => { await zug(p, zeile('a'), -150); await p.click('.ad-swipeactions-button.destructive'); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-7 Wischen: Sprechblase, die Kachel bleibt offen', [await popDa(p), await p.evaluate(() => swipe.openRow?.dataset.id || null)], [true, 'a'], 'R-7.8');
    await t.schritt(p, 'RLB-126/T-7 Abbrechen', async () => { await p.locator('.pop:not(.zu-geist) button', { hasText: /^Abbrechen$/ }).click(); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-7 nach ‚Abbrechen‘ nichts gelöscht, Kachel zu', [(await papierkorb(p)).length, await p.evaluate(() => swipe.openRow)], [3, null], 'R-4.12');
    await keineBlau(p, 'RLB-133/T-1', 'iPad quer hell, ‚Abbrechen‘ nach dem Wischen');
    // RLB-126/T-12 ⌘F wirkt in ‚Zuletzt gelöscht‘ nicht
    await t.schritt(p, 'RLB-126/T-12 ⌘F', async () => { await p.keyboard.press('Meta+f'); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-12 ⌘F öffnet keine Suche, ‚Zuletzt gelöscht‘ bleibt', [await p.evaluate(() => !!document.querySelector('#search, #lsearch')), (await kopf(p))[0]], [false, 'Zuletzt gelöscht'], 'R-4.7');
    // RLB-126/T-11 Drehen, Seitenleiste aus und ein, Textgröße
    const bleibt = async was => t.ist(`RLB-126/T-11 ${was}: Liste und Vorschau bleiben, Toskana gewählt`, await p.evaluate(() => [deletedView, deletedOpen, !!document.querySelector('#app .ad-recentlydeleted-notice')]), [true, 'b', true], 'R-8.1');
    const vp = p.viewportSize();
    await t.schritt(p, 'RLB-126/T-11 drehen (hoch)', async () => { await p.setViewportSize({ width: vp.height, height: vp.width }); await p.waitForTimeout(700); await ruhig(p); });
    await bleibt('hoch');
    await t.schritt(p, 'RLB-126/T-11 zurückdrehen', async () => { await p.setViewportSize(vp); await p.waitForTimeout(700); await ruhig(p); });
    await bleibt('quer');
    t.ist('RLB-126/T-11 nach dem Drehen: Seitenleiste ‚Zuletzt gelöscht‘, Toskana blau', [(await kopf(p))[0], await p.evaluate(() => side.querySelector('.side-row.current')?.dataset.id)], ['Zuletzt gelöscht', 'b'], 'R-8.1');
    await t.schritt(p, 'RLB-126/T-11 Seitenleiste ausblenden', async () => { await p.click('#sideHide'); await p.waitForTimeout(500); await ruhig(p); });
    await t.schritt(p, 'RLB-126/T-11 Seitenleiste einblenden', async () => { await p.click('[data-side-toggle]'); await p.waitForTimeout(500); await ruhig(p); });
    await bleibt('Seitenleiste aus und ein');
    t.ist('RLB-126/T-11 nach aus und ein: Seitenleiste ‚Zuletzt gelöscht‘', (await kopf(p))[0], 'Zuletzt gelöscht', 'R-8.1');
    await t.schritt(p, 'RLB-126/T-11 Textgröße AX3', () => textGroesseSetzen(p, 'ax3'));
    await bleibt('Textgröße AX3');
    await t.schritt(p, 'RLB-126/T-11 Textgröße zurück', () => textGroesseSetzen(p, null));
    // RLB-133/T-2 (seit 3.61.0): Kontextmenü an Australien, drehen (hoch), ‚Endgültig löschen‘ – Sprechblase neben der Kachel; ‚Abbrechen‘, zurückdrehen
    await t.schritt(p, 'RLB-133/T-2 Australien lange drücken (Kontextmenü)', () => lang(p, zeile('a')));
    await t.schritt(p, 'RLB-133/T-2 drehen (hoch) mit offenem Kontextmenü', async () => { await p.setViewportSize({ width: vp.height, height: vp.width }); await p.waitForTimeout(700); await ruhig(p); });
    await t.schritt(p, 'RLB-133/T-2 ‚Endgültig löschen‘', () => menuePunkt(p, 'Endgültig löschen'));
    t.ist('RLB-133/T-2 nach dem Drehen: Sprechblase ‚Endgültig löschen‘ neben Australien, die Kachel blau', await p.evaluate(sel => {
      const r = document.querySelector(sel), q = document.querySelector('.pop:not(.zu-geist)');
      if (!r || !q) return { kachel: !!r, offen: !!q };
      const a = r.getBoundingClientRect(), b = q.getBoundingClientRect();
      return { kachel: true, offen: true, blau: r.classList.contains('on'), daneben: b.left >= a.left + 20 && b.top < a.bottom && b.bottom > a.top };
    }, zeile('a')), { kachel: true, offen: true, blau: true, daneben: true }, 'R-8.1');
    await t.schritt(p, 'RLB-133/T-2 ‚Abbrechen‘', async () => { await p.locator('.pop:not(.zu-geist) button', { hasText: /^Abbrechen$/ }).click(); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-133/T-2 nach ‚Abbrechen‘ nichts gelöscht', [await popDa(p), (await papierkorb(p)).includes('a')], [false, true], 'R-4.12');
    await keineBlau(p, 'RLB-133/T-2', 'iPad hoch, ‚Abbrechen‘ nach dem Drehen');
    await t.schritt(p, 'RLB-133/T-2 zurückdrehen (quer)', async () => { await p.setViewportSize(vp); await p.waitForTimeout(700); await ruhig(p); });
    await keineBlau(p, 'RLB-133/T-2', 'iPad quer, nach dem erneuten Drehen');
    await bleibt('RLB-133/T-2 nach dem Zurückdrehen');
    // RLB-126/T-5 Wiederherstellen aus der Vorschau: öffnet, an seinem Platz, ‚geändert am …‘ neu
    const t0 = await p.evaluate(() => Date.now());
    await t.schritt(p, 'RLB-126/T-5 ‚Wiederherstellen‘ (Toskana)', async () => { await p.click('#app .ad-recentlydeleted-notice .ad-notice-buttons button'); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-5 Toskana offen, Seitenleiste ‚Reiselogbücher‘, unter 2027, ‚geändert am …‘, aus deleted entfernt', await p.evaluate(t0 => {
      const r = side.querySelector('.side-row[data-id="b"]'); let h = r?.previousElementSibling; while (h && !h.matches('.side-sec')) h = h.previousElementSibling;
      return [currentTripId, document.querySelector('.ad-navigationbar-title')?.textContent.trim(), side.querySelector('.side-head h2')?.textContent.trim(), h?.textContent.trim(),
        /^geändert am /.test(r?.querySelector('.chg')?.textContent || ''), getTrip('b')?.changedAt >= t0, db.deleted.some(x => x.id === 'b'), !!document.querySelector('#app .ad-recentlydeleted-notice')]; }, t0),
      ['b', 'Toskana', 'Reiselogbücher', '2027', true, true, false, false], 'R-7.10');
    t.ist('RLB-126/T-2 nach dem Wiederherstellen: ‚2‘', await kachelZl(p), { letzte: true, zahl: '2' }, 'R-7.10');
    // RLB-126/T-6 Wiederherstellen aus Kontextmenü und Wischen: die Liste bleibt, beim letzten zurück zu ‚Reiselogbücher‘
    await t.schritt(p, 'RLB-126/T-6 ‚Zuletzt gelöscht‘ antippen', () => oeffneZl(p));
    await t.schritt(p, 'RLB-126/T-6 Australien lange drücken → ‚Wiederherstellen‘', async () => { await lang(p, zeile('a'));
      t.ist('RLB-126/T-6 Kontextmenü eines gelöschten', await menueTexte(p), ['Wiederherstellen', 'Endgültig löschen'], 'R-4.2');
      await menuePunkt(p, 'Wiederherstellen'); });
    t.ist('RLB-126/T-6 aus dem Kontextmenü: die Liste bleibt, Australien wieder in der Liste', [await kopf(p), await reihen(p), await p.evaluate(() => !!getTrip('a'))], [['Zuletzt gelöscht', '1 Reiselogbuch'], 'd', true], 'R-7.10');
    await t.schritt(p, 'RLB-126/T-6 Ostsee wischen', () => zug(p, zeile('d'), -150));
    t.ist('RLB-126/T-6 Kapseln ‚Wiederherstellen‘ · ‚Löschen‘ (rot)', await kapseln(p), [['Wiederherstellen', 'Wiederherstellen', false], ['Endgültig löschen', 'Löschen', true]], 'R-7.8');
    await t.schritt(p, 'RLB-126/T-6 Kapsel ‚Wiederherstellen‘', async () => { await p.locator('.ad-swipeactions-button').first().click(); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-126/T-6 das letzte wiederhergestellt: zurück zu ‚Reiselogbücher‘, keine Kachel ‚Zuletzt gelöscht‘', [(await kopf(p))[0], await kachelZl(p), await p.evaluate(() => !!getTrip('d'))], ['Reiselogbücher', null, true], 'R-7.10');
    // RLB-126/T-13 gesperrt: Löschen ausgeblendet, deleteTrip tut nichts
    await t.schritt(p, 'RLB-126/T-13 Schottland (gesperrt) lange drücken', () => lang(p, zeile('e')));
    t.ist('RLB-126/T-13 gesperrt: kein ‚Reiselogbuch löschen‘ im Kontextmenü', await menueTexte(p), ['Reiselogbuch entsperren'], 'R-4.10');
    await zu(p);
    await p.evaluate(() => deleteTrip(getTrip('e')));
    t.ist('RLB-126/T-13 gesperrt: deleteTrip verschiebt nicht nach ‚Zuletzt gelöscht‘', [await papierkorb(p), await p.evaluate(() => !!getTrip('e'))], [[], true], 'R-7.10');
    // RLB-126/T-9 Abgleich (sync.merge): gelöscht, wiederhergestellt, endgültig gelöscht, danach geändert, gesperrt
    t.ist('RLB-126/T-9 Abgleich', await p.evaluate(() => {
      const T = (m = {}) => ({ id: 'x', title: 'Island', participants: 'G', start: '2026-06-01', end: '2026-06-03', transport: [], days: { '2026-06-01': { program: 'Geysir' } }, changedAt: 1000, changedOn: 'iPad', ...m });
      const A = { settings: {}, trips: [], deleted: [{ id: 'x', at: 2000, on: 'iPad' }], recentlyDeleted: [{ id: 'x', item: T(), at: 2000, on: 'iPad' }] };
      const B = { settings: {}, trips: [T()], deleted: [], recentlyDeleted: [] };
      const r1 = sync.merge(structuredClone(B), structuredClone(A)).data;
      const r2 = sync.merge(structuredClone(r1), { settings: {}, trips: [T({ changedAt: 3000 })], deleted: [], recentlyDeleted: [] }).data;
      const r3 = sync.merge(structuredClone(r1), { settings: {}, trips: [], deleted: [{ id: 'x', at: 2000, on: 'iPad', purged: true }], recentlyDeleted: [] }).data;
      const m4 = sync.merge({ settings: {}, trips: [T({ changedAt: 2500 })], deleted: [], recentlyDeleted: [] }, structuredClone(A));
      const m5 = sync.merge({ settings: {}, trips: [T({ locked: true, changedAt: 1500 })], deleted: [], recentlyDeleted: [] }, structuredClone(A));
      const m6 = sync.merge(structuredClone(A), { settings: {}, trips: [T({ locked: true, changedAt: 1500 })], deleted: [], recentlyDeleted: [] });
      const ids = d => [d.trips.map(x => x.id).join(), d.recentlyDeleted.map(x => x.id).join()];
      return { geloescht: [...ids(r1), r1.recentlyDeleted[0]?.item.days['2026-06-01']?.program], wieder: ids(r2), endgueltig: ids(r3), geaendert: [...ids(m4.data), m4.stats.keptChanged.length],
        gesperrtHier: [...ids(m5.data), m5.stats.keptProtected.length], gesperrtDrueben: [...ids(m6.data), m6.stats.restored.length] }; }),
      { geloescht: ['', 'x', 'Geysir'], wieder: ['x', ''], endgueltig: ['', ''], geaendert: ['x', '', 1], gesperrtHier: ['x', '', 1], gesperrtDrueben: ['x', '', 1] }, 'R-9.3');
    // RLB-126/T-10 Backup: mit Löschdatum, altes Backup ohne das Feld → leer; Laden übernimmt es, Abgelaufenes fällt weg
    await t.schritt(p, 'RLB-126/T-10 Wien löschen', () => loeschenKontext(p, 'c'));
    t.ist('RLB-126/T-10 Backup enthält ‚Zuletzt gelöscht‘ mit Löschdatum; normalize: ohne Feld leer, Ungültiges fällt weg', await p.evaluate(() => {
      const f = JSON.parse(AD.backupFileOf('Reiselogbuch', db).content).recentlyDeleted;
      return [f?.map(x => x.id), Number.isFinite(f?.[0]?.at), f?.[0]?.item?.title, normalize({ trips: [] }).recentlyDeleted, normalize({ trips: [], recentlyDeleted: [{ id: 'y' }, { id: 'z', item: { title: 'Z' }, at: 5 }, 'x'] }).recentlyDeleted.map(x => x.id)]; }),
      [['c'], true, 'Wien', [], ['z']], 'R-9.2');
    const datei = async (wahl, extra) => {
      const d = await daten(p), alt = Date.now() - 31 * 86400000;
      const inhalt = JSON.stringify({ settings: {}, trips: d.trips, deleted: [...(d.deleted || []), { id: 'q', at: alt, on: 'iPhone' }, { id: 'r', at: Date.now(), on: 'iPhone' }],
        recentlyDeleted: [{ id: 'q', item: { ...TRIPS[0], id: 'q', title: 'Abgelaufen' }, at: alt, on: 'iPhone' }, { id: 'r', item: { ...TRIPS[0], id: 'r', title: extra }, at: Date.now(), on: 'iPhone' }],
        savedAt: Date.now(), savedOn: 'iPhone' });
      await p.click('#sideMore'); await p.waitForSelector('.menu .mi', { timeout: 4000 }); await p.waitForTimeout(300);
      const [chooser] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
      await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(inhalt) });
      await p.waitForSelector('.pop', { timeout: 4000 }); await p.waitForTimeout(400);
      await p.locator('.pop button', { hasText: wahl }).click(); await p.waitForTimeout(500);
      if (await p.evaluate(() => AD.msg.open || AD.dlg.open)) await zu(p);
      await ruhig(p);
    };
    await t.schritt(p, 'RLB-126/T-10 Backup laden → Abgleichen', () => datei('Abgleichen', 'Neuseeland'));
    t.ist('RLB-126/T-10 Abgleichen: ‚Zuletzt gelöscht‘ übernommen, Abgelaufenes fällt weg', await p.evaluate(() => recentlyDeleted.items.map(x => x.id).sort().join()), 'c,r', 'R-9.2');
    await t.schritt(p, 'RLB-126/T-10 Backup laden → Ersetzen', () => datei('Ersetzen', 'Tasmanien'));
    t.ist('RLB-126/T-10 Ersetzen: ‚Zuletzt gelöscht‘ aus dem Backup, Abgelaufenes fällt weg', await p.evaluate(() => [recentlyDeleted.items.map(x => x.id).join(), recentlyDeleted.items[0]?.item.title]), ['r', 'Tasmanien'], 'R-9.2');
    t.ist('RLB-126/T-10 Kachel ‚Zuletzt gelöscht‘ nach dem Laden mit ‚1‘', await kachelZl(p), { letzte: true, zahl: '1' }, 'R-7.10');
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- RLB-126/T-2 leerer Zustand und RLB-126/T-14 langer Titel, 20 gelöschte (iPad quer dunkel) ----------
{
  const p = await t.seite(b, 'iPad quer', { theme: 'dark' });
  try {
    await lade(p, [TRIPS[1]], { lastTrip: 'b' });
    await t.schritt(p, 'RLB-126/T-2 das einzige Reiselogbuch löschen (Mehr)', () => loeschenMehr(p));
    t.ist('RLB-126/T-2 ohne Reiselogbücher: Kachel ‚Zuletzt gelöscht‘ unter dem leeren Zustand', await p.evaluate(() => { const e = side.querySelector('.ad-recentlydeleted-entry'), l = side.querySelector('.side-list .leer');
      return [!!e, !!l && !!e && e.getBoundingClientRect().top >= l.getBoundingClientRect().bottom - 1, e?.parentElement.lastElementChild === e]; }), [true, true, true], 'R-7.10');
    const LANG = 'Australien Neuseeland Tasmanien Fidschi und Neukaledonien mit der ganzen Familie und allen Freunden';
    const viele = Array.from({ length: 20 }, (_, i) => ({ id: 'v' + i, title: i ? `Reise ${i + 1}` : LANG, participants: 'G', start: iso(2026 - (i % 5), 5, 1 + i), end: iso(2026 - (i % 5), 5, 3 + i), transport: ['pkw'], days: {} }));
    await lade(p, [...viele, TRIPS[2]], { lastTrip: 'c' });
    await p.evaluate(ids => { for (const id of ids) deleteTrip(getTrip(id)); }, viele.map(x => x.id).reverse());
    await ruhig(p);
    await t.schritt(p, 'RLB-126/T-14 ‚Zuletzt gelöscht‘ mit 20 Einträgen und langem Titel', () => oeffneZl(p));
    t.ist('RLB-126/T-14 20 Einträge, der lange Titel oben', [await kopf(p), (await reihen(p)).split(',')[0]], [['Zuletzt gelöscht', '20 Reiselogbücher'], 'v0'], 'R-7.10');
    const vorher = await p.evaluate(() => Math.round(side.querySelector('.side-head').getBoundingClientRect().top));
    await t.schritt(p, 'RLB-126/T-14 Liste ans Ende rollen', async () => { await p.evaluate(() => { const l = side.querySelector('.side-list'); l.scrollTop = l.scrollHeight; l.dispatchEvent(new Event('scroll')); }); await ruhig(p); });
    t.ist('RLB-126/T-14 die Liste rollt, der Kopf steht, die letzte Kachel ist zu sehen', await p.evaluate(v => { const l = side.querySelector('.side-list'), r = [...l.querySelectorAll('[data-id]')].pop().getBoundingClientRect();
      return [l.scrollTop > 0, Math.round(side.querySelector('.side-head').getBoundingClientRect().top) === v, r.bottom <= l.getBoundingClientRect().bottom + 1]; }, vorher), [true, true, true], 'R-7.10');
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- iPhone hoch dunkel: Mehr → Startliste, eigene Seite, ‹ und Zurückwischen; allgemeine Prüfung ----------
{
  const p = await t.seite(b, 'iPhone hoch', { theme: 'dark' });
  const startliste = async () => { for (let n = 0; n < 3 && await p.locator('#back').isVisible().catch(() => false); n++) { await p.click('#back'); await p.waitForTimeout(500); await ruhig(p); }
    if (await p.locator('.ad-recentlydeleted-back').isVisible().catch(() => false)) { await p.click('.ad-recentlydeleted-back'); await p.waitForTimeout(500); await ruhig(p); } };
  try {
    await lade(p);
    t.liste(await checkRecentlyDeleted(p, { key: KEY, list: 'trips', ids: ['b', 'd'], nouns: NOUNS, start: startliste, messe: name => t.schritt(p, name, async () => {}), where: t.ort }));
    await startliste();
    await t.schritt(p, 'RLB-126/T-1 Australien öffnen', async () => { await p.click(zeile('a')); await p.waitForTimeout(500); await ruhig(p); });
    await t.schritt(p, 'RLB-126/T-1 Mehr → ‚Reiselogbuch löschen‘', () => loeschenMehr(p));
    await geloescht(p, 'a', 'iPhone aus Mehr');
    t.ist('RLB-126/T-1 iPhone: danach die Startliste', await p.evaluate(() => [AD.splitview.topColumn === 'primary', side.classList.contains('page'), side.querySelector('.side-head h2')?.textContent.trim()]), [true, true, 'Reiselogbücher'], 'R-7.10');
    t.ist('RLB-126/T-2 iPhone: Kachel ‚Zuletzt gelöscht‘ als letzte mit ‚1‘', await kachelZl(p), { letzte: true, zahl: '1' }, 'R-7.10');
    await t.schritt(p, 'RLB-126/T-3 iPhone: ‚Zuletzt gelöscht‘ antippen', () => oeffneZl(p));
    t.ist('RLB-126/T-3 iPhone: eigene Seite ‚Zuletzt gelöscht‘, nichts gewählt', [await kopf(p), await p.evaluate(() => [deletedOpen, !!side.querySelector('.side-row.current')])], [['Zuletzt gelöscht', '1 Reiselogbuch'], [null, false]], 'R-7.10');
    const seite = () => p.evaluate(() => [document.querySelector('#app #back')?.getAttribute('aria-label') || null, document.querySelector('#app .ad-navigationbar-title')?.textContent.trim() || null,
      !!document.querySelector('#app .ad-recentlydeleted-notice .ad-notice-buttons button'), !document.querySelector('#app #mainMore, #app #shareBtn, #app #pdfBtn')]);
    await t.schritt(p, 'RLB-126/T-4 iPhone: Australien antippen', async () => { await p.click(zeile('a')); await p.waitForTimeout(500); await ruhig(p); });
    t.ist('RLB-126/T-4 iPhone: eigene Seite mit ‹ ‚Zuletzt gelöscht‘, Hinweis, ohne Mehr und Ausgabe', await seite(), ['Zuletzt gelöscht', 'Australien', true, true], 'R-7.10');
    await t.schritt(p, 'RLB-126/T-4 iPhone: ‹', async () => { await p.click('#back'); await p.waitForTimeout(500); await ruhig(p); });
    t.ist('RLB-126/T-4 iPhone: ‹ führt zur Liste ‚Zuletzt gelöscht‘', (await kopf(p))[0], 'Zuletzt gelöscht', 'R-7.5');
    await t.schritt(p, 'RLB-126/T-4 iPhone: wieder Australien', async () => { await p.click(zeile('a')); await p.waitForTimeout(500); await ruhig(p); });
    // auf dem Hinweis (über der Zeile Reisemittel gehört das Wischen ihr; am linken Rand geht es auch dort zurück, APD-155)
    await t.schritt(p, 'RLB-126/T-4 iPhone: zurückwischen (auf dem Hinweis)', async () => { const { width: w } = p.viewportSize();
      const y = await p.evaluate(() => { const r = document.querySelector('#app .ad-recentlydeleted-notice .ad-notice-text').getBoundingClientRect(); return r.top + r.height / 2; });
      await mausWieFinger(p); await mausKlickSpaet(p);
      await p.mouse.move(w * 0.3, y); await p.mouse.down();
      for (let i = 1; i <= 16; i++) { await p.mouse.move(w * 0.3 + w * 0.65 * i / 16, y); await p.waitForTimeout(16); }
      await p.waitForTimeout(150); await p.mouse.up(); await p.waitForTimeout(600); await ruhig(p); await mausKlickSpaet(p, false); });
    t.ist('RLB-126/T-4 iPhone: Zurückwischen führt zur Liste ‚Zuletzt gelöscht‘', [(await kopf(p))[0], await p.evaluate(() => side.classList.contains('page'))], ['Zuletzt gelöscht', true], 'R-7.5');
    await t.schritt(p, 'RLB-126/T-3 iPhone: ‹ der Liste', async () => { await p.click('.ad-recentlydeleted-back'); await p.waitForTimeout(500); await ruhig(p); });
    t.ist('RLB-126/T-3 iPhone: ‹ der Liste führt zu ‚Reiselogbücher‘', (await kopf(p))[0], 'Reiselogbücher', 'R-7.5');
    // RLB-133/T-1 iPhone (seit 3.61.0): Abfrage ‚Endgültig löschen‘ mit Esc, ‚Abbrechen‘ und ⌘. schließen, ‚Abbrechen‘ nach dem Wischen – keine Kachel blau
    await t.schritt(p, 'RLB-133/T-1 iPhone: ‚Zuletzt gelöscht‘ antippen', () => oeffneZl(p));
    for (const [weg, wie] of [['Escape', 'Esc'], ['Abbrechen', '‚Abbrechen‘'], ['Meta+Period', '⌘.']]) {
      await t.schritt(p, `RLB-133/T-1 iPhone: Australien lange drücken → ‚Endgültig löschen‘ (${wie})`, async () => { await lang(p, zeile('a')); await menuePunkt(p, 'Endgültig löschen'); });
      t.ist(`RLB-133/T-1 iPhone: Sprechblase ‚Endgültig löschen‘ offen (${wie})`, await popDa(p), true, 'R-4.12');
      await t.schritt(p, `RLB-133/T-1 iPhone: Sprechblase mit ${wie} schließen`, async () => {
        if (weg === 'Abbrechen') await p.locator('.pop:not(.zu-geist) button', { hasText: /^Abbrechen$/ }).click(); else await p.keyboard.press(weg);
        await p.waitForTimeout(400); await ruhig(p); });
      t.ist(`RLB-133/T-1 iPhone: ${wie} schließt die Sprechblase, nichts gelöscht`, [await popDa(p), (await papierkorb(p)).includes('a')], [false, true], 'R-4.12');
      await keineBlau(p, 'RLB-133/T-1', `iPhone hoch dunkel, Abfrage ‚Endgültig löschen‘ mit ${wie} geschlossen`);
    }
    await t.schritt(p, 'RLB-133/T-1 iPhone: Australien wischen → ‚Löschen‘', async () => { await zug(p, zeile('a'), -150); await p.click('.ad-swipeactions-button.destructive', { timeout: 5000 }); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-133/T-1 iPhone: Wischen → Sprechblase ‚Endgültig löschen‘', await popDa(p), true, 'R-4.12');
    await t.schritt(p, 'RLB-133/T-1 iPhone: ‚Abbrechen‘ nach dem Wischen', async () => { await p.locator('.pop:not(.zu-geist) button', { hasText: /^Abbrechen$/ }).click(); await p.waitForTimeout(400); await ruhig(p); });
    t.ist('RLB-133/T-1 iPhone: nach ‚Abbrechen‘ nichts gelöscht, Kachel zu', [(await papierkorb(p)).includes('a'), await p.evaluate(() => swipe.openRow)], [true, null], 'R-4.12');
    await keineBlau(p, 'RLB-133/T-1', 'iPhone hoch dunkel, ‚Abbrechen‘ nach dem Wischen');
    // RLB-126/T-5 iPhone: Wiederherstellen aus der Vorschau öffnet das Reiselogbuch (die Liste ‚Zuletzt gelöscht‘ ist schon offen, RLB-133/T-1)
    await p.click(zeile('a')); await p.waitForTimeout(500); await ruhig(p);
    await t.schritt(p, 'RLB-126/T-5 iPhone: ‚Wiederherstellen‘', async () => { await p.click('#app .ad-recentlydeleted-notice .ad-notice-buttons button'); await p.waitForTimeout(500); await ruhig(p); });
    t.ist('RLB-126/T-5 iPhone: Australien offen (Kästen), nicht mehr gelöscht', await p.evaluate(() => [AD.splitview.topColumn === 'primary', currentTripId, document.querySelector('#app .ad-navigationbar-title')?.textContent.trim(), !!document.querySelector('#app #pdays'), recentlyDeleted.items.length]),
      [false, 'a', 'Australien', true, 0], 'R-7.10');
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- Breite der Seitenleiste (APD-149/S-54 bis APD-149/S-56, seit 3.75.0, AppDesign 5.18.0, APD-156, R-7.1) ----------
// ein langer Titel macht die Hauptliste breit, in ‚Zuletzt gelöscht‘ steht nur ein kurzer: Seitenleiste und Inhalt behalten ihre Breite, bei Text 17, 33 und 53;
// gedreht wird sie auf Mindest- und Höchstwert begrenzt, zurück in der Hauptliste wieder gemessen. Rot gegen 3.74.0 (420 auf 340 px)
for (const ansicht of ['iPad quer', 'iPad hoch']) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  try {
    await lade(p, TRIPS.map(x => x.id === 'a' ? { ...x, title: 'Australien, Neuseeland, Tasmanien und die Fidschi-Inseln im Frühling' } : x));
    await t.schritt(p, 'APD-149/S-54 Ostsee löschen', () => loeschenKontext(p, 'd'));
    const breiten = () => p.evaluate(() => [side.getBoundingClientRect().width, document.querySelector('#rolle').getBoundingClientRect().width]);
    const gleich = (a, b) => a.every((x, i) => Math.abs(x - b[i]) <= 0.5);
    const zurueck = async () => { await p.click('#side .ad-recentlydeleted-back'); await p.waitForTimeout(400); await ruhig(p); };
    for (const [nr, stufe] of [['S-54', ''], ['S-55', 'ax2'], ['S-55', 'ax5']]) {
      if (stufe) { await textGroesseSetzen(p, stufe); await p.waitForTimeout(400); await ruhig(p); }
      const vor = await breiten();
      await t.schritt(p, `APD-149/${nr} ‚Zuletzt gelöscht‘ öffnen ${stufe}`, () => oeffneZl(p));
      const offen = await breiten();
      t.wahr(`APD-149/${nr} ${stufe} ‚Zuletzt gelöscht‘: Breite von Seitenleiste und Inhalt bleibt (${vor.join(' / ')} → ${offen.join(' / ')})`, gleich(vor, offen), 'R-7.1');
      t.ist(`APD-149/${nr} ${stufe} nichts ragt aus der Seitenleiste`, await p.evaluate(() => { const r = side.getBoundingClientRect();
        return [...side.querySelectorAll('.side-list *, .side-head *')].filter(e => e.getClientRects().length && e.getBoundingClientRect().right > r.right + 1).length; }), 0, 'R-6.3');
      await t.schritt(p, `APD-149/${nr} zurück ${stufe}`, zurueck);
      const nach = await breiten();
      t.wahr(`APD-149/${nr} ${stufe} zurück: Breite wie vorher (${vor.join(' / ')} → ${nach.join(' / ')})`, gleich(vor, nach), 'R-7.1');
    }
    await textGroesseSetzen(p, 'l'); await p.waitForTimeout(400); await ruhig(p);
    const vorher = await breiten(), vp = p.viewportSize();
    await t.schritt(p, 'APD-149/S-56 ‚Zuletzt gelöscht‘ öffnen und drehen', async () => { await oeffneZl(p); await p.setViewportSize({ width: vp.height, height: vp.width }); await p.waitForTimeout(700); await ruhig(p); });
    const [w, min, max] = await p.evaluate(() => { const c = getComputedStyle(side), z = document.createElement('div'); z.style.cssText = `position:absolute;visibility:hidden;width:${c.maxWidth}`; document.body.append(z);
      const m = z.getBoundingClientRect().width; z.remove(); return [side.getBoundingClientRect().width, parseFloat(c.minWidth), m]; });
    t.wahr(`APD-149/S-56 gedreht: Breite ${w} zwischen ${min} und ${max}`, w >= min - 0.5 && w <= max + 0.5, 'R-8.1');
    await t.schritt(p, 'APD-149/S-56 zurück zur Hauptliste', zurueck);
    const haupt = await breiten();
    await t.schritt(p, 'APD-149/S-56 zurückdrehen', async () => { await p.setViewportSize(vp); await p.waitForTimeout(700); await ruhig(p); });
    const ende = await breiten();
    t.wahr(`APD-149/S-56 zurückgedreht: wie am Anfang (${vorher.join(' / ')} → ${ende.join(' / ')}; gedreht ${haupt[0]})`, gleich(vorher, ende), 'R-8.1');
  } catch (e) { t.fehler('R-7.1', `APD-149/S-54 Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- Gesperrt und gelöscht im schmalen Inhalt (APD-149/S-67, seit 3.75.0, AppDesign 5.18.0, APD-156, R-6.3) ----------
// Seit 3.81.0 (RLB-141) zeigen beide dieselben Kacheln wie das aktive: überall passt der Inhalt in die Breite, kein Wort ragt hinaus. Bis 3.80.0:
// iPad hoch neben der breiten Seitenleiste: die Vorschau eines gelöschten und eines gesperrten Reiselogbuchs behält 960 px und rollt seitlich (wie am iPhone),
// kein Wort ragt über seine Zelle; quer und ohne Seitenleiste passt sie in den Platz. Rot gegen den Stand ohne .lockpage.compact
for (const ansicht of ['iPad hoch', 'iPad quer']) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  try {
    const voll = { program: '🍽️📍Fischmarkt – gut', comment: 'a'.repeat(100), food: '😋📍Harrys Café – Pie', quarter: 'Hotel Rocks, Sydney', place: 'Sydney' };
    await lade(p, TRIPS.map(x => x.id === 'a' ? { ...x, title: 'Australien, Neuseeland, Tasmanien und die Fidschi-Inseln im Frühling' }
      : 'de'.includes(x.id) ? { ...x, days: { [x.start]: voll } } : x));
    const vorschau = () => p.evaluate(() => { const l = document.querySelector('#rolle'), rechts = e => e.getBoundingClientRect().right;
      if (document.querySelector('#app table') || !l.querySelector('.box.day')) return 'keine Kacheln';
      return [[...l.querySelectorAll('.box, .kv, .kv .v, .fazit-box, .irow')].filter(e => e.scrollWidth > e.clientWidth + 1 || [...e.querySelectorAll('*')].some(c => rechts(c) > rechts(e) + 1)).length, l.scrollWidth > l.clientWidth + 1]; });
    // seit 3.76.0 (AppDesign 5.19.0, AD-Bean notice): die Hinweisleiste misst sich selbst – im schmalen Inhalt steht die Schaltfläche unter dem Text, bündig mit ihm
    const hinweisUnter = () => p.evaluate(() => { const r = q => document.querySelector(`#app .ad-notice.bar ${q}`).getBoundingClientRect(), k = r('.ad-notice-buttons button'), x = r('.ad-notice-text'); return [k.top >= x.bottom - 0.5, Math.abs(k.left - x.left) <= 1]; });
    const pruefe = async was => {
      t.ist(`APD-149/S-67 ${was}: kein Text ragt über seine Kachel, nichts rollt seitlich`, await vorschau(), [0, false], 'R-6.3');
      t.ist(`APD-149/S-98 ${was}: Schaltfläche des Hinweises nur im schmalen Inhalt unter dem Text, bündig`, await hinweisUnter(), ansicht === 'iPad hoch' ? [true, true] : [false, false], 'R-6.6');
      await t.schritt(p, `APD-149/S-67 ${was}: Seitenleiste aus`, async () => { await p.click('#sideHide'); await p.waitForTimeout(500); await ruhig(p); });
      t.ist(`APD-149/S-67 ${was} ohne Seitenleiste: passt in den Platz`, await vorschau(), [0, false], 'R-6.3');
      t.ist(`APD-149/S-98 ${was} ohne Seitenleiste: Schaltfläche des Hinweises neben dem Text`, await hinweisUnter(), [false, false], 'R-6.6');
      await t.schritt(p, `APD-149/S-67 ${was}: Seitenleiste ein`, async () => { await p.click('#bar [data-side-toggle]'); await p.waitForTimeout(500); await ruhig(p); });
      t.ist(`APD-149/S-67 ${was}, Seitenleiste wieder da`, await vorschau(), [0, false], 'R-6.3');
    };
    await t.schritt(p, 'APD-149/S-67 gesperrtes öffnen', async () => { await p.click(zeile('e')); await p.waitForTimeout(500); await ruhig(p); });
    t.ist('APD-149/S-67 gesperrt: ‚Entsperren‘ und x stehen im Hinweis', await p.evaluate(() => { const r = document.querySelector('#lockNotice .ad-notice-content').getBoundingClientRect();
      return [...document.querySelectorAll('#lockNotice button')].map(k => k.getBoundingClientRect().right <= r.right); }), [true, true], 'R-6.3');
    // seit 3.76.0 (AD-Bean notice, AppDesign 5.19.0): im schmalen Inhalt steht die Schaltfläche unter dem Text, bündig mit ihm; sonst daneben
    t.ist('APD-149/S-67 gesperrt: ‚Entsperren‘ im schmalen Inhalt bündig unter dem Text, sonst daneben', await p.evaluate(() => { const r = s => document.querySelector(`#lockNotice ${s}`).getBoundingClientRect(), x = r('.ad-notice-text'), k = r('.ad-notice-buttons button');
      return [k.top >= x.bottom, Math.abs(k.left - x.left) <= 1]; }), ansicht === 'iPad hoch' ? [true, true] : [false, false], 'R-6.3');
    await pruefe('gesperrt');
    await t.schritt(p, 'APD-149/S-67 Ostsee löschen', () => loeschenKontext(p, 'd'));
    await t.schritt(p, 'APD-149/S-67 ‚Zuletzt gelöscht‘ öffnen', () => oeffneZl(p));
    await pruefe('gelöscht');
  } catch (e) { t.fehler('R-6.3', `APD-149/S-67 Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- Drehen, wenn der Inhalt seine neue Breite erst nach resize bekommt (APD-149/S-79, seit 3.76.0, AppDesign 5.19.0, P-147/7, R-6.3, R-6.6, R-8.1) ----------
// iPad vom Home-Bildschirm (1194 × 802, 834 × 1162): #app ist neben der Seitenleiste ein festes Element. Safari gibt festen Elementen ihre neue Höhe erst 4 ms nach
// resize (RLB-130, gemessen); hier auch Lage und Breite (Annahme, am Gerät nicht gemessen). Rot gegen 5.18.0: im resize zählte die alte Breite, die Vorschau blieb
// ohne 960 px, die Tage blieben hoch eine Tabelle und wurden zurück quer Kästen. Seit 3.81.0 (RLB-141) wechselt der Aufbau nicht mehr: es bleiben Kacheln, oben
// derselbe Tag, nur der Hinweis bricht um
{
  const QUER = { width: 1194, height: 802 }, HOCH = { width: 834, height: 1162 };
  const p = await t.seite(b, 'iPad quer', { theme: 'light' });
  // sehrSpaet (APD-193/T-1, seit 3.77.0, AppDesign 5.20.0): der Inhalt bekommt seine neue Breite erst, nachdem der Rollbereich den obersten Eintrag zum letzten Mal
  // eingestellt hat (zwei Bilder und 350 ms nach resize) – so geschah es in WebKit unter Last. Damit das ohne Last und sicher in dieser Folge geschieht, laufen die
  // 350 ms des Rollbereichs hier als 10 ms; die Breite folgt danach, weit vor dem Ende des Drehens (600 ms)
  const dreheSpaet = async (g, sehrSpaet = false) => {
    await p.evaluate(sehrSpaet => { const st = document.createElement('style'); document.head.append(st);
      st.textContent = ['#app', '#side'].map(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(); return !r.width || getComputedStyle(e).position !== 'fixed' ? ''
        : `${s} { left: ${r.left}px !important; right: auto !important; bottom: auto !important; box-sizing: border-box !important; width: ${r.width}px !important; height: ${r.height}px !important; }`; }).join(' ');
      window.__spaet = 0;
      const echt = window.setTimeout, bild = n => n ? requestAnimationFrame(() => bild(n - 1)) : st.remove();
      if (sehrSpaet) window.setTimeout = (f, ms, ...x) => echt(f, ms === 350 ? 10 : ms, ...x);   // bis zum Ende des resize (dieser Hörer läuft nach denen der App)
      addEventListener('resize', () => { window.__spaet = document.querySelector('#app').clientWidth; window.setTimeout = echt; if (sehrSpaet) echt(() => bild(4), 40); else echt(() => st.remove(), 4); }, { once: true }); }, sehrSpaet);
    await p.setViewportSize(g); await p.waitForTimeout(800); await ruhig(p);
  };
  try {
    await p.setViewportSize(QUER);
    await lade(p, TRIPS.map(x => x.id === 'a' ? { ...x, days: tage(2026, 8, 24, 30), end: iso(2026, 9, 22) } : x));
    for (const [id, was] of [['e', 'gesperrt'], ['a', 'Tage']]) {
      await t.schritt(p, `APD-149/S-79 ${was}: quer öffnen`, async () => { await p.click(zeile(id)); await p.waitForTimeout(500); await ruhig(p); });
      // Kante: unter der Kopfzeile
      const oben = () => p.evaluate(() => { const k = document.querySelector('#bar').getBoundingClientRect().bottom;
        return [...document.querySelectorAll('#app [data-day]')].find(x => x.getClientRects().length && x.getBoundingClientRect().bottom > k + 2)?.dataset.day ?? null; });
      if (id === 'a') { await p.evaluate(() => { const r = document.querySelector('#rolle'), e = r.querySelector('[data-day="2026-08-28"]'); r.scrollTop += e.getBoundingClientRect().top - document.querySelector('#bar').getBoundingClientRect().bottom - 2; }); await p.waitForTimeout(300); }
      const tag = await oben();
      for (const [g, lage, breitVorher, schmal] of [[HOCH, 'hoch', 827, true], [QUER, 'zurück quer', 467, false], [HOCH, 'wieder hoch', 827, true]]) {
        await t.schritt(p, `APD-149/S-79 ${was}: ${lage}`, () => dreheSpaet(g));
        t.ist(`APD-149/S-79 ${was} ${lage} Vorbereitung: im resize hat der Inhalt noch die alte Breite`, Math.abs(await p.evaluate(() => window.__spaet) - breitVorher) < 40, true, 'R-8.1');
        if (id === 'e') t.ist(`APD-149/S-79 ${was} ${lage}: nichts rollt seitlich; ‚Entsperren‘ und x ${schmal ? 'unter' : 'neben'} dem Text`, await p.evaluate(() => {
          const u = document.querySelector('.ad-notice-text').getBoundingClientRect().bottom - 2;
          return [document.querySelector('#rolle').scrollWidth > document.querySelector('#rolle').clientWidth || !!document.querySelector('#app table'), ...[...document.querySelectorAll('#lockNotice button')].map(k => k.getBoundingClientRect().top >= u)]; }), [false, schmal, schmal], 'R-6.3');
        else t.ist(`APD-149/S-79 ${was} ${lage}: Kacheln, oben derselbe Tag`, [await p.evaluate(() => !!document.querySelector('#app table')), await oben()], [false, tag], 'R-6.6');
      }
      if (id === 'a') await p.addStyleTag({ content: '* { overflow-anchor: none !important; }' });   // Chromium hielte die Stelle selbst, Safari hat keinen Scroll-Anker
      if (id === 'a') for (const [g, lage] of [[QUER, 'quer'], [HOCH, 'hoch'], [QUER, 'wieder quer']]) {   // APD-193/T-1
        await t.schritt(p, `APD-193/T-1 Breite kommt nach dem letzten Einstellen: ${lage}`, () => dreheSpaet(g, true));
        t.ist(`APD-193/T-1 Breite kommt nach dem letzten Einstellen, ${lage}: Kacheln, oben derselbe Tag`, [await p.evaluate(() => !!document.querySelector('#app table')), await oben()], [false, tag], 'R-8.1');
      }
      await p.setViewportSize(QUER); await p.waitForTimeout(700); await ruhig(p);
    }
  } catch (e) { t.fehler('R-6.6', `APD-149/S-79 Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- Zurückwischen vom linken Rand über seitlich rollendem Inhalt (APD-155/T-1 bis APD-155/T-6, seit 3.75.0, AppDesign 5.18.0, R-7.5) ----------
// Seit 3.81.0 (RLB-141) rollt im Inhalt nur noch die Zeile Reisemittel seitlich (bis 3.80.0 die Vorschau, .lockpage) – sie beginnt an derselben Stelle: in den 24 px am linken Rand geht der Finger zurück bzw. holt am iPad die Seitenleiste, weiter innen rollt sie.
// Die Karte beginnt bei 16 px – 12 px liegt noch auf der Seite daneben, 20 px schon auf ihr (dort rot gegen 3.74.0). Mit der Maus wie mit dem Finger in beiden
// Browsern, in Chromium dazu mit echten Berührungen: nur dort rollt der Browser den Inhalt wirklich mit. Gegenprobe zuletzt:edge (Rand 100 px)
for (const ansicht of ['iPhone hoch', 'iPad hoch', 'iPad quer']) {
  const p = await t.seite(b, ansicht, { theme: 'light' }), phone = ansicht.startsWith('iPhone');
  try {
    await lade(p, TRIPS.map(x => x.id === 'a' ? { ...x, transport: ['pkw', 'zug', 'rad', 'flug', 'leihwagen', 'schiff', 'bus', 'wohnmobil', 'fuss'], days: tage(2026, 8, 24, 14) } : x));
    await t.schritt(p, 'APD-155 Australien löschen und ansehen', async () => { await loeschenKontext(p, 'a'); await oeffneZl(p);
      if (phone) { await p.click(zeile('a')); await p.waitForTimeout(500); await ruhig(p); } });
    const y = await p.evaluate(() => { const r = document.querySelector('#reisemittel').getBoundingClientRect(); return Math.round(r.top + r.height / 2); });
    const lage = () => p.evaluate(() => [AD.splitview.topColumn, AD.splitview.displayMode, Math.round(document.querySelector('#reisemittel')?.scrollLeft ?? -1)]);
    // wege: Punkte [dx, dy] nach dem Aufsetzen bei x0, je in 12 kleinen Schritten
    const punkte = (x0, wege) => { const l = []; let [x, z] = [x0, y]; for (const [dx, dy] of wege) { for (let i = 1; i <= 12; i++) l.push([x + dx * i / 12, z + dy * i / 12]); x += dx; z += dy; } return l; };
    const maus = async (x0, ...wege) => { await mausWieFinger(p); await mausKlickSpaet(p); await p.mouse.move(x0, y); await p.mouse.down();
      for (const [x, z] of punkte(x0, wege)) { await p.mouse.move(x, z); await p.waitForTimeout(16); }
      await p.waitForTimeout(150); await p.mouse.up(); await p.waitForTimeout(600); await ruhig(p); await mausKlickSpaet(p, false); };
    const finger = async (x0, ...wege) => { const cdp = await p.context().newCDPSession(p), touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
      await touch('touchStart', [{ x: x0, y }]);
      for (const [x, z] of punkte(x0, wege)) { await touch('touchMove', [{ x: Math.round(x), y: Math.round(z) }]); await p.waitForTimeout(16); }
      await p.waitForTimeout(150); await touch('touchEnd', []); await cdp.detach(); await p.waitForTimeout(600); await ruhig(p); };
    const arten = t.browserName === 'chromium' ? [['Maus', maus], ['Berührung', finger]] : [['Maus', maus]];
    if (!phone) {
      // am iPad passt die Zeile in den Platz; schmaler gemacht rollt sie auch dort
      for (const breit of [false, true]) for (const [art, zieh] of arten) {
        const was = `APD-155/T-6 ${breit ? 'Zeile rollt seitlich' : 'Zeile passt'}, ${art}`;
        await t.schritt(p, `${was}: Seitenleiste aus`, async () => { await p.click('#sideHide'); await p.waitForTimeout(500); await ruhig(p); });
        await p.evaluate(an => { document.querySelector('#reisemittel').style.width = an ? '400px' : ''; }, breit);
        t.ist(`${was}: rollt seitlich`, await p.evaluate(() => { const l = document.querySelector('#reisemittel'); return l.scrollWidth > l.clientWidth + 1; }), breit, 'R-7.5');
        await zieh(20, [400, 0]);
        t.ist(`${was}: vom Rand kommt die Seitenleiste herein, die Zeile rollt nicht`, (await lage()).slice(1), ['twoBesideSecondary', 0], 'R-7.5');
      }
    } else {
      const wieder = async () => { if ((await lage())[0] === 'primary') { await p.click(zeile('a')); await p.waitForTimeout(500); await ruhig(p); } };
      for (const [art, zieh] of arten) {
        for (const x0 of [12, 20]) {
          await t.schritt(p, `APD-155/T-1 ${art}: ab ${x0} px nach rechts wischen`, () => zieh(x0, [270, 0]));
          t.ist(`APD-155/T-1 ${art}: ab ${x0} px zurück zur Liste ‚Zuletzt gelöscht‘`, [(await lage())[0], (await kopf(p))[0]], ['primary', 'Zuletzt gelöscht'], 'R-7.5');
          await wieder();
        }
        await p.evaluate(() => { document.querySelector('#reisemittel').scrollLeft = 200; }); await p.waitForTimeout(150);
        await zieh(20, [270, 0]);
        t.ist(`APD-155/T-2 ${art}: Zeile nach rechts gerollt, vom Rand trotzdem zurück`, (await lage())[0], 'primary', 'R-7.5');
        await wieder();
        await p.evaluate(() => { document.querySelector('#reisemittel').scrollLeft = 200; }); await p.waitForTimeout(150);
        await zieh(60, [270, 0]);
        const innen = await lage();
        t.ist(`APD-155/T-3 ${art}: ab 60 px kein Zurück`, innen[0], 'secondary', 'R-7.5');
        if (art === 'Berührung') t.wahr(`APD-155/T-3 Berührung: ab 60 px rollt die Zeile (200 → ${innen[2]} px)`, innen[2] >= 0 && innen[2] < 100, 'R-7.5');
        await wieder();
        const oben = () => p.evaluate(() => Math.round(document.querySelector('#rolle').scrollTop)), vor = await oben();
        await zieh(20, [4, -160]);
        t.ist(`APD-155/T-4 ${art}: am Rand senkrecht kein Zurück`, (await lage())[0], 'secondary', 'R-7.5');
        if (art === 'Berührung') t.wahr(`APD-155/T-4 Berührung: die Seite rollt (${vor} → ${await oben()} px)`, await oben() > vor + 40, 'R-7.5');
        await p.evaluate(() => { document.querySelector('#rolle').scrollTop = 0; }); await p.waitForTimeout(200);
        await wieder();
        await p.evaluate(() => { document.querySelector('#reisemittel').scrollLeft = 0; });
        await zieh(20, [30, 0], [-26, 0]);
        t.ist(`APD-155/T-5 ${art}: 30 px und zurückgezogen – federt zurück, nichts verschoben`, [...await lage(), await p.evaluate(() => getComputedStyle(app).transform)], ['secondary', 'twoBesideSecondary', 0, 'none'], 'R-7.5');
        await wieder();
      }
    }
  } catch (e) { t.fehler('R-7.5', `APD-155 Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}

// ---------- Stichproben iPad hoch hell und iPhone quer hell ----------
for (const ansicht of ['iPad hoch', 'iPhone quer']) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  try {
    await lade(p);
    const phone = await p.evaluate(() => AD.isPhone());
    if (!phone && await p.evaluate(() => side.hidden || !side.getClientRects().length)) { await p.click('[data-side-toggle]'); await p.waitForTimeout(500); await ruhig(p); }
    await t.schritt(p, 'RLB-126/T-1 Wien lange drücken → ‚Reiselogbuch löschen‘', () => loeschenKontext(p, 'c'));
    await geloescht(p, 'c', 'aus dem Kontextmenü');
    await t.schritt(p, 'RLB-126/T-1 Toskana wischen → ‚Löschen‘', () => loeschenWischen(p, 'b'));
    await geloescht(p, 'b', 'mit Wischen');
    await t.schritt(p, 'RLB-126/T-3 ‚Zuletzt gelöscht‘ antippen', () => oeffneZl(p));
    t.ist('RLB-126/T-3 Kopf und Reihenfolge', [await kopf(p), await reihen(p)], [['Zuletzt gelöscht', '2 Reiselogbücher'], 'b,c'], 'R-7.10');
    await t.schritt(p, 'RLB-126/T-4 Wien antippen', async () => { await p.click(zeile('c')); await p.waitForTimeout(500); await ruhig(p); });
    t.wahr('RLB-126/T-4 Vorschau mit Hinweis und ‚Wiederherstellen‘', await p.evaluate(() => !!document.querySelector('#app .ad-recentlydeleted-notice .ad-notice-buttons button')), 'R-7.10');
    if (!phone) {
      const vp = p.viewportSize();
      await t.schritt(p, 'RLB-126/T-11 drehen (quer)', async () => { await p.setViewportSize({ width: vp.height, height: vp.width }); await p.waitForTimeout(700); await ruhig(p); });
      t.ist('RLB-126/T-11 nach dem Drehen: Vorschau bleibt, Wien gewählt', await p.evaluate(() => [deletedView, deletedOpen, !!document.querySelector('#app .ad-recentlydeleted-notice')]), [true, 'c', true], 'R-8.1');
      await t.schritt(p, 'RLB-126/T-11 zurückdrehen', async () => { await p.setViewportSize(vp); await p.waitForTimeout(700); await ruhig(p); });
    }
    await t.schritt(p, 'RLB-126/T-5 ‚Wiederherstellen‘', async () => { await p.click('#app .ad-recentlydeleted-notice .ad-notice-buttons button'); await p.waitForTimeout(500); await ruhig(p); });
    t.ist('RLB-126/T-5 Wien offen, noch 1 gelöscht', await p.evaluate(() => [currentTripId, recentlyDeleted.items.map(x => x.id).join()]), ['c', 'b'], 'R-7.10');
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}
// ---------- APD-152/T-8 und T-4: zwei Geräte über ‚Backup laden‘ (iPad quer hell, iPhone hoch dunkel) ----------
{
  const ipad = await t.seite(b, 'iPad quer', { theme: 'light' }), iphone = await t.seite(b, 'iPhone hoch', { theme: 'dark' });
  const wo = p => { t.ort = p === ipad ? 'iPad quer hell' : 'iPhone hoch dunkel'; };
  const S = (p, name, fn) => { wo(p); return t.schritt(p, name, fn); };
  // gemeinsamer Ausgangsstand wie nach ‚Ersetzen‘: jedes Feld und jeder Tag mit Zeitpunkt (vor einer Stunde, iPad)
  const t0 = Date.now() - 3600000, NEBEN = ['id', 'days', 'dayAt', 'metaAt', 'changedAt', 'changedOn', 'outputCounter'];
  const START = TRIPS.map(x => ({ ...structuredClone(x), metaAt: Object.fromEntries(Object.keys(x).filter(k => !NEBEN.includes(k)).map(k => [k, t0])),
    dayAt: Object.fromEntries(Object.entries(x.days).map(([d, v]) => [d, Object.fromEntries(Object.keys(v).map(k => [k, t0]))])), changedAt: t0, changedOn: 'iPad' }));
  const startliste = async p => { for (let n = 0; n < 3 && await p.locator('#back').isVisible().catch(() => false); n++) { await p.click('#back'); await p.waitForTimeout(500); await ruhig(p); }
    if (await p.locator('.ad-recentlydeleted-back').isVisible().catch(() => false)) { await p.click('.ad-recentlydeleted-back'); await p.waitForTimeout(500); await ruhig(p); } };
  const beide = async () => { await lade(ipad, START); await lade(iphone, START); await startliste(iphone); };
  const backup = p => p.evaluate(() => AD.backupFileOf('Reiselogbuch', db).content);
  const backupLaden = async (p, inhalt) => {
    await p.click('#sideMore'); await p.waitForSelector('.menu .mi', { timeout: 4000 }); await p.waitForTimeout(300);
    const [chooser] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.menu .mi', { hasText: 'Backup laden' }).click()]);
    await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(inhalt) });
    await p.waitForSelector('.pop', { timeout: 4000 }); await p.waitForTimeout(400);
    await p.locator('.pop button', { hasText: 'Abgleichen' }).click(); await p.waitForTimeout(500); await ruhig(p);
  };
  const meldung = p => p.evaluate(() => document.querySelector('#msg[open] .ad-alert-message')?.textContent.replace(/\s+/g, ' ').trim() || '');
  const bericht = async p => { await p.click('#msg [data-act]'); await p.waitForTimeout(400); await ruhig(p); };
  const berichtHtml = p => p.evaluate(() => document.querySelector('#dlg .sync-report')?.innerHTML || '');
  const wien = p => p.evaluate(() => { const x = getTrip('c'); return x ? [x.participants, x.days['2026-03-12']?.program] : null; });
  const stempel = p => p.evaluate(() => { const x = getTrip('c'); return x ? structuredClone({ metaAt: x.metaAt, dayAt: x.dayAt, changedAt: x.changedAt, changedOn: x.changedOn }) : null; });
  const wiederherstellen = async p => {
    await S(p, 'APD-152 iPad: ‚Zuletzt gelöscht‘ antippen', () => oeffneZl(p));
    await S(p, 'APD-152 iPad: Wien antippen', async () => { await p.click(zeile('c')); await p.waitForTimeout(400); await ruhig(p); });
    await S(p, 'APD-152 iPad: ‚Wiederherstellen‘ (Wien)', async () => { await p.click('#app .ad-recentlydeleted-notice .ad-notice-buttons button'); await p.waitForTimeout(400); await ruhig(p); });
  };
  try {
    // APD-152/T-8 (wie APD-152/T-1): das iPhone kannte die Löschung nicht
    await beide();
    const vorher = await stempel(ipad);
    await S(ipad, 'APD-152/T-8 iPad: Wien lange drücken → ‚Reiselogbuch löschen‘', () => loeschenKontext(ipad, 'c'));
    await ipad.waitForTimeout(20);
    await S(iphone, 'APD-152/T-8 iPhone: Reiseteilnehmer und ersten Tag von Wien ändern (ohne Abgleich)', async () => {
      await iphone.evaluate(() => { const x = getTrip('c'); x.participants = 'G und K'; x.days['2026-03-12'].program = 'Stephansdom'; save(); render(); }); await ruhig(iphone); });
    await iphone.waitForTimeout(20);
    await wiederherstellen(ipad);
    const nachher = await stempel(ipad);
    t.ist('APD-152/T-8 iPad nach ‚Wiederherstellen‘: Zeitpunkte der Felder und Tage wie vor dem Löschen, ‚geändert am‘ neu',
      [JSON.stringify(nachher?.metaAt) === JSON.stringify(vorher.metaAt), JSON.stringify(nachher?.dayAt) === JSON.stringify(vorher.dayAt), nachher?.changedAt > vorher.changedAt, nachher?.changedOn], [true, true, true, 'iPad'], 'R-7.10');
    const vomIpad = await backup(ipad), vomIphone = await backup(iphone);
    await S(iphone, 'APD-152/T-8 iPhone: Backup vom iPad laden → Abgleichen', () => backupLaden(iphone, vomIpad));
    t.ist('APD-152/T-8 iPhone lädt das Backup vom iPad: die Änderungen vom iPhone bleiben', await wien(iphone), ['G und K', 'Stephansdom'], 'R-9.3');
    t.ist('APD-152/T-8 iPhone: Meldung nach dem Abgleichen', await meldung(iphone), /Auf diesem iPhone hat sich nichts geändert – Hinweise im Abgleichbericht\./, 'R-9.4');
    await S(iphone, 'APD-152/T-8 iPhone: ‚Abgleichbericht anzeigen‘', () => bericht(iphone));
    { const h = await berichtHtml(iphone);
      t.ist('APD-152/T-8 iPhone: Abgleichbericht – Wien unter ‚Auf diesem iPhone neuer als im Backup – bleibt so‘ mit den Änderungen vom iPhone, keine Änderung hier',
        [h.includes('<tbody data-kind="newer" data-title="Wien"'), h.includes('G und K') && h.includes('Stephansdom'), h.includes('data-kind="updated"')], [true, true, false], 'R-9.4'); }
    await S(iphone, 'APD-152/T-8 iPhone: Abgleichbericht schließen', async () => { await iphone.click('#dlgX'); await iphone.waitForTimeout(400); await zu(iphone); });
    await S(ipad, 'APD-152/T-8 iPad: Backup vom iPhone laden → Abgleichen', () => backupLaden(ipad, vomIphone));
    t.ist('APD-152/T-8 iPad lädt das Backup vom iPhone: übernimmt die Änderungen vom iPhone', await wien(ipad), ['G und K', 'Stephansdom'], 'R-9.3');
    await S(ipad, 'APD-152/T-8 iPad: ‚Abgleichbericht anzeigen‘', () => bericht(ipad));
    { const h = await berichtHtml(ipad);
      t.ist('APD-152/T-8 iPad: Abgleichbericht – Wien unter ‚Änderungen auf diesem iPad‘ mit den Änderungen vom iPhone',
        [h.includes('<tbody data-kind="updated" data-title="Wien"'), h.includes('G und K') && h.includes('Stephansdom')], [true, true], 'R-9.4'); }
    await S(ipad, 'APD-152/T-8 iPad: Abgleichbericht schließen', async () => { await ipad.click('#dlgX'); await ipad.waitForTimeout(400); await zu(ipad); });
    // APD-152/T-4: das iPhone kennt die Löschung (hat das Backup vom iPad geladen), dann stellt das iPad wieder her
    await beide();
    await S(ipad, 'APD-152/T-4 iPad: Wien lange drücken → ‚Reiselogbuch löschen‘', () => loeschenKontext(ipad, 'c'));
    const geloescht = await backup(ipad);
    await S(iphone, 'APD-152/T-4 iPhone: Backup vom iPad laden → Abgleichen (Wien gelöscht)', async () => { await backupLaden(iphone, geloescht); await zu(iphone); });
    t.ist('APD-152/T-4 iPhone kennt die Löschung: Wien in ‚Zuletzt gelöscht‘', [await wien(iphone), await papierkorb(iphone)], [null, ['c']], 'R-7.10');
    await ipad.waitForTimeout(20);
    await wiederherstellen(ipad);
    const zurueck = await backup(ipad), vomIphone2 = await backup(iphone);
    await S(iphone, 'APD-152/T-4 iPhone: Backup vom iPad laden → Abgleichen (Wien wiederhergestellt)', () => backupLaden(iphone, zurueck));
    t.ist('APD-152/T-4 iPhone: Wien ist zurück, ‚Zuletzt gelöscht‘ leer, keine Kachel ‚Zuletzt gelöscht‘', [await wien(iphone), await papierkorb(iphone), await kachelZl(iphone)], [['G', 'Programm 1'], [], null], 'R-7.10');
    await S(iphone, 'APD-152/T-4 iPhone: Meldung schließen', () => zu(iphone));
    await S(ipad, 'APD-152/T-4 iPad: Backup vom iPhone laden → Abgleichen', async () => { await backupLaden(ipad, vomIphone2); await zu(ipad); });
    t.ist('APD-152/T-4 iPad: Wien bleibt, ‚Zuletzt gelöscht‘ leer', [await wien(ipad), await papierkorb(ipad)], [['G', 'Programm 1'], []], 'R-7.10');
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await ipad.close(); await iphone.close();
}
await t.ende(b);
