// Charakter-Liste for the Betriebssteuerung: every existing account with its
// portrait, class, level and XP, filterable by name/UID, gender and class.
// Read-only view - picking a row hands the uid to createAdminPlayers.loadByUid
// so all edits happen in the single editor below the list. The list reads
// players/<uid> through the admin .read of ADMIN-ACCOUNT-RULES-TO-PUBLISH;
// names are rendered with textContent only (account data is untrusted).
import {decodeAvatar} from './avatar.mjs';
import {facePortrait} from './avatar-layers.mjs';
import {parseBuild} from './skills.mjs?v=20261128-admfull1';
import {characterProgress} from './progression.mjs?v=20261105-prestige1';

const uidPattern=/^[A-Za-z0-9_-]{8,128}$/;

const CLASS_LABELS={
 none:'OHNE BAUM',legacy:'LEGACY',assault:'ASSAULT',engineer:'ENGINEER',
 logistics:'LOGISTICS',medic:'MEDIC',recon:'RECON',airDefense:'AIR DEFENSE',
};

export function createAdminRoster({document,window,auth,db,sdk,selectPlayer}={}){
 const $=id=>document.getElementById(id);
 const required=['adminRosterSearch','adminRosterGender','adminRosterClass','adminRosterSort','adminRosterLoad','adminRosterList','adminRosterCount'];
 const methods=['onAuthStateChanged','ref','get'];
 if(!auth||!db||!required.every(id=>$(id))||!methods.every(name=>typeof sdk?.[name]==='function'))throw Error('Invalid administration roster');
 const ref=path=>sdk.ref(db,path);
 let session=null,generation=0,operation=false,loaded=false,selectedUid='';
 let rows=[];

 const isCurrent=own=>generation===own&&session===auth.currentUser;

 function classOf(data,level){
  const raw=typeof data?.skills==='string'?data.skills:'';
  if(!raw)return 'none';
  const parsed=parseBuild(raw,level);
  if(parsed?.classId)return parsed.classId;
  return 'legacy';
 }
 function currentFilters(){
  return {
   q:$('adminRosterSearch').value.trim().toLowerCase(),
   gender:$('adminRosterGender').value,
   cls:$('adminRosterClass').value,
   sort:$('adminRosterSort').value,
  };
 }
 function visibleRows(){
  const {q,gender,cls,sort}=currentFilters();
  const list=rows.map(({uid,data})=>{
   const xp=Number(data.xp)||0;
   const progress=characterProgress(xp);
   return {
    uid,
    data,
    xp,
    level:progress.level,
    clsId:classOf(data,progress.level),
    name:String(data.name||uid),
    gender:data.gender==='male'?'male':'female',
    enlisted:Number(data.enlisted)||0,
   };
  }).filter(entry=>{
   if(q&&!(entry.name.toLowerCase().includes(q)||entry.uid.toLowerCase().includes(q)))return false;
   if(gender&&entry.gender!==gender)return false;
   if(cls&&entry.clsId!==cls)return false;
   return true;
  });
  list.sort((a,b)=>{
   if(sort==='name')return a.name.localeCompare(b.name,'de')||a.uid.localeCompare(b.uid);
   if(sort==='level')return b.level-a.level||b.xp-a.xp;
   if(sort==='enlisted')return b.enlisted-a.enlisted;
   return b.xp-a.xp||b.level-a.level;
  });
  return list;
 }
 function makeTag(text,kind){
  const tag=document.createElement('span');
  tag.className='roster-tag'+(kind?' '+kind:'');
  tag.textContent=text;
  return tag;
 }
 function makeRow(entry){
  const row=document.createElement('button');
  row.type='button';
  row.className='roster-row';
  row.setAttribute('role','listitem');
  row.dataset.uid=entry.uid;
  if(entry.uid===selectedUid)row.setAttribute('aria-current','true');

  const face=document.createElement('img');
  face.className='roster-face';
  face.alt='';
  face.loading='lazy';
  const src=facePortrait(decodeAvatar(entry.data.avatar||'',entry.gender));
  if(src)face.src=src;
  else{
   face.remove?.();
  }
  const faceBox=src?face:document.createElement('span');
  faceBox.className='roster-face'+(src?'':' placeholder');
  if(!src)faceBox.textContent='–';

  const id=document.createElement('span');
  id.className='roster-id';
  const strong=document.createElement('strong');
  strong.textContent=entry.name;
  const small=document.createElement('small');
  small.textContent=`${entry.uid} · ${entry.xp} XP`;
  id.append(strong,small);

  const tags=document.createElement('span');
  tags.className='roster-tags';
  tags.append(
   makeTag(`STUFE ${entry.level}`),
   makeTag(entry.gender==='female'?'WEIBLICH':'MÄNNLICH'),
   makeTag(CLASS_LABELS[entry.clsId]||String(entry.clsId).toUpperCase(),'class'),
  );

  row.append(faceBox,id,tags);
  row.addEventListener('click',()=>{
   if(operation)return;
   selectedUid=entry.uid;
   render();
   selectPlayer?.(entry.uid);
  });
  return row;
 }
 function render(){
  const box=$('adminRosterList');
  box.innerHTML='';
  if(!loaded){
   $('adminRosterCount').textContent='';
   return;
  }
  const list=visibleRows();
  if(!list.length){
   const empty=document.createElement('p');
   empty.className='roster-empty';
   empty.textContent=rows.length
    ? 'Kein Konto passt zu den aktuellen Filtern.'
    : 'Keine Spielerkonten gefunden.';
   box.append(empty);
  }else{
   for(const entry of list)box.append(makeRow(entry));
  }
  $('adminRosterCount').textContent=`${list.length} von ${rows.length} Konten sichtbar · Zeile antippen zum Bearbeiten`;
 }
 function syncLoadButton(){
  $('adminRosterLoad').disabled=!session||operation;
 }
 async function load(){
  if(!session||operation)return;
  const own=generation;
  operation=true;
  $('adminRosterLoad').disabled=true;
  $('adminRosterCount').textContent='Liste wird geladen …';
  try{
   const snap=await sdk.get(ref('players'));
   if(!isCurrent(own))return;
   rows=Object.entries(snap?.val?.()||{})
    .filter(([uid])=>uidPattern.test(uid))
    .map(([uid,data])=>({uid,data:data||{}}));
   loaded=true;
  }catch(error){
   if(!isCurrent(own))return;
   const code=String(error?.code||error?.message||'');
   $('adminRosterCount').textContent=/permission[_ -]?denied/i.test(code)
    ?'Zugriff verweigert. Prüfe Admin-UID und die veröffentlichten Account-Rules (players/.read).'
    :'Liste konnte nicht geladen werden. Bitte erneut versuchen.';
  }finally{
   if(isCurrent(own)){
    operation=false;
    syncLoadButton();
    render();
   }
  }
 }

 $('adminRosterLoad').onclick=()=>void load();
 ['adminRosterSearch','adminRosterGender','adminRosterClass','adminRosterSort'].forEach(id=>{
  $(id).addEventListener('input',render);
  $(id).addEventListener('change',render);
 });

 const offAuth=sdk.onAuthStateChanged(auth,user=>{
  generation++;
  const own=generation;
  session=user||null;
  operation=false;
  if(!session){
   loaded=false;
   rows=[];
   selectedUid='';
  }
  if(isCurrent(own)){
   syncLoadButton();
   render();
  }
 });
 syncLoadButton();
 render();
 return Object.freeze({
  refreshIfLoaded(){if(loaded&&session)void load();},
  highlight(uid){selectedUid=String(uid||'');render();},
  stop(){generation++;offAuth?.();},
 });
}
