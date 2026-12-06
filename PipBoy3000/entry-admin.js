// Einstiegspunkt der Verwaltungsseite (admin.html).
// admin.js liest GameData.items, perks, monsters sowie WorldGen für exakte
// Seed-Teleport-Koordinaten; network.js stellt die Firebase-Verbindung her.
import './src/data/data_core.js';
import './src/data/data_items.js';
import './src/data/data_monsters.js';
import './src/game/game_world_gen.js';
import './src/game/game_inv_logic.js';
import './src/firebase-sdk.js';
import './src/network.js';
import './src/admin.js';
