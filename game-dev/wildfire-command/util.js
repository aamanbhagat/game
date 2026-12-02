// Small shared helpers: seeded randomness, noise and maths. No three.js here,
// so the simulation can run in Node or a worker for tests.
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const smooth = (t) => t * t * (3 - 2 * t);
export const TAU = Math.PI * 2;

/** 32-bit integer hash of up to four integers. */
export function hash4(a, b = 0, c = 0, d = 0) {
  let h = Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(c | 0, 0x9e3779b1) ^ Math.imul(d | 0, 0x85ebca77);
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
  return h >>> 0;
}
export const hashf = (a, b, c, d) => hash4(a, b, c, d) / 4294967296;

/** Mulberry32: a small fast seeded generator with a few conveniences. */
export function rng(seed) {
  let s = seed >>> 0;
  const r = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.range = (a, b) => a + (b - a) * r();
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  r.chance = (p) => r() < p;
  r.state = () => s;
  r.setState = (v) => { s = v >>> 0; };
  return r;
}

/** Seeded 2D value noise with smooth interpolation, and a fractal sum of it. */
export function noise2(seed) {
  const v = (x, y) => hashf(x, y, seed);
  const n = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
    const a = v(xi, yi), b = v(xi + 1, yi), c = v(xi, yi + 1), d = v(xi + 1, yi + 1);
    return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
  };
  n.fbm = (x, y, oct = 4) => { let s = 0, a = 0.5, f = 1, t = 0; for (let i = 0; i < oct; i++) { s += a * n(x * f, y * f); t += a; a *= 0.5; f *= 2.03; } return s / t; };
  return n;
}

/** Shared random for visual effects only (never used by the simulation). */
export const fxr = rng(0x5eed1234 ^ (Date.now() & 0xffff));

/** Minimal binary heap keyed by a Float64Array of priorities (for A*). */
export function makeHeap(cap) {
  let idx = new Int32Array(cap), P = new Float64Array(cap), n = 0;
  return {
    get size() { return n; },
    clear() { n = 0; },
    push(i, p) {
      if (n >= idx.length) { const ni = new Int32Array(idx.length * 2), np = new Float64Array(idx.length * 2); ni.set(idx); np.set(P); idx = ni; P = np; }
      let k = n++;
      while (k > 0) { const up = (k - 1) >> 1; if (P[up] <= p) break; idx[k] = idx[up]; P[k] = P[up]; k = up; }
      idx[k] = i; P[k] = p;
    },
    pop() {
      const top = idx[0], li = idx[--n], lp = P[n];
      let k = 0;
      for (;;) { let c = 2 * k + 1; if (c >= n) break; if (c + 1 < n && P[c + 1] < P[c]) c++; if (P[c] >= lp) break; idx[k] = idx[c]; P[k] = P[c]; k = c; }
      idx[k] = li; P[k] = lp;
      return top;
    },
  };
}
