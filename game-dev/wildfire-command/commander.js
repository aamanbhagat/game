// A scripted incident commander for tests (and for proving missions can be
// won). It only uses the commands a player has: dispatch, the order bar,
// firebreak lines and the air tanker, and it reads only what the HUD shows.
import { UNIT, TANKER } from './sim.js';
import { T, FUEL } from './map.js';

export function createCommander(sim, opt = {}) {
  const W = sim.W, H = sim.H, type = sim.map.type;
  let next = 0;
  const ordered = new Map(); // side key -> time ordered
  const hint = sim.def.bot || {};
  const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
  // clusters of homes: single-link groups within 5 cells
  function clusters() {
    const hs = sim.houses.filter((o) => o.state !== 'lost');
    const out = [], seen = new Set();
    for (const h of hs) {
      if (seen.has(h)) continue;
      const c = [h]; seen.add(h);
      for (let k = 0; k < c.length; k++) for (const o of hs) if (!seen.has(o) && dist(o.x, o.y, c[k].x, c[k].y) < 5.5) { seen.add(o); c.push(o); }
      const xs = c.map((o) => o.x), ys = c.map((o) => o.y);
      out.push({ hs: c, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), cx: xs.reduce((a, b) => a + b) / c.length, cy: ys.reduce((a, b) => a + b) / c.length, res: c.reduce((s, o) => s + o.residents, 0), id: c.map((o) => o.id).sort((a, b) => a - b)[0] });
    }
    return out;
  }
  function tick() { if (sim.result || sim.t < next) return; next = sim.t + (opt.every || 1); think(); }
  function think() {
    const B = sim.burningList().filter((i) => sim.fire[i] === 1);
    const units = sim.units, idle = (u) => !u.job;
    const cl = clusters();
    // threat: distance from each cluster to the nearest flames, and where they come from
    for (const c of cl) {
      c.d = 1e9; c.fx = 0; c.fy = 0; let n = 0;
      for (const i of B) { const x = sim.cx(i), y = sim.cy(i), d = dist(x, y, c.cx, c.cy); if (d < c.d) c.d = d; if (d < 30) { c.fx += x; c.fy += y; n++; } }
      if (n) { c.fx /= n; c.fy /= n; } else { c.fx = c.cx - Math.cos(sim.weather.dir) * 20; c.fy = c.cy - Math.sin(sim.weather.dir) * 20; }
      c.prio = c.d - c.res * 2 - c.hs.length * 0.4;
    }
    cl.sort((a, b) => a.prio - b.prio);
    // ---- dispatch ----
    const tankerLeft = sim.roster.tanker - sim.tankerUses;
    const reserve = tankerLeft > 0 && !hint.noTanker ? TANKER.cost : 0;
    const want = hint.dispatch || ['police', 'bus', 'engine', 'dozer', 'crew', 'heli', 'engine', 'crew', 'heli'];
    const residents = sim.houses.reduce((s, o) => s + o.residents, 0);
    for (const t of want) {
      if ((t === 'bus' || t === 'police') && !residents) continue;
      if (hint.skip && hint.skip.includes(t)) continue;
      if (sim.canDispatch(t) === 'ok' && sim.money - UNIT[t].cost >= (t === 'bus' || t === 'police' ? 0 : reserve)) sim.dispatch(t);
    }
    // ---- evacuation ----
    const taken = new Set(units.filter((u) => u.job && u.job.kind === 'evac').map((u) => u.job.house));
    const homes = sim.houses.filter((o) => o.residents > 0 && o.state !== 'lost' && !taken.has(o.id));
    for (const o of homes) { o._d = 1e9; for (const i of B) { const d = dist(sim.cx(i), sim.cy(i), o.x, o.y); if (d < o._d) o._d = d; } }
    homes.sort((a, b) => a._d - b._d);
    for (const u of units) {
      if (!UNIT[u.type].cap || !idle(u) || !homes.length) continue;
      let best = 0, bd = 1e9; homes.forEach((o, k) => { const s = o._d * 1.5 + dist(u.x, u.y, o.x, o.y); if (s < bd) { bd = s; best = k; } });
      const o = homes.splice(best, 1)[0]; sim.order([u.id], 'evac', o.x, o.y, { house: o.id });
    }
    // ---- firebreaks round the threatened clusters ----
    const cutters = units.filter((u) => (u.type === 'dozer' || u.type === 'crew') && u.hp > 40);
    const freeCut = cutters.filter((u) => idle(u));
    if (freeCut.length) {
      for (const c of cl) {
        if (c.d > (hint.lineRange || 40) || !freeCut.length) continue;
        const m = (hint.margin || 2) + (c.hs.length > 4 ? 0.5 : 0);
        const x0 = Math.max(0.5, c.x0 - m - 0.5), x1 = Math.min(W - 0.5, c.x1 + m + 0.5), y0 = Math.max(0.5, c.y0 - m - 0.5), y1 = Math.min(H - 0.5, c.y1 + m + 0.5);
        const fdx = c.fx - c.cx, fdy = c.fy - c.cy, fl = Math.hypot(fdx, fdy) || 1, wx = Math.cos(sim.weather.dir), wy = Math.sin(sim.weather.dir);
        const sides = [['n', [x0, y0, x1, y0], 0, -1], ['s', [x0, y1, x1, y1], 0, 1], ['w', [x0, y0, x0, y1], -1, 0], ['e', [x1, y0, x1, y1], 1, 0]];
        for (const [k, seg, nx, ny] of sides) {
          const facing = (nx * fdx + ny * fdy) / fl > -0.15 || -(nx * wx + ny * wy) > 0.3;
          if (!facing || !freeCut.length) continue;
          const key = c.id + k; if (ordered.has(key) && sim.t - ordered.get(key) < 25) continue;
          const cells = sim.lineCells(seg[0], seg[1], seg[2], seg[3]).filter((i) => sim.fire[i] === 0 && !sim.brk[i] && FUEL[type[i]].k > 0 && type[i] !== T.HOUSE);
          if (cells.length < 2) { ordered.set(key, sim.t); continue; }
          // skip a side the fire has already reached
          if (cells.some((i) => sim.heat[i] > 0.5)) continue;
          const team = freeCut.splice(0, cl.length > 1 && freeCut.length > 2 ? 2 : freeCut.length > 1 && cells.length > 12 ? 2 : 1);
          sim.line(team.map((u) => u.id), [[seg[0], seg[1]], [seg[2], seg[3]]]);
          ordered.set(key, sim.t);
        }
      }
    }
    // ---- water: engines and helicopters hit the flames nearest the homes ----
    const targets = units.filter((u) => u.job && (u.job.kind === 'spray' || u.job.kind === 'drop')).map((u) => [u.job.x, u.job.y]);
    const score = (i, u, k) => { let hd = 1e9; for (const c of cl) for (const o of c.hs) { const d = dist(sim.cx(i), sim.cy(i), o.x, o.y); if (d < hd) hd = d; } return hd + dist(sim.cx(i), sim.cy(i), u.x, u.y) * k; };
    for (const u of units) {
      if (u.type !== 'engine' && u.type !== 'heli') continue;
      const j = u.job;
      if (j && (j.kind === 'refill' || j.kind === 'return')) continue;
      if (j && (j.kind === 'spray' || j.kind === 'drop') && sim.nearestBurning(j.x, j.y, 6) >= 0 && (sim.t - (j.at || 0) < 12)) continue;
      if (!B.length) { if (j && j.kind !== 'move') sim.order([u.id], 'stop'); continue; }
      let best = -1, bs = 1e9;
      const stride = Math.max(1, (B.length / 400) | 0);
      for (let n = 0; n < B.length; n += stride) {
        const i = B[n]; if (u.type === 'engine' && (type[i] === T.FOREST && B.length > 60 && !hint.engineForest)) continue;
        let s = score(i, u, u.type === 'heli' ? 0.12 : 0.35);
        for (const [tx, ty] of targets) if (dist(sim.cx(i), sim.cy(i), tx, ty) < 3.5) s += 6;
        if (s < bs) { bs = s; best = i; }
      }
      if (best < 0) best = B[0];
      const x = sim.cx(best), y = sim.cy(best);
      sim.order([u.id], u.type === 'engine' ? 'spray' : 'drop', x, y);
      if (u.job) u.job.at = sim.t;
      targets.push([x, y]);
    }
    // ---- crews with nothing to cut beat out flames near the homes ----
    for (const u of units) {
      if (u.type !== 'crew' || !idle(u) || !B.length) continue;
      let best = -1, bs = 1e9;
      for (const i of B) { if (BEATABLE[type[i]] !== 1) continue; const s = score(i, u, 0.5); if (s < bs) { bs = s; best = i; } }
      if (best >= 0 && bs < 30) sim.order([u.id], 'fight', sim.cx(best), sim.cy(best));
    }
    // ---- the air tanker lays retardant across the path to the most threatened homes ----
    if (tankerLeft > 0 && sim.tankerCd <= 0 && sim.money >= TANKER.cost && !hint.noTanker) {
      const c = cl.find((q) => q.d < (hint.tankerRange || 26) && q.d > 5);
      if (c) {
        // nearest flames to the cluster
        let best = -1, bd = 1e9; for (const i of B) { const d = dist(sim.cx(i), sim.cy(i), c.cx, c.cy); if (d < bd) { bd = d; best = i; } }
        if (best >= 0) {
          const fx = sim.cx(best), fy = sim.cy(best), dx = (c.cx - fx) / bd, dy = (c.cy - fy) / bd, a = Math.min(4, bd * 0.4);
          const mx = fx + dx * a, my = fy + dy * a, px = -dy, py = dx;
          sim.tanker(mx - px * TANKER.len / 2, my - py * TANKER.len / 2, mx + px * TANKER.len / 2, my + py * TANKER.len / 2);
        }
      }
    }
  }
  return { tick, think };
}
const BEATABLE = []; for (const t of [T.GRASS, T.CROP, T.TOWN, T.BRUSH]) BEATABLE[t] = 1;
void FUEL;
