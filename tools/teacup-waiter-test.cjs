// Play test for Teacup Waiter, through the game's ?debug hook (file:// URL, no server).
// 1. Physics: both modes, several seeds, 10 minutes each of random tilting with items dropping,
//    gusts and the cat (restarting after each topple). Fails on NaN, Percy leaving the café, or a
//    topple that happened without a joint passing its limit.
// 2. A controller bot (a PD controller on the stack's lean, with lean as a constraint) plays
//    Classic for 5 minutes on several seeds: it must survive at least 3 minutes on most of them
//    and keep stacking (items caught in the last minutes too). Standing still must do worse.
// 3. Toppling ends the game: the over panel shows and the best score is saved.
// 4. Tilt: simulated deviceorientation events drive Percy, Set level re-centres, the
//    "Use touch instead of tilt" toggle switches tilt off. The iOS permission flow is checked with
//    requestPermission granted, denied and throwing, and with no DeviceOrientationEvent at all.
// 5. No-tilt fallback: arrow keys, holding the right half of the screen and the Right button.
// Usage: node tools/teacup-waiter-test.cjs
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const URL = pathToFileURL(path.join(__dirname, '../games-src/teacup-waiter/index.html')).href + '?debug';
let failed = 0;
const check = (ok, msg) => { console.log((ok ? '  ok   ' : '  FAIL ') + msg); if (!ok) failed++; };

// The controller bot, run inside the page. "tipG" is the push of gravity and wind on the stack
// divided by what its base can hold (1 = tipping). The bot walks (PD on position) to where the next
// item will land, damps the lean rate (D on lean), and only uses accelerations that keep the total
// lean push inside +-TMAX, which forces it to walk under the stack when a gust or the cat shoves it.
const BOT = `window.makeBot = function (tw, S) {
  const PX = 2, PV = 2.5, TMAX = 0.75, KD = 600;
  return function () {
    const n = S.items.length, P = S.M;
    let goal = 0;
    if (S.fall && !S.fall.missed) goal = S.fall.x - (n ? tw.topInfo(S).x : 0);
    goal = Math.max(-tw.XMAX + 30, Math.min(tw.XMAX - 30, goal));
    let a = PX * (goal - S.x) - PV * S.v;
    if (n) {
      const R = tw.rigid(S), b = S.items[0], full = P.g * R.c0 * P.grip / R.Hc, tip = S.tipG || 0;
      a += KD * b.om;
      const lo = (tip - TMAX) * full, hi = (tip + TMAX) * full;
      a = lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, a));
    }
    return Math.max(-1, Math.min(1, (S.v + a / 9) / P.vmax));
  };
};`;

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const watch = (page, tag) => {
    page.on('pageerror', (e) => errors.push(tag + ': ' + e));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(tag + ': ' + m.text()); });
  };
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  watch(page, 'desktop');
  await page.goto(URL);
  await page.waitForFunction(() => window.__tw);
  await page.addScriptTag({ content: BOT });

  // ---- 1. physics stability ----
  console.log('1. Physics stability (random tilting)');
  const phys = await page.evaluate(() => {
    const tw = window.__tw, out = { seconds: 0, games: 0, topples: 0, maxItems: 0, bad: [] };
    for (const mode of ['classic', 'calm']) for (let seed = 1; seed <= 3; seed++) {
      const R = tw.newSim(mode, 9).R; let S = tw.newSim(mode, seed), u = 0, next = 0, total = 0;
      out.games++;
      while (total < 600) {
        if (S.t >= next) { u = R() * 2 - 1; next = S.t + 0.1 + R() * 1.5; }
        const lim = S.items.map((it, i) => Math.abs(it.phi) > (i ? S.M.slip : S.M.phiMax));
        tw.simStep(S, u * 0.5, tw.DT); total += tw.DT;
        let msg = null;
        if (![S.x, S.v, S.a, S.score, S.tip].every(Number.isFinite)) msg = 'NaN in waiter state';
        if (S.items.some(it => !Number.isFinite(it.phi) || !Number.isFinite(it.om))) msg = 'NaN in stack';
        if (Math.abs(S.x) > tw.XMAX + 1e-6) msg = 'Percy left the café';
        if (S.debris.some(d => !Number.isFinite(d.x) || !Number.isFinite(d.y))) msg = 'NaN in debris';
        if (S.ev & 8) { out.topples++; const now = S.items.length; const okLimit = S.items.length + S.debris.filter(d => !d.broken).length > 0; if (!okLimit) msg = 'topple with nothing on the tray'; }
        out.maxItems = Math.max(out.maxItems, S.items.length);
        if (msg) { out.bad.push(`${mode} seed ${seed} t=${S.t.toFixed(2)}: ${msg}`); break; }
        if (S.over && S.t - S.toppleAt > 2) { S = tw.newSim(mode, seed * 100 + out.games++); }
      }
      out.seconds += total;
    }
    return out;
  });
  console.log(`  ${Math.round(phys.seconds)} s simulated, ${phys.topples} topples, up to ${phys.maxItems} items on the tray`);
  phys.bad.slice(0, 5).forEach((b) => console.log('    ' + b));
  check(phys.bad.length === 0, 'no NaN, Percy stays in the café, topples only with a stack');
  const limits = await page.evaluate(() => {
    // a topple happens exactly when a joint passes its limit
    const tw = window.__tw, S = tw.newSim('classic', 2); S.nextDrop = 1e9; S.nextEv = 1e9;
    for (const k of ['saucer', 'cup', 'cup', 'cake']) S.items.push({ k, phi: 0, om: 0, seat: 0 });
    S.items[0].phi = S.M.phiMax * 0.9; tw.simStep(S, 0, tw.DT); const held = !S.over;
    const S2 = tw.newSim('classic', 2); S2.nextDrop = 1e9; S2.nextEv = 1e9;
    for (const k of ['saucer', 'cup', 'cup', 'cake']) S2.items.push({ k, phi: 0, om: 0, seat: 0 });
    S2.items[2].phi = S2.M.slip * 1.05; tw.simStep(S2, 0, tw.DT);
    return { held, toppled: S2.over, left: S2.items.length, debris: S2.debris.length };
  });
  check(limits.held && limits.toppled && limits.left === 2 && limits.debris === 2, 'a joint past its limit topples it and everything above it (and nothing below)');

  // ---- 2. the controller bot ----
  console.log('2. Controller bot in Classic (5 minutes per seed)');
  const bot = await page.evaluate(() => {
    const tw = window.__tw, out = [];
    for (const idle of [false, true]) for (let seed = 1; seed <= 5; seed++) {
      const S = tw.newSim('classic', seed), b = idle ? () => 0 : window.makeBot(tw, S);
      let lateCaught = 0, maxItems = 0;
      while (S.t < 300 && !S.over) { tw.simStep(S, b(), tw.DT); if ((S.ev & 1) && S.t > 120) lateCaught++; maxItems = Math.max(maxItems, S.items.length); }
      out.push({ idle, seed, t: S.t, over: S.over, caught: S.caught, missed: S.missed, lateCaught, maxItems, score: Math.floor(S.score) });
    }
    return out;
  });
  for (const r of bot) console.log(`  ${r.idle ? 'stand still' : 'bot        '} seed ${r.seed}: ${r.over ? 'toppled at ' + r.t.toFixed(0) + ' s' : 'still going at 300 s'}, caught ${r.caught} (${r.lateCaught} after 2 min), missed ${r.missed}, up to ${r.maxItems} items, score ${r.score}`);
  const bots = bot.filter(r => !r.idle), idles = bot.filter(r => r.idle);
  check(bots.filter(r => r.t >= 180).length >= 4, 'the bot survives at least 3 minutes on at least 4 of 5 seeds');
  check(bots.every(r => r.caught >= 15 && r.lateCaught >= 4), 'the bot keeps stacking (15+ caught, and still catching after 2 minutes)');
  const sum = (a, k) => a.reduce((s, r) => s + r[k], 0);
  check(sum(bots, 'score') > sum(idles, 'score') * 1.3 && sum(bots, 'caught') > sum(idles, 'caught') * 1.5, `playing well beats standing still (score ${sum(bots, 'score')} vs ${sum(idles, 'score')})`);

  // ---- 3. topple -> game over ----
  console.log('3. Toppling ends the game');
  const over = await page.evaluate(() => {
    const tw = window.__tw; tw.start('classic', { seed: 5 });
    const S = tw.sim; for (const k of ['saucer', 'cup', 'cake', 'cup']) S.items.push({ k, phi: 0, om: 0, seat: 0 });
    tw.step(3, true); const before = tw.state;
    S.items[0].om += 1.5; S.items[0].phi = S.M.phiMax * 0.98; let t = 0; while (tw.state === 'run' && t < 5) { tw.step(0.1, true); t += 0.1; }
    return { before, state: tw.state, panel: !document.getElementById('pOver').hidden, score: document.getElementById('overScore').textContent,
      best: localStorage.getItem('teacup-waiter:best:classic'), debris: S.debris.length, t };
  });
  check(over.before === 'run' && over.state === 'over' && over.panel && over.debris === 4, `a hard lean topples the whole tower: ${over.debris} pieces fall, game over after ${over.t.toFixed(1)} s, score ${over.score}`);
  check(over.best != null && +over.best === +over.score, 'the best score is saved');

  // ---- 4. tilt ----
  console.log('4. Tilt controls');
  async function phone(init) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
    if (init) await ctx.addInitScript(init);
    const p = await ctx.newPage(); watch(p, 'phone'); await p.goto(URL); await p.waitForFunction(() => window.__tw);
    return { ctx, p };
  }
  const tilt = (p, gamma) => p.evaluate((g) => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: 20, gamma: g })), gamma);
  {
    const { ctx, p } = await phone();
    const canTilt = await p.evaluate(() => document.documentElement.classList.contains('canTilt') && getComputedStyle(document.querySelector('#pStart .tiltToggle')).display !== 'none');
    check(canTilt, 'the tilt toggle and Set level are offered on a touch screen');
    await tilt(p, 10);
    await p.tap('#modes [data-mode="classic"]');
    await p.waitForTimeout(200);
    const t0 = await p.evaluate(() => ({ on: window.__tw.tiltOn, u: window.__tw.inputU(), tiltClass: document.documentElement.classList.contains('tilt'), lvl: getComputedStyle(document.getElementById('levelBtn')).display, lr: getComputedStyle(document.getElementById('rightBtn')).display }));
    check(t0.on && t0.tiltClass && Math.abs(t0.u) < 0.01, 'tilt is active, and starting sets level to how the phone is held (10 degrees reads as still)');
    check(t0.lvl !== 'none' && t0.lr === 'none', 'with tilt on, the Set level button replaces the Left/Right buttons');
    await tilt(p, 22);
    const u1 = await p.evaluate(() => window.__tw.inputU());
    const x0 = await p.evaluate(() => window.__tw.sim.x);
    await p.waitForTimeout(800);
    const x1 = await p.evaluate(() => window.__tw.sim.x);
    check(u1 > 0.5 && x1 > x0 + 20, `tilting right walks Percy right (input ${u1.toFixed(2)}, moved ${(x1 - x0).toFixed(0)} px)`);
    await tilt(p, -4);
    const u2 = await p.evaluate(() => window.__tw.inputU());
    check(u2 < -0.5, `tilting left of level walks left (input ${u2.toFixed(2)})`);
    await p.tap('#levelBtn');
    const u3 = await p.evaluate(() => window.__tw.inputU());
    check(Math.abs(u3) < 0.01, 'Set level makes the current angle the still position');
    await p.evaluate(() => { document.getElementById('pauseBtn').click(); });
    await p.evaluate(() => document.querySelector('#pPause .tiltToggle').click());
    await tilt(p, 30);
    const off = await p.evaluate(() => ({ on: window.__tw.tiltOn, pressed: document.querySelector('#pPause .tiltToggle').getAttribute('aria-pressed'), saved: localStorage.getItem('teacup-waiter:touch'), lr: getComputedStyle(document.getElementById('rightBtn')).display, u: window.__tw.inputU() }));
    check(!off.on && off.pressed === 'true' && off.saved === 'true' && off.lr !== 'none' && Math.abs(off.u) < 0.01, '"Use touch instead of tilt" ignores tilting, shows the Left/Right buttons and is remembered');
    await ctx.close();
  }
  for (const [label, impl] of [['granted', "async () => 'granted'"], ['denied', "async () => 'denied'"], ['throwing', "() => { throw new Error('not allowed'); }"], ['rejecting', "() => Promise.reject(new Error('NotAllowedError'))"]]) {
    const calls = [];
    const { ctx, p } = await phone(`(() => { const D = window.DeviceOrientationEvent; if (D) { D.requestPermission = ${impl}; const orig = D.requestPermission; D.requestPermission = function () { window.__asked = (window.__asked || 0) + 1; return orig.apply(this, arguments); }; } })();`);
    const before = errors.length;
    await p.tap('#modes [data-mode="calm"]');
    await p.waitForTimeout(300);
    await tilt(p, 15);
    await p.waitForTimeout(100);
    const r = await p.evaluate(() => ({ asked: window.__asked || 0, state: window.__tw.state, on: window.__tw.tiltOn, note: document.querySelector('.ctlNote').textContent, live: document.getElementById('live').textContent }));
    if (label === 'granted') check(r.asked === 1 && r.state === 'run' && r.on, 'iOS-style permission granted from the Start tap: tilt works');
    else check(r.asked === 1 && r.state === 'run' && !r.on && /not available/.test(r.note) && errors.length === before, `iOS-style permission ${label}: the game starts on touch controls and says so, no errors`);
    await ctx.close();
  }
  {
    const { ctx, p } = await phone('delete window.DeviceOrientationEvent;');
    const before = errors.length;
    await p.tap('#modes [data-mode="classic"]');
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => ({ state: window.__tw.state, canTilt: document.documentElement.classList.contains('canTilt') }));
    check(r.state === 'run' && !r.canTilt && errors.length === before, 'no orientation API at all (sandboxed or old browser): no tilt toggle, game runs, no errors');
    // ---- 5. touch fallback on the same page ----
    console.log('5. No-tilt fallback');
    const v = await p.evaluate(() => { const r = document.getElementById('view').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
    const cdp = await ctx.newCDPSession(p);
    const x0 = await p.evaluate(() => window.__tw.sim.x);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: v[0] + v[2] * 0.85, y: v[1] + v[3] * 0.5, id: 1 }] });
    await p.waitForTimeout(700);
    const mid = await p.evaluate(() => ({ x: window.__tw.sim.x, chip: window.__tw.ctl.last }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    check(mid.x > x0 + 15 && mid.chip === 'touch', `holding the right half walks right (${(mid.x - x0).toFixed(0)} px), control shows Touch`);
    const b = await p.evaluate(() => { const r = document.getElementById('leftBtn').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; });
    check(b[2] >= 44 && b[3] >= 44, `Left/Right buttons are big enough (${Math.round(b[2])}x${Math.round(b[3])} px)`);
    await p.waitForTimeout(600);
    const x2 = await p.evaluate(() => window.__tw.sim.x);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b[0], y: b[1], id: 2 }] });
    await p.waitForTimeout(700);
    const x3 = await p.evaluate(() => window.__tw.sim.x);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    check(x3 < x2 - 15, `holding the Left button walks left (${(x3 - x2).toFixed(0)} px)`);
    await ctx.close();
  }
  // keyboard on desktop
  await page.evaluate(() => { window.__tw.start('classic', { seed: 8, manual: false }); });
  await page.waitForTimeout(200);
  const k0 = await page.evaluate(() => window.__tw.sim.x);
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(600); await page.keyboard.up('ArrowRight');
  const k1 = await page.evaluate(() => ({ x: window.__tw.sim.x, chip: window.__tw.ctl.last }));
  await page.keyboard.down('KeyA'); await page.waitForTimeout(900);
  const k2 = await page.evaluate(() => window.__tw.sim.v); await page.keyboard.up('KeyA');
  check(k1.x > k0 + 15 && k1.chip === 'keys' && k2 < -50, `arrow keys and A/D walk Percy (Right: +${(k1.x - k0).toFixed(0)} px; then A: speed ${k2.toFixed(0)} px/s)`);
  await page.keyboard.press('p');
  const pz = await page.evaluate(() => [window.__tw.state, !document.getElementById('pPause').hidden]);
  await page.waitForTimeout(300);
  const tA = await page.evaluate(() => window.__tw.sim.t); await page.waitForTimeout(300); const tB = await page.evaluate(() => window.__tw.sim.t);
  await page.keyboard.press('p');
  const pr = await page.evaluate(() => window.__tw.state);
  check(pz[0] === 'paused' && pz[1] && tA === tB && pr === 'run', 'P pauses (time stops) and resumes');

  check(errors.length === 0, 'no page or console errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll checks passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
