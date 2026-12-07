'use strict';

(() => {
  const board = document.getElementById('atlas-board');
  if (!board) return;

  const worlds = [...board.querySelectorAll('.world-node')];
  const helpDialog = document.getElementById('theme-help');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const welcomeKey = '0815-launcher-welcome-accordion-v1';
  let activeIndex = Math.max(0, worlds.findIndex(world => world.classList.contains('is-active')));
  let swipeStart = null;
  let ignoreWorldClickUntil = 0;

  function updateWorldSelection(index, animate = true) {
    activeIndex = (index + worlds.length) % worlds.length;
    const selectedWorld = worlds[activeIndex];
    board.dataset.selectedWorld = selectedWorld.dataset.world;
    board.style.setProperty('--accent', selectedWorld.dataset.accent || '#b1e6a2');

    worlds.forEach((world, worldIndex) => {
      const active = worldIndex === activeIndex;
      world.classList.toggle('is-active', active);
      world.classList.remove('is-entering');
      if (animate && active) {
        requestAnimationFrame(() => {
          world.classList.add('is-entering');
          window.setTimeout(() => world.classList.remove('is-entering'), 600);
        });
      }
    });
  }

  function showHelp(onlyIfNew = false) {
    if (!helpDialog) return;
    if (onlyIfNew) {
      try { if (localStorage.getItem(welcomeKey) === 'seen') return; } catch {}
    }
    if (typeof helpDialog.showModal === 'function') {
      if (!helpDialog.open) helpDialog.showModal();
    } else helpDialog.setAttribute('open', '');
  }

  function closeHelp() {
    try { localStorage.setItem(welcomeKey, 'seen'); } catch {}
    if (typeof helpDialog?.close === 'function' && helpDialog.open) helpDialog.close();
    else helpDialog?.removeAttribute('open');
  }

  function launchWorld(world) {
    if (!world) return;
    world.classList.add('is-launching');
    board.classList.add('is-launching');
    window.setTimeout(() => window.location.assign(world.href), reducedMotion.matches ? 0 : 350);
  }

  updateWorldSelection(activeIndex, false);
  showHelp(true);

  document.querySelector('[data-open-theme-help]')?.addEventListener('click', () => showHelp());
  document.querySelector('[data-close-theme-help]')?.addEventListener('click', closeHelp);
  helpDialog?.addEventListener('close', () => {
    try { localStorage.setItem(welcomeKey, 'seen'); } catch {}
  });

  board.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    swipeStart = {x: event.clientX, y: event.clientY};
  });
  board.addEventListener('pointerup', event => {
    if (!swipeStart) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    updateWorldSelection(activeIndex + (deltaX < 0 ? 1 : -1));
    ignoreWorldClickUntil = Date.now() + 650;
  });
  board.addEventListener('pointercancel', () => { swipeStart = null; });

  document.addEventListener('keydown', event => {
    if (helpDialog?.open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || !board.contains(event.target)) return;
    event.preventDefault();
    const nextIndex = (activeIndex + (event.key === 'ArrowRight' ? 1 : -1) + worlds.length) % worlds.length;
    updateWorldSelection(nextIndex);
    worlds[nextIndex].focus({preventScroll: true});
  });

  worlds.forEach(world => {
    world.addEventListener('click', event => {
      if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (Date.now() < ignoreWorldClickUntil) return;
      const index = worlds.indexOf(world);
      if (index !== activeIndex) {
        updateWorldSelection(index);
        return;
      }
      launchWorld(world);
    });
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}), {once: true});
  }
})();
