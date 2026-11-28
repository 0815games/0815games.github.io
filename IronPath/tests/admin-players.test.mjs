// Source pins for the Konto & Charakter tools plus the full roster: the panel
// must ship every element, the loader must wire both modules, and the publish
// file must keep the operator boundary ON TOP of the live rules (players stay
// gated for accounts, the live name-claim flow stays intact).
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const html=read('admin.html');
const css=read('admin.css');
const module=read('core/admin-players.mjs');
const wiring=read('core/admin-firebase.mjs');
const rules=JSON.parse(read('firebase/ADMIN-ACCOUNT-RULES-TO-PUBLISH.json')).rules;
const ADMIN='fKrII8AGsHPhKlrS3IWy0LXQ3cp1';

test('the dashboard ships every element the player tools require',()=>{
 const ids=['adminPlayerLookup','adminPlayerLoad','adminPlayerCard','adminPlayerName','adminPlayerUid','adminPlayerMeta','adminXpInput','adminXpApply','adminNameInput','adminNameApply','adminGenderSelect','adminGenderApply','adminSkillClass','adminSkillRank','adminSkillVariant','adminSkillGrid','adminSkillApply','skillPointsLine','adminLookFace','adminLookHair','adminLookBeard','adminLookColor','adminLookApply','adminLookCanvas','adminPlayerMessage','adminPlayerConfirm','adminPlayerConfirmTitle','adminPlayerConfirmDetail','adminPlayerConfirmAction','adminPlayerConfirmCancel'];
 for(const id of ids)assert.ok(html.includes(`id="${id}"`),`missing #${id}`);
 assert.ok(html.includes('KONTO &amp; CHARAKTER'),'section heading');
 assert.ok(wiring.includes('admin-players.mjs'),'module entry token');
 assert.ok(css.includes('.player-tools'),'player tools styles');
 for(const id of ['adminRosterSearch','adminRosterGender','adminRosterClass','adminRosterSort','adminRosterLoad','adminRosterList','adminRosterCount','adminPowerSwitch'])
  assert.ok(html.includes(`id="${id}"`),`missing #${id}`);
 assert.ok(html.includes('class="power-switch"'),'rocker switch markup');
 assert.ok(css.includes('.power-switch'),'rocker styles');
 assert.ok(css.includes('.roster-row'),'roster row styles');
 assert.ok(wiring.includes('admin-roster.mjs'),'roster module entry token');
 assert.ok(wiring.includes('createAdminRoster('),'roster must be created');
 assert.ok(wiring.includes('loadByUid'),'roster selection must open the editor');
});

test('the Firebase bootstrap imports update and starts the player tools',()=>{
 assert.ok(/import \{[^}]*\bupdate\b[^}]*\} from 'https:\/\/www\.gstatic\.com\/firebasejs\/[^']*firebase-database\.js'/.test(wiring),'update must be imported from the database SDK');
 assert.ok(wiring.includes('createAdminPlayers({document,window,auth,db'),'player tools must be created');
 assert.ok(wiring.includes('update:sdk.update')||wiring.includes('update,')||/sdk:\{[^}]*update/.test(wiring),'update must reach the player tools sdk');
 assert.ok(module.includes('export function createAdminPlayers'),'export');
 assert.ok(module.includes("from './character-name.mjs"),'name validation must be shared');
 assert.ok(module.includes("from './progression.mjs"),'level display must be shared');
 assert.ok(module.includes('runTransaction'),'XP is written transactionally');
 assert.ok(module.includes('characterNames/'),'reservation moves with the name');
 assert.ok(module.includes('loadByUid'),'roster rows load the editor');
 assert.ok(module.includes('encodeBuild'),'skills stay in the V2 format');
 assert.ok(module.includes('encodeAvatar'),'look writes stay encoded');
 assert.ok(module.includes('composePortrait'),'look preview composes the portrait');
 assert.ok(module.includes('onSaved'),'writes refresh the roster');
});

test('the publish file layers the operator over the live player rules',()=>{
 const player=rules.players.$uid;
 assert.ok(rules.players['.read'].includes(ADMIN),'roster listing reads players for the operator');
 assert.ok(player['.read'].includes('auth.uid === $uid'),'accounts keep their own-gated subtree read');
 assert.ok(player['.write'].includes(ADMIN),'operator write');
 assert.ok(player.gender['.validate'].includes('newData.val() === data.val()'),'players keep the immutable gender in the child validate');
 assert.ok(player['.write'].includes('data.exists()'),'operator edits existing accounts');
 assert.ok(player.gender['.validate'].includes(ADMIN),'operator may swap the gender');
 assert.ok(player.gender['.validate'].includes("'male'"),'gender shape stays mandatory');
 assert.ok(player.xp['.validate'].includes(ADMIN),'operator may lower XP');
 assert.ok(player.xp['.validate'].includes('data.val()'),'players keep monotone XP');
 assert.ok(player.name['.validate'].includes('data.val()'),'players keep the immutable name');
 assert.ok(player.name['.validate'].includes(ADMIN),'operator may rename');
 assert.ok(player.avatar['.validate'].includes('length >= 8'),'look writes stay in the published avatar format');
 assert.ok(player.skills['.validate'].includes('v2;'),'skills stay in the V2 format');
 assert.equal(rules.characterNames['.read'],false,'root of the name index stays closed');
 assert.ok(rules.characterNames.$key['.read'].includes(ADMIN),'operator reads every reservation');
 assert.ok(rules.characterNames.$key['.read'].includes('auth != null'),'players keep the live claim read');
 assert.ok(rules.characterNames.$key['.write'].includes('21600000'),'players keep the live stale-release claim write');
 assert.ok(rules.characterNames.$key['.write'].includes(ADMIN),'operator may write reservations');
 assert.ok(rules.characterNames.$key['uid']['.validate'].includes(ADMIN),'operator claims carry the target uid');
 assert.ok(rules.players.$uid.tutorial,'the live tutorial subtree stays untouched');
});

test('the emulator suite runs the account rules in CI',()=>{
 const chain=JSON.parse(read('firebase/rules-test/package.json')).scripts['test:maintenance'];
 assert.ok(chain.includes('admin-account.test.mjs'),'account rules must be in the maintenance chain');
 const test=read('firebase/rules-test/admin-account.test.mjs');
 assert.ok(test.includes('ADMIN-ACCOUNT-RULES-TO-PUBLISH.json'),'the test must load the publish file');
 assert.ok(test.includes(`const ADMIN='${ADMIN}'`),'the test must use the published admin UID');
 const publish=read('firebase/ADMIN-ACCOUNT-RULES-TO-PUBLISH.json');
 assert.ok(!publish.includes('isObject'),'RTDB rules have no isObject() method');
 const browser=read('firebase/rules-test/admin-panel-browser.cjs');
 assert.ok(!browser.includes("admin-entry.mjs?v=202610"),"the panel test must not pin a cache-wave token");
 assert.ok(browser.includes('admin-entry\\.mjs\\?v='),'the panel test swaps the entry token generically');
});
