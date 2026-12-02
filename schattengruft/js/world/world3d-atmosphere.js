export function visualNoise(x,y,seed=0){
 let n=(Math.imul(x+1,374761393)^Math.imul(y+1,668265263)^(seed|0))>>>0;
 n=Math.imul(n^(n>>>13),1274126177)>>>0;
 return(n^(n>>>16))>>>0;
}

export function qualityProfile(mode,coarse=false){
 const low=mode==='mobile'||mode!=='detail'&&coarse;
 return {
  name:low?'mobile':'detail',
  pixelRatio:low?1:1.5,
  shadows:!low,
  shadowSize:1024,
  lights:low?2:4,
  particles:low?20:56,
  dust:low?5:12
 };
}

// Felder, die im Kampf zur Buehne gehoeren, gelten als sichtbar – auch wenn
// sie noch nicht entdeckt sind. Sonst waeren Trefferzahlen auf der Buehne
// unsichtbar, obwohl die Figuren dort stehen.
function visible(w,x,y,effects){
 if(known(w,x,y))return true;
 return effects?.stageTiles?.has(x+':'+y)===true;
}

function known(w,x,y){
 return Number.isInteger(x)&&Number.isInteger(y)
  &&!!w.discovered?.[y]?.[x]&&w.tiles?.[y]?.[x]!==undefined;
}

// Eine Kachel gilt als sichtbar, wenn sie entdeckt ist – oder wenn sie Teil
// der aktuellen Kampfbühne ist. Auf der Bühne gelten die Felder der Figuren
// als sichtbar, auch ohne Aufdeckung (Trefferzahlen müssen dort lesbar sein).
export function tileVisible(w,x,y,stageTiles){
 if(known(w,x,y))return true;
 return stageTiles?.has(x+':'+y)===true;
}

export function torchSites(w,p,limit,stageTiles=null){
 const candidates=[];

 for(let y=0;y<w.tiles.length-1;y++){
  for(let x=0;x<w.tiles[y].length;x++){
   if(w.tiles[y][x]!==1||!tileVisible(w,x,y,stageTiles)
    ||!tileVisible(w,x,y+1,stageTiles)||w.tiles[y+1][x]!==0)continue;

   const distance=(x-p.x)**2+(y+1-p.y)**2;
   if(distance>49||visualNoise(x,y,w.seed)%3!==0)continue;

   candidates.push({x:x+.5,z:y+1.015,distance});
  }
 }

 candidates.sort(
  (a,b)=>a.distance-b.distance||a.z-b.z||a.x-b.x
 );
 return candidates.slice(0,limit);
}

export function createDungeonSurfaces(T){
 const textures=[],materials=[];

 const texture=(kind,height=false)=>{
  const cv=document.createElement('canvas');
  cv.width=cv.height=256;
  const c=cv.getContext('2d');

  c.fillStyle=height?'#303030'
   :kind==='wood'?'#3b261a':'#30383c';
  c.fillRect(0,0,256,256);

  if(kind==='wood'){
   for(let x=0;x<256;x+=32){
    const n=visualNoise(x,4,19);
    const v=height?110+n%35:0;

    c.fillStyle=height
     ?`rgb(${v},${v},${v})`
     :`rgb(${102+n%27},${64+n%17},${35+n%11})`;
    c.fillRect(x+2,0,29,256);

    for(let j=0;j<11;j++){
     const k=visualNoise(x,j,71);
     c.strokeStyle=height?'#99999966':'#25170f66';
     c.lineWidth=1;
     c.beginPath();
     c.moveTo(x+3+k%24,0);
     c.lineTo(x+3+(k>>>5)%24,256);
     c.stroke();
    }
   }
  }else{
   const rows=kind==='wall'?4:2;
   const step=256/rows;

   for(let row=0;row<rows;row++){
    for(let col=-1;col<=2;col++){
     const n=visualNoise(
      col,row,kind==='wall'?33:15
     );
     const x=col*128+
      (kind==='wall'&&row%2?64:0);
     const y=row*step;
     const v=height?145+n%35:0;

     c.fillStyle=height
      ?`rgb(${v},${v},${v})`
      :`rgb(${98+n%29},${104+n%27},${107+n%24})`;

     c.fillRect(x+3,y+3,122,step-6);
     c.fillStyle=height?'#c8c8c8':'#d5d9c542';
     c.fillRect(x+4,y+4,120,2);
     c.fillStyle=height?'#6d6d6d':'#11191d77';
     c.fillRect(x+4,y+step-5,120,2);

     if(n%3===0){
      c.strokeStyle=height?'#555555':'#161e2466';
      c.lineWidth=1;
      c.beginPath();
      c.moveTo(x+35,y+6);
      c.lineTo(x+49,y+step*.45);
      c.lineTo(x+43,y+step-7);
      c.stroke();
     }
    }
   }
  }

  for(let i=0;i<550;i++){
   const n=visualNoise(i,9,17);
   c.fillStyle=height
    ?(i%2?'#ffffff12':'#00000015')
    :(i%2?'#ffffff0c':'#00000015');
   c.fillRect(
    n%256,(n>>>8)%256,1+(n>>>17)%3,1
   );
  }

  const t=new T.CanvasTexture(cv);
  t.colorSpace=height?T.NoColorSpace:T.SRGBColorSpace;
  t.anisotropy=2;
  textures.push(t);
  return t;
 };

 const floor=texture('floor');
 const floorBump=texture('floor',true);
 const wall=texture('wall');
 const wallBump=texture('wall',true);
 const woodMap=texture('wood');
 const woodBump=texture('wood',true);

 const material=options=>{
  const m=new T.MeshStandardMaterial(options);
  materials.push(m);
  return m;
 };

 const floorMats=[
  0xb6bdba,0xa5b0ae,0xb7b9ad,0xaeb6b8
 ].map(color=>material({
  color,map:floor,bumpMap:floorBump,
  bumpScale:.035,roughness:.96
 }));

 const wallMat=material({
  color:0xc1c4b8,map:wall,bumpMap:wallBump,
  bumpScale:.055,roughness:.95
 });

 const fadeMat=material({
  color:0xc1c4b8,map:wall,bumpMap:wallBump,
  bumpScale:.055,roughness:.95,
  transparent:true,opacity:.24,depthWrite:false
 });

 const wood=material({
  color:0xd0af89,map:woodMap,bumpMap:woodBump,
  bumpScale:.025,roughness:.84
 });

 const trim=material({
  color:0xb59962,roughness:.42,metalness:.65
 });

 const stone=material({
  color:0xa0a69e,map:floor,bumpMap:floorBump,
  bumpScale:.025,roughness:1
 });

 const pit=material({
  color:0x090d12,roughness:1
 });

 let closed=false;

 return {
  floorMats,wallMat,fadeMat,wood,trim,stone,pit,
  setTheme(name){
   const p=theme3D(name);
   if(this.themeKey===p.key)return p;
   this.themeKey=p.key;

   floorMats.forEach((m,i)=>{
    m.color.set(p.floors[i]);
    m.roughness=p.roughness;
    m.metalness=p.key==='frostgruft'?.12:0;
   });

   for(const m of[wallMat,fadeMat]){
    m.color.set(p.wall);
    m.roughness=p.key==='frostgruft'?.46:.95;
   }

   trim.color.set(p.trim);
   stone.color.set(p.floors[0]);
   return p;
  },
  dispose(){
   if(closed)return;
   closed=true;
   materials.forEach(m=>m.dispose());
   textures.forEach(t=>t.dispose());
  }
 };
}

export function createDungeonAtmosphere(T,scene,gpu,sun){
 const reduced=matchMedia(
  '(prefers-reduced-motion: reduce)'
 );
 const coarse=matchMedia('(pointer: coarse)');

 let mode='auto',profile=null,closed=false;
 const themeDetails=createThemeDetails(T,scene);
 let atmosphereTheme='';
 const geos=[],mats=[],textures=[];

 const geometry=g=>{
  geos.push(g);
  return g;
 };

 const basic=options=>{
  const m=new T.MeshBasicMaterial(options);
  mats.push(m);
  return m;
 };

 const baseGeo=geometry(
  new T.BoxGeometry(.13,.025,.1)
 );
 const shaftGeo=geometry(
  new T.BoxGeometry(.06,.04,.07)
 );
 const flameGeo=geometry(
  new T.OctahedronGeometry(.065,0)
 );

 const mount=basic({color:0x594d3d});
 const shaft=basic({color:0x967443});
 const flame=basic({color:0xffd392});
 const torches=[];

 for(let i=0;i<4;i++){
  const group=new T.Group();
  const a=new T.Mesh(baseGeo,mount);
  const b=new T.Mesh(shaftGeo,shaft);
  const f=new T.Mesh(flameGeo,flame);

  b.position.y=.12;
  f.position.y=.3;
  group.add(a,b,f);
  group.visible=false;
  scene.add(group);

  const light=new T.PointLight(
   0xffb76b,1.9,5.2,2
  );
  light.visible=false;
  light.castShadow=false;
  scene.add(light);

  torches.push({group,light,flame:f});
 }

 scene.add(sun.target);
 sun.shadow.camera.left=-8;
 sun.shadow.camera.right=8;
 sun.shadow.camera.top=8;
 sun.shadow.camera.bottom=-8;
 sun.shadow.camera.near=.5;
 sun.shadow.camera.far=35;
 sun.shadow.bias=-.0004;
 sun.shadow.normalBias=.035;
 sun.shadow.camera.updateProjectionMatrix();

 const stairsLight=new T.PointLight(
  0x8ca8d4,.65,3.5,2
 );
 stairsLight.castShadow=false;
 stairsLight.visible=false;
 scene.add(stairsLight);

 // Heldenglow: warmes Radial-Glühen unter dem Helden – entspricht dem 2D-Glow
 // unter der Spielerfigur. Followed in update() dem Helden.
 const heroGlowCv=document.createElement('canvas');
 heroGlowCv.width=heroGlowCv.height=128;
 const heroGlowCtx=heroGlowCv.getContext('2d');
 const heroGlowGrad=heroGlowCtx.createRadialGradient(64,64,0,64,64,64);
 heroGlowGrad.addColorStop(0,'#ffe0aa88');
 heroGlowGrad.addColorStop(.28,'#ffe0aa44');
 heroGlowGrad.addColorStop(1,'#ffe0aa00');
 heroGlowCtx.fillStyle=heroGlowGrad;
 heroGlowCtx.fillRect(0,0,128,128);
 const heroGlowTexture=new T.CanvasTexture(heroGlowCv);
 heroGlowTexture.colorSpace=T.SRGBColorSpace;
 heroGlowTexture.wrapS=heroGlowTexture.wrapT=T.ClampToEdgeWrapping;
 textures.push(heroGlowTexture);
 const heroGlowMat=new T.SpriteMaterial({
  map:heroGlowTexture,transparent:true,depthWrite:false,
  opacity:.55
 });
 mats.push(heroGlowMat);
 const heroGlow=new T.Sprite(heroGlowMat);
 heroGlow.scale.set(2.4,2.4,1);
 heroGlow.renderOrder=5;
 scene.add(heroGlow);

 const particleGeo=geometry(
  new T.BoxGeometry(1,1,1)
 );
 const dustGeo=geometry(
  new T.OctahedronGeometry(.018,0)
 );
 const ringGeo=geometry(
  new T.RingGeometry(.91,1,48)
 );

 const particles=[],rings=[],dust=[],labels=[];

 for(let i=0;i<56;i++){
  const mat=basic({
   color:0xffd08d,transparent:true,
   opacity:0,depthWrite:false
  });
  const mesh=new T.Mesh(particleGeo,mat);
  mesh.visible=false;
  scene.add(mesh);
  particles.push(mesh);
 }

 for(let i=0;i<6;i++){
  const mat=basic({
   color:0xffd08d,transparent:true,opacity:0,
   side:T.DoubleSide,depthWrite:false
  });
  const mesh=new T.Mesh(ringGeo,mat);
  mesh.rotation.x=-Math.PI/2;
  mesh.visible=false;
  scene.add(mesh);
  rings.push(mesh);
 }

 for(let i=0;i<12;i++){
  const mat=basic({
   color:0xd6c6a1,transparent:true,
   opacity:.25,depthWrite:false
  });
  const mesh=new T.Mesh(dustGeo,mat);
  mesh.visible=false;
  scene.add(mesh);
  dust.push(mesh);
 }

 // Zehn Labels statt sechs: Im Kampf entstehen mehrere Zahlen gleichzeitig
 // (Angriff, Gegenzug, Krit, EP), die sonst nur die ersten sechs zeigten.
 for(let i=0;i<10;i++){
  const cv=document.createElement('canvas');
  cv.width=512;
  cv.height=96;
  const context=cv.getContext('2d');
  const texture=new T.CanvasTexture(cv);
  texture.colorSpace=T.SRGBColorSpace;
  textures.push(texture);

  const mat=new T.SpriteMaterial({
   map:texture,transparent:true,depthWrite:false
  });
  mats.push(mat);

  const node=new T.Sprite(mat);
  node.visible=false;
  node.scale.set(3.8,.71,1);
  scene.add(node);
  labels.push({node,context,texture,key:''});
 }

 function setQuality(next){
  mode=['auto','mobile','detail'].includes(next)
   ?next:'auto';

  const nextProfile=qualityProfile(mode,coarse.matches);
  if(profile?.name===nextProfile.name)return;

  profile=nextProfile;
  gpu.setPixelRatio(
   Math.min(devicePixelRatio||1,profile.pixelRatio)
  );
  gpu.shadowMap.enabled=profile.shadows;
  gpu.shadowMap.type=T.PCFSoftShadowMap;
  sun.castShadow=profile.shadows;
  sun.shadow.mapSize.set(
   profile.shadowSize,profile.shadowSize
  );
 }

 function update(w,p,time,effects){
  if(closed)return;
  setQuality(mode);

  const palette=theme3D(w.theme);
  if(atmosphereTheme!==palette.key){
   atmosphereTheme=palette.key;
   flame.color.set(palette.light);

   for(const item of torches){
    item.light.color?.set(palette.light);
   }

   stairsLight.color?.set(palette.light);

   for(const mesh of dust){
    mesh.material.color.set(palette.air);
   }
  }

  themeDetails.update(w,p,profile,effects?.stageTiles);

  const still=reduced.matches;
  const t=still?0:time;

  // Licht folgt der Bildmitte: in der Erkundung dem Helden, im Kampf der
  // Buehne. center kommt vom Renderer und ist optional.
  const focus=effects?.stageFocus;
  const fx=Number.isFinite(focus?.x)?focus.x:p.x;
  const fz=Number.isFinite(focus?.z)?focus.z:p.y;

  sun.position.set(fx-5,12,fz+7);
  sun.target.position.set(fx+.5,0,fz+.5);

  const sites=torchSites(
   w,p,profile.lights,effects?.stageTiles
  );

  torches.forEach((item,i)=>{
   const site=sites[i];
   item.group.visible=item.light.visible=!!site;
   if(!site)return;

   item.group.position.set(site.x,.65,site.z);
   item.light.position.set(site.x,.99,site.z+.15);

   const pulse=still?1:1+Math.sin(t*7+i)*.035;
   item.light.intensity=1.9*pulse;
   item.flame.scale.set(.85,pulse*1.3,.85);
  });

  const s=w.stairs;
  stairsLight.visible=!!(
   s&&known(w,s.x,s.y)
  );
  if(stairsLight.visible){
   stairsLight.position.set(s.x+.5,.22,s.y+.5);
  }

  // Heldenglow folgt der Spielerfigur. Im Kampf deckt das Kampffeld die
  // 3D-Welt ab, daher ist der Glow dort nicht sichtbar.
  heroGlow.visible=true;
  heroGlow.position.set(p.x+.5,.1,p.y+.5);

  particles.forEach((mesh,i)=>{
   const v=effects?.particles?.[i];
   const ok=!still&&i<profile.particles
    &&v&&v.a>0
    &&visible(w,Math.floor(v.x/32),Math.floor(v.y/32),effects);

   mesh.visible=!!ok;
   if(!ok)return;

   const scale=Math.max(.025,(v.size||3)/32);
   mesh.position.set(v.x/32,.16+(1-v.a)*.8,v.y/32);
   mesh.scale.set(scale,scale,scale);
   mesh.material.color.set(v.c||'#ffd08d');
   mesh.material.opacity=Math.min(1,v.a);
  });

  rings.forEach((mesh,i)=>{
   const v=effects?.waves?.[i];
   const ok=!still&&v&&v.a>0
    &&visible(w,Math.floor(v.x/32),Math.floor(v.y/32),effects);

   mesh.visible=!!ok;
   if(!ok)return;

   mesh.position.set(v.x/32,.035,v.y/32);
   const scale=Math.max(.01,v.r/32);
   mesh.scale.set(scale,scale,scale);
   mesh.material.color.set(v.color||'#ffd08d');
   mesh.material.opacity=Math.min(.7,v.a);
  });

  labels.forEach((item,i)=>{
   const v=effects?.texts?.[i];
   const ok=v&&v.a>0
    &&visible(w,Math.floor(v.x/32),Math.floor(v.y/32),effects);

   item.node.visible=!!ok;
   if(!ok)return;

   const key=JSON.stringify([v.txt,v.c,v.size]);
   if(key!==item.key){
    const c=item.context;
    c.clearRect(0,0,512,96);
    c.font='bold '+
     Math.min(48,Math.max(18,v.size||24))+'px Georgia';
    c.textAlign='center';
    c.textBaseline='middle';
    c.lineWidth=6;
    c.strokeStyle='#111820';
    c.strokeText(String(v.txt),256,48,490);
    c.fillStyle=v.c||'#fff0c7';
    c.fillText(String(v.txt),256,48,490);

    item.texture.needsUpdate=true;
    item.key=key;
   }

   item.node.position.set(v.x/32,1.05,v.y/32);
   item.node.material.opacity=Math.min(1,v.a);
  });

  dust.forEach((mesh,i)=>{
   const n=visualNoise(i,37,w.seed);
   const x=Math.floor(p.x)+(n%11)-5;
   const z=Math.floor(p.y)+((n>>>8)%11)-5;

   mesh.visible=!still&&i<profile.dust
    &&known(w,x,z)&&w.tiles[z][x]===0;

   if(mesh.visible){
    mesh.position.set(
     x+.2+(n%60)/100,
     .15+(palette.key==='frostgruft'?1-((t*.1+i*.21)%1):((t*.1+i*.21)%1))*1.3,
     z+.4
    );
    mesh.material.opacity=.1+.12*(1+Math.sin(t+i));
   }
  });

  const flash=effects?.flashEffect;
  gpu.toneMappingExposure=1+(
   still||!flash?0:
   Math.max(
    0,flash.strength*(
     1-flash.elapsed/Math.max(.001,flash.duration)
    )
   )*.55
  );
 }

 function dispose(){
  if(closed)return;
  closed=true;

  for(const item of torches){
   scene.remove(item.group);
   scene.remove(item.light);
  }

  scene.remove(stairsLight);
  scene.remove(heroGlow);
  scene.remove(sun.target);

  for(const node of[
   ...particles,...rings,...dust,...labels.map(x=>x.node)
  ])scene.remove(node);

  geos.forEach(g=>g.dispose());
  mats.forEach(m=>m.dispose());
  textures.forEach(t=>t.dispose());
  themeDetails.dispose();
  sun.shadow.map?.dispose();
 }

 setQuality('auto');
 return {update,setQuality,dispose};
}


export const WORLD3D_THEMES=Object.freeze({
 katakomben:{
  key:'katakomben',label:'Katakomben',
  floors:[0xb6bdba,0xa5b0ae,0xb7b9ad,0xaeb6b8],
  wall:0xc1c4b8,trim:0xb59962,
  background:0x081018,sky:0xc5d4da,sun:0xffe0ae,
  light:0xffb76b,air:0xd6c6a1,roughness:.96
 },
 pilzwald:{
  key:'pilzwald',label:'Pilzwald',
  floors:[0x62896d,0x70957b,0x597b68,0x7c9472],
  wall:0x93ae8c,trim:0xb5bd8a,
  background:0x081b18,sky:0xb9dfc5,sun:0xb4d5ad,
  light:0x9eddac,air:0xadd599,roughness:.98
 },
 frostgruft:{
  key:'frostgruft',label:'Frostgruft',
  floors:[0x9fc5d8,0xb2d2df,0x8fbacf,0xb9dce2],
  wall:0xc2e1ed,trim:0xc8e6ed,
  background:0x0c1b2a,sky:0xd3edff,sun:0xc2e5ff,
  light:0x9cdaff,air:0xdaeff5,roughness:.34
 },
 feuerschrein:{
  key:'feuerschrein',label:'Feuerschrein',
  floors:[0x9c7462,0x8b6358,0xa77c65,0x84605a],
  wall:0xbb937b,trim:0xd09b66,
  background:0x1b0b10,sky:0xd6b6a2,sun:0xffbf89,
  light:0xff873e,air:0xffb577,roughness:.92
 },
 schattenarena:{
  key:'schattenarena',label:'Schattenarena',
  floors:[0x8c7baf,0x796a9a,0x9c8bb8,0x8275a5],
  wall:0xb8a2cc,trim:0xd5b8ed,
  background:0x100c21,sky:0xc8bde1,sun:0xd5bbf3,
  light:0xbd8cff,air:0xccb2e8,roughness:.78
 }
});

for(const p of Object.values(WORLD3D_THEMES)){
 Object.freeze(p.floors);
 Object.freeze(p);
}

export function supportsTheme3D(name){
 return !name||Object.hasOwn(WORLD3D_THEMES,name);
}

export function theme3D(name){
 return WORLD3D_THEMES[
  Object.hasOwn(WORLD3D_THEMES,name)?name:'katakomben'
 ];
}

export function themeDetailSites(w,p,limit=16,stageTiles=null){
 const kind=theme3D(w.theme).key;

 const sites=[];

 for(let y=Math.max(0,p.y-7);
  y<Math.min(w.tiles.length,p.y+8);y++){
  for(let x=Math.max(0,p.x-7);
   x<Math.min(w.tiles[y].length,p.x+8);x++){

   if(!tileVisible(w,x,y,stageTiles)||w.tiles[y][x]!==0
    ||(x===p.x&&y===p.y))continue;

   if(w.stairs?.x===x&&w.stairs?.y===y)continue;

   if((w.chests||[]).some(
    c=>c.x===x&&c.y===y
   ))continue;

   const n=visualNoise(x,y,w.seed);
   if(n%4!==0)continue;

   if((kind==='pilzwald'||kind==='frostgruft')&&!(
    tileVisible(w,x,y-1,stageTiles)&&w.tiles[y-1][x]===1||
    tileVisible(w,x-1,y,stageTiles)&&w.tiles[y][x-1]===1
   ))continue;

   sites.push({
    x,y,n,
    distance:(x-p.x)**2+(y-p.y)**2
   });
  }
 }

 sites.sort(
  (a,b)=>a.distance-b.distance||a.y-b.y||a.x-b.x
 );

 return sites.slice(0,limit);
}

export function createThemeDetails(T,scene){
 const root=new T.Group();
 root.name='world3d-theme-details';
 scene.add(root);

 const geos=[
  new T.BoxGeometry(1,1,1),
  new T.OctahedronGeometry(1,0),
  new T.RingGeometry(.10,.14,6)
 ];

 const mats=[];

 const material=(color,emissive=0)=>{
  const m=new T.MeshStandardMaterial({
   color,emissive,emissiveIntensity:.65,
   roughness:.65,side:T.DoubleSide
  });
  mats.push(m);
  return m;
 };

 const stem=material(0x889b75);
 const cap=material(0x8ac4a0,0x23452f);
 const ice=material(0xbee6f5,0x153547);
 const hot=material(0xfda15d,0xa13512);
 const rune=material(0xcfabea,0x492366);
 const altar=material(0x6b6f74);
 const altarTrim=material(0x8a8677);
 const bone=material(0xcfc9b8);
 const stone=material(0x8d8f93);
 const obsidian=material(0x3a2f45);
 const spore=material(0xbfa0e0,0x5a3a7a);
 const ember=material(0xffcf6b,0xa13512);
 const frost=material(0xd6f2ff,0x153547);
 const pools=[];
 const flickers=[hot,ember,spore,rune];

 function mesh(parent,index,mat,x,y,z,sx,sy,sz){
  const m=new T.Mesh(geos[index],mat);
  m.position.set(x,y,z);
  m.scale.set(sx,sy,sz);
  m.castShadow=index!==2;
  parent.add(m);
  return m;
 }

 // Signaturhafte Umgebung pro Dungeon. Jede Karte bekommt ein eigenständiges,
 // thementypisches Cluster-Motiv (mehrere Meshes), statt nur einem Objekt.
 // Verwendet nur Box/Octahedron/Ring – bleibt im Test-Mock geladen.
 function buildTheme(key,g){
  if(key==='katakomben'){
   // Sarkophag (Basis + Deckel) + Knochenhaufen + Fackel.
   mesh(g,0,altar,0,.07,0,.42,.15,.28);
   mesh(g,0,altarTrim,0,.16,0,.46,.04,.3);
   mesh(g,1,bone,.15,.02,.05,.07,.07,.07);
   mesh(g,0,bone,-.13,.015,-.1,.12,.03,.08);
   mesh(g,0,stone,-.02,.09,.12,.02,.18,.02);
   mesh(g,1,ember,-.02,.22,.12,.06,.06,.06);
  }else if(key==='pilzwald'){
   // Riesenpilz + kleiner Pilz + glühende Spore + umgestürzter Stamm.
   mesh(g,0,stem,0,.10,0,.035,.20,.035);
   mesh(g,1,cap,0,.21,0,.15,.07,.15);
   mesh(g,0,stem,.13,.06,.07,.025,.12,.025);
   mesh(g,1,cap,.13,.13,.07,.09,.045,.09);
   mesh(g,1,spore,-.12,.17,-.06,.035,.035,.035);
   mesh(g,0,stem,-.14,.015,.1,.16,.03,.05);
  }else if(key==='frostgruft'){
   // Eispilz + Eiszapfen + Frostballen.
   mesh(g,0,stone,0,.11,0,.05,.22,.05);
   mesh(g,1,ice,0,.24,0,.07,.24,.08);
   mesh(g,1,frost,.12,.08,.05,.04,.16,.04);
   mesh(g,1,ice,-.13,.025,-.08,.06,.05,.06);
   mesh(g,1,frost,.05,.02,-.14,.04,.04,.04);
  }else if(key==='feuerschrein'){
   // Braser mit Flamme + Lava-Ring + Obsidian-Pfeiler.
   mesh(g,0,stone,0,.03,0,.10,.06,.10);
   mesh(g,1,hot,0,.08,0,.10,.05,.10);
   mesh(g,1,ember,0,.13,0,.06,.07,.06);
   mesh(g,2,hot,-.12,.005,.08,1,1,1);
   mesh(g,0,obsidian,.14,.10,-.04,.05,.20,.05);
   mesh(g,1,hot,.14,.22,-.04,.05,.05,.05);
  }else if(key==='schattenarena'){
   // Runenpfeiler + schwebende Rune + Arena-Stumpf.
   mesh(g,0,stone,0,.11,0,.06,.22,.06);
   mesh(g,2,rune,0,.012,0,1,1,1);
   mesh(g,1,rune,0,.22,0,.05,.05,.05);
   mesh(g,0,stone,.14,.04,.1,.12,.08,.12);
   mesh(g,2,rune,.14,.012,.1,1,1,1);
  }
 }

 for(let i=0;i<16;i++){
  const node=new T.Group();
  root.add(node);
  const views={};

  for(const key of[
   'katakomben','pilzwald','frostgruft',
   'feuerschrein','schattenarena'
  ]){
   const g=new T.Group();
   g.visible=false;
   node.add(g);
   views[key]=g;
  }

   for(const key of[
    'katakomben','pilzwald','frostgruft',
    'feuerschrein','schattenarena'
   ]){
    buildTheme(key,views[key]);
   }

  node.visible=false;
  pools.push({node,views});
 }

 let closed=false;
 let tick=0;

 return {
  update(w,p,profile,stageTiles=null){
   if(closed)return;
   tick=(tick+1)%1000;
   const flicker=.45+.5*Math.abs(Math.sin(tick*.12));
   for(const m of flickers)m.emissiveIntensity=flicker;

   const key=theme3D(w.theme).key;
   const sites=themeDetailSites(
    w,p,profile.name==='mobile'?6:16,stageTiles
   );

   pools.forEach((item,i)=>{
    const site=sites[i];
    item.node.visible=!!site;

    for(const [name,g]of Object.entries(item.views)){
     g.visible=name===key;
    }

    if(site){
     item.node.position.set(
      site.x+.19,0,site.y+.19
     );
     item.node.rotation.y=(site.n%4)*Math.PI/2;
    }
   });
  },

  dispose(){
   if(closed)return;
   closed=true;
   scene.remove(root);
   geos.forEach(g=>g.dispose());
   mats.forEach(m=>m.dispose());
  }
 };
}
