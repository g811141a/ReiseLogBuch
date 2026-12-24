// Schnittstelle von ui.js (AppDesign/tests/schnittstelle.mjs, R-1.14, seit 3.57.7, AppDesign APD-135/B-4.1): die App und ihre Prüfungen nutzen von
// ui.js nur AD.<Name> mit den Namen aus schnittstelle.json (seit 3.60.0, AppDesign 5.0.0: Namensraum AD, APD-145); keine Deklaration der App heißt AD.
// Seit 3.72.0 (APD-149/T-15): index.html ohne die alten Wege (openMenu, openDialog, confirmPop, AD.inform, sourcehighlight, onDialogOpen, dlg.onclose, dlgDirty).
// Seit 3.74.0 (AppDesign 5.17.0, APD-149/T-22): index.html ohne eigenen Druckbereich, Teilen und Drucken der Ausgabe (printout, shareFiles, window.print – AD-Bean quicklook).
// Seit 3.76.0 (AppDesign 5.19.0, APD-149/S-101): index.html ohne eigene Hinweisleiste (lockinfo, lockbar – AD-Bean notice mit style 'bar') und
// Smiley-Leiste (mountMoodRow, countMoods – AD-Bean emojibar).
// Im Vorlauf von alle.mjs (einmal, im ersten Browser).
// Aufruf im Repo-Ordner: node tests/schnittstelle-regeln.mjs. Meldet Fehler mit Rückgabewert (pruefe.mjs).
import * as pw from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pruefung } from '../../AppDesign/fassung/5.26.0/tests/pruefe.mjs';
import { checkSchnittstelle } from '../../AppDesign/fassung/5.26.0/tests/schnittstelle.mjs';
const t = pruefung('schnittstelle-regeln', pw, { out: new URL('out/', import.meta.url) });
// seit 3.60.0 (AppDesign 5.0.0, APD-145/T-1, T-2): mit Browser – ui.js macht global nur AD, AD hat genau die Namen der Liste
const b = await t.browser();
t.liste(await checkSchnittstelle(fileURLToPath(new URL('..', import.meta.url)), { browser: b }));
// seit 3.72.0 (AppDesign 5.15.0, APD-149/J-13, APD-149/T-15): index.html nutzt für Menüs, Kopfzeilen, Fenster und Sprechblasen nur commands und presentation –
// keine alten Wege mehr. Gegenprobe PRUEF_GEGENPROBE=schnittstelle:alte-wege (ein openMenu-Aufruf angehängt) muss rot werden.
{ let html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  if (process.env.PRUEF_GEGENPROBE === 'schnittstelle:alte-wege') html += '\n<script>AD.openMenu(document.body, []);</script>';
  const alteWege = [['openMenu', /\bopenMenu\b/], ['openDialog', /\bopenDialog\b/], ['confirmPop', /\bconfirmPop\b/], ['AD.inform', /\bAD\.inform\b/],
    ['sourcehighlight', /\bsourcehighlight\b/], ['onDialogOpen', /\bonDialogOpen\b/], ['dlg.onclose', /\bdlg\.onclose\b/], ['dlgDirty', /\bdlgDirty\b/]];
  for (const [name, re] of alteWege) {
    const n = html.split('\n').findIndex(z => re.test(z));
    t.wahr(`APD-149/T-15 index.html ohne alten Weg ${name}${n >= 0 ? ` (Zeile ${n + 1})` : ''}`, n < 0, 'R-1.14');
  }
  // APD-149/T-22: die Ausgabe läuft ganz über AD.createQuicklook
  for (const name of ['printout', 'shareFiles', 'window.print']) {
    const n = html.split('\n').findIndex(z => new RegExp(`\\b${name.replace('.', '\\.')}\\b`).test(z));
    t.wahr(`APD-149/T-22 index.html ohne ${name}${n >= 0 ? ` (Zeile ${n + 1})` : ''}`, n < 0, 'R-1.14');
  }
  // APD-149/S-101: die Hinweisleiste kommt aus der AD-Bean notice, die Smiley-Leiste aus emojibar
  for (const name of ['lockinfo', 'lockbar', 'mountMoodRow', 'countMoods']) {
    const n = html.split('\n').findIndex(z => new RegExp(`\\b${name}\\b`).test(z));
    t.wahr(`APD-149/S-101 index.html ohne ${name}${n >= 0 ? ` (Zeile ${n + 1})` : ''}`, n < 0, 'R-1.14');
  }
  t.wahr('APD-149/T-22 index.html legt die AD-Bean quicklook an', /AD\.createQuicklook\(/.test(html), 'R-1.14');
}
await t.ende(b);
