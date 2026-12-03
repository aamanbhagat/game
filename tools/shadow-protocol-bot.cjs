// Shadow Protocol test bot (through the game's ?debug hook, headless WebGL):
//  1. guard AI is deterministic (same hash after a reload, different seeds differ);
//  2. vision: blocked by walls and closed doors, not by glass, limited by
//     angle and distance, and shorter in the dark;
//  3. every hand-made mission is completed by a planning bot along a scripted
//     route without raising an alarm (alternate routes too, for some);
//  4. alarms trigger correctly: being seen, a laser, a camera, a body found,
//     and the alarm is called off again once you stay hidden;
//  5. generated Infiltration levels are connected, and a pathfinding bot
//     completes them;
//  6. no NaN; ratings and unlocks persist across a reload; the real UI flow
//     (Play, briefing, Start, the hacking panel) works;
//  and no page errors or console errors along the way.
// Usage: node tools/shadow-protocol-bot.cjs
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
// The game fetches models.glb, which browsers block from file://, so serve the folder.
const DIR = path.join(__dirname, '../games-src/shadow-protocol'), PORT = 4710;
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
    await p.waitForFunction(() => window.__sp, null, { timeout: 60000 });
    return p;
  };
  let p = await open();
  await p.evaluate(() => localStorage.clear());
  check(await p.evaluate(() => window.__sp.kitLoaded), 'the Kenney models (models.glb) load');

  // 1. determinism: guards patrol for a minute with nobody around
  const runHash = () => p.evaluate(() => { const w = window.__sp; return w.MISSIONS.map((m) => { const s = w.createSim(w.parseLevel(m)); for (let k = 0; k < 1800; k++) s.stepOnce({}); return s.hash(); }); });
  const h1 = await runHash();
  await p.close(); p = await open();
  const h2 = await runHash();
  const genH = await p.evaluate(() => { const w = window.__sp; const a = w.infiltration(5, 3), b2 = w.infiltration(5, 3), c = w.infiltration(6, 3); return { same: JSON.stringify(a) === JSON.stringify(b2), diff: JSON.stringify(a.map) !== JSON.stringify(c.map) }; });
  check(JSON.stringify(h1) === JSON.stringify(h2), `guard patrols are deterministic (${h1.length} missions, 60 s each, same after a reload)`);
  check(genH.same && genH.diff, 'Infiltration levels are the same for a seed and differ between seeds');

  // 2. vision
  const vis = await p.evaluate(() => {
    const w = window.__sp;
    const def = { id: 'vision-test', theme: 'museum', ambient: 1, map: [
      '##############',
      '#............#',
      '#............#',
      '#............#',
      '#.....#......#',
      '#............#',
      '#.....g......#',
      '#............#',
      '#............#',
      '##############',
    ], guards: [] };
    const s = w.createSim(w.parseLevel(def));
    const gx = 2.5, gy = 2.5, see = (x, y) => s.canSee(gx, gy, 0, x, y) > 0;
    const out = {
      ahead: see(7.5, 2.5), behind: !see(1.2, 2.5), side: !see(2.5, 7.5), far: !see(12.5, 2.5) || false, near: see(2.5, 3.6),
      wall: !s.canSee(4.5, 4.5, 0, 8.5, 4.5) && s.canSee(4.5, 3.5, 0, 8.5, 3.5) > 0, glass: s.canSee(4.5, 6.5, 0, 8.5, 6.5) > 0,
      angle: see(6.5, 4.2) && !see(4.5, 5.5),
    };
    // darkness: the same spot at 6 cells is seen when lit, not when dark
    const dark = w.createSim(w.parseLevel({ ...def, ambient: 0 }));
    out.dark = dark.canSee(gx, gy, 0, 8.5, 2.5) === 0 && s.canSee(gx, gy, 0, 8.5, 2.5) > 0;
    // a closed door blocks sight; an open one does not
    const dd = w.createSim(w.parseLevel({ ...def, map: def.map.map((r, i) => (i >= 1 && i <= 8 ? r.slice(0, 6) + (i === 2 ? 'D' : '#') + r.slice(7) : r)) }));
    const closed = dd.canSee(2.5, 2.5, 0, 9.5, 2.5) === 0;
    for (const d of dd.doors.values()) d.open = 1;
    out.door = closed && dd.canSee(2.5, 2.5, 0, 9.5, 2.5) > 0;
    return out;
  });
  check(vis.ahead && vis.behind && vis.side && vis.near, `vision is a cone with a small all-round zone (ahead ${vis.ahead}, behind hidden ${vis.behind}, side hidden ${vis.side}, right beside ${vis.near})`);
  check(vis.far && vis.angle, 'vision is limited by distance and by angle');
  check(vis.wall && vis.glass && vis.door, `walls and closed doors block sight; glass and open doors do not (wall ${vis.wall}, glass ${vis.glass}, door ${vis.door})`);
  check(vis.dark, 'guards see less far in the dark');

  // 3. hand-made missions: scripted routes, no alarms
  const routes = await p.evaluate(() => {
    const w = window.__sp, out = [];
    w.MISSIONS.forEach((m) => m.solutions.forEach((sc, k) => { const r = w.headless(m, sc); out.push({ id: m.id, k, ...r }); }));
    return out;
  });
  for (const r of routes) console.log(`     ${r.id.padEnd(17)} route ${r.k + 1}: ${r.result || 'timeout'} in ${r.t} s, alarms ${r.alarms}, seen ${Math.round(r.maxMeter * 100)}%, takedowns ${r.takedowns}${r.rating ? `, ${r.rating.stars} stars${r.rating.ghost ? ', ghost' : ''}` : ''}`);
  const ids = [...new Set(routes.map((r) => r.id))];
  check(ids.length >= 10, `${ids.length} hand-made missions`);
  check(ids.every((id) => routes.some((r) => r.id === id && r.result === 'done' && r.alarms === 0)), `every mission is completed along a scripted route without an alarm (${routes.filter((r) => r.result === 'done' && r.alarms === 0).length}/${routes.length} routes)`);
  const alts = ids.filter((id) => routes.filter((r) => r.id === id && r.result === 'done' && r.alarms === 0).length >= 2);
  check(alts.length >= 3, `alternate routes work for ${alts.join(', ')}`);
  check(routes.every((r) => !r.nan), 'no NaN in any route');

  // 4. alarms
  const al = await p.evaluate(() => {
    const w = window.__sp, M = (id) => w.parseLevel(w.MISSIONS.find((m) => m.id === id));
    // seen: stand in front of the first guard
    const s1 = w.createSim(M('service-entrance')); const g = s1.guards[0];
    s1.player.x = g.x + Math.cos(g.hd) * 3; s1.player.y = g.y + Math.sin(g.hd) * 3;
    let tSus = -1; for (let k = 0; k < 150 && !s1.alarms; k++) { s1.stepOnce({}); if (tSus < 0 && g.state === 'suspicious') tSus = s1.t; }
    const seen = { alarms: s1.alarms, sus: tSus, state: g.state };
    // hide and wait it out
    // slip back to the start room and stay hidden there
    s1.player.x = 2.5; s1.player.y = 2.5; s1.player.hidden = true; s1.player.hideAt = s1.at(2, 2);
    for (let k = 0; k < 30 * 60 && s1.alarm > 0; k++) s1.stepOnce({});
    let back = 0; for (let k = 0; k < 30 * 30; k++) { s1.stepOnce({}); if (s1.guards.every((q) => q.ko || q.state === 'patrol')) { back = 1; break; } }
    const calm = { alarm: s1.alarm, back, caught: s1.result };
    // laser
    const s2 = w.createSim(M('long-gallery')); const l = s2.lasers[0];
    s2.player.x = l.x0 - 0.7; s2.player.y = Math.floor((l.y0 + l.y1) / 2) + 0.5; for (let k = 0; k < 30; k++) s2.stepOnce({ mx: 1, my: 0 });
    // camera: stand in its view
    const s3 = w.createSim(M('watchful-eyes')); const c = s3.cameras[0];
    let camAl = 0; for (let k = 0; k < 30 * 20 && !s3.alarms; k++) { s3.player.x = c.x + Math.cos(c.a) * 3; s3.player.y = c.y + Math.sin(c.a) * 3; s3.stepOnce({}); }
    camAl = s3.alarms;
    // a looped camera ignores you
    const s4 = w.createSim(M('watchful-eyes')); s4.cameras[0].offUntil = 1e9; for (let k = 0; k < 30 * 10; k++) { const c4 = s4.cameras[0]; s4.player.x = c4.x + Math.cos(c4.a) * 3; s4.player.y = c4.y + Math.sin(c4.a) * 3; s4.stepOnce({}); }
    // a body left in the open is found
    const s5 = w.createSim(M('cold-storage')); const g5 = s5.guards[0]; g5.ko = true; g5.state = 'ko'; g5.x = 15.5; g5.y = 2.5;
    s5.guards.push({ ...g5, id: 1, ko: false, state: 'patrol', x: 12.5, y: 2.5, hd: 0, route: [{ x: 12.5, y: 2.5, w: 1e9, f: 0 }], ri: 0, waitT: 1e9, path: null, meter: 0, found: false });
    for (let k = 0; k < 60; k++) s5.stepOnce({});
    // noise: running draws a guard over
    // noise: running behind a guard's back draws him over to look
    const s6 = w.createSim(M('service-entrance')); const g6 = s6.guards[0]; g6.x = 12.5; g6.y = 2.5; g6.hd = 0; g6.route[g6.ri].f = 0; g6.waitT = 1e9; g6.path = null; s6.player.x = 9.5; s6.player.y = 2.5;
    let heard = null; for (let k = 0; k < 20; k++) { s6.stepOnce({ mx: -1, my: 0, run: true }); if (!heard && g6.state !== 'patrol') heard = g6.state; }
    return { seen, calm, laser: s2.alarms, laserTrip: s2.lasersTripped, cam: camAl, looped: s4.alarms, body: { found: s5.bodiesFound, alarms: s5.alarms }, heard, nan: [s1, s2, s3, s4, s5, s6].map((s) => s.check()).filter(Boolean) };
  });
  check(al.seen.sus >= 0 && al.seen.alarms === 1, `standing in a guard's view makes him suspicious (at ${al.seen.sus.toFixed(2)} s), then raises the alarm`);
  check(al.calm.alarm === 0 && al.calm.back === 1 && !al.calm.caught, `hiding until the alarm is called off sends the guards back to their rounds (${JSON.stringify(al.calm)})`);
  check(al.laser === 1 && al.laserTrip === 1, 'crossing a laser trips the alarm');
  check(al.cam === 1 && al.looped === 0, 'a camera that sees you raises the alarm; a looped camera does not');
  check(al.body.found === 1 && al.body.alarms === 1, `a guard who finds a body raises the alarm (${JSON.stringify(al.body)})`);
  check(al.heard === 'investigate', `running nearby draws a guard to investigate (${al.heard})`);
  check(al.nan.length === 0, 'no NaN in the alarm tests');

  // 5. Infiltration
  const inf = await p.evaluate(() => {
    const w = window.__sp, out = [];
    for (const seed of [1, 2, 3, 7, 42, 99]) for (const level of [1, 3, 6]) {
      const d = w.infiltration(seed, level), L = w.parseLevel(d), s = w.createSim(L);
      for (const c of ['red', 'blue', 'yellow']) s.player.keys.add(c);
      const sx = L.start.x + 0.5, sy = L.start.y + 0.5;
      const reach = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const i = s.at(x + dx, y + dy); return i >= 0 && s.walkP(i) && s.path(sx, sy, x + dx + 0.5, y + dy + 0.5, 'player'); });
      const exits = []; for (let i = 0; i < s.N; i++) if (s.tile[i] === 13) exits.push(i);
      const connected = L.items.every((it) => reach(it.x, it.y)) && L.terminals.every((t) => reach(t.x, t.y)) && exits.every((i) => reach(i % s.W, (i / s.W) | 0));
      const patrols = L.guards.every((g) => g.route.length < 2 || g.route.every((a, k) => { const b2 = g.route[(k + 1) % g.route.length]; return !!s.path(a[0] + 0.5, a[1] + 0.5, b2[0] + 0.5, b2[1] + 0.5); }));
      let r = w.headless(d, d.solutions[0], { limit: 300 }), mode = 'ghost';
      if (r.result !== 'done') { r = w.headless(d, d.solutions[0], { limit: 300, bold: true }); mode = 'bold'; }
      out.push({ id: d.id, size: `${L.W}x${L.H}`, guards: L.guards.length, cams: L.cameras.length, connected, patrols, result: r.result, t: r.t, alarms: r.alarms, mode, nan: r.nan });
    }
    return out;
  });
  for (const r of inf) console.log(`     ${r.id.padEnd(20)} ${r.size}, ${r.guards} guards, ${r.cams} cameras: connected ${r.connected && r.patrols}, bot ${r.result || 'timeout'} (${r.mode}) in ${r.t} s, alarms ${r.alarms}`);
  check(inf.every((r) => r.connected && r.patrols), `generated levels are connected and every patrol can walk its route (${inf.filter((r) => r.connected && r.patrols).length}/${inf.length})`);
  const doneN = inf.filter((r) => r.result === 'done').length;
  check(doneN >= Math.ceil(inf.length * 0.8), `the pathfinding bot completes generated levels (${doneN}/${inf.length}; ${inf.filter((r) => r.result === 'done' && r.mode === 'ghost').length} without being seen)`);
  check(inf.every((r) => !r.nan), 'no NaN in generated levels');

  // 6. the real UI, and saves
  await p.click('#play');
  const brief = await p.isVisible('#brief');
  await p.click('#briefGo');
  const hud = await p.isVisible('#hud');
  const ui = await p.evaluate(() => { const w = window.__sp; const m = w.MISSIONS[0]; const s = w.step(120, m.solutions[0]); w.frames(60, 1 / 30); return { s, over: !document.querySelector('#over').hidden, title: document.querySelector('#overTitle').textContent }; });
  check(brief && hud, 'Play opens the briefing and Start begins the mission');
  check(ui.s.result === 'done' && ui.over, `the first mission can be finished through the game (${ui.s.result}, debrief "${ui.title}")`);
  // hacking panel: start a hack in mission 2 and link the nodes by clicking them
  const hk = await p.evaluate(() => { const w = window.__sp; w.start('watchful-eyes'); const s = w.sim, t = s.terminals[0]; s.player.x = t.x + 1.5; s.player.y = t.y + 0.5; w.input.act = true; w.frames(4); return { hack: !!s.hack, shown: !document.querySelector('#hack').hidden, nodes: document.querySelectorAll('#hackBoard .node').length }; });
  for (let k = 0; k < hk.nodes; k++) { await p.dispatchEvent(`#hackBoard .node:nth-of-type(${k + 1})`, 'pointerdown'); await p.evaluate(() => window.__sp.frames(2)); }
  const hk2 = await p.evaluate(() => { const s = window.__sp.sim; return { hack: !!s.hack, used: s.terminals[0].used, off: s.cameras[0].offUntil > s.t, panel: !document.querySelector('#hack').hidden }; });
  check(hk.hack && hk.shown && hk.nodes >= 4, `pressing E at a terminal opens the hacking panel (${hk.nodes} nodes)`);
  check(!hk2.hack && hk2.used && hk2.off && !hk2.panel, 'linking the nodes in order loops the camera and closes the panel');
  await p.close(); p = await open();
  const saved = await p.evaluate(() => ({ best: window.__sp.save.best, unlocked: window.__sp.unlocked(), sub: document.querySelector('#titleSub').textContent }));
  check(saved.best['service-entrance'] && saved.best['service-entrance'].stars >= 1 && saved.unlocked >= 2, `ratings and unlocks persist across a reload (${JSON.stringify(saved.best)}, "${saved.sub}")`);
  const fps = await p.evaluate(async () => { const w = window.__sp; w.resume(); await new Promise((r) => setTimeout(r, 400)); w.fps(); await new Promise((r) => setTimeout(r, 3000)); return w.fps(); });
  console.log(`     headless software-GL frame rate at 480×320, lowest quality, title demo: ${fps.toFixed(1)} fps`);
  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close(); server.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; server.close(); });
