// Past Selves test, through the game's ?debug hook (file:// URL, no server).
// 1. Level data: at least 30 levels, one start and one door each, par <= max <= 4, and a
//    gentle curve (par never goes down from one level to the next, and covers 1, 2, 3 and 4).
// 2. Every level has a stored solution below: one run-length input log per self
//    ("mask:ticks", mask 1 left, 2 right, 4 jump). Each is checked through the real engine:
//    it wins with exactly par selves, no shorter prefix of the selves wins, and no past self
//    hits a paradox, i.e. every echo replays exactly the path it recorded.
// 3. Determinism: each solution is simulated twice and compared tick by tick.
// 4. Spot check of the claimed minimum: for several par-2 levels an exhaustive search over a
//    single self (inputs held for 4 ticks, every reachable state) never reaches the door.
// 5. The same solutions are played through the game's own run / rewind flow; each level must
//    end in 'won', and the saved progress (fewest selves, fastest time) must survive a reload.
// 6. UI: start panel, level select (32 buttons, locked ones disabled), keyboard play in the
//    real-time loop (move, rewind, undo), a forced paradox (echo freezes), no page errors.
// Usage: node tools/past-selves-test.cjs
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');
const fs = require('fs');

const FILE = path.join(__dirname, '../games-src/past-selves/index.html');
const URL = pathToFileURL(FILE).href + '?debug';
const SOL = {
  1: ["2:34 6:16 2:37 6:16 0:7 4:1 6:15 2:29"],
  2: ["4:1 6:16 2:4 0:3 4:1 6:15 2:25 6:16 2:23 6:16 2:28"],
  3: ["2:82 1:14 5:1 6:15 2:71"],
  4: ["2:20","2:153"],
  5: ["2:99","2:89 6:10 4:6 0:12 4:1 6:15 2:45"],
  6: ["2:148","2:20 0:237 1:15"],
  7: ["2:30 0:150 1:30","2:94 0:95 2:59"],
  8: ["2:30","2:75 1:16 5:1 6:15 2:89"],
  9: ["2:99 0:61 4:16","2:87 6:12 4:4 0:70 4:1 6:15 2:22"],
  10: ["1:158","1:69 0:198 1:32 5:9 1:43"],
  11: ["1:58 5:7 4:9 0:12 4:1 5:15 1:21","2:139"],
  12: ["2:30","2:153"],
  13: ["4:1 6:16 2:9 6:1 5:15 1:7 5:1 6:15 2:32","2:60","2:153"],
  14: ["1:40","0:60 1:89","1:128 0:145 1:25"],
  15: ["2:40","2:30 6:10 4:6 0:12 4:1 6:15 2:11","2:30 6:10 4:6 0:12 4:1 6:15 2:31 0:13 2:73"],
  16: ["2:20","1:60","2:84"],
  17: ["1:60 0:90 4:16","1:45 5:10 4:6 0:102 4:1 5:15 1:9 0:1","2:230"],
  18: ["2:30","2:30 6:16 2:10","2:72 6:16 2:69"],
  19: ["2:20","2:119","2:153"],
  20: ["0:120 2:30","2:88","2:88 0:126 4:16 0:12 4:1 6:15 2:45"],
  21: ["2:20 0:150 1:20","2:50","2:94 0:85 2:59"],
  22: ["1:60 0:90 4:16 0:15 2:80","1:45 5:10 4:6 0:102 4:1 5:15 1:9 0:1","2:211"],
  23: ["2:40","2:60","2:15 6:10 4:6 0:7 4:1 6:15 2:10 6:1 5:15 1:17","2:153"],
  24: ["1:30 0:13","1:17 5:16 1:37","2:91","2:125"],
  25: ["0:100 1:60","2:89","2:19 0:249 2:50","2:19 0:249 1:76"],
  26: ["1:30","1:15 5:10 4:6 0:12 4:1 5:15 1:11","1:15 5:10 4:6 0:12 4:1 5:15 1:31","2:116"],
  27: ["2:20","0:150 2:168","2:137 0:255 2:21","2:137 0:255 1:37"],
  28: ["1:43 5:10 4:6 0:12 4:1 5:15 1:11","2:20","2:30","2:105"],
  29: ["2:20 0:100 1:20","2:10 6:10 4:6 0:7","2:50","2:79 0:50 2:74"],
  30: ["1:20 0:130 4:16 0:15 2:50","1:5 5:10 4:6 0:142 4:1 5:15 1:10","0:240 2:23 6:7 4:9 0:12 4:1 6:15 2:1 0:6","0:330 2:23 6:7 4:9 0:12 4:1 6:15 2:21 0:13 2:54"],
  31: ["0:150 2:30","2:88","2:88 0:156 4:16 0:12 4:1 6:15 2:11","2:88 0:156 4:16 0:12 4:1 6:15 2:45"],
  32: ["2:20 0:130 4:16 0:15 1:119","2:6 6:14 4:2 0:141 4:1 6:15 2:17","1:20 0:389 2:20","1:20 0:389 1:73"],
};
const MINCHECK = [4, 5, 7, 9, 12, 17];

let fails = 0;
const ok = (cond, msg) => { if (!cond) { fails++; console.log('  FAIL', msg); } return cond; };

(async () => {
  const t0 = Date.now();
  const size = fs.statSync(FILE).size;
  console.log('size', size, 'bytes');
  ok(size < 120 * 1024, 'file under 120 KB');
  const html = fs.readFileSync(FILE, 'utf8');
  ok(!/https?:\/\/(?!www\.w3\.org)/.test(html.replace(/<!--[\s\S]*?-->/g, '')), 'no external URLs in the game file');

  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(URL);
  await page.waitForFunction(() => window.__ps);

  // 1-3: data, solutions, determinism
  const res = await page.evaluate((SOL) => {
    const E = window.__ps.E, out = { n: E.LEVELS.length, levels: [], errors: [] };
    let prevPar = 0;
    const pars = new Set();
    E.LEVELS.forEach((L, i) => {
      const n = i + 1, r = { n, name: L.name, par: L.par, max: L.max };
      if (!L.start || !L.door) out.errors.push(n + ': missing start or door');
      if (!(L.par >= 1 && L.par <= L.max && L.max <= 4)) out.errors.push(n + ': bad par/max ' + L.par + '/' + L.max);
      if (L.par < prevPar) out.errors.push(n + ': par goes down');
      prevPar = L.par; pars.add(L.par);
      const sol = SOL[n];
      if (!sol) { out.errors.push(n + ': no stored solution'); out.levels.push(r); return; }
      const logs = sol.map(E.dec);
      const a = E.simulate(i, logs), b = E.simulate(i, logs);
      r.won = a.won; r.selves = logs.length; r.tick = a.tick; r.paradox = a.paradox;
      if (!a.won) out.errors.push(n + ': stored solution does not win');
      if (logs.length !== L.par) out.errors.push(n + ': solution uses ' + logs.length + ' selves, par ' + L.par);
      if (a.paradox) out.errors.push(n + ': solution has a paradox');
      if (a.key !== b.key) out.errors.push(n + ': two simulations ended differently');
      for (let k = 1; k < logs.length; k++) if (E.simulate(i, logs.slice(0, k), { tail: 600 }).won) out.errors.push(n + ': already won with ' + k + ' selves');
      // lock-step determinism: two worlds fed the same inputs agree on every tick
      const tr = [];
      for (let k = 0; k < logs.length; k++) {
        const w1 = E.world(L, logs.slice(0, k), tr), w2 = E.world(L, logs.slice(0, k), tr);
        for (let t = 0; t < logs[k].length; t++) { E.step(w1, logs[k][t]); E.step(w2, logs[k][t]); if (E.key(w1) !== E.key(w2)) { out.errors.push(n + ': worlds diverged at self ' + (k + 1) + ' tick ' + t); break; } }
        // every echo followed its own recording exactly in this run
        w1.bodies.forEach(bd => { if (!bd.pres && bd.par) out.errors.push(n + ': echo ' + (bd.i + 1) + ' diverged in run ' + (k + 1)); });
        tr.push(w1.trace.slice());
      }
      out.levels.push(r);
    });
    if (![1, 2, 3, 4].every(p => pars.has(p))) out.errors.push('pars do not cover 1..4');
    return out;
  }, SOL);
  console.log('levels', res.n);
  ok(res.n >= 30, 'at least 30 levels');
  for (const r of res.levels) console.log(`  L${String(r.n).padStart(2)} ${r.name.padEnd(20)} par ${r.par} max ${r.max}  ${r.won ? 'solved' : 'NOT SOLVED'} with ${r.selves} in ${(r.tick / 60).toFixed(2)} s`);
  res.errors.forEach(e => ok(false, e));
  ok(res.levels.filter(r => r.won).length === res.n, 'every level solved by its stored solution');

  // 4: claimed minimum spot checks (one self cannot win)
  for (const n of MINCHECK) {
    const r = await page.evaluate((n) => {
      const E = window.__ps.E, L = E.LEVELS[n - 1], w = E.world(L, [], null), ACT = [0, 1, 2, 4, 5, 6], K = 4, CAP = 300000;
      const seen = new Set(), strip = k => k.slice(k.indexOf(',') + 1);
      let fr = [E.snap(w)], states = 0; seen.add(strip(E.key(w)));
      while (fr.length) {
        const nf = [];
        for (const s of fr) for (const a of ACT) {
          E.restore(w, s); let alive = true;
          for (let i = 0; i < K; i++) { E.step(w, a); if (w.won) return { won: true, states }; if (w.dead) { alive = false; break; } }
          if (!alive || w.tick >= L.limit) continue;
          const k = strip(E.key(w)); if (seen.has(k)) continue;
          seen.add(k); if (++states > CAP) return { won: false, states, capped: true };
          nf.push(E.snap(w));
        }
        fr = nf;
      }
      return { won: false, states };
    }, n);
    console.log(`  min check L${n}: one self ${r.won ? 'CAN win' : 'cannot win'} (${r.states} states searched${r.capped ? ', capped' : ', exhaustive'})`);
    ok(!r.won, `L${n} should need more than one self`);
  }

  // 5: play every solution through the game's own run/rewind flow
  const flow = await page.evaluate((SOL) => {
    const ps = window.__ps, E = ps.E, out = [];
    try { localStorage.clear(); } catch (e) { /* ignore */ }
    for (let i = 0; i < E.LEVELS.length; i++) {
      const logs = SOL[i + 1].map(E.dec);
      ps.load(i);
      for (let k = 0; k < logs.length - 1; k++) { ps.play(logs[k]); ps.rewind(); }
      let ph = ps.play(logs[logs.length - 1]);
      for (let t = 0; t < 120 && ph === 'run'; t++) ph = ps.play([0]);
      out.push({ n: i + 1, phase: ph, selves: ps.selves.length + 1, paradox: ps.w.bodies.filter(b => b.par).length });
    }
    return { out, prog: JSON.parse(localStorage.getItem('past-selves:prog') || '{}') };
  }, SOL);
  for (const r of flow.out) { ok(r.phase === 'won', `game flow L${r.n} ended in ${r.phase}`); ok(!r.paradox, `game flow L${r.n} had a paradox`); }
  ok(Object.keys(flow.prog).length === res.n, 'progress saved for every level');
  ok(Object.entries(flow.prog).every(([k, v]) => v.s === res.levels[k - 1].par && v.t > 0), 'saved best selves equal par');
  console.log('game flow: ' + flow.out.filter(r => r.phase === 'won').length + ' of ' + flow.out.length + ' won through run/rewind');

  // reload: progress persists, level select reflects it
  await page.reload(); await page.waitForFunction(() => window.__ps);
  const sel = await page.evaluate(() => { document.querySelector('#chooseBtn').click(); const b = [...document.querySelectorAll('#levels .lv')]; return { n: b.length, disabled: b.filter(x => x.disabled).length, stars: b.filter(x => x.textContent.includes('★')).length, summary: document.querySelector('#lvSummary').textContent }; });
  console.log('after reload:', sel.summary);
  ok(sel.n === res.n && sel.disabled === 0 && sel.stars === res.n, 'level select after reload shows every level solved at par');

  // 6: fresh storage UI and real-time keyboard play
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForFunction(() => window.__ps);
  const ui = await page.evaluate(() => { document.querySelector('#chooseBtn').click(); const b = [...document.querySelectorAll('#levels .lv')]; return { enabled: b.filter(x => !x.disabled).length, visible: !document.querySelector('#pLevels').hidden }; });
  ok(ui.visible && ui.enabled === 3, 'fresh start: level select open with 3 levels unlocked (got ' + ui.enabled + ')');
  await page.click('#levels .lv >> nth=0');
  ok(await page.evaluate(() => window.__ps.phase === 'wait' && document.querySelector('#ov').hidden), 'clicking level 1 starts it');
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(600); await page.keyboard.up('ArrowRight');
  const mv = await page.evaluate(() => ({ phase: window.__ps.phase, tick: window.__ps.w.tick, x: window.__ps.w.me.x, sx: window.__ps.E.LEVELS[0].start.x }));
  ok(mv.phase === 'run' && mv.tick > 10 && mv.x > mv.sx + 300, 'keyboard moves the present self in real time');
  await page.keyboard.press('Space'); await page.waitForTimeout(120);
  ok(await page.evaluate(() => window.__ps.w.me.y < window.__ps.E.LEVELS[0].start.y), 'space jumps');
  // rewind and undo on a two-self level
  await page.evaluate(() => { window.__ps.load(3); window.__ps.auto(true); });
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(400); await page.keyboard.up('ArrowRight');
  await page.keyboard.press('KeyX'); await page.waitForTimeout(1100);
  const rw = await page.evaluate(() => ({ selves: window.__ps.selves.length, phase: window.__ps.phase, self: document.querySelector('#sSelf').textContent }));
  ok(rw.selves === 1 && rw.phase === 'wait' && rw.self === '2/2', 'X rewinds to self 2 (' + JSON.stringify(rw) + ')');
  await page.keyboard.press('Backspace'); await page.waitForTimeout(100);
  ok(await page.evaluate(() => window.__ps.selves.length === 0), 'Backspace undoes the past self');
  // pause via P and resume
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(200); await page.keyboard.up('ArrowRight');
  await page.keyboard.press('KeyP');
  ok(await page.evaluate(() => window.__ps.phase === 'paused' && !document.querySelector('#pPause').hidden), 'P pauses');
  await page.keyboard.press('KeyP');
  ok(await page.evaluate(() => window.__ps.phase === 'run' || window.__ps.phase === 'wait'), 'P resumes');
  // forced paradox on Two Hands: self 1 pushes the crate and then waits at the shut gate;
  // self 2 stands on the gate's plate, so self 1 walks on through the gate: it can no
  // longer follow its recording, so it must shimmer and freeze.
  const par = await page.evaluate((s1) => {
    const ps = window.__ps, E = ps.E;
    ps.load(7); ps.play(E.dec(s1).slice(0, 600)); ps.rewind();
    const go = []; for (let i = 0; i < 31; i++) go.push(2); for (let i = 0; i < 300; i++) go.push(0);
    ps.play(go);
    const e = ps.w.bodies[0], x1 = e.x; ps.play([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    return { par: e.par, frozen: e.x === x1, chan: ps.w.chan[0], phase: ps.phase };
  }, SOL[8][1]);
  ok(par.par === 1 && par.frozen && par.chan === 1, 'a disturbed past self shows a paradox and freezes (' + JSON.stringify(par) + ')');
  // help dialog opens and pauses
  await page.click('#helpBtn');
  ok(await page.evaluate(() => document.querySelector('#help').open), 'help dialog opens');
  await page.keyboard.press('Escape');

  console.log('page errors', errs.length ? errs : 'none');
  ok(!errs.length, 'no page or console errors');
  await browser.close();
  console.log((fails ? fails + ' FAILED' : 'all passed') + ' in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s');
  process.exitCode = fails ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
