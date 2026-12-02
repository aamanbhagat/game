// Play test for Seesaw Bomb, through the game's ?debug hook (file:// URL, no server).
// 1. Physics: every round layout, several seeds, 10 minutes of random button mashing each
//    (fuses ignored). Fails on NaN, a bomb off the plank, the plank past its stops, or two
//    bombs overlapping.
// 2. Both buttons at once: pure physics, then real keys (A + L held together) and two real
//    touch points (left and right half) at the same time.
// 3. Rounds always end, the bomb's side decides the loser, scores add up, matches stop at 5.
// 4. The computer (Easy, Normal, Hard) against a scripted player: each level wins some and
//    loses some, and harder levels win more.
// 5. A full two-player match played with real key presses, then pause/resume and Play again.
// Usage: node tools/seesaw-bomb-test.cjs
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const URL = pathToFileURL(path.join(__dirname, '../games-src/seesaw-bomb/index.html')).href + '?debug';
let failed = 0;
const check = (ok, msg) => { console.log((ok ? '  ok   ' : '  FAIL ') + msg); if (!ok) failed++; };

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const watch = (page) => {
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  };
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  watch(page);
  await page.goto(URL);
  await page.waitForFunction(() => window.__sb);

  // ---- 1. physics stability ----
  console.log('1. Physics stability');
  const phys = await page.evaluate(() => {
    const sb = window.__sb, DT = sb.DT, out = { sims: 0, seconds: 0, bad: [], maxS: 0, maxTh: 0 };
    sb.ROUNDS.forEach((cfg, ri) => {
      for (let seed = 1; seed <= 3; seed++) {
        const w = sb.newWorld(cfg, seed * 977 + ri), R = sb.rng(seed * 31 + ri);
        let l = false, r = false, next = 0;
        const N = Math.round(600 / DT);
        for (let i = 0; i < N; i++) {
          if (w.time >= next) { l = R() < 0.5; r = R() < 0.5; next = w.time + 0.05 + R() * 1.2; }
          sb.physStep(w, l, r, DT);
          let msg = null;
          if (!Number.isFinite(w.th) || !Number.isFinite(w.om)) msg = 'plank NaN';
          else if (Math.abs(w.th) > w.tmax + 1e-9) msg = 'plank past stop ' + w.th;
          const act = w.bombs.filter(b => !b.gone);
          for (const b of act) {
            if (!Number.isFinite(b.s) || !Number.isFinite(b.v)) msg = 'bomb NaN';
            else if (Math.abs(b.s) > w.lim + 1e-6) msg = 'bomb off plank ' + b.s.toFixed(2);
            out.maxS = Math.max(out.maxS, Math.abs(b.s) / w.lim);
          }
          if (act.length === 2 && Math.abs(act[0].s - act[1].s) < 2 * sb.PH.R - 0.5) msg = 'bombs overlap ' + Math.abs(act[0].s - act[1].s).toFixed(2);
          if (w.st.some(x => x < 0 || x > 1)) msg = 'puff out of range';
          out.maxTh = Math.max(out.maxTh, Math.abs(w.th) / w.tmax);
          if (msg) { out.bad.push(`round ${ri + 1} seed ${seed} t=${w.time.toFixed(2)}: ${msg}`); break; }
        }
        out.sims++; out.seconds += w.time;
      }
    });
    return out;
  });
  console.log(`  ${phys.sims} simulations, ${Math.round(phys.seconds)} s of game time; bombs reached ${(phys.maxS * 100).toFixed(0)}% of the plank, plank ${(phys.maxTh * 100).toFixed(0)}% of its stop`);
  phys.bad.slice(0, 5).forEach((b) => console.log('    ' + b));
  check(phys.bad.length === 0, 'no NaN, bombs stay on the plank, no overlap, plank within its stops');
  check(phys.maxS > 0.99 && phys.maxTh > 0.99, 'bombs reach the ends and the plank reaches its stops');

  // ---- 2. both buttons at once ----
  console.log('2. Both players pressing at once');
  const both = await page.evaluate(() => {
    const sb = window.__sb, w = sb.newWorld(sb.ROUNDS[0], 5);
    w.bombs[0].s = 0; for (let i = 0; i < Math.round(1 / sb.DT); i++) sb.physStep(w, true, true, sb.DT);
    const level = { hold: w.hold.slice(), th: w.th };
    const w2 = sb.newWorld(sb.ROUNDS[0], 5); w2.bombs[0].s = 0;
    for (let i = 0; i < Math.round(0.6 / sb.DT); i++) sb.physStep(w2, true, false, sb.DT);
    const leftOnly = w2.th;
    return { level, leftOnly };
  });
  check(both.level.hold[0] && both.level.hold[1] && Math.abs(both.level.th) < 0.03, `both held in physics: plank stays level (th ${both.level.th.toFixed(3)})`);
  check(both.leftOnly > 0.2, `left alone tips the plank its way (th ${both.leftOnly.toFixed(3)})`);
  await page.evaluate(() => window.__sb.start('duo', { seed: 9, manual: false }));
  await page.waitForFunction(() => window.__sb.state === 'play', null, { timeout: 5000 });
  await page.keyboard.down('a'); await page.keyboard.down('l');
  await page.waitForTimeout(400);
  const keysBoth = await page.evaluate(() => ({ held: window.__sb.held, hold: window.__sb.world.hold.slice(), th: window.__sb.world.th }));
  await page.keyboard.up('a'); await page.keyboard.up('l');
  check(keysBoth.held[0] && keysBoth.held[1] && keysBoth.hold[0] && keysBoth.hold[1], 'real keys A + L held together: both players lifting');
  await page.keyboard.down('ShiftLeft'); await page.waitForTimeout(200);
  const shiftL = await page.evaluate(() => window.__sb.held);
  await page.keyboard.up('ShiftLeft'); await page.keyboard.down('ShiftRight'); await page.waitForTimeout(200);
  const shiftR = await page.evaluate(() => window.__sb.held);
  await page.keyboard.up('ShiftRight');
  check(shiftL[0] && !shiftL[1] && shiftR[1] && !shiftR[0], 'Left Shift lifts left, Right Shift lifts right');

  // multi-touch on a phone-sized touch page
  const tctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const tpage = await tctx.newPage(); watch(tpage);
  await tpage.goto(URL);
  await tpage.waitForFunction(() => window.__sb);
  await tpage.evaluate(() => window.__sb.start('duo', { seed: 4, manual: false }));
  await tpage.waitForFunction(() => window.__sb.state === 'play', null, { timeout: 5000 });
  const geo = await tpage.evaluate(() => {
    const v = document.getElementById('view').getBoundingClientRect(), pl = document.getElementById('padL').getBoundingClientRect(), pr = document.getElementById('padR').getBoundingClientRect();
    return { v: [v.left, v.top, v.width, v.height], pl: [pl.left + pl.width / 2, pl.top + pl.height / 2, pl.height, pl.width], pr: [pr.left + pr.width / 2, pr.top + pr.height / 2, pr.height] };
  });
  check(geo.pl[2] >= 44 && geo.pr[2] >= 44 && geo.pl[3] >= 44, `touch pads are big enough (${Math.round(geo.pl[3])}x${Math.round(geo.pl[2])} px)`);
  const cdp = await tctx.newCDPSession(tpage);
  const [vx, vy, vw, vh] = geo.v;
  const pts = [{ x: vx + vw * 0.2, y: vy + vh * 0.5, id: 1 }, { x: vx + vw * 0.8, y: vy + vh * 0.5, id: 2 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pts[0]] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts });
  await tpage.waitForTimeout(300);
  const t2 = await tpage.evaluate(() => ({ held: window.__sb.held, hold: window.__sb.world.hold.slice() }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [pts[0]] });
  await tpage.waitForTimeout(150);
  const t1 = await tpage.evaluate(() => window.__sb.held);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await tpage.waitForTimeout(150);
  const t0 = await tpage.evaluate(() => window.__sb.held);
  check(t2.held[0] && t2.held[1] && t2.hold[0] && t2.hold[1], 'two fingers on the game (left and right half): both lifting');
  check(!t1[0] && t1[1] && !t0[0] && !t0[1], 'lifting one finger releases only that side; then both released');
  const padPts = [{ x: geo.pl[0], y: geo.pl[1], id: 3 }, { x: geo.pr[0], y: geo.pr[1], id: 4 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: padPts });
  await tpage.waitForTimeout(300);
  const tp = await tpage.evaluate(() => ({ held: window.__sb.held, on: [...document.querySelectorAll('.pad.on')].length }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  check(tp.held[0] && tp.held[1] && tp.on === 2, 'both Hold buttons pressed at once: both lifting, both buttons lit');
  await tctx.close();

  // ---- 3. rounds end, scoring, match end ----
  console.log('3. Rounds, scoring and match end');
  const sc = await page.evaluate(() => {
    const sb = window.__sb, res = { matches: 0, rounds: 0, longest: 0, bad: [], ends: {} };
    for (let m = 0; m < 30; m++) {
      sb.start('duo', { seed: 1000 + m });
      const R = sb.rng(m + 7); let next = 0, l = false, r = false, roundT = 0, prev = 'intro', g = 0, lastScore = [0, 0];
      while (sb.state !== 'over' && g++ < 400000) {
        const w = sb.world;
        if (w.time >= next) { l = R() < 0.5; r = R() < 0.5; next = w.time + 0.05 + R() * 0.8; }
        sb.input.L = l; sb.input.R = r;
        const pre = w.bombs.map(b => ({ s: b.s, gone: b.gone }));
        sb.step(sb.DT, true);
        if (sb.state === 'play') roundT += sb.DT;
        if (sb.state === 'pop' && prev === 'play') {
          res.rounds++; res.longest = Math.max(res.longest, roundT);
          const idx = sb.world.bombs.findIndex((b, i) => b.gone && !pre[i].gone);
          const side = pre[idx].s < 0 ? 0 : 1, sc = sb.score;
          if (sb.loser !== side) res.bad.push(`match ${m}: bomb popped at s=${pre[idx].s.toFixed(1)} but loser ${sb.loser}`);
          const exp = lastScore.slice(); exp[1 - side]++;
          if (sc[0] !== exp[0] || sc[1] !== exp[1]) res.bad.push(`match ${m}: score ${sc} expected ${exp}`);
          if (roundT > (sb.world.bombs.length > 1 ? 15 : 12) + 0.05) res.bad.push(`round lasted ${roundT.toFixed(2)} s`);
          lastScore = sc; roundT = 0;
        }
        prev = sb.state;
      }
      const s = sb.score;
      if (sb.state !== 'over') res.bad.push(`match ${m} did not end`);
      if (Math.max(...s) !== 5 || Math.min(...s) > 4) res.bad.push(`match ${m} ended ${s}`);
      if (s[0] + s[1] !== sb.round + 1) res.bad.push(`match ${m}: ${s} after ${sb.round + 1} rounds`);
      res.ends[s.join('-')] = (res.ends[s.join('-')] || 0) + 1;
      res.matches++;
    }
    const ov = document.getElementById('pOver');
    res.panel = !ov.hidden && !document.getElementById('ov').hidden ? document.getElementById('overScore').textContent : null;
    return res;
  });
  console.log(`  ${sc.matches} random matches, ${sc.rounds} rounds, longest round ${sc.longest.toFixed(1)} s; final scores ${JSON.stringify(sc.ends)}`);
  sc.bad.slice(0, 5).forEach((b) => console.log('    ' + b));
  check(sc.bad.length === 0, 'every round ends within its fuse, the bomb\'s side loses, scores add up, matches end at 5');
  check(!!sc.panel, `match-over panel shows the score (${sc.panel})`);

  // ---- 4. computer vs a scripted player ----
  console.log('4. Computer opponent vs a scripted player (30 matches per level)');
  const cpu = await page.evaluate(() => {
    const sb = window.__sb, out = {};
    for (const m of ['easy', 'normal', 'hard']) {
      let cw = 0, rw = [0, 0];
      for (let k = 0; k < 30; k++) {
        sb.start(m, { seed: 300 + k }); let cd = 0, hold = false, g = 0;
        while (sb.state !== 'over' && g++ < 400000) {
          cd -= sb.DT;
          if (cd <= 0) { cd = 0.2; const w = sb.world; let d = -1e9; for (const x of w.bombs) if (!x.gone) d = Math.max(d, -(x.s + x.v * 0.2)); hold = d > -10 || w.th < -0.07; }
          sb.input.L = hold; sb.step(sb.DT, true);
        }
        const s = sb.score; rw[0] += s[0]; rw[1] += s[1]; if (s[1] > s[0]) cw++;
      }
      out[m] = { matches: cw, roundsCpu: rw[1], roundsPlayer: rw[0] };
    }
    return out;
  });
  for (const [m, r] of Object.entries(cpu)) console.log(`  ${m.padEnd(6)} computer won ${r.matches}/30 matches, rounds ${r.roundsCpu} computer vs ${r.roundsPlayer} player`);
  const share = (r) => r.roundsCpu / (r.roundsCpu + r.roundsPlayer);
  check(Object.values(cpu).every((r) => r.roundsCpu > 0 && r.roundsPlayer > 0), 'every level wins some rounds and loses some');
  check(cpu.easy.matches > 0 && cpu.easy.matches < 30 && cpu.normal.matches > 0 && cpu.normal.matches < 30, 'Easy and Normal each win some matches and lose some');
  check(share(cpu.easy) < share(cpu.normal) && share(cpu.normal) < share(cpu.hard), 'harder levels win a bigger share of rounds');

  // ---- 5. a full match through real keys ----
  console.log('5. Full two-player match with real key presses');
  const kpage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  watch(kpage);
  await kpage.goto(URL);
  await kpage.waitForFunction(() => window.__sb);
  await kpage.click('#modes [data-mode="duo"]');
  await kpage.evaluate(() => { window.__sb.timeScale = 4; });
  const t0k = Date.now(); const down = { a: false, l: false }; let paused = false;
  while (Date.now() - t0k < 90000) {
    const st = await kpage.evaluate(() => { const sb = window.__sb, w = sb.world; const b = w.bombs.filter(x => !x.gone); return { state: sb.state, s: b.length ? Math.min(...b.map(x => x.s)) : 0, smax: b.length ? Math.max(...b.map(x => x.s)) : 0, round: sb.round }; });
    if (st.state === 'over') break;
    if (!paused && st.round === 1 && st.state === 'play') {
      paused = true;
      await kpage.keyboard.press('p');
      const p1 = await kpage.evaluate(() => [window.__sb.state, !document.getElementById('pPause').hidden]);
      await kpage.waitForTimeout(150);
      const tA = await kpage.evaluate(() => window.__sb.world.time);
      await kpage.waitForTimeout(300);
      const tB = await kpage.evaluate(() => window.__sb.world.time);
      await kpage.keyboard.press('p');
      const p2 = await kpage.evaluate(() => window.__sb.state);
      check(p1[0] === 'paused:play' && p1[1] && tA === tB && p2 === 'play', 'P pauses (time stops, panel shows) and P resumes');
    }
    // the left player plays well; the right player only reacts to a bomb deep on their side
    const want = { a: st.state === 'play' && st.s < 10, l: st.state === 'play' && st.smax > 120 };
    for (const k of ['a', 'l']) if (want[k] !== down[k]) { down[k] = want[k]; await (want[k] ? kpage.keyboard.down(k) : kpage.keyboard.up(k)); }
    await kpage.waitForTimeout(25);
  }
  for (const k of ['a', 'l']) if (down[k]) await kpage.keyboard.up(k);
  const fin = await kpage.evaluate(() => ({ state: window.__sb.state, score: window.__sb.score, panel: !document.getElementById('pOver').hidden, title: document.getElementById('overTitle').textContent, focus: document.activeElement && document.activeElement.id }));
  console.log(`  finished in ${((Date.now() - t0k) / 1000).toFixed(0)} s real time: ${fin.score.join('-')}, "${fin.title}"`);
  check(fin.state === 'over' && fin.panel && Math.max(...fin.score) === 5, 'the match ends at 5 with the result panel');
  check(fin.focus === 'againBtn', 'focus moves to Play again');
  await kpage.keyboard.press('Enter');
  await kpage.waitForTimeout(200);
  const again = await kpage.evaluate(() => ({ state: window.__sb.state, score: window.__sb.score, ov: document.getElementById('ov').hidden }));
  check(again.state === 'intro' && again.score.join() === '0,0' && again.ov, 'Enter on Play again starts a fresh match');

  check(errors.length === 0, 'no page or console errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll checks passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
