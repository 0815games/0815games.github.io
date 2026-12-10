// Einstieg für den Build. Die Reihenfolge MUSS entries.mjs (ORDER) entsprechen.
// build.mjs vergleicht diese Liste Zeile für Zeile mit jedem Import hier.
import '../src/data/data.mjs';
import '../src/game/city.mjs';
import '../src/game/workshop.mjs';
import '../src/game/state.mjs';
import '../src/network/firebase-sdk.mjs';
import '../src/network/network.mjs';
import '../src/network/sync.mjs';
import '../src/multiplayer/workshop-shared.mjs';
import '../src/ui/dom.mjs';
import '../src/ui/dialog.mjs';
import '../src/ui/boot.mjs';
import '../src/ui/views.mjs';
import '../src/ui/styles-owned.mjs';
import '../src/ui/app.mjs';
