'use strict';

(() => {
  const board = document.getElementById('atlas-board');
  if (!board) return;

  const worlds = [...board.querySelectorAll('.world-node')];
  const themeButtons = [...document.querySelectorAll('[data-atlas-theme-choice]')];
  const themeLabel = document.querySelector('.theme-switch-label');
  const themeNames = new Map([
    ['atlas', 'ATLAS'],
    ['arcade', 'ARCADE'],
    ['dossier', 'DOSSIER'],
    ['terminal', 'TERMINAL'],
    ['cinema', 'CINEMA'],
  ]);
  const themes = new Set(themeNames.keys());
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function setTheme(theme, persist = true) {
    if (!themes.has(theme)) theme = 'atlas';
    document.body.dataset.atlasTheme = theme;
    if (themeLabel) themeLabel.textContent = themeNames.get(theme);
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.atlasThemeChoice === theme)));
    if (persist) {
      try { localStorage.setItem('0815-atlas-theme', theme); } catch {}
    }
  }

  let savedTheme = 'atlas';
  try { savedTheme = localStorage.getItem('0815-atlas-theme') || savedTheme; } catch {}
  setTheme(savedTheme, false);
  themeButtons.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.atlasThemeChoice)));

  function focusWorld(world) {
    board.dataset.focus = world.dataset.world;
    board.querySelectorAll('.route').forEach(route => route.classList.remove('is-lit'));
    board.querySelector(`.route-${world.dataset.world}`)?.classList.add('is-lit');
  }

  worlds.forEach(world => {
    world.addEventListener('pointerenter', () => focusWorld(world));
    world.addEventListener('focus', () => focusWorld(world));
    world.addEventListener('pointerleave', () => {
      if (!world.matches(':focus')) {
        delete board.dataset.focus;
        board.querySelector('.route.is-lit')?.classList.remove('is-lit');
      }
    });
    world.addEventListener('blur', () => {
      if (!board.querySelector('.world-node:focus')) {
        delete board.dataset.focus;
        board.querySelector('.route.is-lit')?.classList.remove('is-lit');
      }
    });
    world.addEventListener('click', event => {
      if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      focusWorld(world);
      world.classList.add('is-launching');
      board.classList.add('is-launching');
      window.setTimeout(() => window.location.assign(world.href), reducedMotion.matches ? 0 : 380);
    });
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}), {once: true});
  }
})();
