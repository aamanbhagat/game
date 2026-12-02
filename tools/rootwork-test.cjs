// Rootwork test, through the game's ?debug hook (file:// URL, no server). The page is opened
// with &manual so the real-time loop does not advance the simulation behind the test's back.
// 1. Soil: chunks are deterministic per seed, differ between seeds, and keep generating deep down.
// 2. Offline = online: the same state advanced online (0.1 s steps) and offline (coarse 60 s
//    steps, at half speed for twice the time) end in the identical state (the engine runs fixed
//    0.5 s ticks however time is sliced), checked early (tips digging)
//    and later (many tips). Offline is exactly half speed and capped at 12 hours.
// 3. Saves round-trip (engine and localStorage), a damaged save falls back to a new game, and a
//    reload after time away shows the "while you were away" summary.
// 4. 30 simulated days with a greedy upgrade buyer that drops seeds: no NaN or Infinity, tips
//    and root path points stay bounded.
// 5. Prestige: seeds raise the multipliers and a seeded run outpaces an unseeded one.
// 6. Performance with 24 tips: simulation and drawing stay fast.
// 7. UI: upgrade buttons, Branch (button and B), Tab cycling tips on the soil, arrow steering,
//    U to upgrades, number formatting, and no page errors.
// Usage: node tools/rootwork-test.cjs
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const FILE = path.join(__dirname, '../games-src/rootwork/index.html');
const URL = pathToFileURL(FILE).href + '?debug&manual';
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('  FAIL', m); } return c; };

(async () => {
  const t0 = Date.now();
  const size = fs.statSync(FILE).size;
  console.log('size', size, 'bytes');
  ok(size < 120 * 1024, 'file under 120 KB');
  ok(!/https?:\/\/(?!www\.w3\.org)/.test(fs.readFileSync(FILE, 'utf8')), 'no external URLs');
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(URL);
  await page.waitForFunction(() => window.__rw);

  // 1. soil
  const soil = await page.evaluate(() => {
    const RW = window.__rw.RW, eq = (a, b) => a.t.every((v, i) => v === b.t[i]) && a.cap.every((v, i) => v === b.cap[i]) && a.kind.every((v, i) => v === b.kind[i]);
    let same = true, differ = 0, types = [0, 0, 0, 0, 0, 0];
    for (let ci = 0; ci < 40; ci++) { const a = RW.genChunk(1234, ci), b = RW.genChunk(1234, ci), c = RW.genChunk(98765, ci); if (!eq(a, b)) same = false; if (!eq(a, c)) differ++; a.t.forEach(v => types[v]++); }
    const t = performance.now(); for (let ci = 0; ci < 2000; ci++) RW.genChunk(55, ci); const ms = performance.now() - t;
    return { same, differ, types, ms, deep: RW.layer(5000), top: RW.layer(3) };
  });
  console.log('soil:', JSON.stringify(soil));
  ok(soil.same, 'soil chunks identical for the same seed');
  ok(soil.differ >= 38, 'soil differs between seeds');
  ok(soil.types.every(n => n > 0), 'every cell kind appears');
  ok(soil.top === 0 && soil.deep === 3, 'layers: topsoil near the surface, bedrock deep down');
  ok(soil.ms < 3000, '2000 chunks (6.4 km of soil) generate quickly');

  // 2. offline vs online
  const off = await page.evaluate(() => {
    const RW = window.__rw.RW, out = [];
    for (const [label, warm] of [['early', 20], ['later', 200]]) {
      const s = RW.newGame(4242);
      for (let i = 0; i < warm; i++) { RW.step(s, 3); for (const k of RW.UPK) RW.buy(s, k); RW.branch(s, s.tips.length - 1); }
      s.up.reach += 20;
      const json = RW.serialize(s);
      for (const T of [600, 3600, 4 * 3600]) {
        const a = RW.load(json), b = RW.load(json);
        for (let i = 0, n = Math.round(T / 0.1); i < n; i++) RW.step(a, 0.1);
        const o = RW.offline(b, T / RW.OFF_EFF);
        const rel = k => Math.abs(a[k] - b[k]) / Math.max(1e-9, Math.abs(a[k]));
        const strip = x => { const j = JSON.parse(RW.serialize(x)); delete j.t; return JSON.stringify(j); };
        out.push({ label, T, simT: o.simT, tot: [a.tot, b.tot], bio: [a.bio, b.bio], dug: [a.dug, b.dug], err: Math.max(rel('tot'), rel('bio'), rel('dug'), rel('deep')), exact: strip(a) === strip(b) });
      }
    }
    const s = RW.newGame(7), j = RW.serialize(s), x = RW.load(j), y = RW.load(j);
    const ox = RW.offline(x, 48 * 3600), oy = RW.offline(y, 12 * 3600);
    const z = RW.load(j), oz = RW.offline(z, 0);
    return { out, cap: { away: ox.away, simT: ox.simT, same: Math.abs(x.tot - y.tot) < 1e-6 * Math.max(1, y.tot), tot: x.tot }, zero: oz.simT === 0 && z.tot === RW.load(j).tot, eff: RW.OFF_EFF };
  });
  for (const r of off.out) console.log(`  ${r.label.padEnd(5)} ${String(r.T).padStart(5)} s online vs offline: sugar ${r.tot[0].toFixed(0)} / ${r.tot[1].toFixed(0)}, growth ${r.bio[0].toFixed(0)} / ${r.bio[1].toFixed(0)}, dug ${r.dug[0].toFixed(1)} / ${r.dug[1].toFixed(1)} cells, max diff ${(r.err * 100).toFixed(2)}%${r.exact ? ', whole state identical' : ''}`);
  for (const r of off.out) { ok(r.err < 0.02, `offline within 2% of online (${r.label} ${r.T}s)`); ok(r.exact, `offline state identical to online (${r.label} ${r.T}s)`); ok(Math.abs(r.simT - r.T) < 1e-6, 'offline runs at half speed'); }
  console.log('  cap:', JSON.stringify(off.cap));
  ok(off.cap.away === 12 * 3600 && off.cap.simT === 6 * 3600 && off.cap.same, '48 h away counts as 12 h, simulated at half speed');
  ok(off.zero && off.eff === 0.5, 'zero time away changes nothing');

  // 3. saves
  const sv = await page.evaluate(() => {
    const r = window.__rw, RW = r.RW, s = RW.newGame(99);
    for (let i = 0; i < 120; i++) { RW.step(s, 3); for (const k of RW.UPK) RW.buy(s, k); RW.branch(s, s.tips.length - 1); }
    const a = RW.serialize(s), b = RW.serialize(RW.load(a));
    r.s = s; r.save();
    const back = r.load();
    const c = RW.serialize(back);
    const bad = [RW.load('{nope'), RW.load('{"v":1}'), RW.load(null), RW.load('{"v":2,"tips":[1]}')];
    const nan = RW.load(Object.assign(JSON.parse(a), { sugar: 'x', bio: -5 }));
    return { round: a === b, store: JSON.parse(a).sugar === JSON.parse(c).sugar && JSON.parse(c).tips.length === s.tips.length && JSON.stringify(JSON.parse(c).drain) === JSON.stringify(s.drain), bad: bad.every(x => x === null), nan: nan && nan.sugar === 0 && nan.bio === 1, bytes: localStorage.getItem('rootwork:save').length };
  });
  console.log('  save size', sv.bytes, 'bytes');
  ok(sv.round, 'engine save round-trips exactly');
  ok(sv.store, 'localStorage save round-trips');
  ok(sv.bad && sv.nan, 'damaged saves are rejected or repaired');
  // reload with a save from 3 hours ago: the away summary appears and the state advanced
  const before = await page.evaluate(() => { window.__rw.hold(); const s = JSON.parse(localStorage.getItem('rootwork:save')); s.t = Date.now() - 3 * 3600 * 1000; localStorage.setItem('rootwork:save', JSON.stringify(s)); return s.tot; });
  await page.reload(); await page.waitForFunction(() => window.__rw);
  const away = await page.evaluate(() => ({ shown: !document.querySelector('#pAway').hidden && !document.querySelector('#ov').hidden, text: document.querySelector('#awayFor').textContent, sugar: document.querySelector('#awaySugar').textContent, tot: window.__rw.s.tot }));
  console.log('  away panel:', away.text, 'sugar earned', away.sugar);
  ok(away.shown && /3 hours/.test(away.text), 'away summary shown after 3 hours');
  ok(away.tot > before, 'offline progress applied on load');
  await page.click('#awayOk');
  // pagehide saves
  await page.evaluate(() => { window.__rw.s.sugar = 4242; dispatchEvent(new Event('pagehide')); });
  ok(await page.evaluate(() => JSON.parse(localStorage.getItem('rootwork:save')).sugar === 4242), 'pagehide saves');
  await page.evaluate(() => { window.__rw.hold(); localStorage.setItem('rootwork:save', '{broken'); });
  await page.reload(); await page.waitForFunction(() => window.__rw);
  ok(await page.evaluate(() => window.__rw.s.tips.length === 1 && window.__rw.s.tot === 0), 'broken save starts a new game');

  // 4. 30 days, greedy buyer
  const long = await page.evaluate(() => {
    const RW = window.__rw.RW; let s = RW.newGame(31337); const t = performance.now();
    let bad = null, maxTips = 0, maxPts = 0, seeds = 0, gens = 0;
    for (let min = 1; min <= 30 * 24 * 60; min++) {
      RW.step(s, 30); RW.step(s, 30);
      for (let g = 0; g < 60; g++) {
        const opts = RW.UPK.filter(k => RW.lvl(s, k) < RW.UP[k].max).map(k => [RW.upCost(s, k), () => RW.buy(s, k)]);
        if (s.tips.length < RW.maxTips(s)) opts.push([RW.branchCost(s), () => RW.branch(s, s.tips.length - 1)]);
        opts.sort((a, b) => a[0] - b[0]);
        if (opts.length && opts[0][0] <= s.sugar) opts[0][1](); else break;
      }
      if (RW.seedGain(s) >= Math.max(1, Math.ceil(s.seeds * 0.5))) { s = RW.prestige(s); gens++; }
      if (min % 60 === 0) {
        for (const k of ['sugar', 'water', 'min', 'bio', 'tot', 'dug', 'deep']) if (!Number.isFinite(s[k]) || s[k] < 0) bad = k + ' at minute ' + min;
        for (const tp of s.tips) if (![tp.x, tp.y, tp.a, tp.len].every(Number.isFinite)) bad = 'tip at minute ' + min;
        for (const k of RW.UPK) if (!Number.isFinite(RW.upCost(s, k))) bad = 'cost ' + k;
        if (!Number.isFinite(RW.branchCost(s)) || !Number.isFinite(RW.plantCap(s)) || /NaN|Infinity|undefined/.test(RW.fmt(s.tot) + RW.fmt(s.sugar))) bad = 'derived at ' + min;
        maxTips = Math.max(maxTips, s.tips.length);
        maxPts = Math.max(maxPts, s.tips.reduce((a, tp) => a + tp.path.length / 2, 0));
        if (bad) break;
      }
      seeds = s.seeds;
    }
    return { bad, ms: performance.now() - t, maxTips, maxPts, seeds, gens, tot: RW.fmt(s.tot), sugar: RW.fmt(s.sugar), deep: s.deep, stage: RW.STAGES[RW.stage(s)][1], json: RW.serialize(s).length };
  });
  console.log('  30 days:', JSON.stringify(long));
  ok(!long.bad, 'no NaN or Infinity over 30 simulated days (' + long.bad + ')');
  ok(long.maxTips <= 24 && long.maxPts <= 14000, 'tips and path points stay bounded');
  ok(long.gens >= 3, 'the greedy player dropped seeds several times');
  ok(long.json < 1.5e6, 'save stays small enough for localStorage');

  // 5. prestige
  const pr = await page.evaluate(() => {
    const RW = window.__rw.RW, greedy = (s, mins) => { for (let m = 0; m < mins; m++) { RW.step(s, 20); RW.step(s, 20); RW.step(s, 20); for (let g = 0; g < 40; g++) { const o = RW.UPK.filter(k => RW.lvl(s, k) < RW.UP[k].max).map(k => [RW.upCost(s, k), () => RW.buy(s, k)]); if (s.tips.length < RW.maxTips(s)) o.push([RW.branchCost(s), () => RW.branch(s, s.tips.length - 1)]); o.sort((a, b) => a[0] - b[0]); if (o.length && o[0][0] <= s.sugar) o[0][1](); else break; } } return s; };
    const a = greedy(RW.newGame(5), 90);
    const gain = RW.seedGain(a), b = RW.prestige(a), none = RW.prestige(RW.newGame(5));
    const fresh = greedy(RW.newGame(5), 30), seeded = greedy(b, 30);
    return { bio: a.bio, gain, seeds: b.seeds, gen: b.gen, soilChanged: b.soil !== a.soil, none: none === null, multA: RW.sugarMult(RW.newGame(5)), multB: RW.sugarMult(RW.prestige(a) || b), fresh: fresh.tot, seeded: seeded.tot, keepFinds: JSON.stringify(b.finds) === JSON.stringify(a.finds) };
  });
  console.log('  prestige:', JSON.stringify(pr));
  ok(pr.gain > 0 && pr.seeds === pr.gain && pr.gen === 1 && pr.soilChanged && pr.none, 'dropping a seed resets into new soil with seeds');
  ok(pr.multB > pr.multA && pr.seeded > pr.fresh * 1.1, 'seeds make the next run faster');
  ok(pr.keepFinds, 'finds are kept across seeds');

  // 6. performance with 24 tips
  const perf = await page.evaluate(() => {
    const r = window.__rw, RW = r.RW, s = RW.newGame(2024);
    s.sugar = 1e12; s.up.crown = 11; s.up.reach = 40; s.up.dig = 20; s.up.auto = 3;
    while (s.tips.length < 24) RW.branch(s, s.tips.length - 1);
    let t = performance.now();
    for (let i = 0; i < 36000; i++) RW.step(s, 0.1);
    const simMs = (performance.now() - t) / 36000;
    r.s = s; r.sel = 23;
    t = performance.now(); for (let i = 0; i < 60; i++) r.draw(); const drawMs = (performance.now() - t) / 60;
    return { tips: s.tips.length, pts: s.tips.reduce((a, tp) => a + tp.path.length / 2, 0), simMs, drawMs, dug: s.dug };
  });
  console.log('  24 tips:', JSON.stringify(perf));
  ok(perf.tips === 24 && perf.simMs < 2 && perf.drawMs < 25, 'simulation and drawing stay fast with 24 tips');

  // 7. UI
  await page.evaluate(() => { window.__rw.hold(); localStorage.clear(); });
  await page.reload(); await page.waitForFunction(() => window.__rw);
  ok(await page.evaluate(() => !document.querySelector('#pWelcome').hidden), 'welcome panel on first visit');
  await page.click('#startBtn');
  const ui = await page.evaluate(() => {
    const r = window.__rw, s = r.s, b = document.querySelector('.up[data-k="hair"]');
    r.render(); const dis = b.getAttribute('aria-disabled');
    b.click(); const lvl0 = s.up.hair;
    s.sugar = 1000; r.render(); const en = b.getAttribute('aria-disabled'); b.click();
    return { dis, en, lvl0, lvl1: s.up.hair, sugar: s.sugar, buttons: document.querySelectorAll('.up').length };
  });
  ok(ui.dis === 'true' && ui.lvl0 === 0 && ui.en === 'false' && ui.lvl1 === 1 && ui.sugar < 1000 && ui.buttons === 9, 'upgrade buttons buy only when affordable (' + JSON.stringify(ui) + ')');
  await page.focus('#cv');
  await page.keyboard.press('b');
  ok(await page.evaluate(() => window.__rw.s.tips.length === 2 && window.__rw.sel === 1), 'B branches the selected tip');
  await page.keyboard.press('Shift+Tab');
  ok(await page.evaluate(() => window.__rw.sel === 0 && document.activeElement.id === 'cv'), 'Shift+Tab on the soil picks the previous tip');
  await page.keyboard.press('Tab');
  ok(await page.evaluate(() => window.__rw.sel === 1 && document.activeElement.id === 'cv'), 'Tab on the soil picks the next tip');
  await page.keyboard.press('Tab');
  ok(await page.evaluate(() => document.activeElement.id !== 'cv'), 'Tab after the last tip leaves the soil (no keyboard trap)');
  await page.focus('#cv');
  await page.keyboard.press('ArrowLeft');
  ok(await page.evaluate(() => { const tp = window.__rw.s.tips[window.__rw.sel]; return tp.tx != null && tp.tx < tp.x; }), 'arrow keys steer the selected tip');
  const before2 = await page.evaluate(() => { const tp = window.__rw.s.tips[0]; window.__rw.sel = 0; return [tp.x, tp.y]; });
  const box = await page.locator('#cv').boundingBox();
  await page.mouse.click(box.x + box.width * 0.9, box.y + box.height * 0.8);
  ok(await page.evaluate(() => { const tp = window.__rw.s.tips[0]; return tp.tx > 30 && !tp.auto; }), 'clicking the soil steers the selected tip there');
  await page.evaluate(() => { window.__rw.tick(600, 0.1); });
  ok(await page.evaluate((b) => { const tp = window.__rw.s.tips[0]; return tp.x > b[0]; }, before2), 'the steered tip heads toward the mark');
  await page.keyboard.press('u');
  ok(await page.evaluate(() => document.activeElement.classList.contains('up')), 'U moves focus to the upgrades');
  const f = await page.evaluate(() => { const fm = window.__rw.RW.fmt; return [fm(0), fm(7.25), fm(999), fm(1500), fm(2.5e6), fm(1e33), fm(1e40), fm(NaN), fm(Infinity)]; });
  console.log('  fmt:', f.join(' '));
  ok(f[0] === '0' && f[2] === '999' && f[3] === '1.5k' && f[4] === '2.5M' && f[5] === '1Dc' && /e40/.test(f[6]) && !/NaN/.test(f.join()), 'big number formatting');
  await page.click('#helpBtn');
  ok(await page.evaluate(() => document.querySelector('#help').open), 'help opens');
  await page.keyboard.press('Escape');

  console.log('page errors', errs.length ? errs : 'none');
  ok(!errs.length, 'no page or console errors');
  await browser.close();
  console.log((fails ? fails + ' FAILED' : 'all passed') + ' in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s');
  process.exitCode = fails ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
