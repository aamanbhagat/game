// Pinchquake: an original open-world smash-'em-up. Barnaby, a giant voxel
// hermit crab, crawls out of the sea and flattens an endless seaside town.
// Made by Shortlist. Everything is drawn and synthesised in code.
import * as THREE from 'three';
import { createWorld, S, shoreZ } from './world.js';
import { createCrab } from './crab.js';
import { createFx } from './fx.js';
import { createActors, collide } from './actors.js';
import { createPost } from './post.js';
import { createHud } from './hud.js';
import { createAudio } from './audio.js';
import { pixCanvas } from './pixel.js';
import { model } from './models.js';
import { clamp, lerp, damp, rng, fxr } from './util.js';

const SLUG = 'pinchquake', SL = window.SL, $ = (s) => document.querySelector(s);
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
const store = {
  get(k, d) { try { const v = localStorage.getItem(SLUG + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(SLUG + ':' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const live = $('#live'); let liveT = 0;
const say = (m) => { clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = m; }, 60); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;

export const TIERS = ['NIPPER', 'PINCHER', 'SCUTTLER', 'SHELLBACK', 'HARBOUR HULK', 'TIDE TITAN'];
const SCALES = [1, 1.7, 2.8, 4.6, 7.5, 12];
const NEED = [60, 320, 1300, 4800, 16000];
const HEAT_AT = [20, 45, 70, 92];
const ALARM = [null, ['LIFEGUARDS!', '#ffd23f'], ['POLICE!', '#7fb2ff'], ['CHOPPERS!', '#ff8a4c'], ['EVERYONE!', '#ff4d4d']];
const UPG = {
  shell: { name: 'Tougher shell', desc: '+25 health each level' },
  claw: { name: 'Sharper claws', desc: 'Swipes hit 35% harder' },
  appetite: { name: 'Big appetite', desc: 'Grow 20% faster' },
  slam: { name: 'Bigger slam', desc: 'Wider shockwave, faster recharge' },
};
const COST = [100, 250, 500, 900, 1500];
const GOALS = [
  { tag: 'umbrella', n: 8, t: 30, min: 0, text: 'FLATTEN {n} BEACH UMBRELLAS' },
  { tag: 'chair', n: 5, t: 30, min: 0, text: 'FOLD {n} DECK CHAIRS' },
  { tag: 'fence', n: 12, t: 30, min: 0, text: 'SNAP {n} FENCES' },
  { tag: 'hedge', n: 8, t: 30, min: 0, text: 'TRIM {n} HEDGES' },
  { tag: 'car', n: 5, t: 35, min: 1, text: 'CRUNCH {n} CARS' },
  { tag: 'tree', n: 6, t: 30, min: 1, text: 'UPROOT {n} TREES' },
  { tag: 'cart', n: 2, t: 40, min: 1, text: 'RAID {n} ICE CREAM CARTS' },
  { tag: 'shed', n: 3, t: 40, min: 2, text: 'SQUASH {n} SHEDS' },
  { tag: 'pool', n: 3, t: 45, min: 2, text: 'SPLASH {n} POOLS' },
  { tag: 'hut', n: 3, t: 35, min: 2, text: 'POP {n} BEACH HUTS' },
  { tag: 'house', n: 4, t: 45, min: 3, text: 'FLATTEN {n} HOUSES' },
  { tag: 'shop', n: 3, t: 45, min: 3, text: 'CLOSE {n} SHOPS EARLY' },
  { tag: 'block', n: 3, t: 50, min: 4, text: 'LEVEL {n} APARTMENT BLOCKS' },
  { tag: 'tower', n: 2, t: 50, min: 5, text: 'BRING DOWN {n} TOWERS' },
  { tag: 'chain', n: 20, t: 30, min: 0, text: 'BUILD A *{n} CHAIN' },
];

// ---------------- renderer and scene ----------------
const canvas = $('#cv');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; if (SL && SL.ready) SL.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.info.autoReset = false;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const SKY = 0xbfe3ef;
renderer.setClearColor(SKY);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(SKY, 60, 200);
const camera = new THREE.PerspectiveCamera(34, 1, 1, 2000);
const hemi = new THREE.HemisphereLight(0xd8ecff, 0xf2d3a0, 1.45); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1dc, 2.35);
sun.castShadow = true; sun.shadow.bias = -0.0004; sun.shadow.mapSize.set(2048, 2048);
scene.add(sun, sun.target);
const SUN_DIR = new THREE.Vector3(-0.42, 1, 0.5).normalize();

const audio = createAudio(store), sfx = audio.sfx;
const world = createWorld(scene, { seed: Number(qs.get('seed')) || 20261202 });
const crab = createCrab(); scene.add(crab.root);
const fx = createFx(scene);
const actors = createActors(world, fx, sfx);
const post = createPost(renderer);
const hud = createHud($('#hud'));
const netEnt = { key: 'net', x: 0, y: 0, z: 0, rot: 0, slot: -1, sx: 1, sy: 1 };

// ---------------- quality ----------------
const QUAL = [
  { pr: 2, shadow: 2048, msaa: 4, taps: 12, post: true, debris: 1200, people: 30, cars: 8 },
  { pr: 1.5, shadow: 1024, msaa: 2, taps: 8, post: true, debris: 700, people: 22, cars: 6 },
  { pr: 1, shadow: 1024, msaa: 0, taps: 6, post: false, debris: 380, people: 14, cars: 4 },
];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 2) : coarse ? 1 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() {
  const Q = QUAL[quality];
  pxRatio = Math.min(devicePixelRatio || 1, Q.pr);
  renderer.setPixelRatio(pxRatio);
  if (sun.shadow.mapSize.x !== Q.shadow) { sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  post.configure(Q.post, Q.msaa, Q.taps);
  fx.limit = Q.debris; actors.setLimits(Q.people, Q.cars);
  resize();
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  post.setSize(w * pxRatio, h * pxRatio);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  hud.resize(w, h, Math.min(devicePixelRatio || 1, 3));
}
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------- persistent progress ----------------
const save = {
  bank: store.get('bank', 0) | 0,
  up: Object.assign({ shell: 0, claw: 0, appetite: 0, slam: 0 }, store.get('up', {})),
  best: Object.assign({ rampage: 0, calm: 0 }, store.get('best', {})),
  mode: store.get('mode', 'rampage') === 'calm' ? 'calm' : 'rampage',
  runs: store.get('runs', 0) | 0,
};
function persist() { store.set('bank', save.bank); store.set('up', save.up); store.set('best', save.best); store.set('mode', save.mode); store.set('runs', save.runs); }

// ---------------- game state ----------------
let state = 'title', time = 0, shake = 0, camScale = 1, baseSeed = world.seed;
const C = { x: 24, z: 10.2, vx: 0, vz: 0, yaw: -0.35, scale: 1.35, r: 1, tier: 0, sink: 0, moving: 0 };
let g = null;
function newGame(mode) {
  const maxHealth = 100 + save.up.shell * 25;
  return {
    mode, rampage: mode === 'rampage', t: 0, timeLeft: 150, health: maxHealth, maxHealth, score: 0, money: 0, xp: 0, tier: 0,
    chain: 0, chainT: 0, bestChain: 0, heat: 0, heatLvl: 0, quietT: 0, slamCd: 0, slamT: -1, dashCd: 0, dashT: 0, swipeCd: 0, netT: 0,
    hurtT: 9, iframe: 0, smashed: 0, endT: 0, reason: '', bonus: null, bonusWait: 6, bonusDone: 0, tooBigT: 0, maxDefenders: 0,
    claw: 1 + save.up.claw * 0.35, growth: 1 + save.up.appetite * 0.2, slamR: 1 + save.up.slam * 0.15, slamWait: 6.5 - save.up.slam * 0.5,
  };
}
const popups = [], banners = [];
function popup(x, y, z, text, color = '#ffffff', big = false) { if (popups.length > 9) popups.shift(); popups.push({ x, y, z, text, color, big, t: 0, life: big ? 1.4 : 1 }); }
function banner(text, color = '#ffd23f', sub = '', small = false) {
  if (banners.length >= 2) banners.shift();
  banners.forEach((b, i) => { b.row = i; });
  banners.push({ text, color, sub, small, t: 0, life: 2.2, row: banners.length });
}

function startRun(mode = save.mode) {
  save.mode = mode; save.runs++; persist();
  g = newGame(mode); streamBudget = 99;
  for (const k of ['buggy', 'police', 'heli']) delete gameHooks['seen' + k];
  world.reset(baseSeed + save.runs);
  actors.clear(); fx.clear(); popups.length = 0; banners.length = 0;
  Object.assign(C, { x: 8 + (save.runs % 5) * 5, vx: 0, vz: 0, yaw: Math.PI, scale: 1, tier: 0, moving: 0 });
  C.z = shoreZ(C.x) + 4.5; camScale = 1; C.r = 0.75;
  crab.setTier(0);
  if (netEnt.slot >= 0) world.removeInst(netEnt);
  state = 'play'; showUI();
  banner(mode === 'calm' ? 'CALM TIDE' : 'RAMPAGE!', mode === 'calm' ? '#7ee0ff' : '#ff8a4c', mode === 'calm' ? 'NO TIMER. NO FUSS. JUST SMASH.' : 'GROW BIG BEFORE THE TIDE TURNS');
  audio.startMusic(mode === 'calm');
  say(mode === 'calm' ? 'Calm mode. Smash anything you like.' : 'Rampage. Smash the town and grow before time runs out.');
  setupTouch();
  loop();
  canvas.focus({ preventScroll: true });
}
function endRun(reason) {
  if (state !== 'play') return;
  g.reason = reason; state = 'ending'; g.endT = 0; audio.stopMusic(); sfx.over();
  banner(reason === 'tide' ? "TIDE'S TURNING!" : 'WASHED UP!', '#ffffff', reason === 'tide' ? 'TIME TO HEAD HOME' : 'TOO MANY WATER BALLOONS');
}
function finishRun() {
  state = 'over';
  const earned = g.money, best = save.best[g.mode], isBest = Math.floor(g.score) > best;
  save.bank += earned; if (isBest) save.best[g.mode] = Math.floor(g.score); persist();
  $('#overTitle').replaceChildren(pixCanvas(g.reason === 'tide' ? "TIDE'S OUT" : g.reason === 'quit' ? 'BACK TO SEA' : 'WASHED UP', ['#ffffff', '#ffe2b0']));
  $('#overScore').textContent = Math.floor(g.score).toLocaleString('en');
  $('#overBest').textContent = isBest ? 'New best!' : 'Best ' + best.toLocaleString('en');
  $('#overBest').classList.toggle('new', isBest);
  $('#overSize').textContent = TIERS[g.tier].replace(/\b\w+/g, (w) => w[0] + w.slice(1).toLowerCase());
  $('#overSmashed').textContent = g.smashed.toLocaleString('en');
  $('#overChain').textContent = '×' + g.bestChain;
  $('#overMoney').textContent = '+' + earned.toLocaleString('en');
  showUI();
  $('#again').focus({ preventScroll: true });
  say(`Run over. Score ${Math.floor(g.score)}. You earned ${earned} sand dollars.`);
}

// ---------------- smashing ----------------
const tierNum = () => g.tier + 1;
function reward(o, x, y, z) {
  const m = o.m, value = o.value ?? m.value;
  g.chain = g.chainT > 0 ? g.chain + 1 : 1; g.chainT = 2.2; g.bestChain = Math.max(g.bestChain, g.chain);
  const pts = Math.round(value * (1 + Math.min(g.chain, 50) * 0.04));
  const ot = o.tier ?? m.tier, gap = tierNum() - ot;
  g.score += pts; g.smashed++;
  g.money += Math.max(1, Math.round(Math.pow(value, 0.6) / 2));
  g.xp += value * g.growth * (gap <= 1 ? 1 : gap === 2 ? 0.45 : 0.2);
  if (g.rampage) { const k = Math.min(1.3, ot / tierNum()); g.heat = Math.min(100, g.heat + (0.3 + 1.7 * k * k) * (0.5 + 0.12 * g.tier) + (o.def ? 4 : 0)); }
  g.quietT = 0;
  if (ot >= tierNum() - 1 || o.def) popup(x, y, z, '+' + pts, g.chain >= 10 ? '#ffd23f' : '#ffffff');
  else if (g.chain % 25 === 0) popup(x, y, z, '*' + g.chain + '!', '#ffd23f');
  if (g.chain >= 2 && g.chain % 5 === 0) sfx.chain(Math.min(10, g.chain / 5));
  if (m.heal && g.health < g.maxHealth) { g.health = Math.min(g.maxHealth, g.health + m.heal); popup(x, y + 1, z, 'YUM!', '#ff9ad5', true); sfx.yum(); }
  const tag = m.tag || (o.def ? 'defender' : null);
  if (g.bonus && !g.bonus.done && g.bonus.tag === tag) g.bonus.have++;
  while (g.tier < 5 && g.xp >= NEED[g.tier]) growUp();
}
function growUp() {
  g.xp -= NEED[g.tier]; g.tier++;
  crab.setTier(g.tier);
  banner('SIZE UP!', '#7ee06d', TIERS[g.tier]);
  sfx.grow(); shake = Math.max(shake, 0.5);
  if (g.rampage) g.timeLeft += 8;
  g.health = Math.min(g.maxHealth, g.health + 20);
  fx.ring(C.x, C.z, 6 * SCALES[g.tier], 0xc8ffb5, 0.8);
  say(`Barnaby grew to ${TIERS[g.tier].toLowerCase()} size.`);
}
function smash(o, power = 1) {
  const m = o.m;
  const veh = o.traffic || o.def;
  const cx = (o.minx + o.maxx) / 2, cz = (o.minz + o.maxz) / 2, hx = (o.maxx - o.minx) / 2, hz = (o.maxz - o.minz) / 2, y0 = o.y || 0, h = m.h * (o.sy || 1);
  if (veh) actors.removeVehicle(o); else world.smash(o);
  const size = clamp(m.s * 2.3, 0.16, 1.2), vol = hx * hz * Math.max(0.3, h) * 4;
  const count = clamp(Math.round((vol / (size * size * size)) * 0.5), 6, 80);
  const dir = { x: (cx - C.x) / (Math.hypot(cx - C.x, cz - C.z) || 1), z: (cz - C.z) / (Math.hypot(cx - C.x, cz - C.z) || 1) };
  if (m.key === 'pool') { fx.splash(cx, 0.4, cz, 1.6, 70, 1.4); fx.burst(cx, cz, hx * 0.8, hz * 0.8, 0.4, [0x58c4dd, 0x7fd5e6, 0xffffff], 20, 0.2, 1); sfx.splash(); }
  else {
    fx.burst(cx, cz, hx, hz, h, m.palette, count, size, power * (0.8 + Math.min(1, h / 6) * 0.4), dir);
    if (m.splash) fx.splash(cx, h * 0.7, cz, hx, 50, 1.5);
    if (h > 1.5 || m.dust) fx.dust(cx, cz, Math.max(hx, hz) * 0.8, 6 + Math.min(30, h * 2), m.dust ?? 0xefe6d6, Math.max(0.3, size * 1.3));
  }
  sfx.crunch(h / Math.max(1, C.scale * 1.2));
  shake = Math.max(shake, Math.min(0.7, 0.1 + (h / C.scale) * 0.08));
  reward(o, cx, y0 + h + 0.4, cz);
}
function hitObject(o, side) {
  const tn = tierNum(), ot = o.tier ?? o.m.tier;
  if (o.hp === undefined) o.hp = o.m.hp;
  if (ot <= tn - 2 || g.dashT > 0) { smash(o, 1.2); return; }
  if (g.swipeCd > 0) return;
  g.swipeCd = 0.2; crab.swipe(side);
  o.hp -= g.claw * Math.pow(2, tn - ot);
  if (o.hp <= 0) smash(o);
  else { if (!o.traffic && !o.def) world.wobble(o); sfx.snip(); fx.dust((o.minx + o.maxx) / 2, (o.minz + o.maxz) / 2, 0.4, 3); }
}
const circleDist = (o, x, z) => { const cx = clamp(x, o.minx, o.maxx), cz = clamp(z, o.minz, o.maxz); return Math.hypot(x - cx, z - cz); };
function tooBig(o) {
  if (g.tooBigT > 0) return;
  g.tooBigT = 3; sfx.bump();
  const need = (o.tier ?? o.m.tier) - 1;
  popup((o.minx + o.maxx) / 2, (o.y || 0) + o.m.h + 0.5, (o.minz + o.maxz) / 2, 'TOO STURDY! GROW TO ' + TIERS[Math.min(5, need)], '#ffd0a0');
}
function slamLand() {
  const R = (2.4 + C.scale * 2.1) * g.slamR, tn = tierNum();
  fx.ring(C.x, C.z, R, 0xffffff, 0.5); fx.ring(C.x, C.z, R * 0.7, 0xffe2a0, 0.7);
  if (C.sink > 0.2) { fx.splash(C.x, 0, C.z, R * 0.5, 60, 1 + C.scale * 0.2); sfx.splash(); }
  else fx.dust(C.x, C.z, R * 0.6, 40, 0xf4ead6, 0.3 + C.scale * 0.2);
  sfx.slam(); shake = Math.max(shake, 1);
  const hits = [];
  world.forEachNear(C.x, C.z, R, (o) => { if (circleDist(o, C.x, C.z) < R) hits.push(o); });
  actors.forEachVehicle(C.x, C.z, R, (o) => { if (circleDist(o, C.x, C.z) < R) hits.push(o); });
  for (const o of hits) {
    const ot = o.tier ?? o.m.tier;
    if (ot === 99) continue;
    if (ot <= tn) { if (o.alive !== false) smash(o, 1.3); }
    else if (!o.traffic && !o.def) world.wobble(o);
  }
  actors.stun(C.x, C.z, R, tn, (d) => smash(d, 1.4));
}
function doSlam() { if (state !== 'play' || g.slamCd > 0 || g.slamT >= 0) return false; g.slamT = 0; g.slamCd = g.slamWait; sfx.hop(); return true; }
function doDash() { if (state !== 'play' || g.dashCd > 0) return false; g.dashT = 0.32; g.dashCd = 2.2; sfx.dash(); fx.dust(C.x, C.z, C.r, 8); return true; }

// game hooks for actors
const gameHooks = {
  get rampage() { return g && g.rampage && state === 'play'; },
  hurt(dmg) {
    if (!g || state !== 'play' || g.iframe > 0) return;
    dmg = Math.round(dmg * (1 + g.tier * 0.15)); g.health -= dmg; g.hurtT = 0; g.iframe = 0.35; crab.flash(); sfx.hurt(); shake = Math.max(shake, 0.25);
    popup(C.x, C.r * 2 + 0.6, C.z, '-' + dmg, '#ff8a8a');
    if (g.health <= 0) { g.health = 0; endRun('washed'); }
  },
  net() { if (!g || state !== 'play') return; g.netT = 2.2; sfx.net(); this.hurt(3); popup(C.x, C.r * 2 + 1.2, C.z, 'NETTED!', '#f1e7cf', true); },
  announce(type) { const lvl = { buggy: 1, police: 2, heli: 3 }[type]; if (g && g.firstDefLvl == null) g.firstDefLvl = g.heatLvl; if (lvl && !gameHooks['seen' + type]) { gameHooks['seen' + type] = 1; banner(ALARM[lvl][0], ALARM[lvl][1], type === 'buggy' ? 'THEY SQUIRT WATER' : type === 'police' ? 'DODGE THE NETS' : 'WATCH FOR BALLOONS', true); sfx.alarm(); } },
};

// ---------------- bonus goals ----------------
function countTag(tag) {
  let n = 0; const R = 40 + C.r * 10;
  world.forEachNear(C.x, C.z, R, (o) => { if (o.m.tag === tag) n++; });
  if (tag === 'car') n += actors.traffic.length;
  return n;
}
function pickBonus() {
  const opts = GOALS.filter((q) => q.min <= g.tier && q.min >= g.tier - 2 && (q.tag === 'chain' || countTag(q.tag) >= q.n * 1.3));
  if (!opts.length) return null;
  const q = opts[(fxr() * opts.length) | 0];
  const n = q.tag === 'chain' ? q.n + 15 * g.tier : q.n;
  return { tag: q.tag, n, time: q.t, left: q.t, have: 0, text: q.text.replace('{n}', n), done: false, doneT: 0 };
}
function updateBonus(dt) {
  if (!g.bonus) { g.bonusWait -= dt; if (g.bonusWait <= 0) { g.bonus = pickBonus(); g.bonusWait = 4; if (g.bonus) { sfx.click(); say('Bonus goal: ' + g.bonus.text.toLowerCase()); } } return; }
  const b = g.bonus;
  if (b.tag === 'chain') b.have = Math.max(b.have, g.chain);
  if (b.done) { b.doneT -= dt; if (b.doneT <= 0) { g.bonus = null; g.bonusWait = 9; } return; }
  b.left -= dt;
  if (b.have >= b.n) {
    b.done = true; b.doneT = 1.6; g.bonusDone++;
    const cash = 10 * (g.tier + 1) + 10; g.money += cash; g.xp += NEED[Math.min(4, g.tier)] * 0.12 * g.growth; g.score += 50 * (g.tier + 1);
    if (g.rampage) g.timeLeft += 8;
    banner('BONUS DONE!', '#7ee06d', g.rampage ? `+8 SECONDS  +${cash} SAND DOLLARS` : `+${cash} SAND DOLLARS`, true);
    sfx.bonus(); while (g.tier < 5 && g.xp >= NEED[g.tier]) growUp();
  } else if (b.left <= 0) { g.bonus = null; g.bonusWait = 5; }
}

// ---------------- input ----------------
const keys = { up: 0, down: 0, left: 0, right: 0 };
const KEYMAP = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
let target = null, mouseDown = false;
const stick = { active: false, id: -1, bx: 0, by: 0, kx: 0, ky: 0, x: 0, y: 0, show: false };
let scripted = null; // debug: {x, z, slam, dash}
function moveInput() {
  if (scripted) return { x: scripted.x || 0, z: scripted.z || 0 };
  let x = keys.right - keys.left, z = keys.down - keys.up;
  if (!x && !z && stick.active) { x = stick.x; z = stick.y; }
  if (!x && !z && target) { const dx = target.x - C.x, dz = target.z - C.z, d = Math.hypot(dx, dz); if (d < 0.4 + C.r * 0.3) { if (!mouseDown) target = null; } else { x = dx / d; z = dz / d; } }
  const L = Math.hypot(x, z); if (L > 1) { x /= L; z /= L; }
  return { x, z };
}

// ---------------- update ----------------
const V3 = new THREE.Vector3(), V4 = new THREE.Vector3();
const view = { x0: 0, z0: 0, x1: 0, z1: 0 };
function footprint() {
  view.x0 = view.z0 = Infinity; view.x1 = view.z1 = -Infinity;
  for (const [nx, ny] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    V3.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
    const t = V3.y < -0.05 ? Math.min(scene.fog.far * 1.05, -camera.position.y / V3.y) : scene.fog.far * 1.05;
    const x = camera.position.x + V3.x * t, z = camera.position.z + V3.z * t;
    view.x0 = Math.min(view.x0, x); view.x1 = Math.max(view.x1, x); view.z0 = Math.min(view.z0, z); view.z1 = Math.max(view.z1, z);
  }
}
let ghost = false, botOn = false;
function updatePlay(dt) {
  g.t += dt; g.swipeCd -= dt; g.slamCd = Math.max(0, g.slamCd - dt); g.dashCd = Math.max(0, g.dashCd - dt); g.tooBigT -= dt; g.iframe -= dt; g.hurtT += dt;
  g.chainT -= dt; if (g.chainT <= 0) g.chain = 0;
  if (scripted) { if (scripted.slam) doSlam(); if (scripted.dash) doDash(); }
  // growth: the size eases towards the tier's size, a little bigger as the next tier nears
  const prog = g.tier >= 5 ? 1 : g.xp / NEED[g.tier];
  const want = SCALES[g.tier] * (1 + 0.14 * prog);
  C.scale = damp(C.scale, want, 3, dt); C.r = 0.75 * C.scale; C.tier = tierNum();
  // movement
  const inp = moveInput();
  const slow = g.netT > 0 ? 0.4 : 1, dash = g.dashT > 0 ? 2.7 : 1, slamming = g.slamT >= 0 && g.slamT < 0.85;
  const spd = 3.5 * Math.pow(C.scale, 0.8) * slow * dash * (slamming ? 0.35 : 1) * (C.sink > 0.2 ? 0.7 : 1);
  let ix = inp.x, iz = inp.z;
  if (g.dashT > 0 && !ix && !iz) { ix = Math.sin(C.yaw + Math.PI / 2) * (C.lastSide || 1); iz = Math.cos(C.yaw + Math.PI / 2) * (C.lastSide || 1); }
  C.vx = damp(C.vx, ix * spd, 10, dt); C.vz = damp(C.vz, iz * spd, 10, dt);
  C.x += C.vx * dt; C.z += C.vz * dt;
  C.z = Math.min(C.z, shoreZ(C.x) + 5.5 + C.r * 0.5);
  const sp = Math.hypot(C.vx, C.vz);
  C.moving = clamp(sp / (3.5 * Math.pow(C.scale, 0.8)), 0, 1.4);
  if (sp > 0.2) {
    // crabs walk sideways: turn whichever side is closer to lead
    const th = Math.atan2(C.vx, C.vz), a1 = th + Math.PI / 2, a2 = th - Math.PI / 2;
    const d1 = Math.atan2(Math.sin(a1 - C.yaw), Math.cos(a1 - C.yaw)), d2 = Math.atan2(Math.sin(a2 - C.yaw), Math.cos(a2 - C.yaw));
    const d = Math.abs(d1) < Math.abs(d2) ? d1 : d2; C.lastSide = Math.abs(d1) < Math.abs(d2) ? -1 : 1;
    C.yaw += d * Math.min(1, dt * 8);
  }
  g.dashT = Math.max(0, g.dashT - dt); g.netT = Math.max(0, g.netT - dt);
  // slam
  if (g.slamT >= 0) { const before = g.slamT; g.slamT += dt / 0.6; if (before < 0.85 && g.slamT >= 0.85) slamLand(); if (g.slamT >= 1) g.slamT = -1; }
  // contacts
  if (!ghost) {
    const reach = C.r + 0.12 * C.scale;
    const touch = [];
    world.forEachNear(C.x, C.z, reach, (o) => { if (circleDist(o, C.x, C.z) < reach) touch.push(o); });
    actors.forEachVehicle(C.x, C.z, reach, (o) => { if (circleDist(o, C.x, C.z) < reach) touch.push(o); });
    const tn = tierNum();
    for (const o of touch) {
      const ot = o.tier ?? o.m.tier;
      if (ot === 99 || o.alive === false) continue;
      if (ot > tn) { if (o.m.solid && sp > 0.3) tooBig(o); continue; }
      const lx = ((o.minx + o.maxx) / 2 - C.x) * Math.cos(C.yaw) - ((o.minz + o.maxz) / 2 - C.z) * Math.sin(C.yaw);
      hitObject(o, lx > 0 ? 1 : -1);
    }
    collide(world, C, C.r * 0.82, (o) => o.alive);
    actors.forEachVehicle(C.x, C.z, C.r, (o) => { const dx = C.x - (o.minx + o.maxx) / 2, dz = C.z - (o.minz + o.maxz) / 2, d = Math.hypot(dx, dz) || 1, need = C.r * 0.8 + o.r * 0.8; if (d < need) { C.x += (dx / d) * (need - d) * 0.5; C.z += (dz / d) * (need - d) * 0.5; } });
  }
  C.sink = clamp((C.z - shoreZ(C.x) + 0.5) / 5, 0, 1);
  if (C.sink > 0.15 && sp > 1 && fxr() < 0.3) fx.splash(C.x + (fxr() - 0.5) * C.r * 2, 0, C.z + (fxr() - 0.5) * C.r, 0.2 * C.scale, 2, 0.6);
  // alarm and defenders
  if (g.rampage) {
    g.quietT += dt;
    g.heat = Math.max(0, g.heat - dt * (0.8 + g.heat * 0.03 + (g.quietT > 3 ? 3 : 0)));
    let lvl = 0; for (let i = 0; i < 4; i++) if (g.heat >= HEAT_AT[i]) lvl = i + 1;
    if (lvl > g.heatLvl) sfx.alarm();
    g.heatLvl = lvl;
    g.timeLeft -= dt;
    if (g.timeLeft <= 0) { g.timeLeft = 0; endRun('tide'); }
    if (g.hurtT > 4) g.health = Math.min(g.maxHealth, g.health + dt * 1.5);
  } else { g.heat = 0; g.heatLvl = 0; g.health = g.maxHealth; }
  updateBonus(dt);
}
let sirenT = 0, chopT = 0;
function update(dt) {
  time += dt;
  if (state === 'play') updatePlay(dt);
  else if (state === 'ending') {
    g.endT += dt; C.moving = 0.8; C.yaw += dt * 5;
    C.z += dt * 2 * C.scale; C.sink = clamp((C.z - shoreZ(C.x) + 0.5) / 5, 0, 1);
    if (g.endT > 1.8) finishRun();
  } else if (state === 'title') {
    C.moving = 0; C.vx = C.vz = 0;
  }
  // the crab model
  crab.root.position.set(C.x, -C.sink * 0.55 * C.scale, C.z);
  crab.root.rotation.y = C.yaw;
  crab.root.scale.setScalar(C.scale);
  crab.update(dt, Math.min(1, C.moving), g && state === 'play' && g.slamT >= 0 ? g.slamT : -1, time);
  if (g && g.netT > 0 && state === 'play') {
    if (netEnt.slot < 0) world.addInst(netEnt);
    netEnt.x = C.x; netEnt.z = C.z; netEnt.y = 0.15 * C.scale; netEnt.rot = time * 0.5; netEnt.sx = netEnt.sy = C.scale * 0.85; world.updateInst(netEnt);
  } else if (netEnt.slot >= 0) world.removeInst(netEnt);
  updateCamera(dt);
  footprint();
  const pad = 6;
  const remaining = world.stream(Math.floor((view.x0 - pad) / S), Math.floor((view.z0 - pad) / S), Math.floor((view.x1 + pad) / S), Math.floor((view.z1 + pad) / S), streamBudget);
  streamBudget = state === 'title' ? 99 : 2; void remaining;
  const crabInfo = { x: C.x, z: C.z, r: C.r, tier: g && state === 'play' ? tierNum() : 1, vx: C.vx, vz: C.vz, scale: C.scale };
  actors.update(dt, crabInfo, view, g ? g.heatLvl : 0, gameHooks);
  world.update(dt, time, { x: C.x, z: C.z });
  fx.update(dt);
  // ambient siren and rotor sounds
  if (state === 'play') {
    const c = actors.counts;
    sirenT -= dt; if (c.police && sirenT <= 0) { sfx.siren(); sirenT = 1.4; }
    chopT -= dt; if (c.heli && chopT <= 0) { sfx.chop(Math.min(1, c.heli * 0.6)); chopT = 0.085; }
    if (g) g.maxDefenders = Math.max(g.maxDefenders, c.defenders);
  }
  for (let i = popups.length - 1; i >= 0; i--) { const p = popups[i]; p.t += dt; p.y += dt * (p.big ? 0.8 : 1.6) * Math.max(1, C.scale * 0.6); if (p.t > p.life) popups.splice(i, 1); }
  for (let i = banners.length - 1; i >= 0; i--) { const b = banners[i]; b.t += dt; b.life -= dt; if (b.life <= 0) banners.splice(i, 1); }
  banners.forEach((b, i) => { b.row = i; });
  if (shake > 0) shake = Math.max(0, shake - dt * 2.5);
}
let streamBudget = 99;
function updateCamera(dt) {
  camScale = damp(camScale, C.scale, 2.2, dt);
  const small = camScale < 3.6 && quality < 2;
  if (small !== world.smallShadows) world.setShadows(true, small);
  const portrait = camera.aspect < 0.9;
  let dist, pitch, yaw = 0, tx = C.x, tz = C.z, ty = 0;
  if (state === 'title') {
    // Barnaby stands to the right of the menu, the town rising behind him
    pitch = 0.5; dist = portrait ? 42 : 27; yaw = -0.2 + Math.sin(time * 0.07) * 0.06;
    tx = C.x - (portrait ? 0.5 : 6); tz = C.z - (portrait ? 14 : 7.5); ty = 0;
  } else {
    pitch = 0.98 - Math.min(0.12, (camScale - 1) * 0.012);
    dist = (19 + 12 * camScale) * (portrait ? Math.min(1.9, 0.95 / camera.aspect) : 1);
    tz = C.z - 0.9 * camScale;
  }
  const cx = tx + Math.sin(yaw) * Math.cos(pitch) * dist, cy = ty + Math.sin(pitch) * dist, cz = tz + Math.cos(yaw) * Math.cos(pitch) * dist;
  if (!camera.userData.init || state === 'title') { camera.position.set(cx, cy, cz); camera.userData.init = 1; }
  else camera.position.set(damp(camera.position.x, cx, 9, dt), damp(camera.position.y, cy, 9, dt), damp(camera.position.z, cz, 9, dt));
  camera.lookAt(tx + (camera.position.x - cx), ty, tz + (camera.position.z - cz));
  if (shake > 0 && !reduced) { camera.position.x += (fxr() - 0.5) * shake * 0.35 * camScale; camera.position.y += (fxr() - 0.5) * shake * 0.25 * camScale; }
  camera.updateMatrixWorld();
  scene.fog.near = dist * (state === 'title' ? 1.6 : 2.2); scene.fog.far = dist * (state === 'title' ? 4.2 : 5);
  // the sun and its shadow box follow the action
  const half = dist * (portrait ? 0.75 : 0.62) + 6;
  sun.target.position.set(tx, 0, tz - dist * 0.12);
  sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 60 + dist);
  const sc = sun.shadow.camera;
  if (Math.abs(sc.right - half) > half * 0.08) { sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 140 + dist * 2; sc.updateProjectionMatrix(); sun.shadow.normalBias = 0.02 + half * 0.0012; }
  // keep the tilt-shift focus on Barnaby
  V4.set(C.x, C.r, C.z).project(camera);
  post.uniforms.uFocus.value = damp(post.uniforms.uFocus.value, clamp(V4.y * 0.5 + 0.5, 0.25, 0.75), 5, dt);
  post.uniforms.uMax.value = (state === 'title' ? 5 : 6.5) * pxRatio;
  post.uniforms.uBand.value = state === 'title' ? 0.22 : 0.17;
}

// ---------------- drawing ----------------
const BTN_H = 56;
function hudState() {
  const show = state === 'play' || state === 'ending';
  const W = hud.W, H = hud.H, dpr = W / innerWidth;
  const pops = [];
  if (show) for (const p of popups) {
    V4.set(p.x, p.y, p.z).project(camera);
    if (V4.z > 1) continue;
    pops.push({ x: (V4.x * 0.5 + 0.5) * W, y: (1 - (V4.y * 0.5 + 0.5)) * H, text: p.text, color: p.color, big: p.big, a: Math.min(1, (p.life - p.t) * 3, p.t * 10) });
  }
  const lvl = g ? g.heatLvl : 0;
  return {
    show, time, popups: pops, banners,
    tier: g ? g.tier : 0, tierName: g ? TIERS[g.tier] : '', tierProg: g ? (g.tier >= 5 ? 1 : g.xp / NEED[g.tier]) : 0,
    health: g ? g.health : 1, maxHealth: g ? g.maxHealth : 1, score: g ? g.score : 0, money: g ? g.money : 0,
    rampage: g ? g.rampage : true, timeLeft: g ? g.timeLeft : 0, heat: g ? g.heat : 0,
    chain: g ? g.chain : 0, chainK: g ? g.chainT / 2.6 : 0,
    bonus: g && g.bonus ? g.bonus : null,
    alarmLabel: g && g.rampage && lvl ? 'ALARM: ' + ALARM[lvl][0].replace('!', '') : g && !g.rampage ? '' : '', alarmColor: lvl ? ALARM[lvl][1] : '#fff', alarmA: 0.9,
    topRight: Math.round((BTN_H + 14) * dpr), bottomPad: touchUI ? 0 : 0,
    stick: touchUI && show && (stick.active || stick.show) ? stick : null,
  };
}
let actsShown = -1;
function render() {
  renderer.info.reset();
  fx.sync();
  post.render(scene, camera);
  hud.draw(hudState());
  if (g && state === 'play') {
    const sk = g.slamT >= 0 ? 0 : 1 - g.slamCd / g.slamWait, dk = 1 - g.dashCd / 2.2;
    if (Math.abs(sk - actsShown) > 0.01 || dk !== slamBtn.__d) { slamBtn.style.setProperty('--k', sk.toFixed(3)); dashBtn.style.setProperty('--k', dk.toFixed(3)); slamBtn.classList.toggle('ready', sk >= 1); dashBtn.classList.toggle('ready', dk >= 1); actsShown = sk; slamBtn.__d = dk; }
  }
}

// ---------------- loop and pausing ----------------
let running = false, last = 0, raf = 0, frames = 0, slowAcc = 0, slowN = 0, verySlow = 0;
function frame(now) {
  raf = 0; if (!running) return;
  const raw = now - (last || now), dt = Math.min(0.05, raw / 1000); last = now;
  update(dt); render();
  if (++frames === 2 && SL && SL.ready) SL.ready();
  // A device that is far too slow (several frames over 100 ms) steps down at once instead of
  // waiting for the averaged check below, which would take minutes at that frame rate.
  if (!qLock && quality < 2 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 2 && frames > 60) { slowAcc += dt; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 46) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += dt; fpsN++;
  raf = requestAnimationFrame(frame);
}
let fpsAcc = 0, fpsN = 0;
function loop() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
let wasState = null, portalPaused = false;
function pause(show = true) {
  if (state === 'paused') return;
  wasState = state; state = 'paused'; halt(); audio.stopMusic(); audio.suspend();
  keys.up = keys.down = keys.left = keys.right = 0; stick.active = false;
  if (show && (wasState === 'play' || wasState === 'ending')) { $('#pause').hidden = false; $('#resume').focus({ preventScroll: true }); }
}
function resume() {
  if (state !== 'paused' || document.hidden || portalPaused || $('#help').open) return;
  state = wasState; $('#pause').hidden = true; audio.resume();
  if (state === 'play') audio.startMusic(!g.rampage);
  loop();
}
if (SL) { try { SL.onPause(() => { portalPaused = true; pause(); }); SL.onResume(() => { portalPaused = false; if (wasState !== 'play') resume(); }); } catch { /* no shim */ } }
audio.setBlocked(() => state === 'paused');
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (wasState !== 'play') resume(); });

// ---------------- UI ----------------
const hudEl = $('#hud'), acts = $('#acts'), slamBtn = $('#slamBtn'), dashBtn = $('#dashBtn');
let touchUI = coarse;
function showUI() {
  $('#title').hidden = state !== 'title';
  $('#over').hidden = state !== 'over';
  $('#topbar').hidden = !(state === 'play' || state === 'ending');
  acts.hidden = !(state === 'play');
  if (state !== 'paused') $('#pause').hidden = true;
  renderTitle();
}
function renderTitle() {
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === save.mode));
  $('#bankAmt').textContent = save.bank.toLocaleString('en');
  const b = save.best[save.mode];
  $('#titleBest').textContent = b ? `Best ${save.mode === 'calm' ? 'calm' : 'rampage'} score ${b.toLocaleString('en')}` : save.mode === 'calm' ? 'No timer and no defenders. Just smash.' : 'Smash, grow, and dodge the defenders before the tide turns.';
}
function setupTouch() { document.body.classList.toggle('touch', touchUI); }
for (const b of document.querySelectorAll('[data-mode]')) b.addEventListener('click', () => { save.mode = b.dataset.mode; persist(); renderTitle(); sfx.click(); });
$('#play').addEventListener('click', () => startRun(save.mode));
$('#again').addEventListener('click', () => startRun(save.mode));
$('#toTitle').addEventListener('click', toTitle);
$('#quit').addEventListener('click', () => { $('#pause').hidden = true; state = wasState; if (state === 'play') { g.reason = 'quit'; finishRun(); } else toTitle(); loop(); });
$('#resume').addEventListener('click', resume);
$('#pauseBtn').addEventListener('click', () => pause());
function toTitle() {
  state = 'title'; g = null;
  world.reset(baseSeed); actors.clear(); fx.clear(); popups.length = 0; banners.length = 0;
  Object.assign(C, { x: 24, z: 10.2, yaw: -0.35, scale: 1.35, r: 1, tier: 0, sink: 0 }); crab.setTier(0);
  showUI(); audio.stopMusic(); streamBudget = 99; loop();
}
// shop
const shopEl = $('#shop');
let shopFrom = null;
function openShop() { shopFrom = document.activeElement; renderShop(); shopEl.hidden = false; $('#shopClose').focus({ preventScroll: true }); }
function closeShop() { shopEl.hidden = true; renderTitle(); if (shopFrom && shopFrom.focus) shopFrom.focus({ preventScroll: true }); }
function renderShop() {
  $('#shopBank').textContent = save.bank.toLocaleString('en');
  const list = $('#shopList'); list.replaceChildren();
  for (const [k, u] of Object.entries(UPG)) {
    const lv = save.up[k], cost = COST[lv], li = document.createElement('li');
    li.innerHTML = `<div class="un"><b></b><span></span><i class="pips"></i></div><button type="button" class="btn buy"></button>`;
    li.querySelector('b').textContent = u.name; li.querySelector('span').textContent = u.desc;
    li.querySelector('.pips').innerHTML = Array.from({ length: 5 }, (_, i) => `<em class="${i < lv ? 'on' : ''}"></em>`).join('');
    li.querySelector('.pips').setAttribute('aria-label', `Level ${lv} of 5`);
    const btn = li.querySelector('.buy');
    if (lv >= 5) { btn.textContent = 'Maxed'; btn.disabled = true; }
    else { btn.textContent = cost.toLocaleString('en'); btn.setAttribute('aria-label', `Buy ${u.name} level ${lv + 1} for ${cost} sand dollars`); btn.disabled = save.bank < cost; btn.addEventListener('click', () => buy(k)); }
    list.append(li);
  }
}
function buy(k) {
  const lv = save.up[k]; if (lv >= 5 || save.bank < COST[lv]) return false;
  save.bank -= COST[lv]; save.up[k] = lv + 1; persist(); sfx.buy(); renderShop(); renderTitle();
  say(`${UPG[k].name} is now level ${lv + 1}.`); return true;
}
$('#shopBtn').addEventListener('click', openShop);
$('#overShop').addEventListener('click', openShop);
$('#shopClose').addEventListener('click', closeShop);
// mute
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
// help
const help = $('#help');
$('#helpBtn').addEventListener('click', () => { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); $('#helpTitle').focus(); });
$('#helpClose').addEventListener('click', () => help.close());
help.addEventListener('close', () => { if (state === 'paused' && wasState !== 'play') resume(); });
// headings in the pixel font
$('#logo').replaceChildren(pixCanvas('PINCHQUAKE', ['#ffe07a', '#ff7a3c']));
$('#shopTitle').replaceChildren(pixCanvas('SHELL SHOP', ['#ffffff', '#ffe2b0']));
$('#pauseTitle').replaceChildren(pixCanvas('PAUSED', ['#ffffff', '#ffe2b0']));

// keyboard
addEventListener('keydown', (e) => {
  if (help.open) return;
  if (!shopEl.hidden) { if (e.key === 'Escape') closeShop(); return; }
  const k = KEYMAP[e.key];
  if (k) { e.preventDefault(); keys[k] = 1; target = null; return; }
  if (e.key === ' ' || e.code === 'Space') {
    if (e.target.tagName === 'BUTTON' && state !== 'play') return;
    e.preventDefault();
    if (state === 'play' && !e.repeat) doSlam();
    return;
  }
  if (e.key === 'Shift' && !e.repeat) { if (state === 'play') doDash(); return; }
  if ((e.key === 'p' || e.key === 'P') && !e.repeat) { if (state === 'play') pause(); else if (state === 'paused') resume(); return; }
  if ((e.key === 'm' || e.key === 'M') && !e.repeat) { audio.setMuted(!audio.muted); renderMute(); return; }
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { if (state === 'title' || state === 'over') startRun(save.mode); else if (state === 'paused') resume(); }
});
addEventListener('keyup', (e) => { const k = KEYMAP[e.key]; if (k) keys[k] = 0; });
addEventListener('blur', () => { keys.up = keys.down = keys.left = keys.right = 0; mouseDown = false; });

// pointer: mouse click-to-move, touch joystick on the left half
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitP = new THREE.Vector3();
function groundAt(cx, cy) { ndc.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(ground, hitP) ? { x: hitP.x, z: hitP.z } : null; }
canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'play') return;
  if (e.pointerType === 'mouse') { if (e.button !== 0) return; mouseDown = true; target = groundAt(e.clientX, e.clientY); canvas.setPointerCapture(e.pointerId); return; }
  touchUI = true; setupTouch();
  if (!stick.active && e.clientX < innerWidth * 0.6) {
    Object.assign(stick, { active: true, id: e.pointerId, bx: e.clientX, by: e.clientY, kx: e.clientX, ky: e.clientY, x: 0, y: 0 });
    canvas.setPointerCapture(e.pointerId);
  }
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') { if (mouseDown && state === 'play') target = groundAt(e.clientX, e.clientY); return; }
  if (!stick.active || e.pointerId !== stick.id) return;
  const dx = e.clientX - stick.bx, dy = e.clientY - stick.by, d = Math.hypot(dx, dy), R = 44;
  const k = d > R ? R / d : 1;
  stick.kx = stick.bx + dx * k; stick.ky = stick.by + dy * k;
  const m = Math.min(1, d / R), dead = 0.12;
  stick.x = d ? (dx / d) * (m < dead ? 0 : m) : 0; stick.y = d ? (dy / d) * (m < dead ? 0 : m) : 0;
  if (d > R * 1.6) { stick.bx = e.clientX - (dx / d) * R * 1.6; stick.by = e.clientY - (dy / d) * R * 1.6; }
});
const endPtr = (e) => { if (e.pointerType === 'mouse') { mouseDown = false; return; } if (stick.active && e.pointerId === stick.id) { stick.active = false; stick.x = stick.y = 0; } };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
for (const [btn, fn] of [[slamBtn, doSlam], [dashBtn, doDash]]) {
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); if (e.pointerType !== 'mouse') { touchUI = true; setupTouch(); } fn(); });
  btn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); fn(); } });
}
function placeStickHint() { stick.bx = stick.kx = Math.max(80, innerWidth * 0.14); stick.by = stick.ky = innerHeight - Math.max(90, innerHeight * 0.2); stick.show = true; }
addEventListener('resize', () => { if (!stick.active) placeStickHint(); });
placeStickHint();
if (coarse) $('#keys').textContent = 'Left thumb moves · Slam and Dash buttons on the right';

// ---------------- boot ----------------
applyQuality();
setupTouch();
crab.setTier(0);
showUI();
update(0.016);
renderer.compile(scene, camera);
loop();
if (SL && SL.ready) { /* sent after the second frame */ }

// ---------------- debug hook ----------------
if (DEBUG) {
  let bot = { t: 0, tx: 0, tz: 0, stuckT: 0, px: 0, pz: 0, wander: 0, wx: 0, wz: 0 };
  function botInput(dt) {
    const out = { x: 0, z: 0, slam: false, dash: false };
    bot.t += dt;
    // stuck? wander a moment
    if (bot.t > 1.2) { const moved = Math.hypot(C.x - bot.px, C.z - bot.pz); if (moved < 0.5 * C.scale) { bot.wander = 1.1; const a = fxr() * Math.PI * 2; bot.wx = Math.cos(a); bot.wz = Math.sin(a) * 0.6 - 0.4; } bot.px = C.x; bot.pz = C.z; bot.t = 0; }
    if (bot.wander > 0) { bot.wander -= dt; out.x = bot.wx; out.z = bot.wz; return out; }
    const tn = tierNum(), R = 18 + C.r * 8;
    let best = null, bs = Infinity, near = 0;
    const consider = (o) => {
      const ot = o.tier ?? o.m.tier; if (ot > tn || ot === 99 || o.alive === false) return;
      const d = circleDist(o, C.x, C.z);
      if (d < (2.4 + C.scale * 2.1) * g.slamR * 0.8) near++;
      const sc = d / Math.pow(o.value ?? o.m.value, 0.35) + (o.def ? -4 : 0);
      if (sc < bs) { bs = sc; best = o; }
    };
    world.forEachNear(C.x, C.z, R, consider); actors.forEachVehicle(C.x, C.z, R, consider);
    if (best) {
      const dx = (best.minx + best.maxx) / 2 - C.x, dz = (best.minz + best.maxz) / 2 - C.z, d = Math.hypot(dx, dz) || 1;
      out.x = dx / d; out.z = dz / d;
      if (d > 8 * C.scale && fxr() < 0.02) out.dash = true;
    } else { out.x = Math.sin(time * 0.2) * 0.5; out.z = -1; }
    if (near >= 4 || (g.heatLvl >= 2 && actors.counts.defenders && near >= 1)) out.slam = true;
    return out;
  }
  const snap = () => ({
    state, mode: g && g.mode, reason: g ? g.reason : '', tier: g ? g.tier : 0, tierName: g ? TIERS[g.tier] : '', score: g ? Math.floor(g.score) : 0, heat: g ? Math.round(g.heat) : 0, heatLvl: g ? g.heatLvl : 0,
    health: g ? Math.round(g.health) : 0, timeLeft: g ? Math.round(g.timeLeft) : 0, money: g ? g.money : 0, smashed: g ? g.smashed : 0, bestChain: g ? g.bestChain : 0, bonusDone: g ? g.bonusDone : 0,
    x: Math.round(C.x), z: Math.round(C.z), scale: +C.scale.toFixed(2), debris: fx.count, ...world.stats(), ...actors.counts, maxDefenders: g ? g.maxDefenders : 0, firstDefLvl: g ? g.firstDefLvl ?? null : null, bank: save.bank, up: { ...save.up }, quality,
  });
  window.__pq = {
    start(mode = 'rampage', o = {}) { if (o.seed !== undefined) baseSeed = o.seed - (save.runs + 1); startRun(mode); return snap(); },
    /** Advance game time by `sec` (fixed 60 Hz steps) without drawing. input: {x,z,slam,dash} | 'bot' | fn(snap) */
    step(sec, input) {
      halt();
      const n = Math.round(sec * 60);
      for (let i = 0; i < n; i++) {
        if (state === 'paused') break;
        if (input === 'bot') botOn = true;
        scripted = input === 'bot' ? (g && state === 'play' ? botInput(1 / 60) : { x: 0, z: 0 }) : typeof input === 'function' ? input(C) : input || { x: 0, z: 0 };
        update(1 / 60);
      }
      scripted = null; render();
      return snap();
    },
    snap, render, world, actors, fx, crab: C, TIERS,
    get state() { return state; }, get game() { return g; }, get quality() { return quality; },
    set ghost(v) { ghost = v; }, get ghost() { return ghost; },
    setTier(t) { if (!g) return; while (g.tier < t) { g.xp = NEED[g.tier]; growUp(); } C.scale = SCALES[g.tier]; camScale = C.scale; },
    setHeat(h) { if (g) g.heat = h; }, setHealth(h) { if (g) g.health = h; }, setTime(t) { if (g) g.timeLeft = t; },
    teleport(x, z) { C.x = x; C.z = z; camera.userData.init = 0; },
    fingerprint: (cx, cz, seed) => world.fingerprint(cx, cz, seed), hurt: (n) => gameHooks.hurt(n),
    buy, addMoney(n) { save.bank += n; persist(); renderTitle(); }, toTitle, finishNow() { if (state === 'ending') finishRun(); },
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; },
    resume() { loop(); },
    keys, stick, openShop, closeShop,
    info() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; },
  };
}
export { model, rng, lerp };
