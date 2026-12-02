// The autopilot that plays a level's scripted solution through the real physics, using
// only the inputs a player has: thrust, brake, fire the tether at a container, release,
// reel, push charge and the tug drone. A solution is a list of steps such as
//   { get: 2, via: [[x, y], ...], back: [[x, y], ...] }   fetch cargo 2 and deliver it
//   { get: [1, 3] }                                          tow two at once (second tether)
//   { hide: [x, y] }                                         wait out a solar flare there
//   { go: [[x, y], ...] }, { wait: s }, { push: [x, y] }, { drone: 1 }, { reel: 1 }
// It also waits at live conduits and shelters from flares on its own.
import { clamp } from './util.js';
import { THRUST, RANGE, CARGO } from './physics.js';

export function createPilot(S, steps) {
  const P = S.player, B = S.bay;
  let si = 0, phase = 'go', wp = 0, hold = 0, sheltering = null, flareSeen = 0, lastFire = -9, stepT = 0;
  const log = [], commit = [];
  const approach = [B.mouth[0] + B.ux * 9, B.mouth[1] + B.uy * 9], inner = [B.mouth[0] + B.ux * 2.5, B.mouth[1] + B.uy * 2.5];
  const towMass = () => S.tethers.reduce((s, t) => s + t.b.m, 0);
  // ways round the ship: its hull corners, pushed out a little
  const hullSegs = S.segs.slice(0, 8), hc = S.hull.reduce((m, q) => [m[0] + q[0] / 4, m[1] + q[1] / 4], [0, 0]);
  const corners = S.hull.map((q) => { const dx = q[0] - hc[0], dy = q[1] - hc[1], d = Math.hypot(dx, dy); return [q[0] + (dx / d) * 4.5, q[1] + (dy / d) * 4.5]; });
  const hullBlocked = (ax, ay, bx, by) => hullSegs.some((h) => S.segX(ax, ay, bx, by, h.ax, h.ay, h.bx, h.by));
  function aroundHull(tx, ty) {
    if (!hullBlocked(P.x, P.y, tx, ty)) return null;
    let best = null, bs = 1e9;
    for (const c of corners) { if (hullBlocked(P.x, P.y, c[0], c[1])) continue; const sc = Math.hypot(c[0] - P.x, c[1] - P.y) + Math.hypot(tx - c[0], ty - c[1]); if (sc < bs) { bs = sc; best = c; } }
    return best;
  }
  function steer(tx, ty, vmax, stopAt = true) {
    const det = aroundHull(tx, ty); if (det) { tx = det[0]; ty = det[1]; stopAt = false; }
    const dx = tx - P.x, dy = ty - P.y, d = Math.hypot(dx, dy);
    const m = 1 + towMass(), brakeA = (THRUST / m) * 0.55;
    const v = Math.min(vmax, stopAt ? Math.sqrt(2 * brakeA * Math.max(0, d - 0.3)) : vmax);
    let wx = (dx / (d || 1)) * v - P.vx, wy = (dy / (d || 1)) * v - P.vy;
    // keep clear of rocks, hubs, walls and arm sweeps
    for (const c of S.circles) { const ox = P.x - c.x, oy = P.y - c.y, od = Math.hypot(ox, oy), clr = c.r + 2.2; if (od < clr) { wx += (ox / od) * (clr - od) * 2; wy += (oy / od) * (clr - od) * 2; } }
    for (const s of S.segs) { const ex = s.bx - s.ax, ey = s.by - s.ay, t = clamp(((P.x - s.ax) * ex + (P.y - s.ay) * ey) / (ex * ex + ey * ey || 1), 0, 1), qx = s.ax + ex * t, qy = s.ay + ey * t, ox = P.x - qx, oy = P.y - qy, od = Math.hypot(ox, oy) || 1, clr = s.r + 1.4; if (od < clr && !S.inBay(P)) { wx += (ox / od) * (clr - od) * 1.5; wy += (oy / od) * (clr - od) * 1.5; } }
    for (const a of S.arms) { const ox = P.x - a.x, oy = P.y - a.y, od = Math.hypot(ox, oy) || 1, clr = a.len + 1.8; if (od < clr) { wx += (ox / od) * (clr - od) * 1.2; wy += (oy / od) * (clr - od) * 1.2; } }
    const k = 1.6, tx2 = wx * k, ty2 = wy * k, tl = Math.hypot(tx2, ty2);
    return { tx: tl > 1 ? tx2 / tl : tx2, ty: tl > 1 ? ty2 / tl : ty2, d };
  }
  function wireBlock(tx, ty, speed = 2.6) {
    // a live (or soon live) conduit between us and where we are going: wait for a long enough gap
    const sp = speed * 0.85, towL = S.tethers.reduce((m, t) => Math.max(m, t.L), 0);
    for (const [wi, w] of S.wires.entries()) {
      if (commit[wi] > S.t) continue;
      const ex = w.bx - w.ax, ey = w.by - w.ay, t = clamp(((P.x - w.ax) * ex + (P.y - w.ay) * ey) / (ex * ex + ey * ey || 1), 0, 1), qx = w.ax + ex * t, qy = w.ay + ey * t;
      const d = Math.hypot(P.x - qx, P.y - qy);
      const crossing = S.segX(P.x, P.y, tx, ty, w.ax, w.ay, w.bx, w.by) || S.tethers.some((th) => S.segX(P.x, P.y, th.b.x, th.b.y, w.ax, w.ay, w.bx, w.by));
      if (!crossing) continue;
      const cyc = w.on + w.off, ph = ((S.t + w.ph) % cyc + cyc) % cyc, offLeft = ph >= w.on ? cyc - ph : 0, need = (d + towL + 2.5) / sp;
      if (d < 6 && offLeft >= need) { commit[wi] = S.t + offLeft - 0.2; continue; }
      if (d < 6) return { x: qx + ((P.x - qx) / (d || 1)) * 4, y: qy + ((P.y - qy) / (d || 1)) * 4 };
    }
    return null;
  }
  function nearestShelter() { let b = null, bd = 1e9; for (const s of S.L.shelter || []) { const d = Math.hypot(s[0] - P.x, s[1] - P.y); if (d < bd) { bd = d; b = s; } } return b ? { p: b, d: bd } : null; }
  const out = { tx: 0, ty: 0 }, stuck = { x: 0, y: 0, t: 0, esc: 0 };
  function input() {
    const o = input0();
    // stuck against something while thrusting: slide sideways for a moment
    stuck.t += 1 / 120;
    if (stuck.t > 3) { const moved = Math.hypot(P.x - stuck.x, P.y - stuck.y); if (moved < 0.6 && Math.hypot(o.tx, o.ty) > 0.5) stuck.esc = 1.4; stuck.x = P.x; stuck.y = P.y; stuck.t = 0; }
    if (stuck.esc > 0) { stuck.esc -= 1 / 120; const tx = o.tx, ty = o.ty; o.tx = -ty * 0.9 + tx * 0.1; o.ty = tx * 0.9 + ty * 0.1; if (Math.hypot(o.tx, o.ty) < 0.3) { o.tx = 0.7; o.ty = 0.7; } }
    return o;
  }
  function input0() {
    out.tx = out.ty = 0; out.brake = false; out.fire = null; out.release = false; out.reel = 0; out.push = false; out.drone = false;
    if (S.state !== 'play') return out;
    stepT += 1 / 120;
    // solar flares: shelter in time, then carry on
    const F = S.flare;
    if (F && S.L.shelter) {
      const sh = nearestShelter(), travel = sh ? sh.d / 2 + 3 : 0;
      if (!sheltering && F.phase !== 'active' && F.left < travel + 4 && F.left > -F.dur) { sheltering = sh && sh.p; flareSeen = F.count; }
      if (!sheltering && F.phase === 'active' && !S.shadowed(P.x, P.y)) { sheltering = sh && sh.p; flareSeen = F.count; }
      if (sheltering) {
        if (F.count > flareSeen && F.phase === 'calm') sheltering = null;
        else { const c = steer(sheltering[0], sheltering[1], 3.2); out.tx = c.tx; out.ty = c.ty; out.brake = c.d < 1.2; return out; }
      }
    }
    const st = steps[si]; if (!st) return out;
    if (st.wait !== undefined) { hold += 1 / 120; out.brake = true; if (hold >= st.wait) { hold = 0; next(); } return out; }
    if (st.drone !== undefined) { out.drone = true; next(); return out; }
    if (st.reel !== undefined) { out.reel = st.reel; hold += 1 / 120; if (hold > (st.t || 1)) { hold = 0; next(); } return out; }
    if (st.go || st.push) {
      const pts = st.go || [st.push];
      const p = pts[Math.min(wp, pts.length - 1)], c = steer(p[0], p[1], st.v || 3.5, wp >= pts.length - 1);
      out.tx = c.tx; out.ty = c.ty;
      if (c.d < (wp >= pts.length - 1 ? 0.9 : 2.2)) { if (wp < pts.length - 1) wp++; else { if (st.push) out.push = true; next(); } }
      return out;
    }
    if (st.get !== undefined) {
      const ids = (Array.isArray(st.get) ? st.get : [st.get]).map((i) => S.bodies.find((b) => b.kind === 'cargo' && b.cargoIndex === i));
      const live = ids.filter((b) => b && b.alive);
      if (!live.length) { next(); return out; }
      const beamed = (b) => S.inTractor(b) && !S.tethers.some((t) => t.b === b);
      const loose = live.filter((b) => !S.tethers.some((t) => t.b === b) && !(S.drone && S.drone.b === b) && !beamed(b));
      if (phase === 'go' && !loose.length && S.tethers.length) { phase = 'tow'; wp = 0; }
      if (phase === 'tow' && !S.tethers.length) { phase = live.some(beamed) ? 'drop' : 'go'; wp = phase === 'go' ? (st.via || []).length : 0; }
      if (phase === 'drop' && !live.some(beamed)) { phase = loose.length ? 'go' : 'drop'; wp = (st.via || []).length; }
      if (phase === 'go' && !loose.length) { phase = 'drop'; }
      if (phase === 'drop') {
        // out of the beam's way, then wait for the tractor to finish
        const sd = P.x * B.vx + P.y * B.vy - (B.x * B.vx + B.y * B.vy) >= 0 ? 1 : -1;
        const c = steer(B.mouth[0] + B.ux * 6 + B.vx * sd * 7.5, B.mouth[1] + B.uy * 6 + B.vy * sd * 7.5, 3);
        out.tx = c.tx; out.ty = c.ty; if (c.d < 1) out.brake = true;
        return out;
      }
      if (phase === 'go') {
        const via = st.via || [], tgt = loose[0];
        const p = wp < via.length ? via[wp] : [tgt.x, tgt.y];
        const blocked = wireBlock(p[0], p[1], st.v || 3.2);
        const c = blocked ? steer(blocked.x, blocked.y, 2) : steer(p[0], p[1], st.v || 3.6, wp >= via.length);
        out.tx = c.tx; out.ty = c.ty;
        if (wp < via.length && c.d < 2.4) wp++;
        const dd = Math.hypot(tgt.x - P.x, tgt.y - P.y);
        if (wp >= via.length && dd < (st.range || 6.5) + tgt.r && S.t - lastFire > 0.4) { out.fire = { id: tgt.id }; lastFire = S.t; }
        if (wp >= via.length && dd < 4) { out.brake = true; }
        return out;
      }
      // tow: through the return waypoints to the bay's approach line; let go in the tractor beam
      if (S.tethers.every((t) => S.inTractor(t.b)) && Math.hypot(P.x - inner[0], P.y - inner[1]) < 7) { out.release = true; return out; }
      const back = (st.back || (st.via ? [...st.via].reverse() : [])).concat([approach, inner]);
      if (wp >= back.length) wp = back.length - 1;
      const p = back[wp], last = wp === back.length - 1;
      if (S.tools.has('reel') && S.tethers.some((t) => t.L > 5)) out.reel = 1;
      const mass = towMass(), vmax = st.tv || clamp(2.9 - mass * 0.18, 1.5, 2.6);
      const blocked = wireBlock(p[0], p[1], vmax);
      const c = blocked ? steer(blocked.x, blocked.y, 1.8) : steer(p[0], p[1], last ? Math.min(vmax, 1.8) : vmax, last || p === approach);
      out.tx = c.tx; out.ty = c.ty;
      if (!last && c.d < (p === approach ? 2 : 2.6)) wp++;
      if (last && c.d < 0.8) out.brake = true;
      return out;
    }
    next(); return out;
  }
  function next() { log.push({ step: si, t: +S.t.toFixed(1) }); si++; phase = 'go'; wp = 0; hold = 0; stepT = 0; }
  return { input, log, get step() { return si; }, get done() { return si >= steps.length; } };
}

/** Run a level's solution headlessly. Returns the end state. */
export function solve(createSim, L, o = {}) {
  const S = createSim(L, o);
  const pilot = createPilot(S, L.sol || []);
  const maxT = o.maxT || 600;
  while (S.state === 'play' && S.t < maxT) { S.step(pilot.input()); S.events.length = 0; }
  return { S, state: S.state, reason: S.reason, t: S.t, fuel: S.fuelUsed, delivered: S.delivered, lost: S.lost, stars: S.state === 'won' ? S.stars() : [false, false, false], step: pilot.step };
}
