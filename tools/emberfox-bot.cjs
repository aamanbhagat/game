// Fairness test for Emberfox: a bot that reads the trail plays long runs with
// the game's real rules (through its ?debug hook). If the trail ever builds a
// row nobody could pass, the bot dies and this fails.
// The page is served over a tiny local http server (port 4719), so models.glb can load;
// the obstacles' sizes come from those models, so the bot plays the real thing.
// Usage: node tools/emberfox-bot.cjs [runs=2] [seconds=300]
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
const DIR = path.join(__dirname, '../games-src/emberfox'), PORT = 4719;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.txt': 'text/plain', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
});
(async () => {
  const runs = Number(process.argv[2]) || 2, sec = Number(process.argv[3]) || 300;
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 480, height: 300 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/index.html?debug&q=2`);
  await p.waitForFunction(() => window.__ef, null, { timeout: 60000 });
  let failed = 0;
  const kit = await p.evaluate(() => window.__ef.kitLoaded);
  console.log(`Kenney models (models.glb): ${kit ? 'loaded' : 'NOT LOADED'}`);
  if (!kit) failed++;
  for (let r = 0; r < runs; r++) {
    const res = await p.evaluate((sec) => { const ef = window.__ef; ef.start(); let st = 'run', t = 0; while (t < sec && st === 'run') { st = ef.advance(10, true); t += 10; } return { st, dist: Math.round(ef.dist), score: ef.score }; }, sec);
    console.log(`run ${r + 1}: ${res.st === 'run' ? 'survived' : 'DIED'} ${sec} s, ${res.dist} m, score ${res.score}`);
    if (res.st !== 'run') failed++;
  }
  if (errs.length) console.log('page errors', errs);
  await b.close(); server.close();
  process.exitCode = failed || errs.length ? 1 : 0;
})().catch((e) => { console.error(e); server.close(); process.exitCode = 1; });
