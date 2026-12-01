import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServerTeamId} from '../src/multiplayer/server-team-id.mjs';
import {applyTeamOperation} from '../src/multiplayer/team-authority.mjs';

test('Vertrauenswürdiger Node-Dienst erzeugt 128-Bit-IDs in kanonischer Form',()=>{
    const ids=Array.from({length:128},createServerTeamId);
    assert.ok(ids.every(id=>/^[a-f0-9]{32}$/.test(id)));
    assert.equal(new Set(ids).size,ids.length);
});

test('Nutzungsregister weist auch zufällig erzeugte und später wiederholte ID zurück',()=>{
    const id=createServerTeamId(), now=100000, root={sessions:{a:{id:'aS'},b:{id:'bS'}},
      players:{a:{_session:'aS',lastSeen:now,name:'A',sector:{}},b:{_session:'bS',lastSeen:now,name:'B',sector:{}}},
      saves:{a:{0:{playerName:'A'}}},experimentalFriendPairs:{a:{b:{status:'accepted'}}},
      experimentalInvitations:{a:{b:{status:'accepted',sender:'a',expiresAt:now+10000}}}};
    const actor={uid:'a',session:'aS'}, command={action:'create',id,guest:'b',slot:0,name:'A'};
    const active=applyTeamOperation(root,command,actor,now);
    const ended=applyTeamOperation(active,{action:'leave',id},actor,now);
    assert.throws(()=>applyTeamOperation(ended,command,actor,now),/Trupp-ID/);
});
