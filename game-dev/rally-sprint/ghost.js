// Recordings: a run is kept as states (position, orientation, steer, distance)
// sampled at a fixed rate for ghosts and replays, plus the exact per-step
// inputs (run-length encoded) so a run can be replayed through the physics
// and land on exactly the same time. Ghosts are stored compactly, at most a
// dozen at a time (least recently raced dropped first).

export const GHOST_RATE = 10, REPLAY_RATE = 30;
const MAX_GHOSTS = 12;

export function createRecorder(rate, maxSeconds = 900, extra = 0) {
  const stride = 10 + extra, cap = Math.ceil(rate * maxSeconds);
  let data = new Float32Array(Math.min(cap, rate * 120) * stride), n = 0;
  return {
    rate, stride,
    push(state, s, ex) {
      if (n >= cap) return;
      if ((n + 1) * stride > data.length) { const d = new Float32Array(Math.min(cap * stride, data.length * 2)); d.set(data); data = d; }
      const o = n * stride;
      for (let k = 0; k < 9; k++) data[o + k] = state[k];
      data[o + 9] = s;
      if (ex) for (let k = 0; k < extra; k++) data[o + 10 + k] = ex[k];
      n++;
    },
    get n() { return n; },
    get data() { return data; },
    clear() { n = 0; },
    freeze() { return { rate, stride, n, data: data.slice(0, n * stride) }; },
  };
}

/** Interpolated pose at time t from a frozen recording. */
export function poseAt(rec, t, out) {
  const f = Math.max(0, Math.min(rec.n - 1.001, t * rec.rate));
  const i = Math.floor(f), k = f - i, a = i * rec.stride, b = Math.min(rec.n - 1, i + 1) * rec.stride, d = rec.data;
  out.x = d[a] + (d[b] - d[a]) * k; out.y = d[a + 1] + (d[b + 1] - d[a + 1]) * k; out.z = d[a + 2] + (d[b + 2] - d[a + 2]) * k;
  let qx = d[a + 3], qy = d[a + 4], qz = d[a + 5], qw = d[a + 6], bx = d[b + 3], by = d[b + 4], bz = d[b + 5], bw = d[b + 6];
  if (qx * bx + qy * by + qz * bz + qw * bw < 0) { bx = -bx; by = -by; bz = -bz; bw = -bw; }
  qx += (bx - qx) * k; qy += (by - qy) * k; qz += (bz - qz) * k; qw += (bw - qw) * k;
  const l = Math.hypot(qx, qy, qz, qw) || 1; out.qx = qx / l; out.qy = qy / l; out.qz = qz / l; out.qw = qw / l;
  out.steer = d[a + 7] + (d[b + 7] - d[a + 7]) * k; out.speed = d[a + 8] + (d[b + 8] - d[a + 8]) * k; out.s = d[a + 9] + (d[b + 9] - d[a + 9]) * k;
  out.i = i;
  return out;
}
/** Time at which the recording first reached distance s (for the live gap). */
export function timeAtS(rec, s) {
  const d = rec.data, st = rec.stride;
  let lo = 0, hi = rec.n - 1;
  if (hi < 1 || s <= d[9]) return 0;
  if (s >= d[hi * st + 9]) return hi / rec.rate;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (d[m * st + 9] < s) lo = m; else hi = m; }
  const s0 = d[lo * st + 9], s1 = d[hi * st + 9];
  return (lo + (s1 > s0 ? (s - s0) / (s1 - s0) : 0)) / rec.rate;
}

// ---- inputs: quantised so the replay feeds the physics exactly the same numbers ----
export const quant = (inp) => ({ steer: Math.round((inp.steer || 0) * 127) / 127, throttle: Math.round((inp.throttle || 0) * 255) / 255, brake: Math.round((inp.brake || 0) * 255) / 255, hb: inp.hb ? 1 : 0 });
export function createInputLog(maxSteps = 120 * 900) {
  const runs = []; let cur = null, n = 0;
  return {
    push(q) {
      if (n >= maxSteps) return; n++;
      const s = Math.round(q.steer * 127), t = Math.round(q.throttle * 255), b = Math.round(q.brake * 255), h = q.hb ? 1 : 0;
      if (cur && cur[1] === s && cur[2] === t && cur[3] === b && cur[4] === h && cur[0] < 65535) cur[0]++;
      else { cur = [1, s, t, b, h]; runs.push(cur); }
    },
    get n() { return n; }, get runs() { return runs; },
    clear() { runs.length = 0; cur = null; n = 0; },
  };
}
export function expandInputs(runs) {
  const out = [];
  for (const [c, s, t, b, h] of runs) { const q = { steer: s / 127, throttle: t / 255, brake: b / 255, hb: h }; for (let i = 0; i < c; i++) out.push(q); }
  return out;
}

// ---- compact storage ----
function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function unb64(str) { const s = atob(str), u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); return u8; }
export function encodeGhost(g) {
  const rec = g.rec, n = rec.n, buf = new ArrayBuffer(n * 24), dv = new DataView(buf);
  for (let i = 0; i < n; i++) {
    const o = i * rec.stride, p = i * 24, d = rec.data;
    dv.setInt32(p, Math.round(d[o] * 1000), true); dv.setInt32(p + 4, Math.round(d[o + 1] * 1000), true); dv.setInt32(p + 8, Math.round(d[o + 2] * 1000), true);
    for (let k = 0; k < 4; k++) dv.setInt16(p + 12 + k * 2, Math.round(d[o + 3 + k] * 32767), true);
    dv.setInt8(p + 20, Math.round(Math.max(-1, Math.min(1, d[o + 7] / 0.8)) * 127));
    dv.setInt8(p + 21, Math.round(Math.max(-127, Math.min(127, d[o + 8] / 0.6))));
    dv.setUint16(p + 22, Math.round(Math.max(0, d[o + 9]) * 10), true);
  }
  let inputs = null;
  if (g.inputs && g.inputs.length * 5 < 60000) inputs = g.inputs.map((r) => r.join('.')).join(',');
  return JSON.stringify({ v: 1, id: g.id, car: g.car, livery: g.livery, t: g.t, rate: rec.rate, n, d: b64(new Uint8Array(buf)), inputs, weather: g.weather, assist: g.assist });
}
export function decodeGhost(str) {
  try {
    const o = JSON.parse(str); if (o.v !== 1) return null;
    const u8 = unb64(o.d), dv = new DataView(u8.buffer), n = o.n, stride = 10, data = new Float32Array(n * stride);
    for (let i = 0; i < n; i++) {
      const p = i * 24, q = i * stride;
      data[q] = dv.getInt32(p, true) / 1000; data[q + 1] = dv.getInt32(p + 4, true) / 1000; data[q + 2] = dv.getInt32(p + 8, true) / 1000;
      for (let k = 0; k < 4; k++) data[q + 3 + k] = dv.getInt16(p + 12 + k * 2, true) / 32767;
      data[q + 7] = dv.getInt8(p + 20) / 127 * 0.8; data[q + 8] = dv.getInt8(p + 21) * 0.6; data[q + 9] = dv.getUint16(p + 22, true) / 10;
    }
    const inputs = o.inputs ? o.inputs.split(',').map((r) => r.split('.').map(Number)) : null;
    return { id: o.id, car: o.car, livery: o.livery, t: o.t, weather: o.weather, assist: o.assist, inputs, rec: { rate: o.rate, stride, n, data } };
  } catch { return null; }
}
export function ghostStore(store) {
  return {
    load(id) { const s = store.get('ghost:' + id, null); if (!s) return null; const g = decodeGhost(s); if (g) this.touch(id); return g; },
    save(g) {
      const idx = store.get('ghosts', []).filter((e) => e.id !== g.id);
      idx.push({ id: g.id, t: g.t, at: Date.now() });
      idx.sort((a, b) => b.at - a.at);
      while (idx.length > MAX_GHOSTS) { const old = idx.pop(); store.del('ghost:' + old.id); }
      store.set('ghost:' + g.id, encodeGhost(g)); store.set('ghosts', idx);
    },
    touch(id) { const idx = store.get('ghosts', []); const e = idx.find((x) => x.id === id); if (e) { e.at = Date.now(); store.set('ghosts', idx); } },
    list() { return store.get('ghosts', []); },
  };
}
