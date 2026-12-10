// Sync: lokal ist die Wahrheit, das Netz ist die Kopie.
//
// Reihenfolge bei jedem Speichern:
//   1. lokal schreiben (synchron, kann nicht scheitern außer bei vollem Speicher)
//   2. Netz versuchen
//   3. Ergebnis melden: `saved`, `local-only`, `offline`
//
// Es gibt keinen Zustand, in dem eine Aktion verloren geht, weil das Netz weg
// war — und keinen, in dem das Spiel behauptet, es sei gespeichert.
export class Sync {
  constructor({ network = null, online = () => navigator.onLine } = {}) {
    this.network = network;
    this.online = online;
    this.pending = [];
    this.lastResult = null;
    this.windowListeners = [];
  }

  attach(target = globalThis) {
    if (!target?.addEventListener) return () => {};
    const wentOnline = () => this.flush();
    target.addEventListener('online', wentOnline);
    target.addEventListener('offline', () => {
      this.lastResult = 'offline';
    });
    this.windowListeners.push(['online', wentOnline]);
    return () => {
      for (const [type, handler] of this.windowListeners) target.removeEventListener(type, handler);
      this.windowListeners = [];
    };
  }

  /** Eine Änderung, die ins Netz soll. Nie blockierend. */
  queue(entry) {
    if (!entry) return { ok: false, error: 'leer' };
    this.pending.push({ ...entry, queuedAt: Date.now() });
    if (this.network?.online) this.flush();
    return { ok: true, pending: this.pending.length };
  }

  async flush() {
    if (!this.network?.online || this.pending.length === 0) {
      this.lastResult = this.network?.online ? 'saved' : 'local-only';
      return { ok: false, result: this.lastResult, pending: this.pending.length };
    }
    const batch = [...this.pending];
    this.pending = [];
    try {
      for (const entry of batch) {
        if (entry.type === 'save') {
          const result = await this.network.saveSlot(entry.slot, entry.payload);
          if (!result.ok) throw new Error(result.error);
        } else if (entry.type === 'notice') {
          const result = await this.network.postNotice(entry.notice);
          if (!result.ok) throw new Error(result.error);
        }
      }
      this.lastResult = 'saved';
      return { ok: true, result: 'saved', synced: batch.length };
    } catch (error) {
      // Reihenfolge erhalten: der Rest kommt zurück, nichts wird verschluckt.
      this.pending = [...batch.slice(batch.indexOf(batch.find(b => !b.done) ?? batch[0])), ...this.pending];
      this.lastResult = 'local-only';
      return { ok: false, result: 'local-only', error: error?.message ?? 'sync-fehlt' };
    }
  }

  describe() {
    const pending = this.pending.length;
    if (!this.network?.configured) return 'Nur auf diesem Gerät';
    if (!this.network?.online) return pending ? `${pending} warten auf Verbindung` : 'Erst auf diesem Gerät';
    if (pending) return `${pending} werden übertragen`;
    return 'Gespeichert';
  }
}
