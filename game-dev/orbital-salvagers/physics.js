// The salvage sim: Newtonian 2D physics on the orbital plane, independent of drawing.
// Bodies are circles (the salvager, cargo, debris); the ship, walls and rocks are static
// capsules and circles; station arms are rotating capsules. Tethers are inelastic rope
// constraints (they only pull), solved on positions and velocities, so towing is stable:
// heavy cargo swings and drags you, and nothing gains energy from the rope.
import { clamp, rng, TAU } from './util.js';

export const CARGO = {
  crate: { r: 0.75, m: 1.5, name: 'Supply crate' },
  tank: { r: 0.95, m: 3.2, name: 'Fuel tank' },
  core: { r: 1.15, m: 6, name: 'Reactor core' },
  capsule: { r: 0.7, m: 1, fragile: true, name: 'Seed capsule' },
};
export const DT = 1 / 120, THRUST = 4.2, RANGE = 15, PLAYER_R = 0.55;
const E_WALL = 0.35, E_BODY = 0.5, MAXV = 40;

export function createSim(L, o = {}) {
  const assist = !!o.assist, r = rng(L.seed || 7);
  const S = {
    L, t: 0, assist, bodies: [], segs: [], circles: [], arms: [], wires: [], jets: [], tethers: [], events: [],
    fuel: L.fuel ?? 100, o2: (L.o2 ?? 150) * (assist ? 1.4 : 1), delivered: 0, lost: 0, fuelUsed: 0, state: 'play', reason: '',
    tools: new Set(L.tools || []), pushCd: 0, stun: 0, idleT: 0, drone: null, flare: null, exposed: 0, total: L.cargo.length,
  };
  S.fuel0 = S.fuel; S.o2max = S.o2; S.quota = L.quota ?? L.cargo.length;
  // the salvage yard's containment net: a soft ring that turns drifting things back
  { const pts = [[L.bay[0], L.bay[1]], ...L.cargo.map((c) => [c[0], c[1]])], cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length; S.net = { x: cx, y: cy, r: L.net || Math.max(38, ...pts.map((p) => Math.hypot(p[0] - cx, p[1] - cy) + 14)) }; }
  const body = (kind, x, y, rad, m, extra = {}) => { const b = { id: S.bodies.length, kind, x, y, vx: 0, vy: 0, a: r() * TAU, w: (r() - 0.5) * 1.2, r: rad, m, im: 1 / m, alive: true, ...extra }; S.bodies.push(b); return b; };
  S.player = body('player', L.player[0], L.player[1], PLAYER_R, 1, { w: 0 });
  L.cargo.forEach((c, i) => { const T = CARGO[c[2] || 'crate']; const b = body('cargo', c[0], c[1], T.r, T.m, { type: c[2] || 'crate', fragile: !!T.fragile, cargoIndex: i }); b.vx = c[3] || 0; b.vy = c[4] || 0; });
  for (const d of L.debris || []) { const dr = rng(d[4] || 3); for (let i = 0; i < d[3]; i++) { const a = dr() * TAU, q = Math.sqrt(dr()) * d[2]; const b = body('debris', d[0] + Math.cos(a) * q, d[1] + Math.sin(a) * q, 0.25 + dr() * 0.45, 0.3 + dr() * 0.6); b.vx = (dr() - 0.5) * (d[5] ?? 0.6); b.vy = (dr() - 0.5) * (d[5] ?? 0.6); b.w = (dr() - 0.5) * 3; } }
  // the salvage ship: a hull with a U-shaped bay opening toward `ang`
  const [bx, by, bang] = L.bay, ux = Math.cos(bang), uy = Math.sin(bang), vx = -uy, vy = ux;
  const BW = 6.4, BD = 5.2;
  const W = (a, b) => [bx + ux * a + vx * b, by + uy * a + vy * b];
  S.bay = { x: bx, y: by, ang: bang, ux, uy, vx, vy, BW, BD, mouth: W(1.5, 0), inside: W(-BD * 0.55, 0) };
  const seg = (p, q, rad = 0.35, extra = {}) => S.segs.push({ ax: p[0], ay: p[1], bx: q[0], by: q[1], r: rad, shield: true, ...extra });
  seg(W(0, BW / 2), W(-BD, BW / 2)); seg(W(0, -BW / 2), W(-BD, -BW / 2)); seg(W(-BD, -BW / 2), W(-BD, BW / 2));
  seg(W(0, BW / 2), W(0, BW / 2 + 4.5)); seg(W(0, -BW / 2), W(0, -BW / 2 - 4.5));
  seg(W(0, BW / 2 + 4.5), W(-16, BW / 2 + 4.5)); seg(W(0, -BW / 2 - 4.5), W(-16, -BW / 2 - 4.5)); seg(W(-16, BW / 2 + 4.5), W(-16, -BW / 2 - 4.5));
  S.hull = [W(0, BW / 2 + 4.5), W(-16, BW / 2 + 4.5), W(-16, -BW / 2 - 4.5), W(0, -BW / 2 - 4.5)];
  for (const w of L.walls || []) seg([w[0], w[1]], [w[2], w[3]], w[4] || 0.5, { wall: true });
  for (const c of L.rocks || []) S.circles.push({ x: c[0], y: c[1], r: c[2], shield: true });
  for (const a of L.arms || []) { S.arms.push({ x: a[0], y: a[1], len: a[2], n: a[3] || 2, w: a[4] || 0.4, ph: a[5] || 0, r: 0.5, hub: 1.3 }); S.circles.push({ x: a[0], y: a[1], r: 1.3, shield: true, hub: true }); }
  for (const w of L.wires || []) S.wires.push({ ax: w[0], ay: w[1], bx: w[2], by: w[3], on: w[4] ?? 2, off: w[5] ?? 2, ph: w[6] || 0, live: false, warn: false });
  for (const j of L.jets || []) { const a = (j[2] * Math.PI) / 180; S.jets.push({ x: j[0], y: j[1], dx: Math.cos(a), dy: Math.sin(a), len: j[3] || 12, str: j[4] || 3, period: j[5] || 0, duty: j[6] ?? 0.5, on: true }); }
  if (L.flare) { const a = (L.flare.sun * Math.PI) / 180; S.flare = { sx: Math.cos(a), sy: Math.sin(a), next: L.flare.first, every: L.flare.every || 60, warn: L.flare.warn || 8, dur: L.flare.dur || 5, phase: 'calm', left: L.flare.first, count: 0 }; }

  // ---------------------------------------------------------------- queries
  const segClosest = (s, x, y) => { const dx = s.bx - s.ax, dy = s.by - s.ay, t = clamp(((x - s.ax) * dx + (y - s.ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return [s.ax + dx * t, s.ay + dy * t]; };
  function armSegs(a) { const out = []; for (let i = 0; i < a.n; i++) { const ang = a.ph + a.w * S.t + (i / a.n) * TAU, c = Math.cos(ang), s = Math.sin(ang); out.push({ ax: a.x + c * a.hub, ay: a.y + s * a.hub, bx: a.x + c * a.len, by: a.y + s * a.len, r: a.r }); } return out; }
  S.armSegs = armSegs;
  /** Is a point shadowed from the sun by the ship, a wall or a rock? */
  function shadowed(x, y) {
    const f = S.flare; if (!f) return true;
    const sx = f.sx, sy = f.sy;
    for (const c of S.circles) { const ox = c.x - x, oy = c.y - y, t = ox * sx + oy * sy; if (t > 0 && t < 140 && ox * ox + oy * oy - t * t < c.r * c.r) return true; }
    for (const s of S.segs) { if (!s.shield) continue; const ex = s.bx - s.ax, ey = s.by - s.ay, den = sx * ey - sy * ex; if (Math.abs(den) < 1e-9) continue; const qx = s.ax - x, qy = s.ay - y, t = (qx * ey - qy * ex) / den, u = (qx * sy - qy * sx) / den; if (t > 0 && t < 140 && u >= 0 && u <= 1) return true; }
    return false;
  }
  S.shadowed = shadowed;
  const inBay = (b) => { const dx = b.x - S.bay.x, dy = b.y - S.bay.y, a = dx * ux + dy * uy, c = dx * vx + dy * vy; return a < -0.4 && a > -BD + 0.5 && Math.abs(c) < BW / 2 - 0.45; };
  S.inBay = inBay;
  /** The tractor beam reaches 10 m out of the bay mouth and pulls loose cargo in. */
  const inTractor = (b) => { const dx = b.x - S.bay.x, dy = b.y - S.bay.y, a = dx * ux + dy * uy, c = dx * vx + dy * vy; return a > -1 && a < 10.5 && Math.abs(c) < 3.2 + a * 0.22; };
  S.inTractor = inTractor;
  const ev = (type, x, y, extra) => { if (S.events.length < 64) S.events.push({ type, x, y, ...extra }); };

  // ---------------------------------------------------------------- input actions
  function fire(aim) {
    const P = S.player, max = S.tools.has('tether2') ? 2 : 1;
    if (S.tethers.length >= max || S.stun > 0) return false;
    let best = null, bs = 1e9;
    for (const b of S.bodies) {
      if (b.kind !== 'cargo' || !b.alive || S.tethers.some((t) => t.b === b) || (S.drone && S.drone.b === b)) continue;
      const dx = b.x - P.x, dy = b.y - P.y, d = Math.hypot(dx, dy); if (d > RANGE + b.r) continue;
      let sc;
      if (aim.id !== undefined) sc = aim.id === b.id ? 0 : 1e9;
      else { const ax = aim.x - P.x, ay = aim.y - P.y, al = Math.hypot(ax, ay) || 1, t = (dx * ax + dy * ay) / al, perp = Math.abs(dx * ay - dy * ax) / al; const near = Math.hypot(b.x - aim.x, b.y - aim.y); sc = Math.min(t > 0 && perp < b.r + 1.2 ? perp + t * 0.05 : 1e9, near < b.r + 2.2 ? near : 1e9); }
      if (sc < bs) { bs = sc; best = b; }
    }
    if (!best || bs >= 1e8) { ev('miss', P.x, P.y); return false; }
    S.tethers.push({ b: best, L: clamp(Math.hypot(best.x - P.x, best.y - P.y), 2, RANGE) });
    ev('tether', best.x, best.y); return true;
  }
  function release() { if (!S.tethers.length) return; for (const t of S.tethers) ev('release', t.b.x, t.b.y); S.tethers.length = 0; }
  function push() {
    const P = S.player; if (!S.tools.has('push') || S.pushCd > 0) return false;
    S.pushCd = 3;
    for (const b of S.bodies) { if (b === P || !b.alive) continue; const dx = b.x - P.x, dy = b.y - P.y, d = Math.hypot(dx, dy); if (d > 7 || d < 1e-3) continue; const k = (7 * (1 - d / 7)) / Math.sqrt(b.m); b.vx += (dx / d) * k; b.vy += (dy / d) * k; }
    ev('push', P.x, P.y); return true;
  }
  function sendDrone() {
    if (!S.tools.has('drone') || S.drone) return false;
    const P = S.player; let best = null, bd = 1e9;
    for (const b of S.bodies) { if (b.kind !== 'cargo' || !b.alive || S.tethers.some((t) => t.b === b)) continue; const d = Math.hypot(b.x - S.bay.mouth[0], b.y - S.bay.mouth[1]); if (d < bd) { bd = d; best = b; } }
    if (!best) return false;
    S.drone = { b: best, x: P.x, y: P.y, phase: 'fly' }; ev('drone', P.x, P.y); return true;
  }

  // ---------------------------------------------------------------- the step
  function collideStatic(b, s, svx = 0, svy = 0, hx, hy, w) {
    const [qx, qy] = segClosest(s, b.x, b.y), dx = b.x - qx, dy = b.y - qy, d = Math.hypot(dx, dy), R = b.r + s.r;
    if (d >= R || d < 1e-9) return;
    const nx = dx / d, ny = dy / d; b.x += nx * (R - d); b.y += ny * (R - d);
    if (w !== undefined) { svx = -w * (qy - hy); svy = w * (qx - hx); }
    const rvx = b.vx - svx, rvy = b.vy - svy, vn = rvx * nx + rvy * ny;
    if (vn < 0) { b.vx -= (1 + E_WALL) * vn * nx; b.vy -= (1 + E_WALL) * vn * ny; const tx = -ny, ty = nx, vt = rvx * tx + rvy * ty; b.vx -= vt * tx * 0.08; b.vy -= vt * ty * 0.08; impact(b, -vn, qx, qy); }
  }
  function impact(b, s, x, y) {
    if (s < 1.2) return;
    if (b.kind === 'player' && s > 5.5) { S.o2 -= (s - 5.5) * 5; ev('hurt', x, y, { s }); }
    else if (b.fragile && s > 3.6 && b.alive) { b.alive = false; S.lost++; S.tethers = S.tethers.filter((t) => t.b !== b); if (S.drone && S.drone.b === b) S.drone = null; ev('break', b.x, b.y); }
    else if (s > 2.5) ev('bump', x, y, { s, kind: b.kind });
  }
  function sub(inp) {
    const P = S.player, dt = DT;
    S.t += dt; S.pushCd -= dt; S.stun -= dt;
    // salvager thrust, brake and brake assist (fuel limited)
    let ax = 0, ay = 0;
    if (S.state === 'play' && S.stun <= 0 && S.fuel > 0) {
      let tx = inp.tx || 0, ty = inp.ty || 0; const tl = Math.hypot(tx, ty); if (tl > 1) { tx /= tl; ty /= tl; }
      const sp = Math.hypot(P.vx, P.vy), braking = inp.brake || (S.assist && tl < 0.05 && sp > 0.05 && !S.tethers.length);
      if (tl > 0.05) { ax = tx * THRUST; ay = ty * THRUST; }
      else if (braking && sp > 0.01) { const k = Math.min(THRUST * (inp.brake ? 1 : 0.6), sp / dt); ax = (-P.vx / sp) * k; ay = (-P.vy / sp) * k; }
      if (inp.brake && tl > 0.05 && sp > 0.01) { const k = Math.min(THRUST * 0.5, sp / dt); ax += (-P.vx / sp) * k; ay += (-P.vy / sp) * k; }
      const al = Math.hypot(ax, ay); if (al > THRUST) { ax *= THRUST / al; ay *= THRUST / al; }
      const use = (Math.hypot(ax, ay) * dt) / 1; S.fuel = Math.max(0, S.fuel - use); S.fuelUsed += use;
    }
    S.thrustX = ax / THRUST; S.thrustY = ay / THRUST;
    P.vx += ax * dt; P.vy += ay * dt;
    // reel (magnetic grapple winch)
    if (inp.reel && S.tools.has('reel')) for (const t of S.tethers) t.L = clamp(t.L - inp.reel * 3.5 * dt, 1.6 + t.b.r, RANGE);
    // decompression jets
    for (const j of S.jets) {
      j.on = !j.period || ((S.t + j.period * 0.25) % j.period) < j.period * j.duty;
      if (!j.on) continue;
      for (const b of S.bodies) { if (!b.alive) continue; const px = b.x - j.x, py = b.y - j.y, al = px * j.dx + py * j.dy; if (al < 0 || al > j.len) continue; const lat = Math.abs(px * j.dy - py * j.dx); if (lat > al * 0.32 + 0.8) continue; const k = (j.str * (1 - al / j.len)) / Math.sqrt(b.m); b.vx += j.dx * k * dt; b.vy += j.dy * k * dt; }
    }
    // tug drone: flies to its cargo, then hauls it into the bay
    const D = S.drone;
    if (D) {
      const b = D.b;
      if (!b.alive) S.drone = null;
      else if (D.phase === 'fly') { const dx = b.x - D.x, dy = b.y - D.y, d = Math.hypot(dx, dy); const s = Math.min(6 * dt, d); D.x += (dx / (d || 1)) * s; D.y += (dy / (d || 1)) * s; if (d < b.r + 0.6) D.phase = 'tow'; }
      else {
        const tgt = Math.hypot(b.x - S.bay.mouth[0], b.y - S.bay.mouth[1]) > 1.6 && !D.in ? S.bay.mouth : S.bay.inside; if (tgt === S.bay.inside) D.in = true;
        const dx = tgt[0] - b.x, dy = tgt[1] - b.y, d = Math.hypot(dx, dy), vmax = Math.min(2.4, d * 0.8 + 0.3);
        const wx = (dx / (d || 1)) * vmax - b.vx, wy = (dy / (d || 1)) * vmax - b.vy, wl = Math.hypot(wx, wy), acc = Math.min(1.6, wl / dt);
        if (wl > 1e-6) { b.vx += (wx / wl) * acc * dt; b.vy += (wy / wl) * acc * dt; }
        D.x = b.x + 0.2; D.y = b.y + b.r + 0.45;
      }
    }
    // the bay's tractor beam: draws loose cargo in along the bay axis
    for (const b of S.bodies) {
      if (b.kind !== 'cargo' || !b.alive || !inTractor(b)) continue;
      const tow = S.tethers.some((t) => t.b === b) ? 0.35 : 1, ix = S.bay.inside[0] - b.x, iy = S.bay.inside[1] - b.y, il = Math.hypot(ix, iy) || 1;
      const c = (b.x - S.bay.x) * vx + (b.y - S.bay.y) * vy, wx = (ix / il) * 2 - b.vx - vx * c * 0.6, wy = (iy / il) * 2 - b.vy - vy * c * 0.6, wl = Math.hypot(wx, wy);
      if (wl > 1e-6) { const acc = Math.min(1.8 * tow, wl * 2); b.vx += (wx / wl) * acc * dt; b.vy += (wy / wl) * acc * dt; }
    }
    // integrate
    for (const b of S.bodies) {
      if (!b.alive) continue;
      const v = Math.hypot(b.vx, b.vy); if (v > MAXV) { b.vx *= MAXV / v; b.vy *= MAXV / v; }
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt;
    }
    // the containment net
    for (const b of S.bodies) { if (!b.alive) continue; const dx = b.x - S.net.x, dy = b.y - S.net.y, d = Math.hypot(dx, dy), R = S.net.r - b.r; if (d > R) { const nx = dx / d, ny = dy / d; b.x = S.net.x + nx * R; b.y = S.net.y + ny * R; const vn = b.vx * nx + b.vy * ny; if (vn > 0) { b.vx -= 1.6 * vn * nx; b.vy -= 1.6 * vn * ny; if (vn > 0.4) ev('net', b.x, b.y); } } }
    // collisions: statics, rotating arms, body pairs
    const armS = S.arms.map(armSegs);
    for (let it = 0; it < 2; it++) {
      for (const b of S.bodies) {
        if (!b.alive) continue;
        for (const s of S.segs) collideStatic(b, s);
        for (const c of S.circles) { const dx = b.x - c.x, dy = b.y - c.y, d = Math.hypot(dx, dy), R = b.r + c.r; if (d < R && d > 1e-9) { const nx = dx / d, ny = dy / d; b.x += nx * (R - d); b.y += ny * (R - d); const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= (1 + E_WALL) * vn * nx; b.vy -= (1 + E_WALL) * vn * ny; impact(b, -vn, c.x + nx * c.r, c.y + ny * c.r); } } }
        S.arms.forEach((a, ai) => { for (const s of armS[ai]) collideStatic(b, s, 0, 0, a.x, a.y, a.w); });
      }
      for (let i = 0; i < S.bodies.length; i++) {
        const A = S.bodies[i]; if (!A.alive) continue;
        for (let j = i + 1; j < S.bodies.length; j++) {
          const B = S.bodies[j]; if (!B.alive) continue;
          const dx = B.x - A.x, dy = B.y - A.y, R = A.r + B.r; if (dx > R || dx < -R || dy > R || dy < -R) continue;
          const d = Math.hypot(dx, dy); if (d >= R || d < 1e-9) continue;
          const nx = dx / d, ny = dy / d, pen = R - d, sum = A.im + B.im;
          A.x -= nx * pen * (A.im / sum); A.y -= ny * pen * (A.im / sum); B.x += nx * pen * (B.im / sum); B.y += ny * pen * (B.im / sum);
          const vn = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
          if (vn < 0) { const jj = (-(1 + E_BODY) * vn) / sum; A.vx -= nx * jj * A.im; A.vy -= ny * jj * A.im; B.vx += nx * jj * B.im; B.vy += ny * jj * B.im; impact(A, -vn, A.x + nx * A.r, A.y + ny * A.r); impact(B, -vn, B.x - nx * B.r, B.y - ny * B.r); }
        }
      }
    }
    // tethers: inelastic rope, pulls only
    for (let it = 0; it < 3; it++) for (const t of S.tethers) {
      const b = t.b, dx = b.x - P.x, dy = b.y - P.y, d = Math.hypot(dx, dy);
      if (d <= t.L || d < 1e-9) continue;
      const nx = dx / d, ny = dy / d, sum = P.im + b.im, c = d - t.L;
      P.x += nx * c * (P.im / sum); P.y += ny * c * (P.im / sum); b.x -= nx * c * (b.im / sum); b.y -= ny * c * (b.im / sum);
      const rv = (b.vx - P.vx) * nx + (b.vy - P.vy) * ny;
      if (rv > 0) { const jj = rv / sum; P.vx += nx * jj * P.im; P.vy += ny * jj * P.im; b.vx -= nx * jj * b.im; b.vy -= ny * jj * b.im; }
    }
    // live conduits: zap the salvager, burn through tethers
    for (const w of S.wires) {
      const cyc = w.on + w.off, ph = ((S.t + w.ph) % cyc + cyc) % cyc;
      const was = w.live; w.live = ph < w.on; w.warn = !w.live && ph > cyc - 1;
      if (w.live && !was) ev('wire', (w.ax + w.bx) / 2, (w.ay + w.by) / 2);
      if (!w.live) continue;
      const [qx, qy] = segClosest(w, P.x, P.y);
      if (Math.hypot(P.x - qx, P.y - qy) < P.r + 0.35 && S.stun <= 0) { S.o2 -= 12; S.stun = 0.9; const dx = P.x - qx, dy = P.y - qy, d = Math.hypot(dx, dy) || 1; P.vx = (dx / d) * 4; P.vy = (dy / d) * 4; release(); ev('zap', qx, qy); }
      for (let k = S.tethers.length - 1; k >= 0; k--) { const b = S.tethers[k].b; if (segX(P.x, P.y, b.x, b.y, w.ax, w.ay, w.bx, w.by)) { S.tethers.splice(k, 1); ev('burn', (P.x + b.x) / 2, (P.y + b.y) / 2); } }
    }
    // the bay: cargo that drifts in slowly is secured by the tractor field
    for (const b of S.bodies) {
      if (b.kind !== 'cargo' || !b.alive || !inBay(b)) continue;
      const rvx = b.vx, rvy = b.vy; if (Math.hypot(rvx, rvy) > 3.2) continue;
      b.alive = false; b.captured = true; S.delivered++; S.tethers = S.tethers.filter((t) => t.b !== b); if (S.drone && S.drone.b === b) S.drone = null;
      ev('deliver', b.x, b.y, { type: b.type });
    }
    // solar flares: hide in a shadow
    const F = S.flare;
    if (F) {
      const since = S.t - F.next;
      F.phase = since >= 0 && since < F.dur ? 'active' : since >= -F.warn && since < 0 ? 'warn' : 'calm';
      F.left = F.next - S.t;
      if (since >= F.dur) { F.next += F.every; F.count++; }
      if (F.phase === 'active' && S.state === 'play') { const sh = shadowed(P.x, P.y); if (!sh) { S.o2 -= 9 * dt; S.exposed += dt; if (Math.random() < dt * 4) ev('burnFlare', P.x, P.y); } }
    }
    if (S.state === 'play') S.o2 -= dt;
  }
  function segX(ax, ay, bx, by, cx, cy, dx, dy) {
    const d1 = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax), d2 = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
    const d3 = (dx - cx) * (ay - cy) - (dy - cy) * (ax - cx), d4 = (dx - cx) * (by - cy) - (dy - cy) * (bx - cx);
    return d1 * d2 < 0 && d3 * d4 < 0;
  }
  S.segX = segX;
  function judge() {
    if (S.state !== 'play') return;
    const left = S.bodies.filter((b) => b.kind === 'cargo' && b.alive).length;
    if (S.o2 <= 0) { S.o2 = 0; S.state = 'lost'; S.reason = 'o2'; release(); ev('fail', S.player.x, S.player.y); return; }
    if (left === 0) { if (S.delivered >= S.quota) { S.state = 'won'; ev('win', S.player.x, S.player.y); } else { S.state = 'lost'; S.reason = 'cargo'; ev('fail', S.player.x, S.player.y); } return; }
    if (S.delivered + left < S.quota) { S.state = 'lost'; S.reason = 'cargo'; ev('fail', S.player.x, S.player.y); return; }
    const P = S.player, sp = Math.hypot(P.vx, P.vy);
    S.idleT = S.fuel <= 0 && !S.tethers.length && !S.drone && sp < 0.15 ? S.idleT + DT : 0;
    if (S.idleT > 5) { S.state = 'lost'; S.reason = 'fuel'; ev('fail', P.x, P.y); }
  }
  /** Advance by one fixed step; edge actions in `inp` (fire, release, push, drone) apply once. */
  S.step = (inp = {}) => {
    if (S.state === 'play') {
      if (inp.fire) fire(inp.fire);
      if (inp.release) release();
      if (inp.push) push();
      if (inp.drone) sendDrone();
    }
    sub(inp); judge();
  };
  S.energy = () => S.bodies.reduce((s, b) => s + (b.alive ? 0.5 * b.m * (b.vx * b.vx + b.vy * b.vy) : 0), 0);
  S.momentum = () => S.bodies.reduce((s, b) => (b.alive ? [s[0] + b.m * b.vx, s[1] + b.m * b.vy] : s), [0, 0]);
  S.stars = () => {
    const L = S.L, par = L.par || { time: 120, fuel: 60 };
    return [S.lost === 0 && S.delivered === S.total, S.fuelUsed <= par.fuel, S.t <= par.time];
  };
  return S;
}
