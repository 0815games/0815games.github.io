// 3D-Vollständigkeit: Jede Dungeon-Theme bekommt eine eigenständige,
// thementypische Umgebung (mehrere Meshes), statt nur einem Dekor-Objekt.
//
// Dieser Test prüft als Quelltext-Assertion, dass createThemeDetails() für alle
// 5 Themes eine reichere Cluster-Umgebung aufbaut und das Flackern animiert.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const source = await readFile(
  new URL('../js/world/world3d-atmosphere.js', import.meta.url), 'utf8'
);

/* ---------- 1. buildTheme() existiert und wird im Pool-Loop aufgerufen ---------- */

assert.ok(
  /function\s+buildTheme\s*\(\s*key\s*,\s*g\s*\)\s*\{/.test(source),
  'createThemeDetails() definiert keine buildTheme(key,g)-Funktion für die ' +
    'thementypische Umgebung.'
);

assert.ok(
  /buildTheme\(key,views\[key\]\)/.test(source),
  'Der Pool-Loop ruft buildTheme(key,views[key]) nicht auf.'
);

/* ---------- 2. Jedes Theme hat eine reichere Umgebung (>=4 Meshes) ---------- */

function themeMeshCount(theme){
  const re=new RegExp(
    "(?:else\\s+)?if\\(key==='" + theme + "'\\)\\{([\\s\\S]*?)\\}\\s*(?:else if|$)"
  );
  const m=source.match(re);
  if(!m)return 0;
  return (m[1].match(/mesh\(/g)||[]).length;
}

for(const theme of[
 'katakomben','pilzwald','frostgruft','feuerschrein','schattenarena'
]){
  const count=themeMeshCount(theme);
  assert.ok(
    count>=4,
    `Theme "${theme}" hat nur ${count} Meshes – die Umgebung ist nicht thementypisch und vollständig genug.`
  );
}

/* ---------- 3. Flacker-Animation für emissives Dekor ---------- */

assert.ok(
  /const\s+flickers=\[hot,ember,spore,rune\]/.test(source),
  'Die Flacker-Material-Liste fehlt.'
);
assert.ok(
  /for\(const\s+m\s+of\s+flickers\)\s*m\.emissiveIntensity=flicker/.test(source),
  'update() animiert das Flackern der emissiven Dekore nicht.'
);

/* ---------- 4. Neue Material-Palette für die Umgebung ---------- */

for(const mat of['bone','stone','obsidian','spore','ember','frost']){
  assert.ok(
    new RegExp('const\\s+' + mat + '\\s*=\\s*material\\(').test(source),
    `Material "${mat}" fehlt in der Dekor-Palette.`
  );
}

console.log(
  'BESTANDEN: Alle 5 Dungeon-Themes haben eine vollständige, thementypische ' +
  '3D-Umgebung mit Flacker-Animation. Kein WebGL-/Browsertest.'
);
