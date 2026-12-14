import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = readFileSync(join(ROOT, 'index.html'), 'utf8');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');

function createDomWithMockAudio() {
  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  const stats = { buffers: 0, noiseSources: 0, filters: 0, oscillators: 0, peakGains: [] };

  class MockAudioContext {
    constructor() {
      this.currentTime = 0;
      this.sampleRate = 44100;
      this.state = 'running';
      this.destination = {};
    }
    createBuffer(ch, len, sr) {
      stats.buffers += 1;
      const arr = new Float32Array(len);
      return { getChannelData: () => arr, length: len, sampleRate: sr };
    }
    createBufferSource() {
      stats.noiseSources += 1;
      return { buffer: null, loop: false, connect() {}, start() {}, stop() {} };
    }
    createBiquadFilter() {
      stats.filters += 1;
      return {
        type: 'lowpass',
        Q: { value: 1 },
        frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
      };
    }
    createOscillator() {
      stats.oscillators += 1;
      return {
        type: 'square',
        frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
        start() {},
        stop() {},
      };
    }
    createGain() {
      return {
        gain: {
          setValueAtTime() {},
          linearRampToValueAtTime(val) { stats.peakGains.push(val); },
          exponentialRampToValueAtTime() {},
        },
        connect() {},
      };
    }
  }

  dom.window.AudioContext = MockAudioContext;
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  return { dom, stats };
}

test('Patch 4: WebAudio-Noise-Buffer feuert Schuss-, Explosions-, Geiger- & Wetter-Profile', () => {
  const { dom, stats } = createDomWithMockAudio();
  try {
    const { PipSettings, PipAudio } = dom.window;
    PipSettings.set('sound', true);
    PipSettings.set('soundVolume', 0.8);

    for (const kind of ['shot_gun', 'explosion', 'emp', 'geiger', 'weather_radstorm', 'weather_rain']) {
      PipAudio.play(kind);
    }

    assert.equal(stats.buffers, 1, 'Noise-Buffer wird pro AudioContext einmal erzeugt & gecacht');
    assert.ok(stats.noiseSources >= 8, 'Noise-Sources für Schüsse, Explosionen, Geiger & Wetter erzeugt');
    assert.ok(stats.filters >= 8, 'BiquadFilter für Noise-Shaping verwendet');
    assert.ok(stats.oscillators >= 3, 'Oszillatoren ergänzen Transienten');
  } finally {
    dom.window.close();
  }
});

test('Patch 4: Getrennte SFX-/Radio-Lautstärke & mehrere Ambient-Radio-Tracks', () => {
  const { dom, stats } = createDomWithMockAudio();
  try {
    const { PipSettings, PipAudio, UI, document } = dom.window;
    PipSettings.set('sound', true);
    PipSettings.set('soundVolume', 0);
    PipSettings.set('radioVolume', 0.6);

    // SFX ist stumm, Radio spielt weiter über radioVolume
    PipAudio.play('click');
    assert.equal(stats.oscillators, 0, 'SFX bleibt bei soundVolume=0 stumm');

    const tracks = PipAudio.getRadioTracks();
    assert.ok(tracks.length >= 4, 'Mindestens 4 Radio-/Ambient-Tracks vorhanden');
    const t0 = PipAudio.getRadioTrack();
    const t1 = PipAudio.nextRadioTrack();
    assert.notEqual(t0.id, t1.id, 'nextRadioTrack wechselt zum nächsten Sender');

    assert.equal(PipAudio.toggleRadio(), true, 'Radio startet trotz soundVolume=0 bei radioVolume=0.6');
    assert.ok(stats.noiseSources >= 1, 'Radio-Static beim Einschalten über radioVolume');
    PipAudio.toggleRadio();

    UI.showSettings();
    const sfxRange = document.getElementById('settings-vol-range');
    const radioRange = document.getElementById('settings-radio-vol-range');
    const trackBtn = document.getElementById('btn-settings-radio-track');
    assert.ok(sfxRange && radioRange && trackBtn, 'SFX-Slider, Radio-Slider und Sender-Button im Einstellungsmenü');
  } finally {
    dom.window.close();
  }
});
