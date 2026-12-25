// Reiselogbuch-Test: ablauf-abgleich-gewuerfelt (Sitzung AppDesign 0069, R-9.3, R-7.10) – zwei Geräte ändern gewürfelt dieselben Reiselogbücher (Felder, Tage, löschen,
// wiederherstellen, endgültig löschen, sperren) und laden zwischendurch das Backup des anderen (‚Abgleichen‘). Eine Buchführung merkt sich je Feld die neueste Eingabe. Nach dem
// letzten Hin und Her müssen beide Geräte gleich sein, und jedes Feld hat seinen neuesten Wert, auch in ‚Zuletzt gelöscht‘. Fester Startwert, nur Daten, ohne Bedienung.
// Aufruf im Repo-Ordner: node tests/ablauf-abgleich-gewuerfelt.mjs · einzeln: WUERFEL=<Startwert> · mehr: WUERFEL_ZAHL=<Zahl>
import * as pw from 'playwright';
import { pruefung } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
const t = pruefung('ablauf-abgleich-gewuerfelt', pw, { out: new URL('out/', import.meta.url) });
const b = await t.browser(), p = await t.seite(b, 'iPad quer');
await p.goto(new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href);
const einzel = Number(process.env.WUERFEL) || 0;
const funde = await p.evaluate(([von, zahl, laut]) => {
  const echt = Date.now, funde = [];
  const wuerfel = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
  const voll = v => !(v === undefined || v === null || v === '' || v === false || (Array.isArray(v) && !v.length));
  const kern = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => voll(v)).sort(([a], [b]) => a < b ? -1 : 1));
  const inhalt = x => { const { days, dayAt, metaAt, changedAt, changedOn, outputCounter, ...k } = x; return { ...kern(k), days: Object.fromEntries(Object.entries(days || {}).map(([d, e]) => [d, kern(e)]).filter(([, e]) => Object.keys(e).length).sort(([a], [b]) => a < b ? -1 : 1)) }; };
  const liste = l => l.sort(([a], [b]) => a < b ? -1 : 1);
  const stand = d => JSON.stringify({ trips: liste(d.trips.map(x => [x.id, inhalt(x)])), weg: liste((d.recentlyDeleted || []).map(x => [x.id, inhalt(x.item)])), tot: liste(d.deleted.filter(x => !d.trips.some(y => y.id === x.id)).map(x => [x.id, !!x.purged])) });
  for (let seed = von; seed < von + zahl; seed++) {
    const r = wuerfel(seed), zahlBis = n => Math.floor(r() * n), aus = l => l[zahlBis(l.length)];
    let uhr = echt() - 36e5, nr = 0;   // nah an jetzt, sonst wäre die Frist von ‚Zuletzt gelöscht‘ um
    Date.now = () => uhr;
    const log = [], neu = {};   // neu: Feld → neueste Eingabe
    const geraet = name => { const g = { name, data: normalize({ trips: [] }), snap: null, papierkorb: null };
      g.papierkorb = AD.createRecentlydeleted(document.createElement('div'), { data: () => g.data, list: 'trips' });
      g.save = () => { g.snap = sync.stamp(g.data, g.snap, uhr, name); };
      g.lade = d => { g.data = normalize(d); g.snap = sync.snapshot(g.data); g.save(); };
      g.snap = sync.snapshot(g.data); return g; };
    const alt = [], A = geraet('iPad'), B = geraet('iPhone');
    const anfang = { trips: ['x', 'y', 'z'].map((id, i) => ({ id, title: 'Reise ' + id, participants: 'Anna', start: `2026-0${i + 1}-01`, end: `2026-0${i + 1}-06`, transport: ['pkw'], days: { [`2026-0${i + 1}-01`]: { program: 'Anfang' } } })) };
    A.lade(structuredClone(anfang)); B.lade(structuredClone(anfang));
    const abgleich = (hier, dort) => { hier.lade(sync.merge(hier.data, normalize(structuredClone(dort.data))).data); log.push(`${hier.name} lädt ${dort.name}`); };
    for (let n = 0; n < 25; n++) {
      uhr += 1000 + zahlBis(60000);
      const g = aus([A, B]), x = aus(g.data.trips), art = zahlBis(20);
      if (art < 10 && x && !x.locked) {
        const tag = `${x.start.slice(0, 8)}0${1 + zahlBis(6)}`, feld = aus(['weather', 'program', 'comment', 'food', 'title', 'fazit', 'kosten']), wert = r() < .2 ? '' : feld === 'kosten' ? ++nr : 'W' + ++nr;
        // ein leeres Feld leeren ist keine Änderung (R-9.3)
        if (!voll(wert) && !voll(['title', 'fazit', 'kosten'].includes(feld) ? x[feld] : x.days[tag]?.[feld])) continue;
        if (['title', 'fazit', 'kosten'].includes(feld)) { x[feld] = feld === 'title' && !wert ? 'T' + ++nr : wert === '' && feld === 'kosten' ? null : wert; neu[`${x.id}/${feld}`] = x[feld]; }
        else { const e = x.days[tag] || {}; e[feld] = wert; if (Object.values(e).some(voll)) x.days[tag] = e; else delete x.days[tag]; neu[`${x.id}/${tag}/${feld}`] = wert; }
        g.save(); log.push(`${g.name} ${x.id} ${feld} ${tag} = ${wert}`);
      } else if (art === 10 && x && !x.locked) { g.papierkorb.remove(x); g.save(); log.push(`${g.name} löscht ${x.id}`); }
      else if (art === 11 || art === 12) { const w = aus(g.papierkorb.items); if (w) { g.papierkorb.restore(w.id); g.save(); log.push(`${g.name} holt ${w.id} zurück`); } }
      else if (art === 13) { const w = aus(g.papierkorb.items); if (w) { g.papierkorb.purge(w.id); g.save(); for (const k of Object.keys(neu)) if (k.startsWith(w.id + '/')) delete neu[k];   // gewollt weg, samt dem, was nur hier stand
        log.push(`${g.name} löscht ${w.id} endgültig`); } }
      else if (art === 14 && x) { if (x.locked) delete x.locked; else x.locked = true; g.save(); log.push(`${g.name} Sperre ${x.id} ${!!x.locked}`); }
      else if (art === 15) { alt.push({ name: g.name + ' (altes Backup)', data: structuredClone(g.data) }); log.push(`${g.name} Backup erstellt`); }
      else if (art === 16 && alt.length) abgleich(g, aus(alt));   // ein älterer Stand bringt nichts Geleertes zurück
      else if (art > 16) abgleich(...(r() < .5 ? [A, B] : [B, A]));
    }
    uhr += 5000; abgleich(A, B); uhr += 1000; abgleich(B, A); const eins = [stand(A.data), stand(B.data)];
    uhr += 1000; abgleich(A, B); uhr += 1000; abgleich(B, A);
    const melde = was => funde.push(`Startwert ${seed}: ${was}${laut ? '\n  ' + log.join('\n  ') : ''}`);
    if (eins[0] !== eins[1]) melde(`nach einmal hin und her verschieden:\n   iPad   ${eins[0].slice(0, laut ? 4000 : 300)}\n   iPhone ${eins[1].slice(0, laut ? 4000 : 300)}`);
    else if (stand(A.data) !== eins[0] || stand(B.data) !== eins[0]) melde('noch einmal abgeglichen ändert etwas');
    for (const [k, v] of Object.entries(neu)) { const [id, a, f] = k.split('/'); const x = A.data.trips.find(y => y.id === id) || A.data.recentlyDeleted.find(y => y.id === id)?.item; if (!x) continue;   // endgültig gelöscht
      const ist = f ? x?.days[a]?.[f] : x?.[a]; if ((voll(ist) ? ist : '') !== (voll(v) ? v : '')) melde(`${k}: ist ${JSON.stringify(ist)}, zuletzt eingegeben ${JSON.stringify(v)}`); }
    if (funde.length > 5) break;
  }
  Date.now = echt; return funde;
}, [einzel || 1, einzel ? 1 : Number(process.env.WUERFEL_ZAHL) || 2000, !!einzel]);
t.ist('gewürfelter Abgleich: Reiselogbücher gibt es', await p.evaluate(() => typeof sync.merge), 'function');
for (const f of funde) t.fehler('R-9.3', f);
await t.ende(b);
