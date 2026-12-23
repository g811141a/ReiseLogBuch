// Reiselogbuch-Test: ablauf-feld-rollen – AppDesign APD-115 (R-4.5 ‚wie Apple nur so weit gerollt wie nötig‘, Designrichtlinie 13 ‚Lösung in ui.js‘;
// Testfall-Liste AppDesign arbeit/APD-115 Testfall-Liste.md APD-115/M-1 bis M-11, seit 3.54.0 / AppDesign 4.56.0): Feld am unteren Fensterrand
// antippen (endet 16 px über der Tastatur, liegt es schon darüber: nichts), Verlauf oben (nichts rollt), langer Verlauf (Cursorzeile und eine halbe
// Zeile darunter), Feld wechseln bei offener Tastatur (APD-115/W-4: ui.js setzt den Fokus selbst, Safari verschiebt nicht, APD-115/N-16), Schritte 6
// bis 8 vom Gerät (in jedem Bild Kopfzeile und Fensterkopf still, beim Schließen bleibt der Rollstand, APD-115/N-13), seit 3.55.0
// die Vorschläge wieder über dem Feld (RLB-123/B-1, ersetzt APD-115/M-8) und beim Antippen des langen Verlaufs der Cursor am Ende (R-5.11 – die Zeile mit
// dem Cursor ist dann die letzte, AppDesign APD-126/W-6). Alle vier Lagen, hell, im Safari-Modell (apd115, fokusSelbst).
// Seit 3.73.0 (AppDesign APD-161, R-4.5; arbeit/APD-161 0054 Entscheidungsvorlage.md, APD-161/T-1 bis APD-161/T-10): Pfeil ‚vorheriges Feld‘ bei offener Tastatur zu einem
// Feld am oder über dem oberen Rand des Fensterinhalts (pfeilFaelle) – iPhone quer und hoch, iPad quer.
// Aufruf im Repo-Ordner: node tests/ablauf-feld-rollen.mjs
//   PRUEF_V=alt …     Gegenprobe: ui.js der Fassung 4.55.0 – M-1 bis M-3 (rollt zu weit), M-7 und M-11 müssen rot werden
//   PRUEF_V=4.71.1 …  Gegenprobe APD-161 (seit 3.73.0): die geladene ui.js mit den zwei Stellen aus APD-151 wie in 4.71.1 (mit der ganzen ui.js 4.71.1
//                     startet die App nicht, ‚AD is not defined‘) – APD-161/T-4, APD-161/T-5, APD-161/T-7, APD-161/T-8 und am iPhone quer APD-161/T-10 rot, in Chromium dazu
//                     APD-161/T-1 und APD-161/T-3 (zwei Schübe). APD-161/T-2 bleibt grün: am iPhone quer meldet das Modell nach dem Fokus eine Verschiebung, feldZeigen rollt dann doch
//   PRUEF_FOKUS=alt … Gegenprobe Modell: ohne APD-115/N-16 (Safari verschiebt auch bei selbst gesetztem Fokus) – M-7/M-11 rot
//   PRUEF_M5=unten|oben … Gegenprobe M-5 (seit 3.69.0): Cursorzeile 20 px unter die Tastatur bzw. 10 px unter den Schatten verschoben – M-5 muss rot werden
//   PRUEF_NUR=APD-161 …   nur APD-161/T-1 bis APD-161/T-10 (während der Arbeit)
//   PRUEF_ANSICHT='iPhone quer' …   nur eine Ansicht (während der Arbeit)
import * as pw from 'playwright';
import { readFileSync } from 'node:fs';
import { pruefung, navFertig, warteBis } from '../../AppDesign/fassung/5.19.1/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.19.1/tests/hig.mjs';
import { checkTastaturStill, STILL_LEISTEN, STILL_LINKS } from '../../AppDesign/fassung/5.19.1/tests/ablauf.mjs';
import { safariModell } from '../../AppDesign/fassung/5.19.1/tests/safari.mjs';
const t = pruefung('ablauf-feld-rollen', pw, { out: new URL('out/', import.meta.url), hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', 'table.days .ln:not(.q) a'] }) });
const heute = process.env.PRUEF_V === 'alt', wie471 = process.env.PRUEF_V === '4.71.1';
// Gegenprobe APD-161: beim Fokus rollt ein Feld über dem oberen Rand nicht gleich zurück, feldZeigen rollt die Cursorzeile ohne Grenze nach oben (Stand vor 5.0.0, APD-151).
// Fehlt eine Stelle in der geladenen ui.js, bricht die Gegenprobe ab, statt still grün zu sein
const STELLEN_471 = [['if (n <= 0) { if (kbOffen() && f.getBoundingClientRect().top < c.getBoundingClientRect().top + fokusRand(f) - 1) feldZeigen(f); return; }', 'if (n <= 0) return;'],
  ['if (zu > u) scrollBy(c, Math.min(zu - u, zo - oben - rand));', 'if (zu > u) scrollBy(c, zu - u);']];
const uiWie471 = version => STELLEN_471.reduce((s, [neu, alt]) => { if (s.split(neu).length !== 2) throw new Error(`Gegenprobe PRUEF_V=4.71.1: Stelle fehlt in ui.js ${version}: ${neu}`); return s.replace(neu, () => alt); },
  readFileSync(new URL(`../../AppDesign/fassung/${version}/ui.js`, import.meta.url), 'utf8'));
const APP = new URL('../index.html', import.meta.url).href;
const TAG = '2026-08-25', LANG = '2026-08-27';   // kurzer Verlauf; langer Verlauf (14 Zeilen)
// Beispielreise wie im Muster APD-115: 12 Tage, Tag 4 mit langem Verlauf
const days = {}, VERLAUF = ['Frühstück im Hotel', 'Spaziergang zum Hafen', 'Fähre nach Manly', 'Mittagessen am Strand', 'Rückfahrt mit der Fähre'];
const LANGER = Array.from({ length: 14 }, (_, i) => `Punkt ${i + 1}: ${['Opera House', 'Botanischer Garten', 'Circular Quay', 'The Rocks', 'Harbour Bridge', 'Darling Harbour', 'Chinatown'][i % 7]}`).join('\n');
for (let i = 0; i < 12; i++) days[new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10)] = { weather: '☀️', program: i === 3 ? LANGER : VERLAUF.slice(0, 2 + i % 4).join('\n'),
  comment: i % 2 ? '😊 schöner Tag' : '', quarter: 'Oaks Hotel ' + (1 + (i >> 2)), place: 'Sydney, Australien' };
const trips = [{ id: 'muster', title: 'Australien', participants: 'Anna, Ben', start: '2026-08-24', end: '2026-09-04', transport: ['flug'], days, foodColumn: true }];
const b = await t.browser();

// Feld an den unteren Rand des Fensterinhalts rollen (wie im Befund ‚unten‘), so dass es gerade noch ganz sichtbar ist
const ansEnde = (p, sel) => p.evaluate(sel => { const f = document.querySelector(sel), c = f.closest('.dlg-body');
  c.scrollTop += f.getBoundingClientRect().bottom - (Math.min(c.getBoundingClientRect().bottom, innerHeight) - 4); }, sel);
// Lage nach dem Antippen (Bildschirm = Lage minus offsetTop)
const lage = (p, sel) => p.evaluate(sel => { const o = __safari.top(), f = document.querySelector(sel), r = f.getBoundingClientRect(), c = f.closest('.dlg-body');
  return { oben: Math.round(r.top - o), unten: Math.round(r.bottom - o), kb: __safari.hoehe(), ct: Math.round(c.getBoundingClientRect().top - o), cb: Math.round(c.getBoundingClientRect().bottom - o), y: Math.round(c.scrollTop),
    fokus: document.activeElement === f, offen: __safari.offen }; }, sel);
// Cursorzeile des Verlaufs auf dem Bildschirm (APD-115/M-5, APD-161/T-10)
const cursorLage = p => p.evaluate(() => { const o = __safari.top(), f = document.querySelector('#fProgram'), s = getComputedStyle(f), lh = parseFloat(s.lineHeight);
  // Fokus-Umrandung und Schatten über der Oberkante (wie fokusRand in ui.js)
  let rand = s.outlineStyle !== 'none' ? (parseFloat(s.outlineWidth) || 0) + (parseFloat(s.outlineOffset) || 0) : 0;
  for (const b of s.boxShadow === 'none' ? [] : s.boxShadow.replace(/\([^)]*\)/g, '').split(',')) {
    if (/inset/.test(b)) continue;
    const [, y = 0, blur = 0, spread = 0] = (b.match(/-?[\d.]+px/g) || []).map(parseFloat);
    rand = Math.max(rand, blur + spread - y);
  }
  // Cursorzeile aus dem Spiegel (wie ui.js)
  const r = f.getBoundingClientRect(), m = document.createElement('div');
  for (const k of ['boxSizing', 'width', 'fontFamily', 'fontSize', 'lineHeight', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderLeftWidth', 'borderRightWidth', 'borderStyle']) m.style[k] = s[k];
  Object.assign(m.style, { position: 'absolute', visibility: 'hidden', left: '-9999px', top: '0', whiteSpace: 'pre-wrap', overflowWrap: 'break-word' });
  m.textContent = f.value.slice(0, f.selectionEnd); const k = document.createElement('span'); k.textContent = '​'; m.append(k); document.body.append(m);
  const top = r.top + parseFloat(s.borderTopWidth) + k.offsetTop - o; m.remove();
  return { top: Math.round(top), zu: Math.round(top + lh), unten: Math.round(top + lh * 1.5), lh, rand: Math.ceil(rand), kb: __safari.hoehe(), pan: __safari.top(), fokus: document.activeElement === f, ct: Math.round(f.closest('.dlg-body').getBoundingClientRect().top - o) }; });
// APD-161 (seit 3.73.0): Ziel-Feld im Verhältnis zum oberen Rand des Fensterinhalts und wo es nach ui.js danach liegen muss – dieselben Fälle wie feldZeigen
// (bzw. noetig beim Fokus): zu hoch für den sichtbaren Teil → beginnt bei rand (Umrandung und Schatten, fokusRand); endet zu tief → 16 px über dem Ende;
// beginnt über rand → max(16, rand); sonst unverändert
const zielLage = (p, sel) => p.evaluate(sel => { const f = document.querySelector(sel), c = f.closest('.dlg-body'), r = f.getBoundingClientRect(), b = c.getBoundingClientRect(), s = getComputedStyle(f);
  let rand = s.outlineStyle !== 'none' ? (parseFloat(s.outlineWidth) || 0) + (parseFloat(s.outlineOffset) || 0) : 0;
  for (const x of s.boxShadow === 'none' ? [] : s.boxShadow.replace(/\([^)]*\)/g, '').split(',')) {
    if (/inset/.test(x)) continue;
    const [, y = 0, blur = 0, spread = 0] = (x.match(/-?[\d.]+px/g) || []).map(parseFloat);
    rand = Math.max(rand, blur + spread - y);
  }
  return { top: r.top - b.top, h: r.height, frei: b.height, rand: Math.ceil(rand), fokus: document.activeElement === f, offen: __safari.offen }; }, sel);
const zielSoll = (top, h, frei, rand) => h > frei - 16 - rand ? rand : top + h > frei - 16 ? frei - 16 - h : top < rand ? Math.max(16, rand) : top;
// Wartet auf den Endzustand nach einer Bewegung (Zusammenarbeit 0 Nr. 1): Tastatur wie verlangt, das Modell hat Safaris Lage gemeldet (nichts steht mehr aus), keine laufende
// Animation, Lage von Fenster und Feld und Rollstand über mindestens zwei Bilder und 150 ms gleich (länger als Safaris späteste Meldung beim Wechsel, wechselVerzug
// 135 ms – ein zweiter Schub käme danach); höchstens 5 s
const ruht = async (p, sel, was) => {
  await p.evaluate(() => { window.__ruht = { lage: '', seit: performance.now(), n: 0 }; });
  return warteBis(p, sel => { const s = __safari, w = window.__ruht, f = document.querySelector(sel), c = f.closest('.dlg-body'), a = f.getBoundingClientRect(), b = c.getBoundingClientRect(), jetzt = performance.now();
    const offen = !s.offen || s.warte || s.wechselT || s.zuT || s.gemeldet.top !== s.top() || s.gemeldet.h !== s.hoehe() || document.getAnimations().some(x => x.playState === 'running' || x.pending);
    const lage = offen ? '' : [a.top, a.height, b.top, b.height, c.scrollTop, s.top()].map(x => Math.round(x * 10)).join();
    if (!lage || lage !== w.lage) { w.lage = lage; w.seit = jetzt; w.n = 0; return false; }
    return ++w.n >= 1 && jetzt - w.seit >= 150; }, { was: `${was}: Endzustand`, max: 5000, arg: sel });
};
// Fenster mit dem Finger rollen, bis das Feld bei top px unter dem oberen Rand des Fensterinhalts beginnt (Berührung, damit ui.js es nicht zurückstellt, APD-36/S-9)
const rolleZu = (p, sel, top) => p.evaluate(([sel, top]) => { const f = document.querySelector(sel), c = f.closest('.dlg-body');
  c.dispatchEvent(new Event('touchstart', { bubbles: true })); c.scrollTop += f.getBoundingClientRect().top - c.getBoundingClientRect().top - top;
  c.dispatchEvent(new Event('touchend', { bubbles: true })); }, [sel, top]);
// Fokus wie mit dem Pfeil über der Tastatur (ohne Berührung), dabei jeden Schub des Fensterinhalts mitzählen
const pfeilZu = (p, sel) => p.evaluate(sel => { const f = document.querySelector(sel), c = f.closest('.dlg-body'); window.__schuebe = []; let y = c.scrollTop;
  c.addEventListener('scroll', () => { if (Math.abs(c.scrollTop - y) > 1) { __schuebe.push(Math.round(c.scrollTop - y)); y = c.scrollTop; } }); f.focus(); }, sel);
async function oeffne(p, v, iso) {
  await p.goto(APP);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'muster' }, trips: x })), trips);
  await p.reload(); await p.waitForTimeout(500);
  if (await p.locator('#side .side-row[data-id="muster"]').isVisible().catch(() => false)) { await p.locator('#side .side-row[data-id="muster"]').click(); await p.waitForTimeout(400); await navFertig(p); }
  await p.locator(`#app [data-day="${iso}"]`).first().click(); await p.waitForTimeout(600);
}
async function neu(ansicht, v, iso = TAG) {
  const p = await t.seite(b, ansicht, { theme: 'light' });
  // Gegenprobe: ui.js 4.55.0, als 4.56.0 gemeldet (sonst meldet die App ‚AppDesign zu alt‘)
  if (heute) await p.route(/fassung\/4\.56\.0\/ui\.js$/, r => r.fulfill({ body: readFileSync(new URL('../../AppDesign/fassung/4.55.0/ui.js', import.meta.url), 'utf8')
    .replace(/AD_VERSION = '4\.55\.0'/, "AD_VERSION = '4.56.0'"), contentType: 'text/javascript' }));
  if (wie471) { const version = readFileSync(new URL('../index.html', import.meta.url), 'utf8').match(/fassung\/([\d.]+)\/ui\.js/)[1], body = uiWie471(version);
    await p.route(`**/fassung/${version}/ui.js`, r => r.fulfill({ body, contentType: 'text/javascript' })); }
  await oeffne(p, v, iso);
  await safariModell(p, ansicht, { auto: true, leisten: STILL_LEISTEN, links: STILL_LINKS, fokusSelbst: process.env.PRUEF_FOKUS !== 'alt' });   // Modell mit Befund APD-115/N-11, APD-115/N-16 (Standard seit 4.56.0)
  return p;
}
const E = (regel, was) => t.liste([`${t.ort}: ${regel} ${was}`]);

// APD-161 (seit 3.73.0, R-4.5): Tastatur offen, Fokus wie mit dem Pfeil ‚vorheriges Feld‘ auf ein Feld, das −10, 5 bzw. 40 px unter dem oberen Rand des Fensterinhalts
// beginnt – es rollt in einem Schub dorthin, wo feldZeigen es hinstellt (zielSoll), sonst gar nicht. iPhone quer Quartier (von Ort), iPhone hoch und iPad quer
// Kommentar (von Quartier; Quartier selbst liegt dort am Ende des Inhalts und lässt sich nicht bis zum oberen Rand rollen). Am iPhone quer ist Quartier höher
// als der Platz zwischen Schatten und 16 px über der Tastatur (47 von 17 px) – es beginnt darum in allen drei Fällen beim Schatten, auch von 40 px aus
async function pfeilFaelle(ansicht, v) {
  const T161 = { 'iPhone quer': [1, '#fQuarter', '#fPlace'], 'iPhone hoch': [4, '#fComment', '#fQuarter'], 'iPad quer': [7, '#fComment', '#fQuarter'] }[ansicht];
  if (!T161) return;
  for (const [i, start] of [-10, 5, 40].entries()) {
    const [n, ziel, von] = T161, fall = `APD-161/T-${n + i}`, wo = `${ziel} von ${von}, Oberkante ${start} px`;
    const p = await neu(ansicht, v);
    await p.tap(von); const m1 = await ruht(p, von, 'Tastatur auf');
    await rolleZu(p, ziel, start); const m2 = await ruht(p, ziel, 'gerollt'), a = await zielLage(p, ziel);
    if (m1 || m2 || !a.offen || Math.abs(a.top - start) > 1) { E(fall, `Vorbereitung ${wo}: ${m1 || m2 || `Feld bei ${a.top.toFixed(1)} px, Tastatur ${a.offen ? 'offen' : 'zu'}`}`); await p.close(); continue; }
    await pfeilZu(p, ziel); const m3 = await ruht(p, ziel, 'nach dem Pfeil');
    const l = await zielLage(p, ziel), schuebe = await p.evaluate(() => __schuebe), soll = zielSoll(a.top, l.h, l.frei, l.rand), rollt = Math.abs(soll - a.top) > 1;
    const mass = `${a.top.toFixed(1)} → ${l.top.toFixed(1)} px, soll ${soll.toFixed(1)} (Feld ${Math.round(l.h)} px hoch, Fensterinhalt ${Math.round(l.frei)} px, Schatten ${l.rand} px), Schübe ${schuebe.join(', ') || 'keine'}`;
    if (m3) E(fall, `${wo}: ${m3}`);
    if (!l.fokus || !l.offen) E(fall, `${wo}: kein Fokus bzw. keine Tastatur`);
    else if (Math.abs(l.top - soll) > 1) E(fall, `${wo}: ${l.top < -1 ? 'halb verdeckt' : l.top < l.rand - 1 ? 'Schatten abgeschnitten' : 'falsche Lage'} – ${mass}`);
    else if (schuebe.length !== (rollt ? 1 : 0)) E(fall, `${wo}: ${schuebe.length} Schübe statt ${rollt ? 1 : 0} – ${mass}`);
    else console.log(`ℹ ${t.ort} ${fall} ${wo}: ${mass}`);
    await p.close();
  }
  // APD-161/T-10: langer Verlauf (höher als der sichtbare Teil), Oberkante 10 px über dem Rand, Fokus wie mit dem Pfeil – höchstens ein Schub, danach liegt die Zeile mit
  // dem Cursor unter dem Schatten und über der Tastatur
  {
    const p = await neu(ansicht, v, LANG), wo = 'langer Verlauf von #fComment, Oberkante -10 px';
    await p.tap('#fComment'); const m1 = await ruht(p, '#fComment', 'Tastatur auf');
    await rolleZu(p, '#fProgram', -10); const m2 = await ruht(p, '#fProgram', 'gerollt'), a = await zielLage(p, '#fProgram');
    if (m1 || m2 || !a.offen || Math.abs(a.top + 10) > 1 || a.h <= a.frei - 16 - a.rand) E('APD-161/T-10', `Vorbereitung ${wo}: ${m1 || m2 || `Feld bei ${a.top.toFixed(1)} px, ${Math.round(a.h)} px hoch, Fensterinhalt ${Math.round(a.frei)} px, Tastatur ${a.offen ? 'offen' : 'zu'}`}`);
    else {
      await pfeilZu(p, '#fProgram'); const m3 = await ruht(p, '#fProgram', 'nach dem Pfeil');
      const l = await cursorLage(p), schuebe = await p.evaluate(() => __schuebe);
      const mass = `Cursorzeile ${l.top}–${l.zu} px, Fensterinhalt ab ${l.ct} px, Schatten ${l.rand} px, Tastatur ab ${l.kb} px, Schübe ${schuebe.join(', ') || 'keine'}`;
      if (m3) E('APD-161/T-10', `${wo}: ${m3}`);
      if (!l.fokus) E('APD-161/T-10', `${wo}: kein Fokus`);
      else if (l.top < l.ct + l.rand - 1 || l.zu > l.kb + 1) E('APD-161/T-10', `${wo}: Zeile mit dem Cursor nicht zwischen Schatten und Tastatur – ${mass}`);
      else if (schuebe.length > 1) E('APD-161/T-10', `${wo}: ${schuebe.length} Schübe statt höchstens einem – ${mass}`);
      else console.log(`ℹ ${t.ort} APD-161/T-10 ${wo}: ${mass}`);
    }
    await p.close();
  }
}

for (const ansicht of ['iPhone hoch', 'iPad quer', 'iPad hoch', 'iPhone quer'].filter(a => !process.env.PRUEF_ANSICHT || a === process.env.PRUEF_ANSICHT)) {
  for (const v of ['a']) {   // Variante A (APD-115/E-6) – seit 3.54.0 die App
    t.ort = `${ansicht} hell${heute ? ' (Gegenprobe 4.55.0)' : wie471 ? ' (Gegenprobe wie 4.71.1)' : ''}`;
    if (process.env.PRUEF_NUR === 'APD-161') { await pfeilFaelle(ansicht, v); continue; }
    const quer = ansicht === 'iPhone quer';
    // APD-115/M-1, M-2, M-3: Feld am unteren Rand antippen – es rollt nur so weit, dass es 16 px über der Tastatur endet (± 3); kein Sprung
    for (const [m, sel] of [['M-1', '#fProgram'], ['M-2', '#fComment'], ['M-3', '#fQuarter'], ['M-3', '#fPrice']]) {
      const p = await neu(ansicht, v);
      if (sel === '#fPrice' && !await p.locator(sel).isVisible()) { await p.close(); continue; }
      await ansEnde(p, sel); await p.waitForTimeout(300);
      const y0 = await p.evaluate(sel => document.querySelector(sel).closest('.dlg-body').scrollTop, sel);
      await p.tap(sel); await p.waitForTimeout(800);
      const l = await lage(p, sel), lim = Math.min(l.kb, l.cb) - 16, passt = l.unten - l.oben <= lim - l.ct - 25, still = Math.abs(l.y - y0) <= 1;
      if (!l.fokus || !l.offen) E(`APD-115/${m}`, `${sel}: kein Fokus bzw. keine Tastatur`);
      else if (passt && (still ? l.unten > lim + 3 : Math.abs(l.unten - lim) > 3)) E(`APD-115/${m}`, `${sel} endet bei ${l.unten} px statt ${lim} (16 px über Tastatur ab ${l.kb} bzw. Fensterende ${l.cb}, gerollt ${y0} → ${l.y}) – ${l.unten < lim ? 'rollt zu weit (nicht wie Apple)' : 'zu wenig'}`);
      else if (!passt) console.log(`ℹ ${t.ort} APD-115/${m} ${sel} höher als der sichtbare Teil: ${l.oben}–${l.unten} px, Tastatur ab ${l.kb}`);
      await p.close();
      // kein Sprung (R-4.5, APD-36/B-4); ‚nicht ganz über der Tastatur‘ gilt für hohe Textfelder nach V-3 nicht mehr (dort M-5)
      const q = await neu(ansicht, v);
      t.liste((await checkTastaturStill(q, { field: sel, vorher: () => ansEnde(q, sel), where: `${t.ort} ${m} ${sel}` })).filter(x => passt || !/nicht ganz über der Tastatur/.test(x)));
      await q.close();
    }
    // APD-115/M-4: Feld liegt schon über der Tastatur – nichts rollt (Verlauf oben im Fenster, iPad hoch und iPhone hoch)
    if (!quer && ansicht !== 'iPad quer') {
      const p = await neu(ansicht, v);
      const v0 = await p.evaluate(() => ({ y: document.querySelector('.dlg-body').scrollTop, ueber: document.querySelector('#fProgram').getBoundingClientRect().bottom <= innerHeight - __safari.kb - 16 }));
      const y0 = v0.y;
      await p.tap('#fProgram'); await p.waitForTimeout(700);
      const l = await lage(p, '#fProgram');
      if (v0.ueber && Math.abs(l.y - y0) > 1) E('APD-115/M-4', `Verlauf lag über der Tastatur, trotzdem rollt der Inhalt (${y0} → ${l.y} px)`);
      await p.close();
    }
    // APD-115/M-5: langer Verlauf (14 Zeilen) – eine Zeile unten antippen: Cursorzeile (seit 3.55.0 die letzte, R-5.11) und eine halbe Zeile darunter über der Tastatur (nur berichtet, wenn
    // Safari im Modell verschiebt: hohe Felder sind nicht gemessen)
    {
      const p = await neu(ansicht, v, LANG);
      await ansEnde(p, '#fProgram').catch(() => {});
      await p.evaluate(() => { const f = document.querySelector('#fProgram'), c = f.closest('.dlg-body'), r = f.getBoundingClientRect();
        if (r.top < c.getBoundingClientRect().top) c.scrollTop -= c.getBoundingClientRect().top - r.top - 10; });
      const z = await p.evaluate(() => { const f = document.querySelector('#fProgram'), r = f.getBoundingClientRect(), lh = parseFloat(getComputedStyle(f).lineHeight);
        const sicht = Math.min(f.closest('.dlg-body').getBoundingClientRect().bottom, innerHeight); return { x: r.left + 40, y: Math.min(r.bottom, sicht) - lh, lh }; });
      await p.touchscreen.tap(z.x, z.y); await p.waitForTimeout(800);
      // Gegenprobe (Reiselogbuch 3.69.0): PRUEF_M5=unten bzw. oben verschiebt die Cursorzeile danach um 20 px unter die Tastatur bzw. 10 px unter den Schatten – M-5 muss rot werden
      if (process.env.PRUEF_M5) await p.evaluate(d => { document.querySelector('#fProgram').closest('.dlg-body').scrollTop += d; }, process.env.PRUEF_M5 === 'oben' ? 10 : -20);
      const l = await cursorLage(p);
      // seit 3.69.0: passen Schatten, Cursorzeile und halbe Zeile nicht zwischen Fensterkopf und Tastatur (iPhone quer, Tastatur 292 px, APD-169), gilt die Rangfolge
      // von ui.js (feldZeigen, seit 5.0.0 APD-151): Cursorzeile ganz über der Tastatur, oben unter dem Schatten – die halbe Zeile darf unter die Tastatur reichen
      const knapp = l.kb - l.ct - l.rand < l.lh * 1.5;
      if (!l.fokus) E('APD-115/M-5', 'langer Verlauf: kein Fokus');
      else if (knapp && (l.zu > l.kb + 1 || l.top < l.ct + l.rand - 1)) E('APD-115/M-5', `langer Verlauf, Platz knapp: Cursorzeile ${l.top}–${l.zu} px nicht zwischen Fensterkopf mit Schatten (${l.ct} + ${l.rand}) und Tastatur (${l.kb})${l.pan ? ` · Safari verschiebt im Modell ${l.pan} px` : ''}`);
      else if (!knapp && (l.unten > l.kb + 1 || l.top < l.ct - 1)) E('APD-115/M-5', `langer Verlauf: Cursorzeile ${l.top}–${l.unten} px (mit ½ Zeile) nicht zwischen Fensterkopf (${l.ct}) und Tastatur (${l.kb})${l.pan ? ` · Safari verschiebt im Modell ${l.pan} px` : ''}`);
      else { if (knapp && l.unten > l.kb) console.log(`ℹ ${t.ort} APD-115/M-5: Platz knapp (${l.kb - l.ct} px für Schatten ${l.rand} px und 1½ Zeilen) – die halbe Zeile reicht ${l.unten - l.kb} px unter die Tastatur (Rangfolge ui.js, APD-151)`);
        if (l.pan) console.log(`ℹ ${t.ort} APD-115/M-5: Safari verschiebt im Modell ${l.pan} px (hohes Feld, am Gerät nicht gemessen)`); }
      // APD-115/M-6: am Ende zwei neue Zeilen tippen – die Cursorzeile bleibt über der Tastatur
      await p.evaluate(() => { const f = document.querySelector('#fProgram'); f.setSelectionRange(f.value.length, f.value.length); });
      for (let i = 0; i < 2; i++) { await p.keyboard.press('Enter'); await p.keyboard.type('Neue Zeile ' + (i + 1)); await p.waitForTimeout(250); }
      const n = await p.evaluate(() => { const o = __safari.top(), f = document.querySelector('#fProgram'), r = f.getBoundingClientRect(), lh = parseFloat(getComputedStyle(f).lineHeight);
        return { unten: Math.round(r.bottom - parseFloat(getComputedStyle(f).paddingBottom) - o + lh / 2), kb: __safari.hoehe(), fokus: document.activeElement === f }; });
      if (n.fokus && n.unten > n.kb + 1) E('APD-115/M-6', `nach dem Tippen am Ende: letzte Zeile (mit ½ Zeile) endet bei ${n.unten} px, Tastatur ab ${n.kb}`);
      await p.close();
    }
    // APD-115/M-7: Feld wechseln bei offener Tastatur (Quartier → Ort) – kein Sprung (checkTastaturStill)
    {
      const p = await neu(ansicht, v);
      // iPhone quer: Ort höher als der sichtbare Teil – Hinweis wie APD-115/A-3 (APD-115/N-14 b)
      const f7 = await checkTastaturStill(p, { field: '#fQuarter', vorher: () => ansEnde(p, '#fQuarter'), wechsel: '#fPlace', where: `${t.ort} APD-115/M-7` });
      if (quer) f7.forEach(x => console.log(`ℹ ${x} – Ort höher als der sichtbare Teil (APD-115/A-3), am Gerät messen`)); else t.liste(f7);
      await p.close();
    }
    // APD-115/M-7 geschärft (Befund APD-115/N-1 bis APD-115/N-16): wie am Gerät – Fenster oben bzw. unten, Quartier antippen, tippen, Ort antippen. Ganz sichtbar:
    // nichts rollt, sonst einmal bis 16 px (± 3) über der Tastatur. ui.js setzt den Fokus selbst (APD-115/W-4) – Safari verschiebt dann nicht (APD-115/N-16):
    // Verschiebung = Fehler. ‚geschoben‘ (Schritte am Gerät): liegt Ort nach dem Tippen unter der Tastatur, schiebt der Nutzer das Fenster mit dem Finger
    // hoch, bis Ort ganz zu sehen ist (40 px über der Tastatur), dann tippt er Ort an.
    for (const w of ['4'])   // APD-115/E-11: W-4 (W-1 bis W-3 verworfen)
    for (const vorher of ['oben', 'unten', 'geschoben']) {
      const p = await neu(ansicht, v);
      if (vorher === 'unten') await ansEnde(p, '#fQuarter');
      await p.tap('#fQuarter'); await p.waitForTimeout(900);
      await p.keyboard.type('Hotel'); await p.waitForTimeout(300);
      if (vorher === 'geschoben') {
        const v0 = await lage(p, '#fPlace');
        if (v0.unten <= Math.min(v0.kb, v0.cb) - 16) { await p.close(); continue; }   // Ort schon sichtbar: wie ‚oben‘
        await p.evaluate(() => { const f = document.querySelector('#fPlace'), c = f.closest('.dlg-body'), o = __safari.top();
          c.scrollTop += f.getBoundingClientRect().bottom - o - (Math.min(__safari.hoehe(), c.getBoundingClientRect().bottom - o) - 40); });
        await p.waitForTimeout(400);
      }
      const a = await lage(p, '#fPlace'), pan0 = await p.evaluate(() => __safari.top());
      await p.evaluate(() => { const c = document.querySelector('.dlg-body'); window.__schuebe = []; let y = c.scrollTop;
        c.addEventListener('scroll', () => { if (Math.abs(c.scrollTop - y) > 1) { __schuebe.push(Math.round(c.scrollTop - y)); y = c.scrollTop; } }); });
      // Ort ganz sichtbar: antippen. Sonst (unter der Tastatur, am Gerät nicht antippbar) Fokus direkt wie mit dem Pfeil über der Tastatur – p.tap
      // rollte vorher selbst bis an die Tastatur (scrollIntoViewIfNeeded, Sitzung 0092: der Schub ‚43 px‘ aus APD-115/N-9 kam vor dem Fokus)
      const sichtbar = a.unten <= Math.min(a.kb, a.cb) && a.oben >= a.ct;
      if (sichtbar) await p.tap('#fPlace'); else await p.evaluate(() => document.querySelector('#fPlace').focus());
      await p.waitForTimeout(900);
      const l = await lage(p, '#fPlace'), schuebe = await p.evaluate(() => __schuebe), pan = await p.evaluate(() => __safari.top());
      const lim = Math.min(l.kb, l.cb) - 16, war = a.unten <= Math.min(a.kb, a.cb) - 16 && a.oben >= a.ct, passt = l.unten - l.oben <= lim - l.ct - 25;
      const wo = `W-${w}, Fenster ${vorher}, Ort vorher ${a.oben}–${a.unten} px, Tastatur ab ${a.kb}${sichtbar ? '' : ' (Pfeil)'}`;
      if (!l.fokus || !l.offen) E('APD-115/M-7', `${wo}: Ort ohne Fokus bzw. Tastatur`);
      // seit 3.73.0 (APD-161): halb verdeckt (Oberkante über dem Fensterinhalt) ist in jedem Browser ein Fehler, nicht nur ein Hinweis
      else if (!passt && l.oben < l.ct - 1) E('APD-161', `${wo}: Ort danach halb verdeckt (Oberkante ${l.oben} px, Fensterinhalt ab ${l.ct} px)`);
      else if (!passt) console.log(`ℹ ${t.ort} APD-115/M-7 ${wo}: Ort höher als der sichtbare Teil (${l.oben}–${l.unten} px)`);
      else if (w !== '3' && war && Math.abs(l.y - a.y) > 1) E('APD-115/M-7', `${wo}: Ort war ganz sichtbar, trotzdem rollt der Inhalt ${a.y} → ${l.y} px (Sprung, nicht wie Apple)`);
      else if ((w !== '3' || !sichtbar) && !war && Math.abs(l.unten - lim) > 3) E('APD-115/M-7', `${wo}: Ort endet bei ${l.unten} px statt ${lim} (16 px über der Tastatur) – ${l.unten < lim ? 'rollt zu weit' : 'zu wenig'}`);
      else if (w === '2' && (l.unten > lim + 3 || l.oben < l.ct)) E('APD-115/M-7', `${wo}: Ort danach ${l.oben}–${l.unten} px, nicht ganz über der Tastatur (${lim})`);
      if (schuebe.length > 1) E('APD-115/M-7', `${wo}: rollt in ${schuebe.length} Schüben (${schuebe.join(', ')} px) statt in einem`);
      // W-2 und Ort höher als der sichtbare Teil (iPhone quer): Ort kann nicht bis zur Mitte, Safari verschiebt – Hinweis wie APD-115/A-3
      if (pan !== pan0) ((w === '2' || (w === '3' || w === '4') && sichtbar) && passt ? E('APD-115/M-7', `${wo}: Safari verschiebt im Modell ${pan0} → ${pan} px (Sprung)`)
        : console.log(`ℹ ${t.ort} APD-115/M-7 ${wo}: Safari verschiebt im Modell ${pan0} → ${pan} px (APD-36/S-6 b) – am Gerät messen`));
      await p.close();
    }
    await pfeilFaelle(ansicht, v);
    // APD-115/M-11 (Befund APD-115/N-11, Messung 07.11.2026 – Schritte 6 bis 8 am Gerät): nach Quartier und ‚Hotel‘ Ort antippen (liegt Ort unter
    // der Tastatur, vorher hochgeschoben), ‚Rom‘ tippen, mit x schließen. In jedem Bild: Kopfzeile still, Fensterkopf nur zwischen vorher und nachher.
    // W-4 (Fokus selbst): Safari verschiebt nicht (APD-115/N-16) – eine Verschiebung ist ein Fehler
    for (const w of ['4'])   // APD-115/E-11: W-4 (W-1 bis W-3 verworfen)
    {
      const p = await neu(ansicht, v);
      await p.tap('#fQuarter'); await p.waitForTimeout(900);
      await p.keyboard.type('Hotel'); await p.waitForTimeout(300);
      const a0 = await lage(p, '#fPlace');
      if (!(a0.unten <= Math.min(a0.kb, a0.cb) - 16 && a0.oben >= a0.ct)) {
        await p.evaluate(() => { const f = document.querySelector('#fPlace'), c = f.closest('.dlg-body'), o = __safari.top();
          c.scrollTop += f.getBoundingClientRect().bottom - o - (Math.min(__safari.hoehe(), c.getBoundingClientRect().bottom - o) - 40); });
        await p.waitForTimeout(400);
      }
      // W-3 und Ort höher als der sichtbare Teil (iPhone quer): Ort kann nicht in die Mitte, Safari verschiebt – Hinweis wie APD-115/A-3 (APD-115/N-14 b)
      const z = await lage(p, '#fPlace'), passtOrt = z.unten - z.oben <= Math.min(z.kb, z.cb) - 16 - z.ct - 25;
      const film = async (name, fn, warte = 900, hinweis = false) => {
        const a = await p.evaluate(() => __safari.lage());
        await p.evaluate(() => __safari.bilder(true)); await fn(); await p.waitForTimeout(warte);
        const bilder = await p.evaluate(() => __safari.bilder(false)), e = await p.evaluate(() => __safari.lage());
        for (const [k, nm] of [['bar', 'Kopfzeile'], ['kopf', 'Fensterkopf']]) {
          if (a[k] == null || e[k] == null) continue;
          const lo = Math.min(a[k], k === 'bar' ? a[k] : e[k]) - 2, hi = Math.max(a[k], k === 'bar' ? a[k] : e[k]) + 2;
          const aus = bilder.filter(b => b[k] != null && (b[k] < lo || b[k] > hi));
          if (aus.length) { const m = aus.reduce((x, b) => Math.abs(b[k] - a[k]) > Math.abs(x - a[k]) ? b[k] : x, aus[0][k]);
            const txt = `W-${w} ${name}: ${nm} springt in ${aus.length} von ${bilder.length} Bildern bis ${m} px (vorher ${a[k]}, danach ${e[k]} px)`;
            if (hinweis) console.log(`ℹ ${t.ort} APD-115/M-11 ${txt} – Safaris Verschiebung (APD-115/N-13), am Gerät messen`); else E('APD-115/M-11', txt); }
        }
      };
      await film('Ort antippen', () => p.tap('#fPlace'), 900, w === '1' || !passtOrt);
      await film('‚Rom‘ tippen', () => p.keyboard.type('Rom', { delay: 150 }));
      // APD-115/N-13 (zweite Messung, Sitzung 0093): beim Schließen springt der Fensterinhalt (iPad quer 793 → 451, iPhone hoch 1382 → 1075) – der
      // Rollstand des Fensters bleibt in jedem Bild (± 2 px); Kopfzeile und Fensterkopf prüft film
      await p.evaluate(() => { window.__froll = []; const s = () => { if (!window.__froll) return; const c = document.querySelector('dialog[open] .dlg-body');
        if (c) __froll.push(Math.round(c.scrollTop)); requestAnimationFrame(s); }; requestAnimationFrame(s); });
      await film('x (Tastatur zu)', () => p.tap('#dlgX'), 1200);
      const fr = await p.evaluate(() => { const x = window.__froll; window.__froll = null; return x; });
      const frAus = fr.filter(y => Math.abs(y - fr[0]) > 2);
      if (frAus.length) E('APD-115/M-11', `W-${w} x (Tastatur zu): Fensterinhalt springt in ${frAus.length} von ${fr.length} Bildern (Rollstand ${fr[0]} → ${frAus[frAus.length - 1]})`);
      await p.close();
    }
    // RLB-123/B-1 (seit 3.55.0, ersetzt APD-115/M-8 ‚Feld direkt unter der Überschrift‘, APD-115/E-6): die Vorschläge stehen wieder zwischen der
    // Überschrift ‚2 Verlauf‘ und dem Feld
    {
      const p = await neu(ansicht, v);
      const g = await p.evaluate(() => { const h = document.querySelector('#fProgram').closest('.step').querySelector('.step-head').getBoundingClientRect(),
        f = document.querySelector('#fProgram').getBoundingClientRect(), s = document.querySelector('#suggest').getBoundingClientRect();
        return { ueber: s.top >= h.bottom - 1 && s.bottom <= f.top + 1, s: Math.round(s.bottom), f: Math.round(f.top) }; });
      if (!g.ueber) E('RLB-123/B-1', `Vorschläge nicht über dem Feld (Vorschläge enden bei ${g.s} px, Feld beginnt bei ${g.f} px)`);
      await t.schritt(p, 'Tageserfassung offen', async () => {});   // APD-115/M-10 Grundregeln
      await p.close();
    }
  }
}
await t.ende(b);
