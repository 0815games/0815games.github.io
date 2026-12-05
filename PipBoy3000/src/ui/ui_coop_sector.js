// Freiwillige Laboroberfläche: keine Aktivierung im Spiel, keine Autorisierung
// und kein Kartenwechsel. RTDB-Regeln und gesicherte Weltinstallation fehlen
// vor Freigabe. Text aus Netzwerkdaten wird ausschließlich als Text gesetzt.
window.CoopSectorTravelUI = Object.freeze({
    open(options) {
        const guard=window.CoopWalkActionGuard, travel=options?.travel;
        if (!guard?.isBlocked() || !travel || ['read','request','respond'].some(k=>typeof travel[k]!=='function') ||
            typeof options.getState!=='function' || typeof options.isCurrent!=='function' || typeof options.uid!=='string' || !document.body)
            throw new Error('Sektorwechselanzeige nicht bereit.');
        const generation=guard.generation(), root=document.createElement('section');
        root.className='coop-sector-lab'; root.dataset.coopInteractive='1'; root.setAttribute('role','region');root.setAttribute('aria-label','Gemeinsamer Sektorwechsel');
        const title=document.createElement('strong');title.textContent='GEMEINSAMER SEKTORWECHSEL';root.appendChild(title);
        const message=document.createElement('p');message.setAttribute('role','status');message.setAttribute('aria-live','polite');root.appendChild(message);
        const actions=document.createElement('div');root.appendChild(actions);document.body.appendChild(root);
        let closed=false,busy=false,record=null,epoch=0,error='',loaded=false;const callbacks=new Map(),directions=new Map();
        const pollMs=options.pollIntervalMs===undefined?1500:options.pollIntervalMs;
        if(!Number.isInteger(pollMs)||pollMs<1000||pollMs>10000){root.remove();throw Error('Sektorintervall ungültig.');}
        const valid=()=>!closed && guard.isBlocked() && guard.generation()===generation && options.isCurrent()===true;
        const button=(text,callback)=>{const b=document.createElement('button');b.type='button';b.className='action-button text-xs';b.textContent=text;
            callbacks.set(b,callback);b.addEventListener('click',()=>activate(b));actions.appendChild(b);return b;};
        const render=()=>{
            callbacks.clear();directions.clear();actions.replaceChildren();if(!valid()){message.textContent='Sektorverbindung nicht verfügbar.';return;}
            if(error){message.textContent=error;return;}
            if(!loaded){message.textContent='Sektoranfrage wird geladen.';return;}
            const state=options.getState(),p=record;
            if(!state?.sector || !Number.isInteger(state.sector.x) || !Number.isInteger(state.sector.y)){message.textContent='Aktueller Sektor fehlt.';return;}
            if(p?.status==='pending'){
                message.textContent=`Anfrage: Sektor ${p.toX}, ${p.toY}.`;
                if(p.initiator===options.uid)button('Anfrage abbrechen',()=>travel.respond(p,'cancelled'));
                else {button('Gemeinsam wechseln',()=>travel.respond(p,'accepted'));button('Ablehnen',()=>travel.respond(p,'declined'));}
            }else if(p?.status==='accepted'){
                message.textContent=`Sektor ${p.toX}, ${p.toY} bestätigt. Vorbereitung läuft; beide bleiben gesperrt.`;
            }else{
                message.textContent=p?.status==='declined'?'Anfrage abgelehnt. Beide bleiben im Sektor.':p?.status==='expired'?'Anfrage abgelaufen. Beide bleiben im Sektor.':'Ziel für gemeinsame Anfrage wählen.';
                for(const [label,dx,dy] of [['Norden',0,-1],['Westen',-1,0],['Süden',0,1],['Osten',1,0]]){
                    const x=state.sector.x+dx,y=state.sector.y+dy;if(x>=0&&x<10&&y>=0&&y<10)directions.set(`${dx},${dy}`,button(label,()=>travel.request(x,y)));
                }
            }
            for(const b of callbacks.keys())b.disabled=busy;
        };
        const refresh=async()=>{
            if(!valid()||busy)return false;busy=true;error='';const run=++epoch;render();
            try{const value=await travel.read();if(!valid()||run!==epoch)return false;record=value;loaded=true;return true;}
            catch(_){if(valid()&&run===epoch){record=null;error='Anfrage konnte nicht geladen werden.';}return false;}
            finally{if(run===epoch){busy=false;if(valid())render();}}
        };
        const activate=async b=>{
            if(!valid()||busy||!callbacks.has(b))return false;const action=callbacks.get(b);busy=true;error='';epoch++;render();
            try{await action();if(!valid())return false;busy=false;await refresh();return true;}
            catch(_){if(valid()){busy=false;error='Sektorantwort nicht bestätigt. Verbindung prüfen.';render();}return false;}
        };
        render();
        const timer=window.setInterval(()=>{if(valid())refresh();},pollMs);
        refresh();
        return Object.freeze({
            refresh,
            requestDirection(dx,dy){if(!valid()||busy||error||!loaded)return false;const b=directions.get(`${dx},${dy}`);if(!b)return false;activate(b);return true;},
            // Wenn die Laufsteuerung alle DOM-Ereignisse abfängt, darf sie
            // ausschließlich diese Buttons direkt bedienen; das Ereignis wird
            // trotzdem blockiert und nicht an andere Spielfunktionen gereicht.
            handleInput(event){
                if(!valid()||busy||!event)return false;
                const target=event.target;
                if(!callbacks.has(target))return false;
                if(event.type==='pointerdown' || event.type==='keydown' && (event.key==='Enter'||event.key===' ')){activate(target);return true;}
                return false;
            },
            close(){closed=true;epoch++;window.clearInterval(timer);callbacks.clear();directions.clear();root.remove();},
            element:root
        });
    }
});
