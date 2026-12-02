// A computer driver: pure pursuit along the centre line with a speed plan
// read from the curvature. Used by the test bot to prove every stage can be
// driven, by the attract mode on the title screen, and for par times.
import { at, DS, speedProfile } from './stages.js';
import { resetToRoad, stepCar, placeCar, setConditions, createCar, startPose, DT } from './physics.js';
import { clamp } from './util.js';

export function createDriver(st, car, weather, opts = {}) {
  const prof = speedProfile(st, car.def, weather, opts.margin ?? 0.88);
  const C = {};
  const d = { prof, stuckT: 0, wrongT: 0, resets: 0, hbT: 0, line: opts.line ?? 0.35, pace: opts.pace ?? 1 };
  d.input = (car) => {
    const m = car.m, Fx = -m[2], Fz = -m[8], Rx = m[0], Rz = m[6];
    const vF = car.fwdSpeed, def = car.def;
    // target point ahead on a line that cuts the inside of corners a little
    const Ld = clamp(5 + 0.5 * Math.abs(vF), 7, 28);
    at(st, car.s + Ld, C);
    const kAhead = st.k[C.i];
    const off = clamp(-Math.sign(kAhead) * Math.min(1, Math.abs(kAhead) * 60) * C.hw * d.line, -C.hw * 0.6, C.hw * 0.6);
    const tx = C.x + -C.tz * off - car.p[0], tz = C.z + C.tx * off - car.p[2];
    // pursue relative to the direction of travel, so a slide is met with countersteer
    let hx = Fx, hz = Fz, beta = 0;
    const sp = Math.hypot(car.v[0], car.v[2]);
    if (sp > 3 && vF > 0) { hx = car.v[0] / sp; hz = car.v[2] / sp; beta = car.slipAngle; }
    const lx = tx * -hz + tz * hx, lz = tx * hx + tz * hz;
    const alpha = Math.atan2(lx, Math.max(0.1, lz));
    const delta = beta + Math.atan(2 * def.wb * Math.sin(alpha) / Ld);
    const maxAt = def.steer * clamp(1.3 / (1 + Math.abs(vF) / 22), 0.3, 1);
    const assistTerm = vF > 3 ? clamp(car.slipAngle, -0.6, 0.6) * car.assist * clamp((vF - 3) / 6, 0, 1) : 0;
    let steer = clamp((delta - assistTerm) / maxAt, -1, 1);
    // speed plan: the profile a little ahead of the car
    const i0 = Math.floor((car.s + 3 + Math.max(0, vF) * 0.12) / DS);
    const N = st.N, ii = st.loop ? ((i0 % N) + N) % N : Math.min(N - 1, Math.max(0, i0));
    const vt = prof[ii] * d.pace;
    let throttle = vF < vt - 0.6 ? 1 : vF < vt + 0.4 ? 0.35 : 0;
    let brake = vF > vt + 1.2 ? clamp((vF - vt) / 4, 0.25, 1) : 0;
    let spin = 0; for (const w of car.wheels) if (w.driven) spin = Math.max(spin, w.spin);
    if (spin > 0.3) throttle *= 0.55;
    if (Math.abs(car.slipAngle) > 0.35 && vF > 8) throttle *= 0.5;
    let hb = 0;
    if (vt < 12.5 && Math.abs(steer) > 0.85 && vF > 9 && vF < vt + 7 && d.hbT < 0.35) { hb = 1; d.hbT += DT; } else if (!hb) d.hbT = Math.max(0, d.hbT - DT * 0.5);
    // recovery: facing backwards or stuck
    const along = Fx * C.tx + Fz * C.tz;
    d.wrongT = along < -0.3 ? d.wrongT + DT : 0;
    d.stuckT = Math.abs(vF) < 1.2 ? d.stuckT + DT : 0;
    if (car.upT > 1.2 || d.stuckT > 2.5 || d.wrongT > 1.5) { if (d.log) d.log.push({ s: Math.round(car.s), why: car.upT > 1.2 ? 'up' : d.stuckT > 2.5 ? 'stuck' : 'wrong', d: +car.d.toFixed(1) }); resetToRoad(car, st); d.resets++; d.stuckT = 0; d.wrongT = 0; steer = 0; throttle = 0; brake = 0; }
    return { steer, throttle, brake, hb };
  };
  return d;
}

/**
 * Drive a whole stage headless. Returns time, resets, NaN count and stats.
 * rec: optional array to collect the per-step inputs (for ghost tests).
 */
export function simulate(st, def, weather, opts = {}) {
  const car = createCar(def);
  setConditions(car, weather, opts.assist ?? 0.5);
  st.wet = weather === 'rain';
  if (opts.laps && st.loop) { st.laps = opts.laps; st.finishS = st.L * st.laps; st.raceLen = st.finishS - st.startS; }
  startPose(car, st);
  const drv = createDriver(st, car, weather, opts);
  drv.log = opts.log || null;
  let t = 0, maxD = 0, sumV = 0, n = 0, maxAir = 0, maxOut = 0, finishT = 0, finished = false;
  const surfaces = {};
  const limit = opts.limit ?? 600, rec = opts.rec, inputs = opts.inputs, fuzz = opts.fuzz ? rngLite(opts.fuzz) : null;
  let fz = { steer: 0, throttle: 1, brake: 0, hb: 0 }, fzT = 0;
  const steps = Math.round(limit / DT);
  for (let k = 0; k < steps; k++) {
    let inp;
    if (inputs) { const a = inputs[k]; if (!a) break; inp = a; }
    else if (fuzz) {
      // random driving: holds a random input for a random time, resets when stuck
      if ((fzT -= DT) <= 0) { fzT = 0.2 + fuzz() * 1.5; fz = { steer: fuzz() * 2 - 1, throttle: fuzz() < 0.7 ? fuzz() : 0, brake: fuzz() < 0.25 ? fuzz() : 0, hb: fuzz() < 0.15 ? 1 : 0 }; }
      inp = drv.input(car); inp = { steer: fuzz() < 0.5 ? fz.steer : inp.steer, throttle: fz.throttle, brake: fz.brake, hb: fz.hb };
    } else inp = drv.input(car);
    if (rec) rec.push({ steer: inp.steer, throttle: inp.throttle, brake: inp.brake, hb: inp.hb });
    const prevS = car.s;
    stepCar(car, st, inp);
    t = (k + 1) * DT;
    const lim = Math.max(st.lim[car.si * 2], st.lim[car.si * 2 + 1]);
    maxOut = Math.max(maxOut, Math.abs(car.d) - lim);
    maxD = Math.max(maxD, Math.abs(car.d)); sumV += car.speed; n++; maxAir = Math.max(maxAir, car.air);
    surfaces[car.lastSurf] = (surfaces[car.lastSurf] || 0) + 1;
    for (const w of car.wheels) if (w.contact) surfaces[w.surf] = (surfaces[w.surf] || 0) + 0.25;
    if (car.s >= st.finishS && prevS < st.finishS && !opts.noFinish) { finishT = t - DT * (car.s - st.finishS) / Math.max(1e-6, car.s - prevS); finished = true; break; }
    if (opts.onStep) opts.onStep(car, t);
  }
  return { t: finished ? finishT : t, finished, resets: drv.resets, nan: car.nan, maxD, maxOut, avgV: sumV / Math.max(1, n), maxAir, surfaces, car, steps: n };
}
function rngLite(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
