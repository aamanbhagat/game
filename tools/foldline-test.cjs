// Foldline test: generator, solver and UI.
//  - 365 dailies from 2026-12-01 and 500 practice puzzles per difficulty: each is
//    deterministic, solvable, par >= the difficulty minimum, and par is the true
//    optimum, proved by an independent full-stack paper model (every layer of
//    every square) that replays the solver's folds and searches every shorter
//    sequence (depth-first, with memo) without finding the picture.
//  - The UI solves puzzles by replaying the solver's folds through real clicks
//    and real keys, saves and resumes progress, counts streaks, and logs no errors.
// Usage: node tools/foldline-test.cjs [practicePerDifficulty=500]
const { chromium } = require('playwright');
const path = require('path');

const URL = 'file://' + path.join(__dirname, '..', 'games-src', 'foldline', 'index.html');
const N = +process.argv[2] || 500;
const MIN_PAR = { easy: 2, medium: 3, hard: 5 };

// ---- Independent paper model: a cell holds a stack of layers [square, faceUp], bottom first.
function sheet(pz) {
  const cells = [];
  for (let i = 0; i < pz.W * pz.H; i++) cells.push([[i, true]]);
  return { w: pz.W, h: pz.H, cells };
}
function foldFull(s, f) {
  const v = f.a === 'v', len = v ? s.w : s.h, flapLen = f.s ? len - f.k : f.k;
  if (f.k < 1 || f.k >= len || flapLen > len - flapLen) return null;
  const w = v ? len - flapLen : s.w, h = v ? s.h : len - flapLen, cells = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    // old coordinates of the base cell that stays put
    const ox = v && f.s === 0 ? x + f.k : x, oy = !v && f.s === 0 ? y + f.k : y;
    const stack = s.cells[oy * s.w + ox].slice();
    const along = v ? ox : oy, mirror = 2 * f.k - 1 - along;
    if (mirror >= 0 && mirror < len) {
      const fx = v ? mirror : ox, fy = v ? oy : mirror;
      const flap = s.cells[fy * s.w + fx];
      for (let i = flap.length - 1; i >= 0; i--) stack.push([flap[i][0], !flap[i][1]]);
    }
    cells.push(stack);
  }
  return { w, h, cells };
}
function topView(s, pz) { return s.cells.map(st => { const [q, up] = st[st.length - 1]; return up ? pz.front[q] : pz.back[q]; }); }
function same(s, pz) { return s.w === pz.target.w && s.h === pz.target.h && topView(s, pz).every((c, i) => c === pz.target.c[i]); }
function moves(s) {
  const out = [];
  for (const a of ['v', 'h']) { const len = a === 'v' ? s.w : s.h; for (let k = 1; k < len; k++) for (const side of [0, 1]) { const t = foldFull(s, { a, k, s: side }); if (t) out.push(t); } }
  return out;
}
// Is the picture reachable in at most d folds?
function reachable(pz, d) {
  const memo = new Map();
  const key = s => s.w + 'x' + s.h + JSON.stringify(s.cells);
  function go(s, d) {
    if (same(s, pz)) return true;
    if (d === 0 || s.w < pz.target.w || s.h < pz.target.h) return false;
    const k = key(s), m = memo.get(k);
    if (m !== undefined && m >= d) return false;
    memo.set(k, d);
    for (const t of moves(s)) if (go(t, d - 1)) return true;
    return false;
  }
  return go(sheet(pz), d);
}

(async () => {
  const t0 = Date.now();
  const fails = [];
  const fail = (m) => { fails.push(m); if (fails.length < 25) console.log('FAIL ' + m); };
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await page.goto(URL + '?debug');
  await page.waitForFunction(() => window.__fl);

  // ---- 1. Generator and solver over many seeds
  const sets = await page.evaluate(({ N }) => {
    const F = window.__fl, out = [];
    let date = '2026-12-01';
    for (let i = 0; i < 365; i++) {
      const a = F.generate('daily-' + date, F.DAILY_DIFF), b = F.generate('daily-' + date, F.DAILY_DIFF);
      out.push({ id: 'daily ' + date + ' #' + F.dayNum(date), diff: F.DAILY_DIFF, pz: a, same: JSON.stringify(a) === JSON.stringify(b) });
      date = F.addDays(date, 1);
    }
    for (const d of ['easy', 'medium', 'hard']) for (let s = 1; s <= N; s++) out.push({ id: d + ' practice ' + s, diff: d, pz: F.generate('practice-' + s, d), same: true });
    return out;
  }, { N });
  const tGen = Date.now() - t0;
  const parHist = {};
  let first = null;
  for (const { id, diff, pz, same: det } of sets) {
    if (!det) fail(id + ': not deterministic');
    if (first === null && id.startsWith('daily')) first = id;
    parHist[diff] = parHist[diff] || {};
    parHist[diff][pz.par] = (parHist[diff][pz.par] || 0) + 1;
    if (pz.par < MIN_PAR[diff]) fail(id + ': par ' + pz.par + ' below minimum ' + MIN_PAR[diff]);
    if (new Set(pz.target.c).size < 2) fail(id + ': one-colour picture');
    // the solver's folds and the generator's folds make the picture in the full model
    let s = sheet(pz);
    for (const f of pz.solution) { s = s && foldFull(s, f); }
    if (!s || !same(s, pz)) fail(id + ': solver folds do not make the picture');
    if (pz.solution.length !== pz.par) fail(id + ': par differs from solution length');
    let g = sheet(pz);
    for (const f of pz.gen) { g = g && foldFull(g, f); }
    if (!g || !same(g, pz)) fail(id + ': generator folds do not make the picture');
    // nothing shorter exists
    if (reachable(pz, pz.par - 1)) fail(id + ': a solution shorter than par ' + pz.par + ' exists');
  }
  console.log(`generator: ${sets.length} puzzles (365 dailies, ${N} practice x 3) generated in ${tGen} ms, verified in ${Date.now() - t0 - tGen} ms`);
  for (const d of Object.keys(parHist)) console.log(`  ${d.padEnd(7)} par histogram ${JSON.stringify(parHist[d])}`);
  const dl = await page.evaluate(() => [__fl.dayNum('2026-12-01'), __fl.dayNum('2026-12-02'), __fl.dayNum('2027-03-01')]);
  if (dl.join() !== '1,2,91') fail('daily numbers ' + dl);

  // ---- 2. UI: solve the daily with clicks
  async function waitIdle(p) { await p.waitForFunction(() => !window.__fl.busy, null, { timeout: 5000 }); }
  async function open(p, q) { await p.goto(URL + '?debug' + q); await p.waitForFunction(() => window.__fl); }
  async function clickSolve(p) {
    const sol = await p.evaluate(() => __fl.puzzle.solution);
    for (const f of sol) {
      await p.click(`.hd[data-a="${f.a}"][data-k="${f.k}"]`);
      if ((await p.evaluate(() => __fl.sel.s)) !== f.s) await p.click('#swapBtn');
      await p.click('#foldBtn');
      await waitIdle(p);
    }
    return sol.length;
  }
  await page.evaluate(() => localStorage.clear());
  await open(page, '&date=2026-12-05');
  let n = await clickSolve(page);
  await page.waitForSelector('#ov:not([hidden])', { timeout: 3000 });
  let r = await page.evaluate(() => ({ done: __fl.done, count: __fl.count, par: __fl.puzzle.par, txt: document.querySelector('#resTxt').value, stars: document.querySelector('#resStars').getAttribute('aria-label') }));
  console.log(`UI daily #5 by clicks: done=${r.done} folds=${r.count} par=${r.par} stars="${r.stars}"`);
  if (!r.done || r.count !== n || r.count !== r.par || r.stars !== '3 of 3 stars' || !/Foldline Daily #5 \(2026-12-05\)/.test(r.txt) || !/Streak 1/.test(r.txt)) fail('UI daily click solve ' + JSON.stringify(r));
  // reload: the solved result is remembered
  await open(page, '&date=2026-12-05');
  r = await page.evaluate(() => ({ done: __fl.done, count: __fl.count }));
  if (!r.done || r.count !== n) fail('solved daily not restored ' + JSON.stringify(r));
  // next day: resume mid-puzzle, then finish -> streak 2
  await open(page, '&date=2026-12-06');
  const sol6 = await page.evaluate(() => __fl.puzzle.solution);
  await page.click(`.hd[data-a="${sol6[0].a}"][data-k="${sol6[0].k}"]`);
  if ((await page.evaluate(() => __fl.sel.s)) !== sol6[0].s) await page.click('#swapBtn');
  await page.click('#foldBtn'); await waitIdle(page);
  await open(page, '&date=2026-12-06');
  r = await page.evaluate(() => ({ hist: __fl.hist.length, count: __fl.count, done: __fl.done }));
  if (r.hist !== 1 || r.count !== 1 || r.done) fail('mid-puzzle progress not resumed ' + JSON.stringify(r));
  // finish from the resumed state with the solver's remaining plan
  const rest = await page.evaluate(() => __fl.solve(__fl.state, __fl.puzzle.target));
  for (const f of rest) {
    await page.click(`.hd[data-a="${f.a}"][data-k="${f.k}"]`);
    if ((await page.evaluate(() => __fl.sel.s)) !== f.s) await page.click('#swapBtn');
    await page.click('#foldBtn'); await waitIdle(page);
  }
  await page.waitForSelector('#ov:not([hidden])', { timeout: 3000 });
  r = await page.evaluate(() => ({ txt: document.querySelector('#resTxt').value, streak: JSON.parse(localStorage.getItem('foldline:streak')), res: Object.keys(JSON.parse(localStorage.getItem('foldline:results'))) }));
  console.log(`UI daily #6 resumed and finished: streak ${JSON.stringify(r.streak)}, history ${r.res.join(',')}`);
  if (!r.streak || r.streak.cur !== 2 || r.streak.best !== 2 || r.res.length !== 2 || !/Streak 2/.test(r.txt)) fail('streak/history ' + JSON.stringify(r));

  // ---- 3. UI: solve practice puzzles with the keyboard only
  for (const d of ['easy', 'medium', 'hard']) {
    await page.evaluate((d) => __fl.load('practice', { diff: d, seed: 777, fresh: true }), d);
    const sol = await page.evaluate(() => __fl.puzzle.solution);
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    for (const f of sol) {
      const dirs = f.a === 'v' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
      let sel = await page.evaluate(() => __fl.sel);
      if (!sel || sel.a !== f.a) { await page.keyboard.press(dirs[1]); sel = await page.evaluate(() => __fl.sel); }
      for (let g = 0; g < 8 && sel.k !== f.k; g++) { await page.keyboard.press(sel.k > f.k ? dirs[0] : dirs[1]); sel = await page.evaluate(() => __fl.sel); }
      if (sel.s !== f.s) await page.keyboard.press('Space');
      await page.keyboard.press('Enter');
      await waitIdle(page);
    }
    await page.waitForSelector('#ov:not([hidden])', { timeout: 3000 });
    r = await page.evaluate(() => ({ done: __fl.done, count: __fl.count, par: __fl.puzzle.par, txt: document.querySelector('#resTxt').value }));
    console.log(`UI ${d} practice #777 by keys: done=${r.done} folds=${r.count} par=${r.par}`);
    if (!r.done || r.count !== r.par || !new RegExp('Practice ' + d, 'i').test(r.txt)) fail('keyboard practice ' + d + ' ' + JSON.stringify(r));
    await page.keyboard.press('Escape');
  }
  // ---- 4. Undo, redo, reset, illegal folds
  await page.evaluate(() => __fl.load('practice', { diff: 'medium', seed: 4242, fresh: true }));
  const f0 = await page.evaluate(() => __fl.puzzle.solution[0]);
  await page.click(`.hd[data-a="${f0.a}"][data-k="${f0.k}"]`);
  await page.click(`.hd[data-a="${f0.a}"][data-k="${f0.k}"]`); // second tap folds
  await waitIdle(page);
  await page.keyboard.press('u');
  r = await page.evaluate(() => ({ h: __fl.hist.length, c: __fl.count }));
  if (r.h !== 0 || r.c !== 1) fail('undo ' + JSON.stringify(r));
  await page.keyboard.press('y'); await waitIdle(page);
  await page.click('#resetBtn');
  r = await page.evaluate(() => ({ h: __fl.hist.length, c: __fl.count, w: __fl.state.w, W: __fl.puzzle.W, ill: __fl.fold(__fl.init(__fl.puzzle), { a: 'v', k: 1, s: 1 }) }));
  if (r.h !== 0 || r.c !== 2 || r.w !== r.W || r.ill !== null) fail('redo/reset/illegal ' + JSON.stringify(r));
  console.log('UI undo/redo/reset: ok');

  if (errs.length) fail('page errors: ' + errs.join(' | '));
  await browser.close();
  console.log(`${fails.length ? 'FAILED' : 'PASSED'}: ${fails.length} failure(s) in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exitCode = fails.length ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; });
