// Node kann mit --test-force-exit bei noch aktiven Handles vorzeitig einen
// erfolgreichen, aber unvollständigen TAP-Lauf melden. Mindestzahlen sind
// Sicherheitsnetze, kein Beweis, dass jede einzelne Prüfung ausgeführt wurde.
export function checkTestResult(output, status, minimum) {
 if(status!==0 || typeof output!=='string' || !Number.isInteger(minimum) || minimum<1) return false;
 const last=name=>{const matches=[...output.matchAll(new RegExp('^# '+name+' (\\d+)\\s*$','gm'))];return matches.length?Number(matches.at(-1)[1]):NaN;};
 const total=last('tests'),passed=last('pass'),failed=last('fail'),cancelled=last('cancelled'),skipped=last('skipped');
 return Number.isSafeInteger(total)&&total>=minimum&&passed===total&&failed===0&&cancelled===0&&skipped===0;
}
