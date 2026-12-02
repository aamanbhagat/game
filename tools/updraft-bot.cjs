// Level bot for Updraft. For every mode it builds levels 1..N, then plays each one
// through the game's real fixed-step update (the ?debug hook) using the route the
// level checker found, and fails if any level cannot be finished. It also checks
// that levels are deterministic, that dying sends you back to the right place
// (lantern checkpoint, or the level start in Ultra), and that a fresh route can be
// found from the checkpoint at whatever moment you respawn.
// Usage: node tools/updraft-bot.cjs [levels=100] [modes=normal,hard,super,ultra]
const { chromium } = require('playwright');
const path = require('path'), url = require('url');
const N = Number(process.argv[2]) || 100;
const MODES = (process.argv[3] || 'normal,hard,super,ultra').split(',');
const FILE = url.pathToFileURL(path.join(__dirname, '../games-src/updraft/index.html')).href + '?debug';

async function runMode(browser, mode) {
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(FILE);
  const out = { mode, pass: 0, fail: [], slowest: { n: 0, ms: 0 }, genMs: 0, respawn: 0, respawnFail: [], determinism: [], hazard: 0 };
  for (let n = 1; n <= N; n++) {
    const r = await page.evaluate(([mode, n]) => {
      const U = window.__up, t0 = performance.now();
      const L = U.generate(mode, n), ms = performance.now() - t0;
      const res = { ms, segs: L.segs.length, run: L.run };
      // 1) play the whole level with the found route through the real game step
      U.start(mode, n);
      let st = U.play(L.sol); st = U.settle();
      res.won = st === 'won'; res.state = st; res.deaths = U.deaths; res.time = U.winTime;
      if (!res.won) { const P = U.player; res.where = [P.x.toFixed(1), P.y.toFixed(1), P.f]; }
      // 2) determinism: an uncached rebuild of every 7th level must match exactly
      if (n % 7 === 1) { const a = U.hash(L), b = U.hash(U.fresh(mode, n)); res.det = a === b ? 'ok' : a + ' != ' + b; }
      // 3) dying and respawning (every 3rd level)
      if (n % 3 === 0) {
        U.start(mode, n);
        const ultra = mode === 'ultra';
        let lit = ultra ? 'none' : U.play(L.sol, 'lantern');
        if (!ultra && !String(lit).startsWith('lit')) { res.resp = 'skip (no lantern in this level)'; }
        else {
          const d0 = U.deaths;
          // walk a little way on, then lose every heart
          if (!ultra) { const i = +lit.split(':')[1]; U.play(L.sol.slice(i, i + 12), 'death'); }
          else U.play(L.sol.slice(0, 40), 'death');
          let g = 0; while (U.state === 'play' && U.deaths === d0 && g++ < 5) U.hurtNow();
          const lan = ultra ? null : U.level.lanterns[U.cp];
          U.settle();
          const P = U.player;
          if (U.deaths !== d0 + 1) res.resp = 'death not counted (' + U.deaths + ')';
          else if (ultra && (P.f !== 0 || Math.abs(P.x - U.level.sx) > 0.01)) res.resp = 'Ultra did not restart the level';
          else if (!ultra && (Math.abs(P.x - lan.sx) > 0.01 || Math.abs(P.y - lan.sy) > 0.01)) res.resp = 'respawned at ' + P.x + ',' + P.y + ' not at lantern ' + lan.sx + ',' + lan.sy;
          else if (U.hearts !== U.MODES[mode].hearts) res.resp = 'hearts not refilled';
          else {
            // a new route from where we stand now, at whatever moment it is
            const route = ultra ? L.sol : U.solveFrom();
            if (!route) res.resp = 'no route from checkpoint';
            else { U.play(route); const s2 = U.settle(); res.resp = s2 === 'won' ? 'ok' : 'route from checkpoint ended ' + s2; }
          }
        }
      }
      // 4) a real hazard hurts: stand Nim on a thorn tile
      if (n % 5 === 0) {
        const lv = U.level; let at = -1;
        for (let i = 0; i < lv.tiles.length && at < 0; i++) if (lv.tiles[i] === 3) at = i;
        if (at >= 0) {
          U.start(mode, n);
          const tx = at % lv.W, ty = (at / lv.W) | 0, P = U.player, h0 = U.hearts, d0 = U.deaths;
          P.x = tx * 16 + 3; P.y = (ty + 1) * 16 - 12; P.gr = 1; P.vy = 0;
          U.step(1 / 120);
          res.hz = U.hearts < h0 || U.deaths > d0 ? 'ok' : 'thorn did not hurt';
        }
      }
      return res;
    }, [mode, n]);
    out.genMs += r.ms;
    if (r.ms > out.slowest.ms) out.slowest = { n, ms: Math.round(r.ms), segs: r.segs };
    if (r.won) out.pass++; else out.fail.push('level ' + n + ': ended ' + r.state + ' at ' + (r.where || []).join(','));
    if (r.det && r.det !== 'ok') out.determinism.push('level ' + n + ': ' + r.det);
    if (r.resp) { if (r.resp === 'ok') out.respawn++; else if (!r.resp.startsWith('skip')) out.respawnFail.push('level ' + n + ': ' + r.resp); }
    if (r.hz) { if (r.hz === 'ok') out.hazard++; else out.fail.push('level ' + n + ': ' + r.hz); }
  }
  // the real-time loop runs without errors for a moment
  await page.evaluate(() => window.__up.start('normal', 2, { manual: false }));
  await page.waitForTimeout(800);
  out.errors = errs;
  await page.close();
  return out;
}

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch();
  const results = await Promise.all(MODES.map((m) => runMode(browser, m)));
  await browser.close();
  let bad = 0;
  for (const r of results) {
    console.log(`${r.mode.padEnd(7)} cleared ${r.pass}/${N}  respawn checks ok ${r.respawn}  thorn checks ok ${r.hazard}  avg build ${Math.round(r.genMs / N)} ms  slowest level ${r.slowest.n} (${r.slowest.ms} ms, ${r.slowest.segs} segments)`);
    for (const f of [...r.fail, ...r.respawnFail, ...r.determinism].slice(0, 12)) console.log('   FAIL', f);
    if (r.errors.length) console.log('   page errors:', r.errors.slice(0, 5));
    bad += r.fail.length + r.respawnFail.length + r.determinism.length + r.errors.length;
  }
  console.log(`${bad ? 'FAILED' : 'OK'} in ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exitCode = bad ? 1 : 0;
})();
