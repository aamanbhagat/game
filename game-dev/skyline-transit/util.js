// Small shared helpers: seeded randomness, noise and maths. No three.js here,
// so the stage generator, the physics and the driving bot run headless.
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const smooth = (t) => t * t * (3 - 2 * t);
export const sstep = (a, b, x) => smooth(clamp((x - a) / (b - a), 0, 1));
export const TAU = Math.PI * 2;
export const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** 32-bit integer hash of up to four integers. */
export function hash4(a, b = 0, c = 0, d = 0) {
  let h = Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(c | 0, 0x9e3779b1) ^ Math.imul(d | 0, 0x85ebca77);
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
  return h >>> 0;
}
export const hashf = (a, b, c, d) => hash4(a, b, c, d) / 4294967296;
export function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/** Mulberry32: a small fast seeded generator. */
export function rng(seed) {
  let s = seed >>> 0;
  const r = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.range = (a, b) => a + (b - a) * r();
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  r.chance = (p) => r() < p;
  r.sign = () => (r() < 0.5 ? -1 : 1);
  return r;
}

/** Smooth 2D value noise in [-1, 1], seeded. */
export function noise2(seed) {
  const g = (ix, iz) => hashf(ix, iz, seed) * 2 - 1;
  return (x, z) => {
    const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
    const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
    const a = g(ix, iz), b = g(ix + 1, iz), c = g(ix, iz + 1), d = g(ix + 1, iz + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
/** Fractal noise from noise2: `oct` octaves. */
export function fbm2(seed, oct = 4) {
  const ns = []; for (let i = 0; i < oct; i++) ns.push(noise2(seed + i * 101));
  return (x, z) => { let s = 0, a = 1, f = 1, n = 0; for (let i = 0; i < oct; i++) { s += ns[i](x * f, z * f) * a; n += a; a *= 0.5; f *= 2.03; } return s / n; };
}
/** 1D smooth noise in [-1, 1]. */
export function noise1(seed) {
  return (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); const a = hashf(i, seed) * 2 - 1, b = hashf(i + 1, seed) * 2 - 1; return a + (b - a) * u; };
}

/** Lap/stage clock: 83.456 → "1:23.45" */
export function fmtTime(t, dec = 2) {
  if (!isFinite(t)) return '--:--';
  const neg = t < 0; t = Math.abs(t);
  const m = Math.floor(t / 60), s = t - m * 60;
  const ss = s.toFixed(dec).padStart(dec ? 3 + dec : 2, '0');
  return (neg ? '-' : '') + m + ':' + ss;
}
export function fmtDelta(t) { return (t < 0 ? '−' : '+') + Math.abs(t).toFixed(2); }

/** Today's date as YYYY-MM-DD in the player's own time zone. */
export function todayKey(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
