// Konto & Charakter: the operator edits another player's account from the
// Betriebssteuerung. The page is public; only Firebase Rules authorize the
// read and the writes (ADMIN-ACCOUNT-RULES-TO-PUBLISH.json - the same admin
// UID that already guards the maintenance switch). No credentials live here.
//
// The full operator editor for one account:
//   * XP festlegen - one transaction on players/<uid>, the progression value
//     the account itself cannot lower (the player rules stay monotone);
//   * Charaktername - the name moves with its reservation: the new key is
//     checked first, then players/<uid>/name and characterNames/<key> change
//     in one multi-location update, and the old reservation is released only
//     when it still belongs to that player (Rules release: admin);
//   * Geschlecht - gender and avatar re-encode together in one update;
//   * Fähigkeiten - the V2 string is rebuilt through encodeBuild, so the
//     budget and the slot rules of core/skills.mjs stay the single authority;
//   * Look - face/hair/beard/color are re-encoded through encodeAvatar and
//     previewed with composePortrait before anything is written.
// The friend search index is not rewritten on rename: friends.mjs republishes
// the listing on the next account load (character-rename.mjs healing path).
import {validateCharacterName,characterNameKey} from './character-name.mjs?v=20261128-admfull1';
import {characterProgress} from './progression.mjs?v=20261105-prestige1';
import {parseBuild,encodeBuild,pointsSpent,pointsLeft,classNodes,MAX_CLASS_POINTS} from './skills.mjs?v=20261128-admfull1';
import {encodeAvatar,decodeAvatar} from './avatar.mjs';
import {layerOptions,facePortrait,composePortrait} from './avatar-layers.mjs';

const XP_MAX=10_000_000;
const uidPattern=/^[A-Za-z0-9_-]{8,128}$/;

export function createAdminPlayers({document,window,auth,db,sdk,onSelected=null,onSaved=null}={}){
 const $=id=>document.getElementById(id);
 const required=['adminPlayerLookup','adminPlayerLoad','adminPlayerCard','adminPlayerName','adminPlayerUid','adminPlayerMeta','adminXpInput','adminXpApply','adminNameInput','adminNameApply','adminGenderSelect','adminGenderApply','adminSkillClass','adminSkillRank','adminSkillVariant','adminSkillGrid','adminSkillApply','skillPointsLine','adminLookFace','adminLookHair','adminLookBeard','adminLookColor','adminLookApply','adminLookCanvas','adminPlayerMessage','adminPlayerConfirm','adminPlayerConfirmTitle','adminPlayerConfirmDetail','adminPlayerConfirmAction','adminPlayerConfirmCancel'];
 const methods=['onAuthStateChanged','ref','get','runTransaction','update'];
 if(!auth||!db||!required.every(id=>$(id))||!methods.every(name=>typeof sdk?.[name]==='function'))throw Error('Invalid administration player tools');
 const ref=path=>sdk.ref(db,path);
 let session=null,generation=0,target=null,operation=false,confirmKind=null,pendingXp=0,pendingName='',renameMove=null;
 let pendingGender='',pendingSkills='',pendingLook=null;
 const skillDraft={classId:'none',rank:1,variant:0,extra:Array(14).fill(0)};
 const lookState={faceId:'',hairId:'',beardId:'',colorId:''};

 const isCurrent=own=>generation===own&&session===auth.currentUser;
 function message(text){$('adminPlayerMessage').textContent=text||'';}
 function render(){
  const signedIn=!!session;
  $('adminPlayerLoad').disabled=!signedIn||operation;
  const editable=signedIn&&!operation&&!!target;
  $('adminXpApply').disabled=!editable;
  $('adminNameApply').disabled=!editable;
  $('adminGenderApply').disabled=!editable;
  $('adminSkillApply').disabled=!editable;
  $('adminLookApply').disabled=!editable;
  $('adminPlayerCard').hidden=!target;
  if(target){
   $('adminPlayerName').textContent=target.data.name||'—';
   $('adminPlayerUid').textContent=target.uid;
   const xp=Number(target.data.xp)||0,progress=characterProgress(xp);
   const bits=[`${xp} XP`, `LEVEL ${progress.level}`, `${progress.current} / ${progress.required} XP bis Level ${progress.level+1}`];
   if(target.data.gender)bits.push(String(target.data.gender).toUpperCase());
   if(target.data.enlisted)bits.push(`DIENSTSEIT ${target.data.enlisted}`);
   $('adminPlayerMeta').textContent=bits.join(' · ');
   if(document.activeElement!==$('adminXpInput'))$('adminXpInput').value=String(xp);
   if(document.activeElement!==$('adminNameInput'))$('adminNameInput').value=target.data.name||'';
  }
 }
 function setTarget(uid,data){
  target={uid,data:data||{}};
  syncGenderEditor();syncSkillEditor();syncLookEditor();
  render();
 }
 function clearTarget(){target=null;render();}

 async function loadByUid(uid){
  if(!session||operation||!uidPattern.test(String(uid||'')))return;
  operation=true;message('Konto wird geladen …');render();
  try{
   const snap=await sdk.get(ref(`players/${uid}`));
   if(!isCurrent(generation))return;
   if(!snap?.exists?.()){message('Kein Spielerkonto unter dieser UID gefunden.');clearTarget();return;}
   setTarget(uid,snap.val());
   message(`Geladen: ${snap.val()?.name||uid}.`);
   onSelected?.(uid);
  }catch(error){
   if(!isCurrent(generation))return;
   const code=String(error?.code||error?.message||'');
   message(/permission[_ -]?denied/i.test(code)
    ?'Zugriff verweigert. Prüfe Admin-UID und die veröffentlichten Account-Rules.'
    :'Spieler konnte nicht geladen werden. Bitte erneut versuchen.');
  }finally{
   if(isCurrent(generation)){operation=false;render();}
  }
 }

 async function load(){
  if(!session||operation)return;
  const typed=$('adminPlayerLookup').value.trim();
  if(!typed){message('Charaktername oder UID eingeben.');return;}
  operation=true;message('Spieler wird gesucht …');render();
  try{
   let uid=null;
   if(uidPattern.test(typed)&&!typed.includes(' '))uid=typed;
   else{
    const key=characterNameKey(typed);
    const snap=await sdk.get(ref(`characterNames/${key}`));
    const claim=snap?.val?.();
    if(!isCurrent(generation))return;
    if(!claim?.uid){message('Kein Charakter unter diesem Namen gefunden. Reservierungen existieren nur für Namen seit der Veröffentlichung des Index - sonst die UID verwenden.');clearTarget();return;}
    uid=claim.uid;
   }
   const snap=await sdk.get(ref(`players/${uid}`));
   if(!isCurrent(generation))return;
   if(!snap?.exists?.()){message('Kein Spielerkonto unter dieser UID gefunden.');clearTarget();return;}
   setTarget(uid,snap.val());
   message(`Geladen: ${snap.val()?.name||uid}.`);
  }catch(error){
   if(!isCurrent(generation))return;
   clearTarget();
   const code=String(error?.code||error?.message||'');
   message(/permission[_ -]?denied/i.test(code)
    ?'Zugriff verweigert. Prüfe Admin-UID und die veröffentlichten Account-Rules (ADMIN-ACCOUNT-RULES-TO-PUBLISH.json).'
    :'Spieler konnte nicht geladen werden. Bitte erneut versuchen.');
  }finally{
   if(isCurrent(generation)){operation=false;render();}
  }
 }

 function matchOption(list,id,fallback){
  if(!list?.length)return fallback||'';
  return list.find(o=>o.id===id)?.id??fallback??list[0].id;
 }
 function syncGenderEditor(){
  if(!target)return;
  const g=target.data.gender==='male'?'male':'female';
  $('adminGenderSelect').value=g;
 }
 function skillLevel(){
  return characterProgress(Number(target?.data?.xp)||0).level;
 }
 function syncSkillEditor(){
  if(!target)return;
  const level=skillLevel();
  const build=parseBuild(target.data.skills??'',level);
  skillDraft.classId=build.classId??'none';
  skillDraft.rank=build.rank??1;
  skillDraft.variant=build.variant??0;
  skillDraft.extra=Array.from({length:14},(_,i)=>build.extra?.[i]?1:0);
  $('adminSkillClass').value=skillDraft.classId;
  $('adminSkillRank').value=String(skillDraft.rank);
  $('adminSkillVariant').value=String(skillDraft.variant);
  renderSkillGrid();updateSkillPoints();
 }
 function updateSkillPoints(){
  const level=skillLevel();
  const draft={classId:skillDraft.classId,rank:skillDraft.rank,variant:skillDraft.variant,extra:skillDraft.extra};
  const spent=skillDraft.classId==='none'?0:pointsSpent(draft);
  const left=skillDraft.classId==='none'?0:pointsLeft(draft,level);
  const cap=Math.min(MAX_CLASS_POINTS,Math.max(0,level-1));
  $('skillPointsLine').textContent=skillDraft.classId==='none'
   ? `Keine Klasse gewählt. Stufe ${level} erlaubt bis ${cap} Punkte.`
   : `Budget ${spent}/${cap} Punkte bei Stufe ${level} · noch frei: ${left}`;
 }
 function renderSkillGrid(){
  const grid=$('adminSkillGrid');
  grid.innerHTML='';
  if(skillDraft.classId==='none'){
   const note=document.createElement('p');
   note.className='player-note';
   note.textContent='Wähle oben eine Klasse, um die14 Knoten zu sehen und zu verteilen.';
   grid.append(note);
   return;
  }
  const nodes=classNodes(skillDraft.classId);
  nodes.forEach((node,i)=>{
   const label=document.createElement('label');
   label.className='skill-node';
   const box=document.createElement('input');
   box.type='checkbox';
   box.checked=!!skillDraft.extra[i];
   box.addEventListener('change',()=>{
    skillDraft.extra[i]=box.checked?1:0;
    if(!box.checked&&skillDraft.variant===1&&i===0){skillDraft.variant=0;$('adminSkillVariant').value='0';}
    if(!box.checked&&skillDraft.variant===2&&i===1){skillDraft.variant=0;$('adminSkillVariant').value='0';}
    updateSkillPoints();
   });
   const text=document.createElement('span');
   const slot=document.createElement('span');
   slot.className='slot';
   slot.textContent=`SLOT ${node.slot+1} · ${String(node.kind||'').toUpperCase()} `;
   text.append(slot,document.createTextNode(node.name||`Knoten ${node.slot+1}`));
   label.append(box,text);
   grid.append(label);
  });
 }
 function syncLookEditor(){
  if(!target)return;
  const gender=target.data.gender==='male'?'male':'female';
  const opts=layerOptions(gender);
  const cur=decodeAvatar(target.data.avatar||'',gender);
  const fill=(id,list,curId,{empty=false}={})=>{
   const select=$(id);
   select.innerHTML='';
   if(empty){
    const option=document.createElement('option');
    option.value='';
    option.textContent='OHNE';
    select.append(option);
   }
   for(const entry of list){
    const option=document.createElement('option');
    option.value=entry.id;
    option.textContent=String(entry.label||entry.id).toUpperCase();
    select.append(option);
   }
   select.value=list.some(o=>o.id===curId)?curId:(empty?'':(list[0]?.id||''));
   return select.value;
  };
  lookState.faceId=fill('adminLookFace',opts.faces,cur.faceId);
  lookState.hairId=fill('adminLookHair',opts.hairs,cur.hairId,{empty:true});
  lookState.colorId=fill('adminLookColor',opts.colors,cur.colorId,{empty:true});
  lookState.beardId=fill('adminLookBeard',opts.beards,cur.beardId,{empty:true});
  void renderLookPreview();
 }
 async function renderLookPreview(){
  if(!target)return;
  const spec={gender:target.data.gender==='male'?'male':'female',...lookState};
  try{await composePortrait($('adminLookCanvas'),spec,96);}catch{ /* preview only */ }
 }

 function confirm(kind,title,detail,action){
  if(!target||operation)return;
  confirmKind=kind;
  $('adminPlayerConfirmTitle').textContent=title;
  $('adminPlayerConfirmDetail').textContent=detail;
  $('adminPlayerConfirmAction').textContent=action;
  $('adminPlayerConfirmAction').className=kind==='xp'?'danger':'primary';
  $('adminPlayerConfirm').showModal();
  $('adminPlayerConfirmCancel').focus();
 }
 function closeConfirm(){$('adminPlayerConfirm').close();confirmKind=null;}
 $('adminPlayerConfirmCancel').onclick=closeConfirm;
 $('adminPlayerConfirm').addEventListener('cancel',()=>{confirmKind=null;});

 $('adminPlayerLoad').onclick=()=>void load();
 $('adminPlayerLookup').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();void load();}});

 $('adminXpApply').onclick=()=>{
  if(!target||operation)return;
  const raw=$('adminXpInput').value.trim(),xp=Number(raw);
  if(!raw||!Number.isInteger(xp)||xp<0||xp>XP_MAX){message(`XP muss eine ganze Zahl zwischen0 und ${XP_MAX} sein.`);return;}
  confirm('xp','XP dieses Kontos festlegen?',
   `${target.data.name} (${target.uid}) erhält ${xp} XP - aktuell ${Number(target.data.xp)||0}. Der Wert kann beim Spieler nicht sinken; hier ist er beliebig setzbar.`,
   'XP ANWENDEN');
  pendingXp=xp;
 };
 $('adminNameApply').onclick=()=>{
  if(!target||operation)return;
  const check=validateCharacterName($('adminNameInput').value);
  if(!check.ok){message(check.reason==='length'?'Der Name muss2–24 Zeichen haben.':'Dieser Name kann nicht verwendet werden.');return;}
  if(check.name===(target.data.name||'')){message('Das ist der aktuelle Name.');return;}
  void (async()=>{
   try{
    const key=characterNameKey(check.name);
    const snap=await sdk.get(ref(`characterNames/${key}`));
    const claim=snap?.val?.();
    if(!isCurrent(generation))return;
    if(claim?.uid&&claim.uid!==target.uid){message('Dieser Name ist bereits von einem anderen Konto belegt.');return;}
    let oldKey=null;
    try{oldKey=characterNameKey(target.data.name||'');}catch{oldKey=null;}
    let oldOwned=false;
    if(oldKey&&oldKey!==key){
     const oldSnap=await sdk.get(ref(`characterNames/${oldKey}`));
     oldOwned=oldSnap?.val?.()?.uid===target.uid;
    }
    if(!isCurrent(generation))return;
    pendingName=check.name;
    confirm('name','Charaktername ändern?',
     `${target.data.name||'—'} wird zu ${check.name}${oldOwned?', die alte Reservierung wird freigegeben':''}. Die Freunde-Liste stellt sich beim nächsten Konto-Laden selbst um.`,
     'NAME ÄNDERN');
    // Stash for the confirm action.
    renameMove={uid:target.uid,key,oldKey:oldOwned?oldKey:null};
   }catch(error){
    if(!isCurrent(generation))return;
    const code=String(error?.code||error?.message||'');
    message(/permission[_ -]?denied/i.test(code)
     ?'Zugriff verweigert. Prüfe die Account-Rules - characterNames ist Admin-only.'
     :'Name konnte nicht geprüft werden. Nichts wurde geändert.');
   }
  })();
 };

 $('adminGenderSelect').addEventListener('change',()=>{ /* applied via confirm */ });
 $('adminGenderApply').onclick=()=>{
  if(!target||operation)return;
  const next=$('adminGenderSelect').value;
  if(next!=='female'&&next!=='male'){message('Geschlecht muss female oder male sein.');return;}
  if(next===(target.data.gender==='male'?'male':'female')){message('Das ist das aktuelle Geschlecht.');return;}
  confirm('gender','Geschlecht ändern?',
   `${target.data.name||target.uid} wechselt zu ${next==='female'?'weiblich':'männlich'}. Das Gesicht wird für das neue Geschlecht neu kodiert; Skillpunkte und XP bleiben unverändert.`,
   'GESCHLECHT ÄNDERN');
  pendingGender=next;
 };
 $('adminSkillClass').onchange=()=>{
  skillDraft.classId=$('adminSkillClass').value;
  skillDraft.extra=Array(14).fill(0);
  skillDraft.variant=0;$('adminSkillVariant').value='0';
  renderSkillGrid();updateSkillPoints();
 };
 $('adminSkillRank').onchange=()=>{
  skillDraft.rank=Number($('adminSkillRank').value)||1;
  updateSkillPoints();
 };
 $('adminSkillVariant').onchange=()=>{
  const value=Number($('adminSkillVariant').value)||0;
  skillDraft.variant=value;
  if(value===1)skillDraft.extra[0]=1;
  if(value===2)skillDraft.extra[1]=1;
  renderSkillGrid();updateSkillPoints();
 };
 $('adminSkillApply').onclick=()=>{
  if(!target||operation)return;
  const level=skillLevel();
  const draft={classId:skillDraft.classId,rank:skillDraft.rank,variant:skillDraft.variant,extra:skillDraft.extra};
  const cap=Math.min(MAX_CLASS_POINTS,Math.max(0,level-1));
  const spent=draft.classId==='none'?0:pointsSpent(draft);
  if(spent>cap){message(`Zu viele Punkte: ${spent} gesetzt, Stufe ${level} erlaubt ${cap}.`);return;}
  const value=encodeBuild(draft);
  confirm('skills','Fähigkeiten anwenden?',
   `${target.data.name||target.uid} bekommt den Build ${value} (${spent}/${cap} Punkte bei Stufe ${level}). Der String folgt dem V2-Format der Veröffentlichung.`,
   'SKILLS ANWENDEN');
  pendingSkills=value;
 };
 ['adminLookFace','adminLookHair','adminLookBeard','adminLookColor'].forEach(id=>{
  $(id).addEventListener('change',()=>{
   lookState.faceId=$('adminLookFace').value;
   lookState.hairId=$('adminLookHair').value;
   lookState.beardId=$('adminLookBeard').value;
   lookState.colorId=$('adminLookColor').value;
   void renderLookPreview();
  });
 });
 $('adminLookApply').onclick=()=>{
  if(!target||operation)return;
  if(!lookState.faceId){message('Ein Gesicht muss gewählt sein.');return;}
  confirm('look','Gesicht anwenden?',
   `${target.data.name||target.uid}: die Porträt-Layer werden wie in der Vorschau neu geschrieben (Gesicht, Frisur, Bart, Farbe).`,
   'LOOK ANWENDEN');
  pendingLook={...lookState};
 };

 $('adminPlayerConfirmAction').onclick=async()=>{
  const kind=confirmKind;
  if(!kind||!target||operation)return;
  if(kind==='xp'){
   const xp=pendingXp,uid=target.uid,own=generation;
   closeConfirm();operation=true;message('XP werden geschrieben …');render();
   try{
    const result=await sdk.runTransaction(ref(`players/${uid}`),current=>{
     if(!current)return;
     return {...current,xp};
    },{applyLocally:false});
    if(!isCurrent(own))return;
    if(!result?.committed){message('XP wurden nicht bestätigt. Nichts wurde geändert.');return;}
    const snap=await sdk.get(ref(`players/${uid}`));
    if(!isCurrent(own))return;
    if(snap?.exists())setTarget(uid,snap.val());
    message(`XP gesetzt: ${xp}.`);
    onSaved?.(uid);
   }catch(error){
    if(!isCurrent(own))return;
    const code=String(error?.code||error?.message||'');
    message(/permission[_ -]?denied/i.test(code)
     ?'Zugriff verweigert. Prüfe Admin-UID und die veröffentlichten Account-Rules.'
     :'XP konnten nicht geschrieben werden. Bitte erneut versuchen.');
   }finally{
    if(isCurrent(own)){operation=false;render();}
   }
   return;
  }
  if(kind==='name'){
   const move=renameMove;
   if(!move||!move.key){closeConfirm();return;}
   const own=generation,uid=move.uid;
   closeConfirm();operation=true;message('Name wird geschrieben …');render();
   try{
    const update={[`players/${uid}/name`]:pendingName,[`characterNames/${move.key}`]:{uid}};
    if(move.oldKey)update[`characterNames/${move.oldKey}`]=null;
    await sdk.update(ref('/'),update);
    if(!isCurrent(own))return;
    const snap=await sdk.get(ref(`players/${uid}`));
    if(!isCurrent(own))return;
    if(snap?.exists())setTarget(uid,snap.val());
    message(`Name geändert: ${pendingName}.`);
    onSaved?.(uid);
   }catch(error){
    if(!isCurrent(own))return;
    const code=String(error?.code||error?.message||'');
    message(/permission[_ -]?denied/i.test(code)
     ?'Zugriff verweigert. Prüfe die Account-Rules - name und characterNames sind Admin-only.'
     :'Name konnte nicht geschrieben werden. Nichts wurde bestätigt - bitte erneut prüfen.');
   }finally{
    renameMove=null;
    if(isCurrent(own)){operation=false;render();}
   }
   return;
  }
  if(kind==='gender'){
   const gender=pendingGender,uid=target.uid,own=generation;
   closeConfirm();operation=true;message('Geschlecht wird geschrieben …');render();
   try{
    const opts=layerOptions(gender);
    const cur=decodeAvatar(target.data.avatar||'',target.data.gender||'female');
    const avatar=encodeAvatar({
     gender,
     faceId:matchOption(opts.faces,cur.faceId),
     hairId:cur.hairId?matchOption(opts.hairs,cur.hairId):null,
     beardId:gender==='male'&&cur.beardId?matchOption(opts.beards,cur.beardId):null,
     colorId:cur.colorId?matchOption(opts.colors,cur.colorId):null,
    });
    await sdk.update(ref(`players/${uid}`),{gender,avatar});
    if(!isCurrent(own))return;
    const snap=await sdk.get(ref(`players/${uid}`));
    if(!isCurrent(own))return;
    if(snap?.exists())setTarget(uid,snap.val());
    message(`Geschlecht geändert: ${gender}.`);
    onSaved?.(uid);
   }catch(error){
    if(!isCurrent(own))return;
    const code=String(error?.code||error?.message||'');
    message(/permission[_ -]?denied/i.test(code)
     ?'Zugriff verweigert. Prüfe die Account-Rules - Gender ist Admin-frei schaltbar, Spieler bleiben unveränderlich.'
     :'Geschlecht konnte nicht geschrieben werden. Bitte erneut versuchen.');
   }finally{
    pendingGender='';
    if(isCurrent(own)){operation=false;render();}
   }
   return;
  }
  if(kind==='skills'){
   const value=pendingSkills,uid=target.uid,own=generation;
   closeConfirm();operation=true;message('Fähigkeiten werden geschrieben …');render();
   try{
    await sdk.update(ref(`players/${uid}`),{skills:value});
    if(!isCurrent(own))return;
    const snap=await sdk.get(ref(`players/${uid}`));
    if(!isCurrent(own))return;
    if(snap?.exists())setTarget(uid,snap.val());
    message(`Skills gesetzt: ${value}.`);
    onSaved?.(uid);
   }catch(error){
    if(!isCurrent(own))return;
    const code=String(error?.code||error?.message||'');
    message(/permission[_ -]?denied/i.test(code)
     ?'Zugriff verweigert. Prüfe die Account-Rules - skills folgen dem V2-Format.'
     :'Skills konnten nicht geschrieben werden. Bitte erneut versuchen.');
   }finally{
    pendingSkills='';
    if(isCurrent(own)){operation=false;render();}
   }
   return;
  }
  if(kind==='look'){
   const look=pendingLook,uid=target.uid,own=generation;
   if(!look){closeConfirm();return;}
   closeConfirm();operation=true;message('Look wird geschrieben …');render();
   try{
    const gender=target.data.gender==='male'?'male':'female';
    const avatar=encodeAvatar({
     gender,
     faceId:look.faceId,
     hairId:look.hairId||null,
     beardId:look.beardId||null,
     colorId:look.colorId||null,
    });
    await sdk.update(ref(`players/${uid}`),{avatar});
    if(!isCurrent(own))return;
    const snap=await sdk.get(ref(`players/${uid}`));
    if(!isCurrent(own))return;
    if(snap?.exists())setTarget(uid,snap.val());
    message('Look aktualisiert.');
    onSaved?.(uid);
   }catch(error){
    if(!isCurrent(own))return;
    const code=String(error?.code||error?.message||'');
    message(/permission[_ -]?denied/i.test(code)
     ?'Zugriff verweigert. Prüfe die Account-Rules - avatar folgt dem Format der Veröffentlichung.'
     :'Look konnte nicht geschrieben werden. Bitte erneut versuchen.');
   }finally{
    pendingLook=null;
    if(isCurrent(own)){operation=false;render();}
   }
   return;
  }
  closeConfirm();
 };

 const offAuth=sdk.onAuthStateChanged(auth,user=>{
  generation++;
  const own=generation;
  session=user||null;
  operation=false;confirmKind=null;renameMove=null;pendingGender='';pendingSkills='';pendingLook=null;
  if($('adminPlayerConfirm').open)$('adminPlayerConfirm').close();
  if(!session)clearTarget();
  render();
  if(!session)message('');
 });
 render();
 return Object.freeze({loadByUid,stop(){generation++;offAuth?.();if($('adminPlayerConfirm').open)$('adminPlayerConfirm').close();}});
}
