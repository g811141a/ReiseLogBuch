// Reiselogbuch-Test: ablauf-gewuerfelt (AppDesign 0069) – gewürfelte Bedienung mit festem Startwert. Erfundene Reiselogbücher werden kreuz und quer bedient (öffnen, erfassen,
// geführt erfassen, blättern, verwerfen, suchen, sperren, löschen, wiederherstellen, einstellen, Backup laden, drehen, Seitenleiste, Menüs). Eine Buchführung in der Prüfung
// kennt nach jedem Schritt den Soll-Stand der Daten; verglichen werden der Speicher und db (Datenverlust), dazu Skriptfehler und die Grundregeln.
// Aufruf im Repo-Ordner: node tests/ablauf-gewuerfelt.mjs · einzeln nachstellen: WUERFEL=<Startwert>[:<Schritte>] · mehr: WUERFEL_ZAHL=<Zahl der Startwerte> WUERFEL_AB=<erster>
import * as pw from 'playwright';
import { pruefung, navFertig, warteBis } from '../../AppDesign/fassung/5.25.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.25.0/tests/hig.mjs';
import { langDruecken, textGroesseSetzen } from '../../AppDesign/fassung/5.25.0/tests/ablauf.mjs';
const t = pruefung('ablauf-gewuerfelt', pw, { hig: process.env.WUERFEL_OHNE_HIG ? null : createCheck({ skipTargets: ['.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a', '.irow .ln.q a'] }), out: new URL('out/', import.meta.url) });
const APP = new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href, KEY = 'reiselogbuch.v1';
const [EINZEL, EINZEL_N] = (process.env.WUERFEL || '').split(':').map(Number);
const ZAHL = Number(process.env.WUERFEL_ZAHL) || 3, AB = Number(process.env.WUERFEL_AB) || 1, SCHRITTE = EINZEL_N || Number(process.env.WUERFEL_SCHRITTE) || 25;
const LAUT = !!process.env.WUERFEL_LAUT;
const LAGEN = [['iPad quer', 'light'], ['iPhone hoch', 'dark'], ['iPad hoch', 'dark'], ['iPhone quer', 'light'], ['iPhone hoch', 'light'], ['iPad quer', 'dark']];

const wuerfel = seed => { let a = seed >>> 0; const r = () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const w = { zahl: n => Math.floor(r() * n), aus: l => l[Math.floor(r() * l.length)], ja: (p = .5) => r() < p }; return w; };
const plus = (iso, n) => new Date(Date.parse(iso + 'T00:00Z') + n * 864e5).toISOString().slice(0, 10);
const tageVon = x => { const l = []; for (let d = x.start; d <= x.end; d = plus(d, 1)) l.push(d); return l; };
const WORTE = ['Museum', 'Strand', 'Wanderung', 'Zürich', 'Markt', 'Regen', 'Café Crème', 'Bootsfahrt', 'Oper', 'Seilbahn', 'Pause', 'Altstadt'];
const WETTER = ['☀️', '🌤', '🌦', '🌧', '☁️', '⛈', '❄️'], ORTE = ['Lindau', 'Graz', 'Oslo, Norwegen', 'Porto'], HAEUSER = ['Hotel Seeblick', 'Pension Adler', 'Gasthof Post', 'Haus am See - Bregenz'];
const satz = w => Array.from({ length: 1 + w.zahl(3) }, () => w.aus(WORTE)).join(' ');
const text = w => Array.from({ length: 1 + w.zahl(3) }, () => satz(w)).join('\n');

function erfinde(w) {
  const heute = new Date().toISOString().slice(0, 10), trips = [];
  let start = plus(heute, -400 + w.zahl(20));
  for (let i = 0; i < 4 + w.zahl(5); i++) {
    const n = 1 + w.zahl(12), x = { id: 't' + i, title: `${w.aus(WORTE)} ${i}`, participants: w.aus(['Anna', 'Anna & Bert', 'Vier Freunde']), start, end: plus(start, n - 1), transport: [w.aus(['pkw', 'zug', 'rad'])],
      quarterList: w.ja(), foodColumn: w.ja(.7), moodColumn: w.ja(.8), quarterColumn: w.ja(.85), kmColumn: w.ja(.6), priceOn: w.ja(.6), days: {}, fazit: w.ja() ? satz(w) : '', kosten: w.ja() ? w.zahl(500000) / 100 : null, outputCounter: w.zahl(3) };
    if (w.ja(.15)) x.locked = true;
    for (const d of tageVon(x)) if (w.ja(.7)) {
      const e = { weather: w.ja() ? w.aus(WETTER) : '', program: w.ja(.8) ? text(w) : '', comment: w.ja() ? `😊 ${satz(w)}` : '', sameQuarter: d !== x.start && w.ja(.4), quarter: '', place: '', noMap: false, food: w.ja() ? `🕛 ${satz(w)} – gut` : '' };
      if (!e.sameQuarter && w.ja(.7)) { e.quarter = w.aus(HAEUSER); e.place = w.aus(ORTE); if (w.ja()) e.price = 50 + w.zahl(20000) / 100; }
      if (w.ja(.4)) e.km = 1 + w.zahl(200) / 10;
      x.days[d] = e;
    }
    trips.push(x); start = plus(x.end, 1 + w.zahl(50));
  }
  return trips;
}
// Inhalt ohne Zeitstempel, leere Felder zählen nicht (wie im Abgleich)
const voll = v => !(v === undefined || v === null || v === '' || v === false || (Array.isArray(v) && !v.length));
const kern = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => voll(v)).sort(([a], [b]) => a < b ? -1 : 1));
const reise = x => { const { days, dayAt, metaAt, changedAt, changedOn, outputCounter, ...k } = x; return { ...kern(k), days: Object.fromEntries(Object.entries(days || {}).map(([d, e]) => [d, kern(e)]).filter(([, e]) => Object.keys(e).length).sort(([a], [b]) => a < b ? -1 : 1)) }; };
const stand = d => ({ trips: Object.fromEntries(d.trips.map(x => [x.id, reise(x)]).sort(([a], [b]) => a < b ? -1 : 1)), weg: Object.fromEntries((d.recentlyDeleted || []).map(x => [x.id, reise(x.item)]).sort(([a], [b]) => a < b ? -1 : 1)) });
const unterschied = (a, b, pfad = '') => {   // erste Abweichungen in Worten
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => unterschied(a[k], b[k], `${pfad}/${k}`));
  return [`${pfad}: ist ${JSON.stringify(a)}, soll ${JSON.stringify(b)}`];
};

async function lauf(b, seed) {
  const w = wuerfel(seed), [ansicht, theme] = LAGEN[seed % LAGEN.length], p = await t.seite(b, ansicht, { theme, acceptDownloads: true, ...(seed % 5 === 3 ? { reducedMotion: 'reduce' } : {}) });
  const gross = { 4: 23, 6: 33 }[seed % 7] || 0, ort = `Startwert ${seed} · ${ansicht} ${theme === 'dark' ? 'dunkel' : 'hell'}${gross ? ` · Text ${gross}` : ''}`;
  t.ort = ort;
  if (gross) await p.addInitScript(px => document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.id = 'pruef-ts'; s.textContent = `html { font-size: ${px}px !important; }`; document.head.prepend(s); }), gross);
  // automatisches Speichern nach 0,4 s statt 10 s – so kommt es in jedem Ablauf vor
  await p.addInitScript(() => { const si = window.setInterval.bind(window); window.setInterval = (f, ms, ...a) => si(f, ms === 10000 ? 400 : ms, ...a); });
  await p.context().route(/^https?:/, r => r.abort());   // Google-Maps-Links öffnen nichts im Netz
  await p.goto(APP);
  let soll = { trips: erfinde(w), recentlyDeleted: [] };
  await p.evaluate(([k, d]) => { localStorage.clear(); localStorage.setItem(k, JSON.stringify(d)); }, [KEY, { settings: { lastBackup: w.ja() ? Date.now() : 0 }, ...soll }]);
  await p.reload(); await p.waitForTimeout(400);
  const T = 5000, tipp = (sel, o = {}) => (typeof sel === 'string' ? p.locator(sel).first() : sel).tap({ timeout: T, ...o });
  const halten = async (sel) => { const m = await langDruecken(p, sel); if (m) throw new Error(m); };
  const ruhe = async () => { await navFertig(p); await warteBis(p, () => !document.getAnimations().some(a => a.playState === 'running' && a.effect?.getTiming().iterations !== Infinity), { max: 4000 }); await p.waitForTimeout(60); };
  const lage = () => p.evaluate(() => ({ phone: AD.isPhone(), top: AD.splitview.topColumn, current: currentTripId, deleted: deletedView, geloescht: deletedOpen, dlg: AD.dlg.open, side: !document.getElementById('side').hidden,
    ids: [...document.querySelectorAll('#side .side-list [data-id]')].map(x => x.dataset.id), tage: [...document.querySelectorAll('#pdays [data-day][role=button]')].map(x => x.dataset.day), suche: tripSearch.active, lsuche: listSearch.active, titel: AD.dlg.open ? AD.dlg.querySelector('h3')?.textContent : '' }));
  const S = id => soll.trips.find(x => x.id === id);
  const feld = async (sel, v, art = w.zahl(3)) => {   // ersetzen (fill), tippen oder ⓧ und tippen; liefert den Wert im Feld
    const f = p.locator(sel);
    if (art === 0) await f.fill(v);
    else { await tipp(f, { position: { x: 16, y: 16 } }); await p.waitForTimeout(art === 2 ? 300 : 750); await ruhe(); if (art === 2 && await f.inputValue()) { if (await p.locator('.ad-field-clear').count()) await tipp('.ad-field-clear'); else await f.fill(''); } else await f.fill('');
      await p.waitForTimeout(20); await p.keyboard.insertText(v); }
    const ist = await f.inputValue();
    if (ist.trim().toLowerCase().replace(/(?<=\d)\.(?=\d{3})/g, '') !== v.trim().toLowerCase()) t.fehler('R-5.2', `Feld ${sel}: getippt ${JSON.stringify(v)}, im Feld ${JSON.stringify(ist)}`, protokoll.at(-1));
    return ist.trim();
  };
  // am iPhone zuerst ein Reiselogbuch öffnen, sonst fände die Hälfte der Schritte nichts zu tun
  const imInhalt = async () => { const s = await lage(); if (s.phone && s.top === 'primary') { await TUN.oeffnen(); await ruhe(); } };
  const zumTag = async () => { await imInhalt(); const s = await lage(); if (!s.tage.length) return null; const d = w.aus(s.tage); await tipp(`#pdays [data-day="${d}"] .h`); await ruhe(); return { s, d }; };
  const menue = async (knopf, punkt) => { await tipp(knopf); await p.waitForSelector('.menu .mi', { timeout: T }); await ruhe(); await tipp(p.locator('.menu:not(.zu-geist) .mi', { hasText: punkt })); await ruhe(); };
  const zu = async () => { for (let i = 0; i < 4 && await p.evaluate(() => !!document.querySelector('.menu, .pop') || AD.msg.open || AD.dlg.open); i++) { await p.keyboard.press('Escape'); await ruhe(); const v = p.locator('.pop button', { hasText: 'verwerfen' }); if (await v.count()) { await tipp(v); await ruhe(); } } };
  // Liste sichtbar machen (iPhone: Startliste, iPad: Seitenleiste)
  const liste = async () => { let s = await lage(); if (s.phone && s.top !== 'primary') { await tipp('#back'); await ruhe(); } else if (!s.phone && !s.side) { await tipp('[data-side-toggle]'); await ruhe(); } s = await lage(); if (s.deleted) { await tipp('.ad-recentlydeleted-back'); await ruhe(); } return lage(); };
  // Tag bearbeiten; liefert den neuen Soll-Eintrag. mit: geführt
  const erfasse = async (x, d) => {
    const alt = x.days[d] || {}, erster = d === x.start, e = { ...alt };
    if (erster) e.sameQuarter = false;
    const gefuehrt = w.ja(.35);
    if (gefuehrt) { await tipp('.ad-guidedform-toggle'); await ruhe(); }
    const hin = async name => { if (!gefuehrt) return true; for (let i = 0; i < 9; i++) { const h = await p.evaluate(() => { const h = document.querySelector('.ad-guidedform-title h4'); return h?.getClientRects().length ? h.textContent : ''; }); if (h === name) return true; if (!h) return false; await tipp('.ad-guidedform-foot button'); await ruhe(); } return false; };
    const tun = async (name, p0, fn) => { if (w.ja(p0) && await hin(name)) { await fn(); if (w.ja(.3)) await p.waitForTimeout(500); if (w.ja(.12)) { const v = p.viewportSize(); await p.setViewportSize({ width: v.height, height: v.width }); await p.waitForTimeout(450); await ruhe(); } } };
    await tun('Wetter', .5, async () => { const s = w.aus(WETTER); await tipp(`#wx [data-w="${s}"]`); const an = new Set(WETTER.filter(y => (e.weather || '').includes(y))); an.has(s) ? an.delete(s) : an.add(s); e.weather = WETTER.filter(y => an.has(y)).join(''); });
    await tun('Verlauf', .7, async () => { if (w.ja(.3)) { await tipp('#suggest [data-s="1"]'); e.program = (await p.inputValue('#fProgram')).trim(); if (!e.program.startsWith((alt.program || '').trim())) t.fehler('', 'Vorschlag hat Text verändert', protokoll.at(-1)); } else e.program = await feld('#fProgram', text(w)); });
    if (x.moodColumn) await tun('Wie war was?', .5, async () => { if (w.ja()) { await tipp('#moods [data-m]'); const v = (await p.inputValue('#fComment')).trim(); for (const wort of (e.comment || '').split(/\s+/)) if (!v.includes(wort)) t.fehler('', `Smiley: ‚${wort}‘ fehlt danach`, protokoll.at(-1)); e.comment = v; } else e.comment = await feld('#fComment', satz(w)); });
    if (x.kmColumn) await tun('Gegangene Kilometer', .4, async () => { const n = w.zahl(990) / 10; const s = String(n).replace('.', ','); await feld('#fKmDay', s, 1); await p.evaluate(() => document.activeElement?.blur()); if (n) e.km = n; else delete e.km; });
    if (x.foodColumn) await tun('Essen und Trinken', .5, async () => { e.food = await feld('#fFoodText', text(w)); if (w.ja(.3)) { await tipp('label:has(#noLink)'); e.food = (await p.inputValue('#fFoodText')).trim(); if (!e.food.includes('⊘')) t.fehler('', 'kein ⊘', protokoll.at(-1)); } });
    if (x.quarterColumn) await tun('Quartier', .6, async () => {
      if (!erster && w.ja(.4)) { await tipp('label:has(#fSame)'); e.sameQuarter = !e.sameQuarter; if (!e.sameQuarter) { const war = alt.sameQuarter ? {} : alt; e.quarter = war.quarter; e.place = war.place; e.noMap = war.noMap; e.price = war.price; } }
      if (!e.sameQuarter) { if (w.ja(.7)) e.quarter = await feld('#fQuarter', w.aus(HAEUSER)); if (w.ja()) e.place = await feld('#fPlace', w.aus(ORTE)); if (x.priceOn && w.ja()) { const c = w.zahl(3000000); await feld('#fPrice', (c / 100).toFixed(2).replace('.', ','), 0); await p.evaluate(() => document.activeElement?.blur()); e.price = c / 100; } if (w.ja(.2)) { await tipp('label:has(#fNoMap)'); e.noMap = !e.noMap; } }
    });
    if (e.sameQuarter) { e.quarter = e.place = ''; e.noMap = false; delete e.price; }
    if (gefuehrt && w.ja()) { await tipp('.ad-guidedform-toggle'); await ruhe(); }
    return e;
  };
  const setze = (x, d, e) => { if (Object.keys(kern(e)).length) x.days[d] = e; else delete x.days[d]; };
  const abschluss = async (x, d, e) => {   // Häkchen, x mit Verwerfen, Escape
    const art = w.zahl(4);
    if (art < 3) { await tipp('#dlgOk'); setze(x, d, e); protokoll[protokoll.length - 1] += ' ✓'; }
    else { await zu(); protokoll[protokoll.length - 1] += ' verworfen'; }
    await ruhe();
  };

  const TUN = {
    async oeffnen() { const s = await liste(); if (!s.ids.length) return; const id = w.aus(s.ids); await tipp(`#side .side-row[data-id="${id}"]`); return id; },
    async tag() { const r = await zumTag(); if (!r) return; const x = S(r.s.current); protokoll[protokoll.length - 1] += ` ${x.id} ${r.d}`; const e = await erfasse(x, r.d); await abschluss(x, r.d, e); },
    async tagNurSehen() { const r = await zumTag(); if (!r) return; await p.waitForTimeout(600); await tipp(w.ja() ? '#dlgOk' : '#dlgX'); return `${r.s.current} ${r.d}`; },
    async blaettern() { const r = await zumTag(); if (!r) return; const x = S(r.s.current), alle = tageVon(x); let i = alle.indexOf(r.d);
      if (alle.length < 2) { await tipp('#dlgX'); return 'nur ein Tag'; }
      for (let n = 1 + w.zahl(3); n > 0; n--) { const e = w.ja() ? await erfasse(x, alle[i]) : null, dir = i === 0 ? 1 : i === alle.length - 1 ? -1 : w.aus([1, -1]); 
        if (await p.locator('.ad-guidedform-on').count()) { await tipp('.ad-guidedform-toggle'); await ruhe(); }
        await tipp(`[data-nav="${dir}"]`); if (e) setze(x, alle[i], e); i += dir; await ruhe(); }
      protokoll[protokoll.length - 1] += ` ${x.id} ${r.d} → ${alle[i]}`;
      const e = await erfasse(x, alle[i]); await abschluss(x, alle[i], e); },
    async fazit() { await imInhalt(); const s = await lage(); if (!s.tage.length && !await p.locator('button#fazit').count()) return; if (!await p.locator('button#fazit').count()) return; const x = S(s.current); await tipp('button#fazit'); await ruhe(); const v = await feld('#fFazit', text(w)); if (w.ja(.3)) await p.waitForTimeout(500); if (w.ja(.7)) { await tipp('#dlgOk'); x.fazit = v; } else await zu(); return x.id; },
    async kosten() { await imInhalt(); if (!await p.locator('#app #kosten').count()) return; const s = await lage(), x = S(s.current), c = w.zahl(99999999); await feld('#app #kosten', (c / 100).toFixed(2).replace('.', ','), 0); x.kosten = c / 100;
      if (w.ja()) await p.evaluate(() => document.activeElement?.blur()); return `${x.id} ${c / 100}`; },
    async einstellen() { await imInhalt(); const s = await lage(); if (!await p.locator('#mainMore').count()) return; const x = S(s.current); await menue('#mainMore', 'Reiselogbuch einstellen'); const neu = {};
      if (w.ja()) neu.title = await feld('#fTitle', satz(w)); if (w.ja(.4)) neu.participants = await feld('#fPeople', satz(w));
      for (const [id, k] of [['fMood', 'moodColumn'], ['fKm', 'kmColumn'], ['fFood', 'foodColumn'], ['fQuarterCol', 'quarterColumn']]) if (w.ja(.3)) { await tipp(`label:has(#${id})`); neu[k] = !x[k]; }
      if (w.ja(.4)) { const start = plus(x.start, w.zahl(3) - 1), frei = !soll.trips.some(y => y !== x && start <= y.end && y.start <= x.end); if (frei && start <= x.end) { await p.fill('#fStart', start); neu.start = start; } }
      if (w.ja(.4)) { const end = plus(x.end, w.zahl(4) - 2), st = neu.start || x.start; if (end >= st && !soll.trips.some(y => y !== x && st <= y.end && y.start <= end)) { await p.fill('#fEnd', end); neu.end = end; } }
      if (w.ja(.8)) { await tipp('#dlgOk'); Object.assign(x, neu); } else await zu(); return `${x.id} ${JSON.stringify(neu)}`; },
    async neu() { const s = await liste(); await tipp('#newTrip'); await ruhe(); const letzte = [...soll.trips].map(x => x.end).sort().at(-1) || '2026-01-01', start = plus(letzte, 1 + w.zahl(5)), end = plus(start, w.zahl(8));
      const x = { title: await feld('#fTitle', satz(w)), participants: await feld('#fPeople', 'Anna'), start, end, transport: ['bus'], foodColumn: true, moodColumn: true, quarterColumn: true, kmColumn: false, priceOn: false, quarterList: false, days: {} };
      await p.fill('#fEnd', end); await p.fill('#fStart', start); await p.fill('#fEnd', end); await tipp('#transport [data-t="bus"]');
      if (w.ja(.8)) { await tipp('#dlgOk'); await ruhe(); x.id = (await lage()).current; soll.trips.push(x); } else await zu(); return x.id || 'verworfen'; },
    async sperren() { await imInhalt(); const s = await lage(); if (await p.locator('#lockUnlock').count()) { await tipp('#lockUnlock'); delete S(s.current).locked; } else if (await p.locator('#mainMore').count()) { await menue('#mainMore', 'Reiselogbuch sperren'); S(s.current).locked = true; } else return; return s.current; },
    async listeHalten() { const s = await liste(); if (!s.ids.length) return; const id = w.aus(s.ids), x = S(id); await p.evaluate(id => { const l = document.querySelector('#side .side-list'), r = l.querySelector(`[data-id="${id}"]`); l.scrollTop += r.getBoundingClientRect().top - l.getBoundingClientRect().top - 12; }, id); await ruhe(); await halten(`#side .side-row[data-id="${id}"]`);
      const was = x.locked ? 'entsperren' : w.aus(['sperren', 'löschen', null]); if (!was) { await zu(); return id; } await tipp(p.locator('.menu:not(.zu-geist) .mi', { hasText: 'Reiselogbuch ' + was })); await ruhe();
      if (was === 'sperren') x.locked = true; else if (was === 'entsperren') delete x.locked; else { soll.trips = soll.trips.filter(y => y !== x); soll.recentlyDeleted.push({ id, item: x }); } return `${id} ${was}`; },
    async loeschen() { if (soll.trips.length < 2 || !await p.locator('#mainMore').count()) return; const s = await lage(), x = S(s.current); await menue('#mainMore', 'Reiselogbuch löschen'); soll.trips = soll.trips.filter(y => y !== x); soll.recentlyDeleted.push({ id: x.id, item: x }); return x.id; },
    async geloeschte() { if (!soll.recentlyDeleted.length) return; await liste(); if (!await p.locator('.ad-recentlydeleted-entry').count()) { await zu(); return 'nicht zu sehen'; } await tipp('.ad-recentlydeleted-entry'); await ruhe(); const s = await lage(), id = w.aus(s.ids), art = w.zahl(4);
      if (art === 0) { await tipp(`#side .side-row[data-id="${id}"]`); await ruhe(); await tipp('.ad-recentlydeleted-notice button'); }
      else if (art === 1) { await halten(`#side .side-row[data-id="${id}"]`); await tipp(p.locator('.menu:not(.zu-geist) .mi', { hasText: 'Wiederherstellen' })); }
      else if (art === 2) { await halten(`#side .side-row[data-id="${id}"]`); await tipp(p.locator('.menu:not(.zu-geist) .mi', { hasText: 'Endgültig' })); await ruhe(); const ja = w.ja(); await tipp(p.locator('.pop button', { hasText: ja ? 'Endgültig' : 'Abbrechen' })); if (ja) soll.recentlyDeleted = soll.recentlyDeleted.filter(x => x.id !== id); return `${id} endgültig ${ja}`; }
      else return id + ' nur ansehen';
      const x = soll.recentlyDeleted.find(x => x.id === id); soll.recentlyDeleted = soll.recentlyDeleted.filter(y => y !== x); soll.trips.push(x.item); return `${id} zurück`; },
    async drehen() { const v = p.viewportSize(); await p.setViewportSize({ width: v.height, height: v.width }); await p.waitForTimeout(400); },
    async schmal() { const v = p.viewportSize(); if (Math.min(v.width, v.height) < 500) return; await p.setViewportSize({ width: 507, height: v.height }); await p.waitForTimeout(400); await ruhe(); await p.waitForTimeout(100); await p.setViewportSize(v); await p.waitForTimeout(400); },
    async textgroesse() { await textGroesseSetzen(p, w.aus(['l', 'xxxl', 'xs', 'ax2'])); },
    async smileyWeg() { const r = await zumTag(); if (!r) return; if (await p.locator('#moods [data-m]').first().isVisible()) { await p.evaluate(() => document.querySelector('#moods').scrollIntoView({ block: 'center' })); await ruhe(); await langDruecken(p, '#moods [data-m]', { ms: 1200, offen: '.pop', mitte: true }).then(m => { if (m) throw new Error(m); }); await tipp(p.locator('.pop button', { hasText: w.ja() ? 'Entfernen' : 'Abbrechen' })); await ruhe(); } await tipp('#dlgX'); },
    async wischen() { const s = await liste(); if (!s.ids.length) return; const id = w.aus(s.ids), x = S(id); if (x.locked) return;
      await p.evaluate(id => { const l = document.querySelector('#side .side-list'), r = l.querySelector(`[data-id="${id}"]`); l.scrollTop += r.getBoundingClientRect().top - l.getBoundingClientRect().top - 12; }, id); await ruhe();
      await p.evaluate(async id => { const k = document.querySelector(`#side .side-row[data-id="${id}"]`), r = k.getBoundingClientRect(), x0 = r.left + r.width * .75, y = r.top + r.height / 2, ev = (t, x) => k.dispatchEvent(new PointerEvent(t, { pointerId: 77, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, buttons: t === 'pointerup' ? 0 : 1, bubbles: true, cancelable: true }));
        ev('pointerdown', x0); for (let i = 1; i <= 12; i++) { await new Promise(f => setTimeout(f, 16)); ev('pointermove', x0 - 170 * i / 12); } ev('pointerup', x0 - 170); }, id); await ruhe();
      if (!await p.locator('.ad-swipeactions-button').count()) return `${id} keine Kapseln`;
      if (w.ja()) { await tipp('.ad-swipeactions-button.destructive'); soll.trips = soll.trips.filter(y => y !== x); soll.recentlyDeleted.push({ id, item: x }); return `${id} gelöscht`; }
      if (w.ja()) { const v = p.viewportSize(); await p.setViewportSize({ width: v.height, height: v.width }); await p.waitForTimeout(400); return `${id} offen gedreht`; }
      await tipp('#side .side-head h2'); return `${id} zu`; },
    async tasten() { for (let i = 0; i < 3; i++) { await p.keyboard.press(w.aus(['Meta+f', 'Escape', 'Tab', 'ArrowDown', 'Shift+Tab', 'Control+f'])); await p.waitForTimeout(60); } await ruhe(); },
    async doppelt() { const s = await lage(); if (!s.tage.length) return; const d = w.aus(s.tage), k = p.locator(`#pdays [data-day="${d}"] .h`); await k.scrollIntoViewIfNeeded(); const r = await k.boundingBox(); await p.touchscreen.tap(r.x + 30, r.y + 10); await p.waitForTimeout(w.zahl(120)); await p.touchscreen.tap(r.x + 30, r.y + 10); await ruhe(); await zu(); return d; },
    async seitenleiste() { const s = await lage(); if (s.phone) return; await tipp(s.side ? '#sideHide' : '[data-side-toggle]'); },
    async zurueck() { const s = await lage(); if (s.phone && s.top === 'secondary') await tipp('#back'); },
    async suchen() { await imInhalt(); if (!await p.locator('#mainMore').count()) return; if (!(await lage()).suche) await menue('#mainMore', 'Suchen'); await p.fill('#search', w.aus([...WORTE, 'zzz', 'see 3'])); await p.waitForTimeout(w.ja() ? 50 : 700); if (w.ja(.4)) await tipp('#sclose'); },
    async listeSuchen() { const s = await liste(); if (!soll.trips.length) return; if (!s.lsuche) await menue('#sideMore', 'Suchen'); await p.fill('#lsearch', w.aus([...WORTE, 'zzz'])); await p.waitForTimeout(100); const n = await lage(); if (n.ids.length && w.ja()) await tipp(`#side .side-row[data-id="${w.aus(n.ids)}"]`); else await tipp('#lsclose'); },
    async nurErfasste() { if (!await p.locator('#mainMore').count()) return; await menue('#mainMore', w.ja() ? 'Nur erfasste Tage' : 'Alle Tage'); },
    async inhaltRollen() { await p.evaluate(y => { const r = document.querySelector('#app > .rolle'); if (r) r.scrollTop = y * r.scrollHeight; }, w.zahl(100) / 100); },
    async menueUndDaneben() { for (const s of ['#shareBtn', '#mainMore', '#sideMore']) if (await p.locator(s).isVisible().catch(() => false) && w.ja()) { await tipp(s); await ruhe(); if (w.ja(.4)) { const v = p.viewportSize(); await p.setViewportSize({ width: v.height, height: v.width }); await p.waitForTimeout(450); await ruhe(); } await zu(); return s; } },
    async vorschau() { if (!await p.locator('#shareBtn').count()) return; await menue('#shareBtn', 'Vorschau'); await p.waitForTimeout(200); await zu(); },
    async neuLaden() { await p.evaluate(() => { document.activeElement?.blur(); }); await p.reload(); await p.waitForTimeout(400); },
    async backup() { const s = await liste(); if (!soll.trips.length) return; const datei = await p.evaluate(() => { const { savedAt, ...d } = JSON.parse(localStorage.getItem('reiselogbuch.v1')); return JSON.stringify({ ...d, savedAt: Date.now(), savedOn: 'iPad' }); });
      const merken = structuredClone(soll); await zu(); const art = w.aus(['Abgleichen', 'Ersetzen', 'Abbrechen']);
      await tipp('#sideMore'); await p.waitForSelector('.menu .mi'); await ruhe(); const [ch] = await Promise.all([p.waitForEvent('filechooser', { timeout: T }), tipp(p.locator('.menu .mi', { hasText: 'Backup laden' }))]);
      await ch.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(datei) }); await p.waitForSelector('.pop button', { timeout: T }); await ruhe(); await tipp(p.locator('.pop button', { hasText: art })); await ruhe(); await p.waitForTimeout(150); await zu(); soll = merken; return art; },
  };
  const GEWICHT = { oeffnen: 6, tag: 10, tagNurSehen: 3, blaettern: 5, fazit: 3, kosten: 4, einstellen: 4, neu: 2, sperren: 3, listeHalten: 4, loeschen: 2, geloeschte: 5, drehen: 5, schmal: 1, textgroesse: 1, smileyWeg: 2, wischen: 4, tasten: 2, doppelt: 2, seitenleiste: 3, zurueck: 2, suchen: 4, listeSuchen: 4, nurErfasste: 2, inhaltRollen: 3, menueUndDaneben: 3, vorschau: 1, neuLaden: 1, backup: 2 };
  const topf = Object.entries(GEWICHT).flatMap(([k, n]) => Array(n).fill(k)), protokoll = [];
  for (let n = 1; n <= SCHRITTE; n++) {
    const was = w.aus(topf); protokoll.push(was);
    const vorher = t.anzahl;
    try {
      const info = await TUN[was](); if (info) protokoll[protokoll.length - 1] += ' ' + info;
      await ruhe();
      // leere Liste: ‚Neues Reiselogbuch‘ öffnet von selbst
      if (!soll.trips.length) await zu();
      const wo = `Schritt ${n} ${protokoll.at(-1)}`;
      if (LAUT) console.log(ort, wo);
      const [ls, mem] = await p.evaluate(k => [JSON.parse(localStorage.getItem(k)), JSON.parse(JSON.stringify(db))], KEY);
      for (const [name, d] of [['Speicher', ls], ['db', mem]]) { const u = unterschied(stand(d), stand(soll)); if (u.length) { t.fehler('R-5.10', `${name} weicht ab: ${u.slice(0, 4).join(' · ')}`, wo); break; } }
      if (t.anzahl > vorher) { soll = { trips: mem.trips, recentlyDeleted: mem.recentlyDeleted }; t.fehler('', `Ablauf bis hier: ${protokoll.slice(-6).join(' | ')} (WUERFEL=${seed}:${n})`); }
      if (await p.evaluate(() => AD.dlg.open || AD.msg.open || !!document.querySelector('.menu, .pop'))) { t.fehler('', `Fenster oder Menü steht noch: ${await p.evaluate(() => (AD.dlg.open ? AD.dlg.innerText : AD.msg.open ? AD.msg.innerText : document.querySelector('.menu, .pop').innerText).slice(0, 90))}`, wo); await zu(); }
      if (await p.evaluate(() => [...document.querySelectorAll('[inert]')].length)) t.fehler('R-1.4', 'Seite bleibt gesperrt (inert)', wo);
      await t.schritt(p, wo, async () => {});
    } catch (e) {
      t.fehler('', `Schritt ${n} bricht ab: ${e.message.split('\n').slice(0, 3).join(' ')} – Ablauf: ${protokoll.slice(-6).join(' | ')} (WUERFEL=${seed}:${n})`);
      await p.screenshot({ path: new URL(`out/gewuerfelt-${t.browserName}-${seed}-${n}.png`, import.meta.url).pathname }).catch(() => {});
      break;
    }
  }
  await p.close();
}
const b = await t.browser();
for (const seed of EINZEL ? [EINZEL] : Array.from({ length: ZAHL }, (_, i) => AB + i)) await lauf(b, seed);
await t.ende(b);
