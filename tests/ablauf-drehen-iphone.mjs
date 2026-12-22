// Reiselogbuch-Test: ablauf-drehen-iphone (seit 3.56.1) – AppDesign APD-129, R-8.1: iPhone vom Home-Bildschirm hoch → quer → hoch. Safari lässt danach
// die Seite um die Statusleiste verschoben (scrollY und offsetTop 62, ohne Tastatur – Messung AppDesign arbeit/APD-129/messung-2026-11-14-0948.txt,
// Safari-Modell drehRest). Testfall-Liste AppDesign arbeit/APD-129 Befund und Testfall-Liste.md: M-1 Startliste, M-2 Reiselogbuch offen und
// gerollt, M-3 Blatt offen, M-4 Tastatur offen (die Verschiebung durch Safari bleibt), M-5 zweimal gedreht, M-6 Drehen ohne Rest; nach jedem
// Schritt die Grundregeln. Erwartet: scrollY 0, --vv-top 0, Kopfzeile wie vor dem Drehen, Antippen trifft die Schaltfläche, den das Bild zeigt.
// Gegenprobe M-9: gegen AppDesign 4.59.0 rot (die App steht 62 px tiefer, Antippen trifft daneben).
// Seit 3.56.2 (AppDesign APD-129 Teil 2, Messung arbeit/APD-129/messung-2026-11-14-2137.txt, Testfall-Liste arbeit/APD-129 Teil 2 Befund und
// Testfall-Liste.md): der obere sichere Rand hinkt nach (Safari-Modell safeOben); jedes Bild ab der Meldung der Fensterhöhe wird aufgenommen –
// M-10 Startliste, M-11 Reiselogbuch (Kopfzeile und oberster Tag), M-12 Blatt, M-13 zweimal gedreht: Kopf in jedem Bild ± 1 px wie vor dem Drehen;
// M-14 = M-4; M-15 quer kein eigener Rand; M-16 Safari (nicht Home-Bildschirm) kein eigener Rand. Gegenprobe M-18: gegen 4.59.1 rot.
// Seit 3.65.0 (AppDesign 5.7.0, APD-157/T-7, APD-147/W-3): vor jeder Messung Warten auf den Zustand statt fester 400–600 ms – nach dem Drehen neue Größe
// angekommen und Lage über zwei Bilder gleich (rotateTo), App bzw. Reiselogbuch aufgebaut, Blatt offen, Rollen fertig (rollRuht). Die Bilder ab der
// Meldung der Fensterhöhe (M-10 bis M-13) messen weiter während der Bewegung; Gegenprobe APD-157/T-8: lauf.mjs --gegenprobe masse, Fall drehsprung (der
// Kopf springt nach jedem resize 250 ms lang um 30 px – M-10 bis M-13 rot).
// Seit 3.69.0 (AppDesign 5.12.0, APD-168, Testfall-Liste AppDesign arbeit/APD-167 0041 Ursachen Wackler.md APD-168/T-1 bis T-6): je ein zweiter Durchgang
// mit langer Zwischenphase (safariDrehenHoch { phase: 100 }; Standard 30 ms wie gemessen) für Startliste (M-10), Reiselogbuch (M-11) und Blatt (M-12) – das
// Fenster gleitet beim Drehen nicht (bis AppDesign 5.11.0 glitt es Richtung Zwischenlage und zurück: Kopf bis 26 px daneben). Gegenprobe:
// PRUEF_GEGENPROBE=fenster:APD-168/T-2 node tests/ablauf-drehen-iphone.mjs – das Fenster gleitet bei jeder Meldung wie bis 5.11.0, APD-168/T-2 rot.
// Aufruf im Repo-Ordner: node tests/ablauf-drehen-iphone.mjs
import * as pw from 'playwright';
import { pruefung, navFertig, rolle, rollRuht, warteBis, ruhe, rotateTo, ANIMATION_ACTIVE } from '../../AppDesign/fassung/5.18.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.18.0/tests/hig.mjs';
import { safariModell, safariDrehenHoch, DREH_REST, RAND_NACH } from '../../AppDesign/fassung/5.18.0/tests/safari.mjs';
import { fensterGegenprobe } from '../../AppDesign/fassung/5.18.0/tests/ablauf.mjs';
const t = pruefung('ablauf-drehen-iphone', pw, { hig: createCheck(), out: new URL('out/', import.meta.url) });
const APP = new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href;
const iso = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
const tage = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [iso(2026, 8, 24 + i), { weather: '☀️', program: `Programm ${i + 1}`, place: 'Hafen' }]));
const TRIPS = [{ id: 'a', title: 'Australien', participants: 'G & A', start: iso(2026, 8, 24), end: iso(2026, 9, 7), transport: ['flug'], days: tage(15) }];
// Zustände, auf die gewartet wird (höchstens 10 s – es geht weiter, sobald der Zustand da ist)
const RUHIG = `!(${ANIMATION_ACTIVE})`;   // auch eine beendete Animation, deren Endmaß WebKit unter Last noch nicht gezeichnet hat (APD-157)
const wait = async (p, condition, what) => { const m = await warteBis(p, condition, { was: what, max: 10000 }); if (m) throw new Error(m); };
const rotate = async (p, size) => { const m = await rotateTo(p, size, { max: 10000 }); if (m) throw new Error(m); };
// Safaris Werte (scrollY, Verschiebung des sichtbaren Bereichs, --vv-top) in zwei aufeinanderfolgenden Bildern gleich
const SAFARI_STILL = `(() => { const l = [scrollY, visualViewport.offsetTop, visualViewport.height, getComputedStyle(document.documentElement).getPropertyValue('--vv-top')].join();
  const gleich = window.__safariStill === l; window.__safariStill = l; return gleich && ${RUHIG}; })()`;
const lade = async p => {
  await p.clock.setFixedTime(new Date('2026-11-02T10:00:00'));
  await p.goto(APP);
  await p.evaluate(x => { localStorage.clear(); localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now() }, trips: x })); }, TRIPS);
  await p.reload(); await wait(p, `!!document.querySelector('#side .side-head') && ${RUHIG}`, 'Startliste aufgebaut'); await navFertig(p); await ruhe(p);
  await safariModell(p, 'iPhone hoch');
};
// Lage nach dem Drehen: Safaris Werte, --vv-top, Oberkante des Kopfs im Bild und was Antippen in der Mitte der Schaltfläche trifft (Safari-Modell trifft)
const lage = (p, kopf, knopf) => p.evaluate(([kopf, knopf]) => {
  const sicht = sel => [...document.querySelectorAll(sel)].find(e => e.getClientRects().length);
  const k = sicht(kopf), b = sicht(knopf), r = b?.getBoundingClientRect();
  const ziel = r ? __safari.trifft(r.left + r.width / 2, r.top + r.height / 2) : null;
  return { sy: Math.round(scrollY), vt: Math.round(visualViewport.offsetTop), vvtop: getComputedStyle(document.documentElement).getPropertyValue('--vv-top').trim(),
    kopf: k ? Math.round(k.getBoundingClientRect().top) : null, trifft: !!(ziel && b && (ziel === b || b.contains(ziel))) };
}, [kopf, knopf]);
const ohneRest = vor => ({ sy: 0, vt: 0, vvtop: '0px', kopf: vor.kopf, trifft: true });
const obersterTag = p => p.evaluate(() => { const r = document.querySelector('#app > .rolle'), oben = (document.querySelector('.ad-navigationbar')?.getBoundingClientRect().bottom ?? 0);
  return [...document.querySelectorAll('[data-day]')].find(e => e.getClientRects().length && e.getBoundingClientRect().bottom > oben + 1)?.dataset.day ?? null; });

// APD-129/M-10 bis M-13: jedes Bild ab der Meldung der Fensterhöhe – Oberkante von kopf (und dem Tag tag) und Fensterhöhe; ein Bild, bevor der
// Browser der Seite die neue Höhe gemeldet hat (resize), zählt nicht (ih -1) – darauf kann keine Seite antworten
const bilderVon = (kopf, tag = null) => ({
  start: `(() => { const sicht = sel => [...document.querySelectorAll(sel)].find(e => e.getClientRects().length); window.__bilder = []; let gemeldet = 0;
    addEventListener('resize', () => { gemeldet = innerHeight; }, { capture: true });
    const bild = () => { if (!window.__bilder) return; const k = sicht(${JSON.stringify(kopf)}), d = ${tag ? `document.querySelector('[data-day="${tag}"]')` : 'null'};
      window.__bilder.push({ ih: gemeldet === innerHeight ? innerHeight : -1, k: k ? Math.round(k.getBoundingClientRect().top) : null, d: d ? Math.round(d.getBoundingClientRect().top) : null });
      requestAnimationFrame(bild); }; requestAnimationFrame(bild); })()`,
  ende: '(() => { const b = window.__bilder || []; window.__bilder = null; return b; })()',
});
// Abweichungen: Bilder in der Höhe hoch, deren Kopf (bzw. Tag) mehr als 1 px von vorher abweicht – erwartet keine
const sprung = (bilder, hoehe, kopf, tag = null) => {
  const hoch = bilder.filter(x => x.ih === hoehe);
  const weg = hoch.filter(x => Math.abs(x.k - kopf) > 1 || (tag !== null && Math.abs(x.d - tag) > 1));
  return { bilder: hoch.length > 3, abweichend: weg.length, erstes: weg[0] ? `Bild ${hoch.indexOf(weg[0]) + 1}/${hoch.length} Kopf ${weg[0].k} statt ${kopf}${tag !== null ? `, Tag ${weg[0].d} statt ${tag}` : ''}` : '-' };
};
const keinSprung = { bilder: true, abweichend: 0, erstes: '-' };
const eigenerRand = p => p.evaluate(() => document.documentElement.style.getPropertyValue('--safe-top'));

const b = await t.browser();
const p = await t.seite(b, 'iPhone hoch', { theme: 'light' });
await fensterGegenprobe(p);   // seit 3.69.0: Gegenprobe APD-168/T-2, nur mit PRUEF_GEGENPROBE=fenster:APD-168/T-2 (Fenster gleitet beim Drehen wie bis AppDesign 5.11.0)
try {
  // M-1 Startliste: hoch → quer → hoch
  await lade(p);
  const vor1 = await lage(p, '#side .side-head', '#sideMore');
  const hoehe = p.viewportSize().height;
  let bilder1;
  await t.schritt(p, 'M-1 Startliste hoch → quer → hoch', async () => { bilder1 = await safariDrehenHoch(p, { bilder: bilderVon('#side .side-head') }); });
  t.ist(`M-10 Startliste: kein Sprung nach dem Drehen (Rand hinkt ${RAND_NACH} ms nach)`, sprung(bilder1, hoehe, vor1.kopf), keinSprung, 'R-8.1');
  t.ist('M-1 Startliste: keine Verschiebung, Kopf wie vorher, Mehr-Schaltfläche trifft', await lage(p, '#side .side-head', '#sideMore'), ohneRest(vor1), 'R-8.1');
  // APD-168/T-6: zweiter Durchgang mit 100 ms Zwischenphase
  await t.schritt(p, 'APD-168/T-6 Startliste hoch → quer → hoch, Zwischenphase 100 ms', async () => { bilder1 = await safariDrehenHoch(p, { bilder: bilderVon('#side .side-head'), phase: 100 }); });
  t.ist('APD-168/T-6 M-10 Startliste (Zwischenphase 100 ms): kein Sprung nach dem Drehen', sprung(bilder1, hoehe, vor1.kopf), keinSprung, 'R-8.1');
  t.ist('APD-168/T-6 M-1 Startliste (Zwischenphase 100 ms): keine Verschiebung, Kopf wie vorher', await lage(p, '#side .side-head', '#sideMore'), ohneRest(vor1), 'R-8.1');
  // M-5 gleich noch einmal
  let bilder5;
  await t.schritt(p, 'M-5 Startliste ein zweites Mal hoch → quer → hoch', async () => { bilder5 = await safariDrehenHoch(p, { bilder: bilderVon('#side .side-head') }); });
  t.ist('M-13 Startliste zweimal gedreht: kein Sprung', sprung(bilder5, hoehe, vor1.kopf), keinSprung, 'R-8.1');
  t.ist('M-5 Startliste nach zweimal Drehen wie vorher', await lage(p, '#side .side-head', '#sideMore'), ohneRest(vor1), 'R-8.1');
  // M-6 Drehen ohne Rest (Safari, nicht Home-Bildschirm): nichts ändert sich
  await t.schritt(p, 'M-6 Drehen ohne Verschiebung', async () => { const v = p.viewportSize();
    await rotate(p, { width: v.height, height: v.width }); await rotate(p, v); });
  t.ist('M-6 ohne Verschiebung wie vorher', await lage(p, '#side .side-head', '#sideMore'), ohneRest(vor1), 'R-8.1');
  // M-15 quer: kein eigener oberer Rand (es gilt env(…)); M-16 Safari ohne Home-Bildschirm: ebenso
  { const v = p.viewportSize(); await rotate(p, { width: v.height, height: v.width });
    t.ist('M-15 quer: kein eigener oberer Rand', await eigenerRand(p), '', 'R-8.1');
    await rotate(p, v); }
  t.ist('M-10 hoch vom Home-Bildschirm: oberer Rand 0 (Statusleiste außerhalb des Fensters)', await eigenerRand(p), '0px', 'R-8.1');
  await p.evaluate(() => { Object.defineProperty(navigator, 'standalone', { configurable: true, get: () => false }); dispatchEvent(new Event('resize')); });
  t.ist('M-16 Safari (nicht Home-Bildschirm): kein eigener oberer Rand', await eigenerRand(p), '', 'R-8.1');
  await p.evaluate(() => { Object.defineProperty(navigator, 'standalone', { configurable: true, get: () => true }); dispatchEvent(new Event('resize')); });

  // M-2 Reiselogbuch offen und gerollt
  await p.click('#side .side-row'); await navFertig(p); await wait(p, `!!document.querySelector('#back')?.getClientRects().length && !!document.querySelector('#app [data-day]') && ${RUHIG}`, 'Reiselogbuch offen');
  await navFertig(p); await ruhe(p);
  await rolle(p, 600); await rollRuht(p);
  const vor2 = await lage(p, '.ad-navigationbar', '#back'), tag2 = await obersterTag(p);
  const tagOben2 = await p.evaluate(d => Math.round(document.querySelector(`[data-day="${d}"]`).getBoundingClientRect().top), tag2);
  let bilder2;
  await t.schritt(p, 'M-2 Reiselogbuch gerollt, hoch → quer → hoch', async () => { bilder2 = await safariDrehenHoch(p, { bilder: bilderVon('.ad-navigationbar', tag2) }); });
  t.ist('M-11 Reiselogbuch: kein Sprung von Kopfzeile und oberstem Tag', sprung(bilder2, hoehe, vor2.kopf, tagOben2), keinSprung, 'R-8.1');
  t.ist('M-2 Reiselogbuch: keine Verschiebung, Kopfzeile wie vorher, Zurück-Schaltfläche trifft', await lage(p, '.ad-navigationbar', '#back'), ohneRest(vor2), 'R-8.1');
  t.ist('M-2 oben bleibt derselbe Tag', await obersterTag(p), tag2, 'R-8.1');
  // APD-168/T-6: zweiter Durchgang mit 100 ms Zwischenphase
  await t.schritt(p, 'APD-168/T-6 Reiselogbuch gerollt, hoch → quer → hoch, Zwischenphase 100 ms', async () => { bilder2 = await safariDrehenHoch(p, { bilder: bilderVon('.ad-navigationbar', tag2), phase: 100 }); });
  t.ist('APD-168/T-6 M-11 Reiselogbuch (Zwischenphase 100 ms): kein Sprung von Kopfzeile und oberstem Tag', sprung(bilder2, hoehe, vor2.kopf, tagOben2), keinSprung, 'R-8.1');
  t.ist('APD-168/T-6 M-2 Reiselogbuch (Zwischenphase 100 ms): oben bleibt derselbe Tag', await obersterTag(p), tag2, 'R-8.1');

  // M-3 Blatt offen (Tag bearbeiten), ohne Fokus in einem Feld
  await p.click('#app [data-day]'); await wait(p, `!!document.querySelector('dialog[open]') && ${RUHIG}`, 'Blatt offen'); await navFertig(p); await ruhe(p);
  await p.evaluate(() => document.activeElement?.blur?.());
  const blatt = () => p.evaluate(() => Math.round(AD.dlg.getBoundingClientRect().top));
  const vor3 = await lage(p, '#dlg .dlg-head, dialog[open] header', '#dlgX'), blatt3 = await blatt();
  let bilder3;
  await t.schritt(p, 'M-3 Blatt offen, hoch → quer → hoch', async () => { bilder3 = await safariDrehenHoch(p, { bilder: bilderVon('#dlg .dlg-head, dialog[open] header') }); });
  t.ist('M-12 Blatt: kein Sprung nach dem Drehen', sprung(bilder3, hoehe, vor3.kopf), keinSprung, 'R-4.6');
  t.ist('M-3 Blatt: keine Verschiebung, x trifft', await lage(p, '#dlg .dlg-head, dialog[open] header', '#dlgX'), ohneRest(vor3), 'R-4.6');
  t.ist('M-3 Blatt beginnt wie vorher knapp unter der Statusleiste', await blatt(), blatt3, 'R-4.6');
  // APD-168/T-2: zweiter Durchgang mit 100 ms Zwischenphase – das Fenster gleitet beim Drehen nicht (gegen AppDesign 5.11.0 rot)
  await t.schritt(p, 'APD-168/T-2 Blatt offen, hoch → quer → hoch, Zwischenphase 100 ms', async () => { bilder3 = await safariDrehenHoch(p, { bilder: bilderVon('#dlg .dlg-head, dialog[open] header'), phase: 100 }); });
  t.ist('APD-168/T-2 M-12 Blatt (Zwischenphase 100 ms): kein Sprung nach dem Drehen – das Fenster gleitet beim Drehen nicht', sprung(bilder3, hoehe, vor3.kopf), keinSprung, 'R-4.6');
  t.ist('APD-168/T-2 M-3 Blatt (Zwischenphase 100 ms): beginnt wie vorher knapp unter der Statusleiste', await blatt(), blatt3, 'R-4.6');

  // M-4 Tastatur offen: die Verschiebung durch Safari bleibt (APD-36, APD-115) – Größenänderung ohne Drehen darf sie nicht wegnehmen
  const feld = await p.$('dialog[open] textarea, dialog[open] input[type=text]');
  if (!feld) t.wahr('M-4 Feld im Blatt gefunden', false, 'R-4.5');
  else {
    await feld.focus(); await p.evaluate(() => __safari.tastatur(true)); await wait(p, SAFARI_STILL, 'Tastatur offen (Safaris Werte über zwei Bilder gleich)');
    const vor4 = await p.evaluate(() => ({ sy: Math.round(scrollY), vvtop: getComputedStyle(document.documentElement).getPropertyValue('--vv-top').trim() }));
    // ohne Grundregeln: das Feld steht hier absichtlich teils unter der Tastatur (Safari hat verschoben) – geprüft wird nur, dass die Verschiebung bleibt.
    // Die 400 ms sind hier Beobachtungszeit (die Verschiebung darf sich in dieser Zeit nicht ändern), danach zusätzlich zwei gleiche Bilder (APD-157)
    await p.evaluate(() => { dispatchEvent(new Event('resize')); visualViewport.dispatchEvent(new Event('scroll')); }); await p.waitForTimeout(400);
    await wait(p, SAFARI_STILL, 'nach resize und scroll Safaris Werte über zwei Bilder gleich');
    t.ist('M-4 Tastatur offen: Verschiebung durch Safari bleibt', await p.evaluate(() => ({ sy: Math.round(scrollY), vvtop: getComputedStyle(document.documentElement).getPropertyValue('--vv-top').trim() })), vor4, 'R-4.5');
  }
  t.wahr(`Safari-Modell: Verschiebung nach dem Drehen ${DREH_REST} px nachgebildet`, DREH_REST === 62, 'R-8.1');
} finally { await p.close(); }
await t.ende(b);
