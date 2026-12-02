// Fairness test for Emberfox: a bot that reads the trail plays long runs with
// the game's real rules (through its ?debug hook). If the trail ever builds a
// row nobody could pass, the bot dies and this fails.
// Usage: node tools/emberfox-bot.cjs [runs=2] [seconds=300]
const { chromium } = require('playwright');
const path = require('path'), url = require('url');
(async () => {
  const runs = Number(process.argv[2]) || 2, sec = Number(process.argv[3]) || 300;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 480, height: 300 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(url.pathToFileURL(path.join(__dirname, '../games-src/emberfox/index.html')).href + '?debug&q=2');
  await p.waitForFunction(() => window.__ef, null, { timeout: 60000 });
  let failed = 0;
  for (let r = 0; r < runs; r++) {
    const res = await p.evaluate((sec) => { const ef = window.__ef; ef.start(); let st = 'run', t = 0; while (t < sec && st === 'run') { st = ef.advance(10, true); t += 10; } return { st, dist: Math.round(ef.dist), score: ef.score }; }, sec);
    console.log(`run ${r + 1}: ${res.st === 'run' ? 'survived' : 'DIED'} ${sec} s, ${res.dist} m, score ${res.score}`);
    if (res.st !== 'run') failed++;
  }
  if (errs.length) console.log('page errors', errs);
  await b.close();
  process.exitCode = failed || errs.length ? 1 : 0;
})();
