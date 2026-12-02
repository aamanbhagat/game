// Pinchquake test bot (through the game's ?debug hook, headless WebGL):
//  1. world generation is deterministic for a seed (and differs between seeds);
//  2. chunks stream in and out while the crab walks 2+ km in a straight line
//     and in loops: chunk, instance and debris counts stay bounded;
//  3. a smash bot plays Rampage for several simulated minutes: it reaches the
//     third size tier, defenders turn up as the alarm rises, and the run ends;
//  4. a run ends when health runs out; shop purchases persist across reloads;
//  5. Calm mode never spawns defenders;
//  and no page errors or console errors along the way.
// Usage: node tools/pinchquake-bot.cjs
const { chromium } = require('playwright');
const path = require('path'), url = require('url');
const PAGE = url.pathToFileURL(path.join(__dirname, '../games-src/pinchquake/index.html')).href + '?debug&q=2';

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };

(async () => {
  const t0 = Date.now();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 300 } });
  const errs = [];
  const open = async () => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push('pageerror: ' + e));
    p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(PAGE);
    await p.waitForFunction(() => window.__pq, null, { timeout: 60000 });
    return p;
  };
  let p = await open();

  // 1. deterministic world generation
  const CH = [[0, 0], [1, 0], [6, 1], [-4, -1], [3, -2], [-7, -5], [2, -9], [11, -13], [-5, -18], [0, -30]];
  const fpA = await p.evaluate((CH) => CH.map(([x, z]) => window.__pq.fingerprint(x, z, 77)), CH);
  const fpOther = await p.evaluate((CH) => CH.map(([x, z]) => window.__pq.fingerprint(x, z, 78).hash), CH);
  await p.close(); p = await open();
  const fpB = await p.evaluate((CH) => CH.map(([x, z]) => window.__pq.fingerprint(x, z, 77)), CH);
  check(JSON.stringify(fpA) === JSON.stringify(fpB), `world generation is deterministic for a seed (${CH.length} chunks, ${fpA.reduce((s, f) => s + f.objs, 0)} props)`);
  check(fpA.filter((f, i) => f.hash !== fpOther[i]).length >= CH.length - 1, 'a different seed gives a different town');
  const kinds = [...new Set(fpA.map((f) => f.kind))];
  console.log('     districts seen:', kinds.join(', '));

  // 2. streaming: straight 2 km along the coast, 2 km inland and back, loops, with a big crab
  const walk = await p.evaluate(() => {
    const pq = window.__pq, out = [];
    pq.start('calm', { seed: 3 }); pq.ghost = true; pq.setTier(5);
    const leg = (dx, dz, dist) => { const x0 = pq.crab.x, z0 = pq.crab.z; let s; while (Math.hypot(pq.crab.x - x0, pq.crab.z - z0) < dist) { s = pq.step(5, { x: dx, z: dz }); out.push(s); if (out.length > 2000) break; } return s; };
    const a = leg(1, 0, 1000), b2 = leg(1, 0, 1000);
    const c = leg(0, -1, 1000); leg(0, 1, 1000);
    for (let k = 0; k < 2; k++) { leg(-1, 0, 300); leg(0, -1, 300); leg(1, 0, 300); leg(0, 1, 300); }
    pq.ghost = false; // now smash everything along a 1 km line
    leg(0, -1, 150); const d = leg(-1, 0, 1000);
    const max = (k) => Math.max(...out.map((s) => s[k]));
    return { at1km: a, at2km: b2, inland: c, smash: d, maxChunks: max('chunks'), maxInst: max('instances'), maxCap: max('capacity'), maxDebris: max('debris'), maxRemembered: max('remembered'), maxGround: Math.max(...out.map((s) => s.chunks + s.groundPool)), x: pq.crab.x, z: pq.crab.z, smashed: pq.snap().smashed, pools: max('pools') };
  });
  console.log(`     walked to x=${Math.round(walk.x)} z=${Math.round(walk.z)}; chunks at 1 km ${walk.at1km.chunks}, at 2 km ${walk.at2km.chunks}, inland ${walk.inland.chunks}; instances ${walk.at1km.instances} / ${walk.at2km.instances} / ${walk.inland.instances}; max chunks ${walk.maxChunks}, max instances ${walk.maxInst}, max slots ${walk.maxCap}, max debris ${walk.maxDebris}, ground meshes ${walk.maxGround}, smashed ${walk.smashed}`);
  check(walk.maxChunks <= 120, `loaded chunks stay bounded (max ${walk.maxChunks})`);
  check(walk.maxGround <= 160, `ground tiles are pooled (max ${walk.maxGround} created)`);
  check(walk.at2km.instances <= walk.at1km.instances * 1.6 + 200 && walk.maxInst < 25000, `instances do not grow with distance (${walk.at1km.instances} at 1 km, ${walk.at2km.instances} at 2 km)`);
  check(walk.maxCap < 40000, `instance slots stay bounded (${walk.maxCap})`);
  check(walk.maxDebris <= 1600, `debris stays within its pool (${walk.maxDebris})`);
  check(walk.smashed > 100, `a big crab smashes its way through town (${walk.smashed} things)`);

  // 3. a smash bot plays Rampage
  const run = await p.evaluate(() => {
    const pq = window.__pq; const bank0 = pq.snap().bank;
    pq.start('rampage', { seed: 11 });
    let s = pq.snap(), maxTier = 0, firstDefAt = null, heatLvlAtDef = null, maxHeat = 0, t = 0, maxLvl = 0, tierAt = [];
    const heli = { seen: false }, police = { seen: false };
    while (t < 600 && s.state === 'play') {
      s = pq.step(2, 'bot'); t += 2;
      if (s.tier > maxTier) { maxTier = s.tier; tierAt.push(`${s.tierName.toLowerCase()} ${t}s`); }
      maxHeat = Math.max(maxHeat, s.heat); maxLvl = Math.max(maxLvl, s.heatLvl);
      if (s.defenders && firstDefAt === null) { firstDefAt = t; heatLvlAtDef = s.firstDefLvl; }
      if (s.police) police.seen = true; if (s.heli) heli.seen = true;
    }
    const during = s;
    for (let k = 0; k < 10 && s.state !== 'over'; k++) s = pq.step(1, 'bot');
    return { t, during, end: s, maxTier, firstDefAt, heatLvlAtDef, maxHeat, maxLvl, police: police.seen, heli: heli.seen, bank0, tierAt };
  });
  console.log(`     rampage: ${run.t} s simulated, score ${run.end.score}, smashed ${run.end.smashed}, best chain ${run.end.bestChain}, bonus goals ${run.end.bonusDone}, tiers: ${run.tierAt.join(', ')}; alarm max ${run.maxHeat} (level ${run.maxLvl}); first defender at ${run.firstDefAt} s (at alarm level ${run.heatLvlAtDef}); police ${run.police}, helicopters ${run.heli}; max defenders ${run.end.maxDefenders}; ended: ${run.end.state} (${run.end.reason}), sand dollars +${run.end.money}`);
  check(run.t >= 120, `the run lasts several minutes (${run.t} s)`);
  check(run.maxTier >= 2, `the bot reaches at least the third size tier (${run.end.tierName})`);
  check(run.firstDefAt !== null && run.heatLvlAtDef >= 1, 'defenders appear once the alarm rises');
  check(run.police || run.heli || run.maxLvl < 2, 'police or helicopters join at higher alarm levels');
  check(run.end.state === 'over' && (run.end.reason === 'tide' || run.end.reason === 'washed'), `the run ends correctly (${run.end.state}, ${run.end.reason})`);
  check(run.end.bank === run.bank0 + run.end.money, `sand dollars are banked (${run.bank0} + ${run.end.money} = ${run.end.bank})`);

  // 4. health running out ends a run
  const ko = await p.evaluate(() => {
    const pq = window.__pq; pq.start('rampage', { seed: 12 }); pq.step(1, { x: 0, z: -1 });
    pq.setHealth(5); pq.hurt(10);
    let s = pq.snap(); const mid = s.state;
    for (let k = 0; k < 5 && s.state !== 'over'; k++) s = pq.step(1, null);
    return { mid, s };
  });
  check(ko.mid === 'ending' && ko.s.state === 'over' && ko.s.reason === 'washed', `running out of health ends the run (${ko.mid} → ${ko.s.state}, ${ko.s.reason})`);

  // shop purchase persists across a reload
  const buy = await p.evaluate(() => { const pq = window.__pq; pq.addMoney(500); const before = pq.snap(); const ok = pq.buy('shell'); const ok2 = pq.buy('claw'); return { ok, ok2, before, after: pq.snap() }; });
  await p.close(); p = await open();
  const after = await p.evaluate(() => { const pq = window.__pq; const s = pq.snap(); pq.start('rampage', { seed: 2 }); return { s, maxHealth: pq.game.maxHealth, claw: pq.game.claw }; });
  check(buy.ok && buy.ok2 && after.s.up.shell === 1 && after.s.up.claw === 1 && after.s.bank === buy.after.bank && after.s.bank === buy.before.bank - 200, `shop upgrades persist after a reload (shell ${after.s.up.shell}, claw ${after.s.up.claw}, bank ${buy.before.bank} → ${after.s.bank})`);
  check(after.maxHealth === 125, `the shell upgrade adds health (${after.maxHealth})`);

  // 5. Calm mode: no defenders, no alarm, no timer
  const calm = await p.evaluate(() => {
    const pq = window.__pq; pq.start('calm', { seed: 21 });
    let maxDef = 0, maxHeat = 0, s;
    for (let t = 0; t < 240; t += 4) { s = pq.step(4, 'bot'); maxDef = Math.max(maxDef, s.defenders); maxHeat = Math.max(maxHeat, s.heat); if (t === 120) pq.setTier(3); }
    return { maxDef, maxHeat, s };
  });
  console.log(`     calm: 240 s simulated, ${calm.s.tierName.toLowerCase()}, smashed ${calm.s.smashed}, max defenders ${calm.maxDef}, max alarm ${calm.maxHeat}, state ${calm.s.state}`);
  check(calm.maxDef === 0 && calm.maxHeat === 0, 'Calm mode never spawns defenders');
  check(calm.s.state === 'play', 'Calm mode has no timer');

  // frame rate in this (software-rendered) browser, for reference
  const fps = await p.evaluate(async () => { const pq = window.__pq; pq.resume(); await new Promise((r) => setTimeout(r, 300)); pq.fps(); await new Promise((r) => setTimeout(r, 3000)); return pq.fps(); });
  console.log(`     headless software-GL frame rate at 480×300, lowest quality: ${fps.toFixed(1)} fps`);

  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; });
