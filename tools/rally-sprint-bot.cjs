// Rally Sprint test bot (through the game's ?debug hook, headless WebGL):
//  1. stage generation is deterministic per seed (also across reloads), seeds differ,
//     every classic builds as designed, and the Daily Stage is the same for a date;
//  2. a driving bot (pure pursuit along the spline with a speed plan) finishes the
//     classics with every car and many seeded stages in every weather: every
//     generated stage is drivable, in a sane time, with no NaN;
//  3. physics stays stable over long random driving (handbrake, full lock, crashes)
//     on every surface: tarmac, gravel, snow, mud, water, grass and ice;
//  4. a full Time Trial through the real game loop: finish, medal, best time and
//     ghost saved; the run replays exactly from its recorded inputs and the ghost
//     shows on the next run; medals, unlocks and the ghost survive a reload;
//  5. a four-stage Stage Rally adds up, replays play, pausing stops the clock;
//  6. a slow device steps quality down at once;
//  and no page errors or console errors along the way.
// Usage: node tools/rally-sprint-bot.cjs [seededStages=14]
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
// The game fetches models.glb, which browsers block from file://, so serve the folder.
const DIR = path.join(__dirname, '../games-src/rally-sprint'), PORT = 4709;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.txt': 'text/plain', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) { res.writeHead(403); res.end(); return; }
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const PAGE = BASE + '?debug&q=3';
const NSEED = Number(process.argv[2]) || 14;

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };

(async () => {
  const t0 = Date.now();
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 300 } });
  const errs = [];
  const open = async (u = PAGE) => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push('pageerror: ' + e));
    p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(u);
    await p.waitForFunction(() => window.__rs, null, { timeout: 60000 });
    return p;
  };
  let p = await open();
  await p.evaluate(() => window.__rs.resetSave());

  // 1. deterministic generation
  const seeds = [1, 2, 3, 17, 404, 9001];
  const genA = await p.evaluate((seeds) => seeds.map((s) => window.__rs.stage(s)), seeds);
  const classicsA = await p.evaluate(() => window.__rs.CLASSICS.map((c) => window.__rs.stage(c.id)));
  const dailyA = await p.evaluate(() => ({ a: window.__rs.dailySpec('2026-12-02'), b: window.__rs.dailySpec('2026-12-02'), c: window.__rs.dailySpec('2026-12-03'), st: window.__rs.stage('d-2026-12-02') }));
  await p.close(); p = await open();
  const genB = await p.evaluate((seeds) => seeds.map((s) => window.__rs.stage(s)), seeds);
  const dailyB = await p.evaluate(() => window.__rs.stage('d-2026-12-02'));
  check(JSON.stringify(genA) === JSON.stringify(genB), `stage generation is deterministic per seed across reloads (${seeds.length} seeds, ${genA.map((g) => Math.round(g.L) + ' m').join(', ')})`);
  check(new Set(genA.map((g) => g.hash)).size === seeds.length, 'different seeds give different stages');
  check(classicsA.every((c) => c.attempts === 0 && c.clearance >= 0), `every classic builds as designed and never comes close to itself (${classicsA.map((c) => c.id).join(', ')})`);
  check(genA.every((g) => g.notes > 4), `every stage has pace notes (${genA.map((g) => g.notes).join(', ')}); e.g. ${genA[0].sample.slice(0, 4).join(' / ')}`);
  check(JSON.stringify(dailyA.a) === JSON.stringify(dailyA.b) && dailyA.a.id !== dailyA.c.id && dailyA.st.hash === dailyB.hash, `the Daily Stage is the same for a date and changes the next day (${dailyA.a.name}: ${dailyA.a.biome}, ${dailyA.a.weather})`);

  // 2. the driving bot proves stages are drivable
  const classic = await p.evaluate(() => {
    const rs = window.__rs, out = [];
    for (const c of rs.CLASSICS) for (const car of rs.CARS) out.push(rs.simulate(c.id, car.id, c.weather));
    return out;
  });
  const cBad = classic.filter((r) => !r.finished || r.nan || r.resets > 1 || r.t > r.par * 1.5);
  const cr = classic.map((r) => r.t / r.par).sort((a, c) => a - c);
  check(cBad.length === 0, `the bot finishes all ${classic.length} classic/car runs (time/par ${cr[0].toFixed(2)}–${cr[cr.length - 1].toFixed(2)}, resets ${classic.reduce((a, r) => a + r.resets, 0)})${cBad.length ? ': ' + JSON.stringify(cBad.slice(0, 3)) : ''}`);
  const seeded = await p.evaluate((n) => {
    const rs = window.__rs, out = [];
    for (let seed = 101; seed < 101 + n; seed++) {
      const sp = rs.seededSpec(seed);
      for (const w of rs.stageWeathers(sp.biome)) { const car = rs.CARS[(seed + w.length) % 4].id; const r = rs.simulate(seed, car, w); out.push({ seed, biome: sp.biome, loop: !!sp.loop, w, car, t: r.t, par: r.par, finished: r.finished, resets: r.resets, nan: r.nan, maxOut: r.maxOut, finite: r.finite }); }
    }
    return out;
  }, NSEED);
  const sBad = seeded.filter((r) => !r.finished || r.nan || !r.finite || r.resets > 2 || r.t > r.par * 1.6 || r.maxOut > 0.05);
  const ratios = seeded.map((r) => r.t / r.par).sort((a, c) => a - c);
  const weathers = [...new Set(seeded.map((r) => r.w))], biomes = [...new Set(seeded.map((r) => r.biome))];
  console.log(`     ${seeded.length} seeded runs over ${NSEED} stages (${seeded.filter((r) => r.loop).length} on loops); biomes ${biomes.join(', ')}; weathers ${weathers.join(', ')}; time/par median ${ratios[ratios.length >> 1].toFixed(2)} (max ${ratios[ratios.length - 1].toFixed(2)}); total resets ${seeded.reduce((a, r) => a + r.resets, 0)}; avg stage time ${(seeded.reduce((a, r) => a + r.t, 0) / seeded.length).toFixed(0)} s`);
  check(sBad.length === 0, `the bot finishes every seeded stage in every weather in a sane time${sBad.length ? ': ' + JSON.stringify(sBad.slice(0, 4)) : ''}`);
  check(weathers.length === 5 && biomes.length === 4, 'all five weathers and all four landscapes were driven');
  const silver = cr.filter((x) => x <= 1.18).length / cr.length;
  check(silver > 0.5, `medal times are reachable: the bot makes silver or better on ${Math.round(silver * 100)}% of classic runs`);

  // 3. long random driving on every surface
  const fuzz = await p.evaluate(() => {
    const rs = window.__rs, out = [], seen = {};
    const specs = [{ seed: 77, biome: 'mountain', surface: 0, loop: true, weather: 'rain' }, { seed: 78, biome: 'forest', surface: 1, loop: true, weather: 'clear' }, { seed: 79, biome: 'snow', surface: 2, loop: true, weather: 'snow' }, { seed: 80, biome: 'coast', surface: 0, loop: true, weather: 'rain' }];
    for (const s of specs) for (const car of rs.CARS) {
      const sp = rs.seededSpec(s.seed, s); const r = rs.simulate(sp, car.id, s.weather, { fuzz: s.seed * 13 + car.mass, limit: 240, noFinish: true });
      for (const k in r.surfaces) seen[k] = (seen[k] || 0) + r.surfaces[k];
      out.push({ id: sp.id, car: car.id, nan: r.nan, finite: r.finite, maxOut: r.maxOut, steps: r.steps });
    }
    return { out, seen };
  });
  const names = ['tarmac', 'gravel', 'snow', 'mud', 'water', 'grass', 'ice'];
  const fBad = fuzz.out.filter((r) => r.nan || !r.finite || r.maxOut > 0.05 || r.steps < 28000);
  check(fBad.length === 0, `${fuzz.out.length} × 4 minutes of random driving (full lock, handbrake, crashes): no NaN and never through a barrier${fBad.length ? ': ' + JSON.stringify(fBad.slice(0, 3)) : ''}`);
  check(names.every((n, i) => (fuzz.seen[i] || 0) > 100), `every surface was driven on: ${names.map((n, i) => n + ' ' + Math.round((fuzz.seen[i] || 0) / 120) + ' s').join(', ')}`);

  // 4. a full Time Trial through the game loop
  const run1 = await p.evaluate(() => {
    const rs = window.__rs; rs.setMode('trial', { sel: 0, car: 'wren' }); rs.start({ skipCountdown: true });
    let s; for (let i = 0; i < 80; i++) { s = rs.step(5, 'bot'); if (s.state === 'results') break; }
    const lr = rs.lastRun(), g = rs.ghost(lr.key);
    const rep = rs.replayInputs(lr.spec, lr.car, lr.weather, lr.runs, lr.assist);
    const grep = g && g.runs ? rs.replayInputs(lr.spec, g.car, g.weather, g.runs, g.assist) : null;
    return { s, lr: { t: lr.t, key: lr.key, n: lr.runs.length }, rep: rep.t, grep: grep && grep.t, ghost: g && { t: g.t, n: g.n, lastS: g.lastS }, best: rs.best()[lr.key], points: rs.points() };
  });
  check(run1.s.state === 'results' && run1.s.nan === 0, `a Time Trial on Brume Pass finishes through the game loop (${run1.lr.t.toFixed(2)} s, ${run1.s.resets} resets)`);
  check(run1.best && Math.abs(run1.best.t - run1.lr.t) < 0.002 && run1.s.medal >= 1, `the best time and a medal are recorded (${['none', 'bronze', 'silver', 'gold'][run1.s.medal]}, ${run1.points} medal points)`);
  check(run1.ghost && run1.ghost.t === run1.lr.t && run1.ghost.n > 100, `the ghost is saved (${run1.ghost && run1.ghost.n} samples)`);
  check(run1.rep === run1.lr.t && run1.grep === run1.lr.t, `the run replays exactly from its inputs, live and from storage (${run1.rep} = ${run1.lr.t})`);
  // the ghost shows on the next run
  const run2 = await p.evaluate(() => {
    const rs = window.__rs; rs.start({ skipCountdown: true }); const s1 = rs.step(6, 'bot');
    const r = rs.race; return { hasGhost: !!r.ghost, ghostT: r.ghost && r.ghost.t, s1 };
  });
  check(run2.hasGhost && run2.ghostT === run1.lr.t, 'the next run on that stage races the saved ghost');
  // a second stage for more medal points, then a reload
  const run3 = await p.evaluate(() => {
    const rs = window.__rs; rs.setMode('trial', { sel: 1, car: 'wren' }); rs.start({ skipCountdown: true });
    let s; for (let i = 0; i < 80; i++) { s = rs.step(5, 'bot'); if (s.state === 'results') break; }
    return { s, points: rs.points(), unlocked: rs.unlocked() };
  });
  await p.close(); p = await open();
  const after = await p.evaluate((key) => { const rs = window.__rs; return { points: rs.points(), unlocked: rs.unlocked(), best: rs.best()[key], ghost: rs.ghost(key) && rs.ghost(key).t, list: rs.ghostList().length }; }, run1.lr.key);
  check(after.points === run3.points && after.points >= 2 && after.best && after.ghost === run1.lr.t, `medals, best times and ghosts persist across a reload (${after.points} points, ${after.list} ghosts stored)`);
  check(after.points < 3 || after.unlocked.includes('tarn'), `cars unlock with medal points (unlocked: ${after.unlocked.join(', ')})`);
  const unlockTest = await p.evaluate(() => { const rs = window.__rs; rs.addBest('test:clear', 60, 3); rs.addBest('test2:clear', 60, 3); rs.addBest('test3:clear', 60, 3); rs.addBest('test4:clear', 60, 3); rs.addBest('test5:clear', 60, 3); return rs.unlocked(); });
  check(unlockTest.length === 4, `enough medal points unlock every car (${unlockTest.join(', ')})`);

  // 5. Stage Rally: four stages on one clock
  const rally = await p.evaluate(() => {
    const rs = window.__rs; rs.setMode('rally', { rallySeed: 7, car: 'tarn' });
    const times = []; let s;
    for (let k = 0; k < 4; k++) {
      rs.start({ skipCountdown: true });
      for (let i = 0; i < 80; i++) { s = rs.step(5, 'bot'); if (s.state === 'results') break; }
      times.push(rs.race.finishT);
    }
    const r = rs.race;
    return { times, done: !!r.rallyDone, total: r.rallyDone && r.rallyDone.total, medal: r.rallyDone && r.rallyDone.medal, ids: rs.rallySpecs(7).map((x) => x.biome + '/' + x.weather) };
  });
  const sum = rally.times.reduce((a, c) => a + c, 0);
  check(rally.done && Math.abs(rally.total - sum) < 0.01, `a Stage Rally of four stages adds up (${rally.ids.join(', ')}: ${rally.times.map((t) => t.toFixed(1)).join(' + ')} = ${sum.toFixed(1)} s, medal ${rally.medal})`);
  const rep = await p.evaluate(() => { const rs = window.__rs; rs.startReplay(); const a = rs.replayStep(3), b2 = rs.replayStep(3); const st = rs.state; rs.endReplay(); return { a, b: b2, st, after: rs.state }; });
  check(rep.st === 'replay' && rep.b.s > rep.a.s && rep.after === 'results', `the replay plays back the last run (${rep.a.s.toFixed(0)} m → ${rep.b.s.toFixed(0)} m)`);
  const pz = await p.evaluate(() => { const rs = window.__rs; rs.setMode('trial', { sel: 2 }); rs.start({ skipCountdown: true }); rs.step(3, 'bot'); const t1 = rs.snap().t; rs.pause(); const st = rs.state; const t2 = rs.snap().t; rs.resume(); return { st, t1, t2, after: rs.state }; });
  check(pz.st === 'paused' && pz.t1 === pz.t2 && pz.after === 'race', 'pausing stops the clock and resumes the race');
  const perf = await p.evaluate(async () => { const rs = window.__rs; rs.resume2(); await new Promise((r) => setTimeout(r, 400)); rs.fps(); await new Promise((r) => setTimeout(r, 2500)); return { fps: rs.fps(), info: rs.info() }; });
  console.log(`     headless software-GL frame rate at 480×300, lowest quality: ${perf.fps.toFixed(1)} fps; ${perf.info.calls} draw calls, ${perf.info.triangles} triangles`);

  // 6. a far-too-slow device steps quality down at once (no ?q lock here)
  const slow = await open(BASE + '?debug');
  const q = await slow.evaluate(async () => {
    const rs = window.__rs, q0 = rs.quality;
    const busy = () => { const t = performance.now(); while (performance.now() - t < 130) { /* stall */ } requestAnimationFrame(busy); };
    requestAnimationFrame(busy);
    await new Promise((r) => setTimeout(r, 2500));
    return { q0, q1: rs.quality };
  });
  await slow.close();
  check(q.q1 > q.q0, `several frames over 100 ms drop the quality straight away (level ${q.q0} → ${q.q1})`);

  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close(); server.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; server.close(); process.exit(1); });
