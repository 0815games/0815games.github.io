// Gitter-Pathfinding: A* über 8 Richtungen mit Sichtlinien-Glättung.
// Grundeinheiten laufen frei, Gebäude blocken Zellen. Für den Feindpfad wird
// zusätzlich alles außer Wasser, Fels und Gebäude als passierbar gewertet.

const DIRS = [
  [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
  [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2],
];

class MinHeap {
  constructor() { this.items = []; }
  get size() { return this.items.length; }
  push(item) {
    const items = this.items;
    items.push(item);
    let i = items.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (items[p].f <= items[i].f) break;
      [items[p], items[i]] = [items[i], items[p]];
      i = p;
    }
  }
  pop() {
    const items = this.items;
    const top = items[0];
    const last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1, r = l + 1;
        let best = i;
        if (l < items.length && items[l].f < items[best].f) best = l;
        if (r < items.length && items[r].f < items[best].f) best = r;
        if (best === i) break;
        [items[best], items[i]] = [items[i], items[best]];
        i = best;
      }
    }
    return top;
  }
}

export class PathGrid {
  constructor(map, size) {
    this.map = map;
    this.size = size;
    this.blocked = new Uint8Array(size * size);   // Gebäude
    this.reserved = new Uint8Array(size * size);  // weiche Blockaden (Bauplätze)
  }

  idx(x, y) { return y * this.size + x; }
  inBounds(x, y) { return x >= 0 && y >= 0 && x < this.size && y < this.size; }

  setBlocked(x, y, value) {
    if (this.inBounds(x, y)) this.blocked[this.idx(x, y)] = value ? 1 : 0;
  }

  // Für Dorfbewohner: Gelände + Gebäude blocken.
  openForVillager(x, y) {
    if (!this.inBounds(x, y)) return false;
    if (!this.map.passable(x, y)) return false;
    return !this.blocked[this.idx(x, y)];
  }

  // Für Armeen: Gelände blockt, Gebäude nicht (Anstürmen erlaubt).
  openForArmy(x, y) {
    if (!this.inBounds(x, y)) return false;
    return this.map.passable(x, y);
  }

  findPath(sx, sy, tx, ty, opts = {}) {
    const size = this.size;
    const openFn = opts.openFn || ((x, y) => this.openForArmy(x, y));
    sx = Math.floor(sx); sy = Math.floor(sy);
    tx = Math.floor(tx); ty = Math.floor(ty);
    if (!this.inBounds(sx, sy) || !this.inBounds(tx, ty)) return null;

    // Start belegt (z. B. Gebäude gerade fertig)? Nächstgelegene freie Zelle nehmen.
    if (!openFn(sx, sy)) {
      let alt = null;
      for (let r = 1; r <= 3 && !alt; r++) {
        for (let dy = -r; dy <= r && !alt; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (openFn(sx + dx, sy + dy)) { alt = [sx + dx, sy + dy]; break; }
          }
        }
      }
      if (!alt) return null;
      [sx, sy] = alt;
    }

    // Ziel belegen? Dann nächstgelegene freie Nachbarzelle nehmen.
    if (!openFn(tx, ty)) {
      let best = null, bestD = Infinity;
      for (let r = 1; r <= 4 && !best; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const nx = tx + dx, ny = ty + dy;
            if (!openFn(nx, ny)) continue;
            const d = dx * dx + dy * dy;
            if (d < bestD) { bestD = d; best = [nx, ny]; }
          }
        }
      }
      if (!best) return null;
      [tx, ty] = best;
    }

    const start = this.idx(sx, sy);
    const goal = this.idx(tx, ty);
    if (start === goal) return [{ x: tx, y: ty }];

    const total = size * size;
    if (!this._came || this._came.length !== total) {
      this._came = new Int32Array(total);
      this._cost = new Float32Array(total);
      this._closed = new Uint8Array(total);
    }
    const came = this._came;
    const cost = this._cost;
    const closed = this._closed;
    came.fill(-1);
    cost.fill(Infinity);
    closed.fill(0);
    const heap = new MinHeap();
    const heuristic = (x, y) => Math.hypot(tx - x, ty - y);
    cost[start] = 0;
    heap.push({ i: start, x: sx, y: sy, f: heuristic(sx, sy) });

    let expansions = 0;
    const limit = opts.limit || 6000;

    while (heap.size) {
      const node = heap.pop();
      if (closed[node.i]) continue;
      if (node.i === goal) return this.reconstruct(came, goal);
      closed[node.i] = 1;
      if (++expansions > limit) break;
      const { x, y } = node;
      for (const [dx, dy, w] of DIRS) {
        const nx = x + dx, ny = y + dy;
        if (!this.inBounds(nx, ny)) continue;
        const ni = this.idx(nx, ny);
        if (closed[ni]) continue;
        if (!openFn(nx, ny)) continue;
        if (dx && dy) {
          // Diagonale nur, wenn beide Nachbarzellen frei sind – sonst könnte
          // eine Einheit zwischen zwei Gebäuden "hindurchschlüpfen".
          if (!openFn(x + dx, y) || !openFn(x, y + dy)) continue;
        }
        const tentative = cost[node.i] + w;
        if (tentative < cost[ni]) {
          cost[ni] = tentative;
          came[ni] = node.i;
          heap.push({ i: ni, x: nx, y: ny, f: tentative + heuristic(nx, ny) });
        }
      }
    }
    // Kein Weg: Zielrichtung als Fallback (Einheiten laufen los und suchen neu).
    if (cost[goal] === Infinity && expansions > limit) return null;
    return null;
  }

  reconstruct(came, goal) {
    const points = [];
    let cur = goal;
    let guard = 0;
    while (cur !== -1 && guard++ < 20000) {
      const x = cur % this.size;
      points.push({ x, y: (cur - x) / this.size });
      cur = came[cur];
    }
    points.reverse();
    if (points.length > 1) points.shift(); // Startzelle weglassen
    return points;
  }
}

// Sichtlinie auf dem Gitter (Bresenham) für das Glätten der Pfade.
export function lineClear(openFn, x0, y0, x1, y1) {
  let dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
  let sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let x = x0, y = y0;
  while (true) {
    if (!openFn(x, y)) return false;
    if (x === x1 && y === y1) return true;
    const e2 = 2 * err;
    if (e2 > -dy) { err -= dy; x += sx; }
    if (e2 < dx) { err += dx; y += sy; }
  }
}
