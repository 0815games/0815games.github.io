// Stein & Stahl — Vorspann-Abspieler.
// Zeigt die gemalten Zwischenbilder nacheinander, blendet Text ein und lässt
// sich jederzeit überspringen. Kein Video, keine Bilddatei: jedes Bild wird
// beim Anzeigen mit Canvas gezeichnet.

import { INTRO_SCENES, paintIntroScene } from './intro.js';

const SCENE_MS = 5600;

export function createIntro(root) {
  let index = 0;
  let timer = null;
  let done = false;
  let resolveDone = null;

  const canvas = root.querySelector('#intro-canvas') || root.querySelector('canvas');
  const titleEl = root.querySelector('[data-intro-title]');
  const textEl = root.querySelector('[data-intro-text]');
  const hintEl = root.querySelector('[data-intro-hint]');
  const stepEl = root.querySelector('[data-intro-step]');
  const dotsEl = root.querySelector('[data-intro-dots]');
  const nextBtn = root.querySelector('[data-intro-next]');
  const skipBtn = root.querySelector('[data-intro-skip]');

  function paint() {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(320, canvas.clientWidth || window.innerWidth || 1024);
    const h = Math.max(200, canvas.clientHeight || window.innerHeight * 0.6 || 560);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const c = canvas.getContext('2d');
    if (!c) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintIntroScene(c, index, w, h);
  }

  function render() {
    const scene = INTRO_SCENES[index];
    paint();
    if (titleEl) titleEl.textContent = scene.title;
    if (textEl) textEl.textContent = scene.text;
    if (hintEl) hintEl.textContent = scene.hint;
    if (stepEl) stepEl.textContent = `${index + 1} / ${INTRO_SCENES.length}`;
    if (dotsEl) {
      dotsEl.innerHTML = INTRO_SCENES.map((s, i) =>
        `<i class="${i === index ? 'on' : ''}" data-dot="${i}" role="button" tabindex="0"
          aria-label="${s.title}"></i>`).join('');
      dotsEl.querySelectorAll('[data-dot]').forEach(dot => {
        dot.addEventListener('click', () => go(Number(dot.dataset.dot)));
      });
    }
    if (nextBtn) {
      nextBtn.textContent = index === INTRO_SCENES.length - 1 ? 'Los' : 'Weiter';
    }
    // Kurzes Einblenden: das Bild soll nicht hart umspringen.
    root.classList.remove('in');
    void root.offsetWidth;
    root.classList.add('in');
  }

  function startTimer() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => go(index + 1), SCENE_MS);
  }

  function go(next) {
    if (done) return;
    if (next >= INTRO_SCENES.length) { finish(); return; }
    index = Math.max(0, next);
    render();
    startTimer();
  }

  function finish() {
    if (done) return;
    done = true;
    if (timer) { clearTimeout(timer); timer = null; }
    root.hidden = true;
    window.removeEventListener('resize', paint);
    window.removeEventListener('keydown', onKey);
    const r = resolveDone;
    resolveDone = null;
    if (r) r(true);
  }

  function onKey(ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); finish(); }
    else if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault(); go(index + 1);
    } else if (ev.key === 'ArrowLeft') {
      ev.preventDefault(); go(index - 1);
    }
  }

  nextBtn?.addEventListener('click', () => go(index + 1));
  skipBtn?.addEventListener('click', finish);

  /** Vorspann zeigen. Liefert ein Promise, das beim Überspringen erfüllt wird. */
  function play(from = 0) {
    index = Math.max(0, Math.min(INTRO_SCENES.length - 1, from));
    done = false;
    root.hidden = false;
    render();
    startTimer();
    window.addEventListener('resize', paint);
    window.addEventListener('keydown', onKey);
    return new Promise(res => { resolveDone = res; });
  }

  return {
    play,
    skip: finish,
    get playing() { return !done && !root.hidden; },
    get scene() { return INTRO_SCENES[index]; },
    scenes: INTRO_SCENES,
  };
}
