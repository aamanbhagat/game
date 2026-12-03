// Orbital Salvagers test bot (through the game's ?debug hook, headless WebGL):
//  1. every hand-made contract is completed by its scripted solution, played through the
//     real game and physics with the player's own inputs; stars are awarded and saved;
//  2. stars persist across a reload;
//  3. physics stays stable over long runs (no NaN, no runaway speeds) with debris, arms,
//     jets and tethers, and free flight conserves momentum and energy (tethers never add energy);
//  4. endless Salvage Run layouts are solvable: the autopilot clears many generated rounds;
//  5. running out of fuel or oxygen fails a contract;
//  and no page errors or console errors along the way.
// The page is served over a tiny local http server (port 4718), so models.glb can load.
// Usage: node tools/orbital-salvagers-bot.cjs
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
const DIR = path.join(__dirname, '../games-src/orbital-salvagers'), PORT = 4718;
const PAGE = `http://127.0.0.1:${PORT}/index.html?debug&q=3`;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.txt': 'text/plain', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
});

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };

(async () => {
  const t0 = Date.now();
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 300 } });
  const errs = [];
  const open = async () => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push('pageerror: ' + e));
    p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(PAGE);
    await p.waitForFunction(() => window.__os, null, { timeout: 60000 });
    return p;
  };
  let p = await open();
  check(await p.evaluate(() => window.__os.kitLoaded), 'the Kenney models (models.glb) load');
  await p.evaluate(() => localStorage.clear());
  await p.close(); p = await open();

  // 1. every contract, played through the game with its scripted solution
  const res = await p.evaluate(() => {
    const d = window.__os, out = [];
    for (let i = 0; i < d.LEVELS.length; i++) {
      d.start(i, { mode: i % 5 === 4 ? 'assist' : 'pure' });
      let s = d.snap(), t = 0;
      while (s.state === 'play' && t < 400) { s = d.step(5, 'pilot'); t += 5; }
      out.push({ i, name: d.LEVELS[i].name, state: s.state, sim: s.simState, reason: s.reason, t: s.t, fuel: s.fuelUsed, delivered: s.delivered, total: s.total, lost: s.lost, stars: s.stars, finite: s.finite, mode: i % 5 === 4 ? 'assist' : 'pure' });
    }
    return out;
  });
  for (const r of res) console.log(`     ${String(r.i + 1).padStart(2)} ${r.name.padEnd(18)} ${r.sim === 'won' ? 'won ' : r.sim.padEnd(4)} ${r.mode.padEnd(6)} ${r.delivered}/${r.total} in ${r.t.toFixed(0).padStart(3)} s, fuel ${r.fuel.toFixed(0).padStart(3)}, stars ${(r.stars || []).map((x) => (x ? '*' : '.')).join('')}`);
  check(res.length >= 24 && res.every((r) => r.sim === 'won' && r.state === 'result'), `all ${res.length} hand-made contracts are completed by their scripted solutions through the real physics (${res.filter((r) => r.sim === 'won').length} won)`);
  check(res.every((r) => r.finite), 'the simulation stays finite in every contract');
  const starSum = res.reduce((s, r) => s + (r.stars || []).filter(Boolean).length, 0);
  check(starSum >= 48, `the solutions earn stars for cargo, fuel and time (${starSum} of ${res.length * 3})`);

  // 2. stars persist across a reload
  const saved = await p.evaluate(() => window.__os.save.stars);
  await p.close(); p = await open();
  const after = await p.evaluate(() => ({ stars: window.__os.save.stars, done: window.__os.save.done }));
  check(JSON.stringify(after.stars) === JSON.stringify(saved) && Object.keys(after.done).length === res.length, `stars and completed contracts persist across a reload (${Object.keys(after.done).length} done)`);

  // 3. physics stability and conservation
  const phys = await p.evaluate(() => {
    const d = window.__os, out = {};
    // long, rough runs in the busiest contracts with random thrust, tethers and pushes
    let maxV = 0, finite = true, steps = 0, maxE = 0;
    for (const li of [6, 9, 22, 23]) {
      const L = { ...d.LEVELS[li], o2: 1e6, fuel: 1e6 }, S = d.createSim(L, {});
      let seed = li * 99 + 1; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
      let tx = 0, ty = 0;
      for (let k = 0; k < 120 * 150; k++) {
        if (k % 120 === 0) { tx = rnd() * 2 - 1; ty = rnd() * 2 - 1; }
        const inp = { tx, ty, brake: rnd() < 0.05 };
        if (k % 360 === 7) { const c = S.bodies.find((b) => b.kind === 'cargo' && b.alive); if (c) inp.fire = { id: c.id }; }
        if (k % 900 === 450) inp.release = true;
        if (k % 1000 === 500) inp.push = true;
        S.step(inp); S.events.length = 0; steps++;
        for (const b of S.bodies) { if (![b.x, b.y, b.vx, b.vy].every(Number.isFinite)) finite = false; maxV = Math.max(maxV, Math.hypot(b.vx, b.vy)); }
        maxE = Math.max(maxE, S.energy());
        if (S.state !== 'play') { S.state = 'play'; S.o2 = 1e6; }
      }
    }
    Object.assign(out, { finite, maxV, steps, maxE });
    // free flight: two drifting containers and the salvager, far from everything; no thrust
    const free = { name: 'test', bay: [0, 0, 0], player: [40, 40], cargo: [[46, 43, 'crate', 0.5, -0.2], [36, 46, 'tank', -0.3, 0.1]], o2: 1e6, fuel: 1e6, net: 400 };
    const S = d.createSim(free, {}); S.player.vx = 0.4; S.player.vy = 0.25;
    const m0 = S.momentum(), e0 = S.energy();
    for (let k = 0; k < 120 * 20; k++) { S.step({}); S.events.length = 0; }
    const m1 = S.momentum(), e1 = S.energy();
    out.freeDm = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]); out.freeDe = Math.abs(e1 - e0) / e0;
    // a tether to a moving tank: momentum conserved, energy never increases
    const T = d.createSim({ ...free, cargo: [[48, 40, 'tank', 0, 1.5]] }, {}); T.player.vx = 0; T.player.vy = 0;
    T.step({ fire: { id: T.bodies.find((b) => b.kind === 'cargo').id } });
    const tm0 = T.momentum(); let te = T.energy(), rise = 0;
    for (let k = 0; k < 120 * 30; k++) { T.step({}); T.events.length = 0; const e = T.energy(); rise = Math.max(rise, e - te); te = e; }
    const tm1 = T.momentum();
    out.tetherDm = Math.hypot(tm1[0] - tm0[0], tm1[1] - tm0[1]); out.tetherRise = rise; out.tetherKeep = T.tethers.length; out.eEnd = te;
    return out;
  });
  console.log(`     ${phys.steps} rough physics steps: max speed ${phys.maxV.toFixed(1)} m/s, max kinetic energy ${phys.maxE.toFixed(0)}; free flight Δp ${phys.freeDm.toExponential(1)}, ΔE ${(phys.freeDe * 100).toFixed(4)}%; towing Δp ${phys.tetherDm.toExponential(1)}, largest energy rise ${phys.tetherRise.toExponential(1)}`);
  check(phys.finite && phys.maxV <= 40.001, 'long rough runs stay finite with speeds bounded');
  check(phys.freeDm < 1e-9 && phys.freeDe < 1e-9, 'free flight conserves momentum and energy');
  check(phys.tetherDm < 1e-9 && phys.tetherRise < 1e-9 && phys.tetherKeep === 1, 'a tether conserves momentum and never adds energy');

  // 4. endless runs are solvable
  const runs = await p.evaluate(() => {
    const d = window.__os, out = [];
    for (const seed of [3, 1234, 777, 4242, 9001]) for (let r = 0; r < 8; r++) { const L = d.genRound(seed, r), x = d.solve(d.createSim, L, { maxT: 900 }); out.push({ seed, r, won: x.state === 'won', del: x.delivered, n: L.cargo.length, q: L.quota, hz: (L.arms || []).length + (L.wires || []).length + (L.debris || []).length + (L.flare ? 1 : 0) }); }
    // and one played through the game itself
    d.startRun(55, 0); let s = d.snap(), t = 0; while (s.simState === 'play' && t < 300) { s = d.step(5, 'pilot'); t += 5; }
    return { out, live: s };
  });
  const won = runs.out.filter((x) => x.won).length;
  console.log(`     Salvage Run: ${won}/${runs.out.length} generated rounds cleared (up to ${Math.max(...runs.out.map((x) => x.n))} containers and ${Math.max(...runs.out.map((x) => x.hz))} hazards per round)`);
  check(won === runs.out.length, 'generated Salvage Run layouts are all solvable by the autopilot');
  check(runs.live.simState === 'won', `a Salvage Run round played through the game is cleared (${runs.live.simState})`);

  // 5. fuel and oxygen failures
  const fail = await p.evaluate(() => {
    const d = window.__os; d.start(0, { mode: 'pure' }); d.setFuel(0); let a = d.snap(), t = 0; while (a.state === 'play' && t < 20) { a = d.step(1, {}); t++; }
    d.start(0, { mode: 'pure' }); d.setO2(3); let b = d.snap(); t = 0; while (b.state === 'play' && t < 20) { b = d.step(1, {}); t++; }
    return { fuel: [a.state, a.simState, a.reason], o2: [b.state, b.simState, b.reason] };
  });
  check(fail.fuel[1] === 'lost' && fail.fuel[2] === 'fuel' && fail.fuel[0] === 'result', `running out of fuel strands you and fails the contract (${fail.fuel.join(', ')})`);
  check(fail.o2[1] === 'lost' && fail.o2[2] === 'o2' && fail.o2[0] === 'result', `running out of oxygen fails the contract (${fail.o2.join(', ')})`);

  const fps = await p.evaluate(async () => { const d = window.__os; d.start(21); d.resume(); await new Promise((r) => setTimeout(r, 400)); d.fps(); await new Promise((r) => setTimeout(r, 3000)); return d.fps(); });
  console.log(`     headless software-GL frame rate at 480×300, lowest quality: ${fps.toFixed(1)} fps`);
  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close(); server.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); server.close(); process.exitCode = 1; });
