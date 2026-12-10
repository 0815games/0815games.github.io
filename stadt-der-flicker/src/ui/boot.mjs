// Boot-Sequenz, Crash-Schutz, Diagnose.
//
// Zwei Versprechen:
//   1. Der Login erscheint IMMER — auch wenn das Netz hängt. Deshalb wartet der
//      Boot nur auf das eigene Bündel, nie auf Firestore oder eine Version.
//   2. Ein Absturz erklärt sich. Kein weißer Bildschirm, kein stilles Sterben.

const RING_SIZE = 50;
const ring = [];
const clicks = [];

export function note(...parts) {
  const line = parts
    .map(part => (typeof part === 'string' ? part : safeString(part)))
    .join(' ');
  ring.push(`${new Date().toISOString().slice(11, 19)} ${line}`);
  if (ring.length > RING_SIZE) ring.shift();
}

function safeString(value) {
  try { return JSON.stringify(value); } catch { return String(value); }
}

export function noteClick(label) {
  clicks.push(label);
  if (clicks.length > 8) clicks.shift();
  note('klick:', label);
}

/** Diagnose für den Bug-Reporter und das Crash-Overlay. Keine personenbezogenen Daten. */
export function diagnostics() {
  const ua = navigator.userAgent;
  return [
    `version: ${globalThis.__FLICKER_VERSION__ ?? 'unbekannt'}`,
    `zeit: ${new Date().toISOString()}`,
    `ansicht: ${window.innerWidth}x${window.innerHeight} @${window.devicePixelRatio ?? 1}`,
    `sprache: ${navigator.language}`,
    `netz: ${navigator.onLine ? 'online' : 'offline'} (${navigator.connection?.effectiveType ?? 'unbekannt'})`,
    `bewegung: ${matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduziert' : 'normal'}`,
    `plattform: ${ua.replace(/\s+/g, ' ').slice(0, 140)}`,
    `letzte klicks: ${clicks.join(' → ') || '-'}`,
    '',
    'Konsolenauszug (letzte 50 Zeilen):',
    ...ring.slice(-50),
  ].join('\n');
}

export class CrashGuard {
  constructor({ onCrash } = {}) {
    this.onCrash = onCrash;
    this.installed = false;
  }

  install() {
    if (this.installed) return;
    this.installed = true;

    for (const level of ['log', 'warn', 'error']) {
      const original = console[level].bind(console);
      console[level] = (...args) => {
        note(level, ...args);
        original(...args);
      };
    }

    document.addEventListener('click', event => {
      const target = event.target.closest?.('[data-action], button, a, [role="button"]');
      if (!target) return;
      const label = target.dataset?.action ?? target.id ?? target.getAttribute('aria-label') ?? target.tagName;
      noteClick(String(label).slice(0, 40));
    }, true);

    window.addEventListener('error', event => {
      // Netzwerkfehler bei Fremdressourcen sind kein Absturz.
      if (event.target && event.target !== window && event.target.tagName) return;
      this.report(event.error ?? new Error(event.message), 'error');
    });

    window.addEventListener('unhandledrejection', event => {
      this.report(event.reason ?? new Error('unhandled rejection'), 'rejection');
    });
  }

  report(error, kind = 'error') {
    note(kind, error?.message ?? error);
    try { this.onCrash?.(error); } catch { /* Ein Fehler im Fehlerpfad darf nichts weiter kaputtmachen. */ }
  }
}

/** Boot mit hartem Notausstieg. Gibt ein Promise, das immer erfüllt wird. */
export function runBoot({ lines = ['Kitt anrühren'], duration = 1500, onLine = () => {}, onTick = () => {} } = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  const total = reduced ? 0 : duration;

  return new Promise(resolve => {
    let index = 0;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      onTick(1);
      resolve({ skipped: false });
    };

    const step = () => {
      index = Math.min(index + 1, lines.length);
      onLine(lines[Math.min(index - 1, lines.length - 1)]);
      onTick(reduced ? 1 : Math.min(1, (performance.now() - start) / Math.max(1, total)));
      if (index >= lines.length) finish();
    };

    const timer = setInterval(step, reduced ? 1 : Math.max(120, total / Math.max(1, lines.length)));
    step();

    // Harte Grenze: 15 Sekunden. Dann geht es weiter, egal was.
    setTimeout(finish, 15000);

    document.getElementById('boot-skip')?.addEventListener('click', function skip() {
      note('boot übersprungen');
      finish();
    }, { once: true });
  });
}
