// Sturm über dem Tal — Abspieler des Vorspanns.
//
// Ablauf: Titelbild (gemaltes Logo vor dem Menü-Artwork), dann vier gemalte
// Zwischenbilder mit Ken-Burns-Bewegung. Statt eines Zeichentakts arbeitet der
// Abspieler mit vier CSS-Animationen und einem einzigen Fortschrittsbalken —
// das läuft im Compositor und kann nicht mehr ruckeln.
//
// Alles lässt sich überspringen; wer den Vorspann nicht mehr sehen will, hakt
// ihn dauerhaft ab.

import { INTRO_SCENES, preloadIntroArt } from './intro.js';
import { drawLogo } from './logo.js';
import { sfx } from './sfx.js';

const SCENE_MS = 6800;
const LOGO_MS = 4200;
const FADE_MS = 560;

export function createIntro(root, hooks = {}) {
  const q = (sel) => root.querySelector(sel);
  const logoCanvas = q('#intro-logo');
  const logoStage = q('[data-intro-logo]');
  const sceneStage = q('[data-intro-scenes]');
  const artImg = q('#intro-art');
  const titleEl = q('[data-intro-title]');
  const textEl = q('[data-intro-text]');
  const hintEl = q('[data-intro-hint]');
  const stepEl = q('[data-intro-step]');
  const dotsEl = q('[data-intro-dots]');
  const progEl = q('[data-intro-progress]');
  const nextBtn = q('[data-intro-next]');
  const skipBtns = root.querySelectorAll('[data-intro-skip]');
  const loadingEl = q('.intro-loading');

  let phase = 'idle';         // 'logo' | 'scene' | 'done'
  let sceneIndex = 0;
  let raf = 0;
  let startedAt = 0;
  let phaseStart = 0;
  let autoTimer = null;
  let resolveDone = null;
  let logoDrawn = false;
  let ready = false;

  const calm = () => {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch { return false; }
  };

  const totalMs = LOGO_MS + INTRO_SCENES.length * SCENE_MS;

  // ---------------------------------------------------------------- Titelbild
  // Das Logo wird genau einmal gezeichnet; danach steht es als Bild fest.
  function paintLogoOnce() {
    if (!logoCanvas || logoDrawn) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(320, logoCanvas.clientWidth || window.innerWidth || 1024);
    const h = Math.max(180, logoCanvas.clientHeight || Math.round(w * 0.5));
    logoCanvas.width = Math.floor(w * dpr);
    logoCanvas.height = Math.floor(h * dpr);
    const c = logoCanvas.getContext('2d');
    if (!c) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pad = Math.min(w, h) * 0.06;
    const lw = Math.min(w - pad * 2, 860);
    const lh = Math.min(h - pad * 2, lw * 0.52);
    // Nur die Wortmarke: das Zeichen darüber ist das gemalte Wappen im Bilde.
    drawLogo(c, { x: (w - lw) / 2, y: (h - lh) / 2, width: lw, height: lh, layout: 'stack', emblem: false });
    logoDrawn = true;
    if (loadingEl) loadingEl.hidden = true;
  }

  // ---------------------------------------------------------------- Bilder
  function showScene(index) {
    sceneIndex = Math.max(0, Math.min(INTRO_SCENES.length - 1, index));
    const scene = INTRO_SCENES[sceneIndex];
    if (artImg) {
      artImg.src = new URL(scene.art, document.baseURI).href;
      artImg.alt = scene.title;
      // Ken Burns neu starten: Klasse abnehmen, Reflow erzwingen, wieder setzen.
      artImg.classList.remove('kb');
      void artImg.offsetWidth;
      if (!calm()) artImg.classList.add('kb');
    }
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
    if (nextBtn) nextBtn.textContent = sceneIndex === INTRO_SCENES.length - 1 ? 'Los' : 'Weiter';
    const cap = root.querySelector('.intro-caption');
    if (cap) {
      cap.classList.remove('in');
      void cap.offsetWidth;
      cap.classList.add('in');
    }
    if (hooks.scene) hooks.scene(sceneIndex, scene);
  }

  // ---------------------------------------------------------------- Takt
  // Nur noch der Fortschrittsbalken und die Weiterschaltung — kein Malen.
  function tick(now) {
    if (phase === 'done') return;
    raf = requestAnimationFrame(tick);
    const total = now - startedAt;
    if (progEl) {
      const p = Math.max(0, Math.min(1, total / totalMs));
      progEl.style.width = `${(p * 100).toFixed(1)}%`;
    }
    const inPhase = now - phaseStart;
    if (phase === 'logo' && inPhase >= LOGO_MS) enterScene(0);
  }

  function enterScene(index) {
    phase = 'scene';
    phaseStart = performance.now();
    if (logoStage) {
      logoStage.classList.add('out');
      setTimeout(() => { if (phase !== 'logo') logoStage.hidden = true; }, FADE_MS);
    }
    root.classList.add('in-scenes');
    if (sceneStage) sceneStage.hidden = false;
    showScene(index);
    // Automatisch weiter, solange niemand eingreift.
    clearTimeout(autoTimer);
    if (sceneIndex < INTRO_SCENES.length - 1) {
      autoTimer = setTimeout(() => { if (phase === 'scene' && sceneIndex === index) enterScene(index + 1); }, SCENE_MS);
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
    clearTimeout(autoTimer);
    root.hidden = true;
    root.classList.remove('play', 'in-scenes');
    window.removeEventListener('resize', onResize);
    window.removeEventListener('keydown', onKey);
    const r = resolveDone;
    resolveDone = null;
    if (r) r(true);
  }

  function onResize() { logoDrawn = false; }
  function onKey(ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); finish(); }
    else if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); go(sceneIndex + 1); }
    else if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(sceneIndex - 1); }
  }

  nextBtn?.addEventListener('click', () => go(sceneIndex + 1));
  skipBtns.forEach(b => b.addEventListener('click', finish));

  /** Vorspann zeigen; das Promise erfüllt sich beim Überspringen oder Ende. */
  async function play(from = 0) {
    phase = 'logo';
    sceneIndex = 0;
    root.hidden = false;
    root.classList.add('play');
    root.classList.remove('in-scenes');
    if (logoStage) { logoStage.hidden = false; logoStage.classList.remove('out'); }
    if (sceneStage) sceneStage.hidden = true;
    if (progEl) progEl.style.width = '0%';
    if (loadingEl) loadingEl.hidden = false;
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    if (raf) cancelAnimationFrame(raf);
    startedAt = performance.now();
    phaseStart = startedAt;
    raf = requestAnimationFrame(tick);
    if (hooks.start) hooks.start();
    // Bilder im Hintergrund laden, während das Titelbild steht.
    if (!ready) ready = await preloadIntroArt();
    if (loadingEl) loadingEl.hidden = true;
    paintLogoOnce();
    if (from > 0) {
      phase = 'scene';
      root.classList.add('in-scenes');
      if (logoStage) logoStage.hidden = true;
      if (sceneStage) sceneStage.hidden = false;
      showScene(Math.min(from, INTRO_SCENES.length - 1));
      clearTimeout(autoTimer);
      autoTimer = setTimeout(() => { if (phase === 'scene') enterScene(sceneIndex + 1); }, SCENE_MS);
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
