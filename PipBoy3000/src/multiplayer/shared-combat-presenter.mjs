// LABOR: verbindet vorgemerkte Kampfkommandos mit der vorbereiteten UI.
// Kein automatischer Spielbeitritt, keine Speicher-/Lootzustellung und kein
// Produktionsbackend. Die Aktionssperre muss der Aufrufer selbst halten.
export function createSharedCombatPresenter({client,ui,teamId,uid,isCurrent,canClose}){
 if(!client||['pending','begin','retry','read'].some(k=>typeof client[k]!=='function')||!ui||typeof ui.openCoopCombatView!=='function'||
  typeof teamId!=='string'||!/^[a-f0-9]{32}$/.test(teamId)||typeof uid!=='string'||!uid||typeof isCurrent!=='function'||typeof canClose!=='function')
  throw Error('Kampfansicht unvollständig.');
 let view=null,busy=false;
 const check=()=>{if(isCurrent()!==true)throw Error('Kampfsitzung geändert.');};
 const run=async fn=>{if(busy)throw Error('Kampfansicht beschäftigt.');busy=true;try{check();const r=await fn();check();return r;}finally{busy=false;}};
 const load=async()=>{const state=await client.read(teamId);check();return state;};
 const action=input=>run(async()=>{await client.begin('act',input);check();return load();});
 const retry=()=>run(async()=>{if(await client.pending()){check();await client.retry();check();}return load();});
 return Object.freeze({
  async recover(){return run(async()=>{if(view)throw Error('Kampfansicht bereits geöffnet.');
   if(await client.pending()){check();await client.retry();check();}return load();});},
  async open(){return run(async()=>{
   if(view)throw Error('Kampfansicht bereits geöffnet.');const state=await load();check();
   view=ui.openCoopCombatView({teamId,uid,state,isCurrent,canClose,onAction:action,onRetry:retry});return view;
  });},
  async refresh(){return run(async()=>{if(!view)throw Error('Kampfansicht nicht geöffnet.');const state=await load();check();view.update(state);return state;});},
  close(){if(busy||!view)throw Error('Kampfansicht nicht bereit.');check();view.close();view=null;}
 });
}
