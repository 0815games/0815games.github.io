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
    prefetchSelectedWorld(selectedWorld);
  }

  const prefetchedHrefs = new Set();
  function prefetchSelectedWorld(world) {
    if (!world || !world.href || typeof document === 'undefined' || !document.head) return;
    if (typeof navigator !== 'undefined') {
      if (navigator.onLine === false) return;
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn && conn.saveData) return;
    }
    if (prefetchedHrefs.has(world.href)) return;
    prefetchedHrefs.add(world.href);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = world.href;
    document.head.appendChild(link);
  }

  function resetLaunchState() {
    board.classList.remove('is-launching');
    worlds.forEach(world => world.classList.remove('is-launching'));
  }

  function syncOnlineStatus() {
    const statusEl = document.querySelector('.atlas-status');
    if (!statusEl) return;
    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    statusEl.innerHTML = isOffline
      ? '<i aria-hidden="true"></i> OFFLINE-MODUS · LOKAL SPIELBAR'
      : '<i aria-hidden="true"></i> ALL SYSTEMS ONLINE';
    statusEl.classList.toggle('is-offline', isOffline);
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

  function formatSaveText(label) {
    return String(label || '').trim().slice(0, 26).toUpperCase();
  }

  function readSavePreview(worldId) {
    try {
      if (typeof localStorage === 'undefined') return null;
      if (worldId === 'pipboy') {
        const raw = localStorage.getItem('pipboy_save');
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || typeof data !== 'object') return null;
        const lvl = Number.isFinite(Number(data.lvl)) ? `LVL ${Number(data.lvl)}` : null;
        const name = data.name ? formatSaveText(data.name) : null;
        return [lvl, name].filter(Boolean).join(' · ') || 'SPIELSTAND AKTIV';
      }
      if (worldId === 'towns') {
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (!k || !k.startsWith('ttt.save.v1.')) continue;
          const raw = localStorage.getItem(k);
          if (!raw) continue;
          const data = JSON.parse(raw);
          const town = data && (data.townName || data.cityName || data.name);
          return town ? `STADT: ${formatSaveText(town)}` : 'STADT GESPEICHERT';
        }
        return null;
      }
      if (worldId === 'iron') {
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && (k === 'ironpath:avatar' || k.startsWith('ironpath:training:v2:'))) {
            return 'KOMMANDO BEREIT';
          }
        }
        return null;
      }
      if (worldId === 'crypt') {
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith('schattengruft')) return 'CHRONIK AKTIV';
        }
        return null;
      }
      if (worldId === 'steel') {
        const raw = localStorage.getItem('stein-stahl.save.v1');
        if (!raw) return null;
        const data = JSON.parse(raw);
        const day = data && Number.isFinite(Number(data.day || data.wave)) ? `TAG ${Number(data.day || data.wave)}` : null;
        return day ? `SIEDLUNG · ${day}` : 'SIEDLUNG GESPEICHERT';
      }
    } catch {}
    return null;
  }

  function applyWorldSaveMeta() {
    worlds.forEach(world => {
      const metaEl = world.querySelector('.world-meta');
      if (!metaEl) return;
      if (!metaEl.dataset.baseMeta) metaEl.dataset.baseMeta = metaEl.textContent.trim();
      const preview = readSavePreview(world.dataset.world);
      if (preview) {
        metaEl.textContent = `${metaEl.dataset.baseMeta.split('·')[0].trim()} · ${preview}`;
      }
    });
  }

  function syncLivePipboyVersion() {
    if (typeof fetch !== 'function') return;
    fetch('./PipBoy3000/Version', {cache: 'no-cache'})
      .then(res => (res && res.ok ? res.text() : null))
      .then(ver => {
        const clean = String(ver || '').trim();
        if (!/^\d+\.\d{2}(?:\.\d+)?$/.test(clean)) return;
        const pipMeta = board.querySelector('.world-pipboy .world-meta');
        if (!pipMeta) return;
        const nextText = pipMeta.textContent.replace(/V\d+\.\d{2}(?:\.\d+)?/, `V${clean}`);
        pipMeta.textContent = nextText;
        if (pipMeta.dataset.baseMeta) {
          pipMeta.dataset.baseMeta = pipMeta.dataset.baseMeta.replace(/V\d+\.\d{2}(?:\.\d+)?/, `V${clean}`);
        }
      })
      .catch(() => {});
  }

  updateWorldSelection(activeIndex, false);
  applyWorldSaveMeta();
  syncLivePipboyVersion();
  syncOnlineStatus();
  showHelp(true);

  window.addEventListener('pageshow', resetLaunchState);
  window.addEventListener('online', syncOnlineStatus);
  window.addEventListener('offline', syncOnlineStatus);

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
