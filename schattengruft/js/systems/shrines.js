import { state } from '../core/state.js';
import { WorldMap } from '../world/map.js';
import { Renderer } from '../world/render.js';

const KINDS = [
  { id: 'heal', title: '💧 Heilbrunnen', desc: 'Stellt 40 % deiner TP und MP wieder her.', action: 'Trinken' },
  { id: 'fury', title: '🔥 Blutaltar', desc: 'Opfert 15 % deiner aktuellen TP für +2 Angriff im Run.', action: 'Opfern' },
  { id: 'gold', title: '🪙 Schatzsegen', desc: 'Gewährt dir einen alten Goldsegen (+30 Run-Gold).', action: 'Segen nehmen' }
];

const origGen = WorldMap.prototype.generate;
WorldMap.prototype.generate = function (...args) {
  const res = origGen.apply(this, args);
  const w = state.world;
  if (w && Array.isArray(w.tiles) && Math.random() < 0.7) {
    const spots = [];
    for (let y = 1; y < w.tiles.length - 1; y++) {
      for (let x = 1; x < (w.tiles[y]?.length || 0) - 1; x++) {
        if (w.tiles[y][x] === 0 && (x !== state.player.x || y !== state.player.y) &&
            !(w.chests || []).some(c => c.x === x && c.y === y) &&
            !(w.monsters || []).some(m => m.x === x && m.y === y)) {
          spots.push({ x, y });
        }
      }
    }
    if (spots.length) {
      const spot = spots[Math.floor(Math.random() * spots.length)];
      const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
      w.shrine = { x: spot.x, y: spot.y, kind: kind.id, used: false };
    } else {
      delete w.shrine;
    }
  } else if (w) {
    delete w.shrine;
  }
  return res;
};

let dialog = null;

function ensureDialog() {
  if (dialog || typeof document === 'undefined') return dialog;
  dialog = document.createElement('dialog');
  dialog.id = 'shrine-dialog';
  dialog.style.cssText = 'width:min(420px,calc(100vw - 32px));background:#111420;color:#fff;border:2px solid #c99c42;border-radius:16px;padding:20px;text-align:center';
  dialog.innerHTML = '<h2 style="margin:0 0 8px;color:#ffd54f"></h2><p style="margin:0 0 16px;color:#d6d9e0;line-height:1.45"></p><div style="display:flex;gap:10px;justify-content:center"><button type="button" data-use style="min-height:44px;padding:8px 16px;border-radius:10px;border:1px solid #c99c42;background:#24293c;color:#ffd54f;font:inherit;cursor:pointer"></button><button type="button" data-skip style="min-height:44px;padding:8px 16px;border-radius:10px;border:1px solid #4a5268;background:#181b28;color:#ccc;font:inherit;cursor:pointer">Weitergehen</button></div>';
  document.body.append(dialog);
  dialog.querySelector('[data-skip]').onclick = () => dialog.close();
  return dialog;
}

function openShrine(shrine) {
  const d = ensureDialog();
  if (!d || d.open) return;
  const info = KINDS.find(k => k.id === shrine.kind) || KINDS[0];
  d.querySelector('h2').textContent = info.title;
  d.querySelector('p').textContent = info.desc;
  const btn = d.querySelector('[data-use]');
  btn.textContent = info.action;
  btn.onclick = () => {
    shrine.used = true;
    const p = state.player;
    if (shrine.kind === 'heal') {
      const hp = Math.max(1, Math.floor(p.maxHp * 0.4));
      const mp = Math.max(1, Math.floor(p.maxMp * 0.4));
      p.hp = Math.min(p.maxHp, p.hp + hp);
      p.mp = Math.min(p.maxMp, p.mp + mp);
    } else if (shrine.kind === 'fury') {
      const cost = Math.max(1, Math.floor(p.hp * 0.15));
      p.hp = Math.max(1, p.hp - cost);
      p.atk += 2;
    } else {
      p.gold = (p.gold || 0) + 30;
    }
    window.__rpg?.hud?.();
    d.close();
  };
  d.showModal();
}

function hookRpg() {
  const api = window.__rpg;
  if (!api || api.__shrineHooked) return;
  api.__shrineHooked = true;
  const origMove = api.move;
  if (typeof origMove === 'function') {
    api.move = (...args) => {
      const res = origMove.apply(api, args);
      const s = state.world?.shrine;
      if (s && !s.used && !state.inCombat && state.player.x === s.x && state.player.y === s.y) {
        openShrine(s);
      }
      return res;
    };
  }
}

if (typeof document !== 'undefined') {
  setTimeout(hookRpg, 0);
}

const origDraw = Renderer.prototype.draw;
Renderer.prototype.draw = function (...args) {
  const res = origDraw.apply(this, args);
  const s = state.world?.shrine;
  if (s && !s.used && this.ctx && this.tile) {
    const c = this.ctx, t = this.tile;
    const cx = s.x * t + t / 2, cy = s.y * t + t / 2;
    const color = s.kind === 'heal' ? '#4fc3f7' : s.kind === 'fury' ? '#ff7043' : '#ffd54f';
    c.save();
    c.globalAlpha = 0.75 + Math.sin(Date.now() * 0.005) * 0.2;
    c.strokeStyle = color;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(cx, cy, t * 0.34, 0, Math.PI * 2);
    c.stroke();
    c.font = `${Math.floor(t * 0.52)}px system-ui`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(s.kind === 'heal' ? '💧' : s.kind === 'fury' ? '🔥' : '🪙', cx, cy + 1);
    c.restore();
  }
  return res;
};
