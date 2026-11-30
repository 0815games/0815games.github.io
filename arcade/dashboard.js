'use strict';

(() => {
  const board = document.getElementById('atlas-board');
  if (!board) return;

  const worlds = [...board.querySelectorAll('.world-node')];
  const themeButtons = [...document.querySelectorAll('[data-atlas-theme-choice]')];
  const themeLabel = document.querySelector('.theme-switch-label');
  const selectButtons = [...document.querySelectorAll('[data-world-select]')];
  const readoutIndex = document.querySelector('[data-launch-index]');
  const readoutName = document.querySelector('[data-launch-name]');
  const launchButton = document.querySelector('[data-launch-active]');
  const helpDialog = document.getElementById('theme-help');
  const helpKicker = document.querySelector('[data-help-kicker]');
  const helpCopy = document.querySelector('[data-help-copy]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const themeNames = new Map([
    ['atlas', 'ATLAS'],
    ['arcade', 'ARCADE'],
    ['dossier', 'DOSSIER'],
    ['terminal', 'TERMINAL'],
    ['cinema', 'CINEMA'],
  ]);
  const helpText = {
    atlas: ['KARTENATLAS · BEDIENUNG', 'Tippe auf eine der vier Inseln. Die Verbindungslinie zeigt den Weg; die Welt startet beim Loslassen.'],
    arcade: ['ARCADE CABINET · BEDIENUNG', 'Wische nach links oder rechts, um ein Cabinet zu wechseln. Die Pfeile gehen auch. Tippe auf das Cabinet oder auf START GAME.'],
    dossier: ['ARCHIVSCHALTER · BEDIENUNG', 'Wische nach links oder rechts oder wähle eine Akte über die Reiter und Pfeile. Tippe auf das Blatt oder auf AKTE ÖFFNEN.'],
    terminal: ['ROOT@0815 · BEDIENUNG', 'Wische, drücke 1 bis 4 oder nutze die Pfeile, um den Auftrag zu wählen. Mit RUN oder Enter wird er gestartet.'],
    cinema: ['PROGRAMMKINO · BEDIENUNG', 'Wische durch die Filme oder nutze Filmstreifen und Pfeile. Tippe auf das Poster oder auf FILM STARTEN.'],
  };
  const launchLabels = {
    atlas: 'WELT BETRETEN',
    arcade: 'START GAME',
    dossier: 'AKTE ÖFFNEN',
    terminal: 'RUN',
    cinema: 'FILM STARTEN',
  };
  const themes = new Set(themeNames.keys());
  const worldNames = worlds.map(world => world.querySelector('.world-brand strong')?.textContent.replace(/\s+/g, ' ').trim() || world.dataset.world);
  let activeIndex = 0;
  let swipeStart = null;
  let ignoreWorldClickUntil = 0;

  function showHelp(theme, onlyIfNew = false) {
    if (!helpDialog) return;
    const key = `0815-launcher-help-${theme}`;
    if (onlyIfNew) {
      try { if (localStorage.getItem(key) === 'seen') return; } catch {}
    }
    const [kicker, copy] = helpText[theme] || helpText.atlas;
    if (helpKicker) helpKicker.textContent = kicker;
    if (helpCopy) helpCopy.textContent = copy;
    if (typeof helpDialog.showModal === 'function') {
      if (!helpDialog.open) helpDialog.showModal();
    } else {
      helpDialog.setAttribute('open', '');
    }
  }

  function closeHelp() {
    const theme = document.body.dataset.atlasTheme || 'atlas';
    try { localStorage.setItem(`0815-launcher-help-${theme}`, 'seen'); } catch {}
    if (typeof helpDialog?.close === 'function' && helpDialog.open) helpDialog.close();
    else helpDialog?.removeAttribute('open');
  }

  function updateWorldSelection(index, animate = true) {
    activeIndex = (index + worlds.length) % worlds.length;
    const selectedWorld = worlds[activeIndex];
    const selectedId = selectedWorld.dataset.world;
    const singleWorldMode = document.body.dataset.atlasTheme !== 'atlas';
    board.dataset.selectedWorld = selectedId;

    worlds.forEach((world, worldIndex) => {
      const active = worldIndex === activeIndex;
      world.classList.toggle('is-active', active);
      world.classList.remove('is-entering');
      world.toggleAttribute('inert', singleWorldMode && !active);
      if (singleWorldMode && !active) world.setAttribute('aria-hidden', 'true');
      else world.removeAttribute('aria-hidden');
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
    if (readoutIndex) readoutIndex.textContent = String(activeIndex + 1).padStart(2, '0');
    if (readoutName) readoutName.textContent = worldNames[activeIndex];
  }

  function applyTheme(theme, persist = true, showOnboarding = true) {
    if (!themes.has(theme)) theme = 'atlas';
    const previousTheme = document.body.dataset.atlasTheme || 'atlas';
    document.body.dataset.atlasTheme = theme;
    if (themeLabel) themeLabel.textContent = themeNames.get(theme);
    if (launchButton) launchButton.firstChild.textContent = `${launchLabels[theme]} `;
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.atlasThemeChoice === theme)));
    updateWorldSelection(activeIndex, previousTheme !== theme);
    if (persist) {
      try { localStorage.setItem('0815-atlas-theme', theme); } catch {}
    }
    if (showOnboarding && previousTheme !== theme) showHelp(theme, true);
  }

  function launchWorld(world = worlds[activeIndex]) {
    if (!world) return;
    worlds.forEach(item => item.classList.remove('is-launching'));
    world.classList.add('is-launching');
    board.classList.add('is-launching');
    window.setTimeout(() => window.location.assign(world.href), reducedMotion.matches ? 0 : 460);
  }

  let savedTheme = 'atlas';
  try { savedTheme = localStorage.getItem('0815-atlas-theme') || savedTheme; } catch {}
  applyTheme(savedTheme, false, false);
  showHelp(savedTheme, true);

  themeButtons.forEach(button => button.addEventListener('click', () => applyTheme(button.dataset.atlasThemeChoice)));
  selectButtons.forEach(button => button.addEventListener('click', () => {
    const index = worlds.findIndex(world => world.dataset.world === button.dataset.worldSelect);
    if (index >= 0) updateWorldSelection(index);
  }));
  document.querySelectorAll('[data-world-step]').forEach(button => {
    button.addEventListener('click', () => updateWorldSelection(activeIndex + Number(button.dataset.worldStep)));
  });
  launchButton?.addEventListener('click', () => launchWorld());
  document.querySelector('[data-open-theme-help]')?.addEventListener('click', () => showHelp(document.body.dataset.atlasTheme || 'atlas'));
  document.querySelector('[data-close-theme-help]')?.addEventListener('click', closeHelp);
  helpDialog?.addEventListener('close', () => {
    const theme = document.body.dataset.atlasTheme || 'atlas';
    try { localStorage.setItem(`0815-launcher-help-${theme}`, 'seen'); } catch {}
  });

  board.addEventListener('pointerdown', event => {
    if (document.body.dataset.atlasTheme === 'atlas' || !event.isPrimary) return;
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
    if (document.body.dataset.atlasTheme === 'terminal' && /^[1-4]$/.test(event.key)) {
      event.preventDefault();
      updateWorldSelection(Number(event.key) - 1);
      return;
    }
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    if (!['arcade', 'terminal', 'cinema'].includes(document.body.dataset.atlasTheme)) return;
    if (!board.contains(event.target) && !document.querySelector('.launcher-controls')?.contains(event.target)) return;
    event.preventDefault();
    const nextIndex = (activeIndex + (event.key === 'ArrowRight' ? 1 : -1) + worlds.length) % worlds.length;
    updateWorldSelection(nextIndex);
    worlds[nextIndex].focus({preventScroll: true});
  });

  worlds.forEach(world => {
    world.addEventListener('pointerenter', () => {
      if (document.body.dataset.atlasTheme === 'atlas') {
        board.dataset.focus = world.dataset.world;
        board.querySelectorAll('.route').forEach(route => route.classList.remove('is-lit'));
        board.querySelector(`.route-${world.dataset.world}`)?.classList.add('is-lit');
      }
    });
    world.addEventListener('focus', () => {
      const index = worlds.indexOf(world);
      if (index >= 0 && document.body.dataset.atlasTheme !== 'atlas') updateWorldSelection(index, false);
      board.dataset.focus = world.dataset.world;
    });
    world.addEventListener('pointerleave', () => {
      if (!world.matches(':focus') && document.body.dataset.atlasTheme === 'atlas') {
        delete board.dataset.focus;
        board.querySelector('.route.is-lit')?.classList.remove('is-lit');
      }
    });
    world.addEventListener('blur', () => {
      if (!board.querySelector('.world-node:focus') && document.body.dataset.atlasTheme === 'atlas') {
        delete board.dataset.focus;
        board.querySelector('.route.is-lit')?.classList.remove('is-lit');
      }
    });
    world.addEventListener('click', event => {
      if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (Date.now() < ignoreWorldClickUntil) return;
      if (document.body.dataset.atlasTheme !== 'atlas') updateWorldSelection(worlds.indexOf(world), false);
      launchWorld(world);
    });
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}), {once: true});
  }
})();
