// Rally Sprint: an original arcade rally game. Seeded and classic stages
// through mountains, forest, coast and snow; dusk, rain, fog, snowfall and
// night; ghosts, replays, medals and unlockable cars. Made by Shortlist.
// The cars, trees, rocks, guardrails, barriers, grandstands, tents, flags and
// cones are 3D models from Kenney's free kits (kenney.nl, CC0); the roads,
// terrain, sky and sounds are generated and synthesised in code.
import * as THREE from 'three';
import { buildStage, CLASSICS, seededSpec, dailySpec, parTime, at, DS, SURFACES, WEATHER, stageWeathers, BIOMES, S_TARMAC, S_GRAVEL, S_SNOW, S_MUD, S_WATER, S_GRASS, S_ICE, query } from './stages.js';
import { CARS, carById, createCar, placeCar, stepCar, setConditions, resetToRoad, snapState, startPose, DT } from './physics.js';
import { createDriver, simulate } from './driver.js';
import { buildTrack, buildMountains, useTrackKit } from './track.js';
import { loadKit } from '../shared/kenney.js';
import { prepareKit } from './kit.js';
import { createEnv, createPrecip, LOOKS } from './env.js';
import { createFx, createSkids } from './fx.js';
import { buildCar, LIVERIES, CAR_LIVERIES, useCarKit } from './carmodel.js';
import { createAudio } from './audio.js';
import { createHud } from './hud.js';
import { createRecorder, poseAt, timeAtS, quant, createInputLog, expandInputs, ghostStore, decodeGhost, encodeGhost, GHOST_RATE, REPLAY_RATE } from './ghost.js';
import { clamp, damp, fmtTime, todayKey, hashStr } from './util.js';

const SLUG = 'rally-sprint', SL = window.SL, $ = (s) => document.querySelector(s);
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
// ---------------- G: storage, announcements, motion and pointer preferences ----------------
const store = {
  get(k, d) { try { const v = localStorage.getItem(SLUG + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(SLUG + ':' + k, JSON.stringify(v)); } catch { /* storage full or unavailable */ } },
  del(k) { try { localStorage.removeItem(SLUG + ':' + k); } catch { /* unavailable */ } },
};
const live = $('#live'); let liveT = 0;
const say = (m) => { clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = m; }, 60); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;

// ---------------- renderer and scene ----------------
const canvas = $('#cv');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !(coarse && devicePixelRatio >= 2), powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; if (SL && SL.ready) SL.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 7000);
const env = createEnv(renderer, scene);
const precip = createPrecip(scene);
const fx = createFx(scene), skids = createSkids(scene);
const audio = createAudio(store), sfx = audio.sfx;
const hud = createHud($('#hud'));
const ghosts = ghostStore(store);
const headL = new THREE.SpotLight(0xfff0d6, 0, 170, 0.62, 0.5, 1.15); headL.castShadow = false; scene.add(headL, headL.target);
const fill = new THREE.PointLight(0xc8d4ff, 0, 18, 1.6); scene.add(fill); // lifts the car out of the dark at night
const blobTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
blob.renderOrder = 1; scene.add(blob);

// ---------------- quality ----------------
const QUAL = [
  { pr: 2, shadow: 2048, shadows: true, parts: 1, trees: 1, precip: 1 },
  { pr: 1.5, shadow: 1024, shadows: true, parts: 0.8, trees: 0.85, precip: 0.8 },
  { pr: 1, shadow: 1024, shadows: true, parts: 0.55, trees: 0.7, precip: 0.6 },
  { pr: 0.75, shadow: 512, shadows: false, parts: 0.35, trees: 0.45, precip: 0.4 },
];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 3) : coarse ? 1 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() {
  const Q = QUAL[quality];
  pxRatio = Math.min(devicePixelRatio || 1, Q.pr);
  renderer.setPixelRatio(pxRatio);
  env.sun.castShadow = Q.shadows;
  if (env.sun.shadow.mapSize.x !== Q.shadow) { env.sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (env.sun.shadow.map) { env.sun.shadow.map.dispose(); env.sun.shadow.map = null; } }
  fx.setLimit(Math.round(1600 * Q.parts));
  if (cur) { cur.track.setDensity(Q.trees); precip.set(cur.weather, Q.precip); }
  resize();
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  hud.resize(w, h, Math.min(devicePixelRatio || 1, 2));
  fx.setScale(h * pxRatio * 0.5 / Math.tan((camera.fov * Math.PI) / 360));
}
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------- saved progress ----------------
const save = {
  mode: ['trial', 'rally', 'daily'].includes(store.get('mode', 'trial')) ? store.get('mode', 'trial') : 'trial',
  sel: clamp(store.get('sel', 0) | 0, 0, CLASSICS.length), seed: store.get('seed', 1) | 0 || 1,
  wx: store.get('wx', {}), car: store.get('car', 'wren'), liv: store.get('liv', {}),
  best: store.get('best', {}),
  settings: Object.assign({ steer: 'buttons', assist: 1, ghost: 1, cam: 0 }, store.get('settings', {})),
  rally: store.get('rally', null), rallySeed: store.get('rallySeed', 1) | 0 || 1, rallyBest: store.get('rallyBest', {}),
};
function persist() {
  for (const k of ['mode', 'sel', 'seed', 'wx', 'car', 'liv', 'best', 'settings', 'rally', 'rallySeed', 'rallyBest']) store.set(k, save[k]);
}
const MEDAL_K = [1.08, 1.18, 1.32]; // gold, silver, bronze as multiples of par
const MEDALS = ['', 'bronze', 'silver', 'gold'];
function medalFor(t, par) { return t <= par * MEDAL_K[0] ? 3 : t <= par * MEDAL_K[1] ? 2 : t <= par * MEDAL_K[2] ? 1 : 0; }
function points() { let p = 0; for (const v of Object.values(save.best)) p += v.medal || 0; for (const v of Object.values(save.rallyBest)) p += v.medal || 0; return p; }
const unlocked = (def) => points() >= def.unlock;
if (!unlocked(carById(save.car))) save.car = 'wren';

function rallySpecs(seed) {
  const order = ['mountain', 'forest', 'coast', 'snow'], h = hashStr('rally' + seed);
  const rot = h % 4, out = [];
  for (let k = 0; k < 4; k++) {
    const biome = order[(k + rot) % 4], ws = stageWeathers(biome), w = ws[(h >>> (k * 3 + 2)) % ws.length];
    const sp = seededSpec(seed * 10 + k + 1000, { biome, loop: false, weather: w });
    sp.length = 1700 + ((h >>> (k * 5)) % 600); sp.id = `r-${seed}-${k}`; sp.name = `${BIOMES[biome].name} · SS${k + 1}`;
    out.push(sp);
  }
  return out;
}
function currentSpec() {
  if (save.mode === 'daily') return dailySpec(todayKey());
  if (save.mode === 'rally') { const r = save.rally && save.rally.seed === save.rallySeed ? save.rally : null; return rallySpecs(save.rallySeed)[r ? Math.min(3, r.idx) : 0]; }
  return save.sel < CLASSICS.length ? CLASSICS[save.sel] : seededSpec(save.seed);
}
function currentWeather(spec) {
  if (save.mode !== 'trial') return spec.weather;
  const w = save.wx[spec.id]; return stageWeathers(spec.biome).includes(w) ? w : spec.weather;
}
const bestKey = (spec, w) => spec.id + ':' + w;

// ---------------- the loaded stage ----------------
let cur = null; // { spec, weather, st, track, mtn, key, tv, pars }
let player = null, playerKey = '', ghostModel = null, ghostKey = '';
const pc = { car: null, def: null };
function loadStage(spec, weather) {
  const key = spec.id + ':' + weather;
  if (cur && cur.key === key) return cur;
  if (cur) { cur.track.dispose(); cur.mtn.dispose(); }
  const st = buildStage(spec); st.wet = weather === 'rain';
  const c0 = at(st, st.startS + 20);
  const envMap = env.apply(weather, Math.atan2(c0.tx, -c0.tz) + (weather === 'clear' ? 0.25 : 0));
  const L = LOOKS[weather];
  const track = buildTrack(st, { weather, envMap, density: 1, night: weather === 'night' });
  track.setDensity(QUAL[quality].trees);
  const mtn = buildMountains(st, L.mtn, spec.biome === 'snow' ? 0.3 : 0.62);
  scene.add(track.group, mtn.group);
  precip.set(weather, QUAL[quality].precip);
  fx.setLight(L.light, weather === 'night' ? 0x8090b0 : 0xffffff);
  hud.setStage(st);
  skids.clear(); fx.clear();
  cur = { spec, weather, st, track, mtn, key, envMap, tv: tvCams(st), pars: {} };
  playerKey = ''; ghostKey = '';
  return cur;
}
function parFor(def) { if (!cur.pars[def.id]) cur.pars[def.id] = parTime(cur.st, def, cur.weather); return cur.pars[def.id]; }
function ensurePlayerModel() {
  const def = carById(save.car), liv = save.liv[def.id] | 0, key = def.id + ':' + (cur ? cur.key : '');
  if (player && playerKey === key) { if (player.liv !== liv) { player.paint(liv); player.liv = liv; } return; }
  if (player) player.dispose();
  player = buildCar(def, liv, cur ? cur.envMap : null); player.liv = liv; playerKey = key;
  scene.add(player.root);
  if (!pc.car || pc.def !== def) { pc.car = createCar(def); pc.def = def; }
  setConditions(pc.car, cur.weather, save.settings.assist ? 0.5 : 0);
  const night = cur.weather === 'night' || cur.weather === 'fog';
  player.setLights(night ? 3 : cur.weather === 'rain' ? 1.4 : 0.5, 0.6, cur.weather === 'night');
}
function ensureGhostModel(carId) {
  const key = carId + ':' + (cur ? cur.key : '');
  if (ghostModel && ghostKey === key) return;
  if (ghostModel) ghostModel.dispose();
  ghostModel = buildCar(carById(carId), 0, null, { ghost: true }); ghostKey = key;
  ghostModel.root.visible = false; scene.add(ghostModel.root);
}
function tvCams(st) {
  const out = [], step = 85, end = st.loop ? st.L : st.N * DS - 40;
  let side = 0;
  for (let s = 30; s < end; s += step) {
    const c = at(st, s), i = c.i;
    // the outside of the coming corner
    const k = st.k[Math.min(st.N - 1, i + 20)]; side = Math.abs(k) > 0.004 ? (k > 0 ? 0 : 1) : 1 - side;
    const sg = side ? 1 : -1, d = st.lim[i * 2 + side] + 3.5;
    const x = c.x + -c.tz * sg * d, z = c.z + c.tx * sg * d, Q = {};
    query(st, x - -c.tz * sg * 2, z - c.tx * sg * 2, i, Q);
    out.push({ s, x, y: Math.max(Q.h, c.y) + 2.6 + (s % 3), z });
  }
  return out;
}

// ---------------- race state ----------------
let state = 'title', time = 0, race = null;
function newRace() {
  const spec = currentSpec(), weather = currentWeather(spec);
  loadStage(spec, weather);
  ensurePlayerModel();
  const st = cur.st, def = carById(save.car), car = pc.car;
  setConditions(car, weather, save.settings.assist ? 0.5 : 0);
  startPose(car, st);
  const key = bestKey(spec, weather), best = save.best[key];
  let ghost = save.settings.ghost ? ghosts.load(key) : null;
  if (ghost) ensureGhostModel(ghost.car);
  race = {
    spec, weather, st, key, def, car, best, ghost, t: 0, steps: 0, countdown: 3.2, splitHit: [], splitT: [], finishT: 0, resets: 0, hits: 0,
    rec: createRecorder(REPLAY_RATE, 900, 4), grec: createRecorder(GHOST_RATE, 900), log: createInputLog(), prevP: [...car.p], prevQ: [...car.q], alpha: 0, acc: 0,
    noteIdx: 0, splitMsg: null, msg: null, air: 0, wasWater: false, doneT: 0, maxSpeed: 0, bot: null, par: parFor(def),
  };
  for (const w of car.wheels) w.contact = true;
  skids.clear(); fx.clear();
  camState.intro = 0; camState.init = false;
}
function startRace() {
  newRace();
  state = 'countdown'; showUI();
  say(`${race.spec.name}. ${WEATHER[race.weather].name}. ${race.st.loop ? race.st.laps + ' laps. ' : ''}Three, two, one.`);
  setupTouch(); loop(); canvas.focus({ preventScroll: true });
}

// ---------------- input ----------------
const keys = { up: 0, down: 0, left: 0, right: 0, hb: 0 };
const KEYMAP = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
const touch = { left: 0, right: 0, gas: 0, brake: 0, hb: 0 };
const pad = { steer: 0, thr: 0, brk: 0, hb: 0, active: false, prev: [] };
const tilt = { on: false, steer: 0, center: null, last: 0 };
let kSteer = 0, scripted = null;
function pollPad() {
  pad.active = false;
  const gps = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const gp of gps) {
    if (!gp || !gp.connected) continue;
    const b = (i) => (gp.buttons[i] ? gp.buttons[i].value || (gp.buttons[i].pressed ? 1 : 0) : 0);
    let ax = gp.axes[0] || 0; ax = Math.abs(ax) < 0.12 ? 0 : Math.sign(ax) * ((Math.abs(ax) - 0.12) / 0.88) ** 1.3;
    const dpad = b(15) - b(14);
    pad.steer = ax || dpad; pad.thr = b(7); pad.brk = b(6); pad.hb = b(0) > 0.5 ? 1 : 0;
    pad.active = true;
    const pressed = gp.buttons.map((x) => x && x.pressed);
    const edge = (i) => pressed[i] && !pad.prev[i];
    if (edge(3)) cycleCam();
    if (edge(1) && (state === 'race')) doReset();
    if (edge(9)) { if (state === 'race' || state === 'countdown') pause(); else if (state === 'paused') resume(); else if (state === 'title') startRace(); }
    if (edge(0) && state === 'title') startRace();
    pad.prev = pressed;
    break;
  }
}
function readInput(dt) {
  if (scripted) return scripted;
  const dig = (keys.right || touch.right ? 1 : 0) - (keys.left || touch.left ? 1 : 0);
  const rate = dig === 0 ? 7 : Math.sign(dig) !== Math.sign(kSteer) && kSteer !== 0 ? 9 : 3.6;
  kSteer += clamp(dig - kSteer, -rate * dt, rate * dt);
  let steer = kSteer;
  if (pad.active && pad.steer) steer = pad.steer;
  if (tilt.on && tilt.last && !dig) steer = tilt.steer;
  return {
    steer: clamp(steer, -1, 1),
    throttle: Math.max(keys.up, touch.gas, pad.thr), brake: Math.max(keys.down, touch.brake, pad.brk),
    hb: keys.hb || touch.hb || pad.hb ? 1 : 0,
  };
}
function onOrient(e) {
  if (e.beta == null || e.gamma == null) return;
  const b = e.beta * Math.PI / 180, g = e.gamma * Math.PI / 180;
  const gx = -Math.cos(b) * Math.sin(g), gy = Math.sin(b);
  const th = ((screen.orientation && screen.orientation.angle) ?? window.orientation ?? 0) * Math.PI / 180;
  const sx = gx * Math.cos(th) - gy * Math.sin(th);
  let v = -sx;
  if (tilt.center === null) tilt.center = v;
  v -= tilt.center;
  tilt.steer = clamp(Math.abs(v) < 0.03 ? 0 : (v - Math.sign(v) * 0.03) / 0.42, -1, 1);
  tilt.last = performance.now();
}
async function enableTilt(on) {
  const note = $('#tiltNote');
  if (!on) { tilt.on = false; removeEventListener('deviceorientation', onOrient); document.body.classList.remove('tilt'); note.hidden = true; return; }
  const fail = (msg) => { save.settings.steer = 'buttons'; persist(); renderSettings(); tilt.on = false; document.body.classList.remove('tilt'); note.textContent = msg; note.hidden = false; };
  try {
    const DOE = window.DeviceOrientationEvent;
    if (!DOE) { fail('This device has no tilt sensor, so the arrow buttons stay.'); return; }
    if (typeof DOE.requestPermission === 'function') { const r = await DOE.requestPermission(); if (r !== 'granted') { fail('Tilt steering was not allowed, so the arrow buttons stay.'); return; } }
    tilt.on = true; tilt.center = null; tilt.last = 0;
    addEventListener('deviceorientation', onOrient);
    document.body.classList.add('tilt');
    note.textContent = 'Hold the device the way you like to steer from; that becomes straight ahead.'; note.hidden = false;
    setTimeout(() => { if (tilt.on && !tilt.last) fail('No tilt readings arrived, so the arrow buttons are back.'); }, 1800);
  } catch { fail('Tilt steering is not available here, so the arrow buttons stay.'); }
}

// ---------------- simulation step ----------------
const Qg = {};
function physicsStep(inpRaw) {
  const r = race, car = r.car, st = r.st;
  r.prevP[0] = car.p[0]; r.prevP[1] = car.p[1]; r.prevP[2] = car.p[2]; r.prevQ[0] = car.q[0]; r.prevQ[1] = car.q[1]; r.prevQ[2] = car.q[2]; r.prevQ[3] = car.q[3];
  if (state === 'countdown') { stepCar(car, st, { steer: 0, throttle: inpRaw.throttle, brake: 1, hb: 1, hold: 1 }); return; }
  if (state === 'done' || state === 'results') {
    if (!r.bot) r.bot = createDriver(st, car, r.weather, { pace: 0.3 });
    const b = r.bot.input(car); stepCar(car, st, { steer: b.steer, throttle: car.fwdSpeed < 6 ? 0.25 : 0, brake: car.fwdSpeed > 8 ? 0.7 : 0, hb: 0 }); return;
  }
  const q = quant(inpRaw);
  r.log.push(q);
  const prevS = car.s;
  stepCar(car, st, q);
  r.steps++; r.t = r.steps * DT;
  r.maxSpeed = Math.max(r.maxSpeed, car.speed);
  if (r.steps % (120 / REPLAY_RATE) === 0) r.rec.push(snapState(car), car.s, [car.wheels[0].slide, car.wheels[1].slide, car.wheels[2].slide, car.wheels[3].slide]);
  if (r.steps % (120 / GHOST_RATE) === 0) r.grec.push(snapState(car), car.s);
  // splits and the finish, timed to the crossing within the step
  st.splits.forEach((s, k) => {
    if (r.splitHit[k] || car.s < s || prevS >= s) return;
    r.splitHit[k] = true;
    const t = r.t - DT * (car.s - s) / Math.max(1e-6, car.s - prevS);
    r.splitT[k] = t;
    let ref = null;
    if (r.best && r.best.splits && r.best.splits[k] != null) ref = r.best.splits[k];
    else if (r.ghost) ref = timeAtS(r.ghost.rec, s);
    r.splitMsg = { title: st.loop && (k + 1) % 2 === 0 ? `LAP ${(k + 1) / 2}` : `SPLIT ${k + 1}`, t, delta: ref != null ? t - ref : null, a: 3.2 };
    sfx.split(ref == null || t <= ref);
  });
  if (car.s >= st.finishS && prevS < st.finishS) {
    r.finishT = r.t - DT * (car.s - st.finishS) / Math.max(1e-6, car.s - prevS);
    finishRace();
  }
}
function finishRace() {
  const r = race;
  state = 'done'; r.doneT = 0;
  r.grec.push(snapState(r.car), r.car.s);
  sfx.finish();
  r.msg = { text: 'FINISH', sub: fmtTime(r.finishT), color: '#ffd25a', a: 1 };
  // results
  const t = r.finishT, par = r.par, medal = medalFor(t, par);
  const prev = save.best[r.key], isBest = !prev || t < prev.t;
  const ptsBefore = points();
  if (isBest) {
    save.best[r.key] = { t: +t.toFixed(3), car: r.def.id, medal: Math.max(medal, prev ? prev.medal || 0 : 0), splits: r.splitT.map((x) => +x.toFixed(3)) };
    try { ghosts.save({ id: r.key, car: r.def.id, livery: save.liv[r.def.id] | 0, t, rec: r.grec.freeze(), inputs: r.log.runs.map((x) => x.slice()), weather: r.weather, assist: save.settings.assist ? 0.5 : 0 }); } catch { /* storage full */ }
  } else if (medal > (prev.medal || 0)) save.best[r.key].medal = medal;
  r.result = { t, par, medal, isBest, prev, ptsBefore };
  if (save.mode === 'rally') {
    const rs = save.rally && save.rally.seed === save.rallySeed ? save.rally : { seed: save.rallySeed, idx: 0, times: [], pars: [] };
    rs.times[rs.idx] = +t.toFixed(3); rs.pars[rs.idx] = +par.toFixed(3); rs.idx++;
    save.rally = rs;
    if (rs.idx >= 4) {
      const total = rs.times.reduce((a, b) => a + b, 0), parT = rs.pars.reduce((a, b) => a + b, 0), m = medalFor(total, parT);
      const pb = save.rallyBest[rs.seed];
      if (!pb || total < pb.t) save.rallyBest[rs.seed] = { t: +total.toFixed(3), medal: Math.max(m, pb ? pb.medal : 0) };
      r.rallyDone = { total, parT, medal: m };
    }
  }
  if (save.mode === 'daily') r.daily = true;
  r.ptsAfter = points();
  persist();
  r.replay = r.rec.freeze();
  say(`Finished in ${fmtTime(t)}.${medal ? ' ' + MEDALS[medal] + ' medal.' : ''}${isBest && prev ? ' New best time.' : ''}`);
}
function showResults() {
  const r = race, res = r.result;
  state = 'results';
  const rally = save.mode === 'rally' && save.rally;
  $('#resTitle').textContent = r.rallyDone ? 'Rally complete' : rally ? `Stage ${rally.idx} of 4 complete` : save.mode === 'daily' ? 'Daily stage complete' : 'Stage complete';
  const showT = r.rallyDone ? r.rallyDone.total : res.t, showM = r.rallyDone ? r.rallyDone.medal : res.medal;
  $('#resTime').textContent = fmtTime(showT);
  const md = $('#resMedal'); md.className = 'medal ' + (MEDALS[showM] || 'none'); md.textContent = showM ? ['', 'B', 'S', 'G'][showM] : '–';
  md.setAttribute('aria-label', showM ? MEDALS[showM] + ' medal' : 'no medal');
  $('#resBest').textContent = r.rallyDone ? `Stage times: ${save.rally.times.map((x) => fmtTime(x)).join(' · ')}` : res.isBest ? (res.prev ? `New best! ${(res.prev.t - res.t).toFixed(2)} s quicker` : 'First time set on this stage') : `Best ${fmtTime(res.prev.t)} (+${(res.t - res.prev.t).toFixed(2)})`;
  $('#resBest').classList.toggle('new', !!res.isBest);
  const parT = r.rallyDone ? r.rallyDone.parT : res.par;
  $('#resTargets').innerHTML = [['gold', '#ffcf3f', 0], ['silver', '#d0d6de', 1], ['bronze', '#d98a4a', 2]].map(([n, c, i]) => `<span><i style="background:${c}"></i>${fmtTime(parT * MEDAL_K[i], 1)}</span>`).join('');
  const stats = [['Top speed', Math.round(r.maxSpeed * 3.6) + ' km/h'], ['Resets', String(r.resets)]];
  r.splitT.forEach((t, k) => stats.push([r.st.loop && (k + 1) % 2 === 0 ? `Lap ${(k + 1) / 2}` : `Split ${k + 1}`, fmtTime(t)]));
  if (rally) stats.push(['Rally total', fmtTime(save.rally.times.reduce((a, b) => a + b, 0))]);
  $('#resStats').innerHTML = stats.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('');
  const newCars = CARS.filter((c) => c.unlock > res.ptsBefore && c.unlock <= r.ptsAfter);
  const un = $('#unlock'); un.hidden = !newCars.length; if (newCars.length) { un.textContent = `New car unlocked: ${newCars.map((c) => c.maker + ' ' + c.name).join(', ')}!`; sfx.unlock(); }
  const next = $('#resNext');
  if (rally && !r.rallyDone) { next.firstChild.textContent = 'Next stage'; $('#resRetry').hidden = true; }
  else if (r.rallyDone) { next.firstChild.textContent = 'New rally'; $('#resRetry').hidden = true; }
  else { next.firstChild.textContent = 'Retry'; $('#resRetry').hidden = true; }
  if (showM) sfx.medal(showM);
  showUI();
  next.focus({ preventScroll: true });
}

// ---------------- cameras ----------------
const camState = { mode: save.settings.cam | 0, dir: new THREE.Vector3(0, 0, -1), init: false, intro: 0, shake: 0, tv: -1, replayChase: false, y: 0 };
const rp = new THREE.Vector3(), rq = new THREE.Quaternion(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), QQ = new THREE.Quaternion();
function cycleCam() {
  if (state === 'replay') { camState.replayChase = !camState.replayChase; return; }
  camState.mode = (camState.mode + 1) % 3; save.settings.cam = camState.mode; persist();
  say(['Chase camera', 'Far chase camera', 'Bumper camera'][camState.mode]);
}
function groundY(x, z, hint) { const Q = {}; query(cur.st, x, z, hint, Q); return Q.h; }
function updateCamera(dt) {
  const car = pc.car, def = pc.def;
  const portrait = camera.aspect < 0.8;
  let fov = 60, look = V3;
  if (state === 'title' || state === 'garage' || (state === 'paused' && wasState === 'title')) {
    // a slow swing round the front of the car, kept over the road so trees never block it,
    // framed so the car sits between the logo and the Race button
    const short = innerHeight < 521, R = portrait ? 11.5 : short ? 9 : 8.4, V = portrait ? 60 : 50, hc = 0.55;
    const f = portrait ? 0.29 : short ? 0.3 : 0.34;
    const a = Math.sin(time * 0.11) * 0.7 + 0.35;
    V1.set(0, 0, -1).applyQuaternion(rq); V1.y = 0; V1.normalize();
    const cx = V1.x * Math.cos(a) - V1.z * Math.sin(a), cz = V1.x * Math.sin(a) + V1.z * Math.cos(a);
    camera.position.set(rp.x + cx * R, rp.y + hc, rp.z + cz * R);
    const gy = groundY(camera.position.x, camera.position.z, car.si); if (camera.position.y < gy + 0.9) camera.position.y = gy + 0.9;
    const th = Math.atan((0.5 - f) * 2 * Math.tan((V * Math.PI) / 360)), be = Math.atan((camera.position.y - rp.y) / R);
    look.set(rp.x, camera.position.y - R * Math.tan(th + be), rp.z);
    fov = V;
  } else if (state === 'replay') {
    const s = replay.pose.s, tv = cur.tv, L = cur.st.L;
    if (camState.replayChase) { chase(dt, portrait); return finishCam(dt, 62, V3); }
    const sm = cur.st.loop ? ((s % L) + L) % L : s;
    let best = -1; for (let i = 0; i < tv.length; i++) if (tv[i].s >= sm - 28) { best = i; break; }
    if (best < 0) best = tv.length - 1;
    const c = tv[best];
    camera.position.set(c.x, c.y, c.z);
    look.set(rp.x, rp.y + 0.3, rp.z);
    const d = camera.position.distanceTo(rp);
    fov = clamp((2 * Math.atan(5.5 / d) * 180) / Math.PI, 10, 58);
  } else if (camState.mode === 2 && state !== 'results') {
    V1.set(0, -def.cgH + 0.72, -def.len / 2 + 0.2).applyQuaternion(rq).add(rp);
    camera.position.copy(V1);
    V2.set(0, -0.04, -1).applyQuaternion(rq); look.copy(V1).add(V2);
    fov = 72 + Math.min(8, car.speed * 0.12);
    camState.init = false;
  } else {
    chase(dt, portrait);
    fov = (portrait ? 70 : 58) + Math.min(10, car.speed * 0.16);
    if (state === 'countdown' && camState.intro < 1) {
      // a sweeping start: from beside the nose round to behind the car
      camState.intro = Math.min(1, camState.intro + dt / 2.6);
      const k = 1 - (1 - camState.intro) ** 3, a = (1 - k) * 2.4, R = 6 + (1 - k) * 2;
      V1.set(Math.sin(a) * R, 1.2 + k * 0.9, Math.cos(a) * R).applyQuaternion(rq).add(rp);
      camera.position.lerp(V1, 1 - k);
    }
  }
  finishCam(dt, fov, look);
}
function chase(dt, portrait) {
  const car = pc.car;
  V1.set(0, 0, -1).applyQuaternion(rq); V1.y = 0; V1.normalize();
  V2.set(car.v[0], 0, car.v[2]); const sp = V2.length();
  const want = V3.copy(V1);
  if (sp > 3 && car.fwdSpeed > 0) want.lerp(V2.normalize(), clamp(sp / 25, 0, 1) * 0.55).normalize();
  if (!camState.init) { camState.dir.copy(want); camState.y = rp.y; camState.init = true; }
  camState.dir.lerp(want, 1 - Math.exp(-3.4 * dt)).normalize();
  const far = camState.mode === 1, dist = (far ? 8.6 : 5.9) * (portrait ? 1.25 : 1) + Math.min(1.5, sp * 0.02), h = far ? 3.0 : 2.0;
  camState.y = damp(camState.y, rp.y, car.air > 0.1 ? 3 : 9, dt);
  camera.position.set(rp.x - camState.dir.x * dist, camState.y + h, rp.z - camState.dir.z * dist);
  const gy = groundY(camera.position.x, camera.position.z, car.si); if (camera.position.y < gy + 0.9) camera.position.y = gy + 0.9;
  V3.set(rp.x + camState.dir.x * 3.5, camState.y + 0.95, rp.z + camState.dir.z * 3.5);
}
function finishCam(dt, fov, look) {
  if (camState.shake > 0 && !reduced) { camera.position.x += (Math.random() - 0.5) * camState.shake * 0.3; camera.position.y += (Math.random() - 0.5) * camState.shake * 0.2; }
  camState.shake = Math.max(0, camState.shake - dt * 3);
  camera.lookAt(look);
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = damp(camera.fov, fov, 4, dt); camera.updateProjectionMatrix(); fx.setScale(innerHeight * pxRatio * 0.5 / Math.tan((camera.fov * Math.PI) / 360)); }
  camera.updateMatrixWorld();
}

// ---------------- per-frame update ----------------
const ghostPose = {};
const replay = { t: 0, pose: {}, rec: null, speed: 1 };
const drops = [];
function update(dt) {
  time += dt;
  env.tick(time);
  const car = pc.car;
  if (!car || !cur) return;
  let inp = { steer: 0, throttle: 0, brake: 0, hb: 0 };
  if (state === 'countdown' || state === 'race' || state === 'done' || state === 'results') {
    inp = readInput(dt);
    if (botOn && state === 'race') { if (!race.botDrv) race.botDrv = createDriver(race.st, car, race.weather); inp = race.botDrv.input(car); }
    race.acc += dt;
    let n = 0;
    while (race.acc >= DT && n < 10) { physicsStep(inp); race.acc -= DT; n++; if (state === 'done' && race.doneT === 0) { /* first step after finishing */ } }
    if (n >= 10) race.acc = 0;
    race.alpha = race.acc / DT;
    if (state === 'countdown') {
      const before = Math.ceil(race.countdown - 0.2); race.countdown -= dt; const after = Math.ceil(race.countdown - 0.2);
      if (after !== before && after >= 1 && after <= 3) sfx.beep(false);
      if (race.countdown <= 0.2) {
        state = 'race'; sfx.beep(true); race.go = 1.2; say('Go!');
        startPose(car, race.st); race.prevP = [...car.p]; race.prevQ = [...car.q]; race.acc = 0;
      }
    }
    if (race.go > 0) race.go -= dt;
    if (state === 'done') { race.doneT += dt; if (race.doneT > 1.6) showResults(); }
    if (state === 'race') {
      // automatic help: upside down or stuck
      if (car.upT > 2.5) doReset();
      if (race.splitMsg) race.splitMsg.a = Math.min(1, race.splitMsg.a - dt * 0.45);
      if (car.hit > 2.5) { sfx.hit(car.hit); camState.shake = Math.min(1, camState.shake + car.hit * 0.08); race.hits++; }
      const air = car.air; if (race.air > 0.35 && air === 0) sfx.land(race.air * 4); race.air = air;
    }
    // pose: interpolate between physics steps
    const a = race.alpha;
    rp.set(race.prevP[0] + (car.p[0] - race.prevP[0]) * a, race.prevP[1] + (car.p[1] - race.prevP[1]) * a, race.prevP[2] + (car.p[2] - race.prevP[2]) * a);
    QQ.set(race.prevQ[0], race.prevQ[1], race.prevQ[2], race.prevQ[3]); rq.set(car.q[0], car.q[1], car.q[2], car.q[3]); rq.slerpQuaternions(QQ, rq, a);
  } else if (state === 'replay') {
    replay.t += dt * replay.speed;
    const rec = replay.rec;
    if (replay.t > rec.n / rec.rate + 1.5) replay.t = 0;
    poseAt(rec, replay.t, replay.pose);
    rp.set(replay.pose.x, replay.pose.y, replay.pose.z); rq.set(replay.pose.qx, replay.pose.qy, replay.pose.qz, replay.pose.qw);
  } else {
    rp.set(car.p[0], car.p[1], car.p[2]); rq.set(car.q[0], car.q[1], car.q[2], car.q[3]);
  }
  poseCar(player, rp, rq, car, state === 'replay' ? replay.pose : null);
  // ghost
  if (ghostModel) {
    const g = race && race.ghost && (state === 'race' || state === 'countdown' || state === 'done') ? race.ghost : null;
    ghostModel.root.visible = !!g && race.t < g.t + 1.5 && state !== 'countdown';
    if (ghostModel.root.visible) {
      poseAt(g.rec, race.t, ghostPose);
      ghostModel.root.position.set(ghostPose.x, ghostPose.y, ghostPose.z); ghostModel.root.quaternion.set(ghostPose.qx, ghostPose.qy, ghostPose.qz, ghostPose.qw);
      for (const w of ghostModel.wheels) { w.spin.rotation.x -= ghostPose.speed * dt / ghostModel.def.wr; if (w.front) w.pivot.rotation.y = -ghostPose.steer; }
      const d = ghostModel.root.position.distanceTo(rp);
      ghostModel.root.traverse((m) => { if (m.material && m.material.opacity !== undefined) m.material.opacity = clamp((d - 2) / 10, 0.08, 0.3); });
    }
  }
  // effects, sound and lights
  const driving = state === 'race' || state === 'done' || state === 'countdown';
  let tarmac = 0, gravel = 0, snow = 0, water = 0;
  if (driving || state === 'results') {
    const q = QUAL[quality].parts, wet = race.weather === 'rain';
    car.wheels.forEach((w, k) => {
      if (!w.contact) { skids.break(k); return; }
      const sl = w.slide;
      fx.wheel(w, car.v, w.surf, sl, car.speed, dt, wet && w.surf === S_TARMAC, q);
      const markOn = w.surf === S_TARMAC ? sl > 3 : w.surf === S_SNOW || w.surf === S_GRAVEL || w.surf === S_MUD ? sl > 1.5 || (car.speed > 3 && w.surf === S_SNOW) : sl > 2;
      skids.add(k, w, markOn ? clamp(sl / 8, 0.35, 1) : 0, w.surf);
      if (w.surf === S_TARMAC) tarmac += Math.max(0, sl - 2); else if (w.surf === S_GRAVEL || w.surf === S_GRASS || w.surf === S_MUD) gravel += 0.25 + sl * 0.05; else if (w.surf === S_SNOW || w.surf === S_ICE) snow += 0.25 + sl * 0.04; else if (w.surf === S_WATER) water += 0.25;
    });
    const inWater = water > 0;
    if (inWater && !race.wasWater && car.speed > 6) { sfx.splash(); for (const w of car.wheels) fx.burst(w.cx, w.cy, w.cz, 14, 0xe8f2ff, 6 + car.speed * 0.2, 0.4); }
    race.wasWater = inWater;
  }
  fx.update(dt); skids.flush();
  audio.engine({ rpm: car.rpm, red: car.def.red, thr: car.throttle, gear: car.gear, boost: car.boost, turbo: car.def.turbo, speed: car.speed, tarmacSlide: tarmac, gravel, snow, water, rain: cur.weather === 'rain' && state !== 'title', on: driving || state === 'results' });
  const night = cur.weather === 'night', dim = cur.weather === 'fog' || cur.weather === 'rain' || cur.weather === 'snow';
  if (player) {
    const brakeOn = (driving && car.brake > 0.1) || state === 'countdown';
    player.setLights(night ? 3.2 : dim ? 1.6 : 0.5, brakeOn ? 2.6 : night ? 0.9 : 0.5, night);
  }
  headL.intensity = night ? 90 : dim ? 22 : 0;
  fill.intensity = night ? 14 : cur.weather === 'fog' ? 4 : 0;
  if (fill.intensity) fill.position.copy(camera.position).lerp(rp, 0.35).add(V2.set(0, 1.5, 0));
  if (headL.intensity) {
    V1.set(0, 0.1 - car.def.cgH + 0.65, -car.def.len / 2).applyQuaternion(rq).add(rp); headL.position.copy(V1);
    V2.set(0, -0.12, -1).applyQuaternion(rq).multiplyScalar(30).add(V1); headL.target.position.copy(V2); headL.target.updateMatrixWorld();
  }
  // blob shadow
  { const gy = groundY(rp.x, rp.z, car.si); blob.position.set(rp.x, gy + 0.03, rp.z); const yaw = Math.atan2(-2 * (rq.x * rq.z + rq.w * rq.y), 1 - 2 * (rq.y * rq.y + rq.x * rq.x)); blob.rotation.y = yaw; blob.scale.set(car.def.wid * 1.5, 1, car.def.len * 1.25); blob.material.opacity = clamp(1 - (rp.y - gy - car.def.cgH) * 0.6, 0, 1) * (night ? 0.9 : 0.7); }
  cur.track.update(time, race ? race.car.s : -999);
  updateCamera(dt);
  env.follow(rp, camera.position, 46);
  V1.set(car.v[0], car.v[1], car.v[2]);
  precip.update(time, camera.position, state === 'replay' ? V2.set(0, 0, 0) : V1, innerHeight * pxRatio);
  // raindrops on the lens in the bumper camera
  if (cur.weather === 'rain' && camState.mode === 2 && driving) {
    if (Math.random() < dt * 6 && drops.length < 24) drops.push({ x: Math.random(), y: Math.random() * 0.8, r: 3 + Math.random() * 6, a: 0.5 });
    for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.a -= dt * (0.12 + car.speed * 0.01); d.y += dt * car.speed * 0.004; if (d.a <= 0) drops.splice(i, 1); }
  } else drops.length = 0;
}
function poseCar(model, p, q, car, rpose) {
  if (!model) return;
  model.root.position.copy(p); model.root.quaternion.copy(q);
  model.root.visible = !(camState.mode === 2 && (state === 'race' || state === 'countdown' || state === 'done'));
  for (let i = 0; i < 4; i++) {
    const w = model.wheels[i], pw = car.wheels[i];
    if (rpose) { w.pivot.position.y = pw.ly - car.def.travel * 0.55; w.spin.rotation.x -= rpose.speed * (1 / 60) / car.def.wr; if (w.front) w.pivot.rotation.y = -rpose.steer; continue; }
    w.pivot.position.set(pw.lx, pw.ly - pw.susLen, pw.lz);
    w.spin.rotation.x = -pw.rot;
    if (w.front) w.pivot.rotation.y = -car.steer;
  }
}

// ---------------- HUD ----------------
function hudState() {
  const show = state === 'countdown' || state === 'race' || state === 'done';
  if (!show || !race) return { show: false };
  const r = race, car = r.car, st = r.st;
  let note = null, note2 = null, noteDist = 0;
  const sNow = car.s;
  if (state !== 'done') {
    const L = st.L, base = st.loop ? Math.floor(Math.max(0, sNow) / L) * L : 0;
    const list = st.notes;
    for (let k = 0; k < list.length * 2 && !note2; k++) {
      const n = list[k % list.length], ns = n.s + (st.loop ? base + Math.floor(k / list.length) * L : 0);
      if (!st.loop && k >= list.length) break;
      if (ns + (n.crest ? 0 : Math.min(25, n.len * 0.5)) < sNow) continue;
      if (!note) { note = n; noteDist = Math.max(0, ns - sNow); } else note2 = n;
    }
  }
  let delta = null, ghostXY = null, ghostProg = null;
  if (r.ghost && state !== 'countdown') {
    if (car.s > st.startS + 5) delta = r.t - timeAtS(r.ghost.rec, car.s);
    if (ghostModel && ghostModel.root.visible) { ghostXY = [ghostPose.x, ghostPose.z]; ghostProg = (ghostPose.s - st.startS) / st.raceLen; }
  }
  const lap = st.loop ? Math.min(st.laps, Math.max(1, car.lap + 1)) : 0;
  return {
    show, t: state === 'done' ? r.finishT : r.t, delta: state === 'done' ? null : delta, stageLabel: `${r.spec.name} · ${WEATHER[r.weather].name}`,
    note, note2, noteDist, speed: Math.abs(car.fwdSpeed) * 3.6, gear: car.gear, rpmK: (car.rpm - car.def.idle) / (car.def.red - car.def.idle),
    car: [rp.x, rp.z], ghost: ghostXY, progress: (car.s - st.startS) / st.raceLen, ghostProgress: ghostProg, splits: st.splits.map((s) => (s - st.startS) / st.raceLen),
    lapText: st.loop ? `LAP ${lap}/${st.laps}` : '', countdown: state === 'countdown' ? Math.ceil(r.countdown - 0.2) : r.go > 0 ? 0 : null,
    split: r.splitMsg, msg: state === 'done' ? r.msg : car.upT > 0.8 || stuckHint() ? { text: 'PRESS R TO RESET', size: 20, sub: touchUI ? 'or tap the reset button' : '', color: '#ffd25a' } : null,
    touch: touchUI && (state === 'race' || state === 'countdown'), topPad: 62, narrow: innerWidth < 640, hideMap: innerWidth < 380, drops: drops.length ? drops : null,
  };
}
let stuckT = 0;
function stuckHint() { return stuckT > 3; }

// ---------------- render loop and pausing ----------------
let running = false, last = 0, raf = 0, frames = 0, slowAcc = 0, slowN = 0, verySlow = 0, fpsAcc = 0, fpsN = 0, botOn = false;
function render() {
  renderer.info.reset();
  renderer.render(scene, camera);
  hud.draw(hudState());
}
let booted = false; // set once the models have loaded and the title stage is built
function frame(now) {
  raf = 0; if (!running) return;
  if (!booted) { running = false; return; }
  const raw = now - (last || now), dt = Math.min(0.05, raw / 1000); last = now;
  pollPad();
  if (state === 'race' && pc.car) stuckT = pc.car.speed < 1 && (keys.up || touch.gas || pad.thr > 0.5) ? stuckT + dt : 0;
  update(dt); render();
  if (++frames === 2 && SL && SL.ready) SL.ready();
  // A device that is far too slow (several raw frames over 100 ms) steps down at once rather
  // than waiting for the averaged check below, which would take minutes at that frame rate.
  if (!qLock && quality < 3 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 3 && frames > 60) { slowAcc += dt; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 45) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += dt; fpsN++;
  raf = requestAnimationFrame(frame);
}
function loop() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
let wasState = null, portalPaused = false;
function pause(show = true) {
  if (state === 'paused') return;
  wasState = state; state = 'paused'; halt(); audio.silence(); audio.suspend();
  keys.up = keys.down = keys.left = keys.right = keys.hb = 0; for (const k in touch) touch[k] = 0;
  if (show && (wasState === 'race' || wasState === 'countdown' || wasState === 'done')) { $('#pause').hidden = false; $('#topbar').hidden = true; $('#touch').hidden = true; $('#resume').focus({ preventScroll: true }); }
}
function resume() {
  if (state !== 'paused' || document.hidden || portalPaused || $('#help').open || $('#settings').open) return;
  state = wasState; $('#pause').hidden = true; audio.resume(); showUI();
  loop();
}
if (SL) { try { SL.onPause(() => { portalPaused = true; pause(); }); SL.onResume(() => { portalPaused = false; if (wasState !== 'race' && wasState !== 'countdown') resume(); }); } catch { /* no shim */ } }
audio.setBlocked(() => state === 'paused');
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (wasState !== 'race' && wasState !== 'countdown') resume(); });

// ---------------- UI ----------------
let touchUI = coarse;
function setupTouch() { document.body.classList.toggle('touch', touchUI); document.body.classList.toggle('tilt', tilt.on); }
function showUI() {
  const racing = state === 'race' || state === 'countdown' || state === 'done';
  $('#title').hidden = state !== 'title';
  $('#garage').hidden = state !== 'garage';
  $('#results').hidden = state !== 'results';
  $('#topbar').hidden = !racing;
  $('#touch').hidden = !(racing && touchUI);
  $('#replayBar').hidden = state !== 'replay';
  if (state !== 'paused') $('#pause').hidden = true;
  if (state === 'title') renderTitle();
}
function renderTitle() {
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === save.mode));
  const spec = currentSpec(), w = currentWeather(spec), def = carById(save.car);
  const rs = save.rally && save.rally.seed === save.rallySeed ? save.rally : null;
  const lbl = $('#stLbl');
  if (save.mode === 'trial') lbl.innerHTML = `${spec.name}<small>${save.sel < CLASSICS.length ? 'Classic ' + (save.sel + 1) + ' of ' + CLASSICS.length + ' · ' + BIOMES[spec.biome].name : 'Random stage · seed ' + save.seed}</small>`;
  else if (save.mode === 'rally') lbl.innerHTML = `Rally ${save.rallySeed}<small>Stage ${rs ? Math.min(4, rs.idx + 1) : 1} of 4 · ${spec.name}</small>`;
  else lbl.innerHTML = `${spec.name}<small>${BIOMES[spec.biome].name} · same for everyone today</small>`;
  $('#stPrev').disabled = save.mode === 'daily'; $('#stNext').disabled = save.mode === 'daily';
  $('#stPrev').setAttribute('aria-label', save.mode === 'rally' ? 'Previous rally' : 'Previous stage'); $('#stNext').setAttribute('aria-label', save.mode === 'rally' ? 'Next rally' : 'Next stage');
  $('#wxLbl').innerHTML = `${WEATHER[w].name}<small>${SURFACES[spec.surface ?? 0].name}</small>`;
  $('#wxPrev').disabled = $('#wxNext').disabled = save.mode !== 'trial';
  $('#carLbl').textContent = `${def.maker} ${def.name}`;
  $('#ptsAmt').textContent = points();
  const b = save.best[bestKey(spec, w)];
  let info = '';
  if (cur && cur.key === spec.id + ':' + w) {
    const par = parFor(def);
    info = (b ? `Best <b>${fmtTime(b.t)}</b>${b.medal ? ` <span class="m">★ ${MEDALS[b.medal]}</span>` : ''} · ` : '') + `Gold ${fmtTime(par * MEDAL_K[0], 1)} · Silver ${fmtTime(par * MEDAL_K[1], 1)} · Bronze ${fmtTime(par * MEDAL_K[2], 1)}`;
    if (save.mode === 'rally' && rs && rs.idx > 0 && rs.idx < 4) info = `Rally time so far <b>${fmtTime(rs.times.reduce((x, y) => x + y, 0))}</b> · ` + info;
  }
  $('#info').innerHTML = info;
  $('#play').firstChild.textContent = save.mode === 'rally' && rs && rs.idx > 0 && rs.idx < 4 ? 'Continue' : 'Race';
}
let reloadT = 0;
function refreshTitleStage() {
  // rebuild the backdrop for the chosen stage once the selection settles
  clearTimeout(reloadT);
  renderTitle();
  reloadT = setTimeout(() => { if (state !== 'title' && state !== 'garage') return; const spec = currentSpec(); loadStage(spec, currentWeather(spec)); ensurePlayerModel(); parkCar(); renderTitle(); }, 180);
}
function parkCar() {
  const st = cur.st, car = pc.car;
  placeCar(car, st, st.loop ? 6 : st.startS + 8);
  for (let i = 0; i < 60; i++) stepCar(car, st, { steer: 0, throttle: 0, brake: 1, hb: 1, hold: 1 });
  race = null; camState.init = false;
}
for (const b of document.querySelectorAll('[data-mode]')) b.addEventListener('click', () => { save.mode = b.dataset.mode; persist(); sfx.click(); refreshTitleStage(); });
$('#stPrev').addEventListener('click', () => stepStage(-1));
$('#stNext').addEventListener('click', () => stepStage(1));
function stepStage(d) {
  sfx.click();
  if (save.mode === 'trial') { save.sel = (save.sel + d + CLASSICS.length + 1) % (CLASSICS.length + 1); if (save.sel === CLASSICS.length && d > 0 && store.get('seenRandom', 0)) save.seed = (save.seed % 9999) + 1; store.set('seenRandom', 1); }
  else if (save.mode === 'rally') { save.rallySeed = Math.max(1, save.rallySeed + d); if (save.rally && save.rally.seed !== save.rallySeed) save.rally = null; }
  persist(); refreshTitleStage();
}
$('#wxPrev').addEventListener('click', () => stepWeather(-1));
$('#wxNext').addEventListener('click', () => stepWeather(1));
function stepWeather(d) {
  if (save.mode !== 'trial') return;
  const spec = currentSpec(), ws = stageWeathers(spec.biome), i = ws.indexOf(currentWeather(spec));
  save.wx[spec.id] = ws[(i + d + ws.length) % ws.length]; persist(); sfx.click(); refreshTitleStage();
}
$('#play').addEventListener('click', () => startRace());
$('#resNext').addEventListener('click', () => {
  if (save.mode === 'rally' && race && race.rallyDone) { save.rallySeed++; save.rally = null; persist(); }
  startRace();
});
$('#resRetry').addEventListener('click', () => startRace());
$('#resMenu').addEventListener('click', toTitle);
$('#resReplay').addEventListener('click', startReplay);
$('#replayExit').addEventListener('click', endReplay);
$('#replayCam').addEventListener('click', () => { camState.replayChase = !camState.replayChase; });
$('#resume').addEventListener('click', resume);
$('#restart').addEventListener('click', () => { $('#pause').hidden = true; state = wasState; if (save.mode === 'rally' && race && race.result) { /* finished already */ } startRace(); });
$('#quit').addEventListener('click', () => { $('#pause').hidden = true; state = wasState; toTitle(); });
$('#pauseBtn').addEventListener('click', () => pause());
$('#camBtn').addEventListener('click', () => { cycleCam(); canvas.focus({ preventScroll: true }); });
$('#resetBtn').addEventListener('click', () => { doReset(); canvas.focus({ preventScroll: true }); });
function doReset() { if (state !== 'race' || !race) return; resetToRoad(race.car, race.st); race.prevP = [...race.car.p]; race.prevQ = [...race.car.q]; race.resets++; for (let k = 0; k < 4; k++) skids.break(k); sfx.reset(); camState.init = false; stuckT = 0; }
function toTitle() {
  state = 'title'; if (ghostModel) ghostModel.root.visible = false;
  const spec = currentSpec(); loadStage(spec, currentWeather(spec)); ensurePlayerModel(); parkCar();
  audio.silence(); showUI(); loop();
  $('#play').focus({ preventScroll: true });
}
function startReplay() {
  if (!race || !race.replay || race.replay.n < 2) return;
  replay.rec = race.replay; replay.t = 0; camState.replayChase = false;
  state = 'replay'; showUI(); audio.silence();
  say('Replay. Press C to change camera, Escape or Enter to leave.');
}
function endReplay() { if (state !== 'replay') return; state = 'results'; showUI(); $('#resNext').focus({ preventScroll: true }); }
// garage
function openGarage() { state = 'garage'; renderGarage(); showUI(); const sel = document.querySelector('.car[aria-pressed=true]'); (sel || $('#garageDone')).focus({ preventScroll: true }); }
function closeGarage() { state = 'title'; showUI(); $('#garageBtn').focus({ preventScroll: true }); }
function renderGarage() {
  const pts = points(), wrap = $('#cars'); wrap.replaceChildren();
  for (const c of CARS) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn car' + (pts >= c.unlock ? '' : ' locked');
    b.setAttribute('aria-pressed', String(c.id === save.car));
    const bars = Object.entries(c.stats).map(([k, v]) => `<span>${k}</span><span class="bar"><i style="width:${v * 20}%"></i></span>`).join('');
    b.innerHTML = `<small>${c.maker}</small><b>${c.name}</b><small>${pts >= c.unlock ? { fwd: 'Front-wheel drive', rwd: 'Rear-wheel drive', awd: 'Four-wheel drive' }[c.drive] : '🔒 ' + c.unlock + ' medal points'}</small><span class="bars">${bars}</span>`;
    b.setAttribute('aria-label', `${c.maker} ${c.name}${pts >= c.unlock ? '' : ', locked: earn ' + c.unlock + ' medal points'}`);
    b.addEventListener('click', () => { if (pts < c.unlock) { $('#carBlurb').textContent = `Locked. Earn ${c.unlock} medal points to drive the ${c.name} (you have ${pts}). ${c.blurb}`; sfx.click(); return; } save.car = c.id; persist(); sfx.click(); ensurePlayerModel(); parkCar(); renderGarage(); });
    wrap.append(b);
  }
  const def = carById(save.car);
  $('#carBlurb').textContent = def.blurb;
  const lw = $('#liveries'); lw.replaceChildren();
  (CAR_LIVERIES[def.id] || [0]).forEach((li, k) => {
    const L = LIVERIES[li], b = document.createElement('button'); b.type = 'button'; b.className = 'btn sw';
    b.style.background = `linear-gradient(135deg, ${L.base} 55%, ${L.a} 55% 75%, ${L.b} 75%)`;
    b.setAttribute('aria-label', L.name + ' livery'); b.setAttribute('aria-pressed', String((save.liv[def.id] | 0) === k)); b.title = L.name;
    b.addEventListener('click', () => { save.liv[def.id] = k; persist(); ensurePlayerModel(); renderGarage(); sfx.click(); say(L.name + ' livery'); });
    lw.append(b);
  });
}
$('#garageBtn').addEventListener('click', openGarage);
$('#garageDone').addEventListener('click', () => { closeGarage(); renderTitle(); });
// settings
const setDlg = $('#settings');
function renderSettings() {
  for (const b of setDlg.querySelectorAll('[data-steer]')) b.setAttribute('aria-pressed', String(b.dataset.steer === save.settings.steer));
  for (const b of setDlg.querySelectorAll('[data-assist]')) b.setAttribute('aria-pressed', String(+b.dataset.assist === (save.settings.assist ? 1 : 0)));
  for (const b of setDlg.querySelectorAll('[data-ghost]')) b.setAttribute('aria-pressed', String(+b.dataset.ghost === (save.settings.ghost ? 1 : 0)));
}
for (const b of setDlg.querySelectorAll('[data-steer]')) b.addEventListener('click', () => { save.settings.steer = b.dataset.steer; persist(); renderSettings(); enableTilt(b.dataset.steer === 'tilt'); });
for (const b of setDlg.querySelectorAll('[data-assist]')) b.addEventListener('click', () => { save.settings.assist = +b.dataset.assist; persist(); renderSettings(); if (pc.car && cur) setConditions(pc.car, cur.weather, save.settings.assist ? 0.5 : 0); });
for (const b of setDlg.querySelectorAll('[data-ghost]')) b.addEventListener('click', () => { save.settings.ghost = +b.dataset.ghost; persist(); renderSettings(); });
$('#setBtn').addEventListener('click', () => { renderSettings(); setDlg.showModal ? setDlg.showModal() : setDlg.setAttribute('open', ''); $('#setTitle').focus(); });
$('#setClose').addEventListener('click', () => setDlg.close());
// mute
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
// help
const help = $('#help');
$('#helpBtn').addEventListener('click', () => { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); $('#helpTitle').focus(); });
$('#helpClose').addEventListener('click', () => help.close());
help.addEventListener('close', () => { if (state === 'paused' && wasState !== 'race' && wasState !== 'countdown') resume(); });

// keyboard
addEventListener('keydown', (e) => {
  if (help.open || setDlg.open) return;
  if (state === 'garage') { if (e.key === 'Escape') closeGarage(); return; }
  if (state === 'replay') { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); endReplay(); } else if (e.key === 'c' || e.key === 'C') cycleCam(); return; }
  const k = KEYMAP[e.key];
  if (k) { if (state !== 'title' && state !== 'results') e.preventDefault(); else if (e.target.tagName === 'BUTTON' && (k === 'left' || k === 'right' || k === 'up' || k === 'down')) return; keys[k] = 1; return; }
  if (e.key === ' ' || e.code === 'Space') { if (e.target.tagName === 'BUTTON' && state !== 'race' && state !== 'countdown') return; e.preventDefault(); keys.hb = 1; return; }
  if ((e.key === 'c' || e.key === 'C') && !e.repeat) { cycleCam(); return; }
  if ((e.key === 'r' || e.key === 'R') && !e.repeat) { doReset(); return; }
  if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && !e.repeat) { if (state === 'race' || state === 'countdown' || state === 'done') pause(); else if (state === 'paused') resume(); return; }
  if ((e.key === 'm' || e.key === 'M') && !e.repeat) { audio.setMuted(!audio.muted); renderMute(); return; }
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { if (state === 'title') startRace(); else if (state === 'paused') resume(); else if (state === 'results') $('#resNext').click(); }
});
addEventListener('keyup', (e) => { const k = KEYMAP[e.key]; if (k) keys[k] = 0; if (e.key === ' ' || e.code === 'Space') keys.hb = 0; });
addEventListener('blur', () => { keys.up = keys.down = keys.left = keys.right = keys.hb = 0; });
// touch controls
for (const [id, k] of [['#tL', 'left'], ['#tR', 'right'], ['#tGas', 'gas'], ['#tBrake', 'brake'], ['#tHb', 'hb']]) {
  const el = $(id);
  const on = (e) => { e.preventDefault(); touch[k] = 1; el.classList.add('on'); try { el.setPointerCapture(e.pointerId); } catch { /* ok */ } };
  const off = () => { touch[k] = 0; el.classList.remove('on'); };
  el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off);
}
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && !touchUI) { touchUI = true; setupTouch(); if (state === 'race' || state === 'countdown') showUI(); } }, true);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
if (coarse) $('#keys').textContent = 'Steer on the left, gas and brake on the right. Tilt steering is in Settings.';

// ---------------- boot ----------------
// Kenney models load first (without them the game builds its own); then the title stage
const kitP = loadKit('models.glb').then(prepareKit).catch((e) => { console.warn('models.glb did not load; building procedural models', e); return null; });
(async () => {
  const kit = await kitP;
  useCarKit(kit); useTrackKit(kit);
  { const spec = currentSpec(); loadStage(spec, currentWeather(spec)); ensurePlayerModel(); parkCar(); }
  applyQuality();
  setupTouch();
  showUI();
  if (save.settings.steer === 'tilt') { save.settings.steer = 'buttons'; } // tilt needs a fresh tap to allow it each visit
  booted = true;
  update(0.016);
  renderer.compile(scene, camera);
  loop();
  if (DEBUG) installDebug();
})();

// ---------------- debug hook ----------------
function installDebug() {
  const specOf = (o) => (typeof o === 'string' ? (o.startsWith('d-') ? dailySpec(o.slice(2)) : CLASSICS.find((c) => c.id === o)) : o && o.seed !== undefined ? o : seededSpec(o | 0));
  const snap = () => {
    const car = pc.car, r = race;
    return { state, quality, mode: save.mode, stage: cur && cur.spec.id, weather: cur && cur.weather, car: save.car, t: r ? +r.t.toFixed(3) : 0, finishT: r ? +r.finishT.toFixed(3) : 0, s: car ? +car.s.toFixed(1) : 0, speed: car ? +(car.speed * 3.6).toFixed(0) : 0, gear: car && car.gear,
      resets: r ? r.resets : 0, nan: car ? car.nan : 0, medal: r && r.result ? r.result.medal : null, points: points(), particles: fx.alive, skids: skids.count, x: car && +car.p[0].toFixed(2), y: car && +car.p[1].toFixed(2), z: car && +car.p[2].toFixed(2), finite: car ? car.p.every(isFinite) && car.v.every(isFinite) : true };
  };
  window.__rs = {
    snap, CARS, CLASSICS, stageWeathers, dailySpec, todayKey, seededSpec, rallySpecs,
    stage(o) { const st = buildStage(specOf(o)); return { id: st.id, N: st.N, L: st.L, notes: st.notes.length, attempts: st.attempts, clearance: st.clearance, loop: st.loop, laps: st.laps, biome: st.biome, surf: st.surf0, sample: st.notes.slice(0, 6).map((n) => n.text), hash: Array.from(st.x.filter((_, i) => i % 50 === 0)).map((v) => v.toFixed(2)).join(',') }; },
    /** headless: the bot drives a stage, physics only */
    simulate(o, carId = 'wren', weather, opts = {}) {
      const spec = specOf(o), st = buildStage(spec), def = carById(carId), w = weather || spec.weather;
      const r = simulate(st, def, w, opts);
      return { id: spec.id, weather: w, car: carId, t: +r.t.toFixed(3), finished: r.finished, resets: r.resets, nan: r.nan, par: +parTime(st, def, w).toFixed(2), maxD: +r.maxD.toFixed(2), maxOut: +r.maxOut.toFixed(2), avgKmh: +(r.avgV * 3.6).toFixed(1), surfaces: r.surfaces, maxAir: +r.maxAir.toFixed(2), final: r.car.p.map((v) => +v.toFixed(4)), steps: r.steps, finite: r.car.p.every(isFinite) };
    },
    /** physics only, with recorded inputs: proves a run replays exactly */
    replayInputs(o, carId, weather, runs, assist = 0.5) {
      const spec = specOf(o), st = buildStage(spec), def = carById(carId);
      const r = simulate(st, def, weather, { inputs: expandInputs(runs), assist, limit: 900 });
      return { t: r.t, finished: r.finished, final: r.car.p.slice(), steps: r.steps };
    },
    setMode(m, o = {}) { save.mode = m; if (o.sel !== undefined) save.sel = o.sel; if (o.seed !== undefined) save.seed = o.seed; if (o.rallySeed !== undefined) { save.rallySeed = o.rallySeed; save.rally = null; } if (o.car) save.car = o.car; if (o.weather) save.wx[currentSpec().id] = o.weather; persist(); toTitle(); return snap(); },
    start(o = {}) { if (o.mode) this.setMode(o.mode, o); startRace(); if (o.skipCountdown) { race.countdown = 0.21; } return snap(); },
    /** advance the real game by `sec` in fixed 60 Hz frames without drawing. input: {steer,throttle,brake,hb} | 'bot' */
    step(sec, input, quiet) {
      halt();
      const n = Math.round(sec * 60);
      botOn = input === 'bot';
      for (let i = 0; i < n; i++) { if (state === 'paused') break; scripted = input && input !== 'bot' ? input : null; update(1 / 60); if (state === 'results' && !(input && input.keepGoing)) break; }
      scripted = null; botOn = false; if (!quiet) render();
      return snap();
    },
    lastRun() { return race ? { t: race.finishT, key: race.key, runs: race.log.runs.map((x) => x.slice()), car: race.def.id, weather: race.weather, spec: race.spec, ghostN: race.grec.n, assist: save.settings.assist ? 0.5 : 0 } : null; },
    ghost(key) { const g = ghosts.load(key); return g ? { t: g.t, car: g.car, n: g.rec.n, inputs: g.inputs ? g.inputs.length : 0, first: [g.rec.data[0], g.rec.data[1], g.rec.data[2]], lastS: g.rec.data[(g.rec.n - 1) * g.rec.stride + 9], runs: g.inputs, weather: g.weather, assist: g.assist } : null; },
    ghostList: () => ghosts.list(),
    best: () => save.best, points, unlocked: () => CARS.filter((c) => unlocked(c)).map((c) => c.id),
    addBest(key, t, medal) { save.best[key] = { t, car: 'wren', medal }; persist(); },
    resetSave() { for (const k of ['best', 'rally', 'rallyBest', 'car', 'liv', 'ghosts']) store.del(k); for (const g of ghosts.list()) store.del('ghost:' + g.id); },
    toTitle, showResults: () => showResults(), startReplay, endReplay, openGarage, closeGarage, cycleCam, pause, resume,
    replayStep(sec) { halt(); for (let i = 0; i < Math.round(sec * 60); i++) update(1 / 60); render(); return { t: replay.t, s: replay.pose.s }; },
    setCam(m) { camState.mode = m; }, setQuality(q) { quality = q; applyQuality(); },
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; },
    resume2() { loop(); },
    info() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, programs: renderer.info.programs ? renderer.info.programs.length : 0 }; },
    get state() { return state; }, get race() { return race; }, get quality() { return quality; }, encodeGhost, decodeGhost, scene, fx, env, precip, get cur() { return cur; },
  };
}
export { S_GRAVEL, S_SNOW, S_MUD, S_WATER };
