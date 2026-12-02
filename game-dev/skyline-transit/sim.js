// Skyline Transit simulation (pure, deterministic, no three.js): a 64×64
// grid city. Commuters are simulated in aggregate: residents in 4×4-tile
// blocks travel to jobs (gravity model), choose car or transit by
// generalised cost (logit), cars are assigned to shortest road paths whose
// travel times rise with congestion (BPR curve, averaged between rounds), so
// route and mode choice react to traffic. The city grows where demand is
// served and commutes are short. Money: taxes, fares, upkeep and loans.
import { rng as mkRng, clamp, hashStr } from './util.js';

export const N = 64, NN = N * N, B = 4, NB = N / B, NBB = NB * NB;
export const GRASS = 0, WATER = 1, FOREST = 2;
export const Z_NONE = 0, Z_RES = 1, Z_COM = 2, Z_IND = 3;
export const P_NONE = 0, P_PARK = 1, P_CIVIC = 2;
export const TR_RAIL = 1, TR_METRO = 2, TR_MONO = 4;
const MIN_TILE_CAR = 0.42, WALK_MIN = 2.5, CAP = 280, CAR_OVERHEAD = 6;
export const POP = [0, 8, 30, 90, 240], JOBS_C = [0, 6, 20, 60, 160], JOBS_I = [0, 10, 24, 50, 90];
export const MODES = {
  bus: { name: 'Bus', key: 'bus', min: null, wait: 4, stop: 60, line: 300, tile: 0, upTile: 0, upStop: 0.4, upLine: 8, unlock: 'bus', walk: 2.6, bit: 0 },
  rail: { name: 'Rail', key: 'rail', min: 0.27, wait: 3, stop: 1200, line: 0, tile: 120, upTile: 0.5, upStop: 3, upLine: 0, unlock: 'rail', walk: 4.5, bit: TR_RAIL },
  metro: { name: 'Metro', key: 'metro', min: 0.24, wait: 2.5, stop: 2600, line: 0, tile: 420, upTile: 1.1, upStop: 5, upLine: 0, unlock: 'metro', walk: 4.5, bit: TR_METRO },
  mono: { name: 'Monorail', key: 'mono', min: 0.3, wait: 2.5, stop: 1800, line: 0, tile: 260, upTile: 0.8, upStop: 4, upLine: 0, unlock: 'mono', walk: 4.5, bit: TR_MONO },
};
export const COST = { road: 25, bridge: 140, zone: 5, park: 60, civic: 1500, bulldoze: 4, bulldozeBld: 30 };
export const MILESTONES = [
  { pop: 0, name: 'Village', unlock: ['road', 'bulldoze', 'res', 'com', 'ind', 'park', 'bus'] },
  { pop: 1200, name: 'Town', unlock: ['civic'], bonus: 5000 },
  { pop: 3000, name: 'Borough', unlock: ['rail'], bonus: 10000 },
  { pop: 6000, name: 'City', unlock: ['metro'], bonus: 15000 },
  { pop: 10000, name: 'Big city', unlock: ['mono'], bonus: 20000 },
  { pop: 20000, name: 'Metropolis', unlock: [], bonus: 40000 },
  { pop: 35000, name: 'Skyline', unlock: [], bonus: 60000 },
];
const LINE_COLORS = ['#e8505b', '#2f8fde', '#f5a623', '#36b37e', '#9b59d0', '#00a8a8', '#ff7a45', '#5b6bd8', '#d94f9c', '#6bbf3a'];

export const SCENARIOS = {
  sandbox: { name: 'Sandbox', blurb: 'An empty valley with a river and woods. Build what you like; new tools unlock as you grow.', money: 50000, goal: null },
  first: { name: 'First Commute', blurb: 'A village has grown where the highway ends. Grow it into a town of 5,000 people where the average commute stays under 25 minutes.', money: 40000, goal: { pop: 5000, commute: 25 }, village: true },
  twenty: { name: 'Twenty Thousand', blurb: 'Reach 20,000 people with an average commute under 25 minutes.', money: 60000, goal: { pop: 20000, commute: 25 } },
  gridlock: { name: 'Gridlock Downtown', blurb: 'One jammed avenue links the suburbs to downtown. Get the average commute under 35 minutes and the jams under 10% of roads, with 8,000 people, within three years.', money: 45000, goal: { pop: 8000, commute: 35, congested: 0.1, years: 3 }, unlock: ['civic', 'rail', 'metro'] },
  river: { name: 'Two Banks', blurb: 'A wide river splits the town. Reach 9,000 people with a quarter of commuters on transit.', money: 50000, goal: { pop: 9000, transit: 0.25 }, unlock: ['civic', 'rail'] },
};

// ---------------- state ----------------
export function createState(seed = 1, scen = 'sandbox') {
  const sc = SCENARIOS[scen] || SCENARIOS.sandbox;
  const S = {
    v: 1, seed: seed >>> 0, scen, day: 0, money: sc.money, loan: 0, rs: (seed * 2654435761) >>> 0,
    terrain: new Uint8Array(NN), road: new Uint8Array(NN), zone: new Uint8Array(NN), lvl: new Uint8Array(NN), vari: new Uint8Array(NN), park: new Uint8Array(NN),
    track: new Uint8Array(NN), stn: new Uint8Array(NN), flow: new Float32Array(NN * 2), lines: [], nextLine: 1,
    unlocked: new Set(), milestone: -1, events: [], won: false, lost: false, history: [],
    // derived
    edgeT: new Float32Array(NN * 2), roadDist: new Uint8Array(NN), lv: new Float32Array(NN), deg: new Uint8Array(NN),
    blockCommute: new Float32Array(NBB), blockIn: new Float32Array(NBB), ride: {}, stats: null, dirty: { roads: true, transit: true },
  };
  genTerrain(S);
  if (scen === 'gridlock') buildGridlock(S); else if (scen === 'river') buildRiverTown(S); else { starterRoad(S); if (sc.village) buildVillage(S); }
  for (const u of sc.unlock || []) S.unlocked.add(u);
  refresh(S); assign(S, 1); stats(S);
  checkMilestones(S, true);
  return S;
}
function rnd(S) { S.rs = (S.rs + 0x6d2b79f5) >>> 0; let t = S.rs; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
export const idx = (x, y) => y * N + x;
export const xy = (i) => [i % N, (i / N) | 0];

function genTerrain(S) {
  const r = mkRng(S.seed * 31 + 7), t = S.terrain;
  t.fill(GRASS);
  // a river meanders across the map
  const wide = S.scen === 'river' ? 4 : 2 + (r() < 0.5 ? 1 : 0), vertical = S.scen === 'river' ? true : r() < 0.5;
  let c = S.scen === 'river' ? 31 : 12 + r() * 40, drift = 0;
  for (let k = 0; k < N; k++) {
    drift = clamp(drift + (r() - 0.5) * 0.5, -0.8, 0.8) * (S.scen === 'river' ? 0.35 : 1); c = clamp(c + drift, S.scen === 'river' ? 26 : 6, S.scen === 'river' ? 36 : N - 7);
    for (let w = 0; w < wide; w++) { const p = Math.round(c) + w - (wide >> 1); if (p >= 0 && p < N) t[vertical ? idx(p, k) : idx(k, p)] = WATER; }
  }
  // a lake
  if (S.scen !== 'river' && r() < 0.7) { const lx = 8 + r() * 48, ly = 8 + r() * 48, lr = 2 + r() * 3; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x - lx) ** 2 + ((y - ly) * 1.3) ** 2 < lr * lr) t[idx(x, y)] = WATER; }
  // woods
  for (let k = 0; k < 9; k++) {
    const fx = r() * N, fy = r() * N, fr = 2 + r() * 5;
    for (let y = Math.max(0, fy - fr) | 0; y < Math.min(N, fy + fr); y++) for (let x = Math.max(0, fx - fr) | 0; x < Math.min(N, fx + fr); x++) {
      const i = idx(x, y); if (t[i] === GRASS && (x - fx) ** 2 + (y - fy) ** 2 < fr * fr * (0.6 + r() * 0.5)) t[i] = FOREST;
    }
  }
}
function starterRoad(S) {
  // a highway stub from the edge into the valley: the place to start building
  const y = 30; for (let x = 0; x < 20; x++) { const i = idx(x, y); if (S.terrain[i] !== WATER) { S.terrain[i] = GRASS; S.road[i] = 1; } else S.road[i] = 1; }
}

// ---------------- derived data ----------------
export function refresh(S) {
  if (S.dirty.roads) {
    // degree and road distance (up to 3)
    for (let i = 0; i < NN; i++) { let d = 0; if (S.road[i]) { const x = i % N; if (x < N - 1 && S.road[i + 1]) d++; if (x > 0 && S.road[i - 1]) d++; if (i + N < NN && S.road[i + N]) d++; if (i - N >= 0 && S.road[i - N]) d++; } S.deg[i] = d; }
    const rd = S.roadDist; rd.fill(9);
    const q = [];
    for (let i = 0; i < NN; i++) if (S.road[i]) { rd[i] = 0; q.push(i); }
    for (let h = 0; h < q.length; h++) { const i = q[h], d = rd[i]; if (d >= 3) continue; const x = i % N; for (const j of [x < N - 1 ? i + 1 : -1, x > 0 ? i - 1 : -1, i + N < NN ? i + N : -1, i - N]) if (j >= 0 && rd[j] > d + 1) { rd[j] = d + 1; q.push(j); } }
    S.dirty.roads = false; S.dirty.transit = true;
  }
  updateEdgeTimes(S);
}
function updateEdgeTimes(S) {
  for (let i = 0; i < NN; i++) {
    for (let d = 0; d < 2; d++) {
      const j = d ? i + N : i + 1;
      if (!S.road[i] || (d === 0 && i % N === N - 1) || j >= NN || !S.road[j]) { S.edgeT[i * 2 + d] = Infinity; continue; }
      const vc = S.flow[i * 2 + d] / CAP;
      const t0 = MIN_TILE_CAR + (S.deg[i] >= 3 ? 0.06 : 0) + (S.deg[j] >= 3 ? 0.06 : 0);
      S.edgeT[i * 2 + d] = t0 * Math.min(8, 1 + 0.6 * vc ** 3);
    }
  }
}

// ---------------- route search ----------------
function heapPush(h, hv, n, node, val) { let k = n; h[k] = node; hv[k] = val; while (k > 0) { const p = (k - 1) >> 1; if (hv[p] <= hv[k]) break; [h[p], h[k]] = [h[k], h[p]]; [hv[p], hv[k]] = [hv[k], hv[p]]; k = p; } return n + 1; }
function heapPop(h, hv, n) { const top = h[0]; n--; h[0] = h[n]; hv[0] = hv[n]; let k = 0; for (;;) { const l = k * 2 + 1, r = l + 1; let m = k; if (l < n && hv[l] < hv[m]) m = l; if (r < n && hv[r] < hv[m]) m = r; if (m === k) break; [h[m], h[k]] = [h[k], h[m]]; [hv[m], hv[k]] = [hv[k], hv[m]]; k = m; } return top; }
const HN = new Int32Array(NN * 4), HV = new Float64Array(NN * 4);
export function roadDijkstra(S, src, dist, pred) {
  dist.fill(Infinity); pred.fill(-1);
  dist[src] = 0; let n = heapPush(HN, HV, 0, src, 0);
  const E = S.edgeT;
  while (n > 0) {
    const d0 = HV[0], u = heapPop(HN, HV, n); n--;
    if (d0 > dist[u]) continue;
    const x = u % N;
    // east, west, south, north
    let v, w;
    if (x < N - 1) { v = u + 1; w = E[u * 2]; if (w < Infinity && d0 + w < dist[v]) { dist[v] = d0 + w; pred[v] = u; n = heapPush(HN, HV, n, v, dist[v]); } }
    if (x > 0) { v = u - 1; w = E[v * 2]; if (w < Infinity && d0 + w < dist[v]) { dist[v] = d0 + w; pred[v] = u; n = heapPush(HN, HV, n, v, dist[v]); } }
    if (u + N < NN) { v = u + N; w = E[u * 2 + 1]; if (w < Infinity && d0 + w < dist[v]) { dist[v] = d0 + w; pred[v] = u; n = heapPush(HN, HV, n, v, dist[v]); } }
    if (u >= N) { v = u - N; w = E[v * 2 + 1]; if (w < Infinity && d0 + w < dist[v]) { dist[v] = d0 + w; pred[v] = u; n = heapPush(HN, HV, n, v, dist[v]); } }
  }
}
/** Road path between two road tiles (for bus routes), or null. */
export function roadPath(S, a, b) {
  if (!S.road[a] || !S.road[b]) return null;
  const dist = new Float64Array(NN), pred = new Int32Array(NN);
  roadDijkstra(S, a, dist, pred);
  if (dist[b] === Infinity) return null;
  const p = [b]; let c = b; while (c !== a) { c = pred[c]; p.push(c); }
  return p.reverse();
}
const edgeKey = (a, b) => { if (b === a + 1) return a * 2; if (a === b + 1) return b * 2; if (b === a + N) return a * 2 + 1; return b * 2 + 1; };

// ---------------- transit network ----------------
function buildTransit(S) {
  const nodes = [], edges = [];
  for (const L of S.lines) {
    const M = MODES[L.mode];
    L.nodeBase = nodes.length;
    L.stops.forEach((t, k) => nodes.push({ line: L, k, tile: t, wait: M.wait }));
    // ride times between consecutive stops along the path (buses loop back to the first stop)
    L.segT = [];
    const nseg = L.mode === 'bus' ? L.stops.length : L.stops.length - 1;
    for (let k = 0; k < nseg; k++) {
      const p0 = L.stopAt[k], p1 = k + 1 < L.stops.length ? L.stopAt[k + 1] : L.path.length - 1;
      let t = L.mode === 'bus' ? 0.4 : 0.5;
      for (let p = p0; p < p1; p++) t += L.mode === 'bus' ? Math.min(S.edgeT[edgeKey(L.path[p], L.path[p + 1])], MIN_TILE_CAR * 8) * 1.2 : M.min;
      L.segT.push(t);
      const u = L.nodeBase + k, v = L.nodeBase + ((k + 1) % L.stops.length);
      edges.push([u, v, t, t, L, k], [v, u, t, t, L, k]);
    }
  }
  // transfers between stops close together
  for (let i = 0; i < nodes.length; i++) for (let j = 0; j < nodes.length; j++) {
    if (nodes[i].line === nodes[j].line) continue;
    const [ax, ay] = xy(nodes[i].tile), [bx, by] = xy(nodes[j].tile), d = Math.hypot(ax - bx, ay - by);
    if (d <= 2.5) { const walk = d * WALK_MIN, w = nodes[j].wait; edges.push([i, j, walk + w, walk * 1.3 + w * 1.4 + 1.5, null, -1]); }
  }
  const V = nodes.length, adj = Array.from({ length: V }, () => []);
  edges.forEach((e, k) => { e[6] = k; adj[e[0]].push(e); });
  // all pairs: perceived cost for the choice, actual minutes alongside
  const P = new Float32Array(V * V).fill(Infinity), A = new Float32Array(V * V).fill(Infinity), pred = new Int32Array(V * V).fill(-1);
  for (let s = 0; s < V; s++) {
    const dp = new Float64Array(V).fill(Infinity), da = new Float64Array(V).fill(Infinity), pe = new Int32Array(V).fill(-1);
    dp[s] = 0; da[s] = 0; const done = new Uint8Array(V);
    for (let it = 0; it < V; it++) {
      let u = -1, best = Infinity; for (let k = 0; k < V; k++) if (!done[k] && dp[k] < best) { best = dp[k]; u = k; }
      if (u < 0) break; done[u] = 1;
      for (const e of adj[u]) { const v = e[1], c = dp[u] + e[3]; if (c < dp[v]) { dp[v] = c; da[v] = da[u] + e[2]; pe[v] = e[6]; } }
    }
    for (let k = 0; k < V; k++) { P[s * V + k] = dp[k]; A[s * V + k] = da[k]; pred[s * V + k] = pe[k]; }
  }
  S.tn = { nodes, edges, V, P, A, pred };
  S.dirty.transit = false;
}

// ---------------- trips: distribution, mode choice, assignment ----------------
const DIST = new Float64Array(NN), PRED = new Int32Array(NN);
export function assign(S, lambda = 0.35) {
  refresh(S);
  buildTransit(S);
  // blocks: workers, jobs, centroids and the road node they use
  const W = new Float64Array(NBB), J = new Float64Array(NBB), cx = new Float64Array(NBB), cy = new Float64Array(NBB), jx = new Float64Array(NBB), jy = new Float64Array(NBB);
  for (let i = 0; i < NN; i++) {
    const z = S.zone[i], l = S.lvl[i]; if (!z || !l) continue;
    const x = i % N, y = (i / N) | 0, b = ((y / B) | 0) * NB + ((x / B) | 0);
    if (z === Z_RES) { const w = POP[l] * 0.46; W[b] += w; cx[b] += x * w; cy[b] += y * w; }
    else { const j = z === Z_COM ? JOBS_C[l] : JOBS_I[l]; J[b] += j; jx[b] += x * j; jy[b] += y * j; }
  }
  const node = new Int32Array(NBB).fill(-1), dnode = new Int32Array(NBB).fill(-1);
  const nearestRoad = (fx, fy) => { let best = -1, bd = 1e9; for (let y = Math.max(0, Math.round(fy) - 3); y <= Math.min(N - 1, Math.round(fy) + 3); y++) for (let x = Math.max(0, Math.round(fx) - 3); x <= Math.min(N - 1, Math.round(fx) + 3); x++) { const i = idx(x, y); if (S.road[i]) { const d = (x - fx) ** 2 + (y - fy) ** 2; if (d < bd) { bd = d; best = i; } } } return best; };
  for (let b = 0; b < NBB; b++) {
    if (W[b] > 0) { cx[b] /= W[b]; cy[b] /= W[b]; node[b] = nearestRoad(cx[b], cy[b]); }
    if (J[b] > 0) { jx[b] /= J[b]; jy[b] /= J[b]; dnode[b] = nearestRoad(jx[b], jy[b]); }
  }
  let totW = 0, totJ = 0;
  const origins = [], dests = [];
  for (let b = 0; b < NBB; b++) { if (W[b] > 0) { origins.push(b); totW += W[b]; } if (J[b] > 0) { dests.push(b); totJ += J[b]; } }
  const employ = totW > 0 ? Math.min(1, totJ / totW) : 0;
  const newFlow = new Float32Array(NN * 2);
  // bus vehicles load their roads a little
  for (const L of S.lines) if (L.mode === 'bus') for (let p = 0; p < L.path.length - 1; p++) newFlow[edgeKey(L.path[p], L.path[p + 1])] += 12;
  const tn = S.tn, V = tn.V;
  const ride = {}; for (const L of S.lines) ride[L.id] = new Float32Array(Math.max(1, L.stops.length));
  // stations within walking distance of each block centroid
  const access = (fx, fy) => { const out = []; for (let k = 0; k < V; k++) { const n = tn.nodes[k], [x, y] = xy(n.tile), d = Math.hypot(x - fx, y - fy); if (d <= MODES[n.line.mode].walk) out.push([k, d * WALK_MIN, n.wait]); } return out; };
  const egress = dests.map((d) => access(jx[d], jy[d]));
  let sumT = 0, sumTrips = 0, transitTrips = 0, served = 0, unserved = 0, avail = 0, carSum = 0, trSum = 0;
  const inT = new Float64Array(NBB), inN = new Float64Array(NBB);
  for (const o of origins) {
    let comm = 0, ctrips = 0;
    const hasCar = node[o] >= 0;
    if (hasCar) roadDijkstra(S, node[o], DIST, PRED);
    const acc = access(cx[o], cy[o]);
    // gravity weights
    let sw = 0; const wts = dests.map((d) => { const dd = Math.hypot(cx[o] - jx[d], cy[o] - jy[d]); const w = J[d] * Math.exp(-dd / 16); sw += w; return w; });
    for (let k = 0; k < dests.length; k++) {
      const d = dests[k], trips = sw > 0 ? W[o] * employ * wts[k] / sw : 0;
      if (trips <= 1e-6) continue;
      const same = d === o;
      let carT = Infinity;
      if (hasCar && dnode[d] >= 0) { const t = DIST[dnode[d]]; if (t < Infinity) carT = t + CAR_OVERHEAD + (same ? 1.5 : 0); }
      // transit: best access stop → egress stop
      let trP = Infinity, trA = Infinity, ta = -1, te = -1;
      if (!same && acc.length && egress[k].length) {
        for (const [a, wa, wt] of acc) for (const [e, we] of egress[k]) {
          if (a === e) continue;
          const pc = tn.P[a * V + e]; if (pc === Infinity) continue;
          const p = wa * 1.15 + wt * 1.2 + pc + we * 1.15;
          if (p < trP) { trP = p; trA = wa + wt + tn.A[a * V + e] + we; ta = a; te = e; }
        }
      }
      let pt = 0;
      if (carT === Infinity && trP === Infinity) { unserved += trips; continue; }
      if (carT === Infinity) pt = 1; else if (trP < Infinity) pt = 1 / (1 + Math.exp(0.17 * (trP - (carT + 7))));
      const carTrips = trips * (1 - pt), trTrips = trips * pt;
      if (trP < Infinity) { avail += trips; if (carT < Infinity) { carSum += (carT + 7) * trips; trSum += trP * trips; } }
      if (carTrips > 0 && carT < Infinity && !same) { let c = dnode[d]; while (c !== node[o] && PRED[c] >= 0) { const p = PRED[c]; newFlow[edgeKey(p, c)] += carTrips; c = p; } }
      if (trTrips > 0 && ta >= 0) {
        let e = te; let guard = 0;
        while (e !== ta && guard++ < 400) { const ei = tn.pred[ta * V + e]; if (ei < 0) break; const E = tn.edges[ei]; if (E[4]) ride[E[4].id][E[5]] += trTrips; e = E[0]; }
        transitTrips += trTrips;
      }
      const t = (carT < Infinity ? carT * (1 - pt) : 0) + (trA < Infinity ? trA * pt : 0);
      comm += t * trips; ctrips += trips; inT[d] += t * trips; inN[d] += trips; served += trips;
    }
    S.blockCommute[o] = ctrips > 0 ? comm / ctrips : hasCar ? 20 : 80;
    sumT += comm; sumTrips += ctrips;
  }
  for (let b = 0; b < NBB; b++) { if (!W[b]) S.blockCommute[b] = 0; S.blockIn[b] = inN[b] > 0 ? inT[b] / inN[b] : 30; }
  // successive averages: blend the new flows into the old ones, then update travel times
  for (let i = 0; i < NN * 2; i++) S.flow[i] = S.flow[i] + (newFlow[i] - S.flow[i]) * lambda;
  updateEdgeTimes(S);
  S.ride = ride;
  S.trip = { commute: sumTrips > 0 ? sumT / sumTrips : 0, trips: sumTrips, transit: transitTrips, transitShare: sumTrips > 0 ? transitTrips / sumTrips : 0, unserved, employ, workers: totW, jobs: totJ, avail: sumTrips > 0 ? avail / sumTrips : 0, carP: avail ? carSum / avail : 0, trP: avail ? trSum / avail : 0 };
  landValue(S);
}

// ---------------- land value ----------------
function landValue(S) {
  const lv = S.lv; lv.fill(0.3);
  const stamp = (i, r, f) => { const x0 = i % N, y0 = (i / N) | 0; for (let y = Math.max(0, y0 - r); y <= Math.min(N - 1, y0 + r); y++) for (let x = Math.max(0, x0 - r); x <= Math.min(N - 1, x0 + r); x++) { const d = Math.hypot(x - x0, y - y0); if (d <= r) lv[idx(x, y)] += f(d); } };
  for (let i = 0; i < NN; i++) {
    if (S.park[i] === P_PARK) stamp(i, 4, (d) => 0.055 * (1 - d / 5));
    else if (S.park[i] === P_CIVIC) stamp(i, 8, (d) => 0.16 * (1 - d / 10));
    if (S.stn[i]) stamp(i, 4, (d) => 0.14 * (1 - d / 5));
    if (S.terrain[i] === WATER) stamp(i, 2, () => 0.03);
    if (S.zone[i] === Z_IND && S.lvl[i]) stamp(i, 3, (d) => -0.04 * S.lvl[i] * 0.5 * (1 - d / 4));
    if (S.zone[i] === Z_COM && S.lvl[i] >= 3) stamp(i, 5, (d) => 0.012 * (1 - d / 6));
  }
  for (let i = 0; i < NN; i++) {
    if (S.road[i]) { const vc = Math.max(S.flow[i * 2], S.flow[i * 2 + 1], i % N ? S.flow[(i - 1) * 2] : 0, i >= N ? S.flow[(i - N) * 2 + 1] : 0) / CAP; if (vc > 1) stamp(i, 1, () => -0.03 * Math.min(3, vc - 1)); }
  }
  for (let i = 0; i < NN; i++) lv[i] = clamp(lv[i], 0, 1);
}

// ---------------- growth, money, stats ----------------
export function demand(S) {
  let pop = 0, jc = 0, ji = 0;
  for (let i = 0; i < NN; i++) { const l = S.lvl[i]; if (!l) continue; if (S.zone[i] === Z_RES) pop += POP[l]; else if (S.zone[i] === Z_COM) jc += JOBS_C[l]; else if (S.zone[i] === Z_IND) ji += JOBS_I[l]; }
  const W = pop * 0.46, J = jc + ji;
  return {
    pop, jc, ji,
    r: clamp((J * 1.08 + 260 - W) / (W * 0.25 + 300), -1, 1),
    c: clamp((pop * 0.25 - jc + 80) / (pop * 0.08 + 120), -1, 1),
    i: clamp((pop * 0.21 - ji + 110) / (pop * 0.08 + 120), -1, 1),
  };
}
function grow(S) {
  const D = S.dem;
  const zoned = S._zoned || (S._zoned = []);
  if (S._zonedDirty !== false) { zoned.length = 0; for (let i = 0; i < NN; i++) if (S.zone[i]) zoned.push(i); S._zonedDirty = false; }
  const k = Math.min(zoned.length, Math.max(40, zoned.length >> 3));
  for (let n = 0; n < k; n++) {
    const i = zoned[Math.floor(rnd(S) * zoned.length)], z = S.zone[i], l = S.lvl[i];
    if (S.roadDist[i] > 2 || S.track[i] & TR_RAIL || S.stn[i]) { if (l > 0 && rnd(S) < 0.3) S.lvl[i] = l - 1; continue; }
    const x = i % N, y = (i / N) | 0, b = ((y / B) | 0) * NB + ((x / B) | 0);
    const dz = z === Z_RES ? D.r : z === Z_COM ? D.c : D.i;
    const commute = z === Z_RES ? S.blockCommute[b] || 18 : S.blockIn[b];
    const cf = clamp((44 - commute) / 22, -1, 1);
    const lvv = S.lv[i] + (z === Z_IND ? 0.25 : 0);
    const cap = lvv < 0.3 ? 1 : lvv < 0.45 ? 2 : lvv < 0.6 ? 3 : 4;
    const r = rnd(S);
    if (dz > 0 && l < cap && cf > -0.2 && r < 0.22 * dz * (0.45 + 0.55 * Math.max(0, cf)) * (l === 0 ? 1.6 : 1)) { S.lvl[i] = l + 1; S.vari[i] = Math.floor(rnd(S) * 251); }
    else if (l > 0 && ((dz < -0.3 && r < 0.06 * -dz) || (cf < -0.35 && r < 0.05 * -cf) || (l > cap && r < 0.03))) S.lvl[i] = l - 1;
  }
}
export function upkeep(S) {
  let roads = 0, bridges = 0, parks = 0, civic = 0, t = 0;
  for (let i = 0; i < NN; i++) { if (S.road[i]) { roads++; if (S.terrain[i] === WATER) bridges++; } if (S.park[i] === P_PARK) parks++; else if (S.park[i] === P_CIVIC) civic++; }
  for (const L of S.lines) { const M = MODES[L.mode]; t += M.upLine + M.upStop * L.stops.length + M.upTile * L.path.length; }
  return roads * 0.1 + bridges * 0.4 + parks * 0.3 + civic * 6 + t + S.loan * 0.06 / 360;
}
function money(S) {
  const D = S.dem, tr = S.trip || { transit: 0 };
  const inc = D.pop * 0.024 + (D.jc + D.ji) * 0.022 + tr.transit * 0.4;
  const out = upkeep(S);
  S.money += inc - out;
  S.income = inc; S.expense = out;
}
function checkMilestones(S, quiet) {
  const pop = S.dem ? S.dem.pop : 0;
  for (let k = S.milestone + 1; k < MILESTONES.length; k++) {
    const m = MILESTONES[k]; if (pop < m.pop) break;
    S.milestone = k; for (const u of m.unlock) S.unlocked.add(u);
    if (!quiet && m.bonus) S.money += m.bonus;
    if (!quiet) S.events.push({ type: 'milestone', k, name: m.name, unlock: m.unlock, bonus: m.bonus || 0 });
  }
}
export function stats(S) {
  S.dem = demand(S);
  let edges = 0, cong = 0, maxVc = 0;
  for (let i = 0; i < NN * 2; i++) if (S.edgeT[i] < Infinity) { edges++; const vc = S.flow[i] / CAP; if (vc > 1) cong++; if (vc > maxVc) maxVc = vc; }
  const tr = S.trip || {};
  S.stats = { pop: S.dem.pop, jobs: S.dem.jc + S.dem.ji, commute: tr.commute || 0, transitShare: tr.transitShare || 0, congested: edges ? cong / edges : 0, maxVc, money: S.money, day: S.day, roads: edges, unserved: tr.unserved || 0, employ: tr.employ || 0 };
  return S.stats;
}
function checkGoal(S) {
  const g = SCENARIOS[S.scen].goal; if (!g || S.won || S.lost) return;
  const s = S.stats;
  const ok = (g.pop == null || s.pop >= g.pop) && (g.commute == null || (s.commute > 0 && s.commute < g.commute)) && (g.congested == null || s.congested < g.congested) && (g.transit == null || s.transitShare >= g.transit);
  if (ok) { S.goalT = (S.goalT || 0) + 1; if (S.goalT >= 30) { S.won = true; S.events.push({ type: 'won' }); } } else S.goalT = 0;
  if (g.years && S.day > g.years * 360 && !S.won) { S.lost = true; S.events.push({ type: 'lost', why: 'time' }); }
}
/** One simulated day. */
export function tick(S) {
  S.day++;
  if (S.dirty.roads || S.dirty.transit || S.day % 7 === 0) assign(S);
  S.dem = demand(S);
  if (!S.noGrow) grow(S);
  money(S);
  if (S.money < -20000 && !S.lost && S.scen !== 'sandbox') { S.lost = true; S.events.push({ type: 'lost', why: 'money' }); }
  stats(S);
  checkMilestones(S, false);
  checkGoal(S);
  if (S.day % 30 === 0) { S.history.push([S.day, S.stats.pop, Math.round(S.stats.commute * 10) / 10, Math.round(S.money)]); if (S.history.length > 120) S.history.shift(); }
}

// ---------------- building actions (all go through here, with undo) ----------------
const ARR = ['road', 'zone', 'lvl', 'vari', 'park', 'track', 'stn', 'terrain'];
function snap(S, tiles) { const u = { tiles: [...new Set(tiles)], vals: {}, lines: JSON.stringify(S.lines.map(lineOut)), money: S.money, nextLine: S.nextLine }; for (const a of ARR) u.vals[a] = u.tiles.map((i) => S[a][i]); return u; }
export function undo(S, u) {
  if (!u) return false;
  for (const a of ARR) u.tiles.forEach((i, k) => { S[a][i] = u.vals[a][k]; });
  S.lines = JSON.parse(u.lines).map((L) => lineIn(S, L)); S.money = u.money; S.nextLine = u.nextLine;
  S.dirty.roads = true; S.dirty.transit = true; S._zonedDirty = true; refresh(S); stats(S);
  return true;
}
const free = (S, i) => S.terrain[i] !== WATER && !S.road[i] && !S.stn[i] && !(S.track[i] & TR_RAIL);
function clearTile(S, i) { S.zone[i] = 0; S.lvl[i] = 0; S.park[i] = 0; if (S.terrain[i] === FOREST) S.terrain[i] = GRASS; }
/** Tiles of an L-shaped path from a to b (longer leg first). */
export function lPath(a, b) {
  const [ax, ay] = xy(a), [bx, by] = xy(b), out = [];
  const hFirst = Math.abs(bx - ax) >= Math.abs(by - ay);
  let x = ax, y = ay; out.push(idx(x, y));
  const stepX = () => { while (x !== bx) { x += Math.sign(bx - x); out.push(idx(x, y)); } };
  const stepY = () => { while (y !== by) { y += Math.sign(by - y); out.push(idx(x, y)); } };
  if (hFirst) { stepX(); stepY(); } else { stepY(); stepX(); }
  return out;
}
export function rect(a, b) { const [ax, ay] = xy(a), [bx, by] = xy(b), out = []; for (let y = Math.min(ay, by); y <= Math.max(ay, by); y++) for (let x = Math.min(ax, bx); x <= Math.max(ax, bx); x++) out.push(idx(x, y)); return out; }
/** Cost and validity of an action, without doing it. */
export function plan(S, a) {
  const res = { cost: 0, ok: true, tiles: [], bad: [], why: '' };
  const need = { road: 'road', zone: 'res', park: 'park', civic: 'civic', bulldoze: 'bulldoze' }[a.type];
  if (a.type === 'zone') { const k = { 1: 'res', 2: 'com', 3: 'ind' }[a.zone]; if (!S.unlocked.has(k)) return { ...res, ok: false, why: 'locked' }; }
  else if (a.type === 'line') { if (!S.unlocked.has(MODES[a.mode].unlock)) return { ...res, ok: false, why: 'locked' }; }
  else if (need && !S.unlocked.has(need)) return { ...res, ok: false, why: 'locked' };
  if (a.type === 'road') {
    for (const i of a.tiles) { if (S.road[i]) continue; if (S.stn[i]) { res.bad.push(i); continue; } res.tiles.push(i); res.cost += S.terrain[i] === WATER ? COST.bridge : COST.road + (S.lvl[i] ? COST.bulldozeBld : 0); }
  } else if (a.type === 'zone') {
    for (const i of a.tiles) { if (!free(S, i) || S.park[i] || S.track[i]) { if (!S.road[i]) res.bad.push(i); continue; } if (S.zone[i] === a.zone) continue; res.tiles.push(i); res.cost += COST.zone + (S.lvl[i] ? COST.bulldozeBld : 0); }
  } else if (a.type === 'park') {
    for (const i of a.tiles) { if (!free(S, i) || S.park[i] || S.track[i]) { res.bad.push(i); continue; } res.tiles.push(i); res.cost += COST.park + (S.lvl[i] ? COST.bulldozeBld : 0); }
  } else if (a.type === 'civic') {
    const i = a.tiles[0]; if (!free(S, i) || S.park[i] === P_CIVIC || S.track[i]) res.bad.push(i); else { res.tiles.push(i); res.cost += COST.civic; }
  } else if (a.type === 'bulldoze') {
    for (const i of a.tiles) { if (S.road[i] || S.zone[i] || S.park[i] || S.stn[i] || S.track[i]) { res.tiles.push(i); res.cost += S.lvl[i] ? COST.bulldozeBld : COST.bulldoze; } }
  } else if (a.type === 'line') {
    const M = MODES[a.mode], stops = a.stops;
    if (stops.length < 2) { res.ok = false; res.why = 'Place at least two stops'; return res; }
    const path = linePath(S, a.mode, stops);
    if (!path) { res.ok = false; res.why = a.mode === 'bus' ? 'Bus stops must be on connected roads' : 'Rail cannot run over water or through stations'; return res; }
    res.path = path.path; res.stopAt = path.stopAt;
    const newTiles = path.path.filter((i, k, arr) => arr.indexOf(i) === k && !(S.track[i] & M.bit));
    res.cost = M.line + M.stop * stops.length + M.tile * newTiles.length;
    for (const i of stops) if (a.mode !== 'bus' && (S.terrain[i] === WATER || S.road[i])) { res.bad.push(i); }
    if (a.mode === 'rail') for (const i of newTiles) if (S.lvl[i]) res.cost += COST.bulldozeBld;
    res.tiles = path.path;
  }
  if (res.bad.length && !res.tiles.length) res.ok = false;
  if (a.type === 'line' && res.bad.length) { res.ok = false; res.why = 'Stations need dry land off the road'; }
  if (res.cost > Math.max(0, S.money) && res.cost > 0) { res.ok = false; res.why = res.why || 'Not enough money'; }
  if (!res.tiles.length && res.ok) { res.ok = false; res.why = res.why || 'Nothing to build here'; }
  return res;
}
export function linePath(S, mode, stops) {
  const path = [], stopAt = [];
  for (let k = 0; k < stops.length; k++) {
    const a = stops[k], b = stops[k + 1];
    stopAt.push(path.length ? path.length - 1 : 0);
    if (b === undefined) { if (mode === 'bus') { const leg = roadPath(S, a, stops[0]); if (!leg) return null; path.push(...leg.slice(path.length ? 1 : 0)); } break; }
    let leg;
    if (mode === 'bus') { leg = roadPath(S, a, b); if (!leg) return null; }
    else { leg = lPath(a, b); if (mode === 'rail' && leg.some((i) => S.terrain[i] === WATER && !S.road[i] && !(S.track[i] & TR_RAIL))) { /* rail bridges allowed */ } if (mode === 'rail' && leg.some((i) => S.stn[i] && !stops.includes(i))) return null; }
    path.push(...(path.length ? leg.slice(1) : leg));
  }
  if (mode === 'bus') stopAt[0] = 0;
  return { path, stopAt };
}
function lineOut(L) { return { id: L.id, mode: L.mode, stops: L.stops, color: L.color, name: L.name }; }
function lineIn(S, o) { const p = linePath(S, o.mode, o.stops) || { path: [...o.stops], stopAt: o.stops.map((_, k) => k) }; return { ...o, path: p.path, stopAt: p.stopAt }; }
function markTracks(S) {
  S.track.fill(0); S.stn.fill(0);
  for (const L of S.lines) { const M = MODES[L.mode]; if (M.bit) for (const i of L.path) S.track[i] |= M.bit; for (const i of L.stops) S.stn[i] |= M.bit || 8; }
}
/** Do an action. Returns {ok, cost, undo, why}. */
export function act(S, a) {
  const p = plan(S, a);
  if (!p.ok) return { ok: false, why: p.why || 'Cannot build here', cost: p.cost };
  const u = snap(S, a.type === 'line' ? [...p.tiles, ...a.stops] : a.type === 'bulldoze' ? p.tiles : p.tiles);
  if (a.type === 'road') { for (const i of p.tiles) { clearTile(S, i); S.road[i] = 1; } S.dirty.roads = true; }
  else if (a.type === 'zone') { for (const i of p.tiles) { if (S.zone[i] !== a.zone) { S.zone[i] = a.zone; S.lvl[i] = 0; } if (S.terrain[i] === FOREST) S.terrain[i] = GRASS; } S._zonedDirty = true; }
  else if (a.type === 'park') { for (const i of p.tiles) { clearTile(S, i); S.park[i] = P_PARK; } S._zonedDirty = true; }
  else if (a.type === 'civic') { const i = p.tiles[0]; clearTile(S, i); S.park[i] = P_CIVIC; S._zonedDirty = true; }
  else if (a.type === 'bulldoze') {
    for (const i of p.tiles) { S.road[i] = 0; S.zone[i] = 0; S.lvl[i] = 0; S.park[i] = 0; }
    // lines lose the stops that were bulldozed; lines left with fewer than two stops close
    const gone = new Set(p.tiles);
    S.lines = S.lines.map((L) => ({ ...L, stops: L.stops.filter((t) => !gone.has(t)) })).filter((L) => L.stops.length >= 2).map((L) => lineIn(S, lineOut(L))).filter((L) => L.mode !== 'bus' || L.path.length > 1);
    markTracks(S); S.dirty.roads = true; S._zonedDirty = true;
  } else if (a.type === 'line') {
    const M = MODES[a.mode];
    const L = { id: S.nextLine++, mode: a.mode, stops: a.stops.slice(), color: LINE_COLORS[(S.nextLine - 2) % LINE_COLORS.length], name: `${M.name} ${S.lines.filter((x) => x.mode === a.mode).length + 1}` };
    L.path = p.path; L.stopAt = p.stopAt;
    for (const i of a.stops) if (a.mode !== 'bus') clearTile(S, i);
    if (a.mode === 'rail') for (const i of p.path) if (!S.road[i]) clearTile(S, i);
    S.lines.push(L); markTracks(S); S._zonedDirty = true;
  }
  S.money -= p.cost;
  S.dirty.transit = true;
  refresh(S); stats(S);
  return { ok: true, cost: p.cost, undo: u };
}
export function takeLoan(S, amount = 25000) { if (S.loan + amount > 200000) return false; S.loan += amount; S.money += amount; return true; }
export function repayLoan(S, amount = 25000) { const a = Math.min(amount, S.loan, Math.max(0, S.money)); if (a <= 0) return false; S.loan -= a; S.money -= a; return true; }
export function removeLine(S, id) { const u = snap(S, []); S.lines = S.lines.filter((L) => L.id !== id); markTracks(S); S.dirty.transit = true; refresh(S); return u; }

// ---------------- save / load ----------------
function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return typeof btoa === 'function' ? btoa(s) : Buffer.from(s, 'binary').toString('base64'); }
function unb64(str) { const s = typeof atob === 'function' ? atob(str) : Buffer.from(str, 'base64').toString('binary'); const u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); return u8; }
export function serialize(S) {
  const o = { v: 1, seed: S.seed, scen: S.scen, day: S.day, money: S.money, loan: S.loan, rs: S.rs, milestone: S.milestone, unlocked: [...S.unlocked], won: S.won, lost: S.lost, goalT: S.goalT || 0, nextLine: S.nextLine, history: S.history, lines: S.lines.map(lineOut) };
  for (const a of ['terrain', 'road', 'zone', 'lvl', 'vari', 'park']) o[a] = b64(S[a]);
  o.flow = b64(new Uint8Array(S.flow.buffer.slice(0)));
  o.bc = b64(new Uint8Array(S.blockCommute.buffer.slice(0))); o.bi = b64(new Uint8Array(S.blockIn.buffer.slice(0))); o.lv = b64(new Uint8Array(S.lv.buffer.slice(0)));
  o.trip = S.trip || null; o.dirty = { ...S.dirty }; o.ride = Object.fromEntries(Object.entries(S.ride || {}).map(([k, v]) => [k, Array.from(v)]));
  return JSON.stringify(o);
}
export function deserialize(str) {
  const o = typeof str === 'string' ? JSON.parse(str) : str;
  if (!o || o.v !== 1) return null;
  const S = createBare(o.seed, o.scen);
  Object.assign(S, { day: o.day, money: o.money, loan: o.loan, rs: o.rs, milestone: o.milestone, won: o.won, lost: o.lost, goalT: o.goalT, nextLine: o.nextLine, history: o.history || [] });
  S.unlocked = new Set(o.unlocked);
  for (const a of ['terrain', 'road', 'zone', 'lvl', 'vari', 'park']) S[a].set(unb64(o[a]));
  S.flow.set(new Float32Array(unb64(o.flow).buffer));
  S.blockCommute.set(new Float32Array(unb64(o.bc).buffer)); S.blockIn.set(new Float32Array(unb64(o.bi).buffer)); S.lv.set(new Float32Array(unb64(o.lv).buffer));
  S.dirty.roads = true; refresh(S);
  S.lines = o.lines.map((L) => lineIn(S, L)); markTracks(S);
  buildTransit(S);
  // restore exactly what the next tick depends on, so a loaded game carries on identically
  S.trip = o.trip; S.ride = Object.fromEntries(Object.entries(o.ride || {}).map(([k, v]) => [k, Float32Array.from(v)]));
  S.dirty = { ...o.dirty }; S._zonedDirty = true;
  updateEdgeTimes(S); stats(S);
  return S;
}
function createBare(seed, scen) {
  const S = createState.__bare ? null : null; void S;
  return {
    v: 1, seed, scen, day: 0, money: 0, loan: 0, rs: 0,
    terrain: new Uint8Array(NN), road: new Uint8Array(NN), zone: new Uint8Array(NN), lvl: new Uint8Array(NN), vari: new Uint8Array(NN), park: new Uint8Array(NN),
    track: new Uint8Array(NN), stn: new Uint8Array(NN), flow: new Float32Array(NN * 2), lines: [], nextLine: 1,
    unlocked: new Set(), milestone: -1, events: [], won: false, lost: false, history: [],
    edgeT: new Float32Array(NN * 2), roadDist: new Uint8Array(NN), lv: new Float32Array(NN), deg: new Uint8Array(NN),
    blockCommute: new Float32Array(NBB), blockIn: new Float32Array(NBB), ride: {}, stats: null, dirty: { roads: true, transit: true },
  };
}
/** A fingerprint of everything that matters, for determinism checks. */
export function hashState(S) {
  let h = 2166136261 >>> 0;
  const mix = (v) => { h ^= v & 0xff; h = Math.imul(h, 16777619); h ^= (v >>> 8) & 0xff; h = Math.imul(h, 16777619); };
  for (const a of ['road', 'zone', 'lvl', 'vari', 'park', 'track', 'stn', 'terrain']) for (let i = 0; i < NN; i++) mix(S[a][i]);
  mix(Math.round(S.money)); mix(S.day); mix(S.rs); mix(S.lines.length);
  const f = new Uint32Array(S.flow.buffer); for (let i = 0; i < f.length; i += 7) mix(f[i]);
  return (h >>> 0).toString(16);
}

// ---------------- scenario maps ----------------
function grid(S, x0, y0, x1, y1, step) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if ((x - x0) % step === 0 || (y - y0) % step === 0) { const i = idx(x, y); if (S.terrain[i] === WATER) continue; S.road[i] = 1; S.terrain[i] = GRASS; }
}
function fill(S, x0, y0, x1, y1, z, lvlMin, lvlMax, r) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = idx(x, y); if (S.road[i] || S.terrain[i] === WATER) continue; S.terrain[i] = GRASS; S.zone[i] = z; S.lvl[i] = lvlMin + Math.floor(r() * (lvlMax - lvlMin + 1)); S.vari[i] = Math.floor(r() * 251); }
}
function buildVillage(S) {
  const r = mkRng(S.seed + 55);
  for (let y = 26; y <= 34; y++) for (let x = 19; x <= 29; x++) if (S.terrain[idx(x, y)] === WATER) S.terrain[idx(x, y)] = GRASS;
  grid(S, 19, 26, 29, 34, 4);
  fill(S, 20, 27, 28, 29, Z_RES, 1, 1, r); fill(S, 20, 31, 23, 33, Z_RES, 1, 1, r); fill(S, 24, 31, 28, 33, Z_COM, 1, 1, r);
  for (let i = 0; i < NN; i++) if (S.zone[i] && r() < 0.35) S.lvl[i] = 0;
  S.dirty.roads = true; refresh(S);
}
function buildGridlock(S) {
  const r = mkRng(S.seed + 99);
  for (let i = 0; i < NN; i++) if (S.terrain[i] === WATER) S.terrain[i] = GRASS; // a dry valley
  // suburbs west, downtown east, one avenue between them
  grid(S, 2, 18, 22, 46, 4); fill(S, 2, 18, 22, 46, Z_RES, 1, 2, r);
  grid(S, 42, 22, 60, 42, 3); fill(S, 42, 22, 60, 42, Z_COM, 2, 3, r);
  grid(S, 44, 44, 60, 54, 5); fill(S, 44, 44, 60, 54, Z_IND, 1, 2, r);
  for (let x = 22; x <= 42; x++) S.road[idx(x, 32)] = 1;
  for (let y = 42; y <= 44; y++) S.road[idx(50, y)] = 1;
  S.dirty.roads = true; refresh(S);
  for (let k = 0; k < 12; k++) assign(S, 0.5);
}
function buildRiverTown(S) {
  const r = mkRng(S.seed + 77);
  // the west bank has homes, the east bank work; one bridge
  let wx = 0; for (let x = 0; x < N; x++) if (S.terrain[idx(x, 32)] === WATER) { wx = x; break; }
  grid(S, Math.max(2, wx - 18), 22, wx - 2, 42, 4); fill(S, Math.max(2, wx - 18), 22, wx - 2, 42, Z_RES, 1, 2, r);
  let ex = wx; while (ex < N && S.terrain[idx(ex, 32)] === WATER) ex++;
  grid(S, ex + 1, 24, Math.min(N - 3, ex + 16), 40, 4); fill(S, ex + 1, 24, Math.min(N - 3, ex + 16), 34, Z_COM, 1, 2, r); fill(S, ex + 1, 36, Math.min(N - 3, ex + 16), 40, Z_IND, 1, 2, r);
  for (let x = wx - 2; x <= ex + 1; x++) S.road[idx(x, 30)] = 1;
  S.dirty.roads = true; refresh(S);
  for (let k = 0; k < 6; k++) assign(S, 0.5);
}
export { CAP, WALK_MIN, MIN_TILE_CAR, hashStr };
