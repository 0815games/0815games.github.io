'use strict';

(() => {
  const board = document.getElementById('atlas-board');
  const worlds = [...board.querySelectorAll('.world-node')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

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
