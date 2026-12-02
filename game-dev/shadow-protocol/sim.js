// The Shadow Protocol simulation: a tile map with walls, doors, vents and
// hiding spots; guards on patrol routes who see in cones (blocked by walls,
// shortened by darkness), hear noise, grow suspicious, search and raise the
// alarm; sweeping cameras, laser tripwires, keycards, terminals, disguises,
// thrown coins, takedowns and hidden bodies. A fixed 1/30 s step, seeded and
// deterministic, with no drawing code, so bots can run it fast.
import { rng, clamp, makeHeap } from './util.js';

export const DT = 1 / 30;
export const T = { VOID: 0, FLOOR: 1, WALL: 2, DOOR: 3, LOCK: 4, GRATE: 5, DUCT: 6, HIDE: 7, CUPBOARD: 8, PILLAR: 9, GLASS: 10, TABLE: 11, LAMP: 12, EXIT: 13, RESTRICT: 14, WATER: 15, RUG: 16 };
const BLOCK_VIEW = new Uint8Array(32); for (const t of [T.VOID, T.WALL, T.DUCT, T.PILLAR, T.CUPBOARD]) BLOCK_VIEW[t] = 1;
const WALK_P = new Uint8Array(32); for (const t of [T.FLOOR, T.DOOR, T.GRATE, T.DUCT, T.HIDE, T.EXIT, T.RESTRICT, T.RUG, T.LOCK]) WALK_P[t] = 1;
const WALK_G = new Uint8Array(32); for (const t of [T.FLOOR, T.DOOR, T.GRATE, T.HIDE, T.EXIT, T.RESTRICT, T.RUG, T.LOCK]) WALK_G[t] = 1;
export const SPEED = { sneak: 2.2, run: 4.4, duct: 1.5, drag: 1.3, patrol: 1.5, investigate: 2.3, hunt: 3.2, chase: 3.7 };
const VIEW = { range: 7.5, fov: 0.72, near: 1.7, nearFov: 1.9 }; // fov: half-angle in radians
const ALARM_TIME = 30;
export const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

export function createSim(L, opts = {}) {
  const W = L.W, H = L.H, N = W * H, tile = L.tiles.slice();
  const R = rng((L.seed ?? 1) * 7919 + 13);
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x);
  const tileAt = (x, y) => { const i = at(Math.floor(x), Math.floor(y)); return i < 0 ? T.VOID : tile[i]; };
  const light = L.light; // 0..1 per tile, from the lamps
  const lightAt = (x, y) => { const i = at(Math.floor(x), Math.floor(y)); return i < 0 ? 0 : light[i]; };
  const doors = new Map(); for (const d of L.doors) doors.set(d.y * W + d.x, { ...d, open: 0, unlocked: !d.lock });
  const sim = {
    L, W, H, N, tile, light, doors, t: 0, step: 0, result: null, reason: '', events: [],
    player: { x: L.start.x + 0.5, y: L.start.y + 0.5, hd: L.start.hd ?? -Math.PI / 2, running: false, moving: 0, hidden: false, hideAt: -1, duct: false, disguise: null, keys: new Set(), coins: L.coins ?? 3, carry: -1, stepT: 0 },
    guards: L.guards.map((g, k) => newGuard(g, k)),
    cameras: L.cameras.map((c) => ({ ...c, a: c.a0, dir: 1, meter: 0, offUntil: 0, range: c.range ?? 8, fov: c.fov ?? 0.4, speed: c.speed ?? 0.45, pause: 0 })),
    lasers: L.lasers.map((l) => ({ ...l, on: true })),
    terminals: L.terminals.map((t) => ({ ...t, used: false })),
    items: L.items.map((it) => ({ ...it, taken: false })),
    alarm: 0, alarms: 0, lastKnown: null, reinforced: false, maxMeter: 0, takedowns: 0, bodiesFound: 0, lasersTripped: 0, hack: null, thrown: [], log: [],
    collected: 0, needed: L.items.filter((i) => i.kind === 'goal').length,
  };
  function newGuard(g, k) {
    const r = g.route.map(([x, y, w = 0, f]) => ({ x: x + 0.5, y: y + 0.5, w, f: f === undefined ? null : f }));
    return { id: k, x: r[0].x, y: r[0].y, hd: r[0].f ?? 0, route: r, ri: 0, waitT: r[0].w, state: 'patrol', meter: 0, faction: g.faction || 'security', ko: false, stashed: false, stripped: false, path: null, pi: 0, tx: 0, ty: 0, searchT: 0, lost: 0, lookT: 0, look: 0, seen: false, foundT: 0, speedK: g.speed ?? 1, moving: 0, extra: !!g.extra };
  }
  const ev = (e) => { sim.events.push(e); if (sim.events.length > 200) sim.events.splice(0, sim.events.length - 200); };
  const say = (text, kind = 'info') => { sim.log.push({ t: sim.t, text, kind }); if (sim.log.length > 40) sim.log.shift(); ev({ type: 'msg', text, kind }); };
  sim.say = say;
  // ---- tiles ----
  function doorOpen(i) { const d = doors.get(i); return d && d.open > 0; }
  function blocksView(i) {
    const t = tile[i];
    if (BLOCK_VIEW[t]) return true;
    if ((t === T.DOOR || t === T.LOCK) && !doorOpen(i)) return true;
    return false;
  }
  function walkP(i) { if (i < 0) return false; const t = tile[i]; if (!WALK_P[t]) return false; if (t === T.LOCK) { const d = doors.get(i); return d.unlocked || (d.lock && sim.player.keys.has(d.lock)); } return true; }
  function walkG(i) { return i >= 0 && WALK_G[tile[i]] === 1; }
  sim.walkP = walkP; sim.walkG = walkG; sim.at = at; sim.tileAt = tileAt; sim.lightAt = lightAt;
  /** Line of sight between two points over the tile grid (Amanatides and Woo). */
  function los(x0, y0, x1, y1) {
    let x = Math.floor(x0), y = Math.floor(y0); const gx = Math.floor(x1), gy = Math.floor(y1);
    const dx = x1 - x0, dy = y1 - y0, sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1;
    let tMaxX = dx ? ((sx > 0 ? x + 1 - x0 : x0 - x) / Math.abs(dx)) : Infinity, tMaxY = dy ? ((sy > 0 ? y + 1 - y0 : y0 - y) / Math.abs(dy)) : Infinity;
    const tdx = dx ? 1 / Math.abs(dx) : Infinity, tdy = dy ? 1 / Math.abs(dy) : Infinity;
    for (let guard = 0; guard < 80 && (x !== gx || y !== gy); guard++) {
      if (tMaxX < tMaxY) { tMaxX += tdx; x += sx; } else { tMaxY += tdy; y += sy; }
      if (x === gx && y === gy) break;
      const i = at(x, y); if (i < 0 || blocksView(i)) return false;
    }
    return true;
  }
  sim.los = los;
  /** How far a guard can see toward a point, and whether it can. */
  function canSee(ex, ey, hd, tx, ty, range = VIEW.range, fov = VIEW.fov) {
    const dx = tx - ex, dy = ty - ey, d = Math.hypot(dx, dy);
    const lr = range * (0.5 + 0.5 * lightAt(tx, ty));
    if (d > lr && d > VIEW.near) return 0;
    const da = Math.abs(wrap(Math.atan2(dy, dx) - hd));
    const inCone = da <= fov && d <= lr, inNear = d <= VIEW.near && da <= VIEW.nearFov;
    if (!inCone && !inNear) return 0;
    if (!los(ex, ey, tx, ty)) return 0;
    return d;
  }
  sim.canSee = canSee;
  // ---- pathfinding (8-way, no corner cutting) ----
  const heap = makeHeap(N * 4), gS = new Float32Array(N), from = new Int32Array(N), closed = new Uint8Array(N);
  function path(x0, y0, x1, y1, walk) {
    const s = at(Math.floor(x0), Math.floor(y0)), g = at(Math.floor(x1), Math.floor(y1));
    if (s < 0 || g < 0) return null;
    if (s === g) return [[x1, y1]];
    gS.fill(1e9); from.fill(-1); closed.fill(0); heap.clear(); gS[s] = 0; heap.push(s, 0);
    const gx = g % W, gy = (g / W) | 0;
    while (heap.size) {
      const c = heap.pop(); if (closed[c]) continue; closed[c] = 1; if (c === g) break;
      const cx = c % W, cy = (c / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const j = at(cx + dx, cy + dy); if (j < 0 || closed[j] || !walk(j)) continue;
        if (dx && dy && (!walk(at(cx + dx, cy)) || !walk(at(cx, cy + dy)))) continue;
        const ng = gS[c] + (dx && dy ? 1.414 : 1);
        if (ng < gS[j]) { gS[j] = ng; from[j] = c; heap.push(j, ng + Math.hypot(cx + dx - gx, cy + dy - gy)); }
      }
    }
    if (from[g] < 0) return null;
    const out = []; for (let c = g; c !== s && c >= 0; c = from[c]) out.push([(c % W) + 0.5, ((c / W) | 0) + 0.5]);
    out.reverse(); out[out.length - 1] = [x1, y1];
    return out;
  }
  sim.path = (x0, y0, x1, y1, who = 'guard') => path(x0, y0, x1, y1, who === 'guard' ? walkG : walkP);

  // ---- guards ----
  function goTo(g, x, y) { g.path = path(g.x, g.y, x, y, walkG); g.pi = 0; g.tx = x; g.ty = y; return !!g.path; }
  function moveGuard(g, sp) {
    g.moving = 0;
    if (!g.path || g.pi >= g.path.length) return true;
    const [px, py] = g.path[g.pi], dx = px - g.x, dy = py - g.y, d = Math.hypot(dx, dy), st = sp * DT;
    if (d > 0.001) turn(g, Math.atan2(dy, dx), 6);
    if (d <= st) { g.x = px; g.y = py; g.pi++; } else { g.x += (dx / d) * st; g.y += (dy / d) * st; }
    g.moving = 1;
    return g.pi >= g.path.length;
  }
  function turn(g, a, rate) { const da = wrap(a - g.hd); g.hd = wrap(g.hd + clamp(da, -rate * DT, rate * DT)); }
  /** Moves a guard one step. `perceive` false is used by forecasts: pure routine, no senses. */
  function guardStep(g, perceive, rand = R) {
    if (g.ko) return;
    const st = g.state;
    if (st === 'patrol') {
      const wp = g.route[g.ri];
      if (g.waitT > 0) {
        g.waitT -= DT;
        if (wp.f !== null) turn(g, wp.f + (wp.w > 2.5 ? Math.sin((sim.t + g.id) * 0.9) * 0.6 : 0), 3);
        if (g.waitT <= 0) { g.ri = (g.ri + 1) % g.route.length; const n = g.route[g.ri]; g.path = path(g.x, g.y, n.x, n.y, walkG); g.pi = 0; }
        return;
      }
      if (!g.path) { const n = g.route[g.ri]; g.path = path(g.x, g.y, n.x, n.y, walkG); g.pi = 0; if (!g.path) { g.waitT = 1; return; } }
      if (moveGuard(g, SPEED.patrol * g.speedK)) { g.path = null; g.waitT = Math.max(0.001, g.route[g.ri].w); if (g.route.length === 1) g.waitT = 1e9; }
      return;
    }
    if (st === 'distracted' || st === 'investigate') {
      if (!g.path && !goTo(g, g.tx, g.ty)) { g.state = 'search'; g.searchT = 4; g.look = g.hd; return; }
      if (moveGuard(g, st === 'distracted' ? SPEED.investigate * 0.85 : SPEED.investigate) || Math.hypot(g.x - g.tx, g.y - g.ty) < 0.6) { g.state = 'search'; g.searchT = 4.5; g.look = g.hd; g.path = null; }
      return;
    }
    if (st === 'search') {
      g.searchT -= DT; turn(g, g.look + Math.sin(g.searchT * 1.6) * 1.3, 2.5);
      if (g.searchT <= 0) { g.state = 'return'; g.path = null; }
      return;
    }
    if (st === 'return') {
      const wp = g.route[g.ri];
      if (!g.path && !goTo(g, wp.x, wp.y)) { g.state = 'patrol'; g.waitT = 1; return; }
      if (moveGuard(g, SPEED.patrol * g.speedK)) { g.state = 'patrol'; g.path = null; g.waitT = Math.max(0.001, wp.w); if (g.route.length === 1) g.waitT = 1e9; }
      return;
    }
    if (st === 'suspicious') { turn(g, Math.atan2(g.ty - g.y, g.tx - g.x), 3); g.moving = 0; return; }
    if (st === 'alert') {
      const p = sim.player;
      if (perceive && g.seen) { if (!g.path || g.repath-- <= 0) { goTo(g, p.x, p.y); g.repath = 6; } }
      else if (!g.path) goTo(g, g.tx, g.ty);
      moveGuard(g, SPEED.chase);
      return;
    }
    if (st === 'hunt') {
      if (!g.path || g.pi >= g.path.length) {
        // search near the last known position
        const lk = sim.lastKnown || { x: g.x, y: g.y };
        for (let k = 0; k < 12; k++) { const x = lk.x + (rand() - 0.5) * 9, y = lk.y + (rand() - 0.5) * 9; if (walkG(at(Math.floor(x), Math.floor(y))) && goTo(g, Math.floor(x) + 0.5, Math.floor(y) + 0.5)) break; }
      }
      moveGuard(g, SPEED.hunt);
      if (!g.moving) turn(g, g.hd + 2, 2);
    }
  }
  function perceive(g) {
    if (g.ko) return;
    const p = sim.player;
    g.seen = false;
    // the intruder
    let vis = 0;
    if (!p.hidden && !p.duct) vis = canSee(g.x, g.y, g.hd, p.x, p.y);
    if (p.hidden && (g.state === 'hunt' || g.state === 'alert') && Math.hypot(g.x - p.x, g.y - p.y) < 0.95) { g.foundT += DT; if (g.foundT > 1.2) return caught(g); } else g.foundT = 0;
    if (vis) {
      const d = vis, lit = lightAt(p.x, p.y);
      const restricted = tileAt(p.x, p.y) === T.RESTRICT;
      const odd = p.running || p.carry >= 0 || sim.hack || p.duct;
      let rate = 1.15 * (0.45 + 0.55 * lit) * (d < 2.5 ? 2.2 : 1) * (p.running ? 1.4 : 1);
      if (p.disguise && p.disguise === g.faction && !restricted && !odd) rate = d < 2.0 ? 0.35 : 0;
      if (sim.alarm > 0) rate *= p.disguise === g.faction && d > 3 ? 0.3 : 2;
      if (rate > 0) { g.meter = Math.min(1, g.meter + rate * DT); g.tx = p.x; g.ty = p.y; g.seen = true; }
    } else if (g.state !== 'alert') g.meter = Math.max(0, g.meter - 0.2 * DT);
    if (g.seen) sim.maxMeter = Math.max(sim.maxMeter, g.meter);
    // a body on the floor
    for (const b of sim.guards) {
      if (!b.ko || b.stashed || b === g || b.found) continue;
      if (p.carry === b.id) continue;
      if (canSee(g.x, g.y, g.hd, b.x, b.y, VIEW.range * 0.8)) { b.found = true; sim.bodiesFound++; say('A guard has found a body!', 'alert'); g.state = 'alert'; g.tx = b.x; g.ty = b.y; g.path = null; raise(b.x, b.y, 'body'); return; }
    }
    // state changes from what it sees
    const st = g.state;
    if (g.meter >= 1 && st !== 'alert') { g.state = 'alert'; g.path = null; g.lost = 0; raise(p.x, p.y, 'seen'); ev({ type: 'spotted', id: g.id }); return; }
    if (st === 'alert') {
      if (g.seen) { g.lost = 0; sim.lastKnown = { x: p.x, y: p.y }; sim.alarm = ALARM_TIME; if (Math.hypot(g.x - p.x, g.y - p.y) < 0.8) return caught(g); }
      else { g.lost += DT; if (g.lost > 2.5) { g.state = 'hunt'; g.path = null; } }
      return;
    }
    if (g.meter >= 0.3 && (st === 'patrol' || st === 'return' || st === 'search' || st === 'distracted' || st === 'investigate') && g.seen) { if (st !== 'suspicious') ev({ type: 'suspicious', id: g.id }); g.state = 'suspicious'; g.path = null; return; }
    if (st === 'suspicious' && !g.seen && g.meter < 0.28) { g.state = 'investigate'; g.path = null; }
    else if (st === 'suspicious' && !g.seen) { g.susT = (g.susT || 0) + DT; if (g.susT > 1.2) { g.susT = 0; g.state = 'investigate'; g.path = null; } }
  }
  function caught(g) { if (sim.result) return; sim.result = 'caught'; sim.reason = 'You were caught.'; ev({ type: 'caught', id: g.id }); say('Caught!', 'alert'); }
  function raise(x, y, why) {
    sim.lastKnown = { x, y };
    if (sim.alarm <= 0) { sim.alarms++; say(why === 'laser' ? 'Laser tripped! Alarm!' : why === 'camera' ? 'A camera spotted you! Alarm!' : why === 'body' ? 'Alarm! They found a body.' : 'You have been spotted! Alarm!', 'alert'); ev({ type: 'alarm', why }); }
    sim.alarm = ALARM_TIME;
    for (const g of sim.guards) if (!g.ko && g.state !== 'alert') { g.state = 'hunt'; g.path = null; }
    if (!sim.reinforced && L.reinforce) {
      sim.reinforced = true;
      for (const r of L.reinforce) { const g = newGuard({ route: [[r[0], r[1], 1e9]], faction: 'security', extra: true }, sim.guards.length); g.state = 'hunt'; sim.guards.push(g); }
      say('Reinforcements are on their way in.', 'warn');
    }
  }
  sim.raise = raise;
  /** A noise draws unaware guards to it. */
  function noise(x, y, r, kind) {
    ev({ type: 'noise', x, y, r, kind });
    for (const g of sim.guards) {
      if (g.ko || g.state === 'alert' || g.state === 'hunt') continue;
      const d = Math.hypot(g.x - x, g.y - y);
      if (d > r || (!los(g.x, g.y, x, y) && d > r * 0.55)) continue;
      g.state = kind === 'coin' ? 'distracted' : 'investigate'; g.tx = x; g.ty = y; g.path = null;
      g.meter = Math.max(g.meter, kind === 'coin' ? 0.05 : 0.15);
      ev({ type: 'hear', id: g.id });
    }
  }
  sim.noise = noise;
  // ---- cameras and lasers ----
  function camStep(c) {
    if (sim.t < c.offUntil) { c.meter = 0; return; }
    if (c.pause > 0) c.pause -= DT;
    else { c.a += c.dir * c.speed * DT; if (c.a > c.a1) { c.a = c.a1; c.dir = -1; c.pause = 1; } else if (c.a < c.a0) { c.a = c.a0; c.dir = 1; c.pause = 1; } }
  }
  function camPerceive(c) {
    if (sim.t < c.offUntil) return;
    const p = sim.player;
    const vis = !p.hidden && !p.duct && p.disguise !== 'security' && canSee(c.x, c.y, c.a, p.x, p.y, c.range, c.fov);
    if (vis) { c.meter = Math.min(1, c.meter + 1.25 * (0.45 + 0.55 * lightAt(p.x, p.y)) * (sim.alarm > 0 ? 2 : 1) * DT); sim.maxMeter = Math.max(sim.maxMeter, c.meter); if (c.meter >= 1) { raise(p.x, p.y, 'camera'); c.meter = 0.6; } }
    else c.meter = Math.max(0, c.meter - 0.35 * DT);
    for (const b of sim.guards) if (b.ko && !b.stashed && !b.found && p.carry !== b.id && canSee(c.x, c.y, c.a, b.x, b.y, c.range, c.fov)) { b.found = true; sim.bodiesFound++; raise(b.x, b.y, 'body'); }
  }
  function laserStep(l) {
    if (!l.on) return;
    const p = sim.player; if (p.duct) return;
    const dx = l.x1 - l.x0, dy = l.y1 - l.y0, L2 = dx * dx + dy * dy || 1, t = clamp(((p.x - l.x0) * dx + (p.y - l.y0) * dy) / L2, 0, 1);
    if (Math.hypot(l.x0 + dx * t - p.x, l.y0 + dy * t - p.y) < 0.28) { if (!l.trip) { l.trip = true; sim.lasersTripped++; raise(p.x, p.y, 'laser'); ev({ type: 'laser' }); } }
    else l.trip = false;
  }
  // ---- the player ----
  const PR = 0.3;
  function blockedP(x, y) {
    for (let ty = Math.floor(y - PR); ty <= Math.floor(y + PR); ty++) for (let tx = Math.floor(x - PR); tx <= Math.floor(x + PR); tx++) {
      const i = at(tx, ty); if (walkP(i)) continue;
      const cx = clamp(x, tx, tx + 1), cy = clamp(y, ty, ty + 1);
      if ((cx - x) ** 2 + (cy - y) ** 2 < PR * PR) return true;
    }
    return false;
  }
  function playerStep(inp) {
    const p = sim.player;
    p.moving = 0;
    if (sim.hack) return;
    let mx = inp.mx || 0, my = inp.my || 0; const m = Math.hypot(mx, my);
    if (m > 1) { mx /= m; my /= m; }
    if (p.hidden) { if (m > 0.5) unhide(); else return; }
    const ti = tileAt(p.x, p.y);
    p.duct = ti === T.DUCT;
    p.running = !!inp.run && m > 0.1 && !p.duct && p.carry < 0;
    const sp = p.duct ? SPEED.duct : p.carry >= 0 ? SPEED.drag : p.running ? SPEED.run : SPEED.sneak;
    if (m > 0.05) {
      const dx = mx * sp * DT, dy = my * sp * DT;
      if (!blockedP(p.x + dx, p.y)) p.x += dx; else if (!blockedP(p.x + dx, p.y - Math.sign(dy || 1) * 0.02)) { /* slide */ }
      if (!blockedP(p.x, p.y + dy)) p.y += dy;
      turnP(p, Math.atan2(my, mx));
      p.moving = m;
      // guards are solid
      for (const g of sim.guards) { if (g.ko && !g.stashed) continue; if (g.stashed) continue; const ddx = p.x - g.x, ddy = p.y - g.y, d = Math.hypot(ddx, ddy); if (d < 0.55 && d > 0.001) { const k = (0.55 - d) / d; if (!blockedP(p.x + ddx * k, p.y + ddy * k)) { p.x += ddx * k; p.y += ddy * k; } } }
      if (p.running && (p.stepT -= DT) <= 0) { p.stepT = 0.4; noise(p.x, p.y, 4.5, 'steps'); }
    } else if (inp.face !== undefined) turnP(p, inp.face);
    if (p.carry >= 0) { const b = sim.guards[p.carry]; b.x = p.x - Math.cos(p.hd) * 0.55; b.y = p.y - Math.sin(p.hd) * 0.55; }
    // walk over pickups
    for (const it of sim.items) if (!it.taken && (it.kind === 'key' || it.kind === 'coin') && Math.hypot(it.x + 0.5 - p.x, it.y + 0.5 - p.y) < 0.6) take(it);
    // exit
    if (tileAt(p.x, p.y) === T.EXIT && sim.collected >= sim.needed && p.carry < 0) finish();
  }
  function turnP(p, a) { const da = wrap(a - p.hd); p.hd = wrap(p.hd + clamp(da, -14 * DT, 14 * DT)); }
  function take(it) {
    const p = sim.player; it.taken = true;
    if (it.kind === 'key') { p.keys.add(it.color); say(`Picked up the ${it.color} keycard.`, 'good'); }
    else if (it.kind === 'coin') { p.coins += it.n ?? 2; say(`Picked up ${it.n ?? 2} coins.`, 'good'); }
    else if (it.kind === 'uniform') { p.disguise = it.faction; say(`You are wearing a ${FACTION[it.faction]} uniform. ${FACTION[it.faction][0].toUpperCase() + FACTION[it.faction].slice(1)} staff will not look twice, unless you get close or act oddly.`, 'good'); }
    else if (it.kind === 'goal') { sim.collected++; say(sim.collected >= sim.needed ? `${it.name || 'Objective'} secured. Get to the exit.` : `${it.name || 'Objective'} secured.`, 'good'); }
    else if (it.kind === 'optional') say(`${it.name || 'Bonus objective'}: done.`, 'good');
    ev({ type: 'take', kind: it.kind });
  }
  function hide(i) { const p = sim.player; p.hidden = true; p.hideAt = i; p.x = (i % W) + 0.5; p.y = ((i / W) | 0) + 0.5; ev({ type: 'hide' }); }
  function unhide() { const p = sim.player; p.hidden = false; p.hideAt = -1; ev({ type: 'unhide' }); }
  /** What E would do right now. */
  function prompt() {
    const p = sim.player;
    if (sim.result) return null;
    if (sim.hack) return { kind: 'cancel', text: 'Stop hacking' };
    if (p.hidden) return { kind: 'unhide', text: 'Leave the hiding place' };
    const near = (x, y, r = 1.15) => Math.hypot(x + 0.5 - p.x, y + 0.5 - p.y) < r;
    if (p.carry >= 0) {
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = at(Math.floor(p.x) + dx, Math.floor(p.y) + dy); if (i >= 0 && tile[i] === T.CUPBOARD && near(i % W, (i / W) | 0, 1.55)) return { kind: 'stash', text: 'Hide the body in the cupboard', i }; }
      return { kind: 'drop', text: 'Put the body down' };
    }
    for (const it of sim.items) if (!it.taken && (it.kind === 'goal' || it.kind === 'optional' || it.kind === 'uniform') && near(it.x, it.y, it.kind === 'uniform' ? 1.15 : 1.6)) return { kind: 'take', it, text: it.kind === 'uniform' ? `Put on the ${FACTION[it.faction]} uniform` : it.kind === 'goal' ? `Take ${it.name || 'the objective'}` : `${it.verb || 'Take'} ${it.name || 'it'}` };
    for (const tm of sim.terminals) if (!tm.used && near(tm.x, tm.y, 1.6)) return { kind: 'hack', tm, text: `Hack the terminal: ${tm.label || 'override'}` };
    for (const g of sim.guards) {
      if (!g.ko || g.stashed || Math.hypot(g.x - p.x, g.y - p.y) > 1.1) continue;
      if (!g.stripped && p.disguise !== g.faction) return { kind: 'strip', g, text: `Take the ${FACTION[g.faction]} uniform` };
      return { kind: 'drag', g, text: 'Drag the body' };
    }
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const x = Math.floor(p.x) + dx, y = Math.floor(p.y) + dy, i = at(x, y);
      if (i >= 0 && (tile[i] === T.HIDE || tile[i] === T.CUPBOARD) && near(x, y, 1.2) && !sim.guards.some((g) => g.stashed && g.stashAt === i)) return { kind: 'hide', i, text: tile[i] === T.CUPBOARD ? 'Hide in the cupboard' : `Hide ${L.hideWord || 'behind the curtain'}` };
    }
    const d = [...doors.values()].find((q) => q.lock && !q.unlocked && !p.keys.has(q.lock) && near(q.x, q.y, 1.3));
    if (d) return { kind: 'locked', text: d.lock === 'term' ? 'Locked: find the terminal that opens it' : `Locked: needs the ${d.lock} keycard`, passive: true };
    return null;
  }
  sim.prompt = prompt;
  sim.act = () => {
    const q = prompt(); if (!q || q.passive) return null;
    const p = sim.player;
    if (q.kind === 'cancel') { sim.hack = null; ev({ type: 'hackEnd', ok: false }); }
    else if (q.kind === 'unhide') unhide();
    else if (q.kind === 'stash') { const b = sim.guards[p.carry]; b.stashed = true; b.stashAt = q.i; b.x = (q.i % W) + 0.5; b.y = ((q.i / W) | 0) + 0.5; p.carry = -1; say('Body hidden.', 'good'); ev({ type: 'stash' }); }
    else if (q.kind === 'drop') { p.carry = -1; ev({ type: 'drop' }); }
    else if (q.kind === 'take') take(q.it);
    else if (q.kind === 'hack') startHack(q.tm);
    else if (q.kind === 'strip') { q.g.stripped = true; p.disguise = q.g.faction; say(`You put on the ${FACTION[q.g.faction]} uniform.`, 'good'); ev({ type: 'take', kind: 'uniform' }); }
    else if (q.kind === 'drag') { p.carry = q.g.id; ev({ type: 'drag' }); }
    else if (q.kind === 'hide') hide(q.i);
    return q.kind;
  };
  /** Knock out a guard from behind: they stay down for the rest of the mission. */
  sim.takedownTarget = () => {
    const p = sim.player; if (p.hidden || p.carry >= 0 || sim.hack || p.duct) return null;
    let best = null, bd = 1.3;
    for (const g of sim.guards) {
      if (g.ko) continue;
      const dx = g.x - p.x, dy = g.y - p.y, d = Math.hypot(dx, dy);
      if (d > bd) continue;
      if (Math.abs(wrap(Math.atan2(dy, dx) - p.hd)) > 1.1) continue;
      // must come from outside its view: behind it, or while it looks elsewhere
      const facing = Math.abs(wrap(Math.atan2(-dy, -dx) - g.hd));
      if (facing < 1.25 && g.state !== 'distracted' && g.state !== 'search') continue;
      if (g.state === 'alert') continue;
      bd = d; best = g;
    }
    return best;
  };
  sim.takedown = () => {
    const g = sim.takedownTarget(); if (!g) return false;
    g.ko = true; g.state = 'ko'; g.path = null; g.meter = 0; sim.takedowns++;
    noise(g.x, g.y, 2.2, 'scuffle');
    say('Guard down. Hide the body before someone finds it.', 'info'); ev({ type: 'takedown', id: g.id });
    // anyone watching sees it
    for (const o of sim.guards) if (!o.ko && canSee(o.x, o.y, o.hd, g.x, g.y, VIEW.range * 0.8)) { o.state = 'alert'; o.tx = g.x; o.ty = g.y; o.path = null; g.found = true; sim.bodiesFound++; raise(sim.player.x, sim.player.y, 'seen'); break; }
    return true;
  };
  /** Throw a coin at a point; it lands after a moment and makes a noise. */
  sim.throwAt = (x, y) => {
    const p = sim.player; if (p.coins <= 0 || p.hidden || p.duct || sim.hack || sim.result) return false;
    let dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (d < 0.5) return false;
    const maxD = Math.min(7, d); dx /= d; dy /= d;
    // stop at the first wall
    let reach = 0; for (let s = 0.2; s <= maxD; s += 0.2) { const i = at(Math.floor(p.x + dx * s), Math.floor(p.y + dy * s)); if (i < 0 || (blocksView(i) && tile[i] !== T.DOOR) || tile[i] === T.GLASS) break; reach = s; }
    if (reach < 0.5) return false;
    p.coins--; sim.thrown.push({ x0: p.x, y0: p.y, x1: p.x + dx * reach, y1: p.y + dy * reach, t: 0, T: 0.25 + reach * 0.06 });
    p.hd = Math.atan2(dy, dx); ev({ type: 'throw' });
    return true;
  };
  // ---- hacking: link the nodes in order ----
  function startHack(tm) {
    const r = rng((L.seed ?? 1) * 31 + tm.x * 7 + tm.y * 13), n = tm.nodes ?? L.hackNodes ?? 5, nodes = [];
    for (let k = 0; k < n; k++) { let x, y, tries = 0; do { x = 0.12 + r() * 0.76; y = 0.14 + r() * 0.72; tries++; } while (tries < 40 && nodes.some((q) => Math.hypot(q.x - x, q.y - y) < 0.2)); nodes.push({ x, y }); }
    sim.hack = { tm, nodes, next: 0, t: 0, mistakes: 0 };
    ev({ type: 'hackStart' });
  }
  sim.hackPick = (k) => {
    const h = sim.hack; if (!h) return false;
    if (k === h.next) { h.next++; ev({ type: 'hackNode', k }); if (h.next >= h.nodes.length) { applyTerminal(h.tm); sim.hack = null; ev({ type: 'hackEnd', ok: true }); } return true; }
    h.next = 0; h.mistakes++; ev({ type: 'hackMiss' }); return false;
  };
  function applyTerminal(tm) {
    tm.used = true;
    const e = tm.effect;
    if (e.kind === 'cams') { for (const c of sim.cameras) if (e.group === undefined || c.group === e.group) c.offUntil = sim.t + (e.time ?? 90); say(`Cameras looped for ${e.time ?? 90} seconds.`, 'good'); }
    else if (e.kind === 'lasers') { for (const l of sim.lasers) if (e.group === undefined || l.group === e.group) l.on = false; say('Laser grid switched off.', 'good'); }
    else if (e.kind === 'door') { for (const d of doors.values()) if (d.group === e.group) d.unlocked = true; say('Door unlocked.', 'good'); }
    ev({ type: 'terminal', kind: e.kind });
  }
  function finish() {
    if (sim.result) return;
    sim.result = 'done'; sim.reason = 'Mission complete.';
    sim.rating = rating(); ev({ type: 'done' });
  }
  function rating() {
    const opt = (L.optional || []).map((o) => {
      if (o.kind === 'item') return sim.items.some((it) => it.kind === 'optional' && it.taken && (!o.name || it.name === o.name));
      if (o.kind === 'notakedown') return sim.takedowns === 0;
      if (o.kind === 'noalarm') return sim.alarms === 0;
      if (o.kind === 'loopcams') return sim.terminals.some((tm) => tm.used && tm.effect.kind === 'cams');
      if (o.kind === 'nolaser') return sim.lasersTripped === 0;
      if (o.kind === 'disguise') return !!sim.player.disguise;
      return false;
    });
    const ghost = sim.alarms === 0 && sim.maxMeter < 0.5 && sim.bodiesFound === 0;
    const stars = 1 + (sim.alarms === 0 ? 1 : 0) + (opt.length && opt.every(Boolean) ? 1 : 0);
    return { time: sim.t, alarms: sim.alarms, takedowns: sim.takedowns, bodies: sim.bodiesFound, ghost, opt, stars, par: L.par ?? 120, underPar: sim.t <= (L.par ?? 120), seen: Math.round(sim.maxMeter * 100) };
  }
  sim.rating = null;

  // ---- the step ----
  sim.stepOnce = (inp = {}) => {
    if (sim.result) return;
    sim.step++; sim.t = sim.step * DT;
    // doors swing open for anyone close
    for (const [i, d] of doors) {
      const cx = d.x + 0.5, cy = d.y + 0.5, p = sim.player;
      let near = Math.hypot(p.x - cx, p.y - cy) < 0.95 && (d.unlocked || !d.lock || p.keys.has(d.lock));
      if (!near) for (const g of sim.guards) if (!g.ko && Math.hypot(g.x - cx, g.y - cy) < 0.95) { near = true; break; }
      const was = d.open > 0;
      d.open = near ? 0.6 : Math.max(0, d.open - DT);
      if (!was && d.open > 0) ev({ type: 'door', i });
      void i;
    }
    if (inp.act) sim.act();
    if (inp.takedown) sim.takedown();
    if (inp.throwAt) sim.throwAt(inp.throwAt[0], inp.throwAt[1]);
    if (inp.hack !== undefined && inp.hack !== null) sim.hackPick(inp.hack);
    playerStep(inp);
    for (let k = sim.thrown.length - 1; k >= 0; k--) { const c = sim.thrown[k]; c.t += DT; if (c.t >= c.T) { sim.thrown.splice(k, 1); noise(c.x1, c.y1, 6.5, 'coin'); } }
    for (const g of sim.guards) guardStep(g, true);
    for (const c of sim.cameras) camStep(c);
    for (const g of sim.guards) if (!sim.result) perceive(g);
    for (const c of sim.cameras) if (!sim.result) camPerceive(c);
    for (const l of sim.lasers) if (!sim.result) laserStep(l);
    if (sim.hack) sim.hack.t += DT;
    if (sim.alarm > 0) {
      const seenNow = sim.guards.some((g) => g.seen && g.state === 'alert');
      if (!seenNow) { sim.alarm -= DT; if (sim.alarm <= 0) { sim.alarm = 0; for (const g of sim.guards) if (!g.ko && (g.state === 'hunt' || g.state === 'alert')) { g.state = 'search'; g.searchT = 3; g.look = g.hd; g.path = null; g.meter = 0; } say('The alarm has been called off. They are going back to their posts.', 'info'); ev({ type: 'calm' }); } }
    }
  };
  /**
   * Where everyone will be: guard and camera poses for the next `n` samples,
   * `every` steps apart, assuming nobody notices anything (for planners).
   */
  sim.forecast = (n, every) => {
    const gs = sim.guards.map((g) => ({ ...g, path: g.path ? g.path.slice() : null })), cs = sim.cameras.map((c) => ({ ...c }));
    const t0 = sim.t, step0 = sim.step, out = [], fr = rng(sim.step * 31 + 7);
    const realT = sim.t;
    for (let k = 0; k < n; k++) {
      out.push({ g: gs.filter((g) => !g.ko).map((g) => ({ id: g.id, x: g.x, y: g.y, hd: g.hd, faction: g.faction, state: g.state })), c: cs.map((c) => ({ x: c.x, y: c.y, a: c.a, range: c.range, fov: c.fov, off: sim.t < c.offUntil })) });
      for (let s = 0; s < every; s++) { sim.t += DT; for (const g of gs) guardStep(g, false, fr); for (const c of cs) camStep(c); }
    }
    sim.t = realT; void t0; void step0;
    return out;
  };
  sim.check = () => {
    const p = sim.player; if (![p.x, p.y, p.hd].every(Number.isFinite)) return 'player';
    for (const g of sim.guards) if (![g.x, g.y, g.hd, g.meter].every(Number.isFinite)) return 'guard ' + g.id;
    for (const c of sim.cameras) if (!Number.isFinite(c.a)) return 'camera';
    return null;
  };
  sim.hash = () => { let a = 2166136261 >>> 0; const mix = (v) => { a ^= Math.round(v * 100) & 0xffff; a = Math.imul(a, 16777619) >>> 0; }; for (const g of sim.guards) { mix(g.x); mix(g.y); mix(g.hd); } for (const c of sim.cameras) mix(c.a); mix(sim.player.x); mix(sim.player.y); return a.toString(16); };
  sim.FACTION = FACTION;
  return sim;
}
export const FACTION = { security: 'security', staff: 'catering', lab: 'lab', dock: 'dockhand', guest: 'party guest' };
