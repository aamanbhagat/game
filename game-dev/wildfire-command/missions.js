// The campaign (hand-tuned missions with a rising difficulty curve) and the
// endless, seeded Fire Season scenarios. Positions are fractions of the map.
// Wind directions are compass bearings the wind blows TOWARD (90 = east).
import { rng } from './util.js';

export const CAMPAIGN = [
  {
    id: 'first-call', preburn: 30, name: 'First Call', seed: 1101, region: 'Larkfield Meadows',
    brief: 'A grass fire has started west of Larkfield hamlet and a light breeze is pushing it east. Two engines are on standby at the station.',
    tip: 'Select an engine (click it, or tap its card), then right-click or tap the flames to spray. Engines refill at red hydrants and at the lake.',
    map: { size: 52, terrain: 'flat', relief: 2, lakes: [[0.3, 0.82, 0.07]], town: { x: 0.72, y: 0.42, r: 5, houses: 8, residents: 0 }, forest: 0.12, brush: 0.12, base: 'e', baseAt: 0.62, deadEnd: true },
    weather: { dir: 90, speed: 3.5, hum: 38 }, fires: [{ x: 0.3, y: 0.42, n: 4 }],
    start: ['engine', 'engine'], roster: { engine: 1 }, budget: 1500, limit: 600,
    goals: [{ kind: 'houses', pct: 100 }], bonus: [{ kind: 'area', pct: 10 }, { kind: 'spend', max: 0 }],
  },
  {
    id: 'hand-line', preburn: 25, name: 'Hand Line', seed: 2207, region: 'Copper Brook Farm',
    brief: 'Brush is burning on the slope above Copper Brook Farm. Hand crews can scrape a firebreak that grass and brush fires cannot cross.',
    tip: 'Select a hand crew and press Cut line (or L), then drag a line across the fire\'s path. Anchor it on a road or water so the fire cannot run round the end.',
    map: { size: 56, terrain: 'slope', relief: 3, axis: 90, axisAt: 0.45, lakes: [[0.85, 0.18, 0.08]], farms: [[0.62, 0.7, 7, 5]], forest: 0.16, brush: 0.34, base: 's', baseAt: 0.3, exit: 'n', exitAt: 0.35 },
    weather: { dir: 150, speed: 4.5, hum: 32 }, fires: [{ x: 0.42, y: 0.22, n: 5 }],
    start: ['crew', 'crew', 'engine'], roster: { crew: 2, engine: 1 }, budget: 2000, limit: 720,
    goals: [{ kind: 'houses', pct: 100 }], bonus: [{ kind: 'area', pct: 16 }, { kind: 'spend', max: 500 }],
  },
  {
    id: 'big-blade', preburn: 60, name: 'Big Blade', seed: 3313, region: 'Pinegate Hill',
    brief: 'A forest fire is creeping toward the village of Pinegate. Forest fires burn hot and long. A bulldozer cuts a wide break fast, even through trees.',
    tip: 'Dozers clear a two-cell-wide line, which even a hot forest fire struggles to jump. Use crews to beat out small grass flames.',
    map: { size: 60, terrain: 'hills', relief: 4, lakes: [[0.15, 0.2, 0.08]], town: { x: 0.68, y: 0.64, r: 6, houses: 12, residents: 0 }, forest: 0.5, brush: 0.15, base: 'e', baseAt: 0.8, deadEnd: true },
    weather: { dir: 135, speed: 5, hum: 30 }, fires: [{ x: 0.3, y: 0.3, n: 5 }],
    start: ['dozer', 'crew', 'engine'], roster: { dozer: 1, engine: 2, crew: 1 }, budget: 3500, limit: 900,
    goals: [{ kind: 'houses', pct: 90 }], bonus: [{ kind: 'houses', pct: 100 }, { kind: 'spend', max: 1500 }],
  },
  {
    id: 'bucket-run', preburn: 60, name: 'Bucket Run', seed: 4421, region: 'Mirror Lake',
    brief: 'Lightning has lit the forest on the far side of Mirror Lake, where trucks struggle to reach. A water helicopter can scoop from the lake and drop on the flames.',
    tip: 'Select the helicopter and right-click or tap the fire to start bucket drops. It refills from the nearest lake by itself.',
    map: { size: 60, terrain: 'hills', relief: 5, lakes: [[0.42, 0.55, 0.14]], town: { x: 0.78, y: 0.78, r: 5, houses: 9, residents: 0 }, cabins: [[0.6, 0.16, 2], [0.72, 0.34, 2]], forest: 0.52, brush: 0.18, base: 'e', baseAt: 0.8, deadEnd: true },
    weather: { dir: 100, speed: 5, hum: 34 }, fires: [{ x: 0.14, y: 0.3, n: 4 }],
    start: ['heli', 'engine'], roster: { heli: 1, crew: 2, engine: 1 }, budget: 4500, limit: 900,
    goals: [{ kind: 'houses', pct: 90 }], bonus: [{ kind: 'area', pct: 14 }, { kind: 'spend', max: 2500 }],
  },
  {
    id: 'everyone-out', preburn: 30, name: 'Everyone Out', seed: 5531, region: 'Hollin Cross',
    brief: 'A fast grass fire is running at Hollin Cross and people are still at home. Get every resident out by bus and police car while the engines hold the edge.',
    tip: 'Houses with people inside show a figure. Select a bus or police car and tap the house. They drive everyone back to the station by themselves.',
    map: { size: 64, terrain: 'flat', relief: 2.5, lakes: [[0.85, 0.85, 0.07]], town: { x: 0.58, y: 0.5, r: 8, houses: 18, residents: 0.65 }, farms: [[0.22, 0.75, 6, 4]], forest: 0.14, brush: 0.18, base: 's', baseAt: 0.7 },
    weather: { dir: 80, speed: 6, hum: 28 }, fires: [{ x: 0.12, y: 0.38, n: 5 }],
    start: ['bus', 'police', 'engine', 'engine'], roster: { bus: 1, police: 2, engine: 1, dozer: 1 }, budget: 3500, limit: 900,
    goals: [{ kind: 'evac' }, { kind: 'houses', pct: 60 }], bonus: [{ kind: 'houses', pct: 90 }, { kind: 'spend', max: 1500 }],
  },
  {
    id: 'red-line', preburn: 15, name: 'Red Line', seed: 6637, region: 'Saltbush Flats',
    brief: 'Wind is driving a brush fire across Saltbush Flats toward two farms. An air tanker can lay a long line of retardant that slows the fire to a crawl.',
    tip: 'Press the Air tanker card, then drag across the map ahead of the fire to set the drop line. Back the line up with crews and engines before the retardant wears off.',
    map: { size: 68, terrain: 'hills', relief: 3, farms: [[0.8, 0.32, 6, 4], [0.84, 0.7, 5, 4]], lakes: [[0.5, 0.88, 0.07]], forest: 0.1, brush: 0.45, base: 's', baseAt: 0.55, exit: 'e' },
    weather: { dir: 95, speed: 7, hum: 26 }, fires: [{ x: 0.08, y: 0.5, n: 5 }],
    start: ['engine', 'crew', 'crew'], roster: { tanker: 3, engine: 2, dozer: 1, crew: 1 }, budget: 7000, limit: 900,
    goals: [{ kind: 'houses', pct: 75 }], bonus: [{ kind: 'houses', pct: 100 }, { kind: 'area', pct: 25 }],
  },
  {
    id: 'turning-wind', preburn: 35, name: 'Turning Wind', seed: 7741, region: 'Alder Gap',
    brief: 'The fire above Alder Gap is running north-east, away from town. The forecast says that will not last: the wind will swing round and drive it south, straight at the houses.',
    tip: 'Watch the wind dial and the radio. Build your defences on the side the fire will turn toward before the shift arrives.',
    map: { size: 72, terrain: 'valley', relief: 4, axis: 90, river: { from: 'n', to: 's', w: 1.2, wiggle: 0.6, a: 0.3, b: 0.25 }, town: { x: 0.66, y: 0.66, r: 7, houses: 16, residents: 0.4 }, forest: 0.42, brush: 0.2, base: 'e', baseAt: 0.85, deadEnd: true },
    weather: { dir: 60, speed: 4, hum: 30 }, fires: [{ x: 0.56, y: 0.3, n: 8 }],
    events: [{ kind: 'wind', t: 75, warn: 55, dir: 180, speed: 8 }],
    start: ['engine', 'engine', 'dozer', 'bus'], roster: { engine: 1, crew: 2, dozer: 1, heli: 1, police: 1 }, budget: 6000, limit: 960,
    goals: [{ kind: 'houses', pct: 80 }, { kind: 'evac' }], bonus: [{ kind: 'houses', pct: 100 }, { kind: 'spend', max: 3500 }],
  },
  {
    id: 'dry-lightning', preburn: 30, name: 'Dry Lightning', seed: 8849, region: 'Tamarack Basin',
    brief: 'A dry thunderstorm is rolling over Tamarack Basin. Lightning will start new fires one after another, and the air is getting drier.',
    tip: 'Hit new starts while they are small. A single engine can stop a fresh fire that would take a whole team an hour later.',
    map: { size: 76, terrain: 'hills', relief: 4, lakes: [[0.5, 0.48, 0.09], [0.15, 0.85, 0.06]], town: { x: 0.8, y: 0.25, r: 6, houses: 12, residents: 0 }, farms: [[0.25, 0.3, 6, 4]], cabins: [[0.6, 0.85, 2]], forest: 0.4, brush: 0.2, base: 's', baseAt: 0.55 },
    weather: { dir: 60, speed: 4, hum: 30 }, fires: [{ x: 0.3, y: 0.62, n: 3 }, { x: 0.7, y: 0.6, t: 60, warn: 25 }, { x: 0.45, y: 0.2, t: 140, warn: 25 }, { x: 0.82, y: 0.7, t: 230, warn: 25 }],
    events: [{ kind: 'humid', t: 120, warn: 40, value: 18 }],
    start: ['engine', 'engine', 'heli'], roster: { engine: 2, crew: 2, heli: 1, dozer: 1 }, budget: 7000, limit: 1020,
    goals: [{ kind: 'houses', pct: 90 }], bonus: [{ kind: 'area', pct: 12 }, { kind: 'spend', max: 4000 }],
  },
  {
    id: 'across-the-river', preburn: 60, name: 'Across the River', seed: 9901, region: 'Fordwick',
    brief: 'The fire is on the far bank of the Fordwick river, and the wind is strong enough to throw embers across the water at the town.',
    tip: 'Spot fires start ahead of the main front in strong wind. Keep a unit back on the town side to catch them early, and get people out.',
    map: { size: 76, terrain: 'valley', relief: 3, axis: 0, river: { from: 'w', to: 'e', w: 1.8, wiggle: 0.5 }, town: { x: 0.55, y: 0.78, r: 7, houses: 16, residents: 0.5 }, forest: 0.42, brush: 0.2, base: 's', baseAt: 0.25 },
    weather: { dir: 175, speed: 9, hum: 24 }, fires: [{ x: 0.5, y: 0.14, n: 5 }], embers: 1.5,
    start: ['engine', 'engine', 'bus', 'police'], roster: { engine: 2, crew: 2, heli: 1, bus: 1, police: 1, tanker: 1 }, budget: 7000, limit: 960,
    goals: [{ kind: 'evac' }, { kind: 'houses', pct: 75 }], bonus: [{ kind: 'houses', pct: 95 }, { kind: 'area', pct: 30 }],
  },
  {
    id: 'night-shift', preburn: 60, name: 'Night Shift', seed: 10303, region: 'Owlwood Lodge',
    brief: 'A fire broke out in Owlwood after dark. The old lodge and the cabins around it are in its path. At night the glow shows you where the fire is.',
    tip: 'The lodge is the key target. Ring it with breaks and soaked ground early, then fight the head of the fire.',
    night: true,
    map: { size: 72, terrain: 'hills', relief: 4.5, lakes: [[0.72, 0.32, 0.09]], town: { x: 0.65, y: 0.68, r: 5, houses: 8, residents: 0.3 }, lodge: [0.48, 0.48, 3], cabins: [[0.82, 0.55, 2], [0.4, 0.75, 2]], forest: 0.55, brush: 0.15, base: 'e', baseAt: 0.85 },
    weather: { dir: 120, speed: 5, hum: 36 }, fires: [{ x: 0.2, y: 0.2, n: 5 }],
    start: ['engine', 'engine', 'dozer', 'crew', 'police'], roster: { engine: 1, crew: 2, dozer: 1, heli: 1, bus: 1 }, budget: 6000, limit: 1020,
    goals: [{ kind: 'protect', house: 'lodge', name: 'the lodge' }, { kind: 'evac' }], bonus: [{ kind: 'houses', pct: 90 }, { kind: 'noloss' }],
  },
  {
    id: 'ridgeline', preburn: 50, name: 'Ridgeline', seed: 11411, region: 'High Sorrel',
    brief: 'High Sorrel sits on a ridge with brush slopes below. Fire runs uphill much faster than down, and it is climbing toward the town from the valley.',
    tip: 'Cut breaks on the ridge top, not halfway up the slope: the fire slows as it crests. Helicopters can reach the steep ground.',
    map: { size: 80, terrain: 'ridge', relief: 7, axis: 0, axisAt: 0.4, lakes: [[0.85, 0.85, 0.07]], town: { x: 0.5, y: 0.38, r: 7, houses: 16, residents: 0.35 }, forest: 0.3, brush: 0.4, base: 'w', baseAt: 0.38 },
    weather: { dir: 0, speed: 5, hum: 26 }, fires: [{ x: 0.45, y: 0.82, n: 5 }, { x: 0.65, y: 0.86, n: 3 }],
    start: ['dozer', 'engine', 'engine', 'crew', 'bus'], roster: { dozer: 1, engine: 1, crew: 2, heli: 2, police: 1 }, budget: 8000, limit: 1020,
    goals: [{ kind: 'houses', pct: 80 }, { kind: 'evac' }], bonus: [{ kind: 'houses', pct: 100 }, { kind: 'spend', max: 5000 }],
  },
  {
    id: 'lean-year', preburn: 40, name: 'Lean Year', seed: 12517, region: 'Dunmore Downs',
    brief: 'The budget has been cut to the bone and a big grass fire is heading for Dunmore. Every dollar has to count.',
    tip: 'Hand crews are cheap and grass fires stop dead at a cut line. Use roads and the lake as anchors, and only call in what you need.',
    map: { size: 76, terrain: 'flat', relief: 2.5, lakes: [[0.45, 0.6, 0.08]], town: { x: 0.72, y: 0.55, r: 8, houses: 20, residents: 0 }, farms: [[0.3, 0.25, 7, 5]], forest: 0.14, brush: 0.16, base: 's', baseAt: 0.72 },
    weather: { dir: 100, speed: 6, hum: 28 }, fires: [{ x: 0.12, y: 0.55, n: 5 }],
    start: ['crew', 'engine'], roster: { crew: 4, engine: 2, dozer: 1, heli: 1 }, budget: 2200, limit: 960,
    goals: [{ kind: 'houses', pct: 80 }], bonus: [{ kind: 'houses', pct: 95 }, { kind: 'spend', max: 1200 }],
  },
  {
    id: 'firestorm', preburn: 45, name: 'Firestorm', seed: 13619, region: 'Ashby Valley',
    brief: 'The worst day of the season. A gale is driving a crown fire down Ashby Valley toward two towns, throwing embers far ahead. Rain is forecast, but not for a while.',
    tip: 'You cannot stop the head of this fire until the rain comes. Get people out, protect the towns with wide breaks and retardant, and hold on.',
    map: { size: 88, terrain: 'valley', relief: 4, axis: 0, axisAt: 0.5, river: { from: 'w', to: 'e', w: 1.3, wiggle: 0.8, a2: 0.62, b2: 0.66 }, town: { x: 0.68, y: 0.48, r: 7, houses: 16, residents: 0.5 }, farms: [[0.35, 0.78, 7, 5]], cabins: [[0.82, 0.8, 3]], forest: 0.45, brush: 0.2, base: 's', baseAt: 0.8 },
    weather: { dir: 95, speed: 10, hum: 18 }, fires: [{ x: 0.1, y: 0.42, n: 6 }], embers: 1.4, selfEvac: 26,
    events: [{ kind: 'rain', t: 420, warn: 120, dur: 160, amount: 0.9 }, { kind: 'wind', t: 260, warn: 50, dir: 110, speed: 12 }],
    start: ['engine', 'engine', 'dozer', 'bus', 'police', 'heli'], roster: { engine: 2, crew: 2, dozer: 1, heli: 1, bus: 1, police: 1, tanker: 3 }, budget: 12000, limit: 1080,
    goals: [{ kind: 'evac' }, { kind: 'houses', pct: 70 }], bonus: [{ kind: 'houses', pct: 90 }, { kind: 'noloss' }],
  },
];

const PLACES = ['Bramble', 'Kestrel', 'Willowmere', 'Stonecroft', 'Harrow', 'Fernley', 'Cinder', 'Juniper', 'Marrow', 'Elmstead', 'Gorse', 'Hazel', 'Quarry', 'Rook', 'Thistle', 'Wren', 'Oakhurst', 'Sedge', 'Larch', 'Bracken'];
const SUFFIX = ['Hollow', 'Ridge', 'Valley', 'Heights', 'Downs', 'Creek', 'Flats', 'Park', 'Springs', 'Hills'];

/** A seeded Fire Season day: harder as the days go by. */
export function seasonMission(seed, day = 1) {
  const R = rng(seed * 7919 + day * 104729);
  const d = Math.min(1, (day - 1) / 12);
  const size = 64 + Math.round(R() * 3 + d * 3) * 4;
  const terrain = R.pick(['hills', 'hills', 'valley', 'ridge', 'flat', 'slope']);
  const wdir = Math.round(R() * 8) * 45;
  const wr = ((wdir - 90) * Math.PI) / 180, wx = Math.cos(wr), wy = Math.sin(wr);
  // the fire starts upwind of the town
  const tx = 0.5 + wx * 0.16 + (R() - 0.5) * 0.1, ty = 0.5 + wy * 0.16 + (R() - 0.5) * 0.1;
  const fx = 0.5 - wx * 0.22 + (R() - 0.5) * 0.12, fy = 0.5 - wy * 0.22 + (R() - 0.5) * 0.12;
  // the station sits on the downwind edge, its road running only into town
  const side = Math.abs(wx) > Math.abs(wy) ? (wx > 0 ? 'e' : 'w') : wy > 0 ? 's' : 'n';
  const residents = R() < 0.6 ? 0.3 + R() * 0.4 : 0;
  const lakes = [];
  for (let k = 0; k < 1 + (R() < 0.6 ? 1 : 0); k++) lakes.push([0.15 + R() * 0.7, 0.15 + R() * 0.7, 0.05 + R() * 0.05]);
  const farms = R() < 0.7 ? [[0.2 + R() * 0.6, 0.2 + R() * 0.6, 5 + R.int(0, 2), 4 + R.int(0, 1)]] : [];
  // rivers run with the wind, off to one side, so they never simply wall the town off
  const off = R() < 0.5 ? 0.16 : 0.84;
  const river = terrain === 'valley' && R() < 0.7 ? (Math.abs(wx) > Math.abs(wy) ? { from: 'w', to: 'e', a2: off, b2: off, w: 1.3, wiggle: 0.3 } : { from: 'n', to: 's', a: off, b: off, w: 1.3, wiggle: 0.3 }) : null;
  const fires = [{ x: clamp01(fx), y: clamp01(fy), n: 5 + Math.round(d * 2) }];
  const events = [];
  if (R() < 0.35 + d * 0.3) fires.push({ x: clamp01(0.5 + (R() - 0.5) * 0.7), y: clamp01(0.5 + (R() - 0.5) * 0.7), t: 90 + R.int(0, 150), warn: 25 });
  if (R() < 0.3 + d * 0.3) events.push({ kind: 'wind', t: 150 + R.int(0, 150), warn: 60, dir: (wdir + (R() < 0.5 ? 45 : -45) + 360) % 360, speed: 6 + Math.round(d * 4) });
  if (R() < 0.4) events.push({ kind: 'rain', t: 480 + R.int(0, 200), warn: 90, dur: 90 + R.int(0, 60), amount: 0.7 });
  if (R() < 0.3 + d * 0.2) events.push({ kind: 'humid', t: 80 + R.int(0, 100), warn: 40, value: 16 });
  const budget = Math.round((5000 + d * 5000 + (residents ? 1000 : 0)) / 100) * 100;
  const goals = [{ kind: 'houses', pct: 85 - Math.round(d * 10) }];
  if (residents) goals.push({ kind: 'evac' });
  return {
    id: `season-${seed}-${day}`, season: true, day, name: `${R.pick(PLACES)} ${R.pick(SUFFIX)}`, seed: (seed * 31 + day * 977) >>> 0,
    region: 'Fire Season', preburn: 40 + Math.round(d * 40), brief: `Day ${day} of the fire season. ${residents ? 'People are still at home in the town.' : 'The town has already been warned.'} Wind toward the ${['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(wdir / 45) % 8]} at ${Math.round(5 + d * 4.5)} m/s.`,
    tip: '', night: R() < 0.2,
    map: { size, terrain, relief: 2.5 + R() * 3, axis: R.int(0, 179), river, lakes, farms, town: { x: clamp01(tx), y: clamp01(ty), r: 6 + R.int(0, 2), houses: 12 + R.int(0, 6), residents }, cabins: R() < 0.4 ? [[0.2 + R() * 0.6, 0.2 + R() * 0.6, 2]] : [], forest: 0.25 + R() * 0.25, brush: 0.15 + R() * 0.15, base: side, baseAt: 0.35 + R() * 0.3, deadEnd: true },
    weather: { dir: wdir, speed: 5 + d * 4.5 + R() * 1.5, hum: 32 - d * 12 }, fires, events, embers: 1 + d * 0.4, selfEvac: 16 + Math.round(d * 10),
    start: ['engine', 'engine', ...(residents ? ['bus'] : ['crew'])], roster: { engine: 2, crew: 2, dozer: 1, heli: 1, bus: residents ? 1 : 0, police: residents ? 2 : 0, tanker: d > 0.3 ? 1 : 0 }, budget, limit: 1020,
    goals, bonus: [{ kind: 'houses', pct: 95 }, { kind: 'area', pct: 15 + Math.round(d * 10) }],
  };
}
const clamp01 = (v) => Math.min(0.88, Math.max(0.12, v));
