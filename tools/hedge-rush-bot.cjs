// Maze and play test for Hedge Rush, through the game's ?debug hook.
// 1. Builds the maze for levels 1..LEVELS in every mode and checks each one here in
//    Node, independently of the game's own checks: mirror symmetry, one connected
//    network, no dead ends, no 2x2 open areas, a side tunnel, the den and its door, a
//    start spot below the den, four golden acorns, and every berry reachable.
// 2. A greedy BFS bot plays each mode for SECONDS of game time (fixed 120 Hz steps),
//    starting a new game whenever it runs out of lives. It fails on page errors,
//    actors off the paths, a fox stuck in the den, a level that does not end when the
//    last berry is eaten, or no progress for a long stretch (a soft lock). Easy must
//    see at least one level cleared.
// Usage: node tools/hedge-rush-bot.cjs [secondsPerMode=600] [levels=300]
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const SECONDS = Number(process.argv[2]) || 600;
const LEVELS = Number(process.argv[3]) || 300;
const MODES = ['easy', 'normal', 'hard'];

function checkMaze(m, where) {
  const { W, H, g, food, start, out } = m, bad = [];
  if (W < 19 || W > 21 || H < 21 || H > 23) bad.push(`size ${W}x${H}`);
  const at = (x, y) => g[y * W + x];
  const path = (x, y) => y >= 0 && y < H && at(((x % W) + W) % W, y) === 1;
  const D = [[0, -1], [-1, 0], [0, 1], [1, 0]];
  let tiles = 0, first = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (at(x, y) !== at(W - 1 - x, y)) { bad.push(`not mirrored at ${x},${y}`); y = H; break; }
    if (at(x, y) !== 1) continue;
    tiles++; if (first < 0) first = y * W + x;
    const n = D.filter(([dx, dy]) => path(x + dx, y + dy)).length;
    if (n < 2) bad.push(`dead end at ${x},${y}`);
    if (x < W - 1 && y < H - 1 && path(x + 1, y) && path(x, y + 1) && path(x + 1, y + 1)) bad.push(`2x2 open at ${x},${y}`);
  }
  // reachability from Bramble's start
  const seen = new Uint8Array(W * H), st = [start[1] * W + start[0]];
  if (!path(start[0], start[1])) bad.push('start is not on a path');
  seen[st[0]] = 1; let reached = 1;
  while (st.length) {
    const i = st.pop(), x = i % W, y = (i / W) | 0;
    for (const [dx, dy] of D) { const nx = (x + dx + W) % W, ny = y + dy; if (path(nx, ny) && !seen[ny * W + nx]) { seen[ny * W + nx] = 1; reached++; st.push(ny * W + nx); } }
  }
  if (reached !== tiles) bad.push(`only ${reached} of ${tiles} path tiles reachable`);
  let berries = 0, acorns = 0;
  for (let i = 0; i < W * H; i++) if (food[i]) {
    if (food[i] === 1) berries++; else acorns++;
    if (!seen[i]) bad.push(`food at ${i % W},${(i / W) | 0} unreachable`);
  }
  if (acorns !== 4) bad.push(`${acorns} acorns`);
  if (berries < 100) bad.push(`only ${berries} berries`);
  let tunnels = 0; for (let y = 0; y < H; y++) if (at(0, y) === 1 && at(W - 1, y) === 1) tunnels++;
  if (!tunnels) bad.push('no side tunnel');
  // den: a door below the exit tile, den floor below the door, walls either side of the door
  const doorY = out[1] + 1;
  if (at(out[0], out[1]) !== 1) bad.push('den exit is not a path');
  if (at(out[0], doorY) !== 2) bad.push('no den door');
  if (at(out[0], doorY + 1) !== 3) bad.push('no den behind the door');
  if (at(out[0] - 1, doorY) !== 0 || at(out[0] + 1, doorY) !== 0) bad.push('door not set in a wall');
  if (start[1] <= doorY + 1 || Math.abs(start[0] - (W - 1) / 2) > 0.5) bad.push('start is not below the den');
  return bad.length ? where + ': ' + bad.slice(0, 4).join('; ') : null;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(path.join(__dirname, '../games-src/hedge-rush/index.html')).href + '?debug');
  let failed = 0;

  // ---- 1. maze generator ----
  const t0 = Date.now();
  let checked = 0; const mazeFails = []; const seeds = new Set();
  for (const mode of MODES) {
    const mazes = await page.evaluate(({ mode, N }) => {
      const hr = window.__hr, out = [];
      for (let L = 1; L <= N; L++) {
        const m = hr.genMaze(L, hr.MODES[mode].ix);
        out.push({ W: hr.W, H: hr.H, g: Array.from(m.g), food: Array.from(m.food), start: hr.START, out: hr.OUT, key: Array.from(m.g).join('') });
      }
      return out;
    }, { mode, N: LEVELS });
    mazes.forEach((m, i) => { checked++; seeds.add(m.key); const r = checkMaze(m, `${mode} level ${i + 1}`); if (r) mazeFails.push(r); });
  }
  console.log(`mazes: ${checked} checked (levels 1-${LEVELS} x ${MODES.length} modes), ${seeds.size} distinct, ${mazeFails.length} failed, ${Date.now() - t0} ms`);
  mazeFails.slice(0, 10).forEach((f) => console.log('  ' + f));
  if (mazeFails.length) failed++;

  const params = await page.evaluate(() => { const hr = window.__hr; return ['easy', 'normal', 'hard'].map((m) => [1, 5, 11, 300].map((L) => { const p = hr.levelParams(L, hr.MODES[m]); return `L${L} fox ${(p.fv / p.pv * 100).toFixed(0)}% dizzy ${p.dizzy.toFixed(1)}s`; }).join(' | ')); });
  MODES.forEach((m, i) => console.log(`  ${m.padEnd(6)} ${params[i]}`));

  // ---- 2. play ----
  for (const mode of MODES) {
    const r = await page.evaluate(({ mode, secs }) => {
      const hr = window.__hr, DT = hr.DT, W = hr.W, H = hr.H, D = hr.DIRS;
      const res = { games: 0, levelsCleared: 0, maxLevel: 1, deaths: 0, bonks: 0, best: 0, problems: [] };
      const problem = (s) => { if (res.problems.length < 8) res.problems.push(`t=${simT.toFixed(1)} L${hr.level}: ${s}`); };
      let simT = 0, seed = 1;
      const path = (x, y) => y >= 0 && y < H && hr.maze.g[y * W + (((x % W) + W) % W)] === 1;
      const tile = (e) => [((Math.round(e.x) % W) + W) % W, Math.round(e.y)];
      function bfs(sx, sy, blocked, goal) {
        const prev = new Int16Array(W * H).fill(-1), q = [sy * W + sx]; prev[q[0]] = q[0];
        for (let h = 0; h < q.length; h++) {
          const i = q[h], x = i % W, y = (i / W) | 0;
          if (h > 0 && goal(x, y)) { let j = i; while (prev[j] !== q[0]) j = prev[j]; const jx = j % W, jy = (j / W) | 0; for (let d = 0; d < 4; d++) if (((sx + D[d][0] + W) % W) === jx && sy + D[d][1] === jy) return d; }
          for (const [dx, dy] of D) { const nx = (x + dx + W) % W, ny = y + dy, n = ny * W + nx; if (path(nx, ny) && prev[n] < 0 && !blocked[n]) { prev[n] = i; q.push(n); } }
        }
        return -1;
      }
      function danger() {
        const dist = new Int16Array(W * H).fill(99);
        for (const f of hr.foxes) {
          if (f.mode !== 'run' || f.dizzy) continue;
          const [fx, fy] = tile(f), q = [[fx, fy, 0]]; dist[fy * W + fx] = 0;
          for (let h = 0; h < q.length; h++) { const [x, y, d] = q[h]; if (d >= 3) continue; for (const [dx, dy] of D) { const nx = (x + dx + W) % W, ny = y + dy; if (path(nx, ny) && dist[ny * W + nx] > d + 1) { dist[ny * W + nx] = d + 1; q.push([nx, ny, d + 1]); } } }
        }
        return dist;
      }
      function choose() {
        const p = hr.player, [dx, dy] = D[p.dir];
        let sx = ((Math.round(p.x + dx * 0.499) % W) + W) % W, sy = Math.round(p.y + dy * 0.499);
        if (!path(sx, sy)) { [sx, sy] = tile(p); }
        const dist = danger(), blocked = new Uint8Array(W * H);
        for (let i = 0; i < W * H; i++) if (dist[i] <= 2) blocked[i] = 1;
        const [cx0, cy0] = tile(p);
        if (dist[sy * W + sx] <= 1 && !(sx === cx0 && sy === cy0)) return (p.dir + 2) & 3; // fox right ahead: turn back
        const dizzyHunt = hr.dizzyT > 1.5;
        const goal = (x, y) => hr.food[y * W + x] > 0 || (hr.item && x === hr.START[0] && y === hr.START[1]) ||
          (dizzyHunt && hr.foxes.some((f) => f.mode === 'run' && f.dizzy && tile(f)[0] === x && tile(f)[1] === y));
        let d = bfs(sx, sy, blocked, goal);
        if (d >= 0) return d;
        // nothing safe to aim for: step to the neighbour furthest from the foxes
        let best = -1, bd = -1;
        for (let k = 0; k < 4; k++) { const nx = (sx + D[k][0] + W) % W, ny = sy + D[k][1]; if (path(nx, ny) && dist[ny * W + nx] > bd) { bd = dist[ny * W + nx]; best = k; } }
        return best >= 0 ? best : p.dir;
      }
      let lastScore = -1, lastProgress = 0, lastLives = 0, emptySince = -1, levelAt = 0;
      const denT = [0, 0, 0, 0];
      while (simT < secs) {
        hr.start(mode, { seed: seed++ }); res.games++;
        lastProgress = simT; lastLives = hr.lives; lastScore = hr.score;
        let lvl = hr.level;
        while (hr.state === 'play' && simT < secs) {
          if (hr.phase === 'run') hr.input.dir = choose();
          const before = hr.foxes.map((f) => f.mode);
          hr.step(DT, true); simT += DT;
          hr.foxes.forEach((f, i) => { if (before[i] === 'run' && f.mode === 'eyes') res.bonks++; });
          if (hr.score !== lastScore || hr.lives !== lastLives || hr.level !== lvl) { lastProgress = simT; }
          if (hr.lives < lastLives) res.deaths++;
          lastScore = hr.score; lastLives = hr.lives;
          if (hr.level !== lvl) { res.levelsCleared++; lvl = hr.level; levelAt = simT; emptySince = -1; }
          res.maxLevel = Math.max(res.maxLevel, hr.level);
          // invariants
          if (hr.foodLeft === 0) { if (emptySince < 0) emptySince = simT; else if (simT - emptySince > 5) { problem('all berries eaten but the level did not end'); emptySince = 1e9; } }
          if (simT - lastProgress > 45) { problem('no progress for 45 s (phase ' + hr.phase + ')'); lastProgress = simT; }
          const p = hr.player, [px, py] = tile(p);
          if (!path(px, py) || (Math.abs(p.x - Math.round(p.x)) > 1e-6 && Math.abs(p.y - Math.round(p.y)) > 1e-6)) problem(`Bramble off the path at ${p.x.toFixed(2)},${p.y.toFixed(2)}`);
          hr.foxes.forEach((f, i) => {
            if (f.mode === 'run' || f.mode === 'eyes') { const [fx, fy] = tile(f); if (!path(fx, fy) || (Math.abs(f.x - Math.round(f.x)) > 1e-6 && Math.abs(f.y - Math.round(f.y)) > 1e-6)) problem(`fox ${i} off the path at ${f.x.toFixed(2)},${f.y.toFixed(2)}`); }
            if (hr.phase === 'run' && (f.mode === 'den' || f.mode === 'leave' || f.mode === 'enter')) { denT[i] += DT; if (denT[i] > 25) { problem(`fox ${i} stuck in the den`); denT[i] = -1e9; } } else denT[i] = 0;
          });
        }
        res.best = Math.max(res.best, hr.score);
        if (hr.state === 'play') break;
      }
      res.t = simT;
      return res;
    }, { mode, secs: SECONDS });
    const need = mode === 'easy' ? r.levelsCleared >= 1 : true;
    const ok = !r.problems.length && need;
    if (!ok) failed++;
    console.log(`${mode.padEnd(7)} ${ok ? 'ok    ' : 'FAILED'} ${r.t.toFixed(0)}s games=${r.games} levelsCleared=${r.levelsCleared} maxLevel=${r.maxLevel} deaths=${r.deaths} bonks=${r.bonks} best=${r.best}`);
    r.problems.forEach((p) => console.log('   ' + p));
    if (!need) console.log('   the bot never cleared a level on Easy');
  }
  if (errors.length) { console.log('page errors:', errors.slice(0, 5)); failed++; }
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
