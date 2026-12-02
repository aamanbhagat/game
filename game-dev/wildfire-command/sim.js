// The Wildfire Command simulation: a cell-based fire model with fuel,
// moisture, slope, wind, rain, retardant, firebreaks and wind-blown embers,
// plus crews and vehicles that follow orders. Runs on a fixed 0.1 s step,
// is deterministic for a mission and its orders, and knows nothing about
// drawing, so tests can run it as fast as they like.
import { generateMap, T, FUEL } from './map.js';
import { rng, clamp, hashf, makeHeap } from './util.js';

export const DT = 0.1, FIRE_EVERY = 5, FDT = DT * FIRE_EVERY;
const SPREAD = 0.36;
export const UNIT = {
  engine: { name: 'Engine', plural: 'Engines', cost: 900, delay: 6, speed: 2.7, move: 'engine', water: 100, hp: 100 },
  crew: { name: 'Hand crew', plural: 'Hand crews', cost: 500, delay: 8, speed: 1.05, move: 'foot', hp: 100, cut: 1.5 },
  dozer: { name: 'Dozer', plural: 'Dozers', cost: 1200, delay: 12, speed: 1.35, move: 'dozer', hp: 150, cut: 0.6 },
  heli: { name: 'Helicopter', plural: 'Helicopters', cost: 2200, delay: 10, speed: 5.2, air: true, water: 1, hp: 100 },
  bus: { name: 'Bus', plural: 'Buses', cost: 300, delay: 6, speed: 2.4, move: 'road', hp: 100, cap: 16 },
  police: { name: 'Police car', plural: 'Police cars', cost: 200, delay: 4, speed: 3.5, move: 'road', hp: 100, cap: 4 },
};
export const TANKER = { name: 'Air tanker', cost: 1800, cooldown: 70, len: 18, speed: 10 };
export const TYPES = ['engine', 'crew', 'dozer', 'heli', 'bus', 'police'];
const INF = 1e9;
// movement cost by cell type: NONE GRASS CROP BRUSH FOREST TOWN HOUSE ROAD WATER ROCK PAD SAND
const MOVE = {
  engine: [2, 2, 2.2, 3.4, 6.5, 1.8, INF, 1, INF, 6, 1, 2.4],
  dozer: [1.3, 1.3, 1.4, 1.6, 2.1, 1.4, INF, 1.1, INF, 2.4, 1.1, 1.5],
  foot: [1.15, 1.15, 1.25, 1.6, 2.0, 1.2, INF, 1, INF, 2.2, 1, 1.4],
  road: [6, 5, 6, 12, INF, 4, INF, 1, INF, INF, 1, 8],
};
const CUT_MUL = [1, 1, 1, 1.6, 2.6, 1.2, 1, 1, 1, 1, 1, 1];
const BEAT = [0, 0.5, 0.5, 0.24, 0.07, 0.4, 0.04, 0, 0, 0, 0, 0];
const NB8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];
const NB2 = [];
for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (Math.max(Math.abs(dx), Math.abs(dy)) === 2) NB2.push([dx, dy, Math.hypot(dx, dy)]);
const COMPASS = ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'];
/** Compass name of a direction (radians, x east, y south). */
export const compass = (a) => COMPASS[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8];

export function createSim(def) {
  const seed = def.seed >>> 0;
  const M = generateMap(def.map, seed);
  const { W, H, N, h, type, moist } = M;
  const R = rng(seed ^ 0xf1e2d3);
  // ---- cell state ----
  const fire = new Uint8Array(N); // 0 unburnt, 1 burning, 2 burnt out, 3 put out (scorched)
  const heat = new Float32Array(N), wet = new Float32Array(N), ret = new Float32Array(N), brk = new Uint8Array(N), burnT = new Float32Array(N), crown = new Uint8Array(N);
  const thr = new Float32Array(N), dirtyF = new Uint8Array(N), warmF = new Uint8Array(N), houseAt = new Int16Array(N).fill(-1);
  for (let i = 0; i < N; i++) thr[i] = 0.78 + hashf(i, seed, 3) * 0.44;
  const houses = M.houses;
  for (const o of houses) houseAt[o.i] = o.id;
  // people only stay at home where the mission has buses or police to fetch them
  const canEvac = ['bus', 'police'].some((t) => (def.start || []).includes(t) || (def.roster || {})[t] > 0);
  if (!canEvac) for (const o of houses) o.residents = 0;
  let burning = [], warm = [];
  const dirty = [], events = [], log = [], embers = [], planes = [];
  const sim = {
    def, map: M, W, H, N, fire, heat, wet, ret, brk, crown, burnT, houses, units: [], embers, planes, events, log, dirty,
    t: 0, step: 0, money: def.budget ?? 5000, spent: 0, result: null, reason: '', stars: 0, nextId: 1,
    weather: { dir: 0, speed: 0, hum: 40, rain: 0, tDir: 0, tSpeed: 0, tHum: 40, tRain: 0, gust: 0 },
    tankerCd: 0, tankerUses: 0, pending: [], counts: {}, caught: 0, evacuated: 0, unitsLost: 0, peakBurning: 0,
    stats: null, goals: [], firstOut: -1,
  };
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x);
  const cellOf = (x, y) => at(Math.floor(x), Math.floor(y));
  const cx = (i) => (i % W) + 0.5, cy = (i) => ((i / W) | 0) + 0.5;
  const mark = (i) => { if (!dirtyF[i]) { dirtyF[i] = 1; dirty.push(i); } };
  const ev = (e) => { events.push(e); if (events.length > 300) events.splice(0, events.length - 300); };
  const say = (text, kind = 'info', x, y) => { log.push({ t: sim.t, text, kind, x, y }); if (log.length > 60) log.shift(); ev({ type: 'msg', text, kind }); };
  sim.say = say;
  sim.cellOf = cellOf; sim.cx = cx; sim.cy = cy; sim.at = at;
  const burnableCount = (() => { let n = 0; for (let i = 0; i < N; i++) if (FUEL[type[i]].k > 0) n++; return n; })();
  sim.burnable = burnableCount;

  // ---- weather ----
  const Wd = def.weather || {};
  const deg = (d) => ((d - 90) * Math.PI) / 180; // missions give a compass bearing (0 = north, 90 = east) the wind blows toward
  Object.assign(sim.weather, { dir: deg(Wd.dir ?? 90), tDir: deg(Wd.dir ?? 90), speed: Wd.speed ?? 4, tSpeed: Wd.speed ?? 4, hum: Wd.hum ?? 40, tHum: Wd.hum ?? 40 });
  const evq = (def.events || []).map((e) => ({ ...e, done: false, warned: !e.warn }));
  sim.eventQueue = evq;

  // ---- fire ----
  function ignite(i, why) {
    if (i < 0 || fire[i] !== 0 || FUEL[type[i]].k <= 0 || brk[i]) return false;
    if (sim.preburning && houseAt[i] >= 0) return false;
    fire[i] = 1; burnT[i] = FUEL[type[i]].burn * (0.85 + hashf(i, seed, 5) * 0.3); heat[i] = Math.max(heat[i], 0.35);
    burning.push(i); mark(i);
    const hi = houseAt[i];
    if (hi >= 0) {
      const o = houses[hi]; o.state = 'burning';
      say(o.kind === 'barn' ? 'A barn has caught fire!' : o.kind === 'farm' ? 'The farmhouse is on fire!' : 'A house is on fire!', 'alert', o.x, o.y);
      if (o.residents > 0) { sim.caught += o.residents; say(`${o.residents} ${o.residents === 1 ? 'resident' : 'residents'} had to flee the flames on their own!`, 'alert', o.x, o.y); o.residents = 0; }
      ev({ type: 'house', id: hi });
    }
    if (why) ev({ type: why, x: cx(i), y: cy(i) });
    return true;
  }
  sim.ignite = ignite;
  function stopBurning(i, out) {
    fire[i] = out ? 3 : 2; heat[i] = 0; crown[i] = 0; mark(i);
    const hi = houseAt[i];
    if (hi >= 0) { const o = houses[hi]; o.state = out ? 'saved' : 'lost'; if (!out) say(o.kind === 'barn' ? 'A barn has burnt down.' : 'A house has been lost.', 'alert', o.x, o.y); else say('Fire at a house knocked down. Good work.', 'good', o.x, o.y); ev({ type: 'house', id: hi }); }
  }
  function fireTick() {
    const w = sim.weather, ws = w.speed * (1 + w.gust), wx = Math.cos(w.dir), wy = Math.sin(w.dir);
    const hT = (w.hum - 35) / 140, rain = w.rain;
    const evap = FDT * 0.0045 * clamp(1 + (35 - w.hum) / 45, 0.25, 2.2);
    for (let i = 0; i < N; i++) {
      if (rain > 0) wet[i] = Math.min(1, wet[i] + rain * 0.05 * FDT);
      else if (wet[i] > 0) wet[i] = Math.max(0, wet[i] - evap);
      if (ret[i] > 0) ret[i] = Math.max(0, ret[i] - FDT / 260);
    }
    // cooling of cells that were warmed but did not catch
    const nw = [];
    for (const i of warm) { if (fire[i] !== 0) { warmF[i] = 0; continue; } heat[i] = heat[i] * 0.9 - wet[i] * 0.05; if (heat[i] > 0.01) nw.push(i); else { heat[i] = 0; warmF[i] = 0; } }
    warm = nw;
    const nb = [], emberMul = def.embers ?? 1, list = burning;
    burning = []; // cells that catch during this tick land here and only spread from the next tick
    for (let n = 0; n < list.length; n++) {
      const i = list[n];
      if (fire[i] !== 1) continue;
      const t = type[i], F = FUEL[t];
      let tgt = F.I * (1 - 0.85 * wet[i]) * (crown[i] ? 1.38 : 1) * (1 + ws * 0.015);
      if (burnT[i] < 0.3 * F.burn) tgt *= burnT[i] / (0.3 * F.burn) * 0.9 + 0.1;
      heat[i] += (tgt - heat[i]) * 0.3 - rain * 0.09 * FDT;
      if (heat[i] < 0.06) { stopBurning(i, burnT[i] > F.burn * 0.25); continue; }
      burnT[i] -= FDT;
      if (burnT[i] <= 0) { stopBurning(i, false); continue; }
      nb.push(i);
      const x = i % W, y = (i / W) | 0;
      if (t === T.FOREST && !crown[i] && heat[i] > 0.85 && ws > 8.5 && wet[i] < 0.1) { crown[i] = 1; mark(i); }
      const hi = heat[i], intense = hi > 0.92;
      for (let pass = 0; pass < 2; pass++) {
        const ring = pass ? NB2 : NB8;
        for (let k = 0; k < ring.length; k++) {
          const [dx, dy, d] = ring[k], j = at(x + dx, y + dy);
          if (j < 0 || fire[j] !== 0 || brk[j]) continue;
          const tj = type[j], Fj = FUEL[tj];
          if (Fj.k <= 0) continue;
          const dot = (dx * wx + dy * wy) / d;
          // heat reaches across a one-cell gap (a road, a hand line) far more weakly, more so downwind
          let f = pass ? (intense ? 0.24 : 0.1) + Math.max(0, dot) * Math.max(0, ws - 3) * 0.03 : 1;
          if (f <= 0) continue;
          const m = moist[j] + hT + wet[j] * 1.15, dry = 1 - m / Fj.mext;
          if (dry <= 0) continue;
          const s = clamp(Math.exp((2.2 * (h[j] - h[i])) / d), 0.5, 3);
          const add = FDT * SPREAD * Fj.k * hi * Math.exp(0.12 * ws * dot) * s * dry * (1 - 0.93 * ret[j]) * f / (d * d);
          heat[j] += add;
          if (!warmF[j]) { warmF[j] = 1; warm.push(j); }
          if (heat[j] >= thr[j] * (ret[j] > 0.4 ? 1.8 : 1)) ignite(j);
        }
      }
      // embers carried downwind by strong wind
      if (ws >= 3 && hi > 0.72 && (t === T.FOREST || t === T.BRUSH || t === T.HOUSE) && embers.length < 40 && R() < 0.0006 * (ws - 3) * hi * emberMul * (crown[i] ? 2 : 1)) {
        const dist = 2.5 + R() * ws * 0.7, a = w.dir + (R() - 0.5) * 0.7;
        embers.push({ x0: x + 0.5, y0: y + 0.5, x1: x + 0.5 + Math.cos(a) * dist, y1: y + 0.5 + Math.sin(a) * dist, t: 0, T: 0.8 + dist / 7 });
      }
    }
    for (const i of burning) if (fire[i] === 1) nb.push(i);
    burning = nb;
    sim.peakBurning = Math.max(sim.peakBurning, burning.length);
  }
  function emberTick() {
    for (let k = embers.length - 1; k >= 0; k--) {
      const e = embers[k]; e.t += DT;
      if (e.t < e.T) continue;
      embers.splice(k, 1);
      const j = cellOf(e.x1, e.y1);
      if (j < 0 || fire[j] !== 0 || brk[j] || FUEL[type[j]].k <= 0) continue;
      const tj = type[j], m = moist[j] + (sim.weather.hum - 35) / 140 + wet[j] * 1.15, dry = 1 - m / FUEL[tj].mext;
      if (dry > 0 && R() < dry * 0.5 * (1 - ret[j]) * (tj === T.GRASS || tj === T.CROP ? 1.2 : 1)) { if (ignite(j, 'spot') && sim.t - (sim.spotMsg ?? -99) > 30) { sim.spotMsg = sim.t; say('Spot fire! Embers have started a new fire ahead of the front.', 'warn', cx(j), cy(j)); } }
    }
  }
  /** Water on a disc: knocks down flames and soaks the ground. */
  function water(x, y, r, knock, soak) {
    const r2 = r * r;
    for (let yy = Math.floor(y - r); yy <= Math.floor(y + r); yy++) for (let xx = Math.floor(x - r); xx <= Math.floor(x + r); xx++) {
      const j = at(xx, yy); if (j < 0) continue;
      const d2 = (xx + 0.5 - x) ** 2 + (yy + 0.5 - y) ** 2; if (d2 > r2) continue;
      const f = 1 - (d2 / r2) * 0.5;
      wet[j] = Math.min(1, wet[j] + soak * f);
      if (fire[j] === 1) { heat[j] -= knock * f; if (heat[j] < 0.06) stopBurning(j, burnT[j] > FUEL[type[j]].burn * 0.25); }
      else if (heat[j] > 0) heat[j] = Math.max(0, heat[j] - knock * f);
      mark(j);
    }
  }
  sim.water = water;

  // ---- pathfinding ----
  const heap = makeHeap(N * 4), gS = new Float32Array(N), from = new Int32Array(N), closed = new Uint8Array(N);
  function cost(cls, j) {
    let c = cls[fire[j] === 2 || fire[j] === 3 || brk[j] ? (type[j] === T.HOUSE ? T.HOUSE : type[j] === T.ROAD ? T.ROAD : T.NONE) : type[j]];
    if (M.bridge[j]) c = cls[T.ROAD];
    if (c >= INF) return INF;
    if (fire[j] === 1) c += 25;
    return c;
  }
  sim.moveCost = (u, j) => cost(MOVE[UNIT[u.type].move], j);
  /** A* to any cell within `near` of (tx,ty). Returns a list of [x,y] points or null. */
  function findPath(u, tx, ty, near) {
    const cls = MOVE[UNIT[u.type].move];
    let s = cellOf(u.x, u.y); if (s < 0) s = cellOf(clamp(u.x, 0, W - 0.01), clamp(u.y, 0, H - 0.01));
    gS.fill(1e9); from.fill(-1); closed.fill(0); heap.clear();
    gS[s] = 0; heap.push(s, 0);
    let goal = -1, expanded = 0;
    const n2 = near * near;
    while (heap.size) {
      const c = heap.pop(); if (closed[c]) continue; closed[c] = 1;
      const x = c % W, y = (c / W) | 0;
      const dd = (x + 0.5 - tx) ** 2 + (y + 0.5 - ty) ** 2;
      if (dd <= n2 + 0.01 && (c === s || cost(cls, c) < 20)) { goal = c; break; }
      if (++expanded > N * 2) break;
      for (const [dx, dy, d] of NB8) {
        const j = at(x + dx, y + dy); if (j < 0 || closed[j]) continue;
        const cj = cost(cls, j); if (cj >= INF) continue;
        if (dx && dy && (cost(cls, at(x + dx, y)) >= INF || cost(cls, at(x, y + dy)) >= INF)) continue;
        const ng = gS[c] + d * (cj + Math.abs(h[j] - h[c]) * 1.5);
        if (ng < gS[j]) { gS[j] = ng; from[j] = c; heap.push(j, ng + Math.max(0, Math.hypot(x + dx + 0.5 - tx, y + dy + 0.5 - ty) - near)); }
      }
    }
    if (goal < 0) return null;
    const cells = []; for (let c = goal; c >= 0; c = from[c]) { cells.push(c); if (c === s) break; }
    cells.reverse();
    const pts = cells.slice(1).map((c) => [cx(c), cy(c)]);
    // finish on the exact point when it lies inside the goal cell
    if (cellOf(tx, ty) === goal && near < 0.8) { if (pts.length) pts[pts.length - 1] = [tx, ty]; else pts.push([tx, ty]); }
    return smoothPath(u, pts);
  }
  // drop waypoints where a straight run over cells no dearer than its ends is possible
  function smoothPath(u, pts) {
    if (pts.length < 3) return pts;
    const cls = MOVE[UNIT[u.type].move], out = [];
    let ax = u.x, ay = u.y, k = 0;
    while (k < pts.length) {
      let far = k;
      for (let m = k + 1; m < Math.min(pts.length, k + 7); m++) { if (clear(cls, ax, ay, pts[m][0], pts[m][1])) far = m; else break; }
      out.push(pts[far]); ax = pts[far][0]; ay = pts[far][1]; k = far + 1;
    }
    return out;
  }
  function clear(cls, x0, y0, x1, y1) {
    const c0 = cellOf(x0, y0), lim = Math.max(c0 >= 0 ? cost(cls, c0) : 1, cost(cls, cellOf(x1, y1))) + 0.01;
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(L * 3);
    for (let s = 1; s < n; s++) { const t = s / n, j = cellOf(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t); if (j < 0 || cost(cls, j) > lim) return false; }
    return true;
  }
  /** 4-connected cells along a segment (a firebreak drawn this way has no diagonal gaps). */
  function lineCells(x0, y0, x1, y1, out = []) {
    let x = Math.floor(x0), y = Math.floor(y0); const gx = Math.floor(x1), gy = Math.floor(y1);
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x1 > x0 ? 1 : -1, sy = y1 > y0 ? 1 : -1;
    let tMaxX = dx ? ((sx > 0 ? x + 1 - x0 : x0 - x) / dx) : Infinity, tMaxY = dy ? ((sy > 0 ? y + 1 - y0 : y0 - y) / dy) : Infinity;
    const tdx = dx ? 1 / dx : Infinity, tdy = dy ? 1 / dy : Infinity;
    const push = () => { const j = at(x, y); if (j >= 0 && out[out.length - 1] !== j) out.push(j); };
    push();
    for (let guard = 0; guard < 1000 && (x !== gx || y !== gy); guard++) { if (tMaxX < tMaxY) { tMaxX += tdx; x += sx; } else { tMaxY += tdy; y += sy; } push(); }
    return out;
  }
  sim.lineCells = lineCells;

  // ---- units ----
  const callsign = {};
  function spawn(type, x, y) {
    const S = UNIT[type];
    callsign[type] = (callsign[type] || 0) + 1;
    const u = { id: sim.nextId++, type, name: `${S.name} ${callsign[type]}`, x, y, z: S.air ? 4 : 0, hd: -Math.PI / 2, path: null, pi: 0, job: null, mode: 'idle', water: S.water ?? 0, hp: S.hp, cargo: 0, t: 0, spraying: -1, sprayX: 0, sprayY: 0, moving: 0, cutting: 0, repath: 0, sel: false, lost: false, msgT: 0 };
    sim.units.push(u);
    sim.counts[type] = (sim.counts[type] || 0) + 1;
    return u;
  }
  function stagePoint(k) { const b = M.base.pad, a = k * 2.399, r = 1.2 + Math.sqrt(k) * 0.9; return [clamp(b.x + Math.cos(a) * r, 0.5, W - 0.5), clamp(b.y + Math.sin(a) * r, 0.5, H - 0.5)]; }
  for (const [k, s] of (def.start || []).entries()) {
    const [x, y] = stagePoint(k);
    const u = spawn(s, x, y); if (UNIT[s].air) u.z = 4;
  }
  const roster = Object.assign({ engine: 0, crew: 0, dozer: 0, heli: 0, bus: 0, police: 0, tanker: 0 }, def.roster || {});
  sim.roster = roster;
  sim.canDispatch = (type) => {
    if (type === 'tanker') return roster.tanker > sim.tankerUses ? (sim.tankerCd > 0 ? 'cooldown' : sim.money < TANKER.cost ? 'money' : 'ok') : 'none';
    const used = sim.pending.filter((p) => p.type === type).length + (sim.dispatched?.[type] || 0);
    if (used >= roster[type]) return 'none';
    if (sim.money < UNIT[type].cost) return 'money';
    return 'ok';
  };
  sim.dispatched = {};
  sim.dispatch = (type) => {
    if (sim.result) return null;
    const ok = sim.canDispatch(type); if (ok !== 'ok') return null;
    sim.money -= UNIT[type].cost; sim.spent += UNIT[type].cost;
    sim.dispatched[type] = (sim.dispatched[type] || 0) + 1;
    const p = { type, at: sim.t + UNIT[type].delay };
    sim.pending.push(p);
    say(`${UNIT[type].name} dispatched. On scene in ${UNIT[type].delay} s.`, 'info');
    ev({ type: 'dispatch', unit: type });
    return p;
  };
  const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
  function setJob(u, job) { u.job = job; u.mode = 'start'; u.path = null; u.spraying = -1; u.cutting = 0; u.t = 0; }
  function goTo(u, x, y, near = 0.3) {
    const S = UNIT[u.type];
    if (S.air) { u.path = [[clamp(x, 0.3, W - 0.3), clamp(y, 0.3, H - 0.3)]]; u.pi = 0; return true; }
    const p = findPath(u, x, y, near);
    if (!p) { u.path = null; return false; }
    u.path = p; u.pi = 0; u.repath = 3; return true;
  }
  /** Moves along the current path; returns true on arrival. */
  function follow(u) {
    if (!u.path) return true;
    if (u.pi >= u.path.length) { u.path = null; u.moving = 0; return true; }
    const S = UNIT[u.type], [px, py] = u.path[u.pi];
    const c = cellOf(u.x, u.y);
    let sp = S.speed;
    if (!S.air) { const k = c >= 0 ? cost(MOVE[S.move], c) : 1; sp = S.speed / Math.min(k >= INF ? 3 : k > 20 ? k - 24 : k, 8); }
    const dx = px - u.x, dy = py - u.y, d = Math.hypot(dx, dy), step = sp * DT;
    if (d > 0.001) { const a = Math.atan2(dy, dx); let da = a - u.hd; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; u.hd += da * Math.min(1, DT * (S.air ? 4 : 9)); }
    if (d <= step) { u.x = px; u.y = py; u.pi++; }
    else { u.x += (dx / d) * step; u.y += (dy / d) * step; }
    u.moving = 1;
    // re-plan now and then in case the fire has moved across the way
    if (!S.air && (u.repath -= DT) <= 0) {
      u.repath = 3;
      for (let k = u.pi; k < Math.min(u.path.length, u.pi + 6); k++) { const j = cellOf(u.path[k][0], u.path[k][1]); if (j >= 0 && fire[j] === 1) { const end = u.path[u.path.length - 1]; goTo(u, end[0], end[1], 0.6); break; } }
    }
    return false;
  }
  function nearestWater(u) {
    const S = UNIT[u.type];
    let best = null, bd = 1e9;
    if (S.air) {
      for (let i = 0; i < N; i++) if (type[i] === T.WATER && !M.bridge[i]) { const d = dist(u.x, u.y, cx(i), cy(i)); if (d < bd) { bd = d; best = [cx(i), cy(i), i]; } }
      return best;
    }
    for (const hcell of M.hydrants) { const d = dist(u.x, u.y, cx(hcell), cy(hcell)); if (d < bd) { bd = d; best = [cx(hcell), cy(hcell), hcell, 'hydrant']; } }
    // lake or river shore a truck can reach
    for (let i = 0; i < N; i++) {
      if (type[i] !== T.WATER || M.bridge[i]) continue;
      const x = i % W, y = (i / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = at(x + dx, y + dy); if (j < 0 || type[j] === T.WATER) continue; if (cost(MOVE[S.move], j) >= 20) continue; const d = dist(u.x, u.y, cx(j), cy(j)) * 1.15; if (d < bd) { bd = d; best = [cx(j), cy(j), j, 'shore']; } }
    }
    return best;
  }
  function nearestBurning(x, y, r, from) {
    let best = -1, bd = 1e9;
    for (const i of burning) { if (fire[i] !== 1) continue; const d = dist(cx(i), cy(i), x, y); if (d > r) continue; const k = from ? d + dist(cx(i), cy(i), from.x, from.y) * 0.35 : d; if (k < bd) { bd = k; best = i; } }
    return best;
  }
  sim.nearestBurning = nearestBurning;
  function done(u, text) { if (text) say(`${u.name}: ${text}`, 'info', u.x, u.y); u.job = null; u.mode = 'idle'; u.path = null; u.spraying = -1; u.cutting = 0; }
  function refillJob(u, then) { setJob(u, { kind: 'refill', then }); }
  function unitTick(u) {
    const S = UNIT[u.type], j = u.job;
    u.moving = 0; u.spraying = -1; u.cutting = 0;
    if (u.msgT > 0) u.msgT -= DT;
    // flames hurt crews and vehicles caught in them
    if (!S.air) {
      const c = cellOf(u.x, u.y);
      if (c >= 0 && fire[c] === 1 && heat[c] > 0.25) {
        u.hp -= (u.type === 'crew' ? 16 : 9) * heat[c] * DT;
        if (u.hp <= 0) { u.lost = true; sim.unitsLost++; say(`${u.name} was overrun and has been taken off the fire line.`, 'alert', u.x, u.y); ev({ type: 'lost', id: u.id }); return; }
        if (u.hp < 35 && (!j || j.kind !== 'return')) { setJob(u, { kind: 'return', forced: true }); say(`${u.name} is pulling back to the station to recover.`, 'warn', u.x, u.y); }
      }
    }
    if (!j) { u.mode = 'idle'; if (S.air) u.z = 4; return; }
    switch (j.kind) {
      case 'move': {
        if (u.mode === 'start') { if (!goTo(u, j.x, j.y, 0.3) && !goTo(u, j.x, j.y, 1.3) && !goTo(u, j.x, j.y, 2.6)) { done(u, "can't get there."); return; } u.mode = 'go'; }
        if (follow(u)) done(u);
        return;
      }
      case 'return': {
        if (u.mode === 'start') { const [sx, sy] = stagePoint(u.id % 9); j.x = sx; j.y = sy; if (!goTo(u, sx, sy, 1.2)) { u.x = sx; u.y = sy; } u.mode = 'go'; }
        if (u.mode === 'go') { if (follow(u)) u.mode = 'rest'; return; }
        u.hp = Math.min(S.hp, u.hp + 12 * DT); if (S.water) u.water = Math.min(S.water, u.water + (S.air ? 0.4 : 30) * DT);
        if (u.hp >= S.hp && (!S.water || u.water >= S.water)) done(u, j.forced ? 'back on duty.' : null);
        return;
      }
      case 'refill': {
        if (u.mode === 'start') {
          const wpt = nearestWater(u);
          if (!wpt) { done(u, 'no water source in reach.'); return; }
          j.src = wpt; if (!goTo(u, wpt[0], wpt[1], S.air ? 0.2 : 1.1)) { done(u, "can't reach water."); return; }
          u.mode = 'go';
        }
        if (u.mode === 'go') { if (follow(u)) { u.mode = 'fill'; u.t = 0; } return; }
        if (S.air) { u.z = Math.max(1.2, u.z - DT * 4); u.t += DT; if (u.t > 2.6) { u.water = 1; u.z = 4; ev({ type: 'scoop', x: u.x, y: u.y }); if (j.then) { setJob(u, j.then); } else done(u); } return; }
        u.water = Math.min(S.water, u.water + (j.src[3] === 'hydrant' ? 28 : 16) * DT);
        if (u.water >= S.water) { if (j.then) setJob(u, j.then); else done(u, 'tank full.'); }
        return;
      }
      case 'spray': { // engine
        if (u.water <= 0.5) { refillJob(u, { kind: 'spray', x: j.x, y: j.y, had: j.had }); if (u.msgT <= 0) { say(`${u.name}: tank empty, going to refill.`, 'info', u.x, u.y); u.msgT = 20; } return; }
        const range = 4.2, aim = nearestBurning(j.x, j.y, 6.5, u);
        if (aim >= 0) j.had = true;
        if (u.mode === 'start' || u.mode === 'reposition') {
          const ax = aim >= 0 ? cx(aim) : j.x, ay = aim >= 0 ? cy(aim) : j.y;
          if (dist(u.x, u.y, ax, ay) <= range - 0.5) u.mode = 'work';
          else if (goTo(u, ax, ay, range - 1.2) || goTo(u, ax, ay, range + 1.5)) u.mode = 'go';
          else { done(u, "can't get close enough."); return; }
        }
        if (u.mode === 'go') {
          if (aim >= 0 && dist(u.x, u.y, cx(aim), cy(aim)) < range - 0.5) { u.path = null; u.mode = 'work'; }
          else { if (follow(u)) u.mode = 'work'; return; }
        }
        // working: aim at the burning cell nearest the order point that is in range
        let best = -1, bd = 1e9;
        for (const i of burning) { if (fire[i] !== 1) continue; const du = dist(cx(i), cy(i), u.x, u.y); if (du > range) continue; const dj = dist(cx(i), cy(i), j.x, j.y); if (dj > 7) continue; const k = dj + du * 0.3; if (k < bd) { bd = k; best = i; } }
        if (best >= 0) {
          u.spraying = best; u.sprayX = cx(best); u.sprayY = cy(best);
          water(u.sprayX, u.sprayY, 1.3, 0.82 * DT, 0.5 * DT);
          u.water = Math.max(0, u.water - 5 * DT);
          u.hd = Math.atan2(u.sprayY - u.y, u.sprayX - u.x);
        } else if (aim >= 0) u.mode = 'reposition';
        else if (j.had) done(u, 'fire knocked down here.');
        else {
          // nothing burning at the order point: soak it to protect it, then stand by
          const tc = cellOf(j.x, j.y);
          if (tc < 0 || wet[tc] >= 0.92) done(u, 'area soaked, standing by.');
          else if (dist(u.x, u.y, j.x, j.y) > range + 0.3) u.mode = 'reposition';
          else { u.spraying = tc; u.sprayX = j.x; u.sprayY = j.y; water(j.x, j.y, 1.7, 0, 0.6 * DT); u.water = Math.max(0, u.water - 5 * DT); u.hd = Math.atan2(j.y - u.y, j.x - u.x); }
        }
        return;
      }
      case 'fight': { // hand crew beats out small flames
        const tgt = nearestBurning(j.x, j.y, 6.5, u);
        if (tgt < 0) { done(u, 'flames out here.'); return; }
        const d = dist(u.x, u.y, cx(tgt), cy(tgt));
        if (d > 1.45) {
          if (u.mode !== 'go' || !u.path || (u.t -= DT) <= 0) { if (!goTo(u, cx(tgt), cy(tgt), 1.2)) { done(u, "can't reach the flames."); return; } u.mode = 'go'; u.t = 2; }
          follow(u); return;
        }
        u.mode = 'work'; u.path = null; u.spraying = tgt; u.sprayX = cx(tgt); u.sprayY = cy(tgt); u.hd = Math.atan2(cy(tgt) - u.y, cx(tgt) - u.x);
        for (const i of burning) { if (fire[i] !== 1) continue; if (dist(cx(i), cy(i), u.x, u.y) > 1.6) continue; heat[i] -= BEAT[type[i]] * DT * 1.1; if (heat[i] < 0.06) stopBurning(i, burnT[i] > FUEL[type[i]].burn * 0.25); }
        return;
      }
      case 'drop': { // helicopter
        if (u.water < 1) { refillJob(u, { kind: 'drop', x: j.x, y: j.y }); return; }
        let aim = nearestBurning(j.x, j.y, 4.5, u);
        const ax = aim >= 0 ? cx(aim) : j.x, ay = aim >= 0 ? cy(aim) : j.y;
        // lead the target slightly so the bucket lands where the cell is
        u.path = [[ax, ay]]; u.pi = 0; u.z = Math.max(2.2, u.z - DT * 2);
        if (follow(u)) {
          water(ax, ay, 2.4, 1.3, 0.95); u.water = 0; u.z = 4; ev({ type: 'drop', x: ax, y: ay, id: u.id });
          j.drops = (j.drops || 0) + 1;
          if (nearestBurning(j.x, j.y, 5.5) < 0) { setJob(u, { kind: 'refill', then: null }); say(`${u.name}: target area is out. Refilling.`, 'info', u.x, u.y); }
        }
        return;
      }
      case 'line': { // crews and dozers cut a firebreak along a list of cells
        while (j.k < j.cells.length) { const c = j.cells[j.k]; if (brk[c] || FUEL[type[c]].k <= 0 || type[c] === T.HOUSE || fire[c] === 2) j.k++; else break; }
        if (j.k >= j.cells.length) { done(u, `${u.type === 'dozer' ? 'dozer line' : 'hand line'} finished.`); ev({ type: 'lineDone', id: u.id }); return; }
        const c = j.cells[j.k], tx = cx(c), ty = cy(c);
        if (fire[c] === 1) { j.k++; return; }
        const d = dist(u.x, u.y, tx, ty);
        if (d > 0.25) {
          if (d < 1.6 && !u.path) { u.path = [[tx, ty]]; u.pi = 0; }
          else if (!u.path) { if (!goTo(u, tx, ty, 0.2)) { j.k++; return; } }
          follow(u); return;
        }
        u.cutting = 1; u.t += DT;
        if (u.t >= S.cut * CUT_MUL[type[c]]) {
          u.t = 0; brk[c] = 1; heat[c] = 0; mark(c);
          if (u.type === 'dozer') {
            // dozers push a blade-wide line: also clear the neighbour beside the direction of travel
            const n = j.cells[j.k + 1] ?? j.cells[j.k - 1];
            if (n !== undefined) { const ddx = (n % W) - (c % W), ddy = ((n / W) | 0) - ((c / W) | 0); const side = at((c % W) + (ddy !== 0 ? 1 : 0), ((c / W) | 0) + (ddx !== 0 ? 1 : 0)); if (side >= 0 && fire[side] !== 1 && FUEL[type[side]].k > 0 && type[side] !== T.HOUSE) { brk[side] = 1; heat[side] = 0; mark(side); } }
          }
          j.k++; u.path = null;
        }
        return;
      }
      case 'evac': { // buses and police cars
        const o = houses[j.house];
        if (u.mode === 'start') {
          if (u.cargo >= S.cap) { u.mode = 'tosafe'; }
          else if (!o || o.residents <= 0 || o.state === 'lost') { if (u.cargo > 0) u.mode = 'tosafe'; else { done(u, 'nobody left to collect there.'); return; } }
          else { const dx = o.door >= 0 ? cx(o.door) : o.x, dy = o.door >= 0 ? cy(o.door) : o.y; if (!goTo(u, dx, dy, 1.2)) { done(u, "can't reach that house."); return; } u.mode = 'go'; }
          if (u.mode === 'tosafe') { const b = M.base.pad; if (!goTo(u, b.x, b.y, 1.6)) { done(u, "can't reach the station."); return; } u.mode = 'safe'; }
        }
        if (u.mode === 'go') { if (follow(u)) { u.mode = 'load'; u.t = 0; } return; }
        if (u.mode === 'load') {
          u.t += DT;
          if (u.t >= 0.4 && o.residents > 0 && u.cargo < S.cap && o.state !== 'lost') { u.t = 0; o.residents--; u.cargo++; ev({ type: 'board', id: o.id }); }
          if (o.residents <= 0 || u.cargo >= S.cap || o.state === 'lost') {
            // pick up neighbours on the way while there is room
            let next = -1, nd = 1e9;
            if (u.cargo < S.cap) for (const q of houses) { if (q.residents <= 0 || q.state === 'lost') continue; const d = dist(q.x, q.y, o.x, o.y); if (d < 6 && d < nd && !sim.units.some((v) => v !== u && v.job && v.job.kind === 'evac' && v.job.house === q.id)) { nd = d; next = q.id; } }
            if (next >= 0) { j.house = next; u.mode = 'start'; }
            else if (!u.cargo) { done(u, 'nobody left to collect there.'); return; }
            else { const b = M.base.pad; if (!goTo(u, b.x, b.y, 1.6)) { done(u, "can't reach the station."); return; } u.mode = 'safe'; if (o.residents <= 0) say(`${u.name}: house cleared, heading for the station with ${u.cargo} aboard.`, 'info', u.x, u.y); }
          }
          return;
        }
        if (u.mode === 'safe') {
          if (follow(u)) { sim.evacuated += u.cargo; if (u.cargo) say(`${u.name} dropped ${u.cargo} ${u.cargo === 1 ? 'resident' : 'residents'} at the station.`, 'good', u.x, u.y); ev({ type: 'unload', id: u.id, n: u.cargo }); u.cargo = 0; const more = houses.find((q) => q.residents > 0 && q.state !== 'lost' && dist(q.x, q.y, j.ox ?? o.x, j.oy ?? o.y) < 7); if (more) { setJob(u, { kind: 'evac', house: more.id, ox: j.ox ?? o.x, oy: j.oy ?? o.y }); } else done(u); }
          return;
        }
        return;
      }
    }
  }
  // ---- orders (from the player, the touch bar or a bot) ----
  const byId = (ids) => ids.map((id) => sim.units.find((u) => u.id === id && !u.lost)).filter(Boolean);
  const formation = (k) => { if (!k) return [0, 0]; const a = k * 2.399, r = 0.55 + Math.sqrt(k) * 0.55; return [Math.cos(a) * r, Math.sin(a) * r]; };
  sim.order = (ids, kind, x, y, extra = {}) => {
    const us = byId(ids); if (!us.length) return 0;
    let n = 0;
    us.forEach((u, k) => {
      const S = UNIT[u.type]; let job = null;
      if (kind === 'stop') { done(u); n++; return; }
      if (kind === 'return') job = { kind: 'return' };
      else if (kind === 'refill') { if (!S.water) return; job = { kind: 'refill' }; }
      else if (kind === 'move') { const [ox, oy] = formation(k); job = { kind: 'move', x: x + ox, y: y + oy }; }
      else if (kind === 'spray' && u.type === 'engine') job = { kind: 'spray', x, y };
      else if (kind === 'drop' && u.type === 'heli') job = { kind: 'drop', x, y };
      else if (kind === 'fight' && u.type === 'crew') job = { kind: 'fight', x, y };
      else if (kind === 'evac' && S.cap) job = { kind: 'evac', house: extra.house, ox: x, oy: y };
      if (job) { setJob(u, job); n++; }
    });
    return n;
  };
  /** The one-tap order: does the sensible thing for each unit at that spot. */
  sim.act = (ids, x, y) => {
    const us = byId(ids); if (!us.length) return [];
    const c = cellOf(x, y); if (c < 0) return [];
    const nearFire = nearestBurning(x, y, 2.6) >= 0, isW = type[c] === T.WATER && !M.bridge[c];
    const hyd = M.hydrants.find((hc) => dist(cx(hc), cy(hc), x, y) < 1.2);
    let house = -1, hd = 1.6;
    for (const o of houses) { const d = dist(o.x, o.y, x, y); if (d < hd && o.residents > 0) { hd = d; house = o.id; } }
    const out = [];
    us.forEach((u, k) => {
      let kind = 'move';
      if ((isW || hyd !== undefined) && UNIT[u.type].water) kind = 'refill';
      else if (house >= 0 && UNIT[u.type].cap) kind = 'evac';
      else if (nearFire && u.type === 'engine') kind = 'spray';
      else if (nearFire && u.type === 'heli') kind = 'drop';
      else if (nearFire && u.type === 'crew') kind = 'fight';
      if (kind === 'refill' && UNIT[u.type].air && !isW) kind = 'move';
      if (kind === 'refill') { setJob(u, { kind: 'refill' }); }
      else if (kind === 'evac') setJob(u, { kind: 'evac', house, ox: x, oy: y });
      else if (kind === 'move') { const [ox, oy] = formation(k); setJob(u, { kind: 'move', x: x + ox, y: y + oy }); }
      else sim.order([u.id], kind, x, y);
      out.push(kind);
    });
    return out;
  };
  /** Firebreak along a path of points, shared out between the selected crews and dozers. */
  sim.line = (ids, pts) => {
    const us = byId(ids).filter((u) => u.type === 'crew' || u.type === 'dozer'); if (!us.length || pts.length < 2) return 0;
    const cells = [];
    for (let k = 0; k < pts.length - 1; k++) lineCells(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], cells);
    const todo = cells.filter((c) => !brk[c] && FUEL[type[c]].k > 0 && type[c] !== T.HOUSE && fire[c] !== 2);
    if (!todo.length) return 0;
    // split by expected work: dozers cut much faster than crews
    const rate = (u) => 1 / UNIT[u.type].cut, total = us.reduce((s, u) => s + rate(u), 0);
    // order the units along the line by where they stand
    const proj = (u) => { let best = 0, bd = 1e9; for (let k = 0; k < cells.length; k++) { const d = dist(u.x, u.y, cx(cells[k]), cy(cells[k])); if (d < bd) { bd = d; best = k; } } return best; };
    const order = us.map((u) => [proj(u), u]).sort((a, b) => a[0] - b[0]).map((a) => a[1]);
    let k0 = 0;
    order.forEach((u, n) => {
      const share = n === order.length - 1 ? cells.length - k0 : Math.round(cells.length * rate(u) / total);
      let seg = cells.slice(k0, k0 + share); k0 += share;
      if (!seg.length) return;
      // start from the end nearest the unit
      if (dist(u.x, u.y, cx(seg[seg.length - 1]), cy(seg[seg.length - 1])) < dist(u.x, u.y, cx(seg[0]), cy(seg[0]))) seg = seg.reverse();
      setJob(u, { kind: 'line', cells: seg, k: 0, total: seg.length });
    });
    return cells.length;
  };
  /** Air tanker: a retardant line from (x0,y0) toward (x1,y1). */
  sim.tanker = (x0, y0, x1, y1) => {
    if (sim.result || sim.canDispatch('tanker') !== 'ok') return false;
    let dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
    if (L < 0.5) { dx = Math.cos(sim.weather.dir + Math.PI / 2); dy = Math.sin(sim.weather.dir + Math.PI / 2); L = 1; x0 -= dx * TANKER.len / 2; y0 -= dy * TANKER.len / 2; }
    const len = clamp(L, 6, TANKER.len); dx /= L; dy /= L;
    sim.money -= TANKER.cost; sim.spent += TANKER.cost; sim.tankerUses++; sim.tankerCd = TANKER.cooldown;
    planes.push({ x0, y0, dx, dy, len, s: -30, id: sim.nextId++, dropping: false });
    say(`Air tanker inbound with a ${Math.round(len)}-cell retardant line.`, 'info', x0, y0);
    ev({ type: 'tanker' });
    return true;
  };
  function planeTick(p) {
    p.s += TANKER.speed * DT;
    p.dropping = p.s >= 0 && p.s <= p.len;
    if (p.dropping) {
      const x = p.x0 + p.dx * p.s, y = p.y0 + p.dy * p.s;
      for (let yy = Math.floor(y - 1.3); yy <= Math.floor(y + 1.3); yy++) for (let xx = Math.floor(x - 1.3); xx <= Math.floor(x + 1.3); xx++) {
        const j = at(xx, yy); if (j < 0) continue;
        if (Math.hypot(xx + 0.5 - x, yy + 0.5 - y) > 1.25) continue;
        if (ret[j] < 1) { ret[j] = 1; wet[j] = Math.min(1, wet[j] + 0.3); mark(j); }
        if (fire[j] === 1) { heat[j] -= 0.12; if (heat[j] < 0.06) stopBurning(j, true); }
      }
    }
    return p.s < p.len + 34;
  }

  // ---- mission events and goals ----
  const cellFromRel = (e) => { let j = cellOf(e.x * W, e.y * H); if (j >= 0 && FUEL[type[j]].k > 0 && type[j] !== T.HOUSE) return j; let best = -1, bd = 1e9; for (let i = 0; i < N; i++) { if (FUEL[type[i]].k <= 0 || type[i] === T.HOUSE) continue; const d = dist(cx(i), cy(i), e.x * W, e.y * H); if (d < bd) { bd = d; best = i; } } return best; };
  sim.cellFromRel = cellFromRel;
  for (const f of def.fires || []) if (!f.t) { const j = cellFromRel(f); ignite(j); for (let k = 0; k < (f.n ?? 3); k++) { const [dx, dy] = NB8[k % 8]; ignite(at((j % W) + dx, ((j / W) | 0) + dy)); } }
  const lateFires = (def.fires || []).filter((f) => f.t).map((f) => ({ kind: 'ignite', t: f.t, x: f.x, y: f.y, warn: f.warn, done: false, warned: !f.warn, text: f.text }));
  evq.push(...lateFires); evq.sort((a, b) => a.t - b.t);
  function eventsTick() {
    for (const e of evq) {
      if (e.done) continue;
      if (!e.warned && sim.t >= e.t - e.warn) { e.warned = true; say(e.warnText || forecast(e), 'warn'); }
      if (sim.t < e.t) continue;
      e.done = true;
      const w = sim.weather;
      if (e.kind === 'wind') { if (e.dir !== undefined) w.tDir = deg(e.dir); if (e.speed !== undefined) w.tSpeed = e.speed; say(e.text || `The wind has turned: now blowing ${compass(w.tDir)} at ${Math.round(w.tSpeed)} m/s.`, 'warn'); }
      else if (e.kind === 'humid') { w.tHum = e.value; say(e.text || (e.value < w.hum ? `Dry air moving in. Humidity falling to ${e.value}%.` : `Humidity rising to ${e.value}%.`), 'warn'); }
      else if (e.kind === 'rain') { w.tRain = e.amount ?? 0.8; w.tHum = Math.max(w.tHum, 75); e.end = sim.t + (e.dur ?? 90); say(e.text || 'Rain is falling across the fire ground!', 'good'); }
      else if (e.kind === 'ignite') { const j = cellFromRel(e); if (ignite(j, 'lightning')) { for (let k = 0; k < 2; k++) ignite(at((j % W) + NB8[k][0], ((j / W) | 0) + NB8[k][1])); say(e.text || 'New fire reported!', 'alert', cx(j), cy(j)); } }
      else if (e.kind === 'msg') say(e.text, e.tone || 'info');
      else if (e.kind === 'money') { sim.money += e.amount; say(e.text || `Extra funding: $${e.amount}.`, 'good'); }
    }
    for (const e of evq) if (e.kind === 'rain' && e.end && sim.t >= e.end) { e.end = 0; sim.weather.tRain = 0; sim.weather.tHum = e.after ?? 45; say('The rain is easing off.', 'info'); }
  }
  function forecast(e) {
    const s = Math.round(e.warn);
    if (e.kind === 'wind') return `Forecast: in about ${s} s the wind will turn to blow ${compass(deg(e.dir ?? 90))}${e.speed ? ` at ${e.speed} m/s` : ''}.`;
    if (e.kind === 'rain') return `Forecast: a rain shower is due in about ${s} s.`;
    if (e.kind === 'humid') return `Forecast: ${e.value < sim.weather.hum ? 'a dry spell' : 'moister air'} arrives in about ${s} s.`;
    if (e.kind === 'ignite') return `Lightning in the area. Watch for new fires in about ${s} s.`;
    return e.text || '';
  }
  function weatherTick() {
    const w = sim.weather;
    let da = w.tDir - w.dir; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    w.dir += clamp(da, -0.12 * DT, 0.12 * DT);
    w.speed += clamp(w.tSpeed - w.speed, -0.6 * DT, 0.6 * DT);
    w.hum += clamp(w.tHum - w.hum, -1.2 * DT, 1.2 * DT);
    w.rain += clamp(w.tRain - w.rain, -0.05 * DT, 0.05 * DT);
    w.gust = 0.12 * Math.sin(sim.t * 0.41 + seed) * Math.sin(sim.t * 0.093 + 1.3);
  }
  // goals: primary ones must all hold; bonus ones add stars
  const G = def.goals || [{ kind: 'houses', pct: 80 }];
  const B = def.bonus || [];
  const total = houses.filter((o) => o.kind !== 'barn').length;
  const residents0 = houses.reduce((s, o) => s + o.residents, 0);
  sim.residents0 = residents0; sim.housesTotal = total;
  const lost = () => houses.filter((o) => o.kind !== 'barn' && o.state === 'lost').length;
  const burntCount = () => { let n = 0; for (let i = 0; i < N; i++) if (fire[i] === 2 || fire[i] === 3) n++; return n; };
  const limit = def.limit ?? 900;
  function goalText(g) {
    if (g.kind === 'houses') return g.pct >= 100 ? 'Save every home' : `Save at least ${g.pct}% of homes`;
    if (g.kind === 'evac') return 'Evacuate every resident';
    if (g.kind === 'contain') return `Put the fire out by ${fmt(g.t)}`;
    if (g.kind === 'area') return `Keep burnt land under ${g.pct}%`;
    if (g.kind === 'spend') return g.max ? `Spend no more than $${g.max.toLocaleString('en')}` : 'Win without calling in extra units';
    if (g.kind === 'protect') return `Save ${g.name || 'the lodge'}`;
    if (g.kind === 'noloss') return 'Lose no crews or vehicles';
    return g.kind;
  }
  sim.goalText = goalText;
  function goalState(g, final) { // 'ok' | 'fail' | 'open'
    if (g.kind === 'houses') { const allowed = Math.floor(total * (1 - g.pct / 100) + 1e-6); return lost() > allowed ? 'fail' : final ? 'ok' : 'open'; }
    if (g.kind === 'evac') return sim.caught > 0 ? 'fail' : houses.every((o) => o.residents === 0) && sim.units.every((u) => !u.cargo) ? 'ok' : final ? 'ok' : 'open';
    if (g.kind === 'contain') return sim.firstOut >= 0 && sim.firstOut <= g.t ? 'ok' : sim.t > g.t ? 'fail' : 'open';
    if (g.kind === 'area') return burntCount() / burnableCount * 100 > g.pct ? 'fail' : final ? 'ok' : 'open';
    if (g.kind === 'spend') return sim.spent > g.max ? 'fail' : final ? 'ok' : 'open';
    if (g.kind === 'protect') { const o = houses.find((q) => q.kind === (g.house || 'lodge')); return !o || o.state === 'lost' ? 'fail' : final ? 'ok' : 'open'; }
    if (g.kind === 'noloss') return sim.unitsLost > 0 ? 'fail' : final ? 'ok' : 'open';
    return 'open';
  }
  sim.goals = G.map((g) => ({ ...g, text: goalText(g), state: 'open', primary: true })).concat(B.map((g) => ({ ...g, text: goalText(g), state: 'open', primary: false })));
  function goalsTick() {
    const out = burning.length === 0 && embers.length === 0 && !evq.some((e) => !e.done && e.kind === 'ignite');
    if (out && sim.firstOut < 0) sim.firstOut = sim.t;
    if (!out) sim.firstOut = -1;
    const evacPending = houses.some((o) => o.residents > 0 && o.state !== 'lost') || sim.units.some((u) => u.cargo > 0);
    const final = out && !(G.some((g) => g.kind === 'evac') && evacPending);
    for (const g of sim.goals) g.state = goalState(g, final);
    const failed = sim.goals.find((g) => g.primary && g.state === 'fail');
    if (failed) return finish('fail', failed.kind === 'houses' ? 'Too many homes were lost.' : failed.kind === 'evac' ? 'Residents were caught by the fire.' : failed.kind === 'contain' ? 'The fire was still burning at the deadline.' : failed.kind === 'protect' ? `${failed.name || 'The lodge'} burnt down.` : failed.kind === 'noloss' ? 'A unit was lost.' : 'An objective failed.');
    if (final) return finish('win', 'Fire out. All units, stand down.');
    if (sim.t >= limit) return finish('fail', 'Time ran out with the fire still burning.');
  }
  function finish(res, why) {
    if (sim.result) return;
    sim.result = res; sim.reason = why;
    if (res === 'win') { for (const g of sim.goals) if (g.state === 'open') g.state = 'ok'; sim.stars = 1 + sim.goals.filter((g) => !g.primary && g.state === 'ok').length; }
    else sim.stars = 0;
    sim.stats = summary();
    say(res === 'win' ? 'Fire out. Mission complete.' : `Mission failed: ${why}`, res === 'win' ? 'good' : 'alert');
    ev({ type: 'end', result: res });
  }
  function summary() {
    const burnt = burntCount();
    return { time: sim.t, burntPct: Math.round(burnt / burnableCount * 1000) / 10, burnt, houses: total, saved: total - lost(), lost: lost(), residents: sim.residents0, evacuated: sim.evacuated, caught: sim.caught, spent: sim.spent, unitsLost: sim.unitsLost, peak: sim.peakBurning };
  }
  sim.summary = summary;
  sim.limit = limit;
  sim.fmt = fmt;

  // ---- the step ----
  sim.stepOnce = () => {
    if (sim.result) return;
    sim.step++; sim.t = Math.round(sim.step * DT * 1000) / 1000;
    weatherTick(); eventsTick();
    if (sim.tankerCd > 0) sim.tankerCd = Math.max(0, sim.tankerCd - DT);
    for (let k = sim.pending.length - 1; k >= 0; k--) {
      const p = sim.pending[k]; if (sim.t < p.at) continue;
      sim.pending.splice(k, 1);
      const e = M.base.entry, u = spawn(p.type, e.x, e.y);
      const [sx, sy] = stagePoint(sim.units.length % 9);
      setJob(u, { kind: 'move', x: sx, y: sy });
      say(`${u.name} is on scene.`, 'good', e.x, e.y); ev({ type: 'arrive', id: u.id });
    }
    for (const u of sim.units) if (!u.lost) unitTick(u);
    if (sim.units.some((u) => u.lost)) sim.units = sim.units.filter((u) => !u.lost);
    for (let k = planes.length - 1; k >= 0; k--) if (!planeTick(planes[k])) planes.splice(k, 1);
    emberTick();
    if (sim.step % FIRE_EVERY === 0) fireTick();
    if (sim.step % 10 === 0) { goalsTick(); threat(); }
  };
  sim.run = (sec) => { const n = Math.round(sec / DT); for (let k = 0; k < n && !sim.result; k++) sim.stepOnce(); };
  // houses with flames nearby get flagged for the view and the bots
  function threat() {
    for (const o of houses) o.threat = 0;
    for (const i of burning) { const x = cx(i), y = cy(i); for (const o of houses) { if (o.state === 'lost') continue; const d = dist(x, y, o.x, o.y); if (d < 9) o.threat = Math.max(o.threat, 1 - d / 9); } }
  }
  sim.burningList = () => burning;
  sim.takeDirty = () => { const out = dirty.splice(0); for (const i of out) dirtyF[i] = 0; return out; };
  sim.takeEvents = () => events.splice(0);
  sim.isOut = () => burning.length === 0 && embers.length === 0;
  sim.hash = () => { let a = 2166136261 >>> 0; for (let i = 0; i < N; i++) { a ^= fire[i] * 31 + brk[i] * 7 + (Math.round(heat[i] * 50) & 255); a = Math.imul(a, 16777619) >>> 0; } return a.toString(16); };
  sim.counts2 = () => { let b = 0, bn = 0, br = 0, out = 0; for (let i = 0; i < N; i++) { if (fire[i] === 1) b++; else if (fire[i] === 2) bn++; else if (fire[i] === 3) out++; if (brk[i]) br++; } return { burning: b, burnt: bn, out, breaks: br }; };
  sim.check = () => { // NaN guard for tests
    for (const u of sim.units) if (![u.x, u.y, u.hd, u.hp, u.water].every(Number.isFinite)) return 'unit ' + u.name;
    for (let i = 0; i < N; i++) if (!Number.isFinite(heat[i]) || !Number.isFinite(wet[i]) || !Number.isFinite(ret[i])) return 'cell ' + i;
    const w = sim.weather; if (![w.dir, w.speed, w.hum, w.rain].every(Number.isFinite)) return 'weather';
    return null;
  };
  // the fire has a head start before the first units roll
  if (def.preburn) {
    const n = Math.round(def.preburn / FDT);
    sim.preburning = true;
    const near = (i) => houses.some((o) => Math.abs(o.x - cx(i)) < 9 && Math.abs(o.y - cy(i)) < 9);
    for (let k = 0; k < n; k++) { weatherTick(); fireTick(); for (let e = 0; e < FIRE_EVERY; e++) emberTick(); if (burning.some(near)) break; }
    sim.preburning = false;
  }
  // people closest to the flames have already left by the time the first units arrive
  for (const o of houses) {
    if (!o.residents) continue;
    if (burning.some((i) => Math.hypot(cx(i) - o.x, cy(i) - o.y) < (def.selfEvac ?? 14))) o.residents = 0;
  }
  sim.residents0 = houses.reduce((s, o) => s + o.residents, 0);
  {
    log.length = 0; events.length = 0;
  }
  threat();
  return sim;
}
export function fmt(t) { t = Math.max(0, Math.floor(t)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; }
