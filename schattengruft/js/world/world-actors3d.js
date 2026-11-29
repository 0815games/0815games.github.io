import {getWeaponVisual} from './character.js';

const SUPPORTED=new Set([
 'goblin','skeleton','rat','slime','bat','lord',
 'spider','zombie','wraith','imp','golem','demon'
]);

export function figureKind(value,hero){
 if(hero){
  return ['warrior','mage','rogue'].includes(value.heroClass)
   ?value.heroClass:'warrior';
 }
 return value.id==='boss'||value.key==='lord'
  ?'lord':value.shape||value.key||'goblin';
}

export function equipmentVisual(value){
 const e=value.equipped||{};
 return {
  weapon:getWeaponVisual(e.mainhand),
  helmet:!!e.head,
  armor:!!e.body,
  boots:!!e.feet,
  shield:!!e.offhand,
  ring:!!e.ring
 };
}

export function figureSignature(value,hero){
 return JSON.stringify(hero
  ?[figureKind(value,true),value.equipped||{}]
  :[
    figureKind(value,false),
    value.color||'',
    value.elite===true
   ]
 );
}

function color(value,fallback){
 return typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value)
  ?parseInt(value.slice(1),16):fallback;
}

export function createFigureFactory(T){
 const geometries=new Map(),materials=new Map();
 let closed=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');

 function geo(type,...args){
  const key=type+JSON.stringify(args);
  if(!geometries.has(key)){
   geometries.set(key,new T[type](...args));
  }
  return geometries.get(key);
 }

 function material(c,metal=0,glow=0){
  const key=[c,metal,glow].join(':');
  if(!materials.has(key)){
   materials.set(key,new T.MeshStandardMaterial({
    color:c,
    metalness:metal,
    roughness:metal?.47:.87,
    emissive:glow,
    emissiveIntensity:glow?.55:0
   }));
  }
  return materials.get(key);
 }

 function mesh(parent,type,args,mat,x=0,y=0,z=0,name=''){
  const m=new T.Mesh(geo(type,...args),mat);
  m.position.set(x,y,z);
  m.castShadow=true;
  m.receiveShadow=true;
  m.name=name;
  parent.add(m);
  return m;
 }

 const box=(p,w,h,d,m,x=0,y=0,z=0,name='')=>
  mesh(p,'BoxGeometry',[w,h,d],m,x,y,z,name);

 const ball=(p,r,m,x=0,y=0,z=0,name='')=>
  mesh(p,'SphereGeometry',[r,10,8],m,x,y,z,name);

 function pivot(parent,x=0,y=0,z=0){
  const g=new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
 }

 function humanoid(root,value,kind,hero){
  const core=pivot(root);
  const facing=pivot(core);
  const legs=[],arms=[];

  const equipment=hero
   ?equipmentVisual(value)
   :{weapon:kind==='skeleton'?'sword':'club'};

  const cloth=material(
   kind==='mage'?0x51426f:
   kind==='rogue'?0x283a42:
   kind==='skeleton'?0x655d53:0x615344
  );

  const skin=material(
   kind==='skeleton'?0xc9c9b7:
   kind==='goblin'?color(value.color,0x78916b):0xc4a083
  );

  const steel=material(0x8fa2aa,.65);
  const bronze=material(0xba9963,.55);
  const dark=material(0x17242a);

  box(
   facing,kind==='skeleton'?.18:.32,.38,.19,
   hero&&equipment.armor?steel:cloth,
   0,.69,0,'torso'
  );

  if(kind==='mage'){
   mesh(
    facing,'ConeGeometry',[.26,.55,8],
    cloth,0,.34,0,'robe'
   );
   const trim=mesh(
    facing,'CylinderGeometry',[.24,.24,.035,8],
    bronze,0,.085,0
   );
   trim.castShadow=false;
  }else if(kind==='rogue'){
   box(
    facing,.34,.37,.025,dark,
    0,.64,-.13,'cloak'
   );
   box(
    facing,.055,.32,.225,bronze,
    .04,.7,.01,'belt-strap'
   ).rotation.z=-.55;
  }

  box(facing,.35,.055,.215,bronze,0,.52,.01,'belt');

  for(const sign of [-1,1]){
   const leg=pivot(facing,sign*.09,.48,0);
   legs.push(leg);

   mesh(
    leg,'CylinderGeometry',
    [
     kind==='skeleton'?.03:.052,
     kind==='skeleton'?.03:.048,
     .32,6
    ],
    kind==='skeleton'?skin:cloth,
    0,-.16,0
   );

   box(
    leg,.13,.12,.22,
    hero&&equipment.boots?steel:dark,
    0,-.36,.035,'boot'
   );

   const arm=pivot(facing,sign*.235,.86,0);
   arms.push(arm);

   ball(
    arm,.082,hero&&equipment.armor?steel:cloth,
    0,0,0,'shoulder'
   );

   mesh(
    arm,'CylinderGeometry',
    [
     kind==='skeleton'?.027:.04,
     kind==='skeleton'?.027:.038,
     .28,6
    ],
    kind==='skeleton'?skin:cloth,
    0,-.15,0
   );

   ball(arm,.048,skin,0,-.31,.01,'hand');
  }

  const head=pivot(facing,0,1.03,0);

  if(kind==='rogue'){
   ball(head,.165,dark,0,.015,-.035,'hood');
  }

  ball(
   head,.128,skin,
   0,.02,kind==='rogue'?.055:.015,'head'
  );

  for(const sign of [-1,1]){
   ball(
    head,.014,
    material(
     0x20313a,0,kind==='skeleton'?0x222a20:0
    ),
    sign*.047,.04,kind==='rogue'?.17:.135,'eye'
   );
  }

  if(kind==='rogue'){
   box(head,.21,.065,.035,dark,0,-.025,.16,'mask');
  }

  if(kind==='goblin'){
   for(const sign of [-1,1]){
    const ear=mesh(
     head,'ConeGeometry',[.067,.18,4],
     skin,sign*.16,.035,.01,'ear'
    );
    ear.rotation.z=sign*-1.1;
   }
   root.scale.set(.8,.8,.8);
  }

  if(kind==='skeleton'){
   for(let i=0;i<3;i++){
    box(
     facing,.25,.025,.055,skin,
     0,.62+i*.065,.13,'rib'
    );
   }
  }

  if(hero&&equipment.helmet){
   ball(head,.145,steel,0,.085,-.035,'helmet');
   box(
    head,.30,.04,.19,steel,
    0,.08,.05,'helmet-rim'
   );
   box(
    head,.025,.14,.035,steel,
    0,.005,.15,'noseguard'
   );
  }else if(kind==='mage'){
   mesh(
    head,'ConeGeometry',[.16,.3,8],
    cloth,0,.26,0,'hat'
   );
   mesh(
    head,'CylinderGeometry',[.21,.21,.025,10],
    bronze,0,.11,0,'hat-brim'
   );
  }else if(kind==='warrior'){
   ball(
    head,.13,material(0x49392f),
    0,.095,-.035,'hair'
   );
  }

  const hand=pivot(arms[1],0,-.31,.04);

  if(equipment.weapon==='staff'){
   mesh(
    hand,'CylinderGeometry',[.022,.027,.85,6],
    material(0x79563a),0,.03,0,'staff'
   );
   mesh(
    hand,'OctahedronGeometry',[.075,0],
    material(0xab95dd,.15,0x6f55a8),
    0,.51,0,'crystal'
   );
  }else if(equipment.weapon==='club'){
   mesh(
    hand,'CylinderGeometry',[.027,.025,.34,6],
    material(0x785c3a),0,.12,0,'club'
   );
   ball(hand,.075,material(0x655c4e),0,.30,0);
  }else if(equipment.weapon!=='none'){
   const length=equipment.weapon==='dagger'?.23:.43;
   const blade=equipment.weapon==='runic'
    ?material(0xb3e6e9,.55,0x316878):steel;

   box(
    hand,.035,length,.025,blade,
    0,.04+length/2,0,'blade'
   );
   mesh(
    hand,'ConeGeometry',[.028,.085,4],
    blade,0,.04+length+.035,0,'blade-tip'
   );
   box(hand,.15,.025,.04,bronze,0,.025,0,'guard');
   box(
    hand,.035,.13,.035,material(0x78533a),
    0,-.05,0,'grip'
   );
  }

  if(hero&&equipment.shield){
   const shield=pivot(arms[0],0,-.21,.08);
   const plate=mesh(
    shield,'CylinderGeometry',[.17,.145,.045,6],
    steel,0,0,0,'shield'
   );
   plate.rotation.x=Math.PI/2;
   ball(shield,.04,bronze,0,0,.045,'shield-boss');
  }

  if(hero&&equipment.ring){
   ball(
    arms[1],.023,
    material(
     value.equipped?.ring==='obsidian_ring'
      ?0xa582c7:0xc96d70,
     .3
    ),
    .035,-.31,.055,'ring'
   );
  }

  return {
   core,facing,legs,arms,
   height:kind==='goblin'?1.08:1.4,
   style:'humanoid'
  };
 }

 function lord(root,value){
  // Schattenfurst: grosse, bedrohliche menschliche Gestalt mit Umhang,
  // Krone und Schwwert. Nutzt die gleiche Animations-Schnittstelle wie die
  // humanoiden Figuren (core/facing/legs/arms), damit die Lauf- und
  // Treffer-Animationen unchanged bleiben.
  const core=pivot(root);
  const facing=pivot(core);
  const legs=[],arms=[];

  const accent=color(value.color,0x9c27b0);
  const cloth=material(0x241a2e);
  const steel=material(0x3d4050,.55);
  const dark=material(0x15101c);
  const gold=material(0xc9a86a,.7);
  const glow=material(accent,0,.7);

  // Umhang hinter dem Korper.
  box(
   facing,.5,.85,.03,dark,
   0,.75,-.21,'cloak'
  );

  box(
   facing,.46,.42,.24,
   steel,0,.72,0,'torso'
  );
  box(facing,.48,.05,.26,gold,0,.53,0,'belt');
  for(let i=0;i<3;i++){
   box(facing,.4,.025,.06,accent,0,.66-i*.06,.15,'sash');
  }

  for(const sign of[-1,1]){
   const leg=pivot(facing,sign*.11,.48,0);
   legs.push(leg);
   mesh(
    leg,'CylinderGeometry',[.06,.05,.34,6],dark,0,-.17,0
   );
   box(leg,.14,.12,.23,steel,0,-.37,.04,'boot');
  }

  for(const sign of[-1,1]){
   const arm=pivot(facing,sign*.27,.9,0);
   arms.push(arm);
   mesh(
    arm,'CylinderGeometry',[.05,.045,.3,6],steel,0,-.16,0
   );
   ball(arm,.055,dark,0,-.33,.01,'hand');
  }

  const head=pivot(facing,0,1.28,0);
  ball(head,.15,material(0x8a7080),0,.02,.01,'head');

  // Krone: drei Zacken mit Glochtipps.
  for(let i=0;i<3;i++){
   const a=(i-1)*.55;
   mesh(
    head,'ConeGeometry',[.035,.13,4],gold,
    Math.sin(a)*.1,.16,Math.cos(a)*.1,'crown-spike'
   ).rotation.z=a;
  }
  const band=mesh(
   head,'TorusGeometry',[.155,.018,6,20],gold,0,.06,0,'crown-band'
  );
  band.rotation.x=Math.PI/2;

  // Leuchtende Augen.
  for(const sign of[-1,1]){
   ball(
    head,.02,glow,
    sign*.055,.045,.14,'eye'
   );
  }

  // Grosses Schwerter in der rechten Hand.
  const hand=pivot(arms[1],0,-.33,.05);
  box(hand,.05,.85,.04,steel,0,.42,0,'blade');
  mesh(
   hand,'ConeGeometry',[.035,.12,4],steel,0,.94,0,'blade-tip'
  );
  box(hand,.22,.04,.05,gold,0,.32,0,'guard');
  box(hand,.05,.16,.05,dark,0,.24,0,'grip');

  return {
   core,facing,legs,arms,height:1.75,
   style:'lord'
  };
 }

 // Spinne: acht Beine, bauchiger Korper mit Kopf und Augen.
 function spiderRig(root,value){
  const core=pivot(root),facing=pivot(core);
  const legs=[];
  const body=material(color(value.color,0x4e342e));
  const dark=material(0x1a1210);
  const eye=material(0xff5b3a,0,0x8a1a00);

  const abdomen=ball(
   facing,.2,body,0,.22,0,'abdomen'
  );
  abdomen.scale.set(1,.85,1.25);
  ball(facing,.13,body,0,.24,.19,'thorax');
  ball(facing,.08,body,0,.2,.32,'head');

  for(const sign of[-1,1]){
   for(const z of[-.16,0,.16]){
    const leg=pivot(facing,sign*.1,.24,z*.9);
    legs.push(leg);
    mesh(
     leg,'CylinderGeometry',[.022,.016,.34,5],
     dark,0,-.17,-.12
    ).rotation.z=sign*.5;
    mesh(
     leg,'CylinderGeometry',[.016,.012,.2,5],
     dark,0,-.34,.12
    );
   }
  }

  ball(facing,.018,eye,.05,.26,.34,'eye');
  ball(facing,.018,eye,-.05,.26,.34,'eye');

  return{core,facing,legs,arms:[],height:.5,style:'spider'};
 }

 // Uberwucherer: humanoide, verweste Gestalt mit herabhangenden Armen.
 function zombieRig(root,value){
  const core=pivot(root),facing=pivot(core);
  const legs=[],arms=[];
  const skin=material(color(value.color,0x7cb342));
  const cloth=material(0x4a4030);
  const dark=material(0x1c2018);
  const red=material(0x8a1a1a,0,0x5a0c0c);

  box(facing,.3,.34,.18,cloth,0,.66,0,'torso');

  for(const sign of[-1,1]){
   const arm=pivot(facing,sign*.2,.82,.1);
   arms.push(arm);
   mesh(
    arm,'CylinderGeometry',[.045,.04,.3,6],
    skin,0,-.15,0
   );
   ball(arm,.05,skin,0,-.32,.04,'hand');
  }

  for(const sign of[-1,1]){
   const leg=pivot(facing,sign*.085,.47,0);
   legs.push(leg);
   mesh(
    leg,'CylinderGeometry',[.05,.045,.32,6],
    skin,0,-.16,0
   );
   box(leg,.12,.1,.2,dark,0,-.35,.03,'foot');
  }

  const head=pivot(facing,0,.98,.05);
  ball(head,.12,skin,0,.02,-.02,'head');
  ball(head,.013,red,.045,.04,.12,'eye');
  ball(head,.013,red,-.045,.04,.12,'eye');

  return{core,facing,legs,arms,height:1.3,style:'zombie'};
 }

 // Schattenwraith: schwebende, durchscheinende Gestalt mit Hut und Umhang.
 function wraithRig(root,value){
  const core=pivot(root),facing=pivot(core);
  const arms=[];
  const cloth=material(color(value.color,0x5c6bc0),0,0x2a2f6a);
  const dark=material(0x141830,0,0x1c2344);
  const eye=material(0xb3c4ff,0,0x7086d8);

  // Untere Robe: Kegel mit Spitze unten (nach unten gedreht).
  const robe=mesh(
   facing,'ConeGeometry',[.24,.7,10],cloth,0,.45,0,'robe'
  );
  robe.rotation.x=Math.PI;
  robe.castShadow=false;

  const head=pivot(facing,0,1.05,0);
  ball(head,.15,dark,0,.03,-.02,'hood');
  ball(head,.105,cloth,0,.01,.02,'head');
  ball(head,.016,eye,.045,.04,.11,'eye');
  ball(head,.016,eye,-.045,.04,.11,'eye');

  for(const sign of[-1,1]){
   const arm=pivot(facing,sign*.22,.82,.05);
   arms.push(arm);
   mesh(
    arm,'CylinderGeometry',[.05,.07,.32,6],
    cloth,0,-.15,.02,'sleeve'
   );
   ball(arm,.06,dark,0,-.33,.02,'claw');
  }

  return{core,facing,legs:[],arms,height:1.2,style:'wraith'};
 }

 // Feuerimp: kleine, glubende Dämonengestalt mit HORNERn und Flügeln.
 function impRig(root,value){
  const core=pivot(root),facing=pivot(core);
  const legs=[],arms=[];
  const skin=material(color(value.color,0xff7043));
  const dark=material(0x24140c);
  const glow=material(0xffd08d,0,0xff5a1a);
  const horn=material(0xe8d9c0);

  for(const sign of[-1,1]){
   const w=mesh(
    facing,'ConeGeometry',[.16,.02,3],skin,
    sign*.13,.78,-.12,'wing'
   );
   w.rotation.y=sign*.5;
   w.castShadow=false;
  }

  box(facing,.26,.3,.16,skin,0,.62,0,'torso');

  for(const sign of[-1,1]){
   const leg=pivot(facing,sign*.07,.44,0);
   legs.push(leg);
   mesh(leg,'CylinderGeometry',[.04,.035,.28,6],skin,0,-.14,0);
   ball(leg,.045,dark,0,-.28,.02,'foot');

   const arm=pivot(facing,sign*.2,.78,0);
   arms.push(arm);
   mesh(arm,'CylinderGeometry',[.035,.03,.24,6],skin,0,-.12,0);
   ball(arm,.042,dark,0,-.25,.02,'claw');
  }

  const head=pivot(facing,0,.96,0);
  ball(head,.1,skin,0,.02,0,'head');
  for(const sign of[-1,1]){
   const h=mesh(
    head,'ConeGeometry',[.028,.14,4],horn,
    sign*.05,.1,sign*.05,'horn'
   );
   h.rotation.z=sign*-.4;
  }
  ball(head,.014,glow,.035,.04,.1,'eye');
  ball(head,.014,glow,-.035,.04,.1,'eye');

  root.scale.set(.85,.85,.85);
  return{core,facing,legs,arms,height:.95,style:'imp'};
 }

 // Runengolem: grosse, klobige Steinfigur.
 function golemRig(root,value){
  const core=pivot(root),facing=pivot(core);
  const legs=[],arms=[];
  const stone=material(color(value.color,0x78909c));
  const dark=material(0x3a3f44);
  const glow=material(0x9fb4c8,0,0x4a5a66);

  box(facing,.5,.55,.34,stone,0,.7,0,'torso');

  for(const sign of[-1,1]){
   const leg=pivot(facing,sign*.13,.4,0);
   legs.push(leg);
   box(leg,.22,.38,.26,stone,0,-.18,.02,'leg');
   box(leg,.26,.12,.3,dark,0,-.4,.04,'foot');

   const arm=pivot(facing,sign*.3,.95,0);
   arms.push(arm);
   box(arm,.16,.42,.18,stone,0,-.2,0,'arm');
   box(arm,.18,.14,.18,dark,0,-.44,.02,'fist');
  }

  const head=pivot(facing,0,1.25,0);
  box(head,.26,.22,.24,stone,0,0,0,'head');
  ball(head,.03,glow,.06,.05,.13,'eye');
  ball(head,.03,glow,-.06,.05,.13,'eye');

  return{core,facing,legs,arms,height:1.65,style:'golem'};
 }

 // Abgrunddämon: grosse humanoide Dämonengestalt mit HORNERn und Flügeln.
 function demonRig(root,value){
  const core=pivot(root),facing=pivot(core);
  const legs=[],arms=[];
  const skin=material(color(value.color,0xd32f2f));
  const dark=material(0x1a0a0a);
  const glow=material(0xffd08d,0,0xff3a1a);
  const horn=material(0xe8d9c0,0,0x4a2a2a);

  for(const sign of[-1,1]){
   const w=mesh(
    facing,'ConeGeometry',[.3,.03,4],skin,
    sign*.2,.9,-.16,'wing'
   );
   w.rotation.y=sign*.5;
   w.castShadow=false;
  }

  box(facing,.42,.48,.28,skin,0,.72,0,'torso');

  for(const sign of[-1,1]){
   const leg=pivot(facing,sign*.1,.48,0);
   legs.push(leg);
   mesh(leg,'CylinderGeometry',[.07,.06,.36,6],skin,0,-.18,0);
   box(leg,.16,.12,.26,dark,0,-.4,.04,'foot');

   const arm=pivot(facing,sign*.26,.98,0);
   arms.push(arm);
   mesh(arm,'CylinderGeometry',[.06,.055,.34,6],skin,0,-.17,0);
   ball(arm,.07,dark,0,-.35,.02,'claw');
  }

  const head=pivot(facing,0,1.18,0);
  ball(head,.14,skin,0,.02,0,'head');
  for(const sign of[-1,1]){
   const h=mesh(
    head,'ConeGeometry',[.04,.22,5],horn,
    sign*.07,.14,sign*.07,'horn'
   );
   h.rotation.z=sign*-.35;
  }
  ball(head,.02,glow,.05,.05,.13,'eye');
  ball(head,.02,glow,-.05,.05,.13,'eye');

  return{core,facing,legs,arms,height:1.7,style:'demon'};
 }

 function creature(root,value,kind){
  // Die sechs weiteren Monster-Arten haben eigene Rigs, damit die 3D-Ansicht
  // in jeder Karte vollständig ist (vorher: flache 2D-Sticker).
  if(kind==='spider')return spiderRig(root,value);
  if(kind==='zombie')return zombieRig(root,value);
  if(kind==='wraith')return wraithRig(root,value);
  if(kind==='imp')return impRig(root,value);
  if(kind==='golem')return golemRig(root,value);
  if(kind==='demon')return demonRig(root,value);

  const core=pivot(root),facing=pivot(core);
  const legs=[],arms=[];

  const skin=material(color(
   value.color,
   kind==='slime'?0x729e88:
   kind==='bat'?0x665374:0x7c756a
  ));
  const dark=material(0x18242c);
  const eye=material(0xead9ac,0,0x5e4728);

  if(kind==='slime'){
   const body=ball(
    facing,.23,skin,0,.19,0,'slime'
   );
   body.scale.set(1.25,.8,1.1);

   for(const sign of [-1,1]){
    ball(facing,.025,dark,sign*.075,.24,.22,'eye');
   }

   return {
    core,facing,legs,arms,height:.7,
    style:'slime',body
   };
  }

  if(kind==='bat'){
   ball(facing,.11,skin,0,.58,0,'bat');

   for(const sign of [-1,1]){
    const wing=pivot(facing,sign*.075,.59,0);
    arms.push(wing);

    const membrane=mesh(
     wing,'ConeGeometry',[.26,.022,3],
     skin,sign*.17,0,0,'wing'
    );
    membrane.rotation.y=sign*.45;

    ball(
     facing,.017,eye,
     sign*.035,.61,.10,'eye'
    );
   }

   return {
    core,facing,legs,arms,
    height:1.03,style:'bat'
   };
  }

  const body=ball(
   facing,.19,skin,0,.2,0,'rat-body'
  );
  body.scale.set(.9,.65,1.35);

  const head=ball(
   facing,.105,skin,0,.22,.23,'rat-head'
  );
  head.scale.set(.85,.85,1.2);

  ball(
   facing,.028,material(0xb58d87),
   0,.21,.35,'nose'
  );

  for(const sign of [-1,1]){
   ball(
    facing,.052,skin,
    sign*.075,.31,.19,'ear'
   );
   ball(
    facing,.013,eye,
    sign*.065,.25,.29,'eye'
   );

   for(const z of [-.13,.14]){
    const leg=pivot(facing,sign*.13,.13,z);
    legs.push(leg);
    box(
     leg,.04,.1,.045,dark,
     0,-.05,0,'paw'
    );
   }
  }

  const tail=pivot(facing,0,.12,-.24);
  const tailMesh=mesh(
   tail,'CylinderGeometry',[.014,.02,.3,5],
   material(0xaa8c84),0,0,-.14,'tail'
  );
  tailMesh.rotation.x=Math.PI/2;

  return {
   core,facing,legs,arms,
   height:.68,style:'rat',tail
  };
 }

 function create(value,hero){
  if(closed){
   throw new Error('Figurenressourcen bereits freigegeben.');
  }

  const kind=figureKind(value,hero);
  if(!hero&&!SUPPORTED.has(kind))return null;

  const node=new T.Group();
  node.name=hero?'hero-model':'monster-model-'+kind;

  const rig=hero||kind==='goblin'||kind==='skeleton'
   ?humanoid(node,value,kind,hero)
   :kind==='lord'
    ?lord(node,value)
    :creature(node,value,kind);

  const hp=pivot(node,0,rig.height,0);

  if(!hero){
   box(hp,.54,.045,.035,material(0x392831));
  }

  const bar=!hero
   ?box(
     hp,1,.035,.04,material(0xa95b59),
     0,0,.01,'health'
    )
   :null;

  if(!hero&&value.elite===true){
   const ring=mesh(
    node,'TorusGeometry',[.24,.016,6,20],
    material(0xd0af6d,.5),
    0,.025,0,'elite-ring'
   );
   ring.rotation.x=Math.PI/2;
   ring.castShadow=false;
  }

  let started=false;
  let targetX=0,targetZ=0,fromX=0,fromZ=0;
  let moveAt=-Infinity,heading=0;
  let lastHP=value.hp,hurtAt=-Infinity,disposed=false;

  function update(next,time){
   if(disposed)return;

   const x=next.x+.5,z=next.y+.5;
   const still=reduced.matches;

   if(!started){
    node.position.set(x,0,z);
    targetX=fromX=x;
    targetZ=fromZ=z;
    started=true;
   }

   if(x!==targetX||z!==targetZ){
    const dx=x-targetX,dz=z-targetZ;
    fromX=node.position.x;
    fromZ=node.position.z;

    if(Math.abs(dx)+Math.abs(dz)>2){
     fromX=x;
     fromZ=z;
    }

    heading=Math.atan2(dx,dz);
    targetX=x;
    targetZ=z;
    moveAt=time;
   }

   if(Number.isFinite(lastHP)
    &&Number.isFinite(next.hp)&&next.hp<lastHP){
    hurtAt=time;
   }
   lastHP=next.hp;

   // Gleit-Dauer pro Kachel: 0.30 s gibt einen sichtbar flüssigen Slide
   // zwischen den Feldern. Zu kurz (0.17 s) wirkte daslike Tile-Sprung.
   const progress=still?1:
    Math.max(0,Math.min(1,(time-moveAt)/.30));
   const ease=progress*progress*(3-2*progress);

   node.position.set(
    fromX+(targetX-fromX)*ease,
    0,
    fromZ+(targetZ-fromZ)*ease
   );

   rig.facing.rotation.y=heading;

   const walking=!still&&time-moveAt<.30;
   const gait=walking
    ?Math.sin((time-moveAt)*30)*.65:0;

   rig.legs.forEach((part,i)=>{
    part.rotation.x=(i%2?1:-1)*gait;
   });
   rig.arms.forEach((part,i)=>{
    part.rotation.x=(rig.style==='humanoid'
     ||rig.style==='zombie'||rig.style==='imp'
     ||rig.style==='golem'||rig.style==='demon')
    ?(i%2?-1:1)*gait*.65:0;
   });

   rig.core.position.y=still?0:
    walking?Math.abs(gait)*.025:
    Math.sin(time*2)*.008;

   // Wraith schwebt: der ganze Korper hlaat sanft auf und ab.
   if(rig.style==='wraith'){
    rig.core.position.y=still?0:Math.sin(time*2.2)*.06;
   }

   // Idle-Bewegung der weiteren Figuren, wenn sie gerade nicht laufen –
   // sonst stehen die neuen Modelle wie statische Statuen.
   if(!still&&!walking){
    if(rig.style==='spider'){
     rig.core.position.y=Math.sin(time*2)*.03;
     rig.legs.forEach((part,i)=>{
      part.rotation.x=Math.sin(time*2.5+i*.5)*.06;
     });
    }else if(rig.style==='zombie'){
     rig.core.rotation.z=Math.sin(time*1.5)*.04;
     rig.core.position.y=Math.sin(time*1.5)*.015;
    }else if(rig.style==='imp'){
     rig.core.position.y=Math.sin(time*3)*.02;
    }else if(rig.style==='golem'){
     rig.core.position.y=Math.sin(time*1.2)*.01;
    }else if(rig.style==='demon'){
     rig.core.position.y=Math.sin(time*2)*.02;
    }
   }

   const hurt=!still&&time-hurtAt<.25
    ?Math.sin((time-hurtAt)*35)*.12:0;

   rig.core.rotation.z=hurt;
   rig.core.rotation.x=next.hp<=0?.8:0;

   if(rig.style==='slime'){
    const pulse=still?0:Math.sin(time*3)*.055;
    rig.body.scale.set(1.25+pulse,.8-pulse,1.1);
   }

   if(rig.style==='bat'){
    rig.arms.forEach((wing,i)=>{
     wing.rotation.z=still?0:
      (i?1:-1)*Math.sin(time*8)*.65;
    });
    rig.core.position.y=still?0:Math.sin(time*3)*.035;
   }

   if(rig.tail){
    rig.tail.rotation.y=still?0:Math.sin(time*5)*.2;
   }

   if(bar){
    const ratio=Number.isFinite(next.hp)
     &&Number.isFinite(next.maxHp)&&next.maxHp>0
     ?Math.max(0,Math.min(1,next.hp/next.maxHp)):0;

    bar.scale.x=.5*ratio;
    bar.position.x=-.25*(1-ratio);
   }
  }

  return {
   node,kind,update,
   dispose(){
    disposed=true;
    node.visible=false;
   }
  };
 }

 return {
  supports:(value,hero)=>
   hero||SUPPORTED.has(figureKind(value,false)),
  signature:figureSignature,
  create,
  dispose(){
   if(closed)return;
   closed=true;
   for(const g of geometries.values())g.dispose();
   for(const m of materials.values())m.dispose();
   geometries.clear();
   materials.clear();
  }
 };
}
