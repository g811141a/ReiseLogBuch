// Reiselogbuch-Test: ablauf-fehlersuche (Sitzung AppDesign 0069) – Nachstellungen der bei der Fehlersuche in AppDesign 5.24.0 / Reiselogbuch 3.81.0 gefundenen Fehler.
// 0069/F-1 Text geschrieben, dann Häkchen bzw. ‚keinen Google-Maps Link‘ mit Zeiger bei geschlossener Tastatur (iPad mit angeschlossener Tastatur): der erste Tipp wirkt.
// Aufruf im Repo-Ordner: node tests/ablauf-fehlersuche.mjs · nur ein Fund: PRUEF_FUND=F-1
import * as pw from 'playwright';
import { pruefung, navFertig, warteBis } from '../../AppDesign/fassung/5.24.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.24.0/tests/hig.mjs';
const t = pruefung('ablauf-fehlersuche', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', '.dlg-body.ad-quicklook a'] }), out: new URL('out/', import.meta.url) });
const APP = new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href, KEY = 'reiselogbuch.v1';
const nur = process.env.PRUEF_FUND, fund = async (nr, fn) => { if (!nur || nur === nr) await fn(); };
const REISE = { id: 'a', title: 'Donau', participants: 'Anna', start: '2026-02-01', end: '2026-02-06', transport: ['pkw'], foodColumn: true, moodColumn: false, quarterColumn: false, kmColumn: false, days: {} };
const b = await t.browser();
const lade = async (ansicht, trips, { settings = {}, ...opts } = {}) => {
  const p = await t.seite(b, ansicht, { theme: 'light', ...opts });
  await p.goto(APP);
  await p.evaluate(([k, d]) => { localStorage.clear(); localStorage.setItem(k, JSON.stringify(d)); }, [KEY, { settings: { lastBackup: Date.now(), ...settings }, trips }]);
  await p.reload(); await p.waitForTimeout(400); await navFertig(p);
  return p;
};
const ruhig = async p => { await navFertig(p); await warteBis(p, () => !document.getAnimations().some(a => a.playState === 'running'), { max: 3000 }); await p.waitForTimeout(80); };
const daten = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
const tag = async (p, d, id = 'a') => { await p.evaluate(([id, d]) => { showTrip(id); openDayDialog(db.trips.find(x => x.id === id), d); }, [id, d]); await ruhig(p); };

await fund('F-1', async () => {
  for (const [was, ziel] of [['Häkchen', '#dlgOk'], ['‚keinen Google-Maps Link‘', 'label:has(#noLink)']]) {
    const p = await lade('iPad hoch', [REISE]);
    // Safari nimmt dem Feld beim Klick auf eine Schaltfläche den Fokus (gemessen, safari.mjs APD-27 2); die Prüfumgebung lässt ihn dort
    await p.evaluate(() => document.addEventListener('mousedown', e => { if (e.target.closest?.('button')) document.activeElement?.blur(); }, true));
    await tag(p, '2026-02-02');
    await p.click('#fFoodText'); await p.waitForTimeout(800);
    await p.keyboard.insertText('Gasthof Post\nCafé am Markt\nEisdiele\nBrauhaus'); await ruhig(p);
    const r = await p.locator(ziel).boundingBox();
    await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(120); await p.mouse.up(); await ruhig(p);
    if (ziel === '#dlgOk') t.ist(`0069/F-1 ${was} nach dem Schreiben: das Fenster schließt beim ersten Tipp`, await p.evaluate(() => AD.dlg.open), false, 'R-4.4');
    else t.ist(`0069/F-1 ${was} nach dem Schreiben: der erste Tipp wirkt`, await p.inputValue('#fFoodText'), 'Gasthof Post\nCafé am Markt\nEisdiele\n⊘ Brauhaus', 'R-4.4');
    if (await p.evaluate(() => AD.dlg.open)) t.ist('0069/F-1 danach steht das Fenster in der Mitte', await p.evaluate(() => { const r = AD.dlg.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2) < 3 || document.activeElement.matches('textarea'); }), true, 'R-4.6');
    await t.schritt(p, was, async () => {});
    await p.close();
  }
});
await t.ende(b);
