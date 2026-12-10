// Netzgrenze — an das Spiel gebunden, aber ohne Verlangen nach ihm.
//
// Lektion aus den Vorgängern: Firebase wurde dort über ein CDN-Skript geladen
// und blockierte deshalb bei Ausfall den Login. Hier läuft es im Bündel.
//
// Lektion zwei: Speicherstände und Aushänge sind getrennte Dinge. Ein Aushang
// ist öffentlich, ein Spielstand nicht. Deshalb zwei deutliche Pfade:
//   saves/<uid>/slots/<1..5>   — nur die eigene UID
//   notice/<slot>/<spotId>     — öffentlich lesbar, eng begrenzt (siehe Rules)
import {
  initializeApp, getApps, getAuth, onAuthStateChanged, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut, updateProfile, getDatabase, ref, get, set,
  onValue, onDisconnect, serverTimestamp,
} from './firebase-sdk.mjs';

export const NET_STATUS = Object.freeze({
  idle: 'idle',
  connecting: 'connecting',
  online: 'online',
  offline: 'offline',
  error: 'error',
});

/** Öffentliche Firebase-Web-Konfiguration. Kein Geheimnis — die Rules schützen. */
export class Network {
  constructor(config = null) {
    this.config = config;
    this.app = null;
    this.auth = null;
    this.db = null;
    this.user = null;
    this.status = NET_STATUS.idle;
    this.lastError = null;
    this.listeners = new Set();
    if (config) this.connect(config);
  }

  get configured() {
    return Boolean(this.config?.projectId);
  }

  get online() {
    return this.status === NET_STATUS.online && Boolean(this.user);
  }

  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit(event = {}) {
    for (const listener of this.listeners) {
      try { listener({ status: this.status, user: this.user, error: this.lastError, ...event }); }
      catch { /* Ein kaputter Zuhörer darf die anderen nicht mitnehmen. */ }
    }
  }

  connect(config) {
    this.config = config;
    if (!this.configured) {
      this.status = NET_STATUS.error;
      this.lastError = 'config-fehlt';
      this.emit();
      return { ok: false, error: 'config-fehlt' };
    }
    try {
      this.app = getApps()[0] ?? initializeApp(config);
      this.auth = getAuth(this.app);
      this.db = getDatabase(this.app);
      this.status = NET_STATUS.connecting;
      this.emit();
      onAuthStateChanged(this.auth, user => {
        this.user = user ? { uid: user.uid, email: user.email, name: user.displayName } : null;
        this.status = user ? NET_STATUS.online : NET_STATUS.offline;
        this.emit();
      });
      return { ok: true };
    } catch (error) {
      this.status = NET_STATUS.error;
      this.lastError = error?.code ?? 'init-fehlt';
      this.emit();
      return { ok: false, error: this.lastError };
    }
  }

  async login({ email, password }) {
    if (!this.auth) return { ok: false, error: 'nicht-verbunden' };
    try {
      const result = await signInWithEmailAndPassword(this.auth, String(email).trim(), String(password));
      return { ok: true, uid: result.user.uid };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'login-fehlt' };
    }
  }

  async register({ email, password, name }) {
    if (!this.auth) return { ok: false, error: 'nicht-verbunden' };
    try {
      const result = await createUserWithEmailAndPassword(this.auth, String(email).trim(), String(password));
      if (name) await updateProfile(result.user, { displayName: String(name).slice(0, 24) });
      return { ok: true, uid: result.user.uid };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'register-fehlt' };
    }
  }

  async logout() {
    if (!this.auth) return { ok: true };
    try { await signOut(this.auth); } catch { /* war schon aus */ }
    return { ok: true };
  }

  async saveSlot(slot, payload) {
    if (!this.online) return { ok: false, error: 'offline' };
    if (!Number.isInteger(slot) || slot < 1 || slot > 5) return { ok: false, error: 'slot' };
    try {
      await set(ref(this.db, `saves/${this.user.uid}/slots/${slot}`), {
        ...payload,
        slot,
        updatedAt: serverTimestamp(),
      });
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'save-fehlt' };
    }
  }

  async loadSlot(slot) {
    if (!this.online) return { ok: false, error: 'offline' };
    try {
      const snapshot = await get(ref(this.db, `saves/${this.user.uid}/slots/${slot}`));
      return snapshot.exists() ? { ok: true, data: snapshot.val() } : { ok: true, data: null };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'load-fehlt' };
    }
  }

  async postNotice(notice) {
    if (!this.online) return { ok: false, error: 'offline' };
    const clean = cleanNotice(notice);
    if (!clean) return { ok: false, error: 'ungültig' };
    try {
      await set(ref(this.db, `notice/${clean.slot}/${clean.spotId}`), { ...clean, at: serverTimestamp() });
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'notice-fehlt' };
    }
  }

  /** Aushänge hören. Gibt eine Abmeldefunktion zurück, keine halbe Zusage. */
  listenNotices(slot, callback, onError = () => {}) {
    if (!this.db) return () => {};
    try {
      return onValue(
        ref(this.db, `notice/${slot}`),
        snapshot => {
          const value = snapshot.val() ?? {};
          callback(Object.values(value).filter(isValidNotice));
        },
        error => onError(error?.code ?? 'listen-fehlt'),
      );
    } catch {
      return () => {};
    }
  }

  /**
   * Fehlerbericht ablegen. Bewusst NICHT im eigenen Namen ablegbar: die Rules
   * verlangen, dass `uid` zur angemeldeten Person passt. Eingeloggt landet der
   * Bericht in der Datenbank, ohne Login nur lokal — beides wird ehrlich gemeldet.
   */
  async postBug(report) {
    if (!this.online) return { ok: false, error: 'offline' };
    const did = String(report?.did ?? '').trim();
    const happened = String(report?.happened ?? '').trim();
    if (did.length < 4 || happened.length < 4 || did.length > 400 || happened.length > 400) {
      return { ok: false, error: 'unvollständig' };
    }
    const severity = ['stoerend', 'blockierend', 'datenverlust'].includes(report?.severity)
      ? report.severity : 'stoerend';
    try {
      const node = ref(this.db, `bugs/${this.user.uid}-${Date.now()}`);
      await set(node, {
        uid: this.user.uid,
        did,
        happened,
        severity,
        version: String(report?.version ?? '').slice(0, 12),
        diagnostics: String(report?.diagnostics ?? '').slice(0, 6000),
        at: serverTimestamp(),
      });
      return { ok: true, wo: 'datenbank' };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'bug-fehlt' };
    }
  }

  async presence(active, slot) {
    if (!this.online) return { ok: false, error: 'offline' };
    const node = ref(this.db, `presence/${slot}/${this.user.uid}`);
    try {
      if (active) {
        await set(node, { name: (this.user.name ?? 'Flicker').slice(0, 24), at: serverTimestamp() });
        await onDisconnect(node).remove();
      } else {
        await set(node, null);
      }
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error?.code ?? 'presence-fehlt' };
    }
  }
}

/**
 * Aushang säubern — dieselbe Liste wie in den Rules.
 * Kein Freitext, kein Zeilenumbruch, keine E-Mail, keine Uhrzeit.
 */
export const NOTICE_SPOTS = Object.freeze(['brunnen', 'schule', 'wasserwerk', 'dach', 'tor']);
export const NOTICE_KINDS = Object.freeze(['provisorium', 'instandsetzung', 'instandbesetzung']);

export function cleanNotice(input) {
  if (!input || typeof input !== 'object') return null;
  const spotId = String(input.spotId ?? '');
  const kind = String(input.kind ?? '');
  if (!NOTICE_SPOTS.includes(spotId) || !NOTICE_KINDS.includes(kind)) return null;
  const slot = Number(input.slot);
  if (!Number.isInteger(slot) || slot < 1 || slot > 5) return null;
  const raw = String(input.name ?? '').trim();
  if (!/^[\p{L}\p{N} .'_-]{2,24}$/u.test(raw)) return null; // Buchstaben, Zahlen, Weniges
  if (raw.includes('@')) return null;                      // keine Adressen
  return { spotId, kind, slot, name: raw };
}

export function isValidNotice(value) {
  return Boolean(
    value &&
    NOTICE_SPOTS.includes(value.spotId) &&
    NOTICE_KINDS.includes(value.kind) &&
    Number.isInteger(value.slot) && value.slot >= 1 && value.slot <= 5 &&
    typeof value.name === 'string' && value.name.length >= 2 && value.name.length <= 24 &&
    !value.name.includes('@'),
  );
}
