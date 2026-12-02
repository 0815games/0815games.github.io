import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createGuestReloadMarker} from '../src/multiplayer/guest-reload-marker.mjs';
import {createGuestWriteFence} from '../src/multiplayer/guest-write-fence.mjs';
import {createGuestTabCoordinator} from '../src/multiplayer/guest-tab-coordinator.mjs';
function setup(){
 const values=new Map(),held=new Set(),events=[];let session=true,token=0;
 const storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
 const locks={request:async(name,options,fn)=>{
  assert.deepEqual(options,{mode:'exclusive',ifAvailable:true});events.push(['request',name]);
  if(held.has(name))return fn(null);held.add(name);
  try{return await fn({name,mode:'exclusive'});}finally{held.delete(name);events.push(['release',name]);}
 }};
 const make=(account='alice',character='Ada',slot=0)=>{
  const marker=createGuestReloadMarker(storage,()=>`tok${++token}`);
  const fence=createGuestWriteFence(storage,()=>`fence_${String(++token).padStart(16,'0')}`);
  return {marker,fence,coordinator:createGuestTabCoordinator({locks,marker,fence,account,slot,character,isCurrent:()=>session})};
 };
 return {make,storage,values,held,events,setSession:v=>session=v};
}
const write=async()=>true;
const home=extra=>({saveSlot:0,playerName:'Ada',...extra});
const tick=()=>new Promise(r=>setImmediate(r));
const guest=async c=>{const {ticket}=await c.loadHome(async()=>home({worldSeed:1}));return c.startGuest(ticket);};
test('Ein Gast hält den Origin-Lock; parallele Tabs können weder speichern noch beitreten',async()=>{
 const f=setup(),a=f.make(),b=f.make(),lease=await guest(a.coordinator);let writes=0;
 await assert.rejects(b.coordinator.ordinaryWrite(null,async()=>{writes++;return true;}),/anderem Tab/);
 await assert.rejects(b.coordinator.startGuest(),/anderem Tab/);assert.equal(writes,0);
 assert.equal(await lease.checkpoint(async()=>{writes++;return true;}),true);
 assert.equal(await lease.finish(async()=>{writes++;return true;}),true);
 assert.equal(a.marker.read(),null);assert.equal(lease.getPhase(),'closed');
 const {ticket}=await b.coordinator.loadHome(async()=>home({worldSeed:1}));
 assert.ok((await b.coordinator.ordinaryWrite(ticket,async()=>{writes++;return true;})).ticket);assert.equal(writes,3);
});
test('Laufender normaler Save blockiert Gastbeginn und weitere Saves bis zur echten Bestätigung',async()=>{
 const f=setup(),a=f.make(),b=f.make();let finish;
 const {ticket}=await a.coordinator.loadHome(async()=>home({worldSeed:1}));
 const save=a.coordinator.ordinaryWrite(ticket,()=>new Promise(r=>finish=r));await tick();
 await assert.rejects(b.coordinator.startGuest(),/anderem Tab/);await assert.rejects(b.coordinator.ordinaryWrite(null,write),/anderem Tab/);
 assert.equal(a.marker.read(),null);finish(true);assert.ok((await save).ticket);
 const lease=await guest(b.coordinator);await lease.finish(write);
});
test('Abbruch wartet auf hängenden Write und lässt den Marker für Wiederherstellung stehen',async()=>{
 const f=setup(),a=f.make(),b=f.make(),lease=await guest(a.coordinator);let finish;
 const checkpoint=lease.checkpoint(()=>new Promise(r=>finish=r)),closing=lease.abandon();await tick();
 await assert.rejects(b.coordinator.ordinaryWrite(null,write),/anderem Tab/);assert.ok(a.marker.read());
 finish(true);await checkpoint;await closing;assert.equal(lease.getPhase(),'abandoned');
 await assert.rejects(b.coordinator.ordinaryWrite(null,write),/Wiederherstellung/);
 assert.equal(await b.coordinator.recover(lease.record,write),true);assert.equal(a.marker.read(),null);
});
test('Sitzungswechsel, unbestätigter und gescheiterter Write hinterlassen Warnmarker',async()=>{
 for(const fail of ['session','missing','offline']){
  const f=setup(),a=f.make(),lease=await guest(a.coordinator);
  if(fail==='session')await assert.rejects(lease.checkpoint(async()=>{f.setSession(false);return true;}),/Sitzung/);
  if(fail==='missing')await assert.rejects(lease.checkpoint(async()=>undefined),/bestätigung/);
  if(fail==='offline')await assert.rejects(lease.checkpoint(async()=>{throw Error('offline');}),/offline/);
  assert.equal(lease.getPhase(),'failed');assert.ok(a.marker.read());await lease.abandon();assert.ok(a.marker.read());
 }
});
test('Rückkehr entfernt Marker erst nach Bestätigung; Fehler hält Lock und verhindert Folgeoperationen',async()=>{
 const f=setup(),a=f.make(),b=f.make(),lease=await guest(a.coordinator);
 await assert.rejects(lease.finish(async()=>false),/bestätigung/);assert.equal(lease.getPhase(),'failed');assert.ok(a.marker.read());
 await assert.rejects(b.coordinator.ordinaryWrite(null,write),/anderem Tab/);await lease.abandon();
 await assert.rejects(b.coordinator.recover({...lease.record,token:'fremd'},write),/stimmt nicht/);
 await assert.rejects(b.coordinator.recover(lease.record,async()=>{throw Error('offline');}),/offline/);assert.ok(a.marker.read());
 await b.coordinator.recover(lease.record,write);assert.equal(a.marker.read(),null);
});
test('Markerbeschädigung oder Manipulation während eines Writes wird nicht als Erfolg bewertet',async()=>{
 const f=setup(),a=f.make(),b=f.make(),lease=await guest(a.coordinator);
 await assert.rejects(lease.checkpoint(async()=>{const key=[...f.values.keys()].find(k=>k.includes('guest-recovery'));f.storage.setItem(key,'{broken');return true;}),/beschädigt/);
 assert.equal(lease.getPhase(),'failed');await lease.abandon();await assert.rejects(b.coordinator.ordinaryWrite(null,write),/beschädigt/);
});
test('Parallele Gast-Checkpoints und Rückkehr werden nicht vertauscht',async()=>{
 const f=setup(),a=f.make(),lease=await guest(a.coordinator);let finish;
 const pending=lease.checkpoint(()=>new Promise(r=>finish=r));
 assert.throws(()=>lease.checkpoint(write),/nicht schreibbereit/);await assert.rejects(lease.finish(write),/nicht rückkehrbereit/);
 finish(true);await pending;await lease.finish(write);
});
test('Unbekannter Account, Charakter, kaputter Marker und fehlende Bestätigung verhindern Recovery',async()=>{
 const f=setup(),a=f.make(),lease=await guest(a.coordinator);await lease.abandon();
 for(const tab of [f.make('alice','Bob'),f.make('alice','Ada',1),f.make('bob','Ada')])
  await assert.rejects(tab.coordinator.recover(lease.record,write),/stimmt nicht/);
 await assert.rejects(a.coordinator.recover(lease.record,()=>undefined),/bestätigung/);assert.ok(a.marker.read());
});
test('Anderer Account teilt den konservativen Marker und darf ihn nicht umgehen',async()=>{
 const f=setup(),a=f.make(),b=f.make('bob','Bob'),lease=await guest(a.coordinator);
 await assert.rejects(b.coordinator.ordinaryWrite(null,write),/anderem Tab/);
 await assert.rejects(b.coordinator.startGuest(),/anderem Tab/);
 await lease.finish(write);const {ticket}=await b.coordinator.loadHome(async()=>({saveSlot:0,playerName:'Bob',worldSeed:1}));assert.ok((await b.coordinator.ordinaryWrite(ticket,write)).ticket);
});
test('Fehlende Web-Locks-Unterstützung und ungültige Identitäten scheitern geschlossen',()=>{
 const f=setup(),a=f.make();
 assert.throws(()=>createGuestTabCoordinator({locks:null,marker:a.marker,account:'alice',slot:0,character:'Ada',isCurrent:()=>true}),/unvollständig/);
 assert.throws(()=>createGuestTabCoordinator({locks:{request(){}},marker:a.marker,account:'__proto__',slot:0,character:'Ada',isCurrent:()=>true}),/unvollständig/);
});
test('Vor Gaststart geladene Heimattickets bleiben nach Rückkehr ungültig',async()=>{
 const f=setup(),a=f.make(),b=f.make();const old=await b.coordinator.loadHome(async()=>home({worldSeed:10,xp:1}));
 const lease=await guest(a.coordinator);await lease.finish(write);let wrote=false;
 await assert.rejects(b.coordinator.ordinaryWrite(old.ticket,async()=>{wrote=true;return true;}),/Veraltete/);assert.equal(wrote,false);
 const fresh=await b.coordinator.loadHome(async()=>home({worldSeed:10,xp:5}));assert.notEqual(old.ticket.revision,fresh.ticket.revision);
 assert.ok((await b.coordinator.ordinaryWrite(fresh.ticket,write)).ticket);
});
test('Reload-Recovery invalidiert frühere Tickets ebenfalls',async()=>{
 const f=setup(),a=f.make(),b=f.make(),old=await b.coordinator.loadHome(async()=>home({ok:true}));
 const lease=await guest(a.coordinator);await lease.abandon();await b.coordinator.recover(lease.record,write);
 await assert.rejects(b.coordinator.ordinaryWrite(old.ticket,write),/Veraltete/);
});
test('Heimat muss vollständig und unter gehaltener Sperre neu geladen werden',async()=>{
 const f=setup(),a=f.make(),b=f.make();let finish;
 const load=a.coordinator.loadHome(()=>new Promise(resolve=>finish=resolve));await tick();
 await assert.rejects(b.coordinator.startGuest(),/anderem Tab/);finish(home({worldSeed:1}));
 const {ticket}=await load;assert.ok((await a.coordinator.ordinaryWrite(ticket,write)).ticket);
 await assert.rejects(a.coordinator.loadHome(async()=>null),/Ladebestätigung/);
 await assert.rejects(a.coordinator.loadHome(()=>({worldSeed:1})),/Ladebestätigung/);
});
test('Beschädigte oder entfernte Schreibmarke verwirft alte Tickets',async()=>{
 const f=setup(),a=f.make(),{ticket}=await a.coordinator.loadHome(async()=>home({ok:true}));
 const key=[...f.values.keys()].find(k=>k.includes('save-fence'));f.storage.setItem(key,'bad');
 await assert.rejects(a.coordinator.ordinaryWrite(ticket,write),/beschädigt/);
 f.storage.removeItem(key);await assert.rejects(a.coordinator.ordinaryWrite(ticket,write),/Veraltete/);
});

test('Zwei frisch geladene Tabs: bestätigter oder ungewisser Write entwertet den jeweils anderen',async()=>{
 for(const success of [true,false]){
  const f=setup(),a=f.make(),b=f.make(),one=await a.coordinator.loadHome(async()=>home({xp:1})),two=await b.coordinator.loadHome(async()=>home({xp:1}));
  assert.equal(one.ticket.revision,two.ticket.revision);
  if(success) assert.ok((await a.coordinator.ordinaryWrite(one.ticket,write)).ticket);
  else await assert.rejects(a.coordinator.ordinaryWrite(one.ticket,async()=>{throw Error('Antwort verloren');}),/verloren/);
  let called=false;await assert.rejects(b.coordinator.ordinaryWrite(two.ticket,async()=>{called=true;return true;}),success?/Veraltete/:/Ungewisser/);assert.equal(called,false);
 }
});

test('Gastbeginn mit veraltetem Heimatsnapshot wird vor Markeranlage verweigert',async()=>{
 const f=setup(),a=f.make(),b=f.make(),old=await a.coordinator.loadHome(async()=>home({xp:0}));
 const fresh=await b.coordinator.loadHome(async()=>home({xp:0}));await b.coordinator.ordinaryWrite(fresh.ticket,write);
 await assert.rejects(a.coordinator.startGuest(old.ticket),/Veraltete/);assert.equal(a.marker.read(),null);
});

test('Ungewisser Save blockiert Laden und Gastbeginn bis zur verlässlichen Klärung',async()=>{
 const f=setup(),a=f.make(),b=f.make(),{ticket}=await a.coordinator.loadHome(async()=>home({xp:0}));
 await assert.rejects(a.coordinator.ordinaryWrite(ticket,async()=>{throw Error('Antwort verloren');}),/verloren/);
 const pending=a.fence.readPending();assert.equal(pending.account,'alice');
 await assert.rejects(b.coordinator.loadHome(async()=>({})),/Ungewisser/);
 await assert.rejects(b.coordinator.startGuest(ticket),/Ungewisser/);
 await assert.rejects(f.make('bob','Bob').coordinator.recoverOrdinary(pending,write),/stimmt nicht/);
 await assert.rejects(a.coordinator.recoverOrdinary({...pending,token:'wrongwrongwrongwrong'},write),/stimmt nicht/);
 await assert.rejects(a.coordinator.recoverOrdinary(pending,async()=>false),/bestätigung/);assert.ok(a.fence.readPending());
 await a.coordinator.recoverOrdinary(pending,write);assert.equal(a.fence.readPending(),null);
 const refreshed=await b.coordinator.loadHome(async()=>home({xp:1}));assert.notEqual(refreshed.ticket.revision,ticket.revision);
});
test('Schreibmarke zählt monoton und erschöpft sich geschlossen statt alte Tickets wiederzubeleben',async()=>{
 const f=setup(),a=f.make(),{ticket}=await a.coordinator.loadHome(async()=>home({xp:0}));
 const a1=await a.coordinator.ordinaryWrite(ticket,write),a2=await a.coordinator.ordinaryWrite(a1.ticket,write);
 assert.notEqual(ticket,a1.ticket);assert.notEqual(a1.ticket,a2.ticket);assert.notEqual(ticket,a2.ticket);
 const key=[...f.values.keys()].find(k=>k.includes('save-fence')),root=a2.ticket.revision.split('.')[0];
 f.storage.setItem(key,`${root}.${Number.MAX_SAFE_INTEGER}`);const snapshot=await a.coordinator.loadHome(async()=>home({xp:1}));
 await assert.rejects(a.coordinator.ordinaryWrite(snapshot.ticket,write),/erschöpft/);
 assert.equal(a.fence.readPending(),null);
});
test('Verlorene Bestätigung hinterlässt account- und charaktergebundenen Pending-Marker',async()=>{
 const f=setup(),a=f.make(),{ticket}=await a.coordinator.loadHome(async()=>home({}));
 await assert.rejects(a.coordinator.ordinaryWrite(ticket,async()=>false),/bestätigung/);
 const pending=a.fence.readPending();assert.equal(pending.account,'alice');assert.equal(pending.character,'Ada');assert.equal(pending.slot,0);
 await assert.rejects(f.make('alice','Ada',1).coordinator.recoverOrdinary(pending,write),/stimmt nicht/);
 await assert.rejects(a.coordinator.loadHome(async()=>home({})),/Ungewisser/);
});
test('Kaputter Pending-Marker blockiert jeden neuen Heimatzugriff',async()=>{
 const f=setup(),a=f.make(),{ticket}=await a.coordinator.loadHome(async()=>home({}));
 await assert.rejects(a.coordinator.ordinaryWrite(ticket,async()=>false));
 const key=[...f.values.keys()].find(k=>k.includes('save-pending'));f.storage.setItem(key,'{}');
 await assert.rejects(a.coordinator.loadHome(async()=>home({})),/beschädigt/);
 await assert.rejects(a.coordinator.startGuest(ticket),/beschädigt/);
});

test('Tickets sind an ausstellenden Tab und Charakter gebunden',async()=>{
 const f=setup(),a=f.make(),b=f.make(),other=f.make('alice','Ada',1),loaded=await a.coordinator.loadHome(async()=>home({}));
 await assert.rejects(b.coordinator.ordinaryWrite(loaded.ticket,write),/Veraltete/);
 await assert.rejects(other.coordinator.startGuest(loaded.ticket),/Veraltete/);
 await assert.rejects(a.coordinator.ordinaryWrite({...loaded.ticket},write),/Veraltete/);
 assert.ok((await a.coordinator.ordinaryWrite(loaded.ticket,write)).ticket);
});
