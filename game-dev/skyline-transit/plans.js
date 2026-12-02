// Scripted builders: plans of build actions used by the test bot to grow a
// city, to prove congestion and its relief by rail, and to finish scenarios.
// Also used by the title screen's demo city.
import { act, tick, idx, rect, lPath, N, WATER, Z_RES, Z_COM, Z_IND, stats, takeLoan } from './sim.js';

const note = (S, r, what) => { if (!r.ok) (S._planLog ||= []).push(`day ${S.day} ${what}: ${r.why}`); return r; };
const road = (S, x0, y0, x1, y1) => note(S, act(S, { type: 'road', tiles: lPath(idx(x0, y0), idx(x1, y1)) }), `road ${x0},${y0}-${x1},${y1}`);
const zone = (S, z, x0, y0, x1, y1) => note(S, act(S, { type: 'zone', zone: z, tiles: rect(idx(x0, y0), idx(x1, y1)) }), `zone ${z} ${x0},${y0}`);
const park = (S, x0, y0, x1, y1) => note(S, act(S, { type: 'park', tiles: rect(idx(x0, y0), idx(x1, y1)) }), `park ${x0},${y0}`);
const civic = (S, x, y) => { const i = snap(S, 'civic', x, y, new Set()); return note(S, act(S, { type: 'civic', tiles: [i < 0 ? idx(x, y) : i] }), `civic ${x},${y}`); };
// stations snap to the nearest dry tile off the road (bus stops to the nearest road)
function snap(S, mode, x, y, used) {
  let best = -1, bd = 1e9;
  for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
    const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue;
    const i = idx(xx, yy); if (used.has(i)) continue;
    const okTile = mode === 'bus' ? S.road[i] : !S.road[i] && S.terrain[i] !== WATER && (mode !== 'civic' || !S.stn[i]);
    if (!okTile) continue;
    // an existing station nearby is best: lines that share a station let riders change
    const d = dx * dx + dy * dy + (S.lvl[i] ? 0.5 : 0) - (S.stn[i] && mode !== 'civic' ? 3 : 0); if (d < bd) { bd = d; best = i; }
  }
  return best;
}
const line = (S, mode, pts) => { const used = new Set(), stops = []; for (const [x, y] of pts) { const i = snap(S, mode, x, y, used); if (i >= 0) { used.add(i); stops.push(i); } } return note(S, act(S, { type: 'line', mode, stops }), `${mode} ${JSON.stringify(pts)}`); };
export const helpers = { road, zone, park, civic, line };

/** A neighbourhood: a road grid cell block with zones, a park and (later) a civic centre. */
function district(S, x0, y0, w, h, kind) {
  const r = [];
  for (let y = y0; y <= y0 + h; y += 4) r.push(road(S, x0, y, x0 + w, y));
  for (let x = x0; x <= x0 + w; x += 5) r.push(road(S, x, y0, x, y0 + h));
  const z = kind === 'res' ? Z_RES : kind === 'com' ? Z_COM : Z_IND;
  r.push(zone(S, z, x0 + 1, y0 + 1, x0 + w - 1, y0 + h - 1));
  return r;
}
/** Grow a sandbox city step by step, spending only what it can afford. Returns a log. */
export function growCity(S, days = 1800, opts = {}) {
  const log = [], steps = [
    (S) => { district(S, 20, 22, 20, 8, 'res'); district(S, 20, 30, 10, 8, 'com'); district(S, 30, 30, 10, 8, 'ind'); park(S, 26, 25, 27, 26); },
    (S) => { district(S, 40, 22, 15, 8, 'res'); park(S, 46, 25, 47, 26); civic(S, 33, 27); },
    (S) => { district(S, 20, 38, 15, 8, 'res'); district(S, 40, 30, 15, 8, 'com'); park(S, 26, 41, 27, 42); civic(S, 47, 33); },
    (S) => { district(S, 35, 38, 20, 8, 'res'); district(S, 20, 14, 20, 8, 'res'); park(S, 41, 41, 42, 42); park(S, 29, 17, 30, 18); },
    (S) => { line(S, 'rail', [[21, 13], [36, 21], [44, 29], [44, 37], [52, 45]]); civic(S, 25, 16); civic(S, 49, 41); },
    (S) => { district(S, 40, 14, 15, 8, 'com'); district(S, 20, 46, 15, 8, 'ind'); park(S, 51, 17, 52, 18); },
    (S) => { line(S, 'metro', [[23, 25], [33, 33], [43, 25], [53, 33]]); line(S, 'bus', [[20, 38], [35, 38], [35, 46], [20, 46]]); },
    (S) => { district(S, 55, 22, 8, 24, 'res'); district(S, 5, 22, 15, 16, 'res'); park(S, 10, 27, 11, 28); civic(S, 12, 33); },
    (S) => { line(S, 'mono', [[6, 24], [18, 30], [32, 22], [48, 16], [58, 26]]); district(S, 5, 38, 15, 8, 'com'); },
  ];
  let k = 0;
  for (let d = 0; d < days; d++) {
    if (k < steps.length && d % (opts.every || 120) === 0 && S.money > (opts.reserve ?? 6000)) {
      const before = S.money; steps[k](S); log.push({ day: S.day, step: k, spent: Math.round(before - S.money), pop: S.stats.pop }); k++;
    }
    tick(S);
    if (opts.onDay) opts.onDay(S, d);
    if (opts.target && S.stats.pop >= opts.target) break;
  }
  return log;
}
void N; void WATER; void stats;

/** An instantly built showcase city for the title screen. */
export function demoCity(createState, assign, refresh, seed = 3) {
  const S = createState(seed, 'sandbox');
  for (const u of ['civic', 'rail', 'metro', 'mono']) S.unlocked.add(u);
  S.money = 1e7;
  const cx = 32, cy = 31;
  for (let y = 16; y <= 46; y += 4) road(S, 12, y, 52, y);
  for (let x = 12; x <= 52; x += 5) road(S, x, 16, x, 46);
  zone(S, Z_COM, 23, 23, 41, 37); zone(S, Z_RES, 13, 17, 51, 22); zone(S, Z_RES, 13, 38, 51, 45); zone(S, Z_RES, 13, 23, 21, 37); zone(S, Z_IND, 43, 23, 51, 37);
  for (const [x, y] of [[29, 29], [34, 33], [18, 19], [44, 41], [16, 41], [48, 19]]) park(S, x, y, x + 1, y + 1);
  civic(S, 31, 34); civic(S, 19, 26);
  line(S, 'mono', [[24, 25], [40, 25], [40, 35], [24, 35]]);
  line(S, 'rail', [[14, 20], [31, 21], [50, 21]]);
  line(S, 'metro', [[16, 43], [31, 31], [46, 18]]);
  line(S, 'bus', [[12, 32], [27, 32], [27, 46], [12, 46]]);
  const r = (i) => ((i * 2654435761) >>> 0) / 4294967296;
  for (let i = 0; i < 64 * 64; i++) {
    if (!S.zone[i] || S.road[i] || S.stn[i] || S.track[i] & 1) continue;
    const x = i % 64, y = (i / 64) | 0, d = Math.hypot(x - cx, y - cy);
    const base = S.zone[i] === Z_COM ? (d < 4 ? 4 : d < 7 ? 3 : 2) : S.zone[i] === Z_IND ? 1 + (r(i) < 0.5 ? 1 : 0) + (r(i + 1) < 0.3 ? 1 : 0) : d < 11 ? 3 : d < 16 ? 2 : 1;
    S.lvl[i] = Math.max(1, Math.min(4, base + (r(i + 7) < 0.18 ? 1 : 0) - (r(i + 13) < 0.3 ? 1 : 0))); S.vari[i] = (r(i + 3) * 251) | 0;
  }
  S._zonedDirty = true; S.dirty.roads = true; refresh(S);
  for (let k = 0; k < 6; k++) assign(S, 0.5);
  S.money = 250000; S.day = 900;
  return S;
}

/** Scripted plans that finish each scenario. Each returns the days taken (or -1). */
export function solveScenario(S, maxDays = 360 * 12) {
  const g = { first: solveFirst, twenty: solveTwenty, gridlock: solveGridlock, river: solveRiver }[S.scen];
  if (!g) return -1;
  return g(S, maxDays);
}
function runUntil(S, maxDays, every, steps) {
  let k = 0;
  for (let d = 0; d < maxDays && !S.won && !S.lost; d++) {
    if (k < steps.length && d % every === 0 && S.money > 2000) { steps[k](S); k++; }
    tick(S);
  }
  return S.won ? S.day : -1;
}
function solveFirst(S, maxDays) { return runUntil(S, maxDays, 60, growSteps()); }
function solveTwenty(S, maxDays) { return runUntil(S, maxDays, 90, growSteps()); }
function growSteps() {
  return [
    (S) => { district(S, 20, 22, 20, 8, 'res'); district(S, 20, 30, 10, 8, 'com'); district(S, 30, 30, 10, 8, 'ind'); park(S, 26, 25, 27, 26); },
    (S) => { district(S, 40, 22, 15, 8, 'res'); park(S, 46, 25, 47, 26); civic(S, 33, 27); },
    (S) => { district(S, 20, 38, 15, 8, 'res'); district(S, 40, 30, 15, 8, 'com'); park(S, 26, 41, 27, 42); civic(S, 47, 33); },
    (S) => { district(S, 35, 38, 20, 8, 'res'); district(S, 20, 14, 20, 8, 'res'); park(S, 41, 41, 42, 42); park(S, 29, 17, 30, 18); },
    (S) => { line(S, 'rail', [[21, 13], [36, 21], [44, 29], [44, 37], [52, 45]]); civic(S, 25, 16); civic(S, 49, 41); },
    (S) => { district(S, 40, 14, 15, 8, 'com'); district(S, 20, 46, 15, 8, 'ind'); park(S, 51, 17, 52, 18); },
    (S) => { line(S, 'metro', [[23, 25], [33, 33], [43, 25], [53, 33]]); line(S, 'bus', [[20, 38], [35, 38], [35, 46], [20, 46]]); },
    (S) => { district(S, 55, 22, 8, 24, 'res'); district(S, 5, 22, 14, 16, 'res'); park(S, 10, 27, 11, 28); civic(S, 12, 33); },
    (S) => { line(S, 'mono', [[6, 24], [18, 30], [32, 22], [48, 16], [58, 26]]); district(S, 5, 38, 14, 8, 'com'); },
    (S) => { line(S, 'metro', [[9, 41], [26, 35], [38, 43], [57, 41]]); district(S, 20, 54, 20, 6, 'com'); park(S, 30, 57, 31, 58); },
    (S) => { line(S, 'metro', [[23, 49], [28, 33], [37, 17], [48, 9]]); district(S, 40, 54, 15, 6, 'ind'); civic(S, 43, 57); },
    (S) => { district(S, 40, 6, 15, 8, 'com'); district(S, 20, 6, 20, 8, 'res'); civic(S, 30, 9); park(S, 46, 9, 47, 10); },
    (S) => { district(S, 55, 46, 8, 12, 'ind'); district(S, 5, 46, 14, 12, 'res'); civic(S, 12, 50); park(S, 15, 52, 16, 53); },
    (S) => { line(S, 'mono', [[10, 50], [26, 44], [44, 50], [58, 52]]); line(S, 'bus', [[5, 22], [19, 22], [19, 38], [5, 38]]); },
  ];
}
function solveGridlock(S, maxDays) {
  // relieve the avenue: borrow, add parallel roads, then straight metro lines from the suburbs to downtown
  return runUntil(S, maxDays, 15, [
    (S) => { takeLoan(S, 50000); road(S, 22, 28, 42, 28); road(S, 22, 36, 42, 37); road(S, 22, 22, 42, 22); road(S, 22, 42, 42, 40); },
    (S) => { line(S, 'metro', [[3, 25], [9, 25], [15, 25], [21, 25], [47, 26], [53, 26], [59, 26]]); },
    (S) => { takeLoan(S, 50000); line(S, 'metro', [[3, 39], [9, 39], [15, 39], [21, 39], [47, 38], [53, 38], [59, 38]]); },
    (S) => { takeLoan(S, 50000); line(S, 'metro', [[9, 19], [9, 25], [9, 32], [9, 39], [9, 45]]); line(S, 'metro', [[53, 20], [53, 26], [53, 32], [53, 38], [53, 46]]); park(S, 49, 32, 49, 32); park(S, 57, 32, 57, 32); civic(S, 50, 30); },
    (S) => { line(S, 'bus', [[2, 22], [22, 22], [22, 42], [2, 42]]); park(S, 13, 33, 13, 33); civic(S, 12, 32); },
    // mixed use in between: homes near the jobs, shops near the homes, so trips get shorter
    (S) => { for (let x = 26; x <= 38; x += 4) road(S, x, 22, x, 42); zone(S, Z_RES, 27, 23, 41, 27); zone(S, Z_COM, 23, 29, 41, 35); zone(S, Z_RES, 27, 37, 41, 41); park(S, 32, 32, 33, 33); },
    (S) => { for (const y of [24, 30, 34, 40]) road(S, 22, y, 42, y); takeLoan(S, 25000); },
  ]);
}
function solveRiver(S, maxDays) {
  let wx = 0; for (let x = 0; x < N; x++) if (S.terrain[idx(x, 30)] === WATER) { wx = x; break; }
  let ex = wx; while (ex < N && S.terrain[idx(ex, 30)] === WATER) ex++;
  const W0 = Math.max(2, wx - 18), E1 = Math.min(N - 3, ex + 16);
  return runUntil(S, maxDays, 40, [
    (S) => { takeLoan(S, 50000); road(S, wx - 2, 22, ex + 1, 22); road(S, wx - 2, 38, ex + 1, 38); park(S, wx - 8, 25, wx - 8, 25); },
    (S) => { line(S, 'rail', [[W0 + 3, 25], [wx - 9, 33], [wx - 3, 25], [ex + 3, 27], [ex + 9, 33], [E1 - 2, 27]]); },
    (S) => { takeLoan(S, 25000); line(S, 'rail', [[W0 + 3, 41], [wx - 9, 37], [wx - 3, 41], [ex + 3, 38], [ex + 9, 41], [E1 - 2, 35]]); },
    (S) => { district(S, W0, 43, 16, 8, 'com'); district(S, W0, 13, 16, 8, 'res'); civic(S, wx - 10, 29); park(S, wx - 12, 46, wx - 12, 46); },
    (S) => { district(S, ex + 1, 42, 15, 8, 'res'); district(S, ex + 1, 14, 15, 8, 'com'); road(S, wx - 2, 46, ex + 1, 46); road(S, wx - 2, 18, ex + 1, 18); civic(S, ex + 8, 30); },
    (S) => { line(S, 'rail', [[wx - 9, 33], [wx - 9, 37]]); line(S, 'rail', [[ex + 9, 33], [ex + 9, 41]]); line(S, 'bus', [[W0, 22], [wx - 2, 22], [wx - 2, 42], [W0, 42]]); park(S, wx - 14, 17, wx - 14, 17); },
    (S) => { line(S, 'metro', [[W0 + 3, 15], [wx - 8, 22], [wx - 3, 15], [ex + 3, 20], [ex + 9, 15], [E1 - 2, 21]]); },
    (S) => { line(S, 'metro', [[W0 + 3, 49], [wx - 8, 45], [wx - 3, 49], [ex + 3, 45], [ex + 9, 49], [E1 - 2, 44]]); district(S, W0, 22, 6, 20, 'ind'); },
    (S) => { district(S, W0, 51, 16, 6, 'ind'); district(S, ex + 1, 51, 15, 6, 'res'); district(S, W0, 5, 16, 8, 'ind'); district(S, ex + 1, 6, 15, 8, 'res'); },
    (S) => { line(S, 'metro', [[W0 + 3, 5], [W0 + 3, 15], [W0 + 3, 25], [W0 + 3, 41], [W0 + 3, 49], [W0 + 3, 55]]); line(S, 'metro', [[E1 - 2, 8], [E1 - 2, 21], [E1 - 2, 27], [E1 - 2, 35], [E1 - 2, 44], [E1 - 2, 54]]); },
  ]);
}
