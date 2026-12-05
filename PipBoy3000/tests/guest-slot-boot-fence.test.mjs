import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {IDBFactory} from 'fake-indexeddb';
import {createGuestSlotJournal,createGuestSlotJournalStore} from '../src/multiplayer/guest-slot-journal.mjs';
import {createGuestSlotBootFence} from '../src/multiplayer/guest-slot-boot-fence.mjs';
import {webcrypto} from 'node:crypto';
const barrier=readFileSync(new URL('../src/coop-reload-barrier.js',import.meta.url),'utf8'),key='pipboy.coop.guest-recovery.v1',hash='f'.repeat(64);
function fixture(){
 const dom=new JSDOM('',{url:'https://example.test',runScripts:'outside-only'});dom.window.eval(barrier);
 const store=createGuestSlotJournalStore(new IDBFactory()),journal=createGuestSlotJournal({store,getIdentity:()=>({account:'alice',session:'S',sessionTag:hash}),
  acquire:async()=>{},write:async()=>{},resolveWrite:async()=>{},release:async()=>{},crypto:webcrypto});
 return {dom,w:dom.window,store,journal,fence:createGuestSlotBootFence({storage:dom.window.localStorage,journal})};
}
test('Synchroner Marker sperrt reale Reload-Barriere bevor Journaloperation abgeschlossen ist',async()=>{
 const f=fixture();assert.equal(f.w.CoopReloadBarrier.isBlocked(),false);const pending=f.fence.begin(0,hash);
 assert.equal(f.w.CoopReloadBarrier.isBlocked(),true);await pending;assert.equal((await f.store.read()).marker.phase,'entering');
 f.w.eval(barrier);assert.equal(f.w.CoopReloadBarrier.isBlocked(),true);f.dom.window.close();
});
test('Bestehender Marker bleibt unverändert und verhindert den Eintritt',async()=>{
 const f=fixture();f.w.localStorage.setItem(key,'fremder-marker');await assert.rejects(f.fence.begin(0,hash),/Wiederherstellung/);
 assert.equal(f.w.localStorage.getItem(key),'fremder-marker');assert.equal((await f.store.read()).marker,null);f.dom.window.close();
});
test('Journalfehler nach Markierung entfernt Marker nicht',async()=>{
 const f=fixture();await assert.rejects(f.fence.begin(8,hash),/ungültig/);assert.equal(f.w.CoopReloadBarrier.isBlocked(),true);
 assert.equal((await f.store.read()).marker,null);f.dom.window.close();
});
test('Unlesbarer oder nicht dauerhaft schreibender Speicher verhindert den Eintritt',async()=>{
 let calls=0;const journal={begin:async()=>{calls++;}};
 for(const storage of [{getItem(){throw Error('denied');},setItem(){}},{getItem(){return null;},setItem(){}}]){
  await assert.rejects(createGuestSlotBootFence({storage,journal}).begin(0,hash));
 }
 assert.equal(calls,0);
});
test('Parallele Aufrufe derselben Brücke erzeugen nur einen Journaleintritt',async()=>{
 const f=fixture();const first=f.fence.begin(0,hash),second=f.fence.begin(0,hash);await assert.rejects(second,/bereits/);await first;
 assert.equal((await f.store.read()).marker.phase,'entering');f.dom.window.close();
});
test('Bootmarker sperrt echte Spiel- und Cloud-Save-Pfade nach vorgemerktem Eintritt',async()=>{
 const f=fixture(),w=f.w;w.console={log(){},error(){}};
 for(const path of ['network.js','game/game_core.js','ui/ui_core.js'])w.eval(readFileSync(new URL('../src/'+path,import.meta.url),'utf8'));
 w.document.body.innerHTML='<div id="char"></div><div id="game"></div><div id="status"></div>';
 w.UI.els={charSelectScreen:w.document.getElementById('char'),gameScreen:w.document.getElementById('game'),loginStatus:w.document.getElementById('status')};w.UI.log=()=>{};
 w.Game.state={saveSlot:0,playerName:'Ada',worldSeed:202,xp:4};w.Game.isDirty=true;
 let writes=0;Object.assign(w.Network,{active:true,myId:'alice',sessionId:'S',auth:{currentUser:{uid:'alice'}},db:{ref:()=>({set:async()=>writes++})}});
 await f.fence.begin(0,hash);assert.equal(await w.UI.startGame(null,0,'Bob'),false);
 w.Game.performSave();assert.equal(w.Game.isDirty,true);assert.throws(()=>w.Network.saveToSlot(0,w.Game.state),/Wiederherstellung/);
 await assert.rejects(w.Network.deleteSlot(0),/Wiederherstellung/);assert.equal(writes,0);f.dom.window.close();
});
