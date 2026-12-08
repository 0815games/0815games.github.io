import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const script=readFileSync(new URL('../src/ui/ui_coop_combat.js',import.meta.url),'utf8'),teamId='a'.repeat(32),battleId='b'.repeat(32);
const snapshot=(changes={})=>({id:battleId,teamId,revision:0,status:'active',turn:0,enemy:{name:'Rad-Kakerlake',hp:10,maxHp:20},
 players:[{uid:'alice',hp:20,maxHp:25},{uid:'bob',hp:10,maxHp:30}],reward:null,...changes});
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function fixture(extra={}){
 const dom=new JSDOM('<body><main>SPIEL</main></body>',{url:'https://example.test',runScripts:'outside-only'}),w=dom.window;let guarded=true,current=true;
 w.UI={};w.CoopWalkActionGuard={isBlocked:()=>guarded,generation:()=>1};w.Game={state:{playerName:'Ada',hp:20}};w.eval(script);
 const options={teamId,uid:'alice',state:snapshot(),onAction:async()=>snapshot({revision:1,turn:1}),onRetry:async()=>snapshot({revision:1,turn:1}),isCurrent:()=>current,canClose:()=>false,...extra};
 return {dom,w,options,setGuard:v=>{guarded=v;},setCurrent:v=>{current=v;},open:()=>w.UI.openCoopCombatView(options),
  button:label=>[...w.document.querySelectorAll('button')].find(b=>b.textContent===label)};
}
test('Ansicht zeigt Gegner und beide Teilnehmer, ohne den echten Spielstand zu verändern',()=>{
 const f=fixture(),before=JSON.stringify(f.w.Game.state);f.open();const text=f.w.document.body.textContent;
 assert.match(text,/GEMEINSAMER KAMPF/);assert.match(text,/Rad-Kakerlake · 10\/20 TP/);assert.match(text,/DU · 20\/25 TP/);assert.match(text,/GAST · 10\/30 TP/);
 assert.equal(JSON.stringify(f.w.Game.state),before);assert.equal(f.button('KOPF').disabled,false);f.dom.window.close();
});
test('Körperteil, Heilung und Flucht senden nur aktuelle autorisierte Züge',async()=>{
 for(const [label,action,part] of [['KOPF','attack',0],['KÖRPER','attack',1],['BEINE','attack',2],['HEILEN','heal',undefined],['FLUCHT','flee',undefined]]){
  let got;const f=fixture({onAction:async command=>{got=command;return snapshot({revision:1,turn:1});}});f.open();f.button(label).click();await tick();
  assert.equal(got.action,action);assert.equal(got.part,part);assert.equal(got.revision,0);assert.equal(f.button('KOPF').disabled,true);
  assert.match(f.w.document.body.textContent,/PARTNER AM ZUG/);f.dom.window.close();
 }
});
test('Ungewisse Antwort sperrt Aktionen bis zur bestätigten Wiederholung',async()=>{
 let actions=0,retries=0;const f=fixture({onAction:async()=>{actions++;throw Error('offline');},onRetry:async()=>{retries++;return snapshot({revision:1,turn:1});}});
 f.open();f.button('KOPF').click();await tick();assert.equal(actions,1);assert.equal(f.button('KOPF').disabled,true);assert.match(f.w.document.body.textContent,/UNGEEKLÄRT|UNGEKLÄRT/);
 f.button('VORGANG ERNEUT PRÜFEN').click();await tick();assert.equal(retries,1);assert.match(f.w.document.body.textContent,/PARTNER AM ZUG/);f.dom.window.close();
});
test('Veraltete Antwort und fehlende Schutzsperre erlauben keine Aktionen oder Freigabe',async()=>{
 const f=fixture({onAction:async()=>snapshot()});const handle=f.open();f.button('KOPF').click();await tick();assert.match(f.w.document.body.textContent,/UNGEKLÄRT/);
 f.setGuard(false);assert.throws(()=>handle.update(snapshot({revision:2})),/nicht bereit/);assert.throws(()=>handle.close(),/nicht bestätigt/);f.dom.window.close();
 const g=fixture();g.setGuard(false);assert.throws(()=>g.open(),/nicht bereit/);g.dom.window.close();
});
test('Fremde HTML-Zeichen bleiben Text; Sieg zeigt ausschließlich eigene Beute ohne Gutschrift',()=>{
 const f=fixture({state:snapshot({status:'won',enemy:{name:'<img src=x onerror=alert(1)>',hp:0,maxHp:20},reward:{xp:10,caps:5,items:{alice:['screws'],bob:['secret']}}})});
 f.open();assert.equal(f.w.document.querySelector('img'),null);const text=f.w.document.body.textContent;
 assert.match(text,/<img/);assert.match(text,/EP: 10 · KRONKORKEN: 5/);assert.match(text,/screws/);assert.doesNotMatch(text,/secret/);assert.match(text,/NOCH NICHT GUTGESCHRIEBEN/);f.dom.window.close();
});
test('Schließen erfordert ausdrücklich bestätigten Abschluss',()=>{
 let allowed=false;const f=fixture({canClose:()=>allowed}),handle=f.open();assert.throws(()=>handle.close(),/nicht bestätigt/);
 allowed=true;handle.close();assert.equal(f.w.document.querySelector('[aria-label="Gemeinsamer Kampf"]'),null);f.dom.window.close();
});

test('Heilung und Fernangriff werden bei fehlenden Ressourcen gesperrt',()=>{
 const f=fixture({state:snapshot({players:[{uid:'alice',hp:25,maxHp:25,stimpacks:0,ranged:true,ammo:0,ammoCost:1},{uid:'bob',hp:10,maxHp:30}]})});f.open();
 assert.equal(f.button('HEILEN').disabled,true);assert.equal(f.button('KOPF').disabled,true);assert.equal(f.button('FLUCHT').disabled,false);f.dom.window.close();
});
test('Während Aktualisierung und bei Verbindungsverlust sind Aktionen gesperrt',()=>{
 const f=fixture(),view=f.open();view.setRefreshing(true);assert.equal(f.button('KOPF').disabled,true);view.setRefreshing(false);
 view.setConnection(false);assert.equal(f.button('KOPF').disabled,true);assert.match(f.w.document.body.textContent,/VERBINDUNG UNBESTÄTIGT/);
 view.setConnection(true);assert.equal(f.button('KOPF').disabled,false);f.dom.window.close();
});
test('Besondere Waffen werden als eigener Beutename statt Objekttext angezeigt',()=>{
 const f=fixture({state:snapshot({status:'won',reward:{xp:10,caps:5,items:{alice:[{id:'knife',count:1,props:{name:'Legendäres Messer'}}],bob:[]}}})});
 f.open();assert.match(f.w.document.body.textContent,/Legendäres Messer/);assert.doesNotMatch(f.w.document.body.textContent,/\[object Object\]/);f.dom.window.close();
});
test('Ein serverseitig abgebrochener Zug darf nach Klärung bei gleicher Revision fortgesetzt werden',async()=>{
 const f=fixture({onAction:async()=>{throw Error('abgelehnt');},onResolve:async()=>({outcome:'cancelled',state:snapshot()})});
 f.open();f.button('KOPF').click();await tick();assert.equal(f.button('KOPF').disabled,true);
 f.button('VORGANG SICHER KLÄREN').click();await tick();assert.equal(f.button('KOPF').disabled,false);assert.doesNotMatch(f.w.document.body.textContent,/UNGEKLÄRT/);f.dom.window.close();
});
test('Ein bestätigter Zug mit unveränderter Revision bleibt gesperrt',async()=>{
 const f=fixture({onAction:async()=>{throw Error('offline');},onResolve:async()=>({outcome:'committed',state:snapshot()})});
 f.open();f.button('KOPF').click();await tick();f.button('VORGANG SICHER KLÄREN').click();await tick();assert.equal(f.button('KOPF').disabled,true);assert.match(f.w.document.body.textContent,/UNGEKLÄRT/);f.dom.window.close();
});
test('Polling kann während eines ungeklärten Zuges den Vergleichsstand nicht vorzeitig überschreiben',async()=>{
 const f=fixture({onAction:async()=>{throw Error('offline');},onResolve:async()=>({outcome:'committed',state:snapshot({revision:1,turn:1})})});
 const view=f.open();f.button('KOPF').click();await tick();assert.throws(()=>view.update(snapshot({revision:1,turn:1})),/nicht bereit/);
 f.button('VORGANG SICHER KLÄREN').click();await tick();assert.match(f.w.document.body.textContent,/PARTNER AM ZUG/);f.dom.window.close();
});
test('Niederlage zeigt Kampflauf-Ereignis und Trupp-verlassen-Knopf',async()=>{
 let left=false;const f=fixture({state:snapshot({status:'down',lastEvent:{type:'enemy',target:'alice',damage:12},players:[{uid:'alice',hp:0,maxHp:25},{uid:'bob',hp:10,maxHp:30}]})});
 f.w.CoopSession={leave:async()=>{left=true;}};
 f.open();const text=f.w.document.body.textContent;
 assert.match(text,/KOOP-TEAM BESIEGT/);assert.match(text,/Rad-Kakerlake trifft Du für 12 TP/);
 const btn=f.button('KOOP VERLASSEN');assert.ok(btn);btn.click();await tick();
 assert.equal(left,true);f.dom.window.close();
});
