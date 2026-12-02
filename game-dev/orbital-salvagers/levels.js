// 24 hand-made salvage puzzles in four sectors, and the seeded Salvage Run generator.
// Units are metres; the ship's bay sits at the origin and opens toward +x unless noted.
// cargo: [x, y, type, vx, vy]   walls: [x1, y1, x2, y2, radius]   rocks: [x, y, r]
// arms: [x, y, length, count, spin rad/s, phase]   debris: [x, y, radius, count, seed, speed]
// wires: [x1, y1, x2, y2, live s, off s, phase]   jets: [x, y, angle°, length, strength, period, duty]
// flare: { sun°, first, every, warn, dur }   shelter: points in shadow   sol: the scripted solution
import { rng, hash4, TAU, clamp } from './util.js';

export const SECTORS = ['Low Orbit Yard', 'Debris Belt', 'Live Wires', 'Solar Weather'];
const B0 = [0, 0, 0], P0 = [6, 0];
export const LEVELS = [
  // ---- Low Orbit Yard: thrust, tether, tow
  { name: 'First Catch', hint: 'Fly to the crate, tether it and tow it into the bay. You keep drifting until you thrust the other way.', cargo: [[17, 3]], sol: [{ get: 0 }] },
  { name: 'Two Ways', hint: 'Deliver both crates. Brake (X) before you arrive, not after.', cargo: [[15, 9], [14, -9]], sol: [{ get: 0 }, { get: 1 }] },
  { name: 'Heavy Lift', hint: 'Heavy cargo keeps swinging. Start slowing down early.', cargo: [[20, 4, 'tank']], sol: [{ get: 0 }] },
  { name: 'Drifter', hint: 'This crate is drifting away. Catch it before it gets out of range.', cargo: [[13, 10, 'crate', 0.7, 0.45], [16, -6]], sol: [{ get: 0 }, { get: 1 }] },
  { name: 'Girder', hint: 'A loose girder blocks the way. Tow around it.', walls: [[12, -5, 12, 7, 0.6]], cargo: [[22, 0], [20, -8]], sol: [{ get: 0, via: [[11, 10], [16, 9]] }, { get: 1, via: [[10, -8]] }] },
  { name: 'Slow Spin', hint: 'A station arm sweeps across the yard. Go round its reach.', arms: [[17, 0, 6, 2, 0.3, 0]], cargo: [[29, 3], [17, 12]], sol: [{ get: 1, via: [[10, 10]] }, { get: 0, via: [[12, -9], [24, -9], [30, -4]], back: [[24, -9], [12, -9]] }] },
  // ---- Debris Belt: crowded space, fragile goods, the second tether
  { name: 'Gravel', hint: 'Drifting debris bounces off everything, you included. Push through gently.', debris: [[14, 0, 5, 16, 3, 0.4]], cargo: [[24, 0], [21, 9]], sol: [{ get: 1, via: [[12, 9]] }, { get: 0, via: [[12, -7], [20, -6]], back: [[20, -6], [12, -7]] }] },
  { name: 'Handle With Care', hint: 'Seed capsules crack if they hit anything faster than a gentle bump.', cargo: [[18, 5, 'capsule'], [19, -6, 'capsule']], debris: [[26, 0, 3, 6, 5, 0.2]], sol: [{ get: 0, tv: 1.6 }, { get: 1, tv: 1.6 }] },
  { name: 'Second Line', tools: ['tether2'], hint: 'You can now hold two tethers. Fire again to tow a second container.', cargo: [[17, 6], [18, -4], [27, 10], [28, -9]], sol: [{ get: [0, 1] }, { get: [2, 3], via: [[22, 0]] }] },
  { name: 'Clockwork', tools: ['tether2'], hint: 'Two arms turn against each other. Time your run between them, or go wide.', arms: [[15, 7, 5, 2, 0.45, 0], [15, -7, 5, 2, -0.45, 1.2]], cargo: [[27, 0, 'tank'], [26, 13]], sol: [{ get: 1, via: [[8, 14], [18, 15]], back: [[18, 15], [8, 14]] }, { get: 0, via: [[8, -14], [22, -14], [27, -6]], back: [[22, -14], [8, -14]] }] },
  { name: 'Needle', tools: ['tether2'], hint: 'A narrow gap in the wreckage. Line up before you go through.', walls: [[16, -13, 16, -2.2, 0.6], [16, 2.2, 16, 13, 0.6]], debris: [[24, 8, 3, 8, 9, 0.2]], cargo: [[25, 2], [24, -5, 'capsule']], sol: [{ get: 0, via: [[11, 0], [21, 0]], back: [[21, 0], [11, 0]], tv: 1.6 }, { get: 1, via: [[11, 0], [21, 0]], back: [[21, 0], [11, 0]], tv: 1.4 }] },
  { name: 'Scatter', tools: ['tether2'], o2: 220, hint: 'Five crates, one tank of air. Tow two at a time where you can.', cargo: [[14, 12], [16, -12], [26, 4], [27, -4], [9, 18]], sol: [{ get: [4, 0] }, { get: 1 }, { get: [2, 3] }] },
  // ---- Live Wires: conduits, decompression jets, the winch
  { name: 'Sparks', tools: ['tether2'], hint: 'Live conduits zap you and burn through tethers. Cross while they are dark.', wires: [[13, -10, 13, 10, 2.5, 8.5, 0]], cargo: [[23, 2], [22, -6]], sol: [{ get: 0 }, { get: 1 }] },
  { name: 'Vent Field', tools: ['tether2'], hint: 'Gas vents push everything. Use them, or fight them.', jets: [[12, -13, 90, 24, 1.6, 0, 1], [20, 13, 270, 24, 1.6, 5, 0.5]], cargo: [[25, 0], [23, 8]], sol: [{ get: 1 }, { get: 0 }] },
  { name: 'Winch', tools: ['tether2', 'reel'], hint: 'The magnetic grapple can reel cargo in (Q) or pay it out (E). Reel a heavy core in close.', cargo: [[23, 0, 'core'], [20, 10, 'crate']], sol: [{ get: 0 }, { get: 1 }] },
  { name: 'Wire Maze', tools: ['tether2', 'reel'], hint: 'Two conduits pulse out of step. Wait for the gap.', wires: [[11, -11, 11, 11, 3, 8.5, 0], [19, -11, 19, 11, 3, 8.5, 4]], cargo: [[27, 0], [26, 7]], sol: [{ get: 0 }, { get: 1 }] },
  { name: 'Jet Stream', tools: ['tether2', 'reel'], hint: 'A steady vent blows toward the ship. Ride it home.', jets: [[34, 1, 180, 24, 1.3, 0, 1]], cargo: [[33, 6], [32, -5], [30, 1, 'tank']], sol: [{ get: [0, 2] }, { get: 1 }] },
  { name: 'Heavy and Fragile', tools: ['tether2', 'reel'], hint: 'A reactor core and a seed capsule. Never tow them together.', wires: [[14, -9, 14, 9, 2, 9, 1]], debris: [[22, -9, 3, 7, 11, 0.2]], cargo: [[24, 2, 'core'], [21, 9, 'capsule']], sol: [{ get: 1, tv: 1.5 }, { get: 0 }] },
  // ---- Solar Weather: flares, push charge, tug drone
  { name: 'Flare Warning', tools: ['tether2', 'reel'], hint: 'When the flare countdown runs out, hide in a shadow (behind a rock or the ship) until it passes.', rocks: [[15, -1, 2.6]], flare: { sun: 0, first: 22, every: 45, warn: 10, dur: 6 }, shelter: [[10.6, -1]], cargo: [[26, 7], [25, -8]], sol: [{ get: 0 }, { get: 1 }] },
  { name: 'Jammed', tools: ['tether2', 'reel', 'push'], hint: 'A crate is wedged in a knot of scrap. A push charge (F) scatters it.', debris: [[21, 0, 2.6, 16, 13, 0.02]], cargo: [[21, 0], [18, 10]], sol: [{ get: 1 }, { push: [16.5, 0] }, { wait: 2 }, { get: 0, range: 7 }] },
  { name: 'Tug', tools: ['tether2', 'reel', 'push', 'drone'], hint: 'The tug drone (T) hauls the container nearest the bay home on its own while you work.', cargo: [[13, 3, 'tank'], [24, 12], [26, -10], [30, 2]], sol: [{ drone: 1 }, { get: [1, 3], via: [[20, 8]] }, { get: 2 }] },
  { name: 'Storm Front', tools: ['tether2', 'reel', 'push', 'drone'], hint: 'Flares and a spinning arm. Know where your shadows are.', rocks: [[14, 9, 2.4], [14, -9, 2.4]], arms: [[24, 0, 5, 3, 0.35, 0]], flare: { sun: 10, first: 30, every: 50, warn: 10, dur: 6 }, shelter: [[10, 8.3], [10, -9.7]], cargo: [[33, 6], [31, -7], [22, 12]], sol: [{ drone: 1 }, { get: 2, via: [[16, 13]] }, { get: 0, via: [[20, 10], [30, 10]], back: [[30, 10], [20, 10]] }, { get: 1, via: [[20, -10], [30, -11]], back: [[30, -11], [20, -10]] }] },
  { name: 'Graveyard', tools: ['tether2', 'reel', 'push', 'drone'], o2: 260, hint: 'Old wrecks, live wires and drifting scrap.', walls: [[21, 9.5, 28, 14, 0.7], [21, -9.5, 28, -14, 0.7]], wires: [[12, -12, 12, 12, 2.5, 9, 2]], debris: [[31, 0, 3.5, 12, 17, 0.25]], rocks: [[36, 11, 2.2]], flare: { sun: 180, first: 70, every: 60, warn: 10, dur: 6 }, shelter: [[3.2, 5.4], [3.2, -5.4]], cargo: [[24, 1], [33, 5, 'tank'], [32, -6, 'capsule'], [20, 15]], sol: [{ get: 3, via: [[14, 15]] }, { get: 0 }, { get: 1, via: [[25, 3]], back: [[25, 3]] }, { get: 2, via: [[25, -3]], back: [[25, -3]], tv: 1.4 }] },
  { name: 'Last Haul', tools: ['tether2', 'reel', 'push', 'drone'], o2: 320, hint: 'Everything at once. The ship leaves when your air runs out.', arms: [[20, 14, 5, 2, 0.4, 0]], wires: [[11, -16, 11, -2, 2.5, 9, 0]], jets: [[25, -21, 90, 12, 1.3, 6, 0.5]], debris: [[27, 13, 3, 10, 21, 0.2]], rocks: [[16, -4, 2.2]], flare: { sun: 0, first: 60, every: 60, warn: 10, dur: 6 }, shelter: [[12, -4], [-17, 0]], cargo: [[34, 4, 'core'], [32, -10], [28, 22], [8, 16, 'capsule'], [36, -3]], sol: [{ drone: 1 }, { get: 1 }, { get: [0, 4], via: [[24, 4]], back: [[24, 4]] }, { get: 2, via: [[10, 22]], back: [[10, 22]] }, { get: 3, tv: 1.4 }] },
];
for (const [i, L] of LEVELS.entries()) {
  L.id = i; L.sector = Math.floor(i / 6); L.bay = L.bay || B0; L.player = L.player || P0; L.seed = 100 + i;
  L.o2 = L.o2 || 180; L.fuel = L.fuel || 120;
}
// Par time (s) and fuel for the stars: the scripted solutions' results plus 30% (see tools/orbital-salvagers-bot.cjs).
// Each level's air and fuel are set comfortably above what its par needs.
const PARS = [[20, 25], [45, 65], [25, 30], [40, 60], [60, 115], [55, 110], [55, 95], [45, 50], [65, 105], [100, 220], [60, 55], [75, 115], [50, 80], [45, 70], [45, 80], [65, 90], [50, 70], [55, 85], [60, 95], [50, 70], [60, 80], [145, 250], [145, 170], [115, 165]];
LEVELS.forEach((L, i) => { const [time, fuel] = PARS[i]; L.par = { time, fuel }; L.fuel = Math.max(L.fuel, Math.round(fuel * 1.5)); L.o2 = Math.max(L.o2, Math.round(time * 2.4)); });

/** Salvage Run: an endless chain of seeded layouts that get busier. Solvable by construction:
 *  every cargo has a clear corridor to the bay; hazards are kept away from the corridors, or
 *  (conduits) cross them with long dark gaps; flares come with a rock shelter. */
export function genRound(seed, round) {
  const r = rng(hash4(seed, round, 4242)), n = clamp(2 + Math.floor(round / 2), 2, 6);
  const L = { name: `Salvage Run · ${round + 1}`, bay: B0, player: P0, seed: hash4(seed, round), cargo: [], debris: [], arms: [], wires: [], rocks: [], sol: [], tools: ['tether2', 'reel', 'push'], hint: 'Bring in as much as you can. Each round is a new field.' };
  const lines = [];
  for (let i = 0, tries = 0; i < n && tries < 200; tries++) {
    const a = r.range(-1.15, 1.15), d = 12 + r() * (10 + Math.min(round, 8) * 1.6), x = 3 + Math.cos(a) * d, y = Math.sin(a) * d;
    if (L.cargo.some((c) => Math.hypot(c[0] - x, c[1] - y) < 5)) continue;
    const type = round >= 2 && r() < 0.25 ? 'tank' : round >= 4 && round % 2 === 0 && r() < 0.25 ? 'capsule' : 'crate';
    L.cargo.push([x, y, type]); lines.push([8, 0, x, y]); i++;
  }
  const clear = (x, y, pad) => lines.every(([ax, ay, bx, by]) => { const ex = bx - ax, ey = by - ay, t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1); return Math.hypot(x - ax - ex * t, y - ay - ey * t) > pad; }) && L.cargo.every((c) => Math.hypot(c[0] - x, c[1] - y) > pad) && Math.hypot(x, y) > 12 + pad;
  const spot = (pad) => { for (let k = 0; k < 120; k++) { const a = r.range(-1.3, 1.3), d = 10 + r() * 30, x = Math.cos(a) * d, y = Math.sin(a) * d; if (clear(x, y, pad)) return [x, y]; } return null; };
  for (let i = 0; i < Math.min(3, round); i++) { const p = spot(6); if (p) L.debris.push([p[0], p[1], 2.5, 7 + round, hash4(seed, round, i), 0.15]); }
  if (round >= 2) for (let i = 0; i < Math.min(2, round - 1); i++) { const p = spot(8.5); if (p) L.arms.push([p[0], p[1], 4.5, 2, (r() < 0.5 ? -1 : 1) * (0.25 + r() * 0.2), r() * TAU]); }
  if (round >= 3 && round % 2 === 1) { const x = 10 + r() * 4; L.wires.push([x, -25, x, 25, 2, 9, r() * 9]); }
  if (round >= 4) { L.flare = { sun: 180, first: 35, every: 55, warn: 10, dur: 6 }; L.shelter = [[3.4, 5.6], [3.4, -5.6]]; const p = spot(5); if (p) { L.rocks.push([p[0], p[1], 2.4]); L.shelter.push([p[0] + 4.2, p[1]]); } }
  let dist = 0; L.cargo.forEach((c, i) => { L.sol.push(c[2] === 'capsule' ? { get: i, tv: 1.4 } : { get: i }); dist += Math.hypot(c[0], c[1]) * 2; });
  L.quota = Math.ceil(L.cargo.length * 0.6);
  L.o2 = Math.round(70 + dist / 1.2 + n * 16 + (L.flare ? 30 : 0) + (L.wires.length ? 30 : 0)); L.fuel = Math.round(50 + dist * 0.75 + n * 16 + (L.arms.length ? 25 : 0));
  L.par = { time: Math.round(L.o2 * 0.7), fuel: Math.round(L.fuel * 0.75) };
  return L;
}
