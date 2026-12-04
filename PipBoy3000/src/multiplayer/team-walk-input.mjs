// Reines Eingabe-Labor, NICHT im Spiel eingebunden. Die Capture-Sperre ist
// weder Autorisierung noch Schutz vor direktem Game-Aufruf, laufenden Timern,
// frühen anderen Capture-Handlern, fremden Tabs oder automatischen Saves.
// Vor dem echten Test müssen ALLE diese Wege separat gesichert werden.
const events=['keydown','keyup','keypress','click','dblclick','pointerdown','pointerup','pointermove','pointercancel',
    'mousedown','mouseup','touchstart','touchmove','touchend','touchcancel','submit','contextmenu','wheel'];
const directions=Object.freeze({ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],
    w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]});

// Kleiner Adapter für die vorhandene Touch-Schleife; keine Garantie, dass
// weitere Timer, bereits laufende Aktionen oder andere Eingaben gestoppt sind.
export function createWalkJoystickStopper(ui) {
    if (!ui || !ui.touchState || typeof ui.stopJoystick!=='function') throw new Error('Joysticksteuerung nicht bereit.');
    return ()=>{
        const state=ui.touchState;
        if (!state) throw new Error('Joysticksteuerung geändert.');
        if (state.active || state.timer) ui.stopJoystick();
        return ui.touchState===state && !state.active && !state.timer;
    };
}

export function createTeamWalkInput({window,run,canRelease,stopExistingInput,sectorUI,clock=Date.now,minStepMs=150}) {
    if (!window?.document || !run || typeof run.move!=='function' || typeof run.getPhase!=='function' ||
        typeof canRelease!=='function' || typeof stopExistingInput!=='function' || typeof clock!=='function' ||
        (sectorUI!==undefined && (!sectorUI || typeof sectorUI.handleInput!=='function')) ||
        !Number.isInteger(minStepMs) || minStepMs<100 || minStepMs>1000)
        throw new Error('Laufsteuerung unvollständig.');
    let phase='new',panel=null,lastStep=null,error=null;
    const buttons=new Map();
    const block=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();};
    const step=direction=>{
        if (!direction || run.getPhase()!=='active') return;
        try {
            const now=clock();
            if (!Number.isFinite(now) || (lastStep!==null && now<lastStep)) throw new Error('Laufuhr ungültig.');
            if (lastStep!==null && now-lastStep<minStepMs) return;
            lastStep=now;run.move(...direction);
        } catch(e) {error=e;phase='failed';}
    };
    const intercept=e=>{
        block(e); // Auch bei Fehlern bleibt die Eingabesicherung bestehen.
        if (phase!=='active') return;
        try { if (sectorUI && sectorUI.handleInput(e)===true) return; }
        catch(e) {error=e;phase='failed';return;}
        if (e.type==='keydown' && !e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
            const k=typeof e.key==='string' && e.key.length===1?e.key.toLowerCase():e.key;
            step(Object.hasOwn(directions,k)?directions[k]:null);
        } else if(e.type==='pointerdown' && e.isPrimary!==false && (e.pointerType==='touch' || e.pointerType==='mouse' || e.pointerType==='pen')) {
            step(buttons.get(e.target));
        }
    };
    return Object.freeze({
        getPhase:()=>phase,getError:()=>error,
        start(){
            if (phase!=='new' || run.getPhase()!=='active' || !window.document.body) throw new Error('Laufsteuerung nicht bereit.');
            // Erst alle Listener installieren, dann die Bedienelemente zeigen.
            // Ein fehlgeschlagener Aufbau hinterlässt Listener absichtlich
            // gesperrt; keine implizite Freigabe nach Teilfehler.
            phase='installing';
            try {
                for(const name of events) window.addEventListener(name,intercept,{capture:true,passive:false});
                // Eine bereits laufende Joystick-Schleife erzeugt Game.move
                // ohne neue Eingabeevents. Der Adapter muss sie synchron stoppen
                // und bestätigen; diese Prüfung deckt andere Timer NICHT ab.
                const stopped=stopExistingInput();
                if (stopped && typeof stopped.then==='function') Promise.resolve(stopped).catch(()=>{});
                if (stopped!==true) throw new Error('Vorherige Steuerung nicht gestoppt.');
                panel=window.document.createElement('div');panel.className='coop-walk-lab-controls';
                panel.setAttribute('role','group');panel.setAttribute('aria-label','Trupp-Lauftest');
                for(const [label,vector] of [['Hoch',[0,-1]],['Links',[-1,0]],['Runter',[0,1]],['Rechts',[1,0]]]) {
                    const b=window.document.createElement('button');b.type='button';b.textContent=label;
                    b.setAttribute('aria-label',label);buttons.set(b,vector);panel.appendChild(b);
                }
                window.document.body.appendChild(panel);phase='active';
            } catch(e){error=e;phase='failed';throw e;}
        },
        // Nur explizit nach unabhängiger Prüfung der wiederhergestellten
        // Heimat freigeben. Fehler oder fehlender Nachweis lassen Sperre aktiv.
        release(){
            if (!['active','failed'].includes(phase) || canRelease()!==true) throw new Error('Eingabefreigabe nicht bestätigt.');
            for(const name of events) window.removeEventListener(name,intercept,{capture:true});
            if(panel)panel.remove();panel=null;buttons.clear();phase='closed';
        }
    });
}
