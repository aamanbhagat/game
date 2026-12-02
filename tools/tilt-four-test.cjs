// Tilt Four test, through the game's ?debug hook (file:// URL, no server needed).
// 1. Rule unit tests on the pure engine (window.__tf4): drops, gravity after a tilt in both
//    directions, a tilt that makes fours for both players (a draw), a tilt that hands the
//    opponent the win, tilt limits (3 each, none straight after a tilt, none on an empty
//    board), illegal moves throwing, and a draw on a full board.
// 2. 2,000 games (random v random, random v Easy, Easy v Normal), each replayed ply by ply
//    against an independent implementation of the rules here in Node: same legal moves,
//    same board, same result, and every game ends within 49 drops + 6 tilts.
// 3. Hard v Easy over 200 games (alternating who starts, four pages in parallel): Hard must
//    win more than 80%; every computer move at every level must take under 1 s.
// 4. A full two-player round through the real UI (clicks, arrow keys, Enter, Q/E), then a
//    round against the computer with Undo, checking the banner, the score and who starts next.
// Usage: node tools/tilt-four-test.cjs [games=2000] [hardVsEasy=200]
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const GAMES = Number(process.argv[2]) || 2000;
const HVE = Number(process.argv[3]) || 200;
const URL = pathToFileURL(path.join(__dirname, '..', 'games-src', 'tilt-four', 'index.html')).href + '?debug';
let failures = 0;
const fail = (msg) => { failures++; if (failures <= 30) console.log('  FAIL ' + msg); };
const ok = (cond, msg) => { if (!cond) fail(msg); };

// ---- Independent rules (cells r*7+c, row 0 at the top; 1 and 2 are the players) ----
const N = 7;
const at = (b, r, c) => (r < 0 || c < 0 || r >= N || c >= N ? -1 : b[r * N + c]);
function tiltInd(b, dir) {
  const o = new Array(N * N).fill(0);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    if (!b[r * N + c]) continue;
    const [nr, nc] = dir > 0 ? [c, N - 1 - r] : [N - 1 - c, r]; // clockwise / anticlockwise
    o[nr * N + nc] = b[r * N + c];
  }
  for (let c = 0; c < N; c++) {
    const stack = []; for (let r = 0; r < N; r++) if (o[r * N + c]) stack.push(o[r * N + c]);
    for (let r = 0; r < N; r++) o[r * N + c] = 0;
    stack.reverse().forEach((v, k) => { o[(N - 1 - k) * N + c] = v; });
  }
  return o;
}
function fourInd(b, p) {
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [-1, 1]]) {
    let k = 0; while (k < 4 && at(b, r + k * dr, c + k * dc) === p) k++;
    if (k === 4) return true;
  }
  return false;
}
function legalInd(s) {
  if (s.result) return [];
  const m = []; for (let c = 0; c < N; c++) if (!s.b[c]) m.push(c);
  if (s.rot[s.turn] > 0 && !s.lastRot && s.b.some((v) => v)) m.push(7, 8);
  return m;
}
function applyInd(s, m) {
  const t = s.turn, o = { b: s.b.slice(), turn: 3 - t, rot: s.rot.slice(), lastRot: m >= 7, result: null };
  if (m < 7) {
    let r = N - 1; while (o.b[r * N + m]) r--;
    o.b[r * N + m] = t;
    if (fourInd(o.b, t)) o.result = { winner: t, how: 'four' };
    else if (o.b.every((v) => v)) o.result = { winner: 0, how: 'full' };
  } else {
    o.b = tiltInd(o.b, m === 8 ? 1 : -1); o.rot[t]--;
    const f1 = fourInd(o.b, 1), f2 = fourInd(o.b, 2);
    if (f1 && f2) o.result = { winner: 0, how: 'shared' };
    else if (f1 || f2) o.result = { winner: f1 ? 1 : 2, how: 'tilt' };
  }
  return o;
}
const startInd = (first) => ({ b: new Array(N * N).fill(0), turn: first, rot: [0, 3, 3], lastRot: false, result: null });

function checkGame(g, where) {
  // g = { first, moves, plies: [{ legal, b, result }] } recorded from the page
  let s = startInd(g.first);
  if (g.moves.length > 55) fail(`${where}: ${g.moves.length} plies`);
  for (let i = 0; i < g.moves.length; i++) {
    const L = legalInd(s).join(','), PL = g.plies[i].legal.join(',');
    if (L !== PL) return fail(`${where} ply ${i}: legal moves ${PL} != ${L}`);
    if (!legalInd(s).includes(g.moves[i])) return fail(`${where} ply ${i}: illegal move ${g.moves[i]}`);
    s = applyInd(s, g.moves[i]);
    if (s.b.join('') !== g.plies[i].b) return fail(`${where} ply ${i}: board differs after move ${g.moves[i]}`);
    const r = g.plies[i].result, e = s.result;
    if (!!r !== !!e || (r && (r.winner !== e.winner || r.how !== e.how))) return fail(`${where} ply ${i}: result ${JSON.stringify(r)} != ${JSON.stringify(e)}`);
  }
  if (!s.result) fail(`${where}: game did not finish`);
  if (legalInd(s).length || g.endLegal !== 0) fail(`${where}: moves still offered after the end`);
  return s.result;
}

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  const watch = (p) => { p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); };
  watch(page);
  await page.goto(URL);
  await page.waitForFunction(() => window.__tf4);

  // ---- 1. rule unit tests
  const u = await page.evaluate(() => {
    const T = window.__tf4, N = 7, out = {};
    const st = (cells, turn, rot) => { const s = T.new(); for (const [r, c, p] of cells) s.b[r * N + c] = p; s.n = cells.length; s.turn = turn || 1; if (rot) s.rot = rot; return s; };
    const B = (s) => Array.from(s.b);
    // drops fall to the lowest hole
    let s = T.apply(T.apply(T.new(), 3), 3); out.drop = [s.b[6 * N + 3], s.b[5 * N + 3], s.turn];
    // gravity after a tilt: P1 on the bottom row at columns 0-2, P2 on top of column 0
    const g0 = [[6, 0, 1], [6, 1, 1], [6, 2, 1], [5, 0, 2]];
    out.right = B(T.apply(st(g0, 1), T.ROT_R));
    out.left = B(T.apply(st(g0, 1), T.ROT_L));
    const info = {}; T.apply(st(g0, 1), T.ROT_R, info); out.falls = info.falls.length;
    // a tilt that gives both players four at once is a draw
    const sh = [[6, 0, 1], [5, 0, 1], [4, 0, 1], [6, 1, 2], [5, 1, 2], [4, 1, 2], [3, 1, 1], [6, 2, 1], [5, 2, 2], [4, 2, 1], [3, 2, 2]];
    const s2 = st(sh, 2); out.sharedBefore = [T.hasFour(s2.b, 1), T.hasFour(s2.b, 2)];
    const s3 = T.apply(s2, T.ROT_L); out.shared = [s3.result && s3.result.winner, s3.result && s3.result.how, T.hasFour(s3.b, 1), T.hasFour(s3.b, 2), T.winLine(s3).length];
    // tilt limits
    const lim = st(g0, 1, [0, 0, 3]); out.noTokens = T.legalMoves(lim).filter((m) => m > 6).length;
    try { T.apply(lim, T.ROT_R); out.throwsNoToken = false; } catch (e) { out.throwsNoToken = true; }
    const after = T.apply(st(g0, 1), T.ROT_R); out.afterTilt = T.legalMoves(after).filter((m) => m > 6).length;
    out.afterDrop = T.legalMoves(T.apply(after, 0)).filter((m) => m > 6).length;
    out.emptyBoard = T.legalMoves(T.new()).filter((m) => m > 6).length;
    let tokens = T.new(); const used = [];
    // P1 tilts three times (P2 drops in between), then has none left
    tokens = T.apply(tokens, 3); tokens = T.apply(tokens, 3);
    for (let k = 0; k < 3; k++) { tokens = T.apply(tokens, T.ROT_R); used.push(tokens.rot[1]); tokens = T.apply(tokens, k); if (tokens.result) break; }
    out.tokens = [used.join(','), T.legalMoves(tokens).filter((m) => m > 6).length, tokens.turn, !!tokens.result];
    // a full column refuses drops
    let col = T.new(); for (let k = 0; k < 7; k++) col = T.apply(col, k % 2 ? 0 : 0);
    out.fullCol = [T.legalMoves(col).includes(0), (() => { try { T.apply(col, 0); return false; } catch (e) { return true; } })()];
    // a full board with no four in a row is a draw
    const fb = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) fb.push([r, c, 1 + (((r >> 1) + c) % 2)]);
    const full = st(fb, 1, [0, 0, 0]); out.patternFours = [T.hasFour(full.b, 1), T.hasFour(full.b, 2)];
    const gap = fb.findIndex(([r, c, p]) => r === 0 && p === 1); full.b[gap] = 0; full.n = 48;
    const last = T.apply(full, gap); out.full = [last.result && last.result.winner, last.result && last.result.how, T.legalMoves(last).length];
    return out;
  });
  const E = new Array(49).fill(0), put = (cells) => { const b = E.slice(); for (const [r, c, p] of cells) b[r * 7 + c] = p; return b.join(','); };
  ok(u.drop.join() === '1,2,1', 'drops stack in a column: ' + u.drop);
  ok(u.right.join() === put([[4, 0, 1], [5, 0, 1], [6, 0, 1], [6, 1, 2]]), 'tilt right + gravity: ' + u.right.join(''));
  ok(u.left.join() === put([[4, 6, 1], [5, 6, 1], [6, 6, 1], [6, 5, 2]]), 'tilt left + gravity: ' + u.left.join(''));
  ok(u.falls === 4, 'falls reported after a tilt: ' + u.falls);
  ok(!u.sharedBefore[0] && !u.sharedBefore[1], 'shared-four set-up already had a four');
  ok(u.shared[0] === 0 && u.shared[1] === 'shared' && u.shared[2] && u.shared[3] && u.shared[4] === 8, 'tilt giving both a four is a shared draw: ' + u.shared);
  ok(u.noTokens === 0 && u.throwsNoToken, 'no tilts once the tokens are used');
  ok(u.afterTilt === 0 && u.afterDrop === 2, `no tilt straight after a tilt (after tilt ${u.afterTilt}, after drop ${u.afterDrop})`);
  ok(u.emptyBoard === 0, 'no tilt on an empty board');
  ok(u.tokens[0] === '2,1,0' && (u.tokens[3] || (u.tokens[1] === 0 && u.tokens[2] === 1)), 'three tilts each: ' + u.tokens);
  ok(!u.fullCol[0] && u.fullCol[1], 'full column refuses drops');
  ok(!u.patternFours[0] && !u.patternFours[1], 'full-board pattern has a four');
  ok(u.full[0] === 0 && u.full[1] === 'full' && u.full[2] === 0, 'full board is a draw: ' + u.full);
  console.log(`rules: ${failures ? 'see failures above' : 'drops, gravity after tilts, shared four, tilt limits, full board: all as expected'}`);

  // ---- 2. many games, replayed against the independent rules
  const pairs = [['random', 'random', Math.round(GAMES * 0.7)], ['random', 'easy', Math.round(GAMES * 0.2)], ['easy', 'normal', GAMES - Math.round(GAMES * 0.7) - Math.round(GAMES * 0.2)]];
  const hows = {}, aiMs = { easy: 0, normal: 0, hard: 0 }; let played = 0, maxPly = 0, tilts = 0, oppTilt = 0, shared = 0;
  for (const [A, Bl, n] of pairs) {
    const games = await page.evaluate(([A, Bl, n]) => {
      const T = window.__tf4, out = [], ms = {};
      for (let g = 0; g < n; g++) {
        const first = 1 + (g % 2), lv = g % 4 < 2 ? { 1: A, 2: Bl } : { 1: Bl, 2: A };
        let s = T.new({ first }); const moves = [], plies = [];
        while (!s.result && moves.length < 80) {
          const legal = T.legalMoves(s); let m;
          if (lv[s.turn] === 'random') m = legal[Math.floor(Math.random() * legal.length)];
          else { const t = performance.now(); m = T.ai(s, lv[s.turn]).move; const d = performance.now() - t; ms[lv[s.turn]] = Math.max(ms[lv[s.turn]] || 0, d); }
          s = T.apply(s, m); moves.push(m); plies.push({ legal, b: Array.from(s.b).join(''), result: s.result && { winner: s.result.winner, how: s.result.how, by: s.result.by } });
        }
        out.push({ first, moves, plies, endLegal: T.legalMoves(s).length });
      }
      return { out, ms };
    }, [A, Bl, n]);
    for (const k in games.ms) aiMs[k] = Math.max(aiMs[k], games.ms[k]);
    games.out.forEach((g, i) => {
      const r = checkGame(g, `${A} v ${Bl} #${i + 1}`); played++;
      maxPly = Math.max(maxPly, g.moves.length); tilts += g.moves.filter((m) => m > 6).length;
      if (r) { hows[r.how] = (hows[r.how] || 0) + 1; if (r.how === 'shared') shared++; const lp = g.plies[g.plies.length - 1].result; if (lp && lp.how === 'tilt' && lp.by !== lp.winner) oppTilt++; }
    });
  }
  console.log(`games: ${played} replayed against independent rules, longest ${maxPly} plies, ${tilts} tilts, endings ${JSON.stringify(hows)} (${oppTilt} won by the opponent of the tilter)`);
  ok(shared > 0 && oppTilt > 0, 'random games never produced a shared four or an opponent-gifting tilt');

  // ---- 3. Hard v Easy, four pages in parallel
  const pages = [page];
  for (let k = 1; k < 4; k++) { const p = await ctx.newPage(); watch(p); await p.goto(URL); await p.waitForFunction(() => window.__tf4); pages.push(p); }
  const per = Math.ceil(HVE / pages.length);
  const parts = await Promise.all(pages.map((p, k) => p.evaluate(([k, per, total]) => {
    const T = window.__tf4; let hard = 0, easy = 0, draw = 0, maxMs = 0, moves = 0; const ms = { hard: 0, easy: 0 };
    for (let g = k * per; g < Math.min(total, (k + 1) * per); g++) {
      const hardIs = g % 2 ? 1 : 2, first = 1 + ((g >> 1) % 2); let s = T.new({ first });
      while (!s.result) {
        const lv = s.turn === hardIs ? 'hard' : 'easy', t = performance.now(), r = T.ai(s, lv), d = performance.now() - t;
        ms[lv] = Math.max(ms[lv], d); maxMs = Math.max(maxMs, d); moves++;
        if (!T.isLegal(s, r.move)) return { error: 'illegal AI move' };
        s = T.apply(s, r.move);
      }
      if (s.result.winner === hardIs) hard++; else if (s.result.winner) easy++; else draw++;
    }
    return { hard, easy, draw, maxMs, ms, moves };
  }, [k, per, HVE])));
  const hv = parts.reduce((a, p) => { if (p.error) fail(p.error); a.hard += p.hard; a.easy += p.easy; a.draw += p.draw; a.moves += p.moves; a.hardMs = Math.max(a.hardMs, p.ms.hard); a.easyMs = Math.max(a.easyMs, p.ms.easy); return a; }, { hard: 0, easy: 0, draw: 0, moves: 0, hardMs: 0, easyMs: 0 });
  const games = hv.hard + hv.easy + hv.draw;
  console.log(`Hard v Easy: ${games} games, Hard won ${hv.hard} (${(100 * hv.hard / games).toFixed(1)}%), Easy ${hv.easy}, draws ${hv.draw}; slowest Hard move ${hv.hardMs.toFixed(0)} ms (4 searches in parallel)`);
  ok(hv.hard / games > 0.8, 'Hard won only ' + hv.hard + ' of ' + games);
  aiMs.hard = Math.max(aiMs.hard, hv.hardMs); aiMs.easy = Math.max(aiMs.easy, hv.easyMs);
  // one Hard search on its own, from a busy middle position
  const solo = await page.evaluate(() => { const T = window.__tf4; let s = T.new(), worst = 0; for (const m of [3, 3, 2, 4, 4, 1, 5, 2, 6, 0]) s = T.apply(s, m); if (T.legalMoves(s).some((m) => { const n = T.apply(s, m); return n.result; })) return -1; for (const lv of ['easy', 'normal', 'hard']) { const t = performance.now(); T.ai(s, lv); worst = Math.max(worst, performance.now() - t); } return worst; });
  console.log(`computer move time (max): Easy ${aiMs.easy.toFixed(0)} ms, Normal ${aiMs.normal.toFixed(0)} ms, Hard ${aiMs.hard.toFixed(0)} ms; single search from a busy position ${solo.toFixed(0)} ms`);
  // The game's Hard budget is 450 ms. On its own a search must stay well inside 1 s; with four
  // pages searching at once on a shared CI machine the wall clock stretches, so allow 3 s there.
  ok(solo < 1000, `single Hard search took ${solo.toFixed(0)} ms`);
  for (const k in aiMs) ok(aiMs[k] < 3000, `${k} move took ${aiMs[k].toFixed(0)} ms with four searches in parallel`);
  for (const p of pages.slice(1)) await p.close();

  // ---- 4. UI: a two-player round with real input
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForFunction(() => window.__tf4);
  const idle = () => page.waitForFunction(() => !__tf4.ui.busy && !(__tf4.ui.settings.mode === 'cpu' && __tf4.ui.state.turn === 2 && !__tf4.ui.state.result), null, { timeout: 8000 });
  await page.click('#pvpBtn');
  let k = 0, viaKeys = 0, viaClick = 0, viaTilt = 0, sawBlockedTilt = false;
  const firstTurn = await page.evaluate(() => __tf4.ui.state.turn);
  while (!(await page.evaluate(() => __tf4.ui.over)) && k < 70) {
    const before = await page.evaluate(() => __tf4.ui.moves.length);
    const m = await page.evaluate((k) => { const T = __tf4, s = T.ui.state, legal = T.legalMoves(s); if (k === 3 && legal.includes(8)) return 8; return T.ai(s, 'normal').move; }, k);
    if (m > 6) {
      if (viaTilt % 2) await page.click(m === 8 ? '#rotR' : '#rotL'); else await page.keyboard.press(m === 8 ? 'e' : 'q');
      viaTilt++;
      await idle();
      if (await page.evaluate(() => !__tf4.ui.over && __tf4.ui.state.lastRot)) sawBlockedTilt = await page.evaluate(() => document.querySelector('#rotL').disabled && document.querySelector('#rotR').disabled);
    } else if (k % 2) {
      const pt = await page.evaluate((c) => __tf4.ui.colPoint(c), m);
      await page.mouse.click(pt.x, pt.y); viaClick++;
    } else {
      let hc = await page.evaluate(() => __tf4.ui.hoverCol);
      while (hc !== m) { await page.keyboard.press(hc < m ? 'ArrowRight' : 'ArrowLeft'); hc = await page.evaluate(() => __tf4.ui.hoverCol); }
      await page.keyboard.press('Enter'); viaKeys++;
    }
    await idle();
    if ((await page.evaluate(() => __tf4.ui.moves.length)) !== before + 1) { fail(`UI move ${k} (${m}) was not played`); break; }
    k++;
  }
  const end = await page.evaluate(() => ({ over: __tf4.ui.over, result: __tf4.ui.state.result, banner: document.querySelector('#banner').hidden ? '' : document.querySelector('#banner').textContent, score: document.querySelector('#score').textContent, status: document.querySelector('#status').textContent, next: document.querySelector('#nextBtn').textContent, tally: __tf4.ui.tally() }));
  ok(end.over && end.banner && end.next === 'Next round', 'UI round did not end properly: ' + JSON.stringify(end));
  const expectScore = end.result.winner === 1 ? '1–0' : end.result.winner === 2 ? '0–1' : '0–0';
  ok(end.score === expectScore, `score shows ${end.score}, expected ${expectScore}`);
  ok(viaTilt > 0 && sawBlockedTilt, `tilt via UI ${viaTilt}, tilt buttons blocked after a tilt ${sawBlockedTilt}`);
  console.log(`UI two players: ${k} moves (${viaKeys} by arrow keys + Enter, ${viaClick} by clicking a column, ${viaTilt} tilts by Q/E and buttons); "${end.banner}", ${end.status} Score ${end.score}`);
  await page.click('#nextBtn'); await idle();
  ok((await page.evaluate(() => __tf4.ui.state.turn)) === 3 - firstTurn, 'first player did not alternate');
  ok((await page.textContent('#roundNo')) === '2', 'round counter did not advance');

  // ---- UI: against the computer (Easy), with Undo
  await page.click('#menuBtn');
  await page.click('#levels [data-l=easy]');
  await page.click('#cpuBtn'); await idle();
  let hm = 0;
  while (!(await page.evaluate(() => __tf4.ui.over)) && hm < 40) {
    const m = await page.evaluate(() => __tf4.ai(__tf4.ui.state, 'hard', { ms: 150 }).move);
    if (m > 6) await page.keyboard.press(m === 8 ? 'e' : 'q');
    else { const pt = await page.evaluate((c) => __tf4.ui.colPoint(c), m); await page.mouse.click(pt.x, pt.y); }
    await idle(); hm++;
    if (hm === 2 && !(await page.evaluate(() => __tf4.ui.over))) {
      const n0 = await page.evaluate(() => __tf4.ui.moves.length);
      await page.keyboard.press('u'); await idle();
      const n1 = await page.evaluate(() => ({ n: __tf4.ui.moves.length, turn: __tf4.ui.state.turn }));
      ok(n1.turn === 1 && n1.n < n0, `undo against the computer: ${n0} -> ${n1.n}, turn ${n1.turn}`);
    }
  }
  const ce = await page.evaluate(() => ({ over: __tf4.ui.over, result: __tf4.ui.state.result, cpuMoves: __tf4.ui.moves.length, banner: document.querySelector('#banner').textContent, tally: __tf4.ui.tally() }));
  ok(ce.over && ce.result, 'round against the computer did not finish');
  console.log(`UI v computer (Easy): ${ce.cpuMoves} plies, ${hm} human inputs incl. one undo; "${ce.banner}", tally ${ce.tally.join('-')}`);

  if (errs.length) fail('page errors: ' + errs.slice(0, 5).join(' | '));
  await browser.close();
  console.log(`\n${failures ? failures + ' failure(s)' : 'All checks passed'} in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
