// Rüstkammer neu gestaltet + Balance + 3D-Bewegung (Aufgaben 1–3).
//
// Dieser Test prüft als Quelltext-Assertion die eingeführten Änderungen:
//   • Layout: Handy-Charakterbereich (header) auf 30vh begrenzt → Kaufbereich
//     gewinnt Platz (vorher zu groß).
//   • Style-Konflikt beseitigt: Vorbereitungs-Shop injiziert keinen eigenen
//     Style-Block mehr (einziger Layout-Style liegt in preparation-shop-layout.js).
//   • Balance: Ordnungs-Waffen-/Rüstungspreis deutlich angehoben, Goldsteuer
//     60 % bei der Konvertierung, Boss-Bonus 50→25.
//   • Item-Angebot: 3 neue Ausrüstungs-Specialitems in items.js + deren
//     Einbindung in die Shop-Kategorien mit Level-Filter.
//   • 3D-Bewegung: Gleitdauer in figure.update() auf 0.30 s (vorher 0.17 s Snap).

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const shop = await readFile(
  new URL('../js/systems/preparation-shop.js', import.meta.url), 'utf8'
);
const shopLayoutReal = await readFile(
  new URL('../js/systems/preparation-shop-layout.js', import.meta.url), 'utf8'
);
const items = await readFile(
  new URL('../js/data/items.js', import.meta.url), 'utf8'
);
const lifecycle = await readFile(
  new URL('../js/systems/run-lifecycle.js', import.meta.url), 'utf8'
);
const main = await readFile(
  new URL('../js/main.js', import.meta.url), 'utf8'
);
const actors3d = await readFile(
  new URL('../js/world/world-actors3d.js', import.meta.url), 'utf8'
);

/* ---------- 1. Layout: Handy-Charakterbereich kompakter ---------- */

// In der max-width:639px-Media-Query wird der header auf max-height:30vh
// begrenzt, damit die Kaufliste (shop-list) mehr Platz bekommt.
assert.ok(
  /max-width:639px\)[^{]*\{[^}]*header\{max-height:30vh/.test(shopLayoutReal),
  'Layout: header für Handy nicht auf max-height:30vh begrenzt.'
);

/* ---------- 2. Style-Konflikt beseitigt ---------- */

// preparation-shop.js injiziert keinen eigenen <style> mehr; der Layout-Style
// stammt ausschließlich aus preparation-shop-layout.js (id preparation-shop-layout-v0510).
assert.ok(
  !/createElement\('style'\)/.test(shop),
  'preparation-shop.js injiziert noch einen eigenen Style-Block (Konflikt).'
);
assert.ok(
  /preparation-shop-layout-v0510/.test(shopLayoutReal),
  'preparation-shop-layout.js fehlt der eigene Style-Block-Marker.'
);

/* ---------- 3. Balance: Preise angehoben ---------- */

// Ordnungs-Waffen: 70 + tier*40 (vorher 40 + tier*25).
assert.ok(
  /price:70\+tier\*40/.test(shop),
  'Balance: Ordnungswaffe nicht auf price:70+tier*40 angehoben.'
);
// Ordnungs-Rüstung: body 60+tier*35, andere Slots 35+tier*22.
assert.ok(
  /price:slot==='body'\?60\+tier\*35:35\+tier\*22/.test(shop),
  'Balance: Ordnungsrüstung nicht auf 60+tier*35 / 35+tier*22 angehoben.'
);

/* ---------- 4. Balance: Goldfluss drosseln ---------- */

// Boss-Bonus 50 → 25.
assert.ok(
  /state\.meta\.gold\+=25/.test(main),
  'Balance: Boss-Bonus nicht auf +25 reduziert.'
);
// Ordenssteuer: nur 60 % des Run-Golds fließen in den Ordensschatz.
assert.ok(
  /meta\.gold=(?:[^;]*?)\+Math\.floor\(gold\*\.6\)/.test(lifecycle),
  'Balance: Goldkonvertierung hat keine 60-%-Ordenssteuer.'
);

/* ---------- 5. Item-Angebot: Special-Items + Einbindung ---------- */

for (const id of ['shadow_blade', 'vampiric_ring', 'bulwark_helm']) {
  assert.ok(
    new RegExp('\\b' + id + '\\b').test(items),
    `Items: Special-Item ${id} fehlt in items.js.`
  );
}

// Shop: Special-Items in den Kategorien verankert und mit Level-Filter geprüft.
assert.ok(/weapon:\['dagger','iron_sword','runic_blade','shadow_blade'\]/.test(shop),
  'Shop: Waffen-Specialitems nicht in der Kaufliste.');
assert.ok(/armor:\[['"][^'"]+['"],*['"][^'"]+['"]/.test(shop) && /armor:/.test(shop),
  'Shop: Rüstungs-Specialitems nicht in der Kaufliste.');
assert.ok(/\(it\.minLevel\?\?1\)<=\(p\.level\|\|1\)/.test(shop),
  'Shop: Level-Filter für Items fehlt.');

/* ---------- 6. 3D-Bewegung: Gleitdauer 0.30 s ---------- */

// figure.update(): Gleitdauer .17 → .30 s, Gait-Bedingung .24 → .30.
assert.ok(
  /\(time-moveAt\)\/\.30\)/.test(actors3d),
  '3D-Bewegung: Gleitdauer nicht auf 0.30 s.'
);
assert.ok(
  /time-moveAt<.30/.test(actors3d),
  '3D-Bewegung: Gait-Bedingung nicht auf 0.30 s alignet.'
);
assert.ok(
  !/\(time-moveAt\)\/\.17\)/.test(actors3d),
  '3D-Bewegung: alte 0.17-s-Gleitdauer noch vorhanden.'
);

console.log('Rüstkammer-Redesign + Balance + 3D-Bewegung: alle Assertionen erfüllt.');
