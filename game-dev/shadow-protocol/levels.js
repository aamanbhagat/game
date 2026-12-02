// Mission maps for Shadow Protocol, drawn as text, and the parser that turns
// them into tiles, doors, lights, pickups, cameras, lasers and guard routes.
//
// Legend
//   #  wall          .  floor        ,  rug/carpet    ' ' outside (void)
//   S  start         X  exit         D  door          R B Y  locked door (red, blue, yellow keycard)
//   Q  door opened by a terminal     r b y  keycards  c  coins     U  uniform (def.uniform)
//   O  objective (on a stand)        o  bonus objective (on a stand)
//   T  terminal (def.terminals, in reading order)     C  camera (def.cameras, in reading order)
//   -  horizontal laser run          |  vertical laser run         l  ceiling light   L  floor lamp
//   H  hiding spot (curtain, plant, crates)          K  cupboard (hide, or stash a body)
//   V  vent grate    v  vent duct (only you fit)     P  pillar or statue   t  table/desk/crate
//   g  glass wall    ~  water        Z  restricted floor (disguises do not work here)
//   0-9, a d e f h i j k m n p q s w x z: floor waypoints for guard routes
import { T } from './sim.js';

const MARK = '0123456789adefhijkmnpqswxz';
export function parseLevel(def) {
  const rows = def.map, H = rows.length, W = Math.max(...rows.map((r) => r.length));
  const tiles = new Uint8Array(W * H), floor = new Uint8Array(W * H), marks = {};
  const items = [], doors = [], terminals = [], cameras = [], lasers = [], lamps = [];
  let start = { x: 1, y: 1 }, ti = 0, ci = 0, ui = 0;
  const td = def.terminals || [], cd = def.cameras || [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = rows[y][x] ?? ' ', i = y * W + x;
    let t = T.FLOOR;
    switch (ch) {
      case '#': t = T.WALL; break;
      case ' ': t = T.VOID; break;
      case ',': t = T.RUG; break;
      case 'S': start = { x, y, hd: def.startHd }; break;
      case 'X': t = T.EXIT; break;
      case 'D': t = T.DOOR; doors.push({ x, y, lock: null }); break;
      case 'R': case 'B': case 'Y': t = T.LOCK; doors.push({ x, y, lock: { R: 'red', B: 'blue', Y: 'yellow' }[ch] }); break;
      case 'Q': t = T.LOCK; doors.push({ x, y, lock: 'term', group: 0 }); break;
      case 'r': case 'b': case 'y': items.push({ x, y, kind: 'key', color: { r: 'red', b: 'blue', y: 'yellow' }[ch] }); break;
      case 'c': items.push({ x, y, kind: 'coin', n: 2 }); break;
      case 'U': items.push({ x, y, kind: 'uniform', faction: (Array.isArray(def.uniform) ? def.uniform[ui++] : def.uniform) || 'staff' }); break;
      case 'O': t = T.TABLE; items.push({ x, y, kind: 'goal', name: def.goalName || 'the package' }); break;
      case 'o': t = T.TABLE; items.push({ x, y, kind: 'optional', name: def.bonusName || 'the bonus item', verb: def.bonusVerb || 'Take' }); break;
      case 'T': t = T.TABLE; terminals.push({ x, y, ...(td[ti++] || { effect: { kind: 'cams' }, label: 'loop the cameras' }) }); break;
      case 'C': { const c = cd[ci++] || [0, 180]; cameras.push({ x: x + 0.5, y: y + 0.5, a0: (c[0] * Math.PI) / 180, a1: (c[1] * Math.PI) / 180, group: c[2] ?? 0, range: c[3] }); break; }
      case '-': case '|': break;
      case 'l': lamps.push({ x: x + 0.5, y: y + 0.5, r: def.lampR ?? 4.5 }); break;
      case 'L': t = T.LAMP; lamps.push({ x: x + 0.5, y: y + 0.5, r: def.lampR ?? 4.5 }); break;
      case 'H': t = T.HIDE; break;
      case 'K': t = T.CUPBOARD; break;
      case 'V': t = T.GRATE; break;
      case 'v': t = T.DUCT; break;
      case 'P': t = T.PILLAR; break;
      case 't': t = T.TABLE; break;
      case 'g': t = T.GLASS; break;
      case '~': t = T.WATER; break;
      case 'Z': t = T.RESTRICT; break;
      default: if (MARK.includes(ch)) marks[ch] = { x, y };
    }
    tiles[i] = t;
    floor[i] = ch === ',' ? 1 : 0;
  }
  // laser runs: neighbouring '-' cells make one horizontal beam, '|' cells one vertical beam
  const used = new Set(), lg = def.laserGroups || [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = rows[y][x]; if ((ch !== '-' && ch !== '|') || used.has(y * W + x)) continue;
    let x1 = x, y1 = y;
    if (ch === '-') { while (rows[y][x1 + 1] === '-') x1++; for (let k = x; k <= x1; k++) used.add(y * W + k); lasers.push({ x0: x, y0: y + 0.5, x1: x1 + 1, y1: y + 0.5, group: lg[lasers.length] ?? 0 }); }
    else { while (rows[y1 + 1] && rows[y1 + 1][x] === '|') y1++; for (let k = y; k <= y1; k++) used.add(k * W + x); lasers.push({ x0: x + 0.5, y0: y, x1: x + 0.5, y1: y1 + 1, group: lg[lasers.length] ?? 0 }); }
  }
  for (const [x, y, r] of def.lights || []) lamps.push({ x: x + 0.5, y: y + 0.5, r });
  // light: ambient plus lamps that can see the tile
  const light = new Float32Array(W * H), amb = def.ambient ?? 0.25;
  const wallAt = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return true; const t = tiles[y * W + x]; return t === T.WALL || t === T.VOID || t === T.PILLAR || t === T.CUPBOARD; };
  const losS = (x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 3); for (let s = 1; s < n; s++) { const k = s / n, x = Math.floor(x0 + (x1 - x0) * k), y = Math.floor(y0 + (y1 - y0) * k); if (x === Math.floor(x1) && y === Math.floor(y1)) break; if (wallAt(x, y)) return false; } return true; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let v = amb;
    for (const l of lamps) { const d = Math.hypot(x + 0.5 - l.x, y + 0.5 - l.y); if (d >= l.r) continue; if (!losS(l.x, l.y, x + 0.5, y + 0.5)) continue; v = Math.max(v, amb + (1 - amb) * Math.pow(1 - d / l.r, 0.6)); }
    light[y * W + x] = Math.min(1, v);
  }
  const pt = (tok) => { const [m, w, f] = tok.split(':'); const p = marks[m]; if (!p) throw new Error(`${def.id}: no waypoint ${m}`); return [p.x, p.y, Number(w || 0), f === undefined || f === '' ? undefined : (Number(f) * Math.PI) / 180]; };
  const guards = (def.guards || []).map((g) => ({ faction: g.faction || 'security', speed: g.speed, route: g.route.trim().split(/\s+/).map(pt) }));
  const reinforce = def.reinforce ? def.reinforce.map((m) => [marks[m].x, marks[m].y]) : [[start.x, start.y]];
  const hideWord = def.hideWord || (def.theme === 'lab' ? 'behind the plant' : def.theme === 'harbour' ? 'behind the crates' : 'behind the curtain');
  return { ...def, hideWord, W, H, tiles, floor, items, doors, terminals, cameras, lasers, lamps, light, start, guards, reinforce, marks };
}

