// Car physics (pure, deterministic, no three.js): a rigid body on four
// raycast suspension struts. Tyres use a slip-angle grip curve (rises to a
// peak, then falls away) inside a friction circle, so the car can slide,
// drift and be caught with countersteer. Weight transfer comes from the
// springs themselves. Fixed 120 Hz steps.
import { SURFACES, WEATHER, query, nearestIndex, at, DS, S_TARMAC, S_GRAVEL, S_SNOW, S_MUD, S_WATER, S_GRASS, S_ICE } from './stages.js';
import { clamp } from './util.js';

export const DT = 1 / 120;
const G = 9.81;

// Fictional cars. `surf` multiplies grip per surface (tarmac, gravel, snow, mud, water, grass, ice).
export const CARS = [
  { id: 'wren', name: 'Wren S1', maker: 'Halden', unlock: 0, kind: 'hatch',
    blurb: 'A light front-drive hatchback. Nimble, forgiving and happy to be thrown about.',
    mass: 1000, len: 3.9, wid: 1.72, hgt: 1.38, wb: 2.42, front: 0.61, cgH: 0.5, track: 1.48, wr: 0.31, travel: 0.18, stiff: 1, damp: 1, arbF: 9000, arbR: 4500,
    drive: 'fwd', split: 1, torque: 205, idle: 900, red: 7600, gears: [3.35, 2.1, 1.52, 1.2, 0.98, 0.83], final: 4.05, turbo: false,
    brake: 10500, bias: 0.64, steer: 0.62, grip: 1.0, cdA: 0.72, yaw: 1, surf: [1, 1, 1, 1, 1, 1, 1], vmax: 52,
    stats: { speed: 2, accel: 2, grip: 3, drift: 2 } },
  { id: 'tarn', name: 'Tarn 9 Turbo', maker: 'Ostra', unlock: 3, kind: 'sedan',
    blurb: 'A boxy nineties four-wheel-drive sedan with a big turbo. Planted, fast and loud.',
    mass: 1250, len: 4.35, wid: 1.76, hgt: 1.42, wb: 2.56, front: 0.58, cgH: 0.52, track: 1.52, wr: 0.32, travel: 0.19, stiff: 1.05, damp: 1, arbF: 8000, arbR: 7000,
    drive: 'awd', split: 0.42, torque: 370, idle: 950, red: 7000, gears: [3.2, 2.05, 1.5, 1.18, 0.96, 0.8], final: 4.1, turbo: true,
    brake: 13500, bias: 0.6, steer: 0.6, grip: 1.03, cdA: 0.78, yaw: 1.05, surf: [1, 1.04, 1.05, 1.03, 1, 1, 1.02], vmax: 60,
    stats: { speed: 4, accel: 4, grip: 4, drift: 3 } },
  { id: 'corvid', name: 'Corvid RS', maker: 'Vire', unlock: 8, kind: 'coupe',
    blurb: 'A rear-drive coupe with a big six. Slides at a twitch of the throttle; catch it early.',
    mass: 1180, len: 4.25, wid: 1.78, hgt: 1.3, wb: 2.5, front: 0.53, cgH: 0.47, track: 1.54, wr: 0.32, travel: 0.17, stiff: 1.1, damp: 1.05, arbF: 9500, arbR: 8500,
    drive: 'rwd', split: 0, torque: 400, idle: 900, red: 7800, gears: [3.1, 2.0, 1.48, 1.17, 0.96, 0.8], final: 3.9, turbo: false,
    brake: 13000, bias: 0.62, steer: 0.66, grip: 1.0, cdA: 0.7, yaw: 0.95, surf: [1.03, 0.96, 0.96, 0.95, 1, 0.97, 1], vmax: 64,
    stats: { speed: 5, accel: 4, grip: 3, drift: 5 } },
  { id: 'mako', name: 'Mako 4x4', maker: 'Mott', unlock: 15, kind: 'buggy',
    blurb: 'A long-travel four-wheel-drive buggy. Floats over gravel, mud and snow.',
    mass: 960, len: 3.7, wid: 1.84, hgt: 1.5, wb: 2.5, front: 0.5, cgH: 0.58, track: 1.62, wr: 0.36, travel: 0.3, stiff: 0.8, damp: 1.1, arbF: 6500, arbR: 5500,
    drive: 'awd', split: 0.5, torque: 300, idle: 900, red: 7200, gears: [3.4, 2.2, 1.6, 1.25, 1.02], final: 4.2, turbo: false,
    brake: 11000, bias: 0.56, steer: 0.64, grip: 0.98, cdA: 0.9, yaw: 1, surf: [0.94, 1.12, 1.14, 1.16, 1.05, 1.1, 1.05], vmax: 52,
    stats: { speed: 3, accel: 4, grip: 4, drift: 4 } },
];
export const carById = (id) => CARS.find((c) => c.id === id) || CARS[0];

// ---- tiny vector helpers on plain arrays ----
function qToM(q, m) {
  const [x, y, z, w] = q, xx = x * x, yy = y * y, zz = z * z, xy = x * y, xz = x * z, yz = y * z, wx = w * x, wy = w * y, wz = w * z;
  m[0] = 1 - 2 * (yy + zz); m[1] = 2 * (xy - wz); m[2] = 2 * (xz + wy);
  m[3] = 2 * (xy + wz); m[4] = 1 - 2 * (xx + zz); m[5] = 2 * (yz - wx);
  m[6] = 2 * (xz - wy); m[7] = 2 * (yz + wx); m[8] = 1 - 2 * (xx + yy);
}
function qFromYaw(yaw, pitch = 0, roll = 0) {
  // yaw about +Y: heading 0 = facing -Z
  const cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2), cr = Math.cos(roll / 2), sr = Math.sin(roll / 2);
  // q = qy * qx * qz
  const qy = [0, sy, 0, cy], qx = [sp, 0, 0, cp], qz = [0, 0, sr, cr];
  return qMul(qMul(qy, qx), qz);
}
function qMul(a, b) {
  return [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
}

export function createCar(def) {
  const wheels = [];
  const a = def.wb * (1 - def.front), b = def.wb * def.front; // CG to front / rear axle
  for (let i = 0; i < 4; i++) {
    const front = i < 2, left = i % 2 === 0;
    const share = (front ? def.front : 1 - def.front) / 2, W = def.mass * G * share;
    const k = (W / (0.45 * def.travel)) * def.stiff, c = 2 * 0.42 * Math.sqrt(k * def.mass * share) * def.damp;
    const xEq = W / k;
    const mountY = (def.wr - def.cgH) + (def.travel - xEq);
    wheels.push({ front, left, lx: (left ? -1 : 1) * def.track / 2, ly: mountY, lz: front ? -a : b, k, c, Wst: W,
      driven: def.drive === 'awd' || (def.drive === 'fwd' ? front : !front),
      comp: 0, compPrev: 0, load: 0, contact: false, surf: 0, cx: 0, cy: 0, cz: 0, nx: 0, ny: 1, nz: 0, susLen: def.travel,
      slip: 0, slide: 0, spin: 0, lock: 0, rot: 0, omega: 0, vl: 0, vs: 0, hit: 0 });
  }
  const I = [def.mass / 12 * (def.hgt * def.hgt + def.len * def.len) * 0.85, def.mass / 12 * (def.wid * def.wid + def.len * def.len) * def.yaw, def.mass / 12 * (def.wid * def.wid + def.hgt * def.hgt) * 1.1];
  const car = {
    def, wheels, I, m: new Float64Array(9),
    p: [0, 0, 0], v: [0, 0, 0], w: [0, 0, 0], q: [0, 0, 0, 1],
    steer: 0, gear: 1, rpm: def.idle, boost: 0, shiftT: 0, revT: 0, throttle: 0, brake: 0, hb: 0,
    si: 0, s: 0, lap: 0, dist: 0, d: 0, speed: 0, fwdSpeed: 0, air: 0, upT: 0, hit: 0, hitT: 0, nan: 0, onGround: 0, slipAngle: 0,
    gripMul: [1, 1, 1, 1, 1, 1, 1], assist: 0.5, lastSurf: 0, nDriven: wheels.filter((x) => x.driven).length,
  };
  qToM(car.q, car.m);
  return car;
}

/** Put the car on the road centre at distance `s`, facing along the road. */
export function placeCar(car, st, s, lateral = 0) {
  const c = at(st, s);
  const yaw = Math.atan2(-c.tx, -c.tz);
  const rx = -c.tz, rz = c.tx;
  const pitch = Math.atan2(st.y[Math.min(st.N - 1, c.i + 2)] - st.y[Math.max(0, c.i - 2)], 4 * DS);
  car.q = qFromYaw(yaw, pitch, 0);
  qToM(car.q, car.m);
  car.p = [c.x + rx * lateral, c.y + c.bank * lateral + car.def.cgH + 0.02, c.z + rz * lateral];
  car.v = [0, 0, 0]; car.w = [0, 0, 0];
  car.steer = 0; car.gear = 1; car.rpm = car.def.idle; car.shiftT = 0; car.boost = 0; car.upT = 0; car.air = 0; car.revT = 0;
  car.si = c.i; car.s = s; car.lap = st.loop ? Math.floor(s / st.L) : 0;
  for (const w of car.wheels) { w.comp = w.compPrev = w.Wst / w.k; w.load = w.Wst; w.contact = true; w.slip = w.slide = w.spin = w.lock = 0; }
}

export function setConditions(car, weather, assist) {
  const W = WEATHER[weather] || WEATHER.clear;
  for (let i = 0; i < 7; i++) car.gripMul[i] = W.grip[i] * car.def.grip * car.def.surf[i];
  car.assist = assist;
}

function torqueAt(def, rpm) {
  const t = clamp((rpm - def.idle) / (def.red - def.idle), 0, 1);
  return def.torque * (0.58 + 0.42 * Math.sin(Math.min(Math.PI, t * Math.PI * 0.92 + 0.35)));
}

const Q = {}, Q2 = {};
const tmp = { f: [0, 0, 0] };

/** One physics step. inp: {steer -1..1, throttle 0..1, brake 0..1, hb 0|1}. */
export function stepCar(car, st, inp, dt = DT) {
  const def = car.def, m = car.m, mass = def.mass, ws = car.wheels;
  const p = car.p, v = car.v, w = car.w;
  // body axes
  const Rx = m[0], Ry = m[3], Rz = m[6], Ux = m[1], Uy = m[4], Uz = m[7], Fx_ = -m[2], Fy_ = -m[5], Fz_ = -m[8];
  const vF = v[0] * Fx_ + v[1] * Fy_ + v[2] * Fz_, vR = v[0] * Rx + v[1] * Ry + v[2] * Rz;
  const speed = Math.hypot(v[0], v[1], v[2]);
  car.speed = speed; car.fwdSpeed = vF;

  // ---- driver controls: steering relative to the direction of travel ----
  let thr = clamp(inp.throttle || 0, 0, 1), brk = clamp(inp.brake || 0, 0, 1);
  const hb = inp.hb ? 1 : 0;
  const beta = speed > 1.5 ? Math.atan2(vR, Math.max(Math.abs(vF), 1)) * Math.sign(vF || 1) : 0;
  car.slipAngle = beta;
  const maxAt = def.steer * clamp(1.3 / (1 + Math.abs(vF) / 22), 0.3, 1);
  let target = clamp(inp.steer || 0, -1, 1) * maxAt;
  if (vF > 3) target += clamp(beta, -0.6, 0.6) * car.assist * clamp((vF - 3) / 6, 0, 1);
  target = clamp(target, -def.steer, def.steer);
  const rate = 4.2 * dt;
  car.steer += clamp(target - car.steer, -rate, rate);

  // ---- gearbox: automatic, with reverse ----
  if (inp.hold) car.revT = 0;
  else if (car.gear > 0) {
    if (brk > 0.5 && thr < 0.1 && vF < 0.8) { car.revT += dt; if (car.revT > 0.35) { car.gear = -1; car.revT = 0; } } else car.revT = 0;
  } else {
    if (thr > 0.5 && brk < 0.1 && vF > -0.8) { car.revT += dt; if (car.revT > 0.2) { car.gear = 1; car.revT = 0; } } else car.revT = 0;
    const t2 = thr; thr = brk; brk = t2; // in reverse the pedals swap
  }
  car.throttle = thr; car.brake = brk; car.hb = hb;
  const gears = def.gears, ratio = car.gear < 0 ? -3.3 : gears[car.gear - 1];
  // driven wheel speed
  let vd = 0, nd = 0;
  for (const wh of ws) if (wh.driven) { vd += wh.vl; nd++; }
  vd /= nd || 1;
  let maxSpin = 0; for (const wh of ws) if (wh.driven) maxSpin = Math.max(maxSpin, wh.spin);
  const rpmRoad = Math.abs(vd) / def.wr * Math.abs(ratio) * def.final * 9.549;
  let rpmT = Math.max(def.idle + thr * (car.gear === 1 || car.gear < 0 ? 2600 : 600) * clamp(1 - rpmRoad / 3500, 0, 1), rpmRoad) + maxSpin * 1600 * thr;
  if (car.air > 0.15 || inp.hold) rpmT = def.idle + thr * (def.red - def.idle) * 0.85;
  car.rpm += (Math.min(def.red + 150, rpmT) - car.rpm) * Math.min(1, dt * 18);
  if (car.shiftT > 0) car.shiftT -= dt;
  else if (car.gear > 0) {
    if (car.rpm > def.red * 0.95 && car.gear < gears.length && thr > 0.2) { car.gear++; car.shiftT = 0.17; }
    else if (car.gear > 1) { const down = car.rpm * gears[car.gear - 2] / gears[car.gear - 1]; if (down < def.red * 0.8 && (car.rpm < def.red * 0.5 || (brk > 0.3 && car.rpm < def.red * 0.66))) { car.gear--; car.shiftT = 0.12; } }
  }
  let Fdrive = 0;
  if (car.shiftT <= 0 && thr > 0 && !inp.hold) {
    let T = torqueAt(def, car.rpm);
    if (def.turbo) { car.boost += ((car.rpm > 3200 ? thr : 0) - car.boost) * Math.min(1, dt * 2.5); T *= 0.72 + 0.4 * car.boost; }
    if (car.rpm >= def.red) T *= 0.1;
    Fdrive = T * ratio * def.final * 0.9 / def.wr * thr;
  } else if (def.turbo) car.boost *= 1 - Math.min(1, dt * 4);
  const engBrake = car.gear > 0 && thr < 0.05 ? -Math.sign(vd) * clamp(Math.abs(vd) / 2, 0, 1) * 380 * (car.rpm / def.red) * Math.abs(ratio) : 0;

  // ---- forces ----
  let FX = 0, FY = -mass * G, FZ = 0, TX = 0, TY = 0, TZ = 0;
  const addF = (fx, fy, fz, px, py, pz) => { FX += fx; FY += fy; FZ += fz; const rx = px - p[0], ry = py - p[1], rz = pz - p[2]; TX += ry * fz - rz * fy; TY += rz * fx - rx * fz; TZ += rx * fy - ry * fx; };
  let contacts = 0;
  // suspension pass
  for (const wh of ws) {
    const Mx = p[0] + m[0] * wh.lx + m[1] * wh.ly + m[2] * wh.lz, My = p[1] + m[3] * wh.lx + m[4] * wh.ly + m[5] * wh.lz, Mz = p[2] + m[6] * wh.lx + m[7] * wh.ly + m[8] * wh.lz;
    query(st, Mx, Mz, car.si, Q);
    let un = Ux * Q.nx + Uy * Q.ny + Uz * Q.nz;
    let t = un > 0.2 ? (My - Q.h) * Q.ny / un : 99;
    if (t < 2) { query(st, Mx - Ux * t, Mz - Uz * t, car.si, Q); un = Ux * Q.nx + Uy * Q.ny + Uz * Q.nz; t = un > 0.2 ? ((Mx - (Mx - Ux * t)) * Q.nx + (My - Q.h) * Q.ny + (Mz - (Mz - Uz * t)) * Q.nz) / un : 99; }
    const reach = def.travel + def.wr;
    wh.compPrev = wh.comp;
    if (t < reach) {
      wh.contact = true; contacts++;
      wh.comp = reach - t; wh.susLen = Math.max(0, t - def.wr);
      wh.cx = Mx - Ux * t; wh.cy = My - Uy * t; wh.cz = Mz - Uz * t;
      wh.nx = Q.nx; wh.ny = Q.ny; wh.nz = Q.nz; wh.surf = Q.surf;
    } else { wh.contact = false; wh.comp = 0; wh.susLen = def.travel; wh.load = 0; }
  }
  // spring + damper + anti-roll
  for (let ax = 0; ax < 2; ax++) {
    const L = ws[ax * 2], Rw = ws[ax * 2 + 1], karb = ax ? def.arbR : def.arbF;
    for (const wh of [L, Rw]) {
      if (!wh.contact) continue;
      let N = wh.k * wh.comp + wh.c * (wh.comp - wh.compPrev) / dt;
      if (wh.comp > def.travel) N += wh.k * 9 * (wh.comp - def.travel);
      wh.load = N;
    }
    if (L.contact && Rw.contact) { const f = karb * (L.comp - Rw.comp); L.load += f; Rw.load -= f; }
    else if (L.contact) L.load += karb * L.comp * 0.5;
    else if (Rw.contact) Rw.load += karb * Rw.comp * 0.5;
  }
  // tyres
  const brakeTotal = def.brake * brk;
  const nDriven = car.nDriven;
  for (let i = 0; i < 4; i++) {
    const wh = ws[i];
    wh.slip = 0; wh.slide = 0; wh.spin = 0; wh.lock = 0;
    if (!wh.contact) { wh.omega += ((wh.driven ? Fdrive * 0.004 : 0) - wh.omega * 0.6) * dt; continue; }
    const N = Math.max(0, Math.min(wh.load, mass * G * 2.2));
    wh.load = N;
    addF(Ux * N, Uy * N, Uz * N, wh.cx, wh.cy, wh.cz);
    // wheel heading in the ground plane
    const sa = wh.front ? car.steer : 0, cs = Math.cos(sa), sn = Math.sin(sa);
    let fx = Fx_ * cs + Rx * sn, fy = Fy_ * cs + Ry * sn, fz = Fz_ * cs + Rz * sn;
    const dn = fx * wh.nx + fy * wh.ny + fz * wh.nz; fx -= wh.nx * dn; fy -= wh.ny * dn; fz -= wh.nz * dn;
    const fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl;
    const rx = fy * wh.nz - fz * wh.ny, ry = fz * wh.nx - fx * wh.nz, rz = fx * wh.ny - fy * wh.nx;
    const ox = wh.cx - p[0], oy = wh.cy - p[1], oz = wh.cz - p[2];
    const vcx = v[0] + w[1] * oz - w[2] * oy, vcy = v[1] + w[2] * ox - w[0] * oz, vcz = v[2] + w[0] * oy - w[1] * ox;
    const vl = vcx * fx + vcy * fy + vcz * fz, vs = vcx * rx + vcy * ry + vcz * rz;
    wh.vl = vl; wh.vs = vs;
    const S = SURFACES[wh.surf];
    const loadK = clamp(1 - 0.1 * (N / wh.Wst - 1), 0.82, 1.08);
    const mu = S.mu * car.gripMul[wh.surf] * loadK, maxF = mu * N;
    // lateral grip curve
    const alpha = Math.atan2(vs, Math.max(Math.abs(vl), 2.5));
    const xk = Math.abs(alpha) / S.peak;
    const curve = xk < 1 ? Math.sin(xk * Math.PI / 2) : Math.max(S.fall, 1 - (1 - S.fall) * (xk - 1) / 1.3);
    let Fy = -Math.sign(alpha) * maxF * curve;
    // longitudinal
    let Fx = 0;
    if (wh.driven) Fx += Fdrive / nDriven + engBrake / nDriven;
    const bshare = brakeTotal * (wh.front ? def.bias : 1 - def.bias) / 2;
    const vsgn = clamp(vl / 0.4, -1, 1);
    Fx -= bshare * vsgn;
    Fx -= S.rr * N * clamp(vl / 0.5, -1, 1);
    Fx -= S.drag * 40 * vl;
    let sliding = false;
    if (hb && !wh.front) {
      // handbrake: the rear wheels lock and slide
      const vp = Math.hypot(vl, vs), k = maxF * 0.78;
      if (vp > 0.6) { Fx = -k * vl / vp; Fy = -k * vs / vp; } else { Fx = -k * vl / 0.6; Fy = -k * vs / 0.6; }
      wh.lock = 1; sliding = vp > 1;
    } else {
      if (wh.driven && Math.abs(Fdrive / nDriven) > maxF * 0.95) {
        const spin = Math.abs(Fdrive / nDriven) / maxF - 0.95;
        wh.spin = Math.min(2, spin * 1.6);
        Fx = Math.sign(Fx) * maxF * 0.9;
        Fy *= clamp(1 - spin * 0.9, 0.3, 1);
      }
      if (bshare > maxF * 1.05 && Math.abs(vl) > 1.5) { wh.lock = 1; Fx = -Math.sign(vl) * maxF * 0.88; Fy *= 0.45; }
      const mag = Math.hypot(Fx, Fy);
      if (mag > maxF) { Fx *= maxF / mag; Fy *= maxF / mag; }
    }
    wh.slip = Math.max(0, xk - 0.85) + wh.spin + wh.lock * (Math.abs(vl) > 1 ? 1 : 0);
    wh.slide = sliding ? Math.hypot(vl, vs) : Math.abs(vs) * clamp(xk - 0.7, 0, 1) + (wh.spin > 0 ? wh.spin * 6 : 0) + (wh.lock ? Math.abs(vl) : 0);
    addF(fx * Fx + rx * Fy, fy * Fx + ry * Fy, fz * Fx + rz * Fy, wh.cx, wh.cy, wh.cz);
    // visual wheel spin
    wh.omega = wh.lock ? 0 : (vl / def.wr) * (1 + wh.spin * 0.8);
  }
  for (const wh of ws) wh.rot += wh.omega * dt;
  car.onGround = contacts;
  car.air = contacts ? 0 : car.air + dt;
  // aerodynamics: drag and a little downforce
  const dk = 0.6 * def.cdA * speed;
  FX -= dk * v[0]; FY -= dk * v[1]; FZ -= dk * v[2];
  const down = 0.18 * speed * speed;
  FX -= Ux * down; FY -= Uy * down; FZ -= Uz * down;
  // stability assist: past ~12 degrees of slide, pull the yaw rate towards what the steering asks for
  if (contacts >= 2 && car.assist > 0 && Math.abs(beta) > 0.2 && vF > 4) {
    const wU = w[0] * Ux + w[1] * Uy + w[2] * Uz;
    const want = vF * Math.tan(clamp(inp.steer || 0, -1, 1) * maxAt) / def.wb;
    const k = -(wU - (-want)) * car.I[1] * 3.2 * car.assist * clamp((Math.abs(beta) - 0.2) * 3.3, 0, 1);
    TX += Ux * k; TY += Uy * k; TZ += Uz * k;
  }

  // ---- integrate ----
  v[0] += FX / mass * dt; v[1] += FY / mass * dt; v[2] += FZ / mass * dt;
  // angular: w += M diag(1/I) M^T tau dt
  const tb0 = m[0] * TX + m[3] * TY + m[6] * TZ, tb1 = m[1] * TX + m[4] * TY + m[7] * TZ, tb2 = m[2] * TX + m[5] * TY + m[8] * TZ;
  const a0 = tb0 / car.I[0] * dt, a1 = tb1 / car.I[1] * dt, a2 = tb2 / car.I[2] * dt;
  w[0] += m[0] * a0 + m[1] * a1 + m[2] * a2; w[1] += m[3] * a0 + m[4] * a1 + m[5] * a2; w[2] += m[6] * a0 + m[7] * a1 + m[8] * a2;
  const wd = 1 - dt * (contacts ? 0.15 : 0.6); w[0] *= wd; w[1] *= wd; w[2] *= wd;
  const wl = Math.hypot(w[0], w[1], w[2]); if (wl > 14) { w[0] *= 14 / wl; w[1] *= 14 / wl; w[2] *= 14 / wl; }
  const vl2 = Math.hypot(v[0], v[1], v[2]); if (vl2 > 95) { v[0] *= 95 / vl2; v[1] *= 95 / vl2; v[2] *= 95 / vl2; }
  p[0] += v[0] * dt; p[1] += v[1] * dt; p[2] += v[2] * dt;
  const q = car.q, hx = w[0] * dt * 0.5, hy = w[1] * dt * 0.5, hz = w[2] * dt * 0.5;
  const qx = q[0] + (hx * q[3] + hy * q[2] - hz * q[1]), qy = q[1] + (hy * q[3] + hz * q[0] - hx * q[2]), qz = q[2] + (hz * q[3] + hx * q[1] - hy * q[0]), qw = q[3] - (hx * q[0] + hy * q[1] + hz * q[2]);
  const ql = Math.hypot(qx, qy, qz, qw) || 1; q[0] = qx / ql; q[1] = qy / ql; q[2] = qz / ql; q[3] = qw / ql;
  qToM(q, m);

  // ---- collisions: chassis points against barriers and the ground ----
  car.hit = 0;
  collide(car, st);

  // ---- progress along the stage ----
  query(st, p[0], p[2], car.si, Q2);
  const prevS = car.s;
  let s = Q2.s;
  if (st.loop) {
    const base = car.lap * st.L;
    let ss = base + s;
    if (ss - prevS < -st.L / 2) { car.lap++; ss += st.L; } else if (ss - prevS > st.L / 2) { car.lap--; ss -= st.L; }
    s = ss;
  }
  car.si = Q2.i; car.s = s; car.d = Q2.d; car.lastSurf = ws[2].contact ? ws[2].surf : Q2.surf;
  car.upT = m[4] < 0.25 ? car.upT + dt : 0;
  if (!(isFinite(p[0]) && isFinite(p[1]) && isFinite(p[2]) && isFinite(v[0]) && isFinite(w[0]) && isFinite(q[0]))) { car.nan++; recover(car, st, prevS); }
}

const CP = [];
function collide(car, st) {
  const def = car.def, m = car.m, p = car.p;
  if (!CP.length) for (const z of [-0.5, 0, 0.5]) for (const x of [-0.5, 0.5]) for (const y of [0, 1]) if (!(z === 0 && y === 1)) CP.push([x, y, z]);
  const hl = def.len / 2 * 0.96, hwid = def.wid / 2 * 0.95, yb = -def.cgH + 0.17, yt = def.hgt - def.cgH - 0.05;
  let maxPen = 0, pnx = 0, pnz = 0;
  for (const c of CP) {
    const lx = c[0] * 2 * hwid, ly = c[1] ? yt : yb, lz = c[2] * 2 * hl * (c[1] ? 0.7 : 1);
    const px = p[0] + m[0] * lx + m[1] * ly + m[2] * lz, py = p[1] + m[3] * lx + m[4] * ly + m[5] * lz, pz = p[2] + m[6] * lx + m[7] * ly + m[8] * lz;
    query(st, px, pz, car.si, Q);
    const ad = Math.abs(Q.d);
    if (ad > Q.lim) {
      const sg = Q.d > 0 ? -1 : 1, nx = -Q.tz * sg, nz = Q.tx * sg, pen = ad - Q.lim;
      // barrier contacts act at the height of the centre of mass: they turn the car, never roll it
      impulse(car, px, p[1], pz, nx, 0, nz, 0, 0.22, 0.25);
      if (pen > maxPen) { maxPen = pen; pnx = nx; pnz = nz; }
    }
    if (py < Q.h) impulse(car, px, py, pz, Q.nx, Q.ny, Q.nz, Q.h - py, 0.05, 0.45);
  }
  if (maxPen > 0) { const c = Math.min(maxPen, 0.5); p[0] += pnx * c; p[2] += pnz * c; }
}
function impulse(car, px, py, pz, nx, ny, nz, pen, e, mu) {
  const p = car.p, v = car.v, w = car.w, m = car.m, mass = car.def.mass;
  const rx = px - p[0], ry = py - p[1], rz = pz - p[2];
  const vpx = v[0] + w[1] * rz - w[2] * ry, vpy = v[1] + w[2] * rx - w[0] * rz, vpz = v[2] + w[0] * ry - w[1] * rx;
  const vn = vpx * nx + vpy * ny + vpz * nz;
  const Iinv = (x, y, z, o) => { const b0 = (m[0] * x + m[3] * y + m[6] * z) / car.I[0], b1 = (m[1] * x + m[4] * y + m[7] * z) / car.I[1], b2 = (m[2] * x + m[5] * y + m[8] * z) / car.I[2]; o[0] = m[0] * b0 + m[1] * b1 + m[2] * b2; o[1] = m[3] * b0 + m[4] * b1 + m[5] * b2; o[2] = m[6] * b0 + m[7] * b1 + m[8] * b2; return o; };
  const o = tmp.f;
  const kOf = (dx, dy, dz) => { const cx = ry * dz - rz * dy, cy = rz * dx - rx * dz, cz = rx * dy - ry * dx; Iinv(cx, cy, cz, o); const ex = o[1] * rz - o[2] * ry, ey = o[2] * rx - o[0] * rz, ez = o[0] * ry - o[1] * rx; return 1 / mass + ex * dx + ey * dy + ez * dz; };
  // push out
  if (pen > 0) { const corr = Math.min(pen, 0.3) * 0.7; p[0] += nx * corr; p[1] += ny * corr; p[2] += nz * corr; }
  if (vn >= 0) return;
  const j = -(1 + e) * vn / kOf(nx, ny, nz);
  let Jx = nx * j, Jy = ny * j, Jz = nz * j;
  const tx0 = vpx - nx * vn, ty0 = vpy - ny * vn, tz0 = vpz - nz * vn, tl = Math.hypot(tx0, ty0, tz0);
  if (tl > 1e-4) { const tx = tx0 / tl, ty = ty0 / tl, tz = tz0 / tl; const jt = Math.min(mu * j, tl / kOf(tx, ty, tz)); Jx -= tx * jt; Jy -= ty * jt; Jz -= tz * jt; }
  v[0] += Jx / mass; v[1] += Jy / mass; v[2] += Jz / mass;
  const cx = ry * Jz - rz * Jy, cy = rz * Jx - rx * Jz, cz = rx * Jy - ry * Jx;
  Iinv(cx, cy, cz, o); w[0] += o[0]; w[1] += o[1]; w[2] += o[2];
  car.hit = Math.max(car.hit, j / mass);
}

function recover(car, st, s) { placeCar(car, st, Math.max(st.loop ? 0 : 2, (isFinite(s) ? s : 0) % (st.loop ? st.L * 99 : 1e9))); }

/** The canonical standing start: on the line, settled on its springs, engine at idle. Live runs and replays both begin here. */
export function startPose(car, st) {
  if (st.loop) { placeCar(car, st, st.L - 4); car.lap = -1; car.s = -4; } else placeCar(car, st, st.startS - 3);
  const lap = car.lap, s = car.s;
  for (let i = 0; i < 90; i++) stepCar(car, st, { steer: 0, throttle: 0, brake: 1, hb: 1, hold: 1 });
  car.v[0] = car.v[1] = car.v[2] = 0; car.w[0] = car.w[1] = car.w[2] = 0; car.rpm = car.def.idle; car.gear = 1; car.revT = 0; car.shiftT = 0; car.boost = 0; car.steer = 0;
  if (st.loop) { car.lap = lap; car.s = s; }
}

/** Reset to the road a few metres back, facing the right way. */
export function resetToRoad(car, st) {
  const i = nearestIndex(st, car.p[0], car.p[2]);
  let s = car.s;
  if (!isFinite(s)) s = i * DS;
  const back = Math.max(st.loop ? -1e9 : 4, s - 6);
  const lap = car.lap;
  placeCar(car, st, st.loop ? ((back % st.L) + st.L) % st.L : back);
  if (st.loop) { car.lap = lap; car.s = lap * st.L + (((back % st.L) + st.L) % st.L); if (car.s > s) { car.lap--; car.s -= st.L; } }
}

/** Snapshot for ghosts and replays: position, orientation, steer, speed. */
export function snapState(car) { return [car.p[0], car.p[1], car.p[2], car.q[0], car.q[1], car.q[2], car.q[3], car.steer, car.fwdSpeed]; }
export { S_TARMAC, S_GRAVEL, S_SNOW, S_MUD, S_WATER, S_GRASS, S_ICE };
