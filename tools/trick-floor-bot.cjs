// Level bot for Trick Floor: plays levels 1..N with the game's real physics
// (through its ?debug hook) and fails if any level cannot be cleared.
// Usage: node tools/trick-floor-bot.cjs [levels=100]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(require('url').pathToFileURL(require('path').join(__dirname, '../games-src/trick-floor/index.html')).href + '?debug');
  const res = await p.evaluate((N) => {
    const tf = window.__tf, PW = 0.62, out = [];
    for (let n = 1; n <= N; n++) {
      let ok = false, why = '';
      for (let attempt = 0; attempt < 3 && !ok; attempt++) {
        tf.load(n);
        let t = 0, phase = 'play', hop = null;
        while (t < 90 && phase === 'play') {
          const L = tf.L, P = tf.P, cx = P.x + PW / 2, right = P.x + PW;
          let goRight = true, goLeft = false, jump = false;
          // Must-jump spans: pits, collapse and spike floors, landed crusher blocks, step-ups.
          const must = (c) => L.top[c] == null || L.traps.some((x) => (x.type === 'collapse' && !x.done || x.type === 'spikes') && c >= x.c0 && c < x.c0 + x.w) || L.traps.some((x) => x.type === 'crusher' && x.state === 'down' && c >= x.c0 && c < x.c0 + 2);
          const c = Math.floor(right + 0.15);
          const cur = Math.floor(cx);
          if (P.ground) { hop = null; if (must(c) && !must(cur)) { jump = true; hop = -1e9; } else if (L.top[c] != null && L.top[cur] != null && L.top[c] < L.top[cur]) { jump = true; hop = P.y - 1.5; } }
          else if (hop != null && P.vy < 0 && P.y > hop) jump = true;
          for (const x of L.traps) if (x.type === 'crusher') {
            if (x.state === 'wait' && cx < x.c0 - 1.5 && cx > x.c0 - 4) { goRight = cx < x.c0 - 1.9; }
            if (x.state === 'fall' && cx < x.c0 + 0.5) { goRight = false; }
          }
          tf.press('right', goRight); tf.press('left', goLeft);
          tf.press('jump', jump);
          phase = tf.step(1 / 120); t += 1 / 120;
        }
        tf.press('right', false); tf.press('left', false); tf.press('jump', false);
        ok = phase === 'won'; if (!ok) { const L = tf.L, x = Math.floor(tf.P.x); why = tf.msg + ' x=' + tf.P.x.toFixed(1) + ' | ' + L.top.slice(Math.max(0, x - 7), x + 5).map((v, i) => (x - 7 + i) + ':' + (v == null ? '_' : v) + (L.crack[x - 7 + i] ? 'c' : '')).join(' ') + ' | ' + L.traps.filter(q => q.c0 > x - 8 && q.c0 < x + 5).map(q => q.type + '@' + q.c0 + 'w' + q.w).join(','); }
      }
      out.push(ok ? null : 'level ' + n + ': ' + why);
    }
    return out;
  }, Number(process.argv[2]) || 100);
  const failed = res.filter(Boolean);
  console.log('bot cleared', res.length - failed.length, 'of', res.length, 'levels'); failed.slice(0, 10).forEach((f) => console.log(' ', f));
  console.log("page errors", errs);
  process.exitCode = failed.length || errs.length ? 1 : 0;
  await b.close();
})();
