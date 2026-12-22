// Reiselogbuch-Test: ablauf-beruehren (seit 3.46.0) – AppDesign APD-105, R-3.6 und R-3.5 ‚Anheben‘ (Testfall-Liste AppDesign
// arbeit/APD-105 Testfall-Liste.md B-1 bis B-8): beim Berühren wird eine Schaltfläche blass (35 %), eine Listen- oder Tabellenzeile grau –
// Schaltflächen sofort, in Rollbereichen nach 80 ms; 20 px Wegziehen oder Rollen hebt es auf, ohne auszulösen; Loslassen blendet in
// 0,15 s aus; gesperrte Schaltflächen zeigen nichts. Je Ansicht (iPad quer, iPhone hoch; hell und dunkel): Schaltfläche der Kopfzeile (Mehr),
// Tageszeile der Tabelle bzw. Tageskasten (iPhone), Zeile der Seitenleiste (iPad), Kapsel ‚Wetter‘ im Fenster eines Tages, gesperrter
// Schaltfläche ‚Voriger Treffer‘ (Suche ohne Text); Smiley-Leiste: hebt sich ab 0,15 s an, nach 0,6 s die Frage ‚Entfernen‘, Loslassen fügt nichts
// ein, Wegziehen senkt es wieder (B-5, B-6, B-8); ‚Bewegung reduzieren‘: Anheben nur mit Schatten. Grundregeln nach jedem Schritt.
// Gegenprobe: gegen 3.45.0 mit PRUEF_APP=../_alt.html rot (B-1, B-3, B-5).
// Seit 3.46.2 (AppDesign APD-107, Testfall-Liste arbeit/APD-107 Testfall-Liste.md S-1 bis S-13): Leisten-Schaltflächen (Mehr der Kopfzeile, Mehr der
// Seitenleiste, x im Fenster, ‚Nach oben‘) heben sich als helle Fläche mit Schatten 1,3-fach zuoberst über die Kapsel, ‚Bewegung reduzieren‘ ohne
// Wachsen; Wegziehen, 1 s liegen lassen, loslassen löst nichts aus (Schaltflächen, Tageszeile), danach Antippen genau einmal, die Leertaste sofort;
// der Kreis des Smileys liegt im modalen Fenster zuoberst, nach dem Schließen bleibt kein Kreis zurück. Rot gegen 3.46.1: S-1, S-2, S-4, S-7, S-10, S-12.
// Seit 3.48.0 (AppDesign APD-108, Testfall-Liste AppDesign arbeit/APD-108 Testfall-Liste.md W-5, W-7): über den 📍-Link eines Tages 30 px waagrecht
// wischen und loslassen – der Klick, der wie in Safari 4 ms danach kommt, öffnet den Link nicht und kein Fenster des Tages; gleich danach kurz
// antippen öffnet ihn genau einmal. Rot gegen 3.47.1 (W-5).
// Seit 3.57.12 (AppDesign P-118/F-1, R-3.6 Variante B): jede Schaltfläche hebt sich und wird größer, auch außerhalb der Leisten – geprüft am
// Vorschlag ‚Weiterfahrt nach …‘ im Fenster eines Tages (Textschaltfläche, Faktor aus der Breite). Rot gegen 3.57.11.
// Seit 3.69.1 (AppDesign 5.12.1, Rückmeldung P-139/1, R-7.1): die gewählte Kachel behält mit offenem Kontextmenü ihre Farben (P-139/F-1 bis P-139/F-3, iPad hell und
// dunkel). Rot gegen 3.69.0.
// Seit 3.69.1 (AppDesign 5.12.1, APD-135/B-3.3 Möglichkeit b, Nachweis-Tabelle arbeit/APD-135 0043 Baustein-Anteil Nachweis-Tabelle.md in AppDesign): Mehr der
// Kopfzeile und Tage, Seitenleiste, ‚Nach oben‘, gesperrte Schaltfläche und die Schaltfläche außerhalb der Leisten nur noch dunkel – hell (iPad quer, iPhone hoch)
// prüft sie der Bean-Katalog von AppDesign (AD-Bean highlight, APD-135/T-2 bis APD-135/T-4) mit Gegenprobe (APD-135/T-23, APD-135/T-24).
// Aufruf im Repo-Ordner: node tests/ablauf-beruehren.mjs
import * as pw from 'playwright';
import { pruefung, navFertig } from '../../AppDesign/fassung/5.17.0/tests/pruefe.mjs';
import { createCheck } from '../../AppDesign/fassung/5.17.0/tests/hig.mjs';
import { checkBeruehren, checkAnheben, wischKlick, langDruecken } from '../../AppDesign/fassung/5.17.0/tests/ablauf.mjs';
const t = pruefung('ablauf-beruehren', pw, { hig: createCheck({ skipTargets: ['.box.day .ln:not(.q) a', 'table.days .ln:not(.q) a'] }), out: new URL('out/', import.meta.url) });
const APP = new URL(process.env.PRUEF_APP || '../index.html', import.meta.url).href;
const iso = i => new Date(Date.UTC(2026, 7, 24 + i)).toISOString().slice(0, 10);
const days = {}; for (let i = 0; i < 20; i++) days[iso(i)] = { weather: '☀️', program: `Programm ${i + 1} mit etwas mehr Text für eine lange Seite`, place: 'Hafen', ...(i === 1 ? { quarter: 'Hotel Bellevue' } : {}) };
const trips = [{ id: 'a', title: 'Australien', participants: 'G & A', start: iso(0), end: iso(19), transport: ['flug'], moodColumn: true, days },
  { id: 'b', title: 'Toskana', participants: 'G', start: '2027-06-03', end: '2027-06-17', transport: ['pkw'], days: {} }];
const start = async p => {
  await p.clock.setFixedTime(new Date('2026-08-27T14:32:00'));
  await p.goto(APP);
  await p.evaluate(x => localStorage.setItem('reiselogbuch.v1', JSON.stringify({ settings: { lastBackup: Date.now(), lastTrip: 'a' }, trips: x })), trips);
  await p.reload(); await p.waitForTimeout(400); await navFertig(p);
  if (await p.evaluate(() => AD.isPhone()) && await p.locator('#side.page').isVisible()) {
    await p.locator('#side .side-row[data-id="a"]').click(); await p.waitForTimeout(400); await navFertig(p);
  }
};

const b = await t.browser();
for (const [ansicht, theme, ruhig] of [['iPad quer', 'light', false], ['iPad quer', 'dark', false], ['iPhone hoch', 'light', false], ['iPhone hoch', 'dark', true]]) {
  const p = await t.seite(b, ansicht, { theme, ...(ruhig ? { reducedMotion: 'reduce' } : {}) });
  if (ruhig) t.ort = `${t.ort} · ruhig`;
  try {
    await start(p);
    const phone = await p.evaluate(() => AD.isPhone());
    // APD-135/B-3.3: die Fälle mit ‚if (dunkel)‘ prüft hell der Bean-Katalog von AppDesign (AD-Bean highlight, iPad quer und iPhone hoch) mit Gegenprobe
    const dunkel = theme === 'dark';
    // B-1 bis B-4: Schaltfläche der Kopfzeile sofort, Tageszeile im Rollbereich nach 80 ms, Rollen hebt auf
    // hell: abgedeckt durch Katalog highlight APD-135/T-2 (Schaltfläche) und APD-135/T-3 (Zeile im Rollbereich), Gegenprobe katalog:beruehren (APD-135/B-3.3, APD-135/T-23)
    if (dunkel) await t.schritt(p, 'Kopfzeile und Tage', async () => t.liste(await checkBeruehren(p, { knopf: '#mainMore',
      zeile: phone ? '#pdays [data-day]:nth-child(2)' : '#app tbody tr[data-day]:nth-child(2)', rollen: '#app > .rolle', where: 'Kopfzeile und Tage' })));
    // Seitenleiste (iPad quer): Zeile ‚Toskana‘ (die aktuelle bleibt blau)
    // hell: abgedeckt durch Katalog highlight APD-135/T-2 und APD-135/T-3, Gegenprobe katalog:beruehren (APD-135/B-3.3, APD-135/T-23)
    if (!phone && dunkel) await t.schritt(p, 'Seitenleiste', async () => t.liste(await checkBeruehren(p, { knopf: '#sideMore', zeile: '#side .side-row[data-id="b"]', where: 'Seitenleiste' })));
    // P-139/F-1 bis P-139/F-3 (seit 3.69.1, AppDesign 5.12.1, R-7.1; Rückmeldung P-139/1 vom 17.12.2026): die gewählte (blaue) Kachel lange drücken – mit offenem
    // Kontextmenü behalten Titel und kleiner Text ihre Farbe (bis 3.69.0 wurde der kleine Text grau, #side .side-row.on small), nach dem Schließen sieht sie aus wie vorher
    if (!phone) await t.schritt(p, 'P-139 gewählte Kachel mit Kontextmenü', async () => {
      const sel = '#side .side-row.current[data-id="a"]', farben = () => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null;
        const c = el => el ? getComputedStyle(el).color : null; return { bg: getComputedStyle(e).backgroundColor, titel: c(e.querySelector('.t')), klein: c(e.querySelector('small')) }; }, sel);
      const vorher = await farben();
      t.wahr('P-139/F-1 Vorbereitung: gewählte Kachel ‚Australien‘ mit Titel und kleinem Text', !!vorher?.titel && !!vorher?.klein, 'R-7.1');
      const m = await langDruecken(p, sel); t.wahr(`P-139/F-1 Kontextmenü der gewählten Kachel offen${m ? ` (${m})` : ''}`, !m, 'R-7.1');
      t.ist('P-139/F-1 mit offenem Kontextmenü: Hintergrund, Titel und kleiner Text wie vorher', await farben(), vorher, 'R-7.1');
      await p.keyboard.press('Escape'); await p.waitForTimeout(400); await navFertig(p);
      t.wahr('P-139/F-3 Kontextmenü geschlossen', !(await p.locator('.menu.kontext').count()), 'R-7.1');
      t.ist('P-139/F-3 nach dem Schließen: Kachel wie vorher', await farben(), vorher, 'R-7.1');
    });
    // APD-107/S-10: schwebende Schaltfläche ‚Nach oben‘
    // (nur wo die schwebenden Schaltflächen zu sehen sind – iPad quer stehen sie still, wenn der Inhalt passt: .fab.still)
    // hell: abgedeckt durch Katalog highlight APD-135/T-2, Gegenprobe katalog:beruehren (APD-135/B-3.3, APD-135/T-23)
    if (dunkel && await p.evaluate(() => !!document.querySelector('#toTop')?.getClientRects().length))
      await t.schritt(p, 'schwebende Schaltflächen', async () => t.liste(await checkBeruehren(p, { knopf: '#toTop', where: 'Nach oben' })));
    // APD-108/W-5, W-7: Wischen über den 📍-Link öffnet ihn nicht, kein Fenster des Tages; danach kurz antippen öffnet ihn genau einmal
    await t.schritt(p, 'APD-108 Wischen über einen Link', async () => {
      const link = phone ? '#pdays .ln.q a' : '#app td.quarter a, #app .ln.q a';
      await p.evaluate(s => document.querySelector(s)?.scrollIntoView({ block: 'center' }), link); await navFertig(p);
      const k = await wischKlick(p, link, [[-10, 0], [-20, 0], [-30, 0]], { tipp: true, halten: true });
      t.wahr(`APD-108/W-5 ${k.fehlt ? `Vorbereitung: ${k.fehlt} fehlt` : 'über den 📍-Link gewischt: der Link öffnet nicht'}`, !k.fehlt && k.wisch === 0, 'R-7.5');
      t.wahr('APD-108/W-5 über den 📍-Link gewischt: kein Fenster des Tages', !k.fenster, 'R-7.5');
      t.wahr(`APD-108/W-7 gleich danach kurz angetippt: der Link öffnet genau einmal (${k.tipp}-mal)`, k.tipp === 1, 'R-7.5');
      if (await p.evaluate(() => AD.dlg.open)) { await p.evaluate(() => { AD.dlgDirty = () => false; AD.dlg.close(); }); await navFertig(p); }
    });
    // gesperrte Schaltfläche: Suche ohne Text – ‚Voriger Treffer‘ ist gesperrt
    // hell: abgedeckt durch Katalog highlight APD-135/T-4, Gegenprobe katalog:gesperrt (APD-135/B-3.3, APD-135/T-24)
    if (dunkel) {
      await p.evaluate(() => tripSearch.present()); await p.waitForTimeout(400);
      await t.schritt(p, 'gesperrte Schaltfläche', async () => t.liste(await checkBeruehren(p, { gesperrt: '#sprev', where: 'Suche' })));
      await p.locator('#sclose').click(); await p.waitForTimeout(400); await navFertig(p);
    }
    // Fenster eines Tages: Kapsel ‚Wetter‘ (Rollbereich), Fenster-Kopfzeile (sofort); Smiley-Leiste: Anheben (B-5, B-6, B-8)
    await p.evaluate(d => openDayDialog(db.trips[0], d), iso(2)); await p.waitForTimeout(700); await navFertig(p);
    await t.schritt(p, 'Fenster eines Tages', async () => t.liste(await checkBeruehren(p, { knopf: '#dlgX', kapsel: '#dlg #wx button:nth-child(2)', where: 'Fenster eines Tages' })));
    // P-118/F-1 (R-3.6 Variante B, seit 3.57.12): eine Schaltfläche außerhalb der Leisten (Vorschlag ‚Weiterfahrt nach …‘) hebt sich und wird größer –
    // 1,3-fach, höchstens 24 px breiter; gegen 3.57.11 rot (sie wurde blass)
    // hell: abgedeckt durch Katalog highlight APD-135/T-2 (#bkHlKnopf, Textschaltfläche außerhalb der Leisten), Gegenprobe katalog:beruehren (APD-135/B-3.3, APD-135/T-23)
    if (dunkel) await t.schritt(p, 'Schaltfläche außerhalb der Leisten', async () => t.liste(await checkBeruehren(p, { knopf: '#dlg #suggest [data-s="0"]', where: 'Vorschlag im Fenster eines Tages' })));
    await t.schritt(p, 'Smiley anheben', async () => t.liste(await checkAnheben(p, { sel: '#dlg #moods [data-m]:first-child', feld: '#dlg #fComment', entfernen: true, where: 'Smiley-Leiste' })));
    t.wahr('nach den Prüfungen ist das Fenster des Tages noch offen', await p.evaluate(() => AD.dlg.open), 'R-3.6');
    await p.evaluate(() => { AD.dlgDirty = () => false; AD.dlg.close(); }); await p.waitForTimeout(400); await navFertig(p);
    t.wahr('APD-107/S-8 nach dem Schließen des Fensters bleibt kein Kreis des Smileys zurück', await p.evaluate(() => !document.querySelector('.lift-layer')), 'R-3.5');
  } catch (e) { t.fehler('', `Ablauf bricht ab: ${e.message.split('\n')[0]}`); }
  await p.close();
}
await t.ende(b);
