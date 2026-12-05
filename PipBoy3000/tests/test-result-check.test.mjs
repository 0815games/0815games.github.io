import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkTestResult} from '../tools/test-result-check.mjs';
const out=(tests,pass=tests,fail=0,cancelled=0,skipped=0)=>`TAP version 13\n# tests ${tests}\n# pass ${pass}\n# fail ${fail}\n# cancelled ${cancelled}\n# skipped ${skipped}\n`;
test('Unvollständiger Testlauf mit Exit 0 wird abgewiesen',()=>{
 assert.equal(checkTestResult(out(760),0,769),false);assert.equal(checkTestResult(out(769),0,769),true);
});
test('Fehler, Skips, Abbruch und fehlende Zusammenfassung blockieren Freigabe',()=>{
 assert.equal(checkTestResult(out(769,768,1),0,769),false);assert.equal(checkTestResult(out(769,768,0,1),0,769),false);
 assert.equal(checkTestResult(out(769,768,0,0,1),0,769),false);assert.equal(checkTestResult('',0,769),false);
 assert.equal(checkTestResult(out(769),1,769),false);
});
test('Letzte TAP-Zusammenfassung bestimmt das Ergebnis und die Schwelle muss gültig sein',()=>{
 assert.equal(checkTestResult(out(769)+out(700),0,769),false);assert.equal(checkTestResult(out(769),0,0),false);
});
