// Infiltration: seeded levels built from room templates on a grid, joined
// by a spanning tree of doors (plus a few loops), with a keyed door on the
// way to the objective, patrols, cameras, a loop terminal and lighting.
// Output uses the same text format as the hand-made missions.
import { rng } from './util.js';

const MARKS = '0123456789adefhijkmnpqswxz';
const TEMPLATES = {
  office: (r, w, h, put) => { for (let k = 0; k < 2 + r.int(0, 2); k++) put(r.int(1, w - 2), r.int(1, h - 2), 't'); put(0, 0, r.chance(0.5) ? 'H' : '.'); },
  gallery: (r, w, h, put) => { for (let x = 1; x < w - 1; x += 3) put(x, Math.floor(h / 2), 'P'); put(w - 1, 0, 'H'); },
  storage: (r, w, h, put) => { for (let k = 0; k < 3; k++) put(r.int(1, w - 2), r.int(1, h - 2), r.chance(0.5) ? 't' : 'P'); put(w - 1, h - 1, 'K'); },
  lounge: (r, w, h, put) => { for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) put(x, y, ','); put(0, h - 1, 'H'); put(w - 1, h - 1, 'H'); },
  lab: (r, w, h, put) => { for (let x = 1; x < w - 1; x += 2) put(x, 1, 't'); put(0, h - 1, 'K'); },
};
const NAMES = ['Annex', 'Wing', 'Vault', 'Archive', 'Depot', 'Tower', 'Exchange', 'Gallery', 'Institute', 'Bank'];
const PRE = ['Cobalt', 'Ivory', 'Saffron', 'Onyx', 'Verdant', 'Garnet', 'Pewter', 'Amber', 'Slate', 'Coral'];

export function infiltration(seed, level = 1) {
  const R = rng(seed * 2654435761 + level * 97);
  const d = Math.min(1, (level - 1) / 8);
  const C = 3 + (d > 0.4 ? 1 : 0), Rw = 2 + (d > 0.2 ? 1 : 0);
  const w = 7, h = 5, W = C * (w + 1) + 1, H = Rw * (h + 1) + 1;
  const g = []; for (let y = 0; y < H; y++) g.push(Array(W).fill('#'));
  const room = (cx, cy) => ({ x0: cx * (w + 1) + 1, y0: cy * (h + 1) + 1, cx, cy });
  const rooms = []; for (let cy = 0; cy < Rw; cy++) for (let cx = 0; cx < C; cx++) rooms.push(room(cx, cy));
  const id = (cx, cy) => cy * C + cx;
  // carve the floors and furnish from a template
  const kinds = Object.keys(TEMPLATES);
  for (const rm of rooms) {
    rm.kind = R.pick(kinds);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g[rm.y0 + y][rm.x0 + x] = '.';
  }
  // spanning tree by random depth-first search, then a few loops
  const edges = new Set(), seen = new Set([0]), stack = [0];
  const nb = (i) => { const cx = i % C, cy = (i / C) | 0, o = []; if (cx > 0) o.push(id(cx - 1, cy)); if (cx < C - 1) o.push(id(cx + 1, cy)); if (cy > 0) o.push(id(cx, cy - 1)); if (cy < Rw - 1) o.push(id(cx, cy + 1)); return o; };
  while (stack.length) {
    const i = stack[stack.length - 1], opts = nb(i).filter((j) => !seen.has(j));
    if (!opts.length) { stack.pop(); continue; }
    const j = R.pick(opts); seen.add(j); stack.push(j); edges.add(Math.min(i, j) + ':' + Math.max(i, j));
  }
  for (let i = 0; i < rooms.length; i++) for (const j of nb(i)) if (i < j && R.chance(0.3)) edges.add(i + ':' + j);
  const doorOf = {};
  for (const e of edges) {
    const [a, b] = e.split(':').map(Number), A = rooms[a], B = rooms[b];
    let x, y;
    if (A.cy === B.cy) { x = Math.max(A.x0, B.x0) - 1; y = A.y0 + R.int(1, h - 2); }
    else { y = Math.max(A.y0, B.y0) - 1; x = A.x0 + R.int(1, w - 2); }
    g[y][x] = 'D'; doorOf[e] = [x, y];
  }
  // start in a corner room, objective in the farthest room
  const adj = rooms.map(() => []); for (const e of edges) { const [a, b] = e.split(':').map(Number); adj[a].push(b); adj[b].push(a); }
  const dist = rooms.map(() => -1), parent = rooms.map(() => -1); dist[0] = 0; const q = [0];
  for (let qi = 0; qi < q.length; qi++) for (const j of adj[q[qi]]) if (dist[j] < 0) { dist[j] = dist[q[qi]] + 1; parent[j] = q[qi]; q.push(j); }
  let goalRoom = 0; for (let i = 0; i < rooms.length; i++) if (dist[i] > dist[goalRoom]) goalRoom = i;
  // lock the door into the objective room; the key goes somewhere still reachable without it
  const lockE = Math.min(goalRoom, parent[goalRoom]) + ':' + Math.max(goalRoom, parent[goalRoom]);
  const [lx, ly] = doorOf[lockE]; g[ly][lx] = 'R';
  // other doors into the goal room (loops) become walls so the lock matters
  for (const e of edges) { if (e === lockE) continue; const [a, b] = e.split(':').map(Number); if (a === goalRoom || b === goalRoom) { const [x, y] = doorOf[e]; g[y][x] = '#'; } }
  const reachable = new Set([0]); const q2 = [0];
  for (let qi = 0; qi < q2.length; qi++) for (const j of adj[q2[qi]]) { const e = Math.min(q2[qi], j) + ':' + Math.max(q2[qi], j); if (e === lockE || reachable.has(j) || j === goalRoom) continue; const [x, y] = doorOf[e]; if (g[y][x] === '#') continue; reachable.add(j); q2.push(j); }
  const keyRooms = [...reachable].filter((i) => i !== 0);
  const keyRoom = keyRooms.length ? R.pick(keyRooms) : 0;
  const open = (c) => c === '.' || c === ',';
  const free = (rm) => {
    for (let t = 0; t < 60; t++) { const x = rm.x0 + R.int(1, w - 2), y = rm.y0 + R.int(1, h - 2); if (open(g[y][x])) return [x, y]; }
    for (let y = rm.y0; y < rm.y0 + h; y++) for (let x = rm.x0; x < rm.x0 + w; x++) if (open(g[y][x])) return [x, y];
    return [rm.x0 + 1, rm.y0 + 1];
  };
  // furnish (never on doorways' inner cells)
  for (const rm of rooms) {
    const put = (x, y, ch) => { const X = rm.x0 + x, Y = rm.y0 + y; if (g[Y][X] !== '.') return; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = g[Y + dy]?.[X + dx]; if (c === 'D' || c === 'R') return; } g[Y][X] = ch; };
    if (rm !== rooms[0]) TEMPLATES[rm.kind](R, w, h, put);
  }
  const S = rooms[0]; g[S.y0 + 1][S.x0 + 1] = 'S';
  g[S.y0 + h - 1][0] = 'X'; g[S.y0 + h - 1][1] = g[S.y0 + h - 1][1] === '#' ? '.' : g[S.y0 + h - 1][1];
  { const [x, y] = free(rooms[keyRoom]); g[y][x] = 'r'; }
  { const G = rooms[goalRoom], x = G.x0 + Math.floor(w / 2), y = G.y0 + Math.floor(h / 2); g[y][x] = 'O'; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ('tPHK,'.includes(g[y + dy][x + dx])) g[y + dy][x + dx] = '.'; }
  // lights in most rooms
  const lights = [];
  for (const rm of rooms) if (rm === rooms[0] || rm === rooms[goalRoom] || R.chance(0.45)) { const [x, y] = free(rm); g[y][x] = 'l'; lights.push([x, y]); }
  // cover: a curtain or plant beside the doorways of most rooms
  for (const e of edges) { const [x, y] = doorOf[e]; if (g[y][x] === '#') continue; for (const [dx, dy] of R.chance(0.5) ? [[1, 1], [-1, -1]] : [[1, -1], [-1, 1]]) { const X = x + dx, Y = y + dy; if (g[Y] && g[Y][X] === '.' && R.chance(0.7)) g[Y][X] = 'H'; } }
  // a camera and its loop terminal
  const cameras = [], terminals = [];
  const camRoom = rooms[goalRoom === rooms.length - 1 ? goalRoom - 1 : rooms.length - 1];
  if (level >= 2 && camRoom !== rooms[0]) {
    const x = camRoom.x0, y = camRoom.y0;
    if (g[y][x] === '.') { g[y][x] = 'C'; cameras.push([0, 90, 0, 8]); }
    const tr = keyRooms.length ? R.pick(keyRooms) : 0, [tx, ty] = free(rooms[tr]);
    if (cameras.length) { g[ty][tx] = 'T'; terminals.push({ effect: { kind: 'cams', time: 80 }, label: 'loop the cameras' }); }
  }
  // patrols: each guard walks between the centres of two or three neighbouring rooms
  const guards = []; let mk = 0;
  const nG = Math.min(rooms.length - 1, 1 + Math.round(d * 3));
  const used = new Set();
  for (let k = 0; k < nG && mk < MARKS.length - 3; k++) {
    let r0 = 1 + ((k * 7 + R.int(0, rooms.length)) % (rooms.length - 1)); if (used.has(r0)) r0 = 1 + ((r0) % (rooms.length - 1)); used.add(r0);
    const pts = [r0], n2 = adj[r0].filter((j) => j !== 0); if (n2.length) pts.push(R.pick(n2));
    const route = [];
    for (const ri of pts) {
      const [x, y] = free(rooms[ri]);
      if (!open(g[y][x])) continue;
      const m = MARKS[mk++]; g[y][x] = m; route.push(`${m}:${(1 + R() * 1.5).toFixed(1)}:${R.int(0, 3) * 90}`);
    }
    if (route.length) guards.push({ route: route.join(' '), faction: 'security', speed: 0.85 + R() * 0.25 });
  }
  if (level >= 3 && R.chance(0.6)) { const rm = rooms[R.pick(keyRooms.length ? keyRooms : [0])], [x, y] = free(rm); g[y][x] = 'U'; }
  const map = g.map((row) => row.join(''));
  const name = `${R.pick(PRE)} ${R.pick(NAMES)}`;
  return {
    id: `infiltration-${seed}-${level}`, infiltration: true, level, name, place: 'Infiltration', area: `Level ${level}`, theme: R.pick(['museum', 'lab', 'harbour', 'penthouse']), seed: seed * 31 + level,
    par: 90 + level * 15, ambient: 0.16 + R() * 0.08, goalName: 'the target file', uniform: 'security', coins: 3,
    brief: `Seeded infiltration, level ${level}. Get the red keycard, take the target file from the far room and get back out the way you came in.`,
    tip: '', map, guards, cameras, terminals, optional: [{ kind: 'noalarm' }],
    solutions: [[{ take: 'key' }, ...(terminals.length ? [{ hack: 0 }] : []), { take: 'goal' }, { exit: true }]],
  };
}
