// Seeded landscape generator for Wildfire Command: hills, lakes, a river,
// roads, a town on a street grid, farms with fields, forest, brush and
// grassland. Pure data (typed arrays); the 3D view is built from it.
import { rng, noise2, clamp, lerp, smooth, makeHeap } from './util.js';

// Cell types. Behaviour (how they burn) lives in FUEL; looks live in the view.
export const T = { NONE: 0, GRASS: 1, CROP: 2, BRUSH: 3, FOREST: 4, TOWN: 5, HOUSE: 6, ROAD: 7, WATER: 8, ROCK: 9, PAD: 10, SAND: 11 };
// k: how easily it catches; burn: seconds a cell burns; I: fire intensity; mext: moisture of extinction
export const FUEL = [];
FUEL[T.GRASS] = { k: 1.0, burn: 7, I: 0.55, mext: 0.62, name: 'grass' };
FUEL[T.CROP] = { k: 1.15, burn: 6, I: 0.6, mext: 0.6, name: 'crops' };
FUEL[T.BRUSH] = { k: 0.6, burn: 15, I: 0.85, mext: 0.7, name: 'brush' };
FUEL[T.FOREST] = { k: 0.36, burn: 32, I: 1.0, mext: 0.75, name: 'forest' };
FUEL[T.TOWN] = { k: 0.75, burn: 9, I: 0.5, mext: 0.7, name: 'gardens' };
FUEL[T.HOUSE] = { k: 0.62, burn: 45, I: 1.25, mext: 0.95, name: 'buildings' };
for (const t of [T.NONE, T.ROAD, T.WATER, T.ROCK, T.PAD, T.SAND]) FUEL[t] = { k: 0, burn: 0, I: 0, mext: 1, name: 'bare' };
export const burnable = (t) => FUEL[t].k > 0;

const SIDES = { n: [0.5, 0], s: [0.5, 1], w: [0, 0.5], e: [1, 0.5] };

/** Distance from point to a polyline of [x,y] pairs. */
function polyDist(px, py, pts) {
  let best = 1e9;
  for (let k = 0; k < pts.length - 1; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[k + 1], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
    const t = clamp(((px - ax) * dx + (py - ay) * dy) / L, 0, 1), qx = ax + dx * t - px, qy = ay + dy * t - py;
    const d = qx * qx + qy * qy; if (d < best) best = d;
  }
  return Math.sqrt(best);
}

export function generateMap(p, seed) {
  const W = p.size || 80, H = p.size || 80, N = W * H;
  const R = rng((seed * 2654435761) ^ 0x51ed27);
  const nz = noise2(seed * 7 + 1), nz2 = noise2(seed * 13 + 5), nz3 = noise2(seed * 31 + 9);
  const relief = p.relief ?? 4, style = p.terrain || 'hills';
  const ang = (p.axis ?? R.range(0, 180)) * Math.PI / 180, ax = Math.cos(ang), ay = Math.sin(ang);
  const axisAt = p.axisAt ?? 0.5;
  // ---- heights at cell corners ----
  const VW = W + 1, hv = new Float32Array(VW * (H + 1));
  let lo = 1e9, hi = -1e9;
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) {
    let e = (nz.fbm(x / 21, y / 21, 4) - 0.45) * 2;
    const d = ((x / W - 0.5) * -ay + (y / H - axisAt) * ax); // signed distance across the axis
    if (style === 'ridge') e = e * 0.55 + (1 - smooth(clamp(Math.abs(d) / 0.42, 0, 1))) * 1.5;
    else if (style === 'valley') e = e * 0.5 + smooth(clamp(Math.abs(d) / 0.45, 0, 1)) * 1.6;
    else if (style === 'slope') e = e * 0.5 + (d + 0.5) * 1.4;
    else if (style === 'flat') e = e * 0.35;
    hv[y * VW + x] = e; lo = Math.min(lo, e); hi = Math.max(hi, e);
  }
  // only lakes and rivers make water: the land itself always stands above it
  const span = Math.max(0.3, hi - lo) / (style === 'flat' ? 0.35 : 1);
  for (let k = 0; k < hv.length; k++) hv[k] = 0.35 + ((hv[k] - lo) / span) * relief;
  // ---- lakes and a river ----
  const lakes = (p.lakes || []).map(([u, v, r]) => ({ x: u * W, y: v * H, r: r * W }));
  let river = null;
  if (p.river) {
    const a = SIDES[p.river.from || 'n'], b = SIDES[p.river.to || 's'];
    const ax0 = (p.river.a ?? a[0]) * W, ay0 = (p.river.a2 ?? a[1]) * H, bx0 = (p.river.b ?? b[0]) * W, by0 = (p.river.b2 ?? b[1]) * H;
    const pts = [], n = 24, nx = -(by0 - ay0), ny = bx0 - ax0, nl = Math.hypot(nx, ny) || 1;
    for (let k = 0; k <= n; k++) {
      const t = k / n, wob = (nz3(t * 3.1, 7.3) - 0.5) * W * 0.32 * (p.river.wiggle ?? 1) * Math.sin(t * Math.PI);
      pts.push([lerp(ax0, bx0, t) + (nx / nl) * wob, lerp(ay0, by0, t) + (ny / nl) * wob]);
    }
    // extend past the map so it leaves cleanly
    const e0 = pts[0], e1 = pts[1], z0 = pts[n], z1 = pts[n - 1];
    pts.unshift([e0[0] * 2 - e1[0] - (e1[0] - e0[0]) * 3, e0[1] * 2 - e1[1] - (e1[1] - e0[1]) * 3]);
    pts.push([z0[0] * 2 - z1[0] + (z0[0] - z1[0]) * 3, z0[1] * 2 - z1[1] + (z0[1] - z1[1]) * 3]);
    river = { pts, w: p.river.w ?? 1.4 };
  }
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) {
    const k = y * VW + x; let h = hv[k];
    for (const L of lakes) { const d = Math.hypot(x - L.x, y - L.y) / L.r; if (d < 1.25) h = Math.min(h, lerp(-1.1, Math.max(h, 0.5), smooth(clamp((d - 0.62) / 0.63, 0, 1)))); }
    if (river) {
      const d = polyDist(x, y, river.pts);
      if (d < river.w + 4) h = Math.min(h, lerp(-0.9, Math.max(h, 0.45), smooth(clamp((d - river.w) / 4, 0, 1))));
      if (d < river.w) h = Math.min(h, -0.9);
    }
    hv[k] = h;
  }
  // cell centre heights and the base cover
  const h = new Float32Array(N), type = new Uint8Array(N), bridge = new Uint8Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const a = hv[y * VW + x], b = hv[y * VW + x + 1], c = hv[(y + 1) * VW + x], d = hv[(y + 1) * VW + x + 1];
    const i = y * W + x; h[i] = (a + b + c + d) / 4;
    type[i] = h[i] < 0 ? T.WATER : T.GRASS;
  }
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x);
  const isWater = (i) => type[i] === T.WATER && !bridge[i];
  const slopeAt = (i) => { const x = i % W, y = (i / W) | 0; let s = 0; for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const j = at(x + dx, y + dy); if (j >= 0) s = Math.max(s, Math.abs(h[j] - h[i])); } return s; };
  const nearLand = (x, y) => { // nearest dry, gentle cell to (x,y)
    let best = -1, bd = 1e9;
    for (let yy = Math.max(0, (y | 0) - 14); yy < Math.min(H, (y | 0) + 15); yy++) for (let xx = Math.max(0, (x | 0) - 14); xx < Math.min(W, (x | 0) + 15); xx++) {
      const i = yy * W + xx; if (type[i] === T.WATER) continue; const d = Math.hypot(xx - x, yy - y) + slopeAt(i) * 6; if (d < bd) { bd = d; best = i; }
    }
    return best;
  };
  // ---- roads (4-connected, so they work as firebreaks) ----
  const heap = makeHeap(N * 4), gScore = new Float32Array(N), from = new Int32Array(N), closed = new Uint8Array(N);
  function roadPath(s, g, extra) {
    gScore.fill(1e9); from.fill(-1); closed.fill(0); heap.clear();
    gScore[s] = 0; heap.push(s, 0);
    const gx = g % W, gy = (g / W) | 0;
    while (heap.size) {
      const c = heap.pop(); if (closed[c]) continue; closed[c] = 1; if (c === g) break;
      const cx = c % W, cy = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const j = at(cx + dx, cy + dy); if (j < 0 || closed[j]) continue;
        let cost = 1 + Math.abs(h[j] - h[c]) * 7 + (type[j] === T.WATER ? 9 : 0) + (type[j] === T.ROAD ? -0.55 : 0) + (type[j] === T.HOUSE ? 1e4 : 0) + (extra ? extra(j) : 0);
        const ng = gScore[c] + cost;
        if (ng < gScore[j]) { gScore[j] = ng; from[j] = c; heap.push(j, ng + (Math.abs(cx + dx - gx) + Math.abs(cy + dy - gy)) * 0.6); }
      }
    }
    const out = []; for (let c = g; c >= 0; c = from[c]) { out.push(c); if (c === s) break; }
    return out.reverse();
  }
  const roads = []; // polylines of cell indices, for drawing
  function layRoad(cells, kind = 'road') { if (cells.length < 2) return; for (const c of cells) { if (type[c] === T.WATER) bridge[c] = 1; type[c] = T.ROAD; } roads.push({ cells, kind }); }
  // base on an edge
  const bs = p.base || 's', bAlong = p.baseAt ?? 0.5;
  let e0 = bs === 'n' ? at(Math.round(bAlong * (W - 1)), 0) : bs === 's' ? at(Math.round(bAlong * (W - 1)), H - 1) : bs === 'w' ? at(0, Math.round(bAlong * (H - 1))) : at(W - 1, Math.round(bAlong * (H - 1)));
  // slide along the edge to dry land
  for (let k = 0; k < W && type[e0] === T.WATER; k++) { const x = e0 % W, y = (e0 / W) | 0; e0 = bs === 'n' || bs === 's' ? at((x + 1) % W, y) : at(x, (y + 1) % H); }
  const ex = e0 % W, ey = (e0 / W) | 0, inX = bs === 'w' ? 1 : bs === 'e' ? -1 : 0, inY = bs === 'n' ? 1 : bs === 's' ? -1 : 0;
  const base = { x: ex + 0.5 + inX * 3, y: ey + 0.5 + inY * 3, entry: { x: ex + 0.5, y: ey + 0.5 }, side: bs, cells: [] };
  // the pad: a 3x3 yard beside the entry road
  const px0 = Math.round(base.x - 0.5) + (inY ? 2 : 0), py0 = Math.round(base.y - 0.5) + (inX ? 2 : 0);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const j = at(px0 + dx, py0 + dy); if (j >= 0) { type[j] = T.PAD; bridge[j] = 0; base.cells.push(j); } }
  base.pad = { x: px0 + 0.5, y: py0 + 0.5 };
  // town
  let town = null;
  if (p.town) {
    const c = nearLand(p.town.x * W, p.town.y * H);
    town = { x: c % W + 0.5, y: ((c / W) | 0) + 0.5, r: p.town.r ?? 7, houses: [] };
  }
  const exitSide = p.exit || ({ n: 's', s: 'n', e: 'w', w: 'e' })[bs], xAt = p.exitAt ?? 0.5;
  const exPt = exitSide === 'n' ? [xAt * W, 0] : exitSide === 's' ? [xAt * W, H - 1] : exitSide === 'w' ? [0, xAt * H] : [W - 1, xAt * H];
  const exitCell = nearLand(exPt[0], exPt[1]);
  const startRoad = e0;
  if (p.noRoads) { /* test maps: open ground only */ }
  else if (town) {
    const tc = at(Math.floor(town.x), Math.floor(town.y));
    layRoad(roadPath(startRoad, tc));
    if (!p.deadEnd) layRoad(roadPath(tc, exitCell));
    // street grid around the centre
    const sp = 4, n = Math.ceil(town.r / sp), cx = Math.floor(town.x), cy = Math.floor(town.y);
    // side streets run one way off a single cross street, so blocks stay open at their ends
    const along = p.town.vertical ? false : true;
    for (let k = -n; k <= n; k++) {
      for (const horiz of [along, !along]) {
        if (horiz !== along && k !== 0) continue;
        const seg = [];
        for (let t = -town.r; t <= town.r; t++) {
          const x = horiz ? cx + t : cx + k * sp, y = horiz ? cy + k * sp : cy + t, j = at(x, y);
          const ok = j >= 0 && type[j] !== T.WATER && type[j] !== T.PAD && Math.hypot(x - cx, y - cy) <= town.r + 0.5 && slopeAt(j) < 0.9;
          if (ok) seg.push(j); else { if (seg.length > 3) layRoad(seg.slice(), 'street'); seg.length = 0; }
        }
        if (seg.length > 3) layRoad(seg, 'street');
      }
    }
  } else layRoad(roadPath(startRoad, exitCell));
  // extra roads from the mission (pairs of [u,v] points)
  for (const r of p.roads || []) { const a = nearLand(r[0] * W, r[1] * H), b = nearLand(r[2] * W, r[3] * H); layRoad(roadPath(a, b)); }
  // connect the pad to the road
  if (!p.noRoads) { const best = base.cells[4] ?? base.cells[0]; let near = -1, nd = 1e9; for (let i = 0; i < N; i++) if (type[i] === T.ROAD) { const d = Math.abs(i % W - (best % W)) + Math.abs(((i / W) | 0) - ((best / W) | 0)); if (d < nd) { nd = d; near = i; } } if (near >= 0 && nd > 1) layRoad(roadPath(best, near).filter((c) => type[c] !== T.PAD), 'street'); }
  const houses = [];
  const addHouse = (i, kind, residents) => {
    if (type[i] !== T.GRASS && type[i] !== T.TOWN && type[i] !== T.CROP) return null;
    type[i] = T.HOUSE;
    const x = i % W, y = (i / W) | 0; let rot = 0, door = -1;
    for (const [dx, dy, r] of [[0, 1, 0], [1, 0, 1], [0, -1, 2], [-1, 0, 3]]) { const j = at(x + dx, y + dy); if (j >= 0 && type[j] === T.ROAD) { rot = r; door = j; break; } }
    const o = { id: houses.length, i, x: x + 0.5, y: y + 0.5, kind, residents, rot, door, state: 'ok', burnt: 0 };
    houses.push(o); return o;
  };
  // houses on town lots, nearest the centre first
  if (town) {
    const lots = [];
    for (let i = 0; i < N; i++) {
      if (type[i] !== T.GRASS) continue;
      const x = i % W, y = (i / W) | 0, d = Math.hypot(x + 0.5 - town.x, y + 0.5 - town.y);
      if (d > town.r + 1.2 || slopeAt(i) > 0.8) continue;
      let road = false; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = at(x + dx, y + dy); if (j >= 0 && type[j] === T.ROAD) road = true; }
      if (road) lots.push([d + R() * 2.5, i]);
    }
    lots.sort((a, b) => a[0] - b[0]);
    const want = p.town.houses ?? 14, frac = p.town.residents ?? 0;
    for (const [, i] of lots) {
      if (town.houses.length >= want) break;
      const o = addHouse(i, R() < 0.12 ? 'shop' : 'house', R() < frac ? R.int(1, 4) : 0);
      if (o) town.houses.push(o);
    }
    for (let i = 0; i < N; i++) { if (type[i] !== T.GRASS) continue; const x = i % W, y = (i / W) | 0; if (Math.hypot(x + 0.5 - town.x, y + 0.5 - town.y) <= town.r + 1.5) type[i] = T.TOWN; }
  }
  // farms: a farmhouse and barn, fields around, a track to the road
  const farms = [];
  for (const f of p.farms || []) {
    const c = nearLand(f[0] * W, f[1] * H); if (c < 0) continue;
    const fx = c % W, fy = (c / W) | 0, fw = f[2] ?? 7, fh = f[3] ?? 5;
    for (let y = fy - fh; y <= fy + fh; y++) for (let x = fx - fw; x <= fx + fw; x++) {
      const j = at(x, y); if (j < 0 || type[j] !== T.GRASS || slopeAt(j) > 0.7) continue;
      if (Math.abs(x - fx) <= 1 && Math.abs(y - fy) <= 1) continue;
      // fields in strips with a grass margin between
      if ((x - fx + 100) % 5 === 0 && R() < 0.8) continue;
      type[j] = T.CROP;
    }
    const fh0 = addHouse(c, 'farm', R() < (f[4] ?? 0.9) ? R.int(2, 4) : 0);
    const bj = at(fx + 1, fy) >= 0 && type[at(fx + 1, fy)] === T.GRASS ? at(fx + 1, fy) : at(fx - 1, fy);
    if (bj >= 0) { if (type[bj] === T.CROP) type[bj] = T.GRASS; addHouse(bj, 'barn', 0); }
    // track: to the nearest road cell
    let near = -1, nd = 1e9;
    for (let i = 0; i < N; i++) if (type[i] === T.ROAD) { const d = Math.hypot(i % W - fx, ((i / W) | 0) - fy); if (d < nd) { nd = d; near = i; } }
    const st = at(fx, fy + 1) >= 0 && type[at(fx, fy + 1)] !== T.HOUSE ? at(fx, fy + 1) : at(fx, fy - 1);
    if (near >= 0 && st >= 0) layRoad(roadPath(st, near, (j) => (type[j] === T.CROP ? 2 : 0)), 'track');
    if (fh0) { fh0.door = -1; for (const [dx, dy, r] of [[0, 1, 0], [1, 0, 1], [0, -1, 2], [-1, 0, 3]]) { const j = at(fx + dx, fy + dy); if (j >= 0 && type[j] === T.ROAD) { fh0.rot = r; fh0.door = j; break; } } }
    farms.push({ x: fx + 0.5, y: fy + 0.5 });
  }
  // lone cabins (mission extras)
  for (const c of [...(p.lodge ? [[...p.lodge, 'lodge']] : []), ...(p.cabins || [])]) { const i = nearLand(c[0] * W, c[1] * H); const o = addHouse(i, c[3] || 'cabin', c[2] ?? 2); if (o && o.door < 0) { let near = -1, nd = 1e9; for (let k = 0; k < N; k++) if (type[k] === T.ROAD) { const d = Math.hypot(k % W - (i % W), ((k / W) | 0) - ((i / W) | 0)); if (d < nd) { nd = d; near = k; } } const x = i % W, y = (i / W) | 0; const st = [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([dx, dy]) => at(x + dx, y + dy)).find((j) => j >= 0 && type[j] !== T.WATER && type[j] !== T.HOUSE); if (near >= 0 && st !== undefined) { layRoad(roadPath(st, near), 'track'); o.door = st; } } }
  // ---- vegetation ----
  const dist = new Float32Array(N).fill(99); // distance to water (BFS, 4-connected)
  { const q = []; for (let i = 0; i < N; i++) if (type[i] === T.WATER && !bridge[i]) { dist[i] = 0; q.push(i); }
    for (let qi = 0; qi < q.length; qi++) { const c = q[qi], x = c % W, y = (c / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = at(x + dx, y + dy); if (j >= 0 && dist[j] > dist[c] + 1) { dist[j] = dist[c] + 1; q.push(j); } } } }
  const cand = [];
  for (let i = 0; i < N; i++) {
    if (type[i] !== T.GRASS) continue;
    const x = i % W, y = (i / W) | 0;
    if (dist[i] <= 1 && h[i] < 0.3 && p.sand !== false) { type[i] = T.SAND; continue; }
    if (slopeAt(i) > 1.0 && nz3(x / 5, y / 5) > 0.55) { type[i] = T.ROCK; continue; }
    cand.push([nz2.fbm(x / 13, y / 13, 3) + (h[i] / Math.max(1, relief)) * 0.22 + (nz3(x / 3.3, y / 3.3) - 0.5) * 0.18 - (dist[i] < 3 ? 0.1 : 0), i]);
  }
  cand.sort((a, b) => b[0] - a[0]);
  const nF = Math.round(cand.length * (p.forest ?? 0.35)), nB = Math.round(cand.length * (p.brush ?? 0.2));
  for (let k = 0; k < cand.length; k++) { const i = cand[k][1]; type[i] = k < nF ? T.FOREST : k < nF + nB ? T.BRUSH : T.GRASS; }
  // cabins and the lodge keep a cleared yard round them (defensible space)
  for (const o of houses) {
    if (o.kind !== 'cabin' && o.kind !== 'lodge') continue;
    const r = o.kind === 'lodge' ? 3.2 : 2.4;
    for (let y = Math.floor(o.y - r); y <= Math.floor(o.y + r); y++) for (let x = Math.floor(o.x - r); x <= Math.floor(o.x + r); x++) {
      const j = at(x, y); if (j < 0) continue;
      if (Math.hypot(x + 0.5 - o.x, y + 0.5 - o.y) <= r && (type[j] === T.FOREST || type[j] === T.BRUSH)) type[j] = T.GRASS;
    }
  }
  // patches near the base stay clear
  for (let i = 0; i < N; i++) { const x = i % W, y = (i / W) | 0; if (Math.hypot(x + 0.5 - base.pad.x, y + 0.5 - base.pad.y) < 3.2 && (type[i] === T.FOREST || type[i] === T.BRUSH)) type[i] = T.GRASS; }
  // base moisture: wetter by water and in hollows
  const moist = new Float32Array(N);
  for (let i = 0; i < N; i++) { const x = i % W, y = (i / W) | 0; moist[i] = clamp(0.1 + (dist[i] < 6 ? (6 - dist[i]) * 0.035 : 0) + (nz3(x / 9 + 11, y / 9) - 0.5) * 0.12 - (h[i] / Math.max(1, relief)) * 0.05, 0, 0.5); }
  // hydrants along town streets
  const hydrants = [];
  if (town) {
    const cells = []; for (let i = 0; i < N; i++) if (type[i] === T.ROAD && Math.hypot(i % W + 0.5 - town.x, ((i / W) | 0) + 0.5 - town.y) < town.r) cells.push(i);
    for (const c of cells) { if (hydrants.length >= (p.hydrants ?? 4)) break; if (hydrants.every((o) => Math.hypot(o % W - (c % W), ((o / W) | 0) - ((c / W) | 0)) > 5) && R() < 0.5) hydrants.push(c); }
  }
  // the station has its own tank
  hydrants.push(base.cells[4] ?? base.cells[0]);
  return { W, H, N, hv, h, type, bridge, moist, dist, houses, hydrants, base, town, farms, roads, river, lakes, relief, isWater };
}
