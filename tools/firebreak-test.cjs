// Firebreak test: generator, solver and UI.
//  - 365 dailies from 2026-12-01 and 500 practice forests per difficulty: each
//    is deterministic, the village burns if you do nothing, par >= the
//    difficulty minimum, and the solver's turns (at most two standing trees cut
//    per turn) save every house with exactly par trees lost, replayed in an
//    independent rules model written here.
//  - par is the optimum: an independent best-first search (written here, on the
//    same "decide the trees about to burn, unused cuts carry over" model) finds
//    the same minimum for every puzzle, and that model is checked against a
//    brute-force search over real turns (any two standing trees) on 300 tiny
//    random forests.
//  - The UI saves forests by replaying the solver's turns through real clicks
//    and real keys, resumes mid-puzzle, counts streaks, handles a lost house
//    and undo, and logs no errors.
// Usage: node tools/firebreak-test.cjs [practicePerDifficulty=500]
const { chromium } = require('playwright');
const path = require('path');

const URL = 'file://' + path.join(__dirname, '..', 'games-src', 'firebreak', 'index.html');
const N = +process.argv[2] || 500;
const MIN_PAR = { easy: 7, medium: 9, hard: 11 };
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const TREE = 1, HOUSE = 2;

// ---- Independent rules model. status: 0 standing, 1 burning, 2 burnt, 3 stump
function attempts(pz, s, front) {
  const { W, H, g } = pz, [wx, wy] = DIRS[pz.wind], out = new Set();
  const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const fuel = (i) => g[i] === TREE || g[i] === HOUSE;
  for (const c of front) {
    const x = c % W, y = Math.floor(c / W);
    // sideways (both) and downwind one step
    const steps = DIRS.filter(([dx, dy]) => !(dx === -wx && dy === -wy));
    for (const [dx, dy] of steps) {
      if (!inside(x + dx, y + dy)) continue;
      const n = (y + dy) * W + x + dx;
      if (fuel(n) && s[n] === 0) out.add(n);
    }
    // second step downwind, through a tree/house that is not a stump
    const n1x = x + wx, n1y = y + wy, n2x = x + 2 * wx, n2y = y + 2 * wy;
    if (inside(n2x, n2y)) {
      const n1 = n1y * W + n1x, n2 = n2y * W + n2x;
      if (fuel(n1) && s[n1] !== 3 && fuel(n2) && s[n2] === 0) out.add(n2);
    }
  }
  return [...out];
}
function run(pz, turns) {
  const s = new Array(pz.W * pz.H).fill(0);
  for (const c of pz.starts) s[c] = 1;
  let front = pz.starts.slice(), t = 0, houseLost = false, bad = null;
  while (front.length && t < 80) {
    const cuts = turns[t] || [];
    if (cuts.length > 2) bad = 'more than two cuts in turn ' + (t + 1);
    for (const c of cuts) { if (pz.g[c] !== TREE || s[c] !== 0) bad = 'cut of a cell that is not a standing tree, turn ' + (t + 1); s[c] = 3; }
    const nf = attempts(pz, s, front);
    for (const c of front) s[c] = 2;
    for (const c of nf) { s[c] = 1; if (pz.g[c] === HOUSE) houseLost = true; }
    front = nf; t++;
    if (houseLost) break;
  }
  let lost = 0;
  for (let i = 0; i < s.length; i++) if (pz.g[i] === TREE && s[i]) lost++;
  return { houseLost, lost, bad, turns: t };
}
// ---- Independent optimum: A* (h = trees the front reaches next, which are lost whatever you do) over "decide the cells about to burn" with banked cuts.
function optimum(pz, cap) {
  const n = pz.W * pz.H, s0 = new Array(n).fill(0);
  for (const c of pz.starts) s0[c] = 1;
  const heap = [];
  const push = (e) => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p].f <= heap[i].f) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l].f < heap[m].f) m = l; if (r < heap.length && heap[r].f < heap[m].f) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  const directOf = (s, front) => {
    const out = new Set(), { W, H } = pz, [wx, wy] = DIRS[pz.wind];
    for (const c of front) {
      const x = c % W, y = Math.floor(c / W);
      for (const [dx, dy] of DIRS) {
        if (dx === -wx && dy === -wy) continue;
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const i = ny * W + nx;
        if ((pz.g[i] === TREE || pz.g[i] === HOUSE) && s[i] === 0) out.add(i);
      }
    }
    return out;
  };
  push({ s: s0, front: pz.starts.slice(), bank: 0, cost: pz.starts.length, f: pz.starts.length + directOf(s0, pz.starts).size });
  const done = new Set();
  let pops = 0;
  const subsets = (arr, max) => { const out = [[]]; for (const x of arr) { const k = out.length; for (let i = 0; i < k; i++) if (out[i].length < max) out.push(out[i].concat(x)); } return out; };
  while (heap.length) {
    const e = pop();
    if (++pops > cap) return null;
    if (!e.front.length) return e.cost;
    const key = e.s.join('') + '|' + e.bank;
    if (done.has(key)) continue;
    done.add(key);
    const direct = directOf(e.s, e.front);
    if ([...direct].some((c) => pz.g[c] === HOUSE)) continue;
    const avail = e.bank + 2;
    for (const K of subsets([...direct], avail)) {
      const s = e.s.slice();
      for (const c of K) s[c] = 3;
      const all = attempts(pz, s, e.front); // includes jumps given these cuts
      const jumps = all.filter((c) => !direct.has(c));
      if (jumps.some((c) => pz.g[c] === HOUSE)) continue;
      for (const K2 of subsets(jumps, avail - K.length)) {
        const s2 = s.slice();
        for (const c of K2) s2[c] = 3;
        for (const c of e.front) s2[c] = 2;
        const nf = [];
        for (const c of [...direct, ...jumps]) if (s2[c] === 0) { s2[c] = 1; nf.push(c); }
        const cost = e.cost + direct.size + jumps.length;
        push({ s: s2, front: nf, bank: avail - K.length - K2.length, cost, f: cost + directOf(s2, nf).size });
      }
    }
  }
  return Infinity;
}
// ---- Brute force over real turns (any <= 2 standing trees per turn), for tiny forests.
function bruteForce(pz) {
  let best = Infinity;
  const memo = new Map();
  function go(s, front, cost) {
    if (cost >= best) return;
    if (!front.length) { best = cost; return; }
    const key = s.join('');
    if (memo.has(key) && memo.get(key) <= cost) return;
    memo.set(key, cost);
    const trees = [];
    for (let i = 0; i < s.length; i++) if (pz.g[i] === TREE && s[i] === 0) trees.push(i);
    const options = [[]];
    for (let a = 0; a < trees.length; a++) { options.push([trees[a]]); for (let b = a + 1; b < trees.length; b++) options.push([trees[a], trees[b]]); }
    for (const cuts of options) {
      const s2 = s.slice();
      for (const c of cuts) s2[c] = 3;
      const nf = attempts(pz, s2, front);
      if (nf.some((c) => pz.g[c] === HOUSE)) continue;
      for (const c of front) s2[c] = 2;
      for (const c of nf) s2[c] = 1;
      go(s2, nf, cost + cuts.length + nf.length);
    }
  }
  go(pz.g.map((k, i) => (pz.starts.includes(i) ? 1 : 0)), pz.starts.slice(), pz.starts.length);
  return best;
}
function tinyForest(seed) {
  let a = seed >>> 0;
  const R = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const W = 4 + (R() < 0.5 ? 1 : 0), H = 4, g = [];
  for (let i = 0; i < W * H; i++) g.push(R() < 0.2 ? (R() < 0.5 ? 0 : 3) : TREE);
  const wind = (R() * 4) | 0, starts = [], houses = [];
  const free = () => { for (;;) { const i = (R() * W * H) | 0; if (!starts.includes(i) && !houses.includes(i)) return i; } };
  for (let k = 0; k < 1 + (R() < 0.5 ? 1 : 0); k++) { const i = free(); g[i] = TREE; starts.push(i); }
  for (let k = 0; k < 1 + (R() < 0.6 ? 1 : 0); k++) { const i = free(); g[i] = HOUSE; houses.push(i); }
  return { W, H, g, wind, starts, houses };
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
  await page.waitForFunction(() => window.__fb);

  // ---- 1. Generator and solver over many seeds
  const sets = await page.evaluate(({ N }) => {
    const F = window.__fb, out = [];
    const pick = (p) => ({ W: p.W, H: p.H, g: p.g, wind: p.wind, starts: p.starts, houses: p.houses, par: p.par, turns: p.turns });
    let date = '2026-12-01';
    for (let i = 0; i < 365; i++) {
      const a = F.generate('daily-' + date, F.DAILY_DIFF), b = F.generate('daily-' + date, F.DAILY_DIFF);
      out.push({ id: 'daily ' + date, diff: F.DAILY_DIFF, pz: pick(a), same: JSON.stringify(a) === JSON.stringify(b) });
      date = F.addDays(date, 1);
    }
    for (const d of ['easy', 'medium', 'hard']) for (let s = 1; s <= N; s++) out.push({ id: d + ' practice ' + s, diff: d, pz: pick(F.generate('practice-' + s, d)), same: true });
    return out;
  }, { N });
  const tGen = Date.now() - t0;
  const parHist = {};
  let proved = 0;
  for (const { id, diff, pz, same } of sets) {
    if (!same) fail(id + ': not deterministic');
    parHist[diff] = parHist[diff] || {};
    parHist[diff][pz.par] = (parHist[diff][pz.par] || 0) + 1;
    if (pz.par < MIN_PAR[diff]) fail(id + ': par ' + pz.par + ' below ' + MIN_PAR[diff]);
    const free = run(pz, []);
    if (!free.houseLost) fail(id + ': the village is safe without any cuts');
    const r = run(pz, pz.turns);
    if (r.bad) fail(id + ': ' + r.bad);
    if (r.houseLost) fail(id + ': solver turns lose a house');
    if (r.lost !== pz.par) fail(id + ': solver turns lose ' + r.lost + ' trees, par ' + pz.par);
    const opt = optimum(pz, 400000);
    if (opt === null) fail(id + ': independent search gave up');
    else if (opt !== pz.par) fail(id + ': independent optimum ' + opt + ' differs from par ' + pz.par);
    else proved++;
  }
  console.log(`generator: ${sets.length} forests (365 dailies, ${N} practice x 3) generated in ${tGen} ms, checked in ${Date.now() - t0 - tGen} ms; par proved optimal for ${proved}`);
  for (const d of Object.keys(parHist)) console.log(`  ${d.padEnd(7)} par histogram ${JSON.stringify(parHist[d])}`);

  // ---- 2. The solver's model against brute force over real turns, on tiny forests
  const t1 = Date.now();
  const tiny = [];
  for (let s = 1; tiny.length < 300; s++) tiny.push(tinyForest(s * 977));
  const solved = await page.evaluate((tiny) => tiny.map((pz) => window.__fb.solve(pz, 1e6)), tiny);
  let agree = 0, solvable = 0;
  tiny.forEach((pz, i) => {
    const bf = bruteForce(pz), sv = solved[i];
    if (!sv.complete) fail('tiny ' + i + ': solver incomplete');
    if (bf !== sv.best) fail(`tiny ${i}: brute force ${bf} vs solver ${sv.best} ${JSON.stringify(pz)}`);
    else agree++;
    if (bf !== Infinity) {
      solvable++;
      const turns = window_schedule(sv.plan);
      const r = turns && run(pz, turns);
      if (!r || r.houseLost || r.bad || r.lost !== bf) fail(`tiny ${i}: scheduled plan does not reach the optimum`);
    }
  });
  console.log(`model check: solver = brute force on ${agree}/300 tiny forests (${solvable} savable) in ${Date.now() - t1} ms`);

  // ---- 3. UI: daily with clicks, resume, streak
  async function waitIdle(p) { await p.waitForFunction(() => !window.__fb.busy, null, { timeout: 5000 }); }
  async function open(p, q) { await p.goto(URL + '?debug' + q); await p.waitForFunction(() => window.__fb); }
  async function clickCell(p, c) {
    const box = await p.locator('#cv').boundingBox(), S = await p.evaluate(() => __fb.cellSize), W = await p.evaluate(() => __fb.puzzle.W);
    await p.mouse.click(box.x + (c % W + 0.5) * S, box.y + (Math.floor(c / W) + 0.5) * S);
  }
  async function clickPlay(p, from) {
    const turns = await p.evaluate(() => __fb.puzzle.turns);
    for (let t = from || 0; t < 80; t++) {
      if (await p.evaluate(() => __fb.state.over)) break;
      for (const c of turns[t] || []) await clickCell(p, c);
      await p.click('#endBtn');
      await waitIdle(p);
    }
  }
  await page.evaluate(() => localStorage.clear());
  await open(page, '&date=2026-12-05');
  await clickPlay(page);
  await page.waitForSelector('#ov:not([hidden])', { timeout: 4000 });
  let r = await page.evaluate(() => ({ done: __fb.done, lost: __fb.lost(__fb.puzzle, __fb.state), par: __fb.puzzle.par, txt: document.querySelector('#resTxt').value, stars: document.querySelector('#resStars').getAttribute('aria-label') }));
  console.log(`UI daily #5 by clicks: done=${r.done} lost=${r.lost} par=${r.par} stars="${r.stars}"`);
  if (!r.done || r.lost !== r.par || r.stars !== '3 of 3 stars' || !/Firebreak Daily #5 \(2026-12-05\)/.test(r.txt) || !/Streak 1/.test(r.txt)) fail('UI daily click play ' + JSON.stringify(r));
  await open(page, '&date=2026-12-05');
  r = await page.evaluate(() => ({ done: __fb.done }));
  if (!r.done) fail('finished daily not restored');
  await open(page, '&date=2026-12-06');
  const turns6 = await page.evaluate(() => __fb.puzzle.turns);
  for (const c of turns6[0]) await clickCell(page, c);
  await page.click('#endBtn'); await waitIdle(page);
  if (turns6[1] && turns6[1][0] != null) await clickCell(page, turns6[1][0]); // a marked, uncommitted cut
  await open(page, '&date=2026-12-06');
  r = await page.evaluate(() => ({ hist: __fb.hist.length, marks: __fb.marks.length, done: __fb.done }));
  if (r.hist !== 1 || r.marks !== (turns6[1] && turns6[1].length ? 1 : 0) || r.done) fail('mid-puzzle progress not resumed ' + JSON.stringify(r));
  // finish (the marked tree is already part of turn 2)
  for (let t = 1; t < 80; t++) {
    if (await page.evaluate(() => __fb.state.over)) break;
    const marked = await page.evaluate(() => __fb.marks.slice());
    for (const c of turns6[t] || []) if (!marked.includes(c)) await clickCell(page, c);
    await page.click('#endBtn'); await waitIdle(page);
  }
  await page.waitForSelector('#ov:not([hidden])', { timeout: 4000 });
  r = await page.evaluate(() => ({ lost: __fb.lost(__fb.puzzle, __fb.state), par: __fb.puzzle.par, txt: document.querySelector('#resTxt').value, streak: JSON.parse(localStorage.getItem('firebreak:streak')), res: Object.keys(JSON.parse(localStorage.getItem('firebreak:results'))) }));
  console.log(`UI daily #6 resumed and finished: lost ${r.lost}/par ${r.par}, streak ${JSON.stringify(r.streak)}, history ${r.res.join(',')}`);
  if (r.lost !== r.par || !r.streak || r.streak.cur !== 2 || r.streak.best !== 2 || r.res.length !== 2 || !/Streak 2/.test(r.txt)) fail('streak/history ' + JSON.stringify(r));

  // ---- 4. UI: practice forests with the keyboard only
  for (const d of ['easy', 'medium', 'hard']) {
    await page.evaluate((d) => __fb.load('practice', { diff: d, seed: 4321, fresh: true }), d);
    await page.focus('#cv');
    const { turns, W } = await page.evaluate(() => ({ turns: __fb.puzzle.turns, W: __fb.puzzle.W }));
    for (let t = 0; t < 80; t++) {
      if (await page.evaluate(() => __fb.state.over)) break;
      for (const c of turns[t] || []) {
        let cur = await page.evaluate(() => __fb.cursor);
        while (cur % W !== c % W) { await page.keyboard.press(cur % W < c % W ? 'ArrowRight' : 'ArrowLeft'); cur = await page.evaluate(() => __fb.cursor); }
        while (cur !== c) { await page.keyboard.press(cur < c ? 'ArrowDown' : 'ArrowUp'); cur = await page.evaluate(() => __fb.cursor); }
        await page.keyboard.press('Space');
      }
      await page.keyboard.press('Enter');
      await waitIdle(page);
    }
    await page.waitForSelector('#ov:not([hidden])', { timeout: 4000 });
    r = await page.evaluate(() => ({ done: __fb.done, lost: __fb.lost(__fb.puzzle, __fb.state), par: __fb.puzzle.par, txt: document.querySelector('#resTxt').value }));
    console.log(`UI ${d} practice #4321 by keys: done=${r.done} lost=${r.lost} par=${r.par}`);
    if (!r.done || r.lost !== r.par || !new RegExp('Practice ' + d, 'i').test(r.txt)) fail('keyboard practice ' + d + ' ' + JSON.stringify(r));
    await page.keyboard.press('Escape');
  }

  // ---- 5. A lost house, undo and illegal cuts
  await page.evaluate(() => __fb.load('practice', { diff: 'medium', seed: 99, fresh: true }));
  for (let t = 0; t < 40; t++) {
    if (await page.evaluate(() => __fb.state.over)) break;
    await page.click('#endBtn'); await waitIdle(page);
  }
  await page.waitForSelector('#ov:not([hidden])', { timeout: 4000 });
  r = await page.evaluate(() => ({ lostHouse: __fb.state.houseLost, title: document.querySelector('#resT').textContent, done: __fb.done }));
  if (!r.lostHouse || r.done || !/house/i.test(r.title)) fail('lost house flow ' + JSON.stringify(r));
  const before = await page.evaluate(() => __fb.hist.length);
  await page.click('#resPlay'); // "Undo last turn"
  r = await page.evaluate(() => ({ h: __fb.hist.length, over: __fb.state.over, ov: document.querySelector('#ov').hidden }));
  if (r.h !== before - 1 || r.over || !r.ov) fail('undo after a lost house ' + JSON.stringify(r));
  r = await page.evaluate(() => { const p = __fb.puzzle, s = __fb.init(p); return { burning: __fb.step(p, s, [p.starts[0]]), house: __fb.step(p, s, [p.houses[0]]), three: __fb.step(p, s, [0, 1, 2]) }; });
  if (r.burning !== null || r.house !== null || r.three !== null) fail('illegal cuts accepted ' + JSON.stringify(r));
  console.log('UI lost house, undo and illegal cuts: ok');

  if (errs.length) fail('page errors: ' + errs.join(' | '));
  await browser.close();
  console.log(`${fails.length ? 'FAILED' : 'PASSED'}: ${fails.length} failure(s) in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exitCode = fails.length ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; });

// Earliest-deadline-first: plan[i] = cells that must be stumps by spread i+1.
function window_schedule(plan) {
  const due = [];
  plan.forEach((K, i) => K.forEach((c) => due.push([i + 1, c])));
  due.sort((a, b) => a[0] - b[0]);
  const turns = [];
  for (let t = 1, j = 0; j < due.length; t++) {
    const j0 = j, cut = [];
    while (cut.length < 2 && j < due.length) cut.push(due[j++][1]);
    if (due[j0][0] < t) return null;
    turns.push(cut);
  }
  return turns;
}
