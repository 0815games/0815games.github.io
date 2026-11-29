import {ABILITIES} from './abilities.js';
import {state} from '../core/state.js';
function install(){
 const combat=document.getElementById('combat'),game=document.getElementById('game');if(!combat||!game||document.getElementById('ability-animation-fx'))return;
 const layer=document.createElement('div');layer.id='ability-animation-fx';layer.setAttribute('aria-hidden','true');layer.style.cssText='position:fixed;inset:0;z-index:145;pointer-events:none;overflow:hidden';document.body.append(layer);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),nodes=new Map(),timers=new Set();let epoch=0,current=null;
 const r3d=()=>window.__rpg?.renderer;
 const threeD=()=>!!r3d()?.world3d?.active;
 const shapes={slash:'<path d="M9 55Q22 15 57 8Q34 27 18 55" fill="none" stroke="currentColor" stroke-width="5"/>',shield:'<path d="M32 7L52 15V31Q50 47 32 57Q14 47 12 31V15Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="3"/>',ring:'<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="32" r="14" fill="none" stroke="currentColor" stroke-width="1"/>',frost:'<path d="M32 7V57M10 19L54 45M10 45L54 19M25 13L32 20L39 13M25 51L32 44L39 51" fill="none" stroke="currentColor" stroke-width="3"/>',orb:'<circle cx="32" cy="32" r="9" fill="currentColor"/><circle cx="30" cy="29" r="3" fill="#eefaff"/>',poison:'<circle cx="21" cy="35" r="6" fill="currentColor" fill-opacity=".7"/><circle cx="35" cy="20" r="5" fill="currentColor"/><circle cx="44" cy="39" r="7" fill="currentColor" fill-opacity=".5"/>',smoke:'<circle cx="20" cy="37" r="12" fill="currentColor" fill-opacity=".3"/><circle cx="34" cy="28" r="16" fill="currentColor" fill-opacity=".4"/><circle cx="47" cy="39" r="10" fill="currentColor" fill-opacity=".3"/>'};
 function remove(node){const item=nodes.get(node);if(!item)return;nodes.delete(node);clearTimeout(item.timer);timers.delete(item.timer);item.animation?.cancel();node.remove();}
 function clear(){epoch++;current=null;for(const timer of timers)clearTimeout(timer);timers.clear();for(const node of [...nodes.keys()])remove(node);}
 function later(fn,ms){const serial=epoch,timer=setTimeout(()=>{timers.delete(timer);if(serial===epoch&&valid(current))fn();},ms);timers.add(timer);}
 function valid(ctx){return ctx&&!document.hidden&&state.inCombat&&!combat.classList.contains('hidden')&&!game.classList.contains('hidden')&&state.player===ctx.p&&state.activeMonster===ctx.m&&state.world.tiles===ctx.tiles&&state.currentSlot===ctx.slot&&state.user?.uid===ctx.uid&&!document.querySelector('dialog[open],.tutorial-modal:not(.hidden),.levelup-choice,#death-screen:not(.hidden),#session-pause:not([hidden]),#preparation-shop:not([hidden])');}
 function glyph(shape,pos,color,frames=null,duration=420){if(!valid(current))return;const r=combat.getBoundingClientRect();if(r.width<=0||r.height<=0)return;layer.style.clipPath=`inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px round 14px)`;while(nodes.size>=16)remove(nodes.keys().next().value);const node=document.createElement('span');node.style.cssText=`position:absolute;display:block;width:64px;height:64px;left:${pos.x}px;top:${pos.y}px;color:${color};transform:translate(-50%,-50%);pointer-events:none`;node.innerHTML='<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">'+shapes[shape]+'</svg>';layer.append(node);let animation=null;if(!reduced.matches&&typeof node.animate==='function'){try{animation=node.animate(frames||[{transform:'translate(-50%,-50%) scale(.6)',opacity:.9},{transform:'translate(-50%,-50%) scale(1.4)',opacity:0}],{duration,easing:'ease-out',fill:'none'});}catch{}}const timer=setTimeout(()=>remove(node),reduced.matches?300:duration+40);timers.add(timer);nodes.set(node,{timer,animation});if(animation?.finished?.then)animation.finished.then(()=>remove(node),()=>remove(node));}
 function point(canvas){const r=canvas.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};}
 function play(id){const display=document.getElementById('combat-display'),portraits=display?.querySelectorAll('.battle-unit canvas');if(!portraits||portraits.length<2)return;const hero=point(portraits[0]),enemy=point(portraits[1]);
  // 3D-Kampf: Fähigkeitsglyphen als 3D-Effekte auf die Bühne rendern (die
  // DOM-Glyphen verankern an den Porträts und liegen im 3D-Kampf nicht auf
  // der Bühne).
  if(threeD()){
   const p=state.player,m=state.activeMonster;
   if(p&&m){
    const g=(x,y,color)=>r3d().combatGlyph(x,y,color);
    if(id==='power_strike'){g(m.x,m.y,'#f4cf86');later(()=>g(m.x,m.y,'#ddb06c'),100);}
    else if(id==='shield_wall')g(p.x,p.y,'#e5c782');
    else if(id==='battle_cry')g(p.x,p.y,'#dce5a1');
    else if(id==='frost_bolt'){if(reduced.matches)g(m.x,m.y,'#a5e0ff');else{g(p.x,p.y,'#a5e0ff');later(()=>g(m.x,m.y,'#a5e0ff'),180);}}
    else if(id==='arcane_shield')g(p.x,p.y,'#bca6ee');
    else if(id==='mana_surge')g(p.x,p.y,'#83cfee');
    else if(id==='backstab')g(m.x,m.y,'#c1a2e2');
    else if(id==='poison')g(m.x,m.y,'#9bd473');
    else if(id==='smoke_bomb')g(p.x,p.y,'#c4bbd3');
   }
   return;
  }
  if(id==='power_strike'){glyph('slash',enemy,'#f4cf86');later(()=>glyph('ring',enemy,'#ddb06c'),100);}
  else if(id==='shield_wall')glyph('shield',hero,'#e5c782');
  else if(id==='battle_cry')glyph('ring',hero,'#dce5a1');
  else if(id==='frost_bolt'){if(reduced.matches)glyph('frost',enemy,'#a5e0ff');else{glyph('orb',hero,'#a5e0ff',[{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(calc(-50% + ${enemy.x-hero.x}px),calc(-50% + ${enemy.y-hero.y}px))`,opacity:.3}],220);later(()=>glyph('frost',enemy,'#a5e0ff'),180);}}
  else if(id==='arcane_shield'){glyph('shield',hero,'#bca6ee');glyph('ring',hero,'#bca6ee');}
  else if(id==='mana_surge')glyph('ring',hero,'#83cfee');
  else if(id==='backstab'){glyph('slash',{x:enemy.x-5,y:enemy.y},'#c1a2e2');later(()=>glyph('slash',{x:enemy.x+5,y:enemy.y},'#c1a2e2'),100);}
  else if(id==='poison')glyph('poison',enemy,'#9bd473',[{transform:'translate(-50%,-30%)',opacity:.9},{transform:'translate(-50%,-90%)',opacity:0}]);
  else if(id==='smoke_bomb')glyph('smoke',hero,'#c4bbd3',[{transform:'translate(-50%,-50%) scale(.7)',opacity:.8},{transform:'translate(-70%,-50%) scale(1.5)',opacity:0}]);
 }
 const mark=Symbol.for('schattengruft.ability-animation.v1');for(const ability of Object.values(ABILITIES).flat()){const original=ability.use;if(typeof original!=='function'||original[mark])continue;const wrapped=function(...args){const p=args[0],m=args[1],ctx={p,m,tiles:state.world.tiles,slot:state.currentSlot,uid:state.user?.uid},result=original.apply(this,args);if(valid(ctx)){clear();current=ctx;const serial=epoch;queueMicrotask(()=>{if(serial!==epoch||!valid(ctx))return;try{play(ability.id);}catch(error){clear();console.warn('Fähigkeitsanimation:',error);}});}return result;};Object.defineProperty(wrapped,mark,{value:true});ability.use=wrapped;}
 const guard=()=>{if(!valid(current))clear();};new MutationObserver(guard).observe(combat,{attributes:true,attributeFilter:['class']});new MutationObserver(guard).observe(game,{attributes:true,attributeFilter:['class']});
 combat.addEventListener('scroll',clear,true);window.addEventListener('resize',clear);window.addEventListener('pagehide',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});reduced.addEventListener('change',clear);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(install,0),{once:true});else setTimeout(install,0);
