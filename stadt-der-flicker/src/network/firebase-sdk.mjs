// Firebase kommt als npm-Paket ins Bundle — nie als CDN-Skript.
// Grund: CORS- und CDN-Ausfälle dürfen den Login nicht blockieren, und die
// Content-Security-Policy bleibt ohne fremde Hosts lesbar.
//
// Der eigentliche Zugriff liegt in network.mjs. Diese Datei ist nur die
// Grenze: hier kommt die Bibliothek rein, hier wird sie geprüft.
export { initializeApp, getApps, deleteApp } from 'firebase/app';
export {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
export {
  getDatabase,
  ref,
  get,
  set,
  update,
  push,
  remove,
  onValue,
  off,
  onDisconnect,
  serverTimestamp,
  query,
  limitToLast,
} from 'firebase/database';
