// Stage generation (pure data, no three.js): a centreline sampled every DS
// metres with heading, curvature, elevation, banking, width, surface, side
// profiles and barrier limits; pace notes read from the curvature; a ground
// query for the physics; and a speed profile for the bot and par times.
import { rng, clamp, lerp, noise1, hashStr, TAU, wrapAngle } from './util.js';

export const DS = 2;
export const S_TARMAC = 0, S_GRAVEL = 1, S_SNOW = 2, S_MUD = 3, S_WATER = 4, S_GRASS = 5, S_ICE = 6;
export const SURFACES = [
  { key: 'tarmac', name: 'Tarmac', mu: 1.16, peak: 0.13, fall: 0.8, rr: 0.013, drag: 0 },
  { key: 'gravel', name: 'Gravel', mu: 0.86, peak: 0.2, fall: 0.88, rr: 0.026, drag: 0 },
  { key: 'snow', name: 'Snow', mu: 0.64, peak: 0.24, fall: 0.9, rr: 0.035, drag: 0.1 },
  { key: 'mud', name: 'Mud', mu: 0.66, peak: 0.22, fall: 0.86, rr: 0.06, drag: 0.6 },
  { key: 'water', name: 'Water', mu: 0.74, peak: 0.16, fall: 0.8, rr: 0.05, drag: 1.4 },
  { key: 'grass', name: 'Grass', mu: 0.68, peak: 0.22, fall: 0.84, rr: 0.05, drag: 0.25 },
  { key: 'ice', name: 'Ice', mu: 0.4, peak: 0.2, fall: 0.9, rr: 0.01, drag: 0 },
];
export const WEATHER = {
  clear: { name: 'Clear dusk', grip: [1, 1, 1, 1, 1, 1, 1] },
  rain: { name: 'Rain', grip: [0.8, 0.93, 0.97, 0.92, 1, 0.86, 0.95] },
  fog: { name: 'Fog', grip: [0.97, 1, 1, 1, 1, 0.98, 1] },
  snow: { name: 'Snowfall', grip: [0.85, 0.94, 0.96, 0.95, 1, 0.9, 0.95] },
  night: { name: 'Night', grip: [1, 1, 1, 1, 1, 1, 1] },
};
export const WEATHER_KEYS = Object.keys(WEATHER);

// Side profiles: height above the road edge at each column offset (metres out from the edge).
export const COLS = [0, 1.1, 2.7, 6, 12, 22, 38, 60, 90];
export const NC = COLS.length;
const PROF = {
  flat: [0, -0.06, -0.38, 0.1, 0.5, 1.2, 2.2, 3.2, 4.2],
  bank: [0, -0.05, -0.25, 1.4, 3.8, 7.5, 12, 15, 17],
  wall: [0, -0.05, -0.12, 3.8, 11, 20, 30, 37, 41],
  drop: [0, -0.08, -0.55, -3.4, -10, -20, -34, -50, -64],
  sea: [0, -0.08, -0.7, -4.5, -11, -19, -26, -30, -32],
  snowbank: [0, 0.04, 0.95, 1.3, 2.0, 3.4, 5.5, 7.5, 8.5],
};
export const PTYPES = Object.keys(PROF);
const NOISE_AMP = [0, 0, 0.04, 0.35, 1.1, 2.4, 4, 6, 8];
// barrier offset from the road edge, and what stands there
const BARRIER = { flat: 5.2, bank: 4.2, wall: 2.6, drop: 1.75, sea: 1.75, snowbank: 1.7 };
export const B_NONE = 0, B_RAIL = 1, B_ROCK = 2, B_TREES = 3, B_SNOW = 4, B_WALL = 5;
const BTYPE = { flat: B_TREES, bank: B_TREES, wall: B_ROCK, drop: B_RAIL, sea: B_WALL, snowbank: B_SNOW };

export const BIOMES = {
  mountain: {
    name: 'Mountain', hw: 4.1, verge: S_GRAVEL, rough: 1.2,
    sides: { wall: 0.42, drop: 0.4, bank: 0.18 },
    corners: [[0.2, 150, 172, 11, 15], [0.28, 60, 110, 18, 34], [0.32, 30, 75, 35, 90], [0.2, 10, 35, 90, 240]], straight: [15, 95],
  },
  forest: {
    name: 'Forest', hw: 3.7, verge: S_GRASS, rough: 0.6,
    sides: { flat: 0.45, bank: 0.43, wall: 0.12 },
    corners: [[0.04, 140, 165, 13, 17], [0.12, 82, 96, 12, 18], [0.22, 55, 100, 20, 38], [0.36, 25, 70, 38, 100], [0.26, 10, 32, 100, 260]], straight: [20, 150],
  },
  coast: {
    name: 'Coast', hw: 4.3, verge: S_GRASS, rough: 0.9,
    sides: { sea: 0.5, bank: 0.3, wall: 0.2 },
    corners: [[0.06, 145, 170, 12, 16], [0.2, 55, 100, 20, 38], [0.4, 25, 70, 40, 110], [0.34, 10, 32, 110, 280]], straight: [30, 160],
  },
  snow: {
    name: 'Alpine snow', hw: 4.0, verge: S_SNOW, rough: 0.8,
    sides: { snowbank: 0.45, flat: 0.2, wall: 0.2, drop: 0.15 },
    corners: [[0.1, 145, 170, 12, 16], [0.25, 55, 100, 20, 38], [0.35, 25, 70, 38, 100], [0.3, 10, 32, 100, 260]], straight: [25, 140],
  },
};
export const BIOME_KEYS = Object.keys(BIOMES);
const BIOME_SURF = { mountain: [S_TARMAC, S_GRAVEL], forest: [S_GRAVEL], coast: [S_TARMAC, S_GRAVEL], snow: [S_SNOW] };

// ---- classic stages: fixed layouts. Segments are [straight m, turn degrees (+ right), radius m]. ----
export const CLASSICS = [
  { id: 'c-brume', name: 'Brume Pass', biome: 'mountain', surface: S_TARMAC, weather: 'clear', seed: 1101,
    blurb: 'Switchbacks up a misty pass. Brake early for the hairpins.',
    segs: [[70, 0, 0], [40, -30, 110], [60, 55, 46], [28, -168, 13], [70, 22, 130], [36, 166, 14], [50, -42, 60], [26, -78, 28], [80, 18, 160], [30, 170, 12], [60, -24, 140], [22, -165, 13], [55, 48, 52], [40, -32, 95], [30, 88, 24], [70, -16, 220], [24, -160, 14], [46, 40, 70], [36, -58, 40], [50, 30, 90], [90, 0, 0]] },
  { id: 'c-larch', name: 'Larchwood Dash', biome: 'forest', surface: S_GRAVEL, weather: 'clear', seed: 2202,
    blurb: 'Fast gravel through tall pines, with crests and a water splash.',
    segs: [[80, 0, 0], [60, 24, 170], [90, -38, 90], [40, 88, 15], [70, -30, 120], [110, 20, 220], [50, -62, 40], [30, 55, 45], [90, -90, 16], [60, 28, 150], [120, -18, 260], [45, 70, 32], [35, -45, 60], [80, 34, 110], [60, -88, 14], [70, 26, 180], [50, -40, 80], [100, 0, 0]] },
  { id: 'c-salt', name: 'Saltcliff Run', biome: 'coast', surface: S_TARMAC, weather: 'clear', seed: 3303,
    blurb: 'Clifftop tarmac above the sea. Flowing, fast and unforgiving.',
    segs: [[70, 0, 0], [80, -26, 180], [60, 44, 85], [90, -20, 240], [50, 74, 34], [40, -58, 46], [110, 16, 300], [60, -36, 120], [40, 152, 15], [70, -30, 100], [90, 24, 200], [50, -70, 36], [60, 40, 90], [80, -18, 260], [40, 64, 40], [100, 0, 0]] },
  { id: 'c-frost', name: 'Frostfall', biome: 'snow', surface: S_SNOW, weather: 'night', seed: 4404,
    blurb: 'Snow-packed lanes at night. Lights on, feather the throttle.',
    segs: [[70, 0, 0], [50, 30, 120], [60, -60, 42], [40, 90, 22], [70, -24, 160], [40, -150, 14], [60, 40, 80], [80, -20, 200], [40, 76, 30], [30, -48, 55], [70, 160, 13], [60, -30, 120], [50, 50, 60], [90, -16, 220], [40, -84, 24], [90, 0, 0]] },
  { id: 'c-quarry', name: 'Quarry Ring', biome: 'forest', surface: S_GRAVEL, weather: 'rain', seed: 5505, loop: true, laps: 2,
    blurb: 'A closed gravel loop around an old quarry. Two laps.',
    ring: [[0, 280], [35, 300], [62, 165], [95, 245], [130, 300], [165, 205], [198, 135], [232, 255], [268, 300], [303, 185], [333, 245]] },
];

/** Daily stage spec: the same for everyone on a given date. */
export function dailySpec(dateKey) {
  const h = hashStr('rally-sprint:' + dateKey);
  const r = rng(h);
  const biome = r.pick(BIOME_KEYS);
  const w = biome === 'snow' ? r.pick(['clear', 'snow', 'night', 'fog']) : r.pick(['clear', 'clear', 'rain', 'fog', 'night']);
  return { id: 'd-' + dateKey, name: 'Daily ' + dateKey.slice(5).replace('-', '/'), daily: dateKey, seed: h % 1000000, biome, surface: r.pick(BIOME_SURF[biome]), weather: w, length: 2600 };
}
/** A random point-to-point or loop stage from a seed. */
export function seededSpec(seed, opts = {}) {
  const r = rng(seed * 7 + 3);
  const biome = opts.biome || r.pick(BIOME_KEYS);
  const loop = opts.loop ?? r.chance(0.2);
  const w = opts.weather || (biome === 'snow' ? r.pick(['clear', 'snow', 'night', 'fog']) : r.pick(['clear', 'clear', 'rain', 'fog', 'night']));
  return { id: 's-' + seed + (opts.biome ? '-' + biome : '') + (loop ? '-l' : ''), name: BIOMES[biome].name + ' ' + (loop ? 'loop' : 'stage') + ' ' + seed, seed, biome, surface: opts.surface ?? r.pick(BIOME_SURF[biome]), weather: w, loop, laps: loop ? 2 : 1, length: loop ? r.range(1300, 1800) : r.range(2000, 2900) };
}
export function stageWeathers(biome) { return biome === 'snow' ? ['clear', 'snow', 'night', 'fog'] : ['clear', 'rain', 'fog', 'night']; }

// ------------------------------------------------------------------------
function cornerSegs(spec, r, tame = 0) {
  const B = BIOMES[spec.biome], segs = [], target = spec.length || 2400;
  if (tame >= 3) { // last resort: a gentle, always-clear S-bend sequence
    for (let len = 0, d = 1; len < target; d = -d) { segs.push([60, d * 40, 120]); len += 60 + 0.7 * 120; }
    segs.push([110, 0, 0]); return segs;
  }
  let len = 0, lastDir = 1, lastHair = false;
  segs.push([70, 0, 0]);
  len += 70;
  const total = B.corners.reduce((a, c) => a + c[0], 0);
  while (len < target - 120) {
    let st = r.range(B.straight[0], B.straight[1]);
    if (r.chance(0.25)) st *= 0.3;
    let p = r() * total, c = B.corners[0];
    for (const cc of B.corners) { p -= cc[0]; if (p <= 0) { c = cc; break; } }
    if (tame >= 1 && c[1] >= 140) c = B.corners[1];
    const hair = c[1] >= 140;
    const ang = r.range(c[1], c[2]) * (tame >= 2 ? 0.55 : 1), rad = r.range(c[3], c[4]);
    let dir = r.sign();
    if (hair && lastHair) dir = -lastDir; // switchbacks alternate
    else if (hair && r.chance(0.6)) dir = -lastDir;
    segs.push([st, dir * ang, rad]);
    len += st + (ang * Math.PI / 180) * rad;
    lastDir = dir; lastHair = hair;
  }
  segs.push([110, 0, 0]);
  return segs;
}

/** Turn [straight, turn°, radius] segments into a curvature array. */
function segsToCurv(segs) {
  const k = [];
  for (const [st, ang, rad] of segs) {
    for (let s = 0; s < st; s += DS) k.push(0);
    if (ang) { const n = Math.max(1, Math.round((Math.abs(ang) * Math.PI / 180) * rad / DS)); const kk = (ang * Math.PI / 180) / (n * DS); for (let i = 0; i < n; i++) k.push(kk); }
  }
  return k;
}
function boxSmooth(a, w, loop, passes = 2) {
  const n = a.length; let src = Float64Array.from(a);
  for (let p = 0; p < passes; p++) {
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      let s = 0, c = 0;
      for (let j = -w; j <= w; j++) { let q = i + j; if (loop) q = ((q % n) + n) % n; else if (q < 0 || q >= n) continue; s += src[q]; c++; }
      out[i] = s / c;
    }
    src = out;
  }
  return src;
}
function integrate(k, x0 = 0, z0 = 0, h0 = 0) {
  const n = k.length, x = new Float64Array(n), z = new Float64Array(n), th = new Float64Array(n);
  let X = x0, Z = z0, T = h0;
  for (let i = 0; i < n; i++) { x[i] = X; z[i] = Z; th[i] = T; const Tm = T + k[i] * DS * 0.5; X += Math.sin(Tm) * DS; Z -= Math.cos(Tm) * DS; T += k[i] * DS; }
  return { x, z, th };
}
// closed centripetal Catmull-Rom through [angle°, radius] ring points, resampled every DS metres
function ringCurve(ring, r) {
  const P = ring.map(([a, rad]) => { const t = a * Math.PI / 180; return [Math.sin(t) * rad, -Math.cos(t) * rad]; });
  const n = P.length, dense = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    const d = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.5) || 1e-4;
    const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
    for (let s = 0; s < 60; s++) {
      const t = t1 + (t2 - t1) * (s / 60), L = (pa, pb, ta, tb) => [0, 1].map((k) => ((tb - t) * pa[k] + (t - ta) * pb[k]) / (tb - ta));
      const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3), B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3);
      dense.push(L(B1, B2, t1, t2));
    }
  }
  // arc-length resample
  const cum = [0]; for (let i = 1; i <= dense.length; i++) { const a = dense[i - 1], b = dense[i % dense.length]; cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const L = cum[cum.length - 1], N = Math.round(L / DS), x = new Float64Array(N), z = new Float64Array(N);
  let j = 0;
  for (let i = 0; i < N; i++) {
    const s = (i / N) * L; while (cum[j + 1] < s) j++;
    const a = dense[j], b = dense[(j + 1) % dense.length], t = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    x[i] = a[0] + (b[0] - a[0]) * t; z[i] = a[1] + (b[1] - a[1]) * t;
  }
  void r;
  return { x, z };
}

function makeGrid(x, z, cell) {
  const n = x.length, map = new Map();
  for (let i = 0; i < n; i++) { const key = Math.floor(x[i] / cell) * 65536 + Math.floor(z[i] / cell); let a = map.get(key); if (!a) map.set(key, a = []); a.push(i); }
  return {
    cell, map,
    near(px, pz, R, fn) {
      const c0 = Math.floor((px - R) / cell), c1 = Math.floor((px + R) / cell), r0 = Math.floor((pz - R) / cell), r1 = Math.floor((pz + R) / cell);
      for (let cx = c0; cx <= c1; cx++) for (let cz = r0; cz <= r1; cz++) { const a = map.get(cx * 65536 + cz); if (a) for (const i of a) fn(i); }
    },
  };
}

function selfClear(x, z, loop, hwMax) {
  const n = x.length, grid = makeGrid(x, z, 40);
  let worst = Infinity;
  for (let i = 0; i < n; i += 2) {
    grid.near(x[i], z[i], 90, (j) => {
      let di = Math.abs(i - j); if (loop) di = Math.min(di, n - di);
      const ds = di * DS; if (ds < 50) return;
      const need = clamp(0.2 * (ds - 40), 2 * hwMax + 14, 34);
      const d = Math.hypot(x[i] - x[j], z[i] - z[j]);
      worst = Math.min(worst, d - need);
    });
  }
  return worst;
}

/** Build a full stage from a spec. */
export function buildStage(spec) {
  const B = BIOMES[spec.biome];
  const loop = !!spec.loop;
  let x, z, k, th, attempt = 0, r, st0clear = 0;
  const hw0 = spec.hw || B.hw + (loop ? 0.7 : 0);
  for (;;) {
    r = rng((spec.seed >>> 0) + attempt * 7919);
    if (loop) {
      let ring = spec.ring;
      if (!ring || attempt > 0) {
        const n = r.int(8, 12), R0 = (spec.length || 1500) / TAU * 1.05;
        ring = []; for (let i = 0; i < n; i++) ring.push([(i / n) * 360 + r.range(-9, 9), R0 * r.range(0.62, 1.22)]);
      }
      ({ x, z } = ringCurve(ring, r));
      const n = x.length; th = new Float64Array(n); const kr = new Float64Array(n);
      for (let i = 0; i < n; i++) { const a = (i + 1) % n; th[i] = Math.atan2(x[a] - x[i], -(z[a] - z[i])); }
      for (let i = 0; i < n; i++) kr[i] = wrapAngle(th[i] - th[(i - 1 + n) % n]) / DS;
      k = boxSmooth(kr, 3, true, 2);
      const minR = 1 / Math.max(...k.map(Math.abs));
      if (minR < 11 && attempt < 40) { attempt++; continue; }
    } else {
      const segs = spec.segs && attempt === 0 ? spec.segs : cornerSegs(spec, r, attempt < 14 ? 0 : attempt < 26 ? 1 : attempt < 38 ? 2 : 3);
      k = boxSmooth(segsToCurv(segs), 5, false, 2);
      ({ x, z, th } = integrate(k));
    }
    const clear = selfClear(x, z, loop, hw0 + 1.2);
    st0clear = clear;
    if (clear >= 0 || attempt >= 40) break;
    attempt++;
  }
  const N = x.length, L = N * DS;
  const st = { spec, id: spec.id, name: spec.name, biome: spec.biome, loop, laps: loop ? spec.laps || 2 : 1, N, L, attempts: attempt, clearance: st0clear };
  st.x = Float32Array.from(x); st.z = Float32Array.from(z);
  st.tx = new Float32Array(N); st.tz = new Float32Array(N);
  for (let i = 0; i < N; i++) { st.tx[i] = Math.sin(th[i]); st.tz[i] = -Math.cos(th[i]); }
  st.k = Float32Array.from(k);
  const ksm = boxSmooth(k.map(Math.abs), 4, loop, 1);
  st.ka = Float32Array.from(ksm);

  // ---- elevation ----
  const er = rng(spec.seed * 31 + 7), n1 = noise1(spec.seed + 11), n2 = noise1(spec.seed + 23);
  const y = new Float64Array(N);
  if (loop) {
    const ph = [er() * TAU, er() * TAU, er() * TAU], amp = spec.biome === 'mountain' ? 9 : 5;
    for (let i = 0; i < N; i++) { const u = (i / N) * TAU; y[i] = 20 + amp * Math.sin(u + ph[0]) + amp * 0.5 * Math.sin(2 * u + ph[1]) + amp * 0.25 * Math.sin(3 * u + ph[2]); }
  } else {
    const climb = spec.biome === 'mountain' ? er.range(0.035, 0.065) : spec.biome === 'snow' ? er.range(-0.02, 0.035) : er.range(-0.015, 0.015);
    let Y = spec.biome === 'coast' ? 24 : 30;
    for (let i = 0; i < N; i++) {
      const s = i * DS;
      let g = climb + n1(s / 260) * (spec.biome === 'coast' ? 0.045 : 0.055) + n2(s / 70) * 0.022;
      if (spec.biome === 'coast') g += (26 - Y) * 0.0012;
      g *= clamp(s / 60, 0, 1) * clamp((L - s) / 60, 0, 1) * 0.9 + 0.1;
      y[i] = Y; Y += clamp(g, -0.11, 0.11) * DS;
    }
    // jumps and crests on straights (gravel and forest), away from corners
    if (spec.surface === S_GRAVEL || spec.biome === 'forest') {
      let placed = 0;
      for (let tries = 0; tries < 60 && placed < 4; tries++) {
        const i = er.int(60, N - 80);
        let ok = true; for (let j = i - 25; j <= i + 25; j++) if (st.ka[j] > 1 / 260) { ok = false; break; }
        if (!ok) continue;
        const hgt = er.range(1.0, 1.9), sig = er.range(5, 8) / DS;
        for (let j = Math.max(0, i - 30); j < Math.min(N, i + 30); j++) y[j] += hgt * Math.exp(-((j - i) ** 2) / (2 * sig * sig));
        placed++;
      }
    }
  }
  st.y = Float32Array.from(boxSmooth(y, 3, loop, 2));
  // banking (lateral slope, + = right side higher) and width
  st.bank = Float32Array.from(boxSmooth(Array.from(k, (kk) => clamp(-kk * 5.5, -0.075, 0.075)), 6, loop, 2));
  st.hw = Float32Array.from(boxSmooth(Array.from(st.ka, (ka) => hw0 + clamp(ka * 15 - 0.15, 0, 1.3)), 6, loop, 1));

  // ---- side profiles ----
  const pr = rng(spec.seed * 13 + 5);
  const zoneType = (side) => {
    const out = new Array(N); let i = 0;
    const ws = Object.entries(B.sides), tot = ws.reduce((a, w) => a + w[1], 0);
    while (i < N) {
      let p = pr() * tot, t = ws[0][0]; for (const [kk, w] of ws) { p -= w; if (p <= 0) { t = kk; break; } }
      const len = Math.round(pr.range(120, 320) / DS);
      for (let j = 0; j < len && i < N; j++, i++) out[i] = t;
    }
    void side; return out;
  };
  const tL = zoneType(0), tR = zoneType(1);
  if (spec.biome === 'mountain' || spec.biome === 'coast') {
    // a mountainside: if one side climbs, the other usually falls away
    for (let i = 0; i < N; i++) {
      if (tL[i] === 'wall' && tR[i] === 'wall') tR[i] = spec.biome === 'coast' ? 'sea' : 'drop';
      if (tL[i] === 'drop' && tR[i] === 'drop') tL[i] = 'wall';
      if (tL[i] === 'sea' && tR[i] === 'sea') tL[i] = 'bank';
    }
  }
  if (spec.biome === 'coast') { const sea = pr.chance(0.5) ? tL : tR, land = sea === tL ? tR : tL; for (let i = 0; i < N; i++) { if (land[i] === 'sea') land[i] = 'bank'; } }
  // start and finish areas: open ground for the gantries and spectators
  for (let i = 0; i < N; i++) { const s = i * DS; if (!loop && (s < 70 || s > L - 90)) { if (tL[i] === 'drop' || tL[i] === 'sea' || tL[i] === 'wall') tL[i] = 'flat'; if (tR[i] === 'drop' || tR[i] === 'sea' || tR[i] === 'wall') tR[i] = 'flat'; } }
  st.ptype = [tL, tR];
  st.rel = new Float32Array(N * 2 * NC);
  st.amp = new Float32Array(N * 2 * NC);
  const barRaw = [new Float64Array(N), new Float64Array(N)];
  st.btype = new Uint8Array(N * 2);
  for (let side = 0; side < 2; side++) {
    const tt = side ? tR : tL;
    for (let c = 1; c < NC; c++) {
      const raw = Array.from(tt, (t) => PROF[t][c]);
      const sm = boxSmooth(raw, 10, loop, 2);
      for (let i = 0; i < N; i++) { st.rel[(i * 2 + side) * NC + c] = sm[i]; st.amp[(i * 2 + side) * NC + c] = NOISE_AMP[c] * B.rough * (tt[i] === 'wall' ? 1.4 : tt[i] === 'drop' || tt[i] === 'sea' ? 0.8 : 1); }
    }
    // the barrier moves in before the ground changes: a min filter, then a blur
    const bmin = new Float64Array(N);
    for (let i = 0; i < N; i++) { let mn = Infinity; for (let j = -14; j <= 14; j++) { let q = i + j; if (loop) q = (q + N) % N; else if (q < 0 || q >= N) continue; mn = Math.min(mn, BARRIER[tt[q]]); } bmin[i] = mn; }
    const sb = boxSmooth(bmin, 5, loop, 2);
    for (let i = 0; i < N; i++) { barRaw[side][i] = sb[i]; st.btype[i * 2 + side] = BTYPE[tt[i]]; }
  }
  // limits: never closer than 2 m to another part of the road (switchbacks)
  st.lim = new Float32Array(N * 2);
  const grid = makeGrid(st.x, st.z, 24);
  st.grid = grid;
  for (let i = 0; i < N; i++) {
    for (let side = 0; side < 2; side++) {
      const sg = side ? 1 : -1, rx = -st.tz[i] * sg, rz = st.tx[i] * sg;
      let b = st.hw[i] + barRaw[side][i];
      for (let it = 0; it < 30; it++) {
        const px = st.x[i] + rx * b, pz = st.z[i] + rz * b;
        let worst = Infinity;
        grid.near(px, pz, b + 14, (j) => {
          let di = Math.abs(i - j); if (loop) di = Math.min(di, N - di);
          if (di * DS < b * 1.6 + 10) return;
          worst = Math.min(worst, Math.hypot(px - st.x[j], pz - st.z[j]) - st.hw[j] - 2.2);
        });
        if (worst >= 0 || b <= st.hw[i] + 0.9) break;
        b = Math.max(st.hw[i] + 0.9, b + Math.min(-0.25, worst * 0.6));
        if (st.btype[i * 2 + side] === B_TREES || st.btype[i * 2 + side] === B_ROCK) st.btype[i * 2 + side] = B_RAIL;
      }
      st.lim[i * 2 + side] = b;
    }
  }
  // smooth limits downward only (a min filter then a light blur)
  for (let side = 0; side < 2; side++) {
    const a = new Float64Array(N); for (let i = 0; i < N; i++) { let m = Infinity; for (let j = -6; j <= 6; j++) { let q = i + j; if (loop) q = (q + N) % N; else if (q < 0 || q >= N) continue; m = Math.min(m, st.lim[q * 2 + side]); } a[i] = m; }
    const b2 = boxSmooth(a, 3, loop, 1); for (let i = 0; i < N; i++) st.lim[i * 2 + side] = Math.min(st.lim[i * 2 + side], b2[i] + 0.15);
  }

  // ---- surfaces and patches ----
  st.surf0 = spec.surface ?? S_TARMAC;
  st.verge = B.verge;
  st.patches = [];
  const sr = rng(spec.seed * 17 + 9);
  const addPatch = (type, count, len0, len1, full) => {
    for (let n = 0, tries = 0; n < count && tries < 80; tries++) {
      const s0 = sr.range(120, L - 160), len = sr.range(len0, len1);
      if (st.patches.some((p) => Math.abs(p.s0 - s0) < 60)) continue;
      const i = Math.floor(s0 / DS), hw = st.hw[i];
      const d0 = full ? -hw - 0.5 : sr.range(-hw, hw * 0.2), d1 = full ? hw + 0.5 : d0 + sr.range(1.8, hw);
      st.patches.push({ s0, s1: s0 + len, d0, d1, surf: type, rain: type === S_WATER && !full });
      n++;
    }
  };
  if (st.surf0 === S_GRAVEL) { addPatch(S_MUD, 3, 14, 26, false); if (spec.biome === 'forest' && !loop) addPatch(S_WATER, 1, 12, 15, true); }
  if (st.surf0 === S_TARMAC) addPatch(S_WATER, 5, 6, 14, false);
  if (st.surf0 === S_SNOW) addPatch(S_ICE, 3, 18, 34, false);
  st.patches.sort((a, b) => a.s0 - b.s0);
  st.mixed = null;
  if (spec.mixed) st.mixed = spec.mixed; // [[s0, s1, surface], ...]

  // ---- start, finish, splits ----
  if (loop) { st.startS = 0; st.finishS = st.L * st.laps; st.splits = [0.5, 1, 1.5].slice(0, st.laps * 2 - 1).map((f) => f * st.L); }
  else { st.startS = 40; st.finishS = L - 70; const len = st.finishS - st.startS; st.splits = [st.startS + len / 3, st.startS + (2 * len) / 3]; }
  st.raceLen = st.finishS - st.startS;
  st.notes = paceNotes(st);
  // bounds
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (let i = 0; i < N; i++) { x0 = Math.min(x0, st.x[i]); x1 = Math.max(x1, st.x[i]); z0 = Math.min(z0, st.z[i]); z1 = Math.max(z1, st.z[i]); y0 = Math.min(y0, st.y[i]); y1 = Math.max(y1, st.y[i]); }
  st.bounds = { x0, x1, z0, z1, y0, y1, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, r: Math.hypot(x1 - x0, z1 - z0) / 2 };
  st.baseY = spec.biome === 'coast' ? -3 : y0 - (spec.biome === 'mountain' ? 70 : 30);
  st.query = (px, pz, hint, o) => query(st, px, pz, hint, o);
  return st;
}

// ------------------------------------------------------------------------
export const idx = (st, i) => (st.loop ? ((i % st.N) + st.N) % st.N : clamp(i, 0, st.N - 1));
/** Centre-line point at distance s (wraps on loops). */
export function at(st, s, o = {}) {
  let f = s / DS;
  if (st.loop) f = ((f % st.N) + st.N) % st.N; else f = clamp(f, 0, st.N - 1.001);
  const i = Math.floor(f), j = idx(st, i + 1), t = f - i;
  o.i = i; o.t = t;
  o.x = lerp(st.x[i], st.x[j], t); o.z = lerp(st.z[i], st.z[j], t); o.y = lerp(st.y[i], st.y[j], t);
  let tx = lerp(st.tx[i], st.tx[j], t), tz = lerp(st.tz[i], st.tz[j], t); const l = Math.hypot(tx, tz) || 1; o.tx = tx / l; o.tz = tz / l;
  o.hw = lerp(st.hw[i], st.hw[j], t); o.bank = lerp(st.bank[i], st.bank[j], t);
  return o;
}

function surfaceAt(st, s, d, i) {
  if (st.mixed) for (const m of st.mixed) if (s >= m[0] && s < m[1]) return m[2];
  for (const p of st.patches) {
    if (p.s0 > s) break;
    if (s < p.s1 && d >= p.d0 && d <= p.d1 && (!p.rain || st.wet)) return p.surf;
  }
  void i;
  return st.surf0;
}

/** Ground under (px, pz) near track index `hint`: height, normal, surface and lateral limit. */
export function query(st, px, pz, hint, o) {
  const N = st.N, W = 9;
  let best = Infinity, bi = 0, bt = 0;
  for (let k = -W; k <= W; k++) {
    let i = hint + k;
    if (st.loop) i = ((i % N) + N) % N; else if (i < 0 || i >= N - 1) continue;
    const j = st.loop ? (i + 1) % N : i + 1;
    const ax = st.x[i], az = st.z[i], ex = st.x[j] - ax, ez = st.z[j] - az;
    let t = ((px - ax) * ex + (pz - az) * ez) / (ex * ex + ez * ez); t = t < 0 ? 0 : t > 1 ? 1 : t;
    const dx = px - ax - ex * t, dz = pz - az - ez * t, d2 = dx * dx + dz * dz;
    if (d2 < best) { best = d2; bi = i; bt = t; }
  }
  const i = bi, j = st.loop ? (i + 1) % N : Math.min(N - 1, i + 1), t = bt;
  const ex = st.x[j] - st.x[i], ez = st.z[j] - st.z[i], el = Math.hypot(ex, ez) || 1;
  const tx = ex / el, tz = ez / el, rx = -tz, rz = tx;
  const cx = st.x[i] + ex * t, cz = st.z[i] + ez * t;
  const d = (px - cx) * rx + (pz - cz) * rz;
  const yc = st.y[i] + (st.y[j] - st.y[i]) * t, bank = st.bank[i] + (st.bank[j] - st.bank[i]) * t, hw = st.hw[i] + (st.hw[j] - st.hw[i]) * t;
  const s = (i + t) * DS;
  let h, dhd, surf;
  if (d <= hw && d >= -hw) { h = yc + bank * d; dhd = bank; surf = surfaceAt(st, s, d, i); }
  else {
    const side = d > 0 ? 1 : 0, e = (d > 0 ? d : -d) - hw;
    const a0 = (i * 2 + side) * NC, a1 = (j * 2 + side) * NC;
    let c = 1; while (c < NC - 1 && COLS[c] < e) c++;
    const ca = c - 1, f = clamp((e - COLS[ca]) / (COLS[c] - COLS[ca]), 0, 1);
    const ra = st.rel[a0 + ca] + (st.rel[a1 + ca] - st.rel[a0 + ca]) * t, rb = st.rel[a0 + c] + (st.rel[a1 + c] - st.rel[a0 + c]) * t;
    const edge = yc + bank * (d > 0 ? hw : -hw);
    h = edge + ra + (rb - ra) * f;
    const sl = (rb - ra) / (COLS[c] - COLS[ca]);
    dhd = d > 0 ? sl : -sl;
    surf = e < 0.6 ? st.surf0 === S_SNOW ? S_SNOW : st.surf0 === S_TARMAC ? S_GRAVEL : st.surf0 : st.verge;
  }
  const dhs = (st.y[j] - st.y[i]) / DS + d * (st.bank[j] - st.bank[i]) / DS;
  // normal = normalize(up - dhs * T - dhd * R)
  let nx = -dhs * tx - dhd * rx, ny = 1, nz = -dhs * tz - dhd * rz; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
  o.h = h; o.nx = nx; o.ny = ny; o.nz = nz; o.surf = surf; o.d = d; o.s = s; o.i = i; o.t = t; o.hw = hw;
  o.tx = tx; o.tz = tz; o.yc = yc;
  o.lim = d > 0 ? st.lim[i * 2 + 1] + (st.lim[j * 2 + 1] - st.lim[i * 2 + 1]) * t : st.lim[i * 2] + (st.lim[j * 2] - st.lim[i * 2]) * t;
  return o;
}

/** Nearest track index to (px, pz), searching the whole stage. */
export function nearestIndex(st, px, pz) {
  let best = Infinity, bi = 0;
  st.grid.near(px, pz, 60, (i) => { const d = (st.x[i] - px) ** 2 + (st.z[i] - pz) ** 2; if (d < best) { best = d; bi = i; } });
  if (best === Infinity) for (let i = 0; i < st.N; i++) { const d = (st.x[i] - px) ** 2 + (st.z[i] - pz) ** 2; if (d < best) { best = d; bi = i; } }
  return bi;
}

// ------------------------------------------------------------------------
// Pace notes: corners from the curvature, with severity 1 (slowest) to 6 (flat out).
const SEV = [[16, 'hairpin'], [24, 1], [36, 2], [55, 3], [85, 4], [130, 5], [220, 6]];
export function paceNotes(st) {
  const N = st.N, k = boxSmooth(st.k, 3, st.loop, 1), TH = 1 / 230, notes = [];
  const end = st.loop ? N : N - 1;
  let i = 0;
  // on loops, start scanning on a straight so a corner is not split by the seam
  let off = 0; if (st.loop) { for (let q = 0; q < N; q++) if (Math.abs(k[q]) < TH * 0.5) { off = q; break; } }
  const K = (q) => k[(q + off) % N];
  while (i < end) {
    if (Math.abs(K(i)) < TH) { i++; continue; }
    const sg = Math.sign(K(i)); let j = i, minR = Infinity, minAt = i, ang = 0;
    while (j < end && (Math.sign(K(j)) === sg && Math.abs(K(j)) >= TH * 0.6)) { const R = 1 / Math.abs(K(j)); if (R < minR) { minR = R; minAt = j; } ang += K(j) * DS; j++; }
    const len = (j - i) * DS;
    if (Math.abs(ang) < 0.12 && minR > 160) { i = j; continue; }
    let sev = 6; for (const [r, s] of SEV) if (minR < r) { sev = s; break; }
    const square = Math.abs(ang) > 1.25 && Math.abs(ang) < 1.85 && minR < 26 && len < 45;
    const mods = [];
    const third = (minAt - i) / Math.max(1, j - i);
    const Rin = 1 / Math.max(1e-4, Math.abs(K(i + Math.min(3, j - i - 1)))), Rout = 1 / Math.max(1e-4, Math.abs(K(Math.max(i, j - 4))));
    if (sev !== 'hairpin' && !square) {
      if (third > 0.62 && Rin > minR * 1.5) mods.push('tightens');
      else if (third < 0.38 && Rout > minR * 1.5) mods.push('opens');
      if (len > 110 || Math.abs(ang) > 2.1) mods.push('long');
    }
    const s0 = ((i + off) % N) * DS;
    notes.push({ s: s0, s1: s0 + len, dir: sg > 0 ? 'right' : 'left', sev: square ? 'square' : sev, minR, ang, mods, len });
    i = j;
  }
  // crests and jumps from the elevation profile
  const y = st.y;
  for (let q = 8; q < N - 8; q += 1) {
    const h = 4 * DS, c = (y[q - 4] + y[q + 4] - 2 * y[q]) / (h * h);
    if (c < -0.009 && y[q] >= y[q - 1] && y[q] >= y[q + 1]) {
      const s = q * DS;
      if (notes.some((n) => n.crest && Math.abs(n.s - s) < 40)) continue;
      notes.push({ s: s - 10, s1: s + 10, crest: true, jump: c < -0.02, dir: '', sev: 0, mods: [], len: 20 });
    }
  }
  notes.sort((a, b) => a.s - b.s);
  // links: "into" when the next call is close, distances on longer straights
  for (let n = 0; n < notes.length; n++) {
    const a = notes[n], b = notes[n + 1];
    if (b && !a.crest && !b.crest && b.s - a.s1 < 26) a.into = true;
    if (b) a.gap = b.s - a.s1;
    if (!a.crest && typeof a.sev === 'number' && a.sev <= 2 && n > 0 && notes[n - 1].gap > 140) a.mods.push('caution');
    a.text = noteText(a);
  }
  return notes;
}
export function noteText(n) {
  if (n.crest) return n.jump ? 'Jump' : 'Crest';
  const dir = n.dir === 'left' ? 'Left' : 'Right';
  let t = n.sev === 'hairpin' ? `${dir} hairpin` : n.sev === 'square' ? `Square ${dir.toLowerCase()}` : `${dir} ${n.sev}`;
  for (const m of n.mods) t += ' ' + m;
  if (n.into) t += ', into';
  return t;
}

// ------------------------------------------------------------------------
/** Safe speed along the stage for a car: corner limits, then braking backwards. */
export function speedProfile(st, car, weather, margin = 0.9) {
  const N = st.N, v = new Float32Array(N), g = 9.81;
  const W = WEATHER[weather] || WEATHER.clear;
  const vTop = car.vmax || 55;
  for (let i = 0; i < N; i++) {
    let sf = st.surf0; if (st.mixed) for (const m of st.mixed) if (i * DS >= m[0] && i * DS < m[1]) sf = m[2];
    const mu = SURFACES[sf].mu * W.grip[sf] * (car.grip || 1) * ((car.surf && car.surf[sf]) || 1) * margin;
    const ka = Math.max(st.ka[i], 1e-4);
    v[i] = Math.min(vTop, Math.sqrt((mu * g) / ka));
  }
  // slow a little for crests so the car lands straight
  for (const n of st.notes) if (n.crest) { const i0 = Math.floor(n.s / DS); for (let q = i0; q < i0 + 12 && q < N; q++) v[q] = Math.min(v[q], n.jump ? 30 : 38); }
  // water splash: slow down
  for (const p of st.patches) if (p.surf === S_WATER && p.d1 - p.d0 > 6) { const i0 = Math.floor(p.s0 / DS) - 3; for (let q = i0; q < i0 + 12 && q < N; q++) if (q >= 0) v[q] = Math.min(v[q], 19); }
  const brake = (st.surf0 === S_SNOW ? 4.3 : st.surf0 === S_GRAVEL ? 6.0 : 7.6) * (W.grip[st.surf0] || 1) * margin;
  const passes = st.loop ? 2 : 1;
  for (let p = 0; p < passes; p++) for (let i = N - 2 + (st.loop ? 1 : 0); i >= 0; i--) { const j = st.loop ? (i + 1) % N : i + 1; v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * brake * DS)); }
  return v;
}
/** Par time: drive the profile with a reference car's acceleration. */
export function parTime(st, car, weather) {
  const v = speedProfile(st, car, weather, 0.97), N = st.N;
  const acc = (s) => (s < 12 ? 6.2 : s < 25 ? 4.4 : s < 35 ? 2.8 : 1.6) * (st.surf0 === S_SNOW ? 0.7 : st.surf0 === S_GRAVEL ? 0.9 : 1);
  let t = 0, cur = 0;
  const laps = st.laps, i0 = Math.floor(st.startS / DS), total = Math.round(st.raceLen / DS);
  for (let n = 0; n < total; n++) {
    const i = st.loop ? (i0 + n) % N : Math.min(N - 1, i0 + n);
    const nv = Math.min(v[i], Math.sqrt(cur * cur + 2 * acc(cur) * DS));
    t += DS / Math.max(1, (cur + nv) / 2); cur = nv;
  }
  void laps;
  return t;
}
