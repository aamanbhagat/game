// Shadow Lamp test, through the game's ?debug hook (file:// URL, no server needed).
// 1. Generates 365 dailies (from 2026-12-01) and 500 practice puzzles per difficulty in the
//    page, then checks each one here in Node with an independent shadow model: the target is
//    exactly the shadow of the generated solution, the start does not match, par is within the
//    difficulty's range, the solver's path is legal and reaches the target in exactly par moves,
//    and (for a sample) an independent breadth-first search agrees on par.
// 2. Daily determinism: the same date gives the same puzzle twice in one page and in a fresh page.
// 3. Plays today's Daily through the real UI (number keys, arrow keys, clicks and a drag),
//    with undo, reset and a reload in between, then checks the result card, the saved result,
//    and a Practice puzzle solved with the mouse.
// Usage: node tools/shadow-lamp-test.cjs [practicePerDifficulty=500] [days=365]
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const PER = Number(process.argv[2]) || 500;
const DAYS = Number(process.argv[3]) || 365;
const URL = pathToFileURL(path.join(__dirname, '..', 'games-src', 'shadow-lamp', 'index.html')).href + '?debug';
const MIN_PAR = { easy: 3, normal: 6, hard: 9 };
const MAX_PAR = { easy: 6, normal: 11, hard: 15 };
let failures = 0;
const fail = (msg) => { failures++; if (failures <= 30) console.log('  FAIL ' + msg); };

// ---- Independent model: lamp at height 3 in the middle of its cell; blocks are 0.9-wide
// columns of height 1, 2 or 3; a floor cell is shaded when the ray from the lamp to the
// middle of that cell passes through a block below the block's top.
const LH = 3, HALF = 0.45;
function shaded(N, lamp, blocks, c) {
  const lx = lamp % N, ly = Math.floor(lamp / N), x = c % N, y = Math.floor(c / N);
  for (const [b, h] of blocks) {
    const bx = b % N, by = Math.floor(b / N);
    // Liang-Barsky clip of the segment (lx,ly)->(x,y) against the block's square
    let tin = 0, tout = 1, ok = true;
    const p = [-(x - lx), x - lx, -(y - ly), y - ly], q = [lx - (bx - HALF), bx + HALF - lx, ly - (by - HALF), by + HALF - ly];
    for (let k = 0; k < 4 && ok; k++) {
      if (p[k] === 0) { if (q[k] <= 0) ok = false; continue; }
      const r = q[k] / p[k];
      if (p[k] < 0) { if (r > tin) tin = r; } else if (r < tout) tout = r;
    }
    if (!ok || tout - tin <= 1e-9) continue;
    if (LH * (1 - tout) < h - 1e-9) return true;
  }
  return false;
}
function shadowSet(pz, pos) {
  const N = pz.N, occ = new Set(pos), out = [];
  const blocks = pz.pieces.map((p, i) => [pos[i], p.h]).slice(1);
  for (let c = 0; c < N * N; c++) if (!occ.has(c) && shaded(N, pos[0], blocks, c)) out.push(c);
  return out.join(',');
}
const targetSet = (pz) => { const out = []; for (let c = 0; c < pz.N * pz.N; c++) if (c < 32 ? (pz.target.lo >>> c) & 1 : (pz.target.hi >>> (c - 32)) & 1) out.push(c); return out.join(','); };
function legalStep(pz, pos, i, to) {
  const N = pz.N, from = pos[i];
  if (!pz.pieces[i] || pz.pieces[i].fixed) return 'moves a bolted piece';
  if (to < 0 || to >= N * N) return 'off the board';
  const dx = Math.abs(to % N - from % N), dy = Math.abs(Math.floor(to / N) - Math.floor(from / N));
  if (dx + dy !== 1) return 'not a one-cell step';
  if (pos.includes(to)) return 'into an occupied cell';
  return null;
}
function bfsPar(pz, limit) {
  const N = pz.N, T = targetSet(pz), mov = pz.pieces.map((p, i) => (p.fixed ? -1 : i)).filter((i) => i >= 0);
  const key = (pos) => mov.map((i) => pos[i]).join('.');
  const seen = new Set([key(pz.start)]); let layer = [pz.start.slice()];
  if (shadowSet(pz, pz.start) === T) return 0;
  for (let d = 1; d <= limit; d++) {
    const next = [];
    for (const pos of layer) for (const i of mov) for (const dd of [-N, N, -1, 1]) {
      const to = pos[i] + dd;
      if ((dd === 1 || dd === -1) && Math.floor(to / N) !== Math.floor(pos[i] / N)) continue;
      if (legalStep(pz, pos, i, to)) continue;
      const np = pos.slice(); np[i] = to; const k = key(np);
      if (seen.has(k)) continue; seen.add(k);
      if (shadowSet(pz, np) === T) return d;
      next.push(np);
    }
    layer = next;
  }
  return -1;
}
function checkPuzzle(pz, where, diff, deep) {
  if (!pz) return fail(`${where}: no puzzle`);
  const T = targetSet(pz);
  if (!T) fail(`${where}: empty target`);
  if (shadowSet(pz, pz.sol) !== T) fail(`${where}: target is not the solution's shadow`);
  if (shadowSet(pz, pz.start) === T) fail(`${where}: start already matches`);
  if (!pz.pieces.slice(1).some((p) => !p.fixed) && pz.pieces[0].fixed) fail(`${where}: nothing can move`);
  if (pz.start.length !== new Set(pz.start).size || pz.sol.length !== new Set(pz.sol).size) fail(`${where}: overlapping pieces`);
  for (let i = 0; i < pz.pieces.length; i++) if (pz.pieces[i].fixed && pz.start[i] !== pz.sol[i]) fail(`${where}: a bolted piece moved`);
  if (!(pz.par >= MIN_PAR[diff] && pz.par <= MAX_PAR[diff])) fail(`${where}: par ${pz.par} outside ${MIN_PAR[diff]}..${MAX_PAR[diff]}`);
  if (!pz.path || pz.path.length !== pz.par) return fail(`${where}: solver path length ${pz.path && pz.path.length} != par ${pz.par}`);
  const pos = pz.start.slice();
  for (const [i, to] of pz.path) { const bad = legalStep(pz, pos, i, to); if (bad) return fail(`${where}: solver step ${bad}`); pos[i] = to; }
  if (shadowSet(pz, pos) !== T) fail(`${where}: solver path does not reach the target`);
  if (deep) { const p = bfsPar(pz, pz.par); if (p !== pz.par) fail(`${where}: independent BFS par ${p} != ${pz.par}`); }
}

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await page.goto(URL);
  await page.waitForFunction(() => window.__sl);

  // ---- numbering
  const nums = await page.evaluate(() => [__sl.dayNum('2026-12-01'), __sl.dayNum('2026-12-02'), __sl.dayNum('2027-11-30'), __sl.dailyName('2026-12-01')]);
  if (nums[0] !== 1 || nums[1] !== 2 || nums[2] !== 365 || nums[3] !== 'Daily #1') fail('daily numbering ' + JSON.stringify(nums));

  // ---- dailies
  const days = await page.evaluate((n) => { const out = []; let d = '2026-12-01'; for (let k = 0; k < n; k++) { out.push([d, __sl.dailyPuzzle(d), JSON.stringify(__sl.dailyPuzzle(d))]); d = __sl.addDays(d, 1); } return out; }, DAYS);
  const pars = {}; let sameTwice = 0, distinct = new Set();
  days.forEach(([d, pz, again], k) => {
    checkPuzzle(pz, 'daily ' + d, 'normal', k % 9 === 0);
    if (JSON.stringify(pz) === again) sameTwice++; else fail('daily ' + d + ' differs on a second call');
    distinct.add(JSON.stringify([pz.start, pz.sol]));
    pars[pz.par] = (pars[pz.par] || 0) + 1;
  });
  if (distinct.size < DAYS * 0.98) fail(`only ${distinct.size} distinct dailies in ${DAYS}`);
  console.log(`dailies: ${DAYS} checked (${Math.ceil(DAYS / 9)} with independent BFS), ${distinct.size} distinct, par spread ${JSON.stringify(pars)}`);

  // fresh page: same dailies
  const p2 = await ctx.newPage();
  await p2.goto(URL); await p2.waitForFunction(() => window.__sl);
  const sample = days.filter((_, k) => k % 12 === 0);
  const again = await p2.evaluate((ds) => ds.map((d) => JSON.stringify(__sl.dailyPuzzle(d))), sample.map((x) => x[0]));
  let det = 0; sample.forEach((x, k) => { if (again[k] === JSON.stringify(x[1])) det++; else fail('daily ' + x[0] + ' differs in a fresh page'); });
  console.log(`determinism: ${sameTwice}/${DAYS} same on a second call, ${det}/${sample.length} same in a fresh page`);
  await p2.close();

  // ---- practice
  for (const diff of ['easy', 'normal', 'hard']) {
    const r = await page.evaluate(([diff, n]) => { const t = performance.now(), out = []; let worst = 0; for (let s = 1; s <= n; s++) { const a = performance.now(); out.push(__sl.E.generate(diff, s * 7919 + 17)); worst = Math.max(worst, performance.now() - a); } return { out, ms: performance.now() - t, worst }; }, [diff, PER]);
    const ps = {}; let deep = 0;
    r.out.forEach((pz, k) => { const d = diff === 'hard' ? k % 50 === 0 : k % 10 === 0; if (d) deep++; checkPuzzle(pz, `${diff} #${k + 1}`, diff, d); if (pz) ps[pz.par] = (ps[pz.par] || 0) + 1; });
    console.log(`${diff.padEnd(6)}: ${PER} checked (${deep} with independent BFS), avg ${(r.ms / PER).toFixed(1)} ms, worst ${r.worst.toFixed(0)} ms, par spread ${JSON.stringify(ps)}`);
  }

  // ---- UI: today's daily through real input
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForFunction(() => window.__sl);
  await page.click('#dailyBtn');
  const info = await page.evaluate(() => ({ path: __sl.solveFromHere().path, par: __sl.puzzle.par, N: __sl.puzzle.N, mov: __sl.mov, date: __sl.puzzle && document.querySelector('#modeTag').textContent }));
  const dirKey = (from, to, N) => (to - from === -N ? 'ArrowUp' : to - from === N ? 'ArrowDown' : to - from === 1 ? 'ArrowRight' : 'ArrowLeft');
  const posNow = () => page.evaluate(() => __sl.pos);
  const movesNow = () => page.evaluate(() => __sl.moves);
  // a wasted move, undone with U, and a reset undone with Undo
  const first = info.path[0];
  await page.keyboard.press('Digit' + (info.mov.indexOf(first[0]) + 1));
  {
    let wasted = null; const pos = await posNow(); const i = first[0];
    for (const d of [-info.N, info.N, -1, 1]) { const to = pos[i] + d; if (to >= 0 && to < info.N * info.N && !pos.includes(to) && (Math.abs(d) !== 1 || Math.floor(to / info.N) === Math.floor(pos[i] / info.N))) { wasted = dirKey(pos[i], to, info.N); break; } }
    if (wasted) { await page.keyboard.press(wasted); if ((await movesNow()) !== 1) fail('arrow key did not move'); await page.keyboard.press('u'); if ((await movesNow()) !== 0) fail('U did not undo'); }
  }
  const half = Math.max(1, Math.floor(info.path.length / 2));
  for (const [i, to] of info.path.slice(0, half)) {
    await page.keyboard.press('Digit' + (info.mov.indexOf(i) + 1));
    await page.keyboard.press(dirKey((await posNow())[i], to, info.N));
  }
  if ((await movesNow()) !== half) fail(`keyboard moves ${await movesNow()} != ${half}`);
  await page.click('#resetBtn');
  if ((await movesNow()) !== 0) fail('reset did not clear moves');
  await page.click('#undoBtn');
  if ((await movesNow()) !== half) fail('undo after reset did not restore moves');
  // reload: progress resumes
  await page.reload(); await page.waitForFunction(() => window.__sl);
  const label = await page.textContent('#dailyLabel');
  if (!/^Continue Daily/.test(label)) fail('start panel does not offer to continue: ' + label);
  await page.click('#dailyBtn');
  if ((await movesNow()) !== half) fail('progress not resumed after reload');
  // the rest by clicks: tap the piece, then tap the next cell; the last step as a drag
  const rest = info.path.slice(half);
  for (let k = 0; k < rest.length; k++) {
    const [i, to] = rest[k];
    const from = (await posNow())[i];
    const a = await page.evaluate((c) => __sl.cellPoint(c), from), b = await page.evaluate((c) => __sl.cellPoint(c), to);
    if (k === rest.length - 1) {
      await page.mouse.move(a.x, a.y); await page.mouse.down(); await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 3 }); await page.mouse.move(b.x, b.y, { steps: 3 }); await page.mouse.up();
    } else {
      await page.mouse.click(a.x, a.y); await page.mouse.click(b.x, b.y);
    }
  }
  await page.waitForSelector('#pDone:not([hidden])', { timeout: 5000 }).catch(() => fail('result card did not appear'));
  const res = await page.evaluate(() => ({ solved: __sl.solved, moves: __sl.moves, txt: document.querySelector('#shareTxt').value, ro: document.querySelector('#shareTxt').readOnly, results: JSON.parse(localStorage.getItem('shadow-lamp:results') || '{}'), stars: document.querySelector('#doneStars').getAttribute('aria-label'), count: document.querySelector('#pDone [data-count]').textContent }));
  if (!res.solved || res.moves !== info.par) fail(`UI daily: solved ${res.solved}, moves ${res.moves}, par ${info.par}`);
  if (!/Daily #\d+/.test(res.txt) || !res.txt.includes('par ' + info.par) || !res.ro) fail('result text: ' + JSON.stringify(res.txt));
  if (Object.keys(res.results).length !== 1) fail('daily result not saved');
  if (res.stars !== '3 of 3 stars') fail('stars: ' + res.stars);
  if (!/^\d\d:\d\d:\d\d$/.test(res.count)) fail('countdown: ' + res.count);
  console.log(`UI daily: ${info.date} solved in ${res.moves} moves (par ${info.par}) with keys, clicks and a drag; result text:\n    ${res.txt.replace(/\n/g, '\n    ')}`);
  // menu shows it solved; replaying opens the result card again
  await page.click('#doneMenuBtn');
  if (!/solved$/.test(await page.textContent('#dailyLabel'))) fail('start panel does not show the solved daily');
  if ((await page.textContent('#startStreaks')).indexOf('1') < 0) fail('streak not shown');

  // ---- UI: an Easy practice puzzle solved by dragging pieces along the solver's path
  await page.click('#modes [data-diff=easy]');
  const pp = await page.evaluate(() => ({ path: __sl.solveFromHere().path, par: __sl.puzzle.par }));
  let k = 0;
  while (k < pp.path.length) {
    const i = pp.path[k][0]; let j = k; while (j < pp.path.length && pp.path[j][0] === i) j++;
    const a = await page.evaluate((c) => __sl.cellPoint(c), (await posNow())[i]);
    await page.mouse.move(a.x, a.y); await page.mouse.down();
    for (let s = k; s < j; s++) { const b = await page.evaluate((c) => __sl.cellPoint(c), pp.path[s][1]); await page.mouse.move(b.x, b.y, { steps: 4 }); }
    await page.mouse.up(); k = j;
  }
  await page.waitForSelector('#pDone:not([hidden])', { timeout: 5000 }).catch(() => fail('practice result card did not appear'));
  const pr = await page.evaluate(() => ({ solved: __sl.solved, moves: __sl.moves, st: JSON.parse(localStorage.getItem('shadow-lamp:pstats') || '{}') }));
  if (!pr.solved || pr.moves !== pp.par || !(pr.st.easy && pr.st.easy[0] === 1)) fail('UI practice: ' + JSON.stringify(pr));
  console.log(`UI practice: Easy solved by dragging in ${pr.moves} moves (par ${pp.par})`);
  await page.click('#nextBtn');
  if (await page.evaluate(() => __sl.solved)) fail('Next puzzle did not start a new puzzle');

  if (errs.length) fail('page errors: ' + errs.slice(0, 5).join(' | '));
  await browser.close();
  console.log(`\n${failures ? failures + ' failure(s)' : 'All checks passed'} in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
