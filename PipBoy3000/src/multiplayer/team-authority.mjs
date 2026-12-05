// Isoliertes Labor für einen ZWEIERTRUPP, kein Netzwerk-Endpunkt und keine
// Berechtigung für Clients. Die gesamte Datenbankwurzel einschließlich
// sessions, saves, friends, invitations, players und coopAuthority muss in
// EINER vertrauenswürdigen atomaren Transaktion geprüft UND ersetzt werden.
// Firebase-Root-Transaktionen sind hier nicht implementiert (Größe, Last,
// Timeouts, Retry-Zeit, Auth und Deployment sind ungelöst). Ein lokaler Aufruf
// oder getrennte Reads/Writes sind ausdrücklich KEIN Sicherheitsnachweis.
const KEY=/^[A-Za-z0-9_-]{1,128}$/;
const record = x => x && typeof x==='object' && !Array.isArray(x);
const key = x => typeof x==='string' && KEY.test(x) && x !== '__proto__' && x !== 'constructor' && x !== 'prototype';
const copy = x => JSON.parse(JSON.stringify(x));
const fail = message => { throw new Error(message); };
const pair = (root,tree,a,b) => { const [x,y]=[a,b].sort(); return root[tree]?.[x]?.[y]; };

function current(root, uid, session, now) {
    if (!key(uid) || !key(session) || root.sessions?.[uid]?.id !== session) fail('Sitzung ungültig.');
    const p=root.players?.[uid];
    if (!record(p) || p._session !== session || !Number.isFinite(p.lastSeen) || p.lastSeen > now || p.lastSeen <= now-120000 ||
        typeof p.name !== 'string' || !p.name || !record(p.sector)) fail('Spieler nicht aktuell im Spiel.');
}
function character(root,uid,slot,name) {
    if (!Number.isInteger(slot) || slot<0 || slot>4 || typeof name!=='string' || !name) fail('Charakter ungültig.');
    const save=root.saves?.[uid]?.[slot];
    if (!record(save) || save._deleted===true || save.isGameOver===true || save.playerName!==name || root.players?.[uid]?.name!==name)
        fail('Charakter nicht bestätigt.');
}
function validTeam(t,id) {
    if (!record(t) || t.id!==id || !key(t.host) || !key(t.guest) || t.host===t.guest ||
        !key(t.hostSession) || !key(t.guestSession) || !Number.isFinite(t.until) || !Number.isFinite(t.invitationUntil) || t.until>t.invitationUntil ||
        !['waiting','active'].includes(t.state) || !Number.isInteger(t.hostSlot) || t.hostSlot<0 || t.hostSlot>4 ||
        typeof t.hostName!=='string' || !t.hostName) fail('Ungültiger Truppzustand.');
    if (t.state==='active' && (!Number.isInteger(t.guestSlot) || t.guestSlot<0 || t.guestSlot>4 || typeof t.guestName!=='string' || !t.guestName))
        fail('Ungültiger Truppzustand.');
}
function removeTeam(directory,id) {
    const t=directory.teams[id]; validTeam(t,id);
    if (directory.byAccount[t.host]!==id || directory.byAccount[t.guest]!==id || directory.usedIds[id]!==true) fail('Inkonsistente Truppbindung.');
    delete directory.byAccount[t.host]; delete directory.byAccount[t.guest]; delete directory.teams[id];
}
function free(directory,uid,now) {
    const id=directory.byAccount[uid];
    if (id===undefined) return;
    if (!key(id)) fail('Inkonsistente Truppbindung.');
    const t=directory.teams[id]; validTeam(t,id);
    if (t.host!==uid && t.guest!==uid) fail('Inkonsistente Truppbindung.');
    if (t.until>now) fail('Account bereits im Trupp.');
    removeTeam(directory,id);
}
function friendship(root,t,now) {
    const f=pair(root,'experimentalFriendPairs',t.host,t.guest);
    const i=pair(root,'experimentalInvitations',t.host,t.guest);
    if (f?.status!=='accepted' || i?.status!=='accepted' || i.sender!==t.host ||
        i.expiresAt!==t.invitationUntil || i.expiresAt<=now) fail('Einladung oder Freundschaft nicht mehr gültig.');
}

// actor.uid/session müssen vom vertrauenswürdigen Server aus authentifizierter
// Anfrage ermittelt werden, now aus einer vertrauenswürdigen Uhr bei jedem
// Transaktionsversuch; niemals aus den unverifizierten Clientdaten übernehmen.
// Das Ergebnis muss bei Konflikten erneut anhand des frischen Root-Snapshots
// berechnet werden. IDs werden serverseitig zufällig und eindeutig erzeugt.
export function applyTeamOperation(root, command, actor, now) {
    if (!record(root) || !record(command) || !record(actor) || !Number.isSafeInteger(now) || now<0 ||
        !key(actor.uid) || !key(actor.session) || !key(command.id)) fail('Ungültige Anfrage.');
    if (root.sessions?.[actor.uid]?.id!==actor.session) fail('Sitzung ungültig.');
    const next=copy(root);
    if (next.coopAuthority == null) next.coopAuthority={teams:{},byAccount:{},usedIds:{}};
    const d=next.coopAuthority;
    if (!record(d) || !record(d.usedIds)) fail('Ungültiges Truppverzeichnis.');
    // Realtime Database speichert leere Objekte nicht. Ein fehlendes
    // Nutzungsregister ist dagegen niemals als leer zu interpretieren.
    if (d.teams == null) d.teams={};
    if (d.byAccount == null) d.byAccount={};
    if (!record(d.teams) || !record(d.byAccount)) fail('Ungültiges Truppverzeichnis.');
    if (command.action==='create') {
        // Ein einmal vergebener Marker bleibt auch nach Ende/Ablauf gesperrt.
        // Diese unbegrenzte Test-Tombstone-Liste ist KEIN Produktionsmodell.
        if (!key(command.guest) || command.guest===actor.uid || d.teams[command.id]!==undefined || d.usedIds[command.id]!==undefined) fail('Trupp-ID oder Partner ungültig.');
        const guestSession=next.sessions?.[command.guest]?.id;
        current(next,actor.uid,actor.session,now); current(next,command.guest,guestSession,now);
        character(next,actor.uid,command.slot,command.name);
        const invitation=pair(next,'experimentalInvitations',actor.uid,command.guest);
        const t={id:command.id,host:actor.uid,guest:command.guest,hostSession:actor.session,guestSession,
            hostSlot:command.slot,hostName:command.name,state:'waiting',invitationUntil:invitation?.expiresAt,
            until:Math.min(invitation?.expiresAt,now+90000)};
        friendship(next,t,now);
        free(d,t.host,now); free(d,t.guest,now);
        d.teams[t.id]=t; d.byAccount[t.host]=t.id; d.byAccount[t.guest]=t.id; d.usedIds[t.id]=true;
    } else {
        const t=d.teams[command.id]; validTeam(t,command.id);
        if (d.byAccount[t.host]!==t.id || d.byAccount[t.guest]!==t.id || d.usedIds[t.id]!==true) fail('Inkonsistente Truppbindung.');
        if (actor.uid!==t.host && actor.uid!==t.guest) fail('Kein Truppmitglied.');
        if (actor.session!==(actor.uid===t.host?t.hostSession:t.guestSession)) fail('Sitzung gewechselt.');
        if (command.action==='leave') { removeTeam(d,t.id); return next; }
        if (command.action!=='join' || t.state!=='waiting' || actor.uid!==t.guest || t.until<=now) fail('Trupp nicht beitretbar.');
        friendship(next,t,now);
        current(next,t.host,t.hostSession,now); current(next,t.guest,t.guestSession,now);
        character(next,t.host,t.hostSlot,t.hostName); character(next,t.guest,command.slot,command.name);
        t.guestSlot=command.slot; t.guestName=command.name; t.state='active';
    }
    return next;
}

// Muss bei JEDER späteren Weltaktion im selben atomaren Kontext erfolgen.
// Stale Presence ist nur ein unzuverlässiger Clienthinweis, kein Beweis eines
// unverfälschten Spielablaufs. Diese Funktion allein schützt keine Datenbank.
export function assertActiveTeam(root,id,actor,now) {
    if (!record(root) || !record(actor) || !key(id) || !key(actor.uid) || !key(actor.session) || !Number.isSafeInteger(now) || now<0)
        fail('Ungültige Anfrage.');
    const d=root.coopAuthority, t=d?.teams?.[id]; validTeam(t,id);
    if (!record(d.byAccount) || !record(d.usedIds) || d.usedIds[id]!==true || d.byAccount[t.host]!==id || d.byAccount[t.guest]!==id) fail('Inkonsistente Truppbindung.');
    if (t.state!=='active' || t.until<=now || (actor.uid!==t.host && actor.uid!==t.guest) ||
        actor.session!==(actor.uid===t.host?t.hostSession:t.guestSession)) fail('Trupp nicht aktiv.');
    friendship(root,t,now);
    current(root,t.host,t.hostSession,now); current(root,t.guest,t.guestSession,now);
    character(root,t.host,t.hostSlot,t.hostName); character(root,t.guest,t.guestSlot,t.guestName);
    return {id:t.id,host:t.host,guest:t.guest};
}
