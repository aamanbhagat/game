// Skyline Transit test bot (through the game's ?debug hook, headless WebGL):
//  1. the simulation is deterministic for a seed (and differs between seeds);
//  2. a scripted builder grows a Sandbox city to 15,000 people without going broke;
//  3. congestion appears when roads are overloaded, and adding a rail line pulls
//     commuters off the road: route and mode choice react, the roads clear and the
//     average commute drops (growth frozen, so nothing else changes);
//  4. every scenario can be completed by a scripted plan;
//  5. save and load round-trip, through the game's storage slots too, and a
//     loaded city carries on exactly as the original;
//  6. instance counts stay bounded in a big city, and twenty simulated years
//     produce no NaN;
//  7. real pointer and keyboard play: drag a road, undo it, zone, open a bus
//     line, switch views, pause; a slow device steps quality down at once;
//  and no page errors or console errors along the way.
// Usage: node tools/skyline-transit-bot.cjs
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
// The game fetches models.glb, which browsers block from file://, so serve the folder.
const DIR = path.join(__dirname, '../games-src/skyline-transit'), PORT = 4700;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.txt': 'text/plain', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) { res.writeHead(403); res.end(); return; }
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const PAGE = BASE + '?debug&q=3';

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };
const fmt = (n) => Math.round(n).toLocaleString('en');

(async () => {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const t0 = Date.now();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 640, height: 400 } });
  const errs = [];
  const open = async (u = PAGE) => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push('pageerror: ' + e));
    p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(u);
    await p.waitForFunction(() => window.__st, null, { timeout: 60000 });
    return p;
  };
  let p = await open();

  // 1. determinism
  const det = await p.evaluate(() => {
    const { sim, growCity } = window.__st;
    const run = (seed) => { const S = sim.createState(seed, 'sandbox'); growCity(S, 540); return { h: sim.hashState(S), pop: S.stats.pop }; };
    return { a: run(7), b: run(7), c: run(8) };
  });
  check(det.a.h === det.b.h && det.a.pop === det.b.pop, `the simulation is deterministic for a seed (two runs of 540 days: ${det.a.h}, ${fmt(det.a.pop)} people)`);
  check(det.c.h !== det.a.h, 'a different seed gives a different city');

  // 2. a scripted builder grows a city without going broke
  const grow = await p.evaluate(() => {
    const { sim, growCity } = window.__st;
    const S = sim.createState(5, 'sandbox'); let minMoney = Infinity, day15 = -1;
    const log = growCity(S, 360 * 6, { onDay(S) { minMoney = Math.min(minMoney, S.money); if (day15 < 0 && S.stats.pop >= 15000) day15 = S.day; } });
    return { pop: S.stats.pop, day15, minMoney, loan: S.loan, steps: log.length, commute: S.stats.commute, lines: S.lines.length, milestones: S.milestone, lost: S.lost };
  });
  check(grow.day15 > 0 && grow.minMoney > 0 && grow.loan === 0, `a scripted builder grows a Sandbox city to 15,000 people by day ${grow.day15} (final ${fmt(grow.pop)}, ${grow.lines} transit lines, ${grow.steps} build steps) without debt (lowest balance $${fmt(grow.minMoney)})`);

  // 3. congestion and its relief by rail
  const cong = await p.evaluate(() => {
    const { sim, helpers } = window.__st; const { road, zone, park, line } = helpers;
    const S = sim.createState(11, 'sandbox');
    for (const u of ['rail', 'metro', 'mono', 'civic']) S.unlocked.add(u);
    S.money = 1e6; for (let i = 0; i < sim.NN; i++) if (S.terrain[i] === sim.WATER) S.terrain[i] = sim.GRASS;
    // homes west, jobs east, two roads between them
    for (let y = 20; y <= 44; y += 4) road(S, 4, y, 20, y); for (let x = 4; x <= 20; x += 4) road(S, x, 20, x, 44);
    for (let y = 20; y <= 44; y += 4) road(S, 44, y, 60, y); for (let x = 44; x <= 60; x += 4) road(S, x, 20, x, 44);
    road(S, 20, 28, 44, 28); road(S, 20, 36, 44, 36);
    zone(S, 1, 5, 21, 19, 43); zone(S, 2, 45, 21, 59, 35); zone(S, 3, 45, 37, 59, 43);
    for (const [x, y] of [[8, 24], [16, 40], [52, 28], [56, 40]]) park(S, x, y, x, y);
    for (let d = 0; d < 900; d++) sim.tick(S);
    S.noGrow = true; for (let d = 0; d < 60; d++) sim.tick(S);
    const link = () => S.flow[sim.idx(30, 28) * 2] + S.flow[sim.idx(30, 36) * 2];
    const before = { ...S.stats, link: link() };
    const r = line(S, 'rail', [[6, 22], [14, 26], [6, 34], [14, 41], [30, 33], [46, 41], [54, 34], [46, 26], [54, 22]]);
    for (let d = 0; d < 120; d++) sim.tick(S);
    const after = { ...S.stats, link: link() };
    const riders = Array.from(S.ride[S.lines[0].id]).reduce((a, c) => a + c, 0);
    return { ok: r.ok, why: r.why, before, after, riders };
  });
  console.log(`     before: ${fmt(cong.before.pop)} people, commute ${cong.before.commute.toFixed(1)} min, ${(cong.before.congested * 100).toFixed(1)}% of roads jammed, worst road at ${cong.before.maxVc.toFixed(2)}× capacity, ${fmt(cong.before.link)} cars a day on the two links`);
  console.log(`     after a 9-station rail line: commute ${cong.after.commute.toFixed(1)} min, transit ${(cong.after.transitShare * 100).toFixed(1)}%, worst road ${cong.after.maxVc.toFixed(2)}×, links ${fmt(cong.after.link)} cars, ${fmt(cong.riders)} rail rides a day`);
  check(cong.before.maxVc > 1.5 && cong.before.congested > 0.05, `overloaded roads jam: the links run at ${cong.before.maxVc.toFixed(2)}× capacity`);
  check(cong.ok && cong.after.transitShare > 0.15 && cong.after.link < cong.before.link * 0.85 && cong.after.commute < cong.before.commute * 0.85, `route and mode choice react to a new rail line: ${(cong.after.transitShare * 100).toFixed(0)}% switch to the train, link traffic −${Math.round((1 - cong.after.link / cong.before.link) * 100)}%, commute −${Math.round((1 - cong.after.commute / cong.before.commute) * 100)}%`);

  // 4. scenarios
  const sc = await p.evaluate(() => {
    const { sim, solveScenario } = window.__st, out = {};
    for (const k of ['first', 'twenty', 'gridlock', 'river']) { const S = sim.createState(3, k); const s0 = { pop: S.stats.pop, commute: S.stats.commute }; solveScenario(S, 360 * 8); out[k] = { won: S.won, lost: S.lost, day: S.day, pop: S.stats.pop, commute: S.stats.commute, transit: S.stats.transitShare, jams: S.stats.congested, s0 }; }
    return out;
  });
  for (const [k, r] of Object.entries(sc)) check(r.won && !r.lost, `scenario "${k}" is completed by a scripted plan on day ${r.day}: ${fmt(r.pop)} people, commute ${r.commute.toFixed(1)} min, ${(r.transit * 100).toFixed(0)}% transit, ${(r.jams * 100).toFixed(1)}% jams (started at ${fmt(r.s0.pop)} people${r.s0.commute ? ', ' + r.s0.commute.toFixed(0) + ' min' : ''})`);

  // 5. save and load
  const sl = await p.evaluate(() => {
    const { sim, growCity } = window.__st;
    const S = sim.createState(9, 'sandbox'); growCity(S, 500);
    const str = sim.serialize(S), S2 = sim.deserialize(str);
    const h0 = sim.hashState(S), h1 = sim.hashState(S2), again = sim.serialize(S2) === str;
    for (let d = 0; d < 90; d++) { sim.tick(S); sim.tick(S2); }
    return { h0, h1, again, h2: sim.hashState(S), h3: sim.hashState(S2), size: str.length };
  });
  check(sl.h0 === sl.h1 && sl.again && sl.h2 === sl.h3, `save/load round-trips (${Math.round(sl.size / 1024)} KB) and a loaded city carries on identically for 90 days (${sl.h2})`);
  const slot = await p.evaluate(() => { const st = window.__st; st.newGame('sandbox', 4); st.growCity(st.S, 400); st.sync(); const h = st.sim.hashState(st.S); const saved = st.save('2'); st.newGame('first', 1); const other = st.sim.hashState(st.S); st.load('2'); return { saved, h, other, back: st.sim.hashState(st.S), pop: st.S.stats.pop }; });
  await p.close(); p = await open();
  const slot2 = await p.evaluate(() => { const st = window.__st; const ok = st.load('2'); return { ok, h: ok ? st.sim.hashState(st.S) : '' }; });
  check(slot.saved && slot.back === slot.h && slot.other !== slot.h && slot2.ok && slot2.h === slot.h, `a city saved to a storage slot loads back the same, also after a reload (${fmt(slot.pop)} people)`);

  // 6. bounded instances and no NaN over twenty years
  const big = await p.evaluate(() => {
    const st = window.__st; st.newGame('sandbox', 5); st.growCity(st.S, 1400); st.sync(); st.lookAt(32, 32, 30); const c = st.frame(2);
    const S = st.S; let finite = true;
    for (let y = 0; y < 20 && finite; y++) { for (let d = 0; d < 360; d++) st.sim.tick(S); const s = S.stats; finite = [s.pop, s.commute, s.money, s.congested, s.transitShare, s.maxVc].every(Number.isFinite) && S.flow.every(Number.isFinite) && S.lv.every(Number.isFinite); }
    st.sync(); const c2 = st.frame(2);
    return { c, c2, finite, day: S.day, pop: S.stats.pop, commute: S.stats.commute, info: st.info() };
  });
  console.log(`     big city in view: ${fmt(big.c.buildings)} buildings, ${big.c.cars} cars, ${big.c.buses} buses, ${big.c.trains + big.c.monos} train cars, ${fmt(big.c.trees)} trees; ${big.info.calls} draw calls, ${fmt(big.info.triangles)} triangles`);
  check(big.c.cars <= 400 && big.c.cars > 50 && big.c.buses <= 80 && big.c.trains <= 160 && big.c.buildings <= 4096 && big.c2.cars <= 400, `instance counts stay bounded (cars ${big.c.cars}/${big.c.caps.cars} → ${big.c2.cars}, trains ${big.c.trains}/${big.c.caps.trains})`);
  check(big.finite, `twenty more simulated years with no NaN (day ${big.day}, ${fmt(big.pop)} people, commute ${big.commute.toFixed(1)} min)`);

  // 7. real pointer and keyboard play
  const ui = await p.evaluate(() => {
    const st = window.__st; st.newGame('sandbox', 2); st.lookAt(15.5, 34.5, 7); st.frame(0.3);
    const pt = (x, y) => st.toScreen(st.sim.idx(x, y));
    const a = pt(12, 34), b2 = pt(18, 34), c = pt(18, 30), z0 = pt(13, 35), z1 = pt(16, 36);
    // every point must be on the map itself, not under a panel (the info card grows while drawing a line)
    const free = [a, b2, c, z0, z1].every(([x, y]) => document.elementFromPoint(x, y) === document.querySelector('#cv') && y < innerHeight - 150 && y > 70);
    return { a, b: b2, c, z0, z1, free };
  });
  check(ui.free, 'the test points are on the open map');
  await p.keyboard.press('r');
  await p.mouse.move(ui.a[0], ui.a[1]); await p.mouse.down(); await p.mouse.move(ui.b[0], ui.b[1], { steps: 6 }); await p.mouse.up();
  const afterRoad = await p.evaluate(() => { const st = window.__st; let n = 0; for (let x = 12; x <= 18; x++) n += st.S.road[st.sim.idx(x, 34)]; return { n, undo: st.undoDepth(), tool: st.tool }; });
  await p.keyboard.press('Control+z');
  const afterUndo = await p.evaluate(() => { const st = window.__st; let n = 0; for (let x = 12; x <= 18; x++) n += st.S.road[st.sim.idx(x, 34)]; return n; });
  await p.mouse.move(ui.a[0], ui.a[1]); await p.mouse.down(); await p.mouse.move(ui.b[0], ui.b[1], { steps: 6 }); await p.mouse.up();
  await p.mouse.move(ui.b[0], ui.b[1]); await p.mouse.down(); await p.mouse.move(ui.c[0], ui.c[1], { steps: 6 }); await p.mouse.up();
  await p.keyboard.press('z');
  await p.mouse.move(ui.z0[0], ui.z0[1]); await p.mouse.down(); await p.mouse.move(ui.z1[0], ui.z1[1], { steps: 6 }); await p.mouse.up();
  const zoned = await p.evaluate(() => { const st = window.__st; let n = 0; for (let y = 35; y <= 36; y++) for (let x = 13; x <= 16; x++) n += st.S.zone[st.sim.idx(x, y)] === 1 ? 1 : 0; return n; });
  await p.keyboard.press('b');
  await p.mouse.click(ui.a[0], ui.a[1]); await p.mouse.click(ui.c[0], ui.c[1]); await p.keyboard.press('Enter');
  const lines = await p.evaluate(() => window.__st.S.lines.map((L) => L.mode + ':' + L.stops.length));
  await p.keyboard.press('Escape'); await p.keyboard.press('1');
  const ov = await p.evaluate(() => window.__st.overlay);
  const sp0 = await p.evaluate(() => { window.__st.setSpeed(1); return window.__st.speed; });
  await p.keyboard.press('Space');
  const sp = await p.evaluate(() => window.__st.speed);
  check(afterRoad.n === 7 && afterRoad.tool === 'road', `dragging with the road tool builds a road (${afterRoad.n} tiles)`);
  check(afterUndo === 0, 'Ctrl+Z undoes it');
  check(zoned === 8, `dragging with the homes tool zones a rectangle (${zoned} tiles)`);
  check(lines.length === 1 && lines[0] === 'bus:2', `clicking two road tiles with the bus tool and pressing Enter opens a bus line (${lines.join(', ')})`);
  check(ov === 'traffic' && sp0 === 1 && sp === 0, `key 1 shows the traffic view and Space pauses (view ${ov}, speed ${sp0} → ${sp})`);
  const perf = await p.evaluate(async () => { const st = window.__st; st.resume(); await new Promise((r) => setTimeout(r, 400)); st.fps(); await new Promise((r) => setTimeout(r, 2500)); return { fps: st.fps(), info: st.info() }; });
  console.log(`     headless software-GL frame rate at 640×400, lowest quality: ${perf.fps.toFixed(1)} fps (${perf.info.calls} draw calls)`);

  const slow = await open(BASE + '?debug');
  const q = await slow.evaluate(async () => {
    const st = window.__st, q0 = st.quality;
    const busy = () => { const t = performance.now(); while (performance.now() - t < 130) { /* stall */ } requestAnimationFrame(busy); };
    requestAnimationFrame(busy);
    await new Promise((r) => setTimeout(r, 2500));
    return { q0, q1: st.quality };
  });
  await slow.close();
  check(q.q1 > q.q0, `several frames over 100 ms drop the quality straight away (level ${q.q0} → ${q.q1})`);

  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close(); server.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; server.close(); process.exit(1); });
