// Stein & Stahl — Vorspann-Abspieler.
// Erst das Logo (Amboss, Hammer, Funken, Wortmarke), dann die vier gemalten
// Zwischenbilder. Jedes Bild bewegt sich langsam (Ken Burns), Zwischenbilder
// werden weich überblendet, Text und Fortschritt laufen mit. Alles lässt sich
// jederzeit überspringen; wer es nicht mehr sehen will, hakt es dauerhaft ab.

import { INTRO_SCENES, paintIntroScene } from './intro.js';
import { drawLogo, LOGO_DURATION } from './logo.js';
import { sfx } from './sfx.js';

const LOGO_MS = LOGO_DURATION;      // Dauer des Logo-Clips
const SCENE_MS = 6200;              // Dauer je Zwischenbild
const PAINT_MS = 70;                // Bildwiederholung der Malerei (≈14 fps)
const FADE_MS = 480;                // Überblendung

export function createIntro(root, hooks = {}) {
  const q = (sel) => root.querySelector(sel);
  const logoCanvas = q('#intro-logo');
  const artCanvas = q('#intro-canvas');
  const logoStage = q('[data-intro-logo]');
  const sceneStage = q('[data-intro-scenes]');
  const titleEl = q('[data-intro-title]');
  const textEl = q('[data-intro-text]');
  const hintEl = q('[data-intro-hint]');
  const stepEl = q('[data-intro-step]');
  const dotsEl = q('[data-intro-dots]');
  const progEl = q('[data-intro-progress]');
  const nextBtn = q('[data-intro-next]');
  const skipBtns = root.querySelectorAll('[data-intro-skip]');
  const neverBox = q('[data-intro-never]');
  const loadingEl = q('.intro-loading');

  let phase = 'idle';      // 'logo' | 'scene' | 'done'
  let sceneIndex = 0;
  let phaseStart = 0;
  let raf = 0;
  let lastPaint = 0;
  let struck = false;              // Hammerschlag schon vertont?
  // Wer Bewegung reduziert haben will, bekommt das fertige Logo statt des Clips.
  const calm = () => {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch { return false; }
  };
  let resolveDone = null;
  const started = { at: 0 };

  const totalMs = LOGO_MS + INTRO_SCENES.length * SCENE_MS;

  function sizeOf(canvas) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(320, canvas.clientWidth || window.innerWidth || 1024);
    const h = Math.max(180, canvas.clientHeight || Math.round(w * 0.5625));
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const c = canvas.getContext('2d');
    if (!c) return null;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c, w, h };
  }

  // ---------------------------------------------------------------- Logo
  function paintLogoFrame(ms) {
    if (!logoCanvas) return;
    const s = sizeOf(logoCanvas);
    if (!s) return;
    const { c, w, h } = s;
    c.clearRect(0, 0, w, h);
    // Platzbedarf: Logo mittig, mit Rand für den ausholenden Hammer.
    const pad = Math.min(w, h) * 0.07;
    const lw = Math.min(w - pad * 2, 720);
    const lh = Math.min(h - pad * 2, lw * 0.62);
    drawLogo(c, {
      x: (w - lw) / 2,
      y: (h - lh) / 2,
      width: lw,
      height: lh,
      t: ms,
      layout: 'stack',
    });
    if (loadingEl && !loadingEl.hidden) loadingEl.hidden = true;
  }

  // ---------------------------------------------------------------- Bilder
  function paintSceneFrame(ms) {
    if (!artCanvas) return;
    const s = sizeOf(artCanvas);
    if (!s) return;
    const { c, w, h } = s;
    // Ken Burns: langsam heranzoomen und leicht nach links wandern.
    const k = Math.max(0, Math.min(1, ms / SCENE_MS));
    const zoom = 1 + k * 0.055;
    c.save();
    c.clearRect(0, 0, w, h);
    paintIntroScene(c, sceneIndex, w, h, ms, zoom);
    c.restore();
  }

  // ---------------------------------------------------------------- Takt
  function tick(now) {
    if (phase === 'done') return;
    raf = requestAnimationFrame(tick);
    if (!started.at) started.at = now;
    const total = now - started.at;

    if (phase === 'logo') {
      const ms = now - phaseStart;
      if (now - lastPaint >= PAINT_MS || ms < 40) {
        lastPaint = now;
        // Bei reduzierter Bewegung steht das fertige Logo, ohne Rütteln.
        paintLogoFrame(calm() ? LOGO_MS : ms);
      }
      if (!struck && ms >= 760 && !calm()) { struck = true; try { sfx.anvil(); } catch {} }
      if (ms >= LOGO_MS) { enterScene(0, now); }
    } else if (phase === 'scene') {
      const ms = now - phaseStart;
      if (now - lastPaint >= PAINT_MS) {
        lastPaint = now;
        paintSceneFrame(ms);
      }
      if (ms >= SCENE_MS + FADE_MS) {
        if (sceneIndex + 1 < INTRO_SCENES.length) enterScene(sceneIndex + 1, now);
        else finish();
      }
    }
    // Fortschritt: Logo und Bilder zusammen
    if (progEl) {
      const p = Math.max(0, Math.min(1, total / totalMs));
      progEl.style.width = `${(p * 100).toFixed(1)}%`;
    }
  }

  function enterScene(index, now = performance.now()) {
    phase = 'scene';
    sceneIndex = Math.max(0, Math.min(INTRO_SCENES.length - 1, index));
    phaseStart = now;
    lastPaint = 0;
    try { sfx.page(); } catch {}
    if (logoStage) {
      logoStage.classList.add('out');
      setTimeout(() => { if (phase !== 'logo') logoStage.hidden = true; }, FADE_MS);
    }
    root.classList.add('in-scenes');
    if (sceneStage) {
      sceneStage.hidden = false;
      sceneStage.classList.remove('in');
      void sceneStage.offsetWidth;
      sceneStage.classList.add('in');
    }
    renderCaption();
    if (hooks.scene) hooks.scene(sceneIndex, INTRO_SCENES[sceneIndex]);
  }

  function renderCaption() {
    const scene = INTRO_SCENES[sceneIndex];
    if (titleEl) titleEl.textContent = scene.title;
    if (textEl) textEl.textContent = scene.text;
    if (hintEl) hintEl.textContent = scene.hint;
    if (stepEl) stepEl.textContent = `${sceneIndex + 1} / ${INTRO_SCENES.length}`;
    if (dotsEl) {
      dotsEl.innerHTML = INTRO_SCENES.map((s, i) =>
        `<i class="${i === sceneIndex ? 'on' : ''}" data-dot="${i}" role="button" tabindex="0"
          aria-label="${s.title}"></i>`).join('');
      dotsEl.querySelectorAll('[data-dot]').forEach(dot => {
        dot.addEventListener('click', () => go(Number(dot.dataset.dot)));
      });
    }
    if (nextBtn) {
      nextBtn.textContent = sceneIndex === INTRO_SCENES.length - 1 ? 'Los' : 'Weiter';
    }
    // Text jedes Mal neu einblenden
    const cap = root.querySelector('.intro-caption');
    if (cap) {
      cap.classList.remove('in');
      void cap.offsetWidth;
      cap.classList.add('in');
    }
  }

  function go(next) {
    if (phase === 'logo') { enterScene(0); return; }
    if (phase !== 'scene') return;
    if (next >= INTRO_SCENES.length) { finish(); return; }
    if (next < 0) { enterScene(0); return; }
    enterScene(next);
  }

  function finish() {
    if (phase === 'done') return;
    phase = 'done';
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    root.hidden = true;
    root.classList.remove('play');
    window.removeEventListener('resize', onResize);
    window.removeEventListener('keydown', onKey);
    autoTimer && clearTimeout(autoTimer);
    const r = resolveDone;
    resolveDone = null;
    if (r) r(true);
  }

  function onResize() {
    lastPaint = 0;
  }

  function onKey(ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); finish(); }
    else if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault(); go(sceneIndex + 1);
    } else if (ev.key === 'ArrowLeft') {
      ev.preventDefault(); go(sceneIndex - 1);
    }
  }

  nextBtn?.addEventListener('click', () => go(sceneIndex + 1));
  skipBtns.forEach(b => b.addEventListener('click', finish));

  let autoTimer = null;

  /** Vorspann zeigen; das Promise erfüllt sich beim Überspringen oder Ende. */
  function play(from = 0) {
    if (phase === 'done' || phase === 'idle') {
      started.at = 0;
    }
    phase = 'logo';
    sceneIndex = 0;
    phaseStart = performance.now();
    lastPaint = 0;
    struck = false;
    root.hidden = false;
    root.classList.add('play');
    root.classList.remove('in-scenes');
    if (loadingEl) loadingEl.hidden = false;
    if (logoStage) { logoStage.hidden = false; logoStage.classList.remove('out'); }
    if (sceneStage) sceneStage.hidden = true;
    if (progEl) progEl.style.width = '0%';
    if (neverBox) neverBox.checked = false;
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
    // Sofort das erste Bild malen, damit nichts leer aufblitzt
    paintLogoFrame(calm() ? LOGO_MS : 0);
    if (hooks.start) hooks.start();
    if (from > 0) {
      // Direkt bei einem bestimmten Bild einsteigen (Tagebuch: „Vorspann ansehen“).
      phase = 'scene';
      enterScene(Math.min(from, INTRO_SCENES.length - 1));
    }
    return new Promise(res => { resolveDone = res; });
  }

  return {
    play,
    skip: finish,
    get playing() { return phase !== 'done' && phase !== 'idle' && !root.hidden; },
    get phase() { return phase; },
    get scene() { return INTRO_SCENES[sceneIndex]; },
    scenes: INTRO_SCENES,
    next: () => go(sceneIndex + 1),
  };
}
