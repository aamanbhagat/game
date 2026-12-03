// Deep Salvage test bot (through the game's ?debug hook, headless WebGL):
//  1. site generation is deterministic for a seed (and differs between seeds), across reloads;
//  2. a scripted diver plays dive 1 on a fresh save: it finds, grabs and banks valuables;
//  3. running out of air ends the dive and the carried haul is lost;
//  4. shop upgrades persist across a reload;
//  5. creature AI attacks only when it should: eels lunge only at divers close in front of
//     their hole, jellyfish sting only on touch, Old Lantern only charges inside its trench
//     and goes for a thrown flare;
//  6. Calm Dive has no hostile creatures;
//  7. long swims stay finite, and geometry, instances and particles stay bounded over many dives;
//  and no page errors or console errors along the way.
// Usage: node tools/deep-salvage-bot.cjs
const { chromium } = require('playwright');
const path = require('path'), http = require('http'), fs = require('fs');
// The game fetches models.glb, which browsers block from file://, so serve the folder.
const DIR = path.join(__dirname, '../games-src/deep-salvage'), PORT = 4717;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.txt': 'text/plain', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) { res.writeHead(403); res.end(); return; }
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});
const PAGE = `http://127.0.0.1:${PORT}/index.html?debug&q=3`;

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failed++; };

(async () => {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const t0 = Date.now();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 300 } });
  const errs = [];
  const open = async () => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push('pageerror: ' + e));
    p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(PAGE);
    await p.waitForFunction(() => window.__ds, null, { timeout: 60000 });
    return p;
  };
  let p = await open();
  await p.evaluate(() => localStorage.clear());
  await p.close(); p = await open();
  check(await p.evaluate(() => window.__ds.kitLoaded), 'the Kenney models (models.glb) load');

  // 1. determinism
  const fpA = await p.evaluate(() => [0, 1, 2, 3, 4, 5].map((i) => window.__ds.fingerprint(i, 77)));
  const fpOther = await p.evaluate(() => [0, 1, 2, 3, 4, 5].map((i) => window.__ds.fingerprint(i, 78).hash));
  await p.close(); p = await open();
  const fpB = await p.evaluate(() => [0, 1, 2, 3, 4, 5].map((i) => window.__ds.fingerprint(i, 77)));
  check(JSON.stringify(fpA) === JSON.stringify(fpB), `site generation is deterministic for a seed (6 sites, ${fpA.reduce((s, f) => s + f.items, 0)} valuables, ${fpA.reduce((s, f) => s + f.cols, 0)} colliders)`);
  check(fpA.filter((f, i) => f.hash !== fpOther[i]).length === 6, 'a different seed gives different sites');
  console.log('     sites:', fpA.map((f, i) => `${i + 1}: ${f.feats.split(',').filter((k) => !['buoy', 'eelrock', 'vent'].includes(k)).join('+')} to ${f.maxDepth} m`).join(' | '));

  // 2. scripted diver, dive 1 on a fresh save
  const dive1 = await p.evaluate(() => {
    const d = window.__ds, s0 = d.snap(); d.start('expedition', { site: 0 });
    let s = d.snap(), t = 0, maxBag = 0, sentUp = 0, lastBanked = 0;
    while (t < 400 && s.state !== 'debrief') { s = d.step(2, 'bot'); t += 2; maxBag = Math.max(maxBag, s.bag); if (s.banked > lastBanked && s.state === 'dive') { sentUp++; lastBanked = s.banked; } }
    const end = d.snap();
    return { s0, end, t, maxBag, sentUp, taken: (d.save.taken[0] || []).length };
  });
  console.log(`     dive 1: ${dive1.t} s, ${dive1.end.banked} items banked for ${dive1.end.bankedValue} marks (buoy trips ${dive1.sentUp}), most carried ${dive1.maxBag}, deepest ${dive1.end.maxDepth} m, air left ${dive1.end.air}/${dive1.end.cap}, ended: ${dive1.end.reason}`);
  check(dive1.end.state === 'debrief' && dive1.end.reason === 'aboard', `the scripted diver returns to the boat and climbs aboard (${dive1.end.reason})`);
  check(dive1.end.banked >= 4, `it finds, grabs and banks at least 4 valuables on dive 1 (${dive1.end.banked})`);
  check(dive1.end.bank === dive1.s0.bank + dive1.end.bankedValue && dive1.end.bankedValue > 0, `marks are banked (${dive1.s0.bank} + ${dive1.end.bankedValue} = ${dive1.end.bank})`);
  check(dive1.taken === dive1.end.banked, `banked valuables are gone from the site next time (${dive1.taken} recorded)`);

  // 3. running out of air loses the haul
  const air = await p.evaluate(() => {
    const d = window.__ds; d.start('expedition', { site: 0 });
    const site = d.site, it = site.items.filter((x) => !x.taken && !x.sealed).sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z))[0];
    d.teleport(it.x, it.y + 1.2, it.z); d.step(0.2, {}); const got = d.grabAt(it.id);
    const bank0 = d.snap().bank; d.setAir(6);
    let s = d.snap(), t = 0, sawEnding = false;
    while (t < 30 && s.state !== 'debrief') { s = d.step(0.5, {}); t += 0.5; if (s.state === 'ending') sawEnding = true; }
    return { got, s, bank0, id: it.id, taken: (d.save.taken[0] || []).includes(it.id), t };
  });
  check(air.got && air.s.state === 'debrief' && air.s.reason === 'blackout', `air running out ends the dive (${air.s.reason} after ${air.t} s)`);
  check(air.s.bankedValue === 0 && air.s.bank === air.bank0 && !air.taken, `the carried haul is lost and stays on the site (banked ${air.s.bankedValue}, item back: ${!air.taken})`);

  // 4. shop persists
  const buy = await p.evaluate(() => { const d = window.__ds; d.addMoney(2000); const before = d.snap(); const ok = [d.buy('tank'), d.buy('crowbar'), d.buy('depth'), d.buy('bag')]; return { ok, before, after: d.snap() }; });
  await p.close(); p = await open();
  const after = await p.evaluate(() => { const d = window.__ds; const s = d.snap(); d.start('expedition', { site: 0 }); return { s, cap: d.dive.cap, bagCap: d.dive.bagCap, rating: d.dive.rating }; });
  check(buy.ok.every(Boolean) && after.s.up.tank === 1 && after.s.up.crowbar === 1 && after.s.up.depth === 1 && after.s.bank === buy.after.bank && after.s.bank === buy.before.bank - (120 + 150 + 220 + 110), `shop upgrades persist after a reload (tank ${after.s.up.tank}, crowbar ${after.s.up.crowbar}, depth ${after.s.up.depth}, bag ${after.s.up.bag}; bank ${buy.before.bank} → ${after.s.bank})`);
  check(after.cap === 130 && after.bagCap === 18 && after.rating === 60, `upgrades take effect (air ${after.cap}, bag ${after.bagCap} kg, rated ${after.rating} m)`);

  // 5a. eels
  const eel = await p.evaluate(() => {
    const d = window.__ds; d.start('expedition', { site: 1 }); d.setAir(1e6);
    const C = d.creatures, out = {};
    // far from every eel
    const far = [d.site.cx, -6, d.site.cz]; d.teleport(...far); d.step(20, {});
    out.farLunges = C.log.lunges.length; out.eels = C.eels.length;
    // beside a hole (not in front): no lunge
    const e = C.eels[0], side = { x: -e.d.z, z: e.d.x }, hl = Math.hypot(side.x, side.z) || 1;
    d.teleport(e.a.x + (side.x / hl) * 2.6, e.a.y + 1.6, e.a.z + (side.z / hl) * 2.6); d.step(6, {});
    out.sideLunges = C.log.lunges.length;
    // right in front of the hole: it coils, then lunges and bites
    d.teleport(e.a.x + e.d.x * 2.3, e.a.y + e.d.y * 2.3, e.a.z + e.d.z * 2.3); const air0 = d.dive.air; d.step(4, {});
    out.frontLunges = C.log.lunges.length; out.bites = C.log.bites; out.airLost = Math.round(air0 - d.dive.air);
    out.allOk = C.log.lunges.every((l) => l.dist < 3.4 && l.front > 0.3);
    out.samples = C.log.lunges.map((l) => `${l.dist.toFixed(1)} m/${l.front.toFixed(2)}`);
    return out;
  });
  console.log(`     eels: ${eel.eels} on the site; lunges far away ${eel.farLunges}, beside a hole ${eel.sideLunges}, in front ${eel.frontLunges} (bites ${eel.bites}, air lost ${eel.airLost}); lunge triggers ${eel.samples.join(', ')}`);
  check(eel.farLunges === 0 && eel.sideLunges === 0, 'eels never lunge at a diver who is far away or beside the hole');
  check(eel.frontLunges >= 1 && eel.bites >= 1 && eel.allOk, 'an eel lunges and bites a diver close in front of its hole, and only then');
  // 5b. jellies
  const jelly = await p.evaluate(() => {
    const d = window.__ds; d.start('expedition', { site: 0 }); d.setAir(1e6);
    const C = d.creatures, j = C.jellies[0];
    d.teleport(j.x + 6, j.y, j.z); d.step(5, (D) => ({ dir: [0, 0, 0] }));
    const nearMiss = C.log.stings.length;
    let air0 = d.dive.air;
    d.step(3, (D) => { D.pos.set(j.x, j.y - 1.0, j.z); return {}; });
    return { nearMiss, stings: C.log.stings.length, ok: C.log.stings.every((s) => s.hd < 1 && s.dy > -2.7 && s.dy < 0.8), lost: Math.round(air0 - d.dive.air) };
  });
  check(jelly.nearMiss === 0 && jelly.stings >= 1 && jelly.ok, `jellyfish sting only on touch (6 m away: ${jelly.nearMiss}, under the bell: ${jelly.stings}, air lost ${jelly.lost})`);
  // 5c. Old Lantern in the trench
  const pred = await p.evaluate(() => {
    const d = window.__ds; d.addMoney(4000); while (d.snap().up.depth < 3) d.buy('depth');
    d.start('expedition', { site: 3 }); d.setAir(1e6);
    const C = d.creatures, P = C.predator, out = { has: !!P };
    if (!P) return out;
    // above the trench rim, outside its territory, lamp on: it keeps patrolling
    const w = P.path[3]; d.teleport(w.x + 45 * d.site.ax, P.rim + 14, w.z + 45 * d.site.az); d.step(25, {});
    out.outsideCharges = C.log.charges.length; out.outsideState = P.state;
    // down in the trench near it, lamp on: it stalks, then charges
    let st = []; d.teleport(P.pos.x + 14, P.pos.y, P.pos.z); for (let i = 0; i < 40 && C.log.charges.length === 0; i++) { d.step(0.5, (D) => { D.pos.set(P.pos.x + 14, P.pos.y, P.pos.z + 3); return {}; }); st.push(P.state); }
    out.states = [...new Set(st)].join('>'); out.charges = C.log.charges.length; out.allIn = C.log.charges.every((c) => c.inTerritory);
    // let it bite (or miss), recover, then throw a flare while it stalks: it goes for the flare
    d.step(14, {});
    for (let i = 0; i < 80 && P.state !== 'stalk'; i++) d.step(0.25, (D) => { D.pos.set(P.pos.x + 12, P.pos.y, P.pos.z + 2); return {}; });
    out.stalkBeforeFlare = P.state; d.edge.flare = 1; d.step(1, {});
    out.afterFlare = P.state;
    return out;
  });
  console.log(`     Old Lantern: outside its territory ${pred.outsideCharges} charges (${pred.outsideState}); inside: ${pred.states}; charges ${pred.charges}; flare thrown while ${pred.stalkBeforeFlare} → ${pred.afterFlare}`);
  check(pred.has && pred.outsideCharges === 0, 'Old Lantern ignores a diver outside the trench');
  check(pred.charges >= 1 && pred.allIn, 'Old Lantern stalks and charges a diver inside its territory, and only there');
  check(pred.afterFlare === 'lured', 'a thrown flare draws Old Lantern away');

  // 6. Calm Dive
  const calm = await p.evaluate(() => {
    const d = window.__ds; d.start('calm', { site: 3 }); d.setAir(1e6);
    const c0 = d.snap().creatures; let s = d.step(60, 'bot');
    const C = d.creatures; return { c0, s, stings: C.log.stings.length, lunges: C.log.lunges.length, charges: C.log.charges.length };
  });
  check(calm.c0.hostile === 0 && calm.c0.fish > 0 && calm.stings + calm.lunges + calm.charges === 0, `Calm Dive has no hostile creatures (fish ${calm.c0.fish}, jellies ${calm.c0.jellies}, eels ${calm.c0.eels}, predator ${calm.c0.predator})`);

  // 7. long random swims stay finite; geometry, instances and particles stay bounded over many dives
  const bound = await p.evaluate(() => {
    const d = window.__ds, out = [];
    for (let k = 0; k < 6; k++) {
      d.start(k % 2 ? 'calm' : 'expedition', { site: k % 4 }); d.setAir(1e6);
      let fin = true; for (let i = 0; i < 12; i++) { const a = i * 2.1 + k; const s = d.step(5, { dir: [Math.cos(a), Math.sin(a * 1.7) * 0.6, Math.sin(a)], sprint: i % 3 === 0 }); fin = fin && s.finite; }
      const s = d.snap(), inf = d.info(); out.push({ fin, geo: inf.geometries, tex: inf.textures, inst: s.instances, cap: s.capacity, bub: s.bubbles, fish: s.creatures.fish });
    }
    return out;
  });
  console.log('     dives:', bound.map((x) => `geo ${x.geo}, inst ${x.inst}/${x.cap}, bubbles ${x.bub}, fish ${x.fish}`).join(' | '));
  check(bound.every((x) => x.fin), 'positions and velocities stay finite during long swims');
  const g0 = Math.max(bound[0].geo, bound[1].geo);
  check(bound.every((x) => x.geo <= g0 + 40 && x.tex <= 12), `geometries and textures do not pile up across dives (max ${Math.max(...bound.map((x) => x.geo))})`);
  check(bound.every((x) => x.cap < 9000 && x.bub <= 320 && x.fish <= 150), 'instances, bubbles and fish stay within their pools');

  const fps = await p.evaluate(async () => { const d = window.__ds; d.resume(); await new Promise((r) => setTimeout(r, 400)); d.fps(); await new Promise((r) => setTimeout(r, 3000)); return d.fps(); });
  console.log(`     headless software-GL frame rate at 480×300, lowest quality: ${fps.toFixed(1)} fps`);

  check(errs.length === 0, `no page or console errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
  await b.close(); server.close();
  console.log(`${failed ? 'FAILED' : 'passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; server.close(); });
