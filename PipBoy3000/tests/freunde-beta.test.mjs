import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));

function setup() {
  const {window:w,dom} = loadBundle(root + 'app.js');
  const store = {};
  const parts = path => path.split('/');
  const read = path => parts(path).reduce((v,k) => v && v[k], store) ?? null;
  const write = (path, value) => { const p = parts(path), key = p.pop(); let parent = store; for (const k of p) parent = parent[k] ||= {}; parent[key] = value; };
  w.Network.db = {ref(path) { return {once: async () => ({val:() => read(path)}), set: async value => {write(path,value);}}; }};
  w.Network.auth = {currentUser:{uid:'alice'}};
  Object.assign(w.Network, {active:true,myId:'alice',sessionId:'A'});
  w.Game.state = {playerName:'ADA',saveSlot:0,view:'friends',isGameOver:false};
  write('saves/alice/0',{playerName:'ADA'}); write('saves/bob/0',{playerName:'BEA'});
  const asBob = () => { Object.assign(w.Network,{myId:'bob',sessionId:'B'}); w.Network.auth.currentUser.uid='bob'; w.Game.state = {playerName:'BEA',saveSlot:0,view:'friends'}; };
  const asAlice = () => { Object.assign(w.Network,{myId:'alice',sessionId:'A'}); w.Network.auth.currentUser.uid='alice'; w.Game.state = {playerName:'ADA',saveSlot:0,view:'friends'}; };
  return {w,dom,store,read,write,asBob,asAlice};
}

test('Namen aktivieren, auf anderem Account finden und Anfrage annehmen', async () => {
  const {w,dom,read,write,asBob,asAlice} = setup();
  await w.Social.aktiviereName();
  asBob(); await w.Social.aktiviereName();
  write('players/alice',{name:'ADA',lastSeen:Date.now()});
  write('players/bob',{name:'BEA',lastSeen:Date.now(),lvl:12,sector:{x:3,y:4}});
  asAlice(); await w.Social.sende('BEA');
  assert.equal(read('experimentalFriendIndex/bob/alice'), true);
  asBob(); let list = await w.Social.liste();
  assert.equal(list[0].name,'ADA'); assert.equal(list[0].status,'pending'); assert.equal(list[0].online,true);
  await w.Social.entscheide('alice','accepted');
  asAlice(); list = await w.Social.liste();
  assert.equal(list[0].status,'accepted'); assert.equal(list[0].name,'BEA');
  assert.equal(list[0].lvl,12); assert.equal(list[0].sector.x,3); assert.equal(list[0].sector.y,4);
  write('players/bob',{name:'BOB ZWEI',lastSeen:Date.now(),lvl:2,sector:{x:8,y:9}});
  list = await w.Social.liste();
  assert.equal(list[0].name,'BOB ZWEI'); assert.equal(list[0].lvl,2); assert.equal(list[0].sector.x,8);
  await assert.rejects(w.Social.sende('BEA'), /bereits befreundet/);
  await w.Social.entscheide('bob','removed');
  assert.equal((await w.Social.liste()).length,0);
  dom.window.close();
});

test('Namen validieren, offline und Selbstanfrage verhindern', async () => {
  const {w,dom} = setup();
  assert.throws(() => w.Social.namePruefen('AB.C'), /Name nicht geeignet/);
  await w.Social.aktiviereName();
  await assert.rejects(w.Social.sende('ADA'), /selbst als Freund/);
  await assert.rejects(w.Social.suche('NICHTDA'), /Kein registrierter/);
  w.Network.active = false;
  await assert.rejects(w.Social.liste(), /Online-Spielsitzung/);
  dom.window.close();
});

test('Sitzungswechsel während Namenssuche stoppt den Vorgang', async () => {
  const {w,dom} = setup();
  w.Network.db.ref = () => ({once: async () => {w.Network.sessionId='neu'; return {val:()=> null};}});
  await assert.rejects(w.Social.suche('BEA'), /Sitzung geändert/);
  dom.window.close();
});

test('Pip-Boy-Ansicht zeigt Daten als Text und reagiert auf Anfragen', async () => {
  const {w,dom} = setup();
  w.document.body.innerHTML = readFileSync(root + 'templates/friends.html','utf8');
  w.Social.liste = async () => [{uid:'bob',sender:'bob',status:'pending',name:'<img src=x onerror=alert(1)>',online:true,lvl:7,sector:{x:2,y:3}}];
  let decision;
  w.Social.entscheide = async (_uid, status) => {decision=status;};
  w.UI.renderFriends();
  await new Promise(resolve=>setTimeout(resolve,0));
  const list = w.document.getElementById('friends-list');
  assert.equal(list.querySelector('img'),null);
  assert.match(list.textContent, /FREUNDSCHAFTSANFRAGE/);
  assert.match(list.textContent, /LEVEL 7 · SEKTOR \[2, 3\]/);
  [...list.querySelectorAll('button')].find(b=>b.textContent==='ANNEHMEN').click();
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(decision,'accepted');
  dom.window.close();
});

test('abgebrochene Zustellung wird beim nächsten Aktualisieren repariert', async () => {
  const {w,dom,read,asBob,asAlice} = setup();
  asBob(); await w.Social.aktiviereName(); asAlice();
  const ref = w.Network.db.ref;
  let offline = true;
  w.Network.db.ref = path => {
    const r = ref(path);
    if (path === 'experimentalFriendIndex/bob/alice') {
      const set = r.set;
      r.set = async value => { if (offline) throw new Error('offline'); return set(value); };
    }
    return r;
  };
  await assert.rejects(w.Social.sende('BEA'), /Zustellung offen/);
  assert.equal(read('experimentalFriendIndex/alice/bob'),true);
  assert.equal(read('experimentalFriendIndex/bob/alice'),null);
  offline = false;
  await w.Social.liste();
  assert.equal(read('experimentalFriendIndex/bob/alice'),true);
  dom.window.close();
});

test('Einladungstest senden, empfangen, bestätigen und beenden', async () => {
  const {w,dom,read,write,asBob,asAlice} = setup();
  write('.info/serverTimeOffset',0);
  asBob(); await w.Social.aktiviereName(); asAlice(); await w.Social.sende('BEA');
  asBob(); await w.Social.entscheide('alice','accepted'); asAlice();
  await w.Social.einladungSenden('bob');
  assert.equal(read('experimentalInvitations/alice/bob/status'),'pending');
  await assert.rejects(w.Social.einladungSenden('bob'),/bereits/);
  asBob(); let invitation = await w.Social.einladungLaden('alice');
  assert.equal(invitation.sender,'alice'); assert.equal(invitation.status,'pending');
  await w.Social.einladungEntscheiden('alice','accepted'); asAlice();
  assert.equal((await w.Social.einladungLaden('bob')).status,'accepted');
  await w.Social.einladungEntscheiden('bob','ended');
  assert.equal((await w.Social.einladungLaden('bob')).status,'ended');
  dom.window.close();
});

test('Einladungstest nur in aktiver Sitzung für Freunde und mit Serverzeit', async () => {
  const {w,dom,write} = setup();
  await assert.rejects(w.Social.einladungSenden('bob'),/bestätigte Freunde/);
  write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'alice'});
  await assert.rejects(w.Social.einladungSenden('bob'),/Serverzeit/);
  write('.info/serverTimeOffset',0); await w.Social.einladungSenden('bob');
  write('experimentalInvitations/alice/bob/expiresAt', Date.now()-1);
  await assert.rejects(w.Social.einladungEntscheiden('bob','cancelled'),/abgelaufen/);
  w.Network.active=false; await assert.rejects(w.Social.einladungSenden('bob'),/Online-Spielsitzung/);
  dom.window.close();
});

test('Freundemenü bietet Koop-Trupp ohne alte Beta-Testknöpfe und ermöglicht Beitritt', async () => {
  const {w,dom,write} = setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  w.Social.liste=async()=>[{uid:'bob',sender:'alice',status:'accepted',name:'BEA',online:true}];
  w.CoopSession={findMyTeam:async()=>null,isActive:()=>false,getState:()=>({phase:'idle'})};
  w.UI.renderFriends(); await new Promise(resolve=>setTimeout(resolve,0));
  const list=w.document.getElementById('friends-list');
  assert.ok([...list.querySelectorAll('button')].some(b=>b.textContent==='KOOP STARTEN'));
  assert.equal([...list.querySelectorAll('button')].some(b=>/TEST-EINLADUNG|TRUPPTEST|KARTE ANSEHEN/.test(b.textContent)),false);
  assert.equal(w.document.getElementById('friends-preview'),null);
  assert.equal(w.document.getElementById('friends-team-active'),null);

  let joined;
  w.CoopSession={findMyTeam:async()=>({id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',state:'waiting'}),isActive:()=>false,getState:()=>({phase:'idle'}),joinAsGuest:async t=>{joined=t.id;}};
  w.UI.renderFriends(); await new Promise(resolve=>setTimeout(resolve,0));
  assert.match(list.textContent,/lädt dich ins Koop-Team ein/);
  [...list.querySelectorAll('button')].find(b=>b.textContent==='BEITRETEN').click();
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(joined,'0123456789abcdef0123456789abcdef');
  dom.window.close();
});

test('Freundesansicht aktualisiert Koop-Einladungen automatisch und beendet den Timer', async () => {
  const {w,dom,write} = setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  const entries=[{uid:'bob',sender:'alice',status:'accepted',name:'BEA',online:true}];
  let team = null, tick, stopped = false;
  w.setInterval=(fn,ms)=>{assert.equal(ms,10000); tick=fn; return 123;};
  w.clearInterval=id=>{assert.equal(id,123);stopped=true;};
  w.Social.liste=async()=>entries;
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false,getState:()=>({phase:'idle'})};
  w.UI.renderFriends(); await new Promise(resolve=>setTimeout(resolve,0));
  const list=w.document.getElementById('friends-list');
  const button=[...list.querySelectorAll('button')].find(b=>b.textContent==='KOOP STARTEN');
  assert.ok(button); button.focus(); await tick();
  assert.equal(w.document.activeElement,button,'unveränderte Ansicht darf Fokus nicht verlieren');
  team={id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',state:'waiting'};
  await tick(); assert.match(list.textContent,/lädt dich ins Koop-Team ein/);
  assert.equal(w.document.activeElement,w.document.getElementById('friends-name'));
  team=null;
  await tick(); assert.ok([...list.querySelectorAll('button')].some(b=>b.textContent==='KOOP STARTEN'));
  w.UI.stopFriendsRefresh(); assert.equal(stopped,true);
  dom.window.close();
});

test('Verspätete Aktualisierung nach Verlassen der Ansicht verändert keine Oberfläche', async () => {
  const {w,dom,write}=setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  let tick, resolvePoll; w.setInterval=fn=>{tick=fn;return 8;}; w.clearInterval=()=>{};
  let n=0; w.Social.liste=async()=>{n++; if(n===1)return []; return new Promise(r=>{resolvePoll=r;});};
  w.UI.renderFriends(); await new Promise(resolve=>setTimeout(resolve,0));
  const list=w.document.getElementById('friends-list'); const pending=tick();
  w.UI.stopFriendsRefresh(); w.Game.state.view='map';
  resolvePoll([{uid:'bob',sender:'bob',status:'pending',name:'BEA'}]); await pending;
  assert.equal(list.children.length,0); dom.window.close();
});

test('Koop-Einladungen erscheinen im Spiel als Menühinweis und verschwinden nach Abbruch oder Start', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML='<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><span id="friend-notice-menu" hidden></span>';
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true);
  write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'alice'});
  let team = {id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',hostName:'BEA',state:'waiting'};
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false};
  let tick, cleared=false;
  w.setInterval=(f,ms)=>{assert.equal(ms,10000);tick=f;return 17;}; w.clearInterval=id=>{assert.equal(id,17);cleared=true;};
  w.UI.startSocialNotice(); await new Promise(resolve=>setTimeout(resolve,0));
  const notice=w.document.getElementById('friend-notice');
  assert.equal(notice.hidden,false);
  assert.match(w.document.getElementById('btn-menu-toggle').getAttribute('aria-label'),/1 Koop-Einladung/);
  assert.match(w.document.getElementById('friend-notice-menu').textContent,/KOOP-EINLADUNG/);
  team = {...team, state:'active'}; await tick(); assert.equal(notice.hidden,true);
  team = null; await tick(); assert.equal(notice.hidden,true);
  w.UI.stopSocialNotice(); assert.equal(cleared,true); assert.equal(notice.hidden,true);
  dom.window.close();
});

test('Keine Anzeige bei Offline, fremder Sitzung oder verspäteter Antwort nach Logout', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML='<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><span id="friend-notice-menu" hidden></span>';
  w.Game.state.view='map'; write('.info/connected',false); write('.info/serverTimeOffset',0);
  let tick; w.setInterval=f=>{tick=f;return 1;}; w.clearInterval=()=>{};
  w.UI.startSocialNotice(); await new Promise(resolve=>setTimeout(resolve,0));
  const notice=w.document.getElementById('friend-notice'); assert.equal(notice.hidden,true);
  write('.info/connected',true); let resolveList;
  w.Social.liste=()=>new Promise(r=>{resolveList=r;});
  const pending=tick(); await new Promise(resolve=>setTimeout(resolve,0));
  w.UI.stopSocialNotice(); w.Network.myId='bob';
  resolveList([{uid:'bob',status:'accepted'}]); await pending;
  assert.equal(notice.hidden,true); assert.equal(w.document.getElementById('btn-menu-toggle').getAttribute('aria-label'),'Menü öffnen');
  dom.window.close();
});

test('Kartenvorschau teilt nur sichtbare Felder und verändert den Gastspielstand nicht', async () => {
  const {w,dom,write,asBob,asAlice} = setup(); write('.info/serverTimeOffset',0);
  asBob(); await w.Social.aktiviereName(); asAlice(); await w.Social.sende('BEA');
  asBob(); await w.Social.entscheide('alice','accepted'); asAlice(); await w.Social.einladungSenden('bob');
  asBob(); await w.Social.einladungEntscheiden('alice','accepted'); asAlice();
  w.Game.state.currentMap=Array.from({length:50},()=>Array(50).fill('.'));
  w.Game.state.player={x:25,y:25}; w.Game.state.sector={x:4,y:4}; w.Game.checkLineOfSight=(_px,_py,x)=>x<=25;
  const invitation=await w.Social.einladungLaden('bob');
  assert.equal(await w.Social.vorschauSenden('bob',invitation,Date.now()),true);
  asBob(); const before=JSON.stringify(w.Game.state), preview=await w.Social.vorschauLaden('alice');
  assert.equal(preview.map[25*50+25],'.'); assert.equal(preview.map[25*50+26],' '); assert.equal(preview.map[0],' ');
  assert.equal(JSON.stringify(w.Game.state),before);
  await w.Social.einladungEntscheiden('alice','ended');
  await assert.rejects(w.Social.vorschauLaden('alice'),/Keine bestätigte/);
  dom.window.close();
});

test('Freundemenü enthält keine Beta-Vorschau mehr und belässt Gastwelt bis Beitritt unverändert', async () => {
  const {w,dom,write}=setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  w.Game.state.view='friends';
  w.Social.liste=async()=>[{uid:'bob',sender:'bob',status:'accepted',name:'BEA',online:true}];
  w.CoopSession={findMyTeam:async()=>({id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',state:'waiting'}),isActive:()=>false,getState:()=>({phase:'idle'})};
  const before=JSON.stringify(w.Game.state); w.UI.renderFriends(); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('friends-preview'),null);
  assert.equal([...w.document.querySelectorAll('#friends-list button')].some(b=>b.textContent==='KARTE ANSEHEN'),false);
  assert.equal(JSON.stringify(w.Game.state),before);
  dom.window.close();
});

test('Truppreservierung benötigt beide Seiten und lässt sich getrennt lösen', async () => {
  const {w,dom,write,asBob,asAlice}=setup(); write('.info/serverTimeOffset',0);
  asBob(); await w.Social.aktiviereName(); asAlice(); await w.Social.sende('BEA');
  asBob(); await w.Social.entscheide('alice','accepted'); asAlice(); await w.Social.einladungSenden('bob');
  asBob(); await w.Social.einladungEntscheiden('alice','accepted'); asAlice();
  let invite=await w.Social.einladungLaden('bob');
  assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'available');
  await w.Social.truppReservieren('bob'); assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'waiting');
  asBob(); await w.Social.truppReservieren('alice');
  assert.equal((await w.Social.truppStatus('alice',invite,Date.now())).status,'ready');
  asAlice(); assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'ready');
  asBob(); await w.Social.truppVerlassen(); asAlice();
  assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'waiting');
  await w.Social.truppVerlassen(); assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'available');
  dom.window.close();
});

test('Sitzungswechsel und andere laufende Reservierungen werden nicht als Trupp angezeigt', async () => {
  const {w,dom,write}=setup(); write('.info/serverTimeOffset',0);
  const end=Date.now()+60000, invite={sender:'alice',status:'accepted',expiresAt:end};
  write('experimentalTeamLeases/alice',{peer:'bob',state:'held',until:end,session:'alt'});
  assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'old');
  write('experimentalTeamLeases/alice',{peer:'carol',state:'held',until:end,session:'A'});
  assert.equal((await w.Social.truppStatus('bob',invite,Date.now())).status,'own-busy');
  dom.window.close();
});

test('Freundemenü startet und beendet echten Koop-Trupp ohne alte Testreservierung', async () => {
  const {w,dom,write}=setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  w.Social.liste=async()=>[{uid:'bob',sender:'alice',status:'accepted',name:'BEA',online:true}];
  let activeTeam = null, left = false;
  w.CoopSession={
    findMyTeam:async()=>activeTeam,
    isActive:()=>!!activeTeam,
    getState:()=>({phase:activeTeam?'waiting-guest':'idle'}),
    startAsHost:async()=>{activeTeam={id:'0123456789abcdef0123456789abcdef',host:'alice',guest:'bob',state:'waiting'};},
    leave:async()=>{activeTeam=null;left=true;},
  };
  w.UI.renderFriends(); await new Promise(r=>setTimeout(r,0));
  const list=w.document.getElementById('friends-list');
  [...list.querySelectorAll('button')].find(b=>b.textContent==='KOOP STARTEN').click();
  await new Promise(r=>setTimeout(r,0));
  assert.match(list.textContent,/KOOP-EINLADUNG: Warte auf BEA/);
  [...list.querySelectorAll('button')].find(b=>b.textContent==='KOOP ABBRECHEN').click();
  await new Promise(r=>setTimeout(r,0));
  assert.equal(left,true);
  assert.ok([...list.querySelectorAll('button')].some(b=>b.textContent==='KOOP STARTEN'));
  dom.window.close();
});

test('Reservierung bleibt auch nach Einladungsende löschbar und Logout gibt bekannte Reservierung frei', async () => {
  const {w,dom,read,write}=setup();
  write('experimentalTeamLeases/alice',{peer:'bob',state:'held',until:Date.now()+60000,session:'A'});
  await w.Social.truppVerlassen('carol'); assert.equal(read('experimentalTeamLeases/alice/state'),'held');
  await w.Social.truppVerlassen('bob'); assert.equal(read('experimentalTeamLeases/alice/state'),'released');
  const until=Date.now()+60000;
  write('experimentalTeamLeases/alice',{peer:'bob',state:'held',until,session:'A'});
  w.Social._teamReservation={uid:'alice',session:'A',peer:'bob',until};
  await w.Social.truppBeimLogoutFreigeben();
  assert.equal(read('experimentalTeamLeases/alice/state'),'released'); assert.equal(w.Social._teamReservation,null);
  dom.window.close();
});

test('Automatische Registrierung folgt bestätigtem Save und registriert Charakterwechsel', async () => {
  const {w,dom,read,write} = setup();
  await w.Network.saveToSlot(0,w.Game.state);
  await new Promise(resolve=>setTimeout(resolve,10));
  assert.equal(read('experimentalSocialNames/ADA/uid'),'alice');
  w.Game.state = {playerName:'CORA',saveSlot:1,view:'friends',isGameOver:false};
  write('saves/alice/1',{playerName:'CORA'});
  await w.Network.saveToSlot(1,w.Game.state);
  await new Promise(resolve=>setTimeout(resolve,10));
  assert.equal(read('experimentalSocialNames/CORA/uid'),'alice');
  dom.window.close();
});

test('Fehlgeschlagener Save und Charakterwechsel vor Bestätigung registrieren nicht', async () => {
  const {w,dom,read} = setup(); const original=w.Network.db.ref;
  let resolveSave, rejectSave;
  w.Network.db.ref = path => path === 'saves/alice/0' ? {set:()=>new Promise((resolve,reject)=>{resolveSave=resolve;rejectSave=reject;})} : original(path);
  const save=w.Network.saveToSlot(0,w.Game.state); rejectSave(new Error('offline')); await assert.rejects(save);
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(read('experimentalSocialNames/ADA/uid'),null);
  const second=w.Network.saveToSlot(0,w.Game.state);
  w.Game.state = {playerName:'CORA',saveSlot:1,view:'friends',isGameOver:false}; resolveSave(); await second;
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(read('experimentalSocialNames/ADA/uid'),null);
  dom.window.close();
});

test('Registrierung bricht bei geändertem Charakter während des Lesens ab', async () => {
  const {w,dom,read} = setup(); const original=w.Network.db.ref; let resolve;
  w.Network.db.ref = path => path === 'saves/alice/0' ? {once:()=>new Promise(r=>{resolve=r;})} : original(path);
  const p=w.Social.automatischRegistrieren();
  w.Game.state.playerName='CORA'; resolve({val:()=>({playerName:'ADA'})});
  await assert.rejects(p,/Charakter geändert/);
  assert.equal(read('experimentalSocialNames/ADA/uid'),null);
  dom.window.close();
});

test('Abgelehnte automatische Registrierung kann später erneut versucht werden', async () => {
  const {w,dom,read} = setup(); const original=w.Network.db.ref; let attempts=0;
  w.Network.db.ref = path => path === 'experimentalSocialNames/ADA'
    ? {set:async value=>{if (++attempts === 1) throw new Error('permission denied'); await original(path).set(value);}}
    : original(path);
  await assert.rejects(w.Social.automatischRegistrieren(),/permission denied/);
  assert.equal(read('experimentalSocialNames/ADA/uid'),null);
  await w.Social.automatischRegistrieren();
  assert.equal(read('experimentalSocialNames/ADA/uid'),'alice');
  await w.Social.automatischRegistrieren(); assert.equal(attempts,2);
  dom.window.close();
});

test('Alle gespeicherten Charaktere finden denselben Account auch ohne Presence', async () => {
  const {w,dom,read,write,asBob,asAlice} = setup();
  write('saves/bob/1',{playerName:'CORA'});
  asBob();
  assert.equal((await w.Social.registriereGespeicherteCharaktere({0:{playerName:'BEA'},1:{playerName:'CORA'},2:{_deleted:true}})).length,0);
  asAlice();
  assert.equal(await w.Social.suche('BEA'),'bob');
  assert.equal(await w.Social.suche('CORA'),'bob');
  await w.Social.sende('CORA');
  assert.equal(read('experimentalFriendIndex/bob/alice'),true);
  asBob(); await w.Social.entscheide('alice','accepted');
  asAlice(); await assert.rejects(w.Social.sende('BEA'),/bereits befreundet/);
  const list=await w.Social.liste(); assert.equal(list.length,1); assert.equal(list[0].online,false);
  dom.window.close();
});

test('Migration überspringt ungültige Slots und verarbeitet nach einem Konflikt weitere Namen', async () => {
  const {w,dom,read} = setup(); const original=w.Network.db.ref;
  w.Network.db.ref = path => path === 'experimentalSocialNames/BEA' ? {set:async()=>{throw new Error('permission denied');}} : original(path);
  const errors=await w.Social.registriereGespeicherteCharaktere({0:{playerName:'BEA'},1:{playerName:'CORA'},2:{playerName:'AB.C'},3:{_deleted:true}});
  assert.equal(errors.length,2); assert.equal(read('experimentalSocialNames/BEA/uid'),null);
  assert.equal(read('experimentalSocialNames/CORA/uid'),'alice');
  dom.window.close();
});

test('Migration beendet weitere Registrierung nach Sitzungswechsel', async () => {
  const {w,dom,read} = setup(); const original=w.Network.db.ref; let finish;
  w.Network.db.ref = path => path === 'experimentalSocialNames/ADA' ? {set:()=>new Promise(r=>{finish=r;})} : original(path);
  const p=w.Social.registriereGespeicherteCharaktere({0:{playerName:'ADA'},1:{playerName:'CORA'}});
  w.Network.sessionId='NEU'; finish(); await assert.rejects(p,/Sitzung geändert/);
  assert.equal(read('experimentalSocialNames/CORA/uid'),null);
  dom.window.close();
});

test('Bestätigter Save versucht die Anmeldung nach einem noch laufenden fehlgeschlagenen Versuch erneut', async () => {
  const {w,dom,read} = setup(); const original=w.Network.db.ref; let failFirst, attempts=0;
  w.Network.db.ref = path => path === 'experimentalSocialNames/ADA' ? {set(value) {
    if (++attempts === 1) return new Promise((_,reject)=>{failFirst=reject;});
    return original(path).set(value);
  }} : original(path);
  const first=w.Social.automatischRegistrieren();
  await new Promise(resolve=>setTimeout(resolve,0));
  const second=w.Social.automatischRegistrieren();
  failFirst(new Error('noch nicht gespeichert'));
  await assert.rejects(first,/noch nicht gespeichert/); await second;
  assert.equal(attempts,2); assert.equal(read('experimentalSocialNames/ADA/uid'),'alice');
  dom.window.close();
});

test('Freundschaftsanfragen melden sich im Spiel, Popup schließt per Countdown und Badge bleibt aktiv', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML=`<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><span id="friend-notice-menu" hidden></span>
    <aside id="social-popup" hidden><p id="social-popup-text"></p><div id="social-popup-countdown" hidden></div><button id="social-popup-open">FREUNDE</button></aside>`;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  let tick, countdownTick;
  const origSetTimeout = w.setTimeout.bind(w);
  w.setTimeout = (f, ms, ...args) => { if (ms === 1000) { countdownTick = f; return 999; } return origSetTimeout(f, ms, ...args); };
  w.clearTimeout = () => {};
  w.setInterval = f => { tick = f; return 1; };
  w.clearInterval = () => {};
  w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  const popup=w.document.getElementById('social-popup'), badge=w.document.getElementById('friend-notice');
  const countdownEl=w.document.getElementById('social-popup-countdown');
  assert.equal(badge.hidden,false); assert.equal(popup.hidden,false);
  assert.equal(countdownEl.hidden,false);
  assert.match(countdownEl.textContent,/Schließt in 12s/);
  assert.match(w.document.getElementById('social-popup-text').textContent,/Freundschaftsanfrage/);
  for (let i=0; i<12; i++) countdownTick();
  await tick(); assert.equal(popup.hidden,true); assert.equal(badge.hidden,false);
  write('experimentalFriendIndex/alice/carol',true); write('experimentalFriendPairs/alice/carol',{status:'pending',sender:'carol'});
  await tick(); assert.equal(popup.hidden,false); assert.match(w.document.getElementById('social-popup-text').textContent,/2 Freundschaftsanfragen/);
  w.Game.state.view='combat'; await tick(); assert.equal(popup.hidden,true);
  w.Game.state.view='map'; await tick(); assert.equal(popup.hidden,false);
  let opened; w.UI.switchView=async v=>{opened=v;}; w.document.getElementById('social-popup-open').click(); assert.equal(opened,'friends');
  w.UI.stopSocialNotice(); assert.equal(popup.hidden,true); dom.window.close();
});

test('Fehlende Serverzeit unterdrückt Freundschaftsanfragen nicht', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML='<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><span id="friend-notice-menu" hidden></span>';
  w.Game.state.view='map'; write('.info/connected',true);
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  w.setInterval=()=>1; w.clearInterval=()=>{}; w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('friend-notice').hidden,false);
  assert.match(w.document.getElementById('friend-notice-menu').textContent,/FREUNDSCHAFTSANFRAGE/);
  w.UI.stopSocialNotice(); dom.window.close();
});

test('Freundeansicht registriert automatisch, meldet Fehler und versucht später erneut', async () => {
  const {w,dom,write}=setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  let tick, calls=0, now=10000;
  w.Date.now=()=>now; w.setInterval=f=>{tick=f;return 123;}; w.clearInterval=()=>{};
  w.Social.registriereAlleCharaktere=async()=>{if(++calls===1) throw new Error('conflict');};
  w.UI.renderFriends(); await new Promise(r=>setTimeout(r,0));
  const error=w.document.getElementById('friends-registration-error');
  assert.equal(error.hidden,false); assert.match(error.textContent,/automatisch/);
  assert.equal(w.document.getElementById('friends-register'),null);
  assert.equal(w.document.getElementById('friends-refresh'),null);
  now+=31000; await tick(); await new Promise(r=>setTimeout(r,0));
  assert.equal(calls,2); assert.equal(error.hidden,true);
  w.UI.stopFriendsRefresh(); dom.window.close();
});

test('Koop-Einladung erscheint als nicht-blockierendes Popup ohne automatischen Beitritt', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML=`<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><span id="friend-notice-menu" hidden></span>
    <aside id="social-popup" hidden><p id="social-popup-text"></p><div id="social-popup-countdown" hidden></div><button id="social-popup-open">FREUNDE</button></aside>`;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true);
  write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'alice'});
  let team={id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',hostName:'BEA',state:'waiting'};
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false};
  let tick; w.setInterval=(f,ms)=>{if(ms!==1000) tick=f;return 1;}; w.clearInterval=()=>{};
  const before=JSON.stringify(w.Game.state);
  w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('social-popup').hidden,false);
  assert.match(w.document.getElementById('social-popup-text').textContent,/Koop-Einladung von BEA/);
  assert.equal(JSON.stringify(w.Game.state),before);
  team=null; await tick();
  assert.equal(w.document.getElementById('social-popup').hidden,true);
  w.UI.stopSocialNotice(); dom.window.close();
});

const popupMarkup = `<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><span id="friend-notice-menu" hidden></span>
  <aside id="social-popup" hidden><strong id="social-popup-title"></strong><p id="social-popup-text"></p><p id="social-popup-error" hidden></p>
  <div id="social-popup-countdown" hidden></div>
  <button id="social-popup-reject" hidden>ABLEHNEN</button>
  <button id="social-popup-accept" hidden>ANNEHMEN</button><button id="social-popup-coop-reject" hidden>ABLEHNEN</button>
  <button id="social-popup-coop-join" hidden>BEITRETEN</button><button id="social-popup-bug" hidden>🐞 BUG SENDEN</button>
  <button id="social-popup-open" hidden>FREUNDE</button></aside>`;

test('Freundschaftsanfrage direkt im Popup annehmen', async () => {
  const {w,dom,write,read}=setup(); w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('players/bob',{name:'BEA',lastSeen:Date.now()});
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  w.setInterval=()=>1; w.clearInterval=()=>{}; w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  assert.match(w.document.getElementById('social-popup-text').textContent,/BEA/);
  const button=w.document.getElementById('social-popup-accept'); assert.equal(button.hidden,false);
  button.click(); await new Promise(r=>setTimeout(r,0));
  assert.equal(read('experimentalFriendPairs/alice/bob/status'),'accepted');
  assert.equal(w.document.getElementById('social-popup').hidden,true);
  w.UI.stopSocialNotice(); dom.window.close();
});

test('Koop-Einladung im Popup blendet Freundschafts-Buttons aus und zeigt nur Koop-Buttons', async () => {
  const {w,dom,write}=setup(); w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'alice'});
  w.CoopSession={findMyTeam:async()=>({id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',hostName:'BEA',state:'waiting'}),isActive:()=>false};
  w.setInterval=()=>1; w.clearInterval=()=>{}; w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('social-popup-accept').hidden,true);
  assert.equal(w.document.getElementById('social-popup-reject').hidden,true);
  assert.equal(w.document.getElementById('social-popup-open').hidden,true);
  assert.equal(w.document.getElementById('social-popup-coop-join').hidden,false);
  assert.equal(w.document.getElementById('social-popup-coop-reject').hidden,false);
  assert.match(w.document.getElementById('social-popup-text').textContent,/Koop-Einladung von BEA/);
  w.UI.stopSocialNotice(); dom.window.close();
});

test('Mehrere Anfragen müssen im Freundemenü einzeln beantwortet werden', async () => {
  const {w,dom,write}=setup(); w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  for(const id of ['bob','carol']) {write(`experimentalFriendIndex/alice/${id}`,true);write(`experimentalFriendPairs/alice/${id}`,{status:'pending',sender:id});}
  w.setInterval=()=>1; w.clearInterval=()=>{}; w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('social-popup-accept').hidden,true);
  assert.equal(w.document.getElementById('social-popup-reject').hidden,true);
  assert.equal(w.document.getElementById('social-popup-open').hidden,false);
  w.UI.stopSocialNotice(); dom.window.close();
});

test('Freundschaftsanfrage + Koop-Einladung bleiben im Popup strikt getrennt (erst Koop, nach Countdown Freundschaft)', async () => {
  const {w,dom,write}=setup(); w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('players/bob',{name:'BEA',lastSeen:Date.now()});
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  w.CoopSession={findMyTeam:async()=>({id:'0123456789abcdef0123456789abcdef',host:'carol',guest:'alice',hostName:'CORA',state:'waiting'}),isActive:()=>false};
  let tick, countdownTick;
  const origSetTimeout = w.setTimeout.bind(w);
  w.setTimeout = (f, ms, ...args) => { if (ms === 1000) { countdownTick = f; return 999; } return origSetTimeout(f, ms, ...args); };
  w.clearTimeout = () => {};
  w.setInterval = f => { tick = f; return 1; };
  w.clearInterval = () => {};
  const before=JSON.stringify(w.Game.state);
  w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  const popup=w.document.getElementById('social-popup');
  assert.equal(popup.classList.contains('social-popup--coop'),true);
  assert.equal(popup.classList.contains('social-popup--friend'),false);
  assert.equal(w.document.getElementById('social-popup-accept').hidden,true);
  assert.equal(w.document.getElementById('social-popup-reject').hidden,true);
  assert.equal(w.document.getElementById('social-popup-open').hidden,true);
  assert.equal(w.document.getElementById('social-popup-coop-join').hidden,false);
  assert.equal(w.document.getElementById('social-popup-coop-reject').hidden,false);
  assert.match(w.document.getElementById('social-popup-text').textContent,/Koop-Einladung von CORA/);
  assert.equal(JSON.stringify(w.Game.state),before);

  for (let i=0; i<12; i++) countdownTick();
  await tick();
  assert.equal(popup.hidden,false);
  assert.equal(popup.classList.contains('social-popup--friend'),true);
  assert.equal(popup.classList.contains('social-popup--coop'),false);
  assert.equal(w.document.getElementById('social-popup-coop-join').hidden,true);
  assert.equal(w.document.getElementById('social-popup-coop-reject').hidden,true);
  assert.equal(w.document.getElementById('social-popup-accept').hidden,false);
  assert.equal(w.document.getElementById('social-popup-reject').hidden,false);
  assert.match(w.document.getElementById('social-popup-text').textContent,/Freundschaftsanfrage.*BEA/);
  w.UI.stopSocialNotice(); dom.window.close();
});

test('Eine verspätete Antwort nach Logout öffnet keine Meldung', async () => {
  const {w,dom,write}=setup(); w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  let fail; w.Social.entscheide=()=>new Promise((_,reject)=>{fail=reject;});
  w.setInterval=()=>1; w.clearInterval=()=>{}; w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  w.document.getElementById('social-popup-accept').click(); w.UI.stopSocialNotice();
  fail(new Error('offline')); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('social-popup').hidden,true);
  assert.equal(w.document.getElementById('social-popup-error').hidden,true);
  dom.window.close();
});

test('Automatische Wiederholung registriert auch andere Slots nach vorübergehendem Fehler', async () => {
  const {w,dom,write,read}=setup(); write('.info/connected',true); write('saves/alice/1',{playerName:'CORA'});
  const original=w.Network.db.ref; let blocked=true, attempts=0;
  w.Network.db.ref=path => path==='experimentalSocialNames/CORA' ? {set:async value=>{
    attempts++; if(blocked) throw new Error('offline'); return original(path).set(value);
  }} : original(path);
  await assert.rejects(w.Social.registriereAlleCharaktere(),/Mindestens ein Charakter/);
  assert.equal(read('experimentalSocialNames/CORA/uid'),null);
  blocked=false; await w.Social.registriereAlleCharaktere();
  assert.equal(read('experimentalSocialNames/CORA/uid'),'alice');
  assert.equal(read('experimentalSocialNames/ADA/uid'),'alice'); assert.equal(attempts,2);
  dom.window.close();
});

test('Wiederholung bricht bei Offline oder Sitzungswechsel vor dem Einlesen ab', async () => {
  const {w,dom,write,read}=setup(); write('.info/connected',false);
  await assert.rejects(w.Social.registriereAlleCharaktere(),/Online-Verbindung/);
  assert.equal(read('experimentalSocialNames/ADA/uid'),null);
  write('.info/connected',true); const original=w.Network.db.ref; let finish;
  w.Network.db.ref=path=>path==='saves/alice' ? {once:()=>new Promise(resolve=>{finish=resolve;})} : original(path);
  const pending=w.Social.registriereAlleCharaktere(); await new Promise(resolve=>setTimeout(resolve,0));
  w.Network.sessionId='NEU'; finish({val:()=>({0:{playerName:'ADA'}})});
  await assert.rejects(pending,/Sitzung geändert/);
  assert.equal(read('experimentalSocialNames/ADA/uid'),null);
  dom.window.close();
});

test('Normalisierter Suchindex funktioniert erst nach geprüfter Freigabe', async () => {
  const {w,dom,write,read,asBob,asAlice}=setup();
  write('experimentalSocialCasePhase','building'); asBob(); await w.Social.aktiviereName();
  assert.equal(read('experimentalFoldedNames/BEA/bob/0'),'BEA');
  // Kanonische Schreibweisen (klein/GROSS/Titel) finden BEA auch schon vor ready;
  // beliebige Mischschreibweisen eines gemischt benannten Charakters erst ab ready.
  write('saves/carol/0',{playerName:'CoRa'});
  Object.assign(w.Network,{myId:'carol',sessionId:'C'}); w.Network.auth.currentUser.uid='carol';
  w.Game.state={playerName:'CoRa',saveSlot:0,view:'friends',isGameOver:false};
  await w.Social.aktiviereName();
  assert.equal(read('experimentalFoldedNames/CORA/carol/0'),'CoRa');
  asAlice();
  assert.equal(await w.Social.suche('bea'),'bob');
  assert.equal(await w.Social.suche('Bea'),'bob');
  assert.equal(await w.Social.suche('bEa'),'bob');
  await assert.rejects(w.Social.suche('cora'),/Kein registrierter/);
  write('experimentalSocialCasePhase','ready');
  assert.equal(await w.Social.suche('bea'),'bob');
  assert.equal(await w.Social.suche('bEa'),'bob');
  assert.equal(await w.Social.suche('cora'),'carol');
  await w.Social.sende('bEa'); assert.equal(read('experimentalFriendPairs/alice/bob/status'),'pending');
  dom.window.close();
});

test('Normalisierte Suche stoppt bei Kollisionen und veralteten Ansprüchen', async () => {
  const {w,dom,write}=setup(); write('experimentalSocialCasePhase','ready');
  write('experimentalFoldedNames/BEA/bob/0','BEA'); write('experimentalSocialNameBindings/bob/0','BEA');
  write('experimentalFoldedNames/BEA/carol/1','Bea'); write('experimentalSocialNameBindings/carol/1','Bea');
  await assert.rejects(w.Social.suche('bEa'),/mehrdeutig/);
  write('experimentalSocialNameBindings/carol/1','CORA');
  await assert.rejects(w.Social.suche('bEa'),/veraltet|widersprüchlich/);
  write('experimentalFoldedNames/BEA/carol/1','CORA');
  await assert.rejects(w.Social.suche('bea'),/ungültige/);
  dom.window.close();
});

test('Bei noch nicht veröffentlichten Regeln bleibt die alte Suche verfügbar und case-tolerant', async () => {
  const {w,dom,write,asBob,asAlice}=setup(); const ref=w.Network.db.ref;
  w.Network.db.ref = path => path==='experimentalSocialCasePhase'
    ? {once:async()=>{const e=new Error('denied'); e.code='PERMISSION_DENIED'; throw e;}} : ref(path);
  asBob(); await w.Social.aktiviereName(); asAlice();
  assert.equal(await w.Social.suche('BEA'),'bob');
  assert.equal(await w.Social.suche('bea'),'bob');
  assert.equal(await w.Social.suche('Bea'),'bob');
  write('saves/carol/0',{playerName:'bea'});
  write('experimentalSocialNames/bea',{uid:'carol',slot:'0',session:'C'});
  await assert.rejects(w.Social.suche('bea'),/mehrdeutig/);
  write('experimentalSocialNames/bea',null);
  write('saves/carol/0',{playerName:'CoRa'});
  write('experimentalSocialNames/CoRa',{uid:'carol',slot:'0',session:'C'});
  await assert.rejects(w.Social.suche('cora'),/Kein registrierter/);
  dom.window.close();
});

test('Freunde-Tab: Manueller Refresh, Spielanzeige und Ausblenden von Offline-Freunden', async () => {
  const {w,dom,write}=setup(); write('.info/serverTimeOffset',0);
  w.document.body.innerHTML=readFileSync(root+'templates/friends.html','utf8');
  let entries=[
    {uid:'bob',sender:'alice',status:'accepted',name:'BEA',online:true,lvl:5,sector:{x:2,y:3},game:'Pip-Boy 3003',activity:'Ödland'},
    {uid:'carol',sender:'alice',status:'accepted',name:'CORA',online:false,lvl:9},
    {uid:'dan',sender:'dan',status:'pending',name:'DAN',online:false},
  ];
  let heartbeats=0; w.Network.sendHeartbeat=async()=>{heartbeats++;};
  w.Social.liste=async()=>entries;
  w.CoopSession={findMyTeam:async()=>null,isActive:()=>false,getState:()=>({phase:'idle'})};
  w.UI.renderFriends(); await new Promise(r=>setTimeout(r,0));
  const list=w.document.getElementById('friends-list');
  const summary=w.document.getElementById('friends-online-summary');
  assert.match(list.textContent,/BEA/);
  assert.match(list.textContent,/SPIEL: Pip-Boy 3003 · Ödland/);
  assert.doesNotMatch(list.textContent,/CORA/);
  assert.match(list.textContent,/DAN/);
  assert.match(summary.textContent,/1 ONLINE · 1 OFFLINE AUSGEBLENDET/);

  entries=[
    {uid:'bob',sender:'alice',status:'accepted',name:'BEA',online:true,lvl:5,sector:{x:2,y:3},game:'Pip-Boy 3003',activity:'Im Kampf'},
    {uid:'carol',sender:'alice',status:'accepted',name:'CORA',online:true,lvl:9,game:'Pip-Boy 3003',activity:'In der Stadt'},
  ];
  w.document.getElementById('friends-manual-refresh').click();
  await new Promise(r=>setTimeout(r,20));
  assert.ok(heartbeats>=1);
  assert.match(list.textContent,/CORA/);
  assert.match(list.textContent,/SPIEL: Pip-Boy 3003 · In der Stadt/);
  assert.match(summary.textContent,/2 ONLINE/);
  w.UI.stopFriendsRefresh();
  dom.window.close();
});

test('Koop-Einladung zeigt Popup auch im Freunde-Tab, lässt Menü- & Freunde-Button leuchten und bietet Direktbeitritt', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML=`<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><button id="btn-friends">FREUNDE <span id="friend-notice-menu" hidden></span></button>
    <aside id="social-popup" hidden><p id="social-popup-text"></p><p id="social-popup-error" hidden></p>
    <button id="social-popup-close">SPÄTER</button><button id="social-popup-reject" hidden>ABLEHNEN</button>
    <button id="social-popup-accept" hidden>ANNEHMEN</button><button id="social-popup-coop-join" hidden>BEITRETEN</button>
    <button id="social-popup-open">FREUNDE ÖFFNEN</button></aside>`;
  w.Game.state.view='friends'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  w.Social.liste=async()=>[];
  let joinedId=null;
  const team={id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',hostName:'BEA',state:'waiting'};
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false,joinAsGuest:async t=>{joinedId=t.id;}};
  w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,20));
  assert.equal(w.document.getElementById('social-popup').hidden,false);
  assert.equal(w.document.getElementById('btn-menu-toggle').classList.contains('social-alert-glow'),true);
  assert.equal(w.document.getElementById('btn-friends').classList.contains('social-alert-glow'),true);
  assert.equal(w.document.getElementById('social-popup-accept').hidden,true);
  assert.equal(w.document.getElementById('social-popup-coop-join').hidden,false);
  w.document.getElementById('social-popup-coop-join').click();
  await new Promise(r=>setTimeout(r,20));
  assert.equal(joinedId,team.id);
  w.UI.stopSocialNotice();
  assert.equal(w.document.getElementById('btn-menu-toggle').classList.contains('social-alert-glow'),false);
  assert.equal(w.document.getElementById('btn-friends').classList.contains('social-alert-glow'),false);
  dom.window.close();
});

test('Koop-Einladung wird auch bei Fehler in Social.liste() erkannt, reagiert auf ersten nicht-leeren Snapshot und zeigt Toast', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML=`<button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button><button id="btn-friends">FREUNDE <span id="friend-notice-menu" hidden></span></button>
    <aside id="social-popup" hidden><p id="social-popup-text"></p><p id="social-popup-error" hidden></p>
    <button id="social-popup-close">SPÄTER</button><button id="social-popup-reject" hidden>ABLEHNEN</button>
    <button id="social-popup-accept" hidden>ANNEHMEN</button><button id="social-popup-coop-join" hidden>BEITRETEN</button>
    <button id="social-popup-open">FREUNDE ÖFFNEN</button></aside>`;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  const team={id:'fedcba9876543210fedcba9876543210',host:'bob',guest:'alice',hostName:'BEA',state:'waiting'};
  write(`coopDirect/invites/alice/${team.id}`,{id:team.id,host:'bob',hostName:'BEA',guest:'alice',state:'waiting'});
  w.Social.liste=async()=>{throw new Error('Freunde vorübergehend nicht erreichbar');};
  const toasts=[];
  w.UI.toast=(msg,cls)=>toasts.push({msg,cls});
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false};
  w.UI.startSocialNotice();
  await new Promise(r=>setTimeout(r,100));
  assert.equal(w.document.getElementById('social-popup').hidden,false);
  assert.match(w.document.getElementById('social-popup-text').textContent,/Koop-Einladung von BEA/);
  assert.equal(toasts.length,1);
  assert.match(toasts[0].msg,/Koop-Einladung von BEA/);
  w.UI.stopSocialNotice();
  dom.window.close();
});

test('UI.toast existiert standardmäßig; neue Freundschaftsanfrage triggert Toast, Popup, Leuchten und Live-Erkennung via on(.info/connected)', async () => {
  const {w,dom,write}=setup();
  assert.equal(typeof w.UI.toast, 'function');
  w.document.body.innerHTML=`<div id="game-toast-container"></div>
    <button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button>
    <button id="btn-friends">FREUNDE <span id="friend-notice-menu" hidden></span></button>
    <aside id="social-popup" hidden><p id="social-popup-text"></p><p id="social-popup-error" hidden></p>
    <button id="social-popup-close">SPÄTER</button><button id="social-popup-reject" hidden>ABLEHNEN</button>
    <button id="social-popup-accept" hidden>ANNEHMEN</button><button id="social-popup-coop-join" hidden>BEITRETEN</button>
    <button id="social-popup-open">FREUNDE ÖFFNEN</button></aside>`;
  w.Game.state.view='friends';
  write('.info/serverTimeOffset',0);
  write('players/bob',{name:'BEA',lastSeen:Date.now()});
  write('experimentalFriendIndex/alice/bob',true);
  write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});

  // Simuliere Firebase-v10-Verhalten: once('.info/connected') liefert null, aber on('.info/connected') emittet true
  const listeners = new Map();
  const origRef = w.Network.db.ref.bind(w.Network.db);
  w.Network.db.ref = path => {
    const base = origRef(path);
    return {
      ...base,
      once: async () => path === '.info/connected' ? {val: () => null} : base.once(),
      on: (_ev, fn) => {
        const list = listeners.get(path) || [];
        list.push(fn);
        listeners.set(path, list);
        if (path === '.info/connected') fn({val: () => false});
        return fn;
      },
      off: (_ev, fn) => {
        const list = listeners.get(path) || [];
        listeners.set(path, list.filter(x => x !== fn));
      }
    };
  };

  let refreshCount = 0;
  w.UI.refreshFriendsNow = () => { refreshCount++; };
  w.setInterval = () => 1; w.clearInterval = () => {};
  w.UI.startSocialNotice();
  await new Promise(r => setTimeout(r, 20));
  assert.equal(w.document.getElementById('social-popup').hidden, true);

  for (const fn of (listeners.get('.info/connected') || [])) fn({val: () => true});
  await new Promise(r => setTimeout(r, 120));

  assert.equal(w.document.getElementById('social-popup').hidden, false);
  assert.match(w.document.getElementById('social-popup-text').textContent, /Freundschaftsanfrage.*BEA/);
  assert.equal(w.document.getElementById('btn-menu-toggle').classList.contains('social-alert-glow'), true);
  assert.equal(w.document.getElementById('btn-friends').classList.contains('social-alert-glow'), true);
  assert.ok(refreshCount >= 1);
  assert.match(w.document.getElementById('game-toast-container').textContent, /Neue Freundschaftsanfrage von BEA/);

  w.UI.stopSocialNotice();
  dom.window.close();
});

test('Freundschaftsanfrage und Koop-Einladung sind in Popup, Header-Badge und Freundesliste visuell klar getrennt', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML=`
    <button id="btn-menu-toggle"><span id="friend-notice" hidden>!</span></button>
    <button id="btn-friends">FREUNDE <span id="friend-notice-menu" hidden></span></button>
    <aside id="social-popup" class="social-popup" hidden>
      <strong id="social-popup-title">VAULT-TEC // FUNK</strong>
      <p id="social-popup-text"></p>
      <p id="social-popup-error" hidden></p>
      <div id="social-popup-countdown" hidden></div>
      <div class="social-popup-actions">
        <button id="social-popup-reject" hidden>ABLEHNEN</button>
        <button id="social-popup-accept" hidden>ANNEHMEN</button>
        <button id="social-popup-coop-reject" hidden>ABLEHNEN</button>
        <button id="social-popup-coop-join" hidden>BEITRETEN</button>
        <button id="social-popup-open">FREUNDE ÖFFNEN</button>
      </div>
    </aside>
    <form id="friends-search"><input id="friends-name"><button type="submit">SENDEN</button></form>
    <p id="friends-message"></p><p id="friends-registration-error" hidden></p>
    <span id="friends-online-summary"></span><button id="friends-manual-refresh">AKTUALISIEREN</button>
    <div id="friends-list"></div>`;
  write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('players/bob',{name:'BEA',lastSeen:Date.now()});
  write('players/carol',{name:'CORA',lastSeen:Date.now()});
  write('experimentalFriendIndex/alice/bob',true);
  write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  w.CoopSession={findMyTeam:async()=>null,isActive:()=>false,leave:async()=>{}};

  w.UI.startSocialNotice();
  await new Promise(r=>setTimeout(r,30));
  const popup=w.document.getElementById('social-popup');
  const title=w.document.getElementById('social-popup-title');
  const badge=w.document.getElementById('friend-notice');
  const toggle=w.document.getElementById('btn-menu-toggle');
  assert.equal(popup.classList.contains('social-popup--friend'),true);
  assert.equal(popup.classList.contains('social-popup--coop'),false);
  assert.match(title.textContent,/FREUNDSCHAFTSANFRAGE/);
  assert.equal(badge.classList.contains('is-coop'),false);
  assert.equal(badge.textContent,'!');
  assert.equal(toggle.classList.contains('social-alert-glow-coop'),false);
  assert.equal(w.document.getElementById('social-popup-coop-reject').hidden,true);

  w.UI.stopSocialNotice();

  // Jetzt nur Koop-Einladung von CORA
  write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'bob'});
  write('experimentalFriendIndex/alice/carol',true);
  write('experimentalFriendPairs/alice/carol',{status:'accepted',sender:'carol'});
  let leftTeamId=null;
  const team={id:'0123456789abcdef0123456789abcdef',host:'carol',guest:'alice',hostName:'CORA',state:'waiting'};
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false,leave:async id=>{leftTeamId=id;},joinAsGuest:async()=>{}};

  w.UI.startSocialNotice();
  await new Promise(r=>setTimeout(r,30));
  assert.equal(popup.classList.contains('social-popup--coop'),true);
  assert.equal(popup.classList.contains('social-popup--friend'),false);
  assert.match(title.textContent,/KOOP-EINLADUNG/);
  assert.equal(badge.classList.contains('is-coop'),true);
  assert.equal(badge.textContent,'K');
  assert.equal(toggle.classList.contains('social-alert-glow-coop'),true);
  assert.equal(w.document.getElementById('social-popup-coop-join').hidden,false);
  assert.equal(w.document.getElementById('social-popup-coop-reject').hidden,false);

  // Auch in der Freunde-Ansicht sind Koop-Einladung & Freundschaftsanfrage visuell differenziert
  write('experimentalFriendPairs/alice/bob',{status:'pending',sender:'bob'});
  w.Game.state.view='friends';
  w.UI.renderFriends();
  await new Promise(r=>setTimeout(r,30));
  const rows=[...w.document.getElementById('friends-list').children];
  const bobRow=rows.find(r=>r.dataset.friendUid==='bob');
  const carolRow=rows.find(r=>r.dataset.friendUid==='carol');
  assert.ok(bobRow && carolRow);
  assert.match(bobRow.className,/border-yellow-500/);
  assert.match(carolRow.className,/border-cyan-400/);
  assert.match(carolRow.textContent,/KOOP-EINLADUNG/);
  assert.match(carolRow.textContent,/ABLEHNEN/);

  w.document.getElementById('social-popup-coop-reject').click();
  await new Promise(r=>setTimeout(r,20));
  assert.equal(leftTeamId,team.id);

  w.UI.stopFriendsRefresh();
  w.UI.stopSocialNotice();
  dom.window.close();
});

test('Koop-Fehler im Social-Popup blendet #social-popup-bug ein und öffnet Bug-Report', async () => {
  const {w,dom,write}=setup();
  w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'alice'});
  const team={id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',hostName:'BEA',state:'waiting'};
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false,joinAsGuest:async()=>{throw new Error('Heimatstand-Fehler');}};
  let bugArgs=null;
  w.UI.openQuickBugReport=(kind,msg)=>{bugArgs={kind,msg};};
  w.setInterval=()=>1; w.clearInterval=()=>{};
  w.UI.startSocialNotice();
  await new Promise(r=>setTimeout(r,20));
  assert.equal(w.document.getElementById('social-popup-bug').hidden,true);
  w.document.getElementById('social-popup-coop-join').click();
  await new Promise(r=>setTimeout(r,20));
  assert.equal(w.document.getElementById('social-popup-error').hidden,false);
  assert.equal(w.document.getElementById('social-popup-bug').hidden,false);
  w.document.getElementById('social-popup-bug').click();
  assert.deepEqual(bugArgs,{kind:'coop-error',msg:'Heimatstand-Fehler'});
  w.UI.stopSocialNotice();
  dom.window.close();
});

test('Social.sucheDetail überspringt PERMISSION_DENIED auf verwaisten Namensvarianten und findet aktiven Namen', async () => {
  const {w,dom,write}=setup();
  write('experimentalSocialNames/HUGO',{uid:'hugo_uid',slot:'0',session:'S_HUGO'});
  const origRef=w.Network.db.ref.bind(w.Network.db);
  w.Network.db.ref=path=>{
    if (path==='experimentalSocialNames/hugo/uid') {
      return {once:async()=>{const err=new Error('Permission denied'); err.code='PERMISSION_DENIED'; throw err;}};
    }
    return origRef(path);
  };
  const found=await w.Social.sucheDetail('hugo');
  assert.equal(found.uid,'hugo_uid');
  dom.window.close();
});

test('Social-Popup hat keinen SPÄTER-Button mehr und meldet 3-Minuten-Ablauf für Gast', async () => {
  const html = readFileSync(root+'shell/index.html','utf8');
  assert.equal(html.includes('social-popup-close'), false);
  assert.equal(html.includes('social-popup-countdown'), true);
  const {w,dom,write}=setup(); w.document.body.innerHTML=popupMarkup;
  w.Game.state.view='map'; write('.info/connected',true); write('.info/serverTimeOffset',0);
  write('experimentalFriendIndex/alice/bob',true); write('experimentalFriendPairs/alice/bob',{status:'accepted',sender:'alice'});
  const nowBase = 1_700_000_000_000;
  let now = nowBase;
  w.Date.now = () => now;
  const toasts = [];
  w.UI.toast = (msg) => { toasts.push(msg); };
  let team = {id:'0123456789abcdef0123456789abcdef',host:'bob',guest:'alice',hostName:'BEA',state:'waiting',inviteUntil: nowBase + 180000};
  w.CoopSession={findMyTeam:async()=>team,isActive:()=>false};
  let tick, countdownTick;
  const origSetTimeout = w.setTimeout.bind(w);
  w.setTimeout = (f, ms, ...args) => { if (ms === 1000) { countdownTick = f; return 999; } return origSetTimeout(f, ms, ...args); };
  w.clearTimeout = () => {};
  w.setInterval = f => { tick = f; return 1; };
  w.clearInterval = () => {};
  w.UI.startSocialNotice(); await new Promise(r=>setTimeout(r,0));
  assert.equal(w.document.getElementById('social-popup').hidden,false);
  now = nowBase + 180001;
  team = null;
  countdownTick();
  await tick();
  assert.equal(w.document.getElementById('social-popup').hidden,true);
  assert.equal(toasts.some(m => /nach 3 Minuten ohne Antwort beendet/i.test(m) && m.includes('BEA')), true);
  w.UI.stopSocialNotice(); dom.window.close();
});

