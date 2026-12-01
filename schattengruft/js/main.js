import { createPersistentSnapshot } from './systems/save-snapshot.js';
import { beginRun, ensureRunIdentity, processRunDeath } from './systems/run-lifecycle.js';
import { nextMonsterAction } from './systems/monster-intents.js';
import { equippedEffects, effectiveDefense, applyLifeSteal } from './systems/equipment-effects.js';
import { installDiscard } from './systems/discard-ui.js';
import { consumePotion, battlePotion } from './systems/potions.js';
import { renderItemDetails } from './systems/inventory-details.js';
import { renderArmory } from './systems/armory-preview.js';
// v0.4.0 – Vollständige main.js mit Mobile Edition, Skilltree und epischen Intro
import { state, CLASSES } from './core/state.js';
import { normalizeSaveSlot } from './systems/save-migration.js';
import { PHASES, createPhaseController } from './systems/game-phases.js';
import { ITEMS } from './data/items.js';
import { addItem, removeItem, countItem, sortInventory, tryAddItem, INVENTORY_LIMIT } from './systems/inventory.js';
import { ABILITIES, getCooldown, setCooldown, tickCooldowns } from './systems/abilities.js';
import { cloud } from './systems/firebase.js';
import { sound } from './systems/audio.js';
import { WorldMap } from './world/map.js';
import { Renderer } from './world/render.js';
import { VERSION_LABEL } from './core/version.js';
import { SKILL_TREE, getSkillRank, canLearnSkill, learnSkill } from './systems/skilltree.js';
import { escapeHtml } from './core/escape.js';

if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Service Worker:',err))})}

function boot(){
window.__rpgBootStarted=true;
try{
const map=new WorldMap();const gfx=new Renderer('stage');const phases=createPhaseController();let selectedClass='warrior';let authMode='login';let targetSlotIndex=0;let allSlots=[null,null,null,null];const el=id=>document.getElementById(id);document.title=`Chroniken der Schattengruft – ${VERSION_LABEL}`;document.querySelectorAll('[data-version]').forEach(n=>n.textContent=VERSION_LABEL);const intro=el('intro-screen'),introBar=el('intro-bar'),loginScreen=el('login-screen');let introProgress=0,introFinished=false;
function updateMusicButtons(){document.querySelectorAll('[data-music-toggle]').forEach(b=>b.textContent=sound.musicMuted?'🔇':'🎵');const h=el('sound');if(h)h.textContent=sound.musicMuted?'🔇':'🎵'}
function finishIntro(){if(introFinished)return;introFinished=true;window.__rpgIntroDone=true;introBar.style.width='100%';sound.resume();sound.startMusic();setTimeout(()=>{intro.classList.add('hidden');loginScreen.classList.remove('hidden')},250)}
const introTimer=setInterval(()=>{introProgress=Math.min(100,introProgress+2);introBar.style.width=`${introProgress}%`;if(introProgress>=100){clearInterval(introTimer);finishIntro()}},120);
intro.addEventListener('click',()=>{clearInterval(introTimer);finishIntro()},{once:true});window.addEventListener('keydown',function introKey(e){if(e.key==='Enter'&&!introFinished){clearInterval(introTimer);finishIntro();window.removeEventListener('keydown',introKey)}});
document.querySelectorAll('[data-music-toggle]').forEach(b=>b.onclick=e=>{e.stopPropagation();sound.toggleMusic();updateMusicButtons()});const musicSlider=el('music-volume'),sfxSlider=el('sfx-volume'),musicValue=el('music-volume-value'),sfxValue=el('sfx-volume-value');if(musicSlider){musicSlider.value=sound.musicVolume;musicValue.textContent=`${sound.musicVolume}%`;musicSlider.oninput=()=>{sound.setMusicVolume(musicSlider.value);musicValue.textContent=`${sound.musicVolume}%`;if(sound.musicMuted&&sound.musicVolume>0){sound.musicMuted=false;sound.startMusic();updateMusicButtons()}}}if(sfxSlider){sfxSlider.value=sound.sfxVolume;sfxValue.textContent=`${sound.sfxVolume}%`;sfxSlider.oninput=()=>{sound.setSfxVolume(sfxSlider.value);sfxValue.textContent=`${sound.sfxVolume}%`}}
const slotCanvas=el('slot-canvas');if(slotCanvas){const sx=slotCanvas.getContext('2d');let sw=slotCanvas.width=innerWidth,sh=slotCanvas.height=innerHeight;addEventListener('resize',()=>{sw=slotCanvas.width=innerWidth;sh=slotCanvas.height=innerHeight});const embers=Array.from({length:60},()=>({x:Math.random()*sw,y:Math.random()*sh,s:1.2+Math.random()*2.2,v:.4+Math.random()*1.2,a:Math.random()}));setInterval(()=>{sx.clearRect(0,0,sw,sh);for(const e of embers){e.y-=e.v;e.x+=Math.sin(e.y*.02)*.6;if(e.y<0){e.y=sh;e.x=Math.random()*sw}sx.fillStyle=`rgba(255,140,40,${e.a})`;sx.fillRect(e.x,e.y,e.s,e.s)}},40)}
const loginCanvas=el('login-canvas');if(loginCanvas){const lx=loginCanvas.getContext('2d');let w=loginCanvas.width=innerWidth,h=loginCanvas.height=innerHeight;addEventListener('resize',()=>{w=loginCanvas.width=innerWidth;h=loginCanvas.height=innerHeight});const embers=Array.from({length:90},()=>({x:Math.random()*w,y:Math.random()*h,s:1.5+Math.random()*2.5,v:.5+Math.random()*1.5,a:Math.random()}));setInterval(()=>{lx.clearRect(0,0,w,h);for(const e of embers){e.y-=e.v;e.x+=Math.sin(e.y*.02)*.7;if(e.y<0){e.y=h;e.x=Math.random()*w}lx.fillStyle=`rgba(255,140,40,${e.a})`;lx.fillRect(e.x,e.y,e.s,e.s)}},33)}
const fbOk=cloud.init();if(fbOk){el('cloud-status').className='cloud ok';el('cloud-status').textContent='● CLOUD-ARCHIV VERBUNDEN'}else{el('cloud-status').className='cloud offline';el('cloud-status').textContent='● ORDENSARCHIV NICHT VERBUNDEN'}
document.querySelectorAll('.auth-tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.auth-tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');authMode=b.dataset.mode;el('auth-error').classList.add('hidden');el('auth-submit').textContent=authMode==='login'?'⚔️ IN DIE GRUFT HERABSTEIGEN':'🛡️ ACCOUNT ERSTELLEN'});
function showToast(message,type='success'){
 const box=document.createElement('div');
 box.className=`toast ${type}`;
 box.textContent=message;
 el('toast').appendChild(box);
 setTimeout(()=>box.remove(),4200);
}
function showError(msg){const box=el('auth-error');if(box){box.textContent=msg;box.classList.remove('hidden')}}
const nameParts={first:['Vael','Kael','Mor','Thal','Ser','Drav','Ny','Umb','Rav','Zar','Eld','Vor','Mal','Cal','Aer','Gor'],middle:['a','e','i','o','u','ae','ia','ora','eth','ar','yn','ys'],last:['thar','mor','vane','rion','dric','wyn','thas','gorn','vex','shade','grave','mourn','blight','ash','dusk','wraith']};
function randomDarkFantasyName(){let name='';do{const a=nameParts.first[Math.floor(Math.random()*nameParts.first.length)],b=nameParts.middle[Math.floor(Math.random()*nameParts.middle.length)],c=nameParts.last[Math.floor(Math.random()*nameParts.last.length)];name=`${a}${b}${c}`;name=name.charAt(0).toUpperCase()+name.slice(1)}while(name.length>16);return name}
el('random-name').onclick=()=>el('run-name').value=randomDarkFantasyName();
const AFK_TIMEOUT=10*60*1000;let afkTimer=null;function resetAfkTimer(){clearTimeout(afkTimer);if(!state.user)return;afkTimer=setTimeout(performAfkLogout,AFK_TIMEOUT)}function resetAuthSubmit(){const b=el('auth-submit');if(b){b.textContent=authMode==='login'?'⚔️ IN DIE GRUFT HERABSTEIGEN':'🛡️ ACCOUNT ERSTELLEN';b.disabled=false}}
const sessionState={id:0,op:0};function beginSession(){sessionState.id++;sessionState.op=0;return sessionState.id}function beginOperation(){return ++sessionState.op}function isCurrent(sid,op){return sessionState.id===sid&&sessionState.op===op}const claimedRewards=new Set();function notifyError(message){showToast(message,'error');log('⚠️ '+message)}async function performAfkLogout(){if(!state.user)return;const sid=sessionState.id,op=beginOperation(),slot=state.currentSlot;try{await cloud.saveSlot(slot,state)}catch(e){console.warn(e)}if(!isCurrent(sid,op)||state.currentSlot!==slot)return;try{if(window.firebase&&state.user)await firebase.auth().signOut()}catch(e){console.warn(e)}state.user=null;['game','slot-screen','class-screen','death-screen'].forEach(id=>el(id).classList.add('hidden'));resetAuthSubmit();el('login-screen').classList.remove('hidden');showError('Du wurdest nach 10 Minuten Inaktivität automatisch abgemeldet. Dein Fortschritt wurde gesichert.')}
['pointerdown','keydown','mousemove','touchstart'].forEach(ev=>addEventListener(ev,resetAfkTimer,{passive:true}));
el('auth-form').onsubmit=async e=>{e.preventDefault();const sid=sessionState.id,op=beginOperation();const email=el('auth-email').value.trim(),pw=el('auth-password').value.trim();if(!email||!pw)return showError('Bitte E-Mail und Passwort eingeben.');if(pw.length<6)return showError('Passwort muss mindestens 6 Zeichen lang sein.');el('auth-error').classList.add('hidden');el('auth-submit').textContent='⏳ Siegel werden geprüft...';try{state.user=authMode==='login'?await cloud.login(email,pw):await cloud.register(email,pw);if(!isCurrent(sid,op))return;await openSlotScreen(op);resetAuthSubmit();resetAfkTimer()}catch(err){if(!isCurrent(sid,op))return;
// Fremde Sitzung: Anmeldung offen halten und den Uebernahme-Knopf zeigen.
if(err&&err.code==='SESSION_BUSY'&&window.__sessionTakeover){showError(err.message||'Dieses Konto ist bereits angemeldet.');window.__sessionTakeover.show();}
else showError(err.message||'Fehler beim Authentifizieren.');
resetAuthSubmit()}};
// Wird vom Uebernahme-Knopf in session-integration.js gerufen.
window.__sessionOverTaken=()=>{beginSession();resetAuthSubmit();openSlotScreen(beginOperation());resetAfkTimer();};
async function openSlotScreen(op){op=op||beginOperation();const sid=sessionState.id;if(phases.is(PHASES.DEATH))phases.transition(PHASES.MENU);el('login-screen').classList.add('hidden');el('class-screen').classList.add('hidden');el('death-screen').classList.add('hidden');el('game').classList.add('hidden');el('slot-screen').classList.remove('hidden');const slots=await cloud.loadAllSlots();if(!isCurrent(sid,op))return;allSlots=slots;renderSlots()}
function renderSlots(){const grid=el('slots-grid');grid.innerHTML='';for(let i=0;i<4;i++){const slot=allSlots[i],box=document.createElement('div');if(!slot||!slot.player){box.className='slot-box empty';box.innerHTML=`<div class="slot-num">SLOT ${i+1}</div><div class="empty-label">➕ FREIER RECKENPLATZ</div><small>Hier tippen zum Erschaffen</small>`;box.onclick=()=>{targetSlotIndex=i;openClassCreator(i)}}else{box.className='slot-box';const p=slot.player,c=CLASSES[p.heroClass]?.title||'Krieger',depth=slot.world?.depth||1;box.innerHTML=`<div><div class="slot-header"><span class="slot-num">SLOT ${i+1}</span><span class="slot-class">${escapeHtml(c)}</span></div><div class="slot-hero-name">${escapeHtml(p.name)}</div><div class="slot-meta">Stufe ${p.level} • Ebene ${depth}<br>${p.gold||0} 🪙 • ${p.hp}/${p.maxHp} TP</div></div><div class="slot-buttons"><button type="button" class="btn-slot-play">⚔️ SPIELEN</button><button type="button" class="btn-slot-del">🗑️</button></div>`;box.querySelector('.btn-slot-play').onclick=e=>{e.stopPropagation();loadAndLaunchSlot(i,slot)};box.querySelector('.btn-slot-del').onclick=async e=>{e.stopPropagation();if(confirm(`Recken "${p.name}" wirklich löschen?`)){const sid=sessionState.id,op=beginOperation();await cloud.deleteSlot(i);if(!isCurrent(sid,op))return;allSlots[i]=null;renderSlots()}}}grid.appendChild(box)}}
function openClassCreator(i){el('slot-screen').classList.add('hidden');el('class-screen').classList.remove('hidden');el('class-screen-title').textContent=`RECKEN FÜR SLOT ${i+1} WEIHEN`}
el('cancel-create').onclick=openSlotScreen;el('btn-slot-logout').onclick=()=>location.reload();document.querySelectorAll('.class').forEach(b=>b.onclick=()=>{document.querySelectorAll('.class').forEach(x=>x.classList.remove('active'));b.classList.add('active');selectedClass=b.dataset.class});el('start-run').onclick=async()=>{const name=el('run-name').value.trim()||'Schattenjäger';await createAndLaunchSlot(targetSlotIndex,selectedClass,name);el('class-screen').classList.add('hidden')};
async function createAndLaunchSlot(slot,cId,name){beginSession();const sid=sessionState.id,op=beginOperation();state.currentSlot=slot;const c=CLASSES[cId]||CLASSES.warrior;state.player.name=name;state.player.heroClass=cId;state.player.level=1;state.player.xp=0;state.player.nextXp=100;state.player.hp=state.player.maxHp=c.hp;state.player.mp=state.player.maxMp=c.mp;state.player.atk=c.atk;state.player.def=c.def;state.player.gold=40;state.player.skillTree={};state.player.skillPoints=0;state.player.buffs={shield:0,block:false,evade:false};state.player.cooldowns={};state.player.inventory=c.items.map(x=>({...x}));state.player.equipped={head:null,body:c.armor||null,mainhand:c.weapon||null,offhand:null,feet:null,ring:null};beginRun(state.player);state.player.preparationBought={};state.meta={gold:0,bestDepth:1};map.generate(1);const ok=await cloud.saveSlot(slot,state);if(!isCurrent(sid,op)||state.currentSlot!==slot)return;openGame();resetAfkTimer();if(ok)showToast('Recke erfolgreich gesichert.');else{notifyError('Speichern fehlgeschlagen.')}}
function loadAndLaunchSlot(slot,data){beginSession();state.currentSlot=slot;const save=normalizeSaveSlot(data);state.player=save.player;ensureRunIdentity(state.player);state.world=save.world;state.meta=save.meta;state.inCombat=false;state.activeMonster=null;if(!state.player.equipped)state.player.equipped={head:null,body:null,mainhand:null,offhand:null,feet:null,ring:null};if(!state.player.skillTree)state.player.skillTree={};if(typeof state.player.skillPoints!=='number')state.player.skillPoints=0;if(!state.player.buffs)state.player.buffs={shield:0,block:false,evade:false};if(!state.player.cooldowns)state.player.cooldowns={};map.ensureValid();el('slot-screen').classList.add('hidden');openGame();resetAfkTimer()}
function openGame(){if(phases.is(PHASES.DEATH))phases.transition(PHASES.PREPARATION);if(!phases.is(PHASES.EXPLORE))phases.transition(PHASES.EXPLORE);el('slot-screen').classList.add('hidden');el('class-screen').classList.add('hidden');el('game').classList.remove('hidden');el('hud-slot-name').textContent=`SLOT ${state.currentSlot+1}`;hud();sound.startMusic();log(`Du betrittst Ebene ${state.world.depth}.`);if(state.world.isBossFloor)log('⚠️ BOSS-EBENE: Besiege den Wächter!');else log('🔒 Besiege alle Kreaturen, um die Treppe zu öffnen.')}
const saveState={busy:false,token:0};async function saveCurrentSlot(){if(saveState.busy){log('⚠️ Speichern übersprungen: Es läuft bereits ein Speichervorgang.');return false}const slot=state.currentSlot;if(!Number.isInteger(slot)||slot<0||slot>3){showToast('Speichern fehlgeschlagen: Kein gültiger Spielstand.','error');log('⚠️ Speichern fehlgeschlagen: Kein gültiger Spielstand.');return false}if(!state.player||!state.world||!state.meta){showToast('Speichern fehlgeschlagen: Spielstand unvollständig.','error');log('⚠️ Speichern fehlgeschlagen: Spielstand unvollständig.');return false}let snapshot;try{snapshot=createPersistentSnapshot(state)}catch(error){showToast('Speichern fehlgeschlagen: Spielstand konnte nicht gesichert werden.','error');log('⚠️ Speichern fehlgeschlagen: Snapshot konnte nicht erstellt werden.');return false}const sid=sessionState.id,uid=state.user?.uid,player=state.player,world=state.world,runId=state.player.runId,token=++saveState.token;const current=()=>sessionState.id===sid&&state.user?.uid===uid&&state.currentSlot===slot&&state.player===player&&state.world===world&&state.player.runId===runId&&token===saveState.token;saveState.busy=true;try{const ok=await cloud.saveSlot(slot,snapshot);if(!current())return false;if(ok){showToast('Recke erfolgreich gesichert.');log(`Slot ${slot+1} gesichert.`);return true}notifyError('Speichern fehlgeschlagen.');return false}catch(error){console.error('saveCurrentSlot failed:',error);if(current()){notifyError('Speichern fehlgeschlagen.')}return false}finally{if(token===saveState.token)saveState.busy=false}}
function equipItemFromInv(i){const p=state.player;if(!Number.isInteger(i)||i<0||!Array.isArray(p.inventory))return;const s=p.inventory[i];if(!s)return;const it=ITEMS[s.id],allowed=['head','body','mainhand','offhand','feet','ring'];if(!Object.prototype.hasOwnProperty.call(ITEMS,s.id)||!it||!allowed.includes(it.slot)||!p.equipped)return;
const requiredLevel=it.minLevel??1;
if((p.level||1)<requiredLevel){notifyError(`${it.name}: Benötigt Heldenlevel ${requiredLevel}.`);return}
if(it.heroClass&&it.heroClass!==p.heroClass){const className=CLASSES[it.heroClass]?.title||it.heroClass;notifyError(`${it.name}: Nur für ${className}.`);return}
const cur=p.equipped[it.slot];if(cur!=null&&(!Object.prototype.hasOwnProperty.call(ITEMS,cur)||ITEMS[cur]?.slot!==it.slot))return log('Ausrüstungswechsel abgebrochen: bisherige Ausrüstung ungültig.');const next=p.inventory.map(entry=>entry&&({...entry}));if(!removeItem(next,s.id,1))return log('Ausrüstungswechsel nicht möglich: Inventar prüfen.');if(cur!=null&&!addItem(next,cur,1))return log('Ausrüstungswechsel nicht möglich: kein Platz für die bisherige Ausrüstung.');const equipped={...p.equipped,[it.slot]:s.id};p.inventory=next;p.equipped=equipped;sound.sword();log(`${it.name} ausgerüstet.`);hud()}
function unequipSlot(k){const p=state.player;if(!['head','body','mainhand','offhand','feet','ring'].includes(k)||!p.equipped||!Array.isArray(p.inventory))return;const id=p.equipped[k];if(id==null)return;if(!Object.prototype.hasOwnProperty.call(ITEMS,id)||ITEMS[id]?.slot!==k)return log('Ablegen abgebrochen: Ausrüstung ungültig.');const next=p.inventory.map(entry=>entry&&({...entry}));if(!addItem(next,id,1))return log('Ablegen nicht möglich: Tasche voll oder Inventar ungültig.');const equipped={...p.equipped,[k]:null};p.inventory=next;p.equipped=equipped;sound.sword();log(`${ITEMS[id].name} abgelegt.`);hud()}
function calculateCombatStats(){const p=state.player;let a=p.atk,d=p.def;for(const[,id]of Object.entries(p.equipped)){if(!id)continue;const it=ITEMS[id];if(!it)continue;if(it.type==='weapon'||it.stat==='atk')a+=it.val||0;else if(['armor','shield','helmet','boots'].includes(it.type))d+=it.val||0}return{totalAtk:a,totalDef:d,...equippedEffects(p,ITEMS)}}
function hud(){updatePotionButtons();const p=state.player;el('hero-name').textContent=p.name;el('hero-class').textContent=CLASSES[p.heroClass]?.title||'Krieger';el('level').textContent=p.level;el('gold').textContent=`${p.gold} 🪙`;el('depth').textContent=state.world.depth;el('hp').style.width=`${Math.max(0,p.hp/p.maxHp*100)}%`;el('hptext').textContent=`${p.hp}/${p.maxHp}`;el('mp').style.width=`${Math.max(0,p.mp/p.maxMp*100)}%`;el('mptext').textContent=`${p.mp}/${p.maxMp}`;el('xp').style.width=`${Math.max(0,p.xp/p.nextXp*100)}%`;el('xptext').textContent=`${p.xp}/${p.nextXp}`;el('exp-text').textContent=`${p.xp} / ${p.nextXp}`;renderInv();renderEquipmentMenu();renderSkillTree()}
function renderSkillTree(){const box=el('skill-tree');if(!box)return;el('skill-points').textContent=state.player.skillPoints||0;box.innerHTML='';Object.entries(SKILL_TREE).forEach(([id,node])=>{const rank=getSkillRank(state,id),can=canLearnSkill(state,id),card=document.createElement('div');card.className='skill-node';if(rank>0)card.classList.add('learned');if(can)card.classList.add('available');if(!can&&rank<node.maxRank)card.classList.add('locked');card.innerHTML=`<div class="skill-head"><span>${node.icon} ${node.name}</span><span>${rank}/${node.maxRank}</span></div><p>${node.desc}</p><small>${node.req.length?`Benötigt: ${node.req.join(', ')}`:'Keine Voraussetzung'}</small>`;const b=document.createElement('button');b.type='button';b.className='btn-learn';b.textContent=rank>=node.maxRank?'MAX':'LERNEN';b.disabled=!can;b.onclick=()=>{if(learnSkill(state,id)){log(`${node.name} Rang ${getSkillRank(state,id)} gelernt.`);hud();saveCurrentSlot()}};card.appendChild(b);box.appendChild(card)})}
function showExpPopup(x,y,n){const p=document.createElement('div');p.className='exp-popup';p.textContent=`+${n} EXP`;p.style.left=`${x*32+8}px`;p.style.top=`${y*32-10}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),1200)}
function showLevelUpAnimation(level){const o=el('levelup-overlay'),t=el('levelup-level');if(!o||!t)return;t.textContent=level;o.classList.remove('hidden');for(let i=0;i<36;i++){const p=document.createElement('span');p.className='levelup-particle';const a=i/36*Math.PI*2,d=180+Math.random()*260;p.style.setProperty('--dx',`${Math.cos(a)*d}px`);p.style.setProperty('--dy',`${Math.sin(a)*d}px`);p.style.animationDelay=`${Math.random()*.15}s`;o.appendChild(p);setTimeout(()=>p.remove(),1700)}document.body.classList.add('screen-shake');setTimeout(()=>document.body.classList.remove('screen-shake'),550);sound.levelUp();setTimeout(()=>o.classList.add('hidden'),1800)}
function showLevelUpChoices(level,onDone){
 if(!document.getElementById('levelup-choice-style')){const style=document.createElement('style');style.textContent='.levelup-choice{position:fixed;inset:0;z-index:180;display:grid;place-items:center;background:#000d;padding:16px}.levelup-box{width:min(560px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow-y:auto;background:#111420;color:#fff;border:3px solid #ffd54f;border-radius:18px;padding:22px;text-align:center;box-shadow:0 0 60px #000,0 0 30px #ffd54f55}.levelup-box h2{margin:0 0 8px;color:#ffd54f;font-size:24px}.levelup-box p{margin:0 0 16px;color:#e8e4d9}.levelup-options{display:grid;gap:10px}.levelup-option{min-height:64px;padding:12px;background:#1b2030;border:1px solid #c99c42;border-radius:12px;color:#fff;font-size:15px;text-align:left}.levelup-option b{display:block;color:#ffd54f;margin-bottom:4px}.levelup-option:hover{background:#242b40}';document.head.append(style);}
 const modal=document.createElement('div');modal.className='levelup-choice';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
 const options=[{key:'hp',title:'+20 Maximal-TP',desc:'Erhöht deine Lebenspunkte dauerhaft.'},{key:'mp',title:'+10 Maximal-MP',desc:'Erhöht dein Mana dauerhaft.'},{key:'atk',title:'+2 Angriff',desc:'Erhöht deinen Angriff dauerhaft.'},{key:'def',title:'+2 Verteidigung',desc:'Erhöht deine Verteidigung dauerhaft.'}];
 options.sort(()=>Math.random()-.5);const choices=options.slice(0,3);
 modal.innerHTML=`<div class="levelup-box"><h2>STUFE ${level} ERREICHT</h2><p>Wähle eine dauerhafte Verstärkung:</p><div class="levelup-options"></div></div>`;
 const box=modal.querySelector('.levelup-options');
 choices.forEach(option=>{const button=document.createElement('button');button.type='button';button.className='levelup-option';button.innerHTML=`<b>${option.title}</b>${option.desc}`;button.onclick=()=>{const p=state.player;if(option.key==='hp'){p.maxHp+=20;p.hp+=20}if(option.key==='mp'){p.maxMp+=10;p.mp+=10}if(option.key==='atk')p.atk+=2;if(option.key==='def')p.def+=2;log(`${option.title} erhalten.`);modal.remove();onDone();};box.append(button);});
 document.body.append(modal);
}
function levelUpHero(){const p=state.player;p.level++;p.xp-=p.nextXp;p.nextXp=Math.floor(p.nextXp*1.5);p.skillPoints=(p.skillPoints||0)+1;showLevelUpAnimation(p.level);log(`LEVEL UP! Stufe ${p.level} erreicht. +1 Skillpunkt.`);showLevelUpChoices(p.level,()=>{hud();saveCurrentSlot();});}
function showFloorTransition(d){
 const o=el('floor-overlay'),t=el('floor-title');
 if(!o||!t)return;
 t.textContent=`EBENE ${d}`;
 o.classList.remove('hidden');
 document.body.classList.add('screen-shake');
 setTimeout(()=>document.body.classList.remove('screen-shake'),550);
 setTimeout(()=>o.classList.add('hidden'),2100);
}
function renderInv(){
 const box=el('items');box.innerHTML='';
 el('slots').textContent=`(${state.player.inventory.length}/${INVENTORY_LIMIT})`;
 sortInventory(state.player.inventory);
 let expanded=null;
 state.player.inventory.forEach((s,i)=>{
  const it=ITEMS[s.id];if(!it)return;
  const d=document.createElement('div');d.className='item';
  const title=document.createElement('button');title.type='button';
  title.className='inventory-detail-toggle';
  title.textContent=`${it.icon||'📦'} ${it.name}${s.count>1?` x${s.count}`:''}`;
  title.style.cssText='grid-column:1;min-width:0;min-height:44px;overflow-wrap:anywhere;text-align:left;font:inherit;color:inherit;background:transparent;border:0;padding:6px;cursor:pointer';
  const details=document.createElement('div');details.id=`inventory-detail-${i}`;details.hidden=true;
  details.style.cssText='grid-column:1 / -1;grid-row:3;min-width:0;overflow-wrap:anywhere;padding:8px;border-top:1px solid #c99c42';
  title.setAttribute('aria-controls',details.id);title.setAttribute('aria-expanded','false');
  const close=()=>{details.hidden=true;title.setAttribute('aria-expanded','false');};
  const toggle=()=>{
   if(state.player.inventory[i]!==s)return;
   if(!details.hidden){close();expanded=null;return;}
   if(expanded)expanded();
   renderItemDetails(details,it,s,state.player.equipped,ITEMS);
   details.hidden=false;title.setAttribute('aria-expanded','true');expanded=close;
  };
  title.onclick=e=>{e.preventDefault();e.stopPropagation();toggle();};
  d.onclick=e=>{if(e.target!==d)return;toggle();};
  d.inventoryEquipAction=()=>{if(state.player.inventory[i]===s)equipItemFromInv(i);};
  d.inventoryUseAction=()=>{if(state.player.inventory[i]!==s)return false;return useItem(i);};
  d.append(title,details);box.append(d);
 });
}
function renderEquipmentMenu(){const p=state.player,s=calculateCombatStats(),slots=['head','body','mainhand','offhand','feet','ring'];slots.forEach(k=>{const id=p.equipped[k],name=el(`slot-item-${k}`),box=name.closest('.equip-slot-box'),btn=box.querySelector('.btn-unequip');if(id&&ITEMS[id]){name.textContent=ITEMS[id].name;box.classList.add('equipped');btn.classList.remove('hidden');btn.onclick=e=>{e.stopPropagation();unequipSlot(k)}}else{name.textContent='Leer';box.classList.remove('equipped');btn.classList.add('hidden')}});renderArmory(el('char'),p,s,state.world.depth,{classLabel:CLASSES[p.heroClass]?.title||'Recke'});}
function useItem(i){const s=state.player.inventory[i],it=ITEMS[s?.id];if(!it||!consumePotion(state.player,i,ITEMS,removeItem,getSkillRank(state,'healing_lore')))return false;sound.potion();log(`${it.name} getrunken.`);hud();return true;}
function log(m){const d=document.createElement('div');d.textContent=`🗡️ ${m}`;el('logs').prepend(d)}
function move(dx,dy){if(state.inCombat)return;const tx=state.player.x+dx,ty=state.player.y+dy;if(map.isWall(tx,ty))return;const mon=state.world.monsters.find(m=>m.x===tx&&m.y===ty);if(mon)return startCombat(mon);state.player.x=tx;state.player.y=ty;sound.step();map.reveal();const ch=state.world.chests.find(c=>c.x===tx&&c.y===ty&&!c.open);if(ch){if(ch.item){const lootCheck=tryAddItem(state.player.inventory,ch.item,1);if(!lootCheck.ok){notifyError(lootCheck.reason==='INVENTORY_FULL'?'Kein Platz für die Truhenbeute. Schaffe Platz und versuche es erneut.':'Truhenbeute konnte nicht aufgenommen werden.');hud();return}}ch.open=true;sound.chest();gfx.flash('#ffe082',.9,.9);
 gfx.shockwave(tx,ty,'#ffd54f');
 gfx.shockwave(tx,ty,'#fff8e1');
 gfx.shockwave(tx,ty,'#ff9800');
 for(let i=0;i<200;i++){
  const a=Math.random()*Math.PI*2,speed=85+Math.random()*250;
  gfx.particles.push({
   x:tx*32+16,y:ty*32+16,
   vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-115,
   a:1,c:['#ffd54f','#ffca28','#ff9800','#fff8e1'][i%4],
   size:2+Math.random()*4,gravity:60+Math.random()*55
  });
 }
 gfx.text('✨ REICHTUM!',tx,ty,'#ffd54f',40,2.2);document.body.classList.add('screen-shake');setTimeout(()=>document.body.classList.remove('screen-shake'),550);const r=getSkillRank(state,'master_thief'),g=Math.floor(ch.caps*(1+.25*r));state.player.gold+=g;log(`Truhe: +${g} Gold.${ch.item?' Gegenstand aufgenommen.':''}`);const chestWorld=state.world;setTimeout(()=>{if(state.world===chestWorld)chestWorld.chests=chestWorld.chests.filter(c=>c!==ch)},800)}if(state.world.stairs&&tx===state.world.stairs.x&&ty===state.world.stairs.y)log('Treppe gefunden. Erneut tippen zum Hinabsteigen.');hud()}
function interact(){
 if(state.inCombat)return;
 const s=state.world.stairs;
 if(s&&state.player.x===s.x&&state.player.y===s.y){
  sound.stairs();
  gfx.flash('#ffd54f',.8,.85);
  gfx.shockwave(state.player.x,state.player.y,'#ffd54f');
  gfx.shockwave(state.player.x,state.player.y,'#fff8e1');
  for(let i=0;i<100;i++){
   const a=Math.random()*Math.PI*2,spread=45+Math.random()*140;
   gfx.particles.push({
    x:state.player.x*32+16,y:state.player.y*32+16,
    vx:Math.cos(a)*spread,vy:-75-Math.random()*160,
    a:1,c:['#ffd54f','#ffca28','#fff8e1'][i%3],
    size:2+Math.random()*3,gravity:35+Math.random()*35
   });
  }
  map.generate(state.world.depth+1);
  state.meta.bestDepth=Math.max(state.meta.bestDepth,state.world.depth);
  showFloorTransition(state.world.depth);
  log(`Du steigst auf Ebene ${state.world.depth} hinab.`);
  hud();
  saveCurrentSlot();
 }
}
function startCombat(m){if(phases.can(PHASES.COMBAT))phases.transition(PHASES.COMBAT);state.inCombat=true;state.activeMonster=m;ensureBuffs();el('combat').classList.remove('hidden');combatInfo();renderAbilities();updatePotionButtons();el('combat-log').textContent=`${m.name} lauert in den Schatten!`}
function combatInfo(){const m=state.activeMonster,p=state.player;el('combat-info').innerHTML=`<div><b>${escapeHtml(p.name)}</b><br>${p.hp}/${p.maxHp} TP<br>${p.mp} MP</div><div>⚔️</div><div><b>${escapeHtml(m.name)}</b><br>${m.hp}/${m.maxHp} TP</div>`}
function ensureBuffs(){const p=state.player;if(!p.buffs)p.buffs={shield:0,block:false,evade:false};if(!p.cooldowns)p.cooldowns={}}
function renderAbilities(){ensureBuffs();let bar=el('ability-bar');if(!bar){bar=document.createElement('div');bar.id='ability-bar';el('combat-buttons').after(bar);const style=document.createElement('style');style.textContent='#ability-bar{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ability-btn{flex:1 1 30%;min-width:0;padding:8px;background:#1b2030;border:1px solid #c99c42;border-radius:10px;color:#fff;font-size:12px;text-align:left}.ability-btn:disabled{opacity:.5}.ability-btn small{display:block;font-size:10px;color:#ffd54f}';document.head.append(style);}bar.innerHTML='';(ABILITIES[state.player.heroClass]||[]).forEach(ab=>{const btn=document.createElement('button');btn.type='button';btn.className='ability-btn';btn.dataset.ability=ab.id;const cd=getCooldown(state.player,ab.id);btn.innerHTML=`${ab.icon} ${ab.name}<small>${ab.mana} MP · ${cd>0?`CD ${cd}`:'Bereit'}</small>`;btn.disabled=cd>0||state.player.mp<ab.mana;btn.onclick=()=>useAbility(ab);bar.append(btn);});}
function useAbility(ab){const p=state.player,m=state.activeMonster;if(!state.inCombat||!m)return;if(getCooldown(p,ab.id)>0||p.mp<ab.mana)return;p.mp-=ab.mana;setCooldown(p,ab.id,ab.cd);const s=calculateCombatStats(),hpBefore=m.hp;const msg=ab.use(p,m,s);applyLifeSteal(p,m,hpBefore,s);el('combat-log').textContent=msg;gfx.text(msg,m.x,m.y,'#ffd54f');if(m.hp<=0)return winCombat();enemyTurn();}
function updateAbilityButtons(){document.querySelectorAll('.ability-btn').forEach(btn=>{const ab=(ABILITIES[state.player.heroClass]||[]).find(a=>a.id===btn.dataset.ability);if(!ab)return;const cd=getCooldown(state.player,ab.id);btn.disabled=cd>0||state.player.mp<ab.mana;btn.querySelector('small').textContent=`${ab.mana} MP · ${cd>0?`CD ${cd}`:'Bereit'}`;});}
function updatePotionButtons(){for(const [id,itemId,label] of [['heal','health_potion','Heil'],['mana','mana_potion','Mana']]){const b=el(id);if(!b)continue;const count=(state.player.inventory||[]).filter(x=>x?.id===itemId&&Number.isSafeInteger(x.count)&&x.count>0).reduce((n,x)=>n+x.count,0);const shortcut=id==='heal'?'3':'4';b.textContent=`[${shortcut}] ${label} · ×${count}`;b.setAttribute('aria-keyshortcuts',shortcut);b.setAttribute('aria-label',`${label==='Heil'?'Heiltrank':'Manatrank'} benutzen, Bestand ${count}`);b.title=label==='Heil'?'Heiltrank: kostet einen Zug':'Manatrank: kostet einen Zug';b.disabled=!state.inCombat||state.player.hp<=0||count===0;}}
el('attack').onclick=()=>{if(!state.inCombat)return;sound.sword();const p=state.player,m=state.activeMonster,s=calculateCombatStats(),crit=Math.random()*100<getSkillRank(state,'precision')*5;const hpBefore=m.hp;let d=Math.max(1,Math.floor(s.totalAtk-effectiveDefense(m,s)+Math.floor(Math.random()*4)));if(crit)d=Math.floor(d*1.5);m.hp-=d;applyLifeSteal(p,m,hpBefore,s);gfx.text(crit?`KRIT -${d}`:`-${d}`,m.x,m.y,crit?'#ffab91':'#ffca28');if(m.hp<=0)return winCombat();enemyTurn()};el('fire').onclick=()=>{if(!state.inCombat)return;const p=state.player,m=state.activeMonster;if(p.mp<8)return el('combat-log').textContent='Nicht genügend Mana!';p.mp-=8;sound.fire();const s=calculateCombatStats(),hpBefore=m.hp,r=getSkillRank(state,'fire_master'),d=Math.max(8,Math.floor((s.totalAtk*2-effectiveDefense(m,s)+Math.floor(Math.random()*5))*(1+.12*r)));m.hp-=d;applyLifeSteal(p,m,hpBefore,s);gfx.text(`-${d}`,m.x,m.y,'#ff7043');if(m.hp<=0)return winCombat();enemyTurn()};el('heal').onclick=()=>battlePotion(state,'health_potion',useItem,enemyTurn);el('mana').onclick=()=>battlePotion(state,'mana_potion',useItem,enemyTurn);el('flee').onclick=()=>{if(Math.random()>.4){state.inCombat=false;el('combat').classList.add('hidden');log('Du fliehst.')}else enemyTurn()};
function enemyTurn(){
 if(!state.inCombat||!state.activeMonster)return;
 const p=state.player,m=state.activeMonster,s=calculateCombatStats();
 ensureBuffs();

 if(m.dot&&m.dot.turns>0){
  m.hp-=m.dot.dmg;
  m.dot.turns--;
  gfx.text(`-${m.dot.dmg}`,m.x,m.y,'#8bc34a');
  if(m.hp<=0)return winCombat();
 }

 const action=nextMonsterAction(m);
 const finishTurn=()=>{
  combatInfo();
  hud();
  tickCooldowns(p);
  updateAbilityButtons();
 };

 if(action.kind==='charge'){
  el('combat-log').textContent=
   `${m.name} bereitet einen schweren Angriff vor! Nächster Gegnerzug: 160 % Angriff.`;
  finishTurn();
  return;
 }

 if(p.buffs.evade){
  p.buffs.evade=false;
  el('combat-log').textContent='Du weichst dem Angriff aus!';
  finishTurn();
  return;
 }
 if(p.buffs.block){
  p.buffs.block=false;
  el('combat-log').textContent='Arkanschild blockt den Angriff!';
  finishTurn();
  return;
 }
 if(Math.random()*100<getSkillRank(state,'shadowstep')*4){
  el('combat-log').textContent='Du weichst aus!';
  finishTurn();
  return;
 }

 let d=Math.max(1,
  Math.floor(m.atk*action.multiplier)-s.totalDef+Math.floor(Math.random()*3)
 );
 if(p.buffs.shield>0){
  d=Math.floor(d/2);
  p.buffs.shield--;
 }
 p.hp=Math.max(0,p.hp-d);
 sound.hurt();
 gfx.text(`-${d}`,p.x,p.y,'#f44336');
 el('combat-log').textContent=action.kind==='heavy'
  ?`${m.name}: Schwerer Angriff trifft dich für ${d}.`
  :`${m.name} trifft dich für ${d}.`;
 finishTurn();
 if(p.hp<=0)die();
}
function dropEliteLoot(monster){
 if(monster.elite!==true||Math.random()>=.30)return;

 const player=state.player,world=state.world;
 const eligible=Object.entries(ITEMS).filter(([id,item])=>
  id.startsWith('loot_')&&item.slot&&
  (item.minLevel??1)<=player.level&&
  (item.minDepth??1)<=world.depth&&
  (!item.heroClass||item.heroClass===player.heroClass)
 );
 if(!eligible.length)return;

 const slotRoll=Math.random();
 const slots=['body','offhand','head','feet','ring'];
 const slot=slotRoll<.25?'mainhand':
  slots[Math.min(4,Math.floor((slotRoll-.25)/.15))];
 const matching=eligible.filter(([,item])=>item.slot===slot);
 if(!matching.length)return;
 const highestDepth=Math.max(...matching.map(([,item])=>item.minDepth??1));
 const pool=matching.filter(([,item])=>
  (item.minDepth??1)>=Math.max(1,highestDepth-5)
 );
 const [itemId,item]=pool[Math.floor(Math.random()*pool.length)];

 let spot=null,bestDistance=Infinity;
 for(let y=1;y<(world.rows||map.rows)-1;y++){
  for(let x=1;x<(world.cols||map.cols)-1;x++){
   if(map.isWall(x,y))continue;
   if(world.chests.some(c=>c.x===x&&c.y===y))continue;
   if(world.stairs&&world.stairs.x===x&&world.stairs.y===y)continue;
   if(world.monsters.some(m=>m!==monster&&m.x===x&&m.y===y))continue;
   const distance=Math.abs(x-monster.x)+Math.abs(y-monster.y);
   if(distance<bestDistance){spot={x,y};bestDistance=distance;}
  }
 }
 // Extremfall: gestapelte Truhen statt verlorener Beute.
 if(!spot)spot={x:monster.x,y:monster.y};

 world.chests.push({
  id:crypto.randomUUID(),
  x:spot.x,y:spot.y,caps:0,item:itemId,open:false,eliteLoot:true
 });
 log(`Elitebeute: ${item.name} liegt in einer Truhe bei (${spot.x}, ${spot.y}).`);
 gfx.burst(spot.x,spot.y);
 gfx.text('ELITEBEUTE',spot.x,spot.y,'#ffd54f');
}

function winCombat(){const m=state.activeMonster;if(!state.inCombat||!m||!state.world.monsters.includes(m))return;dropEliteLoot(m);const xp=m.xp,gold=Math.floor(m.gold*(1+.10*getSkillRank(state,'gold_luck')));state.player.gold+=gold;state.player.xp+=m.xp;state.world.monsters=state.world.monsters.filter(x=>x.id!==m.id);state.inCombat=false;el('combat').classList.add('hidden');showExpPopup(m.x,m.y,xp);gfx.text(`+${xp} EP`,m.x,m.y,'#a5d6a7');log(`${m.name} besiegt. +${gold} Gold, +${xp} EP.`);if(m.id==='boss'){state.meta.gold+=25;gfx.burst(m.x,m.y);gfx.text('👑 BOSS!',m.x,m.y,'#e1bee7');log('👑 Boss besiegt! +25 Ordensgold.')}if(!state.world.monsters.length){const st=map.spawnStairsAfterClear();gfx.burst(st.x,st.y);setTimeout(()=>{const b=document.createElement('div');b.textContent='⬇️ TREPPE GEÖFFNET';b.style.cssText='position:fixed;left:50%;top:22%;transform:translate(-50%,-50%) scale(.9);z-index:9999;background:rgba(18,12,28,.94);border:2px solid #ffd54f;color:#ffd54f;padding:22px 42px;border-radius:16px;font-size:36px;font-weight:800;letter-spacing:.08em;text-shadow:0 0 18px rgba(255,213,79,.55);box-shadow:0 0 34px rgba(255,213,79,.35);pointer-events:none;opacity:0;transition:opacity .25s ease,transform .25s ease';document.body.appendChild(b);requestAnimationFrame(()=>{b.style.opacity='1';b.style.transform='translate(-50%,-50%) scale(1)'});setTimeout(()=>{b.style.opacity='0';b.style.transform='translate(-50%,-50%) scale(.95)';setTimeout(()=>b.remove(),300)},2300)},150);log('✨ Runensiegel gebrochen – Treppen in die nächste Ebene wurden geöffnet.')}else log(`🔒 ${state.world.monsters.length} Gegner verbleiben.`);if(getSkillRank(state,'bloodlust')>0){const h=Math.floor(state.player.maxHp*.05);state.player.hp=Math.min(state.player.maxHp,state.player.hp+h);log(`Blutrausch heilt ${h} TP.`)}if(getSkillRank(state,'arcane_return')>0){state.player.mp=Math.min(state.player.maxMp,state.player.mp+3);log('Arkanwiederkehr: +3 MP.')}if(state.player.xp>=state.player.nextXp){levelUpHero();return}hud();saveCurrentSlot()}
function die(){
 if(phases.is(PHASES.DEATH)||state.player.needsPreparation)return;
 if(!phases.can(PHASES.DEATH))return;
 const receipt=processRunDeath(state.player,state.meta,state.world.depth);
 if(!receipt)return;
 phases.transition(PHASES.DEATH);
 state.inCombat=false;
 state.activeMonster=null;
 sound.death();
 el('combat').classList.add('hidden');
 const stats=el('death-stats');
 stats.replaceChildren();
 for(const text of [
  `Ebene: ${receipt.depth}`,
  `Run-Gold gesichert: ${receipt.gold}`,
  `Ordensschatz: ${state.meta.gold}`,
  'Ausrüstung und Verbrauchsgegenstände verloren.',
  'Level, Skills und permanente Werte bleiben erhalten.'
 ]){
  const line=document.createElement('div');
  line.textContent=text;
  stats.append(line);
 }
 map.generate(1);
 el('death-screen').classList.remove('hidden');
 hud();

 // Kein verworfener Autosave: Todeszustand ausdrücklich schreiben.
 const snapshot=structuredClone({
  player:state.player,world:state.world,
  meta:state.meta,currentSlot:state.currentSlot
 });
 Promise.resolve(cloud.saveSlot(state.currentSlot,snapshot))
  .then(ok=>{
   if(!ok)console.warn('Todeszustand noch nicht gespeichert; Vorbereitung muss erneut speichern.');
  })
  .catch(error=>console.warn('Todeszustand speichern:',error));
}
el('btn-revive').onclick=()=>{el('death-screen').classList.add('hidden');openGame()};el('btn-back-to-slots').onclick=()=>{el('death-screen').classList.add('hidden');openSlotScreen()};el('btn-chars').onclick=()=>{saveCurrentSlot();openSlotScreen()};el('sound').onclick=()=>{sound.toggleMusic();updateMusicButtons()};el('save').onclick=saveCurrentSlot;el('logout').onclick=async()=>{if(window.firebase&&state.user)await firebase.auth().signOut();location.reload()};
window.onkeydown=e=>{if(['INPUT','TEXTAREA'].includes(e.target?.tagName))return;if(el('game').classList.contains('hidden'))return;const k=e.key.toLowerCase();const dirs={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]};if(dirs[k]){e.preventDefault();move(...dirs[k])}if(k==='e'||k===' '){e.preventDefault();interact()}};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav button').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');el(b.dataset.tab)?.classList.add('active')});
window.__rpg={move,interact,renderer:gfx};installDiscard({state,cloud,ITEMS,removeItem,hud,log});updateMusicButtons();
// 3D-Schalter im Spiel (systems/world3d-mode.js). Erst hier aufrufen, weil das
// Modul window.__rpg und damit den Renderer braucht.
import('./systems/world3d-mode.js').then(m=>m.autoInstall?.()).catch(error=>console.warn('3D-Modus:',error));

console.log('[BOOT] Spiel erfolgreich gestartet');
}catch(err){
 console.error('Boot-Fehler:',err);
 const intro=document.getElementById('intro-screen');
 if(intro){
  const msg=document.createElement('p');
  msg.style.cssText='margin-top:12px;padding:8px 12px;background:#3a1212;border:1px solid #e57373;border-radius:8px;color:#ffcdd2;font:13px/1.4 system-ui;max-width:90vw;word-break:break-word';
  msg.textContent='Startfehler: '+(err&&err.message?err.message:String(err));
  intro.appendChild(msg);
 }
}
}
if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
