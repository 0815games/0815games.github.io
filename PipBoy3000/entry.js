// Einstiegspunkt des Bündels.
//
// Die Reihenfolge ist bedeutungstragend: jede Datei erweitert oder überschreibt
// die Objekte der vorherigen. Deshalb sind es hier bewusst *nur* Seiteneffekt-
// Importe und keine benannten Exporte. Der Prüfstand in build.mjs erzwingt,
// dass diese Liste mit ORDER in entries.mjs übereinstimmt.
import './src/data/data_core.js';
import './src/data/data_items.js';
import './src/data/data_item_icons.js';
import './src/data/data_recipes.js';
import './src/data/data_monsters.js';
import './src/data/data_minigames.js';
import './src/coop/guest_projection.js';
import './src/coop/coop_guards.js';
import './src/firebase-sdk.js';
import './src/network.js';
import './src/social.js';
import './src/coop/coop_session.js';
import './src/ui/ui_core.js';
import './src/ui/ui_bug_report.js';
import './src/ui/ui_coop_combat.js';
import './src/ui/ui_coop_sector.js';
import './src/ui/ui_item_symbol.js';
import './src/game/game_core.js';
import './src/game/game_terrain.js';
import './src/game/game_map.js';
import './src/game/game_town_hub.js';
import './src/game/world_air.js';
import './src/game/game_render.js';
import './src/game/world3d_bridge.js';
import './src/game/game_radar.js';
import './src/game/game_world_gen.js';
import './src/game/game_inv_logic.js';
import './src/game/game_world_logic.js';
import './src/game/game_char_logic.js';
import './src/game/game_combat.js';
import './src/ui/ui_input.js';
import './src/ui/ui_view_inv.js';
import './src/ui/ui_view_world.js';
import './src/ui/ui_view_town.js';
import './src/ui/ui_view_journal.js';
import './src/wiki/wiki_registry.js';
import './src/wiki/wiki_manual.js';
import './src/wiki/wiki_render.js';
import './src/ui/ui_view_camp.js';
import './src/ui/ui_friends.js';
import './src/ui/ui_render_core.js';
import './src/ui/ui_render_views.js';
import './src/ui/ui_view_combat.js';
import './src/ui/ui_render_minigames.js';
import './src/ui/ui_render_overlays.js';
import './src/ui/ui_overlay_scenes.js';
import './src/ui/ui_desktop_dock.js';
import './src/ui/ui_settings.js';
import './src/ui/ui_patch_notes.js';
import './src/ui/ui_update.js';
import './src/ui/ui_afk.js';
import './src/ui/ui_tutorial.js';
import './src/ui/ui_coop_tutorial.js';
import './src/ui/ui_navigation.js';
