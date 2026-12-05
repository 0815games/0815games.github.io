// Nur Labor: kein Serverstart und kein Produktions-Endpunkt. An den lokalen
// Emulatoradapter binden, niemals an Admin-Datenbank im echten Projekt.
// Keine Cookies/CORS; ausschließlich kurzlebige Bearer-Tokens im Header.
const path='/api/coop/team', hex=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const record=x=>x && typeof x==='object' && !Array.isArray(x);
const keys=(x,k)=>record(x) && Object.keys(x).sort().join(',')===k.split(',').sort().join(',');
export function createEmulatorTeamHttpHandler({service,positionService,sectorService,saveService,slotService,combatService,combatRewardService,allowedOrigin,maxBytes=8192,slotMaxBytes=32768}) {
    if (!service || ['create','join','leave','recoverOutcome','resolveOutcome','readActive'].some(k=>typeof service[k]!=='function') ||
        (positionService!==undefined && (!positionService || ['reserveSequence','publish','readOther'].some(k=>typeof positionService[k]!=='function'))) ||
        (sectorService!==undefined && (!sectorService || ['publish','read'].some(k=>typeof sectorService[k]!=='function'))) ||
        (saveService!==undefined && (!saveService || ['read','write','inspect','resolve'].some(k=>typeof saveService[k]!=='function'))) ||
        (slotService!==undefined && (!slotService || ['acquire','write','resolve','release','adopt','recoverBoundary','read'].some(k=>typeof slotService[k]!=='function'))) ||
        (combatService!==undefined && (!combatService || ['start','act','read','resolve'].some(k=>typeof combatService[k]!=='function'))) ||
        (combatRewardService!==undefined && (!combatRewardService || ['settle','settleOutcome'].some(k=>typeof combatRewardService[k]!=='function'))) ||
        typeof allowedOrigin!=='string' || !Number.isInteger(maxBytes) || maxBytes<512 || maxBytes>32768 ||
        !Number.isInteger(slotMaxBytes) || slotMaxBytes<maxBytes || slotMaxBytes>1024*1024+8192)
        throw new Error('Labor-Schnittstelle unvollständig.');
    let origin;try {origin=new URL(allowedOrigin);}catch{throw new Error('Ungültiger Labor-Origin.');}
    if (origin.origin!==allowedOrigin || origin.protocol!=='http:' || !['localhost','127.0.0.1','[::1]'].includes(origin.hostname) || !origin.port)
        throw new Error('Nur lokaler Labor-Origin erlaubt.');
    return async function handle(req,res){
        const reply=(status,body)=>{if(res.headersSent || res.destroyed)return;res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(body));};
        // Kein vertrauenswürdiger Forwarded-Header; nur direkte Loopback-Clients.
        if (!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket?.remoteAddress)) return reply(403,{error:'LAB_ONLY'});
        if (req.method!=='POST' || req.url!==path) return reply(404,{error:'NOT_FOUND'});
        if (req.headers.origin && req.headers.origin!==allowedOrigin) return reply(403,{error:'ORIGIN'});
        if (!/^application\/json\s*(?:;\s*charset=utf-8\s*)?$/i.test(req.headers['content-type'] || '')) return reply(415,{error:'CONTENT_TYPE'});
        const auth=/^Bearer ([^\s]{1,16384})$/.exec(req.headers.authorization || '');
        if (!auth) return reply(401,{error:'AUTH'});
        let chunks=[],size=0;
        try {
            for await (const chunk of req) {size+=chunk.length;if(size>(slotService?slotMaxBytes:maxBytes))return reply(413,{error:'SIZE'});chunks.push(chunk);}
        } catch {return reply(400,{error:'BODY'});}
        let data;try {data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks)));}catch{return reply(400,{error:'BODY'});}
        if (size>maxBytes && !(slotService && typeof data?.kind==='string' && data.kind.startsWith('slot-'))) return reply(413,{error:'SIZE'});
        if (!record(data) || typeof data.session!=='string' || !/^[A-Za-z0-9_-]{1,128}$/.test(data.session)) return reply(400,{error:'BODY'});
        let operation;
        if (data.kind==='status' && keys(data,'kind,session,id') && hex(data.id)) operation=()=>service.readActive({token:auth[1],session:data.session},data.id);
        else if (positionService && ['position-reserve','position-read'].includes(data.kind) && keys(data,'kind,session,id') && hex(data.id)) {
            const request={token:auth[1],session:data.session};
            operation=data.kind==='position-reserve' ? async()=>({sequence:await positionService.reserveSequence(request,data.id)}) :
                async()=>({position:await positionService.readOther(request,data.id)});
        } else if (positionService && data.kind==='position-publish' && keys(data,'kind,session,input') && record(data.input)) {
            operation=()=>positionService.publish({token:auth[1],session:data.session},data.input);
        } else if (sectorService && data.kind==='sector-read' && keys(data,'kind,session,id') && hex(data.id)) {
            operation=async()=>({sector:await sectorService.read({token:auth[1],session:data.session},data.id)});
        } else if (sectorService && data.kind==='sector-publish' && keys(data,'kind,session,input') && record(data.input)) {
            operation=()=>sectorService.publish({token:auth[1],session:data.session},data.input);
        } else if (saveService && data.kind==='save-read' && keys(data,'kind,session,slot') && Number.isInteger(data.slot) && data.slot>=0 && data.slot<=4) {
            operation=()=>saveService.read({token:auth[1],session:data.session},data.slot);
        } else if (saveService && ['save-write','save-inspect','save-resolve'].includes(data.kind) &&
            keys(data,'kind,session,operationId,input') && hex(data.operationId) && record(data.input)) {
            const request={token:auth[1],session:data.session,operationId:data.operationId};
            operation=()=>saveService[data.kind.slice(5)](request,data.input);
        } else if (combatRewardService && ['combat-settle','combat-settle-outcome'].includes(data.kind) && keys(data,'kind,session,input') && record(data.input)) {
            const method=data.kind==='combat-settle'?'settle':'settleOutcome';
            operation=()=>combatRewardService[method]({token:auth[1],session:data.session},data.input);
        } else if (combatService && data.kind==='combat-read' && keys(data,'kind,session,id') && hex(data.id)) {
            operation=()=>combatService.read({token:auth[1],session:data.session},data.id);
        } else if (combatService && data.kind==='combat-resolve' && keys(data,'kind,session,operationId,commandKind,input') &&
            hex(data.operationId) && ['start','act'].includes(data.commandKind) && record(data.input)) {
            operation=()=>combatService.resolve({token:auth[1],session:data.session,operationId:data.operationId},data.commandKind,data.input);
        } else if (combatService && ['combat-start','combat-act'].includes(data.kind) &&
            keys(data,'kind,session,operationId,input') && hex(data.operationId) && record(data.input)) {
            operation=()=>combatService[data.kind.slice(7)]({token:auth[1],session:data.session,operationId:data.operationId},data.input);
        } else if (slotService && typeof slotService.resolvePromote==='function' && data.kind==='slot-promote-resolve' &&
            keys(data,'kind,session,operationId,input') && hex(data.operationId) && record(data.input)) {
            operation=()=>slotService.resolvePromote({token:auth[1],session:data.session,operationId:data.operationId},data.input);
        } else if (slotService && typeof slotService.promote==='function' && data.kind==='slot-promote' &&
            keys(data,'kind,session,operationId,input') && hex(data.operationId) && record(data.input)) {
            operation=()=>slotService.promote({token:auth[1],session:data.session,operationId:data.operationId},data.input);
        } else if (slotService && data.kind==='slot-read' && keys(data,'kind,session,input') && record(data.input)) {
            operation=()=>slotService.read({token:auth[1],session:data.session},data.input);
        } else if (slotService && ['slot-acquire','slot-write','slot-resolve','slot-release','slot-adopt','slot-boundary'].includes(data.kind) &&
            keys(data,'kind,session,operationId,input') && hex(data.operationId) && record(data.input)) {
            const method=data.kind==='slot-boundary'?'recoverBoundary':data.kind.slice(5);
            operation=()=>slotService[method]({token:auth[1],session:data.session,operationId:data.operationId},data.input);
        } else if (['command','inspect','resolve'].includes(data.kind) && keys(data,'kind,session,operationId,action,input') && hex(data.operationId) &&
            ['create','join','leave'].includes(data.action) && record(data.input)) {
            const request={token:auth[1],session:data.session,operationId:data.operationId};
            operation=data.kind==='command' ? ()=>service[data.action](request,data.input) :
                data.kind==='inspect' ? ()=>service.recoverOutcome(request,data.action,data.input) : ()=>service.resolveOutcome(request,data.action,data.input);
        }
        if (!operation) return reply(400,{error:'BODY'});
        try {reply(200,await operation());}
        // Keine internen Daten oder Token zurückgeben; ein Netzwerk-/Serverfehler
        // beweist ausdrücklich NICHT, dass ein Write nicht erfolgt ist.
        catch {reply(409,{error:'UNCONFIRMED'});}
    };
}
