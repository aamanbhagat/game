// Fairness bot for Mesa Dash: plays every mode for N seconds of game time at
// fixed 120 Hz steps through the game's ?debug hook, reading the obstacles
// ahead and trying a few jump/duck plans with the game's own physics.
// Exits 1 if Pip crashes in any mode (or the page throws).
// Usage: node tools/mesa-dash-bot.cjs [secondsPerMode=180] [seed]
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const SECONDS = Number(process.argv[2]) || 180;
const SEED = process.argv[3] != null ? Number(process.argv[3]) : null;
const MODES = ['easy', 'normal', 'hard', 'extreme'];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(path.join(__dirname, '../games-src/mesa-dash/index.html')).href + '?debug');
  let failed = 0;
  for (const mode of MODES) {
    const seed = SEED != null ? SEED : Math.floor(Math.random() * 1e9);
    const r = await page.evaluate(({ mode, secs, seed }) => {
      const md = window.__md, DT = md.DT;
      // [hold jump for s (-1 = no jump), hold duck for s]
      const plans = [[-1, 0], [-1, 0.3], [-1, 0.6], [0.02, 0], [0.06, 0], [0.1, 0], [0.14, 0], [0.2, 0]];
      function survive(pl, horizon) {
        const p = md.clonePip(); let tau = 0;
        const n = Math.round(horizon / DT);
        for (let i = 0; i < n; i++) {
          tau += DT;
          md.pipStep(p, { jump: pl[0] >= 0 && tau <= pl[0] + DT / 2, duck: tau <= pl[1] }, DT);
          const o = md.hitAt(p, tau);
          if (o) return { tau, o };
        }
        return { tau: horizon, o: null };
      }
      md.start(mode, { manual: true, seed });
      let commit = null, held = 0, jumps = 0, ducks = 0;
      const H = 1.1;
      while (md.T < secs && md.state === 'run') {
        if (commit) {
          held += DT;
          md.input.jump = held <= commit[0] + DT / 2;
          if (md.pip.ground && !md.input.jump && held > commit[0] + DT) commit = null;
        }
        if (!commit) {
          // Waiting is best unless running on hits something. Then take the first plan
          // (in order of preference) that gets past that obstacle, preferring one that
          // survives the whole horizon; with none yet, keep running and look again.
          let best = plans[0];
          const run = survive(plans[0], H);
          if (run.o && run.tau < 0.8) {
            let pass = null;
            for (const pl of plans.slice(1)) {
              const s = survive(pl, H);
              if (s.o === run.o) continue;
              if (!s.o) { pass = pl; break; }
              if (!pass) pass = pl;
            }
            if (pass) best = pass;
          }
          if (best[0] >= 0) { commit = best; held = DT; md.input.jump = true; md.input.duck = false; jumps++; }
          else { md.input.jump = false; if (best[1] > 0 && !md.input.duck) ducks++; md.input.duck = best[1] > 0; }
        }
        md.step(DT, true);
      }
      const o = md.state !== 'run' ? md.obs.filter((o) => o.x - md.dist < 200).map((o) => o.type + '@' + Math.round(o.x - md.dist) + ' w' + Math.round(o.w) + ' h' + Math.round(o.h)).join(', ') : '';
      return { state: md.state, t: md.T, score: md.score, speed: Math.round(md.speed), jumps, ducks, near: o, pip: md.state !== 'run' ? JSON.stringify({ h: md.pip.h.toFixed(1), vy: Math.round(md.pip.vy), duck: md.pip.duck }) : '' };
    }, { mode, secs: SECONDS, seed });
    const ok = r.state === 'run';
    if (!ok) failed++;
    console.log(`${mode.padEnd(8)} ${ok ? 'survived' : 'CRASHED '} t=${r.t.toFixed(1)}s score=${r.score} speed=${r.speed} jumps=${r.jumps} ducks=${r.ducks} seed=${seed}${ok ? '' : '\n   near: ' + r.near + ' pip ' + r.pip}`);
  }
  if (errors.length) console.log('page errors:', errors);
  await browser.close();
  process.exitCode = failed || errors.length ? 1 : 0;
})();
