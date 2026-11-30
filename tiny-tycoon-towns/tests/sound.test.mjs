import { test } from 'node:test';
import assert from 'node:assert/strict';
import { volumeGain } from '../src/sound.js';

test('Lautstärke wird in einen Faktor von 0 bis 0,25 umgerechnet', () => {
  assert.equal(volumeGain(0), 0);
  assert.equal(volumeGain(100), 0.25);
  assert.equal(volumeGain(50), 0.125);
});

test('Ungültige Lautstärke ist stumm, nicht laut', () => {
  assert.equal(volumeGain(NaN), 0);
  assert.equal(volumeGain(undefined), 0);
  assert.equal(volumeGain(500), 0.25);
});
