// Wildfire Command test bot (through the game's ?debug hook, headless WebGL):
//  1. the fire model is deterministic for a mission seed (same after a reload,
//     different for another seed);
//  2. doing nothing loses every campaign mission;
//  3. a scripted commander, using only player commands (dispatch, the order
//     bar, firebreak lines, the air tanker), wins every campaign mission and
//     a run of seeded Fire Season days;
//  4. units obey orders: a move order arrives, an engine sprays until its
//     tank is empty, refills at a hydrant or lake and goes back to work,
//     a dozer cuts the line it was given;
//  5. firebreaks stop spread and rain slows it, on an open test field;
//  6. no NaN anywhere; flame, particle and unit-model counts stay within
//     their pools during a big rendered fire;
//  7. the real UI flow works (Play, briefing, Start, a dispatch, an order),
//     and campaign stars and unlocks persist across a reload;
//  and no page errors or console errors along the way.
// Usage: node tools/wildfire-command-bot.cjs
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
// The game fetches models.glb, which browsers block from file://, so serve the folder.
const DIR = path.join(__dirname, '../games-src/wildfire-command'), PORT = 4701;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.txt': 'text/plain', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) { res.writeHead(403); res.end(); return; }
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});
const PAGE = `http://127.0.0.1:${PORT}/index.html?debug&q=2`;

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };

(async () => {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const t0 = Date.now();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 320 } });
  const errs = [];
  const open = async () => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push('pageerror: ' + e));
    p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(PAGE);
    await p.waitForFunction(() => window.__wc, null, { timeout: 60000 });
    return p;
  };
  let p = await open();
  await p.evaluate(() => localStorage.clear());

  // 1. determinism
  const det = await p.evaluate(() => { const w = window.__wc; return [0, 6, 12].map((k) => w.headless(w.CAMPAIGN[k], { sec: 240 }).hash); });
  const detOther = await p.evaluate(() => { const w = window.__wc; return [0, 6, 12].map((k) => w.headless({ ...w.CAMPAIGN[k], seed: w.CAMPAIGN[k].seed + 1 }, { sec: 240 }).hash); });
  await p.close(); p = await open();
  const det2 = await p.evaluate(() => { const w = window.__wc; return [0, 6, 12].map((k) => w.headless(w.CAMPAIGN[k], { sec: 240 }).hash); });
  check(JSON.stringify(det) === JSON.stringify(det2), `the fire is deterministic for a seed (4 min of three missions, after a reload: ${det.join(' ')})`);
  check(det.every((h, i) => h !== detOther[i]), 'another seed gives a different fire');

  // 2 + 3. every campaign mission: idle loses, the commander wins
  const camp = await p.evaluate(() => {
    const w = window.__wc;
    return w.CAMPAIGN.map((m) => { const idle = w.headless(m), bot = w.headless(m, { commander: true }); return { id: m.id, idle: idle.result, idleWhy: idle.reason, bot: bot.result, botWhy: bot.reason, stars: bot.stars, t: Math.round(bot.t), burnt: bot.stats.burntPct, saved: bot.stats.saved, houses: bot.stats.houses, ev: bot.stats.evacuated, res: bot.stats.residents, spent: bot.stats.spent, nan: idle.nan || bot.nan }; });
  });
  for (const m of camp) console.log(`     ${m.id.padEnd(17)} idle: ${m.idle} (${m.idleWhy}) | commander: ${m.bot} ${'*'.repeat(m.stars)} in ${Math.floor(m.t / 60)}:${String(m.t % 60).padStart(2, '0')}, burnt ${m.burnt}%, homes ${m.saved}/${m.houses}, residents ${m.ev}/${m.res}, spent $${m.spent}`);
  check(camp.length >= 12, `the campaign has ${camp.length} missions`);
  check(camp.every((m) => m.idle === 'fail'), `doing nothing loses every mission (${camp.filter((m) => m.idle === 'fail').length}/${camp.length})`);
  check(camp.every((m) => m.bot === 'win'), `the scripted commander wins every mission (${camp.filter((m) => m.bot === 'win').length}/${camp.length}, ${camp.reduce((s, m) => s + m.stars, 0)} stars)`);
  check(camp.every((m) => !m.nan), 'no NaN in any campaign run');
  const season = await p.evaluate(() => {
    const w = window.__wc;
    const days = []; for (const seed of [7, 91, 2024]) for (const day of [1, 3, 5, 8, 11, 14]) days.push([seed, day]);
    return days.map(([seed, day]) => { const m = w.seasonMission(seed, day), idle = w.headless(m), bot = w.headless(m, { commander: true }); return { id: m.id, name: m.name, size: m.map.size, idle: idle.result, bot: bot.result, stars: bot.stars, t: Math.round(bot.t), nan: idle.nan || bot.nan, same: w.seasonMission(seed, day).map.size === m.map.size && JSON.stringify(w.seasonMission(seed, day)) === JSON.stringify(m) }; });
  });
  for (const m of season) console.log(`     ${m.id.padEnd(17)} ${m.name.padEnd(18)} ${m.size}x${m.size}: idle ${m.idle}, commander ${m.bot} ${'*'.repeat(m.stars)} in ${m.t} s`);
  check(season.every((m) => m.bot === 'win'), `the commander wins seeded Fire Season days (${season.filter((m) => m.bot === 'win').length}/${season.length})`);
  check(season.filter((m) => m.idle === 'fail').length >= season.length * 0.9, `doing nothing loses at least 90% of them (${season.filter((m) => m.idle === 'fail').length}/${season.length}; a few towns are naturally sheltered by lakes and rock)`);
  check(season.every((m) => m.same && !m.nan), 'season scenarios are the same for the same seed and day, without NaN');

  // 4. units obey orders
  const units = await p.evaluate(() => {
    const w = window.__wc, s = w.createSim(w.CAMPAIGN[0]);
    const eng = s.units.find((u) => u.type === 'engine');
    // move
    const tx = s.map.base.pad.x + (s.W / 2 - s.map.base.pad.x) * 0.4, ty = s.map.base.pad.y + (s.H / 2 - s.map.base.pad.y) * 0.4;
    s.order([eng.id], 'move', tx, ty);
    let t = 0; while (eng.job && t < 60) { s.stepOnce(); t += 0.1; }
    const moved = { d: Math.hypot(eng.x - tx, eng.y - ty), t: Math.round(t) };
    // spray until empty, refill, come back
    let sprayed = 0, minW = 100, refilled = false, back = false, kinds = new Set(), orders = 0;
    for (let k = 0; k < 6000; k++) {
      // keep it on the fire: whenever it stands by, send it at the nearest flames again
      if (!eng.job && s.burningList().length) { const i = s.nearestBurning(eng.x, eng.y, 99); s.order([eng.id], 'spray', s.cx(i), s.cy(i)); orders++; }
      s.stepOnce(); if (eng.spraying >= 0) sprayed++;
      minW = Math.min(minW, eng.water); if (eng.job) kinds.add(eng.job.kind);
      if (minW < 1 && eng.water >= 99.5) refilled = true;
      if (refilled && eng.job && eng.job.kind === 'spray') { back = true; break; }
    }
    // a dozer cuts its line
    const s2 = w.createSim(w.CAMPAIGN[2]); const dz = s2.units.find((u) => u.type === 'dozer');
    const x0 = dz.x - 2, y0 = dz.y - 4;
    const n = s2.line([dz.id], [[x0, y0], [x0 - 8, y0 - 2]]);
    const before = s2.counts2().breaks; let lt = 0;
    while (dz.job && lt < 200) { s2.stepOnce(); lt += 0.1; }
    return { moved, sprayed: Math.round(sprayed / 10), minW, refilled, back, kinds: [...kinds], line: n, breaks: s2.counts2().breaks - before, lineT: Math.round(lt), nan: s.check() || s2.check() };
  });
  check(units.moved.d < 1.2, `a move order arrives (${units.moved.d.toFixed(2)} cells off after ${units.moved.t} s)`);
  check(units.sprayed > 5 && units.minW < 1, `an engine sprays until its tank is empty (${units.sprayed} s of spraying, tank down to ${units.minW.toFixed(1)})`);
  check(units.refilled && units.back, `then refills by itself and goes back to the fire (${units.kinds.join(' → ')})`);
  check(units.line >= 8 && units.breaks >= units.line, `a dozer cuts the ${units.line}-cell line it was given (${units.breaks} cells cleared, blade-wide, in ${units.lineT} s)`);

  // 5. the fire model on an open field: breaks stop it, rain slows it
  const field = await p.evaluate(() => {
    const w = window.__wc;
    // grass only: no brush or trees, so no embers to carry the fire over a line
    const def = (extra) => ({ seed: 99, map: { size: 48, terrain: 'flat', relief: 1, forest: 0, brush: 0, base: 's', noRoads: true, sand: false }, weather: { dir: 90, speed: 6, hum: 28 }, fires: [{ x: 0.12, y: 0.5, n: 6 }], start: [], goals: [{ kind: 'houses', pct: 0 }], limit: 400, ...extra });
    const run = (d, prep, sec = 1e9) => { const s = w.createSim(d); if (prep) prep(s); while (!s.result && s.t < sec) s.stepOnce(); let east = 0, total = 0, down = 0, up = 0; const x0 = Math.floor(s.W * 0.12); for (let i = 0; i < s.N; i++) if (s.fire[i] >= 1) { total++; const x = i % s.W; if (x > 26) east++; if (x > x0) down = Math.max(down, x - x0); else up = Math.max(up, x0 - x); } return { east, total, down, up, t: s.t, nan: s.check() }; };
    const control = run(def());
    const breakLine = (s) => { for (let y = 0; y < s.H; y++) for (const x of [24, 25]) { s.brk[y * s.W + x] = 1; s.heat[y * s.W + x] = 0; } };
    const broken = run(def(), breakLine);
    const thin = run(def(), (s) => { for (let y = 0; y < s.H; y++) s.brk[y * s.W + 24] = 1; });
    const rain = run(def({ events: [{ kind: 'rain', t: 1, dur: 400, amount: 1 }] }));
    const early = run(def(), null, 60), calm = run(def({ weather: { dir: 90, speed: 0.5, hum: 28 } }), null, 60);
    return { control, broken, thin, rain, calm, early };
  });
  console.log(`     open grass field (wind 6 m/s east): burnt ${field.control.total} cells, ${field.control.east} beyond x=26; with a 2-cell break at x=24-25: ${field.broken.total} / ${field.broken.east}; 1-cell hand line: ${field.thin.total} / ${field.thin.east}; with rain: ${field.rain.total}; after 60 s the head is ${field.early.down} cells downwind and ${field.early.up} upwind (calm air: ${field.calm.down} / ${field.calm.up})`);
  check(field.control.east > 100, 'without a break the fire runs across the field');
  check(field.broken.east === 0 && field.thin.east === 0, `a firebreak stops it (${field.broken.east} cells burnt beyond a dozer line, ${field.thin.east} beyond a hand line)`);
  check(field.rain.total < field.control.total * 0.6, `rain cuts the spread (${field.rain.total} vs ${field.control.total} cells)`);
  check(field.early.down > field.early.up * 2 && field.early.down > field.calm.down, `wind drives the fire downwind (${field.early.down} cells downwind vs ${field.early.up} upwind in 60 s; ${field.calm.down} in calm air)`);
  check(!field.control.nan && !field.broken.nan && !field.rain.nan, 'no NaN on the test field');

  // 6. rendered big fire: pools stay bounded
  const render = await p.evaluate(() => {
    const w = window.__wc; w.start('firestorm'); w.commanderOn = true;
    const out = []; for (let k = 0; k < 8; k++) { w.step(15); out.push(w.frames(6)); }
    w.commanderOn = false;
    return { peak: Math.max(...out.map((s) => s.burning)), fx: out.map((s) => s.fx), units: out.map((s) => [s.units.length, s.fx.units3d]), nan: out.map((s) => s.nan).filter(Boolean), info: w.info() };
  });
  const over = render.fx.filter((f) => f.flames > f.flamesMax || f.smoke > f.smokeMax || f.glow > f.glowMax || f.drops > f.dropsMax);
  console.log(`     rendered firestorm: up to ${render.peak} burning cells; max flames ${Math.max(...render.fx.map((f) => f.flames))}/${render.fx[0].flamesMax}, smoke ${Math.max(...render.fx.map((f) => f.smoke))}/${render.fx[0].smokeMax}, sparks ${Math.max(...render.fx.map((f) => f.glow))}/${render.fx[0].glowMax}, water and dust ${Math.max(...render.fx.map((f) => f.drops))}/${render.fx[0].dropsMax}; ${render.info.calls} draw calls, ${render.info.triangles} triangles`);
  check(over.length === 0, 'flame and particle counts stay within their pools');
  check(render.units.every(([a, b]) => a === b), 'one 3D model per unit on the map');
  check(render.nan.length === 0, 'no NaN during the rendered fire');

  // 7. the real UI: Play → briefing → Start, dispatch, an order; stars persist
  await p.close(); p = await open();
  await p.evaluate(() => localStorage.clear());
  await p.close(); p = await open();
  await p.click('#play');
  const briefShown = await p.isVisible('#brief');
  await p.click('#briefGo');
  const hudShown = await p.isVisible('#hud');
  const ui = await p.evaluate(() => { const w = window.__wc; return { state: w.state, units: w.sim.units.length, money: w.sim.money }; });
  await p.click('.card[data-type=engine] .add');
  const afterDispatch = await p.evaluate(() => ({ pending: window.__wc.sim.pending.length, money: window.__wc.sim.money }));
  await p.click('.card[data-type=engine] .pick');
  const selected = await p.evaluate(() => window.__wc.sim.units.filter((u) => u.sel).length);
  const ordersShown = await p.isVisible('#orders');
  // order the engines onto the fire by tapping the order point through the API used by pointer input
  const ordered = await p.evaluate(() => { const w = window.__wc, s = w.sim, B = s.burningList(); w.orderAt(s.cx(B[0]), s.cy(B[0])); return s.units.filter((u) => u.job && u.job.kind === 'spray').length; });
  check(briefShown && hudShown && ui.state === 'play', 'Play opens the briefing and Start begins the mission');
  check(afterDispatch.pending === 1 && afterDispatch.money === ui.money - 900, `the dispatch button calls an engine ($${ui.money} → $${afterDispatch.money})`);
  check(selected === ui.units && ordersShown && ordered === ui.units, `the tray selects the engines (${selected}) and an order on the fire sets them spraying (${ordered})`);
  const done = await p.evaluate(() => { const w = window.__wc; w.commanderOn = true; let s; for (let k = 0; k < 120; k++) { s = w.step(5); if (s.result) break; } w.commanderOn = false; w.frames(80, 1 / 30); return { result: s.result, stars: s.stars, state: w.state }; });
  const overShown = await p.isVisible('#over');
  check(done.result === 'win' && overShown, `the first mission can be won through the UI (${done.result}, ${done.stars} stars, after-action shown: ${overShown})`);
  await p.close(); p = await open();
  const saved = await p.evaluate(() => ({ stars: window.__wc.save.stars, unlocked: window.__wc.unlockedCount(), sub: document.querySelector('#titleSub').textContent }));
  check(saved.stars['first-call'] >= 1 && saved.unlocked >= 2, `stars and the next mission are saved across a reload (${JSON.stringify(saved.stars)}, ${saved.unlocked} unlocked: "${saved.sub}")`);
  await p.click('#missionsBtn');
  const grid = await p.evaluate(() => [...document.querySelectorAll('#mgrid .mcard')].map((b) => b.disabled));
  check(grid.length === 14 && grid[1] === false && grid[2] === true, `the mission list unlocks one at a time (${grid.filter((d) => !d).length} of ${grid.length} open, Fire Season included)`);

  // frame rate in this software-rendered browser, for reference
  const fps = await p.evaluate(async () => { const w = window.__wc; w.toTitle(); w.resume(); await new Promise((r) => setTimeout(r, 400)); w.fps(); await new Promise((r) => setTimeout(r, 3000)); return w.fps(); });
  console.log(`     headless software-GL frame rate at 480×320, lowest quality, title demo fire: ${fps.toFixed(1)} fps`);

  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close(); server.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; server.close(); process.exit(1); });
