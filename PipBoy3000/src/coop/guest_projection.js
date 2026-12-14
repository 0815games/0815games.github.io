// Nur Infrastruktur: Der Gastmodus ist noch nicht aktiviert. Der zentrale
// Cloud-Speicherpfad verwendet dieselbe konservative Projektion wie das Labor.
import {captureHome, mergeGuestProgress} from '../multiplayer/guest-save.mjs';
window.CoopGuestProjection = Object.freeze({captureHome, mergeGuestProgress});
