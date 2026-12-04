// Nur Emulator: echte Firebase-Client-Anmeldung und Admin-Auth-API, aber
// Emulator-Tokens sind NICHT signiert. Root-Datenbankzugriff hier bewusst
// mit deaktivierten Regeln; weder Produktions-Auth noch Deployment nachgewiesen.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {webcrypto} from 'node:crypto';
import {fingerprintSlotSnapshotWeb} from '../../src/multiplayer/slot-snapshot-fingerprint.mjs';
import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing';
import {initializeApp as initClient,deleteApp as deleteClient} from 'firebase/app';
import {getAuth as clientAuth,connectAuthEmulator,signInAnonymously} from 'firebase/auth';
import {ref,set,get,onValue,runTransaction} from 'firebase/database';
import {initializeApp as initAdmin,deleteApp as deleteAdmin} from 'firebase-admin/app';
import {getAuth as adminAuth} from 'firebase-admin/auth';
import {createEmulatorTeamBackend} from '../team-emulator-backend.mjs';
import {createEmulatorTeamHttpHandler} from '../team-emulator-http.mjs';
import {createTeamHttpClient} from '../../src/multiplayer/team-http-client.mjs';
import {fingerprintSlotSnapshot,createSaveSlotAdmissionService} from '../../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../../src/multiplayer/locked-guest-save-service.mjs';
import {createSlotEmulatorRest} from '../slot-emulator-rest.mjs';
import {createRestEmulatorSlotBackend} from '../slot-emulator-rest-backend.mjs';

const projectId='demo-pipboy';
const config={apiKey:'demo-key',authDomain:'demo-pipboy.firebaseapp.com',projectId};
const deadline=p=>Promise.race([p,new Promise((_,reject)=>setTimeout(()=>reject(Error('Zeitüberschreitung')),10000))]);

test('Truppdienst mit echten Firebase-Auth-Emulator-Tokens und Admin-SDK', {timeout:45000}, async()=>{
    // Keine versehentlichen Anfragen an ein echtes Projekt.
    assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST,'127.0.0.1:9099');
    const rules=await readFile(new URL('../database.rules.json',import.meta.url),'utf8');
    const env=await initializeTestEnvironment({projectId,database:{host:'127.0.0.1',port:9000,rules}});
    const hostApp=initClient(config,'team-auth-host'), guestApp=initClient(config,'team-auth-guest');
    const serverApp=initAdmin({projectId},'team-auth-server');
    try {
        const hostAuth=clientAuth(hostApp),guestAuth=clientAuth(guestApp);
        for(const auth of [hostAuth,guestAuth])connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
        const [host,guest]=await deadline(Promise.all([signInAnonymously(hostAuth),signInAnonymously(guestAuth)]));
        const [hostToken,guestToken]=await deadline(Promise.all([host.user.getIdToken(),guest.user.getIdToken()]));
        const hostId=host.user.uid, guestId=guest.user.uid, [a,b]=[hostId,guestId].sort(), now=Date.now(),until=now+60000;
        const sessionHost='hostSession',sessionGuest='guestSession';
        const initial={sessions:{[hostId]:{id:sessionHost},[guestId]:{id:sessionGuest}},
            players:{[hostId]:{_session:sessionHost,lastSeen:now,name:'Ada',sector:{x:1,y:1}},
                     [guestId]:{_session:sessionGuest,lastSeen:now,name:'Bob',sector:{x:1,y:1}}},
            saves:{[hostId]:{0:{playerName:'Ada'}},[guestId]:{0:{playerName:'Bob'}}},
            coopSaveLab:{[`u_${hostId}`]:{slot_0:{generation:'a'.repeat(32),revision:1,saveJson:JSON.stringify({playerName:'Ada',saveSlot:0,worldSeed:123,xp:0})}}},
            experimentalFriendPairs:{[a]:{[b]:{status:'accepted'}}},
            experimentalInvitations:{[a]:{[b]:{status:'accepted',sender:hostId,expiresAt:until}}}};
        await env.clearDatabase();
        await env.withSecurityRulesDisabled(async ctx=>{
            const db=ctx.database(); await set(ref(db),initial);
            const admin=adminAuth(serverApp);
            const backend=createEmulatorTeamBackend({db,sdk:{ref,get,onValue,runTransaction},auth:admin,now:()=>now});
            const request=(token,session,operationId)=>({token,session,operationId});
            const command={guest:guestId,slot:0,name:'Ada'};
            await assert.rejects(backend.create(request('bad-token',sessionHost,'a'.repeat(32)),command),/Identität/);
            await assert.rejects(backend.create(request(hostToken,'falsch','b'.repeat(32)),command),/Sitzung/);
            let handle;const server=createServer((req,res)=>handle(req,res));
            await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
            const origin=`http://127.0.0.1:${server.address().port}`;
            handle=createEmulatorTeamHttpHandler({service:backend,positionService:backend.position,sectorService:backend.sector,saveService:backend.save,slotService:backend.slots,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
            try {
                const client=(auth,session)=>createTeamHttpClient({network:{auth,sessionId:session},identity:{check(){}},
                    fetcher:(path,options)=>fetch(origin+path,options)});
                const hostHttp=client(hostAuth,sessionHost),guestHttp=client(guestAuth,sessionGuest);
                const {id}=await deadline(hostHttp.send({operationId:'c'.repeat(32),action:'create',input:command}));
                // UID im Request kann den verifizierten Token nicht ersetzen.
                await assert.rejects(backend.join({...request(hostToken,sessionGuest,'d'.repeat(32)),uid:guestId},{id,slot:0,name:'Bob'}));
                await deadline(guestHttp.send({operationId:'e'.repeat(32),action:'join',input:{id,slot:0,name:'Bob'}}));
                assert.deepEqual(await deadline(hostHttp.readActive(id)),{id,status:'active',host:hostId,until});
                const [hostSequence,guestSequence]=await deadline(Promise.all([hostHttp.reservePosition(id),guestHttp.reservePosition(id)]));
                assert.equal(hostSequence,1);assert.equal(guestSequence,1);
                await deadline(Promise.all([
                    hostHttp.publishPosition({teamId:id,sequence:hostSequence,x:3,y:4,sectorX:1,sectorY:1}),
                    guestHttp.publishPosition({teamId:id,sequence:guestSequence,x:8,y:9,sectorX:1,sectorY:1})]));
                const guestPos=await deadline(hostHttp.readPosition(id));assert.equal(guestPos.teamId,id);assert.equal(guestPos.x,8);
                const hostPos=await deadline(guestHttp.readPosition(id));assert.equal(hostPos.x,3);
                const sectorSequence=await deadline(hostHttp.reservePosition(id));
                const sector={teamId:id,sequence:sectorSequence,seed:100,x:3,y:4,sectorX:1,sectorY:1,biome:'wasteland',map:'.'.repeat(2500)};
                await deadline(hostHttp.publishSector(sector));
                assert.equal((await deadline(guestHttp.readSector(id))).map,sector.map);
                await assert.rejects(guestHttp.publishSector(sector),/unbestätigt/);
                // Isolierter Laborsave: zwei Clients mit demselben Account
                // konkurrieren atomar. Echte saves/ werden nicht verändert.
                const save=await deadline(hostHttp.readLabSave(0)),saveInput={slot:0,generation:save.generation,revision:save.revision,
                    save:{...save.save,xp:1,nested:{empty:{},array:[],nothing:null}}};
                const second=client(hostAuth,sessionHost);
                const contenders=await deadline(Promise.allSettled([
                    hostHttp.writeLabSave('1'.repeat(32),saveInput),
                    second.writeLabSave('2'.repeat(32),{...saveInput,save:{...saveInput.save,xp:2}})]));
                assert.equal(contenders.filter(x=>x.status==='fulfilled').length,1);
                const saved=await deadline(hostHttp.readLabSave(0));assert.equal(saved.revision,2);
                assert.deepEqual(saved.save.nested,{empty:{},array:[],nothing:null});
                await assert.rejects(guestHttp.readLabSave(0),/unbestätigt/);
                assert.equal((await get(ref(db,`saves/${hostId}/0/playerName`))).val(),'Ada');
                // Auth-Emulator + HTTP + RTDB-Roottransaktion; nur Testdaten,
                // Datenbankzugriff hier mit deaktivierten Regeln.
                const home={_session:sessionHost,saveSlot:1,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}]};
                await set(ref(db,`saves/${hostId}/1`),home);
                const readHome=(await get(ref(db,`saves/${hostId}/1`))).val(),expectedDigest=await fingerprintSlotSnapshotWeb(readHome,webcrypto),lockId='5'.repeat(32);
                assert.equal(expectedDigest,fingerprintSlotSnapshot(readHome));
                await deadline(hostHttp.acquireLabSlot(lockId,{slot:1,expectedDigest}));
                assert.equal((await deadline(hostHttp.readLabSlot({slot:1,lockId,expectedDigest}))).save.worldSeed,101);
                await assert.rejects(guestHttp.readLabSlot({slot:1,lockId,expectedDigest}),/unbestätigt/);
                await assert.rejects(guestHttp.writeLabSlot('6'.repeat(32),{slot:1,lockId,expectedDigest,guest:home}),/unbestätigt/);
                const emoji={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4,inventory:[{id:'med',count:1,note:'🧪'.repeat(9000)}]};
                await assert.rejects(hostHttp.writeLabSlot('9'.repeat(32),{slot:1,lockId,expectedDigest,guest:emoji}),/unbestätigt/);
                assert.equal((await get(ref(db,`saves/${hostId}/1/xp`))).val(),1);
                const projected={...emoji,inventory:[{id:'med',count:1,note:'Ä界'.repeat(12000)}]};
                const committed=await deadline(hostHttp.writeLabSlot('7'.repeat(32),{slot:1,lockId,expectedDigest,guest:projected}));
                assert.equal(committed.status,'committed');
                const savedSlot=(await get(ref(db,`saves/${hostId}/1`))).val();assert.equal(savedSlot.worldSeed,101);assert.equal(savedSlot.xp,4);assert.equal(savedSlot.caps,12);
                const expectedNote=projected.inventory[0].note,actualNote=savedSlot.inventory?.[0]?.note;
                if(actualNote!==expectedNote){
                    let index=0;while(index<Math.min(expectedNote.length,actualNote?.length||0)&&expectedNote[index]===actualNote[index])index++;
                    throw Error(`RTDB-Text verändert: erwartet=${expectedNote.length} gelesen=${actualNote?.length} erstesZeichen=${index} erwarteterCode=${expectedNote.charCodeAt(index)} gelesenerCode=${actualNote?.charCodeAt(index)}`);
                }
                assert.equal(fingerprintSlotSnapshot(savedSlot),committed.digest,'RTDB-Rücklese-Hash stimmt nicht');
                assert.equal(await fingerprintSlotSnapshotWeb(savedSlot,webcrypto),committed.digest,'Browserdigest stimmt nicht');
                const diagnostic=await backend.slots.read(request(hostToken,sessionHost),{slot:1,lockId,expectedDigest:committed.digest});
                assert.equal(diagnostic.save.inventory[0].note,projected.inventory[0].note);
                assert.equal((await deadline(hostHttp.readLabSlot({slot:1,lockId,expectedDigest:committed.digest}))).save.inventory[0].note,projected.inventory[0].note);
                await deadline(hostHttp.releaseLabSlot('8'.repeat(32),{slot:1,lockId,expectedDigest:committed.digest}));
                // Separater REST-CAS-Emulatorpfad: kein Firebase-Client-SDK-
                // WebSocket beim Lesen/Schreiben des Unicode-Snapshots.
                const rest=createSlotEmulatorRest({origin:'http://127.0.0.1:9000',projectId});
                await deadline(rest.transact(root=>{root.saves[hostId]['2']={...home,saveSlot:2};return root;}));
                const verifyIdentity=async req=>({uid:(await admin.verifyIdToken(req.token,true)).uid,session:req.session});
                const directAdmission=createSaveSlotAdmissionService({...rest,verifyIdentity}),directSave=createLockedGuestSaveService({...rest,verifyIdentity});
                const restHome=(await deadline(rest.readSnapshot())).saves[hostId]['2'],restDigest=fingerprintSlotSnapshot(restHome),restLock='a'.repeat(32);
                await deadline(directAdmission.acquire(request(hostToken,sessionHost,restLock),{slot:2,expectedDigest:restDigest}));
                const unicode={...restHome,worldSeed:202,xp:7,inventory:[{id:'med',count:1,note:'🧪'.repeat(9000)}]};
                const restResult=await deadline(directSave.write(request(hostToken,sessionHost,'b'.repeat(32)),{slot:2,lockId:restLock,expectedDigest:restDigest,guest:unicode}));
                const restSaved=(await deadline(rest.readSnapshot())).saves[hostId]['2'];
                assert.equal(restSaved.inventory[0].note,unicode.inventory[0].note);assert.equal(fingerprintSlotSnapshot(restSaved),restResult.digest);
                // Derselbe REST-CAS-Adapter hinter authentifiziertem Labor-HTTP.
                // Der vorangegangene SDK-Adapter behält seine Unicode-Sperre.
                const restSlots=createRestEmulatorSlotBackend({origin:'http://127.0.0.1:9000',projectId,auth:admin});
                handle=createEmulatorTeamHttpHandler({service:backend,positionService:backend.position,sectorService:backend.sector,saveService:backend.save,
                    slotService:restSlots,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
                const readInput={slot:2,lockId:restLock,expectedDigest:restResult.digest};
                assert.equal((await deadline(hostHttp.readLabSlot(readInput))).save.inventory[0].note,unicode.inventory[0].note);
                await assert.rejects(guestHttp.readLabSlot(readInput),/unbestätigt/);
                const newSession='hostSessionNew';
                await deadline(rest.transact(root=>{root.sessions[hostId].id=newSession;return root;}));
                await assert.rejects(hostHttp.readLabSlot(readInput),/unbestätigt/);
                const newHost=client(hostAuth,newSession);
                const adopted=await deadline(newHost.adoptLabSlot('c'.repeat(32),{slot:2,lockId:restLock,fromSession:sessionHost,expectedDigest:restResult.digest,pending:null}));
                assert.equal(adopted.status,'adopted');assert.equal((await deadline(newHost.readLabSlot(readInput))).save.inventory[0].note,unicode.inventory[0].note);

                // Verlustfreie Schattenkopie: RTDB speichert den Stand als
                // einen JSON-String. Regulärer Slot bleibt unverändert, die
                // Freigabe ist bis zu sicherer Migration ausdrücklich gesperrt.
                await deadline(rest.transact(root=>{root.saves[hostId]['3']={...home,_session:newSession,saveSlot:3};return root;}));
                const jsonSlots=createRestEmulatorSlotBackend({origin:'http://127.0.0.1:9000',projectId,auth:admin,snapshotMode:'json-v1'});
                handle=createEmulatorTeamHttpHandler({service:backend,slotService:jsonSlots,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
                const base=(await deadline(rest.readSnapshot())).saves[hostId]['3'],baseDigest=fingerprintSlotSnapshot(base),jsonLock='d'.repeat(32);
                await deadline(newHost.acquireLabSlot(jsonLock,{slot:3,expectedDigest:baseDigest}));
                const lossless={...base,xp:21,inventory:[],equip:{weapon:null},activeQuests:[],buffs:{},trackedQuestId:null,stats:{note:'🧪界'}};
                const receipt=await deadline(newHost.writeLabSlot('e'.repeat(32),{slot:3,lockId:jsonLock,expectedDigest:baseDigest,guest:lossless}));
                const verified=await deadline(newHost.readLabSlot({slot:3,lockId:jsonLock,expectedDigest:receipt.digest}));
                assert.deepEqual(verified.save.inventory,[]);assert.deepEqual(verified.save.equip,{weapon:null});assert.deepEqual(verified.save.buffs,{});
                assert.equal(verified.save.trackedQuestId,null);assert.equal(verified.save.stats.note,'🧪界');assert.equal(verified.save.xp,21);
                const rootAfter=await deadline(rest.readSnapshot());assert.equal(rootAfter.saves[hostId]['3'].xp,1);assert.ok(rootAfter.coopSaveLocks[hostId]['3']);
                await assert.rejects(newHost.releaseLabSlot('f'.repeat(32),{slot:3,lockId:jsonLock,expectedDigest:receipt.digest}),/unbestätigt/);

                // Konservative Überführung in normalen Slot behält beide
                // Sperren. Nicht kompatible Schatten dürfen nicht überführt werden.
                await assert.rejects(newHost.promoteLabSlot('1'.repeat(32),{slot:3,lockId:jsonLock,expectedDigest:receipt.digest}),/unbestätigt/);
                await deadline(rest.transact(root=>{root.saves[hostId]['4']={...home,_session:newSession,saveSlot:4};return root;}));
                const regular=(await deadline(rest.readSnapshot())).saves[hostId]['4'],regularDigest=fingerprintSlotSnapshot(regular),regularLock='2'.repeat(32);
                await deadline(newHost.acquireLabSlot(regularLock,{slot:4,expectedDigest:regularDigest}));
                const regularResult=await deadline(newHost.writeLabSlot('3'.repeat(32),{slot:4,lockId:regularLock,expectedDigest:regularDigest,guest:{...regular,xp:35}}));
                const promoteInput={slot:4,lockId:regularLock,expectedDigest:regularResult.digest};
                assert.equal((await deadline(newHost.promoteLabSlot('4'.repeat(32),promoteInput))).status,'compacted');
                const promoted=await deadline(rest.readSnapshot());assert.equal(promoted.saves[hostId]['4'].xp,35);
                assert.equal(fingerprintSlotSnapshot(promoted.saves[hostId]['4']),regularResult.digest);assert.ok(promoted.coopSaveLocks[hostId]['4']);
                assert.ok(promoted.coopSlotHandoffFencesLab[`u_${hostId}`].slot_4);
                assert.equal(promoted.coopLockedSaveStateLab[`u_${hostId}`].slot_4.handoffOperationId,'4'.repeat(32));
                assert.equal((await deadline(newHost.readLabSlot(promoteInput))).digest,regularResult.digest);
                await assert.rejects(newHost.releaseLabSlot('5'.repeat(32),promoteInput),/unbestätigt/);

                // checkRevoked=true muss gesperrte Benutzer auch für einen vorher
                // gültigen Token abweisen, bevor weitere Aktionen gestartet werden.
                await deadline(admin.updateUser(guestId,{disabled:true}));
                await assert.rejects(backend.leave(request(guestToken,sessionGuest,'f'.repeat(32)),{id}),/Identität/);
                await assert.rejects(backend.position.reserveSequence(request(guestToken,sessionGuest),id),/Identität/);
                assert.equal((await get(ref(db,`coopAuthority/teams/${id}/state`))).val(),'active');
            } finally {await new Promise(resolve=>server.close(resolve));}
        });
        // Das Journal und die Autorität sind für normale Clients nicht lesbar.
        const userDb=env.authenticatedContext(hostId).database();
        await assertFails(get(ref(userDb,'coopRequestLog')));
        await assertFails(get(ref(userDb,'coopAuthority')));
        await assertFails(get(ref(userDb,'coopSectorLab')));
        await assertFails(get(ref(userDb,'coopSaveLab')));
        await assertFails(get(ref(userDb,'coopSaveJournalLab')));
    } finally {
        await Promise.allSettled([deleteClient(hostApp),deleteClient(guestApp),deleteAdmin(serverApp)]);
        await env.cleanup();
    }
});
