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
            let state=snapshot(options.state,options.uid,options.teamId),busy=false,uncertain=false,connected=true,refreshing=false,error='',closed=false;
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
                overlay.replaceChildren();
                const box=node('div','','max-w-2xl mx-auto border-2 border-green-500 p-4 bg-black');overlay.appendChild(box);
                box.appendChild(node('h2','GEMEINSAMER KAMPF','text-3xl font-bold mb-3'));
                const enemyImgSrc=monsterImgFor(state.enemy);
                if(enemyImgSrc){
                    const imgWrap=node('div','','mb-3 w-full max-w-[260px] aspect-[16/9] border border-green-700 bg-black overflow-hidden');
                    const img=document.createElement('img');
                    img.src=enemyImgSrc;
                    img.alt=state.enemy.name;
                    img.className='w-full h-full object-contain artwork-soft';
                    imgWrap.appendChild(img);
                    box.appendChild(imgWrap);
                }
                box.appendChild(node('p',`${state.enemy.name} · ${state.enemy.hp}/${state.enemy.maxHp} TP`,'text-xl mb-1'));
                const enemyPct=Math.max(0,Math.min(100,Math.round((state.enemy.hp/state.enemy.maxHp)*100)));
                const hpBarWrap=node('div','','w-full h-2 bg-green-950 border border-green-800 mb-3');
                const hpBarFill=node('div','','h-full bg-green-500');
                hpBarFill.style.width=`${enemyPct}%`;
                hpBarWrap.appendChild(hpBarFill);
                box.appendChild(hpBarWrap);
                state.players.forEach((p,i)=>box.appendChild(node('p',`${p.uid===options.uid?'DU':i===0?'GASTGEBER':'GAST'} · ${p.hp}/${p.maxHp} TP`,'text-lg')));
                const own=state.status==='active'&&state.players[state.turn].uid===options.uid;
                const player=state.players.find(p=>p.uid===options.uid);
                if(player&&(integer(player.damage,1,100000)||integer(player.stimpacks,0,100000))){
                    const info=[];
                    if(integer(player.damage,1,100000))info.push(`DMG ${player.damage}`);
                    if(player.ranged===true&&integer(player.ammo,0,1000000))info.push(`MUN ${player.ammo}`);
                    if(integer(player.stimpacks,0,100000))info.push(`STIM ${player.stimpacks}`);
                    if(info.length)box.appendChild(node('p',info.join(' · '),'text-xs text-green-300 font-mono mt-1'));
                }
                if(window.VatsSystem&&typeof window.VatsSystem.getBodyParts==='function'){
                    const vatsParts=window.VatsSystem.getBodyParts(state.enemy).slice(0,3);
                    if(vatsParts.length){
                        box.appendChild(node('p','V.A.T.S.: '+vatsParts.map(p=>`${p.name} (×${p.dmgMod})`).join(' · '),'text-xs text-yellow-300/90 font-mono mt-1'));
                    }
                }
                const formatLastEvent=ev=>{
                    if(!ev||typeof ev!=='object')return '';
                    const actor=aUid=>aUid===options.uid?'Du':'Partner';
                    if(ev.type==='hit')return `${actor(ev.uid)} trifft für ${ev.damage} TP${ev.crit?' (KRIT!)':''}.`;
                    if(ev.type==='miss')return `${actor(ev.uid)} verfehlt das Ziel.`;
                    if(ev.type==='heal')return `${actor(ev.uid)} heilt +${ev.healed} TP.`;
                    if(ev.type==='aid')return `${actor(ev.uid)} heilt Partner für +${ev.healed} TP.`;
                    if(ev.type==='cover')return `${actor(ev.uid)} gibt Deckungsfeuer (-25% Feind-Treffer, -35% DMG).`;
                    if(ev.type==='flee')return `${actor(ev.uid)} leitet Rückzug ein.`;
                    if(ev.type==='flee-failed')return `${actor(ev.uid)}: Fluchtversuch gescheitert!`;
                    if(ev.type==='enemy'){
                        const pre=ev.after?formatLastEvent(ev.after)+' ':'';
                        return pre+(ev.damage>0?`${state.enemy.name} trifft ${actor(ev.target)} für ${ev.damage} TP!`:`${state.enemy.name} verfehlt ${actor(ev.target)}.`);
                    }
                    return '';
                };
                const eventLine=formatLastEvent(state.lastEvent);
                if(eventLine)box.appendChild(node('p',eventLine,'text-xs text-cyan-300 font-mono mt-2 border-l-2 border-cyan-700 pl-2'));
                box.appendChild(node('p',state.status==='active'?(own?'DEIN ZUG':'PARTNER AM ZUG'):
                    state.status==='won'?'GEGNER BESIEGT':state.status==='fled'?'KAMPF VERLASSEN':'KOOP-TEAM BESIEGT – KAMPF UNTERBROCHEN','mt-4 text-yellow-400 font-bold'));
                if(state.status==='won'&&object(state.reward)&&integer(state.reward.xp,0,1000000)&&integer(state.reward.caps,0,1000000)){
                    box.appendChild(node('p',`EP: ${state.reward.xp} · KRONKORKEN: ${state.reward.caps}`,'mt-2'));
                    const items=state.reward.items?.[options.uid];if(Array.isArray(items))box.appendChild(node('p',`DEINE BEUTE: ${items.map(item=>typeof item==='string'?item:item?.props?.name||item?.id||'UNBEKANNT').join(', ')||'KEINE'}`,'mt-1'));
                    box.appendChild(node('p','BELOHNUNG NOCH NICHT GUTGESCHRIEBEN','text-yellow-400'));
                }
                if(!connected)box.appendChild(node('p','VERBINDUNG UNBESTÄTIGT – AKTIONEN GESPERRT','text-red-400 mt-3'));
                if(error)box.appendChild(node('p',error,'text-red-400 mt-3'));
                const controls=node('div','','mt-4');box.appendChild(controls);
                const disabled=!valid()||busy||refreshing||uncertain||!connected||!own;
                const noAmmo=player.ranged===true&&integer(player.ammo,0,1000000)&&integer(player.ammoCost,1,1000)&&player.ammo<player.ammoCost;
                const noHeal=integer(player.stimpacks,0,100000)&&player.stimpacks===0||player.hp>=player.maxHp;
                const partner=state.players.find(p=>p.uid!==options.uid);
                const noAid=!partner||(integer(player.stimpacks,0,100000)&&player.stimpacks===0)||partner.hp>=partner.maxHp;
                ['KOPF','KÖRPER','BEINE'].forEach((label,i)=>button(controls,label,()=>perform('attack',i),disabled||noAmmo));
                button(controls,'HEILEN',()=>perform('heal'),disabled||noHeal);
                button(controls,'PARTNER HEILEN',()=>perform('aid'),disabled||noAid);
                button(controls,'DECKUNG',()=>perform('cover'),disabled);
                button(controls,'FLUCHT',()=>perform('flee'),disabled);
                if(uncertain){button(controls,'VORGANG ERNEUT PRÜFEN',()=>perform(undefined,undefined,true),!valid()||busy||refreshing);
                    if(typeof options.onResolve==='function')button(controls,'VORGANG SICHER KLÄREN',resolve,!valid()||busy||refreshing);}
                if(state.status==='down'&&window.CoopSession&&typeof window.CoopSession.leave==='function'){
                    button(controls,'KOOP VERLASSEN',()=>{window.CoopSession.leave({reason:'Koop nach Kampfniederlage verlassen.'}).catch(()=>{});},busy||refreshing);
                }
                button(controls,'SCHLIESSEN',()=>{if(!busy&&!refreshing&&!uncertain&&valid()&&options.canClose()===true)handle.close();},busy||refreshing||uncertain||!valid());
            }
            const handle=Object.freeze({
                update(next){if(!valid()||busy||uncertain)throw Error('Kampfansicht nicht bereit.');accept(next,state.revision);render();},
                setConnection(value){if(!valid()||typeof value!=='boolean')throw Error('Kampfansicht nicht bereit.');connected=value;render();},
                setRefreshing(value){if(!valid()||typeof value!=='boolean'||busy)throw Error('Kampfansicht nicht bereit.');refreshing=value;render();},
                close(){if(busy||refreshing||uncertain||!valid()||options.canClose()!==true)throw Error('Kampfabschluss nicht bestätigt.');closed=true;overlay.remove();active=null;if(typeof options.onClosed==='function')options.onClosed();}
            });
            mountTarget.appendChild(overlay);render();return handle;
        }
    });
})();
