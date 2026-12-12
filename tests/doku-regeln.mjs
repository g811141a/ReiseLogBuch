// Doku-Prüfung (AppDesign/tests/doku.mjs, R-10.4, Zusammenarbeit allgemein 2.3) , Regelkatalog (checkCatalog, seit 3.11.5) und Zusammenarbeit (checkCollab, seit 3.11.7), AD-Beans (checkBeans, seit 3.57.0; Gegenprobe W-80: PRUEF_GEGENPROBE=beans:W-80), Stellen der Gegenproben (checkGegenproben, seit 3.60.0; Gegenprobe PRUEF_GEGENPROBE=schema:APD-153/T-2).
// Aufruf im Repo-Ordner: node tests/doku-regeln.mjs. Meldet Fehler mit Rückgabewert (seit 3.12.0, pruefe.mjs).
import * as pw from 'playwright';
import { pruefung } from '../../AppDesign/fassung/5.11.0/tests/pruefe.mjs';
import { checkDocs, checkCatalog, checkCollab, checkBeans, checkGegenproben } from '../../AppDesign/fassung/5.11.0/tests/doku.mjs';
const dir = new URL('..', import.meta.url);
const t = pruefung('doku-regeln', pw, { out: new URL('out/', import.meta.url) });
t.liste([...checkDocs(dir, 'Reiselogbuch'), ...checkCatalog(dir, 'Reiselogbuch'), ...checkCollab(dir, 'Reiselogbuch'), ...checkBeans(dir, 'Reiselogbuch'),   // seit 3.57.0: AD-Beans (AppDesign APD-136, R-1.13)
  ...await checkGegenproben(dir)]);   // seit 3.60.0 (AppDesign 5.0.0, APD-153/T-2, T-3): jede Stelle der Gegenproben genau einmal im Arbeitsstand von AppDesign
await t.ende();
