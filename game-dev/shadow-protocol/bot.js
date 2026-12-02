// A planning bot for tests and for proving missions can be done without an
// alarm. It forecasts where every guard and camera will look over the next
// few seconds (the routine is deterministic), then runs A* through space and
// time, waiting or hiding where it must. A mission script lists sub-goals:
//   { go: [x, y] }        walk to a tile          { take: 'goal' | 'optional' | 'uniform' | 'key' } at the nearest such item
//   { hack: i }           hack terminal i          { throw: [x, y], at: [x, y] }  throw a coin from one tile to a point
//   { ambush: i, at: [x, y], stash: [x, y] }  wait at a tile, take guard i down from behind, hide the body
//   { wait: s }           stand still               { exit: true }   walk out
import { T, DT, wrap } from './sim.js';

const TICK = 8; // sim steps per planning tick (0.27 s)
export function createBot(sim, script, opt = {}) {
  const W = sim.W, H = sim.H, N = W * H, K = opt.horizon ?? 40;
  const steps = script.slice();
  let cur = null, plan = null, pi = 0, replanAt = 0, waitUntil = 0, hackT = 0, status = 'run', stuck = 0, lastGoalDist = 1e9, ambushT = 0;
  const log = [];
  // static cell data
  const passP = new Uint8Array(N);
  const refreshPass = () => { for (let i = 0; i < N; i++) passP[i] = sim.walkP(i) && sim.tile[i] !== T.CUPBOARD ? 1 : 0; for (const l of sim.lasers) if (l.on) for (let s = 0; s <= 1; s += 0.05) { const x = Math.floor(l.x0 + (l.x1 - l.x0) * s), y = Math.floor(l.y0 + (l.y1 - l.y0) * s); const i = sim.at(x, y); if (i >= 0) passP[i] = 0; } };
  // vision test with a safety margin
  function seenBy(o, cx, cy, isCam, disguise) {
    const dx = cx - o.x, dy = cy - o.y, d = Math.hypot(dx, dy);
    if (!isCam && d < (opt.bold ? 0.9 : 1.15)) return true; // never tailgate: guards turn round
    const range = (isCam ? o.range : 7.5) * (0.5 + 0.5 * sim.lightAt(cx, cy)) + (opt.bold ? 0.2 : 0.9);
    const fov = (isCam ? o.fov : 0.72) + (opt.bold ? 0.05 : 0.2);
    if (d > range && d > 1.95) return false;
    const hd = isCam ? o.a : o.hd;
    const da = Math.abs(wrap(Math.atan2(dy, dx) - hd));
    if (!(da <= fov && d <= range) && !(d <= 1.95 && da <= 2.0)) return false;
    if (!isCam && disguise && disguise === o.faction && sim.tile[sim.at(Math.floor(cx), Math.floor(cy))] !== T.RESTRICT && d > 2.6) return false;
    if (isCam && disguise === 'security') return false;
    return losK(o.x, o.y, cx, cy);
  }
  // sight lines at a forecast tick: walls block, and doors block unless open then
  let openNow = null;
  function losK(x0, y0, x1, y1) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 3), end = sim.at(Math.floor(x1), Math.floor(y1));
    for (let s = 1; s < n; s++) {
      const k = s / n, i = sim.at(Math.floor(x0 + (x1 - x0) * k), Math.floor(y0 + (y1 - y0) * k)); if (i === end) break;
      const t = sim.tile[i];
      if (t === T.WALL || t === T.VOID || t === T.DUCT || t === T.PILLAR || t === T.CUPBOARD) return false;
      if ((t === T.DOOR || t === T.LOCK) && !openNow.has(i)) return false;
    }
    return true;
  }
  function dangerMaps(ignore, plain) {
    const fc = sim.forecast(K + 2, TICK), out = [], dis = plain ? null : sim.player.disguise;
    const doorsNow = [...sim.doors.entries()];
    for (let k = 0; k <= K + 1; k++) {
      const m = new Uint8Array(N), f = fc[k];
      // a door is open at this tick if it is open now (early ticks) or a guard will be at it
      openNow = new Set();
      for (const [i, d] of doorsNow) { if ((k <= 3 && d.open > 0) || f.g.some((g) => Math.abs(g.x - d.x - 0.5) < 1.4 && Math.abs(g.y - d.y - 0.5) < 1.4)) openNow.add(i); }
      const mark = (o, isCam) => {
        const x0 = Math.max(0, Math.floor(o.x - 9)), x1 = Math.min(W - 1, Math.floor(o.x + 9)), y0 = Math.max(0, Math.floor(o.y - 9)), y1 = Math.min(H - 1, Math.floor(o.y + 9));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * W + x; if (m[i] || !passP[i]) continue; if (sim.tile[i] === T.DUCT) continue; if (seenBy(o, x + 0.5, y + 0.5, isCam, dis)) m[i] = 1; }
      };
      f.g.forEach((g) => { if (ignore !== undefined && g.id === ignore) return; mark(g, false); });
      for (const c of f.c) if (!c.off) mark(c, true);
      out.push(m);
    }
    // a cell is unsafe at tick k if seen at k-1, k or k+1
    const prev = out.map((m) => m.slice());
    if (!opt.bold) for (let k = 0; k <= K; k++) for (let i = 0; i < N; i++) if (prev[k + 1][i] || (k > 0 && prev[k - 1][i])) out[k][i] = 1;
    return out;
  }
  // time-expanded A*: states (cell, tick)
  function planTo(goals, holdTicks = 0, ignore, plain) {
    refreshPass();
    const D = dangerMaps(ignore, plain);
    const p = sim.player, s0 = sim.at(Math.floor(p.x), Math.floor(p.y)), carrying = p.carry >= 0;
    const gset = new Set(goals);
    const best = new Map(), open = [];
    const key = (c, k) => k * N + c;
    // walking distance to the goal (ignoring guards), so detours look like detours
    const gd = new Float32Array(N).fill(1e6), q = [...goals];
    for (const g of goals) gd[g] = 0;
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi], cx = c % W, cy = (c / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const j = sim.at(cx + dx, cy + dy); if (j < 0 || !passP[j]) continue;
        if (dx && dy && (!passP[sim.at(cx + dx, cy)] || !passP[sim.at(cx, cy + dy)])) continue;
        const nd = gd[c] + (dx && dy ? 1.5 : 1) + (sim.tile[j] === T.DUCT ? 0.5 : 0);
        if (nd < gd[j] - 1e-6) { gd[j] = nd; q.push(j); }
      }
    }
    const h = (c) => gd[c] * 2;
    const push = (c, k, g, parent) => { const kk = key(c, k); if (best.has(kk) && best.get(kk).g <= g) return; const n = { c, k, g, f: g + h(c), parent }; best.set(kk, n); open.push(n); };
    push(s0, 0, 0, null);
    let found = null, closest = null, any = null;
    let iter = 0;
    while (open.length && iter++ < 60000) {
      let bi = 0; for (let q = 1; q < open.length; q++) if (open[q].f < open[bi].f) bi = q;
      const n = open[bi]; open[bi] = open[open.length - 1]; open.pop();
      if (best.get(key(n.c, n.k)) !== n) continue;
      if (gset.has(n.c)) { let ok = true; for (let q = 0; q <= holdTicks && n.k + q <= K; q++) if (D[n.k + q][n.c]) { ok = false; break; } if (ok) { found = n; break; } }
      if (n.k > 0 && (!any || h(n.c) < h(any.c))) any = n;
      // a fallback must be somewhere we can stay until the horizon: a parking spot
      if (!closest || h(n.c) < h(closest.c) || (h(n.c) === h(closest.c) && n.k > closest.k)) { let park = sim.tile[n.c] === T.HIDE; if (!park) { park = true; for (let q = n.k; q <= K; q++) if (D[q][n.c]) { park = false; break; } } if (park) closest = n; }
      if (n.k >= K) continue;
      const cx = n.c % W, cy = (n.c / W) | 0;
      // wait
      // waiting: fine where unseen, and always fine hidden in a hiding spot (once there)
      if (n.k + 1 <= K && (!D[n.k + 1][n.c] || (sim.tile[n.c] === T.HIDE && (n.parent && n.parent.c === n.c || n.c === s0 && sim.player.hidden)))) push(n.c, n.k + 1, n.g + 1.001, n);
      // stepping out from behind a curtain shows you on its tile for a moment
      const leaveOK = sim.tile[n.c] !== T.HIDE || !(D[n.k + 1][n.c] || D[Math.min(K, n.k + 2)][n.c]);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        if (!leaveOK) continue;
        const j = sim.at(cx + dx, cy + dy); if (j < 0 || !passP[j]) continue;
        if (dx && dy && (!passP[sim.at(cx + dx, cy)] || !passP[sim.at(cx, cy + dy)])) continue;
        const duct = sim.tile[j] === T.DUCT || sim.tile[n.c] === T.DUCT;
        const dt = (dx && dy ? (carrying ? 5 : 3) : carrying ? 3 : 2) + (duct ? 1 : 0), k2 = n.k + dt;
        if (k2 > K) continue;
        let ok = true; for (let q = n.k + 1; q <= k2; q++) if (D[q][j]) { ok = false; break; }
        if (ok) push(j, k2, n.g + dt, n);
      }
    }
    // nowhere safe to park: at least get out of sight for now
    const end = found || closest || any;
    if (!end) return null;
    const seq = []; for (let n = end; n; n = n.parent) seq.push(n); seq.reverse();
    return { seq, found: !!found, t0: sim.t, danger0: D[0][s0] };
  }
  function goalCells(step) {
    const cells = [], add = (x, y) => { const i = sim.at(x, y); if (i >= 0 && passP[i]) cells.push(i); };
    const around = (x, y, r = 1) => { for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.hypot(dx, dy) <= 1.01 * r + 0.42) add(x + dx, y + dy); };
    refreshPass();
    if (step.go) add(step.go[0], step.go[1]);
    else if (step.take) { const it = nearestItem(step.take, step.name); if (it) { if (it.kind === 'key' || it.kind === 'coin' || it.kind === 'uniform') add(it.x, it.y); else around(it.x, it.y); } }
    else if (step.hack !== undefined) { const tm = sim.terminals[step.hack]; around(tm.x, tm.y); }
    else if (step.exit) { for (let i = 0; i < N; i++) if (sim.tile[i] === T.EXIT) cells.push(i); }
    else if (step.throw) add(step.throw[0], step.throw[1]);
    else if (step.stashAt) around(step.stashAt[0], step.stashAt[1]);
    else if (step.ambush !== undefined) add(step.at[0], step.at[1]);
    return cells;
  }
  function nearestItem(kind, name) { const p = sim.player; let best = null, bd = 1e9; for (const it of sim.items) { if (it.taken || it.kind !== kind || (name && it.name !== name && it.color !== name)) continue; const d = Math.hypot(it.x - p.x, it.y - p.y); if (d < bd) { bd = d; best = it; } } return best; }
  function moveToward(x, y) { const p = sim.player, dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (d < 0.02) return { mx: 0, my: 0 }; const k = Math.min(1, d / (2.2 * DT)); return { mx: (dx / d) * k, my: (dy / d) * k }; }
  /** Follow the plan: be at each cell by its time, never early into the next one. */
  function follow() {
    if (!plan) return { mx: 0, my: 0 };
    const p = sim.player, tick = (sim.t - plan.t0) / (TICK * DT);
    while (pi < plan.seq.length - 1 && plan.seq[pi + 1].k <= tick + 1e-6) pi++;
    const nx = plan.seq[Math.min(pi + 1, plan.seq.length - 1)], here = plan.seq[pi];
    // start the move to the next cell only when its window opens
    const target = nx && nx.k - (nx.c === here.c ? 0 : (nx.k - here.k)) <= tick + 0.01 ? nx : here;
    return moveToward((target.c % W) + 0.5, ((target.c / W) | 0) + 0.5);
  }
  // cornered: step to the neighbouring cell farthest from every guard
  function flee() {
    const p = sim.player, cx = Math.floor(p.x), cy = Math.floor(p.y);
    if (p.hidden) return {};
    if (sim.tile[sim.at(cx, cy)] === T.HIDE) { const q = sim.prompt(); if (q && q.kind === 'hide') return { act: true }; }
    let best = null, bs = -1;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const j = sim.at(cx + dx, cy + dy); if (j < 0 || !passP[j]) continue;
      let m = 1e9; for (const g of sim.guards) if (!g.ko) m = Math.min(m, Math.hypot(g.x - (cx + dx + 0.5), g.y - (cy + dy + 0.5)));
      if (sim.tile[j] === T.HIDE) m += 5;
      if (m > bs) { bs = m; best = [cx + dx + 0.5, cy + dy + 0.5]; }
    }
    return best ? moveToward(best[0], best[1]) : {};
  }
  const atCell = (c) => { const p = sim.player; return Math.hypot(p.x - ((c % W) + 0.5), p.y - (((c / W) | 0) + 0.5)) < 0.07; };
  function next() { cur = steps.shift() || null; plan = null; pi = 0; replanAt = 0; hackT = 0; ambushT = 0; stuck = 0; lastGoalDist = 1e9; if (cur) log.push(`${sim.t.toFixed(1)} ${JSON.stringify(cur)}`); }
  next();
  /** Called once per sim step; returns the input for that step. */
  function input() {
    if (sim.result || !cur) { status = sim.result || 'done'; return {}; }
    const p = sim.player;
    if (cur.wait) { if (!waitUntil) waitUntil = sim.t + cur.wait; if (sim.t >= waitUntil) { waitUntil = 0; next(); } return {}; }
    if (sim.hack) { if ((hackT += 1) % 5 === 0) return { hack: sim.hack.next }; return {}; }
    if (cur.ambush !== undefined && cur.phase === 'strike') {
      const g = sim.guards[cur.ambush];
      if (g.ko) { cur.phase = 'carry'; cur.stashAt = cur.stash; plan = null; return {}; }
      if (sim.takedownTarget() === g) return { takedown: true };
      const behind = Math.abs(wrap(Math.atan2(p.y - g.y, p.x - g.x) - g.hd)) > 1.9 && Math.hypot(g.x - p.x, g.y - p.y) < 3;
      if (!behind) { if (!p.hidden && sim.tile[sim.at(Math.floor(p.x), Math.floor(p.y))] === T.HIDE) { const q = sim.prompt(); if (q && q.kind === 'hide') return { act: true }; } return {}; }
      if (++ambushT > 240) { cur.phase = null; plan = null; ambushT = 0; return {}; }
      return behind ? moveToward(g.x - Math.cos(g.hd) * 0.7, g.y - Math.sin(g.hd) * 0.7) : {};
    }
    if (cur.ambush !== undefined && cur.phase === 'carry') {
      if (p.carry < 0) { const b = sim.guards[cur.ambush], q = sim.prompt(); if (q && (q.kind === 'drag' || q.kind === 'strip') && q.g === b) return { act: true }; return moveToward(b.x, b.y); }
    }
    // (re)plan
    const centred = Math.hypot(p.x - (Math.floor(p.x) + 0.5), p.y - (Math.floor(p.y) + 0.5)) < 0.12;
    if (!plan || (sim.step >= replanAt && centred) || sim.step >= replanAt + TICK * 4) {
      const goals = goalCells(cur);
      if (!goals.length) { log.push(`no goal cells for ${JSON.stringify(cur)}`); next(); return {}; }
      plan = planTo(goals, cur.hack !== undefined ? 6 : cur.take === 'goal' || cur.take === 'optional' || cur.take === 'uniform' ? 1 : 0, cur.ambush !== undefined && cur.phase === 'carry' ? cur.ambush : undefined, cur.hack !== undefined || sim.player.carry >= 0);
      pi = 0; replanAt = sim.step + TICK * 2;
      if (!plan) { stuck++; return flee(); }
    }
    // arrived?
    const goals = goalCells(cur), here = sim.at(Math.floor(p.x), Math.floor(p.y));
    if (goals.includes(here) && plan.found && plan.seq[plan.seq.length - 1].c === here && atCell(here)) {
      const end = plan.seq[plan.seq.length - 1];
      const tick = (sim.t - plan.t0) / (TICK * DT);
      if (tick + 0.01 >= end.k) {
        if (cur.go) { next(); return {}; }
        if (cur.exit) return {};
        if (cur.take) { const q = sim.prompt(); if (cur.take === 'key' || cur.take === 'coin') { next(); return {}; } if (q && (q.kind === 'take' || q.kind === 'strip')) { const r = { act: true }; next(); return r; } log.push(`take skipped: prompt ${q && q.kind} at ${p.x.toFixed(2)},${p.y.toFixed(2)}`); next(); return {}; }
        if (cur.hack !== undefined) { const q = sim.prompt(); if (q && q.kind === 'hack') { const r = { act: true }; steps.unshift({ hackWait: true }); next(); return r; } }
        if (cur.throw) { sim.throwAt(cur.at[0] + 0.5, cur.at[1] + 0.5); next(); return {}; }
        if (cur.ambush !== undefined && !cur.phase) { cur.phase = 'strike'; ambushT = 0; return {}; }
        if (cur.stashAt) { const q = sim.prompt(); if (q && q.kind === 'stash') { next(); return { act: true }; } }
      }
    }
    if (cur.hackWait) { if (!sim.hack) next(); return {}; }
    // waiting on a hiding spot: actually hide
    const mv = follow();
    if (!mv.mx && !mv.my && sim.tile[here] === T.HIDE && !p.hidden) { const q = sim.prompt(); if (q && q.kind === 'hide') return { act: true }; }
    if (p.hidden && (mv.mx || mv.my)) return mv;
    if (p.hidden) return {};
    return mv;
  }
  return { input, get status() { return status; }, get step() { return cur; }, get plan() { return plan; }, log, steps, dangerMaps, refreshPass };
}
