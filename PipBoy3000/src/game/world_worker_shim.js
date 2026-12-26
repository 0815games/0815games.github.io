// Worker-Umgebungs-Shim: stellt `window` im Dedicated WebWorker bereit,
// damit `game_world_gen.js` ohne DOM unverändert im Worker-Thread läuft.
if (typeof window === 'undefined' && typeof self !== 'undefined') {
    self.window = self;
}
