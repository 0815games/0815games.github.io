// LABOR: verbindet vorgemerkte Kampfkommandos mit der vorbereiteten UI.
// Kein automatischer Spielbeitritt, keine Speicher-/Lootzustellung und kein
// Produktionsbackend. Die Aktionssperre muss der Aufrufer selbst halten.
export function createSharedCombatPresenter({client,ui,teamId,uid,isCurrent,canClose,
 schedule=setTimeout,cancel=clearTimeout,pollInterval=2000}){
 if(!client||['pending','begin','retry','read'].some(k=>typeof client[k]!=='function')||!ui||typeof ui.openCoopCombatView!=='function'||
  typeof teamId!=='string'||!/^[a-f0-9]{32}$/.test(teamId)||typeof uid!=='string'||!uid||typeof isCurrent!=='function'||typeof canClose!=='function'||
  typeof schedule!=='function'||typeof cancel!=='function'||!Number.isSafeInteger(pollInterval)||pollInterval<250||pollInterval>60000)
  throw Error('Kampfansicht unvollständig.');
 let view=null,busy=false,polling=false,generation=0,timer=null,resolved=null;
 const check=()=>{if(isCurrent()!==true)throw Error('Kampfsitzung geändert.');};
 const run=async fn=>{if(busy)throw Error('Kampfansicht beschäftigt.');busy=true;try{check();const r=await fn();check();return r;}finally{busy=false;}};
 const load=async()=>{const state=await client.read(teamId);check();return state;};
 const action=input=>run(async()=>{await client.begin('act',input);check();return load();});
 const retry=()=>run(async()=>{if(await client.pending()){check();await client.retry();check();}return load();});
 const resolve=()=>run(async()=>{
  if(!resolved){if(!await client.pending())throw Error('Kein klärbarer Kampfvorgang.');check();resolved=await client.resolve();check();}
  const outcome=resolved.status,state=await load();check();resolved=null;return {outcome,state};
 });
 const stop=()=>{polling=false;generation++;if(timer!==null){cancel(timer);timer=null;}};
 function queue(g){if(polling&&generation===g)timer=schedule(()=>{timer=null;void poll(g);},pollInterval);}
 async function poll(g){
  if(!polling||generation!==g||!view)return;
  if(busy){queue(g);return;}
  busy=true;const target=view;
  try{check();target.setRefreshing(true);const state=await load();if(!polling||generation!==g||view!==target)return;
   target.update(state);target.setConnection(true);
  }catch(e){
   if(polling&&generation===g&&view===target){
    try{check();target.setConnection(false);}catch{stop();}
   }
  }finally{if(view===target){try{if(!polling||generation!==g)target.setConnection(false);target.setRefreshing(false);}catch{stop();}}busy=false;queue(g);}
 }
 return Object.freeze({
  async recover(){return run(async()=>{if(view)throw Error('Kampfansicht bereits geöffnet.');
   if(await client.pending()){check();await client.retry();check();}return load();});},
  async resolvePending(){return run(async()=>{if(view||typeof client.resolve!=='function')throw Error('Kampfauflösung nicht bereit.');check();return client.resolve();});},
  async open(){return run(async()=>{
   if(view)throw Error('Kampfansicht bereits geöffnet.');const state=await load();check();
   view=ui.openCoopCombatView({teamId,uid,state,isCurrent,canClose,onAction:action,onRetry:retry,...(typeof client.resolve==='function'?{onResolve:resolve}:{}),onClosed:()=>{stop();view=null;}});return view;
  });},
  async refresh(){return run(async()=>{if(!view)throw Error('Kampfansicht nicht geöffnet.');const target=view;target.setRefreshing(true);
   try{const state=await load();check();target.update(state);target.setConnection(true);return state;}
   catch(e){try{check();target.setConnection(false);}catch{}throw e;}finally{try{target.setRefreshing(false);}catch{}}});},
  startPolling(){check();if(!view||polling)throw Error('Kampfaktualisierung nicht bereit.');polling=true;const g=++generation;queue(g);},
  stopPolling:stop,
  close(){if(busy||!view)throw Error('Kampfansicht nicht bereit.');check();view.close();stop();view=null;}
 });
}
