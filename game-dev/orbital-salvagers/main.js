// Orbital Salvagers: an original zero-gravity physics puzzle. Fly a suited salvager
// round a banded gas giant, tether drifting cargo and tow it into your ship's bay.
// Made by Shortlist. The salvager, containers, rocks, debris, girders and station modules are
// Kenney models (models.glb, CC0); everything else, and every sound, is made in code.
import * as THREE from 'three';
import { createSim, DT, RANGE, CARGO } from './physics.js';
import { createPilot, solve } from './pilot.js';
import { LEVELS, SECTORS, genRound } from './levels.js';
import { createRender } from './render.js';
import { loadKit } from '../shared/kenney.js';
import { createAudio } from './audio.js';
import { clamp } from './util.js';

// ---------------------------------------------------------------- G: storage, speech, pausing, ready
const SLUG = 'orbital-salvagers', SL = window.SL, $ = (s) => document.querySelector(s);
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
const G = (() => {
  const store = {
    get(k, d) { try { const v = localStorage.getItem(SLUG + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(SLUG + ':' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };
  const live = $('#live'); let liveT = 0;
  const say = (m) => { clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = m; }, 60); };
  const reasons = new Set(), onP = [], onR = [];
  const pause = (r) => { const was = reasons.size > 0; reasons.add(r); if (!was) onP.forEach((f) => f(r)); };
  const resume = (r) => { if (!reasons.delete(r) || reasons.size) return; onR.forEach((f) => f()); };
  if (SL) { try { SL.onPause(() => pause('portal')); SL.onResume(() => resume('portal')); } catch { /* no shim */ } }
  document.addEventListener('visibilitychange', () => { document.hidden ? pause('hidden') : resume('hidden'); });
  let readied = false;
  const ready = () => { if (readied) return; readied = true; try { if (SL && SL.ready) SL.ready(); } catch { /* ignore */ } };
  return { store, say, pause, resume, ready, onPause: (f) => onP.push(f), onResume: (f) => onR.push(f), get paused() { return reasons.size > 0; }, has: (r) => reasons.has(r), reduced: matchMedia('(prefers-reduced-motion: reduce)').matches, coarse: matchMedia('(pointer: coarse)').matches };
})();

// ---------------------------------------------------------------- renderer
const canvas = $('#cv');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; G.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
renderer.setClearColor(0x03050c);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 1, 0.5, 5000);
const R = createRender(renderer, scene, camera), audio = createAudio(G.store), sfx = audio.sfx;
const QUAL = [{ pr: 2 }, { pr: 1.5 }, { pr: 1 }, { pr: 0.7 }];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 3) : G.coarse ? 1 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() { const Q = QUAL[quality]; pxRatio = Q.pr < 1 ? Q.pr : Math.min(devicePixelRatio || 1, Q.pr); renderer.setPixelRatio(pxRatio); R.setPx(pxRatio); resize(); }
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------------------------------------------------------- save
const save = {
  stars: G.store.get('stars', {}), done: G.store.get('done', {}), mode: G.store.get('mode', 'assist') === 'pure' ? 'pure' : 'assist',
  best: G.store.get('bestRun', 0) | 0, last: G.store.get('last', 0) | 0,
};
function persist() { G.store.set('stars', save.stars); G.store.set('done', save.done); G.store.set('mode', save.mode); G.store.set('bestRun', save.best); G.store.set('last', save.last); }
const unlocked = (i) => i === 0 || !!save.done[i - 1] || !!save.done[i];
const starTotal = () => Object.values(save.stars).reduce((s, a) => s + a.filter(Boolean).length, 0);
const nextLevel = () => { for (let i = 0; i < LEVELS.length; i++) if (!save.done[i]) return i; return Math.min(save.last, LEVELS.length - 1); };

// ---------------------------------------------------------------- game state
let state = 'title', S = null, level = null, levelIdx = 0, run = null, acc = 0, lastWarn = 0, lowBeep = 0;
function begin(L, idx, runInfo = null) {
  level = L; levelIdx = idx; run = runInfo;
  S = createSim(L, { assist: save.mode === 'assist' });
  R.build(S); acc = 0; state = 'play'; showUI();
  $('#lvName').innerHTML = ''; $('#lvName').append(L.name); const sm = document.createElement('small'); sm.textContent = run ? `Salvage Run · round ${run.round + 1} · ${run.total} saved` : `${SECTORS[L.sector]} · ${idx + 1}`; $('#lvName').append(sm);
  hint(L.hint); toast(L.name, run ? `Round ${run.round + 1}` : `Contract ${idx + 1} of ${LEVELS.length}`);
  $('#flareChip').hidden = !S.flare;
  for (const [id, tool] of [['#tPush', 'push'], ['#tDrone', 'drone'], ['#tReelIn', 'reel'], ['#tReelOut', 'reel']]) $(id).hidden = !S.tools.has(tool);
  G.say(`${L.name}. ${L.hint}`); setupTouch(); loop(); canvas.focus({ preventScroll: true });
}
function startLevel(i) { if (G.paused && !G.has('user')) return; save.last = i; persist(); begin(LEVELS[i], i); }
function startRun(seed = (Date.now() & 0xffff) | 1, round = 0, total = 0) { begin(genRound(seed, round), -1, { seed, round, total }); }
function finish() {
  const won = S.state === 'won';
  if (run) {
    run.total += S.delivered;
    if (won) { toast(`Round ${run.round + 1} cleared`, `${run.total} containers saved`); sfx.win(); setTimeout(() => { if (state === 'play' && run) startRun(run.seed, run.round + 1, run.total); }, 1600); state = 'between'; return; }
    save.best = Math.max(save.best, run.total); persist();
  }
  state = 'result';
  const st = won ? S.stars() : [false, false, false];
  if (won && !run) { const prev = save.stars[levelIdx] || [false, false, false]; save.stars[levelIdx] = prev.map((v, i) => v || st[i]); save.done[levelIdx] = true; persist(); }
  $('#resTitle').textContent = run ? `Run over · ${run.total} saved` : won ? 'Contract complete' : 'Contract failed';
  [...$('#resStars').children].forEach((b, i) => { b.classList.toggle('on', st[i]); if (st[i]) setTimeout(() => sfx.star(i), 300 + i * 220); });
  $('#resStars').hidden = !!run;
  const why = { o2: 'Your air ran out.', cargo: 'Too much cargo was lost.', fuel: 'Out of fuel and drifting.', quit: 'You gave up the contract.' };
  $('#resSub').textContent = run ? `You cleared ${run.round} round${run.round === 1 ? '' : 's'}. Best run: ${save.best} containers.` : won ? (st.every(Boolean) ? 'A perfect salvage.' : 'Delivered. Can you do it cleaner?') : why[S.reason] || 'The contract fell through.';
  $('#resSub').classList.toggle('bad', !won);
  const par = level.par || { time: 999, fuel: 999 };
  const set = (id, val, em, okk) => { const el = $(id); el.querySelector('b').textContent = val; el.querySelector('em').textContent = em; el.classList.toggle('ok', okk); };
  set('#rsCargo', `${S.delivered}/${S.total}`, 'all for ★', st[0]);
  set('#rsFuel', Math.round(S.fuelUsed), `par ${par.fuel}`, st[1]);
  set('#rsTime', fmt(S.t), `par ${fmt(par.time)}`, st[2]);
  $('#next').textContent = run ? 'New run' : won ? (levelIdx < LEVELS.length - 1 ? 'Next contract' : 'Salvage Run') : 'Retry';
  showUI(); $('#next').focus({ preventScroll: true });
  won ? sfx.win() : sfx.fail();
  G.say(`${$('#resTitle').textContent}. ${$('#resSub').textContent}${won && !run ? ` ${st.filter(Boolean).length} stars.` : ''}`);
}
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---------------------------------------------------------------- toasts and hints
const toastEl = $('#toast'), hintEl = $('#hint'); let toastT = 0, hintT = 0;
function toast(t, sub = '') { toastEl.textContent = t; if (sub) { const s = document.createElement('small'); s.textContent = sub; toastEl.append(s); } toastEl.classList.add('on'); toastT = 2.4; }
function hint(t) { hintEl.textContent = t; hintEl.classList.remove('off'); hintT = 9; }

// ---------------------------------------------------------------- input
const keys = { l: 0, r: 0, u: 0, d: 0, brake: 0, reelIn: 0, reelOut: 0 };
const KEYMAP = { a: 'l', A: 'l', ArrowLeft: 'l', d: 'r', D: 'r', ArrowRight: 'r', w: 'u', W: 'u', ArrowUp: 'u', s: 'd', S: 'd', ArrowDown: 'd', x: 'brake', X: 'brake', ' ': 'brake', q: 'reelIn', Q: 'reelIn', e: 'reelOut', E: 'reelOut' };
const edge = { fire: null, release: false, push: false, drone: false };
const stick = { active: false, id: -1, bx: 0, by: 0, x: 0, y: 0 }, touchBtn = { brake: 0, reelIn: 0, reelOut: 0 };
let aim = null, aimOn = false, touchUI = G.coarse, scripted = null, pilot = null, padPrev = [];
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hitP = new THREE.Vector3();
function worldAt(cx, cy) { ndc.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, hitP) ? { x: hitP.x, y: hitP.y } : null; }
function nearestCargo() { const P = S.player; let b = null, bd = 1e9; for (const c of S.bodies) if (c.kind === 'cargo' && c.alive && !S.tethers.some((t) => t.b === c)) { const d = Math.hypot(c.x - P.x, c.y - P.y); if (d < bd) { bd = d; b = c; } } return b && bd < RANGE + b.r ? b : null; }
function aimTarget() { if (!aim || !S) return null; let b = null, bd = 1e9; for (const c of S.bodies) if (c.kind === 'cargo' && c.alive) { const d = Math.hypot(c.x - aim.x, c.y - aim.y); if (d < c.r + 2.2 && d < bd) { bd = d; b = c; } } return b; }
function pollPad() {
  const gp = navigator.getGamepads ? [...navigator.getGamepads()].find((g) => g && g.connected) : null; if (!gp) return { x: 0, y: 0 };
  const b = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed), was = (i) => !!padPrev[i], dz = (v) => (Math.abs(v) < 0.15 ? 0 : v);
  if (b(0) && !was(0)) { const n = nearestCargo(); if (n) edge.fire = { id: n.id }; }
  if (b(1) && !was(1)) edge.release = true; if (b(3) && !was(3)) edge.push = true; if (b(9) && !was(9)) userPause();
  const out = { x: dz(gp.axes[0] || 0), y: -dz(gp.axes[1] || 0), brake: b(2), reel: (b(4) ? 1 : 0) - (b(5) ? 1 : 0) };
  padPrev = gp.buttons.map((x) => x.pressed); return out;
}
function gatherInput() {
  if (pilot) return pilot.input();
  if (scripted) { const s = typeof scripted === 'function' ? scripted(S) : scripted; return s; }
  const pd = pollPad();
  const inp = { tx: keys.r - keys.l + stick.x + pd.x, ty: keys.u - keys.d - stick.y + pd.y, brake: !!(keys.brake || touchBtn.brake || pd.brake), reel: keys.reelIn - keys.reelOut + touchBtn.reelIn - touchBtn.reelOut + (pd.reel || 0) };
  if (edge.fire) inp.fire = edge.fire; if (edge.release) inp.release = true; if (edge.push) inp.push = true; if (edge.drone) inp.drone = true;
  edge.fire = null; edge.release = edge.push = edge.drone = false;
  return inp;
}

// ---------------------------------------------------------------- update and events
function update(dt) {
  if (state === 'play' || state === 'between') {
    acc += dt; let n = 0;
    while (acc >= DT && n < 10) { const inp = state === 'play' ? gatherInput() : {}; S.step(inp); acc -= DT; n++; if (n === 1) { scripted = scripted && typeof scripted !== 'function' ? { ...scripted, fire: null, release: false, push: false, drone: false } : scripted; } }
    if (n >= 10) acc = 0;
    for (const e of S.events) onEvent(e); S.events.length = 0;
    if (state === 'play' && S.state !== 'play') finish();
  }
  if (!S) { S = createSim(LEVELS[0], {}); R.build(S); }
  const target = aimTarget();
  const flareK = R.update(S, dt, { aim: state === 'play' && aimOn ? aim : null, aimHit: !!target, overview: state === 'title' });
  $('#flareFx').style.opacity = (flareK * 0.8).toFixed(2);
  audio.engine(state === 'play' ? Math.hypot(S.thrustX || 0, S.thrustY || 0) : 0, state === 'play');
  toastT -= dt; if (toastT <= 0) toastEl.classList.remove('on');
  hintT -= dt; if (hintT <= 0) hintEl.classList.add('off');
}
function onEvent(e) {
  R.onEvent(e);
  switch (e.type) {
    case 'tether': sfx.tether(); break; case 'release': sfx.release(); break; case 'miss': sfx.miss(); break;
    case 'deliver': sfx.deliver(); toast('Secured', `${S.delivered} of ${S.total} in the bay`); G.say(`Cargo secured. ${S.delivered} of ${S.total}.`); break;
    case 'bump': sfx.bump(e.s); break; case 'hurt': sfx.hurt(); toast('Hard knock', 'Your suit leaks a little air'); break;
    case 'break': sfx.break(); toast('Capsule cracked', 'Fragile cargo needs gentle handling'); G.say('A fragile capsule broke.'); break;
    case 'zap': sfx.zap(); toast('Zapped!', 'Cross conduits while they are dark'); break;
    case 'burn': sfx.burn(); toast('Tether burned through'); break;
    case 'push': sfx.push(); break; case 'drone': sfx.drone(); toast('Tug drone launched'); break; case 'net': sfx.net(); break;
    case 'wire': break;
  }
}
let hudAcc = 0;
function updateHud(dt) {
  if (state !== 'play' || !S) return;
  hudAcc += dt; if (hudAcc < 0.1) return; hudAcc = 0;
  const o2 = S.o2 / S.o2max, fu = S.fuel / S.fuel0;
  $('#o2Bar').style.transform = `scaleX(${clamp(o2, 0, 1).toFixed(3)})`; $('#o2N').textContent = Math.max(0, Math.round(o2 * 100)); $('#o2Box').classList.toggle('low', o2 < 0.2);
  $('#fuelBar').style.transform = `scaleX(${clamp(fu, 0, 1).toFixed(3)})`; $('#fuelN').textContent = Math.round(fu * 100); $('#fuelBox').classList.toggle('low', fu < 0.15);
  $('#cargoChip').textContent = `Cargo ${S.delivered}/${S.total}${S.lost ? ` · ${S.lost} lost` : ''}`;
  $('#timeChip').textContent = fmt(S.t);
  if (o2 < 0.2) { lowBeep -= 0.1; if (lowBeep <= 0) { sfx.lowO2(); lowBeep = 1.5; } }
  const F = S.flare;
  if (F) {
    const c = $('#flareChip'), safe = S.shadowed(S.player.x, S.player.y);
    c.classList.toggle('warn', F.phase === 'warn'); c.classList.toggle('on', F.phase === 'active');
    c.textContent = F.phase === 'active' ? (safe ? 'Flare · in shadow' : 'FLARE · find shadow!') : `Flare in ${Math.max(0, Math.ceil(F.left))} s`;
    if (F.phase === 'warn' && S.t - lastWarn > 1) { sfx.warn(); lastWarn = S.t; if (F.left > F.warn - 1.2) { toast('Solar flare incoming', 'Get behind the ship or a rock'); G.say('Solar flare incoming. Hide in a shadow.'); } }
    if (F.phase === 'active' && S.t - lastWarn > 2.5) { sfx.flare(); lastWarn = S.t; }
  }
}

// ---------------------------------------------------------------- loop, pause
function render() { renderer.info.reset(); renderer.render(scene, camera); }
let running = false, last = 0, raf = 0, frames = 0, slowAcc = 0, slowN = 0, verySlow = 0, fpsAcc = 0, fpsN = 0;
function frame(now) {
  raf = 0; if (!running) return;
  const raw = now - (last || now), dt = Math.min(0.05, raw / 1000); last = now;
  update(dt); updateHud(dt); render();
  if (++frames === 2) G.ready();
  if (!qLock && quality < 3 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 3 && frames > 60) { slowAcc += raw / 1000; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 45) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += dt; fpsN++;
  raf = requestAnimationFrame(frame);
}
function loop() { if (!running && !G.paused) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
G.onPause(() => { halt(); audio.suspend(); for (const k in keys) keys[k] = 0; stick.active = false; stick.x = stick.y = 0; renderStick(); });
G.onResume(() => { audio.resume(); loop(); });
audio.setBlocked(() => G.paused);
function userPause() { if (state !== 'play' || G.has('user')) return; G.pause('user'); $('#pause').hidden = false; $('#resume').focus({ preventScroll: true }); }
function userResume() { $('#pause').hidden = true; G.resume('user'); canvas.focus({ preventScroll: true }); }

// ---------------------------------------------------------------- UI
function showUI() {
  $('#title').hidden = state !== 'title'; $('#result').hidden = state !== 'result';
  $('#hud').hidden = !(state === 'play' || state === 'between');
  $('#touch').hidden = !(state === 'play' && touchUI);
  renderTitle();
}
function renderTitle() {
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === save.mode));
  const n = nextLevel(); $('#playInfo').textContent = save.done[LEVELS.length - 1] && Object.keys(save.done).length >= LEVELS.length ? `All contracts done · ${starTotal()} of 72 stars` : `Contract ${n + 1} · ${LEVELS[n].name}`;
  $('#starTotal').textContent = starTotal();
  $('#runBtn').textContent = save.best ? `Salvage Run · best ${save.best}` : 'Salvage Run';
}
function setupTouch() { document.body.classList.toggle('touch', touchUI); $('#touch').hidden = !(state === 'play' && touchUI); }
for (const b of document.querySelectorAll('[data-mode]')) b.addEventListener('click', () => { save.mode = b.dataset.mode; persist(); renderTitle(); sfx.click(); });
$('#play').addEventListener('click', () => startLevel(nextLevel()));
$('#runBtn').addEventListener('click', () => startRun());
$('#next').addEventListener('click', () => { if (run) startRun(); else if (S.state === 'won') { if (levelIdx < LEVELS.length - 1) startLevel(levelIdx + 1); else startRun(); } else startLevel(levelIdx); });
$('#retry').addEventListener('click', () => (run ? startRun(run.seed) : startLevel(levelIdx)));
$('#toTitle').addEventListener('click', toTitle);
$('#resume').addEventListener('click', userResume);
$('#pRetry').addEventListener('click', () => { userResume(); run ? startRun(run.seed, run.round, run.total) : startLevel(levelIdx); });
$('#quit').addEventListener('click', () => { userResume(); if (S && S.state === 'play') { S.state = 'lost'; S.reason = 'quit'; finish(); } });
$('#pauseBtn').addEventListener('click', userPause);
function toTitle() { state = 'title'; run = null; S = createSim(LEVELS[Math.min(nextLevel(), LEVELS.length - 1)], {}); R.build(S); showUI(); loop(); }
const levelsEl = $('#levels'); let panelFrom = null;
function openLevels() {
  panelFrom = document.activeElement; const grid = $('#lvGrid'); grid.replaceChildren();
  SECTORS.forEach((name, si) => {
    const sec = document.createElement('section'); sec.className = 'sec'; const h = document.createElement('h3'); h.textContent = name; const row = document.createElement('div'); sec.append(h, row);
    for (let i = si * 6; i < si * 6 + 6; i++) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn lv' + (i === nextLevel() ? ' cur' : '');
      const st = save.stars[i] || [], ns = st.filter(Boolean).length; b.innerHTML = `${i + 1}<small>${unlocked(i) ? '★'.repeat(ns) + '☆'.repeat(3 - ns) : 'locked'}</small>`;
      b.disabled = !unlocked(i); b.setAttribute('aria-label', `Contract ${i + 1}, ${LEVELS[i].name}: ${unlocked(i) ? `${ns} of 3 stars` : 'locked'}`);
      b.addEventListener('click', () => { levelsEl.hidden = true; startLevel(i); }); row.append(b);
    }
    grid.append(sec);
  });
  $('#levelsSum').textContent = `${Object.keys(save.done).length} of ${LEVELS.length} contracts done · ${starTotal()} of 72 stars`;
  levelsEl.hidden = false; $('#levelsClose').focus({ preventScroll: true });
}
$('#levelsBtn').addEventListener('click', openLevels);
$('#resLevels').addEventListener('click', () => { state = 'title'; showUI(); openLevels(); });
$('#levelsClose').addEventListener('click', () => { levelsEl.hidden = true; renderTitle(); if (panelFrom && panelFrom.focus) panelFrom.focus({ preventScroll: true }); });
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
const help = $('#help');
$('#helpBtn').addEventListener('click', () => { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); $('#helpTitle').focus(); G.pause('help'); });
$('#helpClose').addEventListener('click', () => help.close());
help.addEventListener('close', () => { G.resume('help'); $('#helpBtn').focus({ preventScroll: true }); });

addEventListener('keydown', (e) => {
  if (help.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!levelsEl.hidden) { if (e.key === 'Escape') $('#levelsClose').click(); return; }
  const onBtn = e.target && e.target.closest && e.target.closest('button');
  if (state === 'play') {
    const k = KEYMAP[e.key]; if (k) { e.preventDefault(); keys[k] = 1; return; }
    if (e.repeat) return;
    if (e.key === 'r' || e.key === 'R') { edge.release = true; return; }
    if (e.key === 'f' || e.key === 'F') { const t = aimTarget() || nearestCargo(); if (t) edge.fire = { id: t.id }; else edge.fire = aim || { x: S.player.x + 1, y: S.player.y }; return; }
    if (e.key === 'c' || e.key === 'C') { edge.push = true; return; }
    if (e.key === 't' || e.key === 'T') { edge.drone = true; return; }
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { G.has('user') ? userResume() : userPause(); return; }
  } else if (!e.repeat && (e.key === 'p' || e.key === 'P' || e.key === 'Escape') && G.has('user')) { userResume(); return; }
  if ((e.key === 'm' || e.key === 'M') && !e.repeat) { audio.setMuted(!audio.muted); renderMute(); return; }
  if (e.key === 'Enter' && !onBtn && state === 'title') startLevel(nextLevel());
});
addEventListener('keyup', (e) => { const k = KEYMAP[e.key]; if (k) keys[k] = 0; });
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });

// pointer: mouse aims and clicks to tether; touch: left thumb thrusts, tap cargo to tether
const knob = $('#stickKnob'), base = $('#stickBase');
function renderStick() { base.hidden = knob.hidden = !stick.active; if (!stick.active) return; base.style.left = stick.bx + 'px'; base.style.top = stick.by + 'px'; knob.style.left = stick.bx + stick.x * 46 + 'px'; knob.style.top = stick.by + stick.y * 46 + 'px'; }
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') { aim = worldAt(e.clientX, e.clientY); aimOn = true; return; }
  if (stick.active && e.pointerId === stick.id) { const dx = e.clientX - stick.bx, dy = e.clientY - stick.by, d = Math.hypot(dx, dy), Rr = 46, m = Math.min(1, d / Rr); stick.x = d ? (dx / d) * (m < 0.12 ? 0 : m) : 0; stick.y = d ? (dy / d) * (m < 0.12 ? 0 : m) : 0; if (d > Rr * 1.5) { stick.bx = e.clientX - (dx / d) * Rr * 1.5; stick.by = e.clientY - (dy / d) * Rr * 1.5; } renderStick(); }
});
canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'play') return;
  if (e.pointerType === 'mouse') { if (e.button !== 0) return; aim = worldAt(e.clientX, e.clientY); aimOn = true; const t = aimTarget(); edge.fire = t ? { id: t.id } : aim; return; }
  if (!touchUI) { touchUI = true; setupTouch(); }
  const w = worldAt(e.clientX, e.clientY);
  if (!stick.active && e.clientX < innerWidth * 0.4) { Object.assign(stick, { active: true, id: e.pointerId, bx: e.clientX, by: e.clientY, x: 0, y: 0 }); canvas.setPointerCapture(e.pointerId); renderStick(); return; }
  if (w) { aim = w; const t = aimTarget(); edge.fire = t ? { id: t.id } : w; aimOn = true; setTimeout(() => { aimOn = false; }, 600); }
});
const endPtr = (e) => { if (stick.active && e.pointerId === stick.id) { stick.active = false; stick.x = stick.y = 0; renderStick(); } };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') aimOn = false; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
const hold = (id, key) => { const el = $(id); el.addEventListener('pointerdown', (e) => { e.preventDefault(); touchBtn[key] = 1; el.setPointerCapture(e.pointerId); }); const up = () => { touchBtn[key] = 0; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up); };
hold('#tBrake', 'brake'); hold('#tReelIn', 'reelIn'); hold('#tReelOut', 'reelOut');
for (const [id, k] of [['#tRelease', 'release'], ['#tPush', 'push'], ['#tDrone', 'drone']]) { const el = $(id); el.addEventListener('pointerdown', (e) => { e.preventDefault(); edge[k] = true; }); el.addEventListener('click', (e) => { if (e.detail === 0) edge[k] = true; }); }
if (G.coarse) $('#keys').textContent = 'Left thumb thrusts · tap a container to tether it · Release and Brake on the right';

// ---------------------------------------------------------------- boot
applyQuality();
let kitLoaded = false;
// Wait for the Kenney models (at most 10 s); if they fail, the shapes built in code stand in.
Promise.race([loadKit('models.glb'), new Promise((r) => setTimeout(() => r(null), 10000))])
  .catch((e) => { console.warn('models.glb did not load; using the built-in shapes', e); return null; })
  .then((kit) => {
    if (kit) { R.setKit(kit); kitLoaded = true; }
    if (state === 'title') toTitle(); // (unless a contract was started from the title meanwhile)
    update(0.016);
    renderer.compile(scene, camera);
    loop();
    if (DEBUG) debugHook();
  });

// ---------------------------------------------------------------- debug hook
function debugHook() {
  const snap = () => ({ state, simState: S ? S.state : null, reason: S ? S.reason : '', level: levelIdx, t: S ? +S.t.toFixed(2) : 0, delivered: S ? S.delivered : 0, total: S ? S.total : 0, lost: S ? S.lost : 0, fuelUsed: S ? +S.fuelUsed.toFixed(1) : 0, o2: S ? +S.o2.toFixed(1) : 0, stars: S && S.state === 'won' ? S.stars() : null, saved: { ...save.stars }, done: { ...save.done }, best: save.best, run: run ? { ...run } : null, quality, finite: S ? S.bodies.every((b) => [b.x, b.y, b.vx, b.vy].every(Number.isFinite)) : true, maxV: S ? Math.max(...S.bodies.map((b) => Math.hypot(b.vx, b.vy))) : 0 });
  window.__os = {
    LEVELS, genRound, createSim, solve, snap,
    start(i, o = {}) { if (o.mode) save.mode = o.mode; startLevel(i); pilot = null; return snap(); },
    startRun(seed, round = 0) { startRun(seed, round, 0); pilot = null; return snap(); },
    /** Advance game time in fixed steps without drawing. input: 'pilot' (the level's scripted solution) | object | fn(S) */
    step(sec, input) {
      halt();
      if (input === 'pilot' && (!pilot || pilot.S !== S)) { pilot = createPilot(S, level.sol || []); pilot.S = S; } else if (input !== 'pilot') pilot = null;
      scripted = input === 'pilot' ? null : input || {};
      const n = Math.round(sec * 60);
      for (let i = 0; i < n; i++) { if (G.paused) break; update(1 / 60); updateHud(1 / 60); if (state === 'result') break; }
      scripted = null; const p = pilot; pilot = null; if (input === 'pilot') pilot = p; render(); return snap();
    },
    get sim() { return S; }, get state() { return state; }, save, toTitle,
    setO2(v) { if (S) S.o2 = v; }, setFuel(v) { if (S) S.fuel = v; },
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; }, resume() { loop(); },
    get kitLoaded() { return kitLoaded; },
    info() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; },
    render,
  };
}
