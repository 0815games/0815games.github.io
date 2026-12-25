// Tests des echten App-Bündels in JSDOM. Diese Positivliste belegt nur die
// benannten Eintrittspunkte, nicht alle direkten Zustandszugriffe im Spiel.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import {loadBundle} from './helpers/load-bundle.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url));
const clone=x=>JSON.parse(JSON.stringify(x));
function setup(){
 const {window:w,dom}=loadBundle(bundle),game=w.Game;
 game.state={saveSlot:0,playerName:'Ada',view:'map',worldSeed:12,sector:{x:1,y:2},player:{x:4,y:5},
  currentMap:Array.from({length:50},()=>Array(50).fill('.')),inventory:[{id:'stimpack',count:3}],caps:200,
  hp:50,maxHp:100,rads:0,radRest:0,perks:{},equip:{weapon:null,body:null},explored:{},isGameOver:false};
 return {w,game,guard:w.CoopWalkActionGuard,close:()=>dom.window.close()};
}
const gameMethods=['reveal','move','changeSector','ensureWalkableSpawn','loadSector','tryEnterDungeon','enterDungeon','descendDungeon',
 'openChest','forceOpenChest','leaveCity','enterCity','interactWithChest','safeGiveItem','deployCamp','packCamp','upgradeCamp','upgradeFlashlight','_ensureKnownItemsSeeded',
 'getCampStorage','storeInCamp','takeFromCamp','trinkWasser','restInCamp','rest','strahlungsDosis','addRadiation','heal',
 'addAmmoStock','buyItem','sellItem','addToInventory','addItem','removeFromInventory','destroyItem','scrapItem','craftItem','craftSpecialAmmo','unequipItem',
 'useItem','switchToBestMelee','applyBuff','pruneBuffs','updateWeight','upgradeStat','choosePerk','respecCharacter','startCombat','gambleLegendaryLoot',
 'deleteSave','recalcStats','ordneInventarStapel','syncAmmo','gainExp','checkNewQuests','updateQuestProgress',
 'completeQuest','checkShopRestock','heileInventarUndLager','heileAusruestung','nachruestenZelt','init','baueRadWolken','_neueRadWolke',
 'bewegeRadWolken','tickRadWolken','toggleUvScanner','trackQuest'];
const combatMethods=['repairState','start','setSpecialAmmo','moveSelection','selectPart','confirmSelection','getSafeWeapon','advanceDistance','playerAttack','useCombatItem','evadeTelegraph','enemyTurn','win','flee'];
test('Markierte Spiel-, Kampf- und Minispielaktionen verweigern direkte Aufrufe',()=>{
 const x=setup();try{
  const {game,w,guard}=x,before=clone(game.state),token=guard.acquire({canRelease:()=>true});
  for(const name of gameMethods){assert.equal(typeof game[name],'function',name);assert.equal(game[name](),undefined,name);}
  for(const name of combatMethods){assert.equal(typeof w.Combat[name],'function',name);assert.equal(w.Combat[name](),undefined,name);}
  for(const [name,methods] of Object.entries({hacking:['init','checkWord','end'],lockpicking:['init','rotateLock','releaseLock','end'],
   dice:['init','roll','finish'],defusal:['init','setupRound','update','cutWire','end'],memory:['init','playSequence','input','end'],
   wiring:['init','rotate','moveCursor','end'],safecracker:['init','selectDial','stepDigit','setDigit','submit','end']}))
   for(const method of methods)assert.equal(w.MiniGames[name][method](false),undefined,`${name}.${method}`);
  assert.equal(w.UI.startMinigame('dice'),false);w.UI.stopMinigame();
  for(const method of ['vielleichtStarten','start','pausieren','beenden','zeigen','pruefen','weiter'])assert.equal(w.Tutorial[method](),false,method);
  assert.equal(w.UI.starteTutorial(),false);
  assert.deepEqual(clone(game.state),before);guard.release(token);
 }finally{x.close();}
});
test('Sperre ist zunächst inaktiv; Freigabe benötigt gültigen Token und synchronen Nachweis',()=>{
 const x=setup();try{
  const {w,game,guard}=x;assert.equal(guard.isBlocked(),false);
  game.state.xp=null;w.Combat.repairState();assert.equal(game.state.xp,0);
  let safe=false;const token=guard.acquire({canRelease:()=>safe});assert.equal(guard.isBlocked(),true);
  assert.throws(()=>guard.acquire({canRelease:()=>true}),/bereits aktiv/);
  assert.throws(()=>guard.release({}),/Ungültige/);assert.throws(()=>guard.release(token),/nicht bestätigt/);
  assert.equal(guard.isBlocked(),true);safe=true;guard.release(token);assert.equal(guard.isBlocked(),false);
  game.state.xp=null;w.Combat.repairState();assert.equal(game.state.xp,0);
 }finally{x.close();}
});
test('Unsichere Ansichten und aktive Minispiele erlauben keinen Sperrstart',()=>{
 const x=setup();try{
  const {game,w,guard}=x;
  for(const [key,value] of [['view','combat'],['inDialog',true],['enemy',{}],['dungeonLevel',1],['isGameOver',true]]){
   const old=game.state[key];game.state[key]=value;assert.throws(()=>guard.acquire({canRelease:()=>true}),/nicht bereit/);game.state[key]=old;
  }
  for(const [obj,key,value] of [[w.MiniGames,'active','dice'],[w.MiniGames.dice,'rolling',true],[w.MiniGames.defusal,'isRunning',true]]){
   const old=obj[key];obj[key]=value;assert.throws(()=>guard.acquire({canRelease:()=>true}),/nicht bereit/);obj[key]=old;
  }
  w.Tutorial.offen=true;assert.throws(()=>guard.acquire({canRelease:()=>true}),/nicht bereit/);w.Tutorial.offen=false;
  assert.equal(guard.isBlocked(),false);
 }finally{x.close();}
});
test('Asynchroner oder fehlgeschlagener Freigabenachweis öffnet die Sperre nicht',async()=>{
 const x=setup();try{
  let mode='promise';const token=x.guard.acquire({canRelease:()=>{if(mode==='promise')return Promise.resolve(true);if(mode==='throw')throw Error('unsicher');return true;}});
  assert.throws(()=>x.guard.release(token),/nicht bestätigt/);mode='throw';assert.throws(()=>x.guard.release(token),/unsicher/);
  assert.equal(x.guard.isBlocked(),true);mode='ok';x.guard.release(token);assert.equal(x.guard.isBlocked(),false);
 }finally{x.close();}
});
test('Bereits geplanter Minispielstart darf nach Trupplauf nicht nachträglich starten',()=>{
 const x=setup();try{
  const {w,game,guard}=x,jobs=[];w.setTimeout=fn=>{jobs.push(fn);return 1;};game.state.tutorialsSeen={dice:true};
  w.UI.startMinigame('dice');assert.equal(jobs.length,1);
  const token=guard.acquire({canRelease:()=>true});guard.release(token);jobs[0]();
  assert.equal(w.MiniGames.active,null);assert.equal(w.MiniGames.dice.rolling,false);
 }finally{x.close();}
});
test('Zeitverzögerte Aufrufe markierter Methoden bleiben während Sperre wirkungslos',async()=>{
 const x=setup();try{
  const before=clone(x.game.state),token=x.guard.acquire({canRelease:()=>true});
  await new Promise(resolve=>setTimeout(()=>{x.game.forceOpenChest(0,0);x.w.MiniGames.defusal.end(false);x.w.Combat.enemyTurn();resolve();},0));
  assert.deepEqual(clone(x.game.state),before);x.guard.release(token);
 }finally{x.close();}
});

test('Verzögerte View-Antwort vor dem Lauf darf nach Freigabe die Karte nicht ersetzen',async()=>{
 const x=setup();try{
  const {w,game,guard}=x;let answer;w.fetch=()=>new Promise(resolve=>answer=resolve);
  w.UI.els.view=w.document.createElement('div');w.UI.stopJoystick=()=>{};w.UI.els.view.innerHTML='Karte';
  const pending=w.UI.switchView('inventory');
  const token=guard.acquire({canRelease:()=>true});guard.release(token);
  answer({ok:true,text:async()=>'<div>Inventar</div>'});await pending;
  assert.equal(game.state.view,'map');assert.equal(w.UI.els.view.innerHTML,'Karte');
 }finally{x.close();}
});

test('Während der View-Textladung aktivierte Sperre verwirft die Antwort',async()=>{
 const x=setup();try{
  const {w,game,guard}=x;let answer;w.fetch=async()=>({ok:true,text:()=>new Promise(resolve=>answer=resolve)});
  w.UI.els.view=w.document.createElement('div');w.UI.stopJoystick=()=>{};w.UI.els.view.innerHTML='Karte';
  const pending=w.UI.switchView('inventory');await new Promise(resolve=>setImmediate(resolve));
  const token=guard.acquire({canRelease:()=>true});answer('<div>Inventar</div>');await pending;
  assert.equal(game.state.view,'map');assert.equal(w.UI.els.view.innerHTML,'Karte');guard.release(token);
 }finally{x.close();}
});

// Jede neue oder umbenannte Game-/Combat-Methode erfordert eine ausdrückliche
// Prüfung des Sperrumfangs. Der Snapshot bescheinigt NICHT, dass alle hier
// erfassten Methoden oder die übrigen UI-Pfade bereits sicher sind.
test('Änderung der Spiel- oder Kampf-Methodenoberfläche verlangt erneute Sperrprüfung',()=>{
 const x=setup();try{
  const expected=JSON.parse(readFileSync(new URL('./fixtures/coop-action-game-surface.json',import.meta.url),'utf8'));
  const list=o=>Object.keys(o).filter(k=>typeof o[k]==='function').sort();
  assert.deepEqual(list(x.game),expected.game);assert.deepEqual(list(x.w.Combat),expected.combat);
 }finally{x.close();}
});
