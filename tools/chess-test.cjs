// Chess engine test: every level answers with a legal move in time, and the
// Impossible level beats a random mover. Runs against the local game host.
// Usage: node tools/chess-test.cjs   (needs `npm run games:dev` or starts it)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  let host = null;
  try { await fetch('http://chess-play.localhost:8787/?direct=1'); } catch { host = spawn(process.execPath, [path.join(__dirname, 'dev-game-host.mjs')], { stdio: 'ignore' }); await new Promise((r) => setTimeout(r, 2500)); }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://chess-play.localhost:8787/?direct=1&debug');
  await p.waitForFunction(() => window.__chess, null, { timeout: 30000 });
  let fail = 0;
  for (const level of ['beginner', 'easy', 'medium', 'hard', 'impossible']) {
    const r = await p.evaluate(async (level) => {
      const c = window.__chess; const t0 = performance.now();
      c.newGame({ opp: 'cpu', level, color: 'b' });
      while (c.thinking || c.game().history().length === 0) { await new Promise((r) => setTimeout(r, 50)); if (performance.now() - t0 > 30000) return { ok: false, why: 'no move in 30 s' }; }
      return { ok: true, ms: Math.round(performance.now() - t0), move: c.game().history()[0] };
    }, level);
    console.log(`${level.padEnd(11)} ${r.ok ? `first move ${r.move} in ${r.ms} ms` : 'FAIL ' + r.why}`);
    if (!r.ok) fail++;
  }
  // Impossible against a random mover: the engine must win.
  const g = await p.evaluate(async () => {
    const c = window.__chess; c.newGame({ opp: 'cpu', level: 'impossible', color: 'w' });
    for (let i = 0; i < 120 && !c.over; i++) {
      while (c.thinking) await new Promise((r) => setTimeout(r, 30));
      if (c.over) break;
      const moves = c.game().moves({ verbose: true });
      const m = moves[Math.floor(Math.random() * moves.length)];
      c.play(m.from, m.to, m.promotion);
      await new Promise((r) => setTimeout(r, 30));
    }
    while (c.thinking) await new Promise((r) => setTimeout(r, 30));
    return { over: c.over, moves: c.game().history().length };
  });
  console.log(`impossible vs random mover: ${g.over ? g.over.text : 'not finished'} after ${g.moves} half-moves`);
  if (!g.over || g.over.result !== 'loss') fail++;
  if (errs.length) { console.log('page errors', errs); fail++; }
  await b.close(); if (host) host.kill();
  process.exitCode = fail ? 1 : 0;
})();
