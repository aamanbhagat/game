// Rules and strength bot for Ludo: drives the pure rules engine exposed by the
// game's ?debug hook (window.__ludo). Checks the rules on hand-built positions,
// plays thousands of computer-vs-computer games (2/3/4 players, Classic and
// Quick) watching for illegal moves, stuck games and exceptions, and measures
// Hard and Normal against Easy. Exits 1 on any failure.
// Usage: node tools/ludo-bot.cjs [games=2400] [strengthGames=1000] [seed]
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const GAMES = Number(process.argv[2]) || 2400;
const STRENGTH = Number(process.argv[3]) || 1000;
const SEED = process.argv[4] != null ? Number(process.argv[4]) : Math.floor(Math.random() * 1e9);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(path.join(__dirname, '../games-src/ludo/index.html')).href + '?debug');
  await page.waitForFunction(() => window.__ludo, null, { timeout: 10000 });
  let failed = 0;

  // ---- Rule checks ----
  const rules = await page.evaluate(() => {
    const L = window.__ludo, out = [];
    const ok = (name, cond) => out.push([name, !!cond]);
    const fresh = (o) => L.newGame(Object.assign({ players: 4, seats: ['human', 'human', 'human', 'human'] }, o), 1);
    const at = (s, die) => L.resolveRoll(s, die);
    const put = (tok, turn, o) => { const s = fresh(o); s.tok = tok; s.turn = turn; return s; };
    let s = fresh();
    ok('a token needs a 6 to leave the yard', [1, 2, 3, 4, 5].every((d) => L.legalMoves(s, d).length === 0) && L.legalMoves(s, 6).length === 4 && L.legalMoves(s, 6).every((m) => m.from === -1 && m.to === 0));
    let r = at(s, 3);
    ok('no legal move passes the turn', r.last.none && r.turn === 1 && r.phase === 'roll');
    r = at(s, 6);
    ok('a 6 lets you move', r.phase === 'move' && r.turn === 0);
    r = L.applyMove(r, { t: 0 });
    ok('a 6 grants another roll', r.tok[0][0] === 0 && r.turn === 0 && r.phase === 'roll' && r.last.extra);
    // three 6s in a row
    s = put([[10, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0);
    r = L.applyMove(at(s, 6), { t: 0 });
    r = L.applyMove(at(r, 6), { t: 0 });
    const before = r.tok[0].slice();
    r = at(r, 6);
    ok('three 6s in a row forfeit the turn', r.last.forfeit && r.turn === 1 && r.phase === 'roll' && r.sixes === 0 && r.tok[0].join() === before.join());
    // a non-6 resets the count
    s = put([[10, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0);
    r = L.applyMove(at(s, 6), { t: 0 });
    ok('after a normal roll the turn passes', (() => { const q = L.applyMove(at(r, 2), { t: 0 }); return q.turn === 1 && !q.last.extra; })());
    // capture on a normal square: Red at 10 (track 10), Green at relative 49 = track (13+49)%52 = 10
    s = put([[7, -1, -1, -1], [49, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0);
    r = at(s, 3);
    const mv = L.legalMoves(r, 3);
    ok('capture is listed', mv.length === 1 && mv[0].cap.length === 1 && mv[0].cap[0][0] === 1);
    r = L.applyMove(r, mv[0]);
    ok('capture sends the victim home to its yard and grants another roll', r.tok[1][0] === -1 && r.tok[0][0] === 10 && r.turn === 0 && r.phase === 'roll' && r.last.extra);
    // no capture on a star (track 8) or a start square (track 13)
    s = put([[5, -1, -1, -1], [47, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0);
    r = at(s, 3);
    ok('no capture on a star square', L.isSafe(8) && L.legalMoves(r, 3)[0].cap.length === 0 && (() => { const q = L.applyMove(r, { t: 0 }); return q.tok[1][0] === 47 && q.tok[0][0] === 8 && q.turn === 1; })());
    s = put([[10, -1, -1, -1], [0, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0);
    r = at(s, 3);
    ok('no capture on a start square', L.legalMoves(r, 3)[0].cap.length === 0 && L.applyMove(r, { t: 0 }).tok[1][0] === 0);
    // home column tokens cannot be captured: Green on its track 10 cannot reach Red's column
    s = put([[52, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0);
    ok('exact roll needed for home', L.legalMoves(s, 5).length === 0 && L.legalMoves(s, 4).length === 1 && L.legalMoves(s, 4)[0].to === 56 && at(s, 5).last.none);
    r = L.applyMove(at(s, 4), { t: 0 });
    ok('reaching home grants another roll', r.tok[0][0] === 56 && r.turn === 0 && r.last.home && r.last.extra);
    ok('home column entered after square 50', (() => { const q = put([[48, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]], 0); return L.legalMoves(q, 5)[0].to === 53 && L.legalMoves(q, 5)[0].cap.length === 0; })());
    // finishing: last token home ends a 2-player game
    s = L.newGame({ players: 2, tokens: 2, seats: ['human', 'human'] }, 1);
    s.tok[0] = [56, 55];
    r = L.applyMove(at(s, 1), { t: 1 });
    ok('all tokens home wins; 2-player game is over', r.over && r.fin.join() === '0,2' && r.phase === 'over');
    s = fresh(); s.tok[0] = [56, 56, 56, 55];
    r = L.applyMove(at(s, 1), { t: 3 });
    ok('4-player game continues for 2nd place, finisher gets no extra roll', !r.over && r.fin.join() === '0' && r.turn === 1);
    ok('finished players are skipped', (() => { let q = r; q = at(q, 1); q = at(q, 1); q = at(q, 1); return q.turn === 1; })());
    // illegal moves are refused
    let threw = false; try { L.applyMove(at(fresh(), 6), { t: 7 }); } catch (e) { threw = true; }
    ok('illegal move throws', threw);
    // dice are fair-ish and seeded
    const counts = [0, 0, 0, 0, 0, 0, 0]; let q = L.newGame({ players: 2 }, 123);
    for (let i = 0; i < 60000; i++) { const n = L.roll(Object.assign({}, q, { phase: 'roll', over: false, sixes: 0 })); counts[n.die]++; q = Object.assign({}, q, { seed: n.seed }); }
    ok('die is uniform (each face 16.7% +/- 0.7%)', counts.slice(1).every((c) => Math.abs(c / 60000 - 1 / 6) < 0.007));
    const a = L.roll(L.newGame({}, 99)), b = L.roll(L.newGame({}, 99));
    ok('dice are seeded', a.die === b.die && a.seed === b.seed);
    return out;
  });
  for (const [name, pass] of rules) { if (!pass) { failed++; console.log('FAIL rule: ' + name); } }
  console.log(`rules: ${rules.filter((r) => r[1]).length}/${rules.length} passed`);

  // ---- Simulation ----
  const sim = await page.evaluate(({ games, seed }) => {
    const L = window.__ludo;
    let r = seed >>> 0;
    const rand = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const LV = ['easy', 'normal', 'hard'], CAP = 6000;
    const res = { games: 0, finished: 0, illegal: 0, invariant: 0, exceptions: [], stuck: 0, maxRolls: 0, rolls: 0, byCfg: {} };
    const check = (s) => {
      for (const c of s.colors) for (const p of s.tok[c]) if (!(Number.isInteger(p) && p >= -1 && p <= 56)) return false;
      const seen = {};
      for (const c of s.colors) s.tok[c].forEach((p) => { if (p >= 0 && p <= 50) { const g = L.glob(c, p); (seen[g] = seen[g] || new Set()).add(c); } });
      for (const g in seen) if (seen[g].size > 1 && !L.isSafe(+g)) return false;
      return true;
    };
    for (let i = 0; i < games; i++) {
      const players = [2, 3, 4][i % 3], tokens = (Math.floor(i / 3) % 2) ? 2 : 4;
      const seats = [0, 1, 2, 3].map(() => LV[Math.floor(rand() * 3)]);
      const key = players + 'p ' + (tokens === 2 ? 'quick' : 'classic');
      const bc = res.byCfg[key] = res.byCfg[key] || { n: 0, rolls: 0 };
      try {
        let s = L.newGame({ players, tokens, seats }, (rand() * 4294967296) >>> 0), n = 0;
        while (!s.over && n < CAP) {
          s = L.roll(s); n++;
          if (s.phase === 'move') {
            const legal = L.legalMoves(s, s.die), m = L.aiMove(s, s.die, s.seats[s.turn], rand);
            if (!m || !legal.some((x) => x.t === m.t && x.to === m.to)) { res.illegal++; break; }
            s = L.applyMove(s, m);
          }
          if (!check(s)) { res.invariant++; break; }
        }
        res.games++; res.rolls += n; bc.n++; bc.rolls += n;
        if (s.over) { res.finished++; if (s.fin.length !== players || new Set(s.fin).size !== players) res.invariant++; }
        else res.stuck++;
        res.maxRolls = Math.max(res.maxRolls, n);
      } catch (e) { res.exceptions.push(String(e)); }
    }
    return res;
  }, { games: GAMES, seed: SEED });
  console.log(`simulation: ${sim.finished}/${sim.games} games finished (seed ${SEED}), avg ${(sim.rolls / Math.max(1, sim.games)).toFixed(0)} rolls, max ${sim.maxRolls}; illegal ${sim.illegal}, invariant breaks ${sim.invariant}, stuck ${sim.stuck}, exceptions ${sim.exceptions.length}`);
  console.log('  ' + Object.entries(sim.byCfg).map(([k, v]) => `${k}: ${v.n} games, ${(v.rolls / v.n).toFixed(0)} rolls`).join(' | '));
  if (sim.finished !== GAMES || sim.illegal || sim.invariant || sim.stuck || sim.exceptions.length) { failed++; console.log('FAIL simulation', sim.exceptions.slice(0, 3)); }

  // ---- Strength ----
  const duel = (a, b, tokens) => page.evaluate(({ a, b, games, seed, tokens }) => {
    const L = window.__ludo;
    let r = seed >>> 0;
    const rand = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    let wins = 0;
    for (let i = 0; i < games; i++) {
      // alternate who sits first (Red moves first)
      const first = i % 2 === 0, seats = first ? [a, 'x', b] : [b, 'x', a];
      let s = L.newGame({ players: 2, tokens, seats: [seats[0], null, seats[2], null] }, (rand() * 4294967296) >>> 0);
      let n = 0;
      while (!s.over && n++ < 6000) { s = L.roll(s); if (s.phase === 'move') s = L.applyMove(s, L.aiMove(s, s.die, s.seats[s.turn], rand)); }
      if (!s.over) return -1;
      if (s.fin[0] === (first ? 0 : 2)) wins++;
    }
    return wins / games;
  }, { a, b, games: STRENGTH, seed: SEED + a.length * 7 + tokens, tokens });
  const hardEasy = await duel('hard', 'easy', 4), normalEasy = await duel('normal', 'easy', 4), hardNormal = await duel('hard', 'normal', 4);
  const hardEasyQ = await duel('hard', 'easy', 2);
  const pct = (v) => (v * 100).toFixed(1) + '%';
  console.log(`strength (${STRENGTH} two-player games each, Classic): Hard vs Easy ${pct(hardEasy)}, Normal vs Easy ${pct(normalEasy)}, Hard vs Normal ${pct(hardNormal)}; Quick: Hard vs Easy ${pct(hardEasyQ)}`);
  if (hardEasy <= 0.7) { failed++; console.log('FAIL Hard should beat Easy more than 70% of the time'); }
  if (normalEasy <= 0.55) { failed++; console.log('FAIL Normal should beat Easy more than 55% of the time'); }
  if (hardNormal < 0.5) { failed++; console.log('FAIL Hard should not lose to Normal'); }

  if (errors.length) { failed++; console.log('page errors', errors.slice(0, 5)); }
  await browser.close();
  console.log(failed ? `FAILED (${failed})` : 'ALL PASSED');
  process.exit(failed ? 1 : 0);
})();
