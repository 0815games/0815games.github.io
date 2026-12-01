import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSettings, loadSettings, saveSettings, fancyFlags, DEFAULT_SETTINGS, SETTINGS_KEY } from '../src/settings.js';

function memStore(initial) {
  const m = new Map(initial ? [[SETTINGS_KEY, initial]] : []);
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}

test('Standard ist 30 Bilder und alle Effekte an', () => {
  assert.deepEqual(normalizeSettings(null), DEFAULT_SETTINGS);
  assert.equal(DEFAULT_SETTINGS.fps, 30);
});

test('Bildrate nur 30 oder 60, alles andere fällt auf 30 zurück', () => {
  assert.equal(normalizeSettings({ fps: 60 }).fps, 60);
  assert.equal(normalizeSettings({ fps: 45 }).fps, 30);
  assert.equal(normalizeSettings({ fps: '60' }).fps, 30);
});

test('Effekte nur als echte Wahrheitswerte übernommen', () => {
  const s = normalizeSettings({ water: false, trees: 'nein', shadows: 0 });
  assert.equal(s.water, false);
  assert.equal(s.trees, true);
  assert.equal(s.shadows, true);
});

test('Speicher kaputt oder leer ergibt Standard, ohne Absturz', () => {
  assert.deepEqual(loadSettings(memStore('{kaputt')), DEFAULT_SETTINGS);
  assert.deepEqual(loadSettings(memStore(null)), DEFAULT_SETTINGS);
  assert.deepEqual(loadSettings(undefined), DEFAULT_SETTINGS);
});

test('speichern und wieder laden ergibt dasselbe', () => {
  const store = memStore();
  saveSettings(store, { fps: 60, water: false, trees: true, shadows: false, dust: true, volume: 20 });
  assert.deepEqual(loadSettings(store), { fps: 60, water: false, trees: true, shadows: false, dust: true, volume: 20, walkers: true, reduceMotion: false });
});

test('Laufende Arbeiter sind standardmäßig an und lassen sich abschalten', () => {
  assert.equal(DEFAULT_SETTINGS.walkers, true);
  assert.equal(normalizeSettings({ walkers: false }).walkers, false);
  assert.equal(normalizeSettings({ walkers: 'nein' }).walkers, true);
});

test('Lautstärke 0 bis 100 ganzzahlig, sonst Standard', () => {
  assert.equal(DEFAULT_SETTINGS.volume, 60);
  assert.equal(normalizeSettings({ volume: 150 }).volume, 100);
  assert.equal(normalizeSettings({ volume: -5 }).volume, 0);
  assert.equal(normalizeSettings({ volume: 42.6 }).volume, 43);
  assert.equal(normalizeSettings({ volume: 'laut' }).volume, 60);
});

test('Effekt-Flags spiegeln die Einstellungen', () => {
  assert.deepEqual(fancyFlags({ ...DEFAULT_SETTINGS, shadows: false }), { water: true, trees: true, shadows: false, dust: true, walkers: true });
});

test('Bewegung reduzieren ist standardmäßig aus und wird als echter Wahrheitswert gespeichert', () => {
  assert.equal(DEFAULT_SETTINGS.reduceMotion, false);
  assert.equal(normalizeSettings({ reduceMotion: true }).reduceMotion, true);
  assert.equal(normalizeSettings({ reduceMotion: 'ja' }).reduceMotion, false);
});
