// Skyline Transit: an original isometric city builder about commutes. Zone,
// connect and keep the city moving with buses, rail, metro and monorail.
// Made by Shortlist. The buildings, roads, track and vehicles are Kenney's
// free City, Train and Car Kits (CC0, kenney.nl); everything else is
// generated and synthesised in code.
import * as sim from './sim.js';
import { createView } from './render.js';
import { loadKit } from '../shared/kenney.js';
import { prepareKit } from './kit.js';
import { createAudio } from './audio.js';
import { growCity, demoCity, solveScenario, helpers } from './plans.js';
import { clamp } from './util.js';

const { N, NN, MODES, SCENARIOS, MILESTONES, COST, xy, idx } = sim;
const SLUG = 'skyline-transit', SL = window.SL, $ = (s) => document.querySelector(s);
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
// ---------------- G: storage, announcements, preferences ----------------
const store = {
  get(k, d) { try { const v = localStorage.getItem(SLUG + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(SLUG + ':' + k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(SLUG + ':' + k); } catch { /* unavailable */ } },
};
const live = $('#live'); let liveT = 0;
const say = (m) => { clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = m; }, 60); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const fmt = (n) => Math.round(n).toLocaleString('en');
const money = (n) => (n < 0 ? '−$' : '$') + fmt(Math.abs(n));

// ---------------- renderer ----------------
const canvas = $('#cv');
let view = null;
// the models download while the title city is simulated; without them the code-built models stand in
const kitP = loadKit('models.glb').then(prepareKit).catch((e) => { console.warn('Skyline Transit: models.glb did not load, using the built-in models', e); return null; });
const audio = createAudio(store), sfx = audio.sfx;

const QUAL = [
  { pr: 2, tilt: true, shadows: true, shadow: 2048, msaa: 4 },
  { pr: 1.5, tilt: true, shadows: true, shadow: 1024, msaa: 2 },
  { pr: 1, tilt: false, shadows: true, shadow: 1024, msaa: 0 },
  { pr: 0.75, tilt: false, shadows: false, shadow: 512, msaa: 0 },
];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 3) : coarse ? 1 : 0, qLock = qs.has('q');
function applyQuality() {
  const Q = QUAL[quality];
  view.post.set(Q.tilt, Q.msaa);
  view.renderer.shadowMap.enabled = Q.shadows; view.sun.castShadow = Q.shadows;
  if (view.sun.shadow.mapSize.x !== Q.shadow) { view.sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (view.sun.shadow.map) { view.sun.shadow.map.dispose(); view.sun.shadow.map = null; } }
  resize();
}
function resize() { view.resize(innerWidth, innerHeight, Math.min(devicePixelRatio || 1, QUAL[quality].pr)); view.placeCamera(); }
addEventListener('resize', () => { if (!view) return; resize(); if (!running) render(); });

// ---------------- game state ----------------
let S = null, state = 'title', speed = 1, simAcc = 0, tool = 'inspect', draft = null, undoStack = [], drag = null, hoverTile = -1, scen = SCENARIOS[store.get('scen', 'first')] ? store.get('scen', 'first') : 'first', titleS = null;
const DAYS_PER_SEC = { 0: 0, 1: 0.9, 3: 3 };
const progress = store.get('progress', {});
function newGame(sc, seed) {
  if (!view) return;
  scen = sc; store.set('scen', sc);
  S = sim.createState(seed ?? ((Date.now() / 1000) | 0) % 100000, sc);
  undoStack = []; tool = 'inspect'; draft = null; speed = 1;
  centerView(); view.setState(S); state = 'play'; showUI(); renderTools(); updateHud(true); showInfo();
  toast(SCENARIOS[sc].name, SCENARIOS[sc].blurb, 6);
  say(`${SCENARIOS[sc].name}. ${SCENARIOS[sc].blurb}`);
  loop();
}
function loadGame(str, quiet) {
  if (!view) return false;
  const s2 = sim.deserialize(str); if (!s2) { toast('That save could not be read'); return false; }
  S = s2; scen = S.scen; undoStack = []; tool = 'inspect'; draft = null; speed = 1;
  centerView(); view.setState(S); state = 'play'; showUI(); renderTools(); updateHud(true);
  if (!quiet) toast('City loaded', `${SCENARIOS[S.scen].name}, day ${S.day}`);
  loop(); return true;
}
function centerView() {
  // look at the middle of whatever has been built
  let sx = 0, sy = 0, n = 0;
  for (let i = 0; i < NN; i++) if (S.road[i] || S.zone[i]) { const [x, y] = xy(i); sx += x; sy += y; n++; }
  const v = view.view; v.txT = v.tx = n ? sx / n + 0.5 : 32; v.tzT = v.tz = n ? sy / n + 0.5 : 32; v.zoomT = v.zoom = n > 300 ? 17 : n > 160 ? 13 : 10;
}
function autosave() { if (S && state === 'play') store.set('slot:auto', { at: Date.now(), scen: S.scen, day: S.day, pop: S.stats.pop, data: sim.serialize(S) }); }

// ---------------- simulation ----------------
let lastAssignDay = -1;
function simDay() {
  const lv0 = S._lvSum ?? -1;
  sim.tick(S);
  let sum = 0; for (let i = 0; i < NN; i++) sum += S.lvl[i] * (i % 13 + 1);
  const changed = sum !== lv0; S._lvSum = sum;
  if (changed) view.setState(S, { roads: false, tracks: false, animate: true });
  if (S.day % 7 === 0 && S.day !== lastAssignDay) { lastAssignDay = S.day; view.refreshFlows(S); }
  for (const e of S.events.splice(0)) {
    if (e.type === 'milestone') { sfx.milestone(); toast(`${e.name}!`, `${fmt(MILESTONES[e.k].pop)} people.${e.unlock.length ? ' New: ' + e.unlock.map(toolName).join(', ') + '.' : ''}${e.bonus ? ' Grant ' + money(e.bonus) + '.' : ''}`, 6); renderTools(); say(`Milestone: ${e.name}.`); }
    else if (e.type === 'won') { winScreen(); }
    else if (e.type === 'lost') { loseScreen(e.why); }
  }
  if (S.day % 30 === 0) autosave();
}

// ---------------- tools ----------------
const TOOLS = [
  { id: 'inspect', name: 'Look', key: 'Escape', svg: '<path d="M4 4l6 16 2.5-6.5L19 11z" fill="currentColor"/>' },
  { id: 'road', name: 'Road', key: 'r', need: 'road', svg: '<path d="M8 3L5 21M16 3l3 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M12 5v3M12 11v3M12 17v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  { id: 'res', name: 'Homes', key: 'z', need: 'res', sw: '#7cc46a' },
  { id: 'com', name: 'Shops', key: 'c', need: 'com', sw: '#5ba4e8' },
  { id: 'ind', name: 'Industry', key: 'i', need: 'ind', sw: '#e8b84a' },
  { id: 'park', name: 'Park', key: 'k', need: 'park', svg: '<circle cx="12" cy="9" r="5.5" fill="currentColor"/><path d="M12 13v8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' },
  { id: 'civic', name: 'Civic', key: 'v', need: 'civic', svg: '<path d="M4 10l8-5 8 5zM6 11v7M10 11v7M14 11v7M18 11v7M4 20h16" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>' },
  { sep: true },
  { id: 'bus', name: 'Bus', key: 'b', need: 'bus', mode: 'bus', svg: '<rect x="5" y="4" width="14" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 11h14M8 21v-3M16 21v-3" stroke="currentColor" stroke-width="2"/>' },
  { id: 'rail', name: 'Rail', key: 't', need: 'rail', mode: 'rail', svg: '<path d="M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8" stroke="currentColor" stroke-width="2" fill="none"/>' },
  { id: 'metro', name: 'Metro', key: 'm', need: 'metro', mode: 'metro', svg: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 16V8l4 5 4-5v8" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>' },
  { id: 'mono', name: 'Monorail', key: 'o', need: 'mono', mode: 'mono', svg: '<path d="M3 8h18M7 8v12M17 8v12" stroke="currentColor" stroke-width="2"/><rect x="6" y="3" width="12" height="4" rx="2" fill="currentColor"/>' },
  { sep: true },
  { id: 'bulldoze', name: 'Bulldoze', key: 'x', need: 'bulldoze', svg: '<path d="M3 17h11l3-6H9L7 8H3zM17 11l4-3M17 14h4" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="6" cy="19" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>' },
];
const toolName = (u) => ({ road: 'roads', res: 'homes', com: 'shops', ind: 'industry', park: 'parks', bus: 'buses', civic: 'civic halls', rail: 'rail', metro: 'metro', mono: 'monorail', bulldoze: 'bulldozer' }[u] || u);
const unlockAt = (u) => { const m = MILESTONES.find((x) => x.unlock.includes(u)); return m ? m.pop : 0; };
const isUnlocked = (t) => !t.need || S.unlocked.has(t.need);
function renderTools() {
  const bar = $('#tools'); bar.replaceChildren();
  for (const t of TOOLS) {
    if (t.sep) { const s = document.createElement('span'); s.className = 'sep'; bar.append(s); continue; }
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn tool' + (isUnlocked(t) ? '' : ' locked');
    b.dataset.tool = t.id; b.setAttribute('aria-pressed', String(tool === t.id));
    b.innerHTML = (t.sw ? `<span class="sw" style="background:${t.sw}"></span>` : `<svg viewBox="0 0 24 24" aria-hidden="true">${t.svg}</svg>`) + `<span>${t.name}</span>`;
    const lock = !isUnlocked(t);
    b.setAttribute('aria-label', `${t.name}${lock ? `, unlocks at ${fmt(unlockAt(t.need))} people` : ''}`);
    b.title = lock ? `Unlocks at ${fmt(unlockAt(t.need))} people` : `${t.name} (${t.key === 'Escape' ? 'Esc' : t.key.toUpperCase()})`;
    b.addEventListener('click', () => setTool(t.id));
    bar.append(b);
  }
}
function setTool(id) {
  const t = TOOLS.find((x) => x.id === id); if (!t || !S) return;
  if (!isUnlocked(t)) { sfx.error(); toast(`${t.name} unlock at ${fmt(unlockAt(t.need))} people`); return; }
  if (draft) cancelDraft();
  tool = id; sfx.click(); renderTools(); clearPreview(); showInfo();
  say(`${t.name} tool.`);
}
function clearPreview() { view.setPreview([], true); view.setPreviewLine(null, []); }
function cancelDraft() { draft = null; view.setPreviewLine(null, []); showInfo(); }
function finishDraft() {
  if (!draft) return;
  if (draft.stops.length < 2) { toast('Place at least two stops'); return; }
  const r = doAct({ type: 'line', mode: draft.mode, stops: draft.stops });
  if (r.ok) { sfx.line(); toast(`${MODES[draft.mode].name} line opened`, `${draft.stops.length} stops · ${money(r.cost)}`); draft = null; view.setPreviewLine(null, []); showInfo(); }
}
function doAct(a) {
  const r = sim.act(S, a);
  if (!r.ok) { sfx.error(); toast(r.why || 'Cannot build here'); return r; }
  undoStack.push(r.undo); if (undoStack.length > 40) undoStack.shift();
  view.setState(S, { animate: false });
  if (a.type === 'bulldoze') sfx.bulldoze(); else if (a.type === 'zone') sfx.zone(); else if (a.type !== 'line') sfx.build(r.undo.tiles.length);
  updateHud(true);
  return r;
}
function doUndo() {
  const u = undoStack.pop(); if (!u) { sfx.error(); return; }
  sim.undo(S, u); view.setState(S); sfx.click(); updateHud(true); toast('Undone');
}
function actionFor(a, b) {
  if (tool === 'road') return { type: 'road', tiles: sim.lPath(a, b) };
  if (tool === 'res' || tool === 'com' || tool === 'ind') return { type: 'zone', zone: { res: 1, com: 2, ind: 3 }[tool], tiles: sim.rect(a, b) };
  if (tool === 'park') return { type: 'park', tiles: sim.rect(a, b) };
  if (tool === 'bulldoze') return { type: 'bulldoze', tiles: sim.rect(a, b) };
  if (tool === 'civic') return { type: 'civic', tiles: [b] };
  return null;
}
function previewAction(a) {
  if (!a) { clearPreview(); return; }
  const p = sim.plan(S, a);
  view.setPreview(a.type === 'civic' ? a.tiles : p.tiles.length ? p.tiles : a.tiles, p.ok, a.type);
  showInfo(`${a.type === 'bulldoze' ? 'Clear' : 'Build'} ${p.tiles.length} tile${p.tiles.length === 1 ? '' : 's'} · <b>${money(p.cost)}</b>${p.ok ? '' : ` · <span style="color:#e8505b">${p.why}</span>`}`);
}
function showInfo(extra) {
  const el = $('#info');
  let html = '';
  const t = TOOLS.find((x) => x.id === tool);
  if (draft) {
    const M = MODES[draft.mode], p = draft.stops.length >= 2 ? sim.plan(S, { type: 'line', mode: draft.mode, stops: draft.stops }) : null;
    html = `<b>New ${M.name.toLowerCase()} line</b>: ${draft.stops.length} stop${draft.stops.length === 1 ? '' : 's'}${p ? ` · ${money(p.cost)}${p.ok ? '' : ` · <span style="color:#e8505b">${p.why}</span>`}` : ''}<br>${draft.mode === 'bus' ? 'Click road tiles for stops; the bus loops back to the first.' : 'Click to place stations in order.'} Enter or Finish opens it.<div class="row"><button class="btn" type="button" id="finBtn">Finish line</button><button class="btn" type="button" id="canBtn">Cancel</button></div>`;
  } else if (extra) html = extra;
  else if (tool === 'inspect') html = hoverTile >= 0 ? tileInfo(hoverTile) : innerWidth > 760 ? 'Pick a tool below to build. Drag to pan, scroll or pinch to zoom.' : '';
  else if (t && t.mode) html = `<b>${t.name}</b>: click to place the first ${t.mode === 'bus' ? 'stop on a road' : 'station'}. Stop ${money(MODES[t.mode].stop)}${MODES[t.mode].tile ? ` · track ${money(MODES[t.mode].tile)} a tile` : ` · line ${money(MODES[t.mode].line)}`}.`;
  else if (t) html = `<b>${t.name}</b>: ${{ road: `drag to build (${money(COST.road)} a tile, bridges ${money(COST.bridge)})`, res: `drag to zone homes (${money(COST.zone)} a tile)`, com: `drag to zone shops and offices (${money(COST.zone)} a tile)`, ind: `drag to zone industry (${money(COST.zone)} a tile)`, park: `drag to plant parks (${money(COST.park)} a tile)`, civic: `click to build a civic hall (${money(COST.civic)})`, bulldoze: 'drag over things to clear them' }[t.id]}.`;
  el.innerHTML = html; el.hidden = !html;
  const fin = $('#finBtn'), can = $('#canBtn');
  if (fin) fin.addEventListener('click', finishDraft); if (can) can.addEventListener('click', cancelDraft);
}
function tileInfo(i) {
  const [x, y] = xy(i), z = S.zone[i], l = S.lvl[i];
  const b = ((y / 4) | 0) * 16 + ((x / 4) | 0);
  const parts = [];
  if (S.terrain[i] === sim.WATER && !S.road[i]) parts.push('<b>Water</b>');
  if (S.road[i]) { const vc = Math.max(S.flow[i * 2], S.flow[i * 2 + 1], x > 0 ? S.flow[(i - 1) * 2] : 0, y > 0 ? S.flow[(i - N) * 2 + 1] : 0) / sim.CAP; parts.push(`<b>Road</b>${S.terrain[i] === sim.WATER ? ' (bridge)' : ''} · traffic ${Math.round(vc * 100)}% of capacity${vc > 1 ? ' · <span style="color:#e8505b">jammed</span>' : ''}`); }
  if (z) parts.push(`<b>${['', 'Homes', 'Shops and offices', 'Industry'][z]}</b>${l ? ` · level ${l} · ${z === 1 ? fmt(sim.POP[l]) + ' residents' : fmt(z === 2 ? sim.JOBS_C[l] : sim.JOBS_I[l]) + ' jobs'}` : ' · empty lot'}${z === 1 && S.blockCommute[b] ? ` · commute ${Math.round(S.blockCommute[b])} min` : ''}`);
  if (S.park[i] === sim.P_PARK) parts.push('<b>Park</b>'); else if (S.park[i] === sim.P_CIVIC) parts.push('<b>Civic hall</b>: schools, clinic and library');
  for (const L of S.lines) if (L.stops.includes(i)) { const r = S.ride[L.id] ? Array.from(S.ride[L.id]).reduce((a, c) => a + c, 0) : 0; parts.push(`<b style="color:${L.color}">${L.name}</b> station · ${fmt(r)} rides a day`); }
  if (!parts.length) parts.push(S.terrain[i] === sim.FOREST ? '<b>Woods</b>' : '<b>Open land</b>');
  parts.push(`Land value ${Math.round(S.lv[i] * 100)}`);
  return parts.join('<br>');
}

// ---------------- HUD ----------------
let toastT = 0;
function toast(title, sub = '', secs = 3) {
  const el = $('#toast'); el.innerHTML = `${title}${sub ? `<small>${sub}</small>` : ''}`; el.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, secs * 1000);
}
let hudT = 0;
function updateHud(force) {
  if (!S) return;
  if (!force && performance.now() - hudT < 250) return; hudT = performance.now();
  const s = S.stats, yr = Math.floor(S.day / 360) + 1, mo = Math.floor((S.day % 360) / 30) + 1;
  $('#cityName').textContent = `Year ${yr} · month ${mo}`;
  $('#sPop').textContent = fmt(s.pop) + ' people';
  const m = $('#sMoney'); m.textContent = money(S.money) + (S.loan ? ` (owe ${money(S.loan)})` : ''); m.className = S.money < 0 ? 'bad' : '';
  const c = $('#sCommute'); c.textContent = s.commute ? Math.round(s.commute) + ' min' : '–'; c.className = s.commute > 30 ? 'bad' : s.commute && s.commute < 22 ? 'good' : '';
  $('#sTransit').textContent = Math.round(s.transitShare * 100) + '%';
  const j = $('#sJam'); j.textContent = Math.round(s.congested * 100) + '%'; j.className = s.congested > 0.08 ? 'bad' : '';
  const D = S.dem; for (const [id, v] of [['#dR', D.r], ['#dC', D.c], ['#dI', D.i]]) { const el = $(id); el.style.height = Math.round(4 + Math.max(0, v) * 26) + 'px'; el.style.opacity = v > 0 ? 1 : 0.35; }
  for (const b of document.querySelectorAll('[data-speed]')) b.setAttribute('aria-pressed', String(+b.dataset.speed === speed));
  for (const b of document.querySelectorAll('[data-ov]')) b.setAttribute('aria-pressed', String(view.overlayMode === b.dataset.ov));
  { const vb = $('#viewBtn'); vb.setAttribute('aria-pressed', String(view.overlayMode !== 'none')); vb.setAttribute('aria-label', 'Map view: ' + ({ none: 'normal', traffic: 'traffic', transit: 'transit coverage', value: 'land value' }[view.overlayMode])); }
  const g = SCENARIOS[S.scen].goal, ge = $('#goal');
  ge.hidden = !g;
  if (g) {
    $('#goalName').textContent = SCENARIOS[S.scen].name + (S.won ? ' · done!' : '');
    const rows = [];
    if (g.pop) rows.push([`${fmt(g.pop)} people`, fmt(s.pop), s.pop >= g.pop]);
    if (g.commute) rows.push([`Commute under ${g.commute} min`, s.commute ? Math.round(s.commute) + ' min' : '–', s.commute > 0 && s.commute < g.commute]);
    if (g.congested != null) rows.push([`Jams under ${Math.round(g.congested * 100)}%`, Math.round(s.congested * 100) + '%', s.congested < g.congested]);
    if (g.transit) rows.push([`${Math.round(g.transit * 100)}% by transit`, Math.round(s.transitShare * 100) + '%', s.transitShare >= g.transit]);
    if (g.years) rows.push([`Within ${g.years} years`, `${Math.max(0, g.years * 360 - S.day)} days left`, S.day <= g.years * 360]);
    $('#goalList').innerHTML = rows.map(([a, v, ok]) => `<li class="${ok ? 'ok' : ''}"><span>${ok ? '✓ ' : ''}${a}</span><span>${v}</span></li>`).join('');
  }
}
function winScreen() {
  sfx.milestone(); progress[S.scen] = Math.max(progress[S.scen] || 0, 1); store.set('progress', progress);
  $('#endTitle').textContent = 'Goal reached!'; $('#endBig').textContent = fmt(S.stats.pop);
  $('#endText').textContent = `${SCENARIOS[S.scen].name} done in ${Math.ceil(S.day / 30)} months. Average commute ${Math.round(S.stats.commute)} minutes, ${Math.round(S.stats.transitShare * 100)}% by transit.`;
  $('#end').hidden = false; speed = 0; $('#endGo').focus({ preventScroll: true }); say('Goal reached!');
}
function loseScreen(why) {
  $('#endTitle').textContent = why === 'money' ? 'Out of money' : 'Out of time'; $('#endBig').textContent = fmt(S.stats.pop);
  $('#endText').textContent = why === 'money' ? 'The city ran too far into debt. Borrow earlier, or build less at once.' : 'The deadline passed before the goal was met. Try again: transit lines take cars off the busiest roads.';
  $('#end').hidden = false; speed = 0;
}

// ---------------- loop and pausing ----------------
let running = false, last = 0, raf = 0, frames = 0, slowAcc = 0, slowN = 0, verySlow = 0, fpsAcc = 0, fpsN = 0;
function render() { view.render(); }
function frame(now) {
  raf = 0; if (!running) return;
  const raw = now - (last || now), dt = Math.min(0.05, raw / 1000); last = now;
  if (state === 'play' && S) {
    simAcc += dt * DAYS_PER_SEC[speed];
    let n = 0; while (simAcc >= 1 && n < 4) { simDay(); simAcc -= 1; n++; }
    if (n >= 4) simAcc = 0;
    keyPan(dt);
    view.frame(dt, S, speed > 0);
    updateHud();
    audio.ambience(Math.min(1, S.stats.pop / 20000));
  } else if (titleS) {
    view.view.yawT += dt * 0.05; view.view.yaw = view.view.yawT;
    view.frame(dt, titleS, true);
  }
  render();
  if (++frames === 2 && SL && SL.ready) SL.ready();
  // A device far too slow for this view (several raw frames over 100 ms) steps down at once.
  if (!qLock && quality < 3 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 3 && frames > 60) { slowAcc += dt; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 45) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += dt; fpsN++;
  raf = requestAnimationFrame(frame);
}
function loop() { if (!view) return; if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
let paused = false, portalPaused = false;
function pauseAll() { if (paused) return; paused = true; halt(); audio.suspend(); if (state === 'play') autosave(); }
function resumeAll() { if (!paused || document.hidden || portalPaused) return; paused = false; audio.resume(); loop(); }
if (SL) { try { SL.onPause(() => { portalPaused = true; pauseAll(); }); SL.onResume(() => { portalPaused = false; resumeAll(); }); } catch { /* no shim */ } }
audio.setBlocked(() => paused);
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); else resumeAll(); });

// ---------------- UI wiring ----------------
function showUI() {
  $('#title').hidden = state !== 'title';
  $('#hud').hidden = state !== 'play';
  if (state === 'title') renderTitle();
}
function renderTitle() {
  const wrap = $('#scen'); wrap.replaceChildren();
  for (const [k, s] of Object.entries(SCENARIOS)) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sc'; b.setAttribute('aria-pressed', String(k === scen));
    b.innerHTML = `<b>${s.name}</b><small>${s.goal ? (progress[k] ? '<span class="done">✓ Done</span>' : 'Goal') : 'Free build'}</small>`;
    b.addEventListener('click', () => { scen = k; store.set('scen', k); sfx.click(); renderTitle(); });
    wrap.append(b);
  }
  const auto = store.get('slot:auto', null);
  $('#scenInfo').textContent = SCENARIOS[scen].blurb + (auto ? ` Your last city (${SCENARIOS[auto.scen] ? SCENARIOS[auto.scen].name : ''}, ${fmt(auto.pop)} people) is saved: Load a city to carry on.` : '');
  $('#play').textContent = 'Play ' + SCENARIOS[scen].name;
}
$('#play').addEventListener('click', () => { titleS = null; newGame(scen); });
$('#loadBtn').addEventListener('click', () => { renderSlots($('#loadSlots'), false); $('#loadScr').hidden = false; $('#loadClose').focus({ preventScroll: true }); });
$('#loadClose').addEventListener('click', () => { $('#loadScr').hidden = true; });
function renderSlots(el, canSave) {
  el.replaceChildren();
  for (const k of ['auto', '1', '2', '3']) {
    const s = store.get('slot:' + k, null);
    const lab = document.createElement('span'); lab.innerHTML = `<b>${k === 'auto' ? 'Autosave' : 'Slot ' + k}</b><br>${s ? `${SCENARIOS[s.scen] ? SCENARIOS[s.scen].name : ''} · ${fmt(s.pop)} people · year ${Math.floor(s.day / 360) + 1}` : 'empty'}`;
    const sv = document.createElement('button'); sv.type = 'button'; sv.className = 'btn'; sv.textContent = 'Save'; sv.disabled = !canSave || k === 'auto';
    sv.addEventListener('click', () => { const ok = store.set('slot:' + k, { at: Date.now(), scen: S.scen, day: S.day, pop: S.stats.pop, data: sim.serialize(S) }); toast(ok ? `Saved to slot ${k}` : 'Could not save: storage is full'); sfx.coin(); renderSlots(el, canSave); });
    const ld = document.createElement('button'); ld.type = 'button'; ld.className = 'btn'; ld.textContent = 'Load'; ld.disabled = !s;
    ld.addEventListener('click', () => { $('#menu').hidden = true; $('#loadScr').hidden = true; titleS = null; loadGame(s.data); });
    el.append(lab, sv, ld);
  }
}
$('#menuBtn').addEventListener('click', openMenu);
function openMenu() { renderSlots($('#slots'), true); $('#menuInfo').textContent = `${SCENARIOS[S.scen].name} · ${fmt(S.stats.pop)} people · ${money(S.money)}${S.loan ? ' · loan ' + money(S.loan) : ''} · income ${money(S.income || 0)} and upkeep ${money(S.expense || 0)} a day`; const mg = $('#menuGoal'); mg.hidden = !SCENARIOS[S.scen].goal; mg.innerHTML = $('#goalList').innerHTML; $('#menu').hidden = false; $('#menuClose').focus({ preventScroll: true }); }
$('#menuClose').addEventListener('click', () => { $('#menu').hidden = true; });
$('#loanBtn').addEventListener('click', () => { if (sim.takeLoan(S)) { sfx.coin(); toast('Borrowed $25,000', 'Interest is 6% a year'); } else toast('The bank will not lend more'); openMenu(); updateHud(true); });
$('#repayBtn').addEventListener('click', () => { if (sim.repayLoan(S)) { sfx.coin(); toast('Loan repaid'); } else toast('Nothing to repay, or not enough money'); openMenu(); updateHud(true); });
$('#toTitle').addEventListener('click', () => { autosave(); $('#menu').hidden = true; toTitle(false); });
$('#menuHelp').addEventListener('click', openHelp);
$('#endGo').addEventListener('click', () => { $('#end').hidden = true; speed = 1; });
$('#endTitleBtn').addEventListener('click', () => { $('#end').hidden = true; autosave(); toTitle(false); });
for (const b of document.querySelectorAll('[data-speed]')) b.addEventListener('click', () => { speed = +b.dataset.speed; sfx.click(); updateHud(true); });
for (const b of document.querySelectorAll('[data-ov]')) b.addEventListener('click', () => toggleOverlay(b.dataset.ov));
function toggleOverlay(m) { view.setOverlay(S, view.overlayMode === m ? 'none' : m); sfx.click(); updateHud(true); say(view.overlayMode === 'none' ? 'Normal view' : { traffic: 'Traffic view: red roads are jammed', transit: 'Transit view: blue is within walking distance of a station', value: 'Land value view: green is valuable' }[m]); }
$('#undoBtn').addEventListener('click', doUndo);
$('#viewBtn').addEventListener('click', () => { const order = ['none', 'traffic', 'transit', 'value'], next = order[(order.indexOf(view.overlayMode) + 1) % order.length]; if (next === 'none') toggleOverlay(view.overlayMode); else toggleOverlay(next); });
$('#rotBtn').addEventListener('click', () => rotate(1));
function rotate(d) { view.view.yawT += d * Math.PI / 2; sfx.click(); }
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
const help = $('#help');
function openHelp() { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); $('#helpTitle').focus(); }
$('#helpBtn').addEventListener('click', openHelp);
$('#helpClose').addEventListener('click', () => help.close());
function toTitle(boot) {
  state = 'title'; S = null; tool = 'inspect'; draft = null; clearPreview(); view.setHover(-1);
  titleS = titleS || demoCity(sim.createState, sim.assign, sim.refresh);
  view.setState(titleS); view.setOverlay(titleS, 'none');
  const v = view.view; v.txT = v.tx = 32; v.tzT = v.tz = 31.5; v.zoomT = v.zoom = innerWidth < innerHeight ? 22 : 19;
  showUI(); loop(); if (boot !== true) $('#play').focus({ preventScroll: true });
}

// ---------------- pointer, touch and keyboard ----------------
const rect = () => canvas.getBoundingClientRect();
const pointers = new Map();
let gesture = null;
function panBy(dx, dy) {
  const v = view.view, upp = (2 * v.zoom * (innerWidth < innerHeight * 0.8 ? 1.25 : 1)) / innerHeight;
  const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw), ax = -Math.sin(v.yaw), az = -Math.cos(v.yaw), k = 1 / Math.sin(v.pitch);
  v.txT += -rx * dx * upp + ax * dy * upp * k; v.tzT += -rz * dx * upp + az * dy * upp * k;
  v.txT = clamp(v.txT, 0, N); v.tzT = clamp(v.tzT, 0, N); v.tx = v.txT; v.tz = v.tzT;
}
function zoomBy(f, cx, cy) {
  const v = view.view, z0 = v.zoomT, z1 = clamp(z0 * f, 5, 34);
  if (cx != null) { const i = view.pick(cx, cy, rect()); if (i >= 0) { const [x, y] = xy(i); v.txT += (x + 0.5 - v.txT) * (1 - z1 / z0); v.tzT += (y + 0.5 - v.tzT) * (1 - z1 / z0); } }
  v.zoomT = z1;
}
canvas.addEventListener('wheel', (e) => { if (state !== 'play') return; e.preventDefault(); zoomBy(Math.exp(e.deltaY * 0.0012), e.clientX, e.clientY); }, { passive: false });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'play') return;
  canvas.setPointerCapture(e.pointerId); canvas.focus({ preventScroll: true });
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
  if (pointers.size === 2) { drag = null; clearPreview(); const [a, b] = [...pointers.values()]; gesture = { d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, rot: 0 }; return; }
  const panBtn = e.button === 1 || e.button === 2 || (e.pointerType === 'mouse' && e.button === 0 && e.shiftKey);
  const i = view.pick(e.clientX, e.clientY, rect());
  if (panBtn || tool === 'inspect' || i < 0) { drag = { pan: true, lx: e.clientX, ly: e.clientY, moved: 0, tile: i }; return; }
  const t = TOOLS.find((x) => x.id === tool);
  if (t && t.mode) { drag = { line: true, tile: i }; return; }
  drag = { start: i, cur: i, lx: e.clientX, ly: e.clientY };
  previewAction(actionFor(i, i));
});
canvas.addEventListener('pointermove', (e) => {
  if (state !== 'play') return;
  const p = pointers.get(e.pointerId);
  if (p) { p.x = e.clientX; p.y = e.clientY; }
  if (gesture && pointers.size === 2) {
    const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    panBy(mx - gesture.mx, my - gesture.my); if (gesture.d > 0) zoomBy(gesture.d / Math.max(1, d), mx, my);
    let da = ang - gesture.ang; da = Math.atan2(Math.sin(da), Math.cos(da)); gesture.rot += da; view.view.yawT -= da; view.view.yaw = view.view.yawT;
    Object.assign(gesture, { d, ang, mx, my });
    return;
  }
  const i = view.pick(e.clientX, e.clientY, rect());
  if (drag && drag.pan) { panBy(e.clientX - drag.lx, e.clientY - drag.ly); drag.moved += Math.abs(e.clientX - drag.lx) + Math.abs(e.clientY - drag.ly); drag.lx = e.clientX; drag.ly = e.clientY; return; }
  if (drag && drag.start !== undefined && i >= 0 && i !== drag.cur) { drag.cur = i; previewAction(actionFor(drag.start, i)); }
  if (i !== hoverTile) { hoverTile = i; view.setHover(i, tool === 'bulldoze' ? 0xff9a5a : 0xffffff); if (!drag && tool === 'inspect') showInfo(); if (draft && i >= 0) previewDraft(i); }
});
const endPointer = (e) => {
  if (state !== 'play') return;
  pointers.delete(e.pointerId);
  if (gesture) { if (pointers.size < 2) { const v = view.view; v.yawT = Math.round((v.yawT - Math.PI / 4) / (Math.PI / 2)) * (Math.PI / 2) + Math.PI / 4; gesture = null; } return; }
  if (!drag) return;
  const d = drag; drag = null;
  if (d.pan) { if (d.moved < 6 && d.tile >= 0 && tool === 'inspect') { hoverTile = d.tile; view.setHover(d.tile); showInfo(); } return; }
  if (d.line) { addStop(d.tile); return; }
  const a = actionFor(d.start, d.cur ?? d.start);
  clearPreview();
  if (a) doAct(a);
  showInfo();
};
canvas.addEventListener('pointerup', endPointer); canvas.addEventListener('pointercancel', (e) => { pointers.delete(e.pointerId); drag = null; gesture = null; clearPreview(); });
function addStop(i) {
  const t = TOOLS.find((x) => x.id === tool); if (!t || !t.mode || i < 0) return;
  if (!draft) draft = { mode: t.mode, stops: [] };
  if (draft.stops.length && draft.stops[draft.stops.length - 1] === i) { finishDraft(); return; }
  if (draft.mode === 'bus' && draft.stops.length >= 2 && draft.stops[0] === i) { finishDraft(); return; }
  if (draft.mode === 'bus' && !S.road[i]) { sfx.error(); toast('Bus stops go on roads'); return; }
  if (draft.mode !== 'bus' && (S.road[i] || S.terrain[i] === sim.WATER)) { sfx.error(); toast('Stations need dry land off the road'); return; }
  draft.stops.push(i); sfx.stop(); previewDraft(i); showInfo();
}
function previewDraft(hoverI) {
  const stops = draft.stops.slice(); if (hoverI >= 0 && stops[stops.length - 1] !== hoverI) stops.push(hoverI);
  const p = stops.length >= 2 ? sim.linePath(S, draft.mode, stops) : null;
  view.setPreviewLine(p ? p.path : stops, draft.stops, MODES[draft.mode] && draft.mode === 'bus' ? 0xf5a623 : draft.mode === 'metro' ? 0x2f8fde : draft.mode === 'mono' ? 0x9b59d0 : 0xe8505b);
}
const held = new Set();
function keyPan(dt) {
  const s = 600 * dt; let dx = 0, dy = 0;
  if (held.has('ArrowLeft') || held.has('a')) dx += s; if (held.has('ArrowRight') || held.has('d')) dx -= s;
  if (held.has('ArrowUp') || held.has('w')) dy += s; if (held.has('ArrowDown') || held.has('s')) dy -= s;
  if (dx || dy) panBy(dx, dy);
}
addEventListener('keydown', (e) => {
  if (help.open) return;
  if (state !== 'play') { if (e.key === 'Enter' && e.target === document.body && state === 'title') { titleS = null; newGame(scen); } return; }
  if (!$('#menu').hidden || !$('#end').hidden) { if (e.key === 'Escape') { $('#menu').hidden = true; } return; }
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); doUndo(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'a', 's', 'd'].includes(k)) { if (e.target.tagName === 'BUTTON' && k.startsWith('Arrow')) return; e.preventDefault(); held.add(k); return; }
  if (k === ' ') { if (e.target.tagName === 'BUTTON') return; e.preventDefault(); speed = speed ? 0 : 1; updateHud(true); say(speed ? 'Running' : 'Paused'); return; }
  if (k === 'Escape') { if (draft) cancelDraft(); else setTool('inspect'); return; }
  if (k === 'Enter') { if (draft) { e.preventDefault(); finishDraft(); } return; }
  if (k === 'q') { rotate(-1); return; } if (k === 'e') { rotate(1); return; }
  if (k === '+' || k === '=') { zoomBy(0.85); return; } if (k === '-' || k === '_') { zoomBy(1.18); return; }
  if (k === 'u') { doUndo(); return; }
  if (k === '1') { toggleOverlay('traffic'); return; } if (k === '2') { toggleOverlay('transit'); return; } if (k === '3') { toggleOverlay('value'); return; }
  if (k === 'f') { speed = speed === 3 ? 1 : 3; updateHud(true); return; }
  const t = TOOLS.find((x) => x.key === k); if (t) setTool(t.id);
});
addEventListener('keyup', (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; held.delete(k); });
addEventListener('blur', () => held.clear());
if (coarse) $('#keys').textContent = 'Tap a tool and drag to build · two fingers pan, pinch and twist';

// ---------------- boot ----------------
(async () => {
  titleS = demoCity(sim.createState, sim.assign, sim.refresh);
  const kit = await kitP;
  try { view = createView(canvas, kit); }
  catch (e) { console.warn(e); $('#nogl').hidden = false; $('#title').hidden = true; if (SL && SL.ready) SL.ready(); return; }
  applyQuality();
  toTitle(true);
  view.precompile();
  loop();
  if (DEBUG) installDebug();
})();

// ---------------- debug hook ----------------
function installDebug() {
  window.__st = {
    sim, helpers, growCity, solveScenario, demoCity: () => demoCity(sim.createState, sim.assign, sim.refresh),
    newGame(sc = 'sandbox', seed = 1) { titleS = null; newGame(sc, seed); speed = 0; return this.snap(); },
    get S() { return S; }, get state() { return state; }, get quality() { return quality; }, get tool() { return tool; },
    snap() { const s = S ? S.stats : {}; return { state, scen: S && S.scen, day: S && S.day, pop: s.pop, jobs: s.jobs, commute: s.commute, transit: s.transitShare, congested: s.congested, maxVc: s.maxVc, money: S && S.money, won: S && S.won, lost: S && S.lost, lines: S ? S.lines.length : 0, hash: S ? sim.hashState(S) : '' }; },
    /** simulate days through the game (with view updates) */
    days(n) { halt(); view.setState(S); for (let k = 0; k < n; k++) simDay(); view.frame(0.016, S, true); updateHud(true); showInfo(); render(); return this.snap(); },
    sync() { view.setState(S); updateHud(true); render(); },
    act(a) { return doAct(a); }, undo: doUndo, setTool, addStop, finishDraft, get draft() { return draft; },
    pickAt(x, y) { const r = rect(); const i = view.pick(x, y, r); return i; },
    setSpeed(v) { speed = v; }, toggleOverlay, rotate, toTitle,
    save(slot = '1') { return store.set('slot:' + slot, { at: Date.now(), scen: S.scen, day: S.day, pop: S.stats.pop, data: sim.serialize(S) }); },
    load(slot = '1') { const s = store.get('slot:' + slot, null); return s ? loadGame(s.data, true) : false; },
    counts: () => view.counts(), frame(sec = 1) { halt(); for (let k = 0; k < Math.round(sec * 60); k++) view.frame(1 / 60, S || titleS, true); render(); return view.counts(); },
    toScreen: (i) => view.toScreen(i), get overlay() { return view.overlayMode; }, get speed() { return speed; }, undoDepth: () => undoStack.length,
    lookAt(x, y, z) { const v = view.view; v.txT = v.tx = x; v.tzT = v.tz = y; if (z) v.zoomT = v.zoom = z; view.placeCamera(); },
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; }, resume: () => loop(),
    get view() { return view; },
    info() { const r = view.renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: view.renderer.info.memory.geometries, textures: view.renderer.info.memory.textures }; },
  };
}
