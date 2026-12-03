// Emberfox: an original three-lane endless runner. Made by Shortlist. The fox, sky, terrain,
// trail, gates and sounds are made in code; the scenery, logs, boulders and coins are Kenney
// models (models.glb, CC0), loaded before the first frame (see Boot).
import * as THREE from 'three';
import { loadKit } from '../shared/kenney.js';
import { createWorld, LANE, lerp, clamp, rr, bend } from './world.js';
import { createFox, createParticles, createTrail, POWERS } from './actors.js';

const SLUG = 'emberfox', SL = window.SL, $ = (s) => document.querySelector(s);
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
const store = {
  get(k, d) { try { const v = localStorage.getItem(SLUG + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(SLUG + ':' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const live = $('#live'); let liveT = 0;
const say = (m) => { clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = m; }, 60); };

// ---------------- Renderer ----------------
const canvas = $('#cv');
const coarse = matchMedia('(pointer: coarse)').matches;
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; if (SL && SL.ready) SL.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 900);
let world = null, trail = null; // built at boot, once models.glb has loaded (or failed)
const fox = createFox(); scene.add(fox.root);
const sparks = createParticles(scene);

// Quality: 0 best, 2 lightest. Phones start one step down; slow frames step down again, never up.
let quality = qs.has('q') ? Number(qs.get('q')) : coarse ? 1 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() {
  pxRatio = Math.min(devicePixelRatio || 1, [2, 1.5, 1][quality]);
  renderer.setPixelRatio(pxRatio);
  const shadows = quality < 2;
  world.sun.castShadow = shadows; fox.setShadows(shadows);
  const size = quality === 0 ? 2048 : 1024;
  if (world.sun.shadow.mapSize.x !== size) { world.sun.shadow.mapSize.set(size, size); if (world.sun.shadow.map) { world.sun.shadow.map.dispose(); world.sun.shadow.map = null; } }
  resize();
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------- Sound: all synthesised ----------------
let ac = null, master = null, muted = !!store.get('muted', false), musicTimer = 0, step = 0, nextNote = 0;
function unlock() {
  if (ac) { if (ac.state === 'suspended' && state !== 'paused') ac.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ac.destination); } catch { ac = null; }
}
addEventListener('pointerdown', unlock, true);
addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
function tone(f, d, type = 'sine', vol = 0.1, when = 0, to = 0) {
  if (!ac || muted) return;
  try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
}
function noise(d, vol, f0, f1) {
  if (!ac || muted) return;
  try { const n = Math.floor(ac.sampleRate * d), buf = ac.createBuffer(1, n, ac.sampleRate), a = buf.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime;
    src.buffer = buf; flt.type = 'bandpass'; flt.frequency.setValueAtTime(f0, t); flt.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.value = vol;
    src.connect(flt); flt.connect(g); g.connect(master); src.start(); } catch { /* ignore */ }
}
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16];
let emberStreak = 0, emberAt = 0;
const sfx = {
  ember() { const now = performance.now(); emberStreak = now - emberAt < 420 ? Math.min(emberStreak + 1, 7) : 0; emberAt = now; tone(660 * Math.pow(2, SCALE[emberStreak] / 12), 0.11, 'triangle', 0.09); },
  jump() { noise(0.18, 0.12, 500, 1600); tone(300, 0.14, 'sine', 0.05, 0, 520); },
  slide() { noise(0.3, 0.1, 900, 250); },
  land() { noise(0.08, 0.08, 220, 120); },
  power() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.09, i * 0.07)); },
  shield() { tone(220, 0.3, 'sawtooth', 0.07, 0, 90); noise(0.25, 0.14, 1200, 300); },
  hit() { tone(160, 0.45, 'sawtooth', 0.12, 0, 50); noise(0.35, 0.22, 500, 90); },
};
// A light looping tune while you run: plucked notes over a soft bass.
const TUNE = [0, 4, 7, 9, 7, 4, 2, 4, 0, 4, 7, 12, 9, 7, 4, 2];
function music() {
  if (!ac || muted || state !== 'run') return;
  while (nextNote < ac.currentTime + 0.25) {
    const beat = 60 / (118 + (speed - 14) * 1.6) / 2, t = Math.max(0, nextNote - ac.currentTime);
    const root = [220, 196, 174.6, 196][Math.floor(step / 16) % 4];
    tone(root * 2 * Math.pow(2, TUNE[step % 16] / 12), 0.22, 'triangle', 0.035, t);
    if (step % 4 === 0) tone(root / 2, 0.42, 'sine', 0.07, t);
    if (step % 2 === 1) tone(6000, 0.03, 'square', 0.006, t);
    nextNote += beat; step++;
  }
}
function startMusic() { if (!ac) return; nextNote = ac.currentTime + 0.05; clearInterval(musicTimer); musicTimer = setInterval(music, 80); }
function stopMusic() { clearInterval(musicTimer); musicTimer = 0; }

// ---------------- Game state ----------------
let state = 'title', running = false, time = 0, last = 0, raf = 0;
let dist = 0, speed = 8, score = 0, embers = 0, best = store.get('best', 0) | 0, bank = store.get('embers', 0) | 0;
const player = { lane: 1, x: 0, y: 0, vy: 0, onGround: true, sliding: false, slideT: 0, phase: 0, lean: 0, dead: -1, gotAt: null, buffer: null, bufferT: 0 };
const powers = { magnet: 0, shield: 0, double: 0 };
let shake = 0, camBlend = 0, slowmo = 1, overT = 0, frames = 0, slowAcc = 0, slowN = 0, announcedBiome = 'Meadow';
const speedAt = (s) => 14 + 20 * (1 - Math.exp(-s / 3000));

function startRun() {
  if (!trail) return; // still loading
  dist = Math.max(0, dist); // keep the scenery; the run starts where the title screen was trotting
  runStart = dist; score = 0; embers = 0; emberStreak = 0;
  Object.assign(player, { lane: 1, x: 0, y: 0, vy: 0, onGround: true, sliding: false, slideT: 0, dead: -1, buffer: null });
  powers.magnet = powers.shield = powers.double = 0; slowmo = 1; overT = 0;
  trail.reset(dist);
  state = 'run'; hud.hidden = false; $('#title').hidden = true; $('#over').hidden = true; $('#pause').hidden = true;
  renderHud(true); startMusic(); loop();
  canvas.focus({ preventScroll: true });
}
let runStart = 0;
const runDist = () => dist - runStart;

function act(a) {
  if (state !== 'run' || player.dead >= 0) return;
  if (a === 'left' && player.lane > 0) { player.lane--; }
  else if (a === 'right' && player.lane < 2) { player.lane++; }
  else if (a === 'jump') {
    if (player.onGround) { player.vy = 9.6; player.onGround = false; player.sliding = false; sfx.jump(); sparks.emit(player.x, 0.1, 0.2, 5, DUST); }
    else { player.buffer = 'jump'; player.bufferT = 0.14; }
  } else if (a === 'slide') {
    if (!player.onGround) { player.vy = -16; player.buffer = 'slide'; player.bufferT = 0.4; }
    else if (!player.sliding) { player.sliding = true; player.slideT = 0.68; sfx.slide(); }
  }
}
const DUST = { life: 0.42, size: 5.5, spread: 0.8, up: 1.1, colors: ['#E9DCC3', '#D6C4A3', '#C9B692'], vz: 3 };
const SPARK = { life: 0.5, size: 8, spread: 2.4, up: 3, g: 7, colors: ['#FFD23F', '#FF9A2E', '#FFF1B8'] };
const BURST = { life: 0.8, size: 12, spread: 4, up: 5, g: 9, colors: ['#FFFFFF', '#7CFFD6', '#FFD23F', '#FF9A2E'] };

function die(o) {
  if (powers.shield > 0) { // the shield takes the hit and the obstacle is cleared away
    powers.shield = 0; trail.remove(o); shake = 0.5; sfx.shield(); sparks.emit(player.x, 0.8, -0.6, 26, BURST); toast('Shield broke'); renderHud(true); return;
  }
  player.dead = 0; state = 'dead'; shake = 1; overT = 0; sfx.hit(); stopMusic();
  sparks.emit(player.x, 0.7, -0.3, 30, { ...BURST, colors: ['#FFFFFF', '#FFB36B', '#EE7B2B'] });
  const final = Math.floor(score);
  bank += embers; store.set('embers', bank);
  const isBest = final > best; if (isBest) { best = final; store.set('best', best); }
  $('#overScore').textContent = final.toLocaleString('en'); $('#overEmbers').textContent = embers; $('#overDist').textContent = Math.floor(runDist()) + ' m';
  $('#overBest').textContent = isBest ? 'New best!' : 'Best ' + best.toLocaleString('en'); $('#overBest').classList.toggle('new', isBest);
  say(`Run over. Score ${final}. ${isBest ? 'New best.' : ''}`);
}

// ---------------- HUD ----------------
const hud = $('#hud'), scoreEl = $('#score'), embersEl = $('#embers'), pills = $('#pills'), toastEl = $('#toast');
let shownScore = -1, shownEmbers = -1, toastT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); toastT = 1.6; }
function renderHud(force) {
  const s = Math.floor(score);
  if (s !== shownScore) { shownScore = s; scoreEl.textContent = s.toLocaleString('en'); }
  if (embers !== shownEmbers) { shownEmbers = embers; embersEl.textContent = embers; }
  for (const k in POWERS) {
    let el = pills.querySelector(`[data-k="${k}"]`);
    if (powers[k] > 0) {
      if (!el) { el = document.createElement('div'); el.className = 'pill'; el.dataset.k = k; el.innerHTML = `<span></span><i><b></b></i>`; el.firstChild.textContent = POWERS[k].label; el.style.setProperty('--c', POWERS[k].color); pills.append(el); }
      el.querySelector('b').style.width = Math.round(clamp(powers[k] / POWERS[k].time, 0, 1) * 100) + '%';
    } else if (el) el.remove();
  }
  if (force) $('#titleBest').textContent = best ? `Best ${best.toLocaleString('en')} · ${bank.toLocaleString('en')} embers collected` : '';
}

// ---------------- Update ----------------
function update(dt) {
  time += dt;
  const d2 = dt * slowmo;
  if (state === 'title') { speed = 8; dist += speed * dt; player.phase += dt * 9; world.rebase(dist); }
  else if (state === 'run') {
    speed = speedAt(runDist()); dist += speed * d2; player.phase += d2 * (7 + speed * 0.42);
    world.rebase(dist);
    // lanes
    const tx = (player.lane - 1) * LANE, dx = tx - player.x;
    player.lean = clamp(dx / 1.4, -1, 1);
    player.x += clamp(dx, -18 * d2, 18 * d2);
    // jump and slide
    if (!player.onGround) {
      player.vy -= 28 * d2; player.y += player.vy * d2;
      if (player.y <= 0) { player.y = 0; player.vy = 0; player.onGround = true; sfx.land(); sparks.emit(player.x, 0.1, 0.1, 6, DUST);
        if (player.buffer && player.bufferT > 0) { const b = player.buffer; player.buffer = null; act(b); } }
    }
    if (player.bufferT > 0) player.bufferT -= d2;
    if (player.sliding) { player.slideT -= d2; if (rr(0, 1) < 0.5) sparks.emit(player.x, 0.08, 0.5, 1, DUST); if (player.slideT <= 0) player.sliding = false; }
    // trail
    const r = trail.update(dist, speed, time, d2, player, powers.magnet > 0);
    if (r.got) { embers += r.got; score += r.got * 10 * (powers.double > 0 ? 2 : 1); sfx.ember(); sparks.emit(player.gotAt[0], player.gotAt[1], 0, 5, SPARK); }
    if (r.gotPower) { powers[r.gotPower] = POWERS[r.gotPower].time; sfx.power(); toast(POWERS[r.gotPower].label + '!'); sparks.emit(player.x, 1, 0, 18, BURST); }
    for (const k in powers) if (powers[k] > 0) { powers[k] = Math.max(0, powers[k] - d2); if (powers[k] === 0 && k !== 'shield') { /* ran out */ } }
    score += speed * d2 * 0.5 * (powers.double > 0 ? 2 : 1);
    const o = trail.hit(dist, player); if (o) die(o);
    const bn = world.biomeName(dist); if (bn !== announcedBiome) { announcedBiome = bn; toast(bn); }
    renderHud();
  } else if (state === 'dead') {
    player.dead += dt; slowmo = Math.max(0, slowmo - dt * 1.6); dist += speed * dt * slowmo * 0.5; overT += dt;
    trail.update(dist, speed, time, 0, player, false);
    if (overT > 1.15 && $('#over').hidden) { $('#over').hidden = false; hud.hidden = true; $('#again').focus({ preventScroll: true }); }
  }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) toastEl.classList.remove('on'); }
  fox.root.position.x = player.x;
  fox.update(dt, time, { phase: player.phase, y: player.y, vy: player.vy, onGround: player.onGround, sliding: player.sliding, lean: state === 'run' ? player.lean : 0, dead: player.dead, shield: powers.shield > 0 });
  sparks.update(dt, state === 'run' ? speed * 0.6 : 0, pxRatio);
  trail.emberMat.emissiveIntensity = 1.4 + world.env.night * 1.6 + Math.sin(time * 6) * 0.15;
  trail.haloU.uPx.value = pxRatio; trail.haloU.uK.value = 0.55 + world.env.night * 0.9;

  // the trail winds: the whole world bends sideways and away
  const s = dist;
  bend.value.x = (Math.sin(s * 0.0042) * 0.00055 + Math.sin(s * 0.0013 + 1.7) * 0.0005) * (state === 'title' ? 0.4 : 1);
  bend.value.y = 0.00085;

  // camera: a side view on the title screen, then it swings in behind the fox
  camBlend = lerp(camBlend, state === 'title' ? 0 : 1, 1 - Math.exp(-dt * 3.2));
  const portrait = camera.aspect < 0.9, k = clamp((speed - 14) / 20, 0, 1);
  const follow = portrait ? 0.88 : 0.62;
  const gx = player.x * follow, gy = (portrait ? 5.4 : 4.1) + player.y * 0.25, gz = portrait ? 9.4 : 7.4;
  const tx = portrait ? 1.5 : 3.3, ty = portrait ? 2.0 : 1.35, tz = portrait ? 6.4 : 3.9;
  camera.position.set(lerp(tx, gx, camBlend), lerp(ty, gy, camBlend), lerp(tz, gz, camBlend));
  if (shake > 0) { shake = Math.max(0, shake - dt * 2.2); camera.position.x += (Math.random() - 0.5) * shake * 0.5; camera.position.y += (Math.random() - 0.5) * shake * 0.4; }
  camera.lookAt(lerp(portrait ? -0.1 : -1.5, player.x * (follow + 0.12), camBlend), lerp(portrait ? 1.5 : 1.25, 1.3 + player.y * 0.2, camBlend), lerp(-3.5, -9, camBlend));
  const fov = lerp(portrait ? 62 : 44, (portrait ? 74 : 60) + k * 7, camBlend);
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
  world.update(dist, time, dt, camera, pxRatio);
}
function render() { renderer.render(scene, camera); }

function frame(now) {
  raf = 0; if (!running) return;
  const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
  update(dt); render();
  if (++frames === 2 && SL && SL.ready) SL.ready();
  // adaptive quality
  if (!qLock && quality < 2 && frames > 30) { slowAcc += dt; slowN++; if (slowN >= 90) { if (slowAcc / slowN > 1 / 42) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  raf = requestAnimationFrame(frame);
}
function loop() { if (!world) return; if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

// ---------------- Pause ----------------
let wasState = null;
function pause(show = true) {
  if (state === 'paused') return;
  wasState = state; state = 'paused'; halt(); stopMusic();
  if (ac && ac.state === 'running') ac.suspend().catch(() => {});
  if (show && wasState === 'run') { $('#pause').hidden = false; $('#resume').focus({ preventScroll: true }); }
}
function resume() {
  if (state !== 'paused' || document.hidden || portalPaused || $('#help').open) return;
  state = wasState; $('#pause').hidden = true;
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
  if (state === 'run') startMusic();
  loop();
}
let portalPaused = false;
if (SL) { try { SL.onPause(() => { portalPaused = true; pause(); }); SL.onResume(() => { portalPaused = false; if (wasState !== 'run') resume(); }); } catch { /* no shim */ } }
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (wasState !== 'run') resume(); });

// ---------------- Input ----------------
const KEYS = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'jump', w: 'jump', W: 'jump', ' ': 'jump', ArrowDown: 'slide', s: 'slide', S: 'slide' };
addEventListener('keydown', (e) => {
  if ($('#help').open) return;
  const a = KEYS[e.key];
  if (a) { e.preventDefault(); if (state === 'run' && !e.repeat) act(a); else if ((state === 'title' || (state === 'dead' && !$('#over').hidden)) && a === 'jump' && !e.repeat && e.target.tagName !== 'BUTTON') startRun(); }
  else if ((e.key === 'p' || e.key === 'P') && !e.repeat) { if (state === 'run') pause(); else if (state === 'paused') resume(); }
  else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { if (state === 'title' || (state === 'dead' && !$('#over').hidden)) startRun(); else if (state === 'paused') resume(); }
});
let sw = null;
canvas.addEventListener('pointerdown', (e) => { sw = { x: e.clientX, y: e.clientY, id: e.pointerId, done: false }; });
canvas.addEventListener('pointermove', (e) => {
  if (!sw || sw.done || e.pointerId !== sw.id) return;
  const dx = e.clientX - sw.x, dy = e.clientY - sw.y, T = 22;
  if (Math.abs(dx) < T && Math.abs(dy) < T) return;
  sw.done = true;
  act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'slide' : 'jump');
});
const endSwipe = () => { sw = null; };
canvas.addEventListener('pointerup', endSwipe); canvas.addEventListener('pointercancel', endSwipe);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

$('#play').addEventListener('click', startRun);
$('#again').addEventListener('click', startRun);
$('#resume').addEventListener('click', resume);
$('#pauseBtn').addEventListener('click', () => pause());
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(muted)); b.setAttribute('aria-label', 'Mute sound'); } if (master) master.gain.value = muted ? 0 : 1; }
for (const b of muteBtns) b.addEventListener('click', () => { muted = !muted; store.set('muted', muted); renderMute(); });
renderMute();
const help = $('#help');
$('#helpBtn').addEventListener('click', () => { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); $('#helpTitle').focus(); });
$('#helpClose').addEventListener('click', () => help.close());
if (coarse) $('#keys').textContent = 'Swipe left or right to change lane · up to jump · down to slide';

// ---------------- Boot ----------------
// Wait for the Kenney models (at most 10 s); if they fail, the shapes built in code stand in.
let kitLoaded = false;
Promise.race([loadKit('models.glb'), new Promise((r) => setTimeout(() => r(null), 10000))])
  .catch((e) => { console.warn('models.glb did not load; using the built-in shapes', e); return null; })
  .then((kit) => {
    kitLoaded = !!kit;
    world = createWorld(scene, kit); trail = createTrail(world);
    applyQuality();
    trail.reset(0);
    renderHud(true);
    update(0.016);
    renderer.compile(scene, camera);
    loop();
    if (DEBUG) debugHook();
  });

function debugHook() {
  // Test hook: step the game without waiting for real time, with a bot that reads the trail.
  const bot = () => {
    if (state !== 'run') return;
    const look = speed * 0.5, lx = (l) => (l - 1) * LANE;
    const here = trail.ahead(dist, look);
    const need = (l) => { let worst = 'free'; for (const o of here) { if (o.lane !== l) continue; if (o.type === 'rock' || o.type === 'trunk') return 'block'; worst = o.type; } return worst; };
    const cur = player.lane;
    if (need(cur) === 'block') { const opts = [cur - 1, cur + 1].filter((l) => l >= 0 && l <= 2 && need(l) !== 'block'); const far = [0, 1, 2].filter((l) => need(l) !== 'block'); const to = opts.length ? opts[0] : far[0]; if (to !== undefined) act(to < cur ? 'left' : 'right'); }
    const next = trail.ahead(dist, speed * 0.3).filter((o) => o.lane === player.lane && Math.abs(lx(o.lane) - player.x) < 1.2);
    for (const o of next) { if (o.type === 'log' && player.onGround && o.s0 - dist < speed * 0.2) act('jump'); if (o.type === 'gate' && !player.sliding && player.onGround && o.s0 - dist < speed * 0.22) act('slide'); }
  };
  window.__ef = {
    get kitLoaded() { return kitLoaded; },
    start: startRun, act, warp(d) { dist = d; trail.reset(dist); for (let i = 0; i < 12; i++) update(0); }, get state() { return state; }, get dist() { return runDist(); }, get score() { return Math.floor(score); }, get quality() { return quality; }, powers,
    /** Advance game time by `sec` in fixed steps without drawing; optionally let the bot play. */
    advance(sec, auto) { halt(); for (let t = 0; t < sec && state !== 'paused'; t += 1 / 60) { if (auto) bot(); update(1 / 60); } render(); return state; },
    render,
  };
}
