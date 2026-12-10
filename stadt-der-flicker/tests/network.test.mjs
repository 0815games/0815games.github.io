// Netzgrenze: was darf durch, was nicht. Das ist Moderationsarbeit als Test.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanNotice, isValidNotice, Network, NET_STATUS } from '../src/network/network.mjs';
import { Sync } from '../src/network/sync.mjs';
import { noticeFromReceipt, mergeNotices, crowdLabel } from '../src/multiplayer/workshop-shared.mjs';

test('ohne Config ist das Spiel nicht „kaputt", sondern offline', () => {
  const net = new Network(null);
  assert.equal(net.configured, false);
  assert.equal(net.online, false);
});

test('Aushang: gültige Form bleibt gültig', () => {
  const notice = { spotId: 'brunnen', kind: 'instandsetzung', slot: 2, name: 'Anna' };
  assert.deepEqual(cleanNotice(notice), notice);
  assert.equal(isValidNotice(notice), true);
});

test('Aushang: Freitext, Adressen und Markup werden abgewiesen', () => {
  assert.equal(cleanNotice({ spotId: 'brunnen', kind: 'instandsetzung', slot: 1, name: 'a@b.de' }), null);
  assert.equal(cleanNotice({ spotId: 'brunnen', kind: 'instandsetzung', slot: 1, name: '<script>' }), null);
  assert.equal(isValidNotice({ spotId: 'brunnen', kind: 'instandsetzung', slot: 1, name: 'x@y' }), false);
  assert.equal(cleanNotice({ spotId: 'keller', kind: 'instandsetzung', slot: 1, name: 'Anna' }), null);
  assert.equal(cleanNotice({ spotId: 'brunnen', kind: 'sprengen', slot: 1, name: 'Anna' }), null);
  assert.equal(cleanNotice({ spotId: 'brunnen', kind: 'provisorium', slot: 9, name: 'Anna' }), null);
});

test('Aushang-Namen: nur Buchstaben, Zahlen, Weniges — sonst gar nicht', () => {
  // Absichtlich streng: ein Name ist keine Gelegenheit für Formatierung.
  assert.equal(cleanNotice({ spotId: 'tor', kind: 'provisorium', slot: 3, name: 'A\nnna' }), null);
  assert.equal(cleanNotice({ spotId: 'tor', kind: 'provisorium', slot: 3, name: 'N'.repeat(25) }), null);
  assert.equal(cleanNotice({ spotId: 'tor', kind: 'provisorium', slot: 3, name: 'Anna-Lene 2' }).name, 'Anna-Lene 2');
  assert.equal(cleanNotice({ spotId: 'tor', kind: 'provisorium', slot: 3, name: 'Zoë' }).name, 'Zoë');
  assert.equal(cleanNotice({ spotId: 'tor', kind: 'provisorium', slot: 3, name: 'A' }), null);
});

test('noticeFromReceipt entsteht nur aus echten Reparaturen', () => {
  const receipt = { spotId: 'dach', kind: 'instandbesetzung', day: 3, spotLabel: 'Dach' };
  assert.ok(noticeFromReceipt(receipt, { name: 'Anna', slot: 1 }));
  assert.equal(noticeFromReceipt({ spotId: 'dach', kind: 'zauber' }, { name: 'Anna', slot: 1 }), null);
  assert.equal(noticeFromReceipt(receipt, { name: 'Anna', slot: 6 }), null);
});

test('mergeNotices zeigt pro Ort einen Aushang und nie die eigene Handschrift', () => {
  const list = [
    { spotId: 'dach', kind: 'provisorium', slot: 1, name: 'Anna' },
    { spotId: 'dach', kind: 'instandsetzung', slot: 1, name: 'Bert' },
    { spotId: 'tor', kind: 'provisorium', slot: 1, name: 'Anna' },
  ];
  const merged = mergeNotices(list, { selfName: 'Anna' });
  assert.equal(merged.length, 1);
  assert.equal(merged[0].name, 'Bert');
});

test('crowdLabel bleibt bei knappen Sätzen, nicht bei Zahlen', () => {
  assert.match(crowdLabel(0), /schweigt/);
  assert.match(crowdLabel(1), /Eine Person/);
  assert.match(crowdLabel(5), /voll/);
});

test('Sync: offline bleibt lokal, ohne Behauptung', async () => {
  const net = new Network(null);
  const sync = new Sync({ network: net, online: () => false });
  sync.queue({ type: 'save', slot: 1, payload: {} });
  const result = await sync.flush();
  assert.equal(result.ok, false);
  assert.equal(result.result, 'local-only');
  assert.match(sync.describe(), /Gerät/);
});

test('Sync: ohne Netz wird nichts verschluckt, sondern gewartet', () => {
  const net = new Network(null);
  const sync = new Sync({ network: net });
  sync.queue({ type: 'notice', notice: { spotId: 'tor', kind: 'provisorium', slot: 1, name: 'Anna' } });
  assert.equal(sync.pending.length, 1);
});

test('Status-Werte sind stabil (die UI verlässt sich darauf)', () => {
  assert.deepEqual(Object.values(NET_STATUS).sort(), ['connecting', 'error', 'idle', 'offline', 'online']);
});
