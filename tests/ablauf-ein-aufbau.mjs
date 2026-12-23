// Reiselogbuch-Test: ablauf-ein-aufbau (seit 3.81.0, AppDesign 5.24.0, RLB-141, R-1.1, R-6.6, R-7.10, R-8.1, R-7.4) – ein Aufbau für den ganzen Inhalt eines Reiselogbuchs auf allen
// Geräten und Formaten und in allen drei Zuständen (Wunsch des Nutzers 23.12.2026).
// RLB-141/T-1 Aufbau, Text und Aussehen aller Teile gleich (iPhone hoch als Maß; iPhone quer, iPad hoch und quer, mit und ohne Seitenleiste; Text L und AX1) · RLB-141/T-2 keine Tabelle im
// Inhalt, nichts zu breit · RLB-141/T-3 gesperrt und gelöscht dieselben Kacheln, nicht bearbeitbar, Links gehen · RLB-141/T-4 Befehle in der Leiste: gesperrt dasselbe Teilen-Menü, gelöscht
// keines · RLB-141/T-5 nach dem Drehen oben derselbe Tag, auch unter der Hinweisleiste · RLB-141/T-6 Öffnen: offen beim Starttag, gesperrt und gelöscht ganz oben · RLB-141/T-7 Suche: offen und
// gesperrt mit Markierung unter der Suchzeile, gelöscht keine · RLB-141/T-8 ohne Eintrag ‚–‘ statt Einladung zum Schreiben
// Aufruf im Repo-Ordner: node tests/ablauf-ein-aufbau.mjs
import * as pw from 'playwright';
import { pruefung, warteBis, navFertig } from '../../AppDesign/fassung/5.24.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.24.0/tests/hig.mjs';
import { textGroesseSetzen } from '../../AppDesign/fassung/5.24.0/tests/ablauf.mjs';
const t = pruefung('ablauf-ein-aufbau', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', '.ilist .ln.q a'] }), out: new URL('out/', import.meta.url) });
const days = Object.fromEntries(Array.from({ length: 24 }, (_, i) => ['2026-05-' + String(i + 1).padStart(2, '0'), { weather: ['☀️', '🌦', '🌤'][i % 3], program: `Rundgang ${i + 1}\nMuseum und Hafen`, comment: '😊 Schön', km: i + 1.5,
  food: '🍽️ Gasthaus Linde – gut', ...(i % 4 ? { sameQuarter: true } : { quarter: 'Hotel ' + 'ABCDEF'[i / 4], place: 'Lissabon, Portugal', price: 80 + i }) }]));
const voll = { id: 'a', title: 'Portugal', participants: 'Anna, Ben', start: '2026-05-01', end: '2026-05-26', transport: ['pkw', 'zug', 'flug', 'schiff', 'bus', 'fuss'], moodColumn: true, kmColumn: true, foodColumn: true,
  quarterColumn: true, quarterList: true, priceOn: true, days, fazit: '😊 Eine runde Reise\nGern wieder', kosten: 1480 };
const leer = { ...voll, id: 'l', title: 'Leer', start: '2025-05-01', end: '2025-05-03', days: {}, fazit: '', kosten: null };
const ZUSTAND = ['offen', 'gesperrt', 'gelöscht'];
const LAGEN = [['iPhone hoch'], ['iPhone quer'], ['iPad hoch'], ['iPad hoch', true], ['iPad quer'], ['iPad quer', true]];
// Seite mit einem Reiselogbuch im gewünschten Zustand; ohne = Seitenleiste ausgeblendet
async function auf(b, ansicht, zustand, { ohne = false, trip = voll, text = null } = {}) {
  const p = await t.seite(b, ansicht);
  t.ort = `${ansicht}${ohne ? ' ohne Seitenleiste' : ''} ${zustand}${text ? ' Text ' + text : ''}`;
  p.on('pageerror', e => t.fehler('', `${t.ort}: Skriptfehler ${e.message}`));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.evaluate(([x, z]) => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: x.id }, trips: [z === 'gesperrt' ? { ...x, locked: true } : x, { ...x, id: 'z', title: 'Zweites', start: '2024-05-01', end: '2024-05-02', days: {} }] })), [trip, zustand]);
  await p.reload(); await p.waitForTimeout(300);
  if (text) await textGroesseSetzen(p, text);
  await p.evaluate(([id, z, ohne]) => {
    if (ohne) AD.splitview.hide('primary');
    if (z !== 'gelöscht') return showTrip(id);
    deleteTrip(getTrip(id)); openDeletedView(); AD.splitview.show('secondary', () => { deletedOpen = id; render(); }, { animated: false });
  }, [trip.id, zustand, ohne]);
  await navFertig(p);
  await warteBis(p, () => document.querySelector('#rolle #fazit') && !document.getAnimations().some(a => a.playState === 'running'), { max: 4000 });
  return p;
}
// Jeder Teil des Inhalts ohne die Hinweisleiste: Baustein, eigener Text und die Werte, die sein Aussehen bestimmen (ohne Breite, Höhe und die Pfeile der Wischzeile)
const teile = p => p.evaluate(() => {
  const EIG = ['display', 'flexDirection', 'fontSize', 'fontWeight', 'color', 'backgroundColor', 'paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'borderTopWidth', 'borderTopLeftRadius', 'boxShadow', 'whiteSpace', 'textAlign'];
  const out = [];
  const geh = e => { if (e.matches('.ad-notice, .ad-segmentedcontrol-arrow, script, style')) return;
    const cs = getComputedStyle(e), k = [...e.classList].filter(c => !/^(fade-|visible)/.test(c)).sort().join('.');
    out.push(`${e.localName}${e.id ? '#' + e.id : ''}${k ? '.' + k : ''} | ${[...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data.trim()).join(' ').trim()} | ${EIG.map(x => cs[x]).join(' ; ')}`);
    [...e.children].forEach(geh); };
  [...document.querySelector('#rolle').children].forEach(geh);
  return out;
});
const erste = (a, b) => { const i = a.findIndex((x, i) => x !== b[i]); return i < 0 && a.length === b.length ? null : [a[i < 0 ? a.length : i] ?? 'fehlt', b[i < 0 ? a.length : i] ?? 'fehlt']; };
const oben = p => p.evaluate(() => { const n = document.querySelector('#rolle > .ad-notice.bar'), k = (n || document.querySelector('.ad-navigationbar')).getBoundingClientRect().bottom;
  const e = [...document.querySelectorAll('#pdays [data-day]')].find(x => x.getBoundingClientRect().bottom > k + 1); return e ? [e.dataset.day, Math.abs(e.getBoundingClientRect().top - k) <= 2] : null; });

const b = await t.browser();
// Bricht eine Ansicht ab, wird das gemeldet und die nächste geprüft (so bleibt die Prüfung am Stand 3.80.0 rot, statt abzustürzen)
const ansichtPruefen = async (args, fn) => { let p; try { p = await auf(b, ...args); await fn(p); } catch (e) { t.fehler('R-1.1', `RLB-141 Ablauf bricht ab: ${e.message.split('\n')[0]}`); } await p?.close(); };
// RLB-141/T-1 bis RLB-141/T-3: gleicher Aufbau
for (const text of [null, 'ax1']) for (const zustand of ZUSTAND) {
  let mass = null;
  for (const [ansicht, ohne] of LAGEN) {
    if (text && (ohne || ansicht === 'iPhone quer')) continue;
    await ansichtPruefen([ansicht, zustand, { ohne, text }], async p => {
    await t.schritt(p, 'Reiselogbuch offen', async () => {});
    const ist = await teile(p);
    if (!mass) { mass = ist; t.wahr('RLB-141/T-1 Inhalt vorhanden', ist.length > 300, 'R-1.1'); }
    else t.ist('RLB-141/T-1 Aufbau, Text und Aussehen wie am iPhone hoch (erster Unterschied: hier, dort)', erste(ist, mass), null, 'R-1.1');
    t.ist('RLB-141/T-2 keine Tabelle, 26 Kacheln, nichts zu breit', await p.evaluate(() => [document.querySelectorAll('#app table').length, document.querySelectorAll('#pdays .box.day').length, document.querySelector('#rolle').scrollWidth <= document.querySelector('#rolle').clientWidth]), [0, 26, true], 'R-6.6');
    if (zustand !== 'offen') {
      t.ist('RLB-141/T-3 nur zum Lesen: kein Feld, keine Schaltfläche im Inhalt außer dem Hinweis', await p.evaluate(() => [...document.querySelectorAll('#rolle :is(input, textarea, button, [role=button], [tabindex])')].filter(e => !e.closest('.ad-notice')).length), 0, 'R-7.10');
      await t.schritt(p, 'Tag und Fazit antippen (RLB-141/T-3)', async () => { await p.evaluate(() => { document.querySelector('#pdays [data-day] .h').click(); document.querySelector('#fazit').click(); }); await p.waitForTimeout(150); });
      t.ist('RLB-141/T-3 kein Fenster', await p.evaluate(() => !!document.querySelector('dialog[open]')), false, 'R-7.10');
      t.ist('RLB-141/T-3 Links zur Karte gehen', await p.evaluate(() => { const l = [...document.querySelectorAll('#pdays a, .ilist a')]; return [l.length > 20, l.every(a => /^https:/.test(a.href) && a.target === '_blank' && /noopener/.test(a.rel))]; }), [true, true], 'R-10.1');
      t.ist('RLB-141/T-6 beginnt ganz oben beim Hinweis', await p.evaluate(() => [Math.round(document.querySelector('#rolle').scrollTop), !!document.querySelector('#rolle > .ad-notice.bar')]), [0, true], 'R-7.4');
    } else t.ist('RLB-141/T-6 beginnt beim ersten fehlenden Tag', await oben(p), ['2026-05-25', true], 'R-7.4');
    // RLB-141/T-4: Befehle in der Leiste
    const knoepfe = await p.evaluate(() => ['shareBtn', 'mainMore', 'pdfBtn'].filter(id => document.getElementById(id)?.getClientRects().length));
    t.ist('RLB-141/T-4 Befehle in der Leiste', knoepfe, { offen: ['shareBtn', 'mainMore'], gesperrt: ['shareBtn'], gelöscht: [] }[zustand], 'R-2.2');
    if (zustand !== 'gelöscht' && !ohne) {
      await t.schritt(p, 'Teilen öffnen (RLB-141/T-4)', async () => { await p.click('#shareBtn'); await p.waitForSelector('.menu .mi'); });
      t.ist('RLB-141/T-4 Teilen-Menü', await p.evaluate(() => [...document.querySelectorAll('.menu .mi')].filter(e => e.getClientRects().length).map(e => e.textContent.trim().split(' ')[0]).slice(0, 3)), ['Vorschau', 'HTML', 'PDF'], 'R-10.1');
    }
    });
  }
}
// RLB-141/T-5: Drehen – oben bleibt derselbe Tag
for (const [ansicht, quer] of [['iPhone hoch', [874, 402]], ['iPad hoch', [1194, 802]]]) for (const zustand of ZUSTAND) {
  await ansichtPruefen([ansicht, zustand], async p => { const hoch = p.viewportSize();
  if (ansicht === 'iPhone hoch' && zustand === 'gesperrt') await t.schritt(p, 'Hinweis ausblenden', () => p.click('#lockNotice .ad-notice-close, #lockNotice button[aria-label="Hinweis ausblenden"]'));
  await t.schritt(p, 'zum 9. Tag rollen (RLB-141/T-5)', async () => { await p.evaluate(() => AD.scrollview.open(document.querySelector('[data-day="2026-05-09"]'))); await p.waitForTimeout(300); });
  t.ist('RLB-141/T-5 der Tag steht unter der Leiste bzw. dem Hinweis', await oben(p), ['2026-05-09', true], 'R-7.4');
  for (const [w, h] of [quer, [hoch.width, hoch.height]]) {
    await t.schritt(p, `Drehen auf ${w} × ${h} (RLB-141/T-5)`, async () => { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(900); });
    t.ist(`RLB-141/T-5 nach dem Drehen auf ${w} × ${h} oben derselbe Tag`, await oben(p), ['2026-05-09', true], 'R-8.1');
  }
  });
}
// RLB-141/T-7: Suche
for (const ansicht of ['iPhone hoch', 'iPad quer']) for (const zustand of ZUSTAND) {
  await ansichtPruefen([ansicht, zustand], async p => {
  await t.schritt(p, '⌘F (RLB-141/T-7)', async () => { await p.keyboard.press('Meta+f'); await p.waitForTimeout(300); });
  const da = await p.locator('#app [data-ad-bean=searchfield] input').count() > 0;
  t.ist('RLB-141/T-7 Suche', da, zustand !== 'gelöscht', 'R-4.7');
  if (da) {
    await t.schritt(p, 'Rundgang 17 suchen (RLB-141/T-7)', async () => { await p.locator('#app [data-ad-bean=searchfield] input').fill('„Rundgang 17“'); await p.waitForTimeout(1100); });
    t.ist('RLB-141/T-7 nur der Tag mit dem Treffer, markiert, nicht verdeckt', await p.evaluate(() => { const m = document.querySelector('#pdays mark'), r = m?.getBoundingClientRect();
      return [document.querySelectorAll('#pdays [data-day]').length, !!m && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('mark') === m]; }), [1, true], 'R-2.3');
  }
  });
}
// RLB-141/T-8: nichts eingetragen
for (const zustand of ['gesperrt', 'gelöscht']) {
  await ansichtPruefen(['iPhone hoch', zustand, { trip: leer }], async p => {
  await t.schritt(p, 'leeres Reiselogbuch (RLB-141/T-8)', async () => {});
  t.ist('RLB-141/T-8 Fazit und Gesamtausgaben ohne Eintrag', await p.evaluate(() => [document.querySelector('#fazit').textContent, document.querySelector('#kostenText').textContent, document.querySelectorAll('.box.day.gap').length]), ['–', '–', 0], 'R-7.10');
  });
}
await t.ende(b);
