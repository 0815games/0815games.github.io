'use strict';

(() => {
  const grid = document.getElementById('game-grid');
  if (!grid) return;

  const cards = [...grid.querySelectorAll('[data-game-card]')];
  const choices = [...document.querySelectorAll('[data-game-select]')];
  const counter = document.getElementById('switch-count');
  const mobile = matchMedia('(max-width: 640px), (orientation: landscape) and (max-height: 900px) and (pointer: coarse)');
  const motionClasses = ['slide-out-up', 'slide-out-down', 'slide-in-from-top', 'slide-in-from-bottom'];
  let active = null;
  let transitionTimer = null;
  let transitioning = false;
  let pendingSelection = null;
  let pendingFocusGame = false;
  let touchStart = null;

  function updateControls() {
    choices.forEach((button, index) => button.setAttribute('aria-pressed', String(index === active)));
    counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  }

  function settleTransition() {
    if (transitionTimer !== null) clearTimeout(transitionTimer);
    transitionTimer = null;
    transitioning = false;
    cards.forEach((card, index) => {
      card.classList.remove(...motionClasses);
      card.classList.toggle('is-selected', index === active);
    });

    const queued = pendingSelection;
    const focusQueued = pendingFocusGame;
    pendingSelection = null;
    pendingFocusGame = false;
    if (queued !== null && queued !== active) select(queued, focusQueued);
    else if (focusQueued) cards[active].querySelector('.card-link').focus({preventScroll: true});
  }

  function select(index, focusGame = false) {
    const next = (index + cards.length) % cards.length;
    if (transitioning) {
      pendingSelection = next;
      pendingFocusGame ||= focusGame;
      return;
    }

    if (active === null) {
      active = next;
      cards.forEach((card, i) => card.classList.toggle('is-selected', i === active));
      updateControls();
    } else if (next !== active) {
      const previous = active;
      const forwardSteps = (next - previous + cards.length) % cards.length;
      const backwardSteps = (previous - next + cards.length) % cards.length;
      const direction = forwardSteps <= backwardSteps ? 1 : -1;

      if (mobile.matches) {
        const outgoing = cards[previous];
        const incoming = cards[next];
        transitioning = true;
        outgoing.classList.add(direction > 0 ? 'slide-out-up' : 'slide-out-down');
        incoming.classList.add('is-selected', direction > 0 ? 'slide-in-from-bottom' : 'slide-in-from-top');
        active = next;
        transitionTimer = setTimeout(settleTransition, 1000);
      } else {
        active = next;
        cards.forEach((card, i) => card.classList.toggle('is-selected', i === active));
      }
      updateControls();
    }

    if (focusGame) cards[active].querySelector('.card-link').focus({preventScroll: true});
  }

  function launchSelected() {
    cards[active].querySelector('.card-link').click();
  }

  grid.dataset.mobileReady = 'true';
  grid.addEventListener('animationend', event => {
    if (event.target.matches('[data-game-card]') && event.animationName.startsWith('mobile-slide-in-')) settleTransition();
  });
  choices.forEach((button, index) => button.addEventListener('click', () => select(index)));
  document.getElementById('previous-game').addEventListener('click', () => select(active - 1));
  document.getElementById('next-game').addEventListener('click', () => select(active + 1));

  grid.addEventListener('touchstart', event => {
    const touch = event.touches[0];
    touchStart = {x: touch.clientX, y: touch.clientY};
  }, {passive: true});
  grid.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (mobile.matches && Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.3) select(active + (dy < 0 ? 1 : -1));
  }, {passive: true});
  grid.addEventListener('touchcancel', () => { touchStart = null; }, {passive: true});

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target.closest('input,textarea,select,[contenteditable="true"]')) return;

    const key = event.key.toLowerCase();
    const previous = ['arrowleft', 'arrowup', 'a', 'w'].includes(key);
    const next = ['arrowright', 'arrowdown', 'd', 's'].includes(key);
    if (previous || next) {
      event.preventDefault();
      select(active + (next ? 1 : -1), true);
      return;
    }

    if (event.key === 'Enter' && !target.closest('a,button')) {
      event.preventDefault();
      launchSelected();
      return;
    }

    if ((event.code === 'Space' || event.key === ' ') && !target.closest('button')) {
      event.preventDefault();
      if (target.closest('a')) target.closest('a').click();
      else launchSelected();
    }
  });

  select(0);

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }, {once: true});
  }
})();
