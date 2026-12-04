import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {checkTestResult} from './test-result-check.mjs';
// Bei bewusst entfernten Tests muss die Mindestzahl mit Begründung angepasst
// werden. Zusätzlich testen wir die zuvor unvollständig ausgegebene Datei
// einzeln. Mindestzahlen erkennen nicht jede denkbare Auslassung.
const files=readdirSync('tests').filter(name=>name.endsWith('.test.mjs')).sort().map(name=>'tests/'+name);
for(const [label,args,min] of [
 ['Gesamtsuite',['--test','--test-concurrency=4','--test-force-exit',...files],1009],
 ['Proviant einzeln',['--test','--test-force-exit','tests/proviant.test.mjs'],29]
]) {
 console.log(`\n--- ${label} (mindestens ${min} Tests) ---`);
 const run=spawnSync(process.execPath,args,{encoding:'utf8',maxBuffer:32*1024*1024});
 if(run.stdout)process.stdout.write(run.stdout);
 if(run.stderr)process.stderr.write(run.stderr);
 if(run.error)console.error(run.error);
 if(!checkTestResult(run.stdout,run.status,min)){
  console.error(`${label} unvollständig oder fehlgeschlagen; Testlauf nicht freigegeben.`);
  process.exitCode=1;break;
 }
}
