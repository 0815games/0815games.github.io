import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCharacterName, resolveNameClaims} from '../src/multiplayer/name-lookup.mjs';
const claim=(uid,slot,name)=>({uid,slot,name});

test('Groß-/Kleinschreibung und Unicode-Normalform bilden denselben Schlüssel', () => {
  assert.equal(normalizeCharacterName('bea'), normalizeCharacterName('BeA'));
  assert.equal(normalizeCharacterName('Änne'), normalizeCharacterName('a\u0308NNE'));
  assert.equal(normalizeCharacterName('Straße'), normalizeCharacterName('STRASSE'));
});

test('Unzulässige Namen und Erweiterung über die Längenbegrenzung abbrechen', () => {
  for (const name of ['', ' AB ', 'AB', 'A/B', 'A.B', 'A#B', `AB\u0000`, 'a'.repeat(81), 'ß'.repeat(41)])
    assert.throws(()=>normalizeCharacterName(name));
});

test('Mehrere Charaktere desselben Accounts ergeben einen Account', async () => {
  const claims=[claim('alice',0,'BEA'),claim('alice',1,'Bea')];
  assert.equal(await resolveNameClaims('bea',claims,async()=>true),'alice');
  assert.equal(await resolveNameClaims('unbekannt',[],async()=>true),null);
});

test('Gleicher normalisierter Name verschiedener Accounts wird nie still zugeordnet', async () => {
  const claims=[claim('alice',0,'Bea'),claim('bob',1,'BEA')];
  await assert.rejects(resolveNameClaims('bEa',claims,async()=>true),/mehrdeutig/);
});

test('Veraltete, unbestätigte und fremde Ansprüche scheitern geschlossen', async () => {
  await assert.rejects(resolveNameClaims('BEA',[claim('alice',0,'BEA')],async()=>false),/veraltet/);
  await assert.rejects(resolveNameClaims('BEA',[claim('alice',0,'BEA')],async()=>{throw new Error('offline')}),/nicht geprüft/);
  await assert.rejects(resolveNameClaims('BEA',[claim('alice',0,'CORA')],async()=>true),/ungültige/);
  await assert.rejects(resolveNameClaims('BEA',[claim('alice',5,'BEA')],async()=>true),/ungültige/);
  await assert.rejects(resolveNameClaims('BEA',[claim('alice',0,'BEA')],async()=>undefined),/veraltet/);
  await assert.rejects(resolveNameClaims('BEA',Array(51).fill(claim('alice',0,'BEA')),async()=>true),/nicht sicher/);
});
