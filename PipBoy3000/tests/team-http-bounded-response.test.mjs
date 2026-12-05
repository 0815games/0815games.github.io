import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
function client(fetcher){const user={getIdToken:async()=> 'token'},network={auth:{currentUser:user},sessionId:'S'};
 return {network,http:createTeamHttpClient({network,identity:{check(){}},fetcher})};}
const input={slot:0,lockId:'a'.repeat(32),expectedDigest:'b'.repeat(64)};
function streamResponse(chunks,headers={}){
 let cancelled=false,index=0;
 return {response:new Response(new ReadableStream({pull(c){if(index<chunks.length)c.enqueue(chunks[index++]);else c.close();},cancel(){cancelled=true;}}),{headers}),cancelled:()=>cancelled};
}
test('UTF-8 auf Chunkgrenzen wird korrekt dekodiert',async()=>{
 const data=new TextEncoder().encode(JSON.stringify({save:{name:'Ö🧪'}})),parts=[data.slice(0,17),data.slice(17,19),data.slice(19)];
 const {response}=streamResponse(parts),{http}=client(async()=>response);assert.deepEqual(await http.readLabSlot(input),{save:{name:'Ö🧪'}});
});
test('Übergroßer Antwortstream wird frühzeitig abgebrochen',async()=>{
 const chunk=new Uint8Array(200000).fill(120),{response,cancelled}=streamResponse(Array(10).fill(chunk));
 const {http}=client(async()=>response);await assert.rejects(http.readLabSlot(input),/ungültig/);assert.equal(cancelled(),true);
});
test('Content-Length über Grenze wird zurückgewiesen, auch ohne Stream zu lesen',async()=>{
 const {response}=streamResponse([new Uint8Array([123,125])],{'content-length':String(2*1024*1024)}),{http}=client(async()=>response);
 await assert.rejects(http.readLabSlot(input),/ungültig/);
});
test('Abgeschnittenes oder ungültiges UTF-8 ist keine Bestätigung',async()=>{
 for(const bytes of [new TextEncoder().encode('{"save":'),new Uint8Array([123,34,97,34,58,34,0xc3,0x28,34,125])]){
  const {response}=streamResponse([bytes]),{http}=client(async()=>response);await assert.rejects(http.readLabSlot(input));
 }
});
test('Nicht-Slotantworten bleiben auf 8192 UTF-8-Bytes begrenzt',async()=>{
 const text=JSON.stringify({value:'Ö'.repeat(5000)}),{response}=streamResponse([new TextEncoder().encode(text)]),{http}=client(async()=>response);
 await assert.rejects(http.readActive('a'.repeat(32)),/ungültig/);
});
test('Sitzungswechsel während des Antwortstreams verwirft die Antwort',async()=>{
 let advance;const gate=new Promise(r=>advance=r),user={getIdToken:async()=> 'token'},network={auth:{currentUser:user},sessionId:'S'};
 const response={ok:true,text:async()=>'',body:{getReader:()=>({read:async()=>{await gate;return {done:true};},cancel:async()=>{},releaseLock(){}})}};
 const http=createTeamHttpClient({network,identity:{check(){}},fetcher:async()=>response});const pending=http.readLabSlot(input);
 await new Promise(r=>setImmediate(r));network.sessionId='T';advance();await assert.rejects(pending,/Sitzung geändert/);
});
