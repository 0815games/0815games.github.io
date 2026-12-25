// Vorbereitung einer gemeinsamen Kampfansicht. Standardmäßig geschlossen;
// keine echte Einladung, Autorität, Heimatsicherung oder Belohnungszustellung.
// Alle Anzeigen stammen aus einem vom Aufrufer bestätigten Labor-Snapshot.
// Diese Ansicht verändert weder Game.state noch Inventar oder Spielstände.
(() => {
    let active=null;
    const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
    const monsterImgFor=enemy=>{
        const name=String(enemy?.name||'').toLowerCase();
        for(const [needle,id] of [
            ['todeskralle','deathclaw'],['wachbot','sentryBot'],['protectron','protectron'],
            ['söldner','gunner'],['zentaur','centaur'],['schlinger','gulper'],
            ['nachtpirscher','nightstalker'],['cazador','cazador'],['gecko','gecko'],
            ['supermutant','superMutant'],['yao guai','yaoGuai'],['skorpion','radScorpion'],
            ['mirelurk','mirelurk'],['ghul','ghoul'],['blähfliege','bloatfly'],
            ['raider','raider'],['hund','wildDog'],['maulwurfsratte','moleRat'],['kakerlake','radRoach']
        ]){
            if(name.includes(needle))return `assets/monsters/${id}.jpg`;
        }
        return null;
    };
    const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
    const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
    const snapshot=(s,uid,teamId)=>{
        if(!object(s)||!id(s.id)||s.teamId!==teamId||!integer(s.revision,0,Number.MAX_SAFE_INTEGER)||!integer(s.turn,0,1)||
            !['active','won','fled','down'].includes(s.status)||!object(s.enemy)||typeof s.enemy.name!=='string'||s.enemy.name.length>120||
            !integer(s.enemy.hp,0,1000000)||!integer(s.enemy.maxHp,1,1000000)||s.enemy.hp>s.enemy.maxHp||
            !Array.isArray(s.players)||s.players.length!==2||s.players.filter(p=>p?.uid===uid).length!==1||
            !s.players.every(p=>object(p)&&typeof p.uid==='string'&&integer(p.hp,0,100000)&&integer(p.maxHp,1,100000)&&p.hp<=p.maxHp))
            throw Error('Kampfzustand ungültig.');
        return JSON.parse(JSON.stringify(s));
    };
    Object.assign(UI, {
        openCoopCombatView: function(options) {
            if(active||!options||!id(options.teamId)||typeof options.uid!=='string'||!options.uid||
                ['onAction','onRetry','isCurrent','canClose'].some(k=>typeof options[k]!=='function')||
                !window.CoopWalkActionGuard?.isBlocked()||typeof window.CoopWalkActionGuard.generation!=='function'||options.isCurrent()!==true||!document.body)
                throw Error('Gemeinsame Kampfansicht nicht bereit.');
            let state=snapshot(options.state,options.uid,options.teamId),busy=false,uncertain=false,connected=true,refreshing=false,error='',closed=false,lastFxRev=-1;
            const mountTarget=document.getElementById('main-content')||document.body;
            const overlay=document.createElement('section');overlay.className=mountTarget.id==='main-content'?'unter-header-fenster z-[4200] overflow-y-auto bg-black text-green-400 p-4':'fixed inset-0 z-[4200] overflow-y-auto bg-black text-green-400 p-4';
            overlay.dataset.coopInteractive='1';
            overlay.dataset.coopCombatOverlay='1';
            overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Gemeinsamer Kampf');
            const token={},guardGeneration=window.CoopWalkActionGuard.generation();active=token;
            const valid=()=>!closed&&active===token&&window.CoopWalkActionGuard?.isBlocked()===true&&window.CoopWalkActionGuard.generation()===guardGeneration&&options.isCurrent()===true;
            const node=(tag,text,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;return el;};
            const button=(parent,text,action,disabled)=>{const el=node('button',text,'border border-green-500 px-4 py-3 m-1 text-lg disabled:opacity-40');
                el.type='button';el.disabled=disabled;el.onclick=action;parent.appendChild(el);return el;};
            const accept=(candidate,minimum)=>{const next=snapshot(candidate,options.uid,options.teamId);
                if(next.id!==state.id||next.revision<minimum||next.revision===state.revision&&JSON.stringify(next)!==JSON.stringify(state))throw Error('Kampfstand veraltet.');state=next;};
            async function perform(action,part,retrying=false){
                if(busy||refreshing||!valid()||(!retrying&&!connected)||(!retrying&&uncertain)||(!retrying&&(state.status!=='active'||state.players[state.turn].uid!==options.uid)))return;
                busy=true;error='';render();const previous=state.revision;
                try{
                    const next=retrying?await options.onRetry():await options.onAction({teamId:state.teamId,battleId:state.id,revision:state.revision,action,...(action==='attack'?{part}:{})});
                    if(!valid())throw Error('Kampfsitzung geändert.');accept(next,previous+1);uncertain=false;
                }catch(e){uncertain=true;error='KAMPFZUG UNGEKLÄRT – WIEDERHERSTELLUNG ERFORDERLICH';}
                finally{busy=false;if(!closed)render();}
            }
            async function resolve(){
                if(busy||refreshing||!uncertain||!valid()||typeof options.onResolve!=='function')return;
                busy=true;error='';render();const previous=state.revision;
                try{const answer=await options.onResolve();if(!valid()||!object(answer)||!['cancelled','committed'].includes(answer.outcome))throw Error('Kampfauflösung ungültig.');
                    accept(answer.state,previous+(answer.outcome==='committed'?1:0));uncertain=false;
                }catch(e){uncertain=true;error='KAMPFZUG UNGEKLÄRT – WIEDERHERSTELLUNG ERFORDERLICH';}
                finally{busy=false;if(!closed)render();}
            }
            function render(){
                const existing3d=overlay.querySelector('#vats-3d-stage');
                if(existing3d)existing3d.remove();
                overlay.replaceChildren();
                const box=node('div','','pip-modal-box max-w-2xl mx-auto');overlay.appendChild(box);
                const hdr=node('div','','pip-header mb-3');
                hdr.appendChild(node('h2','GEMEINSAMER KAMPF · V.A.T.S.','pip-title'));
                box.appendChild(hdr);
                const own=state.status==='active'&&state.players[state.turn].uid===options.uid;
                const player=state.players.find(p=>p.uid===options.uid);
                const perStat=Number.isFinite(player?.per)?player.per:5;
                const strStat=Number.isFinite(player?.str)?player.str:5;
                const isRanged=player?.ranged!==false;
                const baseDmg=Number.isFinite(player?.damage)?player.damage:5;
                const perkLevel=Number.isFinite(player?.weaponPerk)?player.weaponPerk:0;
                const calcZoneStats=idx=>{
                    const zones=[
                        {name:'KOPF',hit:0.6,dmg:2.0},
                        {name:'KÖRPER',hit:1.0,dmg:1.0},
                        {name:'BEINE',hit:1.3,dmg:0.8},
                        {name:'⚡ SCHWACHSTELLE',hit:0.85,dmg:1.8}
                    ];
                    const z=zones[idx]||zones[1];
                    const comboReady=Boolean(state.comboArmed&&state.comboArmed.by!==options.uid);
                    const markReady=Boolean(state.weakpointMark&&state.weakpointMark.by!==options.uid);
                    const comboHit=(comboReady?15:0)+(markReady?(Number(state.weakpointMark.bonusHitPct)||25):0);
                    const comboMult=(comboReady?(1+(Number(state.comboArmed.bonusPct)||20)/100):1)*(markReady?(1+(Number(state.weakpointMark.bonusDmgPct)||40)/100):1);
                    const hitChance=Math.min(95,Math.floor((50+perStat*5)*z.hit+(isRanged?0:20)+comboHit));
                    const estDmg=Math.max(1,Math.floor(Math.floor((baseDmg+(isRanged?0:Math.floor(strStat/2)))*(1+perkLevel*0.1))*z.dmg*comboMult));
                    return {...z,hitChance,estDmg};
                };
                const hasTelegraph=Boolean(state.bossTelegraph);
                const hasMarkedWeakpoint=Boolean(state.weakpointMark&&state.weakpointMark.by!==options.uid);
                const visibleZoneIndices=(hasTelegraph||hasMarkedWeakpoint)?[0,1,2,3]:[0,1,2];
                const noAmmo=player.ranged===true&&integer(player.ammo,0,1000000)&&integer(player.ammoCost,1,1000)&&player.ammo<player.ammoCost;
                const disabled=!valid()||busy||refreshing||uncertain||!connected||!own;
                const enemyImgSrc=monsterImgFor(state.enemy);
                const imgWrap=node('div','','vats-monster-frame relative mx-auto mb-2 w-full max-w-[260px] aspect-[16/9] border border-green-600/80 bg-black/80 overflow-hidden flex items-center justify-center rounded shadow-[0_0_18px_rgba(57,255,20,0.2)]');
                imgWrap.innerHTML=`<svg viewBox="0 0 160 90" aria-hidden="true" class="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-35"><circle cx="80" cy="45" r="34" fill="none" stroke="#39ff14" stroke-width="0.8" stroke-dasharray="4 3"/><line x1="12" y1="45" x2="148" y2="45" stroke="#39ff14" stroke-width="0.5" stroke-opacity="0.6"/><line x1="80" y1="6" x2="80" y2="84" stroke="#39ff14" stroke-width="0.5" stroke-opacity="0.6"/></svg><div class="vats-scope-scan z-20" aria-hidden="true"></div>`;
                if(enemyImgSrc){
                    const img=document.createElement('img');
                    img.id='enemy-img';
                    img.src=enemyImgSrc;
                    img.alt=state.enemy.name;
                    img.className='w-full h-full object-contain artwork-soft relative z-10';
                    imgWrap.appendChild(img);
                }else{
                    imgWrap.appendChild(node('span','👾','text-6xl relative z-10'));
                }
                const use3dVats=Boolean(typeof window!=='undefined'&&window.World3D&&typeof window.World3D.isVats3dEnabled==='function'&&window.World3D.isVats3dEnabled());
                if(use3dVats&&existing3d){
                    imgWrap.appendChild(existing3d);
                }
                if(state.status==='active'){
                    const zonesOverlay=node('div','','absolute inset-0 z-30 flex flex-col justify-between p-1.5');
                    visibleZoneIndices.forEach(i=>{
                        const zs=calcZoneStats(i);
                        const zBtn=document.createElement('div');
                        zBtn.setAttribute('role','button');
                        zBtn.tabIndex=(disabled||noAmmo)?-1:0;
                        zBtn.setAttribute('aria-disabled',String(Boolean(disabled||noAmmo)));
                        zBtn.className=`flex items-center justify-between px-2.5 py-0.5 text-xs font-mono border rounded transition-colors select-none ${own&&!disabled&&!noAmmo?(i===3?'border-amber-400 bg-red-950/75 text-amber-200 hover:bg-red-900/70 cursor-pointer':'border-green-500/60 bg-black/60 text-yellow-300 hover:bg-green-900/50 hover:border-yellow-400 cursor-pointer'):'border-green-900/40 bg-black/45 text-green-600/70 cursor-not-allowed'}`;
                        const left=node('span',zs.name,'font-bold tracking-wider');
                        const right=node('span',`${zs.hitChance}% · ~${zs.estDmg} DMG (×${zs.dmg})`,'font-bold');
                        zBtn.append(left,right);
                        if(!(disabled||noAmmo)){
                            zBtn.onclick=()=>perform('attack',i);
                            zBtn.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();perform('attack',i);}};
                        }
                        zonesOverlay.appendChild(zBtn);
                    });
                    imgWrap.appendChild(zonesOverlay);
                }
                if(use3dVats){
                    const camBtn=document.createElement('button');
                    camBtn.id='btn-vats-duel-cam';
                    camBtn.type='button';
                    camBtn.className='absolute bottom-1 right-1 z-[45] px-1.5 py-0.5 text-[10px] font-mono font-bold bg-black/85 border border-cyan-400/80 text-cyan-200 rounded hover:border-yellow-400';
                    const isDuel=typeof window.World3D.getVatsCameraMode==='function'?window.World3D.getVatsCameraMode()==='duel':true;
                    camBtn.textContent=isDuel?'🎥 DUELL':'🎯 FOKUS';
                    camBtn.onclick=ev=>{ev.stopPropagation();if(typeof window.World3D.toggleVatsCameraMode==='function')window.World3D.toggleVatsCameraMode();};
                    imgWrap.appendChild(camBtn);
                }
                box.appendChild(imgWrap);
                if(use3dVats&&typeof window.World3D.ensureReadyForVats==='function'){
                    window.World3D.ensureReadyForVats(state.enemy);
                    if(state.revision!==lastFxRev&&state.lastEvent){
                        lastFxRev=state.revision;
                        const ev=state.lastEvent;
                        if(ev.type==='hit'&&typeof window.World3D.triggerVatsHit==='function'){
                            window.World3D.triggerVatsHit('laser',ev.crit?'crit':'hit','torso');
                        }else if(ev.type==='miss'&&typeof window.World3D.triggerVatsHit==='function'){
                            window.World3D.triggerVatsHit('laser','miss','torso');
                        }else if(ev.type==='enemy'){
                            if(ev.damage>0&&typeof window.World3D.triggerEnemyCounterHit==='function')window.World3D.triggerEnemyCounterHit();
                        }else if((ev.type==='heal'||ev.type==='aid')&&typeof window.World3D.triggerPlayerHeal==='function'){
                            window.World3D.triggerPlayerHeal();
                        }
                    }
                }
                box.appendChild(node('p',`${state.enemy.name}${state.enemy.isBoss?` · PHASE ${state.bossPhase||1}/3`:''} · ${state.enemy.hp}/${state.enemy.maxHp} TP`,'text-xl font-bold text-red-400 mb-1'));
                if(state.bossTelegraph){
                    box.appendChild(node('div',`☢️ BOSS-TELEGRAPH: ${state.bossTelegraph.title} (${state.bossTelegraph.dmgMult}× AoE) — SCHWACHSTELLE [4] zum Kontern oder 💨 AUSWEICHEN (-75%)!`,'mb-2 px-2.5 py-1.5 border border-red-500 bg-red-950/60 text-amber-200 font-mono text-xs font-bold'));
                }
                if(state.weakpointMark&&state.weakpointMark.by!==options.uid){
                    box.appendChild(node('div',`🎯 SCHWACHSTELLE MARKIERT: +${state.weakpointMark.bonusDmgPct||40}% DMG & +${state.weakpointMark.bonusHitPct||25}% Treffer — V.A.T.S. [4] freigeschaltet!`,'mb-2 px-2.5 py-1 border border-amber-400 bg-amber-950/50 text-amber-200 font-mono text-xs font-bold'));
                }
                if(state.aggroGuard?.uid){
                    box.appendChild(node('div',`🛡️ AGGRO GEBUNDEN: ${state.aggroGuard.uid===options.uid?'Du ziehst':'Partner zieht'} das nächste Feindfeuer auf sich (+${state.aggroGuard.armorBonus||0} Rüstung)!`,'mb-2 px-2.5 py-1 border border-emerald-500 bg-emerald-950/40 text-emerald-200 font-mono text-xs font-bold'));
                }
                if(state.comboArmed&&state.comboArmed.by!==options.uid){
                    box.appendChild(node('div',`🤝 TRUPP-KOMBO BEREIT: Dein nächster V.A.T.S.-Treffer erhält +${state.comboArmed.bonusPct||20}% DMG & +15% Trefferchance!`,'mb-2 px-2.5 py-1 border border-cyan-500 bg-cyan-950/50 text-cyan-200 font-mono text-xs font-bold'));
                }
                const enemyPct=Math.max(0,Math.min(100,Math.round((state.enemy.hp/state.enemy.maxHp)*100)));
                const hpBarWrap=node('div','','w-full h-3 bg-green-950 border border-green-700 mb-3 relative overflow-hidden');
                const hpBarFill=node('div','','h-full bg-green-500 transition-all duration-300');
                hpBarFill.style.width=`${enemyPct}%`;
                hpBarWrap.appendChild(hpBarFill);
                hpBarWrap.appendChild(node('div','','vats-hp-segments'));
                box.appendChild(hpBarWrap);
                state.players.forEach((p,i)=>box.appendChild(node('p',`${p.uid===options.uid?'DU':i===0?'GASTGEBER':'GAST'} · ${p.hp}/${p.maxHp} TP${state.status==='active'&&state.players[state.turn].uid===p.uid?' ◀ AM ZUG':''}`,`text-lg ${state.status==='active'&&state.players[state.turn].uid===p.uid?'text-yellow-300 font-bold':''}`)));
                if(player&&(integer(player.damage,1,100000)||integer(player.stimpacks,0,100000))){
                    const info=[];
                    if(integer(player.damage,1,100000))info.push(`DMG ${player.damage}`);
                    if(Number.isFinite(player.crit))info.push(`KRIT ${player.crit}%`);
                    if(player.ranged===true&&integer(player.ammo,0,1000000))info.push(`MUN ${player.ammo}`);
                    if(integer(player.stimpacks,0,100000))info.push(`STIM ${player.stimpacks}`);
                    if(info.length)box.appendChild(node('p',info.join(' · '),'text-xs text-green-300 font-mono mt-1'));
                }
                const formatLastEvent=ev=>{
                    if(!ev||typeof ev!=='object')return '';
                    const actor=aUid=>aUid===options.uid?'Du':'Partner';
                    if(ev.type==='hit')return `${actor(ev.uid)} trifft für ${ev.damage} TP${ev.crit?' (KRIT!)':''}${ev.marked?' (🎯 MARKIERT!)':''}${ev.combo?' (🤝 KOMBO!)':''}${ev.interrupted?' (⚡ BOSS UNTERBROCHEN!)':''}.`;
                    if(ev.type==='miss')return `${actor(ev.uid)} verfehlt das Ziel.`;
                    if(ev.type==='heal')return `${actor(ev.uid)} heilt +${ev.healed} TP.`;
                    if(ev.type==='aid')return `${actor(ev.uid)} heilt Partner für +${ev.healed} TP.`;
                    if(ev.type==='teamHeal')return `${actor(ev.uid)} wirkt Team-Heilung (+${ev.healedSelf} / +${ev.healedPartner} TP).`;
                    if(ev.type==='taunt')return `${actor(ev.uid)} zieht Aggro (+${ev.armorBonus||0} Rüstung)!`;
                    if(ev.type==='mark')return `${actor(ev.uid)} markiert die Boss-Schwachstelle (+40% DMG, +25% Hit)!`;
                    if(ev.type==='cover')return `${actor(ev.uid)} gibt Deckungsfeuer (-25% Feind-Treffer, -35% DMG, Kombo +25% bereit!).`;
                    if(ev.type==='evade')return `${actor(ev.uid)} geht in Ausweich-Deckung (-75% AoE-Schaden).`;
                    if(ev.type==='flee')return `${actor(ev.uid)} leitet Rückzug ein.`;
                    if(ev.type==='flee-failed')return `${actor(ev.uid)}: Fluchtversuch gescheitert!`;
                    if(ev.type==='boss-aoe'){
                        const pre=ev.after?formatLastEvent(ev.after)+' ':'';
                        const myDmg=ev.damages?.[options.uid]||0;
                        return `${pre}☢️ ${ev.title||'BOSS-AOE'} trifft den Trupp (-${myDmg} TP)!`;
                    }
                    if(ev.type==='enemy'){
                        const pre=ev.after?formatLastEvent(ev.after)+' ':'';
                        return pre+(ev.damage>0?`${state.enemy.name} trifft ${actor(ev.target)} für ${ev.damage} TP!`:`${state.enemy.name} verfehlt ${actor(ev.target)}.`);
                    }
                    return '';
                };
                const eventLine=formatLastEvent(state.lastEvent);
                if(eventLine)box.appendChild(node('p',eventLine,'text-xs text-cyan-300 font-mono mt-2 border-l-2 border-cyan-700 pl-2'));
                if(state.status==='active'){
                    const turnBanner=node('div','',`mt-3 px-3 py-2 border font-mono text-sm ${own?'border-[#39ff14] bg-green-950/50 text-[#39ff14] font-bold':'border-yellow-500/80 bg-yellow-950/35 text-yellow-300 font-bold'}`);
                    turnBanner.textContent=own?'🎯 DEIN ZUG — Wähle eine V.A.T.S.-Zone (Kopf/Körper/Beine) oder Aktion!':'⏳ PARTNER AM ZUG — Bitte warten, du bist danach direkt an der Reihe!';
                    box.appendChild(turnBanner);
                }else{
                    box.appendChild(node('p',state.status==='won'?'GEGNER BESIEGT':state.status==='fled'?'KAMPF VERLASSEN':'KOOP-TEAM BESIEGT – KAMPF UNTERBROCHEN','mt-4 text-yellow-400 font-bold'));
                }
                if(state.status==='won'&&object(state.reward)&&integer(state.reward.xp,0,1000000)&&integer(state.reward.caps,0,1000000)){
                    box.appendChild(node('p',`EP: ${state.reward.xp} · KRONKORKEN: ${state.reward.caps}`,'mt-2'));
                    const items=state.reward.items?.[options.uid];if(Array.isArray(items))box.appendChild(node('p',`DEINE BEUTE: ${items.map(item=>typeof item==='string'?item:item?.props?.name||item?.id||'UNBEKANNT').join(', ')||'KEINE'}`,'mt-1'));
                    box.appendChild(node('p','BELOHNUNG NOCH NICHT GUTGESCHRIEBEN','text-yellow-400'));
                }
                if(!connected)box.appendChild(node('p','VERBINDUNG UNBESTÄTIGT – AKTIONEN GESPERRT','text-red-400 mt-3'));
                if(error)box.appendChild(node('p',error,'text-red-400 mt-3'));
                const controls=node('div','','mt-4');box.appendChild(controls);
                const noHeal=integer(player.stimpacks,0,100000)&&player.stimpacks===0||player.hp>=player.maxHp;
                const partner=state.players.find(p=>p.uid!==options.uid);
                const noAid=!partner||(integer(player.stimpacks,0,100000)&&player.stimpacks===0)||partner.hp>=partner.maxHp;
                const zonesRow=node('div','','flex flex-wrap gap-2 mb-2');
                controls.appendChild(zonesRow);
                visibleZoneIndices.forEach(i=>{
                    const zs=calcZoneStats(i);
                    const cell=node('div','','inline-flex flex-col items-center');
                    button(cell,zs.name,()=>perform('attack',i),disabled||noAmmo);
                    cell.appendChild(node('span',`${zs.hitChance}% · ~${zs.estDmg} DMG`,'text-[11px] font-mono text-yellow-300 leading-none mb-1'));
                    zonesRow.appendChild(cell);
                });
                const noTeamHeal=(integer(player.stimpacks,0,100000)&&player.stimpacks===0)||(player.hp>=player.maxHp&&(!partner||partner.hp>=partner.maxHp));
                button(controls,'HEILEN',()=>perform('heal'),disabled||noHeal);
                button(controls,'PARTNER HEILEN',()=>perform('aid'),disabled||noAid);
                button(controls,'💉 TEAM-HEILUNG',()=>perform('teamHeal'),disabled||noTeamHeal);
                button(controls,'🛡️ AGGRO',()=>perform('taunt'),disabled);
                button(controls,'🎯 MARKIEREN',()=>perform('mark'),disabled);
                button(controls,'DECKUNG',()=>perform('cover'),disabled);
                if(state.enemy.isBoss||hasTelegraph)button(controls,'💨 AUSWEICHEN',()=>perform('evade'),disabled);
                button(controls,'FLUCHT',()=>perform('flee'),disabled);
                if(uncertain){button(controls,'VORGANG ERNEUT PRÜFEN',()=>perform(undefined,undefined,true),!valid()||busy||refreshing);
                    if(typeof options.onResolve==='function')button(controls,'VORGANG SICHER KLÄREN',resolve,!valid()||busy||refreshing);}
                if(state.status==='down'&&window.CoopSession&&typeof window.CoopSession.leave==='function'){
                    button(controls,'KOOP VERLASSEN',()=>{window.CoopSession.leave({reason:'Koop nach Kampfniederlage verlassen.'}).catch(()=>{});},busy||refreshing);
                }
                button(controls,'SCHLIESSEN',()=>{if(!busy&&!refreshing&&!uncertain&&valid()&&options.canClose()===true)handle.close();},busy||refreshing||uncertain||!valid());
            }
            const onKeyDown=e=>{
                if(!valid())return;
                if(e.target&&typeof e.target.closest==='function'&&e.target.closest('input, textarea, select'))return;
                if(e.key==='1'||e.key==='2'||e.key==='3'||(e.key==='4'&&(state.bossTelegraph||(state.weakpointMark&&state.weakpointMark.by!==options.uid)))){
                    const part=Number(e.key)-1;
                    const p=state.players.find(pl=>pl.uid===options.uid);
                    const noAmmoNow=p?.ranged===true&&integer(p.ammo,0,1000000)&&integer(p.ammoCost,1,1000)&&p.ammo<p.ammoCost;
                    if(!noAmmoNow){e.preventDefault();perform('attack',part);}
                }
            };
            if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
                window.addEventListener('keydown',onKeyDown);
            }
            const handle=Object.freeze({
                update(next){if(!valid()||busy||uncertain)throw Error('Kampfansicht nicht bereit.');accept(next,state.revision);render();},
                setConnection(value){if(!valid()||typeof value!=='boolean')throw Error('Kampfansicht nicht bereit.');connected=value;render();},
                setRefreshing(value){if(!valid()||typeof value!=='boolean'||busy)throw Error('Kampfansicht nicht bereit.');refreshing=value;render();},
                close(){if(busy||refreshing||uncertain||!valid()||options.canClose()!==true)throw Error('Kampfabschluss nicht bestätigt.');closed=true;if(typeof window!=='undefined'&&typeof window.removeEventListener==='function'){window.removeEventListener('keydown',onKeyDown);}if(typeof window!=='undefined'&&window.World3D&&typeof window.World3D.unmountVats==='function'){window.World3D.unmountVats();}overlay.remove();active=null;if(typeof options.onClosed==='function')options.onClosed();}
            });
            mountTarget.appendChild(overlay);render();return handle;
        }
    });
})();
