// Gemeinsame Kampfregeln als reiner Zustandsautomat. Nicht im Spiel aktiviert.
// Aufruf ausschließlich mit serverseitig ermittelten Gegner-/Spielerprofilen,
// konsistenten Trupp-/Sektor-/Verfügbarkeitsdaten und vertrauenswürdigem RNG.
// Dies ersetzt weder atomare Speicherung noch Auth, Journale oder Save-Vergabe.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const parts=[{hit:0.6,dmg:2},{hit:1,dmg:1},{hit:1.3,dmg:0.8},{hit:0.85,dmg:1.8}];
const BOSS_TELEGRAPHS={
 2:{kind:'plasma_barrage',title:'PLASMA-SPERRFEUER',dmgMult:1.35},
 3:{kind:'reactor_shock',title:'REAKTOR-SCHOCKWELLE',dmgMult:1.55},
};
const random=fn=>{const value=fn();if(typeof value!=='number'||!Number.isFinite(value)||value<0||value>=1)throw Error('Zufallswert ungültig.');return value;};
function validatePlayer(p){
 if(!obj(p)||!key(p.uid)||!int(p.hp,1,100000)||!int(p.maxHp,p.hp,100000)||!int(p.str,0,100)||!int(p.per,0,100)||!int(p.agi,0,100)||
  !int(p.armor,0,100000)||!int(p.damage,1,100000)||typeof p.ranged!=='boolean'||!int(p.ammo,0,1000000)||!int(p.ammoCost,0,1000)||
  !int(p.stimpacks,0,100000)||!int(p.heal,1,100000)||!int(p.crit,0,100)||!int(p.weaponPerk,0,10))throw Error('Kampfprofil ungültig.');
 if(p.ranged&&p.ammoCost<1)throw Error('Munitionsprofil ungültig.');
}
function validateEnemy(enemy){
 if(!obj(enemy)||!key(enemy.id)||typeof enemy.name!=='string'||!enemy.name||enemy.name.length>120||!int(enemy.hp,1,1000000)||!int(enemy.dmg,0,100000)||
  !(int(enemy.xp,0,1000000)||(Array.isArray(enemy.xp)&&enemy.xp.length===2&&int(enemy.xp[0],0,1000000)&&int(enemy.xp[1],enemy.xp[0],1000000)))||
  !int(enemy.loot,0,1000000)||!Array.isArray(enemy.drops)||enemy.drops.length>100)throw Error('Gegnerprofil ungültig.');
 for(const d of enemy.drops)if(!obj(d)||!key(d.id)||typeof d.c!=='number'||!Number.isFinite(d.c)||d.c<0||d.c>1)throw Error('Dropliste ungültig.');
}
function rewards(enemy,players,rng,lootPolicy){
 const xp=Array.isArray(enemy.xp)?enemy.xp[0]+Math.floor(random(rng)*(enemy.xp[1]-enemy.xp[0])):enemy.xp;
 let caps=enemy.loot?1+Math.floor(random(rng)*enemy.loot):0;
 // Kronkorken-Drops sind Währung, nicht Gegenstände; ebenfalls einmal für
 // beide würfeln, damit die bestätigte Gleichverteilung eingehalten wird.
 for(const d of enemy.drops)if(d.id==='caps'&&random(rng)<d.c)caps++;
 const individual={};
 for(const p of players){individual[p.uid]=[];for(const d of enemy.drops)if(d.id!=='caps'&&random(rng)<d.c)individual[p.uid].push(lootPolicy?lootPolicy.roll(d.id,()=>random(rng)):d.id);}
 return {xp,caps,items:individual};
}
export function startSharedCombat({id,teamId,sectorX,sectorY,enemy,players}){
 if(!key(id)||!key(teamId)||!int(sectorX,0,9)||!int(sectorY,0,9)||!Array.isArray(players)||players.length!==2)throw Error('Kampfstart ungültig.');
 validateEnemy(enemy);for(const player of players)validatePlayer(player);if(players[0].uid===players[1].uid)throw Error('Zwei Accounts erforderlich.');
 const isBoss=enemy.isBoss===true;
 return {version:1,id,teamId,sectorX,sectorY,status:'active',revision:0,turn:0,round:1,
  enemy:{...copy(enemy),maxHp:enemy.hp},players:copy(players),reward:null,lastEvent:{type:'start'},
  ...(isBoss?{bossPhase:1,bossTelegraph:null,comboArmed:null,evadingUids:[]}:{})};
}
const ALLOWED_ACTIONS=['attack','heal','flee','cover','aid','evade','taunt','mark','teamHeal'];
export function advanceSharedCombat(state,{uid,revision,action,part},rng,lootPolicy){
 if(lootPolicy!==undefined&&(!obj(lootPolicy)||typeof lootPolicy.roll!=='function'))throw Error('Beutepolitik ungültig.');
 if(!obj(state)||state.version!==1||state.status!=='active'||!Array.isArray(state.players)||state.players.length!==2||!int(state.turn,0,1)||
  !int(state.revision,0,Number.MAX_SAFE_INTEGER-1)||!int(state.round,1,1000000)||!obj(state.enemy)||!key(uid)||typeof rng!=='function'||
  revision!==state.revision||state.players[state.turn]?.uid!==uid)throw Error('Kampfzug nicht aktuell.');
 if(!ALLOWED_ACTIONS.includes(action)||action==='attack'&&!int(part,0,3)||action!=='attack'&&part!==undefined)throw Error('Kampfaktion ungültig.');
 const weakpointOpen=Boolean(state.bossTelegraph||(state.weakpointMark&&state.weakpointMark.by!==uid));
 if(action==='attack'&&part===3&&!weakpointOpen)throw Error('Kampfaktion ungültig.');
 if(action==='evade'&&state.enemy.isBoss!==true&&!state.bossTelegraph)throw Error('Kampfaktion ungültig.');
 const next=copy(state),player=next.players[next.turn],partner=next.players[next.turn===0?1:0];let event,justArmedTelegraph=false;
 if(action==='flee'){
  if(random(rng)<0.5){next.status='fled';event={type:'fled',uid};}else event={type:'flee-failed',uid};
 }else if(action==='heal'){
  if(player.stimpacks<1||player.hp>=player.maxHp)throw Error('Heilung nicht möglich.');
  player.stimpacks--;const healed=Math.min(player.heal,player.maxHp-player.hp);player.hp+=healed;event={type:'heal',uid,healed};
 }else if(action==='aid'){
  if(player.stimpacks<1||partner.hp>=partner.maxHp)throw Error('Partner-Heilung nicht möglich.');
  player.stimpacks--;const healed=Math.min(player.heal,partner.maxHp-partner.hp);partner.hp+=healed;event={type:'aid',uid,target:partner.uid,healed};
 }else if(action==='teamHeal'){
  if(player.stimpacks<1||(player.hp>=player.maxHp&&partner.hp>=partner.maxHp))throw Error('Team-Heilung nicht möglich.');
  player.stimpacks--;
  const amt=Math.max(1,Math.floor(player.heal*0.75));
  const healedSelf=Math.min(amt,player.maxHp-player.hp);player.hp+=healedSelf;
  const healedPartner=Math.min(amt,partner.maxHp-partner.hp);partner.hp+=healedPartner;
  event={type:'teamHeal',uid,healedSelf,healedPartner};
 }else if(action==='taunt'){
  const armorBonus=Math.max(4,Math.floor(player.str/2)+3);
  next.aggroGuard={uid,armorBonus};
  event={type:'taunt',uid,armorBonus};
 }else if(action==='mark'){
  next.weakpointMark={by:uid,bonusDmgPct:40,bonusHitPct:25};
  event={type:'mark',uid};
 }else if(action==='cover'){
  next.coverGuard=true;
  next.comboArmed={by:uid,bonusPct:25};
  event={type:'cover',uid};
 }else if(action==='evade'){
  next.evadingUids=[...new Set([...(Array.isArray(next.evadingUids)?next.evadingUids:[]),uid])];
  event={type:'evade',uid};
 }else{
  if(player.ranged&&player.ammo<player.ammoCost)throw Error('Munition fehlt.');
  if(player.ranged)player.ammo-=player.ammoCost;
  const comboActive=Boolean(next.comboArmed&&next.comboArmed.by!==uid);
  const markActive=Boolean(next.weakpointMark&&next.weakpointMark.by!==uid);
  const comboHitBonus=(comboActive?15:0)+(markActive?(Number(next.weakpointMark.bonusHitPct)||25):0);
  const comboDmgMult=(comboActive?(1+(Number(next.comboArmed.bonusPct)||20)/100):1)*(markActive?(1+(Number(next.weakpointMark.bonusDmgPct)||40)/100):1);
  const hitChance=Math.min(95,Math.floor((50+player.per*5)*parts[part].hit+(player.ranged?0:20)+comboHitBonus));
  if(random(rng)*100<=hitChance){
   let damage=player.damage+(player.ranged?0:Math.floor(player.str/2));damage=Math.floor(damage*(1+player.weaponPerk*0.1));
   damage*=parts[part].dmg;
   if(comboActive){damage*=comboDmgMult;next.comboArmed=null;}else if(markActive){damage*=comboDmgMult;}
   if(markActive)next.weakpointMark=null;
   const crit=random(rng)*100<=player.crit;if(crit)damage*=2;
   damage=Math.max(0,Math.floor(damage));next.enemy.hp=Math.max(0,next.enemy.hp-damage);
   let interrupted=false;
   if(next.bossTelegraph&&(part===3||crit)){
    next.bossTelegraph=null;
    interrupted=true;
   }
   if(next.enemy.isBoss===true&&next.enemy.hp>0){
    const ratio=next.enemy.hp/Math.max(1,next.enemy.maxHp);
    const prevPhase=next.bossPhase||1;
    const nextPhase=ratio<=0.33?3:(ratio<=0.66?2:1);
    next.bossPhase=Math.max(prevPhase,nextPhase);
    if(next.bossPhase>prevPhase&&!next.bossTelegraph&&!interrupted){
     const cfg=BOSS_TELEGRAPHS[next.bossPhase]||BOSS_TELEGRAPHS[2];
     next.bossTelegraph={...cfg,phase:next.bossPhase,round:next.round};
     justArmedTelegraph=true;
    }
    if(!comboActive)next.comboArmed={by:uid,bonusPct:20};
   }
   event={type:'hit',uid,part,damage,crit,...(comboActive?{combo:true}:{}),...(markActive?{marked:true}:{}),...(interrupted?{interrupted:true}:{})};
   if(next.enemy.hp===0){next.status='won';next.reward=rewards(next.enemy,next.players,rng,lootPolicy);}
  }else{
   if(comboActive)next.comboArmed=null;
   if(markActive)next.weakpointMark=null;
   event={type:'miss',uid,part};
  }
 }
 next.revision++;next.lastEvent=event;
 if(next.status==='active'){
  if(next.turn===0)next.turn=1;
  else{
   const coverActive=next.coverGuard===true;if(coverActive)delete next.coverGuard;
   const aggro=next.aggroGuard&&key(next.aggroGuard.uid)?next.aggroGuard:null;if(next.aggroGuard)delete next.aggroGuard;
   if(next.enemy.isBoss===true&&next.bossTelegraph&&!justArmedTelegraph){
    const evading=new Set(Array.isArray(next.evadingUids)?next.evadingUids:[]);
    const tg=next.bossTelegraph;
    next.bossTelegraph=null;
    next.evadingUids=[];
    const damages={};
    for(const p of next.players){
     const extraArmor=aggro&&aggro.uid===p.uid?(Number(aggro.armorBonus)||0):0;
     let dmg=Math.max(1,Math.round(next.enemy.dmg*(tg.dmgMult||1.35))-Math.floor((p.armor+extraArmor)/2));
     if(coverActive)dmg=Math.max(1,Math.floor(dmg*0.65));
     if(evading.has(p.uid))dmg=Math.max(1,Math.floor(dmg*0.25));
     p.hp=Math.max(0,p.hp-dmg);
     damages[p.uid]=dmg;
    }
    next.lastEvent={type:'boss-aoe',after:event,title:tg.title,damages};
    if(next.players.some(p=>p.hp===0))next.status='down';else{next.turn=0;next.round++;}
   }else{
    const aggroIdx=aggro?next.players.findIndex(p=>p.uid===aggro.uid):-1;
    const targetIndex=aggroIdx>=0?aggroIdx:Math.floor(random(rng)*2),target=next.players[targetIndex];
    const extraArmor=aggroIdx>=0?(Number(aggro.armorBonus)||0):0;
    const chance=coverActive?Math.max(5,85-target.agi*3-25):(85-target.agi*3);
    let damage=0;if(random(rng)*100<=chance){
     damage=Math.max(1,next.enemy.dmg-Math.floor((target.armor+extraArmor)/2));
     if(coverActive)damage=Math.max(1,Math.floor(damage*0.65));
     target.hp=Math.max(0,target.hp-damage);
    }
    next.lastEvent={type:'enemy',after:event,target:target.uid,damage,...(aggroIdx>=0?{taunted:true}:{})};
    if(target.hp===0)next.status='down';
    else{
     next.turn=0;next.round++;
     if(next.enemy.isBoss===true&&!next.bossTelegraph&&next.round%2===0){
      const cfg=BOSS_TELEGRAPHS[next.bossPhase>=3?3:2];
      next.bossTelegraph={...cfg,phase:next.bossPhase||1,round:next.round};
     }
    }
   }
  }
 }
 return next;
}
