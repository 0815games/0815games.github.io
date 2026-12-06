'use strict';

(() => {
  const board = document.getElementById('atlas-board');
  if (!board) return;

  const worlds = [...board.querySelectorAll('.world-node')];
  const themeButtons = [...document.querySelectorAll('[data-atlas-theme-choice]')];
  const themeLabel = document.querySelector('.theme-switch-label');
  const selectButtons = [...document.querySelectorAll('[data-world-select]')];
  const helpDialog = document.getElementById('theme-help');
  const helpKicker = document.querySelector('[data-help-kicker]');
  const helpCopy = document.querySelector('[data-help-copy]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const themeNames = new Map([
    ['bento', 'BENTO GRID'],
    ['cinematic', 'CINEMATIC'],
    ['accordion', 'ACCORDION'],
    ['editorial', 'EDITORIAL'],
  ]);
  const helpText = {
    bento: ['BENTO GRID · BEDIENUNG', 'Tippe einmal auf eine Spielkarte, um sie groß auszuwählen. Tippe anschließend erneut auf das große Artwork, um das Spiel zu starten.'],
    cinematic: ['CINEMATIC STAGE · BEDIENUNG', 'Wähle ein Spiel im unteren Dock. Tippe danach auf das große Artwork, um es zu starten.'],
    accordion: ['VERTICAL ACCORDION · BEDIENUNG', 'Tippe auf eine schmale Säule, um sie aufzufächern. Tippe anschließend erneut auf das große Artwork, um das Spiel zu starten.'],
    editorial: ['EDITORIAL COLLECTION · BEDIENUNG', 'Wähle einen Titel im linken Index. Tippe anschließend auf das große Artwork rechts, um das Spiel zu starten.'],
  };
  const singleStageThemes = new Set(['cinematic', 'editorial']);
  const themes = new Set(themeNames.keys());
  let activeIndex = 0;
  let swipeStart = null;
  let ignoreWorldClickUntil = 0;

  function showHelp(theme, onlyIfNew = false) {
    if (!helpDialog) return;
    const key = '0815-launcher-welcome-v8';
    if (onlyIfNew) {
      try { if (localStorage.getItem(key) === 'seen') return; } catch {}
    }
    const [kicker, copy] = helpText[theme] || helpText.bento;
    if (helpKicker) helpKicker.textContent = kicker;
    if (helpCopy) helpCopy.textContent = copy;
    if (typeof helpDialog.showModal === 'function') {
      if (!helpDialog.open) helpDialog.showModal();
    } else helpDialog.setAttribute('open', '');
  }

  function closeHelp() {
    try { localStorage.setItem('0815-launcher-welcome-v8', 'seen'); } catch {}
    if (typeof helpDialog?.close === 'function' && helpDialog.open) helpDialog.close();
    else helpDialog?.removeAttribute('open');
  }

  function updateWorldSelection(index, animate = true) {
    activeIndex = (index + worlds.length) % worlds.length;
    const selectedWorld = worlds[activeIndex];
    const selectedId = selectedWorld.dataset.world;
    const theme = document.body.dataset.atlasTheme || 'accordion';
    board.dataset.selectedWorld = selectedId;
    board.style.setProperty('--accent', selectedWorld.dataset.accent || '#b1e6a2');
    document.body.style.setProperty('--selected-accent', selectedWorld.dataset.accent || '#b1e6a2');

    worlds.forEach((world, worldIndex) => {
      const active = worldIndex === activeIndex;
      world.classList.toggle('is-active', active);
      world.classList.remove('is-entering');
      world.toggleAttribute('inert', !active && singleStageThemes.has(theme));
      if (!active && singleStageThemes.has(theme)) world.setAttribute('aria-hidden', 'true');
      else world.removeAttribute('aria-hidden');
      const relativePosition = (worldIndex - activeIndex + worlds.length) % worlds.length;
      world.dataset.slot = ['hero', 'wide', 'small-a', 'small-b'][relativePosition];
      if (animate && active) {
        requestAnimationFrame(() => {
          world.classList.add('is-entering');
          window.setTimeout(() => world.classList.remove('is-entering'), 900);
        });
      }
    });

    selectButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.worldSelect === selectedId));
    });
  }

  let previousThemeCanAnimate = false;
  function applyTheme(theme, persist = true, showOnboarding = true) {
    if (!themes.has(theme)) theme = 'accordion';
    const previousTheme = document.body.dataset.atlasTheme || 'accordion';
    previousThemeCanAnimate = previousTheme !== theme;
    document.body.dataset.atlasTheme = theme;
    if (themeLabel) themeLabel.textContent = themeNames.get(theme);
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.atlasThemeChoice === theme)));
    updateWorldSelection(activeIndex, previousThemeCanAnimate);
    if (persist) {
      try { localStorage.setItem('0815-atlas-theme-v8', theme); } catch {}
    }
    if (showOnboarding && previousTheme !== theme) showHelp(theme, true);
  }

  function launchWorld(world = worlds[activeIndex]) {
    if (!world) return;
    worlds.forEach(item => item.classList.remove('is-launching'));
    world.classList.add('is-launching');
    board.classList.add('is-launching');
    window.setTimeout(() => window.location.assign(world.href), reducedMotion.matches ? 0 : 420);
  }

  let savedTheme = 'accordion';
  try {
    const storedTheme = localStorage.getItem('0815-atlas-theme-v8');
    if (themes.has(storedTheme)) savedTheme = storedTheme;
  } catch {}
  applyTheme(savedTheme, false, false);
  showHelp(savedTheme, true);

  themeButtons.forEach(button => button.addEventListener('click', () => applyTheme(button.dataset.atlasThemeChoice)));
  selectButtons.forEach(button => button.addEventListener('click', () => {
    const index = worlds.findIndex(world => world.dataset.world === button.dataset.worldSelect);
    if (index >= 0) updateWorldSelection(index);
  }));
  document.querySelector('[data-open-theme-help]')?.addEventListener('click', () => showHelp(document.body.dataset.atlasTheme || 'bento'));
  document.querySelector('[data-close-theme-help]')?.addEventListener('click', closeHelp);
  helpDialog?.addEventListener('close', () => {
    try { localStorage.setItem('0815-launcher-welcome-v8', 'seen'); } catch {}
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
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    if (!board.contains(event.target) && !document.querySelector('.launcher-controls')?.contains(event.target)) return;
    event.preventDefault();
    const nextIndex = (activeIndex + (event.key === 'ArrowRight' ? 1 : -1) + worlds.length) % worlds.length;
    updateWorldSelection(nextIndex);
    if (singleStageThemes.has(document.body.dataset.atlasTheme)) worlds[nextIndex].focus({preventScroll: true});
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
